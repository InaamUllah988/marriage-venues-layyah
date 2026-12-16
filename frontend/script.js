/*FALLBACK IMAGES (used automatically if a local file is missing)*/
const FALLBACK_IMAGES = [
  "https://scontent.flhe4-1.fna.fbcdn.net/v/t39.30808-6/607721167_1196974052574089_2870174972528919297_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s960x960&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=Vmm7Dn13KEQQ7kNvwFXeLuQ&_nc_oc=Adpg6-BdXjGUotghCQiO4xjcWnKiTWjNtMF1Yoebp6fIhvuzgPj2bMmI_p3M_dlRztQ&_nc_zt=23&_nc_ht=scontent.flhe4-1.fna&_nc_gid=CPyKWcbgXEo2w6PUIihaQA&_nc_ss=7b389&oh=00_AQVyYkXvDdIbjoSkHvkJkddEZK89qo7BJBQmOyP-8wtmaQ&oe=6B26DEFE",
  "https://scontent.flhe4-2.fna.fbcdn.net/v/t39.30808-6/470564576_3506128473018355_3304479124041390981_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x349&ctp=s960x960&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=8ocDcy4n4pUQ7kNvwH62Cdh&_nc_oc=AdqGVSfmgZL_g_E7a4fph9IOKKAjhqWY-Frid1jkxt_mlD1s0uBhv-UuB21AzUIKorQ&_nc_zt=23&_nc_ht=scontent.flhe4-2.fna&_nc_gid=q7ZHXbL8wCVv1rhvBxS3Fw&_nc_ss=7b389&oh=00_AQWmBlSL9heCFWmcBf8MTjBkHrzHZQPQp07Lbfp3nBn6aw&oe=6B270233",
  "https://scontent.flhe4-1.fna.fbcdn.net/v/t39.30808-6/559062484_1869855376903387_2211267258066303270_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x737&ctp=s960x960&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=LMCUak7fjNwQ7kNvwH6_IbB&_nc_oc=Adp9uSWF3nq3csfJ6dmFXs1j3-BHFjlJchUPXBjfi2PzVUJUIs7cj7oU1LR0R7Loyfk&_nc_zt=23&_nc_ht=scontent.flhe4-1.fna&_nc_gid=qF8FGbZSRv7GpjrlxjEtFg&_nc_ss=7b389&oh=00_AQXoKe6Mas7L9L5EeMRTH4ax9i9b3eJ-tLdm622jl6gl_Q&oe=6B26E24C",
  "https://scontent.flhe4-1.fna.fbcdn.net/v/t1.6435-9/119733270_194345045434641_7452860178586289603_n.jpg?stp=dst-jpg_tt6&cstp=mx960x640&ctp=s960x640&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=uoZ2Y7_cYQQQ7kNvwGUQJ1n&_nc_oc=AdpHEJiB3M_H6Y8oC1Q3I2hfHsnV0gYFcIK_KkytJrH5hJoUbREw6T_f7Fhs7ex8-HI&_nc_zt=23&_nc_ht=scontent.flhe4-1.fna&_nc_gid=ZsYIAcCz1mFwjgecYkR-rg&_nc_ss=7b389&oh=00_AQUNtoDvDMcE34OMeoTII0ID7RNMyZEDcJ7ddoEvaYWY6Q&oe=6B488909",
  "https://scontent.flhe4-2.fna.fbcdn.net/v/t39.30808-6/494271237_1161644369306134_603209205484467183_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=rkQ4NweioEgQ7kNvwH8t768&_nc_oc=AdqJjITnfTY7olkES8TIWwrLFlvF4WIQxzeFLVKKqHGYPhy9l8CPP3BZBZ3azLD9peU&_nc_zt=23&_nc_ht=scontent.flhe4-2.fna&_nc_gid=Bm96lVRFk70fsyb5-rKZ0g&_nc_ss=7b389&oh=00_AQWK3CWflC4RM8WxEML1BdwVEA6ijRrYFrZZ_lr9oYmZZg&oe=6B270321",
  "https://scontent.flhe4-2.fna.fbcdn.net/v/t1.6435-9/61604522_2387366951314862_2609543844680695808_n.jpg?stp=dst-jpg_tt6&cstp=mx1027x1564&ctp=s1027x1564&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=PjcLQLsuAd4Q7kNvwHO8CXb&_nc_oc=Ado7CQUTQvJaPUTigelu9A4bcoy2k4QIfO6qCleXlgraoIiqRIynbO9bDs8mRbsGRV8&_nc_zt=23&_nc_ht=scontent.flhe4-2.fna&_nc_gid=G-N0ExyQTbqoTOPY2xu4pQ&_nc_ss=7b389&oh=00_AQUr3XT0QG3SIgvDHtTwKaghgo35jEjsKAHXfq-fsc0KvQ&oe=6B487719"
];

