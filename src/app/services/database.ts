import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private isDbReady: boolean = false;

  constructor() {
    this.inicializarBaseDeDatos();
  }

  async inicializarBaseDeDatos() {
    try {
      this.db = await this.sqlite.createConnection(
        'comunidad_peor_es_nada',
        false,
        'no-encryption',
        1,
        false
      );
      await this.db.open();

      const queryTabla = `
        CREATE TABLE IF NOT EXISTS avisos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          titulo TEXT NOT NULL,
          descripcion TEXT,
          tipo TEXT,
          foto TEXT,
          fecha TEXT
        );
      `;
      await this.db.run(queryTabla);
      
      this.isDbReady = true;
      console.log('Base de datos SQLite inicializada y lista.');
    } catch (error) {
      console.error('Error al inicializar SQLite:', error);
    }
  }

  async agregarAviso(aviso: any) {
    if (!this.isDbReady || !this.db) {
      throw new Error('La base de datos aún no está lista. Intenta de nuevo en un segundo.');
    }

    try {
      const sql = `INSERT INTO avisos (titulo, descripcion, tipo, foto, fecha) VALUES (?, ?, ?, ?, ?);`;
      
      const valores = [
        aviso.titulo,
        aviso.descripcion,
        aviso.tipo,
        aviso.foto || null,
        aviso.fecha || new Date().toISOString()
      ];

      const resultado = await this.db.run(sql, valores);
      console.log('Publicación guardada con éxito en SQLite:', resultado);
      return resultado;
    } catch (error) {
      console.error('Error interno al ejecutar el INSERT:', error);
      throw error;
    }
  }

  async obtenerAvisos() {
    if (!this.isDbReady || !this.db) return [];
    try {
      const resultado = await this.db.query('SELECT * FROM avisos ORDER BY id DESC;');
      return resultado.values || [];
    } catch (error) {
      console.error('Error al consultar los avisos:', error);
      return [];
    }
  }

  async eliminarAviso(id: number) {
    if (!this.isDbReady || !this.db) {
      throw new Error('La base de datos aún no está inicializada.');
    }

    try {
      const sql = `DELETE FROM avisos WHERE id = ?;`;
      const resultado = await this.db.run(sql, [id]);
      console.log(`Registro con ID ${id} eliminado correctamente de SQLite.`);
      return resultado;
    } catch (error) {
      console.error('Error interno al ejecutar el DELETE en SQLite:', error);
      throw error;
    }
  }

  obtenerEstadoBD(): boolean {
    return this.isDbReady;
  }
}