/* ==========================================================================
   BKK '26-'27 Interactive Travel Companion Logic & Data
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Live Countdown Timer (Target: 2026-12-31 15:20 TPE UTC+8)
  // ------------------------------------------------------------------------
  const departureTime = new Date('2026-12-31T15:20:00+08:00').getTime();
  const returnEndTime = new Date('2027-01-06T06:30:00+08:00').getTime();

  function updateCountdown() {
    const el = document.getElementById('countdown-text');
    if (!el) return;
    const now = Date.now();
    const diff = departureTime - now;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      el.textContent = `距離起飛 ${days} 天 ${hours} 小時 ${mins} 分`;
    } else if (now <= returnEndTime) {
      el.textContent = '🎉 曼谷跨年旅程進行中！Sawasdee Ka!';
    } else {
      el.textContent = '✨ 美好曼谷跨年回憶封存';
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // ------------------------------------------------------------------------
  // 2. Toast & Clipboard Helper
  // ------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  document.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (!copyBtn) return;
    const text = copyBtn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      showToast(`📋 已複製：${text}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`📋 已複製地址！`);
    }
  });

  // ------------------------------------------------------------------------
  // 3. 6-Day Tentative Itinerary Data
  // ------------------------------------------------------------------------
  const ITINERARY_DATA = [
    {
      id: 'day1',
      dayNum: 'DAY 01',
      date: '12/31 (四)',
      title: '抵達曼谷 ➔ 入住沙吞 ➔ ICONSIAM 昭披耶河跨年煙火',
      summary: '直奔沙吞精品公寓放行李，輕裝搭 BTS 前往暹羅天地迎接 2027 璀璨煙火！',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（雙人跨年夜）',
      banner: 'assets/hero-iconsiam-nye.jpg',
      events: [
        {
          time: '15:20 – 18:25',
          title: '桃園機場 T1 起飛 ➔ 抵達曼谷蘇凡納布機場 (BKK)',
          tag: 'VZ567 泰越捷航空',
          desc: '建議 12:40 抵達桃機 T1 報到。落地前確認手機已截圖保存「TDAC 數位入境卡 QR Code」，預計 19:30–19:45 完成通關與提領行李。'
        },
        {
          time: '19:40 – 20:35',
          title: 'BKK 機場前往沙吞「黃絲帶山精品套房公寓」Check-in',
          tag: '交通約 50 分鐘',
          desc: '首推直接叫 Grab 或機場 1 樓排班計程車走高速公路直達沙吞（含過路費約 THB 400–550），省去拖大行李轉乘體力；若想零塞車可搭 ARL 機場快線轉 MRT 與 BTS 至 Chong Nonsi 站步行 6 分鐘。',
          copyText: 'Yellow Ribbon Hills Boutique Suites, 33/3 Soi Narathiwas 7, Sathon, Bangkok 10120',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Yellow+Ribbon+Hills+Boutique+Suites+Bangkok'
        },
        {
          time: '20:45 – 22:15',
          title: '跨年夜彈性晚餐時光（依抵達時間二選一）',
          tag: '跨年晚餐',
          desc: '放好行李、換上輕便衣服與好走的鞋，依當晚抵達時間彈性選擇用餐地點：',
          plans: [
            {
              label: '方案 A：沙吞吃完再出發（最從容）',
              content: '直接在飯店周邊 BTS Chong Nonsi / Sala Daeng 吃米其林推薦東北泰菜「Somtum Der Silom」或沙吞「Charm Eatery and Bar」，吃飽喝足 22:00 再搭 BTS 深綠線過河看煙火，不怕現場餐廳爆滿排不到。'
            },
            {
              label: '方案 B：直奔 ICONSIAM G樓 SOOKSIAM',
              content: '若 20:15 前就辦妥入住，直接搭 BTS Chong Nonsi (S3) ➔ Krung Thon Buri (S7) 轉金線到 ICONSIAM，在 G 樓室內水上市場 SOOKSIAM 邊吹冷氣邊吃烤河蝦、泰式船麵與芒果糯米飯！'
            }
          ]
        },
        {
          time: '22:30 – 00:15',
          title: '暹羅天地 ICONSIAM 跨年演唱會＆1,400公尺河岸煙火倒數',
          tag: '跨年重頭戲',
          desc: '昭披耶河畔長達 1,400 公尺的環保璀璨煙火秀！若河濱廣場 River Park 主舞台人潮已滿，也可在商場高樓層露台或 Taksin 橋側河岸欣賞全景。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=ICONSIAM+Bangkok'
        },
        {
          time: '00:30 – 01:30',
          title: '煙火散場黃金動線 ➔ 返回黃絲帶山公寓休息',
          tag: 'BTS 延長至 02:00',
          desc: '千萬別叫計程車！建議先在商場內小逛 25 分鐘避開第一波擠壓，接著從 ICONSIAM 步行 16 分鐘（或排金線）到「BTS Krung Thon Buri (S7)」，搭深綠線僅 4 站（8 分鐘）即達「Chong Nonsi (S3)」，走路 6 分鐘輕鬆回房！'
        }
      ]
    },
    {
      id: 'day2',
      dayNum: 'DAY 02',
      date: '01/01 (五)',
      title: '四人合體日！大皇宮經典巡禮 ➔ The Kitchen Table ➔ 泰式 Spa',
      summary: '跨年晚睡自然醒，與文洋、阿轍四人會合展開曼谷市中心經典文化與美食饗宴。',
      companionType: 'four',
      companionLabel: '🙌 四人同行（我、偉琪、文洋、阿轍）',
      events: [
        {
          time: '10:30 – 12:00',
          title: '睡飽早午餐 ＆ 與文洋、阿轍會合（確認後四晚住宿行李）',
          tag: '四人會合',
          desc: '跨年夜後睡飽再出門！若後四晚續住沙吞則免搬行李；若四人合住市中心飯店，可先將行李寄放新飯店櫃台再一起出發。'
        },
        {
          time: '12:30 – 15:30',
          title: '大皇宮 & 玉佛寺 (The Grand Palace) ＋ 河岸漫步',
          tag: '市中心必訪 · 門票 THB 500',
          desc: '曼谷最具代表性的皇室建築群（開放至 15:30 停止售票）。⚠️ 嚴格服裝規定：男女皆須穿「有袖上衣」與「過膝長褲／過膝長裙」（不可穿緊身瑜珈褲或破洞牛仔褲）。逛完還可在對岸 Tha Tien 碼頭喝杯冷飲拍鄭王廟！',
          copyText: 'The Grand Palace, Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Bangkok'
        },
        {
          time: '16:00 – 18:00',
          title: '泰式 Spa 按摩初體驗（洗去跨年與步行疲勞）',
          tag: '放鬆充電',
          desc: '下午最熱時段躲進冷氣房享受 90–120 分鐘泰式古法或精油按摩！沙吞區推薦「Health Land Sathorn」（高CP值大館）或「Perception Blind Massage Sathorn」（質感設計盲人按摩，離黃絲帶山與 W 飯店超近！）。'
        },
        {
          time: '18:30 – 21:00',
          title: '元旦大餐：The Kitchen Table Bangkok (W Bangkok 2F)',
          tag: '願望清單必吃',
          desc: '你們點名想吃的時尚自助／單點餐廳！就在 BTS Chong Nonsi 站旁的 W Bangkok 飯店二樓（距離黃絲帶山公寓步行僅 9 分鐘），海鮮、現切排餐與精緻泰式料理極受好評，建議提前在 Klook 或 Hungry Hub 預訂餐券更划算！',
          copyText: 'The Kitchen Table, W Bangkok, 106 North Sathorn Road, Silom, Bangrak, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Kitchen+Table+W+Bangkok'
        }
      ]
    },
    {
      id: 'day3',
      dayNum: 'DAY 03',
      date: '01/02 (六)',
      title: '週末限定！陶瓷島 Koh Kret 河中秘境市集 ➔ 曼谷夜市大探索',
      summary: '把握週六限定營業的孟族手工陶藝島嶼，晚上四人一起攻略超人氣曼谷夜市！',
      companionType: 'four',
      companionLabel: '🙌 四人同行（週末限定市集日）',
      events: [
        {
          time: '09:30 – 10:30',
          title: '四人共乘 Grab 直達暖武里「Wat Sanam Nuea 碼頭」搭渡輪登島',
          tag: '四人分攤車資最省時',
          desc: '陶瓷島位於曼谷北郊昭披耶河中，四人直接叫一台 Grab 到「Wat Sanam Nuea Pier」車程約 35–45 分鐘（每人分攤不到百元泰銖！），再花 3–5 泰銖搭 3 分鐘渡輪即可登島。',
          copyText: 'Wat Sanam Nuea Pier, Pak Kret, Nonthaburi',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Wat+Sanam+Nuea+Pier+Koh+Kret'
        },
        {
          time: '10:30 – 15:00',
          title: '陶瓷島 Koh Kret 假日市集漫遊（週六、日 09:00–17:00 限定！）',
          tag: '週末限定秘境',
          desc: '擁有 400 年歷史的孟族聚落！必體驗：① 彩繪酥炸花朵（Dok Mai Tod）② 裝在精緻迷你陶器裡的泰式甜點與冰泰奶 ③ 手拉坯陶藝體驗 ④ 河畔木造吊腳樓咖啡廳（如 Chit Beer 手工精釀或 Rongsi Studio）看河景發呆。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Koh+Kret+Nonthaburi'
        },
        {
          time: '15:30 – 17:30',
          title: '返回曼谷市中心商圈（Siam / CentralWorld 逛街或飯店午休）',
          tag: '市區漫遊',
          desc: '下午搭車回市區吹冷氣逛街、喝下午茶或回飯店小憩沖澡，準備晚上戰夜市！'
        },
        {
          time: '18:00 – 21:30',
          title: '曼谷特色夜市之夜（觀光潮流 vs 巨無霸復古二選一）',
          tag: '夜市必逛',
          desc: '週六所有週末夜市都有開！四人同行可現場投票決定去哪一個：',
          plans: [
            {
              label: '推薦 A：席娜卡琳火車夜市（週末限定・半在地復古風）',
              content: '週四～日限定！超過兩千攤的巨無霸復古夜市，有巨型飛機、老爺車、古董倉庫與平價大份量海鮮燒烤，物價比市區便宜 3 成，四人分攤計程車或搭 MRT 黃線去超值得！'
            },
            {
              label: '推薦 B：Jodd Fairs Ratchada 喬德夜市新址（交通最方便）',
              content: 'MRT 泰國文化中心站 4 號出口直達！火山排骨、水果西施冰沙、文青潮牌服飾一次滿足，旁邊就是 Big C Ratchada 可以順便買第一波零食。'
            }
          ]
        }
      ]
    },
    {
      id: 'day4',
      dayNum: 'DAY 04',
      date: '01/03 (日)',
      title: '曼谷綠肺 Bang Krachao 叢林單車＆水上市場 ➔ 四人歡聚之夜',
      summary: '週日走訪《時代雜誌》評選亞洲最佳城市綠洲，還能順逛週末限定的邦南彭水上市場！',
      companionType: 'four',
      companionLabel: '🙌 四人同行（合體最後一天）',
      banner: 'assets/bang-krachao-cycling.jpg',
      events: [
        {
          time: '09:00 – 09:45',
          title: '前往孔提諾寺碼頭 (Wat Khlong Toei Nok Pier) 搭長尾船渡河',
          tag: '渡船 THB 10–20',
          desc: '搭 MRT 藍線至 Klong Toei 或 Queen Sirikit 站轉計程車 8 分鐘（或四人直接叫 Grab）到「Wat Khlong Toei Nok Pier」，搭 5 分鐘跨河小船即可抵達對岸世外桃源！上岸碼頭旁就能租腳踏車（約 THB 50–100/天）或電動單車。',
          copyText: 'Wat Khlong Toei Nok Pier, Khlong Toei, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Wat+Khlong+Toei+Nok+Pier'
        },
        {
          time: '09:45 – 14:30',
          title: '曼谷綠肺（邦喀造 Bang Krachao）單車漫遊＆邦南彭週末水上市場',
          tag: '叢林秘境騎行',
          desc: '排在週日去超加分！除了騎上高架棕櫚叢林單車道、逛「Sri Nakhon Khuean Khan 森林公園」與知名「Bangkok Tree House 樹屋咖啡廳」外，還能逛只有週六日才開的在地「邦南彭水上市場 (Bang Nam Phueng Floating Market)」吃傳統小吃！（記得擦防曬與防蚊液）',
          plans: [
            {
              label: '主方案：曼谷綠肺單車＋邦南彭水上市場',
              content: '最獨特的曼谷戶外體驗，遠離塵囂穿梭椰林小徑，中午在邦南彭市場吃泰式米粉湯、椰子冰淇淋與手工點心，下午 2 點半前還車返程避開午後悶熱。'
            },
            {
              label: '市中心備案：恰圖恰週末市集 / 朱拉隆功美食街',
              content: '若前兩天走累不想騎單車，週日也可改逛全球最大「恰圖恰週末市集 (Chatuchak)」或設計感十足的「嵩越路 Song Wat 老城文青街＋朱拉隆功大學 Banthat Thong 美食一條街」！'
            }
          ]
        },
        {
          time: '15:30 – 18:00',
          title: '回市區精油 Spa 按摩舒緩雙腿 ／ 百貨冷氣下午茶',
          tag: '舒緩鐵腿',
          desc: '騎完單車最適合來場足部＋腿部精油按摩（推薦 Let’s Relax Spa 結束還有芒果糯米飯招待！）。'
        },
        {
          time: '19:00 – 22:00',
          title: '四人合體歡送晚餐 ＆ 高空酒吧小酌',
          tag: '曼谷夜景',
          desc: '與文洋、阿轍合體的最後一晚！可選泰式海鮮餐廳聚餐（如建興酒家／Savoey 咖哩螃蟹），餐後上沙吞 Mahanakhon SkyBar 或 Tichuca 水母高空酒吧喝一杯看曼谷夜景。'
        }
      ]
    },
    {
      id: 'day5',
      dayNum: 'DAY 05',
      date: '01/04 (一)',
      title: '近郊雙經典一日遊：丹嫩莎朵水上市場 ＆ 美功鐵道市場',
      summary: '參加 Klook 一日遊免煩惱長途交通，輕鬆收集手搖船與火車貼身進站奇景！',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（雙人近郊小旅行）',
      events: [
        {
          time: '08:00 – 15:30',
          title: 'Klook 丹嫩莎朵水上市場 ＆ 美功鐵道市場一日遊',
          tag: '已選行程 · NT$ 974/人',
          desc: '市區集合搭專車出發（距曼谷約 1.5 小時車程，跟一日團最省心）：① 搭乘手搖船穿梭熱鬧的「丹嫩莎朵水上市場」吃船上現煮米粉湯與烤香蕉 ② 親眼見證「美功鐵道市場」火車鳴笛進站、攤販 30 秒極速收棚的超震撼畫面！',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Maeklong+Railway+Market'
        },
        {
          time: '16:00 – 18:30',
          title: '返回曼谷市區 ➔ 小額伴手禮採買（Big C / 7-11 掃貨）',
          tag: '輕鬆採買',
          desc: '一日團通常於市中心百貨（如 Siam Paragon 或 Asok）解散。趁今晚還沒打包行李前，順路買齊手標泰奶茶葉、皇家蜂蜜、Pocky、鼻通與海苔，直接收進大行李箱，明天最後一天就能兩手空空輕鬆玩！'
        },
        {
          time: '19:00 – 21:00',
          title: '雙人悠閒晚餐（朱拉隆功 Banthat Thong 美食街或市區泰菜）',
          tag: '雙人晚餐',
          desc: '推薦去曼谷年輕人最愛的「朱拉隆功大學美食街（Banthat Thong Rd）」，吃 Jeh O Chula 媽媽麵或 Nueng Nom Nua 爆紅鮮奶烤吐司！'
        }
      ]
    },
    {
      id: 'day6',
      dayNum: 'DAY 06',
      date: '01/05 (二) ➔ 01/06 (三)',
      title: '吞武里西岸順路慢活線：水門寺大佛 ➔ Poomjai Garden ➔ Talat Phlu ➔ 機場',
      summary: '平日零排隊的黃金收尾動線！金色大佛、百年荔枝園下午茶與老字號市場美食一次串聯，充裕前往 BKK 搭 01:50 班機。',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（週二晚間前往機場）',
      banner: 'assets/thonburi-wat-paknam.jpg',
      events: [
        {
          time: '11:00 – 11:30',
          title: '飯店退房 ＆ 大件行李寄放櫃台',
          tag: '輕裝出發',
          desc: '先把大件託運行李寄放在飯店櫃台（隨身只背小包包與相機、行動電源），一身輕便搭 MRT 藍線前往昭披耶河西岸吞武里區。'
        },
        {
          time: '12:00 – 14:30',
          title: '巷弄船麵午餐 ＋ 水門寺金色大佛 & 頂樓琉璃佛塔 (Wat Paknam)',
          tag: '平日清幽免人擠人',
          desc: '搭 MRT 藍線至「Bang Phai 站（1號出口）」步行約 10–12 分鐘（或搭摩托計程車 20 泰銖）。中午先在周邊吃碗泰式船麵避開正午烈日，再進入水門寺拍震撼 20 層樓高金色大佛與 5 樓夢幻翠綠琉璃佛塔！📸 最佳全景機位：寺外運河對岸小橋或河畔小咖啡廳。⚠️ 記得穿有袖上衣與過膝褲裙！',
          copyText: 'Wat Paknam Phasi Charoen, Ratchamongkhon Prasat Alley, Phasi Charoen, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvwXXwEWY4jARC2dj117syBA'
        },
        {
          time: '15:00 – 17:30',
          title: 'Poomjai Garden 百年荔枝園秘境花園下午茶',
          tag: '週二 10:00–18:00 營業',
          desc: '從水門寺叫 Grab / Bolt 過去僅約 10 分鐘車程！擁有百年歷史的荔枝果園改建秘境，平日午後極度悠閒不用排隊，點杯清香「椰子花茶」、泰式傳統精緻甜點與冰咖啡，在河道與綠蔭下徹底放空休息。',
          copyText: 'Poomjai Garden, Bang Khun Thian, Chom Thong, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJORhS4Z2i4jARSQML7FF253k'
        },
        {
          time: '18:00 – 20:30',
          title: '順路晚餐：Talat Phlu 在地美食一級戰區（或回市中心晚餐）',
          tag: '距花園僅 10 分鐘車程',
          desc: '回程順路經過曼谷老饕私藏的「Talat Phlu 火車站市場夜市」！滿滿都是傳承數十年的銅板價老字號（脆皮韭菜粿、泰式紅肉飯、炭火炒河粉、椰奶甜點）。吃飽直接從旁邊「BTS Talat Phlu 站 (S10)」搭深綠線直奔回市中心飯店！',
          copyText: 'Talat Phlu Market, Thon Buri, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJHSZQLl2Y4jARUIviXbIAAQQ'
        },
        {
          time: '21:30 – 22:00',
          title: '回飯店領取行李 ➔ 搭車前往蘇凡納布機場 (BKK)',
          tag: '夜間車程約 35–45 分鐘',
          desc: '回飯店整理戰利品、把外套拿出來穿在身上（回台灣 1 月清晨很冷！），22:00 搭 Grab 前往 BKK 機場，約 22:45 抵達櫃台辦理報到，時間充裕完全不趕。',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJTydCFXdnHTERB3oVT1UZDRI'
        },
        {
          time: '01:50 – 06:30 (+1)',
          title: '1月6日（週三凌晨）VZ566 起飛 ➔ 06:30 平安抵達桃園機場 T1',
          tag: 'VZ566 返台',
          desc: '在飛機上好眠補眠，早晨回到溫暖的家！'
        }
      ]
    }
  ];

  // Render Day Tabs & Itinerary Cards
  const dayTabsEl = document.getElementById('day-tabs');
  const itineraryListEl = document.getElementById('itinerary-list');
  let currentDayFilter = 'all';

  function renderDayTabs() {
    if (!dayTabsEl) return;
    const tabs = [
      { id: 'all', label: '🗓️ 全部 6 日展開' },
      ...ITINERARY_DATA.map((d) => ({ id: d.id, label: `${d.dayNum.replace('0', '')} · ${d.date.split(' ')[0]}` }))
    ];
    dayTabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="day-tab ${currentDayFilter === t.id ? 'active' : ''}" data-day="${t.id}">${t.label}</button>`
      )
      .join('');
  }

  function renderItinerary() {
    if (!itineraryListEl) return;
    const list = currentDayFilter === 'all' ? ITINERARY_DATA : ITINERARY_DATA.filter((d) => d.id === currentDayFilter);

    itineraryListEl.innerHTML = list
      .map((day) => {
        const bannerHtml = day.banner ? `<img src="${day.banner}" alt="${day.title}" class="day-banner-img" loading="lazy" />` : '';
        const eventsHtml = day.events
          .map((ev, idx) => {
            let switcherHtml = '';
            if (ev.plans && ev.plans.length) {
              const groupKey = `${day.id}-ev-${idx}`;
              const btns = ev.plans
                .map(
                  (p, pIdx) =>
                    `<button type="button" class="plan-btn ${pIdx === 0 ? 'active' : ''}" data-plan-group="${groupKey}" data-plan-idx="${pIdx}">${p.label}</button>`
                )
                .join('');
              const panels = ev.plans
                .map(
                  (p, pIdx) =>
                    `<div class="plan-panel" data-panel-group="${groupKey}" data-panel-idx="${pIdx}" style="${pIdx === 0 ? '' : 'display:none;'}">${p.content}</div>`
                )
                .join('');
              switcherHtml = `<div class="plan-switcher"><div class="plan-switcher-tabs">${btns}</div>${panels}</div>`;
            }

            const actions = [];
            if (ev.mapUrl) {
              actions.push(`<a class="btn btn-outline btn-sm" href="${ev.mapUrl}" target="_blank" rel="noopener">🗺️ Google Maps</a>`);
            }
            if (ev.copyText) {
              actions.push(`<button type="button" class="btn btn-outline btn-sm" data-copy="${ev.copyText}">📋 複製司機地址</button>`);
            }
            const actionsHtml = actions.length ? `<div class="timeline-actions">${actions.join('')}</div>` : '';

            return `
              <div class="timeline-item">
                <div class="timeline-time">${ev.time}</div>
                <div class="timeline-content">
                  <div class="timeline-title-row">
                    <h4 class="timeline-title">${ev.title}</h4>
                    <span class="timeline-tag">${ev.tag}</span>
                  </div>
                  <p class="timeline-desc">${ev.desc}</p>
                  ${actionsHtml}
                  ${switcherHtml}
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <article class="day-card">
            <div class="day-card-header">
              <div class="day-title-group">
                <div class="day-badge">
                  <span class="day-badge-num">${day.dayNum}</span>
                  <span class="day-badge-date">${day.date}</span>
                </div>
                <div class="day-heading">
                  <h3>${day.title}</h3>
                  <p>${day.summary}</p>
                </div>
              </div>
              <span class="companion-pill ${day.companionType === 'four' ? 'companion-four' : 'companion-two'}">${day.companionLabel}</span>
            </div>
            ${bannerHtml}
            <div class="timeline">${eventsHtml}</div>
          </article>
        `;
      })
      .join('');
  }

  dayTabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day]');
    if (!btn) return;
    currentDayFilter = btn.getAttribute('data-day');
    renderDayTabs();
    renderItinerary();
  });

  itineraryListEl?.addEventListener('click', (e) => {
    const planBtn = e.target.closest('[data-plan-group]');
    if (!planBtn) return;
    const group = planBtn.getAttribute('data-plan-group');
    const idx = planBtn.getAttribute('data-plan-idx');
    document.querySelectorAll(`[data-plan-group="${group}"]`).forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-plan-idx') === idx);
    });
    document.querySelectorAll(`[data-panel-group="${group}"]`).forEach((p) => {
      p.style.display = p.getAttribute('data-panel-idx') === idx ? 'block' : 'none';
    });
  });

  renderDayTabs();
  renderItinerary();

  // ------------------------------------------------------------------------
  // 4. Curated Recommendation Cards
  // ------------------------------------------------------------------------
  const RECOMMENDATIONS = [
    {
      cat: 'food',
      catLabel: '🍽️ 願望必吃餐廳',
      title: 'The Kitchen Table Bangkok',
      desc: 'W Bangkok 飯店 2F 人氣餐廳！距第一晚黃絲帶山公寓走路僅 9 分鐘（BTS Chong Nonsi 旁），主打豐盛海鮮自助餐、現烤肉排與創意泰菜，四人聚餐氣氛極佳。',
      meta: ['📍 Sathorn / BTS Chong Nonsi', '💡 建議提前於 Hungry Hub / Klook 預訂折扣方案'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Kitchen+Table+W+Bangkok'
    },
    {
      cat: 'cafe',
      catLabel: '🌻 秘境花園下午茶',
      title: 'Poomjai Garden 百年荔枝園',
      desc: '吞武里區百年荔枝園改建的河道秘境咖啡廳，1/5（週二）10:00–18:00 營業！必點清甜椰子花茶、傳統泰式點心盤與泰菜小點，距水門寺車程僅 10 分鐘。',
      meta: ['📍 吞武里區（水門寺車程 10 分）', '🕒 週一～五 10:00–18:00 / 週末 09:00–18:00'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJORhS4Z2i4jARSQML7FF253k'
    },
    {
      cat: 'nature',
      catLabel: '🚲 城市綠洲秘境',
      title: '曼谷綠肺 Bang Krachao 邦喀造',
      desc: '昭披耶河彎道包圍的原始熱帶叢林島！搭 10 泰銖小船過河租單車騎在高架椰林小徑，週六日還有超道地的「邦南彭水上市場」與樹屋咖啡廳。',
      meta: ['📍 Wat Khlong Toei Nok 碼頭搭船 5 分鐘', '📖 含 Yuho1314 綠肺單車完整攻略連結'],
      mapUrl: 'https://yuho1314.com/%e6%9b%bc%e8%b0%b7%e7%8d%a8%e7%89%b9%e6%9c%89%e8%b6%a3%e7%9a%84%e6%97%85%e8%a1%8c%e6%96%b9%e5%bc%8f-%e5%89%8d%e5%be%80%e6%9b%bc%e8%b0%b7%e7%b6%a0%e8%82%ba%e9%82%a6%e5%96%80%e9%80%a0%e6%97%85%e8%a1%8c/',
      linkText: '📖 閱讀綠肺單車攻略'
    },
    {
      cat: 'nature',
      catLabel: '🏺 週末限定市集',
      title: '陶瓷島 Koh Kret 孟族假日市集',
      desc: '只有週六、日 09:00–17:00 熱鬧營業！環島步行逛百年手工陶藝坊、吃酥炸花朵、用迷你陶杯喝泰奶，還能在河畔 Chit Beer 喝精釀啤酒吹河風。',
      meta: ['📍 暖武里 Wat Sanam Nuea 碼頭渡船 3 分鐘', '⚠️ 務必排在 1/2 (六) 或 1/3 (日)'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Koh+Kret+Nonthaburi'
    },
    {
      cat: 'spa',
      catLabel: '💆 質感泰式按摩',
      title: 'Health Land Sathorn ／ Let’s Relax',
      desc: 'Health Land 沙吞館就在你們第一晚飯店附近，獨棟大館 2 小時泰式古法按摩約 THB 650 超划算！喜歡精緻氛圍與免費芒果糯米飯則選 Let’s Relax Spa。',
      meta: ['📍 Health Land Sathorn (近 BTS Surasak/Chong Nonsi)', '💰 預算約 THB 650–1,400 / 人（務必提前預約）'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Health+Land+Sathorn+Bangkok'
    },
    {
      cat: 'spa',
      catLabel: '💆 沙吞高分隱藏版',
      title: 'Perception Blind Massage Sathorn',
      desc: 'Google 高達 4.8 星的設計感盲人專業按摩館！就在沙吞區巷內（離黃絲帶山公寓與 W Bangkok 步行圈），師傅穴位精準力道極好，環境時尚乾淨。',
      meta: ['📍 Sathorn Soi 8（BTS Chong Nonsi 步行 4 分）', '💰 泰式/足部按摩約 THB 500–800 / 90分鐘'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Perception+Blind+Massage+Sathorn'
    },
    {
      cat: 'culture',
      catLabel: '🙏 震撼視覺地標',
      title: '水門寺大佛 Wat Paknam',
      desc: '69 公尺高巨型金色大佛與頂樓翡翠琉璃佛塔，排在 1/5（週二）平日午後參觀避開人潮，走到運河對岸小巷橋上拍大佛與長尾船同框最經典！',
      meta: ['📍 MRT Bang Phai 站 1號出口步行 10 分', '👗 需著有袖上衣與過膝褲裙・免費參觀'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvwXXwEWY4jARC2dj117syBA'
    },
    {
      cat: 'food',
      catLabel: '🍜 在地老字號美食',
      title: 'Talat Phlu 市場＆火車站小吃群',
      desc: '吞武里百年鐵道旁純在地美食聚落！必吃：阿婆脆皮韭菜粿 (Guay Tiew Kui Chai)、Talat Phlu 紅肉脆皮豬飯、泰式炭火炒河粉與斑蘭椰奶糕。',
      meta: ['📍 BTS Talat Phlu / 吞武里火車站旁', '💰 銅板價 THB 40–80 吃到撐！1/5 傍晚順路吃'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJHSZQLl2Y4jARUIviXbIAAQQ'
    },
    {
      cat: 'food',
      catLabel: '🌶️ 沙吞跨年順路泰菜',
      title: 'Somtum Der Silom ／ Baan Khanitha',
      desc: '若 12/31 跨年夜想先在沙吞飯店附近吃飽再去 ICONSIAM，推薦米其林必比登東北泰菜 Somtum Der（炸雞翅與青木瓜沙拉必點）或經典庭園泰菜 Baan Khanitha Sathorn。',
      meta: ['📍 Silom / Sathorn 區（距飯店車程 5–8 分）', '💰 人均約 THB 350–800'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Somtum+Der+Silom+Bangkok'
    }
  ];

  const REC_CATS = [
    { id: 'all', label: '✨ 全部推薦 (9)' },
    { id: 'food', label: '🍽️ 必吃餐廳＆小吃' },
    { id: 'spa', label: '💆 Spa 按摩推薦' },
    { id: 'nature', label: '🚲 秘境＆週末市集' },
    { id: 'cafe', label: '🌻 花園下午茶' },
    { id: 'culture', label: '🙏 文化地標' }
  ];

  let currentRecCat = 'all';
  const recFiltersEl = document.getElementById('rec-filters');
  const recGridEl = document.getElementById('rec-grid');

  function renderRecs() {
    if (!recFiltersEl || !recGridEl) return;
    recFiltersEl.innerHTML = REC_CATS.map(
      (c) =>
        `<button type="button" class="day-tab ${currentRecCat === c.id ? 'active' : ''}" data-rec-cat="${c.id}">${c.label}</button>`
    ).join('');

    const items = currentRecCat === 'all' ? RECOMMENDATIONS : RECOMMENDATIONS.filter((r) => r.cat === currentRecCat);
    recGridEl.innerHTML = items
      .map(
        (r) => `
        <article class="rec-card">
          <div>
            <span class="rec-cat">${r.catLabel}</span>
            <h4>${r.title}</h4>
            <p>${r.desc}</p>
          </div>
          <div>
            <div class="rec-meta">
              ${r.meta.map((m) => `<span>${m}</span>`).join('')}
            </div>
            <div style="margin-top: 12px;">
              <a class="btn btn-outline btn-sm" href="${r.mapUrl}" target="_blank" rel="noopener">${r.linkText || '🗺️ 查看地圖位置'}</a>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  recFiltersEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rec-cat]');
    if (!btn) return;
    currentRecCat = btn.getAttribute('data-rec-cat');
    renderRecs();
  });
  renderRecs();

  // ------------------------------------------------------------------------
  // 5. Interactive Budget Planner (with localStorage persistence)
  // ------------------------------------------------------------------------
  const BUDGET_STORAGE_KEY = 'bkk2627_budget_v1';
  const THB_TO_TWD = 0.96; // 1 THB ≈ 0.96 TWD

  const defaultBudgetState = {
    viewMode: 'single', // 'single' | 'couple'
    firstNightSplit: 'room', // 'room' ($1053/p) | 'person' ($2106/p)
    otherNightsPerPerson: 4800, // 1/1-1/4 (4 nights, ~$1,200/night per person)
    foodPerPerson: 6200, // 6 days meals + The Kitchen Table + Poomjai Garden + night markets
    spaPerPerson: 1800, // 2 massage sessions
    transportPerPerson: 1800, // Airport Grab, BTS/MRT, ferries, bike rental, Grab splits
    miscPerPerson: 1600 // Grand Palace THB 500, eSIM, travel insurance, small snacks
  };

  let budgetState = { ...defaultBudgetState };
  try {
    const saved = JSON.parse(localStorage.getItem(BUDGET_STORAGE_KEY) || 'null');
    if (saved) budgetState = { ...defaultBudgetState, ...saved };
  } catch {
    // ignore storage errors
  }

  function saveBudgetState() {
    try {
      localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budgetState));
    } catch {
      // ignore
    }
  }

  const FIXED_FLIGHT = 11091;
  const FIXED_FIRST_NIGHT_RAW = 2106;
  const FIXED_KLOOK_TOUR = 974;

  const VARIABLE_FIELDS = [
    {
      key: 'otherNightsPerPerson',
      icon: '🏨',
      title: '1/1–1/4 後四晚住宿預估（每人）',
      note: '4 晚雙人房或四人合住分攤（以每晚每人 NT$1,200 為基準可調）',
      min: 2400,
      max: 12000,
      step: 200,
      color: '#D9A441'
    },
    {
      key: 'foodPerPerson',
      icon: '🍽️',
      title: '6 日餐飲＋The Kitchen Table＋下午茶＋夜市',
      note: '含一頓 W 飯店大餐、Poomjai 花園下午茶、夜市與日常泰菜',
      min: 3000,
      max: 14000,
      step: 200,
      color: '#CF5C36'
    },
    {
      key: 'spaPerPerson',
      icon: '💆',
      title: '泰式按摩 ＆ Spa 體驗',
      note: '預估 2 次按摩（平價泰式古法＋質感精油 Spa）',
      min: 500,
      max: 6000,
      step: 100,
      color: '#8867B8'
    },
    {
      key: 'transportPerPerson',
      icon: '🚇',
      title: '曼谷當地交通（機場接駁＋BTS/MRT＋Grab＋渡船單車）',
      note: '1/1–1/3 四人分攤計程車超省，含機場來回與綠肺租腳踏車',
      min: 800,
      max: 4500,
      step: 100,
      color: '#2C8C85'
    },
    {
      key: 'miscPerPerson',
      icon: '🎫',
      title: '門票＋eSIM網卡＋旅平險＋小額伴手禮',
      note: '含大皇宮門票 THB 500、6日網卡、保險與零食小採買',
      min: 800,
      max: 8000,
      step: 100,
      color: '#5E9C76'
    }
  ];

  const budgetRowsEl = document.getElementById('budget-rows');

  function formatTWD(n) {
    return 'NT$ ' + Math.round(n).toLocaleString('en-US');
  }

  function renderBudgetInputs() {
    if (!budgetRowsEl) return;
    const mult = budgetState.viewMode === 'couple' ? 2 : 1;
    const firstNightPerPerson = budgetState.firstNightSplit === 'room' ? FIXED_FIRST_NIGHT_RAW / 2 : FIXED_FIRST_NIGHT_RAW;

    const fixedHtml = `
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">✈️ 泰越捷來回機票 (VZ567 / VZ566) <span class="status-chip chip-confirmed">已確認</span></div>
            <div class="budget-note">單人 TWD 11,091</div>
          </div>
          <div class="budget-amount">${formatTWD(FIXED_FLIGHT * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🏡 12/31 第一晚住宿：黃絲帶山精品套房公寓 <span class="status-chip chip-confirmed">已訂房</span></div>
            <div class="budget-note">${
              budgetState.firstNightSplit === 'room'
                ? '雙人房總價 NT$ 2,106（每人分攤 NT$ 1,053）'
                : '以單人 NT$ 2,106 計算'
            }</div>
          </div>
          <div class="budget-amount">${formatTWD(firstNightPerPerson * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🛶 Klook 丹嫩莎朵水上市場＆美功鐵道一日遊 <span class="status-chip chip-pending">預計預訂</span></div>
            <div class="budget-note">1/4 行程，單人 NT$ 974（線上刷卡免帶泰銖現金）</div>
          </div>
          <div class="budget-amount">${formatTWD(FIXED_KLOOK_TOUR * mult)}</div>
        </div>
      </div>
    `;

    const varHtml = VARIABLE_FIELDS.map(
      (f) => `
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">${f.icon} ${f.title}</div>
            <div class="budget-note">${f.note}</div>
          </div>
          <div class="budget-amount" id="amt-${f.key}">${formatTWD(budgetState[f.key] * mult)}</div>
        </div>
        <div class="budget-slider-row">
          <input type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${budgetState[f.key]}" data-budget-slider="${f.key}" aria-label="${f.title}" />
          <input type="number" class="budget-num-input" min="${f.min}" max="${f.max * 2}" step="${f.step}" value="${budgetState[f.key]}" data-budget-input="${f.key}" aria-label="${f.title} 單人金額" />
        </div>
      </div>
    `
    ).join('');

    budgetRowsEl.innerHTML = fixedHtml + varHtml;
  }

  function updateBudgetSummary() {
    const mult = budgetState.viewMode === 'couple' ? 2 : 1;
    const firstNightPerPerson = budgetState.firstNightSplit === 'room' ? FIXED_FIRST_NIGHT_RAW / 2 : FIXED_FIRST_NIGHT_RAW;

    const flightVal = FIXED_FLIGHT * mult;
    const stayVal = (firstNightPerPerson + Number(budgetState.otherNightsPerPerson)) * mult;
    const foodVal = Number(budgetState.foodPerPerson) * mult;
    const spaAndTourVal = (FIXED_KLOOK_TOUR + Number(budgetState.spaPerPerson)) * mult;
    const transitMiscVal = (Number(budgetState.transportPerPerson) + Number(budgetState.miscPerPerson)) * mult;

    const grandTotal = flightVal + stayVal + foodVal + spaAndTourVal + transitMiscVal;
    const thbEquivalent = Math.round(grandTotal / THB_TO_TWD);

    // Update each displayed row amount
    VARIABLE_FIELDS.forEach((f) => {
      const amtEl = document.getElementById(`amt-${f.key}`);
      if (amtEl) amtEl.textContent = formatTWD(budgetState[f.key] * mult);
    });

    document.getElementById('summary-mode-label').textContent =
      budgetState.viewMode === 'couple'
        ? '👫 雙人預估總花費（我＋偉琪・6天5夜全包）'
        : '👤 單人預估總花費（6天5夜全包）';
    document.getElementById('summary-total-twd').textContent = formatTWD(grandTotal);
    document.getElementById('summary-total-thb').textContent = `折合約 THB ${thbEquivalent.toLocaleString('en-US')}（以 1 THB ≈ ${THB_TO_TWD} TWD 估算）`;

    const segments = [
      { label: '來回機票', val: flightVal, color: '#58B4AE' },
      { label: '5晚住宿合計', val: stayVal, color: '#F3CB78' },
      { label: '餐飲＆下午茶', val: foodVal, color: '#E87A56' },
      { label: '一日遊＆Spa按摩', val: spaAndTourVal, color: '#A58AD6' },
      { label: '當地交通＆門票雜支', val: transitMiscVal, color: '#77B88F' }
    ];

    const barEl = document.getElementById('budget-stacked-bar');
    const listEl = document.getElementById('budget-breakdown-list');
    if (barEl && listEl) {
      barEl.innerHTML = segments
        .map((s) => {
          const pct = grandTotal > 0 ? ((s.val / grandTotal) * 100).toFixed(1) : 0;
          return `<div class="stacked-seg" style="width:${pct}%; background:${s.color};" title="${s.label}: ${formatTWD(s.val)}"></div>`;
        })
        .join('');

      listEl.innerHTML = segments
        .map((s) => {
          const pct = grandTotal > 0 ? Math.round((s.val / grandTotal) * 100) : 0;
          return `
            <div class="breakdown-item">
              <span><i class="dot-key" style="background:${s.color};"></i>${s.label} (${pct}%)</span>
              <strong style="font-family:var(--font-mono);">${formatTWD(s.val)}</strong>
            </div>
          `;
        })
        .join('');
    }

    // Recommended Thai Baht Cash (Night markets, ferries, bike rental, street food, tips ~60% of local spend; W hotel/Grab/BigC can swipe card)
    const localCashPerPersonTHB = Math.round(
      ((Number(budgetState.foodPerPerson) * 0.6 +
        Number(budgetState.transportPerPerson) * 0.55 +
        Number(budgetState.spaPerPerson) * 0.5 +
        800) /
        THB_TO_TWD) /
        500
    ) * 500;
    const cashEl = document.getElementById('cash-recommendation');
    if (cashEl) {
      cashEl.innerHTML = `
        💡 <strong>泰銖換匯建議：</strong><br />
        扣除線上已刷卡的機票、住宿、Klook、Grab 與 W 飯店大餐，建議<strong>每人實際兌換約 THB ${localCashPerPersonTHB.toLocaleString('en-US')} 泰銖現金</strong>（雙人共約 THB ${(localCashPerPersonTHB * 2).toLocaleString('en-US')}）用於夜市、船麵、渡輪、租腳踏車與按摩小費。<br />
        <span style="opacity:0.85;">⚠️ 海關備查提醒：泰國移民局規定隨身需備有等值 20,000 泰銖／人之現金（台幣或美金現鈔皆算，不一定要全換成泰銖）。</span>
      `;
    }
  }

  function syncToggleButtons() {
    document.querySelectorAll('#view-mode-toggle button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mode') === budgetState.viewMode);
    });
    document.querySelectorAll('#room-split-toggle button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-split') === budgetState.firstNightSplit);
    });
  }

  document.getElementById('view-mode-toggle')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mode]');
    if (!btn) return;
    budgetState.viewMode = btn.getAttribute('data-mode');
    saveBudgetState();
    syncToggleButtons();
    renderBudgetInputs();
    updateBudgetSummary();
  });

  document.getElementById('room-split-toggle')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-split]');
    if (!btn) return;
    budgetState.firstNightSplit = btn.getAttribute('data-split');
    saveBudgetState();
    syncToggleButtons();
    renderBudgetInputs();
    updateBudgetSummary();
  });

  budgetRowsEl?.addEventListener('input', (e) => {
    const sliderKey = e.target.getAttribute('data-budget-slider');
    const inputKey = e.target.getAttribute('data-budget-input');
    const key = sliderKey || inputKey;
    if (!key) return;
    const val = Math.max(0, Number(e.target.value) || 0);
    budgetState[key] = val;
    if (sliderKey) {
      const numEl = budgetRowsEl.querySelector(`[data-budget-input="${key}"]`);
      if (numEl) numEl.value = val;
    } else {
      const rangeEl = budgetRowsEl.querySelector(`[data-budget-slider="${key}"]`);
      if (rangeEl) rangeEl.value = val;
    }
    saveBudgetState();
    updateBudgetSummary();
  });

  syncToggleButtons();
  renderBudgetInputs();
  updateBudgetSummary();

  // ------------------------------------------------------------------------
  // 6. Interactive Pre-Departure Checklist (with localStorage)
  // ------------------------------------------------------------------------
  const CHECKLIST_STORAGE_KEY = 'bkk2627_checklist_v1';
  const CUSTOM_TODOS_KEY = 'bkk2627_custom_todos_v1';

  const DEFAULT_CHECKLIST_COLS = [
    {
      id: 'col-booking',
      title: '1. 訂房與熱門行程預約',
      sub: '建議出發前 2 週完成',
      items: [
        { id: 'c_hotel_1', text: '12/31 黃絲帶山精品套房公寓訂房憑證', sub: '✓ 已完成訂房！建議存離線 PDF / 英文地址', defaultChecked: true },
        { id: 'c_hotel_2', text: '確認 1/1–1/4 後四晚曼谷住宿', sub: '與文洋、阿轍討論續住沙吞或改住 Asok / Siam' },
        { id: 'c_kitchen', text: '預約 The Kitchen Table (W Bangkok)', sub: '可先查 Hungry Hub / Klook 餐券折扣並訂位' },
        { id: 'c_klook', text: '預訂 1/4 Klook 丹嫩莎朵＆美功鐵道一日遊', sub: '每人 NT$ 974，確認集合地點與時間' },
        { id: 'c_spa', text: '預約跨年連假期間的泰式 Spa 按摩', sub: '元旦連假熱門館易客滿，建議提前線上預約' },
        { id: 'c_esim', text: '購買泰國 6 日 eSIM 或實體上網卡＋旅平險', sub: '建議含泰國門號方便註冊 Grab / Bolt' }
      ]
    },
    {
      id: 'col-entry',
      title: '2. 入境文件與必載 App',
      sub: '⚠️ 12/28 起（抵達前 72h 內）必辦！',
      items: [
        { id: 'c_passport', text: '檢查護照效期需滿 6 個月以上', sub: '台灣護照免簽入境可停留 30 天' },
        { id: 'c_tdac', text: '線上免費填寫「TDAC 泰國數位入境卡」', sub: '抵達前 72 小時內至官方 tdac.immigration.go.th 填寫並截圖 QR Code！' },
        { id: 'c_apps', text: '下載 Grab ＆ Bolt 並先在台灣綁好信用卡', sub: '省去當地收跨國簡訊認證麻煩，四人叫車超便宜' },
        { id: 'c_flight_doc', text: '儲存電子機票（含 1/6 回程）與訂房證明', sub: '供泰國海關抽查備用' },
        { id: 'c_cash', text: '準備泰銖／台幣或美金現鈔（SuperRich 換匯）', sub: '留意入境抽查規定（個人等值 20,000 THB／家庭 40,000 THB 現金）' }
      ]
    },
    {
      id: 'col-packing',
      title: '3. 行李打包＆穿著提醒',
      sub: '出發前 1–2 天清點',
      items: [
        { id: 'c_temple_wear', text: '大皇宮＆水門寺合規服裝（2套）', sub: '有袖上衣＋過膝長褲或長裙（禁止無袖、短褲、緊身瑜珈褲、破褲）' },
        { id: 'c_bike_gear', text: '綠肺騎單車：防曬乳、墨鏡、遮陽帽、防蚊液', sub: '叢林與河岸蚊蟲較多，也可以去泰國 7-11 買粉紅蓋防蚊液' },
        { id: 'c_jacket', text: '一件保暖外套（1/6 清晨 06:30 回台灣穿）', sub: '曼谷 26–32°C 很熱，但桃機 1 月清晨很冷＋機上冷氣強' },
        { id: 'c_powerbank', text: '行動電源＆充電線（務必隨身登機不可託運！）', sub: '確認行動電源本體標示清楚 Wh / mAh 容量' },
        { id: 'c_meds', text: '個人常備藥、腸胃藥、OK繃與雨具', sub: '泰國插座 220V（兩孔扁插頭與台灣相容，三孔才需轉接頭）' }
      ]
    }
  ];

  let checkedMap = {};
  let customTodos = [];

  function loadChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || 'null');
      if (saved) {
        checkedMap = saved;
      } else {
        DEFAULT_CHECKLIST_COLS.forEach((col) =>
          col.items.forEach((it) => {
            if (it.defaultChecked) checkedMap[it.id] = true;
          })
        );
      }
      customTodos = JSON.parse(localStorage.getItem(CUSTOM_TODOS_KEY) || '[]');
    } catch {
      checkedMap = { c_hotel_1: true };
      customTodos = [];
    }
  }

  function saveChecklist() {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
      localStorage.setItem(CUSTOM_TODOS_KEY, JSON.stringify(customTodos));
    } catch {
      // ignore
    }
  }

  const checklistGridEl = document.getElementById('checklist-grid');

  function renderChecklist() {
    if (!checklistGridEl) return;
    let totalCount = 0;
    let doneCount = 0;

    const colsHtml = DEFAULT_CHECKLIST_COLS.map((col, colIdx) => {
      const extraItems = colIdx === 2 ? customTodos : [];
      const allItems = [...col.items, ...extraItems];

      const itemsHtml = allItems
        .map((it) => {
          totalCount++;
          const isChecked = Boolean(checkedMap[it.id]);
          if (isChecked) doneCount++;
          return `
            <label class="check-item ${isChecked ? 'checked' : ''}">
              <input type="checkbox" data-check-id="${it.id}" ${isChecked ? 'checked' : ''} />
              <div>
                <span>${it.text}</span>
                ${it.sub ? `<small class="check-sub">${it.sub}</small>` : ''}
              </div>
            </label>
          `;
        })
        .join('');

      return `
        <div class="checklist-col">
          <h3>${col.title}</h3>
          <div class="checklist-col-sub">${col.sub}</div>
          <div class="check-items">${itemsHtml}</div>
        </div>
      `;
    }).join('');

    checklistGridEl.innerHTML = colsHtml;

    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    const countText = document.getElementById('checklist-count-text');
    const fillEl = document.getElementById('checklist-progress-fill');
    if (countText) countText.textContent = `${doneCount} / ${totalCount} 已完成 (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  checklistGridEl?.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-check-id]');
    if (!cb) return;
    const id = cb.getAttribute('data-check-id');
    checkedMap[id] = cb.checked;
    saveChecklist();
    renderChecklist();
  });

  document.getElementById('reset-checklist-btn')?.addEventListener('click', () => {
    checkedMap = { c_hotel_1: true };
    customTodos = [];
    saveChecklist();
    renderChecklist();
    showToast('已重置行前準備清單');
  });

  document.getElementById('custom-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('custom-todo-input');
    const text = (input?.value || '').trim();
    if (!text) return;
    const id = 'custom_' + Date.now();
    customTodos.push({ id, text, sub: '自訂待辦事項' });
    input.value = '';
    saveChecklist();
    renderChecklist();
    showToast('✨ 已新增待辦事項！');
  });

  loadChecklist();
  renderChecklist();
})();
