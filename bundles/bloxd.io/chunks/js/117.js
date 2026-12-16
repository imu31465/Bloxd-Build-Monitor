export const id = 117;
export const ids = [117];
export const modules = {
  7768: II => {
    function JI(II) {
      return II instanceof Map ? II.clear = II.delete = II.set = function() {
        throw new Error("map is read-only")
      } : II instanceof Set && (II.add = II.clear = II.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(II), Object.getOwnPropertyNames(II).forEach((iI => {
        const pI = II[iI],
          rI = typeof pI;
        "object" !== rI && "function" !== rI || Object.isFrozen(pI) || JI(pI)
      })), II
    }
    class iI {
      constructor(II) {
        void 0 === II.data && (II.data = {}), this.data = II.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function pI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function rI(II) {
      const JI = Object.create(null);
      for (const mI in II) JI[mI] = II[mI];
      for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
      return pI.forEach((function(II) {
        for (const iI in II) JI[iI] = II[iI]
      })), JI
    }
    const mI = II => !!II.scope;
    class EI {
      constructor(II, JI) {
        this.buffer = "", this.classPrefix = JI.classPrefix, II.walk(this)
      }
      addText(II) {
        this.buffer += pI(II)
      }
      openNode(II) {
        if (!mI(II)) return;
        const JI = ((II, JI) => {
          let {
            prefix: iI
          } = JI;
          if (II.startsWith("language:")) return II.replace("language:", "language-");
          if (II.includes(".")) {
            const JI = II.split(".");
            return [`${iI}${JI.shift()}`, ...JI.map(((II, JI) => `${II}${"_".repeat(JI+1)}`))].join(" ")
          }
          return `${iI}${II}`
        })(II.scope, {
          prefix: this.classPrefix
        });
        this.span(JI)
      }
      closeNode(II) {
        mI(II) && (this.buffer += "</span>")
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
      const JI = {
        children: []
      };
      return Object.assign(JI, II), JI
    };
    class wI {
      constructor() {
        this.Yq = gI(), this.stack = [this.Yq]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.Yq
      }
      add(II) {
        this.top.children.push(II)
      }
      openNode(II) {
        const JI = gI({
          scope: II
        });
        this.add(JI), this.stack.push(JI)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.Yq, null, 4)
      }
      walk(II) {
        return this.constructor._walk(II, this.Yq)
      }
      static _walk(II, JI) {
        return "string" === typeof JI ? II.addText(JI) : JI.children && (II.openNode(JI), JI.children.forEach((JI => this._walk(II, JI))), II.closeNode(JI)), II
      }
      static _collapse(II) {
        "string" !== typeof II && II.children && (II.children.every((II => "string" === typeof II)) ? II.children = [II.children.join("")] : II.children.forEach((II => {
          wI._collapse(II)
        })))
      }
    }
    class MI extends wI {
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
      __addSublanguage(II, JI) {
        const iI = II.root;
        JI && (iI.scope = `language:${JI}`), this.add(iI)
      }
      toHTML() {
        return new EI(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function uI(II) {
      return II ? "string" === typeof II ? II : II.source : null
    }

    function xI(II) {
      return PI("(?=", II, ")")
    }

    function kI(II) {
      return PI("(?:", II, ")*")
    }

    function eI(II) {
      return PI("(?:", II, ")?")
    }

    function PI() {
      for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
      return JI.map((II => uI(II))).join("")
    }

    function DI() {
      for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
      const pI = function(II) {
        const JI = II[II.length - 1];
        return "object" === typeof JI && JI.constructor === Object ? (II.splice(II.length - 1, 1), JI) : {}
      }(JI);
      return "(" + (pI.capture ? "" : "?:") + JI.map((II => uI(II))).join("|") + ")"
    }

    function LI(II) {
      return new RegExp(II.toString() + "|").exec("").length - 1
    }
    const XI = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function HI(II, JI) {
      let {
        joinWith: iI
      } = JI, pI = 0;
      return II.map((II => {
        pI += 1;
        const JI = pI;
        let iI = uI(II),
          rI = "";
        for (; iI.length > 0;) {
          const II = XI.exec(iI);
          if (!II) {
            rI += iI;
            break
          }
          rI += iI.substring(0, II.index), iI = iI.substring(II.index + II[0].length), "\\" === II[0][0] && II[1] ? rI += "\\" + String(Number(II[1]) + JI) : (rI += II[0], "(" === II[0] && pI++)
        }
        return rI
      })).map((II => `(${II})`)).join(iI)
    }
    const qI = "[a-zA-Z]\\w*",
      hI = "[a-zA-Z_]\\w*",
      ZI = "\\b\\d+(\\.\\d+)?",
      KI = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      yI = "\\b(0b[01]+)",
      cI = {
        Ax: "\\\\[\\s\\S]",
        relevance: 0
      },
      nI = {
        scope: "string",
        Ax: "'",
        end: "'",
        illegal: "\\n",
        contains: [cI]
      },
      CI = {
        scope: "string",
        Ax: '"',
        end: '"',
        illegal: "\\n",
        contains: [cI]
      },
      FI = function(II, JI) {
        const iI = rI({
          scope: "comment",
          Ax: II,
          end: JI,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        iI.contains.push({
          scope: "doctag",
          Ax: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const pI = DI("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return iI.contains.push({
          Ax: PI(/[ ]+/, "(", pI, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), iI
      },
      NI = FI("//", "$"),
      AI = FI("/\\*", "\\*/"),
      VI = FI("#", "$"),
      bI = {
        scope: "number",
        Ax: ZI,
        relevance: 0
      },
      WI = {
        scope: "number",
        Ax: KI,
        relevance: 0
      },
      GI = {
        scope: "number",
        Ax: yI,
        relevance: 0
      },
      jI = {
        scope: "regexp",
        Ax: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [cI, {
          Ax: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [cI]
        }]
      },
      oI = {
        scope: "title",
        Ax: qI,
        relevance: 0
      },
      fI = {
        scope: "title",
        Ax: hI,
        relevance: 0
      },
      sI = {
        Ax: "\\.\\s*" + hI,
        relevance: 0
      };
    var tI = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: nI,
      BACKSLASH_ESCAPE: cI,
      BINARY_NUMBER_MODE: GI,
      BINARY_NUMBER_RE: yI,
      COMMENT: FI,
      C_BLOCK_COMMENT_MODE: AI,
      C_LINE_COMMENT_MODE: NI,
      C_NUMBER_MODE: WI,
      C_NUMBER_RE: KI,
      END_SAME_AS_BEGIN: function(II) {
        return Object.assign(II, {
          "on:begin": (II, JI) => {
            JI.data._beginMatch = II[1]
          },
          "on:end": (II, JI) => {
            JI.data._beginMatch !== II[1] && JI.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: VI,
      IDENT_RE: qI,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: sI,
      NUMBER_MODE: bI,
      NUMBER_RE: ZI,
      PHRASAL_WORDS_MODE: {
        Ax: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: CI,
      REGEXP_MODE: jI,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const JI = /^#![ ]*\//;
        return II.binary && (II.Ax = PI(JI, /.*\b/, II.binary, /\b.*/)), rI({
          scope: "meta",
          Ax: JI,
          end: /$/,
          relevance: 0,
          "on:begin": (II, JI) => {
            0 !== II.index && JI.ignoreMatch()
          }
        }, II)
      },
      TITLE_MODE: oI,
      UNDERSCORE_IDENT_RE: hI,
      UNDERSCORE_TITLE_MODE: fI
    });

    function SI(II, JI) {
      "." === II.input[II.index - 1] && JI.ignoreMatch()
    }

    function TI(II, JI) {
      void 0 !== II.className && (II.scope = II.className, delete II.className)
    }

    function dI(II, JI) {
      JI && II.beginKeywords && (II.Ax = "\\b(" + II.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", II.__beforeBegin = SI, II.keywords = II.keywords || II.beginKeywords, delete II.beginKeywords, void 0 === II.relevance && (II.relevance = 0))
    }

    function aI(II, JI) {
      Array.isArray(II.illegal) && (II.illegal = DI(...II.illegal))
    }

    function OI(II, JI) {
      if (II.match) {
        if (II.Ax || II.end) throw new Error("begin & end are not supported with match");
        II.Ax = II.match, delete II.match
      }
    }

    function YI(II, JI) {
      void 0 === II.relevance && (II.relevance = 1)
    }
    const RI = (II, JI) => {
        if (!II.beforeMatch) return;
        if (II.starts) throw new Error("beforeMatch cannot be used with starts");
        const iI = Object.assign({}, II);
        Object.keys(II).forEach((JI => {
          delete II[JI]
        })), II.keywords = iI.keywords, II.Ax = PI(iI.beforeMatch, xI(iI.Ax)), II.starts = {
          relevance: 0,
          contains: [Object.assign(iI, {
            endsParent: !0
          })]
        }, II.relevance = 0, delete iI.beforeMatch
      },
      QI = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function UI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const pI = Object.create(null);
      return "string" === typeof II ? rI(iI, II.split(" ")) : Array.isArray(II) ? rI(iI, II) : Object.keys(II).forEach((function(iI) {
        Object.assign(pI, UI(II[iI], JI, iI))
      })), pI;

      function rI(II, iI) {
        JI && (iI = iI.map((II => II.toLowerCase()))), iI.forEach((function(JI) {
          const iI = JI.split("|");
          pI[iI[0]] = [II, lI(iI[0], iI[1])]
        }))
      }
    }

    function lI(II, JI) {
      return JI ? Number(JI) : function(II) {
        return QI.includes(II.toLowerCase())
      }(II) ? 0 : 1
    }
    const vI = {},
      zI = II => {
        console.error(II)
      },
      BI = function(II) {
        for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
        console.log(`WARN: ${II}`, ...iI)
      },
      IJ = (II, JI) => {
        vI[`${II}/${JI}`] || (console.log(`Deprecated as of ${II}. ${JI}`), vI[`${II}/${JI}`] = !0)
      },
      JJ = new Error;

    function iJ(II, JI, iI) {
      let {
        key: pI
      } = iI, rI = 0;
      const mI = II[pI],
        EI = {},
        gI = {};
      for (let wI = 1; wI <= JI.length; wI++) gI[wI + rI] = mI[wI], EI[wI + rI] = !0, rI += LI(JI[wI - 1]);
      II[pI] = gI, II[pI]._emit = EI, II[pI]._multi = !0
    }

    function pJ(II) {
      ! function(II) {
        II.scope && "object" === typeof II.scope && null !== II.scope && (II.beginScope = II.scope, delete II.scope)
      }(II), "string" === typeof II.beginScope && (II.beginScope = {
          _wrap: II.beginScope
        }), "string" === typeof II.endScope && (II.endScope = {
          _wrap: II.endScope
        }),
        function(II) {
          if (Array.isArray(II.Ax)) {
            if (II.skip || II.excludeBegin || II.returnBegin) throw zI("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), JJ;
            if ("object" !== typeof II.beginScope || null === II.beginScope) throw zI("beginScope must be object"), JJ;
            iJ(II, II.Ax, {
              key: "beginScope"
            }), II.Ax = HI(II.Ax, {
              joinWith: ""
            })
          }
        }(II),
        function(II) {
          if (Array.isArray(II.end)) {
            if (II.skip || II.excludeEnd || II.returnEnd) throw zI("skip, excludeEnd, returnEnd not compatible with endScope: {}"), JJ;
            if ("object" !== typeof II.endScope || null === II.endScope) throw zI("endScope must be object"), JJ;
            iJ(II, II.end, {
              key: "endScope"
            }), II.end = HI(II.end, {
              joinWith: ""
            })
          }
        }(II)
    }

    function rJ(II) {
      function JI(JI, iI) {
        return new RegExp(uI(JI), "m" + (II.case_insensitive ? "i" : "") + (II.unicodeRegex ? "u" : "") + (iI ? "g" : ""))
      }
      class iI {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(II, JI) {
          JI.position = this.position++, this.matchIndexes[this.matchAt] = JI, this.regexes.push([JI, II]), this.matchAt += LI(II) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const II = this.regexes.map((II => II[1]));
          this.matcherRe = JI(HI(II, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(II) {
          this.matcherRe.lastIndex = this.lastIndex;
          const JI = this.matcherRe.exec(II);
          if (!JI) return null;
          const iI = JI.findIndex(((II, JI) => JI > 0 && void 0 !== II)),
            pI = this.matchIndexes[iI];
          return JI.splice(0, iI), Object.assign(JI, pI)
        }
      }
      class pI {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(II) {
          if (this.multiRegexes[II]) return this.multiRegexes[II];
          const JI = new iI;
          return this.rules.slice(II).forEach((II => {
            let [iI, pI] = II;
            return JI.addRule(iI, pI)
          })), JI.compile(), this.multiRegexes[II] = JI, JI
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(II, JI) {
          this.rules.push([II, JI]), "Ax" === JI.type && this.count++
        }
        exec(II) {
          const JI = this.getMatcher(this.regexIndex);
          JI.lastIndex = this.lastIndex;
          let iI = JI.exec(II);
          if (this.resumingScanAtSamePosition())
            if (iI && iI.index === this.lastIndex);
            else {
              const JI = this.getMatcher(0);
              JI.lastIndex = this.lastIndex + 1, iI = JI.exec(II)
            } return iI && (this.regexIndex += iI.position + 1, this.regexIndex === this.count && this.considerAll()), iI
        }
      }
      if (II.compilerExtensions || (II.compilerExtensions = []), II.contains && II.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return II.classNameAliases = rI(II.classNameAliases || {}),
        function iI(mI, EI) {
          const gI = mI;
          if (mI.isCompiled) return gI;
          [TI, OI, pJ, RI].forEach((II => II(mI, EI))), II.compilerExtensions.forEach((II => II(mI, EI))), mI.__beforeBegin = null, [dI, aI, YI].forEach((II => II(mI, EI))), mI.isCompiled = !0;
          let wI = null;
          return "object" === typeof mI.keywords && mI.keywords.$pattern && (mI.keywords = Object.assign({}, mI.keywords), wI = mI.keywords.$pattern, delete mI.keywords.$pattern), wI = wI || /\w+/, mI.keywords && (mI.keywords = UI(mI.keywords, II.case_insensitive)), gI.keywordPatternRe = JI(wI, !0), EI && (mI.Ax || (mI.Ax = /\B|\b/), gI.beginRe = JI(gI.Ax), mI.end || mI.endsWithParent || (mI.end = /\B|\b/), mI.end && (gI.endRe = JI(gI.end)), gI.terminatorEnd = uI(gI.end) || "", mI.endsWithParent && EI.terminatorEnd && (gI.terminatorEnd += (mI.end ? "|" : "") + EI.terminatorEnd)), mI.illegal && (gI.illegalRe = JI(mI.illegal)), mI.contains || (mI.contains = []), mI.contains = [].concat(...mI.contains.map((function(II) {
            return function(II) {
              II.variants && !II.cachedVariants && (II.cachedVariants = II.variants.map((function(JI) {
                return rI(II, {
                  variants: null
                }, JI)
              })));
              if (II.cachedVariants) return II.cachedVariants;
              if (mJ(II)) return rI(II, {
                starts: II.starts ? rI(II.starts) : null
              });
              if (Object.isFrozen(II)) return rI(II);
              return II
            }("self" === II ? mI : II)
          }))), mI.contains.forEach((function(II) {
            iI(II, gI)
          })), mI.starts && iI(mI.starts, EI), gI.matcher = function(II) {
            const JI = new pI;
            return II.contains.forEach((II => JI.addRule(II.Ax, {
              rule: II,
              type: "Ax"
            }))), II.terminatorEnd && JI.addRule(II.terminatorEnd, {
              type: "end"
            }), II.illegal && JI.addRule(II.illegal, {
              type: "illegal"
            }), JI
          }(gI), gI
        }(II)
    }

    function mJ(II) {
      return !!II && (II.endsWithParent || mJ(II.starts))
    }
    class EJ extends Error {
      constructor(II, JI) {
        super(II), this.name = "HTMLInjectionError", this.html = JI
      }
    }
    const gJ = pI,
      wJ = rI,
      MJ = Symbol("nomatch"),
      uJ = function(II) {
        const pI = Object.create(null),
          rI = Object.create(null),
          mI = [];
        let EI = !0;
        const gI = "Could not find the language '{}', did you forget to load/include a language module?",
          wI = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let uI = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: MI
        };

        function LI(II) {
          return uI.noHighlightRe.test(II)
        }

        function XI(II, JI, iI) {
          let pI = "",
            rI = "";
          "object" === typeof JI ? (pI = II, iI = JI.ignoreIllegals, rI = JI.language) : (IJ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), IJ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), rI = II, pI = JI), void 0 === iI && (iI = !0);
          const mI = {
            code: pI,
            language: rI
          };
          CI("before:highlight", mI);
          const EI = mI.result ? mI.result : HI(mI.language, mI.code, iI);
          return EI.code = mI.code, CI("after:highlight", EI), EI
        }

        function HI(II, JI, rI, mI) {
          const wI = Object.create(null);

          function MI() {
            if (!CI.keywords) return void NI.addText(AI);
            let II = 0;
            CI.keywordPatternRe.lastIndex = 0;
            let JI = CI.keywordPatternRe.exec(AI),
              iI = "";
            for (; JI;) {
              iI += AI.substring(II, JI.index);
              const rI = KI.case_insensitive ? JI[0].toLowerCase() : JI[0],
                mI = (pI = rI, CI.keywords[pI]);
              if (mI) {
                const [II, pI] = mI;
                if (NI.addText(iI), iI = "", wI[rI] = (wI[rI] || 0) + 1, wI[rI] <= 7 && (VI += pI), II.startsWith("_")) iI += JI[0];
                else {
                  const iI = KI.classNameAliases[II] || II;
                  kI(JI[0], iI)
                }
              } else iI += JI[0];
              II = CI.keywordPatternRe.lastIndex, JI = CI.keywordPatternRe.exec(AI)
            }
            var pI;
            iI += AI.substring(II), NI.addText(iI)
          }

          function xI() {
            null != CI.subLanguage ? function() {
              if ("" === AI) return;
              let II = null;
              if ("string" === typeof CI.subLanguage) {
                if (!pI[CI.subLanguage]) return void NI.addText(AI);
                II = HI(CI.subLanguage, AI, !0, FI[CI.subLanguage]), FI[CI.subLanguage] = II._top
              } else II = qI(AI, CI.subLanguage.length ? CI.subLanguage : null);
              CI.relevance > 0 && (VI += II.relevance), NI.__addSublanguage(II._emitter, II.language)
            }() : MI(), AI = ""
          }

          function kI(II, JI) {
            "" !== II && (NI.startScope(JI), NI.addText(II), NI.endScope())
          }

          function eI(II, JI) {
            let iI = 1;
            const pI = JI.length - 1;
            for (; iI <= pI;) {
              if (!II._emit[iI]) {
                iI++;
                continue
              }
              const pI = KI.classNameAliases[II[iI]] || II[iI],
                rI = JI[iI];
              pI ? kI(rI, pI) : (AI = rI, MI(), AI = ""), iI++
            }
          }

          function PI(II, JI) {
            return II.scope && "string" === typeof II.scope && NI.openNode(KI.classNameAliases[II.scope] || II.scope), II.beginScope && (II.beginScope._wrap ? (kI(AI, KI.classNameAliases[II.beginScope._wrap] || II.beginScope._wrap), AI = "") : II.beginScope._multi && (eI(II.beginScope, JI), AI = "")), CI = Object.create(II, {
              parent: {
                value: CI
              }
            }), CI
          }

          function DI(II, JI, pI) {
            let rI = function(II, JI) {
              const iI = II && II.exec(JI);
              return iI && 0 === iI.index
            }(II.endRe, pI);
            if (rI) {
              if (II["on:end"]) {
                const pI = new iI(II);
                II["on:end"](JI, pI), pI.isMatchIgnored && (rI = !1)
              }
              if (rI) {
                for (; II.endsParent && II.parent;) II = II.parent;
                return II
              }
            }
            if (II.endsWithParent) return DI(II.parent, JI, pI)
          }

          function LI(II) {
            return 0 === CI.matcher.regexIndex ? (AI += II[0], 1) : (GI = !0, 0)
          }

          function XI(II) {
            const iI = II[0],
              pI = JI.substring(II.index),
              rI = DI(CI, II, pI);
            if (!rI) return MJ;
            const mI = CI;
            CI.endScope && CI.endScope._wrap ? (xI(), kI(iI, CI.endScope._wrap)) : CI.endScope && CI.endScope._multi ? (xI(), eI(CI.endScope, II)) : mI.skip ? AI += iI : (mI.returnEnd || mI.excludeEnd || (AI += iI), xI(), mI.excludeEnd && (AI = iI));
            do {
              CI.scope && NI.closeNode(), CI.skip || CI.subLanguage || (VI += CI.relevance), CI = CI.parent
            } while (CI !== rI.parent);
            return rI.starts && PI(rI.starts, II), mI.returnEnd ? 0 : iI.length
          }
          let hI = {};

          function ZI(pI, mI) {
            const gI = mI && mI[0];
            if (AI += pI, null == gI) return xI(), 0;
            if ("Ax" === hI.type && "end" === mI.type && hI.index === mI.index && "" === gI) {
              if (AI += JI.slice(mI.index, mI.index + 1), !EI) {
                const JI = new Error(`0 width match regex (${II})`);
                throw JI.languageName = II, JI.badRule = hI.rule, JI
              }
              return 1
            }
            if (hI = mI, "Ax" === mI.type) return function(II) {
              const JI = II[0],
                pI = II.rule,
                rI = new iI(pI),
                mI = [pI.__beforeBegin, pI["on:begin"]];
              for (const iI of mI)
                if (iI && (iI(II, rI), rI.isMatchIgnored)) return LI(JI);
              return pI.skip ? AI += JI : (pI.excludeBegin && (AI += JI), xI(), pI.returnBegin || pI.excludeBegin || (AI = JI)), PI(pI, II), pI.returnBegin ? 0 : JI.length
            }(mI);
            if ("illegal" === mI.type && !rI) {
              const II = new Error('Illegal lexeme "' + gI + '" for mode "' + (CI.scope || "<unnamed>") + '"');
              throw II.mode = CI, II
            }
            if ("end" === mI.type) {
              const II = XI(mI);
              if (II !== MJ) return II
            }
            if ("illegal" === mI.type && "" === gI) return AI += "\n", 1;
            if (WI > 1e5 && WI > 3 * mI.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return AI += gI, gI.length
          }
          const KI = yI(II);
          if (!KI) throw zI(gI.replace("{}", II)), new Error('Unknown language: "' + II + '"');
          const cI = rJ(KI);
          let nI = "",
            CI = mI || cI;
          const FI = {},
            NI = new uI.__emitter(uI);
          ! function() {
            const II = [];
            for (let JI = CI; JI !== KI; JI = JI.parent) JI.scope && II.unshift(JI.scope);
            II.forEach((II => NI.openNode(II)))
          }();
          let AI = "",
            VI = 0,
            bI = 0,
            WI = 0,
            GI = !1;
          try {
            if (KI.__emitTokens) KI.__emitTokens(JI, NI);
            else {
              for (CI.matcher.considerAll();;) {
                WI++, GI ? GI = !1 : CI.matcher.considerAll(), CI.matcher.lastIndex = bI;
                const II = CI.matcher.exec(JI);
                if (!II) break;
                const iI = ZI(JI.substring(bI, II.index), II);
                bI = II.index + iI
              }
              ZI(JI.substring(bI))
            }
            return NI.finalize(), nI = NI.toHTML(), {
              language: II,
              value: nI,
              relevance: VI,
              illegal: !1,
              _emitter: NI,
              _top: CI
            }
          } catch (jI) {
            if (jI.message && jI.message.includes("Illegal")) return {
              language: II,
              value: gJ(JI),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: jI.message,
                index: bI,
                context: JI.slice(bI - 100, bI + 100),
                mode: jI.mode,
                resultSoFar: nI
              },
              _emitter: NI
            };
            if (EI) return {
              language: II,
              value: gJ(JI),
              illegal: !1,
              relevance: 0,
              errorRaised: jI,
              _emitter: NI,
              _top: CI
            };
            throw jI
          }
        }

        function qI(II, JI) {
          JI = JI || uI.languages || Object.keys(pI);
          const iI = function(II) {
              const JI = {
                value: gJ(II),
                illegal: !1,
                relevance: 0,
                _top: wI,
                _emitter: new uI.__emitter(uI)
              };
              return JI._emitter.addText(II), JI
            }(II),
            rI = JI.filter(yI).filter(nI).map((JI => HI(JI, II, !1)));
          rI.unshift(iI);
          const mI = rI.sort(((II, JI) => {
              if (II.relevance !== JI.relevance) return JI.relevance - II.relevance;
              if (II.language && JI.language) {
                if (yI(II.language).supersetOf === JI.language) return 1;
                if (yI(JI.language).supersetOf === II.language) return -1
              }
              return 0
            })),
            [EI, gI] = mI,
            MI = EI;
          return MI.secondBest = gI, MI
        }

        function hI(II) {
          let JI = null;
          const iI = function(II) {
            let JI = II.className + " ";
            JI += II.parentNode ? II.parentNode.className : "";
            const iI = uI.languageDetectRe.exec(JI);
            if (iI) {
              const JI = yI(iI[1]);
              return JI || (BI(gI.replace("{}", iI[1])), BI("Falling back to no-highlight mode for this block.", II)), JI ? iI[1] : "no-highlight"
            }
            return JI.split(/\s+/).find((II => LI(II) || yI(II)))
          }(II);
          if (LI(iI)) return;
          if (CI("before:highlightElement", {
              el: II,
              language: iI
            }), II.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", II);
          if (II.children.length > 0 && (uI.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(II)), uI.throwUnescapedHTML)) {
            throw new EJ("One of your code blocks includes unescaped HTML.", II.innerHTML)
          }
          JI = II;
          const pI = JI.textContent,
            mI = iI ? XI(pI, {
              language: iI,
              ignoreIllegals: !0
            }) : qI(pI);
          II.innerHTML = mI.value, II.dataset.highlighted = "yes",
            function(II, JI, iI) {
              const pI = JI && rI[JI] || iI;
              II.classList.add("hljs"), II.classList.add(`language-${pI}`)
            }(II, iI, mI.language), II.result = {
              language: mI.language,
              re: mI.relevance,
              relevance: mI.relevance
            }, mI.secondBest && (II.secondBest = {
              language: mI.secondBest.language,
              relevance: mI.secondBest.relevance
            }), CI("after:highlightElement", {
              el: II,
              result: mI,
              text: pI
            })
        }
        let ZI = !1;

        function KI() {
          if ("loading" === document.readyState) return ZI || window.addEventListener("DOMContentLoaded", (function() {
            KI()
          }), !1), void(ZI = !0);
          document.querySelectorAll(uI.cssSelector).forEach(hI)
        }

        function yI(II) {
          return II = (II || "").toLowerCase(), pI[II] || pI[rI[II]]
        }

        function cI(II, JI) {
          let {
            languageName: iI
          } = JI;
          "string" === typeof II && (II = [II]), II.forEach((II => {
            rI[II.toLowerCase()] = iI
          }))
        }

        function nI(II) {
          const JI = yI(II);
          return JI && !JI.disableAutodetect
        }

        function CI(II, JI) {
          const iI = II;
          mI.forEach((function(II) {
            II[iI] && II[iI](JI)
          }))
        }
        Object.assign(II, {
          highlight: XI,
          highlightAuto: qI,
          highlightAll: KI,
          highlightElement: hI,
          highlightBlock: function(II) {
            return IJ("10.7.0", "highlightBlock will be removed entirely in v12.0"), IJ("10.7.0", "Please use highlightElement now."), hI(II)
          },
          configure: function(II) {
            uI = wJ(uI, II)
          },
          initHighlighting: () => {
            KI(), IJ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            KI(), IJ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(JI, iI) {
            let rI = null;
            try {
              rI = iI(II)
            } catch (mI) {
              if (zI("Language definition for '{}' could not be registered.".replace("{}", JI)), !EI) throw mI;
              zI(mI), rI = wI
            }
            rI.name || (rI.name = JI), pI[JI] = rI, rI.rawDefinition = iI.bind(null, II), rI.aliases && cI(rI.aliases, {
              languageName: JI
            })
          },
          unregisterLanguage: function(II) {
            delete pI[II];
            for (const JI of Object.keys(rI)) rI[JI] === II && delete rI[JI]
          },
          listLanguages: function() {
            return Object.keys(pI)
          },
          getLanguage: yI,
          registerAliases: cI,
          autoDetection: nI,
          inherit: wJ,
          addPlugin: function(II) {
            ! function(II) {
              II["before:highlightBlock"] && !II["before:highlightElement"] && (II["before:highlightElement"] = JI => {
                II["before:highlightBlock"](Object.assign({
                  block: JI.el
                }, JI))
              }), II["after:highlightBlock"] && !II["after:highlightElement"] && (II["after:highlightElement"] = JI => {
                II["after:highlightBlock"](Object.assign({
                  block: JI.el
                }, JI))
              })
            }(II), mI.push(II)
          },
          removePlugin: function(II) {
            const JI = mI.indexOf(II); - 1 !== JI && mI.splice(JI, 1)
          }
        }), II.debugMode = function() {
          EI = !1
        }, II.safeMode = function() {
          EI = !0
        }, II.versionString = "11.11.1", II.regex = {
          concat: PI,
          lookahead: xI,
          either: DI,
          optional: eI,
          anyNumberOfTimes: kI
        };
        for (const iI in tI) "object" === typeof tI[iI] && JI(tI[iI]);
        return Object.assign(II, tI), II
      },
      xJ = uJ({});
    xJ.newInstance = () => uJ({}), II.exports = xJ, xJ.HighlightJS = xJ, xJ.default = xJ
  },
  7764: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = iI(7768)
  },
  7774: (II, JI, iI) => {
    iI.d(JI, {
      d: () => xI
    });
    const pI = "[A-Za-z$_][0-9A-Za-z$_]*",
      rI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      mI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      EI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      wI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      MI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      uI = [].concat(wI, EI, gI);

    function xI(II) {
      const JI = II.regex,
        iI = pI,
        xI = "<>",
        kI = "</>",
        eI = {
          Ax: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, JI) => {
            const iI = II[0].length + II.index,
              pI = II.input[iI];
            if ("<" === pI || "," === pI) return void JI.ignoreMatch();
            let rI;
            ">" === pI && (((II, JI) => {
              let {
                after: iI
              } = JI;
              const pI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(pI, iI)
            })(II, {
              after: iI
            }) || JI.ignoreMatch());
            const mI = II.input.substring(iI);
            ((rI = mI.match(/^\s*=/)) || (rI = mI.match(/^\s+extends\s+/)) && 0 === rI.index) && JI.ignoreMatch()
          }
        },
        PI = {
          $pattern: pI,
          keyword: rI,
          literal: mI,
          built_in: uI,
          "variable.language": MI
        },
        DI = "[0-9](_?[0-9])*",
        LI = `\\.(${DI})`,
        XI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        HI = {
          className: "number",
          variants: [{
            Ax: `(\\b(${XI})((${LI})|\\.)?|(${LI}))[eE][+-]?(${DI})\\b`
          }, {
            Ax: `\\b(${XI})\\b((${LI})\\b|\\.)?|(${LI})\\b`
          }, {
            Ax: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Ax: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Ax: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Ax: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Ax: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        qI = {
          className: "subst",
          Ax: "\\$\\{",
          end: "\\}",
          keywords: PI,
          contains: []
        },
        hI = {
          Ax: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "xml"
          }
        },
        ZI = {
          Ax: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "css"
          }
        },
        KI = {
          Ax: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "graphql"
          }
        },
        yI = {
          className: "string",
          Ax: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, qI]
        },
        cI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Ax: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Ax: "@[A-Za-z]+"
              }, {
                className: "type",
                Ax: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Ax: iI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Ax: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        nI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, hI, ZI, KI, yI, {
          match: /\$\d+/
        }, HI];
      qI.contains = nI.concat({
        Ax: /\{/,
        end: /\}/,
        keywords: PI,
        contains: ["self"].concat(nI)
      });
      const CI = [].concat(cI, qI.contains),
        FI = CI.concat([{
          Ax: /(\s*)\(/,
          end: /\)/,
          keywords: PI,
          contains: ["self"].concat(CI)
        }]),
        NI = {
          className: "params",
          Ax: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: PI,
          contains: FI
        },
        AI = {
          variants: [{
            match: [/class/, /\s+/, iI, /\s+/, /extends/, /\s+/, JI.concat(iI, "(", JI.concat(/\./, iI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, iI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        VI = {
          relevance: 0,
          match: JI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...EI, ...gI]
          }
        },
        bI = {
          variants: [{
            match: [/function/, /\s+/, iI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [NI],
          illegal: /%/
        };
      const WI = {
        match: JI.concat(/\b/, (GI = [...wI, "super", "import"].map((II => `${II}\\s*\\(`)), JI.concat("(?!", GI.join("|"), ")")), iI, JI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var GI;
      const jI = {
          Ax: JI.concat(/\./, JI.lookahead(JI.concat(iI, /(?![0-9A-Za-z$_(])/))),
          end: iI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        oI = {
          match: [/get|set/, /\s+/, iI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Ax: /\(\)/
          }, NI]
        },
        fI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        sI = {
          match: [/const|var|let/, /\s+/, iI, /\s*/, /=\s*/, /(async\s*)?/, JI.lookahead(fI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [NI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: PI,
        exports: {
          PARAMS_CONTAINS: FI,
          CLASS_REFERENCE: VI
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
          Ax: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, hI, ZI, KI, yI, cI, {
          match: /\$\d+/
        }, HI, VI, {
          scope: "attr",
          match: iI + JI.lookahead(":"),
          relevance: 0
        }, sI, {
          Ax: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [cI, II.REGEXP_MODE, {
            className: "function",
            Ax: fI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Ax: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Ax: /\(\s*\)/,
                skip: !0
              }, {
                Ax: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: PI,
                contains: FI
              }]
            }]
          }, {
            Ax: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Ax: xI,
              end: kI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Ax: eI.Ax,
              "on:begin": eI.isTrulyOpeningTag,
              end: eI.end
            }],
            subLanguage: "xml",
            contains: [{
              Ax: eI.Ax,
              end: eI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, bI, {
          beginKeywords: "while if switch catch for"
        }, {
          Ax: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [NI, II.inherit(II.TITLE_MODE, {
            Ax: iI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, jI, {
          match: "\\$" + iI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [NI]
        }, WI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, AI, oI, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7783: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI
    });
    const pI = "[A-Za-z$_][0-9A-Za-z$_]*",
      rI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      mI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      EI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      wI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      MI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      uI = [].concat(wI, EI, gI);

    function xI(II) {
      const JI = II.regex,
        iI = pI,
        xI = "<>",
        kI = "</>",
        eI = {
          Ax: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, JI) => {
            const iI = II[0].length + II.index,
              pI = II.input[iI];
            if ("<" === pI || "," === pI) return void JI.ignoreMatch();
            let rI;
            ">" === pI && (((II, JI) => {
              let {
                after: iI
              } = JI;
              const pI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(pI, iI)
            })(II, {
              after: iI
            }) || JI.ignoreMatch());
            const mI = II.input.substring(iI);
            ((rI = mI.match(/^\s*=/)) || (rI = mI.match(/^\s+extends\s+/)) && 0 === rI.index) && JI.ignoreMatch()
          }
        },
        PI = {
          $pattern: pI,
          keyword: rI,
          literal: mI,
          built_in: uI,
          "variable.language": MI
        },
        DI = "[0-9](_?[0-9])*",
        LI = `\\.(${DI})`,
        XI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        HI = {
          className: "number",
          variants: [{
            Ax: `(\\b(${XI})((${LI})|\\.)?|(${LI}))[eE][+-]?(${DI})\\b`
          }, {
            Ax: `\\b(${XI})\\b((${LI})\\b|\\.)?|(${LI})\\b`
          }, {
            Ax: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Ax: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Ax: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Ax: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Ax: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        qI = {
          className: "subst",
          Ax: "\\$\\{",
          end: "\\}",
          keywords: PI,
          contains: []
        },
        hI = {
          Ax: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "xml"
          }
        },
        ZI = {
          Ax: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "css"
          }
        },
        KI = {
          Ax: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, qI],
            subLanguage: "graphql"
          }
        },
        yI = {
          className: "string",
          Ax: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, qI]
        },
        cI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Ax: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Ax: "@[A-Za-z]+"
              }, {
                className: "type",
                Ax: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Ax: iI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Ax: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        nI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, hI, ZI, KI, yI, {
          match: /\$\d+/
        }, HI];
      qI.contains = nI.concat({
        Ax: /\{/,
        end: /\}/,
        keywords: PI,
        contains: ["self"].concat(nI)
      });
      const CI = [].concat(cI, qI.contains),
        FI = CI.concat([{
          Ax: /(\s*)\(/,
          end: /\)/,
          keywords: PI,
          contains: ["self"].concat(CI)
        }]),
        NI = {
          className: "params",
          Ax: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: PI,
          contains: FI
        },
        AI = {
          variants: [{
            match: [/class/, /\s+/, iI, /\s+/, /extends/, /\s+/, JI.concat(iI, "(", JI.concat(/\./, iI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, iI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        VI = {
          relevance: 0,
          match: JI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...EI, ...gI]
          }
        },
        bI = {
          variants: [{
            match: [/function/, /\s+/, iI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [NI],
          illegal: /%/
        };
      const WI = {
        match: JI.concat(/\b/, (GI = [...wI, "super", "import"].map((II => `${II}\\s*\\(`)), JI.concat("(?!", GI.join("|"), ")")), iI, JI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var GI;
      const jI = {
          Ax: JI.concat(/\./, JI.lookahead(JI.concat(iI, /(?![0-9A-Za-z$_(])/))),
          end: iI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        oI = {
          match: [/get|set/, /\s+/, iI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Ax: /\(\)/
          }, NI]
        },
        fI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        sI = {
          match: [/const|var|let/, /\s+/, iI, /\s*/, /=\s*/, /(async\s*)?/, JI.lookahead(fI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [NI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: PI,
        exports: {
          PARAMS_CONTAINS: FI,
          CLASS_REFERENCE: VI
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
          Ax: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, hI, ZI, KI, yI, cI, {
          match: /\$\d+/
        }, HI, VI, {
          scope: "attr",
          match: iI + JI.lookahead(":"),
          relevance: 0
        }, sI, {
          Ax: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [cI, II.REGEXP_MODE, {
            className: "function",
            Ax: fI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Ax: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Ax: /\(\s*\)/,
                skip: !0
              }, {
                Ax: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: PI,
                contains: FI
              }]
            }]
          }, {
            Ax: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Ax: xI,
              end: kI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Ax: eI.Ax,
              "on:begin": eI.isTrulyOpeningTag,
              end: eI.end
            }],
            subLanguage: "xml",
            contains: [{
              Ax: eI.Ax,
              end: eI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, bI, {
          beginKeywords: "while if switch catch for"
        }, {
          Ax: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [NI, II.inherit(II.TITLE_MODE, {
            Ax: iI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, jI, {
          match: "\\$" + iI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [NI]
        }, WI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, AI, oI, {
          match: /\$[(.]/
        }]
      }
    }

    function kI(II) {
      const JI = II.regex,
        iI = xI(II),
        EI = pI,
        gI = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        wI = {
          Ax: [/namespace/, /\s+/, II.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        kI = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: gI
          },
          contains: [iI.exports.CLASS_REFERENCE]
        },
        eI = {
          $pattern: pI,
          keyword: rI.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: mI,
          built_in: uI.concat(gI),
          "variable.language": MI
        },
        PI = {
          className: "meta",
          Ax: "@" + EI
        },
        DI = (II, JI, iI) => {
          const pI = II.contains.findIndex((II => II.label === JI));
          if (-1 === pI) throw new Error("can not find mode to replace");
          II.contains.splice(pI, 1, iI)
        };
      Object.assign(iI.keywords, eI), iI.exports.PARAMS_CONTAINS.push(PI);
      const LI = iI.contains.find((II => "attr" === II.scope)),
        XI = Object.assign({}, LI, {
          match: JI.concat(EI, JI.lookahead(/\s*\?:/))
        });
      iI.exports.PARAMS_CONTAINS.push([iI.exports.CLASS_REFERENCE, LI, XI]), iI.contains = iI.contains.concat([PI, wI, kI, XI]), DI(iI, "shebang", II.SHEBANG()), DI(iI, "use_strict", {
        className: "meta",
        relevance: 10,
        Ax: /^\s*['"]use strict['"]/
      });
      return iI.contains.find((II => "func.def" === II.label)).relevance = 0, Object.assign(iI, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);