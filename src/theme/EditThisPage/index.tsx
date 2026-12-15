import React from "react";
import OriginalEditThisPage from "@theme-original/EditThisPage";
import { useDocsVersion } from "@docusaurus/plugin-content-docs/client";

// Show "Edit this page" only on pages that can still change:
// the Unreleased docs, and unversioned sections such as Release Notes.
// Both use the version name "current". Released versions are frozen.
export default function EditThisPage(props) {
  let versionName: string | undefined;
  try {
    // Version of the docs section this page belongs to
    versionName = useDocsVersion().version;
  } catch {
    // Not inside a docs section: keep the default behaviour
    return <OriginalEditThisPage {...props} />;
  }

  if (versionName !== "current") {
    return null;
  }

  return <OriginalEditThisPage {...props} />;
}
