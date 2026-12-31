<div align="center">

# use-ackee

[![Test](https://github.com/electerious/use-ackee/actions/workflows/test.yml/badge.svg)](https://github.com/electerious/use-ackee/actions/workflows/test.yml) [![Donate via PayPal](https://img.shields.io/badge/paypal-donate-009cde.svg)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=CYKBESW577YWE)

Use [Ackee](https://github.com/electerious/Ackee) in React with a small hook.

</div>

## 🚀 Installation

Install use-ackee via npm. Requires Node.js 24.15.0 or newer and React 18 or 19.

```sh
npm install use-ackee
```

## 🤗 Usage

Call `useAckee` in a component that receives the current pathname. Keep only one instance of the hook mounted at a time to avoid duplicate records.

```jsx
import useAckee from 'use-ackee'

function Analytics({ pathname }) {
  useAckee(pathname, {
    server: 'https://ackee.example.com',
    domainId: 'hd11f820-68a1-11e6-8047-79c0c2d9bce0',
  })

  return null
}
```

Ackee creates a new record whenever the pathname changes. Null, undefined and empty pathnames are skipped. Use `/` for the root path.

The hook is also available as the named export `useAckee`. In the Next.js App Router, call it from a Client Component. The hook does nothing during server-side rendering.

## ⚙️ API

### useAckee(pathname, environment, options?)

Tracks the current page with Ackee.

Parameters

- `pathname` `{string | null | undefined}` Current path.
- `environment` `{object}` Details about your Ackee installation.
  - `server` `{string}` URL of your Ackee server, with or without a trailing slash.
  - `domainId` `{string}` ID of the domain to track.
- `options` `{object}` Optional tracker settings. See [Options](#-options).

## 🔧 Options

The options object can include the following properties. These are the defaults:

```js
const options = {
  // Include personal data. We recommend asking for permission before enabling this.
  detailed: false,
  // Skip tracking on localhost.
  ignoreLocalhost: true,
  // Ignore your own visits when the browser allows the required cookies.
  ignoreOwnVisits: true,
}
```

Pass options as the third argument to the hook. See [ackee-tracker](https://github.com/electerious/ackee-tracker#-options) for details about cookies and cross-origin requests.

## Miscellaneous

### Donate

If use-ackee helps your project, consider supporting the development of Ackee.

- [Become a GitHub sponsor](https://github.com/sponsors/electerious)
- [Donate via PayPal](https://paypal.me/electerious)
- [Buy me a coffee](https://www.buymeacoffee.com/electerious)

### Links

- [Ackee](https://github.com/electerious/Ackee)
- [ackee-tracker](https://github.com/electerious/ackee-tracker)
- [Follow Ackee on X](https://twitter.com/getackee)
