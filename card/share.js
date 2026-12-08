/* 언씬라인 공유 카드 C1·C2 묶음 (60 웹 v7f, 2026-12-08)
   = 40_카드\공유카드\공유카드_시안_v1\c1_data.js(그대로) + C2 표(아래, 새로 뽑음) + render_share.js(바뀐 줄에 "60 웹 v7f" 주석)
   화면에 캔버스로만 그린다. 이미지 저장·내려받기 코드 없음(차8 가). 카드 보기 주소에는 일주 번호만. */
/* C1 내 일주 카드 고정 표(60행). 2026-12-07 생성, 문안은 새로 쓰지 않음.
   nature = 40_카드일주풍경일주풍경카드_v3	itles.json 의 titleA(그림 장면 제목)
   kw     = 40_카드일주풍경일주풍경_뒷면_v1일주론_60.json 의 keywords(라이브 v7a 맛보기 키워드와 같음)
   el     = 글자사전_10간12지.json 의 일간 오행
   이 표에는 생년월일·시각·이름·원국 칸이 없다. 렌더 함수는 간지 하나로 이 표를 찾는다. */
var UNLN_C1_TABLE=[
  {"no":1,"ko":"갑자","hz":"甲子","el":"木","nature":"한겨울 밤, 눈 속의 곧은 전나무","kw":["흡수력","자신감","첫걸음"]},
  {"no":2,"ko":"을축","hz":"乙丑","el":"木","nature":"푸른 새벽, 앙상한 겨울나무","kw":["인내","신념","신중함"]},
  {"no":3,"ko":"병인","hz":"丙寅","el":"火","nature":"이른 봄 새벽, 분홍빛 바다 절벽","kw":["포부","친화력","배움"]},
  {"no":4,"ko":"정묘","hz":"丁卯","el":"火","nature":"벚꽃과 유채 핀 봄 강가","kw":["상상력","감수성","예의"]},
  {"no":5,"ko":"무진","hz":"戊辰","el":"土","nature":"늦봄, 안개를 머금은 큰 산","kw":["배포","의리","카리스마"]},
  {"no":6,"ko":"기사","hz":"己巳","el":"土","nature":"야자나무 선 사막 오아시스","kw":["기획력","눈치","실속"]},
  {"no":7,"ko":"경오","hz":"庚午","el":"金","nature":"흰 소금밭에 홀로 선 나무","kw":["결단","체면","책임감"]},
  {"no":8,"ko":"신미","hz":"辛未","el":"金","nature":"늦여름 오후, 반짝이는 바다","kw":["통찰력","차분함","자존심"]},
  {"no":9,"ko":"임신","hz":"壬申","el":"水","nature":"가을 오후, 갈대 물든 강 하구","kw":["지식","총명함","실속"]},
  {"no":10,"ko":"계유","hz":"癸酉","el":"水","nature":"가을 저녁, 노을을 담은 호수","kw":["집중력","탐구심","기억력"]},
  {"no":11,"ko":"갑술","hz":"甲戌","el":"木","nature":"늦가을 해 질 녘, 노란 큰 나무","kw":["활동력","처세","책임감"]},
  {"no":12,"ko":"을해","hz":"乙亥","el":"木","nature":"초겨울 밤, 강가의 앙상한 나무","kw":["탐구심","분별력","감수성"]},
  {"no":13,"ko":"병자","hz":"丙子","el":"火","nature":"한겨울 밤, 눈벌판 위의 별빛","kw":["원칙","창의력","솔직함"]},
  {"no":14,"ko":"정축","hz":"丁丑","el":"火","nature":"겨울 아침, 눈 남은 포구","kw":["기획력","집중력","침착함"]},
  {"no":15,"ko":"무인","hz":"戊寅","el":"土","nature":"새벽빛 속 붉은 협곡","kw":["용기","명예","책임감"]},
  {"no":16,"ko":"기묘","hz":"己卯","el":"土","nature":"봄 아침, 초록빛 들판","kw":["조율","일머리","적응력"]},
  {"no":17,"ko":"경진","hz":"庚辰","el":"金","nature":"늦봄, 안개에 젖은 바위 봉우리","kw":["강단","재치","의협심"]},
  {"no":18,"ko":"신사","hz":"辛巳","el":"金","nature":"맑은 초여름 하늘과 푸른 잔디","kw":["예의","직관력","책임감"]},
  {"no":19,"ko":"임오","hz":"壬午","el":"水","nature":"한여름 한낮의 푸른 바다","kw":["순발력","감수성","기획력"]},
  {"no":20,"ko":"계미","hz":"癸未","el":"水","nature":"바위 계곡에 쏟아지는 폭포","kw":["책임감","헌신","근면함"]},
  {"no":21,"ko":"갑신","hz":"甲申","el":"木","nature":"초가을 오후, 곧게 선 자작나무","kw":["결단력","독립심","강단"]},
  {"no":22,"ko":"을유","hz":"乙酉","el":"木","nature":"노을 진 바다의 작은 섬","kw":["외유내강","감각","책임감"]},
  {"no":23,"ko":"병술","hz":"丙戌","el":"火","nature":"늦가을, 억새 일렁이는 오름","kw":["열정","순수함","분투"]},
  {"no":24,"ko":"정해","hz":"丁亥","el":"火","nature":"초겨울 밤, 감나무와 산비탈 불빛","kw":["단정함","신의","섬세함"]},
  {"no":25,"ko":"무자","hz":"戊子","el":"土","nature":"한겨울 밤, 눈 덮인 큰 산","kw":["우직함","신중함","안정감"]},
  {"no":26,"ko":"기축","hz":"己丑","el":"土","nature":"늦겨울, 서리 내린 흙밭","kw":["끈기","솜씨","속정"]},
  {"no":27,"ko":"경인","hz":"庚寅","el":"金","nature":"이른 봄, 강가에 늘어진 버드나무","kw":["대범함","활동력","눈치"]},
  {"no":28,"ko":"신묘","hz":"辛卯","el":"金","nature":"봄, 흰 절벽 위 하얀 꽃나무","kw":["섬세함","알뜰함","미감"]},
  {"no":29,"ko":"임진","hz":"壬辰","el":"水","nature":"늦봄, 비에 젖은 넓은 물가","kw":["추진력","자신감","눈치"]},
  {"no":30,"ko":"계사","hz":"癸巳","el":"水","nature":"초여름 오전, 눈 녹은 호숫가","kw":["명석함","협상","당당함"]},
  {"no":31,"ko":"갑오","hz":"甲午","el":"木","nature":"한여름 한낮, 홀로 선 큰 나무","kw":["표현력","언변","창의"]},
  {"no":32,"ko":"을미","hz":"乙未","el":"木","nature":"늦여름 오후, 산자락의 들꽃","kw":["생활력","이해심","집념"]},
  {"no":33,"ko":"병신","hz":"丙申","el":"火","nature":"주황빛 모래언덕과 노란 나무","kw":["사교성","임기응변","부지런함"]},
  {"no":34,"ko":"정유","hz":"丁酉","el":"火","nature":"가을 저녁, 노을 진 강가의 은행나무","kw":["미적 감각","현실감","매력"]},
  {"no":35,"ko":"무술","hz":"戊戌","el":"土","nature":"늦가을, 황토빛 마른 언덕","kw":["뚝심","자존심","주관"]},
  {"no":36,"ko":"기해","hz":"己亥","el":"土","nature":"초겨울, 첫눈 앉은 산기슭","kw":["자상함","눈썰미","직감"]},
  {"no":37,"ko":"경자","hz":"庚子","el":"金","nature":"한겨울 밤, 푸른 빛의 빙하","kw":["논리력","관찰력","말솜씨"]},
  {"no":38,"ko":"신축","hz":"辛丑","el":"金","nature":"늦겨울, 눈 덮인 나무 한 그루","kw":["기획력","끈기","섬세함"]},
  {"no":39,"ko":"임인","hz":"壬寅","el":"水","nature":"이른 봄 새벽, 얼음 풀리는 강","kw":["베풂","친화력","처세"]},
  {"no":40,"ko":"계묘","hz":"癸卯","el":"水","nature":"봄 아침, 물 빠진 갯벌과 꽃나무","kw":["다정함","손재주","낙천성"]},
  {"no":41,"ko":"갑진","hz":"甲辰","el":"木","nature":"늦봄, 운해 위로 솟은 소나무","kw":["추진력","뒤끝 없음","인정"]},
  {"no":42,"ko":"을사","hz":"乙巳","el":"木","nature":"초여름 오전, 큰 나무와 푸른 풀밭","kw":["표현력","다재다능","정성"]},
  {"no":43,"ko":"병오","hz":"丙午","el":"火","nature":"붉은 바위산이 솟은 한낮","kw":["화통함","추진력","자존감"]},
  {"no":44,"ko":"정미","hz":"丁未","el":"火","nature":"검은 모래 해변에 밀려오는 파도","kw":["끈기","현장감","인정"]},
  {"no":45,"ko":"무신","hz":"戊申","el":"土","nature":"초가을 오후, 억새 가득한 들","kw":["재주","실리","중후함"]},
  {"no":46,"ko":"기유","hz":"己酉","el":"土","nature":"가을 저녁, 노을빛 단풍 언덕","kw":["감수성","손재주","배움"]},
  {"no":47,"ko":"경술","hz":"庚戌","el":"金","nature":"늦가을 해 질 녘, 바위 절벽","kw":["리더십","용기","노련함"]},
  {"no":48,"ko":"신해","hz":"辛亥","el":"金","nature":"초겨울 밤, 물에 비친 도시 불빛","kw":["언어 감각","이해력","완벽주의"]},
  {"no":49,"ko":"임자","hz":"壬子","el":"水","nature":"한겨울 밤, 고요한 검푸른 바다","kw":["배포","승부욕","지구력"]},
  {"no":50,"ko":"계축","hz":"癸丑","el":"水","nature":"늦겨울, 눈 덮인 호수와 전나무","kw":["집념","강인함","공정함"]},
  {"no":51,"ko":"갑인","hz":"甲寅","el":"木","nature":"이른 봄 새벽, 새잎 돋는 큰 나무","kw":["독립심","배짱","통솔력"]},
  {"no":52,"ko":"을묘","hz":"乙卯","el":"木","nature":"봄 아침, 강가에 핀 벚꽃","kw":["생명력","자립","성실"]},
  {"no":53,"ko":"병진","hz":"丙辰","el":"火","nature":"늦봄, 비 갠 뒤 물안개 낀 강가","kw":["친화력","베풂","끈기"]},
  {"no":54,"ko":"정사","hz":"丁巳","el":"火","nature":"초여름 오전, 초록 언덕과 푸른 바다","kw":["자존감","호탕함","직감"]},
  {"no":55,"ko":"무오","hz":"戊午","el":"土","nature":"한여름 한낮, 붉은 큰 산","kw":["뱃심","정열","지구력"]},
  {"no":56,"ko":"기미","hz":"己未","el":"土","nature":"초여름, 물 댄 계단식 논","kw":["착실함","인내","모범"]},
  {"no":57,"ko":"경신","hz":"庚申","el":"金","nature":"파도 치는 주상절리 바위 해안","kw":["결단력","뚝심","주관"]},
  {"no":58,"ko":"신유","hz":"辛酉","el":"金","nature":"가을 저녁, 물에 번진 금빛","kw":["정확함","원칙","자립"]},
  {"no":59,"ko":"임술","hz":"壬戌","el":"水","nature":"늦가을 해 질 녘, 큰 강","kw":["자유","카리스마","판단력"]},
  {"no":60,"ko":"계해","hz":"癸亥","el":"水","nature":"초겨울 밤, 눈 내리는 바닷가","kw":["지혜","독립심","변화"]}
];

