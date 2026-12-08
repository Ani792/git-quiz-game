
const questions = [
  // EASY QUESTIONS (1-10)
  {
    question: "What is Git?",
    answers: [
      "A programming language",
      "A version control system",
      "A web browser",
      "An operating system"
    ],
    correct: 1,
    difficulty: "Easy",
    explanation: "Git is a version control system used to track changes in files."
  },
  {
    question: "What is GitHub?",
    answers: [
      "A code editor",
      "A programming language",
      "A platform for hosting Git repositories",
      "An operating system"
    ],
    correct: 2,
    difficulty: "Easy",
    explanation: "GitHub is an online platform where developers store and share Git repositories."
  },
  {
    question: "Which command initializes a Git repository?",
    answers: [
      "git start",
      "git init",
      "git create",
      "git open"
    ],
    correct: 1,
    difficulty: "Easy",
    explanation: "The git init command creates a new local Git repository."
  },
  {
    question: "Which command shows the current repository status?",
    answers: [
      "git status",
      "git check",
      "git info",
      "git show"
    ],
    correct: 0,
    difficulty: "Easy",
    explanation: "git status shows modified, staged and untracked files."
  },
  {
    question: "Which command saves changes to the local repository?",
    answers: [
      "git push",
      "git pull",
      "git commit",
      "git clone"
    ],
    correct: 2,
    difficulty: "Easy",
    explanation: "git commit saves staged changes as a new commit."
  },
  {
    question: "Which command downloads a repository from GitHub?",
    answers: [
      "git clone",
      "git upload",
      "git download",
      "git copy"
    ],
    correct: 0,
    difficulty: "Easy",
    explanation: "git clone creates a local copy of a remote repository."
  },
  {
    question: "What does a Git repository contain?",
    answers: [
      "Only images",
      "Project files and their version history",
      "Only passwords",
      "Only documents"
    ],
    correct: 1,
    difficulty: "Easy",
    explanation: "A Git repository stores project files and their version history."
  },
  {
    question: "Which command sends local commits to GitHub?",
    answers: [
      "git pull",
      "git push",
      "git status",
      "git init"
    ],
    correct: 1,
    difficulty: "Easy",
    explanation: "git push uploads local commits to a remote repository."
  },
  {
    question: "What is a commit?",
    answers: [
      "A saved snapshot of changes",
      "A new programming language",
      "A deleted file",
      "A GitHub account"
    ],
    correct: 0,
    difficulty: "Easy",
    explanation: "A commit records a snapshot of the project's changes."
  },
  {
    question: "What is the default branch commonly called?",
    answers: [
      "start",
      "first",
      "main",
      "project"
    ],
    correct: 2,
    difficulty: "Easy",
    explanation: "The default branch in many modern repositories is called main."
  },

  // MEDIUM QUESTIONS (11-20)
  {
    question: "What does git pull do?",
    answers: [
      "Deletes remote files",
      "Downloads and integrates remote changes",
      "Creates a new repository",
      "Saves a commit"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "git pull fetches changes from a remote repository and integrates them into the current branch."
  },
  {
    question: "What is a Git branch?",
    answers: [
      "A separate line of development",
      "A deleted repository",
      "A type of file",
      "A programming language"
    ],
    correct: 0,
    difficulty: "Medium",
    explanation: "A branch allows developers to work on changes separately from other development work."
  },
  {
    question: "Which command creates a new branch?",
    answers: [
      "git branch",
      "git push",
      "git merge",
      "git status"
    ],
    correct: 0,
    difficulty: "Medium",
    explanation: "git branch followed by a branch name creates a new branch."
  },
  {
    question: "What does git merge do?",
    answers: [
      "Deletes a branch",
      "Combines changes from different branches",
      "Creates a GitHub account",
      "Downloads a project"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "git merge combines changes from another branch into the current branch."
  },
  {
    question: "What is the staging area?",
    answers: [
      "A place for deleted files",
      "An area where changes are prepared for a commit",
      "A remote server",
      "A new branch"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "The staging area contains changes selected for the next commit."
  },
  {
    question: "Which command adds all changed files to the staging area?",
    answers: [
      "git add .",
      "git commit .",
      "git push .",
      "git merge ."
    ],
    correct: 0,
    difficulty: "Medium",
    explanation: "git add . stages changes in the current directory and its subdirectories."
  },
  {
    question: "What is a remote repository?",
    answers: [
      "A repository stored on another location or server",
      "A deleted branch",
      "A local folder only",
      "A programming tool"
    ],
    correct: 0,
    difficulty: "Medium",
    explanation: "A remote repository is a version of the project hosted elsewhere, for example on GitHub."
  },
  {
    question: "Which command displays commit history?",
    answers: [
      "git history",
      "git log",
      "git status",
      "git branch"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "git log displays the commit history of the repository."
  },
  {
    question: "What is a Pull Request on GitHub?",
    answers: [
      "A request to delete a repository",
      "A proposal to merge changes into another branch",
      "A command to install Git",
      "A type of commit"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "A Pull Request lets developers propose and review changes before merging them."
  },
  {
    question: "What does git checkout do?",
    answers: [
      "Deletes the repository",
      "Switches branches or restores files",
      "Uploads files to GitHub",
      "Creates a commit"
    ],
    correct: 1,
    difficulty: "Medium",
    explanation: "git checkout can switch branches or restore files. Newer Git workflows often use git switch and git restore."
  },

  // HARD QUESTIONS (21-30)
  {
    question: "What is a merge conflict?",
    answers: [
      "A problem caused by incompatible changes",
      "A deleted repository",
      "A missing GitHub account",
      "A successful commit"
    ],
    correct: 0,
    difficulty: "Hard",
    explanation: "A merge conflict happens when Git cannot automatically combine changes."
  },
  {
    question: "What does HEAD represent in Git?",
    answers: [
      "The latest file",
      "The current position in the repository history",
      "The remote server",
      "The staging area"
    ],
    correct: 1,
    difficulty: "Hard",
    explanation: "HEAD usually points to the currently checked-out branch or commit."
  },
  {
    question: "Which command temporarily saves uncommitted changes?",
    answers: [
      "git stash",
      "git save",
      "git hide",
      "git pause"
    ],
    correct: 0,
    difficulty: "Hard",
    explanation: "git stash temporarily stores changes so you can work on something else."
  },
  {
    question: "What does git rebase do?",
    answers: [
      "Deletes all commits",
      "Moves or reapplies commits onto another base",
      "Creates a remote repository",
      "Changes file names"
    ],
    correct: 1,
    difficulty: "Hard",
    explanation: "git rebase reapplies commits on top of another base commit, changing their history."
  },
  {
    question: "What is the purpose of .gitignore?",
    answers: [
      "To delete Git",
      "To specify files Git should ignore",
      "To create commits",
      "To upload files"
    ],
    correct: 1,
    difficulty: "Hard",
    explanation: ".gitignore specifies intentionally untracked files that Git should ignore."
  },
  {
    question: "Which command can show differences between file versions?",
    answers: [
      "git diff",
      "git status",
      "git init",
      "git clone"
    ],
    correct: 0,
    difficulty: "Hard",
    explanation: "git diff shows differences between working files, staged changes, commits, and more."
  },
  {
    question: "What does git reset do?",
    answers: [
      "Always deletes the entire repository",
      "Moves the current branch pointer and can change the staging area or working tree",
      "Creates a new GitHub account",
      "Uploads commits"
    ],
    correct: 1,
    difficulty: "Hard",
    explanation: "git reset moves the current branch to another commit and its effect depends on the chosen option."
  },
  {
    question: "What is a detached HEAD state?",
    answers: [
      "When HEAD points directly to a commit instead of a branch",
      "When Git is not installed",
      "When all branches are deleted",
      "When a repository is empty"
    ],
    correct: 0,
    difficulty: "Hard",
    explanation: "In detached HEAD state, you are viewing a specific commit rather than working on a branch."
  },
  {
    question: "What does git fetch do?",
    answers: [
      "Downloads remote updates without integrating them into the current branch",
      "Deletes remote branches",
      "Automatically merges all changes",
      "Creates a new commit"
    ],
    correct: 0,
    difficulty: "Hard",
    explanation: "git fetch downloads updates from a remote repository but does not merge them into your current branch."
  },
  {
    question: "What is the difference between git fetch and git pull?",
    answers: [
      "They always do exactly the same thing",
      "fetch downloads updates, while pull also integrates them",
      "fetch deletes files, while pull creates files",
      "pull only works locally"
    ],
    correct: 1,
    difficulty: "Hard",
    explanation: "git fetch retrieves remote updates; git pull fetches and then integrates them."
  }
];

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i]
    ];
  }

  return shuffled;
}

// Select 10 random questions:
// 4 Easy, 3 Medium, 3 Hard
function getRandomQuestions() {
  const easy = shuffleArray(
    questions.filter(q => q.difficulty === "Easy")
  );

  const medium = shuffleArray(
    questions.filter(q => q.difficulty === "Medium")
  );

  const hard = shuffleArray(
    questions.filter(q => q.difficulty === "Hard")
  );

  const selected = [
    ...easy.slice(0, 4),
    ...medium.slice(0, 3),
    ...hard.slice(0, 3)
  ];

  return shuffleArray(selected);
}
