let currentDataHash = ""; 

async function fetchData() {
  const statusSpan = document.getElementById('lastUpdate');
  
  try {
    const response = await fetch('server.php?t=' + new Date().getTime());
    
    if (!response.ok) throw new Error("Помилка мережі");

    const data = await response.json();
    const newDataHash = JSON.stringify(data);

    if (newDataHash !== currentDataHash) {
      renderCollapse(data);
      currentDataHash = newDataHash;
      statusSpan.textContent = "Оновлено: " + new Date().toLocaleTimeString();
      statusSpan.style.color = "green";
    } else {
      statusSpan.textContent = "Перевірено (без змін): " + new Date().toLocaleTimeString();
      statusSpan.style.color = "grey";
    }

  } catch (error) {
    console.error(error);
    statusSpan.textContent = "Помилка з'єднання!";
    statusSpan.style.color = "red";
  }
}

function renderCollapse(items) {
  const container = document.getElementById('collapseContainer');
  container.innerHTML = '';

  if (!Array.isArray(items) || items.length === 0) {
    container.innerHTML = '<div style="padding:20px; text-align:center;">Даних немає. Додайте їх в адмінці.</div>';
    return;
  }

  items.forEach((item, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'collapse-item';

    const btn = document.createElement('button');
    btn.className = 'collapse-trigger';
    btn.textContent = item.title;
    btn.onclick = function() { toggleAccordion(this); };

    const contentDiv = document.createElement('div');
    contentDiv.className = 'collapse-content';
    
    const innerContent = document.createElement('div');
    innerContent.className = 'collapse-content-inner';
    innerContent.textContent = item.content;

    contentDiv.appendChild(innerContent);
    wrapper.appendChild(btn);
    wrapper.appendChild(contentDiv);
    container.appendChild(wrapper);
  });
}

function toggleAccordion(button) {
  button.classList.toggle("active");
  
  const content = button.nextElementSibling;
  
  if (content.style.maxHeight) {
    content.style.maxHeight = null;
  } else {
    content.style.maxHeight = content.scrollHeight + "px";
  }
}

fetchData();
setInterval(fetchData, 5000);