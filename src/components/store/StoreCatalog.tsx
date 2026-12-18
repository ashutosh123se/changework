"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { COURSES } from "@/data/courses";
import { useSite } from "@/components/providers/SiteProvider";

export function StoreCatalog() {
  const searchParams = useSearchParams();
  const { searchQuery, setSearchQuery } = useSite();

  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setSearchQuery(q);
  }, [searchParams, setSearchQuery]);

  const query = searchQuery.trim().toLowerCase();
  const filteredCourses = query
    ? COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.subtitle.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query)
      )
    : COURSES;

  return (
    <div className="min-h-[520px] bg-white py-12 px-4">
      <div className="mx-auto max-w-[1160px]">
        {query && (
          <div className="mb-6 flex items-center justify-between rounded-md bg-[#EFF5FE] px-4 py-2.5 text-sm text-[#0A0959]">
            <span>
              Showing {filteredCourses.length} result{filteredCourses.length === 1 ? "" : "s"} for{" "}
              <strong>&ldquo;{searchQuery}&rdquo;</strong>
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-semibold text-[#317AE7] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {filteredCourses.length === 0 ? (
          <div className="py-16 text-center text-gray-500">
            <p className="text-base">No courses matched &ldquo;{searchQuery}&rdquo;.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[920px]">
            {filteredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md no-underline"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {course.includedInMembership && (
                    <span className="absolute left-0 top-0 rounded-br-lg bg-[#E45735] px-3 py-1 text-[11px] font-semibold text-white shadow">
                      Included in Membership
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <h2 className="text-[17px] font-medium leading-snug text-[#232228] group-hover:text-[#317AE7] transition-colors">
                    {course.title}
                  </h2>

                  <div className="mt-6">
                    <p className="text-sm text-[#8F95A3]">{course.instructor}</p>
                    <div className="mt-1 flex items-center gap-2 text-base font-medium text-[#317AE7]">
                      <span className="line-through opacity-80">{course.originalPriceFormatted}</span>
                      <span>{course.priceFormatted}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
