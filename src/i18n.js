/* ---------- idiomas: el juego está escrito en español; este módulo traduce la interfaz al vuelo ---------- */
// Cada línea de TRT: español|inglés|portugués|francés|alemán. {0}, {1}… son huecos para números o nombres.
// Los textos se traducen al aparecer en pantalla (MutationObserver) y en el mapa (label). Lo que no esté aquí sigue en español.
const LANGS = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch' };
const LANG = (() => {
  try {
    const o = JSON.parse(localStorage.getItem('imperios-vacio-opciones')) || {};
    if (o.lang && LANGS[o.lang]) return o.lang;
  } catch (e) {}
  const n = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return LANGS[n] ? n : 'es';
})();
const TRT = `Ver pilares con otros requisitos|View pillars with other requirements|Ver pilares com outros requisitos|Voir les piliers avec d’autres prérequis|Säulen mit anderen Voraussetzungen anzeigen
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
+10 % de población máxima en mundos oceánicos y continentales.|+10% maximum population on ocean and continental worlds.|+10 % de população máxima em mundos oceânicos e continentais.|+10 % de population maximale sur les mondes océaniques et continentaux.|+10 % maximale Bevölkerung auf Ozean- und Kontinentalwelten.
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
Termina un mundo especial.|Complete a special world.|Conclui um mundo especial.|Termine un monde spécial.|Vollende eine besondere Welt.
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
Ten la mejor puntuación de la galaxia al llegar al límite de turnos.|Have the best score in the galaxy when the turn limit is reached.|Tenha a melhor pontuação da galáxia ao atingir o limite de turnos.|Aie le meilleur score de la galaxie à la limite de tours.|Habe bei Erreichen des Rundenlimits die beste Wertung der Galaxis.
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
Escuadra Viltrumita|Viltrumite Squad|Esquadra Viltrumita|Escouade viltrumite|Viltrumitische Staffel
Escuadrón Ciberpunk|Cyberpunk Squadron|Esquadrão Ciberpunk|Escadron Cyberpunk|Cyberpunk-Geschwader
Flota de Titanes|Titan Fleet|Frota de Titãs|Flotte de Titans|Titanenflotte
Cápsula Saiyajin|Saiyan Pod|Cápsula Saiyajin|Capsule saiyan|Saiyajin-Kapsel
Estrella Kyber|Kyber Star|Estrela Kyber|Étoile Kyber|Kyber-Stern
Centinela del Anillo|Ring Sentinel|Sentinela do Anel|Sentinelle de l’Anneau|Ringwächter
Legado Viltrumita|Viltrumite Legacy|Legado Viltrumita|Héritage viltrumite|Viltrumitisches Erbe
Metrópoli Cyberpunk|Cyberpunk Metropolis|Metrópole Cyberpunk|Métropole cyberpunk|Cyberpunk-Metropole
Murallas de Paradis|Walls of Paradis|Muralhas de Paradis|Murailles de Paradis|Mauern von Paradis
Dunas de Especia|Spice Dunes|Dunas de Especiaria|Dunes d’Épice|Spice-Dünen
Gravedad ×10|Gravity ×10|Gravidade ×10|Gravité ×10|Schwerkraft ×10
Bastión de Cadia|Bastion of Cadia|Bastião de Cadia|Bastion de Cadia|Bastion von Cadia
Red de Eywa|Network of Eywa|Rede de Eywa|Réseau d’Eywa|Netz von Eywa
Enclave de la Ciudadela|Citadel Enclave|Enclave da Cidadela|Enclave de la Citadelle|Enklave der Zitadelle
Arrakis: el mundo de la Especia|Arrakis: the world of Spice|Arrakis: o mundo da Especiaria|Arrakis : le monde de l’Épice|Arrakis: die Welt des Spice
Planeta Vegeta: gravedad ×10|Planet Vegeta: gravity ×10|Planeta Vegeta: gravidade ×10|Planète Vegeta : gravité ×10|Planet Vegeta: Schwerkraft ×10
Pandora: la red de Eywa|Pandora: the network of Eywa|Pandora: a rede de Eywa|Pandora : le réseau d’Eywa|Pandora: das Netz von Eywa
La Ciudadela|The Citadel|A Cidadela|La Citadelle|Die Zitadelle
Ecos de Viltrum (I/III)|Echoes of Viltrum (I/III)|Ecos de Viltrum (I/III)|Échos de Viltrum (I/III)|Echos von Viltrum (I/III)
El emisario viltrumita (II/III)|The Viltrumite emissary (II/III)|O emissário viltrumita (II/III)|L’émissaire viltrumite (II/III)|Der viltrumitische Gesandte (II/III)
Legado de Viltrum (III/III)|Legacy of Viltrum (III/III)|Legado de Viltrum (III/III)|L’héritage de Viltrum (III/III)|Das Erbe von Viltrum (III/III)
Luces de Night City (I/III)|Lights of Night City (I/III)|Luzes de Night City (I/III)|Lumières de Night City (I/III)|Lichter von Night City (I/III)
Guerra en la Red (II/III)|War on the Net (II/III)|Guerra na Rede (II/III)|Guerre sur le Réseau (II/III)|Krieg im Netz (II/III)
Leyendas de Night City (III/III)|Legends of Night City (III/III)|Lendas de Night City (III/III)|Légendes de Night City (III/III)|Legenden von Night City (III/III)
Las Murallas de Paradis (I/III)|The Walls of Paradis (I/III)|As Muralhas de Paradis (I/III)|Les Murailles de Paradis (I/III)|Die Mauern von Paradis (I/III)
El dilema de Marley (II/III)|The Marley dilemma (II/III)|O dilema de Marley (II/III)|Le dilemme de Marley (II/III)|Das Dilemma von Marley (II/III)
El Retumbar (III/III)|The Rumbling (III/III)|O Estrondo (III/III)|Le Grand Terrassement (III/III)|Das Rumoren (III/III)
Proyecto Estrella Kyber (I/III)|Project Kyber Star (I/III)|Projeto Estrela Kyber (I/III)|Projet Étoile Kyber (I/III)|Projekt Kyber-Stern (I/III)
Núcleo de Cristal (II/III)|Crystal Core (II/III)|Núcleo de Cristal (II/III)|Noyau de cristal (II/III)|Kristallkern (II/III)
La Estrella Kyber está operativa (III/III)|The Kyber Star is operational (III/III)|A Estrela Kyber está operacional (III/III)|L’Étoile Kyber est opérationnelle (III/III)|Der Kyber-Stern ist einsatzbereit (III/III)
El Anillo Sagrado (I/III)|The Sacred Ring (I/III)|O Anel Sagrado (I/III)|L’Anneau sacré (I/III)|Der Heilige Ring (I/III)
Contención del Anillo (II/III)|Ring containment (II/III)|Contenção do Anel (II/III)|Confinement de l’Anneau (II/III)|Eindämmung des Rings (II/III)
Herencia del Anillo (III/III)|Legacy of the Ring (III/III)|Herança do Anel (III/III)|L’héritage de l’Anneau (III/III)|Erbe des Rings (III/III)
Ruinas precursoras|Precursor ruins|Ruínas precursoras|Ruines des précurseurs|Ruinen der Vorläufer
Bajo el polvo de {0} yacen las ruinas de una civilización extinta. En su centro, una cámara sellada emite un zumbido grave.|Beneath the dust of {0} lie the ruins of an extinct civilisation. At their centre, a sealed chamber gives off a deep hum.|Sob o pó de {0} jazem as ruínas de uma civilização extinta. No centro, uma câmara selada emite um zumbido grave.|Sous la poussière de {0} gisent les ruines d’une civilisation éteinte. En leur centre, une chambre scellée émet un bourdonnement grave.|Unter dem Staub von {0} liegen die Ruinen einer untergegangenen Zivilisation. In ihrer Mitte summt eine versiegelte Kammer.
Estudiarlas con calma|Study them carefully|Estudá-las com calma|Les étudier calmement|Sie in Ruhe erforschen
Forzar la cámara sellada|Force the sealed chamber|Forçar a câmara selada|Forcer la chambre scellée|Die versiegelte Kammer aufbrechen
Arriesgado: puede darte una tecnología rara o dañar tu nave|Risky: may give you a rare technology or damage your ship|Arriscado: pode dar-te uma tecnologia rara ou danificar a tua nave|Risqué : peut te donner une technologie rare ou endommager ton vaisseau|Riskant: kann dir eine seltene Technologie bringen oder dein Schiff beschädigen
Tus arqueólogos catalogan cientos de inscripciones. +{0} de investigación.|Your archaeologists catalogue hundreds of inscriptions. +{0} research.|Os teus arqueólogos catalogam centenas de inscrições. +{0} de investigação.|Tes archéologues cataloguent des centaines d’inscriptions. +{0} de recherche.|Deine Archäologen erfassen Hunderte Inschriften. +{0} Forschung.
Tecnología rara en {0}: {1}.|Rare technology at {0}: {1}.|Tecnologia rara em {0}: {1}.|Technologie rare à {0} : {1}.|Seltene Technologie auf {0}: {1}.
Dentro hay un archivo intacto. ¡Descubres la tecnología rara «{0}» ({1})!|Inside is an intact archive. You discover the rare technology “{0}” ({1})!|Lá dentro há um arquivo intacto. Descobres a tecnologia rara «{0}» ({1})!|À l’intérieur, des archives intactes. Tu découvres la technologie rare « {0} » ({1}) !|Drinnen liegt ein unversehrtes Archiv. Du entdeckst die seltene Technologie „{0}“ ({1})!
Dentro hay un archivo intacto. {0} sube al nivel {1}.|Inside is an intact archive. {0} rises to level {1}.|Lá dentro há um arquivo intacto. {0} sobe ao nível {1}.|À l’intérieur, des archives intactes. {0} passe au niveau {1}.|Drinnen liegt ein unversehrtes Archiv. {0} steigt auf Stufe {1}.
Dentro hay un archivo intacto. +100 de investigación.|Inside is an intact archive. +100 research.|Lá dentro há um arquivo intacto. +100 de investigação.|À l’intérieur, des archives intactes. +100 de recherche.|Drinnen liegt ein unversehrtes Archiv. +100 Forschung.
Un sistema de defensa se activa y daña tu nave. Solo recuperas fragmentos: +10 de investigación.|A defence system activates and damages your ship. You recover only fragments: +10 research.|Um sistema de defesa ativa-se e danifica a tua nave. Só recuperas fragmentos: +10 de investigação.|Un système de défense s’active et endommage ton vaisseau. Tu ne récupères que des fragments : +10 de recherche.|Ein Verteidigungssystem springt an und beschädigt dein Schiff. Du birgst nur Bruchstücke: +10 Forschung.
Pecio a la deriva|Drifting wreck|Destroço à deriva|Épave à la dérive|Treibendes Wrack
Un viejo buque de guerra sin tripulación orbita {0}. El casco parece casi entero.|An old warship without a crew orbits {0}. The hull looks almost intact.|Um velho navio de guerra sem tripulação orbita {0}. O casco parece quase inteiro.|Un vieux vaisseau de guerre sans équipage orbite autour de {0}. La coque semble presque intacte.|Ein altes Kriegsschiff ohne Besatzung umkreist {0}. Die Hülle wirkt fast unversehrt.
Desguazarlo|Scrap it|Desmantelá-lo|La démanteler|Es verschrotten
Intentar repararlo|Try to repair it|Tentar repará-lo|Tenter de la réparer|Reparatur versuchen
70 %: consigues una fragata gratis|70%: you get a free frigate|70 %: ganhas uma fragata grátis|70 % : tu obtiens une frégate gratuite|70 %: Du erhältst eine kostenlose Fregatte
Vendes las piezas por 130 créditos.|You sell the parts for 130 credits.|Vendes as peças por 130 créditos.|Tu vends les pièces pour 130 crédits.|Du verkaufst die Teile für 130 Credits.
Tus ingenieros reactivan el reactor. ¡Una fragata se une a tu flota!|Your engineers restart the reactor. A frigate joins your fleet!|Os teus engenheiros reativam o reator. Uma fragata junta-se à tua frota!|Tes ingénieurs réactivent le réacteur. Une frégate rejoint ta flotte !|Deine Ingenieure fahren den Reaktor wieder hoch. Eine Fregatte schließt sich deiner Flotte an!
El reactor estalla durante la reparación y daña tu nave.|The reactor explodes during the repair and damages your ship.|O reator explode durante a reparação e danifica a tua nave.|Le réacteur explose pendant la réparation et endommage ton vaisseau.|Der Reaktor explodiert bei der Reparatur und beschädigt dein Schiff.
Veta colosal|Colossal vein|Veio colossal|Filon colossal|Kolossale Erzader
El núcleo de {0} es extraordinariamente rico en metales pesados.|The core of {0} is extraordinarily rich in heavy metals.|O núcleo de {0} é extraordinariamente rico em metais pesados.|Le noyau de {0} est extraordinairement riche en métaux lourds.|Der Kern von {0} ist außergewöhnlich reich an Schwermetallen.
Registrarla para una futura colonia|Register it for a future colony|Registá-lo para uma futura colónia|L’enregistrer pour une future colonie|Für eine künftige Kolonie eintragen
+1.500 de mineral en la veta|+1,500 ore in the vein|+1.500 de minério no veio|+1 500 de minerai dans le filon|+1.500 Erz in der Ader
La veta de {0} crece en 1.500 de mineral. Colonízalo para explotarla.|The vein on {0} grows by 1,500 ore. Colonise the planet to mine it.|O veio de {0} cresce 1.500 de minério. Coloniza o planeta para o explorar.|Le filon de {0} gagne 1 500 de minerai. Colonise la planète pour l’exploiter.|Die Ader auf {0} wächst um 1.500 Erz. Besiedle den Planeten, um sie abzubauen.
Vender los derechos de extracción|Sell the mining rights|Vender os direitos de extração|Vendre les droits d’extraction|Die Abbaurechte verkaufen
Un consorcio minero paga 200 créditos por los derechos.|A mining consortium pays 200 credits for the rights.|Um consórcio mineiro paga 200 créditos pelos direitos.|Un consortium minier paie 200 crédits pour les droits.|Ein Bergbaukonsortium zahlt 200 Credits für die Rechte.
Océano de deuterio|Deuterium ocean|Oceano de deutério|Océan de deutérium|Deuteriumozean
Bajo la corteza de {0} se extiende un mar de deuterio, muy codiciado por la industria.|Beneath the crust of {0} stretches a sea of deuterium, much coveted by industry.|Sob a crosta de {0} estende-se um mar de deutério, muito cobiçado pela indústria.|Sous la croûte de {0} s’étend une mer de deutérium, très convoitée par l’industrie.|Unter der Kruste von {0} erstreckt sich ein Deuteriummeer, das die Industrie sehr begehrt.
Cartografiar el yacimiento|Map the deposit|Cartografar a jazida|Cartographier le gisement|Das Vorkommen kartieren
+600 de mineral en la veta|+600 ore in the vein|+600 de minério no veio|+600 de minerai dans le filon|+600 Erz in der Ader
El yacimiento queda registrado para el futuro.|The deposit is registered for the future.|A jazida fica registada para o futuro.|Le gisement est enregistré pour l’avenir.|Das Vorkommen ist für die Zukunft erfasst.
Una compañía minera paga 150 créditos por los derechos.|A mining company pays 150 credits for the rights.|Uma companhia mineira paga 150 créditos pelos direitos.|Une compagnie minière paie 150 crédits pour les droits.|Eine Bergbaufirma zahlt 150 Credits für die Rechte.
Biosfera singular|Singular biosphere|Biosfera singular|Biosphère singulière|Einzigartige Biosphäre
La vida microbiana de {0} sintetiza proteínas que nadie había visto.|Microbial life on {0} synthesises proteins no one has ever seen.|A vida microbiana de {0} sintetiza proteínas nunca antes vistas.|La vie microbienne de {0} synthétise des protéines jamais vues.|Die Mikroben von {0} bilden Proteine, die noch niemand gesehen hat.
Tomar muestras|Take samples|Recolher amostras|Prélever des échantillons|Proben nehmen
Llevar los microbios a tu mundo natal|Take the microbes to your homeworld|Levar os micróbios para o teu mundo natal|Rapporter les microbes sur ton monde natal|Die Mikroben auf deine Heimatwelt bringen
60 %: gran avance biológico|60%: major biological breakthrough|60 %: grande avanço biológico|60 % : grande avancée biologique|60 %: großer biologischer Durchbruch
40 %: una plaga|40%: a plague|40 %: uma praga|40 % : une épidémie|40 %: eine Seuche
Las muestras llegan intactas al laboratorio. +45 de investigación.|The samples reach the laboratory intact. +45 research.|As amostras chegam intactas ao laboratório. +45 de investigação.|Les échantillons arrivent intacts au laboratoire. +45 de recherche.|Die Proben erreichen das Labor unversehrt. +45 Forschung.
Los microbios mejoran tus cultivos. Biología sube al nivel {0}.|The microbes improve your crops. Biology rises to level {0}.|Os micróbios melhoram as tuas culturas. Biologia sobe ao nível {0}.|Les microbes améliorent tes cultures. La biologie passe au niveau {0}.|Die Mikroben verbessern deine Ernten. Biologie steigt auf Stufe {0}.
+{0} de investigación.|+{0} research.|+{0} de investigação.|+{0} de recherche.|+{0} Forschung.
Una plaga se extiende por {0}: pierdes el 15 % de la población.|A plague spreads across {0}: you lose 15% of the population.|Uma praga alastra por {0}: perdes 15 % da população.|Une épidémie se propage sur {0} : tu perds 15 % de la population.|Auf {0} breitet sich eine Seuche aus: Du verlierst 15 % der Bevölkerung.
Baliza silenciosa|Silent beacon|Baliza silenciosa|Balise silencieuse|Stille Bake
Una baliza antigua en {0} emite un mapa estelar y, de fondo, una señal que se repite.|An ancient beacon on {0} broadcasts a star map and, in the background, a repeating signal.|Uma baliza antiga em {0} emite um mapa estelar e, em fundo, um sinal que se repete.|Une balise ancienne sur {0} émet une carte stellaire et, en arrière-plan, un signal qui se répète.|Eine uralte Bake auf {0} sendet eine Sternkarte und im Hintergrund ein Signal, das sich wiederholt.
Descifrar el mapa|Decipher the map|Decifrar o mapa|Déchiffrer la carte|Die Karte entschlüsseln
Revela los planetas cercanos|Reveals nearby planets|Revela os planetas próximos|Révèle les planètes proches|Enthüllt nahe Planeten
Responder a la señal|Answer the signal|Responder ao sinal|Répondre au signal|Das Signal beantworten
50 %: revela toda la galaxia|50%: reveals the whole galaxy|50 %: revela toda a galáxia|50 % : révèle toute la galaxie|50 %: enthüllt die ganze Galaxis
{0} planeta(s) cartografiado(s).|Planets mapped: {0}.|Planetas cartografados: {0}.|Planètes cartographiées : {0}.|Kartierte Planeten: {0}.
La red de balizas te devuelve un mapa completo de la galaxia.|The beacon network sends you a complete map of the galaxy.|A rede de balizas devolve-te um mapa completo da galáxia.|Le réseau de balises te renvoie une carte complète de la galaxie.|Das Bakennetz schickt dir eine vollständige Karte der Galaxis.
La baliza se apaga. Nadie responde.|The beacon goes dark. No one answers.|A baliza apaga-se. Ninguém responde.|La balise s’éteint. Personne ne répond.|Die Bake erlischt. Niemand antwortet.
Cristales resonantes|Resonant crystals|Cristais ressonantes|Cristaux résonants|Resonanzkristalle
Los cristales de {0} vibran en una frecuencia que tus físicos no esperaban.|The crystals of {0} vibrate at a frequency your physicists did not expect.|Os cristais de {0} vibram numa frequência que os teus físicos não esperavam.|Les cristaux de {0} vibrent à une fréquence que tes physiciens n’attendaient pas.|Die Kristalle von {0} schwingen in einer Frequenz, mit der deine Physiker nicht gerechnet haben.
Estudiarlos|Study them|Estudá-los|Les étudier|Sie erforschen
+1 nivel en una rama al azar|+1 level in a random branch|+1 nível num ramo ao acaso|+1 niveau dans une branche au hasard|+1 Stufe in einem zufälligen Zweig
Venderlos a coleccionistas|Sell them to collectors|Vendê-los a colecionadores|Les vendre à des collectionneurs|Sie an Sammler verkaufen
Los cristales revelan una nueva física. {0} sube al nivel {1}.|The crystals reveal new physics. {0} rises to level {1}.|Os cristais revelam uma nova física. {0} sobe ao nível {1}.|Les cristaux révèlent une nouvelle physique. {0} passe au niveau {1}.|Die Kristalle offenbaren eine neue Physik. {0} steigt auf Stufe {1}.
Los cristales revelan una nueva física. +100 de investigación.|The crystals reveal new physics. +100 research.|Os cristais revelam uma nova física. +100 de investigação.|Les cristaux révèlent une nouvelle physique. +100 de recherche.|Die Kristalle offenbaren eine neue Physik. +100 Forschung.
Los coleccionistas pagan 220 créditos.|The collectors pay 220 credits.|Os colecionadores pagam 220 créditos.|Les collectionneurs paient 220 crédits.|Die Sammler zahlen 220 Credits.
Criatura del vacío|Void creature|Criatura do vazio|Créature du vide|Kreatur der Leere
Una criatura colosal duerme en la órbita de {0}. Su piel brilla con minerales incrustados.|A colossal creature sleeps in orbit around {0}. Its skin gleams with embedded minerals.|Uma criatura colossal dorme na órbita de {0}. A sua pele brilha com minerais incrustados.|Une créature colossale dort en orbite autour de {0}. Sa peau scintille de minéraux incrustés.|Eine riesige Kreatur schläft im Orbit von {0}. In ihrer Haut funkeln eingewachsene Mineralien.
Observarla|Observe it|Observá-la|L’observer|Sie beobachten
Atacarla|Attack it|Atacá-la|L’attaquer|Sie angreifen
Requiere nave armada|Requires an armed ship|Requer nave armada|Nécessite un vaisseau armé|Erfordert ein bewaffnetes Schiff
50 %: botín de 180 créditos|50%: loot of 180 credits|50 %: saque de 180 créditos|50 % : butin de 180 crédits|50 %: 180 Credits Beute
50 %: pierdes la nave|50%: you lose the ship|50 %: perdes a nave|50 % : tu perds le vaisseau|50 %: Du verlierst das Schiff
Alejarse en silencio|Slip away quietly|Afastar-se em silêncio|S’éloigner en silence|Sich leise entfernen
Sin riesgos|No risk|Sem riscos|Sans risque|Kein Risiko
Registras su ciclo de sueño. +60 de investigación.|You record its sleep cycle. +60 research.|Registas o seu ciclo de sono. +60 de investigação.|Tu enregistres son cycle de sommeil. +60 de recherche.|Du zeichnest ihren Schlafzyklus auf. +60 Forschung.
La criatura huye herida y deja atrás minerales por valor de 180 créditos.|The creature flees wounded, leaving behind minerals worth 180 credits.|A criatura foge ferida e deixa para trás minerais no valor de 180 créditos.|La créature s’enfuit blessée et laisse derrière elle des minéraux d’une valeur de 180 crédits.|Die Kreatur flieht verwundet und lässt Mineralien im Wert von 180 Credits zurück.
La criatura despierta y destruye tu nave.|The creature wakes and destroys your ship.|A criatura desperta e destrói a tua nave.|La créature se réveille et détruit ton vaisseau.|Die Kreatur erwacht und zerstört dein Schiff.
Tu nave se aleja sin despertarla.|Your ship slips away without waking it.|A tua nave afasta-se sem a acordar.|Ton vaisseau s’éloigne sans la réveiller.|Dein Schiff entfernt sich, ohne sie zu wecken.
Colonia perdida|Lost colony|Colónia perdida|Colonie perdue|Verlorene Kolonie
Descendientes de una antigua nave colonia sobreviven en {0}. Piden protección.|Descendants of an ancient colony ship survive on {0}. They ask for protection.|Descendentes de uma antiga nave colonial sobrevivem em {0}. Pedem proteção.|Les descendants d’un ancien vaisseau colonial survivent sur {0}. Ils demandent protection.|Auf {0} überleben Nachkommen eines alten Kolonieschiffs. Sie bitten um Schutz.
Incorporarlos a tu imperio|Bring them into your empire|Integrá-los no teu império|Les intégrer à ton empire|Sie in dein Imperium aufnehmen
El planeta pasa a ser tuyo con 25k habitantes|The planet becomes yours with 25k inhabitants|O planeta passa a ser teu com 25k habitantes|La planète devient tienne avec 25k habitants|Der Planet gehört dir, mit 25k Einwohnern
Llevarlos a tu mundo natal|Take them to your homeworld|Levá-los para o teu mundo natal|Les emmener sur ton monde natal|Sie auf deine Heimatwelt bringen
+{0} de población|+{0} population|+{0} de população|+{0} de population|+{0} Bevölkerung
{0} se une a tu imperio.|{0} joins your empire.|{0} junta-se ao teu império.|{0} rejoint ton empire.|{0} schließt sich deinem Imperium an.
Otro imperio se te ha adelantado.|Another empire got there first.|Outro império adiantou-se.|Un autre empire t’a devancé.|Ein anderes Imperium war schneller.
Los colonos se instalan en tu mundo natal.|The settlers make their home on your homeworld.|Os colonos instalam-se no teu mundo natal.|Les colons s’installent sur ton monde natal.|Die Siedler lassen sich auf deiner Heimatwelt nieder.
Mundo jardín|Garden world|Mundo jardim|Monde jardin|Paradieswelt
El clima de {0} responde a sus visitantes: unas máquinas antiguas regulan la atmósfera.|The climate of {0} responds to its visitors: ancient machines regulate the atmosphere.|O clima de {0} responde aos visitantes: máquinas antigas regulam a atmosfera.|Le climat de {0} réagit à ses visiteurs : d’anciennes machines régulent l’atmosphère.|Das Klima von {0} reagiert auf seine Besucher: Uralte Maschinen regeln die Atmosphäre.
Ajustarlo a tu especie|Adjust it to your species|Ajustá-lo à tua espécie|L’adapter à ton espèce|An deine Spezies anpassen
El planeta pasa a tener tu temperatura ideal|The planet takes on your ideal temperature|O planeta passa a ter a tua temperatura ideal|La planète adopte ta température idéale|Der Planet erhält deine Idealtemperatur
Estudiar las máquinas|Study the machines|Estudar as máquinas|Étudier les machines|Die Maschinen erforschen
{0} pasa a {1}° ({2}): habitabilidad perfecta para tu especie.|{0} changes to {1}° ({2}): perfect habitability for your species.|{0} passa a {1}° ({2}): habitabilidade perfeita para a tua espécie.|{0} passe à {1}° ({2}) : habitabilité parfaite pour ton espèce.|{0} hat nun {1}° ({2}): perfekte Bewohnbarkeit für deine Spezies.
Señal de socorro|Distress signal|Sinal de socorro|Signal de détresse|Notsignal
Una nave civil averiada pide ayuda cerca de {0}.|A damaged civilian ship calls for help near {0}.|Uma nave civil avariada pede ajuda perto de {0}.|Un vaisseau civil en panne demande de l’aide près de {0}.|Ein beschädigtes Zivilschiff bittet nahe {0} um Hilfe.
Ayudarla|Help it|Ajudá-la|L’aider|Ihm helfen
Cuesta {0} créditos|Costs {0} credits|Custa {0} créditos|Coûte {0} crédits|Kostet {0} Credits
Ignorarla|Ignore it|Ignorá-la|L’ignorer|Es ignorieren
Era una nave de {0}. Te lo agradecen: su opinión de ti mejora.|The ship belonged to: {0}. They are grateful and their opinion of you improves.|A nave pertencia a: {0}. Agradecem-te e a sua opinião sobre ti melhora.|Le vaisseau appartenait à : {0}. On t’en remercie : leur opinion de toi s’améliore.|Das Schiff gehörte zu: {0}. Man dankt es dir, und die Meinung über dich steigt.
Los supervivientes comparten sus datos de navegación. +80 de investigación.|The survivors share their navigation data. +80 research.|Os sobreviventes partilham os seus dados de navegação. +80 de investigação.|Les survivants partagent leurs données de navigation. +80 de recherche.|Die Überlebenden teilen ihre Navigationsdaten. +80 Forschung.
La señal se apaga poco después.|The signal fades shortly afterwards.|O sinal apaga-se pouco depois.|Le signal s’éteint peu après.|Kurz darauf verstummt das Signal.
Huelga minera|Miners’ strike|Greve mineira|Grève des mineurs|Bergarbeiterstreik
Los mineros de {0} se niegan a trabajar por los bajos salarios.|The miners of {0} refuse to work because of low wages.|Os mineiros de {0} recusam-se a trabalhar por causa dos baixos salários.|Les mineurs de {0} refusent de travailler à cause des bas salaires.|Die Bergleute von {0} legen wegen der niedrigen Löhne die Arbeit nieder.
Subir los salarios|Raise wages|Aumentar os salários|Augmenter les salaires|Die Löhne erhöhen
Reprimir la huelga|Crush the strike|Reprimir a greve|Réprimer la grève|Den Streik niederschlagen
Pierdes 3 minas y algo de población|You lose 3 mines and some population|Perdes 3 minas e alguma população|Tu perds 3 mines et un peu de population|Du verlierst 3 Minen und etwas Bevölkerung
La producción vuelve a la normalidad.|Production returns to normal.|A produção volta ao normal.|La production revient à la normale.|Die Produktion normalisiert sich.
La huelga termina, pero con daños.|The strike ends, but not without damage.|A greve termina, mas com danos.|La grève prend fin, mais non sans dégâts.|Der Streik endet, aber nicht ohne Schäden.
Avance académico|Academic breakthrough|Avanço académico|Avancée universitaire|Akademischer Durchbruch
Un equipo de {0} está cerca de un descubrimiento, pero necesita fondos.|A team on {0} is close to a discovery but needs funding.|Uma equipa de {0} está perto de uma descoberta, mas precisa de fundos.|Une équipe de {0} est proche d’une découverte, mais a besoin de fonds.|Ein Team auf {0} steht kurz vor einer Entdeckung, braucht aber Geld.
Financiarlo|Fund it|Financiá-lo|La financer|Es finanzieren
80 créditos → +130 de investigación|80 credits → +130 research|80 créditos → +130 de investigação|80 crédits → +130 de recherche|80 Credits → +130 Forschung
Archivar el proyecto|Shelve the project|Arquivar o projeto|Archiver le projet|Das Projekt zu den Akten legen
El descubrimiento se confirma. +130 de investigación.|The discovery is confirmed. +130 research.|A descoberta confirma-se. +130 de investigação.|La découverte est confirmée. +130 de recherche.|Die Entdeckung bestätigt sich. +130 Forschung.
El equipo vuelve a sus tareas.|The team goes back to its work.|A equipa volta às suas tarefas.|L’équipe retourne à ses tâches.|Das Team kehrt an seine Arbeit zurück.
Refugiados|Refugees|Refugiados|Réfugiés|Flüchtlinge
Una flota de refugiados de un mundo arrasado pide asilo en {0}. Son {1}.|A fleet of refugees from a devastated world seeks asylum on {0}. Species: {1}.|Uma frota de refugiados de um mundo arrasado pede asilo em {0}. Espécie: {1}.|Une flotte de réfugiés d’un monde ravagé demande asile sur {0}. Espèce : {1}.|Eine Flotte von Flüchtlingen aus einer verwüsteten Welt bittet auf {0} um Asyl. Spezies: {1}.
Una flota de refugiados de un mundo arrasado pide asilo en {0}.|A fleet of refugees from a devastated world seeks asylum on {0}.|Uma frota de refugiados de um mundo arrasado pede asilo em {0}.|Une flotte de réfugiés d’un monde ravagé demande asile sur {0}.|Eine Flotte von Flüchtlingen aus einer verwüsteten Welt bittet auf {0} um Asyl.
Acogerlos|Take them in|Acolhê-los|Les accueillir|Sie aufnehmen
cuesta 20 créditos|costs 20 credits|custa 20 créditos|coûte 20 crédits|kostet 20 Credits
Rechazarlos|Turn them away|Recusá-los|Les refuser|Sie abweisen
30.000 refugiados se instalan en {0}.|30,000 refugees settle on {0}.|30.000 refugiados instalam-se em {0}.|30 000 réfugiés s’installent sur {0}.|30.000 Flüchtlinge lassen sich auf {0} nieder.
La flota sigue su camino.|The fleet moves on.|A frota segue o seu caminho.|La flotte poursuit sa route.|Die Flotte zieht weiter.
Meteorito en ruta|Incoming meteorite|Meteorito a caminho|Météorite en approche|Meteorit im Anflug
Un asteroide va a impactar en {0}.|An asteroid is about to hit {0}.|Um asteroide vai embater em {0}.|Un astéroïde va percuter {0}.|Ein Asteroid wird auf {0} einschlagen.
Desviarlo|Deflect it|Desviá-lo|Le dévier|Ihn ablenken
Dejar que impacte|Let it hit|Deixar que embata|Laisser l’impact se produire|Ihn einschlagen lassen
50 %: destrozos|50%: destruction|50 %: destruição|50 % : destructions|50 %: Verwüstung
50 %: 250 de mineral|50%: 250 ore|50 %: 250 de minério|50 % : 250 de minerai|50 %: 250 Erz
Tus defensas desvían el asteroide.|Your defences deflect the asteroid.|As tuas defesas desviam o asteroide.|Tes défenses dévient l’astéroïde.|Deine Verteidigung lenkt den Asteroiden ab.
El impacto cae en una zona deshabitada y deja 250 de mineral.|The impact strikes an uninhabited area and leaves 250 ore.|O impacto dá-se numa zona desabitada e deixa 250 de minério.|L’impact touche une zone inhabitée et laisse 250 de minerai.|Der Einschlag trifft unbewohntes Gebiet und hinterlässt 250 Erz.
El impacto causa graves daños.|The impact causes severe damage.|O impacto causa danos graves.|L’impact cause de graves dégâts.|Der Einschlag richtet schwere Schäden an.
Edad de oro|Golden age|Idade de ouro|Âge d’or|Goldenes Zeitalter
La cultura florece en {0}. Los ciudadanos quieren invertir su entusiasmo.|Culture flourishes on {0}. The citizens want to invest their enthusiasm.|A cultura floresce em {0}. Os cidadãos querem investir o seu entusiasmo.|La culture s’épanouit sur {0}. Les citoyens veulent investir leur enthousiasme.|Auf {0} blüht die Kultur. Die Bürger wollen ihre Begeisterung einbringen.
En industria|In industry|Na indústria|Dans l’industrie|In die Industrie
En ciencia|In science|Na ciência|Dans la science|In die Wissenschaft
+5 fábricas.|+5 factories.|+5 fábricas.|+5 usines.|+5 Fabriken.
+5 laboratorios.|+5 laboratories.|+5 laboratórios.|+5 laboratoires.|+5 Labore.
Red de contrabando|Smuggling ring|Rede de contrabando|Réseau de contrebande|Schmugglerring
Descubres contrabandistas operando desde {0}.|You discover smugglers operating from {0}.|Descobres contrabandistas a operar a partir de {0}.|Tu découvres des contrebandiers opérant depuis {0}.|Du entdeckst Schmuggler, die von {0} aus arbeiten.
Cobrarles un impuesto|Charge them a tax|Cobrar-lhes um imposto|Leur imposer une taxe|Ihnen eine Steuer abverlangen
Los contrabandistas pagan y siguen a lo suyo.|The smugglers pay up and carry on.|Os contrabandistas pagam e continuam na sua vida.|Les contrebandiers paient et continuent leurs affaires.|Die Schmuggler zahlen und machen weiter.
Requisas su tecnología. +40 de investigación.|You seize their technology. +40 research.|Confiscas a sua tecnologia. +40 de investigação.|Tu saisis leur technologie. +40 de recherche.|Du beschlagnahmst ihre Technik. +40 Forschung.
Revuelta colonial|Colonial revolt|Revolta colonial|Révolte coloniale|Kolonialer Aufstand
La inestabilidad en {0} estalla en protestas masivas. Los líderes locales exigen bajar los impuestos y concesiones inmediatas.|Instability on {0} erupts into mass protests. Local leaders demand lower taxes and immediate concessions.|A instabilidade em {0} explode em protestos em massa. Os líderes locais exigem impostos mais baixos e concessões imediatas.|L’instabilité sur {0} éclate en manifestations massives. Les dirigeants locaux exigent une baisse d’impôts et des concessions immédiates.|Die Instabilität auf {0} entlädt sich in Massenprotesten. Die örtlichen Anführer fordern niedrigere Steuern und sofortige Zugeständnisse.
Conceder reformas y bajar impuestos|Grant reforms and lower taxes|Conceder reformas e baixar impostos|Accorder des réformes et baisser les impôts|Reformen gewähren und Steuern senken
Cuesta 80 cr|Costs 80 cr|Custa 80 cr|Coûte 80 cr|Kostet 80 cr
impuestos al 6 % en el planeta y +25 cohesión|taxes at 6% on the planet and +25 cohesion|impostos a 6 % no planeta e +25 coesão|impôts à 6 % sur la planète et +25 cohésion|6 % Steuern auf dem Planeten und +25 Zusammenhalt
Bajas los impuestos de {0} al 6 % y recuperas la calma (+25 cohesión).|You lower taxes on {0} to 6% and restore calm (+25 cohesion).|Baixas os impostos de {0} para 6 % e recuperas a calma (+25 coesão).|Tu baisses les impôts de {0} à 6 % et le calme revient (+25 cohésion).|Du senkst die Steuern auf {0} auf 6 % und stellst die Ruhe wieder her (+25 Zusammenhalt).
Reprimir la revuelta|Crush the revolt|Reprimir a revolta|Réprimer la révolte|Den Aufstand niederschlagen
−18 % población y −2 defensas|−18% population and −2 defences|−18 % população e −2 defesas|−18 % de population et −2 défenses|−18 % Bevölkerung und −2 Verteidigung
+100 cr en requisas|+100 cr in seizures|+100 cr em confiscações|+100 cr de saisies|+100 cr aus Beschlagnahmungen
El orden se impone por la fuerza en {0}, pero con duras pérdidas.|Order is imposed by force on {0}, but at a heavy cost.|A ordem impõe-se pela força em {0}, mas com pesadas perdas.|L’ordre est rétabli par la force sur {0}, mais au prix de lourdes pertes.|Auf {0} wird die Ordnung mit Gewalt durchgesetzt, doch unter schweren Verlusten.
Héroe de guerra|War hero|Heroína de guerra|Héroïne de guerre|Kriegsheldin
Tras la gran victoria en {0}, una oficial destacada se gana la admiración de toda la flota.|After the great victory at {0}, an outstanding officer wins the admiration of the whole fleet.|Após a grande vitória em {0}, uma oficial de destaque conquista a admiração de toda a frota.|Après la grande victoire de {0}, une officière remarquable gagne l’admiration de toute la flotte.|Nach dem großen Sieg bei {0} gewinnt eine herausragende Offizierin die Bewunderung der ganzen Flotte.
Ascenderla a almirante|Promote her to admiral|Promovê-la a almirante|La promouvoir amirale|Sie zur Admiralin befördern
Asigna gratis un almirante Ofensivo/Tenaz a una nave de guerra sin mando (o +100 cohesión)|Assigns a free Offensive/Tenacious admiral to a warship without a commander (or +100 cohesion)|Atribui grátis um almirante Ofensivo/Tenaz a uma nave de guerra sem comando (ou +100 coesão)|Affecte gratuitement un amiral Offensif/Tenace à un vaisseau de guerre sans commandant (ou +100 cohésion)|Weist einem Kriegsschiff ohne Kommando kostenlos einen Admiral (Offensiv/Zäh) zu (oder +100 Zusammenhalt)
{0} asciende a almirante tras la batalla de {1}.|{0} is promoted to admiral after the battle of {1}.|{0} é promovida a almirante após a batalha de {1}.|{0} est promue amirale après la bataille de {1}.|{0} steigt nach der Schlacht von {1} zur Admiralin auf.
{0} ({1}) toma el mando a bordo de {2}.|{0} ({1}) takes command aboard {2}.|{0} ({1}) assume o comando a bordo de {2}.|{0} ({1}) prend le commandement à bord de {2}.|{0} ({1}) übernimmt das Kommando an Bord von {2}.
Toda tu flota ya tiene almirantes: su ejemplo suma +100 cohesión.|Your whole fleet already has admirals: her example adds +100 cohesion.|Toda a tua frota já tem almirantes: o seu exemplo soma +100 coesão.|Toute ta flotte a déjà des amiraux : son exemple apporte +100 cohésion.|Deine ganze Flotte hat bereits Admirale: Ihr Vorbild bringt +100 Zusammenhalt.
Celebrar un desfile imperial|Hold an imperial parade|Celebrar um desfile imperial|Organiser un défilé impérial|Eine imperiale Parade abhalten
+80 cohesión y +120 créditos|+80 cohesion and +120 credits|+80 coesão e +120 créditos|+80 cohésion et +120 crédits|+80 Zusammenhalt und +120 Credits
La moral del imperio se dispara: +80 cohesión y +120 créditos.|The empire’s morale soars: +80 cohesion and +120 credits.|A moral do império dispara: +80 coesão e +120 créditos.|Le moral de l’empire s’envole : +80 cohésion et +120 crédits.|Die Moral des Imperiums steigt gewaltig: +80 Zusammenhalt und +120 Credits.
Desertores de {0}|Defectors: {0}|Desertores: {0}|Transfuges : {0}|Überläufer: {0}
Un grupo de oficiales disidentes de {0} ofrece entregarte sus claves de sensores y rutas de flota a cambio de asilo.|A group of dissident officers ({0}) offers you their sensor codes and fleet routes in exchange for asylum.|Um grupo de oficiais dissidentes ({0}) oferece-te os seus códigos de sensores e rotas de frota em troca de asilo.|Un groupe d’officiers dissidents ({0}) t’offre ses codes de capteurs et ses routes de flotte en échange de l’asile.|Eine Gruppe abtrünniger Offiziere ({0}) bietet dir ihre Sensorcodes und Flottenrouten im Tausch gegen Asyl.
Aceptar las claves|Accept the codes|Aceitar os códigos|Accepter les codes|Die Codes annehmen
Cuesta 90 cr|Costs 90 cr|Custa 90 cr|Coûte 90 cr|Kostet 90 cr
revela sus planetas y flotas durante 10 turnos|reveals their planets and fleets for 10 turns|revela os seus planetas e frotas durante 10 turnos|révèle leurs planètes et flottes pendant 10 tours|enthüllt ihre Planeten und Flotten für 10 Runden
Rechazar la oferta|Turn down the offer|Recusar a oferta|Refuser l’offre|Das Angebot ablehnen
+35 cohesión|+35 cohesion|+35 coesão|+35 cohésion|+35 Zusammenhalt
Consigues acceso a las redes de {0} durante 10 turnos.|Access to enemy networks for 10 turns: {0}.|Acesso às redes durante 10 turnos: {0}.|Accès aux réseaux pendant 10 tours : {0}.|Zugang zu den Netzen für 10 Runden: {0}.
No confías en traidores: refuerzas tu contrainteligencia (+35 cohesión).|You do not trust traitors and strengthen your counterintelligence (+35 cohesion).|Não confias em traidores: reforças a tua contrainteligência (+35 coesão).|Tu ne fais pas confiance aux traîtres : tu renforces ton contre-espionnage (+35 cohésion).|Du traust Verrätern nicht und stärkst deine Spionageabwehr (+35 Zusammenhalt).
Primer contacto: {0}|First contact: {0}|Primeiro contacto: {0}|Premier contact : {0}|Erstkontakt: {0}
{0} ({1}, {2}) aparece en tus pantallas: «{3}»|{0} ({1}, {2}) appears on your screens: “{3}”|{0} ({1}, {2}) aparece nos teus ecrãs: «{3}»|{0} ({1}, {2}) apparaît sur tes écrans : « {3} »|{0} ({1}, {2}) erscheint auf deinen Schirmen: „{3}“
Saludo cordial|Friendly greeting|Saudação cordial|Salutation cordiale|Freundlicher Gruß
Mejora su opinión de ti|Improves their opinion of you|Melhora a sua opinião sobre ti|Améliore leur opinion de toi|Verbessert ihre Meinung von dir
Mostrar fuerza|Show strength|Mostrar força|Montrer sa force|Stärke zeigen
Empeora su opinión, pero no te exigirán tributos en un tiempo|Worsens their opinion, but they will not demand tribute for a while|Piora a sua opinião, mas não te exigirão tributos durante algum tempo|Dégrade leur opinion, mais ils n’exigeront pas de tribut pendant un temps|Verschlechtert ihre Meinung, doch sie fordern eine Zeit lang keinen Tribut
No responder|Do not answer|Não responder|Ne pas répondre|Nicht antworten
Sin efecto|No effect|Sem efeito|Sans effet|Keine Wirkung
El primer contacto es amistoso.|First contact is friendly.|O primeiro contacto é amigável.|Le premier contact est amical.|Der Erstkontakt verläuft freundlich.
Toman nota de tu determinación.|They take note of your resolve.|Tomam nota da tua determinação.|Ils prennent note de ta détermination.|Sie nehmen deine Entschlossenheit zur Kenntnis.
Cortas la comunicación.|You cut the transmission.|Cortas a comunicação.|Tu coupes la communication.|Du beendest die Übertragung.
Exigencia de {0}|Demand: {0}|Exigência: {0}|Exigence : {0}|Forderung: {0}
{0}: «Vuestro imperio es débil. Entregadnos {1} créditos o lo pagaréis caro.»|{0}: “Your empire is weak. Hand over {1} credits or you will pay dearly.”|{0}: «O vosso império é fraco. Entregai-nos {1} créditos ou pagareis caro.»|{0} : « Votre empire est faible. Livrez-nous {1} crédits ou vous le paierez cher. »|{0}: „Euer Imperium ist schwach. Gebt uns {1} Credits, oder ihr werdet es bereuen.“
Pagar|Pay|Pagar|Payer|Zahlen
Negarse|Refuse|Recusar-se|Refuser|Sich weigern
Empeora mucho su opinión; pueden declararte la guerra|Greatly worsens their opinion; they may declare war on you|Piora muito a sua opinião; podem declarar-te guerra|Dégrade fortement leur opinion ; ils peuvent te déclarer la guerre|Verschlechtert ihre Meinung stark; sie können dir den Krieg erklären
Se dan por satisfechos. Por ahora.|They are satisfied. For now.|Dão-se por satisfeitos. Por agora.|Ils s’en contentent. Pour l’instant.|Sie geben sich zufrieden. Vorerst.
{0} responde con la guerra.|The answer is war: {0}.|A resposta é a guerra: {0}.|La réponse est la guerre : {0}.|Die Antwort ist Krieg: {0}.
Se retiran entre amenazas.|They withdraw, muttering threats.|Retiram-se entre ameaças.|Ils se retirent en proférant des menaces.|Sie ziehen sich unter Drohungen zurück.
Propuesta de {0}|Proposal: {0}|Proposta: {0}|Proposition : {0}|Vorschlag: {0}
{0} propone un acuerdo comercial: ambos imperios ganaríais 15 créditos por turno.|{0} proposes a trade agreement: both empires would earn 15 credits per turn.|{0} propõe um acordo comercial: ambos os impérios ganhariam 15 créditos por turno.|{0} propose un accord commercial : les deux empires gagneraient 15 crédits par tour.|{0} schlägt ein Handelsabkommen vor: Beide Imperien würden 15 Credits pro Runde verdienen.
Aceptar|Accept|Aceitar|Accepter|Annehmen
+15 créditos por turno y mejora su opinión|+15 credits per turn and improves their opinion|+15 créditos por turno e melhora a sua opinião|+15 crédits par tour et améliore leur opinion|+15 Credits pro Runde und bessere Meinung
Rechazar|Decline|Recusar|Refuser|Ablehnen
Empeora un poco su opinión|Slightly worsens their opinion|Piora um pouco a sua opinião|Dégrade un peu leur opinion|Verschlechtert ihre Meinung etwas
Acuerdo comercial firmado.|Trade agreement signed.|Acordo comercial assinado.|Accord commercial signé.|Handelsabkommen unterzeichnet.
Rechazas la oferta.|You decline the offer.|Recusas a oferta.|Tu refuses l’offre.|Du lehnst das Angebot ab.
Juramento de {0}|Oath of fealty: {0}|Juramento: {0}|Serment : {0}|Treueschwur: {0}
{0}: «Vuestro poder no tiene rival en esta región. Os ofrecemos nuestra lealtad a cambio de vuestra protección.»|{0}: “Your power has no rival in this region. We offer you our loyalty in exchange for your protection.”|{0}: «O vosso poder não tem rival nesta região. Oferecemos-vos a nossa lealdade em troca da vossa proteção.»|{0} : « Votre puissance est sans rivale dans cette région. Nous vous offrons notre loyauté en échange de votre protection. »|{0}: „Eure Macht ist in dieser Region ohnegleichen. Wir bieten euch unsere Treue für euren Schutz.“
Aceptar el vasallaje|Accept their vassalage|Aceitar a vassalagem|Accepter la vassalité|Die Vasallenschaft annehmen
Te pagarán el {0} % de sus ingresos (unos {1} cr/t) y lucharán en tus guerras|They will pay you {0}% of their income (about {1} cr/t) and fight in your wars|Pagar-te-ão {0} % dos seus rendimentos (cerca de {1} cr/t) e lutarão nas tuas guerras|Ils te verseront {0} % de leurs revenus (environ {1} cr/t) et combattront dans tes guerres|Sie zahlen dir {0} % ihrer Einnahmen (etwa {1} cr/R) und kämpfen in deinen Kriegen
Mejora un poco su opinión|Slightly improves their opinion|Melhora um pouco a sua opinião|Améliore un peu leur opinion|Verbessert ihre Meinung etwas
{0} jura vasallaje a tu imperio.|New vassal of your empire: {0}.|Novo vassalo do teu império: {0}.|Nouveau vassal de ton empire : {0}.|Neuer Vasall deines Imperiums: {0}.
{0} juran vasallaje a tu imperio.|New vassal of your empire: {0}.|Novo vassalo do teu império: {0}.|Nouveau vassal de ton empire : {0}.|Neuer Vasall deines Imperiums: {0}.
La oferta ya no es válida.|The offer is no longer valid.|A oferta já não é válida.|L’offre n’est plus valable.|Das Angebot gilt nicht mehr.
Un nuevo estado vasallo se une a tu imperio.|A new vassal state joins your empire.|Um novo estado vassalo junta-se ao teu império.|Un nouvel État vassal rejoint ton empire.|Ein neuer Vasallenstaat schließt sich deinem Imperium an.
Les aseguras que su independencia está a salvo.|You assure them that their independence is safe.|Asseguras-lhes que a sua independência está a salvo.|Tu leur assures que leur indépendance est préservée.|Du versicherst ihnen, dass ihre Unabhängigkeit gewahrt bleibt.
{0} propone intercambiar datos científicos: ambos imperios ganaríais 80 de investigación.|{0} proposes a scientific data exchange: both empires would gain 80 research.|{0} propõe trocar dados científicos: ambos os impérios ganhariam 80 de investigação.|{0} propose un échange de données scientifiques : les deux empires gagneraient 80 de recherche.|{0} schlägt einen Austausch wissenschaftlicher Daten vor: Beide Imperien würden 80 Forschung erhalten.
+80 de investigación para ambos|+80 research for both|+80 de investigação para ambos|+80 de recherche pour les deux|+80 Forschung für beide
Ellos no ganan nada|They gain nothing|Eles não ganham nada|Ils ne gagnent rien|Sie gewinnen nichts
Intercambio completado. +80 de investigación.|Exchange complete. +80 research.|Troca concluída. +80 de investigação.|Échange terminé. +80 de recherche.|Austausch abgeschlossen. +80 Forschung.
{0} te declara la guerra|Declaration of war: {0}|Declaração de guerra: {0}|Déclaration de guerre : {0}|Kriegserklärung: {0}
{0}: «{1}» Sus naves de guerra atacarán tus planetas. Motivo: {2}.|{0}: “{1}” Their warships will attack your planets. Reason: {2}.|{0}: «{1}» As suas naves de guerra atacarão os teus planetas. Motivo: {2}.|{0} : « {1} » Leurs vaisseaux de guerre attaqueront tes planètes. Motif : {2}.|{0}: „{1}“ Ihre Kriegsschiffe werden deine Planeten angreifen. Grund: {2}.
Preparar las defensas|Prepare the defences|Preparar as defesas|Préparer les défenses|Die Verteidigung vorbereiten
Refuerza tus planetas fronterizos y busca aliados en el panel de diplomacia|Reinforce your border planets and look for allies in the diplomacy panel|Reforça os teus planetas fronteiriços e procura aliados no painel de diplomacia|Renforce tes planètes frontalières et cherche des alliés dans le panneau de diplomatie|Verstärke deine Grenzplaneten und suche Verbündete im Diplomatiefenster
Tu imperio entra en guerra.|Your empire goes to war.|O teu império entra em guerra.|Ton empire entre en guerre.|Dein Imperium zieht in den Krieg.
{0} pide la paz|Peace offer: {0}|Pedido de paz: {0}|Demande de paix : {0}|Friedensangebot: {0}
{0}: «Esta guerra no nos conviene a ninguno. Propongo un alto el fuego.»|{0}: “This war benefits neither of us. I propose a ceasefire.”|{0}: «Esta guerra não convém a nenhum de nós. Proponho um cessar-fogo.»|{0} : « Cette guerre ne profite à aucun de nous. Je propose un cessez-le-feu. »|{0}: „Dieser Krieg nützt keinem von uns. Ich schlage eine Waffenruhe vor.“
Aceptar la paz|Accept peace|Aceitar a paz|Accepter la paix|Den Frieden annehmen
La guerra continúa|The war goes on|A guerra continua|La guerre continue|Der Krieg geht weiter
La guerra continúa.|The war goes on.|A guerra continua.|La guerre continue.|Der Krieg geht weiter.
Firmas la paz con {0}.|Peace signed: {0}.|Paz assinada: {0}.|Paix signée : {0}.|Frieden geschlossen: {0}.
Las armas callan.|The guns fall silent.|As armas calam-se.|Les armes se taisent.|Die Waffen schweigen.
Presión comercial de {0}|Trade pressure: {0}|Pressão comercial: {0}|Pression commerciale : {0}|Handelsdruck: {0}
{0} protesta por tu comercio con su enemigo {1}: «No puedes financiar a quienes combaten contra nosotros y seguir llamándote socio.»|{0} protests at your trade with an enemy ({1}): “You cannot fund those who fight against us and still call yourself a partner.”|{0} protesta contra o teu comércio com um inimigo ({1}): «Não podes financiar quem combate contra nós e continuar a chamar-te parceiro.»|{0} proteste contre ton commerce avec un ennemi ({1}) : « Tu ne peux pas financer ceux qui nous combattent et te dire encore notre partenaire. »|{0} protestiert gegen deinen Handel mit einem Feind ({1}): „Du kannst nicht unsere Gegner finanzieren und dich weiter Partner nennen.“
Mantener neutralidad comercial|Stay neutral in trade|Manter a neutralidade comercial|Garder la neutralité commerciale|Handelsneutralität wahren
−15 opinión con {0}|−15 opinion with {0}|−15 de opinião com {0}|−15 d’opinion ({0})|−15 Ansehen ({0})
+8 opinión con {0}|+8 opinion with {0}|+8 de opinião com {0}|+8 d’opinion ({0})|+8 Ansehen ({0})
Romper comercio con {0}|End trade: {0}|Romper o comércio: {0}|Rompre le commerce : {0}|Handel beenden: {0}
+18 opinión y +8 confianza con {0}|+18 opinion and +8 trust with {0}|+18 de opinião e +8 de confiança com {0}|+18 d’opinion et +8 de confiance ({0})|+18 Ansehen und +8 Vertrauen ({0})
−25 opinión y −10 confianza con {0}|−25 opinion and −10 trust with {0}|−25 de opinião e −10 de confiança com {0}|−25 d’opinion et −10 de confiance ({0})|−25 Ansehen und −10 Vertrauen ({0})
Imponer embargo a {0}|Impose an embargo: {0}|Impor embargo: {0}|Imposer un embargo : {0}|Embargo verhängen: {0}
Embargo contra {0}|Embargo: {0}|Embargo: {0}|Embargo : {0}|Embargo: {0}
+20 opinión con {0}|+20 opinion with {0}|+20 de opinião com {0}|+20 d’opinion ({0})|+20 Ansehen ({0})
Mantienes ambos acuerdos. La tensión diplomática aumenta.|You keep both agreements. Diplomatic tension rises.|Manténs ambos os acordos. A tensão diplomática aumenta.|Tu maintiens les deux accords. La tension diplomatique monte.|Du behältst beide Abkommen. Die diplomatische Spannung steigt.
Cortas el comercio con {0}. {1} lo celebra.|Trade ended: {0}. {1} welcomes it.|Comércio cortado: {0}. {1} celebra a decisão.|Commerce rompu : {0}. {1} s’en réjouit.|Handel beendet: {0}. {1} begrüßt das.
Cortas el comercio con {0}. {1} lo celebran.|Trade ended: {0}. {1} welcome it.|Comércio cortado: {0}. {1} celebram a decisão.|Commerce rompu : {0}. {1} s’en réjouissent.|Handel beendet: {0}. {1} begrüßen das.
Impones un embargo comercial a {0} en apoyo a {1}.|Trade embargo imposed: {0}. You side with: {1}.|Embargo comercial imposto: {0}. Apoias: {1}.|Embargo commercial imposé : {0}. Tu soutiens : {1}.|Handelsembargo verhängt: {0}. Du unterstützt: {1}.
Llamada defensiva de {0}|Call to defence: {0}|Pedido de defesa: {0}|Appel à la défense : {0}|Bündnisfall: {0}
{0} ha atacado a {1}. {2} invoca vuestro pacto y pide que entres en guerra a su lado.|Attacker: {0}. Victim: {1}. {2} invokes your pact and asks you to join the war on their side.|Atacante: {0}. Vítima: {1}. {2} invoca o vosso pacto e pede que entres na guerra ao seu lado.|Agresseur : {0}. Victime : {1}. {2} invoque votre pacte et te demande d’entrer en guerre à ses côtés.|Angreifer: {0}. Opfer: {1}. {2} beruft sich auf euren Pakt und bittet dich, an ihrer Seite in den Krieg zu ziehen.
Cumplir el pacto y declarar guerra a {0}|Honour the pact and declare war: {0}|Cumprir o pacto e declarar guerra: {0}|Honorer le pacte et déclarer la guerre : {0}|Den Pakt erfüllen und Krieg erklären: {0}
Entras en guerra contra {0}|You go to war: {0}|Entras em guerra: {0}|Tu entres en guerre : {0}|Du ziehst in den Krieg: {0}
+25 opinión y +15 confianza con {0}|+25 opinion and +15 trust with {0}|+25 de opinião e +15 de confiança com {0}|+25 d’opinion et +15 de confiance ({0})|+25 Ansehen und +15 Vertrauen ({0})
Cumples tu pacto con {0} y entras en guerra contra {1}.|You honour your pact with {0} and go to war against {1}.|Cumpres o teu pacto com {0} e entras em guerra contra {1}.|Tu honores ton pacte avec {0} et entres en guerre contre {1}.|Du erfüllst deinen Pakt. Verbündet: {0}. Gegner: {1}.
Honras tu palabra y entras en guerra contra {0}.|You keep your word and go to war: {0}.|Honras a tua palavra e entras em guerra: {0}.|Tu tiens parole et entres en guerre : {0}.|Du hältst dein Wort und ziehst in den Krieg: {0}.
Abandonar el pacto|Abandon the pact|Abandonar o pacto|Abandonner le pacte|Den Pakt aufgeben
Rompes el acuerdo|You break the agreement|Rompes o acordo|Tu romps l’accord|Du brichst das Abkommen
−35 opinión, −20 confianza y −10 confianza global|−35 opinion, −20 trust and −10 global trust|−35 de opinião, −20 de confiança e −10 de confiança global|−35 d’opinion, −20 de confiance et −10 de confiance globale|−35 Ansehen, −20 Vertrauen und −10 globales Vertrauen
Te niegas a intervenir. Tu reputación diplomática se resiente en toda la galaxia.|You refuse to intervene. Your diplomatic reputation suffers across the galaxy.|Recusas-te a intervir. A tua reputação diplomática ressente-se em toda a galáxia.|Tu refuses d’intervenir. Ta réputation diplomatique en pâtit dans toute la galaxie.|Du weigerst dich einzugreifen. Dein diplomatischer Ruf leidet in der ganzen Galaxis.
Piratas en la frontera|Pirates on the border|Piratas na fronteira|Pirates à la frontière|Piraten an der Grenze
Corsarios sin bandera han levantado una base armada en {0}. Asaltan rutas comerciales y colonias poco defendidas.|Corsairs without a flag have built an armed base at {0}. They raid trade routes and poorly defended colonies.|Corsários sem bandeira ergueram uma base armada em {0}. Assaltam rotas comerciais e colónias mal defendidas.|Des corsaires sans pavillon ont bâti une base armée à {0}. Ils pillent les routes commerciales et les colonies mal défendues.|Freibeuter ohne Flagge haben bei {0} eine bewaffnete Basis errichtet. Sie überfallen Handelsrouten und schlecht verteidigte Kolonien.
Pagar peaje pirata|Pay the pirates’ toll|Pagar portagem aos piratas|Payer le péage des pirates|Den Piraten Wegzoll zahlen
120 créditos|120 credits|120 créditos|120 crédits|120 Credits
15 turnos de tregua con los piratas|15-turn truce with the pirates|15 turnos de trégua com os piratas|15 tours de trêve avec les pirates|15 Runden Waffenruhe mit den Piraten
Declarar caza libre|Declare open season|Declarar caça livre|Ouvrir la chasse|Die Jagd eröffnen
Destruye su base para cobrar un botín de 400 cr y 100 ciencia|Destroy their base to claim loot of 400 cr and 100 science|Destrói a sua base para obter um saque de 400 cr e 100 ciência|Détruis leur base pour toucher un butin de 400 cr et 100 science|Zerstöre ihre Basis für eine Beute von 400 cr und 100 Wissenschaft
Los corsarios aceptan el soborno y dejarán en paz tus mundos durante 15 turnos.|The corsairs accept the bribe and will leave your worlds alone for 15 turns.|Os corsários aceitam o suborno e deixarão os teus mundos em paz durante 15 turnos.|Les corsaires acceptent le pot-de-vin et laisseront tes mondes en paix pendant 15 tours.|Die Freibeuter nehmen das Bestechungsgeld und lassen deine Welten 15 Runden in Ruhe.
Localizas su guarida en {0}. Envía una flota de guerra para arrasar la base pirata.|You locate their lair at {0}. Send a war fleet to raze the pirate base.|Localizas o seu covil em {0}. Envia uma frota de guerra para arrasar a base pirata.|Tu localises leur repaire à {0}. Envoie une flotte de guerre raser la base pirate.|Du findest ihr Versteck bei {0}. Schicke eine Kriegsflotte, um die Piratenbasis zu vernichten.
Señal precursora (I/III)|Precursor signal (I/III)|Sinal precursor (I/III)|Signal des précurseurs (I/III)|Signal der Vorläufer (I/III)
Los sensores de {0} captan un pulso armónico en tres frecuencias idénticas a las ruinas más antiguas de la galaxia.|Sensors on {0} pick up a harmonic pulse on three frequencies identical to the oldest ruins in the galaxy.|Os sensores de {0} captam um pulso harmónico em três frequências idênticas às das ruínas mais antigas da galáxia.|Les capteurs de {0} détectent une impulsion harmonique sur trois fréquences identiques à celles des plus anciennes ruines de la galaxie.|Die Sensoren von {0} empfangen einen harmonischen Impuls auf drei Frequenzen, die denen der ältesten Ruinen der Galaxis gleichen.
Decodificar la señal|Decode the signal|Descodificar o sinal|Décoder le signal|Das Signal entschlüsseln
La investigación tardará unos turnos (continúa la cadena)|The research will take a few turns (continues the chain)|A investigação demorará alguns turnos (continua a cadeia)|La recherche prendra quelques tours (poursuit la chaîne)|Die Forschung dauert einige Runden (setzt die Kette fort)
Vender la grabación|Sell the recording|Vender a gravação|Vendre l’enregistrement|Die Aufzeichnung verkaufen
cierra la investigación|ends the research|encerra a investigação|clôt la recherche|beendet die Forschung
Tus criptógrafos aíslan la frecuencia portadora. Esperan triangular el origen en unos turnos.|Your cryptographers isolate the carrier frequency. They expect to triangulate the source in a few turns.|Os teus criptógrafos isolam a frequência portadora. Esperam triangular a origem dentro de alguns turnos.|Tes cryptographes isolent la fréquence porteuse. Ils espèrent trianguler l’origine en quelques tours.|Deine Kryptografen isolieren die Trägerfrequenz. In einigen Runden wollen sie die Quelle angepeilt haben.
Un consorcio académico paga 100 créditos por los datos.|An academic consortium pays 100 credits for the data.|Um consórcio académico paga 100 créditos pelos dados.|Un consortium universitaire paie 100 crédits pour les données.|Ein akademisches Konsortium zahlt 100 Credits für die Daten.
Señal precursora (II/III)|Precursor signal (II/III)|Sinal precursor (II/III)|Signal des précurseurs (II/III)|Signal der Vorläufer (II/III)
La triangulación apunta a una bóveda cuántica sellada en {0}. Todavía emite energía.|Triangulation points to a sealed quantum vault at {0}. It still gives off energy.|A triangulação aponta para um cofre quântico selado em {0}. Ainda emite energia.|La triangulation indique une chambre quantique scellée à {0}. Elle émet encore de l’énergie.|Die Peilung führt zu einer versiegelten Quantenkammer auf {0}. Sie strahlt noch Energie ab.
Financiar una expedición|Fund an expedition|Financiar uma expedição|Financer une expédition|Eine Expedition finanzieren
abre la bóveda en unos turnos|opens the vault in a few turns|abre o cofre dentro de alguns turnos|ouvre la chambre en quelques tours|öffnet die Kammer in einigen Runden
Recoger solo datos orbitales|Collect only orbital data|Recolher apenas dados orbitais|Ne recueillir que des données orbitales|Nur Orbitaldaten sammeln
El equipo zarpa hacia {0}. En pocos turnos intentarán abrir la bóveda.|The team sets out for {0}. In a few turns they will try to open the vault.|A equipa parte para {0}. Dentro de poucos turnos tentará abrir o cofre.|L’équipe part pour {0}. Dans quelques tours, elle tentera d’ouvrir la chambre.|Das Team bricht nach {0} auf. In wenigen Runden will es die Kammer öffnen.
Obtienes 90 de investigación sin arriesgar recursos.|You gain 90 research without risking resources.|Obténs 90 de investigação sem arriscar recursos.|Tu obtiens 90 de recherche sans risquer de ressources.|Du erhältst 90 Forschung, ohne Ressourcen zu riskieren.
La bóveda precursora (III/III)|The precursor vault (III/III)|O cofre precursor (III/III)|La chambre des précurseurs (III/III)|Die Kammer der Vorläufer (III/III)
Las puertas cuánticas de {0} ceden al fin. Dentro aguardan tres reliquias intactas, pero el núcleo solo mantendrá energía para recuperar una.|The quantum gates of {0} finally give way. Three intact relics await inside, but the core only has enough power left to recover one.|As portas quânticas de {0} cedem por fim. Lá dentro aguardam três relíquias intactas, mas o núcleo só terá energia para recuperar uma.|Les portes quantiques de {0} cèdent enfin. Trois reliques intactes attendent à l’intérieur, mais le noyau n’a d’énergie que pour en récupérer une.|Die Quantentore von {0} geben endlich nach. Drinnen warten drei unversehrte Relikte, doch die Energie des Kerns reicht nur für eines.
Archivo tecnológico|Technology archive|Arquivo tecnológico|Archives technologiques|Technologiearchiv
Astillero oculto|Hidden shipyard|Estaleiro oculto|Chantier caché|Verborgene Werft
Ganas un Crucero precursor en tu mundo natal|You gain a Precursor cruiser on your homeworld|Ganhas um Cruzador precursor no teu mundo natal|Tu gagnes un croiseur des précurseurs sur ton monde natal|Du erhältst einen Vorläuferkreuzer auf deiner Heimatwelt
Núcleo de riqueza|Core of riches|Núcleo de riqueza|Noyau de richesses|Kern des Reichtums
+500 créditos y +500 mineral en tu mundo natal|+500 credits and +500 ore on your homeworld|+500 créditos e +500 minério no teu mundo natal|+500 crédits et +500 minerai sur ton monde natal|+500 Credits und +500 Erz auf deiner Heimatwelt
Abres la bóveda precursora y recuperas su archivo científico.|You open the precursor vault and recover its scientific archive.|Abres o cofre precursor e recuperas o seu arquivo científico.|Tu ouvres la chambre des précurseurs et récupères ses archives scientifiques.|Du öffnest die Kammer der Vorläufer und birgst ihr wissenschaftliches Archiv.
Primer hallazgo: {0} sube al nivel {1}. Segundo hallazgo: {2} sube al nivel {3}.|First find: {0} rises to level {1}. Second find: {2} rises to level {3}.|Primeiro achado: {0} sobe ao nível {1}. Segundo achado: {2} sobe ao nível {3}.|Première trouvaille : {0} passe au niveau {1}. Seconde trouvaille : {2} passe au niveau {3}.|Erster Fund: {0} steigt auf Stufe {1}. Zweiter Fund: {2} steigt auf Stufe {3}.
Primer hallazgo: {0} sube al nivel {1}. Segundo hallazgo: +100 de investigación.|First find: {0} rises to level {1}. Second find: +100 research.|Primeiro achado: {0} sobe ao nível {1}. Segundo achado: +100 de investigação.|Première trouvaille : {0} passe au niveau {1}. Seconde trouvaille : +100 de recherche.|Erster Fund: {0} steigt auf Stufe {1}. Zweiter Fund: +100 Forschung.
Primer hallazgo: +100 de investigación. Segundo hallazgo: +100 de investigación.|First find: +100 research. Second find: +100 research.|Primeiro achado: +100 de investigação. Segundo achado: +100 de investigação.|Première trouvaille : +100 de recherche. Seconde trouvaille : +100 de recherche.|Erster Fund: +100 Forschung. Zweiter Fund: +100 Forschung.
Reactivas un Crucero precursor de la bóveda.|You reactivate a Precursor cruiser from the vault.|Reativas um Cruzador precursor do cofre.|Tu réactives un croiseur des précurseurs de la chambre.|Du nimmst einen Vorläuferkreuzer aus der Kammer wieder in Betrieb.
Un Crucero de tecnología avanzada se incorpora a tu flota en tu mundo natal.|A cruiser with advanced technology joins your fleet on your homeworld.|Um Cruzador de tecnologia avançada junta-se à tua frota no teu mundo natal.|Un croiseur de technologie avancée rejoint ta flotte sur ton monde natal.|Ein Kreuzer mit fortschrittlicher Technik stößt auf deiner Heimatwelt zu deiner Flotte.
Crucero precursor|Precursor cruiser|Cruzador precursor|Croiseur des précurseurs|Vorläuferkreuzer
Recuperas el tesoro mineral de la bóveda precursora.|You recover the mineral treasure of the precursor vault.|Recuperas o tesouro mineral do cofre precursor.|Tu récupères le trésor minéral de la chambre des précurseurs.|Du birgst den Mineralschatz aus der Kammer der Vorläufer.
+500 créditos y +500 de mineral almacenados en tu mundo natal.|+500 credits and +500 ore stored on your homeworld.|+500 créditos e +500 de minério armazenados no teu mundo natal.|+500 crédits et +500 de minerai stockés sur ton monde natal.|+500 Credits und +500 Erz auf deiner Heimatwelt eingelagert.
Flotilla errante (I/III)|Wandering flotilla (I/III)|Flotilha errante (I/III)|Flottille errante (I/III)|Irrende Flottille (I/III)
Mercaderes nómadas sin bandera piden permiso para atracar en {0} y abrir un mercado temporal.|Nomadic merchants without a flag ask permission to dock at {0} and open a temporary market.|Mercadores nómadas sem bandeira pedem licença para atracar em {0} e abrir um mercado temporário.|Des marchands nomades sans pavillon demandent à accoster à {0} pour ouvrir un marché temporaire.|Nomadische Händler ohne Flagge bitten um Erlaubnis, bei {0} anzulegen und einen Markt auf Zeit zu eröffnen.
Conceder puerto franco|Grant free port status|Conceder porto franco|Accorder un port franc|Freihafen gewähren
Podría abrir una gran ruta comercial (continúa la cadena)|Could open a great trade route (continues the chain)|Poderá abrir uma grande rota comercial (continua a cadeia)|Pourrait ouvrir une grande route commerciale (poursuit la chaîne)|Könnte eine große Handelsroute eröffnen (setzt die Kette fort)
Cobrar arancel de paso|Charge a transit fee|Cobrar taxa de passagem|Percevoir un droit de passage|Durchgangszoll erheben
La flotilla atraca y promete regresar con una propuesta mayor.|The flotilla docks and promises to return with a bigger proposal.|A flotilha atraca e promete regressar com uma proposta maior.|La flottille accoste et promet de revenir avec une offre plus ambitieuse.|Die Flottille legt an und verspricht, mit einem größeren Angebot zurückzukehren.
Recaudas 110 créditos y los mercaderes siguen su viaje.|You collect 110 credits and the merchants continue their journey.|Arrecadas 110 créditos e os mercadores seguem viagem.|Tu perçois 110 crédits et les marchands poursuivent leur voyage.|Du nimmst 110 Credits ein, und die Händler ziehen weiter.
El mercado oculto (II/III)|The hidden market (II/III)|O mercado oculto (II/III)|Le marché caché (II/III)|Der verborgene Markt (II/III)
Los mercaderes regresan a {0}: proponen financiar un convoy hacia un enclave libre de impuestos.|The merchants return to {0}: they propose funding a convoy to a tax-free enclave.|Os mercadores regressam a {0}: propõem financiar uma caravana até um enclave livre de impostos.|Les marchands reviennent à {0} : ils proposent de financer un convoi vers une enclave sans taxes.|Die Händler kehren nach {0} zurück und schlagen vor, einen Konvoi in eine steuerfreie Enklave zu finanzieren.
Invertir en el convoy|Invest in the convoy|Investir na caravana|Investir dans le convoi|In den Konvoi investieren
gran recompensa en unos turnos|great reward in a few turns|grande recompensa dentro de alguns turnos|grande récompense dans quelques tours|große Belohnung in einigen Runden
Comprar sus cartas estelares|Buy their star charts|Comprar as suas cartas estelares|Acheter leurs cartes stellaires|Ihre Sternkarten kaufen
Revela planetas cercanos y +60 créditos|Reveals nearby planets and +60 credits|Revela planetas próximos e +60 créditos|Révèle des planètes proches et +60 crédits|Enthüllt nahe Planeten und +60 Credits
El convoy parte cargado de manufacturas. Pronto llegarán noticias.|The convoy leaves laden with goods. News will arrive soon.|A caravana parte carregada de manufaturas. Em breve chegarão notícias.|Le convoi part chargé de marchandises. Des nouvelles arriveront bientôt.|Der Konvoi bricht voll beladen auf. Bald gibt es Neuigkeiten.
Recibes 60 créditos y cartas de {0} planeta(s).|You receive 60 credits and star charts. Planets revealed: {0}.|Recebes 60 créditos e cartas estelares. Planetas revelados: {0}.|Tu reçois 60 crédits et des cartes stellaires. Planètes révélées : {0}.|Du erhältst 60 Credits und Sternkarten. Enthüllte Planeten: {0}.
Éxito del convoy (III/III)|Convoy success (III/III)|Êxito da caravana (III/III)|Succès du convoi (III/III)|Erfolg des Konvois (III/III)
El convoy comercial vuelve triunfante a {0} con las bodegas llenas y escolta armada.|The trade convoy returns to {0} in triumph, with full holds and an armed escort.|A caravana comercial regressa triunfante a {0} com os porões cheios e escolta armada.|Le convoi commercial revient triomphant à {0}, les cales pleines et sous escorte armée.|Der Handelskonvoi kehrt im Triumph nach {0} zurück, mit vollen Laderäumen und bewaffnetem Geleit.
Cobrar dividendos e industria|Collect dividends and industry|Receber dividendos e indústria|Toucher des dividendes et de l’industrie|Dividenden und Industrie kassieren
+480 créditos y +5 fábricas en tu mundo natal|+480 credits and +5 factories on your homeworld|+480 créditos e +5 fábricas no teu mundo natal|+480 crédits et +5 usines sur ton monde natal|+480 Credits und +5 Fabriken auf deiner Heimatwelt
Contratar su escolta|Hire their escort|Contratar a sua escolta|Engager leur escorte|Ihr Geleit anheuern
+2 fragatas modernizadas en tu mundo natal|+2 modernised frigates on your homeworld|+2 fragatas modernizadas no teu mundo natal|+2 frégates modernisées sur ton monde natal|+2 modernisierte Fregatten auf deiner Heimatwelt
Tu ruta comercial secreta genera una fortuna galáctica.|Your secret trade route earns a galactic fortune.|A tua rota comercial secreta gera uma fortuna galáctica.|Ta route commerciale secrète rapporte une fortune galactique.|Deine geheime Handelsroute bringt ein galaktisches Vermögen ein.
+480 créditos y +5 fábricas en tu mundo natal.|+480 credits and +5 factories on your homeworld.|+480 créditos e +5 fábricas no teu mundo natal.|+480 crédits et +5 usines sur ton monde natal.|+480 Credits und +5 Fabriken auf deiner Heimatwelt.
Contratas a la escolta veterana de la flotilla mercante.|You hire the merchant flotilla’s veteran escort.|Contratas a escolta veterana da flotilha mercante.|Tu engages l’escorte vétérane de la flottille marchande.|Du heuerst das erfahrene Geleit der Handelsflottille an.
Dos fragatas con tu tecnología actual se unen a tu flota.|Two frigates with your current technology join your fleet.|Duas fragatas com a tua tecnologia atual juntam-se à tua frota.|Deux frégates dotées de ta technologie actuelle rejoignent ta flotte.|Zwei Fregatten mit deiner aktuellen Technik schließen sich deiner Flotte an.
Ecos de la colmena (I/III)|Echoes of the hive (I/III)|Ecos da colmeia (I/III)|Échos de la ruche (I/III)|Echos des Schwarms (I/III)
Una sonda biológica dormida aparece en órbita de {0} con embriones de ecosistemas extintos.|A dormant biological probe appears in orbit around {0}, carrying embryos of extinct ecosystems.|Uma sonda biológica adormecida surge em órbita de {0} com embriões de ecossistemas extintos.|Une sonde biologique endormie apparaît en orbite autour de {0} avec des embryons d’écosystèmes éteints.|Im Orbit von {0} taucht eine schlafende Biosonde mit Embryonen ausgestorbener Ökosysteme auf.
Despertar el archivo en cuarentena|Awaken the archive in quarantine|Despertar o arquivo em quarentena|Réveiller les archives en quarantaine|Das Archiv unter Quarantäne wecken
Avance biológico en preparación (continúa la cadena)|Biological breakthrough under way (continues the chain)|Avanço biológico em preparação (continua a cadeia)|Avancée biologique en préparation (poursuit la chaîne)|Biologischer Durchbruch in Vorbereitung (setzt die Kette fort)
Desmantelarla por seguridad|Dismantle it for safety|Desmantelá-la por segurança|La démanteler par sécurité|Sie sicherheitshalber zerlegen
Tus biólogos inician el cultivo controlado en órbita.|Your biologists begin controlled cultivation in orbit.|Os teus biólogos iniciam o cultivo controlado em órbita.|Tes biologistes lancent la culture contrôlée en orbite.|Deine Biologen beginnen im Orbit mit der kontrollierten Zucht.
Analizas su estructura sin riesgos. +70 de investigación.|You analyse its structure without risk. +70 research.|Analisas a sua estrutura sem riscos. +70 de investigação.|Tu analyses sa structure sans risque. +70 de recherche.|Du untersuchst ihren Aufbau gefahrlos. +70 Forschung.
Mutación adaptativa (II/III)|Adaptive mutation (II/III)|Mutação adaptativa (II/III)|Mutation adaptative (II/III)|Adaptive Mutation (II/III)
Los ecosistemas de la sonda de {0} sintetizan simbiontes capaces de adaptar colonias a climas hostiles.|The ecosystems from the probe at {0} synthesise symbionts able to adapt colonies to hostile climates.|Os ecossistemas da sonda de {0} sintetizam simbiontes capazes de adaptar colónias a climas hostis.|Les écosystèmes de la sonde de {0} synthétisent des symbiotes capables d’adapter les colonies aux climats hostiles.|Die Ökosysteme der Sonde von {0} erzeugen Symbionten, die Kolonien an feindliche Klimate anpassen können.
Completar el ensayo clínico|Complete the clinical trial|Concluir o ensaio clínico|Terminer l’essai clinique|Die klinische Studie abschließen
gran avance biológico|major biological breakthrough|grande avanço biológico|grande avancée biologique|großer biologischer Durchbruch
Compartir el hallazgo con un rival|Share the discovery with a rival|Partilhar a descoberta com um rival|Partager la découverte avec un rival|Den Fund mit einem Rivalen teilen
+20 de opinión con un imperio conocido|+20 opinion with a known empire|+20 de opinião com um império conhecido|+20 d’opinion auprès d’un empire connu|+20 Ansehen bei einem bekannten Imperium
Los ensayos avanzan a gran ritmo en tus laboratorios.|The trials advance quickly in your laboratories.|Os ensaios avançam a grande ritmo nos teus laboratórios.|Les essais avancent à grands pas dans tes laboratoires.|Die Versuche kommen in deinen Laboren zügig voran.
{0} agradece el gesto: su opinión sobre ti mejora mucho.|{0}: the gesture is appreciated and their opinion of you improves greatly.|{0}: o gesto é apreciado e a sua opinião sobre ti melhora muito.|{0} : le geste est apprécié et leur opinion de toi s’améliore nettement.|{0}: Man schätzt die Geste, und die Meinung über dich steigt deutlich.
Sin rivales conocidos, guardas el avance: +80 de investigación.|With no known rivals, you keep the breakthrough: +80 research.|Sem rivais conhecidos, guardas o avanço: +80 de investigação.|Sans rival connu, tu gardes la découverte : +80 de recherche.|Ohne bekannte Rivalen behältst du den Durchbruch für dich: +80 Forschung.
Salto bioingeniero (III/III)|Bioengineering leap (III/III)|Salto de bioengenharia (III/III)|Bond bio-ingénierique (III/III)|Biotechnischer Sprung (III/III)
Los simbiontes de {0} son totalmente estables. Tus científicos pueden aplicar el descubrimiento de dos formas.|The symbionts of {0} are fully stable. Your scientists can apply the discovery in two ways.|Os simbiontes de {0} são totalmente estáveis. Os teus cientistas podem aplicar a descoberta de duas formas.|Les symbiotes de {0} sont totalement stables. Tes scientifiques peuvent appliquer la découverte de deux façons.|Die Symbionten von {0} sind völlig stabil. Deine Wissenschaftler können die Entdeckung auf zwei Arten nutzen.
Salto evolutivo|Evolutionary leap|Salto evolutivo|Bond évolutif|Evolutionärer Sprung
+1 nivel de Biología y +40k de población en tu mundo natal|+1 Biology level and +40k population on your homeworld|+1 nível de Biologia e +40k de população no teu mundo natal|+1 niveau de biologie et +40k de population sur ton monde natal|+1 Stufe Biologie und +40k Bevölkerung auf deiner Heimatwelt
Terraformación instantánea|Instant terraforming|Terraformação instantânea|Terraformation instantanée|Sofortiges Terraforming
Un planeta tuyo pasa a tu clima ideal y se purifica|One of your planets gains your ideal climate and is purified|Um planeta teu passa a ter o teu clima ideal e é purificado|L’une de tes planètes adopte ton climat idéal et se purifie|Einer deiner Planeten erhält dein Idealklima und wird gereinigt
Culminas el salto bioingeniero de los ecos perdidos.|You complete the bioengineering leap of the lost echoes.|Culminas o salto de bioengenharia dos ecos perdidos.|Tu achèves le bond bio-ingénierique des échos perdus.|Du vollendest den biotechnischen Sprung der verlorenen Echos.
Biología alcanza el nivel {0} y tu mundo natal gana 40k habitantes.|Biology reaches level {0} and your homeworld gains 40k inhabitants.|A Biologia atinge o nível {0} e o teu mundo natal ganha 40k habitantes.|La biologie atteint le niveau {0} et ton monde natal gagne 40k habitants.|Biologie erreicht Stufe {0}, und deine Heimatwelt gewinnt 40k Einwohner.
Terraformación bioingeniera instantánea en {0}.|Instant bioengineered terraforming on {0}.|Terraformação instantânea por bioengenharia em {0}.|Terraformation bio-ingénierique instantanée sur {0}.|Sofortiges biotechnisches Terraforming auf {0}.
{0} alcanza tu clima ideal ({1}°) al instante.|{0} instantly reaches your ideal climate ({1}°).|{0} atinge o teu clima ideal ({1}°) num instante.|{0} atteint instantanément ton climat idéal ({1}°).|{0} erreicht sofort dein Idealklima ({1}°).
Todas tus colonias ya son ideales: obtienes +160 de investigación.|All your colonies are already ideal: you gain +160 research.|Todas as tuas colónias já são ideais: obténs +160 de investigação.|Toutes tes colonies sont déjà idéales : tu obtiens +160 de recherche.|Alle deine Kolonien sind bereits ideal: Du erhältst +160 Forschung.
¡Crisis Galáctica: {0}!|Galactic Crisis: {0}!|Crise Galáctica: {0}!|Crise galactique : {0} !|Galaktische Krise: {0}!
Una fuerza apocalíptica —{0}— ha irrumpido en {1} y purgará cualquier mundo a su paso hasta que caiga su Nexo. {2} Todos los imperios aparcan sus rencillas (+25 opinión).|An apocalyptic force —{0}— has burst into {1} and will purge every world in its path until its Nexus falls. {2} All empires set aside their quarrels (+25 opinion).|Uma força apocalíptica —{0}— irrompeu em {1} e purgará qualquer mundo no seu caminho até o seu Nexo cair. {2} Todos os impérios põem de lado as suas desavenças (+25 de opinião).|Une force apocalyptique —{0}— a surgi à {1} et purgera tous les mondes sur son passage jusqu’à la chute de son Nexus. {2} Tous les empires mettent de côté leurs querelles (+25 d’opinion).|Eine apokalyptische Macht —{0}— ist bei {1} eingefallen und wird jede Welt auf ihrem Weg auslöschen, bis ihr Nexus fällt. {2} Alle Imperien legen ihren Streit beiseite (+25 Ansehen).
Llamamiento a la unión galáctica|Call for galactic unity|Apelo à união galáctica|Appel à l’union galactique|Aufruf zur galaktischen Einheit
+100 cohesión y +15 opinión adicional con imperios conocidos|+100 cohesion and +15 extra opinion with known empires|+100 coesão e +15 de opinião adicional com impérios conhecidos|+100 cohésion et +15 d’opinion supplémentaire auprès des empires connus|+100 Zusammenhalt und +15 zusätzliches Ansehen bei bekannten Imperien
La galaxia cierra filas ante la amenaza. +100 cohesión y +15 opinión.|The galaxy closes ranks against the threat. +100 cohesion and +15 opinion.|A galáxia cerra fileiras perante a ameaça. +100 coesão e +15 de opinião.|La galaxie serre les rangs face à la menace. +100 cohésion et +15 d’opinion.|Die Galaxis schließt angesichts der Bedrohung die Reihen. +100 Zusammenhalt und +15 Ansehen.
Protocolo de defensa de emergencia|Emergency defence protocol|Protocolo de defesa de emergência|Protocole de défense d’urgence|Notfall-Verteidigungsprotokoll
+200 créditos y +3 defensas en tu mundo natal|+200 credits and +3 defences on your homeworld|+200 créditos e +3 defesas no teu mundo natal|+200 crédits et +3 défenses sur ton monde natal|+200 Credits und +3 Verteidigung auf deiner Heimatwelt
Refuerzas tu capital y liberas fondos bélicos: +200 créditos y +3 defensas.|You reinforce your capital and release war funds: +200 credits and +3 defences.|Reforças a tua capital e libertas fundos de guerra: +200 créditos e +3 defesas.|Tu renforces ta capitale et débloques des fonds de guerre : +200 crédits et +3 défenses.|Du verstärkst deine Hauptwelt und gibst Kriegsmittel frei: +200 Credits und +3 Verteidigung.
Secuelas de la Crisis Galáctica|Aftermath of the Galactic Crisis|Sequelas da Crise Galáctica|Séquelles de la Crise galactique|Nachwirkungen der Galaktischen Krise
Con la destrucción del Nexo, la galaxia respira aliviada, pero el vacío de poder y los restos tecnológicos marcarán la nueva era. ¿Cómo liderará tu imperio el futuro?|With the Nexus destroyed, the galaxy breathes a sigh of relief, but the power vacuum and the technological remains will shape the new era. How will your empire lead the future?|Com a destruição do Nexo, a galáxia respira de alívio, mas o vazio de poder e os restos tecnológicos marcarão a nova era. Como liderará o teu império o futuro?|Le Nexus détruit, la galaxie respire, mais le vide du pouvoir et les vestiges technologiques marqueront la nouvelle ère. Comment ton empire mènera-t-il l’avenir ?|Nach der Zerstörung des Nexus atmet die Galaxis auf, doch das Machtvakuum und die technischen Überreste werden das neue Zeitalter prägen. Wie wird dein Imperium die Zukunft gestalten?
Era de Reconstrucción|Age of Reconstruction|Era de Reconstrução|Ère de la Reconstruction|Zeitalter des Wiederaufbaus
Secuela permanente: +15 % ingresos y +15 opinión con todos los imperios|Permanent effect: +15% income and +15 opinion with all empires|Sequela permanente: +15 % rendimentos e +15 de opinião com todos os impérios|Effet permanent : +15 % de revenus et +15 d’opinion auprès de tous les empires|Dauerhafte Wirkung: +15 % Einnahmen und +15 Ansehen bei allen Imperien
Hegemonía Bélica|Military Hegemony|Hegemonia Bélica|Hégémonie guerrière|Kriegerische Hegemonie
Secuela permanente: +12 % ataque naval y −10 % coste de naves|Permanent effect: +12% naval attack and −10% ship cost|Sequela permanente: +12 % ataque naval e −10 % custo de naves|Effet permanent : +12 % d’attaque navale et −10 % de coût des vaisseaux|Dauerhafte Wirkung: +12 % Flottenangriff und −10 % Schiffskosten
Inauguras la Era de Reconstrucción tras la Crisis.|You usher in the Age of Reconstruction after the Crisis.|Inauguras a Era de Reconstrução após a Crise.|Tu inaugures l’Ère de la Reconstruction après la Crise.|Du leitest nach der Krise das Zeitalter des Wiederaufbaus ein.
Impulsas tratados de reconstrucción galáctica: +15 % ingresos permanentes y +15 opinión con todos.|You promote galactic reconstruction treaties: +15% permanent income and +15 opinion with everyone.|Promoves tratados de reconstrução galáctica: +15 % de rendimentos permanentes e +15 de opinião com todos.|Tu encourages des traités de reconstruction galactique : +15 % de revenus permanents et +15 d’opinion auprès de tous.|Du förderst galaktische Wiederaufbauverträge: dauerhaft +15 % Einnahmen und +15 Ansehen bei allen.
Instauras una Hegemonía Bélica con la tecnología de la Crisis.|You establish a Military Hegemony with the technology of the Crisis.|Instauras uma Hegemonia Bélica com a tecnologia da Crise.|Tu instaures une Hégémonie guerrière avec la technologie de la Crise.|Du errichtest mit der Technik der Krise eine Kriegerische Hegemonie.
Militarizas los restos del Nexo: +12 % ataque naval y −10 % coste de naves para el resto de la partida.|You militarise the remains of the Nexus: +12% naval attack and −10% ship cost for the rest of the game.|Militarizas os restos do Nexo: +12 % ataque naval e −10 % custo de naves para o resto do jogo.|Tu militarises les restes du Nexus : +12 % d’attaque navale et −10 % de coût des vaisseaux pour le reste de la partie.|Du militarisierst die Überreste des Nexus: +12 % Flottenangriff und −10 % Schiffskosten für den Rest der Partie.
Cadete|Cadet|Cadete|Cadet|Kadett
Completa el tutorial.|Complete the tutorial.|Completa o tutorial.|Termine le tutoriel.|Schließe das Tutorial ab.
Primeros pasos|First steps|Primeiros passos|Premiers pas|Erste Schritte
Funda tu primera colonia.|Found your first colony.|Funda a tua primeira colónia.|Fonde ta première colonie.|Gründe deine erste Kolonie.
Imperio en ciernes|Budding empire|Império em ascensão|Empire en devenir|Aufstrebendes Imperium
Gobierna 10 planetas a la vez.|Rule 10 planets at once.|Governa 10 planetas ao mesmo tempo.|Gouverne 10 planètes à la fois.|Beherrsche 10 Planeten zugleich.
Señor de las estrellas|Master of the stars|Senhor das estrelas|Maître des étoiles|Gebieter der Sterne
Gobierna 25 planetas a la vez.|Rule 25 planets at once.|Governa 25 planetas ao mesmo tempo.|Gouverne 25 planètes à la fois.|Beherrsche 25 Planeten zugleich.
Multitudes|Multitudes|Multidões|Multitudes|Menschenmassen
Alcanza 3.000k de población.|Reach a population of 3,000k.|Alcança 3.000k de população.|Atteins 3 000k de population.|Erreiche 3.000k Bevölkerung.
Mente brillante|Brilliant mind|Mente brilhante|Esprit brillant|Kluger Kopf
Lleva una rama de ciencia al nivel máximo.|Take a science branch to its maximum level.|Leva um ramo da ciência ao nível máximo.|Mène une branche scientifique à son niveau maximal.|Bringe einen Wissenschaftszweig auf die Höchststufe.
Bautismo de fuego|Baptism of fire|Batismo de fogo|Baptême du feu|Feuertaufe
Destruye tu primera nave enemiga.|Destroy your first enemy ship.|Destrói a tua primeira nave inimiga.|Détruis ton premier vaisseau ennemi.|Zerstöre dein erstes feindliches Schiff.
Azote del vacío|Scourge of the void|Flagelo do vazio|Fléau du vide|Geißel der Leere
Destruye 50 naves enemigas.|Destroy 50 enemy ships.|Destrói 50 naves inimigas.|Détruis 50 vaisseaux ennemis.|Zerstöre 50 feindliche Schiffe.
Desembarco|Landing|Desembarque|Débarquement|Landung
Ocupa un planeta enemigo con tus tropas.|Occupy an enemy planet with your troops.|Ocupa um planeta inimigo com as tuas tropas.|Occupe une planète ennemie avec tes troupes.|Besetze einen feindlichen Planeten mit deinen Truppen.
Al mando|In command|No comando|Aux commandes|Am Kommando
Nombra a tu primer almirante.|Appoint your first admiral.|Nomeia o teu primeiro almirante.|Nomme ton premier amiral.|Ernenne deinen ersten Admiral.
Tripulación de élite|Elite crew|Tripulação de elite|Équipage d’élite|Elitebesatzung
Consigue una nave de élite.|Obtain an elite ship.|Consegue uma nave de elite.|Obtiens un vaisseau d’élite.|Erhalte ein Eliteschiff.
Rama de olivo|Olive branch|Ramo de oliveira|Rameau d’olivier|Ölzweig
Firma la paz con un imperio.|Sign peace with an empire.|Assina a paz com um império.|Signe la paix avec un empire.|Schließe Frieden mit einem Imperium.
Comercia con tres imperios a la vez.|Trade with three empires at once.|Negoceia com três impérios ao mesmo tempo.|Commerce avec trois empires à la fois.|Treibe mit drei Imperien zugleich Handel.
Arqueología estelar|Stellar archaeology|Arqueologia estelar|Archéologie stellaire|Sternenarchäologie
Consigue una reliquia.|Obtain a relic.|Consegue uma relíquia.|Obtiens une relique.|Erhalte ein Relikt.
Obra titánica|Titanic work|Obra titânica|Œuvre titanesque|Gigantisches Werk
Termina un megaproyecto.|Complete a megaproject.|Termina um megaprojeto.|Achève un mégaprojet.|Stelle ein Megaprojekt fertig.
Amanecer|Dawn|Amanhecer|Aube|Morgendämmerung
Sigue en pie cuando la Crisis Galáctica sea derrotada.|Still be standing when the Galactic Crisis is defeated.|Continua de pé quando a Crise Galáctica for derrotada.|Sois encore debout quand la Crise galactique est vaincue.|Überstehe die Galaktische Krise, bis sie besiegt ist.
Larga vida|Long life|Longa vida|Longue vie|Langes Leben
Llega al turno 200.|Reach turn 200.|Chega ao turno 200.|Atteins le tour 200.|Erreiche Runde 200.
Contra todo pronóstico|Against all odds|Contra todas as expectativas|Contre toute attente|Allen Widrigkeiten zum Trotz
Gana en dificultad Difícil o Brutal.|Win on Hard or Brutal difficulty.|Ganha na dificuldade Difícil ou Brutal.|Gagne en difficulté Difficile ou Brutale.|Gewinne auf Schwer oder Brutal.
Desafío aceptado|Challenge accepted|Desafio aceite|Défi accepté|Herausforderung angenommen
Gana un desafío semanal.|Win a weekly challenge.|Ganha um desafio semanal.|Gagne un défi hebdomadaire.|Gewinne eine Wochenherausforderung.
Victoria por conquista|Conquest victory|Vitória por conquista|Victoire par conquête|Eroberungssieg
Elimina o somete como vasallos a todos los imperios rivales.|Eliminate or vassalise all rival empires.|Elimina ou submete como vassalos todos os impérios rivais.|Élimine ou vassalise tous les empires rivaux.|Vernichte alle rivalisierenden Imperien oder mache sie zu Vasallen.
Victoria por puntos|Points victory|Vitória por pontos|Victoire aux points|Punktesieg
Biología|Biology|Biologia|Biologie|Biologie
Diplomático|Diplomatic|Diplomático|Diplomate|Diplomatisch
Mercader|Mercantile|Mercador|Marchand|Händlerisch
Expansionista|Expansionist|Expansionista|Expansionniste|Expansionistisch
Agresivo|Aggressive|Agressivo|Agressif|Aggressiv
Tenaz|Tenacious|Tenaz|Tenace|Zäh
Enjambre del Abismo|Swarm of the Abyss|Enxame do Abismo|Essaim de l’Abîme|Schwarm des Abgrunds
Flota Autónoma Antigua|Ancient Autonomous Fleet|Frota Autónoma Antiga|Ancienne flotte autonome|Uralte autonome Flotte
Usa Misiles y Blindaje: contrarréstalo con Láser y Punto de defensa.|It uses Missiles and Armour: counter it with Lasers and Point Defence.|Usa Mísseis e Blindagem: contraria-o com Laser e Defesa de Ponto.|Il utilise Missiles et Blindage : contre-le avec Laser et Défense rapprochée.|Er nutzt Raketen und Panzerung: Kontere mit Laser und Punktverteidigung.
Usa Láser y Escudos: contrarréstala con Cinética y Escudos.|It uses Lasers and Shields: counter it with Kinetics and Shields.|Usa Laser e Escudos: contraria-a com Cinética e Escudos.|Elle utilise Laser et Boucliers : contre-la avec Cinétique et Boucliers.|Sie nutzt Laser und Schilde: Kontere mit Kinetik und Schilden.
Humanos|Humans|Humanos|Humains|Menschen
Solanos|Solans|Solanos|Solanes|Solaner
Jesuitas|Jesuits|Jesuítas|Jésuites|Jesuiten
Presidente Elías Varga|President Elías Varga|Presidente Elías Varga|Le président Elías Varga|Präsident Elías Varga
Señor de la guerra Sszar|Warlord Sszar|Senhor da guerra Sszar|Le seigneur de guerre Sszar|Kriegsherr Sszar
Reina Ktik-Ah|Queen Ktik-Ah|Rainha Ktik-Ah|La reine Ktik-Ah|Königin Ktik-Ah
Gran Mercader Oruno|Grand Merchant Oruno|Grande Mercador Oruno|Le grand marchand Oruno|Großhändler Oruno
El Coro de Ilith|The Choir of Ilith|O Coro de Ilith|Le Chœur d’Ilith|Der Chor von Ilith
Kan Durgo|Khan Durgo|Cã Durgo|Le khan Durgo|Khan Durgo
Padre General Tomás de Lira|Father General Tomás de Lira|Padre Geral Tomás de Lira|Le père général Tomás de Lira|Generaloberer Tomás de Lira
Marea Alta Sheluun|High Tide Sheluun|Maré Alta Sheluun|Marée Haute Sheluun|Hochflut Sheluun
Gran Roca Durmak|Great Rock Durmak|Grande Rocha Durmak|Grand Roc Durmak|Großer Fels Durmak
La Voz Única|The One Voice|A Voz Única|La Voix unique|Die Eine Stimme
Capitán Ysran Vel|Captain Ysran Vel|Capitão Ysran Vel|Le capitaine Ysran Vel|Kapitän Ysran Vel
El Primer Esporo|The First Spore|O Primeiro Esporo|La Première Spore|Die Erste Spore
Saludos, vecinos. La galaxia es grande: hay sitio para todos si sabemos hablar.|Greetings, neighbours. The galaxy is large: there is room for everyone if we know how to talk.|Saudações, vizinhos. A galáxia é grande: há lugar para todos se soubermos conversar.|Salutations, voisins. La galaxie est vaste : il y a de la place pour tous si nous savons nous parler.|Seid gegrüßt, Nachbarn. Die Galaxis ist groß: Es ist Platz für alle, wenn wir miteinander reden.
Nos habéis dejado sin alternativa.|You have left us no alternative.|Não nos deixastes alternativa.|Vous ne nous laissez pas le choix.|Ihr habt uns keine Wahl gelassen.
Huelo vuestro miedo a través del vacío. Interesante.|I smell your fear across the void. Interesting.|Sinto o cheiro do vosso medo através do vazio. Interessante.|Je flaire votre peur à travers le vide. Intéressant.|Ich rieche eure Angst durch die Leere. Interessant.
Vuestros mundos arderán bajo nuestras garras.|Your worlds will burn beneath our claws.|Os vossos mundos arderão sob as nossas garras.|Vos mondes brûleront sous nos griffes.|Eure Welten werden unter unseren Klauen brennen.
La Colmena crece. La Colmena observa. La Colmena decidirá.|The Hive grows. The Hive watches. The Hive will decide.|A Colmeia cresce. A Colmeia observa. A Colmeia decidirá.|La Ruche grandit. La Ruche observe. La Ruche décidera.|Der Schwarm wächst. Der Schwarm beobachtet. Der Schwarm wird entscheiden.
La Colmena necesita vuestros mundos.|The Hive needs your worlds.|A Colmeia precisa dos vossos mundos.|La Ruche a besoin de vos mondes.|Der Schwarm braucht eure Welten.
¡Clientes nuevos! Seguro que podemos hacer grandes negocios juntos.|New customers! I am sure we can do great business together.|Clientes novos! De certeza que podemos fazer grandes negócios juntos.|De nouveaux clients ! Nous ferons sûrement de belles affaires ensemble.|Neue Kunden! Wir werden sicher großartige Geschäfte machen.
Lamentablemente, la guerra también es un negocio.|Regrettably, war is also a business.|Infelizmente, a guerra também é um negócio.|Hélas, la guerre aussi est un commerce.|Leider ist auch der Krieg ein Geschäft.
Vuestra señal es nueva para nosotros. Queremos comprenderla.|Your signal is new to us. We wish to understand it.|O vosso sinal é novo para nós. Queremos compreendê-lo.|Votre signal nous est inconnu. Nous voulons le comprendre.|Euer Signal ist uns neu. Wir möchten es verstehen.
Hemos calculado que vuestra existencia es un riesgo.|We have calculated that your existence is a risk.|Calculámos que a vossa existência é um risco.|Nous avons calculé que votre existence est un risque.|Wir haben berechnet, dass eure Existenz ein Risiko ist.
Los clanes no se arrodillan. Veremos si vosotros sí.|The clans do not kneel. We shall see whether you do.|Os clãs não se ajoelham. Veremos se vós sim.|Les clans ne s’agenouillent pas. Nous verrons si vous le faites.|Die Clans knien nicht. Mal sehen, ob ihr es tut.
¡A la caza, clanes!|To the hunt, clans!|À caça, clãs!|À la chasse, clans !|Zur Jagd, Clans!
La paz sea con vosotros. Llevamos siglos fundando colegios entre las estrellas: quizá podamos aprender juntos.|Peace be with you. We have founded colleges among the stars for centuries: perhaps we can learn together.|A paz esteja convosco. Há séculos que fundamos colégios entre as estrelas: talvez possamos aprender juntos.|La paix soit avec vous. Depuis des siècles, nous fondons des collèges parmi les étoiles : peut-être pourrons-nous apprendre ensemble.|Friede sei mit euch. Seit Jahrhunderten gründen wir Kollegien zwischen den Sternen: Vielleicht können wir gemeinsam lernen.
Hemos agotado la vía de la razón. Que el cielo juzgue lo que viene.|We have exhausted the path of reason. May heaven judge what comes.|Esgotámos a via da razão. Que o céu julgue o que aí vem.|Nous avons épuisé la voie de la raison. Que le ciel juge ce qui vient.|Der Weg der Vernunft ist erschöpft. Möge der Himmel richten, was nun kommt.
Las corrientes nos traen hasta vosotros. Fluyamos juntos y prosperaremos.|The currents bring us to you. Let us flow together and we shall prosper.|As correntes trazem-nos até vós. Fluamos juntos e prosperaremos.|Les courants nous mènent à vous. Coulons ensemble et nous prospérerons.|Die Strömungen tragen uns zu euch. Lasst uns gemeinsam fließen und gedeihen.
Hasta el mar más tranquilo conoce la tormenta.|Even the calmest sea knows the storm.|Até o mar mais calmo conhece a tempestade.|Même la mer la plus calme connaît la tempête.|Selbst das ruhigste Meer kennt den Sturm.
Vuestros planetas parecen… nutritivos.|Your planets look… nourishing.|Os vossos planetas parecem… nutritivos.|Vos planètes ont l’air… nourrissantes.|Eure Planeten wirken … nahrhaft.
Os masticaremos como a la piedra.|We will chew you like stone.|Mastigar-vos-emos como pedra.|Nous vous mâcherons comme la pierre.|Wir werden euch zermalmen wie Stein.
Ya sabíamos que vendríais. Os escuchamos desde hace tiempo.|We knew you would come. We have been listening to you for some time.|Já sabíamos que viríeis. Escutamo-vos há muito tempo.|Nous savions que vous viendriez. Nous vous écoutons depuis longtemps.|Wir wussten, dass ihr kommt. Wir hören euch schon lange zu.
Vuestros pensamientos se han vuelto hostiles. Respondemos igual.|Your thoughts have turned hostile. We answer in kind.|Os vossos pensamentos tornaram-se hostis. Respondemos do mesmo modo.|Vos pensées sont devenues hostiles. Nous répondons de même.|Eure Gedanken sind feindselig geworden. Wir antworten ebenso.
No tenemos hogar, solo rumbo. ¿Qué rumbo tomáis vosotros?|We have no home, only a heading. What heading do you follow?|Não temos lar, só rumo. Que rumo tomais vós?|Nous n’avons pas de foyer, seulement un cap. Quel cap suivez-vous ?|Wir haben keine Heimat, nur einen Kurs. Welchen Kurs nehmt ihr?
La Armada nunca retrocede.|The Armada never retreats.|A Armada nunca recua.|L’Armada ne recule jamais.|Die Armada weicht niemals zurück.
Crecemos despacio. Crecemos siempre.|We grow slowly. We grow always.|Crescemos devagar. Crescemos sempre.|Nous grandissons lentement. Nous grandissons toujours.|Wir wachsen langsam. Wir wachsen immer.
Os cubriremos como cubrimos la roca.|We will cover you as we cover rock.|Cobrir-vos-emos como cobrimos a rocha.|Nous vous recouvrirons comme nous recouvrons la roche.|Wir werden euch überwuchern, wie wir den Fels überwuchern.
cambia cada lunes|changes every Monday|muda todas as segundas-feiras|change chaque lundi|wechselt jeden Montag
Juegas con|You play as|Jogas com|Tu joues avec|Du spielst
la galaxia es la misma para todos esta semana.|the galaxy is the same for everyone this week.|a galáxia é a mesma para todos esta semana.|la galaxie est la même pour tous cette semaine.|die Galaxis ist diese Woche für alle gleich.
Aún no lo has jugado.|You have not played it yet.|Ainda não o jogaste.|Tu ne l’as pas encore joué.|Du hast sie noch nicht gespielt.
Desafío de la semana {0}|Challenge of week {0}|Desafio da semana {0}|Défi de la semaine {0}|Herausforderung der Woche {0}
Partidas: {0}|Games: {0}|Partidas: {0}|Parties : {0}|Partien: {0}
mejor puntuación: {0}|best score: {0}|melhor pontuação: {0}|meilleur score : {0}|beste Punktzahl: {0}
¡ganado!|won!|ganho!|gagné !|gewonnen!
{0} de {1} conseguidos|{0} of {1} earned|{0} de {1} conseguidas|{0} sur {1} obtenus|{0} von {1} erreicht
Desafío semanal «{0}»: {1}|Weekly challenge “{0}”: {1}|Desafio semanal «{0}»: {1}|Défi hebdomadaire « {0} » : {1}|Wochenherausforderung „{0}“: {1}
diplomático|diplomatic|diplomático|diplomate|diplomatisch
mercader|mercantile|mercador|marchand|händlerisch
científico|scientific|científico|scientifique|wissenschaftlich
expansionista|expansionist|expansionista|expansionniste|expansionistisch
agresivo|aggressive|agressivo|agressif|aggressiv
Unión Terrana|Terran Union|União Terrana|Union terrienne|Terranische Union
la Unión Terrana|the Terran Union|a União Terrana|l’Union terrienne|Terranische Union
La Unión Terrana|The Terran Union|A União Terrana|L’Union terrienne|Terranische Union
Hegemonía Kessari|Kessari Hegemony|Hegemonia Kessari|Hégémonie kessari|Kessari-Hegemonie
la Hegemonía Kessari|the Kessari Hegemony|a Hegemonia Kessari|l’Hégémonie kessari|Kessari-Hegemonie
La Hegemonía Kessari|The Kessari Hegemony|A Hegemonia Kessari|L’Hégémonie kessari|Kessari-Hegemonie
Colmena Vey|Vey Hive|Colmeia Vey|Ruche Vey|Vey-Schwarm
la Colmena Vey|the Vey Hive|a Colmeia Vey|la Ruche Vey|Vey-Schwarm
La Colmena Vey|The Vey Hive|A Colmeia Vey|La Ruche Vey|Vey-Schwarm
Gremio Solano|Solan Guild|Grémio Solano|Guilde solane|Solanische Gilde
el Gremio Solano|the Solan Guild|o Grémio Solano|la Guilde solane|Solanische Gilde
El Gremio Solano|The Solan Guild|O Grémio Solano|La Guilde solane|Solanische Gilde
Concordia Lumini|Lumini Concord|Concórdia Lumini|Concorde lumini|Lumini-Konkordat
la Concordia Lumini|the Lumini Concord|a Concórdia Lumini|la Concorde lumini|Lumini-Konkordat
La Concordia Lumini|The Lumini Concord|A Concórdia Lumini|La Concorde lumini|Lumini-Konkordat
Clanes Tharn|Tharn Clans|Clãs Tharn|Clans tharn|Tharn-Clans
los Clanes Tharn|the Tharn Clans|os Clãs Tharn|les Clans tharn|Tharn-Clans
Los Clanes Tharn|The Tharn Clans|Os Clãs Tharn|Les Clans tharn|Tharn-Clans
Orden Jesuita|Jesuit Order|Ordem Jesuíta|Ordre jésuite|Jesuitenorden
la Orden Jesuita|the Jesuit Order|a Ordem Jesuíta|l’Ordre jésuite|Jesuitenorden
La Orden Jesuita|The Jesuit Order|A Ordem Jesuíta|L’Ordre jésuite|Jesuitenorden
Confluencia Ondari|Ondari Confluence|Confluência Ondari|Confluence ondari|Ondari-Konfluenz
la Confluencia Ondari|the Ondari Confluence|a Confluência Ondari|la Confluence ondari|Ondari-Konfluenz
La Confluencia Ondari|The Ondari Confluence|A Confluência Ondari|La Confluence ondari|Ondari-Konfluenz
Dominio Grakk|Grakk Dominion|Domínio Grakk|Dominion grakk|Grakk-Dominium
el Dominio Grakk|the Grakk Dominion|o Domínio Grakk|le Dominion grakk|Grakk-Dominium
El Dominio Grakk|The Grakk Dominion|O Domínio Grakk|Le Dominion grakk|Grakk-Dominium
Red Syllar|Syllar Network|Rede Syllar|Réseau syllar|Syllar-Netz
la Red Syllar|the Syllar Network|a Rede Syllar|le Réseau syllar|Syllar-Netz
La Red Syllar|The Syllar Network|A Rede Syllar|Le Réseau syllar|Syllar-Netz
Armada Varuun|Varuun Armada|Armada Varuun|Armada varuun|Varuun-Armada
la Armada Varuun|the Varuun Armada|a Armada Varuun|l’Armada varuun|Varuun-Armada
La Armada Varuun|The Varuun Armada|A Armada Varuun|L’Armada varuun|Varuun-Armada
Micelio Myrr|Myrr Mycelium|Micélio Myrr|Mycélium myrr|Myrr-Myzel
el Micelio Myrr|the Myrr Mycelium|o Micélio Myrr|le Mycélium myrr|Myrr-Myzel
El Micelio Myrr|The Myrr Mycelium|O Micélio Myrr|Le Mycélium myrr|Myrr-Myzel
un imperio desconocido|an unknown empire|um império desconhecido|un empire inconnu|ein unbekanntes Imperium
Galaxia grande con cinco rivales.|Large galaxy with five rivals.|Galáxia grande com cinco rivais.|Grande galaxie avec cinq rivaux.|Große Galaxis mit fünf Rivalen.
Rutas estelares y tres rivales difíciles.|Star lanes and three hard rivals.|Rotas estelares e três rivais difíceis.|Routes stellaires et trois rivaux difficiles.|Sternenrouten und drei schwere Rivalen.
Empiezas con la mitad de créditos y cuatro rivales.|You start with half the credits and four rivals.|Começas com metade dos créditos e quatro rivais.|Tu commences avec la moitié des crédits et quatre rivaux.|Du beginnst mit halb so vielen Credits und vier Rivalen.
Galaxia en anillo con dos rivales brutales.|Ring galaxy with two brutal rivals.|Galáxia em anel com dois rivais brutais.|Galaxie en anneau avec deux rivaux brutaux.|Ringgalaxis mit zwei brutalen Rivalen.
La partida termina en el turno 120.|The game ends on turn 120.|O jogo termina no turno 120.|La partie se termine au tour 120.|Die Partie endet in Runde 120.
Galaxia en cúmulos con rutas estelares.|Clustered galaxy with star lanes.|Galáxia em aglomerados com rotas estelares.|Galaxie en amas avec routes stellaires.|Galaxis mit Sternhaufen und Sternenrouten.
La sala de control del Anillo sobre {0} responde por fin a tus comandos.|The Ring’s control room above {0} finally answers your commands.|A sala de controlo do Anel sobre {0} responde finalmente aos teus comandos.|La salle de contrôle de l’Anneau, au-dessus de {0}, répond enfin à tes commandes.|Der Kontrollraum des Rings über {0} reagiert endlich auf deine Befehle.
Activar al Centinela del Anillo|Activate the Ring Sentinel|Ativar a Sentinela do Anel|Activer la Sentinelle de l’Anneau|Den Ringwächter aktivieren
Nave única «Centinela del Anillo» con Jefe Maestro (Ofensivo) y +150 ciencia|Unique ship “Ring Sentinel” with Master Chief (Offensive) and +150 science|Nave única «Sentinela do Anel» com o Master Chief (Ofensivo) e +150 ciência|Vaisseau unique « Sentinelle de l’Anneau » avec le Master Chief (Offensif) et +150 science|Einzigartiges Schiff „Ringwächter“ mit dem Master Chief (Offensiv) und +150 Wissenschaft
Descargar el Archivo Forerunner|Download the Forerunner Archive|Descarregar o Arquivo Forerunner|Télécharger les Archives Forerunner|Das Forerunner-Archiv herunterladen
+2 niveles de ciencia al azar|+2 random science levels|+2 níveis de ciência ao acaso|+2 niveaux de science au hasard|+2 zufällige Wissenschaftsstufen
Desmantelar sus reactores|Dismantle its reactors|Desmantelar os seus reatores|Démanteler ses réacteurs|Seine Reaktoren demontieren
+450 créditos y +40 cristal|+450 credits and +40 crystal|+450 créditos e +40 cristal|+450 crédits et +40 cristal|+450 Credits und +40 Kristall
Recuperas materiales exóticos del Anillo: +450 créditos y +40 cristal.|You recover exotic materials from the Ring: +450 credits and +40 crystal.|Recuperas materiais exóticos do Anel: +450 créditos e +40 cristal.|Tu récupères des matériaux exotiques de l’Anneau : +450 crédits et +40 cristal.|Du birgst exotische Materialien aus dem Ring: +450 Credits und +40 Kristall.
Archivo I: {0} sube al nivel {1}. Archivo II: {2} sube al nivel {3}.|Archive I: {0} rises to level {1}. Archive II: {2} rises to level {3}.|Arquivo I: {0} sobe ao nível {1}. Arquivo II: {2} sobe ao nível {3}.|Archive I : {0} passe au niveau {1}. Archive II : {2} passe au niveau {3}.|Archiv I: {0} steigt auf Stufe {1}. Archiv II: {2} steigt auf Stufe {3}.
Archivo I: {0} sube al nivel {1}. Archivo II: +100 de investigación.|Archive I: {0} rises to level {1}. Archive II: +100 research.|Arquivo I: {0} sobe ao nível {1}. Arquivo II: +100 de investigação.|Archive I : {0} passe au niveau {1}. Archive II : +100 de recherche.|Archiv I: {0} steigt auf Stufe {1}. Archiv II: +100 Forschung.
Archivo I: +100 de investigación. Archivo II: +100 de investigación.|Archive I: +100 research. Archive II: +100 research.|Arquivo I: +100 de investigação. Arquivo II: +100 de investigação.|Archive I : +100 de recherche. Archive II : +100 de recherche.|Archiv I: +100 Forschung. Archiv II: +100 Forschung.
Activas al Centinela del Anillo en {0}.|You activate the Ring Sentinel at {0}.|Ativas a Sentinela do Anel em {0}.|Tu actives la Sentinelle de l’Anneau à {0}.|Du aktivierst den Ringwächter bei {0}.
El Centinela del Anillo al mando del Jefe Maestro se une a tu flota en {0} (+150 ciencia).|The Ring Sentinel, commanded by Master Chief, joins your fleet at {0} (+150 science).|A Sentinela do Anel, comandada pelo Master Chief, junta-se à tua frota em {0} (+150 ciência).|La Sentinelle de l’Anneau, commandée par le Master Chief, rejoint ta flotte à {0} (+150 science).|Der Ringwächter unter dem Master Chief schließt sich deiner Flotte bei {0} an (+150 Wissenschaft).
El monitor del Anillo en {0} advierte de una brecha en una cámara biológica sellada hace milenios.|The Ring’s Monitor at {0} warns of a breach in a biological chamber sealed millennia ago.|O Monitor do Anel em {0} avisa de uma brecha numa câmara biológica selada há milénios.|Le Moniteur de l’Anneau à {0} signale une brèche dans une chambre biologique scellée depuis des millénaires.|Der Monitor des Rings bei {0} warnt vor einem Leck in einer biologischen Kammer, die seit Jahrtausenden versiegelt ist.
Reforzar el sellado y tomar el control|Reinforce the seal and take control|Reforçar o selo e assumir o controlo|Renforcer le confinement et prendre le contrôle|Das Siegel verstärken und die Kontrolle übernehmen
Cuesta 110 créditos|Costs 110 credits|Custa 110 créditos|Coûte 110 crédits|Kostet 110 Credits
accede a la armería del Anillo|gives access to the Ring’s armoury|dá acesso ao arsenal do Anel|donne accès à l’armurerie de l’Anneau|öffnet die Waffenkammer des Rings
Volar la cámara desde órbita|Blow up the chamber from orbit|Explodir a câmara a partir da órbita|Détruire la chambre depuis l’orbite|Die Kammer aus dem Orbit sprengen
+90 ciencia|+90 science|+90 ciência|+90 science|+90 Wissenschaft
+100 ciencia|+100 science|+100 ciência|+100 science|+100 Wissenschaft
+130 ciencia|+130 science|+130 ciência|+130 science|+130 Wissenschaft
+140 ciencia|+140 science|+140 ciência|+140 science|+140 Wissenschaft
+150 ciencia|+150 science|+150 ciência|+150 science|+150 Wissenschaft
+180 ciencia|+180 science|+180 ciência|+180 science|+180 Wissenschaft
cierra la cadena|ends the chain|encerra a cadeia|clôt la chaîne|beendet die Kette
Aseguras la zona y recuperas registros parciales: +140 ciencia.|You secure the area and recover partial records: +140 science.|Garantes a segurança da zona e recuperas registos parciais: +140 ciência.|Tu sécurises la zone et récupères des archives partielles : +140 science.|Du sicherst das Gebiet und birgst Teile der Aufzeichnungen: +140 Wissenschaft.
Tus tropas contienen la brecha y obtienen credenciales del Monitor.|Your troops contain the breach and obtain the Monitor’s credentials.|As tuas tropas contêm a brecha e obtêm as credenciais do Monitor.|Tes troupes contiennent la brèche et obtiennent les accès du Moniteur.|Deine Truppen dichten das Leck ab und erhalten die Zugangsdaten des Monitors.
Un anillo artificial de miles de kilómetros gira en silencio junto a {0}, con atmósfera propia y torres de contención.|An artificial ring thousands of kilometres across turns silently beside {0}, with its own atmosphere and containment towers.|Um anel artificial de milhares de quilómetros gira em silêncio junto a {0}, com atmosfera própria e torres de contenção.|Un anneau artificiel de plusieurs milliers de kilomètres tourne en silence près de {0}, avec sa propre atmosphère et des tours de confinement.|Ein künstlicher Ring von Tausenden Kilometern dreht sich lautlos neben {0}, mit eigener Atmosphäre und Eindämmungstürmen.
Enviar equipo de reconocimiento|Send a recon team|Enviar uma equipa de reconhecimento|Envoyer une équipe de reconnaissance|Einen Spähtrupp entsenden
Explora la sala de control del Anillo (continúa la cadena)|Explore the Ring’s control room (continues the chain)|Explora a sala de controlo do Anel (continua a cadeia)|Explore la salle de contrôle de l’Anneau (poursuit la chaîne)|Erkunde den Kontrollraum des Rings (setzt die Kette fort)
Declararlo zona prohibida|Declare it off limits|Declará-lo zona proibida|Le déclarer zone interdite|Zum Sperrgebiet erklären
+90 ciencia y +40 cohesión|+90 science and +40 cohesion|+90 ciência e +40 coesão|+90 science et +40 cohésion|+90 Wissenschaft und +40 Zusammenhalt
Analizas el Anillo desde fuera sin correr riesgos: +90 ciencia y +40 cohesión.|You study the Ring from outside without taking risks: +90 science and +40 cohesion.|Analisas o Anel de fora, sem correr riscos: +90 ciência e +40 coesão.|Tu analyses l’Anneau de l’extérieur sans prendre de risques : +90 science et +40 cohésion.|Du untersuchst den Ring gefahrlos von außen: +90 Wissenschaft und +40 Zusammenhalt.
Tus sondas aterrizan en la cara interior del Anillo.|Your probes land on the inner face of the Ring.|As tuas sondas aterram na face interior do Anel.|Tes sondes se posent sur la face intérieure de l’Anneau.|Deine Sonden landen auf der Innenseite des Rings.
La estación de combate más colosal jamás construida orbita {0}. Solo falta la orden de activación.|The most colossal battle station ever built orbits {0}. Only the activation order is missing.|A estação de combate mais colossal alguma vez construída orbita {0}. Só falta a ordem de ativação.|La station de combat la plus colossale jamais construite orbite autour de {0}. Il ne manque que l’ordre d’activation.|Die gewaltigste Kampfstation aller Zeiten umkreist {0}. Es fehlt nur noch der Aktivierungsbefehl.
Botar la Estrella Kyber|Launch the Kyber Star|Lançar a Estrela Kyber|Lancer l’Étoile Kyber|Den Kyber-Stern vom Stapel lassen
Cuesta 400 cr y 35 cristal|Costs 400 cr and 35 crystal|Custa 400 cr e 35 cristal|Coûte 400 cr et 35 cristal|Kostet 400 cr und 35 Kristall
nave colosal «Estrella Kyber» (850 casco, 125 ataque)|colossal ship “Kyber Star” (850 hull, 125 attack)|nave colossal «Estrela Kyber» (850 casco, 125 ataque)|vaisseau colossal « Étoile Kyber » (850 coque, 125 attaque)|Kolossalschiff „Kyber-Stern“ (850 Rumpf, 125 Angriff)
Reconvertirla en generador estelar|Convert it into a stellar generator|Reconvertê-la num gerador estelar|La reconvertir en générateur stellaire|In einen Sternengenerator umbauen
+600 créditos, +8 fábricas y +60 cristal|+600 credits, +8 factories and +60 crystal|+600 créditos, +8 fábricas e +60 cristal|+600 crédits, +8 usines et +60 cristal|+600 Credits, +8 Fabriken und +60 Kristall
Desmontas el superláser y multiplicas tu industria: +600 cr, +8 fábricas y +60 cristal.|You dismantle the superlaser and multiply your industry: +600 cr, +8 factories and +60 crystal.|Desmontas o superlaser e multiplicas a tua indústria: +600 cr, +8 fábricas e +60 cristal.|Tu démontes le superlaser et multiplies ton industrie : +600 cr, +8 usines et +60 cristal.|Du zerlegst den Superlaser und vervielfachst deine Industrie: +600 cr, +8 Fabriken und +60 Kristall.
Botas la Estrella Kyber en {0}.|You launch the Kyber Star at {0}.|Lanças a Estrela Kyber em {0}.|Tu lances l’Étoile Kyber à {0}.|Du lässt den Kyber-Stern bei {0} vom Stapel.
La Estrella Kyber entra en servicio en {0}. Ninguna defensa planetaria está a salvo.|The Kyber Star enters service at {0}. No planetary defence is safe.|A Estrela Kyber entra ao serviço em {0}. Nenhuma defesa planetária está a salvo.|L’Étoile Kyber entre en service à {0}. Aucune défense planétaire n’est à l’abri.|Der Kyber-Stern wird bei {0} in Dienst gestellt. Keine planetare Verteidigung ist mehr sicher.
La lente de cristal en {0} supera las pruebas de potencia. Falta ensamblar el casco orbital definitivo.|The crystal lens at {0} passes its power tests. The final orbital hull is still to be assembled.|A lente de cristal em {0} passa nos testes de potência. Falta montar o casco orbital definitivo.|La lentille de cristal de {0} réussit les essais de puissance. Il reste à assembler la coque orbitale définitive.|Die Kristalllinse bei {0} besteht die Leistungstests. Nun muss noch die endgültige Orbitalhülle montiert werden.
Aprobar la fase final|Approve the final phase|Aprovar a fase final|Approuver la phase finale|Die Endphase genehmigen
Cuesta 150 créditos y 20 cristal|Costs 150 credits and 20 crystal|Custa 150 créditos e 20 cristal|Coûte 150 crédits et 20 cristal|Kostet 150 Credits und 20 Kristall
prepara la botadura|prepares the launch|prepara o lançamento|prépare le lancement|bereitet den Stapellauf vor
Aprovechar la investigación civil|Use the research for civilian ends|Aproveitar a investigação civil|Exploiter la recherche civile|Die Forschung zivil nutzen
Conviertes las lentes en telescopios y reactores: +180 ciencia.|You turn the lenses into telescopes and reactors: +180 science.|Convertes as lentes em telescópios e reatores: +180 ciência.|Tu transformes les lentilles en télescopes et en réacteurs : +180 science.|Du machst aus den Linsen Teleskope und Reaktoren: +180 Wissenschaft.
El casco esférico toma forma sobre el planeta.|The spherical hull takes shape above the planet.|O casco esférico ganha forma sobre o planeta.|La coque sphérique prend forme au-dessus de la planète.|Die kugelförmige Hülle nimmt über dem Planeten Gestalt an.
Tus ingenieros en {0} hallan planos antiguos de una superarma esférica alimentada por una matriz de cristales resonantes.|Your engineers at {0} find ancient plans for a spherical superweapon powered by a matrix of resonant crystals.|Os teus engenheiros em {0} encontram planos antigos de uma superarma esférica alimentada por uma matriz de cristais ressonantes.|Tes ingénieurs à {0} découvrent les plans anciens d’une superarme sphérique alimentée par une matrice de cristaux résonants.|Deine Ingenieure auf {0} finden uralte Pläne einer kugelförmigen Superwaffe, gespeist von einer Matrix aus Resonanzkristallen.
Autorizar el proyecto secreto|Authorise the secret project|Autorizar o projeto secreto|Autoriser le projet secret|Das Geheimprojekt genehmigen
Inicia el desarrollo del reactor Kyber (continúa la cadena)|Starts development of the Kyber reactor (continues the chain)|Inicia o desenvolvimento do reator Kyber (continua a cadeia)|Lance le développement du réacteur Kyber (poursuit la chaîne)|Startet die Entwicklung des Kyber-Reaktors (setzt die Kette fort)
Destruir los planos|Destroy the plans|Destruir os planos|Détruire les plans|Die Pläne vernichten
+120 cohesión|+120 cohesion|+120 coesão|+120 cohésion|+120 Zusammenhalt
Descartas un arma demasiado peligrosa y refuerzas la unidad imperial: +120 cohesión.|You reject a weapon that is too dangerous and strengthen imperial unity: +120 cohesion.|Rejeitas uma arma demasiado perigosa e reforças a unidade imperial: +120 coesão.|Tu renonces à une arme trop dangereuse et renforces l’unité de l’empire : +120 cohésion.|Du verwirfst eine zu gefährliche Waffe und stärkst die Einheit des Imperiums: +120 Zusammenhalt.
Un astillero oculto comienza a calibrar las lentes de cristal.|A hidden shipyard begins calibrating the crystal lenses.|Um estaleiro oculto começa a calibrar as lentes de cristal.|Un chantier secret commence à calibrer les lentilles de cristal.|Eine verborgene Werft beginnt, die Kristalllinsen zu kalibrieren.
Llega la hora decisiva en {0}. Puedes liberar la fuerza de los Titanes hacia las estrellas, aliarte con la élite táctica o sellar la paz.|The decisive hour has come at {0}. You can unleash the might of the Titans upon the stars, ally with the tactical elite or seal the peace.|Chega a hora decisiva em {0}. Podes libertar a força dos Titãs rumo às estrelas, aliar-te à elite tática ou selar a paz.|L’heure décisive sonne à {0}. Tu peux lâcher la force des Titans vers les étoiles, t’allier à l’élite tactique ou sceller la paix.|Auf {0} schlägt die Stunde der Entscheidung. Du kannst die Macht der Titanen zu den Sternen entfesseln, dich mit der taktischen Elite verbünden oder Frieden schließen.
Despertar el Retumbar|Awaken the Rumbling|Despertar o Estrondo|Déclencher le Grand Terrassement|Das Rumoren wecken
«Flota de Titanes» (tropa armada colosal) con Eren Jaeger|“Titan Fleet” (colossal armed troops) with Eren Jaeger|«Frota de Titãs» (tropa armada colossal) com Eren Jaeger|« Flotte de Titans » (troupes armées colossales) avec Eren Jaeger|„Titanenflotte“ (kolossale bewaffnete Truppe) mit Eren Jaeger
−15 opinión con rivales|−15 opinion with rivals|−15 de opinião com rivais|−15 d’opinion auprès des rivaux|−15 Ansehen bei Rivalen
Alianza táctica con Marley y la Legión|Tactical alliance with Marley and the Legion|Aliança tática com Marley e a Legião|Alliance tactique avec Marley et la Légion|Taktisches Bündnis mit Marley und der Legion
Crucero de élite con Capitán Levi, +2 transportes de tropas y +250 mineral|Elite cruiser with Captain Levi, +2 troop transports and +250 ore|Cruzador de elite com o capitão Levi, +2 transportes de tropas e +250 minério|Croiseur d’élite avec le capitaine Levi, +2 transports de troupes et +250 minerai|Elitekreuzer mit Hauptmann Levi, +2 Truppentransporter und +250 Erz
Pacto de paz tras las murallas|Peace pact behind the walls|Pacto de paz atrás das muralhas|Pacte de paix derrière les murailles|Friedenspakt hinter den Mauern
+140 cohesión y +180 ciencia|+140 cohesion and +180 science|+140 coesão e +180 ciência|+140 cohésion et +180 science|+140 Zusammenhalt und +180 Wissenschaft
Pones fin a siglos de guerra en el planeta: +140 cohesión y +180 ciencia.|You end centuries of war on the planet: +140 cohesion and +180 science.|Pões fim a séculos de guerra no planeta: +140 coesão e +180 ciência.|Tu mets fin à des siècles de guerre sur la planète : +140 cohésion et +180 science.|Du beendest Jahrhunderte des Krieges auf dem Planeten: +140 Zusammenhalt und +180 Wissenschaft.
El Capitán Levi y las tropas de Marley se suman a tu armada en {0}.|Captain Levi and the troops of Marley join your navy at {0}.|O capitão Levi e as tropas de Marley juntam-se à tua armada em {0}.|Le capitaine Levi et les troupes de Marley rejoignent ta flotte à {0}.|Hauptmann Levi und die Truppen Marleys schließen sich bei {0} deiner Flotte an.
El Capitán Levi lidera tu nuevo crucero junto a 2 transportes de tropas y +250 mineral.|Captain Levi leads your new cruiser along with 2 troop transports and +250 ore.|O capitão Levi lidera o teu novo cruzador, com 2 transportes de tropas e +250 minério.|Le capitaine Levi mène ton nouveau croiseur, avec 2 transports de troupes et +250 minerai.|Hauptmann Levi führt deinen neuen Kreuzer an, dazu 2 Truppentransporter und +250 Erz.
Despiertas la Flota de Titanes en {0}.|You awaken the Titan Fleet at {0}.|Despertas a Frota de Titãs em {0}.|Tu éveilles la Flotte de Titans à {0}.|Du erweckst die Titanenflotte auf {0}.
La Flota de Titanes marcha bajo tus órdenes desde {0}. La galaxia tiembla (−15 opinión).|The Titan Fleet marches under your orders from {0}. The galaxy trembles (−15 opinion).|A Frota de Titãs marcha sob as tuas ordens a partir de {0}. A galáxia treme (−15 de opinião).|La Flotte de Titans marche sous tes ordres depuis {0}. La galaxie tremble (−15 d’opinion).|Die Titanenflotte marschiert unter deinem Befehl von {0} aus. Die Galaxis bebt (−15 Ansehen).
Los generales marleyanos de {0} ofrecen sus divisiones de choque si les entregas armamento orbital, mientras bajo las murallas despierta un poder titánico.|The Marleyan generals of {0} offer their shock divisions if you hand over orbital weapons, while a titanic power awakens beneath the walls.|Os generais marleyanos de {0} oferecem as suas divisões de choque se lhes entregares armamento orbital, enquanto sob as muralhas desperta um poder titânico.|Les généraux marleyens de {0} offrent leurs divisions de choc si tu leur livres des armes orbitales, tandis qu’un pouvoir titanesque s’éveille sous les murailles.|Die marleyischen Generäle von {0} bieten ihre Stoßdivisionen, wenn du ihnen Orbitalwaffen lieferst, während unter den Mauern eine titanische Macht erwacht.
Intervenir en el conflicto|Intervene in the conflict|Intervir no conflito|Intervenir dans le conflit|In den Konflikt eingreifen
Cuesta 120 créditos|Costs 120 credits|Custa 120 créditos|Coûte 120 crédits|Kostet 120 Credits
decide el destino de Paradis y Marley|decides the fate of Paradis and Marley|decide o destino de Paradis e Marley|décide du sort de Paradis et de Marley|entscheidet über das Schicksal von Paradis und Marley
Vender suministros a ambos bandos|Sell supplies to both sides|Vender mantimentos aos dois lados|Vendre des fournitures aux deux camps|Beiden Seiten Nachschub verkaufen
Sacas beneficio comercial de la tregua armada: +240 créditos.|You profit from the armed truce: +240 credits.|Tiras lucro comercial da trégua armada: +240 créditos.|Tu tires profit de la trêve armée : +240 crédits.|Du machst Geschäfte mit dem bewaffneten Waffenstillstand: +240 Credits.
Tus asesores bajan a la superficie. El equilibrio del planeta está en tus manos.|Your advisers descend to the surface. The balance of the planet is in your hands.|Os teus conselheiros descem à superfície. O equilíbrio do planeta está nas tuas mãos.|Tes conseillers descendent à la surface. L’équilibre de la planète est entre tes mains.|Deine Berater landen auf der Oberfläche. Das Gleichgewicht des Planeten liegt in deiner Hand.
En {0} conviven una isla rodeada de murallas colosales y el imperio militar de Marley. Ambos bandos observan tus naves en el cielo.|{0} is home to an island ringed by colossal walls and to the military empire of Marley. Both sides watch your ships in the sky.|Em {0} convivem uma ilha rodeada de muralhas colossais e o império militar de Marley. Ambos os lados observam as tuas naves no céu.|À {0} coexistent une île entourée de murailles colossales et l’empire militaire de Marley. Les deux camps observent tes vaisseaux dans le ciel.|Auf {0} leben eine von kolossalen Mauern umgebene Insel und das Militärreich Marley nebeneinander. Beide Seiten beobachten deine Schiffe am Himmel.
Establecer contacto con la isla y Marley|Make contact with the island and Marley|Estabelecer contacto com a ilha e Marley|Établir le contact avec l’île et Marley|Kontakt zur Insel und zu Marley aufnehmen
Rasgo «Murallas de Paradis» (+50 % defensas)|“Walls of Paradis” trait (+50% defences)|Traço «Muralhas de Paradis» (+50 % defesas)|Trait « Murailles de Paradis » (+50 % de défenses)|Merkmal „Mauern von Paradis“ (+50 % Verteidigung)
continúa la cadena|continues the chain|continua a cadeia|poursuit la chaîne|setzt die Kette fort
Mantener solo una base de observación|Keep only an observation post|Manter apenas uma base de observação|Ne garder qu’un poste d’observation|Nur einen Beobachtungsposten unterhalten
Catalogas su historia desde órbita sin intervenir: +100 ciencia.|You catalogue their history from orbit without intervening: +100 science.|Catalogas a sua história a partir da órbita, sem intervir: +100 ciência.|Tu catalogues leur histoire depuis l’orbite sans intervenir : +100 science.|Du erfasst ihre Geschichte aus dem Orbit, ohne einzugreifen: +100 Wissenschaft.
Las murallas de {0} refuerzan el planeta mientras negocian contigo.|The walls of {0} strengthen the planet while they negotiate with you.|As muralhas de {0} reforçam o planeta enquanto negoceiam contigo.|Les murailles de {0} renforcent la planète pendant qu’ils négocient avec toi.|Die Mauern von {0} stärken den Planeten, während man mit dir verhandelt.
El escuadrón de asalto ciberpunk de {0} está listo para desplegarse como tropa armada capaz de combatir y tomar planetas. Elige quién lo lidera.|The cyberpunk assault squadron of {0} is ready to deploy as armed troops able to fight and take planets. Choose who leads it.|O esquadrão de assalto ciberpunk de {0} está pronto para atuar como tropa armada capaz de combater e tomar planetas. Escolhe quem o lidera.|L’escadron d’assaut cyberpunk de {0} est prêt à se déployer comme troupe armée capable de combattre et de prendre des planètes. Choisis qui le mène.|Das Cyberpunk-Sturmgeschwader von {0} steht als bewaffnete Truppe bereit, die kämpfen und Planeten einnehmen kann. Wähle, wer es anführt.
Contratar a Adam Smasher|Hire Adam Smasher|Contratar Adam Smasher|Engager Adam Smasher|Adam Smasher anheuern
«Escuadrón Ciberpunk» (tropa armada) liderado por Adam Smasher (Ofensivo, Élite)|“Cyberpunk Squadron” (armed troops) led by Adam Smasher (Offensive, Elite)|«Esquadrão Ciberpunk» (tropa armada) liderado por Adam Smasher (Ofensivo, Elite)|« Escadron Cyberpunk » (troupe armée) mené par Adam Smasher (Offensif, Élite)|„Cyberpunk-Geschwader“ (bewaffnete Truppe) unter Adam Smasher (Offensiv, Elite)
Reclutar a Weak Kingsley|Recruit Weak Kingsley|Recrutar Weak Kingsley|Recruter Weak Kingsley|Weak Kingsley rekrutieren
«Escuadrón Ciberpunk» (tropa armada) con Weak Kingsley (Tenaz) y +150 ciencia|“Cyberpunk Squadron” (armed troops) with Weak Kingsley (Tenacious) and +150 science|«Esquadrão Ciberpunk» (tropa armada) com Weak Kingsley (Tenaz) e +150 ciência|« Escadron Cyberpunk » (troupe armée) avec Weak Kingsley (Tenace) et +150 science|„Cyberpunk-Geschwader“ (bewaffnete Truppe) mit Weak Kingsley (Zäh) und +150 Wissenschaft
Nacionalizar las megacorps|Nationalise the megacorps|Nacionalizar as megacorporações|Nationaliser les mégacorporations|Die Megakonzerne verstaatlichen
+650 créditos y +8 fábricas en el planeta|+650 credits and +8 factories on the planet|+650 créditos e +8 fábricas no planeta|+650 crédits et +8 usines sur la planète|+650 Credits und +8 Fabriken auf dem Planeten
Incautas las corporaciones de {0}: +650 créditos y +8 fábricas.|You seize the corporations of {0}: +650 credits and +8 factories.|Confiscas as corporações de {0}: +650 créditos e +8 fábricas.|Tu saisis les corporations de {0} : +650 crédits et +8 usines.|Du beschlagnahmst die Konzerne von {0}: +650 Credits und +8 Fabriken.
Weak Kingsley se une a tu flota ciberpunk en {0}.|Weak Kingsley joins your cyberpunk fleet at {0}.|Weak Kingsley junta-se à tua frota ciberpunk em {0}.|Weak Kingsley rejoint ta flotte cyberpunk à {0}.|Weak Kingsley schließt sich deiner Cyberpunk-Flotte bei {0} an.
Weak Kingsley toma el mando del escuadrón en {0} y aporta +150 ciencia.|Weak Kingsley takes command of the squadron at {0} and brings +150 science.|Weak Kingsley assume o comando do esquadrão em {0} e traz +150 ciência.|Weak Kingsley prend le commandement de l’escadron à {0} et apporte +150 science.|Weak Kingsley übernimmt das Kommando über das Geschwader bei {0} und bringt +150 Wissenschaft.
Adam Smasher lidera tu Escuadrón Ciberpunk desde {0}.|Adam Smasher leads your Cyberpunk Squadron from {0}.|Adam Smasher lidera o teu Esquadrão Ciberpunk a partir de {0}.|Adam Smasher mène ton Escadron Cyberpunk depuis {0}.|Adam Smasher führt dein Cyberpunk-Geschwader von {0} aus an.
Adam Smasher entra en servicio en {0}: combate en órbita y asalta planetas.|Adam Smasher enters service at {0}: fights in orbit and storms planets.|Adam Smasher entra ao serviço em {0}: combate em órbita e assalta planetas.|Adam Smasher entre en service à {0} : combat en orbite et assaut de planètes.|Adam Smasher tritt bei {0} den Dienst an: Kampf im Orbit und Sturm auf Planeten.
Las megacorporaciones de {0} chocan con bandas de netrunners y mercenarios aumentados. Te ofrecen acceso a su proyecto militar más letal.|The megacorporations of {0} clash with gangs of netrunners and augmented mercenaries. They offer you access to their deadliest military project.|As megacorporações de {0} entram em choque com bandos de netrunners e mercenários aumentados. Oferecem-te acesso ao seu projeto militar mais letal.|Les mégacorporations de {0} affrontent des bandes de netrunners et de mercenaires augmentés. Elles t’offrent l’accès à leur projet militaire le plus meurtrier.|Die Megakonzerne von {0} geraten mit Banden von Netrunnern und aufgerüsteten Söldnern aneinander. Sie bieten dir Zugang zu ihrem tödlichsten Militärprojekt.
Financiar el programa de mercenarios de élite|Fund the elite mercenary programme|Financiar o programa de mercenários de elite|Financer le programme de mercenaires d’élite|Das Programm für Elitesöldner finanzieren
Cuesta 140 créditos|Costs 140 credits|Custa 140 créditos|Coûte 140 crédits|Kostet 140 Credits
desbloquea a Adam Smasher o Weak Kingsley|unlocks Adam Smasher or Weak Kingsley|desbloqueia Adam Smasher ou Weak Kingsley|débloque Adam Smasher ou Weak Kingsley|schaltet Adam Smasher oder Weak Kingsley frei
Comprar los datos de los netrunners|Buy the netrunners’ data|Comprar os dados dos netrunners|Acheter les données des netrunners|Die Daten der Netrunner kaufen
Obtienes algoritmos robados de las megacorps: +150 ciencia.|You obtain algorithms stolen from the megacorps: +150 science.|Obténs algoritmos roubados às megacorporações: +150 ciência.|Tu obtiens des algorithmes volés aux mégacorporations : +150 science.|Du erhältst gestohlene Algorithmen der Megakonzerne: +150 Wissenschaft.
Los laboratorios cibernéticos ensamblan implantes militares de grado orbital.|The cybernetics labs assemble orbital-grade military implants.|Os laboratórios cibernéticos montam implantes militares de nível orbital.|Les laboratoires cybernétiques assemblent des implants militaires de qualité orbitale.|Die Kybernetiklabore fertigen Militärimplantate für den Orbitaleinsatz.
Megacorporaciones tecnológicas han levantado torres de neón y clínicas de ciberimplantes en {0}. La productividad se dispara, pero las calles arden.|Tech megacorporations have raised neon towers and cyber-implant clinics on {0}. Productivity soars, but the streets are burning.|Megacorporações tecnológicas ergueram torres de néon e clínicas de ciberimplantes em {0}. A produtividade dispara, mas as ruas ardem.|Des mégacorporations technologiques ont dressé des tours de néon et des cliniques de cyberimplants à {0}. La productivité s’envole, mais les rues s’embrasent.|Technologiekonzerne haben auf {0} Neontürme und Kliniken für Cyberimplantate errichtet. Die Produktivität schießt in die Höhe, doch die Straßen brennen.
Permitir la zona franca corporativa|Allow the corporate free zone|Permitir a zona franca empresarial|Autoriser la zone franche des entreprises|Die Freihandelszone der Konzerne zulassen
Rasgo «Metrópoli Cyberpunk» en el planeta (continúa la cadena)|“Cyberpunk Metropolis” trait on the planet (continues the chain)|Traço «Metrópole Cyberpunk» no planeta (continua a cadeia)|Trait « Métropole cyberpunk » sur la planète (poursuit la chaîne)|Merkmal „Cyberpunk-Metropole“ auf dem Planeten (setzt die Kette fort)
Imponer control estatal inmediato|Impose immediate state control|Impor controlo estatal imediato|Imposer un contrôle immédiat de l’État|Sofort staatliche Kontrolle durchsetzen
Frenas la expansión corporativa y recaudas 120 créditos en sanciones.|You curb corporate expansion and collect 120 credits in fines.|Travas a expansão empresarial e arrecadas 120 créditos em sanções.|Tu freines l’expansion des entreprises et perçois 120 crédits d’amendes.|Du bremst die Expansion der Konzerne und nimmst 120 Credits an Strafen ein.
{0} se transforma en una metrópoli cyberpunk de neón y cromo.|{0} turns into a cyberpunk metropolis of neon and chrome.|{0} transforma-se numa metrópole cyberpunk de néon e cromo.|{0} devient une métropole cyberpunk de néon et de chrome.|{0} verwandelt sich in eine Cyberpunk-Metropole aus Neon und Chrom.
La vanguardia viltrumita llega a {0}. Reconocen el poder de tu imperio y te ofrecen un pacto definitivo.|The Viltrumite vanguard arrives at {0}. They acknowledge your empire’s power and offer you a final pact.|A vanguarda viltrumita chega a {0}. Reconhecem o poder do teu império e oferecem-te um pacto definitivo.|L’avant-garde viltrumite arrive à {0}. Elle reconnaît la puissance de ton empire et te propose un pacte définitif.|Die viltrumitische Vorhut erreicht {0}. Sie erkennt die Macht deines Imperiums an und bietet dir einen endgültigen Pakt.
Incorporar la Escuadra Viltrumita|Take in the Viltrumite Squad|Incorporar a Esquadra Viltrumita|Intégrer l’Escouade viltrumite|Die Viltrumitische Staffel aufnehmen
Nave única «Escuadra Viltrumita» con Omni-Man (Ofensivo) y rasgo «Legado Viltrumita»|Unique ship “Viltrumite Squad” with Omni-Man (Offensive) and the “Viltrumite Legacy” trait|Nave única «Esquadra Viltrumita» com Omni-Man (Ofensivo) e traço «Legado Viltrumita»|Vaisseau unique « Escouade viltrumite » avec Omni-Man (Offensif) et trait « Héritage viltrumite »|Einzigartiges Schiff „Viltrumitische Staffel“ mit Omni-Man (Offensiv) und Merkmal „Viltrumitisches Erbe“
Secuenciar su genoma|Sequence their genome|Sequenciar o seu genoma|Séquencer leur génome|Ihr Genom sequenzieren
+2 niveles de ciencia al azar y +40k población|+2 random science levels and +40k population|+2 níveis de ciência ao acaso e +40k de população|+2 niveaux de science au hasard et +40k de population|+2 zufällige Wissenschaftsstufen und +40k Bevölkerung
Sellar el pacto comercial|Seal the trade pact|Selar o pacto comercial|Sceller le pacte commercial|Den Handelspakt besiegeln
+420 créditos y +80 cohesión|+420 credits and +80 cohesion|+420 créditos e +80 coesão|+420 crédits et +80 cohésion|+420 Credits und +80 Zusammenhalt
Aseguras la frontera sin ceder mando militar: +420 créditos y +80 cohesión.|You secure the border without ceding military command: +420 credits and +80 cohesion.|Garantes a fronteira sem ceder o comando militar: +420 créditos e +80 coesão.|Tu sécurises la frontière sans céder le commandement militaire : +420 crédits et +80 cohésion.|Du sicherst die Grenze, ohne militärische Befehlsgewalt abzugeben: +420 Credits und +80 Zusammenhalt.
Primer avance: {0} sube al nivel {1}. Segundo avance: {2} sube al nivel {3}.|First breakthrough: {0} rises to level {1}. Second breakthrough: {2} rises to level {3}.|Primeiro avanço: {0} sobe ao nível {1}. Segundo avanço: {2} sobe ao nível {3}.|Première avancée : {0} passe au niveau {1}. Seconde avancée : {2} passe au niveau {3}.|Erster Durchbruch: {0} steigt auf Stufe {1}. Zweiter Durchbruch: {2} steigt auf Stufe {3}.
Primer avance: {0} sube al nivel {1}. Segundo avance: +100 de investigación.|First breakthrough: {0} rises to level {1}. Second breakthrough: +100 research.|Primeiro avanço: {0} sobe ao nível {1}. Segundo avanço: +100 de investigação.|Première avancée : {0} passe au niveau {1}. Seconde avancée : +100 de recherche.|Erster Durchbruch: {0} steigt auf Stufe {1}. Zweiter Durchbruch: +100 Forschung.
Primer avance: +100 de investigación. Segundo avance: +100 de investigación.|First breakthrough: +100 research. Second breakthrough: +100 research.|Primeiro avanço: +100 de investigação. Segundo avanço: +100 de investigação.|Première avancée : +100 de recherche. Seconde avancée : +100 de recherche.|Erster Durchbruch: +100 Forschung. Zweiter Durchbruch: +100 Forschung.
La Escuadra Viltrumita de Omni-Man se une a tu flota en {0}.|Omni-Man’s Viltrumite Squad joins your fleet at {0}.|A Esquadra Viltrumita de Omni-Man junta-se à tua frota em {0}.|L’Escouade viltrumite d’Omni-Man rejoint ta flotte à {0}.|Omni-Mans Viltrumitische Staffel schließt sich deiner Flotte bei {0} an.
Omni-Man y la Escuadra Viltrumita entran en servicio en {0}.|Omni-Man and the Viltrumite Squad enter service at {0}.|Omni-Man e a Esquadra Viltrumita entram ao serviço em {0}.|Omni-Man et l’Escouade viltrumite entrent en service à {0}.|Omni-Man und die Viltrumitische Staffel treten bei {0} den Dienst an.
Un único guerrero viltrumita desciende sobre {0} sin escolta. Exige demostrar si tu imperio merece su alianza… o su conquista.|A lone Viltrumite warrior descends on {0} without escort. They demand proof of whether your empire deserves their alliance… or conquest.|Um único guerreiro viltrumita desce sobre {0} sem escolta. Exige que proves se o teu império merece a sua aliança… ou a sua conquista.|Un seul guerrier viltrumite descend sur {0} sans escorte. Il exige de savoir si ton empire mérite son alliance… ou sa conquête.|Ein einzelner viltrumitischer Krieger landet ohne Geleit auf {0}. Er verlangt den Beweis, ob dein Imperium sein Bündnis verdient … oder die Eroberung.
Aceptar la prueba de fuerza|Accept the trial of strength|Aceitar a prova de força|Accepter l’épreuve de force|Die Kraftprobe annehmen
Cuesta 100 créditos|Costs 100 credits|Custa 100 créditos|Coûte 100 crédits|Kostet 100 Credits
continúa hacia la alianza militar|continues towards the military alliance|continua rumo à aliança militar|mène vers l’alliance militaire|führt weiter zum Militärbündnis
Recoger muestras biológicas en secreto|Secretly collect biological samples|Recolher amostras biológicas em segredo|Prélever des échantillons biologiques en secret|Heimlich biologische Proben nehmen
Tus médicos analizan su fisiología antes de que parta: +130 de investigación.|Your doctors analyse the visitor’s physiology before departure: +130 research.|Os teus médicos analisam a sua fisiologia antes de partir: +130 de investigação.|Tes médecins analysent sa physiologie avant son départ : +130 de recherche.|Deine Ärzte untersuchen vor der Abreise die Physiologie des Kriegers: +130 Forschung.
Despliegas maniobras navales de fuego real. El emisario sonríe: volverá con los suyos.|You stage live-fire naval manoeuvres. The emissary smiles and will return with the others.|Realizas manobras navais com fogo real. O emissário sorri: voltará com os seus.|Tu organises des manœuvres navales à tirs réels. L’émissaire sourit : il reviendra avec les siens.|Du hältst Flottenmanöver mit scharfer Munition ab. Der Gesandte lächelt: Er kommt mit den Seinen zurück.
Las comunicaciones de {0} captan a guerreros capaces de surcar el vacío sin nave espacial. Dicen pertenecer al Imperio Viltrumita.|Communications at {0} pick up warriors able to cross the void without a spaceship. They claim to belong to the Viltrumite Empire.|As comunicações de {0} captam guerreiros capazes de cruzar o vazio sem nave espacial. Dizem pertencer ao Império Viltrumita.|Les communications de {0} captent des guerriers capables de traverser le vide sans vaisseau. Ils disent appartenir à l’Empire viltrumite.|Die Funkstationen von {0} erfassen Krieger, die ohne Raumschiff durch die Leere fliegen. Sie geben an, zum Viltrumitischen Imperium zu gehören.
Enviar una delegación oficial|Send an official delegation|Enviar uma delegação oficial|Envoyer une délégation officielle|Eine offizielle Delegation entsenden
Inicia el contacto con Viltrum (continúa la cadena)|Opens contact with Viltrum (continues the chain)|Inicia o contacto com Viltrum (continua a cadeia)|Ouvre le contact avec Viltrum (poursuit la chaîne)|Nimmt Kontakt mit Viltrum auf (setzt die Kette fort)
Mantener silencio de radio|Maintain radio silence|Manter silêncio de rádio|Garder le silence radio|Funkstille wahren
+90 de investigación|+90 research|+90 de investigação|+90 de recherche|+90 Forschung
Estudias sus lecturas desde la distancia sin llamar su atención: +90 ciencia.|You study their readings from afar without drawing attention: +90 science.|Estudas as suas leituras à distância sem chamar a atenção: +90 ciência.|Tu étudies leurs relevés de loin sans attirer l’attention : +90 science.|Du untersuchst ihre Messwerte unbemerkt aus der Ferne: +90 Wissenschaft.
Tus enviados acuerdan un encuentro orbital con el emisario viltrumita.|Your envoys arrange an orbital meeting with the Viltrumite emissary.|Os teus enviados combinam um encontro orbital com o emissário viltrumita.|Tes envoyés conviennent d’une rencontre en orbite avec l’émissaire viltrumite.|Deine Gesandten vereinbaren ein Treffen im Orbit mit dem viltrumitischen Gesandten.
En órbita de {0} flota una estación ancestral diseñada para reunir a las grandes especies de la galaxia.|In orbit around {0} floats an ancient station designed to bring together the great species of the galaxy.|Em órbita de {0} flutua uma estação ancestral concebida para reunir as grandes espécies da galáxia.|En orbite autour de {0} flotte une station ancestrale conçue pour réunir les grandes espèces de la galaxie.|Im Orbit von {0} schwebt eine uralte Station, erbaut, um die großen Spezies der Galaxis zusammenzubringen.
Establecer la sede diplomática|Establish the diplomatic seat|Estabelecer a sede diplomática|Établir le siège diplomatique|Den diplomatischen Sitz einrichten
Rasgo «Enclave de la Ciudadela», +25 opinión con todos los rivales y +60 cohesión|“Citadel Enclave” trait, +25 opinion with all rivals and +60 cohesion|Traço «Enclave da Cidadela», +25 de opinião com todos os rivais e +60 coesão|Trait « Enclave de la Citadelle », +25 d’opinion auprès de tous les rivaux et +60 cohésion|Merkmal „Enklave der Zitadelle“, +25 Ansehen bei allen Rivalen und +60 Zusammenhalt
Saquear las bóvedas protheanas|Loot the Prothean vaults|Saquear os cofres protheanos|Piller les chambres fortes prothéennes|Die protheanischen Tresore plündern
+1 nivel de ciencia al azar y +300 créditos|+1 random science level and +300 credits|+1 nível de ciência ao acaso e +300 créditos|+1 niveau de science au hasard et +300 crédits|+1 zufällige Wissenschaftsstufe und +300 Credits
Extraes archivos secretos y +300 créditos. +100 de investigación.|You extract secret files and +300 credits. +100 research.|Extrais ficheiros secretos e +300 créditos. +100 de investigação.|Tu extrais des archives secrètes et +300 crédits. +100 de recherche.|Du birgst geheime Archive und +300 Credits. +100 Forschung.
Extraes archivos secretos y +300 créditos. {0} sube al nivel {1}.|You extract secret files and +300 credits. {0} rises to level {1}.|Extrais ficheiros secretos e +300 créditos. {0} sobe ao nível {1}.|Tu extrais des archives secrètes et +300 crédits. {0} passe au niveau {1}.|Du birgst geheime Archive und +300 Credits. {0} steigt auf Stufe {1}.
Reabres la Ciudadela para toda la galaxia.|You reopen the Citadel to the whole galaxy.|Reabres a Cidadela para toda a galáxia.|Tu rouvres la Citadelle à toute la galaxie.|Du öffnest die Zitadelle wieder für die ganze Galaxis.
La galaxia reconoce tu liderazgo diplomático: +25 opinión general y +60 cohesión.|The galaxy acknowledges your diplomatic leadership: +25 general opinion and +60 cohesion.|A galáxia reconhece a tua liderança diplomática: +25 de opinião geral e +60 coesão.|La galaxie reconnaît ton autorité diplomatique : +25 d’opinion générale et +60 cohésion.|Die Galaxis erkennt deine diplomatische Führung an: +25 allgemeines Ansehen und +60 Zusammenhalt.
La selva bioluminiscente de {0} forma una red neuronal planetaria sobre un yacimiento colosal de cristal puro.|The bioluminescent jungle of {0} forms a planetary neural network over a colossal deposit of pure crystal.|A selva bioluminescente de {0} forma uma rede neuronal planetária sobre uma jazida colossal de cristal puro.|La jungle bioluminescente de {0} forme un réseau neuronal planétaire au-dessus d’un gisement colossal de cristal pur.|Der biolumineszente Dschungel von {0} bildet ein planetares Nervennetz über einem gewaltigen Vorkommen reinen Kristalls.
Integrarse con Eywa|Join with Eywa|Integrar-se com Eywa|S’unir à Eywa|Sich mit Eywa verbinden
Rasgo «Red de Eywa» (+25 % ciencia, +20 % crecimiento), +140 ciencia y +40 cohesión|“Network of Eywa” trait (+25% science, +20% growth), +140 science and +40 cohesion|Traço «Rede de Eywa» (+25 % ciência, +20 % crescimento), +140 ciência e +40 coesão|Trait « Réseau d’Eywa » (+25 % de science, +20 % de croissance), +140 science et +40 cohésion|Merkmal „Netz von Eywa“ (+25 % Wissenschaft, +20 % Wachstum), +140 Wissenschaft und +40 Zusammenhalt
Explotación minera total|All-out mining|Exploração mineira total|Exploitation minière totale|Rücksichtsloser Bergbau
+75 cristal y +450 mineral en tu mundo natal|+75 crystal and +450 ore on your homeworld|+75 cristal e +450 minério no teu mundo natal|+75 cristal et +450 minerai sur ton monde natal|+75 Kristall und +450 Erz auf deiner Heimatwelt
Arrasas el subsuelo y extraes un botín inmenso: +75 cristal y +450 mineral.|You strip the subsoil and extract an immense haul: +75 crystal and +450 ore.|Arrasas o subsolo e extrais um saque imenso: +75 cristal e +450 minério.|Tu ravages le sous-sol et en tires un butin immense : +75 cristal et +450 minerai.|Du plünderst den Untergrund und machst reiche Beute: +75 Kristall und +450 Erz.
Estableces vínculo con Eywa en {0}.|You form a bond with Eywa on {0}.|Estabeleces ligação com Eywa em {0}.|Tu noues un lien avec Eywa à {0}.|Du gehst auf {0} eine Verbindung mit Eywa ein.
{0} florece en simbiosis con tu imperio: +140 ciencia y +40 cohesión.|{0} flourishes in symbiosis with your empire: +140 science and +40 cohesion.|{0} floresce em simbiose com o teu império: +140 ciência e +40 coesão.|{0} s’épanouit en symbiose avec ton empire : +140 science et +40 cohésion.|{0} erblüht in Symbiose mit deinem Imperium: +140 Wissenschaft und +40 Zusammenhalt.
Una fortaleza planetaria milenaria resiste en {0} frente a las tormentas del vacío. Sus regimientos buscan un estandarte al que jurar lealtad.|A millennia-old planetary fortress holds out on {0} against the storms of the void. Its regiments seek a banner to swear loyalty to.|Uma fortaleza planetária milenar resiste em {0} às tempestades do vazio. Os seus regimentos procuram um estandarte a quem jurar lealdade.|Une forteresse planétaire millénaire résiste à {0} face aux tempêtes du vide. Ses régiments cherchent une bannière à qui jurer fidélité.|Auf {0} trotzt eine jahrtausendealte Planetenfestung den Stürmen der Leere. Ihre Regimenter suchen ein Banner, dem sie Treue schwören können.
Mantener la línea en Cadia|Hold the line on Cadia|Manter a linha em Cadia|Tenir la ligne à Cadia|Die Linie auf Cadia halten
Rasgo «Bastión de Cadia» (+60 % defensas); si está libre, se une con 30k pob. y +8 defensas|“Bastion of Cadia” trait (+60% defences); if unowned, it joins you with 30k pop. and +8 defences|Traço «Bastião de Cadia» (+60 % defesas); se estiver livre, junta-se a ti com 30k hab. e +8 defesas|Trait « Bastion de Cadia » (+60 % de défenses) ; s’il est libre, il te rejoint avec 30k hab. et +8 défenses|Merkmal „Bastion von Cadia“ (+60 % Verteidigung); ist der Planet frei, tritt er dir mit 30k Einw. und +8 Verteidigung bei
Evacuar a la Guardia|Evacuate the Guard|Evacuar a Guarda|Évacuer la Garde|Die Garde evakuieren
+2 fragatas veteranas con Lord Castellan Creed en tu mundo natal|+2 veteran frigates with Lord Castellan Creed on your homeworld|+2 fragatas veteranas com Lord Castellan Creed no teu mundo natal|+2 frégates vétéranes avec Lord Castellan Creed sur ton monde natal|+2 Veteranenfregatten mit Lord Castellan Creed auf deiner Heimatwelt
Dos fragatas veteranas al mando de Castellan Creed refuerzan tu capital.|Two veteran frigates under Castellan Creed reinforce your capital.|Duas fragatas veteranas sob o comando de Castellan Creed reforçam a tua capital.|Deux frégates vétéranes sous les ordres de Castellan Creed renforcent ta capitale.|Zwei Veteranenfregatten unter Castellan Creed verstärken deine Hauptwelt.
Fortificas el sector con doctrina cadiana: +6 defensas en {0}.|You fortify the sector with Cadian doctrine: +6 defences on {0}.|Fortificas o setor com a doutrina cadiana: +6 defesas em {0}.|Tu fortifies le secteur selon la doctrine cadienne : +6 défenses à {0}.|Du befestigst den Sektor nach cadianischer Doktrin: +6 Verteidigung auf {0}.
Cadia jura lealtad a tu imperio.|Cadia swears loyalty to your empire.|Cadia jura lealdade ao teu império.|Cadia jure fidélité à ton empire.|Cadia schwört deinem Imperium die Treue.
El planeta se rompió antes que la Guardia: {0} se une a tu imperio con 8 defensas.|The planet broke before the Guard did: {0} joins your empire with 8 defences.|O planeta quebrou antes da Guarda: {0} junta-se ao teu império com 8 defesas.|La planète a cédé avant la Garde : {0} rejoint ton empire avec 8 défenses.|Der Planet zerbrach vor der Garde: {0} schließt sich deinem Imperium mit 8 Verteidigung an.
En {0} la gravedad multiplica por diez la estándar. Una casta de guerreros de élite entrena entre cráteres y ofrece unirse al imperio más fuerte.|On {0} gravity is ten times the standard. A caste of elite warriors trains among craters and offers to join the strongest empire.|Em {0} a gravidade é dez vezes a normal. Uma casta de guerreiros de elite treina entre crateras e oferece-se para se unir ao império mais forte.|À {0}, la gravité est dix fois supérieure à la normale. Une caste de guerriers d’élite s’entraîne entre les cratères et propose de rejoindre l’empire le plus fort.|Auf {0} ist die Schwerkraft zehnmal so hoch wie üblich. Eine Kaste von Elitekriegern trainiert zwischen Kratern und will sich dem stärksten Imperium anschließen.
Reclutar una Cápsula Saiyajin|Recruit a Saiyan Pod|Recrutar uma Cápsula Saiyajin|Recruter une Capsule saiyan|Eine Saiyajin-Kapsel rekrutieren
Nave única «Cápsula Saiyajin» con Vegeta (Ofensivo) y rasgo «Gravedad ×10»|Unique ship “Saiyan Pod” with Vegeta (Offensive) and the “Gravity ×10” trait|Nave única «Cápsula Saiyajin» com Vegeta (Ofensivo) e traço «Gravidade ×10»|Vaisseau unique « Capsule saiyan » avec Vegeta (Offensif) et trait « Gravité ×10 »|Einzigartiges Schiff „Saiyajin-Kapsel“ mit Vegeta (Offensiv) und Merkmal „Schwerkraft ×10“
Destruir su arsenal orbital|Destroy their orbital arsenal|Destruir o seu arsenal orbital|Détruire leur arsenal orbital|Ihr Orbitalarsenal zerstören
+500 mineral en tu mundo natal y +220 créditos|+500 ore on your homeworld and +220 credits|+500 minério no teu mundo natal e +220 créditos|+500 minerai sur ton monde natal et +220 crédits|+500 Erz auf deiner Heimatwelt und +220 Credits
Desmantelas sus plataformas antes de que se vuelvan una amenaza: +500 mineral y +220 créditos.|You dismantle their platforms before they become a threat: +500 ore and +220 credits.|Desmantelas as suas plataformas antes que se tornem uma ameaça: +500 minério e +220 créditos.|Tu démantèles leurs plateformes avant qu’elles ne deviennent une menace : +500 minerai et +220 crédits.|Du demontierst ihre Plattformen, bevor sie zur Bedrohung werden: +500 Erz und +220 Credits.
Reclutas una Cápsula Saiyajin liderada por Vegeta en {0}.|You recruit a Saiyan Pod led by Vegeta on {0}.|Recrutas uma Cápsula Saiyajin liderada por Vegeta em {0}.|Tu recrutes une Capsule saiyan menée par Vegeta à {0}.|Du rekrutierst auf {0} eine Saiyajin-Kapsel unter Vegeta.
Una Cápsula Saiyajin ultrarrápida bajo el mando de Vegeta se incorpora en tu mundo natal.|An ultra-fast Saiyan Pod commanded by Vegeta joins you on your homeworld.|Uma Cápsula Saiyajin ultrarrápida sob o comando de Vegeta junta-se a ti no teu mundo natal.|Une Capsule saiyan ultrarapide commandée par Vegeta te rejoint sur ton monde natal.|Eine ultraschnelle Saiyajin-Kapsel unter Vegeta stößt auf deiner Heimatwelt zu dir.
Los sensores en {0} detectan un desierto infinito recorrido por gusanos colosales y vetas de una especia que potencia la navegación y el comercio.|Sensors on {0} detect an endless desert roamed by colossal worms, with veins of a spice that boosts navigation and trade.|Os sensores em {0} detetam um deserto infinito percorrido por vermes colossais e veios de uma especiaria que potencia a navegação e o comércio.|Les capteurs de {0} détectent un désert infini parcouru de vers colossaux et des filons d’une épice qui dope la navigation et le commerce.|Die Sensoren auf {0} entdecken eine endlose Wüste voller riesiger Würmer und Adern eines Spice, das Navigation und Handel beflügelt.
Reclamar Arrakis|Claim Arrakis|Reclamar Arrakis|Revendiquer Arrakis|Arrakis beanspruchen
Añade «Dunas de Especia» (+35 % ingresos, +20 % minería), +30 cristal y fauna peligrosa|Adds “Spice Dunes” (+35% income, +20% mining), +30 crystal and dangerous wildlife|Acrescenta «Dunas de Especiaria» (+35 % rendimentos, +20 % mineração), +30 cristal e fauna perigosa|Ajoute « Dunes d’Épice » (+35 % de revenus, +20 % d’extraction), +30 cristal et une faune dangereuse|Verleiht „Spice-Dünen“ (+35 % Einnahmen, +20 % Bergbau), +30 Kristall und gefährliche Fauna
Comerciar con los Fremen|Trade with the Fremen|Negociar com os Fremen|Commercer avec les Fremen|Mit den Fremen handeln
+280 créditos y +120 de investigación|+280 credits and +120 research|+280 créditos e +120 de investigação|+280 crédits et +120 de recherche|+280 Credits und +120 Forschung
Los habitantes del desierto intercambian especia y cartas estelares: +280 créditos y +120 ciencia.|The desert dwellers trade spice and star charts: +280 credits and +120 science.|Os habitantes do deserto trocam especiaria e cartas estelares: +280 créditos e +120 ciência.|Les habitants du désert échangent de l’épice et des cartes stellaires : +280 crédits et +120 science.|Die Wüstenbewohner tauschen Spice und Sternkarten: +280 Credits und +120 Wissenschaft.
Descubres las Dunas de Especia en {0}.|You discover the Spice Dunes on {0}.|Descobres as Dunas de Especiaria em {0}.|Tu découvres les Dunes d’Épice à {0}.|Du entdeckst die Spice-Dünen auf {0}.
{0} queda marcado como mundo de Especia (+30 cristal). Los gusanos protegen el desierto.|{0} is marked as a Spice world (+30 crystal). The worms protect the desert.|{0} fica marcado como mundo da Especiaria (+30 cristal). Os vermes protegem o deserto.|{0} est désormais un monde de l’Épice (+30 cristal). Les vers protègent le désert.|{0} gilt nun als Spice-Welt (+30 Kristall). Die Würmer schützen die Wüste.
Anomalía en {0}: {1}.|Anomaly at {0}: {1}.|Anomalia em {0}: {1}.|Anomalie à {0} : {1}.|Anomalie bei {0}: {1}.
Cadena: {0} ({1}/3)|Chain: {0} ({1}/3)|Cadeia: {0} ({1}/3)|Chaîne : {0} ({1}/3)|Kette: {0} ({1}/3)
Siguiente fase en {0} t|Next phase in {0} t|Próxima fase em {0} t|Phase suivante dans {0} t|Nächste Phase in {0} R
Suceso pendiente|Event pending|Evento pendente|Événement en attente|Ereignis steht aus
Legado de Viltrum|Legacy of Viltrum|Legado de Viltrum|L’héritage de Viltrum|Das Erbe von Viltrum
Night City|Night City|Night City|Night City|Night City
Paradis y Marley|Paradis and Marley|Paradis e Marley|Paradis et Marley|Paradis und Marley
El Anillo Sagrado|The Sacred Ring|O Anel Sagrado|L’Anneau sacré|Der Heilige Ring
Flotilla errante|Wandering flotilla|Flotilha errante|Flottille errante|Irrende Flottille
Ecos de la colmena|Echoes of the hive|Ecos da colmeia|Échos de la ruche|Echos des Schwarms
Ofensivo|Offensive|Ofensivo|Offensif|Offensiv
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
Requiere {0} de cohesión|Requires {0} cohesion|Requer {0} de coesão|Requiert {0} de cohésion|Benötigt {0} Zusammenhalt
El caudillo pirata|The pirate warlord|O caudilho pirata|Le seigneur pirate|Der Piratenfürst
Los Relojeros|The Clockmakers|Os Relojoeiros|Les Horlogers|Die Uhrmacher
Relojeros|Clockmakers|Relojoeiros|Horlogers|Uhrmacher
Vorga Sin Puerto|Vorga Portless|Vorga Sem Porto|Vorga Sans-Port|Vorga Ohnehafen
Dax Rompelunas|Dax Moonbreaker|Dax Quebra-Luas|Dax Brise-Lunes|Dax Mondbrecher
Ishe la Paciente|Ishe the Patient|Ishe, a Paciente|Ishe la Patiente|Ishe die Geduldige
Korvan Tres Soles|Korvan Three Suns|Korvan Três Sóis|Korvan Trois-Soleils|Korvan Dreisonnen
La Viuda Orr|The Widow Orr|A Viúva Orr|La Veuve Orr|Die Witwe Orr
Maese Tizón|Master Ember|Mestre Tição|Maître Tison|Meister Glut
Nave del caudillo|Warlord’s ship|Nave do caudilho|Vaisseau du seigneur|Schiff des Piratenfürsten
Autómata relojero|Clockwork automaton|Autómato relojoeiro|Automate horloger|Uhrwerk-Automat
Gran Reloj|Great Clock|Grande Relógio|Grande Horloge|Große Uhr
Poder del caudillo|Warlord’s power|Poder do caudilho|Pouvoir du seigneur|Macht des Piratenfürsten
El mecanismo|The mechanism|O mecanismo|Le mécanisme|Der Mechanismus
Los piratas ya no pelean entre ellos. Cuanto más roban, más capitanes se unen.|The pirates no longer fight each other. The more they steal, the more captains join.|Os piratas já não lutam entre si. Quanto mais roubam, mais capitães se juntam.|Les pirates ne se battent plus entre eux. Plus ils volent, plus de capitaines les rejoignent.|Die Piraten kämpfen nicht mehr gegeneinander. Je mehr sie rauben, desto mehr Kapitäne schließen sich an.
Al llegar a 100 lanza el gran saqueo contra el imperio más rico que no le paga.|At 100 it launches the great plunder against the richest empire that is not paying.|Ao chegar a 100, lança o grande saque contra o império mais rico que não lhe paga.|À 100, il lance le grand pillage contre l’empire le plus riche qui ne paie pas.|Bei 100 beginnt der große Raubzug gegen das reichste Imperium, das nicht zahlt.
Unas máquinas antiguas han despertado. Toman un sistema tras otro para completar algo que nadie entiende.|Ancient machines have awoken. They take one system after another to complete something nobody understands.|Umas máquinas antigas despertaram. Tomam um sistema após outro para completar algo que ninguém entende.|D’anciennes machines se sont réveillées. Elles prennent un système après l’autre pour achever quelque chose que personne ne comprend.|Uralte Maschinen sind erwacht. Sie nehmen ein System nach dem anderen ein, um etwas zu vollenden, das niemand versteht.
Al llegar a 100 el mecanismo da la hora: cada pocos turnos, un pulso daña las naves y retrasa la ciencia de todos.|At 100 the mechanism strikes the hour: every few turns, a pulse damages ships and sets back everyone’s science.|Ao chegar a 100, o mecanismo dá a hora: a cada poucos turnos, um pulso danifica as naves e atrasa a ciência de todos.|À 100, le mécanisme sonne l’heure : tous les quelques tours, une impulsion endommage les vaisseaux et retarde la science de tous.|Bei 100 schlägt der Mechanismus die Stunde: Alle paar Runden beschädigt ein Impuls die Schiffe und wirft die Forschung aller zurück.
Pagar su cuota|Pay the fee|Pagar a quota|Payer sa cotisation|Abgabe zahlen
Llevarles mineral|Bring them ore|Levar-lhes minério|Leur livrer du minerai|Ihnen Erz bringen
Sobornar a sus capitanes|Bribe the captains|Subornar os capitães|Soudoyer ses capitaines|Kapitäne bestechen
Descifrar el mecanismo|Decipher the mechanism|Decifrar o mecanismo|Déchiffrer le mécanisme|Mechanismus entschlüsseln
Señalarle un rival|Point at a rival|Apontar-lhe um rival|Lui désigner un rival|Auf einen Rivalen lenken
Emitir una señal falsa|Send a false signal|Emitir um sinal falso|Émettre un faux signal|Falsches Signal senden
Pedir un frente común|Call for a common front|Pedir uma frente comum|Demander un front commun|Gemeinsame Front fordern
Frente común|Common front|Frente comum|Front commun|Gemeinsame Front
Frente común: {0} t|Common front: {0} t|Frente comum: {0} t|Front commun : {0} t|Gemeinsame Front: {0} R
Hora Detenida|Stopped Hour|Hora Parada|Heure arrêtée|Stehengebliebene Stunde
+12 % fábricas, +8 % investigación y +5 % velocidad de naves.|+12% factories, +8% research and +5% ship speed.|+12 % fábricas, +8 % investigação e +5 % velocidade das naves.|+12 % usines, +8 % recherche et +5 % vitesse des vaisseaux.|+12 % Fabriken, +8 % Forschung und +5 % Schiffstempo.
{0} une a todos los piratas en {1}.|{0} unites all the pirates at {1}.|{0} une todos os piratas em {1}.|{0} unit tous les pirates à {1}.|{0} vereint alle Piraten bei {1}.
{0} une a los piratas de la galaxia.|{0} unites the pirates of the galaxy.|{0} une os piratas da galáxia.|{0} unit les pirates de la galaxie.|{0} vereint die Piraten der Galaxis.
Las máquinas antiguas de {0} se ponen en marcha.|The ancient machines of {0} start moving.|As máquinas antigas de {0} põem-se em marcha.|Les anciennes machines de {0} se mettent en marche.|Die uralten Maschinen von {0} setzen sich in Gang.
Los Relojeros despiertan en {0}.|The Clockmakers awaken at {0}.|Os Relojoeiros despertam em {0}.|Les Horlogers se réveillent à {0}.|Die Uhrmacher erwachen bei {0}.
¡Victoria! {0} cae en {1}.|Victory! {0} falls at {1}.|Vitória! {0} cai em {1}.|Victoire ! {0} tombe à {1}.|Sieg! {0} fällt bei {1}.
{0} cae en {1}.|{0} falls at {1}.|{0} cai em {1}.|{0} tombe à {1}.|{0} fällt bei {1}.
{0}: tu trabajo en la sombra acaba con la amenaza sin una batalla.|{0}: your work in the shadows ends the threat without a battle.|{0}: o teu trabalho na sombra acaba com a ameaça sem uma batalha.|{0} : ton travail dans l’ombre met fin à la menace sans bataille.|{0}: Deine Arbeit im Verborgenen beendet die Bedrohung ohne Schlacht.
{0} cae sin una sola batalla.|{0} falls without a single battle.|{0} cai sem uma única batalha.|{0} tombe sans une seule bataille.|{0} fällt ohne eine einzige Schlacht.
{0} acaba con {1} en {2}.|{0} puts an end to {1} at {2}.|{0} acaba com {1} em {2}.|{0} met fin à {1} à {2}.|{0} besiegt {1} bei {2}.
{0} acaban con {1} en {2}.|{0} put an end to {1} at {2}.|{0} acabam com {1} em {2}.|{0} mettent fin à {1} à {2}.|{0} besiegen {1} bei {2}.
{0} cae en {1}, y no has sido tú.|{0} falls at {1}, and it was not you.|{0} cai em {1}, e não foste tu.|{0} tombe à {1}, et ce n’est pas grâce à toi.|{0} fällt bei {1}, und du warst es nicht.
{0} cae a manos de otro imperio.|{0} falls to another empire.|{0} cai às mãos de outro império.|{0} tombe aux mains d’un autre empire.|{0} fällt durch ein anderes Imperium.
{0} pierde el control de sus capitanes. Los piratas vuelven a pelear entre ellos.|{0} loses control of the captains. The pirates go back to fighting each other.|{0} perde o controlo dos capitães. Os piratas voltam a lutar entre si.|{0} perd le contrôle de ses capitaines. Les pirates se battent de nouveau entre eux.|{0} verliert die Kontrolle über die Kapitäne. Die Piraten bekämpfen sich wieder gegenseitig.
Los Relojeros se detienen todos a la vez. Nadie sabe por qué.|The Clockmakers all stop at once. Nobody knows why.|Os Relojoeiros param todos ao mesmo tempo. Ninguém sabe porquê.|Les Horlogers s’arrêtent tous en même temps. Personne ne sait pourquoi.|Die Uhrmacher halten alle gleichzeitig an. Niemand weiß, warum.
Los demás imperios se unen contra la amenaza sin esperarte.|The other empires unite against the threat without waiting for you.|Os outros impérios unem-se contra a ameaça sem esperar por ti.|Les autres empires s’unissent contre la menace sans t’attendre.|Die anderen Imperien verbünden sich gegen die Bedrohung, ohne auf dich zu warten.
¡El gran saqueo! Toda la flota pirata vuela hacia {0}.|The great plunder! The whole pirate fleet flies towards {0}.|O grande saque! Toda a frota pirata voa para {0}.|Le grand pillage ! Toute la flotte pirate vole vers {0}.|Der große Raubzug! Die ganze Piratenflotte fliegt nach {0}.
El gran saqueo pirata cae sobre {0}.|The great pirate plunder falls upon {0}.|O grande saque pirata cai sobre {0}.|Le grand pillage pirate s’abat sur {0}.|Der große Piratenraubzug trifft {0}.
El gran saqueo|The great plunder|O grande saque|Le grand pillage|Der große Raubzug
Los Relojeros se dirigen a {0}.|The Clockmakers are heading for {0}.|Os Relojoeiros dirigem-se a {0}.|Les Horlogers se dirigent vers {0}.|Die Uhrmacher steuern {0} an.
{0} se detiene: los Relojeros lo han convertido en una pieza de su mecanismo.|{0} stops: the Clockmakers have turned it into a part of their mechanism.|{0} para: os Relojoeiros transformaram-no numa peça do seu mecanismo.|{0} s’arrête : les Horlogers en ont fait une pièce de leur mécanisme.|{0} steht still: Die Uhrmacher haben es zu einem Teil ihres Mechanismus gemacht.
Los Relojeros paran {0}.|The Clockmakers stop {0}.|Os Relojoeiros param {0}.|Les Horlogers arrêtent {0}.|Die Uhrmacher halten {0} an.
Los Relojeros paran {0}, que era de {1}.|The Clockmakers stop {0}, which belonged to {1}.|Os Relojoeiros param {0}, que era de {1}.|Les Horlogers arrêtent {0}, qui appartenait à {1}.|Die Uhrmacher halten {0} an, das zu {1} gehörte.
El mecanismo está completo|The mechanism is complete|O mecanismo está completo|Le mécanisme est complet|Der Mechanismus ist vollständig
El mecanismo da la hora: el pulso daña todas las naves y retrasa la ciencia de todos.|The mechanism strikes the hour: the pulse damages every ship and sets back everyone’s science.|O mecanismo dá a hora: o pulso danifica todas as naves e atrasa a ciência de todos.|Le mécanisme sonne l’heure : l’impulsion endommage tous les vaisseaux et retarde la science de tous.|Der Mechanismus schlägt die Stunde: Der Impuls beschädigt alle Schiffe und wirft die Forschung aller zurück.
La amenaza ya ha pasado|The threat is over|A ameaça já passou|La menace est passée|Die Bedrohung ist vorbei
Hay tregua: {0} t|Truce: {0} t|Há trégua: {0} t|Trêve : {0} t|Waffenruhe: {0} R
Falta mineral en la capital|Not enough ore in the capital|Falta minério na capital|Pas assez de minerai dans la capitale|Zu wenig Erz in der Hauptstadt
Espera {0} t|Wait {0} t|Espera {0} t|Attends {0} t|Warte {0} R
No conoces a nadie en paz contigo|You know no one at peace with you|Não conheces ninguém em paz contigo|Tu ne connais personne en paix avec toi|Du kennst niemanden, der mit dir in Frieden lebt
Ya apunta a otro: {0} t|Already aimed elsewhere: {0} t|Já aponta para outro: {0} t|Vise déjà un autre : {0} t|Schon anderswohin gelenkt: {0} R
No conoces a ningún rival|You know no rivals|Não conheces nenhum rival|Tu ne connais aucun rival|Du kennst keine Rivalen
No disponible|Not available|Indisponível|Indisponible|Nicht verfügbar
Pagas la cuota de {0}: {1} turnos de tregua.|You pay {0}’s fee: {1} turns of truce.|Pagas a quota de {0}: {1} turnos de trégua.|Tu paies la cotisation de {0} : {1} tours de trêve.|Du zahlst die Abgabe an {0}: {1} Runden Waffenruhe.
Los Relojeros aceptan tu mineral: {0} turnos de tregua.|The Clockmakers accept your ore: {0} turns of truce.|Os Relojoeiros aceitam o teu minério: {0} turnos de trégua.|Les Horlogers acceptent ton minerai : {0} tours de trêve.|Die Uhrmacher nehmen dein Erz an: {0} Runden Waffenruhe.
Un capitán pirata cambia de bando por una bolsa de créditos.|A pirate captain switches sides for a bag of credits.|Um capitão pirata muda de lado por uma bolsa de créditos.|Un capitaine pirate change de camp pour une bourse de crédits.|Ein Piratenkapitän wechselt für einen Beutel Credits die Seite.
Tus técnicos descifran otra pieza del mecanismo.|Your technicians decipher another piece of the mechanism.|Os teus técnicos decifram outra peça do mecanismo.|Tes techniciens déchiffrent une autre pièce du mécanisme.|Deine Techniker entschlüsseln ein weiteres Teil des Mechanismus.
Nadie quiere unirse a tu frente común. Mejora antes tus relaciones.|Nobody wants to join your common front. Improve your relations first.|Ninguém quer juntar-se à tua frente comum. Melhora primeiro as tuas relações.|Personne ne veut rejoindre ton front commun. Améliore d’abord tes relations.|Niemand will sich deiner gemeinsamen Front anschließen. Verbessere erst deine Beziehungen.
Frente común contra la amenaza: {0}.|Common front against the threat: {0}.|Frente comum contra a ameaça: {0}.|Front commun contre la menace : {0}.|Gemeinsame Front gegen die Bedrohung: {0}.
Reúnes un frente común contra la amenaza.|You rally a common front against the threat.|Reúnes uma frente comum contra a ameaça.|Tu réunis un front commun contre la menace.|Du versammelst eine gemeinsame Front gegen die Bedrohung.
{0} descubre quién dirigió la amenaza hacia sus mundos.|{0} finds out who steered the threat towards their worlds.|{0} descobre quem dirigiu a ameaça para os seus mundos.|{0} découvre qui a dirigé la menace vers ses mondes.|{0} findet heraus, wer die Bedrohung auf die eigenen Welten gelenkt hat.
{0} descubren quién dirigió la amenaza hacia sus mundos.|{0} find out who steered the threat towards their worlds.|{0} descobrem quem dirigiu a ameaça para os seus mundos.|{0} découvrent qui a dirigé la menace vers leurs mondes.|{0} finden heraus, wer die Bedrohung auf ihre Welten gelenkt hat.
La amenaza cambia de rumbo hacia {0}. Nadie sospecha de ti.|The threat changes course towards {0}. Nobody suspects you.|A ameaça muda de rumo para {0}. Ninguém suspeita de ti.|La menace change de cap vers {0}. Personne ne te soupçonne.|Die Bedrohung ändert den Kurs auf {0}. Niemand verdächtigt dich.
Vencisteis juntos a un enemigo común|You beat a common enemy together|Venceram juntos um inimigo comum|Vous avez vaincu ensemble un ennemi commun|Ihr habt gemeinsam einen Feind besiegt
Lanzaste la amenaza contra ellos|You set the threat on them|Lançaste a ameaça contra eles|Tu as lancé la menace contre eux|Du hast die Bedrohung auf sie gehetzt
Rebelión en {0}|Rebellion on {0}|Rebelião em {0}|Rébellion sur {0}|Rebellion auf {0}
Malestar en {0}|Unrest on {0}|Mal-estar em {0}|Mécontentement sur {0}|Unmut auf {0}
{0} está a medio camino de la rebelión.|{0} is halfway to rebellion.|{0} está a meio caminho da rebelião.|{0} est à mi-chemin de la rébellion.|{0} ist auf halbem Weg zur Rebellion.
La capital arde: disturbios en {0} durante 8 turnos.|The capital burns: riots on {0} for 8 turns.|A capital arde: distúrbios em {0} durante 8 turnos.|La capitale brûle : émeutes sur {0} pendant 8 tours.|Die Hauptstadt brennt: 8 Runden Unruhen auf {0}.
Al llegar a 100 estallan disturbios en la capital.|At 100 riots break out in the capital.|Ao chegar a 100, rebentam distúrbios na capital.|À 100, des émeutes éclatent dans la capitale.|Bei 100 brechen in der Hauptstadt Unruhen aus.
Al llegar a 100 el planeta se independiza.|At 100 the planet breaks away.|Ao chegar a 100, o planeta torna-se independente.|À 100, la planète prend son indépendance.|Bei 100 sagt sich der Planet los.
Causas|Causes|Causas|Causes|Ursachen
impuestos altos|high taxes|impostos altos|impôts élevés|hohe Steuern
guerra|war|guerra|guerre|Krieg
convivencia entre especies|friction between species|convivência entre espécies|cohabitation des espèces|Zusammenleben der Spezies
planeta sometido|subjugated planet|planeta submetido|planète soumise|unterworfener Planet
ocupación|occupation|ocupação|occupation|Besatzung
desgaste de la guerra|war exhaustion|desgaste da guerra|usure de la guerre|Kriegsmüdigkeit
mal clima|poor climate|mau clima|mauvais climat|schlechtes Klima
opresión|oppression|opressão|oppression|Unterdrückung
sucesos recientes|recent events|acontecimentos recentes|événements récents|jüngste Ereignisse
edicto de sobrecarga|overload edict|édito de sobrecarga|édit de surcharge|Überlastungsedikt
Hacer concesiones|Make concessions|Fazer concessões|Faire des concessions|Zugeständnisse machen
Bajar impuestos al 5 %|Cut taxes to 5%|Baixar impostos para 5 %|Baisser les impôts à 5 %|Steuern auf 5 % senken
Mejora la estabilidad|Improves stability|Melhora a estabilidade|Améliore la stabilité|Verbessert die Stabilität
Enviar tropas a la calle|Send troops onto the streets|Enviar tropas para a rua|Envoyer les troupes dans la rue|Truppen auf die Straße schicken
−45 · −6 % de población|−45 · −6% population|−45 · −6 % de população|−45 · −6 % de population|−45 · −6 % Bevölkerung
Hace falta una nave de guerra o un transporte en órbita|Requires a warship or transport in orbit|É preciso uma nave de guerra ou um transporte em órbita|Il faut un vaisseau de guerre ou un transport en orbite|Erfordert ein Kriegsschiff oder einen Transporter im Orbit
Los impuestos ya son bajos|Taxes are already low|Os impostos já são baixos|Les impôts sont déjà bas|Die Steuern sind bereits niedrig
Concesiones en {0}: la calle se calma un poco.|Concessions on {0}: the streets calm down a little.|Concessões em {0}: a rua acalma um pouco.|Concessions sur {0} : la rue se calme un peu.|Zugeständnisse auf {0}: Die Straße beruhigt sich etwas.
Tus tropas despejan las calles de {0}.|Your troops clear the streets of {0}.|As tuas tropas limpam as ruas de {0}.|Tes troupes dégagent les rues de {0}.|Deine Truppen räumen die Straßen von {0}.
Falta de dinero|Lack of money|Falta de dinheiro|Manque d’argent|Geldmangel
Pierdes {0} créditos por turno. Te quedan para {1} turnos.|You lose {0} credits per turn. You have enough for {1} turns.|Perdes {0} créditos por turno. Restam-te para {1} turnos.|Tu perds {0} crédits par tour. Il t’en reste pour {1} tours.|Du verlierst {0} Credits pro Runde. Es reicht noch für {1} Runden.
Pierdes {0} créditos por turno. No te queda nada.|You lose {0} credits per turn. You have nothing left.|Perdes {0} créditos por turno. Não te resta nada.|Tu perds {0} crédits par tour. Il ne te reste rien.|Du verlierst {0} Credits pro Runde. Es ist nichts mehr übrig.
Vuelves a ganar créditos: la situación mejora.|You are earning credits again: the situation is improving.|Voltas a ganhar créditos: a situação melhora.|Tu gagnes de nouveau des crédits : la situation s’améliore.|Du nimmst wieder Credits ein: Die Lage bessert sich.
A partir de 40 la flota se deteriora. Al llegar a 100 tendrás que elegir qué sacrificas.|From 40 on the fleet deteriorates. At 100 you will have to choose what to sacrifice.|A partir de 40 a frota deteriora-se. Ao chegar a 100 terás de escolher o que sacrificas.|À partir de 40, la flotte se détériore. À 100, tu devras choisir quoi sacrifier.|Ab 40 verfällt die Flotte. Bei 100 musst du entscheiden, was du opferst.
Pedir un préstamo|Take out a loan|Pedir um empréstimo|Demander un prêt|Kredit aufnehmen
+{0} · devuelves {1} × {2} t|+{0} · repay {1} × {2} t|+{0} · devolves {1} × {2} t|+{0} · à rembourser {1} × {2} t|+{0} · Rückzahlung {1} × {2} R
devuelves {0} × {1} t|repay {0} × {1} t|devolves {0} × {1} t|à rembourser {0} × {1} t|Rückzahlung {0} × {1} R
Ya debes {0} × {1} t|You already owe {0} × {1} t|Já deves {0} × {1} t|Tu dois déjà {0} × {1} t|Du schuldest bereits {0} × {1} R
Vender en el mercado|Sell on the market|Vender no mercado|Vendre au marché|Auf dem Markt verkaufen
Mineral y cristal|Ore and crystal|Minério e cristal|Minerai et cristal|Erz und Kristall
Revisar las flotas|Review the fleets|Rever as frotas|Passer les flottes en revue|Flotten prüfen
Mantenimiento: {0} por turno|Upkeep: {0} per turn|Manutenção: {0} por turno|Entretien : {0} par tour|Unterhalt: {0} pro Runde
No tienes créditos para pagar el mantenimiento de la flota ({0} cr).|You cannot afford the fleet’s upkeep ({0} cr).|Não tens créditos para pagar a manutenção da frota ({0} cr).|Tu n’as pas assez de crédits pour l’entretien de la flotte ({0} cr).|Du kannst den Unterhalt der Flotte nicht zahlen ({0} Cr).
Terminas de devolver el préstamo.|You finish repaying the loan.|Acabas de pagar o empréstimo.|Tu finis de rembourser le prêt.|Der Kredit ist zurückgezahlt.
Pides un préstamo de {0} créditos: devolverás {1} por turno durante {2} turnos.|You take out a loan of {0} credits: you will repay {1} per turn for {2} turns.|Pedes um empréstimo de {0} créditos: devolverás {1} por turno durante {2} turnos.|Tu empruntes {0} crédits : tu rembourseras {1} par tour pendant {2} tours.|Du nimmst einen Kredit von {0} Credits auf: {2} Runden lang zahlst du {1} pro Runde zurück.
Primer contacto|First contact|Primeiro contacto|Premier contact|Erstkontakt
Tus sensores captan señales de un imperio desconocido.|Your sensors pick up signals from an unknown empire.|Os teus sensores captam sinais de um império desconhecido.|Tes capteurs détectent les signaux d’un empire inconnu.|Deine Sensoren empfangen Signale eines unbekannten Imperiums.
Señales desconocidas|Unknown signals|Sinais desconhecidos|Signaux inconnus|Unbekannte Signale
Escucháis sin responder. Tardaréis más, pero sabréis mucho de ellos.|You listen without answering. It will take longer, but you will learn a lot about them.|Escutam sem responder. Vão demorar mais, mas saberão muito sobre eles.|Vous écoutez sans répondre. Ce sera plus long, mais vous en saurez beaucoup sur eux.|Ihr hört zu, ohne zu antworten. Es dauert länger, aber ihr erfahrt viel über sie.
Vuestros lingüistas intercambian números, sonidos y dibujos.|Your linguists exchange numbers, sounds and drawings.|Os vossos linguistas trocam números, sons e desenhos.|Vos linguistes échangent des nombres, des sons et des dessins.|Eure Linguisten tauschen Zahlen, Klänge und Zeichnungen aus.
Al llegar a 100 podréis hablar.|At 100 you will be able to talk.|Ao chegar a 100 poderão falar.|À 100, vous pourrez parler.|Bei 100 könnt ihr miteinander sprechen.
Enviar lingüistas|Send linguists|Enviar linguistas|Envoyer des linguistes|Linguisten entsenden
40 créditos · +25|40 credits · +25|40 créditos · +25|40 crédits · +25|40 Credits · +25
Ya están trabajando en ello|They are already working on it|Já estão a trabalhar nisso|Ils y travaillent déjà|Sie arbeiten bereits daran
Saludar abiertamente|Greet them openly|Saudar abertamente|Saluer ouvertement|Offen grüßen
Observar en silencio|Observe in silence|Observar em silêncio|Observer en silence|Schweigend beobachten
Más rápido|Faster|Mais rápido|Plus rapide|Schneller
Más lento · 15 t de espionaje|Slower · 15 t of espionage|Mais lento · 15 t de espionagem|Plus lent · 15 t d’espionnage|Langsamer · 15 R Spionage
Los has observado en silencio: durante 15 turnos ves lo que ve {0}.|You observed them in silence: for 15 turns you see what {0} sees.|Observaste-os em silêncio: durante 15 turnos vês o que vê {0}.|Tu les as observés en silence : pendant 15 tours, tu vois ce que voit {0}.|Du hast sie schweigend beobachtet: 15 Runden lang siehst du, was {0} sieht.
Cansancio de la guerra|War weariness|Cansaço da guerra|Lassitude de la guerre|Kriegsmüdigkeit
Las bajas y los planetas perdidos agotan a tu pueblo y restan estabilidad.|Casualties and lost planets wear out your people and reduce stability.|As baixas e os planetas perdidos esgotam o teu povo e reduzem a estabilidade.|Les pertes et les planètes perdues épuisent ton peuple et réduisent la stabilité.|Verluste und verlorene Planeten zermürben dein Volk und senken die Stabilität.
Al llegar a 100 exigirán la paz.|At 100 they will demand peace.|Ao chegar a 100 exigirão a paz.|À 100, il exigera la paix.|Bei 100 wird es Frieden fordern.
Negociar la paz|Negotiate peace|Negociar a paz|Négocier la paix|Frieden aushandeln
estable|stable|estável|stable|stabil
por turno|per turn|por turno|par tour|pro Runde
llega a 100 en {0} t|reaches 100 in {0} t|chega a 100 em {0} t|atteint 100 dans {0} t|erreicht 100 in {0} R
se resuelve en {0} t|resolved in {0} t|resolve-se em {0} t|résolu dans {0} t|gelöst in {0} R
más máquinas en {0} t|more machines in {0} t|mais máquinas em {0} t|plus de machines dans {0} t|weitere Maschinen in {0} R
Tregua contigo: {0} t|Truce with you: {0} t|Trégua contigo: {0} t|Trêve avec toi : {0} t|Waffenruhe mit dir: {0} R
Apunta a|Aimed at|Aponta para|Vise|Zielt auf
Sistemas tomados: {0} de {1}|Systems taken: {0} of {1}|Sistemas tomados: {0} de {1}|Systèmes pris : {0} sur {1}|Eingenommene Systeme: {0} von {1}
Corsarios en activo: {0}|Active corsairs: {0}|Corsários ativos: {0}|Corsaires actifs : {0}|Aktive Korsaren: {0}
Capitanes sobornados|Bribed captains|Capitães subornados|Capitaines soudoyés|Bestochene Kapitäne
Mecanismo descifrado|Mechanism deciphered|Mecanismo decifrado|Mécanisme déchiffré|Mechanismus entschlüsselt
Elige a quién enviarla. Hay un 35 % de que te descubran: 25 menos de su opinión y 6 menos de la de todos.|Choose who to send it to. There is a 35% chance of being found out: 25 less of their opinion and 6 less of everyone’s.|Escolhe a quem a enviar. Há 35 % de hipóteses de seres descoberto: menos 25 da opinião deles e menos 6 da de todos.|Choisis vers qui l’envoyer. Il y a 35 % de risque d’être découvert : −25 de son opinion et −6 de celle de tous.|Wähle, auf wen du sie lenkst. Mit 35 % Wahrscheinlichkeit fliegst du auf: 25 weniger Meinung bei ihnen und 6 weniger bei allen.
Ver en el Diario|View in the Journal|Ver no Diário|Voir dans le Journal|Im Tagebuch ansehen
{0} créditos|{0} credits|{0} créditos|{0} crédits|{0} Credits
{0} de mineral|{0} ore|{0} de minério|{0} de minerai|{0} Erz
{0} turnos de tregua|{0} turns of truce|{0} turnos de trégua|{0} tours de trêve|{0} Runden Waffenruhe
40 de cohesión|40 cohesion|40 de coesão|40 de cohésion|40 Zusammenhalt
se unirán los que mejor opinión tengan de ti|those with the best opinion of you will join|juntar-se-ão os que tiverem melhor opinião de ti|ceux qui ont la meilleure opinion de toi te rejoindront|es schließen sich die an, die am besten über dich denken
Proponer un frente común|Propose a common front|Propor uma frente comum|Proposer un front commun|Gemeinsame Front vorschlagen
Rechazarlo|Refuse|Recusar|Refuser|Ablehnen
No hacer nada todavía|Do nothing yet|Não fazer nada por agora|Ne rien faire pour l’instant|Vorerst nichts tun
podrás decidir otra cosa desde el Diario|you can decide otherwise from the Journal|poderás decidir outra coisa no Diário|tu pourras changer d’avis depuis le Journal|du kannst dich im Tagebuch noch umentscheiden
Llega un recibo escrito a mano. La letra es impecable.|A handwritten receipt arrives. The penmanship is impeccable.|Chega um recibo escrito à mão. A letra é impecável.|Un reçu écrit à la main arrive. L’écriture est impeccable.|Eine handgeschriebene Quittung trifft ein. Die Schrift ist makellos.
Las máquinas pesan cada carga dos veces. Luego dan media vuelta.|The machines weigh each load twice. Then they turn around.|As máquinas pesam cada carga duas vezes. Depois dão meia-volta.|Les machines pèsent chaque chargement deux fois. Puis elles font demi-tour.|Die Maschinen wiegen jede Ladung zweimal. Dann kehren sie um.
Por una vez, todos los embajadores miran el mismo mapa.|For once, all the ambassadors are looking at the same map.|Por uma vez, todos os embaixadores olham para o mesmo mapa.|Pour une fois, tous les ambassadeurs regardent la même carte.|Ausnahmsweise blicken alle Botschafter auf dieselbe Karte.
Los embajadores toman notas y cambian de tema.|The ambassadors take notes and change the subject.|Os embaixadores tomam notas e mudam de assunto.|Les ambassadeurs prennent des notes et changent de sujet.|Die Botschafter machen sich Notizen und wechseln das Thema.
Tu respuesta tiene una sola palabra. La repiten en todos los puertos.|Your answer is a single word. They repeat it in every port.|A tua resposta tem uma só palavra. Repetem-na em todos os portos.|Ta réponse tient en un mot. On le répète dans tous les ports.|Deine Antwort besteht aus einem einzigen Wort. Man wiederholt es in jedem Hafen.
Tus sensores no dejan de mirarlas. Ellas no te miran.|Your sensors never stop watching them. They do not watch you.|Os teus sensores não param de as observar. Elas não olham para ti.|Tes capteurs ne les quittent pas des yeux. Elles ne te regardent pas.|Deine Sensoren lassen sie nicht aus den Augen. Sie sehen dich nicht an.
{0} reúne a los piratas|{0} gathers the pirates|{0} reúne os piratas|{0} rassemble les pirates|{0} versammelt die Piraten
Los piratas llevaban siglos robándose entre ellos. {0} los ha sentado a la misma mesa en {1}. El mensaje es corto: quien pague dormirá tranquilo.|The pirates had been robbing each other for centuries. {0} has sat them at the same table at {1}. The message is short: those who pay will sleep soundly.|Os piratas roubavam-se uns aos outros há séculos. {0} sentou-os à mesma mesa em {1}. A mensagem é curta: quem pagar dormirá descansado.|Les pirates se volaient entre eux depuis des siècles. {0} les a réunis à la même table à {1}. Le message est court : qui paie dormira tranquille.|Jahrhundertelang haben die Piraten einander bestohlen. {0} hat sie bei {1} an einen Tisch gesetzt. Die Botschaft ist kurz: Wer zahlt, schläft ruhig.
Algo ha empezado a andar|Something has started moving|Algo começou a andar|Quelque chose s’est mis en marche|Etwas hat sich in Gang gesetzt
Bajo la corteza de {0} había un reloj del tamaño de una ciudad. Esta mañana se ha puesto en marcha y sus máquinas buscan otros mundos donde encajar la siguiente pieza.|Beneath the crust of {0} there was a clock the size of a city. This morning it started running, and its machines are looking for other worlds to fit the next piece.|Sob a crosta de {0} havia um relógio do tamanho de uma cidade. Esta manhã pôs-se em marcha e as suas máquinas procuram outros mundos onde encaixar a peça seguinte.|Sous la croûte de {0} se trouvait une horloge de la taille d’une ville. Ce matin, elle s’est mise en marche et ses machines cherchent d’autres mondes où placer la pièce suivante.|Unter der Kruste von {0} lag eine Uhr, so groß wie eine Stadt. Heute Morgen lief sie an, und ihre Maschinen suchen andere Welten für das nächste Teil.
La cuota, otra vez|The fee, again|A quota, outra vez|La cotisation, encore|Schon wieder die Abgabe
El cobrador de {0} saluda por tu nombre. La cuota ha subido un poco, dice, como todo.|{0}’s collector greets you by name. The fee has gone up a little, they say, like everything else.|O cobrador de {0} cumprimenta-te pelo nome. A quota subiu um pouco, diz, como tudo.|Le percepteur de {0} te salue par ton nom. La cotisation a un peu augmenté, dit-il, comme tout.|Der Eintreiber von {0} grüßt dich mit Namen. Die Abgabe sei ein wenig gestiegen, sagt er, wie alles.
Pagar otra vez|Pay again|Pagar outra vez|Payer encore|Noch einmal zahlen
No pagar más|Stop paying|Não pagar mais|Ne plus payer|Nicht mehr zahlen
los piratas vuelven a atacarte|the pirates attack you again|os piratas voltam a atacar-te|les pirates t’attaquent de nouveau|die Piraten greifen dich wieder an
El cobrador cuenta los créditos en voz alta. Están todos.|The collector counts the credits aloud. They are all there.|O cobrador conta os créditos em voz alta. Estão todos.|Le percepteur compte les crédits à voix haute. Le compte y est.|Der Eintreiber zählt die Credits laut nach. Es stimmt.
El cobrador se marcha silbando. Eso es lo que preocupa.|The collector leaves whistling. That is the worrying part.|O cobrador vai-se embora a assobiar. Isso é que preocupa.|Le percepteur s’en va en sifflotant. C’est bien ce qui inquiète.|Der Eintreiber geht pfeifend davon. Genau das macht Sorgen.
Tienen hambre otra vez|They are hungry again|Têm fome outra vez|Elles ont encore faim|Sie haben wieder Hunger
Las máquinas han vuelto a la puerta de tu sistema. No amenazan ni piden. Esperan, con las bodegas abiertas.|The machines are back at your system’s door. They neither threaten nor ask. They wait, with their holds open.|As máquinas voltaram à porta do teu sistema. Não ameaçam nem pedem. Esperam, com os porões abertos.|Les machines sont revenues à la porte de ton système. Elles ne menacent pas, ne demandent rien. Elles attendent, soutes ouvertes.|Die Maschinen stehen wieder vor der Tür deines Systems. Sie drohen nicht und bitten nicht. Sie warten mit offenen Laderäumen.
Llevarles más mineral|Bring them more ore|Levar-lhes mais minério|Leur livrer encore du minerai|Ihnen mehr Erz bringen
Cerrarles el paso|Bar their way|Barrar-lhes o caminho|Leur barrer la route|Ihnen den Weg versperren
las máquinas vuelven a buscar tus mundos|the machines seek your worlds again|as máquinas voltam a procurar os teus mundos|les machines cherchent de nouveau tes mondes|die Maschinen suchen wieder deine Welten
Las bodegas se cierran. Otros doce turnos de silencio.|The holds close. Another twelve turns of silence.|Os porões fecham-se. Mais doze turnos de silêncio.|Les soutes se referment. Encore douze tours de silence.|Die Laderäume schließen sich. Weitere zwölf Runden Stille.
Las bodegas se quedan abiertas un rato más. Luego, no.|The holds stay open a while longer. Then they do not.|Os porões ficam abertos mais um pouco. Depois, não.|Les soutes restent ouvertes encore un moment. Puis non.|Die Laderäume bleiben noch eine Weile offen. Dann nicht mehr.
Una mesa sin nadie|An empty table|Uma mesa sem ninguém|Une table vide|Ein leerer Tisch
Los capitanes que compraste han cambiado las cerraduras. {0} descubre que manda sobre una nave vacía.|The captains you bought have changed the locks. {0} finds an empty ship to command.|Os capitães que compraste mudaram as fechaduras. {0} descobre que comanda uma nave vazia.|Les capitaines que tu as achetés ont changé les serrures. {0} découvre un vaisseau vide à commander.|Die Kapitäne, die du gekauft hast, haben die Schlösser ausgetauscht. {0} befehligt nur noch ein leeres Schiff.
La nave de {0} se parte en dos. En las bodegas hay de todo: cuadros, coronas, juguetes. Todo tenía dueño.|{0}’s ship breaks in two. The holds contain everything: paintings, crowns, toys. All of it had an owner.|A nave de {0} parte-se em duas. Nos porões há de tudo: quadros, coroas, brinquedos. Tudo tinha dono.|Le vaisseau de {0} se brise en deux. Dans les soutes, il y a de tout : tableaux, couronnes, jouets. Tout avait un propriétaire.|Das Schiff von {0} bricht entzwei. In den Laderäumen liegt alles Mögliche: Gemälde, Kronen, Spielzeug. Alles gehörte einmal jemandem.
Quedarte con el tesoro|Keep the treasure|Ficar com o tesouro|Garder le trésor|Den Schatz behalten
Devolver lo robado|Return what was stolen|Devolver o roubado|Rendre le butin|Das Diebesgut zurückgeben
Contratar a sus capitanes|Hire the captains|Contratar os capitães|Engager ses capitaines|Die Kapitäne anheuern
3 naves de guerra nuevas en tu capital|3 new warships at your capital|3 naves de guerra novas na tua capital|3 nouveaux vaisseaux de guerre dans ta capitale|3 neue Kriegsschiffe in deiner Hauptstadt
El inventario ocupa tres habitaciones.|The inventory fills three rooms.|O inventário ocupa três salas.|L’inventaire occupe trois pièces.|Das Inventar füllt drei Räume.
Las colas para recuperar las cosas dan la vuelta a tres embajadas.|The queues to recover belongings wind around three embassies.|As filas para recuperar as coisas dão a volta a três embaixadas.|Les files pour récupérer ses biens font le tour de trois ambassades.|Die Schlangen vor der Rückgabe reichen um drei Botschaften.
Firman el contrato con el nombre verdadero. A algunos les cuesta recordarlo.|They sign the contract with their real names. Some have trouble remembering them.|Assinam o contrato com o nome verdadeiro. A alguns custa lembrá-lo.|Ils signent le contrat de leur vrai nom. Certains ont du mal à s’en souvenir.|Sie unterschreiben mit ihrem echten Namen. Manchen fällt er kaum noch ein.
El reloj se para|The clock stops|O relógio para|L’horloge s’arrête|Die Uhr bleibt stehen
La última pieza no era una pieza, era una pregunta. Tus técnicos la contestan y todas las agujas bajan a la vez.|The last piece was not a piece but a question. Your technicians answer it, and all the hands drop at once.|A última peça não era uma peça, era uma pergunta. Os teus técnicos respondem-lhe e todos os ponteiros descem ao mesmo tempo.|La dernière pièce n’était pas une pièce, mais une question. Tes techniciens y répondent et toutes les aiguilles retombent en même temps.|Das letzte Teil war kein Teil, sondern eine Frage. Deine Techniker beantworten sie, und alle Zeiger sinken zugleich.
El gran reloj cae hacia dentro, engranaje a engranaje. La última aguja se queda marcando una hora que no existe.|The great clock collapses inwards, gear by gear. The last hand is left pointing at an hour that does not exist.|O grande relógio cai para dentro, engrenagem a engrenagem. O último ponteiro fica a marcar uma hora que não existe.|La grande horloge s’effondre sur elle-même, engrenage par engrenage. La dernière aiguille reste sur une heure qui n’existe pas.|Die große Uhr stürzt in sich zusammen, Zahnrad um Zahnrad. Der letzte Zeiger bleibt auf einer Stunde stehen, die es nicht gibt.
Estudiar el corazón|Study the heart|Estudar o coração|Étudier le cœur|Das Herz untersuchen
Repartir las piezas|Share out the pieces|Repartir as peças|Partager les pièces|Die Teile verteilen
Dentro no hay ningún motor. Solo una hora, detenida, que pesa más que el resto.|There is no engine inside. Only an hour, stopped, heavier than all the rest.|Lá dentro não há nenhum motor. Só uma hora, parada, que pesa mais do que o resto.|Il n’y a aucun moteur à l’intérieur. Seulement une heure, arrêtée, plus lourde que tout le reste.|Im Inneren ist kein Motor. Nur eine Stunde, stehengeblieben, schwerer als alles andere.
Un año después, media capital tiene lámparas hechas con engranajes.|A year later, half the capital has lamps made of gears.|Um ano depois, meia capital tem candeeiros feitos com engrenagens.|Un an plus tard, la moitié de la capitale a des lampes faites d’engrenages.|Ein Jahr später hat die halbe Hauptstadt Lampen aus Zahnrädern.
Cada imperio se lleva un engranaje. Nadie tendrá nunca el reloj entero.|Each empire takes a gear. Nobody will ever have the whole clock.|Cada império leva uma engrenagem. Ninguém terá nunca o relógio inteiro.|Chaque empire emporte un engrenage. Personne n’aura jamais l’horloge entière.|Jedes Imperium nimmt ein Zahnrad mit. Niemand wird je die ganze Uhr besitzen.
Las arcas vacías|Empty coffers|Os cofres vazios|Les caisses vides|Leere Kassen
Los sueldos llevan semanas sin llegar. En los puertos ya nadie saluda a la bandera: preguntan qué día se cobra.|Wages have not arrived for weeks. In the ports nobody salutes the flag any more: they ask when payday is.|Os salários não chegam há semanas. Nos portos já ninguém saúda a bandeira: perguntam em que dia se recebe.|Les salaires n’arrivent plus depuis des semaines. Dans les ports, personne ne salue plus le drapeau : on demande quand tombe la paie.|Seit Wochen kommt kein Sold. In den Häfen grüßt niemand mehr die Flagge: Man fragt, wann Zahltag ist.
Licenciar parte de la flota|Discharge part of the fleet|Licenciar parte da frota|Démobiliser une partie de la flotte|Einen Teil der Flotte entlassen
Recortar los sueldos|Cut wages|Cortar os salários|Réduire les salaires|Den Sold kürzen
devolverás {0} por turno durante {1} turnos|you will repay {0} per turn for {1} turns|devolverás {0} por turno durante {1} turnos|tu rembourseras {0} par tour pendant {1} tours|{1} Runden lang zahlst du {0} pro Runde zurück
Pierdes {0} naves|You lose {0} ships|Perdes {0} naves|Tu perds {0} vaisseaux|Du verlierst {0} Schiffe
la situación baja a 25|the situation drops to 25|a situação desce para 25|la situation redescend à 25|die Lage sinkt auf 25
El banquero sonríe demasiado. Firmas igual.|The banker smiles too much. You sign anyway.|O banqueiro sorri demasiado. Assinas na mesma.|Le banquier sourit trop. Tu signes quand même.|Der Bankier lächelt zu viel. Du unterschreibst trotzdem.
Los tripulantes bajan con la gorra en la mano. Algunos se la dejan en el muelle.|The crews disembark cap in hand. Some leave theirs on the dock.|Os tripulantes descem com o boné na mão. Alguns deixam-no no cais.|Les équipages descendent la casquette à la main. Certains la laissent sur le quai.|Die Besatzungen gehen mit der Mütze in der Hand von Bord. Manche lassen sie am Kai liegen.
El recorte cabe en una línea. Las protestas, en doce ciudades.|The cut fits on one line. The protests, in twelve cities.|O corte cabe numa linha. Os protestos, em doze cidades.|La réduction tient en une ligne. Les protestations, dans douze villes.|Die Kürzung passt in eine Zeile. Die Proteste in zwölf Städte.
Teclas|Keys|Teclas|Touches|Tasten
Puedes cambiar las teclas en Opciones › Controles.|You can change the keys in Options › Controls.|Podes mudar as teclas em Opções › Controlos.|Tu peux changer les touches dans Options › Commandes.|Die Tasten kannst du unter Optionen › Steuerung ändern.
{0} imperios rivales compiten contigo por {1} planetas.|{0} rival empires compete with you for {1} planets.|{0} impérios rivais competem contigo por {1} planetas.|{0} empires rivaux se disputent {1} planètes avec toi.|{0} rivalisierende Imperien kämpfen mit dir um {1} Planeten.
Un imperio rival compite contigo por {0} planetas.|One rival empire competes with you for {0} planets.|Um império rival compete contigo por {0} planetas.|Un empire rival te dispute {0} planètes.|Ein rivalisierendes Imperium kämpft mit dir um {0} Planeten.
Varios imperios rivales compiten contigo por los planetas de la galaxia.|Several rival empires compete with you for the planets of the galaxy.|Vários impérios rivais competem contigo pelos planetas da galáxia.|Plusieurs empires rivaux se disputent avec toi les planètes de la galaxie.|Mehrere rivalisierende Imperien kämpfen mit dir um die Planeten der Galaxis.
Explorar|Explore|Explorar|Explorer|Erkunden
Los sistemas lejanos empiezan sin explorar. Envía exploradores, o ponlos en automático, para descubrir planetas, rasgos y anomalías. Pulsa una estrella para abrir su mapa y Esc para volver a la galaxia.|Distant systems start unexplored. Send scouts, or set them to automatic, to discover planets, traits and anomalies. Click a star to open its map and press Esc to return to the galaxy.|Os sistemas distantes começam por explorar. Envia exploradores, ou põe-nos em automático, para descobrir planetas, traços e anomalias. Clica numa estrela para abrir o seu mapa e em Esc para voltar à galáxia.|Les systèmes lointains sont inexplorés au départ. Envoie des éclaireurs, ou mets-les en automatique, pour découvrir planètes, traits et anomalies. Clique sur une étoile pour ouvrir sa carte et sur Échap pour revenir à la galaxie.|Ferne Systeme sind anfangs unerforscht. Schicke Erkunder los oder stelle sie auf Automatik, um Planeten, Merkmale und Anomalien zu entdecken. Klicke auf einen Stern, um seine Karte zu öffnen, und drücke Esc, um zur Galaxis zurückzukehren.
Colonizar|Colonise|Colonizar|Coloniser|Kolonisieren
Un colonizador con colonos funda una colonia donde el clima lo permita. Cada mundo tiene su tipo, sus rasgos y su especialización. Más adelante puedes terraformarlo o convertirlo en un mundo especial.|A coloniser with settlers founds a colony where the climate allows. Each world has its own type, traits and specialisation. Later you can terraform it or turn it into a special world.|Um colonizador com colonos funda uma colónia onde o clima o permitir. Cada mundo tem o seu tipo, os seus traços e a sua especialização. Mais tarde podes terraformá-lo ou convertê-lo num mundo especial.|Un colonisateur avec des colons fonde une colonie là où le climat le permet. Chaque monde a son type, ses traits et sa spécialisation. Plus tard, tu pourras le terraformer ou en faire un monde spécial.|Ein Kolonieschiff mit Siedlern gründet eine Kolonie, wo das Klima es zulässt. Jede Welt hat ihren Typ, ihre Merkmale und ihre Spezialisierung. Später kannst du sie terraformen oder in eine besondere Welt verwandeln.
Los impuestos, las fábricas y el comercio dan créditos; las minas, mineral y cristal. Las naves que superan tu capacidad naval cuestan mantenimiento cada turno. Si no puedes pagarlo, la flota se deteriora.|Taxes, factories and trade give credits; mines give ore and crystal. Ships beyond your naval capacity cost upkeep every turn. If you cannot pay, the fleet deteriorates.|Os impostos, as fábricas e o comércio dão créditos; as minas, minério e cristal. As naves que excedem a tua capacidade naval custam manutenção em cada turno. Se não puderes pagar, a frota deteriora-se.|Les impôts, les usines et le commerce rapportent des crédits ; les mines, du minerai et du cristal. Les vaisseaux au-delà de ta capacité navale coûtent un entretien à chaque tour. Si tu ne peux pas payer, la flotte se détériore.|Steuern, Fabriken und Handel bringen Credits, Minen liefern Erz und Kristall. Schiffe über deiner Flottenkapazität kosten jede Runde Unterhalt. Kannst du ihn nicht zahlen, verfällt die Flotte.
Las tres ramas investigan a la vez. Elige en el árbol cualquier tecnología abierta o marca una lejana como meta. Algunas son peligrosas: avisan de su riesgo antes de empezar.|All three branches research at once. In the tree, pick any open technology or set a distant one as your goal. Some are dangerous: they state their risk before you start.|Os três ramos investigam ao mesmo tempo. Na árvore, escolhe qualquer tecnologia aberta ou marca uma distante como meta. Algumas são perigosas: avisam do risco antes de começar.|Les trois branches cherchent en même temps. Dans l’arbre, choisis n’importe quelle technologie ouverte ou fixe-en une lointaine comme objectif. Certaines sont dangereuses : leur risque est indiqué avant de commencer.|Alle drei Zweige forschen gleichzeitig. Wähle im Baum eine offene Technologie oder setze eine ferne als Ziel. Manche sind gefährlich: Ihr Risiko steht dabei, bevor du beginnst.
La cohesión sirve para adoptar doctrinas, activar edictos y elegir una senda de ascensión. Tu identidad política decide qué te piden las facciones, y cada especie de tus mundos tiene sus propios derechos.|Cohesion lets you adopt doctrines, activate edicts and choose an ascension path. Your political identity decides what factions ask of you, and each species on your worlds has its own rights.|A coesão serve para adotar doutrinas, ativar éditos e escolher uma via de ascensão. A tua identidade política decide o que as fações te pedem, e cada espécie dos teus mundos tem os seus próprios direitos.|La cohésion sert à adopter des doctrines, activer des édits et choisir une voie d’ascension. Ton identité politique décide de ce que réclament les factions, et chaque espèce de tes mondes a ses propres droits.|Mit Zusammenhalt übernimmst du Doktrinen, aktivierst Edikte und wählst einen Aufstiegspfad. Deine politische Identität bestimmt, was die Fraktionen fordern, und jede Spezies auf deinen Welten hat eigene Rechte.
Lo que puede salir mal tiene una barra en el Diario: una rebelión, la falta de dinero o una gran amenaza. Allí ves cuánto avanza cada turno, por qué, y qué puedes hacer para frenarla.|Anything that can go wrong has a bar in the Journal: a rebellion, a lack of money or a great threat. There you see how much it advances each turn, why, and what you can do to slow it.|O que pode correr mal tem uma barra no Diário: uma rebelião, a falta de dinheiro ou uma grande ameaça. Ali vês quanto avança em cada turno, porquê, e o que podes fazer para a travar.|Tout ce qui peut mal tourner a une barre dans le Journal : une rébellion, le manque d’argent ou une grande menace. Tu y vois sa progression à chaque tour, pourquoi, et ce que tu peux faire pour la freiner.|Was schiefgehen kann, hat einen Balken im Tagebuch: eine Rebellion, Geldmangel oder eine große Bedrohung. Dort siehst du, wie weit es jede Runde voranschreitet, warum, und was du dagegen tun kannst.
Cuando encuentras a otro imperio, primero hay que entenderse. Después puedes comerciar, aliarte, fundar una federación, exigir vasallaje, reclamar planetas o votar leyes en el Consejo Galáctico. Cada líder recuerda lo que le haces: se le ve en la cara y cambia lo que opina de ti.|When you find another empire, first you must understand each other. After that you can trade, ally, found a federation, demand vassalage, claim planets or vote on laws in the Galactic Council. Each leader remembers what you do to them: it shows on their face and changes what they think of you.|Quando encontras outro império, primeiro é preciso entenderem-se. Depois podes comerciar, aliar-te, fundar uma federação, exigir vassalagem, reclamar planetas ou votar leis no Conselho Galáctico. Cada líder recorda o que lhe fazes: vê-se-lhe na cara e muda o que pensa de ti.|Quand tu rencontres un autre empire, il faut d’abord se comprendre. Ensuite, tu peux commercer, t’allier, fonder une fédération, exiger la vassalité, revendiquer des planètes ou voter des lois au Conseil galactique. Chaque dirigeant se souvient de ce que tu lui fais : cela se lit sur son visage et change ce qu’il pense de toi.|Triffst du auf ein anderes Imperium, müsst ihr euch erst verständigen. Danach kannst du handeln, Bündnisse schließen, eine Föderation gründen, Vasallentum fordern, Planeten beanspruchen oder im Galaktischen Rat über Gesetze abstimmen. Jede Anführung merkt sich, was du ihr antust: Man sieht es im Gesicht, und es ändert ihre Meinung über dich.
Para conquistar un mundo poblado, destruye sus defensas, echa a sus naves y desembarca transportes de tropas. Puedes dirigir tú el combate en la superficie o dejarlo en automático. La postura de cada flota decide si ataca, defiende, se retira o asedia.|To conquer a populated world, destroy its defences, drive off its ships and land troop transports against its garrison. You can lead the surface battle yourself or leave it on automatic. Each fleet’s stance decides whether it attacks, defends, retreats or besieges.|Para conquistar um mundo povoado, destrói as suas defesas, expulsa as suas naves e desembarca transportes de tropas contra a guarnição. Podes dirigir tu o combate na superfície ou deixá-lo em automático. A postura de cada frota decide se ataca, defende, se retira ou cerca.|Pour conquérir un monde peuplé, détruis ses défenses, chasse ses vaisseaux et débarque des transports de troupes contre sa garnison. Tu peux diriger toi-même le combat à la surface ou le laisser en automatique. La posture de chaque flotte décide si elle attaque, défend, se retire ou assiège.|Um eine bewohnte Welt zu erobern, zerstöre ihre Verteidigung, vertreibe ihre Schiffe und lande Truppentransporter gegen die Garnison. Du kannst den Bodenkampf selbst leiten oder der Automatik überlassen. Die Haltung jeder Flotte bestimmt, ob sie angreift, verteidigt, sich zurückzieht oder belagert.
Crea tus modelos en el Diseñador y agrupa las naves en el gestor de flotas, que repone las bajas. Cada arma es buena contra una defensa y mala contra otra. Las batallas se pueden ver en 3D.|Create your designs in the Designer and group ships in the fleet manager, which replaces losses. Each weapon is good against one defence and bad against another. Battles can be watched in 3D.|Cria os teus modelos no Desenhador e agrupa as naves no gestor de frotas, que repõe as baixas. Cada arma é boa contra uma defesa e má contra outra. As batalhas podem ver-se em 3D.|Crée tes modèles dans le Concepteur et regroupe les vaisseaux dans le gestionnaire de flottes, qui remplace les pertes. Chaque arme est bonne contre une défense et mauvaise contre une autre. Les batailles peuvent se voir en 3D.|Entwirf deine Modelle im Designer und fasse Schiffe im Flottenmanager zusammen, der Verluste ersetzt. Jede Waffe ist gegen eine Verteidigung gut und gegen eine andere schlecht. Schlachten lassen sich in 3D ansehen.
Amenazas|Threats|Ameaças|Menaces|Bedrohungen
Hay piratas y leviatanes desde el principio. A media partida despierta una amenaza distinta en cada galaxia, y más tarde puede llegar la Crisis Galáctica. No tienes por qué vencerlas en solitario.|There are pirates and leviathans from the start. Mid-game a threat awakens, different in each galaxy, and later the Galactic Crisis may arrive. You do not have to beat them alone.|Há piratas e leviatãs desde o início. A meio da partida desperta uma ameaça diferente em cada galáxia, e mais tarde pode chegar a Crise Galáctica. Não tens de as vencer sozinho.|Il y a des pirates et des léviathans dès le début. À mi-partie, une menace différente s’éveille dans chaque galaxie, et plus tard la Crise galactique peut survenir. Rien ne t’oblige à les vaincre en solitaire.|Piraten und Leviathane gibt es von Anfang an. Zur Spielmitte erwacht in jeder Galaxis eine andere Bedrohung, und später kann die Galaktische Krise kommen. Du musst sie nicht allein besiegen.
Ganas por conquista si eliminas o conviertes en vasallos a todos los rivales, o por puntos si tienes la mejor puntuación en el último turno. La barra superior muestra tu puesto.|You win by conquest if you eliminate or vassalise all rivals, or on points if you have the best score on the last turn. The top bar shows your rank.|Vences por conquista se eliminares ou tornares vassalos todos os rivais, ou por pontos se tiveres a melhor pontuação no último turno. A barra superior mostra a tua posição.|Tu gagnes par conquête si tu élimines ou vassalises tous les rivaux, ou aux points si tu as le meilleur score au dernier tour. La barre du haut affiche ton rang.|Du gewinnst durch Eroberung, wenn du alle Rivalen ausschaltest oder zu Vasallen machst, oder nach Punkten, wenn du in der letzten Runde die beste Wertung hast. Die obere Leiste zeigt deinen Rang.
Avisos y turnos|Alerts and turns|Avisos e turnos|Alertes et tours|Hinweise und Runden
Abajo a la derecha aparece lo que necesita tu atención. El botón Auto pasa los turnos solo y se detiene cuando ocurre algo importante.|Whatever needs your attention appears at the bottom right. The Auto button passes turns by itself and stops when something important happens.|Em baixo à direita aparece o que precisa da tua atenção. O botão Auto passa os turnos sozinho e para quando acontece algo importante.|En bas à droite apparaît ce qui demande ton attention. Le bouton Auto passe les tours tout seul et s’arrête quand quelque chose d’important survient.|Unten rechts erscheint, was deine Aufmerksamkeit braucht. Die Auto-Taste beendet Runden von selbst und hält an, wenn etwas Wichtiges passiert.
Créditos insuficientes|Not enough credits|Créditos insuficientes|Crédits insuffisants|Nicht genug Credits
Guerra|War|Guerra|Guerre|Krieg
Aprobar {0}|Pass {0}|Aprovar {0}|Approuver {0}|{0} verabschieden
Derogar {0}|Repeal {0}|Revogar {0}|Abroger {0}|{0} aufheben
Consejo: Aprobar {0}|Council: pass {0}|Conselho: aprovar {0}|Conseil : approuver {0}|Rat: {0} verabschieden
Consejo: Derogar {0}|Council: repeal {0}|Conselho: revogar {0}|Conseil : abroger {0}|Rat: {0} aufheben
Quedan {0} t|{0} t left|Faltam {0} t|Encore {0} t|Noch {0} R
tu voto: a favor|your vote: in favour|o teu voto: a favor|ton vote : pour|deine Stimme: dafür
tu voto: en contra|your vote: against|o teu voto: contra|ton vote : contre|deine Stimme: dagegen
tu voto: abstención|your vote: abstain|o teu voto: abstenção|ton vote : abstention|deine Stimme: Enthaltung
tu voto: pendiente|your vote: pending|o teu voto: pendente|ton vote : en attente|deine Stimme: ausstehend
Conquista|Conquest|Conquista|Conquête|Eroberung
Perdido|Lost|Perdido|Perdu|Verloren
Señal precursora|Precursor signal|Sinal precursor|Signal précurseur|Vorläufersignal
Excavación en {0}|Excavation on {0}|Escavação em {0}|Fouilles sur {0}|Ausgrabung auf {0}
Faltan {0} t para descubrir una Reliquia|{0} t until a Relic is found|Faltam {0} t para descobrir uma Relíquia|{0} t avant de découvrir une relique|{0} R bis zum Fund eines Relikts
Estabilidad baja en {0} ({1} %)|Low stability on {0} ({1}%)|Estabilidade baixa em {0} ({1} %)|Stabilité faible sur {0} ({1} %)|Niedrige Stabilität auf {0} ({1} %)
Baja impuestos, refuerza defensas o activa Ley Marcial|Cut taxes, strengthen defences or enact Martial Law|Baixa impostos, reforça defesas ou ativa a Lei Marcial|Baisse les impôts, renforce les défenses ou active la Loi martiale|Senke Steuern, verstärke die Verteidigung oder verhänge das Kriegsrecht
Terraformando {0}|Terraforming {0}|A terraformar {0}|Terraformation de {0}|{0} wird terraformt
Base pirata en {0}|Pirate base at {0}|Base pirata em {0}|Base pirate à {0}|Piratenbasis bei {0}
Botín al destruirla: 400 cr y 100 ciencia|Loot for destroying it: 400 cr and 100 science|Saque ao destruí-la: 400 cr e 100 ciência|Butin si tu la détruis : 400 cr et 100 science|Beute bei Zerstörung: 400 Cr und 100 Forschung
1 Leviatán del vacío|1 void Leviathan|1 Leviatã do vazio|1 Léviathan du vide|1 Leviathan der Leere
{0} Leviatanes del vacío|{0} void Leviathans|{0} Leviatãs do vazio|{0} Léviathans du vide|{0} Leviathane der Leere
Protegen planetas ricos en la galaxia|They guard rich planets across the galaxy|Protegem planetas ricos na galáxia|Ils protègent des planètes riches de la galaxie|Sie bewachen reiche Planeten in der Galaxis
Nexo en {0}|Nexus at {0}|Nexo em {0}|Nexus à {0}|Nexus bei {0}
CRISIS: {0}|CRISIS: {0}|CRISE: {0}|CRISE : {0}|KRISE: {0}
Bajo la vigilancia de tus sensores.|Watched by your sensors.|Sob a vigilância dos teus sensores.|Sous la surveillance de tes capteurs.|Von deinen Sensoren überwacht.
Datos del turno {0}.|Data from turn {0}.|Dados do turno {0}.|Données du tour {0}.|Daten aus Runde {0}.
Sin visitar: puede esconder rasgos o anomalías.|Unvisited: it may hide traits or anomalies.|Por visitar: pode esconder traços ou anomalias.|Non visitée : elle peut cacher des traits ou des anomalies.|Unbesucht: Hier könnten Merkmale oder Anomalien verborgen sein.
Sin visitar: puede esconder una anomalía.|Unvisited: it may hide an anomaly.|Por visitar: pode esconder uma anomalia.|Non visitée : elle peut cacher une anomalie.|Unbesucht: Hier könnte eine Anomalie verborgen sein.
Lleva un colonizador con colonos para fundar una colonia.|Bring a coloniser with settlers to found a colony.|Leva um colonizador com colonos para fundar uma colónia.|Amène un colonisateur avec des colons pour fonder une colonie.|Bring ein Kolonieschiff mit Siedlern her, um eine Kolonie zu gründen.
No se puede colonizar, pero sí reclamar con una estación orbital.|It cannot be colonised, but it can be claimed with an orbital station.|Não se pode colonizar, mas pode reclamar-se com uma estação orbital.|Impossible à coloniser, mais on peut la revendiquer avec une station orbitale.|Nicht besiedelbar, aber mit einer Orbitalstation zu beanspruchen.
Rico en cristal ({0}): una estación con módulo Colector extrae +{1} por turno.|Rich in crystal ({0}): a station with a Collector module extracts +{1} per turn.|Rico em cristal ({0}): uma estação com módulo Coletor extrai +{1} por turno.|Riche en cristal ({0}) : une station avec module Collecteur extrait +{1} par tour.|Reich an Kristall ({0}): Eine Station mit Kollektormodul fördert +{1} pro Runde.
Elige una investigación|Choose a research|Escolhe uma investigação|Choisis une recherche|Forschung wählen
Elige tu Senda de Ascensión|Choose your Ascension Path|Escolhe a tua Via de Ascensão|Choisis ta voie d’ascension|Wähle deinen Aufstiegspfad
Doctrina disponible|Doctrine available|Doutrina disponível|Doctrine disponible|Doktrin verfügbar
Votación del Consejo ({0} t)|Council vote ({0} t)|Votação do Conselho ({0} t)|Vote du Conseil ({0} t)|Ratsabstimmung ({0} R)
Mercado: {0} ({1} t)|Market: {0} ({1} t)|Mercado: {0} ({1} t)|Marché : {0} ({1} t)|Markt: {0} ({1} R)
Subasta: {0}|Auction: {0}|Leilão: {0}|Enchère : {0}|Auktion: {0}
Informe de batalla: {0}|Battle report: {0}|Relatório de batalha: {0}|Rapport de bataille : {0}|Schlachtbericht: {0}
Naves enemigas cerca de {0}|Enemy ships near {0}|Naves inimigas perto de {0}|Vaisseaux ennemis près de {0}|Feindliche Schiffe nahe {0}
Naves enemigas cerca de {0} y {1} más|Enemy ships near {0} and {1} more|Naves inimigas perto de {0} e mais {1}|Vaisseaux ennemis près de {0} et {1} autres|Feindliche Schiffe nahe {0} und {1} weiteren
1 ruta comercial cortada|1 trade route cut|1 rota comercial cortada|1 route commerciale coupée|1 Handelsroute unterbrochen
{0} rutas comerciales cortadas|{0} trade routes cut|{0} rotas comerciais cortadas|{0} routes commerciales coupées|{0} Handelsrouten unterbrochen
Puedes colonizar {0}|You can colonise {0}|Podes colonizar {0}|Tu peux coloniser {0}|Du kannst {0} kolonisieren
CRISIS activa: Nexo en {0}|CRISIS active: Nexus at {0}|CRISE ativa: Nexo em {0}|CRISE active : Nexus à {0}|KRISE aktiv: Nexus bei {0}
Inestabilidad en {0}|Instability on {0}|Instabilidade em {0}|Instabilité sur {0}|Instabilität auf {0}
Inestabilidad en {0} y {1} más|Instability on {0} and {1} more|Instabilidade em {0} e mais {1}|Instabilité sur {0} et {1} autres|Instabilität auf {0} und {1} weiteren
Subasta de cristal exótico|Exotic crystal auction|Leilão de cristal exótico|Enchère de cristal exotique|Auktion exotischer Kristalle
Reliquia en subasta|Relic up for auction|Relíquia em leilão|Relique aux enchères|Relikt in der Auktion
antes tienes que derrotarlos|you must defeat them first|primeiro tens de os derrotar|tu dois d’abord les vaincre|erst musst du sie besiegen
Una liga contra ti|A league against you|Uma liga contra ti|Une ligue contre toi|Eine Liga gegen dich
Liga de los libres|League of the free|Liga dos livres|Ligue des peuples libres|Liga der Freien
Con más de la mitad del poder de la galaxia en tus manos, los imperios libres han olvidado sus disputas y se han unido en «{0}». Si atacas a uno, lucharás contra todos.|With more than half of the galaxy’s power in your hands, the free empires have forgotten their quarrels and united in “{0}”. If you attack one, you will fight them all.|Com mais de metade do poder da galáxia nas tuas mãos, os impérios livres esqueceram as suas disputas e uniram-se em «{0}». Se atacares um, lutarás contra todos.|Avec plus de la moitié de la puissance de la galaxie entre tes mains, les empires libres ont oublié leurs querelles et se sont unis dans « {0} ». Si tu en attaques un, tu les combattras tous.|Du hältst mehr als die Hälfte der Macht der Galaxie in Händen. Die freien Imperien haben ihre Streitigkeiten vergessen und sich in „{0}“ vereint. Greifst du eines an, kämpfst du gegen alle.
Aceptar el desafío|Accept the challenge|Aceitar o desafio|Relever le défi|Die Herausforderung annehmen
+25 de cohesión · −10 de opinión con sus miembros|+25 cohesion · −10 opinion with its members|+25 de coesão · −10 de opinião com os seus membros|+25 de cohésion · −10 d’opinion auprès de ses membres|+25 Zusammenhalt · −10 Meinung bei ihren Mitgliedern
Que vengan. Tu pueblo cierra filas.|Let them come. Your people close ranks.|Que venham. O teu povo cerra fileiras.|Qu’ils viennent. Ton peuple serre les rangs.|Sollen sie kommen. Dein Volk schließt die Reihen.
Ofrecer garantías|Offer guarantees|Oferecer garantias|Offrir des garanties|Garantien anbieten
Cuesta 40 de cohesión · tregua de 20 turnos y +12 de opinión con los miembros que estén en paz contigo|Costs 40 cohesion · 20-turn truce and +12 opinion with members at peace with you|Custa 40 de coesão · trégua de 20 turnos e +12 de opinião com os membros que estejam em paz contigo|Coûte 40 de cohésion · trêve de 20 tours et +12 d’opinion avec les membres en paix avec toi|Kostet 40 Zusammenhalt · 20 Runden Waffenruhe und +12 Meinung bei Mitgliedern, die mit dir in Frieden leben
Aceptan tu palabra. De momento.|They take your word. For now.|Aceitam a tua palavra. Por enquanto.|Ils acceptent ta parole. Pour l’instant.|Sie vertrauen deinem Wort. Vorerst.
Rendición de {0}|Surrender: {0}|Rendição: {0}|Reddition : {0}|Kapitulation: {0}
{0}: «Hemos perdido casi todos nuestros mundos y ya no podemos defender los que quedan. Decidid qué será de nuestro pueblo.»|{0}: “We have lost almost all our worlds and can no longer defend those that remain. Decide what will become of our people.”|{0}: «Perdemos quase todos os nossos mundos e já não podemos defender os que restam. Decidi o que será do nosso povo.»|{0} : « Nous avons perdu presque tous nos mondes et ne pouvons plus défendre ceux qui restent. Décidez du sort de notre peuple. »|{0}: „Wir haben fast alle unsere Welten verloren und können die übrigen nicht mehr verteidigen. Entscheidet, was aus unserem Volk wird.“
Convertirlos en vasallos|Make them vassals|Torná-los vassalos|En faire des vassaux|Zu Vasallen machen
Conservas lo que ocupas|You keep what you occupy|Ficas com o que ocupas|Tu gardes ce que tu occupes|Du behältst, was du besetzt hast
te pagarán el {0} % de sus ingresos y lucharán en tus guerras|they will pay you {0}% of their income and fight in your wars|pagar-te-ão {0} % dos seus rendimentos e lutarão nas tuas guerras|ils te verseront {0} % de leurs revenus et combattront dans tes guerres|sie zahlen dir {0} % ihrer Einnahmen und kämpfen in deinen Kriegen
Su líder jura lealtad ante tus almirantes.|Their leader swears loyalty before your admirals.|O seu líder jura lealdade perante os teus almirantes.|Leur dirigeant jure fidélité devant tes amiraux.|Ihr Anführer schwört vor deinen Admiralen Treue.
Anexionar sus mundos|Annex their worlds|Anexar os seus mundos|Annexer leurs mondes|Ihre Welten annektieren
Planetas que ganas: {0}|Planets you gain: {0}|Planetas que ganhas: {0}|Planètes gagnées : {0}|Gewonnene Planeten: {0}
−12 de estabilidad en ellos durante 15 turnos|−12 stability on them for 15 turns|−12 de estabilidade neles durante 15 turnos|−12 de stabilité sur celles-ci pendant 15 tours|−12 Stabilität auf ihnen für 15 Runden
−12 de opinión con los demás imperios|−12 opinion with all other empires|−12 de opinião com os outros impérios|−12 d’opinion auprès des autres empires|−12 Meinung bei allen anderen Imperien
Sus últimos mundos pasan a ser tuyos.|Their last worlds are now yours.|Os seus últimos mundos passam a ser teus.|Leurs derniers mondes sont désormais à toi.|Ihre letzten Welten gehören nun dir.
Rechazar la rendición|Reject the surrender|Recusar a rendição|Refuser la reddition|Die Kapitulation ablehnen
{0} se rinde y anexionas todos sus mundos.|Surrender: {0}. You annex all their worlds.|Rendição: {0}. Anexas todos os seus mundos.|Reddition : {0}. Tu annexes tous leurs mondes.|Kapitulation: {0}. Du annektierst alle ihre Welten.
{0} se rinden y anexionas todos sus mundos.|Surrender: {0}. You annex all their worlds.|Rendição: {0}. Anexas todos os seus mundos.|Reddition : {0}. Tu annexes tous leurs mondes.|Kapitulation: {0}. Du annektierst alle ihre Welten.
{0} se rinde ante {1}, que se queda con todos sus mundos.|Surrender: {0} yields to {1}, who takes all their worlds.|Rendição: {0} perante {1}, com todos os seus mundos.|Reddition : {0} face à {1}, avec tous leurs mondes.|Kapitulation: {0} vor {1}, mit allen Welten.
{0} se rinden ante {1}, que se queda con todos sus mundos.|Surrender: {0} yield to {1}, who takes all their worlds.|Rendição: {0} perante {1}, com todos os seus mundos.|Reddition : {0} face à {1}, avec tous leurs mondes.|Kapitulation: {0} vor {1}, mit allen Welten.
{0} se rinde ante {1}, que se quedan con todos sus mundos.|Surrender: {0} yields to {1}, who take all their worlds.|Rendição: {0} perante {1}, com todos os seus mundos.|Reddition : {0} face à {1}, avec tous leurs mondes.|Kapitulation: {0} vor {1}, mit allen Welten.
{0} se rinden ante {1}.|Surrender: {0} yield to {1}.|Rendição: {0} perante {1}.|Reddition : {0} face à {1}.|Kapitulation: {0} vor {1}.
{0} se rinde ante {1}.|Surrender: {0} yields to {1}.|Rendição: {0} perante {1}.|Reddition : {0} face à {1}.|Kapitulation: {0} vor {1}.
Los imperios libres forman «{0}» para frenarte.|The free empires form “{0}” to stop you.|Os impérios livres formam «{0}» para te travar.|Les empires libres forment « {0} » pour t’arrêter.|Die freien Imperien gründen „{0}“, um dich aufzuhalten.
Los imperios libres se unen contra ti en «{0}».|The free empires unite against you in “{0}”.|Os impérios livres unem-se contra ti em «{0}».|Les empires libres s’unissent contre toi dans « {0} ».|Die freien Imperien vereinen sich in „{0}“ gegen dich.
Temen tu dominio de la galaxia|They fear your dominance of the galaxy|Temem o teu domínio da galáxia|Ils craignent ta domination de la galaxie|Sie fürchten deine Vorherrschaft in der Galaxie
Te burlaste de su liga|You mocked their league|Troçaste da sua liga|Tu t’es moqué de leur ligue|Du hast ihre Liga verspottet
Diste garantías a su liga|You gave their league guarantees|Deste garantias à sua liga|Tu as donné des garanties à leur ligue|Du hast ihrer Liga Garantien gegeben
Te anexionaste un imperio entero|You annexed an entire empire|Anexaste um império inteiro|Tu as annexé un empire entier|Du hast ein ganzes Imperium annektiert
Pasa a ser tu estado vasallo: te paga el {0} % de sus ingresos, lucha en tus guerras y no puede atacarte. Solo acepta si eres mucho más fuerte, y cada vasallo que ya tienes lo pone más difícil.|They become your vassal state: they pay you {0}% of their income, fight in your wars and cannot attack you. They only accept if you are much stronger, and each vassal you already have makes it harder.|Passa a ser teu estado vassalo: paga-te {0} % dos seus rendimentos, luta nas tuas guerras e não te pode atacar. Só aceita se fores muito mais forte, e cada vassalo que já tens torna-o mais difícil.|Il devient ton État vassal : il te verse {0} % de ses revenus, combat dans tes guerres et ne peut pas t’attaquer. Il n’accepte que si tu es bien plus fort, et chaque vassal que tu as déjà complique les choses.|Wird dein Vasallenstaat: zahlt dir {0} % seiner Einnahmen, kämpft in deinen Kriegen und kann dich nicht angreifen. Nimmt nur an, wenn du viel stärker bist, und jeder Vasall, den du schon hast, macht es schwerer.
Ganas por conquista si eliminas o conviertes en vasallos a todos los rivales, o por puntos si tienes la mejor puntuación en el último turno. Si reúnes más de la mitad del poder de la galaxia, los demás se unirán contra ti.|You win by conquest if you eliminate or vassalise every rival, or on points if you have the best score on the last turn. If you gather more than half of the galaxy’s power, the others will unite against you.|Ganhas por conquista se eliminares ou tornares vassalos todos os rivais, ou por pontos se tiveres a melhor pontuação no último turno. Se reunires mais de metade do poder da galáxia, os outros unir-se-ão contra ti.|Tu gagnes par conquête si tu élimines ou vassalises tous tes rivaux, ou aux points si tu as le meilleur score au dernier tour. Si tu réunis plus de la moitié de la puissance de la galaxie, les autres s’uniront contre toi.|Du gewinnst durch Eroberung, wenn du alle Rivalen auslöschst oder zu Vasallen machst, oder nach Punkten mit der besten Wertung in der letzten Runde. Vereinst du mehr als die Hälfte der Macht der Galaxie, verbünden sich die anderen gegen dich.
Compañías|Companies|Companhias|Compagnies|Konzerne
Reparto de las acciones|Share ownership|Distribuição das ações|Répartition des actions|Verteilung der Aktien
Minería|Mining|Mineração|Extraction minière|Bergbau
Banca y comercio|Banking and trade|Banca e comércio|Banque et commerce|Banken und Handel
Astilleros|Shipyards|Estaleiros|Chantiers navals|Werften
1 filial en tu imperio|1 branch in your empire|1 filial no teu império|1 filiale dans ton empire|1 Filiale in deinem Imperium
{0} filiales en tu imperio|{0} branches in your empire|{0} filiais no teu império|{0} filiales dans ton empire|{0} Filialen in deinem Imperium
La controlas|You control it|Controla-la tu|Tu la contrôles|Du kontrollierst ihn
Manda|Controlled by|Quem manda:|Dirigée par|Kontrolle:
Tienes {0} de {1}|You hold {0} of {1}|Tens {0} de {1}|Tu en as {0} sur {1}|Du hast {0} von {1}
Sin acciones tuyas|You hold no shares|Sem ações tuas|Aucune action à toi|Keine Aktien
Funciona|Operating|A funcionar|En activité|In Betrieb
Ruta cortada|Route cut|Rota cortada|Route coupée|Route unterbrochen
Sin suministro|Supply cut|Sem fornecimento|Sans approvisionnement|Ohne Lieferung
mineral|minerals|minério|minerai|Erz
gas|gas|gás|gaz|Gas
gas exótico|exotic gas|gás exótico|gaz exotique|exotisches Gas
créditos|credits|créditos|crédits|Credits
naves|ships|naves|vaisseaux|Schiffe
cr|cr|cr|cr|Cr
cr/t|cr/t|cr/t|cr/t|Cr/Rd
Comprar {0}|Buy {0}|Comprar {0}|Acheter {0}|{0} kaufen
Vender {0}|Sell {0}|Vender {0}|Vendre {0}|{0} verkaufen
Vender todas|Sell all|Vender todas|Tout vendre|Alle verkaufen
Tomar el control|Take control|Assumir o controlo|Prendre le contrôle|Kontrolle übernehmen
A la venta|For sale|À venda|En vente|Zum Verkauf
sede|headquarters|sede|siège|Hauptsitz
cr de beneficio|cr profit|cr de lucro|cr de bénéfice|Cr Gewinn
Beneficio|Profit|Lucro|Bénéfice|Gewinn
Cobras|You earn|Recebes|Tu touches|Du erhältst
Dirige|Led by|Dirigida por|Direction|Leitung
Tus órdenes|Your orders|As tuas ordens|Tes ordres|Deine Befehle
Abrir primero en mi imperio|Open first in my empire|Abrir primeiro no meu império|Ouvrir d’abord dans mon empire|Zuerst in meinem Imperium eröffnen
Restablecer a|Restore supply to|Restabelecer a|Rétablir pour|Wieder beliefern:
Cortar a|Cut off|Cortar a|Couper pour|Lieferstopp:
Vuelve a servirle|Serves them again|Volta a servi-los|Les sert à nouveau|Beliefert sie wieder
Pierde sus filiales y hasta un {0} % de lo que produce del sector. En paz, te cuesta 20 de su opinión.|They lose its branches and up to {0}% of what they produce in this sector. In peacetime it costs you 20 of their opinion.|Perde as suas filiais e até {0} % do que produz neste setor. Em paz, custa-te 20 da sua opinião.|Il perd ses filiales et jusqu’à {0} % de ce qu’il produit dans ce secteur. En temps de paix, cela te coûte 20 de son opinion.|Es verliert die Filialen und bis zu {0} % seiner Produktion in dieser Branche. Im Frieden kostet dich das 20 Meinungspunkte.
Con {0} acciones mandas: sus filiales te dan un 50 % más, eliges dónde abre y puedes cortar el suministro a un rival. Como mucho puedes controlar {1} compañías.|With {0} shares you are in charge: its branches give you 50% more, you choose where it opens and you can cut off a rival’s supply. You can control at most {1} companies.|Com {0} ações mandas tu: as suas filiais dão-te mais 50 %, escolhes onde abre e podes cortar o fornecimento a um rival. Podes controlar no máximo {1} companhias.|Avec {0} actions, c’est toi qui diriges : ses filiales te rapportent 50 % de plus, tu choisis où elle s’implante et tu peux couper l’approvisionnement d’un rival. Tu peux contrôler {1} compagnies au maximum.|Mit {0} Aktien hast du das Sagen: Seine Filialen bringen dir 50 % mehr, du bestimmst, wo er eröffnet, und kannst einem Rivalen die Lieferung sperren. Du kannst höchstens {1} Konzerne kontrollieren.
Ya controlas {0} compañías|You already control {0} companies|Já controlas {0} companhias|Tu contrôles déjà {0} compagnies|Du kontrollierst schon {0} Konzerne
Filiales|Branches|Filiais|Filiales|Filialen
La bolsa galáctica abre en unos turnos. Cuando lo haga, aquí verás las compañías y sus acciones.|The galactic exchange opens in a few turns. When it does, you will see the companies and their shares here.|A bolsa galáctica abre dentro de alguns turnos. Quando abrir, verás aqui as companhias e as suas ações.|La bourse galactique ouvre dans quelques tours. Tu verras alors ici les compagnies et leurs actions.|Die galaktische Börse öffnet in ein paar Runden. Dann siehst du hier die Konzerne und ihre Aktien.
Tus acciones|Your shares|As tuas ações|Tes actions|Deine Aktien
Dividendos|Dividends|Dividendos|Dividendes|Dividenden
Filiales en tu imperio|Branches in your empire|Filiais no teu império|Filiales dans ton empire|Filialen in deinem Imperium
Te han cortado el suministro|Your supply has been cut by|Cortaram-te o fornecimento|On t’a coupé l’approvisionnement|Lieferstopp gegen dich
Dejar que abran filiales en mis sistemas|Let them open branches in my systems|Deixar que abram filiais nos meus sistemas|Les laisser ouvrir des filiales dans mes systèmes|Filialen in meinen Systemen erlauben
Te dan recursos, pero quien las controle podrá cortártelos.|They give you resources, but whoever controls them can cut you off.|Dão-te recursos, mas quem as controlar poderá cortar-tos.|Elles te donnent des ressources, mais qui les contrôle peut te les couper.|Sie bringen dir Ressourcen, aber wer sie kontrolliert, kann sie dir sperren.
Rutas de las compañías entre sus filiales y su sede.|Company routes between their branches and headquarters.|Rotas das companhias entre as filiais e a sede.|Routes des compagnies entre leurs filiales et leur siège.|Routen der Konzerne zwischen Filialen und Hauptsitz.
No quedan tantas a la venta|Not that many for sale|Não há tantas à venda|Il n’y en a plus autant en vente|So viele sind nicht mehr zu haben
Faltan créditos|Not enough credits|Faltam créditos|Crédits insuffisants|Zu wenig Credits
Necesitas {0} acciones|You need {0} shares|Precisas de {0} ações|Il te faut {0} actions|Du brauchst {0} Aktien
No tiene filiales suyas|It has no branches there|Não tem filiais lá|Elle n’a aucune filiale chez lui|Hat dort keine Filialen
Controlas {0}: ya puedes darle órdenes.|You control {0}: you can now give it orders.|Controlas {0}: já lhe podes dar ordens.|Tu contrôles {0} : tu peux maintenant lui donner des ordres.|Du kontrollierst {0} und kannst jetzt Befehle geben.
Te haces con el control de {0}.|You take control of {0}.|Assumes o controlo de {0}.|Tu prends le contrôle de {0}.|Du übernimmst die Kontrolle über {0}.
Pierdes el control de {0}.|You lose control of {0}.|Perdes o controlo de {0}.|Tu perds le contrôle de {0}.|Du verlierst die Kontrolle über {0}.
{0} controla ahora {1}, que tiene filiales en tus sistemas.|{0} now controls {1}, which has branches in your systems.|{0} controla agora {1}, que tem filiais nos teus sistemas.|{0} contrôle désormais {1}, qui a des filiales dans tes systèmes.|{0} kontrolliert jetzt {1}, der Filialen in deinen Systemen hat.
{0} controlan ahora {1}, que tiene filiales en tus sistemas.|{0} now control {1}, which has branches in your systems.|{0} controlam agora {1}, que tem filiais nos teus sistemas.|{0} contrôlent désormais {1}, qui a des filiales dans tes systèmes.|{0} kontrollieren jetzt {1}, der Filialen in deinen Systemen hat.
{0} abre una filial en {1}.|{0} opens a branch in {1}.|{0} abre uma filial em {1}.|{0} ouvre une filiale à {1}.|{0} eröffnet eine Filiale in {1}.
{0} vuelve a servir a {1}.|{0} supplies {1} again.|{0} volta a servir {1}.|{0} approvisionne à nouveau {1}.|{0} beliefert {1} wieder.
{0} corta el suministro a {1}.|{0} cuts off supply to {1}.|{0} corta o fornecimento a {1}.|{0} coupe l’approvisionnement de {1}.|{0} stoppt die Lieferungen an {1}.
{0} ordena a {1} que te corte el suministro de {2}.|{0} orders {1} to cut off your supply of {2}.|{0} ordena a {1} que te corte o fornecimento de {2}.|{0} ordonne à {1} de te couper l’approvisionnement en {2}.|{0} befiehlt {1}, dir die Lieferung zu sperren: {2}.
{0} ordenan a {1} que te corte el suministro de {2}.|{0} order {1} to cut off your supply of {2}.|{0} ordenam a {1} que te corte o fornecimento de {2}.|{0} ordonnent à {1} de te couper l’approvisionnement en {2}.|{0} befehlen {1}, dir die Lieferung zu sperren: {2}.
{0} vuelve a servir a tus sistemas.|{0} supplies your systems again.|{0} volta a servir os teus sistemas.|{0} approvisionne à nouveau tes systèmes.|{0} beliefert deine Systeme wieder.
Heredas {0} acciones de {1}.|You inherit {0} shares of {1}.|Herdas {0} ações de {1}.|Tu hérites de {0} actions de {1}.|Du erbst {0} Aktien von {1}.
{0} quiebra: tus {1} acciones ya no valen nada.|{0} goes bankrupt: your {1} shares are now worthless.|{0} vai à falência: as tuas {1} ações já não valem nada.|{0} fait faillite : tes {1} actions ne valent plus rien.|{0} ist bankrott: Deine {1} Aktien sind wertlos.
Le cortaste los suministros|You cut off their supplies|Cortaste-lhes os fornecimentos|Tu as coupé leurs approvisionnements|Du hast ihre Lieferungen gestoppt
Abre la bolsa galáctica|The galactic exchange opens|Abre a bolsa galáctica|La bourse galactique ouvre|Die galaktische Börse öffnet
Nacen {0} compañías que no obedecen a ningún imperio. Abrirán filiales donde vean negocio, también en tus sistemas, y sus acciones están a la venta. Quien reúna {1} de las {2} acciones de una mandará en ella.|{0} companies are born that answer to no empire. They will open branches wherever they see business, your systems included, and their shares are for sale. Whoever gathers {1} of a company’s {2} shares will be in charge of it.|Nascem {0} companhias que não obedecem a nenhum império. Abrirão filiais onde virem negócio, também nos teus sistemas, e as suas ações estão à venda. Quem reunir {1} das {2} ações de uma mandará nela.|{0} compagnies naissent sans obéir à aucun empire. Elles ouvriront des filiales là où elles flairent une affaire, y compris dans tes systèmes, et leurs actions sont en vente. Qui réunit {1} des {2} actions d’une compagnie la dirige.|{0} Konzerne entstehen, die keinem Imperium gehorchen. Sie eröffnen Filialen, wo sie Geschäfte wittern, auch in deinen Systemen, und ihre Aktien stehen zum Verkauf. Wer {1} der {2} Aktien eines Konzerns besitzt, hat dort das Sagen.
Ver las compañías|See the companies|Ver as companhias|Voir les compagnies|Konzerne ansehen
Mercado › Compañías|Market › Companies|Mercado › Companhias|Marché › Compagnies|Markt › Konzerne
Los primeros inversores ya están comprando.|The first investors are already buying.|Os primeiros investidores já estão a comprar.|Les premiers investisseurs achètent déjà.|Die ersten Anleger kaufen bereits.
Ahora no|Not now|Agora não|Pas maintenant|Nicht jetzt
Puedes verlas en Mercado cuando quieras|You can see them in Market at any time|Podes vê-las em Mercado quando quiseres|Tu peux les voir dans Marché quand tu veux|Du findest sie jederzeit unter Markt
La bolsa seguirá abierta.|The exchange will stay open.|A bolsa continuará aberta.|La bourse restera ouverte.|Die Börse bleibt geöffnet.
Empresas independientes abren filiales en los sistemas de todos. Compra sus acciones en Mercado para cobrar dividendos. Con 51 de las 100 mandas en ella, y puedes cortar el suministro a un rival.|Independent companies open branches in everyone’s systems. Buy their shares in Market to earn dividends. With 51 out of 100 you are in charge, and you can cut off a rival’s supply.|Empresas independentes abrem filiais nos sistemas de todos. Compra as suas ações em Mercado para receber dividendos. Com 51 das 100 mandas nela, e podes cortar o fornecimento a um rival.|Des entreprises indépendantes ouvrent des filiales dans les systèmes de tous. Achète leurs actions dans Marché pour toucher des dividendes. Avec 51 sur 100, tu la diriges et tu peux couper l’approvisionnement d’un rival.|Unabhängige Konzerne eröffnen Filialen in allen Imperien. Kaufe ihre Aktien im Markt, um Dividenden zu erhalten. Mit 51 von 100 hast du das Sagen und kannst einem Rivalen die Lieferung sperren.
Préstamos|Loans|Empréstimos|Prêts|Kredite
Imperios|Empires|Impérios|Empires|Imperien
Prestas {0} créditos a {1}: te devolverá {2} por turno durante {3} turnos.|Loan of {0} credits to {1}: you get back {2} per turn for {3} turns.|Emprestas {0} créditos. Devedor: {1}. Recebes {2} por turno durante {3} turnos.|Prêt de {0} crédits. Débiteur : {1}. Tu récupères {2} par tour pendant {3} tours.|Du verleihst {0} Credits. Schuldner: {1}. Du bekommst {2} pro Runde, {3} Runden lang.
Ya te debe dinero|They already owe you money|Já te deve dinheiro|Il te doit déjà de l’argent|Schuldet dir schon Geld
Ya le debes dinero|You already owe them money|Já lhe deves dinheiro|Tu lui dois déjà de l’argent|Du schuldest ihnen schon Geld
{0} termina de devolverte el préstamo.|Loan fully repaid by {0}.|Empréstimo pago na totalidade. Devedor: {0}.|Prêt entièrement remboursé par {0}.|Kredit vollständig zurückgezahlt. Schuldner: {0}.
{0} terminan de devolverte el préstamo.|Loan fully repaid by {0}.|Empréstimo pago na totalidade. Devedor: {0}.|Prêt entièrement remboursé par {0}.|Kredit vollständig zurückgezahlt. Schuldner: {0}.
No se fía de ti|They do not trust you|Não confia em ti|Il ne te fait pas confiance|Vertraut dir nicht
No le sobra dinero|They have no money to spare|Não tem dinheiro de sobra|Il n’a pas d’argent à prêter|Hat kein Geld übrig
Estáis en guerra|You are at war|Estão em guerra|Vous êtes en guerre|Ihr seid im Krieg
Ya debes demasiado|You already owe too much|Já deves demasiado|Tu dois déjà trop|Du schuldest schon zu viel
Ya debe demasiado|They already owe too much|Já deve demasiado|Il doit déjà trop|Schuldet schon zu viel
No lo necesita|They do not need it|Não precisa|Il n’en a pas besoin|Braucht es nicht
No quiere deberte nada|They refuse to owe you anything|Não quer dever-te nada|Il ne veut rien te devoir|Will dir nichts schulden
{0} te presta {1} créditos: devolverás {2} por turno durante {3} turnos.|New loan from {0}: {1} credits. You repay {2} per turn for {3} turns.|Novo empréstimo de {1} créditos. Credor: {0}. Pagas {2} por turno durante {3} turnos.|Nouveau prêt de {1} crédits. Créancier : {0}. Tu rembourses {2} par tour pendant {3} tours.|Neuer Kredit über {1} Credits. Gläubiger: {0}. Du zahlst {2} pro Runde, {3} Runden lang.
{0} te prestan {1} créditos: devolverás {2} por turno durante {3} turnos.|New loan from {0}: {1} credits. You repay {2} per turn for {3} turns.|Novo empréstimo de {1} créditos. Credor: {0}. Pagas {2} por turno durante {3} turnos.|Nouveau prêt de {1} crédits. Créancier : {0}. Tu rembourses {2} par tour pendant {3} tours.|Neuer Kredit über {1} Credits. Gläubiger: {0}. Du zahlst {2} pro Runde, {3} Runden lang.
Saldas tu deuda con {0}.|You settle your debt with {0}.|Saldas a tua dívida. Credor: {0}.|Tu soldes ta dette. Créancier : {0}.|Du begleichst deine Schulden. Gläubiger: {0}.
Terminas de devolver el préstamo de {0}.|You finish repaying the loan from {0}.|Acabas de pagar o empréstimo. Credor: {0}.|Tu finis de rembourser le prêt. Créancier : {0}.|Du hast den Kredit abbezahlt. Gläubiger: {0}.
Nadie se fía de ti: {0} t|No one trusts you: {0} t|Ninguém confia em ti: {0} t|Personne ne te fait confiance : {0} t|Niemand vertraut dir: {0} R
No puedes pagar la cuota de {0}. Si fallas {1} seguidas, irá a por tus acciones.|You cannot pay the instalment to {0}. Miss {1} in a row and they will come for your shares.|Não consegues pagar a prestação. Credor: {0}. Se falhares {1} seguidas, irá atrás das tuas ações.|Tu ne peux pas payer l’échéance. Créancier : {0}. Après {1} échecs de suite, il saisira tes actions.|Du kannst die Rate nicht zahlen. Gläubiger: {0}. Nach {1} verpassten Raten in Folge pfändet er deine Aktien.
{0} se queda {1} acciones tuyas por la deuda.|Your debt costs you {1} shares. Creditor: {0}.|A dívida custa-te {1} ações. Credor: {0}.|Ta dette te coûte {1} actions. Créancier : {0}.|Deine Schulden kosten dich {1} Aktien. Gläubiger: {0}.
{0} se quedan {1} acciones tuyas por la deuda.|Your debt costs you {1} shares. Creditor: {0}.|A dívida custa-te {1} ações. Credor: {0}.|Ta dette te coûte {1} actions. Créancier : {0}.|Deine Schulden kosten dich {1} Aktien. Gläubiger: {0}.
{0} se lleva el {1} % de tu mineral y tu cristal durante {2} turnos por la deuda.|Your debt costs you {1}% of your minerals and crystal for {2} turns. Creditor: {0}.|A dívida custa-te {1} % do teu minério e cristal durante {2} turnos. Credor: {0}.|Ta dette te coûte {1} % de ton minerai et de ton cristal pendant {2} tours. Créancier : {0}.|Deine Schulden kosten dich {2} Runden lang {1} % deiner Mineralien und Kristalle. Gläubiger: {0}.
{0} se llevan el {1} % de tu mineral y tu cristal durante {2} turnos por la deuda.|Your debt costs you {1}% of your minerals and crystal for {2} turns. Creditor: {0}.|A dívida custa-te {1} % do teu minério e cristal durante {2} turnos. Credor: {0}.|Ta dette te coûte {1} % de ton minerai et de ton cristal pendant {2} tours. Créancier : {0}.|Deine Schulden kosten dich {2} Runden lang {1} % deiner Mineralien und Kristalle. Gläubiger: {0}.
La guerra anula tu deuda con {0}.|The war cancels your debt to {0}.|A guerra anula a tua dívida. Credor: {0}.|La guerre annule ta dette. Créancier : {0}.|Der Krieg tilgt deine Schulden. Gläubiger: {0}.
{0} deja de pagarte: te debe {1} créditos.|Payments from {0} have stopped. Still owed: {1} credits.|Deixaste de receber pagamentos. Devedor: {0}. Faltam {1} créditos.|Les paiements ont cessé. Débiteur : {0}. Reste dû : {1} crédits.|Die Zahlungen bleiben aus. Schuldner: {0}. Offen: {1} Credits.
{0} dejan de pagarte: te deben {1} créditos.|Payments from {0} have stopped. Still owed: {1} credits.|Deixaste de receber pagamentos. Devedor: {0}. Faltam {1} créditos.|Les paiements ont cessé. Débiteur : {0}. Reste dû : {1} crédits.|Die Zahlungen bleiben aus. Schuldner: {0}. Offen: {1} Credits.
Un vecino en apuros|A neighbour in trouble|Um vizinho em apuros|Un voisin en difficulté|Ein Nachbar in Not
{0}: «Nuestras arcas están vacías. Prestadnos {1} créditos y os devolveremos {2} por turno durante {3} turnos.»|{0}: “Our coffers are empty. Lend us {1} credits and we will repay {2} per turn for {3} turns.”|{0}: «Os nossos cofres estão vazios. Emprestai-nos {1} créditos e devolveremos {2} por turno durante {3} turnos.»|{0} : « Nos caisses sont vides. Prêtez-nous {1} crédits et nous vous rendrons {2} par tour pendant {3} tours. »|{0}: „Unsere Kassen sind leer. Leiht uns {1} Credits, und wir zahlen {3} Runden lang {2} pro Runde zurück.“
Prestarles el dinero|Lend them the money|Emprestar-lhes o dinheiro|Leur prêter l’argent|Ihnen das Geld leihen
Ganas {0} si paga|You gain {0} if they pay|Ganhas {0} se pagar|Tu gagnes {0} s’il paie|Du gewinnst {0}, wenn sie zahlen
si no, podrás cobrarte la deuda de otra forma|if not, you can collect the debt another way|se não, poderás cobrar a dívida de outra forma|sinon, tu pourras recouvrer la dette autrement|sonst kannst du die Schuld anders eintreiben
Regalarles la mitad|Give them half as a gift|Oferecer-lhes metade|Leur offrir la moitié|Ihnen die Hälfte schenken
El dinero sale esa misma noche.|The money leaves that same night.|O dinheiro sai nessa mesma noite.|L’argent part le soir même.|Das Geld geht noch in derselben Nacht raus.
No lo olvidarán.|They will not forget it.|Não o esquecerão.|Ils ne l’oublieront pas.|Das werden sie nicht vergessen.
Buscarán el dinero en otra parte.|They will look for the money elsewhere.|Vão procurar o dinheiro noutro lado.|Ils chercheront l’argent ailleurs.|Sie suchen das Geld woanders.
Una oferta por tus acciones|An offer for your shares|Uma oferta pelas tuas ações|Une offre pour tes actions|Ein Angebot für deine Aktien
{0}: «Queremos {1} de tus acciones de {2} y pagamos {3} créditos, bastante más de lo que valen.»|{0}: “We want {1} of your shares in {2} and will pay {3} credits, well above their value.”|{0}: «Queremos {1} das tuas ações de {2} e pagamos {3} créditos, bem mais do que valem.»|{0} : « Nous voulons {1} de tes actions de {2} et payons {3} crédits, bien plus que leur valeur. »|{0}: „Wir wollen {1} deiner Aktien von {2} und zahlen {3} Credits, deutlich mehr, als sie wert sind.“
pasarán a controlarla|they will take control of it|passarão a controlá-la|ils en prendront le contrôle|sie übernehmen damit die Kontrolle
Conservas tus acciones|You keep your shares|Conservas as tuas ações|Tu gardes tes actions|Du behältst deine Aktien
Trato cerrado.|Deal done.|Negócio fechado.|Marché conclu.|Abgemacht.
Se van sin decir nada más.|They leave without another word.|Vão-se embora sem dizer mais nada.|Ils partent sans un mot de plus.|Sie gehen ohne ein weiteres Wort.
No van a pagarte|They are not going to pay you|Não te vão pagar|Ils ne vont pas te payer|Sie werden dich nicht bezahlen
{0}: «No tenemos con qué pagaros.» Te debe {1} créditos. Decide cómo te los cobras.|{0}: “We have nothing to pay you with.” You are owed {1} credits. Decide how to collect them.|{0}: «Não temos com que vos pagar.» Faltam {1} créditos. Decide como os cobras.|{0} : « Nous n’avons pas de quoi vous payer. » Reste dû : {1} crédits. Décide comment les récupérer.|{0}: „Wir können euch nicht bezahlen.“ Offen sind {1} Credits. Entscheide, wie du sie eintreibst.
{0}: «No tenemos con qué pagaros.» Te deben {1} créditos. Decide cómo te los cobras.|{0}: “We have nothing to pay you with.” You are owed {1} credits. Decide how to collect them.|{0}: «Não temos com que vos pagar.» Faltam {1} créditos. Decide como os cobras.|{0} : « Nous n’avons pas de quoi vous payer. » Reste dû : {1} crédits. Décide comment les récupérer.|{0}: „Wir können euch nicht bezahlen.“ Offen sind {1} Credits. Entscheide, wie du sie eintreibst.
La guerra ha roto el trato: {0} da por perdidos los {1} créditos que te debía.|The war has broken the deal: {0} will not pay the {1} credits still owed to you.|A guerra quebrou o acordo: {0} não pagará os {1} créditos em dívida.|La guerre a rompu l’accord : {0} ne paiera pas les {1} crédits encore dus.|Der Krieg hat die Abmachung gebrochen. Verlorene Forderung: {1} Credits. Schuldner: {0}.
La guerra ha roto el trato: {0} dan por perdidos los {1} créditos que te debían.|The war has broken the deal: {0} will not pay the {1} credits still owed to you.|A guerra quebrou o acordo: {0} não pagarão os {1} créditos em dívida.|La guerre a rompu l’accord : {0} ne paieront pas les {1} crédits encore dus.|Der Krieg hat die Abmachung gebrochen. Verlorene Forderung: {1} Credits. Schuldner: {0}.
Quedarte con sus acciones|Take their shares|Ficar com as suas ações|Prendre leurs actions|Ihre Aktien übernehmen
Valen {0} créditos en total|Worth {0} credits in total|Valem {0} créditos no total|Elles valent {0} crédits au total|Insgesamt {0} Credits wert
No tiene acciones|They own no shares|Não tem ações|Il n’a pas d’actions|Besitzt keine Aktien
Exigir una concesión minera|Demand a mining concession|Exigir uma concessão mineira|Exiger une concession minière|Eine Bergbaukonzession fordern
Te llevas el {0} % de su mineral y su cristal durante {1} turnos|You take {0}% of their minerals and crystal for {1} turns|Ficas com {0} % do seu minério e cristal durante {1} turnos|Tu prends {0} % de leur minerai et de leur cristal pendant {1} tours|Du nimmst {1} Runden lang {0} % ihrer Mineralien und Kristalle
Cuesta {0} de cohesión|Costs {0} cohesion|Custa {0} de coesão|Coûte {0} de cohésion|Kostet {0} Zusammenhalt
solo si deben mucho y son mucho más débiles que tú|only if they owe a lot and are much weaker than you|só se deverem muito e forem muito mais fracos do que tu|seulement s’ils doivent beaucoup et sont bien plus faibles que toi|nur bei hohen Schulden und wenn sie viel schwächer sind als du
Olvidar la deuda|Forgive the debt|Perdoar a dívida|Effacer la dette|Schulden erlassen
Recibes {0} acciones.|You receive {0} shares.|Recebes {0} ações.|Tu reçois {0} actions.|Du erhältst {0} Aktien.
Tus ingenieros llegan a sus minas.|Your engineers arrive at their mines.|Os teus engenheiros chegam às suas minas.|Tes ingénieurs arrivent dans leurs mines.|Deine Ingenieure erreichen ihre Minen.
{0} se convierte en tu vasallo por sus deudas.|Their debts make {0} your vassal.|As dívidas tornam {0} teu vassalo.|Ses dettes font de {0} ton vassal.|Schulden machen {0} zu deinem Vasallen.
{0} se convierten en tu vasallo por sus deudas.|Their debts make {0} your vassal.|As dívidas tornam {0} teu vassalo.|Leurs dettes font de {0} ton vassal.|Schulden machen {0} zu deinem Vasallen.
Firman. No les queda otra salida.|They sign. They have no other way out.|Assinam. Não lhes resta outra saída.|Ils signent. Ils n’ont pas d’autre issue.|Sie unterschreiben. Ihnen bleibt kein anderer Ausweg.
Respiran aliviados.|They breathe a sigh of relief.|Respiram de alívio.|Ils respirent, soulagés.|Sie atmen erleichtert auf.
Tu pueblo tiene un motivo más para luchar.|Your people have one more reason to fight.|O teu povo tem mais um motivo para lutar.|Ton peuple a une raison de plus de se battre.|Dein Volk hat einen Grund mehr zu kämpfen.
Compras a {0} {1} acciones de {2} por {3} créditos.|You buy {1} shares in {2} for {3} credits. Seller: {0}.|Compras {1} ações de {2} por {3} créditos. Vendedor: {0}.|Tu achètes {1} actions de {2} pour {3} crédits. Vendeur : {0}.|Du kaufst {1} Aktien von {2} für {3} Credits. Verkäufer: {0}.
No quiere perder el control|They do not want to lose control|Não quer perder o controlo|Il ne veut pas perdre le contrôle|Will die Kontrolle nicht verlieren
Nacionalizas la filial de {0} en {1}. Otras {2} filiales se marchan.|You nationalise the {0} branch in {1}. Other branches leaving: {2}.|Nacionalizas a filial de {0} em {1}. Outras filiais que partem: {2}.|Tu nationalises la filiale de {0} à {1}. Autres filiales qui partent : {2}.|Du verstaatlichst die Filiale von {0} in {1}. Weitere abziehende Filialen: {2}.
Nacionalizas la filial de {0} en {1}. Las demás compañías toman nota.|You nationalise the {0} branch in {1}. The other companies take note.|Nacionalizas a filial de {0} em {1}. As outras companhias tomam nota.|Tu nationalises la filiale de {0} à {1}. Les autres compagnies en prennent note.|Du verstaatlichst die Filiale von {0} in {1}. Die anderen Konzerne merken es sich.
Nacionalizas la filial de {0} en {1}.|You nationalise the {0} branch in {1}.|Nacionalizas a filial de {0} em {1}.|Tu nationalises la filiale de {0} à {1}.|Du verstaatlichst die Filiale von {0} in {1}.
Ya la controlas|You already control it|Já a controlas|Tu la contrôles déjà|Du kontrollierst ihn bereits
{0} nacionaliza una filial de {1}, de la que tienes acciones.|A branch of {1}, in which you hold shares, has been nationalised by {0}.|Uma filial de {1}, da qual tens ações, foi nacionalizada. Responsável: {0}.|Une filiale de {1}, dont tu as des actions, a été nationalisée par {0}.|Eine Filiale von {1}, an dem du Aktien hältst, wurde verstaatlicht. Verantwortlich: {0}.
{0} nacionalizan una filial de {1}, de la que tienes acciones.|A branch of {1}, in which you hold shares, has been nationalised by {0}.|Uma filial de {1}, da qual tens ações, foi nacionalizada. Responsável: {0}.|Une filiale de {1}, dont tu as des actions, a été nationalisée par {0}.|Eine Filiale von {1}, an dem du Aktien hältst, wurde verstaatlicht. Verantwortlich: {0}.
Pierdes los {0} créditos que te debía un imperio que ya no existe.|You lose the {0} credits owed by an empire that no longer exists.|Perdes os {0} créditos que te devia um império que já não existe.|Tu perds les {0} crédits que te devait un empire qui n’existe plus.|Du verlierst die {0} Credits, die dir ein untergegangenes Imperium schuldete.
Te debe|Owes you|Deve-te|Te doit|Schuldet dir
Le debes|You owe|Deves-lhe|Tu lui dois|Du schuldest
Te deben|You are owed|Devem-te|On te doit|Dir schuldet man
Debes|You owe|Deves|Tu dois|Du schuldest
Cada turno|Each turn|Cada turno|Chaque tour|Pro Runde
Queda 1 turno|1 turn left|Falta 1 turno|Plus que 1 tour|Noch 1 Runde
Quedan {0} turnos|{0} turns left|Faltam {0} turnos|Encore {0} tours|Noch {0} Runden
{0} de {1} cuotas sin pagar|{0} of {1} instalments missed|{0} de {1} prestações por pagar|{0} échéances manquées sur {1}|{0} von {1} Raten verpasst
Se quedará tus acciones o, si no bastan, parte de tu mineral. Perderás 30 de su opinión y nadie te prestará en {0} turnos.|They will take your shares or, if that is not enough, part of your minerals. You lose 30 of their opinion and no one will lend to you for {0} turns.|Ficará com as tuas ações ou, se não chegarem, com parte do teu minério. Perderás 30 da sua opinião e ninguém te emprestará durante {0} turnos.|Il prendra tes actions ou, si elles ne suffisent pas, une partie de ton minerai. Tu perdras 30 d’opinion et personne ne te prêtera pendant {0} tours.|Sie nehmen deine Aktien oder, falls das nicht reicht, einen Teil deiner Mineralien. Du verlierst 30 Ansehen bei ihnen, und {0} Runden lang leiht dir niemand etwas.
Confirmar el impago|Confirm default|Confirmar o incumprimento|Confirmer le défaut|Zahlungsausfall bestätigen
Saldar ahora|Settle now|Saldar agora|Solder maintenant|Jetzt begleichen
Dejar de pagar|Stop paying|Deixar de pagar|Cesser de payer|Nicht mehr zahlen
Prestarle|Lend|Emprestar|Prêter|Leihen:
Pedirle|Borrow|Pedir|Emprunter|Borgen:
Nadie te prestará dinero durante {0} turnos: dejaste una deuda sin pagar.|No one will lend you money for {0} turns: you left a debt unpaid.|Ninguém te emprestará dinheiro durante {0} turnos: deixaste uma dívida por pagar.|Personne ne te prêtera d’argent pendant {0} tours : tu as laissé une dette impayée.|{0} Runden lang leiht dir niemand Geld: Du hast eine Schuld nicht bezahlt.
te entrega el {0} % de su mineral y su cristal durante {1} turnos.|gives you {0}% of their minerals and crystal for {1} turns.|entrega-te {0} % do seu minério e cristal durante {1} turnos.|te cède {0} % de son minerai et de son cristal pendant {1} tours.|gibt dir {1} Runden lang {0} % der eigenen Mineralien und Kristalle.
se lleva el {0} % de tu mineral y tu cristal durante {1} turnos.|takes {0}% of your minerals and crystal for {1} turns.|fica com {0} % do teu minério e cristal durante {1} turnos.|prend {0} % de ton minerai et de ton cristal pendant {1} tours.|nimmt {1} Runden lang {0} % deiner Mineralien und Kristalle.
Préstamo pequeño|Small loan|Empréstimo pequeno|Petit prêt|Kleiner Kredit
Préstamo grande|Large loan|Empréstimo grande|Gros prêt|Großer Kredit
Todavía no conoces a nadie a quien prestar o pedir dinero.|You have not met anyone to lend to or borrow from yet.|Ainda não conheces ninguém a quem emprestar ou pedir dinheiro.|Tu ne connais encore personne à qui prêter ou emprunter.|Du kennst noch niemanden, dem du Geld leihen oder von dem du es borgen könntest.
Se devuelve un {0} % más de lo prestado. Si alguien no te paga, podrás quedarte con sus acciones, explotar sus minas o exigirle vasallaje. La guerra rompe el trato.|Loans are repaid with {0}% on top. If someone does not pay you, you can take their shares, exploit their mines or demand vassalage. War breaks the deal.|Devolve-se {0} % a mais do que foi emprestado. Se alguém não te pagar, poderás ficar com as suas ações, explorar as suas minas ou exigir vassalagem. A guerra quebra o acordo.|On rend {0} % de plus que la somme prêtée. Si quelqu’un ne te paie pas, tu pourras prendre ses actions, exploiter ses mines ou exiger la vassalité. La guerre rompt l’accord.|Zurückgezahlt werden {0} % mehr als geliehen. Zahlt jemand nicht, kannst du seine Aktien nehmen, seine Minen ausbeuten oder Vasallentum fordern. Krieg bricht die Abmachung.
Comprar {0} a|Buy {0} from|Comprar {0} a|Acheter {0} à|{0} kaufen von
Solo vende si se fía de ti, y más caro que en la bolsa.|They only sell if they trust you, and at a higher price than the exchange.|Só vende se confiar em ti, e mais caro do que na bolsa.|Il ne vend que s’il te fait confiance, et plus cher qu’en bourse.|Verkauft nur, wenn man dir vertraut, und teurer als an der Börse.
Nacionalizar|Nationalise|Nacionalizar|Nationaliser|Verstaatlichen:
Nacionalizada|Nationalised|Nacionalizada|Nationalisée|Verstaatlicht
Te la quedas para siempre: rinde lo mismo y nadie podrá cortártela.|You keep it for good: it yields the same and no one can cut it off.|Ficas com ela para sempre: rende o mesmo e ninguém ta poderá cortar.|Tu la gardes pour toujours : elle rapporte autant et personne ne pourra te la couper.|Du behältst sie für immer: Sie bringt gleich viel ein, und niemand kann sie dir sperren.
Ninguna otra filial se marchará.|No other branch will leave.|Nenhuma outra filial partirá.|Aucune autre filiale ne partira.|Keine weitere Filiale zieht ab.
Se marchará otra filial de tu imperio.|One other branch will leave your empire.|Outra filial deixará o teu império.|Une autre filiale quittera ton empire.|Eine weitere Filiale verlässt dein Imperium.
Se marcharán otras {0} filiales de tu imperio.|Another {0} branches will leave your empire.|Outras {0} filiais deixarão o teu império.|{0} autres filiales quitteront ton empire.|Weitere {0} Filialen verlassen dein Imperium.
Durante {0} turnos no abrirá ninguna más y el mercado te cobrará un {1} % más.|For {0} turns no new ones will open and the market will charge you {1}% more.|Durante {0} turnos não abrirá mais nenhuma e o mercado cobrar-te-á mais {1} %.|Pendant {0} tours, aucune autre n’ouvrira et le marché te fera payer {1} % de plus.|{0} Runden lang öffnet keine neue, und der Markt verlangt {1} % mehr von dir.
Las compañías desconfían de ti: {0} turnos sin filiales nuevas y con el mercado más caro.|The companies distrust you: {0} turns without new branches and with a pricier market.|As companhias desconfiam de ti: {0} turnos sem filiais novas e com o mercado mais caro.|Les compagnies se méfient de toi : {0} tours sans nouvelle filiale et avec un marché plus cher.|Die Konzerne misstrauen dir: {0} Runden ohne neue Filialen und mit teurerem Markt.
Filiales nacionalizadas|Nationalised branches|Filiais nacionalizadas|Filiales nationalisées|Verstaatlichte Filialen
Le prestaste dinero|You lent them money|Emprestaste-lhe dinheiro|Tu leur as prêté de l’argent|Du hast ihnen Geld geliehen
Saldaste tu deuda|You settled your debt|Saldaste a tua dívida|Tu as soldé ta dette|Du hast deine Schulden beglichen
No pagaste tu deuda|You did not pay your debt|Não pagaste a tua dívida|Tu n’as pas payé ta dette|Du hast deine Schulden nicht bezahlt
Dejaste una deuda sin pagar|You left a debt unpaid|Deixaste uma dívida por pagar|Tu as laissé une dette impayée|Du hast eine Schuld offen gelassen
Negocios que salieron bien|Business that went well|Negócios que correram bem|Des affaires qui ont bien tourné|Gute Geschäfte
Devolviste tu préstamo|You repaid your loan|Pagaste o teu empréstimo|Tu as remboursé ton prêt|Du hast deinen Kredit zurückgezahlt
Les ayudaste sin pedir nada|You helped them and asked for nothing|Ajudaste-os sem pedir nada|Tu les as aidés sans rien demander|Du hast ihnen geholfen, ohne etwas zu verlangen
Les negaste un préstamo|You refused them a loan|Negaste-lhes um empréstimo|Tu leur as refusé un prêt|Du hast ihnen einen Kredit verweigert
Les vendiste acciones|You sold them shares|Vendeste-lhes ações|Tu leur as vendu des actions|Du hast ihnen Aktien verkauft
Te quedaste con sus acciones|You took their shares|Ficaste com as suas ações|Tu as pris leurs actions|Du hast ihre Aktien genommen
Explotas sus minas por una deuda|You exploit their mines over a debt|Exploras as suas minas por uma dívida|Tu exploites leurs mines pour une dette|Du beutest ihre Minen wegen einer Schuld aus
Les perdonaste una deuda|You forgave them a debt|Perdoaste-lhes uma dívida|Tu leur as effacé une dette|Du hast ihnen Schulden erlassen
Nacionalizaste su negocio|You nationalised their business|Nacionalizaste o negócio deles|Tu as nationalisé leur affaire|Du hast ihr Geschäft verstaatlicht
−{0} de opinión|−{0} opinion|−{0} de opinião|−{0} d’opinion|−{0} Ansehen
+{0} de opinión|+{0} opinion|+{0} de opinião|+{0} d’opinion|+{0} Ansehen
{0} pasa a ser tu estado vasallo: te pagará el {1} % de sus ingresos y luchará en tus guerras.|New vassal: {0}. You receive {1}% of their income and they fight in your wars.|Novo vassalo: {0}. Recebes {1} % das suas receitas e lutará nas tuas guerras.|Nouveau vassal : {0}. Tu reçois {1} % de ses revenus et il combattra dans tes guerres.|Neuer Vasall: {0}. Du erhältst {1} % der Einnahmen und Hilfe in deinen Kriegen.
{0} pasan a ser tu estado vasallo: te pagarán el {1} % de sus ingresos y lucharán en tus guerras.|New vassal: {0}. You receive {1}% of their income and they fight in your wars.|Novo vassalo: {0}. Recebes {1} % das suas receitas e lutará nas tuas guerras.|Nouveau vassal : {0}. Tu reçois {1} % de ses revenus et il combattra dans tes guerres.|Neuer Vasall: {0}. Du erhältst {1} % der Einnahmen und Hilfe in deinen Kriegen.
Los rivales también se mueven por dinero. En Mercado › Préstamos prestas y pides. Si alguien no te paga, te quedas con sus acciones o sus minas. También puedes nacionalizar una filial, pero otras se marcharán.|Money moves your rivals too. In Market › Loans you lend and borrow. If someone does not pay, you take their shares or their mines. You can also nationalise a branch, but others will leave.|O dinheiro também move os rivais. Em Mercado › Empréstimos emprestas e pedes. Se alguém não te pagar, ficas com as suas ações ou minas. Também podes nacionalizar uma filial, mas outras partirão.|L’argent fait aussi bouger tes rivaux. Dans Marché › Prêts, tu prêtes et empruntes. Si quelqu’un ne paie pas, tu prends ses actions ou ses mines. Tu peux aussi nationaliser une filiale, mais d’autres partiront.|Auch deine Rivalen bewegt das Geld. Unter Markt › Kredite verleihst und borgst du. Zahlt jemand nicht, nimmst du seine Aktien oder Minen. Du kannst auch eine Filiale verstaatlichen, aber andere ziehen dann ab.
{0} turnos|{0} turns|{0} turnos|{0} tours|{0} Runden
Dirigir el desembarco|Lead the landing|Dirigir o desembarque|Diriger le débarquement|Landung leiten
Desembarco automático|Automatic landing|Desembarque automático|Débarquement automatique|Automatische Landung
Tú das las órdenes en la superficie, turno a turno.|You give the orders on the surface, turn by turn.|Tu dás as ordens na superfície, turno a turno.|Tu donnes les ordres à la surface, tour par tour.|Du gibst die Befehle auf der Oberfläche, Runde für Runde.
Tus tropas combaten solas durante varios turnos.|Your troops fight on their own for several turns.|As tuas tropas combatem sozinhas durante vários turnos.|Tes troupes combattent seules pendant plusieurs tours.|Deine Truppen kämpfen mehrere Runden lang allein.
Tus tropas|Your troops|As tuas tropas|Tes troupes|Deine Truppen
{0} de guarnición, +25 % por defender en casa|{0} garrison, +25% for defending at home|{0} de guarnição, +25 % por defender em casa|{0} de garnison, +25 % pour défendre chez soi|{0} Garnison, +25 % Heimvorteil
Infantería|Infantry|Infantaria|Infanterie|Infanterie
Blindados|Armour|Blindados|Blindés|Panzer
Artillería|Artillery|Artilharia|Artillerie|Artillerie
Generador del escudo|Shield generator|Gerador do escudo|Générateur de bouclier|Schildgenerator
Cañones|Cannons|Canhões|Canons|Geschütze
Tómalo y el planeta se rinde.|Take it and the planet surrenders.|Toma-o e o planeta rende-se.|Prends-le et la planète se rend.|Nimm sie ein, und der Planet ergibt sich.
Tómalo y el planeta se rinde|Take it and the planet surrenders|Toma-o e o planeta rende-se|Prends-le et la planète se rend|Einnehmen, und der Planet ergibt sich
Mientras funcione, protege el mando y su entorno: −20 % de daño y sin bombardeos.|While it works, it protects the command centre and its surroundings: −20% damage and no bombardment.|Enquanto funcionar, protege o comando e os arredores: −20 % de dano e sem bombardeamentos.|Tant qu’il fonctionne, il protège le commandement et ses abords : −20 % de dégâts et aucun bombardement.|Solange er läuft, schützt er die Zentrale und ihre Umgebung: −20 % Schaden und kein Bombardement.
Disparan cada turno a la casilla marcada. Si los tomas, disparan para ti.|They fire at the marked tile every turn. If you take them, they fire for you.|Disparam todos os turnos contra a casa marcada. Se os tomares, disparam por ti.|Ils tirent à chaque tour sur la case marquée. Si tu les prends, ils tirent pour toi.|Sie feuern jede Runde auf das markierte Feld. Nimmst du sie ein, feuern sie für dich.
Protege el mando|Protects the command centre|Protege o comando|Protège le commandement|Schützt die Zentrale
Disparan cada turno|They fire every turn|Disparam todos os turnos|Ils tirent à chaque tour|Feuern jede Runde
En tu poder|Under your control|Em teu poder|En ton pouvoir|In deiner Hand
Preparando el desembarco…|Preparing the landing…|A preparar o desembarque…|Préparation du débarquement…|Landung wird vorbereitet…
Elige dónde aterrizar|Choose where to land|Escolhe onde aterrar|Choisis où atterrir|Wähle den Landeplatz
Aterrizar|Land|Aterrar|Atterrir|Landen
Dejar en automático|Leave on automatic|Deixar em automático|Laisser en automatique|Automatik überlassen
El combate sigue solo, turno a turno, con las tropas que quedan.|The fighting goes on by itself, turn by turn, with the remaining troops.|O combate continua sozinho, turno a turno, com as tropas que restam.|Le combat continue seul, tour par tour, avec les troupes restantes.|Der Kampf läuft Runde für Runde mit den übrigen Truppen allein weiter.
Bombardeo orbital|Orbital strike|Bombardeamento orbital|Frappe orbitale|Orbitalschlag
Tu flota dispara a una casilla y a sus vecinas. Uno por turno. Tecla B|Your fleet fires at a tile and its neighbours. One per turn. B key|A tua frota dispara contra uma casa e as vizinhas. Um por turno. Tecla B|Ta flotte tire sur une case et ses voisines. Une fois par tour. Touche B|Deine Flotte feuert auf ein Feld und seine Nachbarn. Einmal pro Runde. Taste B
Sin bombardeos|No strikes left|Sem bombardeamentos|Plus de frappes|Keine Schläge mehr
Uno por turno|One per turn|Um por turno|Une fois par tour|Einmal pro Runde
Protegido por el escudo|Protected by the shield|Protegido pelo escudo|Protégé par le bouclier|Vom Schild geschützt
Terminar turno|End turn|Terminar turno|Terminer le tour|Runde beenden
Tecla Intro|Enter key|Tecla Enter|Touche Entrée|Eingabetaste
Zona peligrosa: pierde un 15 % al bajar|Dangerous zone: loses 15% on the way down|Zona perigosa: perde 15 % ao descer|Zone dangereuse : perd 15 % en descendant|Gefahrenzone: verliert beim Anflug 15 %
Zona segura|Safe zone|Zona segura|Zone sûre|Sichere Zone
Mueve {0}|Moves {0}|Move {0}|Déplacement {0}|Bewegung {0}
alcance {0}|range {0}|alcance {0}|portée {0}|Reichweite {0}
ya ha atacado|has already attacked|já atacou|a déjà attaqué|hat schon angegriffen
Elige una unidad y una casilla. En las ámbar estás más cerca, pero la defensa antiaérea te quita un 15 %.|Choose a unit and a tile. The amber ones are closer, but anti-air fire costs you 15%.|Escolhe uma unidade e uma casa. Nas âmbar ficas mais perto, mas a defesa antiaérea tira-te 15 %.|Choisis une unité et une case. Les cases ambre sont plus proches, mais la défense antiaérienne te coûte 15 %.|Wähle eine Einheit und ein Feld. Die gelben liegen näher, aber die Flugabwehr kostet dich 15 %.
Elige la casilla que va a bombardear tu flota.|Choose the tile your fleet will bombard.|Escolhe a casa que a tua frota vai bombardear.|Choisis la case que ta flotte va bombarder.|Wähle das Feld, das deine Flotte beschießt.
Esta unidad ya no puede hacer nada más este turno.|This unit cannot do anything else this turn.|Esta unidade já não pode fazer mais nada neste turno.|Cette unité ne peut plus rien faire ce tour-ci.|Diese Einheit kann in dieser Runde nichts mehr tun.
Azul: adónde puede ir. Rojo: a quién puede atacar.|Blue: where it can go. Red: who it can attack.|Azul: para onde pode ir. Vermelho: quem pode atacar.|Bleu : où elle peut aller. Rouge : qui elle peut attaquer.|Blau: wohin sie kann. Rot: wen sie angreifen kann.
Elige una de tus unidades.|Choose one of your units.|Escolhe uma das tuas unidades.|Choisis une de tes unités.|Wähle eine deiner Einheiten.
Ya no quedan órdenes: termina el turno.|No orders left: end the turn.|Já não há ordens: termina o turno.|Plus d’ordres à donner : termine le tour.|Keine Befehle mehr: Beende die Runde.
Hasta {0} de daño, también a los tuyos|Up to {0} damage, to your own troops too|Até {0} de dano, também aos teus|Jusqu’à {0} de dégâts, aux tiens aussi|Bis zu {0} Schaden, auch an den eigenen
La eliminas|You destroy it|Eliminas a unidade|Tu l’élimines|Du vernichtest sie
Le quitas {0} de {1}|You deal {0} out of {1}|Tiras-lhe {0} de {1}|Tu lui retires {0} sur {1}|Du nimmst ihr {0} von {1}
Pierdes {0} al atacar|You lose {0} when attacking|Perdes {0} ao atacar|Tu perds {0} en attaquant|Du verlierst beim Angriff {0}
No puede responder|It cannot strike back|Não pode responder|Elle ne peut pas riposter|Sie kann nicht zurückschlagen
Atrincherada en el mando|Dug in at the command centre|Entrincheirada no comando|Retranchée au commandement|In der Zentrale verschanzt
Protegida por el escudo|Protected by the shield|Protegida pelo escudo|Protégée par le bouclier|Vom Schild geschützt
Fuera de alcance|Out of range|Fora de alcance|Hors de portée|Außer Reichweite
Cobertura|Cover|Cobertura|Couvert|Deckung
Altura|High ground|Terreno elevado|Hauteur|Anhöhe
Paso cortado|Impassable|Passagem cortada|Passage coupé|Unpassierbar
Quien esté aquí recibe un 32 % menos|Whoever is here takes 32% less damage|Quem estiver aqui sofre 32 % menos|Qui se trouve ici subit 32 % de dégâts en moins|Wer hier steht, erleidet 32 % weniger Schaden
Quien esté aquí recibe un 40 % menos|Whoever is here takes 40% less damage|Quem estiver aqui sofre 40 % menos|Qui se trouve ici subit 40 % de dégâts en moins|Wer hier steht, erleidet 40 % weniger Schaden
Quien dispare desde aquí hace un 20 % más|Whoever fires from here deals 20% more|Quem disparar daqui causa mais 20 %|Qui tire d’ici inflige 20 % de plus|Wer von hier schießt, richtet 20 % mehr an
No se puede cruzar|It cannot be crossed|Não se pode atravessar|Infranchissable|Nicht begehbar
Los cañones dispararán aquí al terminar el turno|The cannons will fire here at the end of the turn|Os canhões vão disparar aqui no fim do turno|Les canons tireront ici à la fin du tour|Die Geschütze feuern am Rundenende hierhin
Bombardeo en camino…|Strike on its way…|Bombardeamento a caminho…|Frappe en approche…|Schlag ist unterwegs…
Las naves bajan…|The ships are coming down…|As naves descem…|Les vaisseaux descendent…|Die Schiffe gehen runter…
Turno de la guarnición…|Garrison’s turn…|Turno da guarnição…|Tour de la garnison…|Die Garnison ist am Zug…
Pulsa otra vez para salir: el combate seguirá en automático.|Press again to leave: the fighting will continue automatically.|Carrega outra vez para sair: o combate continuará em automático.|Appuie encore pour sortir : le combat continuera en automatique.|Noch einmal drücken zum Verlassen: Der Kampf läuft automatisch weiter.
Planeta conquistado|Planet conquered|Planeta conquistado|Planète conquise|Planet erobert
Invasión rechazada|Invasion repelled|Invasão repelida|Invasion repoussée|Invasion abgewehrt
Se acaba el tiempo|Time runs out|O tempo esgota-se|Le temps est écoulé|Die Zeit ist um
{0} es tuyo. Tus tropas forman su nueva guarnición.|{0} is yours. Your troops become its new garrison.|{0} é teu. As tuas tropas formam a nova guarnição.|{0} est à toi. Tes troupes forment sa nouvelle garnison.|{0} gehört dir. Deine Truppen bilden die neue Garnison.
No queda nadie en pie. La guarnición conserva las bajas que le has causado.|No one is left standing. The garrison keeps the losses you caused.|Não resta ninguém de pé. A guarnição mantém as baixas que lhe causaste.|Plus personne n’est debout. La garnison garde les pertes que tu lui as infligées.|Niemand steht mehr. Die Verluste der Garnison bleiben bestehen.
Ninguno de los dos se rinde. Tus tropas siguen combatiendo solas en los próximos turnos.|Neither side surrenders. Your troops keep fighting on their own over the next turns.|Nenhum dos dois se rende. As tuas tropas continuam a combater sozinhas nos próximos turnos.|Aucun des deux ne se rend. Tes troupes continuent de combattre seules pendant les prochains tours.|Keiner ergibt sich. Deine Truppen kämpfen in den nächsten Runden allein weiter.
No se ha podido descargar el desembarco. Comprueba la conexión.|The landing could not be downloaded. Check your connection.|Não foi possível descarregar o desembarque. Verifica a ligação.|Impossible de télécharger le débarquement. Vérifie la connexion.|Die Landung konnte nicht geladen werden. Prüfe die Verbindung.
Este navegador no puede mostrar el desembarco en 3D: usa el combate automático.|This browser cannot show the landing in 3D: use automatic combat.|Este navegador não consegue mostrar o desembarque em 3D: usa o combate automático.|Ce navigateur ne peut pas afficher le débarquement en 3D : utilise le combat automatique.|Dieser Browser kann die Landung nicht in 3D zeigen: Nutze den automatischen Kampf.
Tus tropas siguen combatiendo en {0}: fuerza {1} contra una guarnición de {2}.|Your troops keep fighting on {0}: strength {1} against a garrison of {2}.|As tuas tropas continuam a combater em {0}: força {1} contra uma guarnição de {2}.|Tes troupes combattent toujours sur {0} : force {1} contre une garnison de {2}.|Deine Truppen kämpfen weiter auf {0}: Stärke {1} gegen eine Garnison von {2}.
Guarnición {0}|Garrison {0}|Guarnição {0}|Garnison {0}|Garnison {0}
bombardeada|bombarded|bombardeada|bombardée|bombardiert
fuerza {0}|strength {0}|força {0}|force {0}|Stärke {0}
ninguna|none|nenhuma|aucune|keine
Pon tus naves de guerra en postura de asedio para bombardear la guarnición antes de desembarcar.|Set your warships to siege stance to bombard the garrison before landing.|Põe as tuas naves de guerra em postura de cerco para bombardear a guarnição antes de desembarcar.|Mets tes vaisseaux de guerre en posture de siège pour bombarder la garnison avant de débarquer.|Stelle deine Kriegsschiffe auf Belagerung, um die Garnison vor der Landung zu beschießen.
Destruye primero sus defensas orbitales (quedan {0}).|Destroy its orbital defences first ({0} left).|Destrói primeiro as suas defesas orbitais (restam {0}).|Détruis d’abord ses défenses orbitales (il en reste {0}).|Zerstöre zuerst die Orbitalverteidigung (noch {0}).
Hay naves de guerra enemigas en órbita: derrótalas primero.|There are enemy warships in orbit: defeat them first.|Há naves de guerra inimigas em órbita: derrota-as primeiro.|Des vaisseaux de guerre ennemis sont en orbite : bats-les d’abord.|Feindliche Kriegsschiffe sind im Orbit: Besiege sie zuerst.
Trae transportes de tropas a la órbita: cada uno aporta {0} de fuerza y necesitas unos {1}.|Bring troop transports into orbit: each adds {0} strength and you need about {1}.|Traz transportes de tropas para a órbita: cada um dá {0} de força e precisas de cerca de {1}.|Amène des transports de troupes en orbite : chacun apporte {0} de force et il t’en faut environ {1}.|Bring Truppentransporter in den Orbit: Jeder bringt {0} Stärke, und du brauchst etwa {1}.
Otro imperio ya combate en su superficie.|Another empire is already fighting on its surface.|Outro império já combate na sua superfície.|Un autre empire combat déjà à sa surface.|Ein anderes Imperium kämpft bereits auf der Oberfläche.
te invaden|you are being invaded|estás a ser invadido|on t’envahit|du wirst angegriffen
Invasores ({0})|Invaders ({0})|Invasores ({0})|Envahisseurs ({0})|Angreifer ({0})
Los combates siguen cada turno hasta que caiga la guarnición o tus tropas. Desembarcar más transportes refuerza el asalto. La población sufre bajas mientras dura.|The fighting goes on every turn until the garrison or your troops fall. Landing more transports reinforces the assault. The population suffers losses while it lasts.|Os combates continuam todos os turnos até cair a guarnição ou as tuas tropas. Desembarcar mais transportes reforça o assalto. A população sofre baixas enquanto durar.|Les combats continuent à chaque tour jusqu’à la chute de la garnison ou de tes troupes. Débarquer d’autres transports renforce l’assaut. La population subit des pertes tant que cela dure.|Die Kämpfe gehen jede Runde weiter, bis die Garnison oder deine Truppen fallen. Weitere Transporter verstärken den Angriff. Die Bevölkerung erleidet währenddessen Verluste.
Tu guarnición resiste con ventaja de atrincheramiento. Trae transportes de tropas a la órbita para reforzarla.|Your garrison holds out with the advantage of being dug in. Bring troop transports into orbit to reinforce it.|A tua guarnição resiste com a vantagem de estar entrincheirada. Traz transportes de tropas para a órbita para a reforçar.|Ta garnison résiste avec l’avantage d’être retranchée. Amène des transports de troupes en orbite pour la renforcer.|Deine Garnison hält verschanzt stand. Bring Truppentransporter in den Orbit, um sie zu verstärken.
Reforzar con {0} transporte|Reinforce with {0} transport|Reforçar com {0} transporte|Renforcer avec {0} transport|Mit {0} Transporter verstärken
Reforzar con {0} transportes|Reinforce with {0} transports|Reforçar com {0} transportes|Renforcer avec {0} transports|Mit {0} Transportern verstärken
Bajo asedio: produce la mitad y pierde población.|Under siege: it produces half and loses population.|Sob cerco: produz metade e perde população.|Assiégée : elle produit moitié moins et perd de la population.|Belagert: Er produziert nur die Hälfte und verliert Bevölkerung.
Edificio: {0}|Building: {0}|Edifício: {0}|Bâtiment : {0}|Gebäude: {0}
Pieza de nave: {0}|Ship component: {0}|Peça de nave: {0}|Pièce de vaisseau : {0}|Schiffsteil: {0}
Módulo de estación: {0}|Station module: {0}|Módulo de estação: {0}|Module de station : {0}|Stationsmodul: {0}
Edicto: {0}|Edict: {0}|Édito: {0}|Édit : {0}|Erlass: {0}
Edificio|Building|Edifício|Bâtiment|Gebäude
Pieza de nave|Ship component|Peça de nave|Pièce de vaisseau|Schiffsteil
Módulo de estación|Station module|Módulo de estação|Module de station|Stationsmodul
Edicto|Edict|Édito|Édit|Erlass
Mejora|Upgrade|Melhoria|Amélioration|Verbesserung
Cada astillero puede botar una nave más por turno.|Each shipyard can launch one more ship per turn.|Cada estaleiro pode lançar mais uma nave por turno.|Chaque chantier naval peut lancer un vaisseau de plus par tour.|Jede Werft kann pro Runde ein Schiff mehr vom Stapel lassen.
Cada 30 fábricas producen 1 de cristal por turno.|Every 30 factories produce 1 crystal per turn.|Cada 30 fábricas produzem 1 de cristal por turno.|Toutes les 30 usines, tu produis 1 cristal par tour.|Je 30 Fabriken erzeugen 1 Kristall pro Runde.
Modernizar naves cuesta la mitad.|Modernising ships costs half as much.|Modernizar naves custa metade.|Moderniser les vaisseaux coûte moitié moins.|Schiffe zu modernisieren kostet nur die Hälfte.
Las naves de guerra nuevas salen con rango de veterana.|New warships start with veteran rank.|As novas naves de guerra saem com a patente de veterana.|Les nouveaux vaisseaux de guerre commencent au rang de vétéran.|Neue Kriegsschiffe starten mit dem Rang Veteran.
Terraformar cuesta un 30 % menos.|Terraforming costs 30% less.|Terraformar custa 30 % menos.|Terraformer coûte 30 % de moins.|Terraforming kostet 30 % weniger.
Una burbuja de vacío engulle parte de los laboratorios de un planeta.|A vacuum bubble swallows some of a planet’s laboratories.|Uma bolha de vácuo engole parte dos laboratórios de um planeta.|Une bulle de vide engloutit une partie des laboratoires d’une planète.|Eine Vakuumblase verschlingt einen Teil der Labore eines Planeten.
La red se bloquea y pierdes la investigación en reserva.|The network locks up and you lose your stored research.|A rede bloqueia e perdes a investigação em reserva.|Le réseau se bloque et tu perds la recherche en réserve.|Das Netz fällt aus und du verlierst die gespeicherte Forschung.
Un seísmo sepulta parte de las minas de un planeta.|An earthquake buries some of a planet’s mines.|Um sismo soterra parte das minas de um planeta.|Un séisme ensevelit une partie des mines d’une planète.|Ein Beben verschüttet einen Teil der Minen eines Planeten.
La corteza se abre: un planeta pierde habitantes y calma.|The crust splits open: a planet loses inhabitants and stability.|A crosta abre-se: um planeta perde habitantes e estabilidade.|La croûte s’ouvre : une planète perd des habitants et de la stabilité.|Die Kruste bricht auf: Ein Planet verliert Einwohner und Stabilität.
Los simbiontes se rebelan: una plaga diezma un planeta.|The symbionts rebel: a plague decimates a planet.|Os simbiontes rebelam-se: uma praga dizima um planeta.|Les symbiotes se rebellent : un fléau décime une planète.|Die Symbionten rebellieren: Eine Seuche rafft Teile eines Planeten dahin.
Mutaciones y protestas: −10 de estabilidad en todo el imperio durante 6 turnos.|Mutations and protests: −10 stability across the empire for 6 turns.|Mutações e protestos: −10 de estabilidade em todo o império durante 6 turnos.|Mutations et protestations : −10 de stabilité dans tout l’empire pendant 6 tours.|Mutationen und Proteste: −10 Stabilität im ganzen Reich für 6 Runden.
Observatorio profundo|Deep observatory|Observatório profundo|Observatoire profond|Tiefenobservatorium
+15 % ciencia, +3 ciencia base y +40 % sensores en este planeta.|+15% science, +3 base science and +40% sensors on this planet.|+15 % de ciência, +3 de ciência base e +40 % de sensores neste planeta.|+15 % de science, +3 de science de base et +40 % de capteurs sur cette planète.|+15 % Wissenschaft, +3 Grundwissenschaft und +40 % Sensoren auf diesem Planeten.
Refinería térmica|Thermal refinery|Refinaria térmica|Raffinerie thermique|Thermische Raffinerie
+30 % minería en este planeta.|+30% mining on this planet.|+30 % de mineração neste planeta.|+30 % d’extraction sur cette planète.|+30 % Bergbau auf diesem Planeten.
Complejo fabril|Factory complex|Complexo fabril|Complexe industriel|Fabrikkomplex
+35 % fábricas en este planeta.|+35% factories on this planet.|+35 % de fábricas neste planeta.|+35 % d’usines sur cette planète.|+35 % Fabriken auf diesem Planeten.
Bastión subterráneo|Underground bastion|Bastião subterrâneo|Bastion souterrain|Unterirdische Bastion
+50 % guarnición, +20 % defensas y límite, y +5 % estabilidad.|+50% garrison, +20% defences and cap, and +5% stability.|+50 % de guarnição, +20 % de defesas e limite, e +5 % de estabilidade.|+50 % de garnison, +20 % de défenses et de plafond, et +5 % de stabilité.|+50 % Garnison, +20 % Verteidigung und Obergrenze sowie +5 % Stabilität.
Gran mercado|Grand market|Grande mercado|Grand marché|Großer Markt
+60 % valor comercial y +10 % impuestos del planeta.|+60% trade value and +10% taxes on the planet.|+60 % de valor comercial e +10 % de impostos do planeta.|+60 % de valeur commerciale et +10 % d’impôts de la planète.|+60 % Handelswert und +10 % Steuern des Planeten.
Academia planetaria|Planetary academy|Academia planetária|Académie planétaire|Planetare Akademie
+18 % ciencia y +4 % estabilidad en este planeta.|+18% science and +4% stability on this planet.|+18 % de ciência e +4 % de estabilidade neste planeta.|+18 % de science et +4 % de stabilité sur cette planète.|+18 % Wissenschaft und +4 % Stabilität auf diesem Planeten.
Clínica genómica|Genomic clinic|Clínica genómica|Clinique génomique|Genklinik
+35 % crecimiento, +10 % población máx. y +4 % estabilidad.|+35% growth, +10% max. population and +4% stability.|+35 % de crescimento, +10 % de população máx. e +4 % de estabilidade.|+35 % de croissance, +10 % de population max. et +4 % de stabilité.|+35 % Wachstum, +10 % max. Bevölkerung und +4 % Stabilität.
Lanza de fotones|Photon lance|Lança de fotões|Lance à photons|Photonenlanze
+25 % de daño en su ranura y otro +25 % contra Blindaje. Sin puntos débiles.|+25% damage in its slot and another +25% against Armour. No weaknesses.|+25 % de dano na sua ranhura e mais +25 % contra Blindagem. Sem pontos fracos.|+25 % de dégâts dans son emplacement et encore +25 % contre le Blindage. Aucun point faible.|+25 % Schaden in ihrem Steckplatz und weitere +25 % gegen Panzerung. Keine Schwächen.
Cañón de singularidad|Singularity cannon|Canhão de singularidade|Canon à singularité|Singularitätskanone
+70 % de daño en su ranura, sin afinidades. −3 % de velocidad.|+70% damage in its slot, no affinities. −3% speed.|+70 % de dano na sua ranhura, sem afinidades. −3 % de velocidade.|+70 % de dégâts dans son emplacement, sans affinité. −3 % de vitesse.|+70 % Schaden in ihrem Steckplatz, ohne Vorlieben. −3 % Geschwindigkeit.
Escudo de fase|Phase shield|Escudo de fase|Bouclier de phase|Phasenschild
+20 % de casco en su ranura. Resiste el Láser (−15 %) y no teme lo Cinético.|+20% hull in its slot. Resists Lasers (−15%) and has nothing to fear from Kinetics.|+20 % de casco na sua ranhura. Resiste ao Laser (−15 %) e não teme o Cinético.|+20 % de coque dans son emplacement. Résiste au Laser (−15 %) et ne craint pas le Cinétique.|+20 % Rumpf in seinem Steckplatz. Widersteht Lasern (−15 %) und fürchtet keine Kinetik.
+20 % de casco en su ranura. Resiste lo Cinético (−15 %) y la nave repara un 6 % por turno en cualquier lugar.|+20% hull in its slot. Resists Kinetics (−15%) and the ship repairs 6% per turn anywhere.|+20 % de casco na sua ranhura. Resiste ao Cinético (−15 %) e a nave repara 6 % por turno em qualquer lugar.|+20 % de coque dans son emplacement. Résiste au Cinétique (−15 %) et le vaisseau répare 6 % par tour n’importe où.|+20 % Rumpf in ihrem Steckplatz. Widersteht Kinetik (−15 %) und das Schiff repariert überall 6 % pro Runde.
Reactor de helio|Helium reactor|Reator de hélio|Réacteur à hélium|Heliumreaktor
+6 % de daño y +8 % de velocidad.|+6% damage and +8% speed.|+6 % de dano e +8 % de velocidade.|+6 % de dégâts et +8 % de vitesse.|+6 % Schaden und +8 % Geschwindigkeit.
Motor de curvatura|Warp engine|Motor de curvatura|Moteur à distorsion|Krümmungsantrieb
+35 % de velocidad.|+35% speed.|+35 % de velocidade.|+35 % de vitesse.|+35 % Geschwindigkeit.
Casco celular|Cellular hull|Casco celular|Coque cellulaire|Zellulärer Rumpf
+15 % de casco.|+15% hull.|+15 % de casco.|+15 % de coque.|+15 % Rumpf.
Detector de neutrinos|Neutrino detector|Detetor de neutrinos|Détecteur de neutrinos|Neutrinodetektor
+5 de ciencia por turno y por nivel de la estación.|+5 science per turn for each station level.|+5 de ciência por turno e por nível da estação.|+5 de science par tour et par niveau de la station.|+5 Wissenschaft pro Runde je Stationsstufe.
Proyector de escudos|Shield projector|Projetor de escudos|Projecteur de boucliers|Schildprojektor
+60 % de casco de la estación y +30 % de guarnición en su planeta.|+60% station hull and +30% garrison on its planet.|+60 % de casco da estação e +30 % de guarnição no seu planeta.|+60 % de coque de la station et +30 % de garnison sur sa planète.|+60 % Rumpf der Station und +30 % Garnison auf ihrem Planeten.
Doctrina de asalto|Assault doctrine|Doutrina de assalto|Doctrine d’assaut|Angriffsdoktrin
+12 % ataque de naves y tropas|+12% ship and troop attack|+12 % de ataque de naves e tropas|+12 % d’attaque des vaisseaux et des troupes|+12 % Angriff von Schiffen und Truppen
Corredores de salto|Jump corridors|Corredores de salto|Couloirs de saut|Sprungkorridore
+20 % velocidad de tus naves|+20% speed for your ships|+20 % de velocidade das tuas naves|+20 % de vitesse de tes vaisseaux|+20 % Geschwindigkeit deiner Schiffe
Forjas sin descanso|Tireless forges|Forjas sem descanso|Forges sans relâche|Rastlose Schmieden
+20 % fábricas y −8 % coste de naves|+20% factories and −8% ship cost|+20 % de fábricas e −8 % de custo de naves|+20 % d’usines et −8 % de coût des vaisseaux|+20 % Fabriken und −8 % Schiffskosten
Franquicia de tránsito|Transit franchise|Franquia de trânsito|Franchise de transit|Transitlizenz
Archivo común|Common archive|Arquivo comum|Archives communes|Gemeinsames Archiv
+12 % ciencia y +4 % estabilidad|+12% science and +4% stability|+12 % de ciência e +4 % de estabilidade|+12 % de science et +4 % de stabilité|+12 % Wissenschaft und +4 % Stabilität
Coordinación imperial|Imperial coordination|Coordenação imperial|Coordination impériale|Reichskoordination
+30 de capacidad administrativa|+30 administrative capacity|+30 de capacidade administrativa|+30 de capacité administrative|+30 Verwaltungskapazität
−{0} % impuestos|−{0}% taxes|−{0} % de impostos|−{0} % d’impôts|−{0} % Steuern
−{0} cohesión/t|−{0} cohesion/t|−{0} coesão/t|−{0} cohésion/t|−{0} Zusammenhalt/R.
Cruce|Fork|Encruzilhada|Carrefour|Weggabelung
Pioneros|Pioneers|Pioneiros|Pionniers|Pioniere
+15 % crecimiento poblacional|+15% population growth|+15 % de crescimento populacional|+15 % de croissance démographique|+15 % Bevölkerungswachstum
Frontera abierta|Open frontier|Fronteira aberta|Frontière ouverte|Offene Grenze
−20 % coste de colonizadores y +25 % velocidad de naves civiles|−20% coloniser cost and +25% civilian ship speed|−20 % de custo dos colonizadores e +25 % de velocidade das naves civis|−20 % de coût des colonisateurs et +25 % de vitesse des vaisseaux civils|−20 % Kosten für Kolonieschiffe und +25 % Geschwindigkeit ziviler Schiffe
Logística estelar|Stellar logistics|Logística estelar|Logistique stellaire|Sternenlogistik
+15 % velocidad de las naves de guerra|+15% warship speed|+15 % de velocidade das naves de guerra|+15 % de vitesse des vaisseaux de guerre|+15 % Geschwindigkeit der Kriegsschiffe
Flota de choque|Shock fleet|Frota de choque|Flotte de choc|Stoßflotte
+15 % ataque en todas las naves|+15% attack on every ship|+15 % de ataque em todas as naves|+15 % d’attaque sur tous les vaisseaux|+15 % Angriff aller Schiffe
Astilleros bélicos|War shipyards|Estaleiros bélicos|Chantiers de guerre|Kriegswerften
−15 % coste de naves de guerra|−15% warship cost|−15 % de custo das naves de guerra|−15 % de coût des vaisseaux de guerre|−15 % Kosten für Kriegsschiffe
Muralla orbital|Orbital wall|Muralha orbital|Rempart orbital|Orbitalwall
+25 % fuerza y límite de defensas planetarias|+25% planetary defence strength and cap|+25 % de força e limite das defesas planetárias|+25 % de force et de plafond des défenses planétaires|+25 % Stärke und Obergrenze der Planetenverteidigung
Redes de extracción|Extraction networks|Redes de extração|Réseaux d’extraction|Fördernetze
Banca estelar|Stellar banking|Banca estelar|Banque stellaire|Sternenbank
+15 % ingresos por impuestos y fábricas|+15% income from taxes and factories|+15 % de receitas de impostos e fábricas|+15 % de revenus des impôts et des usines|+15 % Einnahmen aus Steuern und Fabriken
Ingeniería avanzada|Advanced engineering|Engenharia avançada|Ingénierie avancée|Fortgeschrittene Technik
−20 % coste de edificios planetarios|−20% planetary building cost|−20 % de custo dos edifícios planetários|−20 % de coût des bâtiments planétaires|−20 % Kosten für Planetengebäude
Red de sensores|Sensor network|Rede de sensores|Réseau de capteurs|Sensornetz
+25 % alcance de sensores y −8 % coste de las tecnologías|+25% sensor range and −8% technology cost|+25 % de alcance dos sensores e −8 % de custo das tecnologias|+25 % de portée des capteurs et −8 % de coût des technologies|+25 % Sensorreichweite und −8 % Technologiekosten
Academias unificadas|Unified academies|Academias unificadas|Académies unifiées|Vereinte Akademien
+15 % investigación|+15% research|+15 % de investigação|+15 % de recherche|+15 % Forschung
Bóvedas del saber|Vaults of knowledge|Cofres do saber|Coffres du savoir|Gewölbe des Wissens
+12 % investigación adicional y +35 % ciencia de anomalías|+12% additional research and +35% science from anomalies|+12 % de investigação adicional e +35 % de ciência das anomalias|+12 % de recherche supplémentaire et +35 % de science des anomalies|+12 % zusätzliche Forschung und +35 % Wissenschaft aus Anomalien
Árbol|Tree|Árvore|Arbre|Baum
Árbol de ciencia|Science tree|Árvore da ciência|Arbre de science|Wissenschaftsbaum
Doctrina naval y hallazgos|Naval doctrine and finds|Doutrina naval e achados|Doctrine navale et trouvailles|Flottendoktrin und Funde
Tu ciencia avanza sola hacia aquí.|Your science advances here on its own.|A tua ciência avança sozinha até aqui.|Ta science avance toute seule jusqu’ici.|Deine Forschung steuert von selbst hierauf zu.
Meta|Goal|Meta|Objectif|Ziel
Dispersión|Sprawl|Dispersão|Dispersion|Ausdehnung
coste|cost|custo|coût|Kosten
Investiga sola lo más útil. Los cruces y las tecnologías peligrosas los sigues eligiendo tú.|Researches the most useful options on its own. You still choose forks and dangerous technologies.|Investiga sozinha o mais útil. As encruzilhadas e as tecnologias perigosas continuas a escolhê-las tu.|Recherche toute seule le plus utile. C’est toujours toi qui choisis aux carrefours et pour les technologies dangereuses.|Erforscht von selbst das Nützlichste. Weggabelungen und gefährliche Technologien entscheidest weiterhin du.
Automática|Automatic|Automática|Automatique|Automatisch
Elige una tecnología|Choose a technology|Escolhe uma tecnologia|Choisis une technologie|Wähle eine Technologie
Rama completada|Branch completed|Ramo concluído|Branche terminée|Zweig abgeschlossen
Abierta|Open|Aberta|Ouverte|Offen
Descubrimientos de esta rama que abren la era|Discoveries in this branch that open the era|Descobertas deste ramo que abrem a era|Découvertes de cette branche qui ouvrent l’ère|Entdeckungen dieses Zweigs, die die Ära öffnen
Camino cerrado|Path closed|Caminho fechado|Voie fermée|Weg versperrt
Camino cerrado: elegiste el otro lado del cruce.|Path closed: you chose the other side of the fork.|Caminho fechado: escolheste o outro lado da encruzilhada.|Voie fermée : tu as choisi l’autre côté du carrefour.|Weg versperrt: Du hast die andere Seite der Gabelung gewählt.
Investigando|Researching|A investigar|Recherche en cours|Wird erforscht
Investigar|Research|Investigar|Rechercher|Erforschen
Cambiar a esta|Switch to this one|Mudar para esta|Passer à celle-ci|Zu dieser wechseln
Elegir este camino|Choose this path|Escolher este caminho|Choisir cette voie|Diesen Weg wählen
Quitar la meta|Clear goal|Retirar a meta|Retirer l’objectif|Ziel aufheben
Investigar hasta aquí|Research up to here|Investigar até aqui|Rechercher jusqu’ici|Bis hierher erforschen
tecnologías|technologies|tecnologias|technologies|Technologien
El camino decide por ti:|The path decides for you:|O caminho decide por ti:|Ce chemin décide pour toi :|Dieser Weg entscheidet für dich:
Riesgo|Risk|Risco|Risque|Risiko
−2 de estabilidad y un 1,5 % por turno de accidente:|−2 stability and a 1.5% chance per turn of an accident:|−2 de estabilidade e 1,5 % por turno de acidente:|−2 de stabilité et 1,5 % de risque d’accident par tour :|−2 Stabilität und 1,5 % Unfallrisiko pro Runde:
Si la eliges, se cierra|If you choose it, this closes|Se a escolheres, fecha-se|Si tu la choisis, ceci se ferme|Wenn du sie wählst, schließt sich
o bien|or|ou então|ou bien|oder
{0} descubrimientos en la rama|{0} discoveries in the branch|{0} descobertas no ramo|{0} découvertes dans la branche|{0} Entdeckungen im Zweig
Abre|Opens|Abre|Ouvre|Öffnet
capacidad administrativa|administrative capacity|capacidade administrativa|capacité administrative|Verwaltungskapazität
Accidente de {0} en {1}: {2}|{0} accident on {1}: {2}|Acidente de {0} em {1}: {2}|Accident de {0} sur {1} : {2}|Unfall bei {0} auf {1}: {2}
Accidente de {0}: {1}|{0} accident: {1}|Acidente de {0}: {1}|Accident de {0} : {1}|Unfall bei {0}: {1}
Fotones|Photons|Fotões|Photons|Photonen
Singular.|Singular.|Singular.|Singular.|Singular.
Fase|Phase|Fase|Phase|Phase
Regener.|Regen.|Regener.|Régén.|Regener.
Reactor|Reactor|Reator|Réacteur|Reaktor
Curvatura|Warp|Curvatura|Distorsion|Krümmung
Celdas|Cells|Células|Cellules|Zellen
Abre la ciencia en la barra superior y elige una tecnología abierta en cada rama. Las tres investigan a la vez. Si quieres llegar a una lejana, púlsala y elige «Investigar hasta aquí».|Open science in the top bar and choose an open technology in each branch. All three research at once. To reach a distant one, click it and choose “Research up to here”.|Abre a ciência na barra superior e escolhe uma tecnologia aberta em cada ramo. As três investigam ao mesmo tempo. Para chegar a uma distante, carrega nela e escolhe «Investigar até aqui».|Ouvre la science dans la barre du haut et choisis une technologie ouverte dans chaque branche. Les trois avancent en même temps. Pour en atteindre une lointaine, clique dessus et choisis « Rechercher jusqu’ici ».|Öffne die Wissenschaft in der oberen Leiste und wähle in jedem Zweig eine offene Technologie. Alle drei forschen gleichzeitig. Für eine weit entfernte klicke sie an und wähle „Bis hierher erforschen“.
impuestos|taxes|impostos|impôts|Steuern
Titán|Titan|Titã|Titan|Titan
Viltrumitas|Viltrumites|Viltrumitas|Viltrumites|Viltrumiten
Aplasta coberturas, escudos y mandos. Lento.|Crushes cover, shields and command posts. Slow.|Esmaga coberturas, escudos e comandos. Lento.|Écrase couverts, boucliers et postes de commandement. Lent.|Zermalmt Deckungen, Schilde und Kommandoposten. Langsam.
Vuelan sobre todo y nadie les devuelve el golpe. No toman objetivos.|They fly over everything and nobody strikes back. They cannot take objectives.|Voam sobre tudo e ninguém lhes devolve o golpe. Não tomam objetivos.|Ils survolent tout et nul ne leur rend les coups. Ils ne prennent pas d’objectifs.|Sie fliegen über alles hinweg und niemand schlägt zurück. Sie nehmen keine Ziele ein.
Los Titanes guardan este mundo|The Titans guard this world|Os Titãs guardam este mundo|Les Titans gardent ce monde|Die Titanen bewachen diese Welt
Los Viltrumitas guardan este mundo|The Viltrumites guard this world|Os Viltrumitas guardam este mundo|Les Viltrumites gardent ce monde|Die Viltrumiten bewachen diese Welt
+40 % de guarnición. En tierra tendrás que derribarlos.|+40% garrison. You will have to bring them down on the ground.|+40 % de guarnição. Em terra terás de os derrubar.|+40 % de garnison. Au sol, il faudra les abattre.|+40 % Garnison. Am Boden musst du sie zu Fall bringen.
Si cae en tierra, la pierdes. Si ganas, vuelve a la órbita.|If it falls on the ground, you lose it. If you win, it returns to orbit.|Se cair em terra, perde-la. Se ganhares, volta à órbita.|Si elle tombe au sol, tu la perds. Si tu gagnes, elle retourne en orbite.|Fällt sie am Boden, verlierst du sie. Siegst du, kehrt sie in den Orbit zurück.
Demasiado dañada para bajar|Too damaged to land|Demasiado danificada para descer|Trop endommagée pour descendre|Zu beschädigt zum Landen
Baja con tus tropas|Lands with your troops|Desce com as tuas tropas|Descend avec tes troupes|Landet mit deinen Truppen
Se queda en órbita|Stays in orbit|Fica em órbita|Reste en orbite|Bleibt im Orbit
{0} cae en combate en {1}.|{0} falls in combat on {1}.|{0} cai em combate em {1}.|{0} tombe au combat sur {1}.|{0} fällt im Kampf auf {1}.
Pierdes {0} en {1}.|You lose {0} on {1}.|Perdes {0} em {1}.|Tu perds {0} sur {1}.|Du verlierst {0} auf {1}.
Derrotas a los Titanes que guardaban {0}.|You defeat the Titans guarding {0}.|Derrotas os Titãs que guardavam {0}.|Tu vaincs les Titans qui gardaient {0}.|Du besiegst die Titanen, die {0} bewachten.
Derrotas a los Viltrumitas que guardaban {0}.|You defeat the Viltrumites guarding {0}.|Derrotas os Viltrumitas que guardavam {0}.|Tu vaincs les Viltrumites qui gardaient {0}.|Du besiegst die Viltrumiten, die {0} bewachten.
Derrotas a los Titanes en {0}.|You defeat the Titans on {0}.|Derrotas os Titãs em {0}.|Tu vaincs les Titans sur {0}.|Du besiegst die Titanen auf {0}.
Derrotas a los Viltrumitas en {0}.|You defeat the Viltrumites on {0}.|Derrotas os Viltrumitas em {0}.|Tu vaincs les Viltrumites sur {0}.|Du besiegst die Viltrumiten auf {0}.
Los Titanes despiertan al servicio de {0} y guardan {1}.|The Titans awaken in the service of {0} and guard {1}.|Os Titãs despertam ao serviço de {0} e guardam {1}.|Les Titans s’éveillent au service de {0} et gardent {1}.|Die Titanen erwachen im Dienst von {0} und bewachen {1}.
Los Viltrumitas pactan con {0} y guardan {1}.|The Viltrumites make a pact with {0} and guard {1}.|Os Viltrumitas fazem um pacto com {0} e guardam {1}.|Les Viltrumites pactisent avec {0} et gardent {1}.|Die Viltrumiten verbünden sich mit {0} und bewachen {1}.
{0} ahora controla {1}, que tiene filiales en tus sistemas.|{0} now controls {1}, which has branches in your systems.|{0} agora controla {1}, que tem filiais nos teus sistemas.|{0} contrôle désormais {1}, qui a des filiales dans tes systèmes.|{0} kontrolliert jetzt {1}, die Filialen in deinen Systemen hat.
{0} ahora controlan {1}, que tiene filiales en tus sistemas.|{0} now control {1}, which has branches in your systems.|{0} agora controlam {1}, que tem filiais nos teus sistemas.|{0} contrôlent désormais {1}, qui a des filiales dans tes systèmes.|{0} kontrollieren jetzt {1}, die Filialen in deinen Systemen hat.
Nacionalizas la filial de {0} en {1}. {2}|You nationalise the {0} branch in {1}. {2}|Nacionalizas a filial de {0} em {1}. {2}|Tu nationalises la filiale de {0} à {1}. {2}|Du verstaatlichst die Filiale von {0} in {1}. {2}
{0}: 1 nave perdida.|{0}: 1 ship lost.|{0}: 1 nave perdida.|{0} : 1 vaisseau perdu.|{0}: 1 Schiff verloren.
Eliges {0} y se cierra el camino de {1}.|You choose {0} and the path of {1} closes.|Escolhes {0} e fecha-se o caminho de {1}.|Tu choisis {0} et la voie de {1} se ferme.|Du wählst {0}, und der Weg zu {1} schließt sich.
Nuevo diseño de nave disponible: {0}.|New ship design available: {0}.|Novo desenho de nave disponível: {0}.|Nouveau modèle de vaisseau disponible : {0}.|Neuer Schiffsentwurf verfügbar: {0}.
Completas la rama de {0}.|You complete the {0} branch.|Completas o ramo de {0}.|Tu achèves la branche {0}.|Du schließt den Zweig {0} ab.
Erradicas {0} de {1}. La población lo vive como una pérdida.|You eradicate {0} from {1}. The population feels it as a loss.|Erradicas {0} de {1}. A população sente-o como uma perda.|Tu éradiques {0} de {1}. La population le vit comme une perte.|Du rottest {0} auf {1} aus. Die Bevölkerung empfindet es als Verlust.
{0} despejado en {1}: {2}.|{0} cleared on {1}: {2}.|{0} removido em {1}: {2}.|{0} dégagé sur {1} : {2}.|{0} auf {1} geräumt: {2}.
Estudio de {0} en {1} completado: +{2} ciencia. Ya puedes aprovecharla.|Study of {0} on {1} completed: +{2} science. You can now make use of it.|Estudo de {0} em {1} concluído: +{2} ciência. Já podes aproveitá-la.|Étude de {0} sur {1} terminée : +{2} science. Tu peux maintenant l’exploiter.|Erforschung von {0} auf {1} abgeschlossen: +{2} Forschung. Du kannst sie jetzt nutzen.
Los {0} se han integrado en {1}: +35k población y +10 % crecimiento.|The {0} have joined {1}: +35k population and +10% growth.|Os {0} integraram-se em {1}: +35k população e +10 % crescimento.|Les {0} se sont intégrés à {1} : +35k population et +10 % croissance.|Die {0} haben sich auf {1} eingegliedert: +35k Bevölkerung und +10 % Wachstum.
{0} se convierte en un {1}.|{0} becomes a {1}.|{0} torna-se um {1}.|{0} devient un {1}.|{0} wird zu: {1}.
Conquistas {0}, que era de {1}.|You conquer {0}, which belonged to {1}.|Conquistas {0}, que era de {1}.|Tu conquiers {0}, qui appartenait à {1}.|Du eroberst {0} von {1}.
Conquistas {0}.|You conquer {0}.|Conquistas {0}.|Tu conquiers {0}.|Du eroberst {0}.
{0} conquista {1}, que era de {2}.|{0} conquers {1}, which belonged to {2}.|{0} conquista {1}, que era de {2}.|{0} conquiert {1}, qui appartenait à {2}.|{0} erobert {1} von {2}.
{0} conquistan {1}, que era de {2}.|{0} conquer {1}, which belonged to {2}.|{0} conquistam {1}, que era de {2}.|{0} conquièrent {1}, qui appartenait à {2}.|{0} erobern {1} von {2}.
Tus tropas desembarcan en {0}: fuerza {1} contra una guarnición de {2} ({3}).|Your troops land on {0}: strength {1} against a garrison of {2} ({3}).|As tuas tropas desembarcam em {0}: força {1} contra uma guarnição de {2} ({3}).|Tes troupes débarquent sur {0} : force {1} contre une garnison de {2} ({3}).|Deine Truppen landen auf {0}: Stärke {1} gegen eine Garnison von {2} ({3}).
¡{0} desembarca tropas en {1}! Fuerza {2} contra tu guarnición de {3}.|{0} lands troops on {1}! Strength {2} against your garrison of {3}.|{0} desembarca tropas em {1}! Força {2} contra a tua guarnição de {3}.|{0} débarque des troupes sur {1} ! Force {2} contre ta garnison de {3}.|{0} landet Truppen auf {1}! Stärke {2} gegen deine Garnison von {3}.
¡{0} desembarcan tropas en {1}! Fuerza {2} contra tu guarnición de {3}.|{0} land troops on {1}! Strength {2} against your garrison of {3}.|{0} desembarcam tropas em {1}! Força {2} contra a tua guarnição de {3}.|{0} débarquent des troupes sur {1} ! Force {2} contre ta garnison de {3}.|{0} landen Truppen auf {1}! Stärke {2} gegen deine Garnison von {3}.
{0} desembarca tropas en {1}.|{0} lands troops on {1}.|{0} desembarca tropas em {1}.|{0} débarque des troupes sur {1}.|{0} landet Truppen auf {1}.
{0} desembarcan tropas en {1}.|{0} land troops on {1}.|{0} desembarcam tropas em {1}.|{0} débarquent des troupes sur {1}.|{0} landen Truppen auf {1}.
{0} transportes refuerzan la guarnición de {1} ({2}).|{0} transports reinforce the garrison of {1} ({2}).|{0} transportes reforçam a guarnição de {1} ({2}).|{0} transports renforcent la garnison de {1} ({2}).|{0} Transporter verstärken die Garnison von {1} ({2}).
Un transporte refuerza la guarnición de {0} ({1}).|A transport reinforces the garrison of {0} ({1}).|Um transporte reforça a guarnição de {0} ({1}).|Un transport renforce la garnison de {0} ({1}).|Ein Transporter verstärkt die Garnison von {0} ({1}).
¡{0} es tuyo! La guarnición se rinde tras 1 turno de combate terrestre.|{0} is yours! The garrison surrenders after 1 turn of ground combat.|{0} é teu! A guarnição rende-se após 1 turno de combate terrestre.|{0} est à toi ! La garnison se rend après 1 tour de combat au sol.|{0} gehört dir! Die Garnison ergibt sich nach 1 Runde Bodenkampf.
¡{0} es tuyo! La guarnición se rinde tras {1} turnos de combate terrestre.|{0} is yours! The garrison surrenders after {1} turns of ground combat.|{0} é teu! A guarnição rende-se após {1} turnos de combate terrestre.|{0} est à toi ! La garnison se rend après {1} tours de combat au sol.|{0} gehört dir! Die Garnison ergibt sich nach {1} Runden Bodenkampf.
La invasión de {0} fracasa: tus tropas han sido aniquiladas. Guarnición restante: {1}.|The invasion of {0} fails: your troops have been wiped out. Remaining garrison: {1}.|A invasão de {0} fracassa: as tuas tropas foram aniquiladas. Guarnição restante: {1}.|L’invasion de {0} échoue : tes troupes ont été anéanties. Garnison restante : {1}.|Die Invasion von {0} scheitert: Deine Truppen wurden vernichtet. Verbleibende Garnison: {1}.
Fracasa tu invasión de {0}.|Your invasion of {0} fails.|A tua invasão de {0} fracassa.|Ton invasion de {0} échoue.|Deine Invasion von {0} scheitert.
¡Rechazas la invasión de {0} en {1}!|You repel the invasion on {1}! Attacker: {0}.|Repeles a invasão em {1}! Atacante: {0}.|Tu repousses l’invasion sur {1} ! Assaillant : {0}.|Du wehrst die Invasion auf {1} ab! Angreifer: {0}.
Rechazas la invasión de {0}.|You repel the invasion of {0}.|Repeles a invasão de {0}.|Tu repousses l’invasion de {0}.|Du wehrst die Invasion von {0} ab.
Cesan los combates en {0}: las tropas invasoras se retiran.|Fighting ends on {0}: the invading troops withdraw.|Cessam os combates em {0}: as tropas invasoras retiram-se.|Les combats cessent sur {0} : les envahisseurs se retirent.|Die Kämpfe auf {0} enden: Die Invasionstruppen ziehen ab.
Combate terrestre en {0}: tus tropas {1} · guarnición {2}.|Ground combat on {0}: your troops {1} · garrison {2}.|Combate terrestre em {0}: as tuas tropas {1} · guarnição {2}.|Combat au sol sur {0} : tes troupes {1} · garnison {2}.|Bodenkampf auf {0}: deine Truppen {1} · Garnison {2}.
Combate terrestre en {0}: invasores {1} · guarnición {2}.|Ground combat on {0}: invaders {1} · garrison {2}.|Combate terrestre em {0}: invasores {1} · guarnição {2}.|Combat au sol sur {0} : envahisseurs {1} · garnison {2}.|Bodenkampf auf {0}: Invasoren {1} · Garnison {2}.
Escenario «Galaxia en guerra»: todos los imperios están en guerra total desde el turno 1.|Scenario “Galaxy at War”: every empire is at total war from turn 1.|Cenário «Galáxia em guerra»: todos os impérios estão em guerra total desde o turno 1.|Scénario « Galaxie en guerre » : tous les empires sont en guerre totale dès le tour 1.|Szenario „Galaxie im Krieg“: Alle Imperien sind ab Runde 1 im totalen Krieg.
Escenario «Último bastión»: prepara tus flotas, la Crisis Galáctica llegará en el turno 12.|Scenario “Last Bastion”: ready your fleets, the Galactic Crisis arrives on turn 12.|Cenário «Último bastião»: prepara as tuas frotas, a Crise Galáctica chegará no turno 12.|Scénario « Dernier bastion » : prépare tes flottes, la Crise galactique arrivera au tour 12.|Szenario „Letzte Bastion“: Mach deine Flotten bereit, die Galaktische Krise kommt in Runde 12.
Nace {0}. Tu mundo natal es {1}. Explora, investiga y coloniza para crecer.|{0} is born. Your homeworld is {1}. Explore, research and colonise to grow.|Nasce {0}. O teu mundo natal é {1}. Explora, investiga e coloniza para crescer.|Naissance : {0}. Ton monde d’origine est {1}. Explore, recherche et colonise pour grandir.|Neu gegründet: {0}. Deine Heimatwelt ist {1}. Erkunde, forsche und besiedle, um zu wachsen.
Nacen {0}. Tu mundo natal es {1}. Explora, investiga y coloniza para crecer.|{0} are born. Your homeworld is {1}. Explore, research and colonise to grow.|Nascem {0}. O teu mundo natal é {1}. Explora, investiga e coloniza para crescer.|Naissance : {0}. Ton monde d’origine est {1}. Explore, recherche et colonise pour grandir.|Neu gegründet: {0}. Deine Heimatwelt ist {1}. Erkunde, forsche und besiedle, um zu wachsen.
No puedes colonizar {0}: el sistema {1} pertenece a {2}.|You cannot colonise {0}: the {1} system belongs to {2}.|Não podes colonizar {0}: o sistema {1} pertence a {2}.|Tu ne peux pas coloniser {0} : le système {1} appartient à {2}.|Du kannst {0} nicht besiedeln: Das System {1} gehört {2}.
Has fundado una colonia en {0} (habitabilidad {1} %).|You have founded a colony on {0} (habitability {1}%).|Fundaste uma colónia em {0} (habitabilidade {1} %).|Tu as fondé une colonie sur {0} (habitabilité {1} %).|Du hast auf {0} eine Kolonie gegründet (Bewohnbarkeit {1} %).
{0} ha terminado la exploración automática.|{0} has finished automatic exploration.|{0} terminou a exploração automática.|{0} a terminé l’exploration automatique.|{0} hat die automatische Erkundung beendet.
{0} detiene la exploración automática: sin planetas alcanzables.|{0} stops automatic exploration: no reachable planets.|{0} para a exploração automática: sem planetas alcançáveis.|{0} arrête l’exploration automatique : aucune planète accessible.|{0} stoppt die automatische Erkundung: keine erreichbaren Planeten.
{0} detiene la colonización automática: ningún planeta propio tiene población suficiente (≥45k).|{0} stops automatic colonisation: none of your planets has enough population (≥45k).|{0} para a colonização automática: nenhum planeta teu tem população suficiente (≥45k).|{0} arrête la colonisation automatique : aucune de tes planètes n’a assez de population (≥45k).|{0} stoppt die automatische Besiedlung: Keiner deiner Planeten hat genug Bevölkerung (≥45k).
{0} detiene la colonización automática: no hay mundos habitables libres conocidos.|{0} stops automatic colonisation: no known free habitable worlds.|{0} para a colonização automática: não há mundos habitáveis livres conhecidos.|{0} arrête la colonisation automatique : aucun monde habitable libre connu.|{0} stoppt die automatische Besiedlung: keine freien bewohnbaren Welten bekannt.
{0} cancela su ruta comercial: uno de los planetas ya no es tuyo.|{0} cancels its trade route: one of the planets is no longer yours.|{0} cancela a sua rota comercial: um dos planetas já não é teu.|{0} annule sa route commerciale : l’une des planètes n’est plus à toi.|{0} bricht die Handelsroute ab: Einer der Planeten gehört dir nicht mehr.
Escáneres descubren un mundo habitable en {0} ({1}, {2} %).|Scanners find a habitable world at {0} ({1}, {2}%).|Os scanners descobrem um mundo habitável em {0} ({1}, {2} %).|Les scanners découvrent un monde habitable : {0} ({1}, {2} %).|Scanner entdecken eine bewohnbare Welt: {0} ({1}, {2} %).
Primer contacto con {0}.|First contact: {0}.|Primeiro contacto: {0}.|Premier contact : {0}.|Erstkontakt: {0}.
¡{0} está bajo asedio! Su producción cae a la mitad y sus defensas se desgastan hasta que lo liberes.|{0} is under siege! Its output is halved and its defences wear down until you free it.|{0} está sob cerco! A sua produção cai para metade e as defesas desgastam-se até o libertares.|{0} est assiégée ! Sa production est divisée par deux et ses défenses s’usent jusqu’à ce que tu la libères.|{0} wird belagert! Die Produktion halbiert sich und die Verteidigung schwindet, bis du es befreist.
Terraformación completada en {0}: {1}° ({2}).|Terraforming completed on {0}: {1}° ({2}).|Terraformação concluída em {0}: {1}° ({2}).|Terraformation terminée sur {0} : {1}° ({2}).|Terraforming auf {0} abgeschlossen: {1}° ({2}).
¡Excavación en {0} descubre una Reliquia: {1}!|The dig on {0} uncovers a Relic: {1}!|A escavação em {0} descobre uma Relíquia: {1}!|Les fouilles sur {0} révèlent une relique : {1} !|Die Ausgrabung auf {0} fördert ein Relikt zutage: {1}!
Hallazgo arqueológico en {0}: {1}.|Archaeological find on {0}: {1}.|Achado arqueológico em {0}: {1}.|Découverte archéologique sur {0} : {1}.|Archäologischer Fund auf {0}: {1}.
¡Tecnología rara descubierta en {0}: {1} ({2})!|Rare technology discovered on {0}: {1} ({2})!|Tecnologia rara descoberta em {0}: {1} ({2})!|Technologie rare découverte sur {0} : {1} ({2}) !|Seltene Technologie auf {0} entdeckt: {1} ({2})!
Excavación en {0} completada: +220 cr y +100 ciencia.|Dig on {0} completed: +220 cr and +100 science.|Escavação em {0} concluída: +220 cr e +100 ciência.|Fouilles sur {0} terminées : +220 cr et +100 science.|Ausgrabung auf {0} abgeschlossen: +220 Cr und +100 Forschung.
¡Megaproyecto completado en {0}: {1}!|Megaproject completed on {0}: {1}!|Megaprojeto concluído em {0}: {1}!|Mégaprojet achevé sur {0} : {1} !|Megaprojekt auf {0} vollendet: {1}!
Completas el megaproyecto {0} en {1}.|You complete the {0} megaproject on {1}.|Completas o megaprojeto {0} em {1}.|Tu achèves le mégaprojet {0} sur {1}.|Du vollendest das Megaprojekt {0} auf {1}.
Disturbios por baja estabilidad en {0}: baja la población y las defensas.|Unrest from low stability on {0}: population and defences drop.|Distúrbios por baixa estabilidade em {0}: a população e as defesas descem.|Troubles dus à une faible stabilité sur {0} : la population et les défenses baissent.|Unruhen wegen geringer Stabilität auf {0}: Bevölkerung und Verteidigung sinken.
{0} ha quedado deshabitado.|{0} is now uninhabited.|{0} ficou desabitado.|{0} n’est plus habitée.|{0} ist nun unbewohnt.
{0} cruza el agujero de gusano hacia {1}.|{0} crosses the wormhole to {1}.|{0} atravessa o buraco de minhoca para {1}.|{0} traverse le trou de ver vers {1}.|{0} durchquert das Wurmloch nach {1}.
{0} es interceptada en {1}: naves hostiles cierran el paso y la obligan a combatir en {2}.|{0} is intercepted in {1}: hostile ships block the way and force it to fight at {2}.|{0} é intercetada em {1}: naves hostis fecham a passagem e obrigam-na a combater em {2}.|{0} est interceptée à {1} : des vaisseaux hostiles barrent la route et la forcent à combattre à {2}.|{0} wird in {1} abgefangen: Feindliche Schiffe versperren den Weg und zwingen zum Kampf bei {2}.
{0} no encuentra paso hacia {1} y se detiene en {2}.|{0} finds no way to {1} and stops in {2}.|{0} não encontra passagem para {1} e para em {2}.|{0} ne trouve pas de passage vers {1} et s’arrête à {2}.|{0} findet keinen Weg nach {1} und hält in {2}.
{0} naves evasivas se retiran de {1} ante un enemigo superior.|{0} evasive ships withdraw from {1} before a stronger enemy.|{0} naves evasivas retiram-se de {1} perante um inimigo superior.|{0} vaisseaux évasifs se retirent de {1} face à un ennemi supérieur.|{0} ausweichende Schiffe ziehen sich vor einem überlegenen Feind von {1} zurück.
{0} se retira de {1} ante un enemigo superior.|{0} withdraws from {1} before a stronger enemy.|{0} retira-se de {1} perante um inimigo superior.|{0} se retire de {1} face à un ennemi supérieur.|{0} zieht sich vor einem überlegenen Feind von {1} zurück.
El almirante {0} cae con {1} en {2}.|Admiral {0} falls with {1} at {2}.|O almirante {0} cai com {1} em {2}.|L’amiral {0} tombe avec {1} à {2}.|Admiral {0} fällt mit {1} bei {2}.
Muere el almirante {0} en {1}.|Admiral {0} dies at {1}.|Morre o almirante {0} em {1}.|L’amiral {0} meurt à {1}.|Admiral {0} stirbt bei {1}.
{0} asciende a {1}.|{0} is promoted to {1}.|{0} é promovida a {1}.|{0} passe au rang : {1}.|{0} steigt auf: {1}.
Convoy {0} destruido en {1}: saquean {2} de mineral.|Convoy {0} destroyed at {1}: {2} minerals plundered.|Comboio {0} destruído em {1}: saqueiam {2} de minério.|Convoi {0} détruit à {1} : {2} de minerai pillés.|Konvoi {0} bei {1} zerstört: {2} Erz geplündert.
Saqueas {0} de mineral del carguero {1} en {2}.|You plunder {0} minerals from the freighter {1} at {2}.|Saqueias {0} de minério do cargueiro {1} em {2}.|Tu pilles {0} de minerai du cargo {1} à {2}.|Du plünderst {0} Erz vom Frachter {1} bei {2}.
Destruyes el Nexo de la Crisis en {0} y salvas la galaxia.|You destroy the Crisis Nexus at {0} and save the galaxy.|Destróis o Nexo da Crise em {0} e salvas a galáxia.|Tu détruis le Nexus de la Crise à {0} et sauves la galaxie.|Du zerstörst den Krisennexus bei {0} und rettest die Galaxie.
¡VICTORIA SOBRE LA CRISIS! Destruyes el Nexo en {0}: +800 cr, +300 ciencia, +250 cohesión y Reliquia «Núcleo de la Crisis».|VICTORY OVER THE CRISIS! You destroy the Nexus at {0}: +800 cr, +300 science, +250 cohesion and the Relic “Crisis Core”.|VITÓRIA SOBRE A CRISE! Destróis o Nexo em {0}: +800 cr, +300 ciência, +250 coesão e a Relíquia «Núcleo da Crise».|VICTOIRE SUR LA CRISE ! Tu détruis le Nexus à {0} : +800 cr, +300 science, +250 cohésion et la relique « Noyau de la Crise ».|SIEG ÜBER DIE KRISE! Du zerstörst den Nexus bei {0}: +800 Cr, +300 Forschung, +250 Zusammenhalt und das Relikt „Krisenkern“.
{0} destruye el Nexo de la Crisis en {1}.|{0} destroys the Crisis Nexus at {1}.|{0} destrói o Nexo da Crise em {1}.|{0} détruit le Nexus de la Crise à {1}.|{0} zerstört den Krisennexus bei {1}.
{0} destruyen el Nexo de la Crisis en {1}.|{0} destroy the Crisis Nexus at {1}.|{0} destroem o Nexo da Crise em {1}.|{0} détruisent le Nexus de la Crise à {1}.|{0} zerstören den Krisennexus bei {1}.
El Nexo de la Crisis ha caído en {0}. La galaxia respira de nuevo.|The Crisis Nexus has fallen at {0}. The galaxy breathes again.|O Nexo da Crise caiu em {0}. A galáxia volta a respirar.|Le Nexus de la Crise est tombé à {0}. La galaxie respire à nouveau.|Der Krisennexus bei {0} ist gefallen. Die Galaxie atmet auf.
Destruyes la base pirata de {0}.|You destroy the pirate base at {0}.|Destróis a base pirata de {0}.|Tu détruis la base pirate de {0}.|Du zerstörst die Piratenbasis bei {0}.
¡Base pirata destruida en {0}! Botín: +400 cr y +100 de investigación.|Pirate base destroyed at {0}! Loot: +400 cr and +100 research.|Base pirata destruída em {0}! Saque: +400 cr e +100 de investigação.|Base pirate détruite à {0} ! Butin : +400 cr et +100 de recherche.|Piratenbasis bei {0} zerstört! Beute: +400 Cr und +100 Forschung.
{0} destruye la base pirata en {1}.|{0} destroys the pirate base at {1}.|{0} destrói a base pirata em {1}.|{0} détruit la base pirate à {1}.|{0} zerstört die Piratenbasis bei {1}.
{0} destruyen la base pirata en {1}.|{0} destroy the pirate base at {1}.|{0} destroem a base pirata em {1}.|{0} détruisent la base pirate à {1}.|{0} zerstören die Piratenbasis bei {1}.
Abates un Leviatán del vacío en {0}.|You slay a void Leviathan at {0}.|Abates um Leviatã do vazio em {0}.|Tu abats un Léviathan du vide à {0}.|Du erlegst einen Leeren-Leviathan bei {0}.
¡Leviatán abatido en {0}! Botín: +300 cr y +140 de investigación.|Leviathan slain at {0}! Loot: +300 cr and +140 research.|Leviatã abatido em {0}! Saque: +300 cr e +140 de investigação.|Léviathan abattu à {0} ! Butin : +300 cr et +140 de recherche.|Leviathan bei {0} erlegt! Beute: +300 Cr und +140 Forschung.
{0} abate un Leviatán en {1}.|{0} slays a Leviathan at {1}.|{0} abate um Leviatã em {1}.|{0} abat un Léviathan à {1}.|{0} erlegt einen Leviathan bei {1}.
{0} abaten un Leviatán en {1}.|{0} slay a Leviathan at {1}.|{0} abatem um Leviatã em {1}.|{0} abattent un Léviathan à {1}.|{0} erlegen einen Leviathan bei {1}.
La Crisis Galáctica arrasa {0} (era de {1}).|The Galactic Crisis razes {0} (it belonged to {1}).|A Crise Galáctica arrasa {0} (era de {1}).|La Crise galactique rase {0} (appartenait à {1}).|Die Galaktische Krise verwüstet {0} (gehörte {1}).
La Crisis Galáctica arrasa {0}.|The Galactic Crisis razes {0}.|A Crise Galáctica arrasa {0}.|La Crise galactique rase {0}.|Die Galaktische Krise verwüstet {0}.
¡La Crisis Galáctica ha purgado {0}!|The Galactic Crisis has purged {0}!|A Crise Galáctica purgou {0}!|La Crise galactique a purgé {0} !|Die Galaktische Krise hat {0} ausgelöscht!
Las defensas orbitales de {0} han caído. Para conquistarlo, lleva transportes de tropas y ordena el desembarco desde el panel del planeta (guarnición {1}: necesitas unos {2}).|The orbital defences of {0} have fallen. To conquer it, bring troop transports and order the landing from the planet panel (garrison {1}: you need about {2}).|As defesas orbitais de {0} caíram. Para o conquistar, leva transportes de tropas e ordena o desembarque no painel do planeta (guarnição {1}: precisas de uns {2}).|Les défenses orbitales de {0} sont tombées. Pour la conquérir, amène des transports de troupes et ordonne le débarquement depuis le panneau de la planète (garnison {1} : il t’en faut environ {2}).|Die Orbitalverteidigung von {0} ist gefallen. Um es zu erobern, bring Truppentransporter und befiehl die Landung im Planetenfenster (Garnison {1}: Du brauchst etwa {2}).
Batalla en {0}: pierdes {1} nave(s) y destruyes {2}.|Battle at {0}: you lose {1} ship(s) and destroy {2}.|Batalha em {0}: perdes {1} nave(s) e destróis {2}.|Bataille à {0} : tu perds {1} vaisseau(x) et en détruis {2}.|Schlacht bei {0}: Du verlierst {1} Schiff(e) und zerstörst {2}.
Combate entre rivales en {0}.|Rivals clash at {0}.|Combate entre rivais em {0}.|Combat entre rivaux à {0}.|Rivalen kämpfen bei {0}.
Al montar la estación en el {0} de {1} recuperas +60 de mineral y +60 de ciencia.|While building the station you salvage +60 minerals and +60 science ({0}, {1}).|Ao montar a estação recuperas +60 de minério e +60 de ciência ({0}, {1}).|En montant la station, tu récupères +60 de minerai et +60 de science ({0}, {1}).|Beim Bau der Station birgst du +60 Erz und +60 Forschung ({0}, {1}).
Tomas la estación de extracción del {0} de {1}.|You take the extraction station in {1} ({0}).|Tomas a estação de extração em {1} ({0}).|Tu prends la station d’extraction de {1} ({0}).|Du übernimmst die Förderstation in {1} ({0}).
{0} toma la estación de extracción del {1} de {2}.|{0} takes the extraction station in {2} ({1}).|{0} toma a estação de extração em {2} ({1}).|{0} prend la station d’extraction de {2} ({1}).|{0} übernimmt die Förderstation in {2} ({1}).
{0} toman la estación de extracción del {1} de {2}.|{0} take the extraction station in {2} ({1}).|{0} tomam a estação de extração em {2} ({1}).|{0} prennent la station d’extraction de {2} ({1}).|{0} übernehmen die Förderstation in {2} ({1}).
Ruta comercial de {0} cortada: hay naves hostiles en el camino.|Trade route of {0} cut: hostile ships are in the way.|Rota comercial de {0} cortada: há naves hostis no caminho.|Route commerciale de {0} coupée : des vaisseaux hostiles barrent la route.|Handelsroute von {0} unterbrochen: Feindliche Schiffe sind im Weg.
No tienes créditos para pagar el mantenimiento de la flota ({0} cr): tus naves se deterioran.|You have no credits to pay fleet upkeep ({0} cr): your ships are deteriorating.|Não tens créditos para pagar a manutenção da frota ({0} cr): as tuas naves deterioram-se.|Tu n’as pas de crédits pour l’entretien de la flotte ({0} cr) : tes vaisseaux se dégradent.|Dir fehlen Credits für den Flottenunterhalt ({0} Cr): Deine Schiffe verfallen.
{0} sale del astillero de {1} (cola).|{0} leaves the shipyard of {1} (queue).|{0} sai do estaleiro de {1} (fila).|{0} sort du chantier de {1} (file).|{0} verlässt die Werft von {1} (Warteschlange).
Cohesión agotada: tus edictos activos se han suspendido.|Cohesion depleted: your active edicts have been suspended.|Coesão esgotada: os teus éditos ativos foram suspensos.|Cohésion épuisée : tes édits actifs ont été suspendus.|Zusammenhalt erschöpft: Deine aktiven Edikte wurden ausgesetzt.
{0} ha sido eliminado de la galaxia.|{0} has been eliminated from the galaxy.|{0} foi eliminado da galáxia.|{0} a été éliminé de la galaxie.|{0} wurde aus der Galaxie getilgt.
{0} ha sido eliminada de la galaxia.|{0} has been eliminated from the galaxy.|{0} foi eliminada da galáxia.|{0} a été éliminée de la galaxie.|{0} wurde aus der Galaxie getilgt.
{0} han sido eliminados de la galaxia.|{0} have been eliminated from the galaxy.|{0} foram eliminados da galáxia.|{0} ont été éliminés de la galaxie.|{0} wurden aus der Galaxie getilgt.
{0} desaparece de la galaxia.|{0} vanishes from the galaxy.|{0} desaparece da galáxia.|{0} disparaît de la galaxie.|{0} verschwindet aus der Galaxie.
{0} desaparecen de la galaxia.|{0} vanish from the galaxy.|{0} desaparecem da galáxia.|{0} disparaissent de la galaxie.|{0} verschwinden aus der Galaxie.
Fundas tu primera colonia.|You found your first colony.|Fundas a tua primeira colónia.|Tu fondes ta première colonie.|Du gründest deine erste Kolonie.
Tu imperio alcanza {0} planetas.|Your empire reaches {0} planets.|O teu império chega aos {0} planetas.|Ton empire atteint {0} planètes.|Dein Imperium erreicht {0} Planeten.
Turno {0}: {1} créditos (tras el mantenimiento) y +{2} de investigación.|Turn {0}: {1} credits (after upkeep) and +{2} research.|Turno {0}: {1} créditos (após a manutenção) e +{2} de investigação.|Tour {0} : {1} crédits (après entretien) et +{2} de recherche.|Runde {0}: {1} Credits (nach Unterhalt) und +{2} Forschung.
{0} rechaza someterse a tu imperio.|{0} refuses to submit to your empire.|{0} recusa submeter-se ao teu império.|{0} refuse de se soumettre à ton empire.|{0} weigert sich, sich deinem Imperium zu unterwerfen.
{0} rechazan someterse a tu imperio.|{0} refuse to submit to your empire.|{0} recusam submeter-se ao teu império.|{0} refusent de se soumettre à ton empire.|{0} weigern sich, sich deinem Imperium zu unterwerfen.
Concedes la independencia a {0}.|You grant independence to {0}.|Concedes a independência a {0}.|Tu accordes l’indépendance à {0}.|Du gewährst {0} die Unabhängigkeit.
{0} recupera su independencia por tu decisión.|{0} regains independence by your decision.|{0} recupera a sua independência por tua decisão.|{0} retrouve l’indépendance par ta décision.|{0} erlangt durch deine Entscheidung die Unabhängigkeit zurück.
{0} recuperan su independencia por tu decisión.|{0} regain independence by your decision.|{0} recuperam a sua independência por tua decisão.|{0} retrouvent l’indépendance par ta décision.|{0} erlangen durch deine Entscheidung die Unabhängigkeit zurück.
{0} rompe el vasallaje y recupera su independencia.|{0} breaks free of vassalage and regains independence.|{0} rompe a vassalagem e recupera a sua independência.|{0} rompt la vassalité et retrouve l’indépendance.|{0} bricht die Vasallentreue und erlangt die Unabhängigkeit zurück.
{0} rompen el vasallaje y recuperan su independencia.|{0} break free of vassalage and regain independence.|{0} rompem a vassalagem e recuperam a sua independência.|{0} rompent la vassalité et retrouvent l’indépendance.|{0} brechen die Vasallentreue und erlangen die Unabhängigkeit zurück.
{0} se independiza de tu imperio.|{0} becomes independent of your empire.|{0} torna-se independente do teu império.|{0} prend son indépendance de ton empire.|{0} löst sich von deinem Imperium.
{0} se independizan de tu imperio.|{0} become independent of your empire.|{0} tornam-se independentes do teu império.|{0} prennent son indépendance de ton empire.|{0} lösen sich von deinem Imperium.
Se disuelve tu alianza con {0} por pérdida de confianza.|Your alliance with {0} dissolves through loss of trust.|A tua aliança com {0} dissolve-se por perda de confiança.|Ton alliance avec {0} se dissout par perte de confiance.|Dein Bündnis mit {0} zerbricht am Vertrauensverlust.
Se disuelve el pacto defensivo con {0}.|The defensive pact with {0} dissolves.|Dissolve-se o pacto defensivo com {0}.|Le pacte défensif avec {0} est dissous.|Der Verteidigungspakt mit {0} löst sich auf.
{0} cierra sus fronteras contigo.|{0} closes the borders to you.|{0} fecha as fronteiras contigo.|{0} te ferme ses frontières.|{0} schließt die Grenzen für dich.
{0} cierran sus fronteras contigo.|{0} close the borders to you.|{0} fecham as fronteiras contigo.|{0} te ferment ses frontières.|{0} schließen die Grenzen für dich.
{0} presenta una reclamación territorial sobre {1}.|{0} makes a territorial claim on {1}.|{0} apresenta uma reivindicação territorial sobre {1}.|{0} revendique {1}.|{0} erhebt Gebietsanspruch auf {1}.
{0} presentan una reclamación territorial sobre {1}.|{0} make a territorial claim on {1}.|{0} apresentam uma reivindicação territorial sobre {1}.|{0} revendiquent {1}.|{0} erheben Gebietsanspruch auf {1}.
Se disuelve la alianza entre {0} y {1}.|The alliance between {0} and {1} dissolves.|Dissolve-se a aliança entre {0} e {1}.|L’alliance entre {0} et {1} est dissoute.|Das Bündnis zwischen {0} und {1} löst sich auf.
{0} y {1} entran en guerra.|{0} and {1} go to war.|{0} e {1} entram em guerra.|{0} et {1} entrent en guerre.|{0} und {1} ziehen gegeneinander in den Krieg.
{0} y {1} firman una alianza.|{0} and {1} sign an alliance.|{0} e {1} assinam uma aliança.|{0} et {1} signent une alliance.|{0} und {1} schließen ein Bündnis.
{0} y {1} forman una alianza.|{0} and {1} form an alliance.|{0} e {1} formam uma aliança.|{0} et {1} forment une alliance.|{0} und {1} bilden ein Bündnis.
{0} y {1} firman la paz.|{0} and {1} sign a peace treaty.|{0} e {1} assinam a paz.|{0} et {1} signent la paix.|{0} und {1} schließen Frieden.
Piratas del Vacío establecen una base oculta en {0}.|Void Pirates set up a hidden base at {0}.|Piratas do Vazio estabelecem uma base oculta em {0}.|Des pirates du Vide établissent une base cachée à {0}.|Piraten der Leere errichten eine versteckte Basis bei {0}.
Los Piratas del Vacío establecen una base en {0}.|The Void Pirates set up a base at {0}.|Os Piratas do Vazio estabelecem uma base em {0}.|Les pirates du Vide établissent une base à {0}.|Die Piraten der Leere errichten eine Basis bei {0}.
Corsarios piratas saquean {0} créditos en {1}.|Pirate corsairs plunder {0} credits at {1}.|Corsários piratas saqueiam {0} créditos em {1}.|Des corsaires pirates pillent {0} crédits à {1}.|Piratenkorsaren plündern {0} Credits bei {1}.
¡CRISIS GALÁCTICA! {0} irrumpe en {1}. Destruye el Nexo para detener la invasión.|GALACTIC CRISIS! {0} breaks into {1}. Destroy the Nexus to stop the invasion.|CRISE GALÁCTICA! {0} irrompe em {1}. Destrói o Nexo para deter a invasão.|CRISE GALACTIQUE ! {0} surgit à {1}. Détruis le Nexus pour arrêter l’invasion.|GALAKTISCHE KRISE! {0} bricht in {1} ein. Zerstöre den Nexus, um die Invasion zu stoppen.
Estalla la Crisis Galáctica: {0} en {1}.|The Galactic Crisis breaks out: {0} at {1}.|Rebenta a Crise Galáctica: {0} em {1}.|La Crise galactique éclate : {0} à {1}.|Die Galaktische Krise bricht aus: {0} bei {1}.
Se funda el Consejo Galáctico: pronto comenzarán las votaciones de leyes comunes.|The Galactic Council is founded: votes on common laws will begin soon.|Funda-se o Conselho Galáctico: em breve começarão as votações de leis comuns.|Le Conseil galactique est fondé : les votes sur les lois communes commenceront bientôt.|Der Galaktische Rat wird gegründet: Bald beginnen die Abstimmungen über gemeinsame Gesetze.
Se funda el Consejo Galáctico.|The Galactic Council is founded.|Funda-se o Conselho Galáctico.|Le Conseil galactique est fondé.|Der Galaktische Rat wird gegründet.
El Consejo Galáctico rechaza derogar «{0}» ({1} vs {2}).|The Galactic Council votes against repealing “{0}” ({1} vs {2}).|O Conselho Galáctico rejeita revogar «{0}» ({1} vs {2}).|Le Conseil galactique refuse d’abroger « {0} » ({1} vs {2}).|Der Galaktische Rat lehnt die Aufhebung von „{0}“ ab ({1} zu {2}).
El Consejo Galáctico rechaza «{0}» ({1} vs {2}).|The Galactic Council rejects “{0}” ({1} vs {2}).|O Conselho Galáctico rejeita «{0}» ({1} vs {2}).|Le Conseil galactique rejette « {0} » ({1} vs {2}).|Der Galaktische Rat lehnt „{0}“ ab ({1} zu {2}).
El Consejo Galáctico deroga «{0}» ({1} vs {2}).|The Galactic Council repeals “{0}” ({1} vs {2}).|O Conselho Galáctico revoga «{0}» ({1} vs {2}).|Le Conseil galactique abroge « {0} » ({1} vs {2}).|Der Galaktische Rat hebt „{0}“ auf ({1} zu {2}).
El Consejo Galáctico aprueba «{0}» ({1} vs {2}).|The Galactic Council passes “{0}” ({1} vs {2}).|O Conselho Galáctico aprova «{0}» ({1} vs {2}).|Le Conseil galactique adopte « {0} » ({1} vs {2}).|Der Galaktische Rat verabschiedet „{0}“ ({1} zu {2}).
Consejo Galáctico: se vota derogar «{0}» ({1} turnos para votar).|Galactic Council: vote to repeal “{0}” ({1} turns to vote).|Conselho Galáctico: vota-se revogar «{0}» ({1} turnos para votar).|Conseil galactique : vote pour abroger « {0} » ({1} tours pour voter).|Galaktischer Rat: Abstimmung über die Aufhebung von „{0}“ ({1} Runden Zeit).
Consejo Galáctico: se vota «{0}» ({1} turnos para votar).|Galactic Council: vote on “{0}” ({1} turns to vote).|Conselho Galáctico: vota-se «{0}» ({1} turnos para votar).|Conseil galactique : vote sur « {0} » ({1} tours pour voter).|Galaktischer Rat: Abstimmung über „{0}“ ({1} Runden Zeit).
Obtienes {0} en el tratado de paz con {1}.|You gain {0} in the peace treaty with {1}.|Obténs {0} no tratado de paz com {1}.|Tu obtiens {0} dans le traité de paix avec {1}.|Du erhältst {0} im Friedensvertrag mit {1}.
Paz firmada con {0}.|Peace signed with {0}.|Paz assinada com {0}.|Paix signée avec {0}.|Frieden mit {0} geschlossen.
Paz firmada con {0}. {1}|Peace signed with {0}. {1}|Paz assinada com {0}. {1}|Paix signée avec {0}. {1}|Frieden mit {0} geschlossen. {1}
{0} se rinden ante {1}, que se quedan con todos sus mundos.|{0} surrender to {1}, who take all their worlds.|{0} rendem-se perante {1}, que ficam com todos os seus mundos.|{0} se rendent face à {1}, qui prennent tous ses mondes.|{0} ergeben sich. Alle Welten gehen an {1}.
{0} te ha declarado la guerra.|{0} has declared war on you.|{0} declarou-te guerra.|{0} t’a déclaré la guerre.|{0} hat dir den Krieg erklärt.
{0} te han declarado la guerra.|{0} have declared war on you.|{0} declararam-te guerra.|{0} t’ont déclaré la guerre.|{0} haben dir den Krieg erklärt.
{0} te declara la guerra.|{0} declares war on you.|{0} declara-te guerra.|{0} te déclare la guerre.|{0} erklärt dir den Krieg.
{0} te declaran la guerra.|{0} declare war on you.|{0} declaram-te guerra.|{0} te déclarent la guerre.|{0} erklären dir den Krieg.
{0} te declaran la guerra|Declaration of war: {0}|Declaração de guerra: {0}|Déclaration de guerre : {0}|Kriegserklärung: {0}
{0} piden la paz|Peace offer: {0}|Pedido de paz: {0}|Demande de paix : {0}|Friedensangebot: {0}
{0} responden con la guerra.|The answer is war: {0}.|A resposta é a guerra: {0}.|La réponse est la guerre : {0}.|Die Antwort ist Krieg: {0}.
{0} rechazan tus condiciones de paz.|{0} reject your peace terms.|{0} rejeitam as tuas condições de paz.|{0} rejettent tes conditions de paix.|{0} lehnen deine Friedensbedingungen ab.
{0} han atacado a {1}. {2} invoca vuestro pacto y pide que entres en guerra a su lado.|Attacker: {0}. Victim: {1}. {2} invokes your pact and asks you to join the war on their side.|Atacante: {0}. Vítima: {1}. {2} invoca o vosso pacto e pede que entres na guerra ao seu lado.|Assaillant : {0}. Victime : {1}. {2} invoque votre pacte et te demande d’entrer en guerre à ses côtés.|Angreifer: {0}. Opfer: {1}. {2} beruft sich auf euren Pakt und bittet dich, an seiner Seite in den Krieg zu ziehen.
{0} agradecen el gesto: su opinión sobre ti mejora mucho.|{0}: the gesture is appreciated and their opinion of you improves greatly.|{0}: o gesto é apreciado e a sua opinião sobre ti melhora muito.|{0} : le geste est apprécié et leur opinion de toi s’améliore beaucoup.|{0}: Die Geste wird geschätzt, und ihre Meinung über dich steigt stark.
{0} cumple su pacto y declara la guerra a {1} para defenderte.|{0} honours the pact and declares war on {1} to defend you.|{0} cumpre o pacto e declara guerra a {1} para te defender.|{0} respecte le pacte et déclare la guerre à {1} pour te défendre.|{0} hält den Pakt und erklärt {1} den Krieg, um dich zu verteidigen.
{0} cumplen su pacto y declaran la guerra a {1} para defenderte.|{0} honour the pact and declare war on {1} to defend you.|{0} cumprem o pacto e declaram guerra a {1} para te defender.|{0} respectent le pacte et déclarent la guerre à {1} pour te défendre.|{0} halten den Pakt und erklären {1} den Krieg, um dich zu verteidigen.
Declaras la guerra a {0}.|You declare war on {0}.|Declaras guerra a {0}.|Tu déclares la guerre à {0}.|Du erklärst {0} den Krieg.
{0} entra en guerra para defender a su aliado {1}.|{0} enters the war to defend an ally, {1}.|{0} entra em guerra para defender o seu aliado {1}.|{0} entre en guerre pour défendre son allié {1}.|{0} tritt in den Krieg ein, um den Verbündeten {1} zu verteidigen.
{0} entran en guerra para defender a su aliado {1}.|{0} enter the war to defend an ally, {1}.|{0} entram em guerra para defender o seu aliado {1}.|{0} entrent en guerre pour défendre son allié {1}.|{0} treten in den Krieg ein, um den Verbündeten {1} zu verteidigen.
Cierras fronteras con {0}.|You close your borders to {0}.|Fechas as fronteiras com {0}.|Tu fermes tes frontières à {0}.|Du schließt die Grenzen für {0}.
{0} rechaza abrir fronteras.|{0} refuses to open borders.|{0} recusa abrir fronteiras.|{0} refuse d’ouvrir les frontières.|{0} lehnt offene Grenzen ab.
{0} rechazan abrir fronteras.|{0} refuse to open borders.|{0} recusam abrir fronteiras.|{0} refusent d’ouvrir les frontières.|{0} lehnen offene Grenzen ab.
Acuerdo de fronteras abiertas con {0}.|Open borders agreement with {0}.|Acordo de fronteiras abertas com {0}.|Accord de frontières ouvertes avec {0}.|Abkommen über offene Grenzen mit {0}.
Rompes el pacto defensivo con {0}.|You break the defensive pact with {0}.|Rompes o pacto defensivo com {0}.|Tu romps le pacte défensif avec {0}.|Du brichst den Verteidigungspakt mit {0}.
{0} rechaza el pacto defensivo.|{0} rejects the defensive pact.|{0} rejeita o pacto defensivo.|{0} rejette le pacte défensif.|{0} lehnt den Verteidigungspakt ab.
{0} rechazan el pacto defensivo.|{0} reject the defensive pact.|{0} rejeitam o pacto defensivo.|{0} rejettent le pacte défensif.|{0} lehnen den Verteidigungspakt ab.
Pacto defensivo firmado con {0}: os defenderéis mutuamente y compartís paso por fronteras.|Defensive pact signed with {0}: you will defend each other and share passage through borders.|Pacto defensivo assinado com {0}: defender-se-ão mutuamente e partilham a passagem pelas fronteiras.|Pacte défensif signé avec {0} : vous vous défendrez mutuellement et partagerez le passage aux frontières.|Verteidigungspakt mit {0} geschlossen: Ihr verteidigt einander und teilt das Durchfahrtsrecht.
Firmas un pacto defensivo con {0}.|You sign a defensive pact with {0}.|Assinas um pacto defensivo com {0}.|Tu signes un pacte défensif avec {0}.|Du schließt einen Verteidigungspakt mit {0}.
Retiras la garantía de independencia a {0}.|You withdraw your guarantee of independence from {0}.|Retiras a garantia de independência a {0}.|Tu retires ta garantie d’indépendance à {0}.|Du ziehst die Unabhängigkeitsgarantie für {0} zurück.
{0} es demasiado fuerte para necesitar tu garantía.|{0}: too strong to need your guarantee.|{0}: demasiado forte para precisar da tua garantia.|{0} : trop puissant pour avoir besoin de ta garantie.|{0}: zu stark, um deine Garantie zu brauchen.
Garantizas la independencia de {0} (+12 opinión).|You guarantee the independence of {0} (+12 opinion).|Garantes a independência de {0} (+12 opinião).|Tu garantis l’indépendance de {0} (+12 opinion).|Du garantierst die Unabhängigkeit von {0} (+12 Meinung).
Levantas el embargo comercial contra {0}.|You lift the trade embargo against {0}.|Levantas o embargo comercial contra {0}.|Tu lèves l’embargo commercial contre {0}.|Du hebst das Handelsembargo gegen {0} auf.
Impones un embargo comercial a {0} (−15 cr/t a su economía).|You impose a trade embargo on {0} (−15 cr/t to their economy).|Impões um embargo comercial a {0} (−15 cr/t na sua economia).|Tu imposes un embargo commercial à {0} (−15 cr/t sur son économie).|Du verhängst ein Handelsembargo gegen {0} (−15 Cr/R für deren Wirtschaft).
Alianza militar firmada con {0}: compartís sensores, fronteras (+15 cr/t) y defensa mutua.|Military alliance signed with {0}: you share sensors, borders (+15 cr/t) and mutual defence.|Aliança militar assinada com {0}: partilham sensores, fronteiras (+15 cr/t) e defesa mútua.|Alliance militaire signée avec {0} : vous partagez capteurs, frontières (+15 cr/t) et défense mutuelle.|Militärbündnis mit {0} geschlossen: Ihr teilt Sensoren, Grenzen (+15 Cr/R) und gegenseitige Verteidigung.
Formas una alianza militar con {0}.|You form a military alliance with {0}.|Formas uma aliança militar com {0}.|Tu formes une alliance militaire avec {0}.|Du bildest ein Militärbündnis mit {0}.
{0} responde a tu llamada y declara la guerra a {1}.|{0} answers your call and declares war on {1}.|{0} responde ao teu apelo e declara guerra a {1}.|{0} répond à ton appel et déclare la guerre à {1}.|{0} folgt deinem Ruf und erklärt {1} den Krieg.
{0} responden a tu llamada y declaran la guerra a {1}.|{0} answer your call and declare war on {1}.|{0} respondem ao teu apelo e declaram guerra a {1}.|{0} répondent à ton appel et déclarent la guerre à {1}.|{0} folgen deinem Ruf und erklären {1} den Krieg.
{0} entra en guerra contra {1} a tu lado.|{0} joins your war against {1}.|{0} entra em guerra contra {1} ao teu lado.|{0} entre en guerre contre {1} à tes côtés.|{0} zieht an deiner Seite gegen {1} in den Krieg.
{0} entran en guerra contra {1} a tu lado.|{0} join your war against {1}.|{0} entram em guerra contra {1} ao teu lado.|{0} entrent en guerre contre {1} à tes côtés.|{0} ziehen an deiner Seite gegen {1} in den Krieg.
Compras 150 de mineral a {0} por 360 cr (entregado en {1}).|You buy 150 minerals from {0} for 360 cr (delivered to {1}).|Compras 150 de minério a {0} por 360 cr (entregue em {1}).|Tu achètes 150 de minerai à {0} pour 360 cr (livré à {1}).|Du kaufst 150 Erz von {0} für 360 Cr (geliefert nach {1}).
Vendes 150 de mineral de {0} a {1} por 300 cr.|You sell 150 minerals from {0} to {1} for 300 cr.|Vendes 150 de minério de {0} a {1} por 300 cr.|Tu vends 150 de minerai de {0} à {1} pour 300 cr.|Du verkaufst 150 Erz von {0} an {1} für 300 Cr.
Acuerdo científico con {0}: +160 de investigación.|Scientific agreement with {0}: +160 research.|Acordo científico com {0}: +160 de investigação.|Accord scientifique avec {0} : +160 de recherche.|Wissenschaftsabkommen mit {0}: +160 Forschung.
Mercado galáctico: nueva oferta disponible — {0} ({1} cr · {2} t).|Galactic market: new offer available — {0} ({1} cr · {2} t).|Mercado galáctico: nova oferta disponível — {0} ({1} cr · {2} t).|Marché galactique : nouvelle offre disponible — {0} ({1} cr · {2} t).|Galaktischer Markt: neues Angebot — {0} ({1} Cr · {2} R).
Flota mercenaria desplegada en {0} (2 cruceros y 1 destructor).|Mercenary fleet deployed at {0} (2 cruisers and 1 destroyer).|Frota mercenária destacada em {0} (2 cruzadores e 1 destróier).|Flotte de mercenaires déployée à {0} (2 croiseurs et 1 destroyer).|Söldnerflotte bei {0} stationiert (2 Kreuzer und 1 Zerstörer).
Subasta ganada: +80 de cristal añadidos a tu reserva.|Auction won: +80 crystal added to your reserve.|Leilão ganho: +80 de cristal adicionados à tua reserva.|Enchère remportée : +80 de cristal ajoutés à ta réserve.|Auktion gewonnen: +80 Kristall für deinen Vorrat.
Subasta ganada: obtienes la Reliquia «{0}».|Auction won: you obtain the Relic “{0}”.|Leilão ganho: obténs a Relíquia «{0}».|Enchère remportée : tu obtiens la relique « {0} ».|Auktion gewonnen: Du erhältst das Relikt „{0}“.
Adquieres la reliquia {0} en el mercado galáctico.|You acquire the relic {0} on the galactic market.|Adquires a relíquia {0} no mercado galáctico.|Tu acquiers la relique {0} sur le marché galactique.|Du erwirbst das Relikt {0} auf dem Galaktischen Markt.
Ya tenías todas las reliquias: obtienes +250 ciencia.|You already had every relic: you get +250 science.|Já tinhas todas as relíquias: obténs +250 ciência.|Tu avais déjà toutes les reliques : tu obtiens +250 science.|Du hattest schon alle Relikte: Du erhältst +250 Forschung.
{0} se incorpora con su Destructor de élite en {1}.|{0} joins you with an elite Destroyer at {1}.|{0} junta-se com o seu Destróier de elite em {1}.|{0} te rejoint avec son Destroyer d’élite à {1}.|{0} schließt sich dir mit einem Elite-Zerstörer bei {1} an.
Rasgo descubierto en {0}: {1}.|Trait discovered on {0}: {1}.|Traço descoberto em {0}: {1}.|Trait découvert sur {0} : {1}.|Merkmal auf {0} entdeckt: {1}.
Objetivo cumplido: {0} ({1} · +25 cohesión).|Objective completed: {0} ({1} · +25 cohesion).|Objetivo cumprido: {0} ({1} · +25 coesão).|Objectif accompli : {0} ({1} · +25 cohésion).|Ziel erreicht: {0} ({1} · +25 Zusammenhalt).
Tu imperio cae.|Your empire falls.|O teu império cai.|Ton empire tombe.|Dein Imperium fällt.
Derrota: {0} gana la partida.|Defeat: {0} wins the game.|Derrota: {0} ganha a partida.|Défaite : {0} gagne la partie.|Niederlage: {0} gewinnt die Partie.
Derrota: {0} ganan la partida.|Defeat: {0} win the game.|Derrota: {0} ganham a partida.|Défaite : {0} gagnent la partie.|Niederlage: {0} gewinnen die Partie.
Tu imperio ha caído.|Your empire has fallen.|O teu império caiu.|Ton empire est tombé.|Dein Imperium ist gefallen.
{0} sale del astillero de {1}.|{0} leaves the shipyard of {1}.|{0} sai do estaleiro de {1}.|{0} sort du chantier de {1}.|{0} verlässt die Werft von {1}.
{0} añadida a la cola de {1}.|{0} added to the queue of {1}.|{0} adicionada à fila de {1}.|{0} ajouté à la file de {1}.|{0} zur Warteschlange von {1} hinzugefügt.
Refuerzo inmediato: {0} sale de {1}.|Immediate reinforcement: {0} leaves {1}.|Reforço imediato: {0} sai de {1}.|Renfort immédiat : {0} part de {1}.|Sofortige Verstärkung: {0} startet von {1}.
Refuerzo en cola: +1 {0} en el astillero de {1}.|Reinforcement queued: +1 {0} at the shipyard of {1}.|Reforço em fila: +1 {0} no estaleiro de {1}.|Renfort en file : +1 {0} au chantier de {1}.|Verstärkung eingereiht: +1 {0} in der Werft von {1}.
Excavación arqueológica iniciada en {0} ({1} turnos).|Archaeological dig started on {0} ({1} turns).|Escavação arqueológica iniciada em {0} ({1} turnos).|Fouilles archéologiques lancées sur {0} ({1} tours).|Archäologische Ausgrabung auf {0} begonnen ({1} Runden).
Comienza el megaproyecto {0} en {1} ({2} t).|The {0} megaproject begins on {1} ({2} t).|Começa o megaprojeto {0} em {1} ({2} t).|Le mégaprojet {0} commence sur {1} ({2} t).|Das Megaprojekt {0} beginnt auf {1} ({2} R).
Inicias el megaproyecto {0} en {1}.|You start the {0} megaproject on {1}.|Inicias o megaprojeto {0} em {1}.|Tu lances le mégaprojet {0} sur {1}.|Du beginnst das Megaprojekt {0} auf {1}.
Edicto activado: {0}.|Edict activated: {0}.|Édito ativado: {0}.|Édit activé : {0}.|Edikt aktiviert: {0}.
Edicto desactivado: {0}.|Edict deactivated: {0}.|Édito desativado: {0}.|Édit désactivé : {0}.|Edikt deaktiviert: {0}.
Importas {0} de mineral a {1}.|You import {0} minerals to {1}.|Importas {0} de minério para {1}.|Tu importes {0} de minerai vers {1}.|Du importierst {0} Erz nach {1}.
Nuevo astillero en {0}.|New shipyard on {0}.|Novo estaleiro em {0}.|Nouveau chantier spatial sur {0}.|Neue Werft auf {0}.
{0} construido en {1}.|{0} built on {1}.|{0} construído em {1}.|{0} construit sur {1}.|{0} auf {1} gebaut.
{0} demolido en {1}.|{0} demolished on {1}.|{0} demolido em {1}.|{0} démoli sur {1}.|{0} auf {1} abgerissen.
Puesto avanzado establecido en {0}: el sistema es tuyo.|Outpost established in {0}: the system is yours.|Posto avançado estabelecido em {0}: o sistema é teu.|Avant-poste établi à {0} : le système est à toi.|Außenposten in {0} errichtet: Das System gehört dir.
Estación orbital construida en {0}.|Orbital station built at {0}.|Estação orbital construída em {0}.|Station orbitale construite à {0}.|Orbitalstation bei {0} gebaut.
Estación de {0} mejorada a nivel {1}.|Station at {0} upgraded to level {1}.|Estação de {0} melhorada para o nível {1}.|Station de {0} améliorée au niveau {1}.|Station bei {0} auf Stufe {1} ausgebaut.
Módulo {0} instalado en la estación de {1}.|{0} module installed at the {1} station.|Módulo {0} instalado na estação de {1}.|Module {0} installé sur la station de {1}.|Modul {0} in der Station bei {1} eingebaut.
Empiezas a despejar {0} en {1}.|You start clearing {0} on {1}.|Começas a remover {0} em {1}.|Tu commences à dégager {0} sur {1}.|Du beginnst, {0} auf {1} zu räumen.
Decisión con los {0} en {1}: {2}.|Decision about the {0} on {1}: {2}.|Decisão com os {0} em {1}: {2}.|Décision concernant les {0} sur {1} : {2}.|Entscheidung zu den {0} auf {1}: {2}.
Empieza el estudio de {0} en {1}.|The study of {0} on {1} begins.|Começa o estudo de {0} em {1}.|L’étude de {0} sur {1} commence.|Die Erforschung von {0} auf {1} beginnt.
Aprovechas {0} en {1}: sus ventajas se duplican.|You harness {0} on {1}: its benefits double.|Aproveitas {0} em {1}: as suas vantagens duplicam.|Tu exploites {0} sur {1} : ses avantages doublent.|Du nutzt {0} auf {1}: Die Vorteile verdoppeln sich.
Comienza la terraformación en {0}.|Terraforming begins on {0}.|Começa a terraformação em {0}.|La terraformation commence sur {0}.|Das Terraforming auf {0} beginnt.
{0} modernizada en {1}.|{0} modernised at {1}.|{0} modernizada em {1}.|{0} modernisé à {1}.|{0} bei {1} modernisiert.
1 nave modernizada en {0}.|1 ship modernised at {0}.|1 nave modernizada em {0}.|1 vaisseau modernisé à {0}.|1 Schiff bei {0} modernisiert.
{0} naves modernizadas en {1}.|{0} ships modernised at {1}.|{0} naves modernizadas em {1}.|{0} vaisseaux modernisés à {1}.|{0} Schiffe bei {1} modernisiert.
Doctrina adoptada: {0}.|Doctrine adopted: {0}.|Doutrina adotada: {0}.|Doctrine adoptée : {0}.|Doktrin angenommen: {0}.
Senda de Ascensión elegida: {0}.|Ascension Path chosen: {0}.|Senda de Ascensão escolhida: {0}.|Voie d’ascension choisie : {0}.|Aufstiegspfad gewählt: {0}.
Tu imperio abraza la {0}.|Your empire embraces its path: {0}.|O teu império abraça a {0}.|Ton empire embrasse sa voie : {0}.|Dein Imperium wählt seinen Weg: {0}.
Voto registrado en el Consejo Galáctico.|Vote recorded in the Galactic Council.|Voto registado no Conselho Galáctico.|Vote enregistré au Conseil galactique.|Stimme im Galaktischen Rat abgegeben.
El origen y el destino de la ruta deben ser planetas distintos.|The start and end of the route must be different planets.|A origem e o destino da rota têm de ser planetas diferentes.|Le départ et l’arrivée de la route doivent être des planètes différentes.|Start und Ziel der Route müssen verschiedene Planeten sein.
Ruta de mineral activada para {0}: {1} → {2}.|Mineral route activated for {0}: {1} → {2}.|Rota de minério ativada para {0}: {1} → {2}.|Route de minerai activée pour {0} : {1} → {2}.|Erzroute für {0} aktiviert: {1} → {2}.
{0} toma el mando a bordo de {1} (almirante {2}).|{0} takes command aboard {1} (admiral: {2}).|{0} assume o comando a bordo de {1} (almirante {2}).|{0} prend le commandement à bord de {1} (amiral : {2}).|{0} übernimmt das Kommando an Bord von {1} (Admiral: {2}).
Nombras al almirante {0}.|You appoint Admiral {0}.|Nomeias o almirante {0}.|Tu nommes l’amiral {0}.|Du ernennst Admiral {0}.
Regalas 100 créditos a {0}.|You give 100 credits to {0}.|Ofereces 100 créditos a {0}.|Tu offres 100 crédits à {0}.|Du schenkst {0} 100 Credits.
Acuerdo comercial con {0}: +15 cr por turno.|Trade agreement with {0}: +15 cr per turn.|Acordo comercial com {0}: +15 cr por turno.|Accord commercial avec {0} : +15 cr par tour.|Handelsabkommen mit {0}: +15 Cr pro Runde.
{0} rechaza el acuerdo comercial.|{0} rejects the trade agreement.|{0} rejeita o acordo comercial.|{0} rejette l’accord commercial.|{0} lehnt das Handelsabkommen ab.
{0} rechazan el acuerdo comercial.|{0} reject the trade agreement.|{0} rejeitam o acordo comercial.|{0} rejettent l’accord commercial.|{0} lehnen das Handelsabkommen ab.
Cancelas el comercio con {0}.|You cancel trade with {0}.|Cancelas o comércio com {0}.|Tu annules le commerce avec {0}.|Du beendest den Handel mit {0}.
{0} paga un tributo de {1} créditos.|{0} pays a tribute of {1} credits.|{0} paga um tributo de {1} créditos.|{0} verse un tribut de {1} crédits.|{0} zahlt einen Tribut von {1} Credits.
{0} pagan un tributo de {1} créditos.|{0} pay a tribute of {1} credits.|{0} pagam um tributo de {1} créditos.|{0} versent un tribut de {1} crédits.|{0} zahlen einen Tribut von {1} Credits.
{0} se niega a pagar tributo.|{0} refuses to pay tribute.|{0} recusa-se a pagar tributo.|{0} refuse de payer un tribut.|{0} weigert sich, Tribut zu zahlen.
{0} se niegan a pagar tributo.|{0} refuse to pay tribute.|{0} recusam-se a pagar tributo.|{0} refusent de payer un tribut.|{0} weigern sich, Tribut zu zahlen.
Plantilla «{0}» borrada.|Template “{0}” deleted.|Modelo «{0}» apagado.|Modèle « {0} » supprimé.|Vorlage „{0}“ gelöscht.
Plantilla «{0}» guardada.|Template “{0}” saved.|Modelo «{0}» guardado.|Modèle « {0} » enregistré.|Vorlage „{0}“ gespeichert.
Plantilla «{0}» guardada. Moderniza sus naves en un astillero para aplicar los cambios.|Template “{0}” saved. Modernise its ships at a shipyard to apply the changes.|Modelo «{0}» guardado. Moderniza as suas naves num estaleiro para aplicar as alterações.|Modèle « {0} » enregistré. Modernise ses vaisseaux dans un chantier pour appliquer les changements.|Vorlage „{0}“ gespeichert. Modernisiere ihre Schiffe in einer Werft, um die Änderungen zu übernehmen.
Estación de extracción construida en el {0} de {1}: {2} por turno.|Extraction station built in {1} ({0}): {2} per turn.|Estação de extração construída em {1} ({0}): {2} por turno.|Station d’extraction construite à {1} ({0}) : {2} par tour.|Förderstation in {1} gebaut ({0}): {2} pro Runde.
Mercado galáctico: compras {0} de {1}.|Galactic market: you buy {0} {1}.|Mercado galáctico: compras {0} de {1}.|Marché galactique : tu achètes {0} de {1}.|Galaktischer Markt: Du kaufst {0} {1}.
Mercado galáctico: vendes {0} de {1} por +{2} cr.|Galactic market: you sell {0} {1} for +{2} cr.|Mercado galáctico: vendes {0} de {1} por +{2} cr.|Marché galactique : tu vends {0} de {1} pour +{2} cr.|Galaktischer Markt: Du verkaufst {0} {1} für +{2} Cr.
Pagas 120 créditos de peaje a los piratas: tregua de 15 turnos.|You pay the pirates a 120-credit toll: a 15-turn truce.|Pagas 120 créditos de portagem aos piratas: trégua de 15 turnos.|Tu paies 120 crédits de péage aux pirates : trêve de 15 tours.|Du zahlst den Piraten 120 Credits Wegzoll: 15 Runden Waffenruhe.
Frontera cerrada: no puedes entrar en {0} ({1}) sin alianza o guerra.|Closed border: you cannot enter {0} ({1}) without an alliance or war.|Fronteira fechada: não podes entrar em {0} ({1}) sem aliança ou guerra.|Frontière fermée : tu ne peux pas entrer à {0} ({1}) sans alliance ni guerre.|Geschlossene Grenze: Ohne Bündnis oder Krieg darfst du {0} ({1}) nicht betreten.
Sin ruta accesible hacia {0}: el paso está bloqueado por fronteras cerradas.|No accessible route to {0}: closed borders block the way.|Sem rota acessível para {0}: a passagem está bloqueada por fronteiras fechadas.|Aucune route vers {0} : des frontières fermées bloquent le passage.|Kein Weg nach {0}: Geschlossene Grenzen versperren die Route.
Refuerzos encargados: 1 nave.|Reinforcements ordered: 1 ship.|Reforços encomendados: 1 nave.|Renforts commandés : 1 vaisseau.|Verstärkung bestellt: 1 Schiff.
Sigues jugando tras la victoria: ya no hay más condiciones de victoria, pero tu imperio aún puede caer.|You keep playing after your victory: there are no more victory conditions, but your empire can still fall.|Continuas a jogar após a vitória: já não há mais condições de vitória, mas o teu império ainda pode cair.|Tu continues à jouer après la victoire : il n’y a plus de conditions de victoire, mais ton empire peut encore tomber.|Du spielst nach dem Sieg weiter: Es gibt keine Siegbedingungen mehr, aber dein Imperium kann noch fallen.
{0} llega a {1}.|{0} arrives at {1}.|{0} chega a {1}.|{0} arrive à {1}.|{0} erreicht {1}.
{0} ya es un {1} ({2}).|{0} is now a {1} ({2}).|{0} já é um {1} ({2}).|{0} est désormais un {1} ({2}).|{0} ist jetzt: {1} ({2}).
Nace {0} en {1}.|{0} is born on {1}.|Nasce {0} em {1}.|Naissance sur {1} : {0}.|Auf {1} gegründet: {0}.
Nacen {0} en {1}.|{0} are born on {1}.|Nascem {0} em {1}.|Naissance sur {1} : {0}.|Auf {1} gegründet: {0}.
{0} invade {1}.|{0} invades {1}.|{0} invade {1}.|{0} envahit {1}.|{0} greift {1} mit Bodentruppen an.
{0} invaden {1}.|{0} invade {1}.|{0} invadem {1}.|{0} envahissent {1}.|{0} greifen {1} mit Bodentruppen an.
{0} te arrebata {1}.|{0} takes {1} from you.|{0} tira-te {1}.|{0} te prend {1}.|{0} entreißt dir {1}.
{0} te arrebatan {1}.|{0} take {1} from you.|{0} tiram-te {1}.|{0} te prennent {1}.|{0} entreißen dir {1}.
Vender|Sell|Vender|Vendre|Verkaufen
Piratas|Pirates|Piratas|Pirates|Piraten
Bestias|Beasts|Bestas|Bêtes|Bestien
Crisis|Crisis|Crise|Crise|Krise
No habitable · rico en cristal|Uninhabitable · rich in crystal|Não habitável · rico em cristal|Inhabitable · riche en cristal|Unbewohnbar · reich an Kristall
Anillos planetarios|Planetary rings|Anéis planetários|Anneaux planétaires|Planetenringe
Lunas ricas|Rich moons|Luas ricas|Lunes riches|Reiche Monde
Campo magnético|Magnetic field|Campo magnético|Champ magnétique|Magnetfeld
Ruinas antiguas|Ancient ruins|Ruínas antigas|Ruines anciennes|Uralte Ruinen
Geotermia activa|Active geothermal|Geotermia ativa|Géothermie active|Aktive Geothermie
Mundo hogar abandonado|Abandoned homeworld|Mundo natal abandonado|Monde natal abandonné|Verlassene Heimatwelt
Atmósfera tóxica|Toxic atmosphere|Atmosfera tóxica|Atmosphère toxique|Giftige Atmosphäre
Fauna peligrosa|Dangerous fauna|Fauna perigosa|Faune dangereuse|Gefährliche Fauna
Bosques de cristal|Crystal forests|Florestas de cristal|Forêts de cristal|Kristallwälder
Árboles minerales que concentran metales en sus vetas.|Mineral trees that concentrate metals in their veins.|Árvores minerais que concentram metais nos seus veios.|Des arbres minéraux qui concentrent les métaux dans leurs veines.|Mineralbäume, die in ihren Adern Metalle anreichern.
Colosos abisales|Abyssal giants|Colossos abissais|Géants abyssaux|Tiefseeriesen
Criaturas del tamaño de islas que atraen a viajeros de toda la galaxia, pero hunden alguna plataforma.|Island-sized creatures that draw travellers from across the galaxy but sink the odd platform.|Criaturas do tamanho de ilhas que atraem viajantes de toda a galáxia, mas afundam uma ou outra plataforma.|Des créatures grandes comme des îles qui attirent des voyageurs de toute la galaxie, mais coulent parfois une plateforme.|Inselgroße Wesen, die Reisende aus der ganzen Galaxie anziehen, aber manche Plattform versenken.
Esporas oníricas|Dream spores|Esporos oníricos|Spores oniriques|Traumsporen
Nubes de esporas que inspiran ideas brillantes… y pesadillas.|Clouds of spores that inspire brilliant ideas… and nightmares.|Nuvens de esporos que inspiram ideias brilhantes… e pesadelos.|Des nuages de spores qui inspirent des idées brillantes… et des cauchemars.|Sporenwolken, die geniale Ideen eingeben … und Albträume.
Arrecife vivo|Living reef|Recife vivo|Récif vivant|Lebendes Riff
Un arrecife que filtra el agua y alimenta a todo lo que lo rodea.|A reef that filters the water and feeds everything around it.|Um recife que filtra a água e alimenta tudo o que o rodeia.|Un récif qui filtre l’eau et nourrit tout ce qui l’entoure.|Ein Riff, das Wasser filtert und alles ringsum ernährt.
Microbios del óxido|Rust microbes|Micróbios da ferrugem|Microbes de la rouille|Rostmikroben
Bacterias que devoran metal. Una plaga para las minas, un tesoro para los biólogos.|Bacteria that devour metal. A plague for mines, a treasure for biologists.|Bactérias que devoram metal. Uma praga para as minas, um tesouro para os biólogos.|Des bactéries qui dévorent le métal. Un fléau pour les mines, un trésor pour les biologistes.|Metallfressende Bakterien. Eine Plage für Minen, ein Schatz für Biologen.
Enjambre migratorio|Migratory swarm|Enxame migratório|Essaim migrateur|Wanderschwarm
Nubes de insectos que fertilizan los campos y atascan las fábricas.|Clouds of insects that fertilise the fields and clog the factories.|Nuvens de insetos que fertilizam os campos e entopem as fábricas.|Des nuées d’insectes qui fertilisent les champs et encrassent les usines.|Insektenwolken, die Felder düngen und Fabriken verstopfen.
Vida de magma|Magma life|Vida de magma|Vie de magma|Magmaleben
Organismos que viven en la lava y calientan las forjas sin coste.|Organisms that live in lava and heat the forges for free.|Organismos que vivem na lava e aquecem as forjas sem custo.|Des organismes qui vivent dans la lave et chauffent les forges gratuitement.|Lebewesen in der Lava, die die Schmieden kostenlos heizen.
Bosque pensante|Thinking forest|Floresta pensante|Forêt pensante|Denkender Wald
Una red de raíces que parece razonar. Sus habitantes viven en calma.|A web of roots that seems to reason. Its inhabitants live in calm.|Uma rede de raízes que parece raciocinar. Os seus habitantes vivem em calma.|Un réseau de racines qui semble raisonner. Ses habitants vivent en paix.|Ein Wurzelnetz, das zu denken scheint. Seine Bewohner leben in Ruhe.
Medusas de las nubes|Cloud jellyfish|Medusas das nuvens|Méduses des nuages|Wolkenquallen
Flotan en la atmósfera; su gas luminoso se vende muy caro.|They float in the atmosphere; their glowing gas fetches a high price.|Flutuam na atmosfera; o seu gás luminoso vende-se muito caro.|Elles flottent dans l’atmosphère ; leur gaz lumineux se vend très cher.|Sie schweben in der Atmosphäre; ihr leuchtendes Gas ist sehr teuer.
Glaciar perpetuo|Perpetual glacier|Glaciar perpétuo|Glacier perpétuel|Ewiger Gletscher
Bajo el hielo hay gas congelado que se vende bien.|Beneath the ice lies frozen gas that sells well.|Sob o gelo há gás congelado que se vende bem.|Sous la glace se trouve du gaz gelé qui se vend bien.|Unter dem Eis liegt gefrorenes Gas, das sich gut verkauft.
Selva impenetrable|Impenetrable jungle|Selva impenetrável|Jungle impénétrable|Undurchdringlicher Dschungel
Al abrirla se catalogan especies nuevas.|Opening it up reveals new species to catalogue.|Ao abri-la catalogam-se espécies novas.|En l’ouvrant, on répertorie de nouvelles espèces.|Beim Öffnen werden neue Arten erfasst.
Volcán desbocado|Runaway volcano|Vulcão descontrolado|Volcan déchaîné|Entfesselter Vulkan
Al sellarlo deja al aire vetas ricas.|Sealing it exposes rich veins.|Ao selá-lo ficam à vista veios ricos.|Le sceller met au jour de riches filons.|Beim Versiegeln treten reiche Adern zutage.
Dunas movedizas|Shifting dunes|Dunas movediças|Dunes mouvantes|Wanderdünen
Bajo la arena hay restos que se venden bien.|Beneath the sand lie remains that sell well.|Sob a areia há restos que se vendem bem.|Sous le sable gisent des vestiges qui se vendent bien.|Unter dem Sand liegen Überreste, die sich gut verkaufen.
Ciénaga ácida|Acid swamp|Pântano ácido|Marécage acide|Säuresumpf
Su química ácida es un misterio para la ciencia.|Its acid chemistry is a mystery to science.|A sua química ácida é um mistério para a ciência.|Sa chimie acide est un mystère pour la science.|Seine saure Chemie ist der Forschung ein Rätsel.
Grietas sísmicas|Seismic rifts|Fendas sísmicas|Failles sismiques|Seismische Spalten
Estabilizarlas expone minerales profundos.|Stabilising them exposes deep minerals.|Estabilizá-las expõe minerais profundos.|Les stabiliser expose des minerais profonds.|Ihre Stabilisierung legt tiefe Erze frei.
Madrigueras de depredadores|Predator burrows|Tocas de predadores|Terriers de prédateurs|Raubtierhöhlen
Pieles y trofeos para el mercado.|Hides and trophies for the market.|Peles e troféus para o mercado.|Des peaux et des trophées pour le marché.|Felle und Trophäen für den Markt.
Expansión|Expansion|Expansão|Expansion|Expansion
Prosperidad|Prosperity|Prosperidade|Prospérité|Wohlstand
Descubrimiento|Discovery|Descoberta|Découverte|Entdeckung
Ascensión Sintética|Synthetic Ascension|Ascensão Sintética|Ascension synthétique|Synthetischer Aufstieg
Maestría Biológica|Biological Mastery|Mestria Biológica|Maîtrise biologique|Biologische Meisterschaft
Despertar Energético|Energy Awakening|Despertar Energético|Éveil énergétique|Energetisches Erwachen
Resiste Láser (−15 %) · débil a Cinética (+25 %)|Resists Laser (−15%) · weak to Kinetic (+25%)|Resiste a Laser (−15 %) · fraco a Cinética (+25 %)|Résiste au laser (−15 %) · faible au cinétique (+25 %)|Widersteht Laser (−15 %) · schwach gegen Kinetik (+25 %)
Resiste Cinética (−15 %) · débil a Láser (+25 %)|Resists Kinetic (−15%) · weak to Laser (+25%)|Resiste a Cinética (−15 %) · fraco a Laser (+25 %)|Résiste au cinétique (−15 %) · faible au laser (+25 %)|Widersteht Kinetik (−15 %) · schwach gegen Laser (+25 %)
Intercepta Misiles (−30 %) · neutro vs Láser/Cinética|Intercepts Missiles (−30%) · neutral vs Laser/Kinetic|Interceta Mísseis (−30 %) · neutro vs Laser/Cinética|Intercepte les missiles (−30 %) · neutre face au laser et au cinétique|Fängt Raketen ab (−30 %) · neutral gegen Laser/Kinetik
Sobrecarga Industrial|Industrial Overdrive|Sobrecarga Industrial|Surcharge industrielle|Industrielle Überlast
Fomento Científico|Science Drive|Fomento Científico|Essor scientifique|Forschungsförderung
Flota de Emergencia|Emergency Fleet|Frota de Emergência|Flotte d’urgence|Notflotte
Orbe de los Arquitectos|Orb of the Architects|Orbe dos Arquitetos|Orbe des Architectes|Kugel der Architekten
Yunque Estelar|Stellar Anvil|Bigorna Estelar|Enclume stellaire|Sternenamboss
Semilla Primordial|Primordial Seed|Semente Primordial|Graine primordiale|Ursamen
Baliza Cuántica|Quantum Beacon|Baliza Quântica|Balise quantique|Quantenbake
Sello del Cónclave|Conclave Seal|Selo do Conclave|Sceau du Conclave|Siegel des Konklaves
Núcleo de la Crisis|Crisis Core|Núcleo da Crise|Noyau de la Crise|Krisenkern
Matriz de Sensores|Sensor Array|Matriz de Sensores|Réseau de capteurs|Sensormatrix
Revela toda la galaxia y todas las flotas enemigas en tiempo real.|Reveals the whole galaxy and every enemy fleet in real time.|Revela toda a galáxia e todas as frotas inimigas em tempo real.|Révèle toute la galaxie et toutes les flottes ennemies en temps réel.|Zeigt die ganze Galaxie und alle feindlichen Flotten in Echtzeit.
Megaastillero|Mega-shipyard|Megaestaleiro|Méga-chantier|Megawerft
Bota hasta 2 naves/turno en este planeta y −15 % coste en su astillero.|Launches up to 2 ships/turn on this planet and −15% cost at its shipyard.|Lança até 2 naves/turno neste planeta e −15 % de custo no seu estaleiro.|Lance jusqu’à 2 vaisseaux/tour sur cette planète et −15 % de coût dans son chantier.|Bis zu 2 Schiffe/Runde auf diesem Planeten und −15 % Kosten in seiner Werft.
Recolector Estelar|Stellar Harvester|Coletor Estelar|Collecteur stellaire|Sternensammler
Fuerte contra Blindaje (+25 %), débil contra Escudos (−15 %).|Strong against Armour (+25%), weak against Shields (−15%).|Forte contra Blindagem (+25 %), fraco contra Escudos (−15 %).|Fort contre le blindage (+25 %), faible contre les boucliers (−15 %).|Stark gegen Panzerung (+25 %), schwach gegen Schilde (−15 %).
Fuerte contra Escudos (+25 %), débil contra Blindaje (−15 %).|Strong against Shields (+25%), weak against Armour (−15%).|Forte contra Escudos (+25 %), fraco contra Blindagem (−15 %).|Fort contre les boucliers (+25 %), faible contre le blindage (−15 %).|Stark gegen Schilde (+25 %), schwach gegen Panzerung (−15 %).
Resiste el Láser (−15 %), débil a lo Cinético (+25 %).|Resists Laser (−15%), weak to Kinetic (+25%).|Resiste ao Laser (−15 %), fraco ao Cinético (+25 %).|Résiste au laser (−15 %), faible au cinétique (+25 %).|Widersteht Laser (−15 %), schwach gegen Kinetik (+25 %).
Resiste lo Cinético (−15 %), débil al Láser (+25 %).|Resists Kinetic (−15%), weak to Laser (+25%).|Resiste ao Cinético (−15 %), fraco ao Laser (+25 %).|Résiste au cinétique (−15 %), faible au laser (+25 %).|Widersteht Kinetik (−15 %), schwach gegen Laser (+25 %).
Intercepta Misiles (−30 %); neutro ante lo demás.|Intercepts Missiles (−30%); neutral to the rest.|Interceta Mísseis (−30 %); neutro perante o resto.|Intercepte les missiles (−30 %) ; neutre face au reste.|Fängt Raketen ab (−30 %); sonst neutral.
Repara un 10 % del casco por turno en cualquier lugar.|Repairs 10% of the hull per turn anywhere.|Repara 10 % do casco por turno em qualquer lugar.|Répare 10 % de la coque par tour où que ce soit.|Repariert überall 10 % der Hülle pro Runde.
Baterías|Batteries|Baterias|Batteries|Batterien
Muelle|Dock|Doca|Quai|Dock
Repara un 25 % por turno a tus naves en órbita.|Repairs your ships in orbit by 25% per turn.|Repara 25 % por turno às tuas naves em órbita.|Répare de 25 % par tour tes vaisseaux en orbite.|Repariert deine Schiffe im Orbit um 25 % pro Runde.
Radar|Radar|Radar|Radar|Radar
Colector|Collector|Coletor|Collecteur|Kollektor
Solo en gigantes gaseosos: extrae +5 de cristal por turno de la atmósfera.|Gas giants only: extracts +5 crystal per turn from the atmosphere.|Só em gigantes gasosos: extrai +5 de cristal por turno da atmosfera.|Géantes gazeuses uniquement : extrait +5 de cristal par tour de l’atmosphère.|Nur bei Gasriesen: gewinnt +5 Kristall pro Runde aus der Atmosphäre.
Lonja|Exchange|Bolsa de comércio|Comptoir|Handelsplatz
Centro comercial: recoge el comercio de los planetas cercanos (lente Comercio).|Trade hub: gathers trade from nearby planets (Trade map mode).|Centro comercial: recolhe o comércio dos planetas próximos (lente Comércio).|Centre commercial : recueille le commerce des planètes proches (vue Commerce).|Handelszentrum: sammelt den Handel naher Planeten (Kartenmodus Handel).
Combate con normalidad.|Fights normally.|Combate normalmente.|Combat normalement.|Kämpft normal.
Se retira a tu planeta más cercano si el enemigo es claramente más fuerte.|Withdraws to your nearest planet if the enemy is clearly stronger.|Retira-se para o teu planeta mais próximo se o inimigo for claramente mais forte.|Se replie vers ta planète la plus proche si l’ennemi est nettement plus fort.|Zieht sich zu deinem nächsten Planeten zurück, wenn der Feind klar stärker ist.
En órbita de un planeta enemigo sin naves que lo defiendan: −50 % de producción, la población baja y se pierden edificios.|Orbiting an enemy planet with no ships defending it: −50% output, population falls and buildings are lost.|Em órbita de um planeta inimigo sem naves a defendê-lo: −50 % de produção, a população desce e perdem-se edifícios.|En orbite d’une planète ennemie sans vaisseaux défenseurs : −50 % de production, la population baisse et des bâtiments sont perdus.|Im Orbit eines feindlichen Planeten ohne verteidigende Schiffe: −50 % Produktion, Bevölkerung sinkt, Gebäude gehen verloren.
Novata|Rookie|Novata|Novice|Neuling
Veterana|Veteran|Veterana|Vétéran|Veteran
Élite|Elite|Elite|Élite|Elite
Logístico|Logistician|Logístico|Logisticien|Logistiker
Las naves que lo acompañan reparan un 10 % por turno aunque estén lejos de casa.|Accompanying ships repair 10% per turn even far from home.|As naves que o acompanham reparam 10 % por turno mesmo longe de casa.|Les vaisseaux qui l’accompagnent se réparent de 10 % par tour même loin de chez eux.|Begleitende Schiffe reparieren sich auch fern der Heimat um 10 % pro Runde.
Pequeña|Small|Pequena|Petite|Klein
Media|Medium|Média|Moyenne|Mittel
Grande|Large|Grande|Grande|Groß
Fácil|Easy|Fácil|Facile|Leicht
Los rivales ingresan e investigan un 25 % menos.|Rivals earn and research 25% less.|Os rivais ganham e investigam 25 % menos.|Les rivaux gagnent et recherchent 25 % de moins.|Rivalen verdienen und forschen 25 % weniger.
Los rivales juegan con tus mismas reglas.|Rivals play by the same rules as you.|Os rivais jogam com as tuas mesmas regras.|Les rivaux jouent avec les mêmes règles que toi.|Rivalen spielen nach denselben Regeln wie du.
Difícil|Hard|Difícil|Difficile|Schwer
Los rivales ingresan un 18 % más e investigan un 15 % más.|Rivals earn 18% more and research 15% more.|Os rivais ganham 18 % mais e investigam 15 % mais.|Les rivaux gagnent 18 % de plus et recherchent 15 % de plus.|Rivalen verdienen 18 % und forschen 15 % mehr.
Brutal|Brutal|Brutal|Brutal|Brutal
Los rivales ingresan un 50 % más, investigan un 45 % más y empiezan con más créditos.|Rivals earn 50% more, research 45% more and start with more credits.|Os rivais ganham 50 % mais, investigam 45 % mais e começam com mais créditos.|Les rivaux gagnent 50 % de plus, recherchent 45 % de plus et commencent avec plus de crédits.|Rivalen verdienen 50 % mehr, forschen 45 % mehr und starten mit mehr Credits.
Un anillo de rocas ricas en hierro y níquel rodea la estrella.|A ring of rocks rich in iron and nickel circles the star.|Um anel de rochas ricas em ferro e níquel rodeia a estrela.|Un anneau de roches riches en fer et en nickel entoure l’étoile.|Ein Ring aus eisen- und nickelreichem Gestein umgibt den Stern.
Un pedrusco de metal casi puro del tamaño de una ciudad.|A city-sized boulder of almost pure metal.|Um pedregulho de metal quase puro do tamanho de uma cidade.|Un rocher de métal presque pur, grand comme une ville.|Ein stadtgroßer Brocken aus fast reinem Metall.
Vetas de cristal estratégico atraviesan esta roca errante.|Veins of strategic crystal run through this wandering rock.|Veios de cristal estratégico atravessam esta rocha errante.|Des veines de cristal stratégique traversent ce rocher errant.|Adern strategischen Kristalls durchziehen diesen wandernden Fels.
Hielo primordial y compuestos orgánicos de la formación del sistema.|Primordial ice and organic compounds from the system’s formation.|Gelo primordial e compostos orgânicos da formação do sistema.|Glace primordiale et composés organiques datant de la formation du système.|Ureis und organische Verbindungen aus der Entstehung des Systems.
Una nube de gas exótico y combustible pesado que se puede recolectar.|A cloud of exotic gas and heavy fuel that can be harvested.|Uma nuvem de gás exótico e combustível pesado que se pode recolher.|Un nuage de gaz exotique et de carburant lourd que l’on peut récolter.|Eine Wolke aus exotischem Gas und schwerem Treibstoff, die sich ernten lässt.
Una roca hueca tapizada de cristales que no existen en ningún planeta.|A hollow rock lined with crystals found on no planet.|Uma rocha oca forrada de cristais que não existem em nenhum planeta.|Un rocher creux tapissé de cristaux qui n’existent sur aucune planète.|Ein hohler Fels voller Kristalle, die es auf keinem Planeten gibt.
Un mundo enano de hielo y roca, demasiado pequeño para colonizarlo.|A dwarf world of ice and rock, too small to colonise.|Um mundo anão de gelo e rocha, demasiado pequeno para o colonizar.|Un monde nain de glace et de roche, trop petit pour être colonisé.|Eine Zwergwelt aus Eis und Fels, zu klein zum Besiedeln.
Los restos de una nave de una civilización desaparecida.|The remains of a ship from a vanished civilisation.|Os restos de uma nave de uma civilização desaparecida.|Les restes d’un vaisseau d’une civilisation disparue.|Die Überreste eines Schiffs einer untergegangenen Zivilisation.
Una singularidad diminuta y estable: fuente de materia oscura y física extrema.|A tiny, stable singularity: a source of dark matter and extreme physics.|Uma singularidade minúscula e estável: fonte de matéria escura e física extrema.|Une singularité minuscule et stable : source de matière noire et de physique extrême.|Eine winzige, stabile Singularität: Quelle dunkler Materie und extremer Physik.
Tratado de Desarme|Disarmament Treaty|Tratado de Desarmamento|Traité de désarmement|Abrüstungsvertrag
Los cruceros, destructores y acorazados cuestan +30 % más.|Cruisers, destroyers and battleships cost 30% more.|Os cruzadores, destróieres e couraçados custam +30 %.|Les croiseurs, destroyers et cuirassés coûtent 30 % de plus.|Kreuzer, Zerstörer und Schlachtschiffe kosten 30 % mehr.
Red Científica Común|Common Science Network|Rede Científica Comum|Réseau scientifique commun|Gemeinsames Forschungsnetz
Libre Comercio Galáctico|Galactic Free Trade|Comércio Livre Galáctico|Libre-échange galactique|Galaktischer Freihandel
Los acuerdos comerciales dan +25 cr/turno y +10 % ingresos globales.|Trade agreements give +25 cr/turn and +10% overall income.|Os acordos comerciais dão +25 cr/turno e +10 % de rendimentos globais.|Les accords commerciaux donnent +25 cr/tour et +10 % de revenus globaux.|Handelsabkommen bringen +25 Cr/Runde und +10 % Gesamteinnahmen.
Protección Planetaria|Planetary Protection|Proteção Planetária|Protection planétaire|Planetenschutz
Terraformación −30 % más barata y +10 % crecimiento en toda la galaxia.|Terraforming 30% cheaper and +10% growth across the galaxy.|Terraformação 30 % mais barata e +10 % de crescimento em toda a galáxia.|Terraformation 30 % moins chère et +10 % de croissance dans toute la galaxie.|Terraforming 30 % billiger und +10 % Wachstum in der ganzen Galaxie.
Pacto de Defensa Mutua|Mutual Defence Pact|Pacto de Defesa Mútua|Pacte de défense mutuelle|Gegenseitiger Verteidigungspakt
Movilización Galáctica|Galactic Mobilisation|Mobilização Galáctica|Mobilisation galactique|Galaktische Mobilmachung
Te han atacado: tu pueblo aguanta más.|You were attacked: your people hold out longer.|Foste atacado: o teu povo aguenta mais.|Tu as été attaqué : ton peuple tient plus longtemps.|Du wurdest angegriffen: Dein Volk hält länger durch.
Red de espías|Spy network|Rede de espiões|Réseau d’espions|Spionagenetz
Revela todos sus planetas y flotas durante 12 turnos.|Reveals all their planets and fleets for 12 turns.|Revela todos os seus planetas e frotas durante 12 turnos.|Révèle toutes ses planètes et flottes pendant 12 tours.|Zeigt 12 Runden lang alle Planeten und Flotten.
Robar ciencia|Steal science|Roubar ciência|Voler de la science|Forschung stehlen
Obtiene 120–240 de investigación (más si va por delante). 25 % riesgo de ser descubierto.|Gains 120–240 research (more if they are ahead). 25% risk of being caught.|Obtém 120–240 de investigação (mais se for à frente). 25 % de risco de ser descoberto.|Rapporte 120–240 de recherche (plus s’il est en avance). 25 % de risque d’être découvert.|Bringt 120–240 Forschung (mehr, wenn der Rivale voraus ist). 25 % Entdeckungsrisiko.
Sabotear defensas|Sabotage defences|Sabotar defesas|Saboter les défenses|Verteidigung sabotieren
Sembrar discordia|Sow discord|Semear discórdia|Semer la discorde|Zwietracht säen
Resta 35 de opinión entre este rival y otro imperio (puede romper alianzas o provocar guerras).|Lowers opinion between this rival and another empire by 35 (may break alliances or start wars).|Retira 35 de opinião entre este rival e outro império (pode romper alianças ou provocar guerras).|Retire 35 d’opinion entre ce rival et un autre empire (peut briser des alliances ou provoquer des guerres).|Senkt die Meinung zwischen diesem Rivalen und einem anderen Imperium um 35 (kann Bündnisse brechen oder Kriege auslösen).
Flota mercenaria|Mercenary fleet|Frota mercenária|Flotte de mercenaires|Söldnerflotte
Contrata 2 cruceros veteranos y 1 destructor en tu mundo natal al instante.|Hire 2 veteran cruisers and 1 destroyer at your homeworld instantly.|Contrata 2 cruzadores veteranos e 1 destróier no teu mundo natal de imediato.|Engage immédiatement 2 croiseurs vétérans et 1 destroyer sur ton monde d’origine.|Heuere sofort 2 Veteranenkreuzer und 1 Zerstörer auf deiner Heimatwelt an.
Compra 80 unidades de cristal a precio reducido (6 cr/u en lugar de 10).|Buy 80 units of crystal at a reduced price (6 cr each instead of 10).|Compra 80 unidades de cristal a preço reduzido (6 cr/u em vez de 10).|Achète 80 unités de cristal à prix réduit (6 cr/u au lieu de 10).|Kaufe 80 Kristall zum Sonderpreis (6 statt 10 Cr pro Einheit).
Adquiere una Reliquia ancestral que aún no posees.|Acquire an ancient Relic you do not yet own.|Adquire uma Relíquia ancestral que ainda não possuis.|Acquiers une relique ancestrale que tu ne possèdes pas encore.|Erwirb ein uraltes Relikt, das du noch nicht besitzt.
Comandante mercenario|Mercenary commander|Comandante mercenário|Commandant mercenaire|Söldnerkommandant
Contrata un Destructor de élite capitaneado por un almirante veterano.|Hire an elite Destroyer captained by a veteran admiral.|Contrata um Destróier de elite capitaneado por um almirante veterano.|Engage un Destroyer d’élite commandé par un amiral vétéran.|Heuere einen Elite-Zerstörer unter einem erfahrenen Admiral an.
Requiere nave armada · 50 %: botín de 180 créditos · 50 %: pierdes la nave|Requires an armed ship · 50%: loot of 180 credits · 50%: you lose the ship|Requer nave armada · 50 %: saque de 180 créditos · 50 %: perdes a nave|Nécessite un vaisseau armé · 50 % : butin de 180 crédits · 50 % : tu perds le vaisseau|Erfordert ein bewaffnetes Schiff · 50 %: Beute von 180 Credits · 50 %: Du verlierst das Schiff
Cuesta 30 créditos · +40 de investigación|Costs 30 credits · +40 research|Custa 30 créditos · +40 de investigação|Coûte 30 crédits · +40 de recherche|Kostet 30 Credits · +40 Forschung
Cuesta 80 cr · impuestos al 6 % en el planeta y +25 cohesión|Costs 80 cr · taxes at 6% on the planet and +25 cohesion|Custa 80 cr · impostos a 6 % no planeta e +25 coesão|Coûte 80 cr · impôts à 6 % sur la planète et +25 cohésion|Kostet 80 Cr · Steuern auf dem Planeten bei 6 % und +25 Zusammenhalt
Cuesta 90 cr · revela sus planetas y flotas durante 10 turnos|Costs 90 cr · reveals their planets and fleets for 10 turns|Custa 90 cr · revela os seus planetas e frotas durante 10 turnos|Coûte 90 cr · révèle ses planètes et flottes pendant 10 tours|Kostet 90 Cr · zeigt 10 Runden lang ihre Planeten und Flotten
Rompes el acuerdo · −35 opinión, −20 confianza y −10 confianza global|You break the agreement · −35 opinion, −20 trust and −10 global trust|Rompes o acordo · −35 opinião, −20 confiança e −10 confiança global|Tu romps l’accord · −35 opinion, −20 confiance et −10 confiance globale|Du brichst das Abkommen · −35 Meinung, −20 Vertrauen und −10 allgemeines Vertrauen
Cuesta 80 créditos · abre la bóveda en unos turnos|Costs 80 credits · opens the vault in a few turns|Custa 80 créditos · abre a cripta dentro de alguns turnos|Coûte 80 crédits · ouvre le caveau dans quelques tours|Kostet 80 Credits · öffnet das Gewölbe in einigen Runden
Cuesta 120 créditos · gran recompensa en unos turnos|Costs 120 credits · great reward in a few turns|Custa 120 créditos · grande recompensa dentro de alguns turnos|Coûte 120 crédits · grande récompense dans quelques tours|Kostet 120 Credits · große Belohnung in einigen Runden
Revela planetas cercanos y +60 créditos · cierra la cadena|Reveals nearby planets and +60 credits · ends the chain|Revela planetas próximos e +60 créditos · fecha a cadeia|Révèle des planètes proches et +60 crédits · termine la chaîne|Zeigt nahe Planeten und +60 Credits · beendet die Kette
Cuesta 60 créditos · gran avance biológico|Costs 60 credits · great biological breakthrough|Custa 60 créditos · grande avanço biológico|Coûte 60 crédits · grande avancée biologique|Kostet 60 Credits · großer biologischer Durchbruch
Cuesta 100 créditos · continúa hacia la alianza militar|Costs 100 credits · continues towards the military alliance|Custa 100 créditos · continua para a aliança militar|Coûte 100 crédits · mène à l’alliance militaire|Kostet 100 Credits · führt zum Militärbündnis
Cuesta 140 créditos · desbloquea a Adam Smasher o Weak Kingsley|Costs 140 credits · unlocks Adam Smasher or Weak Kingsley|Custa 140 créditos · desbloqueia Adam Smasher ou Weak Kingsley|Coûte 140 crédits · débloque Adam Smasher ou Weak Kingsley|Kostet 140 Credits · schaltet Adam Smasher oder Weak Kingsley frei
Rasgo «Murallas de Paradis» (+50 % defensas) · continúa la cadena|“Walls of Paradis” trait (+50% defences) · continues the chain|Traço «Muralhas de Paradis» (+50 % defesas) · continua a cadeia|Trait « Murailles de Paradis » (+50 % défenses) · poursuit la chaîne|Merkmal „Mauern von Paradis“ (+50 % Verteidigung) · setzt die Kette fort
Cuesta 120 créditos · decide el destino de Paradis y Marley|Costs 120 credits · decides the fate of Paradis and Marley|Custa 120 créditos · decide o destino de Paradis e Marley|Coûte 120 crédits · décide du destin de Paradis et de Marley|Kostet 120 Credits · entscheidet das Schicksal von Paradis und Marley
«Flota de Titanes» (tropa armada colosal) con Eren Jaeger · −15 opinión con rivales|“Titan Fleet” (colossal armed troops) with Eren Jaeger · −15 opinion with rivals|«Frota de Titãs» (tropa armada colossal) com Eren Jaeger · −15 opinião com rivais|« Flotte de Titans » (troupes armées colossales) avec Eren Jaeger · −15 opinion chez les rivaux|„Titanenflotte“ (kolossale bewaffnete Truppen) mit Eren Jaeger · −15 Meinung bei Rivalen
Cuesta 150 créditos y 20 cristal · prepara la botadura|Costs 150 credits and 20 crystal · prepares the launch|Custa 150 créditos e 20 cristal · prepara o lançamento|Coûte 150 crédits et 20 cristal · prépare le lancement|Kostet 150 Credits und 20 Kristall · bereitet den Stapellauf vor
Cuesta 400 cr y 35 cristal · nave colosal «Estrella Kyber» (850 casco, 125 ataque)|Costs 400 cr and 35 crystal · colossal ship “Kyber Star” (850 hull, 125 attack)|Custa 400 cr e 35 cristal · nave colossal «Estrela Kyber» (850 casco, 125 ataque)|Coûte 400 cr et 35 cristal · vaisseau colossal « Étoile Kyber » (850 coque, 125 attaque)|Kostet 400 Cr und 35 Kristall · Kolossalschiff „Kyber-Stern“ (850 Hülle, 125 Angriff)
Cuesta 110 créditos · accede a la armería del Anillo|Costs 110 credits · gives access to the Ring’s armoury|Custa 110 créditos · acede ao arsenal do Anel|Coûte 110 crédits · donne accès à l’armurerie de l’Anneau|Kostet 110 Credits · Zugang zur Waffenkammer des Rings
Por puntos|By points|Por pontos|Aux points|Nach Punkten
Tu imperio (tecla I)|Your empire (I key)|O teu império (tecla I)|Ton empire (touche I)|Dein Imperium (Taste I)
Opciones (tecla O)|Options (O key)|Opções (tecla O)|Options (touche O)|Optionen (Taste O)
Velocidad y cuándo se detiene|Speed and when it stops|Velocidade e quando para|Vitesse et moments d’arrêt|Tempo und wann es anhält
Desplegar suceso|Expand event|Abrir acontecimento|Déplier l’événement|Ereignis aufklappen
Plegar para ver el mapa (Esc)|Collapse to see the map (Esc)|Recolher para ver o mapa (Esc)|Replier pour voir la carte (Échap)|Einklappen, um die Karte zu sehen (Esc)
Cada especie prospera en una temperatura distinta y tiene sus propios rasgos. Los imperios rivales serán de otras especies.|Each species thrives at a different temperature and has its own traits. Rival empires will belong to other species.|Cada espécie prospera a uma temperatura diferente e tem os seus próprios traços. Os impérios rivais serão de outras espécies.|Chaque espèce prospère à une température différente et a ses propres traits. Les empires rivaux seront d’autres espèces.|Jede Spezies gedeiht bei einer anderen Temperatur und hat eigene Merkmale. Rivalen gehören anderen Spezies an.
Con la misma semilla, tamaño, forma y número de rivales se repite la misma galaxia. Déjala vacía para una galaxia nueva.|The same seed, size, shape and number of rivals repeat the same galaxy. Leave it empty for a new galaxy.|Com a mesma semente, tamanho, forma e número de rivais repete-se a mesma galáxia. Deixa-a vazia para uma galáxia nova.|La même graine, taille, forme et nombre de rivaux redonnent la même galaxie. Laisse vide pour une nouvelle galaxie.|Gleicher Startwert, Größe, Form und Rivalenzahl ergeben dieselbe Galaxie. Leer lassen für eine neue Galaxie.
Los turnos pasan solos hasta que ocurre algo importante. Puedes dar órdenes mientras tanto. Pulsa|Turns pass on their own until something important happens. You can give orders meanwhile. Press|Os turnos passam sozinhos até acontecer algo importante. Podes dar ordens entretanto. Prime|Les tours passent tout seuls jusqu’à un événement important. Tu peux donner des ordres entre-temps. Appuie sur|Runden laufen von selbst, bis etwas Wichtiges passiert. Du kannst währenddessen Befehle geben. Drücke
Intro|Enter|Enter|Entrée|Enter
para pausar o seguir.|to pause or continue.|para pausar ou continuar.|pour mettre en pause ou continuer.|zum Pausieren oder Fortfahren.
Los sucesos con decisión, los primeros contactos y las declaraciones de guerra siempre lo detienen.|Events with a decision, first contacts and declarations of war always stop it.|Os acontecimentos com decisão, os primeiros contactos e as declarações de guerra param-no sempre.|Les événements à choix, les premiers contacts et les déclarations de guerre l’arrêtent toujours.|Ereignisse mit Entscheidung, Erstkontakte und Kriegserklärungen halten es immer an.
es un juego original de estrategia espacial por turnos para un jugador.|is an original single-player turn-based space strategy game.|é um jogo original de estratégia espacial por turnos para um jogador.|est un jeu original de stratégie spatiale au tour par tour pour un joueur.|ist ein originelles rundenbasiertes Weltraumstrategiespiel für einen Spieler.
Ilustraciones originales de portada, planetas, naves, retratos de especies, sucesos y recursos integradas en el juego.|Original artwork for the cover, planets, ships, species portraits, events and resources is built into the game.|Ilustrações originais de capa, planetas, naves, retratos de espécies, acontecimentos e recursos integradas no jogo.|Illustrations originales de la couverture, des planètes, vaisseaux, portraits d’espèces, événements et ressources intégrées au jeu.|Originalillustrationen für Titelbild, Planeten, Schiffe, Spezies, Ereignisse und Ressourcen sind im Spiel enthalten.
Código fuente: github.com/JeshuaJC-dev/4X-galactic-design|Source code: github.com/JeshuaJC-dev/4X-galactic-design|Código-fonte: github.com/JeshuaJC-dev/4X-galactic-design|Code source : github.com/JeshuaJC-dev/4X-galactic-design|Quellcode: github.com/JeshuaJC-dev/4X-galactic-design
Repetir el tutorial|Replay the tutorial|Repetir o tutorial|Refaire le tutoriel|Tutorial wiederholen
Clima ideal:|Ideal climate:|Clima ideal:|Climat idéal :|Ideales Klima:
Puntos disponibles:|Points available:|Pontos disponíveis:|Points disponibles :|Verfügbare Punkte:
Crea tu propia especie y elige sus rasgos|Create your own species and choose its traits|Cria a tua própria espécie e escolhe os seus traços|Crée ta propre espèce et choisis ses traits|Erschaffe deine eigene Spezies und wähle ihre Merkmale
Nombre, color, clima ideal y sistema de puntos equilibrado.|Name, colour, ideal climate and a balanced point system.|Nome, cor, clima ideal e sistema de pontos equilibrado.|Nom, couleur, climat idéal et système de points équilibré.|Name, Farbe, ideales Klima und ein ausgewogenes Punktesystem.
Tu partida actual se guarda sola en cada turno. Usa las ranuras locales o guarda un archivo|Your current game saves itself every turn. Use the local slots or save a file|O teu jogo atual guarda-se sozinho em cada turno. Usa os espaços locais ou guarda um ficheiro|Ta partie est sauvegardée à chaque tour. Utilise les emplacements locaux ou enregistre un fichier|Dein Spiel wird jede Runde automatisch gespeichert. Nutze die lokalen Plätze oder speichere eine Datei
en tu nube (Drive, OneDrive, iCloud…).|in your cloud (Drive, OneDrive, iCloud…).|na tua nuvem (Drive, OneDrive, iCloud…).|dans ton cloud (Drive, OneDrive, iCloud…).|in deiner Cloud (Drive, OneDrive, iCloud …).
Archivo JSON (copia en la nube)|JSON file (cloud copy)|Ficheiro JSON (cópia na nuvem)|Fichier JSON (copie dans le cloud)|JSON-Datei (Cloud-Kopie)
Descarga tu partida como archivo|Download your game as a file|Descarrega o teu jogo como ficheiro|Télécharge ta partie dans un fichier|Lade dein Spiel als Datei herunter
para guardarla en Google Drive, OneDrive, iCloud o llevarla a otro dispositivo, y cárgala de nuevo cuando quieras.|to keep it in Google Drive, OneDrive or iCloud, or take it to another device, and load it again whenever you like.|para o guardar no Google Drive, OneDrive, iCloud ou levá-lo para outro dispositivo, e carrega-o de novo quando quiseres.|pour la garder sur Google Drive, OneDrive, iCloud ou l’emporter sur un autre appareil, et recharge-la quand tu veux.|um sie in Google Drive, OneDrive oder iCloud zu sichern oder auf ein anderes Gerät mitzunehmen, und lade sie jederzeit wieder.
Texto rápido (portapapeles)|Quick text (clipboard)|Texto rápido (área de transferência)|Texte rapide (presse-papiers)|Schnelltext (Zwischenablage)
Generar y copiar texto|Generate and copy text|Gerar e copiar texto|Générer et copier le texte|Text erzeugen und kopieren
Importar texto|Import text|Importar texto|Importer un texte|Text importieren
Ya sabes construir, investigar, colonizar y moverte por la galaxia. Puedes seguir jugando aquí para practicar o volver al menú y empezar tu partida.|You now know how to build, research, colonise and move around the galaxy. You can keep playing here to practise or go back to the menu and start your game.|Já sabes construir, investigar, colonizar e mover-te pela galáxia. Podes continuar a jogar aqui para praticar ou voltar ao menu e começar o teu jogo.|Tu sais maintenant construire, rechercher, coloniser et te déplacer dans la galaxie. Tu peux continuer ici pour t’entraîner ou revenir au menu et commencer ta partie.|Du kannst jetzt bauen, forschen, kolonisieren und dich durch die Galaxie bewegen. Übe hier weiter oder kehre zum Menü zurück und starte dein Spiel.
Gobernadores:|Governors:|Governadores:|Gouverneurs :|Gouverneure:
Mayores ingresos|Highest income|Maiores rendimentos|Revenus les plus élevés|Höchste Einnahmen
Mayores laboratorios|Largest laboratories|Maiores laboratórios|Plus grands laboratoires|Größte Labore
Mayores minas|Largest mines|Maiores minas|Plus grandes mines|Größte Minen
Mayores colonias|Largest colonies|Maiores colónias|Plus grandes colonies|Größte Kolonien
Los planetas conectados a tu red comercial comparten mineral automáticamente dentro de tu ancho de banda. Los cargueros en Logística automática amplían la red.|Planets connected to your trade network share minerals automatically within your bandwidth. Freighters on Automatic logistics extend the network.|Os planetas ligados à tua rede comercial partilham minério automaticamente dentro da tua largura de banda. Os cargueiros em Logística automática ampliam a rede.|Les planètes reliées à ton réseau commercial partagent automatiquement le minerai dans la limite de ta bande passante. Les cargos en Logistique automatique étendent le réseau.|Mit deinem Handelsnetz verbundene Planeten teilen Erz automatisch innerhalb deiner Bandbreite. Frachter mit automatischer Logistik erweitern das Netz.
Vetas propias|Your veins|Veios próprios|Tes gisements|Eigene Adern
Ninguno de tus planetas tiene veta.|None of your planets has a vein.|Nenhum dos teus planetas tem veio.|Aucune de tes planètes n’a de gisement.|Keiner deiner Planeten hat eine Ader.
Mineral estratégico para cruceros, destructores, acorazados y estaciones de nivel 3. Se extrae en planetas con veta, con Colectores en gigantes gaseosos, o en Diplomacia → Mercado.|Strategic mineral for cruisers, destroyers, battleships and level 3 stations. Mined on planets with a vein, with Collectors on gas giants, or bought in Diplomacy → Market.|Minério estratégico para cruzadores, destróieres, couraçados e estações de nível 3. Extrai-se em planetas com veio, com Coletores em gigantes gasosos, ou em Diplomacia → Mercado.|Minerai stratégique pour croiseurs, destroyers, cuirassés et stations de niveau 3. S’extrait sur les planètes à gisement, avec des Collecteurs sur les géantes gazeuses, ou dans Diplomatie → Marché.|Strategisches Mineral für Kreuzer, Zerstörer, Schlachtschiffe und Stationen der Stufe 3. Abbau auf Planeten mit Ader, mit Kollektoren bei Gasriesen oder über Diplomatie → Markt.
Recurso estratégico para destructores, acorazados, arcologías y megaproyectos. Se extrae en gigantes gaseosos, planetas con veta, nubes de deuterio o en Mercado.|Strategic resource for destroyers, battleships, arcologies and megaprojects. Extracted at gas giants, planets with a vein, deuterium clouds or bought on the Market.|Recurso estratégico para destróieres, couraçados, arcologias e megaprojetos. Extrai-se em gigantes gasosos, planetas com veio, nuvens de deutério ou no Mercado.|Ressource stratégique pour destroyers, cuirassés, arcologies et mégaprojets. S’extrait sur les géantes gazeuses, les planètes à gisement, les nuages de deutérium ou au Marché.|Strategische Ressource für Zerstörer, Schlachtschiffe, Arkologien und Megaprojekte. Gewinnung bei Gasriesen, Planeten mit Ader, Deuteriumwolken oder auf dem Markt.
Recurso muy raro para acorazados y megaproyectos avanzados. Se extrae en planetas con veta, microagujeros negros o en Mercado.|Very rare resource for battleships and advanced megaprojects. Extracted on planets with a vein, at micro black holes or bought on the Market.|Recurso muito raro para couraçados e megaprojetos avançados. Extrai-se em planetas com veio, microburacos negros ou no Mercado.|Ressource très rare pour cuirassés et mégaprojets avancés. S’extrait sur les planètes à gisement, les micro-trous noirs ou au Marché.|Sehr seltene Ressource für Schlachtschiffe und fortgeschrittene Megaprojekte. Gewinnung auf Planeten mit Ader, bei Mikro-Schwarzen-Löchern oder auf dem Markt.
Capacidad naval = 4 + 1 por planeta. Las naves por encima pagan un 3 % de su precio por turno; las estaciones pagan siempre.|Naval capacity = 4 + 1 per planet. Ships above it pay 3% of their price per turn; stations always pay.|Capacidade naval = 4 + 1 por planeta. As naves acima pagam 3 % do seu preço por turno; as estações pagam sempre.|Capacité navale = 4 + 1 par planète. Les vaisseaux au-delà paient 3 % de leur prix par tour ; les stations paient toujours.|Flottenkapazität = 4 + 1 pro Planet. Schiffe darüber kosten 3 % ihres Preises pro Runde; Stationen zahlen immer.
Se gasta en Doctrinas y Edictos. Clic para abrir.|Spent on Doctrines and Edicts. Click to open.|Gasta-se em Doutrinas e Éditos. Clica para abrir.|Se dépense en Doctrines et Édits. Clique pour ouvrir.|Wird für Doktrinen und Edikte ausgegeben. Zum Öffnen klicken.
Especie personalizada.|Custom species.|Espécie personalizada.|Espèce personnalisée.|Eigene Spezies.
Bienvenida|Welcome|Boas-vindas|Bienvenue|Willkommen
Tu mundo natal|Your homeworld|O teu mundo natal|Ton monde natal|Deine Heimatwelt
El panel del planeta|The planet panel|O painel do planeta|Le panneau de la planète|Das Planetenfenster
Construye|Build|Constrói|Construis|Baue
La barra superior|The top bar|A barra superior|La barre supérieure|Die obere Leiste
Investiga|Research|Investiga|Recherche|Forsche
Coloniza|Colonise|Coloniza|Colonise|Kolonisiere
Funda la colonia|Found the colony|Funda a colónia|Fonde la colonie|Gründe die Kolonie
Explora|Explore|Explora|Explore|Erkunde
La galaxia|The galaxy|A galáxia|La galaxie|Die Galaxie
Diplomacia y victoria|Diplomacy and victory|Diplomacia e vitória|Diplomatie et victoire|Diplomatie und Sieg
sin explorar|unexplored|por explorar|inexploré|unerforscht
Ver el sistema en el mapa|See the system on the map|Ver o sistema no mapa|Voir le système sur la carte|System auf der Karte zeigen
Gráfica de la partida|Game chart|Gráfico do jogo|Graphique de la partie|Spieldiagramm
La estación trabaja sola cada turno. Si otro imperio se queda con el sistema, también se quedará con ella. La Ingeniería mejora su rendimiento.|The station works on its own every turn. If another empire takes the system, it takes the station too. Engineering improves its output.|A estação trabalha sozinha em cada turno. Se outro império ficar com o sistema, também ficará com ela. A Engenharia melhora o seu rendimento.|La station travaille seule à chaque tour. Si un autre empire prend le système, il la prend aussi. L’Ingénierie améliore son rendement.|Die Station arbeitet jede Runde von selbst. Übernimmt ein anderes Imperium das System, bekommt es auch sie. Technik verbessert ihren Ertrag.
Envía un explorador o nave cerca para descubrir si es habitable y sus recursos.|Send a scout or ship nearby to discover whether it is habitable and what resources it has.|Envia um explorador ou nave para perto para descobrir se é habitável e os seus recursos.|Envoie un éclaireur ou un vaisseau à proximité pour savoir si elle est habitable et connaître ses ressources.|Schicke einen Erkunder oder ein Schiff in die Nähe, um Bewohnbarkeit und Ressourcen herauszufinden.
Solo aparecen los imperios con los que has contactado.|Only empires you have contacted are shown.|Só aparecem os impérios que já contactaste.|Seuls les empires que tu as contactés apparaissent.|Es erscheinen nur Imperien, zu denen du Kontakt hast.
Aún no ha pasado nada destacable.|Nothing notable has happened yet.|Ainda não aconteceu nada de notável.|Rien de notable ne s’est encore produit.|Noch ist nichts Bemerkenswertes passiert.
Relaciones con otros imperios y Consejo Galáctico|Relations with other empires and Galactic Council|Relações com outros impérios e Conselho Galáctico|Relations avec les autres empires et Conseil galactique|Beziehungen zu anderen Imperien und Galaktischer Rat
Mercado galáctico, precios y red comercial|Galactic market, prices and trade network|Mercado galáctico, preços e rede comercial|Marché galactique, prix et réseau commercial|Galaktischer Markt, Preise und Handelsnetz
Diario de situaciones y registro|Situation log and history|Diário de situações e registo|Journal des situations et historique|Lagebuch und Protokoll
Daño por ronda de combate (hasta 10 rondas por batalla)|Damage per combat round (up to 10 rounds per battle)|Dano por ronda de combate (até 10 rondas por batalha)|Dégâts par manche de combat (jusqu’à 10 manches par bataille)|Schaden pro Kampfrunde (bis zu 10 Runden je Schlacht)
Puntos de casco|Hull points|Pontos de casco|Points de coque|Hüllenpunkte
Alcance por turno|Range per turn|Alcance por turno|Portée par tour|Reichweite pro Runde
Encarga una nave igual en tu astillero más cercano|Orders an identical ship at your nearest shipyard|Encomenda uma nave igual no teu estaleiro mais próximo|Commande un vaisseau identique à ton chantier le plus proche|Bestellt ein gleiches Schiff in deiner nächsten Werft
Pone en cola en el astillero más cercano|Queues it at the nearest shipyard|Põe em fila no estaleiro mais próximo|Met en file au chantier le plus proche|Reiht es in der nächsten Werft ein
Minas / Fábricas / Laboratorios / Defensas|Mines / Factories / Laboratories / Defences|Minas / Fábricas / Laboratórios / Defesas|Mines / Usines / Laboratoires / Défenses|Minen / Fabriken / Labore / Verteidigung
Dejan de pagarte tributo y de luchar en tus guerras (+25 opinión).|They stop paying you tribute and fighting in your wars (+25 opinion).|Deixam de te pagar tributo e de lutar nas tuas guerras (+25 opinião).|Ils cessent de te verser un tribut et de combattre dans tes guerres (+25 opinion).|Sie zahlen keinen Tribut mehr und kämpfen nicht mehr in deinen Kriegen (+25 Meinung).
Compra 150 de mineral a este imperio (+4 opinión)|Buy 150 minerals from this empire (+4 opinion)|Compra 150 de minério a este império (+4 opinião)|Achète 150 de minerai à cet empire (+4 opinion)|Kaufe 150 Erz von diesem Imperium (+4 Meinung)
Vende 150 de mineral a este imperio (+4 opinión)|Sell 150 minerals to this empire (+4 opinion)|Vende 150 de minério a este império (+4 opinião)|Vends 150 de minerai à cet empire (+4 opinion)|Verkaufe 150 Erz an dieses Imperium (+4 Meinung)
Compra +160 de investigación aprovechando su ventaja tecnológica|Buy +160 research by drawing on their technological lead|Compra +160 de investigação aproveitando a sua vantagem tecnológica|Achète +160 de recherche grâce à son avance technologique|Kaufe +160 Forschung dank ihres technologischen Vorsprungs
Permite cruzar sus sistemas en rutas estelares sin alianza.|Lets you cross their systems on star routes without an alliance.|Permite atravessar os seus sistemas em rotas estelares sem aliança.|Permet de traverser ses systèmes sur les routes stellaires sans alliance.|Erlaubt die Durchfahrt durch ihre Systeme ohne Bündnis.
Os defendéis mutuamente si un tercero ataca y compartís fronteras.|You defend each other if a third party attacks and share borders.|Defendem-se mutuamente se um terceiro atacar e partilham fronteiras.|Vous vous défendez mutuellement si un tiers attaque et partagez vos frontières.|Ihr verteidigt einander bei Angriffen Dritter und teilt eure Grenzen.
Proteges a un imperio más débil (+12 opinión).|You protect a weaker empire (+12 opinion).|Proteges um império mais fraco (+12 opinião).|Tu protèges un empire plus faible (+12 opinion).|Du schützt ein schwächeres Imperium (+12 Meinung).
Requiere opinión ≥ 60. Comparte sensores, fronteras, +15 cr/t y defensa mutua.|Requires opinion ≥ 60. Shares sensors, borders, +15 cr/t and mutual defence.|Requer opinião ≥ 60. Partilha sensores, fronteiras, +15 cr/t e defesa mútua.|Nécessite une opinion ≥ 60. Partage capteurs, frontières, +15 cr/t et défense mutuelle.|Erfordert Meinung ≥ 60. Teilt Sensoren, Grenzen, +15 Cr/R und gegenseitige Verteidigung.
Corta acuerdos y resta 15 cr/t a su economía (+8 opinión con sus enemigos en guerra).|Cuts agreements and takes 15 cr/t from their economy (+8 opinion with their wartime enemies).|Corta acordos e retira 15 cr/t à sua economia (+8 opinião com os seus inimigos em guerra).|Rompt les accords et retire 15 cr/t à son économie (+8 opinion chez ses ennemis en guerre).|Beendet Abkommen und kostet ihre Wirtschaft 15 Cr/R (+8 Meinung bei ihren Kriegsgegnern).
Colonos que desembarcan|Colonists landing|Colonos que desembarcam|Colons qui débarquent|Landende Kolonisten
Mineral que desembarca|Minerals unloaded|Minério que desembarca|Minerai débarqué|Entladenes Erz
Enfoque|Focus|Foco|Orientation|Schwerpunkt
Historial de precios|Price history|Histórico de preços|Historique des prix|Preisverlauf
Ctrl+F|Ctrl+F|Ctrl+F|Ctrl+F|Strg+F
Veta de mineral de cada planeta|Mineral vein of each planet|Veio de minério de cada planeta|Gisement de minerai de chaque planète|Erzader jedes Planeten
Habitabilidad para tu especie|Habitability for your species|Habitabilidade para a tua espécie|Habitabilité pour ton espèce|Bewohnbarkeit für deine Spezies
Relaciones diplomáticas y amenazas|Diplomatic relations and threats|Relações diplomáticas e ameaças|Relations diplomatiques et menaces|Diplomatische Beziehungen und Bedrohungen
Biosfera|Biosphere|Biosfera|Biosphère|Biosphäre
Obstáculo|Obstacle|Obstáculo|Obstacle|Hindernis
Rasgos planetarios, nebulosas y agujeros de gusano|Planetary traits, nebulae and wormholes|Traços planetários, nebulosas e buracos de verme|Traits planétaires, nébuleuses et trous de ver|Planetenmerkmale, Nebel und Wurmlöcher
Agujero de gusano|Wormhole|Buraco de verme|Trou de ver|Wurmloch
Ruta comercial cortada|Trade route cut|Rota comercial cortada|Route commerciale coupée|Handelsroute unterbrochen
Cada nivel suma casco, ataque y un hueco de módulo.|Each level adds hull, attack and a module slot.|Cada nível soma casco, ataque e um espaço de módulo.|Chaque niveau ajoute de la coque, de l’attaque et un emplacement de module.|Jede Stufe bringt Hülle, Angriff und einen Modulplatz.
Estudiarla da ciencia y permite aprovecharla (dobla sus ventajas). Erradicarla quita todo su efecto y baja la estabilidad 15 puntos durante 10 turnos.|Studying it gives science and lets you harness it (doubles its benefits). Eradicating it removes all its effects and lowers stability by 15 for 10 turns.|Estudá-la dá ciência e permite aproveitá-la (duplica as suas vantagens). Erradicá-la retira todo o seu efeito e baixa a estabilidade 15 pontos durante 10 turnos.|L’étudier donne de la science et permet de l’exploiter (double ses avantages). L’éradiquer supprime tous ses effets et baisse la stabilité de 15 points pendant 10 tours.|Erforschen bringt Forschung und erlaubt die Nutzung (doppelte Vorteile). Ausrotten hebt alle Effekte auf und senkt die Stabilität 10 Runden lang um 15.
Solo se despeja un obstáculo a la vez.|Only one obstacle is cleared at a time.|Só se remove um obstáculo de cada vez.|On ne dégage qu’un obstacle à la fois.|Es wird immer nur ein Hindernis geräumt.
Equilibrado|Balanced|Equilibrado|Équilibré|Ausgewogen
Excavar restos antiguos|Excavate ancient remains|Escavar restos antigos|Fouiller des vestiges anciens|Uralte Überreste ausgraben
Activo|Active|Ativo|Actif|Aktiv
Construyendo|Building|A construir|En construction|Im Bau
Proyecto de terraformación|Terraforming project|Projeto de terraformação|Projet de terraformation|Terraforming-Projekt
Alguna nave no tiene ruta hasta aquí.|Some ship has no route to here.|Alguma nave não tem rota até aqui.|Un vaisseau n’a pas de route jusqu’ici.|Ein Schiff hat keine Route hierher.
El tipo de mundo, su habitabilidad, su veta de mineral y posibles rasgos permanecen ocultos hasta que entre en el alcance de tus sensores.|Its world type, habitability, mineral vein and possible traits stay hidden until it comes within range of your sensors.|O tipo de mundo, a sua habitabilidade, o seu veio de minério e possíveis traços permanecem ocultos até entrar no alcance dos teus sensores.|Son type, son habitabilité, son gisement et ses éventuels traits restent cachés tant qu’elle n’est pas à portée de tes capteurs.|Welttyp, Bewohnbarkeit, Erzader und mögliche Merkmale bleiben verborgen, bis die Welt in Reichweite deiner Sensoren ist.
Envía un|Send a|Envia um|Envoie un|Schicke einen
Veta de gas exótico|Exotic gas vein|Veio de gás exótico|Gisement de gaz exotique|Ader exotischen Gases
Veta de materia oscura|Dark matter vein|Veio de matéria escura|Gisement de matière noire|Ader dunkler Materie
En red logística (ancho restante:|On the logistics network (bandwidth left:|Na rede logística (largura restante:|Dans le réseau logistique (bande restante :|Im Logistiknetz (freie Bandbreite:
Aislado de la red logística: solo puedes usar mineral local hasta conectar una Lonja o liberar la ruta.|Cut off from the logistics network: you can only use local minerals until you connect an Exchange or free the route.|Isolado da rede logística: só podes usar minério local até ligares uma Bolsa de comércio ou libertares a rota.|Isolée du réseau logistique : tu ne peux utiliser que le minerai local tant que tu n’as pas relié un Comptoir ou libéré la route.|Vom Logistiknetz getrennt: Du kannst nur örtliches Erz nutzen, bis ein Handelsplatz angebunden oder die Route frei ist.
Veta superficial agotada: tus minas siguen produciendo al|Surface vein exhausted: your mines keep producing at|Veio superficial esgotado: as tuas minas continuam a produzir a|Gisement de surface épuisé : tes mines produisent encore à|Oberflächenader erschöpft: Deine Minen fördern weiter mit
por extracción profunda y reciclaje.|through deep mining and recycling.|por extração profunda e reciclagem.|grâce à l’extraction profonde et au recyclage.|durch Tiefenabbau und Recycling.
Tienes|You have|Tens|Tu as|Du hast
Este planeta no tiene superficie especial, ruinas ni proyectos disponibles ahora mismo. Los megaproyectos aparecen cuando tienes astillero y suficiente ciencia.|This planet has no special surface, ruins or projects available right now. Megaprojects appear once you have a shipyard and enough science.|Este planeta não tem superfície especial, ruínas nem projetos disponíveis neste momento. Os megaprojetos aparecem quando tens estaleiro e ciência suficiente.|Cette planète n’a ni surface particulière, ni ruines, ni projets disponibles pour l’instant. Les mégaprojets apparaissent quand tu as un chantier et assez de science.|Dieser Planet hat derzeit keine besondere Oberfläche, Ruinen oder Projekte. Megaprojekte erscheinen mit einer Werft und genug Forschung.
Elige un casco y equipa sus ranuras: las|Choose a hull and fit its slots:|Escolhe um casco e equipa as suas ranhuras: as|Choisis une coque et équipe ses emplacements : les|Wähle einen Rumpf und bestücke seine Plätze:
deciden el daño y su tipo, las|decide the damage and its type,|decidem o dano e o seu tipo, as|décident des dégâts et de leur type, les|bestimmen Schaden und Schadensart,
el casco y qué armas resisten, y los|the hull and which weapons it resists, and|o casco e a que armas resistem, e os|la coque et les armes auxquelles elle résiste, et les|die Hülle und welchen Waffen sie widersteht, und
dan ventajas especiales. Tus plantillas aparecen en el Astillero de cada planeta.|give special benefits. Your templates appear in each planet’s Shipyard.|dão vantagens especiais. Os teus modelos aparecem no Estaleiro de cada planeta.|donnent des avantages spéciaux. Tes modèles apparaissent dans le Chantier de chaque planète.|bringen besondere Vorteile. Deine Vorlagen erscheinen in der Werft jedes Planeten.
Gigante gaseoso: no habitable.|Gas giant: uninhabitable.|Gigante gasoso: não habitável.|Géante gazeuse : inhabitable.|Gasriese: unbewohnbar.
Transferencia nave ⇄ planeta|Ship ⇄ planet transfer|Transferência nave ⇄ planeta|Transfert vaisseau ⇄ planète|Transfer Schiff ⇄ Planet
Aplicar transferencia|Apply transfer|Aplicar transferência|Appliquer le transfert|Transfer ausführen
El deslizador es la cantidad que quedará a bordo. Un planeta conserva siempre 5k de población.|The slider is the amount that will stay on board. A planet always keeps 5k of population.|O cursor é a quantidade que ficará a bordo. Um planeta conserva sempre 5k de população.|Le curseur indique la quantité qui restera à bord. Une planète garde toujours 5k de population.|Der Regler zeigt die Menge, die an Bord bleibt. Ein Planet behält immer 5k Einwohner.
Necesitas colonos a bordo para fundar una colonia.|You need colonists on board to found a colony.|Precisas de colonos a bordo para fundar uma colónia.|Il te faut des colons à bord pour fonder une colonie.|Du brauchst Kolonisten an Bord, um eine Kolonie zu gründen.
Colonos|Colonists|Colonos|Colons|Kolonisten
Este mundo pertenece a otro imperio.|This world belongs to another empire.|Este mundo pertence a outro império.|Ce monde appartient à un autre empire.|Diese Welt gehört einem anderen Imperium.
Transporte de tropas: no combate. Llévalo a un planeta enemigo sin defensas orbitales y pulsa «Desembarcar tropas» en su panel.|Troop transport: does not fight. Take it to an enemy planet without orbital defences and press “Land troops” in its panel.|Transporte de tropas: não combate. Leva-o a um planeta inimigo sem defesas orbitais e prime «Desembarcar tropas» no seu painel.|Transport de troupes : ne combat pas. Amène-le sur une planète ennemie sans défenses orbitales et appuie sur « Débarquer les troupes » dans son panneau.|Truppentransporter: kämpft nicht. Bring ihn zu einem feindlichen Planeten ohne Orbitalverteidigung und drücke dort „Truppen landen“.
Carga y descarga en órbita de un planeta.|Loads and unloads in orbit of a planet.|Carrega e descarrega em órbita de um planeta.|Charge et décharge en orbite d’une planète.|Lädt und entlädt im Orbit eines Planeten.
Mantenimiento si superas la capacidad|Upkeep if you exceed capacity|Manutenção se excederes a capacidade|Entretien si tu dépasses la capacité|Unterhalt bei Überschreitung der Kapazität
Toca un planeta para mover la flota: viajan juntas a la velocidad de la más lenta.|Click a planet to move the fleet: ships travel together at the speed of the slowest.|Clica num planeta para mover a frota: viajam juntas à velocidade da mais lenta.|Clique sur une planète pour déplacer la flotte : les vaisseaux voyagent ensemble à la vitesse du plus lent.|Klicke auf einen Planeten, um die Flotte zu bewegen: Alle reisen mit dem Tempo des langsamsten Schiffs.
Censo galáctico · planetas por imperio|Galactic census · planets per empire|Censo galáctico · planetas por império|Recensement galactique · planètes par empire|Galaktische Zählung · Planeten je Imperium
Gobernador planetario|Planetary governor|Governador planetário|Gouverneur planétaire|Planetengouverneur
construye minas, fábricas, laboratorios, defensas y edificios únicos siguiendo la|builds mines, factories, laboratories, defences and unique buildings following the|constrói minas, fábricas, laboratórios, defesas e edifícios únicos seguindo a|construit mines, usines, laboratoires, défenses et bâtiments uniques selon la|baut Minen, Fabriken, Labore, Verteidigung und einzigartige Gebäude gemäß der
especialización|specialisation|especialização|spécialisation|Spezialisierung
de la colonia, despeja obstáculos, estudia biosferas provechosas e inicia excavaciones o terraformaciones cuando el tesoro supera tu|of the colony, clears obstacles, studies useful biospheres and starts digs or terraforming when the treasury exceeds your|da colónia, remove obstáculos, estuda biosferas proveitosas e inicia escavações ou terraformações quando o tesouro supera a tua|de la colonie, dégage les obstacles, étudie les biosphères utiles et lance fouilles ou terraformations quand le trésor dépasse ta|der Kolonie, räumt Hindernisse, erforscht nützliche Biosphären und beginnt Ausgrabungen oder Terraforming, sobald die Kasse größer ist als deine
Adapta el armamento y la defensa de tus flotas estándar para contrarrestar a tus rivales o a la Crisis.|Adapts the weapons and defences of your standard fleets to counter your rivals or the Crisis.|Adapta o armamento e a defesa das tuas frotas padrão para contrariar os teus rivais ou a Crise.|Adapte l’armement et la défense de tes flottes standard pour contrer tes rivaux ou la Crise.|Passt Waffen und Verteidigung deiner Standardflotten an Rivalen oder die Krise an.
Activar un edicto cuesta|Activating an edict costs|Ativar um édito custa|Activer un édit coûte|Ein Edikt zu aktivieren kostet
y mantiene un coste por turno. Si tu cohesión llega a 0, los edictos se suspenden.|and has a cost per turn. If your cohesion reaches 0, edicts are suspended.|e mantém um custo por turno. Se a tua coesão chegar a 0, os éditos são suspensos.|et a un coût par tour. Si ta cohésion tombe à 0, les édits sont suspendus.|und verursacht laufende Kosten pro Runde. Fällt dein Zusammenhalt auf 0, werden Edikte ausgesetzt.
Sin reliquias todavía|No relics yet|Ainda sem relíquias|Pas encore de reliques|Noch keine Relikte
Excava planetas propios con|Excavate your planets with|Escava planetas próprios com|Fouille tes planètes dotées de|Grabe eigene Planeten aus mit
¡Elige una Senda de Ascensión permanente para tu imperio!|Choose a permanent Ascension Path for your empire!|Escolhe uma Senda de Ascensão permanente para o teu império!|Choisis une Voie d’ascension permanente pour ton empire !|Wähle einen dauerhaften Aufstiegspfad für dein Imperium!
Árboles de doctrina|Doctrine trees|Árvores de doutrina|Arbres de doctrine|Doktrinbäume
Se constituirá automáticamente en cuanto establezcas contacto diplomático con otros imperios.|It will be formed automatically as soon as you make diplomatic contact with other empires.|Constituir-se-á automaticamente assim que estabeleceres contacto diplomático com outros impérios.|Il se constituera automatiquement dès que tu auras établi un contact diplomatique avec d’autres empires.|Er entsteht automatisch, sobald du diplomatischen Kontakt zu anderen Imperien hast.
Leyes galácticas activas|Active galactic laws|Leis galácticas ativas|Lois galactiques en vigueur|Geltende galaktische Gesetze
Ninguna ley aprobada todavía.|No law passed yet.|Ainda nenhuma lei aprovada.|Aucune loi adoptée pour l’instant.|Noch kein Gesetz verabschiedet.
Aún no hay historial de precios.|No price history yet.|Ainda não há histórico de preços.|Pas encore d’historique des prix.|Noch kein Preisverlauf.
Programa compras o ventas por turno con precio límite y tope de almacén. Las compras respetan tu reserva protegida (|Schedule purchases or sales per turn with a price limit and storage cap. Purchases respect your protected reserve (|Programa compras ou vendas por turno com preço limite e teto de armazém. As compras respeitam a tua reserva protegida (|Programme des achats ou ventes par tour avec prix limite et plafond de stock. Les achats respectent ta réserve protégée (|Plane Käufe oder Verkäufe pro Runde mit Preisgrenze und Lagerobergrenze. Käufe achten auf deine geschützte Reserve (
Reserva:|Reserve:|Reserva:|Réserve :|Reserve:
Ancho de banda usado:|Bandwidth used:|Largura de banda usada:|Bande passante utilisée :|Genutzte Bandbreite:
Encuentra sus naves o planetas para establecer contacto.|Find their ships or planets to make contact.|Encontra as suas naves ou planetas para estabelecer contacto.|Trouve ses vaisseaux ou planètes pour établir le contact.|Finde ihre Schiffe oder Planeten, um Kontakt aufzunehmen.
Este imperio ha sido eliminado.|This empire has been eliminated.|Este império foi eliminado.|Cet empire a été éliminé.|Dieses Imperium wurde ausgelöscht.
Doctrina táctica:|Tactical doctrine:|Doutrina tática:|Doctrine tactique :|Taktische Doktrin:
Se está haciendo fuerte: si te guarda rencor, se independizará.|It is growing strong: if it resents you, it will break away.|Está a ficar forte: se te guardar rancor, tornar-se-á independente.|Il se renforce : s’il t’en veut, il prendra son indépendance.|Er wird stark: Hegt er Groll gegen dich, macht er sich unabhängig.
Reclaman tu sistema|They claim your system|Reivindicam o teu sistema|Ils revendiquent ton système|Sie beanspruchen dein System
Esperan unos turnos antes de volver a negociar.|They will wait a few turns before negotiating again.|Esperam alguns turnos antes de voltar a negociar.|Ils attendent quelques tours avant de renégocier.|Sie warten einige Runden, bevor sie wieder verhandeln.
Base activa en|Active base at|Base ativa em|Base active à|Aktive Basis bei
Pagar peaje (120 cr · 15 t)|Pay toll (120 cr · 15 t)|Pagar portagem (120 cr · 15 t)|Payer le péage (120 cr · 15 t)|Wegzoll zahlen (120 Cr · 15 R)
Nexo activo en|Active Nexus at|Nexo ativo em|Nexus actif à|Aktiver Nexus bei
Sin bonos ni penalizaciones específicas.|No specific bonuses or penalties.|Sem bónus nem penalizações específicas.|Aucun bonus ni malus particulier.|Keine besonderen Boni oder Mali.
Defensa|Defence|Defesa|Défense|Verteidigung
vacía|empty|vazia|vide|leer
Las naves tienen posturas distintas.|The ships have different stances.|As naves têm posturas diferentes.|Les vaisseaux ont des postures différentes.|Die Schiffe haben unterschiedliche Haltungen.
Esta es una galaxia de práctica: pequeña, sin piratas ni sorpresas. Diriges {0} desde {1}. Empiezas viendo el interior de tu sistema estelar: tu planeta, sus vecinos y los objetos que lo rodean. Tu partida real queda guardada aparte y no se toca.|This is a practice galaxy: small, with no pirates or surprises. You lead {0} from {1}. You start by looking inside your star system: your planet, its neighbours and the objects around it. Your real game is saved separately and is not touched.|Esta é uma galáxia de treino: pequena, sem piratas nem surpresas. Diriges {0} a partir de {1}. Começas a ver o interior do teu sistema estelar: o teu planeta, os seus vizinhos e os objetos que o rodeiam. O teu jogo real fica guardado à parte e não é alterado.|Voici une galaxie d’entraînement : petite, sans pirates ni surprises. Tu diriges {0} depuis {1}. Tu commences à l’intérieur de ton système stellaire : ta planète, ses voisines et les objets qui l’entourent. Ta vraie partie est enregistrée à part et reste intacte.|Dies ist eine Übungsgalaxie: klein, ohne Piraten oder Überraschungen. Du führst {0} von {1} aus. Du beginnst im Inneren deines Sternensystems: dein Planet, seine Nachbarn und die Objekte ringsum. Dein echtes Spiel ist getrennt gespeichert und bleibt unberührt.
Selecciona {0} en la lista o tocándolo en el mapa.|Select {0} in the list or by clicking it on the map.|Seleciona {0} na lista ou clicando nele no mapa.|Sélectionne {0} dans la liste ou en cliquant dessus sur la carte.|Wähle {0} in der Liste oder durch Anklicken auf der Karte.
Se divide en pestañas: Resumen (población, impuestos, mineral), Edificios, Astillero y Más (superficie y proyectos). Pasa el ratón por cualquier cifra o botón para ver su detalle y su coste.|It has tabs: Summary (population, taxes, minerals), Buildings, Shipyard and More (surface and projects). Hover over any figure or button to see its details and cost.|Divide-se em separadores: Resumo (população, impostos, minério), Edifícios, Estaleiro e Mais (superfície e projetos). Passa o rato por qualquer número ou botão para ver o detalhe e o custo.|Il est divisé en onglets : Résumé (population, impôts, minerai), Bâtiments, Chantier naval et Plus (surface et projets). Survole un chiffre ou un bouton pour voir son détail et son coût.|Es hat Reiter: Übersicht (Bevölkerung, Steuern, Erz), Gebäude, Werft und Mehr (Oberfläche und Projekte). Fahre über eine Zahl oder Schaltfläche, um Details und Kosten zu sehen.
Las minas dan mineral, las fábricas créditos y los laboratorios ciencia. Cada tarjeta muestra cuánto gana la siguiente y su coste con el icono de cada recurso (en rojo, lo que te falta). Construye dos edificios cualesquiera.|Mines give minerals, factories credits and laboratories science. Each card shows what the next one adds and its cost with each resource’s icon (in red, what you lack). Build any two buildings.|As minas dão minério, as fábricas créditos e os laboratórios ciência. Cada carta mostra quanto rende a seguinte e o seu custo com o ícone de cada recurso (a vermelho, o que te falta). Constrói dois edifícios quaisquer.|Les mines donnent du minerai, les usines des crédits et les laboratoires de la science. Chaque carte indique le gain du suivant et son coût avec l’icône de chaque ressource (en rouge, ce qui te manque). Construis deux bâtiments au choix.|Minen liefern Erz, Fabriken Credits und Labore Forschung. Jede Karte zeigt den Ertrag des nächsten Gebäudes und seine Kosten mit Ressourcensymbolen (rot: was dir fehlt). Baue zwei beliebige Gebäude.
En la pestaña Astillero cada nave indica para qué sirve, su daño, casco, velocidad, coste y mantenimiento. Más adelante podrás crear tus propias naves de guerra con el Diseñador (tecla {0}). Construye un Explorador.|In the Shipyard tab each ship shows its purpose, damage, hull, speed, cost and upkeep. Later you can create your own warships with the Designer ({0} key). Build a Scout.|No separador Estaleiro cada nave indica para que serve, o seu dano, casco, velocidade, custo e manutenção. Mais tarde poderás criar as tuas próprias naves de guerra com o Projetista (tecla {0}). Constrói um Explorador.|Dans l’onglet Chantier naval, chaque vaisseau indique son rôle, ses dégâts, sa coque, sa vitesse, son coût et son entretien. Plus tard, tu pourras créer tes propres vaisseaux de guerre avec le Concepteur (touche {0}). Construis un Éclaireur.|Im Reiter Werft zeigt jedes Schiff Zweck, Schaden, Hülle, Tempo, Kosten und Unterhalt. Später kannst du im Designer (Taste {0}) eigene Kriegsschiffe entwerfen. Baue einen Späher.
Pasa el ratón sobre tus créditos: verás de dónde vienen y en qué se gastan. Lo mismo con ciencia, mineral, población y flota.|Hover over your credits: you will see where they come from and what they are spent on. The same goes for science, minerals, population and fleet.|Passa o rato sobre os teus créditos: verás de onde vêm e em que se gastam. O mesmo com ciência, minério, população e frota.|Survole tes crédits : tu verras d’où ils viennent et où ils partent. De même pour la science, le minerai, la population et la flotte.|Fahre über deine Credits: Du siehst, woher sie kommen und wofür sie ausgegeben werden. Dasselbe gilt für Forschung, Erz, Bevölkerung und Flotte.
Selecciona el colonizador (ya lleva colonos) y haz clic derecho sobre {0}, el mundo templado de tu sistema, para enviarlo (en el móvil, tócalo y elige «Mover nave aquí»). La vista Clima del mapa muestra la habitabilidad.|Select the colony ship (it already carries colonists) and right-click {0}, the temperate world in your system, to send it (on mobile, tap it and choose “Move ship here”). The Climate map view shows habitability.|Seleciona o colonizador (já leva colonos) e clica com o botão direito em {0}, o mundo temperado do teu sistema, para o enviar (no telemóvel, toca nele e escolhe «Mover nave para aqui»). A vista Clima do mapa mostra a habitabilidade.|Sélectionne le vaisseau colonial (il transporte déjà des colons) et fais un clic droit sur {0}, le monde tempéré de ton système, pour l’envoyer (sur mobile, touche-le et choisis « Déplacer le vaisseau ici »). La vue Climat de la carte montre l’habitabilité.|Wähle das Kolonieschiff (es hat schon Kolonisten an Bord) und klicke mit rechts auf {0}, die gemäßigte Welt deines Systems, um es loszuschicken (mobil: antippen und „Schiff hierher bewegen“ wählen). Die Kartenansicht Klima zeigt die Bewohnbarkeit.
Cuando hayas dado tus órdenes, pasa el turno (también con la tecla {0}). Tus naves se mueven y verás cuántos turnos les faltan.|Once you have given your orders, end the turn (also with the {0} key). Your ships move and you will see how many turns they have left.|Quando tiveres dado as tuas ordens, passa o turno (também com a tecla {0}). As tuas naves movem-se e verás quantos turnos lhes faltam.|Une fois tes ordres donnés, termine le tour (ou touche {0}). Tes vaisseaux se déplacent et tu verras combien de tours il leur reste.|Wenn du deine Befehle gegeben hast, beende die Runde (auch mit der Taste {0}). Deine Schiffe bewegen sich, und du siehst, wie viele Runden noch fehlen.
Pasa turnos hasta que el colonizador llegue a {0}. Entonces selecciónalo y usa «Colonizar»: tú eliges cuántos colonos dejas; el resto sigue a bordo para otra colonia.|End turns until the colony ship reaches {0}. Then select it and use “Colonise”: you choose how many colonists to leave; the rest stay on board for another colony.|Passa turnos até o colonizador chegar a {0}. Depois seleciona-o e usa «Colonizar»: tu escolhes quantos colonos deixas; os restantes ficam a bordo para outra colónia.|Passe des tours jusqu’à ce que le vaisseau colonial arrive à {0}. Sélectionne-le alors et utilise « Coloniser » : tu choisis combien de colons laisser ; les autres restent à bord pour une autre colonie.|Beende Runden, bis das Kolonieschiff {0} erreicht. Wähle es dann aus und nutze „Kolonisieren“: Du bestimmst, wie viele Kolonisten bleiben; der Rest bleibt für eine weitere Kolonie an Bord.
Selecciona el explorador y activa su exploración automática: descubrirá planetas y anomalías por su cuenta.|Select the scout and turn on automatic exploration: it will discover planets and anomalies on its own.|Seleciona o explorador e ativa a sua exploração automática: descobrirá planetas e anomalias por conta própria.|Sélectionne l’éclaireur et active son exploration automatique : il découvrira seul planètes et anomalies.|Wähle den Späher und schalte die automatische Erkundung ein: Er entdeckt Planeten und Anomalien von selbst.
Pulsa «Vista galáctica» (o la tecla {0}) para ver la galaxia entera. Allí, haz clic en una estrella para entrar en su sistema; {1} o Esc te devuelven fuera. Tu explorador irá revelando los sistemas cercanos.|Press “Galaxy view” (or the {0} key) to see the whole galaxy. There, click a star to enter its system; {1} or Esc take you back out. Your scout will gradually reveal nearby systems.|Prime «Vista galáctica» (ou a tecla {0}) para ver a galáxia inteira. Aí, clica numa estrela para entrar no seu sistema; {1} ou Esc levam-te de volta para fora. O teu explorador irá revelando os sistemas próximos.|Appuie sur « Vue galactique » (ou la touche {0}) pour voir toute la galaxie. Là, clique sur une étoile pour entrer dans son système ; {1} ou Échap te ramènent dehors. Ton éclaireur révélera peu à peu les systèmes proches.|Drücke „Galaxieansicht“ (oder die Taste {0}), um die ganze Galaxie zu sehen. Klicke dort auf einen Stern, um sein System zu öffnen; {1} oder Esc bringen dich wieder hinaus. Dein Späher deckt nach und nach nahe Systeme auf.
Aquí aparece lo que necesita tu atención: naves sin órdenes, enemigos cerca, astilleros libres… Tócalos para ir directamente.|What needs your attention appears here: ships without orders, nearby enemies, idle shipyards… Click them to go straight there.|Aqui aparece o que precisa da tua atenção: naves sem ordens, inimigos próximos, estaleiros livres… Clica neles para ires diretamente.|Ici apparaît ce qui demande ton attention : vaisseaux sans ordres, ennemis proches, chantiers libres… Clique dessus pour y aller directement.|Hier erscheint, was deine Aufmerksamkeit braucht: Schiffe ohne Befehle, nahe Feinde, freie Werften … Klicke darauf, um direkt dorthin zu springen.
Con Auto los turnos pasan solos hasta que ocurre algo importante. Con el botón de ajustes eliges la velocidad y qué lo detiene.|With Auto, turns pass on their own until something important happens. The settings button lets you choose the speed and what stops it.|Com Auto os turnos passam sozinhos até acontecer algo importante. Com o botão de definições escolhes a velocidade e o que o faz parar.|Avec Auto, les tours passent seuls jusqu’à un événement important. Le bouton de réglages permet de choisir la vitesse et ce qui l’arrête.|Mit Auto laufen die Runden von selbst, bis etwas Wichtiges passiert. Über die Einstellungen wählst du Tempo und Haltepunkte.
En Diplomacia tratas con los imperios que conozcas; en la puntuación ves tu puesto y cómo ganar. En Opciones puedes cambiar el idioma y las teclas, y en Ayuda tienes el resumen de todas las reglas. ¡Suerte, comandante!|In Diplomacy you deal with the empires you know; the score shows your rank and how to win. In Options you can change the language and keys, and Help summarises all the rules. Good luck, commander!|Em Diplomacia tratas com os impérios que conheces; na pontuação vês o teu lugar e como ganhar. Em Opções podes mudar o idioma e as teclas, e em Ajuda tens o resumo de todas as regras. Boa sorte, comandante!|En Diplomatie, tu traites avec les empires que tu connais ; le score montre ton rang et comment gagner. Dans Options, tu peux changer la langue et les touches, et l’Aide résume toutes les règles. Bonne chance, commandant !|Unter Diplomatie verhandelst du mit bekannten Imperien; die Punktzahl zeigt deinen Rang und den Weg zum Sieg. In den Optionen änderst du Sprache und Tasten, die Hilfe fasst alle Regeln zusammen. Viel Glück, Kommandant!
Mover nave aquí|Move ship here|Mover nave para aqui|Déplacer le vaisseau ici|Schiff hierher bewegen
Saltar|Skip|Saltar|Passer|Überspringen
Terminar|Finish|Terminar|Terminer|Fertig
Salir|Exit|Sair|Quitter|Beenden
Se avanza solo cuando lo hagas.|It moves on by itself once you do it.|Avança sozinho quando o fizeres.|La suite s’affiche dès que c’est fait.|Es geht von selbst weiter, sobald du es getan hast.
Tutorial · {0}/{1}|Tutorial · {0}/{1}|Tutorial · {0}/{1}|Tutoriel · {0}/{1}|Tutorial · {0}/{1}
tu mundo natal|your homeworld|o teu mundo natal|ton monde natal|deiner Heimatwelt
el planeta marcado|the marked planet|o planeta marcado|la planète indiquée|den markierten Planeten
su destino|its destination|o seu destino|sa destination|sein Ziel
Ley Marcial|Martial Law|Lei Marcial|Loi martiale|Kriegsrecht
pob. máx.|max. pop.|pop. máx.|pop. max.|max. Bev.
límite de defensas|defence limit|limite de defesas|limite de défenses|Verteidigungslimit
−15 % crecimiento (se purifica al terraformar)|−15% growth (purified by terraforming)|−15 % crescimento (purifica-se ao terraformar)|−15 % croissance (purifiée par terraformation)|−15 % Wachstum (durch Terraforming gereinigt)
+25° de tolerancia térmica · +20 % fábricas y minería.|+25° thermal tolerance · +20% factories and mining.|+25° de tolerância térmica · +20 % fábricas e mineração.|+25° de tolérance thermique · +20 % usines et extraction.|+25° Temperaturtoleranz · +20 % Fabriken und Bergbau.
−15 % coste de naves y edificios planetarios.|−15% cost of ships and planetary buildings.|−15 % custo de naves e edifícios planetários.|−15 % coût des vaisseaux et des bâtiments planétaires.|−15 % Kosten für Schiffe und Planetengebäude.
+15° tolerancia térmica y +15 % crecimiento.|+15° thermal tolerance and +15% growth.|+15° tolerância térmica e +15 % crescimento.|+15° de tolérance thermique et +15 % de croissance.|+15° Temperaturtoleranz und +15 % Wachstum.
+35 % sensores y +15 % velocidad de flotas.|+35% sensors and +15% fleet speed.|+35 % sensores e +15 % velocidade das frotas.|+35 % capteurs et +15 % vitesse des flottes.|+35 % Sensoren und +15 % Flottentempo.
+25 % peso diplomático y +3 cohesión/turno.|+25% diplomatic weight and +3 cohesion/turn.|+25 % peso diplomático e +3 coesão/turno.|+25 % de poids diplomatique et +3 cohésion/tour.|+25 % diplomatisches Gewicht und +3 Zusammenhalt/Runde.
+130 créditos/turno en este planeta.|+130 credits/turn on this planet.|+130 créditos/turno neste planeta.|+130 crédits/tour sur cette planète.|+130 Credits/Runde auf diesem Planeten.
+150 de alcance de sensores.|+150 sensor range.|+150 de alcance de sensores.|+150 de portée des capteurs.|+150 Sensorreichweite.
Una segunda estrella gira junto a la principal.|A second star orbits the main one.|Uma segunda estrela gira junto à principal.|Une seconde étoile tourne autour de la principale.|Ein zweiter Stern umkreist den Hauptstern.
Un astro muerto barre el sistema con haces de radiación.|A dead star sweeps the system with beams of radiation.|Um astro morto varre o sistema com feixes de radiação.|Un astre mort balaie le système de faisceaux de radiations.|Ein toter Stern überstreicht das System mit Strahlungskegeln.
Nubes de gas ionizado envuelven las órbitas.|Clouds of ionised gas shroud the orbits.|Nuvens de gás ionizado envolvem as órbitas.|Des nuages de gaz ionisé enveloppent les orbites.|Wolken ionisierten Gases umhüllen die Bahnen.
Descargas eléctricas recorren el sistema.|Electrical discharges sweep through the system.|Descargas elétricas percorrem o sistema.|Des décharges électriques parcourent le système.|Elektrische Entladungen durchziehen das System.
Restos ricos en metales de un planeta que nunca llegó a formarse.|Metal-rich remains of a planet that never came to be.|Restos ricos em metais de um planeta que nunca chegou a formar-se.|Restes riches en métaux d’une planète qui ne s’est jamais formée.|Metallreiche Reste eines Planeten, der nie entstand.
+5 % minería y crecimiento · más objetos|+5% mining and growth · more objects|+5 % mineração e crescimento · mais objetos|+5 % extraction et croissance · plus d’objets|+5 % Bergbau und Wachstum · mehr Objekte
Un disco de polvo y rocas en plena formación.|A disc of dust and rock still taking shape.|Um disco de poeira e rochas em plena formação.|Un disque de poussière et de roches en pleine formation.|Eine Scheibe aus Staub und Gestein in voller Entstehung.
La estrella escupe llamaradas que alimentan la industria.|The star spits flares that power industry.|A estrela cospe labaredas que alimentam a indústria.|L’étoile crache des éruptions qui alimentent l’industrie.|Der Stern schleudert Eruptionen, die die Industrie speisen.
Un halo de hielo rodea el sistema.|A halo of ice surrounds the system.|Um halo de gelo rodeia o sistema.|Un halo de glace entoure le système.|Ein Halo aus Eis umgibt das System.
Los restos de un anillo artificial de una era olvidada.|The remains of an artificial ring from a forgotten age.|Os restos de um anel artificial de uma era esquecida.|Les vestiges d’un anneau artificiel d’une ère oubliée.|Die Überreste eines künstlichen Rings aus vergessener Zeit.
+80 capacidad logística por turno y +15 % valor comercial.|+80 logistics capacity per turn and +15% trade value.|+80 capacidade logística por turno e +15 % valor comercial.|+80 de capacité logistique par tour et +15 % de valeur commerciale.|+80 Logistikkapazität pro Runde und +15 % Handelswert.
+20 % contra Escudos, Blindaje y Placas; −30 % contra Punto de defensa.|+20% against Shields, Armour and Plating; −30% against Point defence.|+20 % contra Escudos, Blindagem e Placas; −30 % contra Defesa de ponto.|+20 % contre boucliers, blindage et plaques ; −30 % contre la défense rapprochée.|+20 % gegen Schilde, Panzerung und Platten; −30 % gegen Punktverteidigung.
+40 % de daño en su ranura, sin afinidades. Cuesta cristal.|+40% damage in its slot, no affinities. Costs crystal.|+40 % de dano na sua ranhura, sem afinidades. Custa cristal.|+40 % de dégâts dans son emplacement, sans affinités. Coûte du cristal.|+40 % Schaden auf seinem Platz, keine Affinitäten. Kostet Kristall.
+35 % de casco en su ranura y −4 % de velocidad. Sin afinidades.|+35% hull in its slot and −4% speed. No affinities.|+35 % de casco na sua ranhura e −4 % de velocidade. Sem afinidades.|+35 % de coque dans son emplacement et −4 % de vitesse. Sans affinités.|+35 % Hülle auf seinem Platz und −4 % Tempo. Keine Affinitäten.
+15 % de velocidad.|+15% speed.|+15 % de velocidade.|+15 % de vitesse.|+15 % Tempo.
+50 % de alcance de sensores.|+50% sensor range.|+50 % de alcance de sensores.|+50 % de portée des capteurs.|+50 % Sensorreichweite.
+25 % daño vs Blindaje · −15 % vs Escudos|+25% damage vs Armour · −15% vs Shields|+25 % dano vs Blindagem · −15 % vs Escudos|+25 % dégâts contre blindage · −15 % contre boucliers|+25 % Schaden gegen Panzerung · −15 % gegen Schilde
+25 % daño vs Escudos · −15 % vs Blindaje|+25% damage vs Shields · −15% vs Armour|+25 % dano vs Escudos · −15 % vs Blindagem|+25 % dégâts contre boucliers · −15 % contre blindage|+25 % Schaden gegen Schilde · −15 % gegen Panzerung
+20 % daño vs Escudos y Blindaje · −30 % vs Punto de defensa|+20% damage vs Shields and Armour · −30% vs Point defence|+20 % dano vs Escudos e Blindagem · −30 % vs Defesa de ponto|+20 % dégâts contre boucliers et blindage · −30 % contre défense rapprochée|+20 % Schaden gegen Schilde und Panzerung · −30 % gegen Punktverteidigung
−20 % de daño recibido y −10 % de ataque.|−20% damage taken and −10% attack.|−20 % de dano sofrido e −10 % de ataque.|−20 % de dégâts subis et −10 % d’attaque.|−20 % erlittener Schaden und −10 % Angriff.
+15 % de ataque a las naves que lo acompañan.|+15% attack for accompanying ships.|+15 % de ataque às naves que o acompanham.|+15 % d’attaque pour les vaisseaux qui l’accompagnent.|+15 % Angriff für begleitende Schiffe.
−15 % de daño recibido por las naves que lo acompañan.|−15% damage taken by accompanying ships.|−15 % de dano sofrido pelas naves que o acompanham.|−15 % de dégâts subis par les vaisseaux qui l’accompagnent.|−15 % erlittener Schaden für begleitende Schiffe.
+15 % investigación para imperios en paz con la mayoría.|+15% research for empires at peace with most others.|+15 % investigação para impérios em paz com a maioria.|+15 % recherche pour les empires en paix avec la majorité.|+15 % Forschung für Imperien, die mit den meisten Frieden haben.
−15 % coste de naves de guerra y +10 % ataque, pero −10 % ingresos.|−15% warship cost and +10% attack, but −10% income.|−15 % custo de naves de guerra e +10 % ataque, mas −10 % rendimentos.|−15 % coût des vaisseaux de guerre et +10 % attaque, mais −10 % revenus.|−15 % Kriegsschiffkosten und +10 % Angriff, aber −10 % Einnahmen.
Investigación completada|Research completed|Investigação concluída|Recherche terminée|Forschung abgeschlossen
del Vacío|of the Void|do Vazio|du Vide|der Leere
Activar música ambiental espacial|Turn on ambient space music|Ativar música ambiente espacial|Activer la musique d’ambiance spatiale|Sphärische Hintergrundmusik einschalten
Avanzar turnos solo ({0})|Advance turns automatically ({0})|Avançar turnos sozinho ({0})|Avancer les tours tout seul ({0})|Runden automatisch ablaufen lassen ({0})
Velocidad: un turno cada {0} s|Speed: one turn every {0} s|Velocidade: um turno a cada {0} s|Vitesse : un tour toutes les {0} s|Tempo: eine Runde alle {0} s
−{0} % mantenimiento de naves|−{0}% ship upkeep|−{0} % manutenção das naves|−{0} % entretien des vaisseaux|−{0} % Schiffsunterhalt
+{0} % mantenimiento de naves|+{0}% ship upkeep|+{0} % manutenção das naves|+{0} % entretien des vaisseaux|+{0} % Schiffsunterhalt
−{0} % casco de naves|−{0}% ship hull|−{0} % casco das naves|−{0} % coque des vaisseaux|−{0} % Schiffshülle
+{0} % casco de naves|+{0}% ship hull|+{0} % casco das naves|+{0} % coque des vaisseaux|+{0} % Schiffshülle
−{0} % coste de naves|−{0}% ship cost|−{0} % custo das naves|−{0} % coût des vaisseaux|−{0} % Schiffskosten
+{0} % coste de naves|+{0}% ship cost|+{0} % custo das naves|+{0} % coût des vaisseaux|+{0} % Schiffskosten
Tamaño de la galaxia|Galaxy size|Tamanho da galáxia|Taille de la galaxie|Größe der Galaxie
{0} planetas|{0} planets|{0} planetas|{0} planètes|{0} Planeten
{0} sin órd.|{0} idle|{0} sem ord.|{0} sans ordre|{0} o. Befehl
Enfoque: {0}|Focus: {0}|Foco: {0}|Orientation : {0}|Schwerpunkt: {0}
Galaxia pequeña|Small galaxy|Galáxia pequena|Petite galaxie|Kleine Galaxie
Galaxia media|Medium galaxy|Galáxia média|Galaxie moyenne|Mittlere Galaxie
Galaxia grande|Large galaxy|Galáxia grande|Grande galaxie|Große Galaxie
Galaxia enorme|Huge galaxy|Galáxia enorme|Galaxie immense|Riesige Galaxie
dificultad fácil|easy difficulty|dificuldade fácil|difficulté facile|Schwierigkeit leicht
dificultad normal|normal difficulty|dificuldade normal|difficulté normale|Schwierigkeit normal
dificultad difícil|hard difficulty|dificuldade difícil|difficulté difficile|Schwierigkeit schwer
dificultad brutal|brutal difficulty|dificuldade brutal|difficulté brutale|Schwierigkeit brutal
Siguiente rasgo: {0} cohesión|Next trait: {0} cohesion|Próximo traço: {0} coesão|Prochain trait : {0} cohésion|Nächstes Merkmal: {0} Zusammenhalt
{0} cohesión|{0} cohesion|{0} coesão|{0} cohésion|{0} Zusammenhalt
+{0} % minería y fábricas|+{0}% mining and factories|+{0} % mineração e fábricas|+{0} % extraction et usines|+{0} % Bergbau und Fabriken
+{0} % ataque y −{1} % coste de naves|+{0}% attack and −{1}% ship cost|+{0} % ataque e −{1} % custo das naves|+{0} % attaque et −{1} % coût des vaisseaux|+{0} % Angriff und −{1} % Schiffskosten
Aliado con {0}|Allied with {0}|Aliado com {0}|Allié à {0}|Verbündet mit {0}
En guerra con {0}|At war with {0}|Em guerra com {0}|En guerre contre {0}|Im Krieg mit {0}
rechazarían|would refuse|recusariam|refuseraient|würden ablehnen
aceptarían|would accept|aceitariam|accepteraient|würden annehmen
pagarían|would pay|pagariam|paieraient|würden zahlen
se negarían|would refuse|recusar-se-iam|refuseraient|würden sich weigern
Parecido al tuyo|Similar to yours|Parecido com o teu|Semblable au tien|Ähnlich wie deine
Fría|Cold|Fria|Froide|Kühl
Fría ({0})|Cold ({0})|Fria ({0})|Froide ({0})|Kühl ({0})
Fría {0}|Cold {0}|Fria {0}|Froide {0}|Kühl {0}
{0} de {1}|{0} of {1}|{0} de {1}|{0} sur {1}|{0} von {1}
Próxima sesión del Consejo en {0} turno(s).|Next Council session in {0} turn(s).|Próxima sessão do Conselho em {0} turno(s).|Prochaine session du Conseil dans {0} tour(s).|Nächste Ratssitzung in {0} Runde(n).
+25 % fuerza a las defensas planetarias en toda la galaxia.|+25% planetary defence strength across the galaxy.|+25 % de força para as defesas planetárias em toda a galáxia.|+25 % de force pour les défenses planétaires dans toute la galaxie.|+25 % Stärke der Planetenverteidigung in der ganzen Galaxie.
{0} cr/turno. Red logística: {1}/{2} min/t. Alcance {3}.|{0} cr/turn. Logistics network: {1}/{2} min/t. Range {3}.|{0} cr/turno. Rede logística: {1}/{2} min/t. Alcance {3}.|{0} cr/tour. Réseau logistique : {1}/{2} min/t. Portée {3}.|{0} Cr/Runde. Logistiknetz: {1}/{2} Erz/R. Reichweite {3}.
) y los imperios de la IA también mueven los precios del mercado.|) and AI empires also move market prices.|) e os impérios da IA também mexem nos preços do mercado.|) et les empires de l’IA font aussi bouger les prix du marché.|), und auch KI-Imperien bewegen die Marktpreise.
min/t · Comercio ×{0}. {1} fuera de red.|min/t · Trade ×{0}. {1} off the network.|min/t · Comércio ×{0}. {1} fora da rede.|min/t · Commerce ×{0}. {1} hors réseau.|Erz/R · Handel ×{0}. {1} außerhalb des Netzes.
min/t · Comercio ×{0}.|min/t · Trade ×{0}.|min/t · Comércio ×{0}.|min/t · Commerce ×{0}.|Erz/R · Handel ×{0}.
Turno {0} de {1}|Turn {0} of {1}|Turno {0} de {1}|Tour {0} sur {1}|Runde {0} von {1}
quedan {0}|{0} left|faltam {0}|{0} restants|noch {0}
Economía|Economy|Economia|Économie|Wirtschaft
{0}.º de {1}|#{0} of {1}|{0}.º de {1}|{0}e sur {1}|Platz {0} von {1}
Te faltan {0} puntos para alcanzar a {1}.|You need {0} more points to catch up with {1}.|Faltam-te {0} pontos para alcançar {1}.|Il te manque {0} points pour rattraper {1}.|Dir fehlen {0} Punkte, um {1} einzuholen.
Plantillas de naves de guerra|Warship templates|Modelos de naves de guerra|Modèles de vaisseaux de guerre|Kriegsschiffvorlagen
en órbita de {0}|orbiting {0}|em órbita de {0}|en orbite de {0}|im Orbit von {0}
{0} al/turno|{0} ly/turn|{0} al/turno|{0} al/tour|{0} Lj/Runde
Toca un planeta en el mapa para enviarla.|Click a planet on the map to send it.|Clica num planeta no mapa para a enviar.|Clique sur une planète de la carte pour l’envoyer.|Klicke auf der Karte auf einen Planeten, um es loszuschicken.
Toca un planeta en el mapa para enviarla o haz clic derecho sobre él.|Click a planet on the map to send it, or right-click it.|Clica num planeta no mapa para a enviar ou clica nele com o botão direito.|Clique sur une planète de la carte pour l’envoyer, ou fais un clic droit dessus.|Klicke auf der Karte auf einen Planeten, um es loszuschicken, oder klicke ihn mit rechts an.
Mejorar en el astillero de {0}|Upgrade at the {0} shipyard|Melhorar no estaleiro de {0}|Améliorer au chantier de {0}|In der Werft von {0} verbessern
Mejora disponible ({0}): llévala a un astillero propio para modernizarla.|Upgrade available ({0}): take it to one of your shipyards to modernise it.|Melhoria disponível ({0}): leva-a a um estaleiro teu para a modernizar.|Amélioration disponible ({0}) : amène-le dans un de tes chantiers pour le moderniser.|Verbesserung verfügbar ({0}): Bring es zum Modernisieren in eine deiner Werften.
casco {0}|hull {0}|casco {0}|coque {0}|Hülle {0}
vel. {0}|speed {0}|vel. {0}|vit. {0}|Tempo {0}
Nave|Ship|Nave|Vaisseau|Schiff
Planeta {0}|Planet {0}|Planeta {0}|Planète {0}|Planet {0}
Diseño estándar: {0} (sigue tu doctrina táctica).|Standard design: {0} (follows your tactical doctrine).|Desenho padrão: {0} (segue a tua doutrina tática).|Modèle standard : {0} (suit ta doctrine tactique).|Standardentwurf: {0} (folgt deiner taktischen Doktrin).
Láser ×{0}|Laser ×{0}|Laser ×{0}|Laser ×{0}|Laser ×{0}
Cinética ×{0}|Kinetic ×{0}|Cinética ×{0}|Cinétique ×{0}|Kinetik ×{0}
Misiles ×{0}|Missiles ×{0}|Mísseis ×{0}|Missiles ×{0}|Raketen ×{0}
Escudos ×{0}|Shields ×{0}|Escudos ×{0}|Boucliers ×{0}|Schilde ×{0}
Blindaje ×{0}|Armour ×{0}|Blindagem ×{0}|Blindage ×{0}|Panzerung ×{0}
Punto de defensa ×{0}|Point defence ×{0}|Defesa de ponto ×{0}|Défense rapprochée ×{0}|Punktverteidigung ×{0}
Veteranía: {0}. Ganan experiencia al sobrevivir a combates; veteranas +10 % de ataque y élite +20 %.|Experience: {0}. They gain experience by surviving battles; veterans +10% attack and elite +20%.|Experiência: {0}. Ganham experiência ao sobreviver a combates; veteranas +10 % de ataque e elite +20 %.|Expérience : {0}. Ils gagnent de l’expérience en survivant aux combats ; vétérans +10 % d’attaque, élite +20 %.|Erfahrung: {0}. Überstandene Kämpfe bringen Erfahrung; Veteranen +10 % Angriff, Elite +20 %.
novata|rookie|novata|novice|Neuling
novatas|rookies|novatas|novices|Neulinge
veterana|veteran|veterana|vétéran|Veteran
veteranas|veterans|veteranas|vétérans|Veteranen
élite|elite|elite|élite|Elite
élites|elite|elites|élites|Elite
Nombra un almirante para esta nave ({0} cr). Si su nave cae, se pierde.|Appoint an admiral for this ship ({0} cr). If their ship falls, they are lost.|Nomeia um almirante para esta nave ({0} cr). Se a sua nave cair, perde-se.|Nomme un amiral pour ce vaisseau ({0} cr). Si son vaisseau tombe, il est perdu.|Ernenne einen Admiral für dieses Schiff ({0} Cr). Geht sein Schiff verloren, fällt auch er.
Nombra un almirante para esta flota ({0} cr). Si su nave cae, se pierde.|Appoint an admiral for this fleet ({0} cr). If their ship falls, they are lost.|Nomeia um almirante para esta frota ({0} cr). Se a sua nave cair, perde-se.|Nomme un amiral pour cette flotte ({0} cr). Si son vaisseau tombe, il est perdu.|Ernenne einen Admiral für diese Flotte ({0} Cr). Geht sein Schiff verloren, fällt auch er.
Fuera del alcance de tus sensores|Out of your sensor range|Fora do alcance dos teus sensores|Hors de portée de tes capteurs|Außerhalb deiner Sensorreichweite
) para cartografiar este sector.|) to chart this sector.|) para cartografar este setor.|) pour cartographier ce secteur.|), um diesen Sektor zu kartieren.
{0} (salto en 1 t)|{0} (1-turn jump)|{0} (salto em 1 t)|{0} (saut en 1 t)|{0} (Sprung in 1 R)
1 rasgo sin estudiar|1 trait not studied|1 traço por estudar|1 trait non étudié|1 Merkmal unerforscht
{0} rasgos sin estudiar|{0} traits not studied|{0} traços por estudar|{0} traits non étudiés|{0} Merkmale unerforscht
Comercio: +{0} cr/turno hacia {1}.|Trade: +{0} cr/turn to {1}.|Comércio: +{0} cr/turno para {1}.|Commerce : +{0} cr/tour vers {1}.|Handel: +{0} Cr/Runde nach {1}.
Mineral por turno|Minerals per turn|Minério por turno|Minerai par tour|Erz pro Runde
Mineral por turno (extracción profunda 30 %)|Minerals per turn (deep mining 30%)|Minério por turno (extração profunda 30 %)|Minerai par tour (extraction profonde 30 %)|Erz pro Runde (Tiefenabbau 30 %)
Comprar en el mercado galáctico ({0} cr/u)|Buy on the galactic market ({0} cr each)|Comprar no mercado galáctico ({0} cr/u)|Acheter au marché galactique ({0} cr/u)|Auf dem Galaktischen Markt kaufen ({0} Cr/Stk.)
Comprar cristal en el mercado galáctico ({0} cr/u)|Buy crystal on the galactic market ({0} cr each)|Comprar cristal no mercado galáctico ({0} cr/u)|Acheter du cristal au marché galactique ({0} cr/u)|Kristall auf dem Galaktischen Markt kaufen ({0} Cr/Stk.)
Explotados|Exploited|Explorados|Exploités|Ausgebeutet
Edad del Hierro|Iron Age|Idade do Ferro|Âge du fer|Eisenzeit
Edad de Piedra|Stone Age|Idade da Pedra|Âge de pierre|Steinzeit
Edad del Bronce|Bronze Age|Idade do Bronze|Âge du bronze|Bronzezeit
Sin red comercial: está a más de {0} de tu capital y de cualquier Lonja.|No trade network: it is more than {0} away from your capital and any Exchange.|Sem rede comercial: está a mais de {0} da tua capital e de qualquer Bolsa de comércio.|Pas de réseau commercial : à plus de {0} de ta capitale et de tout Comptoir.|Kein Handelsnetz: mehr als {0} von deiner Hauptstadt und jedem Handelsplatz entfernt.
{0} cr/turno|{0} cr/turn|{0} cr/turno|{0} cr/tour|{0} Cr/Runde
Producción con estación|Output with a station|Produção com estação|Production avec station|Ertrag mit Station
{0} /turno|{0} /turn|{0} /turno|{0} /tour|{0} /Runde
materia oscura|dark matter|matéria escura|matière noire|dunkle Materie
Explotado por {0}.|Exploited by {0}.|Explorado por {0}.|Exploité par {0}.|Ausgebeutet von: {0}.
tu imperio|your empire|o teu império|ton empire|dein Imperium
Una plataforma automática que explota este objeto para siempre.|An automated platform that exploits this object forever.|Uma plataforma automática que explora este objeto para sempre.|Une plateforme automatique qui exploite cet objet pour toujours.|Eine automatische Plattform, die dieses Objekt dauerhaft ausbeutet.
Una plataforma automática que explota este objeto para siempre. Al montarla, recuperas además 60 de mineral y 60 de ciencia del pecio.|An automated platform that exploits this object forever. Building it also recovers 60 minerals and 60 science from the wreck.|Uma plataforma automática que explora este objeto para sempre. Ao montá-la, recuperas ainda 60 de minério e 60 de ciência do destroço.|Une plateforme automatique qui exploite cet objet pour toujours. En la montant, tu récupères aussi 60 de minerai et 60 de science sur l’épave.|Eine automatische Plattform, die dieses Objekt dauerhaft ausbeutet. Beim Bau gewinnst du zusätzlich 60 Erz und 60 Forschung aus dem Wrack.
Para construir aquí, el sistema tiene que ser tuyo: coloniza uno de sus planetas o levanta una estación orbital.|To build here, the system must be yours: colonise one of its planets or build an orbital station.|Para construir aqui, o sistema tem de ser teu: coloniza um dos seus planetas ou ergue uma estação orbital.|Pour construire ici, le système doit t’appartenir : colonise une de ses planètes ou bâtis une station orbitale.|Um hier zu bauen, muss das System dir gehören: Besiedle einen seiner Planeten oder baue eine Orbitalstation.
Faltan recursos ({0} cr y {1} de mineral en {2}).|Not enough resources ({0} cr and {1} minerals at {2}).|Faltam recursos ({0} cr e {1} de minério em {2}).|Ressources insuffisantes ({0} cr et {1} de minerai à {2}).|Zu wenig Ressourcen ({0} Cr und {1} Erz bei {2}).
Requiere {0} y {1}|Requires {0} and {1}|Requer {0} e {1}|Nécessite {0} et {1}|Erfordert {0} und {1}
Construye un astillero más|Build one more shipyard|Constrói mais um estaleiro|Construis un chantier de plus|Baue eine weitere Werft
10 por planeta, 1 por cada 10k habitantes, 18 por nivel de ciencia, la fuerza de tu flota, la mitad de tus ingresos por turno, 40 por reliquia, 10 por nave de la Crisis o leviatán abatido, el 10 % de la puntuación de tus socios, el 25 % de la de tus vasallos y 5 por objetivo cumplido.|10 per planet, 1 per 10k inhabitants, 18 per science level, your fleet’s strength, half your income per turn, 40 per relic, 10 per Crisis ship or leviathan destroyed, 10% of your partners’ score, 25% of your vassals’ and 5 per objective completed.|10 por planeta, 1 por cada 10k habitantes, 18 por nível de ciência, a força da tua frota, metade dos teus rendimentos por turno, 40 por relíquia, 10 por nave da Crise ou leviatã abatido, 10 % da pontuação dos teus parceiros, 25 % da dos teus vassalos e 5 por objetivo cumprido.|10 par planète, 1 par 10k habitants, 18 par niveau de science, la force de ta flotte, la moitié de tes revenus par tour, 40 par relique, 10 par vaisseau de la Crise ou léviathan abattu, 10 % du score de tes partenaires, 25 % de celui de tes vassaux et 5 par objectif accompli.|10 pro Planet, 1 je 10k Einwohner, 18 pro Forschungsstufe, deine Flottenstärke, die Hälfte deiner Einnahmen pro Runde, 40 pro Relikt, 10 pro zerstörtem Krisenschiff oder Leviathan, 10 % der Punkte deiner Partner, 25 % der deiner Vasallen und 5 pro erfülltem Ziel.
Memoria: {0}|Memory: {0}|Memória: {0}|Mémoire : {0}|Erinnerung: {0}
Acuerdo comercial firmado|Trade agreement signed|Acordo comercial assinado|Accord commercial signé|Handelsabkommen geschlossen
Alianza disuelta por desconfianza|Alliance dissolved through distrust|Aliança dissolvida por desconfiança|Alliance dissoute par méfiance|Bündnis aus Misstrauen aufgelöst
Alianza militar firmada|Military alliance signed|Aliança militar assinada|Alliance militaire signée|Militärbündnis geschlossen
Cancelaste el comercio|You cancelled trade|Cancelaste o comércio|Tu as annulé le commerce|Du hast den Handel beendet
Cerraste tus fronteras|You closed your borders|Fechaste as tuas fronteiras|Tu as fermé tes frontières|Du hast deine Grenzen geschlossen
Compra bilateral de mineral|Bilateral mineral purchase|Compra bilateral de minério|Achat bilatéral de minerai|Bilateraler Erzkauf
Cumpliste el pacto defensivo|You honoured the defensive pact|Cumpriste o pacto defensivo|Tu as respecté le pacte défensif|Du hast den Verteidigungspakt erfüllt
Embargo comercial levantado|Trade embargo lifted|Embargo comercial levantado|Embargo commercial levé|Handelsembargo aufgehoben
Exigiste su vasallaje|You demanded their vassalage|Exigiste a sua vassalagem|Tu as exigé leur vassalité|Du hast ihre Unterwerfung gefordert
Fronteras abiertas acordadas|Open borders agreed|Fronteiras abertas acordadas|Ouverture des frontières convenue|Offene Grenzen vereinbart
Garantizaste su independencia|You guaranteed their independence|Garantiste a sua independência|Tu as garanti leur indépendance|Du hast ihre Unabhängigkeit garantiert
Impuesto embargo comercial|Trade embargo imposed|Embargo comercial imposto|Embargo commercial imposé|Handelsembargo verhängt
Intento de extorsión|Attempted extortion|Tentativa de extorsão|Tentative d’extorsion|Erpressungsversuch
Les concediste la independencia|You granted them independence|Concedeste-lhes a independência|Tu leur as accordé l’indépendance|Du hast ihnen die Unabhängigkeit gewährt
Les declaraste la guerra|You declared war on them|Declaraste-lhes guerra|Tu leur as déclaré la guerre|Du hast ihnen den Krieg erklärt
Nos abandonaste ante una invasión|You abandoned us to an invasion|Abandonaste-nos perante uma invasão|Tu nous as abandonnés face à une invasion|Du hast uns bei einer Invasion im Stich gelassen
Pacto defensivo firmado|Defensive pact signed|Pacto defensivo assinado|Pacte défensif signé|Verteidigungspakt geschlossen
Regalo diplomático|Diplomatic gift|Presente diplomático|Cadeau diplomatique|Diplomatisches Geschenk
Respetaste el comercio en guerra|You respected trade in wartime|Respeitaste o comércio em guerra|Tu as respecté le commerce en temps de guerre|Du hast den Handel im Krieg geachtet
Retiraste la garantía de independencia|You withdrew the guarantee of independence|Retiraste a garantia de independência|Tu as retiré la garantie d’indépendance|Du hast die Unabhängigkeitsgarantie zurückgezogen
Rompieron el vasallaje|They broke free of vassalage|Romperam a vassalagem|Ils ont rompu la vassalité|Sie haben die Vasallentreue gebrochen
Rompiste el pacto defensivo|You broke the defensive pact|Rompeste o pacto defensivo|Tu as rompu le pacte défensif|Du hast den Verteidigungspakt gebrochen
Tratado de paz firmado|Peace treaty signed|Tratado de paz assinado|Traité de paix signé|Friedensvertrag geschlossen
Tributo exigido|Tribute demanded|Tributo exigido|Tribut exigé|Tribut gefordert
Venta bilateral de mineral|Bilateral mineral sale|Venda bilateral de minério|Vente bilatérale de minerai|Bilateraler Erzverkauf
Acudió a tu defensa contra {0}|Came to your defence against {0}|Acorreu em tua defesa contra {0}|Est venu te défendre contre {0}|Kam dir gegen {0} zu Hilfe
Cedieron {0} en la paz|They ceded {0} in the peace|Cederam {0} na paz|Ils ont cédé {0} lors de la paix|Sie traten im Frieden {0} ab
Cortaste comercio con {0}|You cut trade with {0}|Cortaste o comércio com {0}|Tu as coupé le commerce avec {0}|Du hast den Handel mit {0} beendet
Embargaste a su enemigo {0}|You embargoed their enemy, {0}|Embargaste o seu inimigo {0}|Tu as mis sous embargo leur ennemi {0}|Du hast ihren Feind {0} mit einem Embargo belegt
Entraste en guerra por {0}|You went to war for {0}|Entraste em guerra por {0}|Tu es entré en guerre pour {0}|Du bist für {0} in den Krieg gezogen
Mantuviste comercio con su enemigo {0}|You kept trading with their enemy, {0}|Mantiveste comércio com o seu inimigo {0}|Tu as maintenu le commerce avec leur ennemi {0}|Du hast weiter mit ihrem Feind {0} gehandelt
Pagaste reparaciones de paz ({0} cr)|You paid peace reparations ({0} cr)|Pagaste reparações de paz ({0} cr)|Tu as payé des réparations de paix ({0} cr)|Du hast Kriegsreparationen gezahlt ({0} Cr)
Paz con reparaciones ({0} cr)|Peace with reparations ({0} cr)|Paz com reparações ({0} cr)|Paix avec réparations ({0} cr)|Frieden mit Reparationen ({0} Cr)
Reclama tu sistema {0}|Claims your system {0}|Reivindica o teu sistema {0}|Revendique ton système {0}|Beansprucht dein System {0}
Reclamaste su sistema {0}|You claimed their system {0}|Reivindicaste o seu sistema {0}|Tu as revendiqué leur système {0}|Du hast ihr System {0} beansprucht
Rompiste comercio por presión de {0}|You broke off trade under pressure from {0}|Rompeste o comércio por pressão de {0}|Tu as rompu le commerce sous la pression de {0}|Du hast den Handel auf Druck beendet: {0}
Sancionaste a su enemigo {0}|You sanctioned their enemy, {0}|Sancionaste o seu inimigo {0}|Tu as sanctionné leur ennemi {0}|Du hast ihren Feind {0} sanktioniert
más asteroides|more asteroids|mais asteroides|plus d’astéroïdes|mehr Asteroiden
más cometas|more comets|mais cometas|plus de comètes|mehr Kometen
Próxima oportunidad en unos {0} turno(s).|Next opportunity in about {0} turn(s).|Próxima oportunidade dentro de {0} turno(s).|Prochaine occasion dans environ {0} tour(s).|Nächste Gelegenheit in etwa {0} Runde(n).
En contra: {0}|Against: {0}|Contra: {0}|Contre : {0}|Dagegen: {0}
Sesión del Consejo|Council session|Sessão do Conselho|Session du Conseil|Ratssitzung
Estación de {0} · nivel {1}|Station of {0} · level {1}|Estação de {0} · nível {1}|Station de {0} · niveau {1}|Station: {0} · Stufe {1}
(o derrota a la Crisis Galáctica) para conseguir Reliquias permanentes.|(or defeat the Galactic Crisis) to obtain permanent Relics.|(ou derrota a Crise Galáctica) para obter Relíquias permanentes.|(ou vaincs la Crise galactique) pour obtenir des reliques permanentes.|(oder besiege die Galaktische Krise), um dauerhafte Relikte zu erhalten.
{0} estudiada|{0} studied|{0} estudada|{0} étudiée|{0} erforscht
Imperio y colonias (tecla {0})|Empire and colonies ({0} key)|Império e colónias (tecla {0})|Empire et colonies (touche {0})|Imperium und Kolonien (Taste {0})
Doctrinas, Edictos y Reliquias (tecla {0})|Doctrines, Edicts and Relics ({0} key)|Doutrinas, Éditos e Relíquias (tecla {0})|Doctrines, Édits et Reliques (touche {0})|Doktrinen, Edikte und Relikte (Taste {0})
+{0} % estabilidad y +{1} % defensas|+{0}% stability and +{1}% defences|+{0} % estabilidade e +{1} % defesas|+{0} % stabilité et +{1} % défenses|+{0} % Stabilität und +{1} % Verteidigung
Requiere Física {0}|Requires Physics {0}|Requer Física {0}|Nécessite Physique {0}|Erfordert Physik {0}
Requiere Ingeniería {0}|Requires Engineering {0}|Requer Engenharia {0}|Nécessite Ingénierie {0}|Erfordert Technik {0}
Requiere Sociedad {0}|Requires Society {0}|Requer Sociedade {0}|Nécessite Société {0}|Erfordert Gesellschaft {0}
Estación {0}|{0} station|Estação {0}|Station {0}|Station {0}
Reforzar (+1 {0})|Reinforce (+1 {0})|Reforçar (+1 {0})|Renforcer (+1 {0})|Verstärken (+1 {0})
Requiere Física {0} y Ingeniería {1}|Requires Physics {0} and Engineering {1}|Requer Física {0} e Engenharia {1}|Nécessite Physique {0} et Ingénierie {1}|Erfordert Physik {0} und Technik {1}
Requiere Ingeniería {0} y Física {1}|Requires Engineering {0} and Physics {1}|Requer Engenharia {0} e Física {1}|Nécessite Ingénierie {0} et Physique {1}|Erfordert Technik {0} und Physik {1}
Requiere Física {0} y Sociedad {1}|Requires Physics {0} and Society {1}|Requer Física {0} e Sociedade {1}|Nécessite Physique {0} et Société {1}|Erfordert Physik {0} und Gesellschaft {1}
Requiere Ingeniería {0} y Sociedad {1}|Requires Engineering {0} and Society {1}|Requer Engenharia {0} e Sociedade {1}|Nécessite Ingénierie {0} et Société {1}|Erfordert Technik {0} und Gesellschaft {1}
Estación de {0}|Station: {0}|Estação de {0}|Station de {0}|Station: {0}
hacia {0}: hay naves hostiles en el camino ({1} cr/turno perdidos).|towards {0}: hostile ships are in the way ({1} cr/turn lost).|para {0}: há naves hostis no caminho ({1} cr/turno perdidos).|vers {0} : des vaisseaux hostiles barrent la route ({1} cr/tour perdus).|nach {0}: Feindliche Schiffe versperren den Weg ({1} Cr/Runde verloren).
. Destruirla otorga {0} cr y {1} ciencia.|. Destroying it grants {0} cr and {1} science.|. Destruí-la concede {0} cr e {1} ciência.|. La détruire rapporte {0} cr et {1} science.|. Ihre Zerstörung bringt {0} Cr und {1} Forschung.
Aprobar «{0}»|Pass “{0}”|Aprovar «{0}»|Adopter « {0} »|„{0}“ verabschieden
Derogar «{0}»|Repeal “{0}”|Revogar «{0}»|Abroger « {0} »|„{0}“ aufheben
en el hiperespacio hacia {0}|in hyperspace towards {0}|no hiperespaço rumo a {0}|dans l’hyperespace vers {0}|im Hyperraum nach {0}
en el sistema {0}|in the {0} system|no sistema {0}|dans le système {0}|im System {0}
Hábitat orbital ({0})|Orbital Habitat ({0})|Habitat orbital ({0})|Habitat orbital ({0})|Orbitales Habitat ({0})
Escucharlo todo|Listen to everything|Ouvir tudo|Tout écouter|Alles mithören
Ves toda la galaxia|You see the whole galaxy|Vês toda a galáxia|Tu vois toute la galaxie|Du siehst die ganze Galaxie
Dirigir la flota|Direct the fleet|Dirigir a frota|Diriger la flotte|Die Flotte lenken
+6 % ataque y +50 % alcance de sensores|+6% attack and +50% sensor range|+6 % de ataque e +50 % de alcance dos sensores|+6 % d’attaque et +50 % de portée des capteurs|+6 % Angriff und +50 % Sensorreichweite
Dos gradas|Two slipways|Duas carreiras|Deux cales|Zwei Hellinge
2 naves por turno y −15 % de coste aquí|2 ships per turn and −15% cost here|2 naves por turno e −15 % de custo aqui|2 vaisseaux par tour et −15 % de coût ici|2 Schiffe pro Runde und −15 % Kosten hier
Cascos reforzados|Reinforced hulls|Cascos reforçados|Coques renforcées|Verstärkte Rümpfe
+8 % casco en toda la flota y −15 % de coste aquí|+8% hull across the fleet and −15% cost here|+8 % de casco em toda a frota e −15 % de custo aqui|+8 % de coque pour toute la flotte et −15 % de coût ici|+8 % Rumpf für die ganze Flotte und −15 % Kosten hier
Vender la energía|Sell the energy|Vender a energia|Vendre l’énergie|Die Energie verkaufen
+{0} créditos por turno|+{0} credits per turn|+{0} créditos por turno|+{0} crédits par tour|+{0} Credits pro Runde
Alimentar laboratorios|Power the laboratories|Alimentar laboratórios|Alimenter les laboratoires|Labore versorgen
+{0} de investigación por turno|+{0} research per turn|+{0} de investigação por turno|+{0} de recherche par tour|+{0} Forschung pro Runde
Espejos gigantes que recogen la luz de la estrella.|Giant mirrors that gather the light of the star.|Espelhos gigantes que recolhem a luz da estrela.|Des miroirs géants qui recueillent la lumière de l’étoile.|Riesige Spiegel, die das Licht des Sterns einfangen.
Unir tus fronteras|Join your borders|Unir as tuas fronteiras|Relier tes frontières|Deine Grenzen verbinden
Hacia tu sistema más lejano|To your farthest system|Para o teu sistema mais distante|Vers ton système le plus lointain|Zu deinem fernsten System
+8 % velocidad y +15 % comercio|+8% speed and +15% trade|+8 % de velocidade e +15 % de comércio|+8 % de vitesse et +15 % de commerce|+8 % Tempo und +15 % Handel
Mirar lejos|Look far away|Olhar para longe|Regarder au loin|In die Ferne blicken
Hacia el sistema sin dueño más lejano|To the farthest unowned system|Para o sistema sem dono mais distante|Vers le système sans maître le plus lointain|Zum fernsten herrenlosen System
+8 % velocidad y +25 % sensores|+8% speed and +25% sensors|+8 % de velocidade e +25 % de sensores|+8 % de vitesse et +25 % de capteurs|+8 % Tempo und +25 % Sensoren
Forjas solares|Solar forges|Forjas solares|Forges solaires|Sonnenschmieden
+15 % fábricas y minas|+15% factories and mines|+15 % de fábricas e minas|+15 % pour les usines et les mines|+15 % Fabriken und Minen
Red de luz|Light grid|Rede de luz|Réseau de lumière|Lichtnetz
+10 % ingresos por impuestos|+10% tax income|+10 % de receita de impostos|+10 % de revenus fiscaux|+10 % Steuereinnahmen
Abierto a todos|Open to all|Aberto a todos|Ouvert à tous|Offen für alle
+14 % investigación y +10 de opinión con todos|+14% research and +10 opinion with everyone|+14 % de investigação e +10 de opinião com todos|+14 % de recherche et +10 d’opinion auprès de tous|+14 % Forschung und +10 Meinung bei allen
Memoria del imperio|Memory of the empire|Memória do império|Mémoire de l’empire|Gedächtnis des Imperiums
+6 % investigación, +6 de estabilidad y +3 de cohesión por turno|+6% research, +6 stability and +3 cohesion per turn|+6 % de investigação, +6 de estabilidade e +3 de coesão por turno|+6 % de recherche, +6 de stabilité et +3 de cohésion par tour|+6 % Forschung, +6 Stabilität und +3 Zusammenhalt pro Runde
Puente de Luz|Bridge of Light|Ponte de Luz|Pont de Lumière|Lichtbrücke
Un paso permanente entre dos sistemas: las naves cruzan en un instante.|A permanent passage between two systems: ships cross in an instant.|Uma passagem permanente entre dois sistemas: as naves atravessam num instante.|Un passage permanent entre deux systèmes : les vaisseaux le franchissent en un instant.|Ein dauerhafter Übergang zwischen zwei Systemen: Schiffe durchqueren ihn in einem Augenblick.
Corona Solar|Solar Crown|Coroa Solar|Couronne Solaire|Sonnenkrone
Un anillo de púas que exprime una estrella entera para tu imperio.|A ring of spikes that wrings out an entire star for your empire.|Um anel de espigões que espreme uma estrela inteira para o teu império.|Un anneau de pointes qui presse une étoile entière pour ton empire.|Ein Stachelring, der einen ganzen Stern für dein Imperium auspresst.
Archivo Infinito|Infinite Archive|Arquivo Infinito|Archives Infinies|Unendliches Archiv
Todo lo que se ha sabido alguna vez, en una torre que no deja de crecer.|Everything that has ever been known, in a tower that never stops growing.|Tudo o que alguma vez se soube, numa torre que não para de crescer.|Tout ce qu’on a su un jour, dans une tour qui ne cesse de grandir.|Alles, was je gewusst wurde, in einem Turm, der nie aufhört zu wachsen.
{0}: termina la fase {1} de 4 en {2}.|{0}: phase {1} of 4 is finished on {2}.|{0}: termina a fase {1} de 4 em {2}.|{0} : la phase {1} sur 4 est terminée sur {2}.|{0}: Phase {1} von 4 auf {2} ist beendet.
Fase {0} de 4|Phase {0} of 4|Fase {0} de 4|Phase {0} sur 4|Phase {0} von 4
faltan {0} t|{0} t left|faltam {0} t|encore {0} t|noch {0} R
Obras paradas: {0} t|Works halted: {0} t|Obras paradas: {0} t|Travaux arrêtés : {0} t|Bau steht still: {0} R
La fase ha terminado: decide cómo sigue.|The phase is finished: decide how to go on.|A fase terminou: decide como continua.|La phase est terminée : décide de la suite.|Die Phase ist beendet: Entscheide, wie es weitergeht.
{0}: los cimientos están listos|{0}: the foundations are ready|{0}: as fundações estão prontas|{0} : les fondations sont prêtes|{0}: Das Fundament steht
Desde la superficie ya se ve a simple vista: una estrella nueva que no parpadea. Los capataces quieren saber quién levantará el resto.|From the surface you can already see it with the naked eye: a new star that does not twinkle. The foremen want to know who will raise the rest.|Da superfície já se vê a olho nu: uma estrela nova que não cintila. Os capatazes querem saber quem erguerá o resto.|Depuis la surface, on la voit déjà à l’œil nu : une nouvelle étoile qui ne scintille pas. Les contremaîtres veulent savoir qui bâtira le reste.|Von der Oberfläche sieht man ihn schon mit bloßem Auge: einen neuen Stern, der nicht funkelt. Die Poliere wollen wissen, wer den Rest errichtet.
Con tus propios ingenieros|With your own engineers|Com os teus próprios engenheiros|Avec tes propres ingénieurs|Mit deinen eigenen Ingenieuren
Turnos dobles|Double shifts|Turnos duplos|Doubles équipes|Doppelschichten
Buscar un socio|Find a partner|Procurar um sócio|Chercher un associé|Einen Partner suchen
Parar las obras por ahora|Halt the works for now|Parar as obras por agora|Arrêter les travaux pour l’instant|Den Bau vorerst stoppen
Podrás seguir desde el planeta o desde el Diario|You can resume from the planet or the Journal|Poderás continuar a partir do planeta ou do Diário|Tu pourras reprendre depuis la planète ou le Journal|Du kannst vom Planeten oder vom Tagebuch aus weitermachen
1 turno|1 turn|1 turno|1 tour|1 Runde
el resto va un 40 % más deprisa|the rest goes 40% faster|o resto avança 40 % mais depressa|le reste va 40 % plus vite|der Rest geht 40 % schneller
−10 de estabilidad aquí hasta terminar|−10 stability here until finished|−10 de estabilidade aqui até terminar|−10 de stabilité ici jusqu’à la fin|−10 Stabilität hier bis zur Fertigstellung
pagará la mitad del resto y disfrutará de un tercio de la ventaja|they will pay half of the rest and enjoy a third of the benefit|pagará metade do resto e terá um terço da vantagem|il paiera la moitié du reste et profitera d’un tiers de l’avantage|zahlt die Hälfte des Rests und erhält ein Drittel des Vorteils
{0}: paga la mitad del resto y disfruta de un tercio de la ventaja|{0}: pays half of the rest and enjoys a third of the benefit|{0}: paga metade do resto e tem um terço da vantagem|{0} : paie la moitié du reste et profite d’un tiers de l’avantage|{0}: zahlt die Hälfte des Rests und erhält ein Drittel des Vorteils
{0}: pagan la mitad del resto y disfrutan de un tercio de la ventaja|{0}: pay half of the rest and enjoy a third of the benefit|{0}: pagam metade do resto e têm um terço da vantagem|{0} : paient la moitié du reste et profitent d’un tiers de l’avantage|{0}: zahlen die Hälfte des Rests und erhalten ein Drittel des Vorteils
Nadie que se fíe de ti puede pagarlo|Nobody who trusts you can afford it|Ninguém que confie em ti o pode pagar|Personne qui te fasse confiance n’en a les moyens|Niemand, der dir vertraut, kann es bezahlen
Las barcazas salen a la hora prevista. Casi todas.|The barges leave on schedule. Almost all of them.|As barcaças partem à hora prevista. Quase todas.|Les barges partent à l’heure prévue. Presque toutes.|Die Lastkähne legen pünktlich ab. Fast alle.
Las luces de la obra ya no se apagan. En las casas de abajo, tampoco.|The lights on the site no longer go out. Nor do those in the houses below.|As luzes da obra já não se apagam. Nas casas lá em baixo, também não.|Les lumières du chantier ne s’éteignent plus. Dans les maisons d’en bas non plus.|Die Lichter der Baustelle gehen nicht mehr aus. In den Häusern darunter auch nicht.
Llegan ingenieros con otras costumbres y otras herramientas. A la semana ya discuten como viejos amigos.|Engineers arrive with other customs and other tools. Within a week they argue like old friends.|Chegam engenheiros com outros costumes e outras ferramentas. Ao fim de uma semana já discutem como velhos amigos.|Des ingénieurs arrivent avec d’autres coutumes et d’autres outils. Au bout d’une semaine, ils se disputent comme de vieux amis.|Ingenieure mit anderen Bräuchen und anderen Werkzeugen treffen ein. Nach einer Woche streiten sie wie alte Freunde.
{0}: para qué servirá|{0}: what it will be for|{0}: para que servirá|{0} : à quoi servira-t-elle|{0}: Wozu es dienen soll
El armazón ya oye cosas: radios viejas, motores lejanos, alguien que canta. Falta decidir qué hará con ellas.|The frame already hears things: old radios, distant engines, someone singing. All that remains is to decide what to do with them.|A armação já ouve coisas: rádios velhos, motores distantes, alguém que canta. Falta decidir o que fará com elas.|La charpente entend déjà des choses : de vieilles radios, des moteurs lointains, quelqu’un qui chante. Reste à décider ce qu’elle en fera.|Das Gerüst hört schon Dinge: alte Funkgeräte, ferne Triebwerke, jemanden, der singt. Es bleibt zu entscheiden, was damit geschieht.
La grada está en pie y cabe una ciudad dentro. Hay dos juegos de planos sobre la mesa.|The slipway is standing and a city would fit inside. There are two sets of plans on the table.|A carreira está de pé e cabe lá dentro uma cidade. Há dois conjuntos de planos em cima da mesa.|La cale est debout et une ville y tiendrait. Deux jeux de plans sont sur la table.|Die Helling steht, und eine ganze Stadt passt hinein. Auf dem Tisch liegen zwei Baupläne.
Los brazos están abiertos y vacíos. Cada espejo costará lo mismo; lo que cambia es adónde va la luz.|The arms are open and empty. Every mirror will cost the same; what changes is where the light goes.|Os braços estão abertos e vazios. Cada espelho custará o mesmo; o que muda é para onde vai a luz.|Les bras sont ouverts et vides. Chaque miroir coûtera autant ; ce qui change, c’est où va la lumière.|Die Arme sind offen und leer. Jeder Spiegel kostet gleich viel; nur das Ziel des Lichts ändert sich.
Las dos agujas ya vibran si acercas la mano. Un puente necesita otra orilla: hay que elegir cuál.|The two spires already hum if you bring your hand close. A bridge needs another shore: you have to choose which one.|As duas agulhas já vibram se aproximares a mão. Uma ponte precisa de outra margem: é preciso escolher qual.|Les deux aiguilles vibrent déjà si tu approches la main. Un pont a besoin d’une autre rive : il faut choisir laquelle.|Die beiden Nadeln vibrieren schon, wenn man die Hand nähert. Eine Brücke braucht ein zweites Ufer: Wähle, welches.
El anillo rodea la estrella y proyecta una sombra fina sobre vuestros mundos. Toda esa luz tiene que ir a algún sitio.|The ring surrounds the star and casts a thin shadow over your worlds. All that light has to go somewhere.|O anel rodeia a estrela e projeta uma sombra fina sobre os vossos mundos. Toda essa luz tem de ir para algum lado.|L’anneau entoure l’étoile et projette une ombre fine sur vos mondes. Toute cette lumière doit bien aller quelque part.|Der Ring umschließt den Stern und wirft einen schmalen Schatten auf eure Welten. All das Licht muss irgendwohin.
Las primeras plantas ya huelen a papel, aunque no hay papel. La pregunta es quién podrá entrar.|The first floors already smell of paper, although there is no paper. The question is who will be allowed in.|Os primeiros andares já cheiram a papel, embora não haja papel. A pergunta é quem poderá entrar.|Les premiers étages sentent déjà le papier, bien qu’il n’y en ait pas. La question est de savoir qui pourra entrer.|Die ersten Stockwerke riechen schon nach Papier, obwohl es kein Papier gibt. Die Frage ist, wer hineindarf.
Los planos se cierran con cinco firmas. Ya no hay vuelta atrás.|The plans are sealed with five signatures. There is no turning back.|Os planos fecham-se com cinco assinaturas. Já não há volta atrás.|Les plans sont scellés par cinq signatures. Plus de retour en arrière.|Die Pläne werden mit fünf Unterschriften besiegelt. Es gibt kein Zurück mehr.
Medio equipo protesta y el otro medio aplaude. La obra sigue.|Half the team protests and the other half applauds. The work goes on.|Metade da equipa protesta e a outra metade aplaude. A obra continua.|La moitié de l’équipe proteste, l’autre moitié applaudit. Le chantier continue.|Das halbe Team protestiert, die andere Hälfte klatscht. Der Bau geht weiter.
No hay un sistema adecuado|There is no suitable system|Não há um sistema adequado|Aucun système ne convient|Kein geeignetes System vorhanden
{0}: solo falta encenderlo|{0}: all that is left is to switch it on|{0}: só falta ligá-lo|{0} : il ne reste qu’à l’allumer|{0}: Es muss nur noch eingeschaltet werden
Todas las piezas están en su sitio. La ingeniera jefe pide diez días más. Los periodistas ya han reservado sitio.|Every piece is in place. The chief engineer asks for ten more days. The journalists have already booked their seats.|Todas as peças estão no lugar. A engenheira-chefe pede mais dez dias. Os jornalistas já reservaram lugar.|Toutes les pièces sont en place. L’ingénieure en chef demande dix jours de plus. Les journalistes ont déjà réservé.|Alle Teile sind an ihrem Platz. Die Chefingenieurin bittet um zehn weitere Tage. Die Presse hat schon Plätze reserviert.
Hacer todas las pruebas|Run every test|Fazer todos os testes|Faire tous les essais|Alle Tests durchführen
Encenderlo ya|Switch it on now|Ligá-lo já|L’allumer tout de suite|Sofort einschalten
Inaugurarlo ante toda la galaxia|Unveil it before the whole galaxy|Inaugurá-lo perante toda a galáxia|L’inaugurer devant toute la galaxie|Vor der ganzen Galaxie einweihen
25 % de que falle y haya que repetir la fase|25% chance it fails and the phase must be repeated|25 % de hipóteses de falhar e ter de repetir a fase|25 % de risque d’échec, et la phase serait à refaire|25 % Risiko, dass es misslingt und die Phase wiederholt werden muss
{0} créditos más|{0} more credits|mais {0} créditos|{0} crédits de plus|{0} zusätzliche Credits
+8 de opinión con todos y +80 de cohesión|+8 opinion with everyone and +80 cohesion|+8 de opinião com todos e +80 de coesão|+8 d’opinion auprès de tous et +80 de cohésion|+8 Meinung bei allen und +80 Zusammenhalt
Mil comprobaciones. La número novecientos encuentra algo, y menos mal.|A thousand checks. Number nine hundred finds something, and just as well.|Mil verificações. A número novecentos encontra algo, e ainda bem.|Mille vérifications. La neuf centième trouve quelque chose, et heureusement.|Tausend Prüfungen. Nummer neunhundert findet etwas, zum Glück.
Alguien cruza los dedos detrás de cada consola.|Someone crosses their fingers behind every console.|Alguém cruza os dedos atrás de cada consola.|Quelqu’un croise les doigts derrière chaque console.|Hinter jeder Konsole drückt jemand die Daumen.
Se envían las invitaciones. Hasta tus rivales preguntan qué hay que ponerse.|The invitations go out. Even your rivals ask what to wear.|Enviam-se os convites. Até os teus rivais perguntam o que vestir.|Les invitations partent. Même tes rivaux demandent comment s’habiller.|Die Einladungen gehen hinaus. Sogar deine Rivalen fragen, was man anzieht.
Las grúas se quedan quietas, apuntando a ninguna parte.|The cranes stand still, pointing at nothing.|As gruas ficam quietas, a apontar para lado nenhum.|Les grues s’immobilisent, pointées vers nulle part.|Die Kräne stehen still und zeigen ins Leere.
El encendido falla en {0}: hay que repetir la última fase.|Ignition fails on {0}: the last phase must be repeated.|A ignição falha em {0}: é preciso repetir a última fase.|L’allumage échoue sur {0} : il faut refaire la dernière phase.|Die Zündung auf {0} misslingt: Die letzte Phase muss wiederholt werden.
Megaproyecto terminado|Megaproject finished|Megaprojeto terminado|Mégaprojet terminé|Megaprojekt vollendet
{0} empieza a construir: {1}.|{0} begins to build: {1}.|{0} começa a construir: {1}.|{0} commence à construire : {1}.|{0} beginnt den Bau: {1}.
{0} empiezan a construir: {1}.|{0} begin to build: {1}.|{0} começam a construir: {1}.|{0} commencent à construire : {1}.|{0} beginnen den Bau: {1}.
Rival en obras|Rival at work|Rival em obras|Un rival bâtit|Rivale baut
Junta créditos, mineral y materia oscura. Se levantan en cuatro fases, y entre una y otra decides quién ayuda, para qué servirán y cómo se inauguran. Hay tres obras únicas en la galaxia: puedes asociarte con un rival, sabotearle o quitarle el planeta con la obra dentro.|Gather credits, ore and dark matter. They are built in four phases, and between phases you decide who helps, what they will be for and how they are unveiled. There are three unique works in the galaxy: you can partner with a rival, sabotage them or take the planet with the work on it.|Junta créditos, minério e matéria escura. Erguem-se em quatro fases e, entre uma e outra, decides quem ajuda, para que servirão e como se inauguram. Há três obras únicas na galáxia: podes associar-te a um rival, sabotá-lo ou tirar-lhe o planeta com a obra lá dentro.|Réunis des crédits, du minerai et de la matière noire. Ils se bâtissent en quatre phases et, entre chacune, tu décides qui aide, à quoi ils serviront et comment les inaugurer. Il y a trois œuvres uniques dans la galaxie : tu peux t’associer à un rival, le saboter ou lui prendre la planète avec le chantier.|Sammle Credits, Erz und Dunkle Materie. Sie entstehen in vier Phasen, und dazwischen entscheidest du, wer hilft, wozu sie dienen und wie sie eingeweiht werden. In der Galaxie gibt es drei einzigartige Bauwerke: Du kannst dich mit einem Rivalen zusammentun, ihn sabotieren oder ihm den Planeten samt Baustelle abnehmen.
{0} termina una obra única: {1}.|{0} finishes a unique work: {1}.|{0} termina uma obra única: {1}.|{0} achève une œuvre unique : {1}.|{0} vollendet ein einzigartiges Bauwerk: {1}.
{0} terminan una obra única: {1}.|{0} finish a unique work: {1}.|{0} terminam uma obra única: {1}.|{0} achèvent une œuvre unique : {1}.|{0} vollenden ein einzigartiges Bauwerk: {1}.
Obra única terminada|Unique work finished|Obra única terminada|Œuvre unique achevée|Einzigartiges Bauwerk vollendet
Se os han adelantado|They beat you to it|Adiantaram-se a vós|On vous a devancés|Man ist euch zuvorgekommen
{0}: otro la ha terminado antes. En vuestra obra se ha hecho el silencio, y miles de personas miran una estructura que ya no será lo que iba a ser.|{0}: someone else finished it first. Silence has fallen on your site, and thousands of people stare at a structure that will never be what it was meant to be.|{0}: outro terminou-a primeiro. Fez-se silêncio na vossa obra, e milhares de pessoas olham para uma estrutura que já não será o que ia ser.|{0} : quelqu’un d’autre l’a achevée avant. Le silence est tombé sur votre chantier, et des milliers de gens regardent une structure qui ne sera plus ce qu’elle devait être.|{0}: Jemand anderes war schneller. Auf eurer Baustelle ist es still geworden, und Tausende starren auf ein Bauwerk, das nie mehr werden wird, was es sein sollte.
Desmontarla|Dismantle it|Desmontá-la|La démonter|Abbauen
Convertirla en monumento|Turn it into a monument|Transformá-la em monumento|En faire un monument|In ein Denkmal verwandeln
+8 de estabilidad en el planeta para siempre|+8 stability on the planet forever|+8 de estabilidade no planeta para sempre|+8 de stabilité sur la planète pour toujours|+8 Stabilität auf dem Planeten, für immer
Pieza a pieza, la obra vuelve a ser almacén.|Piece by piece, the work becomes a warehouse again.|Peça a peça, a obra volta a ser armazém.|Pièce par pièce, le chantier redevient un entrepôt.|Stück für Stück wird aus dem Bauwerk wieder ein Lager.
Los niños suben a jugar a lo que quedó a medias. Es el sitio favorito de la ciudad.|Children climb up to play on what was left half done. It is the city’s favourite spot.|As crianças sobem para brincar no que ficou a meio. É o sítio favorito da cidade.|Les enfants montent jouer sur ce qui est resté inachevé. C’est l’endroit préféré de la ville.|Kinder klettern zum Spielen auf das Unvollendete. Es ist der Lieblingsort der Stadt.
Sabotaje: las obras de {0} se paran 5 turnos.|Sabotage: the works on {0} halt for 5 turns.|Sabotagem: as obras de {0} param 5 turnos.|Sabotage : les travaux de {0} s’arrêtent 5 tours.|Sabotage: Der Bau auf {0} steht 5 Runden still.
El sabotaje en {0} fracasa.|The sabotage on {0} fails.|A sabotagem em {0} fracassa.|Le sabotage sur {0} échoue.|Die Sabotage auf {0} scheitert.
{0} descubre que fuiste tú: −25 de opinión.|{0} finds out it was you: −25 opinion.|{0} descobre que foste tu: −25 de opinião.|{0} découvre que c’était toi : −25 d’opinion.|{0} findet heraus, dass du es warst: −25 Meinung.
{0} descubren que fuiste tú: −25 de opinión.|{0} find out it was you: −25 opinion.|{0} descobrem que foste tu: −25 de opinião.|{0} découvrent que c’était toi : −25 d’opinion.|{0} finden heraus, dass du es warst: −25 Meinung.
Luces en la obra|Lights at the site|Luzes na obra|Des lumières sur le chantier|Lichter auf der Baustelle
Alguien ha entrado de noche en las obras de {0}. Los guardias han encontrado una herramienta que no es vuestra, y la marca es de {1}.|Someone broke into the works on {0} at night. The guards found a tool that is not yours, and the maker’s mark belongs to {1}.|Alguém entrou de noite nas obras de {0}. Os guardas encontraram uma ferramenta que não é vossa, e a marca é de {1}.|Quelqu’un est entré de nuit sur le chantier de {0}. Les gardes ont trouvé un outil qui n’est pas à vous, et la marque est celle de {1}.|Jemand ist nachts in die Baustelle auf {0} eingedrungen. Die Wachen fanden ein Werkzeug, das nicht euch gehört. Der Stempel darauf: {1}.
Reforzar la guardia|Reinforce the guard|Reforçar a guarda|Renforcer la garde|Die Wache verstärken
no hay daños y no volverá a pasar en esta obra|no damage, and it will not happen again on this work|não há danos e não voltará a acontecer nesta obra|aucun dégât, et cela n’arrivera plus sur ce chantier|kein Schaden, und an diesem Bau passiert es nicht wieder
Desde esa noche, hasta las sombras enseñan el pase.|Since that night, even the shadows show their pass.|Desde essa noite, até as sombras mostram o passe.|Depuis cette nuit, même les ombres montrent leur laissez-passer.|Seit jener Nacht zeigen sogar die Schatten ihren Ausweis.
Repararlo en silencio|Repair it quietly|Repará-lo em silêncio|Réparer en silence|Still und leise reparieren
Las obras se paran 3 turnos|The works halt for 3 turns|As obras param 3 turnos|Les travaux s’arrêtent 3 tours|Der Bau steht 3 Runden still
Nadie cuenta nada. Todo el mundo lo sabe.|Nobody says anything. Everybody knows.|Ninguém conta nada. Toda a gente sabe.|Personne ne dit rien. Tout le monde le sait.|Niemand sagt etwas. Alle wissen es.
Acusarlos ante la galaxia|Accuse them before the galaxy|Acusá-los perante a galáxia|Les accuser devant la galaxie|Sie vor der Galaxie anklagen
−15 de su opinión|−15 of their opinion|−15 da opinião deles|−15 de leur opinion|−15 ihrer Meinung
+5 con los demás|+5 with the others|+5 com os outros|+5 auprès des autres|+5 bei den anderen
Enseñas la herramienta en directo. Al otro lado, alguien apaga la pantalla.|You show the tool live. On the other side, someone switches off the screen.|Mostras a ferramenta em direto. Do outro lado, alguém desliga o ecrã.|Tu montres l’outil en direct. De l’autre côté, quelqu’un éteint l’écran.|Du zeigst das Werkzeug live. Auf der anderen Seite schaltet jemand den Bildschirm aus.
{0}: una obra a medias|{0}: a half-share in the works|{0}: uma obra a meias|{0} : un chantier à partager|{0}: Ein Bau zum Teilen
{0} ha empezado algo más grande que su propio presupuesto. Os ofrecen una parte: un tercio de la ventaja, y vuestro nombre en la placa.|{0} has started something bigger than its own budget. They offer you a share: a third of the benefit, and your name on the plaque.|{0} começou algo maior do que o seu próprio orçamento. Oferecem-vos uma parte: um terço da vantagem e o vosso nome na placa.|{0} a commencé quelque chose de plus grand que son propre budget. On vous offre une part : un tiers de l’avantage et votre nom sur la plaque.|{0} hat etwas begonnen, das größer ist als das eigene Budget. Man bietet euch einen Anteil: ein Drittel des Vorteils und euren Namen auf der Tafel.
{0} han empezado algo más grande que su propio presupuesto. Os ofrecen una parte: un tercio de la ventaja, y vuestro nombre en la placa.|{0} have started something bigger than their own budget. They offer you a share: a third of the benefit, and your name on the plaque.|{0} começaram algo maior do que o seu próprio orçamento. Oferecem-vos uma parte: um terço da vantagem e o vosso nome na placa.|{0} ont commencé quelque chose de plus grand que leur propre budget. On vous offre une part : un tiers de l’avantage et votre nom sur la plaque.|{0} haben etwas begonnen, das größer ist als das eigene Budget. Man bietet euch einen Anteil: ein Drittel des Vorteils und euren Namen auf der Tafel.
Entrar como socio|Join as a partner|Entrar como sócio|Devenir associé|Als Partner einsteigen
un tercio de la ventaja|a third of the benefit|um terço da vantagem|un tiers de l’avantage|ein Drittel des Vorteils
La placa tiene dos nombres. El vuestro está escrito casi bien.|The plaque has two names. Yours is spelled almost right.|A placa tem dois nomes. O vosso está escrito quase bem.|La plaque porte deux noms. Le vôtre est presque bien orthographié.|Auf der Tafel stehen zwei Namen. Eurer ist fast richtig geschrieben.
Desearles suerte|Wish them luck|Desejar-lhes sorte|Leur souhaiter bonne chance|Ihnen Glück wünschen
Sin cambios|No changes|Sem alterações|Aucun changement|Keine Änderungen
Agradecen el gesto. Se nota que esperaban otra cosa.|They appreciate the gesture. You can tell they were hoping for something else.|Agradecem o gesto. Nota-se que esperavam outra coisa.|Ils apprécient le geste. On voit bien qu’ils espéraient autre chose.|Sie danken für die Geste. Man merkt, dass sie etwas anderes erhofft hatten.
Entras como socio en la obra de {0}: {1}.|You join the work of {0} as a partner: {1}.|Entras como sócio na obra de {0}: {1}.|Tu deviens associé dans le chantier de {0} : {1}.|Du steigst als Partner in den Bau ein. Bauherr: {0}. Bauwerk: {1}.
Las obras de {0} son ahora tuyas: {1}.|The works on {0} are now yours: {1}.|As obras de {0} agora são tuas: {1}.|Le chantier de {0} est maintenant à toi : {1}.|Die Baustelle auf {0} gehört jetzt dir: {1}.
Construís juntos una obra enorme|You are building something enormous together|Construís juntos uma obra enorme|Vous bâtissez ensemble une œuvre immense|Ihr errichtet gemeinsam ein gewaltiges Bauwerk
Saboteasteis su gran obra|You sabotaged their great work|Sabotastes a sua grande obra|Vous avez saboté leur grande œuvre|Ihr habt ihr großes Bauwerk sabotiert
Las obras ya están paradas|The works are already halted|As obras já estão paradas|Les travaux sont déjà arrêtés|Der Bau steht bereits still
Necesitas 20 de opinión|You need 20 opinion|Precisas de 20 de opinião|Il te faut 20 d’opinion|Du brauchst 20 Meinung
Ya sois socios|You are already partners|Já sois sócios|Vous êtes déjà associés|Ihr seid bereits Partner
Ya tienen socio|They already have a partner|Já têm sócio|Ils ont déjà un associé|Sie haben bereits einen Partner
También es tu obra|It is your work too|Também é a tua obra|C’est aussi ton chantier|Es ist auch dein Bauwerk
Aún no os conocéis|You have not met yet|Ainda não vos conheceis|Vous ne vous connaissez pas encore|Ihr kennt euch noch nicht
Sois aliados|You are allies|Sois aliados|Vous êtes alliés|Ihr seid verbündet
Está casi terminada|It is almost finished|Está quase terminada|Elle est presque achevée|Es ist fast fertig
Construyes la misma obra|You are building the same work|Estás a construir a mesma obra|Tu construis la même œuvre|Du baust dasselbe Bauwerk
Ya no hay obras|The works are gone|Já não há obras|Il n’y a plus de chantier|Es gibt keine Baustelle mehr
No es tuyo|It is not yours|Não é teu|Il n’est pas à toi|Er gehört dir nicht
Falta un astillero|A shipyard is needed|Falta um estaleiro|Il manque un chantier spatial|Eine Werft fehlt
Este planeta ya tiene uno|This planet already has one|Este planeta já tem um|Cette planète en a déjà un|Dieser Planet hat bereits eines
Ya hay una obra aquí|There is already a work here|Já há uma obra aqui|Il y a déjà un chantier ici|Hier wird bereits gebaut
Hacen falta {0} niveles de ciencia|{0} science levels are needed|São precisos {0} níveis de ciência|Il faut {0} niveaux de science|{0} Wissenschaftsstufen nötig
Ya existe en la galaxia|It already exists in the galaxy|Já existe na galáxia|Elle existe déjà dans la galaxie|Es existiert bereits in der Galaxie
Solo una obra única a la vez|Only one unique work at a time|Só uma obra única de cada vez|Une seule œuvre unique à la fois|Nur ein einzigartiges Bauwerk zur Zeit
Este sistema ya tiene un agujero de gusano|This system already has a wormhole|Este sistema já tem um buraco de minhoca|Ce système a déjà un trou de ver|Dieses System hat bereits ein Wurmloch
Ya tienes uno|You already have one|Já tens um|Tu en as déjà un|Du hast bereits eines
Espera {0} turnos|Wait {0} turns|Espera {0} turnos|Attends {0} tours|Warte {0} Runden
Solo habrá una en la galaxia: se la queda quien la termine primero.|There will be only one in the galaxy: whoever finishes it first keeps it.|Só haverá uma na galáxia: fica com ela quem a terminar primeiro.|Il n’y en aura qu’une dans la galaxie : elle revient à qui l’achève en premier.|In der Galaxie gibt es nur eines: Es gehört dem, der es zuerst vollendet.
Decide cómo sigue|Decide how to go on|Decide como continua|Décide de la suite|Entscheide, wie es weitergeht
Preparando la fase siguiente|Preparing the next phase|A preparar a fase seguinte|Préparation de la phase suivante|Nächste Phase in Vorbereitung
Socios|Partners|Sócios|Associés|Partner
En obras|Being built|Em obras|En chantier|Im Bau
Obras únicas: solo una de cada en toda la galaxia.|Unique works: only one of each in the whole galaxy.|Obras únicas: só uma de cada em toda a galáxia.|Œuvres uniques : une seule de chaque dans toute la galaxie.|Einzigartige Bauwerke: jeweils nur eines in der ganzen Galaxie.
Empezar los cimientos|Lay the foundations|Começar as fundações|Poser les fondations|Fundament legen
Sabotear las obras|Sabotage the works|Sabotar as obras|Saboter les travaux|Den Bau sabotieren
{0} % de pararlas 5 turnos|{0}% chance to halt them for 5 turns|{0} % de hipóteses de as parar 5 turnos|{0} % de chances de les arrêter 5 tours|{0} % Chance, ihn 5 Runden zu stoppen
35 % de que te descubran|35% chance of being found out|35 % de hipóteses de te descobrirem|35 % de risque d’être découvert|35 % Risiko, entdeckt zu werden
Lleva a {0}|Leads to {0}|Leva a {0}|Mène à {0}|Führt nach {0}
Ver {0}|View {0}|Ver {0}|Voir {0}|{0} ansehen
Da gusto encontrar a alguien con quien se puede hablar. Contad con nosotros.|It is good to find someone we can talk to. Count on us.|É bom encontrar alguém com quem se pode falar. Contai connosco.|Quel plaisir de trouver quelqu’un à qui parler. Comptez sur nous.|Es tut gut, jemanden zu haben, mit dem man reden kann. Zählt auf uns.
Mi despacho está abierto. ¿De qué queréis hablar?|My office is open. What would you like to discuss?|O meu gabinete está aberto. De que quereis falar?|Mon bureau est ouvert. De quoi voulez-vous parler ?|Mein Büro steht offen. Worüber möchtet ihr sprechen?
Os escucho, pero no esperéis un brindis.|I am listening, but do not expect a toast.|Estou a ouvir-vos, mas não espereis um brinde.|Je vous écoute, mais n’espérez pas que je trinque.|Ich höre zu, aber erwartet keinen Trinkspruch.
Intenté evitar esta guerra. Ahora pienso ganarla.|I tried to avoid this war. Now I intend to win it.|Tentei evitar esta guerra. Agora tenciono ganhá-la.|J’ai tenté d’éviter cette guerre. Maintenant, je compte la gagner.|Ich wollte diesen Krieg vermeiden. Jetzt werde ich ihn gewinnen.
Mis asesores dicen que ya no necesitamos ser tan amables. Empiezo a creerles.|My advisers say we no longer need to be so polite. I am starting to believe them.|Os meus conselheiros dizem que já não precisamos de ser tão amáveis. Começo a acreditar.|Mes conseillers disent que nous n’avons plus besoin d’être si aimables. Je commence à les croire.|Meine Berater sagen, wir müssten nicht mehr so höflich sein. Ich glaube ihnen allmählich.
He firmado demasiadas cartas de pésame esta semana. Decid qué queréis.|I have signed too many letters of condolence this week. Say what you want.|Assinei demasiadas cartas de pêsames esta semana. Dizei o que quereis.|J’ai signé trop de lettres de condoléances cette semaine. Dites ce que vous voulez.|Ich habe diese Woche zu viele Beileidsbriefe unterschrieben. Sagt, was ihr wollt.
Vosotros disparasteis primero. En la Tierra se estudia en las escuelas.|You fired first. On Earth they teach it in schools.|Fostes vós a disparar primeiro. Na Terra ensina-se nas escolas.|C’est vous qui avez tiré les premiers. Sur Terre, on l’enseigne à l’école.|Ihr habt zuerst geschossen. Auf der Erde lernt man das in der Schule.
Vuestra firma ya no vale ni la tinta. Lo sabe toda la galaxia.|Your signature is no longer worth the ink. The whole galaxy knows it.|A vossa assinatura já nem vale a tinta. Toda a galáxia o sabe.|Votre signature ne vaut même plus l’encre. Toute la galaxie le sait.|Eure Unterschrift ist die Tinte nicht mehr wert. Das weiß die ganze Galaxis.
Encontramos a vuestros agentes. Uno todavía llevaba el billete de vuelta.|We found your agents. One was still carrying a return ticket.|Encontrámos os vossos agentes. Um ainda trazia o bilhete de regresso.|Nous avons trouvé vos agents. L’un d’eux avait encore son billet de retour.|Wir haben eure Agenten gefunden. Einer hatte noch die Rückfahrkarte dabei.
Mi Parlamento pregunta cada semana por ese dinero. Yo ya no sé qué decirles.|My parliament asks about that money every week. I no longer know what to tell them.|O meu parlamento pergunta todas as semanas por esse dinheiro. Já não sei o que lhes dizer.|Mon parlement me réclame cet argent chaque semaine. Je ne sais plus quoi lui dire.|Mein Parlament fragt jede Woche nach diesem Geld. Ich weiß nicht mehr, was ich sagen soll.
En {0} vivía gente que me votó. No he olvidado ni un nombre.|People who voted for me lived on {0}. I have not forgotten a single name.|Em {0} vivia gente que votou em mim. Não esqueci um único nome.|Sur {0} vivaient des gens qui ont voté pour moi. Je n’ai oublié aucun nom.|Auf {0} lebten Menschen, die mich gewählt haben. Ich habe keinen Namen vergessen.
Presionar a un vecino es fácil. Volver a cenar con él, no tanto.|Pushing a neighbour around is easy. Having dinner with them again is not.|Pressionar um vizinho é fácil. Voltar a jantar com ele, nem tanto.|Faire pression sur un voisin, c’est facile. Dîner de nouveau avec lui, beaucoup moins.|Einen Nachbarn zu bedrängen ist leicht. Wieder mit ihm zu essen eher nicht.
Cuando todo ardía, aparecisteis vosotros. Eso no se olvida.|When everything was burning, you showed up. We do not forget that.|Quando tudo ardia, aparecestes vós. Isso não se esquece.|Quand tout brûlait, vous êtes venus. Cela ne s’oublie pas.|Als alles brannte, seid ihr gekommen. Das vergisst man nicht.
Cumplís lo que firmáis. Ojalá pudiera decir lo mismo de todos.|You honour what you sign. I wish I could say the same of everyone.|Cumpris o que assinais. Quem me dera poder dizer o mesmo de todos.|Vous tenez ce que vous signez. J’aimerais pouvoir en dire autant de tous.|Ihr haltet, was ihr unterschreibt. Ich wünschte, das gälte für alle.
Me parece justo. Lo firmo ahora mismo.|That seems fair. I will sign it right now.|Parece-me justo. Assino já.|Cela me paraît juste. Je signe tout de suite.|Das klingt gerecht. Ich unterschreibe sofort.
No puedo llevar eso ante mi pueblo. Y no quiero.|I cannot take that to my people. And I do not want to.|Não posso levar isso ao meu povo. E não quero.|Je ne peux pas présenter cela à mon peuple. Et je n’en ai pas envie.|Das kann ich meinem Volk nicht vorlegen. Und ich will es auch nicht.
Lucháis bien y habláis poco. Así me gustan los vecinos.|You fight well and speak little. That is how I like my neighbours.|Lutais bem e falais pouco. É assim que gosto dos vizinhos.|Vous vous battez bien et parlez peu. Voilà des voisins comme je les aime.|Ihr kämpft gut und redet wenig. So mag ich meine Nachbarn.
Habla. Mis garras están quietas, por ahora.|Speak. My claws are still, for now.|Fala. As minhas garras estão quietas, por agora.|Parle. Mes griffes sont au repos, pour l’instant.|Sprich. Meine Krallen ruhen, vorerst.
Cada palabra vuestra huele a trampa.|Every word of yours smells like a trap.|Cada palavra vossa cheira a armadilha.|Chacun de vos mots sent le piège.|Jedes eurer Worte riecht nach einer Falle.
¡Colgaré vuestra bandera junto a los cráneos!|I will hang your flag beside the skulls!|Pendurarei a vossa bandeira ao lado dos crânios!|J’accrocherai votre drapeau à côté des crânes !|Ich hänge eure Flagge neben die Schädel!
Una presa que pide audiencia. Qué novedad.|Prey asking for an audience. How novel.|Uma presa que pede audiência. Que novidade.|Une proie qui demande audience. Quelle nouveauté.|Beute, die um eine Audienz bittet. Wie originell.
Mi trono está frío y mis nidos, vacíos. No os riais.|My throne is cold and my nests are empty. Do not laugh.|O meu trono está frio e os meus ninhos, vazios. Não vos riais.|Mon trône est froid et mes nids sont vides. Ne riez pas.|Mein Thron ist kalt und meine Nester sind leer. Lacht nicht.
Vosotros abristeis la caza. No lloréis cuando os muerda.|You opened the hunt. Do not cry when it bites you.|Fostes vós que abristes a caça. Não choreis quando vos morder.|C’est vous qui avez ouvert la chasse. Ne pleurez pas quand elle vous mordra.|Ihr habt die Jagd eröffnet. Weint nicht, wenn sie euch beißt.
Hasta las serpientes avisan antes de morder. Vosotros, no.|Even snakes warn before they bite. You do not.|Até as serpentes avisam antes de morder. Vós, não.|Même les serpents préviennent avant de mordre. Pas vous.|Selbst Schlangen warnen, bevor sie beißen. Ihr nicht.
Vuestros espías gritaron vuestro nombre. Tardaron poco.|Your spies screamed your name. It did not take long.|Os vossos espiões gritaram o vosso nome. Não demoraram muito.|Vos espions ont hurlé votre nom. Cela n’a pas pris longtemps.|Eure Spione haben euren Namen geschrien. Es hat nicht lange gedauert.
Me debéis botín. Un kessari cobra siempre, en créditos o en huesos.|You owe me plunder. A Kessari always collects, in credits or in bones.|Deveis-me saque. Um kessari cobra sempre, em créditos ou em ossos.|Vous me devez du butin. Un Kessari se fait toujours payer, en crédits ou en os.|Ihr schuldet mir Beute. Ein Kessari treibt immer ein, in Credits oder in Knochen.
{0} era mi coto de caza. Volveré a por él con toda la manada.|{0} was my hunting ground. I will return for it with the whole pack.|{0} era a minha coutada. Voltarei para a buscar com toda a matilha.|{0} était mon terrain de chasse. J’y reviendrai avec toute la meute.|{0} war mein Jagdrevier. Ich hole es mir mit dem ganzen Rudel zurück.
¿Exigir? ¿A mí? He matado por menos antes del desayuno.|Demands? From me? I have killed for less before breakfast.|Exigir? A mim? Já matei por menos antes do pequeno-almoço.|Exiger ? De moi ? J’ai tué pour moins que ça avant le petit déjeuner.|Fordern? Von mir? Dafür habe ich schon vor dem Frühstück getötet.
Sangrasteis a mi lado. Mi nido lleva vuestra marca.|You bled at my side. My nest bears your mark.|Sangrastes ao meu lado. O meu ninho traz a vossa marca.|Vous avez saigné à mes côtés. Mon nid porte votre marque.|Ihr habt an meiner Seite geblutet. Mein Nest trägt euer Zeichen.
Pagáis y cumplís. Aburrido, pero lo respeto.|You pay and you deliver. Dull, but I respect it.|Pagais e cumpris. Aborrecido, mas respeito isso.|Vous payez et vous tenez parole. Ennuyeux, mais je le respecte.|Ihr zahlt und haltet Wort. Langweilig, aber ich achte es.
Hecho. Y que nadie diga que Sszar no sabe negociar.|Done. And let no one say Sszar cannot bargain.|Feito. E que ninguém diga que Sszar não sabe negociar.|Marché conclu. Et que personne ne dise que Sszar ne sait pas négocier.|Abgemacht. Und niemand soll sagen, Sszar könne nicht verhandeln.
Repetidlo y os arranco la lengua.|Say that again and I will tear out your tongue.|Repeti isso e arranco-vos a língua.|Répétez cela et je vous arrache la langue.|Sagt das noch einmal, und ich reiße euch die Zunge heraus.
La Colmena canta vuestro nombre. Es un honor poco común.|The Hive sings your name. It is a rare honour.|A Colmeia canta o vosso nome. É uma honra rara.|La Ruche chante votre nom. C’est un honneur rare.|Der Schwarm singt euren Namen. Das ist eine seltene Ehre.
Mil oídos os escuchan a través de mí.|A thousand ears listen to you through me.|Mil ouvidos escutam-vos através de mim.|Mille oreilles vous écoutent à travers moi.|Tausend Ohren hören euch durch mich zu.
La Colmena ha cerrado las celdas que dan a vuestro lado.|The Hive has sealed the cells that face you.|A Colmeia fechou as celas viradas para o vosso lado.|La Ruche a scellé les alvéoles tournées vers vous.|Der Schwarm hat die Zellen auf eurer Seite versiegelt.
Por cada obrera caída nacerán cien soldados. Contadlos.|For every fallen worker, a hundred soldiers will hatch. Count them.|Por cada obreira caída nascerão cem soldados. Contai-os.|Pour chaque ouvrière tombée, cent soldats naîtront. Comptez-les.|Für jede gefallene Arbeiterin schlüpfen hundert Soldaten. Zählt sie.
Sois pocos y hacéis mucho ruido. La Colmena es lo contrario.|You are few and very noisy. The Hive is the opposite.|Sois poucos e fazeis muito barulho. A Colmeia é o contrário.|Vous êtes peu nombreux et très bruyants. La Ruche est tout l’inverse.|Ihr seid wenige und macht viel Lärm. Der Schwarm ist das Gegenteil.
Hay silencio en las galerías. Nunca había oído el silencio.|There is silence in the galleries. I had never heard silence before.|Há silêncio nas galerias. Eu nunca tinha ouvido o silêncio.|Le silence règne dans les galeries. Je n’avais jamais entendu le silence.|In den Gängen herrscht Stille. Ich hatte noch nie Stille gehört.
Rompisteis la cera del nido. Todas lo sentimos a la vez.|You broke the wax of the nest. We all felt it at once.|Quebrastes a cera do ninho. Todas o sentimos ao mesmo tempo.|Vous avez brisé la cire du nid. Nous l’avons toutes senti en même temps.|Ihr habt das Wachs des Nestes gebrochen. Wir alle haben es zugleich gespürt.
En la Colmena no existe la palabra «traición». Nos la habéis enseñado.|The Hive had no word for “betrayal”. You taught it to us.|Na Colmeia não existia a palavra «traição». Ensinastes-no-la.|La Ruche n’avait pas de mot pour « trahison ». Vous nous l’avez appris.|Der Schwarm kannte kein Wort für „Verrat“. Ihr habt es uns gelehrt.
Un parásito entró en nuestras cámaras. Olía a vosotros.|A parasite entered our chambers. It smelled of you.|Um parasita entrou nas nossas câmaras. Cheirava a vós.|Un parasite est entré dans nos chambres. Il avait votre odeur.|Ein Parasit drang in unsere Kammern ein. Er roch nach euch.
Prestamos néctar y devolvisteis cáscaras. La Colmena lleva la cuenta.|We lent nectar and you returned husks. The Hive keeps count.|Emprestámos néctar e devolvestes cascas. A Colmeia toma nota.|Nous avons prêté du nectar et vous avez rendu des coques vides. La Ruche tient les comptes.|Wir liehen Nektar, und ihr gabt Hülsen zurück. Der Schwarm zählt mit.
Las larvas de {0} ya no responden. Las sigo llamando.|The larvae of {0} no longer answer. I keep calling them.|As larvas de {0} já não respondem. Continuo a chamá-las.|Les larves de {0} ne répondent plus. Je continue de les appeler.|Die Larven von {0} antworten nicht mehr. Ich rufe sie noch immer.
Apretar un panal no da más miel. Da aguijones.|Squeezing a honeycomb gives no more honey. It gives stings.|Apertar um favo não dá mais mel. Dá ferrões.|Presser un rayon ne donne pas plus de miel. Il donne des dards.|Eine Wabe zu drücken bringt nicht mehr Honig. Es bringt Stacheln.
Protegisteis nuestras crías. Ahora también sois nido.|You protected our young. Now you are nest as well.|Protegestes as nossas crias. Agora também sois ninho.|Vous avez protégé nos petits. Désormais, vous êtes aussi le nid.|Ihr habt unsere Brut beschützt. Nun gehört auch ihr zum Nest.
Traéis lo que prometéis. La Colmena os deja una celda abierta.|You bring what you promise. The Hive leaves a cell open for you.|Trazeis o que prometeis. A Colmeia deixa-vos uma cela aberta.|Vous apportez ce que vous promettez. La Ruche vous laisse une alvéole ouverte.|Ihr bringt, was ihr versprecht. Der Schwarm hält euch eine Zelle offen.
La Colmena acepta. Todas a la vez.|The Hive accepts. All of us at once.|A Colmeia aceita. Todas ao mesmo tempo.|La Ruche accepte. Toutes à la fois.|Der Schwarm nimmt an. Alle zugleich.
Un millón de voces dicen que no.|A million voices say no.|Um milhão de vozes dizem que não.|Un million de voix disent non.|Eine Million Stimmen sagen nein.
¡Mi cliente favorito! Sentaos, invita la casa. Solo hoy.|My favourite customer! Sit down, it is on the house. Today only.|O meu cliente favorito! Sentai-vos, oferta da casa. Só hoje.|Mon client préféré ! Asseyez-vous, c’est la maison qui régale. Aujourd’hui seulement.|Mein Lieblingskunde! Setzt euch, das geht aufs Haus. Nur heute.
El tiempo es dinero, y hoy os regalo un poco.|Time is money, and today I am giving you some for free.|Tempo é dinheiro, e hoje ofereço-vos um pouco.|Le temps, c’est de l’argent, et aujourd’hui je vous en offre un peu.|Zeit ist Geld, und heute schenke ich euch etwas davon.
A vosotros os cobro por adelantado.|You pay in advance.|A vós, cobro adiantado.|Vous, vous payez d’avance.|Von euch verlange ich Vorkasse.
Habéis arruinado mi trimestre. Os voy a pasar la factura.|You have ruined my quarter. I will be sending you the bill.|Arruinastes o meu trimestre. Vou mandar-vos a fatura.|Vous avez ruiné mon trimestre. Je vais vous envoyer la facture.|Ihr habt mir das Quartal ruiniert. Die Rechnung kommt.
He mirado vuestras cuentas. Podría compraros, pero os falta mantenimiento.|I have seen your accounts. I could buy you, but you need repairs.|Vi as vossas contas. Podia comprar-vos, mas precisais de obras.|J’ai vu vos comptes. Je pourrais vous racheter, mais il y a trop de travaux.|Ich habe eure Bücher gesehen. Ich könnte euch kaufen, aber ihr seid renovierungsbedürftig.
Lo he vendido casi todo. Me queda el sombrero, y no llevo sombrero.|I have sold almost everything. All I have left is my hat, and I do not wear one.|Vendi quase tudo. Resta-me o chapéu, e eu não uso chapéu.|J’ai presque tout vendu. Il me reste mon chapeau, et je n’en porte pas.|Ich habe fast alles verkauft. Mir bleibt nur mein Hut, und ich trage keinen.
Declararme la guerra a mí, con lo bien que os hacía precio…|Declaring war on me, after all the good prices I gave you…|Declarar-me guerra, a mim, que vos fazia tão bom preço…|Me déclarer la guerre, à moi qui vous faisais de si bons prix…|Mir den Krieg zu erklären, wo ich euch so gute Preise gemacht habe …
Romper un contrato tiene una penalización. La letra pequeña soy yo.|Breaking a contract carries a penalty. I am the fine print.|Quebrar um contrato tem uma penalização. As letras miudinhas sou eu.|Rompre un contrat entraîne une pénalité. Les petits caractères, c’est moi.|Vertragsbruch hat seinen Preis. Das Kleingedruckte bin ich.
He incluido vuestro sabotaje en la partida de «deudas pendientes».|I have filed your sabotage under “outstanding debts”.|Registei a vossa sabotagem na rubrica «dívidas pendentes».|J’ai inscrit votre sabotage à la ligne « dettes en cours ».|Eure Sabotage steht bei mir unter „offene Forderungen“.
No pagar a un solano. Hay que tener valor, o muy mala memoria.|Not paying a Solano. That takes courage, or a very poor memory.|Não pagar a um solano. É preciso coragem, ou muito má memória.|Ne pas payer un Solano. Il faut du courage, ou une très mauvaise mémoire.|Einen Solano nicht zu bezahlen. Dazu braucht man Mut oder ein sehr schlechtes Gedächtnis.
{0} daba un doce por ciento anual. ¡Un doce!|{0} yielded twelve per cent a year. Twelve!|{0} rendia doze por cento ao ano. Doze!|{0} rapportait douze pour cent par an. Douze !|{0} brachte zwölf Prozent im Jahr. Zwölf!
Eso no es negociar, es atracar. Y yo sé distinguirlos: he hecho las dos cosas.|That is not bargaining, it is robbery. I can tell: I have done both.|Isso não é negociar, é assaltar. Sei distingui-los: já fiz as duas coisas.|Ce n’est pas négocier, c’est braquer. Je fais la différence : j’ai pratiqué les deux.|Das ist kein Handel, das ist Raub. Ich kenne den Unterschied: Ich habe beides getan.
Nos salvasteis el negocio. Tenéis crédito aquí, y yo no digo eso nunca.|You saved our business. You have credit here, and I never say that.|Salvastes-nos o negócio. Tendes crédito aqui, e eu nunca digo isso.|Vous avez sauvé nos affaires. Vous avez une ardoise ici, et je ne dis jamais ça.|Ihr habt unser Geschäft gerettet. Ihr habt hier Kredit, und das sage ich nie.
Cuentas claras y sonrisa en la puerta. Volved cuando queráis.|Clear accounts and a smile at the door. Come back any time.|Contas claras e sorriso à porta. Voltai quando quiserdes.|Des comptes clairs et un sourire à la porte. Revenez quand vous voulez.|Klare Rechnungen und ein Lächeln an der Tür. Kommt jederzeit wieder.
¡Trato hecho! Antes de que me arrepienta.|Deal! Before I change my mind.|Negócio fechado! Antes que me arrependa.|Marché conclu ! Avant que je change d’avis.|Abgemacht! Bevor ich es mir anders überlege.
A ese precio, ni la hora.|At that price, not even the time of day.|Por esse preço, nem as horas.|À ce prix-là, je ne vous donne même pas l’heure.|Zu dem Preis sage ich euch nicht einmal die Uhrzeit.
Vuestra frecuencia y la nuestra forman un acorde. Es hermoso.|Your frequency and ours form a chord. It is beautiful.|A vossa frequência e a nossa formam um acorde. É belo.|Votre fréquence et la nôtre forment un accord. C’est beau.|Eure Frequenz und unsere bilden einen Akkord. Das ist schön.
Resonamos. Emitid vuestra pregunta.|We resonate. Transmit your question.|Ressoamos. Emiti a vossa pergunta.|Nous résonnons. Émettez votre question.|Wir schwingen. Sendet eure Frage.
Detectamos ruido en vuestras intenciones.|We detect noise in your intentions.|Detetamos ruído nas vossas intenções.|Nous détectons du bruit dans vos intentions.|Wir messen Rauschen in euren Absichten.
Un cristal roto corta mejor que uno entero.|A broken crystal cuts better than a whole one.|Um cristal partido corta melhor do que um inteiro.|Un cristal brisé coupe mieux qu’un cristal entier.|Ein zerbrochener Kristall schneidet besser als ein ganzer.
Hemos simulado vuestro futuro nueve mil veces. En ocho mil novecientas, os arrodilláis.|We have simulated your future nine thousand times. In eight thousand nine hundred, you kneel.|Simulámos o vosso futuro nove mil vezes. Em oito mil e novecentas, ajoelhais-vos.|Nous avons simulé votre avenir neuf mille fois. Dans huit mille neuf cents, vous vous agenouillez.|Wir haben eure Zukunft neuntausendmal simuliert. In achttausendneunhundert Fällen kniet ihr.
El Coro ha perdido voces. La canción ya no se sostiene.|The Choir has lost voices. The song no longer holds.|O Coro perdeu vozes. A canção já não se sustém.|Le Chœur a perdu des voix. Le chant ne tient plus.|Der Chor hat Stimmen verloren. Das Lied trägt nicht mehr.
Registramos el instante exacto en que atacasteis. Lo reproducimos cada día.|We recorded the exact instant you attacked. We replay it every day.|Registámos o instante exato em que atacastes. Reproduzimo-lo todos os dias.|Nous avons enregistré l’instant exact de votre attaque. Nous le rejouons chaque jour.|Wir haben den genauen Augenblick eures Angriffs aufgezeichnet. Wir spielen ihn täglich ab.
Vuestra palabra tiene una vida media de pocos turnos.|Your word has a half-life of a few turns.|A vossa palavra tem uma meia-vida de poucos turnos.|Votre parole a une demi-vie de quelques tours.|Euer Wort hat eine Halbwertszeit von wenigen Runden.
Una nota falsa entró en el Coro. La seguimos hasta vosotros.|A false note entered the Choir. We traced it back to you.|Uma nota falsa entrou no Coro. Seguimo-la até vós.|Une fausse note est entrée dans le Chœur. Nous l’avons suivie jusqu’à vous.|Ein falscher Ton drang in den Chor. Wir haben ihn bis zu euch verfolgt.
La ecuación era sencilla: recibisteis, debíais devolver. Falta un término.|The equation was simple: you received, you had to return. A term is missing.|A equação era simples: recebestes, devíeis devolver. Falta um termo.|L’équation était simple : vous avez reçu, vous deviez rendre. Il manque un terme.|Die Gleichung war einfach: Ihr habt erhalten, ihr musstet zurückgeben. Ein Term fehlt.
{0} era una nota grave en nuestro canto. Ahora hay un hueco.|{0} was a low note in our song. Now there is a gap.|{0} era uma nota grave no nosso canto. Agora há um vazio.|{0} était une note grave dans notre chant. Il y a maintenant un vide.|{0} war ein tiefer Ton in unserem Gesang. Jetzt klafft dort eine Lücke.
La presión forma cristales. También los hace estallar.|Pressure forms crystals. It also makes them burst.|A pressão forma cristais. Também os faz estilhaçar.|La pression forme les cristaux. Elle les fait aussi éclater.|Druck formt Kristalle. Er lässt sie auch bersten.
No había ninguna ventaja en ayudarnos, y lo hicisteis. Seguimos estudiándolo.|There was no advantage in helping us, and you did. We are still studying it.|Não havia vantagem em ajudar-nos, e ajudastes. Continuamos a estudá-lo.|Vous n’aviez aucun avantage à nous aider, et vous l’avez fait. Nous étudions encore la question.|Es brachte euch keinen Vorteil, uns zu helfen, und ihr habt es getan. Wir erforschen es noch.
Vuestros datos coinciden con vuestras promesas. Es estadísticamente raro.|Your data match your promises. That is statistically rare.|Os vossos dados coincidem com as vossas promessas. É estatisticamente raro.|Vos données correspondent à vos promesses. C’est statistiquement rare.|Eure Daten stimmen mit euren Versprechen überein. Das ist statistisch selten.
Armonía alcanzada. Aceptamos.|Harmony achieved. We accept.|Harmonia alcançada. Aceitamos.|Harmonie atteinte. Nous acceptons.|Harmonie erreicht. Wir nehmen an.
Disonancia. Rechazado.|Dissonance. Rejected.|Dissonância. Rejeitado.|Dissonance. Refusé.|Dissonanz. Abgelehnt.
¡Sacad la bebida buena! Han venido los únicos que nos aguantan el ritmo.|Bring out the good drink! The only ones who can keep up with us are here.|Trazei a bebida boa! Chegaram os únicos que nos aguentam o ritmo.|Sortez la bonne bouteille ! Voilà les seuls qui tiennent notre rythme.|Holt das gute Zeug! Hier kommen die Einzigen, die mit uns mithalten.
El fuego está encendido. Hablad mientras dure la leña.|The fire is lit. Talk while the wood lasts.|A fogueira está acesa. Falai enquanto durar a lenha.|Le feu est allumé. Parlez tant qu’il reste du bois.|Das Feuer brennt. Redet, solange das Holz reicht.
Mis jinetes duermen con las botas puestas. Por vosotros.|My riders sleep with their boots on. Because of you.|Os meus cavaleiros dormem de botas calçadas. Por vossa causa.|Mes cavaliers dorment avec leurs bottes. À cause de vous.|Meine Reiter schlafen in Stiefeln. Euretwegen.
¡Los siete clanes cabalgan contra vosotros! ¡Escuchad los cuernos!|The seven clans ride against you! Hear the horns!|Os sete clãs cavalgam contra vós! Escutai as trompas!|Les sept clans chevauchent contre vous ! Entendez les cors !|Die sieben Clans reiten gegen euch! Hört die Hörner!
Mis exploradores vieron vuestra flota y pensaron que era un mercadillo.|My scouts saw your fleet and took it for a flea market.|Os meus batedores viram a vossa frota e pensaram que era uma feira.|Mes éclaireurs ont vu votre flotte et l’ont prise pour une brocante.|Meine Späher sahen eure Flotte und hielten sie für einen Flohmarkt.
Quedan tres hogueras donde hubo siete. Sentaos lejos de los niños.|Three fires remain where there were seven. Sit far from the children.|Restam três fogueiras onde houve sete. Sentai-vos longe das crianças.|Il reste trois feux là où il y en avait sept. Asseyez-vous loin des enfants.|Drei Feuer sind übrig, wo sieben waren. Setzt euch weit weg von den Kindern.
Vinisteis de noche y con acero. Los abuelos ya lo cantan.|You came by night and with steel. The elders already sing of it.|Viestes de noite e com aço. Os avós já o cantam.|Vous êtes venus de nuit, l’acier au poing. Les anciens le chantent déjà.|Ihr kamt bei Nacht und mit Stahl. Die Alten singen schon davon.
Compartisteis nuestro pan y escupisteis en él. Entre los Tharn eso se paga.|You shared our bread and spat on it. Among the Tharn, that has a price.|Partilhastes o nosso pão e cuspistes nele. Entre os Tharn, isso paga-se.|Vous avez partagé notre pain et craché dessus. Chez les Tharn, cela se paie.|Ihr habt unser Brot geteilt und darauf gespuckt. Bei den Tharn hat das seinen Preis.
Cogimos a vuestra rata en la forja. Ahora barre los establos.|We caught your rat in the forge. Now it sweeps the stables.|Apanhámos a vossa ratazana na forja. Agora varre os estábulos.|Nous avons attrapé votre rat dans la forge. Il balaie maintenant les écuries.|Wir haben eure Ratte in der Schmiede erwischt. Jetzt fegt sie die Ställe.
Una deuda con los clanes se hereda. Avisad a vuestros nietos.|A debt to the clans is inherited. Warn your grandchildren.|Uma dívida com os clãs herda-se. Avisai os vossos netos.|Une dette envers les clans s’hérite. Prévenez vos petits-enfants.|Schulden bei den Clans werden vererbt. Warnt eure Enkel.
En {0} está enterrado mi padre. Quitad vuestras botas de su tumba.|My father is buried on {0}. Get your boots off his grave.|Em {0} está enterrado o meu pai. Tirai as botas da sua campa.|Mon père est enterré sur {0}. Ôtez vos bottes de sa tombe.|Auf {0} liegt mein Vater begraben. Nehmt eure Stiefel von seinem Grab.
Un Tharn no paga por respirar. Probad otra vez, y traed vendas.|A Tharn does not pay to breathe. Try again, and bring bandages.|Um Tharn não paga para respirar. Tentai outra vez, e trazei ligaduras.|Un Tharn ne paie pas pour respirer. Réessayez, et apportez des bandages.|Ein Tharn zahlt nicht fürs Atmen. Versucht es noch einmal und bringt Verbandszeug mit.
Los clanes no olvidan. Tenéis un sitio junto al fuego, siempre.|The clans do not forget. You have a place by the fire, always.|Os clãs não esquecem. Tendes um lugar junto à fogueira, sempre.|Les clans n’oublient pas. Vous avez une place près du feu, pour toujours.|Die Clans vergessen nicht. Ihr habt immer einen Platz am Feuer.
Trueque limpio, mano firme. Así se hacían las cosas antes.|Clean barter, firm hand. That is how things used to be done.|Troca limpa, mão firme. Era assim que se faziam as coisas.|Troc honnête, poignée ferme. C’est ainsi qu’on faisait autrefois.|Sauberer Tausch, fester Händedruck. So hat man das früher gemacht.
¡Por el acero y por la sal, de acuerdo!|By steel and by salt, agreed!|Pelo aço e pelo sal, de acordo!|Par l’acier et par le sel, d’accord !|Bei Stahl und Salz, einverstanden!
Eso no lo aceptaría ni mi montura.|Not even my mount would accept that.|Isso nem a minha montada aceitaria.|Même ma monture refuserait.|Das würde nicht einmal mein Reittier annehmen.
Sois buenos vecinos y mejores alumnos. Pasad, hay café.|You are good neighbours and better students. Come in, there is coffee.|Sois bons vizinhos e melhores alunos. Entrai, há café.|Vous êtes de bons voisins et de meilleurs élèves. Entrez, il y a du café.|Ihr seid gute Nachbarn und noch bessere Schüler. Kommt herein, es gibt Kaffee.
Contadme. Escuchar es la mitad de mi oficio.|Tell me. Listening is half my trade.|Contai-me. Ouvir é metade do meu ofício.|Racontez-moi. Écouter est la moitié de mon métier.|Erzählt. Zuhören ist die Hälfte meines Berufs.
Rezo por vosotros. Y también cierro la puerta con llave.|I pray for you. I also lock the door.|Rezo por vós. E também tranco a porta.|Je prie pour vous. Et je ferme aussi la porte à clé.|Ich bete für euch. Und ich schließe die Tür ab.
He dado la absolución a mis soldados. A vosotros, todavía no.|I have given my soldiers absolution. Not you, not yet.|Dei a absolvição aos meus soldados. A vós, ainda não.|J’ai donné l’absolution à mes soldats. À vous, pas encore.|Meinen Soldaten habe ich die Absolution erteilt. Euch noch nicht.
La soberbia es pecado, así que diré solo que nos va muy bien.|Pride is a sin, so I will only say that we are doing very well.|A soberba é pecado, por isso direi apenas que nos corre muito bem.|L’orgueil est un péché, je dirai donc seulement que tout va très bien pour nous.|Hochmut ist eine Sünde, darum sage ich nur: Es geht uns sehr gut.
Hoy he enterrado a novicios. Hablad bajo, por favor.|Today I buried novices. Speak softly, please.|Hoje enterrei noviços. Falai baixo, por favor.|Aujourd’hui, j’ai enterré des novices. Parlez bas, s’il vous plaît.|Heute habe ich Novizen begraben. Sprecht bitte leise.
Atacasteis un colegio con las luces encendidas. Lo tengo en mis oraciones, y en mis informes.|You attacked a school with its lights on. It is in my prayers, and in my reports.|Atacastes um colégio com as luzes acesas. Está nas minhas orações, e nos meus relatórios.|Vous avez attaqué un collège aux lumières allumées. C’est dans mes prières, et dans mes rapports.|Ihr habt eine Schule angegriffen, in der Licht brannte. Das steht in meinen Gebeten und in meinen Berichten.
Perdonar es mi deber. Volver a fiarme, no.|Forgiving is my duty. Trusting you again is not.|Perdoar é o meu dever. Voltar a confiar, não.|Pardonner est mon devoir. Vous refaire confiance, non.|Vergeben ist meine Pflicht. Wieder zu vertrauen ist es nicht.
Vuestro agente pidió confesión. Fue muy instructivo.|Your agent asked for confession. It was most instructive.|O vosso agente pediu confissão. Foi muito instrutivo.|Votre agent a demandé à se confesser. Ce fut très instructif.|Euer Agent bat um die Beichte. Es war sehr aufschlussreich.
Aquel dinero era para un hospital. Pensadlo cuando durmáis.|That money was meant for a hospital. Think about it when you sleep.|Aquele dinheiro era para um hospital. Pensai nisso quando dormirdes.|Cet argent était destiné à un hôpital. Pensez-y en vous endormant.|Das Geld war für ein Krankenhaus. Denkt daran, wenn ihr schlaft.
En {0} dejamos una biblioteca. Decidme al menos que sigue en pie.|We left a library on {0}. At least tell me it still stands.|Em {0} deixámos uma biblioteca. Dizei-me ao menos que continua de pé.|Nous avons laissé une bibliothèque sur {0}. Dites-moi au moins qu’elle tient encore debout.|Auf {0} haben wir eine Bibliothek zurückgelassen. Sagt mir wenigstens, dass sie noch steht.
La fuerza convence a los cobardes. Os habéis equivocado de orden.|Force persuades cowards. You have come to the wrong order.|A força convence os covardes. Enganastes-vos na ordem.|La force convainc les lâches. Vous vous êtes trompés d’ordre.|Gewalt überzeugt Feiglinge. Ihr habt euch im Orden geirrt.
Abristeis la puerta a quien huía. No hace falta que os explique lo que eso vale.|You opened your door to those in flight. I need not explain what that is worth.|Abristes a porta a quem fugia. Não preciso de vos explicar o que isso vale.|Vous avez ouvert votre porte à ceux qui fuyaient. Inutile de vous dire ce que cela vaut.|Ihr habt den Fliehenden die Tür geöffnet. Was das wert ist, muss ich euch nicht erklären.
Hacéis lo que decís. Es una virtud más rara que los milagros.|You do what you say. That virtue is rarer than miracles.|Fazeis o que dizeis. É uma virtude mais rara do que os milagres.|Vous faites ce que vous dites. Cette vertu est plus rare que les miracles.|Ihr tut, was ihr sagt. Diese Tugend ist seltener als Wunder.
Bendito sea el sentido común. Aceptamos.|Blessed be common sense. We accept.|Bendito seja o bom senso. Aceitamos.|Béni soit le bon sens. Nous acceptons.|Gesegnet sei der gesunde Menschenverstand. Wir nehmen an.
Mi conciencia dice que no, y mi consejo también.|My conscience says no, and so does my council.|A minha consciência diz que não, e o meu conselho também.|Ma conscience dit non, et mon conseil aussi.|Mein Gewissen sagt nein, und mein Rat auch.
Marea alta y aguas tibias: así nos sentimos con vosotros.|High tide and warm waters: that is how we feel with you.|Maré cheia e águas mornas: é assim que nos sentimos convosco.|Marée haute et eaux tièdes : voilà ce que nous ressentons avec vous.|Flut und warmes Wasser: So fühlen wir uns bei euch.
El agua está en calma. Decid lo que traéis.|The water is calm. Say what you bring.|A água está calma. Dizei o que trazeis.|L’eau est calme. Dites ce qui vous amène.|Das Wasser ist ruhig. Sagt, was ihr bringt.
Entre vosotros y nosotros hay hielo. No lo piséis.|There is ice between you and us. Do not step on it.|Entre vós e nós há gelo. Não o piseis.|Il y a de la glace entre vous et nous. Ne marchez pas dessus.|Zwischen euch und uns liegt Eis. Betretet es nicht.
El mar no odia a los barcos que hunde. Yo sí.|The sea does not hate the ships it sinks. I do.|O mar não odeia os barcos que afunda. Eu, sim.|La mer ne hait pas les navires qu’elle coule. Moi, si.|Das Meer hasst die Schiffe nicht, die es versenkt. Ich schon.
Las olas pequeñas siempre creen que son el mar.|Small waves always think they are the sea.|As ondas pequenas julgam sempre que são o mar.|Les petites vagues se prennent toujours pour la mer.|Kleine Wellen halten sich immer für das Meer.
El mar se retira y no sabemos si volverá.|The sea is receding, and we do not know if it will return.|O mar retira-se e não sabemos se voltará.|La mer se retire et nous ne savons pas si elle reviendra.|Das Meer weicht zurück, und wir wissen nicht, ob es wiederkommt.
Enturbiasteis nuestras aguas con sangre. Tardan años en aclararse.|You clouded our waters with blood. They take years to clear.|Turvastes as nossas águas com sangue. Demoram anos a clarear.|Vous avez troublé nos eaux de sang. Il leur faut des années pour redevenir claires.|Ihr habt unser Wasser mit Blut getrübt. Es braucht Jahre, um klar zu werden.
Vuestras promesas son espuma: brillan y desaparecen.|Your promises are foam: they shine and vanish.|As vossas promessas são espuma: brilham e desaparecem.|Vos promesses sont de l’écume : elles brillent et disparaissent.|Eure Versprechen sind Schaum: Sie glänzen und vergehen.
Hallamos vuestro anzuelo en nuestras redes. Qué torpeza.|We found your hook in our nets. How clumsy.|Encontrámos o vosso anzol nas nossas redes. Que falta de jeito.|Nous avons trouvé votre hameçon dans nos filets. Quelle maladresse.|Wir fanden euren Haken in unseren Netzen. Wie ungeschickt.
Os prestamos agua y nos devolvisteis sal.|We lent you water and you gave us back salt.|Emprestámos-vos água e devolvestes-nos sal.|Nous vous avons prêté de l’eau et vous nous avez rendu du sel.|Wir liehen euch Wasser, und ihr gabt uns Salz zurück.
Los arrecifes de {0} eran más viejos que vuestra especie. Cuidadlos, al menos.|The reefs of {0} were older than your species. At least look after them.|Os recifes de {0} eram mais velhos do que a vossa espécie. Cuidai deles, ao menos.|Les récifs de {0} étaient plus vieux que votre espèce. Prenez-en soin, au moins.|Die Riffe von {0} waren älter als eure Spezies. Hütet sie wenigstens.
Quien empuja el agua acaba mojado.|Whoever pushes water ends up wet.|Quem empurra a água acaba molhado.|Qui pousse l’eau finit mouillé.|Wer Wasser schiebt, wird nass.
Fuisteis puerto en plena tormenta. Nuestros mapas ya os llaman así.|You were a harbour in the storm. Our charts already call you that.|Fostes porto em plena tempestade. Os nossos mapas já vos chamam assim.|Vous avez été un port dans la tempête. Nos cartes vous nomment déjà ainsi.|Ihr wart ein Hafen im Sturm. So heißt ihr schon auf unseren Karten.
Lo que va con vosotros, vuelve. Como la marea.|What goes out with you comes back. Like the tide.|O que vai convosco, volta. Como a maré.|Ce qui part avec vous revient. Comme la marée.|Was mit euch geht, kehrt zurück. Wie die Flut.
Que fluya. Estamos de acuerdo.|Let it flow. We agree.|Que flua. Estamos de acordo.|Que cela coule. Nous sommes d’accord.|Lasst es fließen. Wir sind einverstanden.
Esa corriente no la seguimos.|We do not follow that current.|Essa corrente não a seguimos.|Nous ne suivons pas ce courant.|Dieser Strömung folgen wir nicht.
Sois piedra buena. No se lo digo a cualquiera.|You are good stone. I do not say that to just anyone.|Sois boa pedra. Não digo isto a qualquer um.|Vous êtes de la bonne pierre. Je ne le dis pas à n’importe qui.|Ihr seid guter Stein. Das sage ich nicht jedem.
Hablad despacio. Yo pienso despacio.|Speak slowly. I think slowly.|Falai devagar. Eu penso devagar.|Parlez lentement. Je pense lentement.|Sprecht langsam. Ich denke langsam.
Sois grava en el engranaje.|You are gravel in the gears.|Sois cascalho na engrenagem.|Vous êtes du gravier dans l’engrenage.|Ihr seid Kies im Getriebe.
Montaña despierta. Montaña cae encima.|Mountain awake. Mountain falls on you.|Montanha acorda. Montanha cai em cima.|Montagne se réveille. Montagne vous tombe dessus.|Berg erwacht. Berg fällt auf euch.
He tenido piedras en el zapato más grandes que vuestro imperio.|I have had stones in my shoe bigger than your empire.|Já tive pedras no sapato maiores do que o vosso império.|J’ai eu dans ma chaussure des cailloux plus gros que votre empire.|Ich hatte schon Steine im Schuh, die größer waren als euer Reich.
Me quedan grietas donde tenía mundos.|I have cracks where I once had worlds.|Restam-me fendas onde tinha mundos.|Il me reste des fissures là où j’avais des mondes.|Wo ich Welten hatte, habe ich nur noch Risse.
Golpeasteis primero. La roca recuerda cada golpe.|You struck first. Rock remembers every blow.|Golpeastes primeiro. A rocha recorda cada golpe.|Vous avez frappé les premiers. La roche se souvient de chaque coup.|Ihr habt zuerst geschlagen. Fels merkt sich jeden Schlag.
Vuestra palabra es arena. Yo no construyo sobre arena.|Your word is sand. I do not build on sand.|A vossa palavra é areia. Eu não construo sobre areia.|Votre parole est du sable. Je ne bâtis pas sur le sable.|Euer Wort ist Sand. Auf Sand baue ich nicht.
Gusanos en mi cantera. Con vuestro uniforme.|Worms in my quarry. Wearing your uniform.|Vermes na minha pedreira. Com o vosso uniforme.|Des vers dans ma carrière. Dans votre uniforme.|Würmer in meinem Steinbruch. In eurer Uniform.
Falta mineral. Lo he contado tres veces, y tardo mucho en contar.|Ore is missing. I counted three times, and I count slowly.|Falta minério. Contei três vezes, e demoro muito a contar.|Il manque du minerai. J’ai compté trois fois, et je compte lentement.|Es fehlt Erz. Ich habe dreimal gezählt, und ich zähle langsam.
{0} tenía el mejor granito. Me lo devolveréis, o me comeré vuestra luna.|{0} had the finest granite. Give it back, or I will eat your moon.|{0} tinha o melhor granito. Ou mo devolveis, ou como a vossa lua.|{0} avait le meilleur granit. Rendez-la-moi, ou je mange votre lune.|{0} hatte den besten Granit. Gebt es zurück, oder ich esse euren Mond.
Podéis empujar. Yo no me muevo.|You can push. I do not move.|Podeis empurrar. Eu não me mexo.|Vous pouvez pousser. Je ne bouge pas.|Ihr könnt drücken. Ich bewege mich nicht.
Sostuvisteis el techo cuando caía. Hermanos de roca.|You held the roof as it fell. Rock siblings.|Segurastes o teto quando caía. Irmãos de rocha.|Vous avez soutenu le toit quand il tombait. Frères de roche.|Ihr habt das Dach gehalten, als es fiel. Geschwister aus Fels.
Buen peso, buena medida. Seguid así.|Good weight, good measure. Keep it up.|Bom peso, boa medida. Continuai assim.|Bon poids, bonne mesure. Continuez ainsi.|Gutes Gewicht, gutes Maß. Weiter so.
Bien. Sellado en piedra.|Good. Set in stone.|Bem. Gravado em pedra.|Bien. Gravé dans la pierre.|Gut. In Stein gemeißelt.
No. Y tardaré un siglo en cambiar de idea.|No. And it will take me a century to change my mind.|Não. E demorarei um século a mudar de ideias.|Non. Et il me faudra un siècle pour changer d’avis.|Nein. Und ich brauche ein Jahrhundert, um meine Meinung zu ändern.
Vuestra mente es cálida. Nos gusta descansar cerca.|Your mind is warm. We like to rest nearby.|A vossa mente é quente. Gostamos de repousar por perto.|Votre esprit est chaleureux. Nous aimons nous reposer près de lui.|Euer Geist ist warm. Wir ruhen gern in seiner Nähe.
No hace falta que habléis. Pero nos gusta el sonido.|You need not speak. But we like the sound.|Não precisais de falar. Mas gostamos do som.|Vous n’avez pas besoin de parler. Mais nous aimons le son.|Ihr müsst nicht sprechen. Aber wir mögen den Klang.
Pensáis una cosa y decís otra. Se nota el eco.|You think one thing and say another. We hear the echo.|Pensais uma coisa e dizeis outra. Nota-se o eco.|Vous pensez une chose et en dites une autre. On entend l’écho.|Ihr denkt das eine und sagt das andere. Man hört das Echo.
Os oiremos gritar por dentro mucho antes de que gritéis.|We will hear you scream inside long before you scream.|Ouvir-vos-emos gritar por dentro muito antes de gritardes.|Nous vous entendrons hurler en dedans bien avant que vous ne hurliez.|Wir werden euch innerlich schreien hören, lange bevor ihr schreit.
Ya sabemos qué vais a pedir. Y ya sabéis la respuesta.|We already know what you will ask. And you already know the answer.|Já sabemos o que ides pedir. E já sabeis a resposta.|Nous savons déjà ce que vous allez demander. Et vous connaissez déjà la réponse.|Wir wissen schon, worum ihr bitten werdet. Und ihr kennt die Antwort.
Éramos una sola voz. Ahora somos un susurro.|We were a single voice. Now we are a whisper.|Éramos uma só voz. Agora somos um sussurro.|Nous étions une seule voix. Nous ne sommes plus qu’un murmure.|Wir waren eine einzige Stimme. Jetzt sind wir ein Flüstern.
Oímos la orden de ataque en vuestra cabeza un instante antes que los cañones.|We heard the order to attack in your mind an instant before the guns.|Ouvimos a ordem de ataque na vossa cabeça um instante antes dos canhões.|Nous avons entendu l’ordre d’attaque dans votre tête un instant avant les canons.|Wir hörten den Angriffsbefehl in eurem Kopf einen Augenblick vor den Kanonen.
Supimos que mentíais al firmar. Quisimos equivocarnos.|We knew you were lying when you signed. We wanted to be wrong.|Soubemos que mentíeis ao assinar. Quisemos estar enganados.|Nous savions que vous mentiez en signant. Nous voulions nous tromper.|Wir wussten beim Unterzeichnen, dass ihr lügt. Wir wollten uns irren.
Enviar espías a un pueblo que lee mentes. De verdad.|Sending spies to a people who read minds. Really.|Enviar espiões a um povo que lê mentes. A sério.|Envoyer des espions chez un peuple qui lit dans les esprits. Vraiment.|Spione zu einem Volk zu schicken, das Gedanken liest. Wirklich.
Pensáis en esa deuda más de lo que admitís.|You think about that debt more than you admit.|Pensais nessa dívida mais do que admitis.|Vous pensez à cette dette plus que vous ne l’avouez.|Ihr denkt öfter an diese Schuld, als ihr zugebt.
Aún oímos soñar a los de {0}. Sueñan con nosotros.|We still hear those on {0} dreaming. They dream of us.|Ainda ouvimos sonhar os de {0}. Sonham connosco.|Nous entendons encore rêver ceux de {0}. Ils rêvent de nous.|Wir hören die Leute auf {0} noch träumen. Sie träumen von uns.
Bajo vuestra amenaza hay miedo. Lo oímos muy bien.|There is fear beneath your threat. We hear it very clearly.|Há medo por baixo da vossa ameaça. Ouvimo-lo muito bem.|Sous votre menace, il y a la peur. Nous l’entendons très bien.|Unter eurer Drohung liegt Angst. Wir hören sie sehr deutlich.
Lo hicisteis sin esperar nada. Lo sabemos: miramos.|You did it expecting nothing. We know: we looked.|Fizeste-lo sem esperar nada. Sabemo-lo: fomos ver.|Vous l’avez fait sans rien attendre. Nous le savons : nous avons regardé.|Ihr habt es ohne jede Erwartung getan. Wir wissen es: Wir haben nachgesehen.
Decís lo que pensáis. Qué descanso.|You say what you think. How restful.|Dizeis o que pensais. Que descanso.|Vous dites ce que vous pensez. Quel repos.|Ihr sagt, was ihr denkt. Wie erholsam.
Sí. Lo decidimos antes de que preguntarais.|Yes. We decided before you asked.|Sim. Decidimos antes de perguntardes.|Oui. Nous l’avions décidé avant votre question.|Ja. Wir haben es entschieden, bevor ihr gefragt habt.
No. Y ya lo sabíais.|No. And you already knew.|Não. E já o sabíeis.|Non. Et vous le saviez déjà.|Nein. Und das wusstet ihr bereits.
Hay cubierta libre a mi lado. No la ofrezco a menudo.|There is room on deck beside me. I do not offer it often.|Há convés livre ao meu lado. Não o ofereço muitas vezes.|Il y a de la place sur le pont à mes côtés. Je ne l’offre pas souvent.|Neben mir ist noch Platz an Deck. Das biete ich nicht oft an.
Puente a la escucha. Sed breves.|Bridge listening. Be brief.|Ponte à escuta. Sede breves.|La passerelle vous écoute. Soyez brefs.|Brücke hört. Fasst euch kurz.
Mantened la distancia y las escotillas a la vista.|Keep your distance and your hatches where we can see them.|Mantende a distância e as escotilhas à vista.|Gardez vos distances et vos écoutilles bien en vue.|Haltet Abstand und die Luken in Sicht.
Todas las baterías cargadas. No habrá segundo aviso.|All batteries loaded. There will be no second warning.|Todas as baterias carregadas. Não haverá segundo aviso.|Toutes les batteries sont chargées. Il n’y aura pas de second avertissement.|Alle Batterien geladen. Eine zweite Warnung gibt es nicht.
Mis cadetes usan vuestras formaciones como ejemplo de lo que no se hace.|My cadets study your formations as an example of what not to do.|Os meus cadetes usam as vossas formações como exemplo do que não se faz.|Mes cadets étudient vos formations comme exemple à ne pas suivre.|Meine Kadetten studieren eure Formationen als Beispiel dafür, wie man es nicht macht.
Doce naves con las luces apagadas. Conocía a cada tripulación.|Twelve ships with their lights out. I knew every crew.|Doze naves de luzes apagadas. Conhecia cada tripulação.|Douze vaisseaux aux feux éteints. Je connaissais chaque équipage.|Zwölf Schiffe mit erloschenen Lichtern. Ich kannte jede Besatzung.
Abristeis fuego sin bandera de aviso. Consta en el cuaderno de bitácora.|You opened fire without a warning flag. It is in the ship’s log.|Abristes fogo sem bandeira de aviso. Consta no diário de bordo.|Vous avez ouvert le feu sans pavillon d’avertissement. C’est inscrit au journal de bord.|Ihr habt ohne Warnflagge das Feuer eröffnet. Es steht im Logbuch.
En la Armada, a quien abandona su puesto se le deja en el muelle. Vosotros ya estáis en él.|In the Armada, whoever deserts their post is left on the dock. You are already on it.|Na Armada, quem abandona o posto fica no cais. Vós já lá estais.|Dans l’Armada, qui déserte son poste reste à quai. Vous y êtes déjà.|In der Armada bleibt am Kai, wer seinen Posten verlässt. Ihr steht schon dort.
Vuestro saboteador dejó la llave inglesa. Os la devolveré a gran velocidad.|Your saboteur left the wrench behind. I will return it at high speed.|O vosso sabotador deixou a chave inglesa. Devolvo-vo-la a alta velocidade.|Votre saboteur a oublié sa clé anglaise. Je vous la rendrai à grande vitesse.|Euer Saboteur hat den Schraubenschlüssel vergessen. Ihr bekommt ihn mit hoher Geschwindigkeit zurück.
Con ese dinero se pagaba el oxígeno. Haced la cuenta.|That money paid for oxygen. Do the maths.|Com esse dinheiro pagava-se o oxigénio. Fazei as contas.|Cet argent payait l’oxygène. Faites le calcul.|Mit dem Geld wurde Sauerstoff bezahlt. Rechnet es euch aus.
{0} era lo más parecido a un puerto que hemos tenido.|{0} was the closest thing to a home port we ever had.|{0} era o mais parecido com um porto que alguma vez tivemos.|{0} était ce que nous avons eu de plus proche d’un port d’attache.|{0} war das, was einem Heimathafen am nächsten kam.
He visto amenazas mejores dibujadas en un hangar.|I have seen better threats scrawled on a hangar wall.|Já vi ameaças melhores rabiscadas num hangar.|J’ai vu de meilleures menaces griffonnées dans un hangar.|Ich habe schon bessere Drohungen an Hangarwänden gelesen.
Respondisteis a nuestra llamada de socorro. Una tripulación no olvida eso.|You answered our distress call. A crew never forgets that.|Respondestes ao nosso pedido de socorro. Uma tripulação não esquece isso.|Vous avez répondu à notre appel de détresse. Un équipage n’oublie pas cela.|Ihr habt auf unseren Notruf geantwortet. So etwas vergisst keine Mannschaft.
Rumbo estable y palabra firme. Bien por vosotros.|Steady course and a firm word. Good for you.|Rumo estável e palavra firme. Ainda bem.|Cap stable et parole ferme. C’est tout à votre honneur.|Stabiler Kurs und festes Wort. Gut gemacht.
Recibido y conforme. Cambio.|Received and agreed. Over.|Recebido e de acordo. Escuto.|Bien reçu, accord donné. À vous.|Verstanden und einverstanden. Kommen.
Negativo. Despejad el canal.|Negative. Clear the channel.|Negativo. Libertai o canal.|Négatif. Libérez le canal.|Negativ. Macht den Kanal frei.
Donde pisáis, brota algo bueno. Quedaos.|Something good sprouts where you tread. Stay.|Onde pisais, brota algo bom. Ficai.|Là où vous marchez, quelque chose de bon pousse. Restez.|Wo ihr geht, sprießt Gutes. Bleibt.
La red os oye. Tenemos todo el tiempo del suelo.|The network hears you. We have all the time in the soil.|A rede ouve-vos. Temos todo o tempo do solo.|Le réseau vous entend. Nous avons tout le temps du sol.|Das Geflecht hört euch. Wir haben alle Zeit des Bodens.
Notamos algo amargo en la tierra que compartimos.|We taste something bitter in the soil we share.|Sentimos algo amargo na terra que partilhamos.|Nous sentons de l’amertume dans la terre que nous partageons.|Wir schmecken etwas Bitteres in der Erde, die wir teilen.
Todo lo que levantáis acabará siendo abono.|Everything you build will end up as compost.|Tudo o que ergueis acabará em adubo.|Tout ce que vous bâtissez finira en engrais.|Alles, was ihr errichtet, wird einmal Dünger.
Los árboles altos se ríen del moho. Luego caen.|Tall trees laugh at the mould. Then they fall.|As árvores altas riem-se do bolor. Depois caem.|Les grands arbres se moquent de la moisissure. Puis ils tombent.|Hohe Bäume lachen über den Schimmel. Dann fallen sie.
Nos hemos secado hasta la raíz. Queda una espora. Quizá baste.|We have dried to the root. One spore remains. Perhaps it is enough.|Secámos até à raiz. Resta um esporo. Talvez baste.|Nous avons séché jusqu’à la racine. Il reste une spore. Peut-être suffira-t-elle.|Wir sind bis zur Wurzel verdorrt. Eine Spore bleibt. Vielleicht genügt sie.
Quemasteis el bosque. Del fuego también se crece.|You burned the forest. One can grow from fire too.|Queimastes a floresta. Do fogo também se cresce.|Vous avez brûlé la forêt. On pousse aussi après le feu.|Ihr habt den Wald verbrannt. Auch aus Feuer wächst man.
Arrancasteis el injerto cuando ya había prendido.|You tore out the graft once it had taken hold.|Arrancastes o enxerto quando já tinha pegado.|Vous avez arraché la greffe alors qu’elle avait pris.|Ihr habt den Pfropf herausgerissen, als er schon angewachsen war.
Algo vuestro se pudrió en nuestras raíces. Lo digerimos.|Something of yours rotted in our roots. We digested it.|Algo vosso apodreceu nas nossas raízes. Digerimo-lo.|Quelque chose à vous a pourri dans nos racines. Nous l’avons digéré.|Etwas von euch ist in unseren Wurzeln verfault. Wir haben es verdaut.
Tomasteis savia y no devolvisteis nada. Eso es un parásito.|You took sap and gave nothing back. That is a parasite.|Tomastes seiva e não devolvestes nada. Isso é um parasita.|Vous avez pris la sève sans rien rendre. Cela s’appelle un parasite.|Ihr nahmt Saft und gabt nichts zurück. So etwas nennt man Parasit.
Seguimos vivos bajo el suelo de {0}. Dormid tranquilos.|We are still alive beneath the soil of {0}. Sleep well.|Continuamos vivos sob o solo de {0}. Dormi descansados.|Nous vivons encore sous le sol de {0}. Dormez tranquilles.|Unter dem Boden von {0} leben wir noch. Schlaft gut.
Podad cuanto queráis. Rebrotamos.|Prune all you like. We grow back.|Podai quanto quiserdes. Rebentamos de novo.|Taillez autant que vous voulez. Nous repoussons.|Schneidet, so viel ihr wollt. Wir treiben neu aus.
Nos disteis sombra cuando el sol mataba. Sois parte del bosque.|You gave us shade when the sun was killing. You are part of the forest.|Destes-nos sombra quando o sol matava. Sois parte da floresta.|Vous nous avez donné de l’ombre quand le soleil tuait. Vous faites partie de la forêt.|Ihr gabt uns Schatten, als die Sonne tötete. Ihr gehört zum Wald.
Intercambio justo. Así viven los hongos y los árboles.|Fair exchange. That is how fungi and trees live.|Troca justa. É assim que vivem os fungos e as árvores.|Un échange juste. Ainsi vivent les champignons et les arbres.|Gerechter Tausch. So leben Pilze und Bäume.
Que eche raíces. Aceptamos.|Let it take root. We accept.|Que ganhe raízes. Aceitamos.|Que cela prenne racine. Nous acceptons.|Möge es Wurzeln schlagen. Wir nehmen an.
Esa semilla no la plantamos.|We will not plant that seed.|Essa semente não a plantamos.|Nous ne plantons pas cette graine.|Diesen Samen pflanzen wir nicht.
Le declaraste la guerra|You declared war on them|Declaraste-lhe guerra|Tu leur as déclaré la guerre|Du hast ihnen den Krieg erklärt
No cumpliste tu palabra|You broke your word|Não cumpriste a tua palavra|Tu n’as pas tenu parole|Du hast dein Wort gebrochen
Pilló a tus espías|They caught your spies|Apanhou os teus espiões|Tes espions ont été pris|Deine Spione wurden erwischt
Pillaron a tus espías|They caught your spies|Apanharam os teus espiões|Tes espions ont été pris|Deine Spione wurden erwischt
No le pagaste lo que debías|You did not pay what you owed|Não lhe pagaste o que devias|Tu n’as pas payé ta dette|Du hast deine Schulden nicht bezahlt
Le quitaste {0}|You took {0} from them|Tiraste-lhe {0}|Tu leur as pris {0}|Du hast ihnen {0} genommen
Le apretaste las tuercas|You put pressure on them|Fizeste pressão|Tu leur as mis la pression|Du hast sie unter Druck gesetzt
Estuviste cuando te necesitaba|You were there when they needed you|Estiveste lá quando precisava|Tu étais là en cas de besoin|Du warst da, als man dich brauchte
Cumples lo que firmas|You honour what you sign|Cumpres o que assinas|Tu tiens tes engagements|Du hältst, was du unterschreibst
En calma|Calm|Em calma|Calme|Ruhig
De buen humor|In good spirits|De bom humor|De bonne humeur|Gut gelaunt
Distante|Distant|Distante|Sur la réserve|Distanziert
En cólera|Furious|Em fúria|En colère|Voller Zorn
Arrogante|Haughty|Arrogante|Avec dédain|Überheblich
Sin esperanza|Hopeless|Sem esperança|Sans espoir|Ohne Hoffnung
Todavía no tiene nada que recordar de ti.|They have nothing to remember you by yet.|Ainda não tem nada de ti para recordar.|Aucun souvenir de toi pour l’instant.|Noch gibt es nichts, woran man sich bei dir erinnert.
se le pasa en|fades in|passa em|s’efface dans|verblasst in
Lo que recuerda de ti|What they remember about you|O que recorda de ti|Ses souvenirs de toi|Was man über dich weiß
Encuentra naves o planetas de otro imperio para hablar con su líder.|Find another empire’s ships or planets to talk to its leader.|Encontra naves ou planetas de outro império para falar com o seu líder.|Trouve des vaisseaux ou des planètes d’un autre empire pour parler à son dirigeant.|Finde Schiffe oder Planeten eines anderen Imperiums, um mit dessen Anführung zu sprechen.
Eliminado|Eliminated|Eliminado|Éliminé|Vernichtet
Vasallo|Vassal|Vassalo|Vassal|Vasall
Aliado|Ally|Aliado|Allié|Verbündet
Imperios que aún no conoces|Empires you have not met yet|Impérios que ainda não conheces|Empires que tu ne connais pas encore|Imperien, die du noch nicht kennst
por conocer|to meet|por conhecer|à rencontrer|unbekannt
Acuerdos|Agreements|Acordos|Accords|Abkommen
Presión|Pressure|Pressão|Pression|Druck
Levantar embargo|Lift embargo|Levantar embargo|Lever l’embargo|Embargo aufheben
Imponer embargo|Impose embargo|Impor embargo|Imposer un embargo|Embargo verhängen
Espionaje|Espionage|Espionagem|Espionnage|Spionage
Espionaje · espera {0} t|Espionage · wait {0} t|Espionagem · espera {0} t|Espionnage · attends {0} t|Spionage · {0} R warten
Comunicación|Communication|Comunicação|Communication|Funkspruch
Tuyo|Yours|Teu|À toi|Eigene
pacto def.|def. pact|pacto def.|pacte déf.|Verteidigungspakt
fronteras ab.|open borders|fronteiras ab.|frontières ouv.|offene Grenzen
garantizado|guaranteed|garantido|garanti|garantiert
embargo|embargo|embargo|embargo|Embargo
Romper pacto def.|Break def. pact|Romper pacto def.|Rompre le pacte déf.|Verteidigungspakt brechen
Cerrar fronteras|Close borders|Fechar fronteiras|Fermer les frontières|Grenzen schließen
Retirar garantía|Withdraw guarantee|Retirar garantia|Retirer la garantie|Garantie zurückziehen
Garantizar indep.|Guarantee indep.|Garantir indep.|Garantir l’indép.|Unabhängigkeit garantieren
Espías activos ({0} t)|Active spies ({0} t)|Espiões ativos ({0} t)|Espions actifs ({0} t)|Aktive Spione ({0} R)
· Confianza:|· Trust:|· Confiança:|· Confiance :|· Vertrauen:
Llamar vs {0}|Call against {0}|Chamar contra {0}|Appeler contre {0}|Gegen {0} rufen
espera {0} t|wait {0} t|espera {0} t|attends {0} t|{0} R warten
Paz|Peace|Paz|Paix|Frieden
Vas en cabeza.|You are in the lead.|Vais à frente.|Tu es en tête.|Du liegst vorn.
Construye una estación orbital en {0}: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos.|Build an orbital station at {0}: it claims the system (nobody else can colonise it), extends your sensors and takes modules.|Constrói uma estação orbital em {0}: reclama o sistema (mais ninguém o poderá colonizar), amplia os teus sensores e aceita módulos.|Construis une station orbitale à {0} : elle revendique le système (personne d’autre ne pourra le coloniser), étend tes capteurs et accepte des modules.|Baue eine Orbitalstation bei {0}: Sie beansprucht das System (niemand sonst kann es besiedeln), erweitert deine Sensoren und nimmt Module auf.
Nacionalizaron tu negocio|They nationalised your business|Nacionalizaram o teu negócio|Ils ont nationalisé ton affaire|Sie haben dein Geschäft verstaatlicht
Otras {0} filiales se marchan.|Another {0} branches are leaving.|Outras {0} filiais vão-se embora.|{0} autres filiales s’en vont.|Weitere {0} Filialen ziehen ab.
Las demás compañías toman nota.|The other companies take note.|As outras companhias tomam nota.|Les autres compagnies en prennent note.|Die anderen Gesellschaften merken sich das.
La propuesta sale adelante.|The proposal passes.|A proposta é aprovada.|La proposition est adoptée.|Der Vorschlag wird angenommen.
La propuesta no sale adelante.|The proposal fails.|A proposta é rejeitada.|La proposition est rejetée.|Der Vorschlag scheitert.
+12 % ataque y +9 % velocidad por nivel. Desbloquea cruceros (1), destructores (3) y acorazados (5).|+12% attack and +9% speed per level. Unlocks cruisers (1), destroyers (3) and battleships (5).|+12 % de ataque e +9 % de velocidade por nível. Desbloqueia cruzadores (1), contratorpedeiros (3) e couraçados (5).|+12 % d’attaque et +9 % de vitesse par niveau. Débloque croiseurs (1), destroyers (3) et cuirassés (5).|+12 % Angriff und +9 % Tempo pro Stufe. Schaltet Kreuzer (1), Zerstörer (3) und Schlachtschiffe (5) frei.
+12 % minería, +8 % fábricas y +12 % casco y defensas por nivel. Desbloquea estaciones nv. 2 (2), nv. 3 (4) y acorazados (4).|+12% mining, +8% factories and +12% hull and defences per level. Unlocks stations lv. 2 (2), lv. 3 (4) and battleships (4).|+12 % de mineração, +8 % de fábricas e +12 % de casco e defesas por nível. Desbloqueia estações nv. 2 (2), nv. 3 (4) e couraçados (4).|+12 % d’extraction, +8 % d’usines et +12 % de coque et défenses par niveau. Débloque stations niv. 2 (2), niv. 3 (4) et cuirassés (4).|+12 % Bergbau, +8 % Fabriken und +12 % Rumpf und Verteidigung pro Stufe. Schaltet Stationen St. 2 (2), St. 3 (4) und Schlachtschiffe (4) frei.
+6° de tolerancia térmica, +8 % crecimiento y +8 % comercio y cohesión por nivel. Nivel 3: desbloquea la terraformación.|+6° heat tolerance, +8% growth and +8% trade and cohesion per level. Level 3: unlocks terraforming.|+6° de tolerância térmica, +8 % de crescimento e +8 % de comércio e coesão por nível. Nível 3: desbloqueia a terraformação.|+6° de tolérance thermique, +8 % de croissance et +8 % de commerce et cohésion par niveau. Niveau 3 : débloque la terraformation.|+6° Temperaturtoleranz, +8 % Wachstum und +8 % Handel und Zusammenhalt pro Stufe. Stufe 3: schaltet Terraforming frei.
+25 % de guarnición en todos tus planetas.|+25% garrison on all your planets.|+25 % de guarnição em todos os teus planetas.|+25 % de garnison sur toutes tes planètes.|+25 % Garnison auf allen deinen Planeten.
Todo el imperio|Whole empire|Todo o império|Tout l’empire|Ganzes Imperium
+50 % defensas|+50% defences|+50 % defesas|+50 % défenses|+50 % Verteidigung
+60 % defensas|+60% defences|+60 % defesas|+60 % défenses|+60 % Verteidigung
+35 % límite de defensas|+35% defence limit|+35 % limite de defesas|+35 % limite de défenses|+35 % Verteidigungslimit
+40 % límite de defensas|+40% defence limit|+40 % limite de defesas|+40 % limite de défenses|+40 % Verteidigungslimit
−10 % coste de naves|−10% ship cost|−10 % custo das naves|−10 % coût des vaisseaux|−10 % Schiffskosten
−15 % coste de naves|−15% ship cost|−15 % custo das naves|−15 % coût des vaisseaux|−15 % Schiffskosten
+40 % fuerza y +30 % límite de defensas|+40% strength and +30% defence limit|+40 % força e +30 % limite de defesas|+40 % de force et +30 % de limite de défenses|+40 % Stärke und +30 % Verteidigungslimit
−10 % ingresos|−10% income|−10 % receitas|−10 % revenus|−10 % Einnahmen
+15 % reparación|+15% repair|+15 % reparação|+15 % réparation|+15 % Reparatur
−10 % minería|−10% mining|−10 % mineração|−10 % extraction|−10 % Bergbau
En estudio|Under study|Em estudo|À l’étude|Wird untersucht
Era Atómica|Atomic Age|Era Atómica|Ère atomique|Atomzeitalter
+25 % crecimiento|+25% growth|+25 % crescimento|+25 % croissance|+25 % Wachstum
+20 % pob. máx.|+20% max. pop.|+20 % pop. máx.|+20 % pop. max.|+20 % max. Bev.
terraformación a mitad de coste y doble de rápida (10°/t).|terraforming at half cost and twice as fast (10°/t).|terraformação a metade do custo e duas vezes mais rápida (10°/t).|terraformation à moitié prix et deux fois plus rapide (10°/t).|Terraforming zum halben Preis und doppelt so schnell (10°/R).
+20 % ataque y velocidad de flotas|+20% fleet attack and speed|+20 % ataque e velocidade das frotas|+20 % d’attaque et de vitesse des flottes|+20 % Angriff und Tempo der Flotten
+20 % investigación.|+20% research.|+20 % investigação.|+20 % recherche.|+20 % Forschung.
+15 % ataque naval y +15 % investigación (trofeo de la Crisis).|+15% naval attack and +15% research (Crisis trophy).|+15 % ataque naval e +15 % investigação (troféu da Crise).|+15 % d’attaque navale et +15 % de recherche (trophée de la Crise).|+15 % Flottenangriff und +15 % Forschung (Trophäe der Krise).
{0} ya es un {1}.|{0} is now a {1}.|{0} já é um {1}.|{0} est désormais un {1}.|{0} ist jetzt ein {1}.
+10 % de daño.|+10% damage.|+10 % de dano.|+10 % de dégâts.|+10 % Schaden.
estándar|standard|padrão|standard|Standard
Ya hay una estación|There is already a station|Já há uma estação|Il y a déjà une station|Es gibt bereits eine Station
Necesitas una nave en órbita|You need a ship in orbit|Precisas de uma nave em órbita|Il te faut un vaisseau en orbite|Du brauchst ein Schiff im Orbit
Hay enemigos en órbita|There are enemies in orbit|Há inimigos em órbita|Des ennemis sont en orbite|Feinde sind im Orbit
Límite de estaciones ({0})|Station limit ({0})|Limite de estações ({0})|Limite de stations ({0})|Stationslimit ({0})
Estación|Station|Estação|Station|Station
Nivel máximo|Maximum level|Nível máximo|Niveau maximal|Höchststufe
Solo en gigantes gaseosos|Only on gas giants|Só em gigantes gasosos|Seulement sur les géantes gazeuses|Nur bei Gasriesen
Ya instalado|Already installed|Já instalado|Déjà installé|Bereits eingebaut
Sin huecos: mejora la estación|No slots left: upgrade the station|Sem espaço: melhora a estação|Plus d’emplacement : améliore la station|Keine Plätze frei: Werte die Station auf
¡{0} es tuyo! La guarnición se rinde tras {1} turno de combate terrestre.|{0} is yours! The garrison surrenders after {1} turn of ground combat.|{0} é teu! A guarnição rende-se após {1} turno de combate terrestre.|{0} est à toi ! La garnison se rend après {1} tour de combat au sol.|{0} gehört dir! Die Garnison ergibt sich nach {1} Runde Bodenkampf.
tus tropas|your troops|as tuas tropas|tes troupes|deine Truppen
Frío|Cold|Frio|Froid|Kalt
Cálido|Warm|Quente|Chaud|Warm
Terraformación iniciada|Terraforming started|Terraformação iniciada|Terraformation lancée|Terraforming begonnen
Excavación iniciada|Excavation started|Escavação iniciada|Fouille lancée|Ausgrabung begonnen
Vasallaje impuesto en la paz|Vassalage imposed at the peace|Vassalagem imposta na paz|Vassalité imposée à la paix|Vasallentum im Frieden erzwungen
Se ofrecieron como vasallos|They offered to be your vassals|Ofereceram-se como vassalos|Ils se sont offerts comme vassaux|Sie boten sich als Vasallen an
no hay guerra|there is no war|não há guerra|il n’y a pas de guerre|kein Krieg
Conservas {0} planeta ocupado.|You keep {0} occupied planet.|Ficas com {0} planeta ocupado.|Tu gardes {0} planète occupée.|Du behältst {0} besetzten Planeten.
Conservas {0} planetas ocupados.|You keep {0} occupied planets.|Ficas com {0} planetas ocupados.|Tu gardes {0} planètes occupées.|Du behältst {0} besetzte Planeten.
Cobras {0} cr y 12 cristal en reparaciones.|You receive {0} cr and 12 crystal in reparations.|Recebes {0} cr e 12 de cristal em reparações.|Tu reçois {0} cr et 12 de cristal en réparations.|Du erhältst {0} Cr und 12 Kristall als Reparationen.
Pagas {0} cr de indemnización.|You pay {0} cr in compensation.|Pagas {0} cr de indemnização.|Tu paies {0} cr d’indemnités.|Du zahlst {0} Cr Entschädigung.
Se convierte en tu estado vasallo.|It becomes your vassal state.|Torna-se o teu estado vassalo.|Il devient ton État vassal.|Es wird dein Vasallenstaat.
Rompiste la tregua con {0}|You broke the truce with {0}|Rompeste a trégua com {0}|Tu as rompu la trêve avec {0}|Du hast den Waffenstillstand mit {0} gebrochen
Traicionaste tu pacto con {0}|You betrayed your pact with {0}|Traíste o teu pacto com {0}|Tu as trahi ton pacte avec {0}|Du hast deinen Pakt mit {0} verraten
Atacaste sin motivo a {0}|You attacked {0} without cause|Atacaste sem motivo {0}|Tu as attaqué {0} sans raison|Du hast {0} grundlos angegriffen
Red de espías activa sobre {0} durante 12 turnos.|Spy network active on {0} for 12 turns.|Rede de espiões ativa sobre {0} durante 12 turnos.|Réseau d’espions actif sur {0} pendant 12 tours.|Spionagenetz bei {0} für 12 Runden aktiv.
Espías roban +{0} de investigación a {1} (descubiertos: −20 opinión).|Spies steal +{0} research from {1} (caught: −20 opinion).|Espiões roubam +{0} de investigação a {1} (descobertos: −20 de opinião).|Des espions volent +{0} de recherche à {1} (découverts : −20 d’opinion).|Spione stehlen +{0} Forschung von {1} (entdeckt: −20 Meinung).
Espías roban +{0} de investigación a {1}.|Spies steal +{0} research from {1}.|Espiões roubam +{0} de investigação a {1}.|Des espions volent +{0} de recherche à {1}.|Spione stehlen +{0} Forschung von {1}.
Sin objetivos que sabotear en {0}.|No targets to sabotage in {0}.|Sem alvos para sabotar em {0}.|Aucune cible à saboter chez {0}.|Keine Sabotageziele bei {0}.
Sabotaje en {0}: −{1} defensas (descubiertos: −25 opinión).|Sabotage at {0}: −{1} defences (caught: −25 opinion).|Sabotagem em {0}: −{1} defesas (descobertos: −25 de opinião).|Sabotage à {0} : −{1} défenses (découverts : −25 d’opinion).|Sabotage bei {0}: −{1} Verteidigung (entdeckt: −25 Meinung).
Sabotaje en {0}: −{1} defensas.|Sabotage at {0}: −{1} defences.|Sabotagem em {0}: −{1} defesas.|Sabotage à {0} : −{1} défenses.|Sabotage bei {0}: −{1} Verteidigung.
No hay otros imperios rivales entre los que sembrar discordia.|There are no other rival empires to sow discord between.|Não há outros impérios rivais entre os quais semear discórdia.|Il n’y a pas d’autres empires rivaux entre lesquels semer la discorde.|Es gibt keine anderen Rivalen, zwischen denen sich Zwietracht säen ließe.
Agentes siembran discordia entre {0} y {1} (−35 opinión).|Agents sow discord between {0} and {1} (−35 opinion).|Agentes semeiam discórdia entre {0} e {1} (−35 de opinião).|Des agents sèment la discorde entre {0} et {1} (−35 d’opinion).|Agenten säen Zwietracht zwischen {0} und {1} (−35 Meinung).
{0} sube al nivel {1}.|{0} rises to level {1}.|{0} sobe para o nível {1}.|{0} passe au niveau {1}.|{0} steigt auf Stufe {1}.
Renueva su mandato.|Their mandate is renewed.|Renova o mandato.|Son mandat est renouvelé.|Das Mandat wird verlängert.
Dentro hay un archivo intacto.|Inside is an intact archive.|Lá dentro há um arquivo intacto.|À l’intérieur se trouve une archive intacte.|Darin liegt ein unversehrtes Archiv.
tu mundo|your world|o teu mundo|ton monde|deine Welt
tu capital|your capital|a tua capital|ta capitale|deine Hauptstadt
Los cristales revelan una nueva física.|The crystals reveal a new physics.|Os cristais revelam uma nova física.|Les cristaux révèlent une nouvelle physique.|Die Kristalle enthüllen eine neue Physik.
+{0}k de población en {1}|+{0}k population on {1}|+{0}k de população em {1}|+{0}k d’habitants sur {1}|+{0}k Bevölkerung auf {1}
Extraes archivos secretos y +300 créditos.|You recover secret files and +300 credits.|Extrais arquivos secretos e +300 créditos.|Tu récupères des archives secrètes et +300 crédits.|Du birgst geheime Akten und +300 Credits.
Coloniza {0} planeta más|Colonise {0} more planet|Coloniza mais {0} planeta|Colonise encore {0} planète|Besiedle {0} weitere Welt
Destruye {0} naves enemigas|Destroy {0} enemy ships|Destrói {0} naves inimigas|Détruis {0} vaisseaux ennemis|Zerstöre {0} feindliche Schiffe
Conquista un planeta enemigo|Conquer an enemy planet|Conquista um planeta inimigo|Conquiers une planète ennemie|Erobere einen feindlichen Planeten
Firma un acuerdo comercial|Sign a trade agreement|Assina um acordo comercial|Signe un accord commercial|Schließe ein Handelsabkommen
{0} ha sometido a todos sus rivales en {1} turnos. La galaxia entera responde ahora ante ti.|{0} has subdued all rivals in {1} turns. The whole galaxy now answers to you.|{0} submeteu todos os rivais em {1} turnos. Toda a galáxia responde agora perante ti.|{0} a soumis tous les rivaux en {1} tours. La galaxie entière te répond désormais.|{0} hat alle Rivalen in {1} Runden unterworfen. Die ganze Galaxis gehorcht nun dir.
{0} han sometido a todos sus rivales en {1} turnos. La galaxia entera responde ahora ante ti.|{0} have subdued all rivals in {1} turns. The whole galaxy now answers to you.|{0} submeteram todos os rivais em {1} turnos. Toda a galáxia responde agora perante ti.|{0} ont soumis tous les rivaux en {1} tours. La galaxie entière te répond désormais.|{0} haben alle Rivalen in {1} Runden unterworfen. Die ganze Galaxis gehorcht nun dir.
{0} ha sometido a su único rival en {1} turnos. La galaxia entera responde ahora ante ti.|{0} has subdued the only rival in {1} turns. The whole galaxy now answers to you.|{0} submeteu o único rival em {1} turnos. Toda a galáxia responde agora perante ti.|{0} a soumis l’unique rival en {1} tours. La galaxie entière te répond désormais.|{0} hat den einzigen Rivalen in {1} Runden unterworfen. Die ganze Galaxis gehorcht nun dir.
{0} han sometido a su único rival en {1} turnos. La galaxia entera responde ahora ante ti.|{0} have subdued the only rival in {1} turns. The whole galaxy now answers to you.|{0} submeteram o único rival em {1} turnos. Toda a galáxia responde agora perante ti.|{0} ont soumis l’unique rival en {1} tours. La galaxie entière te répond désormais.|{0} haben den einzigen Rivalen in {1} Runden unterworfen. Die ganze Galaxis gehorcht nun dir.
{0} ha eliminado a todos sus rivales en {1} turnos. La galaxia entera responde ahora ante ti.|{0} has eliminated all rivals in {1} turns. The whole galaxy now answers to you.|{0} eliminou todos os rivais em {1} turnos. Toda a galáxia responde agora perante ti.|{0} a éliminé tous les rivaux en {1} tours. La galaxie entière te répond désormais.|{0} hat alle Rivalen in {1} Runden ausgeschaltet. Die ganze Galaxis gehorcht nun dir.
{0} han eliminado a todos sus rivales en {1} turnos. La galaxia entera responde ahora ante ti.|{0} have eliminated all rivals in {1} turns. The whole galaxy now answers to you.|{0} eliminaram todos os rivais em {1} turnos. Toda a galáxia responde agora perante ti.|{0} ont éliminé tous les rivaux en {1} tours. La galaxie entière te répond désormais.|{0} haben alle Rivalen in {1} Runden ausgeschaltet. Die ganze Galaxis gehorcht nun dir.
{0} ha eliminado a su único rival en {1} turnos. La galaxia entera responde ahora ante ti.|{0} has eliminated the only rival in {1} turns. The whole galaxy now answers to you.|{0} eliminou o único rival em {1} turnos. Toda a galáxia responde agora perante ti.|{0} a éliminé l’unique rival en {1} tours. La galaxie entière te répond désormais.|{0} hat den einzigen Rivalen in {1} Runden ausgeschaltet. Die ganze Galaxis gehorcht nun dir.
{0} han eliminado a su único rival en {1} turnos. La galaxia entera responde ahora ante ti.|{0} have eliminated the only rival in {1} turns. The whole galaxy now answers to you.|{0} eliminaram o único rival em {1} turnos. Toda a galáxia responde agora perante ti.|{0} ont éliminé l’unique rival en {1} tours. La galaxie entière te répond désormais.|{0} haben den einzigen Rivalen in {1} Runden ausgeschaltet. Die ganze Galaxis gehorcht nun dir.
Al llegar el turno {0}, {1} tiene la mejor puntuación de la galaxia: {2} puntos.|On turn {0}, {1} has the best score in the galaxy: {2} points.|Ao chegar o turno {0}, {1} tem a melhor pontuação da galáxia: {2} pontos.|Au tour {0}, {1} a le meilleur score de la galaxie : {2} points.|In Runde {0} hat {1} die höchste Punktzahl der Galaxis: {2} Punkte.
Al llegar el turno {0}, {1} tienen la mejor puntuación de la galaxia: {2} puntos.|On turn {0}, {1} have the best score in the galaxy: {2} points.|Ao chegar o turno {0}, {1} têm a melhor pontuação da galáxia: {2} pontos.|Au tour {0}, {1} ont le meilleur score de la galaxie : {2} points.|In Runde {0} haben {1} die höchste Punktzahl der Galaxis: {2} Punkte.
Al llegar el turno {0}, {1} te supera en puntuación: {2} puntos contra tus {3}.|On turn {0}, {1} beats your score: {2} points to your {3}.|Ao chegar o turno {0}, {1} supera-te em pontuação: {2} pontos contra os teus {3}.|Au tour {0}, {1} te dépasse au score : {2} points contre {3} pour toi.|In Runde {0} übertrifft dich {1}: {2} Punkte gegen deine {3}.
Al llegar el turno {0}, {1} te superan en puntuación: {2} puntos contra tus {3}.|On turn {0}, {1} beat your score: {2} points to your {3}.|Ao chegar o turno {0}, {1} superam-te em pontuação: {2} pontos contra os teus {3}.|Au tour {0}, {1} te dépassent au score : {2} points contre {3} pour toi.|In Runde {0} übertreffen dich {1}: {2} Punkte gegen deine {3}.
{0} ha caído en el turno {1}. Sus últimos mundos están en manos enemigas.|{0} has fallen on turn {1}. The last worlds are in enemy hands.|{0} caiu no turno {1}. Os últimos mundos estão em mãos inimigas.|{0} est tombée au tour {1}. Les derniers mondes sont aux mains de l’ennemi.|{0} ist in Runde {1} gefallen. Die letzten Welten sind in Feindeshand.
{0} han caído en el turno {1}. Sus últimos mundos están en manos enemigas.|{0} have fallen on turn {1}. The last worlds are in enemy hands.|{0} caíram no turno {1}. Os últimos mundos estão em mãos inimigas.|{0} sont tombés au tour {1}. Les derniers mondes sont aux mains de l’ennemi.|{0} sind in Runde {1} gefallen. Die letzten Welten sind in Feindeshand.
+{0} de investigación en {1}|+{0} research in {1}|+{0} de investigação em {1}|+{0} de recherche en {1}|+{0} Forschung in {1}
{0} de cohesión|{0} cohesion|{0} de coesão|{0} de cohésion|{0} Zusammenhalt
{0} de población|{0} population|{0} de população|{0} de population|{0} Bevölkerung
{0} % de población|{0}% population|{0} % de população|{0} % de population|{0} % Bevölkerung
{0} de estabilidad durante {1} turnos|{0} stability for {1} turns|{0} de estabilidade durante {1} turnos|{0} de stabilité pendant {1} tours|{0} Stabilität für {1} Runden
{0} % de producción durante {1} turnos|{0}% production for {1} turns|{0} % de produção durante {1} turnos|{0} % de production pendant {1} tours|{0} % Produktion für {1} Runden
{0} de estabilidad en todo el imperio durante {1} turnos|{0} stability across the empire for {1} turns|{0} de estabilidade em todo o império durante {1} turnos|{0} de stabilité dans tout l’empire pendant {1} tours|{0} Stabilität im ganzen Imperium für {1} Runden
{0} de su opinión|{0} to their opinion|{0} na opinião deles|{0} dans leur opinion|{0} auf ihre Meinung
{0} de opinión con todos|{0} opinion with everyone|{0} de opinião com todos|{0} d’opinion auprès de tous|{0} Meinung bei allen
{0} de tu desgaste|{0} to your war exhaustion|{0} no teu desgaste|{0} sur ton usure|{0} auf deine Kriegsmüdigkeit
{0} de su desgaste|{0} to their war exhaustion|{0} no desgaste deles|{0} sur leur usure|{0} auf ihre Kriegsmüdigkeit
{0} de opresión|{0} oppression|{0} de opressão|{0} d’oppression|{0} Unterdrückung
{0} fábricas|{0} factories|{0} fábricas|{0} usines|{0} Fabriken
un planeta|a planet|um planeta|une planète|ein Planet
un imperio|an empire|um império|un empire|ein Imperium
Líder Supremo|Supreme Leader|Líder Supremo|Guide suprême|Oberste Führung
{0} nave sin órdenes|{0} ship without orders|{0} nave sem ordens|{0} vaisseau sans ordres|{0} Schiff ohne Befehle
Enviar flota a sistema sin explorar|Send fleet to unexplored system|Enviar frota a sistema por explorar|Envoyer la flotte vers un système inexploré|Flotte in unerforschtes System schicken
Enviar nave a sistema sin explorar|Send ship to unexplored system|Enviar nave a sistema por explorar|Envoyer le vaisseau vers un système inexploré|Schiff in unerforschtes System schicken
Ver el sistema {0}|View the {0} system|Ver o sistema {0}|Voir le système {0}|System {0} ansehen
Mover flota aquí|Move fleet here|Mover a frota para aqui|Déplacer la flotte ici|Flotte hierher bewegen
{0} nave modernizada en {1}.|{0} ship modernised at {1}.|{0} nave modernizada em {1}.|{0} vaisseau modernisé à {1}.|{0} Schiff auf {1} modernisiert.
Moderniza sus naves en un astillero para aplicar los cambios.|Modernise its ships at a shipyard to apply the changes.|Moderniza as suas naves num estaleiro para aplicar as alterações.|Modernise ses vaisseaux dans un chantier naval pour appliquer les changements.|Modernisiere die Schiffe in einer Werft, um die Änderungen zu übernehmen.
Nuevo nombre del planeta:|New planet name:|Novo nome do planeta:|Nouveau nom de la planète :|Neuer Name des Planeten:
Nuevo nombre de la nave:|New ship name:|Novo nome da nave:|Nouveau nom du vaisseau :|Neuer Name des Schiffs:
{0} turno · sin ruta|{0} turn · no route|{0} turno · sem rota|{0} tour · pas de route|{0} Runde · keine Route
{0} turnos · sin ruta|{0} turns · no route|{0} turnos · sem rota|{0} tours · pas de route|{0} Runden · keine Route
sin ruta|no route|sem rota|pas de route|keine Route
{0} turno|{0} turn|{0} turno|{0} tour|{0} Runde
RePág|PgUp|PgUp|Pg préc.|Bild↑
AvPág|PgDn|PgDn|Pg suiv.|Bild↓
Pausar música ambiental|Pause ambient music|Pausar música ambiente|Couper la musique d’ambiance|Hintergrundmusik pausieren
Imperio Estelar|Stellar Empire|Império Estelar|Empire stellaire|Sternenimperium
Sin partida guardada|No saved game|Sem jogo guardado|Aucune partie sauvegardée|Kein Spielstand
Pega aquí un código IV2: o JSON para importar otra partida (exportación desactivada en Modo hierro).|Paste an IV2: code or JSON here to import another game (export is disabled in Ironman mode).|Cola aqui um código IV2: ou JSON para importar outro jogo (exportação desativada no Modo ferro).|Colle ici un code IV2: ou du JSON pour importer une autre partie (export désactivé en mode Fer).|Füge hier einen IV2:-Code oder JSON ein, um ein anderes Spiel zu importieren (Export im Eisenmodus deaktiviert).
Pulsa «Generar texto» para exportar la partida actual, o pega aquí un código IV2: o JSON para importarlo.|Press “Generate text” to export the current game, or paste an IV2: code or JSON here to import it.|Carrega em «Gerar texto» para exportar o jogo atual, ou cola aqui um código IV2: ou JSON para o importar.|Appuie sur « Générer le texte » pour exporter la partie, ou colle ici un code IV2: ou du JSON pour l’importer.|Klicke auf „Text erzeugen“, um das Spiel zu exportieren, oder füge hier einen IV2:-Code oder JSON zum Importieren ein.
Partida guardada en la ranura {0}.|Game saved in slot {0}.|Jogo guardado na ranhura {0}.|Partie sauvegardée dans l’emplacement {0}.|Spiel auf Platz {0} gespeichert.
No se pudo guardar (almacenamiento lleno).|Could not save (storage full).|Não foi possível guardar (armazenamento cheio).|Sauvegarde impossible (stockage plein).|Speichern nicht möglich (Speicher voll).
No se pudo cargar esa ranura.|Could not load that slot.|Não foi possível carregar essa ranhura.|Impossible de charger cet emplacement.|Dieser Platz konnte nicht geladen werden.
Archivo {0} descargado: ya puedes subirlo a tu nube.|File {0} downloaded: you can now upload it to your cloud.|Ficheiro {0} descarregado: já o podes enviar para a tua nuvem.|Fichier {0} téléchargé : tu peux maintenant l’envoyer sur ton cloud.|Datei {0} heruntergeladen: Du kannst sie jetzt in deine Cloud laden.
Texto generado y copiado al portapapeles.|Text generated and copied to the clipboard.|Texto gerado e copiado para a área de transferência.|Texte généré et copié dans le presse-papiers.|Text erzeugt und in die Zwischenablage kopiert.
El texto no corresponde a una partida válida.|The text is not a valid saved game.|O texto não corresponde a um jogo válido.|Le texte ne correspond pas à une partie valide.|Der Text ist kein gültiger Spielstand.
El archivo seleccionado no es una partida válida de Imperios del Vacío.|The selected file is not a valid Empires of the Void saved game.|O ficheiro selecionado não é um jogo válido de Impérios do Vazio.|Le fichier choisi n’est pas une partie valide d’Empires du Vide.|Die gewählte Datei ist kein gültiger Spielstand von Imperien der Leere.
No se pudo leer el archivo seleccionado.|Could not read the selected file.|Não foi possível ler o ficheiro selecionado.|Impossible de lire le fichier choisi.|Die gewählte Datei konnte nicht gelesen werden.
Combates en los que participas|Battles you take part in|Combates em que participas|Combats auxquels tu participes|Kämpfe, an denen du teilnimmst
Naves enemigas cerca de tus planetas|Enemy ships near your planets|Naves inimigas perto dos teus planetas|Vaisseaux ennemis près de tes planètes|Feindliche Schiffe nahe deiner Planeten
Naves que se quedan sin órdenes|Ships left without orders|Naves que ficam sem ordens|Vaisseaux qui se retrouvent sans ordres|Schiffe ohne neue Befehle
Un planeta listo para colonizar|A planet ready to colonise|Um planeta pronto para colonizar|Une planète prête à coloniser|Ein Planet bereit zur Besiedlung
Hay que elegir investigación|Research must be chosen|É preciso escolher investigação|Il faut choisir une recherche|Forschung muss gewählt werden
Pausar el avance automático|Pause auto-advance|Pausar o avanço automático|Mettre en pause l’avance automatique|Automatischen Ablauf anhalten
Pausar el avance automático (Intro)|Pause auto-advance (Enter)|Pausar o avanço automático (Enter)|Mettre en pause l’avance automatique (Entrée)|Automatischen Ablauf anhalten (Enter)
un suceso espera tu decisión|an event awaits your decision|um acontecimento espera a tua decisão|un événement attend ta décision|ein Ereignis wartet auf deine Entscheidung
Planeta {0} · haz clic para responder|Planet {0} · click to respond|Planeta {0} · clica para responder|Planète {0} · clique pour répondre|Planet {0} · zum Antworten klicken
Suceso pendiente · haz clic para responder|Pending event · click to respond|Acontecimento pendente · clica para responder|Événement en attente · clique pour répondre|Offenes Ereignis · zum Antworten klicken
haz clic para responder|click to respond|clica para responder|clique pour répondre|zum Antworten klicken
Sin explorar|Unexplored|Por explorar|Inexploré|Unerforscht
SIN EXPLORAR|UNEXPLORED|POR EXPLORAR|INEXPLORÉ|UNERFORSCHT
en vuelo|in flight|em voo|en vol|im Flug
Colonizar con {0}|Colonise with {0}|Colonizar com {0}|Coloniser avec {0}|Mit {0} besiedeln
Colonizar con {0}k|Colonise with {0}k|Colonizar com {0}k|Coloniser avec {0}k|Mit {0}k besiedeln
Impuestos y fábricas ({0} planetas)|Taxes and factories ({0} planets)|Impostos e fábricas ({0} planetas)|Impôts et usines ({0} planètes)|Steuern und Fabriken ({0} Planeten)
Flota sobre la capacidad ({0}/{1})|Fleet over capacity ({0}/{1})|Frota acima da capacidade ({0}/{1})|Flotte au-delà de la capacité ({0}/{1})|Flotte über der Kapazität ({0}/{1})
Almacenado en tus planetas|Stored on your planets|Armazenado nos teus planetas|Stocké sur tes planètes|Auf deinen Planeten gelagert
Extracción por turno|Extraction per turn|Extração por turno|Extraction par tour|Förderung pro Runde
Ancho de banda logístico|Logistics bandwidth|Largura de banda logística|Bande passante logistique|Logistikbandbreite
En reserva|In reserve|Em reserva|En réserve|In Reserve
Precio actual en mercado|Current market price|Preço atual de mercado|Prix actuel du marché|Aktueller Marktpreis
Veta restante en tus planetas|Remaining veins on your planets|Veio restante nos teus planetas|Filons restants sur tes planètes|Verbleibende Adern auf deinen Planeten
Capacidad máxima|Maximum capacity|Capacidade máxima|Capacité maximale|Höchstkapazität
{0} de {1} libres|{0} of {1} free|{0} de {1} livres|{0} sur {1} libres|{0} von {1} frei
Por turno|Per turn|Por turno|Par tour|Pro Runde
Flota|Fleet|Frota|Flotte|Flotte
Tregua: {0} turnos (romperla daña tu confianza global).|Truce: {0} turns (breaking it harms your global trust).|Trégua: {0} turnos (rompê-la prejudica a tua confiança global).|Trêve : {0} tours (la rompre nuit à ta réputation globale).|Waffenstillstand: {0} Runden (ein Bruch schadet deinem Ansehen überall).
de tributo, lucha en tus guerras y comparte sensores y fronteras.|in tribute, fights in your wars and shares sensors and borders.|de tributo, luta nas tuas guerras e partilha sensores e fronteiras.|de tribut, combat dans tes guerres et partage capteurs et frontières.|Tribut, kämpft in deinen Kriegen und teilt Sensoren und Grenzen.
tu estación|your station|a tua estação|ta station|deine Station
Faltan recursos ({0} cr y {1} de mineral).|Not enough resources ({0} cr and {1} ore).|Faltam recursos ({0} cr e {1} de minério).|Ressources insuffisantes ({0} cr et {1} de minerai).|Zu wenig Ressourcen ({0} Cr und {1} Erz).
tu planeta principal|your main planet|o teu planeta principal|ta planète principale|dein Hauptplanet
Al montarla, recuperas además 60 de mineral y 60 de ciencia del pecio.|Building it also recovers 60 ore and 60 science from the wreck.|Ao montá-la, recuperas também 60 de minério e 60 de ciência do destroço.|En la montant, tu récupères aussi 60 de minerai et 60 de science sur l’épave.|Beim Bau gewinnst du außerdem 60 Erz und 60 Forschung aus dem Wrack.
sin red|no network|sem rede|hors réseau|kein Netz
Tu estación de extracción|Your extraction station|A tua estação de extração|Ta station d’extraction|Deine Förderstation
Sin explotar|Unexploited|Por explorar|Inexploité|Ungenutzt
Clic: abrir el sistema|Click: open the system|Clique: abrir o sistema|Clic : ouvrir le système|Klick: System öffnen
Punto de salto|Jump point|Ponto de salto|Point de saut|Sprungpunkt
un sistema sin explorar|an unexplored system|um sistema por explorar|un système inexploré|ein unerforschtes System
Flota de {0}|{0} fleet|Frota de {0}|Flotte de {0}|Flotte: {0}
habitable para ti|habitable for you|habitável para ti|habitable pour toi|für dich bewohnbar
Población (k)|Population (k)|População (k)|Population (k)|Bevölkerung (k)
Turnos|Turns|Turnos|Tours|Runden
Naves enemigas destruidas|Enemy ships destroyed|Naves inimigas destruídas|Vaisseaux ennemis détruits|Zerstörte Feindschiffe
Planetas conquistados|Planets conquered|Planetas conquistados|Planètes conquises|Eroberte Planeten
eliminado en el turno {0}|eliminated on turn {0}|eliminado no turno {0}|éliminé au tour {0}|in Runde {0} ausgeschaltet
Clasificación|Ranking|Classificação|Classement|Rangliste
Se desbloquean al alcanzar {0} niveles totales de ciencia ({1}/{2}).|Unlocked at {0} total science levels ({1}/{2}).|Desbloqueiam-se ao alcançar {0} níveis totais de ciência ({1}/{2}).|Débloqués à {0} niveaux de science au total ({1}/{2}).|Freigeschaltet ab insgesamt {0} Forschungsstufen ({1}/{2}).
Escenario «Carrera científica»: todos arrancan en tecnología 3. ¡Lidera la ciencia de la galaxia!|“Science race” scenario: everyone starts at technology 3. Lead the galaxy’s science!|Cenário «Corrida científica»: todos começam na tecnologia 3. Lidera a ciência da galáxia!|Scénario « Course scientifique » : tout le monde commence à la technologie 3. Prends la tête de la science galactique !|Szenario „Wettlauf der Wissenschaft“: Alle beginnen mit Technologie 3. Führe die Forschung der Galaxis an!
{0} guerra|{0} war|{0} guerra|{0} guerre|{0} Krieg
+{0} cr/turno. Red logística: {1}/{2} min/t. Alcance {3}.|+{0} cr/turn. Logistics network: {1}/{2} ore/t. Range {3}.|+{0} cr/turno. Rede logística: {1}/{2} min/t. Alcance {3}.|+{0} cr/tour. Réseau logistique : {1}/{2} min/t. Portée {3}.|+{0} Cr/Runde. Logistiknetz: {1}/{2} Erz/R. Reichweite {3}.
{0} cortada. Red logística: {1}/{2} min/t. Alcance {3}.|{0} cut. Logistics network: {1}/{2} ore/t. Range {3}.|{0} cortada. Rede logística: {1}/{2} min/t. Alcance {3}.|{0} coupée. Réseau logistique : {1}/{2} min/t. Portée {3}.|{0} unterbrochen. Logistiknetz: {1}/{2} Erz/R. Reichweite {3}.
{0} cortadas. Red logística: {1}/{2} min/t. Alcance {3}.|{0} cut. Logistics network: {1}/{2} ore/t. Range {3}.|{0} cortadas. Rede logística: {1}/{2} min/t. Alcance {3}.|{0} coupées. Réseau logistique : {1}/{2} min/t. Portée {3}.|{0} unterbrochen. Logistiknetz: {1}/{2} Erz/R. Reichweite {3}.
Benéfico|Beneficial|Benéfico|Bénéfique|Vorteilhaft
(extracción profunda 30 %)|(deep extraction 30%)|(extração profunda 30 %)|(extraction profonde 30 %)|(Tiefenförderung 30 %)
obstáculo|obstacle|obstáculo|obstacle|Hindernis
−{0} % pob. máx.|−{0}% max. pop.|−{0} % pop. máx.|−{0} % pop. max.|−{0} % max. Bev.
−{0} % edificios|−{0}% buildings|−{0} % edifícios|−{0} % bâtiments|−{0} % Gebäude
−{0} % límite de edificios|−{0}% building limit|−{0} % limite de edifícios|−{0} % limite de bâtiments|−{0} % Gebäudelimit
{0} rasgo sin estudiar|{0} unstudied trait|{0} traço por estudar|{0} trait non étudié|{0} unerforschtes Merkmal
reclama el sistema: nadie más puede colonizarlo|claims the system: nobody else can colonise it|reclama o sistema: mais ninguém o pode colonizar|revendique le système : personne d’autre ne peut le coloniser|beansprucht das System: Niemand sonst kann es besiedeln
Añade un módulo ({0}):|Add a module ({0}):|Adiciona um módulo ({0}):|Ajoute un module ({0}) :|Modul hinzufügen ({0}):
Mejorar a nivel {0}|Upgrade to level {0}|Melhorar para o nível {0}|Améliorer au niveau {0}|Auf Stufe {0} ausbauen
Es una base fija en órbita: dispara a los enemigos que ataquen el planeta (casco 180, ataque 10 en nivel 1), amplía tus sensores, y admite módulos: Baterías (más daño y casco), Muelle (repara naves), Radar o Lonja (comercio). Paga mantenimiento cada turno y no puede moverse.|A fixed base in orbit: it fires on enemies attacking the planet (hull 180, attack 10 at level 1), extends your sensors and takes modules: Batteries (more damage and hull), Dock (repairs ships), Radar or Exchange (trade). It costs upkeep every turn and cannot move.|É uma base fixa em órbita: dispara sobre os inimigos que ataquem o planeta (casco 180, ataque 10 no nível 1), amplia os teus sensores e aceita módulos: Baterias (mais dano e casco), Doca (repara naves), Radar ou Bolsa (comércio). Paga manutenção todos os turnos e não se pode mover.|Une base fixe en orbite : elle tire sur les ennemis qui attaquent la planète (coque 180, attaque 10 au niveau 1), étend tes capteurs et accepte des modules : Batteries (plus de dégâts et de coque), Dock (répare les vaisseaux), Radar ou Bourse (commerce). Elle coûte un entretien par tour et ne peut pas bouger.|Eine feste Basis im Orbit: Sie feuert auf Angreifer des Planeten (Rumpf 180, Angriff 10 auf Stufe 1), erweitert deine Sensoren und nimmt Module auf: Batterien (mehr Schaden und Rumpf), Dock (repariert Schiffe), Radar oder Börse (Handel). Sie kostet jede Runde Unterhalt und kann sich nicht bewegen.
Puesto avanzado: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos. Sin mineral local, se paga en créditos.|Outpost: claims the system (nobody else can colonise it), extends your sensors and takes modules. With no local ore, it is paid for in credits.|Posto avançado: reclama o sistema (mais ninguém o poderá colonizar), amplia os teus sensores e aceita módulos. Sem minério local, paga-se em créditos.|Avant-poste : revendique le système (personne d’autre ne pourra le coloniser), étend tes capteurs et accepte des modules. Sans minerai local, il se paie en crédits.|Außenposten: beansprucht das System (niemand sonst kann es besiedeln), erweitert deine Sensoren und nimmt Module auf. Ohne lokales Erz wird mit Credits bezahlt.
{0} Tienes {1} de {2} (una más por cada 4 planetas).|{0} You have {1} of {2} (one more for every 4 planets).|{0} Tens {1} de {2} (mais uma por cada 4 planetas).|{0} Tu en as {1} sur {2} (une de plus toutes les 4 planètes).|{0} Du hast {1} von {2} (eine mehr je 4 Planeten).
Integrados en la colonia: +10 % crecimiento y +6 % estabilidad.|Integrated into the colony: +10% growth and +6% stability.|Integrados na colónia: +10 % de crescimento e +6 % de estabilidade.|Intégrés à la colonie : +10 % de croissance et +6 % de stabilité.|In die Kolonie integriert: +10 % Wachstum und +6 % Stabilität.
Explotación forzada: +25 % minería y fábricas, −10 % estabilidad.|Forced exploitation: +25% mining and factories, −10% stability.|Exploração forçada: +25 % de mineração e fábricas, −10 % de estabilidade.|Exploitation forcée : +25 % d’extraction et d’usines, −10 % de stabilité.|Zwangsausbeutung: +25 % Bergbau und Fabriken, −10 % Stabilität.
Civilización preespacial local. Decide su futuro.|A local pre-spaceflight civilisation. Decide its future.|Civilização pré-espacial local. Decide o seu futuro.|Civilisation préspatiale locale. Décide de son avenir.|Lokale vorraumfahrende Zivilisation. Entscheide über ihre Zukunft.
si la aprovechas: {0}|if you use it: {0}|se a aproveitares: {0}|si tu l’exploites : {0}|wenn du es nutzt: {0}
Estudio en curso: faltan {0} turno.|Study in progress: {0} turn left.|Estudo em curso: faltam {0} turno.|Étude en cours : encore {0} tour.|Studie läuft: noch {0} Runde.
Estudio en curso: faltan {0} turnos.|Study in progress: {0} turns left.|Estudo em curso: faltam {0} turnos.|Étude en cours : encore {0} tours.|Studie läuft: noch {0} Runden.
Pesar por la vida erradicada: −15 estabilidad durante {0} turno más.|Grief over the eradicated life: −15 stability for {0} more turn.|Pesar pela vida erradicada: −15 de estabilidade durante mais {0} turno.|Deuil de la vie éradiquée : −15 de stabilité pendant encore {0} tour.|Trauer um das ausgelöschte Leben: −15 Stabilität für noch {0} Runde.
Pesar por la vida erradicada: −15 estabilidad durante {0} turnos más.|Grief over the eradicated life: −15 stability for {0} more turns.|Pesar pela vida erradicada: −15 de estabilidade durante mais {0} turnos.|Deuil de la vie éradiquée : −15 de stabilité pendant encore {0} tours.|Trauer um das ausgelöschte Leben: −15 Stabilität für noch {0} Runden.
Al despejarlo: {0}.|When cleared: {0}.|Ao removê-lo: {0}.|Une fois dégagé : {0}.|Nach dem Räumen: {0}.
Despejando: faltan {0} turno.|Clearing: {0} turn left.|A remover: faltam {0} turno.|Dégagement : encore {0} tour.|Räumung: noch {0} Runde.
Despejando: faltan {0} turnos.|Clearing: {0} turns left.|A remover: faltam {0} turnos.|Dégagement : encore {0} tours.|Räumung: noch {0} Runden.
Especialización|Specialisation|Especialização|Spécialisation|Spezialisierung
En curso en {0}: faltan {1} turno para descubrir una Reliquia.|In progress on {0}: {1} turn until a Relic is found.|Em curso em {0}: faltam {1} turno para descobrir uma Relíquia.|En cours sur {0} : encore {1} tour avant de découvrir une relique.|Läuft auf {0}: noch {1} Runde bis zum Fund eines Relikts.
En curso en {0}: faltan {1} turnos para descubrir una Reliquia.|In progress on {0}: {1} turns until a Relic is found.|Em curso em {0}: faltam {1} turnos para descobrir uma Relíquia.|En cours sur {0} : encore {1} tours avant de découvrir une relique.|Läuft auf {0}: noch {1} Runden bis zum Fund eines Relikts.
otorga una Reliquia permanente del imperio|grants the empire a permanent Relic|concede uma Relíquia permanente ao império|donne à l’empire une relique permanente|verleiht dem Imperium ein dauerhaftes Relikt
purificará la atmósfera tóxica|will purify the toxic atmosphere|purificará a atmosfera tóxica|purifiera l’atmosphère toxique|reinigt die giftige Atmosphäre
En curso: {0}° → {1}° ({2}°/turno · ~{3} t)|In progress: {0}° → {1}° ({2}°/turn · ~{3} t)|Em curso: {0}° → {1}° ({2}°/turno · ~{3} t)|En cours : {0}° → {1}° ({2}°/tour · ~{3} t)|Läuft: {0}° → {1}° ({2}°/Runde · ~{3} R)
En curso: {0}° → {1}° ({2}°/turno · ~{3} t) · purificará la atmósfera tóxica|In progress: {0}° → {1}° ({2}°/turn · ~{3} t) · will purify the toxic atmosphere|Em curso: {0}° → {1}° ({2}°/turno · ~{3} t) · purificará a atmosfera tóxica|En cours : {0}° → {1}° ({2}°/tour · ~{3} t) · purifiera l’atmosphère toxique|Läuft: {0}° → {1}° ({2}°/Runde · ~{3} R) · reinigt die giftige Atmosphäre
Iniciar terraformación|Start terraforming|Iniciar terraformação|Lancer la terraformation|Terraforming starten
Mueve la temperatura {0}° por turno hacia el ideal de la mayoría ({1}°)|Moves the temperature {0}° per turn towards the majority’s ideal ({1}°)|Move a temperatura {0}° por turno para o ideal da maioria ({1}°)|Déplace la température de {0}° par tour vers l’idéal de la majorité ({1}°)|Verschiebt die Temperatur um {0}° pro Runde zum Ideal der Mehrheit ({1}°)
Mueve la temperatura {0}° por turno hacia tu ideal ({1}°)|Moves the temperature {0}° per turn towards your ideal ({1}°)|Move a temperatura {0}° por turno para o teu ideal ({1}°)|Déplace la température de {0}° par tour vers ton idéal ({1}°)|Verschiebt die Temperatur um {0}° pro Runde zu deinem Ideal ({1}°)
Mueve la temperatura {0}° por turno hacia el ideal de la mayoría ({1}°) y purifica la atmósfera tóxica|Moves the temperature {0}° per turn towards the majority’s ideal ({1}°) and purifies the toxic atmosphere|Move a temperatura {0}° por turno para o ideal da maioria ({1}°) e purifica a atmosfera tóxica|Déplace la température de {0}° par tour vers l’idéal de la majorité ({1}°) et purifie l’atmosphère toxique|Verschiebt die Temperatur um {0}° pro Runde zum Ideal der Mehrheit ({1}°) und reinigt die giftige Atmosphäre
Mueve la temperatura {0}° por turno hacia tu ideal ({1}°) y purifica la atmósfera tóxica|Moves the temperature {0}° per turn towards your ideal ({1}°) and purifies the toxic atmosphere|Move a temperatura {0}° por turno para o teu ideal ({1}°) e purifica a atmosfera tóxica|Déplace la température de {0}° par tour vers ton idéal ({1}°) et purifie l’atmosphère toxique|Verschiebt die Temperatur um {0}° pro Runde zu deinem Ideal ({1}°) und reinigt die giftige Atmosphäre
Temperatura {0}° · habitabilidad para ti|Temperature {0}° · habitability for you|Temperatura {0}° · habitabilidade para ti|Température {0}° · habitabilité pour toi|Temperatur {0}° · Bewohnbarkeit für dich
tu rango {0}°–{1}°|your range {0}°–{1}°|o teu intervalo {0}°–{1}°|ta plage {0}°–{1}°|dein Bereich {0}°–{1}°
≈ +{0} cr por turno|≈ +{0} cr per turn|≈ +{0} cr por turno|≈ +{0} cr par tour|≈ +{0} Cr pro Runde
Límite alcanzado ({0}). Crece con la población del planeta.|Limit reached ({0}). It grows with the planet’s population.|Limite atingido ({0}). Cresce com a população do planeta.|Limite atteinte ({0}). Elle augmente avec la population de la planète.|Limit erreicht ({0}). Es wächst mit der Bevölkerung des Planeten.
Faltan créditos y mineral|Not enough credits and ore|Faltam créditos e minério|Il manque des crédits et du minerai|Credits und Erz fehlen
cada una|each|cada uma|chacune|je Stück
Mejorar {0} nave|Upgrade {0} ship|Melhorar {0} nave|Améliorer {0} vaisseau|{0} Schiff aufrüsten
Enviar la flota aquí|Send the fleet here|Enviar a frota para aqui|Envoyer la flotte ici|Flotte hierher schicken
Enviar {0} aquí|Send {0} here|Enviar {0} para aqui|Envoyer {0} ici|{0} hierher schicken
Explora y revela planetas. Sin armas: huye del combate.|Explores and reveals planets. Unarmed: flees from combat.|Explora e revela planetas. Sem armas: foge do combate.|Explore et révèle des planètes. Sans armes : fuit le combat.|Erkundet und enthüllt Planeten. Unbewaffnet: flieht vor Kämpfen.
Lleva colonos para fundar colonias en mundos libres.|Carries colonists to found colonies on free worlds.|Leva colonos para fundar colónias em mundos livres.|Transporte des colons pour fonder des colonies sur des mondes libres.|Bringt Siedler, um auf freien Welten Kolonien zu gründen.
Transporta colonos o mineral entre planetas.|Carries colonists or ore between planets.|Transporta colonos ou minério entre planetas.|Transporte des colons ou du minerai entre les planètes.|Befördert Siedler oder Erz zwischen Planeten.
Lleva un ejército de asalto: desembárcalo en un planeta enemigo sin defensas orbitales para invadirlo, o úsalo para reforzar la guarnición de uno tuyo. Sin armas.|Carries an assault army: land it on an enemy planet without orbital defences to invade it, or use it to reinforce the garrison of one of yours. Unarmed.|Leva um exército de assalto: desembarca-o num planeta inimigo sem defesas orbitais para o invadir, ou usa-o para reforçar a guarnição de um teu. Sem armas.|Transporte une armée d’assaut : débarque-la sur une planète ennemie sans défenses orbitales pour l’envahir, ou renforce la garnison d’une des tiennes. Sans armes.|Trägt eine Sturmarmee: Lande sie auf einem feindlichen Planeten ohne Orbitalverteidigung, um ihn zu erobern, oder verstärke damit eine eigene Garnison. Unbewaffnet.
Guerra ligera: barata y rápida. Escolta y caza piratas.|Light warship: cheap and fast. Escorts and hunts pirates.|Guerra ligeira: barata e rápida. Escolta e caça piratas.|Guerre légère : bon marché et rapide. Escorte et chasse les pirates.|Leichtes Kriegsschiff: billig und schnell. Eskortiert und jagt Piraten.
Guerra media: buen equilibrio de casco y ataque.|Medium warship: good balance of hull and attack.|Guerra média: bom equilíbrio entre casco e ataque.|Guerre moyenne : bon équilibre entre coque et attaque.|Mittleres Kriegsschiff: gutes Verhältnis von Rumpf und Angriff.
Guerra pesada: mucho daño y bastante velocidad.|Heavy warship: high damage and good speed.|Guerra pesada: muito dano e bastante velocidade.|Guerre lourde : beaucoup de dégâts et une bonne vitesse.|Schweres Kriegsschiff: viel Schaden und recht schnell.
Buque insignia: casco y daño enormes, pero lento y muy caro.|Flagship: huge hull and damage, but slow and very expensive.|Navio-almirante: casco e dano enormes, mas lento e muito caro.|Vaisseau amiral : coque et dégâts énormes, mais lent et très cher.|Flaggschiff: gewaltiger Rumpf und Schaden, aber langsam und sehr teuer.
Algún componente aún no está investigado|Some component has not been researched yet|Algum componente ainda não foi investigado|Un composant n’a pas encore été recherché|Eine Komponente ist noch nicht erforscht
Límite de naves de este turno: se pondrá en cola|Ship limit for this turn: it will be queued|Limite de naves deste turno: ficará em fila|Limite de vaisseaux ce tour-ci : mis en file d’attente|Schiffslimit dieser Runde: kommt in die Warteschlange
⚔ Daño|⚔ Damage|⚔ Dano|⚔ Dégâts|⚔ Schaden
⚔ Sin armas|⚔ Unarmed|⚔ Sem armas|⚔ Sans armes|⚔ Unbewaffnet
(o activa su|(or turn on its|(ou ativa a sua|(ou active son|(oder aktiviere seine
Datos del turno {0}|Data from turn {0}|Dados do turno {0}|Données du tour {0}|Daten aus Runde {0}
en todo el imperio|across the empire|em todo o império|dans tout l’empire|im ganzen Imperium
⚠ Bajo asedio: produce la mitad, pierde población y edificios. Envía naves de guerra para romperlo.|⚠ Under siege: it produces half and loses population and buildings. Send warships to break it.|⚠ Sob cerco: produz metade e perde população e edifícios. Envia naves de guerra para o romper.|⚠ Assiégée : elle produit moitié moins et perd population et bâtiments. Envoie des vaisseaux de guerre pour briser le siège.|⚠ Belagert: produziert die Hälfte, verliert Bevölkerung und Gebäude. Schicke Kriegsschiffe, um die Belagerung zu brechen.
límite alcanzado ({0}/{1} este turno)|limit reached ({0}/{1} this turn)|limite atingido ({0}/{1} neste turno)|limite atteinte ({0}/{1} ce tour-ci)|Limit erreicht ({0}/{1} diese Runde)
Megaastillero ({0}/{1} este turno)|Mega-shipyard ({0}/{1} this turn)|Megaestaleiro ({0}/{1} neste turno)|Mégachantier ({0}/{1} ce tour-ci)|Megawerft ({0}/{1} diese Runde)
Diques gravitatorios ({0}/{1} este turno)|Gravity docks ({0}/{1} this turn)|Docas gravitacionais ({0}/{1} neste turno)|Docks gravitationnels ({0}/{1} ce tour-ci)|Gravitationsdocks ({0}/{1} diese Runde)
Permite botar una nave por turno. Sin astillero no puedes construir ni mejorar naves aquí.|Lets you launch one ship per turn. Without a shipyard you cannot build or upgrade ships here.|Permite lançar uma nave por turno. Sem estaleiro não podes construir nem melhorar naves aqui.|Permet de lancer un vaisseau par tour. Sans chantier, tu ne peux ni construire ni améliorer de vaisseaux ici.|Erlaubt den Bau eines Schiffs pro Runde. Ohne Werft kannst du hier keine Schiffe bauen oder aufrüsten.
Abrir el diseñador de naves ({0})|Open the ship designer ({0})|Abrir o desenhador de naves ({0})|Ouvrir le concepteur de vaisseaux ({0})|Schiffsdesigner öffnen ({0})
Repetir último ({0})|Repeat last ({0})|Repetir o último ({0})|Répéter le dernier ({0})|Letztes wiederholen ({0})
Cola de construcción ({0}/8)|Build queue ({0}/8)|Fila de construção ({0}/8)|File de construction ({0}/8)|Bauliste ({0}/8)
sin coste extra|no extra cost|sem custo extra|sans surcoût|ohne Aufpreis
por ranura|per slot|por ranhura|par emplacement|pro Steckplatz
Componente sin investigar|Component not researched|Componente por investigar|Composant non recherché|Komponente nicht erforscht
Has llegado al máximo de {0} plantillas: borra alguna para crear otra.|You have reached the maximum of {0} templates: delete one to create another.|Chegaste ao máximo de {0} modelos: apaga algum para criar outro.|Tu as atteint le maximum de {0} modèles : supprimes-en un pour en créer un autre.|Du hast das Maximum von {0} Vorlagen erreicht: Lösche eine, um eine neue anzulegen.
nuevo diseño «{0}»|new design “{0}”|novo modelo «{0}»|nouveau modèle « {0} »|neuer Entwurf „{0}“
motores más eficientes|more efficient engines|motores mais eficientes|moteurs plus efficaces|effizientere Triebwerke
Fundar colonia en {0}|Found a colony on {0}|Fundar colónia em {0}|Fonder une colonie sur {0}|Kolonie auf {0} gründen
Mín.|Min.|Mín.|Min.|Min.
Mínimo {0}k para fundar. Los colonos que no desembarques siguen a bordo para otra colonia. Habitabilidad aquí: {1} % (máx. {2}k).|At least {0}k to found a colony. Colonists you do not land stay aboard for another one. Habitability here: {1}% (max. {2}k).|Mínimo de {0}k para fundar. Os colonos que não desembarcares ficam a bordo para outra colónia. Habitabilidade aqui: {1} % (máx. {2}k).|Minimum {0}k pour fonder. Les colons non débarqués restent à bord pour une autre colonie. Habitabilité ici : {1} % (max. {2}k).|Mindestens {0}k zum Gründen. Nicht gelandete Siedler bleiben für eine andere Kolonie an Bord. Bewohnbarkeit hier: {1} % (max. {2}k).
en el hiperespacio|in hyperspace|no hiperespaço|dans l’hyperespace|im Hyperraum
en el espacio|in space|no espaço|dans l’espace|im All
Logística automática activa: abastece tus astilleros/colonias (+140 ancho de banda y bonus comercial).|Automatic logistics on: supplies your shipyards and colonies (+140 bandwidth and trade bonus).|Logística automática ativa: abastece os teus estaleiros e colónias (+140 de largura de banda e bónus comercial).|Logistique automatique active : ravitaille tes chantiers et colonies (+140 de bande passante et bonus commercial).|Automatische Logistik aktiv: versorgt deine Werften und Kolonien (+140 Bandbreite und Handelsbonus).
Exploración automática activa: busca planetas sin visitar de forma autónoma.|Automatic exploration on: looks for unvisited planets by itself.|Exploração automática ativa: procura sozinha planetas por visitar.|Exploration automatique active : cherche seul des planètes non visitées.|Automatische Erkundung aktiv: sucht selbstständig unbesuchte Planeten.
En guardia: no aparece en los avisos.|On guard: it does not appear in alerts.|De guarda: não aparece nos avisos.|En garde : n’apparaît pas dans les alertes.|Auf Wache: erscheint nicht in den Hinweisen.
Toca un planeta en el mapa para enviarla|Click a planet on the map to send it|Toca num planeta do mapa para a enviar|Clique sur une planète de la carte pour l’envoyer|Klicke auf einen Planeten auf der Karte, um es zu schicken
o haz clic derecho sobre él|or right-click it|ou clica nele com o botão direito|ou fais un clic droit dessus|oder klicke ihn mit rechts an
(hay una versión nueva: modernízala en un astillero)|(there is a new version: modernise it at a shipyard)|(há uma versão nova: moderniza-a num estaleiro)|(nouvelle version disponible : modernise-le dans un chantier)|(es gibt eine neue Version: modernisiere es in einer Werft)
Diseño|Design|Modelo|Modèle|Entwurf
Diseño estándar: {0} (sigue tu doctrina táctica)|Standard design: {0} (follows your tactical doctrine)|Modelo padrão: {0} (segue a tua doutrina tática)|Modèle standard : {0} (suit ta doctrine tactique)|Standardentwurf: {0} (folgt deiner Gefechtsdoktrin)
Carga mineral en {0} y lo descarga en {1} de forma repetitiva.|Loads ore at {0} and unloads it at {1} over and over.|Carrega minério em {0} e descarrega-o em {1} repetidamente.|Charge du minerai à {0} et le décharge à {1} en boucle.|Lädt Erz auf {0} und bringt es immer wieder nach {1}.
{0} Va a bordo de {1}.|{0} Aboard {1}.|{0} Vai a bordo de {1}.|{0} À bord de {1}.|{0} An Bord von {1}.
Tienes {0} de {1} almirantes (uno más por cada 6 planetas).|You have {0} of {1} admirals (one more for every 6 planets).|Tens {0} de {1} almirantes (mais um por cada 6 planetas).|Tu as {0} amiraux sur {1} (un de plus toutes les 6 planètes).|Du hast {0} von {1} Admirälen (einer mehr je 6 Planeten).
Turno {0} · sin límite de turnos|Turn {0} · no turn limit|Turno {0} · sem limite de turnos|Tour {0} · sans limite de tours|Runde {0} · ohne Rundenlimit
Adopta {0} rasgos de doctrina ({1}/{2}) para desbloquear una Senda de Ascensión única.|Adopt {0} doctrine traits ({1}/{2}) to unlock a unique Ascension Path.|Adota {0} traços de doutrina ({1}/{2}) para desbloquear um Caminho de Ascensão único.|Adopte {0} traits de doctrine ({1}/{2}) pour débloquer une Voie d’ascension unique.|Übernimm {0} Doktrinmerkmale ({1}/{2}), um einen einzigartigen Aufstiegspfad freizuschalten.
Último turno: {0} ({1} cr)|Last turn: {0} ({1} cr)|Último turno: {0} ({1} cr)|Dernier tour : {0} ({1} cr)|Letzte Runde: {0} ({1} Cr)
{0} fuera de red.|{0} off the network.|{0} fora da rede.|{0} hors réseau.|{0} außerhalb des Netzes.
en contra|against|contra|contre|dagegen
abstención|abstention|abstenção|abstention|Enthaltung
a favor|in favour|a favor|pour|dafür
Quedan {0} t · tu voto: {1}|{0} t left · your vote: {1}|Faltam {0} t · o teu voto: {1}|Encore {0} t · ton vote : {1}|Noch {0} R · deine Stimme: {1}
sin límite de turnos|no turn limit|sem limite de turnos|sans limite de tours|ohne Rundenlimit
Informe de batalla|Battle report|Relatório de batalha|Rapport de bataille|Gefechtsbericht
En curso: {0}° → {1}° ({2}°/turno · ~{3} t). Purificará la atmósfera tóxica|In progress: {0}° → {1}° ({2}°/turn · ~{3} t). It will purify the toxic atmosphere|Em curso: {0}° → {1}° ({2}°/turno · ~{3} t). Purificará a atmosfera tóxica|En cours : {0}° → {1}° ({2}°/tour · ~{3} t). Elle purifiera l’atmosphère toxique|Läuft: {0}° → {1}° ({2}°/Runde · ~{3} R). Reinigt die giftige Atmosphäre
Requiere Biología {0}|Requires Biology {0}|Requer Biologia {0}|Nécessite Biologie {0}|Benötigt Biologie {0}
{0} créditos y {1} de mineral|{0} credits and {1} ore|{0} créditos e {1} de minério|{0} crédits et {1} de minerai|{0} Credits und {1} Erz
nivel {0}|level {0}|nível {0}|niveau {0}|Stufe {0}
Imperio (tecla {0})|Empire (key {0})|Império (tecla {0})|Empire (touche {0})|Imperium (Taste {0})
+{0} cr/turno (×{1})|+{0} cr/turn (×{1})|+{0} cr/turno (×{1})|+{0} cr/tour (×{1})|+{0} Cr/Runde (×{1})
+{0} cr/turno|+{0} cr/turn|+{0} cr/turno|+{0} cr/tour|+{0} Cr/Runde
Mejora disponible (motores más eficientes)|Upgrade available (more efficient engines)|Melhoria disponível (motores mais eficientes)|Amélioration disponible (moteurs plus efficaces)|Verbesserung verfügbar (effizientere Triebwerke)
+{0} cr/turno (×{1}) · {2} cortada. Red logística: {3}/{4} min/t. Alcance {5}.|+{0} cr/turn (×{1}) · {2} cut. Logistics network: {3}/{4} ore/t. Range {5}.|+{0} cr/turno (×{1}) · {2} cortada. Rede logística: {3}/{4} min/t. Alcance {5}.|+{0} cr/tour (×{1}) · {2} coupée. Réseau logistique : {3}/{4} min/t. Portée {5}.|+{0} Cr/Runde (×{1}) · {2} unterbrochen. Logistiknetz: {3}/{4} Erz/R. Reichweite {5}.
+{0} cr/turno (×{1}) · {2} cortadas. Red logística: {3}/{4} min/t. Alcance {5}.|+{0} cr/turn (×{1}) · {2} cut. Logistics network: {3}/{4} ore/t. Range {5}.|+{0} cr/turno (×{1}) · {2} cortadas. Rede logística: {3}/{4} min/t. Alcance {5}.|+{0} cr/tour (×{1}) · {2} coupées. Réseau logistique : {3}/{4} min/t. Portée {5}.|+{0} Cr/Runde (×{1}) · {2} unterbrochen. Logistiknetz: {3}/{4} Erz/R. Reichweite {5}.
nave de guerra|warship|nave de guerra|vaisseau de guerre|Kriegsschiff
transporte de tropas|troop transport|transporte de tropas|transport de troupes|Truppentransporter
nave civil|civilian ship|nave civil|vaisseau civil|Zivilschiff`;
// frases tan cortas que sus huecos solo pueden ser números («3 de 6»): con texto estropearían otras
const NUMK = /^(\{0\} (de \{1\}|planetas|cohesión)|quedan \{0\})$/;
const TRD = {},
  TRP = {};
for (const l of Object.keys(LANGS))
  if (l !== 'es') {
    TRD[l] = new Map();
    TRP[l] = [];
  }
TRT.split('\n').forEach(line => {
  const c = line.split('|');
  if (c.length < 5) return;
  ['en', 'pt', 'fr', 'de'].forEach((l, i) => {
    const es = c[0],
      t = c[i + 1];
    if (es.includes('{0}')) {
      const rx = new RegExp(
        '^' + es.replace(/[.*+?^$()[\]\\]/g, '\\$&').replace(/\{(\d)\}/g, NUMK.test(es) ? '([+−-]?\\d[\\d.,k]*)' : '(.+?)') + '$',
      );
      TRP[l].push([rx, t, es.replace(/\{\d\}/g, '').length]);
    } else TRD[l].set(es, t);
  });
});
// las frases con más texto fijo van primero: «{0}: {1}» no debe adelantarse a una más concreta
for (const l in TRP) TRP[l].sort((a, b) => b[2] - a[2]);
// traduce un texto completo; sin traducción, lo devuelve tal cual
const TRC = new Map();
function tr(s) {
  if (LANG === 'es' || s == null) return s;
  s = String(s);
  const c = TRC.get(s);
  if (c !== undefined) return c;
  const r = trRaw(s);
  if (TRC.size > 4000) TRC.clear();
  TRC.set(s, r);
  return r;
}
// hueco de una frase: el texto tal cual, con otra mayúscula inicial («bosques de cristal»), una lista o una cantidad («+90 cr, +2 cristal»). \u0001 marca un artículo
function trHole(v, d) {
  let t = d.get(v),
    z;
  if (t == null && v && (z = v.match(/^(.+[^.])\.$/) || v.match(/^(.+)( \d+)$/))) {
    const u = trHole(z[1], d);
    if (u !== z[1]) t = u + (z[2] || '.');
  }
  if (t == null && v) {
    const c = v[0].toUpperCase() + v.slice(1),
      g = c !== v ? d.get(c) : null;
    if (g != null) t = LANG === 'de' ? g : g[0].toLowerCase() + g.slice(1);
    else if (/ · |, /.test(v)) {
      const q = v.includes(' · ') ? ' · ' : ', ',
        l = v.split(q);
      t = l.map(x => trHole(x, d)).join(q);
    } else {
      const m = v.match(/^([+−]?[\d.,]+k?(?: %)?) (.+)$/),
        u = m && d.get(m[2]);
      t = u != null ? (LANG === 'en' ? m[1].replace(' %', '%') : m[1]) + ' ' + u : /[a-záéíóúñ]/.test(v) ? trRaw(v) : v;
    }
  }
  t = t ?? v;
  return /^(el|la|los|las) /.test(v) && /^(le|la|les|o|a|os|as) /.test(t) ? '\u0001' + t : t;
}
// contracciones que pide cada idioma cuando el hueco empieza por artículo: «de le» → «du», «a o» → «ao»
const TRJ = {
  fr: { 'de le': 'du', 'de les': 'des', 'à le': 'au', 'à les': 'aux' },
  pt: {
    'de o': 'do',
    'de a': 'da',
    'de os': 'dos',
    'de as': 'das',
    'em o': 'no',
    'em a': 'na',
    'em os': 'nos',
    'em as': 'nas',
    'a o': 'ao',
    'a a': 'à',
    'a os': 'aos',
    'a as': 'às',
    'por o': 'pelo',
    'por a': 'pela',
    'por os': 'pelos',
    'por as': 'pelas',
  },
};
function trJoin(t) {
  if (!t.includes('\u0001')) return t;
  const j = TRJ[LANG];
  if (j) t = t.replace(/(^|[ (])(de|à|em|a|por) \u0001(\S+)(?= )/g, (q, s, a, b) => s + (j[a + ' ' + b] || a + ' ' + b));
  return t.replaceAll('\u0001', '');
}
function trRaw(s) {
  const k = s.trim();
  if (!k || k.length > 500) return s;
  const px = k.match(/^[·✦?→▸] /),
    qx = k.match(/ ·$/);
  if (px || qx) {
    const c = px ? k.slice(2) : k.slice(0, -2),
      r = trRaw(c);
    if (r !== c) return s.replace(c, () => r);
    if (px) return s;
  }
  const d = TRD[LANG];
  let t = d.get(k);
  if (t == null && k.includes(' · ')) {
    const ps = k.split(' · '),
      qs = ps.map(x => (x ? trRaw(x) : x));
    if (qs.some((q, i) => q !== ps[i])) t = qs.join(' · ');
  }
  if (t == null) {
    for (const [rx, tt] of TRP[LANG]) {
      const m = k.match(rx);
      if (m) {
        t = trJoin(tt.replace(/\{(\d)\}/g, (_, i) => trHole(m[+i + 1], d)));
        break;
      }
    }
  }
  if (t == null) {
    const m = k.match(/^(.+)( \d+)$/),
      u = m && d.get(m[1]);
    if (u != null) t = u + m[2];
  } // «Transporte de tropas 45»
  if (t == null) return s;
  return s.replace(k, () => t);
}
// traduce los textos y atributos de un trozo del documento
const TR_ATTR = ['title', 'aria-label', 'placeholder'];
function trTree(root) {
  if (LANG === 'es' || !root) return;
  if (root.nodeType === 3) {
    const p = root.parentNode;
    if (p && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) && !(p.closest && p.closest('[data-notr]'))) {
      const v = root.nodeValue,
        t = tr(v);
      if (t !== v) root.nodeValue = t;
    }
    return;
  }
  if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.nodeName) || root.hasAttribute('data-notr')) return;
  for (const a of TR_ATTR) {
    const v = root.getAttribute(a);
    if (v) {
      const t = tr(v);
      if (t !== v) root.setAttribute(a, t);
    }
  }
  if (root.nodeName === 'INPUT' && (root.type === 'button' || root.type === 'submit') && root.value) {
    const t = tr(root.value);
    if (t !== root.value) root.value = t;
  }
  for (let c = root.firstChild; c; c = c.nextSibling) trTree(c);
}
function startI18n() {
  document.documentElement.lang = LANG;
  if (LANG === 'es') return;
  trTree(document.body);
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'characterData') trTree(m.target);
      else if (m.type === 'attributes') trTree(m.target);
      else m.addedNodes.forEach(trTree);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TR_ATTR });
}
