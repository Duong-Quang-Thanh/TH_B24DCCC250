import { useParams } from "umi";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Card } from "antd";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>(); 

  const [post, setPost] = useState<any>();

  useEffect(() => {
    if (!id) return; 

    fetch(`/api/posts/${id}`)
      .then(res => res.json())
      .then(setPost);
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <Card title={post.title}>
      <p>Views: {post.views}</p>
      <ReactMarkdown>{post.content}</ReactMarkdown>
    </Card>
  );
}