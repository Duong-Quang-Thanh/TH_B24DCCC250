import { Table, Button, Popconfirm } from "antd";
import { useEffect, useState } from "react";

export default function AdminPost() {
  const [posts, setPosts] = useState<any[]>([]);

  const fetchData = () => {
    fetch("/api/posts")
      .then(res => res.json())
      .then(setPosts);
  };

  useEffect(fetchData, []);

  const handleDelete = (id: number) => {
    fetch(`/api/posts/${id}`, { method: "DELETE" })
      .then(fetchData);
  };

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Views", dataIndex: "views" },
    {
      title: "Action",
      render: (_: any, r: any) => (
        <Popconfirm title="Xóa?" onConfirm={() => handleDelete(r.id)}>
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ];

  return <Table rowKey="id" columns={columns} dataSource={posts} />;
}