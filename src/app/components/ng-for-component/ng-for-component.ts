import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ng-for-component.html',
  styleUrl: './ng-for-component.css',
})
export class NgForComponent {
  cityList: string[] = ['Pune', 'Hyderabad', 'Mumbai', 'Delhi', 'Bangalore'];

  employeeArray: any[] = [
    {
      empId: 'EMP001',
      name: 'John Doe',
      designation: 'Software Engineer',
      department: 'Engineering',
      salary: 75000,
    },
    {
      empId: 'EMP002',
      name: 'Emily Clark',
      designation: 'QA Engineer',
      department: 'Quality Assurance',
      salary: 68000,
    },
    {
      empId: 'EMP003',
      name: 'David Smith',
      designation: 'Project Manager',
      department: 'Project Management',
      salary: 98000,
    },
    {
      empId: 'EMP004',
      name: 'Sophia Taylor',
      designation: 'HR Executive',
      department: 'Human Resources',
      salary: 60000,
    },
    {
      empId: 'EMP005',
      name: 'James Anderson',
      designation: 'DevOps Engineer',
      department: 'Infrastructure',
      salary: 85000,
    },
    {
      empId: '12345',
      name: 'Sanjay',
      designation: 'DevOps Engineer',
      department: 'Infrastructure',
      salary: 85000,
    },
  ];

  updateEmp(updatedEmp: any) {
    this.employeeArray = this.employeeArray.filter(
      (emp) => emp.empId === updatedEmp,
    );
  }

  trackByEmp(index: number, employee: any): string {
    return employee.empId;
  }
}
