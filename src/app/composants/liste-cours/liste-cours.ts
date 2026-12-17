import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FiltreCoursPipe } from '../../pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../pipes/tri-cours-pipe';
import { Cours, COURS } from '../../donnees/cours';
import { Component } from '@angular/core';
@Component({
  selector: 'app-liste-cours',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    FiltreCoursPipe,
    TriCoursPipe,
    UpperCasePipe
  ],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css'
})
export class ListeCours {
  recherche = '';
  tri: 'asc' | 'desc' = 'asc';

  cours: Cours[] = COURS;
}