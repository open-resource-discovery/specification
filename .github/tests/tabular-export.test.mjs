import assert from "node:assert/strict";
import { test } from "node:test";
import ExcelJS from "exceljs";

test("the generated ORD configuration workbook preserves property types and required flags", async () => {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile("static/spec-v1/interfaces/Configuration.xlsx");

  assert.deepEqual(
    workbook.worksheets.map((sheet) => sheet.name),
    ["Sheet 1"],
  );
  const [header, ...rows] = workbook.worksheets[0]
    .getSheetValues()
    .slice(1)
    .map((row) => row.slice(1));
  assert.deepEqual(header, ["Entity Name", "Property Name", "Mandatory", "Property Type"]);

  assert.deepEqual(
    rows.find(([entity, name]) => entity === "Ord V1 Document Description" && name === "url"),
    ["Ord V1 Document Description", "url", true, "string"],
  );
  assert.deepEqual(
    rows.find(([entity, name]) => entity === "Ord V1 Support" && name === "documents"),
    ["Ord V1 Support", "documents", false, "array<V1DocumentDescription>"],
  );
});
