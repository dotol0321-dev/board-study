// 1. 모드 판단
const id = new URLSearchParams(location.search).get('id'); // 없으면 null
const isEdit = id !== null; // id가 있으면 수정 모드

const form = document.querySelector('#form');
const titleEl = document.querySelector('#title');
const writerEl = document.querySelector('#writer');
const contentEl = document.querySelector('#content');

// 수정 모드면 화면 준비
if(isEdit) {
    initEditMode();
}

// 2. 수정 모드
async function initEditMode() {
    document.title = '글 수정';
    document.querySelector('#pageTitle').textContent = '글 수정';
    document.querySelector('#submitBtn').value = '수정';
    document.querySelector('#cancelBtn').href = 'detail.html?id=' + id; // 취소 시 상세페이지 링크

    try {
        const res = await fetch('/api/boards/' + id + '?edit=true'); // 조회수 증가 없는 페이지
        if( !res.ok ) throw new Error('서버 오류 : ' + res.status);
        const board = await res.json();

        titleEl.value = board.title;
        writerEl.value = board.writer;
        writerEl.readOnly = true; // 작성자 수정 불가
        contentEl.value = board.content ?? ''; // 내용이 null이면 빈 문자열
    } catch(e) {
        console.error(e);
        alert('글을 불러오지 못했습니다.');
        location.href = 'list.html';
    }
}

// 3. 등록/수정 버튼 클릭 시 실행
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // form의 기본 동작(새로고침) 막기

    // 1. 입력값 읽기 (앞 뒤 공백 제거)
    const title = titleEl.value.trim();
    const writer = writerEl.value.trim();
    const content = contentEl.value.trim();

    // 2. 빈 값 검사
    if(title === '') {
        alert('제목을 입력해주세요.');
        titleEl.focus();
        return;
    }
    if(writer === '') {
        alert('작성자를 입력해주세요.');
        writerEl.focus();
        return;
    }
    if(content === '') {
        alert('내용을 입력해주세요.');
        contentEl.focus();
        return;
    }

    // 모드에 따라 주소와 방식만 다름
    const url = isEdit ? '/api/boards/' + id : '/api/boards';
    const method = isEdit ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, writer, content })
        });
        if( !res.ok ) throw new Error('서버오류 : ' + res.status);

        const result = await res.json();
        // 수정: 응답이 처리 건수임 (원래 id로 이동), 등록: 응답이 새 글 번호임
        const moveId = isEdit ? id : result;
        location.href = 'detail.html?id=' + moveId;

    } catch (err) {
        console.error(err);
        alert(isEdit ? '수정에 실패했습니다.' : '등록에 실패했습니다.');
    }

});


