# YouTube End Recommendation Blocker Extension

Chrome Extension to block the video recommendations that pop up AFTER a video ends (not the in-video end screen cards, but the recommendation panel that appears when playback finishes).

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select this project folder

## How It Works

The extension monitors the video player state and hides recommendation elements when:
- The video has ended (currentTime reaches duration and video is paused)
- The "Up next" / recommendations panel appears after video completion

## Customization

The selectors used to find recommendation elements are defined in `content.js` in the `SELECTORS` object. If YouTube changes their structure, these selectors need to be updated.

## Notes

- Recommendations are hidden when video ends
- Recommendations are shown again when a new video starts playing
- Works with YouTube's single-page application navigation
