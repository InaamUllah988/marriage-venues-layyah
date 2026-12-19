require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
const Hall = require("./models/Hall");
const Booking = require("./models/Booking");
const User = require("./models/User"); // ← ADDED THIS

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ✅ FIXED: frontend is inside ./frontend
app.use(express.static(path.join(__dirname, "frontend")));

const INITIAL_HALLS = [
  {
    _id: 1,
    name: "Royal Garden Marquee",
    area: "Layyah",
    type: "Banquet hall",
    rating: 4.3,
    reviews: 314,
    quote: "Vast and clean areas, good management",
    pricePerHead: 1300,
    rent: 90000,
    capacity: 750,
    verified: true,
    premium: true,
    localImage: "images/royal-garden.jpg",
    description: "Royal Garden Marquee is a spacious banquet hall in Layyah known for its vast, clean areas and dependable management. Suitable for weddings, valima, and large family functions.",
    facilities: ["AC", "Parking", "Generator", "Bridal Room", "Stage", "Lawn"],
    packages: [
      { name: "Standard", price: 1300, items: "3 main courses, rice, salad, dessert, soft drinks" },
      { name: "Premium", price: 1800, items: "5 main courses, biryani, BBQ platter, dessert bar, fresh juices" },
      { name: "Luxury", price: 2400, items: "7 main courses, live BBQ, seafood, 3 desserts, mocktail bar" }
    ],
    bookedDates: [3, 4, 5, 12, 13, 20, 21]
  },
  {
    _id: 2,
    name: "Diyar-E-Mehar Marquee, Layyah",
    area: "Bypass Road, Layyah",
    type: "Wedding venue",
    rating: 4.2,
    reviews: 367,
    quote: "Good investment, good food and good service in Layyah",
    pricePerHead: 1400,
    rent: 110000,
    capacity: 850,
    verified: true,
    premium: true,
    localImage: "images/diyar-e-mehar.jpg",
    description: "Diyar-E-Mehar Marquee on Bypass Road has 7+ years of experience serving Layyah. Popular for its food quality, service, and spacious parking.",
    facilities: ["AC", "Parking", "Generator", "Bridal Room", "Stage", "Wi-Fi"],
    packages: [
      { name: "Standard", price: 1400, items: "3 main courses, rice, salad, dessert, drinks" },
      { name: "Premium", price: 1950, items: "5 main courses, BBQ, dessert bar, juices" },
      { name: "Luxury", price: 2700, items: "7 main courses, live BBQ, seafood, desserts" }
    ],
    bookedDates: [1, 2, 8, 9, 10, 15, 16, 22, 23]
  },
  {
    _id: 3,
    name: "HD Events & Stage Decoration",
    area: "Pull Angra Road, Layyah",
    type: "Event planner & decoration",
    rating: 4.9,
    reviews: 174,
    quote: "They do the best decor in Layyah. They did such amazing decor for my nikkah.",
    pricePerHead: 1100,
    rent: 60000,
    capacity: 450,
    verified: true,
    premium: true,
    localImage: "images/hd-events.jpg",
    description: "HD Events & Stage Decoration is Layyah's top-rated decoration specialist with 10+ years of experience. Known especially for nikkah and mehndi stage setups.",
    facilities: ["AC", "Parking", "Generator", "Stage", "Bridal Room"],
    packages: [
      { name: "Basic Decor", price: 1100, items: "Stage setup, basic lighting, floral backdrop, 2 main courses" },
      { name: "Premium Decor", price: 1600, items: "Premium stage, LED lighting, floral arch, 4 main courses, dessert" },
      { name: "Luxury Decor", price: 2200, items: "Full venue decor, imported flowers, cinematic lighting, 6 main courses" }
    ],
    bookedDates: [6, 7, 14, 15, 18, 25]
  },
  {
    _id: 4,
    name: "SALEEM PALACE & MARRIAGE LAWN",
    area: "Layyah",
    type: "Wedding venue",
    rating: 4.3,
    reviews: 19,
    quote: "Spacious marriage lawn with a grand entrance and open grounds.",
    pricePerHead: 900,
    rent: 55000,
    capacity: 600,
    verified: true,
    premium: false,
    localImage: "images/saleem-palace.jpg",
    description: "Saleem Palace & Marriage Lawn offers an open lawn and indoor hall setup, ideal for barat and valima with a budget-friendly menu.",
    facilities: ["Parking", "Generator", "Stage", "Lawn", "AC"],
    packages: [
      { name: "Basic", price: 900, items: "2 main courses, rice, salad, dessert" },
      { name: "Standard", price: 1250, items: "3 main courses, biryani, salad, dessert, drinks" },
      { name: "Premium", price: 1650, items: "4 main courses, BBQ, dessert, drinks" }
    ],
    bookedDates: [4, 5, 13, 14, 20, 28]
  },
  {
    _id: 5,
    name: "Events",
    area: "Chobara Road, Layyah",
    type: "Event venue",
    rating: 4.2,
    reviews: 391,
    quote: "Location, set-up, service all is good 👍 highly recommended 👌",
    pricePerHead: 1200,
    rent: 75000,
    capacity: 550,
    verified: true,
    premium: false,
    localImage: "images/events-layyah.jpg",
    description: "Events on Chobara Road is a popular event venue in Layyah with strong reviews for location, setup, and service — great for medium-sized weddings.",
    facilities: ["AC", "Parking", "Generator", "Stage", "Bridal Room"],
    packages: [
      { name: "Standard", price: 1200, items: "3 main courses, rice, salad, dessert, drinks" },
      { name: "Premium", price: 1700, items: "4 main courses, BBQ, dessert, drinks" },
      { name: "Luxury", price: 2250, items: "6 main courses, live BBQ, desserts, mocktails" }
    ],
    bookedDates: [2, 3, 11, 12, 19, 26, 27]
  },
  {
    _id: 6,
    name: "Al Medina Hotel Layyah",
    area: "Layyah",
    type: "Wedding venue",
    rating: 4.0,
    reviews: 60,
    quote: "Classic red and green stage decor with a hotel venue setup.",
    pricePerHead: 850,
    rent: 45000,
    capacity: 350,
    verified: true,
    premium: false,
    localImage: "images/al-medina.jpg",
    description: "Al Medina Hotel Layyah is a well-established hotel venue with 5+ years in business, offering an affordable indoor setup for intimate nikah and mehndi functions.",
    facilities: ["AC", "Parking", "Generator", "Stage", "Bridal Room"],
    packages: [
      { name: "Basic", price: 850, items: "2 main courses, rice, salad, dessert" },
      { name: "Standard", price: 1150, items: "3 main courses, biryani, salad, dessert, drinks" },
      { name: "Premium", price: 1500, items: "4 main courses, BBQ, dessert, drinks" }
    ],
    bookedDates: [2, 3, 11, 12, 19, 26, 27]
  }
];

