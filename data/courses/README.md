# Courses Data Directory

Each subfolder in this directory is a **course** served by StudyNotebook.

---

## Folder Structure

```
data/courses/
├── BIO111/
│   ├── course.json       ← Course metadata, weekly schedule, material & quiz refs
│   ├── topic1.md         ← Inline markdown notes (rendered in-app)
│   ├── cheatsheet1.md    ← High-yield cheatsheets (rendered in-app)
│   ├── quiz1.json        ← Quiz question bank for this course
│   └── materials/        ← PDFs, PPTXs, DOCXs for this course
│       ├── notes.pdf
│       └── past-questions.pdf
│
├── COS111/
│   └── ...
└── ...
```

---

## Adding a New Course

1. **Create the folder**: `data/courses/<CODE>/`
2. **Add `course.json`** with the structure:
   ```json
   {
     "code": "ABC111",
     "title": "Course Full Name",
     "description": "One-line description.",
     "weeks": [
       {
         "week": 1,
         "title": "Week Title",
         "materials": [
           { "title": "Display Name", "file": "data/courses/ABC111/materials/notes.pdf", "type": "pdf" },
           { "title": "Inline Notes",  "file": "data/courses/ABC111/topic1.md", "type": "md" }
         ],
         "cheatsheets": [],
         "quizzes": [
           { "title": "Quiz Name", "quiz": "quiz1" }
         ]
       }
     ],
     "pastQuestions": [
       { "title": "PQ Title", "file": "data/courses/ABC111/materials/pq.pdf", "type": "pdf" }
     ]
   }
   ```
3. **Add quiz files** as `quiz1.json`, `quiz2.json`, etc.
4. **Drop material files** into `data/courses/<CODE>/materials/`
5. **Add the course** to the app's enrollment list in `data/users.json`

---

## Supported `type` Values

| type    | Description                                  |
|---------|----------------------------------------------|
| `md`    | Markdown — rendered inline in the reader     |
| `pdf`   | PDF — opens in a browser tab / preview pane  |
| `pptx`  | PowerPoint slide deck                        |
| `docx`  | Word document                                |

---

## About `data/100LVL_ALPHA`

This folder is a **local-only archive** of raw material files from the first year Alpha semester.  
It is listed in `.gitignore` and **will never be committed to the repository**.

The app no longer reads files from `100LVL_ALPHA` directly — all required files have been copied into the relevant `materials/` subfolder of each course.

When you need to add more material from the archive, copy the specific file into `data/courses/<CODE>/materials/` and reference it in that course's `course.json`.
