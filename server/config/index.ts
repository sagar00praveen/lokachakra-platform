export const config = {
    port: process.env.PORT || 8080,
    mongodbUri: process.env.MONGO_URI || "mongodb://localhost:27017/lokachakra",
    jwtSecret: process.env.JWT_SECRET || "default_secret",
    env: process.env.NODE_ENV || "development",
};
