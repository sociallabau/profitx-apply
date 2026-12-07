// Booking rules. These mirror `funnel.booking` in profitx-funnel/src/config/funnel.ts so both
// funnels offer the same Gameplan Call times from the same Google Calendar. If you change
// them there, change them here too.
module.exports = {
  timezone: "Australia/Brisbane",
  utcOffset: "+10:00", // Gold Coast has no daylight saving, so a fixed offset is safe
  days: [1, 2, 3, 4, 5], // Mon-Fri
  // Call times are only offered inside these windows (Brisbane time). A call must finish by the window's end.
  windows: [
    { start: "07:00", end: "08:00" },
    { start: "16:00", end: "18:00" },
  ],
  slotMinutes: 20,
  bufferMinutes: 10, // 20-min call + 10-min gap = times on the hour and half-hour
  daysAhead: 3,
  spotsPerDay: { min: 2, max: 4 },
  // Each offered time is nudged by one of these many minutes (a different one each day), so it isn't always :00 / :30. The start must stay inside a window; the call can run past its end.
  jitterMinutes: [-20, -15, -10, -5, 5, 10, 15, 20],
  extraTimes: [], // optional one-off start times outside the windows, e.g. ["19:30"]
  minNoticeHours: 2,
  // One-off days where every free slot in the window is offered (no 2-4 daily pick, no extra times).
  openDays: [
    { date: "2026-11-13", start: "07:45", end: "16:00" },
    { date: "2026-11-16", start: "07:45", end: "16:00" },
  ],
  callTitle: "Gameplan Call",
  // Never offered, even if the calendar is clear. days: 0 Sun ... 6 Sat. `from` + `everyWeeks` = fortnightly etc.
  blocked: [
    { days: [2], start: "07:30", end: "08:30" },
    { days: [3], start: "07:00", end: "09:00", from: "2026-09-30", everyWeeks: 2 },
  ],

  // Revenue answers that can't book a call (the page shows them a different message instead of the calendar).
  noBooking: ["under-3k"],

  // Revenue answers that get a call ($10K+ a month, same cut-off as the workshop funnel).
  qualified: ["10k-20k", "20k-50k", "50k-plus"],

  // Same wording as `funnel.revenueOptions` / `funnel.bookingQuestions` in profitx-funnel, so both
  // funnels send Kit the same values. Kit field names on the right of each map's use in api/*.js.
  labels: {
    revenue: { "under-3k": "Just starting / under $3K", "3k-10k": "$3K-$10K", "10k-20k": "$10K-$20K", "20k-50k": "$20K-$50K", "50k-plus": "$50K+" },
    work: { "real-estate": "Real Estate/Buyers Agents", construction: "Construction & Trades", "personal-brands": "Personal Brands", automotive: "Automotive", weddings: "Weddings / Commercial", corporate: "Corporate / Events" },
    blocker: { offer: "Offer / competing on price, one-off jobs", clients: "Getting clients consistently", delivery: "Delivery: I'm the bottleneck, no team", retainers: "Retainers don't stick or scale", "not-sure": "Not sure, that's why I'm booking" },
    leads: { referrals: "Referrals / word of mouth", organic: "Organic social", "paid-ads": "Paid ads", cold: "Cold outreach", repeat: "Repeat clients", none: "No steady source" },
    goal: { "10k-20k": "$10K-$20K", "20k-50k": "$20K-$50K", "50k-85k": "$50K-$85K ($1M a year)", "85k-plus": "$85K+" },
    urgency: { now: "Now, ready to invest", soon: "In the next 1-3 months", exploring: "Just exploring" },
  },
};
