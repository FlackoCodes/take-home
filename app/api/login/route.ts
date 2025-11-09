/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    const response = await axios.post(
      "https://api.clacredentials.com/api/v1/login",
      { email, password },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        timeout: 10000,
      }
    );

    if (response.status >= 400) {
      return NextResponse.json(
        {
          message: response.data?.message || "Authentication failed",
          details: response.data,
        },
        { status: response.status }
      );
    }

    const responseData = response.data;

    const normalized = {
      token: responseData.data?.access_token || null,
      user: responseData.data || null,
    };

    if (!normalized.token || !normalized.user) {
      return NextResponse.json(
        {
          message: "Invalid response: missing token or user data",
          details: responseData,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(normalized, { status: 200 });
  } catch (error: any) {
    console.error("Login route error:", error.message);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
