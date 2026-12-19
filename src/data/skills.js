// Technologies et outils utilisés, regroupés par catégorie. Aucun niveau ni pourcentage.
// `role` : ce que fait l’outil, en quelques mots (jamais un niveau). `blurb` : phrase d’intro du groupe ; `ghost` : mot décoratif en filigrane.
// `icon` renvoie à une entrée de components/home/techIcons.jsx. Supprimez une entrée pour la retirer.

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Ce que le visiteur voit et touche : structure, style et interactions.',
    ghost: 'Front',
    items: [
      { name: 'HTML5', icon: 'html5', role: 'Structure et sémantique des pages' },
      { name: 'CSS3', icon: 'css', role: 'Mise en page, responsive, animations' },
      { name: 'JavaScript', icon: 'javascript', role: 'Interactions côté navigateur' },
      { name: 'React', icon: 'react', role: 'Interfaces construites en composants' },
      { name: 'Tailwind CSS', icon: 'tailwind', role: 'Styles utilitaires, rapides à écrire' },
      { name: 'Bootstrap', icon: 'bootstrap', role: 'Grille et composants prêts à l’emploi' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'La logique côté serveur : routes, règles métier, accès aux données.',
    ghost: 'Back',
    items: [
      { name: 'PHP', icon: 'php', role: 'Langage côté serveur' },
      { name: 'Laravel', icon: 'laravel', role: 'Framework PHP : routes, MVC, base de données' },
    ],
  },
  {
    id: 'database',
    label: 'Base de données',
    blurb: 'L’endroit où vivent les données de l’application.',
    ghost: 'Data',
    items: [{ name: 'MySQL', icon: 'mysql', role: 'Base de données relationnelle' }],
  },
  {
    id: 'tools',
    label: 'Outils de développement',
    blurb: 'Mon atelier au quotidien : versions, éditeur, environnement local, tests d’API.',
    ghost: 'Tools',
    items: [
      { name: 'Git', icon: 'git', role: 'Historique et versions du code' },
      { name: 'GitHub', icon: 'github', role: 'Dépôts et travail collaboratif' },
      { name: 'Visual Studio Code', icon: 'vscode', role: 'Éditeur de code' },
      { name: 'Composer', icon: 'composer', role: 'Gestion des dépendances PHP' },
      { name: 'Laragon', icon: 'laragon', role: 'Environnement local PHP' },
      { name: 'XAMPP', icon: 'xampp', role: 'Serveur local Apache et MySQL' },
      { name: 'Postman', icon: 'postman', role: 'Tests d’API' },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    blurb: 'De la maquette au visuel, avant d’écrire le code.',
    ghost: 'Design',
    items: [
      { name: 'Figma', icon: 'figma', role: 'Maquettes et prototypes' },
      { name: 'Canva', icon: 'canva', role: 'Visuels et supports graphiques' },
    ],
  },
  {
    id: 'ecosystem',
    label: 'Écosystème React/Vite',
    blurb: 'La chaîne qui fait tourner, construire et publier une application React.',
    ghost: 'Stack',
    items: [
      { name: 'Node.js', icon: 'node', role: 'JavaScript hors du navigateur' },
      { name: 'npm', icon: 'npm', role: 'Gestionnaire de paquets' },
      { name: 'Vite', icon: 'vite', role: 'Serveur de développement et build' },
      { name: 'GitHub Pages', icon: 'ghpages', role: 'Hébergement de sites statiques' },
    ],
  },
];
