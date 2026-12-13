# ReFurnish

ReFurnish is a proposed furniture resale, donation, recycling, and pickup
platform. It helps people find a useful next step for furniture and appliances
they no longer need, especially when moving home or relocating.

The platform is intended to connect furniture owners with second-hand buyers,
NGOs and donation centres, furniture recyclers, and local transportation or
pickup providers.

## The problem

Getting rid of large household items can be difficult:

- Finding a genuine second-hand buyer takes time, and offers may be too low.
- People may not know which charities or donation centres accept usable items.
- Convenient municipal collection for bulky furniture may not be available.
- Moving heavy items requires suitable transport and can add expense.

Items that could be reused or recycled may consequently be left unused or
disposed of without a suitable recovery option.

## The proposed solution

ReFurnish is intended to provide one place to explore ways to pass furniture on.
Depending on an item's condition and the owner's preference, the platform will
help guide them toward resale, donation, recycling, or pickup. Buyers and
community or service partners can participate through their corresponding
platform areas.

## Platform modules

The planned experience consists of seven main pages or areas:

1. **Home Page** — Introduces ReFurnish, explains the available ways to rehome
   furniture, and guides visitors to the relevant platform area.
2. **Login & Registration** — Provides account access and registration for
   platform participants.
3. **Furniture Marketplace** — Lets visitors discover furniture offered for
   reuse or resale.
4. **Upload Furniture** — Gives furniture owners a place to submit an item for
   resale, donation, recycling, or another supported option.
5. **Details & Requests** — Presents information about an item and supports
   requests or follow-up between the people involved.
6. **User & Partner Dashboard** — Provides a workspace for users and service
   partners to follow their relevant activity.
7. **Admin Dashboard** — Provides an administrative area for managing the
   platform.

These are planned module descriptions based on the project brief; they do not
claim that every page or capability has already been implemented.

## Intended participants

- **Furniture owners** who are moving or clearing items from their homes.
- **Second-hand buyers** looking for pre-owned furniture and appliances.
- **NGOs and donation centres** that accept suitable items.
- **Furniture recycling companies** that recover usable materials.
- **Local pickup and transportation providers** that can help move bulky items.
- **Platform administrators** who oversee platform operations.

## Typical user journey

1. A furniture owner visits ReFurnish and learns about the available options.
2. They create or access an account, then submit details about an item.
3. The item is made available to the appropriate buyer or partner pathway.
4. An interested participant submits a request or arranges follow-up.
5. The item is collected, reused, donated, or recycled as appropriate.

The exact eligibility rules, request process, payment arrangements, and pickup
workflow are not specified yet.

## Project goals

- Make furniture resale and donation options easier to discover.
- Help connect usable items with potential new owners and donation partners.
- Support responsible recycling for items that cannot be reused.
- Reduce the effort and uncertainty involved in arranging furniture pickup.
- Encourage reuse and better end-of-life outcomes for household items.

## Current implementation

The project is a set of static HTML, CSS, and JavaScript pages. The home page,
marketplace, product listing form, and admin dashboard are linked together.
Products created from the listing form are shown in the marketplace and the
admin furniture list. The admin dashboard's **Add Product** button opens the
same listing form. The admin furniture list also includes the eight featured
marketplace products.

Product listings are stored in the browser's `localStorage` under the
`refurnishProducts` key. This keeps them after a reload in the same browser
profile, but does not publish or synchronize them across devices or users. A
shared online marketplace requires a backend and database.

The login page includes a separate **Admin Login** button. Demo credentials are
defined in `admin-auth.js` (`admin@refurnish.local` /
`DemoOnly-Admin-2026`). Admin access is stored for the current browser tab. This
client-side check is for demonstration only; production authentication must be
implemented on a server.

## Run locally

Run `node server.js` from the project root, or use the VS Code task **Run
ReFurnish**, then open `http://127.0.0.1:8765`. Serving the project from one
origin lets all pages access the same browser storage.
