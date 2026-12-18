export interface CourseLesson {
  id: string;
  type: "video" | "pdf";
  title: string;
  pagesLabel?: string;
  previewable: boolean;
  previewDuration?: string;
  previewDescription?: string;
}

export interface CourseChapter {
  number: string;
  title: string;
  attachmentCount: number;
  duration?: string;
  lessons: CourseLesson[];
}

export interface CourseItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  instructor: string;
  language?: string;
  coverImage: string;
  originalPrice: number;
  price: number;
  priceFormatted: string;
  originalPriceFormatted: string;
  includedInMembership?: boolean;
  description: string;
  keyHighlights: string[];
  whatYouWillLearn: { title: string; description: string }[];
  syllabus: CourseChapter[];
  promoBanner?: {
    image: string;
    alt: string;
    heading: string;
    text: string;
  };
  testimonialImages?: string[];
  offersHeading: string;
  offers: { icon: "live" | "structured" | "community" | "chat" | "test"; title: string; description: string }[];
}

export const COURSES: CourseItem[] = [
  {
    slug: "Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5",
    id: "6acd050b6013fa1b78ac04b5",
    title: "Belief Transformation Blueprint for Coaches",
    subtitle: "Empower your clients by transforming their beliefs!",
    instructor: "Changeworx Consulting",
    coverImage: "/assets/courses/belief-transformation-cover.jpg",
    originalPrice: 12000,
    price: 3500,
    priceFormatted: "₹3,500",
    originalPriceFormatted: "₹12,000",
    description:
      "The Belief Transformation Blueprint for Coaches course is designed to help coaches develop effective strategies for guiding clients through transforming limiting beliefs into empowering ones. Through this course, coaches will learn practical tools and techniques to facilitate deep transformations through belief changes in their clients, ultimately leading to greater success and fulfillment. Everything that we are (or arent) is due to our beliefs. Understanding the belief structure and models to shift unresourceful beliefs to resourceful ones is the key to unlock limitless achievements !!!",
    keyHighlights: [
      "Practical tools for belief transformation",
      "Strategies for empowering clients",
      "Enhancing coaching effectiveness",
    ],
    whatYouWillLearn: [
      {
        title: "Develop Practical Tools",
        description:
          "Learn how to develop practical tools that facilitate belief transformation in clients.",
      },
      {
        title: "Empower Clients",
        description:
          "Discover strategies to empower clients by helping them shift limiting beliefs.",
      },
      {
        title: "Enhance Coaching Effectiveness",
        description:
          "Enhance your coaching effectiveness with proven techniques for belief transformation.",
      },
    ],
    syllabus: [
      {
        number: "01",
        title: "Understanding Beliefs",
        attachmentCount: 3,
        duration: "29 min 38 sec",
        lessons: [
          {
            id: "6acd0701-1",
            type: "video",
            title: "Welcome Note. The power of beliefs",
            previewable: false,
          },
          {
            id: "6acd0701-2",
            type: "video",
            title: "Concept of selective-filters: how beliefs are formed",
            previewable: false,
          },
          {
            id: "6acd07448dc0cbe4695c5811",
            type: "video",
            title: "The Structure of Experience",
            previewable: true,
            previewDuration: "00:11:58",
            previewDescription:
              "A detailed analysis of how the mind processes information from the outside world, what really happens inside and how beliefs are formed. A very useful concept to understand the formation of beliefs.",
          },
        ],
      },
      {
        number: "02",
        title: "Techniques for Belief Transformation",
        attachmentCount: 3,
        duration: "27 min 20 sec",
        lessons: [
          { id: "6acd0702-1", type: "video", title: "The Belief Formula", previewable: false },
          {
            id: "6acd0702-2",
            type: "video",
            title: "Core Beliefs: The hidden subconscious beliefs that drive your life",
            previewable: false,
          },
          {
            id: "6acd07d14d047dc2e2df9a5f",
            type: "video",
            title: "Belief Busting Formula: The 4-Step Protocol",
            previewable: true,
            previewDuration: "00:09:15",
            previewDescription:
              "Learn the structured 4-step protocol for systematically dismantling limiting core beliefs in coaching sessions.",
          },
        ],
      },
      {
        number: "03",
        title: "Practical Applications in Coaching",
        attachmentCount: 4,
        duration: "57 min",
        lessons: [
          {
            id: "6acd0703-1",
            type: "video",
            title: "Belief Change: Whooshing technique",
            previewable: false,
          },
          {
            id: "6acd0703-2",
            type: "video",
            title: "Belief Change technique: Reframing (Part1)",
            previewable: false,
          },
          {
            id: "6acd080eda973487c7d5ce35",
            type: "video",
            title: "Conversational Belief Change: Seven questions (Part 1)",
            previewable: true,
            previewDuration: "00:14:20",
            previewDescription:
              "Seven targeted conversational questions used to loosen rigid beliefs naturally during coaching dialogue.",
          },
          {
            id: "6acd0703-4",
            type: "video",
            title: "LIVE DEMONSTRATION OF BELIEF CHANGE PROCESS",
            previewable: false,
          },
        ],
      },
      {
        number: "04",
        title: "Practical Techniques for Belief Change for Coaches",
        attachmentCount: 3,
        duration: "12 min 54 sec",
        lessons: [
          {
            id: "6acd0704-1",
            type: "video",
            title: "Belief Change Technique: Reframing (Part2)",
            previewable: false,
          },
          {
            id: "6acd0704-2",
            type: "video",
            title: "Belief Change: Changing the Context",
            previewable: false,
          },
          { id: "6acd0704-3", type: "video", title: "The conclusion", previewable: false },
        ],
      },
      {
        number: "05",
        title: "Bonus videos and reels on belief change methods",
        attachmentCount: 3,
        duration: "7 min 44 sec",
        lessons: [
          {
            id: "6acd0705-1",
            type: "video",
            title: "Reel_Achieving goals with belief change",
            previewable: false,
          },
          {
            id: "6ad6260cd26c3ebf5415b084",
            type: "video",
            title: "Change negative beliefs in just two steps",
            previewable: true,
            previewDuration: "00:02:35",
            previewDescription: "Quick two-step belief shift demonstration.",
          },
          { id: "6acd0705-3", type: "video", title: "Reel_Belief Change", previewable: false },
        ],
      },
    ],
    promoBanner: {
      image: "/assets/courses/academics-instructor.png",
      alt: "Meet Aayudrishti - vision for life",
      heading: "Meet Aayudrishti - vision for life",
      text: "We’re redefining BAMS learning with clear, authentic, and structured notes — because Ayurveda education deserves better guidance and better tools.",
    },
    offersHeading: "What do we offer",
    offers: [
      {
        icon: "live",
        title: "Live learning & Recorded lectures",
        description:
          "Learn live with top educators, chat with teachers and other attendees, and get your doubts cleared.",
      },
      {
        icon: "structured",
        title: "Structured learning",
        description:
          "Our curriculum is designed by experts to make sure you get the best learning experience.",
      },
      {
        icon: "community",
        title: "Community & Networking",
        description:
          "Interact and network with like-minded folks from various backgrounds in exclusive chat groups.",
      },
      {
        icon: "chat",
        title: "Learn with the best",
        description:
          "Stuck on something? Discuss it with your peers and the instructors in the inbuilt chat groups.",
      },
      {
        icon: "test",
        title: "Practice tests",
        description:
          "With the quizzes and live tests practice what you learned, and track your class performance.",
      },
    ],
  },
  {
    slug: "NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70",
    id: "694263c58e95e12894c2ca70",
    title: "NLP TOOLKIT FOR COACHES & COUNSELORS: Powerful Techniques & Results",
    subtitle:
      "Master the art of personality reading, rapport building, solving mental health problems and personal growth with NLP techniques.",
    instructor: "Changeworx Consulting",
    language: "English",
    coverImage: "/assets/courses/nlp-foundation-cover.jpg",
    originalPrice: 7000,
    price: 3500,
    priceFormatted: "₹3,500",
    originalPriceFormatted: "₹7,000",
    description:
      "The NLP Course is designed to provide a comprehensive introduction to the principles and techniques of Neuro-Linguistic Programming (NLP). Participants will learn essential NLP concepts and practical tools to enhance communication, personal development, and goal achievement. The course covers topics such as How the mind works, How we create experiences, Internal Representation Systems, Anchors, Reading Eyes, Reading personalities and minds, Coaching Frameworks to help become a good Coach, Eliminating negative thoughts, unwanted behaviors and habits, simple reframes to find solutions to complex problems in life. This course contains all the tools to facilitate positive change and improved outcomes in various areas of life. Ideal for individuals as well as budding Coaches.",
    keyHighlights: [
      "Introduction to NLP principles and its applications",
      "Practical tools for personal development",
      "Enhanced mind and personality reading techniques",
      "Coaching frameworks to become a coach",
    ],
    whatYouWillLearn: [
      {
        title: "Understanding NLP Fundamentals",
        description:
          "Gain insight into the core principles and models of Neuro-Linguistic Programming.",
      },
      {
        title: "Practical Application of NLP Techniques",
        description:
          "Learn how to apply NLP tools for personal growth, communication enhancement, and goal setting.",
      },
      {
        title: "Practical techniques to read personalities and minds",
        description:
          "Learn practical techniques to read minds through language and eyes and improve relationships and interactions.",
      },
      {
        title: "Coaching frameworks",
        description:
          "Explore simple but very effective models to conduct coaching and counselling sessions that get powerful outcomes for you and your Clients. Become a effective coach.",
      },
    ],
    syllabus: [
      {
        number: "01",
        title: "A QUICK AND SIMPLE INTRODUCTION TO NLP",
        attachmentCount: 2,
        duration: "3 min 43 sec",
        lessons: [
          {
            id: "6942680544f08c380523a368",
            type: "video",
            title: "Key elements of NLP in brief",
            previewable: true,
            previewDuration: "00:00:58",
            previewDescription:
              "What is NLP in a nutshell. Just a quick idea of what this magical science is about.",
          },
          {
            id: "694268cc8e95e12894c2cca6",
            type: "video",
            title: "Applications of NLP in Coaching & Counselling",
            previewable: true,
            previewDuration: "00:02:45",
            previewDescription:
              "Overview of how NLP principles apply directly to coaching and counselling.",
          },
        ],
      },
      {
        number: "02",
        title: "SECTION 1: Principles and Elements of NLP",
        attachmentCount: 5,
        duration: "59 min 48 sec",
        lessons: [
          {
            id: "69426a4d444a8f6c7f7212f6",
            type: "video",
            title: "Know your trainer, overview of NLP courses and their benefits",
            previewable: true,
            previewDuration: "00:11:20",
            previewDescription: "Meet Amit Pathak and explore the roadmap of NLP mastery.",
          },
          {
            id: "6942-2-2",
            type: "video",
            title: "150 years of psychology and origins of NLP - Part 1",
            previewable: false,
          },
          {
            id: "6942-2-3",
            type: "video",
            title: "150 years of psychology - fusion of Language & Psychology",
            previewable: false,
          },
          {
            id: "6942-2-4",
            type: "video",
            title: "Genesis of NLP: The contributors and their amalgamation of ideas",
            previewable: false,
          },
          {
            id: "6942-2-5",
            type: "video",
            title: "Key elements: Six dimensions of NLP",
            previewable: false,
          },
        ],
      },
      {
        number: "03",
        title: "SECTION 2: How the mind works",
        attachmentCount: 6,
        duration: "58 min 46 sec",
        lessons: [
          {
            id: "6942-3-1",
            type: "video",
            title: "NLP Presuppositions - the hidden gem in Communication",
            previewable: false,
          },
          { id: "6942-3-2", type: "video", title: "NLP advanced Presuppositions", previewable: false },
          {
            id: "6942-3-3",
            type: "video",
            title: "Structure of Experience: Filters in our subconscious mind",
            previewable: false,
          },
          {
            id: "6942-3-4",
            type: "video",
            title: "Structure of Experience: Prime drivers of subconscious mind",
            previewable: false,
          },
          {
            id: "694513e4616ad613b96f493c",
            type: "video",
            title: "Structure of Experience: The full picture",
            previewable: true,
            previewDuration: "00:10:12",
            previewDescription: "Complete overview of how internal filters shape reality.",
          },
          { id: "6942-3-6", type: "video", title: "Internal Representation System", previewable: false },
        ],
      },
      {
        number: "04",
        title: "SECTION 3: NLP techniques for Personal Transformation",
        attachmentCount: 6,
        duration: "54 min 7 sec",
        lessons: [
          {
            id: "6942-4-1",
            type: "video",
            title: "Diagnosing blockers and root causes of issues",
            previewable: false,
          },
          {
            id: "69465a210242f332e7120d33",
            type: "video",
            title: "How to kill overthinking and banish negative thoughts instantly",
            previewable: true,
            previewDuration: "00:08:40",
            previewDescription: "Practical pattern interruption for negative thought loops.",
          },
          {
            id: "6942-4-3",
            type: "video",
            title: "Rewiring Thought Patterns with the Ad-to-V Technique",
            previewable: false,
          },
          {
            id: "6942-4-4",
            type: "video",
            title: "Overcoming physical pain in the body using NLP",
            previewable: false,
          },
          {
            id: "6942-4-5",
            type: "video",
            title: "Preferred internal representation system: the language of inner mind",
            previewable: false,
          },
          {
            id: "6971eec824cd9917796c4b83",
            type: "video",
            title: "Mind reading using NLP: Understanding personalities secretly",
            previewable: true,
            previewDuration: "00:09:15",
            previewDescription: "Discover sensory predicate cues to read thinking patterns.",
          },
        ],
      },
      {
        number: "05",
        title: "SECTION 4: NLP_Foundation COURSEBOOK",
        attachmentCount: 1,
        lessons: [
          {
            id: "6942-5-1",
            type: "pdf",
            title: "SECTION 4: NLP_Foundation COURSEBOOK",
            pagesLabel: "(28 pages)",
            previewable: false,
          },
        ],
      },
      {
        number: "06",
        title: "SECTION 5: Applications of NLP Techniques",
        attachmentCount: 4,
        duration: "31 min 31 sec",
        lessons: [
          {
            id: "6942-6-1",
            type: "video",
            title: "Using NLP in repairing and strengthening Relationships and Business Growth",
            previewable: false,
          },
          {
            id: "6942-6-2",
            type: "video",
            title: "Using NLP in Education and Business areas",
            previewable: false,
          },
          {
            id: "6942-6-3",
            type: "video",
            title: "Reading eyes and understanding thoughts: The Concept",
            previewable: false,
          },
          {
            id: "69858969c919e166d0168eff",
            type: "video",
            title: "How to read mind through eye movements: Practical demonstration",
            previewable: true,
            previewDuration: "00:07:50",
            previewDescription: "Eye accessing cues demonstrated live.",
          },
        ],
      },
      {
        number: "07",
        title: "SECTION 6: State control using NLP",
        attachmentCount: 3,
        duration: "42 min 55 sec",
        lessons: [
          {
            id: "6942-7-1",
            type: "video",
            title: "The concept of ANCHORING in NLP and its uses",
            previewable: false,
          },
          {
            id: "6942-7-2",
            type: "video",
            title: "The Anchoring process: Steps and demonstration",
            previewable: false,
          },
          {
            id: "6942-7-3",
            type: "video",
            title: "Why ANCHORING doesnt work? Key factors",
            previewable: false,
          },
        ],
      },
    ],
    promoBanner: {
      image: "/assets/courses/nlp-foundation-zoom-class.jpg",
      alt: "The Best Change Awaits You",
      heading: "The Best Change Awaits You",
      text: "The most elaborate and detailed beginners NLP course you can get - complete with simple explanations, examples, demonstrations and course-manual.",
    },
    offersHeading: "What do we offer",
    offers: [
      {
        icon: "live",
        title: "Live learning & Recorded lectures",
        description:
          "Learn live with top educators, chat with teachers and other attendees, and get your doubts cleared.",
      },
      {
        icon: "structured",
        title: "Structured learning",
        description:
          "Our curriculum is designed by experts to make sure you get the best learning experience.",
      },
      {
        icon: "community",
        title: "Community & Networking",
        description:
          "Interact and network with like-minded folks from various backgrounds in exclusive chat groups.",
      },
      {
        icon: "chat",
        title: "Learn with the best",
        description:
          "Stuck on something? Discuss it with your peers and the instructors in the inbuilt chat groups.",
      },
      {
        icon: "test",
        title: "Practice tests",
        description:
          "With the quizzes and live tests practice what you learned, and track your class performance.",
      },
    ],
  },
  {
    slug: "Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764",
    id: "68fb9179ad4e8214e6cd4764",
    title: "Conversational Hypnosis and the science of secret influence",
    subtitle: "Unlock the secrets of persuasion through conversational hypnosis.",
    instructor: "Changeworx Consulting",
    coverImage: "/assets/courses/conversational-hypnosis-cover.jpg",
    originalPrice: 6000,
    price: 3999,
    priceFormatted: "₹3,999",
    originalPriceFormatted: "₹6,000",
    includedInMembership: true,
    description:
      "This course delves into the fascinating world of conversational hypnosis and the science behind secret influence. Learn powerful techniques to subtly influence and persuade others through conversation. Discover the psychological principles and linguistic patterns that can help you master the art of persuasion.",
    keyHighlights: [
      "Master conversational hypnosis techniques",
      "Learn the science behind secret influence",
      "Understand psychological principles of persuasion",
    ],
    whatYouWillLearn: [
      {
        title: "Master conversational hypnosis techniques",
        description:
          "Learn how to subtly influence others through conversation using powerful hypnosis techniques.",
      },
      {
        title: "Understand psychological principles of persuasion",
        description:
          "Discover the psychological theories and principles that underlie effective persuasion and influence.",
      },
      {
        title: "Enhance your communication skills",
        description:
          "Improve your communication skills and learn how to build rapport and trust through conversation.",
      },
    ],
    syllabus: [
      {
        number: "01",
        title: "Introduction to Conversational Hypnosis",
        attachmentCount: 3,
        duration: "32 min 26 sec",
        lessons: [
          {
            id: "68fb-1-1",
            type: "video",
            title: "How the mind works: Structure of Experience",
            previewable: false,
          },
          {
            id: "68fb9a33895dc45993a1a095",
            type: "video",
            title: "Hypnosis 101: The basics of hypnosis.",
            previewable: true,
            previewDuration: "00:12:02",
            previewDescription:
              "There are three broad categories of hypnosis based on their origin, the tools and technique used to deliver it. This lecture broadly discusses the pros and cons of each class of hypnosis and where Conversational Hypnosis fits. The intent is to help you get the context and applications for CH and what would happen if you stretch further.",
          },
          {
            id: "68fb-1-3",
            type: "video",
            title: "Critical Factor: The secret wall that resists hypnosis",
            previewable: false,
          },
        ],
      },
      {
        number: "02",
        title: "The Process of Conversational Hypnosis",
        attachmentCount: 7,
        duration: "51 min 3 sec",
        lessons: [
          {
            id: "68fb-2-1",
            type: "video",
            title: "Bypassing the Critical Factor: Vocals",
            previewable: false,
          },
          {
            id: "68fb-2-2",
            type: "video",
            title: "Practicing vocal variations to get the hypnotic effect_Video",
            previewable: false,
          },
          {
            id: "68fb-2-3",
            type: "pdf",
            title: "Practicing vocal variations to get the hypnotic effect",
            pagesLabel: "(6 pages)",
            previewable: false,
          },
          {
            id: "69038e6d25975d24702eafe8",
            type: "video",
            title: "The ABSL Protocol: The 4-Stages of Hypnosis",
            previewable: true,
            previewDuration: "00:08:45",
            previewDescription: "Breakdown of the 4-stage ABSL conversational hypnosis framework.",
          },
          {
            id: "68fb-2-5",
            type: "video",
            title: "ABSL hypnotic protocol: Part 1 - Building Rapport",
            previewable: false,
          },
          {
            id: "68fb-2-6",
            type: "video",
            title: "Rapport Hook: The secret technique of influence that no one wants you to know",
            previewable: false,
          },
          {
            id: "68fb-2-7",
            type: "video",
            title: "Bypassing Critical Factor: Overcoming resistance",
            previewable: false,
          },
        ],
      },
      {
        number: "03",
        title: "Hypnotic Language Patterns: The recipe for Magic",
        attachmentCount: 7,
        duration: "1 hour 29 min 44 sec",
        lessons: [
          {
            id: "69039e9154ddbb6ba67126f9",
            type: "video",
            title: "Practical tips to master hypnotic language",
            previewable: true,
            previewDuration: "00:11:10",
            previewDescription: "Actionable drills to weave hypnotic patterns into everyday speech.",
          },
          {
            id: "68fb-3-2",
            type: "video",
            title: "Hypnotic Language: Access the unconscious and install suggestions covertly",
            previewable: false,
          },
          {
            id: "68fb-3-3",
            type: "video",
            title: "Hypnotic Language part 1: Truisms for trance effect",
            previewable: false,
          },
          {
            id: "68fb-3-4",
            type: "video",
            title: "Hypnotic Language part 2: Cause & Effect, Switched referential index and more.",
            previewable: false,
          },
          {
            id: "68fb-3-5",
            type: "video",
            title: "Hypnotic Language part 3: Covert language of negations and Confusing Associations",
            previewable: false,
          },
          {
            id: "68fb-3-6",
            type: "video",
            title: "Hypnotic Language part 4: Universal words and Extended Quotes",
            previewable: false,
          },
          {
            id: "68fb-3-7",
            type: "video",
            title: "CONVERSATIONAL HYPNOSIS: Putting it all together to weave the magic !!",
            previewable: false,
          },
        ],
      },
      {
        number: "04",
        title: "Recording of Live Lectures with real examples",
        attachmentCount: 3,
        duration: "22 min 51 sec",
        lessons: [
          {
            id: "68fb-4-1",
            type: "video",
            title: "Hypnotic Language Pattern Live Class Recording Part 1",
            previewable: false,
          },
          {
            id: "68fb-4-2",
            type: "video",
            title: "Hypnotic Language Pattern Live Class Recording 2",
            previewable: false,
          },
          {
            id: "68fb-4-3",
            type: "video",
            title: "Hypnotic Language Pattern Live Class Recording 3",
            previewable: false,
          },
        ],
      },
    ],
    promoBanner: {
      image: "/assets/courses/conversational-hypnosis-speaker.png",
      alt: "The art & science of Covert Influence",
      heading: "The art & science of Covert Influence",
      text: "We are redefining the way you communicate to a level where you eliminate any resistance and influence people subconsciously, even outside their awareness !!! Lead them without appearing so.",
    },
    testimonialImages: [
      "/assets/courses/conversational-hypnosis-testimonial-1.jpg",
      "/assets/courses/conversational-hypnosis-testimonial-2.jpg",
    ],
    offersHeading: "What you get from us...",
    offers: [
      {
        icon: "live",
        title: "Live learning & Recorded lectures",
        description:
          "Learn live with top globally respected educators, chat with teachers and other attendees, and get your doubts cleared.",
      },
      {
        icon: "structured",
        title: "Structured learning",
        description:
          "Our curriculum is designed by experts to make sure you get the best learning experience. Every module is thoughtfully curated and organised.",
      },
      {
        icon: "community",
        title: "Community & Networking",
        description:
          "Interact and network with like-minded folks from various backgrounds in exclusive chat groups.",
      },
      {
        icon: "chat",
        title: "Learn with the best",
        description:
          "Stuck on something? Discuss it with your peers and the instructors in the inbuilt chat groups.",
      },
      {
        icon: "test",
        title: "Practice tests",
        description:
          "With the quizzes and live tests practice what you learned, and track your class performance.",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return COURSES.find((c) => c.slug === slug);
}
