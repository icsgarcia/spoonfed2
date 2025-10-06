import dotenv from "dotenv";

dotenv.config();

const config = {
    port: process.env.PORT || 3000,
    accessToken: process.env.ACCESS_TOKEN,
    refreshToken: process.env.REFRESH_TOKEN,
    mongodb_uri: process.env.MONGODB_URI,
};

export default config;
