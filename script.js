/*
| Element              | Selector          | Appears  |
| -------------------- | ----------------- | -------- |
| Text input           | `#input`          | once     |
| Add button           | `#add`            | once     |
| List                 | `#list`           | once     |
| Done button          | `#done`           | once     |
| Clear All button     | `#clear`          | once     |
| One list item (`li`) | `.item`           | per item |
| Checkbox             | `.item-checkbox`  | per item |
| Item name            | `.item-name`      | per item |
| Remove button        | `.remove`         | per item |
| Minus button         | `.quantity-minus` | per item |
| Quantity number      | `.quantity-value` | per item |
| Plus button          | `.quantity-plus`  | per item |
*/

const input = document.getElementById("input");
const add = document.getElementById("add");
const list = document.getElementById("list");
const done = document.getElementById("done");
const clearAll = document.getElementById("clear");

add.addEventListener("click", function () {
  const itemText = input.value.trim();
  if (itemText === "") {
    return;
  }

  const allNames = list.querySelectorAll(".item-name");
  for (const nameEl of allNames) {
    if (nameEl.textContent.toLowerCase() === itemText.toLowerCase()) {
      const oldItem = nameEl.parentElement;
      const oldQty = oldItem.querySelector(".quantity-value");
      oldQty.textContent = Number(oldQty.textContent) + 1;

      input.value = "";
      return;
    }
  }

  const newItem = document.createElement("li");
  newItem.className = "item";
  newItem.innerHTML = ` <input class="item-checkbox" type="checkbox" />
  <span class="item-name"></span>
  <button class="remove">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="btn"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
      />
    </svg>
  </button>

  <button class="quantity-minus">-</button>
  <span class="quantity-value">1</span>
  <button class="quantity-plus">+</button>`;

  const nameSpan = newItem.querySelector(".item-name");
  nameSpan.textContent = itemText;

  const trashBtn = newItem.querySelector(".remove");
  trashBtn.addEventListener("click", function () {
    newItem.remove();
  });

  const checkboxBtn = newItem.querySelector(".item-checkbox");
  checkboxBtn.addEventListener("change", function () {
    if (checkboxBtn.checked) {
      nameSpan.classList.add("done-item");
    } else {
      nameSpan.classList.remove("done-item");
    }
  });

  const plusBtn = newItem.querySelector(".quantity-plus");
  const qtySpan = newItem.querySelector(".quantity-value");

  plusBtn.addEventListener("click", function () {
    qtySpan.textContent = Number(qtySpan.textContent) + 1;
  });

  const minusBtn = newItem.querySelector(".quantity-minus");
  minusBtn.addEventListener("click", function () {
    if (Number(qtySpan.textContent) === 1) {
      return;
    }
    qtySpan.textContent = Number(qtySpan.textContent) - 1;
  });

  list.appendChild(newItem);
  input.value = "";
});

clearAll.addEventListener("click", function () {
  list.innerHTML = "";
});
