// This runs only the FIRST TIME MongoDB starts
db = db.getSiblingDB("admin");

// Create an admin user
db.createUser({
  user: "render_user",
  pwd: "render_pass",
  roles: [{ role: "root", db: "admin" }]
});

// Create your app database and user
db = db.getSiblingDB("itineraryDB");
db.createUser({
  user: "app_user",
  pwd: "app_pass",
  roles: [{ role: "readWrite", db: "myAppDB" }]
});
