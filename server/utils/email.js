const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

exports.sendEmail = async (to, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

exports.sendWelcomeEmail = async (email, name) => {
  const subject = 'Welcome to Alumni Portal';
  const htmlContent = `
    <h2>Welcome to Alumni Portal, ${name}!</h2>
    <p>We're excited to have you join our alumni network.</p>
    <p>You can now connect with fellow alumni, explore job opportunities, and share your career journey.</p>
    <a href="${process.env.CLIENT_URL}">Visit Alumni Portal</a>
  `;
  return exports.sendEmail(email, subject, htmlContent);
};
