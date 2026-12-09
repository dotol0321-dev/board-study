# 게시판 예제 - 프로젝트 요약 (2026-12-07 ~ 12-09)

## 1. 프로젝트 개요
- **목표**: Java + DB + JavaScript로 게시판 CRUD(목록/상세/등록/수정/삭제)를 직접 만들어 보기
- **결과**: ✅ CRUD 전체 완성, ✅ GitHub 브랜치 → PR → 머지 흐름 실습
- **저장소**: `https://github.com/dotol0321-dev/board-study`

### 전체 흐름
```
브라우저(HTML + JS fetch) → Controller → Service → Mapper(XML SQL) → MariaDB
                         ← JSON 응답 ←          ←                 ←
```

---

## 2. 개발 환경

| 항목 | 내용 |
|---|---|
| IDE | IntelliJ (`C:\bokyeong\study\board`) |
| Backend | Spring Boot 4.0.x, Java 17, MyBatis 4.0.1, Lombok |
| DB | MariaDB (포트 `3307`, DB `board`, 계정 `study`) |
| DB 툴 | DBeaver (Auto-Commit 모드 권장) |
| Frontend | HTML + JavaScript (`fetch`) |
| 패키지 | `com.ex.board` |
| 버전 관리 | Git + GitHub (`dotol0321-dev` 계정, HTTPS) |

---

## 3. 진행 현황

| 단계 | 내용 | 브랜치 | 상태 |
|---|---|---|---|
| 1~4 | DB 설치, 계정, 테이블, Spring 연결 | main | ✅ |
| 5~6 | 목록 API + 목록 화면 | main | ✅ |
| 7 | 상세 + 조회수 증가 | main | ✅ |
| 8-1 | 등록 | `feature/create` → PR #2 | ✅ |
| 8-2 | 수정 (등록/수정 화면 통합) | `feature/update` | ✅ |
| 8-3 | 삭제 | `feature/delete` | ✅ |
| 9 | 입력 검증 강화, 페이징, 검색 | | ⏭ 다음 |

---

## 4. API 목록 (REST)

같은 주소에 **방식(method)**만 바꿔서 기능을 나눕니다.

| 기능 | Method | 주소 | 요청 Body | 응답 |
|---|---|---|---|---|
| 목록 | GET | `/api/boards` | - | 글 목록 (배열) |
| 상세 | GET | `/api/boards/{id}` | - | 글 1건 (조회수 +1) |
| 수정용 조회 | GET | `/api/boards/{id}?edit=true` | - | 글 1건 (조회수 그대로) |
| 등록 | POST | `/api/boards` | `{title, writer, content}` | 새 글 번호 |
| 수정 | PUT | `/api/boards/{id}` | `{title, content}` | 처리 건수 |
| 삭제 | DELETE | `/api/boards/{id}` | - | 처리 건수 (0이면 없는 글) |

> 테스트는 프로젝트 루트의 `board.http` (IntelliJ HTTP Client)로 합니다.

---

## 5. 파일 구조

```
board
 ├─ board.http                            ← API 테스트 모음
 ├─ docs/                                 ← 학습 기록
 ├─ src/main/java/com/ex/board
 │   ├─ controller/BoardController.java   ← 요청 받기 (@GetMapping, @PostMapping ...)
 │   ├─ service/BoardService.java         ← 업무 처리 (@Transactional)
 │   ├─ mapper/BoardMapper.java           ← SQL 메서드 선언
 │   └─ vo/BoardVO.java                   ← 데이터 그릇
 └─ src/main/resources
     ├─ application.properties            ← Git 제외 (.gitignore)
     ├─ application-example.properties    ← 설정 샘플 (Git 포함)
     ├─ mapper/BoardMapper.xml            ← 실제 SQL
     └─ static
         ├─ list.html   + js/list.js      ← 목록
         ├─ detail.html + js/detail.js    ← 상세, [수정], [삭제]
         └─ form.html   + js/form.js      ← 등록/수정 겸용
```

