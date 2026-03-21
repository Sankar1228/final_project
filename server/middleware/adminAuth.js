import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ msg: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check admin
    if (!decoded.isAdmin) {
      return res.status(403).json({ msg: "Admin access only" });
    }

    req.userId = decoded.id;
    next();

  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

export default adminAuth;