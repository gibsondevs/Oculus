chrome.action.onClicked.addListener(tab=>chrome.windows.create({
 url:chrome.runtime.getURL('panel.html?tab='+tab.id),type:'popup',width:490,height:790
}))
