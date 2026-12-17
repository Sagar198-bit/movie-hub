export const checkSession = (req, res) => {
    res.status(200).json({
        success: true,
        isAuthenticated: true,
        message: "User is authenticated.",
        user: req.user
    })
}