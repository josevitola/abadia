BEGIN;

ALTER TABLE public.texts RENAME TO works;
ALTER TABLE public.books RENAME TO editions;
ALTER TABLE public.text_authors RENAME TO work_authors;
ALTER TABLE public.book_texts RENAME TO edition_contents;
ALTER TABLE public.book_editors RENAME TO edition_editors;

ALTER TABLE public.work_authors RENAME COLUMN text_id TO work_id;
ALTER TABLE public.edition_contents RENAME COLUMN book_id TO edition_id;
ALTER TABLE public.edition_contents RENAME COLUMN text_id TO work_id;
ALTER TABLE public.edition_editors RENAME COLUMN book_id TO edition_id;

COMMIT;
