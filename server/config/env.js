const requiredEnv = ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL'];

const validateEnv = () => {
  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error(`Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }
};

export default validateEnv;