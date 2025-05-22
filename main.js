const { app, BrowserWindow } = require('electron')
const path = require('node:path')


const createWindow = () => {
    const win = new BrowserWindow({
      width: 800,
      height: 600,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js')
      }
    })
  
    win.loadFile('index.html')
  }

  app.whenReady().then(() => {
    createWindow()
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })

  app.whenReady().then(() => {
    createWindow()
  
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })

// const { app, BrowserWindow } = require('electron');
// const path = require('node:path');
// const isDev = require('electron-is-dev');

// const createWindow = () => {
//   const win = new BrowserWindow({
//     width: 800,
//     height: 600,
//     webPreferences: {
//       preload: path.join(__dirname, 'preload.js'),
//       contextIsolation: true,
//       enableRemoteModule: false,
//       nodeIntegration: false,
//     },
//   });

//   if (isDev) {
//     // If in development mode, load the Expo development server URL
//     win.loadURL('http://localhost:8081'); // Your Expo dev server URL
//   } else {
//     // If in production mode, load the index.html file from the web build
//     win.loadFile( 'index.html');
//   }
// };

// app.whenReady().then(() => {
//   createWindow();

//   app.on('activate', () => {
//     if (BrowserWindow.getAllWindows().length === 0) createWindow();
//   });
// });

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') app.quit();
// });
