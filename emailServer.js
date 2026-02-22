const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'nathealterefe@gmail.com"', // your Gmail email address
      pass: 'rqvl dlgk jyyv bof', // the generated App Password
    },
  });

app.post("/send-email", async (req, res) => {
  try {
    const { email, code } = req.body;

    const mailOptions = {
      from: "nathealterefe@gmail.com", // replace with your email
      to: email,
      subject: "Email Verification Code",
      text: `Your verification code is: ${code}`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Email server is running on port ${port}`);
});