/* C2 한 줄 카드 고정 표(60행, 번호로 찾음). 2026-12-08 60 웹 v7f 생성, 문장은 새로 쓰지 않음.
   원천 = 10_리포트\무료결과_문장_261207\통과본\근거문장_템플릿_v1.json 의 일주.{간지}.C2 에서 키워드(3개)·통찰만.
   실천_기본, C2_공통의 질문·공유문구 후보(반말)는 넣지 않음. 간지 이름 칸 없음. */
var UNLN_C2_TABLE=[
  {"no":1,"kw":["곧음","고요함","배움"],"ins":"익히는 대로 먼저 해 보는 쪽으로 기울기 쉬운 결"},
  {"no":2,"kw":["적응력","성실","넓은 판"],"ins":"속으로 정한 원칙을 오래 지키는 쪽으로 기울기 쉬운 결"},
  {"no":3,"kw":["드러냄","첫발","깊은 몰두"],"ins":"새로 배운 기운으로 앞으로 나아가는 쪽으로 기울기 쉬운 결"},
  {"no":4,"kw":["온기","싱그러움","깊은 몰두"],"ins":"한발 물러서 그려 보며 몰두하는 쪽으로 기울기 쉬운 결"},
  {"no":5,"kw":["중심","가능성","주관"],"ins":"넓게 끌어안고 앞에서 이끄는 쪽으로 기울기 쉬운 결"},
  {"no":6,"kw":["돌봄","확산","배움"],"ins":"제 길을 속으로 분명히 세워 두는 쪽으로 기울기 쉬운 결"},
  {"no":7,"kw":["결단","열정","약속"],"ins":"원칙 안에서 스스로를 다잡는 쪽으로 기울기 쉬운 결"},
  {"no":8,"kw":["깔끔함","실속","깊은 몰두"],"ins":"신세 지기보다 스스로 풀어 보는 쪽으로 기울기 쉬운 결"},
  {"no":9,"kw":["너른 품","정리","깊은 몰두"],"ins":"새로 알고 익히는 데 호기심이 이는 쪽으로 기울기 쉬운 결"},
  {"no":10,"kw":["스며듦","정교함","깊은 몰두"],"ins":"보고 들은 것을 차분히 오래 담아 두는 쪽으로 기울기 쉬운 결"},
  {"no":11,"kw":["성장","신념","기회 감각"],"ins":"현실을 빨리 읽고 기회를 살피는 쪽으로 기울기 쉬운 결"},
  {"no":12,"kw":["생명력","상상","기록"],"ins":"배우고 받아들이며 천천히 자라는 쪽으로 기울기 쉬운 결"},
  {"no":13,"kw":["밝음","씨앗","질서"],"ins":"밝은 힘을 바른 틀 안에서 쓰는 쪽으로 기울기 쉬운 결"},
  {"no":14,"kw":["집중","인내","만들어 냄"],"ins":"생각을 모아 쓸모 있는 결과로 만드는 쪽으로 기울기 쉬운 결"},
  {"no":15,"kw":["버팀","활동","다잡음"],"ins":"긴장이 걸릴수록 책임감이 살아나는 쪽으로 기울기 쉬운 결"},
  {"no":16,"kw":["포용","친화","다잡음"],"ins":"한발 물러서 사람들의 마음을 맞추는 쪽으로 기울기 쉬운 결"},
  {"no":17,"kw":["강단","변화","직관"],"ins":"남다른 재주를 키워 자기 자리를 세우는 쪽으로 기울기 쉬운 결"},
  {"no":18,"kw":["자존심","영민함","질서"],"ins":"예의와 명분을 지키며 맡은 몫을 다하는 쪽으로 기울기 쉬운 결"},
  {"no":19,"kw":["지혜","활력","꼼꼼함"],"ins":"실속 있는 기회를 감각으로 알아보는 쪽으로 기울기 쉬운 결"},
  {"no":20,"kw":["고요함","뒷심","다잡음"],"ins":"맡은 책임을 무겁게 여기고 해내는 쪽으로 기울기 쉬운 결"},
  {"no":21,"kw":["시작","실행","침착함"],"ins":"압박이 클수록 판단이 빨라지는 쪽으로 기울기 쉬운 결"},
  {"no":22,"kw":["유연함","단정함","침착함"],"ins":"긴장 속에서 오히려 감각이 깨어나는 쪽으로 기울기 쉬운 결"},
  {"no":23,"kw":["열정","마무리","여유"],"ins":"드러내기보다 제 손으로 하나씩 일구는 쪽으로 기울기 쉬운 결"},
  {"no":24,"kw":["섬세함","너그러움","바른 틀"],"ins":"정한 도리 안에서 제 몫을 해내는 쪽으로 기울기 쉬운 결"},
  {"no":25,"kw":["듬직함","깊이","차곡차곡"],"ins":"가진 것을 지키며 안정을 먼저 보는 쪽으로 기울기 쉬운 결"},
  {"no":26,"kw":["실속","기다림","내 방식"],"ins":"말보다 손이 먼저 움직이는 쪽으로 기울기 쉬운 결"},
  {"no":27,"kw":["단련","시작","발품"],"ins":"흐름이 바뀌면 새 방향을 빨리 잡는 쪽으로 기울기 쉬운 결"},
  {"no":28,"kw":["정밀함","친화","발품"],"ins":"고운 모양과 쓸모를 함께 따지는 쪽으로 기울기 쉬운 결"},
  {"no":29,"kw":["흐름","저장","침착함"],"ins":"힘을 안에 쌓아 두었다가 한 번에 쓰는 쪽으로 기울기 쉬운 결"},
  {"no":30,"kw":["헤아림","빠름","차곡차곡"],"ins":"원칙을 세우고 이해를 조율하는 쪽으로 기울기 쉬운 결"},
  {"no":31,"kw":["곧음","열정","말솜씨"],"ins":"떠오른 생각을 바로 표현으로 내보이는 쪽으로 기울기 쉬운 결"},
  {"no":32,"kw":["적응력","실속","넓은 판"],"ins":"부드럽게, 그러나 끝까지 밀고 가는 쪽으로 기울기 쉬운 결"},
  {"no":33,"kw":["드러냄","정리","넓은 판"],"ins":"부지런히 움직이며 상대를 살피는 쪽으로 기울기 쉬운 결"},
  {"no":34,"kw":["온기","정교함","넓은 판"],"ins":"아름다움과 실속을 함께 보는 쪽으로 기울기 쉬운 결"},
  {"no":35,"kw":["중심","지킴","주관"],"ins":"세운 뜻을 끝까지 지켜 내는 쪽으로 기울기 쉬운 결"},
  {"no":36,"kw":["돌봄","받아들임","알뜰함"],"ins":"쓸모를 빨리 알아보고 알뜰히 거두는 쪽으로 기울기 쉬운 결"},
  {"no":37,"kw":["결단","고요함","말솜씨"],"ins":"보고 들은 것을 따져 말로 풀어내는 쪽으로 기울기 쉬운 결"},
  {"no":38,"kw":["깔끔함","성실","깊은 몰두"],"ins":"배운 것을 오래 붙들어 키우는 쪽으로 기울기 쉬운 결"},
  {"no":39,"kw":["너른 품","첫발","꾸준한 손"],"ins":"가진 것을 나누며 주변을 자라게 하는 쪽으로 기울기 쉬운 결"},
  {"no":40,"kw":["스며듦","싱그러움","꾸준한 손"],"ins":"재주와 정을 나누며 주변을 북돋는 쪽으로 기울기 쉬운 결"},
  {"no":41,"kw":["성장","변화","기회 감각"],"ins":"조용히 붙잡은 일의 판을 넓혀 가는 쪽으로 기울기 쉬운 결"},
  {"no":42,"kw":["생명력","영민함","새 방식"],"ins":"손대는 일마다 자기 색을 입히는 쪽으로 기울기 쉬운 결"},
  {"no":43,"kw":["밝음","표현","나란히 겨룸"],"ins":"마음먹은 일을 거침없이 밀고 가는 쪽으로 기울기 쉬운 결"},
  {"no":44,"kw":["집중","뒷심","만들어 냄"],"ins":"한번 붙은 의욕을 오래 이어 가는 쪽으로 기울기 쉬운 결"},
  {"no":45,"kw":["버팀","이동","만들어 냄"],"ins":"손과 머리로 쓸모 있는 것을 만드는 쪽으로 기울기 쉬운 결"},
  {"no":46,"kw":["포용","결실","만들어 냄"],"ins":"감각을 살려 꾸준히 만들어 내는 쪽으로 기울기 쉬운 결"},
  {"no":47,"kw":["강단","신념","직관"],"ins":"겪은 만큼 깊어진 판단으로 앞장서는 쪽으로 기울기 쉬운 결"},
  {"no":48,"kw":["자존심","상상","새 방식"],"ins":"생각을 말로 고르게 다듬어 내는 쪽으로 기울기 쉬운 결"},
  {"no":49,"kw":["지혜","씨앗","나란히 겨룸"],"ins":"기운을 모아 길게 밀고 나가는 쪽으로 기울기 쉬운 결"},
  {"no":50,"kw":["고요함","인내","다잡음"],"ins":"조건이 어려울수록 버티는 힘이 커지는 쪽으로 기울기 쉬운 결"},
  {"no":51,"kw":["시작","활동","내 방식"],"ins":"제 힘으로 길을 내는 쪽으로 기울기 쉬운 결"},
  {"no":52,"kw":["유연함","섬세함","내 방식"],"ins":"부드럽게 뻗되 끈질기게 이어 가는 쪽으로 기울기 쉬운 결"},
  {"no":53,"kw":["열정","저장","여유"],"ins":"가진 재주를 나누며 사람을 기르는 쪽으로 기울기 쉬운 결"},
  {"no":54,"kw":["섬세함","빠름","동료 감각"],"ins":"자기 기준을 또렷하게 지키는 쪽으로 기울기 쉬운 결"},
  {"no":55,"kw":["듬직함","표현","채움"],"ins":"받은 힘을 안에 모아 오래 끌고 가는 쪽으로 기울기 쉬운 결"},
  {"no":56,"kw":["실속","준비","내 방식"],"ins":"착실하게 제 일을 해내는 쪽으로 기울기 쉬운 결"},
  {"no":57,"kw":["단련","실행","내 방식"],"ins":"제 힘으로 서서 곧장 가는 쪽으로 기울기 쉬운 결"},
  {"no":58,"kw":["정밀함","결실","내 방식"],"ins":"깔끔하고 정확하게 마무리하는 쪽으로 기울기 쉬운 결"},
  {"no":59,"kw":["흐름","마무리","침착함"],"ins":"막아서면 오히려 기세가 살아나는 쪽으로 기울기 쉬운 결"},
  {"no":60,"kw":["헤아림","너그러움","동료 감각"],"ins":"겉은 유연하고 속은 독립적인 쪽으로 기울기 쉬운 결"}
];

