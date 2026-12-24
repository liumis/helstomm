// Vaizdu apsauga nuo issaugojimo desiniu klavisu
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('img,svg'))e.preventDefault()});
document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
