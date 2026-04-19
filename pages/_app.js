export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        * { box-sizing: border-box; }
        a { color: #00d9ff; text-decoration: none; }
        a:hover { text-decoration: underline; }
        h1, h2, h3, h4 { font-family: 'Syne', sans-serif; }
        ::selection { background: #00d9ff; color: #080b10; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #080b10; }
        ::-webkit-scrollbar-thumb { background: #1a1f2e; border-radius: 4px; }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