/* HALLS — loaded from MongoDB backend */
let HALLS = [];

/* Logged-in user helper (set by user.html) */
function getLoggedUser() {
  try {
    return JSON.parse(localStorage.getItem("mv_user") || "null");
  } catch {
    return null;
  }
}

async function loadHalls() {
  try {
    const res = await fetch("/api/halls");
    if (!res.ok) throw new Error("Failed to load halls");
    HALLS = await res.json();
  } catch (err) {
    console.error(err);
    toast("⚠️ Could not load halls from server.");
    HALLS = [];
  }
  renderHalls();
  renderCompareBar();
}

/*STATE*/
const state = {
  search: "", budget: "", capacity: "", facility: "", sort: "rating",
  favorites: new Set(), compare: []
};

/* Load saved favorites if user is logged in */
(function initFavoritesFromUser() {
  const u = getLoggedUser();
  if (u && Array.isArray(u.favorites)) {
    u.favorites.forEach(id => state.favorites.add(+id));
  }
})();

/*HELPERS*/
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmtPKR = n => "PKR " + n.toLocaleString("en-PK");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

/*FILTER + SORT*/
function getFilteredHalls() {
  let list = [...HALLS];

  const q = state.search.trim().toLowerCase();
  if (q) list = list.filter(h =>
    h.name.toLowerCase().includes(q) ||
    h.area.toLowerCase().includes(q) ||
    h.type.toLowerCase().includes(q)
  );

  if (state.budget) list = list.filter(h => h.pricePerHead <= +state.budget);
  if (state.capacity) list = list.filter(h => h.capacity >= +state.capacity);
  if (state.facility) list = list.filter(h => h.facilities.includes(state.facility));

  switch (state.sort) {
    case "price-asc":  list.sort((a,b) => a.pricePerHead - b.pricePerHead); break;
    case "price-desc": list.sort((a,b) => b.pricePerHead - a.pricePerHead); break;
    case "capacity":   list.sort((a,b) => b.capacity - a.capacity); break;
    default:           list.sort((a,b) => b.rating - a.rating);
  }
  return list;
}

