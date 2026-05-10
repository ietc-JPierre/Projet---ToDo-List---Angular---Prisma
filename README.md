Angular Todo App + Prisma (Module Electron)
Ce dépôt contient le Frontend et la logique de données de l'application TodoList, utilisant Angular pour l'interface et Prisma pour la persistance SQLite, le tout encapsulé dans Electron.
Technologies utilisées
Framework : Angular (Standalone Components & Signals)

Base de données : Prisma (SQLite par défaut)

Outil de build : Vite avec @analogjs/vite-plugin-angular

Langage : TypeScript

Installation et Configuration
1. Installation des dépendances
Bash
npm install
2. Configuration de Prisma
Générez le client Prisma et synchronisez la base de données locale :

Bash
npx prisma generate
npx prisma db push
Développement
3. Lancement du projet
Le projet utilise Electron Forge combiné au plugin Vite. Pour lancer l'environnement de développement complet :

    1.Placez-vous à la racine du projet (le dossier parent TodoListElectron) :

Bash
cd .. 
    2.Démarrez l'application :

Bash
npm start

Cette commande lance simultanément le processus principal d'Electron et le serveur de développement Vite pour Angular.

L'application sera disponible sur http://localhost:5173.

 Structure du projet

src/app/components/ : Contient les composants Standalone (ex: todo-list).

src/app/services/ : Services Angular gérant la logique métier et les appels API/Prisma.

prisma/ : Contient le schéma de la base de données (schema.prisma).

Maintenance & Outils Vite
Si vous souhaitez tester l'interface Angular uniquement dans un navigateur (sans Electron) pour du débogage rapide :

Bash
# Dans le dossier angular-app

npm run dev
Pour prévisualiser les données de votre base SQLite :

Bash
npx prisma studio