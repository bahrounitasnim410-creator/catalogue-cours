import { Component, Input } from '@angular/core';
import { Cours } from '../../donnees/cours';

@Component({
  selector: 'app-detail-cours',
  imports: [],
  templateUrl: './detail-cours.html',
  styleUrl: './detail-cours.css',
})
export class DetailCoursComponent {
  @Input() cours!: Cours;
}