import React from "react";
import AppShell from "./AppShell";

// Direct component imports to allow full static HTML pre-rendering (SSG) in Astro
import HomePage from "./pages/HomePage";
import Projects from "./projects";
import ExperiencePage from "./pages/ExperiencePage";
import BlogPage from "./pages/BlogPage";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

// Markdown layouts
import BlogMarkdownLayout from "./pages/blog/BlogMarkdownLayout";
import ExperienceMarkdownLayout from "./pages/experience/ExperienceMarkdownLayout";
import CaseStudyMarkdownLayout from "./pages/case-study/CaseStudyMarkdownLayout";

type PageType =
  | "home"
  | "projects"
  | "experience"
  | "experience_detail"
  | "case_study_detail"
  | "skills"
  | "contact"
  | "blog"
  | "blog_detail";

interface AppWrapperProps {
  page: PageType;
  children?: React.ReactNode;
  blogPosts?: any[];
  blogFrontmatter?: any;
  experienceFrontmatter?: any;
  caseStudyFrontmatter?: any;
  experiencePosts?: any[];
}

export default function AppWrapper({
  page,
  children,
  blogPosts,
  blogFrontmatter,
  experienceFrontmatter,
  caseStudyFrontmatter,
  experiencePosts,
}: AppWrapperProps) {
  return (
    <AppShell showFooter={page === "home"}>
      {page === "home" && <HomePage />}
      {page === "projects" && <Projects />}
      {page === "blog" && <BlogPage blogPosts={blogPosts} />}
      {page === "blog_detail" &&
        (blogFrontmatter ? (
          <BlogMarkdownLayout frontmatter={blogFrontmatter}>
            {children}
          </BlogMarkdownLayout>
        ) : null)}
      {page === "experience" && <ExperiencePage experiencePosts={experiencePosts} />}
      {page === "experience_detail" &&
        (experienceFrontmatter ? (
          <ExperienceMarkdownLayout frontmatter={experienceFrontmatter}>
            {children}
          </ExperienceMarkdownLayout>
        ) : null)}
      {page === "case_study_detail" &&
        (caseStudyFrontmatter ? (
          <CaseStudyMarkdownLayout frontmatter={caseStudyFrontmatter}>
            {children}
          </CaseStudyMarkdownLayout>
        ) : null)}
      {page === "skills" && <Skills />}
      {page === "contact" && <Contact />}
    </AppShell>
  );
}
