/*
 * Language switching for the Spendly FitFlow web pages.
 *
 * English lives in the HTML itself, so a visitor with JavaScript disabled — or a crawler — still
 * gets a complete, readable privacy policy. This file only *replaces* text when another language is
 * chosen, from `?lang=de` or the picker.
 *
 * Every translatable element carries `data-i18n="key"`; the dictionary below is keyed the same way.
 * Shared chrome (nav, footer, contact) is defined once for all pages.
 */
(function () {
  "use strict";

  var LANGUAGES = [
    { code: "en", label: "English" },
    { code: "de", label: "Deutsch" },
    { code: "fr", label: "Français" },
    { code: "es", label: "Español" }
  ];

  var STRINGS = {

    /* ---------------------------------------------------------------- shared chrome */
    "nav.privacy":      { de: "Datenschutz", fr: "Confidentialité", es: "Privacidad" },
    "nav.support":      { de: "Hilfe", fr: "Assistance", es: "Ayuda" },
    "nav.insights":     { de: "So funktionieren Einblicke", fr: "Comment marchent les aperçus", es: "Cómo funcionan los análisis" },
    "lang.label":       { de: "Sprache", fr: "Langue", es: "Idioma" },
    "footer.note": {
      de: "Nährwerte und Kalorienschätzungen sind Schätzungen und keine medizinische Beratung.",
      fr: "Les valeurs nutritionnelles et les estimations caloriques sont des estimations, pas un avis médical.",
      es: "Los valores nutricionales y las estimaciones de calorías son estimaciones, no consejo médico."
    },

    /* ---------------------------------------------------------------- privacy page */
    "priv.title":       { de: "Datenschutzerklärung", fr: "Politique de confidentialité", es: "Política de privacidad" },
    "priv.subtitle": {
      de: "Gültig ab 20. November 2026 · Gilt für Spendly FitFlow für iPhone und iPad",
      fr: "En vigueur le 20 novembre 2026 · S'applique à Spendly FitFlow pour iPhone et iPad",
      es: "Vigente desde el 20 de noviembre de 2026 · Se aplica a Spendly FitFlow para iPhone y iPad"
    },
    "priv.short.label": { de: "Die Kurzfassung.", fr: "En bref.", es: "En resumen." },
    "priv.short.body": {
      de: "Spendly FitFlow hat kein Konto, keine Anmeldung, keinen Server und keine Analyse. Deine Mahlzeiten, Läufe, Nächte, Fotos und Sprachnotizen liegen in einer einzigen Datenbankdatei im eigenen Speicher der App auf deinem Gerät. Nichts wird hochgeladen, weil die App gar keinen Ort dafür hat.",
      fr: "Spendly FitFlow n'a ni compte, ni connexion, ni serveur, ni analyse. Vos repas, courses, nuits, photos et notes vocales tiennent dans un seul fichier de base de données, dans le stockage propre de l'app sur votre appareil. Rien n'est envoyé, car l'app n'a nulle part où l'envoyer.",
      es: "Spendly FitFlow no tiene cuenta, ni inicio de sesión, ni servidor, ni analítica. Tus comidas, carreras, noches, fotos y notas de voz viven en un único archivo de base de datos dentro del almacenamiento propio de la app en tu dispositivo. Nada se sube, porque la app no tiene dónde subirlo."
    },
    "priv.short.note": {
      de: "Wir können deine Daten nicht sehen. Es gibt kein Backend, von dem aus man sie sehen könnte, und kein Konto, das sie mit dir verbinden würde.",
      fr: "Nous ne pouvons pas voir vos données. Il n'existe aucun serveur d'où les voir, et aucun compte qui les relierait à vous.",
      es: "No podemos ver tus datos. No hay ningún servidor desde el que verlos ni ninguna cuenta que los vincule a ti."
    },

    "priv.s1.title":    { de: "Was gespeichert wird, und wo", fr: "Ce qui est stocké, et où", es: "Qué se guarda y dónde" },
    "priv.s1.intro": {
      de: "Alles, was die App erfasst, bleibt auf dem Gerät, im eigenen Container der App:",
      fr: "Tout ce que l'app enregistre reste sur l'appareil, dans le conteneur de l'app :",
      es: "Todo lo que la app registra se queda en el dispositivo, en el contenedor propio de la app:"
    },
    "priv.s1.th1":      { de: "Was", fr: "Quoi", es: "Qué" },
    "priv.s1.th2":      { de: "Wo", fr: "Où", es: "Dónde" },
    "priv.s1.r1a":      { de: "Mahlzeiten, Lebensmittel, Läufe, Strecken, Nächte, Wiegungen, deine persönlichen Ziele", fr: "Repas, aliments, courses, parcours, nuits, pesées, vos objectifs personnels", es: "Comidas, alimentos, carreras, rutas, noches, pesajes y tus objetivos personales" },
    "priv.s1.r1b":      { de: "Eine SQLite-Datenbankdatei im Application-Support-Ordner der App", fr: "Un fichier de base de données SQLite dans le dossier Application Support de l'app", es: "Un archivo de base de datos SQLite en la carpeta Application Support de la app" },
    "priv.s1.r2a":      { de: "Mahlzeitenfotos, Sprachnotizen, Diagnosetext", fr: "Photos de repas, notes vocales, texte de diagnostic", es: "Fotos de comidas, notas de voz, texto de diagnóstico" },
    "priv.s1.r2b":      { de: "<code>Documents/FitFlow</code> — in der Dateien-App sichtbar, damit du an deine eigenen Dateien kommst", fr: "<code>Documents/FitFlow</code> — visible dans Fichiers, pour que vous accédiez à vos propres fichiers", es: "<code>Documents/FitFlow</code>: visible en Archivos, para que llegues a tus propios archivos" },
    "priv.s1.r3a":      { de: "Einstellungen (Sprache, Erinnerungen, ob die Einführung abgeschlossen ist)", fr: "Préférences (langue, rappels, introduction terminée ou non)", es: "Preferencias (idioma, recordatorios, si la introducción está completada)" },
    "priv.s1.r3b":      { de: "iOS UserDefaults, auf dem Gerät", fr: "UserDefaults d'iOS, sur l'appareil", es: "UserDefaults de iOS, en el dispositivo" },
    "priv.s1.r4a":      { de: "Was die Widgets auf dem Home-Bildschirm zeigen: Start-/Stopp-Zeitstempel einer Nacht, die heutige Kaloriensumme und in welcher Phase ein Lauf ist", fr: "Ce que les widgets de l'écran d'accueil affichent : les horodatages Début/Arrêt d'une nuit, le total calorique du jour et la phase d'une course", es: "Lo que muestran los widgets de la pantalla de inicio: las marcas de Inicio/Parada de una noche, el total de calorías de hoy y en qué fase está una carrera" },
    "priv.s1.r4b":      { de: "Ein gemeinsamer UserDefaults-Container, den nur die App und ihre eigenen Widgets lesen können. Die Widgets öffnen die Datenbank nie.", fr: "Un conteneur UserDefaults partagé, lisible uniquement par l'app et ses propres widgets. Les widgets n'ouvrent jamais la base de données.", es: "Un contenedor UserDefaults compartido, legible solo por la app y sus propios widgets. Los widgets nunca abren la base de datos." },
    "priv.s1.outro": {
      de: "Nichts davon verlässt das Gerät. Die App stellt aus eigener Kraft keine Netzwerkanfrage — es gibt keinen Code in ihr, der eine Verbindung zu einem Server öffnet.",
      fr: "Rien de tout cela ne quitte l'appareil. L'app n'effectue d'elle-même aucune requête réseau : aucun code en elle n'ouvre de connexion à un serveur.",
      es: "Nada de esto sale del dispositivo. La app no hace ninguna petición de red por sí misma: no hay código en ella que abra una conexión a un servidor."
    },

    "priv.s2.title":    { de: "Berechtigungen und wofür jede gebraucht wird", fr: "Autorisations, et pourquoi chacune est demandée", es: "Permisos y para qué se pide cada uno" },
    "priv.s2.loc.t":    { de: "Standort (auch im Hintergrund, während der Nutzung).", fr: "Localisation (y compris en arrière-plan, pendant l'utilisation).", es: "Ubicación (también en segundo plano, durante el uso)." },
    "priv.s2.loc.b":    { de: "Nur während du einen Lauf aufzeichnest, um die Strecke zu zeichnen und Distanz, Tempo und Höhenmeter zu berechnen. Die Aufzeichnung läuft bei gesperrtem Bildschirm weiter, damit ein Lauf nicht abbricht. Zu keiner anderen Zeit und niemals irgendwohin gesendet.", fr: "Uniquement pendant l'enregistrement d'une course, pour tracer le parcours et calculer distance, allure et dénivelé. L'enregistrement continue écran verrouillé pour ne pas couper une course. À aucun autre moment, et jamais envoyé nulle part.", es: "Solo mientras grabas una carrera, para dibujar la ruta y calcular distancia, ritmo y desnivel. Sigue grabando con la pantalla bloqueada para no cortar la carrera. Nunca en otro momento y nunca se envía a ningún sitio." },
    "priv.s2.motion.t": { de: "Bewegung &amp; Fitness – Barometer, Aktivitätstyp, Schlafbeginn und Aufwachzeit.", fr: "Mouvement et forme – baromètre, type d'activité, heure du coucher et de réveil.", es: "Movimiento y forma física: barómetro, tipo de actividad, hora de acostarse y de despertar." },
    "priv.s2.motion.b": { de: "Der Barometer misst die Höhe, während ein Lauf aufgezeichnet wird; er ist deutlich ruhiger als die GPS-Höhe, und erst beide zusammen machen Höhenmeter ehrlich. Der Aktivitätstyp sagt iOS, dass die Ortungssitzung ein Training ist und nicht gedrosselt werden darf. Beide Werte bleiben auf dem Gerät und werden niemals gesendet. Wenn du zustimmst, wird der Aktivitätsverlauf nur bei geöffneter App gelesen – im eingestellten Zeitfenster für den Schlafbeginn und morgens für eine Aufwachzeit, wenn du das Ende einer Nacht nicht getippt hast. Gespeichert wird erst nach deiner Bestätigung.", fr: "Le baromètre mesure l'altitude pendant l'enregistrement ; il est bien plus stable que l'altitude GPS, et c'est leur combinaison qui rend le dénivelé honnête. Le type d'activité indique à iOS que la session de localisation est un entraînement et ne doit pas être bridée. Ces mesures restent sur l'appareil et ne sont jamais envoyées. Si vous l'activez, l'historique d'activité n'est lu que lorsque l'app est ouverte – dans la fenêtre horaire choisie pour le coucher, et le matin pour suggérer une heure de réveil si vous avez oublié d'arrêter une nuit. Rien n'est enregistré avant votre confirmation.", es: "El barómetro mide la altitud mientras grabas; es mucho más estable que la altitud del GPS, y unir ambos es lo que hace honesto el desnivel. El tipo de actividad le dice a iOS que la sesión de ubicación es un entrenamiento y no debe limitarse. Ambas lecturas se usan en el dispositivo y nunca se envían. Si lo activas, el historial de actividad solo se lee con la app abierta: en la ventana horaria elegida para acostarte y por la mañana para sugerir una hora de despertar si olvidaste detener una noche; no se guarda nada hasta que lo confirmes." },
    "priv.s2.cam.t":    { de: "Kamera.", fr: "Appareil photo.", es: "Cámara." },
    "priv.s2.cam.b":    { de: "Nur wenn du ein Essen fotografieren möchtest. Das Foto wird im eigenen Ordner der App auf dem Gerät gespeichert.", fr: "Uniquement si vous choisissez de photographier un repas. La photo est enregistrée dans le dossier propre de l'app, sur l'appareil.", es: "Solo cuando eliges fotografiar una comida. La foto se guarda en la carpeta propia de la app, en el dispositivo." },
    "priv.s2.mic.t":    { de: "Mikrofon.", fr: "Microphone.", es: "Micrófono." },
    "priv.s2.mic.b":    { de: "Nur wenn du eine Sprachnotiz an einen Eintrag hängen möchtest. Die Aufnahme wird im eigenen Ordner der App gespeichert.", fr: "Uniquement si vous choisissez d'attacher une note vocale à une entrée. L'enregistrement est enregistré dans le dossier propre de l'app.", es: "Solo cuando eliges adjuntar una nota de voz a un registro. La grabación se guarda en la carpeta propia de la app." },
    "priv.s2.notif.t":  { de: "Mitteilungen.", fr: "Notifications.", es: "Notificaciones." },
    "priv.s2.notif.b":  { de: "Nur für die optionale Erinnerung vor dem Schlafengehen. Erinnerungen werden von iOS lokal geplant.", fr: "Uniquement pour le rappel facultatif au coucher. Les rappels sont planifiés localement par iOS.", es: "Solo para el recordatorio opcional antes de dormir. Los recordatorios los programa iOS localmente." },
    "priv.s2.live.t":   { de: "Live-Aktivitäten.", fr: "Activités en direct.", es: "Actividades en vivo." },
    "priv.s2.live.b":   { de: "Zeigt Distanz, Tempo und verstrichene Zeit des laufenden Trainings auf dem Sperrbildschirm.", fr: "Affiche distance, allure et temps écoulé de la course en cours sur l'écran verrouillé.", es: "Muestra la distancia, el ritmo y el tiempo transcurrido de la carrera en curso en la pantalla bloqueada." },
    "priv.s2.files.t":  { de: "Dateizugriff.", fr: "Accès aux fichiers.", es: "Acceso a archivos." },
    "priv.s2.files.b":  { de: "Nur wenn du eine Sicherungsdatei exportierst oder importierst oder eine GPX-Datei importierst, die du selbst ausgewählt hast.", fr: "Uniquement lorsque vous exportez ou importez un fichier de sauvegarde, ou importez un fichier GPX que vous avez choisi.", es: "Solo cuando exportas o importas un archivo de copia de seguridad, o importas un archivo GPX que tú elegiste." },
    "priv.s2.outro": {
      de: "Du kannst jede dieser Berechtigungen jederzeit in den iOS-Einstellungen entziehen. Die Funktionen, die sie brauchen, funktionieren dann nicht mehr; der Rest der App läuft weiter, und deine vorhandenen Daten bleiben unangetastet.",
      fr: "Vous pouvez révoquer chacune de ces autorisations à tout moment dans Réglages d'iOS. Les fonctions concernées cessent de marcher ; le reste de l'app continue, et vos données existantes ne sont pas touchées.",
      es: "Puedes revocar cualquiera de estos permisos en Ajustes de iOS en cualquier momento. Las funciones que los necesitan dejan de funcionar; el resto de la app sigue igual y tus datos existentes no se tocan."
    },

    "priv.s3.title":    { de: "Die optionale KI-Suche — der einzige Fall, in dem Daten die App verlassen", fr: "La recherche IA facultative — le seul cas où des données quittent l'app", es: "La búsqueda con IA opcional: el único caso en que los datos salen de la app" },
    "priv.s3.intro": {
      de: "Die Lebensmittelsuche bietet an, eine Frage an einen KI-Assistenten zu übergeben. Welchen, wählst du in den Einstellungen. Das ist der einzige Weg, auf dem etwas, das du eingetippt hast, die App verlässt — und er ist jedes Mal eine bewusste Entscheidung:",
      fr: "L'écran de recherche d'aliments propose de confier une question à un assistant IA. Vous choisissez lequel dans Réglages. C'est le seul chemin par lequel ce que vous avez saisi quitte l'app, et c'est opt-in à chaque fois :",
      es: "La pantalla de búsqueda de alimentos ofrece entregar una pregunta a un asistente de IA. Tú eliges cuál en Ajustes. Es la única vía por la que algo que escribiste sale de la app, y es opcional cada vez:"
    },
    "priv.s3.b1": {
      de: "Die App öffnet <strong>eine andere App auf deinem Gerät</strong> — ChatGPT, Claude, Perplexity, Copilot, Brave Search, Pocket LLM, Pocket LLM G oder einen von dir eingerichteten Dienst — über ein URL-Schema, mit deiner Frage im Link. Sie kann die Frage auch in die Zwischenablage kopieren.",
      fr: "L'app ouvre <strong>une autre app sur votre appareil</strong> — ChatGPT, Claude, Perplexity, Copilot, Brave Search, Pocket LLM, Pocket LLM G ou un service que vous configurez — via un schéma d'URL, avec votre question dans le lien. Elle peut aussi copier la question dans le presse-papiers.",
      es: "La app abre <strong>otra app en tu dispositivo</strong> —ChatGPT, Claude, Perplexity, Copilot, Brave Search, Pocket LLM, Pocket LLM G o un servicio que configures— mediante un esquema de URL, con tu pregunta en el enlace. También puede copiar la pregunta al portapapeles."
    },
    "priv.s3.b2": {
      de: "Spendly FitFlow stellt <strong>selbst keine Netzwerkanfrage</strong> und speichert <strong>keinen API-Schlüssel</strong>.",
      fr: "Spendly FitFlow n'effectue <strong>aucune requête réseau lui-même</strong> et ne stocke <strong>aucune clé d'API</strong>.",
      es: "Spendly FitFlow <strong>no hace ninguna petición de red por sí misma</strong> y <strong>no guarda ninguna clave de API</strong>."
    },
    "priv.s3.b3": {
      de: "Sobald die Frage übergeben ist, gilt die Datenschutzerklärung des empfangenden Dienstes, nicht diese. Dieser Dienst kann von einem anderen Unternehmen, in einem anderen Land betrieben werden und die Frage behalten.",
      fr: "Une fois la question transmise, c'est la politique de confidentialité du service destinataire qui s'applique, pas celle-ci. Ce service peut appartenir à une autre entreprise, dans un autre pays, et conserver la question.",
      es: "Una vez entregada la pregunta, se aplica la política de privacidad del servicio receptor, no esta. Ese servicio puede pertenecer a otra empresa, en otro país, y conservar la pregunta."
    },
    "priv.s3.b4": {
      de: "Die Antwort fügst du selbst wieder ein. Die App liest sie lokal aus, um die Nährwerte eines Lebensmittels zu füllen; nichts wird zur Prüfung gesendet.",
      fr: "C'est vous qui recollez la réponse. L'app l'analyse localement pour remplir les valeurs nutritionnelles d'un aliment ; rien n'est envoyé pour vérification.",
      es: "La respuesta la pegas tú. La app la analiza localmente para rellenar los valores nutricionales de un alimento; no se envía nada para verificarla."
    },
    "priv.s3.outro": {
      de: "Wenn du die Suche nie benutzt, kontaktiert die App auch nichts.",
      fr: "Si vous n'utilisez jamais l'écran de recherche, l'app ne contacte rien.",
      es: "Si nunca usas la pantalla de búsqueda, la app no contacta con nada."
    },

    "priv.s4.title":    { de: "Käufe", fr: "Achats", es: "Compras" },
    "priv.s4.p1": {
      de: "Die lebenslange Mitgliedschaft ist ein einmaliger, nicht verbrauchbarer In-App-Kauf. Die Transaktion wickelt vollständig Apple ab. Wir sehen weder deinen Namen noch deine Apple-ID, deine Zahlungsmethode oder deine Adresse. Die App erhält von Apple nur eine signierte Bestätigung, dass der Kauf existiert, und merkt sich lokal ein Kennzeichen, damit sie offline den richtigen Bildschirm zeichnen kann.",
      fr: "L'adhésion à vie est un achat intégré unique et non consommable. La transaction est entièrement traitée par Apple. Nous ne voyons ni votre nom, ni votre identifiant Apple, ni votre moyen de paiement, ni votre adresse. L'app ne reçoit d'Apple qu'une confirmation signée que l'achat existe, et garde un indicateur local pour afficher le bon écran hors ligne.",
      es: "La membresía de por vida es una compra integrada única y no consumible. Apple gestiona la transacción por completo. No vemos tu nombre, ni tu cuenta de Apple, ni tu método de pago, ni tu dirección. La app solo recibe de Apple una confirmación firmada de que la compra existe, y guarda una marca local para mostrar la pantalla correcta sin conexión."
    },
    "priv.s4.p2": {
      de: "Apples Umgang mit dem Kauf unterliegt Apples eigener Datenschutzerklärung.",
      fr: "Le traitement de l'achat par Apple relève de la politique de confidentialité d'Apple.",
      es: "El tratamiento de la compra por parte de Apple se rige por la política de privacidad de Apple."
    },

    "priv.s5.title":    { de: "Was wir nicht tun", fr: "Ce que nous ne faisons pas", es: "Lo que no hacemos" },
    "priv.s5.b1": { de: "Kein Konto, keine E-Mail-Adresse, keine Telefonnummer wird erfasst.", fr: "Aucun compte, aucune adresse e-mail, aucun numéro de téléphone collecté.", es: "Ninguna cuenta, dirección de correo ni número de teléfono recogidos." },
    "priv.s5.b2": { de: "Keine Analyse, keine Absturzberichte, keine Telemetrie.", fr: "Aucune analyse, aucun rapport de plantage, aucune télémétrie.", es: "Ninguna analítica, ningún informe de fallos, ninguna telemetría." },
    "priv.s5.b3": { de: "Keine Werbung, keine Werbe-ID, kein Attribution-SDK.", fr: "Aucune publicité, aucun identifiant publicitaire, aucun SDK d'attribution.", es: "Ninguna publicidad, ningún identificador publicitario, ningún SDK de atribución." },
    "priv.s5.b4": { de: "Der einzige Fremdcode sind zwei Open-Source-Bibliotheken in Swift — eine für SQLite-Zugriff, eine für GPX-Dateien — und keine davon stellt Netzwerkanfragen.", fr: "Le seul code tiers, ce sont deux bibliothèques open source en Swift — une pour l'accès SQLite, une pour les fichiers GPX — et aucune ne fait de requête réseau.", es: "El único código de terceros son dos bibliotecas de código abierto en Swift —una para acceder a SQLite y otra para archivos GPX— y ninguna hace peticiones de red." },
    "priv.s5.b5": { de: "Kein Tracking über Apps oder Websites hinweg, kein Verkauf und keine Weitergabe von Daten.", fr: "Aucun suivi entre apps ou sites, aucune vente ni partage de données.", es: "Ningún seguimiento entre apps o sitios web, ninguna venta ni cesión de datos." },
    "priv.s5.b6": { de: "Kein HealthKit-Zugriff. Die App liest keine Gesundheitsdaten und schreibt keine.", fr: "Aucun accès à HealthKit. L'app ne lit ni n'écrit aucune donnée de santé.", es: "Ningún acceso a HealthKit. La app no lee ni escribe datos de salud." },
    "priv.s5.outro": {
      de: "Das Privacy-Manifest der App deklariert genau eine genutzte API-Kategorie — UserDefaults, Grundcode <code>CA92.1</code> — und keine erfassten Datentypen.",
      fr: "Le manifeste de confidentialité de l'app déclare exactement une catégorie d'API utilisée — UserDefaults, code de raison <code>CA92.1</code> — et aucun type de donnée collectée.",
      es: "El manifiesto de privacidad de la app declara exactamente una categoría de API usada —UserDefaults, código de motivo <code>CA92.1</code>— y ningún tipo de dato recopilado."
    },

    "priv.s6.title":    { de: "Sicherungen und wohin sie gehen", fr: "Sauvegardes, et où elles vont", es: "Copias de seguridad y adónde van" },
    "priv.s6.p1": {
      de: "Einstellungen → Datensicherung kopiert die gesamte Datenbankdatei an einen Ort, den du in der Dateien-App auswählst. Diese Kopie gehört dir: Wenn du sie in iCloud Drive oder einen anderen synchronisierten Ordner legst, gelten dort die Bedingungen des jeweiligen Anbieters, weil du sie dorthin gelegt hast. Lokal gespeichert bleibt sie lokal.",
      fr: "Réglages → Sauvegarde copie tout le fichier de base de données vers un emplacement que vous choisissez dans Fichiers. Cette copie est à vous : si vous la placez dans iCloud Drive ou un autre dossier synchronisé, les conditions de ce fournisseur s'appliquent, puisque c'est vous qui l'y avez mise. Enregistrée localement, elle reste locale.",
      es: "Ajustes → Copia de seguridad copia todo el archivo de base de datos a una ubicación que eliges en Archivos. Esa copia es tuya: si la guardas en iCloud Drive u otra carpeta sincronizada, se aplican las condiciones de ese proveedor, porque tú la pusiste ahí. Guardada localmente, se queda local."
    },
    "priv.s6.p2": {
      de: "Die App hält außerdem kurzlebige Kopien in ihren eigenen temporären Ordnern, während eine Sicherung geschrieben oder wiederhergestellt wird, und räumt sie danach auf.",
      fr: "L'app garde aussi des copies de courte durée dans ses propres dossiers temporaires pendant l'écriture ou la restauration d'une sauvegarde, et les efface ensuite.",
      es: "La app también mantiene copias efímeras en sus propias carpetas temporales mientras se escribe o restaura una copia de seguridad, y las borra después."
    },
    "priv.s6.p3": {
      de: "Der Import einer GPX-Datei liest diese Datei einmal und schreibt einen Lauf in diese Datenbank. Sonst wird nichts daraus übernommen.",
      fr: "Importer un fichier GPX lit ce fichier une fois et n'écrit qu'une course dans cette base. Rien d'autre n'en est conservé.",
      es: "Importar un archivo GPX lee ese archivo una vez y escribe una carrera en esta base. Nada más se toma de él."
    },

    "priv.s7.title":    { de: "Deine Daten löschen", fr: "Supprimer vos données", es: "Eliminar tus datos" },
    "priv.s7.b1.t":     { de: "Einzelne Einträge löschen", fr: "Supprimer des entrées", es: "Eliminar registros sueltos" },
    "priv.s7.b1.b":     { de: "in der App: wische eine Mahlzeit, einen Lauf oder eine Nacht weg.", fr: "dans l'app : balayez un repas, une course ou une nuit.", es: "en la app: desliza una comida, una carrera o una noche." },
    "priv.s7.b2.t":     { de: "Alles löschen", fr: "Tout supprimer", es: "Eliminar todo" },
    "priv.s7.b2.b":     { de: "unter Einstellungen → Daten → Alle Daten löschen. Das entfernt Mahlzeiten, Training, Wiegungen, Läufe, Nächte, Fotos, Aufnahmen und eigene Lebensmittel. Die Referenz-Lebensmittelbibliothek und deine persönlichen Ziele bleiben.", fr: "dans Réglages → Données → Supprimer toutes les données. Cela retire repas, exercices, pesées, courses, nuits, photos, enregistrements et aliments personnalisés. La bibliothèque de référence et vos objectifs personnels restent.", es: "en Ajustes → Datos → Eliminar todos los datos. Elimina comidas, ejercicio, pesajes, carreras, noches, fotos, grabaciones y alimentos propios. La biblioteca de referencia y tus objetivos personales se quedan." },
    "priv.s7.b3.t":     { de: "Die App löschen.", fr: "Supprimer l'app.", es: "Eliminar la app." },
    "priv.s7.b3.b":     { de: "Spendly FitFlow vom Gerät zu entfernen löscht seinen Container und damit die Datenbank und jede Mediendatei.", fr: "Retirer Spendly FitFlow de l'appareil supprime son conteneur, donc la base de données et tous les fichiers média.", es: "Quitar Spendly FitFlow del dispositivo elimina su contenedor y con él la base de datos y todos los archivos multimedia." },
    "priv.s7.outro": {
      de: "Da wir nichts halten, gibt es keine gesonderte Löschanfrage zu stellen. Auf unserer Seite ist nichts zu löschen.",
      fr: "Comme nous ne détenons rien, il n'y a aucune demande de suppression à formuler. De notre côté, il n'y a rien à effacer.",
      es: "Como no guardamos nada, no hay que presentar ninguna solicitud de eliminación. De nuestro lado no hay nada que borrar."
    },

    "priv.s8.title":    { de: "Deine Rechte", fr: "Vos droits", es: "Tus derechos" },
    "priv.s8.intro": {
      de: "Datenschutzgesetze wie die DSGVO und der CCPA geben dir Rechte auf Auskunft, Berichtigung, Export und Löschung personenbezogener Daten sowie ein Widerspruchsrecht. In dieser App liegen all diese Daten bereits in deiner Hand, auf deinem Gerät:",
      fr: "Les lois sur la protection des données, comme le RGPD et le CCPA, vous donnent des droits d'accès, de rectification, d'export et d'effacement des données personnelles, ainsi qu'un droit d'opposition. Dans cette app, toutes ces données sont déjà entre vos mains, sur votre appareil :",
      es: "Leyes como el RGPD y la CCPA te dan derecho a acceder, rectificar, exportar y suprimir tus datos personales, y a oponerte a su tratamiento. En esta app todos esos datos ya están en tus manos, en tu dispositivo:"
    },
    "priv.s8.b1.t":     { de: "Auskunft und Export", fr: "Accès et export", es: "Acceso y exportación" },
    "priv.s8.b1.b":     { de: "Einstellungen → Datensicherung schreibt die ganze Datenbank heraus.", fr: "Réglages → Sauvegarde écrit toute la base.", es: "Ajustes → Copia de seguridad escribe toda la base." },
    "priv.s8.b2.t":     { de: "Berichtigen", fr: "Rectifier", es: "Rectificar" },
    "priv.s8.b2.b":     { de: "jeden Eintrag in der App bearbeiten.", fr: "modifier n'importe quelle entrée dans l'app.", es: "edita cualquier registro en la app." },
    "priv.s8.b3.t":     { de: "Löschen", fr: "Effacer", es: "Suprimir" },
    "priv.s8.b3.b":     { de: "Einstellungen → Daten → Alle Daten löschen, oder die App löschen.", fr: "Réglages → Données → Supprimer toutes les données, ou supprimer l'app.", es: "Ajustes → Datos → Eliminar todos los datos, o eliminar la app." },
    "priv.s8.b4.t":     { de: "Widersprechen", fr: "S'opposer", es: "Oponerte" },
    "priv.s8.b4.b":     { de: "du kannst die App ganz ohne Netzzugang benutzen.", fr: "vous pouvez utiliser l'app sans aucun accès réseau.", es: "puedes usar la app sin ningún acceso a la red." },
    "priv.s8.outro": {
      de: "Wir verarbeiten deine personenbezogenen Daten auf keinem Server; es gibt daher keine Verarbeitung, der man widersprechen müsste, über das hinaus, was auf deinem eigenen Gerät geschieht.",
      fr: "Nous ne traitons vos données personnelles sur aucun serveur : il n'y a donc aucun traitement auquel s'opposer au-delà de ce qui se passe sur votre propre appareil.",
      es: "No tratamos tus datos personales en ningún servidor, así que no hay tratamiento al que oponerse más allá de lo que ocurre en tu propio dispositivo."
    },

    "priv.s9.title":    { de: "Kinder", fr: "Enfants", es: "Menores" },
    "priv.s9.body": {
      de: "Spendly FitFlow richtet sich nicht an Kinder unter 13 Jahren. Die App erfasst von niemandem personenbezogene Daten, unabhängig vom Alter.",
      fr: "Spendly FitFlow ne s'adresse pas aux enfants de moins de 13 ans. L'app ne collecte aucune information personnelle, quel que soit l'âge.",
      es: "Spendly FitFlow no está dirigida a menores de 13 años. La app no recoge información personal de nadie, sea cual sea su edad."
    },

    "priv.s10.title":   { de: "Änderungen dieser Erklärung", fr: "Modifications de cette politique", es: "Cambios en esta política" },
    "priv.s10.body": {
      de: "Wenn eine künftige Version der App ändert, was sie speichert oder wohin sie es sendet, wird diese Seite vor dem Erscheinen dieser Version aktualisiert und das Datum oben angepasst. Da die App kein Konto hat, können wir dich nicht per E-Mail informieren — es gilt immer die aktuelle Fassung dieser Seite.",
      fr: "Si une future version de l'app change ce qu'elle stocke ou où elle l'envoie, cette page sera mise à jour avant la sortie de cette version, et la date ci-dessus changera. L'app n'ayant pas de compte, nous ne pouvons pas vous prévenir par e-mail : la version en ligne de cette page est toujours celle qui s'applique.",
      es: "Si una versión futura de la app cambia lo que guarda o adónde lo envía, esta página se actualizará antes de que esa versión salga, y la fecha de arriba cambiará. Como la app no tiene cuenta, no podemos avisarte por correo: la versión vigente de esta página es siempre la que se aplica."
    },

    "priv.s11.title":   { de: "Kontakt", fr: "Contact", es: "Contacto" },
    "priv.s11.intro": {
      de: "Fragen zu dieser Erklärung oder dazu, was die App mit deinen Daten macht:",
      fr: "Questions sur cette politique, ou sur ce que l'app fait de vos données :",
      es: "Preguntas sobre esta política o sobre lo que la app hace con tus datos:"
    },
    "priv.s11.outro": {
      de: "Wir antworten auf Englisch. Bitte nenne deine iOS-Version und die App-Version aus Einstellungen → Über; damit lässt sich eine konkrete Frage viel schneller beantworten.",
      fr: "Nous répondons en anglais. Merci d'indiquer votre version d'iOS et la version de l'app (Réglages → À propos) : une question précise trouve ainsi sa réponse bien plus vite.",
      es: "Respondemos en inglés. Incluye tu versión de iOS y la versión de la app (Ajustes → Acerca de): así una pregunta concreta se responde mucho más rápido."
    },

    /* ---------------------------------------------------------------- support page */
    "sup.analysis.title": { de: "Wo ist die Auswertung nach dem Lauf geblieben?", fr: "Où est passée l’analyse d’après-course ?", es: "¿Dónde está el análisis posterior a la carrera?" },
    "sup.analysis.p1": { de: "Der Laufen-Tab hat früher eingeschätzt, wie eine Einheit lief: ein lokales Modell bewertete jeden Lauf, du hast ihn selbst bewertet, und die Monatsstatistik hat beides verglichen. Diese Einschätzungen sind entfernt. Ein Lauf ist jetzt nur noch der Lauf — Distanz, Tempo, Splits, Höhenmeter und Strecke — und nichts bewertet ihn.", fr: "L’onglet Course estimait autrefois comment s’était passée une séance : un modèle embarqué notait chaque course, vous la notiez en retour, et les statistiques mensuelles comparaient les deux. Ces estimations ont été retirées. Une course n’est plus qu’une course — distance, allure, splits, dénivelé et parcours — et rien ne la note.", es: "La pestaña Carrera antes estimaba cómo había ido la sesión: un modelo en el dispositivo puntuaba cada carrera, tú la puntuabas también y las estadísticas mensuales comparaban ambas. Esas estimaciones se han quitado. Una carrera es solo la carrera — distancia, ritmo, parciales, desnivel y ruta — y nada la puntúa." },
    "sup.analysis.p2": { de: "Wenn du eine Trainer-Meinung möchtest, tippe auf den Teilen-Knopf bei einem Lauf oder einem Monat und wähle Pocket LLM: Die App baut eine Zusammenfassung der Zahlen (ohne Koordinaten) und öffnet sie im Fragefeld des Assistenten; derselbe Text wird kopiert, damit du ihn in jeden anderen Assistenten einfügen kannst. Der andere Punkt im Menü, GPX exportieren, schreibt den Lauf — oder den ganzen Monat — als GPX.", fr: "Si vous voulez l’avis d’un coach, touchez le bouton Partager sur une course ou sur un mois et choisissez Pocket LLM : l’app construit un résumé des chiffres (sans coordonnées) et l’ouvre dans le champ de question de l’assistant, le même texte étant copié pour être collé dans n’importe quel autre assistant. L’autre élément du menu, Exporter en GPX, écrit la course — ou tout le mois — en GPX.", es: "Si quieres la opinión de un entrenador, toca el botón de compartir en una carrera o en un mes y elige Pocket LLM: la app arma un resumen de las cifras (sin coordenadas) y lo abre en el campo de pregunta del asistente, con el mismo texto copiado para pegarlo en cualquier otro asistente. El otro elemento del menú, Exportar GPX, escribe la carrera —o todo el mes— en GPX." },
    "sup.analysis.p3": { de: "Die Höhenmeter sind im selben Schritt besser geworden: Sie werden mit dem Barometer und dem GPS gemessen, Anstieg und Abstieg bleiben also ruhig statt zittrig, und der Lauf-Kalender markiert jeden Lauftag mit einem grünen Punkt.", fr: "Le dénivelé s’est amélioré au passage : il est mesuré au baromètre en plus du GPS, les montées et descentes restent donc stables au lieu de trembler, et le calendrier des courses marque chaque jour couru d’un point vert.", es: "El desnivel ha mejorado en el mismo paso: se mide con el barómetro además del GPS, así que la subida y la bajada se mantienen estables en vez de temblar, y el calendario de carreras marca cada día con carrera con un punto verde." },
    "sup.analysis.p4": { de: "Damit kann eine flache Strecke ehrlich 0 Höhenmeter melden. Auf einer 14-km-Runde am Fluss bewegt sich das ganze Profil etwa 6 m — es gibt keinen Anstieg, den der Filter zählen könnte. Vor dem Barometer meldete dieselbe Runde 15–60 Höhenmeter, und das war reines Höhenrauschen des GPS.", fr: "Un parcours plat peut donc annoncer honnêtement 0 m de dénivelé. Sur une boucle de 14 km au bord de la rivière, tout le profil varie d’environ 6 m : il n’y a aucune montée à compter. Avant le baromètre, la même boucle annonçait 15 à 60 m de dénivelé, uniquement du bruit d’altitude GPS.", es: "Por eso una ruta llana puede indicar 0 m de desnivel con toda honestidad. En una vuelta de 14 km junto al río todo el perfil varía unos 6 m: no hay subida que contar. Antes del barómetro, esa misma vuelta marcaba entre 15 y 60 m, que era solo ruido de altitud del GPS." },
    "sup.energy.title": {
      de: "Wie verbrannte Kalorien berechnet werden",
      fr: "Comment les calories brûlées sont calculées",
      es: "Cómo se calculan las calorías quemadas"
    },
    "sup.energy.intro": {
      de: "Im Trainingsblatt stehen zwei Arten verbrannter Energie, und sie entstehen völlig unterschiedlich. Beide zählen auf dasselbe Tagesbudget.",
      fr: "Deux types d'énergie brûlée apparaissent dans l'écran Exercice, et ils sont produits de façon totalement différente. Les deux comptent dans le budget du jour.",
      es: "En la hoja de ejercicio aparecen dos tipos de energía quemada, y se producen de forma completamente distinta. Ambos cuentan para el presupuesto del día."
    },
    "sup.energy.manual.t": {
      de: "Manuelles Training — du gibst die Zahl ein",
      fr: "Exercice manuel — vous saisissez le chiffre",
      es: "Ejercicio manual: tú escribes la cifra"
    },
    "sup.energy.manual.b": {
      de: "„Training hinzufügen“ fragt nach Name, Dauer und verbrannten Kalorien. Die App speichert genau das, was du eingibst, und rechnet nicht. Sie kann nicht wissen, wie anstrengend ein Schwimmen oder eine Einheit im Studio war — raten wäre schlechter als fragen.",
      fr: "« Ajouter un exercice » demande un nom, une durée et les calories brûlées. L'app enregistre exactement ce que vous saisissez et ne fait aucun calcul. Elle ne peut pas savoir à quel point une séance de natation ou de salle a été intense : deviner serait pire que demander.",
      es: "«Añadir ejercicio» pide un nombre, una duración y las calorías quemadas. La app guarda exactamente lo que escribes y no hace ningún cálculo. No puede saber lo intensa que fue una sesión de natación o de gimnasio, así que adivinar sería peor que preguntar."
    },
    "sup.energy.run.t": {
      de: "Ein beendeter Lauf — aus der Strecke berechnet",
      fr: "Une course terminée — calculée à partir du parcours",
      es: "Una carrera terminada: calculada a partir de la ruta"
    },
    "sup.energy.run.b": {
      de: "Wenn ein Lauf endet, wird seine Energie einmalig berechnet und mit dem verwendeten Profil in der Datenbank gespeichert. Sie wird nie eingetippt und nie später neu berechnet.",
      fr: "À la fin d'une course, son énergie est calculée une seule fois et enregistrée dans la base avec le profil utilisé. Elle n'est jamais saisie, et jamais recalculée ensuite.",
      es: "Cuando termina una carrera, su energía se calcula una sola vez y se guarda en la base de datos con el perfil utilizado. Nunca se escribe a mano ni se recalcula después."
    },
    "sup.energy.formula.b": {
      de: "<strong>1 · MET</strong> — die durchschnittliche Bewegungsgeschwindigkeit, nachgeschlagen in der Tabelle des Compendium of Physical Activities.<br><strong>2 · Bruttoverbrauch</strong> — MET × 3,5 × Gewicht in kg ÷ 200 × Bewegungsminuten. Das ist die ACSM-Laufgleichung.<br><strong>3 · Alter und Geschlecht</strong> — dein Grundumsatz geteilt durch den eines 30-Jährigen gleicher Größe und gleichen Gewichts, begrenzt auf 0,90 bis 1,10.<br><strong>4 · Ergebnis</strong> — das Produkt, gerundet.",
      fr: "<strong>1 · MET</strong> — la vitesse de déplacement moyenne, lue dans la table du Compendium of Physical Activities.<br><strong>2 · Coût brut</strong> — MET × 3,5 × poids en kg ÷ 200 × minutes de déplacement. C'est l'équation ACSM de course.<br><strong>3 · Âge et sexe</strong> — votre métabolisme de base divisé par celui d'un homme de 30 ans de même taille et même poids, borné entre 0,90 et 1,10.<br><strong>4 · Résultat</strong> — le produit, arrondi.",
      es: "<strong>1 · MET</strong>: la velocidad media de desplazamiento, consultada en la tabla del Compendium of Physical Activities.<br><strong>2 · Coste bruto</strong>: MET × 3,5 × peso en kg ÷ 200 × minutos en movimiento. Es la ecuación ACSM de carrera.<br><strong>3 · Edad y sexo</strong>: tu metabolismo basal dividido por el de un hombre de 30 años con la misma altura y peso, limitado entre 0,90 y 1,10.<br><strong>4 · Resultado</strong>: el producto, redondeado."
    },
    "sup.energy.example": {
      de: "Ein 70 kg schwerer, 30-jähriger Mann, der 5 km in 30 Minuten läuft, erreicht im Schnitt 10 km/h, also 10,1 MET. Das ergibt 10,1 × 3,5 × 70 ÷ 200 × 30 = 370 kcal, und der Alters-Geschlechts-Faktor ist 1,00, weil er die Referenzperson ist.",
      fr: "Un homme de 30 ans pesant 70 kg qui court 5 km en 30 minutes va à 10 km/h en moyenne, soit 10,1 MET. Cela donne 10,1 × 3,5 × 70 ÷ 200 × 30 = 370 kcal, et le facteur âge-sexe vaut 1,00 parce qu'il est la personne de référence.",
      es: "Un hombre de 30 años y 70 kg que corre 5 km en 30 minutos va a 10 km/h de media, es decir 10,1 MET. Eso da 10,1 × 3,5 × 70 ÷ 200 × 30 = 370 kcal, y el factor de edad y sexo es 1,00 porque él es la persona de referencia."
    },
    "sup.energy.tap": {
      de: "Tippe im Trainingsblatt auf einen Lauf, um diese Rechnung Schritt für Schritt zu sehen — zusammen mit Gewicht, Alter und Geschlecht, die dabei verwendet wurden.",
      fr: "Touchez une course dans l'écran Exercice pour voir ce calcul étape par étape, avec le poids, l'âge et le sexe utilisés.",
      es: "Toca una carrera en la hoja de ejercicio para ver este cálculo paso a paso, junto con el peso, la edad y el sexo que se usaron."
    },
    "sup.energy.snapshot": {
      de: "Diese drei Werte werden beim Beenden des Laufs aus deinem Profil kopiert. Dein Gewicht später zu ändern schreibt vergangene Läufe nicht um — die Historie bleibt, wie sie war. Es ändert aber sofort den nächsten Lauf und dein Tagesziel.",
      fr: "Ces trois valeurs sont copiées de votre profil à la fin de la course. Modifier votre poids ensuite ne réécrit pas les courses passées : l'historique reste tel qu'il s'est produit. En revanche, cela change immédiatement la course suivante et votre objectif quotidien.",
      es: "Esos tres valores se copian de tu perfil al terminar la carrera. Cambiar tu peso después no reescribe carreras pasadas: el historial se queda como ocurrió. Pero sí cambia de inmediato la siguiente carrera y tu objetivo diario."
    },
    "sup.energy.gross": {
      de: "Der Wert ist brutto, nicht netto um den Ruheumsatz bereinigt. Das ist dieselbe Konvention wie beim Tagesziel, sodass beide ohne eine Korrektur voneinander abgezogen werden können, die niemand anwenden würde.",
      fr: "Le chiffre est brut, non net du métabolisme de repos. C'est la même convention que l'objectif quotidien, ce qui permet de soustraire l'un de l'autre sans une correction que personne ne penserait à appliquer.",
      es: "La cifra es bruta, no neta del metabolismo en reposo. Es la misma convención que el objetivo diario, así que ambos pueden restarse sin una corrección que nadie recordaría aplicar."
    },
    "sup.title":        { de: "Hilfe", fr: "Assistance", es: "Ayuda" },
    "sup.subtitle": {
      de: "Mahlzeiten, Läufe und Nächte in einem Tagebuch — alles, was du zum Loslegen brauchst",
      fr: "Repas, courses et nuits dans un seul journal — tout pour démarrer",
      es: "Comidas, carreras y noches en un solo diario: todo para empezar"
    },
    "sup.contact.title": { de: "Kontakt", fr: "Nous contacter", es: "Contacto" },
    "sup.contact.email": { de: "E-Mail an", fr: "Écrivez à", es: "Escribe a" },
    "sup.contact.intro": {
      de: "Wir antworten auf Englisch, meist innerhalb von zwei Werktagen. Damit es schnell geht, nenne bitte:",
      fr: "Nous répondons en anglais, en général sous deux jours ouvrés. Pour aller vite, indiquez :",
      es: "Respondemos en inglés, normalmente en dos días laborables. Para ir rápido, incluye:"
    },
    "sup.contact.b1": { de: "was du erwartet hast und was stattdessen passiert ist;", fr: "ce que vous attendiez et ce qui s'est produit ;", es: "qué esperabas que pasara y qué pasó en realidad;" },
    "sup.contact.b2": { de: "die App-Version und den Build — Einstellungen → Über → Version;", fr: "la version et le build de l'app — Réglages → À propos → Version ;", es: "la versión y el build de la app: Ajustes → Acerca de → Versión;" },
    "sup.contact.b3": { de: "deine iOS-Version und dein Gerätemodell.", fr: "votre version d'iOS et le modèle de l'appareil.", es: "tu versión de iOS y el modelo del dispositivo." },
    "sup.contact.outro": {
      de: "Es gibt kein Konto, wir können deine Daten also nicht nachschlagen. Was du beschreiben kannst, oder ein Screenshot, ist alles, womit wir arbeiten können.",
      fr: "Il n'y a pas de compte : nous ne pouvons pas consulter vos données. Ce que vous décrivez, ou une capture d'écran, est tout ce dont nous disposons.",
      es: "No hay cuenta, así que no podemos consultar tus datos. Lo que puedas describir, o una captura de pantalla, es todo con lo que contamos."
    },

    "sup.start.title":  { de: "Erste Schritte", fr: "Premiers pas", es: "Primeros pasos" },
    "sup.start.intro":  { de: "Die App öffnet bei <strong>Essen</strong>. Es gibt drei Tabs:", fr: "L'app s'ouvre sur <strong>Repas</strong>. Il y a trois onglets :", es: "La app se abre en <strong>Comida</strong>. Hay tres pestañas:" },
    "sup.start.b1":     { de: "<strong>Essen</strong> (links) — das heutige Tagebuch, der Kalorienring und die Lebensmittelbibliothek.", fr: "<strong>Repas</strong> (à gauche) — le journal du jour, l'anneau calorique et la bibliothèque d'aliments.", es: "<strong>Comida</strong> (izquierda): el diario de hoy, el anillo de calorías y la biblioteca de alimentos." },
    "sup.start.b2":     { de: "<strong>Laufen</strong> (Mitte) — Strecke aufzeichnen, Tempo, Splits und Höhenmeter sehen. Beim ersten Lauf fragt iOS nach Bewegung &amp; Fitness: Diese Berechtigung ist der Barometer, und ohne sie fällt die Höhenmessung auf GPS zurück.", fr: "<strong>Course</strong> (au centre) — enregistrer un parcours, voir allure, splits et dénivelé. La première course demande Mouvement et forme physique : cette autorisation, c’est le baromètre ; sans elle, le dénivelé revient au GPS.", es: "<strong>Carrera</strong> (centro): graba una ruta y consulta ritmo, parciales y desnivel. La primera carrera pide Movimiento y forma física: ese permiso es el barómetro y, sin él, el desnivel vuelve al GPS." },
    "sup.start.b3":     { de: "<strong>Schlaf</strong> (rechts) — eine Nacht erfassen und sehen, was sie bewegt.", fr: "<strong>Sommeil</strong> (à droite) — enregistrer une nuit et voir ce qui la fait bouger.", es: "<strong>Sueño</strong> (derecha): registra una noche y ve qué la mueve." },
    "sup.start.swipe": {
      de: "Wischen blättert: ziehe vom <strong>oberen Bildschirmrand</strong> nach links oder rechts, und der nächste Tab gleitet herein — in derselben Reihenfolge wie die Leiste. Bewusst nur dort: die Listen darunter haben eigene Wischgesten (eine Laufzeile zeigt Löschen), der Griff gehört also dorthin, wo ihn nichts anderes braucht.",
      fr: "Balayer tourne la page : faites glisser depuis le <strong>haut de l'écran</strong> vers la gauche ou la droite et l'onglet suivant arrive, dans l'ordre de la barre. Volontairement local : les listes en dessous ont leurs propres gestes (une ligne de course révèle Supprimer), le geste est donc pris là où rien d'autre ne le veut.",
      es: "Deslizar pasa la página: arrastra desde la <strong>parte superior de la pantalla</strong> hacia la izquierda o la derecha y entra la pestaña siguiente, en el mismo orden que la barra. A propósito solo ahí: las listas de abajo tienen sus propios gestos (una fila de carrera muestra Eliminar), así que el gesto se toma donde nada más lo quiere."
    },
    "sup.start.settings": {
      de: "Die Einstellungen erreichst du über das <strong>Zahnrad am rechten Ende der oberen Leiste</strong> im Essen-Tab; am linken Ende liegt die Statistik. Es ist kein vierter Tab: die drei Tab-Plätze gehören den drei Bereichen.",
      fr: "Les réglages se trouvent derrière le <strong>rouage à droite de la barre supérieure</strong> de l'onglet Repas ; les statistiques occupent l'autre extrémité. Ce n'est pas un quatrième onglet : les trois places appartiennent aux trois domaines.",
      es: "Los ajustes están detrás del <strong>engranaje en el extremo derecho de la barra superior</strong> de la pestaña Comida; las estadísticas ocupan el otro extremo. No es una cuarta pestaña: los tres huecos pertenecen a las tres áreas."
    },
    "sup.start.first.t": { de: "Das Wichtigste zuerst", fr: "La première chose à faire", es: "Lo primero que hay que hacer" },
    "sup.start.first.b": {
      de: "Öffne Einstellungen → Ziele und setze Geschlecht, Geburtsjahr, Größe und Gewicht. Diese vier Zahlen machen aus einem Lauf Kalorien und aus einem Ziel ein Tagesziel. Bis sie gesetzt sind, nutzt die App einen neutralen Standard und jede Zahl liegt daneben.",
      fr: "Ouvrez Réglages → Objectifs et renseignez sexe, année de naissance, taille et poids. Ces quatre nombres transforment une course en calories et un objectif en cible quotidienne. Tant qu'ils ne sont pas renseignés, l'app utilise un profil neutre et tous les chiffres sont faux.",
      es: "Abre Ajustes → Objetivos y pon sexo, año de nacimiento, altura y peso. Esos cuatro números convierten una carrera en calorías y un objetivo en una meta diaria. Mientras no estén puestos, la app usa un perfil neutro y todas las cifras estarán desviadas."
    },

    "sup.start.often.t": { de: "Lebensmittel, die du oft isst", fr: "Les aliments que vous mangez souvent", es: "Alimentos que comes a menudo" },
    "sup.start.often.b": {
      de: "Die Lebensmittelauswahl merkt sich, was du einträgst. Die Lebensmittel, die du am häufigsten isst, und die, die du selbst angelegt hast, stehen über der Referenzbibliothek unter <strong>Häufig verwendet</strong>; alles andere bleibt darunter alphabetisch. Die Suche behält diese Reihenfolge bei, und die Kategorie-Filter wirken auf beide Listen — ein gewohntes Frühstück verschwindet also nicht zwischen den Treffern. Das Mahlzeiten-Formular öffnet mit den sechzehn häufigsten als Raster, vier Reihen zu vier — und das Raster nimmt mehrere: tippe Milch, Brot und ein Ei an, und die Sicherung heißt <strong>Hinzufügen (3)</strong>. Jedes Lebensmittel wird mit seiner üblichen Portion ein eigener Eintrag, in einem Schreibvorgang.",
      fr: "Le choix des aliments se souvient de ce que vous notez. Les aliments que vous mangez le plus souvent, et ceux que vous avez créés, apparaissent au-dessus de la bibliothèque sous <strong>Souvent utilisés</strong> ; le reste demeure classé par ordre alphabétique en dessous. La recherche conserve cet ordre et les filtres de catégorie s'appliquent aux deux listes : un petit-déjeuner habituel ne se perd plus dans les résultats. Le formulaire de repas s'ouvre avec les seize plus fréquents en grille, quatre rangées de quatre, et la grille en accepte plusieurs : touchez lait, pain et un œuf, et le bouton devient <strong>Ajouter (3)</strong>. Chaque aliment devient une entrée avec sa portion habituelle, en une seule écriture.",
      es: "El selector de alimentos recuerda lo que registras. Los alimentos que comes más a menudo, y los que has creado tú, aparecen sobre la biblioteca de referencia en <strong>Usados con frecuencia</strong>; el resto sigue en orden alfabético debajo. La búsqueda mantiene ese orden y los filtros de categoría se aplican a las dos listas, así que un desayuno habitual ya no se pierde entre los resultados. El formulario de comida se abre con los dieciséis más frecuentes en una cuadrícula, cuatro filas de cuatro, y la cuadrícula admite varios: toca leche, pan y un huevo y el botón pasa a <strong>Añadir (3)</strong>. Cada alimento se convierte en una entrada con su porción habitual, en una sola escritura."
    },

    "sup.records.title": { de: "Kostenlose Einträge und lebenslange Mitgliedschaft", fr: "Entrées gratuites et adhésion à vie", es: "Registros gratuitos y membresía de por vida" },
    "sup.records.intro": {
      de: "Die App ist kostenlos, mit einem gemeinsamen Budget von <strong>acht Einträgen</strong>. Ein Eintrag ist eine neue Zeile: eine Mahlzeit, ein erfasstes Training, eine Wiegung, ein Lauf oder eine Nacht. Die acht gelten gemeinsam für alle drei Bereiche, und der Essen-Tab zeigt, wie viele übrig sind.",
      fr: "L'app est gratuite, avec un budget commun de <strong>huit entrées</strong>. Une entrée est une nouvelle ligne : un repas, un exercice noté, une pesée, une course ou une nuit. Les huit sont partagées entre les trois domaines, et l'onglet Repas indique combien il en reste.",
      es: "La app es gratis, con un presupuesto común de <strong>ocho registros</strong>. Un registro es una fila nueva: una comida, un ejercicio registrado, un pesaje, una carrera o una noche. Los ocho se comparten entre las tres áreas, y la pestaña Comida muestra cuántos quedan."
    },
    "sup.records.b1": { de: "Einen vorhandenen Eintrag zu bearbeiten verbraucht <strong>kein</strong> Budget.", fr: "Modifier une entrée existante ne consomme <strong>pas</strong> le budget.", es: "Editar un registro existente <strong>no</strong> consume presupuesto." },
    "sup.records.b2": { de: "Die Referenzbibliothek mit 152 Lebensmitteln und deine persönlichen Ziele sind kostenlos und zählen nicht.", fr: "La bibliothèque de 152 aliments et vos objectifs personnels sont gratuits et ne comptent pas.", es: "La biblioteca de 152 alimentos y tus objetivos personales son gratis y no cuentan." },
    "sup.records.b3": { de: "Die lebenslange Mitgliedschaft ist ein <strong>einmaliger</strong> Kauf, kein Abo. Sie hebt die Grenze auf und schaltet Wochen-/Monats-/Jahresstatistik, Datensicherung und die längeren Schlaf-Auswertungszeiträume frei.", fr: "L'adhésion à vie est un achat <strong>unique</strong>, pas un abonnement. Elle supprime la limite et débloque les statistiques semaine/mois/année, la sauvegarde et les fenêtres d'analyse du sommeil plus longues.", es: "La membresía de por vida es una compra <strong>única</strong>, no una suscripción. Quita el límite y abre las estadísticas de semana/mes/año, la copia de seguridad y las ventanas de análisis de sueño más largas." },
    "sup.records.restore.t": { de: "Einen Kauf wiederherstellen", fr: "Restaurer un achat", es: "Restaurar una compra" },
    "sup.records.restore.b": {
      de: "Einstellungen → Mitgliedschaft → <strong>Käufe wiederherstellen</strong>. Das steht auch auf der Bezahlseite. Wird nichts gefunden, prüfe, ob du mit derselben Apple-ID angemeldet bist, mit der du gekauft hast.",
      fr: "Réglages → Abonnement → <strong>Restaurer les achats</strong>. Cela figure aussi sur l'écran de paiement. Si rien n'est trouvé, vérifiez que vous êtes connecté avec l'identifiant Apple utilisé pour l'achat.",
      es: "Ajustes → Membresía → <strong>Restaurar compras</strong>. También aparece en la pantalla de pago. Si no encuentra nada, comprueba que has iniciado sesión con la misma cuenta de Apple con la que compraste."
    },
    "sup.records.price.t": { de: "Wenn der Preis nicht lädt", fr: "Si le prix ne charge pas", es: "Si el precio no carga" },
    "sup.records.price.b": {
      de: "Die Bezahlseite braucht beim ersten Mal eine Verbindung, damit Apple den lokalen Preis liefern kann. Zeigt sie einen Ersatzpreis oder einen Fehler, prüfe die Verbindung und öffne den Bildschirm erneut.",
      fr: "L'écran de paiement a besoin d'une connexion la première fois pour qu'Apple renvoie le prix local. S'il affiche un prix de repli ou une erreur, vérifiez la connexion et rouvrez l'écran.",
      es: "La pantalla de pago necesita conexión la primera vez para que Apple devuelva el precio local. Si muestra un precio de reserva o un error, comprueba la conexión y vuelve a abrir la pantalla."
    },

    "sup.backup.title": { de: "Sichern und Wiederherstellen", fr: "Sauvegarde et restauration", es: "Copia de seguridad y restauración" },
    "sup.backup.p1": {
      de: "Einstellungen → Datensicherung schreibt <strong>die gesamte Datenbank</strong> — Mahlzeiten, Läufe und Nächte in einer SQLite-Datei — an einen Ort, den du in der Dateien-App auswählst. Wiederherstellen ersetzt die aktuelle Datenbank durch diese Datei, also sichere vorher, bevor du etwas Älteres einspielst.",
      fr: "Réglages → Sauvegarde écrit <strong>toute la base</strong> — repas, courses et nuits dans un seul fichier SQLite — vers un emplacement choisi dans Fichiers. Restaurer remplace la base actuelle par ce fichier : sauvegardez avant de réinstaller quelque chose d'ancien.",
      es: "Ajustes → Copia de seguridad escribe <strong>toda la base de datos</strong> —comidas, carreras y noches en un archivo SQLite— en una ubicación que elijas en Archivos. Restaurar reemplaza la base actual por ese archivo, así que haz copia antes de restaurar algo antiguo."
    },
    "sup.backup.note": {
      de: "Der Laufen-Tab hat weiterhin keinen eigenen Import — ein Weg über die gemeinsame Datei genügt. Ein einzelner Lauf aus einer anderen App kommt stattdessen hier herein: Einstellungen → Datensicherung → GPX-Lauf importieren. Die Schritte stehen im nächsten Abschnitt.",
      fr: "L'onglet Course n'a toujours pas d'import à lui — un seul chemin sur le fichier partagé suffit. Une course isolée venue d'une autre app passe ici : Réglages → Sauvegarde → Importer une course GPX. Les étapes suivent.",
      es: "La pestaña Carrera sigue sin importación propia: un solo camino sobre el archivo compartido basta. Una carrera suelta de otra app entra por aquí: Ajustes → Copia de seguridad → Importar carrera GPX. Los pasos están en la sección siguiente."
    },
    "sup.backup.p2a": { de: "Deine Fotos und Sprachnotizen sind eigene Dateien unter", fr: "Vos photos et notes vocales sont des fichiers séparés sous", es: "Tus fotos y notas de voz son archivos aparte en" },
    "sup.backup.p2b": { de: "Eine Datenbanksicherung enthält sie nicht, also kopiere diesen Ordner mit, wenn du sie behalten willst.", fr: "Une sauvegarde de la base ne les inclut pas : copiez aussi ce dossier si vous voulez les garder.", es: "Una copia de la base de datos no las incluye, así que copia también esa carpeta si quieres conservarlas." },

    "sup.runningair.title": { de: "Einen Lauf aus einer anderen App importieren", fr: "Importer une course depuis une autre app", es: "Importar una carrera desde otra app" },
    "sup.runningair.p1": {
      de: "Ein anderswo aufgezeichneter Lauf lässt sich als <code>.gpx</code>-Datei übernehmen — dem Format, das jede Trainings-App und jede Kartenwebseite schreibt. Exportiere den Lauf dort als GPX und öffne dann in Spendly FitFlow <strong>Einstellungen → Datensicherung → GPX-Lauf importieren</strong>.",
      fr: "Une course enregistrée ailleurs peut être reprise sous forme de fichier <code>.gpx</code> — le format que toutes les apps d'entraînement et tous les sites de cartes écrivent. Exportez la course en GPX, puis dans Spendly FitFlow ouvrez <strong>Réglages → Sauvegarde → Importer une course GPX</strong>.",
      es: "Una carrera grabada en otro sitio se puede traer como archivo <code>.gpx</code> — el formato que escriben todas las apps de entrenamiento y las webs de mapas. Exporta la carrera en GPX y luego, en Spendly FitFlow, abre <strong>Ajustes → Copia de seguridad → Importar carrera GPX</strong>."
    },
    "sup.runningair.p2": {
      de: "Strecke, Punkte und Höhenprofil werden aus der Datei gelesen, und die Distanz wird aus den Koordinaten neu berechnet statt geglaubt. Der Lauf steht danach in Liste, Kalender, Monatsdiagramm und GPX-Export wie ein hier aufgezeichneter. Deine Mahlzeiten, deine Nächte und dein Profil bleiben genau, wie sie sind, und eine Datei, die dieses Gerät schon hat, wird abgelehnt statt doppelt importiert.",
      fr: "Le parcours, ses points et son dénivelé sont lus dans le fichier, et la distance est recalculée à partir des coordonnées plutôt que supposée. La course figure ensuite dans la liste, le calendrier, le graphique mensuel et l'export GPX comme une course enregistrée ici. Vos repas, vos nuits et votre profil restent exactement tels quels, et un fichier que cet appareil possède déjà est refusé au lieu d'être importé deux fois.",
      es: "La ruta, sus puntos y su desnivel se leen del archivo, y la distancia se recalcula a partir de las coordenadas en vez de darse por buena. La carrera aparece luego en la lista, el calendario, el gráfico mensual y la exportación GPX como una grabada aquí. Tus comidas, tus noches y tu perfil quedan exactamente como están, y un archivo que este dispositivo ya tiene se rechaza en lugar de importarse dos veces."
    },
    "sup.runningair.p3": {
      de: "Eine GPX-Datei ohne <code>&lt;time&gt;</code>-Elemente lässt sich trotzdem importieren: die Strecke ist da, das Tempo nicht — und die App sagt das, statt eines zu erfinden.",
      fr: "Un fichier GPX sans éléments <code>&lt;time&gt;</code> s'importe quand même : le parcours est là, l'allure non — et l'app le dit au lieu d'en inventer une.",
      es: "Un archivo GPX sin elementos <code>&lt;time&gt;</code> se importa igual: la ruta está, el ritmo no, y la app lo dice en vez de inventarlo."
    },
    "sup.runningair.note": {
      de: "Importierte Läufe tragen keinen Kalorienwert. Eine GPX-Datei weiß nicht, wie schwer du an dem Tag warst, wie alt und welches Geschlecht — und diese App rät nicht aus dem heutigen Profil.",
      fr: "Les courses importées n'ont pas de valeur calorique. Un fichier GPX ne sait pas votre poids, votre âge ni votre sexe ce jour-là, et cette app ne devine pas à partir du profil du jour.",
      es: "Las carreras importadas no llevan cifra de calorías. Un archivo GPX no sabe tu peso, tu edad ni tu sexo ese día, y esta app no lo adivina con el perfil de hoy."
    },
    "sup.runningair.p4": {
      de: "Der Import liegt unter Einstellungen → Datensicherung und gehört damit zur lebenslangen Mitgliedschaft wie der Rest dieses Bildschirms. Nichts wird hochgeladen: die gewählte Datei wird auf deinem Gerät gelesen.",
      fr: "L'import se trouve dans Réglages → Sauvegarde : il fait donc partie de l'abonnement à vie, comme le reste de cet écran. Rien n'est envoyé : le fichier choisi est lu sur votre appareil.",
      es: "La importación está en Ajustes → Copia de seguridad, así que forma parte de la Membresía de por vida como el resto de esa pantalla. Nada se sube: el archivo elegido se lee en tu dispositivo."
    },

    "sup.export.title": { de: "Läufe exportieren — und was die obere Leiste im Laufen-Tab macht", fr: "Exporter des courses, et ce que fait la barre du haut de Course", es: "Exportar carreras y qué hace la barra superior de Carrera" },
    "sup.export.p1": {
      de: "Die obere Leiste im Laufen-Tab trägt an jedem Ende ein Symbol, und keines davon ist ein Wort. Der <strong>Kalender</strong> links öffnet die Statistik: das Monatsraster, eine Zeile pro Jahr und eine Zeile pro Monat. Dasselbe Raster steht auch auf dem Startbildschirm des Laufen-Tabs unter den Live-Werten, mit einem grünen Punkt pro Tag mit Lauf — ein Tippen darauf öffnet dieselbe Seite. Tippe auf ein Jahr, um dessen Läufe zu sehen, und wische dann nach links oder rechts, um Monat für Monat zu blättern. Der <strong>Exportpfeil</strong> rechts ist der ganze Sammel-Export — ein einziges Bedienelement.",
      fr: "La barre supérieure de l'onglet Course porte une icône à chaque extrémité, et aucune n'est un mot. Le <strong>calendrier</strong> à gauche ouvre les statistiques : la grille du mois, une ligne par année et une ligne par mois. La même grille figure aussi sur l'écran d'accueil de l'onglet Course, sous les valeurs en direct, avec un point vert par jour couru — la toucher ouvre le même écran. Touchez une année pour voir ses courses, puis balayez vers la gauche ou la droite pour passer de mois en mois. La <strong>flèche d'export</strong> à droite, c'est tout l'export groupé, en un seul contrôle.",
      es: "La barra superior de la pestaña Carrera tiene un icono en cada extremo, y ninguno es una palabra. El <strong>calendario</strong> de la izquierda abre las estadísticas: la cuadrícula del mes, una fila por año y una fila por mes. La misma cuadrícula aparece también en la pantalla de inicio de Carrera, bajo los valores en vivo, con un punto verde por cada día con carrera; tocarla abre esa misma pantalla. Toca un año para ver sus carreras y luego desliza a izquierda o derecha para pasar de un mes a otro. La <strong>flecha de exportar</strong> de la derecha es toda la exportación por lotes, en un solo control."
    },
    "sup.export.p2": {
      de: "Zum Exportieren tippst du auf den Pfeil, markierst die gewünschten Läufe — antippen oder nach rechts wischen — und tippst erneut auf den Pfeil. Das Teilen-Menü öffnet sich mit einer GPX-Datei pro Lauf, bereit für Dateien, Nachrichten oder eine andere App. <strong>Fertig</strong> verlässt die Auswahl ohne Export, <strong>Löschen</strong> entfernt die markierten Läufe.",
      fr: "Pour exporter des courses, touchez la flèche, cochez les courses voulues — touchez une ligne, ou balayez-la vers la droite — puis touchez à nouveau la flèche. La feuille de partage s'ouvre avec un fichier GPX par course, prêt pour Fichiers, un message ou une autre app. <strong>Terminé</strong> quitte la sélection sans exporter, <strong>Supprimer</strong> supprime les courses cochées.",
      es: "Para exportar carreras, toca la flecha, marca las carreras que quieras —toca una fila o deslízala a la derecha— y vuelve a tocar la flecha. Se abre la hoja de compartir con un archivo GPX por carrera, listo para Archivos, un mensaje u otra app. <strong>Listo</strong> sale de la selección sin exportar y <strong>Eliminar</strong> borra las carreras marcadas."
    },
    "sup.export.p3": { de: "Du kannst auch exportieren, ohne etwas zu markieren. Das Teilen-Symbol bei einem Lauf und das bei einem Monat bietet zwei Punkte: <strong>Pocket LLM</strong>, das den Assistenten mit der Zusammenfassung des Laufs im Fragefeld öffnet — die Zusammenfassung wird zusätzlich kopiert, damit du sie in jeden anderen Assistenten einfügen kannst — und <strong>GPX exportieren</strong>: Ein Lauf gibt seine eigene Datei, ein ganzer Monat eine Datei pro Lauf in einem einzigen Teilen-Menü, bereit für Dateien, eine Karten-Website oder eine andere Trainings-App.", fr: "Vous pouvez aussi exporter sans rien sélectionner. Le bouton de partage d’une course, comme celui d’un mois, propose deux éléments : <strong>Pocket LLM</strong>, qui ouvre l’assistant avec le résumé de la course déjà dans son champ de question — le résumé est aussi copié, pour être collé dans n’importe quel autre assistant — et <strong>Exporter en GPX</strong> : une course donne son propre fichier, un mois entier donne un fichier par course dans une seule feuille de partage, prêt pour Fichiers, un site de cartes ou une autre app d’entraînement.", es: "También puedes exportar sin marcar nada. El botón de compartir de una carrera, y el de un mes, ofrece dos elementos: <strong>Pocket LLM</strong>, que abre el asistente con el resumen de la carrera ya en su campo de pregunta —el resumen también se copia, para pegarlo en cualquier otro asistente— y <strong>Exportar GPX</strong>: una carrera da su propio archivo y un mes entero da un archivo por carrera en una sola hoja de compartir, listo para Archivos, una web de mapas u otra app de entrenamiento." },
    "sup.export.note": {
      de: "Ein Lauf ohne brauchbaren Standortpunkt hat keine Strecke zum Schreiben und erzeugt deshalb keine Datei. Draußen mit aktivem „Genauen Standort“ aufgenommen, gibt es eine.",
      fr: "Une course sans point de localisation exploitable n'a pas de parcours à écrire : elle ne produit donc aucun fichier. Enregistrez dehors, avec la localisation précise activée, et il y en aura un.",
      es: "Una carrera sin ningún punto de ubicación usable no tiene ruta que escribir, así que no produce archivo. Grábala al aire libre con la ubicación precisa activada y lo tendrá."
    },

    "sup.years.title": { de: "Jahressummen", fr: "Totaux annuels", es: "Totales anuales" },
    "sup.years.p1": {
      de: "Die Statistik listet unter dem Kalender <strong>eine Zeile pro Jahr</strong>: die Distanz des Jahres, seine Läufe und deren Gesamtzeit. Ein Tipp auf ein Jahr öffnet dessen Läufe, beginnend im Januar — oder im frühesten Monat des Jahres, wenn du später angefangen hast —, und ein Wischen führt zum nächsten Monat.",
      fr: "Les statistiques listent <strong>une ligne par année</strong> sous le calendrier : la distance de l'année, ses courses et leur durée totale. Toucher une année ouvre ses courses, à partir de janvier — ou du premier mois que l'année contient, si vous avez commencé plus tard — et un balayage passe au mois suivant.",
      es: "Las estadísticas listan <strong>una fila por año</strong> bajo el calendario: la distancia del año, sus carreras y su tiempo total. Tocar un año abre sus carreras, empezando en enero —o en el primer mes que tenga el año, si empezaste más tarde— y un deslizamiento pasa al mes siguiente."
    },
    "sup.years.p2": {
      de: "Die Summen stammen aus denselben Monatszeilen, die die Seite zeigt — ein Jahr kann den Monaten darunter also nie widersprechen, und ein beendeter Lauf landet immer in dem Jahr, in dem du gerade bist.",
      fr: "Les totaux sont la somme des lignes mensuelles affichées par la page : une année ne peut donc pas contredire les mois en dessous, et une course terminée arrive toujours dans l'année où vous êtes.",
      es: "Los totales se suman de las mismas filas mensuales que muestra la página, así que un año nunca puede contradecir los meses de abajo, y una carrera terminada siempre cae en el año en que estás."
    },
    "sup.run.title":    { de: "Warum ein Lauf mein Kalorienbudget nicht verändert hat", fr: "Pourquoi une course n'a pas changé mon budget calorique", es: "Por qué una carrera no cambió mi presupuesto calórico" },
    "sup.run.p1a":      { de: "Ein Lauf zählt erst, wenn er <strong>beendet</strong> ist und mindestens zwei Streckenpunkte hat.", fr: "Une course ne compte qu'une fois <strong>terminée</strong> et avec au moins deux points de trace.", es: "Una carrera solo cuenta cuando ha <strong>terminado</strong> y tiene al menos dos puntos de ruta." },
    "sup.run.p1b":      { de: "Wurde er ohne brauchbare Strecke verworfen, werden keine Kalorien geschrieben.", fr: "Si elle a été écartée faute de parcours exploitable, aucune calorie n'est écrite.", es: "Si se descartó por no tener una ruta usable, no se escriben calorías." },
    "sup.run.p2":       { de: "Sieht die Zahl falsch aus, prüfe in dieser Reihenfolge:", fr: "Si le chiffre semble faux, vérifiez dans cet ordre :", es: "Si la cifra parece incorrecta, comprueba en este orden:" },
    "sup.run.b1":       { de: "Einstellungen → Ziele — Gewicht, Größe, Alter und Geschlecht. Die Schätzung geht pro Kilogramm Körpergewicht, ein veraltetes Gewicht verschiebt jeden Lauf.", fr: "Réglages → Objectifs — poids, taille, âge et sexe. L'estimation est par kilogramme de poids corporel : un poids obsolète décale chaque course.", es: "Ajustes → Objetivos: peso, altura, edad y sexo. La estimación va por kilogramo de peso corporal, así que un peso antiguo desplaza cada carrera." },
    "sup.run.b2":       { de: "Ob der Lauf im Laufen-Tab wirklich beendet ist.", fr: "Si la course est bien terminée, dans l'onglet Course.", es: "Si la carrera está realmente terminada, en la pestaña Carrera." },
    "sup.run.b3":       { de: "Ob der Tag des Laufs der Tag ist, den du ansiehst. Ein Lauf, der vor Mitternacht startet, gehört zu dem Tag, an dem er begann.", fr: "Si le jour de la course est celui que vous regardez. Une course commencée avant minuit appartient au jour où elle a commencé.", es: "Si el día de la carrera es el que estás mirando. Una carrera empezada antes de medianoche pertenece al día en que empezó." },
    "sup.run.p3": {
      de: "Kalorien werden beim Beenden eines Laufs eingefroren. Dein Gewicht später zu ändern schreibt vergangene Läufe nicht um — das ist Absicht, damit die Historie nachvollziehbar bleibt.",
      fr: "Les calories sont figées à la fin d'une course. Modifier votre poids plus tard ne réécrit pas les courses passées : c'est volontaire, pour que l'historique reste vérifiable.",
      es: "Las calorías se congelan al terminar la carrera. Cambiar tu peso después no reescribe carreras pasadas: es deliberado, para que el historial siga siendo auditable."
    },

    "sup.loc.title":    { de: "Standort und Hintergrundaufzeichnung", fr: "Localisation et enregistrement en arrière-plan", es: "Ubicación y grabación en segundo plano" },
    "sup.loc.b1a":      { de: "Erlaube <strong>genauen Standort</strong>.", fr: "Autorisez la <strong>position précise</strong>.", es: "Permite la <strong>ubicación precisa</strong>." },
    "sup.loc.b1b":      { de: "Ohne sie meldet iOS etwa 5 km Genauigkeit und es kann keine Strecke gezeichnet werden.", fr: "Sans elle, iOS ne fournit qu'une précision d'environ 5 km et aucun parcours ne peut être tracé.", es: "Sin ella, iOS informa de unos 5 km de precisión y no se puede dibujar ninguna ruta." },
    "sup.loc.b2a":      { de: "Erlaube <strong>Immer</strong>,", fr: "Autorisez <strong>Toujours</strong>,", es: "Permite <strong>Siempre</strong>," },
    "sup.loc.b2b":      { de: "wenn die Strecke bei gesperrtem Bildschirm oder im Hintergrund weiterlaufen soll.", fr: "si vous voulez que le parcours continue écran verrouillé ou en arrière-plan.", es: "si quieres que la ruta siga grabándose con la pantalla bloqueada o en segundo plano." },
    "sup.loc.b3a":      { de: "Steht der Status lange auf <em>Suchen</em>,", fr: "Si le statut reste longtemps sur <em>Recherche</em>,", es: "Si el estado sigue en <em>Buscando</em> mucho tiempo," },
    "sup.loc.b3b":      { de: "bist du drinnen oder in einer Häuserschlucht. Geh nach draußen; der Rekorder versucht es weiter.", fr: "vous êtes à l'intérieur ou dans un canyon urbain. Sortez ; l'enregistreur continue d'essayer.", es: "estás dentro de un edificio o en un cañón urbano. Sal fuera; el grabador sigue intentándolo." },
    "sup.loc.b4a":      { de: "Der Energiesparmodus kann Standortaktualisierungen drosseln.", fr: "Le mode Économie d'énergie peut limiter les mises à jour de localisation.", es: "El modo de bajo consumo puede limitar las actualizaciones de ubicación." },
    "sup.loc.b4b":      { de: "Für einen langen Lauf schalte ihn aus.", fr: "Pour une longue course, désactivez-le.", es: "Para una carrera larga, desactívalo." },

    "sup.widget.title": { de: "Die Widgets", fr: "Les widgets", es: "Los widgets" },
    "sup.widget.sleep.a": { de: "Schlafen", fr: "Sommeil", es: "Sueño" },
    "sup.widget.sleep.b": { de: "Tippe auf <strong>Start</strong>, wenn du ins Bett gehst, und auf <strong>Stopp</strong>, wenn du aufwachst; <strong>Details ergänzen</strong> öffnet das Formular der Nacht. Die App importiert die Nacht beim nächsten Öffnen. Wenn du „Stopp“ vergisst und zugestimmt hast, schlägt sie anhand der Bewegung eine Aufwachzeit vor; sie öffnet das Formular, und gespeichert wird erst nach deiner Bestätigung. Im automatischen Modus musst du „Start“ nicht antippen – FitFlow erkennt Schlafbeginn und Aufwachzeit aus einer langen Ruhephase innerhalb deines Zeitfensters, wenn du die App öffnest.", fr: "Touchez <strong>Démarrer</strong> au coucher et <strong>Arrêter</strong> au réveil ; <strong>Ajouter des détails</strong> ouvre le formulaire de la nuit. L’app importe la nuit à la prochaine ouverture. Si vous oubliez « Arrêter » et avez activé l’option, elle suggère une heure de réveil à partir de l’historique de mouvement ; le formulaire s’ouvre et rien n’est enregistré avant votre confirmation. En mode automatique, vous ne touchez jamais « Démarrer » : FitFlow déduit le coucher et le réveil d’une longue période d’immobilité dans votre fenêtre horaire à l’ouverture de l’app.", es: "Toca <strong>Iniciar</strong> al acostarte y <strong>Parar</strong> al despertar; <strong>Añadir detalles</strong> abre el formulario de la noche. La app importa la noche la próxima vez que la abras. Si olvidas pulsar «Detener» y has activado la opción, la app puede sugerir una hora de despertar a partir del historial de movimiento; abre el formulario y no se guarda nada hasta que lo confirmes. En modo automático nunca tocas «Iniciar»: FitFlow infiere la hora de acostarte y de despertar de un largo periodo de inactividad dentro de tu ventana horaria al abrir la app." },
    "sup.widget.meal.a": { de: "Mahlzeit hinzufügen", fr: "Ajouter un repas", es: "Añadir comida" },
    "sup.widget.meal.b": { de: "Zeigt, was von den heutigen Kalorien übrig ist und wie viele Mahlzeiten erfasst sind. Antippen öffnet das Mahlzeiten-Formular.", fr: "Affiche ce qu’il reste des calories du jour et le nombre de repas saisis. Touchez pour ouvrir le formulaire de repas.", es: "Muestra lo que queda de las calorías de hoy y cuántas comidas hay registradas. Tócalo para abrir el formulario de comida." },
    "sup.widget.run.a": { de: "Laufsteuerung", fr: "Commandes de course", es: "Controles de carrera" },
    "sup.widget.run.b": { de: "<strong>Start</strong> öffnet die App, denn nur sie kann eine GPS-Aufzeichnung beginnen. Während ein Lauf läuft, wirken <strong>Pause</strong> und <strong>Beenden</strong> direkt vom Home-Bildschirm; ist er pausiert, öffnen diese Tasten die App, in der du fortsetzen oder beenden kannst. Die kleine Größe zeigt Uhr und zwei Symboltasten, die mittlere beschriftet beide.", fr: "<strong>Démarrer</strong> ouvre l’app, car elle seule peut lancer un enregistrement GPS. Pendant une course, <strong>Pause</strong> et <strong>Terminer</strong> agissent directement depuis l’écran d’accueil ; une fois en pause, ces boutons ouvrent l’app, où vous pouvez reprendre ou terminer. La petite taille montre l’horloge et deux boutons symboles, la moyenne les libelle.", es: "<strong>Iniciar</strong> abre la app, porque solo ella puede empezar una grabación GPS. Mientras una carrera se graba, <strong>Pausa</strong> y <strong>Terminar</strong> actúan directamente desde la pantalla de inicio; si está en pausa, esos botones abren la app, donde puedes reanudar o terminar. El tamaño pequeño muestra el reloj y dos botones de icono; el mediano los rotula." },
    "sup.widget.quick": { de: "Halte das App-Symbol gedrückt für <strong>Mahlzeit hinzufügen</strong> — es öffnet dasselbe Formular wie das Widget.", fr: "Appuyez longuement sur l’icône de l’app pour <strong>Ajouter un repas</strong> — cela ouvre le même formulaire que le widget.", es: "Mantén pulsado el icono de la app para <strong>Añadir comida</strong>: abre el mismo formulario que el widget." },
    "sup.widget.b4": { de: "Eine Laufkarte, die nach einem erzwungenen Beenden der App weiterzählt, ist veraltet: der Recorder veröffentlicht sie, also korrigiert sie sich beim nächsten Öffnen der App.", fr: "Une carte de course qui continue de compter après la fermeture forcée de l’app est périmée : c’est l’enregistreur qui la publie, elle se corrige donc à la prochaine ouverture.", es: "Una tarjeta de carrera que sigue contando tras forzar el cierre de la app está desactualizada: la publica el grabador, así que se corrige al volver a abrir la app." },
    "sup.widget.p1": {
      de: "Home-Bildschirm lange drücken → <strong>+</strong> → nach Spendly FitFlow suchen → ein Widget wählen. Es gibt drei, und keines öffnet die Datenbank: jedes zeigt, was die App zuletzt in den gemeinsamen Container geschrieben hat.",
      fr: "Appuyez longuement sur l’écran d’accueil → <strong>+</strong> → cherchez Spendly FitFlow → choisissez un widget. Il y en a trois, et aucun n’ouvre la base : chacun affiche ce que l’app a écrit en dernier dans le conteneur partagé.",
      es: "Mantén pulsada la pantalla de inicio → <strong>+</strong> → busca Spendly FitFlow → elige un widget. Hay tres, y ninguno abre la base de datos: cada uno muestra lo que la app escribió por última vez en el contenedor compartido."
    },
    "sup.widget.b1":    { de: "Steht im Widget „Nicht aktiv“, fehlt die App-Group-Berechtigung bei einem unsignierten Build. Installiere einen signierten Build aus dem App Store oder aus Xcode.", fr: "Si le widget affiche « Pas de suivi », la capacité App Group manque sur une compilation non signée. Installez une compilation signée depuis l'App Store ou Xcode.", es: "Si el widget dice «Sin seguimiento», falta la capacidad App Group en una compilación sin firmar. Instala una compilación firmada desde el App Store o Xcode." },
    "sup.widget.b2":    { de: "Eine Sitzung über 16 Stunden wird automatisch an der Grenze geschlossen statt als 30-Stunden-Nacht gespeichert.", fr: "Une session de plus de 16 heures est close automatiquement à la limite plutôt qu'enregistrée comme une nuit de 30 heures.", es: "Una sesión de más de 16 horas se cierra automáticamente en el límite en vez de guardarse como una noche de 30 horas." },
    "sup.widget.b3":    { de: "Eine Nacht unter einer Stunde wird abgelehnt, und die App sagt dir warum.", fr: "Une nuit de moins d'une heure est refusée, et l'app vous dit pourquoi.", es: "Una noche de menos de una hora se rechaza, y la app te dice por qué." },

    "sup.delete.title": { de: "Daten löschen", fr: "Supprimer des données", es: "Eliminar datos" },
    "sup.delete.b1":    { de: "<strong>Ein Eintrag</strong> — wische ihn in der App weg.", fr: "<strong>Une entrée</strong> — balayez-la dans l'app.", es: "<strong>Un registro</strong>: deslízalo en la app." },
    "sup.delete.b2":    { de: "<strong>Alles</strong> — Einstellungen → Daten → Alle Daten löschen. Mahlzeiten, Training, Wiegungen, Läufe, Nächte, Fotos, Aufnahmen und eigene Lebensmittel gehen. Die Referenz-Lebensmittelbibliothek und deine persönlichen Ziele bleiben.", fr: "<strong>Tout</strong> — Réglages → Données → Supprimer toutes les données. Repas, exercices, pesées, courses, nuits, photos, enregistrements et aliments personnalisés disparaissent. La bibliothèque de référence et vos objectifs restent.", es: "<strong>Todo</strong>: Ajustes → Datos → Eliminar todos los datos. Se van comidas, ejercicio, pesajes, carreras, noches, fotos, grabaciones y alimentos propios. La biblioteca de referencia y tus objetivos personales se quedan." },
    "sup.delete.b3":    { de: "<strong>Die App</strong> — Spendly FitFlow zu löschen entfernt seinen Speicher samt Datenbank und allen Medien.", fr: "<strong>L'app</strong> — supprimer Spendly FitFlow efface son stockage, base de données et médias compris.", es: "<strong>La app</strong>: eliminar Spendly FitFlow borra su almacenamiento, incluida la base de datos y todos los medios." },
    "sup.delete.outro": { de: "Nichts wird anderswo gespeichert, es gibt also nichts, worum wir bitten müssten, es zu löschen.", fr: "Rien n'est stocké ailleurs : il n'y a donc rien à nous demander de supprimer.", es: "Nada se guarda en otro sitio, así que no hay nada que pedirnos que borremos." },

    "sup.lang.title":   { de: "Sprache, Einheiten und Formatierung", fr: "Langue, unités et formatage", es: "Idioma, unidades y formato" },
    "sup.lang.p1": {
      de: "Einstellungen → App → Sprache wechselt ohne Neustart zwischen System, English, Deutsch, Français und Español. Datums- und Dezimalformat folgen der gewählten Sprache, nicht dem Gerät.",
      fr: "Réglages → App → Langue bascule sans relance entre Système, English, Deutsch, Français et Español. Les dates et séparateurs décimaux suivent la langue choisie, pas l'appareil.",
      es: "Ajustes → App → Idioma cambia sin reiniciar entre Sistema, English, Deutsch, Français y Español. Las fechas y los separadores decimales siguen el idioma elegido, no el dispositivo."
    },
    "sup.lang.p2": {
      de: "Distanzen und Tempo beim Laufen folgen dem Umschalter metrisch/imperial im Laufen-Tab.",
      fr: "Les distances et allures de course suivent le sélecteur métrique/impérial de l'onglet Course.",
      es: "Las distancias y el ritmo de carrera siguen el selector métrico/imperial de la pestaña Carrera."
    },

    "sup.wrong.title":  { de: "Etwas stimmt nicht", fr: "Quelque chose ne va pas", es: "Algo va mal" },
    "sup.wrong.open.t": { de: "Die App öffnet nicht", fr: "L'app ne s'ouvre pas", es: "La app no se abre" },
    "sup.wrong.open.b": {
      de: "Du siehst einen Bildschirm, der sagt, dass die Datenbank nicht geöffnet werden konnte. Deine vorhandenen Daten wurden nicht gelöscht. Gib etwas Speicher frei und öffne erneut; bleibt es dabei, schreib uns mit der angezeigten Meldung.",
      fr: "Un écran indique que la base de données n'a pas pu être ouverte. Vos données existantes n'ont pas été supprimées. Libérez de l'espace et rouvrez ; si cela persiste, écrivez-nous avec le message affiché.",
      es: "Verás una pantalla que dice que no se pudo abrir la base de datos. Tus datos existentes no se han borrado. Libera espacio y vuelve a abrir; si persiste, escríbenos con el mensaje que aparezca."
    },
    "sup.wrong.num.t":  { de: "Zahlen sehen unmöglich aus", fr: "Les chiffres semblent impossibles", es: "Las cifras parecen imposibles" },
    "sup.wrong.num.b": {
      de: "Prüfe zuerst Einstellungen → Ziele — ein vertipptes Geburtsjahr oder Gewicht pflanzt sich in jedes Ziel und jede Schätzung fort. Der Ziele-Bildschirm zeigt Grundumsatz und Gesamtumsatz, dort ist der Fehler meist sichtbar.",
      fr: "Vérifiez d'abord Réglages → Objectifs — une année de naissance ou un poids mal saisi se propage dans chaque cible et chaque estimation. L'écran Objectifs affiche le métabolisme de base et la dépense totale : l'erreur y est généralement visible.",
      es: "Comprueba primero Ajustes → Objetivos: un año de nacimiento o un peso mal escritos se propagan a cada objetivo y a cada estimación. La pantalla de Objetivos muestra el metabolismo basal y el gasto total, donde el error suele verse."
    },
    "sup.wrong.diag.t": { de: "Diagnose", fr: "Diagnostic", es: "Diagnóstico" },
    "sup.wrong.diag.b": {
      de: "Einstellungen → Daten → <strong>Diagnose teilen</strong> erzeugt ein Textprotokoll des laufenden Monats. Es enthält keine personenbezogenen Daten über das hinaus, was du in die App eingegeben hast, und verlässt das Gerät nur, wenn du es selbst teilst.",
      fr: "Réglages → Données → <strong>Partager le diagnostic</strong> produit un journal texte du mois en cours. Il ne contient rien de personnel au-delà de ce que vous avez saisi, et ne quitte l'appareil que si vous le partagez.",
      es: "Ajustes → Datos → <strong>Compartir diagnóstico</strong> genera un registro de texto del mes en curso. No contiene datos personales más allá de lo que escribiste en la app, y solo sale del dispositivo si lo compartes tú."
    }
  };

  function normalise(code) {
    if (!code) return null;
    code = code.toLowerCase();
    if (code.indexOf("de") === 0) return "de";
    if (code.indexOf("fr") === 0) return "fr";
    if (code.indexOf("es") === 0) return "es";
    if (code.indexOf("en") === 0) return "en";
    return null;
  }

  function stored() {
    try { return localStorage.getItem("fitflow.lang"); } catch (e) { return null; }
  }

  function fromQuery() {
    var m = /[?&]lang=([^&]+)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function chosen() {
    var code = normalise(fromQuery()) || normalise(stored());
    if (code) return code;
    // Nothing chosen: follow the device, but only for a language we actually have.
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language;
    return normalise(nav) || "en";
  }

  function apply(code) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      // English is the text that already ships in the HTML, so it has no dictionary entry.
      var entry = code === "en" ? null : STRINGS[key];
      var value = entry ? entry[code] : undefined;

      // `typeof value === "string"` — NOT `value !== undefined`. With English, `entry` is null so
      // `value` is null, and `null !== undefined` is true: every element would be assigned null and
      // wiped to an empty string. That is exactly how the English page came up blank.
      if (typeof value === "string") {
        if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
        else el.textContent = value;
      } else if (el.hasAttribute("data-i18n-orig")) {
        // Back to the English that shipped in the HTML.
        var orig = el.getAttribute("data-i18n-orig");
        if (el.hasAttribute("data-i18n-html")) el.innerHTML = orig;
        else el.textContent = orig;
      }
    });
    document.documentElement.lang = code;
    var picker = document.querySelector("[data-lang-picker]");
    if (picker) picker.value = code;
  }

  function remember() {
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      if (!node.hasAttribute("data-i18n-orig")) {
        node.setAttribute("data-i18n-orig",
          node.hasAttribute("data-i18n-html") ? node.innerHTML : node.textContent);
      }
    });
    var picker = document.querySelector("[data-lang-picker]");
    if (picker) {
      // The options ship in the HTML so the control is usable before this file runs.
      picker.addEventListener("change", function () {
        var code = picker.value;
        try { localStorage.setItem("fitflow.lang", code); } catch (e) {}
        apply(code);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    remember();
    apply(chosen());
  });
})();
