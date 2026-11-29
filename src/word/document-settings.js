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
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_docx_1 = require("@syncfusion/ej2-docx");
function generateDocumentSettings() {
    // A new document is created.
    var document = ej2_docx_1.WordDocument.create();
    // Adding a section to the document.
    var section = document.sections[0];
    // Adding a paragraph to the section.
    var paragraph = section.body.paragraphs[0];
    // Document Properties
    // Setting document Properties
    document.builtinDocumentProperties.author = 'Essential DocIO';
    document.builtinDocumentProperties.applicationName = 'Essential DocIO';
    document.builtinDocumentProperties.category = 'Document Generator';
    document.builtinDocumentProperties.comments = 'This document was generated using Essential DocIO';
    document.builtinDocumentProperties.company = 'Syncfusion Inc';
    document.builtinDocumentProperties.subject = 'Native Word Generator';
    document.builtinDocumentProperties.keywords = 'Syncfusion';
    document.builtinDocumentProperties.manager = 'Sync Manager';
    document.builtinDocumentProperties.title = 'Essential DocIO';
    // Add a custom document Property
    document.customDocumentProperties.add('My_Doc_Date', new Date());
    document.customDocumentProperties.add('My_Doc', true);
    document.customDocumentProperties.add('My_ID', 1031);
    document.customDocumentProperties.add('My_Comment', 'Essential DocIO');
    // Remove a custom property
    document.customDocumentProperties.remove('My_Doc');
    // Content
    var text = paragraph.appendText('');
    text.characterFormat.fontName = 'Calibri';
    text.characterFormat.fontSize = 13;
    text = paragraph.appendText('This document is created with various Document Properties Summary Information and page settings information');
    text.characterFormat.fontName = 'Calibri';
    text.characterFormat.fontSize = 13;
    paragraph = section.body.appendParagraph();
    paragraph.breakCharacterFormat.fontName = 'Calibri';
    paragraph.breakCharacterFormat.fontSize = 13;
    paragraph = section.body.appendParagraph();
    text = paragraph.appendText('You can view Document Properties through: File -> Properties -> Summary/Custom.');
    text.characterFormat.fontName = 'Calibri';
    text.characterFormat.fontSize = 13;
    // Page Setup
    // Write section properties
    section.pageSetup.pageSize.width = 500;
    section.pageSetup.pageSize.height = 750;
    section.pageSetup.orientation = ej2_docx_1.PageOrientation.Landscape;
    section.pageSetup.margins.bottom = 100;
    section.pageSetup.margins.top = 100;
    section.pageSetup.margins.left = 50;
    section.pageSetup.margins.right = 50;
    section.pageSetup.pageBordersApplyType = ej2_docx_1.PageBordersApplyType.AllPages;
    section.pageSetup.borders.borderType = ej2_docx_1.BorderStyle.DoubleWave;
    section.pageSetup.borders.color = ej2_docx_1.Color.DarkBlue;
    paragraph = section.body.appendParagraph();
    paragraph.breakCharacterFormat.fontName = 'Calibri';
    paragraph.breakCharacterFormat.fontSize = 13;
    paragraph = section.body.appendParagraph();
    paragraph.breakCharacterFormat.fontName = 'Calibri';
    paragraph.breakCharacterFormat.fontSize = 13;
    paragraph = section.body.appendParagraph();
    text = paragraph.appendText('You can view Page setup options through File -> PageSetup.');
    text.characterFormat.fontName = 'Calibri';
    text.characterFormat.fontSize = 13;
    // Save
    document.save('DocumentSettings.docx');
}
var DocumentSettings = /** @class */ (function (_super) {
    __extends(DocumentSettings, _super);
    function DocumentSettings() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generateDocumentSettings();
        };
        return _this;
    }
    DocumentSettings.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordDocumentSettingsBtn", cssClass: "e-btn", content: "Generate DOCX", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to apply various document settings to the Word document using Syncfusion JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to configure document properties summary information, custom properties, and page setup settings such as page size, orientation, margins, borders, and vertical alignment using the Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Built-in document properties"),
                        " \u2014 set built-in metadata including title, subject, author, company, manager, category, keywords, application name, and comments."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom document properties"),
                        " \u2014 add custom properties of type string, date, boolean, and numeric, and manage existing custom properties."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page setup options"),
                        " \u2014 configure section page width, height, landscape orientation, margins, vertical alignment, and decorative page borders.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-word-document#working-with-word-document-properties" }, "Working with Word Document Properties")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-sections#creating-a-document-with-different-page-settings" }, "Page Setup"))))));
    };
    return DocumentSettings;
}(sample_base_1.SampleBase));
exports.default = DocumentSettings;
