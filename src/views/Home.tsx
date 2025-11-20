import { Layout } from './Layout';

export function Home() {
  return (
    <Layout title="Home">
      <h1>Welcome to Express + @kitajs/html</h1>
      <p>
        This is a server-side rendered page using <strong>TypeScript</strong> and <strong>JSX</strong> that compiles directly to strings.
      </p>
      <ul>
        <li>Fast</li>
        <li>Typed</li>
        <li>Simple</li>
      </ul>
      <button onclick="alert('JavaScript works!')">Test Interaction</button>
    </Layout>
  );
}
