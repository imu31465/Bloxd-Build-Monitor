export const id = 105;
export const ids = [105];
export const modules = {
  6358: II => {
    function RI(II) {
      return II instanceof Map ? II.clear = II.delete = II.set = function() {
        throw new Error("map is read-only")
      } : II instanceof Set && (II.add = II.clear = II.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(II), Object.getOwnPropertyNames(II).forEach((sI => {
        const WI = II[sI],
          QI = typeof WI;
        "object" !== QI && "function" !== QI || Object.isFrozen(WI) || RI(WI)
      })), II
    }
    class sI {
      constructor(II) {
        void 0 === II.data && (II.data = {}), this.data = II.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function WI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function QI(II) {
      const RI = Object.create(null);
      for (const TI in II) RI[TI] = II[TI];
      for (var sI = arguments.length, WI = new Array(sI > 1 ? sI - 1 : 0), QI = 1; QI < sI; QI++) WI[QI - 1] = arguments[QI];
      return WI.forEach((function(II) {
        for (const sI in II) RI[sI] = II[sI]
      })), RI
    }
    const TI = II => !!II.scope;
    class eI {
      constructor(II, RI) {
        this.buffer = "", this.classPrefix = RI.classPrefix, II.walk(this)
      }
      addText(II) {
        this.buffer += WI(II)
      }
      openNode(II) {
        if (!TI(II)) return;
        const RI = ((II, RI) => {
          let {
            prefix: sI
          } = RI;
          if (II.startsWith("language:")) return II.replace("language:", "language-");
          if (II.includes(".")) {
            const RI = II.split(".");
            return [`${sI}${RI.shift()}`, ...RI.map(((II, RI) => `${II}${"_".repeat(RI+1)}`))].join(" ")
          }
          return `${sI}${II}`
        })(II.scope, {
          prefix: this.classPrefix
        });
        this.span(RI)
      }
      closeNode(II) {
        TI(II) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(II) {
        this.buffer += `<span class="${II}">`
      }
    }
    const gI = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RI = {
        children: []
      };
      return Object.assign(RI, II), RI
    };
    class MI {
      constructor() {
        this.Zk = gI(), this.stack = [this.Zk]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.Zk
      }
      add(II) {
        this.top.children.push(II)
      }
      openNode(II) {
        const RI = gI({
          scope: II
        });
        this.add(RI), this.stack.push(RI)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.Zk, null, 4)
      }
      walk(II) {
        return this.constructor._walk(II, this.Zk)
      }
      static _walk(II, RI) {
        return "string" === typeof RI ? II.addText(RI) : RI.children && (II.openNode(RI), RI.children.forEach((RI => this._walk(II, RI))), II.closeNode(RI)), II
      }
      static _collapse(II) {
        "string" !== typeof II && II.children && (II.children.every((II => "string" === typeof II)) ? II.children = [II.children.join("")] : II.children.forEach((II => {
          MI._collapse(II)
        })))
      }
    }
    class OI extends MI {
      constructor(II) {
        super(), this.options = II
      }
      addText(II) {
        "" !== II && this.add(II)
      }
      startScope(II) {
        this.openNode(II)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(II, RI) {
        const sI = II.root;
        RI && (sI.scope = `language:${RI}`), this.add(sI)
      }
      toHTML() {
        return new eI(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function lI(II) {
      return II ? "string" === typeof II ? II : II.source : null
    }

    function AI(II) {
      return JI("(?=", II, ")")
    }

    function cI(II) {
      return JI("(?:", II, ")*")
    }

    function zI(II) {
      return JI("(?:", II, ")?")
    }

    function JI() {
      for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
      return RI.map((II => lI(II))).join("")
    }

    function qI() {
      for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
      const WI = function(II) {
        const RI = II[II.length - 1];
        return "object" === typeof RI && RI.constructor === Object ? (II.splice(II.length - 1, 1), RI) : {}
      }(RI);
      return "(" + (WI.capture ? "" : "?:") + RI.map((II => lI(II))).join("|") + ")"
    }

    function XI(II) {
      return new RegExp(II.toString() + "|").exec("").length - 1
    }
    const wI = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function EI(II, RI) {
      let {
        joinWith: sI
      } = RI, WI = 0;
      return II.map((II => {
        WI += 1;
        const RI = WI;
        let sI = lI(II),
          QI = "";
        for (; sI.length > 0;) {
          const II = wI.exec(sI);
          if (!II) {
            QI += sI;
            break
          }
          QI += sI.substring(0, II.index), sI = sI.substring(II.index + II[0].length), "\\" === II[0][0] && II[1] ? QI += "\\" + String(Number(II[1]) + RI) : (QI += II[0], "(" === II[0] && WI++)
        }
        return QI
      })).map((II => `(${II})`)).join(sI)
    }
    const kI = "[a-zA-Z]\\w*",
      bI = "[a-zA-Z_]\\w*",
      xI = "\\b\\d+(\\.\\d+)?",
      SI = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      HI = "\\b(0b[01]+)",
      pI = {
        xA: "\\\\[\\s\\S]",
        relevance: 0
      },
      vI = {
        scope: "string",
        xA: "'",
        end: "'",
        illegal: "\\n",
        contains: [pI]
      },
      KI = {
        scope: "string",
        xA: '"',
        end: '"',
        illegal: "\\n",
        contains: [pI]
      },
      rI = function(II, RI) {
        const sI = QI({
          scope: "comment",
          xA: II,
          end: RI,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        sI.contains.push({
          scope: "doctag",
          xA: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const WI = qI("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return sI.contains.push({
          xA: JI(/[ ]+/, "(", WI, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), sI
      },
      dI = rI("//", "$"),
      jI = rI("/\\*", "\\*/"),
      nI = rI("#", "$"),
      ZI = {
        scope: "number",
        xA: xI,
        relevance: 0
      },
      LI = {
        scope: "number",
        xA: SI,
        relevance: 0
      },
      CI = {
        scope: "number",
        xA: HI,
        relevance: 0
      },
      FI = {
        scope: "regexp",
        xA: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [pI, {
          xA: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [pI]
        }]
      },
      iI = {
        scope: "title",
        xA: kI,
        relevance: 0
      },
      mI = {
        scope: "title",
        xA: bI,
        relevance: 0
      },
      VI = {
        xA: "\\.\\s*" + bI,
        relevance: 0
      };
    var DI = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: vI,
      BACKSLASH_ESCAPE: pI,
      BINARY_NUMBER_MODE: CI,
      BINARY_NUMBER_RE: HI,
      COMMENT: rI,
      C_BLOCK_COMMENT_MODE: jI,
      C_LINE_COMMENT_MODE: dI,
      C_NUMBER_MODE: LI,
      C_NUMBER_RE: SI,
      END_SAME_AS_BEGIN: function(II) {
        return Object.assign(II, {
          "on:begin": (II, RI) => {
            RI.data._beginMatch = II[1]
          },
          "on:end": (II, RI) => {
            RI.data._beginMatch !== II[1] && RI.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: nI,
      IDENT_RE: kI,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: VI,
      NUMBER_MODE: ZI,
      NUMBER_RE: xI,
      PHRASAL_WORDS_MODE: {
        xA: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: KI,
      REGEXP_MODE: FI,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const RI = /^#![ ]*\//;
        return II.binary && (II.xA = JI(RI, /.*\b/, II.binary, /\b.*/)), QI({
          scope: "meta",
          xA: RI,
          end: /$/,
          relevance: 0,
          "on:begin": (II, RI) => {
            0 !== II.index && RI.ignoreMatch()
          }
        }, II)
      },
      TITLE_MODE: iI,
      UNDERSCORE_IDENT_RE: bI,
      UNDERSCORE_TITLE_MODE: mI
    });

    function BI(II, RI) {
      "." === II.input[II.index - 1] && RI.ignoreMatch()
    }

    function tI(II, RI) {
      void 0 !== II.className && (II.scope = II.className, delete II.className)
    }

    function fI(II, RI) {
      RI && II.beginKeywords && (II.xA = "\\b(" + II.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", II.__beforeBegin = BI, II.keywords = II.keywords || II.beginKeywords, delete II.beginKeywords, void 0 === II.relevance && (II.relevance = 0))
    }

    function YI(II, RI) {
      Array.isArray(II.illegal) && (II.illegal = qI(...II.illegal))
    }

    function UI(II, RI) {
      if (II.match) {
        if (II.xA || II.end) throw new Error("begin & end are not supported with match");
        II.xA = II.match, delete II.match
      }
    }

    function GI(II, RI) {
      void 0 === II.relevance && (II.relevance = 1)
    }
    const uI = (II, RI) => {
        if (!II.beforeMatch) return;
        if (II.starts) throw new Error("beforeMatch cannot be used with starts");
        const sI = Object.assign({}, II);
        Object.keys(II).forEach((RI => {
          delete II[RI]
        })), II.keywords = sI.keywords, II.xA = JI(sI.beforeMatch, AI(sI.xA)), II.starts = {
          relevance: 0,
          contains: [Object.assign(sI, {
            endsParent: !0
          })]
        }, II.relevance = 0, delete sI.beforeMatch
      },
      NI = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function aI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const WI = Object.create(null);
      return "string" === typeof II ? QI(sI, II.split(" ")) : Array.isArray(II) ? QI(sI, II) : Object.keys(II).forEach((function(sI) {
        Object.assign(WI, aI(II[sI], RI, sI))
      })), WI;

      function QI(II, sI) {
        RI && (sI = sI.map((II => II.toLowerCase()))), sI.forEach((function(RI) {
          const sI = RI.split("|");
          WI[sI[0]] = [II, oI(sI[0], sI[1])]
        }))
      }
    }

    function oI(II, RI) {
      return RI ? Number(RI) : function(II) {
        return NI.includes(II.toLowerCase())
      }(II) ? 0 : 1
    }
    const PI = {},
      yI = II => {
        console.error(II)
      },
      hI = function(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        console.log(`WARN: ${II}`, ...sI)
      },
      IR = (II, RI) => {
        PI[`${II}/${RI}`] || (console.log(`Deprecated as of ${II}. ${RI}`), PI[`${II}/${RI}`] = !0)
      },
      RR = new Error;

    function sR(II, RI, sI) {
      let {
        key: WI
      } = sI, QI = 0;
      const TI = II[WI],
        eI = {},
        gI = {};
      for (let MI = 1; MI <= RI.length; MI++) gI[MI + QI] = TI[MI], eI[MI + QI] = !0, QI += XI(RI[MI - 1]);
      II[WI] = gI, II[WI]._emit = eI, II[WI]._multi = !0
    }

    function WR(II) {
      ! function(II) {
        II.scope && "object" === typeof II.scope && null !== II.scope && (II.beginScope = II.scope, delete II.scope)
      }(II), "string" === typeof II.beginScope && (II.beginScope = {
          _wrap: II.beginScope
        }), "string" === typeof II.endScope && (II.endScope = {
          _wrap: II.endScope
        }),
        function(II) {
          if (Array.isArray(II.xA)) {
            if (II.skip || II.excludeBegin || II.returnBegin) throw yI("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), RR;
            if ("object" !== typeof II.beginScope || null === II.beginScope) throw yI("beginScope must be object"), RR;
            sR(II, II.xA, {
              key: "beginScope"
            }), II.xA = EI(II.xA, {
              joinWith: ""
            })
          }
        }(II),
        function(II) {
          if (Array.isArray(II.end)) {
            if (II.skip || II.excludeEnd || II.returnEnd) throw yI("skip, excludeEnd, returnEnd not compatible with endScope: {}"), RR;
            if ("object" !== typeof II.endScope || null === II.endScope) throw yI("endScope must be object"), RR;
            sR(II, II.end, {
              key: "endScope"
            }), II.end = EI(II.end, {
              joinWith: ""
            })
          }
        }(II)
    }

    function QR(II) {
      function RI(RI, sI) {
        return new RegExp(lI(RI), "m" + (II.case_insensitive ? "i" : "") + (II.unicodeRegex ? "u" : "") + (sI ? "g" : ""))
      }
      class sI {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(II, RI) {
          RI.position = this.position++, this.matchIndexes[this.matchAt] = RI, this.regexes.push([RI, II]), this.matchAt += XI(II) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const II = this.regexes.map((II => II[1]));
          this.matcherRe = RI(EI(II, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(II) {
          this.matcherRe.lastIndex = this.lastIndex;
          const RI = this.matcherRe.exec(II);
          if (!RI) return null;
          const sI = RI.findIndex(((II, RI) => RI > 0 && void 0 !== II)),
            WI = this.matchIndexes[sI];
          return RI.splice(0, sI), Object.assign(RI, WI)
        }
      }
      class WI {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(II) {
          if (this.multiRegexes[II]) return this.multiRegexes[II];
          const RI = new sI;
          return this.rules.slice(II).forEach((II => {
            let [sI, WI] = II;
            return RI.addRule(sI, WI)
          })), RI.compile(), this.multiRegexes[II] = RI, RI
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(II, RI) {
          this.rules.push([II, RI]), "xA" === RI.type && this.count++
        }
        exec(II) {
          const RI = this.getMatcher(this.regexIndex);
          RI.lastIndex = this.lastIndex;
          let sI = RI.exec(II);
          if (this.resumingScanAtSamePosition())
            if (sI && sI.index === this.lastIndex);
            else {
              const RI = this.getMatcher(0);
              RI.lastIndex = this.lastIndex + 1, sI = RI.exec(II)
            } return sI && (this.regexIndex += sI.position + 1, this.regexIndex === this.count && this.considerAll()), sI
        }
      }
      if (II.compilerExtensions || (II.compilerExtensions = []), II.contains && II.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return II.classNameAliases = QI(II.classNameAliases || {}),
        function sI(TI, eI) {
          const gI = TI;
          if (TI.isCompiled) return gI;
          [tI, UI, WR, uI].forEach((II => II(TI, eI))), II.compilerExtensions.forEach((II => II(TI, eI))), TI.__beforeBegin = null, [fI, YI, GI].forEach((II => II(TI, eI))), TI.isCompiled = !0;
          let MI = null;
          return "object" === typeof TI.keywords && TI.keywords.$pattern && (TI.keywords = Object.assign({}, TI.keywords), MI = TI.keywords.$pattern, delete TI.keywords.$pattern), MI = MI || /\w+/, TI.keywords && (TI.keywords = aI(TI.keywords, II.case_insensitive)), gI.keywordPatternRe = RI(MI, !0), eI && (TI.xA || (TI.xA = /\B|\b/), gI.beginRe = RI(gI.xA), TI.end || TI.endsWithParent || (TI.end = /\B|\b/), TI.end && (gI.endRe = RI(gI.end)), gI.terminatorEnd = lI(gI.end) || "", TI.endsWithParent && eI.terminatorEnd && (gI.terminatorEnd += (TI.end ? "|" : "") + eI.terminatorEnd)), TI.illegal && (gI.illegalRe = RI(TI.illegal)), TI.contains || (TI.contains = []), TI.contains = [].concat(...TI.contains.map((function(II) {
            return function(II) {
              II.variants && !II.cachedVariants && (II.cachedVariants = II.variants.map((function(RI) {
                return QI(II, {
                  variants: null
                }, RI)
              })));
              if (II.cachedVariants) return II.cachedVariants;
              if (TR(II)) return QI(II, {
                starts: II.starts ? QI(II.starts) : null
              });
              if (Object.isFrozen(II)) return QI(II);
              return II
            }("self" === II ? TI : II)
          }))), TI.contains.forEach((function(II) {
            sI(II, gI)
          })), TI.starts && sI(TI.starts, eI), gI.matcher = function(II) {
            const RI = new WI;
            return II.contains.forEach((II => RI.addRule(II.xA, {
              rule: II,
              type: "xA"
            }))), II.terminatorEnd && RI.addRule(II.terminatorEnd, {
              type: "end"
            }), II.illegal && RI.addRule(II.illegal, {
              type: "illegal"
            }), RI
          }(gI), gI
        }(II)
    }

    function TR(II) {
      return !!II && (II.endsWithParent || TR(II.starts))
    }
    class eR extends Error {
      constructor(II, RI) {
        super(II), this.name = "HTMLInjectionError", this.html = RI
      }
    }
    const gR = WI,
      MR = QI,
      OR = Symbol("nomatch"),
      lR = function(II) {
        const WI = Object.create(null),
          QI = Object.create(null),
          TI = [];
        let eI = !0;
        const gI = "Could not find the language '{}', did you forget to load/include a language module?",
          MI = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let lI = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: OI
        };

        function XI(II) {
          return lI.noHighlightRe.test(II)
        }

        function wI(II, RI, sI) {
          let WI = "",
            QI = "";
          "object" === typeof RI ? (WI = II, sI = RI.ignoreIllegals, QI = RI.language) : (IR("10.7.0", "highlight(lang, code, ...args) has been deprecated."), IR("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), QI = II, WI = RI), void 0 === sI && (sI = !0);
          const TI = {
            code: WI,
            language: QI
          };
          KI("before:highlight", TI);
          const eI = TI.result ? TI.result : EI(TI.language, TI.code, sI);
          return eI.code = TI.code, KI("after:highlight", eI), eI
        }

        function EI(II, RI, QI, TI) {
          const MI = Object.create(null);

          function OI() {
            if (!KI.keywords) return void dI.addText(jI);
            let II = 0;
            KI.keywordPatternRe.lastIndex = 0;
            let RI = KI.keywordPatternRe.exec(jI),
              sI = "";
            for (; RI;) {
              sI += jI.substring(II, RI.index);
              const QI = SI.case_insensitive ? RI[0].toLowerCase() : RI[0],
                TI = (WI = QI, KI.keywords[WI]);
              if (TI) {
                const [II, WI] = TI;
                if (dI.addText(sI), sI = "", MI[QI] = (MI[QI] || 0) + 1, MI[QI] <= 7 && (nI += WI), II.startsWith("_")) sI += RI[0];
                else {
                  const sI = SI.classNameAliases[II] || II;
                  cI(RI[0], sI)
                }
              } else sI += RI[0];
              II = KI.keywordPatternRe.lastIndex, RI = KI.keywordPatternRe.exec(jI)
            }
            var WI;
            sI += jI.substring(II), dI.addText(sI)
          }

          function AI() {
            null != KI.subLanguage ? function() {
              if ("" === jI) return;
              let II = null;
              if ("string" === typeof KI.subLanguage) {
                if (!WI[KI.subLanguage]) return void dI.addText(jI);
                II = EI(KI.subLanguage, jI, !0, rI[KI.subLanguage]), rI[KI.subLanguage] = II._top
              } else II = kI(jI, KI.subLanguage.length ? KI.subLanguage : null);
              KI.relevance > 0 && (nI += II.relevance), dI.__addSublanguage(II._emitter, II.language)
            }() : OI(), jI = ""
          }

          function cI(II, RI) {
            "" !== II && (dI.startScope(RI), dI.addText(II), dI.endScope())
          }

          function zI(II, RI) {
            let sI = 1;
            const WI = RI.length - 1;
            for (; sI <= WI;) {
              if (!II._emit[sI]) {
                sI++;
                continue
              }
              const WI = SI.classNameAliases[II[sI]] || II[sI],
                QI = RI[sI];
              WI ? cI(QI, WI) : (jI = QI, OI(), jI = ""), sI++
            }
          }

          function JI(II, RI) {
            return II.scope && "string" === typeof II.scope && dI.openNode(SI.classNameAliases[II.scope] || II.scope), II.beginScope && (II.beginScope._wrap ? (cI(jI, SI.classNameAliases[II.beginScope._wrap] || II.beginScope._wrap), jI = "") : II.beginScope._multi && (zI(II.beginScope, RI), jI = "")), KI = Object.create(II, {
              parent: {
                value: KI
              }
            }), KI
          }

          function qI(II, RI, WI) {
            let QI = function(II, RI) {
              const sI = II && II.exec(RI);
              return sI && 0 === sI.index
            }(II.endRe, WI);
            if (QI) {
              if (II["on:end"]) {
                const WI = new sI(II);
                II["on:end"](RI, WI), WI.isMatchIgnored && (QI = !1)
              }
              if (QI) {
                for (; II.endsParent && II.parent;) II = II.parent;
                return II
              }
            }
            if (II.endsWithParent) return qI(II.parent, RI, WI)
          }

          function XI(II) {
            return 0 === KI.matcher.regexIndex ? (jI += II[0], 1) : (CI = !0, 0)
          }

          function wI(II) {
            const sI = II[0],
              WI = RI.substring(II.index),
              QI = qI(KI, II, WI);
            if (!QI) return OR;
            const TI = KI;
            KI.endScope && KI.endScope._wrap ? (AI(), cI(sI, KI.endScope._wrap)) : KI.endScope && KI.endScope._multi ? (AI(), zI(KI.endScope, II)) : TI.skip ? jI += sI : (TI.returnEnd || TI.excludeEnd || (jI += sI), AI(), TI.excludeEnd && (jI = sI));
            do {
              KI.scope && dI.closeNode(), KI.skip || KI.subLanguage || (nI += KI.relevance), KI = KI.parent
            } while (KI !== QI.parent);
            return QI.starts && JI(QI.starts, II), TI.returnEnd ? 0 : sI.length
          }
          let bI = {};

          function xI(WI, TI) {
            const gI = TI && TI[0];
            if (jI += WI, null == gI) return AI(), 0;
            if ("xA" === bI.type && "end" === TI.type && bI.index === TI.index && "" === gI) {
              if (jI += RI.slice(TI.index, TI.index + 1), !eI) {
                const RI = new Error(`0 width match regex (${II})`);
                throw RI.languageName = II, RI.badRule = bI.rule, RI
              }
              return 1
            }
            if (bI = TI, "xA" === TI.type) return function(II) {
              const RI = II[0],
                WI = II.rule,
                QI = new sI(WI),
                TI = [WI.__beforeBegin, WI["on:begin"]];
              for (const sI of TI)
                if (sI && (sI(II, QI), QI.isMatchIgnored)) return XI(RI);
              return WI.skip ? jI += RI : (WI.excludeBegin && (jI += RI), AI(), WI.returnBegin || WI.excludeBegin || (jI = RI)), JI(WI, II), WI.returnBegin ? 0 : RI.length
            }(TI);
            if ("illegal" === TI.type && !QI) {
              const II = new Error('Illegal lexeme "' + gI + '" for mode "' + (KI.scope || "<unnamed>") + '"');
              throw II.mode = KI, II
            }
            if ("end" === TI.type) {
              const II = wI(TI);
              if (II !== OR) return II
            }
            if ("illegal" === TI.type && "" === gI) return jI += "\n", 1;
            if (LI > 1e5 && LI > 3 * TI.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return jI += gI, gI.length
          }
          const SI = HI(II);
          if (!SI) throw yI(gI.replace("{}", II)), new Error('Unknown language: "' + II + '"');
          const pI = QR(SI);
          let vI = "",
            KI = TI || pI;
          const rI = {},
            dI = new lI.__emitter(lI);
          ! function() {
            const II = [];
            for (let RI = KI; RI !== SI; RI = RI.parent) RI.scope && II.unshift(RI.scope);
            II.forEach((II => dI.openNode(II)))
          }();
          let jI = "",
            nI = 0,
            ZI = 0,
            LI = 0,
            CI = !1;
          try {
            if (SI.__emitTokens) SI.__emitTokens(RI, dI);
            else {
              for (KI.matcher.considerAll();;) {
                LI++, CI ? CI = !1 : KI.matcher.considerAll(), KI.matcher.lastIndex = ZI;
                const II = KI.matcher.exec(RI);
                if (!II) break;
                const sI = xI(RI.substring(ZI, II.index), II);
                ZI = II.index + sI
              }
              xI(RI.substring(ZI))
            }
            return dI.finalize(), vI = dI.toHTML(), {
              language: II,
              value: vI,
              relevance: nI,
              illegal: !1,
              _emitter: dI,
              _top: KI
            }
          } catch (FI) {
            if (FI.message && FI.message.includes("Illegal")) return {
              language: II,
              value: gR(RI),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: FI.message,
                index: ZI,
                context: RI.slice(ZI - 100, ZI + 100),
                mode: FI.mode,
                resultSoFar: vI
              },
              _emitter: dI
            };
            if (eI) return {
              language: II,
              value: gR(RI),
              illegal: !1,
              relevance: 0,
              errorRaised: FI,
              _emitter: dI,
              _top: KI
            };
            throw FI
          }
        }

        function kI(II, RI) {
          RI = RI || lI.languages || Object.keys(WI);
          const sI = function(II) {
              const RI = {
                value: gR(II),
                illegal: !1,
                relevance: 0,
                _top: MI,
                _emitter: new lI.__emitter(lI)
              };
              return RI._emitter.addText(II), RI
            }(II),
            QI = RI.filter(HI).filter(vI).map((RI => EI(RI, II, !1)));
          QI.unshift(sI);
          const TI = QI.sort(((II, RI) => {
              if (II.relevance !== RI.relevance) return RI.relevance - II.relevance;
              if (II.language && RI.language) {
                if (HI(II.language).supersetOf === RI.language) return 1;
                if (HI(RI.language).supersetOf === II.language) return -1
              }
              return 0
            })),
            [eI, gI] = TI,
            OI = eI;
          return OI.secondBest = gI, OI
        }

        function bI(II) {
          let RI = null;
          const sI = function(II) {
            let RI = II.className + " ";
            RI += II.parentNode ? II.parentNode.className : "";
            const sI = lI.languageDetectRe.exec(RI);
            if (sI) {
              const RI = HI(sI[1]);
              return RI || (hI(gI.replace("{}", sI[1])), hI("Falling back to no-highlight mode for this block.", II)), RI ? sI[1] : "no-highlight"
            }
            return RI.split(/\s+/).find((II => XI(II) || HI(II)))
          }(II);
          if (XI(sI)) return;
          if (KI("before:highlightElement", {
              el: II,
              language: sI
            }), II.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", II);
          if (II.children.length > 0 && (lI.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(II)), lI.throwUnescapedHTML)) {
            throw new eR("One of your code blocks includes unescaped HTML.", II.innerHTML)
          }
          RI = II;
          const WI = RI.textContent,
            TI = sI ? wI(WI, {
              language: sI,
              ignoreIllegals: !0
            }) : kI(WI);
          II.innerHTML = TI.value, II.dataset.highlighted = "yes",
            function(II, RI, sI) {
              const WI = RI && QI[RI] || sI;
              II.classList.add("hljs"), II.classList.add(`language-${WI}`)
            }(II, sI, TI.language), II.result = {
              language: TI.language,
              re: TI.relevance,
              relevance: TI.relevance
            }, TI.secondBest && (II.secondBest = {
              language: TI.secondBest.language,
              relevance: TI.secondBest.relevance
            }), KI("after:highlightElement", {
              el: II,
              result: TI,
              text: WI
            })
        }
        let xI = !1;

        function SI() {
          if ("loading" === document.readyState) return xI || window.addEventListener("DOMContentLoaded", (function() {
            SI()
          }), !1), void(xI = !0);
          document.querySelectorAll(lI.cssSelector).forEach(bI)
        }

        function HI(II) {
          return II = (II || "").toLowerCase(), WI[II] || WI[QI[II]]
        }

        function pI(II, RI) {
          let {
            languageName: sI
          } = RI;
          "string" === typeof II && (II = [II]), II.forEach((II => {
            QI[II.toLowerCase()] = sI
          }))
        }

        function vI(II) {
          const RI = HI(II);
          return RI && !RI.disableAutodetect
        }

        function KI(II, RI) {
          const sI = II;
          TI.forEach((function(II) {
            II[sI] && II[sI](RI)
          }))
        }
        Object.assign(II, {
          highlight: wI,
          highlightAuto: kI,
          highlightAll: SI,
          highlightElement: bI,
          highlightBlock: function(II) {
            return IR("10.7.0", "highlightBlock will be removed entirely in v12.0"), IR("10.7.0", "Please use highlightElement now."), bI(II)
          },
          configure: function(II) {
            lI = MR(lI, II)
          },
          initHighlighting: () => {
            SI(), IR("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            SI(), IR("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(RI, sI) {
            let QI = null;
            try {
              QI = sI(II)
            } catch (TI) {
              if (yI("Language definition for '{}' could not be registered.".replace("{}", RI)), !eI) throw TI;
              yI(TI), QI = MI
            }
            QI.name || (QI.name = RI), WI[RI] = QI, QI.rawDefinition = sI.bind(null, II), QI.aliases && pI(QI.aliases, {
              languageName: RI
            })
          },
          unregisterLanguage: function(II) {
            delete WI[II];
            for (const RI of Object.keys(QI)) QI[RI] === II && delete QI[RI]
          },
          listLanguages: function() {
            return Object.keys(WI)
          },
          getLanguage: HI,
          registerAliases: pI,
          autoDetection: vI,
          inherit: MR,
          addPlugin: function(II) {
            ! function(II) {
              II["before:highlightBlock"] && !II["before:highlightElement"] && (II["before:highlightElement"] = RI => {
                II["before:highlightBlock"](Object.assign({
                  block: RI.el
                }, RI))
              }), II["after:highlightBlock"] && !II["after:highlightElement"] && (II["after:highlightElement"] = RI => {
                II["after:highlightBlock"](Object.assign({
                  block: RI.el
                }, RI))
              })
            }(II), TI.push(II)
          },
          removePlugin: function(II) {
            const RI = TI.indexOf(II); - 1 !== RI && TI.splice(RI, 1)
          }
        }), II.debugMode = function() {
          eI = !1
        }, II.safeMode = function() {
          eI = !0
        }, II.versionString = "11.11.1", II.regex = {
          concat: JI,
          lookahead: AI,
          either: qI,
          optional: zI,
          anyNumberOfTimes: cI
        };
        for (const sI in DI) "object" === typeof DI[sI] && RI(DI[sI]);
        return Object.assign(II, DI), II
      },
      AR = lR({});
    AR.newInstance = () => lR({}), II.exports = AR, AR.HighlightJS = AR, AR.default = AR
  },
  6350: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    const WI = sI(6358)
  },
  6362: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI
    });
    const WI = "[A-Za-z$_][0-9A-Za-z$_]*",
      QI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      TI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      eI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      MI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      OI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      lI = [].concat(MI, eI, gI);

    function AI(II) {
      const RI = II.regex,
        sI = WI,
        AI = "<>",
        cI = "</>",
        zI = {
          xA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, RI) => {
            const sI = II[0].length + II.index,
              WI = II.input[sI];
            if ("<" === WI || "," === WI) return void RI.ignoreMatch();
            let QI;
            ">" === WI && (((II, RI) => {
              let {
                after: sI
              } = RI;
              const WI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(WI, sI)
            })(II, {
              after: sI
            }) || RI.ignoreMatch());
            const TI = II.input.substring(sI);
            ((QI = TI.match(/^\s*=/)) || (QI = TI.match(/^\s+extends\s+/)) && 0 === QI.index) && RI.ignoreMatch()
          }
        },
        JI = {
          $pattern: WI,
          keyword: QI,
          literal: TI,
          built_in: lI,
          "variable.language": OI
        },
        qI = "[0-9](_?[0-9])*",
        XI = `\\.(${qI})`,
        wI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        EI = {
          className: "number",
          variants: [{
            xA: `(\\b(${wI})((${XI})|\\.)?|(${XI}))[eE][+-]?(${qI})\\b`
          }, {
            xA: `\\b(${wI})\\b((${XI})\\b|\\.)?|(${XI})\\b`
          }, {
            xA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        kI = {
          className: "subst",
          xA: "\\$\\{",
          end: "\\}",
          keywords: JI,
          contains: []
        },
        bI = {
          xA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "xml"
          }
        },
        xI = {
          xA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "css"
          }
        },
        SI = {
          xA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "graphql"
          }
        },
        HI = {
          className: "string",
          xA: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, kI]
        },
        pI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xA: "@[A-Za-z]+"
              }, {
                className: "type",
                xA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xA: sI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        vI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, bI, xI, SI, HI, {
          match: /\$\d+/
        }, EI];
      kI.contains = vI.concat({
        xA: /\{/,
        end: /\}/,
        keywords: JI,
        contains: ["self"].concat(vI)
      });
      const KI = [].concat(pI, kI.contains),
        rI = KI.concat([{
          xA: /(\s*)\(/,
          end: /\)/,
          keywords: JI,
          contains: ["self"].concat(KI)
        }]),
        dI = {
          className: "params",
          xA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JI,
          contains: rI
        },
        jI = {
          variants: [{
            match: [/class/, /\s+/, sI, /\s+/, /extends/, /\s+/, RI.concat(sI, "(", RI.concat(/\./, sI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, sI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        nI = {
          relevance: 0,
          match: RI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...eI, ...gI]
          }
        },
        ZI = {
          variants: [{
            match: [/function/, /\s+/, sI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dI],
          illegal: /%/
        };
      const LI = {
        match: RI.concat(/\b/, (CI = [...MI, "super", "import"].map((II => `${II}\\s*\\(`)), RI.concat("(?!", CI.join("|"), ")")), sI, RI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var CI;
      const FI = {
          xA: RI.concat(/\./, RI.lookahead(RI.concat(sI, /(?![0-9A-Za-z$_(])/))),
          end: sI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        iI = {
          match: [/get|set/, /\s+/, sI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xA: /\(\)/
          }, dI]
        },
        mI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        VI = {
          match: [/const|var|let/, /\s+/, sI, /\s*/, /=\s*/, /(async\s*)?/, RI.lookahead(mI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JI,
        exports: {
          PARAMS_CONTAINS: rI,
          CLASS_REFERENCE: nI
        },
        illegal: /#(?![$_A-z])/,
        contains: [II.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xA: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, bI, xI, SI, HI, pI, {
          match: /\$\d+/
        }, EI, nI, {
          scope: "attr",
          match: sI + RI.lookahead(":"),
          relevance: 0
        }, VI, {
          xA: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [pI, II.REGEXP_MODE, {
            className: "function",
            xA: mI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xA: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xA: /\(\s*\)/,
                skip: !0
              }, {
                xA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JI,
                contains: rI
              }]
            }]
          }, {
            xA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xA: AI,
              end: cI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xA: zI.xA,
              "on:begin": zI.isTrulyOpeningTag,
              end: zI.end
            }],
            subLanguage: "xml",
            contains: [{
              xA: zI.xA,
              end: zI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ZI, {
          beginKeywords: "while if switch catch for"
        }, {
          xA: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dI, II.inherit(II.TITLE_MODE, {
            xA: sI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, FI, {
          match: "\\$" + sI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dI]
        }, LI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, jI, iI, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6370: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI
    });
    const WI = "[A-Za-z$_][0-9A-Za-z$_]*",
      QI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      TI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      eI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      MI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      OI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      lI = [].concat(MI, eI, gI);

    function AI(II) {
      const RI = II.regex,
        sI = WI,
        AI = "<>",
        cI = "</>",
        zI = {
          xA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, RI) => {
            const sI = II[0].length + II.index,
              WI = II.input[sI];
            if ("<" === WI || "," === WI) return void RI.ignoreMatch();
            let QI;
            ">" === WI && (((II, RI) => {
              let {
                after: sI
              } = RI;
              const WI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(WI, sI)
            })(II, {
              after: sI
            }) || RI.ignoreMatch());
            const TI = II.input.substring(sI);
            ((QI = TI.match(/^\s*=/)) || (QI = TI.match(/^\s+extends\s+/)) && 0 === QI.index) && RI.ignoreMatch()
          }
        },
        JI = {
          $pattern: WI,
          keyword: QI,
          literal: TI,
          built_in: lI,
          "variable.language": OI
        },
        qI = "[0-9](_?[0-9])*",
        XI = `\\.(${qI})`,
        wI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        EI = {
          className: "number",
          variants: [{
            xA: `(\\b(${wI})((${XI})|\\.)?|(${XI}))[eE][+-]?(${qI})\\b`
          }, {
            xA: `\\b(${wI})\\b((${XI})\\b|\\.)?|(${XI})\\b`
          }, {
            xA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        kI = {
          className: "subst",
          xA: "\\$\\{",
          end: "\\}",
          keywords: JI,
          contains: []
        },
        bI = {
          xA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "xml"
          }
        },
        xI = {
          xA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "css"
          }
        },
        SI = {
          xA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, kI],
            subLanguage: "graphql"
          }
        },
        HI = {
          className: "string",
          xA: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, kI]
        },
        pI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xA: "@[A-Za-z]+"
              }, {
                className: "type",
                xA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xA: sI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        vI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, bI, xI, SI, HI, {
          match: /\$\d+/
        }, EI];
      kI.contains = vI.concat({
        xA: /\{/,
        end: /\}/,
        keywords: JI,
        contains: ["self"].concat(vI)
      });
      const KI = [].concat(pI, kI.contains),
        rI = KI.concat([{
          xA: /(\s*)\(/,
          end: /\)/,
          keywords: JI,
          contains: ["self"].concat(KI)
        }]),
        dI = {
          className: "params",
          xA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JI,
          contains: rI
        },
        jI = {
          variants: [{
            match: [/class/, /\s+/, sI, /\s+/, /extends/, /\s+/, RI.concat(sI, "(", RI.concat(/\./, sI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, sI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        nI = {
          relevance: 0,
          match: RI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...eI, ...gI]
          }
        },
        ZI = {
          variants: [{
            match: [/function/, /\s+/, sI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dI],
          illegal: /%/
        };
      const LI = {
        match: RI.concat(/\b/, (CI = [...MI, "super", "import"].map((II => `${II}\\s*\\(`)), RI.concat("(?!", CI.join("|"), ")")), sI, RI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var CI;
      const FI = {
          xA: RI.concat(/\./, RI.lookahead(RI.concat(sI, /(?![0-9A-Za-z$_(])/))),
          end: sI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        iI = {
          match: [/get|set/, /\s+/, sI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xA: /\(\)/
          }, dI]
        },
        mI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        VI = {
          match: [/const|var|let/, /\s+/, sI, /\s*/, /=\s*/, /(async\s*)?/, RI.lookahead(mI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JI,
        exports: {
          PARAMS_CONTAINS: rI,
          CLASS_REFERENCE: nI
        },
        illegal: /#(?![$_A-z])/,
        contains: [II.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xA: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, bI, xI, SI, HI, pI, {
          match: /\$\d+/
        }, EI, nI, {
          scope: "attr",
          match: sI + RI.lookahead(":"),
          relevance: 0
        }, VI, {
          xA: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [pI, II.REGEXP_MODE, {
            className: "function",
            xA: mI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xA: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xA: /\(\s*\)/,
                skip: !0
              }, {
                xA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JI,
                contains: rI
              }]
            }]
          }, {
            xA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xA: AI,
              end: cI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xA: zI.xA,
              "on:begin": zI.isTrulyOpeningTag,
              end: zI.end
            }],
            subLanguage: "xml",
            contains: [{
              xA: zI.xA,
              end: zI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ZI, {
          beginKeywords: "while if switch catch for"
        }, {
          xA: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dI, II.inherit(II.TITLE_MODE, {
            xA: sI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, FI, {
          match: "\\$" + sI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dI]
        }, LI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, jI, iI, {
          match: /\$[(.]/
        }]
      }
    }

    function cI(II) {
      const RI = II.regex,
        sI = AI(II),
        eI = WI,
        gI = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        MI = {
          xA: [/namespace/, /\s+/, II.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        cI = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: gI
          },
          contains: [sI.exports.CLASS_REFERENCE]
        },
        zI = {
          $pattern: WI,
          keyword: QI.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: TI,
          built_in: lI.concat(gI),
          "variable.language": OI
        },
        JI = {
          className: "meta",
          xA: "@" + eI
        },
        qI = (II, RI, sI) => {
          const WI = II.contains.findIndex((II => II.label === RI));
          if (-1 === WI) throw new Error("can not find mode to replace");
          II.contains.splice(WI, 1, sI)
        };
      Object.assign(sI.keywords, zI), sI.exports.PARAMS_CONTAINS.push(JI);
      const XI = sI.contains.find((II => "attr" === II.scope)),
        wI = Object.assign({}, XI, {
          match: RI.concat(eI, RI.lookahead(/\s*\?:/))
        });
      sI.exports.PARAMS_CONTAINS.push([sI.exports.CLASS_REFERENCE, XI, wI]), sI.contains = sI.contains.concat([JI, MI, cI, wI]), qI(sI, "shebang", II.SHEBANG()), qI(sI, "use_strict", {
        className: "meta",
        relevance: 10,
        xA: /^\s*['"]use strict['"]/
      });
      return sI.contains.find((II => "func.def" === II.label)).relevance = 0, Object.assign(sI, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), sI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);