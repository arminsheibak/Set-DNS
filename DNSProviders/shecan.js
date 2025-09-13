const {setDNS} = require("../setDNS");

const primaryDNS = "178.22.122.100";
const secondaryDNS = "185.51.200.2";

setDNS(primaryDNS, secondaryDNS);
