import type { Metadata } from "next"

import { AccountSettings } from "@/components/galaxy/account-settings"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Account",
  description: "Galaxy Home profile, notifications, and sample usage.",
}

export default function AccountPage() {
  return (
    <>
      <AccountSettings />
      <PageMood mood="teal" />
    </>
  )
}
