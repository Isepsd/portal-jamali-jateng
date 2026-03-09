export function cdnUrl(str?: string, isFolder: boolean = false) {
  const appAlias = process.env.APP_ALIAS || "";

  if (!str) {
    // folder -> arahkan ke root media
    return `/media/${appAlias}`;
  }

  let cleanPath = str.replace(`/${appAlias}/`, "");

  if (isFolder) {
    // pastikan folder selalu diakhiri "/"
    return `/media/${cleanPath}/`;
  }

  // default file
  return `/media/${cleanPath}`;
}
