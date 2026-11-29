import { VERSION } from "@/lib/version";

export default function Home() {
  return (
    <main>
      <h1>web-node-nextjs</h1>
      <p>Version {VERSION}</p>
      <ul>
        <li>
          <code>GET /health</code>
        </li>
        <li>
          <code>GET /api/items</code>
        </li>
      </ul>
    </main>
  );
}
