let selcategory = document.getElementById("selcategory");
let category = document.getElementById("categort");
let product = document.getElementById("product");
let quantity = document.getElementById("quantity");

let price = document.getElementById("price");
let rival = document.getElementById("rival");
let total = document.getElementById("total");
let proTable = document.getElementById("proTable");
let catTable = document.getElementById("catTable");
let Currency = document.getElementById("Currency");
// ----------------------------------
let arrycat;
let arrtable;
let dataTableInstance;

// رموز العملات
let currencySymbols = {
  "ريال سعودي": "﷼",
  "دولار امريكي": "$",
  "درهم اماراتي": "د.إ",
  "الدينار الكويتي": "د.ك",
  "ريال قطري": "﷼",
  "ريال عماني": "﷼",
  "دينار بحريني": ".د.ب",
  "ريال يمني": "﷼",
  "دولار كندي": "C$",
  "دولار استرالي": "A$",
  "فرنك سويسري": "CHF",
  "ين ياباني": "¥",
  "يوان صيني": "¥",
  "الدينار الليبي": "ل.د",
  "الدينار الجزائري": "د.ج",
  "الدينار المصري": "ج.م",
  "الدينار السوداني": "ج.س",
  "الدينار المغربي": "د.م",
  "الدينار التونسي": "د.ت",
  "الدينار العراقي": "ع.د",
  "الدينار الاردني": "د.ا",
  "الدينار السوري": "ل.س",
  "الدولار النيوزيلندي": "NZ$",
};

if (localStorage.Category != null) {
  arrycat = JSON.parse(localStorage.Category);
} else {
  arrycat = [];
}

if (localStorage.Product != null) {
  arrtable = JSON.parse(localStorage.Product);
} else {
  arrtable = [];
}
//Svae Category
function SvaeCategory() {
  let opjcat = {
    category: category.value,
  };
  arrycat.push(opjcat);
  console.log(arrycat);
  localStorage.setItem("Category", JSON.stringify(arrycat));
  Rest();
  ShowData();
  Showtable();
  countCategories();
}
//Rest Category
function Rest() {
  category.value = "";
}

// Show Data
function ShowData() {
  selcategory.innerHTML = '<option value="">اختر الفئة...</option>';
  let item = "";
  for (let i = 0; i < arrycat.length; ++i) {
    item = `
    <option value="${i}">${arrycat[i].category}</option>

    
    
    `;
    selcategory.innerHTML += item;
  }
}
function Showtable() {
  let itemtable = "";
  for (let i = 0; i < arrycat.length; ++i) {
    itemtable += `
    <tr>
    <td>${i + 1}</td>
    <td>${arrycat[i].category}</td>
    <td>
    <a onclick="DeleteCategory(${i})" href="">
      <i class="fa-solid fa-delete-left text-danger"></i>
    </a>
    </td>
    </tr>
      `;
  }
  if (catTable) {
    let tbodyElement = catTable.querySelector("tbody");
    if (tbodyElement) {
      tbodyElement.innerHTML = itemtable;
    } else {
      // إذا لم يكن هناك tbody، نحدّث محتوى الجدول مباشرة
      catTable.innerHTML = `<tbody>${itemtable}</tbody>`;
    }
  }
}
function DeleteCategory(id) {
  if (confirm("هل انت متاكد من حذف الفئة؟")) {
    arrycat.splice(id, 1);
    localStorage.setItem("Category", JSON.stringify(arrycat));

    // تصحيح مؤشرات الفئات في المنتجات
    for (let i = 0; i < arrtable.length; ++i) {
      let catIndex = parseInt(arrtable[i].category);
      if (catIndex > id) {
        arrtable[i].category = (catIndex - 1).toString();
      } else if (catIndex == id) {
        arrtable[i].category = "";
      }
    }
    localStorage.setItem("Product", JSON.stringify(arrtable));

    Showtable();
    ShowData();
    showprotable();
  }
}
function countCategories() {
  document.getElementById("spn").innerHTML = arrycat.length;
}
function validcat() {
  let vilid = true;

  if (category.value == "") {
    alert("من فضلك ادخل اسم الفئة");
    vilid = false;
  } else {
    SvaeCategory();
    return true;
  }
}
function CalculateTotal() {
  // تنظيف وتحويل القيم بشكل صحيح
  let prc = parseFloat(price.value.trim()) || 0;
  let disc = parseFloat(rival.value.trim()) || 0;

  console.log("Price:", prc, "Discount:", disc); // للتصحيح

  // الصيغة: المجموع = السعر - الخصم (بدون الكمية)
  let totalAmount = prc - disc;

  // التأكد من أن المجموع لا يكون سالباً
  if (totalAmount < 0) {
    totalAmount = 0;
  }

  total.value = totalAmount.toFixed(2);

  console.log("Total:", totalAmount.toFixed(2)); // للتصحيح

  // تغيير لون الخلفية عند الكتابة
  total.setAttribute(
    "style",
    "background-color: #00ff26 !important; color: #000 !important;",
  );
}

