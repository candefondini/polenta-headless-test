type WPPost = {
  id: number;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  _embedded?: {
    ["wp:featuredmedia"]?: Array<{
      source_url: string;
      alt_text?: string;
    }>;
  };
};

async function getPosts(): Promise<WPPost[]> {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

  if (!baseUrl) {
    throw new Error("Falta NEXT_PUBLIC_WORDPRESS_API_URL en .env.local");
  }

  const res = await fetch(`${baseUrl}/posts?_embed`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("No se pudieron obtener los posts desde WordPress");
  }

  return res.json();
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Prueba Headless Polenta</h1>
      <p>Esta web está trayendo contenido desde WordPress como CMS headless.</p>

      <div style={{ display: "grid", gap: "24px", marginTop: "32px" }}>
        {posts.length === 0 ? (
          <p>No hay posts cargados todavía.</p>
        ) : (
          posts.map((post) => {
            const image = post._embedded?.["wp:featuredmedia"]?.[0];

            return (
              <article
                key={post.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h2
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />

                {image?.source_url && (
                  <img
                    src={image.source_url}
                    alt={image.alt_text || post.title.rendered}
                    style={{
                      width: "100%",
                      maxWidth: "400px",
                      height: "auto",
                      display: "block",
                      margin: "16px 0",
                      borderRadius: "8px",
                    }}
                  />
                )}

                <div
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
              </article>
            );
          })
        )}
      </div>
    </main>
  );
}