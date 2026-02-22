const express = require("express");
const axios = require("axios");
const crypto = require("crypto");
const cors = require("cors");

const app = express();
const port = 5000;
app.use(cors());

app.use(express.json());

app.post("/chapa-api", async (req, res) => {
  try {
    // Your Chapa API endpoint
    const chapaApiUrl = "https://api.chapa.co/v1/transaction/initialize";

    // Your Chapa API authorization token
    const chapaAuthToken =
      "Bearer CHASECK_TEST-CAivZkKnvBWQCQeSTIwCpfAQ4vPyjx4V";

    // Generate a random number for tx_ref
    const randomTxRef = crypto.randomBytes(16).toString("hex");

    // Request payload
    const requestData = {
     amount: req.body.price, 
      currency: "ETB",
      email: "Nathealterefe@gmail.com",
      first_name: "Nati",
      last_name: "Terefe",
      phone_number: "0937675360",
      tx_ref: randomTxRef,
    };

    // Request headers
    const requestHeaders = {
      Authorization: chapaAuthToken,
      "Content-Type": "application/json",
    };

    // Make the Chapa API request
    const response = await axios.post(chapaApiUrl, requestData, {
      headers: requestHeaders,
    });

    // Extract the checkout_url from the Chapa API response
    const checkoutUrl = response.data?.data?.checkout_url;

    if (checkoutUrl) {
      // Send the checkout URL back to the React app
      res.status(200).json({ checkoutUrl });
    } else {
      throw new Error("Chapa API response does not contain checkout_url");
    }
  } catch (error) {
    console.error("Chapa API Error:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
