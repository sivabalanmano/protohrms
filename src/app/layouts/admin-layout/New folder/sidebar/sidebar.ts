import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { AutoCompleteModule } from 'primeng/autocomplete';

interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, AutoCompleteModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class Sidebar implements OnInit {

  searchValue = '';
  suggestions: string[] = [];
  private allLabels: string[] = [];

  navItems: NavItem[] = [];

  ngOnInit(): void {
    this.navItems = [
      { label: 'Dashboard', icon: 'pi pi-home', route: '/dashboard' },
      {
        label: 'Employees',
        icon: 'pi pi-users',
        expanded: false,
        children: [
          { label: 'All Employees', icon: 'pi pi-list', route: '/employees' },
          { label: 'Add Employee', icon: 'pi pi-user-plus', route: '/employees/new' },
          { label: 'Departments', icon: 'pi pi-sitemap', route: '/departments' }
        ]
      },
      {
        label: 'Attendance',
        icon: 'pi pi-calendar',
        expanded: false,
        children: [
          { label: 'Daily Attendance', icon: 'pi pi-calendar-plus', route: '/attendance/daily' },
          { label: 'Leave Requests', icon: 'pi pi-clock', route: '/attendance/leave' }
        ]
      },
      {
        label: 'Payroll',
        icon: 'pi pi-wallet',
        expanded: false,
        children: [
          { label: 'Salary Slips', icon: 'pi pi-file', route: '/payroll/slips' },
          { label: 'Payroll Settings', icon: 'pi pi-cog', route: '/payroll/settings' }
        ]
      },
      { label: 'Reports', icon: 'pi pi-chart-bar', route: '/reports' },
      { label: 'Settings', icon: 'pi pi-cog', route: '/settings' }
    ];

    this.allLabels = this.flatten(this.navItems);
  }

  private flatten(items: NavItem[]): string[] {
    let out: string[] = [];
    for (const item of items) {
      out.push(item.label);
      if (item.children) out = out.concat(this.flatten(item.children));
    }
    return out;
  }

  completeMethod(event: { query: string }): void {
    const q = event.query.toLowerCase();
    this.suggestions = this.allLabels.filter(l => l.toLowerCase().includes(q));
  }

  toggleGroup(item: NavItem): void {
    item.expanded = !item.expanded;
  }
}
