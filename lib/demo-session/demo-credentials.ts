/** Demo sign-in used on the login form (in-memory session only). */
export const DEMO_LOGIN_EMAIL = "admin@homeopath.com";
export const DEMO_LOGIN_PASSWORD = "Admin@123";

export function validateDemoLogin(
  email: string,
  password: string,
): { success: true } | { success: false; error: string } {
  if (!email.trim() || !password.trim()) {
    return { success: false, error: "Please enter your email and password." };
  }
  if (email.trim().toLowerCase() !== DEMO_LOGIN_EMAIL.toLowerCase()) {
    return { success: false, error: "No account found with this email." };
  }
  if (password !== DEMO_LOGIN_PASSWORD) {
    return { success: false, error: "Incorrect password." };
  }
  return { success: true };
}