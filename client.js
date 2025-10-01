document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const items = Array.from(document.querySelectorAll("input[name='item']:checked"))
                     .map(el => el.value);

  if (items.length === 0) {
    document.getElementById("message").innerText = "請至少選擇一個品項！";
    return;
  }

  // 計算金額
  let total = 0;
  items.forEach(item => {
    if (item.includes("(25$)")) total += 25;
    else if (item.includes("(15$)")) total += 15;
    else if (item.includes("(20$)")) total += 20;
    else if (item.includes("(10$)")) total += 10;
    else if (item.includes("(35$)")) total += 35;
    else if (item.includes("(18$)")) total += 18;
    else if (item.includes("(30$)")) total += 30;
    else if (item.includes("(40$)")) total += 40;
    else total += 20; // 主菜、副餐、飲料默認20
  });

  const newOrder = {
    id: Date.now(),
    items: items,
    total: total
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  document.getElementById("message").innerText = "✅ 訂單已送出！";
  document.getElementById("orderForm").reset();
});