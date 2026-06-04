export function sum(a:number, b:number): number {
    return a + b
}
// npx tsc src/AboutDdotTS/bbb.ts --declaration         ---> it will To generte d.ts file along with JS files

export enum TimesheetFieldDataType {
    /** A boolean. */
    Boolean = 'Boolean',
    /** A calendar date. Just the date portion, without any time or time zone information. */
    Date = 'Date',
    /** A complete date-time that uniquely identifies a specific moment in time. */
    DateTime = 'DateTime',
    /** A number (no distinction between integers and floating point numbers). */
    Number = 'Number',
    /** A string. */
    String = 'String'
  }