PUT YOUR IMAGES HERE
====================

  logo.png            -> College logo (square or transparent PNG works best, ~512px).
                         Path is set in src/content/siteConfig.js -> logo.src
  team/<name>.jpg     -> Core team photographs (portrait, 4:5, ~800x1000px).
  judges/<name>.jpg   -> Judges & mentors photographs (square or 4:5, ~600px+).

Then reference them in src/content/coreTeam.js / judges.js, e.g.

  photo: "/assets/team/riya-sen.jpg"

If a file is missing, the site shows a clean monogram placeholder instead of a broken image.
