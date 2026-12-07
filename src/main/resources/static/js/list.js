loadList(); // 페이지가 열리면 바로 목록을 불러옴

async function loadList() {
    const tbody = document.querySelector('#boardBody');

    try {
        // 1. 서버에 목록 요청(GET /api/boards)
        const res = await fetch('/api/boards');
        if (!res.ok) {
            throw new Error('서버 오류: ' + res.status);
        }

        // 2. 응답(JSON)을 JS 배열로 변환
        const list = await res.json();

        // 3. 기존 내용 비우기
        tbody.innerHTML = '';

        // 4. 데이터가 없을 때
        if(list.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">등록한 글이 없습니다.</td></tr>';
            return;
        }

        // 5. 글 1건마다 <tr> 한 줄 만들기
        list.forEach(board => {
            const tr = document.createElement('tr');
            tr.appendChild(makeTd(board.boardId));

            const titleTd = document.createElement('td');
            titleTd.className = 'title';

            // 제목은 상세페이지로 가는 링크 필요
            const a = document.createElement('a');
            a.href = 'detail.html?id=' + board.boardId;
            a.textContent = board.title;
            titleTd.appendChild(a);
            tr.appendChild(titleTd);

            tr.appendChild(makeTd(board.writer));
            tr.appendChild(makeTd(board.regDt));
            tr.appendChild(makeTd(board.viewCnt));

            tbody.appendChild(tr);
        });
    } catch(e) {
        console.error(e);
        tbody.innerHTML = '<tr><td colspan="5">목록을 불러오지 못했습니다.</td></tr>';
    }
}

// <td> 하나를 만들어 주는 함수
function makeTd(text){
    const td = document.createElement('td');
    td.textContent = text; // textContent: 글자를 그대로 넣음(보안상 안전 - XSS 방지)
    return td;
}