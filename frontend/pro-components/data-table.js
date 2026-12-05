// Module 195381
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(271645);
  e.i(301704);
  var s = e.i(222343),
    r = e.i(647163);
  let n = ["Maya", "Jon", "Lena", "Milo", "Ava", "Noah", "Nora", "Eli"],
    l = [
      "Bennett",
      "Bell",
      "Ortiz",
      "Carter",
      "Robinson",
      "Williams",
      "Kim",
      "Thompson",
    ],
    i = ["Starter", "Pro", "Business"],
    o = ["Active", "Trial", "Paused"],
    d = {
      Active: "bg-primary text-primary-foreground",
      Trial: "bg-muted text-foreground",
      Paused: "border border-border bg-background text-muted-foreground",
    };
  e.s([
    "DataTablePreview",
    0,
    function () {
      let e = (0, a.useMemo)(
          () =>
            Array.from({ length: 1e4 }, (e, t) => {
              let a = n[t % n.length],
                s = l[(5 * t) % l.length];
              return {
                id: `customer-${t + 1}`,
                name: `${a} ${s}`,
                email: `${a}.${s}${t + 1}@example.com`.toLowerCase(),
                plan: i[t % i.length],
                status: o[(2 * t) % o.length],
                seats: 1 + ((3 * t) % 24),
                spend: 29 + ((47 * t) % 1970),
              };
            }),
          [],
        ),
        [u, c] = (0, a.useState)([]),
        m = (0, a.useMemo)(
          () => [
            {
              key: "name",
              header: "Customer",
              sortable: !0,
              width: "38%",
              cell: (e) =>
                (0, t.jsxs)("div", {
                  className: "min-w-0",
                  children: [
                    (0, t.jsx)("p", {
                      className: "truncate font-medium",
                      children: e.name,
                    }),
                    (0, t.jsx)("p", {
                      className: "truncate text-muted-foreground text-xs",
                      children: e.email,
                    }),
                  ],
                }),
            },
            {
              key: "plan",
              header: "Plan",
              sortable: !0,
              align: "center",
              width: "130px",
            },
            {
              key: "status",
              header: "Status",
              sortable: !0,
              align: "center",
              width: "130px",
              cell: (e) =>
                (0, t.jsx)("span", {
                  className: (0, r.cn)(
                    "inline-flex rounded-full px-2.5 py-1 font-medium text-xs",
                    d[e.status],
                  ),
                  children: e.status,
                }),
            },
            {
              key: "seats",
              header: "Seats",
              sortable: !0,
              align: "center",
              width: "100px",
              cell: (e) =>
                (0, t.jsx)("span", {
                  className: "tabular-nums",
                  children: e.seats,
                }),
            },
            {
              key: "spend",
              header: "Spend",
              sortable: !0,
              align: "right",
              width: "120px",
              cell: (e) =>
                (0, t.jsxs)("span", {
                  className: "font-medium tabular-nums",
                  children: ["$", e.spend.toLocaleString()],
                }),
            },
          ],
          [],
        );
      return (0, t.jsx)(s.DataTable, {
        data: e,
        columns: m,
        getRowId: (e) => e.id,
        selectable: !0,
        selectedRowIds: u,
        onSelectionChange: c,
        defaultSort: { key: "spend", direction: "desc" },
        height: 448,
        rowHeight: 60,
        className: "rounded-xl",
      });
    },
  ]);
}
