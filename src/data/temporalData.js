export const temporalData = {
  id: "temporal",
  title: "Temporal API",
  subtitle: "Modern Date & Time in JS",
  description: "The Temporal API is a modern replacement for Date, providing unambiguous, immutable, and timezone-aware date/time handling.",
  icon: "⏱️",

  intro: `The Temporal API (Stage 3 proposal, available via polyfill) solves every problem with the legacy Date object: mutability, inconsistent timezone handling, no duration arithmetic, and confusing month indexing.`,

  keyTypes: [
    {
      name: "Temporal.Now",
      desc: "Get current date/time in various formats.",
      code: `Temporal.Now.instant();       // exact moment (like Date.now())\nTemporal.Now.zonedDateTimeISO(); // with local timezone\nTemporal.Now.plainDateISO();     // local calendar date\nTemporal.Now.plainTimeISO();     // local clock time`,
    },
    {
      name: "Temporal.PlainDate",
      desc: "A calendar date without time or timezone.",
      code: `const date = Temporal.PlainDate.from("2024-03-15");\ndate.year;    // 2024\ndate.month;   // 3\ndate.day;     // 15\n\n// Arithmetic\nconst nextWeek = date.add({ days: 7 });\nconst diff = date.until(nextWeek); // P7D duration`,
    },
    {
      name: "Temporal.PlainTime",
      desc: "A wall-clock time without date or timezone.",
      code: `const t = Temporal.PlainTime.from("14:30:00");\nt.hour;   // 14\nt.minute; // 30\n\nconst later = t.add({ hours: 2 }); // 16:30:00`,
    },
    {
      name: "Temporal.PlainDateTime",
      desc: "A calendar date and time without timezone.",
      code: `const dt = Temporal.PlainDateTime.from("2024-03-15T14:30:00");\ndt.toPlainDate(); // 2024-03-15\ndt.toPlainTime(); // 14:30:00`,
    },
    {
      name: "Temporal.ZonedDateTime",
      desc: "A date/time with timezone — the richest type.",
      code: `const zdt = Temporal.ZonedDateTime.from({\n  year: 2024, month: 3, day: 15,\n  hour: 14, minute: 30,\n  timeZone: "America/New_York"\n});\nzdt.toString();\n// 2024-03-15T14:30:00-04:00[America/New_York]`,
    },
    {
      name: "Temporal.Duration",
      desc: "Represents a span of time.",
      code: `const dur = Temporal.Duration.from({ hours: 2, minutes: 30 });\ndur.total({ unit: "minutes" }); // 150\n\n// Arithmetic\nconst d1 = Temporal.PlainDate.from("2024-01-01");\nconst d2 = Temporal.PlainDate.from("2024-12-31");\nd1.until(d2, { largestUnit: "months" }); // P11M30D`,
    },
    {
      name: "Temporal.Instant",
      desc: "An exact point in time (like a timestamp).",
      code: `const now = Temporal.Now.instant();\nnow.epochMilliseconds; // like Date.now()\n\n// From legacy Date\nTemporal.Instant.fromEpochMilliseconds(Date.now());`,
    },
    {
      name: "Temporal.TimeZone",
      desc: "Represent and convert between timezones.",
      code: `const tz = Temporal.TimeZone.from("Asia/Tokyo");\ntz.getInstantFor(plainDateTime);\ntz.getPlainDateTimeFor(instant);`,
    },
  ],

  useCases: [
    { title: "Countdown timer", code: `const now = Temporal.Now.plainDateTimeISO();\nconst event = Temporal.PlainDateTime.from("2025-01-01T00:00:00");\nconst diff = now.until(event, { largestUnit: "days" });\n// diff.days, diff.hours, diff.minutes` },
    { title: "Scheduling across timezones", code: `const meeting = Temporal.ZonedDateTime.from({\n  ...datetime, timeZone: "America/New_York"\n});\nconst inTokyo = meeting.withTimeZone("Asia/Tokyo");` },
    { title: "Date range picker", code: `const start = Temporal.PlainDate.from(startInput);\nconst end = Temporal.PlainDate.from(endInput);\nconst days = start.until(end).days;` },
    { title: "Age calculator", code: `const dob = Temporal.PlainDate.from(birthdate);\nconst today = Temporal.Now.plainDateISO();\nconst age = dob.until(today, { largestUnit: "years" }).years;` },
    { title: "Calendar grid generation", code: `const month = Temporal.PlainYearMonth.from("2024-03");\nconst first = month.toPlainDate({ day: 1 });\nconst days = Array.from({ length: month.daysInMonth },\n  (_, i) => first.add({ days: i }));` },
  ],

  vsLegacyDate: [
    { feature: "Mutability", date: "Mutable (bad)", temporal: "Immutable ✓" },
    { feature: "Timezone", date: "Local only (confusing)", temporal: "Full IANA support ✓" },
    { feature: "Month indexing", date: "0-indexed (month 0 = Jan)", temporal: "1-indexed ✓" },
    { feature: "Duration arithmetic", date: "Manual only", temporal: "Built-in ✓" },
    { feature: "Calendar systems", date: "Gregorian only", temporal: "Multiple calendars ✓" },
    { feature: "Comparison", date: ".getTime() needed", temporal: "Temporal.compare() ✓" },
  ],
};
