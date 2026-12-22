/* ---------- idiomas: el juego está escrito en español; este módulo traduce la interfaz al vuelo ---------- */
// Cada línea de TRT: español|inglés|portugués|francés|alemán. {0}, {1}… son huecos para números o nombres.
// Los textos se traducen al aparecer en pantalla (MutationObserver) y en el mapa (label). Lo que no esté aquí sigue en español.
const LANGS={es:'Español',en:'English',pt:'Português',fr:'Français',de:'Deutsch'};
const LANG=(()=>{try{const o=JSON.parse(localStorage.getItem('imperios-vacio-opciones'))||{};if(o.lang&&LANGS[o.lang])return o.lang}catch(e){}
 const n=(navigator.language||'es').slice(0,2).toLowerCase();return LANGS[n]?n:'es'})();
const TRT=`Ver pilares con otros requisitos|View pillars with other requirements|Ver pilares com outros requisitos|Voir les piliers avec d’autres prérequis|Säulen mit anderen Voraussetzungen anzeigen
ataque de naves|ship attack|ataque das naves|attaque des vaisseaux|Schiffsangriff
ciencia de todas las ramas|science in every branch|ciência de todos os ramos|science de toutes les branches|Wissenschaft aller Zweige
ingresos de fábricas|factory income|rendimentos das fábricas|revenus des usines|Fabrikeinnahmen
crecimiento de población|population growth|crescimento populacional|croissance démographique|Bevölkerungswachstum
mineral de minas|ore from mines|minério das minas|minerai des mines|Erz aus Minen
ingresos por impuestos|tax income|receitas fiscais|revenus fiscaux|Steuereinnahmen
ingresos de comercio|trade income|rendimentos comerciais|revenus commerciaux|Handelseinnahmen
coste y mantenimiento de naves|ship cost and upkeep|custo e manutenção das naves|coût et entretien des vaisseaux|Schiffskosten und Unterhalt
alcance de sensores|sensor range|alcance dos sensores|portée des capteurs|Sensorreichweite
velocidad de naves|ship speed|velocidade das naves|vitesse des vaisseaux|Schiffsgeschwindigkeit
puntos de estabilidad|stability points|pontos de estabilidade|points de stabilité|Stabilitätspunkte
producción de cohesión|cohesion production|produção de coesão|production de cohésion|Zusammenhaltsproduktion
Amplía la capacidad administrativa y reduce el exceso de tamaño que encarece la investigación.|Expands administrative capacity and reduces excess size that raises research costs.|Amplia a capacidade administrativa e reduz o excesso de dimensão que encarece a investigação.|Accroît la capacité administrative et réduit la taille excessive qui renchérit la recherche.|Erhöht Verwaltungskapazität und mindert die Übergröße, die Forschung verteuert.
Pilares vigentes|Active pillars|Pilares ativos|Piliers actifs|Aktive Säulen
La selección prepara una reforma. Los bonos del resumen cambian al aplicarla.|Selection prepares a reform. Summary bonuses change when it is applied.|A seleção prepara uma reforma. Os bónus do resumo mudam ao aplicá-la.|La sélection prépare une réforme. Les bonus du résumé changent lors de son application.|Die Auswahl bereitet eine Reform vor. Die Boni der Übersicht ändern sich bei ihrer Anwendung.
Cohesión necesaria|Required cohesion|Coesão necessária|Cohésion nécessaire|Benötigter Zusammenhalt
Espera restante|Remaining cooldown|Espera restante|Délai restant|Verbleibende Wartezeit
Prioriza la fuerza militar y mejora el ataque de tus naves.|Prioritizes military strength and improves ship attack.|Prioriza a força militar e melhora o ataque das naves.|Privilégie la force militaire et améliore l’attaque des vaisseaux.|Setzt auf militärische Stärke und verbessert Schiffsangriffe.
Rechaza la guerra y busca la estabilidad interna, que mantiene productivas las colonias.|Rejects war and seeks internal stability, which keeps colonies productive.|Rejeita a guerra e procura a estabilidade interna, que mantém as colónias produtivas.|Rejette la guerre et recherche la stabilité intérieure, qui maintient les colonies productives.|Lehnt Krieg ab und strebt nach innerer Stabilität, die Kolonien produktiv hält.
Abierto a otras especies: favorece el intercambio y aumenta los ingresos de comercio.|Open to other species: encourages exchange and raises trade income.|Aberto a outras espécies: favorece o intercâmbio e aumenta as receitas de comércio.|Ouvert aux autres espèces : favorise les échanges et augmente les revenus du commerce.|Offen für andere Spezies: fördert den Austausch und erhöht die Handelseinnahmen.
Desconfía de las demás especies: protege su territorio y refuerza las defensas planetarias.|Distrusts other species: guards its territory and strengthens planetary defences.|Desconfia das outras espécies: protege o território e reforça as defesas planetárias.|Se méfie des autres espèces : protège son territoire et renforce les défenses planétaires.|Misstraut anderen Spezies: schützt sein Gebiet und stärkt die planetaren Verteidigungen.
Separa el Estado de la fe, da prioridad a la ciencia y aumenta su producción.|Separates state and faith, puts science first and raises its output.|Separa o Estado da fé, dá prioridade à ciência e aumenta a sua produção.|Sépare l’État de la foi, donne la priorité à la science et augmente sa production.|Trennt Staat und Glauben, stellt die Wissenschaft voran und steigert ihre Produktion.
La fe une al pueblo y refuerza la cohesión, que permite adoptar doctrinas y mantener edictos.|Faith unites the people and strengthens cohesion, which lets you adopt doctrines and keep edicts.|A fé une o povo e reforça a coesão, que permite adotar doutrinas e manter éditos.|La foi unit le peuple et renforce la cohésion, qui permet d’adopter des doctrines et de maintenir des édits.|Der Glaube eint das Volk und stärkt den Zusammenhalt, mit dem du Doktrinen annehmen und Edikte halten kannst.
Defiende la igualdad entre ciudadanos y acelera el crecimiento de población.|Upholds equality among citizens and speeds up population growth.|Defende a igualdade entre cidadãos e acelera o crescimento da população.|Défend l’égalité entre citoyens et accélère la croissance de la population.|Tritt für die Gleichheit der Bürger ein und beschleunigt das Bevölkerungswachstum.
Gobierna con mano dura, impone el orden y aumenta el mineral producido por las minas.|Rules with an iron hand, imposes order and raises the ore produced by mines.|Governa com mão de ferro, impõe a ordem e aumenta o minério produzido pelas minas.|Gouverne d’une main de fer, impose l’ordre et augmente le minerai produit par les mines.|Regiert mit harter Hand, sorgt für Ordnung und steigert das von Minen geförderte Erz.
Gobierno de especialistas. Aumenta la producción de ciencia.|Government by specialists. Increases science production.|Governo de especialistas. Aumenta a produção científica.|Gouvernement de spécialistes. Augmente la production scientifique.|Regierung durch Fachleute. Erhöht die Wissenschaftsproduktion.
Poder dinástico. Refuerza las defensas planetarias y es incompatible con la convicción Igualitario.|Dynastic rule. Strengthens planetary defenses and excludes the Egalitarian conviction.|Poder dinástico. Reforça as defesas planetárias e exclui a convicção Igualitário.|Pouvoir dynastique. Renforce les défenses planétaires et exclut la conviction Communale.|Dynastische Herrschaft. Stärkt planetare Verteidigungen und schließt die kommunale Überzeugung aus.
Gobierno comercial. Mejora el comercio y permite abrir sucursales con socios en paz.|Commercial government. Improves trade and allows branches with peaceful trading partners.|Governo comercial. Melhora o comércio e permite sucursais com parceiros em paz.|Gouvernement commercial. Améliore le commerce et permet des succursales chez des partenaires en paix.|Handelsregierung. Verbessert Handel und erlaubt Niederlassungen bei friedlichen Partnern.
Una conciencia compartida gobierna el imperio. Solo está disponible para Coro o Núcleo sintético.|A shared consciousness governs the empire. Only available to Chorus or Synthetic Core.|Uma consciência partilhada governa o império. Só disponível para Coro ou Núcleo sintético.|Une conscience partagée gouverne l’empire. Réservée au Chœur ou au Noyau synthétique.|Ein gemeinsames Bewusstsein regiert das Reich. Nur für Chor oder synthetischen Kern verfügbar.
Ciudadanos independientes. Reparte tres puntos de convicción y atiende a sus facciones políticas.|Independent citizens. Allocate three conviction points and manage political factions.|Cidadãos independentes. Distribui três pontos de convicção e gere as fações políticas.|Citoyens indépendants. Répartissez trois points de conviction et gérez les factions politiques.|Unabhängige Bürger. Verteile drei Überzeugungspunkte und beachte politische Fraktionen.
Una conciencia orgánica compartida. Sustituye las convicciones, usa Mente unida y no tiene facciones políticas. Aporta un 6 % de crecimiento en total.|A shared organic consciousness. Replaces convictions, uses United Mind and has no political factions. Grants 6% total growth.|Uma consciência orgânica partilhada. Substitui convicções, usa Mente unida e não tem fações políticas. Dá 6% de crescimento total.|Une conscience organique partagée. Remplace les convictions, utilise Esprit uni et n’a pas de factions politiques. Accorde 6 % de croissance totale.|Ein gemeinsames organisches Bewusstsein. Ersetzt Überzeugungen, nutzt Vereinigten Geist und hat keine politischen Fraktionen. Gewährt insgesamt 6 % Wachstum.
Una conciencia artificial compartida. Sustituye las convicciones y no tiene facciones políticas. Aporta un 6 % de casco de naves. Su penalización de crecimiento compensa el bono de Mente unida.|A shared artificial consciousness. Replaces convictions and has no political factions. Grants 6% ship hull. Its growth penalty offsets the United Mind bonus.|Uma consciência artificial partilhada. Substitui convicções e não tem fações políticas. Dá 6% de casco das naves. A penalização de crescimento compensa o bónus de Mente unida.|Une conscience artificielle partagée. Remplace les convictions et n’a pas de factions politiques. Accorde 6 % de coque. Sa pénalité de croissance compense le bonus d’Esprit uni.|Ein gemeinsames künstliches Bewusstsein. Ersetzt Überzeugungen und hat keine politischen Fraktionen. Gewährt 6 % Schiffsrumpf. Die Wachstumsstrafe gleicht den Bonus des Vereinigten Geistes aus.
Cómo funciona tu identidad|How your identity works|Como funciona a tua identidade|Comprendre votre identité|So funktioniert deine Identität
La conciencia define quién forma tu imperio. Las convicciones marcan sus prioridades, la autoridad organiza el poder y los pilares añaden especializaciones.|Consciousness defines who makes up your empire. Convictions set priorities, authority organizes power and pillars add specializations.|A consciência define quem forma o império. As convicções marcam prioridades, a autoridade organiza o poder e os pilares acrescentam especializações.|La conscience définit votre empire. Les convictions fixent ses priorités, l’autorité organise le pouvoir et les piliers ajoutent des spécialisations.|Das Bewusstsein definiert dein Reich. Überzeugungen setzen Prioritäten, die Autorität organisiert Macht und Säulen ergänzen Spezialisierungen.
1. Conciencia|1. Consciousness|1. Consciência|1. Conscience|1. Bewusstsein
2. Convicciones|2. Convictions|2. Convicções|2. Convictions|2. Überzeugungen
3. Autoridad|3. Authority|3. Autoridade|3. Autorité|3. Autorität
4. Pilares|4. Pillars|4. Pilares|4. Piliers|4. Säulen
Cada clic recorre 0, 1 y 2 puntos. Dos puntos hacen la convicción Ferviente y duplican su bono. Elegir una convicción retira su opuesta.|Each click cycles through 0, 1 and 2 points. Two points make a conviction Fervent and double its bonus. Choosing a conviction removes its opposite.|Cada clique percorre 0, 1 e 2 pontos. Dois pontos tornam a convicção Fervorosa e duplicam o bónus. Escolher uma convicção remove a oposta.|Chaque clic parcourt 0, 1 et 2 points. Deux points rendent une conviction Fervente et doublent son bonus. Choisir une conviction retire son opposée.|Jeder Klick wechselt zwischen 0, 1 und 2 Punkten. Zwei Punkte machen eine Überzeugung inbrünstig und verdoppeln ihren Bonus. Eine Überzeugung entfernt ihr Gegenteil.
Puntos usados|Points used|Pontos usados|Points utilisés|Verwendete Punkte
Bono por punto|Bonus per point|Bónus por ponto|Bonus par point|Bonus pro Punkt
Bono elegido|Selected bonus|Bónus escolhido|Bonus choisi|Gewählter Bonus
Convicción opuesta|Opposite conviction|Convicção oposta|Conviction opposée|Gegensätzliche Überzeugung
Sin requisitos adicionales|No additional requirements|Sem requisitos adicionais|Sans condition supplémentaire|Keine weiteren Voraussetzungen
Requiere la convicción|Requires conviction|Exige a convicção|Exige la conviction|Erfordert Überzeugung
Requiere la autoridad|Requires authority|Exige a autoridade|Exige l’autorité|Erfordert Autorität
Desmarca un pilar antes de elegir otro.|Deselect a pillar before choosing another.|Desmarca um pilar antes de escolher outro.|Désélectionnez un pilier avant d’en choisir un autre.|Wähle eine Säule ab, bevor du eine andere auswählst.
Cambiar convicciones o autoridad retira los pilares que dejen de ser compatibles.|Changing convictions or authority removes pillars that become incompatible.|Mudar convicções ou autoridade remove pilares incompatíveis.|Changer les convictions ou l’autorité retire les piliers incompatibles.|Änderungen an Überzeugungen oder Autorität entfernen unvereinbare Säulen.
Reparte exactamente tres puntos de convicción.|Allocate exactly three conviction points.|Distribui exatamente três pontos de convicção.|Répartissez exactement trois points de conviction.|Verteile genau drei Überzeugungspunkte.
Elige exactamente dos pilares compatibles.|Choose exactly two compatible pillars.|Escolhe exatamente dois pilares compatíveis.|Choisissez exactement deux piliers compatibles.|Wähle genau zwei passende Säulen.
La Asamblea no admite la convicción Autoritario.|Assembly excludes the Authoritarian conviction.|A Assembleia exclui a convicção Autoritário.|L’Assemblée exclut la conviction Autoritaire.|Die Versammlung schließt die hierarchische Überzeugung aus.
La Dinastía no admite la convicción Igualitario.|Dynasty excludes the Egalitarian conviction.|A Dinastia exclui a convicção Igualitário.|La Dynastie exclut la conviction Communale.|Die Dynastie schließt die kommunale Überzeugung aus.
Identidad lista para fundar el imperio.|Identity ready to found the empire.|Identidade pronta para fundar o império.|Identité prête pour fonder l’empire.|Identität für die Reichsgründung bereit.
Efectos totales de esta identidad|Total effects of this identity|Efeitos totais desta identidade|Effets totaux de cette identité|Gesamteffekte dieser Identität
Estos bonos reúnen conciencia, convicciones, autoridad y pilares. Se combinan con los rasgos de especie, las tecnologías y las condiciones de cada colonia.|These bonuses combine consciousness, convictions, authority and pillars. They combine with species traits, technologies and each colony’s conditions.|Estes bónus reúnem consciência, convicções, autoridade e pilares. Combinam-se com os traços da espécie, tecnologias e condições das colónias.|Ces bonus réunissent conscience, convictions, autorité et piliers. Ils se combinent avec les traits d’espèce, technologies et conditions des colonies.|Diese Boni verbinden Bewusstsein, Überzeugungen, Autorität und Säulen. Sie wirken mit Spezieseigenschaften, Technologien und Koloniebedingungen zusammen.
Los pilares especializan tu imperio. Sus bonos se suman a los de convicciones y autoridad.|Pillars specialize your empire. Their bonuses add to conviction and authority bonuses.|Os pilares especializam o império. Os seus bónus somam-se às convicções e autoridade.|Les piliers spécialisent votre empire. Leurs bonus s’ajoutent aux convictions et à l’autorité.|Säulen spezialisieren dein Reich. Ihre Boni ergänzen Überzeugungen und Autorität.
Apoyo es la proporción de población representada. Aprobación indica si cumples la demanda de esa corriente. Juntos determinan su efecto sobre cohesión y estabilidad.|Support is the represented share of population. Approval shows whether you meet that faction’s demand. Together they determine its effect on cohesion and stability.|Apoio é a proporção de população representada. Aprovação indica se cumpres a exigência dessa corrente. Ambos determinam o efeito na coesão e estabilidade.|Le soutien est la part de population représentée. L’approbation indique si vous remplissez l’exigence du courant. Ensemble, ils déterminent son effet sur la cohésion et la stabilité.|Unterstützung ist der vertretene Bevölkerungsanteil. Zustimmung zeigt, ob die Forderung erfüllt ist. Zusammen bestimmen sie den Einfluss auf Zusammenhalt und Stabilität.
La cohesión se gasta en doctrinas, edictos y reformas. La estabilidad influye en la producción de cada colonia.|Cohesion is spent on doctrines, edicts and reforms. Stability affects each colony’s production.|A coesão é gasta em doutrinas, éditos e reformas. A estabilidade afeta a produção das colónias.|La cohésion finance doctrines, édits et réformes. La stabilité influence la production des colonies.|Zusammenhalt wird für Doktrinen, Erlasse und Reformen ausgegeben. Stabilität beeinflusst die Kolonieproduktion.
Fanático|Fanatic|Fanático|Fanatique|Fanatisch
Investigación|Research|Investigação|Recherche|Forschung
Asignación|Assignment|Atribuição|Affectation|Zuweisung
Individual|Individual|Individual|Individuel|Individuell
Almirantes|Admirals|Almirantes|Amiraux|Admiräle
Belicista|Militaristic|Belicista|Belliciste|Militaristisch
Pacifista|Pacifist|Pacifista|Pacifiste|Pazifistisch
Xenófilo|Xenophile|Xenófilo|Xénophile|Fremdenfreundlich
Xenófobo|Xenophobe|Xenófobo|Xénophobe|Fremdenfeindlich
Laico|Secular|Laico|Laïque|Säkular
Religioso|Religious|Religioso|Religieux|Religiös
Igualitario|Egalitarian|Igualitário|Égalitaire|Egalitär
Autoritario|Authoritarian|Autoritário|Autoritaire|Autoritär
Asamblea|Assembly|Assembleia|Assemblée|Versammlung
Tecnocracia|Technocracy|Tecnocracia|Technocratie|Technokratie
Imperial|Imperial|Imperial|Impérial|Imperial
Dinastía|Dynasty|Dinastia|Dynastie|Dynastie
Ferviente|Fervent|Fervoroso|Fervent|Glühend
Consorcio|Consortium|Consórcio|Consortium|Konsortium
Mente unida|United mind|Mente unida|Esprit uni|Vereinter Geist
Academias abiertas|Open academies|Academias abertas|Académies ouvertes|Offene Akademien
Arsenales ciudadanos|Citizen arsenals|Arsenais cidadãos|Arsenaux citoyens|Bürgerarsenale
Cuerpos de mediación|Mediation corps|Corpos de mediação|Corps de médiation|Vermittlungskorps
Casas de intercambio|Exchange houses|Casas de intercâmbio|Maisons d’échange|Austauschhäuser
Custodios de frontera|Border custodians|Guardiões da fronteira|Gardiens des frontières|Grenzwächter
Santuarios de memoria|Memory sanctuaries|Santuários da memória|Sanctuaires de mémoire|Gedächtnisheiligtümer
Cooperativas orbitales|Orbital cooperatives|Cooperativas orbitais|Coopératives orbitales|Orbitale Genossenschaften
Cuotas extractivas|Extraction quotas|Quotas de extração|Quotas d’extraction|Förderquoten
Servicio cartográfico|Mapping service|Serviço cartográfico|Service cartographique|Kartografischer Dienst
Escuelas de navegantes|Navigation schools|Escolas de navegação|Écoles de navigation|Navigationsschulen
Pactos de colonos|Settler compacts|Pactos de colonos|Pactes de colons|Siedlerpakte
Contratos de astillero|Shipyard contracts|Contratos de estaleiro|Contrats de chantier|Werftverträge
Archivo administrativo|Administrative archive|Arquivo administrativo|Archives administratives|Verwaltungsarchiv
Dividendos sociales|Social dividends|Dividendos sociais|Dividendes sociaux|Sozialdividenden
Simbiosis coral|Choral symbiosis|Simbiose coral|Symbiose chorale|Chorsymbiose
Redundancia neural|Neural redundancy|Redundância neural|Redondance neurale|Neuronale Redundanz
Identidad política|Political identity|Identidade política|Identité politique|Politische Identität
Gobierno|Government|Governo|Gouvernement|Regierung
Facciones internas|Internal factions|Fações internas|Factions internes|Innere Fraktionen
Consejo de líderes|Leadership council|Conselho de líderes|Conseil des dirigeants|Führungsrat
Autoridad|Authority|Autoridade|Autorité|Autorität
Pilares|Pillars|Pilares|Piliers|Säulen
Éticas|Ethics|Éticas|Éthiques|Ethiken
Coro|Chorus|Coro|Chœur|Chor
Núcleo sintético|Synthetic core|Núcleo sintético|Noyau synthétique|Synthetischer Kern
Hay tres puntos de convicción. Cada eje admite hasta dos puntos y excluye su opuesto.|There are three conviction points. Each axis allows two points and excludes its opposite.|Há três pontos de convicção. Cada eixo aceita dois pontos e exclui o oposto.|Il y a trois points de conviction. Chaque axe accepte deux points et exclut son opposé.|Es gibt drei Überzeugungspunkte. Jede Achse erlaubt zwei Punkte und schließt ihr Gegenteil aus.
La Mente unida utiliza los tres puntos y no tiene facciones políticas.|The United mind uses all three points and has no political factions.|A Mente unida usa os três pontos e não tem fações políticas.|L’Esprit uni utilise les trois points et n’a pas de factions politiques.|Der Vereinte Geist nutzt alle drei Punkte und hat keine politischen Fraktionen.
Elige dos pilares compatibles. El tercer espacio requiere 15 niveles tecnológicos.|Choose two compatible pillars. The third slot requires 15 technology levels.|Escolhe dois pilares compatíveis. O terceiro espaço exige 15 níveis tecnológicos.|Choisissez deux piliers compatibles. Le troisième emplacement exige 15 niveaux technologiques.|Wähle zwei passende Säulen. Der dritte Platz erfordert 15 Technologiestufen.
Restablecer identidad|Reset identity|Repor identidade|Réinitialiser l’identité|Identität zurücksetzen
Identidad incompleta o incompatible|Incomplete or incompatible identity|Identidade incompleta ou incompatível|Identité incomplète ou incompatible|Unvollständige oder unvereinbare Identität
Reformar pilares|Reform pillars|Reformar pilares|Réformer les piliers|Säulen reformieren
Reformar cuesta 100 de cohesión y tiene una espera de 20 turnos.|Reforming costs 100 cohesion and has a 20-turn cooldown.|Reformar custa 100 de coesão e tem uma espera de 20 turnos.|Une réforme coûte 100 de cohésion et impose un délai de 20 tours.|Eine Reform kostet 100 Zusammenhalt und hat 20 Runden Abklingzeit.
Apoyo|Support|Apoio|Soutien|Unterstützung
Aprobación|Approval|Aprovação|Approbation|Zustimmung
Demandas|Demands|Exigências|Exigences|Forderungen
En guerra|At war|Em guerra|En guerre|Im Krieg
En paz|At peace|Em paz|En paix|Im Frieden
Comercio exterior|Foreign trade|Comércio externo|Commerce extérieur|Außenhandel
Fronteras cerradas|Closed borders|Fronteiras fechadas|Frontières fermées|Geschlossene Grenzen
Laboratorios activos|Active laboratories|Laboratórios ativos|Laboratoires actifs|Aktive Labore
Doctrinas adoptadas|Adopted doctrines|Doutrinas adotadas|Doctrines adoptées|Übernommene Doktrinen
Impuestos moderados|Moderate taxes|Impostos moderados|Impôts modérés|Mäßige Steuern
Reservas de mineral|Ore reserves|Reservas de minério|Réserves de minerai|Erzreserven
Científico|Scientist|Cientista|Scientifique|Wissenschaftler
Gobernador civil|Civil governor|Governador civil|Gouverneur civil|Ziviler Gouverneur
Analítico|Analytical|Analítico|Analytique|Analytisch
Organizador|Organizer|Organizador|Organisateur|Organisator
Mediador|Mediator|Mediador|Médiateur|Vermittler
Reclutar|Recruit|Recrutar|Recruter|Rekrutieren
Destituir|Dismiss|Demitir|Révoquer|Entlassen
Sin asignar|Unassigned|Sem atribuição|Non affecté|Nicht zugewiesen
Reclutar cuesta 80 créditos. Cada líder mantiene 2 créditos por turno y gana experiencia al ejercer.|Recruitment costs 80 credits. Each leader costs 2 credits per turn and gains experience while serving.|Recrutar custa 80 créditos. Cada líder custa 2 créditos por turno e ganha experiência em funções.|Recruter coûte 80 crédits. Chaque dirigeant coûte 2 crédits par tour et gagne de l’expérience en fonction.|Rekrutierung kostet 80 Credits. Jeder Anführer kostet 2 Credits pro Runde und sammelt Erfahrung im Amt.
Sucursales comerciales|Commercial branches|Sucursais comerciais|Succursales commerciales|Handelsniederlassungen
Abrir sucursal|Open branch|Abrir sucursal|Ouvrir une succursale|Niederlassung eröffnen
Una sucursal cuesta 180 créditos y requiere comercio y paz. Cada socio aporta un 5 % de sus ingresos y recibe un 2 % adicional, sin perder ingresos.|A branch costs 180 credits and requires trade and peace. Each partner yields 5% of its income and receives an extra 2%, without losing income.|Uma sucursal custa 180 créditos e exige comércio e paz. Cada parceiro rende 5% dos seus rendimentos e recebe mais 2%, sem perder rendimentos.|Une succursale coûte 180 crédits et exige commerce et paix. Chaque partenaire rapporte 5 % de ses revenus et reçoit 2 % supplémentaires, sans perte de revenus.|Eine Niederlassung kostet 180 Credits und erfordert Handel und Frieden. Jeder Partner liefert 5 % seiner Einnahmen und erhält 2 % zusätzlich, ohne Einnahmen zu verlieren.
Cohesión política|Political cohesion|Coesão política|Cohésion politique|Politischer Zusammenhalt
Mantenimiento civil|Civil upkeep|Manutenção civil|Entretien civil|Ziviler Unterhalt
Fatiga administrativa|Administrative fatigue|Fadiga administrativa|Fatigue administrative|Verwaltungsbelastung
Abre la ciencia en la barra superior y elige una carta en cada disciplina. Las tres ramas investigan a la vez. Los descubrimientos suben sus niveles y la dispersión aumenta sus costes.|Open science in the top bar and choose a card in each discipline. All three branches research at once. Discoveries raise their levels and sprawl increases their costs.|Abre a ciência na barra superior e escolhe uma carta em cada disciplina. Os três ramos investigam ao mesmo tempo. As descobertas aumentam os níveis e a dispersão aumenta os custos.|Ouvrez la science dans la barre supérieure et choisissez une carte par discipline. Les trois branches étudient simultanément. Les découvertes augmentent leurs niveaux et la dispersion accroît leurs coûts.|Öffne die Forschung in der oberen Leiste und wähle pro Disziplin eine Karte. Alle drei Zweige forschen gleichzeitig. Entdeckungen erhöhen ihre Stufen und Ausdehnung erhöht ihre Kosten.
turno|turn|turno|tour|Runde
turnos|turns|turnos|tours|Runden
puntos|points|pontos|points|Punkte
Nivel|Level|Nível|Niveau|Stufe
Requiere|Requires|Requer|Nécessite|Erfordert
+25 % alcance de sensores y una cuarta carta tecnológica por rama|+25% sensor range and a fourth technology card per branch|+25% alcance de sensores e uma quarta carta tecnológica por ramo|+25 % de portée des capteurs et une quatrième carte technologique par branche|+25 % Sensorreichweite und eine vierte Technologiekarte pro Zweig
Tecnología completada: {0}.|Technology completed: {0}.|Tecnologia concluída: {0}.|Technologie terminée, {0}.|Technologie abgeschlossen, {0}.
Óptica orbital|Orbital optics|Óptica orbital|Optique orbitale|Orbitale Optik
Láser coherente|Coherent laser|Laser coerente|Laser cohérent|Kohärenter Laser
Fusión confinada|Confined fusion|Fusão confinada|Fusion confinée|Eingeschlossene Fusion
Navegación relativista|Relativistic navigation|Navegação relativista|Navigation relativiste|Relativistische Navigation
Interferometría espacial|Space interferometry|Interferometria espacial|Interférométrie spatiale|Weltrauminterferometrie
Red de observatorios|Observatory network|Rede de observatórios|Réseau d’observatoires|Observatoriennetz
Lentes de plasma|Plasma lenses|Lentes de plasma|Lentilles à plasma|Plasmalinsen
Reactores de helio|Helium reactors|Reatores de hélio|Réacteurs à hélium|Heliumreaktoren
Cartografía de saltos|Jump mapping|Cartografia de saltos|Cartographie des sauts|Sprungkartografie
Matrices de escucha|Listening arrays|Matrizes de escuta|Réseaux d’écoute|Lauschanlagen
Cómputo fotónico|Photonic computing|Computação fotónica|Calcul photonique|Photonisches Rechnen
Haces de partículas|Particle beams|Feixes de partículas|Faisceaux de particules|Teilchenstrahlen
Confinamiento de antimateria|Antimatter confinement|Confinamento de antimatéria|Confinement d’antimatière|Antimaterieeinschluss
Motores de curvatura|Warp engines|Motores de curvatura|Moteurs de courbure|Krümmungsantriebe
Tomografía estelar|Stellar tomography|Tomografia estelar|Tomographie stellaire|Stellare Tomografie
Laboratorios de vacío|Vacuum laboratories|Laboratórios de vácuo|Laboratoires du vide|Vakuumlabore
Lanzas de fotones|Photon lances|Lanças de fotões|Lances photoniques|Photonenlanzen
Núcleos de punto cero|Zero-point cores|Núcleos de ponto zero|Cœurs du point zéro|Nullpunktkerne
Geometría hiperespacial|Hyperspace geometry|Geometria hiperespacial|Géométrie hyperspatiale|Hyperraumgeometrie
Sensores de neutrinos|Neutrino sensors|Sensores de neutrinos|Capteurs de neutrinos|Neutrinosensoren
Red de cálculo cuántico|Quantum computing network|Rede de cálculo quântico|Réseau de calcul quantique|Quantenrechnernetz
Artillería de singularidad|Singularity artillery|Artilharia de singularidade|Artillerie de singularité|Singularitätsartillerie
Horizontes cautivos|Captive horizons|Horizontes cativos|Horizons captifs|Gefangene Horizonte
Tránsito métrico|Metric transit|Trânsito métrico|Transit métrique|Metrischer Transit
Observación del continuo|Continuum observation|Observação do contínuo|Observation du continuum|Kontinuumsbeobachtung
Prospección profunda|Deep prospecting|Prospeção profunda|Prospection profonde|Tiefenprospektion
Robótica industrial|Industrial robotics|Robótica industrial|Robotique industrielle|Industrierobotik
Aleaciones orbitales|Orbital alloys|Ligas orbitais|Alliages orbitaux|Orbitale Legierungen
Astilleros modulares|Modular shipyards|Estaleiros modulares|Chantiers modulaires|Modulare Werften
Bastiones magnéticos|Magnetic bastions|Bastiões magnéticos|Bastions magnétiques|Magnetische Bastionen
Taladros térmicos|Thermal drills|Brocas térmicas|Foreuses thermiques|Thermalbohrer
Cadenas automatizadas|Automated assembly lines|Linhas automatizadas|Chaînes automatisées|Automatische Fertigung
Cerámicas de impacto|Impact ceramics|Cerâmicas de impacto|Céramiques d’impact|Aufprallkeramik
Diques de ensamblaje|Assembly docks|Docas de montagem|Docks d’assemblage|Montagedocks
Escudos estratificados|Layered shields|Escudos estratificados|Boucliers stratifiés|Geschichtete Schilde
Extracción resonante|Resonant extraction|Extração ressonante|Extraction résonante|Resonanzförderung
Fabricación molecular|Molecular manufacturing|Fabrico molecular|Fabrication moléculaire|Molekulare Fertigung
Estructuras celulares|Cellular structures|Estruturas celulares|Structures cellulaires|Zellstrukturen
Construcción en enjambre|Swarm construction|Construção em enxame|Construction en essaim|Schwarmbau
Fortificaciones adaptativas|Adaptive fortifications|Fortificações adaptativas|Fortifications adaptatives|Adaptive Befestigungen
Minería del manto|Mantle mining|Mineração do manto|Extraction du manteau|Mantelbergbau
Forjas autónomas|Autonomous forges|Forjas autónomas|Forges autonomes|Autonome Schmieden
Blindaje regenerativo|Regenerative armor|Blindagem regenerativa|Blindage régénératif|Regenerative Panzerung
Diques gravitatorios|Gravitational docks|Docas gravitacionais|Docks gravitationnels|Gravitationsdocks
Bastiones de fase|Phase bastions|Bastiões de fase|Bastions de phase|Phasenbastionen
Fractura planetaria|Planetary fracturing|Fratura planetária|Fracturation planétaire|Planetare Spaltung
Forjas de materia|Matter forges|Forjas de matéria|Forges de matière|Materieschmieden
Cascos metamórficos|Metamorphic hulls|Cascos metamórficos|Coques métamorphiques|Metamorphe Rümpfe
Astilleros de continuo|Continuum shipyards|Estaleiros do contínuo|Chantiers du continuum|Kontinuumswerften
Defensa de horizonte|Horizon defense|Defesa de horizonte|Défense d’horizon|Horizontverteidigung
Cultivos orbitales|Orbital crops|Culturas orbitais|Cultures orbitales|Orbitale Landwirtschaft
Hábitats sellados|Sealed habitats|Habitats selados|Habitats étanches|Versiegelte Habitate
Protocolos comerciales|Trade protocols|Protocolos comerciais|Protocoles commerciaux|Handelsprotokolle
Educación científica|Scientific education|Educação científica|Éducation scientifique|Wissenschaftliche Bildung
Administración colonial|Colonial administration|Administração colonial|Administration coloniale|Kolonialverwaltung
Medicina adaptativa|Adaptive medicine|Medicina adaptativa|Médecine adaptative|Adaptive Medizin
Ciudades biosféricas|Biospheric cities|Cidades biosféricas|Cités biosphériques|Biosphärische Städte
Mercados interestelares|Interstellar markets|Mercados interestelares|Marchés interstellaires|Interstellare Märkte
Academias planetarias|Planetary academies|Academias planetárias|Académies planétaires|Planetare Akademien
Censos interplanetarios|Interplanetary censuses|Censos interplanetários|Recensements interplanétaires|Interplanetare Volkszählung
Terapias genómicas|Genomic therapies|Terapias genómicas|Thérapies génomiques|Genomtherapien
Ecosistemas diseñados|Designed ecosystems|Ecossistemas concebidos|Écosystèmes conçus|Gestaltete Ökosysteme
Contratos de tránsito|Transit contracts|Contratos de trânsito|Contrats de transit|Transitverträge
Memoria colectiva|Collective memory|Memória coletiva|Mémoire collective|Kollektives Gedächtnis
Institutos de coordinación|Coordination institutes|Institutos de coordenação|Instituts de coordination|Koordinationsinstitute
Simbiosis dirigida|Directed symbiosis|Simbiose dirigida|Symbiose dirigée|Gelenkte Symbiose
Ecologías sintéticas|Synthetic ecologies|Ecologias sintéticas|Écologies synthétiques|Synthetische Ökologien
Redes de intercambio|Exchange networks|Redes de intercâmbio|Réseaux d’échange|Austauschnetze
Inteligencia distribuida|Distributed intelligence|Inteligência distribuída|Intelligence distribuée|Verteilte Intelligenz
Gobierno policéntrico|Polycentric governance|Governação policêntrica|Gouvernance polycentrique|Polyzentrische Verwaltung
Evolución acelerada|Accelerated evolution|Evolução acelerada|Évolution accélérée|Beschleunigte Evolution
Biosferas perpetuas|Perpetual biospheres|Biosferas perpétuas|Biosphères perpétuelles|Dauerhafte Biosphären
Economía de abundancia|Abundance economy|Economia de abundância|Économie d’abondance|Überflusswirtschaft
Conciencia expandida|Expanded consciousness|Consciência expandida|Conscience élargie|Erweitertes Bewusstsein
Administración del continuo|Continuum administration|Administração do contínuo|Administration du continuum|Kontinuumsverwaltung
Tres disciplinas investigan simultáneamente. Los puntos se reservan por rama.|Three disciplines research simultaneously. Points are stored per branch.|Três disciplinas investigam em simultâneo. Os pontos são guardados por ramo.|Trois disciplines étudient simultanément. Les points sont stockés par branche.|Drei Disziplinen forschen gleichzeitig. Punkte werden pro Zweig gespeichert.
Dispersión del Imperio|Empire sprawl|Dispersão do Império|Dispersion impériale|Reichsausdehnung
Capacidad administrativa|Administrative capacity|Capacidade administrativa|Capacité administrative|Verwaltungskapazität
Coste de investigación|Research cost|Custo de investigação|Coût de recherche|Forschungskosten
Cada colonia, sistema y población aumenta la dispersión. La administración amplía la capacidad.|Colonies, systems and population increase sprawl. Administration increases capacity.|Colónias, sistemas e população aumentam a dispersão. A administração aumenta a capacidade.|Colonies, systèmes et population augmentent la dispersion. L’administration accroît la capacité.|Kolonien, Systeme und Bevölkerung erhöhen die Ausdehnung. Verwaltung erhöht die Kapazität.
Investigación automática segura|Safe automatic research|Investigação automática segura|Recherche automatique sûre|Sichere automatische Forschung
La automatización evita tecnologías peligrosas. Cada tecnología peligrosa reduce la estabilidad en 2 puntos.|Automation avoids dangerous technologies. Each dangerous technology reduces stability by 2 points.|A automatização evita tecnologias perigosas. Cada tecnologia perigosa reduz a estabilidade em 2 pontos.|L’automatisation évite les technologies dangereuses. Chaque technologie dangereuse réduit la stabilité de 2 points.|Automatik vermeidet gefährliche Technologien. Jede gefährliche Technologie senkt die Stabilität um 2 Punkte.
Elige una carta tecnológica|Choose a technology card|Escolhe uma carta tecnológica|Choisissez une carte technologique|Wähle eine Technologiekarte
Catálogo y prerrequisitos|Catalog and prerequisites|Catálogo e pré-requisitos|Catalogue et prérequis|Katalog und Voraussetzungen
Cada era requiere cuatro descubrimientos por era anterior y la tecnología precedente de su línea.|Each era requires four discoveries per previous era and the preceding technology in its line.|Cada era exige quatro descobertas por era anterior e a tecnologia anterior da sua linha.|Chaque ère exige quatre découvertes par ère précédente et la technologie précédente de sa lignée.|Jede Ära erfordert vier Entdeckungen pro vorheriger Ära und die vorherige Technologie ihrer Linie.
Estándar|Standard|Padrão|Standard|Standard
Clave|Key|Chave|Clé|Schlüssel
Rara|Rare|Rara|Rare|Selten
Peligrosa|Dangerous|Perigosa|Dangereuse|Gefährlich
Era|Era|Era|Ère|Ära
Siguiente nivel|Next level|Próximo nível|Niveau suivant|Nächste Stufe
Bloqueada|Locked|Bloqueada|Verrouillée|Gesperrt
en reserva|stored|em reserva|en réserve|gespeichert
Imperios del Vacío|Void Empires|Impérios do Vazio|Empires du Vide|Imperien der Leere
Bota {0} naves de guerra nuevas|Launch {0} new warships|Lança {0} novas naves de guerra|Lancez {0} nouveaux vaisseaux de guerre|Baue {0} neue Kriegsschiffe
Completa {0} niveles de investigación|Complete {0} research levels|Conclui {0} níveis de investigação|Terminez {0} niveaux de recherche|Schließe {0} Forschungsstufen ab
Veta de gas exótico:|Exotic gas deposit:|Jazida de gás exótico:|Gisement de gaz exotique :|Exotisches Gasvorkommen:
Veta de materia oscura:|Dark matter deposit:|Jazida de matéria escura:|Gisement de matière noire :|Dunkle Materievorkommen:
. Tus minas extraen un {0} % en gas exótico.|. Your mines extract {0}% as exotic gas.|. As tuas minas extraem {0}% em gás exótico.|. Vos mines extraient {0} % de gaz exotique.|. Deine Minen fördern {0} % als exotisches Gas.
. Tus minas extraen un {0} % en materia oscura.|. Your mines extract {0}% as dark matter.|. As tuas minas extraem {0}% em matéria escura.|. Vos mines extraient {0} % de matière noire.|. Deine Minen fördern {0} % als dunkle Materie.
de {0} planeta(s).|of {0} planet(s).|de {0} planeta(s).|de {0} planète(s).|von {0} Planet(en).
No se pudo guardar la partida. Descarga una copia JSON desde Partidas guardadas.|Could not save the game. Download a JSON copy from Saved games.|Não foi possível guardar a partida. Descarrega uma cópia JSON em Partidas guardadas.|Impossible de sauvegarder la partie. Téléchargez une copie JSON depuis Parties sauvegardées.|Das Spiel konnte nicht gespeichert werden. Lade unter Spielstände eine JSON-Kopie herunter.
Partidas guardadas|Saved games|Partidas guardadas|Parties sauvegardées|Spielstände
Guardar|Save|Guardar|Sauvegarder|Speichern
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
Escenario|Scenario|Cenário|Scénario|Szenario
Partida libre|Free play|Jogo livre|Partie libre|Freies Spiel
Configura la galaxia, los rivales y las reglas a tu gusto desde el turno 1.|Customize the galaxy, rivals and rules however you like from turn 1.|Configure a galáxia, os rivais e as regras ao seu gosto desde o turno 1.|Configurez la galaxie, les rivaux et les règles à votre guise dès le tour 1.|Konfiguriere Galaxie, Rivalen und Regeln ab Runde 1 frei nach Wunsch.
Galaxia en guerra|Galaxy at War|Galáxia em guerra|Galaxie en guerre|Galaxie im Krieg
Todos los imperios se conocen y están en guerra abierta desde el turno 1. Empiezas con flota de choque, Física 1 y +350 cr. Solo victorias militares.|All empires know each other and start at total war from turn 1. You begin with a strike fleet, Physics 1 and +350 cr. Military victories only.|Todos os impérios conhecem-se e começam em guerra aberta no turno 1. Começa com frota de ataque, Física 1 e +350 cr. Apenas vitórias militares.|Tous les empires se connaissent et sont en guerre totale dès le tour 1. Vous démarrez avec une flotte de choc, Physique 1 et +350 cr. Victoires militaires uniquement.|Alle Imperien kennen sich und führen ab Runde 1 totalen Krieg. Du startest mit einer Kampfflotte, Physik 1 und +350 Cr. Nur Militärsiege.
Último bastión|Last Stand|Último bastião|Dernier bastion|Letztes Bollwerk
La Crisis Galáctica irrumpe en el turno 12. Empiezas con tu capital fortificada (Escudo planetario), Ingeniería 2, 2 cruceros, 2 fragatas y +500 cr.|The Galactic Crisis strikes on turn 12. You start with a fortified capital (Planetary Shield), Engineering 2, 2 cruisers, 2 frigates and +500 cr.|A Crise Galáctica irrompe no turno 12. Começa com a capital fortificada (Escudo planetário), Engenharia 2, 2 cruzadores, 2 fragatas e +500 cr.|La Crise galactique frappe au tour 12. Vous commencez avec une capitale fortifiée (Bouclier planétaire), Ingénierie 2, 2 croiseurs, 2 frégates et +500 cr.|Die Galaktische Krise bricht in Runde 12 aus. Du startest mit befestigter Hauptwelt (Planetarer Schild), Technik 2, 2 Kreuzern, 2 Fregatten und +500 Cr.
Carrera científica|Science Race|Corrida científica|Course scientifique|Wettlauf der Wissenschaft
Todos empiezan con Ciencia nivel 3, Centro de investigación y +600 cr. Compite por liderar la puntuación en el turno 120.|Everyone starts with level 3 Science, a Research Institute and +600 cr. Compete to lead the score on turn 120.|Todos começam com Ciência nível 3, Centro de investigação e +600 cr. Dispute a liderança da pontuação no turno 120.|Tous commencent avec Science niveau 3, un Institut de recherche et +600 cr. Visez la tête du classement au tour 120.|Alle starten mit Forschung Stufe 3, Forschungszentrum und +600 Cr. Führe die Wertung in Runde 120 an.
Formas de ganar|Ways to win|Formas de vencer|Façons de gagner|Siegbedingungen
Galaxia concreta|Specific galaxy|Galáxia específica|Galaxie précise|Bestimmte Galaxie
Semilla|Seed|Semente|Graine|Startwert
Al azar|Random|Aleatória|Au hasard|Zufällig
Aleatoria|Random|Aleatória|Aléatoire|Zufällig
Semilla de la galaxia|Galaxy seed|Semente da galáxia|Graine de la galaxie|Startwert der Galaxie
Se perderá la partida en curso.|The current game will be lost.|O jogo em curso será perdido.|La partie en cours sera perdue.|Das laufende Spiel geht verloren.
Fundar imperio|Found empire|Fundar império|Fonder l’empire|Imperium gründen
República|Republic|República|République|Republik
Dictadura|Dictatorship|Ditadura|Dictature|Diktatur
Supremacía|Supremacy|Supremacia|Suprématie|Vorherrschaft
Junta militar|Military junta|Junta militar|Junte militaire|Militärjunta
Gobierno representativo. Aumenta la cohesión, celebra elecciones cada 20 turnos y es incompatible con la convicción Autoritario.|Representative government. Increases cohesion, holds elections every 20 turns and is incompatible with the Authoritarian conviction.|Governo representativo. Aumenta a coesão, realiza eleições a cada 20 turnos e é incompatível com a convicção Autoritário.|Gouvernement représentatif. Augmente la cohésion, organise des élections tous les 20 tours et est incompatible avec la conviction Autoritaire.|Repräsentative Regierung. Erhöht den Zusammenhalt, hält alle 20 Runden Wahlen ab und ist mit der Überzeugung Autoritär unvereinbar.
Gobierno elegido. Cada 20 turnos hay elecciones entre las facciones con más apoyo y el ganador da un bono a su prioridad mientras gobierna.|Elected government. Every 20 turns the best-supported factions hold elections, and the winner boosts their priority while in office.|Governo eleito. A cada 20 turnos há eleições entre as fações com mais apoio e o vencedor dá um bónus à sua prioridade enquanto governa.|Gouvernement élu. Tous les 20 tours, les factions les plus soutenues s’affrontent aux élections et le vainqueur renforce sa priorité pendant son mandat.|Gewählte Regierung. Alle 20 Runden wählen die stärksten Fraktionen, und der Sieger stärkt während seiner Amtszeit seine Priorität.
Poder absoluto sin elecciones ni facciones. Los trabajos forzados aumentan la producción, pero la opresión crece y provoca disturbios y rebeliones.|Absolute power with no elections or factions. Forced labour raises output, but oppression grows and causes riots and rebellions.|Poder absoluto sem eleições nem fações. Os trabalhos forçados aumentam a produção, mas a opressão cresce e provoca distúrbios e rebeliões.|Pouvoir absolu sans élections ni factions. Le travail forcé augmente la production, mais l’oppression grandit et provoque émeutes et rébellions.|Absolute Macht ohne Wahlen und Fraktionen. Zwangsarbeit steigert die Produktion, doch die Unterdrückung wächst und führt zu Unruhen und Aufständen.
Tu especie por encima de las demás. Más cohesión en guerra; los planetas conquistados a otras especies quedan sometidos y los demás imperios desconfían de ti. Incompatible con la convicción Xenófilo.|Your species above all others. More cohesion at war; planets conquered from other species are subjugated and other empires distrust you. Incompatible with the Xenophile conviction.|A tua espécie acima das outras. Mais coesão em guerra; os planetas conquistados a outras espécies ficam submetidos e os outros impérios desconfiam de ti. Incompatível com a convicção Xenófilo.|Votre espèce au-dessus des autres. Plus de cohésion en guerre ; les planètes conquises à d’autres espèces sont soumises et les autres empires se méfient de vous. Incompatible avec la conviction Xénophile.|Deine Spezies über allen anderen. Mehr Zusammenhalt im Krieg; von anderen Spezies eroberte Planeten werden unterworfen, und andere Reiche misstrauen dir. Unvereinbar mit der Überzeugung Kosmopolitisch.
Los militares gobiernan tras un golpe de Estado, sin elecciones. Solo se llega a ella por un golpe.|The military rules after a coup, with no elections. It can only be reached through a coup.|Os militares governam após um golpe de Estado, sem eleições. Só se chega a ela por um golpe.|Les militaires gouvernent après un coup d’État, sans élections. On n’y accède que par un coup d’État.|Das Militär regiert nach einem Putsch ohne Wahlen. Sie entsteht nur durch einen Putsch.
La Supremacía no admite la convicción Xenófilo.|Supremacy does not allow the Xenophile conviction.|A Supremacia não admite a convicção Xenófilo.|La Suprématie n’admet pas la conviction Xénophile.|Die Vorherrschaft erlaubt die Überzeugung Kosmopolitisch nicht.
Régimen|Regime|Regime|Régime|Regime
Gobernante|Ruler|Governante|Dirigeant|Herrscher
Programa|Programme|Programa|Programme|Programm
Cumplido|Fulfilled|Cumprido|Rempli|Erfüllt
Sin cumplir|Unfulfilled|Por cumprir|Non rempli|Nicht erfüllt
Turnos cumplidos|Turns fulfilled|Turnos cumpridos|Tours remplis|Erfüllte Runden
Sin gobernante electo|No elected ruler|Sem governante eleito|Aucun dirigeant élu|Kein gewählter Herrscher
Las primeras elecciones darán el poder a una facción.|The first elections will hand power to a faction.|As primeiras eleições darão o poder a uma fação.|Les premières élections donneront le pouvoir à une faction.|Die ersten Wahlen geben einer Fraktion die Macht.
Próximas elecciones en|Next elections in|Próximas eleições em|Prochaines élections dans|Nächste Wahlen in
Cada candidato representa a una facción. Si cumples la demanda del gobernante, su partido tiene más fácil la reelección.|Each candidate represents a faction. If you meet the ruler’s demand, their party is more likely to be re-elected.|Cada candidato representa uma fação. Se cumprires a exigência do governante, o seu partido terá mais facilidade em ser reeleito.|Chaque candidat représente une faction. Si vous satisfaites la demande du dirigeant, son parti sera plus facilement réélu.|Jeder Kandidat vertritt eine Fraktion. Erfüllst du die Forderung des Herrschers, wird seine Partei leichter wiedergewählt.
Opresión|Oppression|Opressão|Oppression|Unterdrückung
Sube cada turno. Por encima de 40 provoca disturbios en planetas inestables; por encima de 70 pueden sublevarse e independizarse.|Rises every turn. Above 40 it causes riots on unstable planets; above 70 they may rebel and break away.|Sobe a cada turno. Acima de 40 provoca distúrbios em planetas instáveis; acima de 70 podem revoltar-se e tornar-se independentes.|Augmente à chaque tour. Au-delà de 40, elle provoque des émeutes sur les planètes instables ; au-delà de 70, elles peuvent se soulever et faire sécession.|Steigt jede Runde. Über 40 verursacht sie Unruhen auf instabilen Planeten; über 70 können sie sich erheben und unabhängig werden.
Disturbios|Riots|Distúrbios|Émeutes|Unruhen
Crear policía secreta|Create secret police|Criar polícia secreta|Créer une police secrète|Geheimpolizei aufstellen
Disolver la policía secreta|Disband the secret police|Dissolver a polícia secreta|Dissoudre la police secrète|Geheimpolizei auflösen
+10 estabilidad · 1 cr por planeta y turno · la opresión sube más rápido|+10 stability · 1 cr per planet per turn · oppression rises faster|+10 estabilidade · 1 cr por planeta e turno · a opressão sobe mais depressa|+10 stabilité · 1 cr par planète et par tour · l’oppression monte plus vite|+10 Stabilität · 1 Cr pro Planet und Runde · Unterdrückung steigt schneller
Propaganda|Propaganda|Propaganda|Propagande|Propaganda
60 de cohesión · −15 opresión|60 cohesion · −15 oppression|60 de coesão · −15 opressão|60 de cohésion · −15 oppression|60 Zusammenhalt · −15 Unterdrückung
Purga|Purge|Purga|Purge|Säuberung
+12 estabilidad 10 turnos · +20 opresión · −5 % población|+12 stability for 10 turns · +20 oppression · −5% population|+12 estabilidade durante 10 turnos · +20 opressão · −5 % população|+12 stabilité pendant 10 tours · +20 oppression · −5 % population|+12 Stabilität für 10 Runden · +20 Unterdrückung · −5 % Bevölkerung
Transición a la República|Transition to the Republic|Transição para a República|Transition vers la République|Übergang zur Republik
150 de cohesión · opresión de 30 o menos|150 cohesion · oppression of 30 or less|150 de coesão · opressão de 30 ou menos|150 de cohésion · oppression de 30 ou moins|150 Zusammenhalt · Unterdrückung von höchstens 30
La Dictadura suprime las facciones políticas.|The Dictatorship suppresses political factions.|A Ditadura suprime as fações políticas.|La Dictature supprime les factions politiques.|Die Diktatur unterdrückt die politischen Fraktionen.
Turnos en el poder|Turns in power|Turnos no poder|Tours au pouvoir|Runden an der Macht
Tras 30 turnos puedes devolver el poder a los civiles por 100 de cohesión.|After 30 turns you can return power to civilians for 100 cohesion.|Após 30 turnos podes devolver o poder aos civis por 100 de coesão.|Après 30 tours, vous pouvez rendre le pouvoir aux civils pour 100 de cohésion.|Nach 30 Runden kannst du die Macht für 100 Zusammenhalt an Zivilisten zurückgeben.
Convocar elecciones|Call elections|Convocar eleições|Convoquer des élections|Wahlen ausrufen
Pasas a República · 100 de cohesión|You become a Republic · 100 cohesion|Passas a República · 100 de coesão|Vous devenez une République · 100 de cohésion|Du wirst zur Republik · 100 Zusammenhalt
Sometido: +25 % producción y −20 estabilidad; puede sublevarse. Asimilando: −25 % producción y −5 estabilidad durante 25 turnos; después se integra en tu pueblo.|Subjugated: +25% output and −20 stability; it may rebel. Assimilating: −25% output and −5 stability for 25 turns; then it joins your people.|Submetido: +25 % produção e −20 estabilidade; pode revoltar-se. Em assimilação: −25 % produção e −5 estabilidade durante 25 turnos; depois integra-se no teu povo.|Soumise : +25 % de production et −20 de stabilité ; elle peut se soulever. En assimilation : −25 % de production et −5 de stabilité pendant 25 tours ; ensuite elle rejoint votre peuple.|Unterworfen: +25 % Produktion und −20 Stabilität; kann sich erheben. Assimilierung: −25 % Produktion und −5 Stabilität für 25 Runden; danach gehört er zu deinem Volk.
Sometido|Subjugated|Submetido|Soumise|Unterworfen
Asimilando|Assimilating|Em assimilação|En assimilation|Wird assimiliert
Asimilar|Assimilate|Assimilar|Assimiler|Assimilieren
Someter|Subjugate|Submeter|Soumettre|Unterwerfen
No tienes planetas conquistados a otras especies.|You have no planets conquered from other species.|Não tens planetas conquistados a outras espécies.|Vous n’avez aucune planète conquise à d’autres espèces.|Du hast keine von anderen Spezies eroberten Planeten.
Descontento militar|Military discontent|Descontentamento militar|Mécontentement militaire|Unmut im Militär
Si la estabilidad media sigue por debajo de 35, el ejército puede dar un golpe de Estado.|If average stability stays below 35, the army may stage a coup.|Se a estabilidade média continuar abaixo de 35, o exército pode dar um golpe de Estado.|Si la stabilité moyenne reste sous 35, l’armée peut tenter un coup d’État.|Bleibt die durchschnittliche Stabilität unter 35, kann die Armee putschen.
Golpe sofocado: −10 estabilidad durante|Coup suppressed: −10 stability for|Golpe sufocado: −10 estabilidade durante|Coup d’État réprimé : −10 de stabilité pendant|Putsch niedergeschlagen: −10 Stabilität für
Elecciones generales|General elections|Eleições gerais|Élections générales|Allgemeine Wahlen
Tus ciudadanos eligen gobernante para los próximos 20 turnos. Cada candidato representa a una facción y, si gana, su prioridad recibe un bono mientras gobierne. Si cumples su demanda, su partido tendrá más fácil la reelección.|Your citizens choose a ruler for the next 20 turns. Each candidate represents a faction and, if elected, boosts its priority while in office. If you meet their demand, their party will find re-election easier.|Os teus cidadãos escolhem o governante para os próximos 20 turnos. Cada candidato representa uma fação e, se ganhar, a sua prioridade recebe um bónus enquanto governar. Se cumprires a sua exigência, o seu partido terá mais facilidade em ser reeleito.|Vos citoyens élisent un dirigeant pour les 20 prochains tours. Chaque candidat représente une faction et, s’il gagne, sa priorité reçoit un bonus pendant son mandat. Si vous satisfaites sa demande, son parti sera plus facilement réélu.|Deine Bürger wählen einen Herrscher für die nächsten 20 Runden. Jeder Kandidat vertritt eine Fraktion und stärkt nach seinem Sieg deren Priorität. Erfüllst du seine Forderung, wird seine Partei leichter wiedergewählt.
Apoyar a {0}|Back {0}|Apoiar {0}|Soutenir {0}|{0} unterstützen
{0} % en las encuestas|{0}% in the polls|{0} % nas sondagens|{0} % dans les sondages|{0} % in den Umfragen
campaña de 100 cr, +20 puntos en las urnas|100 cr campaign, +20 points at the ballot box|campanha de 100 cr, +20 pontos nas urnas|campagne de 100 cr, +20 points dans les urnes|Wahlkampf für 100 Cr, +20 Punkte an der Urne
Sin candidato|No candidate|Sem candidato|Aucun candidat|Kein Kandidat
Dejar que el pueblo decida|Let the people decide|Deixar o povo decidir|Laisser le peuple décider|Das Volk entscheiden lassen
Sin coste|Free|Sem custo|Gratuit|Kostenlos
Suspender las elecciones|Suspend the elections|Suspender as eleições|Suspendre les élections|Wahlen aussetzen
Pasas a Dictadura con 30 de opresión: sin facciones ni elecciones, pero con disturbios si la opresión crece|You become a Dictatorship with 30 oppression: no factions or elections, but riots if oppression grows|Passas a Ditadura com 30 de opressão: sem fações nem eleições, mas com distúrbios se a opressão crescer|Vous devenez une Dictature avec 30 d’oppression : ni factions ni élections, mais des émeutes si l’oppression grandit|Du wirst zur Diktatur mit 30 Unterdrückung: keine Fraktionen oder Wahlen, aber Unruhen, wenn die Unterdrückung wächst
Las urnas se cierran. Ahora gobiernas por decreto.|The ballot boxes close. You now rule by decree.|As urnas fecham-se. Agora governas por decreto.|Les urnes se ferment. Vous gouvernez désormais par décret.|Die Wahlurnen schließen. Du regierst jetzt per Dekret.
Suspendes las elecciones y gobiernas por decreto.|You suspend the elections and rule by decree.|Suspendes as eleições e governas por decreto.|Vous suspendez les élections et gouvernez par décret.|Du setzt die Wahlen aus und regierst per Dekret.
{0} ({1}) gana las elecciones con el {2} % de los votos.|{0} ({1}) wins the elections with {2}% of the vote.|{0} ({1}) vence as eleições com {2} % dos votos.|{0} ({1}) remporte les élections avec {2} % des voix.|{0} ({1}) gewinnt die Wahlen mit {2} % der Stimmen.
{0} ({1}) gana las elecciones con el {2} % de los votos. Renueva su mandato.|{0} ({1}) wins the elections with {2}% of the vote and is re-elected.|{0} ({1}) vence as eleições com {2} % dos votos. Renova o mandato.|{0} ({1}) remporte les élections avec {2} % des voix et est réélu.|{0} ({1}) gewinnt die Wahlen mit {2} % der Stimmen und wird wiedergewählt.
Diplomáticos|Diplomats|Diplomatas|Diplomates|Diplomaten
+20 de opinión en cada primer contacto y sus acuerdos comerciales rinden el doble.|+20 opinion on every first contact, and their trade agreements yield twice as much.|+20 de opinião em cada primeiro contacto e os seus acordos comerciais rendem o dobro.|+20 d’opinion à chaque premier contact et leurs accords commerciaux rapportent le double.|+20 Meinung bei jedem Erstkontakt, und ihre Handelsabkommen bringen doppelt so viel.
Sangre guerrera|Warrior blood|Sangue guerreiro|Sang guerrier|Kriegerblut
Sus naves ganan experiencia el doble de rápido y cada planeta conquistado deja un botín de créditos.|Their ships gain experience twice as fast, and every conquered planet yields loot in credits.|As suas naves ganham experiência duas vezes mais depressa e cada planeta conquistado deixa um saque em créditos.|Leurs vaisseaux gagnent de l’expérience deux fois plus vite et chaque planète conquise rapporte un butin en crédits.|Ihre Schiffe sammeln doppelt so schnell Erfahrung, und jeder eroberte Planet bringt Beute in Credits.
Enjambre|Swarm|Enxame|Essaim|Schwarm
Sus colonias nuevas nacen con hasta 10k colonos extra, pero los planetas casi llenos pierden 10 de estabilidad.|Their new colonies start with up to 10k extra colonists, but nearly full planets lose 10 stability.|As suas novas colónias nascem com até 10k colonos extra, mas os planetas quase cheios perdem 10 de estabilidade.|Leurs nouvelles colonies démarrent avec jusqu’à 10k colons supplémentaires, mais les planètes presque pleines perdent 10 de stabilité.|Ihre neuen Kolonien starten mit bis zu 10k zusätzlichen Siedlern, aber fast volle Planeten verlieren 10 Stabilität.
Gremio mercante|Merchant guild|Guilda mercante|Guilde marchande|Händlergilde
Compran un 15 % más barato y venden un 15 % más caro en el mercado galáctico, y sus rutas comerciales rinden un 20 % más.|They buy 15% cheaper and sell 15% dearer on the galactic market, and their trade routes yield 20% more.|Compram 15 % mais barato e vendem 15 % mais caro no mercado galáctico, e as suas rotas comerciais rendem mais 20 %.|Ils achètent 15 % moins cher et vendent 15 % plus cher sur le marché galactique, et leurs routes commerciales rapportent 20 % de plus.|Sie kaufen 15 % billiger und verkaufen 15 % teurer auf dem galaktischen Markt, und ihre Handelsrouten bringen 20 % mehr ein.
Cristalinos|Crystalline|Cristalinos|Cristallins|Kristallin
Extraen el doble de cristal de sus planetas y convierten el cristal sobrante en investigación.|They mine twice as much crystal from their planets and turn surplus crystal into research.|Extraem o dobro de cristal dos seus planetas e convertem o cristal excedente em investigação.|Ils extraient deux fois plus de cristal de leurs planètes et convertissent le surplus en recherche.|Sie fördern doppelt so viel Kristall auf ihren Planeten und wandeln überschüssigen Kristall in Forschung um.
Saqueadores|Raiders|Saqueadores|Pillards|Plünderer
Encuentran más anomalías, los pecios les rinden el doble y sus flotas saquean los planetas que asedian.|They find more anomalies, wrecks yield them twice as much, and their fleets plunder the planets they besiege.|Encontram mais anomalias, os destroços rendem-lhes o dobro e as suas frotas saqueiam os planetas que cercam.|Ils trouvent plus d’anomalies, les épaves leur rapportent le double et leurs flottes pillent les planètes qu’elles assiègent.|Sie finden mehr Anomalien, Wracks bringen ihnen doppelt so viel, und ihre Flotten plündern belagerte Planeten.
Misiones|Missions|Missões|Missions|Missionen
Los demás imperios los aprecian más cada turno y los planetas que conquistan ganan +15 de estabilidad durante 25 turnos.|Other empires like them more every turn, and the planets they conquer gain +15 stability for 25 turns.|Os outros impérios apreciam-nos mais a cada turno e os planetas que conquistam ganham +15 de estabilidade durante 25 turnos.|Les autres empires les apprécient davantage à chaque tour et les planètes qu’ils conquièrent gagnent +15 de stabilité pendant 25 tours.|Andere Imperien mögen sie jede Runde mehr, und eroberte Planeten erhalten 25 Runden lang +15 Stabilität.
Ciudades flotantes|Floating cities|Cidades flutuantes|Cités flottantes|Schwimmende Städte
+15 % de población máxima en mundos oceánicos y continentales.|+15% maximum population on ocean and continental worlds.|+15 % de população máxima em mundos oceânicos e continentais.|+15 % de population maximale sur les mondes océaniques et continentaux.|+15 % maximale Bevölkerung auf Ozean- und Kontinentalwelten.
Litófagos|Lithophages|Litófagos|Lithophages|Steinfresser
Habitan mundos áridos, volcánicos y yermos (45 % de habitabilidad como mínimo) y crecen un 20 % más rápido comiendo mineral.|They inhabit arid, volcanic and barren worlds (at least 45% habitability) and grow 20% faster by eating ore.|Habitam mundos áridos, vulcânicos e ermos (pelo menos 45 % de habitabilidade) e crescem 20 % mais depressa comendo minério.|Ils habitent les mondes arides, volcaniques et stériles (au moins 45 % d’habitabilité) et croissent 20 % plus vite en mangeant du minerai.|Sie bewohnen trockene, vulkanische und öde Welten (mindestens 45 % Bewohnbarkeit) und wachsen 20 % schneller, indem sie Erz fressen.
Telepatía|Telepathy|Telepatia|Télépathie|Telepathie
Detectan flotas al doble de su alcance de sensores, conocen a todos los imperios desde el principio y combaten con +10 % de ataque en sus propios sistemas.|They detect fleets at twice their sensor range, know every empire from the start and fight with +10% attack in their own systems.|Detetam frotas ao dobro do seu alcance de sensores, conhecem todos os impérios desde o início e combatem com +10 % de ataque nos seus próprios sistemas.|Ils détectent les flottes au double de leur portée de capteurs, connaissent tous les empires dès le début et combattent avec +10 % d’attaque dans leurs propres systèmes.|Sie erkennen Flotten in doppelter Sensorreichweite, kennen alle Imperien von Anfang an und kämpfen in ihren eigenen Systemen mit +10 % Angriff.
+{0}° {1}|+{0}° {1}|+{0}° {1}|+{0}° {1}|+{0}° {1}
−{0}° {1}|−{0}° {1}|−{0}° {1}|−{0}° {1}|−{0}° {1}
+{0} estabilidad|+{0} stability|+{0} estabilidade|+{0} stabilité|+{0} Stabilität
−{0} estabilidad|−{0} stability|−{0} estabilidade|−{0} stabilité|−{0} Stabilität
Eruditos|Scholars|Eruditos|Érudits|Gelehrte
Sanguinarios|Bloodthirsty|Sanguinários|Sanguinaires|Blutrünstig
Piel de coraza|Armoured hide|Pele de couraça|Peau blindée|Panzerhaut
Ingenieros navales|Naval engineers|Engenheiros navais|Ingénieurs navals|Schiffsingenieure
Gregarios|Gregarious|Gregários|Grégaires|Gesellig
Mercaderes natos|Born merchants|Mercadores natos|Marchands-nés|Geborene Händler
Manos hábiles|Skilled hands|Mãos hábeis|Mains habiles|Geschickte Hände
Mineros natos|Born miners|Mineiros natos|Mineurs-nés|Geborene Bergleute
Prolíficos|Prolific|Prolíficos|Prolifiques|Fruchtbar
Nómadas|Nomads|Nómadas|Nomades|Nomaden
Constructores de murallas|Wall builders|Construtores de muralhas|Bâtisseurs de remparts|Mauerbauer
Pueblo unido|United people|Povo unido|Peuple uni|Geeintes Volk
Vigías|Lookouts|Vigias|Vigies|Späher
Longevos|Long-lived|Longevos|Longévifs|Langlebig
Tripulaciones austeras|Frugal crews|Tripulações austeras|Équipages frugaux|Genügsame Besatzungen
Adaptables|Adaptable|Adaptáveis|Adaptables|Anpassungsfähig
Frágiles|Fragile|Frágeis|Fragiles|Zerbrechlich
Reacios a luchar|Reluctant fighters|Avessos à luta|Réticents au combat|Kampfscheu
Desdeñan el saber|Scornful of learning|Desdenham o saber|Dédaigneux du savoir|Wissensverächter
Derrochadores|Spendthrifts|Esbanjadores|Dépensiers|Verschwenderisch
Lentos|Slow|Lentos|Lents|Langsam
Poco fértiles|Infertile|Pouco férteis|Peu fertiles|Wenig fruchtbar
Confiados|Unguarded|Confiantes|Trop confiants|Arglos
Revoltosos|Unruly|Rebeldes|Turbulents|Aufsässig
Delicados|Delicate|Delicados|Délicats|Empfindlich
Vida breve|Short-lived|Vida breve|Vie brève|Kurzlebig
experiencia de líderes|leader experience|experiência de líderes|expérience des dirigeants|Führungserfahrung
mantenimiento de naves|ship upkeep|manutenção de naves|entretien des vaisseaux|Schiffsunterhalt
tolerancia al clima|climate tolerance|tolerância ao clima|tolérance au climat|Klimatoleranz
(+1 pt)|(+1 pt)|(+1 pt)|(+1 pt)|(+1 Pkt.)
Ventajas|Strengths|Vantagens|Atouts|Stärken
Defectos (devuelven puntos)|Flaws (give points back)|Defeitos (devolvem pontos)|Défauts (rendent des points)|Schwächen (geben Punkte zurück)
Máximo 5 rasgos. Dos rasgos sobre lo mismo se sustituyen.|Up to 5 traits. Two traits affecting the same thing replace each other.|Máximo de 5 traços. Dois traços sobre o mesmo substituem-se.|5 traits au maximum. Deux traits portant sur la même chose se remplacent.|Höchstens 5 Merkmale. Zwei Merkmale mit derselben Wirkung ersetzen einander.
ataque|attack|ataque|attaque|Angriff
velocidad|speed|velocidade|vitesse|Geschwindigkeit
sensores|sensors|sensores|capteurs|Sensoren
casco de naves|ship hull|casco de naves|coque des vaisseaux|Schiffsrumpf
defensas planetarias|planetary defences|defesas planetárias|défenses planétaires|planetare Verteidigung
población máxima|maximum population|população máxima|population maximale|maximale Bevölkerung
coste de naves|ship cost|custo de naves|coût des vaisseaux|Schiffskosten
estabilidad|stability|estabilidade|stabilité|Stabilität
comercio|trade|comércio|commerce|Handel
Adaptables e inquietos: arraigan en climas muy variados y sus naves llegan antes que nadie. Sin defectos: la mejor opción para empezar.|Adaptable and restless: they take root in very varied climates and their ships arrive before anyone else’s. No flaws: the best choice to start with.|Adaptáveis e inquietos: enraízam em climas muito variados e as suas naves chegam antes de todos. Sem defeitos: a melhor opção para começar.|Adaptables et curieux : ils s’implantent sous des climats très variés et leurs vaisseaux arrivent avant tous les autres. Sans défaut : le meilleur choix pour débuter.|Anpassungsfähig und rastlos: Sie siedeln in sehr unterschiedlichen Klimazonen, und ihre Schiffe sind schneller da als alle anderen. Ohne Schwächen: die beste Wahl für den Einstieg.
Reptiles de mundos desérticos, con una cultura guerrera: temibles en el campo de batalla y hábiles en la forja, pero desprecian el estudio.|Reptiles from desert worlds with a warrior culture: fearsome in battle and skilled at the forge, but they despise study.|Répteis de mundos desérticos com uma cultura guerreira: temíveis em batalha e hábeis na forja, mas desprezam o estudo.|Reptiles de mondes désertiques à la culture guerrière : redoutables au combat et habiles à la forge, mais ils méprisent l’étude.|Reptilien von Wüstenwelten mit einer Kriegerkultur: furchterregend im Kampf und geschickt an der Schmiede, aber sie verachten das Lernen.
Insectoides de mundos fríos que se multiplican sin descanso. Sus tripulaciones viven con casi nada, pero sus naves son endebles y su colmena gasta todo lo que gana.|Insectoids from cold worlds that multiply without rest. Their crews live on almost nothing, but their ships are flimsy and the hive spends everything it earns.|Insetoides de mundos frios que se multiplicam sem descanso. As suas tripulações vivem com quase nada, mas as suas naves são frágeis e a colmeia gasta tudo o que ganha.|Insectoïdes de mondes froids qui se multiplient sans relâche. Leurs équipages vivent de presque rien, mais leurs vaisseaux sont fragiles et la ruche dépense tout ce qu’elle gagne.|Insektoide von kalten Welten, die sich unaufhörlich vermehren. Ihre Besatzungen leben von fast nichts, doch ihre Schiffe sind schwach und der Schwarm gibt alles aus, was er verdient.
Mercaderes e ingenieros mineros de mundos templados y cálidos. Prefieren pagar a luchar y descuidan sus defensas.|Merchants and mining engineers from temperate and warm worlds. They would rather pay than fight, and they neglect their defences.|Mercadores e engenheiros de minas de mundos temperados e quentes. Preferem pagar a lutar e descuidam as suas defesas.|Marchands et ingénieurs des mines de mondes tempérés et chauds. Ils préfèrent payer plutôt que combattre et négligent leurs défenses.|Händler und Bergbauingenieure von gemäßigten und warmen Welten. Sie zahlen lieber, als zu kämpfen, und vernachlässigen ihre Verteidigung.
Seres cristalinos de mundos helados, obsesionados con el saber y hábiles artesanos. Sus ciudades son fortalezas, pero sus naves se quiebran con facilidad.|Crystalline beings from icy worlds, obsessed with knowledge and skilled at their craft. Their cities are fortresses, but their ships shatter easily.|Seres cristalinos de mundos gelados, obcecados pelo saber e hábeis artesãos. As suas cidades são fortalezas, mas as suas naves quebram-se com facilidade.|Êtres cristallins de mondes glacés, obsédés par le savoir et habiles artisans. Leurs cités sont des forteresses, mais leurs vaisseaux se brisent facilement.|Kristalline Wesen von Eiswelten, besessen vom Wissen und geschickte Handwerker. Ihre Städte sind Festungen, doch ihre Schiffe zerbrechen leicht.
Nómadas de mundos volcánicos, exploradores incansables: viven de lo que encuentran y apenas fortifican sus mundos.|Nomads from volcanic worlds and tireless explorers: they live off what they find and barely fortify their worlds.|Nómadas de mundos vulcânicos, exploradores incansáveis: vivem do que encontram e mal fortificam os seus mundos.|Nomades de mondes volcaniques, explorateurs infatigables : ils vivent de ce qu’ils trouvent et fortifient à peine leurs mondes.|Nomaden von Vulkanwelten und unermüdliche Entdecker: Sie leben von dem, was sie finden, und befestigen ihre Welten kaum.
Una orden de eruditos y misioneros que funda colegios y observatorios en cada mundo que alcanza. Sus maestros viven siglos, pero sus naves son frágiles.|An order of scholars and missionaries that founds colleges and observatories on every world it reaches. Their teachers live for centuries, but their ships are fragile.|Uma ordem de eruditos e missionários que funda colégios e observatórios em cada mundo que alcança. Os seus mestres vivem séculos, mas as suas naves são frágeis.|Un ordre d’érudits et de missionnaires qui fonde collèges et observatoires sur chaque monde atteint. Leurs maîtres vivent des siècles, mais leurs vaisseaux sont fragiles.|Ein Orden von Gelehrten und Missionaren, der auf jeder erreichten Welt Kollegien und Sternwarten gründet. Ihre Lehrer leben Jahrhunderte, doch ihre Schiffe sind zerbrechlich.
Anfibios de mundos oceánicos: muy exigentes con el clima y poco dados a la guerra, pero sus ciudades rebosan de gente.|Amphibians from ocean worlds: very demanding about climate and not fond of war, but their cities overflow with people.|Anfíbios de mundos oceânicos: muito exigentes com o clima e pouco dados à guerra, mas as suas cidades transbordam de gente.|Amphibiens de mondes océaniques : très exigeants sur le climat et peu enclins à la guerre, mais leurs cités débordent d’habitants.|Amphibien von Ozeanwelten: sehr anspruchsvoll beim Klima und wenig kriegerisch, doch ihre Städte sind voller Leben.
Gigantes de roca que se alimentan de minerales y blindan sus naves con su propia piel. Llenan sus mundos de colonias y desdeñan la ciencia.|Rock giants that feed on minerals and armour their ships with their own skin. They fill their worlds with colonies and scorn science.|Gigantes de rocha que se alimentam de minerais e blindam as suas naves com a própria pele. Enchem os seus mundos de colónias e desdenham a ciência.|Géants de roche qui se nourrissent de minéraux et blindent leurs vaisseaux de leur propre peau. Ils remplissent leurs mondes de colonies et dédaignent la science.|Felsriesen, die sich von Mineralien ernähren und ihre Schiffe mit der eigenen Haut panzern. Sie füllen ihre Welten mit Kolonien und verachten die Wissenschaft.
Una mente colectiva telepática que percibe lo que ocurre a años luz. Poco dada a la guerra.|A telepathic collective mind that senses what happens light-years away. Not fond of war.|Uma mente coletiva telepática que percebe o que acontece a anos-luz. Pouco dada à guerra.|Un esprit collectif télépathique qui perçoit ce qui se passe à des années-lumière. Peu enclin à la guerre.|Ein telepathisches Kollektiv, das spürt, was Lichtjahre entfernt geschieht. Wenig kriegerisch.
Nacidos en flotas generacionales: construyen naves más baratas y veloces que nadie, pero el dinero se les va en ellas y descuidan sus mundos.|Born in generation fleets: they build cheaper, faster ships than anyone, but their money goes into them and they neglect their worlds.|Nascidos em frotas geracionais: constroem naves mais baratas e velozes do que ninguém, mas o dinheiro vai-se todo nelas e descuidam os seus mundos.|Nés dans des flottes générationnelles : ils construisent des vaisseaux moins chers et plus rapides que quiconque, mais leur argent y passe et ils négligent leurs mondes.|In Generationenflotten geboren: Sie bauen billigere und schnellere Schiffe als alle anderen, doch ihr Geld fließt ganz hinein und sie vernachlässigen ihre Welten.
Una red de hongos que convierte cada colonia en una fortaleza viva. Unida como nadie, pero lenta, y ningún individuo dura mucho.|A fungal network that turns every colony into a living fortress. United like no other, but slow, and no individual lasts long.|Uma rede de fungos que transforma cada colónia numa fortaleza viva. Unida como ninguma, mas lenta, e nenhum indivíduo dura muito.|Un réseau de champignons qui fait de chaque colonie une forteresse vivante. Uni comme nul autre, mais lent, et aucun individu ne dure longtemps.|Ein Pilzgeflecht, das jede Kolonie in eine lebende Festung verwandelt. Geeint wie kein anderes, aber langsam, und kein Einzelwesen lebt lange.
Ciudadanía|Citizenship|Cidadania|Citoyenneté|Staatsbürgerschaft
Residencia|Residency|Residência|Résidence|Aufenthaltsrecht
Servidumbre|Servitude|Servidão|Servitude|Knechtschaft
Viven como los tuyos: casi sin tensiones y con más hijos, pero pagan menos impuestos.|They live like your own: hardly any tension and more children, but they pay less tax.|Vivem como os teus: quase sem tensões e com mais filhos, mas pagam menos impostos.|Ils vivent comme les vôtres : presque pas de tensions et plus d’enfants, mais ils paient moins d’impôts.|Sie leben wie dein eigenes Volk: kaum Spannungen und mehr Kinder, aber sie zahlen weniger Steuern.
Trabajan y pagan como todos, sin voz en el gobierno.|They work and pay like everyone, with no say in government.|Trabalham e pagam como todos, sem voz no governo.|Ils travaillent et paient comme tous, sans voix au gouvernement.|Sie arbeiten und zahlen wie alle, ohne Stimme in der Regierung.
Trabajo forzado en minas y fábricas. No pueden migrar, pueden provocar disturbios y ofende a los demás imperios.|Forced labour in mines and factories. They cannot migrate, may riot, and it offends other empires.|Trabalho forçado em minas e fábricas. Não podem migrar, podem causar motins e ofende os outros impérios.|Travail forcé dans les mines et les usines. Ils ne peuvent pas migrer, risquent de se révolter et cela offense les autres empires.|Zwangsarbeit in Minen und Fabriken. Sie dürfen nicht auswandern, können Unruhen auslösen, und es empört andere Imperien.
convivencia fácil|easy coexistence|convivência fácil|cohabitation facile|leichtes Zusammenleben
doble tensión|double tension|tensão dupla|tension doublée|doppelte Spannung
tensión normal|normal tension|tensão normal|tension normale|normale Spannung
Especies y derechos|Species and rights|Espécies e direitos|Espèces et droits|Spezies und Rechte
Derechos de las especies|Species rights|Direitos das espécies|Droits des espèces|Rechte der Spezies
Migración abierta|Open migration|Migração aberta|Migration ouverte|Offene Migration
Migración cerrada|Closed migration|Migração fechada|Migration fermée|Geschlossene Migration
La gente se muda sola de los mundos llenos o de mal clima a otros con sitio|People move on their own from full or harsh worlds to others with room|As pessoas mudam-se sozinhas dos mundos cheios ou de mau clima para outros com espaço|Les gens quittent d’eux-mêmes les mondes pleins ou au climat rude pour d’autres qui ont de la place|Die Leute ziehen von selbst aus vollen oder unwirtlichen Welten in andere mit Platz
Nadie cambia de planeta por su cuenta|Nobody changes planet on their own|Ninguém muda de planeta por conta própria|Personne ne change de planète de son propre chef|Niemand wechselt von sich aus den Planeten
Todos tus habitantes son de tu especie. Si conquistas planetas o acoges refugiados, aquí decidirás sus derechos.|All your inhabitants belong to your species. If you conquer planets or take in refugees, you will decide their rights here.|Todos os teus habitantes são da tua espécie. Se conquistares planetas ou acolheres refugiados, decidirás aqui os seus direitos.|Tous vos habitants sont de votre espèce. Si vous conquérez des planètes ou accueillez des réfugiés, vous déciderez ici de leurs droits.|Alle deine Bewohner gehören zu deiner Spezies. Wenn du Planeten eroberst oder Flüchtlinge aufnimmst, entscheidest du hier über ihre Rechte.
Cambiar los derechos de una especie cuesta 25 de cohesión y no se puede repetir en 10 turnos.|Changing a species’ rights costs 25 cohesion and cannot be repeated for 10 turns.|Mudar os direitos de uma espécie custa 25 de coesão e não se pode repetir durante 10 turnos.|Modifier les droits d’une espèce coûte 25 de cohésion et ne peut être répété avant 10 tours.|Die Rechte einer Spezies zu ändern kostet 25 Zusammenhalt und ist erst nach 10 Runden erneut möglich.
Tu imperio Xenófilo lleva mejor la convivencia.|Your Xenophile empire handles coexistence better.|O teu império Xenófilo lida melhor com a convivência.|Votre empire Xénophile vit mieux la cohabitation.|Dein xenophiles Imperium kommt mit dem Zusammenleben besser zurecht.
Tu imperio Xenófobo lleva peor la convivencia.|Your Xenophobe empire handles coexistence worse.|O teu império Xenófobo lida pior com a convivência.|Votre empire Xénophobe vit moins bien la cohabitation.|Dein xenophobes Imperium kommt mit dem Zusammenleben schlechter zurecht.
se puede cambiar en|can change in|pode mudar em|modifiable dans|änderbar in
Incompatible con|Incompatible with|Incompatível com|Incompatible avec|Unvereinbar mit
Migración reciente: +{0}k|Recent migration: +{0}k|Migração recente: +{0}k|Migration récente : +{0}k|Letzte Wanderung: +{0}k
Migración reciente: −{0}k|Recent migration: −{0}k|Migração recente: −{0}k|Migration récente : −{0}k|Letzte Wanderung: −{0}k
Refugiados de guerra|War refugees|Refugiados de guerra|Réfugiés de guerre|Kriegsflüchtlinge
{0} ha caído y {1}k de sus habitantes huyen de la guerra. Piden asilo en {2}. La mayoría son {3}.|{0} has fallen and {1}k of its people are fleeing the war. They seek asylum on {2}. Most are {3}.|{0} caiu e {1}k dos seus habitantes fogem da guerra. Pedem asilo em {2}. A maioria são {3}.|{0} est tombée et {1}k de ses habitants fuient la guerre. Ils demandent l’asile sur {2}. La plupart sont des {3}.|{0} ist gefallen, und {1}k Bewohner fliehen vor dem Krieg. Sie bitten auf {2} um Asyl. Die meisten sind {3}.
Acogerlos como ciudadanos|Take them in as citizens|Acolhê-los como cidadãos|Les accueillir comme citoyens|Als Bürger aufnehmen
Cuesta 40 créditos · su especie recibe la ciudadanía y mejora más la opinión de su imperio|Costs 40 credits · their species gains citizenship and their empire’s opinion improves more|Custa 40 créditos · a sua espécie recebe a cidadania e melhora mais a opinião do seu império|Coûte 40 crédits · leur espèce reçoit la citoyenneté et l’opinion de leur empire s’améliore davantage|Kostet 40 Credits · ihre Spezies erhält die Staatsbürgerschaft, und die Meinung ihres Imperiums steigt stärker
Cerrarles la puerta|Turn them away|Fechar-lhes a porta|Leur fermer la porte|Sie abweisen
Tus Xenófilos protestan: −15 de cohesión|Your Xenophiles protest: −15 cohesion|Os teus Xenófilos protestam: −15 de coesão|Vos Xénophiles protestent : −15 de cohésion|Deine Xenophilen protestieren: −15 Zusammenhalt
+{0}k de población en {1} · cuesta 20 créditos|+{0}k population on {1} · costs 20 credits|+{0}k de população em {1} · custa 20 créditos|+{0}k d’habitants sur {1} · coûte 20 crédits|+{0}k Bevölkerung auf {1} · kostet 20 Credits
{0}k refugiados se instalan en {1}.|{0}k refugees settle on {1}.|{0}k refugiados instalam-se em {1}.|{0}k réfugiés s’installent sur {1}.|{0}k Flüchtlinge lassen sich auf {1} nieder.
{0}k refugiados empiezan una nueva vida en {1}.|{0}k refugees start a new life on {1}.|{0}k refugiados começam uma nova vida em {1}.|{0}k réfugiés commencent une nouvelle vie sur {1}.|{0}k Flüchtlinge beginnen ein neues Leben auf {1}.
{0}k evacuados de {1} llegan a {2}.|{0}k evacuees from {1} reach {2}.|{0}k evacuados de {1} chegam a {2}.|{0}k évacués de {1} arrivent sur {2}.|{0}k Evakuierte von {1} erreichen {2}.
Los siervos de {0} se amotinan: su producción cae a la mitad durante 5 turnos.|The serfs on {0} riot: its output is halved for 5 turns.|Os servos de {0} amotinam-se: a sua produção cai para metade durante 5 turnos.|Les serfs de {0} se mutinent : la production est réduite de moitié pendant 5 tours.|Die Knechte auf {0} meutern: Die Produktion halbiert sich für 5 Runden.
Sometes a su especie a servidumbre|You hold their species in servitude|Submetes a sua espécie à servidão|Vous asservissez leur espèce|Du hältst ihre Spezies in Knechtschaft
Impones la servidumbre|You impose servitude|Impões a servidão|Vous imposez la servitude|Du führst Knechtschaft ein
Das la ciudadanía a su especie|You grant their species citizenship|Dás a cidadania à sua espécie|Vous accordez la citoyenneté à leur espèce|Du gibst ihrer Spezies die Staatsbürgerschaft
Liberas a su especie de la servidumbre|You free their species from servitude|Libertas a sua espécie da servidão|Vous libérez leur espèce de la servitude|Du befreist ihre Spezies aus der Knechtschaft
Acogiste a sus refugiados|You took in their refugees|Acolheste os seus refugiados|Vous avez accueilli leurs réfugiés|Du hast ihre Flüchtlinge aufgenommen
Diste un hogar a sus refugiados|You gave their refugees a home|Deste um lar aos seus refugiados|Vous avez offert un foyer à leurs réfugiés|Du hast ihren Flüchtlingen ein Zuhause gegeben
Reclamación territorial|Territorial claim|Reivindicação territorial|Revendication territoriale|Gebietsanspruch
Exiges los sistemas que reclamas. Pedirlos en la paz es más fácil.|You demand the systems you claim. They are easier to obtain in the peace.|Exiges os sistemas que reivindicas. É mais fácil pedi-los na paz.|Vous exigez les systèmes revendiqués. Il est plus facile de les obtenir à la paix.|Du forderst die beanspruchten Systeme. Im Frieden sind sie leichter zu bekommen.
Amenaza en la frontera|Border threat|Ameaça na fronteira|Menace à la frontière|Bedrohung an der Grenze
Reclaman un sistema tuyo y te adelantas.|They claim one of your systems and you strike first.|Reivindicam um sistema teu e tu antecipas-te.|Ils revendiquent un de vos systèmes et vous prenez les devants.|Sie beanspruchen eines deiner Systeme, und du kommst ihnen zuvor.
Liberación|Liberation|Libertação|Libération|Befreiung
Tienen sometida a gente de tu especie.|They are oppressing people of your species.|Mantêm submetida gente da tua espécie.|Ils oppriment des membres de votre espèce.|Sie unterdrücken Angehörige deiner Spezies.
Guerra ideológica|Ideological war|Guerra ideológica|Guerre idéologique|Ideologischer Krieg
Sus convicciones son contrarias a las tuyas.|Their convictions oppose yours.|As suas convicções são contrárias às tuas.|Leurs convictions s’opposent aux vôtres.|Ihre Überzeugungen widersprechen deinen.
Subyugación|Subjugation|Subjugação|Assujettissement|Unterwerfung
Quieres convertirlos en tu estado vasallo. Es más fácil imponerlo en la paz.|You want to make them your vassal state. It is easier to impose in the peace.|Queres torná-los teu estado vassalo. É mais fácil impô-lo na paz.|Vous voulez en faire votre État vassal. C’est plus facile à imposer à la paix.|Du willst sie zu deinem Vasallenstaat machen. Das lässt sich im Frieden leichter durchsetzen.
Sin motivo|No reason|Sem motivo|Sans motif|Ohne Grund
Nadie lo entenderá: pierdes reputación y tu pueblo se cansa antes.|Nobody will understand: you lose reputation and your people tire sooner.|Ninguém vai entender: perdes reputação e o teu povo cansa-se mais cedo.|Personne ne comprendra : vous perdez en réputation et votre peuple se lasse plus vite.|Niemand wird es verstehen: Du verlierst Ansehen, und dein Volk ermüdet schneller.
Guerra defensiva|Defensive war|Guerra defensiva|Guerre défensive|Verteidigungskrieg
Elige el motivo de la guerra|Choose the reason for war|Escolhe o motivo da guerra|Choisissez le motif de la guerre|Wähle den Kriegsgrund
opinión de los demás|others’ opinion|opinião dos outros|opinion des autres|Meinung der anderen
cohesión|cohesion|coesão|cohésion|Zusammenhalt
desgaste|exhaustion|desgaste|lassitude|Erschöpfung
Antes reclama uno de sus sistemas|First claim one of their systems|Primeiro reivindica um dos seus sistemas|Revendiquez d’abord un de leurs systèmes|Beanspruche zuerst eines ihrer Systeme
No reclaman nada tuyo|They claim nothing of yours|Não reivindicam nada teu|Ils ne revendiquent rien chez vous|Sie beanspruchen nichts von dir
No oprimen a tu especie|They do not oppress your species|Não oprimem a tua espécie|Ils n’oppriment pas votre espèce|Sie unterdrücken deine Spezies nicht
Vuestras convicciones no chocan|Your convictions do not clash|As vossas convicções não chocam|Vos convictions ne s’opposent pas|Eure Überzeugungen widersprechen sich nicht
Necesitas ser claramente más fuerte y 40 de cohesión|You must be clearly stronger and have 40 cohesion|Precisas de ser claramente mais forte e de 40 de coesão|Il faut être nettement plus fort et avoir 40 de cohésion|Du musst deutlich stärker sein und 40 Zusammenhalt haben
Marcador de la guerra|War score|Marcador da guerra|Score de guerre|Kriegsstand
La declaraste tú|You declared it|Foste tu que a declaraste|Vous l’avez déclarée|Von dir erklärt
La declararon ellos|They declared it|Foram eles que a declararam|Ils l’ont déclarée|Von ihnen erklärt
Motivo|Reason|Motivo|Motif|Grund
Tu desgaste|Your exhaustion|O teu desgaste|Votre lassitude|Deine Erschöpfung
Su desgaste|Their exhaustion|O desgaste deles|Leur lassitude|Ihre Erschöpfung
Ocupas|You occupy|Ocupas|Vous occupez|Du besetzt
Te ocupan|They occupy|Ocupam-te|Ils vous occupent|Sie besetzen
Condiciones de paz|Peace terms|Condições de paz|Conditions de paix|Friedensbedingungen
Fronteras actuales|Current borders|Fronteiras atuais|Frontières actuelles|Aktuelle Grenzen
Cada uno conserva lo que ocupa|Each side keeps what it occupies|Cada um fica com o que ocupa|Chacun garde ce qu’il occupe|Jeder behält, was er besetzt
Se devuelve todo lo ocupado|All occupied planets are returned|Devolve-se tudo o que foi ocupado|Tout ce qui est occupé est rendu|Alles Besetzte wird zurückgegeben
Vasallaje|Vassalage|Vassalagem|Vassalité|Vasallenschaft
Pasan a ser tu estado vasallo|They become your vassal state|Passam a ser teu estado vassalo|Ils deviennent votre État vassal|Sie werden dein Vasallenstaat
Exigir|Demand|Exigir|Exiger|Fordern
Sistema reclamado|Claimed system|Sistema reivindicado|Système revendiqué|Beanspruchtes System
Cobrar reparaciones|Demand reparations|Cobrar reparações|Exiger des réparations|Reparationen fordern
Pagar indemnización|Pay compensation|Pagar indemnização|Verser une indemnité|Entschädigung zahlen
cristal|crystal|cristal|cristal|Kristall
Disposición a firmar|Willingness to sign|Disposição para assinar|Volonté de signer|Bereitschaft zur Unterschrift
Aceptarían|They would accept|Aceitariam|Ils accepteraient|Sie würden annehmen
Se negarían|They would refuse|Recusariam|Ils refuseraient|Sie würden ablehnen
Proponer la paz|Propose peace|Propor a paz|Proposer la paix|Frieden vorschlagen
la guerra acaba de empezar|the war has only just begun|a guerra acabou de começar|la guerre vient de commencer|der Krieg hat gerade erst begonnen
te faltan créditos|you lack credits|faltam-te créditos|il vous manque des crédits|dir fehlen Credits
no entregarán todos sus sistemas|they will not hand over all their systems|não entregarão todos os seus sistemas|ils ne céderont pas tous leurs systèmes|sie geben nicht alle ihre Systeme her
piden mejores condiciones|they want better terms|pedem melhores condições|ils veulent de meilleures conditions|sie verlangen bessere Bedingungen
Reclamas:|You claim:|Reivindicas:|Vous revendiquez :|Du beanspruchst:
Reclamas este sistema.|You claim this system.|Reivindicas este sistema.|Vous revendiquez ce système.|Du beanspruchst dieses System.
Reclamar {0}|Claim {0}|Reivindicar {0}|Revendiquer {0}|{0} beanspruchen
Una reclamación es motivo de guerra y permite exigir ese sistema en la paz. Máximo 4 por imperio.|A claim is a reason for war and lets you demand that system in the peace. Up to 4 per empire.|Uma reivindicação é motivo de guerra e permite exigir esse sistema na paz. Máximo de 4 por império.|Une revendication est un motif de guerre et permet d’exiger ce système à la paix. 4 au maximum par empire.|Ein Anspruch ist ein Kriegsgrund und erlaubt, das System im Frieden zu fordern. Höchstens 4 pro Imperium.
Planeta ocupado: produce un 15 % menos y tiene −5 de estabilidad hasta que firmes la paz o pasen 30 turnos.|Occupied planet: 15% less output and −5 stability until you sign the peace or 30 turns pass.|Planeta ocupado: produz menos 15 % e tem −5 de estabilidade até assinares a paz ou passarem 30 turnos.|Planète occupée : production réduite de 15 % et −5 de stabilité jusqu’à la paix ou pendant 30 tours.|Besetzter Planet: 15 % weniger Produktion und −5 Stabilität, bis du Frieden schließt oder 30 Runden vergehen.
Tregua de 15 turnos. Cada uno conserva lo que ocupa.|A 15-turn truce. Each side keeps what it occupies.|Trégua de 15 turnos. Cada um fica com o que ocupa.|Trêve de 15 tours. Chacun garde ce qu’il occupe.|15 Runden Waffenruhe. Jeder behält, was er besetzt.
Tu pueblo está agotado|Your people are exhausted|O teu povo está exausto|Votre peuple est épuisé|Dein Volk ist erschöpft
La guerra ha durado demasiado: tu desgaste ha llegado al máximo y las calles piden la paz con {0}.|The war has gone on too long: your exhaustion is at its peak and the streets demand peace with {0}.|A guerra durou demasiado: o teu desgaste chegou ao máximo e as ruas pedem a paz com {0}.|La guerre a trop duré : votre lassitude est à son comble et la rue réclame la paix avec {0}.|Der Krieg dauert zu lange: Deine Erschöpfung ist am Höhepunkt, und die Straße fordert Frieden mit {0}.
Firmar un alto el fuego|Sign a ceasefire|Assinar um cessar-fogo|Signer un cessez-le-feu|Waffenstillstand unterzeichnen
Paz inmediata. Cada uno conserva lo que ocupa.|Immediate peace. Each side keeps what it occupies.|Paz imediata. Cada um fica com o que ocupa.|Paix immédiate. Chacun garde ce qu’il occupe.|Sofortiger Frieden. Jeder behält, was er besetzt.
Las armas callan y la gente sale a celebrarlo.|The guns fall silent and people take to the streets to celebrate.|As armas calam-se e as pessoas saem para celebrar.|Les armes se taisent et la foule sort fêter la nouvelle.|Die Waffen schweigen, und die Menschen feiern auf den Straßen.
Pedir un último esfuerzo|Ask for one last effort|Pedir um último esforço|Demander un dernier effort|Eine letzte Anstrengung fordern
Cuesta 40 de cohesión · el desgaste baja a 75|Costs 40 cohesion · exhaustion drops to 75|Custa 40 de coesão · o desgaste desce para 75|Coûte 40 de cohésion · la lassitude descend à 75|Kostet 40 Zusammenhalt · die Erschöpfung sinkt auf 75
Tu discurso convence, por ahora.|Your speech convinces them, for now.|O teu discurso convence, por agora.|Votre discours convainc, pour l’instant.|Deine Rede überzeugt, vorerst.
Ignorar las protestas|Ignore the protests|Ignorar os protestos|Ignorer les protestations|Die Proteste ignorieren
Disturbios en hasta 3 planetas · el desgaste baja a 85|Riots on up to 3 planets · exhaustion drops to 85|Motins em até 3 planetas · o desgaste desce para 85|Émeutes sur 3 planètes au plus · la lassitude descend à 85|Unruhen auf bis zu 3 Planeten · die Erschöpfung sinkt auf 85
Las protestas se convierten en disturbios.|The protests turn into riots.|Os protestos transformam-se em motins.|Les protestations tournent à l’émeute.|Aus den Protesten werden Unruhen.
{0} rechaza tus condiciones de paz.|{0} rejects your peace terms.|{0} rejeita as tuas condições de paz.|{0} rejette vos conditions de paix.|{0} lehnt deine Friedensbedingungen ab.
Declaras la guerra a {0}. Motivo: {1}.|You declare war on {0}. Reason: {1}.|Declaras guerra a {0}. Motivo: {1}.|Vous déclarez la guerre à {0}. Motif : {1}.|Du erklärst {0} den Krieg. Grund: {1}.
Reclamas {0}, de {1}: es motivo de guerra y podrás exigirlo en la paz.|You claim {0}, held by {1}: it is a reason for war and you can demand it in the peace.|Reivindicas {0}, de {1}: é motivo de guerra e poderás exigi-lo na paz.|Vous revendiquez {0}, à {1} : c’est un motif de guerre et vous pourrez l’exiger à la paix.|Du beanspruchst {0} von {1}: Das ist ein Kriegsgrund, und du kannst es im Frieden fordern.
Recuperas {0} por el tratado de paz.|You recover {0} through the peace treaty.|Recuperas {0} pelo tratado de paz.|Vous récupérez {0} grâce au traité de paix.|Du erhältst {0} durch den Friedensvertrag zurück.
Devuelves {0} a {1}.|You return {0} to {1}.|Devolves {0} a {1}.|Vous rendez {0} à {1}.|Du gibst {0} an {1} zurück.
Habitantes|Inhabitants|Habitantes|Habitants|Bewohner
Clima {0} %|Climate {0} %|Clima {0} %|Climat {0} %|Klima {0} %
La producción, el crecimiento y la defensa usan los rasgos de quienes viven aquí. La especie que mejor soporta el clima va ganando peso.|Production, growth and defence use the traits of those who live here. The species best suited to the climate slowly gains ground.|A produção, o crescimento e a defesa usam os traços de quem vive aqui. A espécie que melhor suporta o clima vai ganhando peso.|La production, la croissance et la défense utilisent les traits de ceux qui vivent ici. L’espèce la mieux adaptée au climat gagne peu à peu du terrain.|Produktion, Wachstum und Verteidigung nutzen die Merkmale der hiesigen Bewohner. Die Spezies, die das Klima am besten verträgt, gewinnt allmählich an Gewicht.
Convivencia: −{0} de estabilidad.|Coexistence: −{0} stability.|Convivência: −{0} de estabilidade.|Cohabitation : −{0} de stabilité.|Zusammenleben: −{0} Stabilität.
: hasta {0}k|: up to {0}k|: até {0}k|: jusqu’à {0}k|: bis zu {0}k
Estas especies de tu imperio vivirían mejor aquí. Embárcalas desde un planeta donde habiten.|These species of your empire would live better here. Load them from a planet where they live.|Estas espécies do teu império viveriam melhor aqui. Embarca-as num planeta onde habitem.|Ces espèces de votre empire vivraient mieux ici. Embarquez-les depuis une planète où elles habitent.|Diese Spezies deines Imperiums würden hier besser leben. Nimm sie auf einem Planeten an Bord, auf dem sie wohnen.
Quién embarca|Who boards|Quem embarca|Qui embarque|Wer an Bord geht
Automático|Automatic|Automático|Automatique|Automatisch
Colonos: {0}|Colonists: {0}|Colonos: {0}|Colons : {0}|Kolonisten: {0}
Especies del imperio|Species of the empire|Espécies do império|Espèces de l’empire|Spezies des Imperiums
{0} conserva a sus habitantes: {1}.|{0} keeps its inhabitants: {1}.|{0} mantém os seus habitantes: {1}.|{0} garde ses habitants : {1}.|{0} behält seine Bewohner: {1}.
Temperatura {0}° · habitabilidad media|Temperature {0}° · average habitability|Temperatura {0}° · habitabilidade média|Température {0}° · habitabilité moyenne|Temperatur {0}° · mittlere Bewohnbarkeit
rango de la mayoría {0}°–{1}°|majority’s range {0}°–{1}°|faixa da maioria {0}°–{1}°|plage de la majorité {0}°–{1}°|Bereich der Mehrheit {0}°–{1}°
Mecánica única (opcional, elige una)|Unique mechanic (optional, choose one)|Mecânica única (opcional, escolhe uma)|Mécanique unique (facultative, une au choix)|Einzigartige Mechanik (optional, eine wählen)
(1 pt)|(1 pt)|(1 pt)|(1 pt)|(1 Pkt.)
(2 pts)|(2 pts)|(2 pts)|(2 pts)|(2 Pkt.)
Flota hogar|Home fleet|Frota-lar|Flotte foyer|Heimatflotte
Sus naves se reparan un 10 % por turno en cualquier lugar y sus colonizadores cuestan la mitad.|Their ships repair 10% per turn anywhere, and their colony ships cost half.|As suas naves reparam 10 % por turno em qualquer lugar e os seus colonizadores custam metade.|Leurs vaisseaux se réparent de 10 % par tour n’importe où et leurs colonisateurs coûtent moitié moins.|Ihre Schiffe reparieren sich überall um 10 % pro Runde, und ihre Kolonieschiffe kosten die Hälfte.
Micelio|Mycelium|Micélio|Mycélium|Myzel
Sus planetas con 50k habitantes se extienden solos a los planetas libres de su sistema.|Their planets with 50k inhabitants spread on their own to free planets in their system.|Os seus planetas com 50k habitantes espalham-se sozinhos para os planetas livres do seu sistema.|Leurs planètes de 50k habitants s’étendent d’elles-mêmes aux planètes libres de leur système.|Ihre Planeten mit 50k Einwohnern breiten sich von selbst auf freie Planeten ihres Systems aus.
Botín de guerra en {0}: +{1} créditos.|War loot at {0}: +{1} credits.|Saque de guerra em {0}: +{1} créditos.|Butin de guerre sur {0} : +{1} crédits.|Kriegsbeute auf {0}: +{1} Credits.
Vuestras mentes rozan las de {0}: primer contacto telepático.|Your minds brush against those of {0}: telepathic first contact.|As vossas mentes tocam as de {0}: primeiro contacto telepático.|Vos esprits effleurent ceux de {0} : premier contact télépathique.|Eure Geister berühren die von {0}: telepathischer Erstkontakt.
El micelio se extiende de {0} a {1}: nueva colonia.|The mycelium spreads from {0} to {1}: new colony.|O micélio espalha-se de {0} para {1}: nova colónia.|Le mycélium s’étend de {0} à {1} : nouvelle colonie.|Das Myzel breitet sich von {0} nach {1} aus: neue Kolonie.
{0} gana las elecciones.|{0} wins the elections.|{0} vence as eleições.|{0} remporte les élections.|{0} gewinnt die Wahlen.
{0} renueva su mandato.|{0} is re-elected.|{0} renova o mandato.|{0} est réélu.|{0} wird wiedergewählt.
Las elecciones se anulan.|The elections are annulled.|As eleições são anuladas.|Les élections sont annulées.|Die Wahlen werden annulliert.
Golpe de Estado|Coup d’état|Golpe de Estado|Coup d’État|Staatsstreich
La inestabilidad se ha prolongado demasiado. Un grupo de almirantes rodea la sede del gobierno y exige el poder.|The instability has lasted too long. A group of admirals surrounds the seat of government and demands power.|A instabilidade prolongou-se demasiado. Um grupo de almirantes cerca a sede do governo e exige o poder.|L’instabilité a trop duré. Un groupe d’amiraux encercle le siège du gouvernement et exige le pouvoir.|Die Instabilität hat zu lange gedauert. Eine Gruppe von Admirälen umstellt den Regierungssitz und fordert die Macht.
Aceptar la Junta militar|Accept the military junta|Aceitar a Junta militar|Accepter la junte militaire|Die Militärjunta akzeptieren
Gobierna una Junta militar: +8 % ataque y +3 % defensas, −5 % impuestos y sin elecciones durante al menos 30 turnos|A military junta rules: +8% attack and +3% defences, −5% taxes and no elections for at least 30 turns|Governa uma Junta militar: +8 % ataque e +3 % defesas, −5 % impostos e sem eleições durante pelo menos 30 turnos|Une junte militaire gouverne : +8 % d’attaque et +3 % de défenses, −5 % d’impôts et pas d’élections pendant au moins 30 tours|Eine Militärjunta regiert: +8 % Angriff und +3 % Verteidigung, −5 % Steuern und mindestens 30 Runden keine Wahlen
Los almirantes asumen el gobierno.|The admirals take over the government.|Os almirantes assumem o governo.|Les amiraux prennent le gouvernement.|Die Admiräle übernehmen die Regierung.
Una Junta militar toma el poder.|A military junta seizes power.|Uma Junta militar toma o poder.|Une junte militaire prend le pouvoir.|Eine Militärjunta ergreift die Macht.
Resistir|Resist|Resistir|Résister|Widerstand leisten
Cuesta 100 de cohesión y −10 de estabilidad durante 10 turnos|Costs 100 cohesion and −10 stability for 10 turns|Custa 100 de coesão e −10 de estabilidade durante 10 turnos|Coûte 100 de cohésion et −10 de stabilité pendant 10 tours|Kostet 100 Zusammenhalt und −10 Stabilität für 10 Runden
Las tropas leales sofocan el golpe, pero el país queda herido.|Loyal troops crush the coup, but the nation is left scarred.|As tropas leais sufocam o golpe, mas o país fica ferido.|Les troupes loyales écrasent le coup d’État, mais le pays en sort meurtri.|Loyale Truppen schlagen den Putsch nieder, doch das Land ist gezeichnet.
Disturbios en {0}: su producción cae a la mitad durante 5 turnos.|Riots on {0}: its output is halved for 5 turns.|Distúrbios em {0}: a sua produção cai para metade durante 5 turnos.|Émeutes sur {0} : sa production est divisée par deux pendant 5 tours.|Unruhen auf {0}: Die Produktion halbiert sich für 5 Runden.
¡Rebelión en {0}! El planeta se independiza y su población se dispersa.|Rebellion on {0}! The planet breaks away and its population scatters.|Rebelião em {0}! O planeta torna-se independente e a sua população dispersa-se.|Rébellion sur {0} ! La planète fait sécession et sa population se disperse.|Aufstand auf {0}! Der Planet wird unabhängig und seine Bevölkerung zerstreut sich.
{0} se subleva y expulsa a tu gobierno.|{0} rises up and expels your government.|{0} revolta-se e expulsa o teu governo.|{0} se soulève et chasse votre gouvernement.|{0} erhebt sich und vertreibt deine Regierung.
Rebelión en {0}: el planeta se independiza de {1}.|Rebellion on {0}: the planet breaks away from {1}.|Rebelião em {0}: o planeta torna-se independente de {1}.|Rébellion sur {0} : la planète fait sécession de {1}.|Aufstand auf {0}: Der Planet löst sich von {1}.
{0} se ha asimilado: ya forma parte de tu pueblo.|{0} has been assimilated and is now part of your people.|{0} foi assimilado: já faz parte do teu povo.|{0} a été assimilée : elle fait désormais partie de votre peuple.|{0} wurde assimiliert und gehört nun zu deinem Volk.
Golpe de Estado en {0}: ahora gobierna una Junta militar.|Coup in {0}: a military junta now rules.|Golpe de Estado em {0}: agora governa uma Junta militar.|Coup d’État chez {0} : une junte militaire gouverne désormais.|Staatsstreich bei {0}: Jetzt regiert eine Militärjunta.
Ordenas una purga de disidentes.|You order a purge of dissidents.|Ordenas uma purga de dissidentes.|Vous ordonnez une purge des dissidents.|Du ordnest eine Säuberung von Dissidenten an.
La Dictadura da paso a la República.|The Dictatorship gives way to the Republic.|A Ditadura dá lugar à República.|La Dictature cède la place à la République.|Die Diktatur weicht der Republik.
Transición democrática: tu imperio vuelve a celebrar elecciones.|Democratic transition: your empire holds elections again.|Transição democrática: o teu império volta a realizar eleições.|Transition démocratique : votre empire organise à nouveau des élections.|Demokratischer Übergang: Dein Reich hält wieder Wahlen ab.
La Junta militar convoca elecciones.|The military junta calls elections.|A Junta militar convoca eleições.|La junte militaire convoque des élections.|Die Militärjunta ruft Wahlen aus.
Los militares devuelven el poder: tu imperio pasa a ser una República.|The military hands back power: your empire becomes a Republic.|Os militares devolvem o poder: o teu império passa a ser uma República.|Les militaires rendent le pouvoir : votre empire devient une République.|Das Militär gibt die Macht zurück: Dein Reich wird zur Republik.
Galaxia|Galaxy|Galáxia|Galaxie|Galaxie
Anterior|Previous|Anterior|Précédent|Zurück
Siguiente|Next|Seguinte|Suivant|Weiter
Pasos|Steps|Passos|Étapes|Schritte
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
colonizando|colonizing|a colonizar|colonisation|kolonisiert
Colonización automática|Auto-colonize|Colonização automática|Colonisation automatique|Automatisch kolonisieren
Detener colonización|Stop colonizing|Parar colonização|Arrêter colonisation|Kolonisierung stoppen
Colonización automática activa: busca mundos habitables libres para colonizar.|Auto-colonize active: searching for free habitable worlds to colonize.|Colonização automática ativa: a procurar mundos habitáveis livres para colonizar.|Colonisation automatique active : recherche de mondes habitables libres à coloniser.|Automatische Kolonisierung aktiv: sucht nach freien bewohnbaren Welten.
Todo|All|Tudo|Tout|Alle
Avisos|Alerts|Avisos|Alertes|Hinweise
Combate|Combat|Combate|Combat|Kampf
Filtrar registro o turno (ej. T12)…|Filter log or turn (e.g. T12)…|Filtrar registo ou turno (ex. T12)…|Filtrer le journal ou le tour (ex. T12)…|Protokoll oder Runde filtern (z. B. T12)…
No hay entradas que coincidan con este filtro.|No entries match this filter.|Nenhuma entrada corresponde a este filtro.|Aucune entrée ne correspond à ce filtre.|Keine Einträge passen zu diesem Filter.
ruta auto|auto route|rota auto|route auto|Auto-Route
Deshacer mov.|Undo move|Desfazer mov.|Annuler dép.|Zug rückg.
Deshacer el último movimiento de este turno (Ctrl+Z)|Undo the last move this turn (Ctrl+Z)|Desfazer o último movimento deste turno (Ctrl+Z)|Annuler le dernier déplacement de ce tour (Ctrl+Z)|Letzte Bewegung dieser Runde rückgängig machen (Strg+Z)
Ruta automática de mineral|Automatic mineral route|Rota automática de minério|Route automatique de minerai|Automatische Erzroute
Lleva mineral de un planeta propio a otro cada viaje sin dar órdenes manuales.|Carries minerals from one of your planets to another each trip without manual orders.|Transporta minério de um planeta seu para outro em cada viagem sem ordens manuais.|Transporte du minerai d’une de vos planètes à une autre à chaque voyage sans ordres manuels.|Transportiert Erz automatisch zwischen zwei eigenen Planeten ohne manuelle Befehle.
Origen|Origin|Origem|Origine|Herkunft
Destino|Destination|Destino|Destination|Ziel
Activar ruta|Start route|Ativar rota|Activer la route|Route starten
Invertir|Reverse|Inverter|Inverser|Umkehren
Cancelar ruta|Cancel route|Cancelar rota|Annuler la route|Route abbrechen
Ruta automática activa: espera mineral en el origen para partir.|Automatic route active: waiting for minerals at origin to depart.|Rota automática ativa: à espera de minério na origem para partir.|Route automatique active : en attente de minerai à l’origine pour partir.|Automatische Route aktiv: wartet am Start auf Erz zum Abflug.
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
Asteroides|Asteroids|Asteroides|Astéroïdes|Asteroiden
Agujero negro|Black hole|Buraco negro|Trou noir|Schwarzes Loch
Neutrones|Neutron star|Estrela de neutrões|Étoile à neutrons|Neutronenstern
Especie nativa primitiva|Primitive native species|Espécie nativa primitiva|Espèce indigène primitive|Primitive einheimische Spezies
Proteger (60 cr)|Protect (60 cr)|Proteger (60 cr)|Protéger (60 cr)|Schützen (60 Cr)
Integrar (140 cr · 4 t)|Integrate (140 cr · 4 t)|Integrar (140 cr · 4 t)|Intégrer (140 cr · 4 t)|Integrieren (140 Cr · 4 R)
Explotar (40 cr)|Exploit (40 cr)|Explorar (40 cr)|Exploiter (40 cr)|Ausbeuten (40 Cr)
Comprar 150 min|Buy 150 min|Comprar 150 min|Acheter 150 min|150 Erz kaufen
Vender 150 min|Sell 150 min|Vender 150 min|Vendre 150 min|150 Erz verkaufen
Intercambio científico|Science exchange|Intercâmbio científico|Échange scientifique|Wissenschaftsaustausch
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
Edificios únicos · {0}/{1}|Unique buildings · {0}/{1}|Edifícios únicos · {0}/{1}|Bâtiments uniques · {0}/{1}|Einzigartige Gebäude · {0}/{1}
1 ranura (2 a 80k pob., 3 a 180k).|1 slot (2 at 80k pop., 3 at 180k).|1 espaço (2 a 80k pop., 3 a 180k).|1 emplacement (2 à 80k pop., 3 à 180k).|1 Platz (2 ab 80k Bev., 3 ab 180k).
2 ranuras (3 a 180k pob.).|2 slots (3 at 180k pop.).|2 espaços (3 a 180k pop.).|2 emplacements (3 à 180k pop.).|2 Plätze (3 ab 180k Bev.).
Máximo de 3 ranuras desbloqueado.|Maximum of 3 slots unlocked.|Máximo de 3 espaços desbloqueado.|Maximum de 3 emplacements débloqué.|Maximum von 3 Plätzen freigeschaltet.
Construido|Built|Construído|Construit|Gebaut
Demoler|Demolish|Demolir|Démolir|Abreißen
Demoler para liberar la ranura|Demolish to free the slot|Demolir para libertar o espaço|Démolir pour libérer l’emplacement|Abreißen, um den Platz freizugeben
Sin ranuras|No slots|Sem espaços|Aucun emplacement|Keine Plätze
Foro cívico|Civic Forum|Fórum cívico|Forum civique|Bürgerforum
+10 % estabilidad y +2,5 cohesión por turno.|+10 % stability and +2.5 cohesion per turn.|+10 % estabilidade e +2,5 coesão por turno.|+10 % stabilité et +2,5 cohésion par tour.|+10 % Stabilität und +2,5 Kohäsion pro Runde.
Centro de investigación|Research Institute|Centro de investigação|Institut de recherche|Forschungszentrum
+25 % ciencia y +4 ciencia base en este planeta.|+25 % science and +4 base science on this planet.|+25 % ciência e +4 ciência base neste planeta.|+25 % science et +4 science de base sur cette planète.|+25 % Forschung und +4 Grundforschung auf diesem Planeten.
Bolsa de comercio|Trade Exchange|Bolsa de comércio|Bourse commerciale|Handelsbörse
+15 % impuestos y +35 % valor comercial del planeta.|+15 % taxes and +35 % planetary trade value.|+15 % impostos e +35 % valor comercial do planeta.|+15 % impôts et +35 % valeur commerciale de la planète.|+15 % Steuern und +35 % Handelswert des Planeten.
Escudo planetario|Planetary Shield|Escudo planetário|Bouclier planétaire|Planetarer Schild
+35 % defensas, +25 % límite, +30 % guarnición y mitad de desgaste por asedio.|+35 % defenses, +25 % cap, +30 % garrison and half siege wear.|+35 % defesas, +25 % limite, +30 % guarnição e metade do desgaste em cerco.|+35 % défenses, +25 % limite, +30 % garnison et moitié d’usure en siège.|+35 % Verteidigung, +25 % Limit, +30 % Garnison und halber Belagerungsschaden.
Ascensor orbital|Orbital Elevator|Elevador orbital|Ascenseur orbital|Weltraumlift
+20 % minería y fábricas, y −10 % coste de naves en este planeta.|+20 % mining and factories, and −10 % ship cost on this planet.|+20 % mineração e fábricas, e −10 % custo de naves neste planeta.|+20 % mines et usines, et −10 % coût des vaisseaux sur cette planète.|+20 % Bergbau und Fabriken sowie −10 % Schiffskosten auf diesem Planeten.
Arcología biosférica|Biosphere Arcology|Arcologia biosférica|Arcologie biosphérique|Biosphären-Arkologie
+25 % población máx., +20 % crecimiento y +8 % estabilidad.|+25 % max. population, +20 % growth and +8 % stability.|+25 % população máx., +20 % crescimento e +8 % estabilidade.|+25 % pop. max., +20 % croissance et +8 % stabilité.|+25 % max. Bevölkerung, +20 % Wachstum und +8 % Stabilität.
Máx|Max|Máx|Max|Max
Coste:|Cost:|Custo:|Coût :|Kosten:
Coste|Cost|Custo|Coût|Kosten
Población|Population|População|Population|Bevölkerung
Población máx. para ti|Max. population for you|População máx. para si|Population max. pour vous|Max. Bevölkerung für dich
Estabilidad|Stability|Estabilidade|Stabilité|Stabilität
Impuestos|Taxes|Impostos|Impôts|Steuern
Mineral|Minerals|Minério|Minerai|Erz
Cristal|Crystal|Cristal|Cristal|Kristall
Gas exótico|Exotic gas|Gás exótico|Gaz exotique|Exotisches Gas
Materia oscura|Dark matter|Matéria escura|Matière noire|Dunkle Materie
Falta gas exótico|Not enough exotic gas|Falta gás exótico|Gaz exotique insuffisant|Nicht genug exotisches Gas
Falta materia oscura|Not enough dark matter|Falta matéria escura|Matière noire insuffisante|Nicht genug dunkle Materie
Enorme|Huge|Enorme|Immense|Riesig
150 planetas|150 planets|150 planetas|150 planètes|150 Planeten
Centro logístico|Logistics Hub|Centro logístico|Centre logistique|Logistikzentrum
Logística automática|Auto-logistics|Logística automática|Logistique auto|Auto-Logistik
Detener logística|Stop logistics|Parar logística|Arrêter logistique|Logistik stoppen
Mineral local|Local minerals|Minério local|Minerai local|Lokales Erz
Disponible en red|Network available|Disponível na rede|Disponible sur réseau|Im Netz verfügbar
Aislado|Isolated|Isolado|Isolé|Isoliert
Red comercial y logística|Trade & logistics network|Rede comercial e logística|Réseau commercial et logistique|Handels- & Logistiknetz
Ciencia|Science|Ciência|Science|Forschung
Tecnologías raras · {0}/{1}|Rare technologies · {0}/{1}|Tecnologias raras · {0}/{1}|Technologies rares · {0}/{1}|Seltene Technologien · {0}/{1}
Descubierta|Discovered|Descoberta|Découverte|Entdeckt
Solo se descubren en anomalías espaciales y excavaciones de ruinas antiguas.|Only discovered through space anomalies and ancient ruin excavations.|Apenas descobertas em anomalias espaciais e escavações de ruínas antigas.|Découvertes uniquement via des anomalies spatiales et des fouilles de ruines antiques.|Nur durch Weltraumanomalien und Ausgrabungen antiker Ruinen entdeckbar.
Propulsión de antimateria|Antimatter Propulsion|Propulsão de antimatéria|Propulsion antimatière|Antimaterie-Antrieb
+20 % velocidad de todas tus naves.|+20 % speed for all your ships.|+20 % velocidade de todas as suas naves.|+20 % de vitesse pour tous vos vaisseaux.|+20 % Geschwindigkeit für alle deine Schiffe.
Nanomáquinas de casco|Hull Nanomachines|Nanomáquinas de casco|Nanomachines de coque|Rumpf-Nanomaschinen
Todas tus naves reparan +8 % de casco cada turno en cualquier lugar.|All your ships repair +8 % hull every turn anywhere.|Todas as suas naves reparam +8 % de casco a cada turno em qualquer lugar.|Tous vos vaisseaux réparent +8 % de coque à chaque tour n’importe où.|Alle deine Schiffe reparieren jede Runde überall +8 % Rumpf.
Cañones de plasma oscuro|Dark Plasma Cannons|Canhões de plasma escuro|Canons à plasma sombre|Dunkelplasma-Kanonen
+15 % ataque de todas tus naves de guerra.|+15 % attack for all your warships.|+15 % ataque de todas as suas naves de guerra.|+15 % d’attaque pour tous vos vaisseaux de guerre.|+15 % Angriff für alle deine Kriegsschiffe.
Computación cuántica|Quantum Computing|Computação quântica|Informatique quantique|Quantencomputer
+15 % investigación en todo el imperio.|+15 % research across the entire empire.|+15 % investigação em todo o império.|+15 % de recherche dans tout l’empire.|+15 % Forschung im gesamten Imperium.
Extractores de fase|Phase Extractors|Extratores de fase|Extracteurs de phase|Phasenextraktoren
+20 % minería y extracción de cristal en tus planetas.|+20 % mining and crystal extraction on your planets.|+20 % mineração e extração de cristal nos seus planetas.|+20 % de minage et d’extraction de cristal sur vos planètes.|+20 % Bergbau und Kristallabbau auf deinen Planeten.
Escudos de punto cero|Zero-Point Shields|Escudos de ponto zero|Boucliers du point zéro|Nullpunkt-Schilde
+15 % casco de naves y +15 % defensas planetarias.|+15 % ship hull and +15 % planetary defenses.|+15 % casco de naves e +15 % defesas planetárias.|+15 % de coque de vaisseau et +15 % de défenses planétaires.|+15 % Schiffsrumpf und +15 % Planetenverteidigung.
Cohesión|Cohesion|Coesão|Cohésion|Zusammenhalt
Cohesión:|Cohesion:|Coesão:|Cohésion :|Zusammenhalt:
Veta de mineral|Mineral deposit|Jazida de minério|Gisement de minerai|Erzvorkommen
Veta de cristal|Crystal deposit|Jazida de cristal|Gisement de cristal|Kristallvorkommen
Veta restante|Deposit left|Jazida restante|Gisement restant|Restvorkommen
Habitabilidad|Habitability|Habitabilidade|Habitabilité|Bewohnbarkeit
No habitable|Uninhabitable|Inabitável|Inhabitable|Unbewohnbar
Datos desconocidos|Unknown data|Dados desconhecidos|Données inconnues|Unbekannte Daten
Sistema sin explorar|Unexplored system|Sistema inexplorado|Système inexploré|Unerforschtes System
Sistema sin explorar (?)|Unexplored system (?)|Sistema inexplorado (?)|Système inexploré (?)|Unerforschtes System (?)
Fuera del alcance de tus sensores.|Out of your sensor range.|Fora do alcance dos seus sensores.|Hors de portée de vos capteurs.|Außerhalb deiner Sensorreichweite.
Planeta sin explorar|Unexplored planet|Planeta por explorar|Planète inexplorée|Unerforschter Planet
Envía un explorador para cartografiarlo.|Send an explorer to chart it.|Envie um explorador para o cartografar.|Envoyez un éclaireur pour le cartografier.|Schicke einen Erkunder zur Kartierung.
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
Accesibilidad|Accessibility|Acessibilidade|Accessibilité|Barrierefreiheit
Tamaño del texto|Text size|Tamanho do texto|Taille du texte|Textgröße
Muy grande|Very large|Muito grande|Très grand|Sehr groß
predeterminado|default|predefinido|par défaut|Standard
+15 % más legible|+15 % easier to read|+15 % mais legível|+15 % plus lisible|+15 % besser lesbar
+30 % en paneles y botones|+30 % on panels and buttons|+30 % nos painéis e botões|+30 % sur les panneaux et boutons|+30 % in Fenstern und Schaltflächen
Modo de alto contraste|High contrast mode|Modo de alto contraste|Mode contraste élevé|Hoher Kontrast
fondos más opacos, bordes y textos más claros|more opaque backgrounds, clearer borders and text|fundos mais opacos, bordas e textos mais claros|fonds plus opaques, bordures et textes plus nets|deckendere Hintergründe, klarere Rahmen und Texte
Colores para daltónicos|Colorblind-friendly colors|Cores para daltónicos|Couleurs pour daltoniens|Farbenblind-Palette
colores originales de cada especie|original species colors|cores originais de cada espécie|couleurs d’origine de chaque espèce|ursprüngliche Speziesfarben
paleta Okabe-Ito de alta distinción entre imperios|Okabe-Ito high-distinction empire palette|paleta Okabe-Ito de alta distinção entre impérios|palette Okabe-Ito à haute distinction entre empires|Okabe-Ito-Palette mit hohem Kontrast zwischen Imperien
Los cambios se aplican al instante en el mapa, las gráficas y los paneles.|Changes apply immediately to the map, charts and panels.|As alterações aplicam-se de imediato no mapa, nos gráficos e nos painéis.|Les changements s’appliquent aussitôt à la carte, aux graphiques et aux panneaux.|Änderungen gelten sofort für Karte, Diagramme und Fenster.
Guardado|Saving|Gravação|Sauvegarde|Speichern
Modo hierro|Ironman mode|Modo ferro|Mode Homme de fer|Ironman-Modus
un solo guardado, sin deshacer|single save, no undo|uma única gravação, sem desfazer|une seule sauvegarde, sans annuler|ein Spielstand, kein Rückgängig
⛨ Modo hierro activo: un solo guardado automático por turno, sin ranuras, exportación ni deshacer.|⛨ Ironman mode active: single auto-save per turn, no slots, export or undo.|⛨ Modo ferro ativo: gravação automática única por turno, sem ranhuras, exportação nem desfazer.|⛨ Mode Homme de fer actif : sauvegarde auto unique par tour, sans emplacements, export ni annulation.|⛨ Ironman-Modus aktiv: ein automatischer Spielstand pro Runde, keine Slots, kein Export, kein Rückgängig.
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
Ganas por conquista al eliminar o someter a todos los rivales. Si hay límite de turnos, al llegar a él gana el imperio con más puntos.|You win by conquest when every rival is eliminated or subjugated. With a turn limit, the empire with the most points wins when it is reached.|Você vence por conquista ao eliminar ou submeter todos os rivais. Com limite de turnos, ao alcançá-lo vence o império com mais pontos.|Vous gagnez par conquête en éliminant ou en soumettant tous les rivaux. Avec une limite de tours, l'empire qui a le plus de points l'emporte à son terme.|Du gewinnst durch Eroberung, wenn alle Rivalen vernichtet oder unterworfen sind. Mit Rundenlimit gewinnt bei Erreichen das Imperium mit den meisten Punkten.
Elimina o somete como vasallos a todos los imperios rivales. Siempre activa.|Eliminate every rival empire or make it your vassal. Always active.|Elimine ou torne vassalos todos os impérios rivais. Sempre ativa.|Éliminez tous les empires rivaux ou faites-en vos vassaux. Toujours active.|Vernichte alle rivalisierenden Imperien oder mache sie zu Vasallen. Immer aktiv.
Ten la mejor puntuación de la galaxia al llegar al límite de turnos.|Have the best score in the galaxy when the turn limit is reached.|Tenha a melhor pontuação da galáxia ao atingir o limite de turnos.|Ayez le meilleur score de la galaxie à la limite de tours.|Habe bei Erreichen des Rundenlimits die beste Wertung der Galaxis.
Sin límite|No limit|Sem limite|Sans limite|Kein Limit
Rivales eliminados o sometidos|Rivals eliminated or subjugated|Rivais eliminados ou submetidos|Rivaux éliminés ou soumis|Rivalen vernichtet oder unterworfen
solo conquista|conquest only|só conquista|conquête seule|nur Eroberung
Sin Crisis y con cuatro rivales.|No Crisis and four rivals.|Sem Crise e com quatro rivais.|Sans Crise et avec quatre rivaux.|Keine Krise und vier Rivalen.
Destruye el 40 % de las defensas de su planeta más fortificado. 35 % riesgo.|Destroys 40% of the defenses of their most fortified planet. 35% risk.|Destrói 40 % das defesas do planeta mais fortificado. 35 % de risco.|Détruit 40 % des défenses de leur planète la plus fortifiée. 35 % de risque.|Zerstört 40 % der Verteidigung ihres stärksten Planeten. 35 % Risiko.
Nombre de planeta, rasgo, legendario o nave…|Planet name, trait, legendary or ship…|Nome de planeta, traço, lendário ou nave…|Nom de planète, trait, légendaire ou vaisseau…|Planetenname, Merkmal, legendär oder Schiff…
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
Centro de mando|Command center|Centro de comando|Centre de commandement|Kommandozentrale
Notificaciones|Notifications|Notificações|Notifications|Benachrichtigungen
Descartar aviso|Dismiss alert|Descartar aviso|Ignorer l’alerte|Hinweis schließen
Imperio y sectores|Empire and sectors|Império e setores|Empire et secteurs|Imperium und Sektoren
Doctrinas|Doctrines|Doutrinas|Doctrines|Doktrinen
Diseñador|Designer|Projetista|Concepteur|Designer
Diario|Journal|Diário|Journal|Tagebuch
Mercado galáctico y comercio mensual (tecla {0})|Galactic market and monthly trade (key {0})|Mercado galáctico e comércio mensal (tecla {0})|Marché galactique et commerce mensuel (touche {0})|Galaktischer Markt und Monatshandel (Taste {0})
Guiños sci-fi (homenajes)|Sci-fi homages (easter eggs)|Homenagens sci-fi (easter eggs)|Clins d’œil sci-fi (hommages)|Sci-Fi-Hommagen (Easter Eggs)
Gobernador activo|Governor active|Governador ativo|Gouverneur actif|Gouverneur aktiv
⚙ Gobernador activo · {0}|⚙ Governor active · {0}|⚙ Governador ativo · {0}|⚙ Gouverneur actif · {0}|⚙ Gouverneur aktiv · {0}
⚙ Gobernador inactivo · {0}|⚙ Governor inactive · {0}|⚙ Governador inativo · {0}|⚙ Gouverneur inactif · {0}|⚙ Gouverneur inaktiv · {0}
En mando|In charge|No comando|Aux commandes|Im Amt
Asignar|Assign|Designar|Assigner|Zuweisen
⚙ Activo|⚙ Active|⚙ Ativo|⚙ Actif|⚙ Aktiv
Manual|Manual|Manual|Manuel|Manuell
Construcción manual · actívalo para delegar edificios y superficie|Manual construction · enable to delegate buildings and surface|Construção manual · ative para delegar edifícios e superfície|Construction manuelle · activez pour déléguer bâtiments et surface|Manueller Bau · aktivieren, um Gebäude und Oberfläche zu delegieren
Gestiona según enfoque · reserva {0} cr|Manages by focus · reserve {0} cr|Gere conforme o foco · reserva {0} cr|Gère selon la spécialisation · réserve {0} cr|Verwaltet nach Fokus · Reserve {0} Cr
Gobernador al mando|Governor in charge|Governador no comando|Gouverneur aux commandes|Gouverneur im Amt
Gobernador asignado|Governor assigned|Governador designado|Gouverneur assigné|Gouverneur zugewiesen
Respetando reserva|Respecting reserve|Respeitando reserva|Respect de la réserve|Reserve geschützt
Capacidad completa|Full capacity|Capacidade máxima|Capacité maximale|Volle Kapazität
Al día|Up to date|Em dia|À jour|Aktuell
{0}/{1} colonias con gobernador|{0}/{1} colonies with governor|{0}/{1} colónias com governador|{0}/{1} colonies avec gouverneur|{0}/{1} Kolonien mit Gouverneur
Reserva protegida:|Protected reserve:|Reserva protegida:|Réserve protégée :|Geschützte Reserve:
Ni los gobernadores ni las compras mensuales bajarán tus créditos de esta cifra|Neither governors nor monthly purchases will drop your credits below this amount|Nem governadores nem compras mensais baixarão os seus créditos abaixo deste valor|Ni les gouverneurs ni les achats mensuels ne feront descendre vos crédits sous ce seuil|Weder Gouverneure noch Monatskäufe senken deine Credits unter diesen Wert
Nuevas colonias: Auto|New colonies: Auto|Novas colónias: Auto|Nouvelles colonies : Auto|Neue Kolonien: Auto
Nuevas colonias: Manual|New colonies: Manual|Novas colónias: Manual|Nouvelles colonies : Manuel|Neue Kolonien: Manuell
Asigna gobernador y enfoque automático al fundar o conquistar una colonia|Automatically assigns a governor and focus when founding or conquering a colony|Atribui governador e foco automático ao fundar ou conquistar uma colónia|Assigne automatiquement un gouverneur et une spécialisation lors de la fondation ou conquête|Weist neuen oder eroberten Kolonien automatisch Gouverneur und Fokus zu
Gobernar todas|Govern all|Governar todas|Tout gouverner|Alle verwalten
Pausar todos|Pause all|Pausar todos|Tout suspendre|Alle pausieren
Planetas y sectores ({0})|Planets and sectors ({0})|Planetas e setores ({0})|Planètes et secteurs ({0})|Planeten und Sektoren ({0})
Guía de gobernadores|Governor guide|Guia de governadores|Guide des gouverneurs|Gouverneursleitfaden
Ciencia y doctrina naval|Science and naval doctrine|Ciência e doutrina naval|Science et doctrine navale|Forschung und Flottendoktrin
Hemiciclo · peso diplomático|Senate floor · diplomatic weight|Hemiciclo · peso diplomático|Hémicycle · poids diplomatique|Senat · diplomatisches Gewicht
Diplomacia y Consejo Galáctico|Diplomacy and Galactic Council|Diplomacia e Conselho Galáctico|Diplomatie et Conseil galactique|Diplomatie und Galaktischer Rat
Consejo Galáctico|Galactic Council|Conselho Galáctico|Conseil galactique|Galaktischer Rat
Sala de embajadas: firma comercio o alianzas militares, exige vasallaje, coordina guerras o lanza operaciones de espionaje.|Embassy hall: sign trade or military alliances, demand vassalage, coordinate wars or launch espionage operations.|Sala de embaixadas: assine comércio ou alianças militares, exija vassalagem, coordene guerras ou lance espionagem.|Salle des ambassades : signez commerce ou alliances militaires, exigez la vassalité, coordonnez des guerres ou lancez de l’espionnage.|Botschaftssaal: Schließe Handels- oder Militärbündnisse, fordere Vasallenschaft, koordiniere Kriege oder starte Spionage.
Comercio mensual automático|Automated monthly trade|Comércio mensal automático|Commerce mensuel automatique|Automatischer Monatshandel
Comercio mensual auto.|Auto monthly trade|Comércio mensal auto.|Commerce mensuel auto.|Auto-Monatshandel
Operaciones al contado|Spot market operations|Operações a pronto|Opérations au comptant|Soforthandel
Inactiva|Inactive|Inativa|Inactive|Inaktiv
Inactivo|Off|Inativo|Inactif|Aus
Activa|Active|Ativa|Active|Aktiv
Comprar /t|Buy /t|Comprar /t|Acheter /t|Kaufen /R
Vender /t|Sell /t|Vender /t|Vendre /t|Verkaufen /R
Cant./t|Qty/t|Qtd./t|Qté/t|Menge/R
Precio máx.|Max price|Preço máx.|Prix max.|Max.-Preis
Pago mín.|Min payout|Pago mín.|Gain min.|Min.-Erlös
Hasta tener|Up to stock|Até ter|Jusqu’à avoir|Bis Bestand
Conservar|Keep floor|Conservar|Conserver|Behalten
En pausa (precio fuera de límite)|Paused (price out of limit)|Em pausa (preço fora do limite)|En pause (prix hors limite)|Pausiert (Preis außerhalb Limit)
En pausa (tope de almacén)|Paused (stock limit reached)|Em pausa (limite de armazém)|En pause (seuil de stock)|Pausiert (Bestandslimit)
En pausa (reserva protegida)|Paused (protected reserve)|Em pausa (reserva protegida)|En pause (réserve protégée)|Pausiert (Reserve geschützt)
Oferta y demanda galáctica en tiempo real: tus operaciones y las de los imperios rivales mueven los precios; cada turno tienden un 8 % hacia su valor base.|Real-time galactic supply and demand: your trades and rival empires move prices; each turn prices drift 8% back toward their base value.|Oferta e procura galáctica em tempo real: as suas operações e as dos impérios rivais movem os preços; a cada turno voltam 8% ao valor base.|Offre et demande galactiques en temps réel : vos échanges et ceux des empires rivaux font bouger les prix ; chaque tour ils reviennent de 8 % vers leur base.|Galaktisches Angebot und Nachfrage in Echtzeit: Deine Geschäfte und rivalisierende Imperien bewegen die Preise; jede Runde kehren sie um 8 % zum Basiswert zurück.
Modo segunda pantalla|Second-screen mode|Modo segundo ecrã|Mode second écran|Zweitbildschirm-Modus
solo decisiones clave y amenazas|key decisions and threats only|apenas decisões-chave e ameaças|décisions clés et menaces uniquement|nur Schlüsselentscheidungen und Bedrohungen
Atención completa|Full attention|Atenção total|Attention complète|Volle Aufmerksamkeit
pausa también en naves libres|also pauses on idle ships|pausa também em naves livres|pause aussi sur les vaisseaux inactifs|pausiert auch bei untätigen Schiffen
Informe de mando · T{0} → T{1}|Command report · T{0} → T{1}|Relatório de comando · T{0} → T{1}|Rapport de commandement · T{0} → T{1}|Kommandobriefing · R{0} → R{1}
Pausa manual|Manual pause|Pausa manual|Pause manuelle|Manuelle Pause
Tesoro|Treasury|Tesouro|Trésor|Schatzkammer
Colonias|Colonies|Colónias|Colonies|Kolonien
Entendido|Understood|Entendido|Compris|Verstanden
Sectores|Sectors|Setores|Secteurs|Sektoren
Clic para abrir Imperio y sectores.|Click to open Empire and sectors.|Clique para abrir Império e setores.|Cliquez pour ouvrir Empire et secteurs.|Klicken, um Imperium und Sektoren zu öffnen.
Reserva protegida ({0} gob.)|Protected reserve ({0} gov.)|Reserva protegida ({0} gov.)|Réserve protégée ({0} gouv.)|Geschützte Reserve ({0} Gouv.)
Sin combates recientes.|No recent battles.|Sem combates recentes.|Aucun combat récent.|Keine jüngsten Gefechte.
Armada|Fleet|Armada|Flotte|Flotte
Máx ({0})|Max ({0})|Máx ({0})|Max ({0})|Max ({0})
Todo ({0})|All ({0})|Tudo ({0})|Tout ({0})|Alles ({0})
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
