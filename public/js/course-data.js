// CantoLingo course content.
//
// Format (one item per line):
//   @ 字 jyut6 ping3 = gloss          helper word (names, particles) - never taught as a card
//   # Unit title | one-line description
//   ! A tip shown in the unit guide
//   ## Lesson title
//   字 jyut6 ping3 = meaning          a new word for the lesson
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

# First words | Greet people and introduce yourself
! Cantonese has six tones. The number at the end of each syllable (nei5 hou2) is its tone. Try the tone trainer in Practice to tune your ear.
! 多謝 thanks someone for a gift or a compliment. 唔該 thanks someone for a favour or service, and also means "please" and "excuse me".
! There is no "am / is / are" change in Cantonese. 係 covers all three.
## Hello
你好 nei5 hou2 = hello
早晨 zou2 san4 = good morning
多謝 do1 ze6 = thank you
拜拜 baai1 baai3 = bye-bye
## Being polite
唔該 m4 goi1 = please / excuse me
對唔住 deoi3 m4 zyu6 = sorry
唔緊要 m4 gan2 jiu3 = it's okay
好 hou2 = good / very
> 好 多謝 = Good thank you
> 對唔住 唔該 = Sorry excuse me
## You and me
我 ngo5 = I / me
你 nei5 = you
佢 keoi5 = he / she
係 hai6 = to be (am, is, are)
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
唔係 m4 hai6 = is not
> 你 叫 咩 名 = What is your name?
> 我 叫 阿欣 = My name is Yan | I am called Yan
> 佢 係 我 朋友 = He is my friend | She is my friend
> 佢 唔係 阿明 = She is not Ming | He is not Ming
> 你 係 唔係 阿明 = Are you Ming?

# Food and drink | Order, eat and say what you want
! To make something negative, put 唔 in front of the verb: 我唔飲咖啡, "I don't drink coffee".
! Verb + 唔 + verb makes a yes/no question: 你食唔食點心? "Do you eat dim sum?"
! 好 before an adjective means "very": 好好食, "very delicious".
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
想 soeng2 = want to (do)
要 jiu3 = to want / need
唔 m4 = not
咖啡 gaa3 fe1 = coffee
奶茶 naai5 caa4 = milk tea
> 我 想 飲 咖啡 = I want to drink coffee
> 我 要 奶茶 = I want milk tea
> 我 唔 飲 咖啡 = I do not drink coffee | I don't drink coffee
> 佢 唔 要 水 = He does not want water | She does not want water
> 你 想 食 咩 = What do you want to eat?
## Yum cha
點心 dim2 sam1 = dim sum
蝦餃 haa1 gaau2 = shrimp dumpling
燒賣 siu1 maai2 = siu mai
叉燒包 caa1 siu1 baau1 = BBQ pork bun
好食 hou2 sik6 = delicious
> 點心 好 好食 = Dim sum is very delicious
> 我 想 食 蝦餃 = I want to eat shrimp dumplings
> 燒賣 好 好食 = Siu mai is very delicious
> 我 要 叉燒包 = I want a BBQ pork bun
> 你 食 唔 食 點心 = Do you eat dim sum?
## Hungry?
肚餓 tou5 ngo6 = hungry
口渴 hau2 hot3 = thirsty
飽 baau2 = full
呢個 ni1 go3 = this one
嗰個 go2 go3 = that one
> 我 好 肚餓 = I am very hungry
> 佢 好 口渴 = He is very thirsty | She is very thirsty
> 我 好 飽 = I am very full
> 我 要 呢個 = I want this one
> 嗰個 好 好食 = That one is very delicious
> 呢個 係 咩 = What is this?

