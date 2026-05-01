'use client';

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { loginUser } from "@/app/actions/auth";
import { Suspense } from "react";

function LoginForm() {
  const [state, action, pending] = useActionState(loginUser, undefined);
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered");

  return (
    <>
      <h3 className="text-2xl font-serif text-primary text-center mb-6">Welcome Back</h3>
      {registered && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
          Akun berhasil dibuat! Silakan login.
        </div>
      )}
      {state?.error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          {state.error}
        </div>
      )}
      <form action={action} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary/70">Email address</label>
          <div className="mt-1">
            <input name="email" type="email" required className="appearance-none block w-full px-3 py-2 border border-border rounded-md shadow-sm placeholder-primary/40 focus:outline-none focus:ring-gold focus:border-gold sm:text-sm transition-colors" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary/70">Password</label>
          <div className="mt-1">
            <input name="password" type="password" required className="appearance-none block w-full px-3 py-2 border border-border rounded-md shadow-sm placeholder-primary/40 focus:outline-none focus:ring-gold focus:border-gold sm:text-sm transition-colors" />
          </div>
        </div>
        <button disabled={pending} type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>
      <div className="mt-6 text-center text-sm">
        <span className="text-primary/60">Don't have an account? </span>
        <Link href="/register" className="font-medium text-gold hover:text-primary transition-colors">
          Sign up
        </Link>
      </div>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

