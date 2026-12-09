# 🛒 Shopping List

A simple shopping list web app built with plain **HTML, CSS and JavaScript**. You add items, set how many you need, tick them off while shopping, and clear the list when you're done.

This is a **learning project**, task 2 of my practice track on the way to the MERN stack. The goal is to practise problem solving and core web fundamentals, not to build a production app.

---

## 📌 Status

| Part                | Status         |
| ------------------- | -------------- |
| HTML structure      | ✅ Done        |
| CSS styling         | ✅ Done        |
| JavaScript features | ✅ Done        |

| Feature          | Status         |
| ---------------- | -------------- |
| 1. Add           | ✅ Done        |
| 2. Remove        | ✅ Done        |
| 3. Checkbox      | ✅ Done        |
| 4. Quantity      | ✅ Done        |
| 5. No duplicates | ✅ Done        |
| 6. Clear All     | ✅ Done        |
| 7. History       | 💤 Optional    |

> The list starts empty. Items appear only when the user adds them.

---

## ✨ Features

### Built (in build order)

1. **Add** ✅: type an item and click **Add** to put it on the list. Empty input (or only spaces) adds nothing, and the input box clears after each add.
2. **Remove** ✅: the 🗑️ button deletes that one item (the whole line).
3. **Checkbox** ✅: tick an item once it's in the cart. Its name gets a line through it and turns grey. Untick to undo.
4. **Quantity − / +** ✅: change how many you need. The minimum is **1**. To go below 1, use Remove instead.
5. **No duplicates** ✅: adding an item that's already on the list increases its quantity instead of creating a new line. Case doesn't matter: "Milk", "milk" and "MILK" are the same item.
6. **Clear All** ✅: removes every item from the list _without_ saving it anywhere.

### Not built (optional, skipped for now)

7. **Done + History**: moves all items into a History section, so you can see what you bought. This needs browser storage (`localStorage`) so the data survives a page refresh.

### Decisions made

- The input box **clears** after clicking Add, so the next item can be typed straight away.
- "Milk", "milk" and "MILK" count as the **same item** (the check ignores capital letters).

### Known limitations

- The **Done** button does nothing yet (it's for the optional History feature).
- The list is **not saved**. Refreshing the page empties it.
- Clear All does **not** ask "Are you sure?". It empties the list straight away.

---

## 🖼️ Layout

From top to bottom:

```
┌──────────────────────────────────────┐
│            Shopping List             │
│  [ Type your item here      ] [Add]  │
│                                      │
│  Items List                          │
│  ☐ Milk  [🗑️]  [−] 1 [+]             │
│                                      │
│  [Done] [Clear All]                  │
└──────────────────────────────────────┘
```

---

## 🧱 Tech Stack

- **HTML5**: page structure
- **CSS3**: styling with Flexbox
- **JavaScript** (vanilla, no libraries): app behaviour
- **Google Fonts**: Roboto

---

## 📁 Project Structure

```
Shopping-list/
├── index.html   # Page structure
├── style.css    # Styling
├── script.js    # App logic    
└── README.md    # This file
```

### Key IDs and classes

These are the "handles" the JavaScript will use to find elements.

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

Rule followed: **`id` for things that appear once, `class` for things that repeat in every item.**

---

## 🚀 How to Run

No installation needed.

1. Download or clone this repository.
2. Open `index.html` in any web browser.

---

## 📚 What I Learned So Far

**HTML**

- `<head>` holds page info and `<body>` holds what users see. `<script>` goes at the end of `<body>` so the elements exist before the JS runs.
- When to use `id` and when to use `class`.
- Wrapping text in `<span>` so JavaScript can find and change it.
- Heading levels show **importance**, not size. Size is CSS's job.
- **Block** and **inline** elements.

**CSS**

- **Flexbox** goes on the _parent_ and arranges its _children_ (`justify-content`, `align-items`, `gap`).
- Vertical centering needs the parent to have height. `min-height: 100vh` is safer than `height: 100vh` for long content.
- Removing browser defaults: `body` margin, `ul` padding, `li` bullets.
- **Cascade** (later rule wins) and **specificity** (`#id` > `.class` > `tag`).
- Shared rules (like `button`) should only contain styles that _every_ element needs.
- SVG icons need a `width` and `height` to show up.
- Fonts must be **loaded**. Writing the name isn't enough.

**JavaScript**

- `addEventListener("click", ...)` makes a button "listen" for clicks.
- `input.value` can be **read** and also **changed** (e.g. set to `""` to clear the box). Read it *inside* the click function so you get the latest text.
- `.trim()` removes extra spaces, and a **guard clause** (`if (...) return;`) stops the function early for bad input.
- Making a new element is always **create → fill → attach**: `createElement`, `className` / `innerHTML` / `textContent`, `appendChild`.
- **Template literals** (backticks) allow multi-line HTML and `${variable}`.
- `newItem.querySelector(...)` searches only inside that one item. `document.querySelector(...)` searches the whole page and returns the first match.
- **Security:** user text goes in with `textContent`, never `innerHTML`, because `innerHTML` runs typed HTML as code (an **XSS** risk).
- Build the item fully first, then put it on the page.
- Elements created later (like each item's 🗑️ button) get their listeners **where they are created**, inside the Add function.
- `element.remove()` deletes an element from the page. Each 🗑️ removes only its own item because every listener remembers the item it was created with (a **closure**).
- Checkboxes use the `"change"` event, and `.checked` gives a **Boolean** (`true` / `false`).
- `if` / `else` runs one block or the other.
- Keep the look in CSS and let JS only switch classes: `classList.add()` / `classList.remove()` add or remove one class and keep the others. (`className = ...` replaces all of them.)
- A class doesn't have to be in the HTML from the start. JS can add it later, and one element can have many classes (e.g. `item-name done-item`).
- Anything read from the page (`textContent`, `input.value`) is **text**, even if it looks like a number. `"1" + 1` gives `"11"` (text gets joined), so convert first with `Number(...)`: `Number("1") + 1` gives `2`.
- Order matters: `Number(text) + 1` ✅ vs `Number(text + 1)` ❌ (joins first, converts too late).
- To change a value on the page, **write it back**: `span.textContent = Number(span.textContent) + 1;` (the right side runs first, then `=` saves it).
- A guard clause also enforces rules, e.g. the − button stops at **1**.
- `querySelector` returns only the **first** match. `querySelectorAll` returns **all** matches as a **NodeList** (a group of elements).
- A `for...of` loop visits each element in a group one by one: `for (const nameEl of allNames) { ... }`.
- Compare **text with text**: `nameEl.textContent === itemText` ✅. Comparing the element itself (`nameEl === itemText`) is always false.
- `.toLowerCase()` on **both sides** makes a comparison ignore capital letters.
- `element.parentElement` goes up to the parent. Then `parent.querySelector(...)` finds a sibling, e.g. name span → its `li` → that item's quantity.
- The duplicate check runs **before** creating the new `li`, and `return` stops the function so no extra line is made.
- Spelling mistakes in property names (e.g. `textContect`) give `undefined` silently, with no error.
- Buttons that exist in the HTML from the start (Add, Clear All) get their listeners **outside** any other function, so each listener is added only once.
- **Scope:** a variable made with `const` inside a function (like `newItem`) can only be used inside that function.
- `list.innerHTML = "";` empties an element in one line, removing all its children.

---

## 🗺️ Practice Track

1. JS click counter ✅
2. **JS Shopping List** ✅ _this project_
3. Filter students with marks > 50 ⬅️ _next_
4. React `useState` counter
5. React To-Do app (add + delete)
