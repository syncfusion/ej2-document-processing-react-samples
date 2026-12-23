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
exports.Formulas = exports.generateFormulas = exports.readFormula = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_xlsx_1 = require("@syncfusion/ej2-xlsx");
var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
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
/* -------------------------------- Formulas ------------------------------- */
/** Sets a formula on a cell and returns the formula string and its value. */
function readFormula() {
    var _a;
    var sheet = ej2_xlsx_1.Workbook.create().activeSheet;
    var firstValue = 10;
    var secondValue = 10;
    sheet.cell('A1').number = firstValue;
    sheet.cell('B1').number = secondValue;
    sheet.cell('C1').formula = 'A1+B1';
    return {
        computedValue: String(firstValue + secondValue),
        formulaString: "=".concat((_a = sheet.cell('C1').formula) !== null && _a !== void 0 ? _a : '')
    };
}
exports.readFormula = readFormula;
function generateFormulas() {
    return __awaiter(this, void 0, void 0, function () {
        var workbook, sheet, row, column, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    for (row = 1; row <= 15; row++) {
                        for (column = 1; column <= 5; column++) {
                            sheet.cell(row, column).style = { font: { name: 'Tahoma' } };
                        }
                    }
                    sheet.range('B1:E1').merge();
                    sheet.cell('B1').text = 'Excel formula support';
                    sheet.cell('B1').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
                    // Row 2 holds the values, row 3 adds 100 to each of them.
                    sheet.cell('A2').text = 'Array formulas';
                    sheet.cell('A2').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
                    [10, 20, 30, 40].forEach(function (value, index) {
                        sheet.cell(2, index + 2).number = value;
                        sheet.cell(3, index + 2).formula = "".concat(String.fromCharCode(66 + index), "2+100");
                    });
                    sheet.cell('A5').text = 'Formula';
                    sheet.cell('B5').text = 'Result';
                    sheet.cell('A5').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
                    sheet.cell('B5').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
                    sheet.cell('A7').text = 'ABS(ABS(-B3))';
                    sheet.cell('B7').formula = 'ABS(ABS(-B3))';
                    sheet.cell('C7').number = 10;
                    sheet.cell('A9').text = 'SUM(B3,C3)';
                    sheet.cell('B9').formula = 'SUM(B3,C3)';
                    sheet.cell('C9').number = 10;
                    sheet.cell('A11').text = 'MIN({10,20,30;5,15,35;6,16,36})';
                    sheet.cell('B11').formula = 'MIN({10,20,30;5,15,35;6,16,36})';
                    sheet.cell('A13').text = 'LOOKUP(B3,B3:E8)';
                    sheet.cell('B13').formula = 'LOOKUP(B3,B3:E3)';
                    sheet.cell('A15').text = 'C7+C9';
                    sheet.cell('B15').formula = 'C7+C9';
                    sheet.setColumnWidth(1, 45);
                    _a = downloadBytes;
                    return [4 /*yield*/, workbook.save()];
                case 1:
                    _a.apply(void 0, [_b.sent(), 'Formulas.xlsx']);
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateFormulas = generateFormulas;
var Formulas = /** @class */ (function (_super) {
    __extends(Formulas, _super);
    function Formulas() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { computedValue: '', formulaString: '', status: '', writing: false };
        _this.read = function () {
            var result = readFormula();
            _this.setState({ computedValue: result.computedValue, formulaString: result.formulaString });
        };
        _this.write = function () {
            _this.setState({ writing: true });
            generateFormulas().then(function () {
                _this.setState({ status: 'Formulas.xlsx was generated and downloaded.' });
            }).catch(function (error) {
                _this.setState({ status: error instanceof Error ? error.message : 'Unable to generate the workbook.' });
            }).then(function () {
                _this.setState({ writing: false });
            });
        };
        return _this;
    }
    Formulas.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("p", null, "Click the \"Read Formula\" button to view the formula and its CalculatedValue. Click the \"Write Formula\" button to view the Excel spreadsheet generated by the React XLSX Library. Please note that Microsoft Excel or an equivalent application is required to view the Excel document."),
                            React.createElement("br", null),
                            React.createElement("div", { className: "rowdiv" },
                                React.createElement("div", { className: "celldiv" },
                                    React.createElement("label", { style: { fontWeight: 'normal' } }, "Computed Value"),
                                    "\u00A0\u00A0",
                                    React.createElement("label", { id: "computedvalue", style: { fontWeight: 'normal' } }, this.state.computedValue))),
                            React.createElement("br", null),
                            React.createElement("div", { className: "rowdiv" },
                                React.createElement("div", { className: "celldiv" },
                                    React.createElement("label", { style: { fontWeight: 'normal' } }, "Formula String"),
                                    "\u00A0\u00A0\u00A0",
                                    React.createElement("label", { id: "formulastring", style: { fontWeight: 'normal' } }, this.state.formulaString))),
                            React.createElement("br", null),
                            React.createElement("div", { className: "rowdiv" },
                                React.createElement("div", { className: "celldiv" },
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "readformula", cssClass: "e-btn", content: "Read Formula", style: { width: '150px', textTransform: 'capitalize', marginRight: '15px' }, onClick: this.read, disabled: false }),
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "writeformula", cssClass: "e-btn", content: "Write Formula", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.write, disabled: this.state.writing }))))))),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The sample creates arithmetic, ABS, SUM, MIN, and LOOKUP formulas. The array-formula result row is represented using individual cell formulas because EJ2-XLSX does not expose a public array-formula authoring API."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Read formula strings from worksheet cells."),
                    React.createElement("li", null, "Write built-in and simple formulas to a workbook."),
                    React.createElement("li", null, "Reproduce array-formula output with regular cell formulas.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Link")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/formulas" }, "Formulas"))))));
    };
    return Formulas;
}(sample_base_1.SampleBase));
exports.Formulas = Formulas;
exports.default = Formulas;
