/* ===== Simulaciones de ataques: sección fija, siempre visible, fuera de la ruta de módulos =====
   Escenarios ficticios (personas, empresas y direcciones inventadas). Cada paso: [texto, ¿es la adecuada?, retroalimentación].
   Los escenarios de ransomware («Un día sin reloj») y de sello reutilizan los de los Módulos 2 y 9. */
const SIMS = [
  { id: 'clabe', t: 'El cambio de cuenta con prisa', tipo: 'Fraude por correo', min: 5, mod: 1,
    d: 'Un cliente, desde su correo de siempre, pide pagar $85,000 a una cuenta nueva y que no lo llamen.',
    intro: 'Escenario ficticio. Jueves, 4:40 de la tarde, día de pagos a proveedores. Eres auxiliar en el despacho. Llega un correo desde la dirección de siempre de la dueña de una ferretería, tu cliente: "Cambiamos de banco. Paga hoy los $85,000 a Aceros del Norte a la cuenta nueva que te paso abajo. Estoy en una junta, no me llames, contéstame por aquí."',
    pasos: [
      { q: '1. ¿Qué es lo primero que notas?', o: [
        ['Que el correo viene de su dirección de siempre, así que es confiable.', false, 'Una dirección real no garantiza nada: pudieron entrar a su cuenta de correo. Lo que importa es lo que pide.'],
        ['Que pide un cambio de cuenta, con prisa y sin llamadas. Esa combinación es la señal, aunque el remitente sea el de siempre.', true, 'Correcto. Cambio de cuenta, prisa y "no me llames" es el patrón clásico. No acusas a nadie: aplicas la regla.'],
        ['Que el monto es alto y conviene pagarlo cuanto antes para no quedar mal.', false, 'La prisa por quedar bien es justo lo que busca el fraude. Un monto alto pide más cuidado, no menos.']] },
      { q: '2. ¿Cómo lo confirmas?', o: [
        ['Respondo el correo pidiendo que confirme la cuenta y el beneficiario.', false, 'Si su correo fue tomado, quien te conteste es el defraudador y te lo confirmará todo. Se confirma por otro canal.'],
        ['Llamo a la dueña a un número que ya tenía registrado (no al del correo) y le pido que me confirme el cambio.', true, 'Correcto. Un segundo canal y un número que ya tenías. Si no contesta, el pago espera.'],
        ['Hago una transferencia de $1,000 a la cuenta nueva y espero a que ella lo confirme.', false, 'Una transferencia de prueba también mueve dinero a una cuenta sin verificar, y la confirmación llegaría por el mismo canal sospechoso.']] },
      { q: '3. Llamas y la dueña dice: "Yo no mandé ese correo". ¿Qué haces ahora?', o: [
        ['Ignoro el correo y sigo con mis pagos: ya sé que es falso.', false, 'Falta avisar: su correo parece estar tomado y el defraudador puede seguir escribiendo a otros contactos.'],
        ['Aviso de inmediato al responsable, conservo el correo y le sugiero a la clienta cambiar la contraseña de su correo y activar la verificación en dos pasos.', true, 'Correcto. Se reporta, se conserva la evidencia y se ayuda a cerrar la puerta por donde entraron.'],
        ['Borro el correo para que nadie más lo abra por error.', false, 'Borrarlo destruye la evidencia y no avisa a nadie. Se conserva y se reporta.']] },
      { q: '4. Un compañero comenta: "Con otro cliente nos pasó parecido el mes pasado, pagamos y luego se arregló". ¿Qué propones?', o: [
        ['Nada: si se arregló, no vale la pena revisarlo.', false, 'Que se haya arreglado no significa que no hubiera un problema. Revisarlo evita que se repita.'],
        ['Revisar con el responsable los pagos recientes a cuentas nuevas y dejar por escrito la regla: llamada a número registrado, segunda persona que autoriza y confirmación del primer pago.', true, 'Correcto. Una regla escrita y conocida por todos funciona hasta en un jueves de prisa.'],
        ['Pedir a los clientes que ya no avisen cambios de cuenta por correo.', false, 'Ayuda, pero no basta: lo que protege es el procedimiento de verificación del despacho. Los clientes pueden seguir avisando; tú confirmas.']] }
    ],
    lleva: ['Cambio de cuenta, prisa y "no me llames": se verifica.', 'Segundo canal, un número que ya tenías, una segunda persona que autoriza y confirmación del primer pago.', 'Reporta aunque no hayas pagado.'] },

  { id: 'voz', t: 'El audio del titular', tipo: 'Voz generada con IA', min: 5, mod: 8,
    d: 'Un audio con la voz exacta del contador titular pide una transferencia urgente y secreta.',
    intro: 'Escenario ficticio. Viernes, 6:10 de la tarde; casi todos se fueron. Te llega un audio por WhatsApp con la voz del contador titular: "Estoy en el aeropuerto y no puedo hablar. Haz una transferencia de $120,000 a este proveedor; te mando los datos ahorita. Es para cerrar un contrato hoy. No le digas a nadie, luego te explico." Suena exactamente como él.',
    pasos: [
      { q: '1. ¿Qué haces con el audio?', o: [
        ['Hago la transferencia: la voz es la suya y el titular es quien manda.', false, 'Hoy se puede imitar una voz con unos segundos de grabación. Sonar igual no prueba nada.'],
        ['Lo trato como una solicitud de pago urgente, secreta y por un canal inusual: no pago hasta confirmarla.', true, 'Correcto. Dinero, urgencia y secreto son la señal, aunque la voz sea idéntica.'],
        ['Le respondo por el mismo chat para que me confirme que es él.', false, 'Si el número o la cuenta están tomados, quien responda será el atacante. Se confirma por un canal que tú eliges.']] },
      { q: '2. ¿Cómo lo confirmas?', o: [
        ['Le llamo a su número de siempre y, si contesta, le pido la palabra clave del despacho. Si no contesta, el pago espera.', true, 'Correcto. Un canal distinto y una clave que el atacante no tiene. Un pago que espera una hora casi nunca cuesta nada; uno falso, sí.'],
        ['Le pido por audio que me cuente algo que solo él sabría, como el nombre de su mascota.', false, 'Esos datos suelen estar en redes sociales o en chats anteriores. Una palabra clave acordada con el equipo no se averigua.'],
        ['Le pido a una herramienta de IA que analice si el audio es auténtico y hago lo que diga.', false, 'Ninguna herramienta te da certeza sobre una voz. La verificación es del proceso, no de un detector.']] },
      { q: '3. Llamas al titular a su número de siempre y contesta desde una sala de espera: "Yo no mandé ningún audio". ¿Qué sigue?', o: [
        ['Bloqueo el número que lo mandó y sigo con mi día.', false, 'El atacante puede volver con otro número y con otras personas del despacho. Falta avisar y guardar evidencia.'],
        ['Aviso al responsable y al titular, guardo el audio y el número que lo mandó, y aviso al equipo para que nadie atienda mensajes parecidos.', true, 'Correcto. El mismo audio pudo mandarse a más personas. Avisar rápido las protege.'],
        ['Aviso de inmediato a todos los clientes que alguien suplanta al titular.', false, 'Primero se evalúa el alcance con el responsable. Avisar a clientes se decide con hechos, no por alarma.']] },
      { q: '4. Días después se propone acordar una palabra clave. ¿Cómo debe manejarse?', o: [
        ['Se manda al grupo de WhatsApp del despacho para que todos la tengan.', false, 'Si viaja por chat, quien entre a esas cuentas la conoce.'],
        ['Se acuerda en persona, no se escribe en chats ni correos y se cambia cuando alguien sale del despacho.', true, 'Correcto. Una clave solo funciona si solo la conoce el equipo.'],
        ['Se usa el nombre de la empresa, que es fácil de recordar.', false, 'Lo fácil de recordar es fácil de adivinar. Tiene que ser algo que nadie de fuera pueda deducir.']] }
    ],
    lleva: ['Una voz no prueba nada: se confirma por otro canal.', 'Palabra clave acordada en persona, nunca por chat.', 'Guarda la evidencia y avisa al equipo.'] },

  { id: 'wa', t: 'Te robaron el WhatsApp', tipo: 'WhatsApp', min: 6, mod: 1,
    d: 'Un desconocido pide que le reenvíes un código de 6 dígitos "que llegó por error".',
    intro: 'Escenario ficticio. Un martes por la mañana te escribe por WhatsApp un número desconocido: "Hola, una disculpa, te mandé por error un código de 6 dígitos por SMS. ¿Me lo reenvías? Me urge, es para recuperar mi cuenta." Acabas de recibir un SMS con un código de WhatsApp.',
    pasos: [
      { q: '1. ¿Qué haces con el código?', o: [
        ['Se lo reenvío: es un favor sin consecuencias.', false, 'Ese código es el de tu propia cuenta. Con él pueden registrar tu WhatsApp en otro teléfono.'],
        ['No lo comparto: es el código para registrar mi propio WhatsApp en otro teléfono.', true, 'Correcto. Un código de verificación no se comparte con nadie, por ningún motivo.'],
        ['Le mando solo los primeros tres dígitos para ayudarle.', false, 'Compartir parte del código sigue siendo compartirlo, y le facilita adivinar el resto.']] },
      { q: '2. Imagina que sí lo reenviaste. Minutos después tu WhatsApp se cierra y dice que tu número está registrado en otro dispositivo. ¿Qué haces?', o: [
        ['Espero unas horas por si se arregla solo.', false, 'Cada hora le da tiempo al atacante de escribirles a tus clientes en tu nombre.'],
        ['Vuelvo a registrar mi número en mi teléfono: pido el código por SMS y lo escribo yo. Eso saca al otro dispositivo.', true, 'Correcto. Si el atacante puso su propio PIN de dos pasos, puede obligarte a esperar días: en ese caso se avisa a los clientes por otros medios y se pide ayuda al soporte de WhatsApp.'],
        ['Abandono ese número y abro uno nuevo para trabajar.', false, 'Dejarías en manos del atacante la cuenta que conocen tus clientes, y los chats y grupos con ellos.']] },
      { q: '3. Ya recuperaste la cuenta. ¿Qué haces para que no se repita?', o: [
        ['Activo la verificación en dos pasos (Ajustes, Cuenta) con un PIN que no sea obvio y reviso los dispositivos vinculados.', true, 'Correcto. Con la verificación en dos pasos, el código de SMS por sí solo ya no alcanza para tomar tu cuenta.'],
        ['Nada: el problema ya pasó.', false, 'El mismo truco puede repetirse en cuanto alguien más pida otro código.'],
        ['Cambio mi foto de perfil para que mis contactos sepan que ya soy yo.', false, 'Eso no protege la cuenta. Lo que la protege es el PIN de dos pasos.']] },
      { q: '4. ¿Qué haces con tus contactos y clientes?', o: [
        ['Les aviso por otro medio, como una llamada o un correo, que alguien pudo escribirles haciéndose pasar por mí y que no atiendan pedidos de dinero ni de códigos de esas horas.', true, 'Correcto. Un aviso claro y por otro canal frena que alguien más caiga.'],
        ['No les digo nada para no preocuparlos.', false, 'Si alguien le pidió dinero a un cliente en tu nombre, él necesita saberlo.'],
        ['Mando un mensaje a todos mis contactos por el mismo WhatsApp sin revisar antes qué pasó.', false, 'Primero revisa qué se escribió en tu nombre. Así sabes a quién avisar con prioridad y qué decirle.']] },
      { q: '5. Revisas el chat y ves que, mientras tuvo tu cuenta, el atacante le pidió a un cliente una transferencia "urgente". ¿Qué haces?', o: [
        ['Llamo al cliente de inmediato, le aclaro que fue un fraude, le recomiendo avisar a su banco si ya movió dinero y aviso al responsable del despacho.', true, 'Correcto. Las primeras horas son las que permiten intentar frenar una transferencia.'],
        ['Espero a que el cliente me llame si pasó algo.', false, 'Puede haber pagado ya. Tú sabes que hubo fraude; él no.'],
        ['Borro la conversación para que no se vea.', false, 'Esa conversación es evidencia para el banco y para el despacho. Se conserva.']] }
    ],
    lleva: ['El código de 6 dígitos no se comparte con nadie.', 'Verificación en dos pasos en WhatsApp.', 'Si te la roban, avisa a tus contactos por otro canal.'] },

  { id: 'aut', t: 'Dos avisos de autoridad: ¿cuál es real?', tipo: 'Falsa autoridad', min: 6, mod: 1,
    d: 'Un correo del "IMSS" y un WhatsApp del "SAT" llegan el mismo lunes. Una obligación es real y la otra no.',
    nota: 'Escenario fiscal: confirma con tu contador cómo aplican las obligaciones a cada cliente.',
    intro: 'Escenario ficticio. Un lunes de diciembre llegan, con una hora de diferencia: (a) un correo desde la dirección auditoria.patronal@imss.gob.mx que dice "Se le notifica el inicio de una auditoría; descargue la carta y responda en 48 horas"; y (b) un WhatsApp "del SAT" que dice: "Desde enero de 2027 habrá multa por no habilitar el Buzón Tributario. Entre aquí y escriba su RFC y su Contraseña."',
    pasos: [
      { q: '1. ¿Qué haces con el correo del IMSS?', o: [
        ['Descargo la carta: la dirección es del IMSS.', false, 'El IMSS alertó que circulan correos falsos de auditoría que pueden enviarse incluso desde el dominio @imss.gob.mx.'],
        ['No doy clic. El IMSS notifica el inicio de auditorías en persona, con un documento firmado electrónicamente y un código QR. Reviso mi Buzón IMSS entrando yo, o voy a la Subdelegación.', true, 'Correcto. Se verifica por el camino oficial, nunca por el enlace del mensaje.'],
        ['Contesto el correo pidiendo que me manden la carta impresa.', false, 'Contestar te pone en contacto directo con quien lo mandó.']] },
      { q: '2. ¿Qué haces con el WhatsApp del "SAT"?', o: [
        ['Entro al enlace para habilitar el Buzón antes de que me multen.', false, 'El SAT no manda enlaces ni pide tu Contraseña por mensaje. Ahí se la darías al defraudador.'],
        ['Lo ignoro por completo: esa multa no existe.', false, 'La multa sí existe: habilitar el Buzón Tributario es obligatorio y desde el 1 de enero de 2027 no hacerlo puede costar de $3,850 a $11,540. Por eso el engaño funciona.'],
        ['No uso el enlace. Entro yo al portal del SAT, escribiendo la dirección, y reviso si el Buzón del despacho y el de mis clientes están habilitados.', true, 'Correcto. La obligación es real, y se atiende por el canal oficial.']] },
      { q: '3. En el portal descubres que el Buzón Tributario de un cliente no está habilitado. ¿Qué haces?', o: [
        ['Lo habilito yo mismo con mi correo personal como contacto, para enterarme de todo.', false, 'Los medios de contacto deben ser del cliente o, si él lo autoriza por escrito, del despacho. Nunca un correo personal de alguien.'],
        ['Aviso al cliente y lo habilitamos con un correo y un celular vigentes de contacto: los suyos, o los del despacho si lo autoriza por escrito.', true, 'Correcto. Con el Buzón habilitado y con contactos al día, el cliente recibe los avisos a tiempo y evita la multa.'],
        ['Espero a 2027, porque todavía no multan.', false, 'La obligación existe desde 2020 y los avisos del SAT ya llegan ahí. La multa solo es la consecuencia que empieza en 2027.']] },
      { q: '4. ¿Cómo dejas la revisión de los buzones?', o: [
        ['Una persona responsable revisa cada semana el Buzón de cada cliente, anota lo que encuentra y da seguimiento a los plazos.', true, 'Correcto. Un aviso de restricción o un requerimiento tiene plazos que corren desde que llega al buzón.'],
        ['Cuando el cliente avise que le llegó algo.', false, 'El cliente casi nunca lo revisa. Los plazos corren igual.'],
        ['Solo antes de las fechas de las declaraciones.', false, 'Un aviso puede llegar cualquier día. Mientras no se lea, el plazo ya corre.']] }
    ],
    lleva: ['El SAT y el IMSS no avisan con enlaces por correo ni por WhatsApp.', 'Una obligación real también sirve de gancho: verifica entrando tú.', 'Buzón habilitado, con contactos vigentes y revisado cada semana.'] },

  { id: 'laptop', t: 'Se perdió la laptop con las nóminas', tipo: 'Pérdida de equipo', min: 6, mod: 4,
    d: 'Un auxiliar olvidó su laptop en un taxi: nóminas de tres clientes y una e.firma dentro.',
    nota: 'La obligación de avisar a los afectados depende del caso: se decide con asesoría legal.',
    intro: 'Escenario ficticio. Un auxiliar llama a las 8:15 de la mañana: se le quedó su laptop del despacho en un taxi. Tiene las nóminas de tres clientes, una carpeta con los archivos de e.firma de un cliente y el correo del despacho abierto. No sabe si el disco está cifrado.',
    pasos: [
      { q: '1. En la primera hora, ¿qué haces?', o: [
        ['Esperar hasta mañana por si el taxista la devuelve.', false, 'Cada hora sin actuar es una hora más con la información al alcance de quien la tenga.'],
        ['Avisar al responsable, intentar bloquear y borrar la laptop a distancia, cerrar las sesiones del correo y cambiar su contraseña desde otro equipo.', true, 'Correcto. Se corta el acceso primero y se ve después qué se puede recuperar.'],
        ['Comprar una laptop nueva y seguir trabajando; ya se verá lo de la otra.', false, 'Seguir sin cortar el acceso deja abierta la información y la sesión del correo.']] },
      { q: '2. ¿Qué necesitas saber para dimensionar el problema?', o: [
        ['Qué datos había y si el disco estaba cifrado: nóminas de qué clientes y con qué datos (nombres, CURP, números de seguridad social, cuentas), si había archivos de e.firma y qué sesiones estaban abiertas.', true, 'Correcto. Sin esa lista no se puede decidir a quién avisar ni qué cambiar.'],
        ['Nada más: una laptop es solo un equipo.', false, 'Lo que vale es lo que contenía.'],
        ['Solo el modelo y su costo, para reportarla al seguro.', false, 'El seguro cubre el equipo, no la información expuesta.']] },
      { q: '3. Había una carpeta con los archivos .key y .cer de un cliente, y la contraseña estaba en una hoja de cálculo en la misma laptop. ¿Qué hacen?', o: [
        ['Nada: la laptop tenía contraseña de Windows.', false, 'La contraseña de inicio no cifra el disco: quien saque el disco puede leer los archivos.'],
        ['Avisan al cliente para que valore dejar sin efectos esa e.firma y tramitar una nueva, y cambian las demás contraseñas que estaban en la hoja.', true, 'Correcto. El titular puede pedir que su certificado quede sin efectos (art. 17-H del CFF), y las contraseñas que estaban a la vista se cambian.'],
        ['Cambian solo la contraseña de la e.firma.', false, 'Si alguien copió el archivo con su contraseña anterior, cambiarla no lo detiene.']] },
      { q: '4. ¿Qué se les dice a los clientes de las nóminas?', o: [
        ['Nada hasta saber con certeza si alguien accedió a la información.', false, 'Si la vulneración puede afectar de forma significativa los derechos de las personas, la ley pide informarlas de inmediato (LFPDPPP, art. 19). Esperar certeza puede ser tarde.'],
        ['Un aviso con hechos: qué pasó, qué datos pudieron verse, qué se hizo y qué conviene que hagan los trabajadores. Se revisa con asesoría legal.', true, 'Correcto. Hechos, sin dramatizar, y con una recomendación concreta.'],
        ['Un mensaje que diga que todo está bajo control, sin detalles.', false, 'Sin hechos, el cliente no puede protegerse ni proteger a sus trabajadores.']] },
      { q: '5. Una semana después, ¿qué cambia en el despacho?', o: [
        ['Se exige cifrado del disco y bloqueo en todas las laptops, no se guardan e.firmas ni contraseñas en equipos portátiles y se registra qué información sale del despacho.', true, 'Correcto. Se elimina el riesgo de fondo, no solo se castiga el descuido.'],
        ['Se sanciona al auxiliar para que haya más cuidado.', false, 'Castigar enseña a ocultar el siguiente error. Lo que protege es avisar rápido y que el equipo no guarde lo que no debe.'],
        ['Nada: fue mala suerte.', false, 'Sin cambios, la próxima pérdida expondrá lo mismo.']] }
    ],
    lleva: ['Bloqueo, cifrado y borrado remoto en todo equipo portátil.', 'Haz la lista de lo que contenía antes de decidir a quién avisar.', 'Un aviso con hechos cuida la confianza.'] },

  { id: 'remoto', t: 'El "soporte técnico" que llamó', tipo: 'Falso soporte', min: 5, mod: 1,
    d: 'Alguien dice ser del sistema contable y pide instalar un programa de acceso remoto.',
    intro: 'Escenario ficticio. Miércoles, 11 de la mañana. Te llama una persona amable: "Soy del soporte de su sistema contable. Detectamos un problema con la licencia del despacho; si no lo corregimos hoy se suspende. Instale este programa para darme acceso remoto y lo arreglo en 5 minutos." Sabe el nombre del despacho.',
    pasos: [
      { q: '1. ¿Qué haces?', o: [
        ['Instalo el programa: sabe el nombre del despacho, así que debe ser real.', false, 'El nombre del despacho se averigua fácilmente. No prueba nada.'],
        ['Digo que lo verificaré: cuelgo y llamo al proveedor del sistema al teléfono oficial que ya tenía, no al que me dieron.', true, 'Correcto. Eres tú quien inicia la llamada, por un número que ya conocías.'],
        ['Le pido su nombre y un número de ticket; si me los da, instalo.', false, 'Cualquier dato se inventa en el momento.']] },
      { q: '2. Insiste: "Si cuelga, hoy mismo se suspende el sistema y perderán los datos". ¿Qué haces?', o: [
        ['Cedo: no puedo arriesgar el cierre del mes.', false, 'La amenaza de un plazo inmediato es justo la señal de que algo no es real.'],
        ['Mantengo la regla: la prisa y la amenaza son la señal. Cuelgo, llamo al proveedor por su número oficial y aviso al responsable.', true, 'Correcto. Los proveedores reales no cortan el servicio en minutos por una llamada.'],
        ['Le doy acceso solo para "mirar", sin instalar nada permanente.', false, 'No existe "solo mirar": el acceso remoto ve todo lo que tienes abierto, incluidos correo, portales y banca.']] },
      { q: '3. Imagina que ya instalaste el programa y esa persona está viendo y moviendo tu pantalla. ¿Qué haces en ese instante?', o: [
        ['Desconecto el equipo de internet y de la red (cable y Wi-Fi) y aviso al responsable.', true, 'Correcto. Cortar la conexión es lo único que la detiene en el momento.'],
        ['Cierro el programa e intento seguir trabajando.', false, 'Cerrar la ventana no quita lo instalado ni lo que ya copió.'],
        ['Le pregunto qué está haciendo, para colaborar.', false, 'Mientras platicas, sigue dentro de tu equipo.']] },
      { q: '4. ¿Qué se revisa después?', o: [
        ['Se cambian, desde otro equipo, las contraseñas de lo que estaba abierto o guardado (correo, banca, portales, gestor), soporte revisa qué quedó instalado y se avisa a los clientes cuyas e.firmas o datos estaban accesibles.', true, 'Correcto. Se asume que vio todo lo que estaba al alcance de ese equipo.'],
        ['Nada: solo estuvo tres minutos.', false, 'Tres minutos bastan para copiar archivos o instalar un acceso permanente.'],
        ['Se reinstala el programa de acceso remoto para dejarlo "oficial".', false, 'Eso le deja la puerta abierta a quien ya entró.']] },
      { q: '5. ¿Qué regla queda en el despacho?', o: [
        ['Nadie instala programas ni da acceso remoto por una llamada o un mensaje; si hace falta soporte, lo inicia el despacho llamando al proveedor oficial.', true, 'Correcto. Una regla simple que cualquiera puede aplicar sin pedir permiso.'],
        ['Solo el titular puede atender llamadas de soporte.', false, 'Pone todo el riesgo en una persona y no resuelve el problema: él también puede ser engañado.'],
        ['Pedirle a los proveedores que ya no llamen nunca.', false, 'No controlas quién llama. Lo que controlas es qué haces cuando llaman.']] }
    ],
    lleva: ['Nadie instala un programa ni da acceso remoto por una llamada.', 'Cuelga y llama tú al teléfono oficial que ya tenías.', 'Si ya pasó: desconecta, cambia contraseñas desde otro equipo y avisa.'] },

  { id: 'cfdi', t: 'El CFDI que se veía perfecto', tipo: 'Factura falsa', min: 6, mod: 9,
    d: 'Un cliente quiere registrar una factura de $240,000 de un proveedor nuevo, sin entregables.',
    nota: 'Escenario fiscal: el criterio de cada caso lo define el contador del despacho.',
    intro: 'Escenario ficticio. Un cliente (una constructora) te manda el PDF de una factura de $240,000 de un proveedor nuevo por "servicios de consultoría". Se ve impecable: logotipo, código QR, folios. El cliente quiere deducirla y pagarla hoy.',
    pasos: [
      { q: '1. Antes de registrarla, ¿qué haces?', o: [
        ['La registro: trae logotipo, QR y todos los datos.', false, 'Un PDF con buena apariencia se fabrica con facilidad.'],
        ['Valido el CFDI en la consulta de verificación del SAT con el folio fiscal, el RFC del emisor y del receptor y el total, y confirmo que esté vigente.', true, 'Correcto. Se valida en la fuente, no a simple vista.'],
        ['Le pregunto al cliente si el proveedor le cayó bien.', false, 'La simpatía no valida un comprobante.']] },
      { q: '2. El CFDI sí aparece vigente. ¿Es suficiente?', o: [
        ['Sí: si el SAT lo reconoce, no hay problema.', false, 'Que el CFDI exista no demuestra que el servicio ocurrió. Desde la reforma de 2026, el CFDI debe amparar operaciones reales (art. 29-A del CFF).'],
        ['No: también conviene tener evidencia de que la operación fue real, como contrato, entregables, correos, comprobante de pago y quién prestó el servicio.', true, 'Correcto. La evidencia de la operación es lo que se pide cuando la autoridad verifica.'],
        ['Sí, siempre que se pague por transferencia.', false, 'Una transferencia prueba un pago, no que el servicio se haya prestado.']] },
      { q: '3. El proveedor es nuevo, ofrece "consultoría" sin personal ni oficina visibles, su domicilio es una oficina virtual y no hay ningún entregable. Consultas el listado del artículo 69-B y no aparece. ¿Qué concluyes?', o: [
        ['Que todo está bien: no está en la lista.', false, 'No estar en el listado no prueba que la operación sea real. El listado solo incluye a quienes el SAT ya identificó.'],
        ['Que el riesgo sigue. Documento lo que falta (entregables y también si el proveedor tiene estructura para prestar el servicio), le explico al cliente el riesgo y decido con el contador si se registra.', true, 'Correcto. Sin evidencia de la operación ni capacidad del proveedor, el riesgo es del cliente y del despacho.'],
        ['Que debo registrarla de todos modos, porque el cliente lo pide.', false, 'Dar efectos fiscales a un CFDI sin respaldo puede traer consecuencias para quien lo hace, incluido el despacho.']] },
      { q: '4. El cliente presiona: "Todo mundo lo hace". ¿Qué le dices?', o: [
        ['Que es su decisión y que de todos modos la firmas.', false, 'La firma del contador no traslada el riesgo: lo comparte.'],
        ['Que con la reforma de 2026, dar efectos fiscales a un CFDI falso puede traer la restricción del sello y, según el caso, consecuencias penales; por eso sin evidencia no lo registras hasta revisarlo con el contador.', true, 'Correcto. Explicas el riesgo con hechos, sin sermón, y propones el camino seguro.'],
        ['Dejas de atenderlo sin dar explicaciones.', false, 'Sin explicación se pierde al cliente y no se resuelve nada. El camino es explicar y proponer.']] }
    ],
    lleva: ['El CFDI se valida en la fuente, no por su apariencia.', 'Vigente no es lo mismo que real: se guarda evidencia de la operación.', 'Ante la duda, se revisa con el contador antes de registrar.'] }
];

