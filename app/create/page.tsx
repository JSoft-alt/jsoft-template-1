import type { Metadata } from "next"

import { CreateHome } from "@/components/galaxy/create-home"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Create",
  description: "Draft a Galaxy Home layout: shell, light, view, and name.",
}

export default function CreatePage() {
  return (
    <>
      <CreateHome />
      <PageMood mood="plum" />
    </>
  )
}
