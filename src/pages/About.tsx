import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-3">About</h1>
      <p className="text-gray-500 text-lg mb-8">
        DevBlog adalah platform belajar frontend yang berfokus pada React,
        Tailwind CSS, dan tooling modern.
      </p>

      {/* Tech Stack Cards */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Tech Stack</h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {["React 18", "React Router v6", "Tailwind CSS", "ShadCN UI"].map(
          (tech) => (
            <Card key={tech}>
              <CardHeader>
                <CardTitle className="text-base">{tech}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">
                  Digunakan dalam project ini.
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>

      <Button variant="outline" asChild>
        <Link to="/">← Kembali ke Home</Link>
      </Button>
    </div>
  );
}