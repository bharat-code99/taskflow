import { delay } from "msw";
import { db } from "../db";

// Simulates network latency (300-800ms) so loading states are visible
export const latency = () => delay(300 + Math.random() * 500);

// Reads "Authorization: Bearer <token>" and returns the matching user (or null)
export function getUser(request) {
  const token = (request.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const userId = db.sessions[token];
  return db.users.find((u) => u.id === userId) ?? null;
}

export const publicUser = ({ password, ...rest }) => rest; // never send passwords