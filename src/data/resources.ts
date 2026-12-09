// ---------------------------------------------------------------------------
// Event Support resources. Set `comingSoon: true` to badge a link as not ready
// (it renders disabled). Replace placeholder URLs (#) before launch.
// ---------------------------------------------------------------------------

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
  comingSoon?: boolean;
}

export const quickLinks: ResourceLink[] = [
  // PA-TSA's "High School READ READ READ" for Region 5, linked from
  // patsa.org/conferences_and_events/regional_conferences/regionfive/. Swap the
  // link each season when the region posts the new one.
  { title: "High School READ READ READ", description: "PA-TSA's Region 5 guide for regionals: what to submit, bring, and expect for each event.", href: "https://docs.google.com/document/d/14itmZeyzfuDxVOxL-ATb3utm0eToRCeRo8ic9im2Q2U/edit?usp=sharing" },
  { title: "Current Competition Rules", description: "The rules and regulations for this year's events.", href: "https://drive.google.com/drive/folders/1JiI5r_jGeRLOsyFhgjqsp32m5qyXXAta?usp=drive_link" },
  { title: "Pennsylvania TSA Website", description: "Our state TSA website.", href: "https://patsa.org" },
  { title: "National TSA Website", description: "The national TSA website.", href: "https://tsaweb.org" },
];

// The all-in-one master document the chapter maintains in Google Docs.
export const prepGuide: ResourceLink = {
  title: "TSA Master Document",
  description:
    "One document that breaks down every event: team size, what to submit early, what happens on-site, how it is scored, and a checklist to prep with.",
  href: "https://docs.google.com/document/d/12mVzRWncu57GdFDWyE2DUXy8j9P1WmOO6otHRT_FNQQ/edit?usp=sharing",
};

export const portfolioExamples: ResourceLink[] = [
  { title: "Template (Canva)", description: "A starter template for your documentation portfolio.", href: "https://canva.link/ob595ffw0wqpzsa" },
  { title: "Example #1: Audio Podcasting", description: "The chapter's Audio Podcasting portfolio that placed 2nd at nationals.", href: "https://drive.google.com/file/d/14clsrY9nLzwVVO4UouAl11SfWYfGI2vw/view?usp=sharing" },
  { title: "Example #2: Geospatial Technology", description: "The chapter's Geospatial Technology portfolio that placed 4th at nationals.", href: "https://drive.google.com/file/d/1VsIJYlGNc-gkdHmGt6YmODOt2RXulHk2/view?usp=sharing" },
  { title: "Example #3: Virtual Reality Simulation", description: "The chapter's Virtual Reality Simulation portfolio from the TSA National Conference.", href: "https://drive.google.com/file/d/1BqLBv4M1tvDE5V18W4elMR2PygyBlTWM/view" },
  { title: "Example #4: Manufacturing Prototype", description: "The chapter's Manufacturing Prototype portfolio from the TSA National Conference.", href: "https://drive.google.com/file/d/1sZTuo_LTf5PRzFtmRRDawXwFm53ZDABK/view?usp=sharing" },
  { title: "Example #5: Architectural Design", description: "The chapter's Architectural Design portfolio from the TSA National Conference.", href: "https://drive.google.com/file/d/1zl4JahyeexeeAEf4wZ9NwwAyRoTukaQ0/view?usp=sharing" },
];
