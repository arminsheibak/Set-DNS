const {setDNS} = require("../setDNS");

const primaryDNS = "78.157.42.100";
const secondaryDNS = "78.157.42.101";

setDNS(primaryDNS, secondaryDNS);
