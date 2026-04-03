import { useState, useEffect } from "react";

export interface Post {
  id: number;
  title: string;
  description: string;
  body_markdown?: string;
  url: string;
  cover_image: string | null;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
  user: {
    name: string;
    profile_image: string;
  };
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(
      "https://dev.to/api/articles?tag=typescript&per_page=12&top=1"
    )
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data artikel");
        return res.json();
      })
      .then((data: Post[]) => setPosts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading, error };
}

export function usePost(id: number) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://dev.to/api/articles/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Artikel tidak ditemukan");
        return res.json();
      })
      .then((data: Post) => setPost(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { post, loading, error };
}