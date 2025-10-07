let express = require('express');
let app = express();
let passport = require('passport');
let GitHubStrategy = require('passport-github').Strategy;

passport.use(new GitHubStrategy({
    clientID: 'Client ID',
    clientSecret: 'clientSecret',
    callbackURL: 'http://localhost:3000/auth/github/callback'
  }, function(accessToken, refreshToken, profile, cb) {
    // In a real application, you would save the user info to your database here
    return cb(null, profile);
  }
));

let session = require('express-session');
app.use(session({ secret:   'keyboard cat', resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(function(user, done) {
  done(null, user);
});
passport.deserializeUser(function(obj, done) {
  done(null, obj);
});

app.get('/auth/github', passport.authenticate('github'));

app.get('/auth/github/callback',passport.authenticate('github', { failureRedirect: '/' }),
  function(req, res) {
    // Successful authentication, redirect home.
    res.redirect('/');
  });

app.get('/', (req, res) => {
  if (req.isAuthenticated()) {
    res.send(`Hello, ${req.user.username}! <a href="/logout"> Logout</a>
        <p>Profile: <pre>${JSON.stringify(req.user, null, 2)}</pre></p>
        `);
    } else {
    res.send('Hello, guest! <a href="/auth/github">Login with GitHub</a>');
    }
});
app.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


