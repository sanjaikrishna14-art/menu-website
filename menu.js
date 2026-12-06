// Menu data. Lines: "# Section|default type (v veg, n non-veg, b both)|3 for a Veg/Paneer/Chicken table"
// "! text" adds a note. Items: "Name|price|type" (type optional) or "Name|veg|paneer|chicken" in tables.
const DATA = `
# Beverages|v
Tea|20
Coffee|20
Hot Chocolate|50
# Juice and Shakes|v
Lime|20
Lime Soda|30
Kokum Soda|30
Mint Lime Soda|40
# All Time Favourite Shakes|v
! Fruits are seasonal.
Mango|70
Strawberry|70
Cold Coffee|70
Cold Chocolate|70
Oreo|70
Café Chocolate|70
Butterscotch|70
Black Current|70
Lassi Sweet|50
Strawberry Lassi|60
Mango Lassi|60
# Breakfast|v
Egg Omelet & Toast|70|n
Cheese Omelet & Toast|90|n
Masala Omelet & Toast|90|n
Tomato Cheese Omelet|90|n
Chilli Cheese Omelet|90|n
Scrambled Egg Toast|90|n
Cheese Scrambled Egg Toast|100|n
Nutella Toast|70
Peanut Butter Toast|70
Chilli Cheese Toast|60
Bread Butter Jam|40
Pav Bhaji|90
# Fries|v
French Fries|100
Peri Peri French Fries|110
Mexican French Fries|120
Chilli Cheese French Fries|120
# Macaroni and Pasta|v
Macaroni, Veg|140
Macaroni, Chicken|160|n
Macaroni, Egg|150|n
Mac & Cheese Macaroni|130
Pasta Red & White / Cocktail Sauce, Veg|150
Pasta Red & White / Cocktail Sauce, Chicken|160|n
# Paratha|v
! Rupees 20 extra for cheese.
Aloo Paratha|70
Paneer Paratha|80
Egg Paratha|60|n
# Sandwiches|v
Veg Club Sandwich|90
Chutney Cheese|70
Cheese Grilled|70
Paneer Tikka|100
Chicken Club Sandwich|100|n
Chicken Tikka|110|n
# Maggie|v
Plain|40
Veg Cheese|60
Egg|50|n
Egg Cheese|70|n
Double M/S Maggie|60
# Chopsuey|v
Veg|130
Chicken|150|n
# Starters|v
Boiled Egg (2 pcs)|30|n
Honey Chilli Potato|120
Crispy Corn|120
Gobi Manchurian / Chilli|90
Paneer 65|130
PNR Chilli|130
Paneer Paper Dry|130
Butter Garlic Paneer|130
Egg Manchurian Chilli|130|n
Chicken Chilli|150|n
Chicken Manchurian|150|n
Lemon Chicken|150|n
Ginger Chicken|150|n
Pepper Chicken|150|n
Chicken 65|150|n
Honey Chilli Chicken|150|n
Butter Garlic Chicken|150|n
Peri Peri Chicken|150|n
Chicken Lollipop|150|n
Chicken Kabab (4 pc)|120|n
# Fried Rice and Noodles|v
Veg|100
Veg S/Z F/R|110
Paneer|120
Mushroom|120
Chicken|120|n
Peri Peri Chicken|140|n
Chicken S/Z F/R|130|n
# Combos|v
! Manchurian also available with the chilli combos.
Paneer Chilli with Rice or Noodles|140
Chicken Chilli with Rice or Noodles|150|n
Rajma Chawal|110
Dal Rice|120
Chole Chawal|120
Poori Chole|90
Egg Bhurji with Chapathi or Paratha|90|n
Paneer Bhurji with Chapathi or Paratha|110
Ghee Rice Veg Kurma|110
Kadai Veg with Chapathi or Parata|130
Ghee Rice Chicken Kurma|150|n
Paratha Chicken Curry|120|n
Paneer Butter Masala with Chapathi or Paratha|140
Ghee Rice Kabab|150|n
# Indian Menu|v
Paneer Tikka / Butter Masala|140
Paneer Kadai|140
Shahi Paneer|140
Paneer Butter Masala|140
Matar Paneer|140
Malai Kofta|140
Dal Fry|90
Dal Tadka|100
Aloo Jeera|90
Paneer Bhurji|120
Veg Kadai|120
Veg Kolhapuri|120
Aloo Gobi Masala|100
Egg Masala|90|n
Egg Burji|70|n
Kadai Chicken|150|n
Butter Chicken|160|n
Chicken Shahi Kurma|160|n
Chicken Andra Masala|150|n
Chicken Masala|130|n
Chicken Tikka Masala|160|n
# Rice, Curd and Breads|v
Plain Rice|70
Jeera Rice|90
Curd Rice|70
Ghee Rice|90
Lemon Rice|90
Curd|20
Parata|20
Chapathi|15
# Biriyani|v
Veg|110
Veg Hyderabadi|130
Paneer Biriyani|130
Egg Biriyani|110|n
Chicken Biriyani|160|n
Chicken Hyderabadi|160|n
Chicken Tikka|180|n
# Stewed Rice|v
Chicken Steamed Rice|140|n
Veg Steamed Rice|120
# Momos|v
Fried Chicken Momo|90|n
Veg Chicken Momo|70|b
Steamed Momo|80|b
Veg Fries Momo|80
# Taco|b
Chicken Wrap|120|n
Veg Wrap|100|v
Chicken Chipotale Burger|130|n
Honey Mustered Burger|130
Pheri Pheri Burger|130
BBQ Burger|130
Saracha Burger|130
Double Joker|130
Pop Corn Chicken|120|n
# Wrap Roll and Dinner Roll|b|3
! Only the rows that could be read on the menu photo are listed here.
Normal|80|100|100
Chilly Garlic|90|110|110
Mint|100|110|110
BBQ|100|110|110
Honey Mustered|100|110|110
Thousand Island|100|110|110
# Burger|b|3
Normal|80|100|100
Peri Peri|90|110|110
Chipotle|90|110|110
Sri Racha|90|110|110
Lemon Chilly|90|110|110
Chilly Garlic|90|110|110
Mint|100|110|110
BBQ|100|110|110
Honey Mustered|100|110|110
Thousand Island|100|110|110
# Taco Single|b|3
Normal|70|100|100
Peri Peri|80|110|120
Chipotle|80|110|120
Sri Racha|80|110|120
Lemon Chilly|80|110|120
Chilly Garlic|80|110|120
Lemon Pepper|80|110|120
Mint|90|110|120
BBQ|90|110|120
Honey Mustered|90|110|120
Thousand Island|90|110|120
# Fried|n
Chicken Monster Burger|140
Chicken Nuggets|130
Chicken Finger|130
Fried Chicken (2 pcs)|180
Chicken Cheezza|180
Veg Cheezza|150|v
`;

