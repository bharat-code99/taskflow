import { http, HttpResponse } from "msw";
import { db, save } from "../db";
import { getUser, latency, publicUser } from "./helpers";

function createSession(user) {
  const token = crypto.randomUUID();
  db.sessions[token] = user.id;
  save();
  return token;
}

export const authHandlers = [
  http.post("/api/auth/register", async ({ request }) => {
    await latency();
    const { name, email, password } = await request.json();

    const taken = db.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (taken) {
      return HttpResponse.json({ message: "Email is already in use" }, { status: 409 });
    }

    const user = { id: crypto.randomUUID(), name, email, password };
    db.users.push(user);
    const token = createSession(user);

    return HttpResponse.json({ user: publicUser(user), token }, { status: 201 });
  }),

  http.post("/api/auth/login", async ({ request }) => {
    await latency();
    const { email, password } = await request.json();

    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) {
      return HttpResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const token = createSession(user);
    return HttpResponse.json({ user: publicUser(user), token });
  }),

  http.get("/api/auth/me", async ({ request }) => {
    await latency();
    const user = getUser(request);
    if (!user) {
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    return HttpResponse.json(publicUser(user));
  }),
];