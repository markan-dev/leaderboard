export default {
    expirationTime: parseInt(process.env.SESSION_EXPIRATION_TIME, 10),
    secret: process.env.SESSION_SECRET,
    storePath: process.env.SESSION_STORE_PATH,
};
