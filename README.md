# Hostel Room 1107 – 3D Walkthrough

An interactive first-person 3D walkthrough of a hostel (ground floor → lift/stairs → floor 11 → Room 1107), built with plain HTML/CSS/JavaScript and [three.js](https://threejs.org/) (r128, loaded from CDN).

## Features
- First-person movement (WASD / arrow pad, Shift to run, mouse/touch look)
- Guided navigation arrow, floor trail and minimap (click or press **G** to enlarge)
- Lifts, stairs, room door, beds, wardrobes, curtains, laptop, light switches, mirror
- Auto walkthrough mode

## Project structure
```
index.html        # page markup + script loading
css/style.css     # all styles
js/images.js      # embedded textures (base64 data URIs)
js/app.js         # scene, controls, navigation, minimap, tour
```

## Run locally
Just open `index.html` in a browser (needs internet for the three.js CDN), or serve the folder:
```
python3 -m http.server 8000
```
then visit http://localhost:8000

## Deploy on GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Deploy from a branch → `main` / root**.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

## Push to GitHub
```
git init
git add .
git commit -m "Initial commit: hostel room 1107 walkthrough"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```
