# use-ackee

![Test](https://github.com/electerious/use-ackee/actions/workflows/test.yml/badge.svg)

Use [Ackee](https://github.com/electerious/Ackee) in React.

## Install

Requires Node.js 24.15.0 or newer and React 18 or 19.

```
npm install use-ackee
```

_or_

```
yarn add use-ackee
```

## Usage

Import and call `use-ackee` in a component responsible for the routing or inside your routes. Make sure that only one `use-ackee` hook is actively rendered to avoid redundant records.

```jsx
import useAckee from 'use-ackee'

function Analytics({ pathname }) {
  useAckee(
    pathname,
    {
      server: 'https://example.com',
      domainId: 'hd11f820-68a1-11e6-8047-79c0c2d9bce0',
    },
    {
      detailed: false,
      ignoreLocalhost: true,
      ignoreOwnVisits: true,
    },
  )

  return null
}
```

The hook is also available as the named export `useAckee`. In Next.js App Router, call it from a Client Component.

Ackee will create a new record every time the `pathname` changes. An undefined or empty `pathname` will be skipped. Use `/` for the root instead.

This hook is a no-op on the server for safe usage during server-side rendering.

## API

### Parameters

- `pathname` `{?String}` Current path.
- `environment` `{Object}` An object that contains details about your [Ackee](https://github.com/electerious/Ackee) installation. Provide the server URL with or without a trailing slash.
- `options` `{Object}` Optional [Ackee options](https://github.com/electerious/ackee-tracker#options).
