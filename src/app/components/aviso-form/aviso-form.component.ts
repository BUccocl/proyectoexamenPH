import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CameraService } from '../../services/camera';

@Component({
  selector: 'app-aviso-form',
  templateUrl: './aviso-form.component.html',
  styleUrls: ['./aviso-form.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class AvisoFormComponent implements OnInit {
  avisoForm!: FormGroup;
  fotoCapturada: string | null = null;

  @Input() dbReady: boolean = false;
  @Output() onSave = new EventEmitter<any>();

  constructor(private fb: FormBuilder, private cameraService: CameraService) {}

  ngOnInit() {
    this.avisoForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]],
      tipo: ['', Validators.required]
    });
  }

  async capturarFoto() {
    const foto = await this.cameraService.tomarFoto();
    if (foto) {
      this.fotoCapturada = foto;
    }
  }

  enviarFormulario() {
    if (this.avisoForm.valid) {
      const datosAviso = {
        ...this.avisoForm.value,
        foto: this.fotoCapturada
      };
      this.onSave.emit(datosAviso); 
      this.avisoForm.reset();
      this.fotoCapturada = null;
    }
  }
}