# Driver Attendance & Salary Management App

A simple, easy-to-use web application for managing driver attendance, advances, and salary calculations. Built with React and localStorage for offline data persistence.

## Features

- **Driver Management**: Add, edit, and delete driver profiles with monthly salary information
- **Calendar-Based Attendance**: Click-to-mark attendance system with visual calendar interface
- **Advance Tracking**: Record and manage salary advances with date and notes
- **Salary Calculation**: Automatic monthly salary computation (Fixed Salary - Advances)
- **Data Export/Import**: Backup and restore data via JSON files
- **Mobile-Friendly**: Responsive design optimized for touch devices
- **Offline-First**: All data stored locally in browser localStorage

## Tech Stack

- **Frontend**: React 19
- **Styling**: Plain CSS (responsive)
- **Calendar UI**: react-calendar
- **Data Persistence**: localStorage
- **Build Tool**: Create React App (CRA)

## Project Structure

```
/app/frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Driver list sidebar
│   │   ├── DriverForm.jsx         # Add/Edit driver modal
│   │   ├── CalendarView.jsx       # Attendance calendar
│   │   ├── AdvancePanel.jsx       # Advance management
│   │   └── SalarySummary.jsx      # Salary breakdown
│   ├── hooks/
│   │   └── useLocalStorageState.js # Custom localStorage hook
│   ├── utils/
│   │   ├── storage.js             # localStorage helpers
│   │   └── salary.js              # Salary calculation logic
│   ├── data/
│   │   └── sampleData.js          # Initial sample data
│   ├── App.js                     # Main application
│   ├── App.css                    # Application styles
│   ├── index.js                   # Entry point
│   └── index.css                  # Global styles
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- yarn package manager

### Quick Start

1. **Install dependencies**:
   ```bash
   cd /app/frontend
   yarn install
   ```

2. **Start development server**:
   ```bash
   yarn start
   ```

3. The app will open at `http://localhost:3000`

## Usage Guide

### 1. Managing Drivers

- **Add Driver**: Click "Add Driver" button in sidebar
- **Edit Driver**: Select a driver, then click "Edit Driver"
- **Delete Driver**: Click "Edit Driver" → "Delete" (removes all related data)

### 2. Marking Attendance

1. Select a driver from the sidebar
2. Go to "Attendance" tab
3. Click on any date in the calendar to mark as present (green)
4. Click again to remove the attendance mark
5. View total present days and list of dates below the calendar

### 3. Managing Advances

1. Select a driver and go to "Advances" tab
2. Click "+ Add Advance"
3. Enter amount, date, and optional note
4. View list of all advances (most recent first)
5. Delete any advance entry as needed

### 4. Viewing Salary Summary

1. Select a driver and go to "Salary" tab
2. Use Prev/Next buttons to navigate months
3. View breakdown:
   - Fixed Salary (monthly salary)
   - Total Advances (sum of advances in selected month)
   - Net Salary (fixed - advances)
4. See detailed list of advances for the month

### 5. Backup & Restore

- **Export**: Click "Export Data" to download JSON backup file
- **Import**: Click "Import Data" and select a previously exported JSON file

## Data Schema

### Driver
```javascript
{
  id: string,           // UUID
  name: string,         // Driver name
  monthlySalary: number, // Monthly fixed salary
  phone?: string        // Optional phone number
}
```

### Attendance
```javascript
{
  id: string,           // UUID
  driverId: string,     // Reference to driver
  date: 'YYYY-MM-DD',   // Attendance date
  status: 'present'     // Status (present/absent/half/leave)
}
```

### Advance
```javascript
{
  id: string,           // UUID
  driverId: string,     // Reference to driver
  date: 'YYYY-MM-DD',   // Advance date
  amount: number,       // Advance amount
  note?: string         // Optional note
}
```

## Sample Data

On first launch, the app loads with 4 sample drivers with pre-filled attendance and advances for testing. This data can be cleared by importing an empty JSON file or by deleting all drivers.

## localStorage Key

All data is stored under a single key: `driverAttendanceApp_v1`

## Adapting for Other Platforms

### Mobile (React Native)
Replace `storage.js` functions to use:
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
```

### Desktop (Electron)
Replace `storage.js` functions to use:
```javascript
const Store = require('electron-store');
const store = new Store();
```

## Testing

### Manual Test Cases

1. **Driver CRUD**:
   - Add new driver → verify appears in sidebar
   - Edit driver salary → verify updated in summary
   - Delete driver → verify all related data removed

2. **Attendance Toggle**:
   - Mark date as present → date turns green
   - Click again → present mark removed
   - Check attendance summary → count updates correctly

3. **Advance Deduction**:
   - Add advance with amount
   - View salary summary → verify advance deducted from salary
   - Delete advance → verify salary recalculated

4. **Export/Import**:
   - Add test data
   - Export to JSON
   - Clear browser data (localStorage)
   - Import JSON → verify all data restored

5. **Mobile Responsiveness**:
   - Test on mobile screen size
   - Verify sidebar scrolls properly
   - Verify calendar is touch-friendly
   - Verify all buttons are easily tappable

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Optimized for touch

## Data Privacy

- All data is stored locally in your browser
- No data is sent to any server
- Clear browser data to remove all information

## Future Enhancements

Potential features for future versions:
- Cloud sync with backend
- Multiple users/accounts
- Attendance reports (PDF export)
- SMS/Email notifications
- Per-day salary calculation
- Fuel/expense tracking
- Multi-language support

## Troubleshooting

**Issue**: Data lost after clearing browser cache  
**Solution**: Use Export feature regularly to backup data

**Issue**: Calendar dates not clickable  
**Solution**: Ensure you're not clicking on disabled dates (future dates)

**Issue**: Import not working  
**Solution**: Verify JSON file format matches the schema

## License

This project is provided as-is for personal and commercial use.

## Support

For issues or questions, please check:
1. This README file
2. Browser console for error messages
3. Verify localStorage is enabled in browser settings
