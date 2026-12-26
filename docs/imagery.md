# Portfolio art direction

The hero uses the built-in ImageGen tool to make a monochrome editorial variation of the supplied outdoor portrait. This is a generated edit and can differ in small details from the original. The gallery contains the actual photograph. The professional portrait and train image are original photos with grayscale applied in CSS. Full-color personal photographs are public site assets. All public WebP versions omit the originals’ embedded metadata.

| Asset | Local paths |
| --- | --- |
| Hero edit | `public/images/profile/hero.webp` and `hero-small.webp` |
| Outdoor original | `public/images/profile/outdoor.webp` and `outdoor-small.webp` |
| Train original | `public/images/profile/train.webp` and `train-small.webp` |
| Professional original | `public/images/profile/portrait.webp` and `portrait-small.webp` |
| Background texture | `public/images/profile/light.webp` |
| Studio objects | `public/images/objects/{computer,system,puzzle}.webp` and their small sizes |
| Personal brand | SVG geometry in `src/data/profile.js`, rendered by `src/components/ui/Signature.jsx` |
| Project previews | Browser and mobile frames in `src/components/ui/Preview.jsx` and `src/styles/work.css` |
| Technology logos | Monochrome [Simple Icons](https://github.com/simple-icons/simple-icons) artwork in `public/images/tech/` |

The brand variation reinterprets the angled loops and cross strokes from the handwriting screenshot after a quarter turn. The raw signature screenshot is excluded from the site. The short animated version uses the same public paths as the header and footer.

## Hero edit prompt

Use case: identity-preserve. Image 1 is the edit target and the sole source of the human figure. Make a cinematic black and white editorial portrait for a developer's personal website, a refined photographic treatment of this exact outdoor photo. Keep the SAME man absolutely faithful, exact facial structure, hairstyle, skin texture, gaze right, body proportions, pose leaning on railing holding sunglasses, watch, sleeves rolled, black shirt. No changes to the person's appearance, no new person or retouching. Crop to show his upper body down to his waist and both hands, no need to show legs. Vertical 4:5 crop. Keep full hair visible, 13 percent headroom. Change only photographic lighting, contrast and backdrop treatment. In the background keep the hint of Kerala palms from this scene, heavily out of focus, mostly in deep charcoal shadow with gentle silvery bright hazy backlight framing his silhouette and directional side lighting revealing his face. Deep shadow along left edge, analog silver gelatin film grain, crisp realistic microdetails. Dramatic high-end sportswear campaign. Monochrome only, full bleed photograph, no lettering, no graphics, no new accessories, no text, no borders.

## Retained studio objects prompt

A perfectly regular triptych contact sheet, landscape 3:1 aspect, three equal square tiles edge to edge in a SINGLE horizontal row, NO dividers, gutters or border. A collection of three very beautiful tactile studio photographs each of one different single design object, centered fully visible in its own square with a 15 percent clear margin. All on the same seamless charcoal black background. Elegant crisp rim lighting, graphic still life, premium design museum, pure black and white. LEFT THIRD a three-quarter isometric view of a vintage light gray retro personal computer from the 1980s, dark glass CRT built in, tiny keyboard in front. MIDDLE THIRD an exploded isometric precision-engineered modular stack of five different industrial square aluminum plates with slots, black inserts and metal pins suspended each spaced apart vertically. RIGHT THIRD a beautiful isometric geometric interlocking impossible puzzle sculpture of notched chrome rectangular beams intricately woven into a cube. No text, no logos, no labels.

## Retained light texture prompt

Cinematic ultra wide 16:9 empty black atmospheric texture for background of a premium typography poster. Deep rich black void. A very soft hazy, diagonal silver shaft of studio light rakes from upper left into darkness with fine analog grain, and a much fainter streak on the upper right falling diagonally inwards. Like dim smoky chiaroscuro stage lighting, restrained, refined and abstract, subtle dust texture throughout. Most of the image near black with only softly feathered streaks of charcoal-gray. Full bleed. No visible light source, no floor, no subject, no object, no type or text.
