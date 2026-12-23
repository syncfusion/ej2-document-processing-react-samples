"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormatCells = exports.generateFormatCells = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_xlsx_1 = require("@syncfusion/ej2-xlsx");
var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function solidFill(rgb) {
    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };
}
function downloadBytes(bytes, fileName) {
    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}
/* ----------------------------- Format Cells ------------------------------ */
var EMPLOYEE_IMAGE_URL = 'https://document.syncfusion.com/content/excel-resources/EMPID1.png';
function generateFormatCells() {
    return __awaiter(this, void 0, void 0, function () {
        var response, imageBytes, _a, accent, reportFill, noteFill, mediumEdge, boxMedium, workbook, sheet, row, column, row, column, titleFont, labels, values, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, fetch(EMPLOYEE_IMAGE_URL, { cache: 'no-cache' })];
                case 1:
                    response = _c.sent();
                    if (!response.ok) {
                        throw new Error("Failed to load employee image: ".concat(response.status, " ").concat(response.statusText));
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2:
                    imageBytes = new (_a.apply(Uint8Array, [void 0, _c.sent()]))();
                    accent = '395D94';
                    reportFill = 'C6D7EF';
                    noteFill = 'E7EBF7';
                    mediumEdge = function () { return ({ style: ej2_xlsx_1.BorderStyle.Medium, color: { rgb: '000000' } }); };
                    boxMedium = function () { return ({ left: mediumEdge(), right: mediumEdge(), top: mediumEdge(), bottom: mediumEdge() }); };
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    sheet.isGridLinesVisible = false;
                    sheet.setColumnWidth(1, 2.29);
                    sheet.setColumnWidth(2, 1);
                    sheet.setColumnWidth(3, 1);
                    sheet.setColumnWidth(4, 15);
                    sheet.setColumnWidth(5, 5);
                    sheet.setColumnWidth(8, 25);
                    sheet.setColumnWidth(10, 2.29);
                    sheet.setRowHeight(3, 30);
                    sheet.setRowHeight(27, 66);
                    for (row = 9; row <= 29; row++) {
                        for (column = 2; column <= 9; column++) {
                            sheet.cell(row, column).style = { fill: solidFill(reportFill) };
                        }
                    }
                    for (row = 7; row <= 30; row++) {
                        sheet.cell(row, 1).style = { fill: solidFill(accent) };
                        sheet.cell(row, 10).style = { fill: solidFill(accent) };
                    }
                    for (column = 1; column <= 10; column++) {
                        sheet.cell(30, column).style = { fill: solidFill(accent) };
                    }
                    // Title with rich text formatting.
                    sheet.range('D3:F3').merge();
                    sheet.cell('D3').text = 'Employee Report';
                    sheet.cell('D3').style = {
                        alignment: { horizontal: 'center', vertical: 'center' },
                        font: { name: 'Arial', bold: true, italic: true, size: 16, color: { rgb: '822E1B' }, underline: 'double' }
                    };
                    titleFont = workbook.createFont();
                    titleFont.name = 'Arial';
                    titleFont.size = 16;
                    titleFont.bold = true;
                    titleFont.italic = true;
                    titleFont.color = { rgb: '822E1B' };
                    titleFont.underline = 'double';
                    sheet.cell('D3').richText.characters(0, 14).font = titleFont;
                    // Employee name banner.
                    sheet.range('B7:J8').merge();
                    sheet.cell('B7').text = 'Antony Jose';
                    sheet.cell('B7').style = {
                        font: { name: 'Arial', size: 12, bold: true, color: { rgb: 'FFFFFF' } },
                        fill: solidFill(accent),
                        alignment: { horizontal: 'left', vertical: 'center', indent: 6, readingOrder: 1 }
                    };
                    // Employee photo.
                    sheet.range('C10:D17').merge();
                    sheet.addImage(imageBytes, 10, 3, 90, 120);
                    labels = ['Name', 'Title', 'Birth Date', 'Hire date', 'Home phone', 'Extension', 'Home address', 'Salary'];
                    values = ['Antony Jose', 'Sales Manager', '', '', '(206) 555-3412', '', '722 Moss Bay Blvd', ''];
                    labels.forEach(function (label, index) {
                        var row = 10 + index * 2;
                        sheet.cell(row, 6).text = label;
                        sheet.cell(row, 8).text = values[index];
                        sheet.cell(row, 6).style = {
                            font: { name: 'Arial', size: 10, bold: true, color: { rgb: '404040' } },
                            alignment: { horizontal: 'right', vertical: 'center' },
                            fill: solidFill(reportFill)
                        };
                        sheet.cell(row, 8).style = {
                            fill: solidFill(reportFill),
                            alignment: { horizontal: 'left', vertical: 'center' },
                            border: boxMedium()
                        };
                    });
                    sheet.cell('H20').number = 3355;
                    sheet.cell('H14').text = '03/08/1963';
                    sheet.cell('H16').text = '04/01/1992';
                    sheet.cell('H24').text = '$5,000';
                    // Wrapped biography text.
                    sheet.range('F27:H28').merge();
                    sheet.cell('F27').text = 'Antony Jose graduated from St. Andrews University, Scotland, with a BSC degree in 1976. Upon joining the company as a sales representative in 1992, he spent 6 months in an orientation program at the Seattle office and then returned to his permanent post in London. He was promoted to sales manager in March 1993.';
                    sheet.cell('F27').style = {
                        font: { name: 'Arial', size: 9, color: { rgb: '404040' } },
                        fill: solidFill(noteFill),
                        alignment: { horizontal: 'left', vertical: 'center', wrapText: true }
                    };
                    _b = downloadBytes;
                    return [4 /*yield*/, workbook.save()];
                case 3:
                    _b.apply(void 0, [_c.sent(), 'FormatCells.xlsx']);
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateFormatCells = generateFormatCells;
var FormatCells = /** @class */ (function (_super) {
    __extends(FormatCells, _super);
    function FormatCells() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { error: '' };
        _this.generate = function () {
            _this.setState({ error: '' });
            generateFormatCells().catch(function (error) {
                _this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
            });
        };
        return _this;
    }
    FormatCells.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Generate an Excel workbook that demonstrates rich text, number formats, alignment, merged cells, fonts, borders, fills, and text wrapping.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "formatcellsbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }),
                                            this.state.error ? React.createElement("span", { id: "formatcells-error", role: "alert", style: { color: '#a4262c', marginLeft: '12px' } }, this.state.error) : null)))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to format cells in an Excel workbook using the React XLSX library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "Create an employee report and apply rich-text formatting, date and currency number formats, text alignment, merged cells, font styles, borders, background colors, text direction, indentation, and wrapped text."),
                React.createElement("p", null, "The employee photo is embedded in the generated workbook."))));
    };
    return FormatCells;
}(sample_base_1.SampleBase));
exports.FormatCells = FormatCells;
exports.default = FormatCells;
