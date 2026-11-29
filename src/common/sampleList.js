define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.skipCommonChunk = exports.apiList = exports.samplesList = void 0;
    exports.samplesList = [{ "name": "PPTX Editor", "directory": "pptx-editor", "type": "new", "category": "PPTX Viewers & Editors", "hideOnDevice": true, "ftName": "pptx-editor", "samples": [{ "url": "default", "name": "Default Functionalities", "type": "new", "category": "PPTX Editor", "description": "This example demonstrates how to view, present, navigate, and print PowerPoint presentations (PPTX) online using the PPTX editor.", "api": { "PptxEditor": ["documentPath"], "Toolbar": ["toolbar"], "ThumbnailView": ["thumbnailView"], "Magnification": ["magnification"], "Navigation": ["navigation"] }, "uid": "00000", "order": 0, "component": "PPTX Editor", "dir": "pptx-editor", "parentId": "00", "hideOnDevice": true }], "order": 0, "uid": "00" }];
    exports.apiList = { "pptx-editor/default": [{ "name": "documentPath", "description": "<p>PPTX document path or URL. Set at construction or changed later, it is fetched and\nloaded through the same path as {@link load}; failures raise <code>loadFailed</code>.</p>\n", "type": "string|undefined", "link": "//ej2.syncfusion.com/documentation/api/pptxeditor/#documentpath" }, { "name": "toolbar", "description": "", "type": "NavToolbar", "link": "//ej2.syncfusion.com/documentation/api/gantt/toolbar#toolbar" }] };
    exports.skipCommonChunk = ["card", "avatar", "badge"];
});
