// =====================================================================
// GETC 見積計算ツール - 学校データファイル
// =====================================================================
// 新しい学校を追加する場合：
//   1. このファイルをGitHubからダウンロード
//   2. 下のSCHOOLSオブジェクトに学校データを追加
//   3. PRIVATE_LESSON_PRICESにも追加
//   4. GitHubにアップロード（school_data.jsを上書き）
//
// 翌年のPrice Listが出たら：
//   1. 新年度のデータをSCHOOLSに追加
//   2. PRICE_YEARS_OVERRIDEに年度を追記
//   3. 3年分たまったら最古の年度を削除
// =====================================================================

// 年度オーバーライド（翌年版追加時にここを編集）
// 例: { "stgiles": { "london-central": [2026, 2027] } }
const PRICE_YEARS_OVERRIDE = {};

const CURRENCIES = { stgiles: "GBP", lse: "GBP", tli: "CNY" };

const SCHOOLS = {
  stgiles: {
    name: "St Giles International",
    currency: "GBP",
    campuses: {
      "london-central": {
        name: "London Central", country: "UK", regFee: 85, peakSupp: 30,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        courses: {
          "ge-intensive":       { name:"General English Intensive (28 L/W)",            type:"group",    prices:[537,484,455,428,365], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-morning":         { name:"General English Peak Morning (20 L/W)",          type:"group",    prices:[424,384,362,340,299], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-afternoon":       { name:"General English Off-Peak Afternoon (20 L/W)",    type:"group",    prices:[339,307,290,272,239], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-business":        { name:"General English + Business (28 L/W)",            type:"group",    prices:[537,484,455,428,365], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-university":      { name:"General English + University Studies (28 L/W)",  type:"group",    prices:[537,484,455,428,365], brackets:[1,4,8,12,24], commission:0.25 },
          "cambridge-intensive":{ name:"Cambridge Exam Prep (28 L/W)",                   type:"group",    prices:[557,523,492],         brackets:[1,4,8],       commission:0.25 },
          "cambridge-morning":  { name:"Cambridge Exam Prep (20 L/W)",                   type:"group",    prices:[442,416,391],         brackets:[1,4,8],       commission:0.25 },
          "ielts-intensive":    { name:"IELTS Preparation (28 L/W)",                     type:"group",    prices:[537,484,455,428,365], brackets:[1,4,8,12,24], commission:0.25 },
          "ielts-morning":      { name:"IELTS Preparation (20 L/W)",                     type:"group",    prices:[424,384,362,340,299], brackets:[1,4,8,12,24], commission:0.25 },
          "platinum-1to1-30":   { name:"Platinum One-to-One (30 L/W)",                   type:"platinum", prices:[2245,2155,2065,1984], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-1to1-25":   { name:"Platinum One-to-One (25 L/W)",                   type:"platinum", prices:[1875,1822,1766,1709], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-1to1-20":   { name:"Platinum One-to-One (20 L/W)",                   type:"platinum", prices:[1617,1569,1523,1476], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-group-20":  { name:"Platinum Group Course (20 L/W)",                 type:"platinum", prices:[762,747,736,722],     brackets:[1,2,3,4],     commission:0.25 },
          "platinum-group-30":  { name:"Platinum Group Course (30 L/W)",                 type:"platinum", prices:[1132,1103,1073,1046], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-combo-20-5":{ name:"Platinum Combination (20 L/W + 5 One-to-One)",  type:"platinum", prices:[1087,1072,1061,1047], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-combo-20-10":{ name:"Platinum Combination (20 L/W + 10 One-to-One)",type:"platinum", prices:[1412,1397,1386,1372], brackets:[1,2,3,4],     commission:0.25 },
        },
        accom: {
          "none":                  { name:"なし", low:0, peak:0 },
          "homestay-std-hb":       { name:"Homestay Standard・Half board (18+)",          low:274, peak:310, placementFee:50, halfBoard:true },
          "homestay-std-bo":       { name:"Homestay Standard・Breakfast only (18+)",      low:217, peak:251, placementFee:50 },
          "homestay-sup-hb":       { name:"Homestay Superior (private bath)・Half board", low:473, peak:473, placementFee:50, halfBoard:true },
          "residence-onsite-sh":   { name:"St Giles On-Site Residence (shared bath)",    low:439, peak:460, placementFee:50 },
          "residence-onsite-pr":   { name:"St Giles On-Site Residence (private bath)",   low:489, peak:503, placementFee:50 },
          "residence-chapter":     { name:"Chapter Highbury (en suite)",                 low:443, peak:465, placementFee:50 },
        },
        airports: { "Heathrow/City":112, "Gatwick":150, "Stansted/Luton":140 }
      },
      "brighton": {
        name: "Brighton", country: "UK", regFee: 85, peakSupp: 30,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        courses: {
          "ge-intensive":        { name:"General English Intensive (28 L/W)",            type:"group",    prices:[520,470,442,416,353], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-morning":          { name:"General English Peak Morning (20 L/W)",          type:"group",    prices:[412,373,350,330,290], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-afternoon":        { name:"General English Off-Peak Afternoon (20 L/W)",    type:"group",    prices:[330,298,280,264,232], brackets:[1,4,8,12,24], commission:0.25 },
          "cambridge-intensive": { name:"Cambridge Exam Prep (28 L/W)",                   type:"group",    prices:[541,508,478],         brackets:[1,4,8],       commission:0.25 },
          "ielts-intensive":     { name:"IELTS Preparation (28 L/W)",                     type:"group",    prices:[520,470,442,416,353], brackets:[1,4,8,12,24], commission:0.25 },
          "platinum-1to1-20":    { name:"Platinum One-to-One (20 L/W)",                   type:"platinum", prices:[1569,1521,1478,1432], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-1to1-15":    { name:"Platinum One-to-One (15 L/W)",                   type:"platinum", prices:[1007,977,946,918],    brackets:[1,2,3,4],     commission:0.25 },
          "platinum-group-20":   { name:"Platinum Group Course (20 L/W)",                 type:"platinum", prices:[724,710,700,686],     brackets:[1,2,3,4],     commission:0.25 },
          "platinum-combo-20-5": { name:"Platinum Combination (20 L/W + 5 One-to-One)",  type:"platinum", prices:[1039,1025,1015,1001], brackets:[1,2,3,4],     commission:0.25 },
          "platinum-combo-20-10":{ name:"Platinum Combination (20 L/W + 10 One-to-One)", type:"platinum", prices:[1354,1340,1330,1316], brackets:[1,2,3,4],     commission:0.25 },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-std-hb": { name:"Homestay Standard・Half board (18+)",  low:235, peak:269, placementFee:50, halfBoard:true },
          "homestay-std-bo": { name:"Homestay Standard・Breakfast only (18+)", low:185, peak:216, placementFee:50 },
          "residence-george":{ name:"George Street Residence",              low:360, peak:395, placementFee:50 },
        },
        airports: { "Heathrow":199, "Gatwick":115, "Stansted/Luton/City":269 }
      },
      "cambridge": {
        name: "Cambridge", country: "UK", regFee: 85, peakSupp: 30,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        courses: {
          "ge-intensive":        { name:"General English Intensive (28 L/W)",          type:"group", prices:[483,436,410,385,329], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-morning":          { name:"General English Peak Morning (20 L/W)",        type:"group", prices:[382,346,325,306,269], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-afternoon":        { name:"General English Off-Peak Afternoon (20 L/W)",  type:"group", prices:[306,277,260,245,215], brackets:[1,4,8,12,24], commission:0.25 },
          "cambridge-intensive": { name:"Cambridge Exam Prep (28 L/W)",                 type:"group", prices:[501,472,443],         brackets:[1,4,8],       commission:0.25 },
          "ielts-intensive":     { name:"IELTS Preparation (28 L/W)",                   type:"group", prices:[483,436,410,385,329], brackets:[1,4,8,12,24], commission:0.25 },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-std-hb": { name:"Homestay Standard (shared)・Half board (18+)",    low:258, peak:283, placementFee:50, halfBoard:true },
          "homestay-pvt-hb": { name:"Homestay Standard (private bath)・Half board (18+)", low:310, peak:335, placementFee:50, halfBoard:true },
          "homestay-std-bo": { name:"Homestay・Breakfast only (18+)",                  low:205, peak:229, placementFee:50 },
          "studio":          { name:"Private Studio",                                  low:341, peak:385, placementFee:50 },
        },
        airports: { "Heathrow/St Pancras":214, "Gatwick":225, "Stansted":127, "Luton":150, "City":173 }
      },
      "eastbourne": {
        name: "Eastbourne", country: "UK", regFee: 85, peakSupp: 30,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        courses: {
          "ge-intensive":        { name:"General English Intensive (28 L/W)",          type:"group", prices:[478,431,406,381,325], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-morning":          { name:"General English Peak Morning (20 L/W)",        type:"group", prices:[378,343,322,303,266], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-afternoon":        { name:"General English Off-Peak Afternoon (20 L/W)",  type:"group", prices:[303,274,258,242,213], brackets:[1,4,8,12,24], commission:0.25 },
          "cambridge-intensive": { name:"Cambridge Exam Prep (28 L/W)",                 type:"group", prices:[496,467,439],         brackets:[1,4,8],       commission:0.25 },
          "ielts-intensive":     { name:"IELTS Preparation (28 L/W)",                   type:"group", prices:[478,431,406,381,325], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-business":         { name:"General English + Business (28 L/W)",           type:"group", prices:[478,431,406,381,325], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-university":       { name:"General English + University Studies (28 L/W)", type:"group", prices:[478,431,406,381,325], brackets:[1,4,8,12,24], commission:0.25 },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-hb-18":  { name:"Homestay・Half board (18+)",       low:189, peak:221, placementFee:50, halfBoard:true },
          "homestay-bo-18":  { name:"Homestay・Breakfast only (18+)",   low:146, peak:176, placementFee:50 },
        },
        airports: { "Heathrow":185, "Gatwick":150, "Stansted/Luton":250, "City":190 }
      },
      "london-highgate": {
        name: "London Highgate", country: "UK", regFee: 85, peakSupp: 30,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        courses: {
          "ge-intensive":  { name:"General English Intensive (28 L/W)",          type:"group", prices:[493,445,419,394,336], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-morning":    { name:"General English Peak Morning (20 L/W)",        type:"group", prices:[390,353,333,313,275], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-afternoon":  { name:"General English Off-Peak Afternoon (20 L/W)",  type:"group", prices:[312,282,266,250,220], brackets:[1,4,8,12,24], commission:0.25 },
          "ielts-intensive":{ name:"IELTS Preparation (28 L/W)",                  type:"group", prices:[493,445,419,394,336], brackets:[1,4,8,12,24], commission:0.25 },
          "ge-business":   { name:"General English + Business (28 L/W)",           type:"group", prices:[493,445,419,394,336], brackets:[1,4,8,12,24], commission:0.25 },
        },
        accom: {
          "none":              { name:"なし", low:0, peak:0 },
          "homestay-hb":       { name:"Homestay・Half board (18+)",       low:268, peak:304, placementFee:50, halfBoard:true },
          "homestay-bo":       { name:"Homestay・Breakfast only (18+)",   low:215, peak:248, placementFee:50 },
          "residence-chapter": { name:"Chapter Highbury (en suite)",      low:443, peak:465, placementFee:50 },
        },
        airports: { "Heathrow/City/St Pancras":109, "Gatwick":146, "Stansted/Luton":137 }
      }
    }
  },
  lse: {
    name: "London School of English",
    currency: "GBP",
    campuses: {
      "holland-park": {
        name: "Holland Park", country: "UK", regFee: 95, peakSupp: 0,
        courses: {
          "ge-fulltime":       { name:"General English Full-time (24h/week)",                    type:"group", prices:[695,650,620],  brackets:[1,5,13], commission:0.25 },
          "ge-pt-am":          { name:"General English Part-time AM (12h/week)",                 type:"group", prices:[460,420,390],  brackets:[1,5,13], commission:0.25 },
          "ge-pt-pm":          { name:"General English Part-time PM (12h/week)",                 type:"group", prices:[355,325,310],  brackets:[1,5,13], commission:0.25 },
          "biz-fulltime":      { name:"Business & Professional English Full-time (30h/week)",    type:"group", prices:[1430],         brackets:[1],      commission:0.25 },
          "biz-pt-am":         { name:"Business & Professional English Part-time AM (15h/week)", type:"group", prices:[885],          brackets:[1],      commission:0.25 },
          "biz-pt-pm":         { name:"Business & Professional English Part-time PM (15h/week)", type:"group", prices:[780],          brackets:[1],      commission:0.25 },
          "biz-combination":   { name:"Business & Professional English Combination (グループ15h+個人15h/週・1-8週)", type:"group", prices:[2325], brackets:[1], extraPerWeek:2325, commission:0.25 },
          "ge-combination":    { name:"General English Combination (グループ12h+個人15h/週)",     type:"group", prices:[1975], brackets:[1], extraPerWeek:1975, commission:0.25 },
          "beginners-4wk":     { name:"General English for Beginners (Lv2-3・15h/週 午前・4週固定)", type:"group", prices:[2300], brackets:[1], fixedWeeks:4, commission:0.25, note:"総額£2,300。11/30開始回のみ3週£1,725。" },
          "legal-20-30":       { name:"Legal English 20-30 (24h/週・4週固定)",                     type:"group", prices:[2860], brackets:[1], fixedWeeks:4, commission:0.25, note:"総額£2,860+TOLES試験料£156別途" },
          "toles-adv":         { name:"TOLES Advanced Exam Preparation (24h/週・1週固定)",         type:"group", prices:[715], brackets:[1], fixedWeeks:1, commission:0.25, note:"+TOLES試験料£156別途" },
          "fifty-plus":        { name:"English and Culture Programme for 50+ (午前12.5h+午後カルチャー・1-2週)", type:"group", prices:[975], brackets:[1], extraPerWeek:975, commission:0.25, note:"2週予約で週末アクティビティ込" },
          "home-tuition-20":   { name:"Home Tuition (20h/週・講師宅ホームステイ3食込)",            type:"group", prices:[2100], brackets:[1], extraPerWeek:2100, commission:0.25, note:"講師との旅行・外出費は実費別途" },
          "home-tuition-25":   { name:"Home Tuition (25h/週・講師宅ホームステイ3食込)",            type:"group", prices:[2510], brackets:[1], extraPerWeek:2510, commission:0.25 },
          "young-adults":      { name:"Young Adults Summer Programme (15-18歳・大学寮/食事/送迎/保険込)", type:"grandline-fixed", priceTable:[0,0,4200,0,7400], commission:0.25, note:"2週£4,200/4週£7,400のパッケージ・固定開始日" },
          "legal-commercial":  { name:"Legal English Commercial Lawyers (30h/week)",             type:"group", prices:[1510],         brackets:[1],      commission:0.25 },
          "english-hr":        { name:"English for HR Professionals (30h/week)",                 type:"group", prices:[1510],         brackets:[1],      commission:0.25 },
          "english-banking":   { name:"English for Banking & Finance (30h/week)",                type:"group", prices:[1510],         brackets:[1],      commission:0.25 },
          "ielts-4wk":         { name:"IELTS Academic Exam Prep (4週固定)",                      type:"group", prices:[2860],         brackets:[1], fixedWeeks:4, commission:0.25 },
          "1to1-faceto":       { name:"1:1 Face to Face (Holland Park Gardens)",                 type:"1to1",  pricePerHour:105,                        commission:0.25 },
          "2to1-faceto":       { name:"2:1 Face to Face (Holland Park Gardens)",                 type:"1to1",  pricePerHour:115,                        commission:0.25 },
          "1to1-online":       { name:"1:1 Online Lessons",                                      type:"1to1",  pricePerHour:75,                         commission:0.25 },
          "2to1-online":       { name:"2:1 Online Lessons",                                      type:"1to1",  pricePerHour:95,                         commission:0.25 },
          "voice-online":      { name:"Voice & Accent Training (Online)",                        type:"1to1",  pricePerHour:100,                        commission:0.25 },
          "voice-faceto":      { name:"Voice & Accent Training (Face to Face)",                  type:"1to1",  pricePerHour:130,                        commission:0.25 },
        },
        accom: {
          "none":                { name:"なし", low:0, peak:0 },
          "homestay-silver-bb":  { name:"Homestay Silver・Bed & breakfast",          low:250, peak:250, placementFee:80 },
          "homestay-silver-bb3d":{ name:"Homestay Silver・B&B + 3 evening meals",   low:305, peak:305, placementFee:80 },
          "homestay-gold-bb":    { name:"Homestay Gold (private bath)・B&B",         low:320, peak:320, placementFee:80 },
          "homestay-gold-bb3d":  { name:"Homestay Gold・B&B + 3 evening meals",     low:375, peak:375, placementFee:80 },
          "vincent-std":         { name:"Vincent House Standard single 朝食込（5-12週£539/13+週£518・2-4週は日割£80-100/日・8/31まで）", low:539, peak:539, placementFee:80 },
          "paddington-citi":     { name:"Paddington Citi Bronze studio 自炊（8/30まで£550・朝食込／8/31以降£640・別途パック£100-150）", low:550, peak:550, placementFee:80 },
          "prince-consort":      { name:"Prince Consort Village Bronze studio",      low:455, peak:455, placementFee:80 },
        },
        airports: { "Heathrow (arrival)":145, "Heathrow (departure)":135, "Gatwick/Luton (arrival)":210, "Gatwick/Luton (departure)":200, "Stansted (arrival)":225, "City (arrival)":150, "St Pancras (arrival)":130, "St Pancras (departure)":120, "ランチ追加（週）":65, "保険（週）":7 }
      }
    }
  },
  wse: {
    name: "Wimbledon School of English",
    currency: "GBP",
    campuses: {
      "wimbledon": {
        name: "Wimbledon", country: "UK", regFee: 60, peakSupp: 0,
        courses: {
          "standard":  { name:"General English Standard (21h/week)",   type:"wse", wseType:"standard",  commission:0.25, weeklyPrices:{1:439,2:439,3:439,4:439,5:415,6:415,7:415,8:415,9:415,10:415,11:415,12:364,13:364,14:364,15:364,16:364,17:364,18:364,19:364,20:364,21:364,22:364,23:364,24:315,25:315,26:315,27:315,28:315,29:315,30:315,31:315,32:315,33:315,34:315,35:315,36:315} },
          "intensive": { name:"General English Intensive (24.5h/week)",type:"wse", wseType:"intensive", commission:0.25, weeklyPrices:{1:495,2:495,3:495,4:495,5:469,6:469,7:469,8:469,9:469,10:469,11:469,12:394,13:394,14:394,15:394,16:394,17:394,18:394,19:394,20:394,21:394,22:394,23:394,24:345,25:345,26:345,27:345,28:345,29:345,30:345,31:345,32:345,33:345,34:345,35:345,36:345} },
          "essential": { name:"General English Essential (17.5h/week)",type:"wse", wseType:"essential", commission:0.25, weeklyPrices:{1:383,2:383,3:383,4:383,5:361,6:361,7:361,8:361,9:361,10:361,11:361,12:334,13:334,14:334,15:334,16:334,17:334,18:334,19:334,20:334,21:334,22:334,23:334,24:285,25:285,26:285,27:285,28:285,29:285,30:285,31:285,32:285,33:285,34:285,35:285,36:285} },
          "business":  { name:"Business English & Professional Skills (21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:{1:439,2:439,3:439,4:439,5:415,6:415,7:415,8:415,9:415,10:415,11:415,12:364,13:364,14:364,15:364,16:364,17:364,18:364,19:364,20:364,21:364,22:364,23:364,24:315,25:315,26:315,27:315,28:315,29:315,30:315,31:315,32:315,33:315,34:315,35:315,36:315} },
          "ielts-standard": { name:"IELTS Preparation Standard (21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:{1:439,2:439,3:439,4:439,5:415,6:415,7:415,8:415,9:415,10:415,11:415,12:364,13:364,14:364,15:364,16:364,17:364,18:364,19:364,20:364,21:364,22:364,23:364,24:315,25:315,26:315,27:315,28:315,29:315,30:315,31:315,32:315,33:315,34:315,35:315,36:315} },
          "1to1": { name:"One-to-One (per lesson £90)", type:"wse-1to1", pricePerLesson:90, commission:0.25 },
        },
        accom: {
          "none":                    { name:"なし", low:0, peak:0 },
          "homestay-std-bd":         { name:"Homestay Standard・Breakfast & dinner full week", low:275, peak:275, halfBoard:true },
          "homestay-std-bo":         { name:"Homestay Standard・Breakfast only",               low:225, peak:225 },
          "homestay-stdplus-bd":     { name:"Homestay Standard Plus・Breakfast & dinner",      low:325, peak:325, halfBoard:true },
          "homestay-superior-bd":    { name:"Homestay Superior・Breakfast & dinner",           low:365, peak:365, halfBoard:true },
          "queens-lodge-ensuite":    { name:"Queens Lodge・Single ensuite",                    low:425, peak:425 },
          "kings-lodge-ensuite":     { name:"Kings Lodge・Single ensuite",                     low:400, peak:400 },
          "beverley-lodge-ensuite":  { name:"Beverley Lodge・Single ensuite",                  low:330, peak:330 },
          "justin-james-ensuite":    { name:"Justin James Serviced・Single ensuite",           low:430, peak:430 },
        },
        airports: { "Heathrow (single)":180, "Heathrow (return)":325, "Gatwick (single)":210, "Gatwick (return)":380, "Stansted (single)":300, "Stansted (return)":540, "City (single)":190, "City (return)":340, "Luton (single)":250, "Luton (return)":450, "St Pancras (single)":175, "St Pancras (return)":315 }
      }
    }
  },
  ih: {
    name: "International House London",
    currency: "GBP",
    campuses: {
      "covent-garden": {
        name: "Covent Garden", country: "UK", regFee: 98, peakSupp: 15,
        peakStart: "06-15", peakEnd: "08-29",
        courses: {
          "le25":        { name:"Learn English 25 (25レッスン/週)",           type:"group", prices:[555,534,503,472], brackets:[1,6,12,20], commission:0.25 },
          "le20":        { name:"Learn English 20 (20レッスン/週)",           type:"group", prices:[445,427,402,378], brackets:[1,6,12,20], commission:0.25 },
          "le15":        { name:"Learn English 15 (15レッスン/週 AM)",        type:"group", prices:[381,362,341,324], brackets:[1,6,12,20], commission:0.25 },
          "biz15":       { name:"Business English 15 (AM)",                  type:"group", prices:[756],            brackets:[1],         commission:0.25 },
          "biz25":       { name:"Business English 25",                       type:"group", prices:[1104],           brackets:[1],         commission:0.25 },
          "ielts20":     { name:"IELTS Preparation 20（固定価格）",            type:"ih-fixed", fixedPrices:{4:3416,8:4824,12:6432,16:7560,20:9072}, commission:0.25 },
          "ielts15":     { name:"IELTS Preparation 15（固定価格）",            type:"ih-fixed", fixedPrices:{4:2896,8:4092,12:5456,16:6480,20:7776}, commission:0.25 },
          "1to1":        { name:"One-to-One (対面 £108/h〜)",                 type:"1to1",  pricePerHour:108,        commission:0.25 },
          "1to1-online": { name:"One-to-One (オンライン £94/h)",              type:"1to1",  pricePerHour:94,         commission:0.25 },
        },
        accom: {
          "none":                    { name:"なし", low:0, peak:0 },
          "chapter-kings-cross":     { name:"Chapter Kings Cross (studio)",              low:618, peak:618, bookingFee:59, ihSummerSupp:51 },
          "tufnell-park":            { name:"Tufnell Park (en suite)",                   low:434, peak:434, bookingFee:59, ihSummerSupp:51 },
          "chapter-islington-2wk":   { name:"Chapter Islington (2週 £536/週)",           low:536, peak:536, bookingFee:59, ihSummerSupp:51 },
          "chapter-islington-3wk":   { name:"Chapter Islington (3週以上 £489/週)",        low:489, peak:489, bookingFee:59, ihSummerSupp:51 },
          "homestay-std-sc":         { name:"Homestay Standard・Self-catered",           low:260, peak:260, bookingFee:59, ihSummerSupp:37 },
          "homestay-std-b":          { name:"Homestay Standard・Breakfast only",         low:250, peak:250, bookingFee:59, ihSummerSupp:37 },
          "homestay-std-b4d":        { name:"Homestay Standard・Breakfast + 4 dinners",  low:298, peak:298, bookingFee:59, ihSummerSupp:37, halfBoard:true },
          "homestay-std-b7d":        { name:"Homestay Standard・Breakfast + 7 dinners",  low:327, peak:327, bookingFee:59, ihSummerSupp:37, halfBoard:true },
          "homestay-sup-b":          { name:"Homestay Superior・Breakfast only",         low:309, peak:309, bookingFee:59, ihSummerSupp:37 },
          "homestay-sup-b4d":        { name:"Homestay Superior・Breakfast + 4 dinners",  low:354, peak:354, bookingFee:59, ihSummerSupp:37, halfBoard:true },
          "homestay-sup-b7d":        { name:"Homestay Superior・Breakfast + 7 dinners",  low:386, peak:386, bookingFee:59, ihSummerSupp:37, halfBoard:true },
          "homestay-exec-b":         { name:"Homestay Executive・Breakfast only",        low:365, peak:365, bookingFee:59, ihSummerSupp:37 },
          "homestay-exec-b7d":       { name:"Homestay Executive・Breakfast + 7 dinners", low:441, peak:441, bookingFee:59, ihSummerSupp:37, halfBoard:true },
        },
        airports: { "Heathrow (private)":199, "Gatwick (private)":243, "Stansted (private)":243, "Luton (private)":243, "City (private)":199, "Heathrow/City (shared)":112, "St Pancras":112 }
      }
    }
  },
  elc_brighton: {
    name: "ELC Brighton",
    currency: "GBP",
    campuses: {
      "brighton": {
        name: "Brighton", country: "UK", regFee: 99, peakSupp: 30,
        peakStart: "06-07", peakEnd: "08-16",
        courses: {
          "ge25": { name:"General English GE25 (25L/週)", type:"elc", prices:[390,380,365,355,320], brackets:[2,5,8,12,20], extraPerWeek:320, commission:0.25 },
          "ge30": { name:"General English GE30 (30L/週)", type:"elc", prices:[475,465,440,430,385], brackets:[2,5,8,12,20], extraPerWeek:385, commission:0.25 },
          "cambridge-25": { name:"Cambridge Exam Prep CC25 (25L/週)", type:"group", prices:[365,355,355], brackets:[1,5,12], commission:0.25 },
          "cambridge-30": { name:"Cambridge Exam Prep CC30 (30L/週)", type:"group", prices:[440,440,430], brackets:[1,5,12], commission:0.25 },
          "ielts-25": { name:"IELTS Preparation IELTS25 (4週固定)", type:"wse-fixed", fixedPrice:1560, fixedWeeks:4, commission:0.25 },
          "ielts-30": { name:"IELTS Preparation IELTS30 (4週固定)", type:"wse-fixed", fixedPrice:1900, fixedWeeks:4, commission:0.25 },
          "ot20": { name:"One-to-One OT20 (20L/週)", type:"group", prices:[1440], brackets:[1], commission:0.25 },
          "ot30": { name:"One-to-One OT30 (30L/週)", type:"group", prices:[2160], brackets:[1], commission:0.25 },
          "emg20": { name:"Business English Mini-Group EMG20 (20L/週)", type:"group", prices:[690], brackets:[1], commission:0.25 },
          "emg30": { name:"Business English Mini-Group EMG30 (30L/週)", type:"group", prices:[1035], brackets:[1], commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay-hb-single": { name:"Homestay・Half board Single (shared bath)", low:205, peak:205, halfBoard:true },
          "homestay-bo-single": { name:"Homestay・Breakfast only Single", low:160, peak:160 },
          "promenade-ensuite": { name:"Promenade Student Living (ensuite)", low:325, peak:325 },
        },
        airports: { "Gatwick":115, "Heathrow":190, "City":210, "St Pancras":220, "Luton":255, "Stansted":255 }
      }
    }
  },
  elc_chester: {
    name: "ELC Chester",
    currency: "GBP",
    campuses: {
      "chester": {
        name: "Chester", country: "UK", regFee: 99, peakSupp: 30,
        peakStart: "06-14", peakEnd: "08-09",
        courses: {
          "ge28": { name:"General English GE28 (28L/週)", type:"elc", prices:[370,360,340,325,310], brackets:[2,5,8,12,20], extraPerWeek:310, commission:0.25 },
          "ielts-28": { name:"IELTS with GE GEI28 (28L/週)", type:"elc", prices:[370,360,340,325,310], brackets:[2,5,8,12,20], extraPerWeek:310, commission:0.25 },
          "tfp20": { name:"30+ Mini Group TFP20 (20L/週)", type:"group", prices:[480], brackets:[1], commission:0.25 },
          "tfp30": { name:"30+ Mini Group TFP30 (30L/週)", type:"group", prices:[720], brackets:[1], commission:0.25 },
          "ot20": { name:"One-to-One OT20 (20L/週)", type:"group", prices:[1440], brackets:[1], commission:0.25 },
          "ot30": { name:"One-to-One OT30 (30L/週)", type:"group", prices:[2160], brackets:[1], commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay-hb-single": { name:"Homestay・Half board Single (shared bath)", low:185, peak:185, halfBoard:true },
          "homestay-bo-single": { name:"Homestay・Breakfast only Single", low:140, peak:140 },
          "residence-shared": { name:"Residence Single ensuite (shared kitchen)", low:250, peak:250 },
        },
        airports: { "Manchester":105, "Liverpool":105 }
      }
    }
  },
  elc_eastbourne: {
    name: "ELC Eastbourne",
    currency: "GBP",
    campuses: {
      "eastbourne": {
        name: "Eastbourne", country: "UK", regFee: 99, peakSupp: 30,
        peakStart: "06-14", peakEnd: "08-09",
        courses: {
          "ge25": { name:"General English GE25 (25L/週)", type:"elc", prices:[335,330,325,315,305], brackets:[2,5,8,12,20], extraPerWeek:305, commission:0.25 },
          "ge30": { name:"General English GE30 (30L/週)", type:"elc", prices:[380,370,350,340,330], brackets:[2,5,8,12,20], extraPerWeek:330, commission:0.25 },
          "ielts-25": { name:"IELTS Preparation IELTS25 (4週固定)", type:"wse-fixed", fixedPrice:1340, fixedWeeks:4, commission:0.25 },
          "ielts-30": { name:"IELTS Preparation IELTS30 (4週固定)", type:"wse-fixed", fixedPrice:1520, fixedWeeks:4, commission:0.25 },
          "ot20": { name:"One-to-One OT20 (20L/週)", type:"group", prices:[1340], brackets:[1], commission:0.25 },
          "ot30": { name:"One-to-One OT30 (30L/週)", type:"group", prices:[2010], brackets:[1], commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay-hb-single": { name:"Homestay・Half board Single (shared bath)", low:180, peak:180, halfBoard:true },
          "homestay-bo-single": { name:"Homestay・Breakfast only Single", low:150, peak:150 },
          "student-house-ensuite": { name:"Student House Single ensuite", low:220, peak:220 },
        },
        airports: { "Gatwick":130, "Heathrow":190, "City":260, "St Pancras":260, "Luton":260, "Stansted":260 }
      }
    }
  },
  manhattan: {
    name: "Manhattan Language",
    currency: "USD",
    campuses: {
      "new-york": {
        name: "New York", country: "USA", regFee: 195, peakSupp: 0,
        courses: {
          "tourists":  { name:"American English for Tourists (20L/週)", type:"group", prices:[400,270,230,210], brackets:[1,3,12,24], commission:0.25, note:"Business English for Professionals Signature Elective（月〜木 14:15〜16:15）をこのコース費用内で受講可能。" },
          "standard":  { name:"American English Standard (22L/週)",     type:"group", prices:[400,275,240,210], brackets:[1,3,12,24], commission:0.25 },
          "intensive": { name:"American English Intensive (30L/週)",    type:"group", prices:[450,350,330,310], brackets:[1,3,12,24], commission:0.25, note:"Business English for Professionals Signature Elective（月〜木 14:15〜16:15）をこのコース費用内で受講可能。" },
          "toefl":     { name:"TOEFL Test Preparation (22L/週)",        type:"group", prices:[350,275],         brackets:[3,12],      commission:0.25 },
          "business-english": { name:"Business English for Professionals (Signature Elective)", type:"group", prices:[0], brackets:[1], extraPerWeek:0, commission:0.25, note:"月〜木14:15〜16:15。価格は要問い合わせ（単独またはIntensive/Touristと組み合わせ可）。price欄に手入力してください。" },
          "1to1-5":    { name:"One-to-One 5レッスン/週",                type:"group", prices:[425],             brackets:[1],         commission:0.25 },
          "1to1-10":   { name:"One-to-One 10レッスン/週",               type:"group", prices:[800],             brackets:[1],         commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay-brooklyn-bb":      { name:"Homestay Brooklyn/Queens・B&B",           low:435, peak:435, placementFee:150 },
          "homestay-brooklyn-hb":      { name:"Homestay Brooklyn/Queens・Half-Board",    low:525, peak:525, placementFee:150, halfBoard:true },
          "homestay-manhattan-bb":     { name:"Homestay Manhattan・B&B",                 low:590, peak:590, placementFee:150 },
          "homestay-manhattan-premium":{ name:"Homestay Manhattan・Premium (private bath)",low:740,peak:740, placementFee:150 },
          "residence-manhattan":       { name:"Student Residence Manhattan (single)",    low:675, peak:675, placementFee:150 },
        },
        airports: { "Regular pickup (outside terminal)":210, "Premium pickup (inside terminal)":310, "Drop off":150 }
      }
    }
  },
  nese: {
    name: "NESE (New England School of English)",
    currency: "USD",
    campuses: {
      "boston": {
        name: "Boston (Harvard Square)", country: "USA", regFee: 185, peakSupp: 0,
        courses: {
          "intensive": { name:"Intensive (9:00-3:15, 4週/session)", type:"nese", nesePrices:{1:1995,2:3990,3:5985,4:7980,5:9975,6:11970,7:13965,8:15960,9:17955,10:19950,11:21945,12:23940}, commission:0.25 },
          "semi":      { name:"Semi-Intensive (9:00-12:30, 4週/session)", type:"nese", nesePrices:{1:1460,2:2920,3:4380,4:5840,5:7300,6:8760,7:10220,8:11680,9:13140,10:14600,11:16060,12:17520}, commission:0.25 },
        },
        accom: {
          "none":          { name:"なし", low:0, peak:0 },
          "homestay":      { name:"Homestay Single Room (16meals/week)", nesePrices:{1:1490,2:2980,3:4470,4:5960,5:7450,6:8940,7:10430,8:11920,9:13410,10:14900,11:16390,12:17880}, useNese:true },
          "dorm-shared":   { name:"Dormitory Shared Room (14meals/week)", nesePrices:{1:1950,2:3900,3:5850,4:7800,5:9750,6:11700,7:13650,8:15600,9:17550,10:19500,11:21450,12:23400}, useNese:true },
          "dorm-single":   { name:"Dormitory Single Room", nesePrices:{1:2910,2:5820,3:8730,4:11640,5:14550,6:17460,7:20370,8:23280,9:26190,10:29100,11:32010,12:34920}, useNese:true },
        },
        airports: { "Airport Transfer (one way, inside terminal)":252 }
      }
    }
  },
  rennert: {
    name: "Rennert New York",
    currency: "USD",
    campuses: {
      "new-york": {
        name: "New York (Midtown)", country: "USA", regFee: 155, peakSupp: 0,
        courses: {
          "semi-16":      { name:"Semi-Intensive English (16L/週)",         type:"group", prices:[425,400,375,350],     brackets:[1,4,12,24], commission:0.25 },
          "intensive-20": { name:"Intensive English (20L/週, Tourist visa)", type:"group", prices:[475,450,425,400],     brackets:[1,4,12,24], commission:0.25 },
          "intensive-22": { name:"Intensive English (22L/週, Student visa)", type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
          "intensive-30": { name:"Intensive English (30L/週, Student visa)", type:"group", prices:[575,550,525,500,450], brackets:[1,4,12,24,36], commission:0.25 },
          "business-20":  { name:"Business English (20L/週)",               type:"group", prices:[475,450,425,400],     brackets:[1,4,12,24], commission:0.25 },
          "business-22":  { name:"Business English (22L/週)",               type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
          "eap-22":       { name:"English for Academic Purposes (22L/週)",   type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
          "pro-group-15": { name:"Professional Group (15h/週)",              type:"group", prices:[775,695,650,630],     brackets:[1,2,3,6], commission:0.25 },
          "1to1-10h":     { name:"Private Lessons 10h package",              type:"rennert-fixed", fixedPrice:1050, commission:0.25 },
          "1to1-20h":     { name:"Private Lessons 20h package",              type:"rennert-fixed", fixedPrice:1900, commission:0.25 },
        },
        accom: {
          "none":                    { name:"なし", low:0, peak:0 },
          "homestay-bk-bb":          { name:"Homestay Brooklyn/Queens・Breakfast 7days", low:420, peak:420, placementFee:125, rennertSummer:true },
          "homestay-bk-b7d":         { name:"Homestay Brooklyn/Queens・B+Dinner 7days",  low:550, peak:550, placementFee:125, rennertSummer:true, halfBoard:true },
          "homestay-mh-bb":          { name:"Homestay Manhattan・Breakfast 7days",       low:595, peak:595, placementFee:125, rennertSummer:true },
          "homestay-mh-b5d":         { name:"Homestay Manhattan・B+Dinner 5days",        low:755, peak:755, placementFee:125, rennertSummer:true, halfBoard:true },
          "residence-single":        { name:"Student Residence・Single shared bath",     low:630, peak:630, placementFee:125 },
          "residence-ensuite":       { name:"Student Residence・Single ensuite",         low:750, peak:750, placementFee:125 },
          "residence-studio":        { name:"Student Residence・Deluxe Studio ensuite",  low:850, peak:850, placementFee:125 },
        },
        airports: { "LaGuardia / JFK (one way)":225, "Newark NJ (one way)":275 }
      }
    }
  },

  // ── ELC Malaysia ────────────────────────────────────────
  elc_malaysia: {
    name: "ELC (English Language Company) Malaysia",
    currency: "USD",
    campuses: {
      "kuala-lumpur": {
        name: "Kuala Lumpur (KL City Campus)", country: "Malaysia", regFee: 106, peakSupp: 0,
        // 教材費はコースごとに異なるため各コースに設定
        courses: {
          // ── Intensive General / Academic English ──────────
          "ige": {
            name:"Intensive General English", type:"elc",
            prices:[180.20, 174.90, 169.60, 164.30], brackets:[1, 13, 25, 37],
            extraPerWeek:164.30, commission:0.20,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:50},{maxWeeks:8,fee:100},{maxWeeks:12,fee:150},{maxWeeks:16,fee:200},{maxWeeks:20,fee:250},{maxWeeks:999,fee:270}] },
            note:"授業料にSST 6%別途（2025年9月〜）"
          },
          "iae": {
            name:"Intensive Academic English", type:"elc",
            prices:[180.20, 174.90, 169.60, 164.30], brackets:[1, 13, 25, 37],
            extraPerWeek:164.30, commission:0.20,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:50},{maxWeeks:8,fee:100},{maxWeeks:12,fee:150},{maxWeeks:16,fee:200},{maxWeeks:20,fee:250},{maxWeeks:999,fee:270}] },
            note:"授業料にSST 6%別途（2025年9月〜）"
          },
          // ── Semi-Intensive General English ────────────────
          "sige": {
            name:"Semi-Intensive General English (2〜12週)", type:"elc",
            prices:[159], brackets:[1], extraPerWeek:159, commission:0.20,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:50},{maxWeeks:8,fee:100},{maxWeeks:12,fee:150},{maxWeeks:999,fee:150}] },
            note:"学生パス非対象。最大12週まで。授業料にSST 6%別途。"
          },
          // ── Premium Courses（4h Group + 1h 1-2-1）─────────
          "premium": {
            name:"Premium Course (4h Group + 1h 1-2-1)", type:"elc",
            prices:[424, 413.40, 402.80, 392.20], brackets:[1, 13, 25, 37],
            extraPerWeek:392.20, commission:0.20,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:50},{maxWeeks:8,fee:100},{maxWeeks:12,fee:150},{maxWeeks:16,fee:200},{maxWeeks:20,fee:250},{maxWeeks:999,fee:270}] },
            note:"授業料にSST 6%別途（2025年9月〜）"
          },
          // ── Executive English（Standard）──────────────────
          // 登録費は$212（通常の$106とは別）
          "exec-standard": {
            name:"Standard Executive English (3h Group + 1h BE Small Group)", type:"elc",
            prices:[212, 201.40, 190.80], brackets:[1, 13, 25],
            extraPerWeek:190.80, commission:0.20, regFeeOverride:212,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:6,fee:130},{maxWeeks:12,fee:160},{maxWeeks:24,fee:200},{maxWeeks:35,fee:230},{maxWeeks:999,fee:260}] },
            note:"登録費$212（ELC Executive Centre利用込み）。SST 6%別途。"
          },
          // ── Executive English（Premium）───────────────────
          "exec-premium": {
            name:"Premium Executive English (3h G + 1h BE SG + 1h 1-2-1)", type:"elc",
            prices:[424, 413.40, 402.80], brackets:[1, 13, 25],
            extraPerWeek:402.80, commission:0.20, regFeeOverride:212,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:6,fee:130},{maxWeeks:12,fee:160},{maxWeeks:24,fee:200},{maxWeeks:35,fee:230},{maxWeeks:999,fee:260}] },
            note:"登録費$212。SST 6%別途。"
          },
          // ── Executive English（Premium Plus）─────────────
          "exec-premium-plus": {
            name:"Premium Plus Executive English (3h G + 1h BE SG + 2h 1-2-1)", type:"elc",
            prices:[636, 614.60, 583], brackets:[1, 13, 25],
            extraPerWeek:583, commission:0.20, regFeeOverride:212,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:6,fee:130},{maxWeeks:12,fee:160},{maxWeeks:24,fee:200},{maxWeeks:35,fee:230},{maxWeeks:999,fee:260}] },
            note:"登録費$212。SST 6%別途。"
          },
        },
        accom: { "none": { name:"なし", low:0, peak:0 } },
        airports: { "KLIA/KLIA2 片道（ビザ必須）": 100 }
      }
    }
  },

  // ── Languages International ──────────────────────────────
  languages_international: {
    name: "Languages International",
    currency: "NZD",
    campuses: {
      "auckland": {
        name: "Auckland", country: "New Zealand", regFee: 275, peakSupp: 0,
        materialsFee: { type:"fixed", fee:140 },
        courses: {
          "ge-ft":        { name:"General English Full-time (23h/週)",         type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.20 },
          "ge-pt":        { name:"General English Part-time (13h/週)",         type:"group", prices:[395], brackets:[1], extraPerWeek:395, commission:0.20 },
          "eb-ft":        { name:"English for Business Full-time",             type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.20 },
          "eu-ft":        { name:"English for University Full-time",           type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.20 },
          "ielts-ft":     { name:"IELTS Preparation Full-time",                type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.20 },
          "cambridge-ft": { name:"Cambridge English Qualifications Full-time", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.20 },
          "executive-ft": { name:"Executive Course Full-time (午前G＋午後個人)", type:"group", prices:[1750], brackets:[1], extraPerWeek:1750, commission:0.20 },
          "celta":        { name:"Cambridge CELTA (4週固定)",                  type:"group", prices:[3900], brackets:[1], fixedWeeks:4, commission:0.20 },
        },
        accom: {
          "none":             { name:"なし", low:0, peak:0 },
          "homestay-std":     { name:"Homestay Standard（週）",          low:400, peak:400, placementFee:385 },
          "homestay-pvt":     { name:"Homestay Private Bathroom（週）",   low:425, peak:425, placementFee:385 },
          "homestay-u18":     { name:"Homestay 18歳未満（週）",           low:440, peak:440, placementFee:485 },
          "serviced-apt":     { name:"Serviced Apartment（週・目安）",    low:1200, peak:1200, placementFee:385 },
        },
        airports: { "Auckland Airport 片道": 145 }
      }
    }
  },

  // ── CISL San Diego ───────────────────────────────────────
  cisl: {
    name: "CISL (Converse International School of Languages)",
    currency: "USD",
    campuses: {
      "san-diego": {
        name: "San Diego", country: "USA", regFee: 160, peakSupp: 0,
        courses: {
          "standard":       { name:"Standard English (20L/週)",            type:"group", prices:[390,380,375,370,350,335], brackets:[1,3,4,8,13,25], extraPerWeek:335, commission:0.20 },
          "business":       { name:"Business English (20L/週)",            type:"group", prices:[390,380,375,370,350,335], brackets:[1,3,4,8,13,25], extraPerWeek:335, commission:0.20 },
          "standard-f1":    { name:"Standard/Business Plus F-1 (22L/週)", type:"group", prices:[380,375,355,340],         brackets:[4,8,13,25],     extraPerWeek:340, commission:0.20 },
          "intensive-f1":   { name:"Intensive English F-1 (28L/週)",      type:"group", prices:[450,445,425,410],         brackets:[4,8,13,25],     extraPerWeek:410, commission:0.20 },
          "afternoon-only": { name:"Afternoon Elective Only (8L/週)",     type:"group", prices:[190],                    brackets:[1],             extraPerWeek:190, commission:0.20 },
          "executive":      { name:"Executive English Premier (20L/週)",  type:"group", prices:[875,870,865,860,855,840], brackets:[1,3,4,8,13,25], extraPerWeek:840, commission:0.20 },
          "executive-f1":   { name:"Executive Intensive F-1 (28L/週)",    type:"group", prices:[940,935,910,895],         brackets:[4,8,13,25],     extraPerWeek:895, commission:0.20 },
          "ielts-4wk":      { name:"IELTS Preparation (4週固定)",          type:"group", prices:[1500], brackets:[1], fixedWeeks:4, commission:0.20 },
          "ielts-8wk":      { name:"IELTS Preparation (8週固定)",          type:"group", prices:[2960], brackets:[1], fixedWeeks:8, commission:0.20 },
          "ielts-12wk":     { name:"IELTS Preparation (12週固定)",         type:"group", prices:[4440], brackets:[1], fixedWeeks:12, commission:0.20 },
          "1to1":           { name:"One-to-One Private Lessons",           type:"1to1",  pricePerHour:95, commission:0.20 },
        },
        accom: {
          "none":                { name:"なし", low:0, peak:0 },
          "homestay-hb":         { name:"Homestay Standard 朝夕食付",          low:410, peak:435, placementFee:160, halfBoard:true },
          "homestay-bo":         { name:"Homestay Standard 朝食のみ",          low:350, peak:375, placementFee:160 },
          "state-street-single": { name:"State Street Residence Single (4週〜)", low:499, peak:499, placementFee:160 },
          "state-street-double": { name:"State Street Residence Double (2名同時)", low:299, peak:299, placementFee:160 },
        },
        airports: { "San Diego SAN 片道":160, "LAX 片道":495 }
      }
    }
  },

  // ── inlingua Singapore ───────────────────────────────────
  inlingua_sg: {
    name: "inlingua School of Languages Singapore",
    currency: "SGD",
    campuses: {
      "singapore": {
        name: "Singapore", country: "Singapore", regFee: 30, peakSupp: 0,
        courses: {
          "gen-beginner":    { name:"General Skills Beginner A0 (20時間)",         type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.20 },
          "gen-standard":    { name:"General Skills Elementary〜Mastery (20時間)", type:"group", prices:[420], brackets:[1], extraPerWeek:420, commission:0.20 },
          "exam-20h":        { name:"Exam Skills IELTS/Goethe/HSK (20時間)",       type:"group", prices:[600], brackets:[1], extraPerWeek:600, commission:0.20 },
          "exam-40h":        { name:"Exam Skills IELTS/Goethe/HSK (40時間)",       type:"group", prices:[1200], brackets:[1], extraPerWeek:1200, commission:0.20 },
          "intensive25-4wk": { name:"Intensive 25 General/Business 4週",           type:"group", prices:[2500],  brackets:[1], fixedWeeks:4,  commission:0.20 },
          "intensive25-8wk": { name:"Intensive 25 General/Business 8週",           type:"group", prices:[4900],  brackets:[1], fixedWeeks:8,  commission:0.20 },
          "intensive25-12wk":{ name:"Intensive 25 General/Business 12週",          type:"group", prices:[7329],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "ielts-prep-4wk":  { name:"IELTS Preparatory Course 4週",               type:"group", prices:[2600],  brackets:[1], fixedWeeks:4,  commission:0.20 },
          "ielts-prep-8wk":  { name:"IELTS Preparatory Course 8週",               type:"group", prices:[5228],  brackets:[1], fixedWeeks:8,  commission:0.20 },
          "ielts-prep-12wk": { name:"IELTS Preparatory Course 12週",              type:"group", prices:[7688],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "1to1":            { name:"Private Lessons Individual 1:1",              type:"1to1",  pricePerHour:108, commission:0.20 },
        },
        accom: { "none": { name:"なし", low:0, peak:0 } },
        airports: {}
      }
    }
  },

  // ── GrandLine (Philippines) ──────────────────────────────
  grandline: {
    name: "GrandLine (フィリピン留学)",
    currency: "JPY",
    campuses: {
      "philippines": {
        name: "フィリピン", country: "Philippines", regFee: 30000, peakSupp: 0,
        courses: {
          "mission-1a-blakes":  { name:"ミッション実践型リーダーシップ研修 アシスタント1名 Blakes（1-14週）", type:"grandline-fixed", priceTable:[0,275000,550000,825000,1100000,1375000,1650000,1925000,2200000,2475000,2750000,3025000,3300000,3575000,3850000], commission:0.25, note:"専属外国人アシスタント付ミッション型研修。275,000円/週。語学研修との併用可。14週未満はコンテンツ選択可。" },
          "mission-1a-air":     { name:"ミッション実践型リーダーシップ研修 アシスタント1名 Air（1-14週）",    type:"grandline-fixed", priceTable:[0,289000,578000,867000,1156000,1445000,1734000,2023000,2312000,2601000,2890000,3179000,3468000,3757000,4046000], commission:0.25 },
          "mission-2a-blakes":  { name:"ミッション実践型リーダーシップ研修 アシスタント2名 Blakes（1-14週）", type:"grandline-fixed", priceTable:[0,425000,850000,1275000,1700000,2125000,2550000,2975000,3400000,3825000,4250000,4675000,5100000,5525000,5950000], commission:0.25 },
          "mission-2a-air":     { name:"ミッション実践型リーダーシップ研修 アシスタント2名 Air（1-14週）",    type:"grandline-fixed", priceTable:[0,439000,878000,1317000,1756000,2195000,2634000,3073000,3512000,3951000,4390000,4829000,5268000,5707000,6146000], commission:0.25 },
          "light-breaks":      { name:"ライトプラン Breaks",              type:"grandline-fixed", priceTable:[0,57500,115000,172500,230000,287500,345000,402500,460000,517500,575000,632500,690000,747500,805000,862500,920000,977500,1035000,1092500,1150000,1207500,1265000,1322500,1380000], commission:0.25 },
          "standard-breaks":   { name:"スタンダード Breaks",             type:"grandline-fixed", priceTable:[0,80000,160000,240000,320000,400000,480000,560000,640000,720000,800000,880000,960000,1040000,1120000,1200000,1280000,1360000,1440000,1520000,1600000,1680000,1760000,1840000,1920000], commission:0.25 },
          "standard-breaks-air":{ name:"スタンダード Breaks Air",        type:"grandline-fixed", priceTable:[0,94000,188000,282000,376000,470000,564000,658000,752000,846000,940000,1034000,1128000,1222000,1316000,1410000,1504000,1598000,1692000,1786000,1880000,1974000,2068000,2162000,2256000], commission:0.25 },
          "full-breaks":       { name:"フルカスタマイズ Breaks",          type:"grandline-fixed", priceTable:[0,125000,250000,375000,500000,625000,750000,875000,1000000,1125000,1250000,1375000,1500000,1625000,1750000,1875000,2000000,2125000,2250000,2375000,2500000,2625000,2750000,2875000,3000000], commission:0.25 },
          "full-breaks-air":   { name:"フルカスタマイズ Breaks Air",     type:"grandline-fixed", priceTable:[0,139000,278000,417000,556000,695000,834000,973000,1112000,1251000,1390000,1529000,1668000,1807000,1946000,2085000,2224000,2363000,2502000,2641000,2780000,2919000,3058000,3197000,3336000], commission:0.25 },
        },
        accom: { "none": { name:"宿泊込み（上記価格に含む）", low:0, peak:0 } },
        airports: {}
      },
      "online": {
        name: "オンライン研修", country: "Online", regFee: 0, peakSupp: 0,
        courses: {
          "reg-10":  { name:"レギュラープログラム 10回",  type:"fixed", fixedPrice:15840,  commission:0.25, note:"2026年版価格表。取次手数料率25%" },
          "reg-20":  { name:"レギュラープログラム 20回",  type:"fixed", fixedPrice:31680,  commission:0.25 },
          "reg-30":  { name:"レギュラープログラム 30回",  type:"fixed", fixedPrice:39600,  commission:0.25 },
          "reg-40":  { name:"レギュラープログラム 40回",  type:"fixed", fixedPrice:52800,  commission:0.25 },
          "reg-50":  { name:"レギュラープログラム 50回",  type:"fixed", fixedPrice:66000,  commission:0.25 },
          "reg-60":  { name:"レギュラープログラム 60回",  type:"fixed", fixedPrice:75240,  commission:0.25 },
          "per-15":  { name:"パーソナライズドプログラム 15回",  type:"fixed", fixedPrice:56100,  commission:0.25 },
          "per-20":  { name:"パーソナライズドプログラム 20回",  type:"fixed", fixedPrice:69300,  commission:0.25 },
          "per-30":  { name:"パーソナライズドプログラム 30回",  type:"fixed", fixedPrice:105600, commission:0.25 },
          "per-40":  { name:"パーソナライズドプログラム 40回",  type:"fixed", fixedPrice:138600, commission:0.25 },
          "per-45":  { name:"パーソナライズドプログラム 45回",  type:"fixed", fixedPrice:141570, commission:0.25 },
          "per-60":  { name:"パーソナライズドプログラム 60回",  type:"fixed", fixedPrice:173250, commission:0.25 },
          "per-80":  { name:"パーソナライズドプログラム 80回",  type:"fixed", fixedPrice:221760, commission:0.25 },
          "per-90":  { name:"パーソナライズドプログラム 90回",  type:"fixed", fixedPrice:246840, commission:0.25 },
          "per-100": { name:"パーソナライズドプログラム 100回", type:"fixed", fixedPrice:256410, commission:0.25 },
          "per-120": { name:"パーソナライズドプログラム 120回", type:"fixed", fixedPrice:277200, commission:0.25 },
          "per-180": { name:"パーソナライズドプログラム 180回", type:"fixed", fixedPrice:392040, commission:0.25 },
          "per-240": { name:"パーソナライズドプログラム 240回", type:"fixed", fixedPrice:510840, commission:0.25 },
          "per-360": { name:"パーソナライズドプログラム 360回", type:"fixed", fixedPrice:748440, commission:0.25 },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      }
    }
  },

  // ── IH Bangkok ──────────────────────────────────────────
  ih_bangkok: {
    name: "International House Bangkok",
    currency: "THB",
    campuses: {
      "bangkok": {
        name: "Bangkok", country: "Thailand", regFee: 3000, peakSupp: 0,
        courses: {
          "ge15":    { name:"GE15 General English 15h/週",         type:"group", prices:[7750,6750,6750,6300,6000,5700], brackets:[1,2,4,7,13,25], extraPerWeek:5700, commission:0.20 },
          "ge25":    { name:"GE25 General English 25h/週",         type:"group", prices:[12250,11250,11250,10500,10000,9500], brackets:[1,2,4,7,13,25], extraPerWeek:9500, commission:0.20 },
          "be25":    { name:"BE25 Business English 25h/週",        type:"group", prices:[12250,11250,11250,10500,10000,9500], brackets:[1,2,4,7,13,25], extraPerWeek:9500, commission:0.20 },
          "ibe25":   { name:"IBE25 Intensive Business 25h/週",     type:"group", prices:[28000,26250,25500,25200,25000,24800], brackets:[1,2,4,7,13,25], extraPerWeek:24800, commission:0.20 },
          "ex25":    { name:"EX25 Exam Prep 25h/週",               type:"group", prices:[22750,21250,20750,20300,20000,19700], brackets:[1,2,4,7,13,25], extraPerWeek:19700, commission:0.20 },
          "mix25":   { name:"MIX25 Mixed Course 25h/週",           type:"group", prices:[21250,19750,19250,18800,18500,18200], brackets:[1,2,4,7,13,25], extraPerWeek:18200, commission:0.20 },
          "ielts-victory": { name:"IELTS Victory 18,000THB/週",   type:"group", prices:[18000], brackets:[1], extraPerWeek:18000, commission:0.20 },
          "1to1":    { name:"Private General English 1:1",         type:"1to1",  pricePerHour:1350, commission:0.20 },
        },
        accom: {
          "none":           { name:"なし（別途手配）", low:0, peak:0 },
          "mona-studio":    { name:"Mona Suite Studio（週）",         low:9100,  peak:9100,  placementFee:3000 },
          "mona-1br":       { name:"Mona Suite 1BR Deluxe（週）",     low:10500, peak:10500, placementFee:3000 },
          "mona-2br":       { name:"Mona Suite 2BR Deluxe（週）",     low:21000, peak:21000, placementFee:3000 },
        },
        airports: {}
      }
    }
  },

  // ── LSI Portsmouth ──────────────────────────────────────
  lsi_portsmouth: {
    name: "LSI Portsmouth (IH Portsmouth)",
    currency: "GBP",
    campuses: {
      "portsmouth": {
        name: "Portsmouth", country: "UK", regFee: 80, peakSupp: 20,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:6, fee:40},{maxWeeks:999, fee:60}] },
        peakStart: "06-01", peakEnd: "08-29",
        courses: {
          "ge-ft":        { name:"Full-time General English",                    type:"group", prices:[335,325,315,305], brackets:[1,5,12,22], extraPerWeek:305, commission:0.20 },
          "ielts":        { name:"IELTS Preparation",                            type:"group", prices:[335,325,315,305], brackets:[1,5,12,22], extraPerWeek:305, commission:0.20 },
          "ge-summer":    { name:"Summer GE / IELTS (6/1〜8/28)",               type:"group", prices:[355,345,335,325], brackets:[1,5,12,22], extraPerWeek:325, commission:0.20 },
          "ge-business":  { name:"GE + Business Communication",                 type:"group", prices:[695], brackets:[1], extraPerWeek:695, commission:0.20 },
          "ge-light":     { name:"General English Light (AM only)",             type:"group", prices:[185], brackets:[1], extraPerWeek:185, commission:0.20 },
          "30plus-core":  { name:"30+ General English Core",                    type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.20 },
          "30plus-int":   { name:"30+ GE Core + Intensive",                     type:"group", prices:[795], brackets:[1], extraPerWeek:795, commission:0.20 },
          "30plus-biz":   { name:"30+ GE Core + Business Communication",        type:"group", prices:[995], brackets:[1], extraPerWeek:995, commission:0.20 },
          "exec-combo-25":{ name:"Executive Combination 25h/週",                type:"group", prices:[1450], brackets:[1], extraPerWeek:1450, commission:0.20 },
          "exec-combo-30":{ name:"Executive Combination Plus 30h/週",           type:"group", prices:[1950], brackets:[1], extraPerWeek:1950, commission:0.20 },
          "allday-1to1-25":{ name:"All-day 1:1 Intensive 25h/週",              type:"group", prices:[1950], brackets:[1], extraPerWeek:1950, commission:0.20 },
          "golf-g1":      { name:"English + Golf G1 (4/13〜9/25)",             type:"group", prices:[2630], brackets:[1], extraPerWeek:2630, commission:0.20 },
          "celta":        { name:"CELTA (4週固定)",                             type:"group", prices:[1720], brackets:[1], fixedWeeks:4, commission:0.20 },
          "1to1":         { name:"One-to-one lesson (£78/h)",                  type:"1to1",  pricePerHour:78, commission:0.20 },
        },
        accom: {
          "none":          { name:"なし", low:0, peak:0 },
          "homestay-std":  { name:"Homestay Standard（非夏期£190・夏期£200）", low:190, peak:200 },
          "homestay-exec": { name:"Homestay Executive £300",                   low:300, peak:300 },
          "self-catering": { name:"Self-catering Residence £295",              low:295, peak:295, placementFee:100 },
        },
        airports: {
          "Heathrow / Gatwick Arrival £170":   170,
          "Heathrow / Gatwick Departure £140":  140,
          "Southampton Arrival £100":           100,
          "Southampton Departure £90":           90,
        }
      }
    }
  },

  // ── UCI Division of Continuing Education ────────────────
  uci_dce: {
    name: "UCI Division of Continuing Education",
    currency: "USD",
    campuses: {
      "irvine": {
        name: "Irvine", country: "USA", regFee: 200, peakSupp: 0,
        courses: {
          // ACP（Accelerated Certificate Programs）12週間固定
          "acp-business":    { name:"ACP Business Administration",                  type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-creativity":  { name:"ACP Creativity & Product Development",         type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-data-biz":    { name:"ACP Data Analytics for Business",              type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-data-sci":    { name:"ACP Data Science",                             type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-digital-mkt": { name:"ACP Digital Marketing & Communications",       type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-innovation":  { name:"ACP Innovation Management & Entrepreneurship", type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-intl-biz":    { name:"ACP International Business Operations",        type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-intl-finance":{ name:"ACP International Finance",                    type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-pm":          { name:"ACP Project Management",                       type:"group", prices:[7900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          "acp-internship":  { name:"ACP Internship Experience",                    type:"group", prices:[2900],  brackets:[1], fixedWeeks:12, commission:0.20 },
          // ASAP（Academic Study Abroad Program）
          "asap-gen-3m":     { name:"ASAP General Track 3ヶ月",                     type:"group", prices:[8200],  brackets:[1], fixedWeeks:13, commission:0.20 },
          "asap-gen-6m":     { name:"ASAP General Track 6ヶ月",                     type:"group", prices:[16400], brackets:[1], fixedWeeks:26, commission:0.20 },
          "asap-gen-9m":     { name:"ASAP General Track 9ヶ月",                     type:"group", prices:[24600], brackets:[1], fixedWeeks:39, commission:0.20 },
          "asap-csl-6m":     { name:"ASAP CSL Track 6ヶ月",                         type:"group", prices:[15500], brackets:[1], fixedWeeks:26, commission:0.20 },
          "asap-csl-9m":     { name:"ASAP CSL Track 9ヶ月",                         type:"group", prices:[22500], brackets:[1], fixedWeeks:39, commission:0.20 },
          "asap-spec-3m":    { name:"ASAP Specialized Track 3ヶ月",                 type:"group", prices:[11000], brackets:[1], fixedWeeks:13, commission:0.20 },
          "asap-spec-6m":    { name:"ASAP Specialized Track 6ヶ月",                 type:"group", prices:[22000], brackets:[1], fixedWeeks:26, commission:0.20 },
          "asap-spec-9m":    { name:"ASAP Specialized Track 9ヶ月",                 type:"group", prices:[33000], brackets:[1], fixedWeeks:39, commission:0.20 },
          // STAR Programs
          "star-ug-9m":      { name:"Undergrad STAR Program 9ヶ月",                 type:"group", prices:[35000], brackets:[1], fixedWeeks:39, commission:0.20 },
          "star-grad-6m":    { name:"Grad STAR General Track 6ヶ月",                type:"group", prices:[24000], brackets:[1], fixedWeeks:26, commission:0.20 },
          "star-grad-9m":    { name:"Grad STAR General Track 9ヶ月",                type:"group", prices:[29800], brackets:[1], fixedWeeks:39, commission:0.20 },
          "star-grad-31-9m": { name:"Grad STAR 3+1 Access Track 9ヶ月",             type:"group", prices:[32050], brackets:[1], fixedWeeks:39, commission:0.20 },
          // ISP（Individualized Study Program）
          "isp-2wk":         { name:"ISP 2週間セッション",                          type:"group", prices:[1095],  brackets:[1], fixedWeeks:2,  commission:0.20 },
          "isp-4wk":         { name:"ISP 4週間セッション",                          type:"group", prices:[2190],  brackets:[1], fixedWeeks:4,  commission:0.20 },
          "isp-6wk":         { name:"ISP 6週間セッション",                          type:"group", prices:[3285],  brackets:[1], fixedWeeks:6,  commission:0.20 },
        },
        accom: {
          "none":     { name:"なし",                                               low:0,   peak:0 },
          // USH Homestay（$57/日×7日）
          "ush-bd":   { name:"USH Homestay 朝夕食付 ($57/日)",                     low:399, peak:399, placementFee:300 },
          "ush-cb":   { name:"USH Homestay 朝食のみ ($47/日)",                     low:329, peak:329, placementFee:300 },
          "ush-room": { name:"USH Homestay Room Only ($43/日)",                   low:301, peak:301, placementFee:300 },
        },
        airports: {
          "LAX（片道）": 75,
          "John Wayne SNA（片道）": 45,
        }
      }
    }
  },

  // ── USH (Universal Student Housing) ─────────────────────
  // 宿泊専用エントリ（コースなし・地域ごとにキャンパスを設定）
  // 日額×7日で週単価に換算
  ush: {
    name: "USH (Universal Student Housing)",
    currency: "USD",
    campuses: {
      "socal-la": {
        name: "Southern CA - LA/Irvine/Orange County", country: "USA",
        regFee: 300, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($57/日 = $399/週)", low:399, peak:399 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($47/日 = $329/週)", low:329, peak:329 },
          "room":      { name:"Room Only ($43/日 = $301/週)", low:301, peak:301 },
        },
        airports: {}
      },
      "socal-sd": {
        name: "Southern CA - San Diego", country: "USA",
        regFee: 300, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($48/日 = $336/週)", low:336, peak:336 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($43/日 = $301/週)", low:301, peak:301 },
          "room":      { name:"Room Only ($41/日 = $287/週)", low:287, peak:287 },
        },
        airports: {}
      },
      "norcal": {
        name: "Northern CA - SF/San Jose/Bay Area", country: "USA",
        regFee: 300, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($56/日 = $392/週)", low:392, peak:392 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($50/日 = $350/週)", low:350, peak:350 },
          "room":      { name:"Room Only ($45/日 = $315/週)", low:315, peak:315 },
        },
        airports: {}
      },
      "arizona": {
        name: "Arizona - Phoenix/Tempe (ASU周辺)", country: "USA",
        regFee: 230, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($37/日 = $259/週)", low:259, peak:259 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($33/日 = $231/週)", low:231, peak:231 },
          "room":      { name:"Room Only ($29/日 = $203/週)", low:203, peak:203 },
        },
        airports: {}
      },
      "florida": {
        name: "Florida - Miami/Coral Gables", country: "USA",
        regFee: 300, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($46/日 = $322/週)", low:322, peak:322 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($42/日 = $294/週)", low:294, peak:294 },
          "room":      { name:"Room Only ($36/日 = $252/週)", low:252, peak:252 },
        },
        airports: {}
      },
      "new-york": {
        name: "New York - NYC Metro Area", country: "USA",
        regFee: 300, peakSupp: 0,
        courses: {},
        accom: {
          "none":      { name:"なし", low:0, peak:0 },
          "2meals":    { name:"2 Meals/Day 朝夕食付 ($68/日 = $476/週)", low:476, peak:476 },
          "breakfast": { name:"Continental Breakfast 朝食付 ($61/日 = $427/週)", low:427, peak:427 },
          "room":      { name:"Room Only ($58/日 = $406/週)", low:406, peak:406 },
        },
        airports: {}
      },
    }
  },

  // ── ILSC Australia（2026年 全料金AUD・登録受付 Jan 1 – Dec 31, 2026）──
  ilsc_australia: {
    name: "ILSC Australia",
    currency: "AUD",
    campuses: {
      "adelaide": {
        name: "Adelaide", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "ft-am":   { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"登録費$250(非返金)。General English/EAP/IELTS/Cambridge Open/UPP/Business English/Café Work Skills/English Through AI等はこのFT AM授業料を適用。18歳未満はUnderage Service Fee $175別途。COE管理・再発行$30/COE。" },
          "ft-pm":   { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "pt-am":   { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[400], brackets:[1], extraPerWeek:400, commission:0.25 },
          "pt-pm":   { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[370], brackets:[1], extraPerWeek:370, commission:0.25 },
          "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"試験料$400別途（B2 First / C1 Advanced各$400）。他プログラムからの切替はCambridge Transfer Materials Fee $120。授業料は到着後支払い・非返金。" },
          "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
          "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
        },
        accom: {
          "none":         { name:"なし", low:0, peak:0 },
          "homestay-18":  { name:"Homestay Half board・昼食なし (18+) ※4週(28日)〜", low:385, peak:385, placementFee:370, halfBoard:true },
          "homestay-u18": { name:"Homestay Half board・昼食なし (U18) ※4週〜・特別食+$70/週", low:410, peak:410, placementFee:370, halfBoard:true },
        },
        airports: { "空港送迎（片道）":200 }
      },
      "brisbane": {
        name: "Brisbane", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "ft-am":   { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"登録費$250(非返金)。General English/EAP/IELTS/Cambridge Open/UPP/Business English/Café Work Skills/English Through AI等はこのFT AM授業料を適用。18歳未満はUnderage Service Fee $175別途。COE管理・再発行$30/COE。" },
          "ft-aft":  { name:"Full-Time Afternoon FT AFT (24L・20h/週 13:15-17:15)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "ft-pm":   { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "pt-am":   { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[400], brackets:[1], extraPerWeek:400, commission:0.25 },
          "pt-pm":   { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[370], brackets:[1], extraPerWeek:370, commission:0.25 },
          "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"試験料$400別途（B2 First / C1 Advanced各$400）。他プログラムからの切替はCambridge Transfer Materials Fee $120。授業料は到着後支払い・非返金。" },
          "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
          "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
        },
        accom: {
          "none":         { name:"なし", low:0, peak:0 },
          "homestay-18":  { name:"Homestay Half board・昼食なし (18+) ※4週(28日)〜", low:395, peak:395, placementFee:370, halfBoard:true },
          "homestay-u18": { name:"Homestay Half board・昼食なし (U18) ※4週〜・特別食+$70/週", low:420, peak:420, placementFee:370, halfBoard:true },
          "res-cbd-single": { name:"5-Bedroom CBD Single 相部屋バス By Student One（24-51週$470/52週$430）", low:550, peak:550, placementFee:370 },
          "res-twin": { name:"Twin Shared Apartment 相部屋バス By Student One（24-51週$375/52週$340）", low:405, peak:405, placementFee:370 },
        },
        airports: { "空港送迎（片道）":200 }
      },
      "melbourne": {
        name: "Melbourne", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "ft-am":   { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"登録費$250(非返金)。General English/EAP/IELTS/Cambridge Open/UPP/Business English/Café Work Skills/English Through AI等はこのFT AM授業料を適用。18歳未満はUnderage Service Fee $175別途。COE管理・再発行$30/COE。" },
          "ft-aft":  { name:"Full-Time Afternoon FT AFT (24L・20h/週 13:15-17:15)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "ft-pm":   { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "pt-am":   { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[400], brackets:[1], extraPerWeek:400, commission:0.25 },
          "pt-pm":   { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[370], brackets:[1], extraPerWeek:370, commission:0.25 },
          "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"試験料$400別途（B2 First / C1 Advanced各$400）。他プログラムからの切替はCambridge Transfer Materials Fee $120。授業料は到着後支払い・非返金。" },
          "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
          "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
        },
        accom: {
          "none":         { name:"なし", low:0, peak:0 },
          "homestay-18":  { name:"Homestay Half board・昼食なし (18+) ※4週(28日)〜", low:395, peak:395, placementFee:370, halfBoard:true },
          "homestay-u18": { name:"Homestay Half board・昼食なし (U18) ※4週〜・特別食+$70/週", low:420, peak:420, placementFee:370, halfBoard:true },
          "res-studio": { name:"Studio Single ensuite By Campus Melbourne（24-51週$460/52週$385）", low:495, peak:495, placementFee:370 },
          "res-iglu-cbd": { name:"6-Bedroom CBD Single ensuite By Iglu（24-51週$570/52週$540）", low:615, peak:615, placementFee:370 },
          "res-carlton-en": { name:"6-Bedroom Carlton Single ensuite By Scape（24-51週$560/52週$535）", low:610, peak:610, placementFee:370 },
          "res-carlton-sh": { name:"6-Bedroom Carlton Single 相部屋バス By Scape（24-51週$520/52週$480）", low:570, peak:570, placementFee:370 },
        },
        airports: { "空港送迎（片道）":200 }
      },
      "perth": {
        name: "Perth", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "ft-am":   { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"登録費$250(非返金)。General English/EAP/IELTS/Cambridge Open/UPP/Business English/Café Work Skills/English Through AI等はこのFT AM授業料を適用。18歳未満はUnderage Service Fee $175別途。COE管理・再発行$30/COE。" },
          "ft-pm":   { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "pt-am":   { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[400], brackets:[1], extraPerWeek:400, commission:0.25 },
          "pt-pm":   { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[370], brackets:[1], extraPerWeek:370, commission:0.25 },
          "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"試験料$400別途（B2 First / C1 Advanced各$400）。他プログラムからの切替はCambridge Transfer Materials Fee $120。授業料は到着後支払い・非返金。" },
          "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
          "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
        },
        accom: {
          "none":         { name:"なし", low:0, peak:0 },
          "homestay-18":  { name:"Homestay Half board・昼食なし (18+) ※4週(28日)〜", low:385, peak:385, placementFee:370, halfBoard:true },
          "homestay-u18": { name:"Homestay Half board・昼食なし (U18) ※4週〜・特別食+$70/週", low:410, peak:410, placementFee:370, halfBoard:true },
          "res-4bed": { name:"4-Bed Shared Apartment 相部屋バス By Campus Perth（24-51週$300/52週$295）", low:330, peak:330, placementFee:370 },
        },
        airports: { "空港送迎（片道）":200 }
      },
      "sydney": {
        name: "Sydney", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "ft-am":   { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"登録費$250(非返金)。General English/EAP/IELTS/Cambridge Open/UPP/Business English/Café Work Skills/English Through AI等はこのFT AM授業料を適用。18歳未満はUnderage Service Fee $175別途。COE管理・再発行$30/COE。" },
          "ft-aft":  { name:"Full-Time Afternoon FT AFT (24L・20h/週 13:15-17:15)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "ft-pm":   { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[380], brackets:[1], extraPerWeek:380, commission:0.25 },
          "pt-am":   { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[400], brackets:[1], extraPerWeek:400, commission:0.25 },
          "pt-pm":   { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[370], brackets:[1], extraPerWeek:370, commission:0.25 },
          "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[460,440,420], brackets:[1,12,24], extraPerWeek:420, commission:0.25, note:"試験料$400別途（B2 First / C1 Advanced各$400）。他プログラムからの切替はCambridge Transfer Materials Fee $120。授業料は到着後支払い・非返金。" },
          "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
          "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
        },
        accom: {
          "none":         { name:"なし", low:0, peak:0 },
          "homestay-18":  { name:"Homestay Half board・昼食なし (18+) ※4週(28日)〜", low:415, peak:415, placementFee:370, halfBoard:true },
          "homestay-u18": { name:"Homestay Half board・昼食なし (U18) ※4週〜・特別食+$70/週", low:440, peak:440, placementFee:370, halfBoard:true },
          "res-chatswood": { name:"5-Bedroom Chatswood Single ensuite By Iglu（24-51週$670/52週$605）", low:690, peak:690, placementFee:370 },
          "res-twin-scape": { name:"Large Twin Shared Apartment Sydney Central 相部屋バス By Scape（24-51週$535/52週$495）", low:570, peak:570, placementFee:370 },
        },
        airports: { "空港送迎（片道）":200 }
      },
    }
  },

  // ── ILSC Canada（2026年 全料金CAD）──
  // 宿泊ハイシーズン: 5/16夜〜9/6夜（レジデンスは夏期+$40/週をpeakに反映）
  // ホームステイの表ヘッダはMay 31-Aug 31表記だが脚注はMay 16-Sep 6（要確認）
  ilsc_canada: {
    name: "ILSC Canada",
    currency: "CAD",
    campuses: {
      "montreal": {
        name: "Montréal", country: "Canada", regFee: 220, peakSupp: 0,
        peakStart: "05-16", peakEnd: "09-06",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "fti":   { name:"Full-Time Intensive FTI (30L/週)（Montréalは英語/フランス語選択可）", type:"group", prices:[470,450,440,430], brackets:[1,12,24,36], extraPerWeek:430, commission:0.25, note:"登録費$220(非返金)。GE/EAP/IELTS Open/UPP/Business English Mastery/Volunteer Experience(+サービス料$825)/Medical English等はこの週額授業料を適用。" },
          "ft-am": { name:"Full-Time Morning FT AM (24L/週)", type:"group", prices:[420,400,390,380], brackets:[1,12,24,36], extraPerWeek:380, commission:0.25 },
          "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)", type:"group", prices:[350], brackets:[1], extraPerWeek:350, commission:0.25 },
          "pt-am": { name:"Part-Time Morning PT AM (17L/週)", type:"group", prices:[315], brackets:[1], extraPerWeek:315, commission:0.25 },
          "pt-aft":{ name:"Part-Time Afternoon PT AFT (15L/週 月-水)", type:"group", prices:[200], brackets:[1], extraPerWeek:200, commission:0.25 },
          "hs-fasttrack":  { name:"ILSC High School: Fast Track to Higher Education (32週固定)", type:"group", prices:[14190], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450（通常教材費と別体系・アプリ側の適用要確認）" },
          "hs-foundation": { name:"ILSC High School: Foundation Year (40週固定)", type:"group", prices:[18500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450" },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-fb-18":  { name:"Homestay Full board 3食 (18+) ※13歳〜", low:350, peak:390, placementFee:250, halfBoard:true },
          "homestay-hb-18":  { name:"Homestay Half board 2食・昼食なし (18+)", low:325, peak:365, placementFee:250, halfBoard:true },
          "homestay-fb-u18": { name:"Homestay Full board 3食 (U18)", low:370, peak:410, placementFee:250, halfBoard:true },
          "homestay-hb-u18": { name:"Homestay Half board 2食 (U18)", low:340, peak:385, placementFee:250, halfBoard:true },
          "res-lamarq": { name:"La Marq Single room・相部屋バス（25週〜$440）", low:460, peak:500, placementFee:250 },
        },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "toronto": {
        name: "Toronto", country: "Canada", regFee: 220, peakSupp: 0,
        peakStart: "05-16", peakEnd: "09-06",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "fti":   { name:"Full-Time Intensive FTI (30L/週)", type:"group", prices:[480,460,450,440], brackets:[1,12,24,36], extraPerWeek:440, commission:0.25, note:"登録費$220(非返金)。GE/EAP/IELTS Open/UPP/Business English Mastery/Volunteer Experience(+サービス料$825)/Medical English等はこの週額授業料を適用。" },
          "ft-am": { name:"Full-Time Morning FT AM (24L/週)", type:"group", prices:[430,410,400,390], brackets:[1,12,24,36], extraPerWeek:390, commission:0.25 },
          "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)", type:"group", prices:[360], brackets:[1], extraPerWeek:360, commission:0.25 },
          "pt-am": { name:"Part-Time Morning PT AM (17L/週)", type:"group", prices:[325], brackets:[1], extraPerWeek:325, commission:0.25 },
          "pt-aft":{ name:"Part-Time Afternoon PT AFT (15L/週 月-水)", type:"group", prices:[210], brackets:[1], extraPerWeek:210, commission:0.25 },
          "hs-fasttrack":  { name:"ILSC High School: Fast Track to Higher Education (32週固定)", type:"group", prices:[14190], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450。学生ビザ申請者はPAL発行前に$750（Allocation $550＋登録費$200・非返金）が必要。" },
          "hs-foundation": { name:"ILSC High School: Foundation Year (40週固定)", type:"group", prices:[18500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450" },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-fb-18":  { name:"Homestay Full board 3食 (18+) ※13歳〜", low:350, peak:390, placementFee:250, halfBoard:true },
          "homestay-hb-18":  { name:"Homestay Half board 2食・昼食なし (18+)", low:325, peak:365, placementFee:250, halfBoard:true },
          "homestay-fb-u18": { name:"Homestay Full board 3食 (U18)", low:370, peak:410, placementFee:250, halfBoard:true },
          "homestay-hb-u18": { name:"Homestay Half board 2食 (U18)", low:340, peak:385, placementFee:250, halfBoard:true },
          "res-harrington": { name:"Harrington Housing Single・相部屋バス（25週〜$430）", low:450, peak:490, placementFee:250 },
          "res-maddox": { name:"Maddox Sherbourne Single・相部屋バス（25週〜$445）", low:465, peak:505, placementFee:250 },
          "res-replin-sh": { name:"Replin Co-Living 女性専用 Single 相部屋バス（25週〜$385）", low:405, peak:445, placementFee:250 },
          "res-replin-lower": { name:"Replin Co-Living 女性専用 Single Lower ensuite（25週〜$435）", low:455, peak:495, placementFee:250 },
          "res-replin-upper": { name:"Replin Co-Living 女性専用 Single Upper ensuite（25週〜$480）", low:500, peak:540, placementFee:250 },
          "res-elm-shared": { name:"The Elm & The Ledbury Shared Room 相部屋バス（25週〜$380）", low:400, peak:440, placementFee:250 },
          "res-elm-flex": { name:"The Elm & The Ledbury Premium Single Flex 相部屋バス（25週〜$475）", low:495, peak:535, placementFee:250 },
          "res-elm-single": { name:"The Elm & The Ledbury Single 相部屋バス（25週〜$520）", low:540, peak:580, placementFee:250 },
          "res-elm-private": { name:"The Elm & The Ledbury Single 専用バス（25週〜$595）", low:615, peak:655, placementFee:250 },
          "res-parker-shared": { name:"The Parker Shared Room 相部屋バス（25週〜$365）", low:385, peak:425, placementFee:250 },
          "res-parker-flex": { name:"The Parker Premium Single Flex 相部屋バス（25週〜$460）", low:480, peak:520, placementFee:250 },
          "res-parker-single": { name:"The Parker Single 相部屋バス（25週〜$505）", low:525, peak:565, placementFee:250 },
          "res-parker-private": { name:"The Parker Single 専用バス（25週〜$575）", low:595, peak:635, placementFee:250 },
        },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 220, peakSupp: 0,
        peakStart: "05-16", peakEnd: "09-06",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:999, fee:450}] },
        courses: {
          "fti":   { name:"Full-Time Intensive FTI (30L/週)", type:"group", prices:[480,460,450,440], brackets:[1,12,24,36], extraPerWeek:440, commission:0.25, note:"登録費$220(非返金)。GE/EAP/IELTS Open/UPP/Business English Mastery/Volunteer Experience(+サービス料$825)/Medical English等はこの週額授業料を適用。" },
          "ft-am": { name:"Full-Time Morning FT AM (24L/週)", type:"group", prices:[430,410,400,390], brackets:[1,12,24,36], extraPerWeek:390, commission:0.25 },
          "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)", type:"group", prices:[360], brackets:[1], extraPerWeek:360, commission:0.25 },
          "pt-am": { name:"Part-Time Morning PT AM (17L/週)", type:"group", prices:[325], brackets:[1], extraPerWeek:325, commission:0.25 },
          "pt-aft":{ name:"Part-Time Afternoon PT AFT (15L/週 月-水)", type:"group", prices:[210], brackets:[1], extraPerWeek:210, commission:0.25 },
          "hs-fasttrack":  { name:"ILSC High School: Fast Track to Higher Education (32週固定)", type:"group", prices:[14190], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450。学生ビザ申請者はPAL発行前に$750（Allocation $550＋登録費$200・非返金）が必要。" },
          "hs-foundation": { name:"ILSC High School: Foundation Year (40週固定)", type:"group", prices:[18500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450" },
        },
        accom: {
          "none":            { name:"なし", low:0, peak:0 },
          "homestay-fb-18":  { name:"Homestay Full board 3食 (18+) ※13歳〜", low:350, peak:390, placementFee:250, halfBoard:true },
          "homestay-hb-18":  { name:"Homestay Half board 2食・昼食なし (18+)", low:325, peak:365, placementFee:250, halfBoard:true },
          "homestay-fb-u18": { name:"Homestay Full board 3食 (U18)", low:370, peak:410, placementFee:250, halfBoard:true },
          "homestay-hb-u18": { name:"Homestay Half board 2食 (U18)", low:340, peak:385, placementFee:250, halfBoard:true },
          "res-apt-studio": { name:"APT Living Private Studio 専用バス（25週〜$550）", low:570, peak:610, placementFee:250 },
          "res-marzena-shared": { name:"Marzena Co-Living Shared room 相部屋バス（25週〜$280）", low:300, peak:340, placementFee:250 },
          "res-marzena-single": { name:"Marzena Co-Living Single room 相部屋バス（25週〜$435）", low:455, peak:495, placementFee:250 },
          "res-meadown-shared": { name:"Meadown Co-Living 女性専用 Shared room（25週〜$280）", low:300, peak:340, placementFee:250 },
          "res-meadown-single": { name:"Meadown Co-Living 女性専用 Single room（25週〜$435）", low:455, peak:495, placementFee:250 },
          "res-meadown-ensuite": { name:"Meadown Co-Living 女性専用 Single ensuite（25週〜$485）", low:505, peak:545, placementFee:250 },
          "res-grand-shared": { name:"Grand House Co-Living Shared room（25週〜$280）", low:300, peak:340, placementFee:250 },
          "res-grand-single": { name:"Grand House Co-Living Single room（25週〜$435）", low:455, peak:495, placementFee:250 },
          "res-grand-ensuite": { name:"Grand House Co-Living Single ensuite（25週〜$485）", low:505, peak:545, placementFee:250 },
          "res-gateway-shared": { name:"Gateway Shared room・相部屋バス（25週〜$415）", low:435, peak:475, placementFee:250 },
          "res-gateway-single": { name:"Gateway Single room・相部屋バス（25週〜$615）", low:635, peak:675, placementFee:250 },
        },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      }
    }
  },

  // ── ILSC Dublin（2026年 全料金EUR）──
  ilsc_dublin: {
    name: "ILSC Dublin",
    currency: "EUR",
    campuses: {
      "dublin": {
        name: "Dublin", country: "Ireland", regFee: 75, peakSupp: 0,
        peakStart: "06-15", peakEnd: "08-31",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4, fee:20},{maxWeeks:5, fee:25},{maxWeeks:6, fee:30},{maxWeeks:7, fee:35},{maxWeeks:8, fee:40},{maxWeeks:9, fee:45},{maxWeeks:10, fee:50},{maxWeeks:11, fee:55},{maxWeeks:12, fee:60},{maxWeeks:13, fee:65},{maxWeeks:14, fee:70},{maxWeeks:15, fee:75},{maxWeeks:16, fee:80},{maxWeeks:17, fee:85},{maxWeeks:18, fee:90},{maxWeeks:19, fee:95},{maxWeeks:20, fee:100},{maxWeeks:21, fee:105},{maxWeeks:22, fee:110},{maxWeeks:23, fee:115},{maxWeeks:999, fee:120}] },
        courses: {
          "ft-am": { name:"General English Full-Time Morning FT AM (22.5L・19h/週)", type:"group", prices:[360,330,300], brackets:[1,12,24], extraPerWeek:300, commission:0.25, note:"登録費€75(非返金)。GE開始は2026/1/26以降。Learner Protection €30・TIE試験€120・非EU保険€125等別途の場合あり。" },
          "st-am": { name:"General English Standard Morning ST AM (18L・15h/週 月-木)", type:"group", prices:[300,270,240], brackets:[1,12,24], extraPerWeek:240, commission:0.25 },
          "st-aft":{ name:"General English Standard Afternoon ST AFT (18L・15h/週 月-木)", type:"group", prices:[230], brackets:[1], extraPerWeek:230, commission:0.25 },
          "sw-am": { name:"Study & Work 25週 Standard Morning + 8週休暇（パッケージ）", type:"group", prices:[6000], brackets:[1], fixedWeeks:33, commission:0.25, note:"授業料+TIE試験料込。非EU/EEA・25週以上対象。学期中週20h・休暇中週40h就労可。保険€125別途。" },
          "sw-aft":{ name:"Study & Work 25週 Standard Afternoon + 8週休暇（パッケージ）", type:"group", prices:[5750], brackets:[1], fixedWeeks:33, commission:0.25, note:"授業料+TIE試験料込。保険€125別途。" },
        },
        accom: {
          "none":          { name:"なし", low:0, peak:0 },
          "homestay-std":  { name:"Homestay Standard (18+) Single・相部屋バス Half board", low:300, peak:355, placementFee:75, halfBoard:true },
          "homestay-twin": { name:"Homestay Twin Room Half board（2人部屋）", low:250, peak:285, placementFee:75, halfBoard:true },
          "homestay-exec": { name:"Homestay Executive Single ensuite Half board", low:395, peak:430, placementFee:75, halfBoard:true },
          "res-point":     { name:"Point Campus Private Bedroom ensuite（夏期+€35/週）", low:350, peak:385, placementFee:75 },
        },
        airports: { "空港送迎（片道）":100, "Express Courier Service":70 }
      }
    }
  },

  // ── ILSC New Delhi（2026年 全料金USD）──
  ilsc_delhi: {
    name: "ILSC New Delhi",
    currency: "USD",
    campuses: {
      "new-delhi": {
        name: "New Delhi", country: "India", regFee: 75, peakSupp: 0,
        materialsFee: { type:"fixed", fee:35 },
        courses: {
          "fti":   { name:"Full-Time Intensive FTI (30L/週)", type:"group", prices:[235], brackets:[1], extraPerWeek:235, commission:0.25, note:"登録・アセスメント費$75(非返金)。Speed Post $65別途の場合あり。" },
          "ft":    { name:"Full-Time FT (24L/週)", type:"group", prices:[205], brackets:[1], extraPerWeek:205, commission:0.25 },
          "pt-am": { name:"Part-Time AM PT AM (17L/週) 英/仏/ヒンディー", type:"group", prices:[170], brackets:[1], extraPerWeek:170, commission:0.25 },
          "pt-pm": { name:"Part-Time PM PT PM (13L/週)", type:"group", prices:[145], brackets:[1], extraPerWeek:145, commission:0.25, note:"IELTS/Cambridge Open ClassはPT PM授業料+教材費$35" },
          "pt-hindi": { name:"Part-Time Hindi AM/PM+ (13L/週)", type:"group", prices:[170], brackets:[1], extraPerWeek:170, commission:0.25 },
          "yoga-2wk": { name:"Yoga Package 2週（週4日・5h）", type:"group", prices:[250], brackets:[1], fixedWeeks:2, commission:0.25 },
          "yoga-4wk": { name:"Yoga Package 4週（週4日・5h）", type:"group", prices:[400], brackets:[1], fixedWeeks:4, commission:0.25 },
          "tutor-em-2wk": { name:"Early Morning Tutoring Package 2週（週4日・5h）", type:"group", prices:[200], brackets:[1], fixedWeeks:2, commission:0.25 },
          "tutor-em-4wk": { name:"Early Morning Tutoring Package 4週（週4日・5h）", type:"group", prices:[355], brackets:[1], fixedWeeks:4, commission:0.25 },
          "tutor-private": { name:"Tutoring Private（英/仏/西/ヒンディー・最低8h/週）", type:"1to1", pricePerHour:35, commission:0.25 },
          "tutor-mini":    { name:"Tutoring Mini-group 2-3名（1人あたり）", type:"1to1", pricePerHour:25, commission:0.25 },
        },
        accom: {
          "none":        { name:"なし", low:0, peak:0 },
          "homestay-hb": { name:"Homestay Half board (2食)", low:350, peak:350, placementFee:100, halfBoard:true },
          "apt-single":  { name:"Student Apartment Single（デポジットUSD50/INR3000返金可）", low:280, peak:280, placementFee:100 },
          "apt-shared":  { name:"Student Apartment Shared（男女別室）", low:205, peak:205, placementFee:100 },
          "bnb":         { name:"Bed & Breakfast", low:300, peak:300, placementFee:100 },
        },
        airports: { "空港送迎（片道）":40, "空港送迎（往復）":75 }
      }
    }
  },

  // ── ILSC Online: Hello(英語)/Allo(仏語)。CAD建て（AUD価格はnote参照・通貨は生徒の通学プログラムに合わせ選択可）──
  ilsc_online: {
    name: "ILSC Online (Hello / Allo)",
    currency: "CAD",
    campuses: {
      "hello-english": {
        name: "ILSC Hello オンライン英語", country: "Online", regFee: 130, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:15},{maxWeeks:2, fee:30},{maxWeeks:3, fee:45},{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:30, fee:450},{maxWeeks:31, fee:465},{maxWeeks:32, fee:480},{maxWeeks:33, fee:495},{maxWeeks:34, fee:510},{maxWeeks:35, fee:525},{maxWeeks:36, fee:540},{maxWeeks:37, fee:555},{maxWeeks:38, fee:570},{maxWeeks:39, fee:585},{maxWeeks:40, fee:600},{maxWeeks:41, fee:615},{maxWeeks:42, fee:630},{maxWeeks:43, fee:645},{maxWeeks:44, fee:660},{maxWeeks:45, fee:675},{maxWeeks:46, fee:690},{maxWeeks:47, fee:705},{maxWeeks:48, fee:720},{maxWeeks:49, fee:735},{maxWeeks:50, fee:750},{maxWeeks:51, fee:765},{maxWeeks:52, fee:780},{maxWeeks:999, fee:780}] },
        courses: {
          "io":  { name:"Intensive Online IO (24L・20h/週)", type:"group", prices:[145], brackets:[1], extraPerWeek:145, commission:0.25, note:"AUD建ての場合$155/週。登録費$130(非返金)・教材費$15/週。UPP/Greystone Pathway/GE Foundation/EAP対応。" },
          "sio": { name:"Semi-Intensive Online SIO (18L・15h/週)", type:"group", prices:[115], brackets:[1], extraPerWeek:115, commission:0.25, note:"AUD建ての場合$125/週" },
          "eo":  { name:"Elective Online EO (6L・5h/週)", type:"group", prices:[90], brackets:[1], extraPerWeek:90, commission:0.25, note:"AUD建ての場合$95/週" },
          "hs-fasttrack":  { name:"ILSC High School Online: Fast Track (32週固定)", type:"group", prices:[13390], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450" },
          "hs-foundation": { name:"ILSC High School Online: Foundation Year (40週固定)", type:"group", prices:[17000], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"教材費$450" },
          "hs-credit-tvo": { name:"ILSC HS Online: TVO ILC Credit 1単位 (8週固定)", type:"group", prices:[1750], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:80 }, note:"教材費$80/単位。IO授業料併用型($1,250/単位+IO)もあり。" },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      },
      "allo-french": {
        name: "ILSC Allo オンライン仏語", country: "Online", regFee: 130, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:15},{maxWeeks:2, fee:30},{maxWeeks:3, fee:45},{maxWeeks:4, fee:60},{maxWeeks:5, fee:75},{maxWeeks:6, fee:90},{maxWeeks:7, fee:105},{maxWeeks:8, fee:120},{maxWeeks:9, fee:135},{maxWeeks:10, fee:150},{maxWeeks:11, fee:165},{maxWeeks:12, fee:180},{maxWeeks:13, fee:195},{maxWeeks:14, fee:210},{maxWeeks:15, fee:225},{maxWeeks:16, fee:240},{maxWeeks:17, fee:255},{maxWeeks:18, fee:270},{maxWeeks:19, fee:285},{maxWeeks:20, fee:300},{maxWeeks:21, fee:315},{maxWeeks:22, fee:330},{maxWeeks:23, fee:345},{maxWeeks:24, fee:360},{maxWeeks:25, fee:375},{maxWeeks:26, fee:390},{maxWeeks:27, fee:405},{maxWeeks:28, fee:420},{maxWeeks:29, fee:435},{maxWeeks:30, fee:450},{maxWeeks:31, fee:465},{maxWeeks:32, fee:480},{maxWeeks:33, fee:495},{maxWeeks:34, fee:510},{maxWeeks:35, fee:525},{maxWeeks:36, fee:540},{maxWeeks:37, fee:555},{maxWeeks:38, fee:570},{maxWeeks:39, fee:585},{maxWeeks:40, fee:600},{maxWeeks:41, fee:615},{maxWeeks:42, fee:630},{maxWeeks:43, fee:645},{maxWeeks:44, fee:660},{maxWeeks:45, fee:675},{maxWeeks:46, fee:690},{maxWeeks:47, fee:705},{maxWeeks:48, fee:720},{maxWeeks:49, fee:735},{maxWeeks:50, fee:750},{maxWeeks:51, fee:765},{maxWeeks:52, fee:780},{maxWeeks:999, fee:780}] },
        courses: {
          "io":  { name:"Intensive Online IO (24L・20h/週) General French/TEF", type:"group", prices:[145], brackets:[1], extraPerWeek:145, commission:0.25, note:"AUD建ての場合$155/週" },
          "sio": { name:"Semi-Intensive Online SIO (18L・15h/週) General French", type:"group", prices:[115], brackets:[1], extraPerWeek:115, commission:0.25, note:"AUD建ての場合$125/週" },
          "eo":  { name:"Elective Online EO (6L・5h/週) TEF Preparation", type:"group", prices:[90], brackets:[1], extraPerWeek:90, commission:0.25, note:"AUD建ての場合$95/週" },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      }
    }
  },

  // ── Greystone College Australia（2026年 AUD・5キャンパス共通料金）──
  greystone_australia: {
    name: "Greystone College Australia",
    currency: "AUD",
    campuses: {
      "all-campuses": {
        name: "Adelaide/Brisbane/Melbourne/Perth/Sydney（共通料金）", country: "Australia", regFee: 250, peakSupp: 0,
        materialsFee: { type:"fixed", fee:280 },
        courses: {
          "cert2-workplace": { name:"BSB20120 Certificate II in Workplace Skills（52-54週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:52, commission:0.25, note:"登録費$250+リソース費$280。12週タームごと4週休暇含む。" },
          "cert3-business": { name:"BSB30120 Certificate III in Business（60-64週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "cert4-business": { name:"BSB40120 Certificate IV in Business（60-64週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-business": { name:"BSB50120 Diploma of Business（60-64週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-business-od": { name:"BSB50120 Diploma of Business (Organisational Development)（60-64週）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-business-dt": { name:"BSB50120 Diploma of Business (Digital Transformation)（60-64週）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-digital-marketing": { name:"10931NAT Diploma of Digital Marketing（60-64週・平日）NEW", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "cert4-marketing": { name:"BSB40820 Certificate IV in Marketing and Communication（60-64週・平日）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-marketing": { name:"BSB50620 Diploma of Marketing and Communication（60-64週・平日）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25, note:"前提ユニットあり" },
          "advdip-marketing": { name:"BSB60520 Advanced Diploma of Marketing and Communication（60-64週・平日）", type:"group", prices:[18000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-ai": { name:"11287NAT Diploma of Artificial Intelligence（60-64週・平日）NEW", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "cert4-leadership": { name:"BSB40120 Certificate IV in Business (Leadership)（60-64週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-leadership": { name:"BSB50420 Diploma of Leadership and Management（60-66週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "advdip-leadership": { name:"BSB60420 Advanced Diploma of Leadership and Management（52-54週）", type:"group", prices:[18000], brackets:[1], fixedWeeks:52, commission:0.25, note:"前提ユニットあり" },
          "cert4-sustainability": { name:"BSB40120 Certificate IV in Business (Sustainability)（60-64週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "dip-project-mgmt": { name:"BSB50820 Diploma of Project Management（60-66週・平日/週末）", type:"group", prices:[12000], brackets:[1], fixedWeeks:60, commission:0.25 },
          "cert3-entrepreneurship": { name:"BSB30220 Certificate III in Entrepreneurship & New Business（52-54週）", type:"group", prices:[12000], brackets:[1], fixedWeeks:52, commission:0.25 },
          "spec-workplace": { name:"Specialization in Workplace Fundamentals（28-34週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-business-basics": { name:"Specialization in Business Basics（28-34週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-business-essentials": { name:"Specialization in Business Essentials（28-34週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-managers": { name:"Specialization for Managers and Supervisors（28-34週・平日）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-cert4-mkt-skillset": { name:"BSB40820 Cert IV Marketing Skill Set: Pre-requisite units（28-34週・平日）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-leadership-essentials": { name:"Specialization in Leadership Essentials（28-32週）NEW", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-leadership-mastery": { name:"Specialization in Leadership Mastery（28-32週）NEW", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-hr-pm": { name:"Specialization in Human Resources for Project Managers（28-34週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
          "spec-pm-mastery": { name:"Specialization in Project Management Mastery（28-34週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25, note:"開始日限定: 2026/4/20, 11/30・2027/7/19" },
          "spec-startup": { name:"Specialization in Start-Up Basic（28-32週）NEW", type:"group", prices:[5800], brackets:[1], fixedWeeks:28, commission:0.25 },
        },
        accom: { "none": { name:"なし（宿泊はILSC Australia各キャンパスの宿泊/USH等を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":200 }
      }
    }
  },

  // ── Greystone College Canada（2026年 CAD）──
  greystone_canada: {
    name: "Greystone College Canada",
    currency: "CAD",
    campuses: {
      "montreal": {
        name: "Montréal", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "aec-ibm-en": { name:"AEC International Business Management with Practicum 英語（80週=60週+実習20週・夜間）", type:"group", prices:[14325], brackets:[1], fixedWeeks:80, commission:0.25, materialsFee:{ type:"fixed", fee:750 }, note:"登録費$220(非返金)。3回目LOA申請は+$75。" },
          "aec-ibm-fr": { name:"AEC Gestion du commerce international avec stage 仏語（80週・夜間）", type:"group", prices:[14325], brackets:[1], fixedWeeks:80, commission:0.25, materialsFee:{ type:"fixed", fee:750 } },
          "aec-digital-mkt": { name:"AEC Digital Marketing Specialist with Practicum 英語（92週=72週+実習20週・夜間）", type:"group", prices:[13350], brackets:[1], fixedWeeks:92, commission:0.25, materialsFee:{ type:"fixed", fee:1450 } },
          "dvs-it-support": { name:"DVS 5385 Information Technology Support 仏語（108週=84週+実習24週・夜間）", type:"group", prices:[22000], brackets:[1], fixedWeeks:108, commission:0.25, materialsFee:{ type:"fixed", fee:1950 } },
        },
        accom: { "none": { name:"なし（宿泊はILSC Canada Montréalの宿泊を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "toronto": {
        name: "Toronto", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "cert-bm-clerk": { name:"Certificate in Business Management Clerk（8-9週・午前）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 }, note:"登録費$220(非返金)" },
          "cert-global-bm": { name:"Certificate in Global Business Management（8-9週・午前）NEW", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "cert-ibt-clerk": { name:"Certificate in International Business and Trade Clerk（8-9週・午前）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:185 } },
          "cert-mgr-mkt": { name:"Certificate in Managerial Marketing and Behaviour（8-9週・午前）NEW", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "cert-org-comm": { name:"Certificate in Organizational Communication Skills（8-9週・午前）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "dip-ibm": { name:"Diploma in International Business Management（24-25週・午前）", type:"group", prices:[10500], brackets:[1], fixedWeeks:24, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "dip-ibm-coop": { name:"Diploma in International Business Management Co-op（48-49週=24-25週+Co-op24週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "mc-intl-business": { name:"Micro-credential: International Business（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:85 } },
          "mc-marketing": { name:"Micro-credential: Marketing（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "mc-org-behaviour": { name:"Micro-credential: Organizational Behaviour（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "mc-managerial-comm": { name:"Micro-credential: Managerial Communications（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:80 } },
          "mc-intro-mgmt": { name:"Micro-credential: Introduction to Management（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "dip-customer-service": { name:"Diploma in Customer Service（24-25週・午前）", type:"group", prices:[10500], brackets:[1], fixedWeeks:24, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "dip-cs-coop": { name:"Diploma in Customer Service Co-op（48-49週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "cert-hospitality-coop": { name:"Certificate in Hospitality Skills Co-op（32-33週=16-17週+Co-op16週）", type:"group", prices:[6285], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:375 } },
          "mc-customer-interaction": { name:"Micro-credential: Customer Interaction（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-hosp-tourism": { name:"Micro-credential: Hospitality, Tourism & Travel Industry Info（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-restaurant": { name:"Micro-credential: Restaurant Service（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:75 } },
          "mc-working-others": { name:"Micro-credential: Working Effectively with Others（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-workplace-comm": { name:"Micro-credential: Workplace Communication（4週・午前）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "healthcare-comm": { name:"Communication in Healthcare（3週・午前）※登録費/教材費込パッケージ", type:"group", prices:[2490], brackets:[1], fixedWeeks:3, commission:0.25, materialsFee:{ type:"fixed", fee:0 }, note:"パッケージ価格$2,490に登録費・授業料・教材費込（アプリ側で登録費が二重加算されないよう注意）" },
          "healthcare-observership": { name:"Communication in Healthcare with Observership（4週・午前）※込み価格", type:"group", prices:[3965], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:0 }, note:"パッケージ価格$3,965に登録費・授業料・教材費込" },
        },
        accom: { "none": { name:"なし（宿泊はILSC Canada Torontoの宿泊を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "cert-org-comm-m": { name:"Certificate in Organizational Communication Skills 午前（8-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 }, note:"登録費$220。学生ビザ申請者はPAL発行前に$750（Allocation $550＋登録費$200）必要。" },
          "cert-org-comm-e": { name:"Certificate in Organizational Communication Skills 夜間（15-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:15, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "cert-ibt-m": { name:"Certificate in International Business and Trade 午前（8-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:185 } },
          "cert-ibt-e": { name:"Certificate in International Business and Trade 夜間（15-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:15, commission:0.25, materialsFee:{ type:"fixed", fee:185 } },
          "cert-bus-comm-m": { name:"Certificate in Business Communication 午前（8-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "cert-bus-comm-e": { name:"Certificate in Business Communication 夜間（15-16週）", type:"group", prices:[3320], brackets:[1], fixedWeeks:15, commission:0.25, materialsFee:{ type:"fixed", fee:180 } },
          "cert-bus-comms-m": { name:"Certificate in Business Communications (旧Diploma) 午前（26-32週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:26, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "cert-bus-comms-e": { name:"Certificate in Business Communications (旧Diploma) 夜間（46-48週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:46, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "dip-ibm-m": { name:"Diploma in International Business Management 午前（26-32週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:26, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "dip-ibm-e": { name:"Diploma in International Business Management 夜間（46-48週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:46, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "coop-bus-comm-m": { name:"Certificate in Business Communications Co-op 午前（48-56週=24-32+有給Co-op24週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "coop-bus-comm-e": { name:"Certificate in Business Communications Co-op 夜間（86-88週=46-48+有給Co-op40週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "coop-ibm-m": { name:"Certificate in International Business Management Co-op 午前（48-56週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "coop-ibm-e": { name:"Certificate in International Business Management Co-op 夜間（86-88週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:810 } },
          "coop-dip-pm": { name:"Diploma in Project Management Co-op 夜間（114-116週=64-66+有給Co-op50週）", type:"group", prices:[17000], brackets:[1], fixedWeeks:114, commission:0.25, materialsFee:{ type:"fixed", fee:1350 } },
          "mc-intl-business": { name:"Micro-credential: International Business（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:85 }, note:"夜間スケジュールは6週" },
          "mc-marketing": { name:"Micro-credential: Marketing（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "mc-org-behaviour": { name:"Micro-credential: Organizational Behaviour（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "mc-managerial-comm": { name:"Micro-credential: Managerial Communications（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:80 } },
          "mc-intro-mgmt": { name:"Micro-credential: Introduction to Management（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:100 } },
          "mc-team-mgmt": { name:"Micro-credential: Business Excellence in Team Management（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "mc-comm-workplace": { name:"Micro-credential: Communication for the Workplace（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "mc-crm": { name:"Micro-credential: Customer Relationship Management（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:0 } },
          "mc-personal-dev": { name:"Micro-credential: Personal Development Strategies（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "mc-professionalism": { name:"Micro-credential: Professionalism in a Diverse Workplace（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "mc-pm-essentials": { name:"Micro-credential: Project Management Essentials（夜間6週）", type:"group", prices:[2500], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:155 } },
          "cert-data-analytics": { name:"Certificate in Data Analytics 午前（20-28週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:20, commission:0.25, materialsFee:{ type:"fixed", fee:1350 } },
          "mc-intro-data": { name:"Tech Micro-credential: Introduction to Data Analytics（午前4週）", type:"group", prices:[2500], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "mc-frontend-basics": { name:"Tech Micro-credential: Front End Basics HTML/CSS（夜間6週）", type:"group", prices:[2500], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:255 } },
          "coop-data-analytics": { name:"Diploma in Data Analytics Co-op 午前（40-48週=20-28+有給Co-op20週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:1350 } },
          "coop-frontend": { name:"Diploma in Front End Development Co-op 夜間（68-70週=38-40+有給Co-op30週）", type:"group", prices:[12600], brackets:[1], fixedWeeks:68, commission:0.25, materialsFee:{ type:"fixed", fee:1350 } },
          "coop-fullstack": { name:"Diploma in Full Stack Development Co-op 夜間（110-112週=62-64+有給Co-op48週）", type:"group", prices:[20160], brackets:[1], fixedWeeks:110, commission:0.25, materialsFee:{ type:"fixed", fee:1850 } },
          "workplace-skills": { name:"Workplace Skills and Tools（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:345 } },
          "cert-dm-social-m": { name:"Certificate in Digital Marketing: Social Media Professional 午前（26-32週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:26, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "cert-dm-social-e": { name:"Certificate in Digital Marketing: Social Media Professional 夜間（46-48週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:46, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "cert-dm-website-e": { name:"Certificate in Digital Marketing: Website Management and Design 夜間（46-48週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:46, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "dip-dm-professional": { name:"Diploma in Digital Marketing Professional 夜間（70-72週）", type:"group", prices:[13350], brackets:[1], fixedWeeks:70, commission:0.25, materialsFee:{ type:"fixed", fee:1450 } },
          "mc-advertising": { name:"DM Micro-credential: Advertising（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:185 } },
          "mc-branding": { name:"DM Micro-credential: Fundamentals - Branding（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:140 } },
          "mc-domain-email": { name:"DM Micro-credential: Fundamentals - Domain, Online, Email Marketing（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:140 } },
          "mc-seo": { name:"DM Micro-credential: Search Engine Optimization（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:155 } },
          "mc-social-strategies": { name:"DM Micro-credential: Social Media Marketing Strategies（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:140 } },
          "mc-webdesign-analytics": { name:"DM Micro-credential: Strategic Web Design - Analytics and Beyond（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:155 } },
          "mc-webdesign-creative": { name:"DM Micro-credential: Strategic Web Design - The Creative Effort（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:155 } },
          "mc-writing-web": { name:"DM Micro-credential: Writing for the Web（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:140 } },
          "coop-dm-social-m": { name:"Cert in Digital Marketing: Social Media Professional Co-op 午前（48-56週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "coop-dm-social-e": { name:"Cert in Digital Marketing: Social Media Professional Co-op 夜間（86-88週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "coop-dm-website-e": { name:"Cert in Digital Marketing: Website Mgmt and Design Co-op 夜間（86-88週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:950 } },
          "coop-dm-professional": { name:"Diploma in Digital Marketing Professional Co-op 夜間（128-130週）", type:"group", prices:[13350], brackets:[1], fixedWeeks:128, commission:0.25, materialsFee:{ type:"fixed", fee:1450 } },
          "cert-customer-service-m": { name:"Certificate in Customer Service 午前（26-32週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:26, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "cert-customer-service-e": { name:"Certificate in Customer Service 夜間（46-48週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:46, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "mc-customer-interaction": { name:"Hospitality MC: Customer Interaction（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-hosp-tourism": { name:"Hospitality MC: Hospitality, Tourism & Travel Industry Info（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-restaurant": { name:"Hospitality MC: Restaurant Service（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:75 } },
          "mc-working-others": { name:"Hospitality MC: Working Effectively with Others（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-workplace-comm": { name:"Hospitality MC: Workplace Communication（午前4週/夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{ type:"fixed", fee:45 } },
          "mc-food-beverage": { name:"Hospitality MC: Food and Beverage Service（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:65 } },
          "mc-front-office": { name:"Hospitality MC: Front Office Operations（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:70 } },
          "mc-housekeeping": { name:"Hospitality MC: Housekeeping Operations（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:60 } },
          "mc-supervision": { name:"Hospitality MC: Supervision in the Hospitality Industry（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:70 } },
          "mc-lodging": { name:"Hospitality MC: The Lodging and Food Service Industry（夜間6週）", type:"group", prices:[1575], brackets:[1], fixedWeeks:6, commission:0.25, materialsFee:{ type:"fixed", fee:60 } },
          "coop-customer-service-m": { name:"Certificate in Customer Service Co-op 午前（48-56週）", type:"group", prices:[10500], brackets:[1], fixedWeeks:48, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "coop-customer-service-e": { name:"Certificate in Customer Service Co-op 夜間（86-88週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:600 } },
          "coop-hospitality-ops": { name:"Diploma in Hospitality Operations Co-op 夜間（86-88週）", type:"group", prices:[13500], brackets:[1], fixedWeeks:86, commission:0.25, materialsFee:{ type:"fixed", fee:720 } },
        },
        accom: { "none": { name:"なし（宿泊はILSC Canada Vancouverの宿泊を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      }
    }
  },

  // ── ILSC ジュニアキャンプ Canada（2026/2027・CAD・パッケージ価格＝週数別固定額）──
  // 登録時に非返金デポジットC$350必要（パッケージ価格に登録費・教材費等は含まれる）
  ilsc_junior_canada: {
    name: "ILSC Junior Camp Canada",
    currency: "CAD",
    campuses: {
      "junior-canada": {
        name: "Montréal / Toronto / Vancouver", country: "Canada", regFee: 0, peakSupp: 0,
        courses: {
          "summer-homestay": { name:"Summer 2026 MTL/TOR/VAN ホームステイ付 (13-17歳・1-6週)", type:"grandline-fixed", priceTable:[0,1995,3190,4385,5580,6775,7970], commission:0.25, note:"開始日6/28〜8/2（週数により異なる）。UM Fee $75/片道・特別食$50/週別途。" },
          "summer-dayonly": { name:"Summer 2026 MTL/TOR/VAN 宿泊なしDay Only (13-17歳・1-6週)", type:"grandline-fixed", priceTable:[0,980,1660,2340,3020,3700,4380], commission:0.25 },
          "leadership-mtl-homestay": { name:"Leadership Camp Montréal ホームステイ付 (13-17歳・英語I2+・1-3週)", type:"grandline-fixed", priceTable:[0,1995,3190,4385], commission:0.25, note:"開始日7/5, 7/12, 7/19" },
          "leadership-mtl-dayonly": { name:"Leadership Camp Montréal Day Only (13-17歳・1-3週)", type:"grandline-fixed", priceTable:[0,980,1160,2340], commission:0.25, note:"※2週$1,160は原本PDF記載値（Summer版は$1,660のため要確認）" },
          "ubc-residence": { name:"Summer 2026 Vancouver UBC 大学寮 (9-17歳・1-6週)", type:"grandline-fixed", priceTable:[0,3115,5580,7745,9910,12075,14240], commission:0.25, note:"到着時に返金可デポジットCAD$100(現金)必要" },
          "ubc-dayonly": { name:"Summer 2026 Vancouver UBC Day Only (9-17歳・1-6週)", type:"grandline-fixed", priceTable:[0,1570,2705,3840,4975,6110,7245], commission:0.25 },
          "mcgill-residence": { name:"Summer 2026 Montréal McGill 大学寮 (13-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,3115,5280,7445,9610], commission:0.25, note:"Day Onlyなし。デポジット$100(現金)必要" },
          "leadership-mcgill-residence": { name:"Leadership Camp McGill 大学寮 (13-17歳・英語I2+・1-3週)", type:"grandline-fixed", priceTable:[0,3115,5280,7445], commission:0.25 },
          "ciss-toronto-general": { name:"Toronto CISS運営 General English 大学寮 (12-16歳・2-6週)", type:"grandline-fixed", priceTable:[0,0,5100,7075,9050,11313,13575], commission:0.25, note:"追加費用: Extra Night $250/Extra Transfer $125/Late Arrival $125/Custodianship $150" },
          "ciss-toronto-leadership": { name:"Toronto CISS運営 Global Leadership 大学寮 (12-16歳・3週固定)", type:"grandline-fixed", priceTable:[0,0,0,7325], commission:0.25, note:"開始日6/28, 7/19。ESL授業なし" },
          "winter2026-homestay": { name:"Winter Camp 2026 Vancouver ホームステイ付 (9-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,1945,3090,4235,5380], commission:0.25, note:"開始日1/4〜1/25。9-12歳は保護者等の現地滞在必須" },
          "winter2026-dayonly": { name:"Winter Camp 2026 Vancouver Day Only (9-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,1000,1700,2400,3100], commission:0.25 },
          "winter2026-family-1p1c-hs": { name:"Winter 2026 Family: 親1+子1 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,3675,6050,8345,10680], commission:0.25 },
          "winter2026-family-addparent-hs": { name:"Winter 2026 Family: 追加親1名 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,1730,2960,4110,5300], commission:0.25 },
          "winter2026-family-addchild-hs": { name:"Winter 2026 Family: 追加子1名 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,1945,3090,4235,5380], commission:0.25 },
          "winter2026-family-1p1c-day": { name:"Winter 2026 Family: 親1+子1 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,2055,3560,4985,6450], commission:0.25 },
          "winter2026-family-addparent-day": { name:"Winter 2026 Family: 追加親1名 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,1055,1860,2585,3350], commission:0.25 },
          "winter2026-family-addchild-day": { name:"Winter 2026 Family: 追加子1名 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,1000,1700,2400,3100], commission:0.25 },
          "winter2027-homestay": { name:"Winter Camp 2027 Vancouver ホームステイ付 (9-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,1995,3190,4385,5580], commission:0.25, note:"開始日2027/1/3〜1/24" },
          "winter2027-dayonly": { name:"Winter Camp 2027 Vancouver Day Only (9-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,1035,1770,2505,3240], commission:0.25 },
          "winter2027-family-1p1c-hs": { name:"Winter 2027 Family: 親1+子1 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,3750,6160,8570,10980], commission:0.25 },
          "winter2027-family-addparent-hs": { name:"Winter 2027 Family: 追加親1名 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,1755,2970,4185,5400], commission:0.25 },
          "winter2027-family-addchild-hs": { name:"Winter 2027 Family: 追加子1名 ホームステイ (1-4週)", type:"grandline-fixed", priceTable:[0,1995,3190,4385,5580], commission:0.25 },
          "winter2027-family-1p1c-day": { name:"Winter 2027 Family: 親1+子1 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,2100,3610,5120,6630], commission:0.25 },
          "winter2027-family-addparent-day": { name:"Winter 2027 Family: 追加親1名 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,1065,1840,2615,3390], commission:0.25 },
          "winter2027-family-addchild-day": { name:"Winter 2027 Family: 追加子1名 Day Only (1-4週)", type:"grandline-fixed", priceTable:[0,1035,1770,2505,3240], commission:0.25 },
          "summer-family-1p1c-hs": { name:"Summer Family Camp 2026 Vancouver: 親1+子1 ホームステイ (子8歳+・1-6週)", type:"grandline-fixed", priceTable:[0,2440,4130,5820,7510,9200,10890], commission:0.25, note:"デポジットは親・子それぞれC$350" },
          "summer-family-addparent-hs": { name:"Summer Family 2026: 追加親1名 ホームステイ (1-6週)", type:"grandline-fixed", priceTable:[0,995,1765,2535,3305,4075,4845], commission:0.25 },
          "summer-family-addchild-hs": { name:"Summer Family 2026: 追加子1名 ホームステイ (1-6週)", type:"grandline-fixed", priceTable:[0,1075,1925,2775,3625,4475,5325], commission:0.25 },
          "summer-family-1p1c-day": { name:"Summer Family 2026: 親1+子1 Day Only (1-6週)", type:"grandline-fixed", priceTable:[0,1305,2160,3015,3870,4725,5580], commission:0.25 },
          "summer-family-addparent-day": { name:"Summer Family 2026: 追加親1名 Day Only (1-6週)", type:"grandline-fixed", priceTable:[0,620,1015,1410,1805,2200,2595], commission:0.25 },
          "summer-family-addchild-day": { name:"Summer Family 2026: 追加子1名 Day Only (1-6週)", type:"grandline-fixed", priceTable:[0,686,1147,1608,2069,2530,2991], commission:0.25 },
        },
        accom: { "none": { name:"パッケージに含む", low:0, peak:0 } },
        airports: { "Unaccompanied Minor Fee（片道）":75 }
      }
    }
  },

  // ── ILSC ジュニアキャンプ Australia（2026・AUD）──
  ilsc_junior_australia: {
    name: "ILSC Junior Camp Australia (Brisbane)",
    currency: "AUD",
    campuses: {
      "brisbane": {
        name: "Brisbane", country: "Australia", regFee: 0, peakSupp: 0,
        courses: {
          "junior-homestay": { name:"Junior Camp 2026 Brisbane ホームステイ付 (12-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,2550,3900,5250,6600], commission:0.25, note:"開始日6/29〜8/17。非返金デポジットAU$350。特別食AU$70/週。" },
          "junior-dayonly": { name:"Junior Camp 2026 Brisbane Day Only (12-17歳・1-4週)", type:"grandline-fixed", priceTable:[0,1350,2200,3050,3900], commission:0.25 },
        },
        accom: { "none": { name:"パッケージに含む", low:0, peak:0 } },
        airports: { "Unaccompanied Minor Fee（片道）":170 }
      }
    }
  },

  // ══ EC USA 2026（USD）══ ハイシーズン割増は12週未満のコースのみ対象（notes参照）
  ec_usa: {
    name: "EC English (USA)",
    currency: "USD",
    campuses: {
      "boston": {
        name: "Boston", country: "USA", regFee: 170, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"Vacation English GE20 (20L・15h/週)", type:"group", prices:[505, 485], brackets:[1, 12], extraPerWeek:485, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$170。" },
          "ge24": { name:"General English 24 (24L・18h/週)", type:"group", prices:[570, 510, 480], brackets:[1, 12, 24], extraPerWeek:480, commission:0.25 },
          "ge26": { name:"General English 26 (26L・19.5h/週)", type:"group", prices:[585, 535, 505], brackets:[1, 12, 24], extraPerWeek:505, commission:0.25 },
          "ge30": { name:"General English 30 (30L・22.5h/週)", type:"group", prices:[650, 595, 525], brackets:[1, 12, 24], extraPerWeek:525, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[570, 510], brackets:[1, 12], extraPerWeek:510, commission:0.25 },
          "eitc": { name:"English in the City (GE20+4・最大8週・ハイシーズンのみ)", type:"group", prices:[570], brackets:[1], extraPerWeek:570, commission:0.25 },
          "exam30": { name:"English & Exam Preparation IELTS (GE20+10・30L)", type:"group", prices:[650, 595], brackets:[1, 12], extraPerWeek:595, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (オンライン+週次レビュー・最低4週)", type:"group", prices:[40], brackets:[1], extraPerWeek:40, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-bb": { name:"Homestay Twin B&B（2名同時申込のみ）U18+$25/週", low:325, peak:365, placementFee:95 },
          "hs-single-bb": { name:"Homestay Single B&B", low:370, peak:410, placementFee:95 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:370, peak:410, placementFee:95 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:440, peak:480, placementFee:95 },
          "res-overlook": { name:"The Overlook Shared Apartments Single 相部屋バス 自炊", low:785, peak:825, placementFee:95 },
        },
        airports: { "Boston Logan空港送迎（片道）":180 }
      },
      "newyork": {
        name: "New York", country: "USA", regFee: 170, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"Vacation English GE20 (20L)", type:"group", prices:[500, 480], brackets:[1, 12], extraPerWeek:480, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$170+Landmark Fee $10。" },
          "ge24": { name:"General English 24", type:"group", prices:[565, 505, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[580, 530, 495], brackets:[1, 12, 24], extraPerWeek:495, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[645, 590, 515], brackets:[1, 12, 24], extraPerWeek:515, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[565, 505], brackets:[1, 12], extraPerWeek:505, commission:0.25 },
          "eitc": { name:"English in the City (GE20+4・最大4週・ハイシーズンのみ)", type:"group", prices:[565], brackets:[1], extraPerWeek:565, commission:0.25 },
          "toefl20": { name:"Exam Preparation TOEFL 20 (6/1-9/4のみ・最低2週)", type:"group", prices:[500, 480], brackets:[1, 12], extraPerWeek:480, commission:0.25 },
          "toefl30": { name:"Exam Preparation TOEFL 30 (TOEFL20+10・6/1-9/4のみ)", type:"group", prices:[645, 590], brackets:[1, 12], extraPerWeek:590, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25, note:"Dance: $175/5レッスンもあり" },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[40], brackets:[1], extraPerWeek:40, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-bb": { name:"Homestay Twin B&B（2名同時申込のみ）U18+$25/週", low:385, peak:425, placementFee:95 },
          "hs-single-bb": { name:"Homestay Single B&B", low:460, peak:500, placementFee:95 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:500, peak:535, placementFee:95 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:535, peak:575, placementFee:95 },
          "hs-manhattan-bb": { name:"Homestay Manhattan Single B&B", low:655, peak:695, placementFee:95 },
          "hs-manhattan-hb": { name:"Homestay Manhattan Single Half Board（最低2週）", low:785, peak:895, placementFee:95 },
          "res-midtown-twin": { name:"Midtown Student Residence Twin 相部屋バス 自炊", low:500, peak:575, placementFee:95 },
          "res-midtown-single": { name:"Midtown Student Residence Single ensuite 自炊", low:850, peak:925, placementFee:95 },
          "res-mansfield-semi": { name:"Mansfield Semi-Private 相部屋バス 自炊", low:550, peak:600, placementFee:95 },
          "res-mansfield-single": { name:"Mansfield Single ensuite 自炊", low:785, peak:835, placementFee:95 },
          "res-uws": { name:"Upper West Side Shared Apartments Single 相部屋バス 自炊", low:745, peak:795, placementFee:95 },
        },
        airports: { "JFK/LGA/EWR空港送迎（片道）":195 }
      },
      "newyork30": {
        name: "New York 30+", country: "USA", regFee: 170, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"Vacation English GE20 (20L)", type:"group", prices:[500, 480], brackets:[1, 12], extraPerWeek:480, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 最低年齢30歳。登録費$170+Landmark Fee $10。" },
          "ge24": { name:"General English 24", type:"group", prices:[565, 505, 475], brackets:[1, 12, 24], extraPerWeek:475, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[580, 530, 500], brackets:[1, 12, 24], extraPerWeek:500, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[645, 590, 520], brackets:[1, 12, 24], extraPerWeek:520, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[565, 505], brackets:[1, 12], extraPerWeek:505, commission:0.25 },
          "eitc": { name:"English in the City (GE20+4・最大4週・ハイシーズンのみ)", type:"group", prices:[565], brackets:[1], extraPerWeek:565, commission:0.25 },
          "escapes": { name:"EC Escapes 50+ (GE20+週4アクティビティ等込・1-2週)", type:"grandline-fixed", priceTable:[0,905,1650], commission:0.25, note:"開催: 4/20-5/1, 9/14-9/25。2週目は$825/週。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25, note:"Dancing: $175/5レッスン" },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[40], brackets:[1], extraPerWeek:40, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-bb": { name:"Homestay Twin B&B（2名同時申込のみ）U18+$25/週", low:385, peak:425, placementFee:95 },
          "hs-single-bb": { name:"Homestay Single B&B", low:460, peak:500, placementFee:95 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:500, peak:535, placementFee:95 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:535, peak:575, placementFee:95 },
          "hs-manhattan-bb": { name:"Homestay Manhattan Single B&B", low:655, peak:695, placementFee:95 },
          "hs-manhattan-hb": { name:"Homestay Manhattan Single Half Board（最低2週）", low:785, peak:895, placementFee:95 },
          "res-midtown-twin": { name:"Midtown Student Residence Twin 相部屋バス 自炊", low:500, peak:575, placementFee:95 },
          "res-midtown-single": { name:"Midtown Student Residence Single ensuite 自炊", low:850, peak:925, placementFee:95 },
          "res-mansfield-semi": { name:"Mansfield Semi-Private 相部屋バス 自炊", low:550, peak:600, placementFee:95 },
          "res-mansfield-single": { name:"Mansfield Single ensuite 自炊", low:785, peak:835, placementFee:95 },
          "res-uws": { name:"Upper West Side Shared Apartments Single 相部屋バス 自炊", low:745, peak:795, placementFee:95 },
        },
        airports: { "JFK/LGA/EWR空港送迎（片道）":195 }
      },
      "sanfrancisco": {
        name: "San Francisco", country: "USA", regFee: 170, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"Vacation English GE20 (20L)", type:"group", prices:[455, 435], brackets:[1, 12], extraPerWeek:435, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$170。" },
          "ge24": { name:"General English 24", type:"group", prices:[515, 460, 425], brackets:[1, 12, 24], extraPerWeek:425, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[525, 485, 455], brackets:[1, 12, 24], extraPerWeek:455, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[580, 530, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[515, 460], brackets:[1, 12], extraPerWeek:460, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[40], brackets:[1], extraPerWeek:40, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-bb": { name:"Homestay Twin B&B（2名同時申込のみ）U18+$25/週", low:325, peak:365, placementFee:95 },
          "hs-single-bb": { name:"Homestay Single B&B", low:370, peak:410, placementFee:95 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:370, peak:410, placementFee:95 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:440, peak:480, placementFee:95 },
          "res-columbus": { name:"Columbus Residence Single 相部屋バス 自炊（最低4週）", low:600, peak:650, placementFee:95 },
          "res-kenmore-twin": { name:"The Kenmore Twin 共用バス Half Board（最低2週・16歳+）", low:550, peak:585, placementFee:95 },
          "res-kenmore-single": { name:"The Kenmore Single 共用バス Half Board（最低2週）", low:680, peak:715, placementFee:95 },
          "res-kenmore-ensuite": { name:"The Kenmore Single ensuite Half Board（最低2週）", low:765, peak:800, placementFee:95 },
        },
        airports: { "SFO空港送迎（片道）":150, "SFO送迎（相乗り/人）":75 }
      },
      "sandiego": {
        name: "San Diego（CEL運営）", country: "USA", regFee: 150, peakSupp: 0,
        peakStart:"05-30", peakEnd:"09-26",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:12, fee:120},{maxWeeks:13, fee:130},{maxWeeks:14, fee:140},{maxWeeks:15, fee:150},{maxWeeks:16, fee:160},{maxWeeks:17, fee:170},{maxWeeks:18, fee:180},{maxWeeks:19, fee:190},{maxWeeks:20, fee:200},{maxWeeks:21, fee:210},{maxWeeks:22, fee:220},{maxWeeks:23, fee:230},{maxWeeks:24, fee:240},{maxWeeks:25, fee:250},{maxWeeks:26, fee:260},{maxWeeks:27, fee:270},{maxWeeks:28, fee:280},{maxWeeks:29, fee:290},{maxWeeks:30, fee:300},{maxWeeks:31, fee:310},{maxWeeks:32, fee:320},{maxWeeks:33, fee:330},{maxWeeks:34, fee:340},{maxWeeks:35, fee:350},{maxWeeks:36, fee:360},{maxWeeks:37, fee:370},{maxWeeks:38, fee:380},{maxWeeks:39, fee:390},{maxWeeks:40, fee:400},{maxWeeks:41, fee:410},{maxWeeks:42, fee:420},{maxWeeks:43, fee:430},{maxWeeks:44, fee:440},{maxWeeks:45, fee:450},{maxWeeks:46, fee:460},{maxWeeks:47, fee:470},{maxWeeks:48, fee:480},{maxWeeks:49, fee:490},{maxWeeks:50, fee:500},{maxWeeks:51, fee:510},{maxWeeks:52, fee:520},{maxWeeks:999, fee:520}] },
        courses: {
          "ge20": { name:"General English 20 (最大12週)", type:"group", prices:[370, 360], brackets:[1, 7], extraPerWeek:360, commission:0.25, note:"CEL運営。登録費$150。ハイシーズン(5/30-9/26)は宿泊のみ割増・授業料割増なし。ホームステイのみ長期割引あり(名称参照)。" },
          "ge23": { name:"GE23/Academic23/Career Dev23/TOEFL23/CAE23 (20+3.75L・最大12週)", type:"group", prices:[410, 400], brackets:[1, 7], extraPerWeek:400, commission:0.25 },
          "ge24": { name:"GE24/Academic24/Career Dev24/TOEFL24/CAE24 (20+4L)", type:"group", prices:[410, 400, 380, 340, 320], brackets:[1, 7, 13, 20, 30], extraPerWeek:320, commission:0.25 },
          "ge28": { name:"GE28/Academic28/Career Dev28/TOEFL28/CAE28 (+8L/24+4L)", type:"group", prices:[460, 450, 430, 390, 370], brackets:[1, 7, 13, 20, 30], extraPerWeek:370, commission:0.25, note:"TOEFL/Cambridge準備は最大8週" },
          "gp16": { name:"Global Pathway 28 (GE20+GP8・16週固定・総額)", type:"group", prices:[6880], brackets:[1], extraPerWeek:6880, commission:0.25, note:"fixedWeeks対象外のため週数16で入力してください" },
          "exp-sequential": { name:"English Plus Experience Sequential (ESTA/観光ビザ・英語4週+実習8週=12週)", type:"grandline-fixed", priceTable:[0,0,0,0,0,0,0,0,0,0,0,0,2570], commission:0.25, note:"総額$2,570(英語$1,620+実習$950)。12週で入力。" },
          "exp-combined-12": { name:"English Plus Experience Combined (学生ビザ・12週)", type:"grandline-fixed", priceTable:[0,0,0,0,0,0,0,0,0,0,0,0,5750], commission:0.25, note:"総額$5,750(英語$4,800+実習$950)" },
          "exp-combined-24": { name:"English Plus Experience Combined (学生ビザ・24週)", type:"grandline-fixed", priceTable:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9110], commission:0.25, note:"総額$9,110(英語$8,160+実習$950)" },
          "one2one": { name:"One-to-One (45分/回)", type:"1to1", pricePerHour:85, commission:0.25, note:"Surfing $200/週(4回)・Volunteering $250もあり" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-double-bf": { name:"Homestay Double 朝食（5-11週$310/12+週$290・ハイシーズン+$20/週）", low:330, peak:350, placementFee:200 },
          "hs-single-bf": { name:"Homestay Single 朝食（5-11週$340/12+週$320・HS+$30/週）", low:360, peak:390, placementFee:200 },
          "hs-double-bd": { name:"Homestay Double 朝夕（5-11週$340/12+週$320・HS+$20/週）", low:360, peak:380, placementFee:200 },
          "hs-single-bd": { name:"Homestay Single 朝夕（5-11週$370/12+週$350・HS+$30/週）", low:390, peak:420, placementFee:200 },
          "hs-single-priv": { name:"Homestay Single 専用バス 朝夕（5-11週$470/12+週$450・HS+$30/週）", low:490, peak:520, placementFee:200 },
          "hs-premium": { name:"Premium Homestay Single 朝夕（学校まで35分以内・HS+$30/週）", low:490, peak:520, placementFee:200 },
          "apt-std-twin": { name:"CEL Shared Apt Standard Twin 相部屋バス 自炊（12-23週$280/24+$270）", low:290, peak:330, placementFee:100 },
          "apt-std-single": { name:"CEL Shared Apt Standard Single 相部屋バス（12-23週$520/24+$510）", low:530, peak:630, placementFee:100 },
          "apt-prem-twin": { name:"CEL Shared Apt Premium Twin 専用バス（12-23週$350/24+$340）", low:360, peak:410, placementFee:100 },
          "apt-prem-single": { name:"CEL Shared Apt Premium Single 専用バス（12-23週$710/24+$700）", low:720, peak:820, placementFee:100 },
          "apt-sup-twin": { name:"CEL Shared Apt Superior Twin 専用バス（12-23週$400/24+$390）", low:410, peak:460, placementFee:100 },
          "apt-sup-single": { name:"CEL Shared Apt Superior Single 専用バス（12-23週$810/24+$800）", low:820, peak:920, placementFee:100 },
        },
        airports: {  }
      },
      "losangeles": {
        name: "Los Angeles", country: "USA", regFee: 170, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"Vacation English GE20 (20L)", type:"group", prices:[450, 430], brackets:[1, 12], extraPerWeek:430, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$170。" },
          "ge24": { name:"General English 24", type:"group", prices:[510, 455, 425], brackets:[1, 12, 24], extraPerWeek:425, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[520, 480, 485], brackets:[1, 12, 24], extraPerWeek:485, commission:0.25, note:"※24+週の$485は原本PDF記載値（$450前後の誤植の可能性・要確認）" },
          "ge30": { name:"General English 30", type:"group", prices:[575, 525, 475], brackets:[1, 12, 24], extraPerWeek:475, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[510, 455], brackets:[1, 12], extraPerWeek:455, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[40], brackets:[1], extraPerWeek:40, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-bb": { name:"Homestay Twin B&B（2名同時申込のみ）U18+$25/週", low:325, peak:365, placementFee:95 },
          "hs-single-bb": { name:"Homestay Single B&B", low:365, peak:405, placementFee:95 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:365, peak:405, placementFee:95 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:440, peak:480, placementFee:95 },
          "res-sm-twin": { name:"Santa Monica Downtown Shared Apt Twin 相部屋バス（最低4週）", low:520, peak:570, placementFee:95 },
          "res-sm-single": { name:"Santa Monica Downtown Shared Apt Single 専用バス（最低4週）", low:955, peak:995, placementFee:95 },
        },
        airports: { "LAX空港送迎（片道）":165 }
      },
    }
  },

  // ══ EC Canada 2026（CAD）══
  ec_canada: {
    name: "EC English (Canada)",
    currency: "CAD",
    campuses: {
      "montreal": {
        name: "Montréal", country: "Canada", regFee: 140, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "gef20": { name:"General English/French 20 (20L)", type:"group", prices:[420, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$140。仏語コース教材費込。" },
          "gef24": { name:"General English/French 24", type:"group", prices:[455, 440], brackets:[1, 12], extraPerWeek:440, commission:0.25 },
          "gef26": { name:"General English/French 26", type:"group", prices:[485, 455], brackets:[1, 12], extraPerWeek:455, commission:0.25 },
          "gef30": { name:"General English/French 30", type:"group", prices:[510, 495], brackets:[1, 12], extraPerWeek:495, commission:0.25 },
          "ya24": { name:"Young Achievers English/French (GE/GF20+4)", type:"group", prices:[455, 440], brackets:[1, 12], extraPerWeek:440, commission:0.25 },
          "bil24": { name:"Bilingual 24", type:"group", prices:[435, 420], brackets:[1, 12], extraPerWeek:420, commission:0.25 },
          "bil26": { name:"Bilingual 26", type:"group", prices:[450, 435], brackets:[1, 12], extraPerWeek:435, commission:0.25 },
          "bil30": { name:"Bilingual 30", type:"group", prices:[480, 465], brackets:[1, 12], extraPerWeek:465, commission:0.25 },
          "one2one": { name:"English/French Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25, note:"Gastronomy $310/週・Bartending $175/週もあり" },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-single-sc": { name:"Homestay Single 自炊 U18+$25/週", low:270, peak:305, placementFee:230 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:300, peak:335, placementFee:230 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:320, peak:355, placementFee:230 },
          "hs-single-fb": { name:"Homestay Single Full Board", low:365, peak:395, placementFee:230 },
          "res-lamarq": { name:"La Marq au 515 Shared Apt Single 相部屋バス（到着時空港送迎込）", low:495, peak:545, placementFee:230 },
        },
        airports: { "YUL空港送迎（片道）":120 }
      },
      "toronto": {
        name: "Toronto", country: "Canada", regFee: 140, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[435, 410, 400], brackets:[1, 12, 24], extraPerWeek:400, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$140。朝クラス保証は+$40/週(1-11週)/+$35(12-23週)/+$30(24+週)。PAL(州証明)費$110+授業料10%デポジット。" },
          "ge24": { name:"General English 24", type:"group", prices:[480, 460, 435], brackets:[1, 12, 24], extraPerWeek:435, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[495, 485, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[520, 505, 490], brackets:[1, 12, 24], extraPerWeek:490, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大8週)", type:"group", prices:[480], brackets:[1], extraPerWeek:480, commission:0.25 },
          "eitc": { name:"English in the City (GE20+4・最大4週・ハイシーズンのみ)", type:"group", prices:[480], brackets:[1], extraPerWeek:480, commission:0.25 },
          "exam20": { name:"Exam Preparation IELTS/TOEFL/TOEIC (20L・推奨4週以上)", type:"group", prices:[435, 410], brackets:[1, 12], extraPerWeek:410, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）U18+$25/週", low:325, peak:360, placementFee:230 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:345, peak:380, placementFee:230 },
          "res-parker-eco": { name:"The Parker Economy Single 相部屋バス 自炊", low:575, peak:625, placementFee:230 },
          "res-parker-single": { name:"The Parker Single 相部屋バス 自炊", low:600, peak:650, placementFee:230 },
          "res-parker-priv": { name:"The Parker Single 専用バス 自炊", low:715, peak:765, placementFee:230 },
          "res-ledbury-eco": { name:"The Ledbury Economy Single 相部屋バス 自炊", low:560, peak:610, placementFee:230 },
          "res-ledbury-single": { name:"The Ledbury Single 相部屋バス 自炊", low:580, peak:630, placementFee:230 },
          "res-ledbury-priv": { name:"The Ledbury Single 専用バス 自炊", low:680, peak:730, placementFee:230 },
        },
        airports: { "YYZ空港送迎（片道）":135 }
      },
      "toronto30": {
        name: "Toronto 30+", country: "Canada", regFee: 140, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[435, 410, 400], brackets:[1, 12, 24], extraPerWeek:400, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 最低年齢30歳。登録費$140。" },
          "ge24": { name:"General English 24", type:"group", prices:[480, 460, 435], brackets:[1, 12, 24], extraPerWeek:435, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[495, 485, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[520, 505, 490], brackets:[1, 12, 24], extraPerWeek:490, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大8週)", type:"group", prices:[520, 505], brackets:[1, 12], extraPerWeek:505, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）U18+$25/週", low:325, peak:360, placementFee:230 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:345, peak:380, placementFee:230 },
          "res-parker-eco": { name:"The Parker Economy Single 相部屋バス 自炊", low:575, peak:625, placementFee:230 },
          "res-parker-single": { name:"The Parker Single 相部屋バス 自炊", low:600, peak:650, placementFee:230 },
          "res-parker-priv": { name:"The Parker Single 専用バス 自炊", low:715, peak:765, placementFee:230 },
          "res-ledbury-eco": { name:"The Ledbury Economy Single 相部屋バス 自炊", low:560, peak:610, placementFee:230 },
          "res-ledbury-single": { name:"The Ledbury Single 相部屋バス 自炊", low:580, peak:630, placementFee:230 },
          "res-ledbury-priv": { name:"The Ledbury Single 専用バス 自炊", low:680, peak:730, placementFee:230 },
        },
        airports: { "YYZ空港送迎（片道）":135 }
      },
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 140, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[435, 410, 400], brackets:[1, 12, 24], extraPerWeek:400, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費$140。PAL費$110+授業料10%デポジット。" },
          "ge24": { name:"General English 24", type:"group", prices:[480, 460, 435], brackets:[1, 12, 24], extraPerWeek:435, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[495, 485, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[520, 505, 490], brackets:[1, 12, 24], extraPerWeek:490, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[480, 460], brackets:[1, 12], extraPerWeek:460, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[520], brackets:[1], extraPerWeek:520, commission:0.25 },
          "cambridge30": { name:"Cambridge Exam Preparation 30 (B2 First/C1 Adv・10週コース)", type:"group", prices:[520], brackets:[1], extraPerWeek:520, commission:0.25, note:"開講: 3/23-5/29, 3/30-6/5, 10/5-12/11。試験料別途。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）U18+$25/週", low:325, peak:360, placementFee:230 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:345, peak:380, placementFee:230 },
          "res-richards": { name:"Richards & Pender Shared Apt Single 専用バス 自炊", low:765, peak:800, placementFee:230 },
          "res-vsh-eco": { name:"Vancouver Student House Economy Single 相部屋バス（最低2週）", low:435, peak:485, placementFee:230 },
          "res-vsh-single": { name:"Vancouver Student House Single 相部屋バス（最低2週）", low:500, peak:550, placementFee:230 },
          "res-vsh-ensuite": { name:"Vancouver Student House Single ensuite（最低2週）", low:535, peak:585, placementFee:230 },
          "res-gastown-eco": { name:"Gastown Shared Apt Economy Single 相部屋バス", low:615, peak:665, placementFee:230 },
          "res-gastown-single": { name:"Gastown Shared Apt Single 相部屋バス", low:640, peak:690, placementFee:230 },
          "res-gastown-ensuite": { name:"Gastown Shared Apt Single ensuite", low:720, peak:770, placementFee:230 },
        },
        airports: { "YVR空港送迎（片道）":135 }
      },
      "vancouver30": {
        name: "Vancouver 30+", country: "Canada", regFee: 140, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:10},{maxWeeks:2, fee:20},{maxWeeks:3, fee:30},{maxWeeks:4, fee:40},{maxWeeks:5, fee:50},{maxWeeks:6, fee:60},{maxWeeks:7, fee:70},{maxWeeks:8, fee:80},{maxWeeks:9, fee:90},{maxWeeks:10, fee:100},{maxWeeks:11, fee:110},{maxWeeks:23, fee:120},{maxWeeks:999, fee:140}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[435, 410, 400], brackets:[1, 12, 24], extraPerWeek:400, commission:0.25, note:"ハイシーズン割増$25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 最低年齢30歳。登録費$140。" },
          "ge24": { name:"General English 24", type:"group", prices:[480, 460, 435], brackets:[1, 12, 24], extraPerWeek:435, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[495, 485, 465], brackets:[1, 12, 24], extraPerWeek:465, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[520, 505, 490], brackets:[1, 12, 24], extraPerWeek:490, commission:0.25 },
          "efw": { name:"English for Work (GE20+4・最大12週)", type:"group", prices:[480, 460], brackets:[1, 12], extraPerWeek:460, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[520], brackets:[1], extraPerWeek:520, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:155, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）U18+$25/週", low:325, peak:360, placementFee:230 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:345, peak:380, placementFee:230 },
          "res-richards": { name:"Richards & Pender Shared Apt Single 専用バス 自炊", low:765, peak:800, placementFee:230 },
          "res-vsh-eco": { name:"Vancouver Student House Economy Single 相部屋バス（最低2週）", low:435, peak:485, placementFee:230 },
          "res-vsh-single": { name:"Vancouver Student House Single 相部屋バス（最低2週）", low:500, peak:550, placementFee:230 },
          "res-vsh-ensuite": { name:"Vancouver Student House Single ensuite（最低2週）", low:535, peak:585, placementFee:230 },
          "res-gastown-eco": { name:"Gastown Shared Apt Economy Single 相部屋バス", low:615, peak:665, placementFee:230 },
          "res-gastown-single": { name:"Gastown Shared Apt Single 相部屋バス", low:640, peak:690, placementFee:230 },
          "res-gastown-ensuite": { name:"Gastown Shared Apt Single ensuite", low:720, peak:770, placementFee:230 },
        },
        airports: { "YVR空港送迎（片道）":135 }
      },
    }
  },

  // ══ EC UK 2026（GBP）══
  ec_uk: {
    name: "EC English (UK)",
    currency: "GBP",
    campuses: {
      "london": {
        name: "London", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[405, 365, 330], brackets:[1, 12, 24], extraPerWeek:330, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費£60。朝クラス保証+£40/35/30/週。" },
          "ge30": { name:"General English 30", type:"group", prices:[495, 450, 390], brackets:[1, 12, 24], extraPerWeek:390, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[495, 450], brackets:[1, 12], extraPerWeek:450, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週・ハイシーズンのみ)", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS (20L・推奨4週以上)", type:"group", prices:[405, 365], brackets:[1, 12], extraPerWeek:365, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:290, peak:340, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:240, peak:290, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:250, peak:300, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:305, peak:355, placementFee:40 },
          "res-iq-highbury": { name:"iQ Highbury Single ensuite 自炊", low:510, peak:560, placementFee:40 },
          "res-iq-shoreditch": { name:"iQ Shoreditch Studio ensuite 自炊", low:625, peak:675, placementFee:40 },
          "res-summer": { name:"Summer Residence Single 専用バス 自炊（夏期のみ・通年同額）", low:550, peak:550, placementFee:40 },
        },
        airports: { "Heathrow LHR（片道）":210, "Gatwick LGW（片道）":240, "Stansted STN（片道）":240, "Luton LTN（片道）":235, "London City LCY（片道）":185, "St Pancras駅（片道）":140 }
      },
      "london30": {
        name: "London 30+", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[405, 365, 330], brackets:[1, 12, 24], extraPerWeek:330, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 最低年齢30歳。登録費£60。近距離ステイ+£60/週・専用バス+£100/週(手配時)。" },
          "ge24": { name:"General English 24", type:"group", prices:[435, 390, 360], brackets:[1, 12, 24], extraPerWeek:360, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[460, 415, 375], brackets:[1, 12, 24], extraPerWeek:375, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[495, 450, 390], brackets:[1, 12, 24], extraPerWeek:390, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[495, 450], brackets:[1, 12], extraPerWeek:450, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週・ハイシーズンのみ)", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.25 },
          "business20": { name:"Business English (20L・Upper-Int以上)", type:"group", prices:[405, 365], brackets:[1, 12], extraPerWeek:365, commission:0.25 },
          "escapes": { name:"EC Escapes 50+ (GE20+アクティビティ込・1-2週)", type:"grandline-fixed", priceTable:[0,730,1330], commission:0.25, note:"開催: 5/11-5/22, 9/7-9/18。2週目£665/週。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:290, peak:340, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:240, peak:290, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:250, peak:300, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:305, peak:355, placementFee:40 },
          "res-iq-highbury": { name:"iQ Highbury Single ensuite 自炊", low:510, peak:560, placementFee:40 },
          "res-iq-shoreditch": { name:"iQ Shoreditch Studio ensuite 自炊", low:625, peak:675, placementFee:40 },
          "res-summer": { name:"Summer Residence Single 専用バス 自炊（夏期のみ・通年同額）", low:550, peak:550, placementFee:40 },
        },
        airports: { "Heathrow LHR（片道）":210, "Gatwick LGW（片道）":240, "Stansted STN（片道）":240, "Luton LTN（片道）":235, "London City LCY（片道）":185, "St Pancras駅（片道）":140 }
      },
      "cambridge": {
        name: "Cambridge", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[375, 340, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費£60。" },
          "ge30": { name:"General English 30", type:"group", prices:[475, 390, 340], brackets:[1, 12, 24], extraPerWeek:340, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週)", type:"group", prices:[475], brackets:[1], extraPerWeek:475, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[475], brackets:[1], extraPerWeek:475, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS (20L・推奨4週以上)", type:"group", prices:[375, 340], brackets:[1, 12], extraPerWeek:340, commission:0.25 },
          "flexi-std": { name:"FlexiTrack Standard (12GE+4 One-to-One・16L)", type:"group", prices:[515, 485], brackets:[1, 12], extraPerWeek:485, commission:0.25, note:"One-to-Oneは45分" },
          "flexi-int": { name:"FlexiTrack Intensive (12GE+10EfW+4 One-to-One・26L)", type:"group", prices:[625, 595], brackets:[1, 12], extraPerWeek:595, commission:0.25 },
          "en-fe-std": { name:"English Now for Further Education Standard (12GE+8AE・20L)", type:"group", prices:[375, 340, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25, note:"開始日限定(月2回程度)・最低2週・少人数(最大8名)" },
          "en-fe-int": { name:"English Now for Further Education Intensive (30L)", type:"group", prices:[475, 390, 340], brackets:[1, 12, 24], extraPerWeek:340, commission:0.25 },
          "en-gs-std": { name:"English Now for Global Success Standard (20L)", type:"group", prices:[375, 340, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25 },
          "en-gs-int": { name:"English Now for Global Success Intensive (30L)", type:"group", prices:[475, 390, 340], brackets:[1, 12, 24], extraPerWeek:340, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:240, peak:265, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:220, peak:245, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:240, peak:265, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:275, peak:300, placementFee:40 },
          "res-castle": { name:"Student Castle Studio ensuite 自炊", low:450, peak:485, placementFee:40 },
          "res-newmarket-sh": { name:"Newmarket Road Shared House Single 相部屋バス 自炊", low:300, peak:335, placementFee:40 },
          "res-newmarket-en": { name:"Newmarket Road Shared House Single ensuite 自炊", low:325, peak:360, placementFee:40 },
          "res-summer": { name:"Summer Residence Single 専用バス（6/28-8/16のみ）", low:430, peak:430, placementFee:40 },
        },
        airports: { "Stansted STN（片道）":150, "Luton LTN（片道）":155, "Southend SEN（片道）":210, "LHR/LCY/St Pancras（片道）":245, "Gatwick LGW（片道）":260 }
      },
      "brighton": {
        name: "Brighton", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[385, 340, 290], brackets:[1, 12, 24], extraPerWeek:290, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費£60。専用バス+£90/週(手配時)。" },
          "ge30": { name:"General English 30", type:"group", prices:[485, 405, 360], brackets:[1, 12, 24], extraPerWeek:360, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[485, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週・ハイシーズンのみ)", type:"group", prices:[485], brackets:[1], extraPerWeek:485, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS 20 (推奨4週以上)", type:"group", prices:[385, 340], brackets:[1, 12], extraPerWeek:340, commission:0.25 },
          "ielts30": { name:"Exam Preparation IELTS 30 (推奨4週以上)", type:"group", prices:[485, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:240, peak:265, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:220, peak:245, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:240, peak:265, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:275, peak:300, placementFee:40 },
          "res-abacus": { name:"Abacus House Single ensuite 自炊", low:390, peak:425, placementFee:40 },
          "res-pavilion": { name:"Pavilion Point Studio ensuite 自炊", low:430, peak:465, placementFee:40 },
          "res-northlaine-ya": { name:"North Laine Young Adult Residence Single 専用バスHB（16-17歳・6/27-8/19）", low:505, peak:505, placementFee:40 },
          "res-northlaine-single": { name:"North Laine 18+ Single 専用バス 自炊（6/27-8/19）", low:390, peak:390, placementFee:40 },
          "res-northlaine-studio": { name:"North Laine 18+ Studio ensuite 自炊（6/27-8/19）", low:465, peak:465, placementFee:40 },
        },
        airports: { "Gatwick LGW（片道）":130, "Heathrow LHR（片道）":205, "Ashford Intl駅（片道）":200, "St Pancras駅（片道）":235, "LTN/STN/SEN（片道）":310 }
      },
      "brighton30": {
        name: "Brighton 30+（夏期のみ）", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20（夏期のみ 6/28-8/30）", type:"group", prices:[405], brackets:[1], extraPerWeek:405, commission:0.25, note:"最低年齢30歳。登録費£60。夏期のみ開講。" },
          "ge24": { name:"General English 24（夏期のみ）", type:"group", prices:[435], brackets:[1], extraPerWeek:435, commission:0.25 },
          "ge26": { name:"General English 26（夏期のみ）", type:"group", prices:[460], brackets:[1], extraPerWeek:460, commission:0.25 },
          "ge30": { name:"General English 30（夏期のみ）", type:"group", prices:[505], brackets:[1], extraPerWeek:505, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大8週・夏期のみ)", type:"group", prices:[505], brackets:[1], extraPerWeek:505, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:240, peak:265, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:220, peak:245, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:240, peak:265, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:275, peak:300, placementFee:40 },
          "res-abacus": { name:"Abacus House Single ensuite 自炊", low:390, peak:425, placementFee:40 },
          "res-pavilion": { name:"Pavilion Point Studio ensuite 自炊", low:430, peak:465, placementFee:40 },
          "res-northlaine-ya": { name:"North Laine Young Adult Residence Single 専用バスHB（16-17歳・6/27-8/19）", low:505, peak:505, placementFee:40 },
          "res-northlaine-single": { name:"North Laine 18+ Single 専用バス 自炊（6/27-8/19）", low:390, peak:390, placementFee:40 },
          "res-northlaine-studio": { name:"North Laine 18+ Studio ensuite 自炊（6/27-8/19）", low:465, peak:465, placementFee:40 },
        },
        airports: { "Gatwick LGW（片道）":130, "Heathrow LHR（片道）":205, "Ashford Intl駅（片道）":200, "St Pancras駅（片道）":235, "LTN/STN/SEN（片道）":310 }
      },
      "bristol": {
        name: "Bristol", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[365, 295, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費£60。" },
          "ge30": { name:"General English 30", type:"group", prices:[455, 370, 345], brackets:[1, 12, 24], extraPerWeek:345, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[455, 370], brackets:[1, 12], extraPerWeek:370, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS (20L・推奨4週以上)", type:"group", prices:[365, 295], brackets:[1, 12], extraPerWeek:295, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:230, peak:255, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:215, peak:240, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:230, peak:255, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:265, peak:290, placementFee:40 },
          "res-avon": { name:"Unite Avon Point Single ensuite 自炊", low:380, peak:415, placementFee:40 },
          "res-summer": { name:"Summer Residence Single 専用バス 自炊", low:330, peak:330, placementFee:40 },
        },
        airports: { "Bristol BRS（片道）":95, "Heathrow LHR（片道）":335, "Gatwick LGW（片道）":425 }
      },
      "manchester": {
        name: "Manchester", country: "UK", regFee: 60, peakSupp: 20,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[380, 340, 290], brackets:[1, 12, 24], extraPerWeek:290, commission:0.25, note:"ハイシーズン割増£20/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費£60。" },
          "ge30": { name:"General English 30", type:"group", prices:[485, 400, 365], brackets:[1, 12, 24], extraPerWeek:365, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[485, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大12週)", type:"group", prices:[485, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS 20 (推奨4週以上)", type:"group", prices:[380, 350], brackets:[1, 12], extraPerWeek:350, commission:0.25 },
          "ielts30": { name:"Exam Preparation IELTS 30 (推奨4週以上)", type:"group", prices:[485, 405], brackets:[1, 12], extraPerWeek:405, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:120, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:230, peak:255, placementFee:40 },
          "hs-single-sc": { name:"Homestay Single 自炊", low:215, peak:240, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:230, peak:255, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:265, peak:290, placementFee:40 },
          "res-vita": { name:"Vita Residence Studio ensuite 自炊", low:385, peak:420, placementFee:40 },
          "res-iq-lf": { name:"IQ Lambert & Fairfield Single ensuite 自炊", low:340, peak:375, placementFee:40 },
          "res-summer": { name:"Summer Residence Single 専用バス 自炊", low:355, peak:355, placementFee:40 },
        },
        airports: { "Manchester Piccadilly駅（片道）":115, "Manchester MAN（片道）":135 }
      },
    }
  },

  // ══ EC Dublin 2026（EUR）══
  ec_dublin: {
    name: "EC English (Dublin)",
    currency: "EUR",
    campuses: {
      "dublin": {
        name: "Dublin", country: "Ireland", regFee: 55, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[380, 365, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25, note:"ハイシーズン割増€25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費€55。朝クラス保証+€40/35/30/週。非EEA: Learner Protection £40(12週+)・試験デポジット£225(25週+)。" },
          "ge30": { name:"General English 30", type:"group", prices:[445, 420, 325], brackets:[1, 12, 24], extraPerWeek:325, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[445, 420], brackets:[1, 12], extraPerWeek:420, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS (20L・4-12週)", type:"group", prices:[380, 365], brackets:[1, 12], extraPerWeek:365, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:125, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25, note:"原本PDFは€135/週表記だが他校は€35/週のため誤植の可能性・要確認" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:275, peak:315, placementFee:55 },
          "hs-single-bb": { name:"Homestay Single B&B", low:275, peak:315, placementFee:55 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:305, peak:345, placementFee:55 },
          "res-heyday": { name:"Heyday Carman's Hall Single ensuite 自炊", low:450, peak:500, placementFee:55 },
        },
        airports: { "Dublin DUB空港送迎（片道）":120 }
      },
      "dublin30": {
        name: "Dublin 30+", country: "Ireland", regFee: 55, peakSupp: 25,
        peakStart:"06-27", peakEnd:"08-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[380, 365, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25, note:"最低年齢30歳。登録費€55。ハイシーズン割増€25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。" },
          "ge24": { name:"General English 24", type:"group", prices:[400, 380, 290], brackets:[1, 12, 24], extraPerWeek:290, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[420, 395, 300], brackets:[1, 12, 24], extraPerWeek:300, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[445, 420, 325], brackets:[1, 12, 24], extraPerWeek:325, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[445, 420], brackets:[1, 12], extraPerWeek:420, commission:0.25 },
          "escapes": { name:"EC Escapes 50+ (GE20+アクティビティ込・1-2週)", type:"grandline-fixed", priceTable:[0,755,1330], commission:0.25, note:"開催: 6/8-6/19, 8/24-9/4。2週目€665/週。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:125, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[35], brackets:[1], extraPerWeek:35, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board（2名同時申込のみ）", low:275, peak:315, placementFee:55 },
          "hs-single-bb": { name:"Homestay Single B&B", low:275, peak:315, placementFee:55 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:305, peak:345, placementFee:55 },
          "res-heyday": { name:"Heyday Carman's Hall Single ensuite 自炊", low:450, peak:500, placementFee:55 },
        },
        airports: { "Dublin DUB空港送迎（片道）":120 }
      },
    }
  },

  // ══ EC Malta 2026（EUR）══
  ec_malta: {
    name: "EC English (Malta)",
    currency: "EUR",
    campuses: {
      "malta": {
        name: "Malta", country: "Malta", regFee: 55, peakSupp: 25,
        peakStart:"06-27", peakEnd:"09-27",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[300, 255, 240], brackets:[1, 12, 24], extraPerWeek:240, commission:0.25, note:"ハイシーズン割増€25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。 登録費€55。宿泊ハイシーズンは9/27まで。18歳+はEco Tax €0.50/泊(最大€5)。コース+宿泊予約で到着時空港送迎込。" },
          "ge30": { name:"General English 30", type:"group", prices:[410, 320, 300], brackets:[1, 12, 24], extraPerWeek:300, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[410, 320], brackets:[1, 12], extraPerWeek:320, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[410], brackets:[1], extraPerWeek:410, commission:0.25 },
          "minigroup20": { name:"Mini Group 20 (最大7名・毎月第1月曜開始・最大2週)", type:"group", prices:[495], brackets:[1], extraPerWeek:495, commission:0.25 },
          "minigroup30": { name:"Intensive Mini Group 30", type:"group", prices:[615], brackets:[1], extraPerWeek:615, commission:0.25 },
          "bizmini20": { name:"Business Mini Group 20 (25歳+)", type:"group", prices:[540], brackets:[1], extraPerWeek:540, commission:0.25 },
          "bizmini30": { name:"Intensive Business Mini Group 30 (25歳+)", type:"group", prices:[670], brackets:[1], extraPerWeek:670, commission:0.25 },
          "cambridge30": { name:"Cambridge Exam Preparation 30 (B2/C1・10週)", type:"group", prices:[410, 320], brackets:[1, 12], extraPerWeek:320, commission:0.25, note:"開講: 3/30-6/5, 9/29-12/11ほか。試験料別途。" },
          "ielts30": { name:"Exam Preparation IELTS 30 (最低4週)", type:"group", prices:[410, 320], brackets:[1, 12], extraPerWeek:320, commission:0.25 },
          "teacher385": { name:"Specialised Teacher Training (25歳+・GE20+10L・固定日程2週)", type:"group", prices:[385], brackets:[1], extraPerWeek:385, commission:0.25, note:"English&Digital Skills / English&Teaching Methodology。年3回開催。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:95, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board", low:250, peak:315, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:340, peak:490, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:360, peak:510, placementFee:40 },
          "apt-twin": { name:"Student Apartment Twin 相部屋バス 自炊", low:220, peak:310, placementFee:40 },
          "apt-single": { name:"Student Apartment Single 相部屋バス 自炊（専用バス+€50/週）", low:345, peak:530, placementFee:40 },
          "apt-studio": { name:"Student Apartment Studio（最大2名・1室あたり）専用バス 自炊", low:495, peak:950, placementFee:40 },
          "res-campushub-twin": { name:"Campus Hub Residence Twin 相部屋バス 自炊（HS 8/29まで）", low:210, peak:300, placementFee:40 },
          "res-campushub-single": { name:"Campus Hub Residence Single 専用バス 自炊（HS 8/29まで）", low:390, peak:575, placementFee:40 },
        },
        airports: { "Malta MLA空港送迎（片道）":25, "Private Premium送迎（片道）":50 }
      },
      "malta30": {
        name: "Malta 30+", country: "Malta", regFee: 55, peakSupp: 25,
        peakStart:"06-27", peakEnd:"09-27",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[300, 255, 240], brackets:[1, 12, 24], extraPerWeek:240, commission:0.25, note:"最低年齢30歳。登録費€55。ハイシーズン割増€25/週(6/29-8/28)は12週未満のコースのみ対象。12週以上の場合は自動加算された割増行を手動削除してください。宿泊は24週以上の予約でハイシーズン料金免除。" },
          "ge24": { name:"General English 24", type:"group", prices:[345, 285, 260], brackets:[1, 12, 24], extraPerWeek:260, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[365, 305, 280], brackets:[1, 12, 24], extraPerWeek:280, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[410, 320, 300], brackets:[1, 12, 24], extraPerWeek:300, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[410, 320], brackets:[1, 12], extraPerWeek:320, commission:0.25 },
          "wwai": { name:"Writing with AI (GE20+10・最大4週)", type:"group", prices:[410], brackets:[1], extraPerWeek:410, commission:0.25 },
          "bizmini20": { name:"Business Mini Group 20 (25歳+)", type:"group", prices:[540], brackets:[1], extraPerWeek:540, commission:0.25 },
          "bizmini30": { name:"Business Mini Group Intensive 30 (25歳+)", type:"group", prices:[670], brackets:[1], extraPerWeek:670, commission:0.25 },
          "escapes": { name:"EC Escapes 50+ (GE20+アクティビティ込・1-2週)", type:"grandline-fixed", priceTable:[0,695,1270], commission:0.25, note:"開催: 5/4, 6/1, 9/28, 10/26開始。2週目€635/週。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:95, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-twin-hb": { name:"Homestay Twin Half Board", low:250, peak:315, placementFee:40 },
          "hs-single-bb": { name:"Homestay Single B&B", low:340, peak:490, placementFee:40 },
          "hs-single-hb": { name:"Homestay Single Half Board", low:360, peak:510, placementFee:40 },
          "apt-twin": { name:"Student Apartment Twin 相部屋バス 自炊", low:220, peak:310, placementFee:40 },
          "apt-single": { name:"Student Apartment Single 相部屋バス 自炊（専用バス+€50/週）", low:345, peak:530, placementFee:40 },
          "apt-studio": { name:"Student Apartment Studio（最大2名・1室あたり）専用バス 自炊", low:495, peak:950, placementFee:40 },
          "res-campushub-twin": { name:"Campus Hub Residence Twin 相部屋バス 自炊（HS 8/29まで）", low:210, peak:300, placementFee:40 },
          "res-campushub-single": { name:"Campus Hub Residence Single 専用バス 自炊（HS 8/29まで）", low:390, peak:575, placementFee:40 },
        },
        airports: { "Malta MLA空港送迎（片道）":25, "Private Premium送迎（片道）":50 }
      },
    }
  },

  // ══ EC Cape Town 2026（EUR）══ ハイシーズンは南半球の夏（1-3月）
  ec_capetown: {
    name: "EC English (Cape Town)",
    currency: "EUR",
    campuses: {
      "capetown": {
        name: "Cape Town", country: "South Africa", regFee: 55, peakSupp: 25,
        peakStart:"01-03", peakEnd:"03-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[345, 270, 240], brackets:[1, 12, 24], extraPerWeek:240, commission:0.25, note:"登録費€55。ハイシーズン割増€25/週は1/5-3/27・12週未満のみ対象。宿泊HSは1/3-3/29。コース+宿泊予約で到着時空港送迎込。" },
          "ge30": { name:"General English 30", type:"group", prices:[450, 380, 325], brackets:[1, 12, 24], extraPerWeek:325, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[450, 380], brackets:[1, 12], extraPerWeek:380, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週)", type:"group", prices:[450], brackets:[1], extraPerWeek:450, commission:0.25 },
          "ielts20": { name:"Exam Preparation IELTS (20L・最低4週)", type:"group", prices:[345, 270], brackets:[1, 12], extraPerWeek:270, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:75, commission:0.25, note:"サファリ: 1日€220/3日€395/4日Kruger €1,100。Volunteer デポジット€400・Internship手配料€400。" },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-single-hb": { name:"Homestay Single Half Board（専用バス+€70/週）", low:270, peak:300, placementFee:40 },
          "apt-gp-dorm": { name:"Green Point Student Apt Dormitory（最大8名）相部屋バス 自炊", low:145, peak:175, placementFee:40 },
          "apt-gp-twin": { name:"Green Point Student Apt Twin（2名同時申込のみ）自炊", low:270, peak:300, placementFee:40 },
          "apt-gp-single": { name:"Green Point Student Apt Single ensuite 自炊", low:495, peak:540, placementFee:40 },
          "apt-blackbrick": { name:"BlackBrick Foreshore Studio（最大2名・1室あたり）ensuite 自炊", low:435, peak:520, placementFee:40 },
          "res-dorp": { name:"Dorp Street Residence Single 相部屋バス B&B(平日)", low:270, peak:320, placementFee:40 },
        },
        airports: { "Cape Town CPT空港送迎（片道）":40 }
      },
      "capetown30": {
        name: "Cape Town 30+", country: "South Africa", regFee: 55, peakSupp: 25,
        peakStart:"01-03", peakEnd:"03-29",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20": { name:"General English 20", type:"group", prices:[345, 270, 240], brackets:[1, 12, 24], extraPerWeek:240, commission:0.25, note:"最低年齢30歳。登録費€55。HS割増は1/5-3/27・12週未満のみ。" },
          "ge24": { name:"General English 24", type:"group", prices:[365, 300, 260], brackets:[1, 12, 24], extraPerWeek:260, commission:0.25 },
          "ge26": { name:"General English 26", type:"group", prices:[390, 325, 290], brackets:[1, 12, 24], extraPerWeek:290, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[450, 380, 325], brackets:[1, 12, 24], extraPerWeek:325, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[450, 380], brackets:[1, 12], extraPerWeek:380, commission:0.25 },
          "eitc30": { name:"English in the City (GE20+10・最大4週)", type:"group", prices:[450], brackets:[1], extraPerWeek:450, commission:0.25 },
          "escapes": { name:"EC Escapes 50+ (GE20+アクティビティ込・1-2週)", type:"grandline-fixed", priceTable:[0,695,1270], commission:0.25, note:"開催: 2026/1/5-1/30, 2027/1/11-1/22。2週目€635/週。" },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:75, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-single-hb": { name:"Homestay Single Half Board（専用バス+€70/週）", low:270, peak:300, placementFee:40 },
          "apt-gp-dorm": { name:"Green Point Student Apt Dormitory（最大8名）相部屋バス 自炊", low:145, peak:175, placementFee:40 },
          "apt-gp-twin": { name:"Green Point Student Apt Twin（2名同時申込のみ）自炊", low:270, peak:300, placementFee:40 },
          "apt-gp-single": { name:"Green Point Student Apt Single ensuite 自炊", low:495, peak:540, placementFee:40 },
          "apt-blackbrick": { name:"BlackBrick Foreshore Studio（最大2名・1室あたり）ensuite 自炊", low:435, peak:520, placementFee:40 },
          "res-dorp": { name:"Dorp Street Residence Single 相部屋バス B&B(平日)", low:270, peak:320, placementFee:40 },
        },
        airports: { "Cape Town CPT空港送迎（片道）":40 }
      },
    }
  },

  // ══ EC Dubai 2026（USD）══ ハイシーズンが特殊（notes参照）
  ec_dubai: {
    name: "EC English (Dubai)",
    currency: "USD",
    campuses: {
      "dubai": {
        name: "Dubai", country: "UAE", regFee: 100, peakSupp: 0,
        peakStart:"01-03", peakEnd:"05-16",
        materialsFee: { type:"bracket", brackets:[{maxWeeks:1, fee:7},{maxWeeks:2, fee:14},{maxWeeks:3, fee:21},{maxWeeks:4, fee:28},{maxWeeks:5, fee:35},{maxWeeks:6, fee:42},{maxWeeks:7, fee:49},{maxWeeks:8, fee:56},{maxWeeks:9, fee:63},{maxWeeks:10, fee:70},{maxWeeks:11, fee:77},{maxWeeks:23, fee:84},{maxWeeks:999, fee:105}] },
        courses: {
          "ge20-am": { name:"General English 20 – Morning only", type:"group", prices:[380, 335, 310], brackets:[1, 12, 24], extraPerWeek:310, commission:0.25, note:"登録費$100。ハイシーズン割増$25/週は2026/11/2-2027/2/26・12週未満のみ対象(自動計算されないため手動でAdd-on追加)。宿泊HSは1/3-5/16と10/17-1/2の2期間(データは1-5月期間で設定・秋冬期は手動確認)。180日ビザ申請費$700。" },
          "ge20-pm": { name:"General English 20 – Afternoon only", type:"group", prices:[310, 270, 245], brackets:[1, 12, 24], extraPerWeek:245, commission:0.25 },
          "ge30": { name:"General English 30", type:"group", prices:[520, 480, 440], brackets:[1, 12, 24], extraPerWeek:440, commission:0.25 },
          "efw30": { name:"English for Work (GE20+10・最大12週)", type:"group", prices:[520, 480], brackets:[1, 12], extraPerWeek:480, commission:0.25 },
          "ielts30": { name:"Exam Preparation IELTS (GE20+10・推奨4週以上)", type:"group", prices:[520, 480], brackets:[1, 12], extraPerWeek:480, commission:0.25 },
          "one2one": { name:"English Plus One-to-One (60分/回)", type:"1to1", pricePerHour:75, commission:0.25 },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "apt-twin": { name:"Student Apartment Twin 相部屋バス 自炊", low:275, peak:350, placementFee:100 },
          "apt-single": { name:"Student Apartment Single 専用バス 自炊", low:450, peak:600, placementFee:100 },
          "apt-deluxe": { name:"Student Apartment Deluxe Single ensuite 自炊", low:750, peak:1200, placementFee:100 },
          "res-twin": { name:"Student Residence Twin 相部屋バス 自炊", low:250, peak:275, placementFee:100 },
          "res-single": { name:"Student Residence Single ensuite 自炊", low:425, peak:450, placementFee:100 },
        },
        airports: { "Dubai空港送迎（片道）":100, "Dubai空港送迎（往復）":175 }
      },
    }
  },

  // ══ EC Live 2026（EUR・オンライン）══
  ec_live: {
    name: "EC Live（オンライン）",
    currency: "EUR",
    campuses: {
      "online": {
        name: "EC Live オンライン英語", country: "Online", regFee: 35, peakSupp: 0,
        materialsFee: { type:"fixed", fee:30 },
        courses: {
          "premium": { name:"EC Live Premium (週5日・7.5h+コラボ2.5h)", type:"group", prices:[115, 100, 85], brackets:[1, 12, 24], extraPerWeek:85, commission:0.25, note:"登録費€35・教材費€30(固定)。" },
          "standard": { name:"EC Live Standard (週2日・3h・最低2週・火曜開始)", type:"group", prices:[55, 45, 35], brackets:[1, 12, 24], extraPerWeek:35, commission:0.25 },
          "efw": { name:"EC Live English for Work (週2日・3h)", type:"group", prices:[80, 70, 60], brackets:[1, 12, 24], extraPerWeek:60, commission:0.25 },
          "one2one": { name:"EC Live One-to-One (60分/回)", type:"1to1", pricePerHour:70, commission:0.25, note:"5回パック€60/h・10回パック€50/h" },
          "futurelearn": { name:"EC x FutureLearn (最低4週)", type:"group", prices:[30], brackets:[1], extraPerWeek:30, commission:0.25 },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      }
    }
  },
  // ── SSLC Language College (Canada) ── 2026 Fee Information (Updated Nov 26, 2025)
  sslc: {
    name: "SSLC Language College",
    currency: "CAD",
    campuses: {
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 180, peakSupp: 0,
        // 教材費（15-25h/週コース共通スケール）。36週超は+$10/週（手動調整要）
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4,fee:120},{maxWeeks:11,fee:180},{maxWeeks:19,fee:290},{maxWeeks:27,fee:410},{maxWeeks:999,fee:490}] },
        courses: {
          "esl25": { name:"ESL 25h/週", type:"group", prices:[430,420,395], brackets:[1,12,24], extraPerWeek:395, commission:0.25, note:"2026年版・※コミッション率要確認・毎週月曜開始。手動追加費用: 医療保険$3/日・特別食$10/日・個室バス$80/週・TOEIC IP $90・Pathway申請$380・2人目家族登録$80/手配$160・Custodian Letter要問合せ" },
          "esl20": { name:"ESL 20h/週", type:"group", prices:[385,375,350], brackets:[1,12,24], extraPerWeek:350, commission:0.25 },
          "esl15": { name:"ESL 15h/週", type:"group", prices:[320,300,280], brackets:[1,12,24], extraPerWeek:280, commission:0.25 },
          "esl10": { name:"ESL 10h/週（BE Part-time/CACCT 10hもこの料金）", type:"group", prices:[220,210,200], brackets:[1,12,24], extraPerWeek:200, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:70},{maxWeeks:11,fee:90},{maxWeeks:19,fee:140},{maxWeeks:27,fee:200},{maxWeeks:999,fee:245}] } },
          "esl5":  { name:"ESL 5h/週", type:"group", prices:[115,110,105], brackets:[1,12,24], extraPerWeek:105, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:70},{maxWeeks:11,fee:90},{maxWeeks:19,fee:140},{maxWeeks:27,fee:200},{maxWeeks:999,fee:245}] } },
          "pmm25":   { name:"PMM Power Speaking & Modern Media 25h/週（4週〜）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:100} },
          "ielts25": { name:"IELTS Test Preparation 25h/週（4週〜）",             type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:210} },
          "epe25":   { name:"EPE English for Post-Secondary Education 25h/週（4週〜・指定開始日）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:280}, note:"開始日: 1/5, 2/2, 3/2, 3/30, 4/27, 5/25, 6/22, 7/20, 8/17, 9/14, 10/13, 11/9, 12/7" },
          "be25":    { name:"BE Business English 25h/週（4週〜・季節開講）",      type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:160} },
          "me25":    { name:"ME Medical English 25h/週（4週〜・季節開講 6/29-8/21）", type:"group", prices:[510], brackets:[1], extraPerWeek:510, commission:0.25, materialsFee:{type:"fixed",fee:280} },
          "elective15": { name:"ESL Elective (BE Part-time / CACCT / TOEIC) 15h/週（2週〜）", type:"group", prices:[335], brackets:[1], extraPerWeek:335, commission:0.25, materialsFee:{type:"fixed",fee:180} },
          "children-esl": { name:"Children ESL 6-12歳（保護者同伴）", type:"group", prices:[495,470], brackets:[1,5], extraPerWeek:470, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:130},{maxWeeks:999,fee:175}] }, note:"ECF: 1/5-2/27, 7/6-8/28" },
          "winter-camp-hs":   { name:"Junior Winter Camp ホームステイ付 13-17歳（1/5-1/30・2-4週）", type:"grandline-fixed", priceTable:[0,0,3380,4525,5650], commission:0.25, note:"登録費$180が自動加算されます（要確認）" },
          "winter-camp-day":  { name:"Junior Winter Camp 宿泊なし 13-17歳（1/5-1/30・2-4週）",       type:"grandline-fixed", priceTable:[0,0,2150,2950,3730], commission:0.25 },
          "summer-camp-hs":   { name:"Good Time Summer ホームステイ付 13-17歳（7/6-8/22・2-4週+Extra週$1,400）", type:"grandline-fixed", priceTable:[0,0,3500,4700,5800,7200,8600], commission:0.25 },
          "summer-camp-day":  { name:"Good Time Summer 宿泊なし 13-17歳（7/6-8/22・2-4週+Extra週$1,025）",       type:"grandline-fixed", priceTable:[0,0,2100,2800,3500,4525,5550], commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-private-full":     { name:"ホームステイ 個室・3食（19歳以上）",  low:345, peak:375, placementFee:260 },
          "hs-private-half":     { name:"ホームステイ 個室・2食（19歳以上）",  low:330, peak:360, placementFee:260 },
          "hs-shared-full":      { name:"ホームステイ 相部屋・3食（19歳以上）", low:320, peak:350, placementFee:260 },
          "hs-shared-half":      { name:"ホームステイ 相部屋・2食（19歳以上）", low:310, peak:340, placementFee:260 },
          "hs-u18-private-full": { name:"ホームステイ 個室・3食（18歳以下）",  low:370, peak:395, placementFee:260 },
          "hs-u18-private-half": { name:"ホームステイ 個室・2食（18歳以下）",  low:355, peak:385, placementFee:260 },
          "hs-u18-shared-full":  { name:"ホームステイ 相部屋・3食（18歳以下）", low:345, peak:375, placementFee:260 },
          "hs-u18-shared-half":  { name:"ホームステイ 相部屋・2食（18歳以下）", low:335, peak:365, placementFee:260 },
        },
        airports: { "Pick Up": 150, "Drop Off": 130, "往復": 280, "UM Pick Up (未成年単独)": 215, "UM Drop Off (未成年単独)": 220, "航空カウンターDrop-off (Teens)": 200 }
      },
      "victoria": {
        name: "Victoria", country: "Canada", regFee: 180, peakSupp: 0,
        materialsFee: { type:"bracket", brackets:[{maxWeeks:4,fee:120},{maxWeeks:11,fee:180},{maxWeeks:19,fee:290},{maxWeeks:27,fee:410},{maxWeeks:999,fee:490}] },
        courses: {
          "esl25": { name:"ESL 25h/週", type:"group", prices:[430,420,395], brackets:[1,12,24], extraPerWeek:395, commission:0.25, note:"2026年版。※コミッション率要確認" },
          "esl20": { name:"ESL 20h/週", type:"group", prices:[385,375,350], brackets:[1,12,24], extraPerWeek:350, commission:0.25 },
          "esl15": { name:"ESL 15h/週", type:"group", prices:[320,300,280], brackets:[1,12,24], extraPerWeek:280, commission:0.25 },
          "ielts25": { name:"IELTS Test Preparation 25h/週（4週〜）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:210} },
          "summer-camp-hs":  { name:"Good Time Summer ホームステイ付 13-17歳（7/6-8/22・2-4週+Extra週$1,220）", type:"grandline-fixed", priceTable:[0,0,3300,4500,5600,6820,8040], commission:0.25 },
          "summer-camp-day": { name:"Good Time Summer 宿泊なし 13-17歳（7/6-8/22・2-4週+Extra週$785）",         type:"grandline-fixed", priceTable:[0,0,1900,2500,3200,3985,4770], commission:0.25 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-adult-private-full": { name:"【Victoria表】ホームステイ 個室・3食（成人）", low:335, peak:365, placementFee:260 },
          "hs-teen-private-full":  { name:"【Victoria表】ホームステイ 個室・3食（ティーン）", low:350, peak:375, placementFee:260 },
          "hs-private-full":  { name:"【Van&VIC 19+表】ホームステイ 個室・3食 ※Victoria適用要確認",  low:345, peak:375, placementFee:260 },
          "hs-private-half":  { name:"【Van&VIC 19+表】ホームステイ 個室・2食 ※Victoria適用要確認",  low:330, peak:360, placementFee:260 },
          "hs-shared-full":   { name:"【Van&VIC 19+表】ホームステイ 相部屋・3食 ※Victoria適用要確認", low:320, peak:350, placementFee:260 },
          "hs-shared-half":   { name:"【Van&VIC 19+表】ホームステイ 相部屋・2食 ※Victoria適用要確認", low:310, peak:340, placementFee:260 },
        },
        airports: { "Pick Up": 150, "Drop Off": 130, "往復": 280, "UM Pick Up (未成年単独)": 215, "UM Drop Off (未成年単独)": 220, "航空カウンターDrop-off (Teens)": 200 }
      }
    }
  },

  // ── CCEL - Canadian College of English Language (Vancouver) ── 2026 Fees Schedule
  ccel: {
    name: "CCEL (Canadian College of English Language)",
    currency: "CAD",
    campuses: {
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 180, peakSupp: 0,
        materialsFee: { type:"perWeek", fee:10 },
        courses: {
          "fti38": { name:"Full-Time Intensive 38レッスン/週", type:"group", prices:[440,420,400,390], brackets:[1,12,24,36], extraPerWeek:390, commission:0.25, note:"2026年版・※コミッション率要確認・教材費$10/週自動。Smrt ESL/EAP(8週ごと開始)/IELTS/BE(4週ごと開始)/Healthはクラスオプション。手動追加費用: 医療保険$85/月・Custodianship$250" },
          "ft28":  { name:"Full-Time 28レッスン/週",           type:"group", prices:[390,370,350,340], brackets:[1,12,24,36], extraPerWeek:340, commission:0.25 },
          "pt18":  { name:"Part-Time 18レッスン/週",           type:"group", prices:[300], brackets:[1], extraPerWeek:300, commission:0.25 },
          "pl-5":   { name:"Private Lessons 5時間パック（登録費・教材費込）",   type:"fixed", fixedPrice:450,  commission:0.25, note:"登録費セレクトで「なし」を選択してください（パックに込み）" },
          "pl-10":  { name:"Private Lessons 10時間パック（登録費・教材費込）",  type:"fixed", fixedPrice:850,  commission:0.25, note:"登録費「なし」を選択" },
          "pl-20":  { name:"Private Lessons 20時間パック（登録費・教材費込）",  type:"fixed", fixedPrice:1600, commission:0.25, note:"登録費「なし」を選択" },
          "spl-5":  { name:"Semi-Private Lessons 5時間パック/人（2-3名・込み）",  type:"fixed", fixedPrice:250, commission:0.25, note:"登録費「なし」を選択" },
          "spl-10": { name:"Semi-Private Lessons 10時間パック/人（2-3名・込み）", type:"fixed", fixedPrice:450, commission:0.25, note:"登録費「なし」を選択" },
          "spl-20": { name:"Semi-Private Lessons 20時間パック/人（2-3名・込み）", type:"fixed", fixedPrice:800, commission:0.25, note:"登録費「なし」を選択" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-single":     { name:"ホームステイ 個室（ハイシーズン5/30-8/30は$330/週）", low:310, peak:330, placementFee:230 },
          "hs-single-u17": { name:"ホームステイ 個室 16-17歳（通年$380/週）",             low:380, peak:380, placementFee:230 },
          "res-shared": { name:"レジデンス 相部屋（$1,100/月・4週換算$275/週・最短1ヶ月）",   low:275,   peak:275,   placementFee:230 },
          "res-single": { name:"レジデンス 個室（$1,450/月・4週換算$362.5/週・最短1ヶ月）",  low:362.5, peak:362.5, placementFee:230 },
          "res-studio": { name:"レジデンス Studio（$2,200/月・4週換算$550/週・2名可）",      low:550,   peak:550,   placementFee:230 },
        },
        airports: { "Pick Up": 140, "Drop Off (Return)": 240 }
      },
      "online": {
        name: "CCEL Live オンライン", country: "Online", regFee: 50, peakSupp: 0,
        materialsFee: { type:"perWeek", fee:10 },
        courses: {
          "live": { name:"CCEL Live Online（グループ・90分/日 月-金）", type:"group", prices:[70], brackets:[1], extraPerWeek:70, commission:0.25, note:"$70/週+教材$10/週+登録費$50。※コミッション率要確認" },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      }
    }
  },

  // ── Canadian College (Vancouver・キャリアカレッジ) ── 2026 Fees Schedule
  canadian_college: {
    name: "Canadian College (キャリアカレッジ)",
    currency: "CAD",
    campuses: {
      "vancouver": {
        name: "Vancouver", country: "Canada", regFee: 350, peakSupp: 0,
        courses: {
          "bm-coop-dip":   { name:"Business Management & Co-op Diploma（18ヶ月・総額）",        type:"fixed", fixedPrice:16575, commission:0.25, note:"2026年版・Tuition+Exam+Book総額・登録費$350自動。開始日: 1/5, 4/6, 7/6, 10/5。※コミッション率要確認。手動追加費用: 医療保険$85/月・Custodianship$250" },
          "bm-coop-cert":  { name:"Business Management & Co-op Certificate（12ヶ月・総額）",     type:"fixed", fixedPrice:11150, commission:0.25 },
          "bm-cert":       { name:"Business Management Certificate（9ヶ月・総額）",              type:"fixed", fixedPrice:16275, commission:0.25 },
          "ib-cert":       { name:"International Business Certificate（6ヶ月・総額）",           type:"fixed", fixedPrice:11190, commission:0.25 },
          "ba-cert":       { name:"Business Administration Certificate（3ヶ月・総額）",          type:"fixed", fixedPrice:5425,  commission:0.25 },
          "trade-coop-dip":  { name:"International Trade & Co-op Diploma（24ヶ月・総額）",       type:"fixed", fixedPrice:22510, commission:0.25 },
          "trade-coop-cert": { name:"Trade Management & Co-op Certificate（12ヶ月・総額）",      type:"fixed", fixedPrice:11405, commission:0.25 },
          "trade-intense":   { name:"International Trade Training Intense Certificate（6ヶ月・総額）", type:"fixed", fixedPrice:11360, commission:0.25 },
          "fitt-cert":       { name:"FITT International Trade Certificate（3ヶ月・総額）",       type:"fixed", fixedPrice:5765,  commission:0.25 },
          "hosp-coop-dip":   { name:"Hospitality Management & Co-op Diploma（24ヶ月・総額）",    type:"fixed", fixedPrice:22720, commission:0.25 },
          "hosp-coop-cert":  { name:"Hospitality Management & Co-op Certificate（12ヶ月・総額）", type:"fixed", fixedPrice:11555, commission:0.25 },
          "hosp-ms-coop":    { name:"Hospitality Marketing & Sales with Co-op Certificate（6ヶ月・総額）", type:"fixed", fixedPrice:7035, commission:0.25 },
          "hotel-cert":      { name:"International Hotel Management Certificate（3ヶ月・総額）", type:"fixed", fixedPrice:6780,  commission:0.25 },
          "hosp-ms-cert":    { name:"Hospitality Marketing & Sales Certificate（3ヶ月・総額）",  type:"fixed", fixedPrice:6735,  commission:0.25 },
          "it-coop-dip":     { name:"Information Technology & Co-op Diploma（24ヶ月・総額）",    type:"fixed", fixedPrice:22000, commission:0.25 },
          "it-dip":          { name:"Information Technology Diploma（12ヶ月・総額）",            type:"fixed", fixedPrice:21700, commission:0.25 },
          "pm-coop-dip":     { name:"Project Management Co-op & Diploma（24ヶ月・総額）",        type:"fixed", fixedPrice:22000, commission:0.25 },
          "dm-coop-dip":     { name:"Digital Marketing & Co-op Diploma（24ヶ月・総額）",         type:"fixed", fixedPrice:22000, commission:0.25 },
          "dm-dip":          { name:"Digital Marketing Diploma（12ヶ月・総額）",                 type:"fixed", fixedPrice:21700, commission:0.25 },
          "single-fitt":     { name:"Single Course: International Trade (FITT)（3ヶ月・総額）",  type:"fixed", fixedPrice:1170, commission:0.25 },
          "single-ahlei":    { name:"Single Course: Hospitality (AHLEI)（3ヶ月・総額）",         type:"fixed", fixedPrice:1130, commission:0.25 },
          "single-other":    { name:"Single Course: その他（3ヶ月・総額）",                      type:"fixed", fixedPrice:1085, commission:0.25 },
          "esl-fti38": { name:"ESL Full-Time Intensive 38レッスン/週（登録費$180自動）", type:"group", prices:[440,420,400,390], brackets:[1,12,24,36], extraPerWeek:390, commission:0.25, regFee:180, note:"ESLの登録費は$180（本科$350と異なる・自動適用）" },
          "esl-ft28":  { name:"ESL Full-Time 28レッスン/週（登録費$180自動）",           type:"group", prices:[390,370,350,340], brackets:[1,12,24,36], extraPerWeek:340, commission:0.25, regFee:180 },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "hs-single":  { name:"ホームステイ 個室（ハイシーズン5/30-8/30は$330/週・18歳以上）", low:310, peak:330, placementFee:230 },
          "res-shared": { name:"レジデンス 相部屋（$1,100/月・4週換算$275/週・最短1ヶ月）",  low:275,   peak:275,   placementFee:230 },
          "res-single": { name:"レジデンス 個室（$1,450/月・4週換算$362.5/週・最短1ヶ月）", low:362.5, peak:362.5, placementFee:230 },
          "res-studio": { name:"レジデンス Studio（$2,200/月・4週換算$550/週・2名可）",     low:550,   peak:550,   placementFee:230 },
        },
        airports: { "Pick Up": 140, "Drop Off (Return)": 240 }
      }
    }
  },

  // ── CLLC (Halifax / Ottawa / Toronto) ── 2026 Tuition & Fees
  cllc: {
    name: "CLLC",
    currency: "CAD",
    campuses: {
      "onsite": {
        name: "Halifax / Ottawa / Toronto", country: "Canada", regFee: 200, peakSupp: 0,
        courses: {
          "intensive25": { name:"Intensive 25h/週（33レッスン）", type:"group", prices:[395,375,365,355], brackets:[1,11,22,33], extraPerWeek:355, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:10,fee:190},{maxWeeks:20,fee:380},{maxWeeks:30,fee:570},{maxWeeks:40,fee:760},{maxWeeks:999,fee:950}] },
            note:"2026年版・※コミッション率要確認・教材費$190/レベル(10週)自動加算。ボリュームディスカウント適用には開始4週前までの全額支払要。手動追加費用: 医療保険$30/週・Custodianship$140" },
          "semi15": { name:"Semi-Intensive 15h/週（20レッスン）", type:"group", prices:[265,250,245,240], brackets:[1,11,22,33], extraPerWeek:240, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:10,fee:95},{maxWeeks:20,fee:190},{maxWeeks:30,fee:285},{maxWeeks:40,fee:380},{maxWeeks:999,fee:475}] } },
          "accelerated35": { name:"Accelerated 35h/週（46レッスン）", type:"group", prices:[605], brackets:[1], extraPerWeek:605, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:10,fee:190},{maxWeeks:20,fee:380},{maxWeeks:30,fee:570},{maxWeeks:40,fee:760},{maxWeeks:999,fee:950}] },
            note:"教材費はIntensive基準+追加費用あり（要確認）" },
          "pathway1": { name:"Pathway 1（Level 6 GE・10週ブロック単位）", type:"group", prices:[395], brackets:[1], extraPerWeek:395, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:10,fee:190},{maxWeeks:20,fee:380},{maxWeeks:999,fee:570}] }, note:"10週ブロック販売" },
          "pathway2": { name:"Pathway 2（Level 7 UPP・10週ブロック単位）", type:"group", prices:[505], brackets:[1], extraPerWeek:505, commission:0.25,
            materialsFee:{ type:"bracket", brackets:[{maxWeeks:10,fee:190},{maxWeeks:20,fee:380},{maxWeeks:999,fee:570}] }, note:"10週ブロック販売" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay": { name:"ホームステイ 3食/日（$350/週・申込料$205込加算）", low:350, peak:350, placementFee:205 },
        },
        airports: { "Pick Up": 135, "Drop Off": 135 }
      }
    }
  },

  // =====================================================================
  // TLI 北京校（中国語センター）
  // 出典: TLI学费价格教材以及课程介绍.pdf（受講料一覧・2026年8月登録）
  // ※料金は「週単価」ではなく「コマ/レッスン/回」単価。週数欄には回数・コマ数を入力する。
  // ※コミッション率: 契約未確認のため 0% で計算（要確認 📝）
  // =====================================================================
  tli: {
    name: "TLI（Taipei Language Institute）北京校",
    currency: "CNY",
    campuses: {
      "beijing": {
        name: "北京（朝陽区・中日青年交流中心）", country: "China", regFee: 150, peakSupp: 0,
        courses: {
          "onsite-1to1":   { name:"マンツーマン（校内・50分/コマ）150元/コマ ※週数欄＝コマ数", type:"group", prices:[150], brackets:[1], commission:0, note:"📝コミッション率未確認のため0%で計算。教材: オリジナルテキスト130元/冊（全4冊）は教材費Add-onで追加。" },
          "onsite-small":  { name:"少人数クラス（2〜4名・校内）90元/レッスン ※週数欄＝レッスン数", type:"group", prices:[90],  brackets:[1], commission:0 },
          "onsite-group":  { name:"グループクラス（5〜10名・校内）70元/レッスン ※週数欄＝レッスン数", type:"group", prices:[70],  brackets:[1], commission:0 },
          "visit-1to1-1":  { name:"出張マンツーマン 1コマ/回（交通費込）220元/回 ※週数欄＝回数", type:"group", prices:[220], brackets:[1], commission:0 },
          "visit-1to1-2":  { name:"出張マンツーマン 2コマ/回（交通費込）350元/回 ※週数欄＝回数", type:"group", prices:[350], brackets:[1], commission:0 },
          "visit-1to1-3":  { name:"出張マンツーマン 3コマ/回（交通費込）500元/回 ※週数欄＝回数", type:"group", prices:[500], brackets:[1], commission:0 },
          "visit-small":   { name:"出張少人数クラス（2〜4名）90元/レッスン ※週数欄＝レッスン数", type:"group", prices:[90],  brackets:[1], commission:0, note:"📝交通費50元/回は含まれません。Add-on「その他（外貨建て）」で回数分を追加してください。" },
          "visit-group":   { name:"出張グループクラス（5〜10名）70元/レッスン ※週数欄＝レッスン数", type:"group", prices:[70],  brackets:[1], commission:0, note:"📝交通費50元/回は含まれません。Add-on「その他（外貨建て）」で回数分を追加してください。" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
        },
        airports: {}
      }
    }
  },
};

// 個人レッスン単価（1レッスンあたり、現地通貨）
const PRIVATE_LESSON_PRICES = {
  "tli": { "beijing": null },
  "stgiles": { "london-central":84, "brighton":63, "cambridge":76, "eastbourne":76, "london-highgate":77 },
  "lse":     { "holland-park":105 },
  "wse":     { "wimbledon":90 },
  "ih":      { "covent-garden":108 },
  "elc_brighton":   { "brighton":77 },
  "elc_chester":    { "chester":77 },
  "elc_eastbourne": { "eastbourne":72 },
  "manhattan":      { "new-york":90 },
  "nese":           { "boston":null },
  "rennert":        { "new-york":85 },
  "elc_malaysia":            { "kuala-lumpur": null },
  "languages_international": { "auckland": null },
  "cisl":                    { "san-diego": 95 },
  "inlingua_sg":             { "singapore": 108 },
  "grandline":               { "philippines": null, "online": null },
  "sslc":                    { "vancouver": 90, "victoria": 90 },
  "ccel":                    { "vancouver": null },
  "canadian_college":        { "vancouver": null },
  "cllc":                    { "onsite": null },
  "ih_bangkok":              { "bangkok": 1350 },
  "lsi_portsmouth":          { "portsmouth": 78 },
  "uci_dce":                 { "irvine": null },
  "ush":                     { "socal-la": null, "socal-sd": null, "norcal": null, "arizona": null, "florida": null, "new-york": null },
  // ── ILSC / Greystone / Junior ──
  "ilsc_australia":   { "adelaide":120, "brisbane":120, "melbourne":120, "perth":120, "sydney":120 },
  "ilsc_canada":      { "montreal":85, "toronto":90, "vancouver":90 },
  "ilsc_dublin":      { "dublin": null },
  "ilsc_delhi":       { "new-delhi": 35 },
  "ilsc_online":      { "hello-english": null, "allo-french": null },
  "greystone_australia": { "all-campuses": null },
  "greystone_canada": { "montreal": null, "toronto": null, "vancouver": null },
  "ilsc_junior_canada":    { "junior-canada": null },
  "ilsc_junior_australia": { "brisbane": null },
  // ── EC English ──
  "ec_usa":      { "boston":155, "newyork":155, "newyork30":155, "sanfrancisco":155, "sandiego":85, "losangeles":155 },
  "ec_canada":   { "montreal":155, "toronto":155, "toronto30":155, "vancouver":155, "vancouver30":155 },
  "ec_uk":       { "london":120, "london30":120, "cambridge":120, "brighton":120, "brighton30":120, "bristol":120, "manchester":120 },
  "ec_dublin":   { "dublin":125, "dublin30":125 },
  "ec_malta":    { "malta":95, "malta30":95 },
  "ec_capetown": { "capetown":75, "capetown30":75 },
  "ec_dubai":    { "dubai":75 },
  "ec_live":     { "online":70 },
};

// ここに新しい学校を追加してください ↓
// 追加方法の例：
// mynewschool: {
//   name: "My New School",
//   currency: "GBP",
//   campuses: {
//     "london": {
//       name: "London", country: "UK", regFee: 85, peakSupp: 30,
//       courses: {
//         "ge": { name:"General English", type:"group", prices:[400,370,350], brackets:[1,4,12], commission:0.25 },
//       },
//       accom: { "none": { name:"なし", low:0, peak:0 } },
//       airports: { "Heathrow":150 }
//     }
//   }
// },

// =====================================================================
// 2026-09-08 追加: WESLI / Anglo-Continental / inlingua Cheltenham
// =====================================================================

// --- 通貨 ---
CURRENCIES.wesli = "USD";
CURRENCIES.anglocontinental = "GBP";
CURRENCIES.inlingua_chelt = "GBP";

// --- 年度: inlingua Cheltenhamは2027年版パンフのみ入力済み（2026年開始日を選ぶと⚠️表示） ---
PRICE_YEARS_OVERRIDE.inlingua_chelt = { "cheltenham": [2027] };

// =====================================================================
// WESLI (Wisconsin ESL Institute) — Madison, WI, USA / 2026年版 / USD
// コミッション: NET授業料の20%（契約書一覧より自動適用）
// ⚠️ 教材費は$100-250/セッション（varies）のため自動計算対象外 → 手動で「その他Add-on」入力
// ⚠️ 宿泊セキュリティデポジット$1,000（退去後返金）・健康保険$145/月は見積対象外（note参照）
// =====================================================================
SCHOOLS.wesli = {
  name: "WESLI (Wisconsin ESL Institute)",
  currency: "USD",
  campuses: {
    "madison": {
      name: "Madison", country: "USA", regFee: 150, peakSupp: 0,
      courses: {
        "pt-select-12": { name:"Part-Time Select (12 L/W)", type:"group", prices:[305,255,245,240,230], brackets:[1,5,9,20,36], commission:0.20,
          note:"教材費$100-250/期・別途手動追加（自動計算なし）。保険$145/月・宿泊デポジット$1,000（返金制）は請求外。U18は+$75。" },
        "pt-core-20":   { name:"Part-Time Core (20 L/W)",   type:"group", prices:[510,425,410,400,385], brackets:[1,5,9,20,36], commission:0.20,
          note:"教材費$100-250/期・別途手動追加（自動計算なし）。保険$145/月・宿泊デポジット$1,000（返金制）は請求外。U18は+$75。" },
        "fulltime-24":  { name:"Full-Time (24-26 L/W)",     type:"group", prices:[660,550,535,515,500], brackets:[1,5,9,20,36], commission:0.20,
          note:"教材費$100-250/期・別途手動追加（自動計算なし）。保険$145/月・宿泊デポジット$1,000（返金制）は請求外。U18は+$75。" },
        "tt-foundations-grammar": { name:"Teacher Training: Foundations & Grammar Review (130h・5週固定)", type:"group", prices:[2995], brackets:[1], fixedWeeks:5, commission:0.20, note:"5週$2,995総額。パートタイム可（別料金）。" },
        "tt-foundational":        { name:"Teacher Training: Foundational (110h・5週固定)",                type:"group", prices:[2595], brackets:[1], fixedWeeks:5, commission:0.20, note:"5週$2,595総額。" },
        "tt-basic":               { name:"Teacher Training: Basic (90h・5週固定)",                        type:"group", prices:[2295], brackets:[1], fixedWeeks:5, commission:0.20, note:"5週$2,295総額。" },
        "exec-be-5":  { name:"Executive Business English 個人レッスン (5 L/W・追加受講)",  type:"group", prices:[575],  brackets:[1], commission:0.20, note:"既存コースへのAdd-on個人レッスン。レベル500-700対象。" },
        "exec-be-10": { name:"Executive Business English 個人レッスン (10 L/W・追加受講)", type:"group", prices:[1225], brackets:[1], commission:0.20, note:"既存コースへのAdd-on個人レッスン。レベル500-700対象。" },
      },
      accom: {
        "none":            { name:"なし", low:0, peak:0 },
        "homestay-hb":     { name:"Homestay Half-Board",            low:300, peak:300, placementFee:50, halfBoard:true },
        "homestay-sc":     { name:"Homestay Self-Catering",         low:225, peak:225, placementFee:50 },
        "homestay-u18-fb": { name:"Homestay Under 18 Full-Board",   low:340, peak:340, placementFee:50, halfBoard:true },
      },
      airports: { "Madison MSN（private）":65, "Chicago ORD（bus）":85 },
    }
  }
};
PRIVATE_LESSON_PRICES.wesli = { "madison": null };

// =====================================================================
// Anglo-Continental — Bournemouth, UK / 2026年版 / GBP
// コミッション: コース費用20%（Aviation/CELTA/FELTは15%）→ 複数パターンにつき◆ハイライト
// 料金構造:「最初N週＋追加週」型（type:"firstN"）。Enrolment fee等はコース費用に込み → regFee:0
// 宿泊ハイシーズン加算 £75/週（6/21〜8/8・成人ホームステイのみ hsSupp）
// クリスマス休校 12/19-1/3: 継続滞在はフルボード加算£70/週（自動計算なし・note参照）
// =====================================================================
SCHOOLS.anglocontinental = {
  name: "Anglo-Continental",
  currency: "GBP",
  campuses: {
    "bournemouth": {
      name: "Bournemouth（2026年版）", country: "UK", regFee: 0, peakSupp: 0,
      peakStart: "06-21", peakEnd: "08-08",
      courses: {
        "g120":  { name:"G-1.20 General English (20 L/W)", type:"firstN", firstWeeks:2, firstPrice:780,  addlPrice:300, commission:0.20, note:"2-60週。最初2週£780＋追加£300/週。" },
        "g130":  { name:"G-1.30 General English + English for Success (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1020, addlPrice:420, commission:0.20, note:"2-60週。" },
        "g120L": { name:"G-1.20L 長期割引 (20 L/W・20週以上)", type:"firstN", firstWeeks:20, firstPrice:5380, addlPrice:260, commission:0.20, note:"20-60週専用。最初20週£5,380＋追加£260/週。長期条件（休暇規定等）別途。" },
        "g130L": { name:"G-1.30L 長期割引 (30 L/W・20週以上)", type:"firstN", firstWeeks:20, firstPrice:7380, addlPrice:360, commission:0.20, note:"20-60週専用。" },
        "a130":  { name:"A-1.30 Academic Study Programme (30 L/W・20週以上)", type:"firstN", firstWeeks:20, firstPrice:7875, addlPrice:375, commission:0.20, note:"20-60週。Diploma発行（修了要件あり）。" },
        "x230":  { name:"X-2.30 IELTS Exam Practice + Intensive (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1060, addlPrice:420, commission:0.20, note:"2-20週。入学レベルA2〜。試験料別途（2025年10月〜Web公表）。" },
        "x330":  { name:"X-3.30 B2 First Exam Practice + Intensive (30 L/W・8週固定)", type:"group", prices:[3580], brackets:[1], fixedWeeks:8, commission:0.20, note:"⚠️PDF原本p.16のレイアウト錯綜あり・登録前に目視確認要。8週固定£3,580。開始日限定。" },
        "x430":  { name:"X-4.30 C1 Advanced Exam Practice + Intensive (30 L/W・8/12週)", type:"firstN", firstWeeks:8, firstPrice:3580, addlPrice:420, commission:0.20, note:"⚠️PDF原本p.16要目視確認。8週£3,580または12週£5,260のみ。開始日限定。" },
        "x530":  { name:"X-5.30 B1 Preliminary Exam Practice + Intensive (30 L/W)", type:"firstN", firstWeeks:4, firstPrice:1900, addlPrice:420, commission:0.20, note:"⚠️PDF原本p.16要目視確認。4-16週。開始日限定。" },
        "b130":  { name:"B-1.30 English for Business + Intensive (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1420, addlPrice:590, commission:0.20, note:"2-4週。18歳+・B1〜。" },
        "s530a": { name:"S-5.30A English for Medical Professionals (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1420, addlPrice:590, commission:0.20, note:"2-4週。21歳+。" },
        "s530b": { name:"S-5.30B English for Medical Students (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1420, addlPrice:590, commission:0.20, note:"2-4週。開催日限定（1・6・7・8月）。" },
        "s630":  { name:"S-6.30 English for Law (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1420, addlPrice:590, commission:0.20, note:"2-4週。18歳+。" },
        "e120":  { name:"E-1.20 Executive Mini Group (20 L/W)", type:"firstN", firstWeeks:1, firstPrice:1095, addlPrice:880,  commission:0.20, note:"21歳+。平日ランチ（講師同席）込。" },
        "e130":  { name:"E-1.30 Executive Mini Group (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:1435, addlPrice:1220, commission:0.20, note:"21歳+。" },
        "e230":  { name:"E-2.30 Executive Mini Group + 個人10 (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:1875, addlPrice:1585, commission:0.20, note:"21歳+。専門個人指導選択可。" },
        "e240":  { name:"E-2.40 Executive Mini Group + 個人10 (40 L/W)", type:"firstN", firstWeeks:1, firstPrice:2215, addlPrice:1925, commission:0.20, note:"21歳+。" },
        "e320":  { name:"E-3.20 Executive 完全個人 (20 L/W)", type:"firstN", firstWeeks:1, firstPrice:1820, addlPrice:1530, commission:0.20, note:"21歳+。" },
        "e330":  { name:"E-3.30 Executive 完全個人 (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:2500, addlPrice:2210, commission:0.20, note:"21歳+。" },
        "f120":  { name:"F-1.20 Great British Over 50s (20 L/W)", type:"firstN", firstWeeks:2, firstPrice:1240, addlPrice:535, commission:0.20, note:"2-4週。開催: 5/11-6/6・8/10-9/5のみ。遠足・アクティビティ込。同伴者Partner programme 2週£765＋£325/週（手動追加）。" },
        "t120":  { name:"T-1.20 Teacher Training (20 L/W)", type:"firstN", firstWeeks:2, firstPrice:770, addlPrice:330, commission:0.20, note:"⚠️コミッション: CELTA/FELT系は15%の可能性・契約要確認。2-4週。開催: 6/22-7/31のみ。VAT込。" },
        "v120":  { name:"V-1.20 Vacation 16-17歳 (20 L/W・1-5月)", type:"firstN", firstWeeks:2, firstPrice:1140, addlPrice:480, commission:0.20, note:"開催: 1/5-2/14・3/23-5/2。2-6週。ホームステイなしの場合ランチ代£50/週別途。" },
        "v220":  { name:"V-2.20 Vacation 16-17歳 (20 L/W・6-8月)", type:"firstN", firstWeeks:2, firstPrice:900, addlPrice:360, commission:0.20, note:"開催: 6/8-8/15。2-10週。" },
        "v430":  { name:"V-4.30 IELTS Prep Vacation 16-17歳 (30 L/W・夏)", type:"firstN", firstWeeks:2, firstPrice:1190, addlPrice:480, commission:0.20, note:"開催: 6/15-8/15。2-9週。試験料別途。" },
        "c120":  { name:"C-1.20 Young Learners 10-16歳 (20 L/W・1-5月)", type:"firstN", firstWeeks:2, firstPrice:1140, addlPrice:480, commission:0.20, note:"開催: 1/5-2/14・3/23-5/2。2-6週。10-13歳は送迎付宿泊必須。" },
        "c220":  { name:"C-2.20 Young Learners 10-16歳 (20 L/W・6-8月)", type:"firstN", firstWeeks:2, firstPrice:1210, addlPrice:515, commission:0.20, note:"開催: 6/8-8/15。2-10週。" },
      },
      accom: {
        "none":               { name:"なし", low:0, peak:0 },
        "std-1617-twin":      { name:"Standard Homestay 16-17歳 Twin（週16食）",         firstWeek:285, addlWeek:205, hsSupp:75, halfBoard:true },
        "std-18-single":      { name:"Standard Homestay 18+ Single・共用バス（週16食）", firstWeek:285, addlWeek:205, hsSupp:75, halfBoard:true },
        "std-18-privbath":    { name:"Standard Homestay 18+ Single・専用バス（週16食）", firstWeek:340, addlWeek:260, hsSupp:75, halfBoard:true },
        "exec-18":            { name:"Executive Homestay 18+ Single・専用バス",          firstWeek:400, addlWeek:320, hsSupp:75, halfBoard:true },
        "bb-18":              { name:"Bed & Breakfast Homestay 18+ Single",              firstWeek:270, addlWeek:190, hsSupp:75 },
        "yl-c120-age1013":    { name:"YL Homestay Twin（C-1.20・10-13歳・送迎込）",      firstWeek:476, addlWeek:396, halfBoard:true },
        "yl-c120-age1416":    { name:"YL Homestay Twin（C-1.20・14-16歳）",              firstWeek:380, addlWeek:300, halfBoard:true },
        "yl-c220-age1013":    { name:"YL Homestay Twin（C-2.20・10-13歳・送迎込）",      firstWeek:551, addlWeek:471, halfBoard:true },
        "yl-c220-age1416":    { name:"YL Homestay Twin（C-2.20・14-16歳）",              firstWeek:455, addlWeek:375, halfBoard:true },
        "vac-v120-twin":      { name:"Vacation Homestay Twin（V-1.20・16-17歳）",        firstWeek:380, addlWeek:300, halfBoard:true },
        "vac-v220-twin":      { name:"Vacation Homestay Twin（V-2.20/V-4.30・16-17歳）", firstWeek:410, addlWeek:330, halfBoard:true },
      },
      airports: { "Heathrow（car）":240, "Gatwick（car）":270, "London City（car）":410, "London Centre（car）":380, "Stansted（car）":355, "Luton（car）":375, "Southampton（car）":150, "Bournemouth（car）":70, "Heathrow（coach・夏季日曜のみ）":80 },
    }
  }
};
PRIVATE_LESSON_PRICES.anglocontinental = { "bournemouth": 60 };

// =====================================================================
// inlingua Cheltenham — Cheltenham, UK / ⚠️2027年版パンフ / GBP
// コミッション: 契約書本文に率の記載なし（別紙参照）→ 仮25%・要確認
// regFee £60（Registration）・宿泊手配料 £40（placementFee）
// 宿泊サマーサプリメント £25/週（7-8月・hsSupp）・特別食 £30/週
// クリスマス滞在 £75/週（12/19-1/2休校・自動計算なし・note参照）
// =====================================================================
SCHOOLS.inlingua_chelt = {
  name: "inlingua Cheltenham",
  currency: "GBP",
  campuses: {
    "cheltenham": {
      name: "Cheltenham", country: "UK", regFee: 60, peakSupp: 0,
      peakStart: "07-01", peakEnd: "08-31",
      courses: {
        "ge30": { name:"GE 30 Intensive English (30 L/W)", type:"group", prices:[455,425,395,365,335], brackets:[1,5,9,13,26], commission:0.25, note:"⚠️2027年版価格・コミッション率は契約別紙要確認（仮25%）。" },
        "ge20": { name:"GE 20 General English (20 L/W)",   type:"group", prices:[375,355,335,300,270], brackets:[1,5,9,13,26], commission:0.25, note:"⚠️2027年版価格・コミッション率要確認（仮25%）。" },
        "combo-20-5":  { name:"Combination GE20 + 個人5 (25 L/W)",  type:"group", prices:[625], brackets:[1], commission:0.25, note:"⚠️2027年版・週£625固定。コミッション率要確認。" },
        "combo-20-10": { name:"Combination GE20 + 個人10 (30 L/W)", type:"group", prices:[895], brackets:[1], commission:0.25, note:"⚠️2027年版・週£895固定。" },
        "combo-30-5":  { name:"Combination GE30 + 個人5 (35 L/W)",  type:"group", prices:[695], brackets:[1], commission:0.25, note:"⚠️2027年版・週£695固定。" },
        "combo-30-10": { name:"Combination GE30 + 個人10 (40 L/W)", type:"group", prices:[995], brackets:[1], commission:0.25, note:"⚠️2027年版・週£995固定。" },
        "cip10": { name:"CIP 10 個人レッスンパック (10回)", type:"group", prices:[545],  brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£545。時間割はフレキシブル。" },
        "cip20": { name:"CIP 20 個人レッスンパック (20回)", type:"group", prices:[975],  brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£975。" },
        "cip30": { name:"CIP 30 個人レッスンパック (30回)", type:"group", prices:[1320], brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£1,320。" },
        "scip10": { name:"SCIP 10 専門個人レッスンパック (10回)", type:"group", prices:[635],  brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£635。" },
        "scip20": { name:"SCIP 20 専門個人レッスンパック (20回)", type:"group", prices:[1085], brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£1,085。" },
        "scip30": { name:"SCIP 30 専門個人レッスンパック (30回)", type:"group", prices:[1575], brackets:[1], fixedWeeks:1, commission:0.25, note:"⚠️2027年版・パック総額£1,575。" },
        "gardens50-hs": { name:"Gardens and Culture 50+（宿泊込パッケージ・20L+遠足6/週）", type:"firstN", firstWeeks:1, firstPrice:1075, addlPrice:965, commission:0.25, note:"⚠️2027年版。1週£1,075/2週£2,040。HB Standard Homestay込 → 宿泊欄は追加不要。開催: 5/2-9/5の指定日。昼食・送迎別。" },
        "gardens50-co": { name:"Gardens and Culture 50+（コースのみ・20L+遠足6/週）",       type:"firstN", firstWeeks:1, firstPrice:850,  addlPrice:740, commission:0.25, note:"⚠️2027年版。1週£850/2週£1,590。宿泊自己手配。開催日限定。" },
        "summer-camp": { name:"Summer Camp 11-17歳（20L+活動12+遠足2/週）", type:"group", prices:[1045], brackets:[1], commission:0.25, note:"⚠️2027年版。開催: 7/5-8/16。HBホームステイ・昼食・バスパス・管理費込 → 宿泊欄/regFee追加不要（regFeeは0を手動選択）。空港送迎別（15名+グループは込）。" },
        "ssp": { name:"State School Placement 11-17歳（現地校通学）", type:"group", prices:[775,750,725,695], brackets:[1,2,12,24], commission:0.25, note:"⚠️2027年版。FBホームステイ・通学送迎込 → 宿泊欄追加不要。週775/half term 750/1 term 725/2 terms 695（週換算は目安・term区切りで要確認）。制服・termブレイク別。" },
        "holiday-camp": { name:"School Holiday Camp 11-17歳（20L+遠足2+活動4/週）", type:"group", prices:[850], brackets:[1], commission:0.25, note:"⚠️2027年版。FBホームステイ込 → 宿泊欄追加不要。最少催行4名。" },
        "volunteer": { name:"Volunteer Work Placement（GE20併用・午後）", type:"group", prices:[75], brackets:[1], commission:0.25, note:"⚠️2027年版。18歳+・B1+。GE20と同時申込必須。最大30日（6週）。" },
      },
      accom: {
        "none":       { name:"なし", low:0, peak:0 },
        "std-hb":     { name:"Standard Homestay（朝夕）",             low:225, peak:225, placementFee:40, hsSupp:25, halfBoard:true },
        "std-fb":     { name:"Full Board Homestay（3食）",            low:250, peak:250, placementFee:40, hsSupp:25, halfBoard:true },
        "exec-hb":    { name:"Executive Homestay（朝夕・専用バス）",  low:275, peak:275, placementFee:40, hsSupp:25, halfBoard:true },
        "exec-fb":    { name:"Executive Full Board（3食・専用バス）", low:300, peak:300, placementFee:40, hsSupp:25, halfBoard:true },
      },
      airports: { "Bristol BRS":175, "Birmingham BHX":175, "Heathrow LHR":225, "Gatwick LGW":260, "Stansted STN":260, "Luton LTN":225 },
    }
  }
};
PRIVATE_LESSON_PRICES.inlingua_chelt = { "cheltenham": null };

// =====================================================================
// 2026-09-08 追加: Anglo-Continental 2027年版（部分版パンフより）
// ・別キャンパス「bournemouth-2027」として2026年版と併存（開始日に応じて選択）
// ・⚠️ 本パンフ(部分版)に未収録: Club 50+ (F-1.20)・Teacher Training (T-1.20)・
//   Vacation (V-1.20/2.20/4.30)・Young Learners (C-1.20/2.20) の料金ページ → 2027年版は未登録
// ・A-1.30 Academic Study Programme は2027年版で廃止（目次にも不掲載）
// ・⚠️ 試験コース番号が2026年版から振り直し:
//     2027: X-3.30=B1 Preliminary / X-4.30=B2 First / X-5.30=C1 Advanced
//     2026: X-3.30=B2 First / X-4.30=C1 Advanced / X-5.30=B1 Preliminary
// ・Executiveは「30+ Executive Programme」に改称・最低年齢21→30歳
// ・ハイシーズン: 6/20〜8/7（2026年版は6/21〜8/8）
// ・クリスマス加算 £70/週（2027/12/25〜2028/1/3・成人ホームステイ）→ 自動計算なし・⚠️行で警告
// =====================================================================
SCHOOLS.anglocontinental.campuses["bournemouth-2027"] = {
  name: "Bournemouth（2027年版）", country: "UK", regFee: 0, peakSupp: 0,
  peakStart: "06-20", peakEnd: "08-07",
  courses: {
    "g120":  { name:"G-1.20 General English (20 L/W)", type:"firstN", firstWeeks:2, firstPrice:780,  addlPrice:300, commission:0.20, note:"2027年版。2-60週。開催: 1/4-12/24。価格は2026年版と同額。" },
    "g130":  { name:"G-1.30 General English + English for Success (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1020, addlPrice:420, commission:0.20, note:"2027年版。2-60週。価格据え置き。" },
    "g120L": { name:"G-1.20L 長期割引 (20 L/W・20週以上)", type:"firstN", firstWeeks:20, firstPrice:5380, addlPrice:260, commission:0.20, note:"2027年版。20-60週専用。価格据え置き。" },
    "g130L": { name:"G-1.30L 長期割引 (30 L/W・20週以上)", type:"firstN", firstWeeks:20, firstPrice:7380, addlPrice:360, commission:0.20, note:"2027年版。20-60週専用。価格据え置き。" },
    "x230":  { name:"X-2.30 IELTS Exam Practice + Intensive (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1100, addlPrice:430, commission:0.20, note:"2027年版・値上げ（2026: £1,060+£420）。2-20週。入学A2〜。試験料別途（2026年10月〜Web公表）。" },
    "x330":  { name:"X-3.30 B1 Preliminary Exam Practice + Intensive (30 L/W)", type:"firstN", firstWeeks:4, firstPrice:1960, addlPrice:430, commission:0.20, note:"2027年版。⚠️コース番号変更: 2026年版のX-3.30はB2 First。4-16週。入学B1〜。" },
    "x430":  { name:"X-4.30 B2 First Exam Practice + Intensive (30 L/W・8週固定)", type:"group", prices:[3680], brackets:[1], fixedWeeks:8, commission:0.20, note:"2027年版。⚠️番号変更: 2026年版のX-4.30はC1 Advanced。8週固定£3,680。入学B2〜。" },
    "x530":  { name:"X-5.30 C1 Advanced Exam Practice + Intensive (30 L/W・8/12週)", type:"firstN", firstWeeks:8, firstPrice:3680, addlPrice:430, commission:0.20, note:"2027年版。⚠️番号変更: 2026年版のX-5.30はB1 Preliminary。8週£3,680または12週£5,400のみ。" },
    "b130":  { name:"B-1.30 English for Business + Intensive (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1375, addlPrice:560, commission:0.20, note:"2027年版・値下げ（2026: £1,420+£590）→原本p.19で要念押し確認。2-4週。18歳+。専用バスルーム加算£55/週は宿泊で選択。" },
    "s530a": { name:"S-5.30A English for Medical Professionals (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1375, addlPrice:560, commission:0.20, note:"2027年版。2-4週。21歳+。" },
    "s530b": { name:"S-5.30B English for Medical Students (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1375, addlPrice:560, commission:0.20, note:"2027年版。2-4週。開催日限定。" },
    "s630":  { name:"S-6.30 English for Law (30 L/W)", type:"firstN", firstWeeks:2, firstPrice:1375, addlPrice:560, commission:0.20, note:"2027年版。2-4週。18歳+。" },
    "e120":  { name:"E-1.20 30+ Executive Mini Group (20 L/W)", type:"firstN", firstWeeks:1, firstPrice:1100, addlPrice:880,  commission:0.20, note:"2027年版。⚠️最低年齢が30歳に変更（2026年版は21歳）。平日ランチ（講師同席）込。" },
    "e130":  { name:"E-1.30 30+ Executive Mini Group (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:1440, addlPrice:1220, commission:0.20, note:"2027年版。最低年齢30歳。" },
    "e230":  { name:"E-2.30 30+ Executive Mini Group + 個人10 (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:1840, addlPrice:1540, commission:0.20, note:"2027年版・改定（2026: £1,875+£1,585）。最低年齢30歳。専門個人指導選択可。" },
    "e240":  { name:"E-2.40 30+ Executive Mini Group + 個人10 (40 L/W)", type:"firstN", firstWeeks:1, firstPrice:2180, addlPrice:1880, commission:0.20, note:"2027年版・改定（2026: £2,215+£1,925）。最低年齢30歳。" },
    "e320":  { name:"E-3.20 30+ Executive 完全個人 (20 L/W)", type:"firstN", firstWeeks:1, firstPrice:1830, addlPrice:1530, commission:0.20, note:"2027年版。最低年齢30歳。" },
    "e330":  { name:"E-3.30 30+ Executive 完全個人 (30 L/W)", type:"firstN", firstWeeks:1, firstPrice:2510, addlPrice:2210, commission:0.20, note:"2027年版・改定（2026: £2,500+£2,210）。最低年齢30歳。" },
  },
  accom: {
    "none":            { name:"なし", low:0, peak:0 },
    "std-1617-twin":   { name:"Standard Homestay 16-17歳 Twin（週16食）",         firstWeek:285, addlWeek:205, hsSupp:75, halfBoard:true },
    "std-18-single":   { name:"Standard Homestay 18+ Single・共用バス（週16食）", firstWeek:285, addlWeek:205, hsSupp:75, halfBoard:true },
    "std-18-privbath": { name:"Standard Homestay 18+ Single・専用バス（週16食）", firstWeek:340, addlWeek:260, hsSupp:75, halfBoard:true },
    "yl-c120-age1013": { name:"YL Homestay Twin（C-1.20・10-13歳・送迎込）⚠️2027年版のC-1.20コース料金は未登録", firstWeek:498, addlWeek:418, halfBoard:true },
    "yl-c120-age1416": { name:"YL Homestay Twin（C-1.20・14-16歳・送迎は+£108/週）", firstWeek:390, addlWeek:310, halfBoard:true },
    "yl-c220-age1013": { name:"YL Homestay Twin（C-2.20・10-13歳・送迎込）⚠️2027年版のC-2.20コース料金は未登録", firstWeek:573, addlWeek:493, halfBoard:true },
    "yl-c220-age1416": { name:"YL Homestay Twin（C-2.20・14-16歳・送迎は+£108/週）", firstWeek:465, addlWeek:385, halfBoard:true },
    "vac-v120-twin":   { name:"Vacation Homestay Twin（V-1.20・16-17歳）⚠️2027年版のV系コース料金は未登録", firstWeek:390, addlWeek:310, halfBoard:true },
    "vac-v220-twin":   { name:"Vacation Homestay Twin（V-2.20/V-4.30・16-17歳）",  firstWeek:420, addlWeek:340, halfBoard:true },
  },
  airports: { "Heathrow（car）":240, "Gatwick（car）":270, "London City（car）":395, "London Centre（car）":390, "Stansted（car）":370, "Luton（car）":370, "Southampton（car）":150, "Bournemouth（car）":70, "Heathrow（coach・夏季日曜のみ）":80, "UM同伴チェックインサービス":95 },
};
PRIVATE_LESSON_PRICES.anglocontinental["bournemouth-2027"] = 60;
PRICE_YEARS_OVERRIDE.anglocontinental = { "bournemouth": [2026], "bournemouth-2027": [2027] };

// =====================================================================
// 2026-10-29 追加①: ELS Malaysia（2026年版・MYR）/ CCEL 2027年版
// =====================================================================
(function(){
  // ---- ELS Malaysia ----------------------------------------------------
  // 料金は「1セッション=4週（1ヶ月）」単位（type:"session"）。週数は4の倍数で入力。
  // 登録費（Registration）はregFee、Placement Testはコース内の一回払い項目。
  // ⚠️コミッション率未確認のため0%で計算（粗利は過小側）。
  const CM = 0; // コミッション（要確認）
  const SS_KL  = "開始日（KL）: 1/5, 2/3, 3/2, 4/6, 5/4, 6/2, 6/29, 7/27, 9/1, 9/28, 10/26, 11/23";
  const SS_UNI = "開始日（UPM/UTM）: 1/5, 2/23, 3/24, 4/20, 5/25, 6/22, 7/27, 8/24, 9/28, 10/26, 11/23";
  const SS_GEP = "開始日（GEP）: 6/29, 7/27, 9/1, 9/28, 10/26, 11/23";
  const SST = "授業料等はSST 6%込（教材費を除く）";
  const ciepIntl = (ss)=>({ name:"CIEP 集中英語（留学生・国際料金）1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
    items:[{label:"Placement Test",fee:212,per:"once"},{label:"Tuition",fee:3551,per:"session",comm:true},{label:"Assessment and Resource",fee:212,per:"session"},{label:"Books and Materials",fee:200,per:"session"}],
    note:`2026年版（2025/12/1〜）。1セッションRM3,963＋申込時RM742（登録530＋Placement 212）。${SST}。${ss}。📝コミッション率未確認のため0%で計算。` });
  const siepIntl = (ss)=>({ name:"SIEP 準集中英語（留学生）1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
    items:[{label:"Placement Test",fee:212,per:"once"},{label:"Tuition",fee:1696,per:"session",comm:true},{label:"Books and Materials",fee:100,per:"session"}],
    note:`2026年版。1セッションRM1,796。${SST}。${ss}` });
  const siepCls = (ss)=>({ name:"SIEP + Customised Learning Support（留学生）1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
    items:[{label:"Placement Test",fee:212,per:"once"},{label:"Tuition",fee:1696,per:"session",comm:true},{label:"Customised Learning Support",fee:477,per:"session",comm:true},{label:"Books and Materials",fee:100,per:"session"}],
    note:`2026年版。PDF記載の合計RM2,273（=1,796＋CLS RM477）。${ss}` });
  const ciepMy = (ss)=>({ name:"CIEP（マレーシア国籍者料金）※マレーシア人専用", type:"session", sessionWeeks:4, commission:CM, regFee:300,
    items:[{label:"Placement Test",fee:200,per:"once"},{label:"Tuition",fee:2250,per:"session",comm:true},{label:"Assessment and Resource",fee:200,per:"session"},{label:"Books and Materials",fee:200,per:"session"}],
    note:`⚠️マレーシア国籍者（MyKad保持者）専用料金。登録費RM300。${ss}` });
  const ciepVisa = (ss)=>({ name:"CIEP 学生ビザ申請者（ELS経由ビザ）最低4セッション=16週", type:"session", sessionWeeks:4, minSessions:4, commission:CM,
    items:[{label:"Visa Processing",fee:636,per:"once"},{label:"Airport Clearance and Pickup",fee:424,per:"once"},{label:"EMGS Fee（学生ビザ・ELS経由で支払い）",fee:1652,per:"once"},{label:"Placement Test",fee:212,per:"once"},
           {label:"Tuition",fee:3392,per:"session",comm:true},{label:"Assessment and Resource（最初の4ヶ月分のみ）",fee:212,per:"session",maxSessions:4},{label:"Books and Materials",fee:200,per:"session"}],
    note:`2026年版。4ヶ月パッケージRM15,428＋申込時RM1,590＋EMGS RM1,652。追加1ヶ月RM3,592（授業料3,392＋教材200）。18〜44歳・高卒以上。${ss}` });

  SCHOOLS.els_malaysia = {
    name: "ELS Language Centres Malaysia",
    currency: "MYR",
    campuses: {
      "kuala-lumpur": {
        name: "ELS Kuala Lumpur", country: "Malaysia", regFee: 530, peakSupp: 0,
        courses: {
          "ciep":      ciepIntl(SS_KL),
          "siep":      siepIntl(SS_KL),
          "siep-cls":  siepCls(SS_KL),
          "gep": { name:"GEP General English（留学生）1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
            items:[{label:"Placement Test",fee:212,per:"once"},{label:"Tuition",fee:2862,per:"session",comm:true},{label:"Books and Materials",fee:100,per:"session"}],
            note:`2026年版（2026/3/11〜）。1セッションRM2,962。${SST}。${SS_GEP}` },
          "ciep-visa": ciepVisa(SS_KL),
          "gep-visa": { name:"GEP 学生ビザ申請者（ELS経由ビザ）最低4セッション=16週", type:"session", sessionWeeks:4, minSessions:4, commission:CM,
            items:[{label:"Visa Processing",fee:636,per:"once"},{label:"Airport Clearance and Pickup",fee:424,per:"once"},{label:"EMGS Fee（学生ビザ・ELS経由で支払い）",fee:1652,per:"once"},{label:"Placement Test",fee:212,per:"once"},
                   {label:"Tuition",fee:2862,per:"session",comm:true},{label:"Books and Materials",fee:100,per:"session"}],
            note:`2026年版（2026/3/11〜）。4ヶ月RM12,060＋申込時RM1,590＋EMGS RM1,652。追加1ヶ月RM2,962。${SS_GEP}` },
          "hep-intensive": { name:"Holiday English Programme Option 1 Intensive（6h/日・4週パッケージ）", type:"session", sessionWeeks:4, commission:CM, regFee:0,
            items:[{label:"HEP Intensive 4週パッケージ（登録・Placement・授業料・教材・週末遠足込）",fee:5553,per:"session",comm:true}],
            note:"2026年版。RM5,553/4週（約USD1,420）。宿泊別。開始日: 6/29, 7/27, 9/1, 11/23のみ（席数限定）。" },
          "hep-general": { name:"Holiday English Programme Option 2 General（4h/日・4週パッケージ）", type:"session", sessionWeeks:4, commission:CM, regFee:0,
            items:[{label:"HEP General 4週パッケージ（登録・Placement・授業料・教材・週末遠足込）",fee:4552,per:"session",comm:true}],
            note:"2026年版。RM4,552/4週（約USD1,170）。宿泊別。開始日: 6/29, 7/27, 9/1, 11/23のみ。" },
          "ciep-my": ciepMy(SS_KL),
          "gep-my": { name:"GEP（マレーシア国籍者料金）※マレーシア人専用", type:"session", sessionWeeks:4, commission:CM, regFee:300,
            items:[{label:"Placement Test",fee:200,per:"once"},{label:"Tuition",fee:1750,per:"session",comm:true},{label:"Books and Materials",fee:100,per:"session"}],
            note:`⚠️マレーシア国籍者専用（2026/4/9〜）。${SS_GEP}` },
          "ciep-utm-kl": { name:"CIEP UTM在籍学生専用 @ELS KL（4ヶ月パッケージ）", type:"session", sessionWeeks:16, commission:CM, regFee:0,
            items:[{label:"Placement Test",fee:212,per:"once"},{label:"Assessment and Resource",fee:848,per:"session"},{label:"Tuition",fee:11872,per:"session",comm:true},{label:"Books and Materials",fee:800,per:"session"}],
            note:"⚠️UTM（マレーシア工科大学）在籍学生専用料金。4ヶ月RM13,520＋Placement RM212。" },
        },
        accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
        airports: {}
      },
      "upm": {
        name: "ELS @ UPM（Serdang）", country: "Malaysia", regFee: 530, peakSupp: 0,
        courses: {
          "ciep":     ciepIntl(SS_UNI),
          "siep":     siepIntl(SS_UNI),
          "siep-cls": siepCls(SS_UNI),
          "ciep-my":  ciepMy(SS_UNI),
          "ciep-upm-sem": { name:"CIEP UPM在籍学生専用（1セメスター）", type:"session", sessionWeeks:16, commission:CM, regFee:0,
            items:[{label:"Placement Test",fee:212,per:"once"},{label:"Assessment and Resource",fee:848,per:"session"},{label:"Tuition",fee:10812,per:"session",comm:true},{label:"Books and Materials",fee:800,per:"session"}],
            note:"⚠️UPM在籍学生専用（2025/9/23〜）。1セメスターRM12,460＋Placement RM212。支払先UPMET（Flywire別）。" },
        },
        accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
        airports: {}
      },
      "utm-johor": {
        name: "ELS @ UTM（Johor）", country: "Malaysia", regFee: 530, peakSupp: 0,
        courses: {
          "ciep":      ciepIntl(SS_UNI),
          "siep":      siepIntl(SS_UNI),
          "siep-cls":  siepCls(SS_UNI),
          "ciep-visa": ciepVisa(SS_UNI),
          "ciep-my":   ciepMy(SS_UNI),
          "ciep-utm-sem": { name:"CIEP UTM在籍学生専用（1セメスター）", type:"session", sessionWeeks:16, commission:CM, regFee:0,
            items:[{label:"Placement Test",fee:212,per:"once"},{label:"Assessment and Resource",fee:848,per:"session"},{label:"Tuition",fee:10812,per:"session",comm:true},{label:"Books and Materials",fee:800,per:"session"}],
            note:"⚠️UTM在籍学生専用。1セメスターRM12,460＋Placement RM212。" },
        },
        accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
        airports: {}
      },
      "online": {
        name: "ELS Online Centre（オンライン）", country: "Online", regFee: 500, peakSupp: 0,
        courses: {
          "ciep-online": { name:"CIEP Online 1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
            items:[{label:"Placement Test",fee:200,per:"once"},{label:"Session Fee",fee:2200,per:"session",comm:true},{label:"Digital Resources",fee:200,per:"session"},{label:"Assessment",fee:100,per:"session"}],
            note:"2026年版。1セッションRM2,500＋申込時RM700（登録500＋Placement 200）。開始日: 1/5, 2/3, 3/2, 4/6, 5/4, 6/2, 6/29, 7/27, 9/1, 9/28, 10/26, 11/23" },
          "siep-online": { name:"SIEP Online 1セッション=4週", type:"session", sessionWeeks:4, commission:CM,
            items:[{label:"Placement Test",fee:200,per:"once"},{label:"Session Fee",fee:900,per:"session",comm:true},{label:"Digital Resources",fee:100,per:"session"},{label:"Assessment",fee:50,per:"session"}],
            note:"2026年版。1セッションRM1,050。⚠️PDFに「Total 1,55…」と途切れた記載あり（Customised Learning Support付の合計と思われる）→ 必要時はELSに確認。" },
        },
        accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
        airports: {}
      }
    }
  };
  CURRENCIES.els_malaysia = "MYR";
  PRIVATE_LESSON_PRICES.els_malaysia = { "kuala-lumpur":null, "upm":null, "utm-johor":null, "online":null };

  // ---- CCEL 2027年版（2027年申込分）---------------------------------------
  // 2026年版キャンパスと併存。ハイシーズン（ホームステイ）: 2027/5/29〜8/29（滞在日ベース）
  SCHOOLS.ccel.campuses["vancouver-2027"] = {
    name: "Vancouver（2027年版）", country: "Canada", regFee: 180, peakSupp: 0,
    accomPeakStart: "05-29", accomPeakEnd: "08-29",
    materialsFee: { type:"perWeek", fee:10 },
    courses: {
      "fti38": { name:"Full-Time Intensive 38レッスン/週", type:"group", prices:[480,460,440,420], brackets:[1,12,24,36], extraPerWeek:420, commission:0.25, note:"2027年版（2027年申込分）・値上げ（2026: $440〜）。※コミッション率要確認。教材費$10/週自動。Smrt ESL/EAP(8週ごと)/IELTS/BE(4週ごと)/Health & Wellnessはクラスオプション。手動追加: 医療保険$85/月・Custodianship$250" },
      "ft28":  { name:"Full-Time 28レッスン/週",           type:"group", prices:[430,410,390,370], brackets:[1,12,24,36], extraPerWeek:370, commission:0.25, note:"2027年版・値上げ（2026: $390〜）" },
      "pt18":  { name:"Part-Time 18レッスン/週",           type:"group", prices:[330], brackets:[1], extraPerWeek:330, commission:0.25, note:"2027年版（2026: $300）" },
      "pl-5":   { name:"Private Lessons 5時間パック（登録費・教材費込）",   type:"fixed", fixedPrice:450,  commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0}, note:"2027年版・据え置き。申込料・教材費込" },
      "pl-10":  { name:"Private Lessons 10時間パック（登録費・教材費込）",  type:"fixed", fixedPrice:850,  commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0} },
      "pl-20":  { name:"Private Lessons 20時間パック（登録費・教材費込）",  type:"fixed", fixedPrice:1600, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0} },
      "spl-5":  { name:"Semi-Private Lessons 5時間パック/人（2-3名・込み）",  type:"fixed", fixedPrice:250, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0} },
      "spl-10": { name:"Semi-Private Lessons 10時間パック/人（2-3名・込み）", type:"fixed", fixedPrice:450, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0} },
      "spl-20": { name:"Semi-Private Lessons 20時間パック/人（2-3名・込み）", type:"fixed", fixedPrice:800, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0} },
    },
    accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs-single":     { name:"ホームステイ 個室・共用バス（通常$320/週・ハイ5/29-8/29 $340/週）", low:320, peak:340, placementFee:230 },
      "hs-single-u17": { name:"ホームステイ 個室 16-17歳（通年$390/週・3食）",                 low:390, peak:390, placementFee:230 },
      "res-shared": { name:"レジデンス 相部屋（$1,100/月・最短1〜最長3ヶ月・2027年3月末まで）",       perMonth:1100, minMonths:1, maxMonths:3, placementFee:230 },
      "res-single": { name:"レジデンス 個室（$1,450/月・最短1〜最長3ヶ月・2027年3月末まで）",         perMonth:1450, minMonths:1, maxMonths:3, placementFee:230 },
      "res-studio": { name:"レジデンス Studio 2名可（$2,200/月・最短1〜最長3ヶ月・2027年3月末まで）", perMonth:2200, minMonths:1, maxMonths:3, placementFee:230 },
    },
    airports: { "Pick Up": 140, "Drop Off (Return)": 240 }
  };
  SCHOOLS.ccel.campuses["online-2027"] = {
    name: "CCEL Live オンライン（2027年版）", country: "Online", regFee: 50, peakSupp: 0,
    materialsFee: { type:"perWeek", fee:10 },
    courses: {
      "live": { name:"CCEL Live Online（グループ・90分/日 月-金）", type:"group", prices:[70], brackets:[1], extraPerWeek:70, commission:0.25, note:"2027年版・据え置き。$70/週+教材$10/週+申込料$50。※コミッション率要確認" },
    },
    accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } },
    airports: {}
  };
  // 2026年版のホームステイ・ハイシーズン（5/30〜8/30）を宿泊計算に反映
  SCHOOLS.ccel.campuses["vancouver"].accomPeakStart = "05-30";
  SCHOOLS.ccel.campuses["vancouver"].accomPeakEnd   = "08-30";
  if (SCHOOLS.canadian_college?.campuses?.vancouver) {
    SCHOOLS.canadian_college.campuses.vancouver.accomPeakStart = "05-30";
    SCHOOLS.canadian_college.campuses.vancouver.accomPeakEnd   = "08-30";
  }
  PRIVATE_LESSON_PRICES.ccel["vancouver-2027"] = null;
  PRIVATE_LESSON_PRICES.ccel["online-2027"] = null;
  PRICE_YEARS_OVERRIDE.ccel = { "vancouver":[2026], "online":[2026], "vancouver-2027":[2027], "online-2027":[2027] };
})();

// =====================================================================
// 2026-10-29 追加②: ILSC 2027年版 / ILSC・Greystone Canada Q4 2026日本向け特別価格 /
//   CISL 2027年版 / LSE追加コース / UCI諸費用 / IH Paris(Les Ateliers FL) / KAPITO 2027 /
//   BEI Houston / Duke Language School（Bangkok）
// =====================================================================
(function(){
  // 教材費ブラケット生成: 1-4週=first、5週以降=週単価×週数（上限cap）
  const matBr = (first, perWk, cap, maxW=60) => {
    const b=[{maxWeeks:4, fee:first}];
    for (let w=5; w<=maxW; w++) b.push({maxWeeks:w, fee:Math.min(perWk*w, cap)});
    b.push({maxWeeks:999, fee:cap});
    return { type:"bracket", brackets:b };
  };
  const H = (o)=>Object.assign({ placementFee:0 }, o);

  // ================= ILSC Australia 2027（AUD）=================
  const auCourses = (withAft)=>{
    const c = {
      "ft-am":  { name:"Full-Time Morning FT AM (24L・20h/週) GE/EAP/IELTS/Business等", type:"group", prices:[470,450,430], brackets:[1,13,26], commission:0.25, note:"2027年版（2027年申込分）。週単価は1-12週/13-25週/26週+。登録費$250(非返金)・教材費1-4週$60/5週+$15/週(上限$450)。U18は$175別途。" },
      "ft-aft": { name:"Full-Time Afternoon FT AFT (24L・20h/週 13:15-17:15)", type:"group", prices:[390], brackets:[1], commission:0.25, note:"2027年版。⚠️2026年版ではBrisbane/Melbourne/Sydneyのみ開講 → 他キャンパスは開講要確認" },
      "ft-pm":  { name:"Full-Time Evening FT PM (24L・20h/週 17:30-21:30)", type:"group", prices:[390], brackets:[1], commission:0.25 },
      "pt-am":  { name:"Part-Time Morning PT AM (14.5L・12h/週 月-水)", type:"group", prices:[410], brackets:[1], commission:0.25 },
      "pt-pm":  { name:"Part-Time Evening PT PM (14.5L・12h/週 月-水)", type:"group", prices:[380], brackets:[1], commission:0.25 },
      "cambridge-mastery": { name:"Cambridge B2 First / C1 Advanced Mastery (FT AM・10-12週)", type:"group", prices:[470,450,430], brackets:[1,13,26], commission:0.25,
        addFees:[{label:"Cambridge 試験料＋教材費（Exam & material fees）",fee:220}], note:"2027年版。B2 First: Brisbaneのみ（3/23, 7/13, 10/5開始）、C1 Advanced: Sydneyのみ（3/23, 10/5開始）。PDF上は試験料$400・教材$120とも記載あり→合計額は要確認" },
      "tutoring-private": { name:"Tutoring Private (個人レッスン・2週〜)", type:"1to1", pricePerHour:120, commission:0.25 },
      "tutoring-semi":    { name:"Tutoring Semi-Private (1人あたり・2週〜)", type:"1to1", pricePerHour:70, commission:0.25 },
    };
    return c;
  };
  const auHs = (a18,u18)=>({
    "homestay-18":  { name:`Homestay Half board・昼食なし (18+) ※4週(28日)〜 $${a18}/週`, low:a18, peak:a18, placementFee:370, halfBoard:true },
    "homestay-u18": { name:`Homestay Half board・昼食なし (U18) ※4週〜 $${u18}/週（U18サービス料$175別途）`, low:u18, peak:u18, placementFee:370, halfBoard:true },
  });
  const auRes = (nm,p)=>({ name:`${nm}（2-12週$${p[0]}/13-39週$${p[1]}/40週+$${p[2]}）`, tiers:{brackets:[1,13,40],prices:p}, placementFee:370 });
  const auMat = matBr(60,15,450);
  const auBase = (name)=>({ name:`${name}（2027年版）`, country:"Australia", regFee:250, peakSupp:0, materialsFee:auMat, courses:auCourses(), airports:{ "空港送迎（片道）":200, "Gold Coast空港（片道）":225 } });
  const ilscAu = SCHOOLS.ilsc_australia.campuses;
  ilscAu["adelaide-2027"]  = Object.assign(auBase("Adelaide"),  { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, auHs(400,425)) });
  ilscAu["perth-2027"]     = Object.assign(auBase("Perth"),     { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, auHs(410,435), { "res-4bed": auRes("4-Bed Shared Apartment 相部屋バス By Campus Perth",[364,322,315]) }) });
  ilscAu["brisbane-2027"]  = Object.assign(auBase("Brisbane"),  { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, auHs(415,440), {
    "res-cbd-single": auRes("5-Bedroom CBD Single 相部屋バス By Student One",[553,469,427]),
    "res-twin":       auRes("Twin Shared Apartment 相部屋バス By Student One",[406,378,343]) }) });
  ilscAu["melbourne-2027"] = Object.assign(auBase("Melbourne"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, auHs(430,455), {
    "res-studio":     auRes("Studio Single ensuite By Campus Melbourne",[497,462,385]),
    "res-iglu-cbd":   auRes("6-Bedroom CBD Single ensuite By Iglu",[623,588,546]),
    "res-carlton-en": auRes("6-Bedroom Carlton Single ensuite By Scape",[609,560,539]),
    "res-carlton-sh": auRes("6-Bedroom Carlton Single 相部屋バス By Scape",[574,518,483]) }) });
  ilscAu["sydney-2027"]    = Object.assign(auBase("Sydney"),    { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, auHs(430,455), {
    "res-chatswood":  auRes("5-Bedroom Chatswood Single ensuite By Iglu",[700,679,616]),
    "res-twin-scape": auRes("Large Twin Shared Apartment Sydney Central 相部屋バス By Scape",[567,532,497]) }) });

  // ================= ILSC Canada 2027（CAD）=================
  const caMat = matBr(60,15,450);
  const caHs = {
    "homestay-fb-18":  { name:"Homestay Full board 3食 (18+)（ハイ5/22-9/11）",  low:365, peak:405, placementFee:250, halfBoard:true },
    "homestay-hb-18":  { name:"Homestay Half board 2食 (18+)（ハイ5/22-9/11）",  low:340, peak:380, placementFee:250, halfBoard:true },
    "homestay-fb-u18": { name:"Homestay Full board 3食 (U18)",                   low:395, peak:435, placementFee:250, halfBoard:true },
    "homestay-hb-u18": { name:"Homestay Half board 2食 (U18)",                   low:370, peak:410, placementFee:250, halfBoard:true },
  };
  const caRes = (nm,w,l)=>({ name:`${nm}（$${w}/週・26週+$${l}・夏期+$42/週）`, tiers:{brackets:[1,26],prices:[w,l]}, hsSupp:42, placementFee:250 });
  const caCourses = (city)=>{
    const tv = city!=="montreal";
    const c = {
      "fti":   { name:`Full-Time Intensive FTI (30L/週)${city==="montreal"?"（英語/フランス語）":""}`, type:"group", prices:[490,470,460], brackets:[1,13,26], commission:0.25, note:"2027年版（2027年申込分）。1-12週/13-25週/26週+。登録費$220(非返金)・教材費1-4週$60/5週+$15/週(上限$450)。Volunteer Experienceはサービス料$825別途（Montréal/Toronto）。学生ビザ(PAL)はToronto/Vancouverで$750（Allocation $530＋登録$220）先払い" },
      "ft-am": { name:"Full-Time Morning FT AM (24L/週)", type:"group", prices:[440,420,410], brackets:[1,13,26], commission:0.25 },
      "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)", type:"group", prices:[370], brackets:[1], commission:0.25 },
      "pt-am": { name:"Part-Time Morning PT AM (17L/週)", type:"group", prices:[330], brackets:[1], commission:0.25 },
      "pt-aft":{ name:"Part-Time Afternoon PT AFT (15L/週 月-水)", type:"group", prices:[210], brackets:[1], commission:0.25 },
      "tutor-ge-1":  { name:"Private Tutoring 一般英語/仏語 1名", type:"1to1", pricePerHour: tv?90:85, commission:0.25, note:"5〜30時間/週" },
      "tutor-ge-2":  { name:"Private Tutoring 一般英語/仏語 2名以上（1人あたり）", type:"1to1", pricePerHour: tv?60:55, commission:0.25 },
      "tutor-sp-1":  { name:"Private Tutoring 専門英語/仏語 1名", type:"1to1", pricePerHour: tv?105:100, commission:0.25 },
      "tutor-sp-2":  { name:"Private Tutoring 専門英語/仏語 2名以上（1人あたり）", type:"1to1", pricePerHour: tv?85:80, commission:0.25 },
      "exec-be-1":   { name:"Executive Business English 個人（週単位）", type:"group", prices:[tv?1700:1650], brackets:[1], commission:0.25, note:"2027年版。教材費・登録費は通常どおり加算（要確認）" },
      "exec-be-sg":  { name:"Executive Business English カスタマイズ少人数（週単位）", type:"group", prices:[tv?1300:1250], brackets:[1], commission:0.25 },
    };
    if (tv) c["ft-am30"] = { name:"Full-Time Morning ILSC 30Plus FT AM30+ (24L+活動2/週)", type:"group", prices:[490,470,460], brackets:[1,13,26], commission:0.25, note:"30歳以上。開講期間: 2027/1/1-6/18、9/13-2028/6/16（夏期休止）" };
    if (city==="toronto") {
      c["hs-fasttrack"]  = { name:"ILSC High School: Fast Track to Higher Education (32週固定)", type:"group", prices:[14190], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 }, note:"2027年版。Torontoのみ" };
      c["hs-foundation"] = { name:"ILSC High School: Foundation Year (40週固定)", type:"group", prices:[18500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 } };
    }
    return c;
  };
  const caBase = (city, name)=>({ name:`${name}（2027年版）`, country:"Canada", regFee:220, peakSupp:0, peakStart:"05-22", peakEnd:"09-11", materialsFee:caMat, courses:caCourses(city), airports:{ "空港送迎（片道）":135, "空港送迎（往復）":270 } });
  const ilscCa = SCHOOLS.ilsc_canada.campuses;
  ilscCa["montreal-2027"]  = Object.assign(caBase("montreal","Montréal"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, caHs, { "res-lamarq": caRes("La Marq Single 相部屋バス",490,476) }) });
  ilscCa["toronto-2027"]   = Object.assign(caBase("toronto","Toronto"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, caHs, {
    "res-harrington-eco": caRes("Harrington Economy Single 相部屋バス",406,392),
    "res-harrington":     caRes("Harrington Single 相部屋バス",462,448),
    "res-harrington-en":  caRes("Harrington Ensuite Single 専用バス",511,497),
    "res-maddox":         caRes("Maddox Sherbourne Single 相部屋バス",476,462),
    "res-replin-upper-sh":caRes("Replin Co-Living 女性専用 Single Upper 相部屋バス",420,406),
    "res-replin-lower":   caRes("Replin Co-Living 女性専用 Single Lower ensuite",469,455),
    "res-replin-upper":   caRes("Replin Co-Living 女性専用 Single Upper ensuite",504,490),
    "res-elm-shared":     caRes("The Elm & The Ledbury Shared Room 相部屋バス",413,399),
    "res-elm-flex":       caRes("The Elm & The Ledbury Premium Single Flex",525,511),
    "res-elm-single":     caRes("The Elm & The Ledbury Single 相部屋バス",581,567),
    "res-elm-private":    caRes("The Elm & The Ledbury Single 専用バス",637,623),
    "res-parker-shared":  caRes("The Parker Shared Room 相部屋バス",399,385),
    "res-parker-flex":    caRes("The Parker Premium Single Flex",504,490),
    "res-parker-single":  caRes("The Parker Single 相部屋バス",546,532),
    "res-parker-private": caRes("The Parker Single 専用バス",616,602) }) });
  ilscCa["vancouver-2027"] = Object.assign(caBase("vancouver","Vancouver"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, caHs, {
    "res-apt-studio":     caRes("APT Living Private Studio 専用バス",595,581),
    "res-meadow-shared":  caRes("Meadow Co-Living 女性専用可 Shared room",322,308),
    "res-meadow-single":  caRes("Meadow Co-Living Single room 相部屋バス",483,469),
    "res-meadow-ensuite": caRes("Meadow Co-Living Single ensuite",525,511),
    "res-grant-shared":   caRes("Grant Co-Living Shared room",322,308),
    "res-grant-single":   caRes("Grant Co-Living Single room 相部屋バス",483,469),
    "res-grant-ensuite":  caRes("Grant Co-Living Single ensuite",525,511) }) });
  // 2026年版キャンパスに宿泊ハイシーズン（2026: 5/16〜9/6）は既存peakStartで反映済み

  // ================= ILSC Dublin 2027（EUR）=================
  SCHOOLS.ilsc_dublin.campuses["dublin-2027"] = {
    name: "Dublin（2027年版）", country: "Ireland", regFee: 75, peakSupp: 0,
    peakStart: "06-12", peakEnd: "08-15",
    materialsFee: matBr(20,5,120),
    courses: {
      "dublin-exp": { name:"NEW Dublin Experience (30L・25h/週・最大10週)", type:"group", prices:[410,380], brackets:[1,13], commission:0.25, note:"2027年版。開始日6/29〜9/4の月曜のみ・最大10週。午後学習2回/週" },
      "30plus":     { name:"NEW ILSC 30Plus (30L・25h/週)", type:"group", prices:[410], brackets:[1], commission:0.25, note:"2027年版。一部遠足は入場料別途" },
      "ft-am": { name:"General English Full-Time Morning FT AM (22.5L・19h/週)", type:"group", prices:[370,340,310], brackets:[1,13,26], commission:0.25, note:"2027年版。登録費€75・教材費1-4週€20/5週+€5/週(上限€120)。非EU保険€125・TIE€130・IELTS€235は必要に応じ別途" },
      "st-am": { name:"General English Standard Morning ST AM (18L・15h/週 月-木)", type:"group", prices:[310,280,250], brackets:[1,13,26], commission:0.25 },
      "st-aft":{ name:"General English Standard Afternoon ST AFT (18L・15h/週 月-木)", type:"group", prices:[235], brackets:[1], commission:0.25 },
      "sw-am": { name:"Study & Work 25週 Standard Morning + 8週休暇（パッケージ）", type:"group", prices:[6000], brackets:[1], fixedWeeks:33, commission:0.25,
        addFees:[{label:"保険（33週Study & Work・非EU必須）",fee:125},{label:"Learner Protection Fee",fee:40}], note:"2027年版。授業料+TIE試験料込。非EU/EEA・25週以上対象" },
      "sw-aft":{ name:"Study & Work 25週 Standard Afternoon + 8週休暇（パッケージ）", type:"group", prices:[5750], brackets:[1], fixedWeeks:33, commission:0.25,
        addFees:[{label:"保険（33週Study & Work・非EU必須）",fee:125},{label:"Learner Protection Fee",fee:40}] },
    },
    accom: {
      "none":          { name:"なし", low:0, peak:0 },
      "homestay-std":  { name:"Homestay Standard (18+) Single 相部屋バス Half board（ハイ6/12-8/15）", low:300, peak:325, placementFee:75, halfBoard:true },
      "homestay-std-u18": { name:"Homestay Standard (U18) Half board", low:320, peak:350, placementFee:75, halfBoard:true },
      "homestay-twin": { name:"Homestay Twin Room Half board（2名同時申込のみ）", low:260, peak:295, placementFee:75, halfBoard:true },
      "homestay-twin-u18": { name:"Homestay Twin Room (U18) Half board", low:280, peak:315, placementFee:75, halfBoard:true },
      "res-point":     { name:"Point Campus Private Bedroom ensuite（€360/週・寝具パック€90別途）", low:360, peak:360, placementFee:75 },
    },
    airports: { "空港送迎（片道）":115, "Express Courier Service":75 }
  };

  // ================= ILSC New Delhi 2027（USD）=================
  SCHOOLS.ilsc_delhi.campuses["new-delhi-2027"] = {
    name: "New Delhi（2027年版）", country: "India", regFee: 75, peakSupp: 0,
    materialsFee: { type:"fixed", fee:35 },
    courses: {
      "ft-am": { name:"Full-Time Morning FT AM (24L/週) 英/仏/ヒンディー", type:"group", prices:[185,165], brackets:[1,12], commission:0.25, note:"2027年版。1-11週/12週+。登録・アセスメント費$75・教材費$35。※2026年版のFTI(30L)は2027年版に記載なし" },
      "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)", type:"group", prices:[165,150], brackets:[1,12], commission:0.25 },
      "pt-pm": { name:"Part-Time Evening PT PM (12L/週)", type:"group", prices:[115,105], brackets:[1,12], commission:0.25 },
      "yoga-2wk": { name:"Yoga Package 2週（週4日・5h）", type:"group", prices:[150], brackets:[1], fixedWeeks:2, commission:0.25, note:"2027年版（2026: $250）" },
      "yoga-4wk": { name:"Yoga Package 4週（週4日・5h）", type:"group", prices:[300], brackets:[1], fixedWeeks:4, commission:0.25 },
      "tutor-em-2wk": { name:"Early Morning Tutoring Package 2週（週4日・5h）", type:"group", prices:[200], brackets:[1], fixedWeeks:2, commission:0.25 },
      "tutor-em-4wk": { name:"Early Morning Tutoring Package 4週（週4日・5h）", type:"group", prices:[355], brackets:[1], fixedWeeks:4, commission:0.25 },
      "tutor-private": { name:"Tutoring Private（英/仏/ヒンディー・最低8h/週）", type:"1to1", pricePerHour:35, commission:0.25 },
      "tutor-mini":    { name:"Tutoring Mini-group 2-3名（1人あたり）", type:"1to1", pricePerHour:25, commission:0.25 },
    },
    accom: {
      "none":        { name:"なし", low:0, peak:0 },
      "homestay-hb": { name:"Homestay Half board（1-23週$280/24週+$250）", tiers:{brackets:[1,24],prices:[280,250]}, placementFee:200, halfBoard:true },
      "apt-single":  { name:"Student Apartment Single（1-23週$225/24週+$205・デポジット別途返金可）", tiers:{brackets:[1,24],prices:[225,205]}, placementFee:200 },
      "apt-shared":  { name:"Student Apartment Shared（1-23週$155/24週+$140）", tiers:{brackets:[1,24],prices:[155,140]}, placementFee:200 },
    },
    airports: { "空港送迎（片道）":40, "空港送迎（往復）":75 }
  };

  // ================= ILSC Online 2027（CAD）=================
  const onlMat = { type:"perWeek", fee:15 };
  SCHOOLS.ilsc_online.campuses["hello-english-2027"] = {
    name: "ILSC Hello オンライン英語（2027年版）", country: "Online", regFee: 130, peakSupp: 0, materialsFee: onlMat,
    courses: {
      "io":  { name:"Intensive Online IO (24L・20h/週)", type:"group", prices:[160], brackets:[1], commission:0.25, note:"2027年版（CAD/AUD同額$160）。登録費$130・教材費$15/週" },
      "sio": { name:"Semi-Intensive Online SIO (18L・15h/週)", type:"group", prices:[130], brackets:[1], commission:0.25 },
      "eo":  { name:"Elective Online EO (6L・5h/週)", type:"group", prices:[100], brackets:[1], commission:0.25 },
      "hs-fasttrack":  { name:"ILSC High School Online: Fast Track (32週固定)", type:"group", prices:[13390], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 } },
      "hs-foundation": { name:"ILSC High School Online: Foundation Year (40週固定)", type:"group", prices:[17000], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 } },
      "hs-credit-tvo": { name:"ILSC HS Online: TVO ILC Credit 1単位 (8週固定)", type:"group", prices:[1750], brackets:[1], fixedWeeks:8, commission:0.25, materialsFee:{ type:"fixed", fee:80 } },
    },
    accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } }, airports: {}
  };
  SCHOOLS.ilsc_online.campuses["allo-french-2027"] = {
    name: "ILSC Allo オンライン仏語（2027年版）", country: "Online", regFee: 130, peakSupp: 0, materialsFee: onlMat,
    courses: {
      "io":  { name:"Intensive Online IO (24L・20h/週) General French/TEF", type:"group", prices:[160], brackets:[1], commission:0.25, note:"2027年版" },
      "sio": { name:"Semi-Intensive Online SIO (18L・15h/週)", type:"group", prices:[130], brackets:[1], commission:0.25 },
      "eo":  { name:"Elective Online EO (6L・5h/週) TEF Preparation", type:"group", prices:[100], brackets:[1], commission:0.25 },
    },
    accom: { "none": { name:"なし（オンライン）", low:0, peak:0 } }, airports: {}
  };

  // ILSC 2027 年度設定
  const yr = (obj, keys26, keys27)=>{ const o={}; keys26.forEach(k=>o[k]=[2026]); keys27.forEach(k=>o[k]=[2027]); return o; };
  PRICE_YEARS_OVERRIDE.ilsc_australia = yr(0, ["adelaide","brisbane","melbourne","perth","sydney"], ["adelaide-2027","brisbane-2027","melbourne-2027","perth-2027","sydney-2027"]);
  PRICE_YEARS_OVERRIDE.ilsc_canada    = yr(0, ["montreal","toronto","vancouver"], ["montreal-2027","toronto-2027","vancouver-2027"]);
  PRICE_YEARS_OVERRIDE.ilsc_dublin    = yr(0, ["dublin"], ["dublin-2027"]);
  PRICE_YEARS_OVERRIDE.ilsc_delhi     = yr(0, ["new-delhi"], ["new-delhi-2027"]);
  PRICE_YEARS_OVERRIDE.ilsc_online    = yr(0, ["hello-english","allo-french"], ["hello-english-2027","allo-french-2027"]);
  ["adelaide","brisbane","melbourne","perth","sydney"].forEach(k=>PRIVATE_LESSON_PRICES.ilsc_australia[k+"-2027"]=120);
  ["montreal","toronto","vancouver"].forEach(k=>PRIVATE_LESSON_PRICES.ilsc_canada[k+"-2027"]=k==="montreal"?85:90);
  PRIVATE_LESSON_PRICES.ilsc_dublin["dublin-2027"]=null;
  PRIVATE_LESSON_PRICES.ilsc_delhi["new-delhi-2027"]=35;
  PRIVATE_LESSON_PRICES.ilsc_online["hello-english-2027"]=null;
  PRIVATE_LESSON_PRICES.ilsc_online["allo-french-2027"]=null;

  // ================= ILSC & Greystone Canada Q4 2026 日本向け特別価格（CAD）=================
  // 申込受付 2026/10/1〜12/31 の申込に適用（開始日は問わない）
  const Q4N = "🇯🇵Q4 2026日本向け特別価格（2026/10/1〜12/31の申込分・開始日問わず）。";
  const q4Hs = {
    "homestay-hb-18":  { name:"Homestay Half board 2食 (18+)（ハイ5/16-9/6）", low:325, peak:365, placementFee:250, halfBoard:true },
    "homestay-fb-18":  { name:"Homestay Full board 3食 (18+)",                low:350, peak:390, placementFee:250, halfBoard:true },
    "homestay-hb-u18": { name:"Homestay Half board 2食 (U18)",                low:345, peak:385, placementFee:250, halfBoard:true },
    "homestay-fb-u18": { name:"Homestay Full board 3食 (U18)",                low:370, peak:410, placementFee:250, halfBoard:true },
  };
  const q4Res = (nm,w,l)=>({ name:`${nm}（$${w}/週・25週+$${l}・夏期+$42/週）`, tiers:{brackets:[1,25],prices:[w,l]}, hsSupp:42, placementFee:250 });
  const q4Courses = (city)=>{
    const tv = city!=="montreal";
    const c = {
      "fti":   { name:"Full-Time Intensive FTI (30L/週)【Q4特価】", type:"group", prices:[400,380,365], brackets:[1,13,26], commission:0.25, note:Q4N+"通常価格$480/$460/$440。登録費$220・教材費1-4週$60/5週+$15/週(上限$450)。Greystoneと組み合わせる場合は合計期間の単価適用可。Montréalは26週超のCAQ発行不可" },
      "ft-am": { name:"Full-Time Morning FT AM (24L/週)【Q4特価】", type:"group", prices:[355,340,330], brackets:[1,13,26], commission:0.25, note:Q4N+"通常価格$430/$410" },
      "ft-aft":{ name:"Full-Time Afternoon FT AFT (24L/週)【Q4特価】", type:"group", prices:[275], brackets:[1], commission:0.25, note:Q4N },
      "pt-am": { name:"Part-Time AM (17L/週)", type:"group", prices:[325], brackets:[1], commission:0.25, note:Q4N },
      "pt-pm": { name:"Part-Time PM (15L/週)", type:"group", prices:[200], brackets:[1], commission:0.25, note:Q4N },
      "tutoring": { name:"Private Tutoring（英語/仏語）$55〜$105/h・要見積", type:"1to1", pricePerHour:90, commission:0.25, note:"単価は場所・内容により$55〜$105/h（既定$90で計算・要確認）" },
    };
    if (tv) c["ft-am30"] = { name:"Full-Time Morning 30Plus (24L+活動2/週)【Q4特価】", type:"group", prices:[400,380,365], brackets:[1,13,26], commission:0.25, note:Q4N+"開講: 2026/9/8〜2027/6/18 ほか（夏期休止）" };
    if (city==="montreal" || city==="toronto") c["celta-int"] = { name:"CELTA Intensive（対面・4週固定）", type:"group", prices:[2940], brackets:[1], fixedWeeks:4, commission:0.25, materialsFee:{type:"fixed",fee:0}, note:"ネイティブレベル。開始日はWeb参照" };
    c["celta-online"] = { name:"CELTA Fully Online（9-12週）", type:"group", prices:[2760], brackets:[1], fixedWeeks:9, commission:0.25, materialsFee:{type:"fixed",fee:0}, note:"ネイティブレベル" };
    if (city==="toronto") {
      c["hs-fasttrack"]  = { name:"ILSC High School: Fast Track (32週固定)", type:"group", prices:[14190], brackets:[1], fixedWeeks:32, commission:0.25, materialsFee:{ type:"fixed", fee:450 } };
      c["hs-foundation"] = { name:"ILSC High School: Foundation Year (40週固定)", type:"group", prices:[18500], brackets:[1], fixedWeeks:40, commission:0.25, materialsFee:{ type:"fixed", fee:450 } };
    }
    return c;
  };
  const q4Base = (city,name)=>({ name:`ILSC ${name}【Q4特価】`, country:"Canada", regFee:220, peakSupp:0, peakStart:"05-16", peakEnd:"09-06", materialsFee:caMat, courses:q4Courses(city), airports:{ "空港送迎（片道）":135, "空港送迎（往復）":270 } });
  const mc = (nm,mat,wk,price)=>({ name:`Micro-credential: ${nm}（${wk}）【Q4特価】`, type:"group", prices:[price||995], brackets:[1], fixedWeeks:wk.includes("6")&&!wk.includes("4")?6:4, commission:0.25, materialsFee:{type:"fixed",fee:mat}, note:Q4N+`通常$${price===1495?"2,500":"1,575"}。午前4週/夜間6週。最大3つまで特価適用` });
  const gp = (nm,wk,price,reg,mat)=>({ name:`${nm}（${wk}週）【Q4特価】`, type:"group", prices:[price], brackets:[1], fixedWeeks:parseInt(wk), commission:0.25, materialsFee:{type:"fixed",fee:mat}, note:Q4N+`通常授業料$${reg.toLocaleString()}` });
  SCHOOLS.ilsc_greystone_q4 = {
    name: "ILSC & Greystone Canada【Q4 2026 日本向け特別価格】",
    currency: "CAD",
    campuses: {
      "ilsc-montreal":  Object.assign(q4Base("montreal","Montréal"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, q4Hs, { "res-lamarq": q4Res("La Marq Single 相部屋バス",462,441) }) }),
      "ilsc-toronto":   Object.assign(q4Base("toronto","Toronto"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, q4Hs, {
        "res-harrington-eco": q4Res("Harrington Economy Single 相部屋バス",392,371),
        "res-harrington":     q4Res("Harrington Single 相部屋バス",448,427),
        "res-harrington-en":  q4Res("Harrington Single Ensuite",497,476),
        "res-maddox":         q4Res("Maddox Sherbourne Single 相部屋バス",462,441),
        "res-replin":         q4Res("Replin Co-Living 女性専用 Single",406,385),
        "res-replin-lower":   q4Res("Replin Co-Living 女性専用 Lower ensuite",455,434),
        "res-replin-upper":   q4Res("Replin Co-Living 女性専用 Upper ensuite",497,483),
        "res-elm-shared":     q4Res("The Elm & The Ledbury Shared Room",399,378),
        "res-elm-flex":       q4Res("The Elm & The Ledbury Premium Single Flex",497,476),
        "res-elm-single":     q4Res("The Elm & The Ledbury Single 相部屋バス",539,518),
        "res-elm-private":    q4Res("The Elm & The Ledbury Single 専用バス",616,595),
        "res-parker-shared":  q4Res("The Parker Shared Room",385,364),
        "res-parker-flex":    q4Res("The Parker Premium Single Flex",483,462),
        "res-parker-single":  q4Res("The Parker Single 相部屋バス",525,504),
        "res-parker-private": q4Res("The Parker Single 専用バス",595,574) }) }),
      "ilsc-vancouver": Object.assign(q4Base("vancouver","Vancouver"), { accom:Object.assign({ "none":{name:"なし",low:0,peak:0} }, q4Hs, {
        "res-apt-studio":     q4Res("APT Living Private Studio",567,553),
        "res-marzena-shared": q4Res("Marzena Co-Living Shared room",301,280),
        "res-marzena-single": q4Res("Marzena Co-Living Single room",455,434),
        "res-marzena-ensuite":q4Res("Marzena Co-Living Single ensuite",504,483),
        "res-meadow-shared":  q4Res("Meadow Co-Living 女性専用 Shared room",301,280),
        "res-meadow-single":  q4Res("Meadow Co-Living 女性専用 Single room",455,434),
        "res-meadow-ensuite": q4Res("Meadow Co-Living 女性専用 Single ensuite",504,483),
        "res-grant-shared":   q4Res("Grant House Co-Living Shared room",301,280),
        "res-grant-single":   q4Res("Grant House Co-Living Single room",455,434),
        "res-grant-ensuite":  q4Res("Grant House Co-Living Single ensuite",504,483),
        "res-gateway-shared": q4Res("Gateway Shared room",434,413),
        "res-gateway-single": q4Res("Gateway Single room",637,616),
        "res-oceanpark":      q4Res("Ocean Park Single room 相部屋バス",448,434) }) }),
      "greystone-vancouver": {
        name: "Greystone College Vancouver【Q4特価】", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "cert-bus-comms-e": gp("Certificate in Business Communications 夜間","46",9940,13500,600),
          "cert-ibm-m":       gp("Certificate in International Business Management 午前","24",7790,10500,810),
          "cert-org-comm":    gp("Certificate in Organizational Communication Skills 午前（8-16週）","8",1990,3320,180),
          "cert-bm":          gp("Certificate in Business Management 午前（8-16週）","8",1990,3320,180),
          "cert-ibt":         gp("Certificate in International Business and Trade 午前（8-16週）","8",1990,3320,185),
          "cert-dm-social":   gp("Certificate in Digital Marketing: Social Media 夜間","46",9940,13500,950),
          "cert-dm-website":  gp("Certificate in Digital Marketing: Website Management and Design 夜間","46",9940,13500,950),
          "dip-dm-prof":      gp("Diploma in Digital Marketing Professional 夜間","70",10840,13350,1450),
          "coop-bus-comms":   gp("Certificate in Business Communications Co-op 夜間（50-52+Co-op36）","86",11500,13500,600),
          "coop-ibm":         gp("Certificate in International Business Management Co-op 午前（24+Co-op24）","48",9995,10500,810),
          "coop-dip-pm":      gp("Diploma in Project Management Co-op 夜間（64-66+Co-op50）","114",11240,17000,1350),
          "coop-dm-social":   gp("Certificate in Digital Marketing: Social Media Co-op 夜間（50-52+36）","86",11500,13500,950),
          "coop-dm-website":  gp("Certificate in Digital Marketing: Website Mgmt & Design Co-op 夜間","86",11500,13500,950),
          "coop-dip-dm-prof": gp("Diploma in Digital Marketing Professional Co-op 夜間（70-72+40）","128",11730,13350,1450),
          "mc-intl-business": mc("International Business",85,"午前4週"),
          "mc-marketing":     mc("Marketing",100,"午前4週"),
          "mc-org-behaviour": mc("Organizational Behaviour",100,"午前4週/夜間6週"),
          "mc-managerial-comm": mc("Managerial Communications",80,"午前4週/夜間6週"),
          "mc-intro-mgmt":    mc("Introduction to Management",100,"午前4週"),
          "mc-team-mgmt":     mc("Business Excellence in Team Management",255,"夜間6週"),
          "mc-comm-workplace":mc("Communication for the Workplace",255,"夜間6週"),
          "mc-crm":           mc("Customer Relationship Management",0,"夜間6週"),
          "mc-personal-dev":  mc("Personal Development Strategies and Techniques",255,"夜間6週"),
          "mc-professionalism": mc("Professionalism in a Diverse Workplace",255,"夜間6週"),
          "mc-pm-essentials": mc("Project Management Essentials",155,"夜間6週",1495),
          "mc-workplace-skills": mc("Workplace Skills and Tools",345,"午前4週/夜間6週"),
          "mc-hosp-workplace-comm": mc("Workplace Communication（Hospitality）",45,"夜間6週"),
          "mc-hosp-front-office":   mc("Front Office Operations（Hospitality）",70,"夜間6週"),
          "mc-dm-advertising":  mc("Advertising（DM）",185,"夜間6週"),
          "mc-dm-branding":     mc("Digital Marketing Fundamentals - Branding",140,"夜間6週"),
          "mc-dm-domain":       mc("DM Fundamentals - Domain, Online, Email Marketing",140,"夜間6週"),
          "mc-dm-seo":          mc("Search Engine Optimization",155,"夜間6週"),
          "mc-dm-social":       mc("Social Media Marketing Strategies",140,"夜間6週"),
          "mc-dm-web-analytics":mc("Strategic Web Design - Analytics and Beyond",155,"夜間6週"),
          "mc-dm-web-creative": mc("Strategic Web Design - The Creative Effort",155,"夜間6週"),
          "mc-dm-writing":      mc("Writing for the Web",140,"夜間6週"),
        },
        accom: { "none": { name:"なし（宿泊は同校「ILSC Vancouver【Q4特価】」キャンパスを参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "greystone-montreal": {
        name: "Greystone College Montréal【Q4特価】", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "aec-ibm-en": gp("AEC International Business Management with Practicum 英語 夜間（60+実習20）","80",10200,14325,750),
          "aec-dm-en":  gp("AEC Digital Marketing Specialist with Practicum 英語 夜間（72+実習20）","92",11730,13350,1450),
        },
        accom: { "none": { name:"なし（宿泊は同校「ILSC Montréal【Q4特価】」を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
      "greystone-toronto": {
        name: "Greystone College Toronto【Q4価格】", country: "Canada", regFee: 220, peakSupp: 0,
        courses: {
          "healthcare-comm": { name:"Communication in Healthcare（3週・午前）※登録費/教材費込パッケージ", type:"group", prices:[2715], brackets:[1], fixedWeeks:3, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0}, note:Q4N+"登録費・授業料・教材込。開始日: 2027/1/11, 7/5" },
          "healthcare-observership": { name:"Communication in Healthcare with Observership（4週・午前）※込み価格", type:"group", prices:[4215], brackets:[1], fixedWeeks:4, commission:0.25, regFee:0, materialsFee:{type:"fixed",fee:0}, note:Q4N+"登録費・授業料・教材込" },
        },
        accom: { "none": { name:"なし（宿泊は同校「ILSC Toronto【Q4特価】」を参照）", low:0, peak:0 } },
        airports: { "空港送迎（片道）":135, "空港送迎（往復）":270 }
      },
    }
  };
  CURRENCIES.ilsc_greystone_q4 = "CAD";
  PRIVATE_LESSON_PRICES.ilsc_greystone_q4 = { "ilsc-montreal":null, "ilsc-toronto":null, "ilsc-vancouver":null, "greystone-vancouver":null, "greystone-montreal":null, "greystone-toronto":null };
  // 申込時期で適用される価格のため、開始年に関係なく年版警告を出さない
  PRICE_YEARS_OVERRIDE.ilsc_greystone_q4 = {};
  Object.keys(SCHOOLS.ilsc_greystone_q4.campuses).forEach(k=>PRICE_YEARS_OVERRIDE.ilsc_greystone_q4[k]=[2026,2027,2028]);

  // ================= CISL 2027年版（USD）=================
  SCHOOLS.cisl.campuses["san-diego-2027"] = {
    name: "San Diego（2027年版）", country: "USA", regFee: 160, peakSupp: 0,
    accomPeakStart: "06-12", accomPeakEnd: "08-31",
    courses: {
      "standard":       { name:"Standard English (20L/週)",            type:"group", prices:[390,375,370,350,335], brackets:[1,3,8,13,25], commission:0.20, note:"2027年版（〜2027/12）。1-2/3-7/8-12/13-24/25+週。教材・アクティビティ込" },
      "business":       { name:"Business English (20L/週)",            type:"group", prices:[390,375,370,350,335], brackets:[1,3,8,13,25], commission:0.20 },
      "standard-f1":    { name:"Standard/Business Plus F-1 (22L/週・4週〜)", type:"group", prices:[380,375,355,340], brackets:[4,8,13,25], commission:0.20, note:"F-1は最低4週" },
      "intensive-f1":   { name:"Intensive English F-1 (28L/週・4週〜)", type:"group", prices:[450,445,425,410], brackets:[4,8,13,25], commission:0.20 },
      "afternoon-only": { name:"Afternoon Elective Only (8L/週)",     type:"group", prices:[190], brackets:[1], commission:0.20 },
      "executive":      { name:"Premier: Executive English (20L/週・最大4名)", type:"group", prices:[875,865,860,855,840], brackets:[1,3,8,13,25], commission:0.20, note:"2027年版（2026の3-4週$870/4-7週$865等から区分変更）" },
      "executive-f1":   { name:"Premier: Executive Intensive F-1 (28L/週・4週〜)", type:"group", prices:[940,935,910,895], brackets:[4,8,13,25], commission:0.20 },
      "golf-tennis":    { name:"General English + Golf or Tennis (20+2/週)", type:"group", prices:[475,460,455,435,420], brackets:[1,3,8,13,25], commission:0.20, note:"2027年版で新規掲載" },
      "surfing":        { name:"General English + Surfing (20+2/週)",       type:"group", prices:[665,650,645,625,610], brackets:[1,3,8,13,25], commission:0.20, note:"2027年版で新規掲載" },
      "ielts-4wk":      { name:"C1 Advanced / IELTS Preparation (4週固定)",  type:"group", prices:[1500], brackets:[1], fixedWeeks:4,  commission:0.20, note:"CAE開始6/7。IELTS開始 6/14・10/25。試験料別途（CAE約$450・IELTS $215-310）" },
      "ielts-8wk":      { name:"C1 Advanced / IELTS Preparation (8週固定)",  type:"group", prices:[2960], brackets:[1], fixedWeeks:8,  commission:0.20, note:"IELTS開始 5/17・10/4" },
      "ielts-12wk":     { name:"C1 Advanced / IELTS Preparation (12週固定)", type:"group", prices:[4440], brackets:[1], fixedWeeks:12, commission:0.20, note:"IELTS開始 4/19・9/6" },
      "career-english": { name:"Career English（6週+企業実習6-8週）Placement $950込", type:"fixed", fixedPrice:3140, commission:0.20, note:"「$3,140+」最低額（Placement $950＋授業$2,190+）。12/15-1/15の配属は限定" },
      "ayp":            { name:"Academic Year Program（Intensive 16週＋Grossmont College 1学期）", type:"fixed", fixedPrice:7630, commission:0.20, note:"「$7,630+」最低額（管理費$750込）。カレッジ授業料・教科書別" },
      "pathway":        { name:"University Pathway（12週+ Intensive + EAP）", type:"fixed", fixedPrice:7630, commission:0.20, note:"「$7,630+」最低額（管理費$750込）" },
      "pl-5":  { name:"One-to-One 5レッスンパック",  type:"fixed", fixedPrice:420,  commission:0.20, regFee:0, note:"他コース併用時は1レッスン$75〜" },
      "pl-10": { name:"One-to-One 10レッスンパック", type:"fixed", fixedPrice:790,  commission:0.20, regFee:0 },
      "pl-15": { name:"One-to-One 15レッスンパック", type:"fixed", fixedPrice:1145, commission:0.20, regFee:0 },
      "pl-20": { name:"One-to-One 20レッスンパック", type:"fixed", fixedPrice:1525, commission:0.20, regFee:0 },
      "1to1":  { name:"One-to-One Private Lessons（単発 $95/レッスン）", type:"1to1", pricePerHour:95, commission:0.20 },
    },
    accom: {
      "none":         { name:"なし", low:0, peak:0 },
      "homestay-hb":  { name:"Homestay 個室・共用バス 朝夕食（夏期6/12-8/31到着は+$25/週）", low:420, peak:420, hsSupp:25, placementFee:160, halfBoard:true },
      "homestay-bo":  { name:"Homestay 個室・共用バス 朝食のみ（夏期+$25/週）",               low:370, peak:370, hsSupp:25, placementFee:160 },
      "homestay-exec":{ name:"Executive Homestay 個室・専用バス 朝夕食（Premier受講生のみ・夏期+$25/週）", low:460, peak:460, hsSupp:25, placementFee:160, halfBoard:true },
      "res-li-single":{ name:"Little Italy Residence 個室・専用バス（4週〜・デポジット$500返金制）", low:499, peak:499, placementFee:160 },
      "res-li-double":{ name:"Little Italy Residence 2人部屋・専用バス（2名同時・1人あたり）",     low:299, peak:299, placementFee:160 },
      "res-usd-single":{ name:"University of San Diego 夏期寮 個室（6/28-8/9のみ・食事別）", low:675, peak:675, placementFee:160 },
      "res-usd-double":{ name:"University of San Diego 夏期寮 2人部屋（6/28-8/9のみ）",        low:510, peak:510, placementFee:160 },
    },
    airports: { "San Diego空港 片道":170, "ホームステイ送迎 片道":120, "LAX 片道":525 }
  };
  SCHOOLS.cisl.campuses["juniors-2027"] = {
    name: "CISL Juniors 夏期・通年（2027年版・10-17歳）", country: "USA", regFee: 0, peakSupp: 0,
    courses: {
      "barnard":   { name:"Barnard/Columbia Univ. NYC (14-17歳・7/4-8/1) 宿泊込パッケージ", type:"grandline-fixed", priceTable:[0,3150,5650,7900,9950], commission:0.20, note:"授業・寮・食事・アクティビティ込（1-4週）" },
      "stpeters":  { name:"Saint Peter's Univ. NYC (13-17歳・6/27-8/7) 宿泊込",          type:"grandline-fixed", priceTable:[0,2600,5100,7200,9000], commission:0.20 },
      "pepperdine":{ name:"Pepperdine Univ. Malibu (10-17歳・6/27-7/31) 宿泊込",          type:"grandline-fixed", priceTable:[0,2600,5100,7200,9000], commission:0.20 },
      "ucla":      { name:"UCLA Los Angeles (13-17歳・6/27-7/25) 宿泊込",                 type:"grandline-fixed", priceTable:[0,3155,5825,8480,10975], commission:0.20 },
      "berkeley":  { name:"UC Berkeley (10-17歳・6/27-8/8) 宿泊込",                       type:"grandline-fixed", priceTable:[0,2600,5100,7200,9000], commission:0.20 },
      "georgetown":{ name:"Georgetown Univ. Washington D.C. (13-17歳・7/11-7/24) 宿泊込", type:"grandline-fixed", priceTable:[0,3750,7500], commission:0.20, note:"1-2週のみ" },
      "usd":       { name:"University of San Diego (10-17歳・7/4-8/1) 宿泊込",            type:"grandline-fixed", priceTable:[0,2600,5100,7200,9000], commission:0.20 },
      "sd-homestay":{ name:"San Diego Homestay 通年 (14-17歳) ホームステイ込",             type:"grandline-fixed", priceTable:[0,1750,3500,4950,6500], commission:0.20, note:"例: 1/3-1/31, 2/28-3/28, 6/27-7/25。2人部屋・週14食・遠足込" },
      "commuter-classes": { name:"Commuter（宿泊なし）Classes Only",                       type:"grandline-fixed", priceTable:[0,525,1000,1450,1800], commission:0.20 },
      "commuter-lunch":   { name:"Commuter Classes+Lunch+平日アクティビティ",               type:"grandline-fixed", priceTable:[0,1000,2000,3000,3950], commission:0.20 },
      "commuter-full":    { name:"Commuter Classes+Lunch+平日/週末アクティビティ",          type:"grandline-fixed", priceTable:[0,1400,2700,4000,5250], commission:0.20 },
    },
    accom: { "none": { name:"なし（パッケージに宿泊込）", low:0, peak:0 } },
    airports: { "SAN ↔ USD/Homestay 片道":120, "LAX ↔ USD 片道":525, "LAX ↔ Pepperdine/UCLA 片道":250, "JFK/LGA ↔ NYC 片道":275, "Newark ↔ NYC 片道":250, "Dulles ↔ Georgetown 片道":250, "SFO ↔ UC Berkeley 片道":250, "UNMS 到着":150, "UNMS 出発":185, "時間外(21-6時) 片道加算":125 }
  };
  PRIVATE_LESSON_PRICES.cisl["san-diego-2027"] = 95;
  PRIVATE_LESSON_PRICES.cisl["juniors-2027"] = null;
  PRICE_YEARS_OVERRIDE.cisl = { "san-diego":[2026], "san-diego-2027":[2027], "juniors-2027":[2027] };

  // ================= LSE（2026・追加コース）=================
  const lseC = SCHOOLS.lse.campuses["holland-park"].courses;
  lseC["ge-business"]    = { name:"General English + Business English (27h/週・Full day)", type:"group", prices:[1240], brackets:[1], commission:0.25, note:"2026 Fees & Courses（NEW版）で掲載" };
  lseC["voice-combo"]    = { name:"Voice & Accent Training Combination (Business Group15h+Voice個人10h・25h/週)", type:"group", prices:[2100], brackets:[1], commission:0.25 };
  lseC["closed-group"]   = { name:"On Demand Closed Group（最大10名・週額）", type:"group", prices:[9355], brackets:[1], commission:0.25, note:"グループ全体の週額（1人あたりではない）→人数で按分して使用" };
  ["toles-adv","fifty-plus","young-adults"].forEach(k=>{ if(lseC[k]) lseC[k].note = "⚠️2026 Fees & Courses（NEW版）に記載なし → 募集継続・価格を要確認。" + (lseC[k].note?" "+lseC[k].note:""); });
  ["1to1-online","2to1-online","voice-online"].forEach(k=>{ if(lseC[k]) lseC[k].regFee = 35; });
  if (lseC["1to1-online"]) lseC["1to1-online"].note = "オンライン受講の登録費は£35（対面は£95・電話/メール申込は£125）";

  // ================= UCI DCE（2026-2027・必須諸費用を追加）=================
  const uci = SCHOOLS.uci_dce.campuses["irvine"].courses;
  const svc = (q)=>({label:`Student Services Fee $250 × ${q}クォーター`, fee:250*q});
  const ins = (q)=>({label:`健康保険（UCI・必須）$675 × ${q}クォーター`, fee:675*q});
  Object.entries(uci).forEach(([k,c])=>{
    let q=0;
    if (k.startsWith("acp-") && k!=="acp-internship") q=1;
    else if (/-3m$/.test(k)) q=1; else if (/-6m$/.test(k)) q=2; else if (/-9m$/.test(k)) q=3;
    if (q>0) { c.addFees=[svc(q), ins(q)]; c.note=(c.note?c.note+" ":"")+`2026-27料金表: 諸費用（Student Services・保険）を自動計上。プログラムデポジットは授業料に充当（別途請求なし）。教科書$150-400/クォーター（概算）は別途。`; }
    if (k.startsWith("isp-")) { const n=c.fixedWeeks/2; c.addFees=[{label:`Student Services Fee $100 × ${n}（2週ごと）`, fee:100*n}]; c.note="保険は任意（$150/2週）→必要時はAdd-onで追加"; }
  });
  if (uci["acp-internship"]) uci["acp-internship"].note = "⚠️2026-27料金表（Tuition and Fees）に記載なし → 掲載継続・価格を要確認";

  // ================= Les Ateliers FL - IH Paris（Au Pair Programme 2026-27・EUR）=================
  SCHOOLS.ih_paris = {
    name: "Les Ateliers FL - IH Paris",
    currency: "EUR",
    campuses: {
      "paris": {
        name: "Paris（8区・2026-27年版）", country: "France", regFee: 45, peakSupp: 0,
        courses: {
          "aupair-1t": { name:"Programme Au Pair 1学期（週10h: 対面6h+自習4h・約12週）", type:"fixed", fixedPrice:455, commission:0, note:"登録料€45。学期: 秋2026/9/21-12/11・冬2027/1/4-3/26・春3/30-6/18（学校休暇除く）。17歳〜。📝コミッション率未確認のため0%" },
          "aupair-2t": { name:"Programme Au Pair 2学期（€910→€795）", type:"fixed", fixedPrice:795, commission:0, note:"登録料€45" },
          "aupair-3t": { name:"Programme Au Pair 3学期（€1,365→€1,075・登録料無料）", type:"fixed", fixedPrice:1075, commission:0, regFee:0, note:"登録料無料" },
          "aupair-wk": { name:"Programme Au Pair 途中入学（週単価€50）", type:"group", prices:[50], brackets:[1], commission:0, note:"学期途中からの入学は週単価で調整（初心者は不可）" },
        },
        accom: { "none": { name:"なし（オペア家庭に滞在）", low:0, peak:0 } },
        airports: {}
      }
    }
  };
  CURRENCIES.ih_paris = "EUR";
  PRIVATE_LESSON_PRICES.ih_paris = { "paris": null };
  PRICE_YEARS_OVERRIDE.ih_paris = { "paris": [2026, 2027] };

  // ================= KAPITO（Münster・ドイツ・2027年版・EUR）=================
  const kpMat = { type:"bracket", brackets: Array.from({length:13},(_,i)=>({maxWeeks:(i+1)*4, fee:20*(i+1)})).concat([{maxWeeks:999, fee:280}]) };
  SCHOOLS.kapito = {
    name: "KAPITO Sprachschule（Münster）",
    currency: "EUR",
    campuses: {
      "muenster": {
        name: "Münster（2027年版）", country: "Germany", regFee: 39, peakSupp: 30,
        peakStart: "07-05", peakEnd: "08-27",
        materialsFee: kpMat,
        courses: {
          "intensive": { name:"Intensive Course 20L/週（+学習サポート10h）", type:"group", prices:[210,190,180,170,160], brackets:[1,5,9,17,24], commission:0, note:"2027年版。1-4/5-8/9-16/17-23/24週+。夏期7/5-8/27は+€30/週（自動）。登録料€39・教材€20/4週。現地延長は別単価。📝コミッション率未確認のため0%" },
          "intensive-plus": { name:"Intensive Course Plus 24L/週（午後会話・試験対策）", type:"group", prices:[250,230,210,200,190], brackets:[1,5,9,17,24], commission:0, note:"2027年版。夏期+€30/週（自動）" },
          "compact": { name:"Compact Course 30L/週（グループ20+個人10）", type:"firstN", firstWeeks:1, firstPrice:760, addlPrice:710, commission:0, note:"1週€760・追加€710/週" },
          "individual": { name:"Individual Course 20L/週（2人目は同レベルなら無料）", type:"firstN", firstWeeks:1, firstPrice:1100, addlPrice:1100, commission:0 },
          "extra-10": { name:"午後追加10レッスン（個人）", type:"firstN", firstWeeks:1, firstPrice:550, addlPrice:550, commission:0, materialsFee:{type:"fixed",fee:0} },
          "pathway-uni": { name:"Pathway University（A1→C1・44週）", type:"group", prices:[6800], brackets:[1], fixedWeeks:44, commission:0, note:"開始: 2027/1/4, 4/5, 8/2, 8/30" },
          "pathway-voc": { name:"Pathway Vocational/Studienkolleg（A1→B2・36週）", type:"group", prices:[5800], brackets:[1], fixedWeeks:36, commission:0 },
          "online-exam": { name:"Online telc B2/C1 Hochschule 試験対策（2週・火木18:00-19:30）", type:"fixed", fixedPrice:80, commission:0, regFee:0, materialsFee:{type:"fixed",fee:0} },
          "vocational-fee": { name:"Vocational training program 手数料（ドイツ語コースと併用）", type:"fixed", fixedPrice:750, commission:0, regFee:0, materialsFee:{type:"fixed",fee:0} },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "host-nomeal": { name:"ホスト宅 個室 食事なし（1週€290〜4週€660・5週+€165/週・18歳〜）", weekTable:[0,290,390,525,660], afterRate:165 },
          "host-bf":     { name:"ホスト宅 個室 朝食付（1週€330〜4週€780・5週+€195/週）",             weekTable:[0,330,450,615,780], afterRate:195 },
          "host-hb":     { name:"ホスト宅 個室 2食付（週末3食）（1週€400〜4週€1,060・5週+€265/週）", weekTable:[0,400,590,825,1060], afterRate:265, halfBoard:true },
          "apartment":   { name:"アパートメント 専用バス・簡易キッチン（€270/週〜＋デポジット・23歳〜）", low:270, peak:270 },
          "studio":      { name:"KAPITO Studio 専用バス・簡易キッチン（€300/週〜＋デポジット）",          low:300, peak:300 },
        },
        airports: { "FMO/DTM/DUS 送迎（要見積）":0 }
      }
    }
  };
  CURRENCIES.kapito = "EUR";
  PRIVATE_LESSON_PRICES.kapito = { "muenster": null };
  PRICE_YEARS_OVERRIDE.kapito = { "muenster": [2027] };

  // ================= BEI（Bilingual Education Institute・Houston・2026-27・USD）=================
  SCHOOLS.bei_houston = {
    name: "BEI（Bilingual Education Institute）Houston",
    currency: "USD",
    campuses: {
      "houston": {
        name: "Houston（2026-27年版）", country: "USA", regFee: 75, peakSupp: 0,
        courses: {
          "iep-f1": { name:"Intensive English Program 午前（20h/週）F-1・1サイクル=7週・最低2サイクル", type:"session", sessionWeeks:7, minSessions:2, commission:0,
            items:[{label:"Initial I-20 Registration（F-1新規）",fee:150,per:"once"},{label:"Tuition（1サイクル）",fee:1820,per:"session",comm:true}],
            note:"$1,820/サイクル。SEVIS I-901 $350は本人がfmjfee.comで別途支払い。教材費はプログラムにより別途（要確認）。⚠️資料の『7サイクル授業料$10,920』は6サイクル分（$1,820×6）の金額で不整合→要確認。📝コミッション率未確認のため0%" },
          "iep-pre3": { name:"IEP 前払い3サイクル（約半年・21週）$5,000", type:"group", prices:[5000], brackets:[1], fixedWeeks:21, commission:0, addFees:[{label:"Initial I-20 Registration（F-1新規）",fee:150}], note:"通常$5,460→$460割引" },
          "iep-pre6": { name:"IEP 前払い6サイクル（約1年・42週）$8,400", type:"group", prices:[8400], brackets:[1], fixedWeeks:42, commission:0, addFees:[{label:"Initial I-20 Registration（F-1新規）",fee:150}], note:"通常$10,920→$2,520割引" },
          "iep-resident": { name:"Intensive English Program（米国居住者のみ）1サイクル=7週", type:"session", sessionWeeks:7, commission:0, items:[{label:"Tuition（1サイクル）",fee:1550,per:"session",comm:true}], note:"⚠️米国居住者限定" },
          "medical": { name:"Intensive Medical English（8週）", type:"session", sessionWeeks:8, commission:0, items:[{label:"Tuition",fee:2200,per:"session",comm:true}] },
          "toefl":   { name:"TOEFL Prep（10h/週・8週・B2+）", type:"session", sessionWeeks:8, commission:0, items:[{label:"Tuition",fee:649,per:"session",comm:true}], note:"2026開始: 2/9, 4/13, 6/15, 8/17, 10/19" },
          "everyday":{ name:"Everyday English（10h/週・6週・パートタイム）", type:"session", sessionWeeks:6, commission:0, items:[{label:"Tuition",fee:499,per:"session",comm:true}] },
          "spanish": { name:"FL Group Spanish Lessons（1サイクル）", type:"session", sessionWeeks:7, commission:0, items:[{label:"Tuition",fee:549,per:"session",comm:true}], note:"サイクル期間は要確認" },
        },
        accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
        airports: {}
      }
    }
  };
  CURRENCIES.bei_houston = "USD";
  PRIVATE_LESSON_PRICES.bei_houston = { "houston": null };
  PRICE_YEARS_OVERRIDE.bei_houston = { "houston": [2026, 2027] };

  // ================= Duke Language School（Bangkok・タイ語・THB）=================
  SCHOOLS.duke_bangkok = {
    name: "Duke Language School（Bangkok・タイ語）",
    currency: "THB",
    campuses: {
      "bangkok": {
        name: "Bangkok", country: "Thailand", regFee: 0, peakSupp: 0,
        courses: {
          "thai-1": { name:"タイ語グループ 1コース=20日（4週・40時間・2h/日）", type:"session", sessionWeeks:4, commission:0,
            items:[{label:"オリジナルテキスト代",fee:500,per:"once"},{label:"受講料（1コース40時間）",fee:8000,per:"session",comm:true}],
            note:"月〜金 S1 9:00/S2 11:10/S3 13:20/S4 15:30（各2h）。📝コミッション率未確認のため0%" },
          "thai-5": { name:"タイ語 5コースパック（20週・プロモ ฿36,000）", type:"group", prices:[36000], brackets:[1], fixedWeeks:20, commission:0, addFees:[{label:"オリジナルテキスト代",fee:500}], note:"スペシャルプロモーション（通常฿40,000）→ 適用期限を要確認" },
          "thai-7": { name:"タイ語 7コースパック（28週・プロモ ฿49,000）", type:"group", prices:[49000], brackets:[1], fixedWeeks:28, commission:0, addFees:[{label:"オリジナルテキスト代",fee:500}], note:"スペシャルプロモーション（通常฿56,000）→ 適用期限を要確認" },
        },
        accom: { "none": { name:"なし", low:0, peak:0 } },
        airports: {}
      }
    }
  };
  CURRENCIES.duke_bangkok = "THB";
  PRIVATE_LESSON_PRICES.duke_bangkok = { "bangkok": null };
  PRICE_YEARS_OVERRIDE.duke_bangkok = { "bangkok": [2026, 2027] };
})();

// =====================================================================
// 2026-11-02 追加: ELS Malaysia 宿泊（ELS提供の各センター Accommodation 資料より）
// ・すべて月額（MYR）。ツールでは4週=1ヶ月として切り上げ計算（perMonth）
// ・料金に幅があるもの（例 MYR 1,790-1,980）は上限額で計算（見積は高い側で安全に）
// ・デポジット（Security/Rental/Utilities）・光熱費・Wifi・契約料・アクセスカードは別途（金額記載なし）→ 必要時は「その他（外貨建て）」Add-onで追加
// ・ELSの手配手数料（placement fee）の記載なし → 0
// ・Scarletz Suites（KL）は「期間・季節で変動／1-3ヶ月滞在は+15%」で金額記載なし、
//   Grand Paragon Hotel（UTM）は客室タイプのみで金額記載なし → 未登録（都度見積）
// =====================================================================
(function(){
  const els = SCHOOLS.els_malaysia && SCHOOLS.els_malaysia.campuses;
  if (!els) return;
  const M = (name, perMonth, extra) => Object.assign({ name, perMonth, minMonths:1 }, extra||{});
  const KL_N = "別途: デポジット・光熱費・Wifi。2週間前までに予約";
  Object.assign(els["kuala-lumpur"].accom, {
    "sky-master": M(`Sky Suites KLCC Master VIP Room（専用バス）MYR1,790-1,980/月→上限で計算・徒歩10-15分（${KL_N}）`, 1980),
    "sky-medium": M(`Sky Suites KLCC Medium VIP Room MYR1,590-1,780/月→上限で計算・徒歩10-15分（${KL_N}）`, 1780),
    "sky-small":  M(`Sky Suites KLCC Small VIP Room MYR1,290-1,390/月→上限で計算・徒歩10-15分（${KL_N}）`, 1390),
    "crest-master": M(`Crest Residence Master Bedroom（専用バス）MYR1,650-1,850/月→上限で計算・徒歩15-20分（${KL_N}）`, 1850),
    "crest-medium": M(`Crest Residence Medium Room MYR1,400-1,520/月→上限で計算・徒歩15-20分（${KL_N}）`, 1520),
    "crest-small":  M(`Crest Residence Small Room MYR1,050-1,120/月→上限で計算・徒歩15-20分（${KL_N}）`, 1120),
  });
  const UPM_N = "2寝室＋書斎のユニット全体の月額・シェア時は人数で按分。別途: デポジット・光熱費デポジット等";
  Object.assign(els["upm"].accom, {
    "univ360":   M(`Univ 360 Place 2寝室＋書斎 ユニット全体 MYR2,000/月・車9-12分（${UPM_N}）`, 2000),
    "east-lake": M(`East Lake Residence 2寝室＋書斎 ユニット全体 MYR2,200/月・車20-25分（${UPM_N}）`, 2200),
    "one-south": M(`One South Condominium 2寝室＋書斎 ユニット全体 MYR2,300/月・車14-25分（${UPM_N}）`, 2300),
  });
  const UTM_N = "別途: アクセスカード・鍵・デポジット・エアコン代";
  Object.assign(els["utm-johor"].accom, {
    "klg-single": M(`KLG Campus Residence Single（専用バス）MYR650/月・車8分（${UTM_N}）`, 650),
    "klg-twin":   M(`KLG Campus Residence Twin Sharing（専用バス）MYR460/月・車8分（${UTM_N}）`, 460),
    "klg-triple": M(`KLG Campus Residence Triple Sharing（専用バス）MYR395/月・車8分（${UTM_N}）`, 395),
    "goodhope-twin":    M(`Goodhope Hotel Standard Twin 朝食なし MYR3,000/月・車12分（${UTM_N}）`, 3000),
    "goodhope-twin-bf": M(`Goodhope Hotel Standard Twin 朝食付 MYR3,600/月・車12分（${UTM_N}）`, 3600),
    "goodhope-king":    M(`Goodhope Hotel Superior King 朝食なし MYR3,300/月・車12分（${UTM_N}）`, 3300),
    "goodhope-king-bf": M(`Goodhope Hotel Superior King 朝食付 MYR3,900/月・車12分（${UTM_N}）`, 3900),
  });
  // 宿泊欄の「なし」表記を更新
  ["kuala-lumpur","upm","utm-johor"].forEach(k=>{ if (els[k].accom.none) els[k].accom.none.name = "なし"; });
})();

// =====================================================================
// 2026-11-05 追加: TLI 上海センター / LTL（中国・台湾・シンガポール・日本・韓国・ベトナム）/ Zabaan（インド）
// ・新通貨: TWD（LTL台湾）・KRW（LTL韓国）・INR（Zabaan）→ index.html ver 2026-11-05a 以降が必要
// ・LTLは料金表が「1〜12週の総額表＋13週以上の週単価」→ コースは type:"weekTable"（index.html側で新設）
// ・📝 3校ともコミッション率未確認のため0%で計算（粗利は過小側）
// =====================================================================
(function(){
  const CM = 0; // コミッション（要確認）
  const fmtN = n => Number(n).toLocaleString("en");

  // ---- TLI 上海センター（既存の TLI 北京と同じ学校に上海キャンパスを追加）--------------
  // 出典: TLI Shanghai Center – Tuition Fee Schedule（2026年）
  // 料金はコマ単価（1名あたり）。type:"1to1" を流用し「コマ数/週」× 週数で計算。
  SCHOOLS.tli.name = "TLI（Taipei Language Institute）";
  const TLI_SH_NOTE = "2026年版（TLI Shanghai Center）。料金はコマ単価（1名あたり）→「コマ数/週」×週数で計算。授業時間7:00〜21:00。登録費CNY150/人。教科書は別（必要時は教材費Add-onで追加）。前払い制・キャンセル/変更は1営業日前まで。📝コミッション率未確認のため0%で計算。";
  const TS = (name, perLesson) => ({ name, type:"1to1", pricePerHour:perLesson, hoursLabel:"コマ数/週", unitName:"コマ", defaultHours:10, commission:CM, note:TLI_SH_NOTE });
  SCHOOLS.tli.campuses["shanghai"] = {
    name: "上海センター（浦東・徐匯・中山の3校舎）", country: "China", regFee: 150, peakSupp: 0,
    courses: {
      "cn-1to1-on":     TS("中国語 マンツーマン（校内・50分/コマ）CNY 198/コマ", 198),
      "cn-1to1-off":    TS("中国語 マンツーマン（出張・60分/コマ）CNY 258/コマ", 258),
      "other-1to1-on":  TS("中国文化／上海語／その他言語 マンツーマン（校内・50分/コマ）CNY 258/コマ", 258),
      "other-1to1-off": TS("中国文化／上海語／その他言語 マンツーマン（出張・60分/コマ）CNY 298/コマ", 298),
      "grp2-on":        TS("グループ 2名（校内・50分）1人あたり CNY 128/コマ", 128),
      "grp3-5-on":      TS("グループ 3〜5名（校内・50分）1人あたり CNY 98/コマ", 98),
      "grp6-10-on":     TS("グループ 6〜10名（校内・50分）1人あたり CNY 78/コマ", 78),
      "grp10plus-on":   TS("グループ 10名超（校内・50分）1人あたり CNY 58/コマ", 58),
      "grp2-off":       TS("グループ 2名（出張・60分）1人あたり CNY 158/コマ", 158),
      "grp3-5-off":     TS("グループ 3〜5名（出張・60分）1人あたり CNY 128/コマ", 128),
      "grp6-10-off":    TS("グループ 6〜10名（出張・60分）1人あたり CNY 108/コマ", 108),
      "grp10plus-off":  TS("グループ 10名超（出張・60分）1人あたり CNY 88/コマ", 88),
    },
    accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
    airports: {}
  };
  PRIVATE_LESSON_PRICES.tli["shanghai"] = 198;

  // ---- LTL ----------------------------------------------------------------
  // 出典: 2026 LTL General Price List（全39ページ）
  // ・掲載額は各都市の割引（西安/成都/昆明 −20%・北海 −40%）適用後の金額
  // ・教科書・教材・レベル診断込み、登録費なし（"No hidden fees"）→ regFee:0
  // ・宿泊も総額表＋13週以上の週単価（weekTable）。延泊（Extra Night）は自動計算なし→名称に金額を表記
  // ・朝食のみ（−15%）/食事なしホームステイ（−20%）は料金表に金額がないため算出値で登録（要確認）
  // ・Upgrade（SAFARI）・Guardian（週単価）・Survival/Connection Kit（一回）はコース行として追加する方式
  const LTL_DATES = "グループの完全初心者は指定開始日のみ（1/19, 2/2, 3/2, 3/23, 4/13, 5/11, 6/1, 6/15, 6/29, 7/13, 7/27, 8/10, 8/24, 9/14, 10/19, 11/9, 12/7）。それ以外は毎週月曜開始可";
  const LTL_NOTE = `2026年版。1〜12週は料金表の総額、13週以上は「>12週」の週単価×全週数。教科書・教材・レベル診断込（登録費なし）。${LTL_DATES}。12月開始・4週以上はクリスマス割引（12月最終2週50%OFF）あり→自動計算なし。📝コミッション率未確認のため0%で計算。`;
  const C = (name, table, after) => ({ name, type:"weekTable", weekTable:table, afterRate:after, commission:CM, note:LTL_NOTE });
  const W = (name, rate) => ({ name, type:"group", prices:[rate], brackets:[1], commission:CM, regFee:0, note:"週単価×週数。メインのコースとは別のコース行として追加してください。SAFARIは1on1コースのみ追加可。" });
  const F = (name, fee) => ({ name, type:"fixed", fixedPrice:fee, commission:CM, regFee:0 });
  const A = (name, table, after, night, hb) => Object.assign({
    name: `${name}（1週${fmtN(table[1])}〜12週${fmtN(table[12])}・13週以上${fmtN(after)}/週${night?`・延泊${fmtN(night)}/泊は手動`:""}）`,
    weekTable: table, afterRate: after }, hb ? { halfBoard:true } : {});

  SCHOOLS.ltl_china = {
    name: "LTL Mandarin School（中国）",
    currency: "CNY",
    campuses: {
    "beijing": {
      name: "Beijing 北京", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 3321, 6478, 9480, 12331, 15038, 17607, 20037, 22347, 24519, 26584, 28529, 30369], 2531),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 6706, 13084, 19146, 24904, 30371, 35559, 40470, 45128, 49524, 53690, 57618, 61327], 5111),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 6770, 13211, 19332, 25145, 30665, 35904, 40866, 45562, 50009, 54212, 58177, 61916], 5160),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 10156, 19818, 28998, 37716, 45998, 53856, 61299, 68340, 75020, 81315, 87269, 92880], 7740),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 640/週", 640),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 1,248/週", 1248),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 900/週", 900),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 2,060（一回）", 2060),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 3,296（一回）", 3296),
      "svc-connection":    F("【Service】Connection Kit CNY 1,133（一回）", 1133),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 3727, 7237, 10537, 13641, 16552, 19288, 21846, 24242, 26475, 28562, 30500, 32309], 2692, 621, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 2981, 5679, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21156, 22592, 23929], 1994, 497),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン（北京のみ）", [0, 3727, 7097, 10138, 12875, 15326, 17854, 20224, 22438, 24510, 26440, 28234, 29911], 2493, 621),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 6436, 12259, 17514, 22240, 26476, 30844, 34940, 38769, 42345, 45681, 48776, 51665], 4305, 1073),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 3168, 6151, 8956, 11595, 14069, 16395, 18569, 20606, 22504, 24278, 25925, 27463], 2288, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2982, 5790, 8430, 10913, 13242, 15430, 17477, 19394, 21180, 22850, 24400, 25847], 2154, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "shanghai": {
      name: "Shanghai 上海", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 3321, 6478, 9480, 12331, 15038, 17607, 20037, 22347, 24519, 26584, 28529, 30369], 2531),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 6706, 13084, 19146, 24904, 30371, 35559, 40470, 45128, 49524, 53690, 57618, 61327], 5111),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 6770, 13211, 19332, 25145, 30665, 35904, 40866, 45562, 50009, 54212, 58177, 61916], 5160),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 10156, 19818, 28998, 37716, 45998, 53856, 61299, 68340, 75020, 81315, 87269, 92880], 7740),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 640/週", 640),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 1,248/週", 1248),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 900/週", 900),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 2,060（一回）", 2060),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 3,296（一回）", 3296),
      "svc-connection":    F("【Service】Connection Kit CNY 1,133（一回）", 1133),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 3727, 7237, 10537, 13641, 16552, 19288, 21846, 24242, 26475, 28562, 30500, 32309], 2692, 621, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 2981, 5679, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21156, 22592, 23929], 1994, 497),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 6436, 12259, 17514, 22240, 26476, 30844, 34940, 38769, 42345, 45681, 48776, 51665], 4305, 1073),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 3168, 6151, 8956, 11595, 14069, 16395, 18569, 20606, 22504, 24278, 25925, 27463], 2288, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2982, 5790, 8430, 10913, 13242, 15430, 17477, 19394, 21180, 22850, 24400, 25847], 2154, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "chengde": {
      name: "Chengde 承徳（完全イマージョン・1on1のみ）", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 6770, 13211, 19332, 25145, 30665, 35904, 40866, 45562, 50009, 54212, 58177, 61916], 5160),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 10156, 19818, 28998, 37716, 45998, 53856, 61299, 68340, 75020, 81315, 87269, 92880], 7740),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 640/週", 640),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 1,248/週", 1248),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 900/週", 900),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 2,060（一回）", 2060),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 3,296（一回）", 3296),
      "svc-connection":    F("【Service】Connection Kit CNY 1,133（一回）", 1133),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 3727, 7237, 10537, 13641, 16552, 19288, 21846, 24242, 26475, 28562, 30500, 32309], 2692, 621, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 2981, 5679, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21156, 22592, 23929], 1994, 497),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 6436, 12259, 17514, 22240, 26476, 30844, 34940, 38769, 42345, 45681, 48776, 51665], 4305, 1073),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 3168, 6151, 8956, 11595, 14069, 16395, 18569, 20606, 22504, 24278, 25925, 27463], 2288, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2982, 5790, 8430, 10913, 13242, 15430, 17477, 19394, 21180, 22850, 24400, 25847], 2154, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "xian": {
      name: "Xi'an 西安（−20%価格）", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 2656, 5183, 7586, 9867, 12030, 14090, 16035, 17881, 19625, 21269, 22830, 24300], 2025),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 5364, 10467, 15319, 19926, 24298, 28451, 32382, 36104, 39625, 42952, 46097, 49065], 4089),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 5416, 10569, 15467, 20118, 24533, 28722, 32693, 36448, 40002, 43365, 46535, 49531], 4128),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 8124, 15854, 23200, 30177, 36800, 43083, 49039, 54672, 60003, 65048, 69802, 74296], 6192),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 512/週", 512),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 998/週", 998),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 720/週", 720),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 1,648（一回）", 1648),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 2,637（一回）", 2637),
      "svc-connection":    F("【Service】Connection Kit CNY 906（一回）", 906),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 2982, 5791, 8433, 10914, 13246, 15431, 17477, 19397, 21182, 22856, 24405, 25845], 2154, 497, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 2981, 5677, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21146, 22592, 23929], 1994, 497),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 5149, 9808, 14010, 17790, 21182, 24677, 27953, 31015, 33873, 36544, 39021, 41332], 3444, 858),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 2535, 4922, 7168, 9277, 11259, 13116, 14855, 16487, 18005, 19428, 20744, 21968], 1831, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2386, 4633, 6746, 8731, 10597, 12345, 13982, 15518, 16946, 18285, 19524, 20676], 1723, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "chengdu": {
      name: "Chengdu 成都（−20%価格）", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 2656, 5183, 7586, 9867, 12030, 14090, 16035, 17881, 19625, 21269, 22830, 24300], 2025),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 5364, 10467, 15319, 19926, 24298, 28451, 32382, 36104, 39625, 42952, 46097, 49065], 4089),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 5416, 10569, 15467, 20118, 24533, 28722, 32693, 36448, 40002, 43365, 46535, 49531], 4128),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 8124, 15854, 23200, 30177, 36800, 43083, 49039, 54672, 60003, 65048, 69802, 74296], 6192),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 512/週", 512),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 998/週", 998),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 720/週", 720),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 1,648（一回）", 1648),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 2,637（一回）", 2637),
      "svc-connection":    F("【Service】Connection Kit CNY 906（一回）", 906),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 2982, 5791, 8433, 10914, 13246, 15431, 17477, 19397, 21182, 22856, 24405, 25845], 2154, 497, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 2981, 5677, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21146, 22592, 23929], 1994, 497),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 5149, 9808, 14010, 17790, 21182, 24677, 27953, 31015, 33873, 36544, 39021, 41332], 3444, 858),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 2535, 4922, 7168, 9277, 11259, 13116, 14855, 16487, 18005, 19428, 20744, 21968], 1831, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2386, 4633, 6746, 8731, 10597, 12345, 13982, 15518, 16946, 18285, 19524, 20676], 1723, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "kunming": {
      name: "Kunming 昆明（−20%価格）", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 2656, 5183, 7586, 9867, 12030, 14090, 16035, 17881, 19625, 21269, 22830, 24300], 2025),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 5364, 10467, 15319, 19926, 24298, 28451, 32382, 36104, 39625, 42952, 46097, 49065], 4089),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 5416, 10569, 15467, 20118, 24533, 28722, 32693, 36448, 40002, 43365, 46535, 49531], 4128),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 8124, 15854, 23200, 30177, 36800, 43083, 49039, 54672, 60003, 65048, 69802, 74296], 6192),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 512/週", 512),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 998/週", 998),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 720/週", 720),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 1,648（一回）", 1648),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 2,637（一回）", 2637),
      "svc-connection":    F("【Service】Connection Kit CNY 906（一回）", 906),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 2982, 5791, 8433, 10914, 13246, 15431, 17477, 19397, 21182, 22856, 24405, 25845], 2154, 497, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 2981, 5677, 8111, 10300, 12262, 14282, 16179, 17955, 19606, 21146, 22592, 23929], 1994, 497),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 5149, 9808, 14010, 17790, 21182, 24677, 27953, 31015, 33873, 36544, 39021, 41332], 3444, 858),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 2535, 4922, 7168, 9277, 11259, 13116, 14855, 16487, 18005, 19428, 20744, 21968], 1831, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 2386, 4633, 6746, 8731, 10597, 12345, 13982, 15518, 16946, 18285, 19524, 20676], 1723, null),
      },
      airports: { "Airport Pickup": 412 }
    },
    "beihai": {
      name: "Beihai 北海（−40%価格）", country: "China", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 1992, 3887, 5689, 7400, 9023, 10562, 12019, 13406, 14711, 15944, 17120, 18219], 1518),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 4023, 7850, 11487, 14943, 18221, 21331, 24275, 27073, 29713, 32204, 34572, 36791], 3066),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 4062, 7925, 11598, 15086, 18396, 21540, 24512, 27334, 30004, 32519, 34904, 37145], 3095),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 6094, 11888, 17397, 22630, 27594, 32310, 36768, 41000, 45006, 48778, 52356, 55717], 4643),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）CNY 384/週", 384),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）CNY 749/週", 749),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）CNY 540/週", 540),
      "svc-survival-std":  F("【Service】Survival Kit Standard CNY 1,648（一回）", 1648),
      "svc-survival-comf": F("【Service】Survival Kit Comfort CNY 2,637（一回）", 2637),
      "svc-connection":    F("【Service】Connection Kit CNY 680（一回）", 680),
      "svc-cny-homestay":  F("【Supplement】Chinese New Year Homestay Supplement CNY 1,000（春節期間ホームステイ）", 1000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 2236, 4342, 6325, 8186, 9934, 11575, 13108, 14544, 15880, 17129, 18298, 19380], 1615, 373, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 2236, 4258, 6081, 7725, 9193, 10710, 12134, 13464, 14702, 15862, 16938, 17947], 1496, 373),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 3861, 7354, 10506, 13341, 15883, 18503, 20959, 23253, 25400, 27398, 29265, 30996], 2583, 644),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 1901, 3691, 5376, 6958, 8444, 9839, 11142, 12362, 13498, 14560, 15553, 16473], 1373, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 1789, 3474, 5060, 6549, 7947, 9260, 10486, 11635, 12704, 13703, 14638, 15504], 1292, null),
      },
      airports: { "Airport Pickup": 247 }
    },
    }
  };
  CURRENCIES.ltl_china = "CNY";
  PRIVATE_LESSON_PRICES.ltl_china = { "beijing": null, "shanghai": null, "chengde": null, "xian": null, "chengdu": null, "kunming": null, "beihai": null };
  PRICE_YEARS_OVERRIDE.ltl_china = { "beijing": [2026], "shanghai": [2026], "chengde": [2026], "xian": [2026], "chengdu": [2026], "kunming": [2026], "beihai": [2026] };

  SCHOOLS.ltl_taiwan = {
    name: "LTL Mandarin School（台湾）",
    currency: "TWD",
    campuses: {
    "taipei": {
      name: "Taipei 台北", country: "Taiwan", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 12800, 24900, 36300, 47200, 57500, 67300, 76600, 85400, 93700, 101500, 108900, 115800], 9700),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 25500, 49700, 72600, 94400, 115000, 134600, 153100, 170700, 187300, 203000, 217800, 231600], 19300),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 25500, 49600, 72500, 94300, 115000, 134600, 153100, 170600, 187200, 202900, 217700, 231600], 19300),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 38300, 74400, 108800, 141500, 172500, 201900, 229700, 255900, 280800, 304400, 326600, 347400], 29000),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）TWD 2,800/週", 2800),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）TWD 5,460/週", 5460),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）TWD 4,000/週", 4000),
      "svc-survival-std":  F("【Service】Survival Kit Standard TWD 8,900（一回）", 8900),
      "svc-survival-comf": F("【Service】Survival Kit Comfort TWD 14,200（一回）", 14200),
      "svc-connection":    F("【Service】Connection Kit TWD 4,800（一回）", 4800),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 19800, 38200, 55500, 71800, 87000, 101400, 114700, 127300, 138900, 149900, 160000, 169300], 14100, 3300, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 14800, 28900, 42500, 55400, 67900, 79900, 91300, 102200, 112700, 122700, 132300, 141400], 11800, 2500),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 16400, 32100, 47200, 61600, 75500, 88800, 101400, 113500, 125200, 136300, 147000, 157100], 13100, 2700),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 26800, 52400, 77000, 100600, 123300, 145000, 165800, 185700, 204800, 223000, 240400, 257100], 21400, 4500),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 16830, 32470, 47175, 61030, 73950, 86190, 97495, 108205, 118065, 127415, 136000, 143905], 11985, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 15840, 30560, 44400, 57440, 69600, 81120, 91760, 101840, 111120, 119920, 128000, 135440], 11280, null),
      },
      airports: { "Airport Pickup": 2100 }
    },
    "kaohsiung": {
      name: "Kaohsiung 高雄", country: "Taiwan", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 12800, 24900, 36300, 47200, 57500, 67300, 76600, 85400, 93700, 101500, 108900, 115800], 9700),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 25500, 49700, 72600, 94400, 115000, 134600, 153100, 170700, 187300, 203000, 217800, 231600], 19300),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 25500, 49600, 72500, 94300, 115000, 134600, 153100, 170600, 187200, 202900, 217700, 231600], 19300),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 38300, 74400, 108800, 141500, 172500, 201900, 229700, 255900, 280800, 304400, 326600, 347400], 29000),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）TWD 2,800/週", 2800),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）TWD 5,460/週", 5460),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）TWD 4,000/週", 4000),
      "svc-survival-std":  F("【Service】Survival Kit Standard TWD 8,900（一回）", 8900),
      "svc-survival-comf": F("【Service】Survival Kit Comfort TWD 14,200（一回）", 14200),
      "svc-connection":    F("【Service】Connection Kit TWD 4,800（一回）", 4800),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 19800, 38200, 55500, 71800, 87000, 101400, 114700, 127300, 138900, 149900, 160000, 169300], 14100, 3300, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 14800, 28900, 42500, 55400, 67900, 79900, 91300, 102200, 112700, 122700, 132300, 141400], 11800, 2500),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 16400, 32100, 47200, 61600, 75500, 88800, 101400, 113500, 125200, 136300, 147000, 157100], 13100, 2700),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 26800, 52400, 77000, 100600, 123300, 145000, 165800, 185700, 204800, 223000, 240400, 257100], 21400, 4500),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 16830, 32470, 47175, 61030, 73950, 86190, 97495, 108205, 118065, 127415, 136000, 143905], 11985, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 15840, 30560, 44400, 57440, 69600, 81120, 91760, 101840, 111120, 119920, 128000, 135440], 11280, null),
      },
      airports: { "Airport Pickup": 2100 }
    },
    }
  };
  CURRENCIES.ltl_taiwan = "TWD";
  PRIVATE_LESSON_PRICES.ltl_taiwan = { "taipei": null, "kaohsiung": null };
  PRICE_YEARS_OVERRIDE.ltl_taiwan = { "taipei": [2026], "kaohsiung": [2026] };

  SCHOOLS.ltl_singapore = {
    name: "LTL Mandarin School（シンガポール）",
    currency: "SGD",
    campuses: {
    "singapore": {
      name: "Singapore", country: "Singapore", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 850, 1659, 2428, 3158, 3851, 4509, 5132, 5722, 6280, 6808, 7306, 7776], 648),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 2044, 3989, 5837, 7593, 9260, 10841, 12339, 13758, 15100, 16369, 17566, 18696], 1558),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 2388, 4660, 6819, 8870, 10817, 12664, 14414, 16072, 17639, 19121, 20521, 21840], 1820),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 3582, 6989, 10228, 13305, 16226, 18996, 21621, 24107, 26459, 28682, 30781, 32760], 2730),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）SGD 140/週", 140),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）SGD 220/週", 220),
      "svc-survival-std":  F("【Service】Survival Kit Standard SGD 519（一回）", 519),
      "svc-survival-comf": F("【Service】Survival Kit Comfort SGD 830（一回）", 830),
      "svc-connection":    F("【Service】Connection Kit SGD 285（一回）", 285),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 1770, 3436, 5004, 6476, 7860, 9156, 10374, 11512, 12573, 13570, 14476, 15336], 1278, 295, true),
      "studio-single": A("Studio Apartment シングル・専用バス・簡易キッチン", [0, 1085, 2170, 3255, 4340, 5425, 6510, 7595, 8680, 9765, 10850, 11935, 13020], 1085, 155),
      "studio-double": A("Studio Apartment ダブル・専用バス・簡易キッチン", [0, 1225, 2450, 3675, 4900, 6125, 7350, 8575, 9800, 11025, 12250, 13475, 14700], 1225, 175),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 1504, 2921, 4253, 5505, 6681, 7783, 8818, 9785, 10687, 11534, 12305, 13036], 1086, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 1416, 2749, 4003, 5181, 6288, 7325, 8299, 9210, 10058, 10856, 11581, 12269], 1022, null),
      },
      airports: { "Airport Pickup": 90 }
    },
    }
  };
  CURRENCIES.ltl_singapore = "SGD";
  PRIVATE_LESSON_PRICES.ltl_singapore = { "singapore": null };
  PRICE_YEARS_OVERRIDE.ltl_singapore = { "singapore": [2026] };

  SCHOOLS.ltl_japan = {
    name: "LTL Japanese School（日本）",
    currency: "JPY",
    campuses: {
    "tokyo": {
      name: "Tokyo 東京", country: "Japan", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 44000, 85000, 123000, 160000, 195000, 227000, 258000, 286000, 314000, 340000, 365000, 388000], 32000),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 100000, 193000, 281000, 365000, 444000, 519000, 590000, 657000, 720000, 779000, 836000, 889000], 74000),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 111000, 217000, 316000, 410000, 499000, 584000, 664000, 740000, 812000, 880000, 943000, 1003000], 84000),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 167000, 325000, 474000, 615000, 749000, 876000, 997000, 1110000, 1218000, 1318000, 1414000, 1505000], 125000),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）JPY 18,000/週", 18000),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）JPY 35,100/週", 35100),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）JPY 17,000/週", 17000),
      "svc-survival-std":  F("【Service】Survival Kit Standard JPY 66,000（一回）", 66000),
      "svc-survival-comf": F("【Service】Survival Kit Comfort JPY 106,000（一回）", 106000),
      "svc-connection":    F("【Service】Connection Kit JPY 32,000（一回）", 32000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 64000, 123000, 178000, 230000, 279000, 325000, 367000, 407000, 444000, 478000, 510000, 540000], 45000, 11000, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 65000, 126000, 183000, 237000, 289000, 335000, 382000, 421000, 462000, 501000, 529000, 562000], 47000, 11000),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 90000, 175000, 254000, 328000, 401000, 464000, 529000, 583000, 640000, 693000, 733000, 778000], 65000, 15000),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 54400, 104550, 151300, 195500, 237150, 276250, 311950, 345950, 377400, 406300, 433500, 459000], 38250, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 51200, 98400, 142400, 184000, 223200, 260000, 293600, 325600, 355200, 382400, 408000, 432000], 36000, null),
      },
      airports: { "Airport Pickup": 30000 }
    },
    "osaka": {
      name: "Osaka 大阪", country: "Japan", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 44000, 85000, 123000, 160000, 195000, 227000, 258000, 286000, 314000, 340000, 365000, 388000], 32000),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 100000, 193000, 281000, 365000, 444000, 519000, 590000, 657000, 720000, 779000, 836000, 889000], 74000),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 111000, 217000, 316000, 410000, 499000, 584000, 664000, 740000, 812000, 880000, 943000, 1003000], 84000),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 167000, 325000, 474000, 615000, 749000, 876000, 997000, 1110000, 1218000, 1318000, 1414000, 1505000], 125000),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）JPY 18,000/週", 18000),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）JPY 35,100/週", 35100),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）JPY 17,000/週", 17000),
      "svc-survival-std":  F("【Service】Survival Kit Standard JPY 66,000（一回）", 66000),
      "svc-survival-comf": F("【Service】Survival Kit Comfort JPY 106,000（一回）", 106000),
      "svc-connection":    F("【Service】Connection Kit JPY 32,000（一回）", 32000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 64000, 123000, 178000, 230000, 279000, 325000, 367000, 407000, 444000, 478000, 510000, 540000], 45000, 11000, true),
      "shared-sb": A("Shared Apartment 個室・共用バス・共用キッチン", [0, 65000, 126000, 183000, 237000, 289000, 335000, 382000, 421000, 462000, 501000, 529000, 562000], 47000, 11000),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 90000, 175000, 254000, 328000, 401000, 464000, 529000, 583000, 640000, 693000, 733000, 778000], 65000, 15000),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 54400, 104550, 151300, 195500, 237150, 276250, 311950, 345950, 377400, 406300, 433500, 459000], 38250, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 51200, 98400, 142400, 184000, 223200, 260000, 293600, 325600, 355200, 382400, 408000, 432000], 36000, null),
      },
      airports: { "Airport Pickup": 30000 }
    },
    }
  };
  CURRENCIES.ltl_japan = "JPY";
  PRIVATE_LESSON_PRICES.ltl_japan = { "tokyo": null, "osaka": null };
  PRICE_YEARS_OVERRIDE.ltl_japan = { "tokyo": [2026], "osaka": [2026] };

  SCHOOLS.ltl_korea = {
    name: "LTL Korean School（韓国）",
    currency: "KRW",
    campuses: {
    "seoul": {
      name: "Seoul ソウル", country: "South Korea", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 368000, 712000, 1041000, 1352000, 1650000, 1926000, 2191000, 2440000, 2673000, 2890000, 3091000, 3288000], 274000),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 924000, 1794000, 2617000, 3397000, 4138000, 4836000, 5502000, 6127000, 6716000, 7268000, 7788000, 8283000], 690000),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 1112000, 2163000, 3152000, 4089000, 4975000, 5820000, 6623000, 7375000, 8085000, 8755000, 9394000, 9991000], 833000),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 1669000, 3245000, 4728000, 6134000, 7462000, 8729000, 9934000, 11062000, 12128000, 13133000, 14090000, 14986000], 1249000),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）KRW 150,000/週", 150000),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）KRW 293,000/週", 293000),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）KRW 150,000/週", 150000),
      "svc-survival-std":  F("【Service】Survival Kit Standard KRW 350,000（一回）", 350000),
      "svc-survival-comf": F("【Service】Survival Kit Comfort KRW 560,000（一回）", 560000),
      "svc-connection":    F("【Service】Connection Kit KRW 194,000（一回）", 194000),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 630000, 1230000, 1810000, 2370000, 2910000, 3430000, 3940000, 4430000, 4900000, 5360000, 5800000, 6230000], 519000, 105000, true),
      "mini": A("Mini Apartment（Goshiwon）個室・専用バス・共用キッチン", [0, 260000, 510000, 740000, 960000, 1180000, 1390000, 1590000, 1780000, 1970000, 2150000, 2330000, 2500000], 208000, 43000),
      "serviced": A("Serviced Apartment 専用バス・簡易キッチン", [0, 742000, 1483000, 2225000, 2966000, 3708000, 4450000, 5191000, 5933000, 6480000, 7200000, 7920000, 8640000], 720000, 124000),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 535500, 1045500, 1538500, 2014500, 2473500, 2915500, 3349000, 3765500, 4165000, 4556000, 4930000, 5295500], 441150, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 504000, 984000, 1448000, 1896000, 2328000, 2744000, 3152000, 3544000, 3920000, 4288000, 4640000, 4984000], 415200, null),
      },
      airports: { "Airport Pickup": 106000 }
    },
    }
  };
  CURRENCIES.ltl_korea = "KRW";
  PRIVATE_LESSON_PRICES.ltl_korea = { "seoul": null };
  PRICE_YEARS_OVERRIDE.ltl_korea = { "seoul": [2026] };

  SCHOOLS.ltl_vietnam = {
    name: "LTL Vietnamese School（ベトナム）",
    currency: "USD",
    campuses: {
    "saigon": {
      name: "Saigon（Ho Chi Minh City）", country: "Vietnam", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 243, 476, 695, 902, 1102, 1292, 1471, 1640, 1798, 1947, 2096, 2255], 185),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 480, 937, 1370, 1780, 2172, 2546, 2895, 3228, 3544, 3837, 4126, 4385], 365),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 472, 922, 1350, 1756, 2140, 2508, 2849, 3176, 3492, 3780, 4059, 4320], 360),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 708, 1383, 2025, 2634, 3210, 3762, 4274, 4764, 5238, 5670, 6089, 6480], 540),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）USD 54/週", 54),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）USD 105/週", 105),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）USD 90/週", 90),
      "svc-survival-std":  F("【Service】Survival Kit Standard USD 93（一回）", 93),
      "svc-survival-comf": F("【Service】Survival Kit Comfort USD 148（一回）", 148),
      "svc-connection":    F("【Service】Connection Kit USD 78（一回）", 78),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 271, 535, 789, 1038, 1276, 1511, 1733, 1954, 2168, 2365, 2565, 2759], 230, 45, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 229, 451, 664, 873, 1076, 1273, 1464, 1648, 1826, 1998, 2164, 2324], 194, 38),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 279, 550, 813, 1067, 1313, 1551, 1788, 2011, 2225, 2441, 2640, 2843], 237, 47),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 230, 455, 671, 882, 1085, 1284, 1473, 1661, 1843, 2010, 2180, 2345], 196, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 217, 428, 631, 830, 1021, 1209, 1386, 1563, 1734, 1892, 2052, 2207], 184, null),
      },
      airports: { "Airport Pickup Only": 33 }
    },
    "hanoi": {
      name: "Hanoi ハノイ", country: "Vietnam", regFee: 0, peakSupp: 0,
      courses: {
      "sg20": C("Small Group（グループ20h/週）", [0, 243, 476, 695, 902, 1102, 1292, 1471, 1640, 1798, 1947, 2096, 2255], 185),
      "sg20-1on1-10": C("Small Group & Individual（グループ20h＋1on1 10h/週）", [0, 480, 937, 1370, 1780, 2172, 2546, 2895, 3228, 3544, 3837, 4126, 4385], 365),
      "std-1on1-20": C("Standard Individual（1on1 20h/週）", [0, 472, 922, 1350, 1756, 2140, 2508, 2849, 3176, 3492, 3780, 4059, 4320], 360),
      "int-1on1-30": C("Intensive Individual（1on1 30h/週）", [0, 708, 1383, 2025, 2634, 3210, 3762, 4274, 4764, 5238, 5670, 6089, 6480], 540),
      "up-safari-10": W("【Upgrade】SAFARI 10h/週（1on1コースに追加・街中での実践レッスン）USD 54/週", 54),
      "up-safari-20": W("【Upgrade】SAFARI 20h/週（1on1コースに追加・街中での実践レッスン）USD 105/週", 105),
      "svc-guardian": W("【Service】Guardian Program（未成年者向け）USD 90/週", 90),
      "svc-survival-std":  F("【Service】Survival Kit Standard USD 93（一回）", 93),
      "svc-survival-comf": F("【Service】Survival Kit Comfort USD 148（一回）", 148),
      "svc-connection":    F("【Service】Connection Kit USD 78（一回）", 78),
      },
      accom: {
      "none": { name:"なし", low:0, peak:0 },
      "hs": A("Homestay 個室・朝夕食付", [0, 271, 535, 789, 1038, 1276, 1511, 1733, 1954, 2168, 2365, 2565, 2759], 230, 45, true),
      "shared-pb": A("Shared Apartment 個室・専用バス・共用キッチン", [0, 229, 451, 664, 873, 1076, 1273, 1464, 1648, 1826, 1998, 2164, 2324], 194, 38),
      "studio": A("Studio Apartment 専用バス・簡易キッチン", [0, 279, 550, 813, 1067, 1313, 1551, 1788, 2011, 2225, 2441, 2640, 2843], 237, 47),
      "hs-bo": A("Homestay 個室・朝食のみ（料金表Homestay額×85%で算出・要確認）", [0, 230, 455, 671, 882, 1085, 1284, 1473, 1661, 1843, 2010, 2180, 2345], 196, null),
      "hs-nf": A("Homestay 個室・食事なし（料金表Homestay額×80%で算出・要確認）", [0, 217, 428, 631, 830, 1021, 1209, 1386, 1563, 1734, 1892, 2052, 2207], 184, null),
      },
      airports: { "Airport Pickup Only": 33 }
    },
    }
  };
  CURRENCIES.ltl_vietnam = "USD";
  PRIVATE_LESSON_PRICES.ltl_vietnam = { "saigon": null, "hanoi": null };
  PRICE_YEARS_OVERRIDE.ltl_vietnam = { "saigon": [2026], "hanoi": [2026] };


  // ---- Zabaan School for Languages（インド・INR）--------------------------------
  // 出典: Zabaan Institutional Pricing（法人負担のバルク時間パッケージ・年版記載なし／2026-11受領）
  // ・全価格 GST 18% 込み。パッケージは購入日から3年間有効・全言語で利用可
  const ZB_NOTE = "法人向け料金（GST18%込）。パッケージは購入日から3年間有効・Hindi/Urdu/Sanskrit/Dari/Punjabi/Persian/Pashto/Arabic/Tamilの全言語で利用可。📝コミッション率未確認のため0%で計算。";
  const ZP = (h, pct, rate, total) => ({ name:`Bulk Hour Package ${h}時間（${pct}%OFF・Rs ${rate}/h）総額 Rs ${fmtN(total)}`, type:"fixed", fixedPrice:total, commission:CM, note:`期間（週数）に関係なく固定額。${ZB_NOTE}` });
  SCHOOLS.zabaan = {
    name: "Zabaan School for Languages",
    currency: "INR",
    campuses: {
      "new-delhi": {
        name: "New Delhi（法人向けバルク時間パッケージ）", country: "India", regFee: 0, peakSupp: 0,
        courses: {
          "1to1-hourly": { name:"Private 1:1 Lessons Rs 2,450/時間（割引なし・GST18%込）", type:"1to1", pricePerHour:2450, defaultHours:10, commission:CM, note:`時間数/週×週数で計算。まとまった時間数ならパッケージの方が割安。${ZB_NOTE}` },
          "pkg-15":  ZP(15,  5,  "2,327.50", 34912.50),
          "pkg-30":  ZP(30,  10, "2,205.00", 66150),
          "pkg-60":  ZP(60,  15, "2,082.50", 124950),
          "pkg-120": ZP(120, 20, "1,960.00", 235200),
        },
        accom: { "none": { name:"なし（料金表に宿泊記載なし）", low:0, peak:0 } },
        airports: {}
      }
    }
  };
  CURRENCIES.zabaan = "INR";
  PRIVATE_LESSON_PRICES.zabaan = { "new-delhi": 2450 };
})();

// =====================================================================
// 2026-12-14 追加: SSLC 2027年版 / Rennert New York 2027年版 / Mandarin House（2026 USD Price List）
// =====================================================================
(function(){
  // ---- SSLC Language College 2027年版 ----------------------------------------
  // 出典: SSLC Fee Information 2027（Update Nov 12, 2026）／2027 SSLC・VIC Homestay Fees（2027/1/1以降開始の滞在）
  // ・授業料・教材費・登録費・送迎は2026年版から据え置き
  // ・ホームステイ ハイシーズン: 5/30〜8/29（滞在日ベース）。19歳以上表はVancouver・Victoria共通（2026年版の表の食い違いは2027年版で解消）
  // ・18歳以下表はVancouverキャンパスのみ
  const SS_NOTE = "2027年版（2027/1/1以降申込）・授業料は2026年版から据え置き。※コミッション率要確認（2026年版と同じ25%で仮置き）。毎週月曜開始。手動追加費用: 医療保険$3/日・特別食$10/日・個室バス$80/週・延泊$80/泊・TOEIC IP $90・Pathway申請$380・2人目家族登録$80/手配$150・Custodian Letter要問合せ。教材費は36週超で+$10/週（手動）";
  const ssMat = { type:"bracket", brackets:[{maxWeeks:4,fee:120},{maxWeeks:11,fee:180},{maxWeeks:19,fee:290},{maxWeeks:27,fee:410},{maxWeeks:999,fee:490}] };
  const ssMatS = { type:"bracket", brackets:[{maxWeeks:4,fee:70},{maxWeeks:11,fee:90},{maxWeeks:19,fee:140},{maxWeeks:27,fee:200},{maxWeeks:999,fee:245}] };
  const ssESL = () => ({
    "esl25": { name:"ESL 25h/週", type:"group", prices:[430,420,395], brackets:[1,12,24], extraPerWeek:395, commission:0.25, note:SS_NOTE },
    "esl20": { name:"ESL 20h/週", type:"group", prices:[385,375,350], brackets:[1,12,24], extraPerWeek:350, commission:0.25 },
    "esl15": { name:"ESL 15h/週", type:"group", prices:[320,300,280], brackets:[1,12,24], extraPerWeek:280, commission:0.25 },
  });
  const ssHS19 = {
    "hs-private-full": { name:"ホームステイ 個室・3食（19歳以上）",  low:350, peak:385, placementFee:260 },
    "hs-private-half": { name:"ホームステイ 個室・2食（19歳以上）",  low:330, peak:360, placementFee:260 },
    "hs-shared-full":  { name:"ホームステイ 相部屋・3食（19歳以上・2名同時申込のみ）", low:320, peak:350, placementFee:260 },
    "hs-shared-half":  { name:"ホームステイ 相部屋・2食（19歳以上・2名同時申込のみ）", low:310, peak:340, placementFee:260 },
  };
  const ssAir = { "Pick Up": 150, "Drop Off": 130, "往復": 280, "UM Pick Up (未成年単独)": 215, "UM Drop Off (未成年単独)": 220 };

  SCHOOLS.sslc.campuses["vancouver-2027"] = {
    name: "Vancouver（2027年版）", country: "Canada", regFee: 180, peakSupp: 0,
    accomPeakStart: "05-30", accomPeakEnd: "08-30",
    materialsFee: ssMat,
    courses: Object.assign(ssESL(), {
      "esl10": { name:"ESL 10h/週（BE Part-time / CACCT 10hもこの料金）", type:"group", prices:[220,210,200], brackets:[1,12,24], extraPerWeek:200, commission:0.25, materialsFee:ssMatS },
      "esl5":  { name:"ESL 5h/週", type:"group", prices:[115,110,105], brackets:[1,12,24], extraPerWeek:105, commission:0.25, materialsFee:ssMatS },
      "pmm25":   { name:"PMM Power Speaking & Modern Media 25h/週（4週〜）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:100} },
      "ielts25": { name:"IELTS Test Preparation 25h/週（4週〜）",             type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:210} },
      "epe25":   { name:"EPE English for Post-Secondary Education 25h/週（4週〜・指定開始日）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:280}, note:"2027年の開始日はPrice Listに記載なし・要確認" },
      "be25":    { name:"BE Business English 25h/週（4週〜・季節開講）",      type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:160}, note:"季節開講。2027年の開講日は要確認" },
      "me25":    { name:"ME Medical English 25h/週（4週〜・季節開講）",       type:"group", prices:[510], brackets:[1], extraPerWeek:510, commission:0.25, materialsFee:{type:"fixed",fee:280}, note:"季節開講。2027年の開講日は要確認" },
      "children-esl": { name:"Children ESL 6-12歳（保護者同伴・2週〜）", type:"group", prices:[495,470], brackets:[1,5], extraPerWeek:470, commission:0.25,
        materialsFee:{ type:"bracket", brackets:[{maxWeeks:4,fee:130},{maxWeeks:999,fee:175}] }, note:"ECF 2027: Winter 1/4-2/26, Summer 7/5-8/27" },
      "winter-camp-hs":  { name:"Junior Winter Camp ホームステイ付 13-17歳（2027/1/4-1/29・2-4週）", type:"grandline-fixed", priceTable:[0,0,3380,4525,5650], materialsFee:{type:"fixed",fee:0}, commission:0.25, note:"2027年版・2026年版と同額。登録費$180が自動加算されます（要確認）" },
      "winter-camp-day": { name:"Junior Winter Camp 宿泊なし 13-17歳（2027/1/4-1/29・2-4週）",       type:"grandline-fixed", priceTable:[0,0,2150,2950,3730], materialsFee:{type:"fixed",fee:0}, commission:0.25 },
      "summer-camp-hs":  { name:"Good Time Summer ホームステイ付 13-17歳（2027/7/6-8/22・2-4週+Extra週$1,400）", type:"grandline-fixed", priceTable:[0,0,3520,4730,5800,7200,8600,10000], materialsFee:{type:"fixed",fee:0}, commission:0.25, note:"2027年版・値上げ（2026: 2週$3,500）。5週以上は4週料金+Extra週$1,400/週" },
      "summer-camp-day": { name:"Good Time Summer 宿泊なし 13-17歳（2027/7/6-8/22・2-4週+Extra週$1,050）",       type:"grandline-fixed", priceTable:[0,0,2100,2800,3500,4550,5600,6650], materialsFee:{type:"fixed",fee:0}, commission:0.25, note:"2027年版・Extra週が$1,025→$1,050に値上げ" },
    }),
    accom: Object.assign({ "none": { name:"なし", low:0, peak:0 } }, ssHS19, {
      "hs-u18-private-full": { name:"ホームステイ 個室・3食（18歳以下）",  low:370, peak:405, placementFee:260 },
      "hs-u18-private-half": { name:"ホームステイ 個室・2食（18歳以下）",  low:355, peak:385, placementFee:260 },
      "hs-u18-shared-full":  { name:"ホームステイ 相部屋・3食（18歳以下・2名同時申込のみ）", low:345, peak:375, placementFee:260 },
      "hs-u18-shared-half":  { name:"ホームステイ 相部屋・2食（18歳以下・2名同時申込のみ）", low:335, peak:365, placementFee:260 },
    }),
    airports: ssAir
  };
  SCHOOLS.sslc.campuses["victoria-2027"] = {
    name: "Victoria（2027年版）", country: "Canada", regFee: 180, peakSupp: 0,
    accomPeakStart: "05-30", accomPeakEnd: "08-30",
    materialsFee: ssMat,
    courses: Object.assign(ssESL(), {
      "ielts25": { name:"IELTS Test Preparation 25h/週（4週〜）", type:"group", prices:[430], brackets:[1], extraPerWeek:430, commission:0.25, materialsFee:{type:"fixed",fee:210} },
    }),
    // 2027年版のJunior Camp（Good Time Summer）はVancouverのみ記載
    accom: Object.assign({ "none": { name:"なし", low:0, peak:0 } }, ssHS19),
    airports: ssAir
  };
  PRIVATE_LESSON_PRICES.sslc["vancouver-2027"] = 90;   // $90/60分・4週ごとに最低12回
  PRIVATE_LESSON_PRICES.sslc["victoria-2027"]  = 90;
  PRICE_YEARS_OVERRIDE.sslc = { "vancouver":[2026], "victoria":[2026], "vancouver-2027":[2027], "victoria-2027":[2027] };

  // ---- Rennert New York 2027年版 ---------------------------------------------
  // 出典: Rennert New York Fees and Dates 2027（2026/10/15）
  // ・American English・Professional Group・宿泊・登録費$155・教材$69・送迎は2026年版から据え置き
  // ・夏季ホームステイ加算 $35/週（6/1〜8/30）・Christmas週$50・教材$69は index.html 側で自動計上
  const RN_NOTE = "2027年版。※コミッション率は2026年版と同じ25%で仮置き（要確認）。休校日: 1/1, 2/15, 5/31, 6/18, 7/5, 9/6, 11/25-26, 12/20-24。22レッスン/週以上はF-1学生ビザが必要。手動追加: 保険$4.20/日・特別食$45/週・18歳未満ホームステイ$25/週・Express mail $85";
  SCHOOLS.rennert.campuses["new-york-2027"] = {
    name: "New York (Midtown)（2027年版）", country: "USA", regFee: 155, peakSupp: 0,
    courses: {
      "vacation-16":  { name:"Vacation English (16L/週, Tourist visa)",  type:"group", prices:[425,400,375,350],     brackets:[1,4,12,24], commission:0.25, note:RN_NOTE },
      "vacation-20":  { name:"Vacation English (20L/週, Tourist visa)",  type:"group", prices:[475,450,425,400],     brackets:[1,4,12,24], commission:0.25 },
      "intensive-22": { name:"Intensive English (22L/週, Student visa)", type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
      "intensive-30": { name:"Intensive English (30L/週, Student visa)", type:"group", prices:[575,550,525,500,450], brackets:[1,4,12,24,36], commission:0.25 },
      "business-20":  { name:"Business English (20L/週, Tourist visa)",  type:"group", prices:[475,450,425,400],     brackets:[1,4,12,24], commission:0.25 },
      "business-22":  { name:"Business English (22L/週, Student visa)",  type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
      "toefl-20":     { name:"TOEFL Success (20L/週, Tourist visa・最長12週)", type:"group", prices:[475,450,425], brackets:[1,4,12], commission:0.25 },
      "toefl-22":     { name:"TOEFL Success (22L/週, Student visa・最長12週)", type:"group", prices:[500,475,450], brackets:[1,4,12], commission:0.25 },
      "eap-22":       { name:"English for Academic Purposes (22L/週, Student visa)", type:"group", prices:[500,475,450,425,375], brackets:[1,4,12,24,36], commission:0.25 },
      "electives-10": { name:"Electives 午後選択クラス (10L/週・他コースに追加)", type:"group", prices:[180,162,121], brackets:[1,4,12], commission:0.25, note:"メインコースに追加する選択クラス。登録費は「なし」を選択（メインコース側で計上）。24週以上の料金はPrice Listに記載なし" },
      "pro-group-15": { name:"Professional Group (15h/週・朝)",            type:"group", prices:[775,695,650,630],     brackets:[1,2,3,6], commission:0.25, note:"Executive English: 60分レッスン・最大6名" },
      "pro-group-18": { name:"Professional Group + 3 (18h/週・個人3h込)",  type:"group", prices:[1075,995,950,930],    brackets:[1,2,3,6], commission:0.25 },
      "pro-combo-30": { name:"Professional Combination (30h/週・グループ+個人)", type:"group", prices:[2400,2130,2050,1970], brackets:[1,2,3,6], commission:0.25 },
      "1to1-10h":     { name:"Private Lessons 10h package（General/Teen English）", type:"rennert-fixed", fixedPrice:1050, commission:0.25 },
      "1to1-20h":     { name:"Private Lessons 20h package（General/Teen English）", type:"rennert-fixed", fixedPrice:1900, commission:0.25 },
      "1to1-35h":     { name:"Private Lessons 35時間以上 $85/h（General/Teen English）", type:"1to1", pricePerHour:85,  defaultHours:10, commission:0.25, note:"総時間数（時間/週×週数）が35時間以上の場合の単価" },
      "pro-1to1-5":   { name:"Professional English 個人 5〜10時間 $135/h",  type:"1to1", pricePerHour:135, defaultHours:5,  commission:0.25, note:"総時間数（時間/週×週数）で単価が変わります。5〜10h: $135・11h〜: $125・20h〜: $115" },
      "pro-1to1-11":  { name:"Professional English 個人 11時間以上 $125/h", type:"1to1", pricePerHour:125, defaultHours:11, commission:0.25, note:"総時間数11〜19時間の単価" },
      "pro-1to1-20":  { name:"Professional English 個人 20時間以上 $115/h", type:"1to1", pricePerHour:115, defaultHours:20, commission:0.25, note:"総時間数20時間以上の単価" },
    },
    accom: {
      "none":                 { name:"なし", low:0, peak:0 },
      "homestay-bk-bb":       { name:"Homestay Brooklyn/Queens・Breakfast 7days（最短2週）", low:420, peak:420, placementFee:125, rennertSummer:true },
      "homestay-bk-b5d":      { name:"Homestay Brooklyn/Queens・B+Dinner 5days（最短2週）",  low:515, peak:515, placementFee:125, rennertSummer:true, halfBoard:true },
      "homestay-bk-b7d":      { name:"Homestay Brooklyn/Queens・B+Dinner 7days（最短2週）",  low:550, peak:550, placementFee:125, rennertSummer:true, halfBoard:true },
      "homestay-mh-bb":       { name:"Homestay Manhattan・Breakfast 7days（最短2週）",       low:595, peak:595, placementFee:125, rennertSummer:true },
      "homestay-mh-b5d":      { name:"Homestay Manhattan・B+Dinner 5days（最短2週）",        low:755, peak:755, placementFee:125, rennertSummer:true, halfBoard:true },
      "residence-single":     { name:"Student Residence・Standard Single 共用バス",          low:630, peak:630, placementFee:125 },
      "residence-uws":        { name:"Student Residence・Upper West Side Single ensuite",   low:750, peak:750, placementFee:125 },
      "residence-midtown":    { name:"Student Residence・Midtown Single ensuite",           low:850, peak:850, placementFee:125 },
      "apt-studio-single":    { name:"Apartment・Studio Single（18歳以上・デポジット$500）", low:850, peak:850, placementFee:125 },
    },
    airports: { "LaGuardia / JFK (one way)":225, "Newark NJ (one way)":275 }
  };
  PRIVATE_LESSON_PRICES.rennert["new-york-2027"] = 85;
  PRICE_YEARS_OVERRIDE.rennert = { "new-york":[2026], "new-york-2027":[2027] };

  // ---- Mandarin House（中国語・USD建て）-------------------------------------
  // 出典: 2026 Mandarin House USD Pricelist（2027年版未受領）
  // ・開始日: 祝日を除く毎週月曜。春節休み 2/14〜2/22 は授業なし
  // ・Price Listに都市（キャンパス）の記載なし → 申込時に要確認
  const MH_CM = 0; // コミッション（要確認）
  const MH_NOTE = "2026年版USD Price List。📝コミッション率未確認のため0%で計算。開始日: 祝日を除く毎週月曜・春節休み2/14〜2/22は授業なし。手動追加: 教材(MH Textbook) $29.42・eGrammar Video $80.90・LOA 1-3ヶ月$125.03/4-6ヶ月$198.58・New Arrival Orientation $95.61・清掃$125.03/週・延泊（ホームステイ$68.40/泊・スタジオ$83.11/泊）";
  const mhTut = (label, p) => ({ name:`${label} $${p}/レッスン`, type:"1to1", pricePerHour:p, hoursLabel:"レッスン数/週", unitName:"レッスン", defaultHours:10, commission:MH_CM, note:"単価は総レッスン数（レッスン数/週×週数）の区分で選択: 20回〜/40回〜/80回〜/160回〜" });
  SCHOOLS.mandarin_house = {
    name: "Mandarin House（中国語）",
    currency: "USD",
    campuses: {
      "china": {
        name: "China（キャンパス共通 USD Price List）", country: "China", regFee: 100.03, peakSupp: 0,
        courses: {
          "g30": { name:"Comprehensive G30（30レッスン/週）",  type:"group", prices:[604.57,592.80,573.68,548.68], brackets:[1,3,6,24], commission:MH_CM, note:MH_NOTE },
          "g20": { name:"Conversational G20（20レッスン/週）", type:"group", prices:[425.11,416.29,403.05,385.40], brackets:[1,3,6,24], commission:MH_CM, note:MH_NOTE },
          "c30": { name:"Cultural Immersion C30（30レッスン/週・最長5週）", type:"group", prices:[648.70,639.88], brackets:[1,3], commission:MH_CM, note:"6週以上の料金はPrice ListでN/A。"+MH_NOTE },
          "pt-g2-12": { name:"Part Time G2 12週（固定額）", type:"fixed", fixedPrice:585.45,  commission:MH_CM, note:"週数に関係なく固定額" },
          "pt-g2-24": { name:"Part Time G2 24週（固定額）", type:"fixed", fixedPrice:1098.82, commission:MH_CM, note:"週数に関係なく固定額" },
          "pt-g2-36": { name:"Part Time G2 36週（固定額）", type:"fixed", fixedPrice:1596.01, commission:MH_CM, note:"週数に関係なく固定額" },
          "pt-g2-48": { name:"Part Time G2 48週（固定額）", type:"fixed", fixedPrice:2034.36, commission:MH_CM, note:"週数に関係なく固定額" },
          "1to1-20":  mhTut("中国語 個人 1-on-1 対面 20回〜",  41.19),
          "1to1-40":  mhTut("中国語 個人 1-on-1 対面 40回〜",  38.25),
          "1to1-80":  mhTut("中国語 個人 1-on-1 対面 80回〜",  35.30),
          "1to1-160": mhTut("中国語 個人 1-on-1 対面 160回〜", 32.36),
          "online-20":  mhTut("中国語 個人 1-on-1 オンライン 20回〜",  36.77),
          "online-40":  mhTut("中国語 個人 1-on-1 オンライン 40回〜",  33.83),
          "online-80":  mhTut("中国語 個人 1-on-1 オンライン 80回〜",  30.89),
          "online-160": mhTut("中国語 個人 1-on-1 オンライン 160回〜", 27.95),
          "camp-focus": { name:"Teens/Juniors Camp \"Language Focus\"（登録・20L/週・教材込）", type:"group", prices:[554.56,545.73,532.49,514.84], brackets:[1,2,4,6], regFee:0, commission:MH_CM, note:"夏6〜8月・冬12〜1月。9:00-15:00 月〜金" },
          "camp-plus":  { name:"Teens/Juniors Camp \"Language Plus\"（+昼食6回/週・文化WS・土曜遠足）", type:"group", prices:[917.89,894.36,866.41,832.57], brackets:[1,2,4,6], regFee:0, commission:MH_CM, note:"宿泊・送迎は含まない" },
          "camp-all":   { name:"Teens/Juniors Camp \"All Inclusive\"（+ホームステイ個室2食・手配・空港送迎込）", type:"group", prices:[1687.21,1646.03,1598.95,1547.47], brackets:[1,2,4,6], regFee:0, commission:MH_CM, note:"宿泊・送迎込のため宿泊・空港送迎は追加しないでください" },
        },
        accom: {
          "none": { name:"なし", low:0, peak:0 },
          "homestay": { name:"Homestay 個室・2食（1-3週$425.11/4-8週$395.69/9週+$366.27）", tiers:{ brackets:[1,4,9], prices:[425.11,395.69,366.27] }, placementFee:144.16 },
          "studio":   { name:"Private Studio Apartment（4週〜・4-8週$513.37/9週+$483.95）",  tiers:{ brackets:[1,9],   prices:[513.37,483.95] }, placementFee:144.16 },
        },
        airports: { "Airport Transfer（片道）":114.74, "Airport Transfer（往復）":229.48 }
      }
    }
  };
  CURRENCIES.mandarin_house = "USD";
  PRIVATE_LESSON_PRICES.mandarin_house = { "china": 41.19 };
  PRICE_YEARS_OVERRIDE.mandarin_house = { "china": [2026] };
})();

// =====================================================================
// 2026-12-14 追加: WSE Wimbledon 2027年版 / London School of English 2027年版
// ・どちらも別キャンパス「〜-2027」として2026年版と併存（開始日に応じて選択）
// 出典: 2027-WSE-Adults-Course-Dates-and-Fees.pdf（LAST UPDATE 04/09/26）
//       2027 London School of English Course Guide（Course Schedule & Fees）
// =====================================================================
(function(){
  const NOMAT = { type:"fixed", fee:0 };           // 教材費込みコース用
  const wk = (ranges)=>{ const o={}; ranges.forEach(([a,b,p])=>{ for(let w=a;w<=b;w++) o[w]=p; }); return o; };

  // ================= WSE Wimbledon 2027（GBP）=================
  // ・登録費£65（2026: £60）・教材費は週数ブラケットで自動計上（1-3週£45/4-8週£55/9-12週£70/13-23週£85/24-35週£95/36週+£110）
  // ・宿泊は全タイプ初週£60加算（placementFee）・ホームステイ夏季£20/週（6/26〜8/1）
  // ・自動計算なし（note参照）: 特別食£50/週・クリスマス2週間ホームステイ£80/週・Flexi Cancellation £10/週(上限£100)
  // ・休校: 1/1, 3/26, 3/29, 5/3, 5/31, 8/30（祝日週は火曜開始・授業料減額なし）、12/17〜2028/1/4
  const STD = wk([[1,4,455],[5,11,430],[12,23,377],[24,36,326]]);
  const INT = wk([[1,4,513],[5,11,486],[12,23,408],[24,36,357]]);
  const ESS = wk([[1,4,397],[5,11,374],[12,23,346],[24,36,295]]);
  const W27 = "2027年版。";
  if (SCHOOLS.wse) {
    SCHOOLS.wse.campuses["wimbledon"].name = "Wimbledon（2026年版）";
    SCHOOLS.wse.campuses["wimbledon-2027"] = {
      name: "Wimbledon（2027年版）", country: "UK", regFee: 65, peakSupp: 0,
      accomPeakStart: "06-26", accomPeakEnd: "08-01",
      materialsFee: { type:"bracket", brackets:[{maxWeeks:3,fee:45},{maxWeeks:8,fee:55},{maxWeeks:12,fee:70},{maxWeeks:23,fee:85},{maxWeeks:35,fee:95},{maxWeeks:999,fee:110}] },
      courses: {
        "standard":  { name:"General English Standard (21h/week)",    type:"wse", wseType:"standard",  commission:0.25, weeklyPrices:STD, note:W27+"値上げ（2026: £439〜）。1-50週・毎週月曜開始（祝日週は火曜）。Essential＋Option 1つも同額。" },
        "intensive": { name:"General English Intensive (24.5h/week)", type:"wse", wseType:"intensive", commission:0.25, weeklyPrices:INT, note:W27+"Standard＋Option 1つ（Communication Skills/Grammar & Writing/IELTS & Academic Writing/Cambridge Exam Skills/Employment Skills/Ai Study Skills）。" },
        "essential": { name:"General English Essential (17.5h/week)", type:"wse", wseType:"essential", commission:0.25, weeklyPrices:ESS, note:W27+"午前のみ。" },
        "business":  { name:"Business English & Professional Skills (21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:STD, note:W27+"B2〜C1・18歳+・1-12週・毎週月曜開始。" },
        "beginners": { name:"Beginners Standard (A1-A2・21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:STD, note:W27+"開始日: 1/4, 5/10, 9/6（期間中Flexi Start可）・1-10週。Essential Beginners(17.5h)はEssential料金。" },
        "ielts-standard": { name:"IELTS Preparation with Pre-Sessional Academic English (21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:STD, note:W27+"開始日: 1/4, 3/15, 5/24, 7/26, 10/11（Flexi Start可）。IELTS試験料約£290は別途（Add-onで追加）。" },
        "ielts-express": { name:"IELTS Express Academic (21h/week・4週 6/28-7/23)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:wk([[1,4,455]]), note:W27+"新設。6/28〜7/23の4週・B2〜C1。試験7/24(CB)・試験料約£290別途。" },
        "cambridge": { name:"Cambridge Exam Prep B2 First / C1 Advanced / C2 Proficiency (21h/week)", type:"wse", wseType:"standard", commission:0.25, weeklyPrices:STD, note:W27+"開始日: 1/4, 4/5, 10/4（各1-10週）・夏期B2/C1は7/5-8/27（1-8週）。試験料別途: B2 £265・C1 £270・C2 £275。" },
        "oet":       { name:"OET Preparation (24.5h・1週)", type:"group", prices:[540], brackets:[1], fixedWeeks:1, regFee:0, materialsFee:NOMAT, commission:0.25, note:W27+"新設。1週£540（教材費・登録費込 → 登録費£0）。開始日: 3/15, 6/14, 9/20, 11/29。20歳+。OET試験は本人がOETに直接申込。" },
        "30plus":    { name:"30+ English for Life and Work (21h/week・夏季のみ)", type:"wse", wseType:"standard", materialsFee:NOMAT, commission:0.25, weeklyPrices:wk([[1,4,455],[5,7,430]]), note:W27+"30歳+・最大10名。7/5〜8/16の月曜開始・8/20終了・1-7週。教材費込。" },
        "50plus":    { name:"50+ English & Culture: Experience London (25h/week・1-2週)", type:"firstN", firstWeeks:1, firstPrice:825, addlPrice:720, materialsFee:NOMAT, commission:0.25, note:W27+"1週£825（初週土曜遠足込）/2週£1,545。開始日: 7/19, 8/9, 9/20。50歳+・最大12名。教材費込。" },
        "50plus-nosat": { name:"50+ English & Culture（1週・土曜遠足なし）", type:"group", prices:[720], brackets:[1], fixedWeeks:1, materialsFee:NOMAT, commission:0.25, note:W27+"1週のみ£720（土曜遠足なし）。" },
        "global-leaders": { name:"Global Leaders 17-21歳 (23.5h/week・1-4週)", type:"group", prices:[645], brackets:[1], materialsFee:NOMAT, commission:0.25, note:W27+"7/5〜7/30・Flexi Start/Finish。B2〜C2・最大16名。教材費込。" },
        "1to1":      { name:"One-to-One (per lesson £90・60分)", type:"wse-1to1", pricePerLesson:90, materialsFee:NOMAT, commission:0.25, note:W27+"週1〜21レッスン・対面/オンライン。15L=£1,350/18L=£1,620/21L=£1,890。教材費込。" },
        "addon-1to1": { name:"Add-on One-to-One（1セッション105分）週1/2/3回＝£140/£280/£420 ※週数欄=週数、メインコースと併用", type:"group", prices:[140], brackets:[1], regFee:0, materialsFee:NOMAT, commission:0.25, note:W27+"週1回£140/週。2回なら2倍・3回なら3倍で手動調整。メインコースの別行として追加（登録費・教材費は二重計上しないよう0）。" },
        "addon-2to1": { name:"Add-on Two-to-One（1人あたり・105分）週1/2/3回＝£95/£190/£285", type:"group", prices:[95], brackets:[1], regFee:0, materialsFee:NOMAT, commission:0.25, note:W27+"2名同時申込・同レベル。週1回£95/人。" },
      },
      accom: {
        "none":                   { name:"なし", low:0, peak:0 },
        "hs-std-bd":              { name:"Homestay Standard・Breakfast & dinner full week（16+）",        low:280, peak:300, placementFee:60, halfBoard:true },
        "hs-std-bd5":             { name:"Homestay Standard・朝食毎日＋夕食(日-木)（18+）",               low:255, peak:275, placementFee:60, halfBoard:true },
        "hs-std-bo":              { name:"Homestay Standard・Breakfast only（18+）",                       low:230, peak:250, placementFee:60 },
        "hs-std-sc":              { name:"Homestay Standard・Self catering（18+）",                        low:205, peak:225, placementFee:60 },
        "hs-z56-bd":              { name:"Homestay Standard Zones 5&6・Breakfast & dinner（16+）",         low:260, peak:280, placementFee:60, halfBoard:true },
        "hs-z56-bd5":             { name:"Homestay Standard Zones 5&6・朝食毎日＋夕食(日-木)（18+）",      low:235, peak:255, placementFee:60, halfBoard:true },
        "hs-z56-bo":              { name:"Homestay Standard Zones 5&6・Breakfast only（18+）",             low:210, peak:230, placementFee:60 },
        "hs-z56-sc":              { name:"Homestay Standard Zones 5&6・Self catering（18+）",              low:185, peak:205, placementFee:60 },
        "hs-stdplus-bd":          { name:"Homestay Standard Plus（専用バス）・Breakfast & dinner（16+）",  low:330, peak:350, placementFee:60, halfBoard:true },
        "hs-stdplus-bd5":         { name:"Homestay Standard Plus・朝食毎日＋夕食(日-木)（18+）",           low:300, peak:320, placementFee:60, halfBoard:true },
        "hs-stdplus-bo":          { name:"Homestay Standard Plus・Breakfast only（18+）",                  low:270, peak:290, placementFee:60 },
        "hs-stdplus-sc":          { name:"Homestay Standard Plus・Self catering（18+）",                   low:255, peak:275, placementFee:60 },
        "hs-superior-bd":         { name:"Homestay Superior（専用バス・徒歩圏）・Breakfast & dinner（16+）", low:375, peak:395, placementFee:60, halfBoard:true },
        "hs-superior-bd5":        { name:"Homestay Superior・朝食毎日＋夕食(日-木)（18+）",                low:350, peak:370, placementFee:60, halfBoard:true },
        "hs-superior-bo":         { name:"Homestay Superior・Breakfast only（18+）",                       low:325, peak:345, placementFee:60 },
        "hs-superior-sc":         { name:"Homestay Superior・Self catering（18+）",                        low:310, peak:330, placementFee:60 },
        "queens-lodge-ensuite":   { name:"Queens Lodge（Superior）・Single ensuite",                       low:430, peak:430, placementFee:60 },
        "queens-lodge-privbath":  { name:"Queens Lodge（Superior）・Single private bathroom",              low:405, peak:405, placementFee:60 },
        "queens-lodge-large":     { name:"Queens Lodge（Superior）・Large room ensuite",                   low:455, peak:455, placementFee:60 },
        "kings-lodge-ensuite":    { name:"Kings Lodge（Superior）・Single ensuite",                        low:405, peak:405, placementFee:60 },
        "kings-lodge-large":      { name:"Kings Lodge（Superior）・Large room ensuite",                    low:455, peak:455, placementFee:60 },
        "kings-lodge-twin":       { name:"Kings Lodge（Superior）・Twin ensuite（1人あたり・2名同行のみ）", low:320, peak:320, placementFee:60 },
        "beverley-lodge-ensuite": { name:"Beverley Lodge（Standard Plus）・Single ensuite",                low:305, peak:305, placementFee:60 },
        "beverley-lodge-large":   { name:"Beverley Lodge（Standard Plus）・Large single ensuite",          low:345, peak:345, placementFee:60 },
        "justin-james-ensuite":   { name:"Justin James Serviced・Single ensuite（最短2週）",               low:440, peak:440, placementFee:60 },
        "justin-james-large":     { name:"Justin James Serviced・Large room ensuite（最短2週）",           low:470, peak:470, placementFee:60 },
        "justin-james-twin":      { name:"Justin James Serviced・Twin/Double ensuite（1人あたり・最短2週）", low:335, peak:335, placementFee:60 },
        "signal-house-to0831":    { name:"Signal House・Superior single ensuite（〜2027/8/31 £465）",      low:465, peak:465, placementFee:60 },
        "signal-house-from0901":  { name:"Signal House・Superior single ensuite（2027/9/1〜 £495）",       low:495, peak:495, placementFee:60 },
      },
      airports: {
        "Heathrow (single)":180, "Heathrow (return)":325, "Gatwick (single)":210, "Gatwick (return)":380,
        "Stansted (single)":300, "Stansted (return)":540, "City (single)":190, "City (return)":340,
        "Luton (single)":250, "Luton (return)":450, "St Pancras (single)":175, "St Pancras (return)":315,
        "空港アシスト・チェックイン":60, "祝日送迎加算（1回）":60, "追加乗客（片道）":60, "追加乗客（往復）":110,
        "試験料 IELTS（概算）":290, "試験料 B2 First":265, "試験料 C1 Advanced":270, "試験料 C2 Proficiency":275,
      }
    };
    PRIVATE_LESSON_PRICES.wse["wimbledon-2027"] = 90;
    PRICE_YEARS_OVERRIDE.wse = { "wimbledon":[2026], "wimbledon-2027":[2027] };
  }

  // ================= London School of English 2027（GBP）=================
  // ・登録費: オンライン予約£95（既定）/ メール申込£125 / オンラインコース£35
  // ・Ages 20+（GE）・25+（Business, 最大6名）・休校: 3/26-3/29, 12/21-2028/1/1
  // ・⚠️2027年版ガイドに宿泊料金の掲載なし → 宿泊は2026年版料金を⚠️付きで暫定掲載
  // ・2027年版で掲載なし: TOLES Advanced Exam Prep（単独）・Legal English 4週のみ → 3週/4週の2本立てに変更
  // ・English and Art（2週・9/13開始）は「要問合せ」のため未登録
  if (SCHOOLS.lse) {
    const L27 = "2027年版。";
    const hp26 = SCHOOLS.lse.campuses["holland-park"];
    hp26.name = "Holland Park（2026年版）";
    const acc27 = { "none": { name:"なし", low:0, peak:0 } };
    Object.entries(hp26.accom).forEach(([k,a])=>{ if (k!=="none") acc27[k] = Object.assign({}, a, { name:"⚠️2026年版料金（2027年版未受領）" + a.name }); });
    SCHOOLS.lse.campuses["holland-park-2027"] = {
      name: "Holland Park（2027年版）", country: "UK", regFee: 95, peakSupp: 0,
      courses: {
        "ge-fulltime":     { name:"General English Full Day (24h/week)",                     type:"group", prices:[720,685,649,595], brackets:[1,5,13,24], commission:0.25, note:L27+"値上げ（2026: £695/650/620）・24週以上£595が新設。毎週月曜開始・Lv3-7・最大10名・20歳+。" },
        "ge-pt-am":        { name:"General English Morning (12h/week)",                      type:"group", prices:[495,455,430], brackets:[1,5,13], commission:0.25, note:L27+"2026: £460/420/390。09:30-12:15。" },
        "ge-pt-pm":        { name:"General English Afternoon (12h/week)",                    type:"group", prices:[375,350,330], brackets:[1,5,13], commission:0.25, note:L27+"2026: £355/325/310。13:15-16:00。" },
        "ge-combination":  { name:"General English + Individual Tuition (27h/week)",         type:"group", prices:[2100], brackets:[1], commission:0.25, note:L27+"2026: £1,975。Lv3-7。" },
        "ge-business":     { name:"General English + Business English (27h/week)",           type:"group", prices:[1305], brackets:[1], commission:0.25, note:L27+"2026: £1,240。Lv5-7。" },
        "beginners-4wk":   { name:"Beginners English (Lv2-3・15h/週 午前・4週固定)",          type:"group", prices:[2396], brackets:[1], fixedWeeks:4, commission:0.25, note:L27+"⚠️ガイドの「Weekly Fee」欄£599を週額と解釈し£599×4週=£2,396（2026年版は4週総額£2,300）→ 総額£599の可能性もあるため申込前に学校へ要確認。開始日: 1/4, 2/1, 3/1, 4/5, 5/3, 6/7, 7/5, 8/2, 9/6, 10/4, 11/1。" },
        "fifty-plus":      { name:"50+ English & Cultural Programme (25h/週・1-2週)",         type:"group", prices:[975], brackets:[1], commission:0.25, note:L27+"新設（2026年版の50+プログラムから改定）。1週£975/2週£1,950。1週開始: 4/5, 4/12, 6/14, 6/21, 8/30, 9/6, 11/29, 12/6・2週開始: 4/5, 6/14, 8/30, 11/29。Lv4-5。" },
        "ge-christmas":    { name:"General English & Christmas Excursions (25h/週・1週)",     type:"group", prices:[975], brackets:[1], commission:0.25, note:L27+"新設。開始日: 12/6, 12/13。Lv4-5。" },
        "biz-pt-am":       { name:"Business & Professional English Morning (15h/week)",      type:"group", prices:[920],  brackets:[1], commission:0.25, note:L27+"2026: £885。最大6名・25歳+・Lv5-8。" },
        "biz-pt-pm":       { name:"Business & Professional English Afternoon (15h/week)",    type:"group", prices:[810],  brackets:[1], commission:0.25, note:L27+"2026: £780。" },
        "biz-fulltime":    { name:"Business & Professional English Full Day (30h/week)",     type:"group", prices:[1490], brackets:[1], commission:0.25, note:L27+"2026: £1,430。" },
        "biz-combination": { name:"Business & Professional English + Individual Tuition (15h+15h/週)", type:"group", prices:[2415], brackets:[1], commission:0.25, note:L27+"2026: £2,325。" },
        "voice-combo":     { name:"Business & Professional English + Voice & Accent Training (15h+10h/週)", type:"group", prices:[2184], brackets:[1], commission:0.25, note:L27+"2026: £2,100。" },
        "english-hr":      { name:"English for Human Resources Professionals (30h/週・1週)",  type:"group", prices:[1570], brackets:[1], commission:0.25, note:L27+"2026: £1,510。開始日: 3/1, 5/17, 10/4。" },
        "english-banking": { name:"English for Banking & Finance (30h/週・1週)",              type:"group", prices:[1570], brackets:[1], commission:0.25, note:L27+"2026: £1,510。開始日: 2/22, 5/10, 9/27。" },
        "english-medical": { name:"English for Medical Purposes (30h/週・1週)",               type:"group", prices:[1570], brackets:[1], commission:0.25, note:L27+"新設。開始日: 1/25, 5/24, 10/11。" },
        "teacher-training":{ name:"Teacher Training (24h/週・2週固定)",                       type:"group", prices:[1490], brackets:[1], fixedWeeks:2, commission:0.25, note:L27+"新設。⚠️ガイド上£1,490を2週総額と解釈（Legal/IELTSと同様の書式）→ 週額の可能性もあるため要確認。開始日: 3/22, 7/19, 10/18。" },
        "closed-group":    { name:"On Demand Closed Group（グループ全体額）",                  type:"group", prices:[9750], brackets:[1], commission:0.25, note:L27+"2026: £9,355。グループ全体の額（1人あたりではない）→人数で按分して使用。期間・時間はフレキシブル（単位は要確認）。" },
        "legal-20-30-3wk": { name:"Legal English 20-30 (24h/週・3週固定)",                     type:"group", prices:[2230], brackets:[1], fixedWeeks:3, commission:0.25, note:L27+"新設の3週版・総額£2,230。開始日: 1/11, 3/1, 4/19, 6/28, 7/26, 9/6, 11/15。" },
        "legal-20-30":     { name:"Legal English 20-30 (24h/週・4週固定・TOLES試験込)",       type:"group", prices:[2980], brackets:[1], fixedWeeks:4, addFees:[{label:"TOLES試験料", fee:220}], commission:0.25, note:L27+"総額£2,980＋TOLES試験料£220（自動計上）。2026: £2,860＋£156。開始日は3週版と同じ。" },
        "legal-commercial":{ name:"Legal English 30+ Commercial Lawyers (30h/週・1週)",       type:"group", prices:[1570], brackets:[1], commission:0.25, note:L27+"2026: £1,510。開始日: 2/15, 5/3, 9/20。" },
        "ielts-4wk":       { name:"IELTS Preparation (24h/週・4週固定)",                       type:"group", prices:[2980], brackets:[1], fixedWeeks:4, commission:0.25, note:L27+"総額£2,980（2026: £2,860）。開始日: 1/11, 3/15, 4/19, 6/28, 10/11。" },
        "1to1-faceto":     { name:"1:1 Face to Face (Holland Park Gardens)",                  type:"1to1", pricePerHour:109, commission:0.25, note:L27+"2026: £105/h。週15/20/30時間。" },
        "2to1-faceto":     { name:"2:1 Face to Face (Holland Park Gardens)",                  type:"1to1", pricePerHour:120, commission:0.25, note:L27+"2026: £115/h。" },
        "1to1-online":     { name:"1:1 Online Lessons",                                       type:"1to1", pricePerHour:79,  regFee:35, commission:0.25, note:L27+"2026: £75/h。オンライン受講の登録費は£35。" },
        "2to1-online":     { name:"2:1 Online Lessons",                                       type:"1to1", pricePerHour:99,  regFee:35, commission:0.25, note:L27+"2026: £95/h。" },
        "voice-online":    { name:"Voice & Accent Training (Online)",                         type:"1to1", pricePerHour:105, regFee:35, commission:0.25, note:L27+"2026: £100/h。" },
        "voice-faceto":    { name:"Voice & Accent Training (Face to Face)",                   type:"1to1", pricePerHour:135, commission:0.25, note:L27+"2026: £130/h。" },
        "home-tuition-20": { name:"Home Tuition (20h/週・講師宅ホームステイ)",                  type:"group", prices:[2185], brackets:[1], commission:0.25, note:L27+"2026: £2,100。" },
        "home-tuition-25": { name:"Home Tuition (25h/週・講師宅ホームステイ)",                  type:"group", prices:[2610], brackets:[1], commission:0.25, note:L27+"2026: £2,510。" },
        "young-adults":    { name:"Young Adults Summer: Business Pioneers 2週 / Global Leaders 4週（15-18歳）", type:"grandline-fixed", priceTable:[0,0,4300,0,7700], commission:0.25, note:L27+"2週£4,300（7/12, 7/26開始）・4週£7,700（7/12開始・2コース連続）。2026: £4,200/£7,400。Lv4-7。" },
      },
      accom: acc27,
      airports: { "Heathrow (arrival)":145, "Heathrow (departure)":135, "City (arrival)":150, "City (departure)":145, "Gatwick/Luton (arrival)":210, "Gatwick/Luton (departure)":200, "Stansted (arrival)":225, "Stansted (departure)":220, "St Pancras (arrival)":130, "St Pancras (departure)":120, "ランチ追加（週）":65, "保険（週）":7, "登録費差額（メール申込£125−£95）":30 }
    };
    PRIVATE_LESSON_PRICES.lse["holland-park-2027"] = 109;
    PRICE_YEARS_OVERRIDE.lse = { "holland-park":[2026], "holland-park-2027":[2027] };
  }
})();
