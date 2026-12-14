document.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();},true);
const lockReview=()=>{document.querySelectorAll('form input,form textarea,form select,form button').forEach(el=>{if(!el.disabled)el.disabled=true;});document.querySelectorAll('a[target="_blank"][href="#contacts"]').forEach(el=>el.removeAttribute('target'));};
new MutationObserver(lockReview).observe(document.body,{childList:true,subtree:true});lockReview();