# Numbers and money | Count, ask prices and pay
! Numbers above ten stack up: 十一 is 11, 二十 is 20, 二十五 is 25.
! Use 兩 instead of 二 when counting things: 兩個, "two of them".
! Most nouns need a counter word after the number. 個 is the everyday one.
## One to five
一 jat1 = one
二 ji6 = two
三 saam1 = three
四 sei3 = four
五 ng5 = five
## Six to ten
六 luk6 = six
七 cat1 = seven
八 baat3 = eight
九 gau2 = nine
十 sap6 = ten
## How many?
幾多 gei2 do1 = how many / how much
個 go3 = (counter word)
兩 loeng5 = two (of something)
有 jau5 = to have
冇 mou5 = to not have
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
! With family and close friends you can drop 嘅: 我媽媽, "my mom".
! 有冇 asks "do you have...?": 你有冇細佬?
## Parents
媽媽 maa4 maa1 = mom
爸爸 baa4 baa1 = dad
屋企 uk1 kei2 = home / family
人 jan4 = person
嘅 ge3 = 's (belonging to)
> 佢 係 我 媽媽 = She is my mom
> 我 嘅 屋企 = My home
> 我 屋企 有 四 個 人 = My family has four people
> 你 爸爸 叫 咩 名 = What is your dad's name?
> 呢個 係 我 嘅 = This is mine
## Brothers and sisters
哥哥 go4 go1 = older brother
姐姐 ze4 ze1 = older sister
細佬 sai3 lou2 = younger brother
妹妹 mui4 mui2 = younger sister
> 我 有 一 個 哥哥 = I have one older brother
> 佢 冇 妹妹 = He does not have a younger sister
> 我 姐姐 叫 阿欣 = My older sister is called Yan
> 你 有 冇 細佬 = Do you have a younger brother?
> 我 有 兩 個 姐姐 = I have two older sisters
## Partners and kids
老公 lou5 gung1 = husband
老婆 lou5 po4 = wife
仔 zai2 = son
女 neoi2 = daughter
男朋友 naam4 pang4 jau5 = boyfriend
女朋友 neoi5 pang4 jau5 = girlfriend
> 佢 係 我 老婆 = She is my wife
> 佢 係 我 老公 = He is my husband
> 你 有 冇 男朋友 = Do you have a boyfriend?
> 我 有 一 個 仔 = I have one son
> 佢 有 兩 個 女 = He has two daughters | She has two daughters
> 我 女朋友 想 飲 奶茶 = My girlfriend wants to drink milk tea
## Who is that?
邊個 bin1 go3 = who
同事 tung4 si6 = colleague
老師 lou5 si1 = teacher
學生 hok6 saang1 = student
都 dou1 = also
> 佢 係 邊個 = Who is he? | Who is she?
> 佢 係 我 同事 = He is my colleague | She is my colleague
> 我 係 學生 = I am a student
> 我 媽媽 係 老師 = My mom is a teacher
> 我 都 係 學生 = I am also a student
> 邊個 想 飲 茶 = Who wants to drink tea?

# Asking questions | Where, what, why and when
! Question words stay where the answer would go: 你喺邊度? is literally "You are at where?"
! 係 (hai6) means "to be". 喺 (hai2) means "to be at". Listen for the tone.
## Where?
邊度 bin1 dou6 = where
喺 hai2 = to be at / in
呢度 ni1 dou6 = here
嗰度 go2 dou6 = there
香港 hoeng1 gong2 = Hong Kong
廁所 ci3 so2 = toilet
> 你 喺 邊度 = Where are you?
> 我 喺 屋企 = I am at home
> 佢 喺 香港 = He is in Hong Kong | She is in Hong Kong
> 廁所 喺 邊度 = Where is the toilet?
> 廁所 喺 嗰度 = The toilet is there
> 我 係 香港 人 = I am from Hong Kong
## What?
乜嘢 mat1 je5 = what (full form)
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
點解 dim2 gaai2 = why
因為 jan1 wai6 = because
幾時 gei2 si4 = when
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
可能 ho2 nang4 = maybe
梗係 gang2 hai6 = of course
> 你 啱 = You are correct
> 得 唔 得 = Is it okay?
> 呢個 唔 得 = This is not okay
> 梗係 得 = Of course it is okay
> 佢 可能 喺 屋企 = Maybe he is at home | Maybe she is at home

