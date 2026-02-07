const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

/* CREATE – full row allowed */
app.post("/api/loan", async (req, res) => {
  const d = req.body;
  const now = new Date();

  try {
    await db.query(
      `
      INSERT INTO loan_feedback
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      `,
      [
        d.customer_no,
        d.customer_name,
        d.nature_of_business,
        d.loan_account_no,
        d.outstanding_amount,
        d.days_in_arrears,
        d.cause_of_arrears,
        d.remedy,
        d.security_held,
        d.user,
        now,
        d.user,
        now
      ]
    );

    res.json({ message: "Record created" });
  } catch (e) {
    res.status(400).json(e.message);
  }
});

/* READ */
app.get("/api/loan/:customer_no", async (req, res) => {
  const r = await db.query(
    "SELECT * FROM loan_feedback WHERE customer_no=$1",
    [req.params.customer_no]
  );
  res.json(r.rows[0]);
});

/* UPDATE – ONLY allowed fields + audit */
app.put("/api/loan/:customer_no", async (req, res) => {
  const { cause_of_arrears, remedy, user } = req.body;
  const customerNo = req.params.customer_no;
  const now = new Date();

  try {
    const old = await db.query(
      "SELECT cause_of_arrears, remedy FROM loan_feedback WHERE customer_no=$1",
      [customerNo]
    );

    if (old.rowCount === 0) {
      return res.status(404).json("Record not found");
    }

    const oldCause = old.rows[0].cause_of_arrears;
    const oldRemedy = old.rows[0].remedy;

    await db.query(
      `
      UPDATE loan_feedback
      SET cause_of_arrears=$1,
          remedy=$2,
          last_updated_by=$3,
          last_updated_date=$4
      WHERE customer_no=$5
      `,
      [cause_of_arrears, remedy, user, now, customerNo]
    );

    if (oldCause !== cause_of_arrears) {
      await db.query(
        `
        INSERT INTO update_history
        (customer_no, field_updated, old_value, new_value, updated_by, updated_date)
        VALUES ($1,$2,$3,$4,$5,$6)
        `,
        [customerNo, "cause_of_arrears", oldCause, cause_of_arrears, user, now]
      );
    }

    if (oldRemedy !== remedy) {
      await db.query(
        `
        INSERT INTO update_history
        (customer_no, field_updated, old_value, new_value, updated_by, updated_date)
        VALUES ($1,$2,$3,$4,$5,$6)
        `,
        [customerNo, "remedy", oldRemedy, remedy, user, now]
      );
    }

    res.json({ message: "Updated successfully" });
  } catch (e) {
    res.status(400).json(e.message);
  }
});

app.listen(3000, () => console.log("Loan Feedback App running on port 3000"));
