# 왕초보 게시판 예제 - 1일차 요약 (2026-12-07)

## 프로젝트 개요
- **목표**: Java + DB + JavaScript로 간단한 게시판(CRUD)을 만들어 보기
- **흐름**: 브라우저(JS) → Controller → Service → Mapper(SQL) → DB, 결과는 반대 방향으로 반환

## 개발 환경

| 항목 | 내용 |
|---|---|
| IDE | IntelliJ (프로젝트 경로: `C:\bokyeong\study\board`) |
| Backend | Spring Boot 4.0.x, Java 17, MyBatis 4.0.1, Lombok |
| DB | **MariaDB** (포트 `3307`, DB `board`, 계정 `study/study`) |
| DB 툴 | DBeaver |
| Frontend | HTML + JavaScript(fetch) |
| 패키지 | `com.ex.board` |

> 회사 Oracle(ORCL)과 분리하기 위해 MariaDB를 따로 설치해서 사용함. 3306 포트는 기존 DB가 사용 중이라 **3307**로 설치함.

---

## 진행 현황

| 단계 | 내용 | 상태 |
|---|---|---|
| 1 | DB 설치 (MariaDB) | ✅ |
| 2 | DB 및 계정 생성 | ✅ |
| 3 | 테이블과 테스트 데이터 생성 | ✅ |
| 4 | Spring Boot와 DB 연결 | ✅ |
| 5 | 목록 API (`/api/boards`) | ✅ |
| 6 | 목록 화면 (`list.html`) | ✅ |
| **7** | **상세 보기 + 조회수 증가** | ⏭ 다음 |
| 8 | 등록 / 수정 / 삭제 | |
| 9 | 입력 검증, 페이징, 검색 | |

---

## 설정 파일

### pom.xml 주요 의존성
- `spring-boot-starter-webmvc`
- `mybatis-spring-boot-starter` (4.0.1)
- `mariadb-java-client` (runtime)
- `lombok`
- `spring-boot-devtools`

### application.properties
```properties
spring.datasource.driver-class-name=org.mariadb.jdbc.Driver
spring.datasource.url=jdbc:mariadb://localhost:3307/board
spring.datasource.username=study
spring.datasource.password=study

mybatis.mapper-locations=classpath:mapper/*.xml
mybatis.configuration.map-underscore-to-camel-case=true
```

---

## DB

### 계정 생성 (root로 실행)
```sql
CREATE DATABASE board DEFAULT CHARACTER SET utf8mb4;
CREATE USER 'study'@'localhost' IDENTIFIED BY 'study';
GRANT ALL PRIVILEGES ON board.* TO 'study'@'localhost';
```

### 테이블 (study 계정으로 실행)
```sql
USE board;

CREATE TABLE TB_BOARD (
    BOARD_ID  BIGINT       AUTO_INCREMENT PRIMARY KEY,
    TITLE     VARCHAR(300) NOT NULL,
    CONTENT   TEXT,
    WRITER    VARCHAR(50)  NOT NULL,
    VIEW_CNT  INT          DEFAULT 0,
    REG_DT    DATETIME     DEFAULT CURRENT_TIMESTAMP,
    UPD_DT    DATETIME
);
```

### Oracle과 다른 점 (나중에 Oracle로 옮길 때 참고)

| Oracle | MariaDB |
|---|---|
| `VARCHAR2` | `VARCHAR` |
| `NUMBER` | `INT` / `BIGINT` |
| `CLOB` | `TEXT` |
| `SYSDATE` | `NOW()` / `CURRENT_TIMESTAMP` |
| `SEQUENCE` + `NEXTVAL` | `AUTO_INCREMENT` |

---

## 파일 구조

```
src/main
 ├─ java/com/ex/board
 │   ├─ BoardApplication.java
 │   ├─ controller/BoardController.java   ← 요청 받기 (접수 창구)
 │   ├─ service/BoardService.java         ← 업무 처리 (매니저)
 │   ├─ mapper/BoardMapper.java           ← SQL 실행 (창고 직원)
 │   └─ vo/BoardVO.java                   ← 데이터 그릇 (택배 상자)
 └─ resources
     ├─ application.properties
     ├─ mapper/BoardMapper.xml            ← 실제 SQL
     └─ static
         ├─ list.html                     ← 목록 화면
         └─ js/list.js                    ← fetch로 목록 불러오기
```

## 확인 주소
- 목록 API: http://localhost:8080/api/boards
- 목록 화면: http://localhost:8080/list.html

---

## 오늘 배운 핵심

1. **Controller → Service → Mapper → DB** 흐름
2. **XML `namespace`와 `id`** = Mapper 인터페이스의 경로와 메서드 이름
3. **`map-underscore-to-camel-case`**: `BOARD_ID`가 `boardId`로 자동 연결됨
4. **COMMIT**: DBeaver에서 INSERT한 뒤 커밋해야 Java에서 데이터가 보임
5. **`textContent` 사용**: 사용자 입력값을 화면에 넣을 때 XSS를 방지함
6. **`<th>`와 `<td>`의 개수·순서를 일치**시켜야 표가 맞음
7. **디버깅 순서**: F12 → Console(JS 오류) → Network(서버 응답)

## 오늘 겪은 문제와 해결

