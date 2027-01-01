import { SlicePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Photo } from '../../models/json-placeholder';

@Component({
  selector: 'app-photo-list',
  imports: [SlicePipe],
  templateUrl: './photo-list.component.html',
  styleUrl: './photo-list.component.scss'
})
export class PhotoListComponent implements OnInit {
  public photos = signal<Photo[]>([]);
  public loadError = signal<string | null>(null);
  private photosApiUrl = 'https://jsonplaceholder.typicode.com/photos';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Photo[]>(this.photosApiUrl).subscribe({
      next: (data) => this.photos.set(data),
      error: () =>
        this.loadError.set('Could not load photos. Check your connection and try again.')
    });
  }
}
