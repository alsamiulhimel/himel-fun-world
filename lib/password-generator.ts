export const PASSWORD_LIMITS = { min: 8, max: 64 } as const;

export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

export type PasswordValidationError = "invalid_length" | "no_character_set";

export const defaultPasswordOptions: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

const characterSets = {
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{}?",
};

export function validatePasswordOptions(options: PasswordOptions): PasswordValidationError | null {
  if (!Number.isInteger(options.length) || options.length < PASSWORD_LIMITS.min || options.length > PASSWORD_LIMITS.max) {
    return "invalid_length";
  }
  if (!options.uppercase && !options.lowercase && !options.numbers && !options.symbols) {
    return "no_character_set";
  }
  return null;
}

export function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0 || max > 4_294_967_296) {
    throw new Error("invalid_random_range");
  }
  const range = 4_294_967_296;
  const limit = range - (range % max);
  const buffer = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

export function generatePassword(
  options: PasswordOptions,
  randomInt: (max: number) => number = secureRandomInt,
): string {
  const validationError = validatePasswordOptions(options);
  if (validationError) throw new Error(validationError);
  const selectedSets = [
    options.uppercase ? characterSets.uppercase : "",
    options.lowercase ? characterSets.lowercase : "",
    options.numbers ? characterSets.numbers : "",
    options.symbols ? characterSets.symbols : "",
  ].filter(Boolean);
  const characters = selectedSets.map((set) => set[randomInt(set.length)]);
  const available = selectedSets.join("");
  while (characters.length < options.length) {
    characters.push(available[randomInt(available.length)]);
  }
  for (let index = characters.length - 1; index > 0; index -= 1) {
    const other = randomInt(index + 1);
    [characters[index], characters[other]] = [characters[other], characters[index]];
  }
  return characters.join("");
}
