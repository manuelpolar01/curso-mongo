// test.js
import dns from "dns";

dns.resolveSrv("_mongodb._tcp.manuel01.lf6jf3i.mongodb.net", (err, addresses) => {
  if (err) {
    console.error("Error SRV:", err);
  } else {
    console.log("SRV OK:", addresses);
  }
});