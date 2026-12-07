// require("node:dns").setServers(["8.8.8.8", "8.8.4.4"]);

// if(process.env.NODE_ENV !="production"){
// require("dotenv").config();
// }




// const express = require("express");
// const app = express();

// const mongoose = require("mongoose");
// const path = require("path");
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");
// const ExpressError = require("./utils/ExpressError.js");
// const session=require("express-session");
// const MongoStore = require('connect-mongo').default;
// const flash=require("connect-flash");
// const passport=require("passport");
// const LocalStrategy=require("passport-local");
// const User=require("./modles/user.js");

// const listingRouter = require("./routes/listing.js");
// const reviewRouter = require("./routes/review.js");
// const userRouter = require("./routes/user.js");


// const dbUrl = process.env.ATLASDB_URL;

// // ================= DATABASE =================
// async function main() {
//     await mongoose.connect(dbUrl, {
//         serverSelectionTimeoutMS: 15000
//     });

//     console.log("Connected to MongoDB Atlas");
// }

// main().catch((err) => {
//     console.error("MongoDB connection error:", err.message);
// });

// // ================= APP CONFIGURATION =================

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));


// // ================= MIDDLEWARE =================

// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.engine("ejs", ejsMate);
// app.use(express.static(path.join(__dirname, "/public")));

// const store=MongoStore.create({
//     mongoUrl:dbUrl,
//     crypto:{
//          secret:"mysupersecrercode"
//     },
//     touchAfter:24*3600,
// })

// store.on("error", (err) => {
//     console.error("ERROR in MONGO SESSION STORE", err);
// });
// const sessionOption={
//     store,
//     secret:"mysupersecrercode",
//     resave:false,
//     saveUninitialized:true,
//     cookie:{
//         expires:Date.now()+7*24*60*60+1000,
//         maxAge:7*24*60*60+1000,
//         httpOnly:true,
        
//     }
// }




// app.use(session(sessionOption));
// app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()));

// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// app.use((req,res,next)=>{
//     res.locals.success=req.flash("success");
//     res.locals.error=req.flash("error");
//     res.locals.currUser=req.user;

//         next();
// })



// // ================= LISTING ROUTES =================

// app.use("/listings", listingRouter);


// // ================= REVIEW ROUTES =================

// app.use("/listings/:id/reviews", reviewRouter);

// // ================= user ROUTES =================

// app.use("/", userRouter);


// // ================= 404 ERROR =================

// app.all("/{*splat}", (req, res, next) => {
//     next(new ExpressError(404, "page Not Found!"));
// });


// // ================= ERROR HANDLER =================

// app.use((err, req, res, next) => {
//     let {
//         statusCode = 500,
//         message = "somethings went wrong!"
//     } = err;

//     res.status(statusCode).render("error.ejs", { message });
// });


// // ================= SERVER =================

// app.listen(8080, () => {
//     console.log("server is listening");
// });

// require("node:dns").setServers(["8.8.8.8", "8.8.4.4"]);
   require("node:dns").setServers(["8.8.8.8", "8.8.4.4"]);

if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./modles/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const dbUrl = process.env.ATLASDB_URL;

// ================= APP CONFIGURATION =================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ================= MIDDLEWARE =================

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

// ================= SESSION STORE =================

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret:process.env.SECRET,
    },
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.error("ERROR in MONGO SESSION STORE:", err);
});

const sessionOption = {
    store,
    secret:process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOption));
app.use(flash());

// ================= PASSPORT =================

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ================= LOCALS =================

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user || null;
    next();
});
// ================= HOME ROUTE =================

app.get("/", (req, res) => {
    res.redirect("/listings");
});

// ================= LISTING ROUTES =================

app.use("/listings", listingRouter);

// ================= REVIEW ROUTES =================

app.use("/listings/:id/reviews", reviewRouter);

// ================= USER ROUTES =================

app.use("/", userRouter);

// ================= 404 ERROR =================

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
    const {
        statusCode = 500,
        message = "Something went wrong!"
    } = err;

    res.status(statusCode).render("error.ejs", { message });
});

// ================= DATABASE & SERVER =================

async function main() {
    await mongoose.connect(dbUrl, {
        serverSelectionTimeoutMS: 15000
    });

    console.log("Connected to MongoDB Atlas");

    app.listen(8080, () => {
        console.log("Server is listening on port 8080");
    });
}

main().catch((err) => {
    console.error("MongoDB connection error:", err);
});
