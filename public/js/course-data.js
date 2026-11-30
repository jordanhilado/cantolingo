// CantoLingo course content.
//
// Format (one item per line):
//   @ 字 jyut6 ping3 = gloss          helper word (names, particles) - never taught as a card
//   # Unit title | one-line description
//   ! A tip shown in the unit guide
//   ## Lesson title
//   ~ Heading | text | 字 字            an explainer screen, shown in the lesson where it sits,
//                                      before the words that follow it. The optional last part
//                                      lists words to show as tappable examples ("tones" shows
//                                      the six-tone chart instead).
//   * tones                            this lesson drills the six tones
//   字 jyut6 ping3 = meaning ; parts   a new word for the lesson, optionally with what its
//                                      characters mean on their own
//   > 我 係 阿明 = I am Ming | alt     a sentence: space-separated words, then English (| alternatives)
//
// Every word used in a sentence must be defined somewhere as a word or helper.
// After editing, run `node scripts/check-course.mjs` and `node scripts/gen-audio.mjs` (macOS).

export const COURSE_TEXT = `
@ 阿明 aa3 ming4 = Ming
@ 阿欣 aa3 jan1 = Yan
@ 呀 aa3 = (softens a question)
@ 啦 laa3 = (now / already)
@ 二十 ji6 sap6 = twenty
@ 五十 ng5 sap6 = fifty
@ 一百 jat1 baak3 = one hundred
@ 三點 saam1 dim2 = three o'clock
@ 八點 baat3 dim2 = eight o'clock
@ 七點半 cat1 dim2 bun3 = seven thirty
@ 幾 gei2 = how many / which
@ 鍾唔鍾意 zung1 m4 zung1 ji3 = like or not?
@ 可唔可以 ho2 m4 ho2 ji5 = can or not?
@ 得唔得閒 dak1 m4 dak1 haan4 = free or not?
@ 呢 ni1 = this
@ 睇吓 tai2 haa5 = to have a look

# Start here | How to read the sounds, hear the six tones and count to ten
! Nobody can read a Chinese character the first time they see it, not even native speakers with a new one. Lean on the Jyutping and the sound-alikes, and the characters will start to look familiar on their own.
! You never need to write characters in this course. Every answer is built by tapping.
! Keep Show Jyutping and Sound-alike hints turned on in Progress for as long as they help.
## Reading the sounds
~ Characters carry the meaning | Each Chinese character is one syllable with its own meaning. Its shape gives you almost no clue to how it sounds, so for now you'll read the letters above it instead.
~ Jyutping spells the sound | The letters above each character are Jyutping: Cantonese sounds written in English letters. The number at the end is the tone, the pitch you say it at. Lesson 3 explains the six tones. | 一
~ Sound-alikes get you close | Each new word also comes with a rough English sound-alike, like "yut" for jat1. It is only a starting point. Always tap the speaker and copy what you hear.
~ j sounds like y | In Jyutping the letter j is always an English y. jat1 (one) sounds like "yut" and ji6 (two) sounds like "yee". | 一 二
一 jat1 = one ; one stroke for one
二 ji6 = two ; two strokes for two
~ aa is long, a is short | A double aa is the "ah" in "father", so saam1 (three) is "sahm". A single a is short, like the "u" in "cup": jat1 (one) is "yut". | 三 一
三 saam1 = three ; three strokes for three
四 sei3 = four
~ ng can be a whole word | 五 ng5 has no vowel at all. Make the "ng" sound from the end of "sing" on its own, as a short hum through your nose. | 五
五 ng5 = five
## Letters to watch
~ Endings p, t and k are cut short | When a syllable ends in p, t or k, close your mouth into that sound but don't let any air out. 六 luk6 sounds like "look" stopped just before the k. | 六
六 luk6 = six
~ c is ch, z is j | In Jyutping, c sounds like the ch in "chat" and z sounds like the j in "jam". 七 cat1 sounds like "chut". | 七
七 cat1 = seven
八 baat3 = eight
~ au rhymes with "now" | 九 gau2 sounds like "gow", rhyming with "now". eoi, which you'll meet soon, has no English match: the sound-alikes write it "eui". | 九
九 gau2 = nine
十 sap6 = ten
## The six tones
* tones
~ Pitch changes the word | In English, pitch shows feeling: "really?" goes up at the end. In Cantonese every syllable has its own fixed pitch, and a different pitch makes a different word. si1 means "poem", but si4 means "time".
~ The six tones | Tap each tile to hear the syllable "si" said six ways. Each one is a different word. The lines show how the pitch moves. | tones
~ How to tell them apart | 1 is high and flat, like singing a high note. 2 rises, like a surprised "huh?". 3 is flat at your normal speaking pitch. 4 drops to the bottom of your voice. 5 starts low and rises a little. 6 is low and flat, just under 3.
~ You already know some | saam1 (three) is tone 1, gau2 (nine) is tone 2, sei3 (four) is tone 3, ng5 (five) is tone 5 and ji6 (two) is tone 6. Tap them and listen for the pitch. | 三 九 四 五 二
~ Don't worry about getting them all | Six tones takes everyone weeks to hear reliably. This lesson starts with the easiest pair, high and low, and you can keep training in Practice.

# First words | Greet people and introduce yourself
! Many characters made just for Cantonese have 口 (mouth) on the left, like 唔, 咩 and 呢. It marks words that are spoken more than written.
! Questions keep the normal word order. 你叫咩名? is "you called what name?"
## Hello
你好 nei5 hou2 = hello ; 你 you + 好 good
早晨 zou2 san4 = good morning ; 早 early + 晨 morning
~ Two ways to say thank you | 多謝 thanks someone for a gift or a compliment. 唔該, which is next lesson, thanks someone for a favour or a service, and also means "please" and "excuse me".
多謝 do1 ze6 = thank you ; 多 many + 謝 thanks
拜拜 baai1 baai3 = bye-bye ; borrowed from English
## Being polite
~ 唔 is a hum | 唔 m4 has no vowel. Close your lips and hum low. It means "not", and you'll hear it everywhere. | 唔該
唔該 m4 goi1 = please / excuse me ; 唔 not + 該 should: "I shouldn't (trouble you)"
~ Two vowels English doesn't have | In the sound-alikes, "eu" is the vowel in "fur" said with rounded lips and no r. "ü" is "ee" said with your lips rounded as if for "oo". 對唔住 has both. | 對唔住
對唔住 deoi3 m4 zyu6 = sorry ; literally "can't face (you)"
唔緊要 m4 gan2 jiu3 = it's okay ; 唔 not + 緊要 important
好 hou2 = good / very
> 好 多謝 = Good thank you
> 對唔住 唔該 = Sorry excuse me
## You and me
我 ngo5 = I / me
你 nei5 = you
~ One word for he and she | 佢 keoi5 means both "he" and "she" (and "him" and "her"). You tell which from context. | 佢
佢 keoi5 = he / she
~ No am, is or are | Cantonese verbs never change their form. 係 hai6 covers "am", "is" and "are". | 係
係 hai6 = to be (am, is, are)
~ Building sentences | From here on you'll build sentences from word tiles. Tap a Cantonese word in a sentence to see what it means.
> 我 係 阿明 = I am Ming
> 你 係 阿欣 = You are Yan
> 佢 係 阿明 = He is Ming
> 多謝 你 = Thank you
> 你好 阿欣 = Hello Yan
## What's your name?
叫 giu3 = to be called
咩 me1 = what
名 meng2 = name
朋友 pang4 jau5 = friend
唔係 m4 hai6 = is not ; 唔 not + 係 to be
~ Asking yes or no | Say the verb, then 唔, then the verb again: 你係唔係阿明? is "you are-not-are Ming?", meaning "Are you Ming?"
> 你 叫 咩 名 = What is your name?
> 我 叫 阿欣 = My name is Yan | I am called Yan
> 佢 係 我 朋友 = He is my friend | She is my friend
> 佢 唔係 阿明 = She is not Ming | He is not Ming
> 你 係 唔係 阿明 = Are you Ming?

# Food and drink | Order, eat and say what you want
! Cantonese has no "a" or "the", and nouns don't change for more than one. 飯 can be "rice", "a meal" or "meals".
! 飲茶, "drink tea", is what Hong Kong calls going out for dim sum.
## Eat and drink
食 sik6 = to eat
飲 jam2 = to drink
水 seoi2 = water
飯 faan6 = rice / meal
茶 caa4 = tea
> 我 飲 水 = I drink water
> 佢 食 飯 = He eats rice | She eats rice
> 你 飲 茶 = You drink tea
> 我 食 飯 = I eat rice
## I want
~ Two ways to want | 想 soeng2 is "would like to", and comes before a verb. 要 jiu3 is a plain "want" or "need", and it's how you order. | 想 要
想 soeng2 = want to (do)
要 jiu3 = to want / need
~ Saying no | Put 唔 in front of the verb: 我唔飲咖啡 is "I don't drink coffee". | 唔
唔 m4 = not
咖啡 gaa3 fe1 = coffee ; borrowed from English
奶茶 naai5 caa4 = milk tea ; 奶 milk + 茶 tea
> 我 想 飲 咖啡 = I want to drink coffee
> 我 要 奶茶 = I want milk tea
> 我 唔 飲 咖啡 = I do not drink coffee | I don't drink coffee
> 佢 唔 要 水 = He does not want water | She does not want water
> 你 想 食 咩 = What do you want to eat?
## Yum cha
點心 dim2 sam1 = dim sum ; 點 touch + 心 heart
蝦餃 haa1 gaau2 = shrimp dumpling ; 蝦 shrimp + 餃 dumpling
燒賣 siu1 maai2 = siu mai
叉燒包 caa1 siu1 baau1 = BBQ pork bun ; 叉 fork + 燒 roast + 包 bun
~ 好 before a describing word | 好 means "good", but in front of a describing word it means "very": 好好食 is "very delicious".
好食 hou2 sik6 = delicious ; 好 good + 食 eat
> 點心 好 好食 = Dim sum is very delicious
> 我 想 食 蝦餃 = I want to eat shrimp dumplings
> 燒賣 好 好食 = Siu mai is very delicious
> 我 要 叉燒包 = I want a BBQ pork bun
> 你 食 唔 食 點心 = Do you eat dim sum?
## Hungry?
~ No "am" with describing words | Describing words don't need 係. Say 我好肚餓 ("I very hungry"), not 我係肚餓.
肚餓 tou5 ngo6 = hungry ; 肚 belly + 餓 hungry
口渴 hau2 hot3 = thirsty ; 口 mouth + 渴 thirsty
飽 baau2 = full
呢個 ni1 go3 = this one ; 呢 this + 個 one
嗰個 go2 go3 = that one ; 嗰 that + 個 one
> 我 好 肚餓 = I am very hungry
> 佢 好 口渴 = He is very thirsty | She is very thirsty
> 我 好 飽 = I am very full
> 我 要 呢個 = I want this one
> 嗰個 好 好食 = That one is very delicious
> 呢個 係 咩 = What is this?

# Numbers and money | Count, ask prices and pay
! Numbers above ten stack up: 十一 is 11, 二十 is 20, 二十五 is 25.
## How many?
~ Counter words | A number needs a counter word before the thing it counts. 個 go3 is the everyday one: 三個叉燒包 is "three (counter) BBQ pork buns". | 個
幾多 gei2 do1 = how many / how much ; 幾 how + 多 many
個 go3 = (counter word)
~ Two of something | When counting things, two is 兩 loeng5, not 二: 兩個 is "two of them". | 兩
兩 loeng5 = two (of something)
有 jau5 = to have
冇 mou5 = to not have ; 有 "have" with its insides taken out
> 我 要 兩 個 = I want two
> 我 要 三 個 叉燒包 = I want three BBQ pork buns
> 你 有 幾多 個 = How many do you have?
> 我 冇 水 = I have no water | I do not have water
> 佢 有 五 個 朋友 = He has five friends | She has five friends
## How much is it?
錢 cin2 = money
蚊 man1 = dollars
平 peng4 = cheap
貴 gwai3 = expensive
買 maai5 = to buy
> 呢個 幾多 錢 = How much is this?
> 十 蚊 = Ten dollars
> 五十 蚊 = Fifty dollars
> 呢個 好 貴 = This is very expensive
> 嗰個 好 平 = That one is very cheap
> 我 想 買 呢個 = I want to buy this
> 一百 蚊 好 貴 = One hundred dollars is very expensive

# Family and people | Talk about the people in your life
! Cantonese has separate words for older and younger brothers and sisters, and people use them even as names: you'd call your older sister 姐姐 rather than by her name.
## Parents
媽媽 maa4 maa1 = mom
爸爸 baa4 baa1 = dad
屋企 uk1 kei2 = home / family ; 屋 house + 企 stand
人 jan4 = person
~ Saying whose it is | 嘅 ge3 after a person works like "'s": 我嘅 is "my" or "mine". With family and your home you can drop it: 我媽媽 is "my mom". | 嘅
嘅 ge3 = 's (belonging to)
> 佢 係 我 媽媽 = She is my mom
> 我 嘅 屋企 = My home
> 我 屋企 有 四 個 人 = My family has four people
> 你 爸爸 叫 咩 名 = What is your dad's name?
> 呢個 係 我 嘅 = This is mine
## Brothers and sisters
哥哥 go4 go1 = older brother
姐姐 ze4 ze1 = older sister
細佬 sai3 lou2 = younger brother ; 細 small + 佬 guy
妹妹 mui4 mui2 = younger sister
~ Do you have...? | 有冇 ("have, not have") asks "do you have...?": 你有冇細佬? is "Do you have a younger brother?"
> 我 有 一 個 哥哥 = I have one older brother
> 佢 冇 妹妹 = He does not have a younger sister
> 我 姐姐 叫 阿欣 = My older sister is called Yan
> 你 有 冇 細佬 = Do you have a younger brother?
> 我 有 兩 個 姐姐 = I have two older sisters
## Partners and kids
老公 lou5 gung1 = husband ; 老 old + 公 man
老婆 lou5 po4 = wife ; 老 old + 婆 woman
仔 zai2 = son
女 neoi2 = daughter
男朋友 naam4 pang4 jau5 = boyfriend ; 男 male + 朋友 friend
女朋友 neoi5 pang4 jau5 = girlfriend ; 女 female + 朋友 friend
> 佢 係 我 老婆 = She is my wife
> 佢 係 我 老公 = He is my husband
> 你 有 冇 男朋友 = Do you have a boyfriend?
> 我 有 一 個 仔 = I have one son
> 佢 有 兩 個 女 = He has two daughters | She has two daughters
> 我 女朋友 想 飲 奶茶 = My girlfriend wants to drink milk tea
## Who is that?
邊個 bin1 go3 = who ; 邊 which + 個 one
同事 tung4 si6 = colleague ; 同 same + 事 work
老師 lou5 si1 = teacher
學生 hok6 saang1 = student ; 學 study + 生 one who
~ Also | 都 dou1 means "also", and it goes before the verb: 我都係學生 is "I also am a student". | 都
都 dou1 = also
> 佢 係 邊個 = Who is he? | Who is she?
> 佢 係 我 同事 = He is my colleague | She is my colleague
> 我 係 學生 = I am a student
> 我 媽媽 係 老師 = My mom is a teacher
> 我 都 係 學生 = I am also a student
> 邊個 想 飲 茶 = Who wants to drink tea?

# Asking questions | Where, what, why and when
! Question words stay where the answer would go: 你喺邊度? is literally "You are at where?"
## Where?
邊度 bin1 dou6 = where ; 邊 which + 度 place
~ Same sound, different tone | 係 hai6 means "to be", and 喺 hai2 means "to be at". Only the tone tells them apart, so listen for it: 6 is low and flat, 2 rises. | 係 喺
喺 hai2 = to be at / in
呢度 ni1 dou6 = here ; 呢 this + 度 place
嗰度 go2 dou6 = there ; 嗰 that + 度 place
香港 hoeng1 gong2 = Hong Kong ; 香 fragrant + 港 harbour
廁所 ci3 so2 = toilet ; 廁 toilet + 所 place
> 你 喺 邊度 = Where are you?
> 我 喺 屋企 = I am at home
> 佢 喺 香港 = He is in Hong Kong | She is in Hong Kong
> 廁所 喺 邊度 = Where is the toilet?
> 廁所 喺 嗰度 = The toilet is there
> 我 係 香港 人 = I am from Hong Kong
## What?
乜嘢 mat1 je5 = what (full form) ; 乜 what + 嘢 thing
嘢 je5 = thing / stuff
做 zou6 = to do
知 zi1 = to know (a fact)
> 你 做 乜嘢 = What do you do?
> 呢個 係 乜嘢 = What is this?
> 我 唔 知 = I do not know | I don't know
> 你 想 買 乜嘢 = What do you want to buy?
> 我 想 食 嘢 = I want to eat something
> 你 知 唔 知 = Do you know?
## Why and when
點解 dim2 gaai2 = why ; 點 how + 解 explain
因為 jan1 wai6 = because
幾時 gei2 si4 = when ; 幾 which + 時 time
點 dim2 = how
咁 gam3 = so (that much)
> 點解 你 唔 食 = Why are you not eating?
> 因為 我 好 飽 = Because I am very full
> 你 幾時 食 飯 = When do you eat?
> 點解 咁 貴 = Why is it so expensive?
> 呢個 點 食 = How do you eat this?
> 你 幾時 喺 屋企 = When are you at home?
## Yes, no, maybe
啱 ngaam1 = correct
得 dak1 = okay / can
可能 ho2 nang4 = maybe ; 可 can + 能 able
梗係 gang2 hai6 = of course ; 梗 surely + 係 is
> 你 啱 = You are correct
> 得 唔 得 = Is it okay?
> 呢個 唔 得 = This is not okay
> 梗係 得 = Of course it is okay
> 佢 可能 喺 屋企 = Maybe he is at home | Maybe she is at home

# Getting around | Go places and follow directions
! On a minibus, call out 呢度落車唔該 when you want to get off.
## Come and go
去 heoi3 = to go
嚟 lei4 = to come
返 faan1 = to go back
行 haang4 = to walk
> 我 去 香港 = I am going to Hong Kong
> 你 去 邊度 = Where are you going?
> 我 返 屋企 = I am going home
> 佢 幾時 嚟 = When is he coming? | When is she coming?
> 嚟 呢度 = Come here
> 我 行 返 屋企 = I walk home
## Transport
搭 daap3 = to take (transport)
~ Taking transport | 搭 daap3 is "take" for any kind of transport: 搭地鐵, 搭巴士, 搭的士. | 搭
地鐵 dei6 tit3 = subway (MTR) ; 地 ground + 鐵 iron
巴士 baa1 si2 = bus ; borrowed from English
的士 dik1 si2 = taxi ; borrowed from English
車 ce1 = car
> 我 搭 地鐵 = I take the subway
> 佢 搭 巴士 返 屋企 = He takes the bus home | She takes the bus home
> 我 想 搭 的士 = I want to take a taxi
> 你 有 冇 車 = Do you have a car?
> 搭 的士 好 貴 = Taking a taxi is very expensive
## Directions
左 zo2 = left side
右 jau6 = right side
直行 zik6 haang4 = go straight ; 直 straight + 行 walk
轉 zyun3 = to turn
站 zaam6 = station / stop
> 轉 左 = Turn left
> 轉 右 = Turn right
> 地鐵 站 喺 邊度 = Where is the subway station?
> 巴士 站 喺 嗰度 = The bus stop is there
> 直行 轉 右 = Go straight then turn right
## Near and far
遠 jyun5 = far
近 kan5 = near
落車 lok6 ce1 = to get off ; 落 get down + 車 vehicle
到 dou3 = to arrive
未 mei6 = not yet
> 地鐵 站 遠 唔 遠 = Is the subway station far?
> 我 屋企 好 近 = My home is very near
> 我 想 落車 = I want to get off
> 我 到 啦 = I have arrived
> 佢 未 到 = He has not arrived yet | She has not arrived yet
> 香港 好 遠 = Hong Kong is very far
> 呢度 落車 唔該 = Get off here please

# Time and days | Say when things happen
! Weekdays are 星期 plus a number: 星期一 Monday through 星期六 Saturday. Sunday is 星期日.
## Today and tomorrow
~ When comes first | Time words go before the verb, never at the end: 我聽日去 is "I tomorrow go".
今日 gam1 jat6 = today ; 今 this + 日 day
聽日 ting1 jat6 = tomorrow
尋日 cam4 jat6 = yesterday
而家 ji4 gaa1 = now
~ Didn't | 冇 before a verb means "didn't": 尋日我冇食飯 is "I didn't eat yesterday". | 冇
> 今日 我 喺 屋企 = Today I am at home
> 我 聽日 去 香港 = I am going to Hong Kong tomorrow
> 你 而家 喺 邊度 = Where are you now?
> 佢 聽日 嚟 = He is coming tomorrow | She is coming tomorrow
> 尋日 我 冇 食 飯 = I did not eat yesterday
## Telling time
幾點 gei2 dim2 = what time ; 幾 which + 點 o'clock
點鐘 dim2 zung1 = o'clock ; 點 point + 鐘 clock
半 bun3 = half
時間 si4 gaan3 = time
> 而家 幾點 = What time is it now?
> 而家 三點 = It is three o'clock now
> 我 八點 食 飯 = I eat at eight o'clock
> 我 冇 時間 = I have no time | I do not have time
> 你 幾點 返 屋企 = What time do you go home?
> 而家 七點半 = It is seven thirty now
## Morning to night
朝早 ziu1 zou2 = morning ; 朝 morning + 早 early
下晝 haa6 zau3 = afternoon ; 下 after + 晝 midday
夜晚 je6 maan5 = night ; 夜 night + 晚 evening
今晚 gam1 maan5 = tonight ; 今 this + 晚 evening
> 我 朝早 飲 咖啡 = I drink coffee in the morning
> 今晚 食 咩 = What are we eating tonight?
> 佢 下晝 喺 屋企 = He is at home in the afternoon | She is at home in the afternoon
> 我 夜晚 唔 飲 茶 = I do not drink tea at night
> 今晚 我 想 食 點心 = Tonight I want to eat dim sum
## Days of the week
星期一 sing1 kei4 jat1 = Monday ; 星期 week + 一 one
星期五 sing1 kei4 ng5 = Friday ; 星期 week + 五 five
星期六 sing1 kei4 luk6 = Saturday ; 星期 week + 六 six
星期日 sing1 kei4 jat6 = Sunday ; 星期 week + 日 sun
每日 mui5 jat6 = every day ; 每 every + 日 day
> 今日 係 星期一 = Today is Monday
> 聽日 係 星期六 = Tomorrow is Saturday
> 我 星期日 去 飲 茶 = I go to drink tea on Sunday
> 我 每日 飲 咖啡 = I drink coffee every day
> 星期五 你 去 邊度 = Where are you going on Friday?

# Feelings and descriptions | Say how you are and what things are like
! Adjectives don't need 係. Say 我好攰, not 我係攰.
## How are you?
~ How are you? | 你點呀? ("you how?") is the everyday "How are you?". 呀 at the end just makes it sound softer.
開心 hoi1 sam1 = happy ; 開 open + 心 heart
攰 gui6 = tired
忙 mong4 = busy
幾好 gei2 hou2 = pretty good ; 幾 quite + 好 good
> 你 點 呀 = How are you?
> 我 幾好 = I am pretty good
> 我 好 開心 = I am very happy
> 佢 今日 好 攰 = He is very tired today | She is very tired today
> 你 忙 唔 忙 = Are you busy?
> 我 今日 唔 忙 = I am not busy today
## Hot and cold
熱 jit6 = hot
凍 dung3 = cold
天氣 tin1 hei3 = weather ; 天 sky + 氣 air
落雨 lok6 jyu5 = to rain ; 落 fall + 雨 rain
> 今日 好 熱 = It is very hot today | Today is very hot
> 香港 好 熱 = Hong Kong is very hot
> 今日 天氣 好 好 = The weather is very good today
> 今日 落雨 = It is raining today
> 我 想 飲 凍 奶茶 = I want to drink cold milk tea
> 你 凍 唔 凍 = Are you cold?
## Describing things
大 daai6 = big
細 sai3 = small
靚 leng3 = pretty
新 san1 = new
舊 gau6 = old (things)
> 你 屋企 好 大 = Your home is very big
> 呢個 好 靚 = This is very pretty
> 我 嘅 車 好 舊 = My car is very old
> 佢 買 新 車 = He is buying a new car | She is buying a new car
> 嗰個 好 細 = That one is very small
> 我 要 大 嘅 = I want the big one
## Likes
鍾意 zung1 ji3 = to like
最 zeoi3 = most
太 taai3 = too (much)
好玩 hou2 waan2 = fun ; 好 good + 玩 play
> 我 鍾意 你 = I like you
> 我 最 鍾意 食 點心 = I like eating dim sum the most
> 呢個 太 貴 = This is too expensive
> 香港 好 好玩 = Hong Kong is very fun
> 你 鍾唔鍾意 飲 咖啡 = Do you like drinking coffee?
> 我 唔 鍾意 落雨 = I do not like rain

# Daily life | Work, home and free time
## Work and school
返工 faan1 gung1 = to go to work ; 返 go back + 工 work
放工 fong3 gung1 = to finish work ; 放 let go + 工 work
返學 faan1 hok6 = to go to school ; 返 go back + 學 school
公司 gung1 si1 = office / company
做嘢 zou6 je5 = to work ; 做 do + 嘢 stuff
唔使 m4 sai2 = no need to ; 唔 not + 使 need
> 我 每日 返工 = I go to work every day
> 你 幾點 放工 = What time do you finish work?
> 佢 喺 公司 = He is at the office | She is at the office
> 我 細佬 聽日 返學 = My younger brother goes to school tomorrow
> 我 今日 唔使 返工 = I do not need to go to work today
> 你 喺 邊度 做嘢 = Where do you work?
## At home
瞓覺 fan3 gaau3 = to sleep
起身 hei2 san1 = to get up ; 起 rise + 身 body
沖涼 cung1 loeng4 = to shower ; 沖 rinse + 涼 cool
煮飯 zyu2 faan6 = to cook ; 煮 cook + 飯 rice
> 我 想 瞓覺 = I want to sleep
> 你 幾點 起身 = What time do you get up?
> 我 夜晚 沖涼 = I shower at night
> 今晚 邊個 煮飯 = Who is cooking tonight?
> 我 好 攰 想 瞓覺 = I am very tired I want to sleep
## Free time
睇 tai2 = to watch / read
聽 teng1 = to listen
電視 din6 si6 = TV ; 電 electric + 視 view
戲 hei3 = movie
歌 go1 = song
書 syu1 = book
> 我 鍾意 睇 戲 = I like watching movies
> 佢 喺 屋企 睇 電視 = He watches TV at home | She watches TV at home
> 我 每日 聽 歌 = I listen to songs every day
> 你 鍾唔鍾意 睇 書 = Do you like reading books?
> 今晚 我 想 睇 戲 = Tonight I want to watch a movie
## We and they
~ More than one person | 哋 dei6 after 我, 你 or 佢 makes it plural: 我哋 we, 你哋 you all, 佢哋 they.
我哋 ngo5 dei6 = we / us ; 我 I + 哋 (more than one)
你哋 nei5 dei6 = you all ; 你 you + 哋 (more than one)
佢哋 keoi5 dei6 = they ; 佢 he/she + 哋 (more than one)
一齊 jat1 cai4 = together
~ And, with | 同 means both "and" and "with": 我同你 is "you and I" or "me with you". | 同
同 tung4 = and / with
> 我哋 一齊 食 飯 = We eat together
> 佢哋 係 我 同事 = They are my colleagues
> 你哋 去 邊度 = Where are you all going?
> 我 同 朋友 去 睇 戲 = I am going to watch a movie with a friend
> 我 同 你 一齊 去 = I will go with you
> 佢哋 聽日 嚟 香港 = They are coming to Hong Kong tomorrow

# Speaking Cantonese | Talk about the language and ask for help with it
! 唔該講慢啲 ("please speak slower") is the most useful sentence you will learn here.
## Languages
講 gong2 = to speak
廣東話 gwong2 dung1 waa2 = Cantonese ; 廣東 Guangdong + 話 speech
英文 jing1 man2 = English ; 英 England + 文 writing
中文 zung1 man2 = Chinese ; 中 China + 文 writing
~ Knowing how | 識 sik1 means you know how to do something, or that you know a person: 我識講廣東話 is "I can speak Cantonese". | 識
識 sik1 = to know how to
> 我 識 講 廣東話 = I can speak Cantonese
> 你 識 唔 識 講 英文 = Can you speak English?
> 佢 唔 識 中文 = He does not know Chinese | She does not know Chinese
> 我 想 講 廣東話 = I want to speak Cantonese
> 我 識 佢 = I know him | I know her
## Learning
學 hok6 = to learn
少少 siu2 siu2 = a little ; 少 few, said twice
明 ming4 = to understand
難 naan4 = difficult
易 ji6 = easy
> 我 學 廣東話 = I am learning Cantonese
> 我 識 少少 廣東話 = I know a little Cantonese
> 我 唔 明 = I do not understand | I don't understand
> 廣東話 好 難 = Cantonese is very difficult
> 你 明 唔 明 = Do you understand?
> 英文 好 易 = English is very easy
## Say it again
再 zoi3 = again
一次 jat1 ci3 = once ; 一 one + 次 time
慢 maan6 = slow
快 faai3 = fast
~ A bit more | 啲 di1 after a describing word means "a bit more": 慢啲 is "slower" and 快啲 is "faster". | 啲
啲 di1 = a bit more
> 唔該 再 講 一次 = Please say it once again
> 唔該 講 慢 啲 = Please speak slower
> 你 講 得 好 快 = You speak very fast
> 快 啲 = Hurry up
> 我 講 得 好 慢 = I speak very slowly
## Asking a tutor
問 man6 = to ask
問題 man6 tai4 = question / problem ; 問 ask + 題 topic
意思 ji3 si1 = meaning
字 zi6 = word / character
用 jung6 = to use
> 我 想 問 你 = I want to ask you
> 我 有 問題 = I have a question
> 冇 問題 = No problem
> 呢個 字 點 講 = How do you say this word?
> 呢個 係 咩 意思 = What does this mean?
> 廣東話 點 講 = How do you say it in Cantonese?

# Done, doing, will | Talk about past, present and future
! 你食咗飯未呀? ("Have you eaten yet?") is also a friendly way to say hello.
## Already done
~ Verbs never change | Instead of "eat, ate, eaten", Cantonese adds a small word after the verb. 咗 zo2 means the action is done: 我食咗飯 is "I have eaten". | 咗
咗 zo2 = (action completed)
已經 ji5 ging1 = already
啱啱 ngaam1 ngaam1 = just now
走 zau2 = to leave
完 jyun4 = to finish
~ Yet? | 未 at the end of a sentence asks "yet?": 你食咗飯未? is "Have you eaten yet?" | 未
> 我 食 咗 飯 = I have eaten
> 你 食 咗 飯 未 = Have you eaten yet?
> 佢 已經 走 咗 = He has already left | She has already left
> 我 啱啱 到 = I just arrived
> 我 買 咗 新 車 = I bought a new car
> 我 做 完 啦 = I am done
> 我 未 食 飯 = I have not eaten yet
## Doing now
~ In the middle of it | 緊 gan2 after a verb means it's happening right now, like "-ing": 我食緊飯 is "I am eating". | 緊
緊 gan2 = (action in progress)
等 dang2 = to wait
諗 nam2 = to think
搵 wan2 = to look for
等陣 dang2 zan6 = wait a moment ; 等 wait + 陣 moment
> 我 食 緊 飯 = I am eating
> 你 做 緊 乜嘢 = What are you doing?
> 我 等 緊 你 = I am waiting for you
> 佢 搵 緊 你 = He is looking for you | She is looking for you
> 我 諗 緊 = I am thinking
> 等陣 我 嚟 緊 = Wait a moment I am coming
## Been there
~ Ever done it | 過 gwo3 after a verb means you have done it at some point: 我去過香港 is "I have been to Hong Kong". | 過
過 gwo3 = (have done before)
日本 jat6 bun2 = Japan ; 日 sun + 本 origin
試 si3 = to try
見 gin3 = to see / meet
> 我 去 過 香港 = I have been to Hong Kong
> 你 去 過 日本 未 = Have you been to Japan?
> 我 未 試 過 = I have never tried it
> 我 食 過 蝦餃 = I have eaten shrimp dumplings before
> 我 見 過 佢 = I have met him before | I have met her before
> 你 試 咗 未 = Have you tried it yet?
## Will and can
會 wui5 = will
可以 ho2 ji5 = can / may
應該 jing1 goi1 = should
一定 jat1 ding6 = definitely ; 一 one + 定 settled
> 我 聽日 會 去 = I will go tomorrow
> 你 可以 搭 巴士 = You can take the bus
> 我 可唔可以 試 = Can I try?
> 你 應該 瞓覺 = You should sleep
> 我 一定 會 嚟 = I will definitely come
> 聽日 會 落雨 = It will rain tomorrow

# Eating out | Get a table, order and pay
! 茶餐廳 are Hong Kong's fast, loud, all-day diners. Staff will ask 幾位呀? ("How many?") as you walk in.
! 少甜 ("less sweet") is a real ordering phrase for drinks. So is 走冰, "no ice".
## At the diner
茶餐廳 caa4 caan1 teng1 = diner ; 茶 tea + 餐廳 restaurant
餐廳 caan1 teng1 = restaurant ; 餐 meal + 廳 hall
位 wai2 = seat / (polite counter for people)
餐牌 caan1 paai2 = menu ; 餐 meal + 牌 board
嗌 aai3 = to order (food)
> 我哋 去 茶餐廳 = We are going to the diner
> 幾 位 呀 = How many people?
> 兩 位 唔該 = Two people please
> 唔該 餐牌 = The menu please
> 你 想 嗌 咩 = What do you want to order?
> 呢度 有 冇 位 = Are there seats here?
## Ordering
凍檸茶 dung3 ling2 caa4 = iced lemon tea ; 凍 cold + 檸 lemon + 茶 tea
菠蘿包 bo1 lo4 baau1 = pineapple bun ; 菠蘿 pineapple + 包 bun (named for its crackly top, there's no pineapple)
蛋撻 daan6 taat1 = egg tart ; 蛋 egg + 撻 tart
杯 bui1 = cup / glass
外賣 ngoi6 maai6 = takeaway ; 外 outside + 賣 sell
> 我 要 一 杯 凍檸茶 = I want a cup of iced lemon tea
> 一 個 菠蘿包 唔該 = One pineapple bun please
> 我 想 要 兩 個 蛋撻 = I would like two egg tarts
> 外賣 唔該 = Takeaway please
> 我 喺 呢度 食 = I am eating here
> 蛋撻 好 好食 = Egg tarts are very delicious
## Tastes
辣 laat6 = spicy
甜 tim4 = sweet
鹹 haam4 = salty
少 siu2 = less / few
多 do1 = more / many
> 我 唔 食 辣 = I do not eat spicy food
> 呢個 太 甜 = This is too sweet
> 少 甜 唔該 = Less sweet please
> 呢個 辣 唔 辣 = Is this spicy?
> 太 鹹 啦 = It is too salty
> 呢度 好 多 人 = There are a lot of people here
## The bill
埋單 maai4 daan1 = the bill ; 埋 settle + 單 bill
俾 bei2 = to give / pay
信用卡 seon3 jung6 kaat1 = credit card ; 信用 credit + 卡 card
現金 jin6 gam1 = cash ; 現 ready + 金 gold
八達通 baat3 daat6 tung1 = Octopus card ; 八 eight + 達 reach + 通 through: "goes everywhere"
> 埋單 唔該 = The bill please
> 可唔可以 用 信用卡 = Can I use a credit card?
> 我 俾 現金 = I will pay cash
> 我 用 八達通 = I will use my Octopus card
> 唔該 俾 我 水 = Please give me water

# Shopping and plans | Buy things and meet up with friends
! 我睇吓先 ("I'll look first") is the polite way to keep a shopkeeper at bay.
## Shopping
買嘢 maai5 je5 = to go shopping ; 買 buy + 嘢 stuff
舖頭 pou3 tau2 = shop
衫 saam1 = top / clothes
鞋 haai4 = shoes
~ A counter for clothes | Clothes take their own counter word, 件 gin6, instead of 個: 呢件衫 is "this (counter) top". | 件
件 gin6 = (counter for clothes)
> 我 想 去 買嘢 = I want to go shopping
> 呢 件 衫 好 靚 = This top is very pretty
> 呢 件 衫 幾多 錢 = How much is this top?
> 嗰度 有 好 多 舖頭 = There are a lot of shops there
> 我 想 買 鞋 = I want to buy shoes
> 可唔可以 試 呢 件 = Can I try this one on?
## Bargaining
碼 maa5 = size
收 sau1 = to accept
袋 doi2 = bag
淨係 zing6 hai6 = only / just
先 sin1 = first
> 可唔可以 平 啲 = Can it be cheaper?
> 有 冇 大 碼 = Do you have a large size?
> 你哋 收 唔 收 信用卡 = Do you accept credit cards?
> 我 唔使 袋 = I do not need a bag
> 我 淨係 睇吓 = I am just looking
> 我 睇吓 先 = I will look first
## Making plans
得閒 dak1 haan4 = free (not busy) ; 得 have + 閒 spare time
行街 haang4 gaai1 = to go out strolling ; 行 walk + 街 street
玩 waan2 = to play / hang out
下次 haa6 ci3 = next time ; 下 next + 次 time
約 joek3 = to arrange to meet
> 你 聽日 得唔得閒 = Are you free tomorrow?
> 我 星期六 得閒 = I am free on Saturday
> 我哋 一齊 去 行街 = We are going out strolling together
> 下次 再 玩 = Hang out again next time
> 下次 見 = See you next time
> 我 今晚 唔 得閒 = I am not free tonight
> 我哋 約 星期日 = We are meeting on Sunday
## Small talk
最近 zeoi3 gan6 = lately ; 最 most + 近 near
放假 fong3 gaa3 = to be on holiday ; 放 let go + 假 holiday
旅行 leoi5 hang4 = to travel
好耐 hou2 noi6 = a long time ; 好 very + 耐 long
真係 zan1 hai6 = really ; 真 true + 係 is
> 好耐 冇 見 = Long time no see
> 你 最近 點 呀 = How have you been lately?
> 我 最近 好 忙 = I have been very busy lately
> 我 聽日 放假 = I am on holiday tomorrow
> 我 想 去 日本 旅行 = I want to travel to Japan
> 真係 好 好玩 = It is really fun
> 你 幾時 返 嚟 = When are you coming back?

# Help and goodbyes | Handle trouble and part on good terms
! 唔見咗 ("not see -ed") is how you say you lost something.
! 救命 is for real emergencies. For everyday help, say 唔該幫手.
## Asking for help
幫 bong1 = to help
幫手 bong1 sau2 = to lend a hand ; 幫 help + 手 hand
請問 cing2 man6 = may I ask ; 請 please + 問 ask
電話 din6 waa2 = phone ; 電 electric + 話 speech
銀包 ngan4 baau1 = wallet ; 銀 silver + 包 bag
> 你 可唔可以 幫 我 = Can you help me?
> 唔該 幫手 = Please lend a hand
> 請問 廁所 喺 邊度 = May I ask where is the toilet?
> 我 唔 見 咗 銀包 = I lost my wallet
> 我 嘅 電話 喺 邊度 = Where is my phone?
> 我 搵 緊 我 嘅 銀包 = I am looking for my wallet
## Not feeling well
唔舒服 m4 syu1 fuk6 = unwell ; 唔 not + 舒服 comfortable
痛 tung3 = to hurt
頭 tau4 = head
醫生 ji1 sang1 = doctor
藥 joek6 = medicine
> 我 唔舒服 = I feel unwell
> 我 頭 痛 = My head hurts
> 我 要 睇 醫生 = I need to see a doctor
> 你 食 咗 藥 未 = Have you taken medicine yet?
> 邊度 痛 = Where does it hurt?
> 我 想 買 藥 = I want to buy medicine
## Careful
小心 siu2 sam1 = careful ; 小 small + 心 heart
救命 gau3 meng6 = help! (emergency) ; 救 save + 命 life
報警 bou3 ging2 = to call the police ; 報 report + 警 police
危險 ngai4 him2 = dangerous
冇事 mou5 si6 = fine / unharmed ; 冇 no + 事 matter
> 小心 啲 = Be careful
> 呢度 好 危險 = It is very dangerous here
> 我 冇事 = I am fine
> 唔該 幫 我 報警 = Please help me call the police
> 你 冇事 啦 = You are fine now
## Goodbyes
再見 zoi3 gin3 = goodbye ; 再 again + 見 see
遲啲 ci4 di1 = later ; 遲 late + 啲 a bit
早唞 zou2 tau2 = good night ; 早 early + 唞 rest
加油 gaa1 jau2 = keep it up ; 加 add + 油 fuel
恭喜 gung1 hei2 = congratulations
生日快樂 saang1 jat6 faai3 lok6 = happy birthday ; 生日 birthday + 快樂 happy
> 聽日 見 = See you tomorrow
> 遲啲 見 = See you later
> 早唞 聽日 見 = Good night see you tomorrow
> 恭喜 你 = Congratulations
> 加油 你 一定 得 = Keep it up you can definitely do it
> 阿明 生日快樂 = Happy birthday Ming
`;
