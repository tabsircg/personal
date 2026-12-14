export const CDN = {
    twemoji: "https://cdn.jsdelivr.net/gh/jdecked/twemoji@latest/assets",
    notoAnimated: "https://fonts.gstatic.com/s/e/notoemoji/latest",
};
export const getEmojiUrl = (hexId, source) => {
    if (!hexId)
        return "";
    const lower = hexId.toLowerCase();
    const underscored = lower.replace(/-/g, "_");
    switch (source) {
        case "inline":
            return `${CDN.twemoji}/svg/${lower}.svg`;
        case "callout-icon":
            return `${CDN.notoAnimated}/${underscored}/512.webp`;
    }
};
//# sourceMappingURL=utils.js.map