
const path = require('path');

const {
  EMAIL_HOST,
  EMAIL_PORT,
  EMAIL_USER,
  EMAIL_PASS,
  EMAIL_FROM,
} = process.env;

let transporter;

const createTransporter = () => {
  if (transporter) return transporter;

  // Check if email config is properly set and not placeholder values
  const hasValidConfig = EMAIL_HOST &&
    EMAIL_PORT &&
    EMAIL_USER &&
    EMAIL_PASS &&
    EMAIL_HOST !== 'smtp.example.com' &&
    EMAIL_USER !== 'your_email@example.com' &&
    EMAIL_PASS !== 'your_email_password' &&
    EMAIL_PASS !== 'SG.YOUR_SENDGRID_API_KEY_HERE';

  if (!hasValidConfig) {
    return null;
  }

  const nodemailer = require('nodemailer');
  transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT),
    secure: Number(EMAIL_PORT) === 465,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  return transporter;
};

exports.sendEmail = async ({ to, subject, text, html }) => {
  const transport = createTransporter();

  if (!transport) {
    console.log('📧 Email not configured - OTP simulation:');
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${text}`);
    console.log('\n💡 To enable real email sending:');
    console.log('1. Sign up at https://sendgrid.com');
    console.log('2. Create an API key in Settings > API Keys');
    console.log('3. Set EMAIL_PASS=SG.YOUR_API_KEY_HERE in .env.staging');
    console.log('4. Keep EMAIL_USER=apikey');
    return;
  }

  try {
    await transport.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to,
      subject,
      text,
      html,
    });
    console.log(`✅ Email sent successfully to ${to}`);
  } catch (error) {
    console.error('❌ Failed to send email:', error.message);

    // Provide specific guidance for common errors
    if (error.message.includes('Invalid login') || error.message.includes('535') || error.message.includes('Authentication unsuccessful')) {
      console.log('\n🔧 SendGrid Authentication Issues:');
      console.log('- Make sure EMAIL_PASS starts with "SG." (SendGrid API key)');
      console.log('- Verify your API key is correct and active');
      console.log('- Check if your SendGrid account is verified');
      console.log('- Free tier: 100 emails/day, then upgrade needed');
    } else if (error.message.includes('ECONNREFUSED') || error.message.includes('ENOTFOUND')) {
      console.log('\n🔧 Connection Issues:');
      console.log('- Check EMAIL_HOST is correct (smtp.sendgrid.net)');
      console.log('- Verify EMAIL_PORT (587 for TLS)');
      console.log('- Ensure your network allows SMTP connections');
    }

    throw error;
  }
};