/* Escenarios que se reutilizan de los módulos 2 y 9 */
const SIMS_MOD = [
  { id: 'rs', t: 'Ransomware en víspera de vencimientos', tipo: 'Ransomware', min: 8, mod: 4, d: 'Un archivo adjunto cifra la carpeta compartida un día antes de las declaraciones mensuales.', ext: 'rs' },
  { id: 'sello', t: 'Un día sin sello', tipo: 'e.firma y sellos', min: 6, mod: 9, d: 'El sello de un cliente está restringido y su e.firma pudo haberse filtrado.', ext: 'sello' }
];
const SIMS_TODAS = SIMS.concat(SIMS_MOD);
const simKey = s => s.ext ? s.ext : 's_' + s.id;
SIMS.forEach(s => { ITEMS['s_' + s.id] = s.pasos.map(x => ({ q: x.q, o: x.o.map(y => y[0]), c: x.o.findIndex(y => y[1]), fb: k => x.o[k][2] })); });

/* Cuántos pasos acertó la persona en una simulación (último intento) */
function simAvance(p, s) {
  const k = simKey(s), it = ITEMS[k] || [], r = (p && p.ej && p.ej[k] && p.ej[k].r) || [];
  const resp = r.filter(v => v != null).length;
  return { n: it.length, resp, ok: it.filter((x, i) => r[i] != null && r[i] === x.c).length, hecha: it.length > 0 && resp === it.length };
}
const simsHechas = p => SIMS_TODAS.filter(s => simAvance(p, s).hecha).length;

