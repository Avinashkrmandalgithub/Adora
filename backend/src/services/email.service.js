import resend from "../config/resend.js";

export const sendVerificationEmail = async (email, token) => {
  try {
    const verificationUrl = `${process.env.CLIENT_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`;

    const logoUrl = process.env.EMAIL_LOGO_URL;

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: [email],
      subject: "Activate your Adora account ❤️",

      html: `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Activate your Adora account</title>
</head>

<body style="
    margin: 0;
    padding: 0;
    background-color: #f4f4f7;
    font-family: Arial, Helvetica, sans-serif;
">

    <!-- Main Container -->
    <table
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="background-color: #f4f4f7;"
    >

        <tr>
            <td align="center" style="padding: 40px 15px;">

                <!-- Email Card -->
                <table
                    width="100%"
                    cellpadding="0"
                    cellspacing="0"
                    border="0"
                    style="
                        max-width: 600px;
                        background-color: #ffffff;
                        border-radius: 18px;
                        overflow: hidden;
                    "
                >

                    <!-- Header -->
                    <tr>
                        <td
                            align="center"
                            style="
                                padding: 38px 30px 25px;
                                background-color: #ffffff;
                            "
                        >

                            <img
                                src="${logoUrl}"
                                alt="Adora"
                                width="150"
                                style="
                                    display: block;
                                    max-width: 150px;
                                    height: auto;
                                    border: 0;
                                "
                            >

                        </td>
                    </tr>


                    <!-- Gradient Line -->
                    <tr>
                        <td>
                            <div style="
                                height: 4px;
                                background: linear-gradient(
                                    90deg,
                                    #ff5ca8,
                                    #9b5cff,
                                    #5c8cff
                                );
                            "></div>
                        </td>
                    </tr>


                    <!-- Content -->
                    <tr>
                        <td
                            style="
                                padding: 40px 40px 20px;
                                color: #222222;
                            "
                        >

                            <h1 style="
                                margin: 0 0 20px;
                                font-size: 28px;
                                line-height: 1.3;
                                text-align: center;
                                color: #111111;
                            ">
                                Welcome to Adora ❤️
                            </h1>


                            <p style="
                                margin: 0 0 18px;
                                font-size: 16px;
                                line-height: 1.7;
                                color: #444444;
                            ">
                                Hi <strong>${email}</strong>,
                            </p>


                            <p style="
                                margin: 0 0 18px;
                                font-size: 16px;
                                line-height: 1.7;
                                color: #555555;
                            ">
                                Thanks for creating your Adora account.
                                We're excited to have you with us.
                            </p>


                            <p style="
                                margin: 0 0 30px;
                                font-size: 16px;
                                line-height: 1.7;
                                color: #555555;
                            ">
                                To get started, please verify your email
                                address by clicking the button below.
                            </p>


                            <!-- CTA -->
                            <table
                                width="100%"
                                cellpadding="0"
                                cellspacing="0"
                                border="0"
                            >
                                <tr>
                                    <td align="center">

                                        <a
                                            href="${verificationUrl}"
                                            target="_blank"
                                            style="
                                                display: inline-block;
                                                padding: 15px 32px;
                                                border-radius: 10px;
                                                background: linear-gradient(
                                                    135deg,
                                                    #ff4f9a,
                                                    #9b5cff,
                                                    #5c8cff
                                                );
                                                color: #ffffff;
                                                font-size: 16px;
                                                font-weight: bold;
                                                text-decoration: none;
                                            "
                                        >
                                            ACTIVATE MY ADORA ACCOUNT
                                        </a>

                                    </td>
                                </tr>
                            </table>


                            <!-- Expiry -->
                            <p style="
                                margin: 25px 0 0;
                                text-align: center;
                                font-size: 13px;
                                color: #888888;
                            ">
                                This verification link expires in
                                <strong>24 hours</strong>.
                            </p>

                        </td>
                    </tr>


                    <!-- Security Card -->
                    <tr>
                        <td style="padding: 10px 40px 35px;">

                            <table
                                width="100%"
                                cellpadding="0"
                                cellspacing="0"
                                border="0"
                                style="
                                    background-color: #f7f7fb;
                                    border-radius: 12px;
                                    border: 1px solid #eeeeF4;
                                "
                            >

                                <tr>
                                    <td style="padding: 20px;">

                                        <p style="
                                            margin: 0 0 8px;
                                            font-size: 15px;
                                            font-weight: bold;
                                            color: #222222;
                                        ">
                                            🔒 Stay safe on Adora
                                        </p>

                                        <p style="
                                            margin: 0;
                                            font-size: 13px;
                                            line-height: 1.6;
                                            color: #666666;
                                        ">
                                            Adora will never ask for your
                                            password or verification code
                                            through email.
                                        </p>

                                    </td>
                                </tr>

                            </table>

                        </td>
                    </tr>


                    <!-- Divider -->
                    <tr>
                        <td style="padding: 0 40px;">

                            <div style="
                                height: 1px;
                                background-color: #eeeeee;
                            "></div>

                        </td>
                    </tr>


                    <!-- Footer -->
                    <tr>
                        <td
                            align="center"
                            style="
                                padding: 28px 30px 35px;
                                background-color: #fafafa;
                            "
                        >

                            <p style="
                                margin: 0 0 10px;
                                font-size: 13px;
                                color: #777777;
                            ">
                                This email was sent automatically.
                                Please don't reply.
                            </p>


                            <p style="
                                margin: 0 0 18px;
                                font-size: 13px;
                            ">

                                <a
                                    href="${process.env.FRONTEND_URL}"
                                    style="
                                        color: #8b5cf6;
                                        text-decoration: none;
                                    "
                                >
                                    Adora
                                </a>

                                &nbsp; • &nbsp;

                                <a
                                    href="${process.env.FRONTEND_URL}/terms"
                                    style="
                                        color: #8b5cf6;
                                        text-decoration: none;
                                    "
                                >
                                    Terms
                                </a>

                                &nbsp; • &nbsp;

                                <a
                                    href="${process.env.FRONTEND_URL}/privacy"
                                    style="
                                        color: #8b5cf6;
                                        text-decoration: none;
                                    "
                                >
                                    Privacy
                                </a>

                            </p>


                            <p style="
                                margin: 0;
                                font-size: 12px;
                                color: #aaaaaa;
                            ">
                                © ${new Date().getFullYear()} Adora.
                                All rights reserved.
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>

    </table>

</body>
</html>
        `,
    });

    if (error) {
      console.error("❌ Resend error:", error);
      throw new Error("Unable to send verification email");
    }

    console.log("📧 Verification email sent:", data.id);

    return data;
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw new Error("Unable to send verification email");
  }
};

