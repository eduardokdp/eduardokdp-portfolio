module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const email = process.env.CONTACT_EMAIL;
  if (!email) {
    return res.status(500).json({ error: "Contact email is not configured" });
  }

  return res.status(200).json({ email });
};
