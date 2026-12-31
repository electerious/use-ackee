import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import defaultUseAckee, { useAckee } from 'use-ackee'

test('exports useAckee as default and named export', () => {
  assert.equal(typeof useAckee, 'function')
  assert.equal(defaultUseAckee, useAckee)
})

test('works with React server rendering', () => {
  const Component = () => {
    useAckee('/', {
      server: 'https://example.com',
      domainId: 'domain-id',
    })

    return React.createElement('div', null, 'rendered')
  }

  const markup = renderToStaticMarkup(React.createElement(Component))

  assert.equal(markup, '<div>rendered</div>')
})
