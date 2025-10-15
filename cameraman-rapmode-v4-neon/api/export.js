export default async function handler(req, res) {
  res.status(501).json({ ok:false, message: "Server MP4 export not wired yet. Use browser export or plug in FFmpeg." });
}