/*RENDER CARDS*/
function renderHalls() {
  const grid = $("#hallGrid");
  const list = getFilteredHalls();
  $("#count").textContent = list.length;

  const parts = [];
  if (state.search) parts.push(`"${state.search}"`);
  if (state.budget) parts.push(`≤ ${fmtPKR(+state.budget)}/head`);
  if (state.capacity) parts.push(`${state.capacity}+ guests`);
  if (state.facility) parts.push(state.facility);
  $("#activeSummary").textContent = parts.length ? "Filters: " + parts.join(" · ") : "";

  if (!list.length) {
    grid.innerHTML = `<div class="empty"><b>No halls match your filters</b>
      Try widening your budget or clearing a filter.</div>`;
    return;
  }

  grid.innerHTML = list.map((h, i) => {
    const isFav = state.favorites.has(h.id);
    const isCmp = state.compare.includes(h.id);
    const badges = [];
    if (h.verified) badges.push(`<span class="badge badge-verified">Verified</span>`);
    if (h.premium) badges.push(`<span class="badge badge-premium">Top Rated</span>`);
    badges.push(`<span class="badge badge-quote">${h.type}</span>`);

    return `
    <article class="card">
      <div class="card-media">
        <img src="${h.localImage}" alt="${h.name}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}'" />
        <div class="badges">${badges.join("")}</div>
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${h.id}"
                aria-label="Save ${h.name}">${isFav ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <div class="card-title">
          <h3>${h.name}</h3>
          <div class="rating">★ ${h.rating} <small>(${h.reviews})</small></div>
        </div>
        <div class="location"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg> ${h.area}</div>
        <div class="quote-line"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-text preview-icon"><path d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z"/><path d="M8 12h9"/><path d="M8 16h5"/><path d="M8 8h7"/></svg> "${h.quote}"</div>
        <div class="price-line">
          <span class="amount">${fmtPKR(h.pricePerHead)}</span>
          <span class="per">/ head · + ${fmtPKR(h.rent)} hall rent</span>
        </div>
        <div class="chips">
          <span class="chip">👥 ${h.capacity} guests</span>
          ${h.facilities.slice(0,3).map(f => `<span class="chip">${f}</span>`).join("")}
        </div>
        <div class="card-foot">
          <button class="btn-primary" data-view="${h.id}">View &amp; Book</button>
          <button class="btn-outline ${isCmp ? "selected" : ""}" data-compare="${h.id}">
            ${isCmp ? "✓ Added" : "Compare"}
          </button>
        </div>
      </div>
    </article>`;
  }).join("");
}

/*COMPARE BAR*/
function renderCompareBar() {
  const bar = $("#compareBar");
  if (state.compare.length === 0) {
    bar.classList.remove("show");
    return;
  }
  const names = state.compare
    .map(id => (HALLS.find(h => h.id === id) || {}).name)
    .filter(Boolean)
    .join(" · ");
  $("#compareNames").textContent = `${state.compare.length} selected: ${names}`;
  bar.classList.add("show");
}

