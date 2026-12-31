type Column = { start: number; end: number };

/** Return the UTF-16 ranges of cells in a pipe-prefixed Markdown row. */
export const getColumns = (line: string): Column[] => {
  const columns: Column[] = [];
  let start = line.indexOf("|");
  if (start === -1) {
    return columns;
  }

  // Each decoration includes its opening pipe, but not the next separator.
  for (let i = start + 1; i < line.length; i++) {
    if (line[i] === "\\") {
      i++;
    } else if (line[i] === "|") {
      columns.push({ start, end: i });
      start = i;
    }
  }

  // A closing pipe is optional. Padding after one is not another cell.
  if (line.slice(start + 1).trimEnd()) {
    columns.push({ start, end: line.length });
  }
  return columns;
};