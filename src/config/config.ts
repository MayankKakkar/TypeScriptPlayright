import * as dotenv from 'dotenv';

dotenv.config();

export const config = {
  baseURL: process.env.BASE_URL || 'https://example.com',
  env: process.env.NODE_ENV || 'dev',
  timeout: parseInt(process.env.TIMEOUT || '5000'),
  username: process.env.TEST_USER || 'testuser',
  password: process.env.TEST_PASSWORD || 'testpassword',
};

export const browserConfig = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: parseInt(process.env.SLOW_MO || '0'),
};

export const retryConfig = {
  maxRetries: process.env.MAX_RETRIES ? parseInt(process.env.MAX_RETRIES) : 2,
  timeout: parseInt(process.env.RESPONSE_TIMEOUT || '30000'),
};
