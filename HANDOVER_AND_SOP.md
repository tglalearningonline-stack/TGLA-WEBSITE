# The Global Language Academy (TGLA) — Official Website Handover Document

**Live Website:** [https://tglalearning.com](https://tglalearning.com)  
**Handover Date:** November 2026  
**Client:** The Global Language Academy (TGLA)  
**Primary Repository:** [https://github.com/tglalearningonline-stack/TGLA-WEBSITE.git](https://github.com/tglalearningonline-stack/TGLA-WEBSITE.git)  

---

## 1. Executive Summary & Project Deliverables

This document constitutes the formal technical and operational handover of the **The Global Language Academy (TGLA)** official website and digital infrastructure.

### Key Deliverables Completed:
1. **Full-Stack Next.js 16 Web Application:** Built on React 19, TypeScript, and Tailwind CSS.
2. **Dedicated Cloud Database (Supabase PostgreSQL):** Replaces legacy flat-file CMS with a secure, real-time relational database for blogs, authors, and category management.
3. **Advanced Admin Blog Studio (`/admin`):** Fully custom, high-contrast, modern blog management portal with rich-text formatting (H1/H2, callout boxes, lists, links, inline images) and permanent category control.
4. **Automated Student Lead Capture System:** Connected to 7 dedicated Google Forms and Google Sheets pipelines for instant admissions tracking.
5. **Full SEO & Tracking Infrastructure:** Pre-configured Google Analytics 4, Google Tag Manager (`GTM-THGJLFR9`), Google Ads Conversion Tracking (`AW-18556093589`), Schema.org structured data, and automated XML sitemaps.
6. **Mobile-First & High-Performance Design:** 0.4-second First Contentful Paint (FCP) and Largest Contentful Paint (LCP) with full responsive support across phones, tablets, and desktops.

---

## 2. Quick Access & Credentials Directory

| Resource | URL / Access Path | Credentials / Access Notes |
| :--- | :--- | :--- |
| **Official Live Website** | [https://tglalearning.com](https://tglalearning.com) | Public |
| **Admin Blog Studio** | [https://tglalearning.com/admin](https://tglalearning.com/admin) | **Email:** `tglalearning.online@gmail.com`<br>**Password:** `TGLA@!@#$` |
| **Live Blogs Page** | [https://tglalearning.com/blogs](https://tglalearning.com/blogs) | Public |
| **Source Code Repository** | [GitHub: TGLA-WEBSITE](https://github.com/tglalearningonline-stack/TGLA-WEBSITE.git) | Branch: `main` |
| **Cloud Database** | [Supabase Dashboard](https://supabase.com/dashboard) | Project: `iuhbbsadlpfyfhoggjgm` |
| **Official Contact Email** | `care@tglalearning.com` | Academy Care & Admissions |

---

## 3. Standard Operating Procedure (SOP): Managing Blogs

The custom blog portal allows the TGLA content and academic team to write, edit, format, and delete articles without touching any code.

### Step 1: Log in to the Admin Portal
1. Open 👉 **`https://tglalearning.com/admin`** in any browser.
2. Enter the admin credentials:
   - **Email:** `tglalearning.online@gmail.com`
   - **Password:** `TGLA@!@#$`

### Step 2: Creating a New Blog Post
1. Click **"+ New Post"** at the top left.
2. Complete the post details:
   - **Title:** Enter your headline (e.g., *"How to Score Band 8.0 in IELTS Writing Task 2"*).
   - **Category:** Select a category (e.g., `IELTS`, `German`, `French`, `Japanese`, `PTE`, `Spoken English`).
   - **Author:** Set to `TGLA Academic Team` or individual faculty name.
   - **Read Time:** Auto-calculated based on word count.
   - **Excerpt:** 1–2 sentence summary displayed on the card preview.
3. Write your content in the **Rich-Text Editor**:
   - **Headings:** Use `H1 Large` for major themes and `H2 Section` for sub-points.
   - **Formatting:** Use **Bold** (`Ctrl+B`), *Italic* (`Ctrl+I`), and <u>Underline</u> (`Ctrl+U`).
   - **Key Takeaways:** Click **"Feature Box"** to insert a highlighted student tip callout.
   - **Lists:** Use Bulleted or Numbered lists for readability.
   - **Dividers & Links:** Insert horizontal separation dividers and course page links.
4. Click **"Save & Publish"**. The post is instantly synchronized with the Supabase database and live on `/blogs`.

### Step 3: Managing Categories
1. In the Admin Dashboard, click **"Manage Categories"**.
2. **Add Category:** Enter the category name (e.g., *"Spanish"*) and click **Add**.
3. **Delete Category:** Click the trash icon next to any unused category. It is permanently removed from the Supabase database.

---

## 4. Student Lead Capture & Admissions CRM

All consultation buttons, course hero inquiry forms, and contact forms route directly into dedicated Google Forms and Google Sheets pipelines.

| Course / Page | Direct Google Form Link | Connected Sheet Purpose |
| :--- | :--- | :--- |
| **Home & About (General)** | [TGLA Common Form](https://docs.google.com/forms/d/e/1FAIpQLScrKYxkYDW45bm2UX7l-hFzyKEt5CU4jw8o9pfH4IXauHsivg/viewform?usp=dialog) | General consultation & center visit leads |
| **German Language (A1–C2)** | [German Course Form](https://docs.google.com/forms/d/e/1FAIpQLSduzH2xHvNWRNFM_L5xKQJd4Obot1b6xt8zi61FJmTXucq01w/viewform?usp=publish-editor) | Goethe-Zertifikat & Ausbildung leads |
| **French Language (A1–C2)** | [French Course Form](https://docs.google.com/forms/d/e/1FAIpQLSck42kMHxcCpSB_ZwevAIWDoioNKZZ4l04uUDsePd8yW_3kBA/viewform?usp=publish-editor) | DELF/DALF & Canada TEF/TCF immigration leads |
| **Japanese Language (N5–N1)** | [Japanese Course Form](https://docs.google.com/forms/d/e/1FAIpQLSe4mXaG6DKsWXACFYwn4XUipGhIbLyTvYEkcH-InRR_PBdieg/viewform?usp=publish-editor) | JLPT certification & SSW work visa leads |
| **PTE Academic** | [PTE Academic Form](https://docs.google.com/forms/d/e/1FAIpQLSdGSt7guoIuphk0N1abNnM4eiwp-FE0bzIx-OU6KqFL_NxiYA/viewform?usp=publish-editor) | AI Pearson mock test & score booster leads |
| **IELTS Masterclass** | [IELTS Masterclass Form](https://docs.google.com/forms/d/e/1FAIpQLSfZYq_bBn-gpB0IsSQmaxu6DxGKv6WlA2Fa-Uh4uOmylsdzrQ/viewform?usp=publish-editor) | IDP / British Council Band 8+ target leads |
| **Spoken English & Fluency** | [Spoken English Form](https://docs.google.com/forms/d/e/1FAIpQLScuekDkmG5-kl2Ck36IpFhFfXrzfCd4Wzc_kFXzTdKSwmEjlQ/viewform?usp=publish-editor) | Corporate communication & fluency leads |

> [!TIP]
> **Admissions Team Setup:** In each Google Form, open the **Responses** tab > click **three dots (⋮)** > check **"Get email notifications for new responses"** so counsellors receive immediate alerts on incoming student inquiries.

---

## 5. Technical Architecture & Environment Variables

### Tech Stack:
- **Framework:** Next.js 16 (App Router)
- **Runtime:** Node.js 20 LTS / 22
- **Language:** TypeScript
- **Styling:** Tailwind CSS with minimal modern radii
- **Database:** Supabase PostgreSQL
- **Hosting Target:** Hostinger Web App / VPS or Netlify CI/CD

### Production Environment Variables (Stored in Hosting Dashboard):
```env
NEXT_PUBLIC_SUPABASE_URL=https://iuhbbsadlpfyfhoggjgm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_HBJ8KfwfkCU4XNlgNgfdKQ_w9BUy_WQ
SUPABASE_SERVICE_ROLE_KEY=[Your Supabase Service Secret Key]
```

---

## 6. Official Academy Contact Information & Branch Details

The website displays standardized academy contacts across all headers, footers, and WhatsApp widgets:

1. **Admissions Desk (Landline):** `011 4058 3726`
2. **Primary WhatsApp Helpline:** `+91 92179 99511`
3. **Student Support WhatsApp:** `+91 92176 69511`
4. **Official Email:** `care@tglalearning.com`

### Campus Locations:
* **Sector 12 Training Center:**
  Second Floor, Plot No 20, Rd Number 203, Parmanand Colony, Pocket 8, Block B, Near City Centre, Sector 12 Dwarka, New Delhi 110078  
  [Directions on Google Maps](https://maps.app.goo.gl/MjoAJesxjva2uNEX8?g_st=ic)
* **Sector 13 Registered Office:**
  3rd Floor, Plot No 94, PKT-10, Dwarka Sector 13 (Opp. Metro Station, Near Radisson Blu Hotel), New Delhi 110078

---

*Handover document prepared for The Global Language Academy (TGLA) — All rights reserved.*
