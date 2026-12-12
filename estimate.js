(() => {
  const box = document.querySelector('.estimate');
  const amount = box.querySelector('#amount');
  const kind = box.querySelector('#kind');
  const result = box.querySelector('output');
  function calculate() {
    const will = kind.value === 'will';
    box.querySelector('#amount-label').textContent =
      (will ? '遺言作成時点' : '相続発生時点') + 'の財産額（万円）';
    const raw = amount.value.normalize('NFKC').trim();
    if (!raw) {
      result.textContent = '財産額を入力すると目安が表示されます。';
      return;
    }
    const value = Number(raw.replaceAll(',', ''));
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) || value < 1 || !Number.isSafeInteger(value * 110)) {
      result.textContent = '万円単位で、1以上の整数を入力してください。';
      return;
    }
    // 1万円の1.1%は110円
    const fee = Math.max(will ? 55000 : 110000, value * 110);
    result.textContent = '基本報酬（税込） ' + fee.toLocaleString('ja-JP') + '円' + (will ? '〜' : '');
  }
  amount.addEventListener('input', calculate);
  kind.addEventListener('change', calculate);
  calculate();
  box.hidden = false;
})();