async function seedIfEmpty() {
  const count = await Hall.countDocuments();
  if (count < INITIAL_HALLS.length) {
    await Hall.deleteMany({});
    await Hall.insertMany(INITIAL_HALLS);
    console.log(`✅ Auto-seeded ${INITIAL_HALLS.length} Layyah halls into MongoDB`);
  } else {
    console.log(`ℹ️ Halls already in DB (${count})`);
  }
}

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB Atlas");
    await seedIfEmpty();
  })
  .catch((err) => console.log("Connection error:", err.message));

app.get("/api/halls", async (req, res) => {
  try {
    const halls = await Hall.find().sort({ _id: 1 }).lean();
    res.json(halls.map(h => ({
      id: h._id, name: h.name, area: h.area, type: h.type,
      rating: h.rating, reviews: h.reviews, quote: h.quote,
      pricePerHead: h.pricePerHead, rent: h.rent, capacity: h.capacity,
      verified: h.verified, premium: h.premium, localImage: h.localImage,
      description: h.description, facilities: h.facilities || [],
      packages: h.packages || [], bookedDates: h.bookedDates || []
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch halls" });
  }
});

app.post("/api/bookings", async (req, res) => {
  try {
    const { hallId, name, phone, eventDate, guests, notes } = req.body || {};
    if (!hallId || !name || !phone || !eventDate || !guests)
      return res.status(400).json({ error: "Missing required fields" });

    const hall = await Hall.findById(+hallId);
    if (!hall) return res.status(404).json({ error: "Hall not found" });
    if (guests > hall.capacity)
      return res.status(400).json({ error: `Guest count exceeds hall capacity (${hall.capacity})` });

    const dayOfMonth = new Date(eventDate).getDate();
    if ((hall.bookedDates || []).includes(dayOfMonth))
      return res.status(409).json({ error: "That date is already booked for this hall" });

    const booking = await Booking.create({
      hallId: +hallId, hallName: hall.name,
      name: name.trim(), phone: phone.trim(), eventDate, guests,
      notes: (notes || "").trim()
    });

    await Hall.updateOne({ _id: hall._id }, { $addToSet: { bookedDates: dayOfMonth } });

    res.status(201).json({ id: booking._id, status: booking.status, message: "Booking request received." });
  } catch (err) {
    res.status(500).json({ error: "Failed to create booking" });
  }
});

/* ================= ADMIN AUTH ================= */
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

app.post("/api/admin/login", (req, res) => {
  const { password } = req.body || {};
  if (password === ADMIN_PASSWORD) {
    return res.json({ ok: true, token: ADMIN_PASSWORD });
  }
  return res.status(401).json({ error: "Invalid password" });
});

function requireAdmin(req, res, next) {
  const pass = req.headers["x-admin-pass"];
  if (pass === ADMIN_PASSWORD) return next();
  return res.status(401).json({ error: "Unauthorized" });
}

/* ================= ADMIN: BOOKINGS ================= */
app.get("/api/admin/bookings", requireAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

app.patch("/api/admin/bookings/:id", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Booking not found" });

    if (status === "cancelled") {
      const dayOfMonth = new Date(updated.eventDate).getDate();
      await Hall.updateOne(
        { _id: updated.hallId },
        { $pull: { bookedDates: dayOfMonth } }
      );
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update booking" });
  }
});

/* ================= ADMIN: HALLS ================= */
app.get("/api/admin/halls", requireAdmin, async (req, res) => {
  try {
    const halls = await Hall.find().sort({ _id: 1 }).lean();
    res.json(halls);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch halls" });
  }
});

app.patch("/api/admin/halls/:id", requireAdmin, async (req, res) => {
  try {
    const allowed = [
      "name", "area", "type", "rating", "reviews", "quote",
      "pricePerHead", "rent", "capacity", "verified", "premium",
      "localImage", "description", "facilities", "packages"
    ];
    const update = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) update[key] = req.body[key];
    }
    const updated = await Hall.findByIdAndUpdate(+req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ error: "Hall not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update hall" });
  }
});

/* ================= USER AUTH & PANEL ================= */
app.post("/api/users/register", async (req, res) => {
  try {
    const { name, phone, password } = req.body || {};
    if (!name || !phone || !password) {
      return res.status(400).json({ error: "Name, phone and password are required" });
    }

    const existing = await User.findOne({ phone: phone.trim() });
    if (existing) {
      return res.status(409).json({ error: "This phone number is already registered. Please login." });
    }

    const user = await User.create({
      name: name.trim(),
      phone: phone.trim(),
      password: password.trim()
    });

    res.status(201).json({
      id: user._id,
      name: user.name,
      phone: user.phone,
      favorites: user.favorites
    });
  } catch (err) {
    console.log("Register error:", err.message);
    res.status(500).json({ error: "Failed to register user" });
  }
});

app.post("/api/users/login", async (req, res) => {
  try {
    const { phone, password } = req.body || {};
    if (!phone || !password) {
      return res.status(400).json({ error: "Phone and password are required" });
    }

    const user = await User.findOne({ phone: phone.trim(), password: password.trim() });
    if (!user) {
      return res.status(401).json({ error: "Invalid phone or password" });
    }

    res.json({
      id: user._id,
      name: user.name,
      phone: user.phone,
      favorites: user.favorites
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

app.get("/api/users/:phone/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find({ phone: req.params.phone })
      .sort({ createdAt: -1 })
      .lean();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user bookings" });
  }
});

app.patch("/api/users/:phone/favorites", async (req, res) => {
  try {
    const { favorites } = req.body || {};
    if (!Array.isArray(favorites)) {
      return res.status(400).json({ error: "favorites must be an array of hall IDs" });
    }
    const user = await User.findOneAndUpdate(
      { phone: req.params.phone },
      { favorites },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to update favorites" });
  }
});

app.listen(PORT,"0.0.0.0" () => console.log(`Server running at http://0.0.0.0:${PORT}`));