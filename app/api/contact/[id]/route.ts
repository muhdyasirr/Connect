import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongoose"
import ContactModel from "../../../../lib/ContactModel"

import { promises } from "dns";

export async function GET(
  req: NextRequest,
  { params }: { params:Promise <{ id: string }> }
) {
  try {
    await connectDB();

    console.log("PARAMS:", params); 

    const  {id}  = await params;
    
  
    

    const user = await ContactModel.findById(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "User fetched successfully", user },
      { status: 200 }
    );

  } catch (error: any) {
    console.log("Error:", error.message);
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}


export async function DELETE(
  req: NextRequest,
  { params }: { params:Promise <{ id: string }> }
) {
  try {
    await connectDB();

    const { id } =  await params;

    
    const user = await ContactModel.findById(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }


    await ContactModel.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("DELETE ERROR:", error);
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}


export async function PATCH(
  req: NextRequest,
  { params }: { params:Promise< { id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;
    const updates = await req.json(); 

  
    const existingUser = await ContactModel.findById(id);

    if (!existingUser) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    const updatedUser = await ContactModel.findByIdAndUpdate(
      id,
      updates,
      { new: true } 
    );

    return NextResponse.json(
      {
        message: "User updated successfully",
        updatedUser,
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("UPDATE ERROR:", error);
    return NextResponse.json(
      {
        message: "Server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
