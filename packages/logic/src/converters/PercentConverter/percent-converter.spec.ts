import { describe, expect, it } from "vitest";
import { formatPercent, parsePercent } from "./percent-converter";

const NBSP = "\u{A0}";

describe("formatting", () => {
    it.each`
        value       | expected            | type
        ${"0"}      | ${"0"}              | ${"string"}
        ${"18.5"}   | ${"18,5"}           | ${"string"}
        ${"18,5"}   | ${"18,5"}           | ${"string"}
        ${"123456"} | ${`123${NBSP}456`}  | ${"string"}
        ${0}        | ${"0"}              | ${"number"}
        ${18}       | ${"18"}             | ${"number"}
        ${123}      | ${"123"}            | ${"number"}
        ${1234}     | ${`1${NBSP}234`}    | ${"number"}
        ${123_456}  | ${`123${NBSP}456`}  | ${"number"}
        ${-123_456} | ${`−123${NBSP}456`} | ${"number"}
        ${1234.25}  | ${`1${NBSP}234,25`} | ${"number"}
    `(
        'should format "$value" ($type) as "$expected"',
        ({ value, expected }: { value: string | number; expected: string }) => {
            expect.assertions(1);
            expect(formatPercent(value)).toBe(expected);
        },
    );

    it("should return undefined for empty value", () => {
        expect.assertions(3);
        expect(formatPercent(undefined)).toBeUndefined();
        expect(formatPercent(null)).toBeUndefined();
        expect(formatPercent("")).toBeUndefined();
    });

    it("should return undefined for unparsable value", () => {
        expect.assertions(1);
        expect(formatPercent("xxx")).toBeUndefined();
    });

    it("should return undefined for NaN", () => {
        expect.assertions(1);
        expect(formatPercent(NaN)).toBeUndefined();
    });
});

describe("formatting decimals", () => {
    it.each`
        value       | expected               | description
        ${0}        | ${"0,00"}              | ${"0 number value should should be formatted as '0,00'"}
        ${18}       | ${"18,00"}             | ${"18 number value should should be formatted as '18,00'"}
        ${123}      | ${"123,00"}            | ${"123 number value should should be formatted as '123,00'"}
        ${1234}     | ${`1${NBSP}234,00`}    | ${"1234 number value should should be formatted as '1 234,00'"}
        ${123_456}  | ${`123${NBSP}456,00`}  | ${"123456 number value should should be formatted as '123 456,00'"}
        ${-123_456} | ${`−123${NBSP}456,00`} | ${"-123456 number value should should be formatted as '-123 456,00'"}
        ${1234.25}  | ${`1${NBSP}234,25`}    | ${"1234.25 number value should should be formatted as '1 234,25'"}
        ${1234.255} | ${`1${NBSP}234,26`}    | ${"1234.255 number value should be rounded and formatted as '1 234,26'"}
    `(
        'should return "$expected" for "$value" because of $description',
        ({ value, expected }: { value: number; expected: string }) => {
            expect.assertions(1);
            expect(formatPercent(value, 2)).toEqual(expected);
        },
    );
});

describe("parse", () => {
    it.each`
        value                   | expected    | description
        ${"0"}                  | ${0}        | ${"0 string value should should be formatted as '0'"}
        ${"18"}                 | ${18}       | ${"18 number value should should be formatted as '18'"}
        ${"18,5"}               | ${18.5}     | ${"18.5 string value should should be formatted as '18,5'"}
        ${"18.5"}               | ${18.5}     | ${"18.5 string value should should be formatted as '18,5'"}
        ${" 18.5 "}             | ${18.5}     | ${"18.5 string value should should be formatted as '18,5'"}
        ${"0018.5"}             | ${18.5}     | ${"18.5 string value should should be formatted as '18,5'"}
        ${"1 234"}              | ${1234}     | ${"1234 number value should should be formatted as '1 234'"}
        ${"123 456"}            | ${123_456}  | ${"123456 number value should should be formatted as '123 456'"}
        ${"−123 456"}           | ${-123_456} | ${"-123456 number value should should be formatted as '-123 456'"}
        ${"1 234,25"}           | ${1234.25}  | ${"1234.25 number value should should be formatted as '1 234,25'"}
        ${`0001${NBSP}234,25`}  | ${1234.25}  | ${"0001234.25 string value should should be formatted as '1 234,25'"}
        ${`−0001${NBSP}234,25`} | ${-1234.25} | ${"-0001234.25 string value should should be formatted as '-1 234,25'"}
    `(
        'should return "$expected" for "$value" because of $description',
        ({ value, expected }: { value: string; expected: number }) => {
            expect.assertions(1);
            expect(parsePercent(value)).toEqual(expected);
        },
    );
});
