import { type FDate } from "@fkui/date";
/**
 * Represents a date range used for date range formatting.
 *
 * The date range can be provided using either ISO date strings
 * (YYYY-MM-DD) or FDate instances.
 *
 * The optional format property controls the output format:
 * - "human": Formats the date range according to Swedish date conventions.
 * - "iso": Formats the date range using ISO date format (YYYY-MM-DD).
 *
 * Defaults to "iso".
 *
 * @public
 * @since %version%
 */
export type DateRange =
    | {
          from: string;
          to: string;
          format?: "human" | "iso";
      }
    | {
          from: FDate;
          to: FDate;
          format?: "human" | "iso";
      };
