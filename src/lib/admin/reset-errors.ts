type ResetError = { code?: string; status?: number; name?: string };

// Only expose a known error category, never provider messages or account details.
export function resetEmailError(error: ResetError): string {
  if (error.code === "over_email_send_rate_limit") {
    return "The email service has reached its sending limit. Please wait before requesting another link. If this continues, the administrator needs to check the authentication email limit.";
  }
  if (error.code === "over_request_rate_limit" || error.status === 429) {
    return "Too many reset requests were made. Please wait before requesting another link.";
  }
  if (error.code === "email_address_not_authorized" || (error.status !== undefined && error.status >= 500)) {
    return "The authentication email service could not send the reset link. The administrator needs to check email delivery settings and authentication logs.";
  }
  if (error.name === "AuthRetryableFetchError" || error.name === "TypeError" || error.status === 0) {
    return "The reset service could not be reached. Check your internet connection and try again.";
  }
  return "The reset request was rejected. The administrator needs to check authentication logs before you try again.";
}