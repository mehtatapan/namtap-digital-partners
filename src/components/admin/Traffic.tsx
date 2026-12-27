import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

function duration(seconds: number) {
  return Math.floor(seconds / 60).toLocaleString() + "m " + Math.round(seconds % 60) + "s";
}

export function Traffic() {
  const [days, setDays] = useState(30);
  const [sort, setSort] = useState<"views"|"seconds"|"enquiries">("views");
  const report = useQuery({
    queryKey: ["admin", "traffic", days],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("site_report", { days_back: days });
      if (error) throw error;
      return data;
    },
  });
  const rows = [...(report.data ?? [])].sort((a,b) => b[sort] - a[sort]);
  const sum = (key: "views"|"seconds"|"enquiries"|"visits"|"actions") => rows.reduce((n,row) => n + Number(row[key]),0);
  return <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold">Website analytics</h1>
      <div className="flex gap-3">
        <select className="rounded-lg border bg-background px-3" aria-label="Report period" value={days} onChange={e => setDays(Number(e.target.value))}>
          {[1,7,30,90].map(n => <option key={n} value={n}>{n === 1 ? "Today" : "Last " + n + " days"}</option>)}
        </select>
        <Button variant="outline" disabled={report.isFetching} onClick={() => report.refetch()}>Refresh</Button>
      </div>
    </div>
    <p className="text-sm text-muted-foreground">UTC dates include today. Only visitors who accept analytics are counted. A visit starts in a tab or after 30 minutes of inactivity. Visible time counts time in the foreground. See Enquiries for all saved requests.</p>
    {report.isError ? <p role="alert">The report could not be loaded. Try refreshing.</p>
      : report.isPending ? <p role="status">Loading report…</p>
      : rows.length === 0 ? <p>No consented activity in this period.</p>
      : <>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries({"Visits":sum("visits"),"Page views":sum("views"),"Visible time":duration(sum("seconds")),"Contact clicks":sum("actions"),"Enquiries":sum("enquiries")}).map(([label,total]) =>
            <div key={label} className="rounded-xl border bg-card p-5"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-2 text-2xl font-semibold">{total.toLocaleString()}</dd></div>)}
        </dl>
        <label className="flex items-center gap-3 text-sm font-medium">Sort pages by
          <select className="rounded-md border bg-background p-2" value={sort} onChange={e => setSort(e.target.value as typeof sort)}>
            <option value="views">Page views</option><option value="seconds">Visible time</option><option value="enquiries">Enquiries</option>
          </select>
        </label>
        <div className="overflow-auto rounded-xl border bg-card">
          <table className="w-full whitespace-nowrap text-right text-sm">
            <thead><tr className="border-b"><th className="p-4 text-left">Page</th>{["Entries","Views","Visible time","Avg. per view","Contact clicks","Enquiries"].map(v => <th className="p-4" key={v}>{v}</th>)}</tr></thead>
            <tbody>{rows.map(r => <tr className="border-b last:border-0" key={r.page}>
              <th scope="row" className="p-4 text-left font-medium">{r.page}</th>
              {[r.visits,r.views,duration(r.seconds),r.views ? duration(Math.round(r.seconds/r.views)) : "—",r.actions,r.enquiries].map((value,i) => <td key={i} className="p-4">{value}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </>}
  </section>;
}
