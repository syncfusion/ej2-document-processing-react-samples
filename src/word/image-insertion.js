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
var IMAGE_URL = 'https://document.syncfusion.com/content/word-resources/Image.png';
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
function generateImageInsertion() {
    return __awaiter(this, void 0, void 0, function () {
        var imageBytes, doc, paragraph, picture;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchImageBytes(IMAGE_URL)];
                case 1:
                    imageBytes = _a.sent();
                    doc = ej2_docx_1.WordDocument.create();
                    paragraph = doc.sections[0].paragraphs[0];
                    paragraph.appendText('This paragraph has picture. ');
                    picture = paragraph.appendImage(imageBytes);
                    picture.textWrappingStyle = ej2_docx_1.TextWrappingStyle.Square;
                    picture.horizontalOrigin = ej2_docx_1.HorizontalOrigin.Page;
                    picture.verticalOrigin = ej2_docx_1.VerticalOrigin.Paragraph;
                    picture.width = 150;
                    picture.height = 100;
                    picture.horizontalPosition = 200;
                    picture.verticalPosition = 150;
                    picture.lockAspectRatio = true;
                    picture.name = 'PictureName';
                    picture.horizontalAlignment = ej2_docx_1.HorizontalAlignment.Center;
                    picture.verticalAlignment = ej2_docx_1.VerticalAlignment.Bottom;
                    picture.rotation = 45;
                    doc.save('ImageInsertion.docx');
                    return [2 /*return*/];
            }
        });
    });
}
var ImageInsertion = /** @class */ (function (_super) {
    __extends(ImageInsertion, _super);
    function ImageInsertion() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void generateImageInsertion();
        };
        return _this;
    }
    ImageInsertion.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordImageInsertionBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates insertion of an image in a Word document using the JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates inserting an image into a Word document using the Syncfusion JavaScript Word Library. It adds a picture to a paragraph, customizes its size, position, text wrapping, alignment, rotation, and flip properties, and then downloads the generated DOCX document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Image insertion"),
                        " \u2014 add a picture with ",
                        React.createElement("code", null, "paragraph.appendImage"),
                        "."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text wrapping"),
                        " \u2014 set wrapping style so the image is positioned independently of inline text."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Position and size"),
                        " \u2014 control origin, position, width, height, and aspect ratio."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Alignment and transform"),
                        " \u2014 apply horizontal and vertical alignment, rotation, and flip.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-images" }, "Working with Images")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-paragraph" }, "Working with Paragraph"))))));
    };
    return ImageInsertion;
}(sample_base_1.SampleBase));
exports.default = ImageInsertion;
