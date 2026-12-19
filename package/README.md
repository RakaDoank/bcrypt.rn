# bcrypt.rn

bcrypt hashing library for React Native implementation with fast native C++ with true asynchronous in multithreading.

## Table of Contents

- [Compatibility](#compatibility)
- [Installation](#installation)
  - [NPM Registry](#npm-registry)
  - [GitHub Release](#github-release)
- [APIs](#apis)
  - [compare](#compare)
  - [compareSync](#comparesync)
  - [genSalt](#gensalt)
  - [genSaltSync](#gensaltsync)
  - [getRounds](#getrounds)
  - [hash](#hash)
  - [hashSync](#hashsync)
- [Contributing](#contributing)
- [Credits](#credits)

## Compatibility

bcrypt.rn supports for React Native >= 0.79 with new architecture only, and supports for Android, iOS, and macOS (react-native-macos). Windows (react-native-windows) is not yet supported, but feel free to [contribute](https://github.com/RakaDoank/bcrypt.rn/blob/main/CONTRIBUTING.md).

## Installation

You can install the library package either it is from NPM registry or GitHub Release.

### NPM Registry

npm
```
npm install bcrypt.rn
```

Bun Package Manager
```
bun install bcrypt.rn
```

pnpm
```
pnpm install bcrypt.rn
```

### GitHub Release

To install this library from GitHub release

1. Go to this project's [GitHub Release](https://github.com/RakaDoank/bcrypt.rn/releases)
2. Find the `bcrypt.rn-X.X.X.tgz` asset from one of the release versions
3. Copy the asset URL or link (Right click at the asset file name in your browser)

Finally, do the regular installation with the CLI, but with the asset URL

npm
```
npm install https://github.com/.../bcrypt.rn-X.X.X.tgz
```
Bun Package Manager
```
bun install https://github.com/.../bcrypt.rn-X.X.X.tgz
```
pnpm
```
pnpm install https://github.com/.../bcrypt.rn-X.X.X.tgz
```

## APIs

Fortunately, bcrypt.rn functions are similar to the [Node.js bcrypt](https://github.com/kelektiv/node.bcrypt.js) APIs design, but the implementation is tailored for React Native architecture.
You can refer to [Node.js bcrypt usage](https://github.com/kelektiv/node.bcrypt.js#usage) if you do not have experiences with bcrypt usage.

> ⚠️ It is recommended to use asynchronous functions to avoid frame drop or hang unexpectedly due to long blocking a main/UI and JavaScript thread.

### compare
```ts
declare function(password: string | ArrayBuffer, encrypted: string): Promise<boolean>
```
- `password` (Required) The data to be compare
- `encrypted` (Required) The second data to be compare to
- Returns a promise to be either resolved with the comparison result salt or rejected with an Error

### compareSync
```ts
declare function(password: string | ArrayBuffer, encrypted: string): boolean
```

---

### genSalt
```ts
declare function(rounds?: number, minor?: "a" | "b"): Promise<string>
```
- `rounds` (Optional) The cost of processing the data. Default 10
- `minor` (Optional) The minor version of bcrypt to use. Either "a" or "b". Default "b"
- Returns a promise to be either resolved with the generated salt or rejected with an Error

### genSaltSync
```ts
declare function(rounds?: number, minor?: "a" | "b"): string
```

---

### getRounds
```ts
declare function(encrypted: string): number
```
- `encrypted` (Required) Hash from which the number of rounds used should be extracted
- Returns the number of rounds used to encrypt a given hash

---

### hash
```ts
declare function(password: string | ArrayBuffer, saltOrRounds: number | string): Promise<string>
```
- `password` (Required) The data to be encrypted
- `saltOrRounds` (Required) The salt to be used in encryption. If specified as a number, then a salt will be generated with the specified number of rounds and used
- Returns a promise to be either resolved with the encrypted data salt or rejected with an Error

### hashSync
```ts
declare function(password: string | ArrayBuffer, saltOrRounds: number | string): string
```

---

## Contributing

See [Contributing](https://github.com/RakaDoank/bcrypt.rn/blob/main/CONTRIBUTING.md) for more information to help you get started with your contributions.

## Credits

The source code for bcrypt implementation comes from few sources:

- OpenBSD – bcrypt.cc, blowfish.cc, and node_blf.h source code
- Thanks to https://github.com/kelektiv/node.bcrypt.js for the API design inspiration
