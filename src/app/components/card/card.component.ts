import { Component, EventEmitter, Input, input, model, OnInit, Output } from '@angular/core';
import {  IonicModule } from '@ionic/angular';
import { User } from 'src/app/home/home.page';
@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  imports: [
    IonicModule
  ]
})
export class CardComponent  implements OnInit {
  @Input() user! : User;
  @Output() editUser = new EventEmitter<User>()
  @Output() deleteUser = new EventEmitter<number>();
  @Input() title!: string;
  @Input() subtitle!: string;
  @Input() description!: string;
  constructor() { }

  ngOnInit() {}

}