# Getting around | Go places and follow directions
! 搭 is "take" for any transport: 搭地鐵, 搭巴士, 搭的士.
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
地鐵 dei6 tit3 = subway (MTR)
巴士 baa1 si2 = bus
的士 dik1 si2 = taxi
車 ce1 = car
> 我 搭 地鐵 = I take the subway
> 佢 搭 巴士 返 屋企 = He takes the bus home | She takes the bus home
> 我 想 搭 的士 = I want to take a taxi
> 你 有 冇 車 = Do you have a car?
> 搭 的士 好 貴 = Taking a taxi is very expensive
## Directions
左 zo2 = left side
右 jau6 = right side
直行 zik6 haang4 = go straight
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
落車 lok6 ce1 = to get off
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
! Time words go before the verb: 我聽日去, "I tomorrow go".
! 冇 before a verb means "didn't": 尋日我冇食飯, "I didn't eat yesterday".
! Weekdays are 星期 plus a number: 星期一 Monday through 星期六 Saturday. Sunday is 星期日.
## Today and tomorrow
今日 gam1 jat6 = today
聽日 ting1 jat6 = tomorrow
尋日 cam4 jat6 = yesterday
而家 ji4 gaa1 = now
> 今日 我 喺 屋企 = Today I am at home
> 我 聽日 去 香港 = I am going to Hong Kong tomorrow
> 你 而家 喺 邊度 = Where are you now?
> 佢 聽日 嚟 = He is coming tomorrow | She is coming tomorrow
> 尋日 我 冇 食 飯 = I did not eat yesterday
## Telling time
幾點 gei2 dim2 = what time
點鐘 dim2 zung1 = o'clock
半 bun3 = half
時間 si4 gaan3 = time
> 而家 幾點 = What time is it now?
> 而家 三點 = It is three o'clock now
> 我 八點 食 飯 = I eat at eight o'clock
> 我 冇 時間 = I have no time | I do not have time
> 你 幾點 返 屋企 = What time do you go home?
> 而家 七點半 = It is seven thirty now
## Morning to night
朝早 ziu1 zou2 = morning
下晝 haa6 zau3 = afternoon
夜晚 je6 maan5 = night
今晚 gam1 maan5 = tonight
> 我 朝早 飲 咖啡 = I drink coffee in the morning
> 今晚 食 咩 = What are we eating tonight?
> 佢 下晝 喺 屋企 = He is at home in the afternoon | She is at home in the afternoon
> 我 夜晚 唔 飲 茶 = I do not drink tea at night
> 今晚 我 想 食 點心 = Tonight I want to eat dim sum
## Days of the week
星期一 sing1 kei4 jat1 = Monday
星期五 sing1 kei4 ng5 = Friday
星期六 sing1 kei4 luk6 = Saturday
星期日 sing1 kei4 jat6 = Sunday
每日 mui5 jat6 = every day
> 今日 係 星期一 = Today is Monday
> 聽日 係 星期六 = Tomorrow is Saturday
> 我 星期日 去 飲 茶 = I go to drink tea on Sunday
> 我 每日 飲 咖啡 = I drink coffee every day
> 星期五 你 去 邊度 = Where are you going on Friday?

# Feelings and descriptions | Say how you are and what things are like
! Adjectives don't need 係. Say 我好攰, not 我係攰.
! 你點呀? is the everyday "How are you?"
## How are you?
開心 hoi1 sam1 = happy
攰 gui6 = tired
忙 mong4 = busy
幾好 gei2 hou2 = pretty good
> 你 點 呀 = How are you?
> 我 幾好 = I am pretty good
> 我 好 開心 = I am very happy
> 佢 今日 好 攰 = He is very tired today | She is very tired today
> 你 忙 唔 忙 = Are you busy?
> 我 今日 唔 忙 = I am not busy today
## Hot and cold
熱 jit6 = hot
凍 dung3 = cold
天氣 tin1 hei3 = weather
落雨 lok6 jyu5 = to rain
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
好玩 hou2 waan2 = fun
> 我 鍾意 你 = I like you
> 我 最 鍾意 食 點心 = I like eating dim sum the most
> 呢個 太 貴 = This is too expensive
> 香港 好 好玩 = Hong Kong is very fun
> 你 鍾唔鍾意 飲 咖啡 = Do you like drinking coffee?
> 我 唔 鍾意 落雨 = I do not like rain

