const id = new URLSearchParams(location.search).get('id');

document.querySelector('#editBtn').href = 'form.html?id=' + id;
document.querySelector('#deleteBtn').addEventListener('click', deleteBoard);

loadDetail();

// 상세 조회
async function loadDetail() {
    const tbody = document.querySelector('#boardBody');

    try {
        // 1. 서버에 상세 요청(GET /api/boards)
        const res = await fetch('/api/boards/' + id);
        if(!res.ok){
            throw new Error('서버 오류: ' + res.status);
        }

        // 2. 응답을 텍스트로 받기
        const text = await res.text();

        // 3. 기존 내용 비우기
        tbody.innerHTML = '';

        // 4. 빈 응답 = 데이터가 없을 때
        if(!text) {
            alert('존재하지 않는 글입니다.');
            location.href = 'list.html';
            return;
        }
        // 텍스트 -> 객체
        const detail = JSON.parse(text);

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

// 게시글 삭제
async function deleteBoard(){
    // 1. confirm()으로 확인 → 취소하면 return
    const message = '삭제하시겠습니까?';
    const confirmRes = confirm(message);

    if( !confirmRes ) return;

    // 2. fetch로 DELETE 요청 (주소: '/api/boards/' + id)
    try {
        const res = await fetch('/api/boards/' + id, {
            method: 'DELETE'
        });

        if(!res.ok){
            throw new Error('서버 오류: ' + res.status);
        }

        // 3. 응답 확인 → 성공하면 alert 후 list.html로 이동
        const result = await res.json();
        if(result > 0){
            alert('삭제되었습니다.');
        } else {
            alert('이미 삭제되었거나 존재하지 않는 글입니다.');
        }
        location.href="list.html";
    // 4. 실패하면 catch에서 alert
    } catch (e) {
        console.error(e);
        alert('삭제에 실패하였습니다.');
    }
}