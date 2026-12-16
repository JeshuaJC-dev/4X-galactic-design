/* ---------- idiomas: el juego está escrito en español; este módulo traduce la interfaz al vuelo ---------- */
// Cada línea de TRT: español|inglés|portugués|francés|alemán. {0}, {1}… son huecos para números o nombres.
// Los textos se traducen al aparecer en pantalla (MutationObserver) y en el mapa (label). Lo que no esté aquí sigue en español.
const LANGS={es:'Español',en:'English',pt:'Português',fr:'Français',de:'Deutsch'};
const LANG=(()=>{try{const o=JSON.parse(localStorage.getItem('imperios-vacio-opciones'))||{};if(o.lang&&LANGS[o.lang])return o.lang}catch(e){}
 const n=(navigator.language||'es').slice(0,2).toLowerCase();return LANGS[n]?n:'es'})();
const TRT=`Guardar|Save|Guardar|Sauvegarder|Speichern
Opciones|Options|Opções|Options|Optionen
Ayuda|Help|Ajuda|Aide|Hilfe
Menú|Menu|Menu|Menu|Menü
Resumen del imperio|Empire overview|Resumo do império|Aperçu de l’empire|Imperiumsübersicht
Lista|List|Lista|Liste|Liste
Fin del turno|End turn|Fim do turno|Fin du tour|Runde beenden
Planeta|Planet|Planeta|Planète|Planet
Desplegar ▾|Expand ▾|Expandir ▾|Déplier ▾|Ausklappen ▾
Plegar ▴|Collapse ▴|Recolher ▴|Replier ▴|Einklappen ▴
Plegar|Collapse|Recolher|Replier|Einklappen
Estrategia espacial por turnos|Turn-based space strategy|Estratégia espacial por turnos|Stratégie spatiale au tour par tour|Rundenbasierte Weltraumstrategie
Coloniza mundos lejanos, investiga, negocia con imperios extraños y conquista una galaxia que no espera a nadie.|Colonize distant worlds, research, negotiate with strange empires and conquer a galaxy that waits for no one.|Colonize mundos distantes, investigue, negocie com impérios estranhos e conquiste uma galáxia que não espera por ninguém.|Colonisez des mondes lointains, recherchez, négociez avec des empires étranges et conquérez une galaxie qui n’attend personne.|Besiedle ferne Welten, forsche, verhandle mit fremden Imperien und erobere eine Galaxis, die auf niemanden wartet.
Continuar|Continue|Continuar|Continuer|Fortsetzen
Nueva partida|New game|Novo jogo|Nouvelle partie|Neues Spiel
Tutorial|Tutorial|Tutorial|Tutoriel|Tutorial
Galaxia guiada · no afecta a tus partidas|Guided galaxy · does not affect your games|Galáxia guiada · não afeta os seus jogos|Galaxie guidée · n’affecte pas vos parties|Geführte Galaxie · beeinflusst deine Spiele nicht
Desafío semanal|Weekly challenge|Desafio semanal|Défi hebdomadaire|Wöchentliche Herausforderung
Gran galaxia|Large galaxy|Galáxia grande|Grande galaxie|Große Galaxie
Partidas guardadas|Saved games|Jogos guardados|Parties sauvegardées|Gespeicherte Spiele
Logros|Achievements|Conquistas|Succès|Erfolge
Cómo jugar|How to play|Como jogar|Comment jouer|Spielanleitung
Créditos|Credits|Créditos|Crédits|Mitwirkende
Parches|Patch notes|Notas de atualização|Notes de version|Patchnotes
Notas de parche|Patch notes|Notas de atualização|Notes de version|Patchnotes
Versión {0}|Version {0}|Versão {0}|Version {0}|Version {0}
Tu especie|Your species|A sua espécie|Votre espèce|Deine Spezies
Galaxia y rivales|Galaxy and rivals|Galáxia e rivais|Galaxie et rivaux|Galaxie und Rivalen
Formas de ganar|Ways to win|Formas de vencer|Façons de gagner|Siegbedingungen
Galaxia concreta|Specific galaxy|Galáxia específica|Galaxie précise|Bestimmte Galaxie
Semilla|Seed|Semente|Graine|Startwert
Al azar|Random|Aleatória|Au hasard|Zufällig
Aleatoria|Random|Aleatória|Aléatoire|Zufällig
Semilla de la galaxia|Galaxy seed|Semente da galáxia|Graine de la galaxie|Startwert der Galaxie
Se perderá la partida en curso.|The current game will be lost.|O jogo em curso será perdido.|La partie en cours sera perdue.|Das laufende Spiel geht verloren.
Fundar imperio|Found empire|Fundar império|Fonder l’empire|Imperium gründen
Volver|Back|Voltar|Retour|Zurück
Atrás|Back|Atrás|Retour|Zurück
Logros y desafíos|Achievements and challenges|Conquistas e desafios|Succès et défis|Erfolge und Herausforderungen
Avance automático|Auto-advance|Avanço automático|Avance automatique|Automatischer Ablauf
Velocidad|Speed|Velocidade|Vitesse|Geschwindigkeit
Hecho|Done|Feito|Terminé|Fertig
Suceso|Event|Evento|Événement|Ereignis
Ir al planeta|Go to planet|Ir ao planeta|Aller à la planète|Zum Planeten
Buscador galáctico|Galactic search|Pesquisa galáctica|Recherche galactique|Galaxiesuche
Todos|All|Todos|Tous|Alle
★ Legendarios|★ Legendary|★ Lendários|★ Légendaires|★ Legendär
Puertas|Gates|Portais|Portes|Tore
Mis planetas|My planets|Os meus planetas|Mes planètes|Meine Planeten
Mis flotas|My fleets|As minhas frotas|Mes flottes|Meine Flotten
Cerrar|Close|Fechar|Fermer|Schließen
Fin de la partida|Game over|Fim do jogo|Fin de la partie|Spielende
Seguir jugando|Keep playing|Continuar a jogar|Continuer à jouer|Weiterspielen
Ver el mapa|View the map|Ver o mapa|Voir la carte|Karte ansehen
Menú principal|Main menu|Menu principal|Menu principal|Hauptmenü
Gráficas de la partida|Game charts|Gráficos do jogo|Graphiques de la partie|Spieldiagramme
Volver al mapa|Back to map|Voltar ao mapa|Retour à la carte|Zurück zur Karte
Imperio|Empire|Império|Empire|Imperium
Música ambiental|Ambient music|Música ambiente|Musique d’ambiance|Ambientmusik
Música ambiental espacial|Space ambient music|Música ambiente espacial|Musique d’ambiance spatiale|Weltraum-Ambientmusik
Silenciar sonidos|Mute sounds|Silenciar sons|Couper les sons|Töne stummschalten
Sonido|Sound|Som|Son|Ton
Mapa galáctico|Galaxy map|Mapa galáctico|Carte galactique|Galaxiekarte
Paneles de mando|Command panels|Painéis de comando|Panneaux de commande|Befehlsfenster
Minimapa|Minimap|Minimapa|Mini-carte|Minikarte
Cerrar panel|Close panel|Fechar painel|Fermer le panneau|Fenster schließen
Acercar|Zoom in|Aproximar|Zoom avant|Vergrößern
Alejar|Zoom out|Afastar|Zoom arrière|Verkleinern
Centrar en tu mundo natal|Center on your homeworld|Centrar no seu mundo natal|Centrer sur votre monde natal|Auf Heimatwelt zentrieren
Opciones del avance automático|Auto-advance options|Opções do avanço automático|Options de l’avance automatique|Optionen für automatischen Ablauf
Auto|Auto|Auto|Auto|Auto
Diplomacia|Diplomacy|Diplomacia|Diplomatie|Diplomatie
Mercado|Market|Mercado|Marché|Markt
Registro|Log|Registo|Journal|Protokoll
oferta|offer|oferta|offre|Angebot
voto|vote|voto|vote|Abstimmung
explorando|exploring|a explorar|exploration|erkundet
sin órdenes|no orders|sem ordens|sans ordres|ohne Befehle
en guardia|on guard|de guarda|en garde|in Bereitschaft
Sin naves.|No ships.|Sem naves.|Aucun vaisseau.|Keine Schiffe.
Buscar planeta o flota…|Search planet or fleet…|Procurar planeta ou frota…|Chercher planète ou flotte…|Planet oder Flotte suchen…
Objetivos|Objectives|Objetivos|Objectifs|Ziele
Planetas|Planets|Planetas|Planètes|Planeten
Flotas y naves|Fleets and ships|Frotas e naves|Flottes et vaisseaux|Flotten und Schiffe
{0} cumplidos|{0} completed|{0} cumpridos|{0} accomplis|{0} erfüllt
Mapa|Map|Mapa|Carte|Karte
Clima|Climate|Clima|Climat|Klima
Recursos|Resources|Recursos|Ressources|Ressourcen
Diplo|Diplo|Diplo|Diplo|Diplo
Rasgos|Traits|Traços|Traits|Merkmale
Comercio|Trade|Comércio|Commerce|Handel
Vista galáctica|Galaxy view|Vista galáctica|Vue galactique|Galaxieansicht
Sistema|System|Sistema|Système|System
Sistema {0}|System {0}|Sistema {0}|Système {0}|System {0}
Resumen|Summary|Resumo|Résumé|Übersicht
Edificios|Buildings|Edifícios|Bâtiments|Gebäude
Astillero|Shipyard|Estaleiro|Chantier naval|Werft
Más|More|Mais|Plus|Mehr
Minas|Mines|Minas|Mines|Minen
Fábricas|Factories|Fábricas|Usines|Fabriken
Laboratorios|Laboratories|Laboratórios|Laboratoires|Labore
Defensas|Defenses|Defesas|Défenses|Verteidigung
Extraen mineral|Extract minerals|Extraem minério|Extraient du minerai|Fördern Erz
Producen créditos|Produce credits|Produzem créditos|Produisent des crédits|Erzeugen Credits
+1 de ciencia|+1 science|+1 de ciência|+1 science|+1 Forschung
Protegen el planeta|Protect the planet|Protegem o planeta|Protègent la planète|Schützen den Planeten
Construir|Build|Construir|Construire|Bauen
Máx|Max|Máx|Max|Max
Coste:|Cost:|Custo:|Coût :|Kosten:
Coste|Cost|Custo|Coût|Kosten
Población|Population|População|Population|Bevölkerung
Población máx. para ti|Max. population for you|População máx. para si|Population max. pour vous|Max. Bevölkerung für dich
Estabilidad|Stability|Estabilidade|Stabilité|Stabilität
Impuestos|Taxes|Impostos|Impôts|Steuern
Mineral|Minerals|Minério|Minerai|Erz
Cristal|Crystal|Cristal|Cristal|Kristall
Ciencia|Science|Ciência|Science|Forschung
Cohesión|Cohesion|Coesão|Cohésion|Zusammenhalt
Cohesión:|Cohesion:|Coesão:|Cohésion :|Zusammenhalt:
Veta de mineral|Mineral deposit|Jazida de minério|Gisement de minerai|Erzvorkommen
Veta de cristal|Crystal deposit|Jazida de cristal|Gisement de cristal|Kristallvorkommen
Veta restante|Deposit left|Jazida restante|Gisement restant|Restvorkommen
Habitabilidad|Habitability|Habitabilidade|Habitabilité|Bewohnbarkeit
No habitable|Uninhabitable|Inabitável|Inhabitable|Unbewohnbar
Datos desconocidos|Unknown data|Dados desconhecidos|Données inconnues|Unbekannte Daten
Sistema sin explorar|Unexplored system|Sistema inexplorado|Système inexploré|Unerforschtes System
Sin colonizar|Uncolonized|Não colonizado|Non colonisé|Unbesiedelt
En órbita|In orbit|Em órbita|En orbite|Im Orbit
Estación orbital|Orbital station|Estação orbital|Station orbitale|Orbitalstation
Construir estación orbital|Build orbital station|Construir estação orbital|Construire une station orbitale|Orbitalstation bauen
Módulos|Modules|Módulos|Modules|Module
Casco|Hull|Casco|Coque|Rumpf
Ataque|Attack|Ataque|Attaque|Angriff
Sensores|Sensors|Sensores|Capteurs|Sensoren
Velocidad de flota|Fleet speed|Velocidade da frota|Vitesse de la flotte|Flottengeschwindigkeit
Ataque total|Total attack|Ataque total|Attaque totale|Gesamtangriff
Naves|Ships|Naves|Vaisseaux|Schiffe
Superficie|Surface|Superfície|Surface|Oberfläche
Terraformación|Terraforming|Terraformação|Terraformation|Terraformung
Megaproyectos|Megaprojects|Megaprojetos|Mégaprojets|Megaprojekte
Megaproyecto|Megaproject|Megaprojeto|Mégaprojet|Megaprojekt
Excavación arqueológica|Archaeological dig|Escavação arqueológica|Fouille archéologique|Archäologische Ausgrabung
Iniciar excavación|Start dig|Iniciar escavação|Lancer la fouille|Ausgrabung beginnen
Construir astillero|Build shipyard|Construir estaleiro|Construire un chantier naval|Werft bauen
Tus plantillas|Your templates|Os seus modelos|Vos plans|Deine Vorlagen
Diseños estándar|Standard designs|Projetos padrão|Plans standard|Standardentwürfe
Aún no tienes plantillas de naves de guerra.|You have no warship templates yet.|Ainda não tem modelos de naves de guerra.|Vous n’avez encore aucun plan de vaisseau de guerre.|Du hast noch keine Kriegsschiffvorlagen.
Vaciar cola|Clear queue|Esvaziar fila|Vider la file|Warteschlange leeren
Construir ahora|Build now|Construir agora|Construire maintenant|Jetzt bauen
Poner en cola|Queue|Pôr na fila|Mettre en file|Einreihen
Cola llena|Queue full|Fila cheia|File pleine|Warteschlange voll
Diseñador de naves|Ship designer|Projetista de naves|Concepteur de vaisseaux|Schiffsdesigner
Diseñador|Designer|Projetista|Concepteur|Designer
Editar|Edit|Editar|Modifier|Bearbeiten
Armas|Weapons|Armas|Armes|Waffen
Aux.|Aux.|Aux.|Aux.|Hilfs.
Arma {0}|Weapon {0}|Arma {0}|Arme {0}|Waffe {0}
Defensa {0}|Defense {0}|Defesa {0}|Défense {0}|Verteidigung {0}
Auxiliar {0}|Auxiliary {0}|Auxiliar {0}|Auxiliaire {0}|Hilfsmodul {0}
elige un componente|choose a component|escolha um componente|choisissez un composant|wähle ein Modul
Vacía|Empty|Vazia|Vide|Leer
Sin efecto ni coste.|No effect, no cost.|Sem efeito nem custo.|Ni effet ni coût.|Ohne Wirkung und Kosten.
Contra|Against|Contra|Contre|Gegen
Frente al estándar|Versus standard|Face ao padrão|Par rapport au standard|Gegenüber Standard
Especial|Special|Especial|Spécial|Besonders
Se repara sola|Self-repairing|Repara-se sozinha|Auto-réparation|Selbstreparatur
Cancelar|Cancel|Cancelar|Annuler|Abbrechen
Crear plantilla|Create template|Criar modelo|Créer le plan|Vorlage erstellen
Guardar cambios|Save changes|Guardar alterações|Enregistrer|Änderungen speichern
Daño|Damage|Dano|Dégâts|Schaden
Velocidad|Speed|Velocidade|Vitesse|Geschwindigkeit
Detener|Stop|Parar|Arrêter|Stoppen
Mantener posición|Hold position|Manter posição|Tenir la position|Position halten
Quitar guardia|Stop guarding|Tirar guarda|Lever la garde|Bereitschaft aufheben
Exploración automática|Auto-explore|Exploração automática|Exploration automatique|Automatische Erkundung
Detener exploración|Stop exploring|Parar exploração|Arrêter l’exploration|Erkundung stoppen
Modernización|Refit|Modernização|Modernisation|Modernisierung
Mejorar nave|Refit ship|Melhorar nave|Moderniser le vaisseau|Schiff modernisieren
Puesto avanzado|Outpost|Posto avançado|Avant-poste|Außenposten
Almirante|Admiral|Almirante|Amiral|Admiral
Postura|Stance|Postura|Posture|Haltung
Agresiva|Aggressive|Agressiva|Agressive|Aggressiv
Defensiva|Defensive|Defensiva|Défensive|Defensiv
Evasiva|Evasive|Evasiva|Évasive|Ausweichend
Asedio|Siege|Cerco|Siège|Belagerung
Solo naves de guerra|Warships only|Só naves de guerra|Vaisseaux de guerre seulement|Nur Kriegsschiffe
Unir flotas|Merge fleets|Unir frotas|Fusionner les flottes|Flotten vereinen
Nave de guerra|Warship|Nave de guerra|Vaisseau de guerre|Kriegsschiff
Tropas de invasión|Invasion troops|Tropas de invasão|Troupes d’invasion|Invasionstruppen
Nave civil|Civilian ship|Nave civil|Vaisseau civil|Ziviles Schiff
Explorador|Scout|Explorador|Éclaireur|Späher
Colonizador|Colony ship|Colonizador|Vaisseau colonial|Kolonieschiff
Carguero|Freighter|Cargueiro|Cargo|Frachter
Transporte de tropas|Troop transport|Transporte de tropas|Transport de troupes|Truppentransporter
Fragata|Frigate|Fragata|Frégate|Fregatte
Crucero|Cruiser|Cruzador|Croiseur|Kreuzer
Destructor|Destroyer|Destróier|Destroyer|Zerstörer
Acorazado|Battleship|Couraçado|Cuirassé|Schlachtschiff
Física|Physics|Física|Physique|Physik
Ingeniería|Engineering|Engenharia|Ingénierie|Ingenieurwesen
Sociedad|Society|Sociedade|Société|Gesellschaft
Helado|Frozen|Gelado|Glacé|Eiswelt
Tundra|Tundra|Tundra|Toundra|Tundra
Oceánico|Ocean|Oceânico|Océanique|Ozeanwelt
Continental|Continental|Continental|Continental|Kontinental
Árido|Arid|Árido|Aride|Trocken
Volcánico|Volcanic|Vulcânico|Volcanique|Vulkanisch
Yermo|Barren|Ermo|Stérile|Öde
Gigante gaseoso|Gas giant|Gigante gasoso|Géante gazeuse|Gasriese
Guarnición|Garrison|Guarnição|Garnison|Garnison
Invasión|Invasion|Invasão|Invasion|Invasion
Tus tropas en órbita|Your troops in orbit|As suas tropas em órbita|Vos troupes en orbite|Deine Truppen im Orbit
Pronóstico|Forecast|Prognóstico|Pronostic|Prognose
Desembarcar tropas|Land troops|Desembarcar tropas|Débarquer les troupes|Truppen landen
Reforzar el asalto|Reinforce the assault|Reforçar o assalto|Renforcer l’assaut|Angriff verstärken
Reforzar la guarnición|Reinforce the garrison|Reforçar a guarnição|Renforcer la garnison|Garnison verstärken
Combate terrestre|Ground combat|Combate terrestre|Combat au sol|Bodenkampf
victoria segura|certain victory|vitória certa|victoire assurée|sicherer Sieg
favorable|favorable|favorável|favorable|günstig
igualada|even|equilibrada|équilibrée|ausgeglichen
desfavorable|unfavorable|desfavorável|défavorable|ungünstig
Ingresos|Income|Rendimentos|Revenus|Einnahmen
Investigación|Research|Investigação|Recherche|Forschung
Puntuación|Score|Pontuação|Score|Punkte
Victoria|Victory|Vitória|Victoire|Sieg
Doctrinas|Doctrines|Doutrinas|Doctrines|Doktrinen
Doctrinas y gobierno|Doctrines and government|Doutrinas e governo|Doctrines et gouvernement|Doktrinen und Regierung
Doctrina táctica de flotas|Fleet tactical doctrine|Doutrina tática de frotas|Doctrine tactique des flottes|Taktische Flottendoktrin
Armamento principal|Main weapons|Armamento principal|Armement principal|Hauptbewaffnung
Defensa principal|Main defense|Defesa principal|Défense principale|Hauptverteidigung
Diseños de nave|Ship designs|Projetos de nave|Plans de vaisseaux|Schiffsentwürfe
Senda de Ascensión|Ascension Path|Senda da Ascensão|Voie de l’Ascension|Aufstiegspfad
Elegir|Choose|Escolher|Choisir|Wählen
Activa|Active|Ativa|Active|Aktiv
Pasiva|Passive|Passiva|Passive|Passiv
Consejo Galáctico aún no fundado|Galactic Council not founded yet|Conselho Galáctico ainda não fundado|Conseil galactique pas encore fondé|Galaktischer Rat noch nicht gegründet
Tu peso diplomático|Your diplomatic weight|O seu peso diplomático|Votre poids diplomatique|Dein diplomatisches Gewicht
Peso diplomático|Diplomatic weight|Peso diplomático|Poids diplomatique|Diplomatisches Gewicht
Leyes vigentes|Laws in force|Leis em vigor|Lois en vigueur|Geltende Gesetze
A favor|In favor|A favor|Pour|Dafür
En contra|Against|Contra|Contre|Dagegen
Abstenerse|Abstain|Abster-se|S’abstenir|Enthalten
Votar|Vote|Votar|Voter|Abstimmen
Mercado galáctico|Galactic market|Mercado galáctico|Marché galactique|Galaxiemarkt
Red comercial|Trade network|Rede comercial|Réseau commercial|Handelsnetz
Aún no tienes rutas comerciales.|You have no trade routes yet.|Ainda não tem rotas comerciais.|Vous n’avez pas encore de routes commerciales.|Du hast noch keine Handelsrouten.
Subastas y mercenarios|Auctions and mercenaries|Leilões e mercenários|Enchères et mercenaires|Auktionen und Söldner
Sin subastas activas|No active auctions|Sem leilões ativos|Aucune enchère active|Keine aktiven Auktionen
Adquirir|Acquire|Adquirir|Acquérir|Erwerben
Imperio desconocido|Unknown empire|Império desconhecido|Empire inconnu|Unbekanntes Imperium
sin contacto|no contact|sem contacto|sans contact|kein Kontakt
Más fuerte que tú|Stronger than you|Mais forte do que você|Plus fort que vous|Stärker als du
Más débil que tú|Weaker than you|Mais fraco do que você|Plus faible que vous|Schwächer als du
Estado|Status|Estado|Statut|Status
Poder militar|Military power|Poder militar|Puissance militaire|Militärmacht
Opinión sobre ti|Opinion of you|Opinião sobre si|Opinion de vous|Meinung über dich
Regalar 100 cr|Gift 100 cr|Oferecer 100 cr|Offrir 100 cr|100 cr schenken
Conceder la independencia|Grant independence|Conceder a independência|Accorder l’indépendance|Unabhängigkeit gewähren
Exigir vasallaje|Demand vassalage|Exigir vassalagem|Exiger la vassalité|Vasallenschaft fordern
Paz con vasallaje|Peace with vassalage|Paz com vassalagem|Paix avec vassalité|Frieden mit Vasallenschaft
Estado vasallo|Vassal state|Estado vassalo|État vassal|Vasallenstaat
Cancelar comercio|Cancel trade|Cancelar comércio|Annuler le commerce|Handel beenden
Proponer comercio|Propose trade|Propor comércio|Proposer un commerce|Handel vorschlagen
Alianza militar|Military alliance|Aliança militar|Alliance militaire|Militärbündnis
Reclamar frontera|Claim border|Reivindicar fronteira|Revendiquer la frontière|Grenze beanspruchen
Exigir tributo|Demand tribute|Exigir tributo|Exiger un tribut|Tribut fordern
Paz blanca|White peace|Paz branca|Paix blanche|Weißer Frieden
Paz + reparaciones|Peace + reparations|Paz + reparações|Paix + réparations|Frieden + Reparationen
Comprar paz|Buy peace|Comprar paz|Acheter la paix|Frieden erkaufen
Declarar la guerra|Declare war|Declarar guerra|Déclarer la guerre|Krieg erklären
En paz|At peace|Em paz|En paix|Im Frieden
En guerra|At war|Em guerra|En guerre|Im Krieg
Piratas del Vacío|Void Pirates|Piratas do Vazio|Pirates du Vide|Piraten der Leere
Diario y registro|Journal and log|Diário e registo|Journal et registre|Tagebuch und Protokoll
Situaciones|Situations|Situações|Situations|Lagen
Historial|History|Histórico|Historique|Verlauf
Ver|View|Ver|Voir|Ansehen
Situaciones activas|Active situations|Situações ativas|Situations actives|Aktive Lagen
Sin proyectos ni amenazas activas en este momento.|No active projects or threats right now.|Sem projetos nem ameaças ativas neste momento.|Aucun projet ni menace en cours.|Derzeit keine aktiven Projekte oder Bedrohungen.
Informes de batalla|Battle reports|Relatórios de batalha|Rapports de bataille|Kampfberichte
Informe|Report|Relatório|Rapport|Bericht
Ronda|Round|Ronda|Manche|Runde
Defensas planetarias|Planetary defenses|Defesas planetárias|Défenses planétaires|Planetare Verteidigung
Estación de extracción|Extraction station|Estação de extração|Station d’extraction|Förderstation
Construir estación|Build station|Construir estação|Construire la station|Station bauen
Destino|Destination|Destino|Destination|Ziel
estación de extracción tuya|your extraction station|a sua estação de extração|votre station d’extraction|deine Förderstation
sin explotar|unexploited|por explorar|inexploité|ungenutzt
Cinturón de asteroides|Asteroid belt|Cintura de asteroides|Ceinture d’astéroïdes|Asteroidengürtel
Asteroide metálico|Metallic asteroid|Asteroide metálico|Astéroïde métallique|Metallasteroid
Asteroide cristalino|Crystalline asteroid|Asteroide cristalino|Astéroïde cristallin|Kristallasteroid
Cometa helado|Icy comet|Cometa gelado|Comète glacée|Eiskomet
Nube de deuterio|Deuterium cloud|Nuvem de deutério|Nuage de deutérium|Deuteriumwolke
Pecio antiguo|Ancient wreck|Destroço antigo|Épave ancienne|Uraltes Wrack
Microagujero negro|Micro black hole|Micro buraco negro|Micro trou noir|Mikro-Schwarzes Loch
Geoda exótica|Exotic geode|Geodo exótico|Géode exotique|Exotische Geode
Planetoide helado|Icy planetoid|Planetoide gelado|Planétoïde glacé|Eisplanetoid
Estrella binaria|Binary star|Estrela binária|Étoile binaire|Doppelstern
Púlsar|Pulsar|Pulsar|Pulsar|Pulsar
Nebulosa interior|Inner nebula|Nebulosa interior|Nébuleuse intérieure|Innerer Nebel
Tormentas iónicas|Ion storms|Tempestades iónicas|Tempêtes ioniques|Ionenstürme
Sistema metálico|Metallic system|Sistema metálico|Système métallique|Metallsystem
Disco protoplanetario|Protoplanetary disk|Disco protoplanetário|Disque protoplanétaire|Protoplanetare Scheibe
Fulguraciones estelares|Stellar flares|Erupções estelares|Éruptions stellaires|Sternflares
Nube de cometas|Comet cloud|Nuvem de cometas|Nuage de comètes|Kometenwolke
Megaestructura en ruinas|Ruined megastructure|Megaestrutura em ruínas|Mégastructure en ruine|Verfallene Megastruktur
Enana amarilla|Yellow dwarf|Anã amarela|Naine jaune|Gelber Zwerg
Enana naranja|Orange dwarf|Anã laranja|Naine orange|Oranger Zwerg
Enana roja|Red dwarf|Anã vermelha|Naine rouge|Roter Zwerg
Estrella blanca|White star|Estrela branca|Étoile blanche|Weißer Stern
Gigante azul|Blue giant|Gigante azul|Géante bleue|Blauer Riese
Láser|Laser|Laser|Laser|Laser
Cañón cinético|Kinetic cannon|Canhão cinético|Canon cinétique|Kinetikkanone
Misiles|Missiles|Mísseis|Missiles|Raketen
Lanza de partículas|Particle lance|Lança de partículas|Lance à particules|Partikellanze
Escudos|Shields|Escudos|Boucliers|Schilde
Blindaje|Armor|Blindagem|Blindage|Panzerung
Punto de defensa|Point defense|Defesa de ponto|Défense rapprochée|Punktverteidigung
Placas pesadas|Heavy plating|Placas pesadas|Plaques lourdes|Schwere Panzerplatten
Motor de fusión|Fusion drive|Motor de fusão|Moteur à fusion|Fusionsantrieb
Sensores de largo alcance|Long-range sensors|Sensores de longo alcance|Capteurs longue portée|Langstreckensensoren
Ordenador de tiro|Targeting computer|Computador de tiro|Ordinateur de tir|Zielcomputer
Nanorreparadores|Nano-repairers|Nanorreparadores|Nano-réparateurs|Nanoreparatur
Cinético|Kinetic|Cinético|Cinétique|Kinetisch
Lanza|Lance|Lança|Lance|Lanze
P. defensa|P. defense|D. ponto|D. rapprochée|P.-Abwehr
Placas|Plating|Placas|Plaques|Platten
Motor|Drive|Motor|Moteur|Antrieb
Tiro|Targeting|Tiro|Tir|Zielen
Nanorrep.|Nanorep.|Nanorrep.|Nanorép.|Nanorep.
Victoria y gráficas|Victory and charts|Vitória e gráficos|Victoire et graphiques|Sieg und Diagramme
Juego|Game|Jogo|Jeu|Spiel
Gráficos|Graphics|Gráficos|Graphismes|Grafik
Controles|Controls|Controles|Commandes|Steuerung
Idioma|Language|Idioma|Langue|Sprache
Idioma del juego|Game language|Idioma do jogo|Langue du jeu|Spielsprache
La interfaz está traducida; algunos sucesos y textos largos siguen en español por ahora.|The interface is translated; some events and long texts are still in Spanish for now.|A interface está traduzida; alguns eventos e textos longos continuam em espanhol por agora.|L’interface est traduite ; certains événements et textes longs restent en espagnol pour l’instant.|Die Oberfläche ist übersetzt; einige Ereignisse und längere Texte sind vorerst noch auf Spanisch.
Rápida|Fast|Rápida|Rapide|Schnell
Normal|Normal|Normal|Normale|Normal
Lenta|Slow|Lenta|Lente|Langsam
Sin animación|No animation|Sem animação|Sans animation|Keine Animation
Altos|High|Altos|Élevés|Hoch
Bajos|Low|Baixos|Faibles|Niedrig
Cenital|Top-down|Zenital|Vue du dessus|Draufsicht
Inclinada|Tilted|Inclinada|Inclinée|Geneigt
Todos los sistemas explorados|All explored systems|Todos os sistemas explorados|Tous les systèmes explorés|Alle erforschten Systeme
Solo los habitados|Only inhabited ones|Só os habitados|Seulement les habités|Nur bewohnte
Animación del fin del turno|End-of-turn animation|Animação do fim do turno|Animation de fin de tour|Animation am Rundenende
Desplazar el mapa con el borde de la pantalla|Scroll the map at the screen edge|Deslocar o mapa pela borda do ecrã|Faire défiler la carte au bord de l’écran|Karte am Bildschirmrand verschieben
Efectos visuales|Visual effects|Efeitos visuais|Effets visuels|Visuelle Effekte
Perspectiva del mapa|Map perspective|Perspetiva do mapa|Perspective de la carte|Kartenperspektive
Nombres en el mapa galáctico|Names on the galaxy map|Nomes no mapa galáctico|Noms sur la carte galactique|Namen auf der Galaxiekarte
Volumen|Volume|Volume|Volume|Lautstärke
Efectos|Effects|Efeitos|Effets|Effekte
Música|Music|Música|Musique|Musik
Sí|Yes|Sim|Oui|Ja
No|No|Não|Non|Nein
al llevar el ratón al borde|when the mouse reaches the edge|ao levar o rato à borda|quand la souris atteint le bord|wenn die Maus den Rand erreicht
El avance automático tiene su propia velocidad en el botón de ajustes junto a «Auto».|Auto-advance has its own speed in the settings button next to “Auto”.|O avanço automático tem velocidade própria no botão de ajustes junto a «Auto».|L’avance automatique a sa propre vitesse dans le bouton de réglages à côté de « Auto ».|Der automatische Ablauf hat eine eigene Geschwindigkeit im Einstellungsknopf neben „Auto“.
galaxia pintada, brillos y rutas animadas|painted galaxy, glows and animated lanes|galáxia pintada, brilhos e rotas animadas|galaxie peinte, halos et routes animées|gemalte Galaxie, Leuchten und animierte Routen
más rápido en equipos modestos|faster on modest computers|mais rápido em equipamentos modestos|plus rapide sur les machines modestes|schneller auf schwächeren Rechnern
vista desde arriba|seen from above|vista de cima|vue de dessus|von oben gesehen
la galaxia y los sistemas se ven en ángulo|the galaxy and systems are seen at an angle|a galáxia e os sistemas veem-se em ângulo|la galaxie et les systèmes sont vus en biais|Galaxie und Systeme werden schräg gezeigt
Los botones de la barra superior activan o silencian la música y los efectos.|The top bar buttons turn music and effects on or off.|Os botões da barra superior ativam ou silenciam a música e os efeitos.|Les boutons de la barre du haut activent ou coupent la musique et les effets.|Die Knöpfe der oberen Leiste schalten Musik und Effekte ein oder aus.
Pulsa una tecla…|Press a key…|Prima uma tecla…|Appuyez sur une touche…|Drücke eine Taste…
cancela. Si la tecla ya estaba en uso, las dos se intercambian. Las flechas siempre mueven el mapa.|cancels. If the key was already in use, the two are swapped. Arrow keys always move the map.|cancela. Se a tecla já estava em uso, as duas trocam. As setas movem sempre o mapa.|annule. Si la touche était déjà utilisée, les deux sont échangées. Les flèches déplacent toujours la carte.|bricht ab. War die Taste schon belegt, werden beide getauscht. Die Pfeiltasten bewegen immer die Karte.
Pulsa una tecla para cambiarla y luego la nueva.|Click a key to change it, then press the new one.|Clique numa tecla para a mudar e depois prima a nova.|Cliquez sur une touche pour la changer, puis appuyez sur la nouvelle.|Klicke auf eine Taste und drücke dann die neue.
Restablecer teclas|Reset keys|Repor teclas|Réinitialiser les touches|Tasten zurücksetzen
Turno y mapa|Turn and map|Turno e mapa|Tour et carte|Runde und Karte
Abrir o cerrar el mapa galáctico|Open or close the galaxy map|Abrir ou fechar o mapa galáctico|Ouvrir ou fermer la carte galactique|Galaxiekarte öffnen oder schließen
Siguiente nave sin órdenes|Next idle ship|Próxima nave sem ordens|Vaisseau suivant sans ordres|Nächstes Schiff ohne Befehl
Ir al mundo natal|Go to homeworld|Ir ao mundo natal|Aller au monde natal|Zur Heimatwelt
Buscar planeta o flota|Search planet or fleet|Procurar planeta ou frota|Chercher planète ou flotte|Planet oder Flotte suchen
Paneles|Panels|Painéis|Panneaux|Fenster
Imperio y colonias|Empire and colonies|Império e colónias|Empire et colonies|Imperium und Kolonien
Doctrinas y edictos|Doctrines and edicts|Doutrinas e éditos|Doctrines et édits|Doktrinen und Erlasse
Diplomacia y consejo|Diplomacy and council|Diplomacia e conselho|Diplomatie et conseil|Diplomatie und Rat
Diario|Journal|Diário|Journal|Tagebuch
Cámara|Camera|Câmara|Caméra|Kamera
Mover hacia arriba|Move up|Mover para cima|Monter|Nach oben
Mover hacia abajo|Move down|Mover para baixo|Descendre|Nach unten
Mover a la izquierda|Move left|Mover para a esquerda|Aller à gauche|Nach links
Mover a la derecha|Move right|Mover para a direita|Aller à droite|Nach rechts
Vistas del mapa|Map views|Vistas do mapa|Vues de la carte|Kartenansichten
Vista política|Political view|Vista política|Vue politique|Politische Ansicht
Vista de clima|Climate view|Vista de clima|Vue climat|Klimaansicht
Vista de recursos|Resource view|Vista de recursos|Vue ressources|Ressourcenansicht
Vista diplomática|Diplomatic view|Vista diplomática|Vue diplomatique|Diplomatische Ansicht
Vista de rasgos|Traits view|Vista de traços|Vue traits|Merkmalsansicht
Vista de comercio|Trade view|Vista de comércio|Vue commerce|Handelsansicht
Fin del turno|End turn|Fim do turno|Fin du tour|Runde beenden
Siguiente turno|Next turn|Próximo turno|Tour suivant|Nächste Runde
Turno {0}|Turn {0}|Turno {0}|Tour {0}|Runde {0}
{0} naves sin órdenes|{0} idle ships|{0} naves sem ordens|{0} vaisseaux sans ordres|{0} Schiffe ohne Befehl
1 nave sin órdenes|1 idle ship|1 nave sem ordens|1 vaisseau sans ordres|1 Schiff ohne Befehl
{0} astilleros libres|{0} free shipyards|{0} estaleiros livres|{0} chantiers libres|{0} freie Werften
1 astillero libre|1 free shipyard|1 estaleiro livre|1 chantier libre|1 freie Werft
Flota ({0})|Fleet ({0})|Frota ({0})|Flotte ({0})|Flotte ({0})
Flota de {0} naves|Fleet of {0} ships|Frota de {0} naves|Flotte de {0} vaisseaux|Flotte aus {0} Schiffen
Estabilidad baja|Low stability|Estabilidade baixa|Stabilité faible|Geringe Stabilität
Proyecto en curso|Project in progress|Projeto em curso|Projet en cours|Projekt läuft
Terraformando|Terraforming|Terraformando|Terraformation|Terraformung
Naves listas para modernizar|Ships ready to refit|Naves prontas para modernizar|Vaisseaux prêts à moderniser|Schiffe bereit zur Modernisierung
Astillero libre|Free shipyard|Estaleiro livre|Chantier libre|Freie Werft
Renombrar planeta|Rename planet|Renomear planeta|Renommer la planète|Planet umbenennen
Renombrar nave|Rename ship|Renomear nave|Renommer le vaisseau|Schiff umbenennen
Quitar de la cola|Remove from queue|Tirar da fila|Retirer de la file|Aus Warteschlange entfernen
Duplicar|Duplicate|Duplicar|Dupliquer|Duplizieren
Borrar plantilla|Delete template|Apagar modelo|Supprimer le plan|Vorlage löschen
Nombre de la plantilla|Template name|Nome do modelo|Nom du plan|Vorlagenname
Créditos por turno|Credits per turn|Créditos por turno|Crédits par tour|Credits pro Runde
Investigación por turno|Research per turn|Investigação por turno|Recherche par tour|Forschung pro Runde
Neto|Net|Líquido|Net|Netto
Total|Total|Total|Total|Gesamt
Disponible|Available|Disponível|Disponible|Verfügbar
Composición|Composition|Composição|Composition|Zusammensetzung
Planetas y flota|Planets and fleet|Planetas e frota|Planètes et flotte|Planeten und Flotte
Cargar|Load|Carregar|Charger|Laden
Borrar|Delete|Apagar|Supprimer|Löschen
Vacía|Empty|Vazia|Vide|Leer
Descargar .json|Download .json|Transferir .json|Télécharger .json|.json herunterladen
Cargar archivo .json|Load .json file|Carregar ficheiro .json|Charger un fichier .json|.json-Datei laden
Logro desbloqueado|Achievement unlocked|Conquista desbloqueada|Succès débloqué|Erfolg freigeschaltet
Jugar el desafío|Play the challenge|Jogar o desafio|Jouer le défi|Herausforderung spielen
¡Tutorial completado!|Tutorial complete!|Tutorial concluído!|Tutoriel terminé !|Tutorial abgeschlossen!
Seguir practicando|Keep practicing|Continuar a praticar|Continuer à s’entraîner|Weiter üben
Volver al menú|Back to menu|Voltar ao menu|Retour au menu|Zurück zum Menü
Sin resultados.|No results.|Sem resultados.|Aucun résultat.|Keine Ergebnisse.
Límite de turnos|Turn limit|Limite de turnos|Limite de tours|Rundenlimit
Creador de imperio propio|Custom empire creator|Criador de império próprio|Créateur d’empire personnalisé|Eigener Imperiumseditor
Imperio propio|Custom empire|Império próprio|Empire personnalisé|Eigenes Imperium
Nombre de la especie|Species name|Nome da espécie|Nom de l’espèce|Name der Spezies
Nombre del imperio|Empire name|Nome do império|Nom de l’empire|Name des Imperiums
Color del imperio|Empire color|Cor do império|Couleur de l’empire|Farbe des Imperiums
Evolución turno a turno|Turn-by-turn progress|Evolução turno a turno|Évolution tour par tour|Verlauf Runde für Runde
Momentos clave|Key moments|Momentos-chave|Moments clés|Schlüsselmomente
Clasificación final|Final ranking|Classificação final|Classement final|Endwertung
Puntuación de la galaxia|Galaxy scores|Pontuação da galáxia|Scores de la galaxie|Punkte der Galaxie
Tu puesto|Your rank|A sua posição|Votre rang|Dein Rang
Niveles de ciencia|Science levels|Níveis de ciência|Niveaux de science|Forschungsstufen
Esc|Esc|Esc|Échap|Esc
Es un juego original de estrategia espacial por turnos para un jugador.|An original single-player turn-based space strategy game.|Um jogo original de estratégia espacial por turnos para um jogador.|Un jeu original de stratégie spatiale au tour par tour en solo.|Ein originales rundenbasiertes Weltraumstrategiespiel für einen Spieler.
Diseño y desarrollo: JeshuaJC-dev.|Design and development: JeshuaJC-dev.|Design e desenvolvimento: JeshuaJC-dev.|Conception et développement : JeshuaJC-dev.|Design und Entwicklung: JeshuaJC-dev.
Física {0}|Physics {0}|Física {0}|Physique {0}|Physik {0}
Ingeniería {0}|Engineering {0}|Engenharia {0}|Ingénierie {0}|Ingenieurwesen {0}
Sociedad {0}|Society {0}|Sociedade {0}|Société {0}|Gesellschaft {0}
Población {0} de {1}|Population {0} of {1}|População {0} de {1}|Population {0} sur {1}|Bevölkerung {0} von {1}
+{0} % por turno|+{0} % per turn|+{0} % por turno|+{0} % par tour|+{0} % pro Runde
{0} % por turno|{0} % per turn|{0} % por turno|{0} % par tour|{0} % pro Runde
Próspero (+10 % prod.)|Prosperous (+10 % output)|Próspero (+10 % prod.)|Prospère (+10 % prod.)|Wohlhabend (+10 % Prod.)
Estable|Stable|Estável|Stable|Stabil
Inestable (−20 % prod.)|Unstable (−20 % output)|Instável (−20 % prod.)|Instable (−20 % prod.)|Instabil (−20 % Prod.)
¡Disturbios! (−20 % prod.)|Unrest! (−20 % output)|Distúrbios! (−20 % prod.)|Émeutes ! (−20 % prod.)|Unruhen! (−20 % Prod.)
Temperatura {0} · habitabilidad para ti|Temperature {0} · habitability for you|Temperatura {0} · habitabilidade para si|Température {0} · habitabilité pour vous|Temperatur {0} · Bewohnbarkeit für dich
tu rango {0}|your range {0}|o seu intervalo {0}|votre plage {0}|dein Bereich {0}
≈ +{0} cr por turno · crecimiento +{1}|≈ +{0} cr per turn · growth +{1}|≈ +{0} cr por turno · crescimento +{1}|≈ +{0} cr par tour · croissance +{1}|≈ +{0} cr pro Runde · Wachstum +{1}
Veta de cristal:|Crystal deposit:|Jazida de cristal:|Gisement de cristal :|Kristallvorkommen:
. Tus minas extraen un 5 % de su producción en cristal.|. Your mines extract 5 % of their output as crystal.|. As suas minas extraem 5 % da sua produção em cristal.|. Vos mines extraient 5 % de leur production en cristal.|. Deine Minen fördern 5 % ihrer Produktion als Kristall.
Seleccionar mis {0} naves|Select my {0} ships|Selecionar as minhas {0} naves|Sélectionner mes {0} vaisseaux|Meine {0} Schiffe auswählen
Mejorar {0} naves|Refit {0} ships|Melhorar {0} naves|Moderniser {0} vaisseaux|{0} Schiffe modernisieren
Mejorar 1 nave|Refit 1 ship|Melhorar 1 nave|Moderniser 1 vaisseau|1 Schiff modernisieren
{0} · {1} · {2} cuerpos|{0} · {1} · {2} bodies|{0} · {1} · {2} corpos|{0} · {1} · {2} corps|{0} · {1} · {2} Körper
{0} cuerpos|{0} bodies|{0} corpos|{0} corps|{0} Körper
+{0} % {1}|+{0} % {1}|+{0} % {1}|+{0} % {1}|+{0} % {1}
−{0} % {1}|−{0} % {1}|−{0} % {1}|−{0} % {1}|−{0} % {1}
enana amarilla|yellow dwarf|anã amarela|naine jaune|gelber Zwerg
enana naranja|orange dwarf|anã laranja|naine orange|oranger Zwerg
enana roja|red dwarf|anã vermelha|naine rouge|roter Zwerg
estrella blanca|white star|estrela branca|étoile blanche|weißer Stern
gigante azul|blue giant|gigante azul|géante bleue|blauer Riese
astillero|shipyard|estaleiro|chantier naval|Werft
Minero|Mining|Mineiro|Minier|Bergbau
Industrial|Industrial|Industrial|Industriel|Industrie
Científico|Research|Científico|Scientifique|Forschung
Fortaleza|Fortress|Fortaleza|Forteresse|Festung
Coloniza {0} planetas más|Colonize {0} more planets|Colonize mais {0} planetas|Colonisez {0} planètes de plus|Besiedle {0} weitere Planeten
Coloniza 1 planeta más|Colonize 1 more planet|Colonize mais 1 planeta|Colonisez 1 planète de plus|Besiedle 1 weiteren Planeten
Aumenta tu población en {0}|Grow your population by {0}|Aumente a sua população em {0}|Augmentez votre population de {0}|Steigere deine Bevölkerung um {0}
Contacta con otro imperio|Contact another empire|Contacte outro império|Contactez un autre empire|Kontaktiere ein anderes Imperium
Resuelve {0} sucesos|Resolve {0} events|Resolva {0} eventos|Résolvez {0} événements|Löse {0} Ereignisse
Visita {0} planetas nuevos|Visit {0} new planets|Visite {0} planetas novos|Visitez {0} nouvelles planètes|Besuche {0} neue Planeten
{0} · +{1} ciencia|{0} · +{1} science|{0} · +{1} ciência|{0} · +{1} science|{0} · +{1} Forschung
{0} · +{1} cr · +{2} ciencia|{0} · +{1} cr · +{2} science|{0} · +{1} cr · +{2} ciência|{0} · +{1} cr · +{2} science|{0} · +{1} cr · +{2} Forschung
Las tropas que defienden el planeta de una invasión. Crecen con la población, las defensas y la Ingeniería, y se recuperan un 10 % por turno; un asedio enemigo las desgasta.|Troops that defend the planet from invasion. They grow with population, defenses and Engineering, recover 10 % per turn, and an enemy siege wears them down.|As tropas que defendem o planeta de uma invasão. Crescem com a população, as defesas e a Engenharia, recuperam 10 % por turno e um cerco inimigo desgasta-as.|Les troupes qui défendent la planète contre une invasion. Elles croissent avec la population, les défenses et l’Ingénierie, récupèrent 10 % par tour, et un siège ennemi les use.|Truppen, die den Planeten gegen Invasionen verteidigen. Sie wachsen mit Bevölkerung, Verteidigung und Ingenieurwesen, erholen sich um 10 % pro Runde, und eine feindliche Belagerung zermürbt sie.
Sistema|System|Sistema|Système|System
Impuestos {0}|Taxes {0}|Impostos {0}|Impôts {0}|Steuern {0}
Turno|Turn|Turno|Tour|Runde
ciencia|science|ciência|science|Forschung
ingresos|income|rendimentos|revenus|Einnahmen
crecimiento|growth|crescimento|croissance|Wachstum
minería|mining|mineração|extraction|Bergbau
fábricas|factories|fábricas|usines|Fabriken
defensas|defenses|defesas|défenses|Verteidigung
sin órdenes|no orders|sem ordens|sans ordres|ohne Befehle
Tipografías: Oxanium e IBM Plex Sans, con licencia SIL Open Font.|Fonts: Oxanium and IBM Plex Sans, under the SIL Open Font license.|Tipos de letra: Oxanium e IBM Plex Sans, com licença SIL Open Font.|Polices : Oxanium et IBM Plex Sans, sous licence SIL Open Font.|Schriften: Oxanium und IBM Plex Sans, unter der SIL-Open-Font-Lizenz.
{0} · {1}|{0} · {1}|{0} · {1}|{0} · {1}|{0} · {1}`;
const TRD={},TRP={};
for(const l of Object.keys(LANGS))if(l!=='es'){TRD[l]=new Map();TRP[l]=[]}
TRT.split('\n').forEach(line=>{const c=line.split('|');if(c.length<5)return;['en','pt','fr','de'].forEach((l,i)=>{const es=c[0],t=c[i+1];
 if(es.includes('{0}')){const rx=new RegExp('^'+es.replace(/[.*+?^$()[\]\\]/g,'\\$&').replace(/\{(\d)\}/g,'(.+?)')+'$');TRP[l].push([rx,t])}else TRD[l].set(es,t)})});
