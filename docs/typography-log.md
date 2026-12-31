# Typography cleanup log

Date: 2026-12-31. Branch: `fix/tuxedo-originals`.

The Tuxedo Originals work introduced text styled with raw utility classes and scoped CSS. This change moves that text onto `Heading`, the typography system for the whole repo.

## The rule

- All visible text is rendered with `<Heading level={n}>`. Always set `level`.
- Use `tag` when the element should not be an `h1` to `h6`, for example `<Heading level={5} tag="span">`.
- Size, weight, tracking, leading, alignment, colour and underline are set through props.
- `class` on a `Heading` is for position and layout only: margin, width, display, wrapping. State colours such as `hover:text-ink` are also allowed.
- If an option is missing, add a prop value to `Heading` and a token to `src/routes/layout.css`. Add new size names to `src/lib/cn.ts` too, otherwise `tailwind-merge` treats them as colours and drops classes.

```svelte
<p class="mt-2 text-sm text-danger">{message}</p>

<Heading level={6} tag="p" tone="danger" class="mt-2">{message}</Heading>
```

The first line is wrong, the second is right.

## Added to the system

| Prop | New value | Used for |
| --- | --- | --- |
| `size` | `pitch` | Large lines in the home hero |
| `size` | `lead` | Supporting line in the home hero |
| `size` | `lockup`, `lockup-tag` | "matr labs / Fine Art Printing Reinvented" lockup |
| `size` | `nav` | Mobile navigation links |
| `size` | `2xs` | Cart count badge |
| `tone` | `danger` | Error messages |
| `tone` | `faint` | The × between width and height |
| `tag` | `strong` | Emphasised hero lines |

`BrandLockup.svelte` is new. It replaces two hand-written copies of the matr labs lockup.

## Changed files

| File | Change |
| --- | --- |
| `sections/Hero.svelte` | Hero pitch, "Announcing…", "Explore and Order", lead and description, and the dev preview variants. Removed the `.pitch` CSS and the font rules on `.tuxedo-link` |
| `sections/OrderForm.svelte` | Remove button, proportion and resolution warnings, minimum size note, email link, errors |
| `sections/Faq.svelte`, `sections/Contact.svelte` | FAQ link, form error |
| `cart/CartContents.svelte` | Test and preview notices, errors |
| `layout/Header.svelte` | Desktop and mobile navigation, tagline, cart badge |
| `layout/Footer.svelte`, `layout/CookieConsentBanner.svelte` | Newsletter error, policy link |
| `layout/ArtistHeader.svelte`, `layout/ArtistFooter.svelte` | Added explicit `level` |
| `ui/Field.svelte`, `ui/SizeInput.svelte` | Field error, × sign, in/cm switch |
| `routes/+page.svelte` | Uses `BrandLockup`, explicit `level` |
| `routes/studio`, `routes/tuxedo-originals` | Added explicit `level` |
| `routes/test-checkout/[id]` | All text |

## Visible differences

- Order form warnings and the minimum size note are now 12px semibold instead of 14px regular, matching the other form notes.
- "Announcing…" is 18px on desktop, previously up to 22px.
- Desktop "Explore and Order" is 14px, previously up to 15px.
- Large hero lines sit slightly closer together.
- The dev-only hero previews (`?hero=` and `?wordmark=`) use standard sizes, so their headlines are somewhat smaller.

## Left as is

- The TUXEDO ORIGINALS wordmark: its images, `TuxedoWordmark.svelte` and the ™ beside it.
- Text typed into `input` and `textarea` elements. They cannot contain a `Heading`, so they keep their own text classes.
- Screen-reader-only labels (`sr-only`), which are not visible.
- `hover:underline` on links that wrap a `Heading`.
- `sections/Relaunch.svelte`, which is not currently shown. It has scoped CSS for links inside its HTML content.
- The `example/` folder.
