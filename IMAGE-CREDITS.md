# Image credits and sources

## Genuine Brothers Entertainment project photographs

The six project photographs in `public/images/projects/` were recovered directly from the
embedded photographs on page 9 of the original company profile PDF
(`Brothers Ent Updated Profile1.pdf`, kept privately and not published):

| File base | Project | Native recovered size | Notes |
| --- | --- | --- | --- |
| `naught-gabru` | Naught Gabru product shoot | 405 × 223 px | Cropped from the profile's project grid at native resolution |
| `namaste-india` | Namaste India Independence Day campaign | 405 × 223 px | Native crop |
| `ncc-event-2021` | NCC Event 2021 documentary | 405 × 223 px | Native crop |
| `save-the-children` | Let's Get Gudiya into School (Save the Children) | 408 × 230 px | Native crop |
| `iimcaa` | IIMCAA Annual Alumni Meet | 412 × 230 px | Native crop |
| `rural-voice` | Rural Voice of India event | 399 × 230 px | Native crop |

The company profile stores these photographs only at about 405 px wide each. The highest
genuine detail available is therefore limited. They are published as 405 px (1x) and
810 px (2x, carefully upscaled with mild sharpening) variants, shown in layouts that suit
the available detail, and the lightbox does not enlarge them beyond the 810 px variant.
No generative tools were used on these photographs. Faces, client logos, banners and
product labels are unchanged.

The homepage hero photograph is the original 2359 × 1500 px image embedded on page 1 of the
company profile, published as 640 / 960 / 1280 / 1600 / 2359 px WebP and JPEG variants.

The Brothers Entertainment logo (`public/images/brand/logo.png` 344 × 55 and
`logo@2x.png` 1278 × 204) is unchanged.

## Sourced illustrative photography (Pexels licence)

The following general service illustrations are stock photographs from Pexels
(https://www.pexels.com/license/). They are used under the Pexels licence, which allows
free use and modification without attribution. They illustrate the type of work described
and do not show Brothers Entertainment projects, staff, offices or equipment.

| Site image base | Pexels photo |
| --- | --- |
| `services/advertising-films` | https://www.pexels.com/photo/17094505/ |
| `services/corporate-films` | https://www.pexels.com/photo/8355407/ |
| `services/documentary-films` | https://www.pexels.com/photo/13811051/ |
| `services/short-films` | https://www.pexels.com/photo/11043433/ |
| `services/music-videos` | https://www.pexels.com/photo/5563239/ |
| `services/animation` | https://www.pexels.com/photo/19895882/ |
| `services/event-design-execution` | https://www.pexels.com/photo/29708258/ |
| `services/event-fabrication` | https://www.pexels.com/photo/40987443/ |
| `services/live-streaming` | https://www.pexels.com/photo/39579109/ |
| `services/branding` | https://www.pexels.com/photo/7598007/ |
| `services/web-development` | https://www.pexels.com/photo/574073/ |
| `services/ecommerce-development` | https://www.pexels.com/photo/6214360/ |
| `services/digital-marketing` | https://www.pexels.com/photo/7970815/ |
| `services/product-photography` | https://www.pexels.com/photo/12811301/ |
| `services/product-videography` | https://www.pexels.com/photo/16175209/ |
| `services/model-shoots` | https://www.pexels.com/photo/36524784/ |
| `services/product-launches` | https://www.pexels.com/photo/2177813/ |
| `services/category-film-production` | https://www.pexels.com/photo/36287813/ |
| `services/category-event-management` | https://www.pexels.com/photo/30169356/ |
| `general/about-studio` | https://www.pexels.com/photo/2877326/ |

## Retained illustrative images from the previous release

`services/branding-desk`, `services/product-studio`, `services/film-set`,
`services/event-stage` and `services/animation-suite` are the illustrative images that
were already in the website. They were re-encoded into WebP and JPEG variants with no
visual change.

## Fonts

Manrope and Plus Jakarta Sans are self-hosted under the SIL Open Font License; licence
files are in `public/fonts/`.

## Generating variants

`node scripts/build-images.mjs` rebuilds every WebP/JPEG variant from the private master
files in `private/work/` (not committed). The generated files in `public/images/` are
committed so that a clean checkout builds without the private masters.
