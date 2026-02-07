const user = "collections_officer";

function save() {
  fetch("/api/loan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customer_no: customer_no.value,
      customer_name: customer_name.value,
      nature_of_business: nature_of_business.value,
      loan_account_no: loan_account_no.value,
      outstanding_amount: outstanding_amount.value,
      days_in_arrears: days_in_arrears.value,
      cause_of_arrears: cause_of_arrears.value,
      remedy: remedy.value,
      security_held: security_held.value,
      user
    })
  }).then(r => r.json()).then(alert);
}

function update() {
  const customerNo = new URLSearchParams(location.search).get("customer");

  fetch(`/api/loan/${customerNo}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cause_of_arrears: cause_of_arrears.value,
      remedy: remedy.value,
      user
    })
  }).then(r => r.json()).then(alert);
}
