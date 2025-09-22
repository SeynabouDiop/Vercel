import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  user: User | null = null;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.user = user;
    });

    // Charger les données à jour du profil
    this.authService.getProfile().subscribe(
      user => {
        this.user = user;
      },
      error => {
        console.error('Erreur lors du chargement du profil', error);
      }
    );
  }

  logout(): void {
    this.authService.logout();
  }

}
