import { z } from 'zod';

/**
 * Define the schema for environment variables
 * Add all required environment variables here
 */
const envSchema = z.object({
  // API Configuration
  VITE_API_URL: z.string().url().optional(),
  VITE_API_TIMEOUT: z.string().regex(/^\d+$/).transform(Number).optional(),
  
  // Environment Mode
  NODE_ENV: z.enum(['development', 'production']).default('development'),
});

/**
 * Validate environment variables
 * @throws {Error} If validation fails
 * @returns {Object} Validated and parsed environment variables
 */
function validateEnv() {
  try {
    const parsed = envSchema.parse(process.env);
    console.log('✓ Environment variables validated successfully');
    return parsed;
  } catch (error) {
    console.error('❌ Environment validation failed:', error.message);
    throw new Error('Invalid environment variables');
  }
}

validateEnv();
