// Grab elements
const dueInput  = document.getElementById('amount-due');
const recvInput = document.getElementById('amount-received');
const btn       = document.getElementById('calculate-change');

const dollarsEl  = document.getElementById('dollars-output');
const quartersEl = document.getElementById('quarters-output');
const dimesEl    = document.getElementById('dimes-output');
const nickelsEl  = document.getElementById('nickels-output');
const penniesEl  = document.getElementById('pennies-output');

function set(el, v){ el.textContent = String(v); }
function reset(){
  set(dollarsEl, 0); set(quartersEl, 0); set(dimesEl, 0);
  set(nickelsEl, 0); set(penniesEl, 0);
}

function calculate(){
  const due = Number(dueInput.value);
  const received = Number(recvInput.value);
  if (!Number.isFinite(due) || !Number.isFinite(received) || received < due){
    reset(); return;
  }

  // Work in cents to avoid float issues
  let cents = Math.round((received - due) * 100);

  // Ones (tests call this "dollars")
  const dollars = Math.floor(cents / 100); cents %= 100;

  // Coins
  const quarters = Math.floor(cents / 25); cents %= 25;
  const dimes    = Math.floor(cents / 10); cents %= 10;
  const nickels  = Math.floor(cents / 5);  cents %= 5;
  const pennies  = cents;

  // Update UI
  set(dollarsEl, dollars);
  set(quartersEl, quarters);
  set(dimesEl, dimes);
  set(nickelsEl, nickels);
  set(penniesEl, pennies);
}

btn.addEventListener('click', (e) => {
  if (e && e.preventDefault) e.preventDefault();
  calculate();
});
