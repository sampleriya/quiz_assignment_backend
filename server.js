import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './src/db/connectDB.js';

dotenv.config();

const PORT = process.env.PORT || 5000;


connectDB();

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const shutdown = () => {
    console.log('Stopping server...');
    server.close(() => {
        console.log('Server stopped');
        process.exit(0);
    });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
