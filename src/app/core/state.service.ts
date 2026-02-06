import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  users = signal<string[]>(['Alice','Bob']);
  userCount = computed(()=>this.users().length);

  addUser(name:string){
    this.users.update(list=>[... list, name]);
  }

  renameUser(index: number,newName: string){
    this.users.update(list=>
      list.map((u,i)=>(i===index?newName: u))
    )
  }
  constructor() { }
}