/* 언씬라인 공유 카드 C1(내 일주)·C2(한 줄) 렌더러 v1 (2026-12-07, 40 카드 시안)
   규격: 규격_C1_C2.md. 색·글자 값은 30_브랜딩\_기획\브랜드디자인_언씬라인_v1.md 3·4절, 50_SNS\_기획\SNS_카드양식_v2.md 1절.

   개인정보 0을 "규칙"이 아니라 "인자 구조"로 막는다.
   - drawSajuCard(canvas, {ganji}, opts)          : 데이터 인자는 간지 하나뿐. 나머지 문구는 고정 표 UNLN_C1_TABLE에서 찾는다.
   - drawOneLineCard(canvas, {keywords, insight}, opts) : 데이터 인자는 키워드 3개 + 통찰 1문장뿐. 간지도 받지 않는다.
   - opts는 모양 값만 받는다: {theme:'black'|'white', size:'story'|'feed'|'screen'}. 그 밖의 키가 오면 멈춘다.
   - 60 웹 v7f(12-08): 화면 표시 전용. 차8 가에 따라 이미지 저장·내려받기 코드를 두지 않는다. 전송 코드도 없다.
   - 60 웹 v7f-2(12-08): size 'screen' 추가 = 화면 표시 전용 배치. 논리 크기 320×400(화면 CSS px 기준)에서 가장 작은 글자 14,
     캔버스 실제 픽셀은 논리 크기 × max(2, devicePixelRatio)(최대 4). feed·story 배치·값은 그대로.
*/
(function (G) {
  'use strict';

  var SIZE = { story: [1080, 1920], feed: [1080, 1350], screen: [320, 400] };
  /* 스토리 위·아래 안전 여백(글·표식을 두지 않는 띠). feed는 SNS 카드 양식 v2 값 */
  var SAFE = { story: { top: 250, bottom: 250 }, feed: { top: 100, bottom: 30 }, screen: { top: 20, bottom: 16 } };   /* feed 바닥 줄 top 1276 = 양식 v2 */

  var THEME = {
    black: { bg: '#2a2925', fg: '#f3f1ec', body: '#f3f1ec', sub: '#c9c6be', line: '#46443e', cell: '#4a4842',
      band: '#8a877d', red: '#f36458', chip: '#c9c6be', wm: 'wm_dark',
      el: { '木': ['#7fb08a', '#2a2925'], '火': ['#e08a52', '#2a2925'], '土': ['#c9ad62', '#2a2925'], '金': ['#b3b0a8', '#2a2925'], '水': ['#8fa9c6', '#2a2925'] } },
    white: { bg: '#ffffff', fg: '#211922', body: '#33332e', sub: '#62625b', line: '#dcd9d0', cell: '#dcd9d0',
      band: '#dcd9d0', red: '#d01f2c', chip: '#62625b', wm: 'wm_light',
      el: { '木': ['#e8f0ea', '#456d4f'], '火': ['#fbeee3', '#a24f1b'], '土': ['#f4efdc', '#786428'], '金': ['#efeee9', '#6c6a64'], '水': ['#e6ecf2', '#3a5068'] } }
  };

  var SANS = 'Pretendard, "Pretendard Variable", "Noto Sans KR", "Malgun Gothic", sans-serif';
  var SERIF = '"UNLN Serif", "Noto Serif KR", Batang, serif';

  /* 재료(확정 로고 파일 복사본). 60 웹 v7f: 경로를 이 파일(share.js) 위치 기준 a/ 로. 홈(/)·카드 보기(/card/) 어디서 불러도 맞도록 script src에서 계산 */
  var BASE = (function () {
    var cs = typeof document !== 'undefined' && document.currentScript, src = cs && cs.src ? cs.src : '';
    return src ? src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + 'a/' : 'a/';
  })();
  var ASSET = {
    nakgwan: BASE + 'nakgwan.svg',
    wm_dark: BASE + 'wm_dark.png',
    wm_light: BASE + 'wm_light.png',
    /* 60 웹 v7f: 풍경 그림은 이번 판에 넣지 않는다. 34·53번은 사용자 결정 대기(원장 열27), 원화가 3MB PNG라 웹용 파일이 아직 없다. 표가 비어 있으면 C1은 그림 없이 그린다 */
    landscape: {}
  };
  /* 워드마크 PNG(2400×1328)에서 격자+붉은 점만 잘라 쓴다(SVG viewBox 40 40 284 121.13과 같은 범위) */
  var WM_CROP = { sx: 264, sy: 264, sw: 1875, sh: 800 };
  var WM_H = 44;   /* 양식 v2 바닥 줄 높이 44 → 폭 103 */

  /* ── 인자 규칙 ─────────────────────────────────────────────── */
  var C1_KEYS = ['ganji'];
  var C2_KEYS = ['keywords', 'insight'];
  var OPT_KEYS = ['theme', 'size'];
  var GANJI_KO = [];   /* 60 간지 한글 이름(검사용) */
  var STEM_HZ = '甲乙丙丁戊己庚辛壬癸', BRANCH_HZ = '子丑寅卯辰巳午未申酉戌亥';

  function onlyKeys(obj, allowed, what) {
    if (!obj || typeof obj !== 'object') throw new Error(what + ': 객체가 아님');
    Object.keys(obj).forEach(function (k) {
      if (allowed.indexOf(k) < 0) throw new Error(what + ': 받지 않는 인자 "' + k + '" (허용: ' + allowed.join(', ') + ')');
    });
  }
  /* C2 문장 규칙. 어기면 그리지 않는다 */
  var BANNED = [
    [/보다[^.]*사람/, '"A보다 B를 하는 사람" 고정 단정 문형'],
    [/(하는|인|같은|타고난)\s*사람\s*[.]?$/, '"~사람"으로 끝나는 유형 고정'],
    [/(반드시|무조건|100%|적중|상위|대박|한정|마감|LIFE|라이프|UPLN|언플랜)/, '금칙어'],
    [/(운명이다|정해져 있다|틀림없|절대)/, '미래·성격 단정'],
    [/[—–]/, '긴 줄표'],
    [/\d{4}|\d{1,2}\s*월\s*\d{1,2}\s*일|\d{1,2}\s*시/, '날짜·시각 모양'],
    [/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]/, '간지 한자']
  ];
  var TREND = /(쪽으로 기울기 쉬운 결|쪽에 가까운 결|편에 가까운 결|쉬운 결)$/;

  function checkC2(input) {
    onlyKeys(input, C2_KEYS, 'drawOneLineCard');
    var kw = input.keywords, ins = String(input.insight || '').trim();
    if (!Array.isArray(kw) || kw.length !== 3) throw new Error('키워드는 정확히 3개');
    var seen = {};
    kw.forEach(function (k) {
      k = String(k).trim();
      if (!k || k.length > 8) throw new Error('키워드 길이 1~8자: ' + k);
      if (seen[k]) throw new Error('같은 키워드 두 번: ' + k);
      seen[k] = 1;
    });
    if (ins.length < 8 || ins.length > 40) throw new Error('통찰은 8~40자 한 문장');
    if (!TREND.test(ins)) throw new Error('통찰은 경향형("~쪽으로 기울기 쉬운 결")으로 끝나야 함');
    var all = kw.join(' ') + ' ' + ins;
    BANNED.forEach(function (b) { if (b[0].test(all)) throw new Error('금지 문형: ' + b[1]); });
    GANJI_KO.forEach(function (g) { if (all.indexOf(g) >= 0) throw new Error('간지 이름이 들어감: ' + g); });
  }

  /* ── 그리기 도구 ─────────────────────────────────────────────── */
  function loadImg(src) {
    return new Promise(function (ok) {
      var im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = function () { ok(null); };
      im.src = src;
    });
  }
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var p = Promise.all([
      document.fonts.load('800 70px ' + SANS, '언씬라인가'), document.fonts.load('700 42px ' + SANS, '가'),
      document.fonts.load('600 42px ' + SANS, '가'), document.fonts.load('500 30px ' + SANS, '가'),
      document.fonts.load('600 110px ' + SERIF, STEM_HZ + BRANCH_HZ)
    ]).catch(function () {});
    return Promise.race([p, new Promise(function (ok) { setTimeout(ok, 3000); })]);
  }
  function setFont(x, w, px, fam) { x.font = w + ' ' + px + 'px ' + (fam || SANS); }
  /* 한국어 줄바꿈: 띄어쓰기 단위, 한 낱말이 넘치면 글자 단위 */
  function wrap(x, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (x.measureText(t).width <= maxW) { cur = t; return; }
      if (cur) lines.push(cur);
      if (x.measureText(w).width <= maxW) { cur = w; return; }
      cur = '';
      Array.from(w).forEach(function (ch) {
        if (x.measureText(cur + ch).width > maxW) { lines.push(cur); cur = ch; } else cur += ch;
      });
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function rr(x, l, t, w, h, r) {
    x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r);
    x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
  }

  /* 공통 틀: 바탕, 왼쪽 띠, 위 낙관 줄, 아래 워드마크 줄. 돌려주는 값 = 내용 영역 */
  function frame(x, W, H, th, sz, img, rightLabel) {
    var safe = SAFE[sz];
    x.fillStyle = th.bg; x.fillRect(0, 0, W, H);
    x.fillStyle = th.band; x.fillRect(0, 0, 27, H);
    var top = safe.top;
    if (img.nakgwan) x.drawImage(img.nakgwan, 100, top, 96, 96);
    x.textBaseline = 'middle'; x.textAlign = 'left';
    x.fillStyle = th.fg; setFont(x, 800, 42); x.fillText('언씬라인', 220, top + 50);
    if (rightLabel) { x.fillStyle = th.sub; setFont(x, 700, 30); x.textAlign = 'right'; x.fillText(rightLabel, 980, top + 50); x.textAlign = 'left'; }
    var ft = H - safe.bottom - WM_H;
    var wm = img[th.wm], ww = Math.round(WM_H * WM_CROP.sw / WM_CROP.sh);
    if (wm) x.drawImage(wm, WM_CROP.sx, WM_CROP.sy, WM_CROP.sw, WM_CROP.sh, 100, ft, ww, WM_H);
    x.fillStyle = th.fg; setFont(x, 700, 30); x.fillText('unseenline.kr', 100 + ww + 14, ft + WM_H / 2 + 1);
    x.textBaseline = 'alphabetic';
    return { top: top + 96 + 44, bottom: ft - 40, ft: ft };
  }

  function prepare(canvas, opts) {
    onlyKeys(opts || {}, OPT_KEYS, 'opts');
    var theme = (opts && opts.theme) || 'black', sz = (opts && opts.size) || 'story';
    if (!THEME[theme]) throw new Error('theme은 black 또는 white');
    if (!SIZE[sz]) throw new Error('size는 story, feed, screen 중 하나');
    /* 60 웹 v7f-2: screen은 논리 크기 × 배율로 실제 픽셀을 잡고 setTransform으로 맞춘다(고해상도 화면에서 흐리지 않게). 그 밖은 배율 1 */
    var k = sz === 'screen' ? Math.min(4, Math.max(2, (typeof G.devicePixelRatio === 'number' && G.devicePixelRatio) || 1)) : 1;
    canvas.width = Math.round(SIZE[sz][0] * k); canvas.height = Math.round(SIZE[sz][1] * k);
    var x = canvas.getContext('2d');
    if (k !== 1) x.setTransform(k, 0, 0, k, 0, 0);
    return { th: THEME[theme], sz: sz, W: SIZE[sz][0], H: SIZE[sz][1], x: x };
  }

  /* ── 60 웹 v7f-2: 화면 표시 전용 배치(size 'screen', 논리 320×400) ─────────────
     목적: 화면에서 카드 안 모든 글자가 12px 이상. 카드는 화면에서 폭 약 304~320px로 보이므로
     논리 1 = 화면 약 0.95~1px. 가장 작은 글자 14(맺음말·주소·오른쪽 표시·"일주 n / 60") → 화면 13.3px 이상.
     요소·순서·색·문구는 feed와 같고 크기·간격만 화면 기준으로 다시 정함. 워드마크(로고 그림)는 글자 기준에서 뺌. */
  var SC = { L: 28, CW: 264, R: 292, NAK: 30, WMH: 18 };
  function fitFont(x, w, px, min, text, maxW, fam) {
    setFont(x, w, px, fam);
    while (px > min && x.measureText(text).width > maxW) { px -= 1; setFont(x, w, px, fam); }
    return px;
  }
  function frameScreen(x, W, H, th, img, rightLabel) {
    var top = SAFE.screen.top, L = SC.L;
    x.fillStyle = th.bg; x.fillRect(0, 0, W, H);
    x.fillStyle = th.band; x.fillRect(0, 0, 8, H);
    if (img.nakgwan) x.drawImage(img.nakgwan, L, top, SC.NAK, SC.NAK);
    x.textBaseline = 'middle'; x.textAlign = 'left';
    x.fillStyle = th.fg; setFont(x, 800, 16); x.fillText('언씬라인', L + SC.NAK + 9, top + SC.NAK / 2 + 1);
    if (rightLabel) { x.fillStyle = th.sub; setFont(x, 700, 14); x.textAlign = 'right'; x.fillText(rightLabel, SC.R, top + SC.NAK / 2 + 1); x.textAlign = 'left'; }
    var ft = H - SAFE.screen.bottom - SC.WMH;
    var wm = img[th.wm], ww = SC.WMH * WM_CROP.sw / WM_CROP.sh;
    if (wm) x.drawImage(wm, WM_CROP.sx, WM_CROP.sy, WM_CROP.sw, WM_CROP.sh, L, ft, ww, SC.WMH);
    x.fillStyle = th.fg; setFont(x, 700, 14); x.fillText('unseenline.kr', L + ww + 8, ft + SC.WMH / 2 + 1);
    x.textBaseline = 'alphabetic';
    return { top: top + SC.NAK + 14, bottom: ft - 14, ft: ft };
  }
  function drawC1Screen(c, r, img, land) {
    var x = c.x, th = c.th, L = SC.L, CW = SC.CW;
    var area = frameScreen(x, c.W, c.H, th, img, '내 일주');
    var CELL = 56, dot = Math.round(CELL * 0.14);
    function stackUp(dl) {
      var dT = area.bottom - dl.length * 19, cT = dT - 12 - 30;
      setFont(x, 600, 17);
      var nt = wrap(x, r.nature, CW), nT = cT - 12 - nt.length * 23;
      return { disc: dl, discTop: dT, chipTop: cT, nat: nt, natTop: nT, cellTop: nT - 14 - CELL };
    }
    setFont(x, 500, 14);
    var P = stackUp([].concat(wrap(x, '일주의 계절과 풍경을 담은 AI 생성 그림입니다.', CW), wrap(x, '실제 장소나 운을 뜻하지 않습니다.', CW)));
    var pic = !!(land && P.cellTop - 12 - area.top >= 100);
    if (!pic) {
      setFont(x, 500, 14);
      P = stackUp(wrap(x, C2_NOTE, CW));
      var mid = Math.round((P.cellTop - area.top) / 2);
      P.discTop -= mid; P.chipTop -= mid; P.natTop -= mid; P.cellTop -= mid;
    }
    if (pic) {
      var im = land, imgTop = area.top, dh = P.cellTop - 12 - imgTop, sc = CW / im.width, sh = dh / sc;
      var sy = Math.max(0, Math.min(im.height - sh, im.height * 0.58 - sh / 2));
      x.drawImage(im, 0, sy, im.width, sh, L, imgTop, CW, dh);
    }
    var ct = P.cellTop;
    /* 간지: 원고지 두 칸 + 붉은 점(feed와 같은 비율) */
    x.strokeStyle = th.cell; x.lineWidth = 1.5;
    x.strokeRect(L + 0.75, ct + 0.75, CELL * 2 - 1.5, CELL - 1.5);
    x.beginPath(); x.moveTo(L + CELL, ct); x.lineTo(L + CELL, ct + CELL); x.stroke();
    x.fillStyle = th.red; x.fillRect(L + CELL * 2 + dot, ct + CELL - dot, dot, dot);
    x.fillStyle = th.fg; x.textAlign = 'center'; x.textBaseline = 'middle'; setFont(x, 600, 40, SERIF);
    x.fillText(r.hz.charAt(0), L + CELL / 2, ct + CELL / 2 + 2);
    x.fillText(r.hz.charAt(1), L + CELL * 1.5, ct + CELL / 2 + 2);
    /* 오른쪽: 오행 꼬리표 + 한글 이름 + 번호 */
    var nx = L + CELL * 2 + dot * 2 + 8, ec = th.el[r.el] || th.el['金'];
    rr(x, nx, ct + 4, 24, 24, 5); x.fillStyle = ec[0]; x.fill();
    x.fillStyle = ec[1]; setFont(x, 600, 16, SERIF); x.fillText(r.el, nx + 12, ct + 17);
    x.textAlign = 'left'; x.fillStyle = th.fg;
    fitFont(x, 800, 22, 18, r.ko + '일주', SC.R - (nx + 32));
    x.fillText(r.ko + '일주', nx + 32, ct + 17);
    x.fillStyle = th.sub; setFont(x, 700, 14); x.fillText('일주 ' + (r.no < 10 ? '0' : '') + r.no + ' / 60', nx, ct + 46);
    /* 자연물 한 줄 */
    x.textBaseline = 'alphabetic'; x.fillStyle = th.body; setFont(x, 600, 17);
    P.nat.forEach(function (ln, i) { x.fillText(ln, L, P.natTop + 18 + i * 23); });
    /* 키워드 칩 3개 */
    setFont(x, 700, 15); var cx = L;
    r.kw.forEach(function (k) {
      var w = x.measureText(k).width + 24; rr(x, cx, P.chipTop, w, 30, 15);
      x.strokeStyle = th.chip; x.lineWidth = 1.5; x.stroke(); x.fillStyle = th.fg; x.fillText(k, cx + 12, P.chipTop + 20); cx += w + 6;
    });
    /* 맺음말 */
    x.fillStyle = th.sub; setFont(x, 500, 14);
    P.disc.forEach(function (ln, i) { x.fillText(ln, L, P.discTop + 15 + i * 19); });
    return { drawn: 'C1', ganji: r.ko, lines: { nature: r.nature, keywords: r.kw } };
  }
  function drawC2Screen(c, input, img) {
    var x = c.x, th = c.th, L = SC.L, CW = SC.CW;
    var area = frameScreen(x, c.W, c.H, th, img, '한 줄 카드');
    setFont(x, 500, 14); var note = wrap(x, C2_NOTE, CW);
    var noteTop = area.bottom - note.length * 19;
    var kwLine = input.keywords.map(function (k) { return String(k).trim(); }).join('  ·  ');
    setFont(x, 800, 22); var ins = wrap(x, String(input.insight).trim(), CW - 14);
    var insH = ins.length * 30, blockH = 30 + insH + 34;
    var avail = noteTop - 16 - area.top, by = area.top + Math.max(0, (avail - blockH) / 2);
    x.textBaseline = 'alphabetic';
    x.fillStyle = th.sub; setFont(x, 700, 16); x.fillText(kwLine, L, by + 16);
    var iy = by + 30;
    x.fillStyle = th.red; x.fillRect(L, iy + 3, 3, insH - 6);
    x.fillStyle = th.fg; setFont(x, 800, 22);
    ins.forEach(function (ln, i) { x.fillText(ln, L + 14, iy + 23 + i * 30); });
    x.fillStyle = th.fg; setFont(x, 700, 16); x.fillText(C2_QUESTION, L, iy + insH + 34);
    x.fillStyle = th.sub; setFont(x, 500, 14);
    note.forEach(function (ln, i) { x.fillText(ln, L, noteTop + 15 + i * 19); });
    return { drawn: 'C2', lines: { keywords: input.keywords, insight: input.insight } };
  }

  /* ── C1 내 일주 카드 ─────────────────────────────────────────── */
  function drawSajuCard(canvas, input, opts) {
    onlyKeys(input, C1_KEYS, 'drawSajuCard');
    var key = String(input.ganji || '').trim();
    var r = (G.UNLN_C1_TABLE || []).filter(function (t) { return t.ko === key || t.hz === key || String(t.no) === key; })[0];
    if (!r) return Promise.reject(new Error('간지를 찾지 못함: ' + key));
    var c = prepare(canvas, opts), x = c.x, th = c.th, W = c.W, H = c.H;
    var land = ASSET.landscape[String(r.no)];
    return Promise.all([fontsReady(), loadImg(ASSET.nakgwan), loadImg(ASSET[th.wm]), land ? loadImg(land) : Promise.resolve(null)])
      .then(function (v) {
        var img = { nakgwan: v[1] }; img[th.wm] = v[2];
        if (c.sz === 'screen') return drawC1Screen(c, r, img, v[3]);   /* 60 웹 v7f-2: 화면 표시 전용 배치 */
        var area = frame(x, W, H, th, c.sz, img, '내 일주');
        /* 아래에서 위로 쌓는다: 맺음말 → 키워드 → 자연물 줄 → 간지 줄 → (남는 높이) 풍경 */
        var L = 100, CW = 880;
        setFont(x, 500, 30);
        /* 일주풍경카드_v3 맺음말에서 "그린 그림" → "AI 생성 그림"(03 기획안 §3-3 지적)만 바꿈. 확인 필요 */
        var disc = [].concat(wrap(x, '일주의 계절과 풍경을 담은 AI 생성 그림입니다.', CW), wrap(x, '실제 장소나 운을 뜻하지 않습니다.', CW));
        var CELL = 150;
        /* 60 웹 v7f: 아래에서 위로 쌓는 계산을 함수로 묶음(그림이 없을 때 맺음말을 바꿔 다시 쌓으려고). 값은 시안과 같음 */
        function stackUp(dl) {
          var dT = area.bottom - dl.length * 42, cT = dT - 38 - 62;
          setFont(x, 600, 42);
          var nt = wrap(x, r.nature, CW), nT = cT - 30 - nt.length * 58;
          return { disc: dl, discTop: dT, chipTop: cT, nat: nt, natTop: nT, cellTop: nT - 40 - CELL };
        }
        var P = stackUp(disc);
        var pic = !!(v[3] && P.cellTop - 44 - area.top >= 360);
        if (!pic) {
          /* 60 웹 v7f: 그림이 없으면 그림 맺음말 대신 C2와 같은 맺음말을 쓰고, 내용 묶음(간지 줄~맺음말)을 내용 영역 세로 가운데에 둔다 */
          setFont(x, 500, 30);
          P = stackUp(wrap(x, C2_NOTE, CW));
          var mid = Math.round((P.cellTop - area.top) / 2);
          P.discTop -= mid; P.chipTop -= mid; P.natTop -= mid; P.cellTop -= mid;
        }
        disc = P.disc;
        var discTop = P.discTop, chipTop = P.chipTop, nat = P.nat, natTop = P.natTop, cellTop = P.cellTop;
        var imgTop = area.top, imgBot = cellTop - 44;

        /* 풍경(최초 원본). 가운데보다 조금 아래(초점 0.58)를 880 폭에 맞춰 자른다 */
        if (pic) {   /* 60 웹 v7f: 조건을 위 pic으로(같은 뜻) */
          var im = v[3], dh = imgBot - imgTop, sc = CW / im.width, sh = dh / sc;
          var sy = Math.max(0, Math.min(im.height - sh, im.height * 0.58 - sh / 2));
          x.drawImage(im, 0, sy, im.width, sh, L, imgTop, CW, dh);
        }
        /* 간지: 원고지 두 칸 + 붉은 점(칸 높이 14%, 칸 아래 변, 칸 오른쪽에서 14%) */
        x.strokeStyle = th.cell; x.lineWidth = 2;
        x.strokeRect(L + 1, cellTop + 1, CELL * 2 - 2, CELL - 2);
        x.beginPath(); x.moveTo(L + CELL, cellTop); x.lineTo(L + CELL, cellTop + CELL); x.stroke();
        var dot = Math.round(CELL * 0.14);
        x.fillStyle = th.red; x.fillRect(L + CELL * 2 + dot, cellTop + CELL - dot, dot, dot);
        x.fillStyle = th.fg; x.textAlign = 'center'; x.textBaseline = 'middle'; setFont(x, 600, 110, SERIF);
        x.fillText(r.hz.charAt(0), L + CELL / 2, cellTop + CELL / 2 + 4);
        x.fillText(r.hz.charAt(1), L + CELL * 1.5, cellTop + CELL / 2 + 4);
        /* 오른쪽: 오행 꼬리표 + 한글 이름 + 번호 */
        var nx = L + CELL * 2 + dot * 2 + 34, ec = th.el[r.el] || th.el['金'];
        rr(x, nx, cellTop + 12, 64, 64, 12); x.fillStyle = ec[0]; x.fill();
        x.fillStyle = ec[1]; setFont(x, 600, 40, SERIF); x.fillText(r.el, nx + 32, cellTop + 46);
        x.textAlign = 'left'; x.fillStyle = th.fg; setFont(x, 800, 70); x.fillText(r.ko + '일주', nx + 84, cellTop + 46);
        x.fillStyle = th.sub; setFont(x, 700, 30); x.fillText('일주 ' + (r.no < 10 ? '0' : '') + r.no + ' / 60', nx, cellTop + 124);
        /* 자연물 한 줄 */
        x.textBaseline = 'alphabetic'; x.fillStyle = th.body; setFont(x, 600, 42);
        nat.forEach(function (ln, i) { x.fillText(ln, L, natTop + 44 + i * 58); });
        /* 키워드 칩 3개(테두리 칩) */
        setFont(x, 700, 32); var cx = L;
        r.kw.forEach(function (k) {
          var w = x.measureText(k).width + 52; rr(x, cx, chipTop, w, 62, 31);
          x.strokeStyle = th.chip; x.lineWidth = 2; x.stroke(); x.fillStyle = th.fg; x.fillText(k, cx + 26, chipTop + 42); cx += w + 14;
        });
        /* 맺음말 */
        x.fillStyle = th.sub; setFont(x, 500, 30);
        disc.forEach(function (ln, i) { x.fillText(ln, L, discTop + 31 + i * 42); });
        return { drawn: 'C1', ganji: r.ko, lines: { nature: r.nature, keywords: r.kw } };
      });
  }

  /* ── C2 한 줄 카드 ─────────────────────────────────────────── */
  var C2_QUESTION = '당신은 어떤 결인가요?';
  var C2_NOTE = '사주명리 이론에 따른 풀이이며 미래를 단정하지 않습니다.';
  function drawOneLineCard(canvas, input, opts) {
    try { checkC2(input); } catch (e) { return Promise.reject(e); }
    var c = prepare(canvas, opts), x = c.x, th = c.th, W = c.W, H = c.H;
    return Promise.all([fontsReady(), loadImg(ASSET.nakgwan), loadImg(ASSET[th.wm])]).then(function (v) {
      var img = { nakgwan: v[1] }; img[th.wm] = v[2];
      if (c.sz === 'screen') return drawC2Screen(c, input, img);   /* 60 웹 v7f-2: 화면 표시 전용 배치 */
      var area = frame(x, W, H, th, c.sz, img, '한 줄 카드');
      var L = 100, CW = 880;
      setFont(x, 500, 30); var note = wrap(x, C2_NOTE, CW);
      var noteTop = area.bottom - note.length * 42;
      /* 가운데 덩어리: 키워드 줄 → 통찰(붉은 짧은 세로선) → 질문 */
      var kwLine = input.keywords.map(function (k) { return String(k).trim(); }).join('  ·  ');
      setFont(x, 800, 70); var ins = wrap(x, String(input.insight).trim(), CW - 40);
      var insH = ins.length * 92, blockH = 50 + 56 + insH + 72 + 50;
      var avail = noteTop - 60 - area.top, by = area.top + Math.max(0, (avail - blockH) / 2);
      x.textBaseline = 'alphabetic';
      x.fillStyle = th.sub; setFont(x, 700, 42); x.fillText(kwLine, L, by + 42);
      var iy = by + 50 + 56;
      x.fillStyle = th.red; x.fillRect(L, iy + 6, 6, insH - 12);
      x.fillStyle = th.fg; setFont(x, 800, 70);
      ins.forEach(function (ln, i) { x.fillText(ln, L + 40, iy + 70 + i * 92); });
      x.fillStyle = th.fg; setFont(x, 700, 42); x.fillText(C2_QUESTION, L, iy + insH + 72 + 42);
      x.fillStyle = th.sub; setFont(x, 500, 30);
      note.forEach(function (ln, i) { x.fillText(ln, L, noteTop + 31 + i * 42); });
      return { drawn: 'C2', lines: { keywords: input.keywords, insight: input.insight } };
    });
  }

  /* 검사용 간지 이름 60개 */
  var S = '갑을병정무기경신임계', B = '자축인묘진사오미신유술해';
  for (var i = 0; i < 60; i++) GANJI_KO.push(S.charAt(i % 10) + B.charAt(i % 12));

  G.UNLN_SHARE = { drawSajuCard: drawSajuCard, drawOneLineCard: drawOneLineCard, checkC2: checkC2,
    C1_KEYS: C1_KEYS, C2_KEYS: C2_KEYS, OPT_KEYS: OPT_KEYS, SIZE: SIZE, SAFE: SAFE, THEME: THEME };
})(window);

