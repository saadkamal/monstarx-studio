/** Who makes MonstarX Studio and where to find it. Shown on the About page and used by the menu. */

export const ABOUT = {
  /** The GitHub repository that holds the code and the releases. */
  repository: { owner: 'saadkamal', name: 'monstarx-studio' },
  projectUrl: 'https://github.com/saadkamal/monstarx-studio',
  issuesUrl: 'https://github.com/saadkamal/monstarx-studio/issues/new',
  /**
   * Where replies are reported, by email (src/shared/report.ts). The stores
   * require a way to report what a model produced. Until there is an
   * address, the app offers no report.
   */
  supportEmail: null as string | null,
  /** The privacy policy, PRIVACY.md, which the stores require the app to link to. */
  privacyUrl: 'https://github.com/saadkamal/monstarx-studio/blob/main/PRIVACY.md',
  /** Where the latest version can be downloaded by hand. */
  releasesUrl: 'https://github.com/saadkamal/monstarx-studio/releases/latest',
  license: 'MIT',
  /**
   * Names the disclaimer a user accepted. Change it when DISCLAIMER.md changes
   * in substance, and everyone is asked to read and accept it again.
   */
  disclaimerVersion: '2026-12-10',
  author: {
    name: 'Saad Kamal',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkamal' },
      { label: 'X', url: 'https://x.com/saadkamal' },
      { label: 'Hugging Face', url: 'https://huggingface.co/saadkamal' },
    ],
  },
  company: {
    name: 'Monstar Lab Pte Ltd',
    site: 'monstarx.com',
    url: 'https://monstarx.com',
  },
} as const
