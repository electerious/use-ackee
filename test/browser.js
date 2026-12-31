import { JSDOM } from 'jsdom'
import { after, before, test } from 'node:test'
import React, { createElement } from 'react'

const requests = []
const intervals = new Map()
const globals = new Map()
let nextInterval = 0
let dom
let createRoot
let act
let useAckee

const setGlobal = (key, value) => {
  globals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
  Object.defineProperty(globalThis, key, { value, writable: true, configurable: true })
}

class MockXMLHttpRequest {
  listeners = {}
  method
  url
  withCredentials
  status
  responseText

  open(method, url) {
    this.method = method
    this.url = url
  }

  addEventListener(event, listener) {
    this.listeners[event] = listener
  }

  setRequestHeader() {}

  send(body) {
    const payload = JSON.parse(body)
    requests.push({ method: this.method, url: this.url, credentials: this.withCredentials, ...payload })

    this.status = 200
    this.responseText = JSON.stringify({ data: { createRecord: { payload: { id: 'record-id' } } } })
    this.listeners.load?.()
  }
}

before(async () => {
  dom = new JSDOM('<div id="root"></div>', { url: 'https://example.com/', pretendToBeVisual: true })

  for (const key of ['window', 'document', 'location', 'navigator', 'screen']) {
    setGlobal(key, dom.window[key])
  }

  setGlobal('XMLHttpRequest', MockXMLHttpRequest)
  setGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  setGlobal('setInterval', (callback) => {
    const id = ++nextInterval
    intervals.set(id, callback)
    return id
  })
  setGlobal('clearInterval', (id) => intervals.delete(id))

  if (React.act) act = React.act
  else {
    const testUtils = await import('react-dom/test-utils')
    act = testUtils.act
  }
  const reactDom = await import('react-dom/client')
  const hook = await import('../src/index.js')
  createRoot = reactDom.createRoot
  useAckee = hook.default
})

after(() => {
  for (const [key, descriptor] of globals) {
    if (descriptor == null) delete globalThis[key]
    else Object.defineProperty(globalThis, key, descriptor)
  }

  dom?.window.close()
})

const tickIntervals = () => {
  for (const callback of intervals.values()) callback()
}

const Page = ({ pathname, environment, options }) => {
  useAckee(pathname, environment, options)
  return null
}

const mount = (t) => {
  requests.length = 0
  intervals.clear()
  const root = createRoot(dom.window.document.querySelector('#root'))

  t.after(async () => {
    await act(() => {
      root.unmount()
      return Promise.resolve()
    })
    tickIntervals()
    t.assert.strictEqual(intervals.size, 0)
  })

  return async (props) => {
    await act(() => {
      root.render(createElement(Page, props))
      return Promise.resolve()
    })
  }
}

const environment = { server: 'https://ackee.example', domainId: 'domain-id' }

test('records the initial path', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })

  t.assert.strictEqual(requests.length, 1)
  t.assert.strictEqual(requests[0].method, 'POST')
  t.assert.strictEqual(requests[0].url, 'https://ackee.example/api')
  t.assert.strictEqual(requests[0].variables.domainId, 'domain-id')
  t.assert.strictEqual(requests[0].variables.input.siteLocation, 'https://example.com/')
})

test('does not record the same path again', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/', environment })

  t.assert.strictEqual(requests.length, 1)
})

test('records a changed path', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/next', environment })

  t.assert.strictEqual(requests.length, 2)
  t.assert.strictEqual(requests[1].variables.input.siteLocation, 'https://example.com/next')
})

test('stops updating the previous record when the path changes', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/next', environment })

  tickIntervals()
  t.assert.strictEqual(requests.length, 3)
  t.assert.match(requests[2].query, /mutation updateRecord/)
  t.assert.strictEqual(intervals.size, 1)
})

for (const pathname of [null, '', undefined]) {
  test(`skips a path of ${JSON.stringify(pathname) ?? 'undefined'}`, async (t) => {
    t.mock.method(console, 'warn', () => {})
    const render = mount(t)
    await render({ pathname, environment })

    t.assert.strictEqual(requests.length, 0)
  })
}

test('uses the updated server', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/', environment: { ...environment, server: 'https://other.example.com' } })

  t.assert.strictEqual(requests.length, 2)
  t.assert.strictEqual(requests[1].url, 'https://other.example.com/api')
})

test('records the new domain when only the domain changes', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/', environment: { ...environment, domainId: 'other-domain' } })

  t.assert.strictEqual(requests.length, 2)
  t.assert.strictEqual(requests[1].variables.domainId, 'other-domain')
})

test('includes detailed attributes when enabled', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/', environment, options: { detailed: true } })

  t.assert.strictEqual(requests[0].variables.input.screenWidth, undefined)
  t.assert.strictEqual(typeof requests[1].variables.input.screenWidth, 'number')
})

test('disables credentials when ignoreOwnVisits is false', async (t) => {
  const render = mount(t)
  await render({ pathname: '/', environment })
  await render({ pathname: '/', environment, options: { ignoreOwnVisits: false } })

  t.assert.strictEqual(requests[0].credentials, true)
  t.assert.strictEqual(requests[1].credentials, false)
})

const useLocalhost = (t) => {
  t.mock.method(console, 'warn', () => {})
  dom.reconfigure({ url: 'http://localhost/' })
  Object.defineProperty(globalThis, 'location', { value: dom.window.location })
  t.after(() => {
    dom.reconfigure({ url: 'https://example.com/' })
    Object.defineProperty(globalThis, 'location', { value: dom.window.location })
  })
}

test('ignores localhost by default', async (t) => {
  useLocalhost(t)
  const render = mount(t)
  await render({ pathname: '/', environment })

  t.assert.strictEqual(requests.length, 0)
})

test('records localhost when ignoreLocalhost is false', async (t) => {
  useLocalhost(t)
  const render = mount(t)
  await render({ pathname: '/', environment, options: { ignoreLocalhost: false } })

  t.assert.strictEqual(requests.length, 1)
  t.assert.strictEqual(requests[0].variables.input.siteLocation, 'http://localhost/')
})
