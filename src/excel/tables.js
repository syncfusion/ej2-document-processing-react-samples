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
exports.Tables = exports.generateTables = void 0;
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
/* --------------------------------- Tables -------------------------------- */
var TABLE_PRODUCTS = [
    { name: 'Alfreds Futterkiste', quarters: [744.6, 162.56, 5079.6, 1249.2] },
    { name: 'Antonio Moreno Taqueria', quarters: [5079.6, 1249.2, 943.89, 349.6] },
    { name: 'Around the Horn', quarters: [1267.5, 1062.5, 744.6, 162.56] },
    { name: 'Bon app', quarters: [1418, 756, 1267.5, 1062.5] },
    { name: 'Eastern Connection', quarters: [4728, 4547.92, 1418, 756] },
    { name: 'Ernst Handel', quarters: [943.89, 349.6, 4728, 4547.92] }
];
var CURRENCY_NUMBER_FORMAT = '_($* #,##0.00_);_($* (#,##0.00);_($* " - "??_);_(@_)';
function generateTables(customStyle) {
    return __awaiter(this, void 0, void 0, function () {
        var workbook, sheet, table, column, row, column, column, row, column, column, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    ['Products', 'Qtr1', 'Qtr2', 'Qtr3', 'Qtr4'].forEach(function (header, index) {
                        sheet.cell(1, index + 1).value = header;
                    });
                    TABLE_PRODUCTS.forEach(function (product, row) {
                        sheet.cell(row + 2, 1).value = product.name;
                        product.quarters.forEach(function (quarter, column) {
                            sheet.cell(row + 2, column + 2).number = quarter;
                        });
                    });
                    table = sheet.tables.add('Table1', 'A1:E7');
                    table.totalsRowEnabled = true;
                    table.totalsRowShown = true;
                    table.columns[0].totalsRowLabel = 'Total';
                    for (column = 1; column < table.columns.length; column++) {
                        table.columns[column].totalsRowFunction = 'sum';
                    }
                    if (customStyle) {
                        // Custom look built with regular cell styles.
                        table.style = undefined;
                        sheet.cell('A1').style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };
                        for (row = 2; row <= 7; row++) {
                            sheet.cell(row, 1).style = { font: { color: { rgb: '808080' } } };
                            for (column = 2; column <= 4; column += 2) {
                                sheet.cell(row, column).style = { fill: solidFill('D9E1F2') };
                            }
                        }
                        for (column = 1; column <= 5; column++) {
                            sheet.cell(8, column).style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };
                        }
                    }
                    else {
                        // Built-in table style.
                        table.style = {
                            name: 'TableStyleMedium9',
                            showFirstColumn: true,
                            showLastColumn: false,
                            showRowStripes: true,
                            showColumnStripes: true
                        };
                    }
                    for (row = 2; row <= 8; row++) {
                        for (column = 2; column <= 5; column++) {
                            sheet.cell(row, column).numberFormat = CURRENCY_NUMBER_FORMAT;
                        }
                    }
                    sheet.setColumnWidth(1, 30);
                    for (column = 2; column <= 5; column++) {
                        sheet.setColumnWidth(column, 14);
                    }
                    _a = downloadBytes;
                    return [4 /*yield*/, workbook.save()];
                case 1:
                    _a.apply(void 0, [_b.sent(), 'Tables.xlsx']);
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateTables = generateTables;
var Tables = /** @class */ (function (_super) {
    __extends(Tables, _super);
    function Tables() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { customStyle: false, error: '', generating: false };
        _this.generate = function () {
            if (_this.state.generating) {
                return;
            }
            _this.setState({ error: '', generating: true });
            generateTables(_this.state.customStyle).catch(function (error) {
                _this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
            }).then(function () {
                _this.setState({ generating: false });
            });
        };
        return _this;
    }
    Tables.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Create an Excel table with quarterly product sales, a totals row, and a built-in or custom cell style. Microsoft Excel or an equivalent application is required to view the generated workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement("input", { id: "customStyle", type: "checkbox", checked: this.state.customStyle, onChange: function (e) { return _this.setState({ customStyle: e.target.checked }); } }),
                                            React.createElement("label", { htmlFor: "customStyle", style: { fontWeight: 'normal' } }, "Apply Custom Style"))),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "tablesbtn", cssClass: "e-btn", content: "Create Document", style: { width: '160px', textTransform: 'capitalize' }, onClick: this.generate }),
                                            this.state.error ? React.createElement("span", { id: "tables-error", role: "alert", style: { color: '#a4262c', marginLeft: '12px' } }, this.state.error) : null)))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates a sales table in Excel with quarterly values, built-in or custom formatting, and column totals.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The worksheet data is converted to a native Excel table with filter support and a totals row. The built-in option uses Table Style Medium 9; the custom option applies the blue header and total row, gray first column, and alternating quarter-column shading using worksheet cell styles."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Create a native table from a worksheet range."),
                    React.createElement("li", null, "Show a totals row with sum calculations."),
                    React.createElement("li", null, "Apply a built-in table style or custom cell formatting.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Link")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/tables" }, "Tables"))))));
    };
    return Tables;
}(sample_base_1.SampleBase));
exports.Tables = Tables;
exports.default = Tables;
