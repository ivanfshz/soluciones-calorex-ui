import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService, AuthUser } from '../../services/auth.service';

@Injectable({ providedIn: 'root' })
export class ConsultationsService {

  private api = 'http://localhost:8080/api/consultations';
  private currentUser: AuthUser | null = null;

   constructor(
      private http: HttpClient,
      private authService: AuthService
    ) {
      this.authService.user$.subscribe((user: AuthUser | null) => {
        this.currentUser = user;
      });
    }

  save(data: any) {
    return this.http.post(this.api, data);
  }

  generatePdf(data: any) {
    import('jspdf').then(jsPDF => {
      const doc = new jsPDF.default('p', 'mm', 'a4');

      const primaryColor = '#0F766E';
      const lightGray = '#F0FDF4';

      /* ===============================
         CARGA DE IMAGEN (FORMA CORRECTA)
      =============================== */
      const logo = new Image();
      logo.src = 'assets/img/img.png';

      logo.onload = () => {

        /* ===== CABECERA ===== */
        doc.setFillColor(primaryColor);
        doc.rect(0, 0, 210, 30, 'F');

        doc.addImage(logo, 'PNG', 10, 5, 20, 20);

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(16);
        doc.text('CENTRO MÉDICO DOCTOR NEFTALI', 105, 18, { align: 'center' });

        doc.setFontSize(10);
        doc.text('CONSULTA MÉDICA', 105, 25, { align: 'center' });

        /* ===== CONTENIDO ===== */
        let y = 40;
        doc.setTextColor(0);

        doc.setFontSize(12);
        doc.text('Datos del Médico', 14, y);
        doc.line(14, y + 1, 196, y + 1);

        y += 8;
        doc.setFontSize(10);
        doc.text(`Doctor: ${this.currentUser?.user ?? 'N/A'}`, 14, y);
        doc.text(`Especialidad: ${data.specialty}`, 110, y);

        y += 6;
        doc.text(`Cédula: ${data.license}`, 14, y);
        doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 110, y);

        y += 12;
        doc.setFontSize(12);
        doc.text('Paciente', 14, y);
        doc.line(14, y + 1, 196, y + 1);

        y += 8;
        doc.setFontSize(10);
        doc.text(`Paciente: ${data.patientName}`, 14, y);

        y += 12;
        doc.setFontSize(12);
        doc.text('Diagnóstico', 14, y);
        doc.line(14, y + 1, 196, y + 1);

        y += 6;
        doc.setFillColor(lightGray);
        doc.rect(14, y, 182, 20, 'F');
        doc.setFontSize(10);
        doc.text(data.diagnosis || 'N/A', 16, y + 7, { maxWidth: 178 });

        y += 30;
        doc.setFontSize(12);
        doc.text('Tratamiento', 14, y);
        doc.line(14, y + 1, 196, y + 1);

        y += 6;
        doc.setFillColor(lightGray);
        doc.rect(14, y, 182, 25, 'F');
        doc.setFontSize(10);
        doc.text(data.treatment || 'N/A', 16, y + 7, { maxWidth: 178 });

        /* ===== PIE ===== */
        doc.setFontSize(8);
        doc.setTextColor(120);
        doc.text(
          'Documento clínico generado automáticamente',
          105,
          290,
          { align: 'center' }
        );

        /* ===== GUARDAR ===== */
        doc.save('consulta-medica.pdf');
      };

      logo.onerror = () => {
        console.error('No se pudo cargar el logo');
      };
    });
  }
}
/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ConsultationsService {

  private api = 'http://localhost:8080/api/consultations';

  constructor(private http: HttpClient) {}

  save(data: any) {
    return this.http.post(this.api, data);
  }

  generatePdf(data: any) {
    import('jspdf').then(jsPDF => {
      const doc = new jsPDF.default();

      doc.text('Consulta Médica', 10, 10);
      doc.text(`Doctor: ${data.doctorName}`, 10, 20);
      doc.text(`Licencia: ${data.license}`, 10, 30);
      doc.text(`Especialidad: ${data.specialty}`, 10, 40);

      doc.text(`Paciente: ${data.patientName}`, 10, 55);
      doc.text(`Diagnóstico: ${data.diagnosis}`, 10, 70);
      doc.text(`Tratamiento: ${data.treatment}`, 10, 90);

      doc.save('consultaMedida.pdf');
    });
  }
}
*/
