/* ==========================================================================
   曼谷四人行 BKK '26-'27 Interactive Travel Companion Logic & Data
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
      el.textContent = '🎉 曼谷四人行旅途進行中！';
    } else {
      el.textContent = '✨ 曼谷跨年美好回憶封存';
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
      showToast('📋 已複製英文地址！');
    }
  });

  // ------------------------------------------------------------------------
  // 3. 6-Day Updated Itinerary Data (All places in 中文（English）)
  // ------------------------------------------------------------------------
  const ITINERARY_DATA = [
    {
      id: 'day1',
      dayNum: 'DAY 01',
      date: '12/31 (四)',
      title: '抵達曼谷（Bangkok）➔ 入住沙吞區（Sathorn）➔ 暹羅天地（ICONSIAM）跨年煙火',
      summary: '直奔沙吞精品公寓放行李，輕裝搭空鐵（BTS）前往昭披耶河（Chao Phraya River）迎接璀璨跨年煙火！',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（雙人跨年夜）',
      banner: 'assets/hero-iconsiam-nye.jpg',
      events: [
        {
          time: '15:20 – 18:25',
          title: '桃園國際機場 T1（Taoyuan Airport T1, TPE）➔ 曼谷蘇凡納布機場（Suvarnabhumi Airport, BKK）',
          tag: '泰越捷航空 VZ567',
          desc: '建議 12:40 抵達桃機 T1 報到。落地前確認手機已截圖保存「泰國數位入境卡（TDAC）QR Code」，預計 19:30–19:45 完成通關與提領行李。'
        },
        {
          time: '19:40 – 20:35',
          title: '前往沙吞區（Sathorn）：黃絲帶山精品套房公寓（Yellow Ribbon Hills Boutique Suites）辦理入住',
          tag: '車程約 50 分鐘',
          desc: '首推直接叫 Grab 或機場排班計程車走高速公路直達沙吞區（Sathorn），省去拖大行李轉乘體力；若想零塞車可搭機場快線至瑪卡珊站（ARL Makkasan）轉地鐵是隆站（MRT Si Lom）與空鐵鐘那席站（BTS Chong Nonsi）步行 6 分鐘。',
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
              label: '方案 A：沙吞／是隆區（Sathorn / Silom）吃完再出發',
              content: '直接在空鐵鐘那席站（BTS Chong Nonsi）與是隆區（Silom）周邊吃米其林推薦東北泰菜「頌丹樂（Somtum Der Silom）」或「Charm Eatery and Bar」，吃飽 22:00 再搭空鐵過河看煙火，不怕百貨餐廳客滿。'
            },
            {
              label: '方案 B：直奔暹羅天地 G 樓室內水上市場（SOOKSIAM, ICONSIAM）',
              content: '若 20:15 前辦妥入住，直接搭空鐵鐘那席站（BTS Chong Nonsi, S3）➔ 空鐵吞武里站（BTS Krung Thon Buri, S7）轉金線到暹羅天地（ICONSIAM），在 G 樓室內水上市場（SOOKSIAM）吹冷氣吃烤河蝦、泰式船麵與芒果糯米飯！'
            }
          ]
        },
        {
          time: '22:30 – 00:15',
          title: '暹羅天地（ICONSIAM）河濱廣場跨年倒數 ＆ 1,400 公尺煙火秀',
          tag: '跨年重頭戲',
          desc: '昭披耶河（Chao Phraya River）畔長達 1,400 公尺的跨年煙火大秀！若河濱公園（River Park）主舞台人潮已滿，也可在商場高樓露台或鄭皇橋（Taksin Bridge）河岸欣賞全景。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=ICONSIAM+Bangkok'
        },
        {
          time: '00:30 – 01:30',
          title: '煙火散場黃金動線 ➔ 返回黃絲帶山精品套房公寓（Yellow Ribbon Hills Boutique Suites）',
          tag: '空鐵 BTS 延長至 02:00',
          desc: '千萬別叫計程車！建議先在商場內小逛 25 分鐘避開第一波人潮，接著從暹羅天地（ICONSIAM）步行 16 分鐘（或搭金線）至「空鐵吞武里站（BTS Krung Thon Buri, S7）」，搭深綠線僅 4 站（8 分鐘）即達「空鐵鐘那席站（BTS Chong Nonsi, S3）」，步行 6 分鐘回房！'
        }
      ]
    },
    {
      id: 'day2',
      banner: 'assets/skyline.webp',
      dayNum: 'DAY 02',
      date: '01/01 (五)',
      title: '智選假日酒店四人會合 ➔ 曼谷 W 酒店（W Bangkok）元旦午餐 ➔ 逛百貨＋按摩＋Shake Shack',
      summary: '四人住同一間沙吞智選假日酒店！中午 13:00 散步 4 分鐘去隔壁曼谷 W 酒店享用元旦大餐，下午輕鬆逛百貨、按摩與吃漢堡。',
      companionType: 'four',
      companionLabel: '🙌 四人合體（我、偉琪、文洋、阿徹）',
      events: [
        {
          time: '09:50 – 12:30',
          title: '曼谷沙吞智選假日酒店（Holiday Inn Express Bangkok Sathorn）寄放行李＆四人會合',
          tag: '四人住同一間飯店',
          desc: '文洋＆阿徹 09:50 抵達曼谷蘇凡納布機場（Suvarnabhumi Airport, BKK，華航 CI833），出關搭車預計 11:30–12:00 抵達飯店寄放行李；我＆偉琪睡飽從黃絲帶山公寓（Yellow Ribbon Hills）退房，散步 9 分鐘（750 公尺）過來智選假日酒店會合寄放行李！',
          copyText: 'Holiday Inn Express Bangkok Sathorn, 51 Soi Pipat, Silom, Bangrak, Bangkok 10500',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Express+Bangkok+Sathorn'
        },
        {
          time: '13:00 – 15:00',
          title: '元旦慶祝午餐：曼谷 W 酒店二樓餐廳（The Kitchen Table, W Bangkok 2F）',
          tag: '✓ 已訂位 13:00 · 約 NT$ 964/人',
          desc: '從智選假日酒店走路只要 4 分鐘（350 公尺）直達隔壁曼谷 W 酒店（W Bangkok）！享用豐盛精緻的元旦午間盛宴，四人舒舒服服在時尚冷氣空間慶祝新年第一天。',
          image: 'assets/w-bangkok-kitchen-table.jpg',
          imageCaption: '✨ 已預訂 1/1 13:00 元旦午餐：曼谷 W 酒店二樓餐廳（The Kitchen Table, W Bangkok 2F）',
          copyText: 'The Kitchen Table, W Bangkok, 106 North Sathorn Road, Silom, Bangrak, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Kitchen+Table+W+Bangkok'
        },
        {
          time: '15:15 – 18:15',
          title: '辦理進房稍作休息 ➔ 暹羅與中央世界百貨商圈（Siam Paragon & CentralWorld）逛街',
          tag: '冷氣百貨漫遊',
          desc: '吃飽走 4 分鐘回飯店領房卡把行李推進房間，接著從空鐵鐘那席站（BTS Chong Nonsi）搭空鐵前往暹羅站（BTS Siam）／奇隆站（BTS Chit Lom），逛中央世界購物中心（CentralWorld）、暹羅百麗宮（Siam Paragon）或新地標曼谷一號商場（One Bangkok）！',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=CentralWorld+Bangkok'
        },
        {
          time: '18:30 – 20:30',
          title: '泰式 Spa 按摩放鬆體驗',
          tag: '舒緩充電',
          desc: '逛完街來場 90–120 分鐘泰式古法或精油按摩！推薦飯店步行圈的高評價設計盲人按摩「知覺盲人專業按摩沙吞店（Perception Blind Massage Sathorn）」、大館「健康之地沙吞館（Health Land Sathorn）」，或百貨內的「Let’s Relax Spa」。'
        },
        {
          time: '20:45 – 22:15',
          title: '晚餐／宵夜：奶昔大哥美式漢堡（Shake Shack）',
          tag: '四人合體必吃願望',
          desc: '中午 W 酒店吃很飽，晚上按完摩吃漢堡最剛好！推薦「中央世界購物中心旗艦店（Shake Shack CentralWorld, 1F Groove Zone）」或距飯店車程 8 分鐘的「曼谷一號商場店（Shake Shack One Bangkok, 2F Parade Zone）」，必點招牌牛肉堡配泰國限定香蘭葉奶昔（Pandan Shake）！（若這晚太飽也可彈性改至 1/2 或 1/3 吃）',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shake+Shack+CentralWorld+Bangkok'
        }
      ]
    },
    {
      id: 'day3',
      banner: 'assets/grand-palace.webp',
      dayNum: 'DAY 03',
      date: '01/02 (六)',
      title: '大皇宮 ＆ 玉佛寺（The Grand Palace）➔ 塔田碼頭河岸漫步（Tha Tien Pier）➔ 曼谷夜市',
      summary: '刪掉路途較遠的陶瓷島後節奏超舒服！白天深度走訪皇室建築與鄭王廟河岸咖啡廳，晚上四人一起逛曼谷特色夜市。',
      companionType: 'four',
      companionLabel: '🙌 四人合體（經典古蹟＆河岸日）',
      events: [
        {
          time: '08:30 – 09:45',
          title: '享用曼谷沙吞智選假日酒店（Holiday Inn Express Bangkok Sathorn）免費早餐',
          tag: '飯店免費早餐',
          desc: '在飯店悠閒吃早餐補充體力，出門前確認四人服裝符合大皇宮規定（有袖上衣＋過膝長褲或過膝長裙）。'
        },
        {
          time: '10:15 – 13:30',
          title: '大皇宮 ＆ 玉佛寺（The Grand Palace & Wat Phra Kaew）',
          tag: '市中心經典必訪',
          desc: '四人從沙吞飯店合叫一台 Grab 約 20–25 分鐘直達（或搭空鐵至鄭皇橋站 BTS Saphan Taksin 轉搭昭披耶河觀光船吹河風前往）。上午參觀比午後涼爽許多，金碧輝煌的皇室佛塔與壁畫超好拍！⚠️ 不可穿無袖、短褲、破洞牛仔褲或緊身瑜珈褲。',
          copyText: 'The Grand Palace, Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Bangkok'
        },
        {
          time: '13:45 – 16:45',
          title: '塔田碼頭河岸漫步（Tha Tien Pier）＆ 臥佛寺／鄭王廟景觀咖啡廳（Wat Pho & Wat Arun）',
          tag: '昭披耶河岸風光',
          image: 'assets/wat-arun.webp',
          imageCaption: '從昭披耶河眺望鄭王廟',
          desc: '走出大皇宮南側就是極具老城韻味的塔田碼頭區（Tha Tien），可在河岸景觀餐廳吃泰式午餐、喝冰咖啡遠眺對岸純白壯麗的鄭王廟（Wat Arun），或搭渡輪 3 分鐘過河近距離拍鄭王廟瓷磚佛塔、順遊臥佛寺（Wat Pho）。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tha+Tien+Pier+Bangkok'
        },
        {
          time: '18:00 – 21:30',
          title: '四人週六之夜：曼谷夜市大探索（或曼谷一號商場 One Bangkok ＋ Shake Shack）',
          tag: '週六夜晚二選一',
          desc: '傍晚先回飯店小憩沖涼或直接出發，四人可現場決定今晚主題：',
          plans: [
            {
              label: '方案 A：席娜卡琳火車夜市（Train Night Market Srinakarin）或喬德夜市（Jodd Fairs Ratchada）',
              content: '週六推薦四人合叫 Grab 去週末限定的巨無霸復古「席娜卡琳火車夜市（Train Night Market Srinakarin）」看老飛機、逛古著倉庫與吃平價海鮮燒烤；想省車程則搭地鐵直達「喬德夜市拉差達新址（Jodd Fairs Ratchada）」吃火山排骨！'
            },
            {
              label: '方案 B：曼谷一號新地標商場（One Bangkok）吃奶昔大哥漢堡（Shake Shack）＋高空小酌',
              content: '若 1/1 還沒吃到奶昔大哥漢堡（Shake Shack），今晚去離沙吞飯店僅 8 分鐘車程的全新頂級地標「曼谷一號（One Bangkok, 2F Parade Zone）」吃漢堡逛街，餐後再去沙吞像素大廈高空酒吧（Mahanakhon SkyBar）看夜景！'
            }
          ]
        }
      ]
    },
    {
      id: 'day4',
      dayNum: 'DAY 04',
      date: '01/03 (日)',
      title: '四人早午餐＆附近逛逛送機 ➔ 下午雙人曼谷綠肺（Bang Krachao）單車漫遊',
      summary: '早上四人悠閒吃早午餐並在沙吞周邊散步，中午送文洋＆阿徹去機場後，下午從沙吞 15 分鐘直達碼頭騎單車遊綠肺，時間超順完全不趕！',
      companionType: 'four',
      companionLabel: '🙌 上午四人早午餐 ➔ 👫 下午雙人綠肺單車',
      banner: 'assets/bang-krachao-cycling.jpg',
      events: [
        {
          time: '09:30 – 13:30',
          title: '四人悠閒早午餐 ＆ 沙吞／是隆／倫披尼周邊逛逛（Sathorn / Silom / One Bangkok）',
          tag: '同住一間飯店超方便',
          desc: '不用奔波趕景點！睡飽一起吃早午餐（除了飯店早餐，也可去飯店附近的質感早午餐名店 Luka Cafe Sathorn，或搭車 8 分鐘到曼谷一號商場 One Bangkok 吃 Shake Shack 當午餐＋逛街買伴手禮）。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=One+Bangkok'
        },
        {
          time: '13:45 – 14:15',
          title: '返回曼谷沙吞智選假日酒店（Holiday Inn Express Bangkok Sathorn）送文洋＆阿徹前往機場',
          tag: '銜接 17:50 華航 CI836',
          desc: '回飯店領取寄放行李，約 14:00–14:15 送文洋＆阿徹搭車前往曼谷蘇凡納布機場（Suvarnabhumi Airport, BKK），車程約 45 分鐘，15:00 抵達機場報到非常充裕！'
        },
        {
          time: '14:15 – 14:40',
          title: '我＆偉琪搭車前往孔提諾寺渡船碼頭（Wat Khlong Toei Nok Pier）搭小船過河',
          tag: '沙吞出發車程僅 15 分鐘！',
          desc: '為什麼下午去曼谷綠肺完全不會太趕？因為沙吞區（Sathorn）離孔提碼頭超近！搭 Grab 僅 12–15 分鐘就到「孔提諾寺碼頭（Wat Khlong Toei Nok Pier）」，再搭 5 分鐘跨河長尾船上島，碼頭旁直接租腳踏車或電動單車（渡船營運至 18:30–19:00）。',
          copyText: 'Wat Khlong Toei Nok Pier, Khlong Toei, Bangkok',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Wat+Khlong+Toei+Nok+Pier'
        },
        {
          time: '14:40 – 17:45',
          title: '曼谷綠肺・邦喀造（Bang Krachao）午後叢林單車漫遊',
          tag: '午後斜陽涼爽不曬',
          desc: '1 月午後 14:40–17:45 陽光斜射比正午舒服很多！💡 順路秘訣：若想順逛週末限定的「邦南彭水上市場（Bang Nam Phueng Floating Market，約 16:00 陸續收攤）」，一上島先騎 15 分鐘去市場喝椰子水吃小點；接著 15:30–17:30 黃金夕陽時段悠閒騎進「綠肺森林公園（Sri Nakhon Khuean Khan Park）」高架棕櫚單車道與「曼谷樹屋咖啡廳（Bangkok Tree House）」，17:45 日落前還車搭船過河，3 小時綽綽有餘！',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Nakhon+Khuean+Khan+Park+Bang+Krachao'
        },
        {
          time: '18:30 – 21:00',
          title: '返回市區雙人晚餐 ＆ 足部按摩放鬆',
          tag: '雙人愜意夜晚',
          desc: '騎完單車回市區吃頓泰式海鮮或去喬德夜市（Jodd Fairs Ratchada），睡前在沙吞按個腳徹底放鬆！'
        }
      ]
    },
    {
      id: 'day5',
      banner: 'assets/floating-market.webp',
      dayNum: 'DAY 05',
      date: '01/04 (一)',
      title: '近郊雙經典一日遊：丹嫩莎朵水上市場（Damnoen Saduak）＆ 美功鐵道市場（Maeklong）',
      summary: '參加 Klook 一日遊專車接送免煩惱交通，輕鬆收集手搖船與火車貼身進站奇景！',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（雙人近郊小旅行）',
      events: [
        {
          time: '08:00 – 15:30',
          title: 'Klook 丹嫩莎朵水上市場（Damnoen Saduak Floating Market）＆ 美功鐵道市場（Maeklong Railway Market）',
          tag: '預計預訂 · NT$ 974/人',
          image: 'assets/maeklong.webp',
          imageCaption: '美功鐵道市場的列車與攤位',
          desc: '市區集合搭冷氣專車出發：① 搭乘手搖船穿梭熱鬧的「丹嫩莎朵水上市場（Damnoen Saduak Floating Market）」吃船上現煮米粉湯與椰子冰 ② 親眼見證「美功鐵道市場（Maeklong Railway Market）」火車鳴笛貼身進站、攤販 30 秒極速收棚奇景！',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Maeklong+Railway+Market'
        },
        {
          time: '16:00 – 18:30',
          title: '返回曼谷市區 ➔ 大Ｃ超市（Big C Supercenter）伴手禮小採買',
          tag: '打包前輕鬆買',
          desc: '一日團通常於暹羅商圈（Siam）或阿索克（Asok）解散。趁今晚回沙吞智選假日酒店整理行李前，順路買齊手標泰奶、皇家蜂蜜、Pocky 與鼻通直接收進大行李箱，明天最後一天就能兩手空空輕鬆玩！'
        },
        {
          time: '19:00 – 21:00',
          title: '雙人晚餐：朱拉隆功大學美食街（Banthat Thong Road）',
          tag: '曼谷最夯美食街',
          desc: '距離沙吞搭車僅 10 分鐘！整條街都是曼谷年輕人排隊名店，推薦朱拉媽媽麵（Jeh O Chula）或爆紅鮮奶炭烤吐司（Nueng Nom Nua）。',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Banthat+Thong+Road+Bangkok'
        }
      ]
    },
    {
      id: 'day6',
      dayNum: 'DAY 06',
      date: '01/05 (二) ➔ 01/06 (三)',
      title: '吞武里區（Thonburi）慢活收尾：水門寺大佛（Wat Paknam）➔ 百年荔枝園（Poomjai Garden）➔ 機場',
      summary: '平日零排隊的黃金順路線！巨型金色大佛、荔枝園秘境下午茶與塔拉普老字號美食一次串聯，從容回沙吞拿行李去機場。',
      companionType: 'two',
      companionLabel: '👫 我 ＆ 偉琪（週二晚間前往機場）',
      banner: 'assets/thonburi-wat-paknam.jpg',
      events: [
        {
          time: '11:00 – 11:30',
          title: '曼谷沙吞智選假日酒店（Holiday Inn Express Bangkok Sathorn）退房＆寄放大件行李',
          tag: '輕裝出門',
          desc: '享用完最後一天飯店免費早餐，11:00 退房並將大件託運行李寄放飯店櫃台，輕裝前往昭披耶河西岸吞武里區（Thonburi）。'
        },
        {
          time: '12:00 – 14:30',
          title: '巷弄船麵午餐 ＋ 水門寺金色大佛 ＆ 頂樓琉璃佛塔（Wat Paknam Phasi Charoen）',
          tag: '平日清幽好拍',
          desc: '搭地鐵藍線至「邦派站（MRT Bang Phai）1 號出口」步行約 10 分鐘。中午先吃碗道地泰式船麵，再進入水門寺（Wat Paknam）拍 20 層樓高金色大佛與 5 樓夢幻翡翠琉璃佛塔！📸 全景最佳機位：寺外運河對岸小橋。⚠️ 需穿有袖上衣與過膝褲裙。',
          copyText: 'Wat Paknam Phasi Charoen, Ratchamongkhon Prasat Alley, Phasi Charoen, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvwXXwEWY4jARC2dj117syBA'
        },
        {
          time: '15:00 – 17:30',
          title: '百年荔枝園秘境花園下午茶（Poomjai Garden）',
          tag: '週二 10:00–18:00 營業',
          desc: '從水門寺（Wat Paknam）叫 Grab 過去僅約 10 分鐘車程！百年荔枝果園改建的河道秘境咖啡廳，平日午後不用排隊，點杯清香椰子花茶、傳統泰式甜點與冰咖啡，在樹蔭下悠閒吹風放空。',
          copyText: 'Poomjai Garden, Bang Khun Thian, Chom Thong, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJORhS4Z2i4jARSQML7FF253k'
        },
        {
          time: '18:00 – 20:30',
          title: '順路晚餐：塔拉普老字號市場夜市（Talat Phlu Market）',
          tag: '空鐵直通回沙吞飯店！',
          desc: '回程搭車 10 分鐘順路吃吞武里在地美食戰區「塔拉普市場（Talat Phlu Market）」老字號韭菜粿、紅肉飯與泰式炒河粉！更讚的是吃完直接從旁邊「空鐵塔拉普站（BTS Talat Phlu, S10）」搭深綠線坐 7 站直達「空鐵鐘那席站（BTS Chong Nonsi, S3）」回智選假日酒店拿行李，完全一線直通免轉乘！',
          copyText: 'Talat Phlu Market, Thon Buri, Bangkok',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJHSZQLl2Y4jARUIviXbIAAQQ'
        },
        {
          time: '21:30 – 22:00',
          title: '回沙吞智選假日酒店領行李 ➔ 出發前往曼谷蘇凡納布機場（Suvarnabhumi Airport, BKK）',
          tag: '夜間車程約 35–45 分鐘',
          desc: '回飯店領取行李、把回台灣穿的保暖外套拿出來，22:00 搭車前往曼谷蘇凡納布機場（Suvarnabhumi Airport, BKK），約 22:45 抵達櫃台報到，時間充裕不趕。',
          mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJTydCFXdnHTERB3oVT1UZDRI'
        },
        {
          time: '01:50 – 06:30 (+1)',
          title: '1月6日（週三凌晨）泰越捷航空 VZ566 起飛 ➔ 06:30 抵達桃園國際機場 T1（Taoyuan Airport T1, TPE）',
          tag: 'VZ566 平安返台',
          desc: '機上補眠休息，早晨平安回到溫暖的家！'
        }
      ]
    }
  ];

  const scenes = [
    ['wat-arun', '鄭王廟 · Wat Arun', '昭披耶河上的渡船與鄭王廟'],
    ['skyline', '曼谷市景 · Bangkok', '曼谷市中心的天際線'],
    ['palace-night', '玉佛寺 · Wat Phra Kaew', '夜幕下的玉佛寺與河面倒影']
  ];
  let sceneIndex = 0;
  const cover = document.querySelector('.cover-photo');
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      sceneIndex = (sceneIndex + Number(button.dataset.step) + scenes.length) % scenes.length;
      const [file, label, description] = scenes[sceneIndex];
      cover.src = `assets/${file}.webp`;
      cover.alt = description;
      document.querySelector('.location span').textContent = label;
      document.querySelector('.slide-index').textContent = String(sceneIndex + 1).padStart(2, '0');
    });
  });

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
        const bannerHtml = day.banner ? `<img loading="lazy" src="${day.banner}" alt="${day.title}" class="day-banner-img" />` : '';
        const eventsHtml = day.events
          .map((ev, idx) => {
            const eventVisualHtml = ev.image
              ? `
                <div class="event-visual-wrap">
                  <img loading="lazy" src="${ev.image}" alt="${ev.imageCaption || ev.title}" />
                  ${ev.imageCaption ? `<div class="event-visual-caption">${ev.imageCaption}</div>` : ''}
                </div>
              `
              : '';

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
                  ${eventVisualHtml}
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

  document.querySelectorAll('[data-start]').forEach(link => {
    link.addEventListener('click', () => {
      currentDayFilter = link.dataset.start;
      renderDayTabs();
      renderItinerary();
    });
  });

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
  // 4. Curated Recommendation Cards (All places in 中文（English）)
  // ------------------------------------------------------------------------
  const RECOMMENDATIONS = [
    {
      cat: 'food',
      catLabel: '🍽️ 已訂元旦大餐',
      title: '曼谷 W 酒店二樓餐廳（The Kitchen Table, W Bangkok）',
      desc: '已訂 1/1 中午 13:00！從曼谷沙吞智選假日酒店（Holiday Inn Express Bangkok Sathorn）步行僅 4 分鐘直達，時尚採光空間享用現烤肉排、海鮮與創意泰式料理。',
      meta: ['📍 沙吞區／空鐵鐘那席站（Sathorn / BTS Chong Nonsi）', '💰 已預訂專案：約 NT$ 964 / 人'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Kitchen+Table+W+Bangkok'
    },
    {
      cat: 'food',
      catLabel: '🍔 四人合體必吃',
      title: '奶昔大哥美式漢堡（Shake Shack Bangkok）',
      desc: '台灣還沒開店、來曼谷必吃！離沙吞飯店最近的兩間分店：① 中央世界購物中心旗艦店（CentralWorld 1F Groove 區）② 曼谷一號新地標店（One Bangkok 2F Parade 區，車程僅 8 分鐘），必點泰國限定香蘭葉奶昔（Pandan Shake）！',
      meta: ['📍 中央世界（CentralWorld）或 曼谷一號（One Bangkok）', '🕒 1/1 晚餐、1/2 逛街或 1/3 早午餐吃都超順'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shake+Shack+CentralWorld+Bangkok'
    },
    {
      cat: 'cafe',
      catLabel: '🌻 秘境花園下午茶',
      title: '百年荔枝園秘境花園（Poomjai Garden）',
      desc: '吞武里區（Thonburi）百年荔枝園改建的河道秘境咖啡廳，1/5（週二）10:00–18:00 營業！必點清甜椰子花茶與傳統泰式點心盤，距水門寺（Wat Paknam）車程僅 10 分鐘。',
      meta: ['📍 吞武里區（Thonburi・水門寺車程 10 分）', '🕒 週一～五 10:00–18:00 / 週末 09:00–18:00'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJORhS4Z2i4jARSQML7FF253k'
    },
    {
      cat: 'nature',
      catLabel: '🚲 城市綠洲秘境',
      title: '曼谷綠肺・邦喀造（Bang Krachao）',
      desc: '從沙吞飯店搭車 15 分鐘到孔提諾寺碼頭（Wat Khlong Toei Nok Pier）搭小船 5 分鐘即達！1/3（週日）下午騎在高架椰林單車道與綠肺森林公園（Sri Nakhon Khuean Khan Park），舒服又不趕。',
      meta: ['📍 孔提諾寺碼頭（Wat Khlong Toei Nok Pier）渡船', '📖 含 Yuho1314 綠肺單車完整攻略連結'],
      mapUrl: 'https://yuho1314.com/%e6%9b%bc%e8%b0%b7%e7%8d%a8%e7%89%b9%e6%9c%89%e8%b6%a3%e7%9a%84%e6%97%85%e8%a1%8c%e6%96%b9%e5%bc%8f-%e5%89%8d%e5%be%80%e6%9b%bc%e8%b0%b7%e7%b6%a0%e8%82%ba%e9%82%a6%e5%96%80%e9%80%a0%e6%97%85%e8%a1%8c/',
      linkText: '📖 閱讀綠肺單車攻略'
    },
    {
      cat: 'spa',
      catLabel: '💆 沙吞高CP值大館',
      title: '健康之地按摩沙吞館（Health Land Sathorn）',
      desc: '就在你們住的沙吞區（Sathorn）附近！獨棟豪華大館 2 小時泰式古法按摩約 NT$ 635 超划算；若逛百貨想順便按則推薦「Let’s Relax Spa」（結束附芒果糯米飯）。',
      meta: ['📍 沙吞北路（North Sathorn Rd・近飯店步行約 10 分）', '💰 預算約 NT$ 635–1,350 / 人（建議提前預約）'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Health+Land+Sathorn+Bangkok'
    },
    {
      cat: 'spa',
      catLabel: '💆 飯店旁高分隱藏版',
      title: '知覺盲人專業按摩（Perception Blind Massage Sathorn）',
      desc: 'Google 高達 4.8 星的設計感盲人專業按摩館！就在空鐵鐘那席站（BTS Chong Nonsi）巷內（離智選假日酒店與 W 酒店走路僅 5 分鐘），師傅穴位精準力道極好。',
      meta: ['📍 沙吞八巷（Sathorn Soi 8・BTS Chong Nonsi 旁）', '💰 90 分鐘按摩約 NT$ 550–780'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Perception+Blind+Massage+Sathorn'
    },
    {
      cat: 'culture',
      catLabel: '🙏 震撼視覺地標',
      title: '水門寺金色大佛（Wat Paknam Phasi Charoen）',
      desc: '69 公尺高巨型金色大佛與頂樓翡翠琉璃佛塔，排在 1/5（週二）平日午後參觀避開人潮，走到運河對岸小橋拍大佛與長尾船同框最經典！',
      meta: ['📍 地鐵邦派站（MRT Bang Phai）1 號出口步行 10 分', '👗 需著有袖上衣與過膝褲裙・免費參觀'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvwXXwEWY4jARC2dj117syBA'
    },
    {
      cat: 'food',
      catLabel: '🍜 在地老字號美食',
      title: '塔拉普老字號市場夜市（Talat Phlu Market）',
      desc: '吞武里火車站旁純在地美食聚落！必吃脆皮韭菜粿、紅肉脆皮豬飯與泰式炭火炒河粉，吃完從空鐵塔拉普站（BTS Talat Phlu）一線直達空鐵鐘那席站（BTS Chong Nonsi）回飯店拿行李！',
      meta: ['📍 空鐵塔拉普站（BTS Talat Phlu, S10）旁', '💰 銅板價美食・1/5 傍晚順路吃'],
      mapUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJHSZQLl2Y4jARUIviXbIAAQQ'
    },
    {
      cat: 'food',
      catLabel: '🌶️ 飯店周邊米其林泰菜',
      title: '頌丹樂東北泰菜（Somtum Der Silom）',
      desc: '位於是隆區（Silom），離你們兩間飯店都很近！曾獲米其林推薦的道地泰東北料理，必點酥炸小雞翅、鹹蛋青木瓜沙拉與泰式烤豬頸肉，12/31 晚餐或 1/3 早午餐聚餐都很適合。',
      meta: ['📍 是隆區沙拉當（Sala Daeng, Silom）', '💰 人均約 NT$ 350–650'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Somtum+Der+Silom+Bangkok'
    }
  ];

  const REC_CATS = [
    { id: 'all', label: '✨ 全部推薦 (9)' },
    { id: 'food', label: '🍔 必吃餐廳＆Shake Shack' },
    { id: 'spa', label: '💆 Spa 按摩推薦' },
    { id: 'nature', label: '🚲 城市綠洲秘境' },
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
  // 5. Interactive Budget Planner (Strictly NTD Recorded on Website!)
  // ------------------------------------------------------------------------
  const BUDGET_STORAGE_KEY = 'bkk2627_budget_ntd_v2';

  // All fixed amounts in NTD per person:
  const FIXED_FLIGHT_PP = 11091; // TWD 11,091 / person
  const FIXED_NIGHT1_ROOM_NTD = 2106; // 12/31 Yellow Ribbon Hills double room NTD 2,106 (NT$ 1,053 / person)
  const FIXED_NIGHTS2TO5_ROOM_NTD = 14418; // 1/1-1/5 Holiday Inn Express Bangkok Sathorn 4 nights double room converted to NTD 14,418 (NT$ 7,209 / person)
  const FIXED_W_LUNCH_PP = 964; // 1/1 The Kitchen Table (W Bangkok) lunch per person in NTD
  const FIXED_KLOOK_TOUR_PP = 974; // 1/4 Klook tour NT$ 974 / person

  const defaultBudgetState = {
    viewMode: 'single', // 'single' | 'couple'
    otherFoodPerPerson: 4800, // Shake Shack, night markets, Poomjai Garden, other meals (excl. W Bangkok lunch & free hotel breakfasts)
    spaPerPerson: 1800, // 2 massage sessions
    transportPerPerson: 1700, // Airport Grab, BTS/MRT, Grab splits with 4 people, green lung ferry & bike
    miscPerPerson: 1500 // Grand Palace ticket, eSIM, travel insurance, small souvenirs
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

  const VARIABLE_FIELDS = [
    {
      key: 'otherFoodPerPerson',
      icon: '🍔',
      title: '其餘餐飲＋奶昔大哥（Shake Shack）＋下午茶＋夜市',
      note: '1/2–1/5 飯店已含免費早餐、1/1 W 酒店午餐已獨立計入，此項估算其餘正餐與小吃',
      min: 2500,
      max: 12000,
      step: 200
    },
    {
      key: 'spaPerPerson',
      icon: '💆',
      title: '泰式按摩 ＆ Spa 體驗',
      note: '預估 2 次按摩（沙吞按摩館＋百貨或精油 Spa）',
      min: 500,
      max: 6000,
      step: 100
    },
    {
      key: 'transportPerPerson',
      icon: '🚇',
      title: '曼谷當地交通（機場接送＋空鐵 BTS／地鐵 MRT＋Grab＋綠肺單車）',
      note: '1/1–1/3 四人合叫 Grab 分攤超省，含機場來回與曼谷綠肺渡船租車',
      min: 800,
      max: 4500,
      step: 100
    },
    {
      key: 'miscPerPerson',
      icon: '🎫',
      title: '大皇宮門票＋eSIM 網卡＋旅平險＋小額伴手禮',
      note: '含大皇宮門票、6 日上網卡、旅遊保險與超市零食伴手禮',
      min: 800,
      max: 8000,
      step: 100
    }
  ];

  const budgetRowsEl = document.getElementById('budget-rows');

  function formatTWD(n) {
    return 'NT$ ' + Math.round(n).toLocaleString('en-US');
  }

  function renderBudgetInputs() {
    if (!budgetRowsEl) return;
    const mult = budgetState.viewMode === 'couple' ? 2 : 1;
    const night1PP = FIXED_NIGHT1_ROOM_NTD / 2;
    const nights2to5PP = FIXED_NIGHTS2TO5_ROOM_NTD / 2;

    const fixedHtml = `
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">✈️ 泰越捷航空來回機票（Thai Vietjet VZ567 / VZ566） <span class="status-chip chip-confirmed">已訂妥</span></div>
            <div class="budget-note">單人 NT$ 11,091｜雙人合計 NT$ 22,182</div>
          </div>
          <div class="budget-amount">${formatTWD(FIXED_FLIGHT_PP * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🏡 12/31 第 1 晚：黃絲帶山精品套房公寓（Yellow Ribbon Hills） <span class="status-chip chip-confirmed">已訂房</span></div>
            <div class="budget-note">雙人房總價 NT$ 2,106（每人分攤 NT$ 1,053）</div>
          </div>
          <div class="budget-amount">${formatTWD(night1PP * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🏨 1/1–1/5 第 2–5 晚：曼谷沙吞智選假日酒店（Holiday Inn Express Sathorn） <span class="status-chip chip-confirmed">已訂房</span></div>
            <div class="budget-note">4 晚雙人房含免費早餐｜雙人房總價 NT$ 14,418（每人分攤 NT$ 7,209）</div>
          </div>
          <div class="budget-amount">${formatTWD(nights2to5PP * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🍽️ 1/1 元旦午餐：曼谷 W 酒店二樓餐廳（The Kitchen Table, W Bangkok） <span class="status-chip chip-confirmed">已訂位 13:00</span></div>
            <div class="budget-note">單人約 NT$ 964｜雙人合計 NT$ 1,928</div>
          </div>
          <div class="budget-amount">${formatTWD(FIXED_W_LUNCH_PP * mult)}</div>
        </div>
      </div>
      <div class="budget-row">
        <div class="budget-row-top">
          <div>
            <div class="budget-label">🛶 1/4 Klook 丹嫩莎朵水上市場＆美功鐵道市場一日遊 <span class="status-chip chip-pending">預計預訂</span></div>
            <div class="budget-note">單人 NT$ 974｜雙人合計 NT$ 1,948</div>
          </div>
          <div class="budget-amount">${formatTWD(FIXED_KLOOK_TOUR_PP * mult)}</div>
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
          <input type="number" class="budget-num-input" min="${f.min}" max="${f.max * 2}" step="${f.step}" value="${budgetState[f.key]}" data-budget-input="${f.key}" aria-label="${f.title} 單人新台幣金額" />
        </div>
      </div>
    `
    ).join('');

    budgetRowsEl.innerHTML = fixedHtml + varHtml;
  }

  function updateBudgetSummary() {
    const mult = budgetState.viewMode === 'couple' ? 2 : 1;
    const night1PP = FIXED_NIGHT1_ROOM_NTD / 2;
    const nights2to5PP = FIXED_NIGHTS2TO5_ROOM_NTD / 2;

    const flightVal = FIXED_FLIGHT_PP * mult;
    const stayVal = (night1PP + nights2to5PP) * mult; // 5 nights all confirmed!
    const foodVal = (FIXED_W_LUNCH_PP + Number(budgetState.otherFoodPerPerson)) * mult;
    const spaAndTourVal = (FIXED_KLOOK_TOUR_PP + Number(budgetState.spaPerPerson)) * mult;
    const transitMiscVal = (Number(budgetState.transportPerPerson) + Number(budgetState.miscPerPerson)) * mult;

    const grandTotal = flightVal + stayVal + foodVal + spaAndTourVal + transitMiscVal;

    VARIABLE_FIELDS.forEach((f) => {
      const amtEl = document.getElementById(`amt-${f.key}`);
      if (amtEl) amtEl.textContent = formatTWD(budgetState[f.key] * mult);
    });

    document.getElementById('summary-mode-label').textContent =
      budgetState.viewMode === 'couple'
        ? '👫 雙人預估總花費（我＋偉琪・6天5夜全包・NTD）'
        : '👤 單人預估總花費（6天5夜全包・NTD）';
    document.getElementById('summary-total-twd').textContent = formatTWD(grandTotal);

    const confirmedSubtotal = (FIXED_FLIGHT_PP + night1PP + nights2to5PP + FIXED_W_LUNCH_PP + FIXED_KLOOK_TOUR_PP) * mult;
    document.getElementById('summary-sub-note').textContent = `其中已確定項目（機票＋5晚住宿＋W午餐＋一日遊）共 ${formatTWD(confirmedSubtotal)}`;

    const segments = [
      { label: '來回機票', val: flightVal, color: '#58B4AE' },
      { label: '5 晚已訂住宿合計', val: stayVal, color: '#F3CB78' },
      { label: 'W 午餐＆全程餐飲', val: foodVal, color: '#E87A56' },
      { label: '一日遊＆Spa 按摩', val: spaAndTourVal, color: '#A58AD6' },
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

    // Recommended NTD equivalent cash to bring for street food, night markets, ferries, bikes, tips
    const cashPerPersonNTD =
      Math.round(
        (Number(budgetState.otherFoodPerPerson) * 0.55 +
          Number(budgetState.transportPerPerson) * 0.5 +
          Number(budgetState.spaPerPerson) * 0.5 +
          800) /
          500
      ) * 500;

    const cashEl = document.getElementById('cash-recommendation');
    if (cashEl) {
      cashEl.innerHTML = `
        💡 <strong>現金準備建議（以新台幣估算）：</strong><br />
        機票、5 晚住宿、Klook、Grab 與百貨餐廳（W 酒店／Shake Shack）皆可刷卡；夜市小吃、渡輪、租腳踏車與按摩小費建議<strong>每人準備約 ${formatTWD(cashPerPersonNTD)} 等值現金</strong>（雙人共約 ${formatTWD(cashPerPersonNTD * 2)}）前往當地換匯使用。<br />
        <span style="opacity:0.85;">⚠️ 海關備查提醒：入境規定抽查時隨身需備有約 NT$ 20,000／人之等值現金（直接帶新台幣或美金現鈔在身上皆可算入，無須全換成當地貨幣）。</span>
      `;
    }
  }

  function syncToggleButtons() {
    document.querySelectorAll('#view-mode-toggle button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mode') === budgetState.viewMode);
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
  const CHECKLIST_STORAGE_KEY = 'bkk2627_checklist_v2';
  const CUSTOM_TODOS_KEY = 'bkk2627_custom_todos_v2';

  const DEFAULT_CHECKLIST_COLS = [
    {
      id: 'col-booking',
      title: '1. 訂房與熱門行程預約',
      sub: '核心住宿與元旦大餐已搞定！',
      items: [
        { id: 'c_hotel_1', text: '12/31 黃絲帶山精品套房公寓（Yellow Ribbon Hills）訂房', sub: '✓ 已完成訂房（雙人房 NT$ 2,106）', defaultChecked: true },
        { id: 'c_hotel_2', text: '1/1–1/5 曼谷沙吞智選假日酒店（Holiday Inn Express Sathorn）', sub: '✓ 已完成訂房（4晚含早餐 NT$ 14,418，與文洋＆阿徹同住！）', defaultChecked: true },
        { id: 'c_kitchen', text: '1/1 13:00 曼谷 W 酒店餐廳（The Kitchen Table, W Bangkok）', sub: '✓ 已完成四人訂位！飯店走路 4 分鐘直達', defaultChecked: true },
        { id: 'c_klook', text: '預訂 1/4 Klook 丹嫩莎朵（Damnoen Saduak）＆美功鐵道一日遊', sub: '每人 NT$ 974，確認集合地點與時間' },
        { id: 'c_spa', text: '預約 1/1 傍晚四人泰式 Spa 按摩', sub: '推薦先訂 Perception Blind Massage Sathorn 或 Health Land Sathorn' },
        { id: 'c_esim', text: '購買泰國 6 日 eSIM 或實體上網卡＋旅平險', sub: '建議含當地門號方便聯絡司機' }
      ]
    },
    {
      id: 'col-entry',
      title: '2. 入境文件與必載 App',
      sub: '⚠️ 12/28 起（抵達前 72h 內）必辦！',
      items: [
        { id: 'c_passport', text: '檢查護照效期需滿 6 個月以上', sub: '台灣護照免簽入境可停留 30 天' },
        { id: 'c_tdac', text: '線上免費填寫「泰國數位入境卡（TDAC）」', sub: '抵達前 72 小時內至官方 tdac.immigration.go.th 填寫並截圖 QR Code！' },
        { id: 'c_apps', text: '下載 Grab ＆ Bolt 叫車 App 並先在台灣綁好信用卡', sub: '省去當地收跨國簡訊認證麻煩，四人叫車分攤超划算' },
        { id: 'c_flight_doc', text: '儲存電子機票（含 1/6 回程）與兩間飯店英文訂房單', sub: '供海關抽查與入住出示備用' },
        { id: 'c_cash', text: '準備現鈔前往換匯所（SuperRich）換匯', sub: '留意入境抽查規定（隨身備妥約 NT$ 20,000／人等值台幣或美金現鈔即可）' }
      ]
    },
    {
      id: 'col-packing',
      title: '3. 行李打包＆穿著提醒',
      sub: '出發前 1–2 天清點',
      items: [
        { id: 'c_temple_wear', text: '1/2 大皇宮（The Grand Palace）＆ 1/5 水門寺（Wat Paknam）合規服裝', sub: '有袖上衣＋過膝長褲或長裙（禁止無袖、短褲、緊身瑜珈褲、破褲）' },
        { id: 'c_bike_gear', text: '1/3 下午曼谷綠肺（Bang Krachao）騎單車防曬＆防蚊液', sub: '墨鏡、防曬乳與防蚊液（也可去當地 7-11 買粉紅蓋防蚊噴霧）' },
        { id: 'c_jacket', text: '一件保暖外套（1/6 清晨 06:30 回桃園機場穿）', sub: '曼谷約 26–32°C，但台灣 1 月清晨很冷＋機上冷氣強' },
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
      checkedMap = { c_hotel_1: true, c_hotel_2: true, c_kitchen: true };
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
    checkedMap = { c_hotel_1: true, c_hotel_2: true, c_kitchen: true };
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
