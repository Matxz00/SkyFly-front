import { Component, inject, signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router'; // Retirado ReactiveFormsModule de aquí
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

// Importa tus servicios
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-two-fa-verification',
  standalone: false, // Usando estructura modular
  templateUrl: './two-fa-verification.html',
  styleUrls: [],
})
export class TwoFaVerificationComponent {
  
}
