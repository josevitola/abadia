import { Edition, EditionContent, Human } from "@/types/models";
import { gql } from "@apollo/client";

export const GET_EDITION_DETAIL = gql`
  query ($id: UUID!) {
    edition(id: $id) {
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
      editors {
        id
        name
      }
      biographyEntries {
        id
        humanId
        entry
      }
      contents {
        editionId
        workId
        orderidx
        contentRole
        relatedWork {
          id
          title
        }
        work {
          id
          title
          authors {
            id
            name
          }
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
  }
`;

export type GetEditionDetailResponse = {
  edition: Omit<Edition, "authors" | "editors"> & {
    publisher: { name: string };
    printedInCountry: { name: string } | null;
    editors: Pick<Human, "id" | "name">[];
    biographyEntries: { id: number; humanId: string; entry: string }[];
    contents: (EditionContent & {
      work: EditionContent["work"] & {
        editions: {
          id: string;
          title: string;
          year: number | null;
          publisher: { name: string };
        }[];
      };
    })[];
  };
};
