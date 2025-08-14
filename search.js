// بحث بسيط على الصفحة الرئيسية عبر البيانات المحلية
async function doSearch(){
  const q = document.getElementById('q').value.trim();
  const results = document.getElementById('results');
  results.innerHTML = '';
  if(!q){ return; }
  // نبحث داخل الفاتحة فقط كنموذج، ويمكن توسيعه لاحقًا
  const resSurah = await fetch('data/surah/001.json').then(r=>r.json());
  const surahMatches = [];
  resSurah.ayahs.forEach((a,i)=>{
    if(a.includes(q)) surahMatches.push({type:'ayah', surah:resSurah.name, ayah:i+1, text:a});
  });
  const duas = await fetch('data/duas.json').then(r=>r.json());
  const duaMatches = duas.filter(d => d.text.includes(q) || d.title.includes(q)).map(d=>({type:'dua', ...d}));
  const all = [...surahMatches, ...duaMatches];
  if(all.length===0){ results.textContent = 'لا توجد نتائج.'; return; }
  all.forEach(m=>{
    const div = document.createElement('div');
    div.className = 'card';
    if(m.type==='ayah'){
      div.innerHTML = `<strong>آية</strong> — ${m.surah} [${m.ayah}]<br>${m.text}`;
    }else{
      div.innerHTML = `<strong>دعاء</strong> — ${m.title} [${m.surah}:${m.ayah}]<br>${m.text}`;
    }
    results.appendChild(div);
  });
}
document.getElementById('btnSearch').addEventListener('click', doSearch);
document.getElementById('q').addEventListener('keydown', (e)=>{ if(e.key==='Enter') doSearch(); });
