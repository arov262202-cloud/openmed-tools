# OpenMed Tools

Early open-source educational prototype for medical students. Not clinically validated; not for diagnosis, treatment, or patient-care decisions.

## Features / Возможности
- Heart rate from RR (regular rhythm) / ЧСС по RR.
- QTc by Bazett and Fridericia / QTc по Базетту и Фридериции.
- Adult BMI arithmetic / ИМТ для взрослых.
- ECG paper duration at 25 or 50 mm/s / Длительность по ЭКГ.
- Russian and English interface; no analytics or patient data collection by the application.

## Run locally
With Python 3, run `python3 -m http.server 8000` in the project directory and open `http://localhost:8000`. Or enable GitHub Pages from the main branch, root folder. No build step or external dependencies.

## Tests
With Node.js 20 or later: `node --test calculators.test.mjs`.
Unit tests verify arithmetic and invalid inputs, not clinical validity.

## Formulas and limitations
HR = 60000 / RR(ms); QTc Bazett = QT(ms) / sqrt(RR(s)); QTc Fridericia = QT(ms) / cbrt(RR(s)); BMI = mass(kg) / height(m)^2; ECG duration(ms) = 1000 × distance(mm) / speed(mm/s). QTc exercise requires QT shorter than RR and assumes a regular rhythm. No clinical thresholds or interpretations are included.

## Contributing
Report reproducible errors through GitHub Issues. Please include formula references and anonymized synthetic examples only. Do not share real patient data. Clinical review, independent validation, and accessibility testing are open tasks. The project is a prototype and has no claimed adoption or clinical endorsement.

## License
MIT (see LICENSE in the repository).
