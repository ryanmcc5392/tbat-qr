// app/api/contact/route.js
import fs from "fs";
import path from "path";

export async function GET() {
  const imagePath = path.join(process.cwd(), "public", "images", "tbat.JPG");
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

  return new Response(vcf, {
    headers: {
      "Content-Type": "text/vcard",
      "Content-Disposition": "attachment; filename=contact.vcf",
    },
  });
}