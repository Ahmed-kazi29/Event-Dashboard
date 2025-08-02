import { SignJWT, jwtVerify } from "jose";
import { JWTPayload } from "@/types/auth.types";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in environment variables");
}

// Convert string secret to Uint8Array for jose
const secret = new TextEncoder().encode(JWT_SECRET);

export const generateToken = async (
  payload: Omit<JWTPayload, "iat" | "exp">
): Promise<string> => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secret);
};

export const verifyToken = async (
  token: string
): Promise<JWTPayload | null> => {
  try {
    const { payload } = await jwtVerify(token, secret);

    // Validate that the payload has the required fields
    if (
      typeof payload === "object" &&
      payload !== null &&
      "email" in payload &&
      "name" in payload &&
      typeof payload.email === "string" &&
      typeof payload.name === "string"
    ) {
      return {
        email: payload.email,
        name: payload.name,
        iat: payload.iat,
        exp: payload.exp,
      } as JWTPayload;
    }

    return null;
  } catch (error) {
    console.error("JWT verification failed:", error);
    return null;
  }
};