# Daily life | Work, home and free time
! 哋 makes a pronoun plural: 我哋 we, 你哋 you all, 佢哋 they.
! 同 means both "and" and "with": 我同你, "you and I" or "me with you".
## Work and school
返工 faan1 gung1 = to go to work
放工 fong3 gung1 = to finish work
返學 faan1 hok6 = to go to school
公司 gung1 si1 = office / company
做嘢 zou6 je5 = to work
唔使 m4 sai2 = no need to
> 我 每日 返工 = I go to work every day
> 你 幾點 放工 = What time do you finish work?
> 佢 喺 公司 = He is at the office | She is at the office
> 我 細佬 聽日 返學 = My younger brother goes to school tomorrow
> 我 今日 唔使 返工 = I do not need to go to work today
> 你 喺 邊度 做嘢 = Where do you work?
## At home
瞓覺 fan3 gaau3 = to sleep
起身 hei2 san1 = to get up
沖涼 cung1 loeng4 = to shower
煮飯 zyu2 faan6 = to cook
> 我 想 瞓覺 = I want to sleep
> 你 幾點 起身 = What time do you get up?
> 我 夜晚 沖涼 = I shower at night
> 今晚 邊個 煮飯 = Who is cooking tonight?
> 我 好 攰 想 瞓覺 = I am very tired I want to sleep
## Free time
睇 tai2 = to watch / read
聽 teng1 = to listen
電視 din6 si6 = TV
戲 hei3 = movie
歌 go1 = song
書 syu1 = book
> 我 鍾意 睇 戲 = I like watching movies
> 佢 喺 屋企 睇 電視 = He watches TV at home | She watches TV at home
> 我 每日 聽 歌 = I listen to songs every day
> 你 鍾唔鍾意 睇 書 = Do you like reading books?
> 今晚 我 想 睇 戲 = Tonight I want to watch a movie
## We and they
我哋 ngo5 dei6 = we / us
你哋 nei5 dei6 = you all
佢哋 keoi5 dei6 = they
一齊 jat1 cai4 = together
同 tung4 = and / with
> 我哋 一齊 食 飯 = We eat together
> 佢哋 係 我 同事 = They are my colleagues
> 你哋 去 邊度 = Where are you all going?
> 我 同 朋友 去 睇 戲 = I am going to watch a movie with a friend
> 我 同 你 一齊 去 = I will go with you
> 佢哋 聽日 嚟 香港 = They are coming to Hong Kong tomorrow

# Speaking Cantonese | Talk about the language and ask for help with it
! 識 means you know how to do something: 我識講廣東話.
! 唔該講慢啲 ("please speak slower") is the most useful sentence you will learn here.
## Languages
講 gong2 = to speak
廣東話 gwong2 dung1 waa2 = Cantonese
英文 jing1 man2 = English
中文 zung1 man2 = Chinese
識 sik1 = to know how to
> 我 識 講 廣東話 = I can speak Cantonese
> 你 識 唔 識 講 英文 = Can you speak English?
> 佢 唔 識 中文 = He does not know Chinese | She does not know Chinese
> 我 想 講 廣東話 = I want to speak Cantonese
> 我 識 佢 = I know him | I know her
## Learning
學 hok6 = to learn
少少 siu2 siu2 = a little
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
一次 jat1 ci3 = once
慢 maan6 = slow
快 faai3 = fast
啲 di1 = a bit more
> 唔該 再 講 一次 = Please say it once again
> 唔該 講 慢 啲 = Please speak slower
> 你 講 得 好 快 = You speak very fast
> 快 啲 = Hurry up
> 我 講 得 好 慢 = I speak very slowly
## Asking a tutor
問 man6 = to ask
問題 man6 tai4 = question / problem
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
! Cantonese verbs never change. Small words after the verb do the work: 咗 for done, 緊 for in progress, 過 for "have ever".
! 你食咗飯未呀? ("Have you eaten yet?") is also a friendly way to say hello.
## Already done
咗 zo2 = (action completed)
已經 ji5 ging1 = already
啱啱 ngaam1 ngaam1 = just now
走 zau2 = to leave
完 jyun4 = to finish
> 我 食 咗 飯 = I have eaten
> 你 食 咗 飯 未 = Have you eaten yet?
> 佢 已經 走 咗 = He has already left | She has already left
> 我 啱啱 到 = I just arrived
> 我 買 咗 新 車 = I bought a new car
> 我 做 完 啦 = I am done
> 我 未 食 飯 = I have not eaten yet
## Doing now
緊 gan2 = (action in progress)
等 dang2 = to wait
諗 nam2 = to think
搵 wan2 = to look for
等陣 dang2 zan6 = wait a moment
> 我 食 緊 飯 = I am eating
> 你 做 緊 乜嘢 = What are you doing?
> 我 等 緊 你 = I am waiting for you
> 佢 搵 緊 你 = He is looking for you | She is looking for you
> 我 諗 緊 = I am thinking
> 等陣 我 嚟 緊 = Wait a moment I am coming
## Been there
過 gwo3 = (have done before)
日本 jat6 bun2 = Japan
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
一定 jat1 ding6 = definitely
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
茶餐廳 caa4 caan1 teng1 = diner
餐廳 caan1 teng1 = restaurant
位 wai2 = seat / (polite counter for people)
餐牌 caan1 paai2 = menu
嗌 aai3 = to order (food)
> 我哋 去 茶餐廳 = We are going to the diner
> 幾 位 呀 = How many people?
> 兩 位 唔該 = Two people please
> 唔該 餐牌 = The menu please
> 你 想 嗌 咩 = What do you want to order?
> 呢度 有 冇 位 = Are there seats here?
## Ordering
凍檸茶 dung3 ling2 caa4 = iced lemon tea
菠蘿包 bo1 lo4 baau1 = pineapple bun
蛋撻 daan6 taat1 = egg tart
杯 bui1 = cup / glass
外賣 ngoi6 maai6 = takeaway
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
埋單 maai4 daan1 = the bill
俾 bei2 = to give / pay
信用卡 seon3 jung6 kaat1 = credit card
現金 jin6 gam1 = cash
八達通 baat3 daat6 tung1 = Octopus card
> 埋單 唔該 = The bill please
> 可唔可以 用 信用卡 = Can I use a credit card?
> 我 俾 現金 = I will pay cash
> 我 用 八達通 = I will use my Octopus card
> 唔該 俾 我 水 = Please give me water

