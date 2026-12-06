# Google Flow — Image Generation Prompts

Editorial photo set for **Majalleh Nemooneh** (مجله نمونه), a modern Persian digital magazine SPA.

**Total unique assets:** 34  
**Suggested workflow:** paste the master style once, then generate each numbered prompt (or run Batch A → B → C). Keep the same style reference / seed if Flow supports it.

---

## Master style (project context)

```text
Create a coherent editorial photo set for “Majalleh Nemooneh” (مجله نمونه), a modern Persian digital magazine.

GLOBAL STYLE (apply to EVERY image):
- Editorial documentary photography, quiet and refined
- Warm paper-like palette: soft off-white (#FAF9F6), charcoal (#111111), deep terracotta accent (#C2410C) only as natural color in the scene (brick, clay, sunset, pottery) — never neon, never purple gradients
- Soft natural daylight or golden-hour light; gentle contrast; realistic textures
- Minimal composition, generous negative space, no clutter, no logos, no watermarks
- No readable text, no Latin or Persian lettering burned into the image (except magazine covers, where Persian title text is allowed)
- Iranian contemporary cultural context without stereotypes or tourist clichés
- Photorealistic, magazine-quality, suitable for a serious online journal about architecture, culture, technology, and science

OUTPUT RULES:
- Generate one image per numbered prompt below
- Name files exactly as specified
- Keep visual consistency across the set (same camera look, same color grade)
```

---

## Batch A — Article / editorial photos

| # | Filename | Ratio | Prompt |
|---|----------|-------|--------|
| 01 | `hero-architecture-travertine.jpg` | 16:9 | Modern Tehran cultural building facade with travertine stone arches, soft morning sunlight casting long shadows, quiet empty plaza, editorial architecture photo. |
| 02 | `chip-optical-prism.jpg` | 4:3 | Macro still life of a photonic processor chip beside a clear glass prism on a matte desk, cool soft studio light, high-end tech editorial. |
| 03 | `modern-tram.jpg` | 16:9 | Sleek modern urban tram on a clean city avenue at dusk, soft lights, contemporary Middle Eastern metropolis feel, documentary street photo. |
| 04 | `library-reading-hall.jpg` | 16:9 | Sunlit university library reading hall with tall windows, wooden tables, empty chairs, warm dust-moted light, calm academic atmosphere. |
| 05 | `observatory-dome.jpg` | 16:9 | Observatory dome silhouetted against a twilight sky with soft purple-blue dusk, lonely mountain ridge, scientific wonder mood. |
| 06 | `science-lab.jpg` | 16:9 | Clean modern laboratory with glassware and instruments on white benches, cool daylight through large windows, no people, precise and calm. |
| 07 | `concrete-clay-stairs.jpg` | 4:3 | Minimal contemporary courtyard: raw concrete stairs against a warm clay brick wall in harsh midday sun, strong geometric shadows. |
| 08 | `yazd-badgirs-sunset.jpg` | 16:9 | Yazd windcatchers (badgirs) at golden hour, warm terracotta tones, desert sky, poetic and quiet, no crowds. |
| 09 | `pottery-atelier.jpg` | 4:3 | Iranian pottery / sculpture atelier: clay vessels on a wooden workbench, soft side light, dusty workshop atmosphere, hands-off still life. |
| 10 | `coffee-notebook.jpg` | 4:3 | Minimal writer’s desk: ceramic coffee cup, open notebook with blank pages, soft morning light, warm neutrals, no readable handwriting. |
| 11 | `solar-panels-field.jpg` | 16:9 | Rows of solar panels in a sunny arid landscape under clear blue sky, optimistic clean-energy editorial photo. |
| 12 | `wooden-concert-hall.jpg` | 16:9 | Empty contemporary concert hall with warm wooden acoustic paneling, soft stage lighting, elegant architectural interior. |
| 13 | `manuscripts-pottery.jpg` | 4:3 | Still life of aged Persian manuscript pages (illegible calligraphy texture only) beside traditional glazed pottery, museum-quality lighting. |
| 14 | `contemporary-courtyard.jpg` | 16:9 | Contemporary Iranian courtyard with brick walls and a shallow reflecting pool, soft afternoon light, serene architectural photo. |
| 15 | `minimal-architecture-light.jpg` | 16:9 | Minimal modern interior architecture bathed in natural light, clean planes, warm plaster walls, editorial calm. |

