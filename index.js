const readline = require("readline");
const path = require("path");

const dnsOptions = {
  Electro: "./DNSProviders/electro.js",
  Shecan: "./DNSProviders/shecan.js",
  Radar: "./DNSProviders/radar.js",
  Begzar: "./DNSProviders/begzar.js",
  RemoveDNS: "./DNSProviders/remove.js"
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Choose a DNS setting:\n");
Object.keys(dnsOptions).forEach((name, index) => {
  console.log(`${index + 1}. ${name}`);
});

rl.question("\nEnter the number: ", (answer) => {
  const index = parseInt(answer, 10) - 1;
  const names = Object.keys(dnsOptions);
  const choice = names[index];

  if (!choice) {
    console.log("❌ Invalid choice.");
    rl.close();
    return;
  }

  console.log(`\n➡ Running ${choice} DNS...\n`);
  require(path.resolve(__dirname, dnsOptions[choice]));

  rl.close();
});
