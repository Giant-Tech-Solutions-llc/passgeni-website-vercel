import nodemailer from "nodemailer";

// Nodemailer transporter configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use TLS
  auth: {
    user: "passgenii@gmail.com", // passgenii@gmail.com
    pass: "ukul ldgu jrwr enop", // Gmail App password
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Send feedback email function
const sendFeedbackEmail = async (name, email, phone, stars, message) => {
  const mailOptions = {
    from: `"PassGeni Support" <gianttechsolutionsllc@gmail.com>`, // Sender email
    to: "saadbwaqas@gmail.com", // saadbwaqas@gmail.com
    subject: "New Feedback Received", // Subject
    html: `
      <html>
  <body style="font-family: 'Arial', sans-serif; background-color: #A0CDC5; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 15px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25); overflow: hidden; border: 1px solid #e0e0e0;">
      <!-- Header -->
      <div style="background-color: #002B2B; padding: 25px; text-align: center; color: #ffffff;">
        <h1 style="margin: 0; font-size: 30px; font-weight: bold;">🎉 New Feedback Alert! 🎉</h1>
        <p style="margin: 10px 0 0; font-size: 18px;">You've got some amazing feedback waiting for you! 💌</p>
      </div>
      
      <!-- Content -->
      <div style="padding: 25px;">
        <p style="font-size: 18px; margin-bottom: 12px;"><strong>🌟 Name:</strong> ${name}</p>
        <p style="font-size: 18px; margin-bottom: 12px;"><strong>📧 Email:</strong> ${email}</p>
        <p style="font-size: 18px; margin-bottom: 12px;"><strong>📞 Phone:</strong> ${
          phone || "Not provided"
        }</p>
        <p style="font-size: 18px; margin-bottom: 12px;">
          <strong>⭐ Rating:</strong>
          <span style="color: #f4c542; font-size: 22px;">${"⭐".repeat(
            stars
          )}</span>
          <span style="color: #dcdcdc; font-size: 18px;">${"⭐".repeat(
            5 - stars
          )}</span>
        </p>
        <div style="background: #f9f9f9; border-radius: 10px; padding: 20px; margin-top: 20px;">
          <p style="margin: 0; font-size: 18px; font-weight: bold; color: #002B2B;">📝 Feedback Message:</p>
          <p style="margin: 10px 0 0; font-size: 16px; color: #555; font-style: italic;">"${message}"</p>
        </div>
      </div>
      
      <!-- Footer -->
      <div style="background-color: #002B2B; padding: 20px; text-align: center; font-size: 16px; color: #ffffff;">
        <p style="margin: 0; font-weight: bold;">Thank you for always striving to improve! 🚀</p>
        <p style="margin: 5px 0 0; font-style: italic;">- PassGeni Feedback System</p>
      </div>
    </div>
  </body>
</html>

`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return true;
  } catch (error) {
    console.error("Error sending email:", error.message);
    return false;
  }
};

// Feedback route controller
export const submitUserFeedback = async (req, res) => {
  const { name, email, phone, stars, message } = req.body;

  // Input validation
  if (!name || !email || !message || !stars) {
    return res.status(400).json({
      message: "Name, email, message, and rating (stars) are required.",
    });
  }

  // Send feedback email
  const emailSent = await sendFeedbackEmail(name, email, phone, stars, message);

  if (emailSent) {
    return res.status(200).json({ message: "Feedback sent successfully!" });
  } else {
    return res.status(500).json({ message: "Error sending feedback email." });
  }
};
