import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// The client platform (platform/ in this repository, its own Vercel project) is served under this
// path on the website's domain. Its basePath matches, so pages and assets keep the prefix end to end.
const PLATFORM_PATH = '/tre-g-jat'
const platformOrigin = process.env.PLATFORM_ORIGIN ?? 'https://parallelminds-platform.vercel.app'

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: PLATFORM_PATH, destination: `${platformOrigin}${PLATFORM_PATH}` },
        { source: `${PLATFORM_PATH}/:path*`, destination: `${platformOrigin}${PLATFORM_PATH}/:path*` }
      ]
    }
  }
}

export default withNextIntl(nextConfig)
