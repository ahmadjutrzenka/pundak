import errorHandler from "@/helpers/errorHandler";
import { z } from "zod";
import UserModel from "@/db/models/UserModel";
import { compareSync } from "bcryptjs";
import { sign } from "jsonwebtoken";
import { cookies } from "next/headers";

const LoginSchema = z.object({
  email: z.email("invalid email address").min(1),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    LoginSchema.parse(body);

    const { email, password } = body;

    const existingEmail = await UserModel.getByEmail(email);
    if (!existingEmail) {
      throw { message: "Invalid email or password", status: 401 };
    }

    const isPasswordValid = compareSync(password, existingEmail.password);
    if (!isPasswordValid) {
      throw { message: "Invalid email or password", status: 401 };
    }

    const token = sign(
      { userId: existingEmail._id },
      process.env.JWT_SECRET as string,
    );
    const cookieStore = await cookies();
    cookieStore.set("Authorization", `Bearer ${token}`);

    return Response.json({ token });
  } catch (error) {
    return errorHandler(error);
  }
}
