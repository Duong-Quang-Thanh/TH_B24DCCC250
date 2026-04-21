export const getTags = () =>
  fetch(`/api/tags`).then(res => res.json());

export const createTag = (name: string) =>
  fetch(`/api/tags`, {
    method: "POST",
    body: JSON.stringify({ name })
  });