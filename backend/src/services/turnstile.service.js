export const verifyTurnstileToken = async (token, remoteip = null) => {
  try {
    if (!token) {
      return false;
    }

    if (!process.env.TURNSTILE_SECRET_KEY) {
      console.error("TURNSTILE_SECRET_KEY is not configured");
      return false;
    }

    const body = new URLSearchParams();

    body.append("secret", process.env.TURNSTILE_SECRET_KEY);

    body.append("response", token);

    if (remoteip) {
      body.append("remoteip", remoteip);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      },
    );

    if (!response.ok) {
      console.error("Turnstile API error:", response.status);

      return false;
    }

    const result = await response.json();

    return result.success === true;
  } catch (error) {
    console.error("Turnstile verification error:", error);

    return false;
  }
};
