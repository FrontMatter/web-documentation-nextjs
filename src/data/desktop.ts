// The release of the desktop app that the site offers.
//
// Until `download` has an address, /desktop and the home page say the app is coming. Fill it in to
// offer the download on both. The file has to be public, and the app signed and notarized: macOS blocks it on other computers without that.
export const desktop: { version: string; download: string } = {
  version: '0.1.0',
  download: 'https://github.com/estruyf/frontmatter-desktop/releases/latest',
};
