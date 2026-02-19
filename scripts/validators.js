export const rules = {
  description: /^\S(?:.*\S)?$/,
  amount: /^(0|[1-9]\d*)(\.\d{1,2})?$/,
  date: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  category: /^[A-Za-z]+(?:[ -][A-Za-z]+)*$/,
  duplicateWord: /\b(\w+)\s+\1\b/i
};

export function validate(record) {
  if (!rules.description.test(record.description)) return "Invalid description";
  if (!rules.amount.test(record.amount)) return "Invalid amount";
  if (!rules.category.test(record.category)) return "Invalid category";
  if (!rules.date.test(record.date)) return "Invalid date";
  if (rules.duplicateWord.test(record.description)) return "Duplicate word detected";
  return null;
}
