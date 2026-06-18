const passport = require("passport");
const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

const options = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: "samhi123"
};

passport.use(
    new JwtStrategy(options, async(payload, done)=>{
        return done(null, payload);
    })
);

module.exports = passport;