 # Project architecture

- Navigation is transparent in both themes and tracks home-hero overlap and permanently dark page surfaces for light-mode foreground contrast; dropdowns keep their own surface tokens.
- Keep navigation fixed, transparent at the top and opaque while scrolled; derive its surface from the page wrapper with a home-hero override to mask scrolling text without a contrasting bar.