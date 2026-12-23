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
function generateForms() {
    return __awaiter(this, void 0, void 0, function () {
        var response, imageBytes, _a, doc, section, table, row, cellPara, picture, txt, txtField, dropField;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch('https://document.syncfusion.com/content/word-resources/Image.jpg', { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok) {
                        throw new Error('Failed to fetch image: ' + response.status + ' ' + response.statusText);
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2:
                    imageBytes = new (_a.apply(Uint8Array, [void 0, _b.sent()]))();
                    doc = ej2_docx_1.WordDocument.create();
                    section = doc.lastSection;
                    section.pageSetup.margins.all = 30;
                    section.pageSetup.pageSize.width = 600;
                    section.pageSetup.pageSize.height = 600;
                    table = section.body.appendTable();
                    table.resetCells(1, 2);
                    row = table.rows[0];
                    row.height = 25;
                    cellPara = row.cells[0].appendParagraph();
                    picture = cellPara.appendImage(imageBytes);
                    picture.height = 80;
                    picture.width = 180;
                    cellPara = row.cells[1].appendParagraph();
                    row.cells[1].cellFormat.verticalAlignment = ej2_docx_1.TableCellVerticalAlignment.Center;
                    row.cells[1].cellFormat.backColor = '#ADD7FF';
                    txt = cellPara.appendText('Job Application Form');
                    cellPara.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
                    txt.characterFormat.bold = true;
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 18;
                    row.cells[0].width = 200;
                    row.cells[1].width = 300;
                    row.cells[1].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Single;
                    /* General Information */
                    table = section.body.appendTable();
                    table.tableFormat.paddings.all = 5.4;
                    table.resetCells(2, 1);
                    row = table.rows[0];
                    row.height = 20;
                    row.cells[0].width = 500;
                    cellPara = row.cells[0].appendParagraph();
                    row.cells[0].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Thick;
                    row.cells[0].cellFormat.borders.color = '#9BCDFF';
                    row.cells[0].cellFormat.backColor = '#C6E3FF';
                    row.cells[0].cellFormat.verticalAlignment = ej2_docx_1.TableCellVerticalAlignment.Center;
                    txt = cellPara.appendText(' General Information');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.bold = true;
                    txt.characterFormat.fontSize = 11;
                    row = table.rows[1];
                    row.cells[0].width = 500;
                    row.cells[0].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Single;
                    row.cells[0].cellFormat.borders.color = '#9BCDFF';
                    row.cells[0].cellFormat.backColor = '#DEEFFF';
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Full Name: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('John');
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.textRange.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Birth Date: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('BirthDayField', new Date().toLocaleDateString());
                    txtField.stringFormat = 'M/d/yyyy';
                    txtField.type = ej2_docx_1.TextFormFieldType.DateText;
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.textRange.characterFormat.fontSize = 11;
                    txtField.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.characterFormat.fontName = 'Arial';
                    txtField.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Address: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('221b Baker Street');
                    txtField.type = ej2_docx_1.TextFormFieldType.RegularText;
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.textRange.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Phone: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('(206)555-3412');
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.textRange.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Email: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('John@company.com');
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.textRange.characterFormat.fontSize = 11;
                    /* Educational Qualification */
                    table = section.body.appendTable();
                    table.resetCells(2, 1);
                    table.tableFormat.paddings.all = 5.4;
                    row = table.rows[0];
                    row.height = 20;
                    row.cells[0].width = 500;
                    cellPara = row.cells[0].appendParagraph();
                    row.cells[0].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Thick;
                    row.cells[0].cellFormat.borders.color = '#9BCDFF';
                    row.cells[0].cellFormat.backColor = '#C6E3FF';
                    row.cells[0].cellFormat.verticalAlignment = ej2_docx_1.TableCellVerticalAlignment.Center;
                    txt = cellPara.appendText(' Educational Qualification');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.bold = true;
                    txt.characterFormat.fontSize = 11;
                    row = table.rows[1];
                    cellPara = row.cells[0].appendParagraph();
                    row.cells[0].width = 500;
                    row.cells[0].cellFormat.borders.borderType = ej2_docx_1.BorderStyle.Single;
                    row.cells[0].cellFormat.borders.color = '#9BCDFF';
                    row.cells[0].cellFormat.backColor = '#DEEFFF';
                    txt = cellPara.appendText(' Type: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    dropField = cellPara.appendDropDownFormField();
                    dropField.dropDownItems.add('Higher');
                    dropField.dropDownItems.add('Vocational');
                    dropField.dropDownItems.add('Universal');
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Institution: ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    txtField = cellPara.appendTextFormField('Michigan University');
                    txtField.textRange.characterFormat.textColor = ej2_docx_1.Color.MidnightBlue;
                    txtField.textRange.characterFormat.fontName = 'Arial';
                    txtField.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText(' Programming Languages:');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 11;
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText('     C#:          ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 9;
                    dropField = cellPara.appendDropDownFormField();
                    dropField.dropDownItems.add('Perfect');
                    dropField.dropDownItems.add('Good');
                    dropField.dropDownItems.add('Excellent');
                    cellPara = row.cells[0].appendParagraph();
                    txt = cellPara.appendText('     VB:          ');
                    txt.characterFormat.fontName = 'Arial';
                    txt.characterFormat.fontSize = 9;
                    dropField = cellPara.appendDropDownFormField();
                    dropField.dropDownItems.add('Perfect');
                    dropField.dropDownItems.add('Good');
                    dropField.dropDownItems.add('Excellent');
                    doc.save('Forms.docx');
                    return [2 /*return*/];
            }
        });
    });
}
var Forms = /** @class */ (function (_super) {
    __extends(Forms, _super);
    function Forms() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generateForms();
        };
        return _this;
    }
    Forms.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordFormsBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { return generateForms(); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a simple job application form and fill the form using the Syncfusion JavaScript Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample creates a job application form in a Word document with text, date and drop-down form fields using the Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "appendTextFormField"),
                        " \u2014 add regular text and date form fields with default values."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "appendDropDownFormField"),
                        " \u2014 add drop-down form fields with a list of items."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Tables and images"),
                        " \u2014 lay out the form using formatted tables and a logo image.")))));
    };
    return Forms;
}(sample_base_1.SampleBase));
exports.default = Forms;
