<script>
	import { supabase } from '$lib/supabase/client';
	export let email = '';
	let rows = [];
	let total = 0;
	let count = 0;
	let page = 0;
	let hasMore = false;
	let loading = false;
	let error = '';
	let requestId = 0;
	const money = (n) => Number(n || 0).toLocaleString('ko-KR');
	const time = (value) => new Intl.DateTimeFormat('ko-KR', {
		timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
	}).format(new Date(value));
	async function load(target, nextPage = 0) {
		const id = ++requestId;
		loading = true;
		error = '';
		if (nextPage === 0) { rows = []; total = 0; count = 0; page = 0; hasMore = false; }
		try {
			const { data } = await supabase.auth.getSession();
			if (!data?.session?.access_token) throw new Error('로그인이 필요합니다.');
			const query = new URLSearchParams({ email: target, page: String(nextPage) });
			const res = await fetch(`/api/adena/decreases?${query}`, { headers: { Authorization: `Bearer ${data.session.access_token}` } });
			const body = await res.json();
			if (!res.ok || !body.success) throw new Error(body.error || '감소 내역 조회 실패');
			if (id !== requestId) return;
			rows = body.rows;
			total = body.total;
			count = body.count;
			hasMore = body.hasMore;
			page = nextPage;
		} catch (e) {
			if (id === requestId) error = e.message;
		} finally {
			if (id === requestId) loading = false;
		}
	}
	$: if (email) load(email);
</script>

<section class="min-w-0">
	<h4 class="text-base font-semibold text-gray-900 mb-3">감소 내역</h4>
	{#if loading}
		<p class="text-gray-500 text-sm py-6 text-center">불러오는 중...</p>
	{:else if error}
		<p class="text-red-600 text-sm py-4">{error}</p>
		<button class="text-sm text-blue-700 underline" on:click={() => load(email, page)}>다시 시도</button>
	{:else}
		<div class="mb-3 rounded-lg bg-red-50 border border-red-100 px-3 py-2.5">
			<p class="text-xs font-medium text-red-700">30일 감소 합계 · {count}건</p>
			<p class="text-lg font-bold text-red-700">-{money(total)}원</p>
		</div>
		<div class="space-y-2">
			{#each rows as row (row.id)}
				<div class="rounded-lg bg-slate-50 px-3 py-3">
					<div class="flex flex-wrap justify-between gap-2">
						<time class="text-sm text-gray-600" datetime={row.recorded_at}>{time(row.recorded_at)}</time>
						<strong class="text-sm text-red-600">-{money(row.decrease_amount)}원</strong>
					</div>
					<p class="text-xs text-gray-500 mt-1">{money(row.before_held)} → {money(row.after_held)}원</p>
				</div>
			{:else}
				<p class="text-sm text-gray-500 py-6 text-center">감소 내역이 없습니다.<br />( 10만 이상 감소분만 출력 )</p>
			{/each}
		</div>
		{#if page > 0 || hasMore}
			<div class="flex items-center justify-between mt-3 text-sm">
				<button disabled={page === 0} class="text-blue-700 disabled:opacity-40" on:click={() => load(email, page - 1)}>이전</button>
				<span class="text-gray-500">{page + 1} 페이지</span>
				<button disabled={!hasMore} class="text-blue-700 disabled:opacity-40" on:click={() => load(email, page + 1)}>다음</button>
			</div>
		{/if}
	{/if}
</section>
