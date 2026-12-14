/* Original Canvas 2D art experiment. Geometry is independently authored, not an SVG rasterization. */
(function(){
"use strict";
function paint(canvas,id,layer=null){
 // Reset the complete context (including line caps, joins, clipping and transforms).
 canvas.width=canvas.width;
 const c=canvas.getContext('2d'),S=canvas.width/160;c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,160,160);
 let seed=1031+id*57;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function path(d,colors,light=[30,10,125,145],edge=null){
  const p=new Path2D(d);let g=c.createLinearGradient(...light);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1||1),v));c.fillStyle=g;c.fill(p);if(edge){c.strokeStyle=edge;c.lineWidth=.8;c.lineJoin='round';c.stroke(p)}
  return p;
 }
 function mark(d,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d))}
 function fill(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
 function grain(p,amount,kind){
  c.save();c.clip(p);
  for(let i=0;i<amount;i++){let x=rand()*160,y=rand()*160,l=kind==='fur'?2+rand()*5:1+rand()*2.8;c.strokeStyle=i%3===0?'rgba(37,31,34,.12)':'rgba(255,246,204,.12)';c.lineWidth=.45+rand()*.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y+(kind==='fur'?l*.65:(rand()-.5)*2));c.stroke()}
  c.restore()
 }
 if(id===0){
  // Broad, hunchbacked stone guardian; asymmetric shield arm and small face.
  path('M46 105Q34 108 31 134L33 143Q48 149 69 143L78 120 92 119 103 143Q124 146 137 137L127 110Z',['#78836a','#3e5047'],[40,99,122,151],'#35453d');
  const torso=path('M36 70Q34 44 55 28L82 25Q110 25 124 51L132 94 113 117 70 122Q45 113 36 70Z',['#afb68d','#73846a','#40574c'],[42,29,119,124],'#4c5c4c');grain(torso,420,'stone');
  path('M64 68 91 60 114 76 106 99 87 109 61 100Z',['#849577','#4d6457'],[68,66,105,110]);
  mark('M67 73 83 79 80 92 89 98','#405447',1.4);
  path('M114 54Q136 44 146 70L151 99 135 114 118 103 121 84Z',['#a6af87','#64745c','#3b5047'],[119,56,149,112],'#46584c');
  const shield=path('M39 53Q15 47 8 76L6 111 22 131 42 128 61 106 59 74Z',['#bec59a','#8a9a75','#435b50'],[12,57,59,131],'#3e5145');grain(shield,290,'stone');
  fill('M15 75 31 60 44 66 48 80 35 77 20 85Z','#c8cd9e');mark('M14 103 30 109 43 98 47 105','#50634f',2);
  const face=path('M69 32Q71 12 91 10 112 8 121 27L119 45 107 58 85 57 72 46Z',['#d1cda1','#8c9d76','#50685a'],[76,11,117,55],'#405445');grain(face,160,'stone');
  fill('M76 37Q86 29 95 34L93 41 80 43ZM104 32 116 28 114 37 105 39Z','#263d35');fill('M81 36 92 34 90 38 82 39ZM107 33 113 31 111 35 107 36Z','#ffe4a2');
  mark('M90 48q9 5 17-3','#4d6653',1.4);
  for(const [x,y,rot] of [[36,47,-1.1],[49,32,-.3],[75,22,-.9],[116,18,.7]]){c.save();c.translate(x,y);c.rotate(rot);path('M0 0Q-12-20 1-27Q14-17 0 0Z',['#b3c575','#527848'],[-7,-24,8,2]);mark('M0 0 1-20','#d0d998',.7);c.restore()}
 }else if(id===1){
  // Fast, low quadruped; long muzzle, mane and long brush tail.
  path('M97 84 119 91 131 119 149 130 145 136 128 135 113 120 105 107ZM49 85 64 93 48 121 29 131 18 129 19 124 34 116Z',['#ac7153','#583c3b'],[40,82,122,140],'#513a39');
  const tail=path('M112 63Q135 62 139 43L135 25 145 34 152 12Q161 43 148 65 137 83 114 81Z',['#f2c480','#c66d40','#793d39'],[150,15,120,83],'#784339');grain(tail,200,'fur');
  const trunk=path('M36 65Q65 45 99 54 123 58 127 79 125 101 97 108 78 95 64 96 44 110 25 87Z',['#eab07a','#bc744c','#6c4137'],[47,51,113,108],'#653d36');grain(trunk,470,'fur');
  path('M55 88 73 91 63 107 37 134 22 141 12 137 22 128 35 119 45 105Z',['#d8905e','#8e513e','#4f3936'],[53,90,21,139],'#5e3d35');
  path('M106 91 121 103 111 123 118 140 111 149 101 145 96 124 97 106Z',['#d49463','#8c4f3c','#523939'],[106,88,110,148],'#5d3e36');
  const mane=path('M35 44 46 26 57 34 69 54 83 64 71 67 78 79 64 76 56 96 47 87 36 101 26 83 23 65Z',['#b66c46','#814235','#5a3434'],[40,32,66,94],'#663b33');grain(mane,330,'fur');
  const head=path('M32 37 24 10Q38 17 47 34L59 13Q67 29 62 42 59 57 43 66L25 64 8 57 5 48 16 42Z',['#efbf82','#d88b50','#97513b'],[25,19,54,64],'#754638');grain(head,240,'fur');
  fill('M28 18 39 34 30 35ZM58 22 58 37 50 34Z','#814d44');path('M9 48Q25 42 38 43L49 51 39 62 25 60 15 56Z',['#ffe1a7','#d6a072'],[16,43,40,63]);fill('M7 47 16 47 20 53 13 58 6 54Z','#3e3332');fill('M25 39 39 38 34 46 26 45Z','#402d30');fill('M28 40 35 40 32 43 28 43Z','#fff0b4');mark('M17 57q7 4 13 0','#8b5944',.9);
 }else if(id===3){
  // F: revised jackal. Bent joints, raised chest, low waist and canine paws.
  const select=name=>{c.globalAlpha=layer===null||layer===name?1:0};
  select('far-front');
  path('M48 78Q57 77 62 88L53 105 37 116 29 131Q19 135 13 130L17 123 25 120 34 104 43 91Z',['#b47c5e','#65483e','#47383a'],[43,80,26,132],'#503a37');
  select('far-rear');
  path('M104 77Q118 73 125 88L119 105 133 117 144 125Q147 132 138 134L123 130 112 116 104 107 99 91Z',['#b47c5e','#714a40','#49373a'],[112,79,132,133],'#503a37');
  select('tail');
  const tail=path('M112 68Q135 70 143 52Q150 37 145 25Q159 37 155 55Q151 74 136 83L118 84Z',['#f2c68a','#ca7547','#81433b'],[151,28,119,82],'#8b4d3a');
  grain(tail,250,'fur');fill('M145 31Q154 43 149 55L144 62 146 49Z','#f8dda5');mark('M127 77Q139 71 145 64','#b55c3e',1.6);
  select('trunk');
  const trunk=path('M38 58Q59 48 78 57Q89 64 111 58Q126 60 129 78Q128 91 117 99Q105 106 91 95Q78 91 65 97Q52 114 38 98Q28 87 32 72Z',['#e9b37e','#ba724b','#74433a'],[46,54,111,103],'#74473b');grain(trunk,540,'fur');
  path('M52 65Q65 61 79 69Q91 72 108 66Q101 80 83 82Q68 79 56 88Z',['#efc28e','#b87953'],[50,64,104,88]);
  mark('M76 92Q88 88 99 91','#90533f',1.5);
  select('near-front');
  const shoulder=path('M42 70Q57 65 66 77Q69 85 60 98L47 112 36 126 35 137Q27 143 16 139L14 135Q17 129 25 129L31 111 40 99Q34 83 42 70Z',['#efb67c','#b5754d','#654039'],[49,71,25,141],'#704536');grain(shoulder,200,'fur');
  path('M37 116 31 131Q22 132 19 137L31 138 35 134Z',['#d39766','#8d5948'],[29,116,23,140]);mark('M23 137l-1 2m6-2-1 2','#624137',.9);
  select('near-rear');
  const hip=path('M107 67Q124 65 131 82Q135 91 123 105L112 115 119 131 122 141Q117 148 105 145L99 140 104 134 103 120 97 108Q94 94 101 82Z',['#eab17a','#ad694a','#643f3b'],[109,68,113,145],'#704536');grain(hip,210,'fur');
  path('M112 105 106 116 112 131 110 139 118 142 115 130Z',['#d49a69','#95604a'],[111,106,115,142]);mark('M106 142l1 2m5-2 1 2','#5c413c',.9);
  select('head');
  const mane=path('M38 45Q43 31 56 33L63 44 75 48 71 57 85 68 71 70 75 80 62 79 57 94 48 87 40 101 29 87 25 69Z',['#c17d4e','#96503b','#62403a'],[39,38,66,94],'#754636');grain(mane,350,'fur');
  const head=path('M30 40 23 15Q38 18 45 35L57 15Q64 28 61 43Q60 55 51 62L37 70 21 64 8 57 6 49 17 44Z',['#f1c587','#dc9757','#a26144'],[24,21,53,67],'#80513c');grain(head,260,'fur');
  fill('M27 23 37 35 30 37ZM56 23 57 37 50 35Z','#98624e');
  path('M10 49Q22 43 35 45L47 52Q40 64 30 64L18 58Z',['#ffe1aa','#d7a16e'],[13,46,41,65]);
  fill('M7 48 14 47 19 52 14 57 7 55Z','#403635');fill('M26 40 40 38 35 46 27 46Z','#4c3533');fill('M28 41 35 40 32 44 28 44Z','#fff0ac');mark('M17 58q8 5 16 1','#905b44',.9);
 }else{
  // Small luminous flower spirit with leaf mantle and warm lantern.
  // Render the same ordered strokes and RNG stream for every isolated layer.
  const select=name=>{c.globalAlpha=layer===null||layer===name?1:0};select('mantle');
  const cloak=path('M76 60Q58 75 37 91L15 126Q41 125 56 108L52 129 76 143Q91 122 103 105L143 116Q126 91 103 75L94 61Z',['#d1deb0','#8fae8a','#406f60'],[62,62,102,135],'#507963');grain(cloak,420,'leaf');
  path('M74 70Q54 90 27 113L20 121Q49 110 70 90Z',['#c9dbae','#65977d'],[26,87,67,117]);path('M101 76Q115 93 137 111L134 116Q112 107 98 94Z',['#c2d4a5','#6a9c81'],[102,78,134,116]);mark('M31 114 58 92M104 90 126 108','#d4dfb3',1.1);
  select('body');path('M68 76Q85 64 96 78L92 102 79 118 67 102 61 89Z',['#fff0c6','#b3bd87','#6e9b73'],[68,74,89,116]);
  select('petals');const petals=[['M66 48Q39 46 37 18 58 18 70 40Z',[-0,0]],['M66 40Q59 16 79 5 94 14 87 38Z'],['M88 39Q100 10 121 12 134 27 106 47Z'],['M105 46Q128 29 145 52 132 70 109 61Z']];
  for(const [d] of petals){const p=path(d,['#f5d0b7','#da9aa2','#9b627d'],[63,12,110,62],'#9f7080');grain(p,145,'leaf')}
  path('M56 44Q45 29 29 28 28 46 50 57L65 51Z',['#c4d29b','#6f9e78','#496e60'],[31,29,63,57]);
  select('face');const face=path('M57 46Q70 34 87 36 109 39 111 57 110 72 93 78 73 81 59 65Z',['#fff1c7','#eac49e','#b97873'],[63,40,108,79],'#ad8676');grain(face,110,'leaf');
  c.fillStyle='#3d4a41';c.beginPath();c.ellipse(76,53,3.7,5.2,-.14,0,Math.PI*2);c.ellipse(99,54,3.5,5,-.14,0,Math.PI*2);c.fill();c.fillStyle='#fff8d8';c.fillRect(75,50,1.5,1.7);c.fillRect(98,51,1.5,1.7);mark('M85 65q4 3 8-1','#a87470',1.3);
  select('lantern');mark('M120 94q8-17 15 0','#9c7855',2);
  path('M117 94h19l6 16-8 18h-14l-8-18Z',['#d8b980','#85634d','#684c43'],[120,94,139,128],'#765941');
  path('M121 98h10l6 12-7 13h-7l-6-13Z',['#fff4c5','#f3d385','#d9a457'],[126,98,130,124]);fill('M128 102 132 110 127 118 123 110Z','#fff9dc');
 }
 c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);
}
const wispLayers=[
 {name:'mantle',pivot:[81,70],angles:[-4,7,-3]},
 {name:'body'},
 {name:'petals',pivot:[85,48],angles:[-5,11,-6]},
 {name:'face',pivot:[83,69],angles:[-3,5,-2]},
 {name:'lantern',pivot:[126,93],angles:[-10,19,-8]}
];
const jackalLayers=[
 {name:'far-front',pivot:[49,83],angles:[10,-15,6]},
 {name:'far-rear',pivot:[111,85],angles:[-12,16,-5]},
 {name:'tail',pivot:[117,75],angles:[-11,17,-8]},
 {name:'trunk'},
 {name:'near-front',pivot:[49,83],angles:[19,-23,10]},
 {name:'near-rear',pivot:[113,83],angles:[-20,24,-9]},
 {name:'head',pivot:[45,60],angles:[-7,12,-4]}
];
function layers(canvasFactory,id=2){return (id===3?jackalLayers:wispLayers).map(layer=>{const canvas=canvasFactory();canvas.width=canvas.height=320;paint(canvas,id,layer.name);return {...layer,canvas}})}
window.PAINT154={paint,layers};
})();