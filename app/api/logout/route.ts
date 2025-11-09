/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function DELETE(req: NextRequest) {
  const token = req.headers.get("authorization");

  if (!token) {
    return NextResponse.json({ error: "No token provided" }, { status: 400 });
  }

  try {
    const response = await axios.delete(
      "https://api.clacredentials.com/api/v1/logout",
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        timeout: 10000,
      }
    );

    return NextResponse.json(response.data, { status: response.status });
  } catch (error: any) {
    console.error("Logout route error:", error.message);
    return NextResponse.json(
      {
        error: error.response?.data?.message || "Server error",
        details: error.message,
      },
      { status: error.response?.status || 500 }
    );
  }
}
