import { useEffect, useState } from "react";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { token, logout } = useAuth();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api
      .get("/products/private", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setData(res.data));
  }, []);

  return (
    <div className="p-6 space-y-4">
      <Button variant="destructive" onClick={logout}>
        Logout
      </Button>

      <pre className="bg-gray-100 p-4 rounded">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}