/* Pantalla: lista de simulaciones */
V.simulaciones = () => {
  if (T.sim) { const s = SIMS_TODAS.find(x => x.id === T.sim); if (s) return vSim(s); T.sim = null; }
  const p = P();
  const fila = s => { const a = simAvance(p, s); return `<button class="mod sim ${a.hecha ? 'hecho' : ''}" data-a="sim" data-v="${s.id}"><span class="mod-b"><span class="mod-n">${esc(s.tipo)} · ${s.min} min</span><b>${s.t}</b><em>${s.d}</em><span class="tags">${a.hecha ? pill(a.ok + ' de ' + a.n + ' decisiones acertadas', a.ok === a.n ? 'ok' : '') : a.resp ? pill('En curso: ' + a.resp + ' de ' + a.n) : ''}${s.mod ? pill('Tema del Módulo ' + s.mod) : ''}</span></span><span class="sim-go">${a.hecha ? 'Repetir' : a.resp ? 'Seguir' : 'Practicar'}</span></button>`; };
  return `<h1>Simulaciones de ataques</h1>
    <p class="lead">Practica qué hacer cuando ocurre, no solo cómo reconocerlo. Cada simulación es un caso de despacho con decisiones, y al final de cada decisión ves por qué conviene o no. Son <b>escenarios ficticios</b>: nada se envía a tu despacho ni a nadie.</p>
    <p class="nota">Se pueden hacer solos o en grupo, con la pantalla compartida, durante la sesión en vivo. ${p ? `Llevas <b>${simsHechas(p)} de ${SIMS_TODAS.length}</b>.` : 'Si entras con tu alias, la app guarda tus resultados; sin alias también puedes practicar.'}</p>
    <div class="mods sims">${SIMS_TODAS.map(fila).join('')}</div>`;
};

