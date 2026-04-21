export default {
  "GET /api/posts": (req: any, res: any) => {
    const { page = 1, keyword = "" } = req.query;

    const data = Array.from({ length: 30 }).map((_, i) => ({
      id: i + 1,
      title: `Bài viết ${i + 1}`,
      content: "## Nội dung markdown\nHello blog " + (i + 1),
      views: Math.floor(Math.random() * 100),
      tags: [{ id: 1, name: "React" }],
    }));

    const filtered = data.filter((p) =>
      p.title.toLowerCase().includes(keyword.toLowerCase())
    );

    const start = (page - 1) * 9;
    res.json(filtered.slice(start, start + 9));
  },

  "GET /api/posts/:id": (req: any, res: any) => {
    const id = Number(req.params.id);

    res.json({
      id,
      title: `Bài ${id}`,
      content: "# Markdown\nNội dung chi tiết",
      views: Math.floor(Math.random() * 100),
      tags: [{ id: 1, name: "React" }],
    });
  },

  "GET /api/tags": [
    { id: 1, name: "React" },
    { id: 2, name: "JS" },
  ],

  "POST /api/tags": (req: any, res: any) => {
    res.json({ success: true });
  },

  "DELETE /api/posts/:id": (req: any, res: any) => {
    res.json({ success: true });
  },
};