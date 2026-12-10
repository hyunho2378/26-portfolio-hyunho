// 케이스 스터디가 있는 프로젝트. 이 폴더의 원고 파일(<id>.js)을 모두 읽는다. 없으면 기존 상세 화면을 쓴다.
const mods = import.meta.glob(['./*.js', '!./index.js'], { eager: true })
export const cases = Object.fromEntries(Object.values(mods).map((m) => [m.default.id, m.default]))
