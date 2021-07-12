import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable()
export class SeoserviceService {

   constructor(private title: Title, private meta: Meta, @Inject(DOCUMENT) private doc) {
   }
   setPageTitle(title: string) {
      this.title.setTitle(title);
   }
   getPageTitle() {
      return this.title.getTitle();
   }

   updateDescription(desc: string) {
      this.meta.updateTag({ name: 'description', content: desc })
   }

   createLinkForCanonicalURL() {
      let link: HTMLLinkElement = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
      link.setAttribute('href', this.doc.URL);
   }

}
