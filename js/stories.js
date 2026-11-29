/* Built-in stories. Each sentence has the English text and a Chinese translation. */
(function (root) {
  'use strict';

  var STORIES = [
    {
      id: 'toms-cat',
      title: "Tom's Cat",
      titleZh: '湯姆的貓',
      level: '入門',
      emoji: '🐱',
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
      id: 'the-lost-key',
      title: 'The Lost Key',
      titleZh: '不見的鑰匙',
      level: '初級',
      emoji: '🔑',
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
      id: 'seed-and-storm',
      title: 'The Seed and the Storm',
      titleZh: '種子與暴風雨',
      level: '中級',
      emoji: '🌱',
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
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = STORIES;
  else root.EASYLINGO_STORIES = STORIES;
})(typeof window !== 'undefined' ? window : globalThis);
