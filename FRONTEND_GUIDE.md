# Quick Start Guide

## Running Ospy with the New Frontend

### 1. Install Frontend Dependencies

Open a terminal in the project root and run:

```powershell
cd frontend
npm install
```

### 2. Start the Backend

In one terminal, start the Ospy backend:

```powershell
# From the project root
go run cmd/ospy/main.go
```

The backend will start on http://localhost:8080

### 3. Start the Frontend

In another terminal, start the React frontend:

```powershell
# From the project root
cd frontend
npm start
```

The frontend will open automatically at http://localhost:3000

## Using the Frontend

1. **View Websites**: All websites from your config.yaml will be displayed
2. **Add Website**: Click the "Add Website" button in the top right
3. **Edit Website**: Click the edit icon on any website card
4. **Delete Website**: Click the delete icon on any website card

All changes are immediately saved to your `config.yaml` file.

**⚠️ Important**: After making changes (add/edit/delete), you need to **restart the backend** for the monitoring to pick up the new configuration. 

To restart:
1. Stop the backend (Ctrl+C in the terminal running the backend)
2. Start it again: `go run cmd/ospy/main.go`

## Features

- ✅ Add new websites to monitor
- ✅ Edit existing website configurations
- ✅ Delete websites from monitoring
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Real-time updates
- ✅ Persistent storage (saves to config.yaml)

## Troubleshooting

**Frontend can't connect to backend:**
- Make sure the backend is running on port 8080
- Check that the `proxy` setting in `frontend/package.json` is set to `http://localhost:8080`

**Changes not persisting:**
- Ensure the backend has write permissions to `configs/config.yaml`
- Check the backend logs for any errors

**Port already in use:**
- Frontend: Set a different port with `PORT=3001 npm start`
- Backend: Modify the port in `configs/config.yaml`
