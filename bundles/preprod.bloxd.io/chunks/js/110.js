export const id = 110;
export const ids = [110];
export const modules = {
  7171: TT => {
    function wT(TT) {
      return TT instanceof Map ? TT.clear = TT.delete = TT.set = function() {
        throw new Error("map is read-only")
      } : TT instanceof Set && (TT.add = TT.clear = TT.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(TT), Object.getOwnPropertyNames(TT).forEach((NT => {
        const dT = TT[NT],
          yT = typeof dT;
        "object" !== yT && "function" !== yT || Object.isFrozen(dT) || wT(dT)
      })), TT
    }
    class NT {
      constructor(TT) {
        void 0 === TT.data && (TT.data = {}), this.data = TT.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function dT(TT) {
      return TT.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function yT(TT) {
      const wT = Object.create(null);
      for (const rT in TT) wT[rT] = TT[rT];
      for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
      return dT.forEach((function(TT) {
        for (const NT in TT) wT[NT] = TT[NT]
      })), wT
    }
    const rT = TT => !!TT.scope;
    class xT {
      constructor(TT, wT) {
        this.buffer = "", this.classPrefix = wT.classPrefix, TT.walk(this)
      }
      addText(TT) {
        this.buffer += dT(TT)
      }
      openNode(TT) {
        if (!rT(TT)) return;
        const wT = ((TT, wT) => {
          let {
            prefix: NT
          } = wT;
          if (TT.startsWith("language:")) return TT.replace("language:", "language-");
          if (TT.includes(".")) {
            const wT = TT.split(".");
            return [`${NT}${wT.shift()}`, ...wT.map(((TT, wT) => `${TT}${"_".repeat(wT+1)}`))].join(" ")
          }
          return `${NT}${TT}`
        })(TT.scope, {
          prefix: this.classPrefix
        });
        this.span(wT)
      }
      closeNode(TT) {
        rT(TT) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(TT) {
        this.buffer += `<span class="${TT}">`
      }
    }
    const YT = function() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wT = {
        children: []
      };
      return Object.assign(wT, TT), wT
    };
    class GT {
      constructor() {
        this.YM = YT(), this.stack = [this.YM]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.YM
      }
      add(TT) {
        this.top.children.push(TT)
      }
      openNode(TT) {
        const wT = YT({
          scope: TT
        });
        this.add(wT), this.stack.push(wT)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.YM, null, 4)
      }
      walk(TT) {
        return this.constructor._walk(TT, this.YM)
      }
      static _walk(TT, wT) {
        return "string" === typeof wT ? TT.addText(wT) : wT.children && (TT.openNode(wT), wT.children.forEach((wT => this._walk(TT, wT))), TT.closeNode(wT)), TT
      }
      static _collapse(TT) {
        "string" !== typeof TT && TT.children && (TT.children.every((TT => "string" === typeof TT)) ? TT.children = [TT.children.join("")] : TT.children.forEach((TT => {
          GT._collapse(TT)
        })))
      }
    }
    class oT extends GT {
      constructor(TT) {
        super(), this.options = TT
      }
      addText(TT) {
        "" !== TT && this.add(TT)
      }
      startScope(TT) {
        this.openNode(TT)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(TT, wT) {
        const NT = TT.root;
        wT && (NT.scope = `language:${wT}`), this.add(NT)
      }
      toHTML() {
        return new xT(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function VT(TT) {
      return TT ? "string" === typeof TT ? TT : TT.source : null
    }

    function hT(TT) {
      return BT("(?=", TT, ")")
    }

    function mT(TT) {
      return BT("(?:", TT, ")*")
    }

    function WT(TT) {
      return BT("(?:", TT, ")?")
    }

    function BT() {
      for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
      return wT.map((TT => VT(TT))).join("")
    }

    function FT() {
      for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
      const dT = function(TT) {
        const wT = TT[TT.length - 1];
        return "object" === typeof wT && wT.constructor === Object ? (TT.splice(TT.length - 1, 1), wT) : {}
      }(wT);
      return "(" + (dT.capture ? "" : "?:") + wT.map((TT => VT(TT))).join("|") + ")"
    }

    function RT(TT) {
      return new RegExp(TT.toString() + "|").exec("").length - 1
    }
    const ST = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function AT(TT, wT) {
      let {
        joinWith: NT
      } = wT, dT = 0;
      return TT.map((TT => {
        dT += 1;
        const wT = dT;
        let NT = VT(TT),
          yT = "";
        for (; NT.length > 0;) {
          const TT = ST.exec(NT);
          if (!TT) {
            yT += NT;
            break
          }
          yT += NT.substring(0, TT.index), NT = NT.substring(TT.index + TT[0].length), "\\" === TT[0][0] && TT[1] ? yT += "\\" + String(Number(TT[1]) + wT) : (yT += TT[0], "(" === TT[0] && dT++)
        }
        return yT
      })).map((TT => `(${TT})`)).join(NT)
    }
    const DT = "[a-zA-Z]\\w*",
      MT = "[a-zA-Z_]\\w*",
      uT = "\\b\\d+(\\.\\d+)?",
      fT = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      kT = "\\b(0b[01]+)",
      XT = {
        Jh: "\\\\[\\s\\S]",
        relevance: 0
      },
      UT = {
        scope: "string",
        Jh: "'",
        end: "'",
        illegal: "\\n",
        contains: [XT]
      },
      lT = {
        scope: "string",
        Jh: '"',
        end: '"',
        illegal: "\\n",
        contains: [XT]
      },
      bT = function(TT, wT) {
        const NT = yT({
          scope: "comment",
          Jh: TT,
          end: wT,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        NT.contains.push({
          scope: "doctag",
          Jh: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const dT = FT("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return NT.contains.push({
          Jh: BT(/[ ]+/, "(", dT, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), NT
      },
      gT = bT("//", "$"),
      eT = bT("/\\*", "\\*/"),
      LT = bT("#", "$"),
      ET = {
        scope: "number",
        Jh: uT,
        relevance: 0
      },
      iT = {
        scope: "number",
        Jh: fT,
        relevance: 0
      },
      cT = {
        scope: "number",
        Jh: kT,
        relevance: 0
      },
      KT = {
        scope: "regexp",
        Jh: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [XT, {
          Jh: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [XT]
        }]
      },
      jT = {
        scope: "title",
        Jh: DT,
        relevance: 0
      },
      PT = {
        scope: "title",
        Jh: MT,
        relevance: 0
      },
      qT = {
        Jh: "\\.\\s*" + MT,
        relevance: 0
      };
    var zT = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: UT,
      BACKSLASH_ESCAPE: XT,
      BINARY_NUMBER_MODE: cT,
      BINARY_NUMBER_RE: kT,
      COMMENT: bT,
      C_BLOCK_COMMENT_MODE: eT,
      C_LINE_COMMENT_MODE: gT,
      C_NUMBER_MODE: iT,
      C_NUMBER_RE: fT,
      END_SAME_AS_BEGIN: function(TT) {
        return Object.assign(TT, {
          "on:begin": (TT, wT) => {
            wT.data._beginMatch = TT[1]
          },
          "on:end": (TT, wT) => {
            wT.data._beginMatch !== TT[1] && wT.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: LT,
      IDENT_RE: DT,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: qT,
      NUMBER_MODE: ET,
      NUMBER_RE: uT,
      PHRASAL_WORDS_MODE: {
        Jh: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: lT,
      REGEXP_MODE: KT,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const wT = /^#![ ]*\//;
        return TT.binary && (TT.Jh = BT(wT, /.*\b/, TT.binary, /\b.*/)), yT({
          scope: "meta",
          Jh: wT,
          end: /$/,
          relevance: 0,
          "on:begin": (TT, wT) => {
            0 !== TT.index && wT.ignoreMatch()
          }
        }, TT)
      },
      TITLE_MODE: jT,
      UNDERSCORE_IDENT_RE: MT,
      UNDERSCORE_TITLE_MODE: PT
    });

    function sT(TT, wT) {
      "." === TT.input[TT.index - 1] && wT.ignoreMatch()
    }

    function aT(TT, wT) {
      void 0 !== TT.className && (TT.scope = TT.className, delete TT.className)
    }

    function pT(TT, wT) {
      wT && TT.beginKeywords && (TT.Jh = "\\b(" + TT.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", TT.__beforeBegin = sT, TT.keywords = TT.keywords || TT.beginKeywords, delete TT.beginKeywords, void 0 === TT.relevance && (TT.relevance = 0))
    }

    function nT(TT, wT) {
      Array.isArray(TT.illegal) && (TT.illegal = FT(...TT.illegal))
    }

    function vT(TT, wT) {
      if (TT.match) {
        if (TT.Jh || TT.end) throw new Error("begin & end are not supported with match");
        TT.Jh = TT.match, delete TT.match
      }
    }

    function JT(TT, wT) {
      void 0 === TT.relevance && (TT.relevance = 1)
    }
    const OT = (TT, wT) => {
        if (!TT.beforeMatch) return;
        if (TT.starts) throw new Error("beforeMatch cannot be used with starts");
        const NT = Object.assign({}, TT);
        Object.keys(TT).forEach((wT => {
          delete TT[wT]
        })), TT.keywords = NT.keywords, TT.Jh = BT(NT.beforeMatch, hT(NT.Jh)), TT.starts = {
          relevance: 0,
          contains: [Object.assign(NT, {
            endsParent: !0
          })]
        }, TT.relevance = 0, delete NT.beforeMatch
      },
      CT = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ZT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const dT = Object.create(null);
      return "string" === typeof TT ? yT(NT, TT.split(" ")) : Array.isArray(TT) ? yT(NT, TT) : Object.keys(TT).forEach((function(NT) {
        Object.assign(dT, ZT(TT[NT], wT, NT))
      })), dT;

      function yT(TT, NT) {
        wT && (NT = NT.map((TT => TT.toLowerCase()))), NT.forEach((function(wT) {
          const NT = wT.split("|");
          dT[NT[0]] = [TT, IT(NT[0], NT[1])]
        }))
      }
    }

    function IT(TT, wT) {
      return wT ? Number(wT) : function(TT) {
        return CT.includes(TT.toLowerCase())
      }(TT) ? 0 : 1
    }
    const tT = {},
      QT = TT => {
        console.error(TT)
      },
      HT = function(TT) {
        for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
        console.log(`WARN: ${TT}`, ...NT)
      },
      Tw = (TT, wT) => {
        tT[`${TT}/${wT}`] || (console.log(`Deprecated as of ${TT}. ${wT}`), tT[`${TT}/${wT}`] = !0)
      },
      ww = new Error;

    function Nw(TT, wT, NT) {
      let {
        key: dT
      } = NT, yT = 0;
      const rT = TT[dT],
        xT = {},
        YT = {};
      for (let GT = 1; GT <= wT.length; GT++) YT[GT + yT] = rT[GT], xT[GT + yT] = !0, yT += RT(wT[GT - 1]);
      TT[dT] = YT, TT[dT]._emit = xT, TT[dT]._multi = !0
    }

    function dw(TT) {
      ! function(TT) {
        TT.scope && "object" === typeof TT.scope && null !== TT.scope && (TT.beginScope = TT.scope, delete TT.scope)
      }(TT), "string" === typeof TT.beginScope && (TT.beginScope = {
          _wrap: TT.beginScope
        }), "string" === typeof TT.endScope && (TT.endScope = {
          _wrap: TT.endScope
        }),
        function(TT) {
          if (Array.isArray(TT.Jh)) {
            if (TT.skip || TT.excludeBegin || TT.returnBegin) throw QT("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), ww;
            if ("object" !== typeof TT.beginScope || null === TT.beginScope) throw QT("beginScope must be object"), ww;
            Nw(TT, TT.Jh, {
              key: "beginScope"
            }), TT.Jh = AT(TT.Jh, {
              joinWith: ""
            })
          }
        }(TT),
        function(TT) {
          if (Array.isArray(TT.end)) {
            if (TT.skip || TT.excludeEnd || TT.returnEnd) throw QT("skip, excludeEnd, returnEnd not compatible with endScope: {}"), ww;
            if ("object" !== typeof TT.endScope || null === TT.endScope) throw QT("endScope must be object"), ww;
            Nw(TT, TT.end, {
              key: "endScope"
            }), TT.end = AT(TT.end, {
              joinWith: ""
            })
          }
        }(TT)
    }

    function yw(TT) {
      function wT(wT, NT) {
        return new RegExp(VT(wT), "m" + (TT.case_insensitive ? "i" : "") + (TT.unicodeRegex ? "u" : "") + (NT ? "g" : ""))
      }
      class NT {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(TT, wT) {
          wT.position = this.position++, this.matchIndexes[this.matchAt] = wT, this.regexes.push([wT, TT]), this.matchAt += RT(TT) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const TT = this.regexes.map((TT => TT[1]));
          this.matcherRe = wT(AT(TT, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(TT) {
          this.matcherRe.lastIndex = this.lastIndex;
          const wT = this.matcherRe.exec(TT);
          if (!wT) return null;
          const NT = wT.findIndex(((TT, wT) => wT > 0 && void 0 !== TT)),
            dT = this.matchIndexes[NT];
          return wT.splice(0, NT), Object.assign(wT, dT)
        }
      }
      class dT {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(TT) {
          if (this.multiRegexes[TT]) return this.multiRegexes[TT];
          const wT = new NT;
          return this.rules.slice(TT).forEach((TT => {
            let [NT, dT] = TT;
            return wT.addRule(NT, dT)
          })), wT.compile(), this.multiRegexes[TT] = wT, wT
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(TT, wT) {
          this.rules.push([TT, wT]), "Jh" === wT.type && this.count++
        }
        exec(TT) {
          const wT = this.getMatcher(this.regexIndex);
          wT.lastIndex = this.lastIndex;
          let NT = wT.exec(TT);
          if (this.resumingScanAtSamePosition())
            if (NT && NT.index === this.lastIndex);
            else {
              const wT = this.getMatcher(0);
              wT.lastIndex = this.lastIndex + 1, NT = wT.exec(TT)
            } return NT && (this.regexIndex += NT.position + 1, this.regexIndex === this.count && this.considerAll()), NT
        }
      }
      if (TT.compilerExtensions || (TT.compilerExtensions = []), TT.contains && TT.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return TT.classNameAliases = yT(TT.classNameAliases || {}),
        function NT(rT, xT) {
          const YT = rT;
          if (rT.isCompiled) return YT;
          [aT, vT, dw, OT].forEach((TT => TT(rT, xT))), TT.compilerExtensions.forEach((TT => TT(rT, xT))), rT.__beforeBegin = null, [pT, nT, JT].forEach((TT => TT(rT, xT))), rT.isCompiled = !0;
          let GT = null;
          return "object" === typeof rT.keywords && rT.keywords.$pattern && (rT.keywords = Object.assign({}, rT.keywords), GT = rT.keywords.$pattern, delete rT.keywords.$pattern), GT = GT || /\w+/, rT.keywords && (rT.keywords = ZT(rT.keywords, TT.case_insensitive)), YT.keywordPatternRe = wT(GT, !0), xT && (rT.Jh || (rT.Jh = /\B|\b/), YT.beginRe = wT(YT.Jh), rT.end || rT.endsWithParent || (rT.end = /\B|\b/), rT.end && (YT.endRe = wT(YT.end)), YT.terminatorEnd = VT(YT.end) || "", rT.endsWithParent && xT.terminatorEnd && (YT.terminatorEnd += (rT.end ? "|" : "") + xT.terminatorEnd)), rT.illegal && (YT.illegalRe = wT(rT.illegal)), rT.contains || (rT.contains = []), rT.contains = [].concat(...rT.contains.map((function(TT) {
            return function(TT) {
              TT.variants && !TT.cachedVariants && (TT.cachedVariants = TT.variants.map((function(wT) {
                return yT(TT, {
                  variants: null
                }, wT)
              })));
              if (TT.cachedVariants) return TT.cachedVariants;
              if (rw(TT)) return yT(TT, {
                starts: TT.starts ? yT(TT.starts) : null
              });
              if (Object.isFrozen(TT)) return yT(TT);
              return TT
            }("self" === TT ? rT : TT)
          }))), rT.contains.forEach((function(TT) {
            NT(TT, YT)
          })), rT.starts && NT(rT.starts, xT), YT.matcher = function(TT) {
            const wT = new dT;
            return TT.contains.forEach((TT => wT.addRule(TT.Jh, {
              rule: TT,
              type: "Jh"
            }))), TT.terminatorEnd && wT.addRule(TT.terminatorEnd, {
              type: "end"
            }), TT.illegal && wT.addRule(TT.illegal, {
              type: "illegal"
            }), wT
          }(YT), YT
        }(TT)
    }

    function rw(TT) {
      return !!TT && (TT.endsWithParent || rw(TT.starts))
    }
    class xw extends Error {
      constructor(TT, wT) {
        super(TT), this.name = "HTMLInjectionError", this.html = wT
      }
    }
    const Yw = dT,
      Gw = yT,
      ow = Symbol("nomatch"),
      Vw = function(TT) {
        const dT = Object.create(null),
          yT = Object.create(null),
          rT = [];
        let xT = !0;
        const YT = "Could not find the language '{}', did you forget to load/include a language module?",
          GT = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let VT = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: oT
        };

        function RT(TT) {
          return VT.noHighlightRe.test(TT)
        }

        function ST(TT, wT, NT) {
          let dT = "",
            yT = "";
          "object" === typeof wT ? (dT = TT, NT = wT.ignoreIllegals, yT = wT.language) : (Tw("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Tw("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), yT = TT, dT = wT), void 0 === NT && (NT = !0);
          const rT = {
            code: dT,
            language: yT
          };
          lT("before:highlight", rT);
          const xT = rT.result ? rT.result : AT(rT.language, rT.code, NT);
          return xT.code = rT.code, lT("after:highlight", xT), xT
        }

        function AT(TT, wT, yT, rT) {
          const GT = Object.create(null);

          function oT() {
            if (!lT.keywords) return void gT.addText(eT);
            let TT = 0;
            lT.keywordPatternRe.lastIndex = 0;
            let wT = lT.keywordPatternRe.exec(eT),
              NT = "";
            for (; wT;) {
              NT += eT.substring(TT, wT.index);
              const yT = fT.case_insensitive ? wT[0].toLowerCase() : wT[0],
                rT = (dT = yT, lT.keywords[dT]);
              if (rT) {
                const [TT, dT] = rT;
                if (gT.addText(NT), NT = "", GT[yT] = (GT[yT] || 0) + 1, GT[yT] <= 7 && (LT += dT), TT.startsWith("_")) NT += wT[0];
                else {
                  const NT = fT.classNameAliases[TT] || TT;
                  mT(wT[0], NT)
                }
              } else NT += wT[0];
              TT = lT.keywordPatternRe.lastIndex, wT = lT.keywordPatternRe.exec(eT)
            }
            var dT;
            NT += eT.substring(TT), gT.addText(NT)
          }

          function hT() {
            null != lT.subLanguage ? function() {
              if ("" === eT) return;
              let TT = null;
              if ("string" === typeof lT.subLanguage) {
                if (!dT[lT.subLanguage]) return void gT.addText(eT);
                TT = AT(lT.subLanguage, eT, !0, bT[lT.subLanguage]), bT[lT.subLanguage] = TT._top
              } else TT = DT(eT, lT.subLanguage.length ? lT.subLanguage : null);
              lT.relevance > 0 && (LT += TT.relevance), gT.__addSublanguage(TT._emitter, TT.language)
            }() : oT(), eT = ""
          }

          function mT(TT, wT) {
            "" !== TT && (gT.startScope(wT), gT.addText(TT), gT.endScope())
          }

          function WT(TT, wT) {
            let NT = 1;
            const dT = wT.length - 1;
            for (; NT <= dT;) {
              if (!TT._emit[NT]) {
                NT++;
                continue
              }
              const dT = fT.classNameAliases[TT[NT]] || TT[NT],
                yT = wT[NT];
              dT ? mT(yT, dT) : (eT = yT, oT(), eT = ""), NT++
            }
          }

          function BT(TT, wT) {
            return TT.scope && "string" === typeof TT.scope && gT.openNode(fT.classNameAliases[TT.scope] || TT.scope), TT.beginScope && (TT.beginScope._wrap ? (mT(eT, fT.classNameAliases[TT.beginScope._wrap] || TT.beginScope._wrap), eT = "") : TT.beginScope._multi && (WT(TT.beginScope, wT), eT = "")), lT = Object.create(TT, {
              parent: {
                value: lT
              }
            }), lT
          }

          function FT(TT, wT, dT) {
            let yT = function(TT, wT) {
              const NT = TT && TT.exec(wT);
              return NT && 0 === NT.index
            }(TT.endRe, dT);
            if (yT) {
              if (TT["on:end"]) {
                const dT = new NT(TT);
                TT["on:end"](wT, dT), dT.isMatchIgnored && (yT = !1)
              }
              if (yT) {
                for (; TT.endsParent && TT.parent;) TT = TT.parent;
                return TT
              }
            }
            if (TT.endsWithParent) return FT(TT.parent, wT, dT)
          }

          function RT(TT) {
            return 0 === lT.matcher.regexIndex ? (eT += TT[0], 1) : (cT = !0, 0)
          }

          function ST(TT) {
            const NT = TT[0],
              dT = wT.substring(TT.index),
              yT = FT(lT, TT, dT);
            if (!yT) return ow;
            const rT = lT;
            lT.endScope && lT.endScope._wrap ? (hT(), mT(NT, lT.endScope._wrap)) : lT.endScope && lT.endScope._multi ? (hT(), WT(lT.endScope, TT)) : rT.skip ? eT += NT : (rT.returnEnd || rT.excludeEnd || (eT += NT), hT(), rT.excludeEnd && (eT = NT));
            do {
              lT.scope && gT.closeNode(), lT.skip || lT.subLanguage || (LT += lT.relevance), lT = lT.parent
            } while (lT !== yT.parent);
            return yT.starts && BT(yT.starts, TT), rT.returnEnd ? 0 : NT.length
          }
          let MT = {};

          function uT(dT, rT) {
            const YT = rT && rT[0];
            if (eT += dT, null == YT) return hT(), 0;
            if ("Jh" === MT.type && "end" === rT.type && MT.index === rT.index && "" === YT) {
              if (eT += wT.slice(rT.index, rT.index + 1), !xT) {
                const wT = new Error(`0 width match regex (${TT})`);
                throw wT.languageName = TT, wT.badRule = MT.rule, wT
              }
              return 1
            }
            if (MT = rT, "Jh" === rT.type) return function(TT) {
              const wT = TT[0],
                dT = TT.rule,
                yT = new NT(dT),
                rT = [dT.__beforeBegin, dT["on:begin"]];
              for (const NT of rT)
                if (NT && (NT(TT, yT), yT.isMatchIgnored)) return RT(wT);
              return dT.skip ? eT += wT : (dT.excludeBegin && (eT += wT), hT(), dT.returnBegin || dT.excludeBegin || (eT = wT)), BT(dT, TT), dT.returnBegin ? 0 : wT.length
            }(rT);
            if ("illegal" === rT.type && !yT) {
              const TT = new Error('Illegal lexeme "' + YT + '" for mode "' + (lT.scope || "<unnamed>") + '"');
              throw TT.mode = lT, TT
            }
            if ("end" === rT.type) {
              const TT = ST(rT);
              if (TT !== ow) return TT
            }
            if ("illegal" === rT.type && "" === YT) return eT += "\n", 1;
            if (iT > 1e5 && iT > 3 * rT.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return eT += YT, YT.length
          }
          const fT = kT(TT);
          if (!fT) throw QT(YT.replace("{}", TT)), new Error('Unknown language: "' + TT + '"');
          const XT = yw(fT);
          let UT = "",
            lT = rT || XT;
          const bT = {},
            gT = new VT.__emitter(VT);
          ! function() {
            const TT = [];
            for (let wT = lT; wT !== fT; wT = wT.parent) wT.scope && TT.unshift(wT.scope);
            TT.forEach((TT => gT.openNode(TT)))
          }();
          let eT = "",
            LT = 0,
            ET = 0,
            iT = 0,
            cT = !1;
          try {
            if (fT.__emitTokens) fT.__emitTokens(wT, gT);
            else {
              for (lT.matcher.considerAll();;) {
                iT++, cT ? cT = !1 : lT.matcher.considerAll(), lT.matcher.lastIndex = ET;
                const TT = lT.matcher.exec(wT);
                if (!TT) break;
                const NT = uT(wT.substring(ET, TT.index), TT);
                ET = TT.index + NT
              }
              uT(wT.substring(ET))
            }
            return gT.finalize(), UT = gT.toHTML(), {
              language: TT,
              value: UT,
              relevance: LT,
              illegal: !1,
              _emitter: gT,
              _top: lT
            }
          } catch (KT) {
            if (KT.message && KT.message.includes("Illegal")) return {
              language: TT,
              value: Yw(wT),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: KT.message,
                index: ET,
                context: wT.slice(ET - 100, ET + 100),
                mode: KT.mode,
                resultSoFar: UT
              },
              _emitter: gT
            };
            if (xT) return {
              language: TT,
              value: Yw(wT),
              illegal: !1,
              relevance: 0,
              errorRaised: KT,
              _emitter: gT,
              _top: lT
            };
            throw KT
          }
        }

        function DT(TT, wT) {
          wT = wT || VT.languages || Object.keys(dT);
          const NT = function(TT) {
              const wT = {
                value: Yw(TT),
                illegal: !1,
                relevance: 0,
                _top: GT,
                _emitter: new VT.__emitter(VT)
              };
              return wT._emitter.addText(TT), wT
            }(TT),
            yT = wT.filter(kT).filter(UT).map((wT => AT(wT, TT, !1)));
          yT.unshift(NT);
          const rT = yT.sort(((TT, wT) => {
              if (TT.relevance !== wT.relevance) return wT.relevance - TT.relevance;
              if (TT.language && wT.language) {
                if (kT(TT.language).supersetOf === wT.language) return 1;
                if (kT(wT.language).supersetOf === TT.language) return -1
              }
              return 0
            })),
            [xT, YT] = rT,
            oT = xT;
          return oT.secondBest = YT, oT
        }

        function MT(TT) {
          let wT = null;
          const NT = function(TT) {
            let wT = TT.className + " ";
            wT += TT.parentNode ? TT.parentNode.className : "";
            const NT = VT.languageDetectRe.exec(wT);
            if (NT) {
              const wT = kT(NT[1]);
              return wT || (HT(YT.replace("{}", NT[1])), HT("Falling back to no-highlight mode for this block.", TT)), wT ? NT[1] : "no-highlight"
            }
            return wT.split(/\s+/).find((TT => RT(TT) || kT(TT)))
          }(TT);
          if (RT(NT)) return;
          if (lT("before:highlightElement", {
              el: TT,
              language: NT
            }), TT.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", TT);
          if (TT.children.length > 0 && (VT.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(TT)), VT.throwUnescapedHTML)) {
            throw new xw("One of your code blocks includes unescaped HTML.", TT.innerHTML)
          }
          wT = TT;
          const dT = wT.textContent,
            rT = NT ? ST(dT, {
              language: NT,
              ignoreIllegals: !0
            }) : DT(dT);
          TT.innerHTML = rT.value, TT.dataset.highlighted = "yes",
            function(TT, wT, NT) {
              const dT = wT && yT[wT] || NT;
              TT.classList.add("hljs"), TT.classList.add(`language-${dT}`)
            }(TT, NT, rT.language), TT.result = {
              language: rT.language,
              re: rT.relevance,
              relevance: rT.relevance
            }, rT.secondBest && (TT.secondBest = {
              language: rT.secondBest.language,
              relevance: rT.secondBest.relevance
            }), lT("after:highlightElement", {
              el: TT,
              result: rT,
              text: dT
            })
        }
        let uT = !1;

        function fT() {
          if ("loading" === document.readyState) return uT || window.addEventListener("DOMContentLoaded", (function() {
            fT()
          }), !1), void(uT = !0);
          document.querySelectorAll(VT.cssSelector).forEach(MT)
        }

        function kT(TT) {
          return TT = (TT || "").toLowerCase(), dT[TT] || dT[yT[TT]]
        }

        function XT(TT, wT) {
          let {
            languageName: NT
          } = wT;
          "string" === typeof TT && (TT = [TT]), TT.forEach((TT => {
            yT[TT.toLowerCase()] = NT
          }))
        }

        function UT(TT) {
          const wT = kT(TT);
          return wT && !wT.disableAutodetect
        }

        function lT(TT, wT) {
          const NT = TT;
          rT.forEach((function(TT) {
            TT[NT] && TT[NT](wT)
          }))
        }
        Object.assign(TT, {
          highlight: ST,
          highlightAuto: DT,
          highlightAll: fT,
          highlightElement: MT,
          highlightBlock: function(TT) {
            return Tw("10.7.0", "highlightBlock will be removed entirely in v12.0"), Tw("10.7.0", "Please use highlightElement now."), MT(TT)
          },
          configure: function(TT) {
            VT = Gw(VT, TT)
          },
          initHighlighting: () => {
            fT(), Tw("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            fT(), Tw("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(wT, NT) {
            let yT = null;
            try {
              yT = NT(TT)
            } catch (rT) {
              if (QT("Language definition for '{}' could not be registered.".replace("{}", wT)), !xT) throw rT;
              QT(rT), yT = GT
            }
            yT.name || (yT.name = wT), dT[wT] = yT, yT.rawDefinition = NT.bind(null, TT), yT.aliases && XT(yT.aliases, {
              languageName: wT
            })
          },
          unregisterLanguage: function(TT) {
            delete dT[TT];
            for (const wT of Object.keys(yT)) yT[wT] === TT && delete yT[wT]
          },
          listLanguages: function() {
            return Object.keys(dT)
          },
          getLanguage: kT,
          registerAliases: XT,
          autoDetection: UT,
          inherit: Gw,
          addPlugin: function(TT) {
            ! function(TT) {
              TT["before:highlightBlock"] && !TT["before:highlightElement"] && (TT["before:highlightElement"] = wT => {
                TT["before:highlightBlock"](Object.assign({
                  block: wT.el
                }, wT))
              }), TT["after:highlightBlock"] && !TT["after:highlightElement"] && (TT["after:highlightElement"] = wT => {
                TT["after:highlightBlock"](Object.assign({
                  block: wT.el
                }, wT))
              })
            }(TT), rT.push(TT)
          },
          removePlugin: function(TT) {
            const wT = rT.indexOf(TT); - 1 !== wT && rT.splice(wT, 1)
          }
        }), TT.debugMode = function() {
          xT = !1
        }, TT.safeMode = function() {
          xT = !0
        }, TT.versionString = "11.11.1", TT.regex = {
          concat: BT,
          lookahead: hT,
          either: FT,
          optional: WT,
          anyNumberOfTimes: mT
        };
        for (const NT in zT) "object" === typeof zT[NT] && wT(zT[NT]);
        return Object.assign(TT, zT), TT
      },
      hw = Vw({});
    hw.newInstance = () => Vw({}), TT.exports = hw, hw.HighlightJS = hw, hw.default = hw
  },
  7164: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = NT(7171)
  },
  7177: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => hT
    });
    const dT = "[A-Za-z$_][0-9A-Za-z$_]*",
      yT = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      rT = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xT = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      YT = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      GT = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      oT = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      VT = [].concat(GT, xT, YT);

    function hT(TT) {
      const wT = TT.regex,
        NT = dT,
        hT = "<>",
        mT = "</>",
        WT = {
          Jh: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (TT, wT) => {
            const NT = TT[0].length + TT.index,
              dT = TT.input[NT];
            if ("<" === dT || "," === dT) return void wT.ignoreMatch();
            let yT;
            ">" === dT && (((TT, wT) => {
              let {
                after: NT
              } = wT;
              const dT = "</" + TT[0].slice(1);
              return -1 !== TT.input.indexOf(dT, NT)
            })(TT, {
              after: NT
            }) || wT.ignoreMatch());
            const rT = TT.input.substring(NT);
            ((yT = rT.match(/^\s*=/)) || (yT = rT.match(/^\s+extends\s+/)) && 0 === yT.index) && wT.ignoreMatch()
          }
        },
        BT = {
          $pattern: dT,
          keyword: yT,
          literal: rT,
          built_in: VT,
          "variable.language": oT
        },
        FT = "[0-9](_?[0-9])*",
        RT = `\\.(${FT})`,
        ST = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        AT = {
          className: "number",
          variants: [{
            Jh: `(\\b(${ST})((${RT})|\\.)?|(${RT}))[eE][+-]?(${FT})\\b`
          }, {
            Jh: `\\b(${ST})\\b((${RT})\\b|\\.)?|(${RT})\\b`
          }, {
            Jh: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Jh: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Jh: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Jh: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Jh: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        DT = {
          className: "subst",
          Jh: "\\$\\{",
          end: "\\}",
          keywords: BT,
          contains: []
        },
        MT = {
          Jh: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "xml"
          }
        },
        uT = {
          Jh: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "css"
          }
        },
        fT = {
          Jh: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "graphql"
          }
        },
        kT = {
          className: "string",
          Jh: "`",
          end: "`",
          contains: [TT.BACKSLASH_ESCAPE, DT]
        },
        XT = {
          className: "comment",
          variants: [TT.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Jh: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Jh: "@[A-Za-z]+"
              }, {
                className: "type",
                Jh: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Jh: NT + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Jh: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), TT.C_BLOCK_COMMENT_MODE, TT.C_LINE_COMMENT_MODE]
        },
        UT = [TT.APOS_STRING_MODE, TT.QUOTE_STRING_MODE, MT, uT, fT, kT, {
          match: /\$\d+/
        }, AT];
      DT.contains = UT.concat({
        Jh: /\{/,
        end: /\}/,
        keywords: BT,
        contains: ["self"].concat(UT)
      });
      const lT = [].concat(XT, DT.contains),
        bT = lT.concat([{
          Jh: /(\s*)\(/,
          end: /\)/,
          keywords: BT,
          contains: ["self"].concat(lT)
        }]),
        gT = {
          className: "params",
          Jh: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: BT,
          contains: bT
        },
        eT = {
          variants: [{
            match: [/class/, /\s+/, NT, /\s+/, /extends/, /\s+/, wT.concat(NT, "(", wT.concat(/\./, NT), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, NT],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        LT = {
          relevance: 0,
          match: wT.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xT, ...YT]
          }
        },
        ET = {
          variants: [{
            match: [/function/, /\s+/, NT, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [gT],
          illegal: /%/
        };
      const iT = {
        match: wT.concat(/\b/, (cT = [...GT, "super", "import"].map((TT => `${TT}\\s*\\(`)), wT.concat("(?!", cT.join("|"), ")")), NT, wT.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var cT;
      const KT = {
          Jh: wT.concat(/\./, wT.lookahead(wT.concat(NT, /(?![0-9A-Za-z$_(])/))),
          end: NT,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        jT = {
          match: [/get|set/, /\s+/, NT, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Jh: /\(\)/
          }, gT]
        },
        PT = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + TT.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qT = {
          match: [/const|var|let/, /\s+/, NT, /\s*/, /=\s*/, /(async\s*)?/, wT.lookahead(PT)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [gT]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: BT,
        exports: {
          PARAMS_CONTAINS: bT,
          CLASS_REFERENCE: LT
        },
        illegal: /#(?![$_A-z])/,
        contains: [TT.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Jh: /^\s*['"]use (strict|asm)['"]/
        }, TT.APOS_STRING_MODE, TT.QUOTE_STRING_MODE, MT, uT, fT, kT, XT, {
          match: /\$\d+/
        }, AT, LT, {
          scope: "attr",
          match: NT + wT.lookahead(":"),
          relevance: 0
        }, qT, {
          Jh: "(" + TT.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [XT, TT.REGEXP_MODE, {
            className: "function",
            Jh: PT,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Jh: TT.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Jh: /\(\s*\)/,
                skip: !0
              }, {
                Jh: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: BT,
                contains: bT
              }]
            }]
          }, {
            Jh: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Jh: hT,
              end: mT
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Jh: WT.Jh,
              "on:begin": WT.isTrulyOpeningTag,
              end: WT.end
            }],
            subLanguage: "xml",
            contains: [{
              Jh: WT.Jh,
              end: WT.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ET, {
          beginKeywords: "while if switch catch for"
        }, {
          Jh: "\\b(?!function)" + TT.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [gT, TT.inherit(TT.TITLE_MODE, {
            Jh: NT,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, KT, {
          match: "\\$" + NT,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [gT]
        }, iT, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, eT, jT, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7185: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT
    });
    const dT = "[A-Za-z$_][0-9A-Za-z$_]*",
      yT = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      rT = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xT = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      YT = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      GT = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      oT = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      VT = [].concat(GT, xT, YT);

    function hT(TT) {
      const wT = TT.regex,
        NT = dT,
        hT = "<>",
        mT = "</>",
        WT = {
          Jh: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (TT, wT) => {
            const NT = TT[0].length + TT.index,
              dT = TT.input[NT];
            if ("<" === dT || "," === dT) return void wT.ignoreMatch();
            let yT;
            ">" === dT && (((TT, wT) => {
              let {
                after: NT
              } = wT;
              const dT = "</" + TT[0].slice(1);
              return -1 !== TT.input.indexOf(dT, NT)
            })(TT, {
              after: NT
            }) || wT.ignoreMatch());
            const rT = TT.input.substring(NT);
            ((yT = rT.match(/^\s*=/)) || (yT = rT.match(/^\s+extends\s+/)) && 0 === yT.index) && wT.ignoreMatch()
          }
        },
        BT = {
          $pattern: dT,
          keyword: yT,
          literal: rT,
          built_in: VT,
          "variable.language": oT
        },
        FT = "[0-9](_?[0-9])*",
        RT = `\\.(${FT})`,
        ST = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        AT = {
          className: "number",
          variants: [{
            Jh: `(\\b(${ST})((${RT})|\\.)?|(${RT}))[eE][+-]?(${FT})\\b`
          }, {
            Jh: `\\b(${ST})\\b((${RT})\\b|\\.)?|(${RT})\\b`
          }, {
            Jh: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Jh: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Jh: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Jh: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Jh: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        DT = {
          className: "subst",
          Jh: "\\$\\{",
          end: "\\}",
          keywords: BT,
          contains: []
        },
        MT = {
          Jh: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "xml"
          }
        },
        uT = {
          Jh: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "css"
          }
        },
        fT = {
          Jh: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [TT.BACKSLASH_ESCAPE, DT],
            subLanguage: "graphql"
          }
        },
        kT = {
          className: "string",
          Jh: "`",
          end: "`",
          contains: [TT.BACKSLASH_ESCAPE, DT]
        },
        XT = {
          className: "comment",
          variants: [TT.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Jh: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Jh: "@[A-Za-z]+"
              }, {
                className: "type",
                Jh: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Jh: NT + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Jh: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), TT.C_BLOCK_COMMENT_MODE, TT.C_LINE_COMMENT_MODE]
        },
        UT = [TT.APOS_STRING_MODE, TT.QUOTE_STRING_MODE, MT, uT, fT, kT, {
          match: /\$\d+/
        }, AT];
      DT.contains = UT.concat({
        Jh: /\{/,
        end: /\}/,
        keywords: BT,
        contains: ["self"].concat(UT)
      });
      const lT = [].concat(XT, DT.contains),
        bT = lT.concat([{
          Jh: /(\s*)\(/,
          end: /\)/,
          keywords: BT,
          contains: ["self"].concat(lT)
        }]),
        gT = {
          className: "params",
          Jh: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: BT,
          contains: bT
        },
        eT = {
          variants: [{
            match: [/class/, /\s+/, NT, /\s+/, /extends/, /\s+/, wT.concat(NT, "(", wT.concat(/\./, NT), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, NT],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        LT = {
          relevance: 0,
          match: wT.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xT, ...YT]
          }
        },
        ET = {
          variants: [{
            match: [/function/, /\s+/, NT, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [gT],
          illegal: /%/
        };
      const iT = {
        match: wT.concat(/\b/, (cT = [...GT, "super", "import"].map((TT => `${TT}\\s*\\(`)), wT.concat("(?!", cT.join("|"), ")")), NT, wT.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var cT;
      const KT = {
          Jh: wT.concat(/\./, wT.lookahead(wT.concat(NT, /(?![0-9A-Za-z$_(])/))),
          end: NT,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        jT = {
          match: [/get|set/, /\s+/, NT, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Jh: /\(\)/
          }, gT]
        },
        PT = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + TT.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qT = {
          match: [/const|var|let/, /\s+/, NT, /\s*/, /=\s*/, /(async\s*)?/, wT.lookahead(PT)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [gT]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: BT,
        exports: {
          PARAMS_CONTAINS: bT,
          CLASS_REFERENCE: LT
        },
        illegal: /#(?![$_A-z])/,
        contains: [TT.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Jh: /^\s*['"]use (strict|asm)['"]/
        }, TT.APOS_STRING_MODE, TT.QUOTE_STRING_MODE, MT, uT, fT, kT, XT, {
          match: /\$\d+/
        }, AT, LT, {
          scope: "attr",
          match: NT + wT.lookahead(":"),
          relevance: 0
        }, qT, {
          Jh: "(" + TT.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [XT, TT.REGEXP_MODE, {
            className: "function",
            Jh: PT,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Jh: TT.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Jh: /\(\s*\)/,
                skip: !0
              }, {
                Jh: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: BT,
                contains: bT
              }]
            }]
          }, {
            Jh: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Jh: hT,
              end: mT
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Jh: WT.Jh,
              "on:begin": WT.isTrulyOpeningTag,
              end: WT.end
            }],
            subLanguage: "xml",
            contains: [{
              Jh: WT.Jh,
              end: WT.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ET, {
          beginKeywords: "while if switch catch for"
        }, {
          Jh: "\\b(?!function)" + TT.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [gT, TT.inherit(TT.TITLE_MODE, {
            Jh: NT,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, KT, {
          match: "\\$" + NT,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [gT]
        }, iT, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, eT, jT, {
          match: /\$[(.]/
        }]
      }
    }

    function mT(TT) {
      const wT = TT.regex,
        NT = hT(TT),
        xT = dT,
        YT = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        GT = {
          Jh: [/namespace/, /\s+/, TT.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        mT = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: YT
          },
          contains: [NT.exports.CLASS_REFERENCE]
        },
        WT = {
          $pattern: dT,
          keyword: yT.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: rT,
          built_in: VT.concat(YT),
          "variable.language": oT
        },
        BT = {
          className: "meta",
          Jh: "@" + xT
        },
        FT = (TT, wT, NT) => {
          const dT = TT.contains.findIndex((TT => TT.label === wT));
          if (-1 === dT) throw new Error("can not find mode to replace");
          TT.contains.splice(dT, 1, NT)
        };
      Object.assign(NT.keywords, WT), NT.exports.PARAMS_CONTAINS.push(BT);
      const RT = NT.contains.find((TT => "attr" === TT.scope)),
        ST = Object.assign({}, RT, {
          match: wT.concat(xT, wT.lookahead(/\s*\?:/))
        });
      NT.exports.PARAMS_CONTAINS.push([NT.exports.CLASS_REFERENCE, RT, ST]), NT.contains = NT.contains.concat([BT, GT, mT, ST]), FT(NT, "shebang", TT.SHEBANG()), FT(NT, "use_strict", {
        className: "meta",
        relevance: 10,
        Jh: /^\s*['"]use strict['"]/
      });
      return NT.contains.find((TT => "func.def" === TT.label)).relevance = 0, Object.assign(NT, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), NT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);