//part1
1

const fs = require("fs");

const readStream = fs.createReadStream("./big.txt", {
  encoding: "utf8",
  highWaterMark: 64
});

readStream.on("data", (chunk) => {
  console.log("Chunk:", chunk);
});


2


const fs = require("fs");

const readStream = fs.createReadStream("source.txt");
const writeStream = fs.createWriteStream("dest.txt");

readStream.pipe(writeStream);

console.log("File copied successfully");


3

const fs = require("fs");
const zlib = require("zlib");

const readStream = fs.createReadStream("data.txt");
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream("data.txt.gz");

readStream.pipe(gzip).pipe(writeStream);


//part2


const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  // POST /users
  if (req.method === "POST" && req.url === "/users") {
    let body = "";

    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newUser = JSON.parse(body);
      users.push(newUser);
      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User added successfully");
    });
  }

  // GET /users
  else if (req.method === "GET" && req.url === "/users") {
    res.end(JSON.stringify(users));
  }

  // GET /users/id
  else if (req.method === "GET" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const user = users.find(u => u.id === id);
    res.end(JSON.stringify(user || { message: "User not found" }));
  }

  // DELETE /users/id
  else if (req.method === "DELETE" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const filtered = users.filter(u => u.id !== id);
    fs.writeFileSync("users.json", JSON.stringify(filtered));
    res.end("User deleted successfully");
  }

  else {
    res.end("Route not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
