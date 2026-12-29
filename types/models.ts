export type Text = {
  id: string;
  title: string;
  origLanguageId: string;
  dcr: string;
  authors: Human[];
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

export type Book = {
  id: string;
  title: string;
  npages: number;
  dcr: string;
  year: number | null;
  printedIn: string;
  isCompilation: boolean;
  editors: Human[];
  authors: Human[];
  publisherId: string;
  isbn10?: number | null;
  isbn13?: number | null;
};

export type BasicText = Pick<Text, 'id' | 'title' | 'authors'>;

export type BasicBook = Pick<Book, 'id' | 'title'> & {
  texts: BasicText[];
};