### Mapper 메서드 ↔ SQL

| 메서드 | 태그 | 핵심 |
|---|---|---|
| `selectBoardList()` | `<select>` | `ORDER BY BOARD_ID DESC` |
| `selectBoard(Long)` | `<select>` | `WHERE BOARD_ID = #{boardId}` |
| `updateViewCount(Long)` | `<update>` | `VIEW_CNT = VIEW_CNT + 1` |
| `insertBoard(BoardVO)` | `<insert>` | `useGeneratedKeys="true" keyProperty="boardId"` |
| `updateBoard(BoardVO)` | `<update>` | `UPD_DT = NOW()`, 작성자는 수정 안 함 |
| `deleteBoard(Long)` | `<delete>` | ⚠️ `WHERE` 필수 |

---

## 6. 기능별 핵심 포인트

### 상세
- `@GetMapping("/{id}")`: 클래스의 `@RequestMapping("/api/boards")`와 **합쳐짐** (중복 작성 주의)
- `@PathVariable Long id`: 주소의 숫자 하나를 받음
- Service에서 **조회수 증가 → 조회**를 `@Transactional`로 묶음
- 상세 결과는 **객체 1개**라서 `forEach`, `length`를 쓸 수 없음
- 없는 글은 **빈 응답**이 옴 → `res.text()`로 받아서 확인 후 `JSON.parse()`

### 등록
- `@PostMapping` + `@RequestBody`: JSON을 VO로 받음
- `keyProperty`에는 **VO 필드 이름**(`boardId`)을 씀 (DB 컬럼명 아님)
- Mapper의 `int` 반환값은 **처리 건수**, 새 번호는 **`boardVO.getBoardId()`**
- 화면: `submit` 이벤트 + `e.preventDefault()`, `trim()` 후 빈 값 검사 → `return`

### 수정
- `@PutMapping("/{id}")` + `@PathVariable` + `@RequestBody`를 함께 사용, `boardVO.setBoardId(id)`
- `form.html` 하나로 **등록/수정 겸용**: 주소에 `id`가 있으면 수정 모드
- 수정 화면은 `?edit=true`로 조회해서 **조회수가 오르지 않게** 처리
- 작성자 칸은 `readOnly`, 내용이 `null`이면 `?? ''`

### 삭제
- `@DeleteMapping("/{id}")`
- `confirm()`으로 확인 → 취소하면 `return` (early return)
- `addEventListener('click', deleteBoard)`: **괄호 없이** 함수 이름만 넘김
- 여러 함수가 쓰는 `id`는 **파일 맨 위**에 선언 (변수 범위, scope)
- 응답이 `0`이면 "이미 삭제되었거나 존재하지 않는 글입니다." 안내
  - 테스트: 상세 화면 탭 2개를 열고 한쪽에서 먼저 삭제한 뒤, 다른 탭에서 새로고침 없이 삭제

---

## 7. Git 브랜치 작업 흐름

```bash
# ① 시작: main 최신화 후 브랜치 생성
git switch main
git pull
git switch -c feature/기능명

# ② 작업 중: 의미 있는 단위로 여러 번 커밋
git status          # 커밋될 파일 먼저 확인!
git add .
git commit -m "기능: 내용"

# ③ GitHub에 올리기
git push -u origin feature/기능명

# ④ GitHub: Compare & pull request → Create → Merge → Confirm → Delete branch

# ⑤ 로컬 정리
git switch main
git pull
git branch -d feature/기능명
git push origin --delete feature/기능명   # GitHub에 남아 있다면
git fetch --prune                         # 원격 브랜치 기록 정리
```

### 기억할 것
- **commit = 내 PC에 저장, push = GitHub에 업로드**
- `git branch -d`는 **로컬만** 삭제. GitHub 브랜치는 따로 삭제
  - 💡 Settings → General → **Automatically delete head branches**를 켜면 머지 시 자동 삭제
