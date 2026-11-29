import { Route } from 'react-router-dom';
import * as React from 'react';
import CreatePresentation from './create-presentation-functional';
import Image from './image-functional';
import Chart from './chart-functional';
import Table from './table-functional';
import HeaderAndFooter from './header-and-footer-functional';
import Slide from './slide-functional';
import FindAndReplace from './find-and-replace-functional';
import FindAndHighlight from './find-and-highlight-functional';
export const powerpointRoutes = (<>
         <Route path='/:theme/powerpoint/create-presentation' Component={CreatePresentation}/>
         <Route path='/:theme/powerpoint/image' Component={Image}/>
         <Route path='/:theme/powerpoint/chart' Component={Chart}/>
         <Route path='/:theme/powerpoint/table' Component={Table}/>
         <Route path='/:theme/powerpoint/header-and-footer' Component={HeaderAndFooter}/>
         <Route path='/:theme/powerpoint/slide' Component={Slide}/>
         <Route path='/:theme/powerpoint/find-and-replace' Component={FindAndReplace}/>
         <Route path='/:theme/powerpoint/find-and-highlight' Component={FindAndHighlight}/>

    </>);
export const powerpointCategory = { "create-presentation": { "name": "Create", "category": "GETTING STARTED" }, "image": { "name": "Image", "category": "SLIDE ELEMENTS" }, "chart": { "name": "Chart", "category": "SLIDE ELEMENTS" }, "table": { "name": "Table", "category": "SLIDE ELEMENTS" }, "header-and-footer": { "name": "Header And Footer", "category": "SLIDE ELEMENTS" }, "slide": { "name": "Slide", "category": "SLIDE ELEMENTS" }, "find-and-replace": { "name": "Find and Replace", "category": "EDITING" }, "find-and-highlight": { "name": "Find and Highlight", "category": "EDITING" }, "defaultSample": "powerpoint/create-presentation" };
