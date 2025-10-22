import { RepositoryProvider } from "@/contexts/RepostioryContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <RepositoryProvider>
      <Component {...pageProps} />
    </RepositoryProvider>
  );
}
