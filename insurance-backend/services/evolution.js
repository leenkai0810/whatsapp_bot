const axios = require("axios");

const sendMessage = async (number, text) => {
  try {
    await axios.post(
      `${process.env.EVOLUTION_URL}/message/sendText/${process.env.INSTANCE}`,
      {
        number,
        text,
      },
      {
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      }
    );
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
};

module.exports = { sendMessage };