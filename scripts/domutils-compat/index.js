// css-select and cheerio-select still use the node predicates dropped in domutils 4.
// Remove this development-only adapter once both consumers support v4 directly.
export { hasChildren, isCDATA, isComment, isDocument, isTag, isText } from "domhandler";
export * from "domutils";
