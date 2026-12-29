export const tefModelExams = [
    {
        id: 'examen-blanc-1',
        title: 'Examen Blanc Nº1 - TEF Canada',
        description: 'Examen blanc complet pour la préparation au TEF Canada, incluant les sections de compréhension orale, écrite, et les expressions.',
        sections: [
            {
                id: 'reading',
                title: 'Compréhension écrite',
                duration: 60,
                questions: [
                    {
                        id: 'r_q1',
                        type: 'multiple-choice',
                        text: 'Où peut-on lire cette pancarte ?',
                        passage: 'Ville: Bordeaux\nDépartement : 33\nRecherchons baby-sitter expérimenté(e), francophone et dynamique, pour aller chercher nos enfants à l\'école et à la crèche et éventuellement les garder une soirée par semaine. CDD déclaré. Payé à l\'heure + congés payés. Merci d\'appeler au 05 53 24 76 98',
                        options: ['A. Devant des bureaux administratifs,', 'B. Devant une école.', 'C. Devant une station de bus.', 'D. Devant un stade'],
                        correctAnswer: 'A. Devant des bureaux administratifs,'
                    },
                    {
                        id: 'r_q2',
                        type: 'multiple-choice',
                        text: 'Quand les étrangers peuvent-ils venir ?',
                        passage: 'PRÉFECTURE DE LA GIRONDE\nACCUEIL DES ÉTRANGERS\nLundi : 8h30 - 12h00\nMardi : 8h30 - 12h00\nMercredi : FERMÉ\nJeudi : 8h30 - 12h00\nVendredi : 8h30 - 12h00',
                        options: ['A. Le jeudi après-midi.', 'B. Le lundi à midi', 'C. Le samedi matin.', 'D. Le vendredi à 17h.'],
                        correctAnswer: 'B. Le lundi à midi'
                    },
                    {
                        id: 'r_q3',
                        type: 'multiple-choice',
                        text: 'Quelle est la nature de ce document ?',
                        passage: 'POUR LA PLANÈTE, JE TRIE MES DÉCHETS.\nChaque geste compte. Ensemble, protégeons notre environnement.',
                        options: ['A. Une publicité pour un produit.', 'B. Un article de journal.', 'C. Une publicité pour une association.', 'D. Une affiche de campagne de sensibilisation.'],
                        correctAnswer: 'D. Une affiche de campagne de sensibilisation.'
                    },
                    {
                        id: 'r_q4',
                        type: 'multiple-choice',
                        text: 'Quel est le thème de ce document ?',
                        passage: 'POUR LA PLANÈTE, JE TRIE MES DÉCHETS.\nChaque geste compte. Ensemble, protégeons notre environnement.',
                        options: ['A. L\'écologie', 'B. La gastronomie.', 'C. L\'économie.', 'D. Le tiers-monde'],
                        correctAnswer: 'A. L\'écologie'
                    },
                    {
                        id: 'r_q5',
                        type: 'multiple-choice',
                        text: 'Quelle est la nature de ce document ?',
                        passage: 'INVITATION\nVernissage de l\'exposition "Couleurs du Sud"\nLe vendredi 12 juin à 18h30\nGalerie des Arts, 12 rue de la Paix, Paris',
                        options: ['A. Une publicité pour une thalasso', 'B. Une invitation pour une exposition.', 'C. Une publicité pour non', 'D. Une annonce pour une sortie scolaire.'],
                        correctAnswer: 'B. Une invitation pour une exposition.'
                    },
                    {
                        id: 'r_q6',
                        type: 'multiple-choice',
                        text: 'Que faut-il faire ?',
                        passage: 'INVITATION\nVernissage de l\'exposition "Couleurs du Sud"\nLe vendredi 12 juin à 18h30\nGalerie des Arts, 12 rue de la Paix, Paris\nMerci de confirmer votre présence par mail ou par téléphone avant le 5 juin.',
                        options: ['A. Envoyer un courriel téléphoner', 'B. Se rendre directement sur place', 'C. Envoyer un courrier postal.', 'D. Confirmer et payer au téléphone'],
                        correctAnswer: 'A. Envoyer un courriel téléphoner'
                    },
                    {
                        id: 'r_q7',
                        type: 'multiple-choice',
                        text: 'Où peut-on obtenir ce document ?',
                        passage: 'DEMANDE DE TITRE DE SÉJOUR\nCe formulaire est disponible au guichet de la préfecture ou téléchargeable sur le site internet.',
                        options: ['A. À l\'aéroport.', 'B. À l\'ambassade.', 'C. À la préfecture.', 'D. À l\'université.'],
                        correctAnswer: 'C. À la préfecture.'
                    },
                    {
                        id: 'r_q8',
                        type: 'multiple-choice',
                        text: 'Quel autre document est nécessaire pour qu\'il soit valable?',
                        passage: 'DEMANDE DE TITRE DE SÉJOUR\nAccompagnez votre demande d\'une copie de votre passeport en cours de validité.',
                        options: ['A. Un passeport.', 'B. Un titre de séjour', 'C. Une carte d\'identité,', 'D. Un permis de travail.'],
                        correctAnswer: 'B. Un titre de séjour'
                    },
                    {
                        id: 'r_q9',
                        type: 'multiple-choice',
                        text: 'Sous quelle rubrique de journal peut-on lire cet article ?',
                        passage: 'L\'humour et la plaisanterie ne seront pas votre fort, mais votre gentillesse et votre droiture remplaceront avantageusement ce manque dans votre relation sentimentale. Il est vrai que vous aurez tendance à tout prendre au premier degré. Votre sensibilité vous permettra néanmoins de dialoguer ouvertement et franchement avec votre partenaire de cœur.',
                        options: ['A. Faits divers.', 'B. Météo..', 'C. Santé', 'D. Horoscope'],
                        correctAnswer: 'D. Horoscope'
                    },
                    {
                        id: 'r_q10',
                        type: 'multiple-choice',
                        text: 'Quel sujet est évoqué dans le texte ?',
                        passage: 'L\'humour et la plaisanterie ne seront pas votre fort, mais votre gentillesse et votre droiture remplaceront avantageusement ce manque dans votre relation sentimentale. Il est vrai que vous aurez tendance à tout prendre au premier degré. Votre sensibilité vous permettra néanmoins de dialoguer ouvertement et franchement avec votre partenaire de cœur.',
                        options: ['A. La température.', 'B. La sécurité', 'C. L\'amour', 'D. Le travail'],
                        correctAnswer: 'C. L\'amour'
                    },
                    {
                        id: 'r_q11',
                        type: 'multiple-choice',
                        text: 'Ce document présente',
                        passage: 'SONDAGE : Les Français et les vacances\nSelon une enquête récente, 65% des Français prévoient de partir en vacances cet été. Les destinations préférées restent le bord de mer (45%) et la montagne (20%).',
                        options: ['A. les résultats d\'une enquête', 'B. une publicité pour agence de voyage', 'C. la météo pour la France.', 'D. les tendances pour les élections.'],
                        correctAnswer: 'A. les résultats d\'une enquête'
                    },
                    {
                        id: 'r_q12',
                        type: 'multiple-choice',
                        text: 'Ce document',
                        passage: 'SONDAGE : Les Français et les vacances\nSelon une enquête récente, 65% des Français prévoient de partir en vacances cet été. Les destinations préférées restent le bord de mer (45%) et la montagne (20%).',
                        options: ['A. incite les gens à exprimer leur choix.', 'B. avertit contre les dangers de la mer.', 'C. propose des vacances en bord de mer.', 'D. indique les destinations préférées des Français'],
                        correctAnswer: 'D. indique les destinations préférées des Français'
                    },
                    {
                        id: 'r_q13',
                        type: 'multiple-choice',
                        text: 'Quelle période est concernée ?',
                        passage: 'SONDAGE : Les Français et les vacances\nSelon une enquête récente, 65% des Français prévoient de partir en vacances cet été. Les destinations préférées restent le bord de mer (45%) et la montagne (20%).',
                        options: ['A. Les vacances de Noël.', 'B. Les vacances estivales.', 'C. La rentrée.', 'D. Les vacances de printemps'],
                        correctAnswer: 'B. Les vacances estivales.'
                    },
                    {
                        id: 'r_q14',
                        type: 'multiple-choice',
                        text: 'Ce document concerne',
                        passage: 'INSCRIPTION UNIVERSITAIRE\nPour vous inscrire, vous devez remplir le formulaire en ligne et joindre les pièces justificatives demandées.',
                        options: ['A. l\'inscription à l\'université.', 'B. la recherche d\'appartement.', 'C. la demande de visa.', 'D. l\'ouverture d\'un compte bancaire.'],
                        correctAnswer: 'A. l\'inscription à l\'université.'
                    },
                    {
                        id: 'r_q15',
                        type: 'multiple-choice',
                        text: 'Quel document est nécessaire ?',
                        passage: 'INSCRIPTION UNIVERSITAIRE\nN\'oubliez pas de joindre votre dernier avis d\'imposition pour le calcul des frais d\'inscription.',
                        options: ['A. Une carte d\'étudiant.', 'B. Un passeport.', 'C. Une fiche de paie.', 'D. Un avis d\'imposition'],
                        correctAnswer: 'D. Un avis d\'imposition'
                    },
                    {
                        id: 'r_q16',
                        type: 'multiple-choice',
                        text: 'Comment passer à l\'étape suivante ?',
                        passage: 'INSCRIPTION UNIVERSITAIRE\nUne fois le formulaire rempli, cliquez sur le lien "Étape suivante" en bas de la page.',
                        options: ['A. En cochant la case.', 'B. En cliquant sur le lien.', 'C. En cliquant sur "haut de page".', 'D. En cliquant sur\' "les Crous"'],
                        correctAnswer: 'B. En cliquant sur le lien.'
                    },
                    {
                        id: 'r_q17',
                        type: 'multiple-choice',
                        text: 'Ce document concerne les personnes',
                        passage: 'MIEUX MANGER POUR MIEUX VIVRE\nDécouvrez nos conseils pour une alimentation équilibrée et saine au quotidien.',
                        options: ['A. désirant maigrir.', 'B. allergiques', 'C. qui veulent mieux manger.', 'D. végétariennes'],
                        correctAnswer: 'C. qui veulent mieux manger.'
                    },
                    {
                        id: 'r_q18',
                        type: 'multiple-choice',
                        text: 'Selon l\'article quel manger de viande ?',
                        passage: 'MIEUX MANGER POUR MIEUX VIVRE\nVariez vos sources de protéines et découvrez de nouvelles saveurs en goûtant des viandes moins communes.',
                        options: ['A. Éviter le cholestérol', 'B. Respecter l\'environnement..', 'C. Connaître de nouveaux goûts.', 'D. Favoriser les agriculteurs'],
                        correctAnswer: 'C. Connaître de nouveaux goûts.'
                    },
                    {
                        id: 'r_q19',
                        type: 'multiple-choice',
                        text: 'Selon l\'article, que faut-il faire pour diminuer son appétit',
                        passage: 'MIEUX MANGER POUR MIEUX VIVRE\nPour réduire la sensation de faim, privilégiez les aliments riches en protéines comme le fromage blanc.',
                        options: ['A. Manger des graines.', 'B. Manger à l\'extérieur.', 'C. Utiliser de la farine complète.', 'D. Utiliser du fromage blanc.'],
                        correctAnswer: 'D. Utiliser du fromage blanc.'
                    },
                    {
                        id: 'r_q20',
                        type: 'multiple-choice',
                        text: 'Le roman de Cali est',
                        passage: 'Le chanteur Cali sort son premier roman, un hymne à la mère aussi bouleversant que réussi. « Tu me manques à crever, maman. Jusqu\'à quand vas-tu mourir ? » Les grandes douleurs sont muettes. Et lorsqu\'on veut les mettre en mots, des années plus tard, elles vous reviennent d\'un bloc, à l\'état brut, rudimentaire, comme une masse de granit en attente d\'être sculptée. [...] Les mots, les sensations, les sentiments, naïfs et complexes à la fois, sont fidèles à ceux d\'un garçon de 6 ans, les souvenirs et les visages sont précis et nets comme sur une photographie en noir et blanc figée dans le temps. Adressé à cette maman institutrice, disparue des suites d\'un cancer à l\'âge de 34 ans, le roman touche par cette capacité à nous faire entrer de plain-pied, sans pathos ni grandes envolées littéraires, dans cette tragédie enfantine.',
                        options: ['A. biographique.', 'B. autobiographique.', 'C. épique.', 'D. romantique,'],
                        correctAnswer: 'B. autobiographique.'
                    },
                    {
                        id: 'r_q21',
                        type: 'multiple-choice',
                        text: 'Quel est le thème de ce roman ?',
                        passage: 'Le chanteur Cali sort son premier roman, un hymne à la mère aussi bouleversant que réussi. « Tu me manques à crever, maman. Jusqu\'à quand vas-tu mourir ? » Les grandes douleurs sont muettes. Et lorsqu\'on veut les mettre en mots, des années plus tard, elles vous reviennent d\'un bloc, à l\'état brut, rudimentaire, comme une masse de granit en attente d\'être sculptée. [...] Les mots, les sensations, les sentiments, naïfs et complexes à la fois, sont fidèles à ceux d\'un garçon de 6 ans, les souvenirs et les visages sont précis et nets comme sur une photographie en noir et blanc figée dans le temps. Adressé à cette maman institutrice, disparue des suites d\'un cancer à l\'âge de 34 ans, le roman touche par cette capacité à nous faire entrer de plain-pied, sans pathos ni grandes envolées littéraires, dans cette tragédie enfantine.',
                        options: ['A. Le deuil impossible', 'B. L\'enfance', 'C. La vie de chanteur,', 'D. Le temps qui passe'],
                        correctAnswer: 'A. Le deuil impossible'
                    },
                    {
                        id: 'r_q22',
                        type: 'multiple-choice',
                        text: 'Qu\'a utilisé Cali pour écrire son roman ?',
                        passage: 'Le chanteur Cali sort son premier roman, un hymne à la mère aussi bouleversant que réussi. « Tu me manques à crever, maman. Jusqu\'à quand vas-tu mourir ? » Les grandes douleurs sont muettes. Et lorsqu\'on veut les mettre en mots, des années plus tard, elles vous reviennent d\'un bloc, à l\'état brut, rudimentaire, comme une masse de granit en attente d\'être sculptée. [...] Les mots, les sensations, les sentiments, naïfs et complexes à la fois, sont fidèles à ceux d\'un garçon de 6 ans, les souvenirs et les visages sont précis et nets comme sur une photographie en noir et blanc figée dans le temps. Adressé à cette maman institutrice, disparue des suites d\'un cancer à l\'âge de 34 ans, le roman touche par cette capacité à nous faire entrer de plain-pied, sans pathos ni grandes envolées littéraires, dans cette tragédie enfantine.',
                        options: ['A. Des photographies.', 'B. Des lettres,', 'C. Des bloc-notes', 'D. Ses souvenirs'],
                        correctAnswer: 'D. Ses souvenirs'
                    },
                    {
                        id: 'r_q23',
                        type: 'multiple-choice',
                        text: 'Selon l\'article, Cali',
                        passage: 'Le chanteur Cali sort son premier roman, un hymne à la mère aussi bouleversant que réussi. « Tu me manques à crever, maman. Jusqu\'à quand vas-tu mourir ? » Les grandes douleurs sont muettes. Et lorsqu\'on veut les mettre en mots, des années plus tard, elles vous reviennent d\'un bloc, à l\'état brut, rudimentaire, comme une masse de granit en attente d\'être sculptée. [...] Les mots, les sensations, les sentiments, naïfs et complexes à la fois, sont fidèles à ceux d\'un garçon de 6 ans, les souvenirs et les visages sont précis et nets comme sur une photographie en noir et blanc figée dans le temps. Adressé à cette maman institutrice, disparue des suites d\'un cancer à l\'âge de 34 ans, le roman touche par cette capacité à nous faire entrer de plain-pied, sans pathos ni grandes envolées littéraires, dans cette tragédie enfantine.',
                        options: ['A. est un grand écrivain', 'B. est un écrivain touchant.', 'C. est un mauvais écrivain.', 'D. a des progrès à faire.'],
                        correctAnswer: 'B. est un écrivain touchant.'
                    },
                    {
                        id: 'r_q24',
                        type: 'multiple-choice',
                        text: 'D\'après cet article, le Tibet',
                        passage: 'Mais qui sont les Tibétains ? Qui est le peuple tibétain ? D\'où vient-il ? [...] Pour le savoir, les chercheurs ont pisté les gènes qui permettent à tout un peuple de vivre dans une atmosphère à l\'oxygène raréfié. Leurs découvertes les orientent vers un peuplement en plusieurs étapes. Une première vague de pionniers arrive entre 20 000 à 30 000 ans, suivie d\'une deuxième, entre 7 000 et 10000 ans, qui serait venue se mêler à la première. C\'est cette dernière qui porterait les gènes hans. \n\nLe plus important, rappelle l\'article, c\'est que "les Tibétains n\'ont jamais été isolés dans leurs montagnes". Celles-ci ont été des corridors et non des barrières. "Ils sont partie prenante du melting-pot eurasien, dans lequel chaque nouvel arrivant apporte son écot au mélange [...]. Les Tibétains d\'aujourd\'hui sont nés d\'un creuset préhistorique cosmopolite. Et quel que soit le sens dans lequel souffle le vent de la politique, on ne peut attribuer [leur origine] à une culture ou une ethnie unique."',
                        options: ['A. est un espace clos.', 'B. est composé principalement de montagnes.', 'C. est isolé du reste du monde.', 'D. est relativement inhospitalier.'],
                        correctAnswer: 'D. est relativement inhospitalier.'
                    },
                    {
                        id: 'r_q25',
                        type: 'multiple-choice',
                        text: 'Selon l\'auteur, le peuple tibétain serait issu',
                        options: ['A. d\'un peuple venu du nord.', 'B. d\'un creuset culturel.', 'C. d\'un peuple disparu il y a 10 000 ans.', 'D. d\'un peuple venu d\'Europe.'],
                        correctAnswer: 'B. d\'un creuset culturel.'
                    },
                    {
                        id: 'r_q26',
                        type: 'multiple-choice',
                        text: 'Les nouveaux arrivants',
                        passage: 'Mais qui sont les Tibétains ? Qui est le peuple tibétain ? D\'où vient-il ? [...] Pour le savoir, les chercheurs ont pisté les gènes qui permettent à tout un peuple de vivre dans une atmosphère à l\'oxygène raréfié. Leurs découvertes les orientent vers un peuplement en plusieurs étapes. Une première vague de pionniers arrive entre 20 000 à 30 000 ans, suivie d\'une deuxième, entre 7 000 et 10000 ans, qui serait venue se mêler à la première. C\'est cette dernière qui porterait les gènes hans. \n\nLe plus important, rappelle l\'article, c\'est que "les Tibétains n\'ont jamais été isolés dans leurs montagnes". Celles-ci ont été des corridors et non des barrières. "Ils sont partie prenante du melting-pot eurasien, dans lequel chaque nouvel arrivant apporte son écot au mélange [...]. Les Tibétains d\'aujourd\'hui sont nés d\'un creuset préhistorique cosmopolite. Et quel que soit le sens dans lequel souffle le vent de la politique, on ne peut attribuer [leur origine] à une culture ou une ethnie unique."',
                        options: ['A. ont adopté la culture des autochtones.', 'B. ont apporté un une part de leur culture', 'C. ont eu des difficultés à s\'adapter culturellement.', 'D. ont provoqué un génocide culturel.'],
                        correctAnswer: 'B. ont apporté un une part de leur culture'
                    },
                    {
                        id: 'r_q27',
                        type: 'multiple-choice',
                        text: 'D\'après l\'auteur',
                        passage: 'Mais qui sont les Tibétains ? Qui est le peuple tibétain ? D\'où vient-il ? [...] Pour le savoir, les chercheurs ont pisté les gènes qui permettent à tout un peuple de vivre dans une atmosphère à l\'oxygène raréfié. Leurs découvertes les orientent vers un peuplement en plusieurs étapes. Une première vague de pionniers arrive entre 20 000 à 30 000 ans, suivie d\'une deuxième, entre 7 000 et 10000 ans, qui serait venue se mêler à la première. C\'est cette dernière qui porterait les gènes hans. \n\nLe plus important, rappelle l\'article, c\'est que "les Tibétains n\'ont jamais été isolés dans leurs montagnes". Celles-ci ont été des corridors et non des barrières. "Ils sont partie prenante du melting-pot eurasien, dans lequel chaque nouvel arrivant apporte son écot au mélange [...]. Les Tibétains d\'aujourd\'hui sont nés d\'un creuset préhistorique cosmopolite. Et quel que soit le sens dans lequel souffle le vent de la politique, on ne peut attribuer [leur origine] à une culture ou une ethnie unique."',
                        options: ['A. il faut se méfier des tendances politiques.', 'B. la génétique devrait permettre de nouvelles découvertes.', 'C. toutes les études précédentes étaient dans l\'erreur.', 'D. l\'oxygène va continuer de se raréfier.'],
                        correctAnswer: 'A. il faut se méfier des tendances politiques.'
                    },
                    {
                        id: 'r_q28',
                        type: 'multiple-choice',
                        text: 'Le film s\'inspire',
                        passage: 'Il aura fallu trois années et treize versions différentes du script pour que le film Au revoir là-haut trouve son chemin en salles ce mercredi 25 octobre. "J\'avais très peur que par poussée narcissique ou jubilation infantile, je pervertisse l\'histoire de Pierre Lemaître", nous explique Albert Dupontel. Alors les deux hommes se sont vus (deux fois) et ont surtout beaucoup échangé durant ces trois années. "La connivence que je pouvais avoir avec cette histoire était évidente, mais il me fallait l\'aval de l\'écrivain. Je lui ai raconté ma vision de son livre, à savoir un pamphlet déguisé contre le monde actuel, il était tout à fait d\'accord with moi. Il me fallait ça pour me sentir légitime", précise Albert Dupontel. Avant d\'ajouter : "Le livre est un vrai mode d\'emploi, les descriptions visuelles sont extrêmement détaillées, des rebondissements non stop... J\'avais l\'embarras du choix ! J\'ai donc organisé mon histoire à ma façon with des raccourcis et modifications". N\'en déplaise aux lecteurs qui pourraient regretter l\'œuvre originale : "Décevoir, c\'est le risque à prendre, mais la gourmandise était plus forte que tout. On avait vraiment envie de faire ce film !"',
                        options: ['A. d\'un roman.', 'B. d\'un fait divers.', 'C. d\'un pièce de théâtre.', 'D. d\'une bande dessinée.'],
                        correctAnswer: 'A. d\'un roman.'
                    },
                    {
                        id: 'r_q29',
                        type: 'multiple-choice',
                        text: 'Selon l\'article, quelle est la profession d\'Albert Dupontel?',
                        passage: 'Il aura fallu trois années et treize versions différentes du script pour que le film Au revoir là-haut trouve son chemin en salles ce mercredi 25 octobre. "J\'avais très peur que par poussée narcissique ou jubilation infantile, je pervertisse l\'histoire de Pierre Lemaître", nous explique Albert Dupontel. Alors les deux hommes se sont vus (deux fois) et ont surtout beaucoup échangé durant ces trois années. "La connivence que je pouvais avoir avec cette histoire était évidente, mais il me fallait l\'aval de l\'écrivain. Je lui ai raconté ma vision de son livre, à savoir un pamphlet déguisé contre le monde actuel, il était tout à fait d\'accord with moi. Il me fallait ça pour me sentir légitime", précise Albert Dupontel. Avant d\'ajouter : "Le livre est un vrai mode d\'emploi, les descriptions visuelles sont extrêmement détaillées, des rebondissements non stop... J\'avais l\'embarras du choix ! J\'ai donc organisé mon histoire à ma façon with des raccourcis et modifications". N\'en déplaise aux lecteurs qui pourraient regretter l\'œuvre originale : "Décevoir, c\'est le risque à prendre, mais la gourmandise était plus forte que tout. On avait vraiment envie de faire ce film !"',
                        options: ['A. Comédien.', 'B. Pamphlétiste', 'C. Réalisateur.', 'D. Romancier'],
                        correctAnswer: 'C. Réalisateur.'
                    },
                    {
                        id: 'r_q30',
                        type: 'multiple-choice',
                        text: 'Selon l\'article, Albert Dupontel est',
                        passage: 'Il aura fallu trois années et treize versions différentes du script pour que le film Au revoir là-haut trouve son chemin en salles ce mercredi 25 octobre. "J\'avais très peur que par poussée narcissique ou jubilation infantile, je pervertisse l\'histoire de Pierre Lemaître", nous explique Albert Dupontel. Alors les deux hommes se sont vus (deux fois) et ont surtout beaucoup échangé durant ces trois années. "La connivence que je pouvais avoir with cette histoire était évidente, mais il me fallait l\'aval de l\'écrivain. Je lui ai raconté ma vision de son livre, à savoir un pamphlet déguisé contre le monde actuel, il était tout à fait d\'accord with moi. Il me fallait ça pour me sentir légitime", précise Albert Dupontel. Avant d\'ajouter : "Le livre est un vrai mode d\'emploi, les descriptions visuelles sont extrêmement détaillées, des rebondissements non stop... J\'avais l\'embarras du choix ! J\'ai donc organisé mon histoire à ma façon with des raccourcis et modifications". N\'en déplaise aux lecteurs qui pourraient regretter l\'œuvre originale : "Décevoir, c\'est le risque à prendre, mais la gourmandise était plus forte que tout. On avait vraiment envie de faire ce film !"',
                        options: ['A. méticuleux.', 'B. narcissique.', 'C. impatient.', 'D. décevant'],
                        correctAnswer: 'A. méticuleux.'
                    },
                    {
                        id: 'r_q31',
                        type: 'multiple-choice',
                        text: 'Quelle était la condition sine qua non pour que ce film voie le jour ?',
                        passage: 'Il aura fallu trois années et treize versions différentes du script pour que le film Au revoir là-haut trouve son chemin en salles ce mercredi 25 octobre. "J\'avais très peur que par poussée narcissique ou jubilation infantile, je pervertisse l\'histoire de Pierre Lemaître", nous explique Albert Dupontel. Alors les deux hommes se sont vus (deux fois) et ont surtout beaucoup échangé durant ces trois années. "La connivence que je pouvais avoir with cette histoire était évidente, mais il me fallait l\'aval de l\'écrivain. Je lui ai raconté ma vision de son livre, à savoir un pamphlet déguisé contre le monde actuel, il était tout à fait d\'accord with moi. Il me fallait ça pour me sentir légitime", précise Albert Dupontel. Avant d\'ajouter : "Le livre est un vrai mode d\'emploi, les descriptions visuelles sont extrêmement détaillées, des rebondissements non stop... J\'avais l\'embarras du choix ! J\'ai donc organisé mon histoire à ma façon with des raccourcis et modifications". N\'en déplaise aux lecteurs qui pourraient regretter l\'œuvre originale : "Décevoir, c\'est le risque à prendre, mais la gourmandise était plus forte que tout. On avait vraiment envie de faire ce film !"',
                        options: ['A. Que le réalisateur ne fasse pas trop de raccourcis.', 'B. Que tout soit effectué de manière légale.', 'C. Que l\'écrivain et le réalisateur aient la même vision de l\'histoire.', 'D. Que la prise de risque soit raisonnable.'],
                        correctAnswer: 'C. Que l\'écrivain et le réalisateur aient la même vision de l\'histoire.'
                    },
                    {
                        id: 'r_q32',
                        type: 'multiple-choice',
                        text: 'Selon l\'auteur, la loi Asile-Immigration',
                        passage: 'Pour la régularisation immédiate \n   Alors que les conditions de vie des exilés en France se dégradent jour après jour et que le gouvernement durcit encore ses positions avec le projet de loi Asile-Immigration, les travailleurs et travailleuses sans papiers d\'Île-de-France ont décidé de relever la tête et de lutter pour leur considération. \n  Le projet de loi présenté il y a quelques semaines a fait scandale et il y a de quoi ! Avec ce texte qui facilite d\'une part les expulsions et qui complexifie d\'autre part les recours, la France assume désormais sa politique migratoire xénophobe et irrespectueuse des droits fondamentaux des personnes. Les quelques mesures intéressantes comme la protection des enfants contre l\'excision ne font pas oublier toutes les autres : réduction des délais de recours, mise en place de la vidéo-audience, recensement des migrants dans les centres d\'hébergement d\'urgence, augmentation des durées de rétention et du pouvoir des flics, assignation à résidence transformant les centres d\'accueil en centres de détention. Ce projet de loi est une gifle de plus pour la dignité humaine. Non, la France n\'est pas le pays des droits de l\'homme. [...] ',
                        options: ['A. lèse les migrants.', 'B. n\'a aucun intérêt pour les migrants.', 'C. est mesures.', 'D. Est laxiste'],
                        correctAnswer: 'A. lèse les migrants.'
                    },
                    {
                        id: 'r_q33',
                        type: 'multiple-choice',
                        text: 'D\'après le contenu et le nom du site, il s\'agit d\'un journal',
                        passage: 'Pour la régularisation immédiate \n   Alors que les conditions de vie des exilés en France se dégradent jour après jour et que le gouvernement durcit encore ses positions avec le projet de loi Asile-Immigration, les travailleurs et travailleuses sans papiers d\'Île-de-France ont décidé de relever la tête et de lutter pour leur considération. \n  Le projet de loi présenté il y a quelques semaines a fait scandale et il y a de quoi ! Avec ce texte qui facilite d\'une part les expulsions et qui complexifie d\'autre part les recours, la France assume désormais sa politique migratoire xénophobe et irrespectueuse des droits fondamentaux des personnes. Les quelques mesures intéressantes comme la protection des enfants contre l\'excision ne font pas oublier toutes les autres : réduction des délais de recours, mise en place de la vidéo-audience, recensement des migrants dans les centres d\'hébergement d\'urgence, augmentation des durées de rétention et du pouvoir des flics, assignation à résidence transformant les centres d\'accueil en centres de détention. Ce projet de loi est une gifle de plus pour la dignité humaine. Non, la France n\'est pas le pays des droits de l\'homme. [...] \n\nhttps://www.monde-libertaire.fr',
                        options: ['A. anarchiste.', 'B. écologiste.', 'C. libéral', 'D. conservateur'],
                        correctAnswer: 'A. anarchiste.'
                    },
                    {
                        id: 'r_q34',
                        type: 'multiple-choice',
                        text: 'Avec cette loi, les agents de l\'ordre deviennent',
                        passage: 'Pour la régularisation immédiate \n   Alors que les conditions de vie des exilés en France se dégradent jour après jour et que le gouvernement durcit encore ses positions avec le projet de loi Asile-Immigration, les travailleurs et travailleuses sans papiers d\'Île-de-France ont décidé de relever la tête et de lutter pour leur considération. \n  Le projet de loi présenté il y a quelques semaines a fait scandale et il y a de quoi ! Avec ce texte qui facilite d\'une part les expulsions et qui complexifie d\'autre part les recours, la France assume désormais sa politique migratoire xénophobe et irrespectueuse des droits fondamentaux des personnes. Les quelques mesures intéressantes comme la protection des enfants contre l\'excision ne font pas oublier toutes les autres : réduction des délais de recours, mise en place de la vidéo-audience, recensement des migrants dans les centres d\'hébergement d\'urgence, augmentation des durées de rétention et du pouvoir des flics, assignation à résidence transformant les centres d\'accueil en centres de détention. Ce projet de loi est une gifle de plus pour la dignité humaine. Non, la France n\'est pas le pays des droits de l\'homme. [...] ',
                        options: ['A. des pions.', 'B. intègres', 'C. omnipotents', 'D. arbitraires'],
                        correctAnswer: 'C. omnipotents'
                    },
                    {
                        id: 'r_q35',
                        type: 'multiple-choice',
                        text: 'Pourquoi la France n\'est-elle pas le pays des droits de l\'homme ?',
                        passage: 'Pour la régularisation immédiate \n   Alors que les conditions de vie des exilés en France se dégradent jour après jour et que le gouvernement durcit encore ses positions avec le projet de loi Asile-Immigration, les travailleurs et travailleuses sans papiers d\'Île-de-France ont décidé de relever la tête et de lutter pour leur considération. \n  Le projet de loi présenté il y a quelques semaines a fait scandale et il y a de quoi ! Avec ce texte qui facilite d\'une part les expulsions et qui complexifie d\'autre part les recours, la France assume désormais sa politique migratoire xénophobe et irrespectueuse des droits fondamentaux des personnes. Les quelques mesures intéressantes comme la protection des enfants contre l\'excision ne font pas oublier toutes les autres : réduction des délais de recours, mise en place de la vidéo-audience, recensement des migrants dans les centres d\'hébergement d\'urgence, augmentation des durées de rétention et du pouvoir des flics, assignation à résidence transformant les centres d\'accueil en centres de détention. Ce projet de loi est une gifle de plus pour la dignité humaine. Non, la France n\'est pas le pays des droits de l\'homme. [...] ',
                        options: ['A. Parce qu\'elle est aussi le pays des droits de la femme.', 'B. Parce que les droits fondamentaux des migrants ne sont pas respectés.', 'C. Parce que les recours en justice sont interdits aux migrants,', 'D. Parce qu\'elle ne condamne pas les pratiques d\'excision.'],
                        correctAnswer: 'B. Parce que les droits fondamentaux des migrants ne sont pas respectés.'
                    },
                    {
                        id: 'r_q36',
                        type: 'multiple-choice',
                        text: 'Complétez le texte (36)',
                        passage: 'Pour ou contre la chasse à courre ? Plusieurs députés ont plaidé cette semaine pour l\'interdiction de cette tradition ancienne, déjà pratiquée par François 1 er. ...(36)... tandis que d\'autres défendent un art de vivre. \n\nEn quelques images sur le web, la chasse à courre est sortie de la forêt pour entrer dans nos villages et nos jardins. Loisir ultra polémique, il divise les Français entre les défenseurs des animaux et les gardiens d\'une tradition vieille de 600 ans. Dans le monde de la vénerie, ...(37)... ; ce sont eux qui font tout le travail. Les sélectionner est donc un savant dosage. Redingote de rigueur ; ...(38)..., même si cette activité s\'est démocratisée. Pour chasser le chevreuil dans cette forêt des Landes, la cotisation annuelle est de 2 000 euros. \n\nTrente chiens et 15 cavaliers en quête d\'un chevreuil. La règle est simple : ...(39).... Parfois, c\'est l\'homme qui s\'en charge, à l\'arme blanche. La course-poursuite va durer plusieurs heures. Au bout d\'une heure, les veneurs se sont éparpillés. On sonne le rappel. Le chevreuil vient de réussir à s\'échapper. ...(40)... C\'est ce que pensent ses adversaires, qui font tout pour perturber la chasse, comme ici, à Compiègne (Oise). La chasse à courre tuerait près de 5 000 animaux par an, infiniment moins que la chasse à tir.',
                        options: ['A. Ils soulignent la cruauté de la pratique', 'B. D\'une part, il s\'agirait de préservation du patrimoine culturel', 'C. Certains dénoncent une chasse barbare', 'D. Si quelques députés défendent les chasseurs'],
                        correctAnswer: 'C. Certains dénoncent une chasse barbare'
                    },
                    {
                        id: 'r_q37',
                        type: 'multiple-choice',
                        text: 'Complétez le texte (37)',
                        passage: 'Pour ou contre la chasse à courre ? Plusieurs députés ont plaidé cette semaine pour l\'interdiction de cette tradition ancienne, déjà pratiquée par François 1 er. ...(36)... tandis que d\'autres défendent un art de vivre. \n\nEn quelques images sur le web, la chasse à courre est sortie de la forêt pour entrer dans nos villages et nos jardins. Loisir ultra polémique, il divise les Français entre les défenseurs des animaux et les gardiens d\'une tradition vieille de 600 ans. Dans le monde de la vénerie, ...(37)... ; ce sont eux qui font tout le travail. Les sélectionner est donc un savant dosage. Redingote de rigueur ; ...(38)..., même si cette activité s\'est démocratisée. Pour chasser le chevreuil dans cette forêt des Landes, la cotisation annuelle est de 2 000 euros. \n\nTrente chiens et 15 cavaliers en quête d\'un chevreuil. La règle est simple : ...(39).... Parfois, c\'est l\'homme qui s\'en charge, à l\'arme blanche. La course-poursuite va durer plusieurs heures. Au bout d\'une heure, les veneurs se sont éparpillés. On sonne le rappel. Le chevreuil vient de réussir à s\'échapper. ...(40)... C\'est ce que pensent ses adversaires, qui font tout pour perturber la chasse, comme ici, à Compiègne (Oise). La chasse à courre tuerait près de 5 000 animaux par an, infiniment moins que la chasse à tir.',
                        options: ['A. les cerfs sont rois', 'B. les vrais chasseurs sont les chiens', 'C. il n\'y a pas de place pour le hasard', 'D. il faut des costumes adaptés'],
                        correctAnswer: 'B. les vrais chasseurs sont les chiens'
                    },
                    {
                        id: 'r_q38',
                        type: 'multiple-choice',
                        text: 'Complétez le texte (38)',
                        passage: 'Pour ou contre la chasse à courre ? Plusieurs députés ont plaidé cette semaine pour l\'interdiction de cette tradition ancienne, déjà pratiquée par François 1 er. ...(36)... tandis que d\'autres défendent un art de vivre. \n\nEn quelques images sur le web, la chasse à courre est sortie de la forêt pour entrer dans nos villages et nos jardins. Loisir ultra polémique, il divise les Français entre les défenseurs des animaux et les gardiens d\'une tradition vieille de 600 ans. Dans le monde de la vénerie, ...(37)... ; ce sont eux qui font tout le travail. Les sélectionner est donc un savant dosage. Redingote de rigueur ; ...(38)..., même si cette activité s\'est démocratisée. Pour chasser le chevreuil dans cette forêt des Landes, la cotisation annuelle est de 2 000 euros. \n\nTrente chiens et 15 cavaliers en quête d\'un chevreuil. La règle est simple : ...(39).... Parfois, c\'est l\'homme qui s\'en charge, à l\'arme blanche. La course-poursuite va durer plusieurs heures. Au bout d\'une heure, les veneurs se sont éparpillés. On sonne le rappel. Le chevreuil vient de réussir à s\'échapper. ...(40)... C\'est ce que pensent ses adversaires, qui font tout pour perturber la chasse, comme ici, à Compiègne (Oise). La chasse à courre tuerait près de 5 000 animaux par an, infiniment moins que la chasse à tir.',
                        options: ['A. l\'univers évoque une certaine noblesse', 'B. afin de ne pas se tacher', 'C. tout le monde peut alors chasser', 'D. chacun doit amener son chien'],
                        correctAnswer: 'A. l\'univers évoque une certaine noblesse'
                    },
                    {
                        id: 'r_q39',
                        type: 'multiple-choice',
                        text: 'Complétez le texte (39)',
                        passage: 'Pour ou contre la chasse à courre ? Plusieurs députés ont plaidé cette semaine pour l\'interdiction de cette tradition ancienne, déjà pratiquée par François 1 er. ...(36)... tandis que d\'autres défendent un art de vivre. \n\nEn quelques images sur le web, la chasse à courre est sortie de la forêt pour entrer dans nos villages et nos jardins. Loisir ultra polémique, il divise les Français entre les défenseurs des animaux et les gardiens d\'une tradition vieille de 600 ans. Dans le monde de la vénerie, ...(37)... ; ce sont eux qui font tout le travail. Les sélectionner est donc un savant dosage. Redingote de rigueur ; ...(38)..., même si cette activité s\'est démocratisée. Pour chasser le chevreuil dans cette forêt des Landes, la cotisation annuelle est de 2 000 euros. \n\nTrente chiens et 15 cavaliers en quête d\'un chevreuil. La règle est simple : ...(39).... Parfois, c\'est l\'homme qui s\'en charge, à l\'arme blanche. La course-poursuite va durer plusieurs heures. Au bout d\'une heure, les veneurs se sont éparpillés. On sonne le rappel. Le chevreuil vient de réussir à s\'échapper. ...(40)... C\'est ce que pensent ses adversaires, qui font tout pour perturber la chasse, comme ici, à Compiègne (Oise). La chasse à courre tuerait près de 5 000 animaux par an, infiniment moins que la chasse à tir.',
                        options: ['A. les chiens pistent, traquent, épuisent et tuent l\'animal', 'B. les chasseurs abattent l\'animal à l\'aide de leur fusil', 'C. le gagnant est celui qui tue l\'animal', 'D. il faut capturer l\'animal sans descendre de sa monture'],
                        correctAnswer: 'A. les chiens pistent, traquent, épuisent et tuent l\'animal'
                    },
                    {
                        id: 'r_q40',
                        type: 'multiple-choice',
                        text: 'Complétez le texte (40)',
                        passage: 'Pour ou contre la chasse à courre ? Plusieurs députés ont plaidé cette semaine pour l\'interdiction de cette tradition ancienne, déjà pratiquée par François 1 er. ...(36)... tandis que d\'autres défendent un art de vivre. \n\nEn quelques images sur le web, la chasse à courre est sortie de la forêt pour entrer dans nos villages et nos jardins. Loisir ultra polémique, il divise les Français entre les défenseurs des animaux et les gardiens d\'une tradition vieille de 600 ans. Dans le monde de la vénerie, ...(37)... ; ce sont eux qui font tout le travail. Les sélectionner est donc un savant dosage. Redingote de rigueur ; ...(38)..., même si cette activité s\'est démocratisée. Pour chasser le chevreuil dans cette forêt des Landes, la cotisation annuelle est de 2 000 euros. \n\nTrente chiens et 15 cavaliers en quête d\'un chevreuil. La règle est simple : ...(39).... Parfois, c\'est l\'homme qui s\'en charge, à l\'arme blanche. La course-poursuite va durer plusieurs heures. Au bout d\'une heure, les veneurs se sont éparpillés. On sonne le rappel. Le chevreuil vient de réussir à s\'échapper. ...(40)... C\'est ce que pensent ses adversaires, qui font tout pour perturber la chasse, comme ici, à Compiègne (Oise). La chasse à courre tuerait près de 5 000 animaux par an, infiniment moins que la chasse à tir.',
                        options: ['A. Alors, pour ou contre la chasse à courre ?', 'B. L\'animal a-t-il des chances de survie ?', 'C. Cette forme de chasse est-elle cruelle ?', 'D. Faut-il préserver cette pratique ?'],
                        correctAnswer: 'C. Cette forme de chasse est-elle cruelle ?'
                    },
                    {
                        id: 'r_q41',
                        type: 'multiple-choice',
                        text: 'Remettez les phrases dans l\'ordre : QUATRE-QUARTS FACILE',
                        passage: '1. Pesez les œufs, et prenez ensuite le même poids en beurre, en sucre et en farine.\n2. Enfournez pendant 45 min à 160°C (thermostat 5-6).\n3. Versez dans une moule à cake beurré\n4. Battez les jaunes d\'œufs avec le sucre, et versez-y le beurre fondu, la farine par petites quantités, le blanc des œufs battu en neige et une pincée de sel.',
                        options: ['A. 4-1-2-3', 'B. 1-2-3-4', 'C. 4-1-3-2', 'D. 1-4-3-2'],
                        correctAnswer: 'D. 1-4-3-2'
                    },
                    {
                        id: 'r_q42',
                        type: 'multiple-choice',
                        text: 'Remettez les phrases dans l\'ordre : MADAME LE PARDON,',
                        passage: '1. Je me permettrai de vous recontacter en fin de semaine afin de convenir d\'un nouveau rendez-vous.\n2. J\'ai eu un empêchement professionnel de dernière minute et j\'étais dans l\'impossibilité de vous joindre.\n3. Je vous prie de bien vouloir excuser mon absence à notre déjeuner de mardi dernier.\n4. Comptant sur votre compréhension, je vous prie d\'agréer, Madame Lepardon, l\'expression de mes salutations distinguées',
                        options: ['A. 3-2-1-4', 'B. 1-2-3-4', 'C. 2-1-3-4', 'D. 3-1-2-4'],
                        correctAnswer: 'A. 3-2-1-4'
                    },
                    {
                        id: 'r_q43',
                        type: 'multiple-choice',
                        text: 'Remettez les phrases dans l\'ordre : LES DÉMINEURS MONTPELLIÉRAINS ONT LE FEU SACRÉ !',
                        passage: '1. Jeudi matin, à 9h45, la sécurité de l\'aéroport de Montpellier (Hérault) repère un bagage isolé, à la terrasse d\'un café dans le hall des arrivées,\n2. A 11 heures, le bagage est explosé, puis fouillé pour en identifier le propriétaire : Christophe Euzet, député LREM et membre de la commission des lois.\n3. Jeudi, c\'est un nouveau député qui a fait les frais de leur méticulosité\n4. Ces dernières années, ils ont fait exploser le bagage de plusieurs élus de la République, un député et un sénateur.',
                        options: ['A. 3-4-1-2', 'B. 4-1-2-3', 'C. 4-3-1-2', 'D. 3-1-2-4'],
                        correctAnswer: 'C. 4-3-1-2'
                    },
                    {
                        id: 'r_q44',
                        type: 'multiple-choice',
                        text: 'Remettez les phrases dans l\'ordre : PROTECTION DE L\'OURS DANS LES PYRÉNÉES',
                        passage: '1. « La carence des autorités nationales face à cette obligation constitue une faute de nature à engager la responsabilité de l\'Etat », écrivent encore les juges administratifs,\n2. Le tribunal administratif de Toulouse a condamné l\'État pour carence face à son obligation de protéger l\'ours dans les Pyrénées.\n3. C\'est pourquoi le tribunal administratif de Toulouse a condamné l\'État à payer la somme de 8000 euros à chacune des associations plaignantes.\n4. Il estime, en effet, que « les actions mises en œuvre par l\'État ne peuvent pas être regardées comme suffisantes » pour préserver l\'espèce',
                        options: ['A. 3-2-1-4', 'B. 1-3-2-4', 'C. 2-1-4-3', 'D. 2-4-1-3'],
                        correctAnswer: 'D. 2-4-1-3'
                    },
                    {
                        id: 'r_q45',
                        type: 'multiple-choice',
                        text: 'Remettez les phrases dans l\'ordre : ELLES VEULENT LE MÊME CONGÉ MATERNITÉ POUR TOUTES',
                        passage: '1. Les femmes médecins libérales conventionnées peuvent désormais toucher une généreuse cagnotte, s\'élevant jusqu\'à 9 300 €, qui vient s\'ajouter à une somme forfaitaire, déjà existante, de l\'ordre de 3 200 €.\n2. Sept professions paramédicales libérales telles que les sages-femmes, les infirmières libérales, les kinés ou les orthophonistes se sont toutefois trouvées exclues de cette nouvelle mesure.\n3. Une situation qui crée un déséquilibre et a provoqué un certain émoi chez ces professionnelles de santé qui touchent une somme unique de 3 300 € et un forfait journalier de 50 € pendant trois mois.\n4. Soit en moyenne 9 000 € de moins que leurs consœurs. Très insuffisant alors que la majorité d\'entre elles ont des frais professionnels mensuels compris entre 2 500 et 5 000 € par mois.',
                        options: ['A. 1-2-3-4', 'B. 1-4-3-2', 'C. 2-1-3.4', 'D. 2-1-4-3'],
                        correctAnswer: 'A. 1-2-3-4'
                    },
                    {
                        id: 'r_q46',
                        type: 'multiple-choice',
                        text: 'Choisissez la reformulation la plus proche : À la vôtre !',
                        options: ['A. À vous de servir !', 'B. À votre santé !', 'C. À votre famille !', 'D. À vos souhaits !'],
                        correctAnswer: 'B. À votre santé !'
                    },
                    {
                        id: 'r_q47',
                        type: 'multiple-choice',
                        text: 'Choisissez la reformulation la plus proche : Vous devez prendre des mesures définitives.',
                        options: ['A. Vous devez vous montrer mesuré(e) en toute situation', 'B. Vous devez utiliser les termes adéquats dans vos définitions', 'C. Vous devez mesurer l\'objet afin d\'en définir les dimensions.', 'D. Vous devez employer les bons moyens afin de régler la situation'],
                        correctAnswer: 'D. Vous devez employer les bons moyens afin de régler la situation'
                    },
                    {
                        id: 'r_q48',
                        type: 'multiple-choice',
                        text: 'Choisissez la reformulation la plus proche : Elle a regardé le jeune homme à la dérobée.',
                        options: ['A. Elle a regardé l\'homme durant un court instant.', 'B. Elle a vu l\'homme la voler, mais n\'a rien pu faire.', 'C. Elle a vu l\'homme, mais n\'a pas osé lui parler.', 'D. Elle a regardé l\'homme et lui a volé quelque chose'],
                        correctAnswer: 'A. Elle a regardé l\'homme durant un court instant.'
                    },
                    {
                        id: 'r_q49',
                        type: 'multiple-choice',
                        text: 'Choisissez la reformulation la plus proche : Qui ne dit mot consent',
                        options: ['A. Si vous ne vous exprimez pas, cela signifie que vous êtes d\'accord.', 'B. Si vous consentez à cela, je ne vous adresse plus la parole', 'C. Les mots ne sont rien comparés aux sentiments,', 'D. Un seul mot de vous, et je consens à vous suivre.'],
                        correctAnswer: 'A. Si vous ne vous exprimez pas, cela signifie que vous êtes d\'accord.'
                    },
                    {
                        id: 'r_q50',
                        type: 'multiple-choice',
                        text: 'Choisissez la reformulation la plus proche : Il s\'agit d\'un incident diplomatique d\'une portée considérable.',
                        options: ['A. La portée de cette arme a provoqué un terrible incident.', 'B. Les répercutions de cet incident seront immenses.', 'C. L\'incident risque de compromettre les pourparlers', 'D. Les diplomates devront prendre en considération cet incident.'],
                        correctAnswer: 'B. Les répercutions de cet incident seront immenses.'
                    }
                ]
            },
            {
                id: 'listening',
                title: 'Compréhension orale',
                duration: 40,
                questions: [
                    {
                        id: 'l_q1',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image3.jpg',
                        text: 'Question 1 (Premier moyen de transport) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q2',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image3.jpg',
                        text: 'Question 2 (Deuxième moyen de transport) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q3',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image3.jpg',
                        text: 'Question 3 (Troisième moyen de transport) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q4',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image3.jpg',
                        text: 'Question 4 (Quatrième moyen de transport) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q5',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image2.jpg',
                        text: 'Question 5 (Rendez-vous lundi) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q6',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image2.jpg',
                        text: 'Question 6 (Rendez-vous mardi) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q7',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image2.jpg',
                        text: 'Question 7 (Rendez-vous jeudi) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'E'
                    },
                    {
                        id: 'l_q8',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        image: '/images/exam1/image2.jpg',
                        text: 'Question 8 (Rendez-vous vendredi) :',
                        options: ['A', 'B', 'C', 'D', 'E'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q9',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 1 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'A. Familial'
                    },
                    {
                        id: 'l_q10',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 2 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'B. Amical'
                    },
                    {
                        id: 'l_q11',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 3 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'C. Professionnel'
                    },
                    {
                        id: 'l_q12',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 4 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'D. Publicitaire'
                    },
                    {
                        id: 'l_q13',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 5 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'A. Familial'
                    },
                    {
                        id: 'l_q14',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Message 6 : Quel est le caractère de ce message ?',
                        options: ['A. Familial', 'B. Amical', 'C. Professionnel', 'D. Publicitaire'],
                        correctAnswer: 'B. Amical'
                    },
                    {
                        id: 'l_q15',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Annonce 1 : Où entend-on ce message ?',
                        options: ['A. Dans un magasin', 'B. À la radio', 'C. Dans une gare', 'D. Dans un aéroport'],
                        correctAnswer: 'C. Dans une gare'
                    },
                    {
                        id: 'l_q16',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Annonce 2 : Où entend-on ce message ?',
                        options: ['A. Dans un magasin', 'B. À la radio', 'C. Dans une gare', 'D. Dans un aéroport'],
                        correctAnswer: 'D. Dans un aéroport'
                    },
                    {
                        id: 'l_q17',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Annonce 3 : Où entend-on ce message ?',
                        options: ['A. Dans un magasin', 'B. À la radio', 'C. Dans une gare', 'D. Dans un aéroport'],
                        correctAnswer: 'A. Dans un magasin'
                    },
                    {
                        id: 'l_q18',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Annonce 4 : Où entend-on ce message ?',
                        options: ['A. Dans un magasin', 'B. À la radio', 'C. Dans une gare', 'D. Dans un aéroport'],
                        correctAnswer: 'B. À la radio'
                    },
                    {
                        id: 'l_q19',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 1 : Quel est le thème ?',
                        options: ['A. Météo', 'B. Sport', 'C. Culture', 'D. Économie'],
                        correctAnswer: 'A. Météo'
                    },
                    {
                        id: 'l_q20',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 2 : Quel est le thème ?',
                        options: ['A. Météo', 'B. Sport', 'C. Culture', 'D. Économie'],
                        correctAnswer: 'B. Sport'
                    },
                    {
                        id: 'l_q21',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 3 : Quel est le thème ?',
                        options: ['A. Météo', 'B. Sport', 'C. Culture', 'D. Économie'],
                        correctAnswer: 'C. Culture'
                    },
                    {
                        id: 'l_q22',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 4 : Quel est le thème ?',
                        options: ['A. Météo', 'B. Sport', 'C. Culture', 'D. Économie'],
                        correctAnswer: 'D. Économie'
                    },
                    {
                        id: 'l_q23',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 5 : Quel est le thème ?',
                        options: ['A. Politique', 'B. Faits divers', 'C. Santé', 'D. Environnement'],
                        correctAnswer: 'A. Politique'
                    },
                    {
                        id: 'l_q24',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Information 6 : Quel est le thème ?',
                        options: ['A. Politique', 'B. Faits divers', 'C. Santé', 'D. Environnement'],
                        correctAnswer: 'B. Faits divers'
                    },
                    {
                        id: 'l_q25',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 1 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'A. D\'accord'
                    },
                    {
                        id: 'l_q26',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 2 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'B. Pas d\'accord'
                    },
                    {
                        id: 'l_q27',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 3 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'C. Sans opinion'
                    },
                    {
                        id: 'l_q28',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 4 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'A. D\'accord'
                    },
                    {
                        id: 'l_q29',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 5 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'B. Pas d\'accord'
                    },
                    {
                        id: 'l_q30',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Personne 6 : Quelle est son opinion ?',
                        options: ['A. D\'accord', 'B. Pas d\'accord', 'C. Sans opinion'],
                        correctAnswer: 'C. Sans opinion'
                    },
                    {
                        id: 'l_q31',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 1 : Question 1',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q32',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 1 : Question 2',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q33',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 1 : Question 3',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q34',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 1 : Question 4',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q35',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 2 : Question 1',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q36',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 2 : Question 2',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q37',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 2 : Question 3',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q38',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 2 : Question 4',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q39',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 3 : Question 1',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q40',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 3 : Question 2',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q41',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 3 : Question 3',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q42',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Conversation 3 : Question 4',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q43',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 1',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q44',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 2',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q45',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 3',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q46',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 4',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q47',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 5',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q48',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 6',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q49',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 7',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q50',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 8',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q51',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 9',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q52',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Interview 10',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q53',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 1',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q54',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 2',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q55',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 3',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q56',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 4',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    },
                    {
                        id: 'l_q57',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 5',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'A'
                    },
                    {
                        id: 'l_q58',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 6',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'B'
                    },
                    {
                        id: 'l_q59',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 7',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'C'
                    },
                    {
                        id: 'l_q60',
                        type: 'audio',
                        audioUrl: '/audio/exam1.mp3',
                        text: 'Analyse 8',
                        options: ['A', 'B', 'C', 'D'],
                        correctAnswer: 'D'
                    }
                ]
            },
            {
                id: 'writing',
                title: 'Expression écrite',
                duration: 60,
                questions: [
                    {
                        id: 'w_q1',
                        type: 'text',
                        text: 'Section A : Rédigez la suite d\'un fait divers (80 mots minimum).',
                        passage: 'FAIT DIVERS : Un mystérieux colis a été retrouvé ce matin devant la mairie de Bordeaux. Les démineurs sont intervenus rapidement...'
                    },
                    {
                        id: 'w_q2',
                        type: 'text',
                        text: 'Section B : Exprimez votre opinion dans une lettre au journal (200 mots minimum).',
                        passage: 'SUJET : Pour ou contre l\'interdiction de la chasse à courre ? Donnez votre avis de manière argumentée.'
                    }
                ]
            },
            {
                id: 'speaking',
                title: 'Expression orale',
                duration: 15,
                questions: [
                    {
                        id: 's_q1',
                        type: 'text',
                        text: 'Section A : Demander des informations (5 minutes).',
                        passage: 'ANNONCE : Appartement à vendre au 4e étage d\'un immeuble ancien en plein centre-ville. Rénové et très clair. Contactez le propriétaire.'
                    },
                    {
                        id: 's_q2',
                        type: 'text',
                        text: 'Section B : Convaincre un ami (10 minutes).',
                        passage: 'SUJET : Organiser une fête de voisins dans la cour de votre immeuble. Convainquez votre voisin(e) d\'y participer et de vous aider.'
                    }
                ]
            }
        ]
    },
    {
        id: 'examen-blanc-2',
        title: 'Examen Blanc Nº2 - TEF Canada',
        description: 'Deuxième examen blanc complet pour approfondir votre préparation.',
        sections: [
            {
                id: 'reading',
                title: 'Compréhension écrite',
                duration: 60,
                questions: [
                    {
                        id: 'r2_q1',
                        type: 'multiple-choice',
                        text: 'Analyse de texte : Quel est l\'objectif principal de cet éditorial ?',
                        options: ['A. Informer', 'B. Convaincre', 'C. Divertir', 'D. Critiquer']
                    }
                ]
            }
        ]
    }
];