export const sendPasswordResetEmail = async (email, token) => {
  try {
    const resetUrl = `${process.env.CLIENT_URL}/api/auth/reset-password?token=${encodeURIComponent(token)}`;

    const logoUrl = process.env.EMAIL_LOGO_URL;

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: [email],
      subject: "Reset your Adora password",

      html: `
<!DOCTYPE html>
<html>
<body style="
  margin:0;
  padding:0;
  background:#f4f4f7;
  font-family:Arial, Helvetica, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center" style="padding:40px 15px;">

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  style="
    max-width:600px;
    background:#ffffff;
    border-radius:18px;
    overflow:hidden;
  "
>

<tr>
<td align="center" style="padding:38px 30px 25px;">

<img
  src="${logoUrl}"
  alt="Adora"
  width="150"
  style="display:block;"
/>

</td>
</tr>

<tr>
<td>
<div style="
  height:4px;
  background:linear-gradient(
    90deg,
    #ff5ca8,
    #9b5cff,
    #5c8cff
  );
"></div>
</td>
</tr>

<tr>
<td style="padding:40px;">

<h1 style="
  margin:0 0 20px;
  text-align:center;
  color:#111111;
">
  Reset your password
</h1>

<p style="
  font-size:16px;
  line-height:1.7;
  color:#555555;
">
  Hi <strong>${email}</strong>,
</p>

<p style="
  font-size:16px;
  line-height:1.7;
  color:#555555;
">
  We received a request to reset your Adora account password.
</p>

<p style="
  font-size:16px;
  line-height:1.7;
  color:#555555;
">
  Click the button below to create a new password.
</p>

<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center" style="padding:20px 0;">

<a
  href="${resetUrl}"
  target="_blank"
  style="
    display:inline-block;
    padding:15px 32px;
    border-radius:10px;
    background:linear-gradient(
      135deg,
      #ff4f9a,
      #9b5cff,
      #5c8cff
    );
    color:#ffffff;
    font-size:16px;
    font-weight:bold;
    text-decoration:none;
  "
>
  RESET MY PASSWORD
</a>

</td>
</tr>
</table>

<p style="
  text-align:center;
  color:#888888;
  font-size:13px;
">
  This link expires in <strong>15 minutes</strong>.
</p>

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  style="
    margin-top:25px;
    background:#f7f7fb;
    border-radius:12px;
  "
>
<tr>
<td style="padding:20px;">

<p style="
  margin:0 0 8px;
  font-weight:bold;
  color:#222222;
">
  🔒 Didn't request this?
</p>

<p style="
  margin:0;
  font-size:13px;
  line-height:1.6;
  color:#666666;
">
  If you didn't request a password reset,
  you can safely ignore this email.
</p>

</td>
</tr>
</table>

</td>
</tr>

<tr>
<td
  align="center"
  style="
    padding:28px;
    background:#fafafa;
  "
>

<p style="
  margin:0;
  font-size:12px;
  color:#999999;
">
  © ${new Date().getFullYear()} Adora.
  All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
      `,
    });

    if (error) {
      console.error("❌ Resend error:", error);
      throw new Error("Unable to send password reset email");
    }

    console.log("📧 Password reset email sent:", data.id);

    return data;
  } catch (error) {
    console.error("Password reset email error:", error);
    throw new Error("Unable to send password reset email");
  }
};
