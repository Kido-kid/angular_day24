import { Component, inject, Input } from '@angular/core';
import { StateService } from '../core/state.service';

@Component({
  selector: 'app-grandchild',
  imports: [],
  templateUrl: './grandchild.component.html',
  styleUrl: './grandchild.component.scss'
})
export class GrandchildComponent {
  @Input() user!: string;
  @Input() index!: number;

  private state = inject(StateService);

  rename(){
    const newName = prompt("Enter new name:",this.user);
    if(newName){
      this.state.renameUser(this.index,newName);
    }
  }
}
