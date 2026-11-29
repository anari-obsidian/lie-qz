---
title: macOS 홈 디렉토리 설정 폴더와 AI 에이전트 규칙 정리
date: 2026-11-29
tags:
  - macos
  - dotfiles
  - yadm
  - ai-agent
  - antigravity
  - gemini
  - claude
  - codex
description: macOS 홈 디렉토리에 쌓이는 숨김 설정 폴더들의 성격과 Antigravity, Gemini CLI, Claude Code, Codex 규칙 파일(GEMINI.md, CLAUDE.md, AGENTS.md)의 구조 및 관리 원칙을 정리합니다.
draft: false
---

개발 도구와 AI 코딩 에이전트(Antigravity, Gemini CLI, Claude Code, Codex 등)를 함께 쓰다 보면 홈 디렉토리(`~`) 아래에 숨김 폴더가 빠르게 쌓인다. 시간이 지나면 어떤 폴더가 **보존해야 할 핵심 설정**이고, 어떤 폴더가 **지워도 재생성되는 캐시**인지 헷갈리기 쉽다.

나중에 헷갈리지 않도록 홈 디렉토리의 주요 폴더 성격과 핵심 규칙 파일 구조를 정리해 둔다.

---

## 1. 홈 디렉토리 폴더 4분류: 성격과 관리 기준

| 분류 | 대표 경로 | 성격 | 정리 가능 여부 |
| :--- | :--- | :--- | :--- |
| **시스템 · 인증** | `~/.ssh`, `~/.gitconfig`, `~/.zshrc`, `~/.gemini/oauth_creds.json` | 보안 키·쉘·계정 인증 | **삭제 금지** |
| **표준 설정 (XDG)** | `~/.config/` (`zed`, `gh`, `uv`, `git` 등) | 도구별 사용자 설정 | 설정 백업 후 관리 |
| **AI 에이전트** | `~/.gemini`, `~/.claude`, `~/.codex`, `~/.antigravity`, `~/.ollama` | 규칙 + 플러그인 + 대화·모델 데이터 | 규칙/인증 보존, `tmp`·`cache`·미사용 모델 정리 |
| **캐시 · 런타임** | `~/.cache/` (`uv`, `huggingface`, `lm-studio`), `~/.npm`, `~/.local/` | 다운로드 캐시·임시 바이너리 | **주기적 정리 대상** |

핵심 구분 기준은 단순하다. **사람이 직접 작성한 규칙·인증 파일**만 진짜 자산이고, 용량의 대부분(수십 GB)을 차지하는 모델·패키지 캐시·확장 프로그램은 언제든 다시 받을 수 있는 데이터다.

---

## 2. AI 에이전트 핵심 규칙 파일: `GEMINI.md` · `CLAUDE.md` · `AGENTS.md`

AI 도구마다 **행동 규칙(자연어 지침)**과 **도구 환경 설정(JSON/TOML)**이 분리되어 있다.

| 도구 | 전역 행동 규칙 | 프로젝트 규칙 | 도구 환경 설정 (테마·권한·플러그인) |
| :--- | :--- | :--- | :--- |
| **Gemini CLI (`gemini`)** | `~/.gemini/GEMINI.md` | 워크스페이스 `GEMINI.md` | `~/.gemini/settings.json` |
| **Antigravity 앱 / `agy`** | `~/.gemini/GEMINI.md` | `GEMINI.md` / `AGENTS.md` | `~/.gemini/config/config.json`<br>`~/.gemini/antigravity-cli/settings.json` |
| **Claude Code** | `~/.claude/CLAUDE.md` | 워크스페이스 `CLAUDE.md` | `~/.claude/settings.json`, `~/.claude.json` |
| **OpenAI Codex** | `~/.codex/AGENTS.md` | 워크스페이스 `AGENTS.md` | `~/.codex/config.toml` |

### 기억해 둘 포인트
- **`~/.gemini/GEMINI.md`는 공유된다**: Gemini CLI, Antigravity 앱, `agy` CLI 모두 이 파일 하나를 전역 규칙으로 읽는다. Antigravity에서는 수정 시 앱 재시작 없이 다음 턴부터 즉시 반영된다.
- **프로젝트 협업에는 `AGENTS.md`가 범용적이다**: 여러 AI 도구를 함께 쓰는 저장소라면 특정 벤더 이름 대신 프로젝트 루트에 `AGENTS.md`를 두는 편이 호환성이 높다.
- **전역 규칙은 짧고 범용적으로 유지한다**: 응답 언어, OS 환경(macOS/WSL), 선호 언어(Python), Git 커밋·rebase 규칙, Markdown 작성 규칙 정도만 두고, 특정 도메인 지침은 프로젝트 폴더나 스킬로 분리한다.

---

## 3. `~/.gemini` 내부 핵심 파일 성격

`~/.gemini` 안에는 메인 앱, CLI, 공유 설정이 함께 들어 있다.

- **`GEMINI.md`**: 전역 행동 규칙 (필수 보존)
- **`config/`**: Antigravity 앱과 `agy` CLI가 공유하는 플러그인·스킬·프로젝트 설정 (`config.json`은 수동 편집 대신 UI에서 관리)
- **`antigravity/` · `antigravity-cli/`**: 현재 실행 중인 대화 DB, MCP 스키마, 로그 등 활성 런타임
- **`oauth_creds.json` · `google_accounts.json`**: Google 계정 인증 정보 (삭제 금지)
- **`tmp/` · `*-backup/`**: 임시 파일 및 마이그레이션 잔여물 (주기적 정리 가능)

> [!tip]
> 플러그인은 디스크 용량보다 **매 대화에 주입되는 스킬·MCP 컨텍스트 부담**이 크므로, 쓰지 않는 플러그인은 비활성화해 두는 것이 체감 효과가 가장 크다.

---

## 4. 지속 가능한 홈 디렉토리 관리 원칙

1. **진짜 설정만 `yadm`으로 버전 관리**: `.zshrc`, `.gitconfig`, `GEMINI.md`, `CLAUDE.md`, `AGENTS.md`처럼 보존할 파일만 추적하고, macOS·WSL 차이가 있는 파일은 `##os.Darwin` / `##os.Linux`로 분기하면 나머지를 과감히 정리할 수 있다.
2. **XDG 환경변수 선언**: `~/.zshenv`나 `~/.zshrc`에 `XDG_CONFIG_HOME`, `XDG_CACHE_HOME`, `XDG_DATA_HOME`, `XDG_STATE_HOME`을 지정해 홈 루트 오염을 줄인다.
3. **월 1회 경량 정리 루틴**: `uv cache clean`, `npm cache clean`, `brew cleanup`, AI 도구 임시 폴더(`~/.gemini/tmp`, `~/.codex/.tmp`) 정리와 로컬 LLM 모델 점검을 정기적으로 수행한다.
