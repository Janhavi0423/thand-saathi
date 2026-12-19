// ================= BACKGROUND: LIGHTS + BARF =================
const lights = document.getElementById("lights");
for (let i = 0; i < 24; i++) {
  const bulb = document.createElement("span");
  bulb.style.animationDelay = (i % 4) * 0.4 + "s";
  lights.appendChild(bulb);
}

const snow = document.getElementById("snow");
for (let i = 0; i < 50; i++) {
  const flake = document.createElement("span");
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (8 + Math.random() * 14) + "px";
  flake.style.opacity = 0.5 + Math.random() * 0.5;
  flake.style.animationDuration = (6 + Math.random() * 8) + "s";
  flake.style.animationDelay = (-Math.random() * 14) + "s";
  snow.appendChild(flake);
}


// ================= GUIDE: THANDU =================
const GUIDE_NAME = "Thandu";
const bubble = document.getElementById("bubble");
const guideFace = document.getElementById("guideFace");
const hint = document.getElementById("hint");
const sectionIds = ["outfitSection", "skinSection", "festSection"];

function say(html) {
  bubble.innerHTML = html;
}

function guideJump() {
  guideFace.classList.remove("jump");
  void guideFace.offsetWidth;
  guideFace.classList.add("jump");
}

function askNext(message) {
  say(message + "<br><b>Ab kya karna hai aapko?</b><br>" +
    "<button data-go='outfitSection'>👕 Kapde</button>" +
    "<button data-go='skinSection'>🧴 Skin</button>" +
    "<button data-go='festSection'>🎉 Festival</button>");
}

bubble.addEventListener("click", function (event) {
  const go = event.target.getAttribute("data-go");
  if (go) {
    showSection(go);
  }
});

function showSection(id) {
  hint.classList.add("hidden");
  sectionIds.forEach(function (s) {
    document.getElementById(s).classList.add("hidden");
  });
  const section = document.getElementById(id);
  section.classList.remove("hidden");
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  guideJump();
  askNext("Ye lo! 👈");
}

function animateCards(container) {
  container.querySelectorAll(".card, .alert").forEach(function (el, i) {
    el.style.animationDelay = (i * 0.25) + "s";
  });
  guideJump();
}

say("Namaste! Main <b>" + GUIDE_NAME + "</b> hoon 🧣<br>Apna shehar likho, main mausam dekhta hoon!");


// ================= 1. MAUSAM =================
const cityInput = document.getElementById("cityInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

let lastTemp = null;
let lastMin = null;
let lastSubah = null;
let lastRaat = null;
let lastHumidity = null;

function getAdvice(temp, wind) {
  let alert = "";
  let health = "";

  if (temp <= 5) {
    alert = "🚨 Bahut zyada thand hai! Bina zaroorat bahar mat niklo.";
    health = "Garam paani piyo, haldi doodh lo, aur bachchon-buzurgon ko garam rakho.";
  } else if (temp <= 10) {
    alert = "❄️ Aaj thand zyada hai, dhyaan se!";
    health = "Subah ki walk thodi der se karo, aur garam khana khao.";
  } else if (temp <= 18) {
    health = "Dhoop mein 15-20 minute baitho, aur paani peena mat bhoolo.";
  } else {
    health = "Din garam hai par raat thandi ho sakti hai, dhyaan rakho.";
  }

  let hawa = "";
  if (wind > 20) {
    hawa = "💨 Hawa tez hai, kaan aur gala dhak ke niklo.";
  }

  return { alert, health, hawa };
}

async function showWeather(city) {
  if (city === "") {
    say("Pehle shehar ka naam toh likho! 😄");
    guideJump();
    return;
  }

  say("⏳ Ruko, mausam dekh raha hoon...");

  try {
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&countryCode=IN";
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      say("Hmm, ye shehar nahi mila 🤔<br>Spelling dobara check karo!");
      guideJump();
      return;
    }

    const place = geoData.results[0];
    const state = place.admin1 ? ", " + place.admin1 : "";

    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude +
      "&longitude=" + place.longitude +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m" +
      "&daily=temperature_2m_min&hourly=temperature_2m&timezone=auto";
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    const temp = weatherData.current.temperature_2m;
    const humidity = weatherData.current.relative_humidity_2m;
    const wind = weatherData.current.wind_speed_10m;
    const minTemp = weatherData.daily.temperature_2m_min[0];

    lastTemp = temp;
    lastMin = minTemp;
    lastSubah = weatherData.hourly.temperature_2m[7];   // subah 7 baje
    lastRaat = weatherData.hourly.temperature_2m[21];   // raat 9 baje
    lastHumidity = humidity;

    // Naya shehar → purane jawab saaf karo
    outfitResult.innerHTML = "";
    skinResult.innerHTML = "";
    saveCity(place.name);

    const advice = getAdvice(temp, wind);

    let html = "";
    if (advice.alert !== "") {
      html += "<div class='alert'>" + advice.alert + "</div>";
    }

    html +=
      "<div class='card'><h2>📍 " + place.name + state + "</h2>" +
      "<p>🌡️ Abhi: " + temp + "°C</p>" +
      "<p>🌅 Subah (7 baje): " + lastSubah + "°C</p>" +
      "<p>🌙 Raat (9 baje): " + lastRaat + "°C</p>" +
      "<p>💧 Nami: " + humidity + "%</p>" +
      "<p>💨 Hawa: " + wind + " km/h</p></div>" +
      "<div class='card'><h3>💪 Healthy tips</h3><p>" + advice.health + "</p>" +
      (advice.hawa !== "" ? "<p>" + advice.hawa + "</p>" : "") + "</div>";

    result.innerHTML = html;

    // Layout badlo: mausam left, beech mein jagah
    document.body.classList.add("has-weather");

    // Koi section khula nahi hai toh hint dikhao
    const anyOpen = sectionIds.some(function (s) {
      return !document.getElementById(s).classList.contains("hidden");
    });
    if (!anyOpen) {
      hint.classList.remove("hidden");
    }

    animateCards(result);
    askNext("📍 " + place.name + " ka mausam aa gaya!");

  } catch (error) {
    say("❌ Kuch gadbad ho gayi.<br>Internet check karo aur dobara try karo.");
  }
}

