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
exports.ExpenseReport = exports.generateExpenseReport = void 0;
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
/* ----------------------------- Expense Report ---------------------------- */
var EXPENSE_CATEGORIES = [
    'Venue', 'Seating & Decor', 'Technical team', 'Performers',
    "Performer's transport", "Performer's stay", 'Marketing'
];
var EXPECTED_COSTS = [16250, 1600, 1000, 12400, 3000, 4500, 3000];
var ACTUAL_COSTS = [17500, 1828, 800, 14000, 2600, 4464, 2700];
function applyStyle(sheet, addresses, style) {
    for (var _i = 0, addresses_1 = addresses; _i < addresses_1.length; _i++) {
        var address = addresses_1[_i];
        sheet.cell(address).style = style;
    }
}
function generateExpenseReport() {
    return __awaiter(this, void 0, void 0, function () {
        var headerFill, totalFill, gridBorder, workbook, sheet, row, row, column, row, column, chart, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    headerFill = 'D9E1F2';
                    totalFill = '8EA9DB';
                    gridBorder = 'BFBFBF';
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    sheet.name = 'Budget';
                    sheet.isGridLinesVisible = false;
                    [19.86, 14.38, 12.98, 25, 8.82].forEach(function (width, index) {
                        sheet.setColumnWidth(index + 1, width);
                    });
                    for (row = 1; row <= 18; row++) {
                        sheet.setRowHeight(row, 20.2);
                    }
                    sheet.setRowHeight(9, 53);
                    // Header, body and total row styles.
                    applyStyle(sheet, ['A10'], {
                        font: { bold: true }, fill: solidFill(headerFill), alignment: { horizontal: 'left', vertical: 'center' }
                    });
                    applyStyle(sheet, ['B10', 'C10', 'D10'], {
                        font: { bold: true }, fill: solidFill(headerFill), alignment: { horizontal: 'right', vertical: 'center' }
                    });
                    applyStyle(sheet, ['A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'A17'], { alignment: { vertical: 'center' } });
                    for (row = 11; row <= 17; row++) {
                        for (column = 1; column <= 4; column++) {
                            sheet.cell(row, column).style = {
                                border: { bottom: { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: gridBorder } } }
                            };
                        }
                    }
                    applyStyle(sheet, ['A18', 'B18', 'C18', 'D18'], {
                        font: { bold: true }, fill: solidFill(totalFill), alignment: { vertical: 'center' }
                    });
                    sheet.cell('A10').value = 'Category';
                    sheet.cell('B10').value = 'Expected cost';
                    sheet.cell('C10').value = 'Actual Cost';
                    sheet.cell('D10').value = 'Difference';
                    EXPENSE_CATEGORIES.forEach(function (category, index) {
                        var row = index + 11;
                        sheet.cell(row, 1).value = category;
                        sheet.cell(row, 2).number = EXPECTED_COSTS[index];
                        sheet.cell(row, 3).number = ACTUAL_COSTS[index];
                        sheet.cell(row, 4).formula = "=IF(C".concat(row, ">B").concat(row, ",C").concat(row, "-B").concat(row, ",B").concat(row, "-C").concat(row, ")");
                    });
                    sheet.cell('A18').value = 'Total';
                    sheet.cell('B18').formula = '=SUM(B11:B17)';
                    sheet.cell('C18').formula = '=SUM(C11:C17)';
                    sheet.cell('D18').formula = '=IF(C18>B18,C18-B18,B18-C18)';
                    // Number formats are applied after styles so they are not overwritten.
                    for (row = 11; row <= 17; row++) {
                        for (column = 2; column <= 4; column++) {
                            sheet.cell(row, column).numberFormat = '$#,###';
                        }
                    }
                    ['D11', 'D12', 'D14', 'D18'].forEach(function (address) {
                        sheet.cell(address).numberFormat = '[Red]($#,###)';
                    });
                    ['A18', 'B18', 'C18'].forEach(function (address) {
                        sheet.cell(address).numberFormat = '$#,###';
                    });
                    chart = sheet.addChart(ej2_xlsx_1.ChartType.Pie, 1, 1, 360, 190, 'Budget!$A$11:$B$17');
                    chart.isSeriesInRows = false;
                    chart.chartTitle = 'Event Expenses';
                    chart.hasTitle = true;
                    chart.chartTitleArea.bold = true;
                    chart.chartTitleArea.size = 16;
                    chart.chartArea.line.color = undefined;
                    chart.chartArea.line.weightPt = undefined;
                    _a = downloadBytes;
                    return [4 /*yield*/, workbook.save()];
                case 1:
                    _a.apply(void 0, [_b.sent(), 'ExpenseReport.xlsx']);
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateExpenseReport = generateExpenseReport;
var ExpenseReport = /** @class */ (function (_super) {
    __extends(ExpenseReport, _super);
    function ExpenseReport() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { error: '' };
        _this.generate = function () {
            _this.setState({ error: '' });
            generateExpenseReport().catch(function (error) {
                _this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
            });
        };
        return _this;
    }
    ExpenseReport.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Generate an event expense report with budget totals and a pie chart.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "expensereportbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }),
                                            this.state.error ? React.createElement("span", { id: "expensereport-error", role: "alert", style: { color: '#a4262c', marginLeft: '12px' } }, this.state.error) : null)))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates an event expense report with budget comparisons and a pie chart.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "Compare expected and actual costs across seven event expense categories. The workbook calculates each difference and totals, formats the budget table, and visualizes expected costs in a pie chart."))));
    };
    return ExpenseReport;
}(sample_base_1.SampleBase));
exports.ExpenseReport = ExpenseReport;
exports.default = ExpenseReport;
