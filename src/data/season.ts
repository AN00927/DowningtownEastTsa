// ---------------------------------------------------------------------------
// The season, month by month: what happens when, and what a student has to do
// about it.
//
// Sources: the PA-TSA advisor timeline at
// <https://www.patsa.org/membership/advisor_timeline/> for the rhythm of the
// season, and for exact dates the Region 5 page
// <https://www.patsa.org/conferences_and_events/regional_conferences/regionfive/>
// and the State Conference page
// <https://www.patsa.org/conferences_and_events/state_conference/>.
//
// Each new season, re-check those pages and update `date` on every step. A
// step with an empty `date` renders an "announced soon" note instead of a
// date, so nothing here ever shows a deadline the chapter has not confirmed.
// ---------------------------------------------------------------------------

export interface SeasonStep {
  /** Month or span the step falls in, e.g. "October" or "January - February". */
  window: string;
  title: string;
  /** What the student actually needs to do. Keep it to one sentence. */
  detail: string;
  /**
   * Exact date once announced, as a display string (e.g. "December 19").
   * Leave "" until PA-TSA or the chapter confirms it.
   */
  date: string;
  /**
   * For the three conferences: the `name` of the matching entry in
   * calendar.ts. The timeline formats that entry's real date and location, so
   * conference dates live in exactly one place and the countdown and this
   * timeline can never disagree. Takes precedence over `date`.
   */
  conference?: string;
  /** True for the steps a student can miss and be shut out of competing. */
  critical?: boolean;
  /**
   * True for a stretch of work with no deadline of its own (e.g. "Build and
   * prepare"). Shows no date line at all instead of "announced soon".
   */
  ongoing?: boolean;
}

export const seasonSteps: SeasonStep[] = [
  {
    window: "September",
    title: "Join the chapter",
    detail:
      "Come to a meeting, get on the roster, and start looking at events. You do not need to know your event yet.",
    date: "September 11, 2026",
  },
  {
    window: "September",
    title: "Register and pick your events",
    detail:
      "Chapter registration goes in through iServices. Choose your events and find your team.",
    date: "September 18, 2026",
    critical: true,
  },
  {
    window: "October - December",
    title: "Build and prepare",
    detail:
      "Event lists are final by now. Read your rules, start your portfolio, and get build work underway.",
    date: "",
    ongoing: true,
  },
  {
    window: "December",
    title: "Regional registration",
    detail:
      "The chapter registers everyone for the Regional Conference. Lock in your events and team before it closes, because you cannot be added after.",
    // patsa.org/conferences_and_events/regional_conferences/regionfive/
    date: "December 8–16, 2026",
    critical: true,
  },
  {
    window: "January",
    title: "Early submissions open and close",
    detail:
      "Events with work submitted ahead of the conference upload it through the pre-submission portal. Portfolios must be PDFs named eventname_RegionalIDNumber. Miss the window and the entry does not score.",
    // Region 5 "Pre submission" window, from
    // patsa.org/conferences_and_events/regional_conferences/regionfive/
    date: "January 4 (8:00 am) – January 7 (9:59 pm), 2027",
    critical: true,
  },
  {
    window: "January",
    title: "Online testing",
    detail:
      "Events with a test take it online at school ahead of the conference. Check with your advisor which day your event tests.",
    // patsa.org/conferences_and_events/regional_conferences/regionfive/
    date: "January 11–12, 2027",
    critical: true,
  },
  {
    window: "January",
    title: "Regional Conference",
    detail:
      "Most events are judged on-site here; a few are judged only from early submissions or the at-school test. Check the READ READ READ for your event. Place well enough and you advance to States.",
    date: "",
    conference: "Regional Conference",
  },
  {
    window: "February - March",
    title: "State registration and rooming",
    detail:
      "If you advanced, State event registration and hotel reservations are both due. Your advisor will tell you when medical forms and fees are due.",
    // State Conference "Deadlines", from
    // patsa.org/conferences_and_events/state_conference/
    date: "March 1, 2027",
    critical: true,
  },
  {
    window: "March - April",
    title: "State early submissions",
    detail:
      "Events with work submitted ahead of States upload it through the pre-submission portal. Miss the window and the entry does not score.",
    // State Conference "Early Submission Window", still TBD on
    // patsa.org/conferences_and_events/state_conference/ as of December 7,
    // 2026. Fill in once posted.
    date: "",
    critical: true,
  },
  {
    window: "April",
    title: "State Conference",
    detail:
      "Four days at Seven Springs. Top finishers here qualify for the National Conference.",
    date: "",
    conference: "State Conference",
  },
  {
    window: "June",
    title: "National Conference",
    detail:
      "The end of the road for the season, and the reason for all of the above.",
    date: "",
    conference: "National Conference",
  },
];
