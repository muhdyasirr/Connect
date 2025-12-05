import { model, models, Schema } from "mongoose";

interface Contact {
  name: string;
  age: number;
  phone: number;
  email: string;
  address: string;
  gender: string; 
}

const ContactSchema = new Schema<Contact>({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
    unique:true,
  },
  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
});


const ContactModel = models.Contact || model<Contact>("Contact", ContactSchema);

export default ContactModel;
