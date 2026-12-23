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
exports.createPresentationWithImage = void 0;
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
function createPresentationWithImage() {
    var _a, _b, _c, _d;
    return __awaiter(this, void 0, void 0, function () {
        var IMAGE_URL1, IMAGE_URL2, imageBytes1, imageBytes2, presentation, slide1, heading, paragraphs, paragraph, subheading, paragraphs1, paragraph1, slide2, heading3, imgW, imgH;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/intro.png';
                    IMAGE_URL2 = 'https://document.syncfusion.com/content/powerpoint-resources/model.png';
                    return [4 /*yield*/, fetchBytes(IMAGE_URL1)];
                case 1:
                    imageBytes1 = _e.sent();
                    return [4 /*yield*/, fetchBytes(IMAGE_URL2)];
                case 2:
                    imageBytes2 = _e.sent();
                    presentation = ej2_pptx_1.Presentation.create();
                    slide1 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    // Image fully fitted to the slide
                    slide1.shapes.addPicture({
                        data: imageBytes1,
                        name: 'Cover Image',
                        bounds: { x: 0, y: 0, width: 960, height: 540 }
                    });
                    heading = slide1.shapes.addTextBox({
                        name: 'Title',
                        bounds: { x: 265, y: 191, width: 480, height: 36 }
                    });
                    heading.addText('Adventure Works', { bold: true, fontSize: 40, color: '#ffffff' });
                    paragraphs = (_b = (_a = heading.textBody) === null || _a === void 0 ? void 0 : _a.paragraphs) !== null && _b !== void 0 ? _b : [];
                    paragraph = paragraphs[paragraphs.length - 1];
                    if (paragraph !== undefined) {
                        paragraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Bottom;
                    }
                    subheading = slide1.shapes.addTextBox({
                        name: 'Subtitle',
                        bounds: { x: 265, y: 234, width: 480, height: 60 }
                    });
                    subheading.addText('A brief presentation', { fontSize: 10, color: '#ffffff' });
                    paragraphs1 = (_d = (_c = subheading.textBody) === null || _c === void 0 ? void 0 : _c.paragraphs) !== null && _d !== void 0 ? _d : [];
                    paragraph1 = paragraphs1[paragraphs1.length - 1];
                    if (paragraph1 !== undefined) {
                        paragraph1.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Left;
                    }
                    slide2 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    heading3 = slide2.shapes.addTextBox({
                        name: 'Heading',
                        bounds: { x: 40, y: 24, width: 300, height: 50 }
                    });
                    heading3.addText('Our business model', { bold: true, fontSize: 30 });
                    imgW = 700;
                    imgH = (306 / 1055) * imgW;
                    slide2.shapes.addPicture({
                        data: imageBytes2,
                        name: 'Center Image',
                        bounds: {
                            x: 130,
                            y: 168.5,
                            width: imgW,
                            height: imgH
                        }
                    });
                    // ---------- Save ----------
                    return [4 /*yield*/, presentation.save('Image.pptx')];
                case 3:
                    // ---------- Save ----------
                    _e.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithImage = createPresentationWithImage;
var Image = /** @class */ (function (_super) {
    __extends(Image, _super);
    function Image() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void createPresentationWithImage();
        };
        return _this;
    }
    Image.prototype.render = function () {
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
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "imageBtn", cssClass: "e-btn", content: "Create Presentation", onClick: this.generate })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a PowerPoint presentation with images from scratch using the JavaScript PowerPoint Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to create a PowerPoint presentation from scratch and add images to the PowerPoint slides."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Create presentation from scratch"),
                        " - Create PowerPoint presentations programmatically using an intuitive object model."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add images"),
                        " - Insert images into slides with precise control over bounds and positioning."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Customize slide layouts"),
                        " - Use different slide layouts including blank layouts for full customization."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add text overlays"),
                        " - Combine images with text boxes for enhanced visual presentation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text formatting"),
                        " - Apply formatting such as font size, color, bold, and alignment to text elements.")))));
    };
    return Image;
}(sample_base_1.SampleBase));
exports.default = Image;
