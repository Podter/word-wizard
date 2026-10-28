<script lang="ts">
	import QRCode from 'qrcode';

	interface Props {
		url: string;
	}

	const { url }: Props = $props();

	let qrCodeDataUrl = $state('');
	$effect(() => {
		QRCode.toDataURL(url, { margin: 2, width: 96 }).then((dataUrl) => (qrCodeDataUrl = dataUrl));
	});
</script>

<img src={qrCodeDataUrl} alt="QR code" class="aspect-square" />
