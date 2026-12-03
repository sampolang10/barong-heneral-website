# Barong Heneral website readiness report

**December 3, 2026, Philippine time · BH-02 · Decision for Saturday, December 5: no-go for full e-commerce.** A customer can put a priced item in the cart and change its quantity, but Proceed to Checkout returns HTTP 404. The cart also accepts more units than a product lists in stock. These failures precede any payment, order or fulfillment test. Catalog-and-inquiry also needs a working contact flow, accurate policies and owner-approved products before launch.

## Project and coverage

The authenticated Framer Server API 5.2.0 returned **Barong Heneral (copy)** from the supplied editor URL. Its home node `augiA20Il` matches the supplied selection. Production and staging both report the same optimized site. Deployment `f74d239b7` was ready on November 19 at 6:57 p.m. PHT. The API reported zero unpublished page changes. The earlier ready deployment is `5e0420673`. These are reference points for the owner to verify before any implementation. [Published site](https://heavenly-benefits-974767.framer.app/) · [Selected Framer project](https://framer.com/projects/Barong-Heneral-copy--GNKtHt51RtvvNfbwmNqA-5rCLq?node=augiA20Il)

| Check | Observed result |
|---|---|
| Page inventory | 11 Framer page definitions. Nine fixed routes and two CMS templates produce 77 paths in the audited inventory, including the designed 404 page. |
| Rendered CMS pages | Chromium opened every one of the 48 product and 20 category URLs. Every page returned HTTP 200. Each product rendered its CMS SKU and display price. Each category heading matched its CMS name. |
| Responsive layouts | Checked 13 representative paths at 375, 768 and 1280 px, covering every route type, populated and empty categories, and error pages. None of the 39 measurements had document-level horizontal overflow. The phone menu opened and closed. The tablet Shop uses a collapsed filter and a two-column grid. |
| Publishing and discovery | The platform hostname serves HTTPS. Robots allows crawling and points to the 72-URL sitemap. The SDK returned zero redirects and zero additional locales. Owner access to DNS, custom-domain configuration, plan entitlements and rollback execution remain unverified. |
| Analytics and security | Chromium loaded the Framer analytics script and observed requests to the anonymous events endpoint. The home response included HSTS and `X-Content-Type-Options: nosniff`. Consent behavior, merchant analytics attribution, payment handling and administrative security remain unverified. |
| Performance | One desktop Cloud Chromium run measured first contentful paint at 0.38 s on Home, 2.07 s on Shop and 0.14 s on BH-BT-01. Home loaded in 1.59 s and Shop in 3.51 s. Home HTML measured 85,600 bytes encoded and 1,520,294 bytes decoded. These lab timings do not establish mobile field performance or Core Web Vitals. |

## Routes and interactions

| Route | Browser evidence |
|---|---|
| `/` | Hero and catalog rendered. Both hero actions stayed on the same screen in the desktop click test. |
| `/shop` | 48 results. Load More expanded 12 product buttons to 24. Category and price controls failed the checks recorded in #7. |
| `/product/:slug` | 48/48 products matched their CMS SKU and displayed price. On BH-BT-01 the mobile gallery repeated the lead image, and the breadcrumb said Dresses. |
| `/product-category/:slug` | 20/20 categories rendered. Seven live categories contained 48 products in total. Thirteen coming-soon categories displayed zero results. Several navigation links point to an unresolved category token. |
| `/wishlist` | Empty state rendered. Adding BH-BT-01 from its product page persisted the item into the wishlist and displayed $1500.00. |
| `/cart` | Empty state rendered. A ₱1,500 item totaled ₱1,515 with flat-rate shipping. Increasing to two produced ₱3,015, decreasing restored ₱1,515, and removing the line restored the empty state. Local pickup removed the ₱15 fee in the two-unit test. |
| `/checkout` | A populated cart links here. The destination returns the designed 404. No gateway, payment outcome, order creation, merchant notification, stock decrement, refund or fulfillment could be validated. |
| `/contact`, `/about-us` | Both exist in the editor and return HTTP 404 at their public paths. No business inquiry could be delivered. The newsletter email form is visible. No customer data or form was submitted. |
| `/terms-and-conditions`, `/privacy-policy` | Both legal pages render. They identify another merchant and describe its currency, stores and practices. |
| `/404` | The designed error page and a fresh missing path both returned HTTP 404. |

### CMS, design and assets

The product collection contains 48 non-draft items, 48 unique SKUs, and 41 fields. All items have a name, a short description, a size list, stock text, a positive numeric price and a matching formatted amount. Five prices are qualified with “From”. Short descriptions differ across all 48 rows. Long Description 1 has seven distinct values. The 48 primary images decoded to 48 distinct pixel buffers. These checks establish internal consistency. ChatGPT Work owns comparison with the approved products, prices, descriptions and photos.

The category collection contains 20 non-draft items and ten fields. Barong Tagalog has 23 items, Filipiniana Blouse six, Bolero six, Kids Barong five, Kids Bolero four, Barong Dress two and Kids Blouse two. All 48 product order methods read Unverified. Stock is descriptive text, ranging from unit counts to made-to-order and confirmation instructions. The Store.tsx cart line records item identity and quantity in browser local storage and has no size field.

The 11 native components are Category Tab, Site Header, Related Products, Send Message Button, Service Features, Product Tabs, Rating Input, Home, Shop, Recent Posts Widget and Select Menu. The code files are Store.tsx, SliderArrows.tsx and Editorial.tsx. Ten page definitions have five breakpoint variants. The 404 page has three.

**Viewport evidence.** The cart badge reflects two units in the isolated test browser. [Home at 1280 px](evidence/phase-0/home-desktop.jpg) · [Shop at 768 px](evidence/phase-0/shop-tablet.jpg) · [BH-BT-01 at 375 px](evidence/phase-0/product-mobile.jpg)

## Verified requirements

P0 blocks the affected launch scope. P1 should be addressed before Saturday where time permits. P2 can follow launch. Severity reflects the observed effect on customers. BH references follow the repository’s existing task ranges.

### P0 · Connect cart checkout to a working order flow

Cart → Proceed to Checkout · BH-21–25 · Codex. [Issue #1](https://github.com/sampolang10/barong-heneral-website/issues/1)

Add BH-BT-01 in Shop and open the cart. The link targets /checkout. Chromium received HTTP 404 and rendered “This page has moved on”. Framer lists no checkout route. A payment, confirmed order, stock decrement, notification and fulfillment could not be exercised.

**Dependencies.** Owner-approved commerce platform, merchant test access, shipping rules and order notification destination.

**Remedy and acceptance.** Connect hosted checkout to the cart. In test mode verify SKU, variant, quantity, PHP total and shipping. Demonstrate successful, declined and cancelled payments, one order per success, inventory update, notification and refund without a live charge.

### P0 · Gate purchases by order method, size and available stock

All 48 CMS products, product cards and cart · BH-14, BH-20–21 · Codex. [Issue #2](https://github.com/sampolang10/barong-heneral-website/issues/2)

Every product has Order Method = Unverified. BH-BT-01 lists XS through XL and “confirm before ordering”, yet a Shop card adds it with no size selection. BH-BT-03 lists one unit and the cart accepted two, showing ₱3,000 before shipping.

**Dependencies.** ChatGPT Work’s approved SKU and variant manifest, owner’s ready-to-wear scope and authoritative inventory source.

**Remedy and acceptance.** Restrict purchase to approved, priced, available variants. Route consultation items to inquiry, retain the selected size on the order, and reject a second unit when availability is one at both cart and checkout.

### P0 · Restore the consultation, contact and shop entry points

Homepage hero, site header/footer, /contact and /about-us · BH-15–17, BH-27 · Codex. [Issue #3](https://github.com/sampolang10/barong-heneral-website/issues/3)

Both visible hero buttons left desktop Chromium at / with scroll position zero and no new tab or inquiry fields. A separate Book a Consultation link targets /shop. Footer Contact Us and About Barong Heneral point to /. Direct visits to /contact and /about-us render HTTP 404.

**Dependencies.** Owner-approved public contact details, inquiry destination and business copy from ChatGPT Work.

**Remedy and acceptance.** Wire the shop action to the catalog and consultation actions to the approved inquiry experience. Verify About and Contact resolve, keyboard and mobile activation work, and a designated test inquiry with phone reaches the business recipient.

### P0 · Correct merchant identity, payment and delivery promises

Legal pages, shipping banner and product detail service promises · BH-23, BH-26–27 · ChatGPT Work drafts, owner approves, Codex implements. [Issue #4](https://github.com/sampolang10/barong-heneral-website/issues/4)

Privacy names Fe Vesture as controller and gives its privacy address. Terms name its New York and Amsterdam stores, US-dollar prices and payment providers. The banner promises complimentary worldwide express shipping while the tested cart charges ₱15 flat rate. BH-BT-01 promises same-day dispatch and a Fe Vesture three-year guarantee.

**Dependencies.** Approved merchant identity, privacy contact, service area, fees, lead times, methods, returns and warranty terms.

**Remedy and acceptance.** Replace template claims across policies, banner and details. Compare checkout fees, displayed currency, dispatch promises and published contact details to the owner-approved rules.

### P0 · Repair category navigation and product breadcrumbs

Site Header, footer, home category links and product detail · BH-15–16 · Codex. [Issue #5](https://github.com/sampolang10/barong-heneral-website/issues/5)

Men in the mobile menu and the three editorial Explore links on the homepage point to the literal /product-category/:bNyiW8YTt, which returns HTTP 404. The real /product-category/barong-tagalog renders 23 results. BH-BT-01 shows Dresses in its breadcrumb.

**Dependencies.** CMS category slugs, the seven live category assignments and the owner’s scope for coming-soon categories.

**Remedy and acceptance.** Bind links and breadcrumbs to the correct category for each product and collection. Walk every visible category action on phone and desktop and verify its heading, product set and status.

### P0 · Use the approved peso price across wishlist and search data

Wishlist, site metadata and product structured data · BH-14, BH-21, BH-28 · Codex. [Issue #6](https://github.com/sampolang10/barong-heneral-website/issues/6)

BH-BT-01 displays ₱1,500 on its page and ₱1500.00 in the cart, but the saved wishlist item displays $1500.00. Its Product JSON-LD advertises USD 1500 under Fe Vesture. All 48 product and 20 category browser titles contain Fe Vesture. Homepage Organization and WebSite JSON-LD use that name.

**Dependencies.** Owner-approved merchant identity and currency, price sign-off from ChatGPT Work.

**Remedy and acceptance.** Use PHP for this catalog in every shopper-facing amount and structured offer. Verify the same SKU across product, wishlist, cart and rendered JSON-LD. Remove the template brand from site metadata, titles and logo alternative text.

### P1 · Make shop filters reflect the catalog

/shop category checkboxes and price filter · BH-15, BH-20 · Codex. [Issue #7](https://github.com/sampolang10/barong-heneral-website/issues/7)

Shop reports 48 results. Checking Kids Barong selected its checkbox but the list still reported 48 after settling. The CMS has five Kids Barong products. Clear filters left one checkbox checked. The visible price range starts at $0–$150 while displayed catalog prices span ₱1,100–₱10,500. Load More did expand the listing from 12 to 24.

**Dependencies.** Approved category and numeric PHP price fields.

**Remedy and acceptance.** Selecting Kids Barong shows exactly its five SKUs at the audited baseline, clearing restores all 48 and clears selection, and a PHP range returns only matching prices. Retest tablet filter controls.

### P1 · Remove placeholder gallery slots and verify SKU photography

Product galleries and category image fields · BH-04–08, BH-14 · ChatGPT Work verifies assets, Codex implements. [Issue #8](https://github.com/sampolang10/barong-heneral-website/issues/8)

All 144 secondary product image fields and all 20 category image fields point to Photo Coming Soon placeholders. On BH-BT-01 at 375 px the visible grid repeats the same primary photograph four times. The 48 primary assets decoded successfully. Ownership and item matches require asset review.

**Dependencies.** Approved Drive image-to-SKU manifest, including withheld and single-photo products.

**Remedy and acceptance.** Show only verified views for each SKU, collapse unused slots, and remove placeholders from active categories. A single-photo product displays one photo. Withhold products whose primary image cannot be verified.

### P1 · Label price inputs and fix text contrast

/shop price bounds and text on home, shop, product and cart · BH-16, BH-29–30 · Codex. [Issue #9](https://github.com/sampolang10/barong-heneral-website/issues/9)

Axe-core 4.10.3 found two unnamed price inputs on Shop. It flagged contrast on 3 home, 14 shop, 7 BH-BT-01 product and 3 empty-cart elements at 1280 px. One home sample measured 2.97:1 for 12 px text.

**Dependencies.** Framer filter controls, shared type styles and brand palette.

**Remedy and acceptance.** Give the minimum and maximum inputs distinct accessible names. Meet WCAG AA contrast at the tested sizes, rerun the same axe checks and verify keyboard navigation and announcements on the shop filter.

### P2 · Correct review aggregate field types before enabling ratings

Product CMS schema · BH-13, BH-28 · Codex. [Issue #10](https://github.com/sampolang10/barong-heneral-website/issues/10)

Review Count, the five Star Count fields, the five Star Percent fields and Rating Value are boolean fields. They cannot store a count of two or a percentage of 40. All current products report zero reviews.

**Dependencies.** A verified review data source and a migration plan for existing Framer bindings.

**Remedy and acceptance.** Before enabling nonzero ratings, migrate or retire the boolean aggregates. Verify two reviews and a fractional rating round-trip correctly and that unrated products render truthfully.

<details>
<summary>CMS schema and results for each product URL</summary>

**Barong Heneral schema**

- string — Title, Name, Price, Original Price, Discount, Reviews, Category, Video, SKU, Short Description, Stock, Description 1, Description 2, Categories, Category Name, Size List, Brand Name, Category List, Colour Name
- collectionReference — Barong Heneral Category
- formattedText — Content
- image — Image
- number — Rating, Price Value
- link — Image 2, Image 3, Image 4
- boolean — Review Count, Star 5 Count, Star 4 Count, Star 3 Count, Star 2 Count, Star 1 Count, Star 5 Percent, Star 4 Percent, Star 3 Percent, Star 2 Percent, Star 1 Percent, Rating Value
- date — Date Added
- enum — Order Method

**Barong Heneral - Categories schema**

- string — Title, Name, Group, Card Description, Status
- formattedText — Content
- link — Image
- number — Product Count, Sort Order
- boolean — Show in Wardrobe

All product rows returned HTTP 200 in Chromium. Prices are the amounts observed on the site on December 3.

| SKU | Published product | Display price |
|---|---|---|
| BH-BT-01 | [Piña Organza Barong No. 01](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-01) | ₱1,500 |
| BH-BT-02 | [Piña Organza Barong No. 02](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-02) | ₱1,500 |
| BH-BT-03 | [Piña Organza Barong No. 03](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-03) | ₱1,500 |
| BH-BT-04 | [Piña Organza Barong No. 04](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-04) | ₱1,500 |
| BH-BT-05 | [Piña Organza Barong No. 05](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-05) | ₱1,500 |
| BH-BT-06 | [Piña Cocoon Calado Barong](https://heavenly-benefits-974767.framer.app/product/pina-cocoon-calado-barong) | ₱10,500 |
| BH-BT-07 | [Piña Organza Barong No. 06](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-06) | ₱1,500 |
| TB-PI-H-SC-D | [Blue Dekulay Piña Cocoon Barong](https://heavenly-benefits-974767.framer.app/product/pina-cocoon-dekulay-barong) | ₱2,500 |
| BH-BT-09 | [Piña Organza Barong No. 07](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-07) | ₱1,500 |
| BH-BT-10 | [Piña Organza Barong No. 08](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-08) | ₱1,500 |
| BH-BT-11 | [Piña Organza Barong No. 09](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-09) | ₱1,500 |
| BH-BT-12 | [Piña Organza Barong No. 10](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-10) | ₱1,500 |
| BH-BT-13 | [Piña Organza Barong No. 11](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-11) | ₱1,500 |
| BH-BT-14 | [Piña Organza Barong No. 12](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-12) | ₱2,500 |
| BH-BT-15 | [Piña Organza Barong No. 13](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-13) | ₱1,500 |
| BH-BT-16 | [Piña Organza Barong No. 14](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-14) | ₱1,500 |
| BH-BT-17 | [Piña Organza Barong No. 15](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-15) | ₱1,500 |
| BH-BT-18 | [Piña Organza Barong No. 16](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-no-16) | ₱1,500 |
| TB-MNCHROM | [Black and Gold Two-Tone Barong](https://heavenly-benefits-974767.framer.app/product/pina-jusilyn-two-tone-barong) | ₱4,500 |
| BH-BT-20 | [Ethnic Piña Organza Barong No. 01](https://heavenly-benefits-974767.framer.app/product/ethnic-pina-organza-barong-no-01) | ₱1,500 |
| BH-BT-21 | [Ethnic Piña Organza Barong No. 02](https://heavenly-benefits-974767.framer.app/product/ethnic-pina-organza-barong-no-02) | ₱1,500 |
| BH-BT-22 | [Ethnic Piña Organza Barong No. 03](https://heavenly-benefits-974767.framer.app/product/ethnic-pina-organza-barong-no-03) | ₱1,500 |
| TPB/ETHNC-FO-PU-SC | [Ethnic Short-Sleeve Barong No. 01](https://heavenly-benefits-974767.framer.app/product/ethnic-short-sleeve-barong-no-01) | ₱1,500 |
| BDFCC3/4-1 | [Piña Organza Barong Dress with Chinese Collar](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-dress-chinese-collar) | ₱1,700 |
| BDFSC3/4-2 | [Piña Organza Barong Dress with Sport Collar](https://heavenly-benefits-974767.framer.app/product/pina-organza-barong-dress-sport-collar) | ₱1,700 |
| BH-FB-01 | [Piña Organza Filipiniana Blouse No. 01](https://heavenly-benefits-974767.framer.app/product/pina-organza-filipiniana-blouse-no-01) | ₱1,500 |
| BH-FB-02 | [Piña Organza Filipiniana Blouse No. 02](https://heavenly-benefits-974767.framer.app/product/pina-organza-filipiniana-blouse-no-02) | ₱1,500 |
| BFBF_HM_Cc | [Piña Organza Filipiniana Blouse No. 03](https://heavenly-benefits-974767.framer.app/product/pina-organza-filipiniana-blouse-no-03) | ₱1,500 |
| BH-FB-04 | [Piña Organza Filipiniana Blouse No. 04](https://heavenly-benefits-974767.framer.app/product/pina-organza-filipiniana-blouse-no-04) | ₱1,500 |
| BFBF_SS_S | [Piña Organza Filipiniana Blouse No. 05](https://heavenly-benefits-974767.framer.app/product/pina-organza-filipiniana-blouse-no-05) | ₱1,500 |
| EFBF_HM_C | [Ethnic Filipiniana Blouse No. 01](https://heavenly-benefits-974767.framer.app/product/ethnic-filipiniana-blouse-no-01) | ₱1,500 |
| BH-BO-01 | [Embroidered Piña Organza Bolero No. 01](https://heavenly-benefits-974767.framer.app/product/embroidered-pina-organza-bolero-no-01) | ₱1,500 |
| BLRD 1 | [Dekulay Piña Organza Bolero](https://heavenly-benefits-974767.framer.app/product/dekulay-pina-organza-bolero) | ₱1,500 |
| BH-BO-03 | [Embroidered Piña Organza Bolero No. 02](https://heavenly-benefits-974767.framer.app/product/embroidered-pina-organza-bolero-no-02) | ₱1,500 |
| HPBLRD 1 | [Blue Hand-Painted Piña Jusilyn Bolero](https://heavenly-benefits-974767.framer.app/product/hand-painted-pina-jusilyn-bolero) | ₱2,500 |
| BH-BO-05 | [Embroidered Piña Organza Bolero No. 03](https://heavenly-benefits-974767.framer.app/product/embroidered-pina-organza-bolero-no-03) | ₱1,500 |
| BH-BO-06 | [Embroidered Piña Organza Bolero No. 04](https://heavenly-benefits-974767.framer.app/product/embroidered-pina-organza-bolero-no-04) | ₱1,500 |
| BH-KB-01 | [Kids Ethnic Calado Barong](https://heavenly-benefits-974767.framer.app/product/kids-ethnic-calado-barong) | From ₱1,400 |
| BH-KB-02 | [Kids Hand-Painted Barong](https://heavenly-benefits-974767.framer.app/product/kids-hand-painted-barong) | From ₱1,400 |
| BH-KB-03 | [Kids Piña Jusilyn Barong](https://heavenly-benefits-974767.framer.app/product/kids-pina-jusilyn-barong) | From ₱1,400 |
| BH-KB-04 | [Kids Ethnic Accent Barong](https://heavenly-benefits-974767.framer.app/product/kids-ethnic-accent-barong) | From ₱1,400 |
| BH-KB-05 | [Kids Piña Organza Barong](https://heavenly-benefits-974767.framer.app/product/kids-pina-organza-barong) | From ₱1,400 |
| BLSK-SM-CC 1 | [Kids Filipiniana Blouse, Soft Mestiza Sleeve](https://heavenly-benefits-974767.framer.app/product/kids-filipiniana-blouse-soft-mestiza-sleeve) | ₱1,100 |
| BLSK-HM-CC 2 | [Kids Filipiniana Blouse, Hard Mestiza Sleeve](https://heavenly-benefits-974767.framer.app/product/kids-filipiniana-blouse-hard-mestiza-sleeve) | ₱1,300 |
| BLRHPK1 | [Hand-Painted Kids Bolero No. 01](https://heavenly-benefits-974767.framer.app/product/hand-painted-kids-bolero-no-01) | ₱1,100 |
| BLRKP 2 | [Hand-Painted Kids Bolero No. 02](https://heavenly-benefits-974767.framer.app/product/hand-painted-kids-bolero-no-02) | ₱1,100 |
| BLRKHP3 | [Hand-Painted Kids Bolero No. 03](https://heavenly-benefits-974767.framer.app/product/hand-painted-kids-bolero-no-03) | ₱1,100 |
| BLRKHP4 | [Hand-Painted Kids Bolero, Painted Sleeve](https://heavenly-benefits-974767.framer.app/product/hand-painted-kids-bolero-painted-sleeve) | ₱1,300 |

</details>
