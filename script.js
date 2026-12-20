// 나는 어떤 식물일까? - script.js
// 식물 그림(ART), 결과 데이터(P), 질문(Q), 화면 동작 순서로 되어 있어요.
(() => {
const pot=(c)=>`<path d="M30 108h60l-7 30H37z" fill="${c}"/><rect x="26" y="100" width="68" height="12" rx="3" fill="${c}"/><rect x="26" y="100" width="68" height="4" fill="#000" opacity=".12"/>`;
const ART={
cactus:pot('#d9774b')+`<rect x="48" y="30" width="24" height="72" rx="12" fill="#4f9a5c"/><path d="M48 70H38a8 8 0 0 1-8-8V50a6 6 0 0 1 12 0v8h6z" fill="#4f9a5c"/><path d="M72 60h10a8 8 0 0 0 8-8V40a6 6 0 0 0-12 0v8h-6z" fill="#3f8a4d"/><path d="M56 40v50M64 40v50" stroke="#2f6e3b" stroke-width="2" opacity=".5"/><circle cx="60" cy="28" r="9" fill="#f37a9b"/><circle cx="60" cy="28" r="3.5" fill="#ffd34d"/>`,
sunflower:pot('#c96a3d')+`<path d="M60 100V44" stroke="#3f8f55" stroke-width="5"/><path d="M60 80c-14 0-22-8-24-18 12 0 22 6 24 18zM60 70c12-2 20-10 22-20-12 0-20 8-22 20z" fill="#5fb36f"/><g transform="translate(60 34)">${Array.from({length:12},(_,i)=>`<ellipse rx="6" ry="14" cy="-16" fill="#f7c21b" transform="rotate(${i*30})"/>`).join('')}<circle r="12" fill="#6b4423"/><circle r="12" fill="url(#dots)" opacity=".4"/></g>`,
monstera:pot('#e6e1d3')+`<path d="M60 102V60M60 80L40 64M60 76l22-20" stroke="#2f7a45" stroke-width="3"/>${[[38,52,-20,22],[82,44,18,24],[60,40,0,26]].map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 ${s}C-${s} ${s*.6}-${s} -${s*.7} 0 -${s}C${s} -${s*.7} ${s} ${s*.6} 0 ${s}z" fill="#2f8a4e"/><path d="M0 ${s}V-${s*.8}" stroke="#1f6b39" stroke-width="2"/><ellipse cx="-${s*.45}" cy="-2" rx="3" ry="6" fill="var(--hole)"/><ellipse cx="${s*.45}" cy="4" rx="3" ry="6" fill="var(--hole)"/><path d="M-${s*.95} 0h7M${s*.95} -6h-7" stroke="var(--hole)" stroke-width="3"/></g>`).join('')}`,
lavender:pot('#8c7bb5')+[44,52,60,68,76].map((x,i)=>{const t=30+(i%2)*10;return `<path d="M60 102Q${x} 70 ${x} ${t+18}" stroke="#6f9a6b" stroke-width="3" fill="none"/>${[0,7,14,21].map(d=>`<ellipse cx="${x}" cy="${t+d}" rx="${4-d/12}" ry="4" fill="${d%14?'#8f6ccf':'#a585e0'}"/>`).join('')}`}).join(''),
rose:pot('#b8413a')+`<path d="M60 100V44" stroke="#3f7f4a" stroke-width="5"/><path d="M60 82c-12-2-20-10-20-20 12 2 20 10 20 20zM60 66c12 0 20-8 22-18-12 0-20 8-22 18z" fill="#4d9a5a"/><path d="M57 60l-4 3M63 74l4 2" stroke="#2f5f36" stroke-width="2"/><circle cx="60" cy="36" r="17" fill="#d6283f"/><path d="M60 24c8 0 12 6 10 12-2 5-8 6-10 2-2 4-9 3-10-2-2-6 2-12 10-12z" fill="#ad1730"/><path d="M60 30c3 0 5 3 4 5" stroke="#7d0e21" stroke-width="2" fill="none"/>`,
moss:`<path d="M14 112h92l-10 22H24z" fill="#a8895f"/><rect x="10" y="104" width="100" height="10" rx="5" fill="#8f7149"/>`+[[24,100,12],[40,94,15],[58,92,16],[76,95,14],[94,100,12],[32,102,10],[66,100,11],[50,100,10],[86,102,9]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${['#4f9a3c','#6bb24b','#3e8a35'][i%3]}"/>`).join('')+`<path d="M44 84v-8M46 76a2 2 0 1 0 0-.1M72 86v-9M74 77a2 2 0 1 0 0-.1" stroke="#c9a24b" stroke-width="2" fill="#e05a5a"/>`,
bamboo:pot('#4a6b7a')+[[46,24],[60,12],[74,30]].map(([x,t])=>`<rect x="${x-4}" y="${t}" width="8" height="${102-t}" rx="3" fill="#7cb342"/>${[0,1,2,3,4].filter(k=>t+16+k*20<100).map(k=>`<rect x="${x-5}" y="${t+16+k*20}" width="10" height="3" rx="1.5" fill="#558b2f"/>`).join('')}`).join('')+`<path d="M64 30c10-6 20-6 26-2-8 6-18 6-26 2zM42 44c-10-6-20-4-26 0 8 6 18 6 26 0zM78 50c8-4 16-2 22 2-8 4-16 4-22-2z" fill="#4f8f2a"/>`,
dandelion:pot('#7a8f5a')+`<path d="M60 100V44" stroke="#5a8f45" stroke-width="4"/><path d="M60 98c-10-6-16-16-14-26 6 6 10 14 14 26zM60 96c10-6 16-14 16-24-8 6-12 14-16 24z" fill="#6aa84f"/><g transform="translate(60 34)">${Array.from({length:20},(_,i)=>`<path d="M0 0L0 -20" stroke="#e8e6df" stroke-width="1.5" transform="rotate(${i*18})"/><circle cy="-20" r="2.5" fill="#fff" transform="rotate(${i*18})"/>`).join('')}<circle r="4" fill="#c9b27a"/></g><g stroke="#e8e6df" stroke-width="1.2" fill="#fff"><path d="M92 18l6-6"/><circle cx="99" cy="11" r="2.5"/><path d="M100 36l7-4"/><circle cx="108" cy="31" r="2.5"/></g>`,
pine:pot('#8a6a4a')+`<rect x="55" y="74" width="10" height="30" fill="#6b4423"/><path d="M60 54L24 94h72z" fill="#245a35"/><path d="M60 34L30 72h60z" fill="#2e6b3f"/><path d="M60 14L36 50h48z" fill="#3a7d4a"/>`,
lotus:`<ellipse cx="60" cy="120" rx="52" ry="15" fill="#4f8fb0"/><ellipse cx="60" cy="118" rx="44" ry="10" fill="#6aa6c4"/><ellipse cx="30" cy="116" rx="20" ry="7" fill="#3f8f55"/><path d="M30 116L44 113" stroke="#2f6e3b" stroke-width="2"/><ellipse cx="90" cy="119" rx="16" ry="5" fill="#4f9a5c"/>`+[-64,-32,0,32,64].map(a=>`<path d="M60 104C48 90 48 70 60 56C72 70 72 90 60 104z" fill="${a?'#f49ac1':'#f7b6d2'}" transform="rotate(${a} 60 104)"/>`).join('')+[-20,20].map(a=>`<path d="M60 104C52 94 52 80 60 70C68 80 68 94 60 104z" fill="#fbcfe2" transform="rotate(${a} 60 104)"/>`).join('')+`<circle cx="60" cy="92" r="6" fill="#f2c94c"/>`,
cherry:pot('#d9c6a5')+`<path d="M60 102V66M60 80L42 58M60 72l20-18M60 66V44" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>`+[[40,52,14],[60,36,16],[82,48,14],[50,40,11],[72,34,11],[30,62,9],[90,62,9]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${i%2?'#f7b8c8':'#f59ab2'}"/>`).join('')+[[48,46],[66,30],[80,44],[38,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#d6456b"/>`).join(''),
ivy:`<path d="M34 104C24 118 30 128 20 138M86 104c10 12 4 24 14 34M50 102C44 82 54 62 44 38M70 102c6-22-2-40 12-60" stroke="#3f7f4a" stroke-width="2.5" fill="none"/>`+pot('#5c7a8a')+[[44,40,0],[50,60,30],[46,80,-20],[82,44,10],[76,64,-30],[74,84,20],[24,124,40],[30,112,-40],[96,126,-40],[92,112,30]].map(([x,y,r])=>`<path d="M0 8C-10 0-10-8-5-9c3 0 5 2 5 4 0-2 2-4 5-4 5 1 5 9-5 17z" fill="${r>0?'#3f9a55':'#2f8a48'}" transform="translate(${x} ${y}) rotate(${r})"/>`).join(''),
mimosa:pot('#c98b6b')+[[40,-28],[60,0],[80,28]].map(([x,r])=>`<g transform="translate(60 102) rotate(${r})"><path d="M0 0V-62" stroke="#5a8f45" stroke-width="2.5"/>${[0,1,2,3,4,5].map(k=>`<ellipse cx="-6" cy="${-26-k*6}" rx="5" ry="2.2" fill="#6aa84f" transform="rotate(-20 -6 ${-26-k*6})"/><ellipse cx="6" cy="${-26-k*6}" rx="5" ry="2.2" fill="#6aa84f" transform="rotate(20 6 ${-26-k*6})"/>`).join('')}</g>`).join('')+`<g transform="translate(60 34)">${Array.from({length:16},(_,i)=>`<path d="M0 0L0 -11" stroke="#f06fa6" stroke-width="2" transform="rotate(${i*22.5})"/>`).join('')}<circle r="5" fill="#f7a8c8"/></g>`,
flytrap:pot('#6d8a5a')+[[38,-30,78],[60,0,62],[82,28,74]].map(([x,r,h])=>`<g transform="translate(60 102) rotate(${r})"><path d="M0 0V-${h-30}" stroke="#7cb342" stroke-width="4"/><g transform="translate(0 -${h-30})"><path d="M0 0Q-18-6-16-26Q-4-20 0 0z" fill="#7cb342"/><path d="M0 0Q18-6 16-26Q4-20 0 0z" fill="#8bc34a"/><path d="M-1-2Q-12-8-12-22M1-2Q12-8 12-22" stroke="#d6283f" stroke-width="5" fill="none"/>${[-24,-18,-12].map(y=>`<path d="M-15 ${y}l-5-2M15 ${y}l5-2" stroke="#9ccc65" stroke-width="1.5"/>`).join('')}</g></g>`).join(''),
hydrangea:pot('#e6e1d3')+`<path d="M60 102V64" stroke="#3f7f4a" stroke-width="4"/><path d="M60 92c-16 0-24-8-26-16 14 0 24 6 26 16zM60 88c16 0 24-8 26-16-14 0-24 6-26 16z" fill="#4d9a5a"/>`+[[60,30],[46,38],[74,38],[38,52],[52,50],[68,50],[82,52],[46,64],[60,62],[74,64],[60,44],[54,28],[66,28]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="9" fill="${['#7c9cf0','#9b85e6','#6fb2e8','#b08fe8'][i%4]}"/><circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".7"/>`).join(''),
clover:pot('#c9a66b')+[[40,58,3,-14],[60,40,4,0],[82,62,3,16]].map(([x,y,n,r])=>`<path d="M60 102Q${(60+x)/2} 80 ${x} ${y}" stroke="#4a8f3c" stroke-width="2.5" fill="none"/><g transform="translate(${x} ${y}) rotate(${r})">${Array.from({length:n},(_,i)=>`<path d="M0 0C-11-6-11-17-4-17C-1-17 0-14 0-13C0-14 1-17 4-17C11-17 11-6 0 0z" fill="${n>3?'#5cbf4f':'#4caf50'}" transform="rotate(${i*360/n})"/>`).join('')}<path d="M0-6v12M-6 0h12" stroke="#d7f0c9" stroke-width="1" opacity="${n>3?.8:0}"/></g>`).join('')
};
const svg=(k)=>`<svg viewBox="0 0 120 140" role="img" aria-label="${P[k].name}" style="--hole:var(--forest)"><defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#000"/></pattern></defs>${ART[k]}</svg>`;

