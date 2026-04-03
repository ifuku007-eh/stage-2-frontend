import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { usePosts, type Post } from "@/hooks/usePosts";

export default function Posts() {
  const { posts, loading, error } = usePosts();

  const handleClick = (post: Post) => {
    sessionStorage.setItem("selected_post", JSON.stringify(post));
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-3">Semua Post</h1>

      {loading && (
        <div className="grid gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-36 rounded-lg bg-gray-100 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
          Gagal memuat artikel: {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-gray-500 mb-6">{posts.length} artikel tersedia</p>
          <div className="grid gap-4">
            {posts.map((post) => (
              <Card key={post.id}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex gap-1 flex-wrap">
                      {post.tag_list.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">
                      {post.reading_time_minutes} menit baca
                    </span>
                  </div>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {post.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {post.user.name} ·{" "}
                    {new Date(post.published_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    onClick={() => handleClick(post)}
                  >
                    <Link to={`/posts/${post.id}`}>Baca Selengkapnya →</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}