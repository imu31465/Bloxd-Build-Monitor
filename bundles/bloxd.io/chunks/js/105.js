export const id = 105;
export const ids = [105];
export const modules = {
  6360: UU => {
    function uU(UU) {
      return UU instanceof Map ? UU.clear = UU.delete = UU.set = function() {
        throw new Error("map is read-only")
      } : UU instanceof Set && (UU.add = UU.clear = UU.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(UU), Object.getOwnPropertyNames(UU).forEach((FU => {
        const tU = UU[FU],
          aU = typeof tU;
        "object" !== aU && "function" !== aU || Object.isFrozen(tU) || uU(tU)
      })), UU
    }
    class FU {
      constructor(UU) {
        void 0 === UU.data && (UU.data = {}), this.data = UU.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function tU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function aU(UU) {
      const uU = Object.create(null);
      for (const gU in UU) uU[gU] = UU[gU];
      for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
      return tU.forEach((function(UU) {
        for (const FU in UU) uU[FU] = UU[FU]
      })), uU
    }
    const gU = UU => !!UU.scope;
    class pU {
      constructor(UU, uU) {
        this.buffer = "", this.classPrefix = uU.classPrefix, UU.walk(this)
      }
      addText(UU) {
        this.buffer += tU(UU)
      }
      openNode(UU) {
        if (!gU(UU)) return;
        const uU = ((UU, uU) => {
          let {
            prefix: FU
          } = uU;
          if (UU.startsWith("language:")) return UU.replace("language:", "language-");
          if (UU.includes(".")) {
            const uU = UU.split(".");
            return [`${FU}${uU.shift()}`, ...uU.map(((UU, uU) => `${UU}${"_".repeat(uU+1)}`))].join(" ")
          }
          return `${FU}${UU}`
        })(UU.scope, {
          prefix: this.classPrefix
        });
        this.span(uU)
      }
      closeNode(UU) {
        gU(UU) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(UU) {
        this.buffer += `<span class="${UU}">`
      }
    }
    const nU = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const uU = {
        children: []
      };
      return Object.assign(uU, UU), uU
    };
    class NU {
      constructor() {
        this.fC = nU(), this.stack = [this.fC]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.fC
      }
      add(UU) {
        this.top.children.push(UU)
      }
      openNode(UU) {
        const uU = nU({
          scope: UU
        });
        this.add(uU), this.stack.push(uU)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.fC, null, 4)
      }
      walk(UU) {
        return this.constructor._walk(UU, this.fC)
      }
      static _walk(UU, uU) {
        return "string" === typeof uU ? UU.addText(uU) : uU.children && (UU.openNode(uU), uU.children.forEach((uU => this._walk(UU, uU))), UU.closeNode(uU)), UU
      }
      static _collapse(UU) {
        "string" !== typeof UU && UU.children && (UU.children.every((UU => "string" === typeof UU)) ? UU.children = [UU.children.join("")] : UU.children.forEach((UU => {
          NU._collapse(UU)
        })))
      }
    }
    class dU extends NU {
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
      __addSublanguage(UU, uU) {
        const FU = UU.root;
        uU && (FU.scope = `language:${uU}`), this.add(FU)
      }
      toHTML() {
        return new pU(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function AU(UU) {
      return UU ? "string" === typeof UU ? UU : UU.source : null
    }

    function oU(UU) {
      return xU("(?=", UU, ")")
    }

    function WU(UU) {
      return xU("(?:", UU, ")*")
    }

    function KU(UU) {
      return xU("(?:", UU, ")?")
    }

    function xU() {
      for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
      return uU.map((UU => AU(UU))).join("")
    }

    function LU() {
      for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
      const tU = function(UU) {
        const uU = UU[UU.length - 1];
        return "object" === typeof uU && uU.constructor === Object ? (UU.splice(UU.length - 1, 1), uU) : {}
      }(uU);
      return "(" + (tU.capture ? "" : "?:") + uU.map((UU => AU(UU))).join("|") + ")"
    }

    function eU(UU) {
      return new RegExp(UU.toString() + "|").exec("").length - 1
    }
    const bU = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function qU(UU, uU) {
      let {
        joinWith: FU
      } = uU, tU = 0;
      return UU.map((UU => {
        tU += 1;
        const uU = tU;
        let FU = AU(UU),
          aU = "";
        for (; FU.length > 0;) {
          const UU = bU.exec(FU);
          if (!UU) {
            aU += FU;
            break
          }
          aU += FU.substring(0, UU.index), FU = FU.substring(UU.index + UU[0].length), "\\" === UU[0][0] && UU[1] ? aU += "\\" + String(Number(UU[1]) + uU) : (aU += UU[0], "(" === UU[0] && tU++)
        }
        return aU
      })).map((UU => `(${UU})`)).join(FU)
    }
    const CU = "[a-zA-Z]\\w*",
      vU = "[a-zA-Z_]\\w*",
      iU = "\\b\\d+(\\.\\d+)?",
      sU = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      GU = "\\b(0b[01]+)",
      PU = {
        co: "\\\\[\\s\\S]",
        relevance: 0
      },
      hU = {
        scope: "string",
        co: "'",
        end: "'",
        illegal: "\\n",
        contains: [PU]
      },
      EU = {
        scope: "string",
        co: '"',
        end: '"',
        illegal: "\\n",
        contains: [PU]
      },
      yU = function(UU, uU) {
        const FU = aU({
          scope: "comment",
          co: UU,
          end: uU,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        FU.contains.push({
          scope: "doctag",
          co: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const tU = LU("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return FU.contains.push({
          co: xU(/[ ]+/, "(", tU, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), FU
      },
      cU = yU("//", "$"),
      zU = yU("/\\*", "\\*/"),
      JU = yU("#", "$"),
      SU = {
        scope: "number",
        co: iU,
        relevance: 0
      },
      ZU = {
        scope: "number",
        co: sU,
        relevance: 0
      },
      jU = {
        scope: "number",
        co: GU,
        relevance: 0
      },
      QU = {
        scope: "regexp",
        co: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [PU, {
          co: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [PU]
        }]
      },
      rU = {
        scope: "title",
        co: CU,
        relevance: 0
      },
      IU = {
        scope: "title",
        co: vU,
        relevance: 0
      },
      kU = {
        co: "\\.\\s*" + vU,
        relevance: 0
      };
    var BU = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: hU,
      BACKSLASH_ESCAPE: PU,
      BINARY_NUMBER_MODE: jU,
      BINARY_NUMBER_RE: GU,
      COMMENT: yU,
      C_BLOCK_COMMENT_MODE: zU,
      C_LINE_COMMENT_MODE: cU,
      C_NUMBER_MODE: ZU,
      C_NUMBER_RE: sU,
      END_SAME_AS_BEGIN: function(UU) {
        return Object.assign(UU, {
          "on:begin": (UU, uU) => {
            uU.data._beginMatch = UU[1]
          },
          "on:end": (UU, uU) => {
            uU.data._beginMatch !== UU[1] && uU.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: JU,
      IDENT_RE: CU,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: kU,
      NUMBER_MODE: SU,
      NUMBER_RE: iU,
      PHRASAL_WORDS_MODE: {
        co: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: EU,
      REGEXP_MODE: QU,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const uU = /^#![ ]*\//;
        return UU.binary && (UU.co = xU(uU, /.*\b/, UU.binary, /\b.*/)), aU({
          scope: "meta",
          co: uU,
          end: /$/,
          relevance: 0,
          "on:begin": (UU, uU) => {
            0 !== UU.index && uU.ignoreMatch()
          }
        }, UU)
      },
      TITLE_MODE: rU,
      UNDERSCORE_IDENT_RE: vU,
      UNDERSCORE_TITLE_MODE: IU
    });

    function MU(UU, uU) {
      "." === UU.input[UU.index - 1] && uU.ignoreMatch()
    }

    function XU(UU, uU) {
      void 0 !== UU.className && (UU.scope = UU.className, delete UU.className)
    }

    function RU(UU, uU) {
      uU && UU.beginKeywords && (UU.co = "\\b(" + UU.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", UU.__beforeBegin = MU, UU.keywords = UU.keywords || UU.beginKeywords, delete UU.beginKeywords, void 0 === UU.relevance && (UU.relevance = 0))
    }

    function fU(UU, uU) {
      Array.isArray(UU.illegal) && (UU.illegal = LU(...UU.illegal))
    }

    function lU(UU, uU) {
      if (UU.match) {
        if (UU.co || UU.end) throw new Error("begin & end are not supported with match");
        UU.co = UU.match, delete UU.match
      }
    }

    function OU(UU, uU) {
      void 0 === UU.relevance && (UU.relevance = 1)
    }
    const TU = (UU, uU) => {
        if (!UU.beforeMatch) return;
        if (UU.starts) throw new Error("beforeMatch cannot be used with starts");
        const FU = Object.assign({}, UU);
        Object.keys(UU).forEach((uU => {
          delete UU[uU]
        })), UU.keywords = FU.keywords, UU.co = xU(FU.beforeMatch, oU(FU.co)), UU.starts = {
          relevance: 0,
          contains: [Object.assign(FU, {
            endsParent: !0
          })]
        }, UU.relevance = 0, delete FU.beforeMatch
      },
      HU = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function mU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const tU = Object.create(null);
      return "string" === typeof UU ? aU(FU, UU.split(" ")) : Array.isArray(UU) ? aU(FU, UU) : Object.keys(UU).forEach((function(FU) {
        Object.assign(tU, mU(UU[FU], uU, FU))
      })), tU;

      function aU(UU, FU) {
        uU && (FU = FU.map((UU => UU.toLowerCase()))), FU.forEach((function(uU) {
          const FU = uU.split("|");
          tU[FU[0]] = [UU, wU(FU[0], FU[1])]
        }))
      }
    }

    function wU(UU, uU) {
      return uU ? Number(uU) : function(UU) {
        return HU.includes(UU.toLowerCase())
      }(UU) ? 0 : 1
    }
    const YU = {},
      VU = UU => {
        console.error(UU)
      },
      DU = function(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        console.log(`WARN: ${UU}`, ...FU)
      },
      Uu = (UU, uU) => {
        YU[`${UU}/${uU}`] || (console.log(`Deprecated as of ${UU}. ${uU}`), YU[`${UU}/${uU}`] = !0)
      },
      uu = new Error;

    function Fu(UU, uU, FU) {
      let {
        key: tU
      } = FU, aU = 0;
      const gU = UU[tU],
        pU = {},
        nU = {};
      for (let NU = 1; NU <= uU.length; NU++) nU[NU + aU] = gU[NU], pU[NU + aU] = !0, aU += eU(uU[NU - 1]);
      UU[tU] = nU, UU[tU]._emit = pU, UU[tU]._multi = !0
    }

    function tu(UU) {
      ! function(UU) {
        UU.scope && "object" === typeof UU.scope && null !== UU.scope && (UU.beginScope = UU.scope, delete UU.scope)
      }(UU), "string" === typeof UU.beginScope && (UU.beginScope = {
          _wrap: UU.beginScope
        }), "string" === typeof UU.endScope && (UU.endScope = {
          _wrap: UU.endScope
        }),
        function(UU) {
          if (Array.isArray(UU.co)) {
            if (UU.skip || UU.excludeBegin || UU.returnBegin) throw VU("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), uu;
            if ("object" !== typeof UU.beginScope || null === UU.beginScope) throw VU("beginScope must be object"), uu;
            Fu(UU, UU.co, {
              key: "beginScope"
            }), UU.co = qU(UU.co, {
              joinWith: ""
            })
          }
        }(UU),
        function(UU) {
          if (Array.isArray(UU.end)) {
            if (UU.skip || UU.excludeEnd || UU.returnEnd) throw VU("skip, excludeEnd, returnEnd not compatible with endScope: {}"), uu;
            if ("object" !== typeof UU.endScope || null === UU.endScope) throw VU("endScope must be object"), uu;
            Fu(UU, UU.end, {
              key: "endScope"
            }), UU.end = qU(UU.end, {
              joinWith: ""
            })
          }
        }(UU)
    }

    function au(UU) {
      function uU(uU, FU) {
        return new RegExp(AU(uU), "m" + (UU.case_insensitive ? "i" : "") + (UU.unicodeRegex ? "u" : "") + (FU ? "g" : ""))
      }
      class FU {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(UU, uU) {
          uU.position = this.position++, this.matchIndexes[this.matchAt] = uU, this.regexes.push([uU, UU]), this.matchAt += eU(UU) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const UU = this.regexes.map((UU => UU[1]));
          this.matcherRe = uU(qU(UU, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(UU) {
          this.matcherRe.lastIndex = this.lastIndex;
          const uU = this.matcherRe.exec(UU);
          if (!uU) return null;
          const FU = uU.findIndex(((UU, uU) => uU > 0 && void 0 !== UU)),
            tU = this.matchIndexes[FU];
          return uU.splice(0, FU), Object.assign(uU, tU)
        }
      }
      class tU {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(UU) {
          if (this.multiRegexes[UU]) return this.multiRegexes[UU];
          const uU = new FU;
          return this.rules.slice(UU).forEach((UU => {
            let [FU, tU] = UU;
            return uU.addRule(FU, tU)
          })), uU.compile(), this.multiRegexes[UU] = uU, uU
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(UU, uU) {
          this.rules.push([UU, uU]), "co" === uU.type && this.count++
        }
        exec(UU) {
          const uU = this.getMatcher(this.regexIndex);
          uU.lastIndex = this.lastIndex;
          let FU = uU.exec(UU);
          if (this.resumingScanAtSamePosition())
            if (FU && FU.index === this.lastIndex);
            else {
              const uU = this.getMatcher(0);
              uU.lastIndex = this.lastIndex + 1, FU = uU.exec(UU)
            } return FU && (this.regexIndex += FU.position + 1, this.regexIndex === this.count && this.considerAll()), FU
        }
      }
      if (UU.compilerExtensions || (UU.compilerExtensions = []), UU.contains && UU.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return UU.classNameAliases = aU(UU.classNameAliases || {}),
        function FU(gU, pU) {
          const nU = gU;
          if (gU.isCompiled) return nU;
          [XU, lU, tu, TU].forEach((UU => UU(gU, pU))), UU.compilerExtensions.forEach((UU => UU(gU, pU))), gU.__beforeBegin = null, [RU, fU, OU].forEach((UU => UU(gU, pU))), gU.isCompiled = !0;
          let NU = null;
          return "object" === typeof gU.keywords && gU.keywords.$pattern && (gU.keywords = Object.assign({}, gU.keywords), NU = gU.keywords.$pattern, delete gU.keywords.$pattern), NU = NU || /\w+/, gU.keywords && (gU.keywords = mU(gU.keywords, UU.case_insensitive)), nU.keywordPatternRe = uU(NU, !0), pU && (gU.co || (gU.co = /\B|\b/), nU.beginRe = uU(nU.co), gU.end || gU.endsWithParent || (gU.end = /\B|\b/), gU.end && (nU.endRe = uU(nU.end)), nU.terminatorEnd = AU(nU.end) || "", gU.endsWithParent && pU.terminatorEnd && (nU.terminatorEnd += (gU.end ? "|" : "") + pU.terminatorEnd)), gU.illegal && (nU.illegalRe = uU(gU.illegal)), gU.contains || (gU.contains = []), gU.contains = [].concat(...gU.contains.map((function(UU) {
            return function(UU) {
              UU.variants && !UU.cachedVariants && (UU.cachedVariants = UU.variants.map((function(uU) {
                return aU(UU, {
                  variants: null
                }, uU)
              })));
              if (UU.cachedVariants) return UU.cachedVariants;
              if (gu(UU)) return aU(UU, {
                starts: UU.starts ? aU(UU.starts) : null
              });
              if (Object.isFrozen(UU)) return aU(UU);
              return UU
            }("self" === UU ? gU : UU)
          }))), gU.contains.forEach((function(UU) {
            FU(UU, nU)
          })), gU.starts && FU(gU.starts, pU), nU.matcher = function(UU) {
            const uU = new tU;
            return UU.contains.forEach((UU => uU.addRule(UU.co, {
              rule: UU,
              type: "co"
            }))), UU.terminatorEnd && uU.addRule(UU.terminatorEnd, {
              type: "end"
            }), UU.illegal && uU.addRule(UU.illegal, {
              type: "illegal"
            }), uU
          }(nU), nU
        }(UU)
    }

    function gu(UU) {
      return !!UU && (UU.endsWithParent || gu(UU.starts))
    }
    class pu extends Error {
      constructor(UU, uU) {
        super(UU), this.name = "HTMLInjectionError", this.html = uU
      }
    }
    const nu = tU,
      Nu = aU,
      du = Symbol("nomatch"),
      Au = function(UU) {
        const tU = Object.create(null),
          aU = Object.create(null),
          gU = [];
        let pU = !0;
        const nU = "Could not find the language '{}', did you forget to load/include a language module?",
          NU = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let AU = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: dU
        };

        function eU(UU) {
          return AU.noHighlightRe.test(UU)
        }

        function bU(UU, uU, FU) {
          let tU = "",
            aU = "";
          "object" === typeof uU ? (tU = UU, FU = uU.ignoreIllegals, aU = uU.language) : (Uu("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Uu("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), aU = UU, tU = uU), void 0 === FU && (FU = !0);
          const gU = {
            code: tU,
            language: aU
          };
          EU("before:highlight", gU);
          const pU = gU.result ? gU.result : qU(gU.language, gU.code, FU);
          return pU.code = gU.code, EU("after:highlight", pU), pU
        }

        function qU(UU, uU, aU, gU) {
          const NU = Object.create(null);

          function dU() {
            if (!EU.keywords) return void cU.addText(zU);
            let UU = 0;
            EU.keywordPatternRe.lastIndex = 0;
            let uU = EU.keywordPatternRe.exec(zU),
              FU = "";
            for (; uU;) {
              FU += zU.substring(UU, uU.index);
              const aU = sU.case_insensitive ? uU[0].toLowerCase() : uU[0],
                gU = (tU = aU, EU.keywords[tU]);
              if (gU) {
                const [UU, tU] = gU;
                if (cU.addText(FU), FU = "", NU[aU] = (NU[aU] || 0) + 1, NU[aU] <= 7 && (JU += tU), UU.startsWith("_")) FU += uU[0];
                else {
                  const FU = sU.classNameAliases[UU] || UU;
                  WU(uU[0], FU)
                }
              } else FU += uU[0];
              UU = EU.keywordPatternRe.lastIndex, uU = EU.keywordPatternRe.exec(zU)
            }
            var tU;
            FU += zU.substring(UU), cU.addText(FU)
          }

          function oU() {
            null != EU.subLanguage ? function() {
              if ("" === zU) return;
              let UU = null;
              if ("string" === typeof EU.subLanguage) {
                if (!tU[EU.subLanguage]) return void cU.addText(zU);
                UU = qU(EU.subLanguage, zU, !0, yU[EU.subLanguage]), yU[EU.subLanguage] = UU._top
              } else UU = CU(zU, EU.subLanguage.length ? EU.subLanguage : null);
              EU.relevance > 0 && (JU += UU.relevance), cU.__addSublanguage(UU._emitter, UU.language)
            }() : dU(), zU = ""
          }

          function WU(UU, uU) {
            "" !== UU && (cU.startScope(uU), cU.addText(UU), cU.endScope())
          }

          function KU(UU, uU) {
            let FU = 1;
            const tU = uU.length - 1;
            for (; FU <= tU;) {
              if (!UU._emit[FU]) {
                FU++;
                continue
              }
              const tU = sU.classNameAliases[UU[FU]] || UU[FU],
                aU = uU[FU];
              tU ? WU(aU, tU) : (zU = aU, dU(), zU = ""), FU++
            }
          }

          function xU(UU, uU) {
            return UU.scope && "string" === typeof UU.scope && cU.openNode(sU.classNameAliases[UU.scope] || UU.scope), UU.beginScope && (UU.beginScope._wrap ? (WU(zU, sU.classNameAliases[UU.beginScope._wrap] || UU.beginScope._wrap), zU = "") : UU.beginScope._multi && (KU(UU.beginScope, uU), zU = "")), EU = Object.create(UU, {
              parent: {
                value: EU
              }
            }), EU
          }

          function LU(UU, uU, tU) {
            let aU = function(UU, uU) {
              const FU = UU && UU.exec(uU);
              return FU && 0 === FU.index
            }(UU.endRe, tU);
            if (aU) {
              if (UU["on:end"]) {
                const tU = new FU(UU);
                UU["on:end"](uU, tU), tU.isMatchIgnored && (aU = !1)
              }
              if (aU) {
                for (; UU.endsParent && UU.parent;) UU = UU.parent;
                return UU
              }
            }
            if (UU.endsWithParent) return LU(UU.parent, uU, tU)
          }

          function eU(UU) {
            return 0 === EU.matcher.regexIndex ? (zU += UU[0], 1) : (jU = !0, 0)
          }

          function bU(UU) {
            const FU = UU[0],
              tU = uU.substring(UU.index),
              aU = LU(EU, UU, tU);
            if (!aU) return du;
            const gU = EU;
            EU.endScope && EU.endScope._wrap ? (oU(), WU(FU, EU.endScope._wrap)) : EU.endScope && EU.endScope._multi ? (oU(), KU(EU.endScope, UU)) : gU.skip ? zU += FU : (gU.returnEnd || gU.excludeEnd || (zU += FU), oU(), gU.excludeEnd && (zU = FU));
            do {
              EU.scope && cU.closeNode(), EU.skip || EU.subLanguage || (JU += EU.relevance), EU = EU.parent
            } while (EU !== aU.parent);
            return aU.starts && xU(aU.starts, UU), gU.returnEnd ? 0 : FU.length
          }
          let vU = {};

          function iU(tU, gU) {
            const nU = gU && gU[0];
            if (zU += tU, null == nU) return oU(), 0;
            if ("co" === vU.type && "end" === gU.type && vU.index === gU.index && "" === nU) {
              if (zU += uU.slice(gU.index, gU.index + 1), !pU) {
                const uU = new Error(`0 width match regex (${UU})`);
                throw uU.languageName = UU, uU.badRule = vU.rule, uU
              }
              return 1
            }
            if (vU = gU, "co" === gU.type) return function(UU) {
              const uU = UU[0],
                tU = UU.rule,
                aU = new FU(tU),
                gU = [tU.__beforeBegin, tU["on:begin"]];
              for (const FU of gU)
                if (FU && (FU(UU, aU), aU.isMatchIgnored)) return eU(uU);
              return tU.skip ? zU += uU : (tU.excludeBegin && (zU += uU), oU(), tU.returnBegin || tU.excludeBegin || (zU = uU)), xU(tU, UU), tU.returnBegin ? 0 : uU.length
            }(gU);
            if ("illegal" === gU.type && !aU) {
              const UU = new Error('Illegal lexeme "' + nU + '" for mode "' + (EU.scope || "<unnamed>") + '"');
              throw UU.mode = EU, UU
            }
            if ("end" === gU.type) {
              const UU = bU(gU);
              if (UU !== du) return UU
            }
            if ("illegal" === gU.type && "" === nU) return zU += "\n", 1;
            if (ZU > 1e5 && ZU > 3 * gU.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return zU += nU, nU.length
          }
          const sU = GU(UU);
          if (!sU) throw VU(nU.replace("{}", UU)), new Error('Unknown language: "' + UU + '"');
          const PU = au(sU);
          let hU = "",
            EU = gU || PU;
          const yU = {},
            cU = new AU.__emitter(AU);
          ! function() {
            const UU = [];
            for (let uU = EU; uU !== sU; uU = uU.parent) uU.scope && UU.unshift(uU.scope);
            UU.forEach((UU => cU.openNode(UU)))
          }();
          let zU = "",
            JU = 0,
            SU = 0,
            ZU = 0,
            jU = !1;
          try {
            if (sU.__emitTokens) sU.__emitTokens(uU, cU);
            else {
              for (EU.matcher.considerAll();;) {
                ZU++, jU ? jU = !1 : EU.matcher.considerAll(), EU.matcher.lastIndex = SU;
                const UU = EU.matcher.exec(uU);
                if (!UU) break;
                const FU = iU(uU.substring(SU, UU.index), UU);
                SU = UU.index + FU
              }
              iU(uU.substring(SU))
            }
            return cU.finalize(), hU = cU.toHTML(), {
              language: UU,
              value: hU,
              relevance: JU,
              illegal: !1,
              _emitter: cU,
              _top: EU
            }
          } catch (QU) {
            if (QU.message && QU.message.includes("Illegal")) return {
              language: UU,
              value: nu(uU),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: QU.message,
                index: SU,
                context: uU.slice(SU - 100, SU + 100),
                mode: QU.mode,
                resultSoFar: hU
              },
              _emitter: cU
            };
            if (pU) return {
              language: UU,
              value: nu(uU),
              illegal: !1,
              relevance: 0,
              errorRaised: QU,
              _emitter: cU,
              _top: EU
            };
            throw QU
          }
        }

        function CU(UU, uU) {
          uU = uU || AU.languages || Object.keys(tU);
          const FU = function(UU) {
              const uU = {
                value: nu(UU),
                illegal: !1,
                relevance: 0,
                _top: NU,
                _emitter: new AU.__emitter(AU)
              };
              return uU._emitter.addText(UU), uU
            }(UU),
            aU = uU.filter(GU).filter(hU).map((uU => qU(uU, UU, !1)));
          aU.unshift(FU);
          const gU = aU.sort(((UU, uU) => {
              if (UU.relevance !== uU.relevance) return uU.relevance - UU.relevance;
              if (UU.language && uU.language) {
                if (GU(UU.language).supersetOf === uU.language) return 1;
                if (GU(uU.language).supersetOf === UU.language) return -1
              }
              return 0
            })),
            [pU, nU] = gU,
            dU = pU;
          return dU.secondBest = nU, dU
        }

        function vU(UU) {
          let uU = null;
          const FU = function(UU) {
            let uU = UU.className + " ";
            uU += UU.parentNode ? UU.parentNode.className : "";
            const FU = AU.languageDetectRe.exec(uU);
            if (FU) {
              const uU = GU(FU[1]);
              return uU || (DU(nU.replace("{}", FU[1])), DU("Falling back to no-highlight mode for this block.", UU)), uU ? FU[1] : "no-highlight"
            }
            return uU.split(/\s+/).find((UU => eU(UU) || GU(UU)))
          }(UU);
          if (eU(FU)) return;
          if (EU("before:highlightElement", {
              el: UU,
              language: FU
            }), UU.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", UU);
          if (UU.children.length > 0 && (AU.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(UU)), AU.throwUnescapedHTML)) {
            throw new pu("One of your code blocks includes unescaped HTML.", UU.innerHTML)
          }
          uU = UU;
          const tU = uU.textContent,
            gU = FU ? bU(tU, {
              language: FU,
              ignoreIllegals: !0
            }) : CU(tU);
          UU.innerHTML = gU.value, UU.dataset.highlighted = "yes",
            function(UU, uU, FU) {
              const tU = uU && aU[uU] || FU;
              UU.classList.add("hljs"), UU.classList.add(`language-${tU}`)
            }(UU, FU, gU.language), UU.result = {
              language: gU.language,
              re: gU.relevance,
              relevance: gU.relevance
            }, gU.secondBest && (UU.secondBest = {
              language: gU.secondBest.language,
              relevance: gU.secondBest.relevance
            }), EU("after:highlightElement", {
              el: UU,
              result: gU,
              text: tU
            })
        }
        let iU = !1;

        function sU() {
          if ("loading" === document.readyState) return iU || window.addEventListener("DOMContentLoaded", (function() {
            sU()
          }), !1), void(iU = !0);
          document.querySelectorAll(AU.cssSelector).forEach(vU)
        }

        function GU(UU) {
          return UU = (UU || "").toLowerCase(), tU[UU] || tU[aU[UU]]
        }

        function PU(UU, uU) {
          let {
            languageName: FU
          } = uU;
          "string" === typeof UU && (UU = [UU]), UU.forEach((UU => {
            aU[UU.toLowerCase()] = FU
          }))
        }

        function hU(UU) {
          const uU = GU(UU);
          return uU && !uU.disableAutodetect
        }

        function EU(UU, uU) {
          const FU = UU;
          gU.forEach((function(UU) {
            UU[FU] && UU[FU](uU)
          }))
        }
        Object.assign(UU, {
          highlight: bU,
          highlightAuto: CU,
          highlightAll: sU,
          highlightElement: vU,
          highlightBlock: function(UU) {
            return Uu("10.7.0", "highlightBlock will be removed entirely in v12.0"), Uu("10.7.0", "Please use highlightElement now."), vU(UU)
          },
          configure: function(UU) {
            AU = Nu(AU, UU)
          },
          initHighlighting: () => {
            sU(), Uu("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            sU(), Uu("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(uU, FU) {
            let aU = null;
            try {
              aU = FU(UU)
            } catch (gU) {
              if (VU("Language definition for '{}' could not be registered.".replace("{}", uU)), !pU) throw gU;
              VU(gU), aU = NU
            }
            aU.name || (aU.name = uU), tU[uU] = aU, aU.rawDefinition = FU.bind(null, UU), aU.aliases && PU(aU.aliases, {
              languageName: uU
            })
          },
          unregisterLanguage: function(UU) {
            delete tU[UU];
            for (const uU of Object.keys(aU)) aU[uU] === UU && delete aU[uU]
          },
          listLanguages: function() {
            return Object.keys(tU)
          },
          getLanguage: GU,
          registerAliases: PU,
          autoDetection: hU,
          inherit: Nu,
          addPlugin: function(UU) {
            ! function(UU) {
              UU["before:highlightBlock"] && !UU["before:highlightElement"] && (UU["before:highlightElement"] = uU => {
                UU["before:highlightBlock"](Object.assign({
                  block: uU.el
                }, uU))
              }), UU["after:highlightBlock"] && !UU["after:highlightElement"] && (UU["after:highlightElement"] = uU => {
                UU["after:highlightBlock"](Object.assign({
                  block: uU.el
                }, uU))
              })
            }(UU), gU.push(UU)
          },
          removePlugin: function(UU) {
            const uU = gU.indexOf(UU); - 1 !== uU && gU.splice(uU, 1)
          }
        }), UU.debugMode = function() {
          pU = !1
        }, UU.safeMode = function() {
          pU = !0
        }, UU.versionString = "11.11.1", UU.regex = {
          concat: xU,
          lookahead: oU,
          either: LU,
          optional: KU,
          anyNumberOfTimes: WU
        };
        for (const FU in BU) "object" === typeof BU[FU] && uU(BU[FU]);
        return Object.assign(UU, BU), UU
      },
      ou = Au({});
    ou.newInstance = () => Au({}), UU.exports = ou, ou.HighlightJS = ou, ou.default = ou
  },
  6356: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = FU(6360)
  },
  6362: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU
    });
    const tU = "[A-Za-z$_][0-9A-Za-z$_]*",
      aU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      gU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      nU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      NU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      dU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      AU = [].concat(NU, pU, nU);

    function oU(UU) {
      const uU = UU.regex,
        FU = tU,
        oU = "<>",
        WU = "</>",
        KU = {
          co: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, uU) => {
            const FU = UU[0].length + UU.index,
              tU = UU.input[FU];
            if ("<" === tU || "," === tU) return void uU.ignoreMatch();
            let aU;
            ">" === tU && (((UU, uU) => {
              let {
                after: FU
              } = uU;
              const tU = "</" + UU[0].slice(1);
              return -1 !== UU.input.indexOf(tU, FU)
            })(UU, {
              after: FU
            }) || uU.ignoreMatch());
            const gU = UU.input.substring(FU);
            ((aU = gU.match(/^\s*=/)) || (aU = gU.match(/^\s+extends\s+/)) && 0 === aU.index) && uU.ignoreMatch()
          }
        },
        xU = {
          $pattern: tU,
          keyword: aU,
          literal: gU,
          built_in: AU,
          "variable.language": dU
        },
        LU = "[0-9](_?[0-9])*",
        eU = `\\.(${LU})`,
        bU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qU = {
          className: "number",
          variants: [{
            co: `(\\b(${bU})((${eU})|\\.)?|(${eU}))[eE][+-]?(${LU})\\b`
          }, {
            co: `\\b(${bU})\\b((${eU})\\b|\\.)?|(${eU})\\b`
          }, {
            co: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            co: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            co: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            co: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            co: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        CU = {
          className: "subst",
          co: "\\$\\{",
          end: "\\}",
          keywords: xU,
          contains: []
        },
        vU = {
          co: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "xml"
          }
        },
        iU = {
          co: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "css"
          }
        },
        sU = {
          co: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "graphql"
          }
        },
        GU = {
          className: "string",
          co: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, CU]
        },
        PU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              co: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                co: "@[A-Za-z]+"
              }, {
                className: "type",
                co: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                co: FU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                co: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        hU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, vU, iU, sU, GU, {
          match: /\$\d+/
        }, qU];
      CU.contains = hU.concat({
        co: /\{/,
        end: /\}/,
        keywords: xU,
        contains: ["self"].concat(hU)
      });
      const EU = [].concat(PU, CU.contains),
        yU = EU.concat([{
          co: /(\s*)\(/,
          end: /\)/,
          keywords: xU,
          contains: ["self"].concat(EU)
        }]),
        cU = {
          className: "params",
          co: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: xU,
          contains: yU
        },
        zU = {
          variants: [{
            match: [/class/, /\s+/, FU, /\s+/, /extends/, /\s+/, uU.concat(FU, "(", uU.concat(/\./, FU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        JU = {
          relevance: 0,
          match: uU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pU, ...nU]
          }
        },
        SU = {
          variants: [{
            match: [/function/, /\s+/, FU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [cU],
          illegal: /%/
        };
      const ZU = {
        match: uU.concat(/\b/, (jU = [...NU, "super", "import"].map((UU => `${UU}\\s*\\(`)), uU.concat("(?!", jU.join("|"), ")")), FU, uU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jU;
      const QU = {
          co: uU.concat(/\./, uU.lookahead(uU.concat(FU, /(?![0-9A-Za-z$_(])/))),
          end: FU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        rU = {
          match: [/get|set/, /\s+/, FU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            co: /\(\)/
          }, cU]
        },
        IU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        kU = {
          match: [/const|var|let/, /\s+/, FU, /\s*/, /=\s*/, /(async\s*)?/, uU.lookahead(IU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [cU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: xU,
        exports: {
          PARAMS_CONTAINS: yU,
          CLASS_REFERENCE: JU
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
          co: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, vU, iU, sU, GU, PU, {
          match: /\$\d+/
        }, qU, JU, {
          scope: "attr",
          match: FU + uU.lookahead(":"),
          relevance: 0
        }, kU, {
          co: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PU, UU.REGEXP_MODE, {
            className: "function",
            co: IU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                co: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                co: /\(\s*\)/,
                skip: !0
              }, {
                co: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: xU,
                contains: yU
              }]
            }]
          }, {
            co: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              co: oU,
              end: WU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              co: KU.co,
              "on:begin": KU.isTrulyOpeningTag,
              end: KU.end
            }],
            subLanguage: "xml",
            contains: [{
              co: KU.co,
              end: KU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, SU, {
          beginKeywords: "while if switch catch for"
        }, {
          co: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [cU, UU.inherit(UU.TITLE_MODE, {
            co: FU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, QU, {
          match: "\\$" + FU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [cU]
        }, ZU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, zU, rU, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6369: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU
    });
    const tU = "[A-Za-z$_][0-9A-Za-z$_]*",
      aU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      gU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      nU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      NU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      dU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      AU = [].concat(NU, pU, nU);

    function oU(UU) {
      const uU = UU.regex,
        FU = tU,
        oU = "<>",
        WU = "</>",
        KU = {
          co: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, uU) => {
            const FU = UU[0].length + UU.index,
              tU = UU.input[FU];
            if ("<" === tU || "," === tU) return void uU.ignoreMatch();
            let aU;
            ">" === tU && (((UU, uU) => {
              let {
                after: FU
              } = uU;
              const tU = "</" + UU[0].slice(1);
              return -1 !== UU.input.indexOf(tU, FU)
            })(UU, {
              after: FU
            }) || uU.ignoreMatch());
            const gU = UU.input.substring(FU);
            ((aU = gU.match(/^\s*=/)) || (aU = gU.match(/^\s+extends\s+/)) && 0 === aU.index) && uU.ignoreMatch()
          }
        },
        xU = {
          $pattern: tU,
          keyword: aU,
          literal: gU,
          built_in: AU,
          "variable.language": dU
        },
        LU = "[0-9](_?[0-9])*",
        eU = `\\.(${LU})`,
        bU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qU = {
          className: "number",
          variants: [{
            co: `(\\b(${bU})((${eU})|\\.)?|(${eU}))[eE][+-]?(${LU})\\b`
          }, {
            co: `\\b(${bU})\\b((${eU})\\b|\\.)?|(${eU})\\b`
          }, {
            co: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            co: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            co: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            co: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            co: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        CU = {
          className: "subst",
          co: "\\$\\{",
          end: "\\}",
          keywords: xU,
          contains: []
        },
        vU = {
          co: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "xml"
          }
        },
        iU = {
          co: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "css"
          }
        },
        sU = {
          co: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, CU],
            subLanguage: "graphql"
          }
        },
        GU = {
          className: "string",
          co: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, CU]
        },
        PU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              co: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                co: "@[A-Za-z]+"
              }, {
                className: "type",
                co: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                co: FU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                co: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        hU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, vU, iU, sU, GU, {
          match: /\$\d+/
        }, qU];
      CU.contains = hU.concat({
        co: /\{/,
        end: /\}/,
        keywords: xU,
        contains: ["self"].concat(hU)
      });
      const EU = [].concat(PU, CU.contains),
        yU = EU.concat([{
          co: /(\s*)\(/,
          end: /\)/,
          keywords: xU,
          contains: ["self"].concat(EU)
        }]),
        cU = {
          className: "params",
          co: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: xU,
          contains: yU
        },
        zU = {
          variants: [{
            match: [/class/, /\s+/, FU, /\s+/, /extends/, /\s+/, uU.concat(FU, "(", uU.concat(/\./, FU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        JU = {
          relevance: 0,
          match: uU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pU, ...nU]
          }
        },
        SU = {
          variants: [{
            match: [/function/, /\s+/, FU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [cU],
          illegal: /%/
        };
      const ZU = {
        match: uU.concat(/\b/, (jU = [...NU, "super", "import"].map((UU => `${UU}\\s*\\(`)), uU.concat("(?!", jU.join("|"), ")")), FU, uU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jU;
      const QU = {
          co: uU.concat(/\./, uU.lookahead(uU.concat(FU, /(?![0-9A-Za-z$_(])/))),
          end: FU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        rU = {
          match: [/get|set/, /\s+/, FU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            co: /\(\)/
          }, cU]
        },
        IU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        kU = {
          match: [/const|var|let/, /\s+/, FU, /\s*/, /=\s*/, /(async\s*)?/, uU.lookahead(IU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [cU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: xU,
        exports: {
          PARAMS_CONTAINS: yU,
          CLASS_REFERENCE: JU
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
          co: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, vU, iU, sU, GU, PU, {
          match: /\$\d+/
        }, qU, JU, {
          scope: "attr",
          match: FU + uU.lookahead(":"),
          relevance: 0
        }, kU, {
          co: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PU, UU.REGEXP_MODE, {
            className: "function",
            co: IU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                co: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                co: /\(\s*\)/,
                skip: !0
              }, {
                co: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: xU,
                contains: yU
              }]
            }]
          }, {
            co: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              co: oU,
              end: WU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              co: KU.co,
              "on:begin": KU.isTrulyOpeningTag,
              end: KU.end
            }],
            subLanguage: "xml",
            contains: [{
              co: KU.co,
              end: KU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, SU, {
          beginKeywords: "while if switch catch for"
        }, {
          co: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [cU, UU.inherit(UU.TITLE_MODE, {
            co: FU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, QU, {
          match: "\\$" + FU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [cU]
        }, ZU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, zU, rU, {
          match: /\$[(.]/
        }]
      }
    }

    function WU(UU) {
      const uU = UU.regex,
        FU = oU(UU),
        pU = tU,
        nU = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        NU = {
          co: [/namespace/, /\s+/, UU.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        WU = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: nU
          },
          contains: [FU.exports.CLASS_REFERENCE]
        },
        KU = {
          $pattern: tU,
          keyword: aU.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: gU,
          built_in: AU.concat(nU),
          "variable.language": dU
        },
        xU = {
          className: "meta",
          co: "@" + pU
        },
        LU = (UU, uU, FU) => {
          const tU = UU.contains.findIndex((UU => UU.label === uU));
          if (-1 === tU) throw new Error("can not find mode to replace");
          UU.contains.splice(tU, 1, FU)
        };
      Object.assign(FU.keywords, KU), FU.exports.PARAMS_CONTAINS.push(xU);
      const eU = FU.contains.find((UU => "attr" === UU.scope)),
        bU = Object.assign({}, eU, {
          match: uU.concat(pU, uU.lookahead(/\s*\?:/))
        });
      FU.exports.PARAMS_CONTAINS.push([FU.exports.CLASS_REFERENCE, eU, bU]), FU.contains = FU.contains.concat([xU, NU, WU, bU]), LU(FU, "shebang", UU.SHEBANG()), LU(FU, "use_strict", {
        className: "meta",
        relevance: 10,
        co: /^\s*['"]use strict['"]/
      });
      return FU.contains.find((UU => "func.def" === UU.label)).relevance = 0, Object.assign(FU, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), FU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);