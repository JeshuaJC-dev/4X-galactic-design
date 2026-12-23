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
Nave exploradora «Candil»|Scout ship “Lantern”|Nave exploradora «Candeia»|Vaisseau éclaireur « Lanterne »|Erkundungsschiff „Laterne“
Transmisión desde la ruina precursora|Transmission from the precursor ruin|Transmissão da ruína precursora|Transmission depuis la ruine des précurseurs|Übertragung aus der Ruine der Vorläufer
Apunta el foco: los símbolos responden a la luz.|Aim the spotlight: the symbols respond to light.|Aponta o foco: os símbolos respondem à luz.|Pointez le projecteur : les symboles réagissent à la lumière.|Richte den Scheinwerfer aus: Die Symbole reagieren auf Licht.
Once días bajando. El sondeo sigue sin encontrar el fondo.|Eleven days descending. The probe still has not found the bottom.|Onze dias a descer. A sonda ainda não encontrou o fundo.|Onze jours de descente. La sonde n’a toujours pas trouvé le fond.|Seit elf Tagen im Abstieg. Die Sonde hat den Grund noch immer nicht gefunden.
Esa luna mide 1.700 kilómetros. La están usando de cantera.|That moon is 1,700 kilometers across. They are using it as a quarry.|Aquela lua tem 1.700 quilómetros. Estão a usá-la como pedreira.|Cette lune mesure 1 700 kilomètres. Ils s’en servent de carrière.|Dieser Mond misst 1.700 Kilometer. Er dient als Steinbruch.
Aquí no queda nadie. La ruina se construye sola.|There is no one left here. The ruin builds itself.|Aqui já não resta ninguém. A ruína constrói-se sozinha.|Il n’y a plus personne ici. La ruine se construit toute seule.|Hier ist niemand mehr. Die Ruine baut sich selbst.
Cada símbolo es más grande que una ciudad.|Each symbol is larger than a city.|Cada símbolo é maior do que uma cidade.|Chaque symbole est plus grand qu’une ville.|Jedes Symbol ist größer als eine Stadt.
Pulso en tres frecuencias, idéntico al de las ruinas más antiguas de la galaxia.|A pulse on three frequencies, identical to that of the oldest ruins in the galaxy.|Pulso em três frequências, idêntico ao das ruínas mais antigas da galáxia.|Impulsion sur trois fréquences, identique à celle des plus anciennes ruines de la galaxie.|Ein Puls auf drei Frequenzen, identisch mit dem der ältesten Ruinen der Galaxie.
Al fondo hay una estrella. La máquina se está alimentando de ella.|There is a star at the bottom. The machine is feeding on it.|Lá no fundo há uma estrela. A máquina está a alimentar-se dela.|Au fond, il y a une étoile. La machine s’en nourrit.|Am Grund liegt ein Stern. Die Maschine zehrt von ihm.
La ruina ha despertado. Y sabe que estamos aquí.|The ruin has awakened. And it knows we are here.|A ruína despertou. E sabe que estamos aqui.|La ruine s’est réveillée. Et elle sait que nous sommes là.|Die Ruine ist erwacht. Und sie weiß, dass wir hier sind.
Tutorial|Tutorial|Tutorial|Tutoriel|Tutorial
Galaxia guiada · no afecta a tus partidas|Guided galaxy · does not affect your games|Galáxia guiada · não afeta os seus jogos|Galaxie guidée · n’affecte pas vos parties|Geführte Galaxie · beeinflusst deine Spiele nicht
Desafío semanal|Weekly challenge|Desafio semanal|Défi hebdomadaire|Wöchentliche Herausforderung
Gran galaxia|Large galaxy|Galáxia grande|Grande galaxie|Große Galaxie
Rutas estrechas|Narrow lanes|Rotas estreitas|Routes étroites|Enge Routen
Arcas vacías|Empty coffers|Cofres vazios|Caisses vides|Leere Kassen
Anillo de fuego|Ring of fire|Anel de fogo|Anneau de feu|Feuerring
Tiempos de hierro|Iron times|Tempos de ferro|Temps de fer|Eiserne Zeiten
Contrarreloj|Against the clock|Contra o relógio|Contre la montre|Gegen die Uhr
Cúmulos|Clusters|Aglomerados|Amas|Sternhaufen
turno {0}|turn {0}|turno {0}|tour {0}|Runde {0}
partida terminada|game over|jogo terminado|partie terminée|Spiel beendet
tu mejor: {0} pts|your best: {0} pts|o teu melhor: {0} pts|ton record : {0} pts|deine Bestleistung: {0} Pkt.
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
Perseguirlos|Hunt them down|Persegui-los|Les poursuivre|Sie verfolgen
Capturas a la mayoría, pero los que quedan ya saben el camino.|You catch most of them, but those left now know the way.|Capturas a maioria, mas os que restam já conhecem o caminho.|Vous en capturez la plupart, mais les autres connaissent désormais le chemin.|Du fängst die meisten, doch die übrigen kennen nun den Weg.
Dejarlos marchar|Let them go|Deixá-los partir|Les laisser partir|Sie ziehen lassen
Las naves se pierden en la noche. Nadie dispara.|The ships vanish into the night. Nobody fires.|As naves perdem-se na noite. Ninguém dispara.|Les vaisseaux disparaissent dans la nuit. Personne ne tire.|Die Schiffe verschwinden in der Nacht. Niemand schießt.
Abolir su servidumbre|Abolish their servitude|Abolir a sua servidão|Abolir leur servitude|Ihre Knechtschaft abschaffen
Las cadenas se funden en la plaza mayor.|The chains are melted down in the main square.|As correntes são fundidas na praça principal.|Les chaînes sont fondues sur la grand-place.|Die Ketten werden auf dem Hauptplatz eingeschmolzen.
Fuga de siervos|Serfs on the run|Fuga de servos|Serfs en fuite|Knechte auf der Flucht
Decenas de {0} han escapado de las minas de {1}. Alguien los está ayudando.|Dozens of {0} have escaped the mines of {1}. Someone is helping them.|Dezenas de {0} fugiram das minas de {1}. Alguém os está a ajudar.|Des dizaines de {0} se sont échappés des mines de {1}. Quelqu’un les aide.|Dutzende {0} sind aus den Minen von {1} entkommen. Jemand hilft ihnen.
Desmantelar la red|Break up the network|Desmantelar a rede|Démanteler le réseau|Das Netz zerschlagen
Los faros vuelven a encenderse, esta vez bajo vigilancia.|The beacons are lit again, this time under guard.|Os faróis voltam a acender-se, desta vez sob vigilância.|Les phares se rallument, cette fois sous surveillance.|Die Leuchtfeuer brennen wieder, diesmal unter Bewachung.
Mirar hacia otro lado|Look the other way|Olhar para o lado|Fermer les yeux|Wegsehen
El planeta se vacía poco a poco, pero respira más tranquilo.|The planet slowly empties, but breathes easier.|O planeta esvazia-se aos poucos, mas respira melhor.|La planète se vide peu à peu, mais respire mieux.|Der Planet leert sich langsam, atmet aber ruhiger.
La red de los faros apagados|The network of dark beacons|A rede dos faróis apagados|Le réseau des phares éteints|Das Netz der dunklen Leuchtfeuer
La fuga de {0} no fue un caso aislado: una red secreta saca siervos del planeta cada semana.|The escape from {0} was no isolated case: a secret network smuggles serfs off the planet every week.|A fuga de {0} não foi um caso isolado: uma rede secreta tira servos do planeta todas as semanas.|L’évasion de {0} n’était pas un cas isolé : un réseau secret exfiltre des serfs chaque semaine.|Die Flucht von {0} war kein Einzelfall: Ein geheimes Netz schleust jede Woche Knechte vom Planeten.
Concederles la ciudadanía|Grant them citizenship|Conceder-lhes a cidadania|Leur accorder la citoyenneté|Ihnen die Staatsbürgerschaft geben
Esa noche nadie duerme en el barrio alto.|That night nobody sleeps in the upper district.|Nessa noite ninguém dorme no bairro alto.|Cette nuit-là, personne ne dort dans les hauts quartiers.|In dieser Nacht schläft im oberen Viertel niemand.
Prometérsela para más adelante|Promise it for later|Prometê-la para mais tarde|La promettre pour plus tard|Sie für später versprechen
Las pancartas se guardan. No se tiran.|The banners are put away. Not thrown away.|As faixas são guardadas. Não são deitadas fora.|On range les banderoles. On ne les jette pas.|Die Banner werden eingerollt. Nicht weggeworfen.
Disolver la marcha|Disperse the march|Dispersar a marcha|Disperser la marche|Den Marsch auflösen
La avenida queda vacía y en silencio.|The avenue is left empty and silent.|A avenida fica vazia e em silêncio.|L’avenue reste vide et silencieuse.|Die Straße bleibt leer und still zurück.
Marcha por la ciudadanía|March for citizenship|Marcha pela cidadania|Marche pour la citoyenneté|Marsch für die Staatsbürgerschaft
Los {0} de {1} llenan las avenidas. Trabajan y pagan como todos, y quieren voz.|The {0} of {1} fill the avenues. They work and pay like everyone, and they want a say.|Os {0} de {1} enchem as avenidas. Trabalham e pagam como todos, e querem voz.|Les {0} de {1} envahissent les avenues. Ils travaillent et paient comme tous, et veulent être entendus.|Die {0} von {1} füllen die Straßen. Sie arbeiten und zahlen wie alle und wollen mitreden.
Cumplir la promesa|Keep the promise|Cumprir a promessa|Tenir la promesse|Das Versprechen halten
Tu palabra vale más que ayer.|Your word is worth more than yesterday.|A tua palavra vale mais do que ontem.|Votre parole vaut plus qu’hier.|Dein Wort gilt mehr als gestern.
Pedir más tiempo|Ask for more time|Pedir mais tempo|Demander plus de temps|Um mehr Zeit bitten
Esta vez las pancartas arden.|This time the banners burn.|Desta vez as faixas ardem.|Cette fois, les banderoles brûlent.|Diesmal brennen die Banner.
La promesa pendiente|The pending promise|A promessa por cumprir|La promesse en suspens|Das offene Versprechen
Los {0} de {1} han vuelto a la avenida con las mismas pancartas. Recuerdan tu promesa.|The {0} of {1} are back on the avenue with the same banners. They remember your promise.|Os {0} de {1} voltaram à avenida com as mesmas faixas. Lembram-se da tua promessa.|Les {0} de {1} sont revenus sur l’avenue avec les mêmes banderoles. Ils n’ont pas oublié votre promesse.|Die {0} von {1} sind mit denselben Bannern zurück. Sie erinnern sich an dein Versprechen.
Patrocinar el festival|Sponsor the festival|Patrocinar o festival|Parrainer le festival|Das Fest fördern
Hay cola hasta el puerto espacial.|The queue reaches the spaceport.|Há fila até ao porto espacial.|La file va jusqu’au spatioport.|Die Schlange reicht bis zum Raumhafen.
Cobrar entrada a los turistas|Charge tourists admission|Cobrar entrada aos turistas|Faire payer les touristes|Eintritt von Touristen verlangen
El año que viene habrá más puestos y menos vecinos.|Next year there will be more stalls and fewer neighbours.|No próximo ano haverá mais bancas e menos vizinhos.|L’an prochain, il y aura plus de stands et moins de voisins.|Nächstes Jahr gibt es mehr Stände und weniger Nachbarn.
El festival de los mil platos|The festival of a thousand dishes|O festival dos mil pratos|Le festival aux mille plats|Das Fest der tausend Gerichte
Los barrios de {0} han empezado a cocinar juntos. Ya nadie recuerda de quién fue la idea.|The districts of {0} have started cooking together. Nobody remembers whose idea it was.|Os bairros de {0} começaram a cozinhar juntos. Já ninguém se lembra de quem foi a ideia.|Les quartiers de {0} se sont mis à cuisiner ensemble. Plus personne ne sait qui en a eu l’idée.|Die Viertel von {0} kochen neuerdings gemeinsam. Niemand weiß mehr, wessen Idee das war.
Financiar un estudio prudente|Fund a careful study|Financiar um estudo prudente|Financer une étude prudente|Eine vorsichtige Studie fördern
Los resultados llenan tres archivos.|The results fill three archives.|Os resultados enchem três arquivos.|Les résultats remplissent trois archives.|Die Ergebnisse füllen drei Archive.
Tratar a todo el planeta ya|Treat the whole planet now|Tratar já todo o planeta|Traiter toute la planète maintenant|Sofort den ganzen Planeten behandeln
Millones hacen cola con el brazo descubierto.|Millions queue with their sleeves rolled up.|Milhões fazem fila de braço descoberto.|Des millions de gens font la queue, manche relevée.|Millionen stehen mit hochgekrempelten Ärmeln an.
Medicina cruzada|Cross-species medicine|Medicina cruzada|Médecine croisée|Artübergreifende Medizin
Un hospital de {0} ha descubierto que las defensas de una especie curan las fiebres de otra.|A hospital on {0} has found that one species’ antibodies cure another’s fevers.|Um hospital de {0} descobriu que as defesas de uma espécie curam as febres de outra.|Un hôpital de {0} a découvert que les anticorps d’une espèce guérissent les fièvres d’une autre.|Ein Krankenhaus auf {0} hat entdeckt, dass die Abwehrstoffe einer Spezies das Fieber einer anderen heilen.
Devolverlos a casa|Send them home|Devolvê-los a casa|Les renvoyer chez eux|Sie heimschicken
Uno de ellos saluda antes de cruzar la esclusa.|One of them salutes before crossing the airlock.|Um deles faz continência antes de atravessar a eclusa.|L’un d’eux salue avant de franchir le sas.|Einer von ihnen salutiert, bevor er die Schleuse betritt.
Enviarlos a las minas|Send them to the mines|Enviá-los para as minas|Les envoyer dans les mines|Sie in die Minen schicken
Los informes no mencionan sus nombres.|The reports do not mention their names.|Os relatórios não mencionam os seus nomes.|Les rapports ne mentionnent pas leurs noms.|Die Berichte erwähnen ihre Namen nicht.
Interrogarlos|Interrogate them|Interrogá-los|Les interroger|Sie verhören
Hablan de motores, no de rutas. Algo es algo.|They talk about engines, not routes. It is something.|Falam de motores, não de rotas. Já é alguma coisa.|Ils parlent de moteurs, pas d’itinéraires. C’est déjà ça.|Sie reden über Antriebe, nicht über Routen. Immerhin.
Prisioneros de guerra|Prisoners of war|Prisioneiros de guerra|Prisonniers de guerre|Kriegsgefangene
Tus naves han recogido a cientos de tripulantes de {0} a la deriva. ¿Qué haces con ellos?|Your ships have picked up hundreds of drifting crew from {0}. What do you do with them?|As tuas naves recolheram centenas de tripulantes de {0} à deriva. Que fazes com eles?|Vos vaisseaux ont recueilli des centaines de naufragés de {0}. Qu’en faites-vous ?|Deine Schiffe haben Hunderte treibende Besatzungsmitglieder geborgen: {0}. Was machst du mit ihnen?
Indemnizar a las familias|Compensate the families|Indemnizar as famílias|Indemniser les familles|Die Familien entschädigen
No basta, pero es un principio.|It is not enough, but it is a start.|Não basta, mas é um começo.|Cela ne suffit pas, mais c’est un début.|Es reicht nicht, aber es ist ein Anfang.
Negarlo todo|Deny everything|Negar tudo|Tout nier|Alles abstreiten
Nadie te contradice en público. Eso es lo peor.|Nobody contradicts you in public. That is the worst part.|Ninguém te contradiz em público. Isso é o pior.|Personne ne vous contredit en public. C’est bien le pire.|Niemand widerspricht dir öffentlich. Das ist das Schlimmste.
Los nombres de las minas|The names in the mines|Os nomes das minas|Les noms des mines|Die Namen aus den Minen
Alguien ha publicado la lista de prisioneros de {0} que murieron en tus minas. La leen en toda la galaxia.|Someone has published the list of prisoners who died in your mines ({0}). It is being read across the galaxy.|Alguém publicou a lista de prisioneiros de {0} que morreram nas tuas minas. É lida em toda a galáxia.|Quelqu’un a publié la liste des prisonniers de {0} morts dans vos mines. Toute la galaxie la lit.|Jemand hat die Liste der in deinen Minen gestorbenen Gefangenen veröffentlicht ({0}). Die ganze Galaxis liest sie.
Salir a escucharlas|Go out and listen|Sair para as ouvir|Sortir les écouter|Hinausgehen und zuhören
Te quedas hasta que se recoge la última silla.|You stay until the last chair is taken away.|Ficas até se recolher a última cadeira.|Vous restez jusqu’à la dernière chaise.|Du bleibst, bis der letzte Stuhl weggeräumt ist.
Pagar pensiones de guerra|Pay war pensions|Pagar pensões de guerra|Verser des pensions de guerre|Kriegsrenten zahlen
El dinero no llena las sillas, pero ayuda.|Money does not fill the chairs, but it helps.|O dinheiro não enche as cadeiras, mas ajuda.|L’argent ne remplit pas les chaises, mais il aide.|Geld füllt die Stühle nicht, aber es hilft.
Despejar la plaza|Clear the square|Evacuar a praça|Évacuer la place|Den Platz räumen
Las sillas siguen apareciendo cada mañana.|The chairs keep appearing every morning.|As cadeiras continuam a aparecer todas as manhãs.|Les chaises réapparaissent chaque matin.|Jeden Morgen stehen neue Stühle da.
Las sillas vacías|The empty chairs|As cadeiras vazias|Les chaises vides|Die leeren Stühle
Frente a tu palacio de {0}, miles de familias han colocado una silla por cada tripulante que no volvió.|Outside your palace on {0}, thousands of families have placed a chair for every crew member who never came back.|Em frente ao teu palácio de {0}, milhares de famílias puseram uma cadeira por cada tripulante que não voltou.|Devant votre palais de {0}, des milliers de familles ont posé une chaise pour chaque disparu.|Vor deinem Palast auf {0} haben Tausende Familien für jeden Gefallenen einen Stuhl aufgestellt.
Imponer el toque de queda|Impose a curfew|Impor o recolher obrigatório|Imposer un couvre-feu|Ausgangssperre verhängen
De noche solo se oyen tus patrullas.|At night only your patrols can be heard.|À noite só se ouvem as tuas patrulhas.|La nuit, on n’entend que vos patrouilles.|Nachts hört man nur deine Patrouillen.
Comprar a los cabecillas|Buy off the leaders|Comprar os cabecilhas|Acheter les meneurs|Die Anführer kaufen
Resulta que todos tenían un precio, menos uno.|It turns out they all had a price, except one.|Afinal todos tinham um preço, menos um.|Ils avaient tous un prix, sauf un.|Alle hatten ihren Preis, bis auf einen.
Tomar represalias|Take reprisals|Exercer represálias|Exercer des représailles|Vergeltung üben
El planeta obedece. De momento.|The planet obeys. For now.|O planeta obedece. Por enquanto.|La planète obéit. Pour l’instant.|Der Planet gehorcht. Vorerst.
Resistencia en {0}|Resistance on {0}|Resistência em {0}|Résistance sur {0}|Widerstand auf {0}
Los habitantes de {0} cortan cables, pintan muros y pierden tus pedidos. Nadie ha visto nada.|The people of {0} cut cables, paint walls and lose your orders. Nobody saw anything.|Os habitantes de {0} cortam cabos, pintam muros e perdem as tuas encomendas. Ninguém viu nada.|Les habitants de {0} coupent des câbles, peignent les murs et égarent vos commandes. Personne n’a rien vu.|Die Bewohner von {0} kappen Kabel, bemalen Mauern und verlieren deine Aufträge. Niemand hat etwas gesehen.
Reconstruir sin buscar culpables|Rebuild without blame|Reconstruir sem procurar culpados|Reconstruire sans chercher de coupables|Ohne Schuldige wieder aufbauen
Los muelles vuelven a abrir. La pintada se deja.|The docks reopen. The writing is left there.|As docas reabrem. A pintura fica.|Les quais rouvrent. On laisse l’inscription.|Die Docks öffnen wieder. Die Schrift bleibt stehen.
Cerrar el puerto y registrar casas|Close the port and search homes|Fechar o porto e revistar casas|Fermer le port et fouiller les maisons|Hafen schließen und Häuser durchsuchen
Encuentras explosivos en una escuela.|You find explosives in a school.|Encontras explosivos numa escola.|Vous trouvez des explosifs dans une école.|Du findest Sprengstoff in einer Schule.
Explosión en el puerto de {0}|Explosion at the port of {0}|Explosão no porto de {0}|Explosion au port de {0}|Explosion im Hafen von {0}
Una bomba ha destruido los muelles de {0}. En los restos aparece pintada la fecha de tus represalias.|A bomb has destroyed the docks of {0}. The date of your reprisals is painted on the wreckage.|Uma bomba destruiu as docas de {0}. Nos destroços está pintada a data das tuas represálias.|Une bombe a détruit les quais de {0}. La date de vos représailles est peinte sur les débris.|Eine Bombe hat die Docks von {0} zerstört. Auf den Trümmern steht das Datum deiner Vergeltung.
Emitir los bonos|Issue the bonds|Emitir as obrigações|Émettre les bons|Die Anleihen ausgeben
Se agotan en una tarde.|They sell out in an afternoon.|Esgotam-se numa tarde.|Tout est vendu en un après-midi.|Sie sind an einem Nachmittag ausverkauft.
No endeudarse|Avoid debt|Não contrair dívidas|Ne pas s’endetter|Keine Schulden machen
Tu prudencia sale en todas las portadas.|Your prudence makes every front page.|A tua prudência faz todas as capas.|Votre prudence fait la une partout.|Deine Vorsicht steht auf allen Titelseiten.
Bonos de guerra|War bonds|Obrigações de guerra|Bons de guerre|Kriegsanleihen
Los bancos de {0} proponen vender bonos para pagar la guerra. Habrá que devolverlos.|The banks of {0} propose selling bonds to pay for the war. They will have to be repaid.|Os bancos de {0} propõem vender obrigações para pagar a guerra. Será preciso devolvê-las.|Les banques de {0} proposent de vendre des bons pour financer la guerre. Il faudra les rembourser.|Die Banken von {0} wollen Anleihen verkaufen, um den Krieg zu bezahlen. Man wird sie zurückzahlen müssen.
Pagar lo prometido|Pay what was promised|Pagar o prometido|Payer comme promis|Wie versprochen zahlen
Hasta el último crédito.|Down to the last credit.|Até ao último crédito.|Jusqu’au dernier crédit.|Bis zum letzten Credit.
Declarar el impago|Default on the debt|Declarar o incumprimento|Faire défaut|Die Zahlung einstellen
Los papeles acaban en el suelo, pisoteados.|The papers end up on the ground, trampled.|Os papéis acabam no chão, pisados.|Les papiers finissent piétinés au sol.|Die Papiere landen zertreten am Boden.
Vencen los bonos de guerra|The war bonds fall due|Vencem as obrigações de guerra|Les bons de guerre arrivent à échéance|Die Kriegsanleihen werden fällig
Medio imperio hace cola en {0} con un papel firmado por ti en la mano.|Half the empire is queuing on {0} holding a paper signed by you.|Meio império faz fila em {0} com um papel assinado por ti na mão.|La moitié de l’empire fait la queue sur {0}, un papier signé de votre main.|Das halbe Imperium steht auf {0} an, mit einem von dir unterschriebenen Papier.
Responder con la misma discreción|Reply just as discreetly|Responder com a mesma discrição|Répondre tout aussi discrètement|Ebenso diskret antworten
Llega una segunda carta, esta vez con iniciales.|A second letter arrives, this time with initials.|Chega uma segunda carta, desta vez com iniciais.|Une seconde lettre arrive, avec des initiales cette fois.|Ein zweiter Brief kommt, diesmal mit Initialen.
Publicarla|Publish it|Publicá-la|La publier|Ihn veröffentlichen
No vuelves a recibir cartas de allí.|You receive no more letters from there.|Não voltas a receber cartas de lá.|Vous ne recevez plus de lettres de là-bas.|Von dort kommen keine Briefe mehr.
Una carta sin firma|An unsigned letter|Uma carta sem assinatura|Une lettre sans signature|Ein Brief ohne Unterschrift
Alguien del gobierno de {0} te escribe en secreto: allí también hay quien quiere acabar con esta guerra.|Someone in the government of {0} writes to you in secret: there are people there who want this war over too.|Alguém do governo de {0} escreve-te em segredo: lá também há quem queira acabar com esta guerra.|Quelqu’un au gouvernement de {0} vous écrit en secret : là-bas aussi, certains veulent en finir.|Jemand aus der Regierung schreibt dir heimlich ({0}): Auch dort wollen manche diesen Krieg beenden.
Darles tierras|Give them land|Dar-lhes terras|Leur donner des terres|Ihnen Land geben
En un año hay huertos donde había cráteres.|Within a year there are orchards where there were craters.|Num ano há hortas onde havia crateras.|En un an, des vergers remplacent les cratères.|Nach einem Jahr wachsen Gärten, wo Krater waren.
Formar una guardia local|Form a local guard|Formar uma guarda local|Former une garde locale|Eine Ortswache aufstellen
Vuelven a madrugar. Les sienta bien.|They get up early again. It suits them.|Voltam a madrugar. Faz-lhes bem.|Ils se lèvent tôt à nouveau. Cela leur fait du bien.|Sie stehen wieder früh auf. Es tut ihnen gut.
Que cada uno se las arregle|Let them fend for themselves|Que cada um se desenrasque|Que chacun se débrouille|Jeder soll selbst zurechtkommen
Algunos siguen en el puerto meses después.|Some are still at the port months later.|Alguns continuam no porto meses depois.|Certains sont encore au port des mois plus tard.|Manche sitzen Monate später noch im Hafen.
La vuelta a casa|The way home|O regresso a casa|Le retour au foyer|Die Heimkehr
La guerra ha terminado y los veteranos llenan el puerto de {0} sin saber muy bien adónde ir.|The war is over and veterans fill the port of {0}, not quite knowing where to go.|A guerra acabou e os veteranos enchem o porto de {0} sem saber bem para onde ir.|La guerre est finie et les vétérans remplissent le port de {0} sans trop savoir où aller.|Der Krieg ist vorbei, und die Veteranen füllen den Hafen von {0}, ohne recht zu wissen, wohin.
Respetar su decisión|Respect their choice|Respeitar a sua decisão|Respecter leur choix|Ihre Entscheidung achten
Se ofrecen para los hospitales de campaña.|They volunteer for the field hospitals.|Oferecem-se para os hospitais de campanha.|Ils se portent volontaires pour les hôpitaux de campagne.|Sie melden sich für die Feldlazarette.
Juzgarlos|Put them on trial|Julgá-los|Les juger|Sie vor Gericht stellen
El tribunal tarda diez minutos.|The court takes ten minutes.|O tribunal demora dez minutos.|Le tribunal met dix minutes.|Das Gericht braucht zehn Minuten.
Los que no disparan|Those who will not fire|Os que não disparam|Ceux qui ne tirent pas|Die nicht schießen
Una promoción entera de la academia de {0} se niega a embarcar. Invocan los principios de tu propio imperio.|An entire class of the academy on {0} refuses to board. They invoke your own empire’s principles.|Um curso inteiro da academia de {0} recusa-se a embarcar. Invocam os princípios do teu próprio império.|Une promotion entière de l’académie de {0} refuse d’embarquer. Elle invoque les principes de votre propre empire.|Ein ganzer Jahrgang der Akademie auf {0} weigert sich, an Bord zu gehen. Er beruft sich auf die Grundsätze deines Imperiums.
Organizar grandes maniobras|Hold grand manoeuvres|Organizar grandes manobras|Organiser de grandes manœuvres|Große Manöver abhalten
Los vecinos cuentan tus naves con prismáticos.|The neighbours count your ships through binoculars.|Os vizinhos contam as tuas naves com binóculos.|Les voisins comptent vos vaisseaux à la jumelle.|Die Nachbarn zählen deine Schiffe mit dem Fernglas.
Celebrar un desfile|Hold a parade|Celebrar um desfile|Organiser un défilé|Eine Parade abhalten
Los niños de {0} quieren ser almirantes.|The children of {0} want to be admirals.|As crianças de {0} querem ser almirantes.|Les enfants de {0} veulent devenir amiraux.|Die Kinder von {0} wollen Admirale werden.
Cañones en silencio|Silent guns|Canhões em silêncio|Canons silencieux|Schweigende Geschütze
Demasiada paz para tus almirantes. En {0} piden, al menos, algo que se parezca a una batalla.|Too much peace for your admirals. On {0} they ask for something that at least looks like a battle.|Demasiada paz para os teus almirantes. Em {0} pedem, pelo menos, algo parecido com uma batalha.|Trop de paix pour vos amiraux. Sur {0}, ils réclament au moins un semblant de bataille.|Zu viel Frieden für deine Admirale. Auf {0} wünschen sie sich wenigstens etwas, das einer Schlacht ähnelt.
Abrir refugios para todos|Open shelters for all|Abrir abrigos para todos|Ouvrir des abris pour tous|Unterkünfte für alle öffnen
Al décimo día se apaga. Nadie se va.|On the tenth day it fades. Nobody leaves.|Ao décimo dia apaga-se. Ninguém se vai embora.|Le dixième jour, elle s’éteint. Personne ne part.|Am zehnten Tag erlischt es. Niemand geht.
Estudiar el fenómeno|Study the phenomenon|Estudar o fenómeno|Étudier le phénomène|Das Phänomen untersuchen
Tiene explicación. Decides publicarla sin prisa.|There is an explanation. You decide to publish it in due course.|Tem explicação. Decides publicá-la sem pressa.|Il y a une explication. Vous la publierez sans hâte.|Es gibt eine Erklärung. Du veröffentlichst sie ohne Eile.
La luz sobre {0}|The light above {0}|A luz sobre {0}|La lumière au-dessus de {0}|Das Licht über {0}
Una aurora no se apaga desde hace nueve noches en {0}. Los peregrinos llegan en cualquier cosa que vuele.|An aurora has not faded for nine nights on {0}. Pilgrims arrive in anything that flies.|Uma aurora não se apaga há nove noites em {0}. Os peregrinos chegam em tudo o que voe.|Une aurore brille depuis neuf nuits sur {0}. Les pèlerins arrivent dans tout ce qui vole.|Seit neun Nächten erlischt ein Polarlicht auf {0} nicht. Pilger kommen mit allem, was fliegt.
Publicarlo para toda la galaxia|Publish it for the whole galaxy|Publicá-lo para toda a galáxia|Le publier pour toute la galaxie|Es für die ganze Galaxis veröffentlichen
Lo citan incluso quienes no te saludan.|Even those who do not greet you cite it.|Citam-no até os que não te cumprimentam.|Même ceux qui ne vous saluent pas le citent.|Selbst die, die dich nicht grüßen, zitieren es.
Vender la patente|Sell the patent|Vender a patente|Vendre le brevet|Das Patent verkaufen
El cheque llega antes que la ovación.|The cheque arrives before the applause.|O cheque chega antes da ovação.|Le chèque arrive avant les applaudissements.|Der Scheck kommt vor dem Applaus.
¿De quién es una idea?|Who owns an idea?|De quem é uma ideia?|À qui appartient une idée ?|Wem gehört eine Idee?
Un laboratorio de {0} ha dado con un material revolucionario. Una empresa ya ha llamado a la puerta.|A laboratory on {0} has found a revolutionary material. A company has already come knocking.|Um laboratório de {0} descobriu um material revolucionário. Uma empresa já bateu à porta.|Un laboratoire de {0} a mis au point un matériau révolutionnaire. Une entreprise frappe déjà à la porte.|Ein Labor auf {0} hat ein bahnbrechendes Material gefunden. Eine Firma klopft bereits an.
Contarlo tú en público|Tell it yourself in public|Contá-la tu em público|La raconter vous-même en public|Ihn selbst öffentlich erzählen
Lo cuentas mejor que ellos.|You tell it better than they do.|Contas melhor do que eles.|Vous la racontez mieux qu’eux.|Du erzählst ihn besser als sie.
Buscar a quien lo inventó|Find whoever made it up|Procurar quem a inventou|Trouver son auteur|Den Urheber suchen
Ahora hay dos chistes.|Now there are two jokes.|Agora há duas piadas.|Maintenant, il y a deux blagues.|Jetzt gibt es zwei Witze.
El chiste prohibido|The forbidden joke|A piada proibida|La blague interdite|Der verbotene Witz
En {0} circula un chiste sobre ti. Tus ministros lo han oído. Tus ministros se han reído.|A joke about you is going around {0}. Your ministers have heard it. Your ministers laughed.|Em {0} circula uma piada sobre ti. Os teus ministros ouviram-na. Os teus ministros riram-se.|Une blague sur vous circule à {0}. Vos ministres l’ont entendue. Vos ministres ont ri.|Auf {0} kursiert ein Witz über dich. Deine Minister kennen ihn. Deine Minister haben gelacht.
Darles bandera y provisiones|Give them a flag and supplies|Dar-lhes bandeira e provisões|Leur donner un drapeau et des vivres|Ihnen Flagge und Vorräte geben
Vuelven con diecisiete recetas y ningún incidente.|They return with seventeen recipes and no incidents.|Voltam com dezassete receitas e nenhum incidente.|Ils reviennent avec dix-sept recettes et aucun incident.|Sie kehren mit siebzehn Rezepten und ohne Zwischenfall zurück.
Venderles el carguero|Sell them the freighter|Vender-lhes o cargueiro|Leur vendre le cargo|Ihnen den Frachter verkaufen
Pagan al contado y no guardan rencor.|They pay cash and hold no grudge.|Pagam a pronto e não guardam rancor.|Ils paient comptant, sans rancune.|Sie zahlen bar und sind nicht nachtragend.
La embajada ambulante|The travelling embassy|A embaixada ambulante|L’ambassade itinérante|Die reisende Botschaft
Un grupo de jóvenes de {0} quiere recorrer la galaxia en un carguero viejo, invitando a cenar a quien se cruce.|A group of young people from {0} want to tour the galaxy in an old freighter, inviting everyone they meet to dinner.|Um grupo de jovens de {0} quer percorrer a galáxia num cargueiro velho, convidando para jantar quem encontrar.|Des jeunes de {0} veulent parcourir la galaxie dans un vieux cargo et inviter à dîner tous ceux qu’ils croisent.|Junge Leute von {0} wollen in einem alten Frachter durch die Galaxis reisen und jeden zum Essen einladen.
Presidir el duelo|Preside over the duel|Presidir ao duelo|Présider le duel|Dem Duell vorsitzen
La perdedora jura lealtad con un ojo menos.|The loser swears loyalty, one eye short.|A perdedora jura lealdade com um olho a menos.|La perdante jure fidélité, un œil en moins.|Die Unterlegene schwört Treue, um ein Auge ärmer.
Repartir el mando|Split the command|Repartir o comando|Partager le commandement|Das Kommando teilen
Compiten por ver quién forja más.|They compete to see who forges more.|Competem para ver quem forja mais.|Elles rivalisent à la forge.|Sie wetteifern darum, wer mehr schmiedet.
Duelo de linajes|Duel of lineages|Duelo de linhagens|Duel de lignées|Duell der Geschlechter
Dos linajes guerreros de {0} se disputan el mando de la guardia. Solo aceptarán un veredicto: el de las garras.|Two warrior lineages of {0} dispute command of the guard. They will accept only one verdict: that of the claws.|Duas linhagens guerreiras de {0} disputam o comando da guarda. Só aceitarão um veredicto: o das garras.|Deux lignées guerrières de {0} se disputent le commandement de la garde. Elles n’accepteront qu’un verdict : celui des griffes.|Zwei Kriegergeschlechter auf {0} streiten um die Führung der Wache. Sie erkennen nur ein Urteil an: das der Klauen.
Excavar nuevas galerías|Dig new tunnels|Escavar novas galerias|Creuser de nouvelles galeries|Neue Gänge graben
El zumbido no cesa ni de noche.|The hum does not stop even at night.|O zumbido não cessa nem de noite.|Le bourdonnement ne cesse pas, même la nuit.|Das Summen verstummt auch nachts nicht.
Fletar una nave colonia|Charter a colony ship|Fretar uma nave colónia|Affréter un vaisseau-colonie|Ein Kolonieschiff ausrüsten
Embarcan cantando, todas a la vez.|They board singing, all at once.|Embarcam a cantar, todas ao mesmo tempo.|Elles embarquent en chantant, toutes ensemble.|Singend gehen sie an Bord, alle zugleich.
El enjambre inquieto|The restless swarm|O enxame inquieto|L’essaim agité|Der unruhige Schwarm
Una nueva generación ha nacido de golpe en {0}. Las galerías vibran y no cabe nadie más.|A whole new generation has hatched at once on {0}. The tunnels hum and there is no room left.|Uma nova geração nasceu de uma só vez em {0}. As galerias vibram e já não cabe ninguém.|Une génération entière vient d’éclore sur {0}. Les galeries vibrent et il n’y a plus de place.|Auf {0} ist eine ganze Generation auf einmal geschlüpft. Die Gänge beben, und es ist kein Platz mehr.
Invertir en la feria|Invest in the fair|Investir na feira|Investir dans la foire|In die Messe investieren
Los pabellones empiezan a crecer.|The pavilions begin to rise.|Os pavilhões começam a crescer.|Les pavillons commencent à s’élever.|Die Pavillons beginnen zu wachsen.
Alquilar el terreno y ya está|Just rent out the land|Alugar o terreno e pronto|Louer le terrain, sans plus|Nur das Gelände vermieten
Cobras por adelantado, como manda la tradición.|You charge in advance, as tradition dictates.|Cobras adiantado, como manda a tradição.|Vous encaissez d’avance, comme le veut la tradition.|Du kassierst im Voraus, wie es Brauch ist.
La Gran Feria|The Great Fair|A Grande Feira|La Grande Foire|Die Große Messe
El Gremio propone celebrar en {0} la mayor feria comercial del siglo. Hace falta que alguien ponga el primer crédito.|The Guild proposes holding the trade fair of the century on {0}. Someone has to put down the first credit.|O Grémio propõe realizar em {0} a maior feira comercial do século. Alguém tem de pôr o primeiro crédito.|La Guilde propose d’organiser sur {0} la plus grande foire du siècle. Il faut que quelqu’un mise le premier crédit.|Die Gilde will auf {0} die größte Handelsmesse des Jahrhunderts abhalten. Jemand muss den ersten Credit geben.
Recoger los beneficios|Collect the profits|Recolher os lucros|Encaisser les bénéfices|Den Gewinn einstreichen
El primer crédito vuelve enmarcado.|The first credit comes back framed.|O primeiro crédito volta emoldurado.|Le premier crédit revient encadré.|Der erste Credit kommt gerahmt zurück.
Repartirlos entre los socios|Share them with the partners|Reparti-los entre os sócios|Les partager entre associés|Ihn unter den Partnern teilen
Todos quieren volver el año que viene.|Everyone wants to come back next year.|Todos querem voltar no próximo ano.|Tous veulent revenir l’an prochain.|Alle wollen nächstes Jahr wiederkommen.
Las cuentas de la feria|The fair’s accounts|As contas da feira|Les comptes de la foire|Die Bilanz der Messe
La feria de {0} ha cerrado sus puertas. Los contables sonríen, y eso no pasa casi nunca.|The fair on {0} has closed its doors. The accountants are smiling, which almost never happens.|A feira de {0} fechou as portas. Os contabilistas sorriem, e isso quase nunca acontece.|La foire de {0} a fermé ses portes. Les comptables sourient, ce qui n’arrive presque jamais.|Die Messe auf {0} hat geschlossen. Die Buchhalter lächeln, und das kommt fast nie vor.
Transcribir la melodía|Transcribe the melody|Transcrever a melodia|Transcrire la mélodie|Die Melodie aufzeichnen
La partitura resulta ser una demostración.|The score turns out to be a proof.|A partitura revela ser uma demonstração.|La partition se révèle être une démonstration.|Die Partitur erweist sich als Beweis.
Tallar las agujas caídas|Carve the fallen spires|Talhar as agulhas caídas|Tailler les aiguilles tombées|Die gefallenen Nadeln schleifen
El acorde pierde una nota.|The chord loses a note.|O acorde perde uma nota.|L’accord perd une note.|Dem Akkord fehlt nun ein Ton.
El canto de los cristales|The song of the crystals|O canto dos cristais|Le chant des cristaux|Der Gesang der Kristalle
Las agujas de {0} han empezado a sonar en acorde. Los más viejos dicen que solo pasa una vez por vida.|The spires of {0} have begun to sound in chord. The eldest say it happens once in a lifetime.|As agulhas de {0} começaram a soar em acorde. Os mais velhos dizem que só acontece uma vez na vida.|Les aiguilles de {0} se sont mises à résonner en accord. Les anciens disent que cela n’arrive qu’une fois dans une vie.|Die Nadeln von {0} klingen im Akkord. Die Ältesten sagen, das geschehe nur einmal im Leben.
Repartir la carga|Share out the cargo|Repartir a carga|Partager la cargaison|Die Fracht aufteilen
Tres días de fiesta y ningún inventario.|Three days of feasting and no inventory.|Três dias de festa e nenhum inventário.|Trois jours de fête et aucun inventaire.|Drei Tage Fest und keine Inventur.
Escuchar su historia|Hear their story|Ouvir a sua história|Écouter leur histoire|Ihre Geschichte anhören
Sus mapas llegan más lejos que los tuyos.|Their maps reach further than yours.|Os mapas deles vão mais longe do que os teus.|Leurs cartes vont plus loin que les vôtres.|Ihre Karten reichen weiter als deine.
La caravana perdida|The lost caravan|A caravana perdida|La caravane perdue|Die verlorene Karawane
Una caravana de los clanes reaparece en {0} tras treinta años de viaje. Nadie sabe bien de quién es la carga.|A clan caravan reappears on {0} after thirty years of travel. Nobody quite knows whose cargo it is.|Uma caravana dos clãs reaparece em {0} após trinta anos de viagem. Ninguém sabe bem de quem é a carga.|Une caravane des clans réapparaît sur {0} après trente ans de voyage. On ne sait plus à qui est la cargaison.|Eine Karawane der Clans taucht nach dreißig Jahren auf {0} wieder auf. Niemand weiß, wem die Fracht gehört.
Construir un colegio nuevo|Build a new school|Construir um colégio novo|Bâtir une nouvelle école|Eine neue Schule bauen
Dejan un aula sin techo, por costumbre.|They leave one classroom roofless, out of habit.|Deixam uma sala sem teto, por hábito.|On laisse une classe sans toit, par habitude.|Ein Klassenzimmer bleibt aus Gewohnheit ohne Dach.
Dejarlo como está|Leave it as it is|Deixar como está|Laisser tel quel|Es so lassen
La lección de hoy es sobre las estrellas.|Today’s lesson is about the stars.|A lição de hoje é sobre as estrelas.|La leçon du jour porte sur les étoiles.|Heute geht es im Unterricht um die Sterne.
Un colegio sin techo|A school without a roof|Um colégio sem teto|Une école sans toit|Eine Schule ohne Dach
En {0} dan clase al aire libre desde que una tormenta se llevó el tejado. La matrícula se ha triplicado.|On {0} they have taught outdoors since a storm took the roof. Enrolment has tripled.|Em {0} dão aulas ao ar livre desde que uma tempestade levou o telhado. As matrículas triplicaram.|Sur {0}, on enseigne en plein air depuis qu’une tempête a emporté le toit. Les inscriptions ont triplé.|Auf {0} wird im Freien unterrichtet, seit ein Sturm das Dach fortriss. Die Anmeldungen haben sich verdreifacht.
Dejar entrar el mar|Let the sea in|Deixar entrar o mar|Laisser entrer la mer|Das Meer hereinlassen
Los nuevos criaderos se llenan en una noche.|The new hatcheries fill up overnight.|Os novos viveiros enchem-se numa noite.|Les nouvelles frayères se remplissent en une nuit.|Die neuen Brutstätten füllen sich über Nacht.
Levantar diques|Raise dykes|Erguer diques|Élever des digues|Deiche errichten
El mar golpea y las turbinas giran.|The sea pounds and the turbines turn.|O mar bate e as turbinas giram.|La mer frappe et les turbines tournent.|Das Meer schlägt an, und die Turbinen drehen sich.
La gran marea|The great tide|A grande maré|La grande marée|Die große Flut
Las lunas de {0} se alinean y la marea subirá más que nunca. Los barrios bajos se preparan para nadar.|The moons of {0} are aligning and the tide will rise higher than ever. The lower districts get ready to swim.|As luas de {0} alinham-se e a maré subirá mais do que nunca. Os bairros baixos preparam-se para nadar.|Les lunes de {0} s’alignent et la marée montera plus haut que jamais. Les bas quartiers s’apprêtent à nager.|Die Monde von {0} stehen in einer Linie, und die Flut wird höher steigen als je zuvor. Die unteren Viertel machen sich zum Schwimmen bereit.
Celebrar un banquete|Hold a banquet|Celebrar um banquete|Organiser un banquet|Ein Festmahl halten
No queda ni la guarnición.|Not even the garnish is left.|Não sobra nem o acompanhamento.|Il ne reste même pas la garniture.|Nicht einmal die Beilage bleibt übrig.
Mandarla a las fundiciones|Send it to the foundries|Mandá-lo para as fundições|L’envoyer aux fonderies|Sie in die Gießereien schicken
Se oyen suspiros en toda la mina.|Sighs can be heard throughout the mine.|Ouvem-se suspiros por toda a mina.|On entend des soupirs dans toute la mine.|In der ganzen Mine hört man Seufzer.
Una veta deliciosa|A delicious vein|Um veio delicioso|Un filon délicieux|Eine köstliche Ader
Los mineros de {0} han dado con una veta tan rica que nadie quiere fundirla. Quieren comérsela.|The miners of {0} have struck a vein so rich that nobody wants to smelt it. They want to eat it.|Os mineiros de {0} encontraram um veio tão rico que ninguém o quer fundir. Querem comê-lo.|Les mineurs de {0} ont trouvé un filon si riche que personne ne veut le fondre. Ils veulent le manger.|Die Bergleute von {0} sind auf eine so reiche Ader gestoßen, dass niemand sie schmelzen will. Sie wollen sie essen.
Soñar todos a la vez|Dream all together|Sonhar todos ao mesmo tempo|Rêver tous ensemble|Alle zugleich träumen
Esa noche no hay una sola luz encendida.|That night not a single light is on.|Nessa noite não há uma única luz acesa.|Cette nuit-là, pas une lumière n’est allumée.|In dieser Nacht brennt kein einziges Licht.
Despertar y olvidarlo|Wake up and forget it|Acordar e esquecer|Se réveiller et oublier|Aufwachen und vergessen
Nadie vuelve a mencionarlo. Todos lo recuerdan.|Nobody mentions it again. Everybody remembers.|Ninguém volta a falar disso. Todos se lembram.|Personne n’en reparle. Tous s’en souviennent.|Niemand spricht mehr davon. Alle erinnern sich.
El mismo sueño|The same dream|O mesmo sonho|Le même rêve|Derselbe Traum
Todos en {0} han soñado lo mismo: una puerta en el vacío y alguien que llama desde el otro lado.|Everyone on {0} has had the same dream: a door in the void, and someone knocking on the other side.|Todos em {0} sonharam o mesmo: uma porta no vazio e alguém que bate do outro lado.|Tous les habitants de {0} ont fait le même rêve : une porte dans le vide, et quelqu’un qui frappe de l’autre côté.|Alle auf {0} hatten denselben Traum: eine Tür in der Leere, und jemand klopft von der anderen Seite.
Incorporarla a la Armada|Add it to the fleet|Incorporá-la na Armada|L’intégrer à la flotte|Es in die Flotte aufnehmen
Ponen una condición: pilotan ellas.|They set one condition: they fly it.|Põem uma condição: são elas a pilotar.|Elles posent une condition : ce sont elles qui pilotent.|Sie stellen eine Bedingung: Geflogen wird es von ihnen.
Abrir una escuela con ellas|Open a school with them|Abrir uma escola com elas|Ouvrir une école avec elles|Mit ihnen eine Schule eröffnen
La primera lección es barrer el taller.|The first lesson is sweeping the workshop.|A primeira lição é varrer a oficina.|La première leçon consiste à balayer l’atelier.|Die erste Lektion lautet: Werkstatt fegen.
El astillero de las abuelas|The grandmothers’ shipyard|O estaleiro das avós|Le chantier des grands-mères|Die Werft der Großmütter
En {0}, unas veteranas llevan veinte años montando una nave con piezas sobrantes. Dicen que ya vuela.|On {0}, some old hands have spent twenty years building a ship from spare parts. They say it flies now.|Em {0}, umas veteranas passaram vinte anos a montar uma nave com peças sobrantes. Dizem que já voa.|Sur {0}, des anciennes assemblent depuis vingt ans un vaisseau en pièces de récupération. Il paraît qu’il vole.|Auf {0} bauen einige Veteraninnen seit zwanzig Jahren ein Schiff aus Restteilen. Angeblich fliegt es jetzt.
Esparcir las esporas|Spread the spores|Espalhar os esporos|Disperser les spores|Die Sporen verbreiten
Cada claro amanece con brotes nuevos.|Every clearing wakes to new shoots.|Cada clareira amanhece com rebentos novos.|Chaque clairière se réveille couverte de pousses.|Auf jeder Lichtung sprießt es am Morgen.
Cosechar el polen|Harvest the pollen|Colher o pólen|Récolter le pollen|Den Pollen ernten
Los laboratorios quedan cubiertos de oro.|The laboratories end up covered in gold.|Os laboratórios ficam cobertos de ouro.|Les laboratoires se couvrent d’or.|Die Labore sind von Gold überzogen.
Floración|Bloom|Floração|Floraison|Blüte
El micelio de {0} ha florecido de un polo a otro. El aire es dorado y huele a lluvia.|The mycelium of {0} has bloomed from pole to pole. The air is golden and smells of rain.|O micélio de {0} floresceu de um polo ao outro. O ar é dourado e cheira a chuva.|Le mycélium de {0} a fleuri d’un pôle à l’autre. L’air est doré et sent la pluie.|Das Myzel von {0} ist von Pol zu Pol erblüht. Die Luft ist golden und riecht nach Regen.
Abrirla|Open it|Abri-la|L’ouvrir|Sie öffnen
La puerta cede con un suspiro.|The door gives way with a sigh.|A porta cede com um suspiro.|La porte cède dans un soupir.|Die Tür gibt mit einem Seufzer nach.
Sellarla con hormigón|Seal it with concrete|Selá-la com betão|La sceller au béton|Sie mit Beton versiegeln
El hormigón tarda en enfriarse. Demasiado.|The concrete takes a while to cool. Too long.|O betão demora a arrefecer. Demasiado.|Le béton met du temps à refroidir. Trop.|Der Beton kühlt langsam ab. Zu langsam.
La bóveda bajo {0}|The vault beneath {0}|O cofre sob {0}|La crypte sous {0}|Das Gewölbe unter {0}
Al cavar unos cimientos en {0} ha aparecido una puerta sin cerradura. Está caliente al tacto.|While digging foundations on {0}, a door without a lock has appeared. It is warm to the touch.|Ao escavar fundações em {0} apareceu uma porta sem fechadura. Está quente ao toque.|En creusant des fondations sur {0}, on a mis au jour une porte sans serrure. Elle est chaude au toucher.|Beim Ausheben eines Fundaments auf {0} kam eine Tür ohne Schloss zum Vorschein. Sie fühlt sich warm an.
Dejar que busquen|Let them search|Deixá-los procurar|Les laisser chercher|Sie suchen lassen
Aparecen más pistolas que cristales, pero aparecen cristales.|More guns than crystals turn up, but crystals do turn up.|Aparecem mais pistolas do que cristais, mas aparecem cristais.|On trouve plus de pistolets que de cristaux, mais on trouve des cristaux.|Es tauchen mehr Pistolen als Kristalle auf, aber eben auch Kristalle.
Repartir licencias|Issue licences|Distribuir licenças|Délivrer des licences|Lizenzen vergeben
La cola de las licencias es más larga que la del arroyo.|The licence queue is longer than the one at the stream.|A fila das licenças é maior do que a do ribeiro.|La file pour les licences est plus longue que celle du ruisseau.|Die Schlange für Lizenzen ist länger als die am Bach.
Fiebre del cristal|Crystal fever|Febre do cristal|La fièvre du cristal|Kristallfieber
Alguien ha encontrado cristal en un arroyo de {0}. Medio planeta ha dejado su trabajo para buscar más.|Someone found crystal in a stream on {0}. Half the planet has quit work to look for more.|Alguém encontrou cristal num ribeiro de {0}. Meio planeta deixou o trabalho para procurar mais.|Quelqu’un a trouvé du cristal dans un ruisseau de {0}. La moitié de la planète a quitté son travail pour en chercher.|Jemand hat in einem Bach auf {0} Kristall gefunden. Der halbe Planet hat die Arbeit hingeworfen, um mehr zu suchen.
Darles un parlamento|Give them a parliament|Dar-lhes um parlamento|Leur donner un parlement|Ihnen ein Parlament geben
La primera ley es sobre el himno.|The first law is about the anthem.|A primeira lei é sobre o hino.|La première loi porte sur l’hymne.|Das erste Gesetz betrifft die Hymne.
Enviar funcionarios de la capital|Send officials from the capital|Enviar funcionários da capital|Envoyer des fonctionnaires de la capitale|Beamte aus der Hauptstadt schicken
Los funcionarios vuelven con acento.|The officials come back with the accent.|Os funcionários voltam com o sotaque.|Les fonctionnaires reviennent avec l’accent.|Die Beamten kommen mit Akzent zurück.
Un acento propio|An accent of their own|Um sotaque próprio|Un accent à eux|Ein eigener Akzent
En {0} ya no se sienten colonia. Tienen bandera, himno y un acento que en la capital no entienden.|On {0} they no longer feel like a colony. They have a flag, an anthem and an accent the capital cannot follow.|Em {0} já não se sentem colónia. Têm bandeira, hino e um sotaque que na capital não entendem.|Sur {0}, on ne se sent plus colonie. On a un drapeau, un hymne et un accent que la capitale ne comprend pas.|Auf {0} fühlt man sich nicht mehr als Kolonie. Es gibt eine Flagge, eine Hymne und einen Akzent, den man in der Hauptstadt nicht versteht.
Pedir disculpas y pagar|Apologise and pay|Pedir desculpa e pagar|S’excuser et payer|Sich entschuldigen und zahlen
Te devuelven el casco abollado, con un lazo.|They return the dented hull, with a bow on it.|Devolvem-te o casco amolgado, com um laço.|On vous rend la coque cabossée, avec un ruban.|Du bekommst den verbeulten Rumpf zurück, mit Schleife.
Exigir una disculpa|Demand an apology|Exigir um pedido de desculpas|Exiger des excuses|Eine Entschuldigung fordern
La respuesta llega en un solo renglón.|The reply comes in a single line.|A resposta chega numa só linha.|La réponse tient en une ligne.|Die Antwort besteht aus einer Zeile.
Investigarlo juntos|Investigate together|Investigar em conjunto|Enquêter ensemble|Gemeinsam untersuchen
Las dos cajas negras se abren en la misma mesa.|Both black boxes are opened on the same table.|As duas caixas negras abrem-se na mesma mesa.|Les deux boîtes noires sont ouvertes sur la même table.|Beide Flugschreiber werden am selben Tisch geöffnet.
Incidente en la frontera|Border incident|Incidente na fronteira|Incident à la frontière|Zwischenfall an der Grenze
Una patrulla tuya y otra de {0} han chocado en la niebla. Las dos dicen que la otra iba sin luces.|A patrol of yours and one of theirs ({0}) collided in the fog. Each says the other had no lights on.|Uma patrulha tua e outra de {0} chocaram no nevoeiro. As duas dizem que a outra ia sem luzes.|Une de vos patrouilles et une autre de {0} se sont heurtées dans la brume. Chacune dit que l’autre roulait sans feux.|Eine deiner Patrouillen ist im Nebel mit einer fremden zusammengestoßen ({0}). Beide sagen, die andere sei ohne Licht geflogen.
Ser el anfitrión|Host it|Ser o anfitrião|L’accueillir|Gastgeber sein
No se ponen de acuerdo en nada, salvo en repetir.|They agree on nothing, except doing it again.|Não concordam em nada, exceto em repetir.|Ils ne s’accordent sur rien, sauf sur l’idée de recommencer.|Sie einigen sich auf nichts, außer auf eine Wiederholung.
Enviar solo a los tuyos|Send only your own|Enviar só os teus|N’envoyer que les vôtres|Nur die eigenen Leute schicken
Vuelven con apuntes y un catarro.|They return with notes and a cold.|Voltam com apontamentos e uma constipação.|Ils reviennent avec des notes et un rhume.|Sie kommen mit Notizen und einem Schnupfen zurück.
Un congreso en {0}|A congress on {0}|Um congresso em {0}|Un congrès sur {0}|Ein Kongress auf {0}
Científicos de varios imperios buscan un lugar neutral para discutir. Has sido el único en no decir que no.|Scientists from several empires are looking for neutral ground to argue on. You were the only one not to say no.|Cientistas de vários impérios procuram um lugar neutro para discutir. Foste o único a não dizer que não.|Des scientifiques de plusieurs empires cherchent un terrain neutre pour débattre. Vous êtes le seul à ne pas avoir refusé.|Forscher mehrerer Imperien suchen einen neutralen Ort zum Streiten. Nur du hast nicht abgelehnt.
Contratar un turno más|Hire another shift|Contratar mais um turno|Embaucher une équipe de plus|Eine weitere Schicht einstellen
Los hornos se encienden con aplausos.|The furnaces are lit to applause.|Os fornos acendem-se com aplausos.|Les fours s’allument sous les applaudissements.|Die Öfen werden unter Applaus entzündet.
Exigir que cumplan|Demand they comply|Exigir que cumpram|Exiger qu’ils obéissent|Auf Pflichterfüllung bestehen
Trabajan. En silencio, que es peor.|They work. In silence, which is worse.|Trabalham. Em silêncio, o que é pior.|Ils travaillent. En silence, ce qui est pire.|Sie arbeiten. Schweigend, was schlimmer ist.
Martillos en alto|Hammers down|Martelos em greve|Marteaux au repos|Die Hämmer ruhen
El astillero de {0} lleva tres turnos seguidos sin relevo. Hoy nadie ha encendido los hornos.|The shipyard on {0} has worked three shifts without relief. Today nobody lit the furnaces.|O estaleiro de {0} leva três turnos seguidos sem descanso. Hoje ninguém acendeu os fornos.|Le chantier de {0} enchaîne trois quarts sans relève. Aujourd’hui, personne n’a allumé les fours.|Die Werft auf {0} hat drei Schichten ohne Ablösung hinter sich. Heute hat niemand die Öfen angezündet.
Apoyar a la mesa de Física|Back the Physics table|Apoiar a mesa de Física|Soutenir la table de Physique|Den Physik-Tisch unterstützen
Las otras dos mesas dejan de pasarles la sal.|The other two tables stop passing them the salt.|As outras duas mesas deixam de lhes passar o sal.|Les deux autres tables ne leur passent plus le sel.|Die anderen beiden Tische reichen ihnen das Salz nicht mehr.
Apoyar a la mesa de Ingeniería|Back the Engineering table|Apoiar a mesa de Engenharia|Soutenir la table d’Ingénierie|Den Ingenieurs-Tisch unterstützen
Lo celebran arreglando la mesa, que cojeaba.|They celebrate by fixing the table, which wobbled.|Celebram arranjando a mesa, que coxeava.|Ils fêtent ça en réparant la table, qui boitait.|Sie feiern, indem sie den wackelnden Tisch reparieren.
Apoyar a la mesa de Sociedad|Back the Society table|Apoiar a mesa de Sociedade|Soutenir la table de Société|Den Gesellschafts-Tisch unterstützen
Ya habían previsto que ganarían.|They had already predicted they would win.|Já tinham previsto que ganhariam.|Ils avaient déjà prévu leur victoire.|Sie hatten ihren Sieg bereits vorhergesagt.
El cisma de las tres mesas|The schism of the three tables|O cisma das três mesas|Le schisme des trois tables|Das Schisma der drei Tische
La academia de {0} se ha dividido en tres. Cada mesa del comedor defiende que lo suyo es lo urgente.|The academy on {0} has split in three. Each table in the canteen insists its own work is the urgent one.|A academia de {0} dividiu-se em três. Cada mesa do refeitório defende que o seu é o urgente.|L’académie de {0} s’est scindée en trois. À la cantine, chaque table affirme que l’urgence, c’est elle.|Die Akademie auf {0} hat sich dreigeteilt. Jeder Tisch in der Mensa hält seine Arbeit für die dringendste.
Limpiar la lonja|Clean up the exchange|Limpar a lota|Assainir la bourse|Die Börse säubern
Las balanzas nuevas pesan lo justo.|The new scales weigh true.|As balanças novas pesam o certo.|Les nouvelles balances pèsent juste.|Die neuen Waagen wiegen genau.
Pedir tu parte|Ask for your cut|Pedir a tua parte|Demander votre part|Deinen Anteil verlangen
El sobre es más grueso de lo que esperabas.|The envelope is thicker than you expected.|O envelope é mais grosso do que esperavas.|L’enveloppe est plus épaisse que prévu.|Der Umschlag ist dicker als erwartet.
Pesas trucadas|Rigged scales|Balanças viciadas|Balances truquées|Gezinkte Waagen
En la lonja de {0} las balanzas siempre pesan de más. Los inspectores lo saben, y cobran por ello.|At the exchange on {0} the scales always read heavy. The inspectors know, and get paid for it.|Na lota de {0} as balanças pesam sempre a mais. Os inspetores sabem, e recebem por isso.|À la bourse de {0}, les balances pèsent toujours trop. Les inspecteurs le savent, et se font payer.|An der Börse von {0} zeigen die Waagen stets zu viel an. Die Prüfer wissen es und lassen sich bezahlen.
Confesarlo todo|Confess everything|Confessar tudo|Tout avouer|Alles gestehen
Devuelves el sobre delante de las cámaras.|You hand back the envelope in front of the cameras.|Devolves o envelope diante das câmaras.|Vous rendez l’enveloppe devant les caméras.|Du gibst den Umschlag vor laufenden Kameras zurück.
Culpar a un ministro|Blame a minister|Culpar um ministro|Accuser un ministre|Einem Minister die Schuld geben
El ministro también tiene fotos.|The minister has photos too.|O ministro também tem fotos.|Le ministre a des photos, lui aussi.|Der Minister hat ebenfalls Fotos.
El sobre|The envelope|O envelope|L’enveloppe|Der Umschlag
Una periodista de {0} tiene fotos tuyas con un sobre en la mano. Se publican mañana.|A journalist on {0} has photos of you holding an envelope. They will be published tomorrow.|Uma jornalista de {0} tem fotos tuas com um envelope na mão. São publicadas amanhã.|Une journaliste de {0} a des photos de vous, une enveloppe à la main. Elles paraissent demain.|Eine Journalistin auf {0} hat Fotos von dir mit einem Umschlag in der Hand. Morgen erscheinen sie.
+{0} créditos|+{0} credits|+{0} créditos|+{0} crédits|+{0} Credits
−{0} créditos|−{0} credits|−{0} créditos|−{0} crédits|−{0} Credits
+{0} de investigación|+{0} research|+{0} de investigação|+{0} de recherche|+{0} Forschung
+{0} de investigación en Física|+{0} Physics research|+{0} de investigação em Física|+{0} de recherche en Physique|+{0} Physikforschung
+{0} de investigación en Ingeniería|+{0} Engineering research|+{0} de investigação em Engenharia|+{0} de recherche en Ingénierie|+{0} Ingenieursforschung
+{0} de investigación en Sociedad|+{0} Society research|+{0} de investigação em Sociedade|+{0} de recherche en Société|+{0} Gesellschaftsforschung
+{0} de cohesión|+{0} cohesion|+{0} de coesão|+{0} de cohésion|+{0} Zusammenhalt
−{0} de cohesión|−{0} cohesion|−{0} de coesão|−{0} de cohésion|−{0} Zusammenhalt
+{0} de mineral|+{0} ore|+{0} de minério|+{0} de minerai|+{0} Erz
+{0} de cristal|+{0} crystal|+{0} de cristal|+{0} de cristal|+{0} Kristall
+{0}k de población|+{0}k population|+{0}k de população|+{0}k d’habitants|+{0}k Bevölkerung
−{0}k de población|−{0}k population|−{0}k de população|−{0}k d’habitants|−{0}k Bevölkerung
+{0} % de población|+{0}% population|+{0} % de população|+{0} % d’habitants|+{0} % Bevölkerung
−{0} % de población|−{0}% population|−{0} % de população|−{0} % d’habitants|−{0} % Bevölkerung
+{0} de estabilidad durante {1} turnos|+{0} stability for {1} turns|+{0} de estabilidade durante {1} turnos|+{0} de stabilité pendant {1} tours|+{0} Stabilität für {1} Runden
−{0} de estabilidad durante {1} turnos|−{0} stability for {1} turns|−{0} de estabilidade durante {1} turnos|−{0} de stabilité pendant {1} tours|−{0} Stabilität für {1} Runden
−{0} de estabilidad en todo el imperio durante {1} turnos|−{0} stability empire-wide for {1} turns|−{0} de estabilidade em todo o império durante {1} turnos|−{0} de stabilité dans tout l’empire pendant {1} tours|−{0} Stabilität im ganzen Imperium für {1} Runden
−{0} % de producción durante {1} turnos|−{0}% output for {1} turns|−{0} % de produção durante {1} turnos|−{0} % de production pendant {1} tours|−{0} % Produktion für {1} Runden
+{0} de su opinión|+{0} their opinion|+{0} da sua opinião|+{0} d’opinion chez eux|+{0} ihrer Meinung
−{0} de su opinión|−{0} their opinion|−{0} da sua opinião|−{0} d’opinion chez eux|−{0} ihrer Meinung
+{0} de opinión con todos|+{0} opinion with everyone|+{0} de opinião com todos|+{0} d’opinion chez tous|+{0} Meinung bei allen
−{0} de opinión con todos|−{0} opinion with everyone|−{0} de opinião com todos|−{0} d’opinion chez tous|−{0} Meinung bei allen
+{0} de tu desgaste|+{0} your exhaustion|+{0} do teu desgaste|+{0} de votre lassitude|+{0} deiner Erschöpfung
−{0} de tu desgaste|−{0} your exhaustion|−{0} do teu desgaste|−{0} de votre lassitude|−{0} deiner Erschöpfung
+{0} de su desgaste|+{0} their exhaustion|+{0} do desgaste deles|+{0} de leur lassitude|+{0} ihrer Erschöpfung
+{0} de opresión|+{0} oppression|+{0} de opressão|+{0} d’oppression|+{0} Unterdrückung
−{0} de opresión|−{0} oppression|−{0} de opressão|−{0} d’oppression|−{0} Unterdrückung
+{0} defensas|+{0} defences|+{0} defesas|+{0} défenses|+{0} Verteidigung
−{0} defensas|−{0} defences|−{0} defesas|−{0} défenses|−{0} Verteidigung
+{0} fábricas|+{0} factories|+{0} fábricas|+{0} usines|+{0} Fabriken
−{0} fábricas|−{0} factories|−{0} fábricas|−{0} usines|−{0} Fabriken
+{0} laboratorios|+{0} laboratories|+{0} laboratórios|+{0} laboratoires|+{0} Labore
impuestos al {0} %|taxes at {0}%|impostos a {0} %|impôts à {0} %|Steuern bei {0} %
disturbios durante {0} turnos|riots for {0} turns|motins durante {0} turnos|émeutes pendant {0} tours|Unruhen für {0} Runden
reciben la ciudadanía|they gain citizenship|recebem a cidadania|ils obtiennent la citoyenneté|sie erhalten die Staatsbürgerschaft
pasan a ser residentes|they become residents|passam a ser residentes|ils deviennent résidents|sie werden Ansässige
una fragata|a frigate|uma fragata|une frégate|eine Fregatte
un colonizador|a colony ship|um colonizador|un vaisseau colonial|ein Kolonieschiff
{0} % de éxito|{0}% chance of success|{0} % de êxito|{0} % de réussite|{0} % Erfolgschance
si falla|if it fails|se falhar|en cas d’échec|bei Misserfolg
puede tener consecuencias|may have consequences|pode ter consequências|peut avoir des conséquences|kann Folgen haben
Sale bien.|It works out.|Corre bem.|C’est une réussite.|Es gelingt.
Sale mal.|It goes wrong.|Corre mal.|C’est un échec.|Es geht schief.
Efectos recientes|Recent effects|Efeitos recentes|Effets récents|Jüngste Auswirkungen
Suceso · {0}|Event · {0}|Acontecimento · {0}|Événement · {0}|Ereignis · {0}
Mundo especial|Special world|Mundo especial|Monde spécial|Besondere Welt
Mundos especiales|Special worlds|Mundos especiais|Mondes spéciaux|Besondere Welten
Mundo Ciudad|City World|Mundo Cidade|Monde-Cité|Stadtwelt
Mundo Vergel|Orchard World|Mundo Pomar|Monde-Verger|Gartenwelt
Hábitat orbital|Orbital Habitat|Habitat orbital|Habitat orbital|Orbitalhabitat
+60 % pob. máx., +25 % ingresos y +30 % fábricas. Pierde la biosfera y el 70 % de la minería, y consume 12 de mineral por turno.|+60% max. pop., +25% income and +30% factories. Loses its biosphere and 70% of mining, and consumes 12 ore per turn.|+60 % pop. máx., +25 % rendimentos e +30 % fábricas. Perde a biosfera e 70 % da mineração, e consome 12 de minério por turno.|+60 % de pop. max., +25 % de revenus et +30 % d’usines. Perd sa biosphère et 70 % de l’extraction, et consomme 12 de minerai par tour.|+60 % max. Bev., +25 % Einnahmen und +30 % Fabriken. Verliert die Biosphäre und 70 % des Bergbaus und verbraucht 12 Erz pro Runde.
Clima ideal para cualquier especie, +25 % crecimiento, +15 % pob. máx., +10 % ciencia y +10 de estabilidad. −30 % fábricas.|Ideal climate for any species, +25% growth, +15% max. pop., +10% science and +10 stability. −30% factories.|Clima ideal para qualquer espécie, +25 % crescimento, +15 % pop. máx., +10 % ciência e +10 de estabilidade. −30 % fábricas.|Climat idéal pour toute espèce, +25 % de croissance, +15 % de pop. max., +10 % de science et +10 de stabilité. −30 % d’usines.|Ideales Klima für jede Spezies, +25 % Wachstum, +15 % max. Bev., +10 % Forschung und +10 Stabilität. −30 % Fabriken.
Un anillo habitable alrededor de un gigante gaseoso: nueva colonia de hasta unos 140k, +15 % ciencia, +20 % defensas y minería de cristal y gas exótico.|A habitable ring around a gas giant: a new colony of up to about 140k, +15% science, +20% defences, and crystal and exotic gas mining.|Um anel habitável em torno de um gigante gasoso: nova colónia de até cerca de 140k, +15 % ciência, +20 % defesas e mineração de cristal e gás exótico.|Un anneau habitable autour d’une géante gazeuse : nouvelle colonie d’environ 140k au maximum, +15 % de science, +20 % de défenses et extraction de cristal et de gaz exotique.|Ein bewohnbarer Ring um einen Gasriesen: neue Kolonie mit bis zu etwa 140k, +15 % Forschung, +20 % Verteidigung sowie Abbau von Kristall und exotischem Gas.
Cimientos|Foundations|Fundações|Fondations|Fundamente
Primeras torres|First towers|Primeiras torres|Premières tours|Erste Türme
Bóvedas climáticas|Climate vaults|Cúpulas climáticas|Voûtes climatiques|Klimakuppeln
Fusión de distritos|District merger|Fusão de distritos|Fusion des districts|Verschmelzung der Bezirke
Semillas|Seeds|Sementes|Semences|Samen
Primeros brotes|First shoots|Primeiros rebentos|Premières pousses|Erste Triebe
Bosques jóvenes|Young forests|Florestas jovens|Jeunes forêts|Junge Wälder
Equilibrio|Balance|Equilíbrio|Équilibre|Gleichgewicht
Anclajes|Anchors|Âncoras|Ancrages|Verankerung
Costillas del anillo|Ring ribs|Costelas do anel|Armature de l’anneau|Ringrippen
Presurización|Pressurisation|Pressurização|Pressurisation|Druckaufbau
Llegada de colonos|Settlers arrive|Chegada de colonos|Arrivée des colons|Ankunft der Siedler
Armazón|Framework|Armação|Charpente|Gerüst
Ensamblaje|Assembly|Montagem|Assemblage|Montage
Puesta en marcha|Start-up|Arranque|Mise en service|Inbetriebnahme
No disponible aquí|Not available here|Não disponível aqui|Indisponible ici|Hier nicht verfügbar
Ya tienes otra obra en curso|You already have another work in progress|Já tens outra obra em curso|Un autre chantier est déjà en cours|Du hast bereits ein anderes Bauvorhaben
El sistema no es tuyo|The system is not yours|O sistema não é teu|Le système ne vous appartient pas|Das System gehört dir nicht
El planeta no es tuyo|The planet is not yours|O planeta não é teu|La planète ne vous appartient pas|Der Planet gehört dir nicht
Hay naves hostiles en órbita|There are hostile ships in orbit|Há naves hostis em órbita|Des vaisseaux hostiles sont en orbite|Feindliche Schiffe im Orbit
Necesitas una colonia de 40k en el sistema|You need a 40k colony in the system|Precisas de uma colónia de 40k no sistema|Il vous faut une colonie de 40k dans le système|Du brauchst eine 40k-Kolonie im System
Requiere {0}k de población|Requires {0}k population|Requer {0}k de população|Nécessite {0}k d’habitants|Benötigt {0}k Bevölkerung
Termina antes la terraformación|Finish terraforming first|Termina primeiro a terraformação|Terminez d’abord la terraformation|Schließe zuerst das Terraforming ab
Faltan recursos|Not enough resources|Faltam recursos|Ressources insuffisantes|Zu wenig Ressourcen
Empezar la obra|Start the work|Começar a obra|Commencer le chantier|Bau beginnen
Faltan {0} turnos|{0} turns left|Faltam {0} turnos|Encore {0} tours|Noch {0} Runden
Faltan {0} t para completar|{0} t to complete|Faltam {0} t para concluir|Encore {0} t avant la fin|Noch {0} R bis zur Fertigstellung
Sin mineral|Out of ore|Sem minério|Sans minerai|Ohne Erz
rico en cristal|rich in crystal|rico em cristal|riche en cristal|reich an Kristall
Urbe en ruinas|Ruined metropolis|Urbe em ruínas|Métropole en ruine|Ruinenmetropole
Edén dormido|Sleeping eden|Éden adormecido|Éden endormi|Schlafendes Eden
convertirlo en Mundo Ciudad cuesta la mitad|turning it into a City World costs half|transformá-lo em Mundo Cidade custa metade|en faire un Monde-Cité coûte moitié moins|die Umwandlung in eine Stadtwelt kostet die Hälfte
convertirlo en Mundo Vergel cuesta la mitad|turning it into an Orchard World costs half|transformá-lo em Mundo Pomar custa metade|en faire un Monde-Verger coûte moitié moins|die Umwandlung in eine Gartenwelt kostet die Hälfte
+10 % fábricas|+10% factories|+10 % fábricas|+10 % d’usines|+10 % Fabriken
+15 % crecimiento|+15% growth|+15 % crescimento|+15 % de croissance|+15 % Wachstum
Arquitecto de mundos|Architect of worlds|Arquiteto de mundos|Architecte de mondes|Weltenarchitekt
Termina un mundo especial.|Complete a special world.|Conclui um mundo especial.|Terminez un monde spécial.|Vollende eine besondere Welt.
{0} ya es un Mundo Ciudad.|{0} is now a City World.|{0} já é um Mundo Cidade.|{0} est désormais un Monde-Cité.|{0} ist jetzt eine Stadtwelt.
{0} ya es un Mundo Vergel.|{0} is now an Orchard World.|{0} já é um Mundo Pomar.|{0} est désormais un Monde-Verger.|{0} ist jetzt eine Gartenwelt.
{0} ya es un Hábitat orbital.|{0} is now an Orbital Habitat.|{0} já é um Habitat orbital.|{0} est désormais un Habitat orbital.|{0} ist jetzt ein Orbitalhabitat.
Se abandona la obra de {0}.|The work on {0} is abandoned.|A obra de {0} é abandonada.|Le chantier de {0} est abandonné.|Das Bauvorhaben auf {0} wird aufgegeben.
{0} se ha quedado sin mineral: −15 de estabilidad hasta que lo reciba.|{0} has run out of ore: −15 stability until it receives some.|{0} ficou sem minério: −15 de estabilidade até o receber.|{0} n’a plus de minerai : −15 de stabilité jusqu’à la prochaine livraison.|{0} hat kein Erz mehr: −15 Stabilität, bis welches eintrifft.
Empieza la obra de {0}: {1} ({2} t).|Work begins on {0}: {1} ({2} t).|Começa a obra de {0}: {1} ({2} t).|Le chantier de {0} commence : {1} ({2} t).|Baubeginn auf {0}: {1} ({2} R).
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
Fronteras de cada imperio|Borders of each empire|Fronteiras de cada império|Frontières de chaque empire|Grenzen jedes Imperiums
Dónde puede vivir tu especie|Where your species can live|Onde a tua espécie pode viver|Où ton espèce peut vivre|Wo deine Spezies leben kann
Vetas de mineral|Ore veins|Veios de minério|Filons de minerai|Erzadern
Amigos, enemigos y amenazas|Friends, enemies and threats|Amigos, inimigos e ameaças|Amis, ennemis et menaces|Freunde, Feinde und Bedrohungen
Hallazgos, peligros y agujeros de gusano|Discoveries, dangers and wormholes|Achados, perigos e buracos de verme|Découvertes, dangers et trous de ver|Funde, Gefahren und Wurmlöcher
Rutas comerciales|Trade routes|Rotas comerciais|Routes commerciales|Handelsrouten
automático|automatic|automático|automatique|automatisch
Modo del mapa automático|Automatic map mode|Modo do mapa automático|Mode de carte automatique|Automatischer Kartenmodus
cambia según lo que haces|changes with what you are doing|muda conforme o que fazes|change selon ce que tu fais|wechselt je nachdem, was du tust
la galaxia en pequeño, a la derecha|a small view of the galaxy, on the right|a galáxia em pequeno, à direita|la galaxie en petit, à droite|die Galaxie im Kleinen, rechts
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
Ampliar panel|Expand panel|Ampliar painel|Agrandir le panneau|Panel vergrößern
Reducir panel|Shrink panel|Reduzir painel|Réduire le panneau|Panel verkleinern
Victoria y objetivos|Victory and objectives|Vitória e objetivos|Victoire et objectifs|Sieg und Ziele
Victoria, objetivos y gráficas|Victory, objectives and charts|Vitória, objetivos e gráficos|Victoire, objectifs et graphiques|Sieg, Ziele und Diagramme
Victoria, objetivos y gráficas (tecla {0})|Victory, objectives and charts ({0} key)|Vitória, objetivos e gráficos (tecla {0})|Victoire, objectifs et graphiques (touche {0})|Sieg, Ziele und Diagramme (Taste {0})
Cada uno da una recompensa y 5 puntos.|Each one gives a reward and 5 points.|Cada um dá uma recompensa e 5 pontos.|Chacun rapporte une récompense et 5 points.|Jedes bringt eine Belohnung und 5 Punkte.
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
Mundos y naves legendarios|Legendary worlds and ships|Mundos e naves lendários|Mondes et vaisseaux légendaires|Legendäre Welten und Schiffe
Escuadra Caelita|Caelite Squad|Esquadra Caelita|Escouade caélite|Caelitische Staffel
Escuadrón Cromo|Chrome Squadron|Esquadrão Cromo|Escadron Chrome|Chromgeschwader
Flota de Colosos|Colossus Fleet|Frota de Colossos|Flotte de colosses|Kolossflotte
Cápsula Kharun|Kharun Pod|Cápsula Kharun|Capsule kharune|Kharun-Kapsel
Luna Prisma|Prism Moon|Lua Prisma|Lune Prisme|Prismenmond
Centinela del Anillo|Ring Sentinel|Sentinela do Anel|Sentinelle de l’Anneau|Ringwächter
Legado Caelita|Caelite Legacy|Legado Caelita|Héritage caélite|Caelitisches Erbe
Metrópoli de Neón|Neon Metropolis|Metrópole de Néon|Métropole de néon|Neonmetropole
Murallas de Ostren|Walls of Ostren|Muralhas de Ostren|Murailles d’Ostren|Mauern von Ostren
Dunas de Ámbar|Amber Dunes|Dunas de Âmbar|Dunes d’ambre|Bernsteindünen
Gravedad ×10|Gravity ×10|Gravidade ×10|Gravité ×10|Schwerkraft ×10
Bastión de Korvath|Bastion of Korvath|Bastião de Korvath|Bastion de Korvath|Bastion von Korvath
Red Viva|Living Network|Rede Viva|Réseau vivant|Lebendes Netz
Enclave del Ágora|Agora Enclave|Enclave da Ágora|Enclave de l’Agora|Enklave der Agora
Sahrim: el mundo del ámbar|Sahrim: the amber world|Sahrim: o mundo do âmbar|Sahrim : le monde de l’ambre|Sahrim: die Bernsteinwelt
Gravón: gravedad ×10|Gravón: gravity ×10|Gravón: gravidade ×10|Gravón : gravité ×10|Gravón: Schwerkraft ×10
Lumbria: la Red Viva|Lumbria: the Living Network|Lumbria: a Rede Viva|Lumbria : le Réseau vivant|Lumbria: das Lebende Netz
El Ágora|The Agora|A Ágora|L’Agora|Die Agora
Ecos de Caelis (I/III)|Echoes of Caelis (I/III)|Ecos de Caelis (I/III)|Échos de Caelis (I/III)|Echos von Caelis (I/III)
El emisario caelita (II/III)|The Caelite emissary (II/III)|O emissário caelita (II/III)|L’émissaire caélite (II/III)|Der caelitische Gesandte (II/III)
Legado de Caelis (III/III)|Legacy of Caelis (III/III)|Legado de Caelis (III/III)|L’héritage de Caelis (III/III)|Das Erbe von Caelis (III/III)
Luces de Puerto Neón (I/III)|Lights of Neon Port (I/III)|Luzes de Porto Néon (I/III)|Lumières de Port-Néon (I/III)|Lichter von Neonhafen (I/III)
Guerra en la Red (II/III)|War on the Net (II/III)|Guerra na Rede (II/III)|Guerre sur le Réseau (II/III)|Krieg im Netz (II/III)
Leyendas de Puerto Neón (III/III)|Legends of Neon Port (III/III)|Lendas de Porto Néon (III/III)|Légendes de Port-Néon (III/III)|Legenden von Neonhafen (III/III)
Las Murallas de Ostren (I/III)|The Walls of Ostren (I/III)|As Muralhas de Ostren (I/III)|Les Murailles d’Ostren (I/III)|Die Mauern von Ostren (I/III)
El dilema de Karvia (II/III)|The Karvia dilemma (II/III)|O dilema de Karvia (II/III)|Le dilemme de Karvia (II/III)|Das Dilemma von Karvia (II/III)
La Marcha de los Colosos (III/III)|March of the Colossi (III/III)|A Marcha dos Colossos (III/III)|La Marche des colosses (III/III)|Der Marsch der Kolosse (III/III)
Proyecto Luna Prisma (I/III)|Project Prism Moon (I/III)|Projeto Lua Prisma (I/III)|Projet Lune Prisme (I/III)|Projekt Prismenmond (I/III)
Núcleo de Cristal (II/III)|Crystal Core (II/III)|Núcleo de Cristal (II/III)|Noyau de cristal (II/III)|Kristallkern (II/III)
La Luna Prisma está operativa (III/III)|The Prism Moon is operational (III/III)|A Lua Prisma está operacional (III/III)|La Lune Prisme est opérationnelle (III/III)|Der Prismenmond ist einsatzbereit (III/III)
El Anillo Durmiente (I/III)|The Sleeping Ring (I/III)|O Anel Adormecido (I/III)|L’Anneau endormi (I/III)|Der schlafende Ring (I/III)
Contención del Anillo (II/III)|Ring containment (II/III)|Contenção do Anel (II/III)|Confinement de l’Anneau (II/III)|Eindämmung des Rings (II/III)
Herencia del Anillo (III/III)|Legacy of the Ring (III/III)|Herança do Anel (III/III)|L’héritage de l’Anneau (III/III)|Erbe des Rings (III/III)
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
Federación|Federation|Federação|Fédération|Föderation
Unión Galáctica|Galactic Union|União Galáctica|Union galactique|Galaktische Union
Alianza Marcial|Martial Alliance|Aliança Marcial|Alliance martiale|Kriegsbund
Liga Comercial|Trade League|Liga Comercial|Ligue commerciale|Handelsliga
Red Científica|Science Network|Rede Científica|Réseau scientifique|Wissenschaftsnetz
Unión Galáctica de {0}|Galactic Union of {0}|União Galáctica de {0}|Union galactique de {0}|Galaktische Union von {0}
Alianza Marcial de {0}|Martial Alliance of {0}|Aliança Marcial de {0}|Alliance martiale de {0}|Kriegsbund von {0}
Liga Comercial de {0}|Trade League of {0}|Liga Comercial de {0}|Ligue commerciale de {0}|Handelsliga von {0}
Red Científica de {0}|Science Network of {0}|Rede Científica de {0}|Réseau scientifique de {0}|Wissenschaftsnetz von {0}
Un bloque estable en el que todos opinan.|A stable bloc where everyone has a say.|Um bloco estável em que todos opinam.|Un bloc stable où chacun a son mot à dire.|Ein stabiler Block, in dem alle mitreden.
Ejércitos que entrenan y luchan juntos.|Armies that train and fight together.|Exércitos que treinam e lutam juntos.|Des armées qui s’entraînent et combattent ensemble.|Armeen, die gemeinsam üben und kämpfen.
Mercados comunes y aduanas abiertas.|Common markets and open customs.|Mercados comuns e alfândegas abertas.|Des marchés communs et des douanes ouvertes.|Gemeinsame Märkte und offene Zölle.
Laboratorios que comparten todo lo que descubren.|Laboratories that share everything they discover.|Laboratórios que partilham tudo o que descobrem.|Des laboratoires qui partagent toutes leurs découvertes.|Labore, die alle Entdeckungen teilen.
ingresos de planetas|planet income|receitas dos planetas|revenus des planètes|Planeteneinkommen
Un bloque de imperios con leyes propias: alianza entre todos, ventajas que crecen con el tiempo y una flota común. A cambio, la guerra ya no la decides solo.|A bloc of empires with its own laws: an alliance between all, benefits that grow over time and a common fleet. In exchange, you no longer decide on war alone.|Um bloco de impérios com leis próprias: aliança entre todos, vantagens que crescem com o tempo e uma frota comum. Em troca, já não decides a guerra sozinho.|Un bloc d’empires doté de ses propres lois : alliance entre tous, avantages qui grandissent avec le temps et flotte commune. En échange, tu ne décides plus seul de faire campagne.|Ein Block von Imperien mit eigenen Gesetzen: Bündnis unter allen, wachsende Vorteile und eine gemeinsame Flotte. Dafür entscheidest du nicht mehr allein über Krieg.
Elige qué tipo quieres fundar|Choose which type to found|Escolhe o tipo que queres criar|Choisis le type à créer|Wähle den Typ, den du gründen willst
Con quién|With whom|Com quem|Avec qui|Mit wem
Fundar|Found|Criar|Créer|Gründen
Aún no conoces a ningún imperio.|You have not met any empire yet.|Ainda não conheces nenhum império.|Tu ne connais encore aucun empire.|Du kennst noch kein Imperium.
Sin contacto|No contact|Sem contacto|Aucun contact|Kein Kontakt
Es tu vasallo|They are your vassal|É teu vassalo|C’est ton vassal|Ist dein Vasall
Ya está en una federación|Already in a federation|Já está numa federação|Déjà dans une fédération|Bereits in einer Föderation
No estáis en paz|You are not at peace|Não estão em paz|Vous n’êtes pas en paix|Ihr habt keinen Frieden
Su opinión de ti es baja|Their opinion of you is low|A opinião deles sobre ti é baixa|Leur opinion de toi est basse|Ihre Meinung von dir ist niedrig
Otras federaciones|Other federations|Outras federações|Autres fédérations|Andere Föderationen
Unidad|Unity|Coesão interna|Unité|Einigkeit
preside|presiding|preside|préside|Vorsitz
Desconocido|Unknown|Desconhecido|Inconnu|Unbekannt
Tú|You|Tu|Toi|Du
Tu imperio|Your empire|O teu império|Ton empire|Dein Imperium
Estás en guerra con este bloque.|You are at war with this bloc.|Estás em guerra com este bloco.|Tu es en guerre contre ce bloc.|Du bist mit diesem Block im Krieg.
Pedir la entrada|Ask to join|Pedir a entrada|Demander à entrer|Beitritt beantragen
Ya estás en una federación|You are already in a federation|Já estás numa federação|Tu es déjà dans une fédération|Du bist bereits in einer Föderation
No admite más miembros|It takes no more members|Não admite mais membros|N’accepte plus de membres|Nimmt keine Mitglieder mehr auf
Estás en guerra con un miembro|You are at war with a member|Estás em guerra com um membro|Tu es en guerre contre un membre|Du bist mit einem Mitglied im Krieg
Han rechazado tu petición hace poco|They turned you down recently|Recusaram o teu pedido há pouco|Ta demande a été refusée récemment|Dein Antrag wurde kürzlich abgelehnt
Se abstienen|Abstaining|Abstêm-se|S’abstiennent|Enthalten sich
Se aprobaría|Would pass|Seria aprovado|Serait adopté|Würde angenommen
Se rechazaría|Would fail|Seria rejeitado|Serait rejeté|Würde abgelehnt
Flota común|Common fleet|Frota comum|Flotte commune|Gemeinsame Flotte
Presidencia|Presidency|Presidência|Présidence|Vorsitz
relevo en|change in|mudança em|relève dans|Wechsel in
La unidad sube si los miembros se aprecian o comparten enemigo. Cuanto mayor es, antes sube de nivel; si cae a cero, alguien se marcha.|Unity rises when members like each other or share an enemy. The higher it is, the sooner the level rises; if it drops to zero, someone leaves.|A coesão sobe se os membros se estimam ou partilham um inimigo. Quanto maior for, mais depressa sobe de nível; se chegar a zero, alguém sai.|L’unité monte si les membres s’apprécient ou partagent un ennemi. Plus elle est haute, plus vite le niveau monte ; à zéro, quelqu’un s’en va.|Die Einigkeit steigt, wenn Mitglieder sich mögen oder einen Feind teilen. Je höher sie ist, desto schneller steigt die Stufe; fällt sie auf null, tritt jemand aus.
Aprobado|Passed|Aprovado|Adopté|Angenommen
Rechazado|Rejected|Rejeitado|Rejeté|Abgelehnt
Miembros|Members|Membros|Membres|Mitglieder
Expulsar|Expel|Expulsar|Exclure|Ausschließen
Expulsar…|Expel…|Expulsar…|Exclure…|Ausschließen…
Admitir|Admit|Admitir|Admettre|Aufnehmen
Proponer un nuevo miembro|Propose a new member|Propor um novo membro|Proposer un nouveau membre|Neues Mitglied vorschlagen
Leyes|Laws|Leis|Lois|Gesetze
Pulsa una opción para someterla a votación.|Press an option to put it to the vote.|Carrega numa opção para a levar a votação.|Appuie sur une option pour la soumettre au vote.|Drücke eine Option, um darüber abstimmen zu lassen.
Como presides, proponer es gratis.|Since you preside, proposing is free.|Como presides, propor é grátis.|Comme tu présides, proposer est gratuit.|Da du den Vorsitz hast, sind Vorschläge kostenlos.
Proponer sin presidir cuesta cohesión|Proposing without presiding costs cohesion|Propor sem presidir custa coesão|Proposer sans présider coûte de la cohésion|Vorschläge ohne Vorsitz kosten Zusammenhalt
Turnos hasta poder cambiar otra ley|Turns until another law can change|Turnos até poder mudar outra lei|Tours avant de pouvoir changer une autre loi|Runden bis zur nächsten Gesetzesänderung
Nuevos miembros|New members|Novos membros|Nouveaux membres|Neue Mitglieder
Cuota para la flota|Fleet contribution|Quota para a frota|Contribution à la flotte|Flottenbeitrag
Libre|Free|Livre|Libre|Frei
Cada miembro declara sus guerras y las libra solo|Each member declares its wars and fights them alone|Cada membro declara as suas guerras e luta sozinho|Chaque membre déclare ses conflits et les mène seul|Jedes Mitglied erklärt und führt seine Kriege allein
Mayoría|Majority|Maioria|Majorité|Mehrheit
Se vota y, si gana el sí, entran todos|It is voted and, if yes wins, everyone joins|Vota-se e, se ganhar o sim, entram todos|On vote et, si le oui l’emporte, tous y vont|Es wird abgestimmt; gewinnt das Ja, ziehen alle mit
Unanimidad|Unanimity|Unanimidade|Unanimité|Einstimmigkeit
Un solo voto en contra la impide|A single vote against blocks it|Um só voto contra impede-a|Un seul vote contre l’empêche|Eine Gegenstimme verhindert ihn
Un solo voto en contra lo impide|One vote against is enough to block it|Um só voto contra impede-o|Un seul vote contre suffit à l’empêcher|Eine Gegenstimme verhindert es
Basta con más votos a favor que en contra|More votes for than against is enough|Bastam mais votos a favor do que contra|Il suffit de plus de voix pour que contre|Mehr Stimmen dafür als dagegen genügen
Rotación|Rotation|Rotação|Rotation|Rotation
Cambia de miembro cada 20 turnos|Moves to another member every 20 turns|Muda de membro a cada 20 turnos|Change de membre tous les 20 tours|Wechselt alle 20 Runden das Mitglied
El más fuerte|The strongest|O mais forte|Le plus fort|Der Stärkste
La ocupa el de mayor poder militar|Held by the greatest military power|Ocupada pelo de maior poder militar|Tenue par la plus grande puissance militaire|Hat die größte Militärmacht
Elección|Election|Eleição|Élection|Wahl
La gana el miembro mejor valorado|Won by the best regarded member|Ganha o membro mais bem visto|Gagnée par le membre le mieux vu|Gewinnt das angesehenste Mitglied
Sin cuota|No contribution|Sem quota|Sans contribution|Kein Beitrag
No hay flota común nueva|No new common ships|Não há novas naves comuns|Pas de nouveaux vaisseaux communs|Keine neuen gemeinsamen Schiffe
De los ingresos de cada miembro|Of each member’s income|Das receitas de cada membro|Des revenus de chaque membre|Vom Einkommen jedes Mitglieds
Flota más rápida, pero resta unidad|Faster fleet, but lowers unity|Frota mais rápida, mas reduz a coesão|Flotte plus rapide, mais réduit l’unité|Schnellere Flotte, senkt aber die Einigkeit
Vigente|In force|Em vigor|En vigueur|In Kraft
Tu voto para presidir|Your vote for the presidency|O teu voto para presidir|Ton vote pour présider|Deine Stimme für den Vorsitz
Se desbloquea en el nivel 2. La manda quien preside y no paga mantenimiento.|Unlocked at level 2. Commanded by whoever presides, with no upkeep.|Desbloqueia-se no nível 2. Comanda-a quem preside e não paga manutenção.|Se débloque au niveau 2. Commandée par qui préside, sans entretien.|Ab Stufe 2. Der Vorsitz befehligt sie, ohne Unterhalt.
La manda quien preside y no paga mantenimiento.|Commanded by whoever presides, with no upkeep.|Comanda-a quem preside e não paga manutenção.|Commandée par qui préside, sans entretien.|Der Vorsitz befehligt sie, ohne Unterhalt.
La mandas tú mientras presidas: la tienes en el mapa como una flota más.|You command it while you preside: it is on the map like any other fleet.|Comandas tu enquanto presidires: está no mapa como mais uma frota.|Tu la commandes tant que tu présides : elle est sur la carte comme toute autre flotte.|Du befehligst sie, solange du den Vorsitz hast: Sie steht wie jede Flotte auf der Karte.
Próxima nave|Next ship|Próxima nave|Prochain vaisseau|Nächstes Schiff
Ver la flota común|View the common fleet|Ver a frota comum|Voir la flotte commune|Gemeinsame Flotte zeigen
Abandonar la federación|Leave the federation|Sair da federação|Quitter la fédération|Föderation verlassen
Confirmar: abandonar la federación|Confirm: leave the federation|Confirmar: sair da federação|Confirmer : quitter la fédération|Bestätigen: Föderation verlassen
Pierdes la alianza con todos y sus ventajas, y su opinión de ti baja 15.|You lose the alliance with everyone and its benefits, and their opinion of you drops by 15.|Perdes a aliança com todos e as suas vantagens, e a opinião deles sobre ti desce 15.|Tu perds l’alliance avec tous et ses avantages, et leur opinion de toi baisse de 15.|Du verlierst das Bündnis mit allen samt Vorteilen, und ihre Meinung von dir sinkt um 15.
federado contigo|in your federation|federado contigo|dans ta fédération|in deiner Föderation
atacarle es enfrentarte a todo el bloque|attacking them means facing the whole bloc|atacá-lo é enfrentar todo o bloco|l’attaquer, c’est affronter tout le bloc|ein Angriff richtet sich gegen den ganzen Block
Tu federación votaría a favor|Your federation would vote in favour|A tua federação votaria a favor|Ta fédération voterait pour|Deine Föderation würde zustimmen
Tu federación votaría en contra|Your federation would vote against|A tua federação votaria contra|Ta fédération voterait contre|Deine Föderation würde ablehnen
Entrarán en guerra contigo|They will go to war with you|Entrarão em guerra contigo|Entreront en conflit avec toi|Diese treten gegen dich in den Krieg ein
Votación en la federación|Federation vote|Votação na federação|Vote de la fédération|Abstimmung in der Föderation
La votación ya ha terminado.|The vote is already over.|A votação já terminou.|Le vote est déjà terminé.|Die Abstimmung ist schon vorbei.
{0} propone a «{1}»:|{0} proposes to “{1}”:|{0} propõe a «{1}»:|{0} propose à « {1} » :|{0} schlägt „{1}“ vor:
Votar a favor|Vote in favour|Votar a favor|Voter pour|Dafür stimmen
Votar en contra|Vote against|Votar contra|Voter contre|Dagegen stimmen
Decide el resto|The others decide|Decidem os outros|Les autres décident|Die anderen entscheiden
Si se aprueba, entráis todos en la guerra|If it passes, you all go to war|Se for aprovada, entram todos na guerra|S’il est adopté, vous entrez tous dans le conflit|Bei Annahme zieht ihr alle in den Krieg
Se exige unanimidad: tu voto la impide|Unanimity is required: your vote blocks it|Exige-se unanimidade: o teu voto impede-a|L’unanimité est exigée : ton vote l’empêche|Einstimmigkeit nötig: Deine Stimme verhindert es
La propuesta sale adelante. {0}|The proposal passes. {0}|A proposta é aprovada. {0}|La proposition est adoptée. {0}|Der Vorschlag wird angenommen. {0}
La propuesta no sale adelante. {0}|The proposal fails. {0}|A proposta é rejeitada. {0}|La proposition est rejetée. {0}|Der Vorschlag scheitert. {0}
Invitación de {0}|Invitation from {0}|Convite de {0}|Invitation de {0}|Einladung von {0}
Te invitan a entrar en «{0}».|They invite you to join “{0}”.|Convidam-te a entrar em «{0}».|On t’invite à rejoindre « {0} ».|Du wirst eingeladen, „{0}“ beizutreten.
La invitación ya no es válida.|The invitation is no longer valid.|O convite já não é válido.|L’invitation n’est plus valable.|Die Einladung gilt nicht mehr.
Entrar en la federación|Join the federation|Entrar na federação|Rejoindre la fédération|Der Föderation beitreten
Alianza con todos sus miembros y sus ventajas, pero sus leyes también te obligan|An alliance with all its members and its benefits, but its laws bind you too|Aliança com todos os membros e as suas vantagens, mas as leis também te obrigam|Alliance avec tous ses membres et ses avantages, mais ses lois t’engagent aussi|Bündnis mit allen Mitgliedern samt Vorteilen, aber ihre Gesetze gelten auch für dich
Entras en la federación.|You join the federation.|Entras na federação.|Tu rejoins la fédération.|Du trittst der Föderation bei.
Su opinión baja un poco|Their opinion drops slightly|A opinião deles desce um pouco|Leur opinion baisse un peu|Ihre Meinung sinkt etwas
Prefieres seguir por tu cuenta.|You prefer to go it alone.|Preferes continuar sozinho.|Tu préfères continuer seul.|Du gehst lieber deinen eigenen Weg.
Fundasteis juntos una federación|You founded a federation together|Fundaram juntos uma federação|Vous avez fondé une fédération ensemble|Ihr habt gemeinsam eine Föderation gegründet
Abandonaste la federación|You left the federation|Abandonaste a federação|Tu as quitté la fédération|Du hast die Föderation verlassen
Presides la federación|You preside over the federation|Presides à federação|Tu présides la fédération|Du führst die Föderation
Dejas la presidencia|You leave the presidency|Deixas a presidência|Tu quittes la présidence|Du gibst den Vorsitz ab
La federación sube de nivel|The federation levels up|A federação sobe de nível|La fédération monte de niveau|Die Föderation steigt auf
Nueva federación|New federation|Nova federação|Nouvelle fédération|Neue Föderation
Fundas la federación «{0}» con {1}.|You found the federation “{0}” with {1}.|Fundas a federação «{0}» com {1}.|Tu fondes la fédération « {0} » avec {1}.|Du gründest die Föderation „{0}“ mit {1}.
{0} y {1} fundan «{2}».|{0} and {1} found “{2}”.|{0} e {1} fundam «{2}».|{0} et {1} fondent « {2} ».|{0} und {1} gründen „{2}“.
{0} y {1} fundan la federación «{2}».|{0} and {1} found the federation “{2}”.|{0} e {1} fundam a federação «{2}».|{0} et {1} fondent la fédération « {2} ».|{0} und {1} gründen die Föderation „{2}“.
{0} entra en «{1}».|{0} joins “{1}”.|{0} entra em «{1}».|{0} rejoint « {1} ».|{0} tritt „{1}“ bei.
{0} entran en «{1}».|{0} join “{1}”.|{0} entram em «{1}».|{0} rejoignent « {1} ».|{0} treten „{1}“ bei.
{0} entra en la federación «{1}».|{0} joins the federation “{1}”.|{0} entra na federação «{1}».|{0} rejoint la fédération « {1} ».|{0} tritt der Föderation „{1}“ bei.
{0} entran en la federación «{1}».|{0} join the federation “{1}”.|{0} entram na federação «{1}».|{0} rejoignent la fédération « {1} ».|{0} treten der Föderation „{1}“ bei.
{0} preside ahora «{1}».|{0} now presides over “{1}”.|{0} preside agora a «{1}».|{0} préside désormais « {1} ».|{0} führt nun „{1}“.
{0} presiden ahora «{1}».|{0} now preside over “{1}”.|{0} presidem agora a «{1}».|{0} président désormais « {1} ».|{0} führen nun „{1}“.
La federación «{0}» se disuelve.|The federation “{0}” is dissolved.|A federação «{0}» dissolve-se.|La fédération « {0} » est dissoute.|Die Föderation „{0}“ löst sich auf.
{0} abandona «{1}».|{0} leaves “{1}”.|{0} abandona «{1}».|{0} quitte « {1} ».|{0} verlässt „{1}“.
{0} abandonan «{1}».|{0} leave “{1}”.|{0} abandonam «{1}».|{0} quittent « {1} ».|{0} verlassen „{1}“.
{0} es expulsado de «{1}».|{0} is expelled from “{1}”.|{0} é expulso de «{1}».|{0} est exclu de « {1} ».|{0} wird aus „{1}“ ausgeschlossen.
{0} es expulsada de «{1}».|{0} has been expelled from “{1}”.|{0} é expulsa de «{1}».|{0} est exclue de « {1} ».|{0} wurde aus „{1}“ ausgeschlossen.
{0} son expulsados de «{1}».|{0} are expelled from “{1}”.|{0} são expulsos de «{1}».|{0} sont exclus de « {1} ».|{0} werden aus „{1}“ ausgeschlossen.
«{0}» entra unida en guerra contra {1}.|“{0}” goes to war united against {1}.|«{0}» entra unida em guerra contra {1}.|« {0} » entre unie en conflit contre {1}.|„{0}“ zieht geschlossen in den Krieg gegen {1}.
«{0}» acude en defensa de {1}.|“{0}” comes to the defence of {1}.|«{0}» acorre em defesa de {1}.|« {0} » vient défendre {1}.|„{0}“ eilt {1} zu Hilfe.
{0} firma la paz por su cuenta: baja la unidad de «{1}».|{0} signs a separate peace: the unity of “{1}” drops.|{0} assina a paz por conta própria: desce a coesão de «{1}».|{0} signe une paix séparée : l’unité de « {1} » baisse.|{0} schließt einen Separatfrieden: Die Einigkeit von „{1}“ sinkt.
{0} firman la paz por su cuenta: baja la unidad de «{1}».|{0} sign a separate peace: the unity of “{1}” drops.|{0} assinam a paz por conta própria: desce a coesão de «{1}».|{0} signent une paix séparée : l’unité de « {1} » baisse.|{0} schließen einen Separatfrieden: Die Einigkeit von „{1}“ sinkt.
«{0}» aprueba: {1} ({2}).|“{0}” approves: {1} ({2}).|«{0}» aprova: {1} ({2}).|« {0} » adopte : {1} ({2}).|„{0}“ beschließt: {1} ({2}).
«{0}» rechaza: {1} ({2}).|“{0}” rejects: {1} ({2}).|«{0}» rejeita: {1} ({2}).|« {0} » rejette : {1} ({2}).|„{0}“ lehnt ab: {1} ({2}).
«{0}» rechaza tu entrada ({1}).|“{0}” rejects your entry ({1}).|«{0}» rejeita a tua entrada ({1}).|« {0} » refuse ton entrée ({1}).|„{0}“ lehnt deinen Beitritt ab ({1}).
«{0}» sube al nivel {1}.|“{0}” rises to level {1}.|«{0}» sobe ao nível {1}.|« {0} » passe au niveau {1}.|„{0}“ steigt auf Stufe {1}.
«{0}» alcanza el nivel {1}.|“{0}” reaches level {1}.|«{0}» atinge o nível {1}.|« {0} » atteint le niveau {1}.|„{0}“ erreicht Stufe {1}.
«{0}» bota una nave para la flota común: {1}.|“{0}” launches a ship for the common fleet: {1}.|«{0}» lança uma nave para a frota comum: {1}.|« {0} » lance un vaisseau pour la flotte commune : {1}.|„{0}“ stellt ein Schiff für die gemeinsame Flotte in Dienst: {1}.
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
Ver la batalla en 3D|Watch the battle in 3D|Ver a batalha em 3D|Voir la bataille en 3D|Schlacht in 3D ansehen
Estilo de las naves|Ship style|Estilo das naves|Style des vaisseaux|Schiffsstil
Batalla en 3D|3D battle|Batalha em 3D|Bataille en 3D|3D-Schlacht
Preparando la batalla…|Preparing the battle…|A preparar a batalha…|Préparation de la bataille…|Schlacht wird vorbereitet …
Elegir nave|Choose ship|Escolher nave|Choisir un vaisseau|Schiff wählen
Guerrero|Warrior|Guerreiro|Guerrier|Krieger
Anterior (←)|Previous (←)|Anterior (←)|Précédent (←)|Zurück (←)
Siguiente (→)|Next (→)|Seguinte (→)|Suivant (→)|Weiter (→)
Tecla C|C key|Tecla C|Touche C|Taste C
Cámara automática|Automatic camera|Câmara automática|Caméra automatique|Automatische Kamera
Destruida|Destroyed|Destruída|Détruit|Zerstört
Ataca: {0}|Attacking: {0}|Ataca: {0}|Attaque : {0}|Greift an: {0}
Pasando a la siguiente…|Switching to the next one…|A passar à seguinte…|Passage au suivant…|Weiter zum nächsten …
También puedes hacer clic en una nave. Arrastra para girar a su alrededor y usa la rueda para acercarte.|You can also click a ship. Drag to orbit around it and use the wheel to zoom in.|Também podes clicar numa nave. Arrasta para girar à volta dela e usa a roda para te aproximares.|Tu peux aussi cliquer sur un vaisseau. Fais glisser pour tourner autour et utilise la molette pour t’approcher.|Du kannst auch ein Schiff anklicken. Ziehen dreht die Kamera darum, das Mausrad zoomt.
Volver al informe|Back to the report|Voltar ao relatório|Retour au rapport|Zurück zum Bericht
Las flotas toman posiciones|The fleets take up positions|As frotas tomam posições|Les flottes prennent position|Die Flotten gehen in Stellung
Ronda {0} de {1}|Round {0} of {1}|Ronda {0} de {1}|Manche {0} sur {1}|Runde {0} von {1}
Se dibujan {0} de las {1} naves|Showing {0} of the {1} ships|São mostradas {0} das {1} naves|{0} vaisseaux affichés sur {1}|{0} von {1} Schiffen dargestellt
Fin de la batalla|End of the battle|Fim da batalha|Fin de la bataille|Ende der Schlacht
{0} nave perdida|{0} ship lost|{0} nave perdida|{0} vaisseau perdu|{0} Schiff verloren
{0} naves perdidas|{0} ships lost|{0} naves perdidas|{0} vaisseaux perdus|{0} Schiffe verloren
Sin bajas|No losses|Sem baixas|Aucune perte|Keine Verluste
Repetir|Replay|Repetir|Revoir|Wiederholen
Seguir|Resume|Continuar|Reprendre|Fortsetzen
Tu flota|Your fleet|A tua frota|Ta flotte|Deine Flotte
No se ha podido descargar el visor de batallas. Comprueba la conexión.|The battle viewer could not be downloaded. Check your connection.|Não foi possível descarregar o visualizador de batalhas. Verifica a ligação.|Impossible de télécharger la visionneuse de batailles. Vérifie ta connexion.|Der Schlachtbetrachter konnte nicht geladen werden. Prüfe deine Verbindung.
Este navegador no puede mostrar la batalla en 3D.|This browser cannot show the battle in 3D.|Este navegador não consegue mostrar a batalha em 3D.|Ce navigateur ne peut pas afficher la bataille en 3D.|Dieser Browser kann die Schlacht nicht in 3D anzeigen.
Informe de batalla · turno {0}|Battle report · turn {0}|Relatório de batalha · turno {0}|Rapport de bataille · tour {0}|Schlachtbericht · Runde {0}
Combate en {0}|Battle at {0}|Combate em {0}|Combat à {0}|Gefecht bei {0}
Tu flota ({0})|Your fleet ({0})|A tua frota ({0})|Ta flotte ({0})|Deine Flotte ({0})
Desarrollo ronda a ronda ({0} rondas)|Round by round ({0} rounds)|Ronda a ronda ({0} rondas)|Manche par manche ({0} manches)|Runde für Runde ({0} Runden)
Desarrollo ronda a ronda ({0} ronda)|Round by round ({0} round)|Ronda a ronda ({0} ronda)|Manche par manche ({0} manche)|Runde für Runde ({0} Runde)
Solo defensas planetarias.|Planetary defenses only.|Apenas defesas planetárias.|Défenses planétaires uniquement.|Nur planetare Verteidigung.
Pausa|Pause|Pausa|Pause|Pause
Ir a {0}|Go to {0}|Ir para {0}|Aller à {0}|Zu {0}
Bestias del Vacío|Void Beasts|Feras do Vazio|Bêtes du Vide|Leerenbestien
Crisis Galáctica|Galactic Crisis|Crise Galáctica|Crise galactique|Galaktische Krise
Vanguardia abisal|Abyssal Vanguard|Vanguarda abissal|Avant-garde abyssale|Abgrundvorhut
Leviatán del vacío|Void Leviathan|Leviatã do vazio|Léviathan du vide|Leerenleviathan
Corsario pirata|Pirate Corsair|Corsário pirata|Corsaire pirate|Piratenkorsar
Base pirata|Pirate base|Base pirata|Base pirate|Piratenbasis
Nexo de la Crisis|Crisis Nexus|Nexo da Crise|Nexus de la Crise|Krisennexus
Derrota|Defeat|Derrota|Défaite|Niederlage
· intacta|· intact|· intacta|· intact|· unversehrt
· intactas|· intact|· intactas|· intacts|· unversehrt
−{0} daño|−{0} damage|−{0} dano|−{0} dégâts|−{0} Schaden
−{0} daño ·|−{0} damage ·|−{0} dano ·|−{0} dégâts ·|−{0} Schaden ·
−{0} nave|−{0} ship|−{0} nave|−{0} vaisseau|−{0} Schiff
−{0} naves|−{0} ships|−{0} naves|−{0} vaisseaux|−{0} Schiffe
−{0} def.|−{0} def.|−{0} def.|−{0} déf.|−{0} Vert.
ataque {0} · Láser/Escudos|attack {0} · Laser/Shields|ataque {0} · Laser/Escudos|attaque {0} · Laser/Boucliers|Angriff {0} · Laser/Schilde
ataque {0} · Láser/Blindaje|attack {0} · Laser/Armor|ataque {0} · Laser/Blindagem|attaque {0} · Laser/Blindage|Angriff {0} · Laser/Panzerung
ataque {0} · Láser/Punto de defensa|attack {0} · Laser/Point defense|ataque {0} · Laser/Defesa de ponto|attaque {0} · Laser/Défense rapprochée|Angriff {0} · Laser/Punktverteidigung
ataque {0} · Misiles/Escudos|attack {0} · Missiles/Shields|ataque {0} · Mísseis/Escudos|attaque {0} · Missiles/Boucliers|Angriff {0} · Raketen/Schilde
ataque {0} · Misiles/Blindaje|attack {0} · Missiles/Armor|ataque {0} · Mísseis/Blindagem|attaque {0} · Missiles/Blindage|Angriff {0} · Raketen/Panzerung
ataque {0} · Misiles/Punto de defensa|attack {0} · Missiles/Point defense|ataque {0} · Mísseis/Defesa de ponto|attaque {0} · Missiles/Défense rapprochée|Angriff {0} · Raketen/Punktverteidigung
Cinética|Kinetic|Cinética|Cinétique|Kinetik
ataque {0} · Cinética/Escudos|attack {0} · Kinetic/Shields|ataque {0} · Cinética/Escudos|attaque {0} · Cinétique/Boucliers|Angriff {0} · Kinetik/Schilde
ataque {0} · Cinética/Blindaje|attack {0} · Kinetic/Armor|ataque {0} · Cinética/Blindagem|attaque {0} · Cinétique/Blindage|Angriff {0} · Kinetik/Panzerung
ataque {0} · Cinética/Punto de defensa|attack {0} · Kinetic/Point defense|ataque {0} · Cinética/Defesa de ponto|attaque {0} · Cinétique/Défense rapprochée|Angriff {0} · Kinetik/Punktverteidigung
ataque {0}|attack {0}|ataque {0}|attaque {0}|Angriff {0}
Flotas|Fleets|Frotas|Flottes|Flotten
Flotas ({0})|Fleets ({0})|Frotas ({0})|Flottes ({0})|Flotten ({0})
Gestor de flotas|Fleet manager|Gestor de frotas|Gestion des flottes|Flottenverwaltung
Gestor de flotas (tecla {0})|Fleet manager (key {0})|Gestor de frotas (tecla {0})|Gestion des flottes (touche {0})|Flottenverwaltung (Taste {0})
{0}.ª Flota|Fleet {0}|{0}.ª Frota|{0}e flotte|{0}. Flotte
+ Nueva flota|+ New fleet|+ Nova frota|+ Nouvelle flotte|+ Neue Flotte
Capacidad naval|Naval capacity|Capacidade naval|Capacité navale|Flottenkapazität
Mantenimiento|Upkeep|Manutenção|Entretien|Unterhalt
Solo pagan las naves que superan la capacidad naval, y las estaciones|Only ships above naval capacity, and stations, cost upkeep|Só pagam as naves acima da capacidade naval e as estações|Seuls les vaisseaux au-delà de la capacité navale, et les stations, coûtent|Nur Schiffe über der Flottenkapazität und Stationen kosten Unterhalt
Agrupa tus naves de guerra en flotas con nombre: se mueven juntas, puedes decidir qué naves debe tener cada una y reponer las bajas con un clic.|Group your warships into named fleets: they move together, you decide which ships each one should have, and you replace losses with one click.|Agrupa as tuas naves de guerra em frotas com nome: movem-se juntas, decides que naves deve ter cada uma e repões as baixas com um clique.|Regroupe tes vaisseaux de guerre en flottes nommées : elles se déplacent ensemble, tu choisis leur composition et remplaces les pertes d’un clic.|Fasse deine Kriegsschiffe zu benannten Flotten zusammen: Sie bewegen sich gemeinsam, du legst ihre Zusammensetzung fest und ersetzt Verluste mit einem Klick.
Naves sin flota|Ships without a fleet|Naves sem frota|Vaisseaux sans flotte|Schiffe ohne Flotte
Crear flota|Create fleet|Criar frota|Créer une flotte|Flotte bilden
Crear flota con {0} naves|Create fleet with {0} ships|Criar frota com {0} naves|Créer une flotte de {0} vaisseaux|Flotte mit {0} Schiffen bilden
Añadir a…|Add to…|Juntar a…|Ajouter à…|Hinzufügen zu …
Añadir a una flota|Add to a fleet|Juntar a uma frota|Ajouter à une flotte|Zu einer Flotte hinzufügen
Añadir uno|Add one|Adicionar um|Ajouter un|Eins hinzufügen
Quitar uno|Remove one|Retirar um|Retirer un|Eins entfernen
Sin naves|No ships|Sem naves|Aucun vaisseau|Keine Schiffe
En el espacio|In space|No espaço|Dans l’espace|Im All
{0} de camino|{0} on the way|{0} a caminho|{0} en route|{0} unterwegs
{0} en astilleros|{0} in shipyards|{0} em estaleiros|{0} en chantier|{0} in Werften
{0} lejos|{0} far away|{0} longe|{0} au loin|{0} entfernt
refuerzo automático|automatic reinforcement|reforço automático|renfort automatique|automatische Verstärkung
Naves que tiene y naves que quieres|Ships it has and ships you want|Naves que tem e naves que queres|Vaisseaux présents et vaisseaux voulus|Vorhandene und gewünschte Schiffe
Elige abajo qué naves quieres en esta flota.|Choose below which ships you want in this fleet.|Escolhe abaixo que naves queres nesta frota.|Choisis ci-dessous les vaisseaux de cette flotte.|Wähle unten, welche Schiffe diese Flotte haben soll.
Casco medio de la flota|Average fleet hull|Casco médio da frota|Coque moyenne de la flotte|Durchschnittliche Hülle der Flotte
Seleccionar|Select|Selecionar|Sélectionner|Auswählen
Reforzar +{0}|Reinforce +{0}|Reforçar +{0}|Renforcer +{0}|Verstärken +{0}
Reforzar todas +{0}|Reinforce all +{0}|Reforçar todas +{0}|Tout renforcer +{0}|Alle verstärken +{0}
Reparar en {0}|Repair at {0}|Reparar em {0}|Réparer à {0}|Reparieren bei {0}
Reagrupar|Regroup|Reagrupar|Regrouper|Sammeln
Astilleros llenos o sin el diseño: no se puede encargar lo que falta.|Shipyards full or missing the design: the missing ships cannot be ordered.|Estaleiros cheios ou sem o desenho: não se pode encomendar o que falta.|Chantiers pleins ou plan indisponible : impossible de commander ce qui manque.|Werften voll oder Entwurf fehlt: Fehlende Schiffe können nicht bestellt werden.
Necesitas un astillero para reforzar la flota.|You need a shipyard to reinforce the fleet.|Precisas de um estaleiro para reforçar a frota.|Il faut un chantier naval pour renforcer la flotte.|Du brauchst eine Werft, um die Flotte zu verstärken.
Dividir|Split|Dividir|Diviser|Teilen
Unir|Merge|Unir|Fusionner|Vereinen
Decide cuántas naves de cada clase quieres. Al reforzar, los astilleros construyen las que falten y se reúnen solas con la flota.|Decide how many ships of each class you want. When you reinforce, shipyards build the missing ones and they join the fleet on their own.|Decide quantas naves de cada classe queres. Ao reforçar, os estaleiros constroem as que faltam e elas juntam-se sozinhas à frota.|Décide combien de vaisseaux de chaque classe tu veux. En renforçant, les chantiers construisent ceux qui manquent et ils rejoignent seuls la flotte.|Lege fest, wie viele Schiffe jeder Klasse du willst. Beim Verstärken bauen die Werften die fehlenden, die sich selbst der Flotte anschließen.
Reforzar sola cada turno, si hay dinero|Reinforce automatically each turn, if there is money|Reforçar sozinha a cada turno, se houver dinheiro|Renforcer seule à chaque tour, s’il y a de l’argent|Jede Runde selbst verstärken, wenn Geld da ist
Elige las naves que se separan. Formarán una flota nueva en el mismo sitio.|Choose the ships that split off. They will form a new fleet in the same place.|Escolhe as naves que se separam. Formarão uma frota nova no mesmo lugar.|Choisis les vaisseaux qui se séparent. Ils formeront une nouvelle flotte au même endroit.|Wähle die Schiffe, die sich trennen. Sie bilden am selben Ort eine neue Flotte.
La otra flota viaja hasta esta y las dos quedan como una sola.|The other fleet travels to this one and both become one.|A outra frota viaja até esta e as duas ficam numa só.|L’autre flotte rejoint celle-ci et les deux n’en font plus qu’une.|Die andere Flotte reist hierher und beide werden zu einer.
Cambiar nombre|Rename|Mudar nome|Renommer|Umbenennen
Cancelar encargos|Cancel orders|Cancelar encomendas|Annuler les commandes|Aufträge abbrechen
Disolver|Disband|Dissolver|Dissoudre|Auflösen
Las naves siguen siendo tuyas, pero sin flota|You keep the ships, but without a fleet|As naves continuam tuas, mas sem frota|Tu gardes les vaisseaux, mais sans flotte|Die Schiffe bleiben dein, aber ohne Flotte
Nuevo nombre de la flota:|New fleet name:|Novo nome da frota:|Nouveau nom de la flotte :|Neuer Flottenname:
de camino a reunirse|on the way to join|a caminho para se juntar|en route pour rejoindre|unterwegs zur Flotte
Gestionar|Manage|Gerir|Gérer|Verwalten
Sacar de la flota|Remove from fleet|Retirar da frota|Retirer de la flotte|Aus der Flotte nehmen
Naves de varias flotas|Ships from several fleets|Naves de várias frotas|Vaisseaux de plusieurs flottes|Schiffe aus mehreren Flotten
Sin flota asignada|No fleet assigned|Sem frota atribuída|Aucune flotte assignée|Keiner Flotte zugeteilt
Juntar grupos ({0})|Join groups ({0})|Juntar grupos ({0})|Réunir les groupes ({0})|Gruppen vereinen ({0})
Junta en un solo grupo del mapa tus naves en órbita que no tienen flota|Joins your orbiting ships without a fleet into one map group|Junta num só grupo do mapa as tuas naves em órbita sem frota|Réunit en un seul groupe tes vaisseaux en orbite sans flotte|Fasst deine Schiffe im Orbit ohne Flotte zu einer Kartengruppe zusammen
{0}: flota destruida.|{0}: fleet destroyed.|{0}: frota destruída.|{0} : flotte détruite.|{0}: Flotte zerstört.
Flota destruida|Fleet destroyed|Frota destruída|Flotte détruite|Flotte zerstört
{0}: {1} nave perdida.|{0}: {1} ship lost.|{0}: {1} nave perdida.|{0} : {1} vaisseau perdu.|{0}: {1} Schiff verloren.
{0}: {1} naves perdidas.|{0}: {1} ships lost.|{0}: {1} naves perdidas.|{0} : {1} vaisseaux perdus.|{0}: {1} Schiffe verloren.
1 nave perdida|1 ship lost|1 nave perdida|1 vaisseau perdu|1 Schiff verloren
Refuerzos encargados: {0} nave.|Reinforcements ordered: {0} ship.|Reforços encomendados: {0} nave.|Renforts commandés : {0} vaisseau.|Verstärkung bestellt: {0} Schiff.
Refuerzos encargados: {0} naves.|Reinforcements ordered: {0} ships.|Reforços encomendados: {0} naves.|Renforts commandés : {0} vaisseaux.|Verstärkung bestellt: {0} Schiffe.
Refuerzos encargados: {0} naves para {1} flotas.|Reinforcements ordered: {0} ships for {1} fleets.|Reforços encomendados: {0} naves para {1} frotas.|Renforts commandés : {0} vaisseaux pour {1} flottes.|Verstärkung bestellt: {0} Schiffe für {1} Flotten.
Ciencia y doctrina táctica (tecla {0})|Science and tactical doctrine (key {0})|Ciência e doutrina tática (tecla {0})|Science et doctrine tactique (touche {0})|Wissenschaft und taktische Doktrin (Taste {0})
Diplomacia y Consejo Galáctico (tecla {0})|Diplomacy and Galactic Council (key {0})|Diplomacia e Conselho Galáctico (tecla {0})|Diplomatie et Conseil galactique (touche {0})|Diplomatie und Galaktischer Rat (Taste {0})
Diseñador de naves: plantillas de naves de guerra (tecla {0})|Ship designer: warship templates (key {0})|Desenhador de naves: modelos de naves de guerra (tecla {0})|Concepteur de vaisseaux : modèles de vaisseaux de guerre (touche {0})|Schiffsdesigner: Vorlagen für Kriegsschiffe (Taste {0})
Diario de situaciones y registro (tecla {0})|Situation log and record (key {0})|Diário de situações e registo (tecla {0})|Journal des situations et registre (touche {0})|Lagebericht und Protokoll (Taste {0})
Buscador galáctico (Ctrl+F)|Galactic search (Ctrl+F)|Pesquisa galáctica (Ctrl+F)|Recherche galactique (Ctrl+F)|Galaktische Suche (Strg+F)
{0} · {1}|{0} · {1}|{0} · {1}|{0} · {1}|{0} · {1}
Precursores|Precursors|Precursores|Précurseurs|Vorläufer
Precursores: {0}|Precursors: {0}|Precursores: {0}|Précurseurs : {0}|Vorläufer: {0}
Los Arquitectos|The Architects|Os Arquitetos|Les Architectes|Die Architekten
El Coro|The Choir|O Coro|Le Chœur|Der Chor
Los Jardineros|The Gardeners|Os Jardineiros|Les Jardiniers|Die Gärtner
Los Vigías|The Watchers|Os Vigias|Les Veilleurs|Die Wächter
Levantaron una ciudad que no sabía parar.|They raised a city that did not know how to stop.|Ergueram uma cidade que não sabia parar.|Ils ont bâti une ville qui ne savait pas s’arrêter.|Sie bauten eine Stadt, die nicht aufhören konnte.
Miles de millones de voces que decidieron ser una.|Billions of voices that chose to become one.|Milhares de milhões de vozes que decidiram ser uma.|Des milliards de voix qui ont choisi de n’en faire qu’une.|Milliarden Stimmen, die beschlossen, eine zu sein.
Sembraron la vida en la galaxia. También la podaban.|They sowed life across the galaxy. They pruned it, too.|Semearam a vida na galáxia. Também a podavam.|Ils ont semé la vie dans la galaxie. Ils la taillaient aussi.|Sie säten das Leben in der Galaxie. Sie beschnitten es auch.
Miraban hacia fuera. Un día algo les devolvió la mirada.|They looked outward. One day, something looked back.|Olhavam para fora. Um dia, algo devolveu-lhes o olhar.|Ils regardaient au-dehors. Un jour, quelque chose leur a rendu leur regard.|Sie blickten hinaus. Eines Tages blickte etwas zurück.
Una huella imposible|An impossible footprint|Uma pegada impossível|Une empreinte impossible|Eine unmögliche Spur
una huella imposible|an impossible footprint|uma pegada impossível|une empreinte impossible|eine unmögliche Spur
Los símbolos hablan|The symbols speak|Os símbolos falam|Les symboles parlent|Die Zeichen sprechen
los símbolos hablan|the symbols speak|os símbolos falam|les symboles parlent|die Zeichen sprechen
Lo que salió mal|What went wrong|O que correu mal|Ce qui a mal tourné|Was schiefging
lo que salió mal|what went wrong|o que correu mal|ce qui a mal tourné|was schiefging
El último mapa|The last map|O último mapa|La dernière carte|Die letzte Karte
el último mapa|the last map|o último mapa|la dernière carte|die letzte Karte
En {0} hay una escalera que baja once kilómetros. Los peldaños están hechos para piernas que ya no existen.|On {0} there is a staircase eleven kilometres deep. The steps were made for legs that no longer exist.|Em {0} há uma escada que desce onze quilómetros. Os degraus foram feitos para pernas que já não existem.|Sur {0}, un escalier descend sur onze kilomètres. Les marches sont faites pour des jambes qui n’existent plus.|Auf {0} führt eine Treppe elf Kilometer in die Tiefe. Die Stufen sind für Beine gemacht, die es nicht mehr gibt.
Los símbolos de {0} no son un texto, son un plano. Describe una ciudad sin bordes y una orden que se repite: sigue.|The symbols on {0} are not a text but a blueprint. It describes a city without edges and one order, repeated: go on.|Os símbolos de {0} não são um texto, são uma planta. Descreve uma cidade sem limites e uma ordem que se repete: continua.|Les symboles de {0} ne sont pas un texte mais un plan. Il décrit une ville sans bords et un ordre répété : continue.|Die Zeichen auf {0} sind kein Text, sondern ein Bauplan. Er beschreibt eine Stadt ohne Rand und einen Befehl, der sich wiederholt: weiter.
En {0} hay ciudades enteras sin una sola cama. Las máquinas siguieron construyendo cuando ya no quedaba nadie a quien alojar.|On {0} there are whole cities without a single bed. The machines kept building when there was no one left to house.|Em {0} há cidades inteiras sem uma única cama. As máquinas continuaram a construir quando já não restava ninguém para alojar.|Sur {0}, il y a des villes entières sans un seul lit. Les machines ont continué à bâtir quand il ne restait plus personne à loger.|Auf {0} stehen ganze Städte ohne ein einziges Bett. Die Maschinen bauten weiter, als niemand mehr da war, der dort wohnen konnte.
Una placa de {0} señala un punto de la carta estelar. Según el plano, allí la obra sigue en marcha.|A plate on {0} marks a point on the star chart. According to the blueprint, work there is still going on.|Uma placa de {0} assinala um ponto da carta estelar. Segundo a planta, ali a obra continua.|Une plaque de {0} indique un point de la carte stellaire. D’après le plan, le chantier y est toujours ouvert.|Eine Platte auf {0} markiert einen Punkt auf der Sternkarte. Laut Bauplan wird dort noch immer gebaut.
La ruina ocupa medio cielo de {0}. Entre las torres se mueven luces: aún hay grúas trabajando.|The ruin fills half the sky of {0}. Lights move among the towers: there are cranes still at work.|A ruína ocupa metade do céu de {0}. Entre as torres movem-se luzes: ainda há gruas a trabalhar.|La ruine occupe la moitié du ciel de {0}. Des lumières bougent entre les tours : des grues travaillent encore.|Die Ruine füllt den halben Himmel von {0}. Zwischen den Türmen bewegen sich Lichter: Dort arbeiten noch Kräne.
En el centro no hay trono ni tumba, solo la primera máquina. Sigue esperando a que alguien le diga qué construir.|At the centre there is no throne and no tomb, only the first machine. It is still waiting to be told what to build.|No centro não há trono nem túmulo, só a primeira máquina. Continua à espera de que alguém lhe diga o que construir.|Au centre, ni trône ni tombeau, seulement la première machine. Elle attend toujours qu’on lui dise quoi construire.|In der Mitte gibt es weder Thron noch Grab, nur die erste Maschine. Sie wartet noch immer darauf, dass ihr jemand sagt, was sie bauen soll.
Copias el plano. Te llevará siglos leerlo entero, pero los primeros capítulos bastan.|You copy the blueprint. Reading all of it will take centuries, but the first chapters are enough.|Copias a planta. Levarás séculos a lê-la toda, mas os primeiros capítulos bastam.|Tu copies le plan. Il faudra des siècles pour tout lire, mais les premiers chapitres suffisent.|Du kopierst den Bauplan. Ihn ganz zu lesen wird Jahrhunderte dauern, aber die ersten Kapitel genügen.
El Desmontaje|The Unmaking|A Desmontagem|Le Démontage|Der Rückbau
Desmonta un sistema enemigo: sus planetas pierden todas las defensas y la mitad de las fábricas, y tú ganas mineral.|Takes an enemy system apart: its planets lose all defenses and half their factories, and you gain ore.|Desmonta um sistema inimigo: os seus planetas perdem todas as defesas e metade das fábricas, e tu ganhas minério.|Démonte un système ennemi : ses planètes perdent toutes leurs défenses et la moitié de leurs usines, et tu gagnes du minerai.|Zerlegt ein feindliches System: Seine Planeten verlieren alle Verteidigungen und die Hälfte der Fabriken, und du erhältst Erz.
La máquina aprende una palabra nueva: deshacer.|The machine learns a new word: undo.|A máquina aprende uma palavra nova: desfazer.|La machine apprend un mot nouveau : défaire.|Die Maschine lernt ein neues Wort: auflösen.
El viento de {0} atraviesa miles de columnas huecas y suena como una voz. Tus técnicos se sorprenden tarareándola.|The wind on {0} blows through thousands of hollow columns and sounds like a voice. Your technicians catch themselves humming it.|O vento de {0} atravessa milhares de colunas ocas e soa como uma voz. Os teus técnicos dão por si a cantarolá-la.|Le vent de {0} traverse des milliers de colonnes creuses et sonne comme une voix. Tes techniciens se surprennent à la fredonner.|Der Wind auf {0} streicht durch Tausende hohler Säulen und klingt wie eine Stimme. Deine Techniker ertappen sich dabei, sie zu summen.
Las columnas de {0} son una partitura. Cada nota era una persona que aceptó unirse a las demás.|The columns on {0} are a score. Each note was a person who agreed to join the others.|As colunas de {0} são uma partitura. Cada nota era uma pessoa que aceitou juntar-se às outras.|Les colonnes de {0} sont une partition. Chaque note était une personne qui a accepté de rejoindre les autres.|Die Säulen auf {0} sind eine Partitur. Jede Note war ein Mensch, der sich den anderen angeschlossen hat.
En {0} nadie huyó ni luchó. Se sentaron todos a la vez y dejaron de hablar por separado.|On {0} no one fled and no one fought. They all sat down at once and stopped speaking separately.|Em {0} ninguém fugiu nem lutou. Sentaram-se todos ao mesmo tempo e deixaram de falar em separado.|Sur {0}, personne n’a fui ni combattu. Tous se sont assis en même temps et ont cessé de parler séparément.|Auf {0} floh niemand und niemand kämpfte. Alle setzten sich zugleich hin und hörten auf, einzeln zu sprechen.
La última nota de {0} no se apaga, porque llega de otra parte. Ya sabes de dónde.|The last note on {0} never fades, because it comes from somewhere else. Now you know where.|A última nota de {0} não se apaga, porque vem de outro lugar. Já sabes de onde.|La dernière note de {0} ne s’éteint pas, car elle vient d’ailleurs. Tu sais maintenant d’où.|Die letzte Note auf {0} verklingt nicht, denn sie kommt von woanders. Jetzt weißt du, woher.
Las columnas de la ruina de {0} son más altas que una atmósfera. Cantan, y las radios de tus naves cantan con ellas.|The columns of the ruin at {0} are taller than an atmosphere. They sing, and your ships’ radios sing with them.|As colunas da ruína de {0} são mais altas do que uma atmosfera. Cantam, e os rádios das tuas naves cantam com elas.|Les colonnes de la ruine de {0} sont plus hautes qu’une atmosphère. Elles chantent, et les radios de tes vaisseaux chantent avec elles.|Die Säulen der Ruine bei {0} sind höher als eine Atmosphäre. Sie singen, und die Funkgeräte deiner Schiffe singen mit.
El Coro sigue ahí dentro, despierto. No pide nada. Solo deja un silencio en la melodía, del tamaño exacto de tu voz.|The Choir is still in there, awake. It asks for nothing. It only leaves a silence in the melody, exactly the size of your voice.|O Coro continua lá dentro, acordado. Não pede nada. Só deixa um silêncio na melodia, do tamanho exato da tua voz.|Le Chœur est toujours là, éveillé. Il ne demande rien. Il laisse seulement dans la mélodie un silence, exactement à la taille de ta voix.|Der Chor ist noch dort drinnen, wach. Er bittet um nichts. Er lässt nur eine Stille in der Melodie, genau so groß wie deine Stimme.
Escuchas sin responder. Tu pueblo aprende a ponerse de acuerdo un poco antes.|You listen without answering. Your people learn to agree a little sooner.|Escutas sem responder. O teu povo aprende a pôr-se de acordo um pouco mais cedo.|Tu écoutes sans répondre. Ton peuple apprend à s’accorder un peu plus vite.|Du hörst zu, ohne zu antworten. Dein Volk lernt, sich etwas früher zu einigen.
La Nota Única|The Single Note|A Nota Única|La Note unique|Die Eine Note
Hace cantar a un sistema enemigo: sus planetas quedan en disturbios 8 turnos y su guarnición baja un 60 %.|Makes an enemy system sing: its planets riot for 8 turns and their garrisons drop by 60%.|Faz cantar um sistema inimigo: os seus planetas ficam em distúrbios 8 turnos e a guarnição baixa 60 %.|Fait chanter un système ennemi : ses planètes sont en émeute 8 tours et leurs garnisons baissent de 60 %.|Bringt ein feindliches System zum Singen: Auf seinen Planeten herrschen 8 Runden Unruhen, und ihre Garnisonen sinken um 60 %.
Aprendes la nota que hace callar a todas las demás.|You learn the note that silences all the others.|Aprendes a nota que faz calar todas as outras.|Tu apprends la note qui fait taire toutes les autres.|Du lernst die Note, die alle anderen verstummen lässt.
En {0} crece un bosque en hileras perfectas. Alguien lo plantó hace cuatro millones de años y algo lo sigue regando.|On {0} a forest grows in perfect rows. Someone planted it four million years ago, and something still waters it.|Em {0} cresce um bosque em filas perfeitas. Alguém o plantou há quatro milhões de anos e algo continua a regá-lo.|Sur {0} pousse une forêt en rangées parfaites. Quelqu’un l’a plantée il y a quatre millions d’années, et quelque chose l’arrose encore.|Auf {0} wächst ein Wald in perfekten Reihen. Jemand hat ihn vor vier Millionen Jahren gepflanzt, und etwas gießt ihn noch immer.
Los símbolos de {0} son un catálogo de semillas. Entre ellas reconoces la de tu propia especie.|The symbols on {0} are a seed catalogue. Among them you recognise your own species.|Os símbolos de {0} são um catálogo de sementes. Entre elas reconheces a da tua própria espécie.|Les symboles de {0} sont un catalogue de graines. Parmi elles, tu reconnais celle de ta propre espèce.|Die Zeichen auf {0} sind ein Samenkatalog. Darunter erkennst du den deiner eigenen Spezies.
En {0} hay campos enteros arrancados de raíz. Los Jardineros también podaban, y en algunas ramas había ciudades.|On {0} whole fields were torn up by the roots. The Gardeners also pruned, and some of the branches held cities.|Em {0} há campos inteiros arrancados pela raiz. Os Jardineiros também podavam, e nalguns ramos havia cidades.|Sur {0}, des champs entiers ont été arrachés. Les Jardiniers taillaient aussi, et certaines branches portaient des villes.|Auf {0} wurden ganze Felder samt Wurzeln ausgerissen. Die Gärtner beschnitten auch, und auf manchen Ästen standen Städte.
Una semilla de {0} se abre en tus manos y dibuja un mapa. El primer invernadero sigue cerrado por dentro.|A seed from {0} opens in your hands and draws a map. The first greenhouse is still locked from the inside.|Uma semente de {0} abre-se nas tuas mãos e desenha um mapa. A primeira estufa continua fechada por dentro.|Une graine de {0} s’ouvre dans tes mains et dessine une carte. La première serre est toujours fermée de l’intérieur.|Ein Samen von {0} öffnet sich in deinen Händen und zeichnet eine Karte. Das erste Gewächshaus ist noch von innen verschlossen.
Los anillos de la ruina de {0} guardan selvas enteras bajo el cristal. Desde fuera se ve llover.|The rings of the ruin at {0} hold whole jungles under glass. From outside you can see the rain.|Os anéis da ruína de {0} guardam selvas inteiras sob o vidro. De fora vê-se chover.|Les anneaux de la ruine de {0} abritent des jungles entières sous verre. De l’extérieur, on voit pleuvoir.|Die Ringe der Ruine bei {0} bergen ganze Dschungel unter Glas. Von außen sieht man es regnen.
La última sala tiene dos estantes: uno con todo lo que sembraron y otro con todo lo que arrancaron. En los dos queda sitio.|The last room has two shelves: one with everything they sowed, one with everything they uprooted. There is room left on both.|A última sala tem duas prateleiras: uma com tudo o que semearam e outra com tudo o que arrancaram. Nas duas há lugar.|La dernière salle a deux étagères : l’une avec tout ce qu’ils ont semé, l’autre avec tout ce qu’ils ont arraché. Il reste de la place sur les deux.|Im letzten Raum stehen zwei Regale: eines mit allem, was sie säten, eines mit allem, was sie ausrissen. In beiden ist noch Platz.
Te llevas esquejes del primer estante. En una generación, tus mundos huelen distinto.|You take cuttings from the first shelf. Within a generation, your worlds smell different.|Levas estacas da primeira prateleira. Numa geração, os teus mundos cheiram de outra forma.|Tu emportes des boutures de la première étagère. En une génération, tes mondes ont une autre odeur.|Du nimmst Stecklinge aus dem ersten Regal mit. Nach einer Generation riechen deine Welten anders.
La Poda|The Pruning|A Poda|La Taille|Der Schnitt
Marchita un sistema enemigo: sus planetas pierden el 35 % de la población.|Withers an enemy system: its planets lose 35% of their population.|Faz murchar um sistema inimigo: os seus planetas perdem 35 % da população.|Flétrit un système ennemi : ses planètes perdent 35 % de leur population.|Lässt ein feindliches System welken: Seine Planeten verlieren 35 % der Bevölkerung.
Abres el segundo estante. Las tijeras siguen afiladas.|You open the second shelf. The shears are still sharp.|Abres a segunda prateleira. As tesouras continuam afiadas.|Tu ouvres la seconde étagère. Les cisailles coupent encore.|Du öffnest das zweite Regal. Die Scheren sind noch scharf.
En {0} hay un ojo de piedra de veinte kilómetros. Mira hacia fuera de la galaxia y todavía enfoca.|On {0} there is a stone eye twenty kilometres wide. It looks out of the galaxy, and it still focuses.|Em {0} há um olho de pedra de vinte quilómetros. Olha para fora da galáxia e ainda foca.|Sur {0}, il y a un œil de pierre de vingt kilomètres. Il regarde hors de la galaxie et fait encore la mise au point.|Auf {0} liegt ein zwanzig Kilometer großes Auge aus Stein. Es blickt aus der Galaxie hinaus und stellt noch immer scharf.
Los símbolos de {0} son un parte de guardia. Durante nueve mil años se repite la misma línea: sin novedad.|The symbols on {0} are a watch log. For nine thousand years the same line repeats: nothing to report.|Os símbolos de {0} são um registo de guarda. Durante nove mil anos repete-se a mesma linha: sem novidade.|Les symboles de {0} sont un journal de garde. Pendant neuf mille ans, la même ligne se répète : rien à signaler.|Die Zeichen auf {0} sind ein Wachbuch. Neuntausend Jahre lang wiederholt sich dieselbe Zeile: keine Vorkommnisse.
El último parte de {0} es distinto. Vieron algo, apagaron todas las luces y esperaron que no los hubiera visto.|The last log on {0} is different. They saw something, turned off every light and hoped it had not seen them.|O último registo de {0} é diferente. Viram algo, apagaram todas as luzes e esperaram que não os tivesse visto.|Le dernier rapport de {0} est différent. Ils ont vu quelque chose, éteint toutes les lumières et espéré ne pas avoir été vus.|Der letzte Eintrag auf {0} ist anders. Sie sahen etwas, löschten alle Lichter und hofften, dass es sie nicht gesehen hatte.
El ojo de {0} gira por primera vez y señala una estrella. Allí está la torre de guardia, y sigue encendida.|The eye on {0} turns for the first time and points at a star. The watchtower is there, and it is still lit.|O olho de {0} gira pela primeira vez e aponta para uma estrela. Ali está a torre de vigia, e continua acesa.|L’œil de {0} tourne pour la première fois et désigne une étoile. La tour de garde est là, et elle est encore allumée.|Das Auge auf {0} dreht sich zum ersten Mal und zeigt auf einen Stern. Dort steht der Wachturm, und er leuchtet noch.
La torre de {0} es una lente del tamaño de una luna. Gira despacio hasta encontrarte y se detiene.|The tower at {0} is a lens the size of a moon. It turns slowly until it finds you, and stops.|A torre de {0} é uma lente do tamanho de uma lua. Gira devagar até te encontrar e para.|La tour de {0} est une lentille grande comme une lune. Elle tourne lentement jusqu’à te trouver, puis s’arrête.|Der Turm bei {0} ist eine Linse, so groß wie ein Mond. Er dreht sich langsam, bis er dich findet, und hält an.
En la sala de guardia hay una silla vacía y un cuaderno abierto. La última página lleva la fecha de hoy.|In the watch room there is an empty chair and an open notebook. The last page bears today’s date.|Na sala de vigia há uma cadeira vazia e um caderno aberto. A última página tem a data de hoje.|Dans la salle de garde, il y a une chaise vide et un cahier ouvert. La dernière page porte la date d’aujourd’hui.|In der Wachstube stehen ein leerer Stuhl und ein offenes Heft. Die letzte Seite trägt das heutige Datum.
Alguien tuyo ocupa la silla. Desde allí se ve todo, y se duerme peor.|One of yours takes the chair. You can see everything from there, and you sleep worse.|Alguém dos teus ocupa a cadeira. Dali vê-se tudo, e dorme-se pior.|L’un des tiens prend place sur la chaise. De là, on voit tout, et on dort moins bien.|Jemand von euch setzt sich auf den Stuhl. Von dort sieht man alles und schläft schlechter.
La Mirada|The Gaze|O Olhar|Le Regard|Der Blick
Quema un sistema enemigo: sus naves pierden el 60 % del casco y sus planetas, tres cuartas partes de las defensas.|Burns an enemy system: its ships lose 60% of their hull and its planets three quarters of their defenses.|Queima um sistema inimigo: as suas naves perdem 60 % do casco e os seus planetas, três quartos das defesas.|Brûle un système ennemi : ses vaisseaux perdent 60 % de leur coque et ses planètes les trois quarts de leurs défenses.|Verbrennt ein feindliches System: Seine Schiffe verlieren 60 % der Hülle und seine Planeten drei Viertel der Verteidigungen.
La lente deja de mirar y empieza a arder.|The lens stops watching and starts to burn.|A lente deixa de olhar e começa a arder.|La lentille cesse de regarder et se met à brûler.|Die Linse hört auf zu schauen und beginnt zu brennen.
Enviar a los lingüistas|Send the linguists|Enviar os linguistas|Envoyer les linguistes|Die Linguisten schicken
Traducen una sola palabra. Es un verbo.|They translate a single word. It is a verb.|Traduzem uma única palavra. É um verbo.|Ils traduisent un seul mot. C’est un verbe.|Sie übersetzen ein einziges Wort. Es ist ein Verb.
Vender las imágenes|Sell the images|Vender as imagens|Vendre les images|Die Bilder verkaufen
La cola da la vuelta al museo.|The queue goes all the way around the museum.|A fila dá a volta ao museu.|La file fait le tour du musée.|Die Schlange reicht um das ganze Museum.
Publicar la traducción|Publish the translation|Publicar a tradução|Publier la traduction|Die Übersetzung veröffentlichen
En toda la galaxia se habla de lo mismo.|The whole galaxy is talking about the same thing.|Em toda a galáxia se fala do mesmo.|Toute la galaxie parle de la même chose.|Die ganze Galaxie redet über dasselbe.
Guardarla bajo llave|Lock it away|Guardá-la a sete chaves|La garder sous clé|Sie wegschließen
Solo la conocen doce personas. De momento.|Only twelve people know it. For now.|Só doze pessoas a conhecem. Por enquanto.|Douze personnes seulement la connaissent. Pour l’instant.|Nur zwölf Personen kennen sie. Vorerst.
Contar toda la verdad|Tell the whole truth|Contar toda a verdade|Dire toute la vérité|Die ganze Wahrheit sagen
Esa noche nadie apaga la luz.|That night no one turns off the light.|Nessa noite ninguém apaga a luz.|Cette nuit-là, personne n’éteint la lumière.|In dieser Nacht löscht niemand das Licht.
Quitar las últimas páginas|Remove the last pages|Retirar as últimas páginas|Retirer les dernières pages|Die letzten Seiten entfernen
El informe oficial tiene once páginas. El original tenía doce.|The official report has eleven pages. The original had twelve.|O relatório oficial tem onze páginas. O original tinha doze.|Le rapport officiel compte onze pages. L’original en avait douze.|Der offizielle Bericht hat elf Seiten. Das Original hatte zwölf.
Compartir el mapa|Share the map|Partilhar o mapa|Partager la carte|Die Karte teilen
Nadie va solo a un sitio así.|No one goes to a place like that alone.|Ninguém vai sozinho a um sítio assim.|Personne ne va seul dans un endroit pareil.|An so einen Ort geht niemand allein.
Borrar las coordenadas|Erase the coordinates|Apagar as coordenadas|Effacer les coordonnées|Die Koordinaten löschen
Ya solo quedan en tu cabeza y en una nave.|Now they exist only in your head and in one ship.|Agora só existem na tua cabeça e numa nave.|Elles n’existent plus que dans ta tête et dans un vaisseau.|Jetzt gibt es sie nur noch in deinem Kopf und in einem Schiff.
Plano Infinito|Endless Blueprint|Planta Infinita|Plan infini|Endloser Bauplan
+20 % fábricas y −10 % coste de naves.|+20% factories and −10% ship cost.|+20 % fábricas e −10 % custo de naves.|+20 % usines et −10 % coût des vaisseaux.|+20 % Fabriken und −10 % Schiffskosten.
Voz del Coro|Voice of the Choir|Voz do Coro|Voix du Chœur|Stimme des Chors
+8 de estabilidad y +4 cohesión/turno.|+8 stability and +4 cohesion/turn.|+8 de estabilidade e +4 coesão/turno.|+8 de stabilité et +4 cohésion/tour.|+8 Stabilität und +4 Zusammenhalt/Runde.
Primer Semillero|First Seedbed|Primeiro Viveiro|Première Pépinière|Erstes Saatbeet
+20 % crecimiento y +10 % población máxima.|+20% growth and +10% maximum population.|+20 % crescimento e +10 % população máxima.|+20 % croissance et +10 % population maximale.|+20 % Wachstum und +10 % Höchstbevölkerung.
Ojo de los Vigías|Eye of the Watchers|Olho dos Vigias|Œil des Veilleurs|Auge der Wächter
+40 % sensores y +25 % defensas planetarias.|+40% sensors and +25% planetary defenses.|+40 % sensores e +25 % defesas planetárias.|+40 % capteurs et +25 % défenses planétaires.|+40 % Sensoren und +25 % planetare Verteidigung.
Sello de la Ruina|Seal of the Ruin|Selo da Ruína|Sceau de la Ruine|Siegel der Ruine
+6 de estabilidad. La Crisis Galáctica llega con menos naves y las repone más despacio.|+6 stability. The Galactic Crisis arrives with fewer ships and replaces them more slowly.|+6 de estabilidade. A Crise Galáctica chega com menos naves e repõe-nas mais devagar.|+6 de stabilité. La Crise galactique arrive avec moins de vaisseaux et les remplace plus lentement.|+6 Stabilität. Die Galaktische Krise kommt mit weniger Schiffen und ersetzt sie langsamer.
Hallazgo precursor en {0}: {1}.|Precursor find on {0}: {1}.|Achado precursor em {0}: {1}.|Découverte des précurseurs sur {0} : {1}.|Vorläuferfund auf {0}: {1}.
Los símbolos de {0} apuntan a {1}: envía una nave.|The symbols of {0} point to {1}: send a ship.|Os símbolos de {0} apontam para {1}: envia uma nave.|Les symboles de {0} désignent {1} : envoie un vaisseau.|Die Zeichen von {0} weisen auf {1}: Schick ein Schiff.
Pista precursora|Precursor clue|Pista precursora|Indice des précurseurs|Vorläuferspur
La ruina precursora|The precursor ruin|A ruína precursora|La ruine des précurseurs|Die Ruine der Vorläufer
Ruina precursora|Precursor ruin|Ruína precursora|Ruine des précurseurs|Vorläuferruine
Aparece la ruina de {0} en {1}.|The ruin of {0} appears at {1}.|Aparece a ruína de {0} em {1}.|La ruine de {0} apparaît à {1}.|Die Ruine von {0} erscheint bei {1}.
Localizas la ruina de los precursores en {0}.|You locate the precursor ruin at {0}.|Localizas a ruína dos precursores em {0}.|Tu localises la ruine des précurseurs à {0}.|Du findest die Ruine der Vorläufer bei {0}.
La expedición de {0} espera: hace falta una nave en órbita.|The expedition at {0} is waiting: it needs a ship in orbit.|A expedição de {0} espera: é preciso uma nave em órbita.|L’expédition de {0} attend : il faut un vaisseau en orbite.|Die Expedition bei {0} wartet: Es braucht ein Schiff im Orbit.
La expedición entra en la ruina de {0}.|The expedition enters the ruin at {0}.|A expedição entra na ruína de {0}.|L’expédition entre dans la ruine de {0}.|Die Expedition betritt die Ruine bei {0}.
Compartisteis la ruina precursora|You shared the precursor ruin|Partilharam a ruína precursora|Vous avez partagé la ruine des précurseurs|Ihr habt die Vorläuferruine geteilt
Convertiste la ruina en un arma|You turned the ruin into a weapon|Transformaste a ruína numa arma|Tu as fait de la ruine une arme|Du hast die Ruine zur Waffe gemacht
Estudias la ruina de los precursores: {0}.|You study the precursor ruin: {0}.|Estudas a ruína dos precursores: {0}.|Tu étudies la ruine des précurseurs : {0}.|Du erforschst die Ruine der Vorläufer: {0}.
Conviertes la ruina de los precursores en un arma: {0}.|You turn the precursor ruin into a weapon: {0}.|Transformas a ruína dos precursores numa arma: {0}.|Tu fais de la ruine des précurseurs une arme : {0}.|Du machst die Ruine der Vorläufer zur Waffe: {0}.
Sellas la ruina de los precursores para siempre.|You seal the precursor ruin forever.|Selas a ruína dos precursores para sempre.|Tu scelles à jamais la ruine des précurseurs.|Du versiegelst die Ruine der Vorläufer für immer.
La puerta se cierra sin ruido. Los símbolos se apagan uno a uno, como si dieran las gracias.|The door closes without a sound. The symbols go dark one by one, as if giving thanks.|A porta fecha-se sem ruído. Os símbolos apagam-se um a um, como se agradecessem.|La porte se ferme sans bruit. Les symboles s’éteignent un à un, comme pour remercier.|Die Tür schließt sich lautlos. Die Zeichen erlöschen eins nach dem anderen, als würden sie danken.
No tienes el arma|You do not have the weapon|Não tens a arma|Tu n’as pas l’arme|Du hast die Waffe nicht
Lista en {0} t|Ready in {0} t|Pronta em {0} t|Prête dans {0} t|Bereit in {0} R
{0} alcanza el sistema {1}.|{0} strikes the {1} system.|{0} atinge o sistema {1}.|{0} frappe le système {1}.|{0} trifft das System {1}.
Usas el arma de los precursores contra {0}.|You use the precursor weapon against {0}.|Usas a arma dos precursores contra {0}.|Tu utilises l’arme des précurseurs contre {0}.|Du setzt die Waffe der Vorläufer gegen {0} ein.
Enviar la expedición|Send the expedition|Enviar a expedição|Envoyer l’expédition|Die Expedition schicken
{0} turnos con una nave en órbita|{0} turns with a ship in orbit|{0} turnos com uma nave em órbita|{0} tours avec un vaisseau en orbite|{0} Runden mit einem Schiff im Orbit
Se encienden los focos. La puerta era lo de menos.|The floodlights come on. The door was the easy part.|Acendem-se os focos. A porta era o menos.|Les projecteurs s’allument. La porte, ce n’était rien.|Die Scheinwerfer gehen an. Die Tür war das geringste Problem.
Hace falta una nave en órbita.|You need a ship in orbit.|É preciso uma nave em órbita.|Il faut un vaisseau en orbite.|Es braucht ein Schiff im Orbit.
Esperar en órbita|Wait in orbit|Esperar em órbita|Attendre en orbite|Im Orbit warten
Podrás enviarla cuando quieras desde el Diario|You can send it whenever you like from the Journal|Poderás enviá-la quando quiseres a partir do Diário|Tu pourras l’envoyer quand tu veux depuis le Journal|Du kannst sie jederzeit über das Tagebuch schicken
La ruina ha esperado millones de años. Puede esperar un poco más.|The ruin has waited millions of years. It can wait a little longer.|A ruína esperou milhões de anos. Pode esperar mais um pouco.|La ruine attend depuis des millions d’années. Elle peut attendre encore un peu.|Die Ruine hat Millionen Jahre gewartet. Sie kann noch etwas länger warten.
Dos copias del mismo mapa|Two copies of the same map|Duas cópias do mesmo mapa|Deux copies de la même carte|Zwei Kopien derselben Karte
{0} ha llegado a la misma conclusión que tú. Proponen entrar juntos, y no suena del todo a pregunta.|{0} reached the same conclusion as you. They propose going in together, and it does not quite sound like a question.|{0} chegou à mesma conclusão que tu. Propõem entrar juntos, e não soa bem a pergunta.|{0} est arrivé à la même conclusion que toi. Ils proposent d’entrer ensemble, et cela ne ressemble pas tout à fait à une question.|{0} ist zum selben Schluss gekommen wie du. Man schlägt vor, gemeinsam hineinzugehen, und es klingt nicht ganz wie eine Frage.
Entrar juntos|Go in together|Entrar juntos|Entrer ensemble|Gemeinsam hineingehen
si estudiáis la ruina, también ganarán una reliquia|if you study the ruin, they will also gain a relic|se estudarem a ruína, também ganharão uma relíquia|si vous étudiez la ruine, ils gagneront aussi une relique|wenn ihr die Ruine erforscht, erhalten auch sie ein Relikt
Sus científicos traen linternas mejores que las tuyas.|Their scientists bring better torches than yours.|Os cientistas deles trazem lanternas melhores do que as tuas.|Leurs scientifiques apportent de meilleures lampes que les tiennes.|Ihre Wissenschaftler bringen bessere Lampen mit als deine.
Comprar su silencio|Buy their silence|Comprar o silêncio deles|Acheter leur silence|Ihr Schweigen kaufen
El mapa se pierde en un archivo. El archivo también.|The map gets lost in an archive. So does the archive.|O mapa perde-se num arquivo. O arquivo também.|La carte se perd dans des archives. Les archives aussi.|Die Karte geht in einem Archiv verloren. Das Archiv auch.
«¿Qué ruina?», respondes. Nadie se ríe.|“What ruin?” you reply. No one laughs.|«Que ruína?», respondes. Ninguém se ri.|« Quelle ruine ? », réponds-tu. Personne ne rit.|„Welche Ruine?“, antwortest du. Niemand lacht.
El corazón de la ruina|The heart of the ruin|O coração da ruína|Le cœur de la ruine|Das Herz der Ruine
Estudiarla|Study it|Estudá-la|L’étudier|Sie erforschen
Convertirla en arma|Turn it into a weapon|Transformá-la em arma|En faire une arme|Sie zur Waffe machen
Sellarla para siempre|Seal it forever|Selá-la para sempre|La sceller à jamais|Sie für immer versiegeln
Reliquia|Relic|Relíquia|Relique|Relikt
todos desconfiarán de ti|everyone will distrust you|todos desconfiarão de ti|tous se méfieront de toi|alle werden dir misstrauen
Clic: abrir su historia|Click: open its story|Clique: abrir a sua história|Clic : ouvrir son histoire|Klick: ihre Geschichte öffnen
Hay un hallazgo esperando tu respuesta.|A find is waiting for your answer.|Há um achado à espera da tua resposta.|Une découverte attend ta réponse.|Ein Fund wartet auf deine Antwort.
Explora mundos sin visitar o excava ruinas antiguas. La primera pista puede estar en cualquiera.|Explore unvisited worlds or excavate ancient ruins. The first clue could be on any of them.|Explora mundos por visitar ou escava ruínas antigas. A primeira pista pode estar em qualquer um.|Explore des mondes non visités ou fouille des ruines anciennes. Le premier indice peut être sur n’importe lequel.|Erkunde unbesuchte Welten oder grabe alte Ruinen aus. Die erste Spur kann überall liegen.
Descifrando los símbolos: {0} t|Deciphering the symbols: {0} t|A decifrar os símbolos: {0} t|Déchiffrage des symboles : {0} t|Zeichen werden entziffert: {0} R
Envía una nave a {0}: allí hay otra pista.|Send a ship to {0}: there is another clue there.|Envia uma nave a {0}: há ali outra pista.|Envoie un vaisseau vers {0} : il y a là un autre indice.|Schick ein Schiff nach {0}: Dort gibt es eine weitere Spur.
Situando la ruina en el mapa: {0} t|Placing the ruin on the map: {0} t|A situar a ruína no mapa: {0} t|Localisation de la ruine sur la carte : {0} t|Ruine wird auf der Karte verortet: {0} R
La expedición espera: vuelve a poner una nave en órbita.|The expedition is waiting: put a ship back in orbit.|A expedição espera: volta a pôr uma nave em órbita.|L’expédition attend : remets un vaisseau en orbite.|Die Expedition wartet: Bring wieder ein Schiff in den Orbit.
La expedición sale en {0} t. No retires la nave de la órbita.|The expedition comes out in {0} t. Keep the ship in orbit.|A expedição sai em {0} t. Não retires a nave da órbita.|L’expédition ressort dans {0} t. Ne retire pas le vaisseau de l’orbite.|Die Expedition kommt in {0} R zurück. Lass das Schiff im Orbit.
Tu nave está en órbita. La expedición cuesta {0} créditos.|Your ship is in orbit. The expedition costs {0} credits.|A tua nave está em órbita. A expedição custa {0} créditos.|Ton vaisseau est en orbite. L’expédition coûte {0} crédits.|Dein Schiff ist im Orbit. Die Expedition kostet {0} Credits.
Envía una nave a {0}, donde está la ruina.|Send a ship to {0}, where the ruin is.|Envia uma nave a {0}, onde está a ruína.|Envoie un vaisseau vers {0}, où se trouve la ruine.|Schick ein Schiff nach {0}, wo die Ruine liegt.
No disponible en esta partida.|Not available in this game.|Não disponível nesta partida.|Indisponible dans cette partie.|In dieser Partie nicht verfügbar.
Alguien estuvo aquí antes|Someone was here before|Alguém esteve aqui antes|Quelqu’un était là avant|Jemand war vorher hier
Las ruinas más antiguas de la galaxia no son de ninguna especie conocida.|The oldest ruins in the galaxy belong to no known species.|As ruínas mais antigas da galáxia não são de nenhuma espécie conhecida.|Les plus anciennes ruines de la galaxie n’appartiennent à aucune espèce connue.|Die ältesten Ruinen der Galaxie gehören zu keiner bekannten Spezies.
Siguiente paso|Next step|Próximo passo|Prochaine étape|Nächster Schritt
Ruina estudiada|Ruin studied|Ruína estudada|Ruine étudiée|Ruine erforscht
Ruina sellada|Ruin sealed|Ruína selada|Ruine scellée|Ruine versiegelt
Arma lista|Weapon ready|Arma pronta|Arme prête|Waffe bereit
Cada uso cuesta {0} de cohesión, tarda {1} turnos en volver a estar lista y empeora la opinión de todos.|Each use costs {0} cohesion, takes {1} turns to be ready again and worsens everyone’s opinion.|Cada uso custa {0} de coesão, demora {1} turnos a ficar pronta outra vez e piora a opinião de todos.|Chaque usage coûte {0} de cohésion, demande {1} tours de recharge et dégrade l’opinion de tous.|Jeder Einsatz kostet {0} Zusammenhalt, braucht {1} Runden bis zur nächsten Bereitschaft und verschlechtert die Meinung aller.
Usar aquí|Use here|Usar aqui|Utiliser ici|Hier einsetzen
Solo se puede usar contra un imperio con el que estés en guerra.|It can only be used against an empire you are at war with.|Só se pode usar contra um império com o qual estejas em guerra.|Utilisable seulement contre un empire avec lequel tu es en guerre.|Nur gegen ein Imperium einsetzbar, mit dem du im Krieg bist.
Pistas · {0}/4|Clues · {0}/4|Pistas · {0}/4|Indices · {0}/4|Spuren · {0}/4
Sin descubrir|Undiscovered|Por descobrir|Non découvert|Unentdeckt
Requiere {0} de cohesión|Requires {0} cohesion|Requer {0} de coesão|Requiert {0} de cohésion|Benötigt {0} Zusammenhalt`;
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
