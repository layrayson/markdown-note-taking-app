export class GrammarService {
  static checkGrammar(text: string) {
    let issues = [];
    if (text.includes("  ")) issues.push("text not properly formatted");
    if (!text.trim().endsWith("."))
      issues.push("Does not end with a full stop");

    return issues;
  }
}
