const queue = [
  { name: "Customer", note: "Order not received", tag: "Active order", on: true },
  { name: "Courier", note: "Cannot reach customer", tag: "Active order", on: false },
  { name: "Store", note: "Menu item update", tag: "General", on: false },
];

/** Drawn layout with sample text. Not a screenshot: no real agents, customers, or orders. */
export function LiveChatMockup() {
  return (
    <div className="grid bg-card-elevated text-sm md:grid-cols-[16rem_1fr_14rem]" aria-hidden>
      <div className="border-b border-border p-5 md:border-b-0 md:border-r">
        <p className="mb-4 text-xs text-muted">Inbox</p>
        <div className="space-y-2">
          {queue.map((c) => (
            <div
              key={c.name}
              className={`rounded-sm border p-3 ${c.on ? "border-accent/50 bg-accent-soft" : "border-border"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">{c.name}</span>
                <span className="text-[11px] text-accent">{c.tag}</span>
              </div>
              <p className="mt-1 text-xs text-muted">{c.note}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-8 p-5">
        <div className="space-y-3">
          <p className="w-fit max-w-[80%] rounded-sm bg-border px-3 py-2 text-foreground">
            My order has not arrived yet.
          </p>
          <p className="ml-auto w-fit max-w-[80%] rounded-sm bg-accent px-3 py-2 text-background">
            Let me check with the courier now.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-muted">
          <span className="rounded-sm border border-border px-2 py-1">Quick reply: delay</span>
          <span className="rounded-sm border border-border px-2 py-1">Quick reply: refund</span>
        </div>
      </div>
      <div className="border-t border-border p-5 md:border-l md:border-t-0">
        <p className="mb-4 text-xs text-muted">Order details</p>
        <ul className="space-y-2 text-foreground/90">
          <li>Status: on the way</li>
          <li>Priority: high</li>
          <li>Routed by: workload</li>
        </ul>
      </div>
    </div>
  );
}
