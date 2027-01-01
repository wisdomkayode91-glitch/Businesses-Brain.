<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Upload | Trellistone Studio</title>
<link rel="stylesheet" href="style.css"></head><body>
<main class="admin">
  <h2>Studio upload</h2>
  <form id="login">
    <input id="email" type="email" placeholder="Email" required>
    <input id="password" type="password" placeholder="Password" required>
    <button>Sign in</button>
  </form>
  <div id="panel" hidden>
    <h3>Add a video</h3>
    <input id="title" placeholder="Video title">
    <label><input id="withSound" type="checkbox" checked>Play with sound</label>
    <input id="video" type="file" accept="video/mp4">
    <button type="button" id="addVideo">Upload video</button>
    <h3>Add carousel slides</h3>
    <input id="slides" type="file" accept="image/*" multiple>
    <button type="button" id="addSlides">Upload slides</button>
    <h3>On your site</h3>
    <div id="items"></div>
  </div>
  <p id="status" class="sub"></p>
</main>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script src="config.js"></script>
<script src="admin.js"></script>
</body></html>
