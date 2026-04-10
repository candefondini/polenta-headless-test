async function checkConnection() {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

  if (!baseUrl) {
    throw new Error("Falta NEXT_PUBLIC_WORDPRESS_API_URL");
  }

  const res = await fetch(`${baseUrl}/posts`, {
    cache: "no-store",
  });

  return {
    ok: res.ok,
    status: res.status,
  };
}

export default async function TestPage() {
  const result = await checkConnection();

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Test de conexión con WordPress</h1>
      <p>Conexión: {result.ok ? "OK" : "Error"}</p>
      <p>Status HTTP: {result.status}</p>
    </main>
  );
}