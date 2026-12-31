import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { CourseFacts } from "@/components/online/course-facts";
import { TrialClassSection } from "@/components/online/trial-class-section";
import { PageHero } from "@/components/page-hero";
import { COURSES, findCourse } from "@/constants/courses";
import { pageMetadata } from "@/lib/page-metadata";

type CoursePageProps = PageProps<"/online/[slug]">;

/** Only the courses listed have a page; any other address is not found. */
export const dynamicParams = false;

export const generateStaticParams = () => COURSES.map(({ slug }) => ({ slug }));

async function getCourse(params: CoursePageProps["params"]) {
  const { slug } = await params;
  return findCourse(slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  return pageMetadata(await getCourse(params));
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = await getCourse(params);

  return (
    <>
      <PageHero
        heading={{ lead: course.title }}
        description={course.tagline}
      />
      <CourseFacts course={course} />
      <TrialClassSection courseTitle={course.title} />
      <ClosingCta />
    </>
  );
}
