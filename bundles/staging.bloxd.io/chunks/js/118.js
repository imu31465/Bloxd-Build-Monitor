export const id = 118;
export const ids = [118];
export const modules = {
  7887: UU => {
    function jU(UU) {
      return UU instanceof Map ? UU.clear = UU.delete = UU.set = function() {
        throw new Error("map is read-only")
      } : UU instanceof Set && (UU.add = UU.clear = UU.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(UU), Object.getOwnPropertyNames(UU).forEach((eU => {
        const nU = UU[eU],
          FU = typeof nU;
        "object" !== FU && "function" !== FU || Object.isFrozen(nU) || jU(nU)
      })), UU
    }
    class eU {
      constructor(UU) {
        void 0 === UU.data && (UU.data = {}), this.data = UU.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function nU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function FU(UU) {
      const jU = Object.create(null);
      for (const OU in UU) jU[OU] = UU[OU];
      for (var eU = arguments.length, nU = new Array(eU > 1 ? eU - 1 : 0), FU = 1; FU < eU; FU++) nU[FU - 1] = arguments[FU];
      return nU.forEach((function(UU) {
        for (const eU in UU) jU[eU] = UU[eU]
      })), jU
    }
    const OU = UU => !!UU.scope;
    class pU {
      constructor(UU, jU) {
        this.buffer = "", this.classPrefix = jU.classPrefix, UU.walk(this)
      }
      addText(UU) {
        this.buffer += nU(UU)
      }
      openNode(UU) {
        if (!OU(UU)) return;
        const jU = ((UU, jU) => {
          let {
            prefix: eU
          } = jU;
          if (UU.startsWith("language:")) return UU.replace("language:", "language-");
          if (UU.includes(".")) {
            const jU = UU.split(".");
            return [`${eU}${jU.shift()}`, ...jU.map(((UU, jU) => `${UU}${"_".repeat(jU+1)}`))].join(" ")
          }
          return `${eU}${UU}`
        })(UU.scope, {
          prefix: this.classPrefix
        });
        this.span(jU)
      }
      closeNode(UU) {
        OU(UU) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(UU) {
        this.buffer += `<span class="${UU}">`
      }
    }
    const KU = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jU = {
        children: []
      };
      return Object.assign(jU, UU), jU
    };
    class TU {
      constructor() {
        this.dD = KU(), this.stack = [this.dD]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.dD
      }
      add(UU) {
        this.top.children.push(UU)
      }
      openNode(UU) {
        const jU = KU({
          scope: UU
        });
        this.add(jU), this.stack.push(jU)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.dD, null, 4)
      }
      walk(UU) {
        return this.constructor._walk(UU, this.dD)
      }
      static _walk(UU, jU) {
        return "string" === typeof jU ? UU.addText(jU) : jU.children && (UU.openNode(jU), jU.children.forEach((jU => this._walk(UU, jU))), UU.closeNode(jU)), UU
      }
      static _collapse(UU) {
        "string" !== typeof UU && UU.children && (UU.children.every((UU => "string" === typeof UU)) ? UU.children = [UU.children.join("")] : UU.children.forEach((UU => {
          TU._collapse(UU)
        })))
      }
    }
    class wU extends TU {
      constructor(UU) {
        super(), this.options = UU
      }
      addText(UU) {
        "" !== UU && this.add(UU)
      }
      startScope(UU) {
        this.openNode(UU)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(UU, jU) {
        const eU = UU.root;
        jU && (eU.scope = `language:${jU}`), this.add(eU)
      }
      toHTML() {
        return new pU(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function qU(UU) {
      return UU ? "string" === typeof UU ? UU : UU.source : null
    }

    function uU(UU) {
      return JU("(?=", UU, ")")
    }

    function AU(UU) {
      return JU("(?:", UU, ")*")
    }

    function lU(UU) {
      return JU("(?:", UU, ")?")
    }

    function JU() {
      for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
      return jU.map((UU => qU(UU))).join("")
    }

    function WU() {
      for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
      const nU = function(UU) {
        const jU = UU[UU.length - 1];
        return "object" === typeof jU && jU.constructor === Object ? (UU.splice(UU.length - 1, 1), jU) : {}
      }(jU);
      return "(" + (nU.capture ? "" : "?:") + jU.map((UU => qU(UU))).join("|") + ")"
    }

    function aU(UU) {
      return new RegExp(UU.toString() + "|").exec("").length - 1
    }
    const zU = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function fU(UU, jU) {
      let {
        joinWith: eU
      } = jU, nU = 0;
      return UU.map((UU => {
        nU += 1;
        const jU = nU;
        let eU = qU(UU),
          FU = "";
        for (; eU.length > 0;) {
          const UU = zU.exec(eU);
          if (!UU) {
            FU += eU;
            break
          }
          FU += eU.substring(0, UU.index), eU = eU.substring(UU.index + UU[0].length), "\\" === UU[0][0] && UU[1] ? FU += "\\" + String(Number(UU[1]) + jU) : (FU += UU[0], "(" === UU[0] && nU++)
        }
        return FU
      })).map((UU => `(${UU})`)).join(eU)
    }
    const tU = "[a-zA-Z]\\w*",
      HU = "[a-zA-Z_]\\w*",
      DU = "\\b\\d+(\\.\\d+)?",
      RU = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      LU = "\\b(0b[01]+)",
      SU = {
        Bu: "\\\\[\\s\\S]",
        relevance: 0
      },
      cU = {
        scope: "string",
        Bu: "'",
        end: "'",
        illegal: "\\n",
        contains: [SU]
      },
      NU = {
        scope: "string",
        Bu: '"',
        end: '"',
        illegal: "\\n",
        contains: [SU]
      },
      XU = function(UU, jU) {
        const eU = FU({
          scope: "comment",
          Bu: UU,
          end: jU,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        eU.contains.push({
          scope: "doctag",
          Bu: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const nU = WU("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return eU.contains.push({
          Bu: JU(/[ ]+/, "(", nU, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), eU
      },
      oU = XU("//", "$"),
      EU = XU("/\\*", "\\*/"),
      BU = XU("#", "$"),
      ZU = {
        scope: "number",
        Bu: DU,
        relevance: 0
      },
      rU = {
        scope: "number",
        Bu: RU,
        relevance: 0
      },
      YU = {
        scope: "number",
        Bu: LU,
        relevance: 0
      },
      IU = {
        scope: "regexp",
        Bu: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [SU, {
          Bu: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [SU]
        }]
      },
      GU = {
        scope: "title",
        Bu: tU,
        relevance: 0
      },
      hU = {
        scope: "title",
        Bu: HU,
        relevance: 0
      },
      VU = {
        Bu: "\\.\\s*" + HU,
        relevance: 0
      };
    var yU = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: cU,
      BACKSLASH_ESCAPE: SU,
      BINARY_NUMBER_MODE: YU,
      BINARY_NUMBER_RE: LU,
      COMMENT: XU,
      C_BLOCK_COMMENT_MODE: EU,
      C_LINE_COMMENT_MODE: oU,
      C_NUMBER_MODE: rU,
      C_NUMBER_RE: RU,
      END_SAME_AS_BEGIN: function(UU) {
        return Object.assign(UU, {
          "on:begin": (UU, jU) => {
            jU.data._beginMatch = UU[1]
          },
          "on:end": (UU, jU) => {
            jU.data._beginMatch !== UU[1] && jU.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: BU,
      IDENT_RE: tU,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: VU,
      NUMBER_MODE: ZU,
      NUMBER_RE: DU,
      PHRASAL_WORDS_MODE: {
        Bu: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: NU,
      REGEXP_MODE: IU,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const jU = /^#![ ]*\//;
        return UU.binary && (UU.Bu = JU(jU, /.*\b/, UU.binary, /\b.*/)), FU({
          scope: "meta",
          Bu: jU,
          end: /$/,
          relevance: 0,
          "on:begin": (UU, jU) => {
            0 !== UU.index && jU.ignoreMatch()
          }
        }, UU)
      },
      TITLE_MODE: GU,
      UNDERSCORE_IDENT_RE: HU,
      UNDERSCORE_TITLE_MODE: hU
    });

    function iU(UU, jU) {
      "." === UU.input[UU.index - 1] && jU.ignoreMatch()
    }

    function gU(UU, jU) {
      void 0 !== UU.className && (UU.scope = UU.className, delete UU.className)
    }

    function QU(UU, jU) {
      jU && UU.beginKeywords && (UU.Bu = "\\b(" + UU.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", UU.__beforeBegin = iU, UU.keywords = UU.keywords || UU.beginKeywords, delete UU.beginKeywords, void 0 === UU.relevance && (UU.relevance = 0))
    }

    function CU(UU, jU) {
      Array.isArray(UU.illegal) && (UU.illegal = WU(...UU.illegal))
    }

    function mU(UU, jU) {
      if (UU.match) {
        if (UU.Bu || UU.end) throw new Error("begin & end are not supported with match");
        UU.Bu = UU.match, delete UU.match
      }
    }

    function kU(UU, jU) {
      void 0 === UU.relevance && (UU.relevance = 1)
    }
    const sU = (UU, jU) => {
        if (!UU.beforeMatch) return;
        if (UU.starts) throw new Error("beforeMatch cannot be used with starts");
        const eU = Object.assign({}, UU);
        Object.keys(UU).forEach((jU => {
          delete UU[jU]
        })), UU.keywords = eU.keywords, UU.Bu = JU(eU.beforeMatch, uU(eU.Bu)), UU.starts = {
          relevance: 0,
          contains: [Object.assign(eU, {
            endsParent: !0
          })]
        }, UU.relevance = 0, delete eU.beforeMatch
      },
      bU = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function MU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const nU = Object.create(null);
      return "string" === typeof UU ? FU(eU, UU.split(" ")) : Array.isArray(UU) ? FU(eU, UU) : Object.keys(UU).forEach((function(eU) {
        Object.assign(nU, MU(UU[eU], jU, eU))
      })), nU;

      function FU(UU, eU) {
        jU && (eU = eU.map((UU => UU.toLowerCase()))), eU.forEach((function(jU) {
          const eU = jU.split("|");
          nU[eU[0]] = [UU, xU(eU[0], eU[1])]
        }))
      }
    }

    function xU(UU, jU) {
      return jU ? Number(jU) : function(UU) {
        return bU.includes(UU.toLowerCase())
      }(UU) ? 0 : 1
    }
    const vU = {},
      PU = UU => {
        console.error(UU)
      },
      dU = function(UU) {
        for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
        console.log(`WARN: ${UU}`, ...eU)
      },
      Uj = (UU, jU) => {
        vU[`${UU}/${jU}`] || (console.log(`Deprecated as of ${UU}. ${jU}`), vU[`${UU}/${jU}`] = !0)
      },
      jj = new Error;

    function ej(UU, jU, eU) {
      let {
        key: nU
      } = eU, FU = 0;
      const OU = UU[nU],
        pU = {},
        KU = {};
      for (let TU = 1; TU <= jU.length; TU++) KU[TU + FU] = OU[TU], pU[TU + FU] = !0, FU += aU(jU[TU - 1]);
      UU[nU] = KU, UU[nU]._emit = pU, UU[nU]._multi = !0
    }

    function nj(UU) {
      ! function(UU) {
        UU.scope && "object" === typeof UU.scope && null !== UU.scope && (UU.beginScope = UU.scope, delete UU.scope)
      }(UU), "string" === typeof UU.beginScope && (UU.beginScope = {
          _wrap: UU.beginScope
        }), "string" === typeof UU.endScope && (UU.endScope = {
          _wrap: UU.endScope
        }),
        function(UU) {
          if (Array.isArray(UU.Bu)) {
            if (UU.skip || UU.excludeBegin || UU.returnBegin) throw PU("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), jj;
            if ("object" !== typeof UU.beginScope || null === UU.beginScope) throw PU("beginScope must be object"), jj;
            ej(UU, UU.Bu, {
              key: "beginScope"
            }), UU.Bu = fU(UU.Bu, {
              joinWith: ""
            })
          }
        }(UU),
        function(UU) {
          if (Array.isArray(UU.end)) {
            if (UU.skip || UU.excludeEnd || UU.returnEnd) throw PU("skip, excludeEnd, returnEnd not compatible with endScope: {}"), jj;
            if ("object" !== typeof UU.endScope || null === UU.endScope) throw PU("endScope must be object"), jj;
            ej(UU, UU.end, {
              key: "endScope"
            }), UU.end = fU(UU.end, {
              joinWith: ""
            })
          }
        }(UU)
    }

    function Fj(UU) {
      function jU(jU, eU) {
        return new RegExp(qU(jU), "m" + (UU.case_insensitive ? "i" : "") + (UU.unicodeRegex ? "u" : "") + (eU ? "g" : ""))
      }
      class eU {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(UU, jU) {
          jU.position = this.position++, this.matchIndexes[this.matchAt] = jU, this.regexes.push([jU, UU]), this.matchAt += aU(UU) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const UU = this.regexes.map((UU => UU[1]));
          this.matcherRe = jU(fU(UU, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(UU) {
          this.matcherRe.lastIndex = this.lastIndex;
          const jU = this.matcherRe.exec(UU);
          if (!jU) return null;
          const eU = jU.findIndex(((UU, jU) => jU > 0 && void 0 !== UU)),
            nU = this.matchIndexes[eU];
          return jU.splice(0, eU), Object.assign(jU, nU)
        }
      }
      class nU {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(UU) {
          if (this.multiRegexes[UU]) return this.multiRegexes[UU];
          const jU = new eU;
          return this.rules.slice(UU).forEach((UU => {
            let [eU, nU] = UU;
            return jU.addRule(eU, nU)
          })), jU.compile(), this.multiRegexes[UU] = jU, jU
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(UU, jU) {
          this.rules.push([UU, jU]), "Bu" === jU.type && this.count++
        }
        exec(UU) {
          const jU = this.getMatcher(this.regexIndex);
          jU.lastIndex = this.lastIndex;
          let eU = jU.exec(UU);
          if (this.resumingScanAtSamePosition())
            if (eU && eU.index === this.lastIndex);
            else {
              const jU = this.getMatcher(0);
              jU.lastIndex = this.lastIndex + 1, eU = jU.exec(UU)
            } return eU && (this.regexIndex += eU.position + 1, this.regexIndex === this.count && this.considerAll()), eU
        }
      }
      if (UU.compilerExtensions || (UU.compilerExtensions = []), UU.contains && UU.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return UU.classNameAliases = FU(UU.classNameAliases || {}),
        function eU(OU, pU) {
          const KU = OU;
          if (OU.isCompiled) return KU;
          [gU, mU, nj, sU].forEach((UU => UU(OU, pU))), UU.compilerExtensions.forEach((UU => UU(OU, pU))), OU.__beforeBegin = null, [QU, CU, kU].forEach((UU => UU(OU, pU))), OU.isCompiled = !0;
          let TU = null;
          return "object" === typeof OU.keywords && OU.keywords.$pattern && (OU.keywords = Object.assign({}, OU.keywords), TU = OU.keywords.$pattern, delete OU.keywords.$pattern), TU = TU || /\w+/, OU.keywords && (OU.keywords = MU(OU.keywords, UU.case_insensitive)), KU.keywordPatternRe = jU(TU, !0), pU && (OU.Bu || (OU.Bu = /\B|\b/), KU.beginRe = jU(KU.Bu), OU.end || OU.endsWithParent || (OU.end = /\B|\b/), OU.end && (KU.endRe = jU(KU.end)), KU.terminatorEnd = qU(KU.end) || "", OU.endsWithParent && pU.terminatorEnd && (KU.terminatorEnd += (OU.end ? "|" : "") + pU.terminatorEnd)), OU.illegal && (KU.illegalRe = jU(OU.illegal)), OU.contains || (OU.contains = []), OU.contains = [].concat(...OU.contains.map((function(UU) {
            return function(UU) {
              UU.variants && !UU.cachedVariants && (UU.cachedVariants = UU.variants.map((function(jU) {
                return FU(UU, {
                  variants: null
                }, jU)
              })));
              if (UU.cachedVariants) return UU.cachedVariants;
              if (Oj(UU)) return FU(UU, {
                starts: UU.starts ? FU(UU.starts) : null
              });
              if (Object.isFrozen(UU)) return FU(UU);
              return UU
            }("self" === UU ? OU : UU)
          }))), OU.contains.forEach((function(UU) {
            eU(UU, KU)
          })), OU.starts && eU(OU.starts, pU), KU.matcher = function(UU) {
            const jU = new nU;
            return UU.contains.forEach((UU => jU.addRule(UU.Bu, {
              rule: UU,
              type: "Bu"
            }))), UU.terminatorEnd && jU.addRule(UU.terminatorEnd, {
              type: "end"
            }), UU.illegal && jU.addRule(UU.illegal, {
              type: "illegal"
            }), jU
          }(KU), KU
        }(UU)
    }

    function Oj(UU) {
      return !!UU && (UU.endsWithParent || Oj(UU.starts))
    }
    class pj extends Error {
      constructor(UU, jU) {
        super(UU), this.name = "HTMLInjectionError", this.html = jU
      }
    }
    const Kj = nU,
      Tj = FU,
      wj = Symbol("nomatch"),
      qj = function(UU) {
        const nU = Object.create(null),
          FU = Object.create(null),
          OU = [];
        let pU = !0;
        const KU = "Could not find the language '{}', did you forget to load/include a language module?",
          TU = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let qU = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: wU
        };

        function aU(UU) {
          return qU.noHighlightRe.test(UU)
        }

        function zU(UU, jU, eU) {
          let nU = "",
            FU = "";
          "object" === typeof jU ? (nU = UU, eU = jU.ignoreIllegals, FU = jU.language) : (Uj("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Uj("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), FU = UU, nU = jU), void 0 === eU && (eU = !0);
          const OU = {
            code: nU,
            language: FU
          };
          NU("before:highlight", OU);
          const pU = OU.result ? OU.result : fU(OU.language, OU.code, eU);
          return pU.code = OU.code, NU("after:highlight", pU), pU
        }

        function fU(UU, jU, FU, OU) {
          const TU = Object.create(null);

          function wU() {
            if (!NU.keywords) return void oU.addText(EU);
            let UU = 0;
            NU.keywordPatternRe.lastIndex = 0;
            let jU = NU.keywordPatternRe.exec(EU),
              eU = "";
            for (; jU;) {
              eU += EU.substring(UU, jU.index);
              const FU = RU.case_insensitive ? jU[0].toLowerCase() : jU[0],
                OU = (nU = FU, NU.keywords[nU]);
              if (OU) {
                const [UU, nU] = OU;
                if (oU.addText(eU), eU = "", TU[FU] = (TU[FU] || 0) + 1, TU[FU] <= 7 && (BU += nU), UU.startsWith("_")) eU += jU[0];
                else {
                  const eU = RU.classNameAliases[UU] || UU;
                  AU(jU[0], eU)
                }
              } else eU += jU[0];
              UU = NU.keywordPatternRe.lastIndex, jU = NU.keywordPatternRe.exec(EU)
            }
            var nU;
            eU += EU.substring(UU), oU.addText(eU)
          }

          function uU() {
            null != NU.subLanguage ? function() {
              if ("" === EU) return;
              let UU = null;
              if ("string" === typeof NU.subLanguage) {
                if (!nU[NU.subLanguage]) return void oU.addText(EU);
                UU = fU(NU.subLanguage, EU, !0, XU[NU.subLanguage]), XU[NU.subLanguage] = UU._top
              } else UU = tU(EU, NU.subLanguage.length ? NU.subLanguage : null);
              NU.relevance > 0 && (BU += UU.relevance), oU.__addSublanguage(UU._emitter, UU.language)
            }() : wU(), EU = ""
          }

          function AU(UU, jU) {
            "" !== UU && (oU.startScope(jU), oU.addText(UU), oU.endScope())
          }

          function lU(UU, jU) {
            let eU = 1;
            const nU = jU.length - 1;
            for (; eU <= nU;) {
              if (!UU._emit[eU]) {
                eU++;
                continue
              }
              const nU = RU.classNameAliases[UU[eU]] || UU[eU],
                FU = jU[eU];
              nU ? AU(FU, nU) : (EU = FU, wU(), EU = ""), eU++
            }
          }

          function JU(UU, jU) {
            return UU.scope && "string" === typeof UU.scope && oU.openNode(RU.classNameAliases[UU.scope] || UU.scope), UU.beginScope && (UU.beginScope._wrap ? (AU(EU, RU.classNameAliases[UU.beginScope._wrap] || UU.beginScope._wrap), EU = "") : UU.beginScope._multi && (lU(UU.beginScope, jU), EU = "")), NU = Object.create(UU, {
              parent: {
                value: NU
              }
            }), NU
          }

          function WU(UU, jU, nU) {
            let FU = function(UU, jU) {
              const eU = UU && UU.exec(jU);
              return eU && 0 === eU.index
            }(UU.endRe, nU);
            if (FU) {
              if (UU["on:end"]) {
                const nU = new eU(UU);
                UU["on:end"](jU, nU), nU.isMatchIgnored && (FU = !1)
              }
              if (FU) {
                for (; UU.endsParent && UU.parent;) UU = UU.parent;
                return UU
              }
            }
            if (UU.endsWithParent) return WU(UU.parent, jU, nU)
          }

          function aU(UU) {
            return 0 === NU.matcher.regexIndex ? (EU += UU[0], 1) : (YU = !0, 0)
          }

          function zU(UU) {
            const eU = UU[0],
              nU = jU.substring(UU.index),
              FU = WU(NU, UU, nU);
            if (!FU) return wj;
            const OU = NU;
            NU.endScope && NU.endScope._wrap ? (uU(), AU(eU, NU.endScope._wrap)) : NU.endScope && NU.endScope._multi ? (uU(), lU(NU.endScope, UU)) : OU.skip ? EU += eU : (OU.returnEnd || OU.excludeEnd || (EU += eU), uU(), OU.excludeEnd && (EU = eU));
            do {
              NU.scope && oU.closeNode(), NU.skip || NU.subLanguage || (BU += NU.relevance), NU = NU.parent
            } while (NU !== FU.parent);
            return FU.starts && JU(FU.starts, UU), OU.returnEnd ? 0 : eU.length
          }
          let HU = {};

          function DU(nU, OU) {
            const KU = OU && OU[0];
            if (EU += nU, null == KU) return uU(), 0;
            if ("Bu" === HU.type && "end" === OU.type && HU.index === OU.index && "" === KU) {
              if (EU += jU.slice(OU.index, OU.index + 1), !pU) {
                const jU = new Error(`0 width match regex (${UU})`);
                throw jU.languageName = UU, jU.badRule = HU.rule, jU
              }
              return 1
            }
            if (HU = OU, "Bu" === OU.type) return function(UU) {
              const jU = UU[0],
                nU = UU.rule,
                FU = new eU(nU),
                OU = [nU.__beforeBegin, nU["on:begin"]];
              for (const eU of OU)
                if (eU && (eU(UU, FU), FU.isMatchIgnored)) return aU(jU);
              return nU.skip ? EU += jU : (nU.excludeBegin && (EU += jU), uU(), nU.returnBegin || nU.excludeBegin || (EU = jU)), JU(nU, UU), nU.returnBegin ? 0 : jU.length
            }(OU);
            if ("illegal" === OU.type && !FU) {
              const UU = new Error('Illegal lexeme "' + KU + '" for mode "' + (NU.scope || "<unnamed>") + '"');
              throw UU.mode = NU, UU
            }
            if ("end" === OU.type) {
              const UU = zU(OU);
              if (UU !== wj) return UU
            }
            if ("illegal" === OU.type && "" === KU) return EU += "\n", 1;
            if (rU > 1e5 && rU > 3 * OU.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return EU += KU, KU.length
          }
          const RU = LU(UU);
          if (!RU) throw PU(KU.replace("{}", UU)), new Error('Unknown language: "' + UU + '"');
          const SU = Fj(RU);
          let cU = "",
            NU = OU || SU;
          const XU = {},
            oU = new qU.__emitter(qU);
          ! function() {
            const UU = [];
            for (let jU = NU; jU !== RU; jU = jU.parent) jU.scope && UU.unshift(jU.scope);
            UU.forEach((UU => oU.openNode(UU)))
          }();
          let EU = "",
            BU = 0,
            ZU = 0,
            rU = 0,
            YU = !1;
          try {
            if (RU.__emitTokens) RU.__emitTokens(jU, oU);
            else {
              for (NU.matcher.considerAll();;) {
                rU++, YU ? YU = !1 : NU.matcher.considerAll(), NU.matcher.lastIndex = ZU;
                const UU = NU.matcher.exec(jU);
                if (!UU) break;
                const eU = DU(jU.substring(ZU, UU.index), UU);
                ZU = UU.index + eU
              }
              DU(jU.substring(ZU))
            }
            return oU.finalize(), cU = oU.toHTML(), {
              language: UU,
              value: cU,
              relevance: BU,
              illegal: !1,
              _emitter: oU,
              _top: NU
            }
          } catch (IU) {
            if (IU.message && IU.message.includes("Illegal")) return {
              language: UU,
              value: Kj(jU),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: IU.message,
                index: ZU,
                context: jU.slice(ZU - 100, ZU + 100),
                mode: IU.mode,
                resultSoFar: cU
              },
              _emitter: oU
            };
            if (pU) return {
              language: UU,
              value: Kj(jU),
              illegal: !1,
              relevance: 0,
              errorRaised: IU,
              _emitter: oU,
              _top: NU
            };
            throw IU
          }
        }

        function tU(UU, jU) {
          jU = jU || qU.languages || Object.keys(nU);
          const eU = function(UU) {
              const jU = {
                value: Kj(UU),
                illegal: !1,
                relevance: 0,
                _top: TU,
                _emitter: new qU.__emitter(qU)
              };
              return jU._emitter.addText(UU), jU
            }(UU),
            FU = jU.filter(LU).filter(cU).map((jU => fU(jU, UU, !1)));
          FU.unshift(eU);
          const OU = FU.sort(((UU, jU) => {
              if (UU.relevance !== jU.relevance) return jU.relevance - UU.relevance;
              if (UU.language && jU.language) {
                if (LU(UU.language).supersetOf === jU.language) return 1;
                if (LU(jU.language).supersetOf === UU.language) return -1
              }
              return 0
            })),
            [pU, KU] = OU,
            wU = pU;
          return wU.secondBest = KU, wU
        }

        function HU(UU) {
          let jU = null;
          const eU = function(UU) {
            let jU = UU.className + " ";
            jU += UU.parentNode ? UU.parentNode.className : "";
            const eU = qU.languageDetectRe.exec(jU);
            if (eU) {
              const jU = LU(eU[1]);
              return jU || (dU(KU.replace("{}", eU[1])), dU("Falling back to no-highlight mode for this block.", UU)), jU ? eU[1] : "no-highlight"
            }
            return jU.split(/\s+/).find((UU => aU(UU) || LU(UU)))
          }(UU);
          if (aU(eU)) return;
          if (NU("before:highlightElement", {
              el: UU,
              language: eU
            }), UU.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", UU);
          if (UU.children.length > 0 && (qU.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(UU)), qU.throwUnescapedHTML)) {
            throw new pj("One of your code blocks includes unescaped HTML.", UU.innerHTML)
          }
          jU = UU;
          const nU = jU.textContent,
            OU = eU ? zU(nU, {
              language: eU,
              ignoreIllegals: !0
            }) : tU(nU);
          UU.innerHTML = OU.value, UU.dataset.highlighted = "yes",
            function(UU, jU, eU) {
              const nU = jU && FU[jU] || eU;
              UU.classList.add("hljs"), UU.classList.add(`language-${nU}`)
            }(UU, eU, OU.language), UU.result = {
              language: OU.language,
              re: OU.relevance,
              relevance: OU.relevance
            }, OU.secondBest && (UU.secondBest = {
              language: OU.secondBest.language,
              relevance: OU.secondBest.relevance
            }), NU("after:highlightElement", {
              el: UU,
              result: OU,
              text: nU
            })
        }
        let DU = !1;

        function RU() {
          if ("loading" === document.readyState) return DU || window.addEventListener("DOMContentLoaded", (function() {
            RU()
          }), !1), void(DU = !0);
          document.querySelectorAll(qU.cssSelector).forEach(HU)
        }

        function LU(UU) {
          return UU = (UU || "").toLowerCase(), nU[UU] || nU[FU[UU]]
        }

        function SU(UU, jU) {
          let {
            languageName: eU
          } = jU;
          "string" === typeof UU && (UU = [UU]), UU.forEach((UU => {
            FU[UU.toLowerCase()] = eU
          }))
        }

        function cU(UU) {
          const jU = LU(UU);
          return jU && !jU.disableAutodetect
        }

        function NU(UU, jU) {
          const eU = UU;
          OU.forEach((function(UU) {
            UU[eU] && UU[eU](jU)
          }))
        }
        Object.assign(UU, {
          highlight: zU,
          highlightAuto: tU,
          highlightAll: RU,
          highlightElement: HU,
          highlightBlock: function(UU) {
            return Uj("10.7.0", "highlightBlock will be removed entirely in v12.0"), Uj("10.7.0", "Please use highlightElement now."), HU(UU)
          },
          configure: function(UU) {
            qU = Tj(qU, UU)
          },
          initHighlighting: () => {
            RU(), Uj("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            RU(), Uj("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(jU, eU) {
            let FU = null;
            try {
              FU = eU(UU)
            } catch (OU) {
              if (PU("Language definition for '{}' could not be registered.".replace("{}", jU)), !pU) throw OU;
              PU(OU), FU = TU
            }
            FU.name || (FU.name = jU), nU[jU] = FU, FU.rawDefinition = eU.bind(null, UU), FU.aliases && SU(FU.aliases, {
              languageName: jU
            })
          },
          unregisterLanguage: function(UU) {
            delete nU[UU];
            for (const jU of Object.keys(FU)) FU[jU] === UU && delete FU[jU]
          },
          listLanguages: function() {
            return Object.keys(nU)
          },
          getLanguage: LU,
          registerAliases: SU,
          autoDetection: cU,
          inherit: Tj,
          addPlugin: function(UU) {
            ! function(UU) {
              UU["before:highlightBlock"] && !UU["before:highlightElement"] && (UU["before:highlightElement"] = jU => {
                UU["before:highlightBlock"](Object.assign({
                  block: jU.el
                }, jU))
              }), UU["after:highlightBlock"] && !UU["after:highlightElement"] && (UU["after:highlightElement"] = jU => {
                UU["after:highlightBlock"](Object.assign({
                  block: jU.el
                }, jU))
              })
            }(UU), OU.push(UU)
          },
          removePlugin: function(UU) {
            const jU = OU.indexOf(UU); - 1 !== jU && OU.splice(jU, 1)
          }
        }), UU.debugMode = function() {
          pU = !1
        }, UU.safeMode = function() {
          pU = !0
        }, UU.versionString = "11.11.1", UU.regex = {
          concat: JU,
          lookahead: uU,
          either: WU,
          optional: lU,
          anyNumberOfTimes: AU
        };
        for (const eU in yU) "object" === typeof yU[eU] && jU(yU[eU]);
        return Object.assign(UU, yU), UU
      },
      uj = qj({});
    uj.newInstance = () => qj({}), UU.exports = uj, uj.HighlightJS = uj, uj.default = uj
  },
  7881: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = eU(7887)
  },
  7893: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU
    });
    const nU = "[A-Za-z$_][0-9A-Za-z$_]*",
      FU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      OU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      TU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      wU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      qU = [].concat(TU, pU, KU);

    function uU(UU) {
      const jU = UU.regex,
        eU = nU,
        uU = "<>",
        AU = "</>",
        lU = {
          Bu: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, jU) => {
            const eU = UU[0].length + UU.index,
              nU = UU.input[eU];
            if ("<" === nU || "," === nU) return void jU.ignoreMatch();
            let FU;
            ">" === nU && (((UU, jU) => {
              let {
                after: eU
              } = jU;
              const nU = "</" + UU[0].slice(1);
              return -1 !== UU.input.indexOf(nU, eU)
            })(UU, {
              after: eU
            }) || jU.ignoreMatch());
            const OU = UU.input.substring(eU);
            ((FU = OU.match(/^\s*=/)) || (FU = OU.match(/^\s+extends\s+/)) && 0 === FU.index) && jU.ignoreMatch()
          }
        },
        JU = {
          $pattern: nU,
          keyword: FU,
          literal: OU,
          built_in: qU,
          "variable.language": wU
        },
        WU = "[0-9](_?[0-9])*",
        aU = `\\.(${WU})`,
        zU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        fU = {
          className: "number",
          variants: [{
            Bu: `(\\b(${zU})((${aU})|\\.)?|(${aU}))[eE][+-]?(${WU})\\b`
          }, {
            Bu: `\\b(${zU})\\b((${aU})\\b|\\.)?|(${aU})\\b`
          }, {
            Bu: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Bu: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Bu: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Bu: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Bu: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        tU = {
          className: "subst",
          Bu: "\\$\\{",
          end: "\\}",
          keywords: JU,
          contains: []
        },
        HU = {
          Bu: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "xml"
          }
        },
        DU = {
          Bu: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "css"
          }
        },
        RU = {
          Bu: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "graphql"
          }
        },
        LU = {
          className: "string",
          Bu: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, tU]
        },
        SU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Bu: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Bu: "@[A-Za-z]+"
              }, {
                className: "type",
                Bu: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Bu: eU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Bu: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        cU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, HU, DU, RU, LU, {
          match: /\$\d+/
        }, fU];
      tU.contains = cU.concat({
        Bu: /\{/,
        end: /\}/,
        keywords: JU,
        contains: ["self"].concat(cU)
      });
      const NU = [].concat(SU, tU.contains),
        XU = NU.concat([{
          Bu: /(\s*)\(/,
          end: /\)/,
          keywords: JU,
          contains: ["self"].concat(NU)
        }]),
        oU = {
          className: "params",
          Bu: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JU,
          contains: XU
        },
        EU = {
          variants: [{
            match: [/class/, /\s+/, eU, /\s+/, /extends/, /\s+/, jU.concat(eU, "(", jU.concat(/\./, eU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        BU = {
          relevance: 0,
          match: jU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pU, ...KU]
          }
        },
        ZU = {
          variants: [{
            match: [/function/, /\s+/, eU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [oU],
          illegal: /%/
        };
      const rU = {
        match: jU.concat(/\b/, (YU = [...TU, "super", "import"].map((UU => `${UU}\\s*\\(`)), jU.concat("(?!", YU.join("|"), ")")), eU, jU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var YU;
      const IU = {
          Bu: jU.concat(/\./, jU.lookahead(jU.concat(eU, /(?![0-9A-Za-z$_(])/))),
          end: eU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        GU = {
          match: [/get|set/, /\s+/, eU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Bu: /\(\)/
          }, oU]
        },
        hU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        VU = {
          match: [/const|var|let/, /\s+/, eU, /\s*/, /=\s*/, /(async\s*)?/, jU.lookahead(hU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [oU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JU,
        exports: {
          PARAMS_CONTAINS: XU,
          CLASS_REFERENCE: BU
        },
        illegal: /#(?![$_A-z])/,
        contains: [UU.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Bu: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, HU, DU, RU, LU, SU, {
          match: /\$\d+/
        }, fU, BU, {
          scope: "attr",
          match: eU + jU.lookahead(":"),
          relevance: 0
        }, VU, {
          Bu: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [SU, UU.REGEXP_MODE, {
            className: "function",
            Bu: hU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Bu: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Bu: /\(\s*\)/,
                skip: !0
              }, {
                Bu: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JU,
                contains: XU
              }]
            }]
          }, {
            Bu: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Bu: uU,
              end: AU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Bu: lU.Bu,
              "on:begin": lU.isTrulyOpeningTag,
              end: lU.end
            }],
            subLanguage: "xml",
            contains: [{
              Bu: lU.Bu,
              end: lU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ZU, {
          beginKeywords: "while if switch catch for"
        }, {
          Bu: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [oU, UU.inherit(UU.TITLE_MODE, {
            Bu: eU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, IU, {
          match: "\\$" + eU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [oU]
        }, rU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, EU, GU, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7898: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    const nU = "[A-Za-z$_][0-9A-Za-z$_]*",
      FU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      OU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      TU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      wU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      qU = [].concat(TU, pU, KU);

    function uU(UU) {
      const jU = UU.regex,
        eU = nU,
        uU = "<>",
        AU = "</>",
        lU = {
          Bu: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, jU) => {
            const eU = UU[0].length + UU.index,
              nU = UU.input[eU];
            if ("<" === nU || "," === nU) return void jU.ignoreMatch();
            let FU;
            ">" === nU && (((UU, jU) => {
              let {
                after: eU
              } = jU;
              const nU = "</" + UU[0].slice(1);
              return -1 !== UU.input.indexOf(nU, eU)
            })(UU, {
              after: eU
            }) || jU.ignoreMatch());
            const OU = UU.input.substring(eU);
            ((FU = OU.match(/^\s*=/)) || (FU = OU.match(/^\s+extends\s+/)) && 0 === FU.index) && jU.ignoreMatch()
          }
        },
        JU = {
          $pattern: nU,
          keyword: FU,
          literal: OU,
          built_in: qU,
          "variable.language": wU
        },
        WU = "[0-9](_?[0-9])*",
        aU = `\\.(${WU})`,
        zU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        fU = {
          className: "number",
          variants: [{
            Bu: `(\\b(${zU})((${aU})|\\.)?|(${aU}))[eE][+-]?(${WU})\\b`
          }, {
            Bu: `\\b(${zU})\\b((${aU})\\b|\\.)?|(${aU})\\b`
          }, {
            Bu: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Bu: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Bu: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Bu: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Bu: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        tU = {
          className: "subst",
          Bu: "\\$\\{",
          end: "\\}",
          keywords: JU,
          contains: []
        },
        HU = {
          Bu: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "xml"
          }
        },
        DU = {
          Bu: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "css"
          }
        },
        RU = {
          Bu: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, tU],
            subLanguage: "graphql"
          }
        },
        LU = {
          className: "string",
          Bu: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, tU]
        },
        SU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Bu: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Bu: "@[A-Za-z]+"
              }, {
                className: "type",
                Bu: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Bu: eU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Bu: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        cU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, HU, DU, RU, LU, {
          match: /\$\d+/
        }, fU];
      tU.contains = cU.concat({
        Bu: /\{/,
        end: /\}/,
        keywords: JU,
        contains: ["self"].concat(cU)
      });
      const NU = [].concat(SU, tU.contains),
        XU = NU.concat([{
          Bu: /(\s*)\(/,
          end: /\)/,
          keywords: JU,
          contains: ["self"].concat(NU)
        }]),
        oU = {
          className: "params",
          Bu: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JU,
          contains: XU
        },
        EU = {
          variants: [{
            match: [/class/, /\s+/, eU, /\s+/, /extends/, /\s+/, jU.concat(eU, "(", jU.concat(/\./, eU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        BU = {
          relevance: 0,
          match: jU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pU, ...KU]
          }
        },
        ZU = {
          variants: [{
            match: [/function/, /\s+/, eU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [oU],
          illegal: /%/
        };
      const rU = {
        match: jU.concat(/\b/, (YU = [...TU, "super", "import"].map((UU => `${UU}\\s*\\(`)), jU.concat("(?!", YU.join("|"), ")")), eU, jU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var YU;
      const IU = {
          Bu: jU.concat(/\./, jU.lookahead(jU.concat(eU, /(?![0-9A-Za-z$_(])/))),
          end: eU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        GU = {
          match: [/get|set/, /\s+/, eU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Bu: /\(\)/
          }, oU]
        },
        hU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        VU = {
          match: [/const|var|let/, /\s+/, eU, /\s*/, /=\s*/, /(async\s*)?/, jU.lookahead(hU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [oU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JU,
        exports: {
          PARAMS_CONTAINS: XU,
          CLASS_REFERENCE: BU
        },
        illegal: /#(?![$_A-z])/,
        contains: [UU.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Bu: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, HU, DU, RU, LU, SU, {
          match: /\$\d+/
        }, fU, BU, {
          scope: "attr",
          match: eU + jU.lookahead(":"),
          relevance: 0
        }, VU, {
          Bu: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [SU, UU.REGEXP_MODE, {
            className: "function",
            Bu: hU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Bu: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Bu: /\(\s*\)/,
                skip: !0
              }, {
                Bu: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JU,
                contains: XU
              }]
            }]
          }, {
            Bu: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Bu: uU,
              end: AU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Bu: lU.Bu,
              "on:begin": lU.isTrulyOpeningTag,
              end: lU.end
            }],
            subLanguage: "xml",
            contains: [{
              Bu: lU.Bu,
              end: lU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ZU, {
          beginKeywords: "while if switch catch for"
        }, {
          Bu: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [oU, UU.inherit(UU.TITLE_MODE, {
            Bu: eU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, IU, {
          match: "\\$" + eU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [oU]
        }, rU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, EU, GU, {
          match: /\$[(.]/
        }]
      }
    }

    function AU(UU) {
      const jU = UU.regex,
        eU = uU(UU),
        pU = nU,
        KU = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        TU = {
          Bu: [/namespace/, /\s+/, UU.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        AU = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: KU
          },
          contains: [eU.exports.CLASS_REFERENCE]
        },
        lU = {
          $pattern: nU,
          keyword: FU.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: OU,
          built_in: qU.concat(KU),
          "variable.language": wU
        },
        JU = {
          className: "meta",
          Bu: "@" + pU
        },
        WU = (UU, jU, eU) => {
          const nU = UU.contains.findIndex((UU => UU.label === jU));
          if (-1 === nU) throw new Error("can not find mode to replace");
          UU.contains.splice(nU, 1, eU)
        };
      Object.assign(eU.keywords, lU), eU.exports.PARAMS_CONTAINS.push(JU);
      const aU = eU.contains.find((UU => "attr" === UU.scope)),
        zU = Object.assign({}, aU, {
          match: jU.concat(pU, jU.lookahead(/\s*\?:/))
        });
      eU.exports.PARAMS_CONTAINS.push([eU.exports.CLASS_REFERENCE, aU, zU]), eU.contains = eU.contains.concat([JU, TU, AU, zU]), WU(eU, "shebang", UU.SHEBANG()), WU(eU, "use_strict", {
        className: "meta",
        relevance: 10,
        Bu: /^\s*['"]use strict['"]/
      });
      return eU.contains.find((UU => "func.def" === UU.label)).relevance = 0, Object.assign(eU, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), eU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);