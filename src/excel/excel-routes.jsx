import { Route } from 'react-router-dom';
import * as React from 'react';
import GettingStarted from './getting-started-functional';
import AttendanceTracker from './attendance-tracker-functional';
import ExpenseReport from './expense-report-functional';
import YearlySales from './yearly-sales-functional';
import FormatCells from './format-cells-functional';
import ColumnChart from './column-chart-functional';
import DataValidation from './data-validation-functional';
import Tables from './tables-functional';
import Formulas from './formulas-functional';
import ConditionalFormatting from './conditional-formatting-functional';
import Protection from './protection-functional';
export const excelRoutes = (<>
         <Route path='/:theme/excel/getting-started' Component={GettingStarted}/>
         <Route path='/:theme/excel/attendance-tracker' Component={AttendanceTracker}/>
         <Route path='/:theme/excel/expense-report' Component={ExpenseReport}/>
         <Route path='/:theme/excel/yearly-sales' Component={YearlySales}/>
         <Route path='/:theme/excel/format-cells' Component={FormatCells}/>
         <Route path='/:theme/excel/column-chart' Component={ColumnChart}/>
         <Route path='/:theme/excel/data-validation' Component={DataValidation}/>
         <Route path='/:theme/excel/tables' Component={Tables}/>
         <Route path='/:theme/excel/formulas' Component={Formulas}/>
         <Route path='/:theme/excel/conditional-formatting' Component={ConditionalFormatting}/>
         <Route path='/:theme/excel/protection' Component={Protection}/>

    </>);
export const excelCategory = { "getting-started": { "name": "Create", "category": "GETTING STARTED" }, "attendance-tracker": { "name": "Attendance Tracker", "category": "Product Showcase" }, "expense-report": { "name": "Expense Report", "category": "Product Showcase" }, "yearly-sales": { "name": "Yearly Sales", "category": "Product Showcase" }, "format-cells": { "name": "Format Cells", "category": "FORMATTING" }, "column-chart": { "name": "Column Chart", "category": "CHART" }, "data-validation": { "name": "Data Validation", "category": "DATA MANAGEMENT" }, "tables": { "name": "Tables", "category": "BUSINESS INTELLIGENCE" }, "formulas": { "name": "Formulas", "category": "FORMULAS" }, "conditional-formatting": { "name": "Conditional Formatting", "category": "FORMATTING" }, "protection": { "name": "Protection", "category": "SECURITY" }, "defaultSample": "excel/getting-started" };
