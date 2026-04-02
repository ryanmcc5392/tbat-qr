const express = require("express");
const fs = require("fs");
const http = require("http");
const path = require("path");

const app = express();
const startPort = Number(process.env.PORT) || 3000;
const maxPort = startPort + 20;

const publicDir = path.join(process.cwd(), "public");
app.use(express.static(publicDir));

app.get("/", (req, res) => {
  const imagePath = path.join(publicDir, "images", "tbat.JPG");
  const image = fs.readFileSync(imagePath);
  const base64 = image.toString("base64");

  const vcf = `BEGIN:VCARD
VERSION:3.0
N:Hotline;Human Trafficking;;;
FN:Tennessee Businesses Against Trafficking
ORG:Tennessee Businesses Against Trafficking
TEL;TYPE=WORK:+18555586484
EMAIL:tbat.sos@tnsos.gov
URL:https://tbat.tnsos.gov/
PHOTO;ENCODING=BASE64;TYPE=JPEG:${base64}
END:VCARD`;

  res.setHeader("Content-Type", "text/vcard");
  res.setHeader("Content-Disposition", "attachment; filename=contact.vcf");
  res.send(vcf);
});

function listen(port) {
  const server = http.createServer(app);
  server.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE" && port < maxPort) {
      console.warn(`Port ${port} is in use, trying ${port + 1}...`);
      listen(port + 1);
    } else {
      console.error(err);
      process.exit(1);
    }
  });
}

listen(startPort);
