<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Landing sections live in src/components/fz/ and editable content/placeholders in src/lib/fz-data.ts — keeps copy swappable without touching layout.
- Hero CTA bounds drive mobile floating-contact collision detection; keep data-hero-actions on the CTA group so the fixed contact control never covers those actions during scrolling.
