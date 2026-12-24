// MALBIT question bank expansion — batch 03
(() => {
  const native = [
    {q:"다음 중 올바른 맞춤법은 무엇일까요?",a:["금세","금새"],correct:0,why:"‘지금 바로’라는 뜻의 부사는 ‘금세’입니다.",topic:"맞춤법",level:1},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["오랜만","오랫만"],correct:0,why:"‘오래간만’의 준말은 ‘오랜만’입니다.",topic:"맞춤법",level:1},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["며칠째","몇일째"],correct:0,why:"날짜나 기간을 나타내는 ‘며칠’을 씁니다.",topic:"맞춤법",level:1},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["무난하다","문안하다"],correct:0,why:"별다른 어려움이나 흠이 없다는 뜻은 ‘무난하다’입니다.",topic:"맞춤법",level:2},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["안절부절못하다","안절부절하다"],correct:0,why:"마음이 초조하고 불안해 어찌할 바를 모르는 상태는 ‘안절부절못하다’입니다.",topic:"맞춤법",level:3},
    {q:"‘단정하지 못하고 야무지지 못하다’라는 뜻으로 알맞은 표현은?",a:["칠칠맞다","칠칠맞지 못하다"],correct:1,why:"‘칠칠맞다’는 주로 긍정적인 뜻으로 쓰이며, 깔끔하지 못한 모습을 말할 때는 ‘칠칠맞지 못하다’라고 합니다.",topic:"어휘",level:3},
    {q:"다음 중 올바른 띄어쓰기는 무엇일까요?",a:["한 번 더","한번 더"],correct:0,why:"횟수를 뜻하는 ‘번’은 의존 명사이므로 ‘한 번’으로 띄어 씁니다.",topic:"띄어쓰기",level:2},
    {q:"다음 중 올바른 띄어쓰기는 무엇일까요?",a:["아는 만큼","아는만큼"],correct:0,why:"의존 명사 ‘만큼’은 앞말과 띄어 씁니다.",topic:"띄어쓰기",level:2},
    {q:"다음 중 띄어쓰기가 올바른 문장은?",a:["어느 정도 이해했어요.","어느정도 이해했어요."],correct:0,why:"‘어느 정도’는 각각의 단어이므로 띄어 씁니다.",topic:"띄어쓰기",level:2},
    {q:"‘일의 핵심이나 가장 중요한 부분’을 뜻하는 말은?",a:["요지","여지"],correct:0,why:"말이나 글의 중심 내용은 ‘요지’입니다.",topic:"어휘",level:2},
    {q:"‘어떤 일에 익숙하여 능숙하다’와 가까운 말은?",a:["능란하다","미숙하다"],correct:0,why:"일을 솜씨 있게 잘하는 모습은 ‘능란하다’고 합니다.",topic:"어휘",level:2},
    {q:"‘일의 진행 상황을 살펴보다’에 알맞은 말은?",a:["점검하다","방치하다"],correct:0,why:"상태나 진행 상황을 조사하고 확인하는 것은 ‘점검하다’입니다.",topic:"어휘",level:1},
    {q:"‘서로 힘을 합쳐 돕다’라는 뜻의 사자성어는?",a:["상부상조","동문서답"],correct:0,why:"상부상조는 서로 돕는다는 뜻입니다.",topic:"사자성어",level:2},
    {q:"‘처음부터 끝까지 변함없이’라는 뜻의 사자성어는?",a:["초지일관","우왕좌왕"],correct:0,why:"초지일관은 처음에 세운 뜻을 끝까지 밀고 나간다는 뜻입니다.",topic:"사자성어",level:2},
    {q:"‘좋은 일에 뜻밖의 어려움이 겹침’을 뜻하는 말은?",a:["설상가상","전화위복"],correct:0,why:"설상가상은 어려운 일 위에 또 어려운 일이 더해진다는 뜻입니다.",topic:"사자성어",level:2},
    {q:"‘상대방의 처지에서 생각하다’와 가장 가까운 표현은?",a:["역지사지하다","자업자득하다"],correct:0,why:"역지사지는 처지를 바꾸어 생각한다는 뜻입니다.",topic:"사자성어",level:2},
    {q:"다음 중 자연스러운 문장은 무엇일까요?",a:["문제가 발생하면 담당자에게 알려 주세요.","문제가 발생되어지면 담당자에게 알려 주세요."],correct:0,why:"불필요한 피동 표현을 줄이면 문장이 간결하고 자연스럽습니다.",topic:"문장표현",level:3},
    {q:"다음 중 의미가 가장 분명한 문장은 무엇일까요?",a:["신청서를 금요일까지 제출해 주세요.","신청서는 금요일 제출 바랍니다."],correct:0,why:"제출 기한과 요청 행동이 분명하게 드러나는 문장입니다.",topic:"문장표현",level:1},
    {q:"‘마음이 놓이다’와 가장 가까운 뜻은?",a:["안심하다","당황하다"],correct:0,why:"걱정이 줄어 편안해지는 상태를 ‘마음이 놓이다’라고 합니다.",topic:"관용표현",level:1},
    {q:"‘손이 크다’의 관용적 의미는 무엇일까요?",a:["씀씀이가 크거나 음식을 넉넉히 하다","손의 크기가 크다"],correct:0,why:"관용 표현 ‘손이 크다’는 씀씀이가 후하거나 음식을 넉넉하게 준비하는 성향을 뜻합니다.",topic:"관용표현",level:2},
    {q:"‘귀가 솔깃하다’는 어떤 뜻일까요?",a:["흥미로운 말에 마음이 끌리다","소리가 잘 들리지 않다"],correct:0,why:"관심을 끄는 이야기를 듣고 솔깃해지는 상태를 뜻합니다.",topic:"관용표현",level:2}
  ];
  const learner = [
    {q:"빈칸에 알맞은 조사를 고르세요. 저는 한국어___ 공부해요.",a:["를","에","은"],correct:0,why:"‘공부하다’의 대상에는 목적격 조사 ‘을/를’을 씁니다. 한국어는 모음으로 끝나므로 ‘를’입니다.",topic:"조사",level:1,qByLang:{en:"Choose the correct particle: 저는 한국어___ 공부해요. (I study Korean.)",ja:"正しい助詞を選びましょう：저는 한국어___ 공부해요。（私は韓国語を勉強します。）",es:"Elige la partícula correcta: 저는 한국어___ 공부해요. (Estudio coreano).",pt:"Escolha a partícula correta: 저는 한국어___ 공부해요. (Estudo coreano.)"},aByLang:{en:["를 (object marker)","에 (to/at)","은 (topic marker)"],ja:["를（目的格助詞）","에（方向・場所）","은（話題を示す助詞）"],es:["를 (marca de objeto)","에 (a/en)","은 (marca de tema)"],pt:["를 (marcador de objeto)","에 (a/em)","은 (marcador de tópico)"]},whyByLang:{en:"한국어 is the object of 공부해요, so use 를 after a vowel-ending noun.",ja:"한국어は勉強する対象なので、母音で終わる名詞の後に를を使います。",es:"한국어 es el objeto de 공부해요; después de un sustantivo terminado en vocal se usa 를.",pt:"한국어 é o objeto de 공부해요; depois de um substantivo terminado em vogal, usa-se 를."}},
    {q:"‘저는 매일 아침 커피를 마셔요.’에서 ‘매일’의 뜻은?",a:["하루하루","지난주","가끔"],correct:0,why:"‘매일’은 하루도 빠짐없이 날마다라는 뜻입니다.",topic:"어휘",level:1,qByLang:{en:"What does 매일 mean in “저는 매일 아침 커피를 마셔요”?",ja:"「저는 매일 아침 커피를 마셔요」の매일はどういう意味ですか？",es:"¿Qué significa 매일 en «저는 매일 아침 커피를 마셔요»?",pt:"O que 매일 significa em “저는 매일 아침 커피를 마셔요”?"},aByLang:{en:["Every day","Last week","Sometimes"],ja:["毎日","先週","時々"],es:["Todos los días","La semana pasada","A veces"],pt:["Todos os dias","Na semana passada","Às vezes"]},whyByLang:{en:"매일 means every day or daily.",ja:"매일は「毎日」という意味です。",es:"매일 significa todos los días.",pt:"매일 significa todos os dias."}},
    {q:"다음 중 미래의 계획을 나타내는 문장은 무엇일까요?",a:["내일 친구를 만날 거예요.","어제 친구를 만났어요.","지금 친구를 만나요."],correct:0,why:"‘-(으)ㄹ 거예요’는 미래의 계획이나 예상을 나타냅니다. ‘내일 친구를 만날 거예요’는 미래의 계획입니다.",topic:"시제",level:2,qByLang:{en:"Which sentence expresses a future plan?",ja:"次のうち、未来の予定を表す文はどれですか？",es:"¿Cuál de las siguientes oraciones expresa un plan futuro?",pt:"Qual das frases a seguir expressa um plano futuro?"},aByLang:{en:["내일 친구를 만날 거예요. (I will meet a friend tomorrow.)","어제 친구를 만났어요. (I met a friend yesterday.)","지금 친구를 만나요. (I am meeting a friend now.)"],ja:["내일 친구를 만날 거예요。（明日友達に会う予定です。）","어제 친구를 만났어요。（昨日友達に会いました。）","지금 친구를 만나요。（今友達に会います。）"],es:["내일 친구를 만날 거예요. (Mañana veré a un amigo.)","어제 친구를 만났어요. (Ayer vi a un amigo.)","지금 친구를 만나요. (Ahora veo a un amigo.)"],pt:["내일 친구를 만날 거예요. (Vou encontrar um amigo amanhã.)","어제 친구를 만났어요. (Encontrei um amigo ontem.)","지금 친구를 만나요. (Encontro um amigo agora.)"]},whyByLang:{en:"-(으)ㄹ 거예요 expresses a future plan or expectation; the other sentences describe the past and present.",ja:"-(으)ㄹ 거예요は未来の予定や予想を表します。他の文は過去と現在を表しています。",es:"-(으)ㄹ 거예요 expresa un plan o una expectativa futura; las otras oraciones describen el pasado y el presente.",pt:"-(으)ㄹ 거예요 expressa um plano ou uma expectativa futura; as outras frases descrevem o passado e o presente."}},
  ];
  window.MALBIT_QUESTIONS.native.push(...native);
  window.MALBIT_QUESTIONS.learner.push(...learner);
})();