"use server";

import { supabaseAdmin } from "@/lib/supabase-server";
import { signIn, signOut } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function registerUser(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "Semua field harus diisi." };
  }

  if (password.length < 6) {
    return { error: "Password minimal 6 karakter." };
  }

  // Cek apakah email sudah terdaftar
  const { data: existingUser } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("email", email)
    .single();

  if (existingUser) {
    return { error: "Email sudah terdaftar. Silakan login." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const { error } = await supabaseAdmin.from("users").insert({
    name,
    email,
    password: hashedPassword,
    role: "USER",
  });

  if (error) {
    console.error("Register error:", error);
    return { error: "Gagal membuat akun. Coba lagi." };
  }

  redirect("/login?registered=true");
}

export async function loginUser(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
    });
  } catch (error: any) {
    // signIn melempar error saat gagal atau saat redirect
    if (error?.type === "CredentialsSignin") {
      return { error: "Email atau password salah." };
    }
    // Jika ini adalah redirect, lempar kembali agar Next.js bisa menanganinya
    throw error;
  }
}

export async function logoutUser() {
  await signOut({ redirectTo: "/" });
}
