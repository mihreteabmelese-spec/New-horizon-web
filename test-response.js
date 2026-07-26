const r1 = new Response("hello", { headers: { "X-Test": "123", "Content-Type": "text/plain" } });
const r2 = new Response("world", r1);
console.log(Array.from(r2.headers.entries()));
