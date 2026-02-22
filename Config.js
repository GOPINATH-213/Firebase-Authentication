const Firebase = require("firebase-admin");
const path = require("path");
const ServiceAccount = require('./Service/serviceAccount.json');
Firebase.initializeApp({
    credential:Firebase.credential.cert(ServiceAccount)
});
const db = Firebase.firestore();
const auth = Firebase.auth();
const User = db.collection("Login");
module.exports = {auth,User}; 