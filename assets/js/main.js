const cartBadge = document.querySelector('.cart-badge');
let cartCount = cartBadge ? parseInt(cartBadge.textContent, 10) || 0 : 0;

const updateCartCount = (delta) => {
  cartCount = Math.max(0, cartCount + delta);
  if (cartBadge) {
    cartBadge.textContent = cartCount;
  }
};

const toast = document.getElementById('cart-toast');
const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
};

const recalcSummary = () => {
  const rows = document.querySelectorAll('.order-summary tbody tr');
  const totalElement = document.getElementById('total-bill');
  const finalElement = document.getElementById('final-bill');
  if (!rows.length) {
    const emptyValue = 'PKR 0';
    if (totalElement) totalElement.textContent = emptyValue;
    if (finalElement) finalElement.textContent = emptyValue;
    return 0;
  }

  let subtotal = 0;
  rows.forEach((row) => {
    const unitPrice = parseInt(row.dataset.unitPrice, 10) || 0;
    const qty = parseInt(row.querySelector('.quantity-control span')?.textContent || '0', 10);
    subtotal += unitPrice * (Number.isFinite(qty) ? qty : 0);
  });

  const formatted = subtotal.toLocaleString('en-US');
  if (totalElement) totalElement.textContent = `PKR ${formatted}`;
  if (finalElement) finalElement.textContent = `PKR ${formatted}`;
  return subtotal;
};

const quantityButtons = document.querySelectorAll('.quantity-button');
if (quantityButtons.length) {
  quantityButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const display = btn.parentElement.querySelector('span');
      let value = parseInt(display.textContent, 10);
      if (btn.dataset.action === 'inc') {
        value += 1;
      } else {
        value = Math.max(1, value - 1);
      }
      display.textContent = value;
      recalcSummary();
    });
  });
}

const removeItemButtons = document.querySelectorAll('.remove-item');
if (removeItemButtons.length) {
  removeItemButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const row = button.closest('tr');
      if (!row) return;
      row.remove();
      updateCartCount(-1);
      recalcSummary();
      showToast('Item removed from your bag.');
    });
  });
}

const paymentOptions = document.querySelectorAll('.payment-options .option');
if (paymentOptions.length) {
  paymentOptions.forEach((option) => {
    option.addEventListener('click', () => {
      paymentOptions.forEach((opt) => opt.classList.remove('active'));
      option.classList.add('active');
    });
  });
}

const recentNotifications = [
  'Amina from Lahore just purchased 2 Premium Khaddi Kurta sets',
  'Sami from Karachi grabbed the Royal Khaddi bundle',
  'Zara from Islamabad secured 4 Autumn Khaddar Shawls',
];
let notificationIndex = 0;
const notificationText = document.querySelector('.recent-notification p');
if (notificationText) {
  setInterval(() => {
    notificationIndex = (notificationIndex + 1) % recentNotifications.length;
    notificationText.textContent = recentNotifications[notificationIndex];
  }, 4500);
}

const addToBagButtons = document.querySelectorAll('.add-to-bag');
addToBagButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    updateCartCount(1);
    showToast('Item successfully added to your bag!');
  });
});

const confirmOrderBtn = document.getElementById('confirm-order');
const orderConfirmation = document.getElementById('order-confirmation');
if (confirmOrderBtn && orderConfirmation) {
  confirmOrderBtn.addEventListener('click', (event) => {
    event.preventDefault();
    orderConfirmation.textContent = 'Thank you for your order!';
    orderConfirmation.classList.add('show');
    setTimeout(() => orderConfirmation.classList.remove('show'), 4000);
  });
}

recalcSummary();
