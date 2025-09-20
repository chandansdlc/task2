"use client";
import { useState } from "react";
import Input from "./components/Input";
import Button from "./components/Button";
import { registerUser, loginUser } from "../services/api";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [isRegister, setIsRegister] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { setToken } = useAuth();

  const handleSubmit = async () => {
    try {
      if (isRegister) {
        await registerUser({ name, email, password });
        alert("Registered Successfully!");
        setIsRegister(false);
      } else {
        const res = await loginUser({ email, password });
        setToken(res.data.access_token);
        router.push("/dashboard");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4 max-w-sm mx-auto">
      {isRegister && <Input placeholder="Name" value={name} onChange={setName} />}
      <Input placeholder="Email" value={email} onChange={setEmail} />
      <Input placeholder="Password" value={password} onChange={setPassword} type="password" />
      <Button text={isRegister ? "Register" : "Login"} onClick={handleSubmit} />
      <button
        className="text-blue-500 mt-2 underline"
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? "Already have an account? Login" : "New user? Register"}
      </button>
    </div>
  );
}
