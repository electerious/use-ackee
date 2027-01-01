# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Updated React and React DOM to 19.3.1 and the shared ESLint configuration to 7.0.1

## [5.0.0] - 2026-12-31

### Added

- TypeScript declarations for the hook and its options

### Changed

- Require React 18 or 19
- Publish the hook as an ES module with default and named exports. CommonJS consumers must access the `default` or `useAckee` export
- Updated `ackee-tracker` to 6.1.0
- Test on Node.js 24.x and 26.x
- Updated the CI workflow to `actions/checkout` and `actions/setup-node`
- Updated `eslint`, `prettier`, `@electerious/eslint-config`, and `@electerious/prettier-config`

## [4.0.0] - 2026-10-08

### Changed

- Requires Node.js 24.15.0 or newer
- Supports React 19

## [3.1.0] - 2024-06-13

### Changed

- Support for React 16.8, 17 and 18

## [3.0.1] - 2022-01-09

### Added

- Console warning when called without `pathname`

### Fixed

- `ReferenceError: location is not defined` error when called in isomorphic code

## [3.0.0] - 2021-02-21

### Changed

- Requires React 17 or newer

## [2.0.0] - 2021-01-24

### Changed

- Requires Ackee v3 or newer

### Fixed

- Changing the server URL, domain id or an option should recreate the instance

## [1.0.1] - 2020-09-20

### Changed

- Updated dependencies

## [1.0.0] - 2020-08-15

### Changed

- Updated [`ackee-tracker`](https://github.com/electerious/ackee-tracker) to support Ackee v2
- Dropped support for older Ackee versions (< 2.0)

## [0.3.0] - 2020-05-26

### Fixed

- Stop updating a record when the component unmounts

## [0.2.0] - 2020-03-20

### Changed

- Updated dependencies
- Test with Node.js 10 and 12

## [0.1.0] - 2019-11-10

### Added

- Everything
