# Image assets

`app/data/site-images.ts` is the single registry for website images. Put a file
inside the matching folder under `public/images/`, then update that registry
entry's `src` to its public URL, for example:

```ts
src: "/images/services/digital-marketing-analytics.svg",
filename: "services/digital-marketing-analytics.svg",
alt: "A concise, accurate description of the image",
aspectRatio: "3 / 2",
```

Use `/images/...` in `src`—never `/public/images/...`. `AssetFrame` uses
`next/image`, responsive `sizes`, and an in-layout fallback if a file is not
configured or cannot load. Keep informative alt text accurate and write
decorative imagery as `alt: ""`.

| Page / section | Registry entry | File under `public/images/` | Ratio |
| --- | --- | --- | --- |
| Home / hero crystal artwork | `homepageCrystal` | `home/crystal-artwork.webp` | 1:1 |
| Services / full-bleed crystal hero | `servicesHeroArtwork` | `hero/crystal-artwork.webp` | 16:9 |
| Home / connected experiences background | `homepageNetwork` | `home/network-background.webp` | 16:9 |
| Home / lower technology spotlight | `homepageTechnology` | `about/liquid-sphere.webp` | 16:9 crop |
| Home / software product capability | `homepageProduct` | `projects/product-interface-capability.svg` | 16:10 |
| Home / connected systems capability | `homepageSystems` | `services/custom-software-integrations.svg` | 16:10 |
| Portfolio / Digital Campaign Concept | `campaignConcept` | `projects/digital-campaign-concept.svg` | 16:10 |
| Portfolio / Digital Product Interface | `productPortfolioConcept` | `projects/product-workspace-study.svg` | 16:10 |
| Portfolio / Connected Business Systems | `systemsPortfolioConcept` | `projects/operations-flow-study.svg` | 16:10 |
| Portfolio / Mobile Product Experience | `mobilePortfolioConcept` | `projects/mobile-product-experience.svg` | 16:10 |
| Technology / e-commerce storefront | `technologyCommerce` | `services/commerce-storefront.svg` | 16:10 |
| Technology / AI and workflow automation | `technologyAutomation` | `services/automation-workflow.svg` | 16:10 |
| Technology / CRM and ERP workspace | `technologyCrm` | `services/customer-systems.svg` | 16:10 |
| Technology / API integrations | `technologyApi` | `services/api-integrations-map.svg` | 16:10 |
| Technology / custom software blueprint | `technologyCustomSoftware` | `services/custom-software-blueprint.svg` | 16:10 |
| Header and footer logo / watermark | — | `brand/coefficientsoft-logo.png` | 6.84:1 |
| Home / mobile applications capability | `homepageMobile` | `services/mobile-app-interface.svg` | 4:3 |
| About / engineering approach sphere | `aboutSphere` | `about/liquid-sphere.webp` | 4:3 |
| Services / Digital Marketing & Advertising | `servicesMarketing` | `services/Digital-Marketing-Advertising.jpg` | 16:9 |
| Growth / Digital Marketing | `growthDigitalMarketing` | `growth/digital-marketing-team.jpg` | 16:10 |
| Growth / Search Engine Optimization | `growthSeo` | `growth/seo-analytics-workspace.jpg` | 16:10 |
| Growth / Google Ads & Meta Ads | `growthPaidCampaigns` | `growth/paid-campaign-team.jpg` | 16:10 |
| Growth / Social Media Management | `growthSocialMedia` | `growth/social-media-colors.jpg` | 16:10 |
| Growth / Content Creation | `growthContent` | `growth/content-planning-desk.jpg` | 16:10 |
| Growth / Reels & Video Production | `growthVideo` | `growth/video-creator-studio.jpg` | 16:10 |
| Growth / Branding & Graphic Design | `growthBranding` | `growth/brand-color-palette.jpg` | 16:10 |
| Growth / Lead Generation | `growthLeadGeneration` | `growth/lead-generation-meeting.jpg` | 16:10 |
| Services / SaaS & Software Products | `servicesSoftware` | `services/saas-product-platform.svg` | 3:2 |
| Services / Website Development | `servicesWebsite` | `careers/career-mentoring-session.jpg` | 3:2 |
| Services / Mobile App Development | `servicesMobile` | `projects/mobile-product-experience.svg` | 3:2 |
| Services / Custom Software & Integrations | `servicesIntegrations` | `services/custom-software-integrations.svg` | 3:2 |
| Services / Career Counselling | `servicesCounselling` | `services/Career Counselling.jpg` | 3:2 |
| About / engineering story banner | `aboutCollaboration` | `about/team-collaboration.jpg` | 4:3 |
| Careers / collaboration banner | `careersLearning` | `careers/career-mentoring-session.jpg` | 4:3 |
| Contact / project conversation banner | `contactConversation` | `contact/contact-connections.svg` | 4:3 |

The crystal, blue network, and liquid sphere references must be standalone
artwork, not complete website screenshots. Remove all embedded navigation,
text, and UI, while retaining comfortable margins around the artwork. Export
the crystal as square WebP and the network and sphere as wide 16:9 or 4:3 WebP,
ideally at least 1400 px wide. The liquid sphere is reused in the About section
and the lower homepage technology spotlight; the two registry entries can be
configured independently if you later want separate files. Place each file at
the path shown above and set its matching registry entry's `src` to
`/images/<path>` to enable it. These reference entries are intentionally set
to `src: null` until the files exist, preventing 404s.

The full-width Services banner needs the supplied cinematic crystal-fragment
artwork at `public/images/hero/crystal-artwork.webp` (16:9 or wider). This exact
file is not currently present. The Services hero intentionally does not fall
back to the standalone 3D crystal; add the clean background artwork at this
path and set `servicesHeroArtwork.src` to `/images/hero/crystal-artwork.webp`.

The hero uses the existing Three.js faceted crystal while its clean image is
unavailable. The connected-experiences section uses an original network
illustration as its image fallback, and the lower technology spotlight uses a
custom faceted-technology illustration until the liquid sphere file is added.
Product, mobile, and system visuals are illustrative capability imagery, not
completed client work. The marketing dashboard contains sample figures for
illustrative purposes only, not actual client results. The campaign concept is
a manually designed speculative graphic, not a published client campaign.
Use approved screenshots or photography to show actual completed work. The website service
uses a developer collaboration photo. To replace other
images, add files under their page folders and update the matching registry
entry; the `AssetFrame` fallback remains available while a replacement is
being prepared.

Growth page photos are downloaded locally from Unsplash and used under the
[Unsplash License](https://unsplash.com/license). Source pages:

- Digital marketing: https://unsplash.com/photos/w79mIrYKcK4
- SEO analytics: https://unsplash.com/photos/shr_Xn8S8QU
- Paid campaigns: https://unsplash.com/photos/KdeqA3aTnBY
- Social media: https://unsplash.com/photos/CNbRsQj8mHQ
- Content creation: https://unsplash.com/photos/cckf4TsHAuw
- Video production: https://unsplash.com/photos/GRUhkcD9k8o
- Branding: https://unsplash.com/photos/LPWl2pEVGKc
- Lead generation: https://unsplash.com/photos/5U_28ojjgms

Folders are organized by page intent: `home/`, `services/`, `growth/`, `about/`,
`projects/`, `careers/`, and `contact/`. For a future testimonial, add only
genuine approved feedback to the typed `testimonials` array in
`app/data/testimonials.ts`; include
the speaker's confirmed name and role/company only when permission to publish
those details has been given. The section already renders a clear unpublished
state while the array is empty.
