import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Navbar from "../components/Navbar";
import ItemList from "../components/ItemList";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* <Navbar /> */}
      <Component {...pageProps} />
      <ItemList />
    </>
  );
}




