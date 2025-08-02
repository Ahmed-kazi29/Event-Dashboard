import { NextRequest, NextResponse } from "next/server";
import { generateToken } from "@/lib/jwt";
import { LoginRequest, LoginResponse, UserData } from "@/types/auth.types";

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body: LoginRequest = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required",
        } as LoginResponse,
        { status: 400 }
      );
    }

    // Get credentials from environment variables
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.error("Admin credentials not found in environment variables");
      return NextResponse.json(
        {
          success: false,
          message: "Server configuration error",
        } as LoginResponse,
        { status: 500 }
      );
    }

    // Verify credentials
    if (email !== adminEmail || password !== adminPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        } as LoginResponse,
        { status: 401 }
      );
    }

    // Create user data
    const userData: UserData = {
      name: "admin",
      email: "admin@gmail.com",
    };

    // Generate JWT token
    const token = await generateToken({
      email: userData.email,
      name: userData.name,
    });

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful",
        user: userData,
      } as LoginResponse,
      { status: 200 }
    );

    // Set HTTP-only cookie with JWT token
    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60, // 24 hours in seconds
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      } as LoginResponse,
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    {
      success: false,
      message: "Method not allowed",
    } as LoginResponse,
    { status: 405 }
  );
}