/*MODAL — HALL DETAILS + CALCULATOR + CALENDAR + BOOKING*/
function openHallModal(id) {
  const h = HALLS.find(x => x.id === id);
  if (!h) return;
  const idx = HALLS.indexOf(h);

  const bookedSet = new Set(h.bookedDates || []);
  const today = new Date().getDate();

  let calHTML = "";
  const dows = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  dows.forEach(d => calHTML += `<div class="dow">${d}</div>`);
  for (let d = 1; d <= 30; d++) {
    const cls = bookedSet.has(d) ? "booked" : "avail";
    const todayCls = d === today ? " today" : "";
    calHTML += `<div class="day ${cls}${todayCls}" title="${cls === "booked" ? "Booked" : "Available"}">${d}</div>`;
  }

  const reviewsHTML = [
    { name: "Local Customer", stars: Math.round(h.rating), text: h.quote, meta: `${h.reviews} Google reviews` },
    { name: "Verified Visitor", stars: 5, text: "Staff was cooperative and the pricing was clear from the start. Recommended for Layyah weddings.", meta: "Verified booking" },
    { name: "Family Review", stars: 4, text: "Good food and decent parking space. The stage decoration was well done.", meta: "Verified booking" }
  ].map(r => `
    <div class="review">
      <div class="review-top"><b>${r.name}</b><span>${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span></div>
      <p>${r.text}</p>
      <small>${r.meta} · 2 weeks ago</small>
    </div>`).join("");

  $("#modalContent").innerHTML = `
    <div class="modal-head">
      <div>
        <h2>${h.name}</h2>
        <p>📍 ${h.area} · ★ ${h.rating} (${h.reviews} reviews) · 👥 up to ${h.capacity} guests</p>
      </div>
      <button class="close-btn" id="closeModal" aria-label="Close">✕</button>
    </div>
    <div class="modal-body">
      <img src="${h.localImage}" alt="${h.name}"
           onerror="this.onerror=null;this.src='${FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length]}'"
           style="border-radius:12px;margin-bottom:1.1rem;width:100%;max-height:260px;object-fit:cover" />
      <p style="color:var(--muted);margin-bottom:1.2rem">${h.description}</p>

      <div class="detail-grid">
        <div class="detail-box"><span>Starting price</span><b>${fmtPKR(h.pricePerHead)} / head</b></div>
        <div class="detail-box"><span>Hall rent</span><b>${fmtPKR(h.rent)}</b></div>
        <div class="detail-box"><span>Capacity</span><b>${h.capacity} guests</b></div>
        <div class="detail-box"><span>Advance required</span><b>30% of total</b></div>
      </div>

      <h3 style="font-size:1.05rem;margin-bottom:.5rem">Facilities</h3>
      <div class="facility-list">${h.facilities.map(f => `<span class="chip">✓ ${f}</span>`).join("")}</div>

      <h3 style="font-size:1.05rem;margin-bottom:.5rem">Menu Packages</h3>
      <table class="price-table">
        <thead><tr><th>Package</th><th>Per head</th></tr></thead>
        <tbody>
          ${h.packages.map(p => `
            <tr>
              <td><b>${p.name}</b><br><small style="color:var(--muted)">${p.items}</small></td>
              <td>${fmtPKR(p.price)}</td>
            </tr>`).join("")}
        </tbody>
      </table>

      <div class="calc">
        <h3>🧮 Instant Cost Calculator</h3>
        <div class="calc-row">
          <div>
            <label for="calcGuests">Guests</label>
            <input id="calcGuests" type="number" min="50" max="${h.capacity}" value="${Math.min(400, h.capacity)}" />
          </div>
          <div>
            <label for="calcPackage">Package</label>
            <select id="calcPackage">
              ${h.packages.map(p => `<option value="${p.price}">${p.name} — ${fmtPKR(p.price)}/head</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="calc-total">
          <span>Estimated total (food + hall rent)</span>
          <b id="calcTotal">—</b>
        </div>
        <p class="form-note" style="margin-top:.6rem">
          30% advance: <b id="calcAdvance">—</b> · Remaining balance due on event day.
        </p>
      </div>

      <h3 style="font-size:1.05rem;margin-bottom:.3rem">Availability (next 30 days)</h3>
      <div class="cal">${calHTML}</div>
      <div class="cal-legend">
        <span><i class="legend-avail"></i>Available</span>
        <span><i class="legend-booked"></i>Booked</span>
      </div>

      <h3 style="font-size:1.05rem;margin:1.4rem 0 .6rem">Book This Hall</h3>
      <form class="booking-form" id="bookingForm">
        <div>
          <label for="bkName">Full Name</label>
          <input id="bkName" type="text" required placeholder="Your name" />
        </div>
        <div>
          <label for="bkPhone">Phone / WhatsApp</label>
          <input id="bkPhone" type="tel" required placeholder="03xx-xxxxxxx" />
        </div>
        <div>
          <label for="bkDate">Event Date</label>
          <input id="bkDate" type="date" required />
        </div>
        <div>
          <label for="bkGuests">Expected Guests</label>
          <input id="bkGuests" type="number" min="50" max="${h.capacity}" required placeholder="e.g. 400" />
        </div>
        <div class="full">
          <label for="bkNotes">Special Requests (optional)</label>
          <textarea id="bkNotes" placeholder="Stage decoration, dietary needs, timing…"></textarea>
        </div>
        <div class="full">
          <button type="submit" class="btn-primary" style="width:100%;padding:.85rem">Submit Booking Request</button>
          <p class="form-note" style="margin-top:.6rem">
            No payment is taken now. Our team will confirm availability and send payment details within 2 hours.
          </p>
        </div>
      </form>

      <h3 style="font-size:1.05rem;margin:1.4rem 0 .6rem">Customer Reviews</h3>
      ${reviewsHTML}
    </div>
  `;

  $("#modalBackdrop").classList.add("show");
  document.body.style.overflow = "hidden";

  /* AUTO-FILL booking form if logged in */
  const loggedUser = getLoggedUser();
  if (loggedUser) {
    const nameInput = $("#bkName");
    const phoneInput = $("#bkPhone");
    if (nameInput) nameInput.value = loggedUser.name || "";
    if (phoneInput) phoneInput.value = loggedUser.phone || "";
  }

  const guestsEl = $("#calcGuests");
  const pkgEl = $("#calcPackage");
  function updateCalc() {
    const guests = Math.max(0, +guestsEl.value || 0);
    const pkg = +pkgEl.value;
    const total = guests * pkg + h.rent;
    $("#calcTotal").textContent = fmtPKR(total);
    $("#calcAdvance").textContent = fmtPKR(Math.round(total * 0.3));
  }
  guestsEl.addEventListener("input", updateCalc);
  pkgEl.addEventListener("change", updateCalc);
  updateCalc();

  /* BOOKING → POST /api/bookings */
  $("#bookingForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#bkName").value.trim();
    const phone = $("#bkPhone").value.trim();
    const date = $("#bkDate").value;
    const guests = +$("#bkGuests").value;
    const notes = $("#bkNotes").value.trim();
    if (!name || !phone || !date || !guests) return;

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hallId: h.id,
          name,
          phone,
          eventDate: date,
          guests,
          notes
        })
      });
      const data = await res.json();
      if (!res.ok) {
        toast(`❌ ${data.error || "Booking failed"}`);
        return;
      }
      closeModal();
      toast(`✅ Booking request sent for ${h.name} on ${date}. We'll contact you shortly!`);
      loadHalls(); // refresh booked dates
    } catch (err) {
      console.error(err);
      toast("⚠️ Network error. Please try again.");
    }
  });
}

