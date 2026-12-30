/** 누락·음수·깨진 문자열을 0으로 간주하지 않는다. 실제 숫자 0은 유효하다. */
export function isValidHeldAdena(value) {
	if (value === null || value === undefined) return false;
	const text = String(value).trim();
	if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) return false;
	return Number.isSafeInteger(Number(text.replaceAll(',', '')));
}
