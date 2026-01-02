# Dynamic Reloading & Embedded Frontend Guide

## 🎉 What's New

### ✅ Dynamic Configuration Reloading
**No more restarts required!** Changes made through the frontend are automatically applied to the monitoring service in real-time.

### ✅ Embedded Frontend
The React frontend is now embedded directly into the Go binary. One executable serves everything!

---

## 🚀 Quick Start

### Option 1: Development Mode (Separate Frontend & Backend)

**Terminal 1 - Backend:**
```powershell
go run cmd/ospy/main.go
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```
- Backend: http://localhost:8080 (API only)
- Frontend: http://localhost:3000 (Full UI)

### Option 2: Production Mode (Single Binary)

**Step 1 - Build:**
```powershell
.\build-with-frontend.ps1
```

**Step 2 - Run:**
```powershell
.\ospy.exe -config configs\config.yaml
```
- Everything available at: http://localhost:8080

---

## 🔧 How Dynamic Reloading Works

### Backend Changes

1. **Scheduler** (`internal/monitor/scheduler.go`):
   - Added `UpdateWebsites()` method
   - Dynamically updates monitored websites list

2. **Monitor** (`internal/monitor/monitor.go`):
   - Added `UpdateWebsites()` method
   - Propagates changes to scheduler

3. **Config API** (`internal/web/config_api.go`):
   - New endpoint: `POST /api/config/reload`
   - Reloads config from file
   - Updates monitor with new websites

4. **Main** (`cmd/ospy/main.go`):
   - Creates `reloadConfig()` function
   - Wires everything together

### Frontend Changes

1. **API Service** (`frontend/src/services/api.ts`):
   - Added `reloadConfig()` method
   - Calls backend reload endpoint

2. **App Component** (`frontend/src/App.tsx`):
   - Automatically calls reload after add/edit/delete
   - Shows success notifications
   - Handles reload errors gracefully

### The Flow

```
User adds/edits/deletes website
         ↓
Frontend saves to config.yaml (via API)
         ↓
Frontend calls /api/config/reload
         ↓
Backend reloads config.yaml
         ↓
Monitor updates website list
         ↓
✅ Changes applied immediately!
```

---

## 📦 Building for Production

### Windows

```powershell
.\build-with-frontend.ps1
```

### Linux/Mac

```bash
chmod +x build-with-frontend.sh
./build-with-frontend.sh
```

### What the Build Script Does

1. ✅ Installs npm dependencies (if needed)
2. ✅ Builds React production bundle
3. ✅ Copies build to `internal/web/frontend/build/`
4. ✅ Embeds frontend into Go binary (using `//go:embed`)
5. ✅ Compiles Go with version info
6. ✅ Creates single executable: `ospy.exe` (Windows) or `ospy` (Linux/Mac)

---

## 🏗️ Project Structure

```
ospy/
├── cmd/ospy/main.go                    # Entry point with reload logic
├── internal/
│   ├── monitor/
│   │   ├── monitor.go                  # UpdateWebsites() method
│   │   └── scheduler.go                # UpdateWebsites() method
│   └── web/
│       ├── server.go                   # Serves embedded frontend
│       ├── config_api.go               # /api/config/reload endpoint
│       └── frontend/build/             # Embedded React build (after build)
├── frontend/
│   ├── src/
│   │   ├── App.tsx                     # Auto-reload logic
│   │   ├── services/api.ts             # reloadConfig() method
│   │   └── components/
│   │       └── RestartNotice.tsx       # Updated message
│   └── build/                          # Production build (created by npm build)
├── build-with-frontend.ps1             # Windows build script
├── build-with-frontend.sh              # Linux/Mac build script
└── configs/config.yaml                 # Configuration file
```

---

## 🎯 Usage Examples

### Adding a Website (Auto-Reload)

```typescript
// Frontend automatically does:
1. Add website → POST /api/config/websites
2. Save to config.yaml
3. Reload config → POST /api/config/reload
4. Monitor picks up new website immediately
```

