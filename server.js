const http = require("http");
const fs = require("fs");
const path = require("path");

const projectRoot = __dirname;
const port = Number(process.env.PORT) || 8765;
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(request.url, `http://${request.headers.host}`).pathname,
    );
  } catch (error) {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  const filePath = path.resolve(projectRoot, `.${pathname}`);
  const relativePath = path.relative(projectRoot, filePath);

  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  const resolvedPath =
    filePath === projectRoot ? path.join(projectRoot, "index.html") : filePath;

  fs.readFile(resolvedPath, (error, contents) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not found" : "Could not read file");
      return;
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type":
        contentTypes[path.extname(resolvedPath).toLowerCase()] ||
        "application/octet-stream",
    });
    response.end(request.method === "HEAD" ? undefined : contents);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`ReFurnish is running at http://127.0.0.1:${port}`);
});

server.on("error", (error) => {
  console.error("Could not start the ReFurnish server.", error);
  process.exitCode = 1;
});
