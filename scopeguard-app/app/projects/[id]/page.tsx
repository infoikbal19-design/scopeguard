import { Suspense } from "react";
import { ProjectPage } from "@/components/project-page";

export default function Page() {
  return (
    <Suspense>
      <ProjectPage />
    </Suspense>
  );
}
