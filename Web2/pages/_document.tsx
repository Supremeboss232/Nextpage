import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    const ga = process.env.GA4_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA4_ID || '';
    return (
      <Html lang="en">
        <Head>
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <meta name="theme-color" content="#ffffff" />
          <link rel="preload" href="/assets/fonts/Inter-VariableFont_slnt,wght.ttf" as="font" crossOrigin="" />
          {ga ? (
            <>
              <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${ga}');
                `
                }}
              />
            </>
          ) : null}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
