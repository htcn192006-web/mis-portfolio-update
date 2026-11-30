MIS PORTFOLIO – UPDATED SOURCE FILES

This package preserves the supplied portfolio content and existing dark Bento Grid CSS design.

FILES
- index.html
- css/style.css
- css/style-addon.css
- js/script.js

HOW TO APPLY TO YOUR EXISTING PROJECT
1. Back up your current D:\MIS-Portfolio folder.
2. Extract this package.
3. Copy index.html into D:\MIS-Portfolio\ and replace the old index.html.
4. Copy the css folder into D:\MIS-Portfolio\ and replace the two CSS files.
5. Copy js\script.js into D:\MIS-Portfolio\js\script.js (create js folder if needed).
6. Keep your existing assets folder, especially assets/images/project.png.
7. Add your real CV PDF at:
   assets\docs\CV_Huynh-Thi-Cong-Nuong.pdf
   The CV is not included in this package because no PDF source was supplied.
8. Open index.html with VS Code Live Server and test the desktop and mobile layouts.

PUBLISH TO GITHUB
Open PowerShell in D:\MIS-Portfolio and run:
  git status
  git add .
  git commit -m "Complete portfolio HTML CSS and JavaScript"
  git push

IMPORTANT
- Do not run git init again.
- This is a static website; no npm install or build command is required.
- GitHub Pages should use branch main and folder /(root).
- CV links become available after you add the PDF at the path above.
- The contact form opens the visitor's configured email application; it does not send mail directly from the website.