const P={
cactus:{name:'선인장',title:'사막의 선인장형',line:'겉은 단단하고 무뚝뚝해 보여도, 속엔 누구보다 깊은 마음을 저장해 둔 사람',
pairs:[['물 없이도 몇 달을 버텨요','남에게 기대기보다 스스로 해결하는 독립형. 혼자 있는 시간에 오히려 충전돼요.'],['가시로 자신을 지켜요','처음엔 거리를 두지만, 그건 차가워서가 아니라 마음을 쉽게 내주지 않기 때문이에요.'],['몸속에 물을 가득 저장해요','표현은 적어도 감정과 생각을 깊이 담아 두는 타입. 한번 믿은 사람에겐 오래 한결같아요.'],['드물게, 그러나 화려하게 꽃을 피워요','평소엔 조용하다가 결정적인 순간에 놀라운 집중력과 결과를 보여 줘요.']],
good:['위기에서 흔들리지 않는 침착함','혼자서도 끝까지 해내는 자립심','가볍지 않고 오래가는 의리'],
watch:['도움이 필요할 때도 혼자 끌어안기 쉬워요','가시(말투)가 의도보다 날카롭게 전해질 수 있어요'],
tip:'선인장도 물은 필요해요. 한 달에 한 번이라도 믿는 사람에게 속마음을 털어놓아 보세요.',mate:'lavender',hard:'moss'},
sunflower:{name:'해바라기',title:'한여름의 해바라기형',line:'어디서든 빛을 찾아내고, 주변까지 환하게 만드는 사람',
pairs:[['어린 해바라기는 해를 따라 고개를 돌려요','늘 밝은 쪽, 가능성이 있는 쪽을 먼저 보는 긍정형이에요.'],['사람 키보다 높게 쭉쭉 자라요','목표가 생기면 거침없이 뻗어 나가는 추진력의 소유자.'],['꽃 하나에 씨앗이 수백 개 맺혀요','받은 것을 나누는 걸 좋아해요. 주변 사람을 키우는 리더 기질이 있어요.'],['멀리서도 한눈에 보여요','존재감이 커서 자연스럽게 모임의 중심이 돼요.']],
good:['분위기를 살리는 에너지','망설임 없는 실행력','사람을 끌어모으는 따뜻함'],
watch:['늘 밝아야 한다는 부담에 지칠 수 있어요','흐린 날(남의 우울)을 빨리 해결하려다 서운함을 줄 수 있어요'],
tip:'해가 지는 시간도 필요해요. 밝지 않은 날의 나도 괜찮다고 허락해 주세요.',mate:'dandelion',hard:'moss'},
monstera:{name:'몬스테라',title:'정글의 몬스테라형',line:'틈을 열어 두는 여유로, 자기만의 속도로 크게 자라는 사람',
pairs:[['잎에 구멍이 뚫려 있어요','빈틈을 만들어 바람과 빛을 통하게 하듯, 사람과 상황에 여유를 두는 타입이에요.'],['공중뿌리로 타고 오르며 자라요','정해진 길보다 스스로 길을 찾아 뻗어 가는 자유로운 성장형.'],['자랄수록 잎이 더 크게 갈라져요','경험이 쌓일수록 개성이 또렷해져요. 나이 들수록 멋있어지는 사람.'],['넓은 공간을 쓰며 잎을 펼쳐요','내 공간과 시간이 충분할 때 가장 빛나요.']],
good:['누구와도 편하게 어울리는 넉넉함','틀에 갇히지 않는 감각','스트레스를 흘려보내는 회복력'],
watch:['여유가 미루기로 바뀔 때가 있어요','자유를 침범당하면 조용히 멀어지는 편이에요'],
tip:'몬스테라도 지지대가 있으면 더 높이 자라요. 느슨한 루틴 하나만 만들어 보세요.',mate:'moss',hard:'cactus'},
lavender:{name:'라벤더',title:'고요한 라벤더형',line:'곁에 있는 것만으로 사람들의 마음을 가라앉혀 주는 사람',
pairs:[['은은한 향기로 긴장을 풀어 줘요','말없이도 편안함을 주는 힐러. 사람들이 고민을 털어놓기 쉬운 상대예요.'],['과습을 싫어하고 건조한 곳을 좋아해요','과한 관심이나 감정 소모가 이어지면 금방 지쳐요. 적당한 거리가 필요해요.'],['햇볕이 충분해야 꽃이 진해져요','혼자만의 충전 시간이 확보될 때 다정함도 깊어져요.'],['꽃을 말려도 향이 오래가요','한 번 준 배려가 오래 기억되는 사람이에요.']],
good:['섬세한 공감 능력','갈등을 부드럽게 푸는 중재력','차분한 판단'],
watch:['남을 챙기느라 내 감정은 뒤로 미뤄요','싫은 걸 싫다고 말하는 데 오래 걸려요'],
tip:'물을 덜 주는 것도 돌봄이에요. 거절 한 번이 관계를 망치지 않는다는 걸 기억하세요.',mate:'rose',hard:'monstera'},
rose:{name:'장미',title:'정원의 장미형',line:'자신만의 색이 분명하고, 사랑하는 것엔 온 마음을 쏟는 사람',
pairs:[['크고 선명한 꽃을 피워요','감정과 취향을 숨기지 않는 표현형. 좋은 건 좋다고 확실히 말해요.'],['줄기에 가시가 있어요','지킬 선이 분명해요. 무례함엔 단호하게 대응할 줄 알아요.'],['가지치기와 손질을 정성껏 받아야 해요','스스로에게도 기준이 높은 완벽주의 기질이 있어요.'],['품종마다 색과 향이 달라요','남과 같은 것보다 나다운 것을 고르는 사람이에요.']],
good:['사람을 사로잡는 매력과 열정','분명한 자기 기준','사랑하는 것에 대한 헌신'],
watch:['기대만큼 돌아오지 않으면 크게 서운해져요','완벽하지 않은 결과에 스스로를 몰아세울 수 있어요'],
tip:'시든 꽃잎을 떼어야 새 꽃이 피어요. 지난 실수는 가볍게 정리하고 다음 봉오리에 집중하세요.',mate:'sunflower',hard:'dandelion'},
moss:{name:'이끼',title:'숲속의 이끼형',line:'눈에 띄진 않아도, 모두가 기대어 사는 바닥을 만들어 주는 사람',
pairs:[['서로 촘촘히 붙어 군락을 이뤄요','혼자보다 함께일 때 힘이 나는 관계형. 내 사람들을 소중히 여겨요.'],['스펀지처럼 물을 머금고 있어요','주변의 분위기와 감정을 잘 흡수하는 섬세한 감수성을 가졌어요.'],['다른 식물이 싹틀 자리를 만들어 줘요','앞에 나서기보다 뒤에서 받쳐 주는 서포터. 팀에 꼭 필요한 사람이에요.'],['아주 천천히, 그러나 오래 자라요','관계든 일이든 조급하지 않고 꾸준히 쌓아 가요.']],
good:['한결같은 성실함','작은 변화도 알아채는 세심함','팀을 묶어 주는 접착력'],
watch:['남의 감정까지 머금어 무거워지기 쉬워요','내 공로를 잘 드러내지 않아 손해 볼 때가 있어요'],
tip:'이끼도 가끔은 햇살을 봐야 해요. 내가 한 일을 한 번쯤은 소리 내어 말해 보세요.',mate:'bamboo',hard:'sunflower'},
bamboo:{name:'대나무',title:'바람 속의 대나무형',line:'흔들려도 부러지지 않고, 마디마디 단단하게 쌓아 가는 사람',
pairs:[['줄기에 마디가 있어요','단계를 하나씩 매듭짓는 계획형. 원칙과 기준이 뚜렷해요.'],['강한 바람에 휘어도 부러지지 않아요','고집이 아닌 유연한 강함. 상황에 맞춰 조율하되 중심은 잃지 않아요.'],['땅속에서 몇 년을 준비하다 한 번에 쑥 자라요','보이지 않는 곳에서 꾸준히 준비해 두는 노력파예요.'],['속이 비어 있어 가볍고 곧아요','욕심을 비우고 해야 할 일에 곧게 집중해요.']],
good:['믿고 맡길 수 있는 책임감','흔들리지 않는 꾸준함','차분한 문제 해결력'],
watch:['계획에서 벗어나면 스트레스를 크게 받아요','속마음을 표현하지 않아 딱딱해 보일 수 있어요'],
tip:'대나무 숲에도 바람이 지나가야 소리가 나요. 가끔은 계획 없는 하루를 일부러 만들어 보세요.',mate:'moss',hard:'dandelion'},
dandelion:{name:'민들레',title:'바람 타는 민들레형',line:'어디에 떨어져도 뿌리를 내리고, 다시 일어나 꽃을 피우는 사람',
pairs:[['씨앗이 바람을 타고 멀리 날아가요','새로운 곳, 새로운 사람에 대한 호기심이 가득한 모험가예요.'],['보도블록 틈에서도 자라요','어떤 환경이든 금방 적응하는 생활력의 소유자.'],['밟혀도 다시 고개를 들어요','실패해도 툭툭 털고 일어나는 회복탄력성이 최고예요.'],['깊은 뿌리를 곧게 내려요','가벼워 보여도 내가 정한 것에는 의외로 끈질겨요.']],
good:['낯선 상황에서도 빛나는 적응력','넘어져도 다시 시작하는 용기','사람을 편하게 하는 소탈함'],
watch:['관심사가 자주 바뀌어 마무리가 아쉬울 때가 있어요','얽매이는 관계를 답답해해요'],
tip:'날아가기 전 꽃을 피우는 시간도 소중해요. 시작한 일 하나는 끝까지 피워 보세요.',mate:'sunflower',hard:'rose'},
pine:{name:'소나무',title:'바위산의 소나무형',line:'계절이 바뀌어도 늘 같은 자리에서 푸르게 버텨 주는 사람',
pairs:[['겨울에도 잎이 푸르러요','기분이나 상황에 따라 흔들리지 않는 한결같음이 가장 큰 무기예요.'],['바위 틈 척박한 땅에서도 자라요','조건이 나빠도 불평하기보다 해낼 방법을 찾는 사람이에요.'],['수십, 수백 년을 천천히 자라요','빠른 성과보다 오래가는 것을 믿고, 긴 호흡으로 일해요.'],['넓은 그늘을 만들어 줘요','말수는 적어도 곁에 있으면 든든한 버팀목이 돼요.']],
good:['누구에게나 믿음을 주는 꾸준함','어려운 상황에서의 인내심','책임지는 어른스러움'],
watch:['변화를 받아들이는 데 시간이 걸려요','힘든 티를 안 내서 주변이 늦게 알아채요'],
tip:'소나무도 새순을 틔워요. 올해는 익숙하지 않은 것 하나에 가볍게 도전해 보세요.',mate:'bamboo',hard:'cherry'},
lotus:{name:'연꽃',title:'진흙 속의 연꽃형',line:'어떤 환경에서도 자기다움을 잃지 않고 맑게 피어나는 사람',
pairs:[['진흙 속에서 깨끗한 꽃을 피워요','주변이 혼란스러워도 휩쓸리지 않고 품위를 지켜요.'],['잎이 물방울을 또르르 튕겨 내요','남의 말이나 부정적인 감정이 쉽게 스며들지 않는 단단한 마음을 가졌어요.'],['아침에 피고 저녁에 오므려요','에너지를 쓸 때와 쉴 때를 아는 균형형이에요.'],['물 위에 고요히 떠 있어요','조용하지만 깊은 생각과 철학이 있는 사람이에요.']],
good:['흔들리지 않는 평정심','남을 판단하지 않는 너그러움','깊이 있는 통찰'],
watch:['감정을 너무 튕겨 내 무심해 보일 수 있어요','속마음을 알기 어렵다는 말을 듣기도 해요'],
tip:'가끔은 물방울을 받아들여도 괜찮아요. 내 감정을 한 문장으로 표현하는 연습을 해 보세요.',mate:'lavender',hard:'sunflower'},
cherry:{name:'벚나무',title:'봄날의 벚나무형',line:'가장 아름다운 순간을 알아보고, 그 순간에 온 마음을 쏟는 사람',
pairs:[['잎보다 꽃이 먼저 피어요','생각보다 감정과 설렘이 먼저 움직이는 감성파예요.'],['한꺼번에 화르르 피었다 흩날려요','몰입할 때는 누구보다 뜨겁게, 짧고 굵게 집중해요.'],['피는 시기를 정확히 알아요','분위기와 타이밍을 읽는 감각이 탁월해요.'],['사람들이 꽃을 보러 모여들어요','함께 있으면 특별한 추억이 생기는 사람이에요.']],
good:['일상을 축제로 만드는 감성','순간 몰입력','사람을 설레게 하는 매력'],
watch:['열정이 빨리 식는다는 오해를 받기도 해요','지나간 순간에 아쉬움이 오래 남아요'],
tip:'꽃이 진 뒤 푸른 잎의 계절도 벚나무의 일부예요. 화려하지 않은 날들도 즐겨 보세요.',mate:'clover',hard:'pine'},
ivy:{name:'담쟁이',title:'돌담 위의 담쟁이형',line:'한 뼘씩 손을 뻗어, 결국 벽 하나를 다 덮어 버리는 사람',
pairs:[['작은 흡착근으로 벽을 붙잡고 올라요','작은 연결고리를 놓치지 않고 사람과 기회를 이어 가는 네트워커예요.'],['가로로도 세로로도 넓게 퍼져요','한 우물보다 여러 분야로 뻗어 나가는 확장형이에요.'],['막힌 벽도 길로 만들어요','장애물을 만나면 돌아가거나 타고 넘는 방법을 찾아내요.'],['가을이면 붉게 물들어요','시기마다 다른 매력을 보여 주는 변신의 귀재예요.']],
good:['넓은 인맥과 친화력','포기하지 않는 끈기','어디서든 길을 찾는 융통성'],
watch:['너무 많은 곳에 손을 뻗어 지칠 수 있어요','관계에 기대는 만큼 혼자일 때 불안해져요'],
tip:'담쟁이도 뿌리가 튼튼해야 높이 올라요. 넓히기 전에 나만의 중심 하나를 먼저 다져 보세요.',mate:'monstera',hard:'flytrap'},
mimosa:{name:'미모사',title:'수줍은 미모사형',line:'남들이 못 느끼는 작은 떨림까지 알아채는 섬세한 사람',
pairs:[['살짝만 건드려도 잎을 접어요','작은 말과 분위기 변화에도 민감하게 반응하는 섬세한 감수성을 가졌어요.'],['잠시 뒤 다시 잎을 펼쳐요','상처받아도 시간이 지나면 다시 마음을 여는 회복력이 있어요.'],['밤이 되면 스스로 잎을 닫아요','자신을 지키는 법을 알고, 혼자 회복하는 시간이 꼭 필요해요.'],['솜털 같은 분홍 꽃을 피워요','부드럽고 다정한 표현으로 사람을 감동시켜요.']],
good:['남다른 직관과 공감력','예술적인 감각','진심이 담긴 배려'],
watch:['사소한 말에 오래 마음이 쓰여요','갈등이 생기면 먼저 움츠러들어요'],
tip:'잎을 접는 건 약해서가 아니라 지키는 거예요. 예민함을 나의 재능으로 불러 주세요.',mate:'lavender',hard:'rose'},
flytrap:{name:'파리지옥',title:'전략가 파리지옥형',line:'조용히 기다리다 확실한 순간에만 움직이는 전략가',
pairs:[['감각모가 두 번 닿아야 잎을 닫아요','섣불리 움직이지 않고, 확신이 들 때만 결정하는 신중한 판단력의 소유자.'],['척박한 땅에서 스스로 영양을 구해요','부족한 환경에서도 자기만의 방식으로 필요한 것을 얻어 내요.'],['함정을 열어 두고 기다려요','미리 준비하고 계획해 기회를 내 쪽으로 끌어와요.'],['아무 데서나 자라지 않아요','내 기준에 맞는 환경과 사람을 까다롭게 골라요.']],
good:['날카로운 분석력','효율적인 문제 해결','결정적 순간의 실행력'],
watch:['계산적이라는 오해를 받을 수 있어요','쉽게 마음을 열지 않아 거리감이 생겨요'],
tip:'가끔은 계산 없이 잎을 열어 보세요. 의외의 사람에게서 좋은 영양분을 얻을지도 몰라요.',mate:'cactus',hard:'ivy'},
hydrangea:{name:'수국',title:'빛깔 바뀌는 수국형',line:'함께하는 사람과 환경에 따라 다채로운 색을 보여 주는 사람',
pairs:[['흙의 성질에 따라 꽃 색이 바뀌어요','상대에 맞춰 대화와 태도를 자연스럽게 바꾸는 공감형이에요.'],['작은 꽃들이 모여 큰 송이를 이뤄요','다양한 사람을 하나로 엮어 내는 조율자 역할을 잘해요.'],['물을 아주 좋아해요','관심과 애정을 받을 때 눈에 띄게 생기가 돌아요.'],['장마철에 가장 예쁘게 피어요','남들이 힘들어하는 시기에 오히려 빛을 발해요.']],
good:['누구와도 맞춰 가는 유연함','풍부한 감정 표현','분위기를 아우르는 포용력'],
watch:['상대에 맞추다 진짜 내 색을 잃기 쉬워요','관심이 부족하면 금방 시들해져요'],
tip:'어떤 흙에서든 수국은 수국이에요. 오늘 내가 진짜 원하는 색이 뭔지 스스로 물어보세요.',mate:'moss',hard:'cactus'},
clover:{name:'클로버',title:'행운의 클로버형',line:'평범한 일상 속에서 행복을 발견하고, 주변까지 넉넉하게 만드는 사람',
pairs:[['세 잎 클로버의 꽃말은 행복이에요','거창한 것보다 소소한 즐거움에서 만족을 찾는 사람이에요.'],['가끔 네 잎이 나타나 행운이 돼요','평범해 보여도 결정적인 순간 사람들에게 행운 같은 존재가 돼요.'],['뿌리가 땅을 기름지게 해요','내가 머무는 곳의 사람들을 자연스럽게 풍요롭게 만들어요.'],['잔디처럼 낮고 넓게 퍼져요','욕심내지 않고 편안하게 어울리는 친근한 성격이에요.']],
good:['언제나 웃게 만드는 긍정 에너지','소박하지만 따뜻한 배려','어디서든 편안한 친화력'],
watch:['큰 목표 앞에서 쉽게 만족하고 멈출 때가 있어요','남의 부탁을 거절하지 못해요'],
tip:'네 잎은 찾아 나설 때 보여요. 작은 행복에 머물지 말고 한 뼘 더 큰 꿈도 그려 보세요.',mate:'sunflower',hard:'flytrap'}
};
const ul=(s,a,b)=>((s.charCodeAt(s.length-1)-0xAC00)%28?a:b);
const KEYS=Object.keys(P);
const Q=[
['주말 아침, 눈을 뜨자마자 드는 생각은?',[['일단 밖으로 나가야지! 뭐 하고 놀까',['dandelion','cherry']],['이불 속에서 조금만 더 뒹굴래',['monstera','lotus']],['평소 루틴대로 하루를 시작한다',['bamboo','pine']],['단톡방부터 확인한다',['moss','ivy']]]],
['처음 가는 모임에 도착했을 때 나는?',[['먼저 인사하고 말을 건다',['sunflower','rose']],['분위기를 조심스럽게 살핀다',['mimosa','flytrap']],['혼자 있어도 딱히 불편하지 않다',['cactus','lotus']],['어느새 옆 사람이랑 친해져 있다',['ivy','clover']]]],
['친구가 고민을 털어놓을 때 나는?',[['끝까지 조용히 들어 준다',['lavender','hydrangea']],['현실적인 해결책을 같이 찾는다',['bamboo','flytrap']],['기분 전환하러 밖으로 데리고 나간다',['sunflower','dandelion']],['내 일처럼 같이 속상해한다',['rose','mimosa']]]],
['스트레스가 쌓였을 때 푸는 방법은?',[['혼자만의 시간을 가진다',['cactus','lavender']],['땀 흘리며 몸을 움직인다',['sunflower','pine']],['훌쩍 어딘가로 떠난다',['dandelion','monstera']],['좋아하는 사람과 수다를 떤다',['moss','clover']]]],
['내 방에 가까운 모습은?',[['필요한 것만 있는 깔끔한 미니멀',['cactus','flytrap']],['조명과 향초로 포근한 분위기',['lavender','mimosa']],['물건이 많지만 나름의 질서가 있는 자유로움',['monstera','ivy']],['취향이 확실하게 드러나는 꾸민 방',['rose','cherry']]]],
['큰 과제가 주어졌을 때 나는?',[['일정표부터 짜고 차근차근',['bamboo','pine']],['마감 직전 폭발적인 집중력으로',['cactus','cherry']],['흐름에 맡기다 보면 어떻게든 된다',['monstera','lotus']],['사람들과 나눠서 같이 한다',['moss','hydrangea']]]],
['누군가 나를 칭찬하면?',[['쑥스럽지만 속으로 엄청 좋아한다',['mimosa','moss']],['고마워! 하고 활짝 웃는다',['sunflower','clover']],['더 잘해야겠다는 생각이 든다',['rose','bamboo']],['담담하게 고맙다고 넘긴다',['lotus','pine']]]],
['친한 사람과 의견이 부딪히면?',[['그 자리에서 솔직하게 말한다',['rose','sunflower']],['시간을 두고 생각을 정리한 뒤 이야기한다',['flytrap','lotus']],['웬만하면 내가 맞춰 준다',['hydrangea','clover']],['잠시 거리를 둔다',['cactus','mimosa']]]],
['나의 여행 스타일은?',[['비행기표만 끊고 나머지는 즉흥으로',['dandelion','cherry']],['맛집부터 동선까지 꼼꼼하게 계획',['bamboo','flytrap']],['한 곳에서 오래 머물며 푹 쉬기',['lavender','lotus']],['같이 가는 사람들 취향에 맞추기',['hydrangea','ivy']]]],
['가장 듣고 싶은 말은?',[['너는 참 든든해',['pine','bamboo']],['너랑 있으면 마음이 편해',['lavender','moss']],['너 오늘 정말 빛나 보여',['cherry','rose']],['너는 참 자유로워 보여',['dandelion','monstera']]]],
['내가 꿈꾸는 삶에 더 가까운 것은?',[['한 분야를 깊게 파고드는 삶',['cactus','flytrap']],['많은 사람에게 좋은 영향을 주는 삶',['sunflower','ivy']],['여기저기 다양한 경험을 하는 삶',['dandelion','hydrangea']],['소중한 사람들과 평온하게 사는 삶',['clover','mimosa']]]],
['내가 식물이라면 자라고 싶은 자리는?',[['꽃잎이 흩날리는 봄 언덕',['cherry','clover']],['햇살 드는 오래된 돌담과 바위산',['ivy','pine']],['촉촉하고 그늘진 숲속',['moss','monstera']],['잘 가꿔진 정원 한가운데',['lavender','hydrangea']]]]
];

