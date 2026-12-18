const modelos = [
['Drift ZZ',3,0,12,'',90,'','','','8,5″. Bluetooth, LEDs, buzina, freio e amortecedor. Inclui capacete, joelheiras e cotoveleiras. Versões ZZ-271, ZZ-278 e ZZ-275.'],
['Drift TYC',3,300,12,'',70,'','','','6,5″. Bluetooth, LEDs e buzina. Inclui capacete, joelheiras e cotoveleiras.'],
['Twofish V1 Max',4,350,20,'22 a 28',100,'','4 a 6','E-ABS','Pneus infláveis, controle de cruzeiro, recuperação de energia, proteção de bateria e modo econômico.'],
['JE-8B',0,450,32,50,120,'48 V','6 a 7','Tambor nas duas rodas','Rodas de 14″, entre-eixos de 103 cm, suporte para celular e USB. Cinza, verde ou preta.'],
['HE-15',0,1000,32,60,180,'60 V','6 a 7','Disco nas duas rodas','Entre-eixos de 128 cm. Bluetooth, NFC, suporte para celular, caixa de som e marcha ré.'],
['SE-80',4,350,25,'30 a 35',120,'10.400 mAh','6 a 7','Disco traseiro','Dobrável, pneus maciços de 8,5″, quadro de aço e entre-eixos de 121 cm.'],
['XE-11',3,1000,32,60,180,'60 V','7 a 8','Disco e tambor','Cesto de carga, marcha ré, quadro de aço e entre-eixos de 124 cm. Dourado ou vermelho.'],
['XE-30',3,1800,45,75,600,'60 V','6 a 7','Tambor','Caçamba, marchas alta e baixa e marcha ré. Dimensões de 3,19 × 1,19 × 1,37 m.'],
['JE-20',1,1000,32,50,150,'60 V','6 a 7','Disco nas duas rodas','Rodas de 17″, entre-eixos de 121 cm, suporte para celular, USB e quadro de aço. Preta.'],
['JE-17',0,1000,32,60,150,'60 V','6 a 7','Disco e tambor','Dois lugares, NFC, suporte para celular, USB e rodas de 10″. Verde, preta ou branca.'],
['JE-9',0,1000,32,75,180,'60 V','6 a 7','Disco nas duas rodas','NFC, Bluetooth, suporte para celular, USB e rodas de 10″. Cinza ou laranja.'],
['JE-2',0,1000,32,80,150,'60 V','6 a 7','Disco e tambor','NFC, Bluetooth, suporte para celular, USB e rodas de 10″. Vermelha, azul ou preta.'],
['HE-6',0,1000,32,60,180,'60 V','6 a 7','Disco nas duas rodas','Bluetooth, NFC, suporte para celular, caixa de som e marcha ré. Entre-eixos de 128 cm.'],
['JSL',2,1000,32,50,200,'48 V / 20 Ah','','Hidráulico','Pneus de 20 × 4,0″, painel NFC e cinco velocidades. Banco marrom ou preto.'],
['SE-85',4,350,25,'30 a 35',120,'10.400 mAh','6 a 7','Disco traseiro','Dobrável, pneus maciços de 8,5″, quadro de aço e entre-eixos de 121 cm.'],
['SE-90',4,750,25,'50 a 60',120,'14.000 mAh','6 a 7','Disco nas duas rodas','Dobrável, amortecedor dianteiro, pneus maciços de 8,5″ e quadro de aço.'],
['T1',1,1000,32,50,150,'64 V / 20 Ah','6 a 7','Hidráulico e tambor','Bluetooth, painel NFC e rodas de 14″. Cinco opções de cor.'],
['E-X13S',0,2000,32,60,150,'60 V / 20 Ah','6 a 8','Disco e tambor','Suporte para celular, USB e quadro reforçado. Branca, vermelha, preta ou azul.'],
['Z1',0,1000,32,60,150,'60 V / 24 Ah','4 a 6','Elétrico','Rodas de 14″, suporte para celular, USB e quadro reforçado. Cinza ou preta com detalhes laranja.'],
['Z3',0,1000,32,60,150,'60 V / 24 Ah','4 a 6','Disco nas duas rodas','Rodas de 10″, suporte para celular, USB e quadro reforçado. Vermelha.'],
['Z7',0,1000,32,60,150,'60 V / 24 Ah','4 a 6','Disco nas duas rodas','Rodas de 10″, suporte para celular, USB e quadro reforçado. Preta.'],
['ZL9',1,1200,32,'',150,'60 V / 20 Ah',7,'Disco e tambor','Vermelha, verde, azul ou preta.'],
['N9',0,1000,32,60,180,'60 V','4 a 6','Disco nas duas rodas','Amortecedores dianteiro e traseiro, suporte para celular e USB. Branca ou azul.'],
['Evomax',0,1000,32,'',160,'Lítio','','',''],
['BE-4',0,1000,32,80,180,'72 V','6 a 7','Disco nas duas rodas','Baú, piloto automático, marcha ré, NFC, suporte para celular e USB. Azul, branca ou preta.'],
['BE-300',0,1000,32,'70 a 80',180,'72 V','6 a 7','Disco nas duas rodas','NFC, suporte para celular, USB, marcha ré e Bluetooth. Branca, prata ou cinza.'],
['BE-200',0,1000,32,'70 a 80',180,'60 V','7 a 8','Disco nas duas rodas','NFC, suporte para celular, USB, marcha ré e Bluetooth. Branca, metálica ou preta.'],
['BE-5',0,1000,32,80,180,'60 V','7 a 8','Disco e tambor','Baú, NFC, suporte para celular, USB, marcha ré e Bluetooth. Azul, verde ou vermelha.'],
['Capuccino',0,800,32,60,0,'48 V','4 a 6','','Estilo retrô. Rosa, bege ou preta.'],
['Harley',1,1000,32,'50 a 60',200,'60 V / 20 Ah','5 a 6','Disco hidráulico','Três velocidades, marcha ré, painel LCD com NFC e alarme.'],
['SW Latte',0,800,32,60,150,'Lítio','','','Bege ou cinza. Oferta anunciada de R$ 6.999,00 à vista, 12× de R$ 660,68 ou 21× de R$ 514,80. Confirme a vigência com a loja.'],
['H9',1,1000,32,'60 a 80',180,'60 V / 20 Ah','cerca de 6','Disco dianteiro e tambor traseiro','Três velocidades, painel LED, alarme e baú incluso. Dimensões de 165 × 45 × 87 cm.']
]
const categorias=['Scooters','Motos','Bikes','Triciclos','Patinetes']
const dialog=document.querySelector('dialog'),nav=document.querySelector('nav')
menu.onclick=()=>nav.classList.toggle('open')
nav.onclick=()=>nav.classList.remove('open')
document.getElementById('close').onclick=()=>dialog.close()
const ordem=[28,17,21,23,11,13,3,4,6,7,8,9,10,12,14,15,16,18,19,20,22,24,25,26,27,29,30,31,0,1,2,5]
for(const [i,type] of ['Todos',...categorias].entries()){
 const t=document.createElement('button');t.textContent=type;tabs.append(t)
 t.onclick=()=>{
 for(const el of tabs.children)el.setAttribute('aria-pressed',el===t)
 grid.replaceChildren()
 for(const id of ordem){
 const [name,cat,w,v,km,kg,bat,h,freio,info]=modelos[id]
 if(i&&i-1!==cat)continue
 const src='fotos/'+id+'.webp'
 const spec=[['Potência',w&&w+' W'],['Velocidade',v+' km/h'],['Autonomia',km&&km+' km'],['Carga máx.',kg&&kg+' kg'],['Bateria',bat],['Recarga',h&&h+' h'],['Freios',freio]].filter(x=>x[1])
 const card=document.createElement('article')
 card.innerHTML='<img src="'+src+'" alt="'+name+'"><small>'+categorias[cat].slice(0,-1)+'</small><button>'+name+'<span>+</span></button><div class="stats">'+spec.slice(0,3).map(([k,s])=>'<div><small>'+k+'</small><b>'+s+'</b></div>').join('')+'</div>'
 card.querySelector('button').onclick=()=>{
 const photo=dialog.querySelector('img');photo.src=src;photo.alt=name
 dialog.querySelector('h3').textContent=name
 dialog.querySelector('dl').innerHTML=spec.map(([k,s])=>'<dt>'+k+'</dt><dd>'+s+'</dd>').join('')
 dialog.querySelector('p').textContent=info
 dialog.querySelector('a').href='https://wa.me/5591982847499?text='+encodeURIComponent('Olá, Amazon E-Motos! Gostaria de saber o preço e a disponibilidade do modelo '+name+'.')
 dialog.showModal();dialog.scrollTop=0}
 grid.append(card)
 }}
}
tabs.firstChild.click()
