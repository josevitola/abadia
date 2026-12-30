-- public.countries definition

-- Drop table

-- DROP TABLE public.countries;

CREATE TABLE public.countries (
	iso3166 varchar NOT NULL,
	"name" varchar NULL,
	CONSTRAINT countries_pkey_1 PRIMARY KEY (iso3166)
);


-- public.languages definition

-- Drop table

-- DROP TABLE public.languages;

CREATE TABLE public.languages (
	iso693_3 varchar(3) NOT NULL,
	"name" varchar NULL,
	CONSTRAINT languages_pkey PRIMARY KEY (iso693_3)
);


-- public.authors definition

-- Drop table

-- DROP TABLE public.authors;

CREATE TABLE public.authors (
	id varchar DEFAULT gen_random_uuid() NOT NULL,
	last_name varchar NULL,
	first_name varchar NULL,
	pseudonym varchar NULL,
	country1 varchar NULL,
	birthyear int4 NULL,
	country2 varchar NULL,
	CONSTRAINT authors_pkey PRIMARY KEY (id)
);

INSERT INTO public.authors (id,last_name,first_name,pseudonym,country1,birthyear,country2) VALUES
	 ('da701e06-e025-4196-806f-38921a02b36a','Dávila Bermúdez','María Camila',NULL,'CO',NULL,NULL),
	 ('anonymous','Anónimo',NULL,'Anónimo',NULL,NULL,NULL),
	 ('ec2c3c2d-bc93-498a-8976-9fee8b585d8c','Cyrulnik','Boris',NULL,'FR',1937,NULL),
	 ('4d67ff8b-5ffc-4fbf-8ed2-142a53c5bf96','Sanín Paz','Carolina',NULL,'CO',1973,NULL),
	 ('6f66e7c8-7b6c-480f-9d2c-d311ef236dbb','Millán','José Antonio',NULL,'ES',1954,NULL),
	 ('e572d262-e0ee-45de-b3b6-4cac45ddf1f1','Peal','Robert',NULL,'GB',NULL,NULL),
	 ('3c16d402-1f3c-40d2-9e54-0cc2e8d743dd','Atkinson','James',NULL,'GB-ENG',1914,NULL),
	 ('bb05284e-d760-430b-832d-5b88b3f05185','Zweig','Stefan',NULL,'AT',NULL,'GB-ENG'),
	 ('e6465805-3d6d-4ba8-85be-5698283c5864','Rattner','Josef',NULL,'AT',1928,NULL),
	 ('3b5328c5-e95e-484e-aa81-e82e3b42902b',NULL,NULL,'Epicteto','GR',50,NULL);
INSERT INTO public.authors (id,last_name,first_name,pseudonym,country1,birthyear,country2) VALUES
	 ('20a979c7-e0b9-4311-b90f-627b79fca0ae','Camps','Victoria',NULL,'ES',1941,NULL),
	 ('e948a9f4-aad6-479e-ae2c-032c037f42b5','Ortega y Gasset','José',NULL,'ES',1883,NULL),
	 ('383047a9-e168-4308-83ca-8b501a30911a','Mair','Lucy',NULL,'GB-ENG',1901,NULL),
	 ('ebc82d73-88a3-418e-a78c-907d84679788','Lemaitre Ripoll','Julieta',NULL,'CO',1969,NULL),
	 ('2baf5ae4-db77-4457-a85c-40af897f706a','Gidard','René',NULL,'FR',1923,NULL),
	 ('8547b72a-adeb-44fa-8789-f80666ddea5b','Cees','Nooteboom',NULL,'NL',1933,NULL),
	 ('7b569f3e-c7cd-4469-9bcd-c76681ede497','Leibniz','Gottfried Wilhelm',NULL,'DE-SAC',1646,NULL),
	 ('e1e0ed14-df79-43e7-aba7-1249c8c0d77d','Eliot','Thomas Stearns','T. S. Eliot','US',1888,'GB-ENG'),
	 ('c38b1aa8-904f-4a06-a864-151fb82cf7c8','Sierra Mejía','Rubén',NULL,'CO',1937,NULL),
	 ('fb3242ce-b1bd-4e05-8cbf-31fa1b38c8a2','Parkinson','George Henry Radcliffe','G. H. R. Parkinson','GB-ENG',1923,NULL);
