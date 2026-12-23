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
exports.addHeadersAndFooters = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pptx_1 = require("@syncfusion/ej2-pptx");
var inputTemplateUrl = 'https://document.syncfusion.com/content/powerpoint-resources/HeaderFooterTemplate.pptx';
function addHeadersAndFooters() {
    return __awaiter(this, void 0, void 0, function () {
        var response, pptxBytes, _a, presentation, _i, _b, slide, notesSlide;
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
                    // Add date-time, footer, and slide number to all slides.
                    for (_i = 0, _b = presentation.slides; _i < _b.length; _i++) {
                        slide = _b[_i];
                        slide.headersFooters.dateAndTime.visible = true;
                        slide.headersFooters.footer.visible = true;
                        slide.headersFooters.footer.text = 'Footer';
                        slide.headersFooters.slideNumber.visible = true;
                    }
                    notesSlide = presentation.slides[0].addNotesSlide();
                    // Add a header to the notes slide.
                    notesSlide.headersFooters.header.visible = true;
                    notesSlide.headersFooters.header.text = 'Header';
                    // Save the presentation.
                    return [4 /*yield*/, presentation.save('HeaderFooter.pptx')];
                case 4:
                    // Save the presentation.
                    _c.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.addHeadersAndFooters = addHeadersAndFooters;
var HeaderAndFooter = /** @class */ (function (_super) {
    __extends(HeaderAndFooter, _super);
    function HeaderAndFooter() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void addHeadersAndFooters();
        };
        return _this;
    }
    HeaderAndFooter.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { style: { width: '100%' } },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PowerPoint presentation generated using JavaScript PowerPoint library. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.")))),
                            React.createElement("div", { style: { paddingTop: '22px' } },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "headerAndFooterBtn", cssClass: "e-btn", content: "Create Presentation", onClick: this.generate })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to add headers and footers to slides and notes slides in a PowerPoint presentation using the JavaScript PowerPoint Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to configure slide headers and footers including date-time, footer text, and slide numbers, as well as adding a notes slide header using the JavaScript PowerPoint Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add slide headers and footers"),
                        " - Show footer text, slide numbers, and date-time on every slide."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add notes slide headers"),
                        " - Add a header to the notes slide for printed handouts."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Customize footer text"),
                        " - Set custom footer text on all slides.")))));
    };
    return HeaderAndFooter;
}(sample_base_1.SampleBase));
exports.default = HeaderAndFooter;
