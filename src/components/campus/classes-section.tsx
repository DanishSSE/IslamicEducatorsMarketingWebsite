import { Camera } from "lucide-react";
import { ComingSoonBox } from "@/components/coming-soon-box";
import { SectionHeading } from "@/components/section-heading";
import { campusMessages } from "@/constants/messages/campus";

const { classes } = campusMessages;

const COLUMN_CLASS = "px-3 py-4 text-[14px] font-bold text-accent-ink sm:px-6";

function ClassesTable() {
  return (
    <table className="w-full self-start border border-border bg-card text-left shadow-card">
      <caption className="sr-only">{classes.tableName}</caption>
      <thead>
        <tr className="border-b border-border bg-surface">
          <th scope="col" className={`w-[36%] ${COLUMN_CLASS}`}>
            {classes.columns.stage}
          </th>
          <th scope="col" className={COLUMN_CLASS}>
            {classes.columns.detail}
          </th>
        </tr>
      </thead>
      <tbody className="text-[17px] leading-7">
        {classes.rows.map((row) => (
          <tr
            key={row.title}
            className="border-b border-border last:border-b-0 hover:bg-surface/60"
          >
            <th
              scope="row"
              className="px-3 py-5 align-top font-bold sm:px-6"
            >
              {row.title}
            </th>
            <td className="px-3 py-5 text-muted-foreground sm:px-6">
              {row.detail}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ClassesSection() {
  return (
    <section className="site-wrap section-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
      <div>
        <SectionHeading
          eyebrow={classes.eyebrow}
          heading={classes.heading}
          description={classes.description}
        />
        <ComingSoonBox icon={Camera} {...classes.photo} className="mt-8" />
      </div>
      <ClassesTable />
    </section>
  );
}
