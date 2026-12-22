// MALBIT question bank 04: spelling, vocabulary, usage and practical Korean
(() => {
  const native = [
    {q:"다음 중 올바른 맞춤법은 무엇일까요?",a:["왠지 마음이 편해.","웬지 마음이 편해."],correct:0,why:"‘왠지’는 ‘왜인지’가 줄어든 말로, 이유를 알 수 없지만이라는 뜻입니다.",topic:"맞춤법",level:1},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["역할을 맡다.","역활을 맡다."],correct:0,why:"맡은 바 직책이나 임무를 뜻하는 말은 ‘역할’입니다.",topic:"맞춤법",level:1},
    {q:"다음 중 띄어쓰기가 올바른 문장은?",a:["그 일은 할 수밖에 없어.","그 일은 할 수 밖에 없어."],correct:0,why:"‘수밖에’는 ‘그것 외에는’이라는 뜻으로 한 단어처럼 붙여 씁니다.",topic:"띄어쓰기",level:2},
    {q:"‘회의가 취소되어 계획이 ____.’ 빈칸에 알맞은 말은?",a:["변경되었다","변화되었다고"],correct:0,why:"일정이나 계획이 다른 내용으로 바뀌었다는 문맥에는 ‘변경되었다’가 자연스럽습니다.",topic:"어휘",level:2},
    {q:"‘그는 말수가 적고 ____ 사람이다.’ 빈칸에 알맞은 말은?",a:["과묵한","과묵히"],correct:0,why:"‘과묵하다’는 말이 적고 침착하다는 뜻의 형용사입니다. 관형형은 ‘과묵한’입니다.",topic:"어휘",level:2},
    {q:"다음 중 의미가 자연스러운 문장은?",a:["자료를 미리 검토해 두었다.","자료를 미리 검토해 놓을 예정이다 어제."],correct:0,why:"‘미리’와 ‘검토해 두었다’가 자연스럽게 연결되어 사전에 준비했다는 뜻을 전달합니다.",topic:"문장표현",level:1},
    {q:"‘일의 앞뒤 사정과 형편’을 뜻하는 말은?",a:["전후 사정","전후 관계자"],correct:0,why:"‘전후 사정’은 어떤 일이 일어나기 전과 후의 상황이나 형편을 뜻합니다.",topic:"어휘",level:2},
    {q:"다음 중 올바른 표현은 무엇일까요?",a:["문제가 순조롭게 해결됐다.","문제가 순조로이 해결됐다."],correct:0,why:"‘순조롭게’는 일이 아무 탈이나 어려움 없이 잘 진행된다는 뜻으로 자연스럽게 쓰입니다.",topic:"표현",level:2},
    {q:"‘발등에 불이 떨어지다’의 뜻은 무엇일까요?",a:["일이 매우 급해지다","뜻밖의 행운을 얻다"],correct:0,why:"해야 할 일이 눈앞에 닥쳐 매우 급하고 다급한 상황을 이르는 관용 표현입니다.",topic:"관용표현",level:2},
    {q:"다음 중 맞춤법이 올바른 문장은?",a:["그는 며칠째 연락이 없다.","그는 몇 일째 연락이 없다."],correct:0,why:"날짜나 기간을 나타내는 표준 표기는 ‘며칠’입니다.",topic:"맞춤법",level:1}
  ];
  const learner = [
    {q:"빈칸에 알맞은 조사를 고르세요. 저는 주말___ 등산을 해요.",a:["에","을","가"],correct:0,why:"‘에’는 시간을 나타낼 때 씁니다. ‘주말에’는 주말이라는 시간에라는 뜻입니다.",topic:"조사",level:1,
      qByLang:{en:"Choose the correct particle: 저는 주말___ 등산을 해요. (I go hiking on weekends.)",ja:"正しい助詞を選びましょう：저는 주말___ 등산을 해요。（週末に登山をします。）",es:"Elige la partícula correcta: 저는 주말___ 등산을 해요. (Hago senderismo los fines de semana).",pt:"Escolha a partícula correta: 저는 주말___ 등산을 해요. (Faço trilhas nos fins de semana.)"},
      aByLang:{en:["에 (time marker)","을 (object marker)","가 (subject marker)"],ja:["에（時間を表す助詞）","을（目的格助詞）","가（主格助詞）"],es:["에 (marca de tiempo)","을 (marca de objeto)","가 (marca de sujeto)"],pt:["에 (marcador de tempo)","을 (marcador de objeto)","가 (marcador de sujeito)"]},
      whyByLang:{en:"에 marks a time when an activity takes place. 주말에 means on the weekend.",ja:"에は動作が行われる時間を表します。주말에は「週末に」という意味です。",es:"에 marca el momento en que ocurre una actividad. 주말에 significa «los fines de semana».",pt:"에 marca o momento em que uma atividade acontece. 주말에 significa “nos fins de semana”."}},
    {q:"‘조금만 기다려 주세요.’는 어떤 요청인가요?",a:["잠시 기다려 달라는 요청","빨리 떠나 달라는 요청","음식을 주문하는 말"],correct:0,why:"‘조금만’은 짧은 시간이나 적은 양을 뜻하고, ‘기다려 주세요’는 기다림을 정중하게 부탁하는 말입니다.",topic:"상황회화",level:1,
      qByLang:{en:"What is being requested by “조금만 기다려 주세요”? ",ja:"「조금만 기다려 주세요」は何をお願いしていますか？",es:"¿Qué se pide con «조금만 기다려 주세요»?",pt:"O que se pede com “조금만 기다려 주세요”?"},
      aByLang:{en:["Please wait a moment","Please leave quickly","A way to order food"],ja:["少し待ってください","早く帰ってください","食べ物を注文する表現"],es:["Que espere un momento","Que se vaya pronto","Una forma de pedir comida"],pt:["Que espere um momento","Que saia rapidamente","Uma forma de pedir comida"]},
      whyByLang:{en:"기다려 주세요 is a polite request to wait; 조금만 softens it to a short wait.",ja:"기다려 주세요は待つことを丁寧に頼む表現で、조금만は短い時間を表します。",es:"기다려 주세요 es una petición cortés para esperar; 조금만 indica que será poco tiempo.",pt:"기다려 주세요 é um pedido educado para esperar; 조금만 indica pouco tempo."}},
    {q:"빈칸에 알맞은 말을 고르세요. 비가 오___ 우산을 가져왔어요.",a:["니까","지만","거나"],correct:0,why:"‘-(으)니까’는 이유나 근거를 나타냅니다. 비가 오기 때문에 우산을 가져왔다는 뜻입니다.",topic:"문법",level:2,
      qByLang:{en:"Choose the correct ending: 비가 오___ 우산을 가져왔어요. (I brought an umbrella because it was raining.)",ja:"正しい表現を選びましょう：비가 오___ 우산을 가져왔어요。（雨が降っていたので傘を持ってきました。）",es:"Elige la terminación correcta: 비가 오___ 우산을 가져왔어요. (Traje un paraguas porque llovía).",pt:"Escolha a terminação correta: 비가 오___ 우산을 가져왔어요. (Trouxe um guarda-chuva porque estava chovendo.)"},
      aByLang:{en:["니까 (because)","지만 (but)","거나 (or)"],ja:["니까（〜ので）","지만（〜けれど）","거나（〜か）"],es:["니까 (porque)","지만 (pero)","거나 (o)"],pt:["니까 (porque)","지만 (mas)","거나 (ou)"]},
      whyByLang:{en:"-(으)니까 gives the reason for bringing the umbrella: it was raining.",ja:"-(으)니까は傘を持ってきた理由を表します。雨が降っていたからです。",es:"-(으)니까 expresa la razón de llevar el paraguas: estaba lloviendo.",pt:"-(으)니까 apresenta o motivo de trazer o guarda-chuva: estava chovendo."}},
    {q:"‘길이 막혀서 늦었어요.’에서 ‘막혀서’의 뜻은?",a:["차가 많아 이동이 어려워서","길을 새로 만들었기 때문에","길을 잘 찾아서"],correct:0,why:"‘길이 막히다’는 교통량이 많아 차들이 원활하게 움직이지 못한다는 뜻입니다.",topic:"어휘",level:2,
      qByLang:{en:"What does 막혀서 mean in “길이 막혀서 늦었어요”? ",ja:"「길이 막혀서 늦었어요」の막혀서はどういう意味ですか？",es:"¿Qué significa 막혀서 en «길이 막혀서 늦었어요»?",pt:"O que 막혀서 significa em “길이 막혀서 늦었어요”?"},
      aByLang:{en:["Traffic was heavy, making travel difficult","A new road was built","The road was easy to find"],ja:["車が多く、移動が難しかった","新しい道を作った","道を簡単に見つけた"],es:["Había mucho tráfico y era difícil avanzar","Se construyó una carretera nueva","Fue fácil encontrar el camino"],pt:["Havia muito trânsito e era difícil avançar","Uma estrada nova foi construída","Foi fácil encontrar o caminho"]},
      whyByLang:{en:"길이 막히다 commonly means traffic is congested, which caused the speaker to be late.",ja:"길이 막히다は通常、交通渋滞を意味し、そのため遅れたということです。",es:"길이 막히다 suele significar que hay congestión de tráfico y por eso llegó tarde.",pt:"길이 막히다 geralmente significa que há congestionamento, causando o atraso."}},
    {q:"빈칸에 알맞은 표현을 고르세요. 한국에 온 지 2년___ 되었어요.",a:["이","을","가"],correct:0,why:"기간이 지난 정도를 나타낼 때 ‘-(으)ㄴ 지’ 뒤에 시간이 오고, ‘되다’와 함께 씁니다. ‘2년이 되었어요’가 자연스럽습니다.",topic:"문법",level:3,
      qByLang:{en:"Choose the correct particle: 한국에 온 지 2년___ 되었어요. (It has been two years since I came to Korea.)",ja:"正しい助詞を選びましょう：한국에 온 지 2년___ 되었어요。（韓国に来て2年になります。）",es:"Elige la partícula correcta: 한국에 온 지 2년___ 되었어요. (Han pasado dos años desde que vine a Corea).",pt:"Escolha a partícula correta: 한국에 온 지 2년___ 되었어요. (Faz dois anos que vim para a Coreia.)"},
      aByLang:{en:["이 (subject marker)","을 (object marker)","가 (subject marker, wrong here)"],ja:["이（主格助詞）","을（目的格助詞）","가（ここでは不適切）"],es:["이 (marca de sujeto)","을 (marca de objeto)","가 (no corresponde aquí)"],pt:["이 (marcador de sujeito)","을 (marcador de objeto)","가 (inadequado neste caso)"]},
      whyByLang:{en:"2년 ends in a consonant sound, so 이 marks it as the subject of 되었어요.",ja:"2년は子音で終わるため、되었어요の主語を示す이を使います。",es:"2년 termina en consonante, por eso se usa 이 como marca de sujeto.",pt:"2년 termina em som consonantal, por isso 이 marca o sujeito de 되었어요."}},
    {q:"‘예약을 변경하고 싶어요.’는 어떤 뜻인가요?",a:["이미 한 예약의 내용을 바꾸고 싶다","예약을 처음 하고 싶다","예약을 취소했다"],correct:0,why:"‘변경하다’는 이미 정해진 내용이나 조건을 다른 것으로 바꾼다는 뜻입니다.",topic:"상황회화",level:2,
      qByLang:{en:"What does “예약을 변경하고 싶어요” mean?",ja:"「예약을 변경하고 싶어요」はどういう意味ですか？",es:"¿Qué significa «예약을 변경하고 싶어요»?",pt:"O que significa “예약을 변경하고 싶어요”?"},
      aByLang:{en:["I want to change an existing reservation","I want to make my first reservation","I cancelled the reservation"],ja:["すでにある予約の内容を変更したい","初めて予約したい","予約をキャンセルした"],es:["Quiero cambiar una reserva existente","Quiero hacer una reserva por primera vez","Cancelé la reserva"],pt:["Quero alterar uma reserva existente","Quero fazer minha primeira reserva","Cancelei a reserva"]},
      whyByLang:{en:"변경하다 means to change something already set, such as the date or time of a reservation.",ja:"변경하다は、予約の日付や時間など、すでに決まった内容を変えるという意味です。",es:"변경하다 significa cambiar algo ya establecido, como la fecha o la hora de una reserva.",pt:"변경하다 significa mudar algo já definido, como a data ou o horário de uma reserva."}},
    {q:"‘시간이 되면 연락할게요.’에서 ‘-면’은 무엇을 나타내나요?",a:["조건","과거","비교"],correct:0,why:"‘-(으)면’은 어떤 일이 성립하기 위한 조건을 나타냅니다. 시간이 되는 경우 연락하겠다는 뜻입니다.",topic:"문법",level:2,
      qByLang:{en:"What does -면 express in “시간이 되면 연락할게요”?",ja:"「시간이 되면 연락할게요」の-면は何を表しますか？",es:"¿Qué expresa -면 en «시간이 되면 연락할게요»?",pt:"O que -면 expressa em “시간이 되면 연락할게요”?"},
      aByLang:{en:["A condition","The past","A comparison"],ja:["条件","過去","比較"],es:["Una condición","El pasado","Una comparación"],pt:["Uma condição","O passado","Uma comparação"]},
      whyByLang:{en:"-면 introduces a condition: the speaker will contact the listener if they have time.",ja:"-면は条件を表します。時間ができたら連絡するという意味です。",es:"-면 introduce una condición: se pondrá en contacto si tiene tiempo.",pt:"-면 introduz uma condição: a pessoa entrará em contato se tiver tempo."}},
    {q:"식당에서 계산을 요청할 때 자연스러운 표현은?",a:["계산해 주세요.","계산 먹어요.","계산 가세요."],correct:0,why:"‘계산해 주세요’는 식당이나 상점에서 정중하게 결제를 요청하는 표현입니다.",topic:"상황회화",level:1,
      qByLang:{en:"What is a natural way to ask for the bill at a restaurant?",ja:"レストランで会計をお願いするとき、自然な表現はどれですか？",es:"¿Cuál es una forma natural de pedir la cuenta en un restaurante?",pt:"Qual é uma forma natural de pedir a conta em um restaurante?"},
      aByLang:{en:["계산해 주세요. (The bill, please.)","계산 먹어요.","계산 가세요."],ja:["계산해 주세요。（お会計をお願いします。）","계산 먹어요.","계산 가세요."],es:["계산해 주세요. (La cuenta, por favor.)","계산 먹어요.","계산 가세요."],pt:["계산해 주세요. (A conta, por favor.)","계산 먹어요.","계산 가세요."]},
      whyByLang:{en:"계산해 주세요 is a polite request to settle the bill.",ja:"계산해 주세요は会計をお願いする丁寧な表現です。",es:"계산해 주세요 es una petición cortés para pagar la cuenta.",pt:"계산해 주세요 é um pedido educado para fechar a conta."}},
    {q:"‘생각보다 어렵지 않았어요.’는 어떤 의미인가요?",a:["예상했던 것보다 쉽거나 괜찮았다","처음부터 아주 쉬울 것이라고 알았다","생각을 하지 않았다는 뜻이다"],correct:0,why:"‘생각보다’는 예상이나 판단과 비교할 때 쓰며, 문장 전체는 예상만큼 어렵지는 않았다는 뜻입니다.",topic:"표현",level:2,
      qByLang:{en:"What does “생각보다 어렵지 않았어요” mean?",ja:"「생각보다 어렵지 않았어요」はどういう意味ですか？",es:"¿Qué significa «생각보다 어렵지 않았어요»?",pt:"O que significa “생각보다 어렵지 않았어요”?"},
      aByLang:{en:["It was easier or more manageable than expected","I knew from the start it would be very easy","It means I did not think"],ja:["思ったより難しくなかった","最初からとても簡単だと知っていた","考えなかったという意味"],es:["Fue menos difícil de lo esperado","Sabía desde el principio que sería muy fácil","Significa que no pensé"],pt:["Foi menos difícil do que eu esperava","Eu sabia desde o início que seria muito fácil","Significa que não pensei"]},
      whyByLang:{en:"생각보다 compares reality with an expectation; 어렵지 않았어요 says it was not difficult.",ja:"생각보다は予想との比較を表し、어렵지 않았어요は難しくなかったという意味です。",es:"생각보다 compara la realidad con una expectativa; 어렵지 않았어요 indica que no fue difícil.",pt:"생각보다 compara a realidade com uma expectativa; 어렵지 않았어요 indica que não foi difícil."}},
    {q:"빈칸에 알맞은 말을 고르세요. 저는 매운 음식을 먹___ 물을 많이 마셨어요.",a:["고","지만","거나"],correct:0,why:"‘먹고’는 두 행동을 순서대로 또는 이어서 말할 때 쓸 수 있습니다. 매운 음식을 먹고 물을 마셨다는 뜻입니다.",topic:"문법",level:2,
      qByLang:{en:"Choose the correct ending: 저는 매운 음식을 먹___ 물을 많이 마셨어요. (I ate spicy food and drank a lot of water.)",ja:"正しい表現を選びましょう：저는 매운 음식을 먹___ 물을 많이 마셨어요。（辛い物を食べて水をたくさん飲みました。）",es:"Elige la terminación correcta: 저는 매운 음식을 먹___ 물을 많이 마셨어요. (Comí comida picante y bebí mucha agua).",pt:"Escolha a terminação correta: 저는 매운 음식을 먹___ 물을 많이 마셨어요. (Comi comida apimentada e bebi muita água.)"},
      aByLang:{en:["고 (and)","지만 (but)","거나 (or)"],ja:["고（そして）","지만（けれど）","거나（または）"],es:["고 (y)","지만 (pero)","거나 (o)"],pt:["고 (e)","지만 (mas)","거나 (ou)"]},
      whyByLang:{en:"-고 connects actions: the speaker ate spicy food and then drank water.",ja:"-고は動作をつなぎます。辛い物を食べて、その後水を飲みました。",es:"-고 conecta acciones: comió comida picante y después bebió agua.",pt:"-고 conecta ações: a pessoa comeu comida apimentada e depois bebeu água."}}
  ];
  window.MALBIT_QUESTIONS.native.push(...native);
  window.MALBIT_QUESTIONS.learner.push(...learner);
})();