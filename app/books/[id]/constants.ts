import { Book, Human, Text } from '@/types/models';
import { gql } from '@apollo/client';

export const GET_BOOK_DETAIL = gql`
  query ($id: String!) {
    book(id: $id) {
      id
      title
      publisherId
      publisher {
        name
      }
      npages
      dcr
      isbn10
      isbn13
      year
      printedIn
      printedInCountry {
        name
      }
      isCompilation
      authors {
        id
        name
      }
      editors {
        id
        name
      }
      biographyEntries {
        id
        humanId
        entry
      }
      texts {
        id
        title
        authors {
          id
          name
        }
      }
    }
  }
`;

export type GetBookDetailResponse = {
  book: Book & {
    publisher: { name: string };
    printedInCountry: { name: string } | null;
    authors: Pick<Human, 'id' | 'name'>[];
    editors: Pick<Human, 'id' | 'name'>[];
    biographyEntries: { id: number; humanId: string; entry: string }[];
    texts: (Pick<Text, 'id' | 'title'> & { authors: Pick<Human, 'id' | 'name'>[] })[];
  };
};
