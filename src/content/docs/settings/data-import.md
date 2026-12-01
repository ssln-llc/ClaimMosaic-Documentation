---
title: "Import Data"
description: "Import claims, contacts, and companies from another system."
sidebar:
  order: 3
---

Use **Settings → Import Data** to move claims, contacts, and companies from another CRM or spreadsheet. An AI assistant suggests how your columns match Claim Mosaic fields. Nothing is saved until you select **Import**.

:::note[Feature Availability]
Import Data is available on all plans. It requires billing permission, which Owners have by default.
:::

## Import Your Files

1. **Upload:** Add up to 10 Excel, CSV, TSV, or TXT files (25 MB each, 25,000 rows total). Select **Upload and analyze**, or **Map columns myself**.
2. **Map:** Check what each file contains and where its columns go. Review columns marked **Check**. To change a suggested mapping, edit it or describe the change and select **Revise mapping**.
3. **Preview:** Select **Preview import**. Review the counts and new list values, and fix anything marked **Must fix**.
4. **Import:** Confirm you've checked the mapping and preview, then select **Import**.

Claims that already exist are skipped. Matching contacts and companies are reused.

:::caution
The assistant can misread columns, names, or dates. Check the preview carefully, then spot-check a few claims after importing.
:::
