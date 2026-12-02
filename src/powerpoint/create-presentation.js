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
exports.createPresentation = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pptx_1 = require("@syncfusion/ej2-pptx");
function fetchBytes(url) {
    return __awaiter(this, void 0, void 0, function () {
        var response, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok) {
                        throw new Error("Failed to load ".concat(url, ": ").concat(response.status, " ").concat(response.statusText));
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
            }
        });
    });
}
function createPresentation() {
    return __awaiter(this, void 0, void 0, function () {
        var IMAGE_URL1, IMAGE_URL2, presentation, cycleLogo, adventure, firstSlide, titleBox1, titlePara1, titleText1, contentBox, para1, para2, secondSlide, titleBox2, titlePara2, titleText2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';
                    IMAGE_URL2 = 'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';
                    presentation = ej2_pptx_1.Presentation.create();
                    return [4 /*yield*/, fetchBytes(IMAGE_URL1)];
                case 1:
                    cycleLogo = _a.sent();
                    return [4 /*yield*/, fetchBytes(IMAGE_URL2)];
                case 2:
                    adventure = _a.sent();
                    firstSlide = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleBox1 = firstSlide.shapes.addTextBox({
                        bounds: {
                            x: 55,
                            y: 23,
                            width: 853,
                            height: 72
                        }
                    });
                    titlePara1 = titleBox1.textBody.addParagraph();
                    titlePara1.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                    titleText1 = titlePara1.addTextPart('Adventure Works Cycles');
                    titleText1.font.fontSize = 36;
                    contentBox = firstSlide.shapes.addTextBox({
                        bounds: {
                            x: 66,
                            y: 132,
                            width: 543,
                            height: 350
                        }
                    });
                    para1 = contentBox.textBody.addParagraph();
                    para1.firstLineIndent = -22;
                    para1.lineSpacing = {
                        type: ej2_pptx_1.TextSpacingType.Points,
                        value: 38
                    };
                    para1.spaceBefore = {
                        type: ej2_pptx_1.TextSpacingType.Points,
                        value: 10
                    };
                    para1.addTextPart('Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.');
                    para2 = contentBox.textBody.addParagraph();
                    para2.firstLineIndent = -22;
                    para2.lineSpacing = {
                        type: ej2_pptx_1.TextSpacingType.Points,
                        value: 38
                    };
                    para2.spaceBefore = {
                        type: ej2_pptx_1.TextSpacingType.Points,
                        value: 10
                    };
                    para2.addTextPart('The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.');
                    firstSlide.shapes.addPicture({
                        data: cycleLogo,
                        bounds: {
                            x: 620,
                            y: 246,
                            width: 328,
                            height: 123
                        }
                    });
                    secondSlide = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleBox2 = secondSlide.shapes.addTextBox({
                        bounds: {
                            x: 62,
                            y: 22,
                            width: 830,
                            height: 66
                        }
                    });
                    titlePara2 = titleBox2.textBody.addParagraph();
                    titlePara2.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                    titleText2 = titlePara2.addTextPart('About Adventure Works Cycles');
                    titleText2.font.fontName = 'Calibri';
                    titleText2.font.fontSize = 40;
                    secondSlide.shapes.addPicture({
                        data: adventure,
                        bounds: {
                            x: 172,
                            y: 155,
                            width: 643,
                            height: 256
                        }
                    });
                    // Save
                    return [4 /*yield*/, presentation.save('CreatePresentation.pptx')];
                case 3:
                    // Save
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentation = createPresentation;
var CreatePresentation = /** @class */ (function (_super) {
    __extends(CreatePresentation, _super);
    function CreatePresentation() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void createPresentation();
        };
        return _this;
    }
    CreatePresentation.prototype.render = function () {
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
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "createpresentationbtn", cssClass: "e-btn", content: "Create Presentation", onClick: this.generate })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates a PowerPoint presentation from scratch using the Javascript PowerPoint Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample shows how to create a PowerPoint presentation, add slides, insert text boxes and paragraphs, and embed images. It also covers saving the completed presentation as a PPTX file."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Create and edit PowerPoint presentations."),
                    React.createElement("li", null, "Add slides with layouts."),
                    React.createElement("li", null, "Insert text boxes and format text."),
                    React.createElement("li", null, "Embed pictures in slides."),
                    React.createElement("li", null, "Save presentations as PPTX files.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" }, "Overview")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/getting-started" }, "Getting Started"))))));
    };
    return CreatePresentation;
}(sample_base_1.SampleBase));
exports.default = CreatePresentation;
