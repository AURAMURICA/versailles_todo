document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // ローカルストレージからTODOを読み込む
    const loadTodos = () => {
        const todosStr = localStorage.getItem('versaillesTodos');
        if (todosStr) {
            const todos = JSON.parse(todosStr);
            todos.forEach(todo => {
                createTodoElement(todo.text, todo.completed, false);
            });
        } else {
            // 初期データ（初めて使う場合に追加されるデモデータ）
            createTodoElement('お茶会の準備をする', false, false);
            createTodoElement('ドレスの仕立て直し', true, false);
        }
    };

    // TODOをローカルストレージに保存する
    const saveTodos = () => {
        const todos = [];
        const items = todoList.querySelectorAll('li');
        items.forEach(item => {
            todos.push({
                text: item.querySelector('.todo-text').textContent,
                completed: item.classList.contains('completed')
            });
        });
        localStorage.setItem('versaillesTodos', JSON.stringify(todos));
    };

    // TODO要素を作成する
    const createTodoElement = (text, isCompleted = false, save = true) => {
        const li = document.createElement('li');
        if (isCompleted) {
            li.classList.add('completed');
        }

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('todo-content');

        const checkBtn = document.createElement('button');
        checkBtn.classList.add('check-btn');
        if (isCompleted) checkBtn.classList.add('completed');
        checkBtn.innerHTML = isCompleted ? '✓' : '';
        checkBtn.addEventListener('click', () => {
            li.classList.toggle('completed');
            checkBtn.classList.toggle('completed');
            checkBtn.innerHTML = li.classList.contains('completed') ? '✓' : '';
            saveTodos();
        });

        const textSpan = document.createElement('span');
        textSpan.classList.add('todo-text');
        textSpan.textContent = text;

        contentDiv.appendChild(checkBtn);
        contentDiv.appendChild(textSpan);

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.innerHTML = '✖';
        deleteBtn.addEventListener('click', () => {
            li.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                li.remove();
                saveTodos();
            }, 300);
        });

        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        
        if(save) saveTodos();
    };

    // TODOを追加する処理
    const addTodo = () => {
        const text = todoInput.value.trim();
        if (text !== '') {
            createTodoElement(text, false, true);
            todoInput.value = '';
            todoInput.focus();
        }
    };

    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    // 初期読み込み
    loadTodos();
});
