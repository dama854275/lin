<script>
	export let file;
	export let caption;
	let dialog;
</script>

<figure>
	<button class="image-button" type="button" on:click={() => dialog.showModal()} aria-label={`${caption} 크게 보기`}>
		<img src={`/images/manual/${file}`} alt={caption} loading="lazy" />
	</button>
	<figcaption>{caption} <span>· 클릭하여 크게 보기</span></figcaption>
</figure>
<dialog bind:this={dialog} aria-label={caption}>
	<div class="dialog-heading"><strong>{caption}</strong><button type="button" on:click={() => dialog.close()}>닫기 ×</button></div>
	<img src={`/images/manual/${file}`} alt={caption} />
</dialog>

<style>
	figure { margin: 0; min-width: 0; }
	.image-button { display: flex; justify-content: center; align-items: center; width: 100%; padding: 20px; border: 1px solid var(--guide-border); border-radius: 10px; background: var(--guide-image); cursor: zoom-in; }
	img { display: block; width: auto; max-width: 100%; height: auto; }
	figcaption { margin-top: 9px; color: var(--guide-muted); font-size: 12px; text-align: center; line-height: 1.6; }
	figcaption span { white-space: nowrap; }
	dialog { width: max-content; max-width: calc(100vw - 32px); max-height: 90vh; padding: 20px; border: 1px solid var(--guide-border); border-radius: 12px; background: var(--guide-panel); color: var(--guide-text); }
	dialog::backdrop { background: rgb(0 0 0 / .7); }
	dialog img { margin: 20px auto 0; max-height: 70vh; object-fit: contain; }
	.dialog-heading { display: flex; align-items: center; justify-content: space-between; gap: 30px; }
	.dialog-heading button { padding: 6px 10px; border: 1px solid var(--guide-border); border-radius: 6px; }
	button:focus-visible { outline: 2px solid #60a5fa; outline-offset: 4px; }
</style>