### Manual Reload (if needed)

You can also manually trigger a reload:

```bash
curl -X POST http://localhost:8080/api/config/reload
```

Response:
```json
{
  "status": "success",
  "message": "Configuration reloaded successfully"
}
```

---

## 🔍 Verification

### Check if Dynamic Reload is Working

1. Start the backend:
   ```powershell
   go run cmd/ospy/main.go
   ```

2. Watch the console output

3. Add a website through frontend

4. Look for this log message:
   ```
   ✅ Configuration reloaded: 3 websites
   Updated monitoring list to 3 websites
   ```

### Check if Frontend is Embedded

1. Build with script:
   ```powershell
   .\build-with-frontend.ps1
   ```

2. Run the binary:
   ```powershell
   .\ospy.exe -config configs\config.yaml
   ```

3. Open http://localhost:8080
   - You should see the React frontend
   - Not the old Go template dashboard

4. Check console - should NOT show:
   ```
   Template error
   ```

---

## 🐛 Troubleshooting

### Frontend Shows "Template error"

**Cause**: React build not embedded properly

**Solution**:
```powershell
# Ensure build exists
cd frontend
npm run build
cd ..

# Copy to embed location
Remove-Item -Recurse -Force internal\web\frontend\build
New-Item -ItemType Directory -Path internal\web\frontend\build -Force
Copy-Item -Recurse frontend\build\* internal\web\frontend\build\

# Rebuild Go binary
go build -o ospy.exe cmd/ospy/main.go
```

### Reload Returns Error

**Cause**: Reload function not wired properly

**Fix**: Check that `main.go` sets the reload function:
```go
configAPI.SetReloadFunc(reloadConfig)
```

### Changes Not Applying

**Symptoms**: 
- Config saved but monitoring unchanged
- No reload log messages

**Solution**:
1. Check backend logs for errors
2. Verify `/api/config/reload` endpoint exists:
   ```bash
   curl -X POST http://localhost:8080/api/config/reload
   ```
3. Check that monitor has `UpdateWebsites()` method

### Frontend Can't Call Reload API

**Symptoms**: 
- "Saved, but reload failed" warning
- Network error in browser console

**Solution**:
1. Verify backend is running
2. Check CORS headers are set
3. Check browser console for errors
4. Try manual curl to test API

---

## 🎉 Benefits

### Before (v1.0)
- ❌ Edit config.yaml manually
- ❌ Restart backend after every change
- ❌ Separate frontend server needed
- ❌ Two processes to manage

### After (v2.0)
- ✅ Edit via web interface
- ✅ Changes apply instantly (no restart!)
- ✅ Single binary includes everything
- ✅ One command to run

---

## 📝 API Endpoints

### Configuration Management

- `GET /api/config/websites` - List all websites
- `POST /api/config/websites` - Add new website
- `PUT /api/config/websites/{id}` - Update website
- `DELETE /api/config/websites/{id}` - Delete website
- `POST /api/config/reload` - **NEW!** Reload configuration

### Statistics & Logs

- `GET /api/stats` - Get monitoring statistics
- `GET /api/logs?website=name` - Get logs for a website

---

## 🔮 Future Enhancements

Possible improvements:
- [ ] WebSocket for real-time status updates
- [ ] File watcher to auto-reload on external config changes
- [ ] Rollback mechanism for failed reloads
- [ ] Health check endpoint for the reload system

---

## 💡 Tips

1. **Development**: Use separate frontend/backend for faster iteration
2. **Production**: Use single binary for easy deployment
3. **Logging**: Watch backend logs to see reload messages
4. **Testing**: Add a test website, watch it appear in next check cycle
5. **Backup**: Config.yaml is auto-saved, but keep backups anyway

---

**Congratulations!** 🎊 You now have dynamic reloading and a single-binary deployment!
