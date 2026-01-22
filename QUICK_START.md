# Quick Start Guide - Driver Attendance App

## Running the App

```bash
cd /app/frontend
yarn start
```

The app will open at: http://localhost:3000

## Main Features

### 1️⃣ Driver Management
- Click **"+ Add Driver"** to add a new driver
- Click on any driver in the sidebar to select them
- Click **"Edit Driver"** to modify or delete a driver

### 2️⃣ Marking Attendance
- Select a driver from sidebar
- Click on the **"Attendance"** tab
- Click any date on the calendar to mark as Present (turns green)
- Click again to remove the attendance mark
- View total present days below the calendar

### 3️⃣ Managing Advances
- Select a driver and go to **"Advances"** tab
- Click **"+ Add Advance"** button
- Enter amount, date, and optional note
- Click **"Delete"** to remove an advance

### 4️⃣ Viewing Salary
- Select a driver and go to **"Salary"** tab
- Use **Prev/Next** buttons to navigate months
- See breakdown:
  - ✅ Fixed Salary (monthly salary)
  - ❌ Total Advances (deducted this month)
  - 💰 Net Salary (what driver receives)

### 5️⃣ Backup & Restore
- Click **"Export Data"** to download JSON backup
- Click **"Import Data"** to restore from backup file

## Sample Data
The app comes with 4 sample drivers and pre-filled data for testing:
- Rajesh Kumar (₹25,000/month)
- Amit Singh (₹28,000/month)
- Suresh Sharma (₹23,000/month)
- Vijay Patel (₹26,000/month)

## Mobile Access
The app is fully responsive and touch-optimized. Access it from any mobile browser!

## Data Storage
All data is stored in your browser's localStorage. No internet connection required after loading.

**⚠️ Important**: Backup your data regularly using Export feature, as clearing browser data will erase all information.

## Key Benefits
✅ Simple and intuitive interface  
✅ Works offline (no internet needed)  
✅ Mobile-friendly design  
✅ No login required  
✅ Free to use  
✅ Privacy-focused (data stays on your device)

---

For detailed documentation, see: `/app/DRIVER_APP_README.md`
