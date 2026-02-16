const express = require('express');
const session = require('express-session');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve static files but disable default index.html to allow custom root route
app.use(express.static(__dirname, { index: false }));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Session Configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'jaguar-secret-key-123456',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true if using https in production
}));

// Authentication Middleware
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

const isAdminApi = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'assets/img/portfolio/uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Routes
const DATA_FILE = 'cars.json';

// Serve Login Page
app.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect('/admin');
  }
  res.sendFile(path.join(__dirname, 'login.html'));
});

// Handle Login Logic
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // Hardcoded credentials (In production use env vars)
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'admin123';

  // Ensure inputs are strings to prevent errors during hashing
  const inputUser = String(username || '');
  const inputPass = String(password || '');

  // Helper function for hashing
  const hash = (str) => crypto.createHash('sha256').update(str).digest();

  // Constant-time comparison
  const userMatch = crypto.timingSafeEqual(hash(inputUser), hash(adminUser));
  const passMatch = crypto.timingSafeEqual(hash(inputPass), hash(adminPass));

  if (userMatch && passMatch) {
    req.session.user = { username: username };
    res.redirect('/admin');
  } else {
    res.redirect('/login?error=Invalid credentials');
  }
});

// Handle Logout
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.redirect('/admin');
    }
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

// Serve the admin page (Protected)
app.get('/admin', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});


// API Routes

// Get all cars (Public)
app.get('/api/cars', (req, res) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // If file doesn't exist, start with empty array
        return res.json([]);
      }
      return res.status(500).send('Error reading cars database');
    }
    try {
      res.json(JSON.parse(data));
    } catch (e) {
      res.status(500).send('Error parsing cars database');
    }
  });
});

// Add a new car (Protected)
app.post('/api/cars', isAdminApi, upload.single('image'), (req, res) => {
  const newCar = {
    id: Date.now(),
    name_en: req.body.name_en,
    name_ar: req.body.name_ar,
    category: req.body.category,
    description_en: req.body.description_en,
    description_ar: req.body.description_ar,
    price: req.body.price,
    features: req.body.features ? req.body.features.split(',') : [],
    image: req.file ? `assets/img/portfolio/uploads/${req.file.filename}` : 'assets/img/portfolio/default.jpg',
    status: req.body.status || 'Available',
    rented_until: req.body.rented_until || null
  };

  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    let cars = [];
    if (!err && data) {
      try {
        cars = JSON.parse(data);
      } catch (e) { console.error("Error parsing existing cars data", e); }
    }
    cars.push(newCar);

    fs.writeFile(DATA_FILE, JSON.stringify(cars, null, 2), (err) => {
      if (err) return res.status(500).send('Error saving new car');
      res.status(201).json(newCar);
    });
  });
});

// Delete a car (Protected)
app.delete('/api/cars/:id', isAdminApi, (req, res) => {
  const carId = parseInt(req.params.id);

  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading cars database');

    let cars = [];
    try {
      cars = JSON.parse(data);
    } catch (e) { return res.status(500).send('Error parsing DB'); }

    const filteredCars = cars.filter(car => car.id !== carId);

    if (cars.length === filteredCars.length) {
      return res.status(404).send('Car not found');
    }

    fs.writeFile(DATA_FILE, JSON.stringify(filteredCars, null, 2), (err) => {
      if (err) return res.status(500).send('Error updating DB');
      res.json({ message: 'Car deleted successfully' });
    });
  });
});

// Update a car (Protected)
app.put('/api/cars/:id', isAdminApi, upload.single('image'), (req, res) => {
  const carId = parseInt(req.params.id);

  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading database');

    let cars = [];
    try { cars = JSON.parse(data); }
    catch (e) { return res.status(500).send('Error parsing DB'); }

    const index = cars.findIndex(c => c.id === carId);
    if (index === -1) return res.status(404).send('Car not found');

    // Update fields
    const car = cars[index];
    car.name_en = req.body.name_en || car.name_en;
    car.name_ar = req.body.name_ar || car.name_ar;
    car.category = req.body.category || car.category;
    car.description_en = req.body.description_en || car.description_en;
    car.description_ar = req.body.description_ar || car.description_ar;
    car.price = req.body.price || car.price;
    car.status = req.body.status || car.status;
    car.rented_until = req.body.rented_until || null; // Allow null to clear date

    if (req.body.features) {
      car.features = req.body.features.split(',');
    }

    // Update image only if a new one is uploaded
    if (req.file) {
      car.image = `assets/img/portfolio/uploads/${req.file.filename}`;
    }

    cars[index] = car;

    fs.writeFile(DATA_FILE, JSON.stringify(cars, null, 2), (err) => {
      if (err) return res.status(500).send('Error saving update');
      res.json(car);
    });
  });
});

// Serve the main page (Dynamic)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index_dynamic.html'));
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin Dashboard: http://localhost:${PORT}/admin`);
});
