"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pdfCategory = exports.pdfRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var default_functional_1 = require("./default-functional");
var job_application_functional_1 = require("./job-application-functional");
var hello_world_functional_1 = require("./hello-world-functional");
var rtl_text_functional_1 = require("./rtl-text-functional");
var bullets_and_lists_functional_1 = require("./bullets-and-lists-functional");
var multilingual_text_functional_1 = require("./multilingual-text-functional");
var text_flow_functional_1 = require("./text-flow-functional");
var barcode_drawing_functional_1 = require("./barcode-drawing-functional");
var shapes_functional_1 = require("./shapes-functional");
var image_insertion_functional_1 = require("./image-insertion-functional");
var extract_image_functional_1 = require("./extract-image-functional");
var extract_text_functional_1 = require("./extract-text-functional");
var find_text_functional_1 = require("./find-text-functional");
var encryption_functional_1 = require("./encryption-functional");
var digital_signature_functional_1 = require("./digital-signature-functional");
var digital_signature_validation_functional_1 = require("./digital-signature-validation-functional");
var redaction_functional_1 = require("./redaction-functional");
var document_settings_functional_1 = require("./document-settings-functional");
var page_settings_functional_1 = require("./page-settings-functional");
var header_and_footer_functional_1 = require("./header-and-footer-functional");
var layer_functional_1 = require("./layer-functional");
var grid_drawing_functional_1 = require("./grid-drawing-functional");
var table_customization_functional_1 = require("./table-customization-functional");
var annotations_functional_1 = require("./annotations-functional");
var form_fillings_functional_1 = require("./form-fillings-functional");
var bookmarks_functional_1 = require("./bookmarks-functional");
var merge_documents_functional_1 = require("./merge-documents-functional");
var split_pdf_functional_1 = require("./split-pdf-functional");
var watermark_pdf_functional_1 = require("./watermark-pdf-functional");
var rearrange_pages_functional_1 = require("./rearrange-pages-functional");
exports.pdfRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/default', Component: default_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/job-application', Component: job_application_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/hello-world', Component: hello_world_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/rtl-text', Component: rtl_text_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/bullets-and-lists', Component: bullets_and_lists_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/multilingual-text', Component: multilingual_text_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/text-flow', Component: text_flow_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/barcode-drawing', Component: barcode_drawing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/shapes', Component: shapes_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/image-insertion', Component: image_insertion_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/extract-image', Component: extract_image_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/extract-text', Component: extract_text_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/find-text', Component: find_text_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/encryption', Component: encryption_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/digital-signature', Component: digital_signature_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/digital-signature-validation', Component: digital_signature_validation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/redaction', Component: redaction_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/document-settings', Component: document_settings_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/page-settings', Component: page_settings_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/header-and-footer', Component: header_and_footer_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/layer', Component: layer_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/grid-drawing', Component: grid_drawing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/table-customization', Component: table_customization_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/annotations', Component: annotations_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/form-fillings', Component: form_fillings_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/bookmarks', Component: bookmarks_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/merge-documents', Component: merge_documents_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/split-pdf', Component: split_pdf_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/watermark-pdf', Component: watermark_pdf_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pdf/rearrange-pages', Component: rearrange_pages_functional_1.default })));
exports.pdfCategory = { "default": { "name": "Default", "category": "PDF" }, "job-application": { "name": "Job Application", "category": "PRODUCT SHOWCASE" }, "hello-world": { "name": "Hello World", "category": "GETTING STARTED" }, "rtl-text": { "name": "RTL Text", "category": "DRAWING TEXT" }, "bullets-and-lists": { "name": "Bullets and Lists", "category": "DRAWING TEXT" }, "multilingual-text": { "name": "Multilingual Text", "category": "DRAWING TEXT" }, "text-flow": { "name": "Text Flow", "category": "DRAWING TEXT" }, "barcode-drawing": { "name": "Barcode Drawing", "category": "GRAPHICS" }, "shapes": { "name": "Shapes", "category": "GRAPHICS" }, "image-insertion": { "name": "Image Insertion", "category": "GRAPHICS" }, "extract-image": { "name": "Extract Image", "category": "IMPORT AND EXPORT" }, "extract-text": { "name": "Extract Text", "category": "IMPORT AND EXPORT" }, "find-text": { "name": "Find Text", "category": "IMPORT AND EXPORT" }, "encryption": { "name": "Encryption", "category": "SECURITY" }, "digital-signature": { "name": "Digital Signature", "category": "SECURITY" }, "digital-signature-validation": { "name": "Digital Signature Validation", "category": "SECURITY" }, "redaction": { "name": "Redaction", "category": "SECURITY" }, "document-settings": { "name": "Document Settings", "category": "SETTINGS" }, "page-settings": { "name": "Page Settings", "category": "SETTINGS" }, "header-and-footer": { "name": "Headers and Footers", "category": "SETTINGS" }, "layer": { "name": "Layers", "category": "SETTINGS" }, "grid-drawing": { "name": "Built-in Styles", "category": "TABLES" }, "table-customization": { "name": "Customization", "category": "TABLES" }, "annotations": { "name": "Annotations", "category": "USER INTERACTIONS" }, "form-fillings": { "name": "Form Fillings", "category": "USER INTERACTIONS" }, "bookmarks": { "name": "Bookmarks", "category": "USER INTERACTIONS" }, "merge-documents": { "name": "Merge Documents", "category": "MODIFY DOCUMENTS" }, "split-pdf": { "name": "Split PDF", "category": "MODIFY DOCUMENTS" }, "watermark-pdf": { "name": "Watermark PDF", "category": "MODIFY DOCUMENTS" }, "rearrange-pages": { "name": "Rearrange Pages", "category": "MODIFY DOCUMENTS" }, "defaultSample": "pdf/default" };
