/* Starts the page with every question from physics/topics/, grouped by topic in course order.
   To add a topic: create its file in physics/topics/, add a <script> line for it in index.html,
   and put its name in TOPICS below (the position sets where it appears in the list). */
(function(){
"use strict";
const TOPICS=["Moles & atoms","Heat & phase changes","Thermal expansion","Fluids","Ideal gas & kinetic theory","Maxwell speeds","Boltzmann & barometric formula","Collisions & transport","Heat transfer","Internal energy","First law & gas processes","Engines & the second law","Entropy","Real gas"];
/* The question order before the HW 5 questions were added (Dec 2026). Progress saved with that order
   still opens on the same question; leave this list as it is when adding more questions. */
const LEGACY_ORDER=["mol-sample","mol-gas","heat-kettle","heat-ice","heat-boil","heat-mix","exp-rail","exp-diesel","exp-ring","fd-depth","fd-utube","fd-pipe","fd-float","gas-tank","gas-change","gas-ke","gas-mkt","mx-speeds","mx-compare","bz-mountain","bz-half","tr-path","tr-transport","ht-window","ht-radiation","ht-layers","ie-gases","ie-capacity","fl-isochoric","fl-isobaric","fl-isothermal","fl-adiabatic","fl-cycle","en-efficiency","en-carnot","en-claim","en-fridge","s-melt","s-free","s-micro","s-mix","rg-vdw","rg-critical"];
HL.start({
  id:"physics2-practice",
  title:"Physics Midterm 2 Practice",
  levels:PHYS.LEVELS,          /* the difficulty filter at the top: Easy / Medium / Hard */
  levelAll:true,               /* …plus "All", which shows every question */
  groupByTopic:true,           /* topic headings in the question list */
  random:true,
  newAll:true,
  themeToggle:true,
  linkLabel:"Where this comes up",
  legacyOrder:LEGACY_ORDER,
  questions:PHYS.ordered(TOPICS)
});
})();
