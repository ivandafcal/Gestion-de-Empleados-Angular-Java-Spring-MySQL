import { Component } from '@angular/core';
import { Employee } from '../employee';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css'
})
export class CreateEmployee {

  employee: Employee = new Employee();

  constructor(private employeeService: EmployeeService, 
    private router: Router) { }

  ngOnInit(): void {

  }

  //metodo para guardar al empleado
  saveEmployee(){
    this.employeeService.createEmployee(this.employee).subscribe( data =>{
      console.log('Empleado creado:', data);
      this.goToEmployeeList();
    }, 
    error => console.log(this.employee));
  }

  //volver a la lista cuando has guardado el empleado en bbdd
  goToEmployeeList(){
    this.router.navigate(['/employees']);
  }

  //funcion que se llama al enviar el formulario
  onSubmit(){
  console.log(this.employee);
  this.saveEmployee();
}

}