// ----- turn the text above into sections -----
const sections = [];
DATA.trim().split("\n").forEach(line => {
  if (line.startsWith("# ")) {
    const p = line.slice(2).split("|");
    sections.push({ title: p[0], type: p[1], table: p[2] === "3", notes: [], items: [] });
  } else if (line.startsWith("! ")) {
    sections[sections.length - 1].notes.push(line.slice(2));
  } else {
    const p = line.split("|");
    const s = sections[sections.length - 1];
    s.items.push(s.table
      ? { name: p[0], prices: [p[1], p[2], p[3]], type: "b" }
      : { name: p[0], prices: [p[1]], type: p[2] || s.type });
  }
});

let mode = "all";
let query = "";
const list = document.getElementById("menu-list");

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function shows(item) {
  const typeOk = mode === "all" || item.type === "b" || item.type === mode;
  return typeOk && item.name.toLowerCase().includes(query);
}

function render() {
  list.innerHTML = "";
  let count = 0;
  sections.forEach((s, i) => {
    const items = s.items.filter(shows);
    if (!items.length) return;
    count += items.length;
    const box = el("div", "cat");
    box.id = "cat" + i;
    box.appendChild(el("h3", "", s.title));
    s.notes.forEach(n => box.appendChild(el("p", "note", n)));
    if (s.table) {
      const t = el("table");
      const head = t.createTHead().insertRow();
      ["", "Veg", "Paneer", "Chicken"].forEach(h => head.appendChild(el("th", "", h)));
      const body = t.createTBody();
      items.forEach(it => {
        const r = body.insertRow();
        r.insertCell().textContent = it.name;
        it.prices.forEach(p => { r.insertCell().textContent = p; });
      });
      box.appendChild(t);
    } else {
      const ul = el("ul");
      items.forEach(it => {
        const li = el("li");
        li.appendChild(el("span", "dot " + it.type));
        li.appendChild(el("span", "name", it.name));
        li.appendChild(el("span", "leader"));
        li.appendChild(el("span", "price", "\u20B9" + it.prices[0]));
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
    list.appendChild(box);
  });
  document.getElementById("empty").hidden = count > 0;
}

// category shortcuts
const chips = document.getElementById("chips");
sections.forEach((s, i) => {
  const a = el("a", "", s.title);
  a.href = "#cat" + i;
  chips.appendChild(a);
});

document.getElementById("search").addEventListener("input", e => {
  query = e.target.value.trim().toLowerCase();
  render();
});
document.querySelectorAll(".f").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".f").forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  mode = b.dataset.m;
  render();
}));

// open / closed badge: 12:00-15:00 and 17:00-02:00
function updateStatus() {
  const now = new Date();
  const m = now.getHours() * 60 + now.getMinutes();
  const open = (m >= 720 && m < 900) || m >= 1020 || m < 120;
  const s = document.getElementById("status");
  s.className = "status " + (open ? "open" : "closed");
  if (open) {
    s.textContent = "Open now for delivery";
  } else {
    s.textContent = (m >= 900 && m < 1020) ? "Closed now. Delivery restarts at 5:00 PM" : "Closed now. Delivery restarts at 12:00 noon";
  }
}

render();
updateStatus();
setInterval(updateStatus, 60000);
