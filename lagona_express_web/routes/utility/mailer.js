const nodemailer = require("nodemailer");
const { Decrypter } = require("../repository/crytography");
require("dotenv").config();

let password = "";
Decrypter(`${process.env._PASS}`, (err, encryted) => {
  if (err) console.error("Error: ", err);
  console.log(encryted);
  password = encryted;
});


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: `${process.env._USER}`, 
    pass: password, 
  }, 
});

const sendMail = async (to, subject, text) => {
  try {
    const info = await transporter.sendMail({
      from: '"Lagona Express" <lagonaexpressmgmt@gmail.com>',
      to, 
      subject, 
      text, 
    });

    console.log("Email sent: " + info.response);
  } catch (error) {
    console.error("Error sending email: ", error);
  }
};

module.exports = sendMail;
