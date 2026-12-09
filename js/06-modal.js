/* ===== modal ===== */
const ov=$('#ov'),md=$('#md');let kb=null;
function openM(h,onkey){md.innerHTML=`<button class="ib x" onclick="closeM()" aria-label="Close"><i data-lucide="x"></i></button>`+h;ov.classList.add('on');document.body.style.overflow='hidden';kb=onkey||null;icon()}
function closeM(){ov.classList.remove('on');document.body.style.overflow='auto';kb=null}
ov.addEventListener('click',e=>{if(e.target===ov)closeM()});
addEventListener('keydown',e=>{if(e.key=='Escape')closeM();else if(kb)kb(e.key)});