### Copy-paste block (Batch A)

```text
01 | filename: hero-architecture-travertine.jpg | ratio 16:9
Modern Tehran cultural building facade with travertine stone arches, soft morning sunlight casting long shadows, quiet empty plaza, editorial architecture photo.

02 | filename: chip-optical-prism.jpg | ratio 4:3
Macro still life of a photonic processor chip beside a clear glass prism on a matte desk, cool soft studio light, high-end tech editorial.

03 | filename: modern-tram.jpg | ratio 16:9
Sleek modern urban tram on a clean city avenue at dusk, soft lights, contemporary Middle Eastern metropolis feel, documentary street photo.

04 | filename: library-reading-hall.jpg | ratio 16:9
Sunlit university library reading hall with tall windows, wooden tables, empty chairs, warm dust-moted light, calm academic atmosphere.

05 | filename: observatory-dome.jpg | ratio 16:9
Observatory dome silhouetted against a twilight sky with soft purple-blue dusk, lonely mountain ridge, scientific wonder mood.

06 | filename: science-lab.jpg | ratio 16:9
Clean modern laboratory with glassware and instruments on white benches, cool daylight through large windows, no people, precise and calm.

07 | filename: concrete-clay-stairs.jpg | ratio 4:3
Minimal contemporary courtyard: raw concrete stairs against a warm clay brick wall in harsh midday sun, strong geometric shadows.

08 | filename: yazd-badgirs-sunset.jpg | ratio 16:9
Yazd windcatchers (badgirs) at golden hour, warm terracotta tones, desert sky, poetic and quiet, no crowds.

09 | filename: pottery-atelier.jpg | ratio 4:3
Iranian pottery / sculpture atelier: clay vessels on a wooden workbench, soft side light, dusty workshop atmosphere, hands-off still life.

10 | filename: coffee-notebook.jpg | ratio 4:3
Minimal writer’s desk: ceramic coffee cup, open notebook with blank pages, soft morning light, warm neutrals, no readable handwriting.

11 | filename: solar-panels-field.jpg | ratio 16:9
Rows of solar panels in a sunny arid landscape under clear blue sky, optimistic clean-energy editorial photo.

12 | filename: wooden-concert-hall.jpg | ratio 16:9
Empty contemporary concert hall with warm wooden acoustic paneling, soft stage lighting, elegant architectural interior.

13 | filename: manuscripts-pottery.jpg | ratio 4:3
Still life of aged Persian manuscript pages (illegible calligraphy texture only) beside traditional glazed pottery, museum-quality lighting.

14 | filename: contemporary-courtyard.jpg | ratio 16:9
Contemporary Iranian courtyard with brick walls and a shallow reflecting pool, soft afternoon light, serene architectural photo.

15 | filename: minimal-architecture-light.jpg | ratio 16:9
Minimal modern interior architecture bathed in natural light, clean planes, warm plaster walls, editorial calm.
```

---

## Batch B — Magazine covers (3:4 vertical)

### Shared cover rules

```text
Shared cover rules for issues 05–12:
- Vertical 3:4 magazine cover mockup
- Full-bleed photographic background matching each theme
- Elegant Persian magazine masthead “مجله نمونه” near top
- Large issue number in Persian numerals
- Minimal typography, terracotta + off-white + charcoal
- Looks like a printed literary/cultural magazine cover
```

| # | Filename | Theme |
|---|----------|-------|
| 05 | `cover-issue-05.jpg` | Urban culture / city nights |
| 06 | `cover-issue-06.jpg` | Craft & material culture |
| 07 | `cover-issue-07.jpg` | Science & discovery |
| 08 | `cover-issue-08.jpg` | Design & interiors |
| 09 | `cover-issue-09.jpg` | Climate & landscape |
| 10 | `cover-issue-10.jpg` | Literature & reading |
| 11 | `cover-issue-11.jpg` | Technology & future cities |
| 12 | `cover-issue-12.jpg` | Contemporary human, AI, and sustainable architecture — hero image of modern travertine architecture + soft tech glow; issue ۱۲; آذر ۱۴۰۵ |

### Copy-paste block (Batch B)

