
const mysql = require("mysql2/promise");
require('dotenv').config();
const express = require('express');
const app = express();
const router = express.Router();
PORT = 1418;
app.use(express.json());

const multer = require("multer");
const path = require("path");
const fs = require("fs");

app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ extended: true, limit: '30mb' }));


app.use(express.static('public'));


const db = mysql.createPool({
  
})


app.get("/api/my-books", async (req, res) => {
  const userId = req.query.userId;

  const sql = `SELECT * FROM mybooks WHERE user_id = ?`;

  try {
    const [rows] = await db.query(sql, [userId]);

    const formattedRows = rows.map(row => ({
      ...row,
      published_year: row.published_year
        ? row.published_year.toString()
        : ""
    }));

    res.json({ data: formattedRows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch books" });
  }
});


app.post("/add-my-book-form", async (req, res) => {
  console.log("Received request for add-my-book-form");

  const sql = `insert into mybooks (title, author, published_year, genre, user_id) values (?,?,?,?,?)`;

  try {

    const { title, author, published_year, genre, user_id } = req.body;
    const [result] = await db.query(sql, [title, author, published_year, genre, user_id]);

    console.log("Insert result:", result);

    
    res.json({
      success: true,
      message: "Book added successfully",
      data: {
        id: result.insertId,
        title,
        author,
        published_year,
        genre, 
        user_id
      }
    });


  } catch (err) {
    console.error("Error adding book", err);
    res.status(500).json({
      error: "Failed to add book",
      details: err.message
    });
  }
});



app.put("/api/my-books", async (req, res) => {
  console.log("Received request /api/my-books");

  const sql = `update mybooks
  set title = ?, author = ?, published_year = ?, genre = ?
  where id = ?`;

  try {

    const { id, title, author, published_year, genre } = req.body;
  
    
    if (!id) {
      return res.status(400).json({ error: "Missing id for update" });
    }

 
    const [result] = await db.query(sql, [title, author, published_year, genre, id]);

    
    res.json({
      success: true,
      message: "Book updated successfully",
      data: {
        id,
        title,
        author,
        published_year,
        genre
      }
    });
    
    console.log("Update result:", result);

  } catch (err) {
    console.error("Error updating book", err);
    res.status(500).json({
      error: "Failed to update book",
      details: err.message
    });
  }
});


app.delete("/api/my-books/:id", async (req, res) => {
  console.log("Received request /api/my-books/:id");

  const sql = `DELETE FROM mybooks WHERE id = ?`;

  try {

    const id = req.params.id;
   
    if (!id) {
      return res.status(400).json({ error: "Missing id for delete" });
    }

    const [result] = await db.query(sql, [id]);


    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({
      success: true,
      message: "Book deleted successfully",
      deletedId: id
    });

    console.log("Delete result:", result);
  } catch (err) {
    console.error("Error deleting book", err);
    res.status(500).json({
      error: "Failed to delete book",
      details: err.message,
    });
  }
});



app.get("/api/wish-books", async (req, res) => {
  const userId = req.query.userId;
  console.log("Received request for /api/wish-books");
  
  const sql = `SELECT * FROM wishlist WHERE user_id = ?`;

  try {
    const [rows] = await db.query(sql, [userId]);

    console.log("Raw rows from DB:", rows);

    res.json({ data: rows });
  } catch (err) {
    console.error("Error fetching wishlist:", err);
    res.status(500).json({
      error: "Failed to fetch books",
      details: err.message
    });
  }
});


app.post("/add-wish-book-form", async (req, res) => {
  console.log("Received request for /add-wish-book-form");

  const sql = `insert into wishlist (title, author, user_id) values (?,?,?)`;

  try {

    const { title, author, user_id} = req.body;
    const [result] = await db.query(sql, [title, author, user_id]);

    console.log("Insert result:", result);

    
    res.json({
      success: true,
      message: "Book added successfully",
      data: {
        id: result.insertId,
        title,
        author,
        user_id
      }
    });


  } catch (err) {
    console.error("Error adding book", err);
    res.status(500).json({
      error: "Failed to add book",
      details: err.message
    });
  }
});



app.put("/api/wish-books", async (req, res) => {
  console.log("Received request /api/wish-books/:id");

  const sql = `update wishlist
  set title = ?, author = ?
  where id = ?`;

  try {

    const { id, title, author} = req.body;
   
    if (!id) {
      return res.status(400).json({ error: "Missing id for update" });
    }
 
    const [result] = await db.query(sql, [title, author, id]);

    
    res.json({
      success: true,
      message: "Book updated successfully",
      data: {
        id,
        title,
        author
      }
    });
    
    console.log("Update result:", result);

  } catch (err) {
    console.error("Error updating book", err);
    res.status(500).json({
      error: "Failed to update book",
      details: err.message
    });
  }
});


app.delete("/api/wish-books/:id", async (req, res) => {
  console.log("Received request /api/wish-books:id");

  const sql = `DELETE FROM wishlist WHERE id = ?`;

  try {

    const id = req.params.id;
   
    
    if (!id) {
      return res.status(400).json({ error: "Missing id for delete" });
    }

 
    const [result] = await db.query(sql, [id]);

  
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({
      success: true,
      message: "Book deleted successfully",
      deletedId: id
    });

    console.log("Delete result:", result);
  } catch (err) {
    console.error("Error deleting book", err);
    res.status(500).json({
      error: "Failed to delete book",
      details: err.message,
    });
  }
});


router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  console.log("Received login data:", req.body);   

  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({
  message: 'Login unsuccessful'
});
    }

    const user = rows[0];

     const passwordMatch = password === user.password;

    if (!passwordMatch) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }

 
