const {app,BrowserWindow,Menu,shell}=require("electron");
const path=require("path");
app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  const w=new BrowserWindow({width:760,height:900,icon:path.join(__dirname,"docs/icon-512.png")});
  w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith("https://"))shell.openExternal(url);return{action:"deny"}});
  w.loadFile("docs/index.html");
});
app.on("window-all-closed",()=>app.quit());
