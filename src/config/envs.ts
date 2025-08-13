import "dotenv/config";
import env from 'env-var';

export const envs = {
    DB_NAME: env.get('DB_NAME').asString(),
    DB_PASSWORD: env.get('DB_PASSWORD').asString(),
    DB_USER: env.get('DB_USER').asString(),
    PORT: env.get('PORT').required().asPortNumber(),
    JWT_SECRET: env.get('JWT_SECRET').required().asString(),
    FRONTEND_URL: env.get('FRONTEND_URL').required().asString(),
};