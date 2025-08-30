const btnCustomer = document.getElementById("btnCustomer");
const btnAdmin = document.getElementById("btnAdmin");
const btnSignIn = document.getElementById("btnSignIn");
const btnSignUp = document.getElementById("btnSignUp");

const customerSignIn = document.getElementById("customerSignIn");
const customerSignUp = document.getElementById("customerSignUp");
const adminSignIn = document.getElementById("adminSignIn");
const adminSignUp = document.getElementById("adminSignUp");
const flashEl = document.querySelector(".flash-msg");

let role = "customer"; // default
let mode = "signin"; // default

function showForms() {
  // hide all
  [customerSignIn, customerSignUp, adminSignIn, adminSignUp].forEach((f) =>
    f.classList.add("hidden")
  );
  // show target
  if (role === "customer" && mode === "signin")
    customerSignIn.classList.remove("hidden");
  if (role === "customer" && mode === "signup")
    customerSignUp.classList.remove("hidden");
  if (role === "admin" && mode === "signin")
    adminSignIn.classList.remove("hidden");
  if (role === "admin" && mode === "signup")
    adminSignUp.classList.remove("hidden");
}

function setActive(btn, otherBtn) {
  // Active state
  btn.classList.add("bg-purple-500", "text-white");
  btn.classList.remove(
    "bg-gray-300",
    "text-zinc-800",
    "text-gray-400",
    "border-b-2",
    "border-purple-500",
    "text-purple-500"
  );
  // Inactive state
  otherBtn.classList.add("bg-gray-300", "text-zinc-800");
  otherBtn.classList.remove(
    "bg-purple-500",
    "text-white",
    "border-b-2",
    "border-purple-500",
    "text-purple-500"
  );
}

function updateButtons() {
  // role buttons
  if (role === "customer") setActive(btnCustomer, btnAdmin);
  else setActive(btnAdmin, btnCustomer);

  // mode buttons
  if (mode === "signin") {
    btnSignIn.classList.add(
      "border-b-2",
      "border-purple-500",
      "text-purple-500"
    );
    btnSignIn.classList.remove("text-gray-400");
    btnSignUp.classList.add("text-gray-400");
    btnSignUp.classList.remove(
      "border-b-2",
      "border-purple-500",
      "text-purple-500"
    );
  } else {
    btnSignUp.classList.add(
      "border-b-2",
      "border-purple-500",
      "text-purple-500"
    );
    btnSignUp.classList.remove("text-gray-400");
    btnSignIn.classList.add("text-gray-400");
    btnSignIn.classList.remove(
      "border-b-2",
      "border-purple-500",
      "text-purple-500"
    );
  }
}

btnCustomer.addEventListener("click", () => {
  role = "customer";
  mode = "signin";
  showForms();
  updateButtons();
});
btnAdmin.addEventListener("click", () => {
  role = "admin";
  mode = "signin";
  showForms();
  updateButtons();
});
btnSignIn.addEventListener("click", () => {
  mode = "signin";
  showForms();
  updateButtons();
});
btnSignUp.addEventListener("click", () => {
  mode = "signup";
  showForms();
  updateButtons();
});

showForms(); // initial
updateButtons();

setTimeout(() => {
  if (flashEl) flashEl.style.display = "none";
}, 3000);
