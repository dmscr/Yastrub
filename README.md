# Yastrub
<br>

<img width="128" height="128" alt="icon" src="https://github.com/user-attachments/assets/5dcd0e77-b5b2-4952-8f11-d12b6e2d6b13" />
<br>

![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Size](https://img.shields.io/badge/Size-Tiny-lightgrey)


Yastrub is a lightweight Manifest V3 browser extension that lets you search across **Google**, **DuckDuckGo**, **Brave**, or **Bing** from a clean, keyboard-friendly popup search bar.

---

## Features

* **Multi-Engine Switching**: Quickly switch between **Google**, **DuckDuckGo**, **Brave**, and **Bing** directly inside the popup, with dynamic input placeholder updates (`Search <Engine>...`).
* **Persistent Engine Selection**: Automatically saves your chosen search engine under `yastrub.selectedEngine` using `chrome.storage.local` (with a `localStorage` fallback when opened outside an extension context).
* **Keyboard-First Workflow**:
  * **Default Shortcut**: Press `Alt+S` to open the Yastrub popup (`_execute_action`).
  * **Instant Focus & Submit**: Automatically focuses the query input when opened or when changing engines, and submits cleanly on `Enter` or button click (`↵`).
* **New-Tab Search Results**: Opens encoded search queries in a new browser tab via `chrome.tabs.create` (falling back to `window.open` with `noopener,noreferrer` outside extension tabs).
* **Dark Monospace UI & Accessibility**: Styled at a compact `340px` width using a dark monospace theme with focus states, `aria-label` attributes, and screen-reader-only labels.
* **Minimal Permissions**: Requests only the `storage` permission to remember your preferred search engine.

---

## Installation

1. On the GitHub repository page, go to **Releases** and download **Source code (zip)** (or click **<> Code** → **Download ZIP** if no release is published yet).
2. Extract (unzip) the downloaded `.zip` file. Open the extracted folder until you see `manifest.json` directly inside it.
3. Make sure an `icon.png` file is in that same folder (`manifest.json` expects `icon.png` in the root extension folder).
4. Open your browser's extensions page (for example, `chrome://extensions` or `brave://extensions`) and turn on **Developer mode**.
5. Click **Load unpacked** and select the folder that contains `manifest.json`.
6. Press `Alt+S` to open the Yastrub popup.

> **Tip:** To change the `Alt+S` shortcut, edit `commands._execute_action.suggested_key.default` in `manifest.json` to your preferred key combination, save the file, and click the reload icon on **Yastrub** in your browser's extensions page.
>
> <img width="214" height="118" alt="Screenshot 2026-12-14 3 59 48 PM" src="https://github.com/user-attachments/assets/0545d51c-42bf-4881-bf83-ddfe782de14c" />


---

## Project Structure

| File | Purpose |
| :--- | :--- |
| `manifest.json` | Declares Manifest V3 metadata (`v1.0.0`), `storage` permission, popup action, `icon.png` reference, and `Alt+S` command shortcut. |
| `popup.html` | Defines the popup layout, engine selector (`#engineSelect`), search form (`#searchForm`), and query input (`#queryInput`). |
| `popup.css` | Provides the `340px` dark monospace styling, focus highlights, hover states, and `.sr-only` accessibility styles. |
| `popup.js` | Manages search engine definitions, engine persistence, placeholder updates, query encoding, and opening new search tabs. |
| `icon.png` | Referenced `128x128` extension icon in `manifest.json` (ensure this asset is added to the repository). |

---

## Technical & Privacy Notes

* **No Backend or Tracking**: All logic runs locally in the popup; search queries are sent directly to the selected search engine's search URL.
* **Empty Query Guard**: Blank or whitespace-only queries are ignored on form submission.
* **Adding or Modifying Search Engines**: Edit the `ENGINES` map in `popup.js` to add new search URLs or change the `DEFAULT_ENGINE` (`google`).