// traduce un texto completo; sin traducción, lo devuelve tal cual
const TRC=new Map();
function tr(s){if(LANG==='es'||s==null)return s;s=String(s);const c=TRC.get(s);if(c!==undefined)return c;const r=trRaw(s);if(TRC.size>4000)TRC.clear();TRC.set(s,r);return r}
function trRaw(s){const k=s.trim();if(!k||k.length>300)return s;if(k.startsWith('· ')){const r=trRaw(k.slice(2));return r===k.slice(2)?s:s.replace(k,'· '+r)}const d=TRD[LANG];let t=d.get(k);
 if(t==null&&k.includes(' · ')){const ps=k.split(' · '),qs=ps.map(x=>x?trRaw(x):x);if(qs.some((q,i)=>q!==ps[i]))t=qs.join(' · ')}
 if(t==null){for(const [rx,tt] of TRP[LANG]){const m=k.match(rx);if(m){t=tt.replace(/\{(\d)\}/g,(_,i)=>{const v=m[+i+1];return d.get(v)??v});break}}}
 if(t==null)return s;return s.replace(k,t)}
// traduce los textos y atributos de un trozo del documento
const TR_ATTR=['title','aria-label','placeholder'];
function trTree(root){if(LANG==='es'||!root)return;
 if(root.nodeType===3){const p=root.parentNode;if(p&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)&&!(p.closest&&p.closest('[data-notr]'))){const v=root.nodeValue,t=tr(v);if(t!==v)root.nodeValue=t}return}
 if(root.nodeType!==1||/^(SCRIPT|STYLE)$/.test(root.nodeName)||root.hasAttribute('data-notr'))return;
 for(const a of TR_ATTR){const v=root.getAttribute(a);if(v){const t=tr(v);if(t!==v)root.setAttribute(a,t)}}
 if(root.nodeName==='INPUT'&&(root.type==='button'||root.type==='submit')&&root.value){const t=tr(root.value);if(t!==root.value)root.value=t}
 for(let c=root.firstChild;c;c=c.nextSibling)trTree(c)}
function startI18n(){document.documentElement.lang=LANG;if(LANG==='es')return;trTree(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trTree(m.target);else if(m.type==='attributes')trTree(m.target);else m.addedNodes.forEach(trTree)}})
  .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TR_ATTR})}
