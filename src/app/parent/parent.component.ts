import { Component, inject } from '@angular/core';
import { StateService } from '../core/state.service';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss'
})
export class ParentComponent {
  public state =  inject(StateService);

  addRandomUser(){
    const name = 'User'+ Math.floor(Math.random()*100);
    this.state.addUser(name);
  }

}
