// app.js

document.addEventListener('DOMContentLoaded', () => {

  const addPersonBtn = document.querySelector('.add');
  const personNameInput = document.querySelector('.person-name');
  const ordersContainer = document.querySelector('.orders');
  const totalList = document.getElementById('total-list');

  // ====================== إضافة عنصر طعام جديد ======================
  function addFoodItem(foodItemsUl) {
      const li = document.createElement('li');
      li.className = 'food-item';
      
      li.innerHTML = 
          `<input type="text" class="food-name" placeholder="أدخل الطعام">
          <input type="text" class="quantity" placeholder="الكمية" value="1">
          <button class="delete">مسح</button>`
      ;

      const foodInput = li.querySelector('.food-name');
      const qtyInput = li.querySelector('.quantity');

      // تحديث الإجمالي عند تغيير الاسم أو الكمية
      foodInput.addEventListener('input', updateSummary);
      qtyInput.addEventListener('input', updateSummary);

      // زر المسح
      li.querySelector('.delete').addEventListener('click', () => {
          if (foodItemsUl.children.length > 1) {
              li.remove();
              updateSummary();
          } else {
              alert('لا يمكن حذف آخر عنصر!');
          }
      });

      foodItemsUl.appendChild(li);
      updateSummary();   // تحديث فوري
  }

  // ====================== إنشاء شخص جديد ======================
  function createNewOrder(name = 'الشخص الجديد') {
      const orderDiv = document.createElement('div');
      orderDiv.className = 'order';

      orderDiv.innerHTML = 
          `<label class="name">${name}</label>
          <ul class="food-items"></ul>
          <button class="add-item">إضافة طلب</button>`
      ;

      const foodItemsUl = orderDiv.querySelector('.food-items');
      const addItemBtn = orderDiv.querySelector('.add-item');

      addFoodItem(foodItemsUl); // أول عنصر

      addItemBtn.addEventListener('click', () => addFoodItem(foodItemsUl));

      ordersContainer.appendChild(orderDiv);
  }

  // ====================== إضافة شخص ======================
  function addNewPerson() {
      const name = personNameInput.value.trim();
      if (name === '') {
          alert('يرجى كتابة اسم الشخص');
          return;
      }
      createNewOrder(name);
      personNameInput.value = '';
  }

  addPersonBtn.addEventListener('click', addNewPerson);
  personNameInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') addNewPerson();
  });

  // ====================== حساب وتحديث الإجمالي ======================
  function updateSummary() {
      const allFoodInputs = document.querySelectorAll('.food-name');
      const allQtyInputs = document.querySelectorAll('.quantity');

      const totals = {};

      allFoodInputs.forEach((foodInput, index) => {
          const foodName = foodInput.value.trim();
          const qtyInput = allQtyInputs[index];
          let quantity = parseFloat(qtyInput.value) || 0;

          if (foodName !== '' && quantity > 0) {
              if (totals[foodName]) {
                  totals[foodName] += quantity;
              } else {
                  totals[foodName] = quantity;
              }
          }
      });

      // عرض النتيجة
      totalList.innerHTML = '';

      if (Object.keys(totals).length === 0) {
          totalList.innerHTML = '<li>لا يوجد طلبات بعد...</li>';
          return;
      }

      for (const [food, qty] of Object.entries(totals)) {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${food}</strong> : ${qty}`;
          totalList.appendChild(li);
      }
  }
// ====================== تهيئة الموجود مسبقاً ======================
function initializeExistingOrders() {
  document.querySelectorAll('.order').forEach(order => {
      const foodItemsUl = order.querySelector('.food-items');
      const addItemBtn = order.querySelector('.add-item');

      if (!foodItemsUl || !addItemBtn) return;

      addItemBtn.addEventListener('click', () => addFoodItem(foodItemsUl));

      // ربط الأحداث بالعناصر الموجودة
      order.querySelectorAll('.food-item').forEach(item => {
          const foodInput = item.querySelector('.food-name');
          const qtyInput = item.querySelector('.quantity');
          const deleteBtn = item.querySelector('.delete');

          if (foodInput) foodInput.addEventListener('input', updateSummary);
          if (qtyInput) qtyInput.addEventListener('input', updateSummary);

          if (deleteBtn) {
              deleteBtn.addEventListener('click', () => {
                  if (foodItemsUl.children.length > 1) {
                      item.remove();
                      updateSummary();
                  } else {
                      alert('لا يمكن حذف آخر عنصر!');
                  }
              });
          }
      });
  });

  // تحديث أولي
  updateSummary();
}

initializeExistingOrders();
});