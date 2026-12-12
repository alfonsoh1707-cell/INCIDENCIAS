(function() {
  const ESTADOS = ['Pendiente', 'En proceso', 'Cerrado'];
  const DEFAULT_RESP = [
    'Cesar Padilla', 'Cristian Hernandez', 'Edison Paez', 'Edixon Pernia',
    'Isaac Aparicio', 'Jhonny Arismendi', 'Jonathan Bustamante', 'Jorge Toussaint',
    'Jose Bastidas', 'Victor Herrera'
  ];
  const DEFAULT_CATS = [
    'Redes y cableado', 'Impresoras y escáneres', 'Equipos y periféricos',
    'Software y archivos', 'Cuentas y accesos', 'Cámaras y biométricos',
    'Mobiliario y logística'
  ];

  const EXCEL_SEED = [["INC-001", "2026-11-27", "Despejar rutas de cableado para escritorios en ciberseguridad", "Ciberseguridad", "Chachon", "Jonathan Bustamante", "Redes y cableado", "Cerrado", ""], ["INC-002", "2026-11-27", "Asistencia en la instalaciòn del biometrico para Bilos", "Recursos Humanos", "Carlos", "Jonathan Bustamante", "Cámaras y biométricos", "Cerrado", ""], ["INC-003", "2026-11-27", "Instalacion de Televisores", "Infraestructura", "Gustavo", "Jonathan Bustamante", "Equipos y periféricos", "Cerrado", ""], ["INC-004", "2026-12-01", "Instalacion de quipo", "Bunker", "Dubraska", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-005", "2026-12-01", "Instalacion de HUB USB e instalacion de cableado", "Compras", "Frederick", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-006", "2026-12-01", "Asistencia con documento de Word", "Compras", "Ambar", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-007", "2026-12-01", "Instalacion de usuario", "Compras", "Roberth", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-008", "2026-12-01", "Activacion de usuario", "Compras", "Dubraska", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-009", "2026-12-01", "Ajuste de monitor e instalacion de impresora", "Compras", "Roberth", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-010", "2026-12-01", "Reseteo de usuario", "Compras", "Stephanie", "Jorge Toussaint", "Cuentas y accesos", "En proceso", ""], ["INC-011", "2026-12-01", "Preparacion de laptop para asignacion", "Orinoco", "", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-012", "2026-12-01", "Revision de impresora, colocar como predeterminada", "Presidencia", "Maria", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-013", "2026-12-01", "Cambio de toner Impresora Hp 4303", "Presidencia", "Carla", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-014", "2026-12-01", "Configuracion de escaner Impresora Hp 4303", "Presidencia", "Arlenis", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-015", "2026-12-01", "Cambio de toner Impresora Hp 4303", "Compras Internacionales", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-016", "2026-12-01", "Configuracion de impresora Hp 4303", "Compras Internacionales", "Debora Cienfuego", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-017", "2026-12-01", "revision de punto de red (coupler)", "Bunker", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-018", "2026-12-01", "Revison de Cable UTP(Rj45)", "Almacén - Rack", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-019", "2026-12-01", "Cambio de toner Impresora Hp M141", "Presidencia", "Arlenis", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-020", "2026-12-01", "Configuracion de Impresora Epson L4250 Por nombre", "Orinoco", "David", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-021", "2026-12-01", "compartir archivos a usuario", "Compras", "Roberth", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-022", "2026-12-01", "Papel atascado impresora CANON", "Compras", "Ambar", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-023", "2026-12-01", "Instalacion de Usuario Fernando Avendaño", "Desarrollo", "Fernando", "Isaac Aparicio", "Cuentas y accesos", "Cerrado", ""], ["INC-024", "2026-12-02", "Aplicación de actualizaciones (Windows)", "Compras", "Aiskell", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-025", "2026-12-02", "Asistencia con Galac Cloud", "Araya", "Diana", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-026", "2026-12-02", "Cambio de teclado", "Bunker", "", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-027", "2026-12-02", "Asistencia con impresora predeterminada", "Innova", "", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-028", "2026-12-02", "Configuracion de impresora Epson L3250", "Finanzas", "Mary", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-029", "2026-12-02", "Asistencia con archivos en la nube", "Compras", "Caroline", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-030", "2026-12-02", "Asistencia con impresora M236", "Presidencia", "Maria", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-031", "2026-12-02", "Cambio de personal de ubicación", "Bunker", "Dubraska", "Jorge Toussaint", "Mobiliario y logística", "Cerrado", ""], ["INC-032", "2026-12-02", "Instalacion de Usuario", "Almacén", "Cesar", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-033", "2026-12-02", "Instalacion de drivers Zebra", "Almacén", "Cesar", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-034", "2026-12-02", "Cambio de Mouse", "Infraestructura", "", "Isaac Aparicio", "Equipos y periféricos", "Cerrado", ""], ["INC-035", "2026-12-02", "Asistencia con archivo excel", "Compras", "Ambar", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-036", "2026-12-02", "Instalacion de programa de escaner Hp 4303", "Presidencia", "Dilubina", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-037", "2026-12-02", "Asistencia con Impresora Epson L5590", "Innova", "Jeriga", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-038", "2026-12-02", "Cambio de Mouse", "RRHH", "Iriana", "Isaac Aparicio", "Equipos y periféricos", "Cerrado", ""], ["INC-039", "2026-12-02", "Asistencia con impresora Epson L5590", "RRHH", "Iriana", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-040", "2026-12-02", "Cambio de Cable HDMI", "Galpón 6", "Pedro", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-041", "2026-12-02", "Actualizacion de drivers de Laptop Acer", "Galpón 6", "Pedro", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-042", "2026-12-02", "Asistencia con instalacion de impresora en laptop", "Presidencia", "Wenderli", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-043", "2026-12-02", "Cableado Estructurado", "Candelaria", "Marlon", "Jonathan Bustamante", "Redes y cableado", "Cerrado", ""], ["INC-044", "2026-12-02", "Cableado Estructurado", "Candelaria", "", "Cesar Padilla", "Redes y cableado", "Cerrado", ""], ["INC-045", "2026-12-03", "Asistencia con actualizacion y onedrive", "Compras", "", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-046", "2026-12-03", "Asistencia en respaldo de datos", "Compras", "Pedro", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-047", "2026-12-03", "Asignacion y configuracion de telefono corporativo", "Almacén", "Cesar", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-048", "2026-12-03", "Movimiento de equipo, por cambio de puesto", "Compras", "Hillary", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-049", "2026-12-03", "Configuracion de impresora, por cambio de IP", "Orinoco", "Alfonso", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-050", "2026-12-03", "Mudanza de personal", "Innova", "", "Jorge Toussaint", "Mobiliario y logística", "Cerrado", ""], ["INC-051", "2026-12-03", "Cambio de de toner 136A", "Presidencia", "Maria", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-052", "2026-12-03", "Instalacion de usuario y activacion de usuario", "Innova", "", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-053", "2026-12-03", "Formateo de Equipo", "Tecnología", "", "Edison Paez", "Redes y cableado", "Cerrado", ""], ["INC-054", "2026-12-03", "Formateo de Equipo (2)", "Tecnología", "", "Edison Paez", "Redes y cableado", "Cerrado", ""], ["INC-055", "2026-12-03", "Asistencia con Impresora Hp M236", "Contadores", "Libi", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-056", "2026-12-03", "Asistencia con wifi en telefono y Laptop", "Innova", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-057", "2026-12-03", "Cableado Estructurado", "Candelaria", "Marlon", "Jonathan Bustamante", "Redes y cableado", "Cerrado", ""], ["INC-058", "2026-12-04", "Agregar acceso directo, en la barra de inicio", "Innova", "", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-059", "2026-12-04", "verificacion de impresoras instaladas", "Compras Internacionales", "", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-060", "2026-12-04", "Verificacion de niveles de tinta impresora", "Orinoco", "Lenismar", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-061", "2026-12-04", "Asistencia con documento compartido", "Compras", "Ambar", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-062", "2026-12-04", "Respaldo de informacion por renuncia de personal", "Araya", "Daina", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-063", "2026-12-04", "Asistencia con documento compartido", "Compras", "Dayana", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-064", "2026-12-04", "verificacion de impresoras instaladas", "Compras Internacionales", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-065", "2026-12-04", "Apoyo a Personal Electrico", "Candelaria", "Marlon", "Jonathan Bustamante", "Mobiliario y logística", "Cerrado", ""], ["INC-066", "2026-12-05", "Verificacion de funcionamiento de monitor", "Compras", "Ambar", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-067", "2026-12-05", "Asistencia con impresión de documento", "Orinoco", "", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-068", "2026-12-05", "configuracion de ip (fija) y desactivacion de firewall", "Presidencia", "Mary", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-069", "2026-12-05", "Problemas con archivos compartidos carpeta local", "Presidencia", "Carla", "Victor Herrera", "Software y archivos", "Cerrado", ""], ["INC-070", "2026-12-05", "Instalacion de Coupler y Faceplate", "Galpón 6", "", "Edison Paez", "Redes y cableado", "Cerrado", ""], ["INC-071", "2026-12-05", "instalacion de coupler y de Rj45", "Galpón 6", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-072", "2026-12-05", "Instalacion  Faceplate", "Galpón 6", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-073", "2026-12-05", "Instalacion de canaleta", "Subdirección", "Gustavo", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-074", "2026-12-05", "Instalacion de RJ45 de Cableado en Rack", "Galpón 6", "", "Edison Paez", "Redes y cableado", "Cerrado", ""], ["INC-075", "2026-12-05", "Instalacion de canaleta", "Subdirección", "Gustavo", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-076", "2026-12-05", "chequeo de puntos de red", "Mary", "", "Cesar Padilla", "Redes y cableado", "Cerrado", ""], ["INC-077", "2026-12-05", "atasco de papel en impresora", "Recursos Humanos", "Alba", "Cesar Padilla", "Impresoras y escáneres", "Cerrado", ""], ["INC-078", "2026-12-07", "Transferencia de archivos HDD Externo (Defectuoso)", "Orinoco", "", "Edison Paez", "Software y archivos", "Cerrado", ""], ["INC-079", "2026-12-07", "RESET DE LOS switchs de ZIAD", "Presidencia", "", "Victor Herrera", "Redes y cableado", "Cerrado", ""], ["INC-080", "2026-12-07", "Instalacion de usuario", "Infraestructura", "Richard", "Edison Paez", "Cuentas y accesos", "Cerrado", ""], ["INC-081", "2026-12-07", "Instalacion de usuario (Camaras)", "Soporte", "Cristian", "Jorge Toussaint", "Cámaras y biométricos", "Cerrado", ""], ["INC-082", "2026-12-07", "Asistencia con verificacion de HUB USB", "Orinoco", "David", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-083", "2026-12-07", "Asistencia instalacion de Usuarios nuevo ingreso", "Infraestructura", "Cesar", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-084", "2026-12-07", "Asistencia instalacion de usuario nuevo ingreso", "Compras", "Julianny", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-085", "2026-12-07", "Instalacion de usuario nuevo ingreso", "Orinoco", "Angie", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-086", "2026-12-07", "Asistencia en recuperacion de PIN", "Infraestructura", "Cesar", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-087", "2026-12-07", "Asistencia con microsoft Edge restablecer aplicación", "Orinoco", "", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-088", "2026-12-07", "Cambio de cable HDMI", "Compras", "Yaribi", "Jhonny Arismendi", "Redes y cableado", "Cerrado", ""], ["INC-089", "2026-12-07", "CONFIGURACION DE CARPETA COMPARTIDA DE CARLA Y ARLENIS", "Presidencia", "CARLA", "Victor Herrera", "Software y archivos", "Cerrado", ""], ["INC-090", "2026-12-07", "Descarga de Computos", "Almacén", "", "Edison Paez", "Mobiliario y logística", "Cerrado", ""], ["INC-091", "2026-12-07", "Descarga de Sillas", "Almacén", "", "Edison Paez", "Mobiliario y logística", "Cerrado", ""], ["INC-092", "2026-12-07", "Revision de impresira (Recarga negro)", "Orinoco", "Lenismar", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-093", "2026-12-07", "Mundanza de equipo", "Dos Caminos", "Reina", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-094", "2026-12-07", "Mudanza de equipo", "Dos Caminos", "Sharbel", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-095", "2026-12-07", "Instalacion de Impresora Epson L5590", "Dos Caminos", "Duvraska", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-096", "2026-12-07", "Instalacion de Swicht Dajua", "Dos Caminos", "Ingenieros", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-097", "2026-12-07", "Instalacion de Autocad", "Dos Caminos", "Douglas", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-098", "2026-12-07", "Instalacion de Equipo", "Dos Caminos", "Naire", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-099", "2026-12-07", "Instalacion de Coupler", "Dos Caminos", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-100", "2026-12-07", "Instalacion de Impresora Compartida Epson L5590", "Dos Caminos", "Robert", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-101", "2026-12-07", "Instalacion de Plotter Hp T650", "Dos Caminos", "Giovanni", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-102", "2026-12-07", "Activacion de Sketchup 2026", "Dos Caminos", "Sharbel", "Isaac Aparicio", "Software y archivos", "Cerrado", ""], ["INC-103", "2026-12-07", "Instalacion de Rj45 Plotter Hp650", "Dos Caminos", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-104", "2026-12-07", "Instalacion de Mouses", "Compras", "", "Jonathan Bustamante", "Equipos y periféricos", "Cerrado", ""], ["INC-105", "2026-12-07", "Configuracion de Impresora Epson L5590", "Compras", "", "Jonathan Bustamante", "Impresoras y escáneres", "Cerrado", ""], ["INC-106", "2026-12-08", "CAMBIO DE HUB PARA AREF", "Bunker", "AREF", "Victor Herrera", "Equipos y periféricos", "Cerrado", ""], ["INC-107", "2026-12-08", "mudanza", "Cristal de Araya", "RAIZA", "Victor Herrera", "Mobiliario y logística", "Cerrado", ""], ["INC-108", "2026-12-08", "Armados de Sillas y Asignacion", "Almacén", "Cesar", "Edison Paez", "Mobiliario y logística", "Cerrado", ""], ["INC-109", "2026-12-08", "Revision de equipo por carpeta perdida", "Araya", "Raiza", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-110", "2026-12-08", "Armado de sillas y asignacion", "Almacén", "", "Jorge Toussaint", "Mobiliario y logística", "Cerrado", ""], ["INC-111", "2026-12-08", "CABLE Y BIOMETRICO NUEVO", "Galpón 7", "", "Victor Herrera", "Cámaras y biométricos", "Cerrado", ""], ["INC-112", "2026-12-08", "CABLE Y BIOMETRICO NUEVO", "Galpón 7", "", "Cesar Padilla", "Cámaras y biométricos", "Cerrado", ""], ["INC-113", "2026-12-08", "CABLE Y BIOMETRICO NUEVO", "Galpón 7", "", "Cristian Hernandez", "Cámaras y biométricos", "Cerrado", ""], ["INC-114", "2026-12-08", "CABLE Y BIOMETRICO NUEVO", "Galpón 7", "", "Jhonny Arismendi", "Cámaras y biométricos", "Cerrado", ""], ["INC-115", "2026-12-08", "CABLE Y BIOMETRICO NUEVO", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-116", "2026-12-08", "Usuario nuevo ingreso", "Ciberseguridad", "Edwar", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-117", "2026-12-08", "Armado de silla y asignacion", "Almacén", "", "Isaac Aparicio", "Mobiliario y logística", "Cerrado", ""], ["INC-118", "2026-12-08", "Instalacion de equipo Nuevo Ingreso", "Ciberseguridad", "Edwar", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-119", "2026-12-08", "Reconexion de puntos de red", "Ciberseguridad", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-120", "2026-12-08", "Revision y reponchado de Coupler", "Ciberseguridad", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-121", "2026-12-08", "Asistencia con teclado, bloqueo de desplazamiento", "Compras", "Ambar", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-122", "2026-12-08", "Revision de Impresora L4250 Por cabezal de tinta negra", "Orinoco", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-123", "2026-12-08", "Biometrico DATA CENTER", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-124", "2026-12-08", "Configuracion de Impresora Epson L5590", "Almacén", "", "Jonathan Bustamante", "Impresoras y escáneres", "Cerrado", ""], ["INC-125", "2026-12-08", "Instalacion de Impresora por Telefono", "Almacén", "", "Jonathan Bustamante", "Impresoras y escáneres", "Cerrado", ""], ["INC-126", "2026-12-08", "Armado de Sillas Presidenciales", "Almacén", "", "Jonathan Bustamante", "Mobiliario y logística", "Cerrado", ""], ["INC-127", "2026-12-08", "cableado e instalación de biometricos", "Galpón 7", "", "Cesar Padilla", "Cámaras y biométricos", "Cerrado", ""], ["INC-128", "2026-12-09", "Asistencia a Biometrico de Recepcion Galpon1", "RRHH", "", "Jhonny Arismendi", "Cámaras y biométricos", "Cerrado", ""], ["INC-129", "2026-12-09", "Revision consumibles (impresoras)", "Yaguara1", "", "Edison Paez", "Impresoras y escáneres", "Cerrado", ""], ["INC-130", "2026-12-09", "Instalacion equipo nuevo ingreso", "Ciberseguridad", "Freddy", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-131", "2026-12-09", "revios de equipos, verificacion de nombres de equipo", "Compras Internacionales", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-132", "2026-12-09", "Carpeta compartida (Captacion)", "RRHH", "", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-133", "2026-12-09", "Carpeta compartida (Captacion)", "RRHH", "", "Edison Paez", "Software y archivos", "Cerrado", ""], ["INC-134", "2026-12-09", "Cambio de toners 215A (Impresora Hp 182)", "Cristal de Araya", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-135", "2026-12-09", "Revision de Nombre de equipos ( Legal)", "Legal", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-136", "2026-12-09", "Revision de Nombre de equipos (RRHH)", "RRHH", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-137", "2026-12-09", "Revision de tintas impresora (RRHH)", "RRHH", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-138", "2026-12-09", "Revision de Nombre de equipos(Contadores)", "Contadores", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-139", "2026-12-09", "Chequeo de Sillas", "Almacén", "Cesar", "Edison Paez", "Mobiliario y logística", "Cerrado", ""], ["INC-140", "2026-12-09", "CAMARA Y CALBEADO", "Galpón 7", "", "Victor Herrera", "Cámaras y biométricos", "Cerrado", ""], ["INC-141", "2026-12-09", "CAMARA Y CABLEADO", "Galpón 7", "", "Jhonny Arismendi", "Cámaras y biométricos", "Cerrado", ""], ["INC-142", "2026-12-09", "CAMARA Y CABLEADO", "Galpón 7", "", "Cristian Hernandez", "Cámaras y biométricos", "Cerrado", ""], ["INC-143", "2026-12-09", "Recarga de tinta Impresora smartank 520", "RRHH", "Alba", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-144", "2026-12-09", "Instalacion y configuracion de IVMS", "RRHH", "", "Jorge Toussaint", "Cámaras y biométricos", "Cerrado", ""], ["INC-145", "2026-12-09", "Instalacion y configuracion de IVMS", "RRHH", "", "Jhonny Arismendi", "Cámaras y biométricos", "Cerrado", ""], ["INC-146", "2026-12-09", "Instalacion y configuracion de IVMS", "RRHH", "", "Edison Paez", "Cámaras y biométricos", "Cerrado", ""], ["INC-147", "2026-12-09", "Instalacion y configuracion de IVMS", "RRHH", "", "Isaac Aparicio", "Cámaras y biométricos", "Cerrado", ""], ["INC-148", "2026-12-09", "Recarga de tinta Impresora smartank 520", "Servicio Médico", "", "Jorge Toussaint", "Impresoras y escáneres", "En proceso", "Pendiente por tinta"], ["INC-149", "2026-12-09", "Camara y cableado", "Galpón 7", "", "Jose Bastidas", "Cámaras y biométricos", "Cerrado", ""], ["INC-150", "2026-12-09", "CAMARA Y CABLEADO", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-151", "2026-12-09", "Camara PTZ 16x", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-152", "2026-12-09", "CAMARA Y CABLEADO", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-153", "2026-12-09", "Configuracion de NVR (Data Center)", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-154", "2026-12-09", "Apoyo a Personal Electrico", "Candelaria", "", "Jonathan Bustamante", "Mobiliario y logística", "Cerrado", ""], ["INC-155", "2026-12-09", "Camara y cableado", "Galpón 7", "", "Cesar Padilla", "Cámaras y biométricos", "Cerrado", ""], ["INC-156", "2026-12-10", "Configuracion de Nombre de usuarios", "Compras", "", "Edison Paez", "Cuentas y accesos", "Cerrado", ""], ["INC-157", "2026-12-10", "Cambio de Mouse computador", "Compras", "", "Edison Paez", "Equipos y periféricos", "Cerrado", ""], ["INC-158", "2026-12-10", "Verificacion de nombres de usuario en los equipos", "Bilos", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-159", "2026-12-10", "Configuracion de scanner y asistencia con documentos", "Presidencia", "Maria", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-160", "2026-12-10", "Configuracion de scanner", "Presidencia", "Abigail", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-161", "2026-12-10", "Asistencia en infraestructura con configuracion de IP", "Infraestructura", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-162", "2026-12-10", "Revision de equipo, se apago de repente", "Bunker", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-163", "2026-12-10", "Revision de Office", "Compras", "Aiskell", "Edison Paez", "Software y archivos", "Cerrado", ""], ["INC-164", "2026-12-10", "Instalacion de camara Varifocal", "Galpón 7", "", "Edixon Pernia", "Cámaras y biométricos", "Cerrado", ""], ["INC-165", "2026-12-10", "Instalacion de Camara Varifocal", "Galpón 7", "", "Jhonny Arismendi", "Cámaras y biométricos", "Cerrado", ""], ["INC-166", "2026-12-10", "Agregar usuario en el biometrico", "Galpón 7", "", "Jose Bastidas", "Cámaras y biométricos", "Cerrado", ""], ["INC-167", "2026-12-10", "Revision de instalacion de aplicación por alerta", "Compras", "Julianny", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-168", "2026-12-10", "Reinicio de cola de impresion", "Bunker", "Khali", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-169", "2026-12-10", "Instalacion de TV Siragon", "Servicio Técnico", "", "Jhonny Arismendi", "Equipos y periféricos", "Cerrado", ""], ["INC-170", "2026-12-10", "Verificacion de nombre de usuarios en los equipos", "Compras", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-171", "2026-12-10", "Instalacion de equipo", "Presidencia", "Dilubina", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-172", "2026-12-10", "Configuracion de impresora y escaner", "Presidencia", "Dilubina", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-173", "2026-12-10", "Instalacion de camara Varifocal", "Galpón 7", "", "Cristian Hernandez", "Cámaras y biométricos", "Cerrado", ""], ["INC-174", "2026-12-10", "Instalacion de televisores", "Servicio Técnico", "Crypchange", "Edixon Pernia", "Equipos y periféricos", "Cerrado", ""], ["INC-175", "2026-12-10", "Reinicio de MFA", "Presidencia", "Dilubina", "Jorge Toussaint", "Cuentas y accesos", "Cerrado", ""], ["INC-176", "2026-12-10", "Revision de equipo y activacion de windows", "Orinoco", "Miguel", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-177", "2026-12-10", "Configuracion de telefono corporativo", "Crypchange", "Dubraska", "Isaac Aparicio", "Equipos y periféricos", "Cerrado", ""], ["INC-178", "2026-12-10", "Asistencia con asignacion de sillas", "Crypchange", "", "Jorge Toussaint", "Mobiliario y logística", "Cerrado", ""], ["INC-179", "2026-12-10", "Inicio de sesion OneDrive", "Innova", "Jerina", "Jorge Toussaint", "Cuentas y accesos", "En proceso", ""], ["INC-180", "2026-12-10", "ARREGLAR LA AP, DESINTALAR E INSTALAR NUEVA VERSION DE AUTODES, AUTOCAD Y REVIT", "Auto Dubai", "", "Victor Herrera", "Software y archivos", "Cerrado", ""], ["INC-181", "2026-12-10", "Configuracion de Impresora Epson L5590", "Innova", "", "Jonathan Bustamante", "Impresoras y escáneres", "Cerrado", ""], ["INC-182", "2026-12-10", "Apoyo de Identificacion de Puntos Electricos", "Recepción", "", "Jonathan Bustamante", "Mobiliario y logística", "Cerrado", ""], ["INC-183", "2026-12-10", "Apoyo de Instalacion de Televisores en Laboratorio", "Almacén", "", "Jonathan Bustamante", "Equipos y periféricos", "Cerrado", ""], ["INC-184", "2026-12-10", "Configuracion y preparación de Desktop", "Presidencia", "Dilubina", "Cesar Padilla", "Equipos y periféricos", "Cerrado", ""], ["INC-185", "2026-12-10", "instalacion de televisores", "Almacén", "", "Cesar Padilla", "Equipos y periféricos", "Cerrado", ""], ["INC-186", "2026-12-11", "Instalacion de impresora y configuracion", "Presidencia", "CARLA Y ARLENE", "Cesar Padilla", "Impresoras y escáneres", "Cerrado", ""], ["INC-187", "2026-12-11", "Intalacion de Mouse", "Presidencia", "DILUBINA", "Cesar Padilla", "Equipos y periféricos", "Cerrado", ""], ["INC-188", "2026-12-10", "configuracion de impresora", "Innova", "YENIRE", "Cesar Padilla", "Impresoras y escáneres", "Cerrado", "Fecha corregida (original: 10/12/2029)"], ["INC-189", "2026-12-11", "Revision de equipo, boton de encendido pegado", "Compras", "", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-190", "2026-12-11", "Recarga de tinta impresora Epson L5590", "Almacén", "", "Isaac Aparicio", "Impresoras y escáneres", "Cerrado", ""], ["INC-191", "2026-12-11", "formateo y configuracion de equipo", "Contadores", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-192", "2026-12-11", "Revision de documento excel", "Araya", "Oruandi", "Jorge Toussaint", "Software y archivos", "Cerrado", ""], ["INC-193", "2026-12-11", "Acceso a NX2", "Bunker", "daniel", "Cesar Padilla", "Cuentas y accesos", "Cerrado", ""], ["INC-194", "2026-12-11", "Cableado en Equipo electrico", "Galpón 6", "", "Edison Paez", "Redes y cableado", "Cerrado", ""], ["INC-195", "2026-12-11", "Asistencio con instalacion de equipo", "Contadores", "Ronald", "Jorge Toussaint", "Redes y cableado", "Cerrado", ""], ["INC-196", "2026-12-11", "Asistencia con verificacion de cargador de laptop", "Compras", "Yasmira", "Jorge Toussaint", "Equipos y periféricos", "Cerrado", ""], ["INC-197", "2026-12-11", "Instalacion de Cable de Red", "Galpón 7", "", "Jonathan Bustamante", "Redes y cableado", "Cerrado", ""], ["INC-198", "2026-12-11", "Verificacion de impresora", "Compras", "Hillary", "Jorge Toussaint", "Impresoras y escáneres", "Cerrado", ""], ["INC-199", "2026-12-11", "Carpeta compartida (Contadores)", "Contadores", "Liby", "Edison Paez", "Software y archivos", "Cerrado", ""], ["INC-200", "2026-12-11", "Carpeta compartida (Contadores)", "Contadores", "Violeta", "Edison Paez", "Software y archivos", "Cerrado", ""], ["INC-201", "2026-12-11", "Desbloqueo de Biometrico", "Crypchange Cámaras", "", "Cristian Hernandez", "Cámaras y biométricos", "Cerrado", ""], ["INC-202", "2026-12-11", "Pruebas de equipos Biometricos", "Crypchange Cámaras", "", "Cristian Hernandez", "Cámaras y biométricos", "Cerrado", ""], ["INC-203", "2026-12-11", "SOLUCIONAR CABLE DE RED, CUPLES, PARA UNA OFICINA CON EQUIPOS INSTALADOS", "Construmarket", "", "Victor Herrera", "Redes y cableado", "Cerrado", ""], ["INC-204", "2026-12-11", "SOLUCIONAR CABLE DE RED, CUPLES, PARA UNA OFICINA CON EQUIPOS INSTALADOS", "Construmarket", "", "Isaac Aparicio", "Redes y cableado", "Cerrado", ""], ["INC-205", "2026-12-11", "COORDINAR EQUIPO PARA UN CABLE DE RED PARA UNA MAQUINA", "Galpón 7", "", "Victor Herrera", "Redes y cableado", "Cerrado", ""], ["INC-206", "2026-12-12", "SE REALIZA LA INSTALACIÓN DE OFFICE 365", "Jaison", "JAISON", "Cesar Padilla", "Software y archivos", "Cerrado", ""]];

  const S = {
    dbUrl: '',
    mode: 'local',
    rows: [],
    cfg: { responsables: DEFAULT_RESP.slice(), categorias: DEFAULT_CATS.slice() },
    view: 'panel',
    shown: 50,
    busy: false,
    pf: { desde: '', hasta: '', resp: '', cat: '' },
    rf: { q: '', estado: '', resp: '', cat: '', dep: '', desde: '', hasta: '' }
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmt(iso) {
    return iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4) : '';
  }
  function toDay(iso) {
    if (!iso) return Math.floor(Date.now() / 864e5);
    var t = Date.parse(iso + 'T00:00:00Z');
    return isNaN(t) ? Math.floor(Date.now() / 864e5) : Math.floor(t / 864e5);
  }
  function fromDay(n) {
    return new Date(n * 864e5).toISOString().slice(0, 10);
  }
  function uniq(a) {
    var seen = {};
    var out = [];
    for (var i = 0; i < a.length; i++) {
      var v = a[i];
      if (v && !seen[v]) { seen[v] = 1; out.push(v); }
    }
    return out.sort(function(x, y) { return x.localeCompare(y, 'es'); });
  }
  function ek(e) {
    return String(e || '').trim().replace(/\s+/g, '-');
  }
  function cleanDbUrl(u) {
    return String(u || '').trim().replace(/\/+$/, '');
  }

  function mapSeedRows() {
    return EXCEL_SEED.map(function(x) {
      return {
        id: String(x[0] || ''),
        fecha: String(x[1] || today()),
        desc: String(x[2] || ''),
        dep: String(x[3] || 'General'),
        usr: String(x[4] || ''),
        resp: String(x[5] || ''),
        cat: String(x[6] || ''),
        estado: ESTADOS.indexOf(x[7]) >= 0 ? x[7] : 'Pendiente',
        obs: String(x[8] || '')
      };
    });
  }

  function lists() {
    var baseResp = (S.cfg && Array.isArray(S.cfg.responsables) && S.cfg.responsables.length) ? S.cfg.responsables : DEFAULT_RESP;
    var baseCats = (S.cfg && Array.isArray(S.cfg.categorias) && S.cfg.categorias.length) ? S.cfg.categorias : DEFAULT_CATS;
    return {
      resp: uniq(baseResp.concat(S.rows.map(function(r) { return r.resp; }))),
      cat: uniq(baseCats.concat(S.rows.map(function(r) { return r.cat; }))),
      dep: uniq(S.rows.map(function(r) { return r.dep; }))
    };
  }

  function setStatus(on, txt) {
    var el = $('#status');
    if (el) el.innerHTML = '<i class="dot' + (on ? ' on' : '') + '"></i><span>' + esc(txt) + '</span>';
  }

  function flash(msg, type) {
    var b = $('#banner');
    if (!b) return;
    var cls = type ? ' ' + type : ' warn';
    b.innerHTML = '<div class="banner' + cls + '"><span>' + esc(msg) + '</span><button type="button" class="btn" style="padding:3px 9px">✕</button></div>';
    var btn = $('button', b);
    if (btn) btn.onclick = function() { b.innerHTML = ''; };
  }

  function updateTabCount() {
    var t = $('.tab[data-v="registro"]');
    if (t) t.textContent = 'Tickets (' + S.rows.length + ')';
  }

  function persistLocal() {
    try {
      localStorage.setItem('it_incidencias_v2', JSON.stringify(S.rows));
      localStorage.setItem('it_incidencias_cfg_v2', JSON.stringify(S.cfg));
    } catch (e) {}
    updateTabCount();
  }

  function loadLocal() {
    var loadedRows = null;
    try {
      var saved = localStorage.getItem('it_incidencias_v2');
      if (saved) {
        var p = JSON.parse(saved);
        if (Array.isArray(p) && p.length > 0) loadedRows = p;
      }
    } catch (e) {}
    S.rows = loadedRows || mapSeedRows();

    try {
      var savedCfg = localStorage.getItem('it_incidencias_cfg_v2');
      if (savedCfg) {
        var pc = JSON.parse(savedCfg);
        if (pc && (Array.isArray(pc.responsables) || Array.isArray(pc.categorias))) {
          S.cfg = {
            responsables: (Array.isArray(pc.responsables) && pc.responsables.length) ? pc.responsables : DEFAULT_RESP.slice(),
            categorias: (Array.isArray(pc.categorias) && pc.categorias.length) ? pc.categorias : DEFAULT_CATS.slice()
          };
        }
      }
    } catch (e) {}
    persistLocal();
  }

  function dbPath(sub) {
    return S.dbUrl + '/' + sub + '.json';
  }

  async function fbGet(sub) {
    var res = await fetch(dbPath(sub) + '?t=' + Date.now());
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  }

  async function fbPut(sub, val) {
    var res = await fetch(dbPath(sub), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(val)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  }

  async function fbDelete(sub) {
    var res = await fetch(dbPath(sub), { method: 'DELETE' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  }

  function normalizeTickets(raw) {
    if (!raw) return [];
    var arr = Array.isArray(raw) ? raw : Object.keys(raw).map(function(k) { return raw[k]; });
    return arr.filter(function(r) { return r && typeof r === 'object' && r.id; }).map(function(r) {
      return {
        id: String(r.id),
        fecha: String(r.fecha || today()),
        desc: String(r.desc || ''),
        dep: String(r.dep || 'General'),
        usr: String(r.usr || ''),
        resp: String(r.resp || ''),
        cat: String(r.cat || ''),
        estado: ESTADOS.indexOf(r.estado) >= 0 ? r.estado : 'Pendiente',
        obs: String(r.obs || '')
      };
    });
  }

  async function fetchFromFirebase(silent) {
    if (!S.dbUrl || S.busy) return;
    if (!silent) setStatus(false, 'Sincronizando con Firebase…');
    try {
      var results = await Promise.all([fbGet('tickets'), fbGet('cfg')]);
      var list = normalizeTickets(results[0]);
      var rawCfg = results[1];

      if (list.length === 0) {
        var seed = mapSeedRows();
        var cfgInit = { responsables: DEFAULT_RESP.slice(), categorias: DEFAULT_CATS.slice() };
        await Promise.all([fbPut('tickets', seed), fbPut('cfg', cfgInit)]);
        S.rows = seed;
        S.cfg = cfgInit;
      } else {
        S.rows = list;
        if (rawCfg && (Array.isArray(rawCfg.responsables) || Array.isArray(rawCfg.categorias))) {
          S.cfg = {
            responsables: (Array.isArray(rawCfg.responsables) && rawCfg.responsables.length) ? rawCfg.responsables : DEFAULT_RESP.slice(),
            categorias: (Array.isArray(rawCfg.categorias) && rawCfg.categorias.length) ? rawCfg.categorias : DEFAULT_CATS.slice()
          };
        }
      }
      S.mode = 'firebase';
      persistLocal();
      setStatus(true, 'FIREBASE · ' + S.rows.length + ' tickets');
      render();
    } catch (err) {
      console.warn('Firebase no disponible o reglas restringidas, usando respaldo local:', err);
      S.mode = 'local';
      setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
      if (!silent) {
        flash('No se pudo conectar a Firebase (' + err.message + '). Revisa las reglas de Realtime Database; los 206 tickets están cargados en modo local.', 'warn');
      }
    }
  }

  function nextId() {
    var maxN = S.rows.reduce(function(m, r) {
      var n = parseInt(String(r.id || '').replace(/\D/g, ''), 10);
      return (!isNaN(n) && n > m) ? n : m;
    }, 0);
    return 'INC-' + String(maxN + 1).padStart(3, '0');
  }

  async function saveRec(id, data) {
    var targetId = id || nextId();
    var fullRec = {
      id: targetId,
      fecha: String(data.fecha || today()),
      desc: String(data.desc || ''),
      dep: String(data.dep || 'General'),
      usr: String(data.usr || ''),
      resp: String(data.resp || ''),
      cat: String(data.cat || ''),
      estado: ESTADOS.indexOf(data.estado) >= 0 ? data.estado : 'Pendiente',
      obs: String(data.obs || '')
    };
    var idx = S.rows.findIndex(function(r) { return r.id === targetId; });
    if (idx >= 0) S.rows[idx] = fullRec;
    else S.rows.push(fullRec);
    persistLocal();
    render();

    if (S.mode === 'firebase' && S.dbUrl) {
      S.busy = true;
      setStatus(false, 'Guardando en Firebase…');
      try {
        await fbPut('tickets/' + encodeURIComponent(targetId), fullRec);
        setStatus(true, 'FIREBASE · ' + S.rows.length + ' tickets');
      } catch (err) {
        console.error(err);
        setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
      } finally {
        S.busy = false;
      }
    }
    return targetId;
  }

  async function setEstado(id, estado) {
    var nextEstado = ESTADOS.indexOf(estado) >= 0 ? estado : 'Pendiente';
    var r = S.rows.find(function(x) { return x.id === id; });
    if (r) r.estado = nextEstado;
    persistLocal();
    if (S.view === 'panel') fillPanel();

    if (S.mode === 'firebase' && S.dbUrl) {
      S.busy = true;
      setStatus(false, 'Actualizando estado…');
      try {
        await fbPut('tickets/' + encodeURIComponent(id) + '/estado', nextEstado);
        setStatus(true, 'FIREBASE · ' + S.rows.length + ' tickets');
      } catch (err) {
        console.error(err);
        setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
      } finally {
        S.busy = false;
      }
    }
  }

  async function deleteRec(id) {
    S.rows = S.rows.filter(function(r) { return r.id !== id; });
    persistLocal();
    render();

    if (S.mode === 'firebase' && S.dbUrl) {
      S.busy = true;
      setStatus(false, 'Eliminando en Firebase…');
      try {
        await fbDelete('tickets/' + encodeURIComponent(id));
        setStatus(true, 'FIREBASE · ' + S.rows.length + ' tickets');
      } catch (err) {
        console.error(err);
        setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
      } finally {
        S.busy = false;
      }
    }
  }

  async function saveCfg(next) {
    S.cfg = next;
    persistLocal();
    render();
    if (S.mode === 'firebase' && S.dbUrl) {
      S.busy = true;
      try {
        await fbPut('cfg', next);
      } catch (err) {
        console.error(err);
      } finally {
        S.busy = false;
      }
    }
  }

  function render() {
    document.querySelectorAll('.tab').forEach(function(t) {
      t.setAttribute('aria-selected', t.dataset.v === S.view ? 'true' : 'false');
    });
    updateTabCount();
    var m = $('#main');
    if (!m) return;
    if (S.view === 'panel') return renderPanel(m);
    if (S.view === 'registro') return renderRegistro(m);
    renderAjustes(m);
  }

  function inRange(r, f) {
    return (!f.desde || r.fecha >= f.desde) && (!f.hasta || r.fecha <= f.hasta);
  }
  function countBy(rows, k) {
    var m = new Map();
    rows.forEach(function(r) {
      var key = r[k] || 'Sin dato';
      m.set(key, (m.get(key) || 0) + 1);
    });
    return m;
  }

  function renderPanel(m) {
    var L = lists();
    m.innerHTML =
      '<section class="filters" id="p-filters">' +
        '<div class="f"><label for="pf-desde">Desde</label><input type="date" id="pf-desde" value="' + esc(S.pf.desde) + '"></div>' +
        '<div class="f"><label for="pf-hasta">Hasta</label><input type="date" id="pf-hasta" value="' + esc(S.pf.hasta) + '"></div>' +
        '<div class="f"><label for="pf-resp">Técnico Responsable</label><select id="pf-resp"><option value="">Todos (' + L.resp.length + ')</option>' + L.resp.map(function(o) { return '<option' + (o === S.pf.resp ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>' +
        '<div class="f"><label for="pf-cat">Categoría</label><select id="pf-cat"><option value="">Todas</option>' + L.cat.map(function(o) { return '<option' + (o === S.pf.cat ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>' +
        '<button type="button" class="btn" id="pf-clear">Limpiar filtros</button>' +
        '<span style="flex:1"></span>' +
        '<button type="button" class="btn pri" id="p-new">+ Nuevo Ticket</button>' +
      '</section>' +
      '<div id="p-body"></div>';

    $('#pf-desde').oninput = function(e) { S.pf.desde = e.target.value; fillPanel(); };
    $('#pf-hasta').oninput = function(e) { S.pf.hasta = e.target.value; fillPanel(); };
    $('#pf-resp').onchange = function(e) { S.pf.resp = e.target.value; fillPanel(); };
    $('#pf-cat').onchange = function(e) { S.pf.cat = e.target.value; fillPanel(); };
    $('#pf-clear').onclick = function() { S.pf = { desde: '', hasta: '', resp: '', cat: '' }; renderPanel(m); };
    $('#p-new').onclick = function() { openForm(null); };
    fillPanel();
  }

  function hbars(entries, colors) {
    if (!entries.length) return '<div class="empty">Sin registros para este filtro.</div>';
    var mx = Math.max.apply(null, [1].concat(entries.map(function(e) { return e.vals[0] + e.vals[1]; })));
    return '<div class="bars">' + entries.map(function(e) {
      var tot = e.vals[0] + e.vals[1];
      return '<div class="bar"><span class="l" title="' + esc(e.label) + '">' + esc(e.label) + '</span>' +
        '<span class="t">' + e.vals.map(function(v, i) { return v ? '<i style="width:' + (v / mx * 100) + '%;background:' + colors[i] + '" title="' + v + '"></i>' : ''; }).join('') + '</span>' +
        '<span class="n">' + tot + '</span></div>';
    }).join('') + '</div>';
  }

  function trendSvg(rows, endIso) {
    var N = 18, end = toDay(endIso), days = [];
    for (var i = 0; i < N; i++) days.push(end - N + 1 + i);
    var c = new Map();
    rows.forEach(function(r) { var k = toDay(r.fecha); c.set(k, (c.get(k) || 0) + 1); });
    var vals = days.map(function(d) { return c.get(d) || 0; });
    var mx = Math.max.apply(null, [4].concat(vals));
    var top = Math.ceil(mx / 4) * 4;
    var W = 760, H = 200, pl = 32, pb = 24, pt = 18, bw = (W - pl) / N;
    var s = '<svg class="trend" viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto">';
    for (var g = 0; g <= 4; g++) {
      var y = pt + (H - pt - pb) * (1 - g / 4);
      s += '<line x1="' + pl + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3,3"/>' +
           '<text x="' + (pl - 6) + '" y="' + (y + 3) + '" text-anchor="end">' + Math.round(top * g / 4) + '</text>';
    }
    vals.forEach(function(v, idx) {
      var h = (H - pt - pb) * v / top, x = pl + idx * bw + bw * 0.2, y2 = H - pb - h, dt = fromDay(days[idx]);
      if (v) {
        s += '<rect x="' + x + '" y="' + y2 + '" width="' + (bw * 0.6) + '" height="' + h + '" rx="3" fill="var(--accent)"><title>' + fmt(dt) + ': ' + v + ' tickets</title></rect>' +
             '<text class="v" x="' + (x + bw * 0.3) + '" y="' + (y2 - 5) + '" text-anchor="middle">' + v + '</text>';
      }
      if (idx % 2 === 0 || idx === N - 1) {
        s += '<text x="' + (x + bw * 0.3) + '" y="' + (H - 7) + '" text-anchor="middle">' + dt.slice(8, 10) + '/' + dt.slice(5, 7) + '</text>';
      }
    });
    return s + '</svg>';
  }

  function fillPanel() {
    var body = $('#p-body');
    if (!body) return;
    var f = S.pf;
    var rows = S.rows.filter(function(r) {
      return inRange(r, f) && (!f.resp || r.resp === f.resp) && (!f.cat || r.cat === f.cat);
    });
    var tot = rows.length;
    var cer = rows.filter(function(r) { return r.estado === 'Cerrado'; }).length;
    var enp = rows.filter(function(r) { return r.estado === 'En proceso'; }).length;
    var pen = rows.filter(function(r) { return r.estado === 'Pendiente'; }).length;
    var allDates = S.rows.map(function(r) { return r.fecha; }).filter(Boolean).sort();
    var mn = allDates[0] || today(), mxd = allDates[allDates.length - 1] || today();
    var a = Math.max(toDay(f.desde || mn), toDay(mn));
    var b = Math.min(toDay(f.hasta || mxd), toDay(mxd));
    var dias = Math.max(1, b - a + 1);
    var pct = function(n) { return tot ? (Math.round(n / tot * 1000) / 10) + '%' : '0%'; };
    var kp = function(t, v, sub, col) {
      return '<div class="kpi" style="--k:' + col + '"><small>' + t + '</small><b>' + v + '</b><em>' + sub + '</em></div>';
    };

    var open = rows.filter(function(r) { return r.estado !== 'Cerrado'; }).sort(function(x, y) { return x.fecha.localeCompare(y.fecha); });
    var hoy = toDay(today());
    var openHtml = open.length ? open.map(function(r) {
      var d = Math.max(0, hoy - toDay(r.fecha));
      return '<div class="open-row">' +
        '<span class="mono-id">' + esc(r.id) + '</span>' +
        '<div><strong>' + esc(r.desc) + '</strong>' + (r.obs ? ' <span class="badge-tag">' + esc(r.obs) + '</span>' : '') +
        '<div class="d">' + esc(r.dep) + (r.usr ? ' (' + esc(r.usr) + ')' : '') + ' · ' + esc(r.resp) + ' · ' + fmt(r.fecha) + '</div></div>' +
        '<div style="text-align:right"><span class="pill ' + ek(r.estado) + '">' + esc(r.estado) + '</span><div class="age' + (d > 3 ? ' old' : '') + '">' + d + (d === 1 ? ' día' : ' días') + '</div></div>' +
      '</div>';
    }).join('') : '<div class="empty"><b>Sin tickets pendientes</b>Todos los casos del filtro están cerrados.</div>';

    var grp = function(k, n) {
      return Array.from(countBy(rows, k).keys()).map(function(label) {
        return {
          label: label,
          vals: [
            rows.filter(function(r) { return (r[k] || 'Sin dato') === label && r.estado === 'Cerrado'; }).length,
            rows.filter(function(r) { return (r[k] || 'Sin dato') === label && r.estado !== 'Cerrado'; }).length
          ]
        };
      }).sort(function(x, y) { return (y.vals[0] + y.vals[1]) - (x.vals[0] + x.vals[1]); }).slice(0, n);
    };

    var leg = '<div class="legend"><span><i style="background:var(--ok)"></i>Cerradas</span><span><i style="background:var(--warn)"></i>Abiertas / En proceso</span></div>';

    body.innerHTML =
      '<div class="kpis">' +
        kp('Total Tickets', tot, 'rango seleccionado', 'var(--accent)') +
        kp('Cerradas', cer, pct(cer) + ' completadas', 'var(--ok)') +
        kp('En Proceso', enp, pct(enp) + ' en ejecución', 'var(--warn)') +
        kp('Pendientes', pen, pct(pen) + ' en cola', 'var(--bad)') +
        kp('Tasa Resolución', pct(cer), 'eficiencia operativa', 'var(--indigo)') +
        kp('Promedio Diario', (tot / dias).toFixed(1), 'tickets / día', 'var(--muted)') +
      '</div>' +
      '<div class="grid2">' +
        '<section class="card"><h2>Cola de Atención Prioritaria <span class="badge-tag">' + open.length + ' activas</span></h2>' + openHtml + '</section>' +
        '<section class="card"><h2>Carga por Técnico Responsable <span class="badge-tag">' + new Set(rows.map(function(r) { return r.resp; }).filter(Boolean)).size + ' técnicos</span></h2>' + leg + hbars(grp('resp', 12), ['var(--ok)', 'var(--warn)']) + '</section>' +
      '</div>' +
      '<section class="card" style="margin-bottom:14px"><h2>Actividad Diaria de Soporte <span class="badge-tag">Hasta ' + fmt(fromDay(b)) + '</span></h2>' + trendSvg(rows, fromDay(b)) + '</section>' +
      '<div class="grid2">' +
        '<section class="card"><h2>Incidencias por Categoría</h2>' + leg + hbars(grp('cat', 10), ['var(--ok)', 'var(--warn)']) + '</section>' +
        '<section class="card"><h2>Top 10 Departamentos / Áreas</h2>' + leg + hbars(grp('dep', 10), ['var(--ok)', 'var(--warn)']) + '</section>' +
      '</div>';
  }

  function filteredRegistro() {
    var f = S.rf, q = f.q.trim().toLowerCase();
    return S.rows.filter(function(r) {
      return inRange(r, f) &&
        (!f.estado || r.estado === f.estado) &&
        (!f.resp || r.resp === f.resp) &&
        (!f.cat || r.cat === f.cat) &&
        (!f.dep || r.dep === f.dep) &&
        (!q || [r.id, r.desc, r.dep, r.usr, r.resp, r.cat, r.obs].some(function(x) {
          return String(x || '').toLowerCase().indexOf(q) >= 0;
        }));
    }).sort(function(x, y) {
      return y.fecha.localeCompare(x.fecha) || y.id.localeCompare(x.id);
    });
  }

  function renderRegistro(m) {
    var L = lists();
    m.innerHTML =
      '<section class="filters">' +
        '<div class="f" style="flex:1 1 220px"><label for="rf-q">Búsqueda rápida</label><input id="rf-q" type="search" value="' + esc(S.rf.q) + '" placeholder="ID, descripción, usuario, equipo…"></div>' +
        '<div class="f"><label for="rf-estado">Estado</label><select id="rf-estado"><option value="">Todos</option>' + ESTADOS.map(function(o) { return '<option' + (o === S.rf.estado ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></div>' +
        '<div class="f"><label for="rf-resp">Responsable</label><select id="rf-resp"><option value="">Todos</option>' + L.resp.map(function(o) { return '<option' + (o === S.rf.resp ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>' +
        '<div class="f"><label for="rf-cat">Categoría</label><select id="rf-cat"><option value="">Todas</option>' + L.cat.map(function(o) { return '<option' + (o === S.rf.cat ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>' +
        '<div class="f"><label for="rf-dep">Departamento</label><select id="rf-dep"><option value="">Todos</option>' + L.dep.map(function(o) { return '<option' + (o === S.rf.dep ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>' +
        '<button type="button" class="btn" id="rf-clear">Limpiar</button>' +
        '<button type="button" class="btn" id="r-csv">⬇ Exportar CSV</button>' +
        '<button type="button" class="btn pri" id="r-new">+ Nuevo Ticket</button>' +
      '</section>' +
      '<div id="r-body"></div>';

    $('#rf-q').oninput = function(e) { S.rf.q = e.target.value; S.shown = 50; fillRegistro(); };
    ['estado', 'resp', 'cat', 'dep'].forEach(function(k) {
      $('#rf-' + k).onchange = function(e) { S.rf[k] = e.target.value; S.shown = 50; fillRegistro(); };
    });
    $('#rf-clear').onclick = function() { S.rf = { q: '', estado: '', resp: '', cat: '', dep: '', desde: '', hasta: '' }; renderRegistro(m); };
    $('#r-csv').onclick = exportCsv;
    $('#r-new').onclick = function() { openForm(null); };
    fillRegistro();
  }

  function fillRegistro() {
    var body = $('#r-body');
    if (!body) return;
    var rows = filteredRegistro();
    if (!rows.length) {
      body.innerHTML = '<div class="card empty"><b>Sin incidencias encontradas</b>Ajusta los filtros de búsqueda para ver resultados.</div>';
      return;
    }
    body.innerHTML =
      '<p class="count">Mostrando ' + Math.min(S.shown, rows.length) + ' de ' + rows.length + ' incidencias · ordenadas por fecha reciente</p>' +
      '<div class="card list-card">' +
        '<div class="rec h"><span>Ticket / Fecha</span><span>Descripción</span><span>Área / Usuario</span><span>Responsable</span><span>Categoría</span><span>Estado</span><span></span></div>' +
        rows.slice(0, S.shown).map(function(r) {
          return '<div class="rec" data-id="' + esc(r.id) + '">' +
            '<div class="id"><span class="mono-id">' + esc(r.id) + '</span><span>' + fmt(r.fecha) + '</span></div>' +
            '<div class="desc">' + esc(r.desc) + (r.obs ? '<small>Obs: ' + esc(r.obs) + '</small>' : '') + '</div>' +
            '<div class="c">' + esc(r.dep) + (r.usr ? '<small>👤 ' + esc(r.usr) + '</small>' : '') + '</div>' +
            '<div class="c">' + esc(r.resp) + '</div>' +
            '<div class="c"><span class="badge-tag">' + esc(r.cat) + '</span></div>' +
            '<div class="est-c"><select class="est ' + ek(r.estado) + '">' + ESTADOS.map(function(e) { return '<option value="' + e + '"' + (e === r.estado ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select></div>' +
            '<div class="ed"><button type="button" class="iconbtn" title="Editar ticket">✎</button></div>' +
          '</div>';
        }).join('') +
        (rows.length > S.shown ? '<div class="more"><button type="button" class="btn" id="r-more">Cargar más (' + (rows.length - S.shown) + ' restantes)</button></div>' : '') +
      '</div>';

    body.querySelectorAll('.rec[data-id]').forEach(function(el) {
      var id = el.dataset.id;
      var sel = $('select.est', el);
      var btn = $('.iconbtn', el);
      if (sel) {
        sel.onchange = function() {
          sel.className = 'est ' + ek(sel.value);
          setEstado(id, sel.value);
        };
      }
      if (btn) {
        btn.onclick = function() {
          var found = S.rows.find(function(r) { return r.id === id; });
          if (found) openForm(found);
        };
      }
    });
    var mo = $('#r-more');
    if (mo) mo.onclick = function() { S.shown += 60; fillRegistro(); };
  }

  function exportCsv() {
    var rows = filteredRegistro();
    var q = function(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var csv = '\uFEFF' + ['ID', 'Fecha', 'Descripción', 'Departamento', 'Usuario', 'Responsable', 'Categoría', 'Estado', 'Observaciones'].join(',') + '\r\n' +
      rows.map(function(r) { return [r.id, fmt(r.fecha), r.desc, r.dep, r.usr, r.resp, r.cat, r.estado, r.obs].map(q).join(','); }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'incidencias-it-' + today() + '.csv';
    a.click();
  }

  function openForm(rec) {
    var L = lists(), isNew = !rec;
    var r = rec || { fecha: today(), desc: '', dep: '', usr: '', resp: L.resp[0] || '', cat: L.cat[0] || '', estado: 'Pendiente', obs: '' };
    var opt = function(a, v, ph) {
      return '<option value="">' + ph + '</option>' + a.map(function(x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('');
    };
    var host = $('#modalHost');
    host.innerHTML =
      '<div class="scrim" id="scrim">' +
        '<form class="modal" id="form" novalidate>' +
          '<h2>' + (isNew ? 'Registrar Nueva Incidencia (' + nextId() + ')' : 'Editar Ticket ' + esc(rec.id)) + '</h2>' +
          '<div class="fgrid">' +
            '<div class="fld"><label>Fecha</label><input type="date" id="m-fecha" value="' + esc(r.fecha) + '" required></div>' +
            '<div class="fld"><label>Estado</label><select id="m-estado">' + ESTADOS.map(function(e) { return '<option value="' + e + '"' + (e === r.estado ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select></div>' +
            '<div class="fld w"><label>Descripción de la incidencia</label><textarea id="m-desc" required placeholder="Ej. Configuración de impresora Epson L5590 en red…">' + esc(r.desc) + '</textarea></div>' +
            '<div class="fld"><label>Departamento / Área</label><input id="m-dep" list="dl-dep" value="' + esc(r.dep) + '"><datalist id="dl-dep">' + L.dep.map(function(d) { return '<option value="' + esc(d) + '">'; }).join('') + '</datalist></div>' +
            '<div class="fld"><label>Usuario solicitante</label><input id="m-usr" value="' + esc(r.usr) + '"></div>' +
            '<div class="fld"><label>Técnico Responsable</label><select id="m-resp">' + opt(L.resp, r.resp, 'Seleccionar técnico…') + '</select></div>' +
            '<div class="fld"><label>Categoría</label><select id="m-cat">' + opt(L.cat, r.cat, 'Seleccionar categoría…') + '</select></div>' +
            '<div class="fld w"><label>Observaciones / Notas técnicas</label><input id="m-obs" value="' + esc(r.obs) + '"></div>' +
          '</div>' +
          '<div class="err" id="m-err"></div>' +
          '<div class="acts">' +
            (isNew ? '' : '<button type="button" class="btn bad" id="m-del">Eliminar</button>') +
            '<span class="sp"></span>' +
            '<button type="button" class="btn" id="m-cancel">Cancelar</button>' +
            '<button type="submit" class="btn pri" id="m-save">Guardar Ticket</button>' +
          '</div>' +
        '</form>' +
      '</div>';

    var close = function() { host.innerHTML = ''; };
    $('#scrim').onmousedown = function(e) { if (e.target.id === 'scrim') close(); };
    $('#m-cancel').onclick = close;
    if (!isNew) {
      var armed = false;
      $('#m-del').onclick = async function() {
        if (!armed) { armed = true; $('#m-del').textContent = 'Confirmar eliminación'; return; }
        await deleteRec(rec.id);
        close();
        flash('Ticket ' + rec.id + ' eliminado.', 'info');
      };
    }
    $('#form').onsubmit = async function(e) {
      e.preventDefault();
      var v = function(id) { return $('#m-' + id).value.trim(); };
      var err = $('#m-err');
      if (!v('desc')) { err.textContent = 'Ingresa la descripción del ticket.'; return; }
      if (!v('resp')) { err.textContent = 'Selecciona el técnico responsable.'; return; }
      if (!v('cat')) { err.textContent = 'Selecciona una categoría.'; return; }
      var data = {
        fecha: v('fecha') || today(),
        desc: v('desc'),
        dep: v('dep') || 'General',
        usr: v('usr'),
        resp: v('resp'),
        cat: v('cat'),
        estado: v('estado'),
        obs: v('obs')
      };
      var savedId = await saveRec(rec ? rec.id : null, data);
      close();
      flash((isNew ? 'Ticket registrado: ' : 'Ticket actualizado: ') + savedId, 'info');
    };
  }

  function renderAjustes(m) {
    var L = lists();
    var block = function(key, title, items) {
      return '<section class="card">' +
        '<h2>' + title + ' <span class="badge-tag">' + items.length + '</span></h2>' +
        '<div class="chips">' + items.map(function(x) { return '<span class="chip">' + esc(x) + '<button type="button" data-k="' + key + '" data-v="' + esc(x) + '" title="Quitar">×</button></span>'; }).join('') + '</div>' +
        '<form class="addrow" data-k="' + key + '"><input placeholder="Agregar nuevo elemento…"><button type="submit" class="btn pri">Agregar</button></form>' +
      '</section>';
    };

    m.innerHTML =
      '<section class="card" style="margin-bottom:14px">' +
        '<h2>Conexión Compartida con Firebase <span class="badge-tag">' + (S.mode === 'firebase' ? 'CONECTADO' : 'MODO LOCAL') + '</span></h2>' +
        '<p style="color:var(--muted);margin:0 0 10px">URL de tu Firebase Realtime Database para compartir los tickets con todo el equipo.</p>' +
        '<div class="addrow">' +
          '<input id="inp-fb-url" value="' + esc(S.dbUrl) + '" placeholder="https://incidencias-a0120-default-rtdb.firebaseio.com">' +
          '<button type="button" class="btn pri" id="btn-save-url">Conectar</button>' +
        '</div>' +
      '</section>' +
      '<div class="grid2">' +
        block('responsables', 'Equipo Técnico (Responsables)', L.resp) +
        block('categorias', 'Categorías de Soporte IT', L.cat) +
      '</div>' +
      '<div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">' +
        '<div><strong>Restaurar base inicial del Excel</strong><div style="color:var(--muted);font-size:12.5px">Recarga los 206 registros originales en la base activa</div></div>' +
        '<button type="button" class="btn" id="btn-reset-excel">↻ Restaurar 206 tickets del Excel</button>' +
      '</div>';

    $('#btn-save-url').onclick = async function() {
      var url = cleanDbUrl($('#inp-fb-url').value);
      try { localStorage.setItem('it_fb_url', url); } catch (e) {}
      S.dbUrl = url;
      if (url) {
        await fetchFromFirebase(false);
        if (S.mode === 'firebase') flash('Conectado a Firebase correctamente.', 'info');
      } else {
        S.mode = 'local';
        setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
        render();
      }
    };

    m.querySelectorAll('.chip button').forEach(function(b) {
      b.onclick = function() {
        var k = b.dataset.k;
        var cur = (S.cfg[k] || (k === 'responsables' ? L.resp : L.cat)).filter(function(x) { return x !== b.dataset.v; });
        var nextCfg = {
          responsables: k === 'responsables' ? cur : (S.cfg.responsables || DEFAULT_RESP.slice()),
          categorias: k === 'categorias' ? cur : (S.cfg.categorias || DEFAULT_CATS.slice())
        };
        saveCfg(nextCfg);
      };
    });

    m.querySelectorAll('.addrow[data-k]').forEach(function(f) {
      f.onsubmit = function(e) {
        e.preventDefault();
        var k = f.dataset.k, inp = $('input', f), v = inp.value.trim();
        if (!v) return;
        var cur = (S.cfg[k] || (k === 'responsables' ? L.resp : L.cat)).slice();
        if (cur.indexOf(v) < 0) {
          cur.push(v);
          saveCfg({
            responsables: k === 'responsables' ? cur : (S.cfg.responsables || DEFAULT_RESP.slice()),
            categorias: k === 'categorias' ? cur : (S.cfg.categorias || DEFAULT_CATS.slice())
          });
        }
        inp.value = '';
      };
    });

    $('#btn-reset-excel').onclick = async function() {
      var seed = mapSeedRows();
      var cfgInit = { responsables: DEFAULT_RESP.slice(), categorias: DEFAULT_CATS.slice() };
      S.rows = seed;
      S.cfg = cfgInit;
      persistLocal();
      render();
      if (S.mode === 'firebase' && S.dbUrl) {
        setStatus(false, 'Restaurando 206 tickets en Firebase…');
        try {
          await Promise.all([fbPut('tickets', seed), fbPut('cfg', cfgInit)]);
          setStatus(true, 'FIREBASE · ' + S.rows.length + ' tickets');
        } catch (err) {
          console.error(err);
          setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
        }
      }
      flash('Base de datos restaurada con las 206 incidencias del Excel.', 'info');
    };
  }

  document.querySelectorAll('.tab').forEach(function(t) {
    t.onclick = function() { S.view = t.dataset.v; render(); };
  });

  var btnSync = $('#btn-sync');
  if (btnSync) {
    btnSync.onclick = function() {
      if (S.dbUrl) fetchFromFirebase(false);
      else flash('Configura la URL de Firebase primero para sincronizar en red.', 'warn');
    };
  }

  var btnTheme = $('#btn-theme');
  if (btnTheme) {
    btnTheme.onclick = function() {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      btnTheme.textContent = next === 'light' ? '🌙' : '☀️';
    };
  }

  var btnShare = $('#btn-share');
  if (btnShare) {
    btnShare.onclick = async function() {
      try {
        await navigator.clipboard.writeText(window.location.href);
        flash('Enlace copiado al portapapeles. Compártelo con tu equipo de trabajo.', 'info');
      } catch (e) {
        flash('Copia la URL de la barra de direcciones para compartirla con tu equipo.', 'info');
      }
    };
  }

  function boot() {
    var savedUrl = '';
    try { savedUrl = cleanDbUrl(localStorage.getItem('it_fb_url') || ''); } catch (e) {}
    var cfgUrl = cleanDbUrl(window.__firebase_db_url || '');
    S.dbUrl = cfgUrl || savedUrl;

    loadLocal();
    setStatus(true, 'LOCAL · ' + S.rows.length + ' tickets');
    render();

    if (S.dbUrl) {
      fetchFromFirebase(true);
      setInterval(function() {
        if (!$('#modalHost').innerHTML) fetchFromFirebase(true);
      }, 15000);
    }
  }

  boot();
})();
