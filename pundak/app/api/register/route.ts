import UserModel from "@/db/models/UserModel";
import errorHandler from "@/helpers/errorHandler";
import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(1, "Nama tidak boleh kosong"),
  username: z.string().min(1, "Username tidak boleh kosong"),
  email: z.email("Format email tidak valid"),
  password: z.string().min(5, "Password minimal 5 karakter"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    UserSchema.parse(body);

    const newUser = await UserModel.create(body);

    const { password, ...userWithoutPassword } = newUser;

    return Response.json(userWithoutPassword, { status: 201 });
  } catch (error) {
    return errorHandler(error);
  }
}
