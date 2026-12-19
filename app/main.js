'use strict';

const electron = require('electron');
const path = require('path');
const url = require('url');
const shell = electron.shell;
const app = electron.app; // Module to control application life.
const BrowserWindow = electron.BrowserWindow; // Module to create native browser window.

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
var mainWindow = null;

function openSafeExternal(targetUrl) {
  try {
    var parsed = new url.URL(targetUrl);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      shell.openExternal(targetUrl);
    }
  } catch (err) {
    // Ignore malformed or unsupported URLs.
  }
}

function openFilePath(filePath) {
  if (typeof shell.openPath === 'function') {
    shell.openPath(filePath);
  } else if (typeof shell.openItem === 'function') {
    shell.openItem(filePath);
  }
}

// Quit when all windows are closed.
app.on('window-all-closed', function () {
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('open-file', function (event, filePath) {
  event.preventDefault();
  openFilePath(filePath);
});

app.on('open-url', function (event, targetUrl) {
  event.preventDefault();
  openSafeExternal(targetUrl);
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.on('ready', function () {
  // Create the browser window.
  mainWindow = new BrowserWindow({width: 800, height: 600});

  // Load the index.html of the app.
  mainWindow.loadURL(url.format({
    pathname: path.join(__dirname, 'index.html'),
    protocol: 'file:',
    slashes: true
  }));

  // Open DevTools only in development.
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.webContents.on('new-window', function (event, targetUrl) {
    event.preventDefault();
    openSafeExternal(targetUrl);
    return false;
  });

  // Emitted when the window is closed.
  mainWindow.on('closed', function () {
    mainWindow = null;
  });
});
