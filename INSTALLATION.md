# Quick Installation & Setup Guide

## Step-by-Step Instructions

### 1️⃣ Install Frontend Dependencies

Open PowerShell in the project directory:

```powershell
cd C:\Users\ravik\Desktop\ospy\frontend
npm install
```

This will install:
- React & TypeScript
- Material-UI components
- Axios for API calls
- All other dependencies

**Expected time**: 2-3 minutes

### 2️⃣ Start the Backend

In a **new PowerShell terminal**:

```powershell
cd C:\Users\ravik\Desktop\ospy
go run cmd/ospy/main.go
```

You should see:
```
Ospy started - monitoring 2 websites every 30s
Web dashboard: http://0.0.0.0:8080
Press Ctrl+C to stop
```

### 3️⃣ Start the Frontend

In **another new PowerShell terminal**:

```powershell
cd C:\Users\ravik\Desktop\ospy\frontend
npm start
```

Your browser will automatically open to: http://localhost:3000

## What You'll See

### Frontend Dashboard

- **Header**: "Ospy - Website Monitor" with a Refresh button
- **Info Banner**: Notification about restarting backend after changes
- **Website Cards**: Shows all configured websites (Google, GitHub initially)
- **Add Website Button**: Top right corner

### Adding a New Website

1. Click "Add Website" button
2. Fill in the form:
   - **Name**: e.g., "My Blog"
   - **URL**: e.g., "https://myblog.com"
   - **Method**: Select "GET" (default)
   - **Expected Status**: 200 (default)
3. Click "Add"
4. See success notification
5. **Restart backend** to start monitoring

### Editing a Website

1. Click the ✏️ (edit) icon on any website card
2. Modify the fields
3. Click "Update"
4. **Restart backend** to apply changes

### Deleting a Website

1. Click the 🗑️ (delete) icon
2. Confirm the deletion
3. Website removed from config
4. **Restart backend** to stop monitoring

## Important Notes

⚠️ **Must restart backend** after any changes for monitoring to pick up new configuration

✅ Changes are **immediately saved** to `configs/config.yaml`

🔄 Use the **Refresh button** to reload website list from backend

## Verification Checklist

- [ ] Frontend dependencies installed (`npm install` completed)
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] Can see existing websites (Google, GitHub)
- [ ] Can add a new website
- [ ] Can edit an existing website
- [ ] Can delete a website
- [ ] Changes saved to config.yaml

## File Locations

- **Config file**: `C:\Users\ravik\Desktop\ospy\configs\config.yaml`
- **Database**: `C:\Users\ravik\Desktop\ospy\data\ospy.db`
- **Frontend code**: `C:\Users\ravik\Desktop\ospy\frontend\src\`

## Screenshots of Expected UI

### Main Dashboard
```
╔══════════════════════════════════════════════════╗
║  Ospy - Website Monitor              [Refresh]  ║
╠══════════════════════════════════════════════════╣
║  ℹ️ After adding, editing, or deleting websites,║
║     please restart the backend...        [×]    ║
╠══════════════════════════════════════════════════╣
║  Monitored Websites          [+ Add Website]    ║
║                                                  ║
║  ┌──────────────┐  ┌──────────────┐            ║
║  │ Google       │  │ GitHub       │            ║
║  │ google.com   │  │ github.com   │            ║
║  │ GET | 200    │  │ GET | 200    │            ║
║  │ Enabled      │  │ Enabled      │            ║
║  │          ✏️ 🗑️ │  │          ✏️ 🗑️ │            ║
║  └──────────────┘  └──────────────┘            ║
╚══════════════════════════════════════════════════╝
```

### Add Website Dialog
```
╔══════════════════════════════════╗
║  Add New Website                 ║
╠══════════════════════════════════╣
║  Website Name: [____________]    ║
║  URL: [____________________]     ║
║  HTTP Method: [GET ▼]            ║
║  Expected Status: [200]          ║
║                                  ║
║         [Cancel]  [Add]          ║
╚══════════════════════════════════╝
```

## Troubleshooting

### Issue: "npm" is not recognized
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution**: 
```powershell
$env:PORT=3001; npm start
```

### Issue: Backend API calls failing
**Solution**: 
- Verify backend is running on port 8080
- Check `package.json` has `"proxy": "http://localhost:8080"`

### Issue: Changes not showing
**Solution**: Click the "Refresh" button in the top right

## Next Steps After Setup

1. ✅ Test adding a website through the UI
2. ✅ Verify it appears in `configs/config.yaml`
3. ✅ Restart backend and confirm monitoring starts
4. ✅ Try editing and deleting websites
5. 📖 Read [FRONTEND_IMPLEMENTATION.md](FRONTEND_IMPLEMENTATION.md) for full details

---

**Congratulations!** 🎉 You can now manage your monitored websites through a modern web interface!
