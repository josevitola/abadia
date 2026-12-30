export type Work = {
  id: string;
  title: string;
  origLanguageId: string;
  dcr: string;
  authors: Human[];
  editions: Pick<Edition, 'id' | 'title'>[];
};

export type Country = {
  iso31662: string;
  name: string;
};

export type Human = {
  id: string;
  lastName: string;
  firstName: string;
  name: string;
  country1Id: string;
  country2Id: string;
  country1: Country;
  country2: Country;
  birthyear: string;
  deathyear: string;
  pseudonym: string;
  dcr: string;
};

export type Edition = {
  id: string;
  title: string;
  npages: number;
  dcr: string;
  year: number | null;
  printedIn: string;
  editors: Human[];
  authors: Human[];
  publisherId: string;
  isbn10?: number | null;
  isbn13?: number | null;
};

export type EditionContentRole =
  | 'primary'
  | 'prologue'
  | 'foreword'
  | 'introduction'
  | 'afterword'
  | 'appendix'
  | 'other';

export type EditionContent = {
  editionId: string;
  workId: string;
  orderidx: number;
  contentRole: EditionContentRole;
  relatedWork: Pick<Work, 'id' | 'title'> | null;
  work: Pick<Work, 'id' | 'title'> & {
    authors: Pick<Human, 'id' | 'name'>[];
  };
};

export type EditionPreview = Pick<Edition, 'id' | 'title' | 'year'> & {
  publisher: Pick<Publisher, 'name'>;
  contents: EditionContent[];
};

export type Publisher = {
  id: string;
  name: string;
};

export type Book = {
  id: string;
  editionId: string;
  owner: string;
  currentLocation: string;
  dcr: string;
  edition: Pick<Edition, 'id' | 'title' | 'year'> & {
    publisher: Pick<Publisher, 'name'>;
  };
};
