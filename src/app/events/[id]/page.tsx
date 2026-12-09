import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Flag,
  Lightbulb,
  LifeBuoy,
  Tag,
  Users,
} from "lucide-react";
import {
  ButtonLink,
  PageHeader,
  Section,
  Container,
  Card,
} from "@/components/ui";
import {
  events,
  teamSizeLabel,
  type TsaEvent,
} from "@/data/events";
import { themeFor } from "@/data/themes";

const THEMES_URL = "https://tsaweb.org/competitions/themes-and-problems";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) {
    return {
      title: "Event",
      description: "A Downingtown East TSA competitive event.",
    };
  }
  return {
    title: event.name,
    description: event.blurb,
  };
}

function officialSite(): { label: string; href: string } {
  return {
    label: "Schoology",
    href: "https://schoology.dasd.org/group/1292257076/materials#/group/1292257076/materials?f=338016881",
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  const facts = [
    { Icon: Tag, label: "Category", value: event.category },
    { Icon: Users, label: "Participation", value: teamSizeLabel(event) },
    {
      Icon: Flag,
      label: "Level",
      value: event.scope === "national" ? "National" : "Pennsylvania-only",
    },
  ];

  const rules = officialSite();
  const theme = themeFor(event.id);

  // Up to 4 other events in the same category, in catalog order.
  const related = events
    .filter((e) => e.category === event.category && e.id !== event.id)
    .slice(0, 4);

  return (
    <>
      <PageHeader title={event.name} eyebrow={event.category} />
      <Section className="!pt-10 sm:!pt-12">
        <Container className="max-w-3xl">
          {/* At a glance */}
          <dl className="grid gap-2.5 sm:gap-4 sm:grid-cols-3">
            {facts.map(({ Icon, label, value }) => (
              <div
                key={label}
                className="rounded-[var(--radius-base)] border border-l-4 border-l-accent bg-card p-3 shadow-soft sm:p-4"
              >
                <dt className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  <Icon className="h-4 w-4 text-accent" aria-hidden />
                  {label}
                </dt>
                <dd className="mt-1 font-display text-base font-bold text-primary sm:mt-1.5 sm:text-lg">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-lg text-foreground">{event.blurb}</p>

          {event.notAtRegionals && (
            <p className="mt-4 rounded-[var(--radius-base)] border border-l-4 border-l-accent bg-card p-4 text-sm text-foreground shadow-soft">
              Not held at the Region 5 conference this season. Talk to your
              advisor about competing at States.
            </p>
          )}

          <p className="mt-4 text-sm text-muted-foreground">
            This is a short summary. Always check the official TSA rules for the
            full event requirements before you compete.
          </p>

          {/* Annual theme. Only rendered for events TSA sets a theme for --
              see src/data/themes.ts. */}
          {theme && (
            <div className="mt-8 rounded-[var(--radius-base)] border border-l-4 border-l-accent bg-card p-4 shadow-soft sm:p-5">
              <h2 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                <Lightbulb className="h-4 w-4 text-accent" aria-hidden />
                {theme.season} Theme
              </h2>
              {theme.announced ? (
                <p className="mt-2 text-base text-foreground">{theme.text}</p>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  TSA has not released the {theme.season} theme for this event
                  yet. It will show up here once they do.
                </p>
              )}
              <a
                href={THEMES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-primary hover:text-accent"
              >
                Official themes and problems
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          )}

          {/* Next steps */}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/resources" variant="accent">
              <LifeBuoy className="h-4 w-4" aria-hidden />
              Prep Resources
            </ButtonLink>
            <a
              href={rules.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-6 font-display text-[15px] font-bold uppercase tracking-[0.08em] transition-colors hover:border-accent hover:text-accent"
            >
              Rules on Schoology
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-2xl font-bold">
                More in {event.category}
              </h2>
              <div className="mt-5 grid gap-3 sm:gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.id} href={`/events/${r.id}`} className="group">
                    <Card className="flex h-full flex-col p-4 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-accent group-hover:shadow-soft-lg sm:p-5">
                      <h3 className="font-display text-base font-bold group-hover:text-accent sm:text-xl">
                        {r.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted-foreground sm:line-clamp-none">
                        {r.blurb}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-[0.08em] text-accent sm:text-sm">
                        View event
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden
                        />
                      </span>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 border-t pt-6">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.08em] text-primary hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to all events
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
