import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongoose"
import ContactModel from "../../../../lib/ContactModel"



export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const users = await ContactModel.find(); 

    return NextResponse.json(
      {
        message: "Users fetched successfully",
        users,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET ALL ERROR:", error.message);
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
