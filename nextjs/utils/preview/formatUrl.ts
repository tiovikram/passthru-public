export function formatUrl(url: string) {
	if (url.startsWith("http") || url.startsWith("https")) {
		return url.split("://")[1];
	} else {
		return url.split("/")[0];
	}
}
