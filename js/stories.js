/*
 * Built-in stories, grouped by level. Each sentence has the English text and a
 * Chinese translation. Illustrations live in img/stories/<id>.svg.
 */
(function (root) {
  'use strict';

  var LEVELS = [
    { id: '入門', en: 'Starter', stars: 1, desc: '短句子、生活常用字，適合第一次讀英文故事' },
    { id: '初級', en: 'Elementary', stars: 2, desc: '簡單的過去式和日常情境' },
    { id: '中級', en: 'Intermediate', stars: 3, desc: '較長的句子，有描寫也有情節轉折' },
    { id: '高級', en: 'Advanced', stars: 4, desc: '複雜句型與進階字彙' }
  ];

  var STORIES = [
    /* ---------------- 入門 ---------------- */
    {
      id: 'toms-cat',
      title: "Tom's Cat",
      titleZh: '湯姆的貓',
      level: '入門',
      emoji: '🐱',
      image: 'img/stories/toms-cat.svg',
      imageAlt: '一隻白貓坐在窗台上，看著窗外樹上的小鳥',
      sentences: [
        { en: 'Tom has a small cat.', zh: '湯姆有一隻小貓。' },
        { en: 'The cat is white and soft.', zh: '這隻貓又白又柔軟。' },
        { en: 'Her name is Snow.', zh: '她的名字叫小雪。' },
        { en: 'Every morning, Snow sits by the window.', zh: '每天早上，小雪都坐在窗邊。' },
        { en: 'She looks at the birds in the tree.', zh: '她看著樹上的鳥兒。' },
        { en: 'Tom gives her milk and fish.', zh: '湯姆給她牛奶和魚。' },
        { en: "At night, Snow sleeps on Tom's bed.", zh: '晚上，小雪睡在湯姆的床上。' },
        { en: 'Tom loves his cat very much.', zh: '湯姆非常愛他的貓。' }
      ]
    },
    {
      id: 'day-at-the-park',
      title: 'A Day at the Park',
      titleZh: '公園裡的一天',
      level: '入門',
      emoji: '🌳',
      image: 'img/stories/day-at-the-park.svg',
      imageAlt: '晴天的公園裡，大樹下有野餐墊和三明治，一隻小狗跑過來，球飛在天上',
      sentences: [
        { en: 'It is a sunny day.', zh: '今天是晴朗的一天。' },
        { en: 'Amy and her brother go to the park.', zh: '艾咪和她的弟弟去公園。' },
        { en: 'They bring a ball and some sandwiches.', zh: '他們帶了一顆球和一些三明治。' },
        { en: 'Amy kicks the ball high into the sky.', zh: '艾咪把球高高地踢向天空。' },
        { en: 'Her brother runs fast to catch it.', zh: '她的弟弟跑得很快去接球。' },
        { en: 'After playing, they sit under a big tree and eat lunch.', zh: '玩完之後，他們坐在一棵大樹下吃午餐。' },
        { en: 'A friendly dog comes to say hello.', zh: '一隻友善的狗過來打招呼。' },
        { en: '"Can we keep him?" asks her brother.', zh: '「我們可以養牠嗎？」她的弟弟問。' },
        { en: 'Amy laughs. "No, he lives here!"', zh: '艾咪笑了。「不行，牠住在這裡啦！」' }
      ]
    },
    {
      id: 'my-red-kite',
      title: 'My Red Kite',
      titleZh: '我的紅色風箏',
      level: '入門',
      emoji: '🪁',
      image: 'img/stories/my-red-kite.svg',
      imageAlt: '小孩站在綠色山坡上，拉著一個在藍天白雲間飛翔的紅色風箏',
      sentences: [
        { en: 'I have a red kite.', zh: '我有一個紅色的風箏。' },
        { en: 'Today the wind is strong.', zh: '今天的風很大。' },
        { en: 'I run up the hill with my dad.', zh: '我和爸爸一起跑上山坡。' },
        { en: 'The kite goes up, up, up!', zh: '風箏往上飛，越飛越高！' },
        { en: 'It flies over the trees.', zh: '它飛過了樹梢。' },
        { en: 'My dad claps his hands.', zh: '爸爸拍拍手。' },
        { en: '"Look at it go!" he says.', zh: '「你看它飛得多高！」他說。' },
        { en: 'I hold the string tight and smile.', zh: '我緊緊握住線，開心地笑了。' }
      ]
    },

    /* ---------------- 初級 ---------------- */
    {
      id: 'the-lost-key',
      title: 'The Lost Key',
      titleZh: '不見的鑰匙',
      level: '初級',
      emoji: '🔑',
      image: 'img/stories/the-lost-key.svg',
      imageAlt: '客廳裡有沙發、書包和門，一把閃閃發亮的金色鑰匙',
      sentences: [
        { en: 'Mia was late for school.', zh: '米亞上學要遲到了。' },
        { en: 'She ran to the door, but her key was gone.', zh: '她跑到門口，但她的鑰匙不見了。' },
        { en: 'She looked in her bag, under the sofa, and behind the books.', zh: '她找了包包裡、沙發底下，還有書的後面。' },
        { en: 'Nothing!', zh: '什麼都沒有！' },
        { en: 'Then she heard a small sound from the kitchen.', zh: '接著她聽到廚房傳來一個小小的聲音。' },
        { en: 'Her little brother was holding something shiny.', zh: '她的小弟弟正拿著一個閃亮亮的東西。' },
        { en: '"Is this what you want?" he asked with a smile.', zh: '「你要的是這個嗎？」他笑著問。' },
        { en: 'Mia took the key and gave him a big hug.', zh: '米亞拿了鑰匙，給了他一個大大的擁抱。' },
        { en: 'She was late, but she was happy.', zh: '她遲到了，但她很開心。' }
      ]
    },
    {
      id: 'birthday-cake',
      title: 'The Birthday Cake',
      titleZh: '生日蛋糕',
      level: '初級',
      emoji: '🎂',
      image: 'img/stories/birthday-cake.svg',
      imageAlt: '桌上放著插了蠟燭的草莓蛋糕，旁邊有氣球和彩旗',
      sentences: [
        { en: "Today is Mom's birthday.", zh: '今天是媽媽的生日。' },
        { en: 'Lily and her dad want to make a cake for her.', zh: '莉莉和爸爸想為她做一個蛋糕。' },
        { en: 'They mix flour, eggs, sugar, and milk in a big bowl.', zh: '他們在一個大碗裡把麵粉、蛋、糖和牛奶混在一起。' },
        { en: 'Lily adds strawberries on top.', zh: '莉莉在上面放了草莓。' },
        { en: 'Then they put the cake in the oven.', zh: '接著他們把蛋糕放進烤箱。' },
        { en: 'Soon, the whole house smells sweet.', zh: '很快地，整間房子都聞起來甜甜的。' },
        { en: 'When Mom comes home, the lights are off.', zh: '媽媽回到家時，燈都關著。' },
        { en: '"Surprise!" shout Lily and Dad.', zh: '「驚喜！」莉莉和爸爸大喊。' },
        { en: "Mom's eyes fill with happy tears.", zh: '媽媽的眼睛充滿了開心的淚水。' }
      ]
    },
    {
      id: 'rainy-saturday',
      title: 'A Rainy Saturday',
      titleZh: '下雨的星期六',
      level: '初級',
      emoji: '☔',
      image: 'img/stories/rainy-saturday.svg',
      imageAlt: '窗外下著雨，屋裡用毯子搭成的小堡壘透出手電筒的光',
      sentences: [
        { en: 'On Saturday, Ben wanted to play soccer.', zh: '星期六，班想去踢足球。' },
        { en: 'But it started to rain in the morning.', zh: '但是早上開始下雨了。' },
        { en: 'He sat by the window and felt bored.', zh: '他坐在窗邊，覺得好無聊。' },
        { en: 'His grandmother sat down next to him.', zh: '他的奶奶在他旁邊坐了下來。' },
        { en: '"Let\'s build a fort," she said.', zh: '「我們來蓋一座堡壘吧！」她說。' },
        { en: 'They used blankets, chairs, and pillows.', zh: '他們用了毯子、椅子和枕頭。' },
        { en: 'Inside the fort, Grandma told him old stories with a flashlight.', zh: '在堡壘裡，奶奶拿著手電筒跟他講以前的故事。' },
        { en: 'Ben forgot all about the rain.', zh: '班完全忘了下雨這件事。' },
        { en: 'It was the best Saturday ever.', zh: '那是有史以來最棒的星期六。' }
      ]
    },

    /* ---------------- 中級 ---------------- */
    {
      id: 'seed-and-storm',
      title: 'The Seed and the Storm',
      titleZh: '種子與暴風雨',
      level: '中級',
      emoji: '🌱',
      image: 'img/stories/seed-and-storm.svg',
      imageAlt: '暴風雨的天空下，田邊一株被風吹彎卻沒有折斷的小綠芽',
      sentences: [
        { en: 'An old farmer planted a single seed at the edge of his field.', zh: '一位老農夫在他田地的邊緣種下了一顆種子。' },
        { en: 'Every day, he watered it carefully and waited patiently.', zh: '每天，他都細心地澆水，耐心地等待。' },
        { en: 'Weeks passed, and a tiny green plant finally appeared.', zh: '幾個星期過去了，一株小小的綠芽終於冒了出來。' },
        { en: 'One night, a terrible storm swept across the village.', zh: '某天夜裡，一場可怕的暴風雨橫掃了整個村莊。' },
        { en: 'The wind howled, and heavy rain fell until morning.', zh: '狂風呼嘯，大雨一直下到早上。' },
        { en: 'When the farmer went outside, he expected the worst.', zh: '農夫走到外面時，已經做好了最壞的打算。' },
        { en: 'However, the little plant was still standing, bent but not broken.', zh: '然而，那株小植物依然挺立著，雖然彎了，卻沒有折斷。' },
        { en: 'The farmer smiled and said, "Strong roots make strong lives."', zh: '農夫笑著說：「根扎得深，生命就堅強。」' },
        { en: 'From that day on, he never gave up on anything small.', zh: '從那天起，他再也不放棄任何微小的事物。' }
      ]
    },
    {
      id: 'lighthouse-keeper',
      title: 'The Lighthouse Keeper',
      titleZh: '燈塔守護人',
      level: '中級',
      emoji: '🗼',
      image: 'img/stories/lighthouse-keeper.svg',
      imageAlt: '星空下，岩石小島上的燈塔射出光束，海上有一艘小漁船',
      sentences: [
        { en: 'On a rocky island far from the coast, an old woman lived alone in a lighthouse.', zh: '在一座遠離海岸的岩石小島上，一位老婦人獨自住在燈塔裡。' },
        { en: 'Every evening, she climbed one hundred steps to light the great lamp.', zh: '每天傍晚，她都會爬上一百級階梯，點亮那盞巨大的燈。' },
        { en: 'Sailors she had never met depended on that light to find their way home.', zh: '那些她從未見過的水手，都靠著這道光找到回家的路。' },
        { en: 'One winter night, the power suddenly went out.', zh: '某個冬夜，電力突然中斷了。' },
        { en: 'Without hesitating, she grabbed an oil lantern and hurried up the stairs.', zh: '她毫不猶豫地抓起一盞油燈，急忙爬上樓梯。' },
        { en: 'Her legs ached, but she kept climbing until she reached the top.', zh: '她的腿很痠，但她一直往上爬，直到抵達頂端。' },
        { en: 'She held the lantern high in the window all night long.', zh: '她整夜把油燈高舉在窗前。' },
        { en: 'In the morning, a fishing boat arrived safely in the harbor.', zh: '早上，一艘漁船平安地抵達了港口。' },
        { en: 'The captain later wrote her a letter that began, "Thank you for not giving up."', zh: '船長後來寫了一封信給她，開頭寫著：「謝謝妳沒有放棄。」' }
      ]
    },
    {
      id: 'robot-who-paints',
      title: 'The Robot Who Wanted to Paint',
      titleZh: '想畫畫的機器人',
      level: '中級',
      emoji: '🤖',
      image: 'img/stories/robot-who-paints.svg',
      imageAlt: '工廠牆上畫著一幅夕陽，小機器人拿著畫筆站在顏料罐旁邊',
      sentences: [
        { en: 'In a busy factory, a small robot named Pixel spent every day tightening screws.', zh: '在一間忙碌的工廠裡，一個名叫皮克索的小機器人每天都在鎖螺絲。' },
        { en: 'It worked quickly and never made mistakes.', zh: '它做事很快，從來不出錯。' },
        { en: 'But in the evening, when the machines were quiet, Pixel watched the sunset through a dusty window.', zh: '但每到傍晚，機器都安靜下來時，皮克索就會透過一扇滿是灰塵的窗戶看夕陽。' },
        { en: 'The colors made it feel something it could not explain.', zh: '那些色彩讓它產生一種說不出來的感覺。' },
        { en: 'One day, it found a forgotten box of paints in a corner.', zh: '有一天，它在角落發現了一盒被遺忘的顏料。' },
        { en: 'Pixel dipped one metal finger into the orange paint and drew a careful line.', zh: '皮克索把一根金屬手指沾進橘色顏料裡，小心地畫了一條線。' },
        { en: 'Then it added pink, purple, and gold.', zh: '接著它又加上粉紅色、紫色和金色。' },
        { en: 'When the workers arrived the next morning, they found a beautiful sunset on the factory wall.', zh: '隔天早上工人們來上班時，發現工廠的牆上多了一幅美麗的夕陽。' },
        { en: 'Instead of being angry, the manager smiled and hung a sign beside it: "Art by Pixel."', zh: '經理沒有生氣，反而笑著在旁邊掛了一塊牌子：「皮克索作品」。' }
      ]
    },

    /* ---------------- 高級 ---------------- */
    {
      id: 'map-in-the-attic',
      title: 'The Map in the Attic',
      titleZh: '閣樓裡的地圖',
      level: '高級',
      emoji: '🗺️',
      image: 'img/stories/map-in-the-attic.svg',
      imageAlt: '一張褪色的舊地圖，畫著河流、小鎮和磨坊，磨坊旁有一個紅色的 X',
      sentences: [
        { en: "While clearing out her late grandfather's attic, Nora discovered a faded map tucked inside an old atlas.", zh: '諾拉在整理已故祖父的閣樓時，發現一本舊地圖集裡夾著一張褪色的地圖。' },
        { en: 'It showed the small coastal town where she had grown up, but with one unfamiliar detail: a red X beside the abandoned mill.', zh: '地圖上畫的是她從小長大的海邊小鎮，卻多了一個陌生的細節：廢棄磨坊旁有一個紅色的 X。' },
        { en: 'Curiosity got the better of her, so the following weekend she borrowed a shovel and set off along the river.', zh: '她按捺不住好奇心，於是下一個週末借了一把鏟子，沿著河邊出發。' },
        { en: 'The mill was overgrown with ivy, and the wooden wheel had long since stopped turning.', zh: '磨坊爬滿了常春藤，木製水車早就不再轉動。' },
        { en: 'After an hour of careful digging beneath the X, her shovel struck something hard.', zh: '她在 X 的下方小心地挖了一個小時後，鏟子碰到了某個硬硬的東西。' },
        { en: 'It was a rusty tin box, and inside lay a bundle of letters tied with blue ribbon.', zh: '那是一個生鏽的鐵盒，裡面放著一疊用藍色緞帶綁起來的信。' },
        { en: 'They were love letters her grandfather had written to her grandmother decades earlier, before he had found the courage to propose.', zh: '那是祖父幾十年前寫給祖母的情書，當時他還沒鼓起勇氣求婚。' },
        { en: 'Nora realized the real treasure was not gold or jewels, but the story of how her family began.', zh: '諾拉明白了，真正的寶藏不是黃金或珠寶，而是她的家族如何開始的故事。' }
      ]
    },
    {
      id: 'violin-lesson',
      title: 'The Violin Lesson',
      titleZh: '小提琴課',
      level: '高級',
      emoji: '🎻',
      image: 'img/stories/violin-lesson.svg',
      imageAlt: '舞台上的聚光燈照著一把小提琴，四周飄著音符',
      sentences: [
        { en: 'For months, Daniel practiced the violin every evening, yet his playing still sounded like a cat in distress.', zh: '好幾個月來，丹尼爾每天晚上都練小提琴，但他拉出來的聲音還是像一隻受驚的貓。' },
        { en: 'His sister covered her ears, and the neighbors occasionally knocked on the wall.', zh: '他的姊姊摀住耳朵，鄰居偶爾還會敲牆壁。' },
        { en: 'Discouraged, he considered quitting before the school concert.', zh: '灰心的他，考慮在學校音樂會之前放棄。' },
        { en: 'His teacher, Ms. Alvarez, listened to his complaint without interrupting.', zh: '他的老師阿瓦雷茲女士靜靜聽他抱怨，沒有打斷他。' },
        { en: 'Then she pulled out a recording of her own first performance, made thirty years ago.', zh: '接著，她拿出一段錄音，是她自己三十年前第一次上台演出的錄音。' },
        { en: 'It was dreadful: squeaky, uneven, and painfully slow.', zh: '那段演奏糟透了：吱吱嘎嘎、忽快忽慢，而且慢得令人難受。' },
        { en: '"Every musician you admire started exactly where you are," she explained.', zh: '「每一位你欣賞的音樂家，都是從你現在的位置開始的。」她解釋道。' },
        { en: 'Encouraged, Daniel returned to practicing with renewed determination.', zh: '受到鼓舞的丹尼爾重新下定決心，回去繼續練習。' },
        { en: 'On the night of the concert, he made a few mistakes, but the audience applauded warmly, and he was proud of every note.', zh: '音樂會當晚，他出了幾個小錯，但觀眾熱烈鼓掌，而他為自己拉出的每一個音感到驕傲。' }
      ]
    },
    {
      id: 'corner-bookshop',
      title: 'The Bookshop on the Corner',
      titleZh: '街角的書店',
      level: '高級',
      emoji: '📚',
      image: 'img/stories/corner-bookshop.svg',
      imageAlt: '雨天的街角，一家亮著溫暖燈光的小書店，門口站著撐傘的女孩',
      sentences: [
        { en: "For forty years, Mr. Chen's tiny bookshop had stood on the corner of a quiet street.", zh: '四十年來，陳先生的小書店一直佇立在一條安靜街道的轉角。' },
        { en: 'When a giant online store opened, customers gradually stopped coming, and he feared he would have to close.', zh: '一家大型網路商店開張後，客人漸漸不再上門，他擔心自己得關店了。' },
        { en: 'One afternoon, a girl named Ava wandered in to escape the rain.', zh: '某天下午，一個名叫艾娃的女孩為了躲雨，走進了店裡。' },
        { en: "She noticed that he remembered every book's location without checking a computer.", zh: '她注意到，他不用查電腦就記得每一本書放在哪裡。' },
        { en: 'Fascinated, she asked him to recommend something, and he chose a novel that matched her mood perfectly.', zh: '她覺得很神奇，便請他推薦一本書，而他挑了一本完全符合她心情的小說。' },
        { en: 'Ava posted about the experience online, and her video spread faster than anyone expected.', zh: '艾娃把這段經歷分享到網路上，影片傳播的速度比任何人預期的都快。' },
        { en: 'Within weeks, the shop was crowded with readers who wanted recommendations from a real person.', zh: '短短幾週內，店裡擠滿了想聽真人推薦的讀者。' },
        { en: 'Mr. Chen realized that what made his shop special could never be replaced by an algorithm.', zh: '陳先生明白了，讓他的書店與眾不同的東西，是任何演算法都取代不了的。' }
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STORIES: STORIES, LEVELS: LEVELS };
  } else {
    root.EASYLINGO_STORIES = STORIES;
    root.EASYLINGO_LEVELS = LEVELS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
