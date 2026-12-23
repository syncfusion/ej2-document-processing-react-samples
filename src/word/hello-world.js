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
var MOUNTAIN_200_URL = 'https://document.syncfusion.com/content/word-resources/Mountain-200.png';
var MOUNTAIN_300_URL = 'https://document.syncfusion.com/content/word-resources/Mountain-300.png';
var ROAD_550_URL = 'https://document.syncfusion.com/content/word-resources/Road-550-W.png';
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
function generateHelloWorld() {
    return __awaiter(this, void 0, void 0, function () {
        var mountain200, mountain300, road550, doc, section, style, paragraph, textRange, table, picture;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchImageBytes(MOUNTAIN_200_URL)];
                case 1:
                    mountain200 = _a.sent();
                    return [4 /*yield*/, fetchImageBytes(MOUNTAIN_300_URL)];
                case 2:
                    mountain300 = _a.sent();
                    return [4 /*yield*/, fetchImageBytes(ROAD_550_URL)];
                case 3:
                    road550 = _a.sent();
                    doc = ej2_docx_1.WordDocument.create();
                    section = doc.sections[0];
                    // Page setup
                    section.pageSetup.margins.all = 74;
                    section.pageSetup.pageSize.width = 614;
                    section.pageSetup.pageSize.height = 794;
                    style = doc.styles.getStyle('Normal');
                    style.characterFormat.fontName = 'Calibri';
                    style.characterFormat.fontSize = 11;
                    style.paragraphFormat.beforeSpacing = 2;
                    style.paragraphFormat.afterSpacing = 10;
                    style.paragraphFormat.lineSpacing = 13.8;
                    paragraph = section.body.paragraphs[0];
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
                    // Heading 1 style
                    style = doc.styles.getStyle('Heading1');
                    style.characterFormat.fontName = 'Calibri Light';
                    style.characterFormat.fontSize = 16;
                    style.characterFormat.textColor = ej2_docx_1.Color.RoyalBlue;
                    style.paragraphFormat.beforeSpacing = 12;
                    style.paragraphFormat.afterSpacing = 10;
                    style.paragraphFormat.keepLines = true;
                    style.paragraphFormat.keepFollow = true;
                    style.paragraphFormat.outlineLevel = 1;
                    textRange = paragraph.appendText('Adventure Works Cycles');
                    textRange.characterFormat.fontSize = 18;
                    textRange.characterFormat.fontName = 'Calibri';
                    // Description paragraph 1
                    paragraph = section.body.appendParagraph();
                    paragraph.paragraphFormat.firstLineIndent = 38;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    textRange = paragraph.appendText('Adventure Works Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is in Bothell, Washington with 290 employees, several regional sales teams are located throughout their market base.');
                    textRange.characterFormat.fontSize = 12;
                    // Description paragraph 2
                    paragraph = section.body.appendParagraph();
                    paragraph.paragraphFormat.firstLineIndent = 38;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    textRange = paragraph.appendText('In 2000, AdventureWorks Cycles bought a small manufacturing plant, Importadores Neptuno, located in Mexico. Importadores Neptuno manufactures several critical subcomponents for the AdventureWorks Cycles product line. These subcomponents are shipped to the Bothell location for final product assembly. In 2001, Importadores Neptuno became the sole manufacturer and distributor of the touring bicycle product group.');
                    textRange.characterFormat.fontSize = 12;
                    // Product Overview heading
                    paragraph = section.body.appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Left;
                    textRange = paragraph.appendText('Product Overview');
                    textRange.characterFormat.fontSize = 16;
                    textRange.characterFormat.fontName = 'Calibri';
                    table = section.body.appendTable();
                    table.resetCells(3, 2);
                    table.tableFormat.borders.borderType = ej2_docx_1.BorderStyle.None;
                    table.tableFormat.isAutoResized = true;
                    // Row 1 Column 1 - Image
                    paragraph = table.rows[0].cells[0].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    picture = paragraph.appendImage(mountain200, { width: 150, height: 100 });
                    picture.textWrappingStyle = ej2_docx_1.TextWrappingStyle.TopAndBottom;
                    picture.verticalOrigin = ej2_docx_1.VerticalOrigin.Paragraph;
                    picture.verticalPosition = 4.5;
                    picture.horizontalOrigin = ej2_docx_1.HorizontalOrigin.Column;
                    picture.horizontalPosition = -2.15;
                    // Row 1 Column 2
                    paragraph = table.rows[0].cells[1].appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.appendText('Mountain-200');
                    paragraph = table.rows[0].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Product No: BK-M68B-38');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[0].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Size: 38');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[0].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Weight: 25');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[0].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Price: $2,294.99');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    // Row 2 Column 1
                    paragraph = table.rows[1].cells[0].appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.appendText('Mountain-300');
                    paragraph = table.rows[1].cells[0].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Product No: BK-M47B-38');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[1].cells[0].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Size: 35');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[1].cells[0].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Weight: 22');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[1].cells[0].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Price: $1,079.99');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    // Row 2 Column 2 - Image
                    paragraph = table.rows[1].cells[1].appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.lineSpacing = 12;
                    picture = paragraph.appendImage(mountain300, { width: 150, height: 100 });
                    picture.textWrappingStyle = ej2_docx_1.TextWrappingStyle.TopAndBottom;
                    picture.verticalOrigin = ej2_docx_1.VerticalOrigin.Paragraph;
                    picture.verticalPosition = 8.2;
                    picture.horizontalOrigin = ej2_docx_1.HorizontalOrigin.Column;
                    picture.horizontalPosition = -14.95;
                    // Row 3 Column 1 - Image
                    paragraph = table.rows[2].cells[0].appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.lineSpacing = 12;
                    picture = paragraph.appendImage(road550, { width: 150, height: 100 });
                    picture.textWrappingStyle = ej2_docx_1.TextWrappingStyle.TopAndBottom;
                    picture.verticalOrigin = ej2_docx_1.VerticalOrigin.Paragraph;
                    picture.verticalPosition = 3.75;
                    picture.horizontalOrigin = ej2_docx_1.HorizontalOrigin.Column;
                    picture.horizontalPosition = -5;
                    // Row 3 Column 2
                    paragraph = table.rows[2].cells[1].appendParagraph();
                    paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.appendText('Road-150');
                    paragraph = table.rows[2].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Product No: BK-R93R-44');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[2].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Size: 44');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[2].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Weight: 14');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    paragraph = table.rows[2].cells[1].appendParagraph();
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.paragraphFormat.lineSpacing = 12;
                    paragraph.breakCharacterFormat.fontSize = 12;
                    paragraph.breakCharacterFormat.fontName = 'Times New Roman';
                    textRange = paragraph.appendText('Price: $3,578.27');
                    textRange.characterFormat.fontSize = 12;
                    textRange.characterFormat.fontName = 'Times New Roman';
                    // Save document.
                    doc.save('HelloWorld.docx');
                    return [2 /*return*/];
            }
        });
    });
}
var HelloWorld = /** @class */ (function (_super) {
    __extends(HelloWorld, _super);
    function HelloWorld() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, generateHelloWorld()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    HelloWorld.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordGettingStartedBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Document and page setup"),
                        " \u2014 create a document and set section margins and page size."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Styles"),
                        " \u2014 update the Normal style and add a Heading 1 paragraph style."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Paragraphs"),
                        " \u2014 add body paragraphs and texts."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Tables and images"),
                        " \u2014 build a borderless table and insert product pictures with ",
                        React.createElement("code", null, "paragraph.appendImage"),
                        ".")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/getting-started" }, "Getting Started")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-word-document" }, "Working with Word Document")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-paragraph" }, "Working with Paragraph")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables" }, "Working with Tables")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-images" }, "Working with Images"))))));
    };
    return HelloWorld;
}(sample_base_1.SampleBase));
exports.default = HelloWorld;
