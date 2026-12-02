// Parcours Manas Prakriti en trois semaines : une semaine par archétype, une pratique par jour.
// Source : fichier parcours.html déposé le 2 décembre 2026, passé au vouvoiement.
// Les noms et titres viennent de manas-prakriti.ts. Pour chaque archétype :
// img (une image), appui (forces seulement), desc (portrait), obs (consigne + 3 questions),
// souffle (respiration : titre, durée, étapes, précautions éventuelles), journal, geste, bilan,
// care (avertissement doux sur les jours d'observation et de journal).

export type ArchetypeParcours = {
  mot: string;
  img: string;
  appui?: string;
  desc: string[];
  obs: string[];
  souffle: { t: string; d: string; s: string[]; p?: string };
  journal: string[];
  geste: string;
  bilan: string;
  care?: boolean;
};

export const mentionParcours =
  'Parcours inspiré de la formation Manas Prakriti, proposée par Morgane Vasoni, praticienne en ayurvéda, spécialisée en psychologie ayurvédique (bhûtavidyâ).';
export const avertissementParcours =
  "Ce parcours est un outil de connaissance de soi. Il ne remplace pas un accompagnement médical ou thérapeutique. Si un exercice réveille quelque chose de trop lourd, arrêtez-vous et parlez-en à un professionnel. En cas d'urgence, appelez le 15.";

