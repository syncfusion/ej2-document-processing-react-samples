"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../pdf/config");
var config_2 = require("../word/config");
var config_3 = require("../excel/config");
var config_4 = require("../powerpoint/config");
exports.samplesList = [
    {
        'name': 'PDF', 'type': 'update', 'category': 'Document Processing Library', 'order': '13', 'path': 'pdf', 'samples': config_1.PdfSampleOrder, 'ftName': 'pdf'
    },
    {
        'name': 'Word', 'type': 'new', 'category': 'Document Processing Library', 'order': '15', 'path': 'word', 'samples': config_2.WordSampleOrder, 'ftName': 'word'
    },
    {
        'name': 'Excel', 'type': 'new', 'category': 'Document Processing Library', 'order': '16', 'path': 'excel', 'samples': config_3.ExcelSampleOrder, 'ftName': 'excel'
    },
    {
        'name': 'PowerPoint', 'type': 'new', 'category': 'Document Processing Library', 'order': '17', 'path': 'powerpoint', 'samples': config_4.PowerPointSampleOrder, 'ftName': 'powerpoint'
    }
];
