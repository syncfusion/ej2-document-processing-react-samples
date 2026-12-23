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
// Collections may be exposed as arrays or as list objects with toArray().
var toList = function (c) { return Array.isArray(c) ? c : c.toArray(); };
function generate() {
    return __awaiter(this, void 0, void 0, function () {
        var res, document, _a, _b, _c, body, day, today, formatted, cellPara, table0, para1, table2, table3, contact, setText, setLines, addItems, status, csharp, platform, f;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, fetch('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', { cache: 'no-cache' })];
                case 1:
                    res = _d.sent();
                    if (!res.ok) {
                        throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
                    }
                    _b = (_a = ej2_docx_1.WordDocument).load;
                    _c = Uint8Array.bind;
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    document = _b.apply(_a, [new (_c.apply(Uint8Array, [void 0, _d.sent()]))()]);
                    body = toList(document.sections[0].body.items);
                    day = 86400000, today = new Date();
                    formatted = [];
                    cellPara = function (t, r, c) {
                        return toList(toList(t.rows[r].cells[c].items)[0].items);
                    };
                    table0 = body[0];
                    para1 = toList(body[1].items);
                    table2 = body[2];
                    table3 = body[3];
                    contact = body[5];
                    setText = function (cc, text) {
                        var tr = toList(cc.paragraphItems)[0];
                        tr.text = text;
                        cc.contentControlProperties.lockContents = true;
                        formatted.push(tr);
                    };
                    setLines = function (cc, lines) {
                        cc.paragraphItems.clear();
                        cc.contentControlProperties.multiline = true;
                        for (var i = 0; i < lines.length; i++) {
                            if (i > 0) {
                                cc.paragraphItems.add(new ej2_docx_1.Break(ej2_docx_1.BreakType.LineBreak));
                            }
                            var tr = new ej2_docx_1.TextRange(document);
                            cc.paragraphItems.add(tr);
                            tr.text = lines[i];
                            formatted.push(tr);
                        }
                        cc.contentControlProperties.lockContents = true;
                    };
                    addItems = function (cc, names) {
                        for (var i = 0; i < names.length; i++) {
                            var li = new ej2_docx_1.ContentControlListItem();
                            li.displayText = names[i];
                            li.value = String(i + 2);
                            cc.contentControlProperties.contentControlListItems.add(li);
                        }
                    };
                    status = cellPara(table0, 0, 1)[2];
                    setText(status, 'In-Progress');
                    addItems(status, ['Testing', 'Review', 'Completed']);
                    // ReportDate: last item of paragraph 1
                    setText(para1[para1.length - 1], today.toLocaleDateString());
                    // Project details table
                    setText(cellPara(table2, 0, 1)[0], 'Website for Adventure works cycle'); // ProjectName
                    setText(cellPara(table2, 0, 3)[0], 'Nancy Davolio'); // ProjectManager
                    setText(cellPara(table2, 1, 1)[0], '10'); // TeamSize
                    setText(cellPara(table2, 1, 3)[0], 'Adventure Works Cycle'); // TeamName
                    csharp = cellPara(table2, 2, 1)[0];
                    csharp.contentControlProperties.lockContents = true;
                    csharp.contentControlProperties.isChecked = true;
                    platform = cellPara(table2, 2, 3)[0];
                    setText(platform, 'ASP.NET');
                    addItems(platform, ['ASP.NET MVC', 'ASP.NET Core', 'Blazor']);
                    setText(cellPara(table2, 3, 1)[0], new Date(today.getTime() - 6 * day).toLocaleDateString()); // StartDate
                    setText(cellPara(table2, 3, 3)[1], new Date(today.getTime() - 1 * day).toLocaleDateString()); // EndDate
                    // Vision / Issues / Milestones table (cell 1: [space text, cc])
                    setText(cellPara(table3, 0, 1)[1], 'Launch a website on ' +
                        new Date(today.getTime() + 50 * day).toLocaleDateString() +
                        ' that allows customers to purchase products online and reflects Adventure Works Cycle ' +
                        'having the highest quality and the best products in its category.');
                    setText(cellPara(table3, 1, 1)[1], 'By the end of next month, if we do not have a finalized product image, ' +
                        'we will not be able to meet our deployment deadline.');
                    setLines(cellPara(table3, 2, 1)[1], ['Framed the basic structure of website.', ' Applied for design review.']);
                    setLines(cellPara(table3, 3, 1)[1], ['Prepare design files for development.',
                        ' Start development - Sprint 1 (Homepage & Product Detail Page).']);
                    setLines(cellPara(table3, 4, 1)[1], [
                        new Date(today.getTime() + 15 * day).toLocaleDateString() + ' : Design Approval',
                        ' ' + new Date(today.getTime() + 30 * day).toLocaleDateString() + ' : Development Begins',
                        ' ' + new Date(today.getTime() + 45 * day).toLocaleDateString() + ' : Deployment'
                    ]);
                    // Block content control
                    contact.contentControlProperties.lockContents = true;
                    for (f = 0; f < formatted.length; f++) {
                        formatted[f].characterFormat.fontName = 'Century Gothic';
                        formatted[f].characterFormat.fontSize = 12;
                        formatted[f].characterFormat.textColor = ej2_docx_1.Color.Black;
                    }
                    document.save('FormFillingAndProtection.docx');
                    return [2 /*return*/];
            }
        });
    });
}
function downloadTemplate(url, fileName) {
    fetch(url, { cache: 'no-cache' })
        .then(function (res) {
        if (!res.ok) {
            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
        }
        return res.blob();
    })
        .then(function (blob) {
        var objectUrl = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = objectUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(objectUrl);
    })
        .catch(function (err) { console.error('View Template failed:', err); });
}
var FormFillingAndProtection = /** @class */ (function (_super) {
    __extends(FormFillingAndProtection, _super);
    function FormFillingAndProtection() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generate();
        };
        return _this;
    }
    FormFillingAndProtection.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordViewTemplateFormFillingBtn", cssClass: "e-btn", content: "View Template", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { return downloadTemplate('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', 'ContentControlTemplate.docx'); } }),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordFormFillingBtn", cssClass: "e-btn", content: "Generate Document", style: { marginLeft: '10px', width: '150px', textTransform: 'capitalize' }, onClick: function () { generate().catch(function (err) { console.error('Generate DOCX failed:', err); }); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to fill a form and protect the content controls in an existing Word document using the Syncfusion JavaScript Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample loads a Word template that contains content controls, fills the text, date, drop-down and check box content controls with data, and locks their contents to protect them from editing, then downloads the updated DOCX document using the Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Fill content controls"),
                        " \u2014 set the text of inline content controls in tables and paragraphs."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Drop-down and check box"),
                        " \u2014 add list items to a drop-down content control and check a check box content control."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Protect content"),
                        " \u2014 set ",
                        React.createElement("code", null, "lockContents"),
                        " on inline and block content controls.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-content-controls" }, "Working with Content Controls"))))));
    };
    return FormFillingAndProtection;
}(sample_base_1.SampleBase));
exports.default = FormFillingAndProtection;
