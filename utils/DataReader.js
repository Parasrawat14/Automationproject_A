const fs = require("fs");
const { parse } = require("csv-parse/sync");
const XLSX = require("xlsx");

class DataProvider {
  // Reads a UTF-8 JSON file and returns its parsed value.
  static readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  // Reads a CSV file and returns its rows as objects using the first row as column names.
  static readCsv(filePath) {
    return parse(fs.readFileSync(filePath), {
      columns: true,
      skip_empty_lines: true,
    });
  }

  // Reads the first worksheet in an Excel file and returns its contents as row arrays.
  static readExcel(filePath) {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  }
}

module.exports = { DataProvider };