function closeModal() {
  $("#modalBackdrop").classList.remove("show");
  document.body.style.overflow = "";
}

/*COMPARE MODAL*/
function openCompareModal() {
  if (state.compare.length < 2) {
    toast("Select at least 2 halls to compare.");
    return;
  }
  const halls = state.compare
    .map(id => HALLS.find(h => h.id === id))
    .filter(Boolean);
  const rows = [
    ["Area", h => h.area],
    ["Type", h => h.type],
    ["Price / head", h => fmtPKR(h.pricePerHead)],
    ["Hall rent", h => fmtPKR(h.rent)],
    ["Capacity", h => h.capacity + " guests"],
    ["Rating", h => "★ " + h.rating + " (" + h.reviews + ")"],
    ["Facilities", h => h.facilities.join(", ")]
  ];

  $("#modalContent").innerHTML = `
    <div class="modal-head">
      <div><h2>Compare Layyah Halls</h2><p>Side-by-side comparison</p></div>
      <button class="close-btn" id="closeModal" aria-label="Close">✕</button>
    </div>
    <div class="modal-body">
      <div style="overflow-x:auto">
        <table class="price-table" style="min-width:480px">
          <thead>
            <tr>
              <th></th>
              ${halls.map(h => `<th>${h.name}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, fn]) => `
              <tr>
                <td style="color:var(--muted);font-weight:700;font-size:.8rem;text-transform:uppercase">${label}</td>
                ${halls.map(h => `<td>${fn(h)}</td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;

  $("#modalBackdrop").classList.add("show");
  document.body.style.overflow = "hidden";
}

/*FAQ*/
const FAQS = [
  ["Are these real marriage halls in Layyah?", "Yes — the 6 venues listed are real Layyah marriage halls and event venues (Royal Garden Marquee, Diyar-E-Mehar Marquee, HD Events & Stage Decoration, Saleem Palace & Marriage Lawn, Events on Chobara Road, and Al Medina Hotel). Ratings and review counts are based on public listing data."],
  ["How do I know the prices are accurate?", "Package prices shown are estimates for demo purposes. In the final live version, each hall owner updates their own per-head menu prices and rent, and the calculator always reflects the latest rate."],
  ["Is an advance payment required?", "Yes. A 30% advance confirms your booking. The remaining amount is due on the event day. Payment details are shared after our team confirms availability."],
  ["Can I visit the hall before booking?", "Absolutely. After submitting a booking request, you can schedule a free visit. Contact us to arrange one."],
  ["What if I need to cancel?", "Cancellations made 30+ days before the event receive a full refund of the advance. Within 30 days, 50% is refundable. Within 7 days, the advance is non-refundable."],
  ["How many guests can each Layyah hall hold?", "Capacities range from 350 to 850 guests across the listed venues. Use the capacity filter to find halls that fit your guest list."]
];

