var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  // 1. おみくじの結果のリスト（配列）を作る
  const fortunes = ['大吉 🌟（最高！）', '吉 😊', '中吉 👍', '小吉 😮', '凶 😭（リトライだ！）'];
  
  // 2. ランダムに1つ選ぶ（動的処理の核心！）
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const result = fortunes[randomIndex];

  // 3. 画面（index.pug）に「result」という名前でデータを渡して表示させる
  res.render('index', { 
    title: 'クラウド空間でおみくじ！！', 
    omikujiResult: result 
  });
});

module.exports = router;