/* ── 60 웹 v7f: 화면 표시 묶음(홈 「내 일주 찾기」 결과와 카드 보기 주소 페이지가 같이 씀) ──
   한 번에 카드 한 장. 토글 두 개(카드 종류 · 색). 화면 밖 캔버스에 그린 뒤 마지막 요청일 때만 보이는 캔버스로 옮긴다.
   C2 문장이 checkC2에 걸리는 일주는 종류 토글을 숨기고 C1만 보인다. 번호(1~60) 말고는 아무것도 받지 않는다. */
(function (G) {
  'use strict';
  var D = G.document;
  var WHAT = { c1: '이 카드에 담기는 것: 간지·자연물 한 줄·키워드 3개·로고·주소', c2: '이 카드에 담기는 것: 키워드 3개·한 줄·질문·로고·주소' };
  function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function seg(label, items) {
    var g = el('div', 'sc-seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label);
    items.forEach(function (it) { var b = el('button', '', it[1]); b.type = 'button'; b.setAttribute('data-v', it[0]); b.setAttribute('aria-pressed', 'false'); g.appendChild(b); });
    return g;
  }
  function press(g, v) { [].forEach.call(g.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); }); }
  function c2Row(no) {
    var r = (G.UNLN_C2_TABLE || [])[no - 1];
    if (!r || r.no !== no) return null;
    var input = { keywords: r.kw.slice(), insight: r.ins };
    try { G.UNLN_SHARE.checkC2(input); } catch (e) { return null; }
    return input;
  }
  function create(host) {
    var st = { no: 0, kind: 'c1', theme: 'black', seq: 0 };
    var kindG = seg('카드 종류', [['c1', '내 일주 카드'], ['c2', '한 줄 카드']]);
    var themeG = seg('카드 색', [['black', '블랙'], ['white', '화이트']]);
    var tg = el('div', 'sc-tg'); tg.appendChild(kindG); tg.appendChild(themeG);
    var box = el('div', 'sc-cv'), cv = el('canvas');
    cv.width = 640; cv.height = 800; cv.setAttribute('role', 'img');   /* 60 웹 v7f-2: 자리 잡기용(screen 4:5). 그린 뒤 실제 크기로 바뀜 */
    box.appendChild(cv);
    var what = el('p', 'sc-what');
    host.textContent = ''; host.appendChild(tg); host.appendChild(box); host.appendChild(what);
    function draw() {
      var my = ++st.seq, no = st.no, c1 = (G.UNLN_C1_TABLE || [])[no - 1];
      if (!c1) return Promise.reject(new Error('no'));
      var c2 = c2Row(no);
      kindG.hidden = !c2;
      if (!c2) st.kind = 'c1';
      press(kindG, st.kind); press(themeG, st.theme);
      what.textContent = WHAT[st.kind];
      var off = D.createElement('canvas'), o = { theme: st.theme, size: 'screen' };   /* 60 웹 v7f-2: feed(1080×1350을 320px로 줄여 30px 글자가 약 9px) → screen(화면 글자 13px 이상) */
      var job = st.kind === 'c2' ? G.UNLN_SHARE.drawOneLineCard(off, c2, o) : G.UNLN_SHARE.drawSajuCard(off, { ganji: String(no) }, o);
      var label = st.kind === 'c2'
        ? '한 줄 카드. 키워드 ' + c2.keywords.join(', ') + '. ' + c2.insight + '. 당신은 어떤 결인가요?'
        : c1.ko + '일주 카드. ' + c1.nature + '. 키워드 ' + c1.kw.join(', ') + '.';
      return job.then(function () {
        if (my !== st.seq) return;
        cv.width = off.width; cv.height = off.height;
        cv.getContext('2d').drawImage(off, 0, 0);
        cv.setAttribute('aria-label', label);
      });
    }
    kindG.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return; st.kind = b.getAttribute('data-v'); draw().catch(function () {}); });
    themeG.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return; st.theme = b.getAttribute('data-v'); draw().catch(function () {}); });
    return {
      /* 새 일주: 종류는 내 일주 카드로 되돌리고 색은 그대로 둔다 */
      set: function (no) { no = +no; if (!(no >= 1 && no <= 60 && no % 1 === 0)) return Promise.reject(new Error('no')); st.no = no; st.kind = 'c1'; return draw(); },
      c2ok: function (no) { return !!c2Row(+no); }
    };
  }
  G.UNLN_CARDVIEW = { create: create };
})(window);
