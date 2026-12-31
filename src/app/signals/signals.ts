import { Component, computed, signal } from '@angular/core';

interface Employee {
  id: number;
  name: string;
  department: string;
  active: boolean;
}

@Component({
  imports: [],
  selector: 'app-signals',
  styleUrl: './signals.scss',
  templateUrl: './signals.html',
})
export class Signals {
  // 1. Original employee data
  employees = signal<Employee[]>([
    {
      id: 1,
      name: 'John',
      department: 'IT',
      active: true,
    },
    {
      id: 2,
      name: 'David',
      department: 'HR',
      active: false,
    },
    {
      id: 3,
      name: 'Sarah',
      department: 'Finance',
      active: true,
    },
  ]);

  // 2. Search input
  searchText = signal('');

  // 3. Total employees
  totalEmployees = computed(() => this.employees().length);

  // 4. Active employees
  activeEmployees = computed(() => this.employees().filter((emp) => emp.active).length);

  // 5. Inactive employees
  inactiveEmployees = computed(() => this.totalEmployees() - this.activeEmployees());

  // 6. Search filtering
  filteredEmployees = computed(() => {
    const search = this.searchText().toLowerCase();

    return this.employees().filter((emp) => emp.name.toLowerCase().includes(search));
  });

  // 7. Update search
  onSearch(value: string) {
    this.searchText.set(value);
  }

  // 8. Add employee
  addEmployee() {
    const newEmployee: Employee = {
      id: Date.now(),
      name: 'Michael',
      department: 'IT',
      active: true,
    };

    this.employees.update((current) => [...current, newEmployee]);
  }

  // 9. Toggle employee status
  toggleStatus(id: number) {
    this.employees.update((current) =>
      current.map((emp) => (emp.id === id ? { ...emp, active: !emp.active } : emp)),
    );
  }
}
