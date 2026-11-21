(function(){
var $=function(s){return document.querySelector(s)},root=document.documentElement,lang=root.lang;
var tb=$('#theme');
function setTheme(x){root.dataset.theme=x;if(tb)tb.textContent=x==='dark'?'\u2600':'\u263E';try{localStorage.setItem('theme',x)}catch(e){}}
if(tb){tb.textContent=root.dataset.theme==='light'?'\u263E':'\u2600';tb.addEventListener('click',function(){setTheme(root.dataset.theme==='dark'?'light':'dark')})}
/* reveal on scroll */
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
 var links=[].slice.call(document.querySelectorAll('nav a[href*="#"]'));
 var secs=document.querySelectorAll('main section[id]');
 if(secs.length){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href').split('#')[1]===e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){so.observe(s)})}
}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('show')})}
/* escrow demo (FreelanceHub page only) */
if(!$('#steps'))return;
var step=0,t=function(e,a){return lang==='ar'?a:e};
var S=[{en:'Client deposits',ar:'إيداع العميل'},{en:'Offer accepted',ar:'قبول العرض'},{en:'Delivery approved',ar:'الموافقة على التسليم'}];
var NAMES=[{en:'Client wallet',ar:'رصيد العميل'},{en:'Escrow (held)',ar:'المحجوز (ضمان)'},{en:'Freelancer',ar:'المستقل'},{en:'Platform 10%',ar:'المنصة 10%'}];
function vals(){
 var late=$('#late').checked,price=20000,pen=late?Math.floor(price*15/100):0,net=price-pen,com=Math.floor(net*.1);
 if(step===0)return{v:[30000,0,0,0],hot:0,n:t('The client tops up the wallet with 30,000.','أودع العميل مبلغ 30,000 في محفظته.')};
 if(step===1)return{v:[10000,price,0,0],hot:1,n:t('The offer (20,000) is accepted. The amount moves from available to held. The freelancer cannot touch it yet.','قُبل العرض بقيمة 20,000، فانتقل المبلغ من الرصيد المتاح إلى المحجوز، ولا يستطيع المستقل التصرف به بعد.')};
 return{v:[10000+pen,0,net-com,com],hot:2,n:late?t('3 days late = 15% penalty (3,000) goes back to the client. The platform takes 10% of what is left (1,700). The freelancer receives 15,300.','التأخر ثلاثة أيام يعني غرامة 15% (3,000) تعود إلى العميل، وتأخذ المنصة 10% من المتبقي (1,700)، فيتسلّم المستقل 15,300.'):t('The client approves. The freelancer receives 18,000 and the platform takes a 2,000 commission. The total in the system never changes.','وافق العميل على التسليم، فتسلّم المستقل 18,000 وحصلت المنصة على عمولة 2,000. ويبقى مجموع الأموال في النظام ثابتًا.')};
}
function render(){
 $('#steps').innerHTML=S.map(function(s,i){return '<button type="button" class="'+(i===step?'on':'')+'" data-i="'+i+'"><b>'+(i+1)+'. '+t(s.en,s.ar)+'</b></button>'}).join('');
 $('#names').innerHTML=NAMES.map(function(n){return '<span>'+t(n.en,n.ar)+'</span>'}).join('');
 var d=vals(),old=[].slice.call(document.querySelectorAll('.bar .col')).map(function(c){return c.style.height});
 $('#bars').innerHTML=d.v.map(function(v,i){return '<div class="bar '+(v>0&&(i===d.hot||(step===2&&i>1))?'hot':'')+'"><strong>'+v.toLocaleString('en-US')+'</strong><div class="col" style="height:'+(old[i]||'0%')+'" data-h="'+(v/30000*80)+'%"></div></div>'}).join('');
 requestAnimationFrame(function(){requestAnimationFrame(function(){document.querySelectorAll('.bar .col').forEach(function(c){c.style.height=c.dataset.h})})});
 $('#note').textContent=d.n;
}
$('#steps').addEventListener('click',function(e){var b=e.target.closest('button');if(b){step=+b.dataset.i;render()}});
$('#late').addEventListener('change',function(){if(step<2)step=2;render()});
render();
})();
