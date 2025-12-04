let collapseData = [];

function addItem() {
  const title = document.getElementById('titleInput').value;
  const content = document.getElementById('contentInput').value;

  if (!title || !content) {
    alert("Будь ласка, заповніть обидва поля!");
    return;
  }

  collapseData.push({ title, content });
  
  renderPreview();
  document.getElementById('titleInput').value = '';
  document.getElementById('contentInput').value = '';
}

function removeItem(index) {
  collapseData.splice(index, 1);
  renderPreview();
}

function renderPreview() {
  const list = document.getElementById('previewList');
  list.innerHTML = '';

  if (collapseData.length === 0) {
    list.innerHTML = '<li style="color: grey; justify-content: center;">Список порожній</li>';
    return;
  }

  collapseData.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div><strong>${item.title}</strong></div>
      <button class="btn btn-red" onclick="removeItem(${index})">Видалити</button>
    `;
    list.appendChild(li);
  });
}

async function saveData() {
  const msg = document.getElementById('statusMessage');
  msg.textContent = "Збереження...";
  msg.style.color = "blue";

  try {
    const response = await fetch('server.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collapseData)
    });

    const result = await response.json();

    if (result.status === 'success') {
      msg.textContent = "Успішно збережено! Дані оновляться на сторінці клієнта.";
      msg.style.color = "green";
    } else {
      msg.textContent = "Помилка сервера: " + result.message;
      msg.style.color = "red";
    }
  } catch (error) {
    console.error(error);
    msg.textContent = "Помилка з'єднання.";
    msg.style.color = "red";
  }
}