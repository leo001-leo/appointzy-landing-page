// Which version of the page the visitors of each Meta ad see. The ad's name
// comes in the link (utm_campaign={{ad.name}}, set on the ads), and the page
// at "/" sends them to that version before anything is drawn (see
// adRedirectScript). A name that is not here, or no name, stays on "/".
// A new ad needs its line here. Upper case does not matter, and neither do
// dashes, underscores or double spaces.
export const VERSION_IDS = ["avtoservisi", "ordinacii", "fizioterapija", "zaben-karton"] as const;
export type VersionId = (typeof VERSION_IDS)[number];

const ADS: Record<string, VersionId> = {
  // kampanja3
  "Jan Avto": "avtoservisi",
  "Jan Rokovnik": "ordinacii",
  "Jan Fizio": "fizioterapija",
  "Jan Zab 26": "zaben-karton",
};

export const versionPath = (id: VersionId) => `/${id}/`;

export function versionFromPath(pathname: string): VersionId | null {
  const first = pathname.split("/")[1];
  return VERSION_IDS.find((id) => id === first) ?? null;
}

/**
 * The inline script for the head of "/", before the Meta Pixel. It keeps the
 * whole query, so the lead's origin and Facebook's click id come along, hides
 * the page it is leaving, and tells the pixel to wait, so the visit is counted
 * once, on the version.
 */
export function adRedirectScript(): string {
  const pages = Object.fromEntries(Object.entries(ADS).map(([ad, id]) => [plain(ad), versionPath(id)]));
  return `<script>
        (function () {
          try {
            var pages = ${JSON.stringify(pages)};
            var ad = (new URLSearchParams(location.search).get("utm_campaign") || "")
              .toLowerCase().replace(/[\\s_-]+/g, " ").trim();
            if (!Object.prototype.hasOwnProperty.call(pages, ad)) return;
            window.appointzyLeaving = true;
            document.documentElement.classList.add("leaving");
            location.replace(pages[ad] + location.search + location.hash);
          } catch (e) {}
        })();
      </script>`;
}

// The same as the script does with the name in the link.
const plain = (ad: string) => ad.toLowerCase().replace(/[\s_-]+/g, " ").trim();
