import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { excelRoutes } from '../excel/excel-routes';
import { pdfRoutes } from '../pdf/pdf-routes';
import { powerpointRoutes } from '../powerpoint/powerpoint-routes';
import { wordRoutes } from '../word/word-routes';


export const routes = (
    <HashRouter>
        <Routes>
        {excelRoutes}
        {pdfRoutes}
        {powerpointRoutes}
        {wordRoutes}

            <Route path= '/' element={<Navigate replace to="tailwind3/pdf/default" />} />
        </Routes>
    </HashRouter>
)

export const category: any = {"excel": {"getting-started":{"name":"Create","category":"GETTING STARTED"},"attendance-tracker":{"name":"Attendance Tracker","category":"Product Showcase"},"expense-report":{"name":"Expense Report","category":"Product Showcase"},"yearly-sales":{"name":"Yearly Sales","category":"Product Showcase"},"format-cells":{"name":"Format Cells","category":"FORMATTING"},"column-chart":{"name":"Column Chart","category":"CHART"},"data-validation":{"name":"Data Validation","category":"DATA MANAGEMENT"},"tables":{"name":"Tables","category":"BUSINESS INTELLIGENCE"},"formulas":{"name":"Formulas","category":"FORMULAS"},"conditional-formatting":{"name":"Conditional Formatting","category":"FORMATTING"},"protection":{"name":"Protection","category":"SECURITY"},"defaultSample":"excel/getting-started"},
"pdf": {"default":{"name":"Default","category":"PDF"},"job-application":{"name":"Job Application","category":"PRODUCT SHOWCASE"},"hello-world":{"name":"Hello World","category":"GETTING STARTED"},"rtl-text":{"name":"RTL Text","category":"DRAWING TEXT"},"bullets-and-lists":{"name":"Bullets and Lists","category":"DRAWING TEXT"},"multilingual-text":{"name":"Multilingual Text","category":"DRAWING TEXT"},"text-flow":{"name":"Text Flow","category":"DRAWING TEXT"},"barcode-drawing":{"name":"Barcode Drawing","category":"GRAPHICS"},"shapes":{"name":"Shapes","category":"GRAPHICS"},"image-insertion":{"name":"Image Insertion","category":"GRAPHICS"},"extract-image":{"name":"Extract Image","category":"IMPORT AND EXPORT"},"extract-text":{"name":"Extract Text","category":"IMPORT AND EXPORT"},"find-text":{"name":"Find Text","category":"IMPORT AND EXPORT"},"encryption":{"name":"Encryption","category":"SECURITY"},"digital-signature":{"name":"Digital Signature","category":"SECURITY"},"digital-signature-validation":{"name":"Digital Signature Validation","category":"SECURITY"},"redaction":{"name":"Redaction","category":"SECURITY"},"document-settings":{"name":"Document Settings","category":"SETTINGS"},"page-settings":{"name":"Page Settings","category":"SETTINGS"},"header-and-footer":{"name":"Headers and Footers","category":"SETTINGS"},"layer":{"name":"Layers","category":"SETTINGS"},"grid-drawing":{"name":"Built-in Styles","category":"TABLES"},"table-customization":{"name":"Customization","category":"TABLES"},"annotations":{"name":"Annotations","category":"USER INTERACTIONS"},"form-fillings":{"name":"Form Fillings","category":"USER INTERACTIONS"},"bookmarks":{"name":"Bookmarks","category":"USER INTERACTIONS"},"merge-documents":{"name":"Merge Documents","category":"MODIFY DOCUMENTS"},"split-pdf":{"name":"Split PDF","category":"MODIFY DOCUMENTS"},"watermark-pdf":{"name":"Watermark PDF","category":"MODIFY DOCUMENTS"},"rearrange-pages":{"name":"Rearrange Pages","category":"MODIFY DOCUMENTS"},"defaultSample":"pdf/default"},
"powerpoint": {"create-presentation":{"name":"Create","category":"GETTING STARTED"},"image":{"name":"Image","category":"SLIDE ELEMENTS"},"chart":{"name":"Chart","category":"SLIDE ELEMENTS"},"table":{"name":"Table","category":"SLIDE ELEMENTS"},"header-and-footer":{"name":"Header And Footer","category":"SLIDE ELEMENTS"},"slide":{"name":"Slide","category":"SLIDE ELEMENTS"},"find-and-replace":{"name":"Find and Replace","category":"EDITING"},"find-and-highlight":{"name":"Find and Highlight","category":"EDITING"},"defaultSample":"powerpoint/create-presentation"},
"word": {"hello-world":{"name":"Hello World","category":"GETTING STARTED"},"styles":{"name":"Styles","category":"FORMATTING"},"table-styles":{"name":"Table Style","category":"FORMATTING"},"format-table":{"name":"Format Table","category":"FORMATTING"},"image-insertion":{"name":"Image Insertion","category":"INSERT CONTENT"},"shapes":{"name":"Shapes","category":"INSERT CONTENT"},"header-footer":{"name":"Header and Footer","category":"INSERT CONTENT"},"bookmarks":{"name":"Bookmarks","category":"INSERT CONTENT"},"forms":{"name":"Forms","category":"EDITING"},"pie-chart":{"name":"Pie Chart","category":"CHARTS"},"bar-chart":{"name":"Bar Chart","category":"CHARTS"},"create-equation":{"name":"Create Equation","category":"MATHEMATICAL EQUATION"},"edit-equation":{"name":"Edit Equation","category":"MATHEMATICAL EQUATION"},"create-latex":{"name":"Create using LaTeX","category":"MATHEMATICAL EQUATION"},"edit-latex":{"name":"Edit using LaTeX","category":"MATHEMATICAL EQUATION"},"document-settings":{"name":"Document Settings","category":"View"},"form-filling-and-protection":{"name":"Form filling and Protection","category":"CONTENT CONTROL"},"html-to-word":{"name":"HTML to Word","category":"CONVERSIONS"},"defaultSample":"word/hello-world"}
}
export const apiList: any = {};
