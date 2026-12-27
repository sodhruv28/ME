# Reference redesign assets

Both assets were created with the built-in image generation/editing tool.
The original portrait at `public/me.jpeg` is unchanged.
Project previews use approved portfolio screenshots or a typographic cover.

## Portrait

Saved path: `public/me-portrait.png`

Input: `public/me.jpeg`

Final prompt:

> Edit the supplied portrait for use on a PURE WHITE #FFFFFF website. Remove the wall, its color and ALL background shadows and replace with a perfectly solid pure white RGB 255,255,255 background. Keep the person's exact identity, face, hairstyle, pose, suit and framing unchanged; do not redraw, beautify or change facial proportions. Convert portrait to monochrome. Preserve full shoulders and chest. Absolutely NO checkerboard, NO transparency grid, NO background texture, NO gradients. Background outside the person must be uniformly pure white edge to edge. Asset is a white-background portrait that will blend into a white portfolio hero.

## Contact background

Saved path: `public/contact-clouds.png`

Final prompt:

> Create a landscape website background texture: extremely subtle pale monochrome white clouds against a nearly white light-gray sky. Soft wispy clouds gather near the lower-left and lower-right edges, with a smooth light-gray nearly blank center providing ample space for black heading text. White and very light gray only, no blue, no dark areas, no sunset, no sun, no objects, no horizon, no text. Minimal high-key overcast atmosphere. Very low contrast, like clouds printed faintly on white paper. Landscape 3:2 composition. This is only the background texture for a clean minimalist portfolio contact section.

## Typography and screenshots

Manrope is a visual approximation of the supplied screenshots. The exact
reference typeface has not been verified from a source website or font file.

Store approved, anonymized media in `public/projects/<slug>/`. Add an entry to the project's `media` array in `lib/projects.ts` with type, src, alt, width and height. Provide a poster for video previews. The first asset appears on the card and case study, and additional assets appear in the gallery. With no media, the project uses its title and industry as the cover.
