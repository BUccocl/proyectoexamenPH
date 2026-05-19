import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { IonicModule } from '@ionic/angular';   
import { RouterModule } from '@angular/router'; 
import { DatabaseService } from '../../services/database'; 
import { Aviso } from '../../models/aviso.model';
import { AvisoItemComponent } from '../../components/aviso-item/aviso-item.component';
import { addIcons } from 'ionicons';
import { add, camera } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonicModule, 
    RouterModule, 
    AvisoItemComponent
  ]
})
export class HomePage {
  
  avisos: Aviso[] = [];
  isModalOpen = false;
  avisoSeleccionado: Aviso | null = null;

  constructor(private dbService: DatabaseService) {
    addIcons({ add, camera });
  }

  async ionViewWillEnter() {
    await this.verificarYFormatearCarga();
  }

  async verificarYFormatearCarga() {
    if (this.dbService.obtenerEstadoBD()) {
      await this.cargarAvisos();
    } else {
      setTimeout(async () => {
        await this.verificarYFormatearCarga();
      }, 300);
    }
  }

  async cargarAvisos() {
    try {
      this.avisos = await this.dbService.obtenerAvisos();
      console.log('Lista de avisos sincronizada en Home:', this.avisos);
    } catch (error) {
      console.error('Error al solicitar los avisos al DatabaseService:', error);
    }
  }

  abrirConfirmacionEliminar(aviso: Aviso) {
    this.avisoSeleccionado = aviso;
    this.isModalOpen = true; 
  }

  async confirmarEliminar() {
    if (this.avisoSeleccionado && this.avisoSeleccionado.id !== undefined) {
      try {
        await this.dbService.eliminarAviso(this.avisoSeleccionado.id);
        console.log(`Registro #${this.avisoSeleccionado.id} eliminado con éxito.`);
        this.cerrarModal();
        await this.cargarAvisos();
      } catch (error) {
        console.error('Hubo un fallo al intentar eliminar el registro:', error);
      }
    }
  }

  cerrarModal() {
    this.isModalOpen = false;
    this.avisoSeleccionado = null;
  }
}