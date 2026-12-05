// Module 350572
{
  ("use strict");
  var t = e.i(843476);
  e.i(990615);
  var n = e.i(752667);
  let i = [
      { events: "3", monthly: 19 },
      { events: "5", monthly: 29 },
      { events: "10", monthly: 49 },
      { events: "25", monthly: 89 },
      { events: "50", monthly: 149 },
      { events: "100", monthly: 249 },
      { events: "250", monthly: 449 },
      { events: "500", monthly: 749 },
      { events: "1000", monthly: 1290 },
    ],
    s = [
      "All premium components & blocks",
      "Copy-paste source access",
      "Private registry access",
      "New components every month",
      "Figma kit & design tokens",
      "TypeScript & Tailwind v4 ready",
      "Priority email support",
    ];
  e.s([
    "PricingUsageSliderPreview",
    0,
    function () {
      return (0, t.jsx)("div", {
        className: "w-full max-w-xl px-4",
        children: (0, t.jsx)(n.UsageSliderPricing, {
          tiers: i,
          defaultTierIndex: 4,
          unit: "seats",
          features: s,
          cta: {
            label: "Start 3-day free trial",
            href: "#",
            note: "No credit card required. Cancel anytime.",
          },
        }),
      });
    },
  ]);
}