function simFin(s) {
  return st => {
    const n = ITEMS[simKey(s)].length;
    if (s.ext === 'rs') { const extra = st.h - RS_MEJOR; return `<div class="grid3 res"><div class="tile ${st.ok === n ? 'ok' : ''}"><span>Decisiones acertadas</span><b>${st.ok} de ${n}</b></div><div class="tile"><span>Tu reloj: interrupción</span><b>${hTxt(st.h)}</b></div><div class="tile"><span>El mejor camino</span><b>${hTxt(RS_MEJOR)}</b></div></div><p>${extra > 0 ? `Tus decisiones sumaron <b>${hTxt(extra)}</b> de interrupción adicional.` : 'Seguiste el camino más corto: la interrupción que queda es la de restaurar.'} Las horas son ilustrativas: sirven para comparar decisiones, no son un pronóstico.</p>${simPie(s, 'En el Módulo 2 armas además el plan de respuesta de una página de tu despacho.')}`; }
    if (s.ext === 'sello') { const extra = st.h - SELLO_MEJOR; return `<div class="grid3 res"><div class="tile ${st.ok === n ? 'ok' : ''}"><span>Decisiones acertadas</span><b>${st.ok} de ${n}</b></div><div class="tile"><span>Días que tu cliente no pudo facturar</span><b>${diasTxt(st.h)}</b></div><div class="tile"><span>El mejor camino</span><b>${diasTxt(SELLO_MEJOR)}</b></div></div><p>${extra > 0 ? `Tus decisiones sumaron <b>${diasTxt(extra)}</b> sin facturación para el cliente.` : 'Seguiste el camino más corto.'} Los días son ilustrativos.</p>${simPie(s, 'El procedimiento completo está en el Módulo 9 y en el anexo 5 del kit.')}`; }
    const r = st.ok / n;
    return `<div class="grid3 res"><div class="tile ${st.ok === n ? 'ok' : ''}"><span>Decisiones acertadas</span><b>${st.ok} de ${n}</b></div></div>
      <p>${r === 1 ? 'Resolviste el caso sin errores.' : r >= .6 ? 'Buen resultado: repasa las decisiones que fallaste, porque cada una se explica al responder.' : 'Este caso es difícil justo porque se parece a la vida real. Repítelo: la segunda vez se queda.'}</p>
      <div class="clave"><b>Lo que te llevas</b><ul>${s.lleva.map(x => `<li>${x}</li>`).join('')}</ul></div>${s.nota ? `<p class="nota">${s.nota}</p>` : ''}${simPie(s)}`;
  };
}
function simPie(s, extra) {
  return `${extra ? `<p class="nota">${extra}</p>` : ''}<div class="row end"><button class="btn" data-a="simsalir">Ver todas las simulaciones</button><button class="btn" data-a="strein">Repetir</button>${s.mod ? `<button class="btn p" data-a="simmod" data-v="${s.mod}">Ir al Módulo ${s.mod}</button>` : ''}</div>`;
}
function vSim(s) {
  const k = simKey(s), fin = simFin(s), intro = s.ext === 'rs' ? RANSOM.intro : s.ext === 'sello' ? SELLO.intro : s.intro;
  const extra = s.ext === 'rs' ? { extra: z => `<p class="reloj" title="Horas de interrupción acumuladas">Reloj: <b>${hTxt(z.h)}</b> de interrupción</p>` } : s.ext === 'sello' ? { extra: z => `<p class="reloj" title="Días sin facturar acumulados">Sin facturar: <b>${diasTxt(z.h)}</b></p>` } : {};
  return `<p><button class="lnk" data-a="simsalir">← Todas las simulaciones</button></p>
    <header class="mod-head"><div><p class="eyebrow">${esc(s.tipo)} · ${s.min} min</p><h1>${s.t}</h1><p class="nota">Escenario ficticio de capacitación. ${P() ? 'Tus decisiones se guardan con tu alias.' : 'Sin alias no se guardan resultados.'}</p></div></header>
    <div class="card ejercicio"><p class="escenario">${intro}</p>${pasos(k, ITEMS[k], fin, Object.assign({ bien: 'Buena decisión.', mal: 'Hay una opción mejor.' }, extra))}</div>`;
}

/* Entrada visible desde Inicio (con o sin alias) */
function simCard(p) {
  const n = p ? simsHechas(p) : 0;
  return `<a class="sim-banda" href="#simulaciones"><span class="sim-ic" aria-hidden="true">${ILUS.sim || ''}</span><span class="sim-tx"><b>Simulaciones de ataques</b><span>${SIMS_TODAS.length} casos para practicar qué hacer cuando pasa: fraude por correo, voz clonada, WhatsApp robado, ransomware y más. No necesitas alias.</span></span><span class="sim-go">${n ? n + ' de ' + SIMS_TODAS.length + ' · seguir' : 'Practicar'}</span></a>`;
}
