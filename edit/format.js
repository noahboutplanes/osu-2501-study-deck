// Shared by the editor (edit.html) and any script that rewrites the content files.
// A content file is: comment lines, one assignment line ending in "=", then JSON, then ";".
// The JSON is spread over lines down to `depth` levels so GitHub diffs stay readable.
(function (root) {
  function fmt(v, lvl, depth) {
    const box = v && typeof v === "object";
    if (!box || lvl >= depth) return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return v.length ? "[\n" + v.map(x => fmt(x, lvl + 1, depth)).join(",\n") + "\n]" : "[]";
    const e = Object.entries(v).filter(([, x]) => x !== undefined);
    return e.length ? "{\n" + e.map(([k, x]) => JSON.stringify(k) + ":" + fmt(x, lvl + 1, depth)).join(",\n") + "\n}" : "{}";
  }
  function stringify(prefix, value, depth) {
    return prefix.replace(/\s+$/, "") + "\n" + fmt(value, 0, depth) + ";\n";
  }
  function parse(text) {
    const i = text.search(/^[\[{]/m);
    if (i < 0) throw new Error("No data found in file");
    return { prefix: text.slice(0, i).replace(/\s+$/, ""), data: JSON.parse(text.slice(i).trim().replace(/;$/, "")) };
  }
  root.ContentFormat = { stringify, parse };
})(typeof module !== "undefined" ? module.exports : window);
