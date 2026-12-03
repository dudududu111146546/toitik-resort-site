// Быстро обновите эти данные, меню и ссылки перед публикацией.
const CAFE={name:'Toitik Resort',city:'Бишкек',phone:'+99707770077',phoneDisplay:'+99707 770077',instagram:'https://www.instagram.com/toitikcafe/',telegram:'https://t.me/',map:'https://maps.google.com/?q=%D1%83%D0%BB.+%D0%90%D1%85%D1%83%D0%BD%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0%2C+174%2F2%2C+%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA'};
const dishes=[
{category:'national',name:'Бешбармак с говядиной',description:'Говядина, домашняя лапша, луковый соус и бульон',price:'590 сом'},
{category:'national',name:'Куурдак',description:'Обжаренное мясо с картофелем, луком и зеленью',price:'620 сом'},
{category:'national',name:'Лагман',description:'Тянутая лапша, мясо и овощи в ароматном соусе',price:'350 сом'},
{category:'national',name:'Манты · 5 шт.',description:'На пару, с мясом и луком; подаём с томатным соусом',price:'380 сом'},
{category:'national',name:'Оромо',description:'Рулет из тонкого теста с мясной начинкой, на пару',price:'280 сом'},
{category:'national',name:'Плов по-домашнему',description:'Рис, морковь, мясо и ароматные специи',price:'350 сом'},
{category:'national',name:'Ашлян-фу',description:'Холодный суп с лапшой, крахмальной лапшой и пряной заправкой',price:'180 сом'},
{category:'first',name:'Шорпо с говядиной',description:'Наваристый бульон с мясом, картофелем и зеленью',price:'320 сом'},
{category:'first',name:'Куриный суп с домашней лапшой',description:'Лёгкий бульон, курица, лапша и свежая зелень',price:'280 сом'},
{category:'first',name:'Мампар',description:'Суп с кусочками теста, мясом и овощами',price:'270 сом'},
{category:'first',name:'Борщ со сметаной',description:'Свёкла, капуста и говяжий бульон',price:'260 сом'},
{category:'first',name:'Чечевичный суп',description:'Нежный суп-пюре с тёплыми специями',price:'240 сом'},
{category:'first',name:'Грибной крем-суп',description:'Шампиньоны, сливки и хрустящие гренки',price:'320 сом'},
{category:'pasta',name:'Паста Карбонара',description:'Спагетти, сливочный соус, бекон и пармезан',price:'390 сом'},
{category:'pasta',name:'Фетучини с курицей',description:'Куриное филе, сливочный соус и пармезан',price:'390 сом'},
{category:'pasta',name:'Паста с грибами',description:'Шампиньоны, сливки, зелень и сыр',price:'370 сом'},
{category:'pasta',name:'Паста с томатами и базиликом',description:'Томатный соус, базилик и тёртый сыр',price:'350 сом'},
{category:'main',name:'Курица с картофельным пюре',description:'Нежное куриное филе и домашнее пюре',price:'390 сом'},
{category:'main',name:'Говядина с овощами',description:'Мясо, сезонные овощи и рис на гарнир',price:'450 сом'},
{category:'main',name:'Котлеты по-домашнему',description:'Две сочные котлеты, пюре и соус',price:'380 сом'},
{category:'main',name:'Куриный шашлык',description:'Маринованное филе с овощами и лепёшкой',price:'420 сом'},
{category:'main',name:'Ганфан по-домашнему',description:'Рис с мясом и овощами в насыщенном соусе',price:'380 сом'},
{category:'main',name:'Овощи гриль с рисом',description:'Сезонные овощи, рис и лёгкий соус',price:'320 сом'},
{category:'bakery',name:'Самса с говядиной',description:'Слоёное тесто, мясо и лук',price:'110 сом'},
{category:'bakery',name:'Самса с тыквой',description:'Запечённая тыква, лук и специи',price:'100 сом'},
{category:'bakery',name:'Боорсоки со сметаной',description:'Тёплые кусочки теста к чаю',price:'180 сом'},
{category:'bakery',name:'Пирог с яблоком',description:'Домашняя выпечка с корицей',price:'190 сом'},
{category:'bakery',name:'Пирог с вишней',description:'Нежное тесто и кисло-сладкая вишня',price:'210 сом'},
{category:'drinks',name:'Чёрный или зелёный чай',description:'Чайник на двоих, лимон по желанию',price:'160 сом'},
{category:'drinks',name:'Ягодный чай',description:'Чёрный чай, ягоды, мёд и лимон',price:'220 сом'},
{category:'drinks',name:'Американо',description:'Свежесваренный кофе',price:'180 сом'},
{category:'drinks',name:'Капучино',description:'Эспрессо и молочная пена',price:'220 сом'},
{category:'drinks',name:'Сок в ассортименте · 0,2 л',description:'Яблочный, апельсиновый или мультифрукт',price:'100 сом'},
{category:'drinks',name:'Свежевыжатый сок · 0,25 л',description:'Апельсин или яблоко — по сезону',price:'280 сом'},
{category:'drinks',name:'Компот домашний',description:'Фрукты и ягоды, сваренные с любовью',price:'120 сом'},
{category:'drinks',name:'Лимонад классический · 0,4 л',description:'Лимон, мята и лёгкая газировка',price:'200 сом'},
{category:'drinks',name:'Клубника-базилик · 0,4 л',description:'Клубничный лимонад со свежим базиликом',price:'230 сом'},
{category:'drinks',name:'Манго-маракуйя · 0,4 л',description:'Тропический лимонад с цитрусовой ноткой',price:'230 сом'},
{category:'drinks',name:'Максым',description:'Традиционный прохладительный напиток',price:'100 сом'},
{category:'drinks',name:'Чалап',description:'Освежающий кисломолочный напиток',price:'100 сом'},
{category:'drinks',name:'Вода без газа · 0,5 л',description:'Питьевая вода',price:'80 сом'}];
const grid=document.querySelector('#menuGrid');
if(grid){let activeCategory='all';const search=document.querySelector('#menuSearch');const count=document.querySelector('#menuCount');function renderMenu(){const term=(search?.value||'').trim().toLocaleLowerCase('ru');const filtered=dishes.filter(x=>(activeCategory==='all'||x.category===activeCategory)&&(!term||`${x.name} ${x.description}`.toLocaleLowerCase('ru').includes(term)));grid.innerHTML=filtered.length?filtered.map((x,i)=>`<article class="dish" style="--item-delay:${Math.min(i,10)*45}ms"><div><h3>${x.name}</h3><p>${x.description}</p></div><span class="price">${x.price}</span></article>`).join(''):'<p class="menu-empty">Ничего не нашлось. Попробуйте другое название.</p>';if(count)count.textContent=`${filtered.length} ${filtered.length===1?'позиция':filtered.length<5?'позиции':'позиций'}`}
renderMenu();document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;document.querySelectorAll('.tab').forEach(tab=>{const selected=tab===b;tab.classList.toggle('active',selected);tab.setAttribute('aria-pressed',selected)});renderMenu()}));search?.addEventListener('input',renderMenu)}
const nav=document.querySelector('#nav'),toggle=document.querySelector('.menu-toggle');toggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',opened);toggle.setAttribute('aria-label',opened?'Закрыть меню':'Открыть меню');toggle.textContent=opened?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть меню');toggle.textContent='☰'}));document.querySelector('#year').textContent=new Date().getFullYear();
const progressBar=document.querySelector('.reading-progress span');let progressTick=false;window.addEventListener('scroll',()=>{if(!progressTick){window.requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progressBar.style.width=`${max>0?window.scrollY/max*100:0}%`;progressTick=false});progressTick=true}},{passive:true});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть меню');toggle.textContent='☰';toggle.focus()}});

const revealTargets=document.querySelectorAll('.hero-grid > div,.menu-teaser-card > *, .menu-page-hero-grid > *, .section-head,.about-grid > *, .gallery-grid img,.review,.contact-grid > *');
revealTargets.forEach((el,i)=>{el.classList.add('reveal');if(el.classList.contains('review'))el.style.setProperty('--delay',`${i%3*100}ms`)});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealTargets.forEach(el=>observer.observe(el))}else revealTargets.forEach(el=>el.classList.add('is-visible'));