| 문제 | 원인 | 해결 |
|---|---|---|
| Maven 창이 안 보임 | `board`가 Maven 프로젝트로 인식되지 않음 | `pom.xml` 우클릭 → Add as Maven Project |
| pom.xml 정리 | SNAPSHOT 버전, DB 드라이버 누락 | 정식 버전으로 변경, 드라이버 추가 |
| 회사 Oracle 사용 여부 | 업무 DB와 섞일 우려 | MariaDB를 따로 설치 |
| H2 + DBeaver 접속 오류 (`90134`) | DBeaver의 H2 Embedded 연결 문제 | MariaDB로 변경 |
| `Table 'board.tb_board' doesn't exist` | 테이블이 board DB에 생성되지 않음 | `USE board;` 후 다시 생성 (여러 줄 실행은 `Alt + X`) |
| API 결과가 `[]` | INSERT 후 COMMIT 안 함 | `COMMIT;` 실행 또는 DBeaver를 Auto-Commit 모드로 변경 |

---

## GitHub 연결

### 저장소 정보

| 항목 | 내용 |
|---|---|
| GitHub 계정 | `dotol0321-dev` (연습용) |
| 저장소 | `board-study` (Private) |
| 원격 주소 | `https://dotol0321-dev@github.com/dotol0321-dev/board-study.git` |
| 로컬 폴더 | `C:\bokyeong\study\board` |

> 주소에 `dotol0321-dev@`를 넣어 두면, 이 저장소만 `-dev` 계정으로 로그인됩니다. 다른 계정과 로그인 정보가 섞이지 않습니다.

### 처음 연결할 때 한 순서
```bash
# (처음 한 번) 커밋에 표시될 이름과 이메일
git config --global user.name "dotol0321-dev"
git config --global user.email "이메일"

cd /c/bokyeong/study/board      # 경로 끝에 (main)이 보여야 함
git init
git add .
git commit -m "게시판 예제 1일차: 목록 API, 목록 화면"
git branch -M main
git remote add origin https://dotol0321-dev@github.com/dotol0321-dev/board-study.git
git push -u origin main         # 브라우저 로그인 → dotol0321-dev로 Authorize
```

> GitHub에서 저장소를 만들 때는 **README, .gitignore, license를 모두 끈 빈 저장소**로 만들어야 합니다.

### 매일 작업을 마칠 때
```bash
git add .
git commit -m "7단계: 상세 보기 구현"
git push
```
IntelliJ에서는 `Ctrl + K` → 메시지 입력 → **Commit and Push**로 할 수 있습니다.

### 자주 쓰는 확인 명령

| 명령 | 용도 |
|---|---|
| `git status` | 변경된 파일 확인 |
| `git log --oneline` | 커밋 목록 확인 |
| `git remote -v` | 연결된 원격 주소 확인 |
| `git remote set-url origin 새주소` | 원격 주소 변경 |
| `git config --global user.name` | 등록된 이름 확인 |

### 터미널 프롬프트 읽는 법
```
INDISYSTEM@INDI-SYSTEM MINGW64 /c/bokyeong/study/board (main)
 Windows 사용자 @ PC 이름   Git Bash   현재 폴더            브랜치
```
- `(main)`이 보이면 Git 저장소 안에 있는 것입니다. Git 명령은 **`board` 폴더 안에서** 실행합니다.

### 계정과 인증 정리

| | 회사 Git | 연습용 GitHub |
|---|---|---|
| 주소 형태 | `ssh://계정@서버/...` | `https://...` |
| 인증 방식 | **SSH 키** | 브라우저 로그인 |
| 인증 정보 위치 | `C:\Users\사용자\.ssh` 폴더 | Windows **자격 증명 관리자** |

- 두 방식은 인증 정보를 저장하는 곳이 달라서 **서로 영향을 주지 않습니다.**
- 회사 Git이 자격 증명 관리자에 안 보였던 이유는 SSH 방식이기 때문입니다.
- ⚠️ `.ssh` 폴더의 키 파일(`id_rsa`, `id_ed25519` 등)은 회사 Git 접속용이니 **지우거나 옮기지 말 것.**
- GitHub 계정은 `dotol0321`과 `dotol0321-dev` 두 개가 있습니다. 브라우저에서는 프로필 메뉴의 ⇄로 전환합니다.

### Git 연결 중 겪은 문제와 해결

| 문제 | 원인 | 해결 |
|---|---|---|
| `Repository not found` | GitHub에 저장소를 만들지 않았음 | `dotol0321-dev` 계정으로 `board-study` 저장소 생성 |
| 잘못된 아이디로 주소 등록 | `remote add` 때 오타 | `git remote set-url origin 올바른주소` |
| 저장소가 있는데도 `not found` | PC에 다른 계정 로그인 정보가 저장되어 있음 (Private 저장소는 권한이 없으면 not found로 표시) | 자격 증명 관리자에서 `git:https://github.com` 삭제, 주소에 `dotol0321-dev@` 추가 후 다시 push |

### 보안 주의
- `application.properties`의 DB 비밀번호(`study`)는 연습용이라 괜찮습니다.
- **회사 DB 주소나 실제 비밀번호는 절대 GitHub에 올리지 말 것.**
- `.gitignore` 덕분에 `target/`, `.idea/` 등은 자동으로 제외됩니다.

---

## 내일 할 일 (7단계: 상세 보기)
- [ ] Mapper: 상세 조회 `SELECT` + 조회수 증가 `UPDATE`
- [ ] Controller: `GET /api/boards/{id}`
- [ ] `detail.html` + `detail.js` (URL의 `?id=` 값 읽기)
- [ ] 목록에서 제목을 클릭하면 상세 화면으로 이동하는지 확인
- [ ] 작업을 마치면 `git add .` → `git commit -m "..."` → `git push`
