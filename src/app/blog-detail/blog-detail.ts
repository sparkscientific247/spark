import { Component, OnInit  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-blog-detail',
  standalone: false,
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.scss'
})
export class BlogDetail  implements OnInit {
  blog: any;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

ngOnInit(): void {

      window.scrollTo({ top: 0, behavior: 'smooth' });

  this.http.get<any>('/assets/blog-data.json').subscribe((data: any) => {
    this.blog = data; // no data.blogs
  });
}

}
