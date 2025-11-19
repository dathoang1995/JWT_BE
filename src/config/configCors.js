import "dotenv/config";

const configCors = (app) => {
    app.use((req, res, next) => {
          res.setHeader('Access-Control-Allow-Origin',process.env.REACT_URL); // Or '*' for all origins
          // res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
          // res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          next();
        });
};

export default configCors;
