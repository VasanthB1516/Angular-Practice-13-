import { Component } from '@angular/core';
type UserRole = 'admin' | 'editor' | 'viewer' | 'guest';
@Component({
  selector: 'app-switch-case',
  standalone: true,
  imports: [],
  templateUrl: './switch-case.component.html',
  styleUrl: './switch-case.component.css'
})
export class SwitchCaseComponent {
  userRole : UserRole = 'editor';

  user = {
    name: 'Vasanth',
    lastLogin: '2026-07-17 15:20',
    postsPublished: 14,
    pendingReviews: 3,
    notifications: 5
  };

  roleLabel(role:UserRole):string{
    switch (role){
      case 'admin' :
        return 'Administrator';
      case 'editor' :
        return 'Content Editor';
      case 'viewer' :
        return 'Read-Only Viewer';
      case 'guest':
        return 'Gues User';
    }
  }

  changeRole(role: UserRole) {
    this.userRole = role;
  }
}
