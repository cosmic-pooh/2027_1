document.addEventListener('DOMContentLoaded', () => {
  // ボタン（li）とコンテンツ（gallery直下のli）をすべて取得
  const buttons = document.querySelectorAll('.choice-btn li');
  const contents = document.querySelectorAll('.gallery > li');

  // 初期状態：1つ目（コンピュータ系）を選択＆表示状態にする
  if (buttons.length > 0 && contents.length > 0) {
    buttons[0].classList.add('is-active');
    contents[0].classList.add('is-show');
  }

  // 各ボタンにクリックイベントを設定
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      // 1. すべてのボタンから選択クラス（is-active）を外す
      buttons.forEach(btn => btn.classList.remove('is-active'));
      
      // 2. すべてのコンテンツから表示クラス（is-show）を外す
      contents.forEach(content => content.classList.remove('is-show'));

      // 3. クリックされたボタンと、同じ順番（index）のコンテンツにクラスを付与
      button.classList.add('is-active');
      if (contents[index]) {
        contents[index].classList.add('is-show');
      }
    });
  });
});