export const parcours: Record<string, ArchetypeParcours> = {
  brahma: {
    mot: 'prajâpati, le père de tous les êtres',
    img: "Le regard d'en haut, qui voit les liens entre les choses.",
    appui: 'prendre de la hauteur et chercher à comprendre, sans juger',
    desc: [
      'Vous habitez le monde par la compréhension : vous voyez la structure sous les choses, les causes, les liens.',
      "Votre intelligence n'est pas froide, elle crée : une connexion nouvelle vous met en joie.",
      'Vous aimez les textes à plusieurs niveaux de sens et les questions sans réponse simple.',
      'Vous regardez les êtres avec équanimité, sans hiérarchie de statut.',
      'Votre force : prendre de la hauteur pour retrouver la perspective.',
    ],
    obs: [
      "Repérez aujourd'hui le moment où une idée s'allume, même petite. Si rien ne vient, prenez un moment passé.",
      "Qu'est-ce qui a précédé : lire, marcher, écrire, contempler ?",
      "Qu'ai-je senti dans le corps à ce moment-là : légèreté, chaleur, quelque chose qui monte vers la tête ?",
      'Comment je me sens après, comparé à avant ?',
    ],
    souffle: {
      t: 'Le souffle qui monte',
      d: '5 à 10 minutes, assis, dos droit, yeux mi-clos.',
      s: [
        'Observez votre souffle sans le modifier. Est-il ample ou retenu ?',
        "À chaque inspiration, laissez l'attention monter doucement vers le sommet du crâne, sans effort.",
        "À chaque expiration, laissez la pensée s'éclaircir, comme si le trouble s'en allait.",
        'Posez votre attention sur le sommet de la tête. Puis laissez venir une vraie question, ouverte, qui vous intéresse. Ne cherchez pas la réponse : attendez ce qui vient.',
      ],
    },
    journal: [
      'Quelle question me passionne en ce moment, sans réponse simple ?',
      "Où ai-je pris de la hauteur récemment, et qu'est-ce que ça a changé ?",
      "Quand ma pensée devient-elle un refuge pour ne pas ressentir ? (Dans le mythe, une tête de Brahmâ est tranchée : c'est l'orgueil de croire que l'intelligence peut tout résoudre.)",
    ],
    geste:
      "Expliquez à quelqu'un, simplement, une idée qui vous tient à cœur. Ou reliez deux choses que personne n'avait reliées autour de vous, et notez-le.",
    bilan: 'Cette semaine, les questions ont-elles été pour moi une joie ou une inquiétude ?',
  },
  arsha: {
    mot: 'drashtâ, le voyant',
    img: 'Le voyant qui écoute avant de parler.',
    appui: 'faire silence et revenir à ce que vous savez vraiment',
    desc: [
      "Vous observez avant de parler et vous captez ce que personne n'a dit.",
      'Vos mots ont du poids, parce que vous ne parlez pas pour rien.',
      "Vous vous ressourcez dans le silence, l'étude et la concentration.",
      'Ce que vous apprenez se dépose en vous et mûrit.',
      'Votre force : transmettre ce que vous savez vraiment, par votre seule présence.',
    ],
    obs: [
      'Prenez dix minutes au calme et répondez sans vous censurer.',
      "Qu'est-ce que je sais vraiment ? Pas ce que j'ai lu : ce qui s'est déposé en moi et que je pourrais transmettre les mains vides. Une seule chose.",
      'À qui, autour de moi, cela manquerait-il ? Une personne réelle.',
      'Quel serait le premier geste de transmission : une phrase, une conversation ?',
    ],
    souffle: {
      t: 'La respiration alternée, version douce',
      d: '5 à 10 minutes, assis, dos droit, épaules détendues.',
      s: [
        "Main droite devant le visage : le pouce ferme la narine droite, l'annulaire la narine gauche.",
        'Inspirez par la gauche en comptant 4. Expirez par la droite en comptant 8.',
        "Inspirez par la droite en comptant 4. Expirez par la gauche en comptant 8. C'est un cycle.",
        'Faites 5 à 10 cycles, puis posez les mains sur les genoux, paumes vers le ciel. Ne cherchez rien : recevez.',
      ],
      p: 'Estomac vide de préférence. En cas de vertige, revenez à un souffle naturel. La version avec rétention se pratique accompagné.',
    },
    journal: [
      "Quel savoir je porte et n'ai pas encore transmis ? Qu'est-ce qui m'en empêche ?",
      'Quand ai-je parlé pour combler un silence ?',
      'Où est mon temps de silence dans la semaine ? Est-il protégé ?',
    ],
    geste:
      "Offrez à quelqu'un un moment d'écoute complète : ne parlez que lorsque l'autre a fini. Puis dites une seule phrase vraie.",
    bilan: 'Ai-je transmis quelque chose cette semaine, même tout petit ?',
  },
  indra: {
    mot: 'shûra, le courageux',
    img: 'Le cœur courageux qui protège et fête avec les siens.',
    appui: 'nommer le combat qui compte vraiment et faire le premier pas',
    desc: [
      "Vous guidez naturellement : dans une crise, c'est vers vous qu'on se tourne.",
      "Votre courage vient du cœur, et il sert plus qu'il ne s'affirme.",
      "Vous vous ressourcez dans l'engagement : défendre, relever un défi, mener un projet à terme.",
      'Vous voyez loin et vous pensez aux conséquences.',
      'Votre force : protéger, puis fêter la victoire avec vos alliés.',
    ],
    obs: [
      'Prenez dix minutes et répondez sans vous censurer.',
      "Quel est le combat qui m'appelle en ce moment ? Une injustice, quelqu'un à défendre, un projet, une faiblesse à affronter. Soyez concret.",
      "Qu'est-ce qui m'empêche de m'y engager : fatigue, peur, doute sur ma légitimité ?",
      "Quel serait le premier geste, faisable aujourd'hui ?",
    ],
    souffle: {
      t: 'Le soufflet de forge, version douce',
      d: '5 minutes, assis, dos droit.',
      s: [
        "Trois respirations lentes et profondes. Sentez l'axe de votre colonne, entre terre et ciel.",
        "Inspirez par le nez, puis expirez un peu plus vivement par le nez : le ventre rentre, comme un coup de soufflet. L'inspiration revient seule.",
        'Gardez un rythme lent, environ une expiration par seconde, pendant 10 à 15 respirations. Puis respirez normalement.',
        "Faites 2 ou 3 séries. Observez la chaleur et la clarté qui s'installent. Ce n'est pas une relaxation, c'est une mise en route.",
      ],
      p: "À éviter en cas de grossesse, d'hypertension, de problème cardiaque ou d'épilepsie. Estomac vide. En cas de vertige, arrêtez et respirez normalement.",
    },
    journal: [
      'Pour qui, ou pour quoi, est-ce que je me bats ?',
      "Mon courage sert-il, ou cherche-t-il à s'affirmer ?",
      "Quand ai-je fêté une victoire avec ceux qui m'ont aidé pour la dernière fois ?",
    ],
    geste: 'Faites le premier pas concret du combat nommé au jour 2. Puis remerciez un allié, de vive voix.',
    bilan: "Ai-je agi pour protéger, sans m'épuiser ?",
  },
  yama: {
    mot: "Dharmarâja, le roi de l'ordre juste",
    img: 'Le passeur qui tient debout dans les moments graves.',
    appui: "revenir à l'essentiel, simplement, dans le silence",
    desc: [
      'Vous avez rencontré tôt la fin des choses, et cela vous a ancré plutôt que brisé.',
      'Vous savez que chaque acte a ses conséquences et chaque histoire sa fin.',
      'Dans les moments graves, vous tenez quand les autres perdent pied.',
      'Votre éthique ne négocie pas, au risque parfois de la rigidité.',
      'Votre force : le silence et la simplicité, qui vous montrent ce qui compte.',
    ],
    obs: [
      'Prenez dix minutes au calme et répondez sans vous censurer.',
      "Qu'ai-je traversé, et qu'est-ce que cela m'a appris sur la vie ? Une chose que je sais maintenant avec certitude.",
      "Qui, autour de moi, traverse quelque chose que je connais de l'intérieur ?",
      'Quel chemin ai-je ouvert, sans le reconnaître comme tel ?',
    ],
    souffle: {
      t: 'La respiration du passage',
      d: '5 à 10 minutes, assis, dos droit.',
      s: [
        "Respiration alternée douce : le pouce ferme la narine droite, l'annulaire la gauche.",
        "Inspirez par la gauche en comptant 4 : j'accueille ce qui est.",
        'Marquez une courte pause naturelle : le silence entre deux souffles. Puis expirez par la droite en comptant 8 : je laisse partir ce qui doit partir.',
        "Recommencez de l'autre côté. 5 à 10 cycles, puis restez un moment immobile, exactement là où vous êtes.",
      ],
      p: 'Estomac vide de préférence. En cas de vertige, revenez à un souffle naturel.',
    },
    journal: [
      "Quand je simplifie tout, qu'est-ce qui compte vraiment pour moi ?",
      'Où ma droiture devient-elle rigidité ?',
      "Qu'est-ce qui doit finir dans ma vie pour que quelque chose commence ?",
    ],
    geste:
      "Simplifiez une chose : un tiroir, un agenda, un engagement. Ou soyez simplement là auprès de quelqu'un qui traverse un moment difficile, sans chercher à réparer.",
    bilan: 'Ai-je su laisser partir quelque chose cette semaine ?',
  },
  varuna: {
    mot: 'dhîra, la force tranquille',
    img: "L'eau profonde, calme sous les vagues.",
    appui: "descendre dans votre profondeur calme, sous l'agitation de surface",
    desc: [
      "Vous vivez la vie comme un mystère à habiter plutôt qu'un problème à résoudre.",
      'Vous voyez les germes de ce qui va arriver, bien avant les autres.',
      'Vous sentez le moment juste pour agir, en tirant des fils invisibles.',
      "En surface ça s'agite, au fond rien ne bouge : c'est votre force tranquille.",
      "Votre force : l'eau, la clarté, et le besoin de vous délier de ce qui pèse.",
    ],
    obs: [
      'Regardez votre situation actuelle comme on regarde le ciel avant la pluie : une lecture, pas une analyse.',
      "Qu'est-ce que ma situation produit naturellement, si je ne fais rien ?",
      "Dans quelle saison intérieure suis-je ? Est-ce que j'agis en accord avec elle, ou est-ce que je force comme en été alors que c'est l'hiver ?",
      "Quel fil est-ce que je vois, que je n'ai pas encore tiré ?",
    ],
    souffle: {
      t: "Le souffle de l'océan",
      d: '10 minutes, assis, mains sur les genoux, yeux fermés.',
      s: [
        "Resserrez légèrement l'arrière de la gorge, comme pour embuer un miroir, mais bouche fermée. Le souffle fait un son de vague.",
        'Inspirez par le nez en comptant 5, avec ce son régulier.',
        'Expirez par le nez en comptant 6 ou 7, comme une vague qui se retire. Sans pause, flux et reflux.',
        "Après quelques cycles, laissez venir l'intention : « Je descends dans ma propre profondeur. Ce que je cherche est déjà là. »",
      ],
      p: "Si le son ne vient pas, expirez d'abord bouche ouverte en faisant « ha », puis retrouvez la même sensation bouche fermée.",
    },
    journal: [
      'De quoi aurais-je besoin de me délier, de ce qui pèse ?',
      'Quels germes est-ce que je vois venir dans ma vie ?',
      "Où ai-je forcé alors que le moment n'était pas mûr ?",
    ],
    geste:
      "Passez un moment près de l'eau, une rivière, un bain, la pluie, et laissez partir une chose qui pèse. Ou tirez le fil repéré au jour 2.",
    bilan: 'Ai-je agi au bon moment, ni trop tôt ni trop tard ?',
  },
  kubera: {
    mot: 'Dhanapati, le maître des trésors',
    img: 'Le trésor qui circule et se renouvelle en se donnant.',
    appui: 'voir ce que vous avez déjà, et le partager',
    desc: [
      'Vous êtes bon vivant : pour vous, la vie est abondance, et elle se partage.',
      'Faire plaisir à vos proches vous met en joie.',
      'Vous savez gérer les ressources et saisir les bonnes occasions.',
      'Vous cherchez le juste usage : ni excès, ni privation.',
      "Votre force : donner, car c'est en donnant que l'abondance se renouvelle.",
    ],
    obs: [
      'Prenez dix minutes et répondez sans vous censurer.',
      "Qu'est-ce que j'ai déjà, que je n'ai pas vraiment reconnu comme une richesse ? Celle devant laquelle je passe tous les jours.",
      "Qu'ai-je accompli récemment sans le fêter ? Un petit accomplissement ordinaire suffit.",
      "Quel geste de générosité puis-je faire aujourd'hui ?",
    ],
    souffle: {
      t: "La respiration de l'abondance",
      d: '5 à 10 minutes, assis, mains sur les genoux, paumes vers le ciel.',
      s: [
        'Trois respirations naturelles. Imaginez une lumière dorée, douce, autour de vous.',
        "Inspirez en comptant 4 : « je reçois ». La lumière entre avec l'air.",
        'Gardez doucement le souffle en comptant 4 : ce qui est entré se dépose et devient vôtre.',
        'Expirez en comptant 4 : « je partage ». La lumière part vers ceux que vous aimez. Recevoir et donner ont le même poids.',
      ],
      p: 'Estomac vide de préférence. Ne forcez pas la rétention ; en cas de vertige, revenez à un souffle naturel.',
    },
    journal: [
      "Où suis-je dans le juste usage, et où dans l'excès ou la privation ?",
      "De quoi ai-je peur de manquer ?",
      'Quel plaisir partagé a fait ma joie cette semaine ?',
    ],
    geste: 'Offrez quelque chose, un repas, du temps, un objet, sans rien attendre en retour. Et fêtez un petit accomplissement.',
    bilan: 'Ai-je reçu et donné avec la même aisance ?',
  },
  gandharva: {
    mot: 'anasûyaka, sans jalousie',
    img: 'La musique qui relie les êtres.',
    appui: 'retrouver une beauté qui vous touche vraiment',
    desc: [
      'La beauté est pour vous une nécessité vitale, pas un simple goût.',
      'Une couleur, une musique, un parfum peuvent vous transporter.',
      "La musique, la danse, la poésie et les récits sont vos façons d'être au monde.",
      'Vous aimez intensément, sans vouloir posséder.',
      "Votre force : créer, et garder vivante l'harmonie autour de vous.",
    ],
    obs: [
      "Retrouvez le frisson premier, celui d'avant les mots.",
      'Quelle est la première beauté dont je me souviens ? Une couleur, un son, une odeur, une histoire. Je la décris avec tous mes sens.',
      "Qu'est-ce qui me donne encore ce frisson aujourd'hui ? Pas ce que je devrais aimer : ce qui me traverse.",
      'Quand ai-je senti que quelque chose passait à travers moi, plus grand que moi ?',
    ],
    souffle: {
      t: 'La respiration du cœur',
      d: '5 à 10 minutes, assis, dos droit.',
      s: [
        "Posez l'intention : « Je reçois ce qui est beau. Je le laisse résonner. Je le transmets. » Attention au centre de la poitrine.",
        'Respiration alternée douce : inspirez par la gauche en comptant 4, expirez par la droite en comptant 8.',
        'Inspirez par la droite en comptant 4, expirez par la gauche en comptant 8. Sentez chaque souffle vibrer dans la poitrine.',
        'Après 5 à 10 cycles, posez les deux mains sur le sternum. Sentez la chaleur, ce qui résonne encore.',
      ],
      p: 'Estomac vide de préférence. En cas de vertige, revenez à un souffle naturel.',
    },
    journal: [
      "Quelle beauté ai-je laissée s'éteindre sous le quotidien ?",
      "Est-ce que j'aime sans vouloir posséder ?",
      'À qui, ou à quoi, est-ce que je transmets ce qui me touche ?',
    ],
    geste: 'Créez quelque chose de beau, même minuscule : un bouquet, un chant, une table dressée. Et offrez-le.',
    bilan: "Où ai-je gardé l'harmonie vivante autour de moi cette semaine ?",
  },
  asura: {
    mot: 'âtma-pûjaka, celui qui se rend un culte',
    img: 'La force qui a décidé de prendre sa place.',
    desc: [
      "Au fond, une conviction ancienne : vous n'avez pas reçu ce qui vous revenait.",
      "Alors vous avez décidé de prendre votre place, et c'est une vraie force.",
      "Mais vous avez aussi développé une vigilance permanente, avec plusieurs coups d'avance.",
      "Voir quelqu'un briller peut vous blesser.",
      'Votre chemin : mettre votre force au service de plus grand que vous.',
    ],
    obs: [
      "Le signal n'est pas la colère. C'est un durcissement discret : le moment où l'autre devient un problème à gérer. Après un échange, même ordinaire :",
      "À quel moment ai-je cessé d'écouter pour commencer à évaluer ?",
      "Qu'est-ce qui s'est contracté dans le corps : mâchoire, épaules, poitrine, ventre ?",
      "Qu'est-ce qui m'aurait aidé à rester là, sans me fermer ?",
    ],
    souffle: {
      t: 'Relâcher la garde',
      d: '5 à 10 minutes, assis.',
      s: [
        "Observez d'abord votre posture sans rien corriger : le dos, les épaules, la mâchoire. Qu'est-ce que le corps tient ?",
        'Une main sur la poitrine, une sur le ventre. Où arrive le souffle ?',
        "À l'expiration, laissez les épaules descendre d'un millimètre. Juste ce que le corps accepte de lâcher sans se sentir menacé.",
        "À l'inspiration suivante, laissez le souffle descendre un peu plus bas. Après quelques minutes, qu'est-ce qui a changé ? Un peu moins tendu, c'est suffisant.",
      ],
    },
    journal: [
      'Fort, oui. Mais fort pour quoi ?',
      "Que se passerait-il si quelqu'un me voyait sans que j'aie pu me préparer ?",
      "La peur d'être faible et la faiblesse elle-même, est-ce vraiment la même chose ?",
    ],
    geste:
      "Réjouissez-vous sincèrement de la réussite de quelqu'un et dites-le-lui. Ou mettez votre énergie, une heure, au service d'un projet plus grand que vous.",
    bilan: 'Ai-je pu baisser la garde une fois, sans danger ?',
  },
  rakshasa: {
    mot: 'dhriti, la tenue',
    img: "La vague d'intensité qui protège farouchement les siens.",
    desc: [
      "Vous portez une intensité brute : colère, désir ou faim arrivent d'un coup, comme une vague.",
      'Cette force protège farouchement les vôtres et votre territoire.',
      'Mais elle laisse parfois des traces, puis de la honte.',
      "Votre colère peut rester accrochée longtemps après l'incident.",
      "Votre chemin : la tenue, porter votre intensité sans qu'elle vous emporte.",
    ],
    obs: [
      'Votre réactivité a des signaux très physiques, juste avant la vague. Après chaque basculement de la journée, notez ce qui se passait dans le corps juste avant :',
      'Chaleur dans la nuque ou le visage ? Mâchoire ou épaules serrées ? Souffle qui accélère ? Poitrine serrée ? Mains ou jambes agitées ? Vide dans le ventre ?',
      'Lequel revient le plus souvent ?',
      "Quel est mon signal d'alarme le plus fiable ? (Continuez à l'observer toute la semaine.)",
    ],
    souffle: {
      t: 'Le seuil des trois respirations',
      d: 'Plusieurs fois dans la journée, quelques secondes.',
      s: [
        "Entraînez-vous d'abord à froid, trois fois aujourd'hui : trois respirations lentes et complètes.",
        'Quand votre signal apparaît : trois respirations avant tout geste ou toute parole.',
        "Le but n'est pas de vous calmer. C'est de créer un espace entre ce qui arrive et votre réponse.",
        "Notez les fois où vous avez tenu ce seuil, et celles où vous n'avez pas pu. Qu'est-ce qui était différent ?",
      ],
    },
    journal: [
      "La question n'est pas « suis-je trop intense ? », mais : qu'est-ce que cette intensité veut dire ?",
      'Quelle colère reste accrochée en moi depuis longtemps ?',
      "Si cette intensité n'avait plus besoin de tout emporter, à quoi pourrait-elle servir ?",
    ],
    geste:
      'Donnez à votre intensité un chemin choisi : marche rapide, sport, bêcher, frapper un coussin. Puis protégez un des vôtres par un geste doux.',
    bilan: "Combien de fois ai-je tenu le seuil, et qu'est-ce qui m'a aidé ?",
  },
  pishacha: {
    mot: 'vikrta, dévié, pas mauvais',
    img: 'Un monde intérieur caché, dévié mais pas mauvais par nature.',
    desc: [
      'Vous portez un monde intérieur caché : des pensées, des envies que vous jugez inavouables.',
      "Le vrai poids n'est pas ce monde, mais la condamnation qui l'entoure : la honte d'être « pas bien ».",
      "Vos frontières peuvent s'effacer : vous absorbez les émotions des autres, vous vous y perdez parfois.",
      'La tradition dit : dévié, pas mauvais par nature.',
      'Votre chemin : regarder cette part de vous sans vous condamner.',
    ],
    obs: [
      "Le travail : défaire l'équation « j'ai des pensées sombres, donc je suis sombre ». Après un moment de honte :",
      "Qu'est-ce qui s'est passé exactement ? Les faits, pas le jugement, comme un observateur neutre.",
      'Que dit cette pensée de ce que je ressens, plutôt que de ce que je suis ? (Une voracité dit souvent : il y a un vide.)',
      'Quelle différence entre observer cette pensée et être cette pensée ? Laissez la question travailler.',
    ],
    souffle: {
      t: "Le droit d'être là",
      d: '5 à 10 minutes, assis ou allongé.',
      s: [
        'Yeux fermés, observez comment votre corps est installé sans rien corriger. Prend-il de la place, ou se rétrécit-il ?',
        'Une main sur le ventre. Observez le souffle sans le modifier.',
        "À chaque expiration, laissez le corps prendre un tout petit peu plus de place. Comme s'il avait le droit d'exister là où il est.",
        "Après quelques minutes, qu'est-ce qui a changé ? Peut-être rien, peut-être un peu. C'est suffisant.",
      ],
    },
    journal: [
      'La voix qui me condamne, à qui appartient-elle vraiment ?',
      "Quand je me réfugie dans une habitude que je juge, qu'est-ce que je fuis à ce moment-là ?",
      "Où mes frontières s'effacent-elles avec les émotions des autres ?",
    ],
    geste:
      "Avant de retrouver quelqu'un, posez une main sur votre ventre et dites-vous : « Ce que je ressens est à moi, ce que l'autre ressent est à l'autre. » Puis offrez-vous un plaisir simple, sans vous le reprocher.",
    bilan: 'Ai-je pu regarder une part de moi sans me condamner ?',
    care: true,
  },
  sarpa: {
    mot: 'kruddha-shûra, courageux dans la colère',
    img: "Le lien qui tient, et le venin qui s'accumule en silence.",
    desc: [
      'Vous savez tenir les liens et vous rendre indispensable.',
      'Vous vous adaptez, parfois au point de perdre le fil de vous-même.',
      "Vous encaissez en silence, puis tout sort d'un coup, avec précision.",
      'Vous osez dans la colère et vous vous effacez dans le calme.',
      "Votre chemin : dire les choses au fil de l'eau, avant que le venin ne s'accumule.",
    ],
    obs: [
      "Le signal n'est pas l'explosion, c'est le moment avant : quand quelque chose en vous dit non et que vous dites oui. Après un oui qui ne vous convenait pas :",
      "Qu'ai-je voulu protéger : la réaction de l'autre, le lien, mon image ?",
      "Où ce oui était-il dans le corps : la gorge, le ventre ? Qu'est-ce qui a cédé ?",
      "Qu'aurais-je voulu dire à la place ? Pas forcément un non brutal : ce qui aurait été vrai.",
    ],
    souffle: {
      t: 'Revenir à son centre',
      d: '5 à 10 minutes, assis, dos droit, comme le serpent qui se tient.',
      s: [
        "Posez une main juste sous le nombril. C'est votre centre à vous, pas celui de la relation.",
        'Observez le souffle sans le modifier. Est-il libre, ou retenu comme si vous attendiez quelque chose ?',
        "À chaque expiration, ramenez l'attention vers la main sur le ventre.",
        "Si une pensée sur quelqu'un arrive, notez-la, et revenez au centre.",
      ],
    },
    journal: [
      'Parmi mes liens, lesquels ai-je vraiment choisis, et lesquels se sont imposés ?',
      "Quand je me rends indispensable, qu'est-ce que je cherche en retour ?",
      "La dernière fois que j'ai mordu, qu'est-ce qui s'était accumulé avant, et depuis combien de temps ?",
    ],
    geste:
      "Dites aujourd'hui une petite chose vraie au moment où vous la ressentez, sans attendre qu'elle s'accumule : un petit non, une petite demande.",
    bilan: "Ai-je dit les choses au fil de l'eau ?",
  },
  preta: {
    mot: "pitri, l'ancêtre apaisé",
    img: "L'errant entre deux mondes, qui cherche à revenir vers le vivant.",
    desc: [
      'Il y a des moments où tout perd sa densité, et vous avec.',
      "Vous êtes là sans vraiment l'être, entre deux mondes.",
      'Une faim vous traverse sans savoir ce qui la comblerait.',
      "Souvent, des deuils anciens n'ont pas pu se faire.",
      'Votre chemin : fermer les cycles inachevés pour revenir vers le vivant.',
    ],
    obs: [
      "Le signal n'est pas une explosion, c'est une dissolution : la brume monte, le corps disparaît. Quand vous remarquez après coup que vous n'étiez plus là :",
      "Qu'est-ce qui occupait la place : un souvenir, un regret, une image ? Je le nomme en trois mots.",
      'Où était mon corps ? Avais-je conscience de mon poids, de mon souffle, de mes pieds ?',
      "Qu'est-ce qui m'a ramené : un bruit, une sensation, quelqu'un ?",
    ],
    souffle: {
      t: 'Revenir dans le corps',
      d: "5 à 10 minutes, allongé, ou assis si l'allongé vous emporte.",
      s: [
        'Sentez chaque point de contact avec ce qui vous porte : talons, cuisses, bas du dos, épaules. Chacun prouve que vous êtes là.',
        "Une main sur le ventre. Ne forcez rien. Si le souffle est très court, c'est une information. Restez là.",
        'À chaque expiration, laissez le corps devenir un peu plus lourd.',
        "Choisissez une sensation précise, la chaleur de la main, le tissu sur la peau. Revenez-y chaque fois que le corps s'efface.",
      ],
    },
    journal: [
      "Y a-t-il un deuil, une histoire, un cycle qui n'a pas pu se fermer ?",
      'Cette faim sans objet, de quoi est-elle faite ?',
      "Qu'est-ce qui me prouve que je suis bien là, dans ma vie ?",
    ],
    geste:
      "Fermez un petit cycle : terminez une chose laissée en suspens, ou écrivez une lettre, que vous n'enverrez pas, à quelqu'un ou quelque chose que vous avez perdu. Puis prenez soin de votre corps : un vrai repas, une marche.",
    bilan: 'Ma présence, dans mon corps et dans ma vie, a-t-elle gagné un peu de densité ?',
    care: true,
  },
  shakuna: {
    mot: "anavasthita, l'instable",
    img: 'Une sensibilité vive, avec une scène et des coulisses.',
    desc: [
      'Votre sensibilité est réelle : vous captez une pièce avant que quiconque ait parlé.',
      "Autour d'elle s'est construit un théâtre vivant et séduisant.",
      "L'invisibilité vous est insupportable, et le calme vous inquiète.",
      'Vos émotions changent vite et peuvent dérouter.',
      'Votre chemin : distinguer la scène des coulisses.',
    ],
    obs: [
      'Le signal est un glissement : le moment où ce que vous ressentez devient ce que vous allez montrer. Après un échange où vous avez joué un rôle, même un peu :',
      "Qu'ai-je montré : quelle émotion, quelle version de moi ?",
      "Qu'est-ce que je ressentais vraiment, avant ? Quelque chose de plus simple, plus fragile ?",
      "Qu'est-ce que je cherchais : qu'on me voie, qu'on me rassure, faire de l'effet ?",
    ],
    souffle: {
      t: 'Ralentir, sans public',
      d: '5 à 10 minutes, assis, yeux fermés.',
      s: [
        'Mains sur les genoux. Observez la vitesse de vos pensées, sans chercher à les arrêter.',
        'Observez le souffle sans le juger : court, irrégulier ?',
        "À chaque expiration, laissez l'esprit ralentir d'un degré. À chaque inspiration, sentez vos mains sur vos genoux.",
        "Restez quelques minutes dans cet espace sans public. Personne ne vous regarde. Qu'est-ce que ça fait ?",
      ],
    },
    journal: [
      'Que se passe-t-il en moi dans le silence, quand personne ne me regarde ?',
      "Y a-t-il des moments où j'existe sans mettre en scène ? Comment suis-je, à ces moments-là ?",
      "Si je n'avais pas besoin d'applaudissements, que ferais-je autrement ?",
    ],
    geste: 'Faites une chose que vous aimez sans la montrer à personne et sans la raconter. Remarquez ce que ça fait.',
    bilan: 'Ai-je reconnu la différence entre la scène et les coulisses ?',
  },
  pashava: {
    mot: "pashu, l'animal en nous",
    img: "L'animal en nous, qui cherche refuge dans les besoins de base.",
    desc: [
      'Sous la pression, votre réflexe est de redescendre aux besoins de base.',
      'Manger, dormir, chercher du réconfort ou des plaisirs des sens.',
      "Ce n'est pas une faute : c'est une intelligence très ancienne de survie.",
      'Le problème vient quand ce réflexe remplace le regard sur ce qui se passe.',
      'Pour en sortir : vous appuyer sur votre force naturelle.',
    ],
    obs: [
      "La question d'arrêt. Quand monte l'envie de manger sans faim, de dormir sans fatigue, de vous distraire sans vrai désir, posez-vous une seule question :",
      'De quoi ai-je vraiment faim en ce moment ? Pas la faim du corps : la faim de fond. Laissez la question travailler, même sans réponse.',
      "Qu'est-ce qui se passait juste avant ? Une pensée difficile, une émotion, un sujet repoussé ?",
      'Entraînez-vous aussi dans des moments neutres : plus la question est familière, plus elle viendra dans les moments forts.',
    ],
    souffle: {
      t: 'Écouter le vrai besoin',
      d: 'Dix secondes, plusieurs fois dans la journée.',
      s: [
        'Avant de manger, de vous allonger ou de prendre votre téléphone, arrêtez-vous dix secondes.',
        'Scannez le corps honnêtement : estomac vide ? muscles lourds, yeux qui brûlent ? Ou une agitation dans la tête ?',
        'Trois respirations lentes, une main sur le ventre.',
        "Puis choisissez. Si une pomme vous donne l'énergie de regarder ce qui est là, mangez-la. Ce n'est pas un jugement, c'est un choix.",
      ],
    },
    journal: [
      "Qu'est-ce qui serait là, en dessous, qui attend d'être regardé ?",
      "Dans quelles situations ce réflexe s'active-t-il le plus ?",
      'Quels plaisirs me nourrissent vraiment, et lesquels me servent de bouclier ?',
    ],
    geste:
      "Prenez un repas lentement, sans écran, en goûtant vraiment chaque bouchée. C'est l'intelligence du corps, honorée plutôt que subie.",
    bilan: "Ai-je su distinguer un vrai besoin d'un bouclier ?",
  },
  matsya: {
    mot: 'matsya, le poisson qui esquive',
    img: "Le poisson qui esquive l'hameçon.",
    desc: [
      "Votre réflexe face à la menace est la fuite, comme un poisson qui esquive l'hameçon.",
      "Il commence souvent par la discrétion, une stratégie d'effacement.",
      'Vous évitez les confrontations et repérez la sortie très tôt.',
      "Briller peut vous faire aussi peur que l'agression.",
      "Pour en sortir : rester en face un peu plus longtemps, avec l'appui de votre force.",
    ],
    obs: [
      "La question d'arrêt. Au moment même où vous sentez l'esquive arriver, changer de sujet, vous éclipser, remettre à plus tard, vous faire petit :",
      "Est-ce que je fuis un danger réel, ou l'inconfort ?",
      "Qu'est-ce que je perds si je reste ? Et qu'est-ce que je perds si je fuis ?",
      "Ce moment mérite-t-il que je reste, même maladroitement ? (Dans le conte des trois poissons, celui qui voit le vrai danger et part à temps est sage : fuir n'est pas toujours une faute.)",
    ],
    souffle: {
      t: "S'ancrer pour rester",
      d: "Quelques minutes, puis au moment où l'esquive arrive.",
      s: [
        'Assis ou debout, sentez vos pieds bien posés au sol.',
        'Trois respirations lentes, en sentant le poids descendre dans les pieds.',
        "À l'expiration, laissez le regard se poser devant vous au lieu de chercher la sortie.",
        'Dans une situation réelle : restez encore trois respirations là où vous avez envie de partir. Puis choisissez.',
      ],
    },
    journal: [
      "Qu'est-ce que je reporte depuis longtemps parce que ça me demande de me montrer ?",
      "Briller me fait-il peur ? Qu'est-ce que je crains qu'il arrive ?",
      "Qu'est-ce que la fuite m'a coûté, qui revient sous une autre forme ?",
    ],
    geste:
      'Restez un peu plus longtemps dans une situation que vous auriez esquivée : une conversation, une prise de parole, un regard. Pas parfaitement, juste un peu plus longtemps.',
    bilan: 'Ai-je pu rester en face une fois, même maladroitement ?',
  },
  vanaspatya: {
    mot: 'vanaspati, le seigneur de la forêt',
    img: "L'arbre qui ne bouge pas dans la tempête.",
    desc: [
      'Face au changement, votre réflexe est de ne pas bouger, comme un arbre dans la tempête.',
      "Le connu, même bancal, vous rassure plus que l'inconnu.",
      'Cette stabilité est précieuse, mais elle a un prix : les occasions qui passent.',
      'Face au regret, vous attendez que ça passe.',
      "Pour en sortir : agir quand il le faut, sans vous agiter.",
    ],
    obs: [
      "La question d'arrêt. Au moment où vous entendez en vous « attendons de voir », « ce n'est pas encore le moment » :",
      "Est-ce que j'attends parce que c'est juste, ou parce que bouger me demande quelque chose que je n'ai pas encore envie de donner ?",
      "Qu'est-ce que cette attente me coûte, aujourd'hui, pas dans l'abstrait ?",
      "Si je devais agir aujourd'hui, quel serait un premier petit pas ? Vous n'avez pas à le faire : juste à le voir.",
    ],
    souffle: {
      t: 'Les racines et la sève',
      d: '5 minutes, debout.',
      s: [
        'Debout, pieds écartés de la largeur du bassin. Sentez vos racines dans le sol.',
        "À l'inspiration, imaginez la sève qui monte des pieds jusqu'au sommet de la tête.",
        "À l'expiration, laissez les bras et le buste bouger un peu, comme des branches dans le vent. Les racines restent.",
        'Continuez quelques minutes : stable et mobile à la fois.',
      ],
    },
    journal: [
      "Quelle situation bancale est-ce que je garde parce qu'elle est connue ?",
      'Quelle occasion ai-je laissé passer, et que me dit ce regret ?',
      "Qu'est-ce qui demande vraiment du temps, et qu'est-ce que je préfère juste ne pas savoir encore ?",
    ],
    geste:
      "Faites le premier petit pas repéré au jour 2. Ou changez une petite habitude : un trajet, votre place à table, l'ordre de votre matinée.",
    bilan: "Ai-je bougé quand il le fallait, sans m'agiter ?",
  },
};
