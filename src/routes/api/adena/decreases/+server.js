import { json } from '@sveltejs/kit';
import { supabaseServer } from '$lib/supabase/server.js';
import { getZGroupPrefix, isSameZGroup } from '$lib/utils/groupPrefix';
import { getKstRecentDateStrings, getKstDayBounds } from '$lib/utils/parseAdena';

export async function GET({ request, url }) {
	const headers = { 'Cache-Control': 'no-store' };
	const fail = (error, status) => json({ success: false, error }, { status, headers });
	try {
		const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
		if (!token) return fail('로그인이 필요합니다.', 401);
		const { data: auth, error: authError } = await supabaseServer.auth.getUser(token);
		if (authError || !auth?.user?.email) return fail('로그인이 필요합니다.', 401);
		const viewer = auth.user.email.trim().toLowerCase();
		const email = (url.searchParams.get('email') || '').trim().toLowerCase();
		if (!email) return fail('계정이 필요합니다.', 400);
		const { data: member, error: memberError } = await supabaseServer.from('user_info')
			.select('email, referrer_email').eq('email', email).maybeSingle();
		if (memberError) throw memberError;
		const allowed = member && (email === viewer || member.referrer_email?.toLowerCase() === viewer || isSameZGroup(email, getZGroupPrefix(viewer)));
		if (!allowed) return fail('조회 권한이 없습니다.', 403);
		const page = Math.max(0, Math.min(10000, Number(url.searchParams.get('page')) || 0));
		if (!Number.isInteger(page)) return fail('페이지가 올바르지 않습니다.', 400);
		const dates = getKstRecentDateStrings(30);
		const start = getKstDayBounds(dates[0]).start;
		const end = getKstDayBounds(dates[dates.length - 1]).end;
		const { data, error, count } = await supabaseServer.from('adena_decrease_events')
			.select('id, recorded_at, before_held, after_held, decrease_amount, before_storage, after_storage', { count: 'exact' })
			.eq('email', email).gte('recorded_at', start).lte('recorded_at', end)
			.order('recorded_at', { ascending: false }).order('id', { ascending: false }).range(page * 50, page * 50 + 49);
		if (error) throw error;
		const { data: total, error: sumError } = await supabaseServer.rpc('adena_decrease_sum', { p_email: email, p_start: start, p_end: end });
		if (sumError) throw sumError;
		return json({ success: true, rows: data, count, total, hasMore: (page + 1) * 50 < count }, { headers });
	} catch (error) {
		console.error('adena decreases:', error);
		return fail('감소 내역을 불러오지 못했습니다.', 500);
	}
}
