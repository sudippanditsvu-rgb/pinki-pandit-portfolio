# Git Workflow: Add, Commit, and Push

The repository's current branch is `main`, and its GitHub remote is named
`origin`. Check the branch and remote in your own terminal before using a
push command; they can change over time.

## 9. Git Add, Commit, and Push

### What it means

- **Add** stages selected changes for the next commit.
- **Commit** records a snapshot of staged changes in the local repository.
- **Push** sends local commits to a remote repository.

### Why we use it

This workflow records project history and shares completed work. Reviewing
staged changes before committing helps keep unrelated edits out of the same
commit.

### How this project uses it

The project is connected to the `origin` remote. For documentation work,
stage only the documentation files intended for the commit; do not stage
unrelated source changes automatically.

### Project workflow example

Run these commands from the repository root. The commit message is an example;
choose one that accurately describes the changes you have staged.

```sh
git status --short
git add docs/study/README.md docs/study/day-03-threejs.md
git add docs/study/day-04-experience.md docs/study/engineering-lab.md
git add docs/study/troubleshooting.md docs/study/git-workflow.md
git diff --cached --check
git diff --cached
git commit -m "docs: add project learning guides"
git push origin main
```

### Common mistakes

- Running `git add .` without checking whether unrelated files are modified.
- Committing before reviewing the staged diff.
- Assuming a commit is shared with GitHub before pushing it.
- Pushing to the wrong branch or remote; check with `git branch --show-current`
  and `git remote -v`.
- Writing a commit message that does not describe the actual staged changes.

### What I learned

I learned that staging is a review boundary: I can select exactly which files
belong in a commit, inspect them, and only then record and share that work.

## Before a Push

Confirm that the intended files are staged, the diff is understood, and any
relevant checks have passed. If Git reports a rejected push because the remote
has new commits, inspect the repository state and follow the project's
collaboration process rather than forcing the push.
