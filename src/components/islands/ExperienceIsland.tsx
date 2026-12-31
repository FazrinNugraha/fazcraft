import React from "react";
import AppShell from "../AppShell";
import ExperiencePage from "../pages/ExperiencePage";

export default function ExperienceIsland({ experiencePosts }: { experiencePosts?: any[] }) {
  return (
    <AppShell>
      <ExperiencePage experiencePosts={experiencePosts} />
    </AppShell>
  );
}
