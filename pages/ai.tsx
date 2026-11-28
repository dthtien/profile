import Head from "next/head";
import type { NextPage } from "next";

const bookingUrl = "https://calendar.app.google/6HTB76J2CzBEBun4A";

const features = [
  {
    name: "Reply drafting",
    detail:
      "Staff or users get a suggested reply to a message, ticket or review, in your tone, ready to edit.",
  },
  {
    name: "Rewrite and tone",
    detail:
      "A button that fixes grammar or rewrites text as formal, friendly or shorter, inside your own text fields.",
  },
  {
    name: "Translate in place",
    detail: "Users write in one language and send in another.",
  },
  {
    name: "Ask your content",
    detail:
      "A search box that answers from your help pages or product data and shows where the answer came from.",
  },
];

const steps = [
  {
    when: "Day 1 to 2",
    detail:
      "A 45 minute call, then a one-page scope you sign off. If the feature does not fit two weeks, I say so before you pay.",
  },
  {
    when: "Day 3 to 10",
    detail:
      "The feature is built against your staging environment, with a small backend service that calls the AI model.",
  },
  {
    when: "Day 11 to 14",
    detail:
      "Launch and handover: a short runbook, a cost estimate per 1,000 uses, and a plain list of what the feature will not do.",
  },
];

const proof = [
  {
    title: "Privacy by design",
    detail:
      "The server does not store the text people type and filters it out of logs. AI is switched off in password, email, URL, number, one-time-code and card fields.",
  },
  {
    title: "No account needed",
    detail: "People get value without signing up.",
  },
  {
    title: "App Store review",
    detail: "An app that sends text to an AI service passed Apple's review.",
  },
  {
    title: "Cost control",
    detail:
      "It runs on a small, low-cost model with limits on how much text is sent.",
  },
];

const pricing = [
  {
    item: "A$1,500 setup",
    detail:
      "Scope, build, testing on your staging environment, launch and handover.",
  },
  {
    item: "A$100 a month",
    detail:
      "Hosting of the small backend service, monitoring, AI model updates and small fixes.",
  },
  {
    item: "AI usage",
    detail:
      "Billed at cost, with a monthly cap you set. You see the estimate before launch.",
  },
  {
    item: "Leaving",
    detail:
      "Cancel the monthly plan any time. You get the code and can run it yourself.",
  },
];

const limits = [
  {
    title: "Not a custom-trained model.",
    detail:
      "I use a commercial AI service through its API, and I tell you which one and what it costs.",
  },
  {
    title: "Not open-ended consulting.",
    detail: "One feature, one price. More work is quoted separately.",
  },
  {
    title: "Not a promise of accuracy.",
    detail:
      "AI output can be wrong, so the feature is designed for a person to check or edit it.",
  },
];

const BookButton = () => (
  <a
    href={bookingUrl}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
  >
    Book a 45 minute call
  </a>
);

const AiFeaturePage: NextPage = () => (
  <>
    <Head>
      <title>An AI assistant inside your app, in two weeks | Dau The Tien</title>
      <meta
        name="description"
        content="One AI feature added to your existing app or website in two weeks. A$1,500 setup, then A$100 a month. Built in Melbourne by the developer of GKeyboard."
      />
    </Head>
    <main className="mt-10 mx-auto max-w-4xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:px-8">
      <p className="text-sm font-semibold tracking-wide uppercase text-indigo-600">
        Fixed scope · Melbourne, VIC · ABN registered
      </p>
      <h1 className="mt-2 text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl">
        An AI assistant inside your app,{" "}
        <span className="text-indigo-600">in two weeks.</span>
      </h1>
      <p className="mt-4 text-lg text-gray-500 sm:text-xl">
        You already have an app or a website that customers use. I add one AI
        feature to it that works in production. Not a demo, not a slide deck.
      </p>
      <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2">
        <p className="text-3xl font-extrabold text-gray-900">
          A$1,500{" "}
          <span className="text-base font-medium text-gray-500">setup</span>
        </p>
        <p className="text-3xl font-extrabold text-gray-900">
          A$100{" "}
          <span className="text-base font-medium text-gray-500">
            a month after launch
          </span>
        </p>
      </div>
      <div className="mt-6">
        <BookButton />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Pick one feature</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="p-5 border rounded-lg shadow-sm bg-white"
            >
              <h3 className="text-base font-semibold text-gray-900">
                {feature.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{feature.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">
          Two weeks, start to handover
        </h2>
        <div className="mt-4 bg-white shadow overflow-hidden sm:rounded-lg">
          {steps.map((step) => (
            <div
              key={step.when}
              className="px-6 py-4 even:bg-white odd:bg-slate-50 sm:grid sm:grid-cols-4 sm:gap-4"
            >
              <p className="text-sm font-semibold text-indigo-600">
                {step.when}
              </p>
              <p className="mt-1 text-sm text-gray-700 sm:mt-0 sm:col-span-3">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-lg bg-indigo-700 px-6 py-8 text-white">
        <h2 className="text-2xl font-bold">I have shipped this before</h2>
        <p className="mt-3 text-indigo-100">
          I built{" "}
          <a
            href="https://gkeyboard.ozvfy.com/"
            target="_blank"
            rel="noreferrer"
            className="underline text-white"
          >
            GKeyboard
          </a>
          , an AI writing keyboard that is live on the App Store. It fixes
          grammar, rewrites in a chosen tone and translates as you type.
          Building it meant solving the problems your feature will have:
        </p>
        <ul className="mt-4 space-y-3">
          {proof.map((point) => (
            <li key={point.title} className="text-sm text-indigo-100">
              <span className="font-semibold text-white">{point.title}.</span>{" "}
              {point.detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">
          What the price covers
        </h2>
        <div className="mt-4 bg-white shadow overflow-hidden sm:rounded-lg">
          {pricing.map((row) => (
            <div
              key={row.item}
              className="px-6 py-4 even:bg-white odd:bg-slate-50 sm:grid sm:grid-cols-4 sm:gap-4"
            >
              <p className="text-sm font-semibold text-gray-900">{row.item}</p>
              <p className="mt-1 text-sm text-gray-700 sm:mt-0 sm:col-span-3">
                {row.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">What this is not</h2>
        <ul className="mt-4 space-y-3">
          {limits.map((limit) => (
            <li key={limit.title} className="text-sm text-gray-700">
              <span className="font-semibold text-gray-900">{limit.title}</span>{" "}
              {limit.detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold text-gray-900">Start here</h2>
        <p className="mt-2 text-gray-500">
          Book a call and bring a link to your app and the feature you have in
          mind.
        </p>
        <div className="mt-5">
          <BookButton />
        </div>
      </section>
    </main>
  </>
);

export default AiFeaturePage;
