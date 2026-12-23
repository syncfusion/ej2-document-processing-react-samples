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
exports.generateConditionalFormatting = void 0;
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
/** Template workbook for the conditional formatting sample. */
var CF_TEMPLATE_URL = 'https://document.syncfusion.com/content/excel-resources/cftemplate.xlsx';
/**
 * Opens cftemplate.xlsx and applies conditional formatting rules matching the
 * TypeScript Excel sample (data bars, icon sets, duplicates, top/bottom, average).
 */
function generateConditionalFormatting() {
    return __awaiter(this, void 0, void 0, function () {
        var templateBytes, workbook, sheet, dataBarRule, ratingRule, symbolsRule, negativeDataBarRule, duplicateRule, bottomRule, belowAverageRule;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchBytes(CF_TEMPLATE_URL)];
                case 1:
                    templateBytes = _a.sent();
                    return [4 /*yield*/, ej2_xlsx_1.Workbook.open(templateBytes)];
                case 2:
                    workbook = _a.sent();
                    sheet = workbook.sheet(0);
                    dataBarRule = sheet.conditionalFormats.add('C6:C45');
                    dataBarRule.type = 'dataBar';
                    if (dataBarRule.dataBar) {
                        dataBarRule.dataBar.minPoint = { type: 'lowestValue', value: '0' };
                        dataBarRule.dataBar.maxPoint = { type: 'highestValue', value: '0' };
                        dataBarRule.dataBar.barColor = { rgb: '9CD0F3' };
                        dataBarRule.dataBar.minLength = 0;
                        dataBarRule.dataBar.maxLength = 100;
                        dataBarRule.dataBar.showValue = false;
                    }
                    ratingRule = sheet.conditionalFormats.add('C6:C45');
                    ratingRule.type = 'iconSet';
                    if (ratingRule.iconSet) {
                        ratingRule.iconSet.iconSetType = '4Rating';
                        ratingRule.iconSet.iconCriteria = [
                            { type: 'lowestValue', value: '0' },
                            { type: 'highestValue', value: '0' },
                            { type: 'percent', value: '50' },
                            { type: 'percent', value: '75' },
                        ];
                        ratingRule.iconSet.showValue = false;
                    }
                    symbolsRule = sheet.conditionalFormats.add('E6:E45');
                    symbolsRule.type = 'iconSet';
                    if (symbolsRule.iconSet) {
                        symbolsRule.iconSet.iconSetType = '3Symbols';
                        symbolsRule.iconSet.iconCriteria = [
                            { type: 'lowestValue', value: '0' },
                            { type: 'highestValue', value: '0' },
                            { type: 'percent', value: '67' },
                        ];
                        symbolsRule.iconSet.showValue = false;
                    }
                    negativeDataBarRule = sheet.conditionalFormats.add('E6:E45');
                    negativeDataBarRule.type = 'dataBar';
                    if (negativeDataBarRule.dataBar) {
                        negativeDataBarRule.dataBar.minPoint = { type: 'autoMin', value: '0' };
                        negativeDataBarRule.dataBar.maxPoint = { type: 'autoMax', value: '0' };
                        negativeDataBarRule.dataBar.barColor = { rgb: '9ACD32' };
                        negativeDataBarRule.dataBar.borderColor = { rgb: 'F5F5F5' };
                        negativeDataBarRule.dataBar.negativeFillColor = { rgb: 'FFC0CB' };
                        negativeDataBarRule.dataBar.negativeBorderColor = { rgb: 'F5F5F5' };
                        negativeDataBarRule.dataBar.barAxisColor = { rgb: 'FFFF00' };
                        negativeDataBarRule.dataBar.hasBorder = true;
                        negativeDataBarRule.dataBar.negativeBarColorSameAsPositive = false;
                        negativeDataBarRule.dataBar.negativeBarBorderColorSameAsPositive = false;
                        negativeDataBarRule.dataBar.dataBarDirection = 'context';
                        negativeDataBarRule.dataBar.dataBarAxisPosition = 'middle';
                        negativeDataBarRule.dataBar.gradient = true;
                        negativeDataBarRule.dataBar.minLength = 0;
                        negativeDataBarRule.dataBar.maxLength = 100;
                        negativeDataBarRule.dataBar.showValue = false;
                    }
                    duplicateRule = sheet.conditionalFormats.add('D6:D45');
                    duplicateRule.type = 'duplicateValues';
                    duplicateRule.format = {
                        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'FFC7CE' } },
                    };
                    // Second sheet — bottom-10 and below-average rules.
                    sheet = workbook.sheet(1);
                    bottomRule = sheet.conditionalFormats.add('N6:N35');
                    bottomRule.type = 'top10';
                    bottomRule.rank = 10;
                    bottomRule.bottom = true;
                    bottomRule.format = {
                        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: '339966' } },
                    };
                    belowAverageRule = sheet.conditionalFormats.add('M6:M35');
                    belowAverageRule.type = 'aboveAverage';
                    belowAverageRule.aboveAverage = false;
                    belowAverageRule.format = {
                        font: { color: { rgb: 'FFFFFF' } },
                        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'A63B26' } },
                    };
                    downloadWorkbook(workbook, 'ConditionalFormatting.xlsx');
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateConditionalFormatting = generateConditionalFormatting;
var ConditionalFormatting = /** @class */ (function (_super) {
    __extends(ConditionalFormatting, _super);
    function ConditionalFormatting() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void generateConditionalFormatting();
        };
        return _this;
    }
    ConditionalFormatting.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view an Excel workbook with conditional formatting applied using the React Excel Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "conditionalformattingbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates applying conditional formatting rules across multiple worksheets using the React Excel Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample shows how to apply conditional formatting to a range of cells based on specific conditions. It includes commonly used formatting options such as data bars, color scales, and icon sets."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Apply formatting to cell ranges."),
                    React.createElement("li", null, "Highlight cells based on values."),
                    React.createElement("li", null, "Add data bars to cells."),
                    React.createElement("li", null, "Apply color scales to data."),
                    React.createElement("li", null, "Display icon sets in cells. ")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/conditional-formatting" }, "Conditional Formatting")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/cell-formatting" }, "Cell Formatting")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/working-with-cells" }, "Working With Cells"))))));
    };
    return ConditionalFormatting;
}(sample_base_1.SampleBase));
exports.default = ConditionalFormatting;
