"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.excelCategory = exports.excelRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var getting_started_functional_1 = require("./getting-started-functional");
var attendance_tracker_functional_1 = require("./attendance-tracker-functional");
var expense_report_functional_1 = require("./expense-report-functional");
var yearly_sales_functional_1 = require("./yearly-sales-functional");
var format_cells_functional_1 = require("./format-cells-functional");
var column_chart_functional_1 = require("./column-chart-functional");
var data_validation_functional_1 = require("./data-validation-functional");
var tables_functional_1 = require("./tables-functional");
var formulas_functional_1 = require("./formulas-functional");
var conditional_formatting_functional_1 = require("./conditional-formatting-functional");
var protection_functional_1 = require("./protection-functional");
exports.excelRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/getting-started', Component: getting_started_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/attendance-tracker', Component: attendance_tracker_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/expense-report', Component: expense_report_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/yearly-sales', Component: yearly_sales_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/format-cells', Component: format_cells_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/column-chart', Component: column_chart_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/data-validation', Component: data_validation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/tables', Component: tables_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/formulas', Component: formulas_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/conditional-formatting', Component: conditional_formatting_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/excel/protection', Component: protection_functional_1.default })));
exports.excelCategory = { "getting-started": { "name": "Create", "category": "GETTING STARTED" }, "attendance-tracker": { "name": "Attendance Tracker", "category": "Product Showcase" }, "expense-report": { "name": "Expense Report", "category": "Product Showcase" }, "yearly-sales": { "name": "Yearly Sales", "category": "Product Showcase" }, "format-cells": { "name": "Format Cells", "category": "FORMATTING" }, "column-chart": { "name": "Column Chart", "category": "CHART" }, "data-validation": { "name": "Data Validation", "category": "DATA MANAGEMENT" }, "tables": { "name": "Tables", "category": "BUSINESS INTELLIGENCE" }, "formulas": { "name": "Formulas", "category": "FORMULAS" }, "conditional-formatting": { "name": "Conditional Formatting", "category": "FORMATTING" }, "protection": { "name": "Protection", "category": "SECURITY" }, "defaultSample": "excel/getting-started" };
