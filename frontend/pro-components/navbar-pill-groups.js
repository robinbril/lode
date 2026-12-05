// Module 573371
{
  ("use strict");
  var i = e.i(843476),
    r = e.i(579616);
  let t = [
    {
      id: "product",
      label: "Product",
      groups: [
        {
          title: "Workspace",
          links: [
            { label: "Projects", href: "#projects" },
            { label: "Documents", href: "#documents" },
            { label: "Collaboration", href: "#collaboration" },
          ],
        },
        {
          title: "Make it yours",
          links: [
            { label: "Integrations", href: "#integrations" },
            { label: "Automations", href: "#automations" },
            { label: "Enterprise", href: "#enterprise" },
          ],
        },
      ],
    },
    {
      id: "resources",
      label: "Resources",
      groups: [
        {
          title: "Learn",
          links: [
            { label: "Guides", href: "#guides" },
            { label: "Customer stories", href: "#stories" },
            { label: "Journal", href: "#journal" },
          ],
        },
        {
          title: "Build",
          links: [
            { label: "Documentation", href: "#docs" },
            { label: "Templates", href: "#templates" },
            { label: "What’s new", href: "#updates" },
          ],
        },
      ],
    },
    { id: "pricing", label: "Pricing", href: "#pricing" },
    { id: "download", label: "Download", href: "#download" },
  ];
  e.s([
    "NavbarPillGroups",
    0,
    function ({
      items: e = t,
      signUp: l = { label: "Sign up", href: "#signup" },
      ...n
    }) {
      return (0, i.jsx)(r.NavbarMegaMenu, {
        ...n,
        items: e,
        signUp: l,
        layout: "pill-groups",
      });
    },
  ]);
}
