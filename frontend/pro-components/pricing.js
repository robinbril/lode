// Module 173905
{
  ("use strict");
  var t = e.i(843476);
  e.i(990615);
  var i = e.i(576876);
  let r = [
    {
      id: "starter",
      name: "Starter",
      tagline: "Everything to ship your first agent.",
      price: { monthly: 0, annual: 0 },
      priceLabel: "Free",
      billingNote: "No card required",
      cta: { label: "Start free", href: "#" },
      features: [
        "1 project",
        "Community models",
        "5k requests / month",
        "Community support",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      tagline: "For teams building production agents.",
      price: { monthly: 30, annual: 24 },
      priceSuffix: "/ month",
      discount: "20%",
      featured: !0,
      highlight: "Best value",
      cta: { label: "Get started", href: "#" },
      features: [
        "Unlimited projects",
        "Frontier models",
        "250k requests / month",
        "Priority support",
        "Usage analytics",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      tagline: "Security, scale, and dedicated help.",
      price: { monthly: 0, annual: 0 },
      priceLabel: "Custom",
      billingNote: "Volume pricing for your org",
      cta: { label: "Contact sales", href: "#" },
      features: [
        "Everything in Pro",
        "SSO & SCIM",
        "Dedicated infra",
        "SLA & onboarding",
      ],
    },
  ];
  e.s([
    "PricingPreview",
    0,
    function () {
      return (0, t.jsx)("div", {
        className: "w-full max-w-6xl",
        children: (0, t.jsx)(i.PricingSection, {
          eyebrow: "Pricing",
          title: "Pricing that scales with your agents",
          description:
            "Start free, then pay only for the throughput you ship. Switch billing anytime.",
          plans: r,
          footnote: "Prices in USD. Annual billing is charged yearly.",
        }),
      });
    },
  ]);
}
