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
function insertHeaderFooter(document, section, header, footer, headerText, borderType, logoBytes, includeNumPages) {
    if (includeNumPages === void 0) { includeNumPages = false; }
    var headerPar;
    var table = header.appendTable();
    table.tableFormat.borders.borderType = borderType;
    table.resetCells(1, 2);
    for (var r = 0; r < table.rows.length; r++) {
        for (var c = 0; c < table.rows[r].cells.length; c++) {
            table.rows[r].cells[c].width = 265;
        }
    }
    // Logo
    headerPar = table.rows[0].cells[0].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    var picture = headerPar.appendImage(logoBytes);
    picture.width = 232.5;
    picture.height = 54.75;
    // Address
    headerPar = table.rows[0].cells[1].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    var txt = headerPar.appendText('Company Headquarters,\n2501 Aerial Center Parkway,\nSuite 110, Morrisville, NC 27560,\nTEL 1-888-936-8638.');
    txt.characterFormat.fontSize = 12;
    txt.characterFormat.characterSpacing = 1.7;
    headerPar.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Right;
    // Header text
    headerPar = header.appendParagraph();
    headerPar.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
    txt = headerPar.appendText(headerText);
    txt.characterFormat.characterSpacing = 1.7;
    // Footer
    var footerPar = footer.appendParagraph();
    footerPar.paragraphFormat.tabs.addTab(523, ej2_docx_1.TabJustification.Right, ej2_docx_1.TabLeader.NoLeader);
    footerPar.appendText('Copyright Northwind Inc. 2001 - 2017');
    footerPar.appendText('\tPage ');
    footerPar.appendField('Page', ej2_docx_1.FieldType.Page);
    if (includeNumPages) {
        footerPar.appendText(' of ');
        footerPar.appendField('TotalNumberOfPages', ej2_docx_1.FieldType.NumPages);
    }
    section.pageSetup.restartPageNumbering = true;
    section.pageSetup.pageStartingNumber = 1;
    section.pageSetup.pageNumberStyle = ej2_docx_1.PageNumberStyle.Arabic;
}
function insertFirstPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.firstPageHeader, section.headersFooters.firstPageFooter, 'First Page Header', ej2_docx_1.BorderStyle.None, logo);
}
function insertOddPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.oddHeader, section.headersFooters.oddFooter, 'Odd Page Header', ej2_docx_1.BorderStyle.None, logo);
}
function insertEvenPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.evenHeader, section.headersFooters.evenFooter, 'Even Page Header', ej2_docx_1.BorderStyle.Single, logo, true);
}
function generateHeaderFooter(differentFirstPage, differentOddEvenPages) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, logo, textBytes, text, doc, section, paragraph;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, Promise.all([
                        fetchImageBytes(WORD_RESOURCE_BASE + 'Northwind_logo.png'),
                        fetchImageBytes(WORD_RESOURCE_BASE + 'WinFAQ.txt')
                    ])];
                case 1:
                    _a = _b.sent(), logo = _a[0], textBytes = _a[1];
                    text = new TextDecoder('utf-16le').decode(textBytes);
                    doc = ej2_docx_1.WordDocument.create();
                    section = doc.lastSection;
                    if (differentFirstPage) {
                        section.pageSetup.differentFirstPage = true;
                        insertFirstPageHeaderFooter(doc, section, logo);
                        if (differentOddEvenPages) {
                            section.pageSetup.differentOddAndEvenPages = true;
                            insertOddPageHeaderFooter(doc, section, logo);
                            insertEvenPageHeaderFooter(doc, section, logo);
                        }
                        else {
                            insertOddPageHeaderFooter(doc, section, logo);
                        }
                    }
                    else if (differentOddEvenPages) {
                        section.pageSetup.differentOddAndEvenPages = true;
                        insertOddPageHeaderFooter(doc, section, logo);
                        insertEvenPageHeaderFooter(doc, section, logo);
                    }
                    else {
                        insertOddPageHeaderFooter(doc, section, logo);
                    }
                    paragraph = section.body.paragraphs[0];
                    paragraph.paragraphFormat.afterSpacing = 0;
                    paragraph.appendText(text);
                    doc.save('HeaderAndFooter.docx');
                    return [2 /*return*/];
            }
        });
    });
}
var HeaderFooter = /** @class */ (function (_super) {
    __extends(HeaderFooter, _super);
    function HeaderFooter(props) {
        var _this = _super.call(this, props) || this;
        _this.onFirstPageChange = function (e) {
            _this.setState({ differentFirstPage: e.target.checked });
        };
        _this.onOddEvenChange = function (e) {
            _this.setState({ differentOddEven: e.target.checked });
        };
        _this.generate = function () {
            generateHeaderFooter(_this.state.differentFirstPage, _this.state.differentOddEven);
        };
        _this.state = {
            differentFirstPage: true,
            differentOddEven: true
        };
        return _this;
    }
    HeaderFooter.prototype.render = function () {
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
                                            React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center' } },
                                                React.createElement("input", { type: "checkbox", checked: this.state.differentFirstPage, onChange: this.onFirstPageChange, style: { marginRight: '8px', marginTop: 0 } }),
                                                "Different first page"))),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center' } },
                                                React.createElement("input", { type: "checkbox", checked: this.state.differentOddEven, onChange: this.onOddEvenChange, style: { marginRight: '8px', marginTop: 0 } }),
                                                "Different odd and even pages"))),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordHeaderFooterBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to insert headers and footers to the Word document using JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample creates a Word document with headers and footers that contain a logo, company address, header text and page number fields. The first page and odd/even pages can optionally have different headers and footers."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Different first page"),
                        " \u2014 use a separate header and footer for the first page."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Different odd and even pages"),
                        " \u2014 use separate headers and footers for odd and even pages."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page number fields"),
                        " \u2014 insert ",
                        React.createElement("code", null, "Page"),
                        " and ",
                        React.createElement("code", null, "NumPages"),
                        " fields in the footer."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Tables and images"),
                        " \u2014 lay out the header using a table with an image.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-sections" }, "Working with Sections"))))));
    };
    return HeaderFooter;
}(sample_base_1.SampleBase));
exports.default = HeaderFooter;
