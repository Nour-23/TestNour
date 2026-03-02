
import { Component, OnInit } from '@angular/core';
import { ResserviceService } from '../services/resservice.service';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-addlist',
  templateUrl: './addlist.component.html',
  styleUrls: ['./addlist.component.css']
})
export class AddlistComponent implements OnInit {
  // reactive form for beginners (clear, validated)
  addForm!: FormGroup;

  constructor(private resservice: ResserviceService, private router: Router) { }

  ngOnInit(): void {
    this.addForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.maxLength(100)]),
      address: new FormControl('', [Validators.required, Validators.maxLength(300)]),
      image: new FormControl(''),
      status: new FormControl('en_attente', [Validators.required])
    });
  }

  submit() {
    if (this.addForm.invalid) return;
    const newRes = this.addForm.value; 
    this.resservice.createsugg(newRes as any).subscribe(() => {
      this.router.navigate(['/list']);
    }, err => console.error('Erreur création:', err));
  }

  // helpers for template
  get name() { return this.addForm.get('name'); }
  get address() { return this.addForm.get('address'); }
}
