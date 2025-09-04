import { Component } from '@angular/core';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../services/employee.service';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  constructor(private router: Router) {}
  private api = inject(EmployeeService);
  employees$: Observable<Employee[]> = this.api.getEmployeesList();
  trackById(_i: number, e: Employee) { return e.id; }

  updateEmployee(id: number) {
    this.router.navigate(['/update-employee', id]);
  }

  deleteEmployee(id: number) {
    this.api.deleteEmployee(id).subscribe(() => {
      this.employees$ = this.api.getEmployeesList();
    });
  }

  employeeDetails(id: number) {
    this.router.navigate(['/employee-details', id]);
  }
}

  // employees: Employee[] = [
  //   { id: 1, firstName: 'Ivan', lastName: 'Dafa', emailId: 'ivan@gmail.com' },
  //   { id: 2, firstName: 'Santi', lastName: 'Dafauce', emailId: 'santi@gmail.com' },
  //   { id: 3, firstName: 'Esther', lastName: 'Calvo', emailId: 'esther@gmail.com' }
  // ];
