 // ============================================================
 // 营养膳食计算器 — 内置食材数据库
 // ============================================================
 
 const INGREDIENT_CATEGORIES = [
   "肉类", "蔬菜", "水果", "主食", "蛋奶",
   "豆制品", "调味料", "油脂", "其他"
 ];
 
 const INGREDIENT_DB = [
   { name: "猪瘦肉", category: "肉类", kcal: 143, protein: 20.3, carb: 1.5, fat: 6.2, fiber: 0 },
   { name: "猪五花肉", category: "肉类", kcal: 395, protein: 13.2, carb: 0, fat: 37.0, fiber: 0 },
   { name: "猪里脊", category: "肉类", kcal: 155, protein: 20.2, carb: 1.2, fat: 7.9, fiber: 0 },
   { name: "猪排骨", category: "肉类", kcal: 264, protein: 18.3, carb: 0, fat: 20.4, fiber: 0 },
   { name: "猪肝", category: "肉类", kcal: 129, protein: 19.3, carb: 5.0, fat: 3.5, fiber: 0 },
   { name: "猪蹄", category: "肉类", kcal: 260, protein: 22.6, carb: 0, fat: 18.8, fiber: 0 },
   { name: "猪大肠", category: "肉类", kcal: 196, protein: 6.9, carb: 0, fat: 18.7, fiber: 0 },
   { name: "猪肚", category: "肉类", kcal: 110, protein: 15.7, carb: 0.7, fat: 5.1, fiber: 0 },
   { name: "牛腱子", category: "肉类", kcal: 108, protein: 21.0, carb: 1.0, fat: 2.0, fiber: 0 },
   { name: "牛腩", category: "肉类", kcal: 206, protein: 19.0, carb: 0, fat: 14.0, fiber: 0 },
   { name: "牛里脊", category: "肉类", kcal: 107, protein: 22.3, carb: 0, fat: 1.8, fiber: 0 },
   { name: "肥牛卷", category: "肉类", kcal: 238, protein: 14.5, carb: 0, fat: 19.5, fiber: 0 },
   { name: "牛尾", category: "肉类", kcal: 155, protein: 18.5, carb: 0, fat: 8.5, fiber: 0 },
   { name: "羊腿肉", category: "肉类", kcal: 203, protein: 19.5, carb: 0, fat: 13.8, fiber: 0 },
   { name: "羊排", category: "肉类", kcal: 280, protein: 17.0, carb: 0, fat: 23.0, fiber: 0 },
   { name: "鸡胸肉", category: "肉类", kcal: 133, protein: 31.0, carb: 0, fat: 1.2, fiber: 0 },
   { name: "鸡腿肉(去皮)", category: "肉类", kcal: 145, protein: 20.0, carb: 0, fat: 7.0, fiber: 0 },
   { name: "鸡翅", category: "肉类", kcal: 222, protein: 17.4, carb: 0, fat: 16.5, fiber: 0 },
   { name: "鸡爪", category: "肉类", kcal: 254, protein: 16.0, carb: 2.0, fat: 20.0, fiber: 0 },
   { name: "鸭肉", category: "肉类", kcal: 240, protein: 15.5, carb: 0.1, fat: 19.7, fiber: 0 },
   { name: "鸭腿", category: "肉类", kcal: 185, protein: 17.0, carb: 0, fat: 13.0, fiber: 0 },
   { name: "鸭血", category: "肉类", kcal: 30, protein: 5.0, carb: 0, fat: 0.5, fiber: 0 },
   { name: "火腿肠", category: "肉类", kcal: 212, protein: 14.0, carb: 6.0, fat: 15.0, fiber: 0 },
   { name: "培根", category: "肉类", kcal: 541, protein: 12.0, carb: 1.0, fat: 55.0, fiber: 0 },
   { name: "猪肉馅", category: "肉类", kcal: 235, protein: 14.0, carb: 0, fat: 19.0, fiber: 0 },
   { name: "牛肉馅", category: "肉类", kcal: 210, protein: 18.0, carb: 0, fat: 15.0, fiber: 0 },
   { name: "羊肉片", category: "肉类", kcal: 240, protein: 16.0, carb: 0, fat: 19.0, fiber: 0 },
   { name: "大白菜", category: "蔬菜", kcal: 13, protein: 1.5, carb: 2.2, fat: 0.1, fiber: 0.9 },
   { name: "小白菜", category: "蔬菜", kcal: 15, protein: 1.5, carb: 2.7, fat: 0.3, fiber: 1.0 },
   { name: "菠菜", category: "蔬菜", kcal: 23, protein: 2.6, carb: 2.8, fat: 0.3, fiber: 1.7 },
   { name: "生菜", category: "蔬菜", kcal: 15, protein: 1.3, carb: 2.0, fat: 0.3, fiber: 0.7 },
   { name: "油麦菜", category: "蔬菜", kcal: 16, protein: 1.6, carb: 1.9, fat: 0.2, fiber: 0.8 },
   { name: "空心菜", category: "蔬菜", kcal: 20, protein: 2.2, carb: 3.0, fat: 0.2, fiber: 1.1 },
   { name: "韭菜", category: "蔬菜", kcal: 29, protein: 2.4, carb: 3.2, fat: 0.4, fiber: 1.4 },
   { name: "西兰花", category: "蔬菜", kcal: 34, protein: 2.8, carb: 6.6, fat: 0.4, fiber: 2.6 },
   { name: "菜花", category: "蔬菜", kcal: 24, protein: 1.8, carb: 4.0, fat: 0.2, fiber: 1.4 },
   { name: "芹菜", category: "蔬菜", kcal: 14, protein: 0.8, carb: 2.5, fat: 0.1, fiber: 1.2 },
   { name: "黄瓜", category: "蔬菜", kcal: 16, protein: 0.8, carb: 2.9, fat: 0.2, fiber: 0.5 },
   { name: "西红柿", category: "蔬菜", kcal: 18, protein: 0.9, carb: 3.9, fat: 0.2, fiber: 1.0 },
   { name: "茄子", category: "蔬菜", kcal: 21, protein: 1.1, carb: 4.3, fat: 0.2, fiber: 1.3 },
   { name: "青椒", category: "蔬菜", kcal: 22, protein: 1.0, carb: 4.6, fat: 0.2, fiber: 1.4 },
   { name: "尖椒", category: "蔬菜", kcal: 26, protein: 1.3, carb: 4.5, fat: 0.4, fiber: 1.5 },
   { name: "白萝卜", category: "蔬菜", kcal: 16, protein: 0.7, carb: 3.4, fat: 0.1, fiber: 0.9 },
   { name: "胡萝卜", category: "蔬菜", kcal: 37, protein: 1.0, carb: 7.7, fat: 0.2, fiber: 1.2 },
   { name: "土豆", category: "蔬菜", kcal: 81, protein: 2.0, carb: 17.5, fat: 0.2, fiber: 0.7 },
   { name: "山药", category: "蔬菜", kcal: 57, protein: 1.9, carb: 12.4, fat: 0.2, fiber: 0.8 },
   { name: "莲藕", category: "蔬菜", kcal: 73, protein: 2.6, carb: 16.4, fat: 0.2, fiber: 1.4 },
   { name: "洋葱", category: "蔬菜", kcal: 39, protein: 1.1, carb: 9.0, fat: 0.1, fiber: 0.9 },
   { name: "大蒜", category: "蔬菜", kcal: 126, protein: 4.5, carb: 27.0, fat: 0.2, fiber: 1.1 },
   { name: "生姜", category: "蔬菜", kcal: 41, protein: 1.3, carb: 7.8, fat: 0.7, fiber: 0.9 },
   { name: "大葱", category: "蔬菜", kcal: 31, protein: 1.7, carb: 6.5, fat: 0.3, fiber: 1.3 },
   { name: "小葱", category: "蔬菜", kcal: 27, protein: 1.6, carb: 4.9, fat: 0.4, fiber: 1.4 },
   { name: "香菜", category: "蔬菜", kcal: 23, protein: 2.1, carb: 3.7, fat: 0.5, fiber: 1.2 },
   { name: "豆芽", category: "蔬菜", kcal: 18, protein: 2.1, carb: 1.4, fat: 0.5, fiber: 0.8 },
   { name: "黄豆芽", category: "蔬菜", kcal: 44, protein: 4.5, carb: 4.5, fat: 1.6, fiber: 1.5 },
   { name: "绿豆芽", category: "蔬菜", kcal: 16, protein: 1.6, carb: 2.4, fat: 0.1, fiber: 0.7 },
   { name: "四季豆", category: "蔬菜", kcal: 28, protein: 2.0, carb: 4.2, fat: 0.4, fiber: 1.5 },
   { name: "豇豆", category: "蔬菜", kcal: 33, protein: 2.5, carb: 4.8, fat: 0.4, fiber: 1.5 },
   { name: "毛豆", category: "蔬菜", kcal: 123, protein: 13.1, carb: 6.5, fat: 5.0, fiber: 3.3 },
   { name: "荷兰豆", category: "蔬菜", kcal: 27, protein: 2.5, carb: 3.6, fat: 0.3, fiber: 1.4 },
   { name: "秋葵", category: "蔬菜", kcal: 31, protein: 2.0, carb: 5.0, fat: 0.2, fiber: 1.8 },
   { name: "苦瓜", category: "蔬菜", kcal: 19, protein: 1.0, carb: 3.5, fat: 0.1, fiber: 1.4 },
   { name: "冬瓜", category: "蔬菜", kcal: 10, protein: 0.4, carb: 2.2, fat: 0.1, fiber: 0.6 },
   { name: "南瓜", category: "蔬菜", kcal: 22, protein: 0.7, carb: 5.3, fat: 0.1, fiber: 0.8 },
   { name: "丝瓜", category: "蔬菜", kcal: 18, protein: 1.0, carb: 3.6, fat: 0.2, fiber: 0.6 },
   { name: "莴笋", category: "蔬菜", kcal: 14, protein: 0.8, carb: 2.5, fat: 0.1, fiber: 0.6 },
   { name: "芦笋", category: "蔬菜", kcal: 19, protein: 2.2, carb: 2.6, fat: 0.1, fiber: 1.1 },
   { name: "玉米(鲜)", category: "蔬菜", kcal: 112, protein: 4.0, carb: 22.8, fat: 1.2, fiber: 2.9 },
   { name: "香菇(鲜)", category: "蔬菜", kcal: 26, protein: 2.2, carb: 5.2, fat: 0.3, fiber: 1.8 },
   { name: "金针菇", category: "蔬菜", kcal: 26, protein: 2.4, carb: 3.3, fat: 0.4, fiber: 2.7 },
   { name: "杏鲍菇", category: "蔬菜", kcal: 31, protein: 3.1, carb: 4.6, fat: 0.1, fiber: 2.1 },
   { name: "平菇", category: "蔬菜", kcal: 20, protein: 1.9, carb: 2.3, fat: 0.3, fiber: 1.8 },
   { name: "木耳(干)", category: "蔬菜", kcal: 205, protein: 12.1, carb: 35.7, fat: 1.5, fiber: 29.9 },
   { name: "银耳(干)", category: "蔬菜", kcal: 200, protein: 10.0, carb: 36.9, fat: 1.4, fiber: 30.4 },
   { name: "海带(鲜)", category: "蔬菜", kcal: 12, protein: 1.2, carb: 1.6, fat: 0.1, fiber: 0.5 },
   { name: "竹笋", category: "蔬菜", kcal: 19, protein: 2.6, carb: 1.8, fat: 0.2, fiber: 1.8 },
   { name: "蕨菜", category: "蔬菜", kcal: 23, protein: 1.6, carb: 3.6, fat: 0.4, fiber: 1.8 },
   { name: "苹果", category: "水果", kcal: 52, protein: 0.3, carb: 13.8, fat: 0.2, fiber: 1.2 },
   { name: "香蕉", category: "水果", kcal: 89, protein: 1.1, carb: 22.8, fat: 0.3, fiber: 2.6 },
   { name: "橙子", category: "水果", kcal: 47, protein: 0.9, carb: 11.8, fat: 0.1, fiber: 2.4 },
   { name: "橘子", category: "水果", kcal: 44, protein: 0.8, carb: 10.4, fat: 0.1, fiber: 1.8 },
   { name: "葡萄", category: "水果", kcal: 69, protein: 0.7, carb: 18.1, fat: 0.2, fiber: 0.9 },
   { name: "草莓", category: "水果", kcal: 32, protein: 0.7, carb: 7.7, fat: 0.3, fiber: 2.0 },
   { name: "蓝莓", category: "水果", kcal: 57, protein: 0.7, carb: 14.5, fat: 0.3, fiber: 2.4 },
   { name: "柚子", category: "水果", kcal: 38, protein: 0.8, carb: 8.5, fat: 0.1, fiber: 1.6 },
   { name: "芒果", category: "水果", kcal: 60, protein: 0.8, carb: 15.0, fat: 0.4, fiber: 1.6 },
   { name: "西瓜", category: "水果", kcal: 30, protein: 0.6, carb: 7.6, fat: 0.2, fiber: 0.4 },
   { name: "哈密瓜", category: "水果", kcal: 34, protein: 1.0, carb: 7.9, fat: 0.1, fiber: 0.8 },
   { name: "猕猴桃", category: "水果", kcal: 61, protein: 1.1, carb: 14.7, fat: 0.5, fiber: 3.0 },
   { name: "火龙果", category: "水果", kcal: 55, protein: 1.1, carb: 13.0, fat: 0.4, fiber: 1.5 },
   { name: "梨", category: "水果", kcal: 51, protein: 0.4, carb: 13.1, fat: 0.1, fiber: 2.1 },
   { name: "桃子", category: "水果", kcal: 39, protein: 0.9, carb: 9.5, fat: 0.3, fiber: 1.5 },
   { name: "荔枝", category: "水果", kcal: 66, protein: 0.8, carb: 16.6, fat: 0.4, fiber: 0.5 },
   { name: "龙眼", category: "水果", kcal: 60, protein: 1.2, carb: 15.6, fat: 0.1, fiber: 0.4 },
   { name: "椰子", category: "水果", kcal: 354, protein: 3.3, carb: 15.2, fat: 33.5, fiber: 9.0 },
   { name: "大米(生)", category: "主食", kcal: 346, protein: 7.4, carb: 77.2, fat: 0.8, fiber: 0.7 },
   { name: "米饭", category: "主食", kcal: 116, protein: 2.6, carb: 25.9, fat: 0.3, fiber: 0.3 },
   { name: "小米", category: "主食", kcal: 358, protein: 9.0, carb: 75.1, fat: 3.1, fiber: 1.6 },
   { name: "馒头", category: "主食", kcal: 221, protein: 7.0, carb: 44.2, fat: 1.0, fiber: 1.0 },
   { name: "面条(生)", category: "主食", kcal: 284, protein: 8.3, carb: 59.5, fat: 0.7, fiber: 0.7 },
   { name: "面条(熟)", category: "主食", kcal: 110, protein: 3.4, carb: 23.0, fat: 0.3, fiber: 0.3 },
   { name: "挂面", category: "主食", kcal: 348, protein: 10.3, carb: 74.1, fat: 0.7, fiber: 0.5 },
   { name: "全麦面包", category: "主食", kcal: 246, protein: 8.5, carb: 43.0, fat: 3.4, fiber: 5.0 },
   { name: "白面包", category: "主食", kcal: 265, protein: 8.0, carb: 49.0, fat: 3.2, fiber: 2.0 },
   { name: "油条", category: "主食", kcal: 386, protein: 6.9, carb: 51.0, fat: 17.6, fiber: 0.5 },
   { name: "燕麦片", category: "主食", kcal: 367, protein: 13.5, carb: 66.3, fat: 6.7, fiber: 10.6 },
   { name: "红薯", category: "主食", kcal: 86, protein: 1.6, carb: 20.1, fat: 0.1, fiber: 3.0 },
   { name: "紫薯", category: "主食", kcal: 104, protein: 1.6, carb: 22.11, fat: 0.2, fiber: 3.0 },
   { name: "玉米面", category: "主食", kcal: 353, protein: 8.1, carb: 73.1, fat: 3.3, fiber: 5.5 },
   { name: "荞麦面", category: "主食", kcal: 329, protein: 9.8, carb: 71.0, fat: 1.7, fiber: 5.5 },
   { name: "糯米", category: "主食", kcal: 350, protein: 7.3, carb: 77.5, fat: 1.0, fiber: 0.8 },
   { name: "意面(干)", category: "主食", kcal: 350, protein: 13.0, carb: 75.0, fat: 1.5, fiber: 3.5 },
   { name: "饼干(苏打)", category: "主食", kcal: 408, protein: 8.0, carb: 73.0, fat: 8.0, fiber: 1.0 },
   { name: "粽子", category: "主食", kcal: 195, protein: 4.5, carb: 37.0, fat: 2.5, fiber: 1.0 },
   { name: "饺子皮", category: "主食", kcal: 265, protein: 7.5, carb: 55.0, fat: 1.0, fiber: 1.0 },
   { name: "鸡蛋", category: "蛋奶", kcal: 144, protein: 13.3, carb: 2.8, fat: 8.8, fiber: 0 },
   { name: "鸡蛋白", category: "蛋奶", kcal: 52, protein: 11.6, carb: 0.7, fat: 0.1, fiber: 0 },
   { name: "鸡蛋黄", category: "蛋奶", kcal: 328, protein: 15.2, carb: 3.6, fat: 27.0, fiber: 0 },
   { name: "鸭蛋", category: "蛋奶", kcal: 180, protein: 12.6, carb: 3.1, fat: 13.0, fiber: 0 },
   { name: "鹌鹑蛋", category: "蛋奶", kcal: 160, protein: 12.8, carb: 0.4, fat: 11.1, fiber: 0 },
   { name: "皮蛋", category: "蛋奶", kcal: 171, protein: 14.2, carb: 4.5, fat: 10.7, fiber: 0 },
   { name: "咸鸭蛋", category: "蛋奶", kcal: 190, protein: 12.7, carb: 3.0, fat: 14.7, fiber: 0 },
   { name: "纯牛奶", category: "蛋奶", kcal: 54, protein: 3.0, carb: 4.9, fat: 2.5, fiber: 0 },
   { name: "脱脂牛奶", category: "蛋奶", kcal: 35, protein: 3.4, carb: 4.9, fat: 0.1, fiber: 0 },
   { name: "酸奶(原味)", category: "蛋奶", kcal: 63, protein: 3.0, carb: 8.0, fat: 2.5, fiber: 0 },
   { name: "酸奶(希腊)", category: "蛋奶", kcal: 97, protein: 9.0, carb: 4.0, fat: 5.0, fiber: 0 },
   { name: "奶酪", category: "蛋奶", kcal: 328, protein: 25.0, carb: 1.3, fat: 25.0, fiber: 0 },
   { name: "淡奶油", category: "蛋奶", kcal: 350, protein: 2.8, carb: 2.8, fat: 35.0, fiber: 0 },
   { name: "黄油", category: "蛋奶", kcal: 717, protein: 0.9, carb: 0.1, fat: 81.1, fiber: 0 },
   { name: "豆腐(嫩)", category: "豆制品", kcal: 62, protein: 6.2, carb: 2.0, fat: 3.6, fiber: 0.5 },
   { name: "豆腐(老)", category: "豆制品", kcal: 98, protein: 9.2, carb: 2.8, fat: 5.5, fiber: 0.8 },
   { name: "豆腐干", category: "豆制品", kcal: 140, protein: 16.2, carb: 4.0, fat: 7.0, fiber: 1.2 },
   { name: "千张", category: "豆制品", kcal: 260, protein: 24.0, carb: 5.0, fat: 16.0, fiber: 1.5 },
   { name: "腐竹(干)", category: "豆制品", kcal: 459, protein: 44.6, carb: 22.3, fat: 21.7, fiber: 1.0 },
   { name: "豆浆", category: "豆制品", kcal: 31, protein: 3.0, carb: 1.2, fat: 1.6, fiber: 0.2 },
   { name: "豆奶", category: "豆制品", kcal: 41, protein: 3.3, carb: 2.6, fat: 1.5, fiber: 0.3 },
   { name: "豆腐皮", category: "豆制品", kcal: 409, protein: 44.0, carb: 9.0, fat: 22.0, fiber: 1.0 },
   { name: "毛豆腐", category: "豆制品", kcal: 105, protein: 10.0, carb: 3.0, fat: 6.0, fiber: 1.0 },
   { name: "素鸡", category: "豆制品", kcal: 192, protein: 16.0, carb: 4.0, fat: 12.0, fiber: 1.0 },
   { name: "黄豆", category: "豆制品", kcal: 390, protein: 35.0, carb: 34.0, fat: 16.0, fiber: 15.5 },
   { name: "绿豆", category: "豆制品", kcal: 316, protein: 21.6, carb: 62.0, fat: 0.8, fiber: 6.4 },
   { name: "红豆", category: "豆制品", kcal: 324, protein: 20.2, carb: 60.7, fat: 0.6, fiber: 7.5 },
   { name: "豌豆", category: "豆制品", kcal: 105, protein: 7.4, carb: 18.2, fat: 0.4, fiber: 4.0 },
   { name: "蜂蜜", category: "调味料", kcal: 304, protein: 0.3, carb: 82.4, fat: 0, fiber: 0.2 },
   { name: "番茄酱", category: "调味料", kcal: 77, protein: 1.7, carb: 16.9, fat: 0.1, fiber: 0.5 },
   { name: "芝麻酱", category: "调味料", kcal: 585, protein: 19.2, carb: 9.5, fat: 52.7, fiber: 5.9 },
   { name: "花生酱", category: "调味料", kcal: 588, protein: 25.0, carb: 20.0, fat: 50.0, fiber: 5.0 },
   { name: "辣椒酱", category: "调味料", kcal: 75, protein: 2.0, carb: 8.0, fat: 4.0, fiber: 1.0 },
   { name: "蚝油", category: "调味料", kcal: 85, protein: 2.5, carb: 15.0, fat: 0.5, fiber: 0 },
   { name: "豆瓣酱", category: "调味料", kcal: 150, protein: 8.0, carb: 10.0, fat: 8.0, fiber: 2.0 },
   { name: "黄豆酱", category: "调味料", kcal: 140, protein: 12.0, carb: 12.0, fat: 5.0, fiber: 2.0 },
   { name: "花生油", category: "油脂", kcal: 899, protein: 0, carb: 0, fat: 99.9, fiber: 0 },
   { name: "橄榄油", category: "油脂", kcal: 884, protein: 0, carb: 0, fat: 100, fiber: 0 },
   { name: "芝麻油", category: "油脂", kcal: 884, protein: 0.1, carb: 0, fat: 99.7, fiber: 0 },
   { name: "猪油", category: "油脂", kcal: 897, protein: 0, carb: 0, fat: 99.6, fiber: 0 },
   { name: "核桃", category: "其他", kcal: 627, protein: 14.9, carb: 13.7, fat: 58.8, fiber: 6.7 },
   { name: "杏仁", category: "其他", kcal: 579, protein: 21.2, carb: 21.7, fat: 49.9, fiber: 12.5 },
   { name: "腰果", category: "其他", kcal: 553, protein: 18.2, carb: 30.2, fat: 43.8, fiber: 3.3 },
   { name: "花生(炒)", category: "其他", kcal: 563, protein: 24.8, carb: 21.7, fat: 44.3, fiber: 8.5 },
   { name: "瓜子(葵花籽)", category: "其他", kcal: 582, protein: 22.8, carb: 10.5, fat: 49.8, fiber: 5.2 },
   { name: "南瓜子", category: "其他", kcal: 574, protein: 29.0, carb: 7.2, fat: 48.7, fiber: 4.3 },
   { name: "松子", category: "其他", kcal: 673, protein: 13.7, carb: 13.1, fat: 68.4, fiber: 3.7 },
   { name: "开心果", category: "其他", kcal: 560, protein: 20.2, carb: 27.2, fat: 45.3, fiber: 10.6 },
   { name: "枸杞(干)", category: "其他", kcal: 349, protein: 14.3, carb: 77.1, fat: 1.5, fiber: 16.9 },
   { name: "红枣(干)", category: "其他", kcal: 276, protein: 3.4, carb: 64.5, fat: 0.4, fiber: 6.2 },
   { name: "葡萄干", category: "其他", kcal: 341, protein: 2.5, carb: 83.4, fat: 0.5, fiber: 1.9 },
   { name: "白芝麻", category: "其他", kcal: 531, protein: 18.4, carb: 11.6, fat: 46.1, fiber: 5.4 },
   { name: "黑芝麻", category: "其他", kcal: 531, protein: 18.4, carb: 11.6, fat: 46.1, fiber: 5.4 },
   { name: "虾皮", category: "其他", kcal: 81, protein: 17.0, carb: 1.9, fat: 1.5, fiber: 0 },
   { name: "干贝", category: "其他", kcal: 264, protein: 46.0, carb: 9.0, fat: 3.0, fiber: 0 },
   { name: "鱿鱼(干)", category: "其他", kcal: 313, protein: 55.0, carb: 10.0, fat: 4.5, fiber: 0 },
   { name: "海参(干)", category: "其他", kcal: 240, protein: 50.2, carb: 4.5, fat: 2.5, fiber: 0 },
 ];
 
 const SEASONING_DB = {
   "食用油": { kcal: 900, protein: 0, carb: 0, fat: 100, sodium: 0 },
   "盐": { kcal: 0, protein: 0, carb: 0, fat: 0, sodium: 39300 },
   "生抽": { kcal: 73, protein: 8, carb: 10, fat: 0, sodium: 5800 },
   "老抽": { kcal: 75, protein: 8, carb: 12, fat: 0, sodium: 6200 },
   "蚝油": { kcal: 85, protein: 2.5, carb: 15, fat: 0.5, sodium: 4700 },
   "白砂糖": { kcal: 387, protein: 0, carb: 100, fat: 0, sodium: 0 },
   "冰糖": { kcal: 387, protein: 0, carb: 99.9, fat: 0, sodium: 0 },
   "料酒": { kcal: 59, protein: 0.4, carb: 1.5, fat: 0, sodium: 0 },
   "醋": { kcal: 30, protein: 0.4, carb: 4.7, fat: 0, sodium: 70 },
   "陈醋": { kcal: 35, protein: 0.5, carb: 5.5, fat: 0, sodium: 80 },
   "豆瓣酱": { kcal: 150, protein: 8, carb: 10, fat: 8, sodium: 7500 },
   "黄豆酱": { kcal: 140, protein: 12, carb: 12, fat: 5, sodium: 6500 },
   "甜面酱": { kcal: 130, protein: 5, carb: 25, fat: 1, sodium: 3000 },
   "番茄酱": { kcal: 77, protein: 1.7, carb: 16.9, fat: 0.1, sodium: 1100 },
   "辣椒酱": { kcal: 75, protein: 2, carb: 8, fat: 4, sodium: 5000 },
   "芝麻酱": { kcal: 585, protein: 19.2, carb: 9.5, fat: 52.7, sodium: 40 },
   "花生酱": { kcal: 588, protein: 25, carb: 20, fat: 50, sodium: 450 },
   "豆豉": { kcal: 255, protein: 20, carb: 15, fat: 12, sodium: 5000 },
   "腐乳": { kcal: 143, protein: 12, carb: 6, fat: 8, sodium: 7500 },
   "卤料包": { kcal: 50, protein: 2, carb: 8, fat: 1, sodium: 200 },
   "味精": { kcal: 268, protein: 0, carb: 0, fat: 0, sodium: 20500 },
   "鸡精": { kcal: 195, protein: 10, carb: 20, fat: 0.5, sodium: 17000 },
   "蜂蜜": { kcal: 304, protein: 0.3, carb: 82.4, fat: 0, sodium: 4 },
   "咖喱粉": { kcal: 320, protein: 10, carb: 55, fat: 4, sodium: 50 },
   "花椒": { kcal: 315, protein: 8, carb: 55, fat: 8, sodium: 0 },
   "干辣椒": { kcal: 295, protein: 12, carb: 55, fat: 6, sodium: 0 },
   "八角": { kcal: 320, protein: 6, carb: 68, fat: 5, sodium: 0 },
   "桂皮": { kcal: 230, protein: 4, carb: 50, fat: 2, sodium: 0 },
 };
 
 const COOKING_METHODS = {
   stir_fry:  { label: "炒", oil: 15, salt: 2, soySauce: 5, sugar: 2, other: "料酒5g",  absorb: { oil: 0.9, salt: 0.95, soySauce: 0.95, sugar: 0.95 } },
   stew:      { label: "炖", oil: 10, salt: 3, soySauce: 8, sugar: 3, other: "",          absorb: { oil: 1.0, salt: 0.8, soySauce: 0.8, sugar: 0.8 } },
   boil:      { label: "煮", oil: 5, salt: 2, soySauce: 3, sugar: 1, other: "",           absorb: { oil: 0.6, salt: 0.4, soySauce: 0.4, sugar: 0.5 } },
   soup:      { label: "汤", oil: 0, salt: 0, soySauce: 0, sugar: 0, other: "",           absorb: { oil: 0, salt: 0, soySauce: 0, sugar: 0 } },
   steam:     { label: "蒸", oil: 3, salt: 1.5, soySauce: 3, sugar: 1, other: "",         absorb: { oil: 1.0, salt: 1.0, soySauce: 1.0, sugar: 1.0 } },
   steam_no_seasoning: { label: "蒸(无调料)", oil: 0, salt: 0, soySauce: 0, sugar: 0, other: "", absorb: { oil: 0, salt: 0, soySauce: 0, sugar: 0 } },
   cold_mix:  { label: "凉拌", oil: 5, salt: 1.5, soySauce: 5, sugar: 3, other: "醋5g",   absorb: { oil: 1.0, salt: 1.0, soySauce: 1.0, sugar: 1.0 } },
   pan_fry:   { label: "煎", oil: 10, salt: 1.5, soySauce: 0, sugar: 0, other: "",        absorb: { oil: 0.7, salt: 0.9, soySauce: 0, sugar: 0 } },
   roast:     { label: "烤", oil: 5, salt: 2, soySauce: 5, sugar: 2, other: "腌料",       absorb: { oil: 0.8, salt: 0.85, soySauce: 0.85, sugar: 0.85 } },
   deep_fry:  { label: "炸", oil: 200, salt: 1, soySauce: 0, sugar: 0, other: "宽油",     absorb: { oil: 0.15, salt: 0.9, soySauce: 0, sugar: 0 } },
   none:      { label: "无", oil: 0, salt: 0, soySauce: 0, sugar: 0, other: "",            absorb: { oil: 0, salt: 0, soySauce: 0, sugar: 0 } },
 };
 
 const ACTIVITY_FACTORS = {
   sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9,
 };
 
 const GOAL_CALORIES_ADJUST = {
   lose_fat: -400, maintain: 0, gain_muscle: 400,
 };
 
 const PROTEIN_STANDARDS = [
   { label: "保持 + 久坐/轻体力", goal: "maintain", activityMax: "light", ageMin: 0, ageMax: 64, min: 1.0, max: 1.2 },
   { label: "保持 + 中体力/活跃", goal: "maintain", activityMin: "moderate", ageMin: 0, ageMax: 64, min: 1.2, max: 1.4 },
   { label: "减脂", goal: "lose_fat", ageMin: 0, ageMax: 64, min: 1.4, max: 1.6 },
   { label: "增肌", goal: "gain_muscle", ageMin: 0, ageMax: 64, min: 1.6, max: 2.0 },
   { label: "老年人(保持)", goal: "maintain", ageMin: 65, min: 1.2, max: 1.3 },
   { label: "老年人(减脂/增肌)", goal: null, ageMin: 65, min: 1.3, max: 1.5 },
 ];
 
 function findProteinRange(goal, activityLevel, age) {
   for (const s of PROTEIN_STANDARDS) {
     if (s.goal !== null && s.goal !== goal) continue;
     if (s.activityMin && ACTIVITY_FACTORS[activityLevel] < ACTIVITY_FACTORS[s.activityMin]) continue;
     if (s.activityMax && ACTIVITY_FACTORS[activityLevel] > ACTIVITY_FACTORS[s.activityMax]) continue;
     if (age < s.ageMin || age > s.ageMax) continue;
     return { min: s.min, max: s.max, label: s.label };
   }
   return { min: 1.0, max: 1.2, label: "默认" };
 }
 
 function calcBMR(gender, weight, height, age) {
   if (gender === "male") return 10 * weight + 6.25 * height - 5 * age + 5;
   return 10 * weight + 6.25 * height - 5 * age - 161;
 }
 
 function calcTDEE(bmr, activityLevel) {
   return bmr * (ACTIVITY_FACTORS[activityLevel] || 1.2);
 }
 
 function calcDailyTargets(user) {
   const bmr = calcBMR(user.gender, user.weight, user.height, user.age);
   const tdee = calcTDEE(bmr, user.activityLevel);
   let targetKcal;
   if (user.goal === "lose_fat") {
     const deficit = user.calorieDeficit || 400;
     targetKcal = tdee - deficit;
   } else if (user.goal === "gain_muscle") {
     targetKcal = tdee + 400;
   } else {
     targetKcal = tdee;
   }
   const protein = findProteinRange(user.goal, user.activityLevel, user.age);
   const proteinValue = Math.round((protein.min + protein.max) / 2 * user.weight);
   const fat = Math.round(targetKcal * 0.25 / 9);
   const carb = Math.round((targetKcal - proteinValue * 4 - fat * 9) / 4);
   return { bmr: Math.round(bmr), tdee: Math.round(tdee), kcal: Math.round(targetKcal), protein: { value: proteinValue, ...protein }, fat, carb };
 }
 
 function calcSeasoningCoefficients(seasonings) {
   if (!seasonings || seasonings.length === 0) return { oilCoeff: 1.0, sodiumCoeff: 1.0, totalFat: 0, totalSodium: 0 };
   let totalFat = 0, totalSodium = 0;
   for (const s of seasonings) {
     const data = SEASONING_DB[s.name];
     if (data) {
       totalFat += data.fat * s.grams / 100;
       totalSodium += data.sodium * s.grams / 100;
     }
   }
   return {
     oilCoeff: totalFat > 0 ? Math.round(totalFat / 45 * 100) / 100 : 1.0,
     sodiumCoeff: totalSodium > 0 ? Math.round(totalSodium / 1965 * 100) / 100 : 1.0,
     totalFat: Math.round(totalFat),
     totalSodium: Math.round(totalSodium),
   };
 }
 
 function calcSeasoningForRecipe(cookingMethod, coeffs, actualSeasonings) {
   const method = COOKING_METHODS[cookingMethod] || COOKING_METHODS.stir_fry;
   const absorb = method.absorb;
 
   const getAmt = (key) => {
     if (actualSeasonings && actualSeasonings[key] !== undefined && actualSeasonings[key] !== null) return actualSeasonings[key];
     return method[key];
   };
 
   const oilG = getAmt("oil") * (coeffs.oilCoeff || 1.0) * absorb.oil;
   const saltG = getAmt("salt") * (coeffs.sodiumCoeff || 1.0) * absorb.salt;
   const soyG = getAmt("soySauce") * (coeffs.sodiumCoeff || 1.0) * absorb.soySauce;
   const sugarG = getAmt("sugar") * 1.0 * absorb.sugar;
 
   const scale = (name, g) => {
     const d = SEASONING_DB[name];
     if (!d || g <= 0) return { kcal: 0, protein: 0, carb: 0, fat: 0, sodium: 0 };
     return { kcal: d.kcal * g / 100, protein: d.protein * g / 100, carb: d.carb * g / 100, fat: d.fat * g / 100, sodium: d.sodium * g / 100 };
   };
 
   const r = { kcal: 0, protein: 0, carb: 0, fat: 0, sodium: 0 };
   for (const s of [scale("食用油", oilG), scale("盐", saltG), scale("生抽", soyG), scale("白砂糖", sugarG)]) {
     r.kcal += s.kcal; r.protein += s.protein; r.carb += s.carb; r.fat += s.fat; r.sodium += s.sodium;
   }
   r.kcal = Math.round(r.kcal); r.protein = Math.round(r.protein * 10) / 10;
   r.carb = Math.round(r.carb * 10) / 10; r.fat = Math.round(r.fat * 10) / 10; r.sodium = Math.round(r.sodium);
   return r;
 }
