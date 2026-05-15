const priceData = {
  pack: '',
  amountUsd: 0,
  amountSyp: 0,
};

function selectPack(name, diamonds, usd, syp) {
  priceData.pack = `${name} - ${diamonds} جوهرة`;
  priceData.amountUsd = usd;
  priceData.amountSyp = syp;
  const currency = document.getElementById('currency').value;
  document.getElementById('pack').value = priceData.pack;
  document.getElementById('amount').value = currency === 'usd' ? `$${priceData.amountUsd}` : `${priceData.amountSyp.toLocaleString()} ل.س`;
}

function updatePriceLabel() {
  const amountInput = document.getElementById('amount');
  const currency = document.getElementById('currency').value;
  if (!priceData.pack) {
    amountInput.value = '';
    return;
  }
  amountInput.value = currency === 'usd' ? `$${priceData.amountUsd}` : `${priceData.amountSyp.toLocaleString()} ل.س`;
}

function handleSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const playerId = document.getElementById('playerId').value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'شام كاش';
  const currency = document.getElementById('currency').value;
  const pack = document.getElementById('pack').value;
  const amount = document.getElementById('amount').value;

  if (!pack) {
    alert('من فضلك اختر باقة أولاً.');
    return;
  }

  const message = `طلب جديد:%0Aالاسم: ${encodeURIComponent(name)}%0Aالهاتف: ${encodeURIComponent(phone)}%0Aآيدي اللاعب: ${encodeURIComponent(playerId)}%0Aطريقة الدفع: ${encodeURIComponent(paymentMethod)}%0Aالعملة: ${encodeURIComponent(currency)}%0Aالباقة: ${encodeURIComponent(pack)}%0Aالسعر: ${encodeURIComponent(amount)}`;
  const whatsappUrl = `https://wa.me/963981391322?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

window.addEventListener('load', () => {
  updatePriceLabel();
});
