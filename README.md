# Expense Tracker

A mobile expense tracker built with React Native and Expo.

## Features
- Add, edit and delete expenses (with delete confirmation)
- Categories, search and category filter
- Monthly budget with progress bar and over-budget warning
- Category-wise donut chart
- Bottom tab navigation (Home / Add / Stats)
- Dark mode support
- Data saved on device with AsyncStorage

## Tech Stack
React Native, Expo, React Navigation, AsyncStorage, react-native-svg

## Run Locally
```bash
git clone https://github.com/Priyanshu80prasad/ExpenseTracker.git
cd ExpenseTracker
npm install
npx expo start
```
Scan the QR code with the Expo Go app.

## Project Structure
```
src/
├── components/   (ExpenseItem, DonutChart)
├── hooks/        (useExpenses)
├── screens/      (Home, Add, Stats)
├── utils/        (date helpers)
├── constants.js
└── theme.js
```

## Screenshots
