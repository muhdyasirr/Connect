import mongoose from "mongoose";
import ContactModel from '../../../../lib/ContactModel'
import { connectDB } from "../../../../lib/mongoose";
import { NextRequest, NextResponse } from "next/server";
import Contact from "../../../../components/Contact";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { name, age, phone, address, email, gender } = await req.json();

    const existingUser = await ContactModel.findOne({ phone });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User number already exists! To Change Number Please Make Edit in contact",
          success: false,
        },
        { status: 400 }
      );
    }

    
    const newContact = await ContactModel.create({
      name,
      age,
      phone,
      address,
      email,
      gender,
    });

    return NextResponse.json(
      {
        message: "Contact created successfully",
        success: true,
        contact: newContact,
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Error creating contact:", error);
    return NextResponse.json(
      { message: "Error creating contact", error: error.message },
      { status: 500 }
    );
  }
}