res.json({ message: 'Login successful', userId: user.id });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


app.get("/api/locations", async (req, res) => {
  console.log("Received request for /api/locations");

 const sql = `
  SELECT 
    l.id AS location_id,
    l.store_name,
    l.store_address,
    l.website_url,
    w.id AS wishlist_id,
    w.title AS wishlist_title,   -- <-- ALIAS ADDED
    wl.price
  FROM locations l
  LEFT JOIN wishlist_locations wl ON l.id = wl.location_id
  LEFT JOIN wishlist w ON wl.wishlist_id = w.id
  ORDER BY l.id;
`;

  try {
    const [rows] = await db.query(sql);

    console.log("Raw rows from DB:", rows);

    res.json({ data: rows });
  } catch (err) {
    console.error("Error fetching locations:", err);
    res.status(500).json({
      error: "Failed to fetch locations",
      details: err.message
    });
  }
});


app.post("/add-my-location", async (req, res) => {
  console.log("Received request for /add-my-location");

  const sql = `insert into locations (store_name, store_address, website_url) values (?,?, ?)`;

  try {

    const { store_name, store_address, website_url} = req.body;
    const [result] = await db.query(sql, [store_name, store_address, website_url]);

    console.log("Insert result:", result);

    
    res.json({
      success: true,
      message: "Location added successfully",
      data: {
        id: result.insertId,
        store_name,
        store_address,
        website_url
      }
    });


  } catch (err) {
    console.error("Error adding location", err);
    res.status(500).json({
      error: "Failed to add location",
      details: err.message
    });
  }
});



app.put("/api/locations", async (req, res) => {
  console.log("Received request /api/locations");

  const sql = `update locations
  set store_name = ?, store_address = ?, website_url = ?
  where id = ?`;

  try {

      const {id, store_name, store_address, website_url} = req.body;
   
    if (!id) {
      return res.status(400).json({ error: "Missing id for update" });
    }
 
  
    const [result] = await db.query(sql, [store_name, store_address, website_url, id]);

    
    res.json({
      success: true,
      message: "Location updated successfully",
      data: {
        id,
        store_name,
        store_address,
        website_url
      }
    });
    
    console.log("Update result:", result);

  } catch (err) {
    console.error("Error updating location", err);
    res.status(500).json({
      error: "Failed to update location",
      details: err.message
    });
  }
});


// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Make uploads folder if it doesn't exist
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// -------------------------
// Multer setup for safe image uploads
// -------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const filename = `profile_${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPEG, PNG, GIF images are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

// -------------------------
// SAVE profile (with image)
// -------------------------
app.put("/api/users/:id", upload.single("profilePicture"), async (req, res) => {
  const userId = Number(req.params.id);
  const {
    first_name,
    last_name,
    aboutMe,
    interests,
    favoriteBooks,
    favoriteGenre,
    favoriteMusic,
    miscellaneous,
  } = req.body;

  let profilePicturePath = null;
  if (req.file) profilePicturePath = `/uploads/${req.file.filename}`;

  try {
    // Update users table
    await db.query("UPDATE users SET first_name = ?, last_name = ? WHERE id = ?", [
      first_name,
      last_name,
      userId,
    ]);

    // Insert or update profile
    await db.query(
      `INSERT INTO user_profiles
        (user_id, profile_picture, about_me, interests, favorite_books, favorite_genre, favorite_music, miscellaneous)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        profile_picture = VALUES(profile_picture),
        about_me = VALUES(about_me),
        interests = VALUES(interests),
        favorite_books = VALUES(favorite_books),
        favorite_genre = VALUES(favorite_genre),
        favorite_music = VALUES(favorite_music),
        miscellaneous = VALUES(miscellaneous)`,
      [
        userId,
        profilePicturePath,
        aboutMe || null,
        interests || null,
        favoriteBooks || null,
        favoriteGenre || null,
        favoriteMusic || null,
        miscellaneous || null,
      ]
    );

    res.json({ success: true, profilePicture: profilePicturePath });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// -------------------------
// GET full profile by ID
// -------------------------
app.get("/api/users/:id", async (req, res) => {
  const userId = Number(req.params.id);

  try {
    const [rows] = await db.query(
      `SELECT u.id, u.username, u.first_name, u.last_name,
              up.profile_picture AS profilePicture,
              up.about_me AS aboutMe,
              up.interests,
              up.favorite_books AS favoriteBooks,
              up.favorite_genre AS favoriteGenre,
              up.favorite_music AS favoriteMusic,
              up.miscellaneous
       FROM users u
       LEFT JOIN user_profiles up ON u.id = up.user_id
       WHERE u.id = ?`,
      [userId]
    );

    if (rows.length === 0) return res.status(404).json({ message: "User not found" });

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------------
// GET user ID by username
// -------------------------
app.get("/api/users/username/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const [rows] = await db.query("SELECT id FROM users WHERE username = ?", [username]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });

    res.json({ userId: rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


app.use('/api', router);


app.listen(PORT, function(){
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.')
});
