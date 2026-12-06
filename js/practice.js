// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
// say hello with my name and city
const myName = "Skylar";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);


// Task 2: Function and if (ticketLabel)
// tell if someone is a child, adult or senior
function ticketLabel(age) {
  let label;
  if (age < 12) {
    label = "Child";
  } else if (age < 65) {
    label = "Adult";
  } else {
    label = "Senior";
  }
  return label;
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
// list 5 places
const places = ["Toronto", "Mississauga", "Montreal", "Vancouver", "Ottawa"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects
// make 4 menu items and show each one
const menuItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Cookie", category: "Snacks", price: 2 },
  { title: "Sandwich", category: "Meals", price: 7 },
  { title: "Green Tea", category: "Drinks", price: 3 }
];

for (const menuItem of menuItems) {
  show(`${menuItem.title}: $${menuItem.price}`);
}

// Task 5: Function with a loop (totalPrice)
// add up all prices with a loop and return the total
function totalPrice(list) {
  let total = 0;
  for (const entry of list) {
    total = total + entry.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menuItems)}`);