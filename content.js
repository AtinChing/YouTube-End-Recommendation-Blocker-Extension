// delete ytp-fullscreen-grid-main-content div when video url is loaded

(function() {
  'use strict';

  // check if current url is a video watch page
  function isVideoPage() {
    return window.location.pathname.includes('/watch');
  }

  // delete the ytp-fullscreen-grid-main-content div
  function deleteRecommendationDiv() {
    if (!isVideoPage()) return;

    const element = document.querySelector('.ytp-fullscreen-grid-main-content');
    if (element) {
      element.remove();
    }
  }

  // run immediately and also watch for the element to appear
  function init() {
    deleteRecommendationDiv();

    // observe for when the element is added to the dom
    const observer = new MutationObserver(() => {
      deleteRecommendationDiv();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // initialize when page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // handle youtube spa navigation (url changes without full page reload)
  let lastUrl = location.href;
  const urlObserver = new MutationObserver(() => {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl && isVideoPage()) {
      lastUrl = currentUrl;
      // wait a bit for youtube to load the new video page content
      setTimeout(deleteRecommendationDiv, 500);
    }
  });

  urlObserver.observe(document, {
    subtree: true,
    childList: true
  });

})();