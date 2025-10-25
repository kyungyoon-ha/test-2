# Claude Proxy on Vercel

Vercel 서버리스 함수로 Anthropic(Claude) API를 프록시합니다. 프론트는 동일 도메인에서 정적으로 서빙되므로 CORS 문제가 없습니다.

## 파일 구조
```
/api/claude.js     # Vercel Serverless Function (Node)
/public/index.html # 프론트(정적)
vercel.json        # 빌드/라우팅 설정
```

## 배포 방법
1) 새 프로젝트 생성
   - 이 폴더 그대로 깃 저장소에 푸시하거나, Vercel에 직접 업로드

2) Vercel 환경변수 추가
   - `ANTHROPIC_API_KEY` 에 Claude API 키 입력 (Project Settings → Environment Variables)

3) 배포
   - Vercel 대시보드에서 Deploy 클릭
   - 배포 완료 후 도메인 접속 → `/`에서 프론트, `/api/claude`는 서버리스

## 로컬 테스트 (Vercel CLI)
```bash
npm i -g vercel
vercel dev
# http://localhost:3000 접속
```

## 보안 주의
- 절대 프론트 코드에 API 키를 넣지 마세요.
- 필요 시, 라우팅/도메인 별 CORS 제한은 서버 함수에서 Origin 검사로 세분화할 수 있습니다.
