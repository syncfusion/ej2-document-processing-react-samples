"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.powerpointCategory = exports.powerpointRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var create_presentation_functional_1 = require("./create-presentation-functional");
var image_functional_1 = require("./image-functional");
var chart_functional_1 = require("./chart-functional");
var table_functional_1 = require("./table-functional");
var header_and_footer_functional_1 = require("./header-and-footer-functional");
var slide_functional_1 = require("./slide-functional");
var find_and_replace_functional_1 = require("./find-and-replace-functional");
var find_and_highlight_functional_1 = require("./find-and-highlight-functional");
exports.powerpointRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/create-presentation', Component: create_presentation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/image', Component: image_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/chart', Component: chart_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/table', Component: table_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/header-and-footer', Component: header_and_footer_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/slide', Component: slide_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/find-and-replace', Component: find_and_replace_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/powerpoint/find-and-highlight', Component: find_and_highlight_functional_1.default })));
exports.powerpointCategory = { "create-presentation": { "name": "Create", "category": "GETTING STARTED" }, "image": { "name": "Image", "category": "SLIDE ELEMENTS" }, "chart": { "name": "Chart", "category": "SLIDE ELEMENTS" }, "table": { "name": "Table", "category": "SLIDE ELEMENTS" }, "header-and-footer": { "name": "Header And Footer", "category": "SLIDE ELEMENTS" }, "slide": { "name": "Slide", "category": "SLIDE ELEMENTS" }, "find-and-replace": { "name": "Find and Replace", "category": "EDITING" }, "find-and-highlight": { "name": "Find and Highlight", "category": "EDITING" }, "defaultSample": "powerpoint/create-presentation" };