- 프롬프트 끝의 `( )`로 **현재 브랜치 확인**. `( )`가 없으면 Git 저장소 밖 (`cd board`)
- 머지할 때 그래프를 남기려면 로컬 머지 시 `--no-ff` 사용 (PR 머지는 자동으로 남음)
- 그래프 보기: IntelliJ `Alt + 9` → Log / `git log --oneline --graph --all` / GitHub Insights → Network (**하루 단위 갱신**, Private 저장소는 무료 계정에서 안 보임)
- 닫힌 PR은 **삭제할 수 없음** (작업 기록으로 남겨 둠)
- 문서는 `docs/` 폴더, 프로젝트 소개는 루트의 `README.md`

---

## 8. 겪은 문제와 해결

| 문제 | 원인 | 해결 |
|---|---|---|
| `fatal: not a git repository` | Git 저장소 밖(`study`)에서 실행 | `cd /c/bokyeong/study/board` |
| `application.properties`가 계속 커밋됨 | 이미 커밋된 파일 + `skip-worktree`는 저장소에서 빼 주지 않음 | `.gitignore` 등록 + `git rm --cached` |
| `sparse-checkout` 오류로 커밋/삭제 실패 | `skip-worktree` 설정이 남아 있음 | `git update-index --no-skip-worktree` → `git rm --cached -f --sparse` |
| `check-ignore`가 아무것도 출력하지 않음 | Git에 이미 올라간 파일은 `.gitignore` 검사 대상이 아님 | 먼저 `git rm --cached` |
| PR에 `Can't automatically merge` | 로컬에서는 해결했지만 push를 안 함 (`ahead by 5 commits`) | `git push` 후 PR 새로고침 |
| 브랜치를 지웠는데 GitHub에 남음 | 로컬 삭제와 원격 삭제는 별개 | `git push origin --delete 브랜치명` |
| 500 `No setter found for the keyProperty 'id'` | `keyProperty`에 VO에 없는 이름 사용 | `keyProperty="boardId"` |
| 등록 응답이 항상 `1` | Mapper 반환값(처리 건수)을 그대로 반환 | `return boardVO.getBoardId();` |
| Controller 주소 404 | `@GetMapping("/api/boards/{id}")`로 주소 중복 | `@GetMapping("/{id}")` |
| `getElementById('#id')`가 `null` | `getElementById`에는 `#` 불필요 | `getElementById('id')` 또는 `querySelector('#id')` |
| 앱에서 삭제했는데 DBeaver에는 그대로 | DBeaver 수동 커밋 모드에서 열린 트랜잭션이 예전 데이터를 보여 줌 | DBeaver에서 `COMMIT;` 후 재조회, Auto-Commit 모드로 변경 |

> 💡 **긴 오류 읽는 법**: 맨 아래의 `Caused by:`부터 보면 진짜 원인이 있습니다.

---

## 9. 개념 정리

### JSON
- **정해진 규칙으로 적은 글자(텍스트)**. JS와 Java가 데이터를 주고받는 공통 형식
- 네트워크로는 글자만 보낼 수 있으므로 **번역**이 필요함

| 함수 | 방향 |
|---|---|
| `JSON.stringify(객체)` | JS 객체 → JSON 글자 (보낼 때) |
| `JSON.parse(글자)` | JSON 글자 → JS 객체 (받을 때) |
| `res.json()` | 응답 내용물에 `JSON.parse`를 해 줌 |
| Spring (Jackson) | JSON 글자 ↔ VO 자동 번역 |

- `Content-Type: application/json` = "이 글자는 JSON 규칙으로 적혀 있음"이라는 표시
- 다른 방식: 서버가 HTML을 완성해서 보내는 방식(JSP, Thymeleaf). 화면과 API를 분리할 때 JSON을 씀

