-- ------------------------------------------------------------------
-- Base de dades «protectora» en versió SQLite (projecte del
-- 3r trimestre de PTD II). Les mateixes taules i dades que
-- protectora.sql (MySQL/MariaDB), exemple resolt del projecte del 2T.
-- Canvis: INTEGER PRIMARY KEY en lloc d'INT AUTO_INCREMENT,
-- REAL en lloc de DECIMAL, sense CREATE DATABASE ni USE
-- (la base de dades és el fitxer),
-- i les taules s'esborren primer perquè l'script es pugui repetir.
-- Dades inventades
-- ------------------------------------------------------------------

PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS passejades;
DROP TABLE IF EXISTS adopcions;
DROP TABLE IF EXISTS adoptants;
DROP TABLE IF EXISTS voluntaris;
DROP TABLE IF EXISTS animals;
DROP TABLE IF EXISTS especies;


CREATE TABLE especies (
    especie_id INTEGER PRIMARY KEY,
    nom VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE animals (
    animal_id INTEGER PRIMARY KEY,
    nom VARCHAR(40) NOT NULL,
    especie_id INT NOT NULL,
    sexe CHAR(1) NOT NULL CHECK (sexe IN ('M', 'F')),
    data_naixement DATE,            -- NULL si no se sap
    data_entrada DATE NOT NULL,
    pes_kg REAL CHECK (pes_kg > 0),
    FOREIGN KEY (especie_id) REFERENCES especies(especie_id)
);

CREATE TABLE voluntaris (
    voluntari_id INTEGER PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    llinatges VARCHAR(100) NOT NULL,
    telefon VARCHAR(15) NOT NULL UNIQUE,
    data_alta DATE NOT NULL
);

CREATE TABLE adoptants (
    adoptant_id INTEGER PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    llinatges VARCHAR(100) NOT NULL,
    correu VARCHAR(100) NOT NULL UNIQUE,
    municipi VARCHAR(50) NOT NULL
);

-- Cada animal només es pot adoptar una vegada (animal_id UNIQUE)
CREATE TABLE adopcions (
    adopcio_id INTEGER PRIMARY KEY,
    animal_id INT NOT NULL UNIQUE,
    adoptant_id INT NOT NULL,
    data_adopcio DATE NOT NULL,
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id),
    FOREIGN KEY (adoptant_id) REFERENCES adoptants(adoptant_id)
);

-- Relació N:M amb atributs entre voluntaris i animals
CREATE TABLE passejades (
    voluntari_id INT,
    animal_id INT,
    data DATE,
    minuts INT NOT NULL CHECK (minuts > 0),
    PRIMARY KEY (voluntari_id, animal_id, data),
    FOREIGN KEY (voluntari_id) REFERENCES voluntaris(voluntari_id),
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id)
);

INSERT INTO especies (nom) VALUES ('Ca'), ('Moix'), ('Conill');

INSERT INTO animals (nom, especie_id, sexe, data_naixement, data_entrada, pes_kg) VALUES
('Brut',    1, 'M', '2021-04-10', '2026-01-15', 24.50),
('Lluna',   1, 'F', '2023-09-01', '2026-02-03', 12.00),
('Toc',     1, 'M', NULL,         '2026-03-20', 31.20),
('Neula',   1, 'F', '2025-06-15', '2026-05-11',  8.40),
('Rufo',    1, 'M', '2019-11-30', '2026-06-02', 18.75),
('Mixa',    2, 'F', '2022-02-14', '2026-01-28',  3.90),
('Garbí',   2, 'M', '2024-08-08', '2026-04-04',  4.60),
('Sopa',    2, 'F', NULL,         '2026-07-19',  3.10),
('Tigre',   2, 'M', '2020-05-05', '2026-09-09',  5.20),
('Pinya',   3, 'F', '2025-01-20', '2026-03-01',  1.80),
('Cotó',    3, 'M', '2024-10-02', '2026-08-14',  2.10),
('Fosca',   1, 'F', '2024-03-03', '2026-10-01', 15.30),
('Bolet',   2, 'M', '2025-12-24', '2026-10-20',  2.40),
('Sal',     1, 'M', '2022-07-07', '2026-11-05', 27.00);

INSERT INTO voluntaris (nom, llinatges, telefon, data_alta) VALUES
('Marga',  'Ribas Font',     '600000001', '2025-09-15'),
('Toni',   'Coll Amer',      '600000002', '2026-01-10'),
('Sara',   'Pons Vich',      '600000003', '2026-02-22'),
('Nil',    'Rosselló Mas',   '600000004', '2026-06-01'),
('Paula',  'Femenia Roca',   '600000005', '2026-09-30');

INSERT INTO adoptants (nom, llinatges, correu, municipi) VALUES
('Jaume',  'Serra Bover',    'jaume.serra@exemple.cat',   'Palma'),
('Clara',  'Miró Gual',      'clara.miro@exemple.cat',    'Marratxí'),
('Pau',    'Alemany Tous',   'pau.alemany@exemple.cat',   'Palma'),
('Rosa',   'Cerdà Oliver',   'rosa.cerda@exemple.cat',    'Inca'),
('Llorenç','Vives Salom',    'llorenc.vives@exemple.cat', 'Llucmajor');

INSERT INTO adopcions (animal_id, adoptant_id, data_adopcio) VALUES
(2,  1, '2026-03-14'),
(6,  2, '2026-02-20'),
(10, 2, '2026-04-02'),
(7,  3, '2026-06-30'),
(4,  4, '2026-07-12'),
(8,  1, '2026-09-01');

INSERT INTO passejades (voluntari_id, animal_id, data, minuts) VALUES
(1, 1, '2026-02-01', 45), (1, 1, '2026-02-08', 50), (1, 3, '2026-04-05', 30),
(1, 5, '2026-06-10', 40), (1, 5, '2026-06-17', 35),
(2, 1, '2026-03-01', 60), (2, 2, '2026-02-15', 25), (2, 3, '2026-05-02', 45),
(3, 3, '2026-04-12', 50), (3, 4, '2026-06-01', 20), (3, 5, '2026-07-03', 30),
(4, 1, '2026-06-20', 40), (4, 12, '2026-10-10', 35),
(1, 12, '2026-10-17', 55), (2, 14, '2026-11-15', 45);
