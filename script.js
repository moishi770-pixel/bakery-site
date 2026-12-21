document.querySelector('button').onclick = function() {
    var name = document.querySelector('input').value;
    if (name === '') {
      alert('נא למלא שם');
      return;
    }
    var price = document.getElementById('product').value;
    var qty = document.getElementById('qty').value;
    var total = price * qty;
    var text = 'שלום, אני ' + name + ', רוצה להזמין כמות ' + qty + ', סכום כולל ' + total + ' שח';
    window.open('https://wa.me/972501234567?text=' + encodeURIComponent(text));
  };