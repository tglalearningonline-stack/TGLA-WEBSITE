// -------------------------------------------------------------
// LONG-FORM LANDING PAGE COPY FOR THE FIVE FLAGSHIP COURSE PAGES
// Source: TGLA web page content documents (Spoken English, German,
// Japanese, IELTS, PTE). Rendered by <CoursePageContent />.
// To change page copy, edit the text below - no component changes needed.
// -------------------------------------------------------------

export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[]; boldLead?: boolean }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'chat'; lines: { speaker: string; text: string }[] };

export interface ContentSection {
  id: string;
  heading: string;
  /** 2 = main section heading (default), 3 = sub-heading inside a group */
  level?: 2 | 3;
  /** Optional strap line shown under the heading */
  kicker?: string;
  blocks: ContentBlock[];
}

export interface CoursePageContentData {
  slug: string;
  /** Page H1 shown in the hero */
  h1: string;
  intro: string[];
  sections: ContentSection[];
  closing: {
    heading: string;
    text: string;
    whatsappMessage: string;
  };
}

// -------------------------------------------------------------
// SPOKEN ENGLISH
// -------------------------------------------------------------
export const spokenEnglishContent: CoursePageContentData = {
  slug: 'spoken-english',
  h1: 'English Speaking Course That Gets You Talking, Not Just Taking Notes',
  intro: [
    "You can understand and read English, but can’t find the words to speak it in a meeting. There’s a huge gap between understanding and being understood. A good English speaking course can effectively close this gap. At The Global Language Academy, we have designed our Spoken English Program for those individuals who are tired of classroom courses that focus on grammar. Thousands of students have trusted us and you can be one of them.",
    "We have a core module of 3 months with an additional 2 months as an extension, across levels A1 to C2. Every batch has 5 to 7 students. You speak in each and every class. TGLA has trained over 7000 students in more than 1500 batches. Our alumni rate us 4.9/5. Now let us see why thousands of individuals are choosing Spoken English online courses.",
  ],
  sections: [
    {
      id: 'why-2026-learners',
      heading: 'Why 2026 Learners Are Choosing Spoken English Online Classes',
      kicker: 'Three Issues Every Learner Googles About Before Joining a Language School',
      blocks: [],
    },
    {
      id: 'issue-freeze-while-speaking',
      heading: 'Issue 1: I Understand English, but I Freeze While Speaking',
      level: 3,
      blocks: [
        { type: 'p', text: "This is the number one issue we get asked about, and it’s typically not about vocabulary. One student told us she always translated in her head first, and within two months, that hesitation was completely gone. We remove this at The Global Language Academy by having daily speaking turns, voice modulation exercises, impromptu speeches, and debates." },
      ],
    },
    {
      id: 'issue-which-institute',
      heading: 'Issue 2: Which Institute is Actually Worth My Time?',
      level: 3,
      blocks: [
        { type: 'p', text: "The year is 2026 and all institutes claim fluency, so the real differentiator is what happens within the four walls of the classroom. When you’re evaluating, look for smaller class sizes, certified teachers, a starting-point diagnostic and regular practice. TGLA offers all of this, plus ISO 9001:2015 certification for our academic programs and faculty. Book a counselling session and see for yourself." },
      ],
    },
    {
      id: 'issue-schedule-and-cost',
      heading: 'Issue 3: Can I Fit This Around My Work Commitments, and What Will It Cost?',
      level: 3,
      blocks: [
        { type: 'p', text: "Working professionals and students are always anxious about fitting a course in their already hectic schedule and draining their bank balance. We have classes on all weekdays, weekends and evenings, and the prices are reasonable with EMI options. To top it off, you get a free diagnostic session, during which your counsellor explains the costs to you, with no surprises and no sales pressure." },
      ],
    },
    {
      id: 'english-speaking-course-delhi',
      heading: 'English Speaking Course in Delhi',
      blocks: [
        { type: 'p', text: "We have a training center in Dwarka near a metro station. It has air conditioned classrooms with a library, Smartboards and other amenities. We also have a registered office in Sector 13, opposite the metro station with the Radisson Blu hotel nearby. Offline batches run from Monday to Friday from 10 am to 6 pm." },
      ],
    },
    {
      id: 'best-english-speaking-institute-delhi',
      heading: 'What to Look for Before Joining The Best English Speaking Institute in Delhi',
      blocks: [
        { type: 'p', text: "When you are looking for the best English speaking institute in Delhi, it is important to check if the batches have more than 7 students. You must also check if the institute provides one-on-one feedback and progress. Our batches have 5 to 7 students. Also, faculty profiles are public. Compare us honestly by sitting in on a class." },
      ],
    },
    {
      id: 'tgla-spoken-english-classes',
      heading: "A Look Into TGLA’s Spoken English Classes",
      blocks: [
        { type: 'p', text: "All our programs are mapped on the CEFR framework from A1 to C2 and help improve four skills: learning, practicing, growing, and going global. We do diagnostic tests to check your grammar, pronunciation, listening and reading skills. After that, we provide situational dialogues. We also use group discussions and role plays, dramatize, do pronunciation drills and provide feedback after every class." },
      ],
    },
    {
      id: 'online-english-speaking-classes-india',
      heading: 'Online English Speaking Classes in India: Learn From Anywhere',
      blocks: [
        { type: 'p', text: "You don’t have to be in Delhi to learn with us. Students from smaller towns opt for online English speaking classes in India because they get the same teachers, and small classes, over the internet. TGLA’s online sessions are every day of the week from 7 am to 11 pm. This means you can attend a class before work or school, or even in the evening." },
      ],
    },
    {
      id: 'online-english-classes-week',
      heading: 'Online English Classes in India: What Your Week Looks Like',
      blocks: [
        { type: 'p', text: "Imagine a routine you can follow and not burn out. With our online English classes in India, you can join a live class, speak in a class facilitated by your teacher, and review recorded lessons, all on your own time, and submit assignments that are electronically assessed. Because of the structured classes, one student described her experience as “well scheduled and smooth”." },
      ],
    },
    {
      id: 'offline-english-speaking-course',
      heading: 'Offline English Speaking Course for Students who Prefer to Learn in a Classroom',
      blocks: [
        { type: 'p', text: "Some students just learn better this way. An offline English speaking course means having a focused classroom with a teacher who can help you with facial expressions, and classmates you can practice speaking with. Many students say this is just what they needed to start speaking." },
      ],
    },
    {
      id: 'best-english-speaking-course-online',
      heading: 'Best English Speaking Course Online: How We Compare',
      blocks: [
        { type: 'p', text: "We know that accountability is crucial for online learning. When learners evaluate the best English speaking course online, they compare formats, so here is a quick peek at how we compare to the average large-batch class. Judge each row against your needs." },
        {
          type: 'table',
          columns: ['What matters', 'Typical large batch', 'TGLA'],
          rows: [
            ['Batch size', 'Crowded and passive', '5 to 7 students'],
            ['Speaking time', 'A few minutes', 'Daily turns'],
            ['Support', 'Teaching only', 'Career and interview guidance'],
          ],
        },
      ],
    },
    {
      id: 'english-course-delhi-career',
      heading: 'English Course in Delhi That Opens Career Doors',
      blocks: [
        { type: 'p', text: "A clear, confident and strong voice is a career asset in 2026. Many of our learners have shared how studying at TGLA, an English course in Delhi with interview and workplace modules, has helped them land Day-1 placements with promotions and client-facing roles. TGLA provides group discussions, personal mock interviews, email etiquette, and a capstone interview module using the STAR framework, to name a few." },
      ],
    },
    {
      id: 'english-classes-delhi-schedule',
      heading: 'English Classes in Delhi for Every Schedule',
      blocks: [
        { type: 'p', text: "Your schedule should not dictate your fluency. We offer English classes in Delhi on weekdays, weekends, and evenings, to fit all schedules. Learners, job seekers and professionals have all taken classes with us. If you provide us with your free hours, we can help you find the right class." },
      ],
    },
    {
      id: 'best-english-speaking-institute-india',
      heading: 'Best English Speaking Institute in India: Why Learners Trust TGLA',
      blocks: [
        { type: 'p', text: "Trust is built with proof, not slogans. Aspirants all across the nation read reviews to find the best English speaking institute in India, and here are ours: a 4.9/5 alumni rating, 50+ verified reviews and 7000+ trained learners. The Global Language Academy also possesses an ISO 9001:2015 certification and transparently shares faculty members’ profiles. Read our reviews and speak to us." },
      ],
    },
    {
      id: 'meet-your-mentors',
      heading: 'Best Spoken English Institute in Delhi: Meet Your Mentors',
      blocks: [
        { type: 'p', text: "Lead facilitators decide outcomes more than anything else a brochure can have. Our Lead English Mentor, Ms. Hardika, has a Master’s in English Literature and more than five years of dedicated teaching, and that’s why learners searching for the best spoken English institute in Delhi come to us. Our founder and director, Ms. Pinki Rana, has 20+ years in the field of education and leadership, and our counsellor Ms. Priya Arora has 20+ years in the field of counselling and admissions. Honesty is our strong suit." },
      ],
    },
    {
      id: 'english-speaking-course-fees-delhi',
      heading: 'English Speaking Course Fees in Delhi: Clear, Fair and EMI-Friendly',
      blocks: [
        { type: 'p', text: "Money questions deserve straight answers. Learners searching for English speaking course fees in Delhi often end up getting quotes with no clarity, and that’s why we want to change that. Learners think we are priced reasonably and the option of EMI helps with affordability. Book a diagnostic session to know more." },
      ],
    },
    {
      id: 'personality-development-classes-delhi',
      heading: 'English Speaking and Personality Development Classes in Delhi',
      blocks: [
        { type: 'p', text: "We offer speaking practice as well as coaching for executive presence in our English speaking and personality development classes in Delhi. This has proven effective for one student who, with the addition of spoken English to their class, is now leading client onboarding calls and presentations. Practice builds confidence!" },
      ],
    },
    {
      id: 'basic-spoken-english-class',
      heading: 'Basic Spoken English Class: Start Exactly Where You Are',
      blocks: [
        { type: 'p', text: "Are you a beginner? We start our basic spoken English class with the basics. Other core aspects of the class help develop students’ English grammar, vocabulary, and pronunciation. Then we steadily move through the CEFR levels. A diagnostic baseline helps us gauge exactly where students stand. A small batch size helps us keep the pace comfortable. It’s never too late to start! Take the first step with a free counselling session." },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'Talk to Our Counsellor: A Quick Conversation',
      blocks: [
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "I understand English but am very nervous while speaking it. Will this course help?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Definitely! We first do a diagnostic test, after which you will be in a batch of 5 to 7 students and practice speaking each day." },
            { speaker: 'Student', text: "I work till 6 PM, is this course available online?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Definitely! Online batches run from 7 AM to 11 PM. Weekday and weekend batches are also available." },
            { speaker: 'Student', text: "What is the cost?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "We discuss everything during your free counselling session, and EMI is available." },
            { speaker: 'Student', text: "What do I do next?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "WhatsApp us at +91 92179 99511 to book your free counselling session." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Speak with Confidence this Month!',
    text: "TGLA knows that your voice is your biggest asset, and that it requires specific and specialized training. Every client is offered a roadmap created for their specific goals, and small batches, certified mentors, and honest guidance from the very first contact. Training is offered live and offline. There is no better time to take control and take that first step. Contact us for more details!",
    whatsappMessage: "Hi TGLA, I would like to book a free counselling session for the Spoken English course.",
  },
};

// -------------------------------------------------------------
// GERMAN
// -------------------------------------------------------------
export const germanContent: CoursePageContentData = {
  slug: 'german-language',
  h1: 'German Language Training That Gets You Speaking, Certified, and Prepared for Germany',
  intro: [
    "Germany is no longer a distant dream for Indian students and professionals. And the first step is usually the same. You need German language training that keeps you accountable, and a trainer that pushes you. That is the thinking behind everything we do at The Global Language Academy, and that is why learners across India, especially in the Delhi NCR region, trust us for their German language journey. Whether your end goal is a Goethe certificate, a spot in an Ausbildung, or a job offer in Germany, the first step is always in the right classroom.",
    "Other German language training academies fail for the same reason: too many lectures, and not enough practice and speaking activities. And that is the exact reason why The Global Language Academy was founded 6 years ago by Ms. Pinki Rana, who has over 20 years of experience in education. So far, we have trained 7,000+ learners in 1,500+ batches, and 3,000+ learners have cleared international exams such as Goethe, telc, DELF, IELTS and PTE. Our quality system is ISO 9001:2015 certified, and we can verify every promise you see here on a free counselling call.",
  ],
  sections: [
    {
      id: 'german-is-trending',
      heading: "German is Trending and Here’s Why",
      blocks: [
        { type: 'p', text: "German has rapidly progressed from a nice-to-have to a big career differentiator. In winter semester 2025/26, over 69,000 Indian students studied at German universities, marking a 17.5% increase from the year before and making Indians the largest international student group in the country. Currently, over 280,000 Indians work in Germany and with increasing hiring in fields of engineering, healthcare, IT and hospitality, the demand for people with German communication skills has skyrocketed. With A2 to B2 German language skills, students planning to pursue an Ausbildung, a master’s degree or the ‘Opportunity Card’ (‘Chancenkarte’) stand a greater chance of succeeding." },
      ],
    },
    {
      id: 'online-german-classes-india',
      heading: 'Online German Classes in India That Mimic A Classroom Experience',
      blocks: [
        { type: 'p', text: "Interactive, real-time learning is the only kind that works. From Dubai, Delhi or Pune, you can expect the same quality online German classes as our onsite classes. From live, interactive online sessions to individual speaking practice and assignment checks, we address the 3 core challenges learners face the most. At TGLA, online means never having to learn alone." },
      ],
    },
    {
      id: 'problem-cannot-speak',
      heading: "Problem 1: “I Studied for Months but Still Cannot Speak”",
      level: 3,
      blocks: [
        { type: 'p', text: "This is the loudest complaint about recorded courses. Without in-person teaching, nobody corrects your pronunciation and nobody asks you a question back. Our German speaking classes fix this with a hard cap of 5 to 7 students per batch. This way every student speaks and is corrected daily. A speaking lab adds confidence, and shyness should never be the reason to score less. One of our students, Rohan Verma, cleared Goethe A1 and A2 with 94+ marks each on his first attempt and credits this to the daily correction." },
      ],
    },
    {
      id: 'problem-work-full-time',
      heading: "Problem 2: “I Work Full-Time. Can I Really Manage This?”",
      level: 3,
      blocks: [
        { type: 'p', text: "Yes, and many working professionals prove it every year. Our online courses for learning German in India offer weekday, weekend and evening batches, which means you can study as per your convenience. One of our students shared how our weekend batch offered him the flexibility to study for German classes while he had a full-time job, and helped him clear Goethe A2 and B1 for the Opportunity Card. Recorded classes are always available to make up for the class you miss, and weekly diagnostics show you where you stand." },
      ],
    },
    {
      id: 'problem-which-level',
      heading: 'Problem 3: Which Level Should I Start With, and How Long Will It Take?',
      level: 3,
      blocks: [
        { type: 'p', text: "You begin at your current level, which is assessed diagnostically. Therefore, you begin where you actually should. Level A1 is the starting level for those who are complete beginners, and it takes about 2 months to complete. Our structured timeline covers levels up to B2 in about 11 months, and C1 in about 3 months. In total, training can range from 2 to 18 months, based on your target and whether you opt for regular or intensive batches. You will leave your free consultation with a score roadmap, and not a sales pitch." },
      ],
    },
    {
      id: 'best-online-german-course',
      heading: 'Best Online German Language Course: What Sets TGLA Apart',
      blocks: [
        { type: 'p', text: "Students are in a better position to evaluate options when they know what to measure. In comparing the top online German language courses, we suggest our target audience check the following five parameters: trainer credentials, study material, batch size, guidance, and mock tests. The German course is handled by Ms. Harshita Sablania (MA and Dip. German, 5+ years) and Ms. Stuti Saran (Dip. German, 10+ years), who are experts in CEFR exam prep. Study material includes Netzwerk Neu and Kontext, practice papers, audio and video resources and online exercises. 8+ full-length timed mock tests are provided, and these simulations cover Goethe and telc exams." },
      ],
    },
    {
      id: 'best-german-learning-courses',
      heading: 'Best German Learning Courses for Every Goal',
      blocks: [
        { type: 'p', text: "Not every learner has the same needs. So, our best German learning courses are structured level-by-level to align with the CEFR. You can see our levels A1 and A2 to learn how to have a confident conversation in German, be it greetings or making an appointment at the doctor’s. These levels are great for beginners." },
        { type: 'p', text: "With levels B1 and B1+, you can gain the German proficiency needed for job applications and interviews, as well as for the Chancenkarte (“Opportunity Card”) and Ausbildung applications." },
        { type: 'p', text: "Achieving level B2 gives you professional fluency for job interviews for corporate and hospital roles." },
        { type: 'p', text: "For academic fluency to prepare for exams like telc C1 Hochschule and tests like TestDaF and DSH, you can opt for levels C1 and C2." },
      ],
    },
    {
      id: 'german-classes-delhi-dwarka',
      heading: 'German Classes in Delhi at Our Dwarka Campus',
      blocks: [
        { type: 'p', text: "All our German language courses give you the flexibility to choose between online classes and offline classes at our Dwarka campus near the metro station. With the choice of online classes, you can attend classes from anywhere. Choose from various batches that run from Monday to Friday from 10 AM to 6 PM." },
      ],
    },
    {
      id: 'inside-german-courses',
      heading: 'What Is Inside Our German Language Courses',
      blocks: [
        { type: 'p', text: "With a clear focus on output, every chapter incorporates all the components of a typical lesson to help you learn German the right way. Our German language courses teach all the skills – speaking, listening, reading and writing – in detail, including practical grammar. With the help of visuals, exercises and examples, we teach all the tricky aspects of German grammar and syntax, including Dative and Accusative cases, Conditional and Konjunktiv II." },
        { type: 'p', text: "Visa interview prep, and drafting cover letters and motivation letters to help with job applications and other preparations, are a part of our courses." },
      ],
    },
    {
      id: 'diploma-vs-goethe-telc',
      heading: 'Diploma in German Language vs Goethe and telc: What Really Counts',
      blocks: [
        { type: 'p', text: "The training industry rarely talks about this problem, but many institutions hand out a diploma or completion certificate for German language training, and many learners assume that is enough for visa or admission purposes. It is not. Universities, Ausbildung providers, and embassy officers require an internationally accepted German language test like Goethe or telc. A completion certificate from TGLA strengthens your career profile, and we tell our students that the key is the official German language test. That is why we are fully committed to teaching for it." },
        { type: 'p', text: "A quick tip from our trainers: If you need an exam date fast for an Ausbildung, telc dates are generally easier to find in NCR, Delhi. Goethe exams are preferred for public universities at B2/C1 levels, and their seats are snapped up minutes after they are released." },
      ],
    },
    {
      id: 'online-german-certification',
      heading: 'Online German Certification Course for Goethe and telc',
      blocks: [
        { type: 'p', text: "Examiner-style speaking pairs and grading help you practice for Goethe, telc, ÖSD, DSH, and TestDaF. A 1-2-3 plan for B1-B2-C1/C2 helps you identify when you are exam-ready." },
      ],
    },
    {
      id: 'learn-german-2026',
      heading: 'Opportunity to Learn German in 2026',
      blocks: [
        {
          type: 'ul',
          boldLead: true,
          items: [
            'Study: Achieving B2/C1 helps you gain entry into several tuition-free public universities.',
            'Work: Knowledge of German is valued in the fields of engineering, medicine, IT and hospitality.',
            'Ausbildung: vocational training in Germany, with a monthly stipend.',
            'Opportunity Card: search for a job in Germany without a prior job offer.',
          ],
        },
      ],
    },
    {
      id: 'german-classes-delhi-fees',
      heading: 'What You Invest and What You Get From German Language Classes in Delhi with Fees',
      blocks: [
        { type: 'p', text: "Pricing is a mystery at many language institutes. Not at ours. The investment depends on your level, batch type and whether you choose regular or intensive training, so our counsellor shares the exact details. You can find our pricing reasonable when you see what’s included." },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'Talk to a Counsellor: A Quick Conversation',
      blocks: [
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "I want to study German to prepare for a master’s in Germany. Can I study it online while working full time?" },
            { speaker: 'Counsellor', text: "Of course. We have online classes from 7 am to 11 pm, from Monday to Sunday." },
            { speaker: 'Student', text: "I’ve never studied German. Will I get lost in a large class?" },
            { speaker: 'Counsellor', text: "Never. Batches have only 5-7 students, so you speak in every class and get corrected immediately." },
            { speaker: 'Student', text: "Will your certificate be sufficient for my university application?" },
            { speaker: 'Counsellor', text: "To be frank, universities need Goethe or telc. We prepare you for the exam with 8+ timed mock tests." },
            { speaker: 'Student', text: "This is what I wanted to hear. What is the next step?" },
            { speaker: 'Counsellor', text: "Book a free level assessment and consultation. We will create a personalized plan for you there." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Start Your German Journey Today',
    text: "Your German journey needs a trainer who corrects you, a class which helps you stay consistent and a personalized plan aimed at a recognized exam. Join the learners who chose TGLA for their Goethe, telc and Germany goals and book your free consultation today. Call +91 11 4058 3726 or WhatsApp +91 92179 99511 to reserve a spot for the next class.",
    whatsappMessage: "Hi TGLA, I would like to book a free level assessment and consultation for the German language course.",
  },
};

// -------------------------------------------------------------
// JAPANESE
// -------------------------------------------------------------
export const japaneseContent: CoursePageContentData = {
  slug: 'japanese-language',
  h1: 'Learn Japanese Online And Offline',
  intro: [
    "The relationship between Japan and India strengthens in 2026 and those who speak Japanese find themselves at the center of the action. If you’ve been considering it, this is a good time to start learning Japanese. We refer you to our instructional videos where a certified Japanese speaker corrects you in real time. Our online Japanese course in India is flexible. You can follow it week by week, or do it at your own pace. Read on to find out who can benefit from it, what is covered and what the next steps are.",
    "Most of the pages about this course give you a list of institutions and that’s it. This page takes you beyond that. It explains the ins and outs of our online Japanese classes in India. It discusses what each level of the JLPT assesses and answers the three questions students typically ask.",
  ],
  sections: [
    {
      id: 'japanese-program-at-a-glance',
      heading: 'The Japanese Program at a Glance',
      blocks: [
        {
          type: 'table',
          columns: ['Feature', 'Details'],
          rows: [
            ['Programme', 'Japanese Language Program from JLPT N5 to N1 Level'],
            ['Curriculum', '25 lessons including final test and daily-life conversation check'],
            ['Batch Size', '5 to 7 students'],
            ['Online Batch', 'Available on all days from 7 AM to 11 PM'],
            ['Offline Center', 'Dwarka Sector 13, Delhi. Monday to Friday from 10 AM to 6 PM'],
            ['Books and Media', 'Minna no Nihongo, Genki and Tobira along with other workbooks, writing practice, audio and video practice'],
            ['Lead Trainer', 'Ms. Kashish Ahlawat, Diploma in Japanese, 6+ years of teaching'],
          ],
        },
      ],
    },
    {
      id: 'three-problems-learners-search',
      heading: 'Three Problems Learners Search For in 2026',
      blocks: [
        { type: 'p', text: "Learners never begin by asking which institute is best. They ask smaller, more individualized questions. The TGLA team hears the same 3 questions every week. The table below shows each question and our answer." },
        {
          type: 'table',
          columns: ['What people search', 'Why it worries them', 'How we solve it'],
          rows: [
            ['“Three scripts feel impossible.”', 'Hiragana, Katakana and Kanji seem to be an enormous wall of symbols.', 'Lesson 1 focuses on hiragana, with 5 lessons dedicated to each. From Lesson 6 we incorporate Katakana with 5 lessons and start practicing stroke order for Kanji.'],
            ['“What is your schedule like, and which level do you think I need?”', 'Many learners have a hard time gauging which JLPT level they are at and how long it will take them to progress to the next level.', 'Your counsellor compares your target level to the JLPT, suggests a batch, and tells you about the price during an initial consultation. All fees and timing are out in the open.'],
          ],
        },
        { type: 'p', text: "Behind this is a common issue in the language learning industry. Many teachers teach grammar and vocab separately, and leave speaking practice for the end, creating students who can read and write Japanese, but are mute when faced with a Japanese speaker. At TGLA, we do things differently. Each class has numerous activities focusing on vocabulary, grammar, and drills, followed by a quiz and listening activity. The course finishes with a speaking activity, and a learner is ready to have a conversation with a Japanese person." },
      ],
    },
    {
      id: 'why-learn-japanese-2026',
      heading: 'Why Learn Japanese in 2026?',
      blocks: [
        { type: 'p', text: "As part of a deal signed by Japan and India in August 2025, it has been agreed that in the next five years, 500,000 Indians and Japanese shall exchange visits between their respective nations, of whom about 50,000 Indians will go to Japan to work. Further, Japan has promised to increase its language training efforts along with its JLPT test centers. Currently there are about 53,000 Japanese learners in India (2024)." },
        { type: 'p', text: "The question then is what can you do with the language? Learners typically focus on visas, degrees or jobs." },
        {
          type: 'ul',
          boldLead: true,
          items: [
            'IT and engineering: bridge roles between Indian teams and Japanese clients.',
            'Translation, Interpretation and Subtitling',
            'Hospitality, Tourism and Aviation: service roles, where a polite Japanese skill is an add-on.',
            'Study and Exchange Programs in Japan',
          ],
        },
        { type: 'p', text: "Our learners are already on this path. One testimonial credits clearing JLPT N3 with 92 percent accuracy before a technical interview with a Tokyo software company, and another credits N2 coaching for a bilingual role as a project manager. At TGLA, we can’t guarantee any result, because effort eventually decides it, but we help you with structure, practice, and feedback. The rest is up to you to show up and speak." },
      ],
    },
    {
      id: 'japanese-training-stage-by-stage',
      heading: 'Japanese Language Training, Stage by Stage',
      blocks: [
        { type: 'p', text: "Good Japanese language training works the same way a staircase does – step by step. At TGLA, our syllabus covers both vocab and grammar points, and practice pattern drills, with a review quiz at the end. Here’s how the five stages work." },
        {
          type: 'table',
          columns: ['Stage', 'Lessons', 'Focus'],
          rows: [
            ['1', '1-5', 'Greetings, numbers, time, and counters, with hiragana lines, and word practice'],
            ['2', '6-10', 'Katakana practice, everyday routines, and listening'],
            ['3', '11-15', 'Pattern practice, and kanji practice from Lesson 12 onwards'],
            ['4', '16-21', 'Kanji practice, reading and listening'],
            ['5', '22-25', 'Revision drills and final test, including daily life conversation practice'],
          ],
        },
        { type: 'p', text: "The final test assesses a range of skills including your grammar, vocabulary, listening, reading, and speaking, as well as your practice of everyday life conversation (shopping, directions, etc.) as you will be doing in Japan." },
      ],
    },
    {
      id: 'japanese-speaking-classes',
      heading: 'Japanese Speaking Classes That Break the Silence',
      blocks: [
        { type: 'p', text: "The first habit to break is silence. Our Japanese speaking classes will have you practise short structured conversations from the early lessons, to train your mouth as quickly as your eyes. Your trainer will correct your pronunciation and pitch, and a batch of 5 to 7 means no place to hide. In our classes, students tell us they find the listening drills and teacher accent, along with JLPT samples, easier." },
      ],
    },
    {
      id: 'jlpt-trainer',
      heading: 'Learn from a Trainer That Knows The JLPT Path',
      blocks: [
        { type: 'p', text: "Your trainer impacts your progress more than any app. Ms. Kashish Ahlawat, our lead Japanese trainer at TGLA, holds a diploma in Japanese and has taught for over 6 years. She specializes in JLPT prep and listening, and Keigo (polite) business Japanese." },
      ],
    },
    {
      id: 'best-online-japanese-course',
      heading: 'Choosing the Best Online Japanese Language Course',
      blocks: [
        { type: 'p', text: "Every institute claims the top spot, so use a checklist instead of a slogan." },
        {
          type: 'table',
          columns: ['Check', 'Typical app or recorded course', 'TGLA live course'],
          rows: [
            ['Speaking correction', 'Rare', 'In class, within a batch of 5 to 7'],
            ['Kanji support', 'Flashcards only', 'Stroke-order drills and memory techniques'],
            ['Exam direction', 'Generic', 'JLPT-aligned books and practice material'],
            ['Conversation test', 'None', 'Final daily-life conversation check'],
            ['Schedule', 'Fixed videos', 'Live online batches (7 am to 11 pm)'],
          ],
        },
        { type: 'p', text: "Run every provider through these checks. The best online Japanese language course is the one that passes all of them. TGLA was built around this test. If a provider cannot answer one of these checks clearly, look elsewhere." },
      ],
    },
    {
      id: 'online-japanese-course-india',
      heading: 'Online Japanese Language Course in India: Learn from Home',
      blocks: [
        { type: 'p', text: "Distance should never impact your future. With TGLA, you learn online and interactively. This means a student in Pune is given the same trainer attention as a student in Patna, or Dwarka for that matter. Online batches are run 7 days a week from 7 am to 11 pm, so you can pick a time that’s most convenient for you. After you choose your slot, your counsellor confirms it." },
      ],
    },
    {
      id: 'japanese-classes-dwarka',
      heading: 'Japanese Language Classes in Dwarka',
      blocks: [
        { type: 'p', text: "We follow the method of convenience in the placement of our classrooms. Japanese language classes in Delhi are offered in air conditioned rooms at our Dwarka Campus (Sector 13, opposite Dwarka Metro Station and close to the Radisson Blu hotel). If you need a Japanese language course in Delhi that provides you with air conditioned classrooms, a library and an examination simulation lab, then TGLA can provide it all for you. We conduct offline sessions from Monday to Friday from 10 am to 6 pm and the campus is closed on weekends." },
      ],
    },
    {
      id: 'japanese-classes-delhi-fees',
      heading: 'Japanese Language Classes in Delhi with Fees: What to Ask First?',
      blocks: [
        { type: 'p', text: "We recommend you keep it simple when it comes to price talk. You should ask what the fees include – books, writing sheets, audio aids, quizzes, and the final test. Before you part with your money, your TGLA counsellor will review the components with you, so you are completely aware of your spending. You are provided a list of items you are charged for. You can pay through several modes as explained to you during the same consultation. You can use our WhatsApp contact to get in touch with us for further information and queries." },
      ],
    },
    {
      id: 'diploma-vs-jlpt',
      heading: 'Diploma in Japanese Language or Online Japanese Certification Course?',
      blocks: [
        { type: 'p', text: "There are two phrases that confuse students the most. A diploma in Japanese language and an online Japanese certification course sound the same, but mean different things. The JLPT (Japanese Language Proficiency Test) is the official means to validate your Japanese language ability, offered at five levels (N5 to N1). Our course is a language course to help you prepare for the test. Completing our course is different from officially having the JLPT test result. At TGLA, we are upfront with students as universities and employers ask for JLPT test scores. Pick your preferred test date with your counsellor." },
        { type: 'p', text: "N5 and N4 contain basic Japanese language, taught in a classroom, from Hiragana and Katakana to simple and slow conversation." },
        { type: 'p', text: "N3 is the bridge between the Japanese language taught in the classroom and that used in real life." },
        { type: 'p', text: "N2 and N1 contain Japanese language for various situations in the real world and professional life." },
        { type: 'p', text: "Check the official website of the Japanese Language Proficiency Test for the latest dates and details of the registration." },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'A Quick Chat with Our Counsellor',
      blocks: [
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "I’ve never studied Japanese. Is it too late for me to start?" },
            { speaker: 'Counsellor', text: "Not at all! Lesson 1 starts with Japanese greetings and hiragana, so you can start from zero!" },
            { speaker: 'Student', text: "What about kanji?" },
            { speaker: 'Counsellor', text: "We start introducing kanji from Lesson 12, and we use different memory tricks along the way." },
            { speaker: 'Student', text: "I’m from outside of Delhi. Can I still join?" },
            { speaker: 'Counsellor', text: "Of course! We have online batches every day from 7 am to 11 pm." },
            { speaker: 'Student', text: "What should I do next?" },
            { speaker: 'Counsellor', text: "You should book a free consultation. We will assess your goal and recommend the appropriate batch." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Taking The First Step Towards Learning Japanese',
    text: "Every week you delay is practice you lose. Book your free consultation at TGLA, share your goal and walk away with a clear plan. Call or WhatsApp +91 92179 99511, or write to care@tglalearning.com. As the Japanese saying goes, a journey of a thousand miles begins with a single step.",
    whatsappMessage: "Hi TGLA, I would like to book a free consultation for the Japanese language course.",
  },
};

// -------------------------------------------------------------
// IELTS
// -------------------------------------------------------------
export const ieltsContent: CoursePageContentData = {
  slug: 'ielts-preparation',
  h1: 'The Best IELTS Coaching in Delhi, India: Achieve The Band You Need without The Guesswork',
  intro: [
    "A single band can make or break a visa, university seat or job offer. That’s why many candidates in Delhi look for the best IELTS coaching before they even book their test. At The Global Language Academy, our team is made up of IELTS experts who have trained and worked in the UK and Australia and have experience in a range of fields including engineering, medicine and finance. We developed our program around one key thing: a clear, direct path to your target band with no surprises or unknowns. Here is how it works.",
    "In 2026, candidates around the world think differently about IELTS. Many ask how online prep affects IELTS, what the most challenging section is and how to overcome it, and how to prepare for the computer-delivered test. The Global Language Academy has a 4.9/5 rating, and 7000+ students have trained at our center. Each batch takes an average of 2-3 months of training, with 5-7 students per class and unlimited mock tests.",
  ],
  sections: [
    {
      id: 'gap-in-ielts-coaching',
      heading: 'The Gap in Most IELTS Coaching, and How TGLA Closes It',
      blocks: [
        { type: 'p', text: "Most coaching halls follow the same pattern. Long lectures, a large book of tips, and at the end one mock test. The Founder and Director of TGLA, Ms. Pinki Rana, brings 20+ years of education leadership to the table and set up this academy to fill the void between teaching and real scores. Thus, TGLA tracks progress every week, practice is assessed against criteria used by examiners, and each student gets a prescription, not just a pile of notes. This is why we boast a 90%+ exam and career success rate." },
      ],
    },
    {
      id: 'problem-stuck-at-same-band',
      heading: 'Problem 1: Stuck at the Same Band? Go for IELTS Classes in Delhi That Focus on Diagnosis First',
      level: 3,
      blocks: [
        { type: 'p', text: "Many students practise relentlessly and still don’t progress. Often it is because nobody showed them which part of a skill is costing them marks. An example at TGLA is a student who was stuck for months at a 6.5 in Writing. She improved to a 7.5 in Writing and an 8.0 in Speaking after customized speech blueprints and 1-1 feedback at TGLA. Our IELTS classes in Delhi focus on individual diagnostics and continual individual correction of essays. Results are subjective but clarity always helps." },
      ],
    },
    {
      id: 'problem-online-or-offline',
      heading: 'Problem 2: Online or Offline? Which Format Should You Choose?',
      level: 3,
      blocks: [
        { type: 'p', text: "Many aspirants lose weeks debating the format instead of starting. We have an IELTS Exam Preparation Course in both offline and online formats at Dwarka, with 5 to 7 students and the same mock test platform in both. The Global Language Academy gives you the flexibility of choosing the format that is more convenient for you, and your counsellor helps you decide in a free session. In either case you get the platform and practice on screens that replicate the computer-delivered IELTS test." },
      ],
    },
    {
      id: 'problem-which-centre',
      heading: 'Problem 3: Not Sure Which IELTS Coaching Centre In Delhi Is Worth Your Time?',
      level: 3,
      blocks: [
        { type: 'p', text: "Every IELTS coaching center in Delhi claims to have the top IELTS scorers. You should assess an IELTS coaching center based on the following parameters." },
        {
          type: 'ol',
          items: [
            'Batch Size. The ideal size of an IELTS coaching center batch should not exceed 10.',
            "Trainer’s Credentials.",
            'Quality of Mocks. A good coaching center gives recorded mocks to its students.',
          ],
        },
      ],
    },
    {
      id: 'preparing-for-ielts-delhi',
      heading: "Preparing for the IELTS in Delhi? Here’s How We Help",
      blocks: [
        { type: 'p', text: "It’s said that test day rewards the calm and practiced. And for good reason. You’ll want to see the real screens and face the real timing well before test day. Our unlimited offline and computer-delivered mock simulations, along with our timed diagnostics, and TGLA trainers’ reviews of your mock tests, recreate those conditions. Also, our trainers help with time management, to end each section on time. By the time test week comes, you should be familiar with the test format." },
      ],
    },
    {
      id: 'best-ielts-coaching-india',
      heading: 'Best IELTS Coaching in India, Trusted Across Cities',
      blocks: [
        { type: 'p', text: "Our reputation precedes us. Prospective students researching the best IELTS coaching in India usually start with reviews, and there, they read how our learners received Band 8.0 for UK medical registration and admission to a Master’s at the University of Manchester. At The Global Language Academy, we enjoy a 4.9/5 star alumni rating, and our faculty credentials are public. Compare us honestly." },
        {
          type: 'table',
          columns: ['Starting point', 'Outcome shared by learners'],
          rows: [
            ['Stuck at 6.5 in Writing', 'Writing 7.5 and Speaking 8.0 after one-to-one feedback'],
            ['Overall 6.0', 'Overall 7.5 in 6 weeks with reading techniques'],
            ['Hospital shifts, little free time', 'Overall Band 8.0 for UK medical registration'],
            ['Strong listening, needed polish', 'Listening 8.5 and Speaking 8.0 with cue-card drills'],
          ],
        },
      ],
    },
    {
      id: 'online-ielts-classes-india',
      heading: 'Online IELTS Classes in India, Live and Interactive',
      blocks: [
        { type: 'p', text: "Distance should never limit the quality of your preparation. Students from smaller towns prefer online IELTS classes in India for the same reason as you – highly interactive online classes with plenty of speaking practice and individual feedback. TGLA online classes are conducted daily from 7 am to 11 pm with the help of online whiteboards." },
      ],
    },
    {
      id: 'online-ielts-typical-week',
      heading: 'Online IELTS Coaching Classes: A Typical Week With Us',
      blocks: [
        { type: 'p', text: "A week should not feel overwhelming. You should attend live sessions, practice cue-card responses, submit essays for correction, and take a practice test. Every week we do diagnostics to show you your progress. This helps us stay motivated. The online classes are highly interactive so we provide plenty of opportunities to practice. There are recorded lectures which we use for revision." },
      ],
    },
    {
      id: 'offline-ielts-dwarka',
      heading: 'Offline IELTS Exam Preparation at Our Dwarka Campus',
      blocks: [
        { type: 'p', text: "Some students prefer a structured learning environment, and we understand and respect that. Our Sector 12 Training Center in Dwarka has air-conditioned classrooms, a computer testing facility, a language lab and a well-stocked library. The Global Language Academy has batches Monday to Friday from 10 am to 6 pm. This is convenient for students as it is close to the metro. Real-time corrections help students learn faster." },
      ],
    },
    {
      id: 'offline-ielts-who-should-choose',
      heading: 'Offline IELTS Exam Classes in India: Who Should Choose Them',
      blocks: [
        { type: 'p', text: "Many students benefit from, and enjoy, learning with their peers and in a structured environment. Learners living near our center often enjoy, and benefit from, our fixed routines. Distractions at home often help students decide which mode they should select. Choose this mode if peer interactions help you." },
      ],
    },
    {
      id: 'three-phase-roadmap',
      heading: 'The 3-Phase Roadmap Inside Every Batch',
      blocks: [
        { type: 'p', text: "Each batch has a three-phase journey. This is planned and structured this way to simplify the process for students. Each phase is described below." },
        {
          type: 'table',
          columns: ['IELTS Learning Path', 'Description', 'Benefits'],
          rows: [
            ['1. Diagnostic Baseline', 'Assessment of grammar, vocabulary, and speaking', 'Personalized study plan'],
            ['2. Skill Immersion', 'Corrections, essay examples, and speaking practice', 'Improves weak areas'],
            ['3. Mock Simulator Series', '8+ full-length, examiner-graded mocks', 'Confidence in taking the IELTS'],
          ],
        },
      ],
    },
    {
      id: 'what-you-get-with-tgla',
      heading: 'What You Get With TGLA',
      blocks: [
        {
          type: 'ul',
          items: [
            'Cambridge Books 1 to 18 IELTS past papers (both oral and written)',
            'As many offline and computer-delivered mock simulations as you want',
            'AI simulation and weekly diagnostics',
            'Daily corrected essays',
            'Individual speaking practice and drills',
            'Study Abroad and Visa guidance after the result',
          ],
        },
      ],
    },
    {
      id: 'ielts-learning-2026',
      heading: 'IELTS Learning in 2026',
      blocks: [
        { type: 'p', text: "In 2026, many aspirants will consider several countries and choose the one that best aligns with their career goals. A proven English test score (IELTS) will help them keep all their options open. Apart from the test, you’ll be equipped with skills that last a lifetime, for example, clear, structured writing, speaking and reading." },
      ],
    },
    {
      id: 'fees-and-starting-level',
      heading: 'Your Questions about Fees and Your Starting Level',
      blocks: [
        { type: 'p', text: "Two questions come up on almost every call. The first is about fees. Our counsellors are very transparent during a free diagnostic session, and several alumni talk about the EMI (equated monthly instalment) option. The second question is about being behind. But the diagnostic session sets a personal baseline for all participants, so no one is behind. Bring your target band and your timeline and we can work out a plan." },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'Talk to Our Counsellor: A Quick Conversation',
      blocks: [
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "I got 6.5 last time and I need 7.5." },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Yes, we start with a diagnostic baseline to determine which section is pulling your scores down." },
            { speaker: 'Student', text: "Is online coaching as good as offline?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Both are identical. A batch has 5 to 7 students, and there are regular mock tests." },
            { speaker: 'Student', text: "How long will it take?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "The program lasts for 2 to 3 months." },
            { speaker: 'Student', text: "How do I enroll?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "WhatsApp us at +91 92179 99511 to fix your 45-minute consultation." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Book Your Free Counselling Today',
    text: "Your target band is nearer than it appears. Decide between offline and online, and walk away with your first strategy session built around your goal. At TGLA, we provide small batches, real mock tests, and honest counselling from the first session. Take the first step today.",
    whatsappMessage: "Hi TGLA, I would like to book a free 45-minute counselling session for IELTS coaching.",
  },
};

// -------------------------------------------------------------
// PTE
// -------------------------------------------------------------
export const pteContent: CoursePageContentData = {
  slug: 'pte-academic',
  h1: 'PTE Online Classes That Give You Results, Not Promises',
  intro: [
    "Scoring 79+ in PTE Academic does not generally test your intelligence. It tests your method, your feedback and your timing. That is why thousands of aspirants looking for PTE online classes in 2026 compare batch sizes, trainers and mock tests before parting with their money. Over the last six years, we have had thousands of aspirants compare us to other academies, and more than 7000 aspirants have trained with us across more than 1500 batches. We understand the reason for your search. We offer a plan instead of a motivational speech.",
    "Different aspirants aim to achieve different goals in 2026. Some want a study visa; some want a skilled migration profile; and some want a job in the healthcare sector. Most want a computer-based test (CBT); some want a short preparation window; and some want scoring feedback that is as authentic as Artificial Intelligence (AI). The PTE Strategy Program at The Global Language Academy is tailor-made for such an approach. It comprises 5-7 students per batch and helps aspiring students achieve a score in the range of 65-79 in PTE Academic and PTE UKVI. Read on to know more.",
  ],
  sections: [
    {
      id: 'pte-course-at-a-glance',
      heading: 'Your PTE Course at a Glance',
      blocks: [
        {
          type: 'table',
          columns: ['Feature', 'What you get'],
          rows: [
            ['Mode', 'Live online (7 days, 7 AM to 11 PM) or offline at Dwarka, Delhi (Mon to Fri, 10 AM to 6 PM)'],
            ['Duration', '1 to 3 months'],
            ['Batch Size', '5 to 7 students'],
            ['Target score', '65+ to 79+ in PTE Academic and PTE UKVI'],
            ['Practice', 'Pearson official Practice Material, Access to scored practice platform, 8+ full-length examiner-graded mocks'],
            ['First step', 'Free diagnostic counselling and 45-minute consultation'],
          ],
        },
      ],
    },
    {
      id: 'problem-with-most-coaching',
      heading: 'The Problem With Most Coaching, and How We Fix It',
      blocks: [
        { type: 'p', text: "Walk into most coaching centers and you will notice the same thing: lecture-style classes, unfinished recorded videos, and a squeezed-in mock test at the very end. Our Founder and Director, Ms. Pinki Rana, with 20+ years in education, started TGLA to fill this gap between classroom teaching and real exam outcomes. Unlike other academies, we assess our learners’ progress every week and give learners a score roadmap instead of an attendance certificate. Because of this one change, we are able to say 90%+ of our learners successfully achieve their target exam scores and career goals." },
      ],
    },
    {
      id: 'pte-three-questions',
      heading: 'PTE Online Coaching That Answers The Three Questions Every Aspirant Googles',
      blocks: [],
    },
    {
      id: 'problem-real-attention',
      heading: 'Problem 1: Will online classes give me real attention or will it just be a video call?',
      level: 3,
      blocks: [
        { type: 'p', text: "This is the first doubt we hear on almost every counselling call. Many PTE aspirants think PTE online coaching means a crowded screen, and a trainer who doesn’t learn your name. Batches at TGLA are capped at 5 to 7 students, and therefore, every student gets a chance to speak in every single class. There are interactive whiteboard sessions, speaking rooms, recorded lectures, and digital evaluations. One student who was sceptical about online coaching later praised the staff at TGLA for their support and approachability." },
      ],
    },
    {
      id: 'problem-score-stuck',
      heading: 'Problem 2: Why is my score stuck at 65 even though I practice every day?',
      level: 3,
      blocks: [
        { type: 'p', text: "There is no relation between effort and score plateaus. It usually happens because you don’t know which factor is draining your score. For example, a student who began at 58 reached 81 out of 90 within 3 weeks, after diagnostic score analysis showed that fluency was dropping in Summarize Spoken Text. The Global Language Academy uses the same method for all students, i.e. a diagnostic baseline first, followed by an analysis of each task after every mock test. They provide task-related templates for all 20 types of tasks, including Describe Image, Re-Tell Lecture, Repeat Sentence, and Write From Dictation." },
      ],
    },
    {
      id: 'problem-right-coaching',
      heading: 'Problem 3: How do I pick the right coaching without wasting my time and money?',
      level: 3,
      blocks: [
        { type: 'p', text: "Many institutes leave you guessing with vague promises. With PTE training online and offline, we’ve got you covered with weekday, weekend and evening batches. And of course, all charges, timings and durations are disclosed in the first counselling session. We know the pressure of juggling work, studies or hospital shifts. That’s why we’ve designed flexible batches. And, a diagnostic counselling session at TGLA gives you a chance to sample our classes, and learners love our EMI options and transparency." },
      ],
    },
    {
      id: 'inside-live-batches',
      heading: 'What Happens Inside Our Live Batches',
      blocks: [
        { type: 'p', text: "PTE training online involves much more than just a set of recorded lectures. We have a 3-phase system that differentiates our training from others. Phase one of our training involves setting a diagnostic baseline for each student by evaluating their grammar, vocabulary and speaking skills and then creating an individualized study plan. Phase two is focused on skills practice and immersion involving interactive dialogues and structured essays. Lastly, phase three is focused on complete exam practice, simulation and review. We prepare students for the real deal with 8+ full-length, timed and examined mock tests." },
      ],
    },
    {
      id: 'from-day-one',
      heading: 'Join Us to Get All These From Day One',
      blocks: [
        {
          type: 'ul',
          items: [
            'Pearson’s Official Preparation Materials',
            'Access to the scored practice platform',
            'Completion of all 20 PTE task types with example templates',
            'Simulated scoring inside our computer testing lab',
            'Daily essay corrections and speaking practice',
            'Study abroad and visa advisory with score in hand',
          ],
        },
      ],
    },
    {
      id: 'best-pte-coaching-online',
      heading: 'Is this the Best PTE Coaching Online?',
      blocks: [
        { type: 'p', text: "Reputation is earned by specifics. Test all institutes by these five questions. Is the batch small enough to give speaking practice time? Are PTE and IELTS trainers certified? Are mock tests scored the same way as the real ones? Is there a defined process to improve weak tasks? Can you speak to a counsellor prior to payment?" },
        { type: 'p', text: "Great coaching delivers these five things. TGLA follows the same. This is one of the many reasons why Ms. Hardika (HoT, Lead PTE & IELTS Coach) and other coaches have an outstanding track record. She also has a Master’s in English Literature and specializes in coaching Band 7.5 to 8.5+ for IELTS and PTE Academic 79+. Our Academy is ISO 9001:2015 certified and our documentation follows process and quality in curriculum design, faculty and coaching." },
        {
          type: 'table',
          columns: ['What We Value', 'Typical Classroom Experience', 'TGLA'],
          rows: [
            ['Class size', 'Too many to get speaking time', '5 to 7 students'],
            ['Tests', 'Few, at the end', '8+ examiner-graded tests and weekly diagnostics'],
            ['Scoring', 'Guesswork', 'AI scoring practice'],
            ['Post test', 'No extra help', 'Study and visa guidance'],
          ],
        },
      ],
    },
    {
      id: 'pte-coaching-dwarka',
      heading: 'PTE Coaching in Dwarka, Delhi',
      blocks: [
        { type: 'p', text: "If you like learning in a real classroom, you can take our classes at our Sector 12 training center. Our students enjoy various facilities such as an AC library, digital listening and practice labs, and individual study cabins. Our batches run Monday to Friday, 10 am to 6 pm. Live, online batches run seven days a week. Our Sector 13 office is next to the metro station, near the Radisson Blu hotel." },
      ],
    },
    {
      id: 'pte-coaching-india',
      heading: 'PTE Coaching in all Cities of India',
      blocks: [
        { type: 'p', text: "Our online, live batches help students in smaller towns or other cities of India learn with the same facilities as our students in Delhi. Since our online desk is open from 7 am to 11 pm, you can choose a convenient time to study, even before work or after college." },
      ],
    },
    {
      id: 'scope-of-pte-2026',
      heading: 'Where Your Score Can Take You: Scope of Learning PTE in 2026',
      blocks: [
        { type: 'p', text: "A strong PTE score is more than just a number on a report. Some of our learners have utilized their PTE results to claim Australian skilled migration points, obtain a UK Healthcare work visa and receive an unconditional offer from the University of Melbourne. In 2026, as more people evaluate study and work destinations before committing, our computer-based test with a short lead time to prepare continues to attract students, nurses, engineers and working professionals. Our advisory team can help you leverage your PTE score in SOPs, embassy interviews and job applications." },
        {
          type: 'stats',
          items: [
            { value: '7,000+', label: 'learners trained' },
            { value: '1,500+', label: 'global batches' },
            { value: '3,000+', label: 'international certifications' },
            { value: '4.9/5', label: 'alumni rating' },
          ],
        },
      ],
    },
    {
      id: 'who-should-join-pte',
      heading: 'Who Should Join Us?',
      blocks: [
        { type: 'p', text: "A prevailing thought in 2026 is “The computer will score me, so I need to practice like the computer.” We agree with this logic and that is why our mock tests are on the real platform. A beginner, with little exposure to Pearson-style tasks, can practice with us because the PTE course starts at your current level as opposed to where the syllabus assumes you’re at. If you resonate with any of the profiles below, then this is for you." },
        {
          type: 'ul',
          items: [
            'Prospective students wishing to apply to universities in Australia, UK and Canada',
            'Individuals wishing to migrate to these countries under the skilled migration program',
            'Healthcare personnel seeking work visas to these countries',
            'Test takers seeking ways to get out of the rut of repeatedly scoring below their target scores',
          ],
        },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'Talk to Our Counsellor: A Quick Conversation',
      blocks: [
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "Hi, I work until 6 PM, is it possible for me to attend PTE classes?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Sure. Since online classes are offered from 7 AM to 11 PM, we can enroll you in an evening or weekend class." },
            { speaker: 'Student', text: "Will I get personal attention during class?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "Yes, each class has 5 to 7 students only and the trainer provides feedback on the essays and speaking drills." },
            { speaker: 'Student', text: "What about fee and duration?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "The programme runs for 1 to 3 months and we provide a free diagnostic test to assess your strengths and weaknesses." },
            { speaker: 'Student', text: "When do I start?" },
            { speaker: 'Ms. Priya Arora (Counsellor)', text: "You can start immediately. Just message us on WhatsApp at +91 92179 99511 to book your free 45-minute consultation." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Book Your Free Counselling Today',
    text: "You have a target score and we can help you reach it! Meet our expert trainers for a personalized score roadmap and learn the best ways to get there. When you enroll with us, you’re guaranteed a small batch (5 to 7 students), mentors with PBI training, and Pearson practice. You won’t find a better option to prep for your test than TGLA!",
    whatsappMessage: "Hi TGLA, I would like to book a free 45-minute consultation for PTE coaching.",
  },
};

// -------------------------------------------------------------
// FRENCH
// -------------------------------------------------------------
export const frenchContent: CoursePageContentData = {
  slug: 'french-language',
  h1: 'Online French Language Classes',
  intro: [
    "How would it feel to order coffee in Paris, clear the TEF Canada exam or run a meeting with a French-speaking client? Each of these can become your reality when you stick to online French classes. The team at The Global Language Academy has vast experience in teaching French as a foreign language and understands your situation perfectly. Many Indian students give up within weeks because nobody makes them speak. Here is how we change that.",
    "Check out this page for an in-depth analysis on how our online French classes in India work, the levels you would clear, what is DELF/DALF and how it helps you.",
  ],
  sections: [
    {
      id: 'why-learn-french-2026',
      heading: 'Why Learn French in 2026',
      blocks: [
        { type: 'p', text: "French is not a ‘nice to have’ skill any longer. The International Organisation of La Francophonie’s (OIF) report released in March 2026, states that French is the fourth most spoken language in the world and the second most learned foreign language with 396 million speakers and 170 million students respectively. With French, you increase your chances of employment, admission to universities and also qualify for various visas." },
        { type: 'p', text: "For a pragmatic example, Immigration, Refugees and Citizenship Canada (IRCC) keeps up its French-language category draws in Express Entry until 2026. During January-May 2023, there were 7 draws which invited 30,500 candidates at cut-offs of 393 to 419, while the general Canadian Experience Class draws ran far higher. Niveaux de compétence linguistique canadiens (NCLC) 7 equals an understanding of French and adds up to 50 bonus CRS points if paired with English at Canadian Language Benchmark 5 (CLB 5) or above. That is why our TGLA counsellors make a note of your TEF Canada/TCF Canada exam target on your first day. To know the latest draws and numbers, always refer to IRCC’s official website." },
        { type: 'p', text: "“French is too hard.” “I will forget it in a month.” “Online classes never work.”" },
        { type: 'p', text: "We hear these 3 thoughts weekly. TGLA has solutions to these problems. Here’s how we deal with the top 3 issues French learners face." },
      ],
    },
    {
      id: 'top-3-french-problems',
      heading: 'Top 3 Problems Faced by French Learners (and How we Address Them)',
      blocks: [],
    },
    {
      id: 'french-problem-cant-speak',
      heading: "Problem 1: “I watch lessons, but I still can’t speak.”",
      level: 3,
      blocks: [
        { type: 'p', text: "Not all learning happens through lessons. Many language teaching apps and videos focus on individual words and sentence structures. Speaking to a real person in class is important to build up your oral skills. At TGLA, the trainer fixes a student’s writing and pronunciation issues on the spot. This improves your French in a very structured way." },
      ],
    },
    {
      id: 'french-problem-which-level',
      heading: "Problem 2: “Which Level or Certificate do I Actually Need?”",
      level: 3,
      blocks: [
        { type: 'p', text: "Searches like “DELF or TEF?” show the scale of the confusion this creates. The answer to this depends on your goal. Study in France suggests that DELF/DALF is the way to go, while for Canadian PR, the suggestion is TEF Canada/TCF Canada at NCLC 7 or above. In a free consultation, our counsellors identify your goal to a particular level and timeline and provide it to you before you make a financial commitment to a course." },
      ],
    },
    {
      id: 'french-problem-time-and-cost',
      heading: "Problem 3: “How long will it take and how much will it cost?”",
      level: 3,
      blocks: [
        { type: 'p', text: "Learners want a clear answer, and many institutes ignore this. The length of our programme is between 2 to 18 months, and it depends on the level you intend to attain. Further down, you will see a table showing each level. The cost of the programme also depends on the level and batch you join, and therefore, our counsellors provide the exact amount after a quick level check, nothing is hidden." },
      ],
    },
    {
      id: 'french-nine-phase-cycle',
      heading: 'French Language Training Built on a Nine-Phase Weekly Cycle',
      blocks: [
        { type: 'p', text: "Random lessons don’t lead to fluency. Our French language training at TGLA is structured to incorporate nine phases weekly. They include vocabulary, listening, grammar, speaking, reading, writing, pronunciation, cultural activity and review test. You study the Inspire French series from Inspire 1 to Inspire 4, which is accompanied by workbooks, audios and videos, and practice papers for the DELF exam." },
      ],
    },
    {
      id: 'french-speaking-classes',
      heading: 'French Speaking Classes That Put You in Conversation From Week One',
      blocks: [
        { type: 'p', text: "Of course there are areas beyond speaking that matter as well, like grammar, but speaking, especially in the beginning, can help you land the job and get you understood. That’s why at The Global Language Academy our French speaking classes focus on self-introductions at A1 level, role-plays at A2 level, debates at B1 level and formal presentations and group defense at B2 level. Your trainer corrects your accent in every single class as we keep the groups small." },
        { type: 'p', text: "Experience matters at TGLA. Ms. Saloni Awasthi, our lead French trainer, holds a master’s degree in French and has over seven years of experience including time in Canada. She specializes in the DELF, DALF and TEF Canada exams and preparation, and knows what the examiners reward." },
      ],
    },
    {
      id: 'best-online-french-course',
      heading: 'What makes the best Online French Course?',
      blocks: [
        { type: 'p', text: "Every Institute claims to be the best. Instead of going by claims, test each provider against 5 essential checks." },
        {
          type: 'ol',
          items: [
            'Live classes, not recordings',
            'A small batch where students speak every day',
            'A real exam trainer',
            'Weekly timed mock tests',
            'Clear pathway to an official certificate',
          ],
        },
        { type: 'p', text: "A course that clears these essential 5 checks is definitely worth considering. TGLA’s live, online French batch is scheduled 7 days a week at your convenience from 7 am to 11 pm. Book your class and the rest is on us." },
      ],
    },
    {
      id: 'french-levels-syllabus-timeline',
      heading: 'Online French Language Course in India: Levels, Syllabus and Timeline',
      blocks: [
        { type: 'p', text: "Milestones keep the motivation high. We follow the CEFR framework, from A1 to C2 levels, for our online French language course in India. You get a placement test to assess your starting point." },
        {
          type: 'table',
          columns: ['Level', 'What You Learn', 'Typical Duration'],
          rows: [
            ['A1', 'Basic words for greetings, numbers, family members, food and directions for a true beginner', '8 weeks'],
            ['A2', 'Simple ways of talking about daily activities and past events, short dialogues', '8 weeks'],
            ['B1', 'Talking and expressing opinions, formal letters, and general affairs', '12 weeks'],
            ['B1 Plus', 'A bridge to upper-intermediate fluency', '8 weeks'],
            ['B2', 'Formal debate and writing essays', '8 weeks'],
            ['DALF C1 and C2', 'Advanced tasks and debate', '12 weeks each'],
          ],
        },
        { type: 'p', text: "These durations are estimates. Your starting level, attendance and daily practice will impact your progress." },
      ],
    },
    {
      id: 'french-diploma-certification',
      heading: 'Diploma in French Language and Online French Certification Course',
      blocks: [
        { type: 'p', text: "It’s proof that matters to employers, universities and immigration offices. For A1 to B2, it’s DELF and for C1 to C2 it’s DALF, both by France Éducation international. Our online French certification course tracks and prepares you for these exams and includes timed mock tests. We also coach TEF Canada and TCF Canada for immigration to Canada. Go through the official websites for latest information." },
      ],
    },
    {
      id: 'french-classes-delhi-dwarka',
      heading: 'Our French Classes in Delhi are Held at our Dwarka Campus',
      blocks: [
        { type: 'p', text: "Want to study in a classroom? We offer French classes in Delhi at our Dwarka campus which is opposite the metro station and nearby Radisson Blu, Sector 13. Our classes are held Monday through Friday from 10 AM-6 PM. The classes are held in air conditioned classrooms and are situated nearby a library, listening lab and exam simulators. If you are looking for a French language course in Delhi with both modes available, TGLA allows students to choose offline or online learning based on their convenience. Come take a look at our campus." },
      ],
    },
    {
      id: 'french-classes-delhi-fees',
      heading: 'French Language Classes in Delhi with Fees: What to Ask Before You Pay',
      blocks: [
        { type: 'p', text: "Our pricing policy is meant to be clear. You should always know what you’re paying for. Ask your course provider if the fees include learning materials, mock tests, trainer corrections and a certificate. At TGLA, your counsellor provides a detailed breakdown of fees based on your goals and after a free level assessment. You pay only for what is necessary. To get this process started, you can contact us by WhatsApp." },
      ],
    },
    {
      id: 'french-careers',
      heading: 'The Importance of Learning French: Potential Careers',
      blocks: [
        { type: 'p', text: "A career in your field of interest is what ultimate French learning should aim for. Those seeking to gain advanced French skills and knowledge to attain university degrees or employment opportunities should consider learning French." },
        {
          type: 'ul',
          boldLead: true,
          items: [
            'Canada PR: French-category Express Entry draws + bonus CRS points',
            'Study in France & Europe: DELF B2 or DALF profiles applications',
            'MNCs & corporate: Support & negotiation in French',
            'Hospitality, Tourism & Aviation: French in guest interaction',
            'Teaching, Translation & Content creation: French with Global Brands & Schools',
          ],
        },
        { type: 'p', text: "Reviews on our course page by learners mention scoring a DELF B1 at 88/100 in their first attempt with our coaching for Canada PR points. At TGLA, results are dependent on your effort, however with the right coaching, the route gets shorter. Book a free session to know more." },
      ],
    },
    {
      id: 'why-learners-choose-tgla-french',
      heading: 'Why Learners Choose TGLA for French',
      blocks: [
        { type: 'p', text: "With us you get:" },
        {
          type: 'ul',
          items: [
            'Live online & classroom sessions in Dwarka, 7 days a week',
            'Limited to 5-7 learners per batch',
            'Inspire series',
            'Weekly diagnostic tests',
            'TEF Canada and TCF Canada coaching',
            'Free counselling & level assessment',
          ],
        },
        { type: 'p', text: "Numbers strengthen our claim. We have trained over 7000+ learners in over 1500 batches, over 3000 of them have International certifications. Our first attempt success rate for careers is above 90%, and learners rate us 4.9/5. The Global Language Academy is also ISO 9001:2015 certified. Each of these is a reason learners put their trust in us." },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'A Quick Chat With Our Counsellor',
      blocks: [
        { type: 'p', text: "This is usually what the first conversation looks like, so you know what to expect." },
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "I work from 9 to 6. Can I really learn French online?" },
            { speaker: 'Counsellor', text: "Yes. Our online batches run 7 days a week, from 7 am to 11 pm, so you can pick a slot as per your convenience." },
            { speaker: 'Student', text: "I am, however, concerned that I might just end up listening and not speaking." },
            { speaker: 'Counsellor', text: "Not to worry, each batch has 5 to 7 students only, and you end up speaking and your trainer corrects you." },
            { speaker: 'Student', text: "What about my goal of Canadian PR?" },
            { speaker: 'Counsellor', text: "Yes, we cover that. Our aim is to get you to the NCLC 7 or above with TEF Canada/TCF Canada." },
            { speaker: 'Student', text: "What next?" },
            { speaker: 'Counsellor', text: "You must book a free counselling session. This is where your level is checked and your study plan is created." },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Start Your French Journey This Week',
    text: "Every week you wait is a week of practice lost. Book your free consultation at TGLA, take a level check and leave with a personal study plan. Call or WhatsApp +91 92179 99511, or write to care@tglalearning.com. Your first confident French sentence is closer than you think.",
    whatsappMessage: "Hi TGLA, I would like to book a free consultation for the French language course.",
  },
};

// -------------------------------------------------------------
// HOME PAGE
// -------------------------------------------------------------
export const homeContent: CoursePageContentData = {
  slug: 'home',
  h1: 'Speak a New Language. Clear Your Exam. Step Into a Global Career.',
  intro: [],
  sections: [
    {
      id: 'home-intro',
      heading: 'Speak a New Language. Clear Your Exam. Step Into a Global Career.',
      blocks: [
        { type: 'p', text: "Are you looking for a foreign language institute in Delhi that provides training and guarantees results? Look no further! The Global Language Academy (TGLA) provides certified training in German, French, Japanese, Spoken English and IELTS/PTE training through small batches and weekly simulation tests. Our academy in Dwarka is rated 4.9/5 by Alumni and trusted by 7,000+ learners across 1,500+ batches. We create customized packages for learners who wish to achieve a German/Canadian Visa or a Japanese Job or anything else that helps our learners conquer their goals!" },
      ],
    },
    {
      id: 'three-things-people-google',
      heading: '3 Things People Google Before Joining A Language Class, and How We Answer Them',
      blocks: [
        { type: 'p', text: "Our counsellors speak to a lot of learners who have the same apprehensions, and rightfully so. Several language institutes sell promising packages and deliver mediocre training; this is exactly what TGLA aims to close the gap on. Here’s how we answer their concerns." },
      ],
    },
    {
      id: 'home-problem-attention',
      heading: "Problem 1: “Will I get real attention, or get lost in a crowd?”",
      level: 3,
      blocks: [
        { type: 'p', text: "At TGLA, every class is limited to 5-7 students, so your trainer checks your essays and corrects your pronunciation in every single class. One student even told us she spoke for 20 minutes straight! Small classes buy you individual focus. A good language school in Delhi should give you this." },
      ],
    },
    {
      id: 'home-problem-first-attempt',
      heading: "Problem 2: “Can I clear Goethe, DELF, JLPT, IELTS or PTE on the first attempt?”",
      level: 3,
      blocks: [
        { type: 'p', text: "International exams are costly and anxiety-inducing. We help you with a suite of foreign language courses focused on the goal of preparing you for the international standardized exam. Each course is benchmarked to the standards of Goethe, TELC, DELF, JLPT, IELTS, PTE and similar bodies. You take 8+ full-length, strict time-limit, examiner-graded, mock tests. Our trainers are from Goethe, British Council, and IDP. And our first-attempt success rate is at 90%+." },
      ],
    },
    {
      id: 'home-problem-which-language',
      heading: "Problem 3: “Which language and level actually fit my career or visa plan?”",
      level: 3,
      blocks: [
        { type: 'p', text: "It takes months to recover from the wrong course. A student trying to earn TEF Canada gets little benefit from a course aligned with other objectives. That is why each learner at TGLA undergoes a diagnostic baseline assessment to start. This is followed by a 45 minute consultation to map the target exam, level and timeline. Our study and visa advisory includes tuition free German public universities, APS certificate verification and applications for Ausbildung and other professional certifications for Canada, Australia and UK. We provide a score roadmap rather than just a class." },
      ],
    },
    {
      id: 'foreign-language-courses-delhi',
      heading: 'Foreign Language Courses in Delhi Designed Around Real Goals',
      blocks: [
        { type: 'p', text: "Choose your language and we will take you from the first alphabet to the last certificate. We ensure our courses are level-wise, CEFR aligned to ensure that a beginner is welcome as much as an aspiring professional aiming for a C1 level." },
        {
          type: 'table',
          columns: ['Levels/Target', 'Duration'],
          rows: [
            ['German (Goethe/TELC) A1-C2', '2-18 months'],
            ['French (DELF/TEF) A1-C2', '2-18 months'],
            ['Japanese (JLPT) N5-N1', '25 lessons + final test'],
            ['Spoken English (C1 Fluency and Accuracy) A1-C2', '3 months core, 2 months add-on'],
            ['IELTS (Band 7.5+)', '2-3 months'],
            ['PTE Academic (Score 79+)', '1-3 months'],
          ],
        },
        { type: 'p', text: "Every batch is kept small at 5-7 students and every course ends with simulation of the real exams. IELTS students get to prepare with Cambridge past papers (Books 1-18) and computer-delivered mocks. For PTE, learners get to practice with the official Pearson prep materials for all 20 task types." },
      ],
    },
    {
      id: 'why-learners-love-us',
      heading: 'Why Learners Love Us!',
      blocks: [
        { type: 'p', text: "The Global Language Academy has its roots in Ms. Pinki Rana, who, after 20+ years of international education/consulting, realized that the same standard coaching methods, while effective in aiding fluency and achieving scores, were rarely met. Now, 6 years later, TGLA keeps providing world-class language services, is ISO 9001:2015 certified and maintains a 4.9/5 rating for over 50 Google reviews. For a consistent track record of sincere, patient coaches, the institution keeps earning accolades and rightfully so, best foreign language institute in Delhi." },
      ],
    },
    {
      id: 'faculty-behind-results',
      heading: 'The Faculty Behind Our Results',
      blocks: [
        { type: 'p', text: "You learn from mentors, not unverified tutors. Ms. Harshita Sablania and Ms. Stuti Saran teach German. Ms. Saloni Awasthi and Mr. Akash Yadav, certified French teachers with exposure to Canada, handle DELF, DALF and TEF Canada. Ms. Kashish Ahlawat teaches JLPT N5 to N1. Ms. Hardika teaches IELTS, PTE and Spoken English. Ms. Priya Arora, with 20+ years of experience in admission counselling, leads our admissions counselling services. Mr. Shivank, with 5+ years of experience in study abroad counselling, is an expert in visa support." },
      ],
    },
    {
      id: 'four-step-method',
      heading: 'Our 4-step Method',
      blocks: [
        { type: 'p', text: "We follow a clear, unambiguous and single-minded methodology in teaching. It is a refined methodology TGLA has developed after 1500+ batches. Each student goes through the same 4 steps." },
        {
          type: 'ul',
          boldLead: true,
          items: [
            'Learn: Learn structure and vocabulary, and important grammar through accredited faculty, in a CEFR aligned fashion.',
            'Practice: Practice through meaningful, contextualized dialogues, and drill important sounds and pronunciations.',
            'Grow: Prepare through timed, mocks, and evaluative practice for IDP, British Council, and Goethe tests.',
            'Go Global: Achieve your international education goals. Through preparation for your university SOPs, embassy interviews and helping you obtain your university placement, we go the extra mile to give you the edge.',
          ],
        },
      ],
    },
    {
      id: 'online-or-offline',
      heading: 'Foreign Language Courses Online or Offline? Choose What Works For You',
      blocks: [
        { type: 'p', text: "We understand the constraints of your busy schedule. Weekdays, weekends and evenings, we teach in formats that work for you." },
      ],
    },
    {
      id: 'home-online-courses',
      heading: 'Online Courses, Live from Anywhere',
      level: 3,
      blocks: [
        { type: 'p', text: "Our online foreign language courses are interactive, not pre-recorded. We provide whiteboard sessions and live speaking rooms. Also included are recorded lectures, digital assessments and a speaking practice room all available seven days a week from 7 AM to 11 PM. TGLA has mock-tests for Goethe, DELF, JLPT, IELTS and PTE and prepares students for these online. We track our students’ progress on a weekly basis." },
      ],
    },
    {
      id: 'home-offline-classes',
      heading: 'Offline Classes near Dwarka Metro',
      level: 3,
      blocks: [
        { type: 'p', text: "For onsite lessons, we are located near the city centre in Sector 12, Dwarka and teach Monday to Friday from 10 AM to 6 PM. Classes are in air-conditioned and sound treated cabins equipped with digital listening and exam simulation labs and testing booths. A library is also available on site. A short metro ride from Dwarka or other areas in Delhi NCR will get you to us." },
      ],
    },
    {
      id: 'future-of-learning-languages',
      heading: 'The Future of Learning Foreign Languages',
      blocks: [
        { type: 'p', text: "Learning a foreign language in 2026 has become more valuable as a ‘skill’ rather than a ‘bonus’ on your resume. German remains attractive due to factors including tuition-free public universities, vocational training with stipends and other opportunities with the ‘Opportunity Card’ (Chancenkarte) requiring German at least at A2 or B1 levels. French helps to access Canada’s Express Entry and points through the TEF/TCF and also to access France through DELF. Japanese with JLPT offers bilingual project roles in Tokyo while PTE and IELTS remain the key to Australia, U.K, Canada, etc. Digital and computerized formats of assessments are on the rise and our labs simulate the same including IELTS being delivered through a computer and PTE being AI scored." },
      ],
    },
    {
      id: 'what-learners-are-thinking',
      heading: 'What Learners Are Thinking',
      blocks: [
        { type: 'p', text: "The current learner is busier than ever before. They have three questions; Will this get me a visa or a job? Will I have time for this given my work commitments? Will I actually speak or practice or just take tests? The best foreign language programs address all three questions together. That is why we focus on speaking first along with career guidance and practice for interviews in MNCs." },
      ],
    },
    {
      id: 'how-to-choose-course',
      heading: 'How to Choose The Right Foreign Language Course',
      blocks: [
        {
          type: 'ul',
          boldLead: true,
          items: [
            'Batch Size: Look for small batches and don’t be shy to ask about the average class strength.',
            'Faculty: Ask about the teachers who will be instructing you and their area of specialization.',
            'Practice tests: Insist on examiner-grade practice tests.',
            'Counseling: Choose a program which provides foreign language counseling for visa or job goal.',
          ],
        },
        { type: 'p', text: "We hold ourselves up to these four tests. TGLA is happy to be judged against them, and serious learners wanting to evaluate the best institute for foreign language training in India can verify them for themselves during a free consultation. They can ask us any question they have." },
      ],
    },
    {
      id: 'real-results',
      heading: 'Real Results from Real Learners',
      blocks: [
        {
          type: 'ul',
          items: [
            "“I cleared my Goethe B2 exam on my first attempt and secured admission for my Master’s at the Technical University of Munich!” – Rohit Sen",
            "“Raised my overall score from 6.0 to 7.5 in just 6 weeks.” – Gaurav Taneja, IELTS",
            "“Scored 84/90 in my PTE Academic exam!” – Abhishek Sen",
          ],
        },
      ],
    },
    {
      id: 'counsellor-conversation',
      heading: 'A Short Chat with our Counsellor',
      blocks: [
        { type: 'p', text: "This is a typical first chat at our admissions desk." },
        {
          type: 'chat',
          lines: [
            { speaker: 'Student', text: "Hello Ma’am, I want to learn German for a job in Germany, but I am a complete beginner." },
            { speaker: 'Counsellor', text: "Welcome! That is a very common starting point. You would begin at A1 in a batch of 5 to 7 students." },
            { speaker: 'Student', text: "Will I learn to speak or only to write the exam?" },
            { speaker: 'Counsellor', text: "Both, the classes are speaking first and lessons are given in German with corrections, followed by Goethe style mock tests, each week." },
            { speaker: 'Student', text: "I work till evening; can I attend classes online?" },
            { speaker: 'Counsellor', text: "Yes, we have online, weekend and evening classes. You can also come to our Dwarka center." },
            { speaker: 'Student', text: "What about fees?" },
            { speaker: 'Counsellor', text: "We provide batch and fee details after a free level assessment. Would you like to book a demo class?" },
          ],
        },
      ],
    },
  ],
  closing: {
    heading: 'Book Your Free Consultation Today',
    text: "Your global journey starts with the right skills, and the first step is free. Ms. Priya Arora will provide you level evaluation, answer your queries regarding fee and batches, or you can have a 45 minute personalised session with a lead trainer to get your customized score roadmap. Visit our training centre at Second Floor, Plot No 20, Rd Number 203, Parmanand Colony, Pocket 8, Block B, Sector 12 Dwarka, New Delhi 110078. Call 011 4058 3726, WhatsApp +91 92179 99511 or +91 92176 69511, or email us at care@tglalearning.com.",
    whatsappMessage: "Hi TGLA, I would like to book a free consultation for a language course.",
  },
};
