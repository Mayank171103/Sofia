import '@fontsource-variable/space-grotesk';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';
import { Header, Footer, JsonLd } from '../components/Ui';
import Motion from '../components/Motion';
import { orgSchema } from '../lib/schema';
import { SITE } from '../lib/site';
export const metadata = { metadataBase: new URL(SITE.url), twitter: { card: 'summary_large_image' } };
export const viewport = { themeColor: '#0a0612', colorScheme: 'dark' };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Motion />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
