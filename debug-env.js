const dotenv = require('dotenv');
const path = require('path');

console.log('Current directory:', process.cwd());
const result = dotenv.config();
console.log('Dotenv result:', result);
console.log('DATABASE_URL:', process.env.DATABASE_URL);
