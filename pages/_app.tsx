import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { AuthProvider } from "../context/AuthContext";
import { FlashProvider } from "../context/FlashContext";
import FlashMessage from "../components/FlashMessage";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <FlashProvider>
      <AuthProvider>
        <FlashMessage />
        <Component {...pageProps} />
      </AuthProvider>
    </FlashProvider>
  );
}