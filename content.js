(function () {
  'use strict';
  window.BracesContent = {
    polls: {
      p1: { question: 'Have you ever had braces?', options: ['Yes, I have.', "No, I haven’t."] },
      p2: { question: 'What do you think is the hardest part of wearing braces?', options: ['Tooth pain', 'Eating food', 'Cleaning teeth', 'Waiting for results'] }
    },
    slides: [
      { title:'My Braces Journey', section:'Weekly New Discovery', seconds:15,
        en:'Hi everyone. Today I’m sharing my braces journey. I’ve had braces for a little over a month. Please scan this code now. We’ll have two quick polls.',
        zh:'大家好，今天我要分享我的牙套旅程。我戴牙套已經一個多月了。請先掃描這個 QR Code，等一下會有兩次簡短投票。', cue:'Invite everyone to scan. Start the timer when you begin speaking.' },
      { title:'Have you ever had braces?', section:'Poll 01', seconds:25, poll:'p1',
        en:'First, have you ever had braces? Choose yes or no on your phone. You can see our names appear in each group. If you’ve had braces, maybe my story will sound familiar.',
        zh:'首先，你有戴過牙套嗎？請在手機上選有或沒有。我們的暱稱會出現在各組。如果你戴過牙套，可能會覺得我的故事很熟悉。', cue:'Open Poll 1 in the admin page. Allow about 7 seconds for voting. If offline, ask for a show of hands.' },
      { title:'Why I got braces', section:'Background', seconds:30,
        en:'My teeth were crooked, and my upper and lower teeth didn’t fit together well. So I decided to get braces. Mine are called self-ligating braces. Each bracket has a small clip that holds the wire. Before starting, I thought mainly about having straighter teeth. I didn’t think much about daily life with braces.',
        zh:'我的牙齒排列不整齊，上下排的咬合也不太好，所以我決定戴牙套。我用的是自鎖式牙套，每個矯正器上都有小夾片固定矯正線。開始之前，我主要想到的是牙齒會變整齊，沒有太去想戴牙套後的日常生活。', cue:'Reveal the bracket clip. The diagram is an illustration, not a photo of your teeth.' },
      { title:'My braces kit', section:'Preparation', seconds:30,
        en:'Before getting braces, I prepared six things: an orthodontic toothbrush, an interdental brush, super floss, a water flosser, an orthodontic floss pick, and orthodontic wax. The brushes and floss help me clean around the wire. Wax covers a spot that rubs against my mouth. I felt ready. But having the tools was only the beginning.',
        zh:'戴牙套之前，我準備了六樣用品：矯正專用牙刷、牙間刷、超級牙線、沖牙機、矯正專用牙線棒，以及軟蠟。牙刷和牙線幫助我清潔矯正線周圍，軟蠟則可以蓋住摩擦口腔的位置。我以為自己準備好了，但有工具只是開始。', cue:'Six items reveal in order. Use “Reveal all” during a faster rehearsal.' },
      { title:'What is the hardest part?', section:'Poll 02', seconds:25, poll:'p2',
        en:'What do you think is the hardest part of wearing braces? Tooth pain, eating food, cleaning teeth, or waiting for results? Make your guess. For me, one of these was much harder than I expected.',
        zh:'你覺得戴牙套最困難的部分是什麼？牙齒痛、吃東西、清潔牙齒，還是等待成果？請猜猜看。對我來說，其中一項比我想像的困難很多。', cue:'Open Poll 2. Phones switch automatically. Allow about 6 seconds; continue without waiting for every vote.' },
      { title:'I didn’t expect this much pain.', section:'Discovery 01', seconds:30,
        en:'The first surprise was the pain. My teeth felt sore, especially when I tried to bite. Even a normal meal became difficult. I had expected some discomfort, but I wasn’t ready for how it would feel. And the pain wasn’t the only reason eating was hard. There was also a problem with my bite.',
        zh:'第一個意外是疼痛。我的牙齒很痠，尤其咬東西的時候，連平常的一餐都變得困難。我原本知道會有些不舒服，但沒有想到實際感受會是這樣。而且，吃東西困難不只是因為痛，還跟我的咬合有關。', cue:'Reveal “Even a normal meal.” Keep this about your own experience; discomfort varies.' },
      { title:'A deeper bite.', section:'Discovery 02 · Deep bite', seconds:25,
        en:'I have a deep bite. This means my upper front teeth cover too much of my lower front teeth when I close my mouth. With braces on, my upper teeth could hit the lower brackets. So my dentist needed to keep them apart.',
        zh:'我有深咬，也就是閉嘴時，上排前牙蓋住下排前牙的部分太多。戴牙套後，上排牙齒可能會碰到下排矯正器，所以牙醫需要讓它們保持距離。', cue:'Reveal the deep-bite comparison. Side views show overlap, not an exact measurement.' },
      { title:'A small block. A big difference.', section:'Discovery 02 · Bite blocks', seconds:35,
        en:'My dentist added bite blocks to raise my bite. They stop my upper teeth from hitting the lower braces. But now, fewer teeth touch when I bite down. That makes it harder to break food into small pieces. This helped me understand why eating felt so strange. This drawing shows the idea; the exact position of bite blocks can be different.',
        zh:'牙醫用咬合墊把我的咬合墊高，避免上排牙齒碰到下方牙套。但這樣一來，咬下去時接觸到的牙齒就變少了，食物也比較難咬碎。這讓我理解為什麼吃東西的感覺那麼奇怪。這張圖只是原理示意，咬合墊的實際位置可能不同。', cue:'Reveal the block, then the contact gap. The posterior block shown is an example, not a claim about its position in your mouth.' },
      { title:'Small changes are still progress.', section:'Discovery 03', seconds:30,
        en:'After a little over a month, I noticed a change. A tooth that used to look very crooked was becoming straighter. It was only a small change, but I could see it. That made the difficult days feel more meaningful. This animation is only an illustration, not a record of my treatment or a promise about anyone else’s results.',
        zh:'一個多月之後，我注意到變化：原本看起來很歪的一顆牙齒，開始變得比較整齊。雖然只是小小的改變，但我看得出來，也覺得辛苦的日子更有意義。這段動畫只是示意，不是我的治療紀錄，也不代表其他人會有相同成果。', cue:'Reveal “One month later”. Teeth move once, rather than looping like an instant treatment.' },
      { title:'More than straighter teeth.', section:'Reflection', seconds:45,
        en:'This experience taught me two things. First, appreciate the little things. I used to eat without thinking about it. Now I know that enjoying a meal comfortably is something to be thankful for. Second, good results take time. I can’t make my teeth move faster just by wanting it. I need patience and small daily habits. I think learning English and weight training are similar. We may not see progress every day, but we can keep showing up. My braces journey has only just started, and I’m learning to be patient with myself.',
        zh:'這個經驗教會我兩件事。第一，珍惜生活中的小事。以前我不太會思考吃飯這件事，現在才知道能舒服地享受一餐很值得感謝。第二，好的成果需要時間。我不能只靠希望，就讓牙齒移動得更快；我需要耐心，也需要每天的小習慣。我覺得學英文和重訓也很像，也許每天都看不出進步，但我們可以持續努力。我的牙套旅程才剛開始，我也正在學習對自己有耐心。', cue:'Reveal the two reflections separately. Pause briefly between them.' },
      { title:'Thank you.', section:'My Braces Journey', seconds:5,
        en:'Thank you for listening to my braces journey!',
        zh:'謝謝大家聆聽我的牙套旅程！', cue:'Stop the timer.' }
    ]
  };
})();