### fetch
```javascript
async function 함수() {
    try {
        const res = await fetch(주소, { method, headers, body });  // ① 요청
        if (!res.ok) throw new Error('서버 오류: ' + res.status);   // ② 성공 코드 확인
        const data = await res.json();                              // ③ 내용물 꺼내기
        // ④ 화면 반영
    } catch (e) {
        // ⑤ 연결 실패 + ②의 오류 처리
    }
}
```
- `body`에는 **문자열만** 넣을 수 있음 → `JSON.stringify()`
- 내용물(`json()`/`text()`)은 **한 번만** 꺼낼 수 있음
- ⚠️ **404, 500도 `catch`로 가지 않음** → `res.ok` 확인 필수
- axios: fetch를 편하게 감싼 라이브러리 (JSON 자동 변환, 오류 코드 자동 `catch`)

### 동기와 비동기
| | 동기 | 비동기 |
|---|---|---|
| 방식 | 끝날 때까지 기다림 | 맡겨 두고 다음 일 |
| 비유 | 계산대 앞에서 대기 | 진동벨 |
| 예 | 일반 코드, `alert()`, `confirm()` | `fetch`, `setTimeout` |

- 브라우저 JS는 **일꾼이 1명**(싱글 스레드) → 기다리면 화면이 멈추므로 비동기를 씀
- **Promise** = 진동벨(나중에 결과를 주겠다는 약속표), **`await`** = 벨이 울릴 때까지 이 함수만 기다리기 (`async` 함수 안에서만 사용)
- `fetch`는 **바로 출발**하고, `.then` 안의 코드만 **나중에** 실행됨. 응답이 아무리 빨라도 지금 실행 중인 코드가 다 끝난 뒤 처리됨 (이벤트 루프)
- Spring 서버는 요청마다 일꾼(스레드)을 따로 배정하고, 각 요청 안에서는 **동기**로 처리

### Vue와의 관계
- 지금 직접 한 일(`createElement`, `appendChild`, `textContent`, `.value`)을 Vue가 대신 해 줌

| 순수 JS | Vue |
|---|---|
| `forEach` + `createElement` | `v-for` |
| `textContent = 값` | `{{ 값 }}` |
| `input.value` 읽기/쓰기 | `v-model` |
| `addEventListener('click', fn)` | `@click="fn"` |
| 데이터가 바뀌면 다시 그리기 | 데이터만 바꾸면 자동 갱신 |

- PrimeVue = Vue용 완성 화면 부품 (DataTable, Button 등)

### 그 밖의 개념
- **REST API**: 같은 주소에 GET/POST/PUT/DELETE로 기능 구분
- **변수 범위(scope)**: 함수 안 변수는 그 함수 안에서만 사용 가능. 함께 쓸 값은 파일 맨 위에
- **early return**: 안 되는 경우를 먼저 `return`으로 걸러서 `else`와 들여쓰기를 줄이는 방식
- **삼항 연산자**: `조건 ? A : B` (짧은 if-else)
- **XSS 방지**: 사용자 입력값은 `innerHTML` 대신 `textContent`로 넣기
- **물리 삭제 vs 논리 삭제**: 공공기관에서는 `DEL_YN = 'Y'`처럼 표시만 하는 논리 삭제를 많이 씀 (복구, 감사 기록)
- **트랜잭션 격리**: 커밋 전 데이터는 실행한 곳에서만 보이고, 열린 트랜잭션은 시작 시점의 데이터를 계속 봄

---

## 10. 다음 할 일 (9단계)
- [ ] 입력 검증 강화 (제목 100자 제한 등, JS와 서버 양쪽에서)
- [ ] 페이징 (`LIMIT`, `OFFSET`)
- [ ] 검색 (제목/작성자 `LIKE`, MyBatis `<if>` 동적 쿼리)
- [ ] (도전) 논리 삭제로 바꿔 보기
- [ ] (도전) 화면을 Vue로 바꿔 보기
- [ ] `README.md` 작성 및 `docs/` 링크 정리
