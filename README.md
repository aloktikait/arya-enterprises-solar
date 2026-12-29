# ARYA ENTERPRISES — Solar Management System (Rebuilt & Fixed)

Clean, zero-dependency, offline-capable web application matching the exact **ARYA ENTERPRISES** dashboard model and forest-green sidebar design.

## Key Fixes Included
1. **Collapsible Green Sidebar (`☰` Three-Line Menu)**: Click the three-line menu button on the Dashboard (or any page) to smoothly open/close the full green sidebar strip containing all 17 modules (slide-over drawer with backdrop on mobile).
2. **Zero 404 Broken Images**: Replaced missing `/assets/aistudio/...jpg` seal on **Solar Agreement** with a crisp built-in SVG **Authorized Vendor Seal & Stamp**, plus custom Seal/Signature image upload in **Settings**.
3. **Clean Official 4-Page PM Surya Ghar RTS Agreement (Annexure 2)**: Removed stray `22` text and duplicated `/consumer/consumer/` wording.
4. **Reconciled Financial Engine**: Single source of truth across Dashboard, Customer, Advance Payment, Receipts, Expenses & Reports. Discounts are never counted as Bank Transfer receipts.
5. **Exact Proportional `Sales Overview` Bar Chart**: Linear Y-axis scaling (`0L` to dynamic max), toggleable **Monthly Only / Include Total**, and consistent rounding.
6. **Zero Clipping & Zero Header Collisions**: Unclipped legends in **Solar System Wise Sales**, clean spacing in **Recent Activities**, responsive KPI cards, and full-width search placeholders.
7. **Complete 100% Bilingual Toggle (`हिंदी / EN`)**: Available right on the **Dashboard** and every page, with zero stray Hinglish labels in EN mode.
8. **Safe WhatsApp/Call/SMS Validator**: Blocks broken `wa.me/4873` links when numbers are missing/masked and offers quick inline phone fix.
9. **Separate Modules**: Distinct views for `Advance Payment` vs `Receipt`, `Solar Products` vs `Inventory`, and `Customer` vs `Master Excel (Sync)`.
10. **Safer Data Controls**: Moved `Reset All Data` into **Settings** with double confirmation.

## How to Bring Your 48 Real Clients
1. Open your old site (`https://arya-enterprises-solar.netlify.app/`).
2. Click **Master Excel (Download)** to export your CSV sheet.
3. Open **Master Excel (Sync)** in this app and upload the file — our smart cleaner auto-fixes typos (`SMTKIARN` → `Smt. Kiran`, `Bank Lone` → `Bank Loan`), deduplicates receipt IDs, and flags incomplete phone numbers.

## How to Publish to Netlify
Drag and drop the `arya-enterprises-solar` folder directly into Netlify Drop (`https://app.netlify.com/drop`) — zero build step required!
