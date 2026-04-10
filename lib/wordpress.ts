const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

if (!baseUrl) {
  throw new Error("Falta NEXT_PUBLIC_WORDPRESS_API_URL");
}

export async function getPosts() {
  const res = await fetch(`${baseUrl}/posts?_embed`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Error al traer posts");
  }

  return res.json();
}