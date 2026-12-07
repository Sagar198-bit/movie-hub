export const cookieOptions = {
    httpOnly: true,
    secure: false, // true in production with HTTPS
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
}