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
exports.Encryption = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var Encryption = /** @class */ (function (_super) {
    __extends(Encryption, _super);
    function Encryption(props) {
        var _this = _super.call(this, props) || this;
        _this.userPasswordRef = React.createRef();
        _this.ownerPasswordRef = React.createRef();
        _this.encryptBtnRef = React.createRef();
        _this.handleEncryptionTypeChange = function (e) {
            _this.setState({ encryptionType: e.target.value });
        };
        _this.handleUserPasswordChange = function (e) {
            _this.setState({ userPassword: e.target.value });
        };
        _this.handleOwnerPasswordChange = function (e) {
            _this.setState({ ownerPassword: e.target.value });
        };
        _this.readFromPdfResources = function (fileName) { return __awaiter(_this, void 0, void 0, function () {
            var res, buf;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch(fileName)];
                    case 1:
                        res = _a.sent();
                        if (!res.ok)
                            throw new Error("Failed to fetch ".concat(fileName, ": ").concat(res.status, " ").concat(res.statusText));
                        return [4 /*yield*/, res.arrayBuffer()];
                    case 2:
                        buf = _a.sent();
                        return [2 /*return*/, new Uint8Array(buf)];
                }
            });
        }); };
        _this.encryptPdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var _a, encryptionType, userPassword, ownerPassword, pdf, settings, page, graphics, black, font, smallFont, encType, keySize, algorithm, keySizeMatch, text;
            return __generator(this, function (_b) {
                _a = this.state, encryptionType = _a.encryptionType, userPassword = _a.userPassword, ownerPassword = _a.ownerPassword;
                try {
                    pdf = new ej2_pdf_1.PdfDocument();
                    settings = new ej2_pdf_1.PdfPageSettings({ margins: new ej2_pdf_1.PdfMargins(0) });
                    page = pdf.addPage(settings);
                    graphics = page.graphics;
                    black = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                    font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 14, ej2_pdf_1.PdfFontStyle.bold);
                    smallFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 11, ej2_pdf_1.PdfFontStyle.bold);
                    encType = ej2_pdf_1.PdfEncryptionType.aesBit128;
                    switch (encryptionType) {
                        case "40_RC4":
                            encType = ej2_pdf_1.PdfEncryptionType.rc4Bit40;
                            break;
                        case "128_RC4":
                            encType = ej2_pdf_1.PdfEncryptionType.rc4Bit128;
                            break;
                        case "128_AES":
                            encType = ej2_pdf_1.PdfEncryptionType.aesBit128;
                            break;
                        case "256_AES":
                            encType = ej2_pdf_1.PdfEncryptionType.aesBit256Rev5;
                            break;
                        case "256_AES_Revision_6":
                            encType = ej2_pdf_1.PdfEncryptionType.aesBit256Rev6;
                            break;
                    }
                    // Set security with setSecurity method
                    pdf.setSecurity({
                        userPassword: userPassword,
                        ownerPassword: ownerPassword,
                        encryptionType: encType
                    });
                    keySize = '';
                    algorithm = '';
                    if (encryptionType) {
                        keySizeMatch = encryptionType.match(/(\d+)/);
                        keySize = keySizeMatch ? keySizeMatch[1] : '';
                        // Extract algorithm: RC4 or AES
                        if (encryptionType.includes('RC4')) {
                            algorithm = 'RC4';
                        }
                        else if (encryptionType.includes('AES')) {
                            algorithm = 'AES';
                        }
                    }
                    text = "Security options:\n\n" +
                        "KeySize: ".concat(keySize, "\n\n") +
                        "Encryption Algorithm: ".concat(algorithm, "\n\n") +
                        "Owner Password: ".concat(ownerPassword, "\n\n") +
                        "Permissions: Print, FullQualityPrint\n\n" +
                        "User Password: ".concat(userPassword);
                    // Draw text on page
                    graphics.drawString("Document is Encrypted with following settings", font, { x: 10, y: 20, width: 500, height: 100 }, black);
                    graphics.drawString(text, smallFont, { x: 40, y: 80, width: 500, height: 400 }, black);
                    // Save and download PDF
                    pdf.save('Secure.pdf');
                    pdf.destroy();
                    this.showNote('PDF encrypted and downloaded successfully!');
                }
                catch (error) {
                    this.showNote(error instanceof Error ? error.message : 'An error occurred during encryption');
                }
                return [2 /*return*/];
            });
        }); };
        _this.showNote = function (msg) {
            _this.setState({ noteMessage: msg, showNote: true });
            setTimeout(function () { return _this.hideNote(); }, 5000);
        };
        _this.hideNote = function () {
            _this.setState({ showNote: false });
        };
        _this.state = {
            encryptionType: '128_AES',
            userPassword: 'password',
            ownerPassword: 'syncfusion',
            noteMessage: '',
            showNote: false
        };
        return _this;
    }
    Encryption.prototype.render = function () {
        var _a = this.state, encryptionType = _a.encryptionType, userPassword = _a.userPassword, ownerPassword = _a.ownerPassword, noteMessage = _a.noteMessage, showNote = _a.showNote;
        return (React.createElement("div", null,
            React.createElement("style", null, "\n                        .control-section {\n                            padding: 12px;\n                        }\n                        \n                        #ownerPassword, #userPassword{\n                            background: transparent;\n                        }\n\n                        .tablediv {\n                            margin-top: 20px;\n                        }\n\n                        .form-group label {\n                            font-weight: 600;\n                        }\n\n                        .radio-label {\n                            display: inline-flex;\n                            align-items: center;\n                            margin-right: 30px;\n                            margin-top: 7px;\n                            cursor: pointer;\n                            font-weight: normal;\n                        }\n\n                        .radio-label input[type=\"radio\"] {\n                            margin-right: 8px;\n                            margin-top: -1px;\n                            cursor: pointer;\n                        }\n\n                        .card {\n                            border: 1px solid var(--e-border-color, #ddd);\n                            border-radius: 4px;\n                            margin-bottom: 16px;\n                            background: transparent;\n                        }\n\n                        .card-title {\n                            font-weight: 600;\n                            padding: 10px 12px;\n                            border-bottom: 1px solid var(--e-border-color, #eee);\n                            background: transparent;\n                        }\n\n                        .e-label {\n                            min-width: 200px;\n                            color: inherit;\n                            font-weight: bold;\n                        }\n\n                        .card-body {\n                            padding: 12px;\n                        }\n\n                        .form-row {\n                            display: flex;\n                            align-items: center;\n                            gap: 12px;\n                            margin-bottom: 16px;\n                            flex-wrap: wrap;\n                        }\n\n                        .form-group {\n                            display: flex;\n                            flex-wrap: wrap;\n                            gap: 12px;\n                            margin-bottom: 0px;\n                            align-items: center;\n                        }\n\n                        input[type=\"text\"],\n                        input[type=\"password\"],\n                        select {\n                            width: 300px;\n                            max-width: 100%;\n                            padding: 8px 12px;\n                            border: 1px solid var(--e-border-color, #ccc);\n                            border-radius: 4px;\n                            font-size: 14px;\n                            color: inherit;\n                            box-sizing: border-box;\n                        }\n\n                        .create-btn-row {\n                            display: flex;\n                            gap: 12px;\n                            margin-top: 10px;\n                        }\n\n                        #encryptPdfBtn {\n                            width: 150px;\n                        }\n\n                        .note-message {\n                            position: fixed;\n                            top: 20px;\n                            right: 20px;\n                            background-color: #4caf50;\n                            color: white;\n                            padding: 16px;\n                            border-radius: 4px;\n                            z-index: 10000;\n                            max-width: 300px;\n                            display: ".concat(showNote ? 'block' : 'none', ";\n                        }\n                    ")),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { style: { fontSize: '14px' } },
                    React.createElement("p", null, "Click the button below to view a PDF created with JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px', marginTop: '20px' } },
                    React.createElement("div", { className: "card" },
                        React.createElement("div", { className: "card-title" }, "Encryption Settings"),
                        React.createElement("div", { className: "card-body" },
                            React.createElement("div", { className: "form-row" },
                                React.createElement("label", { className: "e-label" }, "Encryption Type:"),
                                React.createElement("div", { className: "form-group" },
                                    React.createElement("label", { className: "radio-label" },
                                        React.createElement("input", { type: "radio", className: "radio-btn", id: "encrypt40RC4", name: "encryptionType", value: "40_RC4", checked: encryptionType === '40_RC4', onChange: this.handleEncryptionTypeChange }),
                                        "40 Bit RC4"),
                                    React.createElement("label", { className: "radio-label" },
                                        React.createElement("input", { type: "radio", className: "radio-btn", id: "encrypt128RC4", name: "encryptionType", value: "128_RC4", checked: encryptionType === '128_RC4', onChange: this.handleEncryptionTypeChange }),
                                        "128 Bit RC4"),
                                    React.createElement("label", { className: "radio-label" },
                                        React.createElement("input", { type: "radio", className: "radio-btn", id: "encrypt128AES", name: "encryptionType", value: "128_AES", checked: encryptionType === '128_AES', onChange: this.handleEncryptionTypeChange }),
                                        "128 Bit AES"),
                                    React.createElement("label", { className: "radio-label" },
                                        React.createElement("input", { type: "radio", className: "radio-btn", id: "encrypt256AES", name: "encryptionType", value: "256_AES", checked: encryptionType === '256_AES', onChange: this.handleEncryptionTypeChange }),
                                        "256 Bit AES"),
                                    React.createElement("label", { className: "radio-label" },
                                        React.createElement("input", { type: "radio", className: "radio-btn", id: "encrypt256Rev6", name: "encryptionType", value: "256_AES_Revision_6", checked: encryptionType === '256_AES_Revision_6', onChange: this.handleEncryptionTypeChange }),
                                        "256 Bit AES Revision 6"))),
                            React.createElement("div", { className: "form-row" },
                                React.createElement("label", { className: "e-label", htmlFor: "userPassword" }, "User Password:"),
                                React.createElement("input", { type: "text", id: "userPassword", placeholder: "Enter user password", value: userPassword, onChange: this.handleUserPasswordChange })),
                            React.createElement("div", { className: "form-row" },
                                React.createElement("label", { className: "e-label", htmlFor: "ownerPassword" }, "Owner Password:"),
                                React.createElement("input", { type: "text", id: "ownerPassword", placeholder: "Enter owner password", value: ownerPassword, onChange: this.handleOwnerPasswordChange })),
                            React.createElement("div", { className: "create-btn-row" },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { ref: this.encryptBtnRef, id: "encryptPdfBtn", onClick: this.encryptPdf }, "Encrypt PDF"))))),
                React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                    React.createElement("p", null, "This sample demonstrates how to encrypt the PDF document with encryption standards like 40-bit RC4, 128-bit RC4, 128-bit AES, 256-bit AES Revision 6 (PDF 1.7 Extension Level 3) and advanced encryption standard 256-bit AES Revision 6 (PDF 2.0) to protect documents against unauthorized access.")),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null, "This sample demonstrates the PDF encryption and password protection features of the Syncfusion JavaScript PDF Library. It showcases creating encrypted PDF documents with multiple encryption standards (40-bit RC4, 128-bit RC4, 128-bit AES, 256-bit AES, and 256-bit AES Revision 6). The sample demonstrates how to set user and owner passwords for access control, manage document permissions, and protect sensitive documents against unauthorized access."),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Key Features")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("strong", null, "Multiple encryption standards"),
                            " - Support for 40-bit RC4, 128-bit RC4, 128-bit AES, 256-bit AES (PDF 1.7), and 256-bit AES Revision 6 (PDF 2.0) encryption."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "User password protection"),
                            " - Set user passwords to restrict document opening and require authentication."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Owner password control"),
                            " - Set owner passwords to control permissions and enable document editing by authorized users only."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Dual password support"),
                            " - Apply both user and owner passwords for comprehensive access and permission control."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Permission management"),
                            " - Control specific user permissions including printing, copying, editing, and annotation capabilities."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Password modification"),
                            " - Change or remove passwords from existing encrypted documents.")),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Documentation Links")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption" }, "Encryption")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#protect-an-existing-pdf-document" }, "Protect an Existing PDF Document")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#changing-the-password-of-a-pdf-document" }, "Changing Passwords")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#change-the-permissions-of-a-pdf-document" }, "Managing Permissions"))),
                    React.createElement("p", null,
                        React.createElement("strong", null, "More Resources")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))),
            showNote && (React.createElement("div", { className: "note-message" }, noteMessage))));
    };
    return Encryption;
}(React.Component));
exports.Encryption = Encryption;
