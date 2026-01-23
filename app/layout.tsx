import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import '../styles/globals.css'
import { SuppressWarnings } from './suppress-warnings'

export const metadata = {
  title: {
    default: 'Universal Medical Text Analyzer',
    template: '%s – Medical Text Analyzer Docs'
  },
  description: 'Universal Medical Text Analyzer - Advanced medical entity recognition documentation',
  openGraph: {
    title: 'Universal Medical Text Analyzer Docs'
  },
  icons: {
    icon: '/favicon.ico'
  }
}

const banner = (
  <Banner storageKey="v1-launch">
    <a href="/getting-started">
      Universal Medical Text Analyzer v1.0 is now available. Get started →
    </a>
  </Banner>
)

const navbar = (
  <Navbar
    logo={
      <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>
        Universal Medical Text Analyzer
      </span>
    }
    projectLink="https://github.com/pktikkani/universal-med-analyzer-docs"
  />
)

const footer = (
  <Footer>
    {new Date().getFullYear()} Universal Medical Text Analyzer. Built for medical NER analysis.
  </Footer>
)

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  const pageMap = await getPageMap()

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <SuppressWarnings />
        <Layout
          banner={banner}
          navbar={navbar}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/pktikkani/universal-med-analyzer-docs"
          footer={footer}
          sidebar={{
            defaultMenuCollapseLevel: 1,
            toggleButton: true
          }}
          toc={{
            backToTop: true
          }}
          editLink="Edit this page on GitHub →"
          feedback={{
            content: 'Question? Give us feedback →',
            labels: 'feedback'
          }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
