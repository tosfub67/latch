export type LatchTemplate = {
  id: string;
  name: string;
  description: string;
  html: string;
};

export const STARTER_TEMPLATES: LatchTemplate[] = [
  {
    id: "saas-pricing",
    name: "SaaS Pricing Grid",
    description: "A three-tier pricing grid for a modern software product.",
    html: `<section class="bg-zinc-50 px-6 py-16 sm:px-8">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-2xl text-center">
      <p class="text-sm font-semibold text-indigo-600">Simple, transparent pricing</p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">Plans that grow with you</h2>
      <p class="mt-4 text-zinc-600">Choose the tools your team needs today, with room to scale tomorrow.</p>
    </div>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      <article class="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-semibold text-zinc-900">Starter</h3>
        <p class="mt-2 text-sm text-zinc-600">For individuals getting started.</p>
        <p class="mt-6 text-4xl font-semibold text-zinc-900">$12<span class="text-base font-normal text-zinc-500"> / month</span></p>
        <ul class="mt-6 space-y-3 text-sm text-zinc-600">
          <li>Up to 3 projects</li>
          <li>Core analytics</li>
          <li>Email support</li>
        </ul>
        <button class="mt-8 w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50">Start free trial</button>
      </article>
      <article class="rounded-xl border-2 border-indigo-600 bg-white p-6 shadow-md">
        <p class="text-sm font-semibold text-indigo-600">Most popular</p>
        <h3 class="mt-2 text-lg font-semibold text-zinc-900">Pro</h3>
        <p class="mt-2 text-sm text-zinc-600">For teams building momentum.</p>
        <p class="mt-6 text-4xl font-semibold text-zinc-900">$29<span class="text-base font-normal text-zinc-500"> / month</span></p>
        <ul class="mt-6 space-y-3 text-sm text-zinc-600">
          <li>Unlimited projects</li>
          <li>Advanced analytics</li>
          <li>Priority support</li>
        </ul>
        <button class="mt-8 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">Choose Pro</button>
      </article>
      <article class="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-semibold text-zinc-900">Business</h3>
        <p class="mt-2 text-sm text-zinc-600">For organizations at scale.</p>
        <p class="mt-6 text-4xl font-semibold text-zinc-900">$79<span class="text-base font-normal text-zinc-500"> / month</span></p>
        <ul class="mt-6 space-y-3 text-sm text-zinc-600">
          <li>Everything in Pro</li>
          <li>Team permissions</li>
          <li>Dedicated support</li>
        </ul>
        <button class="mt-8 w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50">Contact sales</button>
      </article>
    </div>
  </div>
</section>`,
  },
  {
    id: "creator-bio-card",
    name: "Creator Bio Card",
    description: "A polished creator profile with stats and clear actions.",
    html: `<article class="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
  <div class="flex items-start gap-4">
    <div class="flex size-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-semibold text-indigo-700" aria-label="Avatar initials">AM</div>
    <div class="min-w-0 flex-1">
      <h2 class="text-lg font-semibold text-zinc-900">Alex Morgan</h2>
      <p class="text-sm text-zinc-500">@alexmorgan · Product designer</p>
    </div>
    <span class="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">Creator</span>
  </div>
  <p class="mt-5 text-sm leading-6 text-zinc-600">Sharing thoughtful design systems, practical workflows, and lessons from building useful products.</p>
  <dl class="mt-6 flex gap-8 border-y border-zinc-100 py-4">
    <div><dt class="text-xs text-zinc-500">Followers</dt><dd class="mt-1 font-semibold text-zinc-900">24.8k</dd></div>
    <div><dt class="text-xs text-zinc-500">Projects</dt><dd class="mt-1 font-semibold text-zinc-900">18</dd></div>
    <div><dt class="text-xs text-zinc-500">Posts</dt><dd class="mt-1 font-semibold text-zinc-900">142</dd></div>
  </dl>
  <div class="mt-5 flex gap-3">
    <button class="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">Follow</button>
    <a class="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50" href="#">View portfolio</a>
  </div>
</article>`,
  },
  {
    id: "hero-banner",
    name: "Hero Banner",
    description: "A focused product hero with paired calls to action.",
    html: `<section class="overflow-hidden bg-white px-6 py-20 sm:px-8">
  <div class="mx-auto max-w-5xl text-center">
    <span class="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">A clearer way to work</span>
    <h1 class="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-6xl">Bring your team's best work into focus.</h1>
    <p class="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600">Plan projects, share decisions, and keep everyone moving in the same direction with one calm, connected workspace.</p>
    <div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
      <a class="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700" href="#">Start your free trial</a>
      <a class="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50" href="#">Talk to our team</a>
    </div>
    <div class="mt-12 flex flex-wrap justify-center gap-3 text-sm text-zinc-600">
      <span class="rounded-full border border-zinc-200 px-4 py-2">Shared project plans</span>
      <span class="rounded-full border border-zinc-200 px-4 py-2">Clear team updates</span>
      <span class="rounded-full border border-zinc-200 px-4 py-2">Flexible workflows</span>
    </div>
  </div>
</section>`,
  },
];
