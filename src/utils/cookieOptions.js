const cookieOptions = (req) => {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction && req.hostname !== "localhost", // Set to true in production
    sameSite: "Strict",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };
};

export default cookieOptions;
