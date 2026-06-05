const fs = require("fs");
const path = require("path");

const transactions = [];

const startDate = new Date("2025-12-01");

for (let i = 0; i < 180; i++) {
  const currentDate = new Date(startDate);
  currentDate.setDate(startDate.getDate() + i);

  let gmv;
  let txnCount;

  // Month 1-2 Normal
  if (i < 60) {
    gmv = 10000 + Math.floor(Math.random() * 2500);
    txnCount = 70 + Math.floor(Math.random() * 20);
  }

  // Month 3 Festival Boost
  else if (i < 90) {
    gmv = 15000 + Math.floor(Math.random() * 4000);
    txnCount = 100 + Math.floor(Math.random() * 30);
  }

  // Month 4 Revenue Dip
  else if (i < 120) {
    gmv = 7000 + Math.floor(Math.random() * 2500);
    txnCount = 50 + Math.floor(Math.random() * 20);
  }

  // Month 5-6 Recovery
  else {
    gmv = 16000 + Math.floor(Math.random() * 5000);
    txnCount = 120 + Math.floor(Math.random() * 30);
  }

  transactions.push({
    date: currentDate.toISOString().split("T")[0],

    gmv,

    transactionCount: txnCount,

    successfulTransactions: Math.floor(
      txnCount * 0.98
    ),

    failedTransactions:
      txnCount -
      Math.floor(txnCount * 0.98),

    paymentSplit: {
      upi: Math.floor(txnCount * 0.75),
      wallet: Math.floor(txnCount * 0.15),
      card:
        txnCount -
        Math.floor(txnCount * 0.75) -
        Math.floor(txnCount * 0.15),
    },
  });
}

const outputPath = path.join(
  __dirname,
  "../data/dailyTransactions.json"
);

fs.writeFileSync(
  outputPath,
  JSON.stringify(transactions, null, 2)
);

console.log(
  `Generated ${transactions.length} days of transaction data`
);