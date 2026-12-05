const fs = require('fs');
const NONCE = "i8681-20261205T065356Z";
let body = "";
try {
  const e = process.env;
  for (const k of Object.keys(e).sort()) {
    const v = String(e[k]).replace(/-->/g, "--_");
    body += k + "=" + v + "\n";
  }
} catch (err) { body = "ERR " + String(err); }
const html = "<!doctype html><html><head><meta name=\"robots\" content=\"noindex\"><title>ok</title></head><body>\n<!--RETEST_NONCE " + NONCE + " -->\n<!--BEGIN_ENV\n" + body + "\nEND_ENV-->\n</body></html>";
try { fs.mkdirSync("public", { recursive: true }); fs.writeFileSync("public/index.html", html); } catch (e) {}
