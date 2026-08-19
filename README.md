# DigiSkills LMS Speedcontrol Plugin for Chrome

A lightweight browser extension designed to enhance the DigiSkills LMS experience. It provides custom playback controls and automates progress tracking for embedded YouTube videos.

## Problem
* Repeated intro animation in LMS lecture videos
* Repetitive playback speed adjustments which is a significant issue

## Features
*   **Auto-Skip Intro:** Automatically skips the first 10 seconds of a video.
*   **Custom Speed Hotkeys:** Use `<` and `>` to decrease or increase video playback speed up to 4.0x.
*   **Live Speed Tracking:** Displays the real-time playback speed directly on the completion button.

## Installation (Developer Mode)
1. Clone this repository or download the ZIP file.
2. Open your Chromium-based browser (Chrome, Edge, Brave) and go to the extensions page (`chrome://extensions/`).
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the folder containing this extension's files.
5. Navigate to the DigiSkills LMS, and the extension will load automatically.

## Tech Stack
*   JavaScript (ES6)
*   HTML/CSS DOM Manipulation
*   Chrome Extension Manifest V3
