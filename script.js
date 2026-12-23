/* =========================
   動きの設定（JavaScript）
========================= */

// HTMLの部品を取得する
const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");

// やることを保存する配列
let todos = [];

// 保存したデータを読み込む
function loadTodos() {
  try {
    const savedTodos = localStorage.getItem("myTodos");

    if (savedTodos) {
      const data = JSON.parse(savedTodos);

      if (Array.isArray(data)) {
        todos = data.filter(todo =>
          todo &&
          typeof todo.text === "string" &&
          typeof todo.completed === "boolean"
        );
      }
    }
  } catch (error) {
    todos = [];
  }
}

// やることを保存する
function saveTodos() {
  try {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  } catch (error) {
    // 保存に失敗してもアプリを止めない
  }
}

// やることを画面に表示する
function renderTodos() {

  // 一覧を空にする
  todoList.replaceChildren();

  // やることがないとき
  if (todos.length === 0) {
    const message = document.createElement("p");

    message.textContent = "まだやることがありません。";
    message.className = "empty-message";

    todoList.appendChild(message);
    count.textContent = "";

    return;
  }

  // やることを1つずつ表示する
  todos.forEach((todo, index) => {

    // 1行分の部品を作る
    const item = document.createElement("div");
    item.className = "todo-item";

    // チェックボックスを作る
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.setAttribute(
      "aria-label",
      todo.text + "を完了にする"
    );

    // チェックしたとき
    checkbox.addEventListener("change", () => {

      todos[index].completed = checkbox.checked;

      saveTodos();
      renderTodos();

    });

    // やることの文字を作る
    const text = document.createElement("span");

    text.textContent = todo.text;
    text.className = "todo-text";

    // 完了していたら取り消し線をつける
    if (todo.completed) {
      text.classList.add("completed");
    }

    // 削除ボタンを作る
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "削除";
    deleteButton.className = "delete-button";

    deleteButton.setAttribute(
      "aria-label",
      todo.text + "を削除"
    );

    // 削除ボタンを押したとき
    deleteButton.addEventListener("click", () => {

      todos.splice(index, 1);

      saveTodos();
      renderTodos();

    });

    // 部品を1行にまとめる
    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(deleteButton);

    // 一覧に追加する
    todoList.appendChild(item);

  });

  // 残りの件数を数える
  const remaining = todos.filter(
    todo => !todo.completed
  ).length;

  // 件数を表示する
  count.textContent =
    "残り " + remaining +
    " 件（全部で " + todos.length + " 件）";

}

// やることを追加する
function addTodo() {

  // 入力された文字の空白を取り除く
  const text = todoInput.value.trim();

  // 空欄なら追加しない
  if (text === "") {
    todoInput.focus();
    return;
  }

  // 配列に追加する
  todos.push({
    text: text,
    completed: false
  });

  // 保存する
  saveTodos();

  // 入力欄を空にする
  todoInput.value = "";

  // 一覧を更新する
  renderTodos();

  // 入力欄にカーソルを戻す
  todoInput.focus();

}

// 追加ボタンを押したとき
addButton.addEventListener("click", addTodo);

// Enterキーを押したとき
todoInput.addEventListener("keydown", event => {

  if (event.key === "Enter") {
    addTodo();
  }

});

// 最初に保存データを読み込んで表示する
loadTodos();
renderTodos();