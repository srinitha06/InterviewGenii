// utils/sendSMS.js
const twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID;  // Your Twilio Account SID
const authToken = process.env.TWILIO_AUTH_TOKEN;    // Your Twilio Auth Token
const fromNumber = process.env.TWILIO_PHONE_NUMBER; // Your Twilio phone number

const client = twilio(accountSid, authToken);

const sendSMS = async (to, message) => {
  try {
    console.log("📱 Sending SMS to:", to);
    const response = await client.messages.create({
      body: message,
      from: fromNumber,
      to: to,
    });
    console.log("✅ SMS sent successfully! SID:", response.sid);
    return response;
  } catch (err) {
    console.error("❌ Failed to send SMS:", err.message);
    throw err;
  }
};

module.exports = sendSMS;
