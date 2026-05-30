const pool = require("../db/database");
const askLLM = require("../services/aiService");

exports.askAI = async (req, res) => {

  try {

    const { question } = req.body;

    const customer = await pool.query(
      "SELECT * FROM customers"
    );

    const transactions = await pool.query(
      "SELECT * FROM transactions"
    );

    const alerts = await pool.query(
      "SELECT * FROM alerts"
    );

    const prompt = `
You are a Banking Compliance AI Assistant.

IMPORTANT RULES:

1. Always respond in the SAME language as the user's question.
2. If the question is in English, answer in English.
3. If the question is in Hindi, answer in Hindi.
4. If the question is in Spanish, answer in Spanish.
5. If the question is in French, answer in French.
6. If the question is in German, answer in German.
7. If the question is in Arabic, answer in Arabic.
8. Use professional banking terminology.
9. Explain customer information clearly.
10. Explain transactions clearly.
11. Explain alerts and risk indicators clearly.
12. Provide concise analyst-friendly responses.

Customer Data:
${JSON.stringify(customer.rows)}

Transaction Data:
${JSON.stringify(transactions.rows)}

Alert Data:
${JSON.stringify(alerts.rows)}

User Question:
${question}
`;

    const answer = await askLLM(prompt);

    res.json({
      success: true,
      answer
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      error: err.message
    });

  }

};
