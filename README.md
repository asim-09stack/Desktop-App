# Desktop-App

An early spike at packaging the **FortLock** password manager — built as an
[Expo](https://expo.dev) mobile app in
[CipherSafe-App](https://github.com/asim-09stack/CipherSafe-App) and served by
[Password-Webapp-Backend](https://github.com/asim-09stack/Password-Webapp-Backend)
— as a desktop application, by loading its web export inside an
[Electron](https://www.electronjs.org) shell.

**Status: incomplete and not functional.** Kept for reference only. The
Electron shell starts and opens a window, but it was never wired up to the
real app bundle, so there is nothing useful to interact with.

## What's actually here

| File | Role |
|------|------|
| `main.js` | Electron main process — creates an 800×600 `BrowserWindow` and handles the macOS activate/quit lifecycle. |
| `preload.js` | Preload script, currently a stub. |
| `index.html` | The page the window loads; a placeholder, not the app. |

The commented-out block at the bottom of `main.js` is the intended direction:
point the window at the Expo dev server (`http://localhost:8081`) in
development and at a built `index.html` in production, with
`contextIsolation` on and `nodeIntegration` off.

The generated Expo web export that used to be committed here (`_expo/`,
hashed `assets/`, and a bundled `renderer.js`) has been removed and is now
ignored — it is build output and should be produced by `npx expo export`
rather than tracked in git.

## Run it

```bash
npm install
npm start
```

## If this were picked up again

The remaining work is to run `npx expo export --platform web` in the
CipherSafe-App repo, load the result from Electron, and restore the secure
`webPreferences` from the commented block. A packaging step
([electron-builder](https://www.electron.build)) would also be needed to ship
an installer.
