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
exports.findAndReplace = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pptx_1 = require("@syncfusion/ej2-pptx");
var inputTemplateUrl = 'https://document.syncfusion.com/content/powerpoint-resources/FindAndReplaceInput.pptx';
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
        .catch(function (err) {
        console.error('View Template failed:', err);
    });
}
function findAndReplace(findUsing, findText, replaceText, findRegex, replaceTextRegex, matchCase, matchWholeWord, replaceFirst) {
    return __awaiter(this, void 0, void 0, function () {
        var response, pptxBytes, _a, presentation, textSelection, textSelections, _i, textSelections_1, textSelection, regex, textSelections, _b, textSelections_2, textSelection;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, fetch(inputTemplateUrl)];
                case 1:
                    response = _c.sent();
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2:
                    pptxBytes = new (_a.apply(Uint8Array, [void 0, _c.sent()]))();
                    return [4 /*yield*/, ej2_pptx_1.Presentation.open(pptxBytes)];
                case 3:
                    presentation = _c.sent();
                    if (findUsing === '0') {
                        if (replaceFirst) {
                            textSelection = presentation.find(findText, matchCase, matchWholeWord);
                            if (textSelection) {
                                textSelection.getAsOneTextPart().text = replaceText;
                            }
                        }
                        else {
                            textSelections = presentation.findAll(findText, matchCase, matchWholeWord);
                            for (_i = 0, textSelections_1 = textSelections; _i < textSelections_1.length; _i++) {
                                textSelection = textSelections_1[_i];
                                textSelection.getAsOneTextPart().text = replaceText;
                            }
                        }
                    }
                    else {
                        regex = new RegExp(findRegex, 'g');
                        textSelections = presentation.findAll(regex);
                        for (_b = 0, textSelections_2 = textSelections; _b < textSelections_2.length; _b++) {
                            textSelection = textSelections_2[_b];
                            textSelection.getAsOneTextPart().text = replaceTextRegex;
                        }
                    }
                    return [4 /*yield*/, presentation.save('FindAndReplace.pptx')];
                case 4:
                    _c.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.findAndReplace = findAndReplace;
var FindAndReplace = /** @class */ (function (_super) {
    __extends(FindAndReplace, _super);
    function FindAndReplace(props) {
        var _this = _super.call(this, props) || this;
        _this.handleFindUsingChange = function (e) {
            var selectedValue = e.target.value;
            _this.setState({
                findUsing: selectedValue,
                matchCase: false,
                matchWholeWord: false,
                replaceFirst: false,
            });
        };
        _this.handleViewTemplate = function () {
            downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');
        };
        _this.handleReplace = function () {
            var _a = _this.state, findUsing = _a.findUsing, findText = _a.findText, replaceText = _a.replaceText, findRegex = _a.findRegex, replaceTextRegex = _a.replaceTextRegex, matchCase = _a.matchCase, matchWholeWord = _a.matchWholeWord, replaceFirst = _a.replaceFirst;
            void findAndReplace(findUsing, findText, replaceText, findRegex, replaceTextRegex, matchCase, matchWholeWord, replaceFirst);
        };
        _this.state = {
            findUsing: '0',
            findText: '{product}',
            replaceText: 'Service',
            findRegex: '{[A-Za-z]+}',
            replaceTextRegex: 'Service',
            matchCase: false,
            matchWholeWord: false,
            replaceFirst: false,
        };
        return _this;
    }
    FindAndReplace.prototype.render = function () {
        var _this = this;
        var isRegex = this.state.findUsing === '1';
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    "Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document.",
                    React.createElement("div", { style: { marginTop: '10px', display: 'flex', alignItems: 'center' } },
                        React.createElement("span", { style: { marginRight: '10px' } }, "Find using:"),
                        React.createElement("select", { id: "findUsing", className: "e-input", style: { width: 'auto' }, value: this.state.findUsing, onChange: this.handleFindUsingChange },
                            React.createElement("option", { value: "0" }, "Text"),
                            React.createElement("option", { value: "1" }, "Regex"))),
                    !isRegex && (React.createElement("div", { style: { marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }, id: "findTextContainer" },
                        React.createElement("span", { style: { marginRight: '10px' } }, "Text to Find :"),
                        React.createElement("input", { type: "text", id: "findText", className: "e-input", value: this.state.findText, style: { width: '300px', marginRight: '20px' }, onChange: function (e) { return _this.setState({ findText: e.target.value }); } }),
                        React.createElement("span", { style: { marginRight: '10px' } }, "Text to Replace :"),
                        React.createElement("input", { type: "text", id: "replaceText", className: "e-input", value: this.state.replaceText, style: { width: '300px' }, onChange: function (e) { return _this.setState({ replaceText: e.target.value }); } }))),
                    isRegex && (React.createElement("div", { style: { marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }, id: "findRegexContainer" },
                        React.createElement("span", { style: { marginRight: '10px' } }, "Regex to Find :"),
                        React.createElement("input", { type: "text", id: "findRegex", className: "e-input", value: this.state.findRegex, style: { width: '300px', marginRight: '20px' }, onChange: function (e) { return _this.setState({ findRegex: e.target.value }); } }),
                        React.createElement("span", { style: { marginRight: '10px' } }, "Text to Replace :"),
                        React.createElement("input", { type: "text", id: "replaceTextRegex", className: "e-input", value: this.state.replaceTextRegex, style: { width: '300px' }, onChange: function (e) { return _this.setState({ replaceTextRegex: e.target.value }); } }))),
                    React.createElement("div", { style: { marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' } },
                        React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' } },
                            React.createElement("input", { type: "checkbox", id: "matchCase", style: { marginRight: '8px', marginTop: '0px' }, checked: this.state.matchCase, disabled: isRegex, onChange: function (e) { return _this.setState({ matchCase: e.target.checked }); } }),
                            "Match case"),
                        React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' } },
                            React.createElement("input", { type: "checkbox", id: "matchWholeWord", style: { marginRight: '8px', marginTop: '0px' }, checked: this.state.matchWholeWord, disabled: isRegex, onChange: function (e) { return _this.setState({ matchWholeWord: e.target.checked }); } }),
                            "Match whole word"),
                        React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' } },
                            React.createElement("input", { type: "checkbox", id: "replaceFirst", style: { marginRight: '8px', marginTop: '0px' }, checked: this.state.replaceFirst, disabled: isRegex, onChange: function (e) { return _this.setState({ replaceFirst: e.target.checked }); } }),
                            "Replace only the first occurrence")),
                    React.createElement("div", { style: { marginTop: '15px' } },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "viewTemplate", cssClass: "e-btn", content: "View Input Template", style: { marginRight: '10px' }, onClick: this.handleViewTemplate }),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "findAndReplace", cssClass: "e-btn", content: "Replace", onClick: this.handleReplace })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates how to find and replace text in a PowerPoint presentation using the",
                    ' ',
                    React.createElement("a", { href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview", style: { textDecoration: 'none' } }, "JavaScript PowerPoint library"),
                    ".")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to find and replace text in an existing PowerPoint presentation using text matching or regular expressions."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Find using text"),
                        " - Find and replace text with options to match case and whole word."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Find using regular expressions"),
                        " - Search and replace text based on regex patterns."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Replace first or all occurrences"),
                        " - Replace only the first occurrence or all occurrences across the presentation.")))));
    };
    return FindAndReplace;
}(sample_base_1.SampleBase));
exports.default = FindAndReplace;
