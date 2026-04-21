import { Input, Pagination } from "antd";
import { useEffect, useState } from "react";
import PostCard from "@/components/PostCard";

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      fetch(`/api/posts?page=${page}&keyword=${keyword}`)
        .then(res => res.json())
        .then(setPosts);
    }, 300);

    return () => clearTimeout(t);
  }, [keyword, page]);

  return (
    <>
      <Input.Search
        placeholder="Tìm bài..."
        onChange={(e) => setKeyword(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 16
      }}>
        {posts.map(p => <PostCard key={p.id} post={p} />)}
      </div>

      <Pagination
        current={page}
        pageSize={9}
        onChange={setPage}
        style={{ marginTop: 20 }}
      />
    </>
  );
}