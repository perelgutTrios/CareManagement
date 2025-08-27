# MongoDB Setup

This folder contains instructions and configuration for running MongoDB for the CareManagement backend.

## Local Setup
1. Download and install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start the MongoDB server:
   - On Windows, run: `mongod --dbpath C:\data\db` (create the folder if needed)
   - Default port is 27017
3. The backend connects to: `mongodb://localhost:27017/caremanagement`

## Database Initialization
- No manual schema setup is required; Spring Boot will create collections as needed.
- You can use MongoDB Compass for GUI management: https://www.mongodb.com/products/compass

## Next Steps
- Ensure MongoDB is running before starting the backend.
- Backend will automatically create the `users` collection on first registration.
