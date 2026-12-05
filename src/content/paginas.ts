// Contenido estático de las páginas informativas del footer, extraído de pilatos.com (clon local).
// Para editar un texto basta con cambiarlo aquí: las páginas se generan a partir de este archivo.

export type Block = { t: "h" | "p" | "li"; text: string } | { t: "table"; rows: string[][] };
export type InfoPageData = { title: string; blocks: Block[]; truncated?: boolean };

export const PAGES: Record<string, InfoPageData> = {
 "politicas": {
  "title": "Políticas de privacidad",
  "blocks": [
   {
    "t": "h",
    "text": "POLÍTICAS DE MANEJO DE DATOS"
   },
   {
    "t": "h",
    "text": "Políticas de cancelación"
   },
   {
    "t": "p",
    "text": "Si quieres hacer la cancelación de tu pedido, puedes gestionarlo siguiendo estos pasos:"
   },
   {
    "t": "li",
    "text": "En la parte superior de la página, ingresa a MI CUENTA (En el ícono de una persona)."
   },
   {
    "t": "li",
    "text": "Ingresa tu correo electrónico y clave e ingresa."
   },
   {
    "t": "li",
    "text": "Ve a PEDIDOS y elige el pedido que quieres cancelar."
   },
   {
    "t": "li",
    "text": "Finalmente da click en SOLICITAR CANCELACIÓN."
   },
   {
    "t": "p",
    "text": "Esta cancelación se puede hacer únicamente antes de que el pedido sea facturado, de lo contrario debes esperar que llegue el pedido y ejercer el DERECHO AL RETRACTO."
   },
   {
    "t": "h",
    "text": "Derecho de retracto"
   },
   {
    "t": "p",
    "text": "Si deseas hacer el cambio de alguno de nuestros productos, debes tener en cuenta que: De acuerdo con el derecho de retracto consagrado por la ley 1480 art. 47 del Estatuto del consumidor, el término máximo para ejercer este derecho es de 5 días hábiles contados a partir de la entrega del producto. El derecho al retracto tiene esta excepción para que sea válido: En los contratos de adquisición de bienes de uso personal (ropa interior, medias, pantalonetas de baño u otros). El transporte y demás gastos que conlleve a la devolución serán asumidos por Estudio de Moda S.A.S. Aplica únicamente para el primer cambio. En caso de que se cumplan todas las condiciones mencionadas, PILATOS devolverá la suma total pagada, sin descuentos o retenciones, y el término para la devolución del dinero no podrá exceder de 15 días calendario. Proceso para acceder al derecho de retracto:"
   },
   {
    "t": "li",
    "text": "Cumplir con todas las condiciones antes mencionadas."
   },
   {
    "t": "li",
    "text": "Enviar la solicitud dentro de los 5 primeros días hábiles después de haber recibido el pedido al correo https://www.pilatos.com/pqr (este correo se responde de lunes a viernes de 8am a 5pm), la cual debe ser enviada por el titular de la compra."
   },
   {
    "t": "li",
    "text": "O diligenciar completamente el siguiente formulario aquí igualmente dentro de los 5 primeros días hábiles después de haber recibido el pedido."
   },
   {
    "t": "li",
    "text": "Devolver el producto en las mismas condiciones en que lo recibiste y el proveedor de transporte lo recogerá en el mismo lugar que lo entregó. El transporte y demás gastos que conlleve a la devolución serán asumidos por Estudio de Moda S.A.S. Aplica únicamente para el primer cambio."
   },
   {
    "t": "li",
    "text": "Es importante aclarar que los productos no deben haber sido usados, tienen que tener las etiquetas y material de embalaje completos y originales.IMPORTANTE:"
   },
   {
    "t": "li",
    "text": "Los productos pasan por un proceso de calidad y en caso de no cumplir las condiciones puede no ser aceptado el derecho al retracto"
   },
   {
    "t": "li",
    "text": "Los cambios y devoluciones están sujetos a disponibilidad de inventario."
   },
   {
    "t": "li",
    "text": "Los cambios y devoluciones de www.pilatos.com pueden realizarse en las tiendas físicas, pero los cambios pertenecientes a compras hechas en tiendas físicas no pueden hacerse en las líneas de tienda online.Si realizas un cambio por medio de la tienda online, debes tener en cuenta que a partir del momento que recibamos el paquete en nuestra bodega, por motivo de bioseguridad, debe mantenerse 3 días aislado."
   },
   {
    "t": "h",
    "text": "Políticas de Cambios"
   },
   {
    "t": "li",
    "text": "Debes identificar el producto y la fecha de compra."
   },
   {
    "t": "li",
    "text": "El producto debe estar nuevo, sin abrir y/o usar. Si el producto ha sido abierto, debe estar sin uso, con todos sus empaques originales, marquillas, piezas, accesorios, manuales completos y etiquetas adheridas."
   },
   {
    "t": "li",
    "text": "La ropa interior (pantis, sostenes, bóxeres, pantaloncillos, calcetines) no tienen cambio."
   },
   {
    "t": "li",
    "text": "Si existe algún error un tu pedido, puedes solicitar el cambio de acuerdo a estos tiempos:"
   },
   {
    "t": "li",
    "text": "Plazo máximo para cambio (Hasta 30 días)."
   },
   {
    "t": "li",
    "text": "Prendas en promoción no tienen cambio, excepto que sea por uso del derecho de retracto."
   },
   {
    "t": "li",
    "text": "Para prendas de vestir, billeteras, bolsos y/o zapatos: 90 días calendario después de la compra."
   },
   {
    "t": "li",
    "text": "Plazo máximo para cambio de relojes, fragancias y/o gafas: 8 días calendario después de la compra.- Por políticas de cambio no se hace devolución de dinero en efectivo, se genera un código o bono virtual para ser redimido dentro del sitio, excepto que sea por uso del derecho de retracto."
   },
   {
    "t": "li",
    "text": "Los cambios de las prendas se hacen por el valor efectivamente cancelado."
   },
   {
    "t": "p",
    "text": "Formas de solicitar un cambio de una prenda de línea (producto en promoción solo puede hacerse cambio por derecho al retracto)"
   },
   {
    "t": "li",
    "text": "Enviar la solicitud de cambio dentro de los 30 primeros días hábiles después de haber recibido el pedido al correo https://www.pilatos.com/pqr 2. Ir a la tienda física más cercana excepto franquicias presentando la cédula del cliente o la factura"
   },
   {
    "t": "li",
    "text": "O diligenciar completamente el siguiente formulario aquí igualmente dentro de los 30 primeros días hábiles después de haber recibido el pedido."
   },
   {
    "t": "p",
    "text": "En cualquiera de estos casos se te informará sobre el proceso. * Estudio de moda S.A.S tiene hasta 15 días hábiles para responder el correo indicando el proceso que debes seguir. El transporte y demás gastos que conlleve a la devolución serán asumidos por Estudio de Moda S.A.S. Aplica únicamente para el primer cambio. Después de solicitar el cambio, tenemos estas opciones:"
   },
   {
    "t": "li",
    "text": "Bono cargado por el valor de la compra para ser redimido online."
   },
   {
    "t": "li",
    "text": "Devolución del dinero. (Si aplica el Derecho al retracto)"
   }
  ]
 },
 "cambios-devoluciones": {
  "title": "Cambios y devoluciones",
  "blocks": [
   {
    "t": "p",
    "text": "Los cambios y devoluciones están sujetos a disponibilidad de inventario. Los cambios y devoluciones de www.pilatos.com pueden realizarse en las tiendas físicas, pero los cambios pertenecientes a compras hechas en tiendas físicas no pueden hacerse en las líneas de tienda online."
   }
  ]
 },
 "reversso": {
  "title": "Cómo hacer tus cambios y devoluciones",
  "blocks": [
   {
    "t": "h",
    "text": "CAMBIOS Y DEVOLUCIONES"
   },
   {
    "t": "p",
    "text": "¿Necesitas realizar una devolución y prefieres hacerlo desde la comodidad de tu hogar? ¡Reversso te lo pone fácil! Aprende a realizar tus devoluciones en línea."
   },
   {
    "t": "p",
    "text": "Iniciar una devolución"
   },
   {
    "t": "p",
    "text": "Los más vendidos"
   }
  ]
 },
 "linea-etica": {
  "title": "Línea Ética",
  "blocks": [
   {
    "t": "p",
    "text": "La Línea Ética de ESTUDIO DE MODA S.A.S es un medio por el cual puedes presentar denuncias de comportamientos o situaciones que vayan en contra de la ética y la transparencia en el actuar de las personas que hacen parte de nuestra compañía, colaboradores, proveedores y todo aquel relacionado con EDM."
   },
   {
    "t": "p",
    "text": "Para reportar o denunciar puedes enviar un correo electrónico a lineaetica@estudiodemoda.com.co sobre el cual garantizamos tu anonimato."
   }
  ]
 },
 "terminos-condiciones": {
  "title": "Términos y condiciones",
  "blocks": [
   {
    "t": "p",
    "text": "PARA VER LOS TÉRMINOS Y CONDICIONES DE LA RED DE LA FELICIDAD HAZ CLICK AQUÍ."
   },
   {
    "t": "p",
    "text": "BIENVENIDO AL SITIO PILATOS.COMAl ingresar, revisar y comprar en este sitio web te comprometes a leer, informarte y cumplir los términos y condiciones de uso, además, tienes la obligación de respetar las políticas de privacidad. El contenido, productos y ofertas que encuentras en este sitio web aplican únicamente para Colombia. Estudio de Moda S.A.S podrá realizar modificaciones en cualquier momento de los términos y condiciones aquí descritos. Las modificaciones que se hagan en los términos y condiciones empiezan a estar vigentes a partir del momento que aparezcan publicadas."
   },
   {
    "t": "p",
    "text": "INFORMACIÓN DE CONTACTO DE SERVICIO AL CLIENTEEn cumplimiento de la Ley 1480 de 2011, ESTUDIO DE MODA S.A.S informa que somos una sociedad constituida bajo la República de Colombia, con número de identificación tributaria – NIT. 890.926.803-1, con domicilio en la ciudad de Medellín, dirección de notificación judicial en la Calle 16 #55 – 129 Oficina 302, Medellín. teléfono (604) 607 36 93 ext: 4297 - 4300 y correo electrónico para servicio al cliente online Ingresar PQR"
   },
   {
    "t": "p",
    "text": "FINALIDADLa página web está diseñada para la presentación al consumidor de los productos y servicios prestados por Estudio de Moda S.A.S en sus establecimientos de comercio y que podrán igualmente ser adquiridos por el consumidor por este medio electrónico. Adicionalmente, se presentan artículos, blogs, información y eventos, relacionados con las marcas que comercializa Estudio de Moda S.A.S Esta página web podrá ser utilizada para revisión, compra y consulta de productos importados y/o nacionales que Estudio de Moda S.A.S pone a disposición de sus usuarios y consumidores.Estudio de Moda S.A.S. podrá modificar y/o descontinuar productos en cualquier momento, y se obliga a entregar al consumidor productos de iguales o similares características en caso de novedad en el inventario. Sin embargo, los colores de los productos que el consumidor ve en su monitor dependen de las características tecnológicas de dichos dispositivos, por lo tanto, Estudio de Moda S.A.S. no garantiza que el color que muestre el monitor del consumidor sea exactamente igual al color real del producto. En consecuencia, la visualización de los colores de los productos comercializados a través de nuestra página web dependerá de los instrumentos electrónicos que utilice. Por esta razón, las características de los productos son informadas en su descripción."
   },
   {
    "t": "p",
    "text": "DERECHOS DE PROPIEDAD INDUSTRIAL E INTELECTUALLa información, (documentos, imágenes, vídeos, herramientas, gráficos, marcas, nombres, logos y demás material que se encuentra en esta página web), están protegidos conforme a lo establecido en la legislación Colombiana e internacional sobre derechos de autor, propiedad intelectual e industrial; por lo tanto, su uso está exclusivamente delimitado a fines personales de revisión, compra y consulta.Así las cosas, la publicación de los contenidos que se encuentran en este sitio web, NO concede al consumidor algún tipo de licencia de uso de marca, derechos de autor o propiedad intelectual a quien visita, consulta o realiza compras a través de éste sitio web.INFORMACIÓN DE LOS CONSUMIDORESComo consumidor deberás contar con plena capacidad legal para obligarse y contratar los servicios prestados por Estudio de Moda S.A.S. En todo caso, únicamente permitiremos a personas mayores de edad, debidamente identificadas con cédula de ciudadanía o cédula de extranjería el registrarse y efectuar operaciones de compra a través de esta página"
   },
   {
    "t": "p",
    "text": "REGISTRO Y DATOS PERSONALESPara realizar pagos online será necesario tu registro en la página web. Para tal efecto, se requiere de información personal y confidencial. Esta información será de uso exclusivo de Estudio de Moda S.A.S. De acuerdo con lo dispuesto en la Ley Estatutaria 1581 de 2012, sobre la protección de datos personales, Estudio de Moda S.A.S se compromete a guardar la confidencialidad y seguridad de la información que los usuarios depositen en nuestra página web. El registro, contraseña y nombre de usuario de cada uno de nuestros consumidores será de uso exclusivo para éste y no podrá ser transferido a terceras personas. Los datos referidos en estos términos y condiciones tendrán como finalidad validar las órdenes de compra, mejorar la labor de información y comercialización de los productos y servicios prestados por Estudio de Moda S.A.S"
   },
   {
    "t": "p",
    "text": "DISPOSICIONES CONTRACTUALESEstudio de Moda S.A.S presta el servicio de venta por internet tomando los debidos cuidados para garantizar la seguridad de la información y transacciones realizadas, sin embargo, no podremos hacernos responsables de demoras en la operación o transmisión, errores tecnológicos, manipulación por terceros no autorizados o cualquier evento de invasión o manipulación tecnológica en el funcionamiento de la página web. En consecuencia, cualquier transacción realizada por el consumidor deberá estar sujeta a la confirmación tanto por parte de éste como de Estudio de Moda S.A.S, y la misma podrá ser cancelada cuando se presente alguna de las situaciones antes descritas. Los productos y precios incluidos en esta página están dirigidos al público en general y por consiguiente, será necesaria siempre una confirmación y aceptación de parte de Estudio de Moda S.A.S de su orden de compra y del pago realizado, momento en el cual se expedirá la correspondiente factura y se entenderá perfeccionado el contrato de venta entre el usuario y Estudio de Moda S.A.S"
   },
   {
    "t": "p",
    "text": "LIMITACIONES Y RESTRICCIONES DE PEDIDOSEstudio de Moda S.A.S en su Sitio, puede según su criterio, limitar o cancelar la cantidad de unidades compradas por un Cliente, cuando la compra no cumpla con todas las condiciones y restricciones informadas en sus políticas y términos y condiciones. Por consiguiente Estudio de Moda S.A.S cancelará las compras que superen el máximo de unidades permitidas (15 unidades) para un (1) número de identificación. Lo que quiere decir que una persona identificada con cédula de ciudadanía o cédula de extranjería, podrá realizar compras en un día por el número máximo permitido (15 unidades). Estas restricciones incluyen todos los pedidosrealizados desde un mismo número de cédula por día, así como pagos realizados con la misma tarjeta débito y/o crédito y pedidos con la misma dirección de envío o de facturación"
   },
   {
    "t": "p",
    "text": "Medios de pagoPrevio a la aceptación de la orden de compra, Estudio de Moda S.A.S, verificará que se haya efectuado el pago del pedido a través de los siguientes medios de pago:• Bancolombia• Vale de recompra• PSE (Cuenta de ahorros o cuenta corriente)• Tarjeta de crédito: Visa, American Express, Diners Club International, Mastercard• Nequi• Addi• Sistecredito• Google PayDebes tener en cuenta que la pasarela de pagos es MercadoPago, en consecuencia, su administración y control no se encuentra a cargo de Estudio de Moda S.A.S. Por lo tanto, las devoluciones de dinero se realizarán a través de Mercado Pago. Pese a que esta página cuenta con conexiones seguras y confiables para la realización de transacciones electrónicas, Estudio de Moda S.A.S en calidad de prestador del servicio se exime de responsabilidad por cualquier daño que se pueda generar ante alguna falla en las operaciones o comunicaciones de las entidades Financieras emisoras de las tarjetas válidas para efectuar los pagos."
   },
   {
    "t": "p",
    "text": "POLÍTICAS DE ENVÍO POR MOTIVO DE CONTINGENCIAESTUDIO DE MODA S.A.S., informa a sus clientes y consumidores que, debido a la contingencia presentada en el país y a las afectaciones operativas informadas por la empresa transportadora COORDINADORA MERCANTIL S.A.S. informa que podrán presentarse novedades, restricciones y ampliaciones en los tiempos habituales de entrega de los pedidos cuyo origen, destino o tránsito corresponda a alguna de las zonas afectadas.De acuerdo con la información suministrada por la transportadora COORDINADORA MERCANTIL S.A.S., las afectaciones se presentan principalmente en:· Pereira y Manizales, incluidas las poblaciones atendidas desde estas ciudades.· Cali, incluidas las poblaciones de reexpedición atendidas desde esta ciudad.· Quibdó y Buenaventura.La cobertura y las zonas afectadas podrán variar de acuerdo con las condiciones de seguridad, acceso y operación informadas por la transportadora.En condiciones normales, ESTUDIO DE MODA S.A.S., a través de COORDINADORA MERCANTIL S.A.S., realiza la entrega de los productos adquiridos dentro de un plazo estimado de dos (2) a ocho (8) días hábiles, contados a partir del día hábil siguiente a la aceptación de la orden de compra.Durante la contingencia, los pedidos cuyo origen, destino o tránsito corresponda a alguna de las zonas afectadas podrán tener un plazo estimado de entrega de ocho(8) a quince(15) días hábiles, contados a partir del día hábil siguiente a la aceptación de la orden de compra. Sujetos a las condiciones de seguridad, acceso, cobertura y restablecimiento de la operación de la empresa transportadora COORDINADORA MERCANTIL S.A.S.Estos tiempos podrán verse afectados adicionalmente por restricciones de movilidad, cierres de vías, alteraciones de orden público, condiciones de seguridad, dificultades de acceso, suspensión de cobertura u otras circunstancias de fuerza mayor o caso fortuito que impidan o retrasen la operación logística. En caso de presentarse alguna novedad relevante relacionada con el pedido, ESTUDIO DE MODA S.A.S., informará al consumidor, a través de los datos de contacto registrados en la compra o de sus canales de atención, las novedades relevantes de las que tenga conocimiento y que afecten la entrega del pedidoEstudio de Moda S.A.S. podrá abstenerse temporalmente de aceptar pedidos o realizar entregas en zonas que se encuentren por fuera del área de cobertura o cuya operación haya sido suspendida por la transportadora como consecuencia de la contingencia.Cuando la restricción se conozca después de aceptada la orden de compra, ESTUDIO DE MODA S.A.S. informará oportunamente al consumidor y gestionará las alternativas legalmente aplicables, según las circunstancias del pedido y la decisión del consumidor.Las demás condiciones establecidas en la Política de Envíos de ESTUDIO DE MODA S.A.S., relacionadas con recepción de pedidos, intentos de entrega, disponibilidad de inventario, devoluciones y demás disposiciones aplicables, continuarán vigentes y sin modificaciones.El consumidor asumirá el valor del envío del producto adquirido al destino informado. El valor del envío y transporte será indicado al momento de generar la orden de compra y podrá variar de acuerdo con el municipio de destino.Los clientes podrán validar el estado de entrega del pedido utilizando el número de guía correspondiente a través del enlace: https://www.coordinadora.com/portafolio-de-servicios/servicios-en-linea/rastrear-guias/Nota: Los tiempos especiales establecidos en esta política son temporales y aplicarán únicamente durante la vigencia indicada o mientras persistan las afectaciones operativas asociadas a la contingencia. Una vez normalizada la operación, se retomarán los tiempos habituales de entrega establecidos por ESTUDIO DE MODA S.A.S."
   },
   {
    "t": "p",
    "text": "POLITICAS DE ENVÍOEl consumidor asumirá el valor del envío del producto adquirido al destino informado. El valor del envío y transporte de los productos será informado al momento de generar la orden de compra, aclarando que dicho cargo puede variar conforme al municipio a donde deba efectuarse. A partir de la aceptación de la orden de compra al consumidor, Estudio de Moda S.A.S por medio de la empresa transportadora Coordinadora Mercantil S.A.S, se encontrará obligado a efectuar la entrega del producto adquirido a través de este sitio web, en los términos estipulados para la misma, esto es, de 2 a 8 días hábiles después de la aceptación de la orden de compra. Estudio de Moda S.A.S igualmente, podrá negarse a aceptar pedidos o realizar la entrega de los productos, en áreas que se encuentren por fuera del área de cobertura."
   },
   {
    "t": "p",
    "text": "Estudio de Moda S.A.S. cumplirá con dicho término de entrega siempre que no se presente ninguna circunstancia de fuerza mayor o caso fortuito que genere una demora en la entrega. Dicho caso será informado al consumidor.Se entiende que cualquier persona mayor de edad que se encuentre en el domicilio donde debe realizarse la entrega, está autorizada por el consumidor para recibir su pedido, y, por tanto, Estudio de Moda S.AS. queda exonerada de cualquier responsabilidad por la entrega que realizare, siempre que la misma se haga en el domicilio registrado en la orden de compra. Lo anterior también es aplicable para la entrega en porterías de unidades o urbanizaciones residenciales o en porterías de otro tipo de inmuebles. En caso de que el pedido no sea recibido en el lugar informado por el cliente, Estudio de Moda S.A.S., a través de la compañía de envíos, realizará otros dos intentos de entrega. Si en la tercera visita por parte de la compañía de envíos, el pedido no es recibido, Estudio de Moda S.A.S. contactará al cliente para validar la dirección de entrega de su pedido.La venta estará sujeta al inventario del producto. Si al momento de realizar la orden no se cuenta con el producto, Estudio de Moda S.A.S procederá a contactar al consumidor y pondrá a su disposición un bono cargado por el valor de la compra o la devolución del dinero. Además, los clientes podrán validar el estado de entrega del pedido a través del sitio www.coordinadora.comMétodos de entrega:"
   },
   {
    "t": "p",
    "text": "DOMICILIO TRADICIONAL:· La transportadora encargada de estos envíos es Coordinadora.· El tiempo de entrega es entre 2 A 8 días hábiles dependiendo del lugar de destino.· Puedes hacer seguimiento a tu pedido por medio del siguiente Link: https://www.coordinadora.com/portafolio-de-servicios/servicios-en-linea/rastrear-guias/"
   },
   {
    "t": "p",
    "text": "TÉRMINOS Y CONDICIONES ENVÍO EXPRESS- PILATOS"
   },
   {
    "t": "p",
    "text": "Los presentes Términos y Condiciones (en adelante, los \"Términos\") son establecidos por Estudio de Moda S.A.S., identificada con el NIT 890.926.803-1 (en adelante, la \"Empresa\"). Al realizar una compra en línea y seleccionar la opción de envío express, el consumidor acepta estos Términos, los cuales se regirán conforme a las siguientes disposiciones."
   },
   {
    "t": "li",
    "text": "Envío Express: La opción de Envío Express permite a los clientes recibir sus pedidos de manera rápida y eficiente. A continuación, se detallan las condiciones específicas para este servicio:"
   },
   {
    "t": "li",
    "text": "1 Tiempo de Entrega: Las entregas del servicio de Envío Express se realizarán dentro de los siguientes plazos, dependiendo de la opción seleccionada:Entrega Sprint (Día Siguiente): Los pedidos realizados después de las 11:00 a.m. serán entregados al día siguiente, con la entrega programada a más tardar a las 10:00 p.m."
   },
   {
    "t": "li",
    "text": "2 Cobertura Geográfica: La opción de Envío Express está disponible para las siguientes áreas:Medellín: Operación Sprint: Perímetro urbano de Medellín, Itagüí, Envigado, Sabaneta, El Santuario, Caldas, Bello, Rionegro, El Retiro, La Ceja, Marinilla, San Antonio de Pereira, Copacabana, Girardota, San Antonio de Prado.Bogotá: Operación Sprint: Perímetro urbano de Bogotá, Soacha, Chía, Cota, Madrid, Funza y Mosquera.Cali: Operación Sprint: Perímetro urbano de Cali, Acopi, Yumbo, Jamundí, Palmira, Buga, Tuluá, Cerrito, Vijes, Yotoco, Darién, Ginebra, Guacarí.El servicio de Envío Express entre ciudades únicamente aplica para las ciudades de Bogotá, Medellín y Cali. Para otras ciudades, se aplicará el servicio de envío tradicional, cuyo detalle está disponible en la página web:"
   },
   {
    "t": "li",
    "text": "Valor de Envío:El valor del servicio de Envío Express para los diferentes tipos de operación será el siguiente:NextDay: $10.000Entre ciudades: Bogotá y Cali $13.000Buga, El Cerrito, Jamundí y Palmira: $15.000"
   },
   {
    "t": "li",
    "text": "Derecho de Retracto:En cumplimiento con la Ley 1480 de 2011, el cliente podrá ejercer el derecho de retracto dentro de los 5 días hábiles siguientes a la entrega del producto.EXCLUSIONES:El derecho de retracto no será aplicable a productos de uso personal, tales como ropa interior, medias, trajes de baño, entre otros.El envío gratis por compras superiores de $400.000 no aplicaría para entrega por medio de envio express.Este servicio estará disponible únicamente cuando el cliente lo seleccione expresamente al momento de realizar la compra. En tal caso, el costo del envío express deberá ser asumido por el cliente, incluso si se cumplen las condiciones establecidas para acceder al envío gratuito. El servicio de envío express no aplica los días sábado, domingo ni festivos.Las marcas que NO aplican para envío express son: RVCA, Billabong, Element, Quiksilver, Roxy, Oakley, Alpinestars, Stance, Ecovessel, Santeco, Brooks, New Era, The North Face y Tennis."
   },
   {
    "t": "li",
    "text": "1 Proceso de Retracto:El cliente debe asegurarse de que el producto esté en las mismas condiciones en que lo recibió, con etiquetas y embalaje original.El cliente deberá enviar una solicitud de retracto a través de nuestro correo de atención al cliente dentro de los 5 días hábiles posteriores a la entrega del producto.El transporte para la devolución será cubierto por Estudio de Moda S.A.S., y el producto deberá ser recogido en la misma dirección donde fue entregado."
   },
   {
    "t": "li",
    "text": "Cambios y Devoluciones:Los cambios y devoluciones estarán sujetos a la disponibilidad de inventario.Los productos deben estar sin uso, con etiquetas y embalaje original para ser considerados para un cambio o devolución, de acuerdo con los términos establecidos en el sitio web: https://www.pilatos.com/cambios-devoluciones.Los Términos y Condiciones completos se pueden consultar en el siguiente enlace: https://www.pilatos.com/terminos-condiciones."
   },
   {
    "t": "li",
    "text": "Políticas Generales:El cliente podrá seleccionar el método de entrega después de ingresar la dirección de destino y ciudad en el proceso de compra."
   },
   {
    "t": "li",
    "text": "Responsabilidad y Limitaciones:Estudio de Moda S.A.S. no será responsable por retrasos o fallas en la entrega derivados de causas ajenas a su control, tales como condiciones meteorológicas adversas, huelgas, accidentes, o cualquier otro imprevisto que afecte el proceso logístico.Los envíos de productos serán gestionados por la empresa transportadora 99 minutos."
   },
   {
    "t": "li",
    "text": "Modificaciones a los Términos y Condiciones: Estudio de Moda S.A.S. se reserva el derecho de modificar estos Términos en cualquier momento. Las modificaciones serán comunicadas oportunamente a los clientes a través de la página web oficial: https://www.pilatos.com/."
   },
   {
    "t": "p",
    "text": "POLÍTICAS DE CANCELACIÓNSi quieres hacer la cancelación de tu pedido, puedes gestionarlo siguiendo estos pasos: 1- En la parte superior de la página, ingresa a MI CUENTA (En el ícono de una persona). 2- Ingresa tu correo electrónico y clave e ingresa. 3- Ve a PEDIDOS y elige el pedido que quieres cancelar. 4- Finalmente da click en SOLICITAR CANCELACIÓN. Esta cancelación se puede hacer únicamente antes de que el pedido sea facturado, de lo contrario debes esperar que llegue el pedido y ejercer el DERECHO DE RETRACTO.Derecho de retracto Si deseas hacer el cambio de alguno de nuestros productos y ejercer el derecho de retracto, debes tener en cuenta que, de acuerdo con el derecho de retracto consagrado por la Ley 1480 de 2011 en el artículo 47, el término máximo para ejercer este derecho es de 5 días hábiles contados a partir de la entrega del producto.El derecho al retracto no se aplicará en el siguiente caso: En los contratos de adquisición de bienes de uso personal (ropa interior, medias, vestidos de baño, pantalonetas de baño u otros).El transporte y los demás gastos que conlleve la devolución serán asumidos por Estudio de Moda S.A.S.En caso de que se cumplan todas las condiciones mencionadas, PILATOS devolverá la suma total pagada, sin descuentos o retenciones, y el término para la devolución del dinero no podrá exceder de 15 días calendario desde el momento en el que el consumidor ejerció su derecho."
   },
   {
    "t": "p",
    "text": "PROCESO PARA ACCEDER AL DERECHO DE RETRACTO:1- Cumplir con todas las condiciones antes mencionadas. 2- Enviar la solicitud dentro de los 5 primeros días hábiles después de haber recibido el pedido al correo Ingresar PQR (este correo se responde de lunes a viernes de 8am a 5pm), la cual debe ser enviada por el titular de la compra. 3- Devolver el producto en las mismas condiciones en que lo recibiste y el proveedor de transporte lo recogerá en el mismo lugar que lo entregó. El transporte y demás gastos que conlleve a la devolución serán asumidos por Estudio de Moda S.A.S.. 4- Es importante aclarar que los productos no deben haber sido usados, deben tener las etiquetas y material de embalaje completos y originales."
   },
   {
    "t": "p",
    "text": "IMPORTANTE:· Los productos pasan por un proceso de calidad y en caso de no cumplir las condiciones informadas previamente puede no ser aceptado el derecho al retractocompras hechas en tiendas físicas no pueden hacerse en las líneas de tienda online."
   },
   {
    "t": "p",
    "text": "CAMBIOS Y DEVOLUCIONES:· Los cambios y devoluciones están sujetos a disponibilidad de inventario. · Los cambios y devoluciones de www.pilatos.com pueden realizarse en las tiendas físicas, pero los cambios pertenecientes a compras hechas en tiendas físicas no pueden hacerse en las líneas de tienda online.Políticas de cambios 1- Debes identificar el producto y la fecha de compra. 2- El producto debe estar nuevo, sin abrir y/o usar. Si el producto ha sido abierto, debe estar sin uso, con todos sus empaques originales, marquillas, piezas, accesorios, manuales completos y etiquetas adheridas. 3- La ropa interior (pantis, sostenes, bóxeres, pantaloncillos, calcetines) no tiene cambio. 4- Si existe algún error un tu pedido o simplemente quieres cambiar tu producto, puedes solicitar el cambio de acuerdo con estos tiempos:· Plazo máximo para cambio: hasta 30 días después de haber recibido el producto.· Prendas en promoción no tienen cambio, excepto que sea por uso del derecho de retracto o por garantía legal.· Para prendas de vestir, billeteras, bolsos y/o zapatos: 30 días calendario después de la compra.· Plazo máximo para cambio de relojes, fragancias y/o gafas: 8 días calendario después de la compra.· Por políticas de cambio, no se hace devolución de dinero en efectivo, sino que se genera un código o bono virtual para ser redimido dentro del sitio, excepto que sea por ejercicio del derecho de retracto o por garantía legal. También podrás solicitar el cambio del producto y dirigirte a una tienda física para cambiarlo por otro producto, en caso de que no desees redimir el bono virtual.5- Los cambios de las prendas se hacen por el valor efectivamente cancelado.Procedimiento para solicitar un cambio de una prenda de línea (para los productos comprados en promoción, solo puede hacerse cambio por talla, porderecho de retracto o por garantía legal) 1- Enviar la solicitud de cambio dentro de los 30 primeros días calendario después de haber recibido el pedido al correo Ingresar PQR 2- O, ir a la tienda física más cercana, excepto franquicias, presentando la cédula del cliente o la factura de compra.En cualquiera de estos casos se te informará sobre el proceso. * Estudio de moda S.A.S tiene hasta 15 días hábiles para responder el correo indicando el proceso que debes seguir. El transporte y demás gastos que conlleve a la devolución serán asumidos por Estudio de Moda S.A.S. Aplica únicamente para el primer cambio. Después de solicitar el cambio, tenemos estas opciones: 1- Cambio por talla o color de producto.2- Bono cargado por el valor de la compra para ser redimido online. IMPORTANTE: Si realizas un cambio por medio de la tienda online, debes tener en cuenta que a partir del momento que recibamos el paquete en nuestra bodega, por motivo de bioseguridad, debe mantenerse 3 días aislado."
   },
   {
    "t": "p",
    "text": "CAMBIO DE TALLA O DEVOLUCIÓN DESDE TU CASAo Te informamos que para realizar cambios tienes un máximo de 30 días a partir de la fecha en la que recibiste el pedido, el producto debe estar en perfectas condiciones, sin uso y contar con sus etiquetas.o Puedes realizar tus cambios en algunas de nuestras tiendas según lo indicado en el siguiente enlace https://www.pilatos.com/cambios-devoluciones o puedes solicitar tu cambio en línea haciendo clic en el siguiente enlace: https://pilatos.reversso.com/o 1) Ingresa los 11 números de pedido, seguido del guion y los dígitos 01, junto con el correo electrónico con el cual realizaste la compra. Ejemplo: 12345678901-01o 2) Haz clic sobre la imagen del producto o los productos que deseas cambiar o devolver. Selecciona la razón.o 3)Selecciona si es cambio o devolución. Cambiar:o Si el cambio es el mismo producto, solo debes seleccionar la imagen que te muestra la plataforma y seleccionar la talla de preferencia.o En caso de que desees cambiar por otro producto puedes elegir otro producto escribiendo el nombre de este en el buscador. El valor del nuevo producto debe ser igual o superior al monto inicial. Devolver: Tienes la opción de elegirMedio de pago original: crédito o débito.o 4) Confirma los datos del remitente, corrobora tus datos personales, realiza el pago de ser necesario y confirma tu solicitud.o El producto pasará por revisión de nuestro equipo, el cual definirá si el cambio o devolución es aprobado o rechazado, lo cual se informará vía correo electrónico."
   },
   {
    "t": "p",
    "text": "POLÍTICAS DE GARANTÍAS1- Los requisitos para hacerla efectiva serán los establecidos por el fabricante o proveedor en la factura, o en el cuerpo del producto, calcomanía adherida, manual de instrucciones, empaque o similar, o los establecidos a través de los presentes términos y condiciones.2- En primera instancia, Estudio de Moda S.A.S. estudiará la garantía, y si considera que es procedente por presentarse una falla de calidad, idoneidad o seguridad, escogerá si procede a la reparación del bien o a la devolución del dinero.3- El término de la garantía se suspenderá mientras el consumidor esté privado del uso del producto con ocasión de la efectividad de la garantía.4- Si se produce el cambio total del producto por otro, el término de garantía del nuevo producto empezará a correr de nuevo al momento en el que se reponga el producto.5- Una vez Estudio de Moda S.A.S. reciba un producto para estudio por garantía legal, entregará constancia al cliente de dicha recepción. En dicho caso, el producto será sometido a estudios internos con los cuales se concluirá si la garantía es procedente o no, informándole al consumidor dicha decisión por escrito. En caso de que no sea procedente, se informarán las razones para negarla.6- Si el producto presenta reincidencia en la misma falla, cuando este ya ha sido reparado por Estudio de Moda S.A.S. y siempre que se encuentre vigente la garantía, o no se cuente con el repuesto requerido para el correcto funcionamiento del producto, se procederá al cambio del producto o a la devolución de lo pagado por este, a elección del consumidor.7- La garantía legal será la definida en la etiqueta del producto, si esta no lo determina corresponderá a la señalada en la factura de venta o en los presentes términos y condiciones. Nuestros productos tienen diferentes términos de garantía, pasado dicho término, se entenderá vencida la efectividad de la garantía legal y su periodo para reclamarla. Te compartimos los términos por tipo de producto para que tengas claro hasta cuándo puedes gestionar tus casos:• Para prendas de vestir, billeteras, gorras bolsos, zapatos y accesorios de las marcas Pilatos, Diesel, Superdry, Kipling, Marithe Francois Girbaud, Replay y New Balance 90 días calendario después de la compra.• Para accesorios marca Kipling 90 días calendario después de la compra.• BOLSOS y MALETAS Kipling 1 año después de la compra.• Gafas OAKLEY y RAYBAN: 1 año después de la compra.• Maquinaria relojes DIESEL y Fossil 2 años, batería 1 año, demás partes o elementos 30 días calendario después de la compra.• Los relojes que sean abiertos por servicio técnico no autorizado pierden su garantía.• Para las baterías de los relojes (1) año después de la compra.• Para marcas CHAMPION, 47 BRAND, GOORIN BROS, Le Coq Sportif, Lacoste, Sprayground, Pepe Jeans y NIKE 60 días calendario después de la compra.• Para fragancias y gafas: 30 días calendario después de la compra.• Para marcas Roxy, Oakley y Quiksilver: Ropa y Calzado 30 días calendario después de la compra; accesorios 90 días calendario después de la compra y maletines y morrales 1 año después de la compra• Para marcas New Era, Fjall Raven y Calvin Klein 30 días calendario después de la compra• Para marcas Agua Bendita, Stance, Vans, Alpinestars y ON 90 días calendario después de la compra• Para la marca Monastery 90 días calendario despues de la compra.• Para la marca Ap Crown 180 días calendario después de la compra• Para accesorios: termos, cepillos y limpiadores 15 días calendarios después de la compra.Para hacer efectiva la garantía deberás enviar la solicitud a Ingresar PQR, o ir a la tienda física más cercana. En cualquiera de estos casos, se te informará sobre el proceso. * Estudio de moda SAS tiene hasta 15 hábiles para responder el correo o la petición de garantía indicando el proceso que debes seguir"
   },
   {
    "t": "p",
    "text": "DERECHOS DE LOS CONSUMIDORESGozarás de todos los derechos que reconoce la legislación colombiana sobre Protección al Consumidor y Protección de Datos personales, por tal razón, podrás radicar tus peticiones, quejas, reclamos y sugerencias (PQR) a través del siguiente correo electrónico: Ingresar PQR . Igualmente, podrás presentarlas de manera presencial en nuestros establecimientos de comercio.DEBERES DE LOS CONSUMIDORESDando cumplimiento al artículo 3° de la ley 1480 del 2011, los consumidores deberán:"
   },
   {
    "t": "li",
    "text": "Informarse respecto de la calidad de los productos, así como de las instrucciones que suministre el productor o proveedor en relación con el adecuado uso o consumo, conservación e instalación."
   },
   {
    "t": "li",
    "text": "Obrar de buena fe."
   },
   {
    "t": "li",
    "text": "Cumplir con las normas sobre reciclaje y disposición de desechos.Adicionalmente, el cliente deberá:· Analizar con atención la información que se le suministre en los mensajes publicitarios· Celebrar las transacciones de bienes y servicios dentro del comercio legalmente establecido.· Leer y cumplir todos los deberes, términos, condiciones y políticas que se comuniquen a través de nuestra pagina web.ORIGEN DE FONDOS: El cliente solemnemente declara y sostiene que:· Los recursos con los cuales efectuó la compra provienen de operación, oficio, profesión actividad o negocio lícito.· Los dineros con los que efectuó la compra NO fueron obtenidos en virtud de cualquier tipo de conducta que esté consagrada en la ley colombiana como falta constitutiva de infracción penal.· Nunca he permitido que terceras personas utilicen mis cuentas o mis tarjetas de crédito o débito para consignar o administrar dineros que desconozca su origen o provengan de conductas contrarias a la ley y especialmente a la ley penal.· Eximo a ESTUDIO DE MODA SAS de toda responsabilidad por la información errónea, falsa, inexacta que se hubiese suministrado en este documento o por la violación del mismo, de tal suerte que seré el único responsable por ello.Asimismo, El cliente declara que sus ingresos provienen de actividades lícitas, que no se encuentra con registro negativos en listados de prevención de lavado de activos nacionales o internacionales, que no se encuentran dentro de una de las dos categorías de lavado de activos (conversión o movimiento) y que en consecuencia, se obliga a responder a ESTUDIO DE MODA S.A.S. por todos los perjuicios que se llegaren a causar como consecuencia de esta afirmación. En igual sentido responderá ante terceros.Declara igualmente, que sus conductas se ajustan a la ley y a la ética y declara que el buen nombre y la reputación son elementos claves en la celebración y ejecución del presente contrato, razón por la cual pactan que el hecho de que este en calidad de persona natural y/o sus representantes legales, sus principales accionistas o socios y/o directivos sean incluidos en una investigación, informe, reporte o listado Policial y/o Judicial Nacional o de Autoridad Extranjera por sospechas de estar involucrado en lavado de activos, tráfico de estupefacientes, trata de blancas, proxenetismo, pornografía infantil, peculado, concusión, secuestro, extorsión, pertenencia y/o tratos con organizaciones armadas ilegales o con organizaciones criminales de cualquier índole, tráfico dearmas, terrorismo, delitos de lesa humanidad o delitos contra la libertad, integridad y formación sexuales, será motivo suficiente para que ESTUDIO DE MODA S.A.S. puede proceder a la cancelación de cualquier vínculo contractual, sin que esto genere ningún tipo de indemnización a favor de la otra parte."
   },
   {
    "t": "p",
    "text": "Modificación de esta PolíticaEsta política puede ser modificada en cualquier momento, razón por la cual le recomendamos revisar regular o periódicamente en nuestra página web www.pilatos.com. Fecha de entrada en vigencia: 19 de Julio de 2023."
   },
   {
    "t": "p",
    "text": "REVIEWS DE PRODUCTOEl módulo de reviews de producto que está ubicado en la parte inferior de la página de detalle de producto, tiene el único objetivo de interactuar con nuestros clientes de manera rápida y objetiva respecto a su experiencia con los productos comprados en nuestra tienda online. Por ello queremos conocer la experiencia tanto positiva como negativa que pudo haber tenido nuestro cliente después de haber recibido su compra y haber interactuado con nuestros productos. Los comentarios que no tengan como objetivo calificar la experiencia con el producto o que no sean de clientes que tienen compras efectivas dentro de la página en mención, no serán tenidos en cuenta ya que este medio no es un canal de comunicación de novedades u opiniones de otra índole, por lo cual no se visibilizarán en la página y automáticamente serán rechazados. Para novedades u opiniones concernientes a otro tipo de procesos serán atendidos por los canales tradicionales de servicios al cliente presentados en nuestra tienda online. En caso de requerir algún dato personal, se solicitará la respectiva autorización para el tratamiento de datos, en la cual se indicarán las finalidades específicas para las que serán usados los datos personales que se recolecten. Nuestra política de tratamiento de datos la podrá encontrar en https://www.pilatos.com/politicas."
   },
   {
    "t": "h",
    "text": "POLÍTICA DE TRATAMIENTO DE DATOS PERSONALES"
   },
   {
    "t": "p",
    "text": "Con el objetivo de dar cumplimiento a la legislación vigente en materia de protección de datos, en especial la Ley 1581 de 2012 (y demás normas que la modifiquen, adicionen, complementen o desarrollen) y al Decreto 1377 de 2013, a continuación lo ponemos al tanto de los aspectos relevantes en relación con la recolección, uso y transferencia de datos personales que Estudio de Moda S.A.S (en adelante la “Compañía” o “EDM”) realiza de sus datos personales, en virtud de la autorización otorgada por usted para adelantar dicho tratamiento al momento de visitar, registrarse, acceder, usar o interactuar de alguna manera con cualquiera de nuestros Canales, así como también el manejo de sus datos."
   },
   {
    "t": "p",
    "text": "En esta política de tratamiento de datos personales (la “Política”) encontrará los lineamientos corporativos y de ley bajo los cuales la Compañía realiza el tratamiento de sus datos, la finalidad, sus derechos como titular, así como los procedimientos internos y externos para el ejercicio de tales derechos."
   },
   {
    "t": "p",
    "text": "Conforme a lo previsto en el artículo 15 de la Constitución Política de Colombia y la legislación aplicable (Ley 1266 de 2008, Ley 1581 de 2012, Decreto 1377 de 2013 y todas aquellas normas que las reglamenten, adicionen, deroguen o modifiquen), tenemos una clara política de privacidad y protección de sus datos personales: no obtenemos información personal de terceros que tengan una relación comercial o jurídica con la Compañía, incluyendo a Clientes, Empleados o Proveedores, a menos que estos la hayan suministrado voluntariamente mediante su consentimiento previo, expreso y calificado."
   },
   {
    "t": "p",
    "text": "Identificación del Responsable del Tratamiento:"
   },
   {
    "t": "p",
    "text": "• Razón social: Estudio de Moda S.A.S"
   },
   {
    "t": "p",
    "text": "• NIT: 890.926.803-1"
   },
   {
    "t": "p",
    "text": "• Dirección: Calle 16 #55 – 129 Oficina 302, Medellín."
   },
   {
    "t": "p",
    "text": "• Domicilio: Medellín, Antioquia."
   },
   {
    "t": "p",
    "text": "• Correo electrónico: habeasdata@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "Definiciones"
   },
   {
    "t": "p",
    "text": "Para la interpretación de esta Política, le pedimos tener en cuenta las siguientes definiciones:"
   },
   {
    "t": "p",
    "text": "· Canales: Cualquier Sitio web, aplicativo web, aplicativo móvil, teléfonos, chats, redes sociales, eventos y cualquier canal de comunicación o interacción física y/o digital que una Persona haya visitado y aceptado nuestra política de privacidad."
   },
   {
    "t": "p",
    "text": "· Dato personal: Cualquier información vinculada o que pueda asociarse a una o varias personas naturales determinadas o determinables;"
   },
   {
    "t": "p",
    "text": "· Datos sensibles: Aquellos datos que afectan la intimidad del Titular o cuyo uso indebido puede generar su discriminación, tales como: los datos sobre el origen racial, sobre las convicciones religiosas, sobre la pertenencia a organizaciones políticas o sindicales, sobre la salud y la vida sexual, y los datos biométricos."
   },
   {
    "t": "p",
    "text": "· Encargado del Tratamiento: Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, realice el Tratamiento de datos personales por cuenta de la Compañía como Responsable de los datos;"
   },
   {
    "t": "p",
    "text": "· Persona: Cualquier ser humano que interactúa de alguna manera con nuestros Canales."
   },
   {
    "t": "p",
    "text": "· Política de Tratamiento: Se refiere al presente documento, como política de tratamiento de datos personales aplicada por la Compañía de conformidad con los lineamientos de la legislación vigente en la materia;"
   },
   {
    "t": "p",
    "text": "· Proveedor: Toda persona natural o jurídica que preste algún servicio a la Compañía en virtud de una relación contractual/obligacional;"
   },
   {
    "t": "p",
    "text": "· Responsable del Tratamiento: Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, decida sobre la base de datos y/o el Tratamiento de los datos. Para efectos de esta política, ejercerá como Responsable, en principio, las Compañía;"
   },
   {
    "t": "p",
    "text": "· Titular: Persona natural cuyos datos personales sean objeto de Tratamiento, sea cliente, proveedor, empleado, o cualquier tercero que, en razón de una relación comercial o jurídica, suministre datos personales a la Compañía;"
   },
   {
    "t": "p",
    "text": "· Transferencia: Se refiere al envío por parte de la Compañía como Responsable del Tratamiento o un Encargado de los datos, a un tercer agente o persona natural/jurídica (receptor), dentro o fuera del territorio nacional para el tratamiento efectivo de datos personales;"
   },
   {
    "t": "p",
    "text": "· Trasmisión: se refiere a la comunicación de datos personales por parte del Responsable al Encargado, ubicado dentro o fuera del territorio nacional, para que el Encargado, por cuenta del Responsable, trate datos personales;"
   },
   {
    "t": "p",
    "text": "· Tratamiento: Cualquier operación o conjunto de operaciones sobre datos personales, tales como la recolección, almacenamiento, uso, circulación o supresión."
   },
   {
    "t": "p",
    "text": "Para el entendimiento de los términos que no se encuentran incluidos dentro del listado anterior, usted deberá remitirse a la legislación vigente, en especial a la Ley 1581 de 2012 y al Decreto 1377 de 2013, dando el sentido utilizado en dicha norma a los términos de cuya definición exista duda alguna."
   },
   {
    "t": "p",
    "text": "Uso y finalidad del Tratamiento"
   },
   {
    "t": "p",
    "text": "La Compañía reconoce que el Titular de los datos personales tiene derecho a contar con una expectativa razonable de su privacidad, teniendo en todo caso en cuenta sus responsabilidades, derechos y obligaciones con la Compañía. En virtud de la relación que se establezca entre usted y la Compañía, éstas recolectan, almacenan, usan y transmiten o transfieren datos personales, a compañías localizadas dentro y fuera de Colombia. Los datos personales son utilizados para:"
   },
   {
    "t": "p",
    "text": "· Ejecución del contrato suscrito con la Compañía."
   },
   {
    "t": "p",
    "text": "· Pago de obligaciones contractuales."
   },
   {
    "t": "p",
    "text": "· Envío de información a entidades gubernamentales o judiciales por solicitud expresa de la misma."
   },
   {
    "t": "p",
    "text": "· Soporte en procesos de auditoría externa/interna."
   },
   {
    "t": "p",
    "text": "· Envío/Recepción de mensajes con fines comerciales, publicitarios y/o de atención al cliente."
   },
   {
    "t": "p",
    "text": "· Registro de la información de los Empleados en la base de datos de la Compañía."
   },
   {
    "t": "p",
    "text": "· Registro de la información de los Proveedores en la base de datos de la Compañía."
   },
   {
    "t": "p",
    "text": "· Contacto con Clientes, Empleados o Proveedores para el envío de información relacionado con la relación contractual, comercial y obligacional que tenga lugar."
   },
   {
    "t": "p",
    "text": "· Recolección de datos para el cumplimiento de los deberes que como responsable de la información y datos personales, le corresponde a la Compañía."
   },
   {
    "t": "p",
    "text": "· Con propósitos de seguridad o prevención de fraude."
   },
   {
    "t": "p",
    "text": "· Para proporcionarle un efectivo servicio al cliente."
   },
   {
    "t": "p",
    "text": "· Cualquier otra finalidad que resulte en el desarrollo del contrato o la relación entre usted y la Compañía."
   },
   {
    "t": "p",
    "text": "Si usted nos proporciona Datos Personales, ésta información será utilizada sólo para los propósitos aquí señalados, y no procederemos a vender, licenciar, transmitir o divulgar la misma fuera de la Compañía salvo que (i) usted nos autorice expresamente a hacerlo, (ii) sea necesario para permitir a nuestros contratistas o agentes prestar los servicios que les hemos encomendado, (iii) con el fin de proporcionarle nuestros productos o servicios, (iv) sea divulgada a las entidades que prestan servicios de marketing en nuestro nombre o a otras entidades/empresas con las cuales tenemos acuerdos de mercadeo conjunto entre las diferentes marcas propias o de terceros, (v) tenga relación con una fusión, consolidación, adquisición, desinversión u otro proceso de restructuración, o (vi) según sea requerido o permitido por la ley."
   },
   {
    "t": "p",
    "text": "A fin de poner en práctica los propósitos descritos anteriormente, sus datos personales podrán ser divulgados con los fines dispuestos con anterioridad al personal de recursos humanos, encargados, consultores, asesores y a otras personas y oficinas según corresponda."
   },
   {
    "t": "p",
    "text": "La Compañía podrá subcontratar a terceros para el procesamiento de determinadas funciones o información. Cuando efectivamente subcontratamos con terceros el procesamiento de su información personal o proporcionamos su información personal a terceros prestadores de servicios, advertimos a dichos terceros sobre la necesidad de proteger dicha información personal con medidas de seguridad apropiadas, con un estricto cumplimiento de la presente política, les prohibimos el uso de su información personal para fines propios y les impedimos que divulguen su información personal a otros."
   },
   {
    "t": "p",
    "text": "De igual forma la Compañía podrán transferir o transmitir (según corresponda) sus datos personales a otras compañías en el extranjero por razones de seguridad, eficiencia administrativa y mejor servicio, de conformidad con las autorizaciones de cada una de estas personas. EDM ha adoptado las medidas del caso para que esas compañías implementen en su jurisdicción y de acuerdo con las leyes a ellas aplicables, estándares de seguridad y protección de datos personales siquiera similares a los previstos en este documento y en general en la política de la Compañía sobre la materia. En el caso de transmisión de datos personales, se suscribirá el contrato de transmisión a que haya lugar en los términos del Decreto 1377/13."
   },
   {
    "t": "p",
    "text": "Adicionalmente, le informamos que una vez cese la necesidad de tratamiento de sus datos, los mismos podrán ser eliminados de las bases de datos de EDM o archivados en términos seguros a efectos de que solamente sean divulgados cuando a ello hubiere lugar de acuerdo con la ley."
   },
   {
    "t": "p",
    "text": "Derechos del Titular"
   },
   {
    "t": "p",
    "text": "De conformidad con el artículo 8 de la Ley 1581 de 2012, los derechos que como titular le asisten en relación con sus datos personales son:"
   },
   {
    "t": "p",
    "text": "· Conocer, actualizar y rectificar sus datos personales frente a EDM como el responsable del Tratamiento o Encargado del Tratamiento. Este derecho se podrá ejercer, entre otros frente a datos parciales, inexactos, incompletos, fraccionados, que induzcan a error, o aquellos cuyo Tratamiento esté expresamente prohibido o no haya sido autorizado;"
   },
   {
    "t": "p",
    "text": "· Solicitar prueba de la autorización otorgada a la Compañía como responsables del Tratamiento salvo cuando expresamente se exceptúe como requisito para el Tratamiento;"
   },
   {
    "t": "p",
    "text": "· Ser informado por la Compañía, como responsable del Tratamiento o por el Encargado del Tratamiento, previa solicitud, respecto del uso que les ha dado a sus datos personales;"
   },
   {
    "t": "p",
    "text": "· Presentar ante la Superintendencia de Industria y Comercio quejas por infracciones a lo dispuesto en la presente Politica, a Ley de Habeas Data y las demás normas que la modifiquen, adicionen o complementen;"
   },
   {
    "t": "p",
    "text": "· Revocar la autorización y/o solicitar la supresión del dato cuando en el Tratamiento no se respeten los principios, derechos y garantías constitucionales y legales;"
   },
   {
    "t": "p",
    "text": "· Acceder en forma gratuita a sus datos personales que hayan sido objeto de Tratamiento."
   },
   {
    "t": "p",
    "text": "Dentro de esta política encontrará el procedimiento a través del cual la Compañía garantiza el ejercicio de todos sus derechos."
   },
   {
    "t": "p",
    "text": "Área encargada para la atención de peticiones, consultas o reclamos:"
   },
   {
    "t": "p",
    "text": "Con el fin que los Titulares puedan ejercer sus derechos a conocer, actualizar, rectificar y suprimir sus Datos Personales y revocar la Autorización, La Compañía ha designado al Área Jurídica y de Cumplimiento, en cabeza del Oficial de Cumplimiento principal y/o suplente, como responsables de atender los distintos requerimientos (peticiones, consultas y reclamos). En este sentido, los Titulares podrán ejercer sus derechos a través de los siguientes medios:"
   },
   {
    "t": "p",
    "text": "• Dirección: Calle 16 #55 – 129 Oficina 302, Medellín.• Correo electrónico: habeasdata@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "Oficial de Cumplimiento de Protección de Datos Personales"
   },
   {
    "t": "p",
    "text": "EDM en cumplimiento del principio de responsabilidad demostrada, ha designado internamente a Natalia Londoño Acebedo como Oficial de Cumplimiento Principal y a Diana Carolina Forero Loaiza como Oficial de Cumplimiento Suplente para la Protección de Datos Personales, quien estará a cargo de la implementación de las políticas y procedimientos adoptados por EDM para cumplir la norma de protección de datos personales, así como la implementación de buenas prácticas de gestión de datos personales dentro de la empresa."
   },
   {
    "t": "p",
    "text": "El Oficial de Cumplimiento principal y/o suplente es el responsable interno de la actualización y divulgación de la Política, razón por la cual, cualquier cambio que se haga debe ser aprobado por éste. Si usted como titular de datos personales no está de acuerdo"
   },
   {
    "t": "p",
    "text": "con los cambios efectuados en la misma, puede ejercer su derecho de habeas data mediante los canales y en la forma establecida en la presente Política. En EDM al correo habeasdata@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "Procedimientos para el ejercicio de sus Derechos como titular"
   },
   {
    "t": "p",
    "text": "Para ejercer sus derechos, el Titular, causahabiente o su representante, podrá adelantar los siguientes procedimientos:"
   },
   {
    "t": "p",
    "text": "a. Consultas: el Titular de los datos personales, o quien esté debidamente autorizado, podrá formular solicitudes y consultas para conocer la información personal del Titular que repose en una base de datos de EDM."
   },
   {
    "t": "p",
    "text": "La consulta deberá formularse a través de los siguientes medios: Dirección: Calle 16 #55 – 129 Oficina 302, Medellín.Correo electrónico: habeasdata@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "El término para atenderla será de diez (10) días hábiles contados a partir de la fecha de recibo de esta. No obstante, cuando no sea posible atenderla en dicho término, EDM informará al interesado la fecha en la que se atenderá, expresando los motivos de la demora, lo cual no podrá exceder los cinco (5) días hábiles siguientes al vencimiento del término inicial."
   },
   {
    "t": "p",
    "text": "b. Reclamos: el Titular de los datos personales, o quien esté debidamente autorizado, podrá formular un reclamo en el que solicite la corrección, actualización o supresión de sus datos personales. También habrá lugar a la formulación de reclamos cuando considere que existe un presunto incumplimiento de cualquiera de los deberes que le asisten a EDM establecidos en la Ley 1581 de 2012 y cuando el Titular desee revocar la autorización para el tratamiento."
   },
   {
    "t": "p",
    "text": "El reclamo será tramitado siempre que cumpla las siguientes reglas:"
   },
   {
    "t": "p",
    "text": "• El interesado deberá identificarse en su totalidad, indicando nombres y apellidos completos, cedula, teléfono, dirección física y correo electrónico para recibir notificaciones."
   },
   {
    "t": "p",
    "text": "Asimismo, deberá identificar los hechos que dan lugar al reclamo y los documentos que quiera hacer valer."
   },
   {
    "t": "p",
    "text": "• Si el interesado suministra la información anteriormente mencionada de manera incompleta o confusa, La Compañía podrá pedirle que complete la información, vía correo electrónico en un plazo no mayor a 5 días hábiles, siguientes a la recepción de la queja o reclamo, quedando así suspendido el término que tiene EDM para dar respuesta. Una vez el interesado suministre o aclare la información, se reanudará dicho término."
   },
   {
    "t": "p",
    "text": "• Transcurridos 2 meses desde la solicitud por parte de La Compañía para aclarar la información, sin que el interesado se pronuncie, se entenderá que ha desistido."
   },
   {
    "t": "p",
    "text": "• La Compañía tendrá un término máximo de 15 días hábiles para atender los reclamos, el cual se contará a partir del día siguiente a la fecha de su recibo. Cuando no fuere posible dar respuesta dentro de dicho término, se informará al interesado los motivos de la demora y la fecha en que se atenderá su queja o reclamo, la cual en ningún caso podrá superar los 8 días hábiles siguientes al vencimiento del primer término."
   },
   {
    "t": "p",
    "text": "• El reclamo deberá ser remitido al Oficial de Cumplimiento Principal o Suplente, a la siguiente dirección de correo electrónico: habeasdata@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "Tenga en cuenta que, una vez usted ponga en conocimiento al área responsable al interior de la Compañía, dependiendo de a cuál de ellas vaya dirigida su petición, se dará trámite a la consulta, solicitud o queja."
   },
   {
    "t": "p",
    "text": "TIEMPO DE CONSERVACIÓN DE LOS DATOS PERSONALES:"
   },
   {
    "t": "p",
    "text": "Los datos personales proporcionados por los cliente o usuarios se conservarán mientras se mantenga vigente la relación comercial o contractual. Lo anterior, sin perjuicio de su conservación durante los años necesarios para cumplir con las obligaciones legales, especialmente en materia contable, fiscal y tributaria, pudiendo llegar a conservarse durante un plazo de hasta diez (10) años. Para fines de marketing, conservaremos sus datos personales hasta tanto usted nos solicite la supresión o cancelación de estos."
   },
   {
    "t": "p",
    "text": "ENVÍO DE HOJAS DE VIDA."
   },
   {
    "t": "p",
    "text": "Agradecemos el interés de compartir con nosotros su hoja de vida, lo contactaremos en caso de contar con una oportunidad laboral que se ajuste a su perfil profesional. Con el fin de dar cumplimiento a la Ley 1581 de 2012 y el Decreto 1377 de 2013 (“Ley 1581”), y demás normas complementarias, Estudio de Moda S.A.S (la “Compañía”) actúa como responsable de los Datos Personales recolectados de conformidad con la definición incluida en la Ley 1581 de 2012. El envío voluntario a través de este sitio web y/o correos electrónicos de su hoja de vida constituye para la Compañía una manifestación inequívoca, la cual no admite duda o equivocación, y que nos permite concluir de forma razonable que usted otorgó su AUTORIZACIÓN previa, expresa e informada y consentimiento explícito para el tratamiento de los Datos Personales allí contenidos por parte de la Compañía. Sus Datos Personales serán tratados bajo principios de seguridad y confidencialidad aplicables."
   },
   {
    "t": "p",
    "text": "Estudio de Moda S.A.S. utilizará los datos personales de los candidatos a una vacante de acuerdo con las finalidades que se relacionan a continuación:"
   },
   {
    "t": "p",
    "text": "· Establecer y gestionar el proceso de reclutamiento, selección y contratación."
   },
   {
    "t": "p",
    "text": "· Adelantar pruebas de selección, competencias y habilidades, visitas domiciliarias, evaluaciones técnicas y todas las otras evaluaciones que se estimen convenientes con el fin de identificar la pertinencia de la selección del candidato."
   },
   {
    "t": "p",
    "text": "· Almacenar en un archivo o carpeta físico y/o digital que se identificará con el nombre del CANDIDATO; la carpeta o archivo, el cual podrá ser accedido por la gerencia de Estudio de Moda S.A.S., o por quien haya sido delegado con este propósito."
   },
   {
    "t": "p",
    "text": "· Estudio de Moda S.A.S, conservará la información que repose en el archivo o carpeta del candidato a una vacante por un tiempo indefinido para atender requerimientos de autoridades administrativas y requerimientos de auditorías."
   },
   {
    "t": "p",
    "text": "PROVEEDORES Y/O CONTRATISTAS"
   },
   {
    "t": "p",
    "text": "EDM utilizará los datos personales de los proveedores y/o contratistas de acuerdo con las finalidades que se relacionan a continuación:"
   },
   {
    "t": "p",
    "text": "· Desarrollar una correcta gestión de la relación contractual."
   },
   {
    "t": "p",
    "text": "· Recolectar, registrar y actualizar sus datos personales con la finalidad de informar, comunicar, organizar, controlar, atender, acreditar las actividades en relación con su condición de proveedor y/o tercero relacionado con EDM y demás trámites asociados a cargo del responsable del Tratamiento."
   },
   {
    "t": "p",
    "text": "· Gestionar sus datos para efectuar los diferentes procesos de pagos facturas y cuentas de cobro presentadas a EDM y gestión de cobranzas que se encuentren a su cargo."
   },
   {
    "t": "p",
    "text": "· Evaluar los servicios ofrecidos o prestados por parte del proveedor y/o contratista."
   },
   {
    "t": "p",
    "text": "· Cumplir cualquier otra obligación legal que se encuentre a cargo de EDM."
   },
   {
    "t": "p",
    "text": "· Analizar aspectos financieros, técnicos y de cualquier otra índole que permita a EDM, identificar la capacidad de cumplimiento del proveedor."
   },
   {
    "t": "p",
    "text": "· Cumplir las obligaciones derivadas de la relación comercial que se establezca con el proveedor o contratista."
   },
   {
    "t": "p",
    "text": "· Brindar asistencia y/o información de interés general y/o comercial al proveedor o contratista."
   },
   {
    "t": "p",
    "text": "· Desarrollar y aplicar procesos de selección, evaluación, elaboración de respuestas a una solicitud de información, elaborar solicitudes de cotización y propuesta, y/o adjudicación de contratos."
   },
   {
    "t": "p",
    "text": "· Evaluar la calidad de los productos y servicios ofrecidos o prestados a EDM"
   },
   {
    "t": "p",
    "text": "· Utilizar, en el evento que sea necesario, los datos personales del colaborador del proveedor con el fin de establecer controles de acceso a la infraestructura lógica o física de EDM."
   },
   {
    "t": "p",
    "text": "· Administrar los datos de carácter personal para realizar pagos a proveedores, incluida la administración de los números de cuentas bancarias para la correcta gestión de los pagos."
   },
   {
    "t": "p",
    "text": "· Enviar o aportar información a las autoridades competentes, cuando así lo soliciten, o en el curso de controversias contractuales."
   },
   {
    "t": "p",
    "text": "· Transferir información a autoridades administrativas que, en razón de sus funciones, así lo requieran con el fin de cumplir las obligaciones legales a nuestro cargo."
   },
   {
    "t": "p",
    "text": "· Vinculaciones y Actualizaciones de proveedores y contratistas, consultas de bases de datos, listas restrictivas y/o vinculantes e información pública o semipública, incluida la Rama Judicial y/o Juzgados de Ejecución de Penas y Medidas de Aseguramiento."
   },
   {
    "t": "p",
    "text": "· Envío/Recepción de mensajes con fines comerciales, publicitarios y/o de atención al cliente."
   },
   {
    "t": "p",
    "text": "· EDM entiende que sus datos personales y los de terceros que el proveedor o contratista suministre, tales como trabajadores autorizados para llevar a cabo la gestión o servicio encomendado, referencias y certificaciones comerciales, cuentan con la autorización de los titulares para ser entregados y tratados de acuerdo con las finalidades contempladas en la presente Política."
   },
   {
    "t": "p",
    "text": "CLIENTES, MARCAS Y PROSPECTOS COMERCIALES"
   },
   {
    "t": "p",
    "text": "Estudio de Moda S.A.S., utilizará, directamente o con la participación de terceros proveedores de productos o servicios, los datos personales de los clientes y prospectos comerciales de acuerdo con las finalidades que se relacionan a continuación:"
   },
   {
    "t": "p",
    "text": "· Evaluarlo como cliente potencial de EDM."
   },
   {
    "t": "p",
    "text": "· Registrarlo como cliente de EDM."
   },
   {
    "t": "p",
    "text": "· Verificar que la información suministrada sea veraz."
   },
   {
    "t": "p",
    "text": "· Evidenciar que sus bienes no provienen de actividades ilícitas."
   },
   {
    "t": "p",
    "text": "· Informarle sobre las marcas y productos que comercializamos, así como sobre las actividades promocionales que llevamos a cabo, todo dentro de los términos autorizados por la legislación respectiva."
   },
   {
    "t": "p",
    "text": "· Prestar los servicios de acuerdo con las necesidades del Titular."
   },
   {
    "t": "p",
    "text": "· Recolectar, registrar y actualizar sus datos personales con la finalidad de informar, comunicar, organizar, controlar, atender, acreditar las actividades en relación con su condición de cliente o prospecto comercial."
   },
   {
    "t": "p",
    "text": "· Responder a solicitudes o requerimientos de información de nuestros servicios."
   },
   {
    "t": "p",
    "text": "· Enviar al correo físico, electrónico, celular o dispositivo móvil, vía mensajes de texto (SMS y/o MMS) o vía WhatsApp, Facebook Messenger o a través de cualquier otro medio análogo y/o digital de comunicación creado o por crearse, información comercial, publicitaria o promocional sobre los productos y/o servicios, de atención al cliente, eventos y/o promociones de tipo comercial, con el fin de impulsar, invitar, dirigir, ejecutar, informar y, de manera general, llevar a cabo campañas, promociones o concursos de carácter comercial o publicitario, adelantados directamente por EDM y/o por terceras personas."
   },
   {
    "t": "p",
    "text": "· Desarrollar programas de fidelización y retención."
   },
   {
    "t": "p",
    "text": "· Para la recolección de datos para el cumplimiento de los deberes que como responsable de la información y datos personales, le corresponde a la Compañía."
   },
   {
    "t": "p",
    "text": "· Verificación de datos a través de consultas en bases de datos públicas o Listas vinculantes con propósitos de seguridad o prevención de fraude"
   },
   {
    "t": "p",
    "text": "· Evaluar la calidad de nuestros productos o servicios y hacer encuestas de satisfacción."
   },
   {
    "t": "p",
    "text": "· Preparar y realizar estudios de mercado y análisis estadísticos de tendencias, hábitos de consumo y comportamientos del consumidor."
   },
   {
    "t": "p",
    "text": "· Levantar registros contables, financieros y estadísticos."
   },
   {
    "t": "p",
    "text": "· Realizar análisis estadísticos de tendencias, hábitos de consumo y comportamientos del consumidor."
   },
   {
    "t": "p",
    "text": "· Compartir la información con terceros y/o encargados aliados para el cumplimiento de las finalidades descritas anteriormente."
   },
   {
    "t": "p",
    "text": "· Las demás finalidades que determine EDM en procesos de recolección de información para su tratamiento y que sean comunicadas a los Titulares en el momento de la recolección de los datos personales."
   },
   {
    "t": "p",
    "text": "MODIFICACIÓN DE ESTA POLÍTICA"
   },
   {
    "t": "p",
    "text": "Esta política puede ser modificada en cualquier momento, razón por la cual le recomendamos revisar regular o periódicamente en nuestra página web www.pilatos.com, o a través de la intranet en la que se le avisará del cambio y se pondrá a su disposición la última versión de esta Política o los mecanismos para obtener una copia de esta."
   },
   {
    "t": "p",
    "text": "Fecha de entrada en vigencia: 18 de Diciembre de 2024"
   }
  ]
 },
 "promociones-vigentes": {
  "title": "Promociones vigentes",
  "blocks": [
   {
    "t": "p",
    "text": "TÉRMINOS Y CONDICIONES DE LA PROMOCIÓN \"BLACK DAYS\" 2026 – PILATOSLos presentes términos y condiciones (en adelante, los \"Términos\") regulan la promoción denominada \"BLACK DAYS\" ofrecida por Estudio de Moda S.A.S., sociedad legalmente constituida bajo las leyes colombianas, identificada con NIT 890.926.803-1 (en adelante, \"La Empresa\"). La promoción será válida exclusivamente para compras realizadas a través del sitio web oficial de Pilatos https://www.pilatos.com y las tiendas físicas participantes, conforme a las condiciones aquí estipuladas. La participación en la promoción implica la aceptación total de estos Términos y Condiciones, los cuales se detallan a continuación:"
   },
   {
    "t": "p",
    "text": "PRIMERO. DURACIÓN:La promoción será válida desde el 20 hasta el 29 de noviembre de 2026. Las promociones y beneficios descritos a continuación se aplicarán exclusivamente para los productos comercializados a través del sitio web oficial de Pilatos https://www.pilatos.com y en las tiendas físicas participantes. Al ingresar al sitio web, los usuarios aceptan los términos y condiciones allí dispuestos. En caso de requerirse el suministro de datos personales, se solicitará la autorización correspondiente, en conformidad con nuestra Política de Tratamiento de Datos, disponible en https://www.pilatos.com/politicas."
   },
   {
    "t": "p",
    "text": "SEGUNDO. PROMOCIÓN:Durante la vigencia de la promoción, los clientes podrán acceder a descuentos según la clasificación de los productos:20% de descuento en referencias de línea (precio full).40% de descuento en referencias Rack Sale.60% de descuento en referencias Outlet.70% de descuento en referencias Saldos.En la tienda online, el beneficio aplica exclusivamente para los productos publicados en https://www.pilatos.com/blackdays. El descuento final se reflejará en el carrito de compras y no será acumulable con otras promociones, descuentos o cupones vigentes."
   },
   {
    "t": "p",
    "text": "TERCERO. MARCAS PARTICIPANTES:Tiendas físicas: participan las marcas propias de Estudio de Moda (Diesel, Kipling, Superdry, Replay, M+F Girbaud y New Balance) y las marcas Oakley, Alpinestars, Le Coq Sportif, Goorin Bros, New Era, Nike, Monastery, AP Crown, Converse, Remanence, Veja, Clemont, Hoka, Keh-Noo, Y/Out, Adidas, John Hatter y Salomon.Tienda online: participan las mismas marcas de las tiendas físicas y, adicionalmente, RVCA, Billabong, Element, Quiksilver, Roxy, Stance, Ecovessel, Santeco, Brooks, Disandina, Armo Studio y Tennis."
   },
   {
    "t": "p",
    "text": "CUARTO. EXCLUSIONES:En la tienda online:Kipling: no aplica Friends ni la categoría de maletas.No aplican las siguientes referencias en la marca Remanence: Camiseta Peak Gris Claro, Camiseta Peak Negro, Camiseta Peak Azul Oscuro, Camiseta Peak Verde Oliva, Camiseta Ventra Verde Army, Camiseta Ventra Arena, Camiseta Ventra Café Claro, Camiseta Ventra Azul Claro, Trackpant Bound Masculino Café Oscuro, Polo Lumen Café Oscuro, Pantalón Chino Polaris Negro, Pantalón Chino Polaris Azul Oscuro, Pantalón Chino Polaris Verde Militar, Pantalón Chino Polaris Café Claro, Chaqueta Masculina State Regular Fit Negro, Pantalón Unit Straight Café Chocolate, Training Biker Atom Negro, Tanktop Lap Relaxed Fit Blanco, Camiseta Track Relaxed Fit Gris, Camiseta Aero Slim Fit Blanco, Camiseta Aero Slim Fit Negro, Top Range Verde Army, Biker Zenith Fem Verde Army, Biker Zenith Fem Café Oscuro, Pantalón Circuit Baggy Fem Blanco Marfil, Pantalón Circuit Baggy Fem Café Claro, Chaqueta Femenina Trace Regular Fit Negro, Midlayer Helix Media Cremallera Verde Army, Midlayer Helix Media Cremallera Café Oscuro, Midlayer Helix Media Cremallera Negro, Camiseta Manga Larga Uncoded Negro, Camiseta Manga Larga Raw Blanco, Pantalón Chino Zone Azul Grisáceo, Pantalón Chino Zone Arena, Chaqueta Interval Azul Grisáceo, Pantalón Iron Arena, Pantalón Iron Negro, Calcetines Traffic (pack) Negro, Camiseta Phase Blanco y Camiseta Phase Negro.No aplican las siguientes referencias de Monastery: 100004136020, 100004136030, 100004136040, 100004136050, 100004136060, 100008136020, 100008136040, 100110036010, 100110036020, 100110036030, 100110036050, 100110036060, 100110036080, 100110036090, 100110036100, 100110036110, 100110036120, 100110036130, 100110036140, 100110036150, 100110036170, 100110036190, 100110036200, 100110036210, 100110036230, 100157136010, 101110036050, 102110036010, 106004136020, 106004136030, 106004136050, 108148136020, 110017136010, 110148136020, 110148136030, 112017136010, 116008036040, 116142136010, 200008036030, 200034036010, 200068136020, 200078136030, 201088036010, 201088036020, 201088036030, 201088036040, 202035036010, 202035036040, 300031036020, 300031036040, 302033036010, 302036136010, 600001236130, 600001236160, 600001236200, 600001236210, 600001236250, 600001236270, 600001236290, 600001236310, 600138236040, 602025036010, 100008146030, 100110046020, 100110046130, 100110046160, 100110046230, 106004146030, 106033146010, 110017146030, 110148146030, 112148146010, 200034046020, 200068146010, 201088046020 y 202035146020.No participan en la promoción las siguientes referencias de joyería Diesel: DX1737040, DX1748040, DX1747040, DX1741040, DX17400408, DX1739040, DX1744040 y DX17430405.Tampoco participan las siguientes referencias de relojes Diesel: DZ4733, DZ4736, DZ4732, DZ4735, DZ7497, DZ2248, DZ7498, DZ4737 y DZ4734.Tampoco participa la categoría fragancias en Diesel.New Balance: no aplican en online las siguientes referencias: U20001D3, U200037K, U20004EY, U20004Y8, U204LCMB, U204LCMC, U7403B6, U7407T3, U740N3ZC, U90601T9, U90603HG y U906072N.En las tiendas físicas:Kipling: no aplica Friends ni la categoría de maletas.No participan en la promoción las siguientes referencias de joyería Diesel: DX1737040, DX1748040, DX1747040, DX1741040, DX17400408, DX1739040, DX1744040 y DX17430405.Tampoco participan las siguientes referencias de relojes Diesel: DZ4733, DZ4736, DZ4732, DZ4735, DZ7497, DZ2248, DZ7498, DZ4737 y DZ4734.Tampoco participa la categoría fragancias en Diesel.New Balance, en calzado, no aplican las referencias: G204L7V9, G7403J1, G90603C7, G90609SI, M108020E, M10805WX, M108068J, M108098N, M8609N1, MELPS24C, MELPS2DF, MELPS30T, MELPS3HB, MELPS87T, MELPS9KU, MFCX3B5, MFCX4WK, MFCX5IM, MFCX7CH, MFCX896, MRBT9X5, MRCEL2HW, MRCEL598, MREBX4A2, MREBX4FH, MREBX9HS, MREBX9NF, MREBX9S5, P204L8BU, P7408YL, P9060172, SMASPTA1, SMASPTB1, SWASPTF1, SWASPTG1, U189045A, U189093H, U20001D3, U20001K7, U200037K, U20004EY, U20004Y8, U201018A, U20101YN, U204LCMB, U204LCMC, U204LFSG, U204LFSP, U5002T1, U50075U, U7402CJ, U7403B6, U7407T3, U740N3ZC, U90601T9, U90603HG, U906072N, U90608HR, U90608OL, U90609BO, U9506I0, U9509ZG, U9835DU, U9837SO, UGTRS2AN, UGTRS5HP, W10802B6, W108037Y, W10807QO, W10808UF, W327COB, W8606M1, WELPS1YV, WELPS4KX, WELPS4TN, WELPS549, WELPS6AX, WFCX2C3, WFCX38V, WFCX3WA, WFCX5M2, WFCX7X9, WHCOC4XL, WL574EVB, WRBT2MF, WRCEL7JH, WRCEL91C, WREBX10U, WREBX270, WREBX38S, WREBX42Z y WREBX4LO.New Balance, en ropa, no aplican las referencias: U20001D3, U200037K, U20004EY, U20004Y8, U204LCMB, U204LCMC, U7403B6, U7407T3, U740N3ZC, U90601T9, U90603HG y U906072N.Los productos de las marcas y referencias excluidas no aplican al descuento promocional, aun si se encuentran publicados en el sitio web."
   },
   {
    "t": "p",
    "text": "QUINTO. TIENDAS FÍSICAS PARTICIPANTES:PILATOS ARAUCA, PILATOS PORTAL DEL QUINDIO ARMENIA, PILATOS UNICENTRO ARMENIA, PILATOS BUENAVISTA BARRANQUILLA, PILATOS VIVA BARRANQUILLA, PILATOS ACCESORIOS PUERTA DEL NORTE BELL, PILATOS PLAZA FABRICATO BELLO, PILATOS ACCESORIOS PARQUE LA COLINA BOGOTA, PILATOS GRAN ESTACION BOGOTA, PILATOS ACCESORIOS ANDINO BOGOTA, PILATOS MULTIPLAZA LA FELICIDAD BOGOTA, PILATOS CACIQUE BUCARAMANGA, PILATOS CARACOLI BUCARAMANGA, PILATOS MEGAMALL BUCARAMANGA, PILATOS CHIPICHAPE CALI, PILATOS JARDIN PLAZA CALI, PILATOS UNICENTRO CALI, PILATOS CARIBE PLAZA CARTAGENA, PILATOS MALL PLAZA CARTAGENA, PILATOS JARDIN PLAZA CÚCUTA, PILATOS ACCESORIOS VIVA ENVIGADO, PILATOS VIVA LC 143 ENVIGADO, PILATOS GRAN PLAZA IPIALES, PILATOS IPIALES, PILATOS ACCESORIOS MALL PLAZA MANIZALES, PILATOS FUNDADORES MANIZALES, PILATOS MALL PLAZA MANIZALES, PILATOS ARKADIA MEDELLIN, PILATOS EL TESORO MEDELLIN, PILATOS ACCESORIOS EL TESORO, PILATOS SANTAFE MEDELLIN, PILATOS LLANOGRANDE PALMIRA, PILATOS PASTO, PILATOS ARBOLEDA PEREIRA, PILATOS CAMPANARIO POPAYAN, PILATOS ACCESORIOS SAN NICOLAS RIONEGRO, PILATOS VIVA TUNJA, PILATOS PRIMAVERA VILLAVICENCIO, PILATOS UNICENTRO VILLAVICENCIO, PILATOS VIVA VILLAVICENCIO, PILATOS UNICENTRO YOPAL, PILATOS UNICENTRO CUCUTA, PILATOS VENTURA CUCUTA, PILATOS SAN SILVESTRE BARRANCABERMEJA, PILATOS NQS MALL PLAZA BOGOTA, PILATOS PLAZA CENTRAL BOGOTA, PILATOS DORADA, PILATOS FUSAGASUGA, PILATOS LA ESTACION IBAGUE, PILATOS LETICIA AMAZONAS, PILATOS CABLE PLAZA MANIZALES, PILATOS FLORIDA PARQUE COMERCIAL, PILATOS BUENAVISTA MONTERIA, PILATOS UNICENTRO PEREIRA, PILATOS ACCESORIOS CALLE 6 POPAYAN, PILATOS QUIBDO, PILATOS SAN NICOLAS RIONEGRO, PILATOS ARRECIFE SANTA MARTA, PILATOS BUENAVISTA SANTA MARTA, PILATOS SANTA ROSA, PILATOS LA HERRADURA TULUA, PILATOS UNICENTRO TUNJA, PILATOS UNICO BARRANQUILLA, PILATOS UNICO CALI 2, PILATOS DE MODA PRIME OUTLET LC 227, PILATOS UNICO BUCARAMANGA, PILATOS UNICO PASTO, PILATOS UNICO PEREIRA, PILATOS UNICO VILLAVICENCIO, PILATOS MAYORCA SABANETA, PILATOS OUTLET AMERICAS 2 BOGOTA, PILATOS CENTRO COMERCIAL EL EDÉN, PILATOS OUTLET LA TORRE ITAGUI, PILATOS NUESTRO MONTERIA y PILATOS PREMIUM SOPO."
   }
  ],
  "truncated": true
 },
 "medios-de-pago": {
  "title": "Medios de pago",
  "blocks": [
   {
    "t": "p",
    "text": "En Pilatos ofrecemos múltiples opciones de medios de pago compra de manera segura, paga con tu método de pago de preferencia.¡Aprovecha y estrena!"
   }
  ]
 },
 "politicas-de-cookies": {
  "title": "Políticas de cookies",
  "blocks": [
   {
    "t": "h",
    "text": "POLITICAS DE DATOS DE NAVEGACIÓN"
   },
   {
    "t": "p",
    "text": "¿Qué son y que no son las cookies/datos de navegación?"
   },
   {
    "t": "p",
    "text": "Las cookies/datos de navegación son pequeños archivos de información o fragmentos de texto enviados por un Portal o Aplicación tecnológica de propiedad de ESTUDIO DE MODA S.A.S o alguna de sus sociedades controladas o que se encuentren bajo el mismo nivel de control (en adelante Portales y Aplicaciones EDM) y que se almacenan en el navegador o dispositivo del usuario. A través de las cookies, los Portales recuerdan información sobre la visita de los usuarios, lo que permite que se proporcione una mejor y más segura experiencia de navegación en el mismo. Las cookies se asocian tanto a usuarios anónimos, es decir, aquellos que visitan los Portales sin identificarse o registrarse, como aquellos que si lo hacen."
   },
   {
    "t": "p",
    "text": "Por otro lado, las cookies no son un virus o cualquier otro tipo de programa malicioso que pueda dañar dispositivos de los usuarios. Adicionalmente las cookies no pueden borrar ni leer información del computador o dispositivo de los usuarios."
   },
   {
    "t": "p",
    "text": "¿Cómo obtiene EDM las cookies?"
   },
   {
    "t": "p",
    "text": "Las cookies se crean y/o actualizan en el computador o dispositivo del usuario de manera automática, cuando éste accede a un Portal de EDM, lo cual permite a EDM o a las terceras personas que este contrate, realizar seguimiento a las cookies del usuario y por ende a la información que estas cookies contienen u obtienen del usuario. Es importante aclarar que las cookies solo son leídas por el sitio web que las creó."
   },
   {
    "t": "p",
    "text": "¿Qué clase de cookies utiliza EDM y para qué las utiliza?"
   },
   {
    "t": "li",
    "text": "Cookies Esenciales. Estas cookies son esenciales para el Uso del Portal, en el sentido de facilitar el proceso de registro en el mismo, así como permitir a los usuarios un acceso más rápido y seguro a los servicios seleccionados dentro del Portal. Sin estas cookies, es posible que EDM no les pueda ofrecer a los usuarios ciertos servicios dentro del Portal y éste puede que no funcione con normalidad."
   },
   {
    "t": "p",
    "text": "Cookies Esenciales. Estas cookies son esenciales para el Uso del Portal, en el sentido de facilitar el proceso de registro en el mismo, así como permitir a los usuarios un acceso más rápido y seguro a los servicios seleccionados dentro del Portal. Sin estas cookies, es posible que EDM no les pueda ofrecer a los usuarios ciertos servicios dentro del Portal y éste puede que no funcione con normalidad."
   },
   {
    "t": "li",
    "text": "Cookies Funcionales. Mediante el uso de las cookies funcionales, es posible para EDM o el tercero que este contrate, personalizar los servicios que se ofrecen en el Portal, facilitando a cada usuario información que es o puede ser de su interés, en atención al uso que realiza de los servicios y a las páginas específicas que visita dentro del Portal. A través de estas cookies, EDM o las terceras personas que contrate, podrán ofrecer a los usuarios una mejor experiencia y mejor rendimiento en la navegación dentro del Portal."
   },
   {
    "t": "p",
    "text": "Cookies Funcionales. Mediante el uso de las cookies funcionales, es posible para EDM o el tercero que este contrate, personalizar los servicios que se ofrecen en el Portal, facilitando a cada usuario información que es o puede ser de su interés, en atención al uso que realiza de los servicios y a las páginas específicas que visita dentro del Portal. A través de estas cookies, EDM o las terceras personas que contrate, podrán ofrecer a los usuarios una mejor experiencia y mejor rendimiento en la navegación dentro del Portal."
   },
   {
    "t": "li",
    "text": "Cookies de Publicidad. EDM o el tercero que este contrate, mediante el uso de estas cookies, podrá entregarle al usuario publicidad que considere que puede llegar a ser de su interés, según las preferencias y comportamientos que el usuario tiene o ha tenido dentro de la red de Portales de EDM. A través de estas cookies, se podrá optimizar la publicidad que el usuario ve en el Portal. Las cookies de publicidad podrán ser entregadas a anunciantes de EDM, para que sean utilizadas por estos para sus campañas de mercadeo y publicidad."
   },
   {
    "t": "p",
    "text": "Cookies de Publicidad. EDM o el tercero que este contrate, mediante el uso de estas cookies, podrá entregarle al usuario publicidad que considere que puede llegar a ser de su interés, según las preferencias y comportamientos que el usuario tiene o ha tenido dentro de la red de Portales de EDM. A través de estas cookies, se podrá optimizar la publicidad que el usuario ve en el Portal. Las cookies de publicidad podrán ser entregadas a anunciantes de EDM, para que sean utilizadas por estos para sus campañas de mercadeo y publicidad."
   },
   {
    "t": "li",
    "text": "Cookies de Análisis o Desempeño. A través de las cookies de análisis o desempeño, EDM o el tercero que éste contrate, puede realizar distintos análisis y estudios de la información recolectada, con el fin de mejorar los productos y servicios que EDM ofrece a los usuarios."
   },
   {
    "t": "p",
    "text": "Cookies de Análisis o Desempeño. A través de las cookies de análisis o desempeño, EDM o el tercero que éste contrate, puede realizar distintos análisis y estudios de la información recolectada, con el fin de mejorar los productos y servicios que EDM ofrece a los usuarios."
   },
   {
    "t": "p",
    "text": "EDM y los terceros con los que contrate servicios para el uso de cookies, son los únicos que podrán acceder a la información almacenada en las cookies que se han instalado dentro del equipo del usuario. La información almacenada en las cookies no puede ser leída por otros usuarios, ni estos podrán acceder a la misma."
   },
   {
    "t": "p",
    "text": "¿Puedo deshabilitar la instalación y uso de cookies por parte de EDM?"
   },
   {
    "t": "p",
    "text": "El usuario puede deshabilitar tanto la instalación de las cookies como el uso de las mismas por parte de EDM. Para deshabilitar la instalación y uso de cookies el usuario deberá realizar el procedimiento por navegador tal como se indica a continuación:"
   },
   {
    "t": "p",
    "text": "• Internet Explorer: Herramientas -> Opciones de Internet -> Privacidad -> Configuración. Para más información, puede consultar el Soporte de Microsoft o la Ayuda del navegador"
   },
   {
    "t": "p",
    "text": "• Firefox: Herramientas -> Opciones -> Privacidad -> Historial -> Configuración Personalizada. Para más información, puede consultar el Soporte de Mozilla o la Ayuda del navegador."
   },
   {
    "t": "p",
    "text": "• Chrome: Configuración -> Mostrar opciones avanzadas -> Privacidad -> Configuración de contenido. Para más información, puede consultar el Soporte de Google o la Ayuda del navegador."
   },
   {
    "t": "p",
    "text": "• Safari: Preferencias -> Seguridad. Para más información, puede consultar el Soporte de Apple o la Ayuda del navegador. Los sistemas de opt-out indicados anteriormente pueden conllevar que se instale en su equipo una cookie \"de rechazo\" para que funcione su elección de desactivación."
   },
   {
    "t": "p",
    "text": "Adicionalmente, existen otras herramientas de terceros, disponibles online, que permiten a los usuarios detectar las cookies en cada sitio web que visita y gestionar su desactivación, por ejemplo: • Ghostery: http://www.ghostery.com/faq • Vanilla Cookie Manager https://chrome.google.com/webstore/detail/vanilla-cookie-manager/"
   },
   {
    "t": "p",
    "text": "¿Qué ocurre si se deshabilitan las cookies?"
   },
   {
    "t": "p",
    "text": "Si el usuario deshabilita la instalación o el uso de las cookies para los Portales, podrá perder o afectar algunas funcionalidades del sitio, como, por ejemplo:"
   },
   {
    "t": "li",
    "text": "Poder ingresar a los Portales sin necesidad de indicar en cada ocasión su usuario y contraseña, esto le ahorrará tiempo y le permitirá utilizar funcionalidades como boletines, alertas, noticias guardadas, entre otros. 2. Publicación de comentarios dentro de los Portales. 3. Acceso al contenido sin restricción dentro de los Portales. 4. Seguridad en el uso de la información que se ingresa en los Portales. 5. Rapidez en el uso de algún servicio dentro de los Portales."
   },
   {
    "t": "p",
    "text": "¿EDM comparte la información obtenida a través de las cookies con terceras personas?"
   },
   {
    "t": "p",
    "text": "EDM podrá compartir información obtenida a través de las cookies con personas externas o terceros (aliados, clientes, proveedores o empresas vinculadas a EDM), con el fin de mejorar la usabilidad y servicios al usuario. Así mismo, la información que se recibe a través de las cookies será utilizada por EDM y los anteriores terceros, para los fines descritos en el presente documento, los indicados en nuestra Política de privacidad, y cualquiera de sus actualizaciones."
   },
   {
    "t": "p",
    "text": "¿Dónde está almacenada la información obtenida a través de las cookies?"
   },
   {
    "t": "p",
    "text": "EDM podrá contratar terceras personas encargadas de almacenar y obtener la información a través de las cookies, o que incluyan cookies dentro de los portales de EDM, personas que podrán estar localizadas dentro de Colombia o en el exterior. Así mismo, EDM podrá entregar a terceros, la información que se obtenga de las cookies para crear perfiles de usuarios, ofrecer campañas personalizadas, sin que lo anterior, implique entrega de información personal."
   },
   {
    "t": "p",
    "text": "La información obtenida a través de estas cookies, referida al equipo del usuario, podrá ser combinada con sus datos personales sólo si usted está registrado en un Portal de EDM."
   },
   {
    "t": "p",
    "text": "¿Qué debo tener en cuenta sobre la política de uso de cookies y dónde me puedo contactar en caso de dudas?"
   },
   {
    "t": "p",
    "text": "La presente Política contiene la información necesaria que debe conocer todo usuario de los Portales sobre el uso de las cookies que realiza EDM o los terceros que este contrate. EDM podrá modificar el presente documento en cualquier momento y sin previo aviso para mantenerlos vigentes y actualizados. Por lo anterior, recomendamos a los usuarios revisar la fecha de elaboración o actualización de los mismos, la cual se establece al final del presente documento."
   },
   {
    "t": "p",
    "text": "En caso de dudas o inquietudes acerca del uso de cookies o sobre cualquiera de los puntos detallados en esta Política, por favor escriba al siguiente correo electrónico: habeasdata@estudiodemoda.com.co"
   }
  ]
 },
 "notificaciones-judiciales": {
  "title": "Notificaciones judiciales",
  "blocks": [
   {
    "t": "h",
    "text": "ESTUDIO DE MODA S.A.S."
   },
   {
    "t": "p",
    "text": "NIT 890.926.803-1"
   },
   {
    "t": "p",
    "text": "NOTIFICACIONES JUDICIALES: Calle 16 #55 – 129 Oficina 302, Medellín. edmgeneral@estudiodemoda.com.co"
   },
   {
    "t": "p",
    "text": "Teléfono:(604) 607 36 93"
   },
   {
    "t": "p",
    "text": "Este canal es de uso exclusivo para la radicación de Notificaciones Judiciales o demás asuntos legales por parte de entidades competentes. No es un canal de servicio de atención al cliente. Recuerde que estos contactos no son un canal ni una herramienta para radicar PQRS (Peticiones, quejas y reclamos), para este fin por favor escriba a https://www.pilatos.com/pqr"
   }
  ]
 },
 "sobre-pilatos": {
  "title": "Acerca de Pilatos",
  "blocks": [
   {
    "t": "p",
    "text": "¿Qué puedo encontrar en Pilatos?"
   },
   {
    "t": "p",
    "text": "Desde jeans, chaquetas, camisas, camisetas, vestidos, bermudas y ropa interior hasta lentes de sol, relojería de lujo, bolsos, calzado y marroquinería son sinónimo de moda, exclusividad y tendencias en nuestro portafolio."
   },
   {
    "t": "p",
    "text": "Tenemos nuestra marca propia Pilatos, símbolo para aquellas personas que transmiten confianza y les gusta elevar su estilo a través de nuestras colecciones basadas en autenticidad y tendencias."
   },
   {
    "t": "p",
    "text": "¿Qué marcas tiene Pilatos?"
   }
  ]
 },
 "collabs": {
  "title": "Collabs",
  "blocks": [
   {
    "t": "h",
    "text": "PILATOS X DO OVER"
   },
   {
    "t": "p",
    "text": "Pilatos y Do Over se unieron para crear una colección inspirada en personas auténticas y talentosas como tú, que no tienen miedo de expresarse y hacer del mundo un lugar mucho más divertido para vivir. Compuesta por prendas unisex, esta colección es un llamado a expresar nuestras ideas a través del color, la belleza y el entretenimiento"
   },
   {
    "t": "h",
    "text": "PILATOS X MATEO CARVAJAL"
   },
   {
    "t": "p",
    "text": "Salir de la zona de confort, arriesgar e ir más allá de los propios límites, hace parte de la filosofía de Pilatos. Es ahí donde nos unimos con Mateo Carvajal, presentando una colección que fusiona el estilo autentico de Pilatos con la personalidad de Mateo y los mantras del Kabbalah. 8 prendas diseñadas pensando en un look extremadamente relajado pero cuidado hasta el más mínimo detalle."
   },
   {
    "t": "h",
    "text": "PILATOS X RITVALES"
   },
   {
    "t": "p",
    "text": "Durante dos días hicimos parte del BAILE INFINITO. Medellín fue testigo del evento de música electrónica más grande que se haya visto en la ciudad y nosotros hicimos de la pista de baile nuestra pasarela. Pilatos X Ritvales fue una experiencia única para los asistentes, quienes vivieron un rave fuera de todos los sentidos a través de nuestro Palco VIP, cargado de actividades, estilo, buena vibra y beats sin parar. Ver más"
   }
  ]
 }
};
