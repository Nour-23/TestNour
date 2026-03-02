import { Component, OnInit } from '@angular/core';
import { Res } from '../models/res';
import { ResserviceService } from '../services/resservice.service';

@Component({
  selector: 'app-listres',
  templateUrl: './listres.component.html',
  styleUrls: ['./listres.component.css']
})
export class ListresComponent implements OnInit {
  listfavres: Res[] = []
  search = '';
  listsuggestiondb: Res[] = []

  suggestions: any[] = [
    { id: 1, name: 'Residence A', address: 'Adresse A', image: '', status: 'acceptee', created_at: new Date(), updated_at: new Date() },
    { id: 2, name: 'Residence B', address: 'Adresse B', image: '', status: 'en_attente', created_at: new Date(), updated_at: new Date() }
  ]

  constructor(private resservice: ResserviceService) { }

  ngOnInit(): void {
    this.resservice.showallsugg().subscribe((data: any) => {
      this.listsuggestiondb = data || []
    }, err => {
      console.error('Erreur chargement:', err)
      this.listsuggestiondb = this.suggestions
    })
  }

  // selected residence to show details inline
  // navigation-based details (use routerLink in template)

  searchbytitlle() {
    if (!this.search) return this.listsuggestiondb
    return this.listsuggestiondb.filter(
      r => r.name.toLowerCase().includes(this.search.toLowerCase()))
  }

  deletesugg(id: any) {
    this.resservice.deletesugg(id).subscribe(() => {
      this.ngOnInit()
      console.log('deleted')
    })
  }

}

