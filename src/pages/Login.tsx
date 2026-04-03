import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const handleLogin = async () => {
    const res = await api.post("/auth/login", {
      username: "admin",
    });
    login(res.data.token);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-[300px] text-center">
        <CardContent className="p-6 space-y-4">
          <h1 className="text-xl font-bold">Login</h1>
          <Button onClick={handleLogin} className="w-full">
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}