const $=id=>document.getElementById(id);
let st={view:'intro',i:0,ans:[]};
const show=v=>{st.view=v;document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===v));scrollTo(0,0)};

$('garden').innerHTML=KEYS.map(svg).join('');
$('all').innerHTML=KEYS.map(k=>`<button data-k="${k}">${svg(k)}${P[k].name}</button>`).join('');

function renderQ(){
  const [q,opts]=Q[st.i];
  $('count').textContent=`${st.i+1} / ${Q.length}`;
  $('prog').style.width=`${(st.i)/Q.length*100}%`;
  $('qtext').textContent=q;
  $('opts').innerHTML=opts.map((o,n)=>`<button class="opt${st.ans[st.i]===n?' sel':''}" data-n="${n}">${o[0]}</button>`).join('');
  $('back').style.visibility=st.i?'visible':'hidden';
}
function scores(){
  const s=Object.fromEntries(KEYS.map(k=>[k,0]));
  st.ans.forEach((n,i)=>Q[i][1][n][1].forEach(k=>s[k]+=1+i/1000));
  return KEYS.map(k=>[k,s[k]]).sort((a,b)=>b[1]-a[1]);
}
function renderR(k,rank){
  const p=P[k];
  $('rpic').innerHTML=svg(k);
  $('rtag').textContent=rank?'당신과 가장 닮은 식물은':'식물 유형 둘러보기';
  $('rname').textContent=p.title;
  $('rline').textContent=p.line;
  $('rpairs').innerHTML=p.pairs.map(([a,b])=>`<div class="pair"><div class="p"><b>${p.name}${ul(p.name,'은','는')}</b>${a}</div><div><b>그래서 당신은</b>${b}</div></div>`).join('');
  $('rgood').innerHTML=p.good.map((x,i)=>`<li><span>${['✨','🌟','💚'][i]}</span>${x}</li>`).join('');
  $('rwatch').innerHTML=p.watch.map((x,i)=>`<li><span>${['⚠️','🌧️'][i]}</span>${x}</li>`).join('');
  $('rtip').innerHTML=`<b>🌱 ${p.name}${ul(p.name,'을','를')} 위한 성장 팁</b>${p.tip}`;
  $('rmates').innerHTML=[[p.mate,'잘 어울리는 식물','서로의 부족한 부분을 채워 주는 사이'],[p.hard,'조금 노력이 필요한 식물','좋아하는 환경이 달라 맞춰 가는 연습이 필요해요']].map(([m,l,d])=>`<div class="box mate">${svg(m)}<div><small>${l}</small><strong>${P[m].title}</strong><small>${d}</small></div></div>`).join('');
  const r=rank||[];
  $('rrank').parentElement.style.display=rank?'':'none';
  const tot=r.reduce((a,b)=>a+b[1],0)||1;
  $('rrank').innerHTML=r.slice(0,4).map(([kk,v])=>`<div class="row"><span>${P[kk].name}</span><span class="t"><i style="width:${Math.round(v/tot*100)}%"></i></span><span>${Math.round(v/tot*100)}%</span></div>`).join('');
  document.querySelectorAll('#all button').forEach(b=>b.classList.toggle('me',b.dataset.k===k));
  st.cur=k;
  $('cpic').innerHTML=svg(k);$('cname').textContent=p.title;$('cline').textContent=p.line;
  $('cgood').innerHTML=p.good.map((x,i)=>`<li>${['✨','🌟','💚'][i]} ${x}</li>`).join('')+`<li>🌿 잘 맞는 식물: ${P[p.mate].name}</li>`;
  const u=encodeURIComponent(`${base()}#${k}`),t=encodeURIComponent(`나는 ${p.title}! 너는 어떤 식물이야? 🌱`);
  $('tw').href=`https://twitter.com/intent/tweet?text=${t}&url=${u}`;
  $('fb').href=`https://www.facebook.com/sharer/sharer.php?u=${u}`;
}
function finish(){const r=scores();st.rank=r;renderR(r[0][0],r);show('result')}

