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
function generate(latex) {
    return __awaiter(this, void 0, void 0, function () {
        var res, doc, _a, _b, _c, math;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, fetch('https://document.syncfusion.com/content/word-resources/EditEquationLaTeXInput.docx', { cache: 'no-cache' })];
                case 1:
                    res = _d.sent();
                    if (!res.ok) {
                        throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
                    }
                    _b = (_a = ej2_docx_1.WordDocument).load;
                    _c = Uint8Array.bind;
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    doc = _b.apply(_a, [new (_c.apply(Uint8Array, [void 0, _d.sent()]))()]);
                    math = doc.body.paragraphs[2].items[0];
                    if (math && latex) {
                        math.mathParagraph.latex = latex;
                    }
                    doc.save('EditEquationLaTeX.docx');
                    return [2 /*return*/];
            }
        });
    });
}
var EditLatex = /** @class */ (function (_super) {
    __extends(EditLatex, _super);
    function EditLatex() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.inputRef = React.createRef();
        _this.generate = function () {
            generate(_this.inputRef.current ? _this.inputRef.current.value : '').catch(function (err) { console.error('Generate DOCX failed:', err); });
        };
        return _this;
    }
    EditLatex.prototype.render = function () {
        var _this = this;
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
                                        React.createElement("td", null,
                                            React.createElement("br", null),
                                            React.createElement("label", { htmlFor: "wordEditLatexLatex" }, "LaTeX to edit equation:"),
                                            React.createElement("br", null),
                                            React.createElement("input", { id: "wordEditLatexLatex", ref: this.inputRef, className: "e-input", type: "text", style: { width: '100%' }, defaultValue: "\\frac{d}{dx}\\left({x}^{2}\\right)=k{x}^{k-1}" }))),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordViewTemplateLatexBtn", cssClass: "e-btn", content: "View Template", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { return downloadTemplate('https://document.syncfusion.com/content/word-resources/EditEquationLaTeXInput.docx', 'EditEquationLaTeXInput.docx'); } }),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordEditLatexBtn", cssClass: "e-btn", content: "Generate Document", style: { marginLeft: '10px', width: '150px', textTransform: 'capitalize' }, onClick: function () { generate(_this.inputRef.current ? _this.inputRef.current.value : '').catch(function (err) { console.error('Generate DOCX failed:', err); }); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to modify a mathematical equation using LaTeX in a Word document using Syncfusion JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample loads a Word document with an equation and replaces it with the LaTeX expression entered in the property panel, then downloads the updated DOCX document using the Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Load document"),
                        " \u2014 open an existing Word document with an equation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Edit with LaTeX"),
                        " \u2014 update the equation through ",
                        React.createElement("code", null, "mathParagraph.latex"),
                        ".")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-latex" }, "Working with LaTeX"))))));
    };
    return EditLatex;
}(sample_base_1.SampleBase));
exports.default = EditLatex;