checkBtn.addEventListener("click", function () {
  showWeather(cityInput.value.trim());
});

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    showWeather(cityInput.value.trim());
  }
});


// 💾 Pichle shehar ki list (history) + apna suggestion box
const suggest = document.getElementById("suggest");

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem("thandHistory")) || [];
  } catch (e) {
    return [];
  }
}

function saveCity(name) {
  let list = getHistory().filter(function (c) {
    return c.toLowerCase() !== name.toLowerCase();
  });
  list.unshift(name);
  list = list.slice(0, 5);
  try {
    localStorage.setItem("thandHistory", JSON.stringify(list));
  } catch (e) {}
}

function showSuggestions() {
  const typed = cityInput.value.trim().toLowerCase();
  const list = getHistory().filter(function (c) {
    return c.toLowerCase().startsWith(typed) && c.toLowerCase() !== typed;
  });

  if (list.length === 0) {
    suggest.classList.add("hidden");
    return;
  }

  suggest.innerHTML = "";
  list.forEach(function (c) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "suggest-item";
    item.textContent = "🕘 " + c;
    item.addEventListener("mousedown", function (event) {
      event.preventDefault();
      cityInput.value = c;
      suggest.classList.add("hidden");
      showWeather(c);
    });
    suggest.appendChild(item);
  });
  suggest.classList.remove("hidden");
}

cityInput.addEventListener("focus", showSuggestions);
cityInput.addEventListener("input", showSuggestions);
cityInput.addEventListener("blur", function () {
  suggest.classList.add("hidden");
});

// Search karte hi suggestion band
checkBtn.addEventListener("click", function () {
  suggest.classList.add("hidden");
});
cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    suggest.classList.add("hidden");
  }
});


// ================= 2. OUTFIT PLANNER =================
const outfitBtn = document.getElementById("outfitBtn");
const outfitResult = document.getElementById("outfitResult");

