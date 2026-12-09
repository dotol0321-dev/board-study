const form = document.querySelector('#form');

// 등록 버튼 클릭 시 실행
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // form의 기본 동작(새로고침) 막기

    // 1. 입력값 읽기 (앞 뒤 공백 제거)
    const title = document.querySelector('#title').value.trim();
    const writer = document.querySelector('#writer').value.trim();
    const content = document.querySelector('#content').value.trim();

    // 2. 빈 값 검사
    if(title === '') {
        alert('제목을 입력해주세요.');
        document.querySelector('#title').focus();
        return;
    }
    if(writer === '') {
        alert('작성자를 입력해주세요.');
        document.querySelector('#writer').focus();
        return;
    }
    if(content === '') {
        alert('내용을 입력해주세요.');
        document.querySelector('#content').focus();
        return;
    }
    const I = '/api/boards';
    const U = '/api/boards?id=';

    try {

        // 3. 서버로 전송(POST /api/boards)
        const res = await fetch('/api/boards', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ title, writer, content })
        });
        if(!res.ok) throw new Error('서버 오류 : ' + res.status);

        // 4. 응답으로 받은 새 글 번호로 상세페이지 이동
        const newId = await res.json();
        location.href = 'detail.html?id=' + newId;

    } catch(err) {
        console.error(err);
        alert('등록 실패');
    }
});


