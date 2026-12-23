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
exports.DigitalSignatureValidation = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
// Load certificate data from file path
var loadCertificateData = function (certPath) { return __awaiter(void 0, void 0, void 0, function () {
    var response, arrayBuffer, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, fetch(certPath)];
            case 1:
                response = _a.sent();
                if (!response.ok) {
                    throw new Error("HTTP error! status: ".concat(response.status));
                }
                return [4 /*yield*/, response.arrayBuffer()];
            case 2:
                arrayBuffer = _a.sent();
                return [2 /*return*/, new Uint8Array(arrayBuffer)];
            case 3:
                error_1 = _a.sent();
                throw new Error("Failed to load certificate: ".concat(certPath, " - ").concat(error_1 instanceof Error ? error_1.message : 'Unknown error'));
            case 4: return [2 /*return*/];
        }
    });
}); };
// Load PDF document from file path
var loadPdfDocument = function (pdfPath) { return __awaiter(void 0, void 0, void 0, function () {
    var response, arrayBuffer, uint8Array, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, fetch(pdfPath)];
            case 1:
                response = _a.sent();
                if (!response.ok) {
                    throw new Error("HTTP error! status: ".concat(response.status));
                }
                return [4 /*yield*/, response.arrayBuffer()];
            case 2:
                arrayBuffer = _a.sent();
                uint8Array = new Uint8Array(arrayBuffer);
                return [2 /*return*/, new ej2_pdf_1.PdfDocument(uint8Array)];
            case 3:
                error_2 = _a.sent();
                throw new Error("Failed to load PDF: ".concat(pdfPath, " - ").concat(error_2 instanceof Error ? error_2.message : 'Unknown error'));
            case 4: return [2 /*return*/];
        }
    });
}); };
var DigitalSignatureValidation = /** @class */ (function (_super) {
    __extends(DigitalSignatureValidation, _super);
    function DigitalSignatureValidation() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.resultTextAreaRef = React.createRef();
        _this.errorDivRef = React.createRef();
        _this.validateBtnRef = React.createRef();
        _this.formatDate = function (d) {
            if (!d || !(d instanceof Date) || isNaN(d.getTime())) {
                return 'undefined';
            }
            var month = d.getUTCMonth() + 1;
            var day = d.getUTCDate();
            var year = d.getUTCFullYear();
            var hours = d.getUTCHours();
            var minutes = d.getUTCMinutes() < 10 ? '0' + d.getUTCMinutes() : d.getUTCMinutes().toString();
            var seconds = d.getUTCSeconds() < 10 ? '0' + d.getUTCSeconds() : d.getUTCSeconds().toString();
            var ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
            return "".concat(month, "/").concat(day, "/").concat(year, " ").concat(hours, ":").concat(minutes, ":").concat(seconds, " ").concat(ampm);
        };
        _this.validateSignature = function () { return __awaiter(_this, void 0, void 0, function () {
            var resultTextArea, errorDiv, validateBtn, loaded, signature, rootBytes, int0Bytes, int1Bytes, result, statusNames, digestNames, revocNames, output, leafCert, ocspStatus, _i, _a, signerCertificate, _b, _c, item, _d, _e, item, error_3;
            var _f, _g, _h, _j;
            return __generator(this, function (_k) {
                switch (_k.label) {
                    case 0:
                        resultTextArea = this.resultTextAreaRef.current;
                        errorDiv = this.errorDivRef.current;
                        validateBtn = (_f = this.validateBtnRef.current) === null || _f === void 0 ? void 0 : _f.element;
                        // Clear previous results
                        resultTextArea.value = '';
                        errorDiv.textContent = '';
                        validateBtn.disabled = true;
                        _k.label = 1;
                    case 1:
                        _k.trys.push([1, 6, , 7]);
                        return [4 /*yield*/, loadPdfDocument('https://document.syncfusion.com/content/pdf-resources/digital-signature.pdf')];
                    case 2:
                        loaded = _k.sent();
                        signature = loaded.form.fieldAt(0);
                        return [4 /*yield*/, loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Root.cer')];
                    case 3:
                        rootBytes = _k.sent();
                        return [4 /*yield*/, loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate0.cer')];
                    case 4:
                        int0Bytes = _k.sent();
                        return [4 /*yield*/, loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate1.cer')];
                    case 5:
                        int1Bytes = _k.sent();
                        result = signature.validateSignature({
                            trustedCertificates: [rootBytes, int0Bytes, int1Bytes],
                            revocationValidationType: ej2_pdf_1.RevocationType.ocspAndCrl
                        });
                        statusNames = { 0: 'Invalid', 1: 'Valid', 2: 'Unknown' };
                        digestNames = { 0: 'SHA1', 1: 'SHA256', 2: 'SHA384', 3: 'SHA512', 4: 'RIPEMD160' };
                        revocNames = { 0: 'None', 1: 'Good', 2: 'Unknown', 3: 'Revoked' };
                        output = '';
                        output += "Signature is ".concat((_g = statusNames[result.signatureStatus]) !== null && _g !== void 0 ? _g : result.signatureStatus, "\n");
                        output += '----------Validation Summary----------\n';
                        if (result.isDocumentModified) {
                            output += 'The document has been altered or corrupted since the signature was applied.\n';
                        }
                        else {
                            output += 'The document has not been modified since the signature was applied.\n';
                        }
                        leafCert = result.signerCertificates && result.signerCertificates.length > 0
                            ? result.signerCertificates[0].certificate : null;
                        if (leafCert) {
                            output += "Digitally signed by ".concat(leafCert.issuerSimpleName, "\n");
                            output += "Valid From : ".concat(this.formatDate(leafCert.validFrom), "\n");
                            output += "Valid To : ".concat(this.formatDate(leafCert.validTo), "\n");
                        }
                        output += "Signature Algorithm : ".concat(result.signatureAlgorithm, "\n");
                        output += "Hash Algorithm : ".concat((_h = digestNames[result.digestAlgorithm]) !== null && _h !== void 0 ? _h : result.digestAlgorithm, "\n");
                        ocspStatus = result.revocationResult ? result.revocationResult.ocspRevocationStatus : 0;
                        output += "OCSP revocation status : ".concat((_j = revocNames[ocspStatus]) !== null && _j !== void 0 ? _j : ocspStatus, "\n");
                        output += '\n--------Revocation Information---------\n\n';
                        // Iterate signerCertificates for OCSP/CRL details
                        if (result.signerCertificates) {
                            for (_i = 0, _a = result.signerCertificates; _i < _a.length; _i++) {
                                signerCertificate = _a[_i];
                                if (signerCertificate.ocspCertificate) {
                                    output += '------------OCSP Certificate-------------\n\n';
                                    for (_b = 0, _c = signerCertificate.ocspCertificate.certificates; _b < _c.length; _b++) {
                                        item = _c[_b];
                                        output += "The OCSP Response was signed by ".concat(item.subject, "\n");
                                    }
                                    output += "Is Embedded: ".concat(signerCertificate.ocspCertificate.isEmbedded, "\n");
                                    output += "ValidFrom: ".concat(this.formatDate(signerCertificate.ocspCertificate.validFrom), "\n");
                                    output += "ValidTo: ".concat(this.formatDate(signerCertificate.ocspCertificate.validTo), "\n\n");
                                    continue;
                                }
                                if (signerCertificate.crlCertificate) {
                                    output += '------------CRL Certificate--------------\n\n';
                                    for (_d = 0, _e = signerCertificate.crlCertificate.certificates; _d < _e.length; _d++) {
                                        item = _e[_d];
                                        output += "The CRL was signed by ".concat(item.subject, "\n");
                                    }
                                    output += "Is Embedded: ".concat(signerCertificate.crlCertificate.isEmbedded, "\n");
                                    output += "ValidFrom: ".concat(this.formatDate(signerCertificate.crlCertificate.validFrom), "\n");
                                    output += "ValidTo: ".concat(this.formatDate(signerCertificate.crlCertificate.validTo), "\n");
                                    break;
                                }
                            }
                        }
                        // Display results in textarea
                        resultTextArea.value = output;
                        validateBtn.disabled = false;
                        return [3 /*break*/, 7];
                    case 6:
                        error_3 = _k.sent();
                        errorDiv.textContent = error_3 instanceof Error ? error_3.message : 'Unknown error';
                        validateBtn.disabled = false;
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    DigitalSignatureValidation.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("style", null, "\n                        .tablediv {\n                            font-size: 14px;\n                        }\n\n                        .rowdiv {\n                            display: block;\n                        }\n\n                        table {\n                            width: 100%;\n                            border-collapse: collapse;\n                        }\n\n                        .loading {\n                            display: none;\n                            margin-top: 10px;\n                            color: #0078d4;\n                        }\n\n                        .error {\n                            color: #d13438;\n                            margin-top: 10px;\n                        }\n                        #resultTextArea {\n                            height: 225px;\n                            width: 850px;\n                        }\n                    "),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("span", { className: "rowdiv" }, "Click the button to validate the digital signature using JavaScript PDF Library.")),
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { style: { width: '100%' } },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { ref: this.validateBtnRef, type: "button", cssClass: "e-btn", onClick: this.validateSignature }, "Validate Signature"),
                                            React.createElement("div", { className: "error", ref: this.errorDivRef })))))))),
                React.createElement("br", null),
                React.createElement("textarea", { ref: this.resultTextAreaRef, readOnly: true, className: "e-input", id: "resultTextArea" })),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to validate the digital signatures in existing PDF document.")),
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
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return DigitalSignatureValidation;
}(React.Component));
exports.DigitalSignatureValidation = DigitalSignatureValidation;