outfitBtn.addEventListener("click", function () {
  if (lastTemp === null) {
    say("Pehle upar shehar ka mausam dekho, phir main kapde bataunga! 😊");
    guideJump();
    return;
  }

  const where = document.getElementById("whereGo").value;
  const when = document.getElementById("whenGo").value;

  // Subah → 7 baje, Raat → 9 baje, Dopahar → abhi ka temperature
  let t;
  if (when === "subah") {
    t = lastSubah;
  } else if (when === "raat") {
    t = lastRaat;
  } else {
    t = lastTemp;
  }

  let base = "";
  if (t <= 5) {
    base = "Thermal (andar wale garam kapde) + sweater + bhaari jacket, topi, dastane aur moze.";
  } else if (t <= 10) {
    base = "Sweater ke upar jacket, topi aur moze.";
  } else if (t <= 18) {
    base = "Halki jacket ya sweater.";
  } else {
    base = "Halke kapde theek hain, saath mein ek halki jacket ya shawl rakho.";
  }

  let extra = "";
  if (where === "college") {
    extra = "🎒 Bag mein ek extra stole ya scarf rakho, class mein AC/pankha ho sakta hai.";
  } else if (where === "walk") {
    extra = "🏃 Layers pehno, taaki garmi lage toh ek utaar sako. Achhe joote pehno.";
  } else if (where === "bike") {
    extra = "🛵 Gaadi par hawa se thand zyada lagti hai: dastane, kaan dhako, jacket ki zip band.";
    if (t <= 10) {
      extra += " Kohra ho sakta hai, headlight on rakho aur dheere chalao.";
    }
  } else {
    extra = "🎉 Apna pasandida outfit pehno, par upar stole ya jacket zaroor rakho! 🧥";
  }

  outfitResult.innerHTML =
    "<div class='card'><h3>👕 Aapka outfit</h3>" +
    "<p>🌡️ " + when + " ke liye " + t + "°C maan ke bata rahe hain</p>" +
    "<p>" + base + "</p>" +
    "<p>" + extra + "</p></div>";
  animateCards(outfitResult);
});


// ================= 3. SKIN CARE QUIZ =================
const skinBtn = document.getElementById("skinBtn");
const skinResult = document.getElementById("skinResult");

skinBtn.addEventListener("click", function () {
  const skinType = document.getElementById("skinType").value;

  if (skinType === "") {
    skinResult.innerHTML = "<p>⚠️ Pehle apni skin type chuno!</p>";
    return;
  }

  const concerns = [];
  document.querySelectorAll(".concern:checked").forEach(function (box) {
    concerns.push(box.value);
  });

  const morning = ["Halke garam (gungune) paani se chehra dhoyo"];
  const evening = ["Din ki dhool hatane ke liye chehra saaf karo"];

  if (skinType === "dry") {
    morning.push("Gaadha (thick) moisturizer lagao");
    evening.push("Sone se pehle moisturizer ki achhi layer lagao");
  } else if (skinType === "oily") {
    morning.push("Halka, oil-free moisturizer lagao");
    evening.push("Halka gel wala moisturizer kaafi hai");
  } else if (skinType === "normal") {
    morning.push("Normal moisturizer lagao");
    evening.push("Halka moisturizer lagao");
  } else {
    morning.push("Bina khushboo (fragrance-free) wala moisturizer lagao");
    evening.push("Naye products try mat karo, jo suit karta hai wahi lagao");
  }
  // Aaj ke asli mausam ke hisaab se skin tips
  if (lastHumidity < 40) {
    morning.push("💧 Aaj hawa sookhi hai (nami " + lastHumidity + "%), moisturizer din mein 2 baar lagao");
    evening.push("💧 Sookhi hawa hai, raat ko moisturizer zaroor lagao");
  }
  if (lastTemp <= 10) {
    morning.push("❄️ Aaj " + lastTemp + "°C hai, bahar chehra aur haath dhak ke niklo");
  }
  morning.push("Dhoop mein jaana ho toh sunscreen lagao");

  if (concerns.includes("dryness")) {
    morning.push("Din bhar paani peete raho, sardi mein bhi");
    evening.push("Heater ke bilkul saamne mat baitho, skin aur sookhti hai");
  }
  if (concerns.includes("itching")) {
    morning.push("Bahut garam paani se mat nahao");
    evening.push("Nahane ke baad turant moisturizer lagao");
  }
  if (concerns.includes("lips")) {
    morning.push("Bahar jaane se pehle lip balm lagao");
    evening.push("Sone se pehle lip balm lagao");
  }
  if (concerns.includes("redness")) {
    morning.push("Chehra ragdo mat, tauliye se halke se thapthapao");
  }

  let html = "<div class='card'><h3>🌞 Morning routine</h3><ul>";
  morning.forEach(function (step) {
    html += "<li>" + step + "</li>";
  });
  html += "</ul></div>";

  html += "<div class='card'><h3>🌙 Evening routine</h3><ul>";
  evening.forEach(function (step) {
    html += "<li>" + step + "</li>";
  });
  html += "</ul></div>";

  html += "<p class='note'>⚠️ Ye general tips hain. Agar khujli, laali ya jalan zyada ho ya theek na ho, toh doctor se zaroor milo.</p>";

  skinResult.innerHTML = html;
  animateCards(skinResult);
});


