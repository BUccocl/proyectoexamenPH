import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { DatabaseService } from '../../services/database'; 
import { AvisoFormComponent } from '../../components/aviso-form/aviso-form.component';

@Component({
  selector: 'app-nuevo-aviso',
  templateUrl: './nuevo-aviso.page.html',
  styleUrls: ['./nuevo-aviso.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, AvisoFormComponent]
})
export class NuevoAvisoPage {

  constructor(
    private dbService: DatabaseService,
    private navCtrl: NavController
  ) {}

  get bddLista(): boolean {
    return this.dbService.obtenerEstadoBD();
  }

  async guardarAviso(datosDelAviso: any) {
    if (!this.bddLista) {
      console.warn('Intento de guardado bloqueado: Base de datos no lista.');
      return;
    }

    try {
      await this.dbService.agregarAviso(datosDelAviso);
      await this.navCtrl.navigateForward('/home');
    } catch (error) {
      console.error('Error crítico al intentar guardar en DB:', error);
      alert('Error al guardar en la base de datos: ' + error);
    }
  }
}