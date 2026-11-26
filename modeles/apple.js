/* Aides d'animation de la DA « Apple / morphing » (à coller dans le script
   de index.html, après la création de `tl`). Le morphing passe par
   clip-path (pas de width/height animés : le rendu image par image saccade). */

/* Une île ou une carte naît d'une petite pilule centrée et s'étire. */
function morpheEntre(sel, t, duree = 0.7) {
  tl.fromTo(sel,
    { clipPath: "inset(30% 42% 30% 42% round 999px)", opacity: 0, filter: "blur(8px)" },
    { clipPath: "inset(0% 0% 0% 0% round 999px)", opacity: 1, filter: "blur(0px)", duration: duree, ease: "expo.out" }, t);
  tl.fromTo(`${sel} > *`, { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.35, stagger: 0.05 }, t + duree * 0.35);
}

/* Elle se rétracte en pilule puis disparaît. */
function morpheSort(sel, t, duree = 0.45) {
  tl.to(`${sel} > *`, { opacity: 0, filter: "blur(6px)", duration: 0.18 }, t);
  tl.to(sel, { clipPath: "inset(30% 42% 30% 42% round 999px)", opacity: 0, filter: "blur(8px)", duration: duree, ease: "power3.in" }, t + 0.1);
}

/* Une carte sort de dessous l'écran, floue, et se pose. */
function sortDuBas(sel, t) {
  tl.fromTo(sel, { y: 260, opacity: 0, filter: "blur(14px)", scale: 0.92 },
    { y: 0, opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.8, ease: "expo.out" }, t);
}

/* Remplace le contenu d'une île en fondu flou (même conteneur, texte qui change). */
function changeTexte(sel, texte, t) {
  tl.to(sel, { opacity: 0, filter: "blur(6px)", duration: 0.15 }, t);
  tl.call(() => { document.querySelector(sel).innerHTML = texte; }, null, t + 0.15);
  tl.to(sel, { opacity: 1, filter: "blur(0px)", duration: 0.25 }, t + 0.16);
}
