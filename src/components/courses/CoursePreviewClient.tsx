"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CourseItem, CourseLesson } from "@/data/courses";

export function CoursePreviewClient({ course }: { course: CourseItem }) {
  const allLessons = useMemo(() => {
    const list: { chapterTitle: string; lesson: CourseLesson }[] = [];
    for (const ch of course.syllabus) {
      for (const lesson of ch.lessons) {
        list.push({ chapterTitle: ch.title, lesson });
      }
    }
    return list;
  }, [course]);

  const initialPreview =
    allLessons.find((x) => x.lesson.previewable) || allLessons[0];

  const [activeLessonId, setActiveLessonId] = useState(initialPreview?.lesson.id || "");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    course.syllabus.forEach((ch, idx) => {
      if (idx === 0 || ch.lessons.some((l) => l.previewable)) {
        map[ch.number] = true;
      }
    });
    return map;
  });

  const activeIndex = allLessons.findIndex((x) => x.lesson.id === activeLessonId);
  const activeEntry = allLessons[activeIndex >= 0 ? activeIndex : 0];
  const prevEntry = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextEntry = activeIndex >= 0 && activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  return (
    <div className="flex min-h-screen bg-white text-[#232228]">
      {/* Left Curriculum Sidebar */}
      {sidebarOpen && (
        <aside className="w-[300px] shrink-0 border-r border-gray-200 bg-[#F9FAFB] overflow-y-auto max-h-screen">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2939] hover:text-[#317AE7]"
              aria-label="Back to course"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Back to Course</span>
            </Link>
          </div>

          <div className="divide-y divide-gray-200">
            {course.syllabus.map((chapter) => {
              const isOpen = !!openChapters[chapter.number];
              return (
                <div key={chapter.number}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenChapters((prev) => ({
                        ...prev,
                        [chapter.number]: !prev[chapter.number],
                      }))
                    }
                    className="flex w-full items-center gap-2.5 px-4 py-3.5 text-left text-xs font-semibold text-[#1D2939] hover:bg-gray-100"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                    <span>{chapter.title}</span>
                  </button>

                  {isOpen && (
                    <ul className="pb-2">
                      {chapter.lessons.map((lesson) => {
                        const isActive = lesson.id === activeEntry?.lesson.id;
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => setActiveLessonId(lesson.id)}
                              className={`flex w-full items-start gap-2.5 px-5 py-2.5 text-left text-xs transition-colors ${
                                isActive
                                  ? "bg-white font-semibold text-[#1D2939] border-l-2 border-[#5755D9]"
                                  : "text-[#667085] hover:bg-gray-100"
                              }`}
                            >
                              <img
                                src={
                                  lesson.type === "pdf"
                                    ? "/assets/icons/pdfIcon.svg"
                                    : "/assets/icons/VideoIcon.svg"
                                }
                                alt={lesson.type === "pdf" ? "pdf_icon" : "video_icon"}
                                width={16}
                                height={16}
                                className="mt-0.5 h-4 w-4 shrink-0"
                              />
                              <span className="leading-snug">{lesson.title}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      )}

      {/* Right Main Preview Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-gray-200 px-6 py-3 bg-white">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle syllabus sidebar"
              className="text-[#5755D9] p-1 hover:bg-gray-100 rounded"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
            <h1 className="truncate text-sm md:text-base font-bold text-[#1D2939]">
              Preview - {course.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!prevEntry}
              onClick={() => prevEntry && setActiveLessonId(prevEntry.lesson.id)}
              className="rounded border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
            >
              ‹ Previous
            </button>
            <button
              type="button"
              disabled={!nextEntry}
              onClick={() => nextEntry && setActiveLessonId(nextEntry.lesson.id)}
              className="rounded bg-[#5755D9] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#4644c2] disabled:opacity-40"
            >
              Next ›
            </button>
          </div>
        </header>

        {/* Video Frame + Lesson Info */}
        <div className="flex-1 p-6 md:p-10 max-w-[960px]">
          <div className="overflow-hidden rounded bg-[#343E4B] aspect-video flex flex-col justify-between text-white shadow">
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 mb-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              {activeEntry?.lesson.previewable ? (
                <>
                  <p className="text-sm font-medium text-white">
                    Free Preview Lesson ({activeEntry.lesson.previewDuration || "Video"})
                  </p>
                  <p className="mt-2 max-w-md text-xs text-gray-300">
                    Protected HLS video streams on changeworx.in are delivered via Graphy DRM CDN
                    and cannot be redistributed externally.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-white">
                    Enrolled Course Content
                  </p>
                  <p className="mt-2 max-w-md text-xs text-gray-300">
                    Purchase the course to unlock full access to this lesson.
                  </p>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-4 rounded-full bg-[#317AE7] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2466cc]"
                  >
                    Enroll for {course.priceFormatted}
                  </Link>
                </>
              )}
            </div>

            <div className="flex items-center justify-between bg-[#111827]/90 px-4 py-2 text-xs font-mono text-gray-200">
              <span>00:00:00 / {activeEntry?.lesson.previewDuration || "00:00:00"}</span>
              <span>Preview Player</span>
            </div>
          </div>

          <h2 className="mt-6 text-2xl font-normal text-[#475467]">
            {activeEntry?.lesson.title}
          </h2>

          {activeEntry?.lesson.previewDescription && (
            <div className="mt-4">
              <h3 className="text-sm font-bold text-[#1D2939]">Description</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                {activeEntry.lesson.previewDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
