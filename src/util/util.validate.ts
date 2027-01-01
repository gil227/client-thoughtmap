export const utilValidateEmail = (email: string) => {
  if (email === "") return true;
  const emailReg = /^[A-Z0-9._+-]+@[A-Z0-9-]+(\.[A-Z0-9-]+)*\.[A-Z]{2,}$/i;
  return emailReg.test(email);
};

const PASSWORD_MIN_LENGTH = 8;
// 연속·반복으로 판단할 최소 길이 (12345 → 5, 1234 → 4)
const PASSWORD_PATTERN_LENGTH = 4;

// 같은 문자 반복(aaaa) 또는 1씩 증가/감소하는 문자 연속(1234, abcd, 4321)이 있는지 검사
const utilHasSequentialPattern = (password: string) => {
  const text = password.toLowerCase();
  let diff = 0; // 직전 문자와의 코드 차이
  let run = 1; // 같은 규칙으로 이어진 문자 수

  for (let i = 1; i < text.length; i++) {
    const nextDiff = text.charCodeAt(i) - text.charCodeAt(i - 1);
    const isPattern = nextDiff === 0 || nextDiff === 1 || nextDiff === -1;

    // 직전과 같은 규칙이면 이어가고, 아니면 현재 위치에서 다시 센다
    run = isPattern && nextDiff === diff ? run + 1 : isPattern ? 2 : 1;
    diff = isPattern ? nextDiff : 0;

    if (run >= PASSWORD_PATTERN_LENGTH) return true;
  }
  return false;
};

/**
 * 비밀번호 검증. 단계별로 검사해 처음 걸린 문구를 반환하고, 통과하면 빈 문자열을 반환한다.
 * 순서: 공백 → 허용 외 문자 → 길이 → 연속/반복 문자
 */
export const utilValidatePassword = (password: string) => {
  if (/\s/.test(password)) return "공백은 사용할 수 없습니다";
  // 공백 제외 ASCII 출력 문자(영문, 숫자, 특수문자) 외에는 불가 (한글 등)
  if (/[^\x21-\x7E]/.test(password)) {
    return "영문, 숫자, 특수문자만 사용할 수 있습니다";
  }
  if (password.length >= 1 && PASSWORD_MIN_LENGTH > password.length) {
    return `${PASSWORD_MIN_LENGTH}자 이상을 입력해 주세요`;
  }
  if (utilHasSequentialPattern(password)) {
    return "연속된 문자는 사용할 수 없습니다";
  }
  return "";
};
