import {
	extractAdenaFromSetValue1,
	getKstDateString,
	hasAdenaChanged,
	calculateHeldEarnedDelta
} from '$lib/utils/parseAdena';
import { parseSetValue } from '$lib/utils/parseSetValue';
import { isValidHeldAdena } from '$lib/utils/validAdena';

/** set_value_1 저장 후 보유아데나 증가분만 adena_daily 에 누적 */
export async function recordAdenaSnapshotFromSetValue1(supabase, email, setValue1Text) {
	if (!isValidHeldAdena(parseSetValue(setValue1Text).money)) {
		return { ok: true, inserted: false, skipped: 'invalid_held_adena' };
	}
	const adena = extractAdenaFromSetValue1(setValue1Text);

	const { data: prevRows, error: prevError } = await supabase
		.from('adena_snapshots')
		.select('storage_adena, held_adena, total_adena')
		.eq('email', email)
		.order('recorded_at', { ascending: false })
		.limit(2);

	if (prevError) {
		console.error('adena snapshot prev lookup error:', prevError);
		return { ok: false, error: prevError.message };
	}

	const rows = Array.isArray(prevRows) ? prevRows : [];
	const prev = rows[0] || null;
	const prev2 = rows[1] || null;

	if (!hasAdenaChanged(prev, adena)) {
		return { ok: true, inserted: false, adena };
	}

	const prevHeld = prev ? Number(prev.held_adena ?? 0) : null;
	const prev2Held = prev2 ? Number(prev2.held_adena ?? 0) : null;

	const { error: insertError } = await supabase.from('adena_snapshots').insert([
		{
			email,
			storage_adena: adena.storage,
			held_adena: adena.held,
			total_adena: adena.total
		}
	]);

	if (insertError) {
		console.error('adena snapshot insert error:', insertError);
		return { ok: false, error: insertError.message, adena };
	}

	const dailyResult = await incrementAdenaDailyForToday(
		supabase,
		email,
		adena.held,
		prevHeld,
		getKstDateString(),
		prev2Held
	);
	if (!dailyResult.ok) {
		return { ...dailyResult, adena };
	}

	return { ok: true, inserted: true, adena, daily: dailyResult.summary };
}

/**
 * 보유 아데나 증가분만 당일 earned_total 에 누적
 * - 기록이 없으면 기준점만 잡고 획득 0
 * - 이후(날짜가 바뀌어도) max(0, 이번 - 직전) 만 오늘 획득에 합산
 * - 직전보다 10만 이상 뛰면 획득에 더하지 않고 기준만 갱신
 * - 직전 감소 후 그 이전 높은 값 근처로 돌아오면 복구로 보고 획득 0
 */
export async function incrementAdenaDailyForToday(
	supabase,
	email,
	newHeld,
	prevHeld,
	statDate = getKstDateString(),
	prev2Held = null
) {
	const held = Number(newHeld) || 0;
	const delta = calculateHeldEarnedDelta(prev2Held, prevHeld, held);

	const { data: existing, error: fetchError } = await supabase
		.from('adena_daily')
		.select('earned_total, start_total, end_total, max_total, snapshot_count')
		.eq('email', email)
		.eq('stat_date', statDate)
		.maybeSingle();

	if (fetchError) {
		console.error('adena daily fetch error:', fetchError);
		return { ok: false, error: fetchError.message };
	}

	const summary = existing
		? {
				start_total: existing.start_total ?? 0,
				end_total: held,
				max_total: Math.max(Number(existing.max_total) || 0, held),
				earned_total: (Number(existing.earned_total) || 0) + delta,
				snapshot_count: (Number(existing.snapshot_count) || 0) + 1
			}
		: {
				start_total: held,
				end_total: held,
				max_total: held,
				earned_total: delta,
				snapshot_count: 1
			};

	const { error: upsertError } = await supabase.from('adena_daily').upsert(
		{
			email,
			stat_date: statDate,
			earned_total: summary.earned_total,
			start_total: summary.start_total,
			end_total: summary.end_total,
			max_total: summary.max_total,
			snapshot_count: summary.snapshot_count,
			updated_at: new Date().toISOString()
		},
		{ onConflict: 'email,stat_date' }
	);

	if (upsertError) {
		console.error('adena daily upsert error:', upsertError);
		return { ok: false, error: upsertError.message };
	}

	return { ok: true, summary };
}
