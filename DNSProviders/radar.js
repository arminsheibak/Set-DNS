const {setDNS} = require("../setDNS");

const primaryDNS = "10.202.10.10";
const secondaryDNS = "10.202.10.11";

setDNS(primaryDNS, secondaryDNS);
