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
exports.generateGettingStarted = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_xlsx_1 = require("@syncfusion/ej2-xlsx");
var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function downloadWorkbook(workbook, fileName) {
    workbook.save().then(function (bytes) {
        var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    });
}
function fetchBytes(url) {
    return __awaiter(this, void 0, void 0, function () {
        var response, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok)
                        throw new Error("Failed to load ".concat(url, ": ").concat(response.status, " ").concat(response.statusText));
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
            }
        });
    });
}
function fetchImageBytes(url) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, fetchBytes(url)];
        });
    });
}
function thinEdge() { return { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: 'B4C6E7' } }; }
function boxBorder() { return { left: thinEdge(), right: thinEdge(), top: thinEdge(), bottom: thinEdge() }; }
function generateGettingStarted() {
    return __awaiter(this, void 0, void 0, function () {
        var imageBytes, workbook, sheet, accent, lightBand, grayText, column, row, column, row, column, banded, column, days, column;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchImageBytes('https://document.syncfusion.com/content/excel-resources/AdventureCycle.jpg')];
                case 1:
                    imageBytes = _a.sent();
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    accent = '0070C0';
                    lightBand = 'DEEAF6';
                    grayText = '595959';
                    sheet.isGridLinesVisible = false;
                    for (column = 1; column <= 4; column++)
                        sheet.setColumnWidth(column, 30);
                    sheet.setRowHeight(2, 40);
                    sheet.setRowHeight(9, 24);
                    sheet.range('A2:D2').merge();
                    sheet.cell('A2').value = 'EXPENSE REPORT';
                    sheet.cell('A2').style = { font: { name: 'Verdana', bold: true, size: 28, color: { rgb: accent } }, alignment: { horizontal: 'center', vertical: 'center' } };
                    sheet.addImage(imageBytes, 4, 3, 223, 72);
                    sheet.cell('A4').value = 'Employee';
                    sheet.cell('B4').value = 'Roger Federer';
                    sheet.cell('A5').value = 'Department';
                    sheet.cell('B5').value = 'Administration';
                    for (row = 4; row <= 7; row++)
                        for (column = 1; column <= 2; column++)
                            sheet.cell(row, column).style = { font: { name: 'Verdana', bold: column === 1, size: 11, color: { rgb: column === 1 ? grayText : '404040' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: lightBand } }, alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
                    sheet.cell('A6').value = 'Week Ending';
                    sheet.cell('B6').dateTime = new Date(2012, 9, 20);
                    sheet.cell('B6').numberFormat = 'm/d/yyyy';
                    sheet.cell('A7').value = 'Mileage Rate';
                    sheet.cell('B7').number = 0.70;
                    sheet.cell('B7').numberFormat = '$#,##0.00';
                    for (row = 9; row <= 20; row++)
                        for (column = 1; column <= 4; column++) {
                            banded = row > 9 && (row - 9) % 2 === 0;
                            sheet.cell(row, column).style = { font: { name: 'Verdana', size: 11, color: { rgb: grayText } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: banded ? 'F2F7FC' : 'FFFFFF' } }, border: boxBorder(), alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
                        }
                    ['Expenses', 'Day 1', 'Day 2', 'Day 3'].forEach(function (value, index) { return sheet.cell(9, index + 1).value = value; });
                    for (column = 1; column <= 4; column++)
                        sheet.cell(9, column).style = { font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } }, border: boxBorder(), alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
                    ['Miles Driven', 'Miles Reimbursement', 'Parking and Tolls', 'Auto Rental', 'Lodging', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Others', 'Total'].forEach(function (value, index) { return sheet.cell(10 + index, 1).value = value; });
                    days = [[100, 0, 0, 0, 9, 12, 13, 9.5, 0], [145, 15, 0, 45, 9, 12, 15, 7, 0], [113, 17, 8, 45, 7, 11, 16, 7, 5]];
                    days.forEach(function (values, dayIndex) { var column = dayIndex + 2; var letter = String.fromCharCode(64 + column); sheet.cell(10, column).number = values[0]; sheet.cell(11, column).formula = "=(B7*".concat(letter, "10)"); for (var index = 1; index < values.length; index++)
                        sheet.cell(11 + index, column).number = values[index]; sheet.cell(20, column).formula = "=SUM(".concat(letter, "11:").concat(letter, "19)"); for (var row = 11; row <= 20; row++)
                        sheet.cell(row, column).numberFormat = '$#,##0.00'; });
                    for (column = 1; column <= 4; column++)
                        sheet.cell(20, column).style = { font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } }, border: { left: { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: accent } }, right: { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: accent } }, top: { style: ej2_xlsx_1.BorderStyle.Medium, color: { rgb: accent } }, bottom: { style: ej2_xlsx_1.BorderStyle.Medium, color: { rgb: accent } } }, alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
                    downloadWorkbook(workbook, 'GettingStarted.xlsx');
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateGettingStarted = generateGettingStarted;
var GettingStarted = /** @class */ (function (_super) {
    __extends(GettingStarted, _super);
    function GettingStarted() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void generateGettingStarted();
        };
        return _this;
    }
    GettingStarted.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view an expense report workbook generated by the React XLSX Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "gettingstartedbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates an expense report workbook from scratch using the React XLSX library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample shows how to create an Excel workbook, add worksheets, and fill cells with data and formulas. It also covers cell styling and saving the completed workbook as an XLSX file."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Create and edit Excel workbooks."),
                    React.createElement("li", null, "Add and manage worksheets."),
                    React.createElement("li", null, "Set cell values and formulas."),
                    React.createElement("li", null, "Apply styles to individual cells."),
                    React.createElement("li", null, "Save workbooks as XLSX files.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/overview" }, "Overview")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/worksheets" }, "Worksheets"))))));
    };
    return GettingStarted;
}(sample_base_1.SampleBase));
exports.default = GettingStarted;
