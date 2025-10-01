import { connectToDB } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { verify } from "crypto";
import { sendEmail } from "@/helpers/mailer";
import bcryptjs from "bcryptjs";
import { PassThrough } from "stream";
connectToDB();
export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { token } = reqBody;
    console.log(token);
    const user = await User.findOne(
      {
        verifyToken: token,
        verifyTokenExpiry: { $gt: Date.now() }
      }
    )
    if (!user) {
      return NextResponse.json({ error: "Invalid Token" }, { status: 400 });
    }
    console.log(user);
    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    const savedUser = await user.save();
    return NextResponse.json({
      message: "Email verified successfully",
      success: true
    })
  }
  catch (err: any) {
    NextResponse.json({
      error: err.message
    }, { status: 500 })
  }
}