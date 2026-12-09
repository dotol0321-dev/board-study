loadDetail();

async function loadDetail() {
    const tbody = document.querySelector('#boardBody');

    try {
        // 1. 서버에 목록 요청(GET /api/boards)
        const id = new URLSearchParams(location.search).get('id');
        document.querySelector('#editBtn').href = 'form.html?id=' + id;
        const res = await fetch('/api/boards/' + id);
        if(!res.ok){
            throw new Error('서버 오류: ' + res.status);
        }

        // 2. 응답(JSON)을 JS 배열로 변환
        const detail = await res.json();

        // 3. 기존 내용 비우기
        tbody.innerHTML = '';

        // 4. 데이터가 없을 때
        if(detail.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">등록한 글이 없습니다.</td></tr>';
            return;
        }

        // 5. <tr> 만들기
        const tr = document.createElement('tr');
        tr.appendChild(makeTd(detail.boardId));
        tr.appendChild(makeTd(detail.title));
        tr.appendChild(makeTd(detail.content));
        tr.appendChild(makeTd(detail.writer));
        tr.appendChild(makeTd(detail.regDt));
        tr.appendChild(makeTd(detail.updDt));
        tr.appendChild(makeTd(detail.viewCnt));
        tbody.appendChild(tr);
    } catch (e) {
        console.error(e);
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">글을 불러오지 못했습니다.</td></tr>';
    }
}

// <td> 하나를 만들어 주는 함수
function makeTd(text){
    const td = document.createElement('td');
    td.textContent = text; // textContent: 글자를 그대로 넣음(보안상 안전 - XSS 방지)
    return td;
}