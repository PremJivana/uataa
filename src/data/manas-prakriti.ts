// Données du questionnaire Manas Prakriti (16 archétypes × 7 phrases), au vouvoiement.
// Source : kit préparé le 1er décembre 2026. Questionnaire inspiré de Morgane Vasoni.
// Un item « inverse » se compte 7 − réponse.

export const manas = {
 "echelle": [
  "Pas du tout moi",
  "Pas vraiment moi",
  "Plutôt pas moi",
  "Plutôt moi",
  "Vraiment moi",
  "Tout à fait moi"
 ],
 "pages": [
  [
   "brahma-1",
   "asura-1",
   "arsha-1",
   "pashava-1",
   "rakshasa-1",
   "indra-1",
   "pishacha-1",
   "yama-1",
   "matsya-1",
   "varuna-1",
   "sarpa-1",
   "kubera-1",
   "preta-1",
   "vanaspatya-1",
   "shakuna-1",
   "gandharva-1"
  ],
  [
   "indra-2",
   "pishacha-2",
   "yama-2",
   "matsya-2",
   "sarpa-2",
   "varuna-2",
   "preta-2",
   "kubera-2",
   "vanaspatya-2",
   "gandharva-2",
   "shakuna-2",
   "brahma-2",
   "asura-2",
   "pashava-2",
   "rakshasa-2",
   "arsha-2"
  ],
  [
   "varuna-3",
   "preta-3",
   "kubera-3",
   "vanaspatya-3",
   "shakuna-3",
   "gandharva-3",
   "asura-3",
   "brahma-3",
   "pashava-3",
   "arsha-3",
   "rakshasa-3",
   "indra-3",
   "pishacha-3",
   "matsya-3",
   "sarpa-3",
   "yama-3"
  ],
  [
   "gandharva-4",
   "asura-4",
   "brahma-4",
   "pashava-4",
   "rakshasa-4",
   "arsha-4",
   "pishacha-4",
   "indra-4",
   "matsya-4",
   "yama-4",
   "sarpa-4",
   "varuna-4",
   "preta-4",
   "vanaspatya-4",
   "shakuna-4",
   "kubera-4"
  ],
  [
   "arsha-5",
   "pishacha-5",
   "indra-5",
   "matsya-5",
   "sarpa-5",
   "yama-5",
   "preta-5",
   "varuna-5",
   "vanaspatya-5",
   "kubera-5",
   "shakuna-5",
   "gandharva-5",
   "asura-5",
   "pashava-5",
   "rakshasa-5",
   "brahma-5"
  ],
  [
   "yama-6",
   "preta-6",
   "varuna-6",
   "vanaspatya-6",
   "shakuna-6",
   "kubera-6",
   "asura-6",
   "gandharva-6",
   "pashava-6",
   "brahma-6",
   "rakshasa-6",
   "arsha-6",
   "pishacha-6",
   "matsya-6",
   "sarpa-6",
   "indra-6"
  ],
  [
   "kubera-7",
   "asura-7",
   "gandharva-7",
   "pashava-7",
   "rakshasa-7",
   "brahma-7",
   "pishacha-7",
   "arsha-7",
   "matsya-7",
   "indra-7",
   "sarpa-7",
   "yama-7",
   "preta-7",
   "vanaspatya-7",
   "shakuna-7",
   "varuna-7"
  ]
 ],
 "archetypes": [
  {
   "id": "brahma",
   "nom": "Brahmâ",
   "titre": "le Créateur",
   "guna": "sattva",
   "motCle": "prajâpati : le père de tous les êtres",
   "description": [
    "Vous habitez le monde par la compréhension : vous voyez la structure sous les choses, les causes, les liens.",
    "Votre intelligence n'est pas froide, elle crée : une connexion nouvelle vous met en joie.",
    "Vous aimez les textes à plusieurs niveaux de sens et les questions sans réponse simple.",
    "Vous regardez les êtres avec équanimité, sans hiérarchie de statut.",
    "Votre force : prendre de la hauteur pour retrouver la perspective."
   ],
   "items": [
    {
     "id": "brahma-1",
     "texte": "Face à un problème, vous en voyez naturellement la structure : les causes et les liens.",
     "inverse": false
    },
    {
     "id": "brahma-2",
     "texte": "Vous avez besoin de comprendre le sens profond des choses avant d'agir.",
     "inverse": false
    },
    {
     "id": "brahma-3",
     "texte": "Vous ressentez une joie particulière quand une idée complexe devient soudainement claire.",
     "inverse": false
    },
    {
     "id": "brahma-4",
     "texte": "Les textes, les théories et les systèmes de pensée vous nourrissent profondément.",
     "inverse": false
    },
    {
     "id": "brahma-5",
     "texte": "Une idée peut vous absorber au point de perdre de vue les gens autour de vous.",
     "inverse": false
    },
    {
     "id": "brahma-6",
     "texte": "Vous vous comportez de la même façon avec tout le monde, quel que soit son statut.",
     "inverse": false
    },
    {
     "id": "brahma-7",
     "texte": "Les questions sans réponse simple vous agacent : vous préférez les certitudes claires.",
     "inverse": true
    }
   ]
  },
  {
   "id": "arsha",
   "nom": "Ârsha",
   "titre": "le Sage",
   "guna": "sattva",
   "motCle": "drashtâ : le voyant",
   "description": [
    "Vous observez avant de parler et vous captez ce que personne n'a dit.",
    "Vos mots ont du poids, parce que vous ne parlez pas pour rien.",
    "Vous vous ressourcez dans le silence, l'étude et la concentration.",
    "Ce que vous apprenez se dépose en vous et mûrit (dhârana, la rétention).",
    "Votre force : transmettre ce que vous savez vraiment, par votre seule présence."
   ],
   "items": [
    {
     "id": "arsha-1",
     "texte": "Vous captez les non-dits dans une conversation.",
     "inverse": false
    },
    {
     "id": "arsha-2",
     "texte": "Ce que vous apprenez vraiment se dépose en vous et y reste longtemps.",
     "inverse": false
    },
    {
     "id": "arsha-3",
     "texte": "Les grandes questions — sur la vie, le sens, l'existence — vous habitent naturellement.",
     "inverse": false
    },
    {
     "id": "arsha-4",
     "texte": "Vous transmettez quelque chose aux autres sans forcément chercher à le faire.",
     "inverse": false
    },
    {
     "id": "arsha-5",
     "texte": "Vous ne parlez pas pour rien : vous pesez vos mots avant de les dire.",
     "inverse": false
    },
    {
     "id": "arsha-6",
     "texte": "Vous vivez selon vos convictions, même quand c'est inconfortable.",
     "inverse": false
    },
    {
     "id": "arsha-7",
     "texte": "Vous vous ressourcez surtout dans l'agitation et la compagnie.",
     "inverse": true
    }
   ]
  },
  {
   "id": "indra",
   "nom": "Indra",
   "titre": "le Souverain",
   "guna": "sattva",
   "motCle": "shûra : le courageux",
   "description": [
    "Vous guidez naturellement : dans une crise, c'est vers vous qu'on se tourne.",
    "Votre courage vient du cœur, et il sert plus qu'il ne s'affirme.",
    "Vous vous ressourcez dans l'engagement : défendre, relever un défi, mener un projet à terme.",
    "Vous voyez loin et vous pensez aux conséquences.",
    "Votre force : protéger, puis fêter la victoire avec vos alliés."
   ],
   "items": [
    {
     "id": "indra-1",
     "texte": "Vous vous sentez dans votre élément quand vous devez prendre une décision importante.",
     "inverse": false
    },
    {
     "id": "indra-2",
     "texte": "Les autres se tournent naturellement vers vous dans les moments de crise.",
     "inverse": false
    },
    {
     "id": "indra-3",
     "texte": "Vous vous levez spontanément pour défendre quelqu'un qui ne peut pas se défendre.",
     "inverse": false
    },
    {
     "id": "indra-4",
     "texte": "Vous préférez suivre que diriger — les responsabilités vous pèsent.",
     "inverse": true
    },
    {
     "id": "indra-5",
     "texte": "Il vous est difficile de laisser quelqu'un d'autre prendre les rênes — même quand vous savez que vous devriez.",
     "inverse": false
    },
    {
     "id": "indra-6",
     "texte": "Votre présence change l'énergie d'un groupe.",
     "inverse": false
    },
    {
     "id": "indra-7",
     "texte": "Vous pensez naturellement aux conséquences à long terme.",
     "inverse": false
    }
   ]
  },
  {
   "id": "yama",
   "nom": "Yama",
   "titre": "le Passeur",
   "guna": "sattva",
   "motCle": "Dharmarâja : le roi de l'ordre juste",
   "description": [
    "Vous avez rencontré tôt la fin des choses, et cela vous a ancré plutôt que brisé.",
    "Vous savez que chaque acte a ses conséquences et chaque histoire sa fin.",
    "Dans les moments graves, vous tenez quand les autres perdent pied.",
    "Votre éthique ne négocie pas, au risque parfois de la rigidité.",
    "Votre force : le silence et la simplicité, qui vous montrent ce qui compte."
   ],
   "items": [
    {
     "id": "yama-1",
     "texte": "Dans un moment grave (un deuil, une crise), vous restez solide quand les autres perdent pied.",
     "inverse": false
    },
    {
     "id": "yama-2",
     "texte": "Vous nommez ce que vous voyez, même quand ça dérange.",
     "inverse": false
    },
    {
     "id": "yama-3",
     "texte": "Vous avez du mal à laisser passer une injustice.",
     "inverse": false
    },
    {
     "id": "yama-4",
     "texte": "Votre sens de la justice peut parfois vous rendre inflexible là où un peu de souplesse serait plus juste.",
     "inverse": false
    },
    {
     "id": "yama-5",
     "texte": "Vous préférez ne pas penser à la mort ni à la fin des choses.",
     "inverse": true
    },
    {
     "id": "yama-6",
     "texte": "Vous ressentez un besoin profond que les actes aient des conséquences — que rien ne se passe impunément.",
     "inverse": false
    },
    {
     "id": "yama-7",
     "texte": "Savoir que tout a une fin vous aide à voir ce qui compte vraiment.",
     "inverse": false
    }
   ]
  },
  {
   "id": "varuna",
   "nom": "Varuna",
   "titre": "le Mystérieux",
   "guna": "sattva",
   "motCle": "rita : l'ordre cosmique",
   "description": [
    "Vous vivez la vie comme un mystère à habiter plutôt qu'un problème à résoudre.",
    "Vous voyez les germes de ce qui va arriver, bien avant les autres.",
    "Vous sentez le moment juste pour agir, en tirant des fils invisibles.",
    "En surface ça s'agite, au fond rien ne bouge : c'est votre force tranquille (dhîra).",
    "Votre force : l'eau, la clarté, et le besoin de vous délier de ce qui pèse."
   ],
   "items": [
    {
     "id": "varuna-1",
     "texte": "Vous ressentez les choses avant de les comprendre.",
     "inverse": false
    },
    {
     "id": "varuna-2",
     "texte": "Vous sentez souvent comment une situation va évoluer, bien avant que ça arrive.",
     "inverse": false
    },
    {
     "id": "varuna-3",
     "texte": "L'invisible, le caché, le non-dit vous intéresse autant que ce qui est apparent.",
     "inverse": false
    },
    {
     "id": "varuna-4",
     "texte": "Vous sentez le bon moment pour agir : ni trop tôt, ni trop tard.",
     "inverse": false
    },
    {
     "id": "varuna-5",
     "texte": "Vous faites confiance aux faits et aux preuves concrètes plutôt qu'à vos impressions.",
     "inverse": true
    },
    {
     "id": "varuna-6",
     "texte": "Être près de l'eau (mer, rivière, bain) vous ressource profondément.",
     "inverse": false
    },
    {
     "id": "varuna-7",
     "texte": "Vous ressentez parfois le besoin de vous purifier d'une période ou d'une relation.",
     "inverse": false
    }
   ]
  },
  {
   "id": "kubera",
   "nom": "Kubera",
   "titre": "le Gestionnaire",
   "guna": "sattva",
   "motCle": "Dhanapati : le maître des trésors",
   "description": [
    "Vous êtes bon vivant : pour vous, la vie est abondance, et elle se partage.",
    "Faire plaisir à vos proches vous met en joie.",
    "Vous savez gérer les ressources et saisir les bonnes occasions.",
    "Vous cherchez le juste usage : ni excès, ni privation.",
    "Votre force : donner, car c'est en donnant que l'abondance se renouvelle."
   ],
   "items": [
    {
     "id": "kubera-1",
     "texte": "Vous savez instinctivement comment organiser les ressources — les vôtres et celles des autres.",
     "inverse": false
    },
    {
     "id": "kubera-2",
     "texte": "Vous ressentez une satisfaction réelle quand ce que vous avez construit tient dans la durée.",
     "inverse": false
    },
    {
     "id": "kubera-3",
     "texte": "Faire plaisir à vos proches (un repas, un cadeau, un bon moment) vous met en joie.",
     "inverse": false
    },
    {
     "id": "kubera-4",
     "texte": "Vous savez profiter des bonnes choses de la vie sans culpabilité.",
     "inverse": false
    },
    {
     "id": "kubera-5",
     "texte": "Vous avez le sens des bonnes occasions et vous savez les saisir.",
     "inverse": false
    },
    {
     "id": "kubera-6",
     "texte": "Vous vivez dans l'instant sans trop vous soucier de ce qui est stable ou construit.",
     "inverse": true
    },
    {
     "id": "kubera-7",
     "texte": "Même quand vous avez peu, vous trouvez quelque chose à donner.",
     "inverse": false
    }
   ]
  },
  {
   "id": "gandharva",
   "nom": "Gandharva",
   "titre": "l'Esthète",
   "guna": "sattva",
   "motCle": "anasûyaka : sans jalousie",
   "description": [
    "La beauté est pour vous une nécessité vitale, pas un simple goût.",
    "Une couleur, une musique, un parfum peuvent vous transporter.",
    "La musique, la danse, la poésie et les récits sont vos façons d'être au monde.",
    "Vous aimez intensément, sans vouloir posséder.",
    "Votre force : créer, et garder vivante l'harmonie autour de vous."
   ],
   "items": [
    {
     "id": "gandharva-1",
     "texte": "La beauté — dans l'art, la nature, les gens — vous touche physiquement.",
     "inverse": false
    },
    {
     "id": "gandharva-2",
     "texte": "Les mythes, les contes et les poèmes vous parlent plus que les explications.",
     "inverse": false
    },
    {
     "id": "gandharva-3",
     "texte": "Vous percevez vite ce qui est beau dans une situation ou une personne.",
     "inverse": false
    },
    {
     "id": "gandharva-4",
     "texte": "La musique, les arts, la poésie font partie de votre façon d'être au monde.",
     "inverse": false
    },
    {
     "id": "gandharva-5",
     "texte": "Vous souffrez physiquement dans des environnements laids, bruyants ou chaotiques.",
     "inverse": false
    },
    {
     "id": "gandharva-6",
     "texte": "L'esthétique ne vous importe guère — vous vous adaptez à n'importe quel environnement sans y prêter attention.",
     "inverse": true
    },
    {
     "id": "gandharva-7",
     "texte": "Vous pouvez aimer intensément (des gens, des lieux, des idées) sans vouloir posséder.",
     "inverse": false
    }
   ]
  },
  {
   "id": "asura",
   "nom": "Asura",
   "titre": "le Tyran",
   "guna": "rajas",
   "motCle": "âtma-pûjaka : celui qui se rend un culte",
   "description": [
    "Au fond, une conviction ancienne : vous n'avez pas reçu ce qui vous revenait.",
    "Alors vous avez décidé de prendre votre place, et c'est une vraie force.",
    "Mais vous avez aussi développé une vigilance permanente, avec plusieurs coups d'avance.",
    "Voir quelqu'un briller peut vous blesser (asûyaka).",
    "Votre chemin : mettre votre force au service de plus grand que vous."
   ],
   "items": [
    {
     "id": "asura-1",
     "texte": "Quand vous vous fixez un objectif, vous allez jusqu'au bout — quoi qu'il en coûte.",
     "inverse": false
    },
    {
     "id": "asura-2",
     "texte": "Vous souffrez quand quelqu'un brille là où vous voudriez briller.",
     "inverse": false
    },
    {
     "id": "asura-3",
     "texte": "Vous savez vous arrêter quand un objectif n'en vaut plus la peine — vous lâchez sans difficulté.",
     "inverse": true
    },
    {
     "id": "asura-4",
     "texte": "La médiocrité autour de vous vous pèse et vous pousse à agir.",
     "inverse": false
    },
    {
     "id": "asura-5",
     "texte": "Dans une relation ou une négociation, vous avez souvent plusieurs coups d'avance.",
     "inverse": false
    },
    {
     "id": "asura-6",
     "texte": "La défaite vous est insupportable.",
     "inverse": false
    },
    {
     "id": "asura-7",
     "texte": "Vous avez le sentiment de ne pas avoir reçu la place qui vous revenait.",
     "inverse": false
    }
   ]
  },
  {
   "id": "rakshasa",
   "nom": "Râkshasa",
   "titre": "le Prédateur",
   "guna": "rajas",
   "motCle": "anubandha-kopa : la colère qui reste attachée",
   "description": [
    "Vous portez une intensité brute : colère, désir ou faim arrivent d'un coup, comme une vague.",
    "Cette force protège farouchement les vôtres et votre territoire.",
    "Mais elle laisse parfois des traces, puis de la honte.",
    "Votre colère peut rester accrochée longtemps après l'incident.",
    "Votre chemin : dhriti, la tenue, porter votre intensité sans qu'elle vous emporte."
   ],
   "items": [
    {
     "id": "rakshasa-1",
     "texte": "Quand on touche à ce qui vous appartient — votre territoire, vos proches, votre place — vous réagissez fortement.",
     "inverse": false
    },
    {
     "id": "rakshasa-2",
     "texte": "Vous oubliez facilement les conflits — une fois l'orage passé, vous n'y repensez plus.",
     "inverse": true
    },
    {
     "id": "rakshasa-3",
     "texte": "Quand une émotion vous traverse (colère, désir, faim), elle prend toute la place d'un coup.",
     "inverse": false
    },
    {
     "id": "rakshasa-4",
     "texte": "Votre colère peut rester accrochée longtemps après l'incident.",
     "inverse": false
    },
    {
     "id": "rakshasa-5",
     "texte": "Vous alternez entre de grosses périodes d'effort et de gros besoins de sommeil.",
     "inverse": false
    },
    {
     "id": "rakshasa-6",
     "texte": "Après un emportement, il vous arrive d'avoir honte de ce que vous avez dit ou fait.",
     "inverse": false
    },
    {
     "id": "rakshasa-7",
     "texte": "Vous protégez férocement ceux qui font partie de votre monde.",
     "inverse": false
    }
   ]
  },
  {
   "id": "pishacha",
   "nom": "Pishâcha",
   "titre": "le Vampire",
   "guna": "rajas",
   "motCle": "vikrta : dévié, pas mauvais",
   "description": [
    "Vous portez un monde intérieur caché : des pensées, des envies que vous jugez inavouables.",
    "Le vrai poids n'est pas ce monde, mais la condamnation qui l'entoure : la honte d'être « pas bien ».",
    "Vos frontières peuvent s'effacer : vous absorbez les émotions des autres, vous vous y perdez parfois.",
    "Charaka parle de vikrta : dévié, pas mauvais par nature.",
    "Votre chemin : regarder cette part de vous sans vous condamner."
   ],
   "items": [
    {
     "id": "pishacha-1",
     "texte": "Vous avez un monde intérieur (pensées, envies) que vous ne montrez à personne.",
     "inverse": false
    },
    {
     "id": "pishacha-2",
     "texte": "Vous avez parfois l'impression d'absorber les émotions des autres sans le vouloir.",
     "inverse": false
    },
    {
     "id": "pishacha-3",
     "texte": "Il vous arrive de vous accrocher à des situations ou des personnes qui ne vous font pas de bien.",
     "inverse": false
    },
    {
     "id": "pishacha-4",
     "texte": "Vous savez clairement où vous finissez et où les autres commencent — leurs émotions ne vous envahissent pas.",
     "inverse": true
    },
    {
     "id": "pishacha-5",
     "texte": "Vous pouvez vous perdre dans des obsessions — une pensée, une personne, une situation — qui tournent en boucle.",
     "inverse": false
    },
    {
     "id": "pishacha-6",
     "texte": "Vous avez traversé des périodes où vous ne saviez plus très bien qui vous étiez — où vos contours s'effaçaient.",
     "inverse": false
    },
    {
     "id": "pishacha-7",
     "texte": "Vous avez une attirance pour ce qui est caché, tabou, ou que les autres préfèrent ne pas regarder.",
     "inverse": false
    }
   ]
  },
  {
   "id": "sarpa",
   "nom": "Sarpa",
   "titre": "le Serpent",
   "guna": "rajas",
   "motCle": "kruddha-shûra : courageux dans la colère",
   "description": [
    "Vous savez tenir les liens et vous rendre indispensable.",
    "Vous vous adaptez, parfois au point de perdre le fil de vous-même.",
    "Vous encaissez en silence, puis tout sort d'un coup, avec précision.",
    "Vous osez dans la colère et vous vous effacez dans le calme.",
    "Votre chemin : dire les choses au fil de l'eau, avant que le venin ne s'accumule."
   ],
   "items": [
    {
     "id": "sarpa-1",
     "texte": "Vous avez besoin de vous sentir utile, voire indispensable, pour vous sentir à votre place.",
     "inverse": false
    },
    {
     "id": "sarpa-2",
     "texte": "Quand quelque chose vous dérange, vous le dites tout de suite, simplement.",
     "inverse": true
    },
    {
     "id": "sarpa-3",
     "texte": "Vous osez beaucoup plus quand vous êtes en colère que quand vous êtes calme.",
     "inverse": false
    },
    {
     "id": "sarpa-4",
     "texte": "Quand ça sort enfin, vos mots touchent exactement là où ça fait mal.",
     "inverse": false
    },
    {
     "id": "sarpa-5",
     "texte": "Vous encaissez longtemps en silence, puis tout sort d'un coup.",
     "inverse": false
    },
    {
     "id": "sarpa-6",
     "texte": "Vous vous adaptez tant aux autres que vous perdez parfois le fil de ce que vous voulez, vous.",
     "inverse": false
    },
    {
     "id": "sarpa-7",
     "texte": "Peu de gens vous connaissent vraiment, même si vous semblez très accessible.",
     "inverse": false
    }
   ]
  },
  {
   "id": "preta",
   "nom": "Preta",
   "titre": "le Fantôme",
   "guna": "rajas",
   "motCle": "preta → pitri : l'errant qui devient ancêtre apaisé",
   "description": [
    "Il y a des moments où tout perd sa densité, et vous avec.",
    "Vous êtes là sans vraiment l'être, entre deux mondes.",
    "Une faim vous traverse sans savoir ce qui la comblerait.",
    "Souvent, des deuils anciens n'ont pas pu se faire.",
    "Votre chemin : fermer les cycles inachevés pour revenir vers le vivant."
   ],
   "items": [
    {
     "id": "preta-1",
     "texte": "Vous revenez souvent sur le passé — des regrets, des situations non résolues vous habitent.",
     "inverse": false
    },
    {
     "id": "preta-2",
     "texte": "Vous avez parfois l'impression d'être là sans vraiment l'être — entre deux mondes.",
     "inverse": false
    },
    {
     "id": "preta-3",
     "texte": "Vous êtes naturellement tourné vers l'avenir — le passé ne vous retient pas longtemps.",
     "inverse": true
    },
    {
     "id": "preta-4",
     "texte": "Vous ressentez une faim (de contact, de sensations, de nourriture) sans savoir ce qui vous comblerait.",
     "inverse": false
    },
    {
     "id": "preta-5",
     "texte": "Vous avez parfois l'impression d'errer — de ne pas vraiment savoir où est votre place.",
     "inverse": false
    },
    {
     "id": "preta-6",
     "texte": "Vous portez des deuils anciens que vous n'avez jamais vraiment faits.",
     "inverse": false
    },
    {
     "id": "preta-7",
     "texte": "Il y a des périodes où votre énergie vitale semble s'être retirée.",
     "inverse": false
    }
   ]
  },
  {
   "id": "shakuna",
   "nom": "Shakuna",
   "titre": "la Harpie",
   "guna": "rajas",
   "motCle": "anavasthita : l'instable",
   "description": [
    "Votre sensibilité est réelle : vous captez une pièce avant que quiconque ait parlé.",
    "Autour d'elle s'est construit un théâtre vivant et séduisant.",
    "L'invisibilité vous est insupportable, et le calme vous inquiète.",
    "Vos émotions changent vite et peuvent dérouter.",
    "Votre chemin : distinguer la scène des coulisses."
   ],
   "items": [
    {
     "id": "shakuna-1",
     "texte": "Vous savez capter l'attention dès que vous entrez dans une pièce.",
     "inverse": false
    },
    {
     "id": "shakuna-2",
     "texte": "Vous avez parfois l'impression que personne ne mesure vraiment l'intensité de ce que vous vivez.",
     "inverse": false
    },
    {
     "id": "shakuna-3",
     "texte": "La séduction est votre façon naturelle d'entrer en relation.",
     "inverse": false
    },
    {
     "id": "shakuna-4",
     "texte": "Le calme et la lenteur vous mettent vite mal à l'aise.",
     "inverse": false
    },
    {
     "id": "shakuna-5",
     "texte": "Quand personne ne vous remarque, quelque chose en vous s'emballe.",
     "inverse": false
    },
    {
     "id": "shakuna-6",
     "texte": "Les autres vous décrivent comme une personne posée et stable.",
     "inverse": true
    },
    {
     "id": "shakuna-7",
     "texte": "Vous passez d'une émotion à l'autre si vite que cela déroute les autres.",
     "inverse": false
    }
   ]
  },
  {
   "id": "pashava",
   "nom": "Pâshava",
   "titre": "l'Animal",
   "guna": "tamas",
   "motCle": "pashu : l'animal en nous",
   "description": [
    "Sous la pression, votre réflexe est de redescendre aux besoins de base.",
    "Manger, dormir, chercher du réconfort ou des plaisirs des sens.",
    "Ce n'est pas une faute : c'est une intelligence très ancienne de survie.",
    "Le problème vient quand ce réflexe remplace le regard sur ce qui se passe.",
    "Pour en sortir : vous appuyer sur votre ressource sattvique."
   ],
   "items": [
    {
     "id": "pashava-1",
     "texte": "Sous le stress, vous revenez aux besoins de base : manger, dormir, vous reposer.",
     "inverse": false
    },
    {
     "id": "pashava-2",
     "texte": "Quand ça va mal, les plaisirs des sens (manger, acheter, écrans) vous apaisent plus que la réflexion.",
     "inverse": false
    },
    {
     "id": "pashava-3",
     "texte": "Quand ça déborde, votre corps prend le dessus sur votre pensée.",
     "inverse": false
    },
    {
     "id": "pashava-4",
     "texte": "Quand tout devient trop, vous cherchez le sommeil comme une parenthèse.",
     "inverse": false
    },
    {
     "id": "pashava-5",
     "texte": "Dans les périodes difficiles, vous mangez au-delà de votre faim.",
     "inverse": false
    },
    {
     "id": "pashava-6",
     "texte": "Sous pression, votre réflexion garde le dessus sur vos besoins immédiats.",
     "inverse": true
    },
    {
     "id": "pashava-7",
     "texte": "Dans les moments de stress, votre besoin d'affection et de contact augmente.",
     "inverse": false
    }
   ]
  },
  {
   "id": "matsya",
   "nom": "Matsya",
   "titre": "le Poisson",
   "guna": "tamas",
   "motCle": "matsya : le poisson qui esquive",
   "description": [
    "Votre réflexe face à la menace est la fuite, comme un poisson qui esquive l'hameçon.",
    "Il commence souvent par la discrétion, une stratégie d'effacement.",
    "Vous évitez les confrontations et repérez la sortie très tôt.",
    "Briller peut vous faire aussi peur que l'agression.",
    "Pour en sortir : rester en face un peu plus longtemps, avec l'appui de votre ressource."
   ],
   "items": [
    {
     "id": "matsya-1",
     "texte": "Face au danger ou au conflit, votre premier réflexe est de vous éloigner.",
     "inverse": false
    },
    {
     "id": "matsya-2",
     "texte": "Vous tenez vos positions même sous pression.",
     "inverse": true
    },
    {
     "id": "matsya-3",
     "texte": "Vous avez du mal à tenir une position quand quelqu'un insiste.",
     "inverse": false
    },
    {
     "id": "matsya-4",
     "texte": "Dans un groupe, vous cherchez à ne pas attirer l'attention.",
     "inverse": false
    },
    {
     "id": "matsya-5",
     "texte": "Dans une situation tendue, vous repérez la sortie avant même qu'il y ait un vrai danger.",
     "inverse": false
    },
    {
     "id": "matsya-6",
     "texte": "Face à un problème, vous espérez qu'en vous éclipsant un moment, on finira par oublier.",
     "inverse": false
    },
    {
     "id": "matsya-7",
     "texte": "Vous montrer pleinement, briller devant les autres, vous fait un peu peur.",
     "inverse": false
    }
   ]
  },
  {
   "id": "vanaspatya",
   "nom": "Vânaspatya",
   "titre": "l'Arbre",
   "guna": "tamas",
   "motCle": "vanaspati : le seigneur de la forêt",
   "description": [
    "Face au changement, votre réflexe est de ne pas bouger, comme un arbre dans la tempête.",
    "Le connu, même bancal, vous rassure plus que l'inconnu.",
    "Cette stabilité est précieuse, mais elle a un prix : les occasions qui passent.",
    "Face au regret, vous attendez que ça passe.",
    "Pour en sortir : agir quand il le faut, sans vous agiter."
   ],
   "items": [
    {
     "id": "vanaspatya-1",
     "texte": "Quand on vous challenge, votre premier réflexe est de ne pas bouger.",
     "inverse": false
    },
    {
     "id": "vanaspatya-2",
     "texte": "Vous préférez une situation connue, même bancale, à un changement incertain.",
     "inverse": false
    },
    {
     "id": "vanaspatya-3",
     "texte": "Vous vous adaptez vite aux changements — une nouvelle situation ne vous déstabilise pas longtemps.",
     "inverse": true
    },
    {
     "id": "vanaspatya-4",
     "texte": "Face à un regret, votre stratégie est d'attendre que ça passe.",
     "inverse": false
    },
    {
     "id": "vanaspatya-5",
     "texte": "Vous pouvez rester dans une situation qui ne vous convient plus pendant des années — par inertie plus que par choix.",
     "inverse": false
    },
    {
     "id": "vanaspatya-6",
     "texte": "Les changements brutaux vous déstabilisent profondément — vous avez besoin que les choses évoluent lentement.",
     "inverse": false
    },
    {
     "id": "vanaspatya-7",
     "texte": "Quand on vous demande de vous remettre en question, vous campez sur vos positions.",
     "inverse": false
    }
   ]
  }
 ]
} as const;

// Afficher les titres français (« le Tyran », « le Vampire »…) à côté des noms sanskrits.
export const afficherTitres = true;

export const gunas = {
  sattva: { nom: 'Sattva', image: 'le mental équilibré', role: 'Vos forces naturelles' },
  rajas: { nom: 'Rajas', image: 'le mental en mouvement', role: 'Votre chemin de croissance' },
  tamas: { nom: 'Tamas', image: 'le mental au repos', role: 'Vos freins' },
} as const;

export const mentionManas =
  'Questionnaire inspiré de la formation Manas Prakriti, proposée par Morgane Vasoni, praticienne en ayurvéda, spécialisée en psychologie ayurvédique (bhûtavidyâ).';
export const avertissementManas =
  'Cet outil de connaissance de soi ne remplace pas un accompagnement médical ou thérapeutique.';
