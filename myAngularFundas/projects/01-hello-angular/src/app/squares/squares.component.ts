import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
    selector: 'app-squares',
    standalone: true,
    imports: [CommonModule],
    template: `
    <button *ngIf="!value">{{value}}</button>
    <button *ngIf="!value=='X'">{{value}}</button>
    <button *ngIf="!value=='Y'">{{value}}</button>
  `,
    styles: `button:{width:100%, height:100%, font-size: 5em !important}`,
})

export class Squares {
    @Input value: "X" | "O" | null = null
}