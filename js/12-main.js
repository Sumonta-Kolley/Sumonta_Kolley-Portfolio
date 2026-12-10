/* init */
renderSkills();renderP();renderC();renderFolders();bindCards();icon();setNode();sz();
document.querySelectorAll('.ph img').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ok')});
observeReveals();
