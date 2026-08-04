import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MenuModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {

  @Output() toggleSidebar = new EventEmitter<void>();

  notificationCount = 5;

  userMenuItems: MenuItem[] = [
    { label: 'Profile', icon: 'pi pi-user' },
    { label: 'Account Settings', icon: 'pi pi-cog' },
    { separator: true },
    { label: 'Logout', icon: 'pi pi-sign-out' }
  ];

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }
}
