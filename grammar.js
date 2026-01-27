module.exports = grammar({
  name: "workman",

  extras: ($) => [/\s/],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => repeat($._token),

    _token: ($) =>
      choice(
        $.comment,
        $.string,
        $.char,
        $.number,
        $.boolean,
        $.keyword,
        $.constructor,
        $.identifier,
        $.operator,
        $.symbol,
      ),

    comment: ($) =>
      token(
        seq(
          choice("--", "//"),
          /.*/,
        ),
      ),

    string: ($) =>
      token(seq('"', repeat(choice(/[^"\\\n]/, /\\./)), '"')),

    char: ($) => token(seq("'", choice(/[^'\\\n]/, /\\./), "'")),

    number: ($) => token(seq(optional("-"), /\d+/)),

    boolean: ($) => token(choice("true", "false")),

    keyword: ($) =>
      token(
        prec(
          1,
          choice(
            "let",
            "mut",
            "rec",
            "and",
            "type",
            "record",
            "carrier",
            "if",
            "else",
            "match",
            "import",
            "export",
            "from",
            "as",
            "infix",
            "infixl",
            "infixr",
            "prefix",
            "infectious",
            "domain",
            "op",
            "policy",
            "annotate",
          ),
        ),
      ),

    constructor: ($) => token(seq(/[A-Z]/, /[A-Za-z0-9_']*/)),

    identifier: ($) =>
      token(
        prec(
          0,
          choice(
            seq(/[a-z]/, /[A-Za-z0-9_']*/),
            seq("_", /[A-Za-z0-9_']+/),
          ),
        ),
      ),

    operator: ($) =>
      token(
        choice(
          "<=",
          ">=",
          "==",
          "!=",
          "&&",
          "||",
          "++",
          "--",
          "**",
          "//",
          ">>",
          "+",
          "-",
          "*",
          "/",
          "%",
          "!",
          "&",
          "^",
          "~",
          "#",
          "$",
          "?",
        ),
      ),

    symbol: ($) =>
      token(
        choice(
          "=>",
          "->",
          "..",
          ".",
          "=",
          "|",
          ":",
          ",",
          ";",
          "(",
          ")",
          "{",
          "}",
          "[",
          "]",
          "<",
          ">",
          "_",
          "@",
        ),
      ),
  },
});
