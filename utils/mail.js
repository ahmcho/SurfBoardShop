const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST || 'smtp.yandex.com',
	port: Number(process.env.SMTP_PORT || 465),
	secure: true,
	auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

const sendMail = (message) => transporter.sendMail({ from: `Surf Shop Admin <${process.env.SMTP_USER}>`, ...message });

module.exports = sendMail;
