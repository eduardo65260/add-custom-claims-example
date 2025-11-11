var admin = require("firebase-admin");

var serviceAccount = require("YOUR_CREDENTIAL_CERT.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "YOUR_AdminSDK_information"
});

const TARGET_USER_UID = 'USER_UID'; 

async function setClaims(uid) {

    const customClaims = {
        admin: true,
        role: 'test_role',
        app_version: 3
    };

    try {
        await admin.auth().setCustomUserClaims(uid, customClaims);
        
        // Console output confirming the operation
        console.log(`Claims successfully set for user: ${uid}`);
        console.log('New Claims:', customClaims);

        // Verification (Optional but helpful)
        const user = await admin.auth().getUser(uid);
        console.log('Verified claims in user record:', user.customClaims);
        
        console.log("\nAction Required: Tell the client app user to refresh their ID token to see these changes.");

    } catch (error) {
        console.error("Error setting custom claims:", error);
    }
}

setClaims(TARGET_USER_UID)
