const { exec } = require("child_process");

// Replace adapterName if needed

setDNS = (primaryDNS, secondaryDNS, adapterName = "Wi-Fi") => {
  exec(
    `netsh interface ip set dns name="${adapterName}" static ${primaryDNS} primary`,
    (error, stdout, stderr) => {
      if (error) {
        console.error(`Error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`stderr: ${stderr}`);
        return;
      }
      console.log(`Primary DNS set to ${primaryDNS} on ${adapterName}`);

      // Set secondary DNS
      exec(
        `netsh interface ip add dns name="${adapterName}" ${secondaryDNS} index=2`,
        (error2, stdout2, stderr2) => {
          if (error2) {
            console.error(`Error: ${error2.message}`);
            return;
          }
          if (stderr2) {
            console.error(`stderr: ${stderr2}`);
            return;
          }
          console.log(`Secondary DNS set to ${secondaryDNS} on ${adapterName}`);
        }
      );
    }
  );
};

function removeDNS(adapterName="Wi-Fi") {
  exec(
    `netsh interface ip set dns name="${adapterName}" dhcp`,
    (error, stdout, stderr) => {
      if (error) {
        console.error(`Error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`stderr: ${stderr}`);
        return;
      }
      console.log(`DNS reset to automatic on ${adapterName}`);
    }
  );
}

module.exports = { setDNS, removeDNS };
