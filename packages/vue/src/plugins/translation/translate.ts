import { TranslationService } from "@fkui/logic";

/**
 * @internal
 */
export function translate(
    key: string,
    /* eslint-disable-next-line unicorn/prefer-options-parameter -- technical debt */
    defaultValueOrArgs?: string | Record<string, unknown>,
    args?: Record<string, unknown>,
): string {
    const { provider } = TranslationService;
    return provider.translate(key, defaultValueOrArgs, args);
}
