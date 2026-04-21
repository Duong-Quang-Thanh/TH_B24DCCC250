import { Card, Tag } from "antd";
import { history } from "umi";

export default function PostCard({ post }: any) {
  return (
    <Card
      hoverable
      onClick={() => history.push(`/post/${post.id}`)}
    >
      <h3>{post.title}</h3>
      <p>{post.content.slice(0, 80)}</p>

      {post.tags.map((t: any) => (
        <Tag key={t.id}>{t.name}</Tag>
      ))}
    </Card>
  );
}