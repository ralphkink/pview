# pview

A web application for managing master folders with a SQLite backend.

## Initial install

- Clone github repo
- Keep only the files in the root dir, folders web/server/data, etc. can be deleted
- Run build-run.sh to create the container
- Eenter the container with enter.sh
- In /app dir, clone the repo again (after gh auth login)
- Obviously the docker files are not needed inside the container, they are there just to keep everything in one repo
- After first entering the container, move smbcredentials.example to /app/smbcredentials and add the real credentials.
- Restart the container to mount the smb share


## Features

- Angular frontend for folder management
- Express backend API
- SQLite database for persistent storage
- CRUD interface for managing master folders
- SMB/CIFS share mounting support

## Project Structure

```
/app
├── web/                      # Angular frontend application
│   ├── src/
│   │   └── app/
│   │       ├── app.component.*
│   │       ├── app.module.ts
│   │       ├── home/         # Home page component
│   │       ├── masterfolder/ # CRUD interface component
│   │       └── services/     # API services
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
├── server.js                 # Express backend server
├── package.json              # Backend dependencies
├── dockerfile                # Container configuration
├── docker-compose.yml        # Docker Compose setup
├── data/                     # Database storage directory
├── build-run.sh             # Build and run script
└── enter.sh                 # Container entry script
```

## Installation

### Backend Setup
```bash
cd /app
npm install
```

### Frontend Setup
```bash
cd /app/web
npm install
```

## Running the Application

### Development

1. Start the backend server:
```bash
cd /app
npm start
# Server runs on http://localhost:3001
```

2. In another terminal, start the Angular development server:
```bash
cd /app/web
npm start
# Frontend runs on http://localhost:4200
```

3. Open your browser and navigate to `http://localhost:4200`

### Docker

Build and run with Docker Compose:
```bash
docker-compose up -d
```

## Configuration

### SMB Credentials

Copy the example credentials file:
```bash
cp smbcredentials.example smbcredentials
```

Edit `smbcredentials` with your SMB share credentials:
```
username=your_username
password=your_password
```

## Database

The SQLite database is stored at `/app/data/pview.db` and is created automatically on first run.

### Master Folders Table

```sql
CREATE TABLE masterfolder (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  path TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## API Endpoints

- `GET /api/masterfolders` - Get all master folders
- `GET /api/masterfolders/:id` - Get a specific master folder
- `POST /api/masterfolders` - Create a new master folder
- `PUT /api/masterfolders/:id` - Update a master folder
- `DELETE /api/masterfolders/:id` - Delete a master folder
- `GET /api/health` - Health check

## Technologies

- **Frontend**: Angular 17
- **Backend**: Express.js
- **Database**: SQLite3
- **Container**: Docker & Docker Compose

## License

MIT
