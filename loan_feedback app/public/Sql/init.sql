CREATE TABLE IF NOT EXISTS loan_feedback (
  customer_no TEXT PRIMARY KEY,
  customer_name TEXT,
  nature_of_business TEXT,
  loan_account_no TEXT,
  outstanding_amount NUMERIC,
  days_in_arrears INTEGER,
  cause_of_arrears TEXT,
  remedy TEXT,
  security_held TEXT,
  created_by TEXT,
  created_date TIMESTAMP,
  last_updated_by TEXT,
  last_updated_date TIMESTAMP
);

CREATE TABLE IF NOT EXISTS update_history (
  id SERIAL PRIMARY KEY,
  customer_no TEXT REFERENCES loan_feedback(customer_no),
  field_updated TEXT,
  old_value TEXT,
  new_value TEXT,
  updated_by TEXT,
  updated_date TIMESTAMP
);

/* HARD LOCK TRIGGER */
CREATE OR REPLACE FUNCTION enforce_column_lock()
RETURNS trigger AS $$
BEGIN
  IF NEW.customer_name <> OLD.customer_name
     OR NEW.nature_of_business <> OLD.nature_of_business
     OR NEW.loan_account_no <> OLD.loan_account_no
     OR NEW.outstanding_amount <> OLD.outstanding_amount
     OR NEW.days_in_arrears <> OLD.days_in_arrears
     OR NEW.security_held <> OLD.security_held THEN
    RAISE EXCEPTION
      'Only cause_of_arrears and remedy can be updated';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_enforce_column_lock ON loan_feedback;

CREATE TRIGGER trg_enforce_column_lock
BEFORE UPDATE ON loan_feedback
FOR EACH ROW
EXECUTE FUNCTION enforce_column_lock();
