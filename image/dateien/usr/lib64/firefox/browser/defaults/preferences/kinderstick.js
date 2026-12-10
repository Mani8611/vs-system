// Kinder-Stick: Die Oberfläche darf reservierte Tastenkürzel abfangen (Strg+W, Strg+F4, Strg+T,
// Strg+N, Strg+Q). Sonst schließen sie den Kiosk-Firefox, der Bildschirm wird kurz grau, bis
// kiosk-skript Firefox neu startet. Abgefangen werden sie in oberflaeche/gemeinsam.js.
pref("permissions.default.shortcuts", 1);
