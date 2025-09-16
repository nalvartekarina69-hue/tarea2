import { Component } from '@angular/core';
import { ListFormat } from 'typescript';

type listaFooter={
  titulo:string,
  subti?: string[],
}

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

  listaFooter:listaFooter[]=[
    {
      titulo:'Correo Institucionales',
      subti:['consultaseinformes@munilavictoria.gob.pe',
        'buzondesugerencias@munilavictoria.gob.pe'
      ]
    },
    {titulo:'Municipalidad',
      subti:['Historia', 'Sedes','Alcalde','Transparencia','Agenda']
    },
    {titulo:'Enlaces Externos',
      subti:['Reniec', 'Sunat','Indecopi','Indeci','Sunarp','El peruano']
    },
    {titulo:'Telefonos',
      subti:['Palacio Municipal: (01)5102070', 'GSAT: (01)5101777',
        'Seguridad Ciudadana: (01)5102080','Fiscalizacion: (01)5102133','Central Policial: 105 / 964-605-570']
    }
  ]
}
