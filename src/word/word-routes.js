"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wordCategory = exports.wordRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var hello_world_functional_1 = require("./hello-world-functional");
var styles_functional_1 = require("./styles-functional");
var table_styles_functional_1 = require("./table-styles-functional");
var format_table_functional_1 = require("./format-table-functional");
var image_insertion_functional_1 = require("./image-insertion-functional");
var shapes_functional_1 = require("./shapes-functional");
var header_footer_functional_1 = require("./header-footer-functional");
var bookmarks_functional_1 = require("./bookmarks-functional");
var forms_functional_1 = require("./forms-functional");
var pie_chart_functional_1 = require("./pie-chart-functional");
var bar_chart_functional_1 = require("./bar-chart-functional");
var create_equation_functional_1 = require("./create-equation-functional");
var edit_equation_functional_1 = require("./edit-equation-functional");
var create_latex_functional_1 = require("./create-latex-functional");
var edit_latex_functional_1 = require("./edit-latex-functional");
var document_settings_functional_1 = require("./document-settings-functional");
var form_filling_and_protection_functional_1 = require("./form-filling-and-protection-functional");
var html_to_word_functional_1 = require("./html-to-word-functional");
exports.wordRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/hello-world', Component: hello_world_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/styles', Component: styles_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/table-styles', Component: table_styles_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/format-table', Component: format_table_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/image-insertion', Component: image_insertion_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/shapes', Component: shapes_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/header-footer', Component: header_footer_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/bookmarks', Component: bookmarks_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/forms', Component: forms_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/pie-chart', Component: pie_chart_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/bar-chart', Component: bar_chart_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/create-equation', Component: create_equation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/edit-equation', Component: edit_equation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/create-latex', Component: create_latex_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/edit-latex', Component: edit_latex_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/document-settings', Component: document_settings_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/form-filling-and-protection', Component: form_filling_and_protection_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/word/html-to-word', Component: html_to_word_functional_1.default })));
exports.wordCategory = { "hello-world": { "name": "Hello World", "category": "GETTING STARTED" }, "styles": { "name": "Styles", "category": "FORMATTING" }, "table-styles": { "name": "Table Style", "category": "FORMATTING" }, "format-table": { "name": "Format Table", "category": "FORMATTING" }, "image-insertion": { "name": "Image Insertion", "category": "INSERT CONTENT" }, "shapes": { "name": "Shapes", "category": "INSERT CONTENT" }, "header-footer": { "name": "Header and Footer", "category": "INSERT CONTENT" }, "bookmarks": { "name": "Bookmarks", "category": "INSERT CONTENT" }, "forms": { "name": "Forms", "category": "EDITING" }, "pie-chart": { "name": "Pie Chart", "category": "CHARTS" }, "bar-chart": { "name": "Bar Chart", "category": "CHARTS" }, "create-equation": { "name": "Create Equation", "category": "MATHEMATICAL EQUATION" }, "edit-equation": { "name": "Edit Equation", "category": "MATHEMATICAL EQUATION" }, "create-latex": { "name": "Create using LaTeX", "category": "MATHEMATICAL EQUATION" }, "edit-latex": { "name": "Edit using LaTeX", "category": "MATHEMATICAL EQUATION" }, "document-settings": { "name": "Document Settings", "category": "View" }, "form-filling-and-protection": { "name": "Form filling and Protection", "category": "CONTENT CONTROL" }, "html-to-word": { "name": "HTML to Word", "category": "CONVERSIONS" }, "defaultSample": "word/hello-world" };
