import { useState, type ChangeEvent, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type LoginForm = {
  email: string;
  password: string;
};

export default function Login() {
  const [formData, setFormData] = useState<LoginForm>({ email: "", password: "" });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      setIsLoggedIn(true);
    } else {
      alert("Please fill out all fields!");
    }
  };

  if (isLoggedIn) {
    return (
      <div className="w-full max-w-sm mx-auto mt-20 p-6 border rounded-2xl shadow-md text-center">
        <h2 className="text-2xl font-semibold text-green-600 mb-2">Welcome!</h2>
        <p className="text-gray-700">You have successfully logged in</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm mx-auto mt-20 p-6 border rounded-2xl shadow-md">

      <h2 className="text-xl font-semibold mb-4 text-center">Login to your account</h2>

      <form onSubmit={handleSubmit}>
        <div className="gap-2 mb-3">
          <Label>Email</Label>
          <Input
            type="email"
            name="email"
            className="border w-full p-2 rounded"
            onChange={handleChange}
            value={formData.email}
            placeholder="Enter Your Email"
          />
        </div>

        <div className="grid gap-2 mb-3">
          <div className="flex items-center">
            <Label>Password</Label>
            <a
              href="#"
              className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            type="password"
            name="password"
            className="border w-full p-2 rounded"
            onChange={handleChange}
            value={formData.password}
            placeholder="Enter Your Password"
          />
        </div>
        <Button type="submit" className="w-full bg-blue-600 text-white">
          Login
        </Button>
        <Button variant="outline" className="w-full mt-3">
          Continue with Google
        </Button>

      </form>
    </div>
  );
}



