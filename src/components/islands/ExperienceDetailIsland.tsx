import React from "react";
import AppShell from "../AppShell";
import ExperienceMarkdownLayout from "../pages/experience/ExperienceMarkdownLayout";

export default function ExperienceDetailIsland({
  frontmatter,
  children,
}: {
  frontmatter: any;
  children?: React.ReactNode;
}) {
  return (
    <AppShell>
      {frontmatter ? (
        <ExperienceMarkdownLayout frontmatter={frontmatter}>
          {children}
        </ExperienceMarkdownLayout>
      ) : null}
    </AppShell>
  );
}