```text
05 | filename: cover-issue-05.jpg | theme: urban culture / city nights
06 | filename: cover-issue-06.jpg | theme: craft & material culture
07 | filename: cover-issue-07.jpg | theme: science & discovery
08 | filename: cover-issue-08.jpg | theme: design & interiors
09 | filename: cover-issue-09.jpg | theme: climate & landscape
10 | filename: cover-issue-10.jpg | theme: literature & reading
11 | filename: cover-issue-11.jpg | theme: technology & future cities
12 | filename: cover-issue-12.jpg | theme: “Contemporary human, AI, and sustainable architecture” — hero image of modern travertine architecture + soft tech glow, issue ۱۲, آذر ۱۴۰۵
```

---

## Batch C — Author portraits (1:1)

### Shared portrait rules

```text
Shared portrait rules:
- Photorealistic Iranian professionals, ages ~30–55
- Soft natural window light, neutral warm gray / paper background
- Friendly but serious editorial headshot, slight smile or calm expression
- No jewelry overload, no logos, no text
- Crop for circular avatar use (clear face, shoulders)
```

| # | Filename | Prompt |
|---|----------|--------|
| P01 | `mahsa-rezaei.jpg` | Iranian woman ~38, editor, thoughtful, dark hair, soft terracotta blouse |
| P02 | `amirhossein-naderi.jpg` | Iranian man ~35, tech editor, short hair, charcoal shirt |
| P03 | `bahram-farhadi.jpg` | Iranian man ~50, physics professor, glasses, gray blazer |
| P04 | `negar-sharifi.jpg` | Iranian woman ~40, architect/critic, elegant, earth-tone sweater |
| P05 | `keyvan-maghsoudi.jpg` | Iranian man ~42, economics analyst, navy knit, calm gaze |
| P06 | `shirin-tehrani.jpg` | Iranian woman ~45, scientist, lab-coat optional over blouse, confident |
| P07 | `sara-kazemi.jpg` | Iranian woman ~32, culture writer, soft features, cream top |
| P08 | `sina-momeni.jpg` | Iranian man ~34, urbanist, light beard, olive shirt |
| P09 | `farhad-kiani.jpg` | Iranian man ~48, senior journalist, silver temples, charcoal jacket |
| P10 | `niloufar-asadi.jpg` | Iranian woman ~36, design writer, short bob, muted teal blouse |
| P11 | `parvin-bahrami.jpg` | Iranian woman ~55, literary critic, warm expression, maroon scarf |
| P12 | `pouya-rastgar.jpg` | Iranian man ~29, junior tech writer, casual black turtleneck |

### Copy-paste block (Batch C)

```text
P01 | mahsa-rezaei.jpg — Iranian woman ~38, editor, thoughtful, dark hair, soft terracotta blouse
P02 | amirhossein-naderi.jpg — Iranian man ~35, tech editor, short hair, charcoal shirt
P03 | bahram-farhadi.jpg — Iranian man ~50, physics professor, glasses, gray blazer
P04 | negar-sharifi.jpg — Iranian woman ~40, architect/critic, elegant, earth-tone sweater
P05 | keyvan-maghsoudi.jpg — Iranian man ~42, economics analyst, navy knit, calm gaze
P06 | shirin-tehrani.jpg — Iranian woman ~45, scientist, lab-coat optional over blouse, confident
P07 | sara-kazemi.jpg — Iranian woman ~32, culture writer, soft features, cream top
P08 | sina-momeni.jpg — Iranian man ~34, urbanist, light beard, olive shirt
P09 | farhad-kiani.jpg — Iranian man ~48, senior journalist, silver temples, charcoal jacket
P10 | niloufar-asadi.jpg — Iranian woman ~36, design writer, short bob, muted teal blouse
P11 | parvin-bahrami.jpg — Iranian woman ~55, literary critic, warm expression, maroon scarf
P12 | pouya-rastgar.jpg — Iranian man ~29, junior tech writer, casual black turtleneck
```

---

## How to use in Google Flow

1. Paste the **master style** first as project context.
2. Run **Batch A**, then **Batch B**, then **Batch C** (or one numbered line at a time).
3. Keep the same style reference / seed across generations for consistency.
4. Save files with the exact filenames above so they can drop into `public/images/` later.

---

## Inventory note

These 34 prompts map to the unique remote Stitch/Googleusercontent images currently referenced across:

- Homepage, Articles, Article detail
- Categories / Technology
- Authors / Author profile
- Issues / Issue detail / Reader
- Search / Search results / 404
