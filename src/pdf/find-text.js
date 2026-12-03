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
exports.FindText = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_data_extract_1 = require("@syncfusion/ej2-pdf-data-extract");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var FindText = /** @class */ (function (_super) {
    __extends(FindText, _super);
    function FindText(props) {
        var _this = _super.call(this, props) || this;
        _this.fileInputRef = React.createRef();
        _this.resultTextareaRef = React.createRef();
        _this.errorMessageRef = React.createRef();
        _this.successMessageRef = React.createRef();
        _this.searchTextInputRef = React.createRef();
        _this.matchCaseCheckboxRef = React.createRef();
        _this.wholeWordCheckboxRef = React.createRef();
        _this.findBtnRef = React.createRef();
        _this.DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
        _this.DEFAULT_FILENAME = 'PDF Succinctly.pdf';
        _this.readFileAsBytes = function (file) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        var reader = new FileReader();
                        reader.onload = function () {
                            if (reader.result instanceof ArrayBuffer) {
                                resolve(new Uint8Array(reader.result));
                            }
                            else {
                                reject(new Error('Failed to read file'));
                            }
                        };
                        reader.onerror = function () {
                            reject(new Error('File reading error'));
                        };
                        reader.readAsArrayBuffer(file);
                    })];
            });
        }); };
        _this.readFromPdfResources = function (url) { return __awaiter(_this, void 0, void 0, function () {
            var res, buf;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch(url)];
                    case 1:
                        res = _a.sent();
                        if (!res.ok) {
                            throw new Error("Failed to fetch PDF: ".concat(res.status, " ").concat(res.statusText));
                        }
                        return [4 /*yield*/, res.arrayBuffer()];
                    case 2:
                        buf = _a.sent();
                        return [2 /*return*/, new Uint8Array(buf)];
                }
            });
        }); };
        _this.showError = function (message) {
            _this.setState({ errorMessage: message, successMessage: '' });
        };
        _this.showSuccess = function (message) {
            _this.setState({ successMessage: message, errorMessage: '' });
        };
        _this.clearMessages = function () {
            _this.setState({ errorMessage: '', successMessage: '' });
        };
        _this.handleFileChange = function () {
            var _a, _b;
            var file = (_b = (_a = _this.fileInputRef.current) === null || _a === void 0 ? void 0 : _a.files) === null || _b === void 0 ? void 0 : _b[0];
            if (file) {
                _this.setState({
                    selectedFile: file,
                    filenameDisplay: file.name
                });
                _this.clearMessages();
            }
        };
        _this.handleSearchTextChange = function (e) {
            _this.setState({ searchText: e.target.value });
        };
        _this.handleMatchCaseChange = function (e) {
            _this.setState({ matchCase: e.target.checked });
        };
        _this.handleWholeWordChange = function (e) {
            _this.setState({ wholeWord: e.target.checked });
        };
        _this.handleFindText = function () { return __awaiter(_this, void 0, void 0, function () {
            var searchText, pdfBytes, pdf, extractor, options, results, occurrences_1, totalMatches_1, resultText_1, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        searchText = this.state.searchText.trim();
                        if (!searchText) {
                            this.showError('Please enter text to search.');
                            return [2 /*return*/];
                        }
                        this.clearMessages();
                        this.setState({ resultText: '' });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, , 7]);
                        pdfBytes = void 0;
                        if (!this.state.selectedFile) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.readFileAsBytes(this.state.selectedFile)];
                    case 2:
                        pdfBytes = _a.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.readFromPdfResources(this.state.currentPdfUrl)];
                    case 4:
                        pdfBytes = _a.sent();
                        _a.label = 5;
                    case 5:
                        pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                        extractor = new ej2_pdf_data_extract_1.PdfDataExtractor(pdf);
                        options = {
                            caseSensitive: this.state.matchCase,
                            wholeWord: this.state.wholeWord
                        };
                        results = extractor.findTextSync(searchText, options);
                        occurrences_1 = [];
                        totalMatches_1 = 0;
                        // Collect all occurrences with coordinates
                        results.searchResults.forEach(function (boundsCollection, pageNumber) {
                            boundsCollection.forEach(function (rectangle) {
                                occurrences_1.push({
                                    pageNumber: pageNumber,
                                    x: rectangle.x,
                                    y: rectangle.y,
                                    width: rectangle.width,
                                    height: rectangle.height
                                });
                                totalMatches_1++;
                            });
                        });
                        pdf.destroy();
                        // Display results
                        if (totalMatches_1 > 0) {
                            resultText_1 = "The text \"".concat(searchText, "\" appears ").concat(totalMatches_1, " times in this document\n");
                            occurrences_1.forEach(function (occurrence, index) {
                                resultText_1 += "Occurrence ".concat(index + 1, " is on page ").concat(occurrence.pageNumber, " with the following coordinates: ");
                                resultText_1 += "X:".concat(occurrence.x, "; Y:").concat(occurrence.y, "; Width:").concat(occurrence.width, "; Height:").concat(occurrence.height, "\n");
                            });
                            this.setState({ resultText: resultText_1 });
                            this.showSuccess("Search complete. Found ".concat(totalMatches_1, " match(es)."));
                        }
                        else {
                            this.setState({ resultText: "No matches found for \"".concat(searchText, "\" in the PDF.") });
                            this.showError('Search complete. No matches found.');
                        }
                        return [3 /*break*/, 7];
                    case 6:
                        error_1 = _a.sent();
                        this.showError(error_1 instanceof Error ? error_1.message : 'An error occurred during search');
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        _this.state = {
            selectedFile: null,
            currentPdfUrl: _this.DEFAULT_PDF_URL,
            filenameDisplay: _this.DEFAULT_FILENAME,
            searchText: 'PDF',
            matchCase: false,
            wholeWord: false,
            resultText: '',
            errorMessage: '',
            successMessage: ''
        };
        return _this;
    }
    FindText.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("style", null, "\n                        table {\n                            width: 100%;\n                            border-collapse: collapse;\n                        }\n                        td {\n                            vertical-align: top;\n                        }\n                        #resultTextarea {\n                            height: 200px;\n                            background: transparent;\n                        }\n                        label {\n                            display: block;\n                            margin-bottom: 10px;\n                            font-weight: 500;\n                        }\n                        #searchText {\n                            margin-left: 15px;\n                            margin-bottom: 10px;\n                            width: 200px;\n                            background: transparent;\n                        }\n                        textarea {\n                            width: 100%;\n                            height: 100px;\n                            resize: vertical;\n                        }\n                        .error {\n                            color: #d32f2f;\n                            margin-top: 10px;\n                            padding: 10px;\n                            background-color: #ffebee;\n                            border-radius: 4px;\n                            display: none;\n                        }\n                        .error.show {\n                            display: block;\n                        }\n                        .success {\n                            color: #388e3c;\n                            margin-top: 10px;\n                            padding: 10px;\n                            background-color: #e8f5e9;\n                            border-radius: 4px;\n                            display: none;\n                        }\n                        .success.show {\n                            display: block;\n                        }\n                        .choose-btn {\n                            margin-top: 15px;\n                        }\n                        .file-input {\n                            position: absolute;\n                            width: 1px;\n                            height: 1px;\n                            padding: 0;\n                            margin: -1px;\n                            overflow: hidden;\n                            clip: rect(0, 0, 0, 0);\n                            border: 0;\n                        }\n                        .file-name {\n                            color: #6b7280;\n                            margin-left: 8px;\n                        }\n                        #findBtn {\n                            width: 150px;\n                            margin-bottom: 15px;\n                        }\n                        .text-class {\n                            font-weight: bold;\n                        }\n                        .search-label {\n                            display: inline-flex;\n                        }\n                    "),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv" },
                    React.createElement("span", { className: "rowdiv" }, "Click the button to find text in PDF document using JavaScript PDF Library."),
                    React.createElement("div", { className: "tablediv" },
                        React.createElement("div", { className: "rowdiv" },
                            React.createElement("br", null),
                            React.createElement("span", { className: "text-class" }, "Choose a PDF file to perform find text"),
                            React.createElement("div", { className: "celldiv" },
                                React.createElement("table", null,
                                    React.createElement("tbody", null,
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("input", { ref: this.fileInputRef, id: "fileInput", className: "file-input", type: "file", accept: "application/pdf", onChange: this.handleFileChange }),
                                                React.createElement("label", { htmlFor: "fileInput", className: "e-btn choose-btn" }, "Choose File"),
                                                React.createElement("span", { className: "file-name" }, this.state.filenameDisplay))),
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("strong", null,
                                                    React.createElement("label", { className: "search-label", htmlFor: "searchText" }, "Enter the text to search in the PDF:")),
                                                React.createElement("input", { ref: this.searchTextInputRef, id: "searchText", type: "text", className: "e-input", placeholder: "Enter text to find", value: this.state.searchText, onChange: this.handleSearchTextChange }))),
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', marginRight: '30px' } },
                                                    React.createElement("input", { ref: this.matchCaseCheckboxRef, type: "checkbox", id: "matchCaseCheckbox", style: { marginRight: '8px', marginTop: '0px' }, checked: this.state.matchCase, onChange: this.handleMatchCaseChange }),
                                                    "Match Case"),
                                                React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center' } },
                                                    React.createElement("input", { ref: this.wholeWordCheckboxRef, type: "checkbox", id: "wholeWordCheckbox", style: { marginRight: '8px', marginTop: '0px' }, checked: this.state.wholeWord, onChange: this.handleWholeWordChange }),
                                                    "Whole Word"))),
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement(ej2_react_buttons_1.ButtonComponent, { ref: this.findBtnRef, id: "findBtn", cssClass: "e-btn", type: "button", onClick: this.handleFindText }, "Find Text"))),
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("strong", null,
                                                    React.createElement("label", { htmlFor: "resultTextarea" }, "Find Text Results:")),
                                                React.createElement("textarea", { ref: this.resultTextareaRef, id: "resultTextarea", className: "e-input", readOnly: true, value: this.state.resultText })))))))),
                    React.createElement("div", { ref: this.errorMessageRef, id: "errorMessage", className: "error ".concat(this.state.errorMessage ? 'show' : '') }, this.state.errorMessage),
                    React.createElement("div", { ref: this.successMessageRef, id: "successMessage", className: "success ".concat(this.state.successMessage ? 'show' : '') }, this.state.successMessage))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to search for specific text in a PDF document and retrieve the pages where the text appears.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive text search and find features of the Syncfusion JavaScript PDF Library. It showcases how to search for specific text in PDF documents with advanced search options including case-sensitive matching and whole-word searching. The sample demonstrates how to locate text occurrences, retrieve page numbers, and enable quick navigation to search results within PDF documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text search functionality"),
                        " - Search for specific text strings within PDF documents and retrieve all occurrences."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Case-sensitive search"),
                        " - Perform case-sensitive text searches to find exact matches with matching letter case."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Whole word search"),
                        " - Search for complete words only, excluding partial word matches within larger words."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page-level results"),
                        " - Retrieve page numbers and locations where search text is found for quick navigation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple occurrences"),
                        " - Find all instances of search text throughout the entire document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Search result navigation"),
                        " - Retrieve position information to enable direct navigation to search results.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#find-text" }, "Text Search")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#search-for-multiple-text-values-and-get-the-bounds" }, "Searching Multiple Text in PDF"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return FindText;
}(React.Component));
exports.FindText = FindText;
