const steps = [
  "Availability",
  "Category",
  "Guests",
  "Smoking",
  "Bed Size",
  "Food",
  "Billing",
  "Travel Desk",
];

let state = {
  availability: "",
  category: "",
  guests: 1,
  smoking: "",
  bedSize: "",
  food: [],
  checkout: {
    days: 1,
    roomRate: 2500,
    foodTotal: 0,
  },
  travel: "",
};

const stepButtons = document.querySelectorAll(".step-indicator button");
const stepSections = document.querySelectorAll(".step");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");
const summaryDetails = document.getElementById("summaryDetails");
const travelNote = document.getElementById("travelNote");

let currentStep = 0;

function showStep(index) {
  currentStep = index;
  stepSections.forEach((section, idx) => {
    section.classList.toggle("active", idx === index);
  });
  stepButtons.forEach((button, idx) => {
    button.classList.toggle("active", idx === index);
  });

  prevBtn.disabled = index === 0;
  nextBtn.classList.toggle("hidden", index === steps.length - 1);
  submitBtn.classList.toggle("hidden", index !== steps.length - 1);

  if (index === steps.length - 1) {
    renderSummary();
  }
}

function chooseAvailability(value) {
  state.availability = value;
  document.querySelectorAll(".availability-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === value);
  });
}

function chooseCategory(value) {
  state.category = value;
  document.querySelectorAll(".category-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === value);
  });
}

function chooseSmoking(value) {
  state.smoking = value;
  document.querySelectorAll(".smoking-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === value);
  });
}

function chooseBedSize(value) {
  state.bedSize = value;
  document.querySelectorAll(".bed-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === value);
  });
}

function updateGuestCount(value) {
  const guests = Number(value);
  state.guests = guests;
}

function toggleFoodItem(item, price) {
  const index = state.food.findIndex((entry) => entry.name === item);
  if (index === -1) {
    state.food.push({ name: item, price });
  } else {
    state.food.splice(index, 1);
  }
  document.querySelectorAll(".food-option").forEach((option) => {
    option.classList.toggle(
      "selected",
      state.food.some((entry) => entry.name === option.dataset.value),
    );
  });
}

function chooseTravel(value) {
  state.travel = value;
  document.querySelectorAll(".travel-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === value);
  });
}

function nextStep() {
  if (!validateStep(currentStep)) return;
  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
  }
}

function prevStep() {
  if (currentStep > 0) {
    showStep(currentStep - 1);
  }
}

function validateStep(index) {
  if (index === 0 && !state.availability) {
    alert("Please choose a room availability option.");
    return false;
  }
  if (index === 1 && !state.category) {
    alert("Please choose a room category.");
    return false;
  }
  if (index === 2 && (!state.guests || state.guests < 1)) {
    alert("Please enter a valid number of guests.");
    return false;
  }
  if (index === 3 && !state.smoking) {
    alert("Please choose smoking or non-smoking.");
    return false;
  }
  if (index === 4 && !state.bedSize) {
    alert("Please choose a bed size.");
    return false;
  }
  if (index === 6 && !state.travel) {
    alert("Please choose the travel desk option.");
    return false;
  }
  return true;
}

function renderSummary() {
  const roomRate = state.checkout.roomRate;
  const serviceFee = 150;
  const foodTotal = state.food.reduce((sum, item) => sum + item.price, 0);
  const subtotal = roomRate * state.checkout.days + foodTotal + serviceFee;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  state.checkout.foodTotal = foodTotal;

  summaryDetails.innerHTML = `
    <div class="summary-line"><span>Room Availability</span><span>${state.availability}</span></div>
    <div class="summary-line"><span>Category</span><span>${state.category}</span></div>
    <div class="summary-line"><span>Number of Guests</span><span>${state.guests}</span></div>
    <div class="summary-line"><span>Smoking Preference</span><span>${state.smoking}</span></div>
    <div class="summary-line"><span>Bed Size</span><span>${state.bedSize}</span></div>
    <div class="summary-line"><span>Food Ordered</span><span>${state.food.map((item) => item.name).join(", ") || "None"}</span></div>
    <div class="summary-line"><span>Travel Desk</span><span>${state.travel}</span></div>
    <div class="summary-line"><span>Room Rate / day</span><span>₹${roomRate}</span></div>
    <div class="summary-line"><span>Food Total</span><span>₹${foodTotal}</span></div>
    <div class="summary-line"><span>Service Fee</span><span>₹${serviceFee}</span></div>
    <div class="summary-line"><span>Taxes (12%)</span><span>₹${taxes}</span></div>
    <div class="summary-line summary-total"><span>Total Payable</span><span>₹${total}</span></div>
  `;

  travelNote.textContent =
    state.travel === "airport"
      ? "A travel desk representative will arrange airport drop-off for your guest."
      : "No airport transfer is requested.";
}

function submitBooking() {
  if (!validateStep(currentStep)) return;
  alert(
    "Booking request submitted successfully! A confirmation will be generated shortly.",
  );
}

function init() {
  document.getElementById("guestCount").value = state.guests;
  showStep(0);
}

init();