INSERT INTO public.authors (id,last_name,first_name,pseudonym,country1,birthyear,country2) VALUES
	 ('ecbdd718-5f23-4ee1-96bc-a8c44ddae7d4','Galeano','Eduardo',NULL,'UY',1940,NULL),
	 ('aec0286e-39c3-445b-bb13-e511300a7c28','Huberman','Edward',NULL,'GB-ENG',NULL,NULL),
	 ('4ed56932-5bee-47f1-9844-0d12fef1e92b','Huberman','Elizabeth',NULL,'GB-ENG',NULL,NULL);

INSERT INTO public.countries (iso3166,"name") VALUES
	 ('CO','Colombia'),
	 ('CA','Canadá'),
	 ('GB-SCT','Escocia'),
	 ('GB-ENG','Inglaterra'),
	 ('FR','Francia'),
	 ('US','Estados Unidos'),
	 ('DE','Alemania'),
	 ('ES','España'),
	 ('RU','Rusia'),
	 ('GB','Reino Unido');
INSERT INTO public.countries (iso3166,"name") VALUES
	 ('AT','Austria'),
	 ('GR','Grecia'),
	 ('NL','Países Bajos'),
	 ('DE-SAC','Sajonia'),
	 ('MX','México'),
	 ('UY','Uruguay'),
	 ('IE','Irlanda'),
	 ('AR','Argentina');

INSERT INTO public.languages (iso693_3,"name") VALUES
	 ('spa','Español'),
	 ('ang','Old English (ca.450–1100)'),
	 ('enm','Middle English (1100–1500)'),
	 ('eng','English'),
	 ('fra','Francés'),
	 ('deu','Alemán'),
	 ('jpn','Japonés'),
	 ('kbh','Camsá');

-- Align the lookup tables with the current GraphQL models.
ALTER TABLE public.countries RENAME COLUMN iso3166 TO iso3166_2;
ALTER TABLE public.countries ALTER COLUMN name SET NOT NULL;

ALTER TABLE public.languages RENAME COLUMN iso693_3 TO iso693;
ALTER TABLE public.languages ALTER COLUMN name SET NOT NULL;

