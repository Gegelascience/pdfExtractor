chrome.action.onClicked.addListener((tab) => {
    chrome.tabs.create({
        url: 'pdfExtractor.html'
      })
  });