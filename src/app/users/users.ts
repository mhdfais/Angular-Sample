import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [FormsModule, CommonModule],
  // standalone:true,
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent {
  users: string[] = ['fais'];
  newUser:string=""

  addUser(){
    if(!this.newUser.trim()) return

    this.users.push(this.newUser)
    this.newUser="";
  }

  num:number=0

  increase(){
    this.num=this.num+=1
  }

  decrease(){
    if(this.num==0) return
    this.num=this.num-=1
  }

  reset(){
    this.num=0
  }
}
