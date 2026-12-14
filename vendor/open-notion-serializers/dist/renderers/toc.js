function extractText(content = []) {
    return content
        .filter((n) => n.type === "text")
        .map((n) => n.text)
        .join("");
}
export function docToToc(doc) {
    const headings = doc.content.filter((node) => node.type === "heading");
    const root = [];
    const stack = [];
    for (const heading of headings) {
        const item = {
            id: heading.attrs.id,
            level: heading.attrs.level,
            text: extractText(heading.content),
            children: [],
        };
        while (stack.length && stack[stack.length - 1].level >= item.level) {
            stack.pop();
        }
        if (stack.length === 0) {
            root.push(item);
        }
        else {
            stack[stack.length - 1].children.push(item);
        }
        stack.push(item);
    }
    return root;
}
//# sourceMappingURL=toc.js.map