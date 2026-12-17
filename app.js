const $=s=>document.querySelector(s), seq=i=>String(i+1).padStart(2,'0'), range=n=>Array.from({length:n},(_,i)=>i);
const svg=(body,v='0 0 360 186')=>'<svg aria-hidden="true" viewBox="'+v+'" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">'+body+'</svg>';
const path=(d,a='')=>'<path d="'+d+'" '+a+'/>',circle=(x,y,r,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+a+'/>';
const line=points=>path('M'+points.join(' L'));
function surface(){
 let g='',orange='#fa5426';
 const xy=(i,j)=>[260+10*(i-j),111+4.5*(i+j)-88*Math.exp(-((i-13)**2+(j-8)**2)/27)-37*Math.exp(-((i-4)**2+(j-14)**2)/12)].map(Math.round).join(',');
 for(let h of [94,64])g+=path('M60 '+(111+h)+'l200 -90 200 90 -200 90Z','fill="'+(h===94?'#192b3d':'#e5dfd3')+'"');
 for(let i=0;i<5;i++)g+=path('M60 '+(205+i*2)+'l200 90 200 -90');
 g+=path('M60 111v94m400 -94v94M260 201v94','stroke-dasharray="4 5"');
 for(let j=0;j<20;j++)for(let i=0;i<20;i++)g+=path('M'+[xy(i,j),xy(i+1,j),xy(i+1,j+1),xy(i,j+1)].join(' ')+'Z','fill="'+(i>8&&i<18&&j>2&&j<13?orange:'#fbf8f1')+'" stroke-width=".85"');
 g+=circle(310,118,4,'fill="#142535"')+path('M310 118L370 43H449')+'<text x="380" y="35" stroke="none" fill="currentColor" font-size="11" font-family="monospace">X 13 · Y 08</text>';
 return svg(g,'10 0 500 336')
}
$('.art').innerHTML=surface();
function art(i){
 const ink='fill="currentColor"',light='stroke="var(--bg)"',box=(x,y,w,h,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
 let b=[
 box(75,41,156,96,8)+path('M75 60H231M91 76l12 9-12 9m19 0h25M153 137v11m-34 0h68')+box(245,68,46,80,7)+path('M259 77h18m-14 63h10M163 97h104v17','stroke-dasharray="4 4"')+circle(163,97,4,ink)+circle(267,114,4,ink),
 range(8).map(k=>'<ellipse cx="180" cy="'+(56+10*k)+'" rx="77" ry="27"/>').join('')+circle(180,56,8,ink)+path('M180 56l77 -33h36m-113 103-68 34H61'),
 range(12).map(k=>{let a=k*Math.PI/6,x=180+68*Math.sin(a),y=93-68*Math.cos(a);return circle(x,y,5,k%4===0?ink:'')}).join('')+circle(180,93,55)+path('M180 31l53 93H127Z M118 93h124M180 93l27 -25')+circle(180,93,6,ink),
 range(7).map(k=>path('M'+(70+k*18)+' '+(93-k*10)+'l108 60M'+(70+k*18)+' '+(93+k*10)+'l108 -60')).join('')+path('M107 93l35 20 54 -30 34 20','stroke-width="4"')+circle(230,103,6,ink),
 range(52).map(k=>{let h=4+Math.abs(Math.sin(k*.5))*Math.sin(k*.12)**2*51;return path('M'+(52+k*5)+' '+(93-h)+'v'+(2*h),'stroke-width="3"')}).join(''),
 range(14).map(k=>line(range(100).map(t=>[55+2.5*t,93+Math.sin(t/10+k*.26)*Math.sin(t/32)**2*58]))).join(''),
 box(80,35,200,116)+path('M80 56h200M139 56v95M94 72h30m-30 15h21m-21 15h24')+box(154,70,111,29)+box(154,109,111,29),
 path('M180 20l69 38v70l-69 38-69-38V58Z M111 58l69 37 69-37m-69 37v71M111 128l69-37 69 37M180 91V20M111 58l69 108 69-108'),
 range(12).map(k=>'<ellipse cx="180" cy="'+(62+7*k)+'" rx="'+(90-6*k)+'" ry="'+(28-k*2)+'"/>').join('')+path('M135 59l21-33 16 24 23-30 25 39Z')
 ][i];return svg(b)
}
const dlg=$('dialog');
function openItem(i){
 let [name,cat,tech,desc,scene,role,repo]=projects[i];
 $('#detail').innerHTML='<small>'+seq(i)+'　/　'+cat+'</small><h2 id="title">'+name+'</h2><small>'+tech+'　·　'+statusText[i]+'</small><h3>使用场景</h3><p>'+scene+'</p><h3>我的工作</h3><p>'+role+'</p>'+(repo?'<a class="button" target="_blank" rel="noopener" href="https://github.com/dnf88896/'+repo+'">查看项目仓库 ↗</a>':'');
 gallery(i);dlg.showModal();dlg.scrollTop=0
}
dlg.onclose=()=>dlg.querySelector('video')?.pause(); $('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function show(cat){
 $('#grid').replaceChildren();document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));
 projects.forEach(([name,type,tech,desc],i)=>{
 if(cat!=='全部'&&cat!==type)return;
 let b=document.createElement('button');b.className='card c'+(i%3);b.innerHTML='<div class="cover"><small class="num"> / '+seq(i)+'</small>'+preview(i)+'</div><h3>'+name+'<span>↗</span></h3><p>'+desc+'</p><small>'+statusText[i]+'</small>';b.onclick=()=>openItem(i);$('#grid').append(b)
 })
}
for(const cat of new Set(['全部',...projects.map(p=>p[1])])){let b=document.createElement('button');b.textContent=cat;b.onclick=()=>show(cat);$('#tabs').append(b)}show('全部')

