import Link from "next/link";

export default function RegisterPage() {
  return (
    <>
      <h3 className="text-2xl font-serif text-primary text-center mb-6">Create Account</h3>
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary/70">Full Name</label>
          <div className="mt-1">
            <input type="text" required className="appearance-none block w-full px-3 py-2 border border-border rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold sm:text-sm transition-colors" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary/70">Email address</label>
          <div className="mt-1">
            <input type="email" required className="appearance-none block w-full px-3 py-2 border border-border rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold sm:text-sm transition-colors" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary/70">Password</label>
          <div className="mt-1">
            <input type="password" required className="appearance-none block w-full px-3 py-2 border border-border rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold sm:text-sm transition-colors" />
          </div>
        </div>
        <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
          Create Account
        </button>
      </form>
      <div className="mt-6 text-center text-sm">
        <span className="text-primary/60">Already have an account? </span>
        <Link href="/login" className="font-medium text-gold hover:text-primary transition-colors">
          Sign in
        </Link>
      </div>
    </>
  );
}
