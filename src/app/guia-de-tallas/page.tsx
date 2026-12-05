import type { Metadata } from "next";
import Image from "next/image";
import { InfoShell } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Guía de tallas | Tienda" };

export default function GuiaDeTallasPage() {
  return (
    <InfoShell title="Guía de tallas">
      <Image src="/images/guia-tallas-1.jpg" alt="Guía de tallas" width={1920} height={400} className="h-auto w-full" unoptimized />

      <h2 className="pt-4 text-base font-bold uppercase tracking-wide text-black">Importancia de elegir la ropa correcta</h2>
      <p>
        En Pilatos, entendemos que elegir la ropa adecuada va más allá del estilo; también impacta nuestra comodidad. La ropa incorrecta
        puede causar incomodidades, restricciones en el movimiento e incluso afectar nuestra autoestima. Por eso es esencial seleccionar
        prendas que se ajusten bien y nos hagan sentir cómodos y seguros.
      </p>

      <h2 className="pt-4 text-base font-bold uppercase tracking-wide text-black">Medidas precisas, ajuste perfecto</h2>
      <p>
        Para encontrar la talla adecuada de ropa, es importante tomar medidas precisas de tu cuerpo. Utiliza una cinta métrica para medir
        tu busto o pecho, cintura, cadera y otras medidas relevantes. Recuerda que las medidas pueden variar según la marca y el estilo de
        la prenda, por lo que es importante consultar la guía de tallas.
      </p>

      <h2 className="pt-4 text-base font-bold uppercase tracking-wide text-black">Tablas de conversión y ajuste</h2>
      <p>
        Consulta nuestras tablas de conversión de tallas para asegurarte de que estás seleccionando la talla correcta según el sistema de
        numeración. Ten en cuenta el ajuste de la prenda; algunas prendas están diseñadas para un ajuste ceñido, mientras que otras tienen
        un corte más holgado.
      </p>
      <Image src="/images/guia-tallas-2.jpg" alt="Tabla de tallas" width={776} height={479} className="mx-auto h-auto w-full max-w-xl" unoptimized />
    </InfoShell>
  );
}
