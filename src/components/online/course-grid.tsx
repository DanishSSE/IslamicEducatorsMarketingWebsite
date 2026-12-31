import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IconBubble } from "@/components/icon-bubble";
import { Illustration } from "@/components/illustration";
import { ImageLabel } from "@/components/image-label";
import { SectionHeading } from "@/components/section-heading";
import { COURSES, type Course } from "@/constants/courses";
import { onlineMessages } from "@/constants/messages/online";
import { onlineCoursePath } from "@/constants/routes";

const { courses } = onlineMessages;

function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={onlineCoursePath(course.slug)}
      className="group flex flex-col border border-border bg-card shadow-card"
    >
      <Illustration
        image={course.image}
        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 90vw"
        className="h-52"
      >
        <ImageLabel>{course.category}</ImageLabel>
      </Illustration>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[14px] leading-5 font-bold text-accent-ink">
          {course.audience}
        </p>
        <h3 className="mt-2.5 font-serif text-[1.45rem] leading-[1.15] tracking-[-0.035em]">
          {course.title}
        </h3>
        <p className="mt-2.5 text-[17px] leading-7 text-muted-foreground">
          {course.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-[15px] font-bold text-primary">
            {courses.action}
          </span>
          <IconBubble icon={ArrowRight} variant="interactive" />
        </div>
      </div>
    </Link>
  );
}

export function CourseGrid() {
  return (
    <section className="site-wrap section-shell">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow={courses.eyebrow} heading={courses.heading} />
        <p className="max-w-sm text-[17px] leading-8 text-muted-foreground md:pb-1 md:text-right">
          {courses.description}
        </p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {COURSES.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </section>
  );
}
