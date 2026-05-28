import { Link } from "react-router-dom";
import { Building2, Droplets, LogIn } from "lucide-react";
import Header from "../../components/Header";

export default function AuthChoice() {
  return (
    <div className="min-h-screen bg-red-50">
      <Header />
      <main className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-20">
        <div className="w-full">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Join Blood Bank Management
            </h1>
            <p className="mt-3 text-slate-600">
              Choose the account type you want to create.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Link
              to="/register/donor"
              className="rounded-lg border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Droplets className="mb-4 h-9 w-9 text-red-600" />
              <h2 className="text-xl font-semibold text-slate-900">Donor</h2>
              <p className="mt-2 text-sm text-slate-600">
                Register to donate blood and manage your donation history.
              </p>
            </Link>

            <Link
              to="/register/facility"
              className="rounded-lg border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Building2 className="mb-4 h-9 w-9 text-red-600" />
              <h2 className="text-xl font-semibold text-slate-900">
                Hospital or Blood Lab
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Register a facility for admin approval and blood workflows.
              </p>
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <LogIn className="mb-4 h-9 w-9 text-red-600" />
              <h2 className="text-xl font-semibold text-slate-900">Login</h2>
              <p className="mt-2 text-sm text-slate-600">
                Already registered? Continue to your dashboard.
              </p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