$('start').onclick=()=>{st.i=0;st.ans=[];renderQ();show('quiz')};
$('opts').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;st.ans[st.i]=+b.dataset.n;
  b.classList.add('sel');setTimeout(()=>{if(st.i<Q.length-1){st.i++;renderQ()}else finish()},180)};
$('back').onclick=()=>{if(st.i>0){st.i--;renderQ()}};
$('again').onclick=()=>{st={view:'intro',i:0,ans:[]};$('again').textContent='다시 해보기';msg('');show('intro')};
$('all').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
  renderR(k,st.rank&&st.rank[0][0]===k?st.rank:null);scrollTo(0,0)};
const base=()=>location.href.split('#')[0];
const shareUrl=()=>`${base()}#${st.cur}`;
const shareText=()=>{const p=P[st.cur];return `나는 ${p.title}! ${p.line}. 너는 어떤 식물이야? 🌱`};
const msg=t=>$('copied').textContent=t;
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(_){return false}}

$('copy').onclick=async()=>msg(await copyText(`${shareText()}\n${shareUrl()}`)?'링크를 복사했어요. 친구에게 붙여넣어 보세요!':'복사가 막혀 있어요. 주소창의 링크를 직접 복사해 주세요.');
$('share').onclick=async()=>{
  const d={title:'나는 어떤 식물일까?',text:shareText(),url:shareUrl()};
  if(navigator.share){try{await navigator.share(d);return}catch(e){if(e.name==='AbortError')return}}
  msg(await copyText(`${d.text}\n${d.url}`)?'공유 링크를 복사했어요. 카톡이나 DM에 붙여넣어 보세요!':'공유가 막혀 있어요. 링크 복사 버튼을 이용해 주세요.');
};
$('save').onclick=async()=>{
  if(!window.html2canvas){msg('이미지 도구를 불러오지 못했어요. 잠시 후 다시 눌러 주세요.');return}
  msg('이미지를 만드는 중이에요…');
  try{
    const c=await html2canvas($('card'),{scale:2,backgroundColor:'#173b2a'});
    const name=`plant-test-${st.cur}.png`;
    const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    const file=new File([blob],name,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)){
      try{await navigator.share({files:[file],title:'나는 어떤 식물일까?'});msg('');return}catch(e){if(e.name==='AbortError'){msg('');return}}
    }
    const url=c.toDataURL('image/png');
    try{const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(_){}
    $('mimg').src=url;$('modal').classList.add('on');msg('');
  }catch(e){msg('이미지를 만들지 못했어요. 화면 캡처로 저장해 주세요.')}
};
$('mclose').onclick=()=>$('modal').classList.remove('on');
$('modal').onclick=e=>{if(e.target.id==='modal')$('modal').classList.remove('on')};

const boot=d=>{const h=location.hash.slice(1);
  if(P[h]&&!(d&&d.view)){renderR(h,null);$('rtag').textContent='친구가 공유한 결과예요';$('again').textContent='나도 테스트하기';show('result');return}
  if(d&&d.view){st=d;if(st.view==='quiz')renderQ();if(st.view==='result'){st.rank?renderR(st.rank[0][0],st.rank):renderR(st.cur||'cactus',null)}show(st.view)}};
window.claude?.hot?.snapshot(()=>st);
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
})();
