import { Human, Work } from '@/types/models';
import { gql } from '@apollo/client';

export const GET_HUMAN_DETAIL = gql`
  query ($id: String!) {
    human(id: $id) {
      id
      lastName
      firstName
      country1 {
        name
      }
      country2 {
        name
      }
      birthyear
      deathyear
      pseudonym
      dcr
      name
      works: texts {
        id
        title
        editions {
          id
          title
          year
          publisher {
            name
          }
        }
      }
    }
  }
`;

export type GetHumanDetailResponse = {
  human: Human & {
    country1: Human["country1"] | null;
    works: (Pick<Work, 'id' | 'title'> & {
      editions: {
        id: string;
        title: string;
        year: number | null;
        publisher: { name: string };
      }[];
    })[];
  };
};
