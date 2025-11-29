require('dotenv').config(); // Load .env file

const express = require('express');
const expressLayout = require('express-ejs-layouts');
const methodOverride=require('method-override');
const cookieParser=require('cookie-parser');
const session=require('express-session');
const MongoStore=require('connect-mongo');

const connectDB = require('./server/config/db');
const {isActiveRoute}=require('./server/helpers/routeHelpers');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB()
    .then(() => console.log('Database connection successful'))
    .catch(err => console.error(`Database connection error: ${err.message}`));

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method',{methods: ['POST', 'GET']
}));

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
}));

app.use(express.static('public'));

// Templating Engine
app.use(expressLayout);
app.set('layout', './layouts/main');
app.set('view engine', 'ejs');

app.locals.isActiveRoute=isActiveRoute;

app.use('/', require('./server/routes/main'));
app.use('/', require('./server/routes/admin'));


app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
