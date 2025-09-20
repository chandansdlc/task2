"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const router = useRouter();
  const { token, setToken } = useAuth();

  useEffect(() => {
    if (!token) router.push("/");
  }, [token, router]);

  const logout = () => {
    setToken(null);
    router.push("/");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center space-y-4">
      <h1 className="text-3xl font-bold">Welcome to Dashboard </h1>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  );
}
