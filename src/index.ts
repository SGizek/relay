import "dotenv/config";
import app from "./server.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Relay CDN Router is running on http://localhost:${PORT}`);
});
