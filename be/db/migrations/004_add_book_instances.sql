BEGIN;

CREATE TABLE public.books (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    edition_id uuid NOT NULL REFERENCES public.editions (id),
    owner varchar NOT NULL,
    current_location varchar NOT NULL,
    dcr timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX books_edition_id_idx ON public.books (edition_id);

COMMIT;
