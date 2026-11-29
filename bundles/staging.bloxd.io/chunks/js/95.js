export const id = 95;
export const ids = [95];
export const modules = {
  5483: XX => {
    function RX(XX) {
      return XX instanceof Map ? XX.clear = XX.delete = XX.set = function() {
        throw new Error("map is read-only")
      } : XX instanceof Set && (XX.add = XX.clear = XX.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(XX), Object.getOwnPropertyNames(XX).forEach((CX => {
        const fX = XX[CX],
          aX = typeof fX;
        "object" !== aX && "function" !== aX || Object.isFrozen(fX) || RX(fX)
      })), XX
    }
    class CX {
      constructor(XX) {
        void 0 === XX.data && (XX.data = {}), this.data = XX.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function fX(XX) {
      return XX.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function aX(XX) {
      const RX = Object.create(null);
      for (const nX in XX) RX[nX] = XX[nX];
      for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
      return fX.forEach((function(XX) {
        for (const CX in XX) RX[CX] = XX[CX]
      })), RX
    }
    const nX = XX => !!XX.scope;
    class AX {
      constructor(XX, RX) {
        this.buffer = "", this.classPrefix = RX.classPrefix, XX.walk(this)
      }
      addText(XX) {
        this.buffer += fX(XX)
      }
      openNode(XX) {
        if (!nX(XX)) return;
        const RX = ((XX, RX) => {
          let {
            prefix: CX
          } = RX;
          if (XX.startsWith("language:")) return XX.replace("language:", "language-");
          if (XX.includes(".")) {
            const RX = XX.split(".");
            return [`${CX}${RX.shift()}`, ...RX.map(((XX, RX) => `${XX}${"_".repeat(RX+1)}`))].join(" ")
          }
          return `${CX}${XX}`
        })(XX.scope, {
          prefix: this.classPrefix
        });
        this.span(RX)
      }
      closeNode(XX) {
        nX(XX) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(XX) {
        this.buffer += `<span class="${XX}">`
      }
    }
    const oX = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RX = {
        children: []
      };
      return Object.assign(RX, XX), RX
    };
    class iX {
      constructor() {
        this.oW = oX(), this.stack = [this.oW]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.oW
      }
      add(XX) {
        this.top.children.push(XX)
      }
      openNode(XX) {
        const RX = oX({
          scope: XX
        });
        this.add(RX), this.stack.push(RX)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.oW, null, 4)
      }
      walk(XX) {
        return this.constructor._walk(XX, this.oW)
      }
      static _walk(XX, RX) {
        return "string" === typeof RX ? XX.addText(RX) : RX.children && (XX.openNode(RX), RX.children.forEach((RX => this._walk(XX, RX))), XX.closeNode(RX)), XX
      }
      static _collapse(XX) {
        "string" !== typeof XX && XX.children && (XX.children.every((XX => "string" === typeof XX)) ? XX.children = [XX.children.join("")] : XX.children.forEach((XX => {
          iX._collapse(XX)
        })))
      }
    }
    class LX extends iX {
      constructor(XX) {
        super(), this.options = XX
      }
      addText(XX) {
        "" !== XX && this.add(XX)
      }
      startScope(XX) {
        this.openNode(XX)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(XX, RX) {
        const CX = XX.root;
        RX && (CX.scope = `language:${RX}`), this.add(CX)
      }
      toHTML() {
        return new AX(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function cX(XX) {
      return XX ? "string" === typeof XX ? XX : XX.source : null
    }

    function dX(XX) {
      return GX("(?=", XX, ")")
    }

    function hX(XX) {
      return GX("(?:", XX, ")*")
    }

    function PX(XX) {
      return GX("(?:", XX, ")?")
    }

    function GX() {
      for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
      return RX.map((XX => cX(XX))).join("")
    }

    function NX() {
      for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
      const fX = function(XX) {
        const RX = XX[XX.length - 1];
        return "object" === typeof RX && RX.constructor === Object ? (XX.splice(XX.length - 1, 1), RX) : {}
      }(RX);
      return "(" + (fX.capture ? "" : "?:") + RX.map((XX => cX(XX))).join("|") + ")"
    }

    function eX(XX) {
      return new RegExp(XX.toString() + "|").exec("").length - 1
    }
    const bX = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function QX(XX, RX) {
      let {
        joinWith: CX
      } = RX, fX = 0;
      return XX.map((XX => {
        fX += 1;
        const RX = fX;
        let CX = cX(XX),
          aX = "";
        for (; CX.length > 0;) {
          const XX = bX.exec(CX);
          if (!XX) {
            aX += CX;
            break
          }
          aX += CX.substring(0, XX.index), CX = CX.substring(XX.index + XX[0].length), "\\" === XX[0][0] && XX[1] ? aX += "\\" + String(Number(XX[1]) + RX) : (aX += XX[0], "(" === XX[0] && fX++)
        }
        return aX
      })).map((XX => `(${XX})`)).join(CX)
    }
    const TX = "[a-zA-Z]\\w*",
      uX = "[a-zA-Z_]\\w*",
      jX = "\\b\\d+(\\.\\d+)?",
      SX = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      zX = "\\b(0b[01]+)",
      WX = {
        xd: "\\\\[\\s\\S]",
        relevance: 0
      },
      ZX = {
        scope: "string",
        xd: "'",
        end: "'",
        illegal: "\\n",
        contains: [WX]
      },
      JX = {
        scope: "string",
        xd: '"',
        end: '"',
        illegal: "\\n",
        contains: [WX]
      },
      pX = function(XX, RX) {
        const CX = aX({
          scope: "comment",
          xd: XX,
          end: RX,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        CX.contains.push({
          scope: "doctag",
          xd: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const fX = NX("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return CX.contains.push({
          xd: GX(/[ ]+/, "(", fX, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), CX
      },
      BX = pX("//", "$"),
      VX = pX("/\\*", "\\*/"),
      MX = pX("#", "$"),
      UX = {
        scope: "number",
        xd: jX,
        relevance: 0
      },
      FX = {
        scope: "number",
        xd: SX,
        relevance: 0
      },
      xX = {
        scope: "number",
        xd: zX,
        relevance: 0
      },
      yX = {
        scope: "regexp",
        xd: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [WX, {
          xd: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [WX]
        }]
      },
      kX = {
        scope: "title",
        xd: TX,
        relevance: 0
      },
      mX = {
        scope: "title",
        xd: uX,
        relevance: 0
      },
      vX = {
        xd: "\\.\\s*" + uX,
        relevance: 0
      };
    var KX = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ZX,
      BACKSLASH_ESCAPE: WX,
      BINARY_NUMBER_MODE: xX,
      BINARY_NUMBER_RE: zX,
      COMMENT: pX,
      C_BLOCK_COMMENT_MODE: VX,
      C_LINE_COMMENT_MODE: BX,
      C_NUMBER_MODE: FX,
      C_NUMBER_RE: SX,
      END_SAME_AS_BEGIN: function(XX) {
        return Object.assign(XX, {
          "on:begin": (XX, RX) => {
            RX.data._beginMatch = XX[1]
          },
          "on:end": (XX, RX) => {
            RX.data._beginMatch !== XX[1] && RX.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: MX,
      IDENT_RE: TX,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: vX,
      NUMBER_MODE: UX,
      NUMBER_RE: jX,
      PHRASAL_WORDS_MODE: {
        xd: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: JX,
      REGEXP_MODE: yX,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const RX = /^#![ ]*\//;
        return XX.binary && (XX.xd = GX(RX, /.*\b/, XX.binary, /\b.*/)), aX({
          scope: "meta",
          xd: RX,
          end: /$/,
          relevance: 0,
          "on:begin": (XX, RX) => {
            0 !== XX.index && RX.ignoreMatch()
          }
        }, XX)
      },
      TITLE_MODE: kX,
      UNDERSCORE_IDENT_RE: uX,
      UNDERSCORE_TITLE_MODE: mX
    });

    function qX(XX, RX) {
      "." === XX.input[XX.index - 1] && RX.ignoreMatch()
    }

    function lX(XX, RX) {
      void 0 !== XX.className && (XX.scope = XX.className, delete XX.className)
    }

    function YX(XX, RX) {
      RX && XX.beginKeywords && (XX.xd = "\\b(" + XX.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", XX.__beforeBegin = qX, XX.keywords = XX.keywords || XX.beginKeywords, delete XX.beginKeywords, void 0 === XX.relevance && (XX.relevance = 0))
    }

    function DX(XX, RX) {
      Array.isArray(XX.illegal) && (XX.illegal = NX(...XX.illegal))
    }

    function IX(XX, RX) {
      if (XX.match) {
        if (XX.xd || XX.end) throw new Error("begin & end are not supported with match");
        XX.xd = XX.match, delete XX.match
      }
    }

    function wX(XX, RX) {
      void 0 === XX.relevance && (XX.relevance = 1)
    }
    const HX = (XX, RX) => {
        if (!XX.beforeMatch) return;
        if (XX.starts) throw new Error("beforeMatch cannot be used with starts");
        const CX = Object.assign({}, XX);
        Object.keys(XX).forEach((RX => {
          delete XX[RX]
        })), XX.keywords = CX.keywords, XX.xd = GX(CX.beforeMatch, dX(CX.xd)), XX.starts = {
          relevance: 0,
          contains: [Object.assign(CX, {
            endsParent: !0
          })]
        }, XX.relevance = 0, delete CX.beforeMatch
      },
      sX = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function OX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const fX = Object.create(null);
      return "string" === typeof XX ? aX(CX, XX.split(" ")) : Array.isArray(XX) ? aX(CX, XX) : Object.keys(XX).forEach((function(CX) {
        Object.assign(fX, OX(XX[CX], RX, CX))
      })), fX;

      function aX(XX, CX) {
        RX && (CX = CX.map((XX => XX.toLowerCase()))), CX.forEach((function(RX) {
          const CX = RX.split("|");
          fX[CX[0]] = [XX, gX(CX[0], CX[1])]
        }))
      }
    }

    function gX(XX, RX) {
      return RX ? Number(RX) : function(XX) {
        return sX.includes(XX.toLowerCase())
      }(XX) ? 0 : 1
    }
    const EX = {},
      tX = XX => {
        console.error(XX)
      },
      rX = function(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        console.log(`WARN: ${XX}`, ...CX)
      },
      XR = (XX, RX) => {
        EX[`${XX}/${RX}`] || (console.log(`Deprecated as of ${XX}. ${RX}`), EX[`${XX}/${RX}`] = !0)
      },
      RR = new Error;

    function CR(XX, RX, CX) {
      let {
        key: fX
      } = CX, aX = 0;
      const nX = XX[fX],
        AX = {},
        oX = {};
      for (let iX = 1; iX <= RX.length; iX++) oX[iX + aX] = nX[iX], AX[iX + aX] = !0, aX += eX(RX[iX - 1]);
      XX[fX] = oX, XX[fX]._emit = AX, XX[fX]._multi = !0
    }

    function fR(XX) {
      ! function(XX) {
        XX.scope && "object" === typeof XX.scope && null !== XX.scope && (XX.beginScope = XX.scope, delete XX.scope)
      }(XX), "string" === typeof XX.beginScope && (XX.beginScope = {
          _wrap: XX.beginScope
        }), "string" === typeof XX.endScope && (XX.endScope = {
          _wrap: XX.endScope
        }),
        function(XX) {
          if (Array.isArray(XX.xd)) {
            if (XX.skip || XX.excludeBegin || XX.returnBegin) throw tX("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), RR;
            if ("object" !== typeof XX.beginScope || null === XX.beginScope) throw tX("beginScope must be object"), RR;
            CR(XX, XX.xd, {
              key: "beginScope"
            }), XX.xd = QX(XX.xd, {
              joinWith: ""
            })
          }
        }(XX),
        function(XX) {
          if (Array.isArray(XX.end)) {
            if (XX.skip || XX.excludeEnd || XX.returnEnd) throw tX("skip, excludeEnd, returnEnd not compatible with endScope: {}"), RR;
            if ("object" !== typeof XX.endScope || null === XX.endScope) throw tX("endScope must be object"), RR;
            CR(XX, XX.end, {
              key: "endScope"
            }), XX.end = QX(XX.end, {
              joinWith: ""
            })
          }
        }(XX)
    }

    function aR(XX) {
      function RX(RX, CX) {
        return new RegExp(cX(RX), "m" + (XX.case_insensitive ? "i" : "") + (XX.unicodeRegex ? "u" : "") + (CX ? "g" : ""))
      }
      class CX {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(XX, RX) {
          RX.position = this.position++, this.matchIndexes[this.matchAt] = RX, this.regexes.push([RX, XX]), this.matchAt += eX(XX) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const XX = this.regexes.map((XX => XX[1]));
          this.matcherRe = RX(QX(XX, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(XX) {
          this.matcherRe.lastIndex = this.lastIndex;
          const RX = this.matcherRe.exec(XX);
          if (!RX) return null;
          const CX = RX.findIndex(((XX, RX) => RX > 0 && void 0 !== XX)),
            fX = this.matchIndexes[CX];
          return RX.splice(0, CX), Object.assign(RX, fX)
        }
      }
      class fX {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(XX) {
          if (this.multiRegexes[XX]) return this.multiRegexes[XX];
          const RX = new CX;
          return this.rules.slice(XX).forEach((XX => {
            let [CX, fX] = XX;
            return RX.addRule(CX, fX)
          })), RX.compile(), this.multiRegexes[XX] = RX, RX
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(XX, RX) {
          this.rules.push([XX, RX]), "xd" === RX.type && this.count++
        }
        exec(XX) {
          const RX = this.getMatcher(this.regexIndex);
          RX.lastIndex = this.lastIndex;
          let CX = RX.exec(XX);
          if (this.resumingScanAtSamePosition())
            if (CX && CX.index === this.lastIndex);
            else {
              const RX = this.getMatcher(0);
              RX.lastIndex = this.lastIndex + 1, CX = RX.exec(XX)
            } return CX && (this.regexIndex += CX.position + 1, this.regexIndex === this.count && this.considerAll()), CX
        }
      }
      if (XX.compilerExtensions || (XX.compilerExtensions = []), XX.contains && XX.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return XX.classNameAliases = aX(XX.classNameAliases || {}),
        function CX(nX, AX) {
          const oX = nX;
          if (nX.isCompiled) return oX;
          [lX, IX, fR, HX].forEach((XX => XX(nX, AX))), XX.compilerExtensions.forEach((XX => XX(nX, AX))), nX.__beforeBegin = null, [YX, DX, wX].forEach((XX => XX(nX, AX))), nX.isCompiled = !0;
          let iX = null;
          return "object" === typeof nX.keywords && nX.keywords.$pattern && (nX.keywords = Object.assign({}, nX.keywords), iX = nX.keywords.$pattern, delete nX.keywords.$pattern), iX = iX || /\w+/, nX.keywords && (nX.keywords = OX(nX.keywords, XX.case_insensitive)), oX.keywordPatternRe = RX(iX, !0), AX && (nX.xd || (nX.xd = /\B|\b/), oX.beginRe = RX(oX.xd), nX.end || nX.endsWithParent || (nX.end = /\B|\b/), nX.end && (oX.endRe = RX(oX.end)), oX.terminatorEnd = cX(oX.end) || "", nX.endsWithParent && AX.terminatorEnd && (oX.terminatorEnd += (nX.end ? "|" : "") + AX.terminatorEnd)), nX.illegal && (oX.illegalRe = RX(nX.illegal)), nX.contains || (nX.contains = []), nX.contains = [].concat(...nX.contains.map((function(XX) {
            return function(XX) {
              XX.variants && !XX.cachedVariants && (XX.cachedVariants = XX.variants.map((function(RX) {
                return aX(XX, {
                  variants: null
                }, RX)
              })));
              if (XX.cachedVariants) return XX.cachedVariants;
              if (nR(XX)) return aX(XX, {
                starts: XX.starts ? aX(XX.starts) : null
              });
              if (Object.isFrozen(XX)) return aX(XX);
              return XX
            }("self" === XX ? nX : XX)
          }))), nX.contains.forEach((function(XX) {
            CX(XX, oX)
          })), nX.starts && CX(nX.starts, AX), oX.matcher = function(XX) {
            const RX = new fX;
            return XX.contains.forEach((XX => RX.addRule(XX.xd, {
              rule: XX,
              type: "xd"
            }))), XX.terminatorEnd && RX.addRule(XX.terminatorEnd, {
              type: "end"
            }), XX.illegal && RX.addRule(XX.illegal, {
              type: "illegal"
            }), RX
          }(oX), oX
        }(XX)
    }

    function nR(XX) {
      return !!XX && (XX.endsWithParent || nR(XX.starts))
    }
    class AR extends Error {
      constructor(XX, RX) {
        super(XX), this.name = "HTMLInjectionError", this.html = RX
      }
    }
    const oR = fX,
      iR = aX,
      LR = Symbol("nomatch"),
      cR = function(XX) {
        const fX = Object.create(null),
          aX = Object.create(null),
          nX = [];
        let AX = !0;
        const oX = "Could not find the language '{}', did you forget to load/include a language module?",
          iX = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let cX = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: LX
        };

        function eX(XX) {
          return cX.noHighlightRe.test(XX)
        }

        function bX(XX, RX, CX) {
          let fX = "",
            aX = "";
          "object" === typeof RX ? (fX = XX, CX = RX.ignoreIllegals, aX = RX.language) : (XR("10.7.0", "highlight(lang, code, ...args) has been deprecated."), XR("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), aX = XX, fX = RX), void 0 === CX && (CX = !0);
          const nX = {
            code: fX,
            language: aX
          };
          JX("before:highlight", nX);
          const AX = nX.result ? nX.result : QX(nX.language, nX.code, CX);
          return AX.code = nX.code, JX("after:highlight", AX), AX
        }

        function QX(XX, RX, aX, nX) {
          const iX = Object.create(null);

          function LX() {
            if (!JX.keywords) return void BX.addText(VX);
            let XX = 0;
            JX.keywordPatternRe.lastIndex = 0;
            let RX = JX.keywordPatternRe.exec(VX),
              CX = "";
            for (; RX;) {
              CX += VX.substring(XX, RX.index);
              const aX = SX.case_insensitive ? RX[0].toLowerCase() : RX[0],
                nX = (fX = aX, JX.keywords[fX]);
              if (nX) {
                const [XX, fX] = nX;
                if (BX.addText(CX), CX = "", iX[aX] = (iX[aX] || 0) + 1, iX[aX] <= 7 && (MX += fX), XX.startsWith("_")) CX += RX[0];
                else {
                  const CX = SX.classNameAliases[XX] || XX;
                  hX(RX[0], CX)
                }
              } else CX += RX[0];
              XX = JX.keywordPatternRe.lastIndex, RX = JX.keywordPatternRe.exec(VX)
            }
            var fX;
            CX += VX.substring(XX), BX.addText(CX)
          }

          function dX() {
            null != JX.subLanguage ? function() {
              if ("" === VX) return;
              let XX = null;
              if ("string" === typeof JX.subLanguage) {
                if (!fX[JX.subLanguage]) return void BX.addText(VX);
                XX = QX(JX.subLanguage, VX, !0, pX[JX.subLanguage]), pX[JX.subLanguage] = XX._top
              } else XX = TX(VX, JX.subLanguage.length ? JX.subLanguage : null);
              JX.relevance > 0 && (MX += XX.relevance), BX.__addSublanguage(XX._emitter, XX.language)
            }() : LX(), VX = ""
          }

          function hX(XX, RX) {
            "" !== XX && (BX.startScope(RX), BX.addText(XX), BX.endScope())
          }

          function PX(XX, RX) {
            let CX = 1;
            const fX = RX.length - 1;
            for (; CX <= fX;) {
              if (!XX._emit[CX]) {
                CX++;
                continue
              }
              const fX = SX.classNameAliases[XX[CX]] || XX[CX],
                aX = RX[CX];
              fX ? hX(aX, fX) : (VX = aX, LX(), VX = ""), CX++
            }
          }

          function GX(XX, RX) {
            return XX.scope && "string" === typeof XX.scope && BX.openNode(SX.classNameAliases[XX.scope] || XX.scope), XX.beginScope && (XX.beginScope._wrap ? (hX(VX, SX.classNameAliases[XX.beginScope._wrap] || XX.beginScope._wrap), VX = "") : XX.beginScope._multi && (PX(XX.beginScope, RX), VX = "")), JX = Object.create(XX, {
              parent: {
                value: JX
              }
            }), JX
          }

          function NX(XX, RX, fX) {
            let aX = function(XX, RX) {
              const CX = XX && XX.exec(RX);
              return CX && 0 === CX.index
            }(XX.endRe, fX);
            if (aX) {
              if (XX["on:end"]) {
                const fX = new CX(XX);
                XX["on:end"](RX, fX), fX.isMatchIgnored && (aX = !1)
              }
              if (aX) {
                for (; XX.endsParent && XX.parent;) XX = XX.parent;
                return XX
              }
            }
            if (XX.endsWithParent) return NX(XX.parent, RX, fX)
          }

          function eX(XX) {
            return 0 === JX.matcher.regexIndex ? (VX += XX[0], 1) : (xX = !0, 0)
          }

          function bX(XX) {
            const CX = XX[0],
              fX = RX.substring(XX.index),
              aX = NX(JX, XX, fX);
            if (!aX) return LR;
            const nX = JX;
            JX.endScope && JX.endScope._wrap ? (dX(), hX(CX, JX.endScope._wrap)) : JX.endScope && JX.endScope._multi ? (dX(), PX(JX.endScope, XX)) : nX.skip ? VX += CX : (nX.returnEnd || nX.excludeEnd || (VX += CX), dX(), nX.excludeEnd && (VX = CX));
            do {
              JX.scope && BX.closeNode(), JX.skip || JX.subLanguage || (MX += JX.relevance), JX = JX.parent
            } while (JX !== aX.parent);
            return aX.starts && GX(aX.starts, XX), nX.returnEnd ? 0 : CX.length
          }
          let uX = {};

          function jX(fX, nX) {
            const oX = nX && nX[0];
            if (VX += fX, null == oX) return dX(), 0;
            if ("xd" === uX.type && "end" === nX.type && uX.index === nX.index && "" === oX) {
              if (VX += RX.slice(nX.index, nX.index + 1), !AX) {
                const RX = new Error(`0 width match regex (${XX})`);
                throw RX.languageName = XX, RX.badRule = uX.rule, RX
              }
              return 1
            }
            if (uX = nX, "xd" === nX.type) return function(XX) {
              const RX = XX[0],
                fX = XX.rule,
                aX = new CX(fX),
                nX = [fX.__beforeBegin, fX["on:begin"]];
              for (const CX of nX)
                if (CX && (CX(XX, aX), aX.isMatchIgnored)) return eX(RX);
              return fX.skip ? VX += RX : (fX.excludeBegin && (VX += RX), dX(), fX.returnBegin || fX.excludeBegin || (VX = RX)), GX(fX, XX), fX.returnBegin ? 0 : RX.length
            }(nX);
            if ("illegal" === nX.type && !aX) {
              const XX = new Error('Illegal lexeme "' + oX + '" for mode "' + (JX.scope || "<unnamed>") + '"');
              throw XX.mode = JX, XX
            }
            if ("end" === nX.type) {
              const XX = bX(nX);
              if (XX !== LR) return XX
            }
            if ("illegal" === nX.type && "" === oX) return VX += "\n", 1;
            if (FX > 1e5 && FX > 3 * nX.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return VX += oX, oX.length
          }
          const SX = zX(XX);
          if (!SX) throw tX(oX.replace("{}", XX)), new Error('Unknown language: "' + XX + '"');
          const WX = aR(SX);
          let ZX = "",
            JX = nX || WX;
          const pX = {},
            BX = new cX.__emitter(cX);
          ! function() {
            const XX = [];
            for (let RX = JX; RX !== SX; RX = RX.parent) RX.scope && XX.unshift(RX.scope);
            XX.forEach((XX => BX.openNode(XX)))
          }();
          let VX = "",
            MX = 0,
            UX = 0,
            FX = 0,
            xX = !1;
          try {
            if (SX.__emitTokens) SX.__emitTokens(RX, BX);
            else {
              for (JX.matcher.considerAll();;) {
                FX++, xX ? xX = !1 : JX.matcher.considerAll(), JX.matcher.lastIndex = UX;
                const XX = JX.matcher.exec(RX);
                if (!XX) break;
                const CX = jX(RX.substring(UX, XX.index), XX);
                UX = XX.index + CX
              }
              jX(RX.substring(UX))
            }
            return BX.finalize(), ZX = BX.toHTML(), {
              language: XX,
              value: ZX,
              relevance: MX,
              illegal: !1,
              _emitter: BX,
              _top: JX
            }
          } catch (yX) {
            if (yX.message && yX.message.includes("Illegal")) return {
              language: XX,
              value: oR(RX),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: yX.message,
                index: UX,
                context: RX.slice(UX - 100, UX + 100),
                mode: yX.mode,
                resultSoFar: ZX
              },
              _emitter: BX
            };
            if (AX) return {
              language: XX,
              value: oR(RX),
              illegal: !1,
              relevance: 0,
              errorRaised: yX,
              _emitter: BX,
              _top: JX
            };
            throw yX
          }
        }

        function TX(XX, RX) {
          RX = RX || cX.languages || Object.keys(fX);
          const CX = function(XX) {
              const RX = {
                value: oR(XX),
                illegal: !1,
                relevance: 0,
                _top: iX,
                _emitter: new cX.__emitter(cX)
              };
              return RX._emitter.addText(XX), RX
            }(XX),
            aX = RX.filter(zX).filter(ZX).map((RX => QX(RX, XX, !1)));
          aX.unshift(CX);
          const nX = aX.sort(((XX, RX) => {
              if (XX.relevance !== RX.relevance) return RX.relevance - XX.relevance;
              if (XX.language && RX.language) {
                if (zX(XX.language).supersetOf === RX.language) return 1;
                if (zX(RX.language).supersetOf === XX.language) return -1
              }
              return 0
            })),
            [AX, oX] = nX,
            LX = AX;
          return LX.secondBest = oX, LX
        }

        function uX(XX) {
          let RX = null;
          const CX = function(XX) {
            let RX = XX.className + " ";
            RX += XX.parentNode ? XX.parentNode.className : "";
            const CX = cX.languageDetectRe.exec(RX);
            if (CX) {
              const RX = zX(CX[1]);
              return RX || (rX(oX.replace("{}", CX[1])), rX("Falling back to no-highlight mode for this block.", XX)), RX ? CX[1] : "no-highlight"
            }
            return RX.split(/\s+/).find((XX => eX(XX) || zX(XX)))
          }(XX);
          if (eX(CX)) return;
          if (JX("before:highlightElement", {
              el: XX,
              language: CX
            }), XX.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", XX);
          if (XX.children.length > 0 && (cX.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(XX)), cX.throwUnescapedHTML)) {
            throw new AR("One of your code blocks includes unescaped HTML.", XX.innerHTML)
          }
          RX = XX;
          const fX = RX.textContent,
            nX = CX ? bX(fX, {
              language: CX,
              ignoreIllegals: !0
            }) : TX(fX);
          XX.innerHTML = nX.value, XX.dataset.highlighted = "yes",
            function(XX, RX, CX) {
              const fX = RX && aX[RX] || CX;
              XX.classList.add("hljs"), XX.classList.add(`language-${fX}`)
            }(XX, CX, nX.language), XX.result = {
              language: nX.language,
              re: nX.relevance,
              relevance: nX.relevance
            }, nX.secondBest && (XX.secondBest = {
              language: nX.secondBest.language,
              relevance: nX.secondBest.relevance
            }), JX("after:highlightElement", {
              el: XX,
              result: nX,
              text: fX
            })
        }
        let jX = !1;

        function SX() {
          if ("loading" === document.readyState) return jX || window.addEventListener("DOMContentLoaded", (function() {
            SX()
          }), !1), void(jX = !0);
          document.querySelectorAll(cX.cssSelector).forEach(uX)
        }

        function zX(XX) {
          return XX = (XX || "").toLowerCase(), fX[XX] || fX[aX[XX]]
        }

        function WX(XX, RX) {
          let {
            languageName: CX
          } = RX;
          "string" === typeof XX && (XX = [XX]), XX.forEach((XX => {
            aX[XX.toLowerCase()] = CX
          }))
        }

        function ZX(XX) {
          const RX = zX(XX);
          return RX && !RX.disableAutodetect
        }

        function JX(XX, RX) {
          const CX = XX;
          nX.forEach((function(XX) {
            XX[CX] && XX[CX](RX)
          }))
        }
        Object.assign(XX, {
          highlight: bX,
          highlightAuto: TX,
          highlightAll: SX,
          highlightElement: uX,
          highlightBlock: function(XX) {
            return XR("10.7.0", "highlightBlock will be removed entirely in v12.0"), XR("10.7.0", "Please use highlightElement now."), uX(XX)
          },
          configure: function(XX) {
            cX = iR(cX, XX)
          },
          initHighlighting: () => {
            SX(), XR("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            SX(), XR("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(RX, CX) {
            let aX = null;
            try {
              aX = CX(XX)
            } catch (nX) {
              if (tX("Language definition for '{}' could not be registered.".replace("{}", RX)), !AX) throw nX;
              tX(nX), aX = iX
            }
            aX.name || (aX.name = RX), fX[RX] = aX, aX.rawDefinition = CX.bind(null, XX), aX.aliases && WX(aX.aliases, {
              languageName: RX
            })
          },
          unregisterLanguage: function(XX) {
            delete fX[XX];
            for (const RX of Object.keys(aX)) aX[RX] === XX && delete aX[RX]
          },
          listLanguages: function() {
            return Object.keys(fX)
          },
          getLanguage: zX,
          registerAliases: WX,
          autoDetection: ZX,
          inherit: iR,
          addPlugin: function(XX) {
            ! function(XX) {
              XX["before:highlightBlock"] && !XX["before:highlightElement"] && (XX["before:highlightElement"] = RX => {
                XX["before:highlightBlock"](Object.assign({
                  block: RX.el
                }, RX))
              }), XX["after:highlightBlock"] && !XX["after:highlightElement"] && (XX["after:highlightElement"] = RX => {
                XX["after:highlightBlock"](Object.assign({
                  block: RX.el
                }, RX))
              })
            }(XX), nX.push(XX)
          },
          removePlugin: function(XX) {
            const RX = nX.indexOf(XX); - 1 !== RX && nX.splice(RX, 1)
          }
        }), XX.debugMode = function() {
          AX = !1
        }, XX.safeMode = function() {
          AX = !0
        }, XX.versionString = "11.11.1", XX.regex = {
          concat: GX,
          lookahead: dX,
          either: NX,
          optional: PX,
          anyNumberOfTimes: hX
        };
        for (const CX in KX) "object" === typeof KX[CX] && RX(KX[CX]);
        return Object.assign(XX, KX), XX
      },
      dR = cR({});
    dR.newInstance = () => cR({}), XX.exports = dR, dR.HighlightJS = dR, dR.default = dR
  },
  5477: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    const fX = CX(5483)
  },
  5486: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX
    });
    const fX = "[A-Za-z$_][0-9A-Za-z$_]*",
      aX = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      nX = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      AX = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      oX = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      iX = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      LX = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      cX = [].concat(iX, AX, oX);

    function dX(XX) {
      const RX = XX.regex,
        CX = fX,
        dX = "<>",
        hX = "</>",
        PX = {
          xd: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (XX, RX) => {
            const CX = XX[0].length + XX.index,
              fX = XX.input[CX];
            if ("<" === fX || "," === fX) return void RX.ignoreMatch();
            let aX;
            ">" === fX && (((XX, RX) => {
              let {
                after: CX
              } = RX;
              const fX = "</" + XX[0].slice(1);
              return -1 !== XX.input.indexOf(fX, CX)
            })(XX, {
              after: CX
            }) || RX.ignoreMatch());
            const nX = XX.input.substring(CX);
            ((aX = nX.match(/^\s*=/)) || (aX = nX.match(/^\s+extends\s+/)) && 0 === aX.index) && RX.ignoreMatch()
          }
        },
        GX = {
          $pattern: fX,
          keyword: aX,
          literal: nX,
          built_in: cX,
          "variable.language": LX
        },
        NX = "[0-9](_?[0-9])*",
        eX = `\\.(${NX})`,
        bX = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        QX = {
          className: "number",
          variants: [{
            xd: `(\\b(${bX})((${eX})|\\.)?|(${eX}))[eE][+-]?(${NX})\\b`
          }, {
            xd: `\\b(${bX})\\b((${eX})\\b|\\.)?|(${eX})\\b`
          }, {
            xd: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xd: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xd: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xd: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xd: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        TX = {
          className: "subst",
          xd: "\\$\\{",
          end: "\\}",
          keywords: GX,
          contains: []
        },
        uX = {
          xd: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "xml"
          }
        },
        jX = {
          xd: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "css"
          }
        },
        SX = {
          xd: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "graphql"
          }
        },
        zX = {
          className: "string",
          xd: "`",
          end: "`",
          contains: [XX.BACKSLASH_ESCAPE, TX]
        },
        WX = {
          className: "comment",
          variants: [XX.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xd: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xd: "@[A-Za-z]+"
              }, {
                className: "type",
                xd: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xd: CX + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xd: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), XX.C_BLOCK_COMMENT_MODE, XX.C_LINE_COMMENT_MODE]
        },
        ZX = [XX.APOS_STRING_MODE, XX.QUOTE_STRING_MODE, uX, jX, SX, zX, {
          match: /\$\d+/
        }, QX];
      TX.contains = ZX.concat({
        xd: /\{/,
        end: /\}/,
        keywords: GX,
        contains: ["self"].concat(ZX)
      });
      const JX = [].concat(WX, TX.contains),
        pX = JX.concat([{
          xd: /(\s*)\(/,
          end: /\)/,
          keywords: GX,
          contains: ["self"].concat(JX)
        }]),
        BX = {
          className: "params",
          xd: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: GX,
          contains: pX
        },
        VX = {
          variants: [{
            match: [/class/, /\s+/, CX, /\s+/, /extends/, /\s+/, RX.concat(CX, "(", RX.concat(/\./, CX), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, CX],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        MX = {
          relevance: 0,
          match: RX.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...AX, ...oX]
          }
        },
        UX = {
          variants: [{
            match: [/function/, /\s+/, CX, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [BX],
          illegal: /%/
        };
      const FX = {
        match: RX.concat(/\b/, (xX = [...iX, "super", "import"].map((XX => `${XX}\\s*\\(`)), RX.concat("(?!", xX.join("|"), ")")), CX, RX.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var xX;
      const yX = {
          xd: RX.concat(/\./, RX.lookahead(RX.concat(CX, /(?![0-9A-Za-z$_(])/))),
          end: CX,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        kX = {
          match: [/get|set/, /\s+/, CX, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xd: /\(\)/
          }, BX]
        },
        mX = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + XX.UNDERSCORE_IDENT_RE + ")\\s*=>",
        vX = {
          match: [/const|var|let/, /\s+/, CX, /\s*/, /=\s*/, /(async\s*)?/, RX.lookahead(mX)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [BX]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: GX,
        exports: {
          PARAMS_CONTAINS: pX,
          CLASS_REFERENCE: MX
        },
        illegal: /#(?![$_A-z])/,
        contains: [XX.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xd: /^\s*['"]use (strict|asm)['"]/
        }, XX.APOS_STRING_MODE, XX.QUOTE_STRING_MODE, uX, jX, SX, zX, WX, {
          match: /\$\d+/
        }, QX, MX, {
          scope: "attr",
          match: CX + RX.lookahead(":"),
          relevance: 0
        }, vX, {
          xd: "(" + XX.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [WX, XX.REGEXP_MODE, {
            className: "function",
            xd: mX,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xd: XX.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xd: /\(\s*\)/,
                skip: !0
              }, {
                xd: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: GX,
                contains: pX
              }]
            }]
          }, {
            xd: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xd: dX,
              end: hX
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xd: PX.xd,
              "on:begin": PX.isTrulyOpeningTag,
              end: PX.end
            }],
            subLanguage: "xml",
            contains: [{
              xd: PX.xd,
              end: PX.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, UX, {
          beginKeywords: "while if switch catch for"
        }, {
          xd: "\\b(?!function)" + XX.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [BX, XX.inherit(XX.TITLE_MODE, {
            xd: CX,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, yX, {
          match: "\\$" + CX,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [BX]
        }, FX, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, VX, kX, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5488: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX
    });
    const fX = "[A-Za-z$_][0-9A-Za-z$_]*",
      aX = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      nX = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      AX = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      oX = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      iX = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      LX = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      cX = [].concat(iX, AX, oX);

    function dX(XX) {
      const RX = XX.regex,
        CX = fX,
        dX = "<>",
        hX = "</>",
        PX = {
          xd: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (XX, RX) => {
            const CX = XX[0].length + XX.index,
              fX = XX.input[CX];
            if ("<" === fX || "," === fX) return void RX.ignoreMatch();
            let aX;
            ">" === fX && (((XX, RX) => {
              let {
                after: CX
              } = RX;
              const fX = "</" + XX[0].slice(1);
              return -1 !== XX.input.indexOf(fX, CX)
            })(XX, {
              after: CX
            }) || RX.ignoreMatch());
            const nX = XX.input.substring(CX);
            ((aX = nX.match(/^\s*=/)) || (aX = nX.match(/^\s+extends\s+/)) && 0 === aX.index) && RX.ignoreMatch()
          }
        },
        GX = {
          $pattern: fX,
          keyword: aX,
          literal: nX,
          built_in: cX,
          "variable.language": LX
        },
        NX = "[0-9](_?[0-9])*",
        eX = `\\.(${NX})`,
        bX = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        QX = {
          className: "number",
          variants: [{
            xd: `(\\b(${bX})((${eX})|\\.)?|(${eX}))[eE][+-]?(${NX})\\b`
          }, {
            xd: `\\b(${bX})\\b((${eX})\\b|\\.)?|(${eX})\\b`
          }, {
            xd: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xd: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xd: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xd: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xd: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        TX = {
          className: "subst",
          xd: "\\$\\{",
          end: "\\}",
          keywords: GX,
          contains: []
        },
        uX = {
          xd: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "xml"
          }
        },
        jX = {
          xd: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "css"
          }
        },
        SX = {
          xd: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [XX.BACKSLASH_ESCAPE, TX],
            subLanguage: "graphql"
          }
        },
        zX = {
          className: "string",
          xd: "`",
          end: "`",
          contains: [XX.BACKSLASH_ESCAPE, TX]
        },
        WX = {
          className: "comment",
          variants: [XX.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xd: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xd: "@[A-Za-z]+"
              }, {
                className: "type",
                xd: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xd: CX + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xd: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), XX.C_BLOCK_COMMENT_MODE, XX.C_LINE_COMMENT_MODE]
        },
        ZX = [XX.APOS_STRING_MODE, XX.QUOTE_STRING_MODE, uX, jX, SX, zX, {
          match: /\$\d+/
        }, QX];
      TX.contains = ZX.concat({
        xd: /\{/,
        end: /\}/,
        keywords: GX,
        contains: ["self"].concat(ZX)
      });
      const JX = [].concat(WX, TX.contains),
        pX = JX.concat([{
          xd: /(\s*)\(/,
          end: /\)/,
          keywords: GX,
          contains: ["self"].concat(JX)
        }]),
        BX = {
          className: "params",
          xd: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: GX,
          contains: pX
        },
        VX = {
          variants: [{
            match: [/class/, /\s+/, CX, /\s+/, /extends/, /\s+/, RX.concat(CX, "(", RX.concat(/\./, CX), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, CX],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        MX = {
          relevance: 0,
          match: RX.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...AX, ...oX]
          }
        },
        UX = {
          variants: [{
            match: [/function/, /\s+/, CX, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [BX],
          illegal: /%/
        };
      const FX = {
        match: RX.concat(/\b/, (xX = [...iX, "super", "import"].map((XX => `${XX}\\s*\\(`)), RX.concat("(?!", xX.join("|"), ")")), CX, RX.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var xX;
      const yX = {
          xd: RX.concat(/\./, RX.lookahead(RX.concat(CX, /(?![0-9A-Za-z$_(])/))),
          end: CX,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        kX = {
          match: [/get|set/, /\s+/, CX, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xd: /\(\)/
          }, BX]
        },
        mX = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + XX.UNDERSCORE_IDENT_RE + ")\\s*=>",
        vX = {
          match: [/const|var|let/, /\s+/, CX, /\s*/, /=\s*/, /(async\s*)?/, RX.lookahead(mX)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [BX]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: GX,
        exports: {
          PARAMS_CONTAINS: pX,
          CLASS_REFERENCE: MX
        },
        illegal: /#(?![$_A-z])/,
        contains: [XX.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xd: /^\s*['"]use (strict|asm)['"]/
        }, XX.APOS_STRING_MODE, XX.QUOTE_STRING_MODE, uX, jX, SX, zX, WX, {
          match: /\$\d+/
        }, QX, MX, {
          scope: "attr",
          match: CX + RX.lookahead(":"),
          relevance: 0
        }, vX, {
          xd: "(" + XX.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [WX, XX.REGEXP_MODE, {
            className: "function",
            xd: mX,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xd: XX.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xd: /\(\s*\)/,
                skip: !0
              }, {
                xd: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: GX,
                contains: pX
              }]
            }]
          }, {
            xd: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xd: dX,
              end: hX
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xd: PX.xd,
              "on:begin": PX.isTrulyOpeningTag,
              end: PX.end
            }],
            subLanguage: "xml",
            contains: [{
              xd: PX.xd,
              end: PX.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, UX, {
          beginKeywords: "while if switch catch for"
        }, {
          xd: "\\b(?!function)" + XX.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [BX, XX.inherit(XX.TITLE_MODE, {
            xd: CX,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, yX, {
          match: "\\$" + CX,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [BX]
        }, FX, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, VX, kX, {
          match: /\$[(.]/
        }]
      }
    }

    function hX(XX) {
      const RX = XX.regex,
        CX = dX(XX),
        AX = fX,
        oX = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        iX = {
          xd: [/namespace/, /\s+/, XX.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        hX = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: oX
          },
          contains: [CX.exports.CLASS_REFERENCE]
        },
        PX = {
          $pattern: fX,
          keyword: aX.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: nX,
          built_in: cX.concat(oX),
          "variable.language": LX
        },
        GX = {
          className: "meta",
          xd: "@" + AX
        },
        NX = (XX, RX, CX) => {
          const fX = XX.contains.findIndex((XX => XX.label === RX));
          if (-1 === fX) throw new Error("can not find mode to replace");
          XX.contains.splice(fX, 1, CX)
        };
      Object.assign(CX.keywords, PX), CX.exports.PARAMS_CONTAINS.push(GX);
      const eX = CX.contains.find((XX => "attr" === XX.scope)),
        bX = Object.assign({}, eX, {
          match: RX.concat(AX, RX.lookahead(/\s*\?:/))
        });
      CX.exports.PARAMS_CONTAINS.push([CX.exports.CLASS_REFERENCE, eX, bX]), CX.contains = CX.contains.concat([GX, iX, hX, bX]), NX(CX, "shebang", XX.SHEBANG()), NX(CX, "use_strict", {
        className: "meta",
        relevance: 10,
        xd: /^\s*['"]use strict['"]/
      });
      return CX.contains.find((XX => "func.def" === XX.label)).relevance = 0, Object.assign(CX, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), CX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);