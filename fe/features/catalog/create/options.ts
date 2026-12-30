import { gql } from '@apollo/client';
import { Country, Edition, Human, Publisher, Work } from '@/types/models';
import { getClient } from '@/lib/apollo/client';

export const GET_CREATE_OPTIONS = gql`
  query GetCreateOptions {
    countries {
      iso31662
      name
    }
    languages {
      iso693
      name
    }
    humans {
      id
      name
    }
    texts {
      id
      title
    }
    publishers {
      id
      name
    }
    editions {
      id
      title
    }
  }
`;

export type CreateOptions = {
  countries: Country[];
  languages: { iso693: string; name: string }[];
  humans: Pick<Human, 'id' | 'name'>[];
  texts: Pick<Work, 'id' | 'title'>[];
  publishers: Pick<Publisher, 'id' | 'name'>[];
  editions: Pick<Edition, 'id' | 'title'>[];
};

export async function fetchCreateOptions(): Promise<CreateOptions> {
  const client = getClient();
  const { data } = await client.query<CreateOptions>({
    query: GET_CREATE_OPTIONS,
  });
  return data;
}
