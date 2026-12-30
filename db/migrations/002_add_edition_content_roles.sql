BEGIN;

ALTER TABLE public.edition_contents
    ADD COLUMN content_role varchar NOT NULL DEFAULT 'primary',
    ADD COLUMN related_work_id varchar REFERENCES public.works (id),
    ADD CONSTRAINT edition_contents_content_role_check
        CHECK (content_role IN ('primary', 'prologue', 'foreword', 'introduction', 'afterword', 'appendix', 'other')),
    ADD CONSTRAINT edition_contents_related_work_check
        CHECK (related_work_id IS NULL OR related_work_id <> work_id);

CREATE INDEX edition_contents_related_work_idx
    ON public.edition_contents (related_work_id)
    WHERE related_work_id IS NOT NULL;

INSERT INTO public.countries (iso3166_2, name)
VALUES ('AR', 'Argentina')
ON CONFLICT (iso3166_2) DO NOTHING;

INSERT INTO public.humans
    (id, last_name, first_name, country1_id, birthyear, deathyear)
VALUES
    ('human-schwob', 'Schwob', 'Marcel', 'FR', 1867, 1905),
    ('human-borges', 'Borges', 'Jorge Luis', 'AR', 1899, 1986);

INSERT INTO public.works (id, title, orig_language_id)
VALUES
    ('work-imaginary-lives', 'Vidas imaginarias', 'fra'),
    ('work-borges-prologue', 'Prólogo a Vidas imaginarias', 'spa');

INSERT INTO public.editions
    (id, title, publisher_id, npages, year, printed_in, is_compilation)
VALUES
    ('b1000000-0000-4000-8000-000000000003', 'Vidas imaginarias', 'publisher-abadia', 240, 2015, 'CO', false);

INSERT INTO public.work_authors (work_id, author_id)
VALUES
    ('work-imaginary-lives', 'human-schwob'),
    ('work-borges-prologue', 'human-borges');

INSERT INTO public.edition_contents
    (edition_id, work_id, orderidx, content_role, related_work_id)
VALUES
    ('b1000000-0000-4000-8000-000000000003', 'work-imaginary-lives', 1, 'primary', NULL),
    ('b1000000-0000-4000-8000-000000000003', 'work-borges-prologue', 0, 'prologue', 'work-imaginary-lives');

COMMIT;