function renderFAQ() {
  $("#faqList").innerHTML = FAQS.map(([q, a]) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false">${q} <span>+</span></button>
      <div class="faq-a"><p>${a}</p></div>
    </div>`).join("");

  $$(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
}

/*EVENT WIRING*/
function bindEvents() {
  $("#fSearch").addEventListener("input", e => { state.search = e.target.value; renderHalls(); });
  $("#fBudget").addEventListener("change", e => { state.budget = e.target.value; renderHalls(); });
  $("#fCapacity").addEventListener("change", e => { state.capacity = e.target.value; renderHalls(); });
  $("#fFacility").addEventListener("change", e => { state.facility = e.target.value; renderHalls(); });
  $("#fSort").addEventListener("change", e => { state.sort = e.target.value; renderHalls(); });

  $("#resetBtn").addEventListener("click", () => {
    state.search = state.budget = state.capacity = state.facility = "";
    state.sort = "rating";
    $("#fSearch").value = ""; $("#fBudget").value = ""; $("#fCapacity").value = "";
    $("#fFacility").value = ""; $("#fSort").value = "rating";
    renderHalls();
    toast("Filters cleared");
  });

  $("#heroSearchBtn").addEventListener("click", () => {
    const area = $("#qArea").value.trim();
    const budget = $("#qBudget").value;
    const guests = $("#qGuests").value;
    state.search = area; state.budget = budget; state.capacity = guests;
    $("#fSearch").value = area; $("#fBudget").value = budget; $("#fCapacity").value = guests;
    renderHalls();
    document.getElementById("halls").scrollIntoView({ behavior: "smooth" });
  });

  $("#hallGrid").addEventListener("click", async e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      const id = +fav.dataset.fav;
      if (state.favorites.has(id)) state.favorites.delete(id);
      else state.favorites.add(id);
      renderHalls();

      /* Sync favorites to user account if logged in */
      const u = getLoggedUser();
      if (u) {
        const favArr = [...state.favorites];
        try {
          await fetch(`/api/users/${encodeURIComponent(u.phone)}/favorites`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ favorites: favArr })
          });
          u.favorites = favArr;
          localStorage.setItem("mv_user", JSON.stringify(u));
        } catch (err) {
          console.error("Favorites sync error:", err);
        }
      }
      return;
    }
    const view = e.target.closest("[data-view]");
    if (view) { openHallModal(+view.dataset.view); return; }

    const cmp = e.target.closest("[data-compare]");
    if (cmp) {
      const id = +cmp.dataset.compare;
      const idx = state.compare.indexOf(id);
      if (idx >= 0) {
        state.compare.splice(idx, 1);
      } else {
        if (state.compare.length >= 3) {
          toast("You can compare up to 3 halls at a time.");
          return;
        }
        state.compare.push(id);
      }
      renderHalls();
      renderCompareBar();
    }
  });

  $("#compareNowBtn").addEventListener("click", openCompareModal);
  $("#compareClearBtn").addEventListener("click", () => {
    state.compare = [];
    renderHalls();
    renderCompareBar();
  });

  $("#modalBackdrop").addEventListener("click", e => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.addEventListener("click", e => {
    if (e.target.id === "closeModal") closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  $("#menuBtn").addEventListener("click", () => {
    $("#navLinks").classList.toggle("open");
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    $("#navLinks").classList.remove("open");
  }));
}

/*INITIALIZE*/
renderFAQ();
bindEvents();
renderCompareBar();
loadHalls();   // ← fetches from /api/halls