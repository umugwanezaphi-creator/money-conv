function convert() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;
  let result = document.getElementById("result");

  // Example fixed rates
  let rate = 0;

  if (from === "USD" && to === "RWF") {
    rate = 1300; // 1 USD = 1300 RWF
  } else if (from === "RWF" && to === "USD") {
    rate = 1 / 1300;
  } else {
    rate = 1;
  }

  let converted = amount * rate;
  result.innerText = converted.toLocaleString();
}clear