// ================= 4. FESTIVAL PLANNER =================
const festBtn = document.getElementById("festBtn");
const festResult = document.getElementById("festResult");

const festIdeas = {
  christmas: {
    ghar: ["Chhota Christmas tree aur lights lagao 🎄", "Dosto ke saath cake aur Secret Santa game 🎁", "Christmas movie ke saath garam hot chocolate ☕"],
    bahar: ["Church ki sajawat dekhne jao ⛪", "Christmas market ya mall ki sajawat ghoomo 🛍️", "Dosto ke saath café mein cake party 🍰"]
  },
  newyear: {
    ghar: ["Family ke saath raat 12 baje ka countdown ⏰", "Ghar par khana aur music party 🎶", "Naye saal ke resolutions likho aur sunao 📝"],
    bahar: ["Dosto ke saath dinner party 🍽️", "Aatishbazi dekhne jao 🎆 (bheed mein dhyaan rakho)", "1 January ki pehli sunrise dekhne jao 🌄"]
  },
  sankranti: {
    ghar: ["Chhat par patang udao 🪁", "Til-gul ke laddoo banao aur baanto: \"Tilgul ghya, god god bola\" 🍬", "Family get-together aur haldi-kumkum 🌼"],
    bahar: ["Kisi kite festival mein jao 🪁", "Dosto ke saath patang muqabla 🏆", "Mela ya local bazaar ghoomo 🎡"]
  }
};

const budgetSplit = {
  ghar: [["🍲 Khana aur mithai", 40], ["✨ Sajawat", 25], ["🎁 Gifts", 20], ["🎲 Games aur extra", 15]],
  bahar: [["🍽️ Khana", 40], ["🚗 Aana-jaana", 30], ["🎟️ Entry ya activity", 20], ["💰 Extra (emergency)", 10]]
};

festBtn.addEventListener("click", function () {
  const festival = document.getElementById("festival").value;
  const place = document.getElementById("place").value;
  const budget = Number(document.getElementById("budget").value);

  if (festival === "") {
    festResult.innerHTML = "<p>⚠️ Pehle tyohaar chuno!</p>";
    return;
  }
  if (budget <= 0) {
    festResult.innerHTML = "<p>⚠️ Sahi budget likho (jaise 2000)!</p>";
    return;
  }

  const ideas = festIdeas[festival][place];
  const split = budgetSplit[place];

  let html = "<div class='card'><h3>💡 Kya kar sakte ho?</h3><ul>";
  ideas.forEach(function (idea) {
    html += "<li>" + idea + "</li>";
  });
  html += "</ul></div>";

  html += "<div class='card'><h3>💰 ₹" + budget + " ka budget plan</h3><ul>";
  split.forEach(function (item) {
    const amount = Math.round(budget * item[1] / 100);
    html += "<li>" + item[0] + ": ₹" + amount + " (" + item[1] + "%)</li>";
  });
  html += "</ul></div>";

  if (festival === "sankranti") {
    html += "<p class='note'>🪁 Dhyaan rahe: nylon/Chinese manjha mat use karo, ye logon aur pakshiyon ke liye khatarnak hai.</p>";
  }

  festResult.innerHTML = html;
  animateCards(festResult);
});


// ================= WELCOME CARDS =================
document.getElementById("welcome").addEventListener("click", function (event) {
  const card = event.target.closest("[data-go]");
  if (card) {
    showSection(card.getAttribute("data-go"));
  }
});


// ================= CHUNA HUA CARD HIGHLIGHT =================
function markActive(id) {
  document.querySelectorAll(".feature").forEach(function (f) {
    if (f.getAttribute("data-go") === id) {
      f.classList.add("active");
    } else {
      f.classList.remove("active");
    }
  });
}

// showSection ko thoda bada banana: pehle mausam check, phir section + highlight
const baseShowSection = showSection;
showSection = function (id) {
  if (lastTemp === null) {
    say("Pehle upar shehar ka mausam dekho, phir hum aage chalenge! 😊");
    guideJump();
    cityInput.focus();
    return;
  }
  baseShowSection(id);
  markActive(id);
};