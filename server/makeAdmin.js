export const adminOnly = (req, res, next) => {
  console.log("EMAIL:", req.user.email);
  console.log("ROLE:", req.user.role);

  if (!req.user) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required",
      roleReceived: req.user.role,
    });
  }

  next();
};