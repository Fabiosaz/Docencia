-- ------------------------------------------------------------------
-- Base de dades «biblioteca» per a la unitat 8 de PTD II
-- És la solució de l'exercici 6.10 de la unitat 6, amb una data fixa
-- per al darrer préstec perquè els resultats no depenguin del dia.
-- Dades inventades
-- ------------------------------------------------------------------

SET NAMES utf8mb4;

DROP DATABASE IF EXISTS biblioteca;
CREATE DATABASE biblioteca CHARACTER SET utf8mb4;
USE biblioteca;

CREATE TABLE autors (
    autor_id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL
);

CREATE TABLE llibres (
    llibre_id INT AUTO_INCREMENT PRIMARY KEY,
    titol VARCHAR(200) NOT NULL,
    editorial VARCHAR(100),
    any_publicacio INT,
    isbn VARCHAR(17) UNIQUE
);

CREATE TABLE llibres_autors (
    llibre_id INT,
    autor_id INT,
    PRIMARY KEY (llibre_id, autor_id),
    FOREIGN KEY (llibre_id) REFERENCES llibres(llibre_id),
    FOREIGN KEY (autor_id) REFERENCES autors(autor_id)
);

CREATE TABLE exemplars (
    exemplar_id INT AUTO_INCREMENT PRIMARY KEY,
    llibre_id INT NOT NULL,
    FOREIGN KEY (llibre_id) REFERENCES llibres(llibre_id)
);

CREATE TABLE usuaris (
    usuari_id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    llinatges VARCHAR(100) NOT NULL,
    tipus VARCHAR(10) NOT NULL CHECK (tipus IN ('alumne', 'professor')),
    correu VARCHAR(100) UNIQUE
);

CREATE TABLE prestecs (
    prestec_id INT AUTO_INCREMENT PRIMARY KEY,
    exemplar_id INT NOT NULL,
    usuari_id INT NOT NULL,
    data_prestec DATE NOT NULL DEFAULT (CURRENT_DATE),
    data_retorn DATE,
    FOREIGN KEY (exemplar_id) REFERENCES exemplars(exemplar_id),
    FOREIGN KEY (usuari_id) REFERENCES usuaris(usuari_id),
    CHECK (data_retorn IS NULL OR data_retorn >= data_prestec)
);

INSERT INTO autors (nom) VALUES
('Mercè Rodoreda'), ('Llorenç Villalonga'), ('Joan Fuster');

INSERT INTO llibres (titol, any_publicacio) VALUES
('La plaça del Diamant', 1962),
('Mort de dama', 1931),
('Nosaltres, els valencians', 1962);

INSERT INTO llibres_autors VALUES (1, 1), (2, 2), (3, 3);

INSERT INTO exemplars (llibre_id) VALUES (1), (1), (1), (2), (3);

INSERT INTO usuaris (nom, llinatges, tipus, correu) VALUES
('Aina', 'Ferrer Pons', 'alumne', 'aina.ferrer@exemple.cat'),
('Marta', 'Coll Ripoll', 'professor', 'marta.coll@exemple.cat'),
('Biel', 'Mas Riera', 'alumne', NULL);

INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec, data_retorn) VALUES
(1, 1, '2026-10-01', '2026-10-15'),
(4, 1, '2026-10-20', NULL),
(2, 2, '2026-10-22', NULL),
(5, 3, '2026-10-05', '2026-10-19'),
(3, 3, '2026-10-28', NULL);
