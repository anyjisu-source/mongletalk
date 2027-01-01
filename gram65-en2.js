/* 영어 문법 지도 2 (번호 20~). 한 항목은 여섯 줄, 항목 사이는 빈 줄. 맞힌 기록이 번호로 저장되므로 맨 뒤에만 더한다
   이름 @단계(0~5) / 설명 / 예문 = 뜻 셋 / 틀린 문장 > 고친 문장 > 까닭 / 빈칸 문장 / 답 / 오답 / 오답 (문제 셋은 ; 로 나눔) / 관련 과를 찾는 정규식 */
window.GRAM65E2=String.raw`this, that, these, those @0
가까운 것은 this, 먼 것은 that이에요. 여럿이면 these와 those로 바꿔요.
This is my seat. = 여기는 제 자리예요. / That is a nice hat. = 저것은 멋진 모자네요. / These are my friends. = 이 사람들은 제 친구예요.
These is my books. > These are my books. > these는 여럿이라 are를 써요.
___ shoes are too small. / These / This / That ; Look at ___ bird over there. / that / those / these ; ___ is my mom. / This / These / Those
\b(this|that|these|those)\b

I, my, me, mine @0
주어 자리는 I, 누구의 것인지는 my, 대상 자리는 me, ‘내 것’은 mine이에요. he - his - him, she - her - her도 같아요.
This is my bag. = 이것은 제 가방이에요. / Can you help me? = 저를 도와줄 수 있어요? / That cup is mine. = 저 컵은 제 거예요.
Me like dogs. > I like dogs. > 주어 자리에는 I를 써요.
I know ___. / him / he / his ; ___ name is Mina. / Her / She / Hers ; This umbrella is ___. / mine / my / me
\b(my|me|mine|your|his|her|him|our|us)\b

하나와 여럿, 셀 수 없는 것 @0
여럿이면 끝에 -s나 -es를 붙여요. 물, 밥, 돈처럼 낱개로 세지 않는 것은 그대로 쓰고 a도 붙이지 않아요.
I have two cats. = 고양이가 두 마리 있어요. / Three boxes, please. = 상자 세 개 주세요. / I need some water. = 물이 좀 필요해요.
I want a water. > I want some water. > water는 셀 수 없어서 a를 붙이지 않아요.
She has three ___. / children / childs / child ; We need more ___. / rice / rices / a rice ; I washed the ___. / dishes / dishs / dishies
\b(two|three|four|some|many|children|water)\b

do, does로 묻고 아니라고 하기 @1
일반동사로 물을 때는 문장 앞에 Do나 Does를, 아니라고 할 때는 don't나 doesn't를 써요. 그 뒤의 동사는 원래 모양으로 돌아가요.
Do you like spicy food? = 매운 음식 좋아해요? / I don't eat meat. = 저는 고기를 안 먹어요. / She doesn't live here. = 그녀는 여기 살지 않아요.
Does he likes milk? > Does he like milk? > Does가 있으면 뒤의 동사에 -s를 붙이지 않아요.
___ you have a pen? / Do / Does / Are ; He ___ know the answer. / doesn't / don't / isn't ; Does it ___ good? / taste / tastes / tasting
\b(do you|does|don't|doesn't)\b

some과 any @1
‘조금, 몇 개’를 말할 때 보통 문장에는 some, 묻거나 아니라고 할 때는 any를 써요. 권하거나 부탁할 때는 물음이라도 some을 써요.
I bought some bread. = 빵을 좀 샀어요. / Do you have any questions? = 질문 있어요? / Would you like some tea? = 차 좀 드실래요?
I don't have some money. > I don't have any money. > 아니라는 문장에는 any를 써요.
There isn't ___ milk. / any / some / a ; I made ___ cookies for you. / some / any / much ; Are there ___ seats left? / any / a / much
\b(some|any)\b

how many와 how much @1
셀 수 있는 것은 how many, 셀 수 없는 것과 값은 how much로 물어요.
How many people are coming? = 몇 명이 와요? / How much sugar do you want? = 설탕을 얼마나 넣을까요? / How much is this? = 이거 얼마예요?
How much books do you have? > How many books do you have? > books는 셀 수 있어서 many를 써요.
How ___ eggs do we need? / many / much / any ; How ___ time do we have? / much / many / long ; How ___ are these shoes? / much / many / old
\bhow (many|much)\b

얼마나 자주: always, usually, never @1
always, usually, often, sometimes, never는 일반동사 앞에, be동사와 조동사 뒤에 놓아요.
I usually walk to school. = 저는 보통 걸어서 학교에 가요. / He is always late. = 그는 늘 늦어요. / I never skip breakfast. = 저는 아침을 절대 거르지 않아요.
She late is often. > She is often late. > be동사 바로 뒤에 놓아요.
We ___ eat dinner at seven. / usually / are usually / usual ; The shop is ___ open on Sundays. / never / not never / ever never ; I ___ drink coffee at night. / never / am never / no
\b(always|usually|often|sometimes|never)\b

감탄하기 What a ~!, How ~! @2
놀라거나 감탄할 때 이름말이 있으면 What, 꾸밈말만 있으면 How로 시작해요.
What a beautiful day! = 정말 아름다운 날이네요! / How cute! = 정말 귀엽다! / What big eyes! = 눈이 정말 크다!
How a nice house! > What a nice house! > house가 있으니 What을 써요.
___ a great idea! / What / How / That ; ___ kind of you! / How / What / Which ; What ___ flowers! / lovely / a lovely / love
\b(what an? \w+|how (nice|cute|kind|pretty|lovely|beautiful))\b

and, but, so, because로 잇기 @2
and는 ‘그리고’, but은 ‘하지만’, so는 ‘그래서’, because는 ‘왜냐하면’이에요. so 뒤에는 결과, because 뒤에는 까닭이 와요.
I was tired, so I went to bed. = 피곤해서 잤어요. / It's small but cozy. = 작지만 아늑해요. / I stayed home because it rained. = 비가 와서 집에 있었어요.
Because it rained, so we stayed home. > Because it rained, we stayed home. > because와 so는 한 문장에 함께 쓰지 않아요.
It was cold, ___ I wore a coat. / so / but / because ; I like him ___ he is funny. / because / so / but ; The bag is pretty ___ heavy. / but / so / because
\b(because|so|but)\b

부사 -ly와 형용사 @2
형용사는 이름말을 꾸미거나 be동사 뒤에 오고, 부사는 동사를 꾸며요. 부사는 보통 -ly를 붙이지만 fast, hard는 모양이 같고 good의 부사는 well이에요.
She is a careful driver. = 그녀는 조심스러운 운전자예요. / She drives carefully. = 그녀는 조심스럽게 운전해요. / You did well. = 잘했어요.
He sings beautiful. > He sings beautifully. > 동사 sings를 꾸미니까 부사를 써요.
Please speak ___. / slowly / slow one / slowness ; She plays the piano ___. / well / good / nice ; The soup smells ___. / good / well / goodly
\b(\w+ly|well|hard|fast)\b

누구에게 무엇을: give me a book @2
give, show, send, tell, buy는 ‘누구에게’와 ‘무엇을’을 차례로 써요. 순서를 바꾸면 to나 for를 넣어요.
Give me a minute. = 잠깐만 시간을 주세요. / She sent me a photo. = 그녀가 저에게 사진을 보냈어요. / I bought a cake for you. = 너를 위해 케이크를 샀어.
He told to me the truth. > He told me the truth. > 사람이 바로 뒤에 오면 to를 쓰지 않아요.
Can you show ___ the way? / me / to me / I ; I gave the key ___ her. / to / for / at ; Mom made ___ soup. / us / to us / we
\b(give|show|send|sent|tell|told|bring|lend|buy) (me|you|him|her|us|them)\b

그때 하던 일 was, were + -ing @2
지난 어느 때에 한창 하고 있던 일은 was나 were 뒤에 -ing를 써요.
I was sleeping at ten. = 열 시에는 자고 있었어요. / What were you doing? = 뭐 하고 있었어요? / It was raining when I left. = 나설 때 비가 오고 있었어요.
I am cooking when you called. > I was cooking when you called. > 전화한 때가 지난 일이라 was를 써요.
They ___ playing outside. / were / was / are be ; She was ___ a book. / reading / read / reads ; I ___ taking a shower when the bell rang. / was / am / were
\b(was|were) \w+ing\b

덧붙여 확인하기 isn't it?, don't you? @3
앞 문장이 긍정이면 뒤는 부정으로, 앞이 부정이면 뒤는 긍정으로 짧게 물어 확인해요.
It's cold, isn't it? = 춥지 않아요? / You like jazz, don't you? = 재즈 좋아하지요? / She can't swim, can she? = 그녀는 수영 못 하지요?
You are tired, don't you? > You are tired, aren't you? > 앞이 are이면 뒤도 aren't로 맞춰요.
He lives here, ___ he? / doesn't / isn't / don't ; You didn't call, ___ you? / did / didn't / do ; This is yours, ___ it? / isn't / doesn't / is
(isn't it|aren't you|don't you|doesn't (he|she|it)|didn't you|right)\?

too ~ to, ~ enough to @3
too ~ to는 ‘너무 ~해서 못 한다’, ~ enough to는 ‘~할 만큼 충분히’예요. enough는 꾸밈말 뒤에 놓아요.
I'm too tired to cook. = 너무 피곤해서 요리를 못 하겠어요. / He is old enough to vote. = 그는 투표할 만큼 나이가 됐어요. / It's too hot to sleep. = 너무 더워서 못 자겠어요.
She is enough tall to reach it. > She is tall enough to reach it. > enough는 tall 뒤에 와요.
The box is too heavy ___. / to lift / lifting / lift it ; You are strong ___ to win. / enough / too / very ; It's ___ late to call. / too / enough / so
\b(too \w+ to|enough to|enough)\b

make, let, have + 사람 + 동사 @3
make는 ‘하게 만들다’, let은 ‘하게 두다’, have는 ‘시키다’예요. 뒤의 동사는 원래 모양으로 써요.
Let me try. = 제가 해 볼게요. / This song makes me smile. = 이 노래는 저를 웃게 해요. / I had him check the door. = 그에게 문을 확인하게 했어요.
She made me to laugh. > She made me laugh. > make 뒤에는 to를 쓰지 않아요.
Let me ___ you. / help / to help / helping ; The movie made her ___. / cry / to cry / crying to ; My parents don't ___ me stay out late. / let / allow / get
\b(let|make|makes|made) (me|you|him|her|us|them|it)\b

예전에는 그랬다 used to @3
지금은 아니지만 예전에 늘 했던 일이나 상태는 used to 뒤에 동사 원래 모양을 써요.
I used to live in Daegu. = 예전에 대구에 살았어요. / There used to be a tree here. = 예전에 여기 나무가 있었어요. / She didn't use to like fish. = 그녀는 예전에 생선을 안 좋아했어요.
I used to playing soccer. > I used to play soccer. > used to 뒤에는 동사 원래 모양이 와요.
We used to ___ every summer. / swim / swimming / swam ; He ___ to be shy. / used / uses / is use ; There used to ___ a school here. / be / is / being
\bused? to\b

-self: 스스로, 자기를 @3
주어와 대상이 같은 사람이면 myself, yourself, himself, ourselves를 써요. ‘직접, 스스로’라는 뜻을 더하기도 해요.
I cut myself. = 베였어요. / Help yourself. = 마음껏 드세요. / She made it herself. = 그녀가 직접 만들었어요.
He hurt him when he fell. > He hurt himself when he fell. > 다친 사람이 자기 자신이라 himself를 써요.
I taught ___ to cook. / myself / me / my ; Enjoy ___, everyone! / yourselves / you / your ; The cat washed ___. / itself / it / its
\b(myself|yourself|himself|herself|ourselves|themselves|yourselves)\b

one, another, the other @3
앞에 나온 것과 같은 종류 하나는 one, 또 다른 하나는 another, 둘 가운데 나머지 하나는 the other예요.
This one is too big. = 이건 너무 커요. / Can I have another? = 하나 더 먹어도 돼요? / One is red and the other is blue. = 하나는 빨갛고 나머지 하나는 파래요.
I have two dogs. One is big and another is small. > One is big and the other is small. > 둘뿐이면 나머지 하나는 the other예요.
My phone is old. I need a new ___. / one / it / other ; I have two bags. One is here and ___ is at home. / the other / another / others ; This cup is dirty. Could I get ___? / another one / the others / ones
\b(another|other|one)\b

있다가 끝난 일과 이어지는 일 @4
끝난 때를 말하면 과거형, 지금까지 이어지거나 때를 말하지 않으면 have + 과거분사예요. yesterday, last year가 있으면 과거형만 써요.
I lost my key yesterday. = 어제 열쇠를 잃어버렸어요. / I've lost my key. = 열쇠를 잃어버려서 지금 없어요. / We have known each other since 2010. = 우리는 2010년부터 알고 지내요.
I have seen him yesterday. > I saw him yesterday. > yesterday가 있으면 과거형을 써요.
She ___ to Paris last year. / went / has gone / has been ; I ___ here since May. / have worked / worked / am working ; When ___ you arrive? / did / have / has
\b(have|has|'ve|'s) (\w+ed|been|seen|done|known|lost|met|had)\b

지금까지 계속 have been -ing @4
전에 시작해서 지금도 하고 있는 일은 have been 뒤에 -ing를 써요. 걸린 시간은 for, 시작한 때는 since로 말해요.
I've been waiting for an hour. = 한 시간째 기다리고 있어요. / It has been raining since morning. = 아침부터 계속 비가 와요. / How long have you been studying? = 얼마나 오래 공부하고 있어요?
I am waiting for an hour. > I have been waiting for an hour. > 시작해서 지금까지 이어지니 have been을 써요.
She has been ___ all day. / sleeping / slept / sleep ; We have been friends ___ ten years. / for / since / during ; He has been working here ___ 2020. / since / for / from
\b(been \w+ing|how long|since|for (an|two|three|ten))\b

남의 말 전하기 @4
남이 한 말을 전할 때는 said that이나 told me that을 쓰고, 동사를 한 단계 지난 때로 바꿔요.
She said she was busy. = 그녀는 바쁘다고 했어요. / He told me he had lost it. = 그는 그것을 잃어버렸다고 했어요. / They said they would come. = 그들은 오겠다고 했어요.
He said me that he was sick. > He told me that he was sick. > 듣는 사람을 바로 쓰려면 told예요.
She ___ me the store was closed. / told / said / spoke ; He said he ___ call later. / would / will be / is ; I asked him where he ___. / lived / live / does live
\b(said|told me|asked me|heard)\b

as ~ as로 견주기 @4
둘이 비슷하면 as와 as 사이에 꾸밈말을 그대로 넣어요. not as ~ as는 ‘~만큼은 아니다’예요.
I'm as tall as my dad. = 저는 아빠만큼 키가 커요. / It's not as cold as yesterday. = 어제만큼 춥지는 않아요. / Call me as soon as you can. = 되도록 빨리 전화해 주세요.
She is as older as me. > She is as old as me. > as 사이에는 -er을 붙이지 않아요.
This one is as ___ as that one. / good / better / best ; He runs as ___ as a horse. / fast / faster / fastest ; The test wasn't ___ hard as I thought. / as / so much / than
\b(not )?as \w+ as\b

interesting과 interested @4
느끼게 하는 쪽은 -ing, 느끼는 사람은 -ed예요. boring과 bored, tiring과 tired, surprising과 surprised도 같아요.
The class was interesting. = 그 수업은 재미있었어요. / I'm interested in history. = 저는 역사에 관심이 있어요. / It was a tiring day. = 피곤한 하루였어요.
I am boring. I have nothing to do. > I am bored. I have nothing to do. > 지루함을 느끼는 사람이니 bored예요.
The news was ___. / surprising / surprised / surprise ; She looked ___. / tired / tiring / tire ; I'm ___ about the trip. / excited / exciting / excite
\b(interest|excit|bor|tir|surpris|disappoint|amaz)(ing|ed)\b

너무 ~해서 …하다 so ~ that @4
so 뒤에 꾸밈말을, that 뒤에 그 결과를 써요. 이름말이 있으면 such a ~ that을 써요.
It was so dark that I couldn't see. = 너무 어두워서 볼 수 없었어요. / He was so kind that everyone liked him. = 그가 무척 친절해서 모두 좋아했어요. / It was such a good book that I read it twice. = 정말 좋은 책이라 두 번 읽었어요.
It was very cold that we went home. > It was so cold that we went home. > that과 짝이 되는 것은 so예요.
I was ___ tired that I fell asleep. / so / very / too ; She spoke so fast ___ I missed it. / that / than / as ; It was ___ a long line that we left. / such / so / very
\b(so \w+ (that|I|we)|such an?)\b

만약 그렇다면 If I were ~ @5
지금 사실이 아닌 일을 상상할 때는 if 뒤에 과거형, 결과에는 would나 could를 써요. be동사는 were를 써요.
If I were you, I would wait. = 제가 당신이라면 기다리겠어요. / If I had time, I would help. = 시간이 있으면 도울 텐데요. / I wish I could fly. = 날 수 있으면 좋겠어요.
If I have wings, I would fly. > If I had wings, I would fly. > 사실이 아닌 상상이라 과거형을 써요.
If I ___ rich, I would travel. / were / am / will be ; If you knew him, you ___ like him. / would / will / are ; I wish I ___ a garden. / had / have / will have
\b(if i were|i wish|would \w+ if|if i had)\b

그때 그랬다면 If I had known @5
지난 일을 돌이켜 상상할 때는 if 뒤에 had + 과거분사, 결과에는 would have + 과거분사를 써요.
If I had known, I would have called. = 알았다면 전화했을 거예요. / If we had left earlier, we would have caught the train. = 더 일찍 나섰다면 기차를 탔을 거예요. / I wish I had studied more. = 더 공부했더라면 좋았을 텐데요.
If I knew it then, I would have come. > If I had known it then, I would have come. > 지난 일이라 had known을 써요.
If you had asked, I ___ helped. / would have / would / will have ; If it ___ rained, we would have gone. / hadn't / didn't / wasn't ; I wish I had ___ the truth. / told / tell / telling
\b(if (i|you|we|he|she) had|would have|wish i had)\b

아쉬움과 짐작 should have, must have @5
should have + 과거분사는 ‘~했어야 했다’, must have는 ‘~했음이 틀림없다’, might have는 ‘~했을지도 모른다’예요.
I should have brought an umbrella. = 우산을 가져왔어야 했어요. / He must have forgotten. = 그는 잊어버린 게 틀림없어요. / She might have missed the bus. = 그녀는 버스를 놓쳤을지도 몰라요.
I should had called you. > I should have called you. > should 뒤에는 have를 그대로 써요.
You should have ___ me. / told / tell / telling ; The ground is wet. It must ___ rained. / have / had / has ; I ___ have eaten so much. / shouldn't / don't / wasn't
\b(should|must|might|could)(n't)? have\b

where, when, why로 이름말 꾸미기 @5
곳은 where, 때는 when, 까닭은 why로 이어서 자세히 말해요.
This is the park where we met. = 여기는 우리가 만난 공원이에요. / I remember the day when it snowed. = 눈이 온 날을 기억해요. / Tell me the reason why you left. = 떠난 까닭을 말해 주세요.
This is the house which I grew up. > This is the house where I grew up. > 그 집에서 자랐으니 곳을 나타내는 where예요.
That's the café ___ I work. / where / which / what ; There are days ___ I feel lazy. / when / where / who ; I don't know the reason ___ he cried. / why / which / how
\b(the (place|park|house|day|time|reason|way)) (where|when|why|we|i|you)\b

-ing로 시작하는 짧은 말 @5
주어가 같으면 접속사와 주어를 빼고 -ing로 시작해 짧게 말할 수 있어요. 당하는 뜻이면 과거분사로 시작해요.
Walking home, I saw a rainbow. = 집에 걸어가다가 무지개를 봤어요. / Feeling tired, she went to bed. = 피곤해서 그녀는 잠자리에 들었어요. / Written in simple English, the book is easy to read. = 쉬운 영어로 쓰여서 그 책은 읽기 쉬워요.
Walked home, I met a friend. > Walking home, I met a friend. > 내가 걷고 있었으니 Walking이에요.
___ the news, he smiled. / Hearing / Heard / Hear ; ___ in 1900, the house is old. / Built / Building / Build ; Not ___ what to say, I stayed quiet. / knowing / known / know
^\w+ing\b.*,

힘주어 말하기 It was ~ that @5
문장에서 힘주고 싶은 말을 It is(was)와 that 사이에 넣어요.
It was Jisu that helped me. = 나를 도와준 건 바로 지수였어요. / It was yesterday that I heard it. = 그 말을 들은 건 바로 어제였어요. / It's the small things that matter. = 중요한 건 바로 작은 것들이에요.
It was in Busan where that we met. > It was in Busan that we met. > 힘주는 말 뒤에는 that 하나면 돼요.
It was my brother ___ broke it. / that / what / whom it ; ___ was at night that it happened. / It / That / There ; It is practice ___ makes you better. / that / what / it
\bit('s| is| was) .+ that\b

둘을 묶어 말하기 both, either, neither, not only @5
both A and B는 ‘둘 다’, either A or B는 ‘둘 가운데 하나’, neither A nor B는 ‘둘 다 아니다’, not only A but also B는 ‘A뿐 아니라 B도’예요.
Both Mina and I like it. = 미나와 저 둘 다 좋아해요. / You can have either tea or coffee. = 차나 커피 가운데 하나를 고를 수 있어요. / It's not only cheap but also good. = 싸기만 한 게 아니라 좋기도 해요.
Neither he or she came. > Neither he nor she came. > neither의 짝은 nor예요.
Either you ___ I will go. / or / and / nor ; ___ my mom and my dad are teachers. / Both / Either / Neither ; She speaks not only English ___ also French. / but / and / or
\b(both|either|neither|not only)\b`
