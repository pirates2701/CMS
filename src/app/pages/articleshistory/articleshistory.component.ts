import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-articleshistory',
  templateUrl: './articleshistory.component.html',
  styleUrls: ['./articleshistory.component.scss']
})
export class ArticleshistoryComponent implements OnInit {

  legislators: any[] = [
    {value: '1', viewValue: 'Josh - josh12@gmail.com'},
    {value: '2', viewValue: 'Sandra - sandra99@gmail.com'},
    {value: '3', viewValue: 'Kevin - kevin44@gmail.com'},
  ];
  constructor() { }

  ngOnInit() {
  }

}
