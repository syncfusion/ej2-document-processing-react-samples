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
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_docx_1 = require("@syncfusion/ej2-docx");
var FORMAT_TABLE_IMAGES = ['Apple_Juice.png', 'Grape_Juice.png', 'Hot_Soup.png'];
var WORD_RESOURCE_BASE = 'https://document.syncfusion.com/content/word-resources/';
function fetchImageBytes(url) {
    return __awaiter(this, void 0, void 0, function () {
        var response, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok) {
                        throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
            }
        });
    });
}
function createFormatTableDocument(images) {
    var document = ej2_docx_1.WordDocument.create();
    var section = document.sections[0];
    section.pageSetup.margins.all = 50;
    section.pageSetup.differentFirstPage = true;
    var paragraph = section.body.paragraphs[0];
    var textRange;
    // ---------------- Table Cell Spacing ----------------
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table Cell spacing...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();
    var table = section.body.appendTable();
    table.resetCells(25, 5);
    table.tableFormat.borders.borderType = ej2_docx_1.BorderStyle.DotDash;
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2;
    for (var r = 0; r < table.rows.length; r++) {
        table.rows[r].rowFormat.isBreakAcrossPages = true;
    }
    table.rows[0].isHeader = true;
    for (var i = 0; i < table.rows[0].cells.length; i++) {
        var cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = 'Header ' + (i + 1);
        textRange.characterFormat.fontName = 'Bitstream Vera Serif';
        textRange.characterFormat.fontSize = 10;
        textRange.characterFormat.bold = true;
        textRange.characterFormat.textColor = ej2_docx_1.Color.DarkBlue;
        cell.cellFormat.backColor = 'CBD3E2';
    }
    for (var i = 1; i < table.rows.length; i++) {
        for (var j = 0; j < 5; j++) {
            var cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = ej2_docx_1.Color.Orange;
            textRange.characterFormat.bold = true;
            cell.cellFormat.backColor = i % 2 === 1 ? 'E7EBF5' : 'F6F9FF';
        }
    }
    table.autoFit(ej2_docx_1.AutoFitType.FitToContent);
    // ---------------- Nested Table ----------------
    section.body.appendParagraph();
    paragraph = section.body.appendParagraph();
    paragraph.paragraphFormat.pageBreakBefore = true;
    textRange = paragraph.appendTextRange();
    textRange.text = 'Nested Table...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();
    table = section.body.appendTable();
    table.resetCells(5, 3);
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2.5;
    table.tableFormat.borders.borderType = ej2_docx_1.BorderStyle.DotDash;
    for (var i = 0; i < table.rows.length; i++) {
        for (var j = 0; j < 3; j++) {
            var cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            if (i === 0) {
                textRange.text = 'Header ' + (j + 1);
                textRange.characterFormat.fontName = 'Bitstream Vera Serif';
                textRange.characterFormat.fontSize = 10;
                textRange.characterFormat.textColor = ej2_docx_1.Color.DarkBlue;
                cell.cellFormat.backColor = 'F29732';
            }
            else {
                textRange.text = i === 2 && j === 2 ? 'Nested Table' : 'Cell ' + i + ' , ' + (j + 1);
                textRange.characterFormat.textColor = ej2_docx_1.Color.Orange;
            }
            textRange.characterFormat.bold = true;
            if (j === 2) {
                cell.width = 200;
            }
        }
    }
    // Adding a nested table.
    var nestTable = table.rows[2].cells[2].appendTable();
    nestTable.resetCells(3, 3);
    nestTable.tableFormat.borders.borderType = ej2_docx_1.BorderStyle.DotDash;
    nestTable.tableFormat.horizontalAlignment = ej2_docx_1.TableAlignment.Center;
    for (var i = 0; i < nestTable.rows.length; i++) {
        for (var j = 0; j < 3; j++) {
            var cell = nestTable.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            cell.cellFormat.backColor = 'E7EBF5';
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = ej2_docx_1.Color.Black;
            textRange.characterFormat.bold = true;
        }
    }
    nestTable.autoFit(ej2_docx_1.AutoFitType.FitToContent);
    table.autoFit(ej2_docx_1.AutoFitType.FitToWindow);
    // ---------------- Table with Images ----------------
    section = document.addSection();
    paragraph = section.body.appendParagraph();
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table with Images';
    textRange.characterFormat.fontSize = 13;
    textRange.characterFormat.textColor = ej2_docx_1.Color.DarkBlue;
    textRange.characterFormat.bold = true;
    section.body.appendParagraph();
    table = section.body.appendTable();
    table.resetCells(1, 3);
    var headings = ['SNO', 'Drinks', 'Showcase Image'];
    table.rows[0].height = 25;
    for (var i = 0; i < 3; i++) {
        var cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = headings[i];
        textRange.characterFormat.bold = true;
        textRange.characterFormat.fontName = 'Cambria';
        textRange.characterFormat.fontSize = 11;
        textRange.characterFormat.textColor = ej2_docx_1.Color.White;
        if (i === 0) {
            cell.width = 50;
        }
        if (i === 2) {
            cell.width = 200;
        }
        cell.cellFormat.verticalAlignment = ej2_docx_1.TableCellVerticalAlignment.Center;
        cell.cellFormat.backColor = '9DA1BE';
        cell.cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Single;
    }
    var names = ['Apple Juice', 'Grape Juice', 'Hot Soup'];
    for (var k = 0; k < names.length; k++) {
        var row = table.appendRow();
        var values = [String(k + 1), names[k]];
        for (var c = 0; c < 2; c++) {
            paragraph = row.cells[c].paragraphs[0] || row.cells[c].appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = values[c];
            textRange.characterFormat.bold = true;
            textRange.characterFormat.fontSize = 10;
            if (c === 1) {
                textRange.characterFormat.textColor = ej2_docx_1.Color.DarkSlateBlue;
            }
        }
        paragraph = row.cells[2].paragraphs[0] || row.cells[2].appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
        paragraph.appendImage(images[k]);
        for (var c = 0; c < 3; c++) {
            row.cells[c].cellFormat.verticalAlignment = ej2_docx_1.TableCellVerticalAlignment.Center;
            row.cells[c].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Single;
            row.cells[c].cellFormat.backColor = 'D9DFEF';
        }
    }
    table.autoFit(ej2_docx_1.AutoFitType.FixedColumnWidth);
    document.save('FormatTable.docx');
}
function generateFormatTable() {
    return __awaiter(this, void 0, void 0, function () {
        var images;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.all(FORMAT_TABLE_IMAGES.map(function (n) { return fetchImageBytes(WORD_RESOURCE_BASE + encodeURIComponent(n)); }))];
                case 1:
                    images = _a.sent();
                    createFormatTableDocument(images);
                    return [2 /*return*/];
            }
        });
    });
}
var FormatTable = /** @class */ (function (_super) {
    __extends(FormatTable, _super);
    function FormatTable() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generateFormatTable();
        };
        return _this;
    }
    FormatTable.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordFormatTableBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { return generateFormatTable(); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to format the tables in the Word document using JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample creates a Word document with formatted tables: a table with cell spacing and borders, a nested table, and a table containing images."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Cell spacing, padding and borders"),
                        " \u2014 configure through ",
                        React.createElement("code", null, "tableFormat"),
                        "."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Nested tables"),
                        " \u2014 add a table inside a cell."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Auto fit"),
                        " \u2014 fit to content, window or fixed column width."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Images in cells"),
                        " \u2014 insert pictures with vertical alignment and shading.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables" }, "Working with Tables"))))));
    };
    return FormatTable;
}(sample_base_1.SampleBase));
exports.default = FormatTable;
