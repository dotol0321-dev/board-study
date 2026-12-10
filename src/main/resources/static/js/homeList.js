loadList();

async function loadList() {
    const tbody = document.querySelector('#tbody');

    try {
        const res = await fetch('/api/homeList');
        const list = await res.json();
        console.log(list);

        list.forEach(item => {
            const tr = document.createElement('tr');

            [item.homeInnb, item.title, item.writer, item.regDt, item.viewCnt]
                .forEach(value => {
                    const td = document.createElement('td');
                    td.textContent = value;
                    tr.appendChild(td);
                });
            tbody.appendChild(tr);
        });
    } catch(e) {
        console.error(e);
    }
}