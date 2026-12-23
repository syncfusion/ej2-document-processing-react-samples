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
exports.DigitalSignature = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var readFromPdfResources = function (url) { return __awaiter(void 0, void 0, void 0, function () {
    var res, buf;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, fetch(url)];
            case 1:
                res = _a.sent();
                if (!res.ok)
                    throw new Error("Failed to fetch resource ".concat(url, ": ").concat(res.status, " ").concat(res.statusText));
                return [4 /*yield*/, res.arrayBuffer()];
            case 2:
                buf = _a.sent();
                return [2 /*return*/, new Uint8Array(buf)];
        }
    });
}); };
var DigitalSignature = /** @class */ (function (_super) {
    __extends(DigitalSignature, _super);
    function DigitalSignature() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DigitalSignature.prototype.componentDidMount = function () {
        // wire file inputs to display chosen names
        var srcInput = document.getElementById('sourceFile');
        var certInput = document.getElementById('certFile');
        var srcNameSpan = document.getElementById('sourceFileName');
        var certNameSpan = document.getElementById('certFileName');
        if (srcInput && srcNameSpan) {
            srcInput.addEventListener('change', function () {
                var f = srcInput.files && srcInput.files[0];
                srcNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }
        if (certInput && certNameSpan) {
            certInput.addEventListener('change', function () {
                var f = certInput.files && certInput.files[0];
                certNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }
        // Using React TextBoxComponent in JSX instead of imperative initialization
    };
    DigitalSignature.prototype.getSelectedRadio = function (name) {
        var el = document.querySelector("input[name=\"".concat(name, "\"]:checked"));
        return el ? el.value : null;
    };
    DigitalSignature.prototype.mapCryptoStandard = function (val) {
        return val === 'CAdES' ? ej2_pdf_1.CryptographicStandard.cades : ej2_pdf_1.CryptographicStandard.cms;
    };
    DigitalSignature.prototype.mapDigestAlgorithm = function (val) {
        switch (val) {
            case 'SHA1': return ej2_pdf_1.DigestAlgorithm.sha1;
            case 'SHA384': return ej2_pdf_1.DigestAlgorithm.sha384;
            case 'SHA512': return ej2_pdf_1.DigestAlgorithm.sha512;
            case 'RIPEMD160': return ej2_pdf_1.DigestAlgorithm.ripemd160;
            default: return ej2_pdf_1.DigestAlgorithm.sha256;
        }
    };
    DigitalSignature.prototype.signPdf = function (pdfBytes, options) {
        var pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
        var page = pdf.getPage(0);
        var signatureField = new ej2_pdf_1.PdfSignatureField(page, options.fieldName || 'Signature', { x: 20, y: 20, width: 200, height: 100 });
        var sigOptions = {
            cryptographicStandard: this.mapCryptoStandard(options.crypto),
            digestAlgorithm: this.mapDigestAlgorithm(options.digest),
            contactInfo: options.contact || '',
            locationInfo: options.location || '',
            reason: options.reason || ''
        };
        if (options.author === true)
            sigOptions.certify = true;
        var signature = ej2_pdf_1.PdfSignature.create(options.pfxData, options.password, sigOptions);
        signatureField.setSignature(signature);
        pdf.form.add(signatureField);
        if (options.logoBytes) {
            var app = signatureField.getAppearance();
            var logo = new ej2_pdf_1.PdfBitmap(options.logoBytes);
            app.normal.graphics.drawImage(logo, { x: 20, y: 20, width: 120, height: 50 });
        }
        pdf.save(options.outputName);
        pdf.destroy();
    };
    DigitalSignature.prototype.createAndSignPdf = function () {
        return __awaiter(this, void 0, void 0, function () {
            var crypto, digest, sigType, _a, pdfBytes, pfxBytes, logoBytes;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        crypto = this.getSelectedRadio('cryptoStandard');
                        digest = this.getSelectedRadio('digestAlgo');
                        sigType = this.getSelectedRadio('signatureType');
                        return [4 /*yield*/, Promise.all([
                                readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf'),
                                readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/PDF.pfx'),
                                readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')
                            ])];
                    case 1:
                        _a = _b.sent(), pdfBytes = _a[0], pfxBytes = _a[1], logoBytes = _a[2];
                        this.signPdf(pdfBytes, {
                            crypto: crypto,
                            digest: digest,
                            pfxData: pfxBytes,
                            password: 'password123',
                            contact: 'johndoe@owned.us',
                            location: 'Honolulu, Hawaii',
                            reason: sigType === 'Author' ? 'I am author of this document.' : 'Approved.',
                            logoBytes: logoBytes,
                            outputName: 'SignedPDF.pdf',
                            author: sigType === 'Author'
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    DigitalSignature.prototype.signExistingPdf = function () {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function () {
            var sourceInput, certInput, passwordEl, reasonEl, contactEl, locationEl, password, reason, contact, location, host, controlSection, srcBuf, pfxBuf, logoBytes;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        sourceInput = document.getElementById('sourceFile');
                        certInput = document.getElementById('certFile');
                        passwordEl = document.getElementById('certPassword');
                        reasonEl = document.getElementById('reason');
                        contactEl = document.getElementById('contact');
                        locationEl = document.getElementById('location');
                        password = ((passwordEl === null || passwordEl === void 0 ? void 0 : passwordEl.value) || '').trim();
                        reason = ((reasonEl === null || reasonEl === void 0 ? void 0 : reasonEl.value) || '').trim();
                        contact = ((contactEl === null || contactEl === void 0 ? void 0 : contactEl.value) || '').trim();
                        location = ((locationEl === null || locationEl === void 0 ? void 0 : locationEl.value) || '').trim();
                        if (!((_a = sourceInput === null || sourceInput === void 0 ? void 0 : sourceInput.files) === null || _a === void 0 ? void 0 : _a.length) || !((_b = certInput === null || certInput === void 0 ? void 0 : certInput.files) === null || _b === void 0 ? void 0 : _b.length) || !password || !reason || !contact || !location) {
                            host = document.getElementById('noteMessage');
                            if (!host) {
                                host = document.createElement('div');
                                host.id = 'noteMessage';
                                host.style.color = '#b00020';
                                host.style.fontWeight = '600';
                                controlSection = document.querySelector('.control-section') || document.body;
                                controlSection.insertBefore(host, controlSection.firstChild);
                            }
                            host.textContent = 'NOTE: Fill all fields and then create PDF';
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, sourceInput.files[0].arrayBuffer()];
                    case 1:
                        srcBuf = _c.sent();
                        return [4 /*yield*/, certInput.files[0].arrayBuffer()];
                    case 2:
                        pfxBuf = _c.sent();
                        return [4 /*yield*/, readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')];
                    case 3:
                        logoBytes = _c.sent();
                        this.signPdf(new Uint8Array(srcBuf), {
                            crypto: this.getSelectedRadio('cryptoStandard'),
                            digest: this.getSelectedRadio('digestAlgo'),
                            pfxData: new Uint8Array(pfxBuf),
                            password: password,
                            contact: contact,
                            location: location,
                            reason: reason,
                            logoBytes: logoBytes,
                            outputName: 'SignedPDF.pdf'
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    DigitalSignature.prototype.render = function () {
        return (React.createElement("div", { className: "control-section" },
            React.createElement("div", { style: { fontSize: 14 } },
                React.createElement("table", null,
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."))))),
            React.createElement("div", { className: "tablediv", style: { marginTop: 20 } },
                React.createElement("div", { className: "card" },
                    React.createElement("div", { className: "card-title" }, "Signature Settings"),
                    React.createElement("div", { className: "card-body" },
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label" }, "Cryptographic Standard:"),
                            React.createElement("div", { className: "form-group" },
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "cryptoStandard", value: "CMS", defaultChecked: true }),
                                    " CMS"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "cryptoStandard", value: "CAdES" }),
                                    " CAdES"))),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label" }, "Digest Algorithm:"),
                            React.createElement("div", { className: "form-group" },
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "digestAlgo", value: "SHA1" }),
                                    " SHA1"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "digestAlgo", value: "SHA256", defaultChecked: true }),
                                    " SHA256"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "digestAlgo", value: "SHA384" }),
                                    " SHA384"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "digestAlgo", value: "SHA512" }),
                                    " SHA512"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "digestAlgo", value: "RIPEMD160" }),
                                    " RIPEMD160"))))),
                React.createElement("div", { className: "card" },
                    React.createElement("div", { className: "card-title" }, "Sign new PDF document"),
                    React.createElement("div", { className: "card-body" },
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label" }, "Signature Type:"),
                            React.createElement("div", { className: "form-group" },
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "signatureType", value: "Standard", defaultChecked: true }),
                                    " Standard"),
                                React.createElement("label", null,
                                    React.createElement("input", { type: "radio", name: "signatureType", value: "Author" }),
                                    " Author"))),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Create and Sign PDF", onClick: this.createAndSignPdf.bind(this) }))),
                React.createElement("div", { className: "card" },
                    React.createElement("div", { className: "card-title" }, "Sign existing PDF document"),
                    React.createElement("div", { className: "card-body" },
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "sourceFile" }, "Source"),
                            React.createElement("input", { id: "sourceFile", className: "file-input", type: "file", accept: ".pdf" }),
                            React.createElement("label", { htmlFor: "sourceFile", className: "e-btn file-btn" }, "Choose File"),
                            React.createElement("span", { id: "sourceFileName", className: "file-name", style: { marginLeft: '10px' } }, "No file chosen")),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "certFile" }, "Certificate"),
                            React.createElement("input", { id: "certFile", className: "file-input", type: "file", accept: ".pfx,.p12" }),
                            React.createElement("label", { htmlFor: "certFile", className: "e-btn file-btn" }, "Choose File"),
                            React.createElement("span", { id: "certFileName", className: "file-name", style: { marginLeft: '10px' } }, "No file chosen")),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "certPassword" }, "Password"),
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "certPassword", cssClass: "e-filled", placeholder: "Password", type: "password", width: "300px", showClearButton: false })),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "reason" }, "Reason"),
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "reason", cssClass: "e-filled", placeholder: "Reason", width: "300px", showClearButton: true })),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "contact" }, "Contact"),
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "contact", cssClass: "e-filled", placeholder: "Contact", width: "300px", showClearButton: true })),
                        React.createElement("div", { className: "form-row" },
                            React.createElement("label", { className: "form-label", htmlFor: "location" }, "Location"),
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "location", cssClass: "e-filled", placeholder: "Location", width: "300px", showClearButton: true })),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Sign PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.signExistingPdf.bind(this) })))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to digitally sign the PDF document with the PFX certificate file. It is possible to digitally sign with X509 certificates such as .pfx files with private keys.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the digital signature creation features of the Syncfusion JavaScript PDF Library. It showcases how to digitally sign new PDF documents and sign existing PDF files with X.509 certificates (PFX/P12 files). The sample demonstrates multiple cryptographic standards (CMS and CAdES), various digest algorithms (SHA1, SHA256, SHA384, SHA512, RIPEMD160), and flexible signature types (Standard and Author signatures) for document authentication and non-repudiation."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Digital signature creation"),
                        " - Sign PDF documents with X.509 certificates for authentication and non-repudiation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Cryptographic standards"),
                        " - Support for both CMS (Cryptographic Message Syntax) and CAdES (CMS Advanced Electronic Signatures) standards."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Digest algorithms"),
                        " - Multiple hashing algorithms including SHA1, SHA256, SHA384, SHA512, and RIPEMD160 for flexible security requirements."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Signature types"),
                        " - Support for Standard and Author signature types with different validation behaviors."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Certificate handling"),
                        " - Secure loading and use of private keys from PFX/P12 certificate files with password protection."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Signature properties"),
                        " - Add reason, contact, and location information to digital signatures for audit trails."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Long-term validation (LTV)"),
                        " - Preserve signature validity over time using the",
                        React.createElement("code", null, "enableLTV()"),
                        " method to embed OCSP and CRL revocation information directly into the PDF document for long-term archival and compliance.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature" }, "Digital Signature")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#create-signature-with-public-certificates-for-external-signing" }, "Creating Signatures with Public Certificate")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#customizing-the-signature-appearance" }, "Signature Appearance")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#sign-existing-signature-field" }, "Sign Existing Signature Field"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))),
            React.createElement("style", null, "\n                    .control-section { padding: 12px; }\n                    .card { border: 1px solid #ddd; border-radius: 4px; margin-bottom: 16px; background: #fff; }\n                    .card-title { font-weight: 600; padding: 10px 12px; border-bottom: 1px solid #eee; background: #f9f9f9; }\n                    .card-body { padding: 12px; }\n                    .form-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; flex-wrap: wrap; }\n                    .form-label { min-width: 200px; color: #333; }\n                    .form-group label { margin-right: 16px; }\n                    input[type=\"text\"], input[type=\"password\"], input[type=\"file\"] { width: 300px; max-width: 100%; }\n                    input[type=\"radio\"] { margin-top: 16px; }\n                    .control-section .file-input { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border:0; }\n                    .file-name { color: #6b7280; }\n                ")));
    };
    return DigitalSignature;
}(React.Component));
exports.DigitalSignature = DigitalSignature;
exports.default = DigitalSignature;
