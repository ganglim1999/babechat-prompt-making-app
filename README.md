# 바베챗 프롬프트 메이커

바베챗 캐릭터 제작 화면에 붙여넣을 문장을 선택 + 짧은 입력으로 조립해 주는 웹앱(PWA)입니다. AI 호출 없음, 서버·로그인 없음, 데이터는 폰 안에만 저장됩니다.

## 파일 6개 (폴더 없이 저장소 맨 위에)
index.html / manifest.webmanifest / sw.js / icon-192.png / icon-512.png / README.md

## GitHub Pages로 올리기
1. GitHub에서 **새 저장소**(Public)를 만듭니다. 이미 다른 웹앱(index.html)이 올라간 저장소에 올리면 파일이 덮어써지니 꼭 새로 만드세요.
2. Add file → Upload files에서 6개 파일을 모두 올리고 Commit.
3. Settings → Pages → Source: Deploy from a branch → Branch: main, Folder: / (root) → Save.
4. 1~2분 뒤 `https://내아이디.github.io/저장소이름/` 주소가 열립니다.

## 폰에 설치
- 안드로이드(크롬): 주소 접속 → 메뉴(⋮) → 앱 설치(홈 화면에 추가)
- 아이폰(사파리): 공유 버튼 → 홈 화면에 추가

한 번 열어 두면 오프라인에서도 입력·조립·복사·저장이 됩니다.

## 업데이트
파일을 새 버전으로 교체한 뒤 sw.js 맨 윗줄의 `bbc-v1`을 `bbc-v2`처럼 올려야 폰에 반영됩니다.

## 백업
보관함 탭 → JSON 내보내기. 브라우저 데이터를 지우면 저장된 캐릭터도 사라집니다.
