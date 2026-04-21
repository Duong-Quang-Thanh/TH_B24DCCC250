import { List, Input, Button } from "antd";
import { useEffect, useState } from "react";

export default function TagManager() {
  const [tags, setTags] = useState<any[]>([]);
  const [name, setName] = useState("");

  const fetchTags = () => {
    fetch("/api/tags")
      .then(res => res.json())
      .then(setTags);
  };

  useEffect(fetchTags, []);

  const addTag = () => {
    fetch("/api/tags", {
      method: "POST",
      body: JSON.stringify({ name })
    }).then(fetchTags);
  };

  return (
    <>
      <Input onChange={(e) => setName(e.target.value)} />
      <Button onClick={addTag}>Add</Button>

      <List
        dataSource={tags}
        renderItem={(t) => <List.Item>{t.name}</List.Item>}
      />
    </>
  );
}