import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResserviceService } from '../services/resservice.service';

@Component({
  selector: 'app-detailsres',
  templateUrl: './detailsres.component.html',
  styleUrls: ['./detailsres.component.css']
})
export class DetailsresComponent implements OnInit {
  // simple variable named `res`
  res: any = null

  constructor(private route: ActivatedRoute, private resservice: ResserviceService, private router: Router) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')
    if (id) {
      this.resservice.showsugg(id).subscribe((data: any) => {
        this.res = data
      })
    }
  }

  back() { this.router.navigate(['/list']) }

}
