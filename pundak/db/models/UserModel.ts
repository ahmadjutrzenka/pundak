import { User } from "@/types";
import { database } from "../config/mongodb";
import { z } from "zod";
import { hashSync } from "bcryptjs";

const UserSchema = z.object({
  name: z.string(),
  username: z.string().min(1, "Username is required"),
  email: z.email("Invalid email address"),
  password: z.string().min(5, "Password must be at least 5 characters long"),
});

interface NewUser {
  name: string;
  username: string;
  email: string;
  password: string;
}

class UserModel {
  static collection() {
    return database.collection<User>("users");
  }

  static async create(user: NewUser) {
    const newUser = UserSchema.parse(user);

    const existtingEmail = await this.collection().findOne({
      email: newUser.email,
    });
    if (existtingEmail) {
      throw { message: "Email already exists", status: 400 };
    }

    const existingUsername = await this.collection().findOne({
      username: newUser.username,
    });
    if (existingUsername) {
      throw { message: "Username already exists", status: 400 };
    }

    newUser.password = hashSync(newUser.password, 10);
    await this.collection().insertOne(newUser);
    return newUser;
  }

  static async getByEmail(email: string) {
    return await this.collection().findOne({ email });
  }
}

export default UserModel;
