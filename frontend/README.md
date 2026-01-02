# Ospy Frontend

React-based frontend for the Ospy website monitoring application.

## Features

- ✨ **Add/Edit/Delete Websites**: Manage monitored websites directly from the UI
- 🎨 **Material-UI Design**: Modern, responsive interface
- 📊 **Real-time Updates**: View all configured websites
- 🚀 **TypeScript**: Fully typed for better developer experience

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm start
```

This will start the development server at http://localhost:3000. The app will automatically proxy API requests to the backend running on port 8080.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── WebsiteList.tsx # Displays all websites
│   └── WebsiteForm.tsx # Form for adding/editing
├── services/           # API services
│   └── api.ts         # Backend API calls
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main application component
└── index.tsx          # Application entry point
```

## API Integration

The frontend communicates with the backend through these API endpoints:

- `GET /api/config/websites` - Get all websites
- `POST /api/config/websites` - Add a new website
- `PUT /api/config/websites/{id}` - Update a website
- `DELETE /api/config/websites/{id}` - Delete a website

## Usage

1. **Start the backend**: Make sure the Ospy backend is running on port 8080
2. **Start the frontend**: Run `npm start` in the frontend directory
3. **Open your browser**: Navigate to http://localhost:3000
4. **Manage websites**: Use the UI to add, edit, or delete monitored websites

All changes made through the frontend are automatically saved to the `config.yaml` file and will persist across restarts.
