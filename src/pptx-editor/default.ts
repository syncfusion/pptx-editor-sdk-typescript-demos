import { loadCultureFiles } from '../common/culture-loader';
import { PptxEditor, ThumbnailView, Toolbar, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

/**
 * Default PPTX editor sample
 */

(window as any).default = (): void => {
    loadCultureFiles();
    let container: HTMLElement = document.getElementById('container');
    let editor: PptxEditor = new PptxEditor({
        id: 'editor', theme: "tailwind3",
        documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
    }, container);
};