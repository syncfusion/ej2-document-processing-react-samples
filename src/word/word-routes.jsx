import { Route } from 'react-router-dom';
import * as React from 'react';
import HelloWorld from './hello-world-functional';
import Styles from './styles-functional';
import TableStyles from './table-styles-functional';
import FormatTable from './format-table-functional';
import ImageInsertion from './image-insertion-functional';
import Shapes from './shapes-functional';
import HeaderFooter from './header-footer-functional';
import Bookmarks from './bookmarks-functional';
import Forms from './forms-functional';
import PieChart from './pie-chart-functional';
import BarChart from './bar-chart-functional';
import CreateEquation from './create-equation-functional';
import EditEquation from './edit-equation-functional';
import CreateLatex from './create-latex-functional';
import EditLatex from './edit-latex-functional';
import DocumentSettings from './document-settings-functional';
import FormFillingAndProtection from './form-filling-and-protection-functional';
import HtmlToWord from './html-to-word-functional';
export const wordRoutes = (<>
         <Route path='/:theme/word/hello-world' Component={HelloWorld}/>
         <Route path='/:theme/word/styles' Component={Styles}/>
         <Route path='/:theme/word/table-styles' Component={TableStyles}/>
         <Route path='/:theme/word/format-table' Component={FormatTable}/>
         <Route path='/:theme/word/image-insertion' Component={ImageInsertion}/>
         <Route path='/:theme/word/shapes' Component={Shapes}/>
         <Route path='/:theme/word/header-footer' Component={HeaderFooter}/>
         <Route path='/:theme/word/bookmarks' Component={Bookmarks}/>
         <Route path='/:theme/word/forms' Component={Forms}/>
         <Route path='/:theme/word/pie-chart' Component={PieChart}/>
         <Route path='/:theme/word/bar-chart' Component={BarChart}/>
         <Route path='/:theme/word/create-equation' Component={CreateEquation}/>
         <Route path='/:theme/word/edit-equation' Component={EditEquation}/>
         <Route path='/:theme/word/create-latex' Component={CreateLatex}/>
         <Route path='/:theme/word/edit-latex' Component={EditLatex}/>
         <Route path='/:theme/word/document-settings' Component={DocumentSettings}/>
         <Route path='/:theme/word/form-filling-and-protection' Component={FormFillingAndProtection}/>
         <Route path='/:theme/word/html-to-word' Component={HtmlToWord}/>

    </>);
export const wordCategory = { "hello-world": { "name": "Hello World", "category": "GETTING STARTED" }, "styles": { "name": "Styles", "category": "FORMATTING" }, "table-styles": { "name": "Table Style", "category": "FORMATTING" }, "format-table": { "name": "Format Table", "category": "FORMATTING" }, "image-insertion": { "name": "Image Insertion", "category": "INSERT CONTENT" }, "shapes": { "name": "Shapes", "category": "INSERT CONTENT" }, "header-footer": { "name": "Header and Footer", "category": "INSERT CONTENT" }, "bookmarks": { "name": "Bookmarks", "category": "INSERT CONTENT" }, "forms": { "name": "Forms", "category": "EDITING" }, "pie-chart": { "name": "Pie Chart", "category": "CHARTS" }, "bar-chart": { "name": "Bar Chart", "category": "CHARTS" }, "create-equation": { "name": "Create Equation", "category": "MATHEMATICAL EQUATION" }, "edit-equation": { "name": "Edit Equation", "category": "MATHEMATICAL EQUATION" }, "create-latex": { "name": "Create using LaTeX", "category": "MATHEMATICAL EQUATION" }, "edit-latex": { "name": "Edit using LaTeX", "category": "MATHEMATICAL EQUATION" }, "document-settings": { "name": "Document Settings", "category": "View" }, "form-filling-and-protection": { "name": "Form filling and Protection", "category": "CONTENT CONTROL" }, "html-to-word": { "name": "HTML to Word", "category": "CONVERSIONS" }, "defaultSample": "word/hello-world" };
