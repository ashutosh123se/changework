"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CourseItem } from "@/data/courses";
import { useSite } from "@/components/providers/SiteProvider";

function OfferIcon({ icon }: { icon: CourseItem["offers"][number]["icon"] }) {
  switch (icon) {
    case "live":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z" />
        </svg>
      );
    case "structured":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z" />
        </svg>
      );
    case "community":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      );
    case "chat":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      );
    case "test":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      );
  }
}

export function CourseDetailClient({ course }: { course: CourseItem }) {
  const { addToCart } = useSite();
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewMsg, setReviewMsg] = useState<string | null>(null);

  const toggleChapter = (num: string) => {
    setOpenChapters((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleBuyNow = () => {
    addToCart({
      id: course.id,
      title: course.title,
      price: course.price,
      priceFormatted: course.priceFormatted,
      image: course.coverImage,
      href: `/courses/${course.slug}`,
      type: "course",
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setReviewMsg("Please enter a review before submitting.");
      return;
    }
    setReviewMsg(
      "Review validation succeeded. Live review persistence requires an authenticated learner session via Graphy."
    );
  };

  const isHypnosis = course.id === "68fb9179ad4e8214e6cd4764";

  return (
    <div className="bg-white text-[#232228]">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[920px] px-4 pt-12 pb-12 text-center">
        <div className="mx-auto max-w-[440px] overflow-hidden rounded-2xl shadow-lg">
          <img
            src={course.coverImage}
            alt={course.title}
            className="w-full h-auto object-cover block"
          />
        </div>

        <h1 className="mt-8 text-3xl md:text-[38px] font-extrabold leading-tight text-[#0A0959]">
          {course.title}
        </h1>

        <p className="mx-auto mt-3 max-w-[680px] text-sm md:text-base text-[#50596C]">
          {course.subtitle}
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center rounded-full bg-[#317AE7] px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2466cc] transition-colors"
          >
            Buy now for {course.priceFormatted}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#317AE7]">
          <span>Instructor: {course.instructor}</span>
          {course.language && <span>Language: {course.language}</span>}
        </div>
      </section>

      {/* About the course */}
      <section className="bg-[#F8F9FA] py-16 px-4">
        <div className="mx-auto max-w-[820px]">
          <h2 className="text-center text-2xl font-extrabold text-[#0A0959] mb-8">
            About the course
          </h2>

          <div className="rounded-xl bg-[#F3F4F6] p-8 md:p-12 text-center text-[#344054] space-y-6">
            <div>
              <h3 className="text-base font-bold text-[#1D2939] mb-3">Description:</h3>
              <p className="text-sm md:text-[15px] leading-relaxed">{course.description}</p>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1D2939] mb-3">Key Highlights:</h3>
              <ul className="mx-auto max-w-[520px] list-disc pl-5 text-left md:text-center md:list-inside space-y-1.5 text-sm md:text-[15px]">
                {course.keyHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1D2939] mb-3">What you will learn:</h3>
              <ul className="space-y-3 text-sm md:text-[15px]">
                {course.whatYouWillLearn.map((item) => (
                  <li key={item.title}>
                    <div className="font-bold text-[#1D2939]">• &nbsp;{item.title}</div>
                    <p className="mt-1 text-[#475467]">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-[960px]">
          <h2 className="text-center text-2xl font-extrabold text-[#0A0959] mb-10">Syllabus</h2>

          <div className="space-y-4">
            {course.syllabus.map((chapter) => {
              const isOpen = !!openChapters[chapter.number];
              return (
                <div
                  key={chapter.number}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleChapter(chapter.number)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-base font-semibold text-[#317AE7]">
                        {chapter.number}
                      </span>
                      <span className="text-sm md:text-base font-bold text-[#1D2939]">
                        {chapter.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline text-xs md:text-sm font-medium text-[#317AE7]">
                        {chapter.attachmentCount} attachment(s)
                        {chapter.duration ? ` • ${chapter.duration}` : ""}
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#317AE7"
                        strokeWidth="2.2"
                        className={`transition-transform duration-200 ${isOpen ? "-rotate-90" : ""}`}
                      >
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-gray-100 bg-white px-6 py-4">
                      <ul className="divide-y divide-gray-100">
                        {chapter.lessons.map((lesson) => (
                          <li
                            key={lesson.id}
                            className="flex items-center justify-between gap-4 py-3 text-sm"
                          >
                            <div className="flex items-center gap-3 text-[#344054]">
                              {lesson.type === "video" ? (
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="#317AE7"
                                  className="shrink-0"
                                >
                                  <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12zM16 11l-7 4V7l7 4z" />
                                </svg>
                              ) : (
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="#317AE7"
                                  className="shrink-0"
                                >
                                  <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z" />
                                </svg>
                              )}
                              <span>
                                {lesson.title}{" "}
                                {lesson.pagesLabel && (
                                  <small className="text-gray-500">{lesson.pagesLabel}</small>
                                )}
                              </span>
                            </div>

                            {lesson.previewable && (
                              <Link
                                href={`/s/preview/courses/${course.slug}#${lesson.id}`}
                                className="shrink-0 text-xs font-semibold text-[#317AE7] hover:underline"
                              >
                                Watch ↗
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promotional Overlay Image Banner */}
      {course.promoBanner && (
        <section className="py-10 px-4">
          <div className="mx-auto max-w-[780px] relative overflow-hidden rounded-2xl shadow-md">
            <img
              src={course.promoBanner.image}
              alt={course.promoBanner.alt}
              className="w-full h-auto object-cover block"
            />
            <div
              className={
                course.id === "694263c58e95e12894c2ca70"
                  ? "sm:absolute sm:bottom-6 sm:right-6 sm:max-w-[340px] rounded-xl bg-white/95 p-5 shadow-lg text-left"
                  : "sm:absolute sm:bottom-6 sm:left-6 sm:max-w-[360px] rounded-xl bg-white/90 p-5 shadow-lg text-left"
              }
            >
              <h3 className="text-lg font-extrabold text-[#0A0959]">
                {course.promoBanner.heading}
              </h3>
              <p className="mt-2 text-xs md:text-sm leading-relaxed text-[#344054]">
                {course.promoBanner.text}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Learner Testimonials (Conversational Hypnosis) */}
      {course.testimonialImages && course.testimonialImages.length > 0 && (
        <section className="py-12 px-4 bg-white">
          <div className="mx-auto max-w-[780px] text-center">
            <h2 className="text-2xl font-extrabold text-[#0A0959] mb-8">
              What Learners have to say
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center">
              {course.testimonialImages.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`Learner testimonial ${idx + 1}`}
                  className="max-h-[520px] w-auto rounded-xl border border-gray-200 shadow-sm"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Add a review (Belief Transformation & NLP Toolkit) */}
      {!isHypnosis && (
        <section className="bg-[#F8F9FA] py-14 px-4">
          <div className="mx-auto max-w-[780px]">
            <h2 className="text-center text-2xl font-semibold text-[#317AE7] mb-6">
              Add a review
            </h2>
            <form
              onSubmit={handleReviewSubmit}
              className="rounded-xl bg-white p-6 shadow-xs border border-gray-100"
            >
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className={`text-lg ${
                      star <= rating ? "text-amber-400" : "text-gray-400"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value);
                  setReviewMsg(null);
                }}
                placeholder="Add your review here"
                className="w-full resize-none border-0 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
              />
              {reviewMsg && (
                <p className="mt-2 text-xs text-[#317AE7]">{reviewMsg}</p>
              )}
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-[#9BBDF3] hover:bg-[#317AE7] px-6 py-2 text-xs font-semibold text-white transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* What do we offer */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-[460px]">
          <h2
            className={`text-center text-2xl font-bold mb-8 ${
              isHypnosis ? "text-[#E69F45] font-light text-3xl" : "text-[#0A0959]"
            }`}
          >
            {course.offersHeading}
          </h2>

          <div className="space-y-4">
            {course.offers.map((offer) => (
              <div
                key={offer.title}
                className="flex items-start gap-4 rounded-xl bg-[#F5F5F5] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#232228] text-white">
                  <OfferIcon icon={offer.icon} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1D2939]">{offer.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#50596C]">
                    {offer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
