<script>
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import ManualImage from '$lib/components/ManualImage.svelte';
	const contents = [ ['start', '시작 전 확인'], ['account', '계정 관련'], ['program', '프로그램 관련'], ['character', '캐릭터 관련'], ['mage', '마법사 세팅'], ['range', '사냥·공격 범위'] ];
</script>

<svelte:head><title>사용 설명서 · 리니지 클래식</title><meta name="description" content="프로그램 시작 전 확인사항과 계정, 프로그램 설정, 캐릭터 사용 안내" /></svelte:head>

<div class="guide" id="top">
	<aside>
		<nav aria-label="설명서 목차">
			<p class="toc-title">목차</p>
			{#each contents as [id, label]}<a href={`#${id}`}>{label}</a>{/each}
		</nav>
	</aside>
	<div class="guide-body">
		<header class="page-heading"><div><p class="eyebrow">USER GUIDE</p><h1>사용 설명서</h1><p class="intro">처음 사용하기 전, 아래 순서대로 확인해 주세요.</p></div><ThemeToggle /></header>
		<section id="start" class="start-section" aria-labelledby="start-heading">
			<h2 id="start-heading" class="small-heading">시작 전 확인</h2>
			<div class="quick-grid">
				<a href="#repeater" class="quick-card blue"><span>01 · 실행 준비</span><strong>리피터 실행 확인</strong><p>사용 중에는 항상 켜 두세요.</p></a>
				<a href="#shortcuts" class="quick-card mint"><span>02 · 실행과 중지</span><strong><kbd>PgUp</kbd> 시작 <kbd>PgDn</kbd> 중지</strong><p>키보드 방향키 위쪽에 있습니다.</p></a>
				<a href="#character" class="quick-card violet"><span>03 · 필수 스킬</span><strong>F12 큐어포이즌</strong><p>F2 퀵슬롯에 장착해 주세요.</p></a>
			</div>
		</section>
		<section id="account" class="section violet" aria-labelledby="account-heading">
			<h2 id="account-heading"><span class="section-number">01</span> 계정 관련</h2>
			<div class="account-grid">
				<div><h3>명의당 최대 8개 계정 사용 권장</h3><p>10개 계정으로는 테스트하지 않았습니다.</p></div>
				<div class="notice"><h3>이용권 결제 시 주의</h3><p>되도록 각 계정의 명의자를 통해 카카오페이, 토스 등으로 결제해 주세요.</p><p><strong>한 명의로 여러 계정을 결제하지 않는 것을 권장합니다.</strong></p><p class="muted">계정 보호조치와 관련한 운영 경험에 따른 권장사항입니다.</p></div>
			</div>
		</section>
		<section id="program" class="section blue" aria-labelledby="program-heading">
			<h2 id="program-heading"><span class="section-number">02</span> 프로그램 관련</h2>
			<article><h3>기본 설정 유지</h3><p>처음 세팅해 드린 설정은 최대한 수정하지 않고 사용해 보는 것을 추천합니다.</p><p>상점 판매 리스트와 보관 리스트 등은 자유롭게 수정해도 됩니다.</p><p class="caution">혈맹 창고 보관은 가급적 사용하지 않는 것을 권장합니다.</p>
				<div class="image-grid"><ManualImage file="item-sale-b79c7022.png" caption="상점 판매 리스트 설정" /><ManualImage file="item-storage-d883aa93.png" caption="혈맹·개인 창고 보관 리스트 설정" /></div>
			</article>
			<article id="repeater"><h3>리피터는 항상 실행 상태로 유지</h3><p>키보드·마우스 리피터 프로그램은 프로그램 사용 중 항상 실행되어 있어야 합니다.</p>
				<div class="image-grid"><ManualImage file="repeater-executable-2ea305a6.png" caption="리피터 실행 파일 · REPEATER - RX.exe" /><ManualImage file="repeater-running-ca36864c.png" caption="리피터 실행 화면" /></div>
			</article>
			<article id="shortcuts" class="shortcut-row"><div><h3>실행·중지 단축키</h3><p>키보드 방향키 위쪽의 키를 사용합니다.</p></div><div class="keys"><span><kbd>PgUp</kbd> 실행</span><span><kbd>PgDn</kbd> 중지</span></div></article>
			<article class="instruction-row"><div><h3>맵 전체를 사냥 범위로 설정</h3><p>사냥 설정에서 맵 전체를 사용하려면 <strong class="inline-value">999</strong>를 입력해 주세요.</p></div><ManualImage file="hunting-range-999-12f26121.png" caption="사냥 범위에 999 입력" /></article>
			<article class="instruction-row"><div><h3>자세한 설정 설명 확인</h3><p>프로그램 <strong>1번 탭의 [설명] 버튼</strong>을 누르면 더 자세한 내용을 확인할 수 있습니다.</p></div><ManualImage file="help-button-ea249a27.png" caption="프로그램 1번 탭 · 설명 버튼 위치" /></article>
		</section>
		<section id="character" class="section mint" aria-labelledby="character-heading">
			<h2 id="character-heading"><span class="section-number">03</span> 캐릭터 관련</h2>
			<div class="instruction-row"><div><h3>큐어포이즌 필수 장착</h3><div class="skill-line"><kbd>F2</kbd> 퀵슬롯 <span>→</span> <kbd>F12</kbd></div><p>F2 퀵슬롯의 F12 위치에 <strong>큐어포이즌 스킬을 반드시 장착</strong>해 주세요.</p></div><ManualImage file="quickslot-cure-poison-e3087e7c.png" caption="F2 퀵슬롯 · F12 큐어포이즌" /></div>
			<div class="level-note">큐어포이즌을 배우는 <strong>16레벨까지는 ATS로 레벨업</strong>하는 것을 추천합니다.</div>
		</section>
		<section id="mage" class="section violet" aria-labelledby="mage-heading">
			<h2 id="mage-heading"><span class="section-number">04</span> 마법사 헤이스트 세팅 팁</h2>
			<article class="instruction-row">
				<div>
					<h3>사용 설명</h3>
					<p><strong>수정 지팡이 + 메디테이션 스킬</strong>을 사용하면 3분에 한 번씩 헤이스트 6회를 사용할 수 있는 MP를 회복할 수 있습니다.</p>
					<p><strong>위즈 18 · 24레벨 기준</strong>, 마법사 세트 또는 낡은 정신의 벨트를 장착해야 마나가 240을 넘습니다.</p>
					<p>마법사는 <strong>24레벨에 헤이스트 마법</strong>을 배웁니다.</p>
				</div>
				<ManualImage file="mage-equipment-c08543e4.png" caption="마법사 장비 및 MP 세팅 예시" />
			</article>
			<article>
				<h3>레벨업 가이드 · 준비 장비</h3>
				<p><strong>6사활 + 방어구 4세트</strong></p>
				<p>육성 단계에서만 사용하므로 캐릭터끼리 돌려가며 사용하면 됩니다.</p>
			</article>
			<article>
				<h3>15레벨 전</h3>
				<ul class="guide-list">
					<li>일반 ATS 지역에서 빠르게 초반 레벨을 올립니다.</li>
					<li>헤이스트, 팟바람, 팟어스 등 각종 버프를 사용합니다.</li>
					<li>샤르나 변신 주문서 2~3장을 준비합니다. 전투 강화 주문서는 선택 사항입니다.</li>
				</ul>
				<p class="muted">처음부터 타락 ATS에서 시작해도 괜찮습니다.</p>
			</article>
			<article>
				<h3>15레벨 후</h3>
				<ol class="guide-list steps">
					<li>일반 변신 주문서를 사용해 오크 스카우터로 변신합니다.</li>
					<li>방어 스킬 2개와 공격 버프를 배웁니다.</li>
					<li>운용 중인 요정 캐릭터 몇 개를 잠시 데려와 파티를 맺고, 타락 ATS에서 파티 사냥을 합니다.</li>
					<li>마법사의 ATS 시간이 끝나도 다른 요정 캐릭터와 파티를 맺어 경험치를 얻습니다.</li>
				</ol>
			</article>
			<div class="notice mage-notice">
				<h3>육성 시 꼭 확인하세요</h3>
				<p>변신 주문서와 헤이스트를 사용하지 않으면 공격 속도가 느려 사냥 효율이 낮습니다.</p>
				<p><strong>24레벨이 되기 전에 마을 개인 상점에서 메디테이션과 헤이스트 스킬을 미리 구매해 주세요.</strong> 24레벨이 된 뒤 찾으면 매물이 없을 수 있습니다.</p>
			</div>
		</section>
		<section id="range" class="section blue" aria-labelledby="range-heading">
			<h2 id="range-heading"><span class="section-number">05</span> 사냥 범위·공격 범위 관련</h2>
			<article class="instruction-row">
				<div>
					<h3>사용 설명 · 범위 인식 방식</h3>
					<p>리니지 클래식의 바닥은 <strong>마름모 형태</strong>이며, 마름모 한 칸마다 하나의 좌표값을 가지고 있습니다.</p>
					<p>사냥 범위를 <strong>5칸</strong>으로 지정하면 캐릭터를 기준으로 가상의 원을 만들어, <strong>5칸 이내의 몬스터와 아이템만 인식</strong>합니다.</p>
				</div>
				<ManualImage file="hunting-range-example-65d536ee.png" caption="사냥 범위 이해를 돕는 예시 · 실제 인식 범위를 정확히 그린 원은 아닙니다" />
			</article>
			<article>
				<h3>화면 가장자리까지 인식하려면 · 10~15</h3>
				<p>화면에 보이는 왼쪽·오른쪽 끝과 위·아래 끝부분까지 사냥 범위로 포함하려면 <strong class="inline-value">10~15</strong>를 입력해 주세요.</p>
				<ul class="guide-list">
					<li><strong>10으로 설정:</strong> 원 형태로 인식하므로 화면의 각 모서리 부분은 인식 범위에서 제외될 수 있습니다.</li>
					<li><strong>15로 설정:</strong> 좌우와 위아래를 더 길게 인식하는 대신, 모서리까지 인식할 수 있습니다.</li>
				</ul>
			</article>
			<article>
				<h3>던전 내 모든 구역을 인식하려면 · 999</h3>
				<p>던전 내 모든 구역을 사냥 범위로 사용하려면 <strong class="inline-value">999</strong>를 입력해 두시면 됩니다.</p>
			</article>
			<div class="notice mage-notice">
				<h3>범위 계산 시 참고사항</h3>
				<p>프로그램에서는 거리가 정확히 1칸, 2칸과 같은 정수로만 계산되는 것이 아니라 <strong>1.5, 2.7 등의 값</strong>으로 계산되기도 합니다. 따라서 약간의 오차가 있을 수 있습니다.</p>
			</div>
		</section>
		<footer><a href="#top">처음으로 ↑</a></footer>
	</div>
</div>

<style>
	.guide { --guide-panel: #fff; --guide-card: #f8fafc; --guide-border: #dce2ea; --guide-text: #1e293b; --guide-muted: #64748b; --guide-image: #f1f5f9; --blue: #2563eb; --mint: #0f766e; --violet: #7c3aed; display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 28px; max-width: 1440px; margin: auto; color: var(--guide-text); }
	:global(html.dark) .guide { --guide-panel: #1f2937; --guide-card: #202731; --guide-border: #475569; --guide-text: #f3f4f6; --guide-muted: #a4b1c3; --guide-image: #18212e; --blue: #93c5fd; --mint: #5eead4; --violet: #c4b5fd; }
	.blue { --accent: var(--blue); } .mint { --accent: var(--mint); } .violet { --accent: var(--violet); }
	aside nav { position: sticky; top: 24px; padding: 18px 12px; border: 1px solid var(--guide-border); border-radius: 12px; background: var(--guide-panel); }
	.toc-title { font-weight: 700; margin: 0 10px 12px; }
	aside a { display: block; padding: 11px 10px; border-radius: 7px; font-size: 14px; }
	aside a:hover { background: var(--guide-image); color: var(--blue); }
	.guide-body { min-width: 0; }
	.page-heading { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin: 0 0 30px; flex-wrap: wrap; }
	.eyebrow { font-size: 11px; letter-spacing: .18em; font-weight: 700; color: var(--blue); }
	h1 { font-size: clamp(28px, 3vw, 38px); font-weight: 800; margin: 6px 0 10px; }
	.intro, p { line-height: 1.8; } .intro { color: var(--guide-muted); }
	.small-heading { font-size: 16px; font-weight: 700; margin-bottom: 12px; }
	.quick-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
	.quick-card { background: var(--guide-card); border: 1px solid var(--guide-border); border-top: 3px solid var(--accent); border-radius: 10px; padding: 18px; }
	.quick-card > span { display: block; color: var(--guide-muted); font-size: 12px; margin-bottom: 10px; }
	.quick-card strong { display: block; color: var(--accent); font-size: 17px; }
	.quick-card p { color: var(--guide-muted); font-size: 13px; margin-top: 8px; }
	.section { margin-top: 24px; padding: 26px; border: 1px solid var(--guide-border); background: var(--guide-panel); border-radius: 12px; }
	.section h2 { color: var(--accent) !important; display: flex; align-items: center; gap: 12px; font-size: 23px; font-weight: 750; margin-bottom: 24px; }
	.section-number { font-size: 14px; border: 1px solid var(--accent); border-radius: 8px; padding: 5px 9px; }
	h3 { font-weight: 700; font-size: 18px; margin-bottom: 8px; }
	article h3 { color: var(--accent) !important; }
	p + p { margin-top: 6px; }
	.account-grid, .image-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
	.notice { background: rgb(245 158 11 / .08); border: 1px solid rgb(245 158 11 / .5); border-radius: 10px; padding: 18px; }
	.notice h3, .caution { color: #b45309 !important; }
	:global(html.dark) .notice h3, :global(html.dark) .caution { color: #fcd34d !important; }
	.muted { color: var(--guide-muted); font-size: 12px; }
	article { background: var(--guide-card); padding: 22px; border: 1px solid var(--guide-border); border-radius: 10px; }
	article + article { margin-top: 18px; }
	.guide-list { margin: 12px 0; padding-left: 22px; list-style: disc; line-height: 1.8; }
	.guide-list.steps { list-style: decimal; }
	.guide-list li + li { margin-top: 8px; }
	.mage-notice { margin-top: 18px; }
	.image-grid { margin-top: 20px; align-items: start; }
	.instruction-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); align-items: center; gap: 24px; }
	.shortcut-row { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
	.keys, .skill-line { display: flex; align-items: center; flex-wrap: wrap; gap: 18px; }
	.keys span { display: flex; align-items: center; gap: 10px; }
	kbd { display: inline-block; background: var(--guide-image); border: 1px solid var(--guide-border); border-bottom-width: 3px; border-radius: 6px; padding: 3px 8px; font: inherit; font-weight: 700; color: var(--guide-text); }
	.inline-value { color: var(--blue); font-size: 20px; }
	.skill-line { margin: 16px 0; color: var(--mint); }
	.level-note { margin-top: 24px; padding: 16px 18px; border-left: 3px solid var(--mint); background: var(--guide-card); border-radius: 6px; line-height: 1.8; }
	footer { display: flex; justify-content: flex-end; margin-top: 24px; }
	footer a { border: 1px solid var(--guide-border); border-radius: 8px; padding: 10px 18px; background: var(--guide-panel); }
	section, article, #top { scroll-margin-top: 24px; }
	a:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; }
	@media(max-width: 1100px) { .guide { grid-template-columns: 150px minmax(0, 1fr); gap: 18px; } .quick-grid { grid-template-columns: 1fr; } .quick-card { padding: 16px; } .instruction-row { grid-template-columns: 1fr; } }
	@media(max-width: 767px) { .guide { display: block; } aside nav { position: static; display: flex; gap: 4px; flex-wrap: wrap; padding: 8px; margin-bottom: 24px; } .toc-title { display: none; } aside a { padding: 8px; font-size: 13px; } .section { padding: 18px; } .section h2 { font-size: 21px; } .account-grid, .image-grid { grid-template-columns: 1fr; } article { padding: 16px; } }
</style>
