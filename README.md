
<img width="128" height="128" alt="icon" src="https://github.com/user-attachments/assets/5dcd0e77-b5b2-4952-8f11-d12b6e2d6b13" />


# Yastrub

![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Size](https://img.shields.io/badge/Size-Tiny-lightgrey)


A lightweight Manifest V3 browser extension that lets you search across **Google**, **DuckDuckGo**, **Brave**, or **Bing** from a clean, keyboard-friendly popup search bar[cite: 1, 2, 3, 4].

---

## Features

* **Multi-Engine Switching**: Quickly switch between **Google**, **DuckDuckGo**, **Brave**, and **Bing** directly inside the popup, with dynamic input placeholder updates (`Search <Engine>...`)[cite: 2, 4].
* **Persistent Engine Selection**: Automatically saves your chosen search engine under `yastrub.selectedEngine` using `chrome.storage.local` (with a `localStorage` fallback when opened outside an extension context)[cite: 2].
* **Keyboard-First Workflow**:
  * **Default Shortcut**: Press `Alt+S` to open the Yastrub popup (`_execute_action`)[cite: 1].
  * **Instant Focus & Submit**: Automatically focuses the query input when opened or when changing engines, and submits cleanly on `Enter` or button click (`↵`)[cite: 2, 4].
* **New-Tab Search Results**: Opens encoded search queries in a new browser tab via `chrome.tabs.create` (falling back to `window.open` with `noopener,noreferrer` outside extension tabs)[cite: 2].
* **Dark Monospace UI & Accessibility**: Styled at a compact `340px` width using a dark monospace theme with focus states, `aria-label` attributes, and screen-reader-only labels[cite: 3, 4].
* **Minimal Permissions**: Requests only the `storage` permission to remember your preferred search engine[cite: 1, 2].

---

## Installation (Unpacked / Developer Mode)

Because this is a local Manifest V3 extension, you can load it directly into Chromium-based browsers (such as Google Chrome, Brave, or Microsoft Edge)[cite: 1]:

1. Clone or download this repository to a local folder on your machine (make sure an `icon.png` file is present in the root directory, as referenced by `manifest.json`)[cite: 1].
2. Open your browser's extensions page (for example, `chrome://extensions` or `brave://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the project folder containing `manifest.json`[cite: 1].
5. Pin **Yastrub** to your toolbar if desired, or press `Alt+S` to open the popup[cite: 1].

> **Tip:** To change the `Alt+S` shortcut, edit `commands._execute_action.suggested_key.default` in `manifest.json` to your preferred key combination, save the file, and click the reload button for **Yastrub** on your browser's extensions page[cite: 1].
> 
> <img width="214" height="118" alt="image" src="https://github.com/user-attachments/assets/1822ef3d-abe6-4106-a0d3-dcdd2c82d7f9" />


---

## Project Structure

| File | Purpose |
| :--- | :--- |
| `manifest.json` | Declares Manifest V3 metadata (`v1.0.0`), `storage` permission, popup action, `icon.png` reference, and `Alt+S` command shortcut[cite: 1]. |
| `popup.html` | Defines the popup layout, engine selector (`#engineSelect`), search form (`#searchForm`), and query input (`#queryInput`)[cite: 4]. |
| `popup.css` | Provides the `340px` dark monospace styling, focus highlights, hover states, and `.sr-only` accessibility styles[cite: 3]. |
| `popup.js` | Manages search engine definitions, engine persistence, placeholder updates, query encoding, and opening new search tabs[cite: 2]. |
| `icon.png` | Referenced `128x128` extension icon in `manifest.json` (ensure this asset is added to the repository)[cite: 1]. |

---

## Technical & Privacy Notes

* **No Backend or Tracking**: All logic runs locally in the popup; search queries are sent directly to the selected search engine's search URL[cite: 2, 4].
* **Empty Query Guard**: Blank or whitespace-only queries are ignored on form submission[cite: 2].
* **Adding or Modifying Search Engines**: Edit the `ENGINES` map in `popup.js` to add new search URLs or change the `DEFAULT_ENGINE` (`google`)[cite: 2].
