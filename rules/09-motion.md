# 09 · Motion

- **Motion has a job:** show where something came from, what changed, or what to do next. If it has no job, remove it.
- **Durations:** 100 to 200ms for small feedback, 200 to 400ms for transitions, up to about 700ms for a one-off entrance. Brand moments (a logo reveal) may run longer, but must be skippable.
- **Easing:** ease-out when entering, ease-in when leaving. No linear motion except for progress.
- **Animate `transform` and `opacity`** only. Avoid animating layout properties.
- **Stagger gently:** 40 to 80ms between items, total under 1 second.
- **Never block the user.** Content must be usable while or before it animates, and one tap skips any intro.
- **Respect `prefers-reduced-motion`:** replace movement with a fade or nothing. Content must still appear.
- **No infinite animation** unless it conveys live status, and keep it subtle.
- **The final state must be complete.** Screenshots, slow devices and reduced motion all show the finished layout.

**Check:** turn on reduced motion. Is everything still visible and understandable?
