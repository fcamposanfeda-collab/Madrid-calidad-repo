import type { LegalDocument } from '../../types/legal';
import { company } from '../company';

export const cookiesDocument: LegalDocument = {
  title: 'POLÍTICA DE COOKIES',
  intro: [
    `Titular: ${company.legalName}`,
    `CIF: ${company.cif}`,
    `Domicilio social: ${company.address}`,
    `Correo electrónico: ${company.email}`,
    `Sitio web: ${company.website}`,
    'En cumplimiento del artículo 22.2 de la Ley 34/2002, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), y del Reglamento (UE) 2016/679 (RGPD), se informa al usuario sobre el uso de cookies en este sitio web.',
  ],
  sections: [
    {
      title: '1. ¿Qué son las cookies?',
      paragraphs: [
        'Las cookies son archivos que se descargan en el dispositivo del usuario al acceder a determinadas páginas web. Permiten almacenar y recuperar información sobre la navegación realizada desde dicho equipo y, dependiendo de la información que contengan, pueden utilizarse para reconocer al usuario.',
      ],
    },
    {
      title: '2. Tipos de cookies utilizadas',
      paragraphs: [
        'Actualmente madridcalidad.es no instala cookies de análisis, de personalización ni publicitarias. Estas son las categorías que existen y cómo se aplican en este sitio:',
      ],
      subsections: [
        {
          title: 'a) Cookies técnicas o necesarias',
          paragraphs: [
            'Permiten la navegación y el funcionamiento básico del sitio web (formularios de contacto, seguridad, preferencias de consentimiento, etc.).',
            'Estas cookies no requieren consentimiento previo.',
          ],
        },
        {
          title: 'b) Cookies de análisis',
          paragraphs: [
            'Permiten cuantificar el número de usuarios y analizar la utilización que hacen los usuarios del sitio web, con la finalidad de mejorar los servicios ofrecidos.',
            'Este sitio no utiliza cookies de análisis en este momento. Si en el futuro se incorporan, solo se instalarán si el usuario presta su consentimiento expreso.',
            'Para contar de forma agregada las visitas, los clics en los enlaces de contacto y los formularios enviados, el sitio utiliza Umami. Esta herramienta no instala cookies en el dispositivo del usuario.',
          ],
        },
        {
          title: 'c) Cookies de personalización (en su caso)',
          paragraphs: [
            'Permiten recordar preferencias del usuario como idioma o configuración regional.',
          ],
        },
        {
          title: 'd) Cookies publicitarias (solo si se implementan en el futuro)',
          paragraphs: [
            'Gestionan los espacios publicitarios y pueden analizar hábitos de navegación para mostrar publicidad personalizada. Actualmente, salvo que se indique lo contrario, este sitio web no utiliza cookies publicitarias.',
          ],
        },
      ],
    },
    {
      title: '3. Base jurídica',
      paragraphs: [
        'Cookies técnicas: interés legítimo del responsable.',
        'Cookies analíticas y de personalización: consentimiento del usuario.',
        'El usuario puede retirar su consentimiento en cualquier momento.',
      ],
    },
    {
      title: '4. Conservación de las cookies',
      paragraphs: [
        'Las cookies se conservarán durante el tiempo necesario para cumplir con su finalidad o hasta que el usuario las elimine manualmente desde su navegador.',
        'Las cookies analíticas suelen tener una duración máxima de 24 meses.',
      ],
    },
    {
      title: '5. Gestión y configuración de cookies',
      paragraphs: [
        'El usuario puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración del navegador: Google Chrome, Mozilla Firefox, Microsoft Edge o Safari.',
        'La desactivación de determinadas cookies puede afectar al funcionamiento correcto del sitio web.',
      ],
    },
    {
      title: '6. Actualización de la Política de Cookies',
      paragraphs: [
        'MADRID CALIDAD CONSTRUCTIVA SL podrá modificar la presente Política de Cookies en función de exigencias legislativas o con la finalidad de adaptarla a nuevas instrucciones de la Agencia Española de Protección de Datos.',
        'Se recomienda revisar esta política periódicamente.',
      ],
    },
  ],
};
