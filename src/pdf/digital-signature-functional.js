"use strict";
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
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var DigitalSignatureFunctional = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
        // Wire up file input name displays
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
    }, []);
    var _a = React.useState(null), selectedsrcFile = _a[0], setSelectedsrcFile = _a[1];
    var _b = React.useState(null), selectedcertFile = _b[0], setSelectedcertFile = _b[1];
    var _c = React.useState(null), note = _c[0], setNote = _c[1];
    var hideNote = React.useCallback(function () { return setNote(null); }, []);
    var onsrcFileChange = React.useCallback(function (e) {
        var _a, _b;
        hideNote();
        var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
        setSelectedsrcFile(f);
    }, [hideNote]);
    var oncertFileChange = React.useCallback(function (e) {
        var _a, _b;
        hideNote();
        var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
        setSelectedcertFile(f);
    }, [hideNote]);
    var getSelectedRadio = function (name) {
        var el = document.querySelector("input[name=\"".concat(name, "\"]:checked"));
        return el ? el.value : null;
    };
    var mapCryptoStandard = function (val) {
        return val === 'CAdES' ? ej2_pdf_1.CryptographicStandard.cades : ej2_pdf_1.CryptographicStandard.cms;
    };
    var mapDigestAlgorithm = function (val) {
        switch (val) {
            case 'SHA1': return ej2_pdf_1.DigestAlgorithm.sha1;
            case 'SHA384': return ej2_pdf_1.DigestAlgorithm.sha384;
            case 'SHA512': return ej2_pdf_1.DigestAlgorithm.sha512;
            case 'RIPEMD160': return ej2_pdf_1.DigestAlgorithm.ripemd160;
            default: return ej2_pdf_1.DigestAlgorithm.sha256;
        }
    };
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
    var signPdf = function (pdfBytes, options) {
        var pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
        var page = pdf.getPage(0);
        var signatureField = new ej2_pdf_1.PdfSignatureField(page, 'Signature', { x: 20, y: 20, width: 200, height: 100 });
        var signatureOptions = {
            cryptographicStandard: mapCryptoStandard(options.crypto),
            digestAlgorithm: mapDigestAlgorithm(options.digest),
            contactInfo: options.contact,
            locationInfo: options.location,
            reason: options.reason
        };
        if (options.author === true)
            signatureOptions.certify = true;
        var signature = ej2_pdf_1.PdfSignature.create(options.pfxData, options.password, signatureOptions);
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
    var createAndSignPdf = function () { return __awaiter(void 0, void 0, void 0, function () {
        var crypto, digest, sigType, _a, pdfBytes, pfxBytes, logoBytes;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    crypto = getSelectedRadio('cryptoStandard');
                    digest = getSelectedRadio('digestAlgo');
                    sigType = getSelectedRadio('signatureType');
                    return [4 /*yield*/, Promise.all([
                            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf'),
                            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/PDF.pfx'),
                            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')
                        ])];
                case 1:
                    _a = _b.sent(), pdfBytes = _a[0], pfxBytes = _a[1], logoBytes = _a[2];
                    signPdf(pdfBytes, {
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
    }); };
    var signExistingPdf = function () { return __awaiter(void 0, void 0, void 0, function () {
        var sourceInput, certInput, passwordEl, reasonEl, contactEl, locationEl, password, reason, contact, location, hasSource, hasCert, allOk, srcBuf, pfxBuf, logoBytes;
        var _a, _b;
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
                    hasSource = !!((_a = sourceInput === null || sourceInput === void 0 ? void 0 : sourceInput.files) === null || _a === void 0 ? void 0 : _a.length);
                    hasCert = !!((_b = certInput === null || certInput === void 0 ? void 0 : certInput.files) === null || _b === void 0 ? void 0 : _b.length);
                    allOk = hasSource && hasCert && password && reason && contact && location;
                    if (!allOk) {
                        setNote('NOTE: Fill all fields and then create PDF');
                        return [2 /*return*/];
                    }
                    setNote('');
                    return [4 /*yield*/, sourceInput.files[0].arrayBuffer()];
                case 1:
                    srcBuf = _c.sent();
                    return [4 /*yield*/, certInput.files[0].arrayBuffer()];
                case 2:
                    pfxBuf = _c.sent();
                    return [4 /*yield*/, readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')];
                case 3:
                    logoBytes = _c.sent();
                    signPdf(new Uint8Array(srcBuf), {
                        crypto: getSelectedRadio('cryptoStandard'),
                        digest: getSelectedRadio('digestAlgo'),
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
    }); };
    return (React.createElement("div", { className: "control-section" },
        note ? (React.createElement("div", { className: "note-message", role: "alert", "aria-live": "polite" }, note)) : null,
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
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Create and Sign PDF", onClick: createAndSignPdf }))),
            React.createElement("div", { className: "card" },
                React.createElement("div", { className: "card-title" }, "Sign existing PDF document"),
                React.createElement("div", { className: "card-body" },
                    React.createElement("div", { className: "form-row" },
                        React.createElement("label", { className: "form-label", htmlFor: "sourceFile" }, "Source"),
                        React.createElement("input", { id: "sourceFile", className: "file-input", type: "file", accept: ".pdf", onChange: onsrcFileChange }),
                        React.createElement("label", { htmlFor: "sourceFile", className: "e-btn file-btn" }, "Choose File"),
                        React.createElement("span", { id: "sourceFileName", className: "file-name", style: { marginLeft: '10px' } }, selectedsrcFile ? selectedsrcFile.name : 'No file chosen')),
                    React.createElement("div", { className: "form-row" },
                        React.createElement("label", { className: "form-label", htmlFor: "certFile" }, "Certificate"),
                        React.createElement("input", { id: "certFile", className: "file-input", type: "file", accept: ".pfx,.p12", onChange: oncertFileChange }),
                        React.createElement("label", { htmlFor: "certFile", className: "e-btn file-btn" }, "Choose File"),
                        React.createElement("span", { id: "certFileName", className: "file-name", style: { marginLeft: '10px' } }, selectedcertFile ? selectedcertFile.name : 'No file chosen')),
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
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Sign PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: signExistingPdf })))),
        React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
            React.createElement("p", null, "This sample demonstrates how to digitally sign the PDF document with the PFX certificate file. It is possible to digitally sign with X509 certificates such as .pfx files with private keys.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the digital signature validation features of the Syncfusion JavaScript PDF Library. It showcases how to validate existing digital signatures in PDF documents, verify signature authenticity, check certificate validity, and retrieve detailed signature information. The sample demonstrates certificate chain validation, timestamp verification, and signature integrity checking to ensure document security and compliance."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "Digital signature validation"),
                    " - Verify the authenticity and integrity of digital signatures in PDF documents."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Certificate validation"),
                    " - Check the validity and chain of digital certificates used for signing."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Signature information retrieval"),
                    " - Extract detailed information about signatures including signer, timestamp, and algorithm."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Timestamp verification"),
                    " - Validate timestamp tokens to ensure signature creation time authenticity."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Certificate chain verification"),
                    " - Verify the complete chain of trust from root to signing certificate."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Signature integrity checking"),
                    " - Detect any modifications to the document after signing.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature" }, "Digital Signature")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#digital-signature-validation" }, "Validating Digital Signatures")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#long-term-validation-ltvn" }, "Long-Term Validation (LTV)")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#remove-existing-digital-signature" }, "RemovingExisting Digital Signature"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))),
        React.createElement("style", null, "\n                .control-section { padding: 12px; }\n                .card { border: 1px solid #ddd; border-radius: 4px; margin-bottom: 16px; }\n                .card-title { font-weight: 600; padding: 10px 12px; border-bottom: 1px solid #eee; }\n                .card-body { padding: 12px; }\n                .form-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; flex-wrap: wrap; }\n                .form-label { min-width: 200px; }\n                .form-group label { margin-right: 16px; }\n                input[type=\"text\"], input[type=\"password\"], input[type=\"file\"] { width: 300px; max-width: 100%; }\n                input[type=\"radio\"] { margin-top: 16px; }\n                .control-section .file-input { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border:0; }\n                .file-name { color: #6b7280; width: 150px !important; }\n                .note-message { color: #b00020; font-weight: 600; margin: 4px 0 12px; }\n            ")));
};
exports.default = DigitalSignatureFunctional;
