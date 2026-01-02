# 🚀 Ospy Quick Reference Card

## Commands Cheat Sheet

### Development Mode
```powershell
# Terminal 1 - Backend
go run cmd/ospy/main.go

# Terminal 2 - Frontend  
cd frontend
npm start
```
**URLs:**
- Frontend: http://localhost:3000
- API: http://localhost:8080

---

### Production Mode
```powershell
# Build (once)
.\build-with-frontend.ps1

# Run
.\ospy.exe -config configs\config.yaml
```
**URL:** http://localhost:8080 (everything)

---

## Key Features

| Feature | Status |
|---------|--------|
| Add websites via UI | ✅ |
| Edit websites via UI | ✅ |
| Delete websites via UI | ✅ |
| Auto-reload (no restart!) | ✅ |
| Embedded frontend | ✅ |
| Single binary | ✅ |

---

## API Endpoints

```
GET    /api/config/websites      # List all
POST   /api/config/websites      # Add new
PUT    /api/config/websites/{id} # Update
DELETE /api/config/websites/{id} # Delete
POST   /api/config/reload        # Reload config ← NEW!
GET    /api/stats                # Statistics
```

---

## Files Changed

**Backend (Go):**
- `internal/monitor/scheduler.go` - Added UpdateWebsites()
- `internal/monitor/monitor.go` - Added UpdateWebsites()
- `internal/web/config_api.go` - Added reload endpoint
- `internal/web/server.go` - Embedded frontend serving
- `cmd/ospy/main.go` - Wired reload functionality

**Frontend (React):**
- `src/services/api.ts` - Added reloadConfig()
- `src/App.tsx` - Auto-calls reload
- `src/components/RestartNotice.tsx` - Updated message

**Scripts:**
- `build-with-frontend.ps1` - Windows build
- `build-with-frontend.sh` - Linux/Mac build

---

## Common Tasks

### Add a Website
1. Click "Add Website"
2. Fill form (name, URL, method, status)
3. Click "Add"
4. ✅ Auto-reloaded!

### Edit a Website
1. Click ✏️ on website card
2. Modify fields
3. Click "Update"
4. ✅ Auto-reloaded!

### Delete a Website
1. Click 🗑️ on website card
2. Confirm deletion
3. ✅ Auto-reloaded!

### Build for Deployment
```powershell
.\build-with-frontend.ps1
# Creates: ospy.exe (single binary)
```

### Deploy
```powershell
# Copy to server:
- ospy.exe
- configs/config.yaml

# Run:
.\ospy.exe -config configs\config.yaml
```

---

## Verification

### Check Dynamic Reload Works
```powershell
# Watch backend logs
go run cmd/ospy/main.go

# Add a website in UI
# Look for: "✅ Configuration reloaded: X websites"
```

### Check Embedded Frontend Works
```powershell
.\build-with-frontend.ps1
.\ospy.exe -config configs\config.yaml

# Open http://localhost:8080
# Should see React UI (not Go template)
```

---

## Troubleshooting Quick Fixes

**Frontend not embedded?**
```powershell
cd frontend; npm run build; cd ..
.\build-with-frontend.ps1
```

**Reload not working?**
```powershell
curl -X POST http://localhost:8080/api/config/reload
# Check response & backend logs
```

**Port conflict?**
```yaml
# Edit configs/config.yaml
web:
  port: 8081
```

---

## Log Messages to Look For

✅ **Success:**
```
✅ Configuration reloaded: 3 websites
Updated monitoring list to 3 websites
Monitor: Updated website list (3 websites)
```

❌ **Error:**
```
Failed to reload configuration: <error>
```

---

## Documentation

- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Full overview
- [DYNAMIC_RELOAD_GUIDE.md](DYNAMIC_RELOAD_GUIDE.md) - Technical guide
- [FRONTEND_IMPLEMENTATION.md](FRONTEND_IMPLEMENTATION.md) - Frontend details
- [INSTALLATION.md](INSTALLATION.md) - Setup guide

---

## Before vs After

### v1.0 (Before)
```powershell
# Edit config.yaml manually
notepad configs\config.yaml

# Restart backend
Ctrl+C
go run cmd/ospy/main.go
```

### v2.0 (After)
```powershell
# Edit via UI
# http://localhost:8080
# ✅ Auto-reloads, no restart!
```

---

## Build Info

**Version:** 2.0.0
**Build Date:** Generated during build
**Git Commit:** Generated during build

Check with:
```powershell
.\ospy.exe -version
```

---

**🎉 Happy Monitoring!**
