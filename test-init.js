const r1 = new Response("hello", { status: 201, headers: { "X-Test": "123", "Content-Type": "text/javascript" } });
const r2 = new Response("world", r1);
console.log("r2 status:", r2.status);
console.log("r2 headers:", Array.from(r2.headers.entries()));
