export const INTRO_KEY = "hermine-intro-vue";

/**
 * Exécuté avant l'affichage de la page : décide si l'intro doit être montrée,
 * pour qu'elle n'apparaisse jamais en flash chez quelqu'un qui l'a déjà vue.
 * Conditions : arrivée sur l'accueil, première visite, animations autorisées.
 * « /?intro » la force toujours (pour la revoir ou la montrer).
 */
export const INTRO_SCRIPT = `try{var f=/[?&]intro\\b/.test(location.search);if(location.pathname==="/"&&(f||(!localStorage.getItem("${INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches))){document.documentElement.dataset.intro="1"}}catch(e){}`;
