// Module 278667
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(271645),
    r = e.i(984396),
    s = e.i(647163);
  let i = ["Maya", "Noah", "Lena", "Eli", "Ava", "Jon", "Nora", "Milo"],
    n = [
      "Bennett",
      "Williams",
      "Ortiz",
      "Thompson",
      "Robinson",
      "Bell",
      "Kim",
      "Carter",
    ],
    l = ["Starter", "Pro", "Business"],
    o = ["Active", "Trial", "Paused"],
    d = {
      Active: "bg-primary/10 text-foreground",
      Trial: "bg-muted text-foreground",
      Paused: "border border-border bg-background text-muted-foreground",
    };
  e.s([
    "DataTablePaginationPreview",
    0,
    function () {
      let e = (0, a.useMemo)(
          () =>
            (function (e = 237) {
              return Array.from({ length: e }, (e, t) => {
                let a = i[t % i.length],
                  r = n[(5 * t + Math.floor(t / 8)) % 8];
                return {
                  id: `subscription-${t + 1}`,
                  customer: `${a} ${r}`,
                  email: `${a}.${r}${t + 1}@example.com`.toLowerCase(),
                  plan: l[(2 * t) % l.length],
                  status: o[(5 * t) % o.length],
                  seats: 1 + ((7 * t) % 48),
                  revenue: 29 + ((47 * t) % 1970),
                };
              });
            })(),
          [],
        ),
        c = (0, a.useMemo)(
          () => [
            {
              key: "customer",
              header: "Customer",
              sortable: !0,
              width: "34%",
              cell: (e) =>
                (0, t.jsxs)("div", {
                  className: "min-w-0",
                  children: [
                    (0, t.jsx)("p", {
                      className: "truncate font-medium",
                      children: e.customer,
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
              width: "17%",
            },
            {
              key: "status",
              header: "Status",
              sortable: !0,
              align: "center",
              width: "18%",
              cell: (e) =>
                (0, t.jsx)("span", {
                  className: (0, s.cn)(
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
              width: "13%",
              cell: (e) =>
                (0, t.jsx)("span", {
                  className: "tabular-nums",
                  children: e.seats,
                }),
            },
            {
              key: "revenue",
              header: "MRR",
              sortable: !0,
              align: "right",
              width: "18%",
              cell: (e) =>
                (0, t.jsxs)("span", {
                  className: "font-medium tabular-nums",
                  children: ["$", e.revenue.toLocaleString()],
                }),
            },
          ],
          [],
        );
      return (0, t.jsx)(r.PaginatedDataTable, {
        data: e,
        columns: c,
        getRowId: (e) => e.id,
        defaultSort: { key: "revenue", direction: "desc" },
        defaultPageSize: 10,
        pageSizeOptions: [10, 25, 50],
        rowHeight: 56,
        className: "rounded-xl",
        tableClassName: "[&_thead]:bg-muted/25",
      });
    },
  ]);
}
