import { deepStrictEqual } from "node:assert";
import { test } from "node:test";
import { getColumns } from "../columns";

test("the final cell ends at a closing pipe or the end of the row", () => {
  const columns = [
    { start: 0, end: 4 },
    { start: 4, end: 7 },
  ];
  deepStrictEqual(getColumns("| A | B"), columns);
  deepStrictEqual(getColumns("| A | B|"), columns);
  deepStrictEqual(getColumns("| A | B|  "), columns);
});

test("quoted rows keep UTF-16 offsets and escaped pipes in the cell", () => {
  deepStrictEqual(getColumns("> | 🌍 | 中\\|文"), [
    { start: 2, end: 7 },
    { start: 7, end: 13 },
  ]);
});

test("empty cells and escaped backslashes preserve column indices", () => {
  deepStrictEqual(getColumns("|a||b\\\\|c\\"), [
    { start: 0, end: 2 },
    { start: 2, end: 3 },
    { start: 3, end: 7 },
    { start: 7, end: 10 },
  ]);
});