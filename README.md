# 📦 Inventory Management App

A full-featured mobile inventory management app built with 
React Native and Expo — designed for small businesses to 
track stock, manage products, and get low stock alerts.

## ✨ Features

- 📊 **Dashboard** — total products, stock value, low stock alerts
- 📦 **Inventory** — searchable, filterable product list
- ➕ **Add Product** — form with validation and category picker
- 🔍 **Product Detail** — view, edit, delete, quick quantity control
- ⚠️ **Low Stock Alerts** — automatic warnings when stock runs low
- 🚀 **Lazy Loading** — FlatList loads products in batches of 10

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React Native + Expo | Mobile framework |
| Expo Router | File-based navigation |
| Redux Toolkit | Global product state |
| Zustand | Search & filter UI state |
| TypeScript | Type safety |

## ⚡ Performance

- `React.memo()` on every component
- `useMemo` for filtered lists and dashboard stats
- `useCallback` for all event handlers
- `useDebounce` hook for search input
- FlatList lazy loading with `onEndReached`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo Go app on your phone

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/inventory-app.git
cd inventory-app
npm install
npx expo install expo-asset expo-font expo-constants expo-linking expo-splash-screen expo-web-browser
npx expo start
```

### Run on your device
- Scan the QR code with **Expo Go** (Android/iOS)
- Press `a` for Android emulator
- Press `w` for web browser

## 📁 Project Structure
