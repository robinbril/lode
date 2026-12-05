// Module 348104
{
  ("use strict");
  var r = e.i(843476);
  e.i(990615);
  var i = e.i(246547);
  let a = [
    {
      id: "pro",
      name: "Pro",
      monthly: 11,
      yearly: 8,
      heading: "For individuals and indie hackers.",
      description: "Ship faster with every premium component.",
      features: [
        "Everything in Free",
        "All premium components",
        "Copy-paste source",
        "Private registry access",
        "New components monthly",
        "Standard support",
      ],
    },
    {
      id: "max",
      name: "Max",
      monthly: 24,
      yearly: 18,
      heading: "For growing product teams.",
      description: "Shared access and team workflows.",
      features: [
        "Everything in Pro",
        "Up to 10 team seats",
        "Figma sync",
        "Priority support",
        "Early access drops",
        "Expanded license",
      ],
    },
    {
      id: "ultra",
      name: "Ultra",
      monthly: 49,
      yearly: 39,
      heading: "For studios at scale.",
      description: "Full ownership and dedicated help.",
      features: [
        "Everything in Max",
        "Unlimited seats",
        "SSO & SCIM",
        "Source ownership",
        "Dedicated support",
        "Custom components",
      ],
    },
  ];
  e.s([
    "PricingUpgradePanelPreview",
    0,
    function () {
      return (0, r.jsx)("div", {
        className: "w-full max-w-5xl px-4",
        children: (0, r.jsx)(i.UpgradePanel, { productName: "beUI", plans: a }),
      });
    },
  ]);
}