CREATE TABLE public.humans (
    id varchar PRIMARY KEY DEFAULT gen_random_uuid()::text,
    last_name varchar NOT NULL,
    first_name varchar,
    country1_id varchar REFERENCES public.countries (iso3166_2),
    country2_id varchar REFERENCES public.countries (iso3166_2),
    birthyear integer,
    deathyear integer,
    pseudonym varchar,
    dcr timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.publishers (
    id varchar PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name varchar NOT NULL,
    country1_id varchar NOT NULL REFERENCES public.countries (iso3166_2),
    country2_id varchar REFERENCES public.countries (iso3166_2),
    parent_id varchar REFERENCES public.publishers (id)
);

CREATE TABLE public.works (
    id varchar PRIMARY KEY DEFAULT gen_random_uuid()::text,
    title varchar NOT NULL,
    orig_language_id varchar NOT NULL REFERENCES public.languages (iso693),
    dcr timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.editions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title varchar NOT NULL,
    publisher_id varchar NOT NULL REFERENCES public.publishers (id),
    npages smallint NOT NULL,
    dcr timestamptz NOT NULL DEFAULT now(),
    isbn10 bigint,
    isbn13 bigint,
    year smallint,
    printed_in varchar NOT NULL REFERENCES public.countries (iso3166_2)
);

CREATE TABLE public.books (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    edition_id uuid NOT NULL REFERENCES public.editions (id),
    owner varchar NOT NULL,
    current_location varchar NOT NULL,
    dcr timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX books_edition_id_idx ON public.books (edition_id);

CREATE TABLE public.work_authors (
    work_id varchar NOT NULL REFERENCES public.works (id),
    author_id varchar NOT NULL REFERENCES public.humans (id),
    PRIMARY KEY (work_id, author_id)
);

CREATE TABLE public.edition_contents (
    edition_id uuid NOT NULL REFERENCES public.editions (id),
    work_id varchar NOT NULL REFERENCES public.works (id),
    orderidx smallint NOT NULL DEFAULT 0,
    content_role varchar NOT NULL DEFAULT 'primary'
        CHECK (content_role IN ('primary', 'prologue', 'foreword', 'introduction', 'afterword', 'appendix', 'other')),
    related_work_id varchar REFERENCES public.works (id),
    CHECK (related_work_id IS NULL OR related_work_id <> work_id),
    PRIMARY KEY (edition_id, work_id)
);

CREATE TABLE public.edition_editors (
    edition_id uuid NOT NULL REFERENCES public.editions (id),
    editor_id varchar NOT NULL REFERENCES public.humans (id),
    PRIMARY KEY (edition_id, editor_id)
);

CREATE TABLE public.bioentries (
    id serial PRIMARY KEY,
    human_id varchar NOT NULL REFERENCES public.humans (id),
    entry text NOT NULL,
    appears_in_id uuid NOT NULL REFERENCES public.editions (id)
);

INSERT INTO public.humans
    (id, last_name, first_name, country1_id, birthyear, pseudonym)
VALUES
    ('human-camps', 'Camps', 'Victoria', 'ES', 1941, NULL),
    ('human-epictetus', 'Epictetus', NULL, 'GR', 50, 'Epictetus'),
    ('human-sanin', 'Sanín Paz', 'Carolina', 'CO', 1973, NULL),
    ('human-editor', 'Márquez', 'Lucía', 'CO', 1982, NULL);

INSERT INTO public.humans
    (id, last_name, first_name, country1_id, birthyear, deathyear)
VALUES
    ('human-schwob', 'Schwob', 'Marcel', 'FR', 1867, 1905),
    ('human-borges', 'Borges', 'Jorge Luis', 'AR', 1899, 1986);

INSERT INTO public.publishers (id, name, country1_id)
VALUES
    ('publisher-abadia', 'Abadía Editores', 'CO'),
    ('publisher-gredos', 'Editorial Gredos', 'ES');

INSERT INTO public.languages (iso693, name)
VALUES ('grc', 'Griego antiguo');

INSERT INTO public.works (id, title, orig_language_id)
VALUES
    ('text-virtue', 'El gobierno de las emociones', 'spa'),
    ('text-handbook', 'Enquiridión', 'grc'),
    ('text-editorial', 'La palabra y la ciudad', 'spa');
INSERT INTO public.works (id, title, orig_language_id)
VALUES
    ('work-imaginary-lives', 'Vidas imaginarias', 'fra'),
    ('work-borges-prologue', 'Prólogo a Vidas imaginarias', 'spa');

INSERT INTO public.editions
    (id, title, publisher_id, npages, isbn10, isbn13, year, printed_in)
VALUES
    ('b1000000-0000-4000-8000-000000000001', 'El gobierno de las emociones', 'publisher-abadia', 224, 9580000001, 9789580000001, 2021, 'CO'),
    ('b1000000-0000-4000-8000-000000000002', 'Escritos breves', 'publisher-gredos', 180, 8420000002, 9788420000002, 2019, 'ES'),
    ('b1000000-0000-4000-8000-000000000003', 'Vidas imaginarias', 'publisher-abadia', 240, NULL, NULL, 2015, 'CO');

INSERT INTO public.work_authors (work_id, author_id)
VALUES
    ('text-virtue', 'human-camps'),
    ('text-handbook', 'human-epictetus'),
    ('text-editorial', 'human-sanin'),
    ('work-imaginary-lives', 'human-schwob'),
    ('work-borges-prologue', 'human-borges');

INSERT INTO public.edition_contents (edition_id, work_id, orderidx)
VALUES
    ('b1000000-0000-4000-8000-000000000001', 'text-virtue', 1),
    ('b1000000-0000-4000-8000-000000000002', 'text-handbook', 1),
    ('b1000000-0000-4000-8000-000000000002', 'text-editorial', 2),
    ('b1000000-0000-4000-8000-000000000003', 'work-imaginary-lives', 1);
INSERT INTO public.edition_contents
    (edition_id, work_id, orderidx, content_role, related_work_id)
VALUES
    ('b1000000-0000-4000-8000-000000000003', 'work-borges-prologue', 0, 'prologue', 'work-imaginary-lives');

INSERT INTO public.edition_editors (edition_id, editor_id)
VALUES
    ('b1000000-0000-4000-8000-000000000001', 'human-editor'),
    ('b1000000-0000-4000-8000-000000000002', 'human-editor');

INSERT INTO public.bioentries (human_id, entry, appears_in_id)
VALUES
    ('human-camps', 'Filósofa y ensayista española, especialista en ética y filosofía política.', 'b1000000-0000-4000-8000-000000000001'),
    ('human-epictetus', 'Filósofo estoico de la Antigüedad, nacido en Hierápolis.', 'b1000000-0000-4000-8000-000000000002');