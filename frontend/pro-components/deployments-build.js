// Module 392338
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(271645),
    n = e.i(872289);
  e.i(866237);
  var i = e.i(682498);
  e.s([
    "DeploymentsBuildPreview",
    0,
    function () {
      let [e, r] = (0, s.useState)("success");
      return (0, t.jsxs)("div", {
        className: "flex w-full flex-col items-center gap-4 px-4 py-10",
        children: [
          (0, t.jsx)(n.Tabs, {
            value: e,
            onValueChange: (e) => r(e),
            variant: "pill",
            children: (0, t.jsxs)(n.TabsList, {
              "aria-label": "Build outcome",
              children: [
                (0, t.jsx)(n.TabsTrigger, {
                  value: "success",
                  className: "text-xs",
                  children: "Success",
                }),
                (0, t.jsx)(n.TabsTrigger, {
                  value: "error",
                  className: "text-xs",
                  children: "Error",
                }),
              ],
            }),
          }),
          (0, t.jsx)(i.DeploymentBuild, { scenario: e }),
        ],
      });
    },
  ]);
}