// دالة تحديث رمز العملة فقط
function updateCurrencySymbol() {
  let selectedCurrency = Currency.value;

  // التحقق من اختيار عملة
  if (selectedCurrency === "") {
    alert("من فضلك اختر العملة");
    return;
  }

  console.log(
    "تم اختيار العملة:",
    selectedCurrency,
    "الرمز:",
    currencySymbols[selectedCurrency],
  );
}
// التحقق من صحة حقول المنتج
function validateProductFields() {
  // التحقق من اختيار الفئة
  if (selcategory.value === "") {
    alert("من فضلك اختر الفئة");
    selcategory.focus();
    return false;
  }

  // التحقق من اسم المنتج
  if (product.value.trim() === "") {
    alert("من فضلك ادخل اسم المنتج");
    product.focus();
    return false;
  }

  // التحقق من الكمية
  if (quantity.value === "" || parseFloat(quantity.value) <= 0) {
    alert("من فضلك ادخل كمية صحيحة (أكبر من 0)");
    quantity.focus();
    return false;
  }

  // التحقق من السعر
  if (price.value === "" || parseFloat(price.value) <= 0) {
    alert("من فضلك ادخل سعر صحيح (أكبر من 0)");
    price.focus();
    return false;
  }

  // التحقق من الخصم
  if (rival.value === "") {
    alert("من فضلك ادخل قيمة الخصم");
    rival.focus();
    return false;
  }

  // التحقق من اختيار العملة
  if (Currency.value === "") {
    alert("من فضلك اختر العملة");
    Currency.focus();
    return false;
  }

  return true;
}

function savedatapro() {
  // التحقق من صحة الحقول قبل الحفظ
  if (!validateProductFields()) {
    return; // إيقاف العملية إذا كان التحقق فاشل
  }

  let objpro = {
    category: selcategory.value,
    product: product.value,
    quantity: quantity.value,
    price: price.value,
    rival: rival.value,
    total: total.value,
    currency: Currency.value,
  };
  arrtable.push(objpro);
  localStorage.setItem("Product", JSON.stringify(arrtable));
  console.log(arrtable);

  // مسح الحقول
  product.value = "";
  quantity.value = "0";
  price.value = "0";
  rival.value = "0";
  total.value = "0";
  Currency.value = "";

  // استعادة لون الخلفية الأصلي
  total.setAttribute(
    "style",
    "background-color: #DC3545 !important; color: #fff !important;",
  );

  showprotable();

  // Save the product data (you can implement this based on your needs)
}

function EditProduct(id) {
  // ملء الحقول ببيانات المنتج المختار
  selcategory.value = arrtable[id].category;
  product.value = arrtable[id].product;
  quantity.value = arrtable[id].quantity;
  price.value = arrtable[id].price;
  rival.value = arrtable[id].rival;
  total.value = arrtable[id].total;
  Currency.value = arrtable[id].currency || "";

  // تغيير لون الخلفية عند التحميل للتعديل
  total.setAttribute(
    "style",
    "background-color: #FFD700 !important; color: #000 !important;",
  );

  // حذف المنتج الأصلي
  arrtable.splice(id, 1);
  localStorage.setItem("Product", JSON.stringify(arrtable));
  showprotable();
}

function DeleteProduct(id) {
  if (confirm("هل انت متاكد من حذف المنتج؟")) {
    arrtable.splice(id, 1);
    localStorage.setItem("Product", JSON.stringify(arrtable));
    showprotable();
  }
}
function showprotable() {
  let itemtable = "";
  for (let i = 0; i < arrtable.length; ++i) {
    // الحصول على اسم الفئة من معرفها مع التحقق من وجودها
    let categoryName = "";
    let categoryIndex = arrtable[i].category;

    if (
      categoryIndex !== "" &&
      categoryIndex !== undefined &&
      arrycat[categoryIndex]
    ) {
      categoryName = arrycat[categoryIndex].category;
    }

    let currencyName = arrtable[i].currency || "غير محدد";
    let currencySymbol = currencySymbols[currencyName] || "";

    itemtable += `
    <tr>
      <td ">${i + 1}</td>
      <td ">${categoryName}</td>
      <td ">${arrtable[i].product}</td>
      <td ">${arrtable[i].quantity}</td>
      <td ">${arrtable[i].price}</td>
      <td ">${arrtable[i].rival}</td>
      <td ">${arrtable[i].total}</td>
      <td ">${currencyName} ${currencySymbol}</td>
      <td>
        <a href="" onclick="EditProduct(${i}); return false;">
          <i class="fa-solid fa-pen-to-square text-success"></i>
        </a>
      </td>
      <td>
        <a href="" onclick="DeleteProduct(${i}); return false;">
          <i class="fa-solid fa-delete-left text-danger"></i>
        </a>
      </td>
    </tr>
    `;
  }

  // تدمير DataTable القديم إن وجد
  if (dataTableInstance) {
    dataTableInstance.destroy();
  }

  // تحديث محتوى الجدول
  let tbodyElement = proTable.querySelector("tbody");
  if (tbodyElement) {
    tbodyElement.innerHTML = itemtable;
  }

  // إعادة تهيئة DataTable الجديد
  dataTableInstance = $("#proTable").DataTable();
}
function deleteAllProducts() {
  if (confirm("هل انت متاكد من حذف جميع المنتجات؟")) {
    arrtable = [];
    localStorage.setItem("Product", JSON.stringify(arrtable));
    showprotable();
  }
}

//---------------------------
$(document).ready(function () {
  countCategories();

  // تعيين اللون الأصلي للحقل
  total.setAttribute(
    "style",
    "background-color: #DC3545 !important; color: #fff !important;",
  );

  document.getElementById("proTable").style.width = "100%";
  showprotable();
  Showtable();
  ShowData();

  // إضافة event listener على اختيار العملة
  if (Currency) {
    Currency.addEventListener("change", updateCurrencySymbol);
  }
});