# Shopping and plans | Buy things and meet up with friends
! 啲 after an adjective means "a bit more": 平啲 cheaper, 大啲 bigger, 快啲 faster.
! 我睇吓先 ("I'll look first") is the polite way to keep a shopkeeper at bay.
## Shopping
買嘢 maai5 je5 = to go shopping
舖頭 pou3 tau2 = shop
衫 saam1 = top / clothes
鞋 haai4 = shoes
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
得閒 dak1 haan4 = free (not busy)
行街 haang4 gaai1 = to go out strolling
玩 waan2 = to play / hang out
下次 haa6 ci3 = next time
約 joek3 = to arrange to meet
> 你 聽日 得唔得閒 = Are you free tomorrow?
> 我 星期六 得閒 = I am free on Saturday
> 我哋 一齊 去 行街 = We are going out strolling together
> 下次 再 玩 = Hang out again next time
> 下次 見 = See you next time
> 我 今晚 唔 得閒 = I am not free tonight
> 我哋 約 星期日 = We are meeting on Sunday
## Small talk
最近 zeoi3 gan6 = lately
放假 fong3 gaa3 = to be on holiday
旅行 leoi5 hang4 = to travel
好耐 hou2 noi6 = a long time
真係 zan1 hai6 = really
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
幫手 bong1 sau2 = to lend a hand
請問 cing2 man6 = may I ask
電話 din6 waa2 = phone
銀包 ngan4 baau1 = wallet
> 你 可唔可以 幫 我 = Can you help me?
> 唔該 幫手 = Please lend a hand
> 請問 廁所 喺 邊度 = May I ask where is the toilet?
> 我 唔 見 咗 銀包 = I lost my wallet
> 我 嘅 電話 喺 邊度 = Where is my phone?
> 我 搵 緊 我 嘅 銀包 = I am looking for my wallet
## Not feeling well
唔舒服 m4 syu1 fuk6 = unwell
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
小心 siu2 sam1 = careful
救命 gau3 meng6 = help! (emergency)
報警 bou3 ging2 = to call the police
危險 ngai4 him2 = dangerous
冇事 mou5 si6 = fine / unharmed
> 小心 啲 = Be careful
> 呢度 好 危險 = It is very dangerous here
> 我 冇事 = I am fine
> 唔該 幫 我 報警 = Please help me call the police
> 你 冇事 啦 = You are fine now
## Goodbyes
再見 zoi3 gin3 = goodbye
遲啲 ci4 di1 = later
早唞 zou2 tau2 = good night
加油 gaa1 jau2 = keep it up
恭喜 gung1 hei2 = congratulations
生日快樂 saang1 jat6 faai3 lok6 = happy birthday
> 聽日 見 = See you tomorrow
> 遲啲 見 = See you later
> 早唞 聽日 見 = Good night see you tomorrow
> 恭喜 你 = Congratulations
> 加油 你 一定 得 = Keep it up you can definitely do it
> 阿明 生日快樂 = Happy birthday Ming
`;
