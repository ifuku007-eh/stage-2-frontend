import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Post } from "@/hooks/usePosts";

export default function PostDetail() {
  const { postId } = useParams();

  // Ambil data post dari sessionStorage yang disimpan saat klik
  const raw = sessionStorage.getItem("selected_post");
  const post: Post | null = raw ? JSON.parse(raw) : null;

  if (!post || String(post.id) !== postId) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Artikel tidak ditemukan
        </h2>
        <p className="text-gray-500 mb-6">
          Silakan kembali dan klik artikel dari daftar.
        </p>
        <Button asChild>
          <Link to="/posts">← Kembali ke Posts</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <Link to="/posts" className="hover:text-gray-600">Posts</Link>
        <span>/</span>
        <span className="text-gray-600 truncate max-w-xs">{post.title}</span>
      </div>

      {/* Cover image */}
      {post.cover_image && (
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full h-56 object-cover rounded-xl mb-6"
        />
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex gap-1 flex-wrap mb-2">
          {post.tag_list.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{post.title}</h1>
        <p className="text-sm text-gray-400">
          {post.user.name} ·{" "}
          {new Date(post.published_at).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          · {post.reading_time_minutes} menit baca
        </p>
      </div>

      {/* Konten */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">Isi Artikel</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 leading-relaxed">{post.description}</p>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-400 mb-2">Baca artikel lengkap di Dev.to:</p>
            <Button variant="outline" size="sm" asChild>
              <a href={post.url} target="_blank" rel="noopener noreferrer">
                Buka di Dev.to ↗
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Info dynamic route */}
      <Card className="mb-6 border-orange-200 bg-orange-50">
        <CardContent className="pt-4">
          <p className="text-sm text-orange-600">
            🔍 Dynamic Route — URL Parameter:{" "}
            <span className="font-mono font-bold">postId = {postId}</span>
          </p>
          <p className="text-xs text-orange-400 mt-1">
            Dibaca menggunakan <span className="font-mono">useParams()</span>
          </p>
        </CardContent>
      </Card>

      <Button variant="outline" asChild>
        <Link to="/posts">← Kembali ke Posts</Link>
      </Button>
    </div>
  );
}