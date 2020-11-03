import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-anonymous-questionnaire',
  templateUrl: './anonymous-questionnaire.component.html',
  styleUrls: ['./anonymous-questionnaire.component.scss']
})
export class AnonymousQuestionnaireComponent implements OnInit {

  anonymousURL: string;
  routeURL: any;
  urlSafe: SafeResourceUrl;
  constructor(private route: ActivatedRoute, public sanitizer: DomSanitizer) {
    this.routeURL = this.route;
    this.anonymousURL = 'https://lightq.co/AnonymousQuestionnaire?QuestionnaireName=' + this.routeURL.params.value.QuestionnaireName;
    this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.anonymousURL);
  }

  ngOnInit() {
  }

}
