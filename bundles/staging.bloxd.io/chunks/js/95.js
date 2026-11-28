export const id = 95;
export const ids = [95];
export const modules = {
  5605: JJ => {
    function ZJ(JJ) {
      return JJ instanceof Map ? JJ.clear = JJ.delete = JJ.set = function() {
        throw new Error("map is read-only")
      } : JJ instanceof Set && (JJ.add = JJ.clear = JJ.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(JJ), Object.getOwnPropertyNames(JJ).forEach((cJ => {
        const eJ = JJ[cJ],
          sJ = typeof eJ;
        "object" !== sJ && "function" !== sJ || Object.isFrozen(eJ) || ZJ(eJ)
      })), JJ
    }
    class cJ {
      constructor(JJ) {
        void 0 === JJ.data && (JJ.data = {}), this.data = JJ.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function eJ(JJ) {
      return JJ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function sJ(JJ) {
      const ZJ = Object.create(null);
      for (const nJ in JJ) ZJ[nJ] = JJ[nJ];
      for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
      return eJ.forEach((function(JJ) {
        for (const cJ in JJ) ZJ[cJ] = JJ[cJ]
      })), ZJ
    }
    const nJ = JJ => !!JJ.scope;
    class WJ {
      constructor(JJ, ZJ) {
        this.buffer = "", this.classPrefix = ZJ.classPrefix, JJ.walk(this)
      }
      addText(JJ) {
        this.buffer += eJ(JJ)
      }
      openNode(JJ) {
        if (!nJ(JJ)) return;
        const ZJ = ((JJ, ZJ) => {
          let {
            prefix: cJ
          } = ZJ;
          if (JJ.startsWith("language:")) return JJ.replace("language:", "language-");
          if (JJ.includes(".")) {
            const ZJ = JJ.split(".");
            return [`${cJ}${ZJ.shift()}`, ...ZJ.map(((JJ, ZJ) => `${JJ}${"_".repeat(ZJ+1)}`))].join(" ")
          }
          return `${cJ}${JJ}`
        })(JJ.scope, {
          prefix: this.classPrefix
        });
        this.span(ZJ)
      }
      closeNode(JJ) {
        nJ(JJ) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(JJ) {
        this.buffer += `<span class="${JJ}">`
      }
    }
    const PJ = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ZJ = {
        children: []
      };
      return Object.assign(ZJ, JJ), ZJ
    };
    class xJ {
      constructor() {
        this.pI = PJ(), this.stack = [this.pI]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.pI
      }
      add(JJ) {
        this.top.children.push(JJ)
      }
      openNode(JJ) {
        const ZJ = PJ({
          scope: JJ
        });
        this.add(ZJ), this.stack.push(ZJ)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.pI, null, 4)
      }
      walk(JJ) {
        return this.constructor._walk(JJ, this.pI)
      }
      static _walk(JJ, ZJ) {
        return "string" === typeof ZJ ? JJ.addText(ZJ) : ZJ.children && (JJ.openNode(ZJ), ZJ.children.forEach((ZJ => this._walk(JJ, ZJ))), JJ.closeNode(ZJ)), JJ
      }
      static _collapse(JJ) {
        "string" !== typeof JJ && JJ.children && (JJ.children.every((JJ => "string" === typeof JJ)) ? JJ.children = [JJ.children.join("")] : JJ.children.forEach((JJ => {
          xJ._collapse(JJ)
        })))
      }
    }
    class FJ extends xJ {
      constructor(JJ) {
        super(), this.options = JJ
      }
      addText(JJ) {
        "" !== JJ && this.add(JJ)
      }
      startScope(JJ) {
        this.openNode(JJ)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(JJ, ZJ) {
        const cJ = JJ.root;
        ZJ && (cJ.scope = `language:${ZJ}`), this.add(cJ)
      }
      toHTML() {
        return new WJ(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function iJ(JJ) {
      return JJ ? "string" === typeof JJ ? JJ : JJ.source : null
    }

    function hJ(JJ) {
      return CJ("(?=", JJ, ")")
    }

    function SJ(JJ) {
      return CJ("(?:", JJ, ")*")
    }

    function RJ(JJ) {
      return CJ("(?:", JJ, ")?")
    }

    function CJ() {
      for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
      return ZJ.map((JJ => iJ(JJ))).join("")
    }

    function tJ() {
      for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
      const eJ = function(JJ) {
        const ZJ = JJ[JJ.length - 1];
        return "object" === typeof ZJ && ZJ.constructor === Object ? (JJ.splice(JJ.length - 1, 1), ZJ) : {}
      }(ZJ);
      return "(" + (eJ.capture ? "" : "?:") + ZJ.map((JJ => iJ(JJ))).join("|") + ")"
    }

    function gJ(JJ) {
      return new RegExp(JJ.toString() + "|").exec("").length - 1
    }
    const pJ = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function qJ(JJ, ZJ) {
      let {
        joinWith: cJ
      } = ZJ, eJ = 0;
      return JJ.map((JJ => {
        eJ += 1;
        const ZJ = eJ;
        let cJ = iJ(JJ),
          sJ = "";
        for (; cJ.length > 0;) {
          const JJ = pJ.exec(cJ);
          if (!JJ) {
            sJ += cJ;
            break
          }
          sJ += cJ.substring(0, JJ.index), cJ = cJ.substring(JJ.index + JJ[0].length), "\\" === JJ[0][0] && JJ[1] ? sJ += "\\" + String(Number(JJ[1]) + ZJ) : (sJ += JJ[0], "(" === JJ[0] && eJ++)
        }
        return sJ
      })).map((JJ => `(${JJ})`)).join(cJ)
    }
    const jJ = "[a-zA-Z]\\w*",
      IJ = "[a-zA-Z_]\\w*",
      wJ = "\\b\\d+(\\.\\d+)?",
      LJ = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      AJ = "\\b(0b[01]+)",
      bJ = {
        Mh: "\\\\[\\s\\S]",
        relevance: 0
      },
      EJ = {
        scope: "string",
        Mh: "'",
        end: "'",
        illegal: "\\n",
        contains: [bJ]
      },
      HJ = {
        scope: "string",
        Mh: '"',
        end: '"',
        illegal: "\\n",
        contains: [bJ]
      },
      aJ = function(JJ, ZJ) {
        const cJ = sJ({
          scope: "comment",
          Mh: JJ,
          end: ZJ,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        cJ.contains.push({
          scope: "doctag",
          Mh: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const eJ = tJ("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return cJ.contains.push({
          Mh: CJ(/[ ]+/, "(", eJ, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), cJ
      },
      vJ = aJ("//", "$"),
      zJ = aJ("/\\*", "\\*/"),
      QJ = aJ("#", "$"),
      VJ = {
        scope: "number",
        Mh: wJ,
        relevance: 0
      },
      GJ = {
        scope: "number",
        Mh: LJ,
        relevance: 0
      },
      kJ = {
        scope: "number",
        Mh: AJ,
        relevance: 0
      },
      dJ = {
        scope: "regexp",
        Mh: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [bJ, {
          Mh: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [bJ]
        }]
      },
      MJ = {
        scope: "title",
        Mh: jJ,
        relevance: 0
      },
      YJ = {
        scope: "title",
        Mh: IJ,
        relevance: 0
      },
      uJ = {
        Mh: "\\.\\s*" + IJ,
        relevance: 0
      };
    var OJ = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: EJ,
      BACKSLASH_ESCAPE: bJ,
      BINARY_NUMBER_MODE: kJ,
      BINARY_NUMBER_RE: AJ,
      COMMENT: aJ,
      C_BLOCK_COMMENT_MODE: zJ,
      C_LINE_COMMENT_MODE: vJ,
      C_NUMBER_MODE: GJ,
      C_NUMBER_RE: LJ,
      END_SAME_AS_BEGIN: function(JJ) {
        return Object.assign(JJ, {
          "on:begin": (JJ, ZJ) => {
            ZJ.data._beginMatch = JJ[1]
          },
          "on:end": (JJ, ZJ) => {
            ZJ.data._beginMatch !== JJ[1] && ZJ.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: QJ,
      IDENT_RE: jJ,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: uJ,
      NUMBER_MODE: VJ,
      NUMBER_RE: wJ,
      PHRASAL_WORDS_MODE: {
        Mh: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: HJ,
      REGEXP_MODE: dJ,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ZJ = /^#![ ]*\//;
        return JJ.binary && (JJ.Mh = CJ(ZJ, /.*\b/, JJ.binary, /\b.*/)), sJ({
          scope: "meta",
          Mh: ZJ,
          end: /$/,
          relevance: 0,
          "on:begin": (JJ, ZJ) => {
            0 !== JJ.index && ZJ.ignoreMatch()
          }
        }, JJ)
      },
      TITLE_MODE: MJ,
      UNDERSCORE_IDENT_RE: IJ,
      UNDERSCORE_TITLE_MODE: YJ
    });

    function KJ(JJ, ZJ) {
      "." === JJ.input[JJ.index - 1] && ZJ.ignoreMatch()
    }

    function lJ(JJ, ZJ) {
      void 0 !== JJ.className && (JJ.scope = JJ.className, delete JJ.className)
    }

    function NJ(JJ, ZJ) {
      ZJ && JJ.beginKeywords && (JJ.Mh = "\\b(" + JJ.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", JJ.__beforeBegin = KJ, JJ.keywords = JJ.keywords || JJ.beginKeywords, delete JJ.beginKeywords, void 0 === JJ.relevance && (JJ.relevance = 0))
    }

    function yJ(JJ, ZJ) {
      Array.isArray(JJ.illegal) && (JJ.illegal = tJ(...JJ.illegal))
    }

    function DJ(JJ, ZJ) {
      if (JJ.match) {
        if (JJ.Mh || JJ.end) throw new Error("begin & end are not supported with match");
        JJ.Mh = JJ.match, delete JJ.match
      }
    }

    function BJ(JJ, ZJ) {
      void 0 === JJ.relevance && (JJ.relevance = 1)
    }
    const rJ = (JJ, ZJ) => {
        if (!JJ.beforeMatch) return;
        if (JJ.starts) throw new Error("beforeMatch cannot be used with starts");
        const cJ = Object.assign({}, JJ);
        Object.keys(JJ).forEach((ZJ => {
          delete JJ[ZJ]
        })), JJ.keywords = cJ.keywords, JJ.Mh = CJ(cJ.beforeMatch, hJ(cJ.Mh)), JJ.starts = {
          relevance: 0,
          contains: [Object.assign(cJ, {
            endsParent: !0
          })]
        }, JJ.relevance = 0, delete cJ.beforeMatch
      },
      mJ = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function fJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const eJ = Object.create(null);
      return "string" === typeof JJ ? sJ(cJ, JJ.split(" ")) : Array.isArray(JJ) ? sJ(cJ, JJ) : Object.keys(JJ).forEach((function(cJ) {
        Object.assign(eJ, fJ(JJ[cJ], ZJ, cJ))
      })), eJ;

      function sJ(JJ, cJ) {
        ZJ && (cJ = cJ.map((JJ => JJ.toLowerCase()))), cJ.forEach((function(ZJ) {
          const cJ = ZJ.split("|");
          eJ[cJ[0]] = [JJ, XJ(cJ[0], cJ[1])]
        }))
      }
    }

    function XJ(JJ, ZJ) {
      return ZJ ? Number(ZJ) : function(JJ) {
        return mJ.includes(JJ.toLowerCase())
      }(JJ) ? 0 : 1
    }
    const UJ = {},
      TJ = JJ => {
        console.error(JJ)
      },
      oJ = function(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        console.log(`WARN: ${JJ}`, ...cJ)
      },
      JZ = (JJ, ZJ) => {
        UJ[`${JJ}/${ZJ}`] || (console.log(`Deprecated as of ${JJ}. ${ZJ}`), UJ[`${JJ}/${ZJ}`] = !0)
      },
      ZZ = new Error;

    function cZ(JJ, ZJ, cJ) {
      let {
        key: eJ
      } = cJ, sJ = 0;
      const nJ = JJ[eJ],
        WJ = {},
        PJ = {};
      for (let xJ = 1; xJ <= ZJ.length; xJ++) PJ[xJ + sJ] = nJ[xJ], WJ[xJ + sJ] = !0, sJ += gJ(ZJ[xJ - 1]);
      JJ[eJ] = PJ, JJ[eJ]._emit = WJ, JJ[eJ]._multi = !0
    }

    function eZ(JJ) {
      ! function(JJ) {
        JJ.scope && "object" === typeof JJ.scope && null !== JJ.scope && (JJ.beginScope = JJ.scope, delete JJ.scope)
      }(JJ), "string" === typeof JJ.beginScope && (JJ.beginScope = {
          _wrap: JJ.beginScope
        }), "string" === typeof JJ.endScope && (JJ.endScope = {
          _wrap: JJ.endScope
        }),
        function(JJ) {
          if (Array.isArray(JJ.Mh)) {
            if (JJ.skip || JJ.excludeBegin || JJ.returnBegin) throw TJ("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), ZZ;
            if ("object" !== typeof JJ.beginScope || null === JJ.beginScope) throw TJ("beginScope must be object"), ZZ;
            cZ(JJ, JJ.Mh, {
              key: "beginScope"
            }), JJ.Mh = qJ(JJ.Mh, {
              joinWith: ""
            })
          }
        }(JJ),
        function(JJ) {
          if (Array.isArray(JJ.end)) {
            if (JJ.skip || JJ.excludeEnd || JJ.returnEnd) throw TJ("skip, excludeEnd, returnEnd not compatible with endScope: {}"), ZZ;
            if ("object" !== typeof JJ.endScope || null === JJ.endScope) throw TJ("endScope must be object"), ZZ;
            cZ(JJ, JJ.end, {
              key: "endScope"
            }), JJ.end = qJ(JJ.end, {
              joinWith: ""
            })
          }
        }(JJ)
    }

    function sZ(JJ) {
      function ZJ(ZJ, cJ) {
        return new RegExp(iJ(ZJ), "m" + (JJ.case_insensitive ? "i" : "") + (JJ.unicodeRegex ? "u" : "") + (cJ ? "g" : ""))
      }
      class cJ {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(JJ, ZJ) {
          ZJ.position = this.position++, this.matchIndexes[this.matchAt] = ZJ, this.regexes.push([ZJ, JJ]), this.matchAt += gJ(JJ) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const JJ = this.regexes.map((JJ => JJ[1]));
          this.matcherRe = ZJ(qJ(JJ, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(JJ) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ZJ = this.matcherRe.exec(JJ);
          if (!ZJ) return null;
          const cJ = ZJ.findIndex(((JJ, ZJ) => ZJ > 0 && void 0 !== JJ)),
            eJ = this.matchIndexes[cJ];
          return ZJ.splice(0, cJ), Object.assign(ZJ, eJ)
        }
      }
      class eJ {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(JJ) {
          if (this.multiRegexes[JJ]) return this.multiRegexes[JJ];
          const ZJ = new cJ;
          return this.rules.slice(JJ).forEach((JJ => {
            let [cJ, eJ] = JJ;
            return ZJ.addRule(cJ, eJ)
          })), ZJ.compile(), this.multiRegexes[JJ] = ZJ, ZJ
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(JJ, ZJ) {
          this.rules.push([JJ, ZJ]), "Mh" === ZJ.type && this.count++
        }
        exec(JJ) {
          const ZJ = this.getMatcher(this.regexIndex);
          ZJ.lastIndex = this.lastIndex;
          let cJ = ZJ.exec(JJ);
          if (this.resumingScanAtSamePosition())
            if (cJ && cJ.index === this.lastIndex);
            else {
              const ZJ = this.getMatcher(0);
              ZJ.lastIndex = this.lastIndex + 1, cJ = ZJ.exec(JJ)
            } return cJ && (this.regexIndex += cJ.position + 1, this.regexIndex === this.count && this.considerAll()), cJ
        }
      }
      if (JJ.compilerExtensions || (JJ.compilerExtensions = []), JJ.contains && JJ.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return JJ.classNameAliases = sJ(JJ.classNameAliases || {}),
        function cJ(nJ, WJ) {
          const PJ = nJ;
          if (nJ.isCompiled) return PJ;
          [lJ, DJ, eZ, rJ].forEach((JJ => JJ(nJ, WJ))), JJ.compilerExtensions.forEach((JJ => JJ(nJ, WJ))), nJ.__beforeBegin = null, [NJ, yJ, BJ].forEach((JJ => JJ(nJ, WJ))), nJ.isCompiled = !0;
          let xJ = null;
          return "object" === typeof nJ.keywords && nJ.keywords.$pattern && (nJ.keywords = Object.assign({}, nJ.keywords), xJ = nJ.keywords.$pattern, delete nJ.keywords.$pattern), xJ = xJ || /\w+/, nJ.keywords && (nJ.keywords = fJ(nJ.keywords, JJ.case_insensitive)), PJ.keywordPatternRe = ZJ(xJ, !0), WJ && (nJ.Mh || (nJ.Mh = /\B|\b/), PJ.beginRe = ZJ(PJ.Mh), nJ.end || nJ.endsWithParent || (nJ.end = /\B|\b/), nJ.end && (PJ.endRe = ZJ(PJ.end)), PJ.terminatorEnd = iJ(PJ.end) || "", nJ.endsWithParent && WJ.terminatorEnd && (PJ.terminatorEnd += (nJ.end ? "|" : "") + WJ.terminatorEnd)), nJ.illegal && (PJ.illegalRe = ZJ(nJ.illegal)), nJ.contains || (nJ.contains = []), nJ.contains = [].concat(...nJ.contains.map((function(JJ) {
            return function(JJ) {
              JJ.variants && !JJ.cachedVariants && (JJ.cachedVariants = JJ.variants.map((function(ZJ) {
                return sJ(JJ, {
                  variants: null
                }, ZJ)
              })));
              if (JJ.cachedVariants) return JJ.cachedVariants;
              if (nZ(JJ)) return sJ(JJ, {
                starts: JJ.starts ? sJ(JJ.starts) : null
              });
              if (Object.isFrozen(JJ)) return sJ(JJ);
              return JJ
            }("self" === JJ ? nJ : JJ)
          }))), nJ.contains.forEach((function(JJ) {
            cJ(JJ, PJ)
          })), nJ.starts && cJ(nJ.starts, WJ), PJ.matcher = function(JJ) {
            const ZJ = new eJ;
            return JJ.contains.forEach((JJ => ZJ.addRule(JJ.Mh, {
              rule: JJ,
              type: "Mh"
            }))), JJ.terminatorEnd && ZJ.addRule(JJ.terminatorEnd, {
              type: "end"
            }), JJ.illegal && ZJ.addRule(JJ.illegal, {
              type: "illegal"
            }), ZJ
          }(PJ), PJ
        }(JJ)
    }

    function nZ(JJ) {
      return !!JJ && (JJ.endsWithParent || nZ(JJ.starts))
    }
    class WZ extends Error {
      constructor(JJ, ZJ) {
        super(JJ), this.name = "HTMLInjectionError", this.html = ZJ
      }
    }
    const PZ = eJ,
      xZ = sJ,
      FZ = Symbol("nomatch"),
      iZ = function(JJ) {
        const eJ = Object.create(null),
          sJ = Object.create(null),
          nJ = [];
        let WJ = !0;
        const PJ = "Could not find the language '{}', did you forget to load/include a language module?",
          xJ = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let iJ = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: FJ
        };

        function gJ(JJ) {
          return iJ.noHighlightRe.test(JJ)
        }

        function pJ(JJ, ZJ, cJ) {
          let eJ = "",
            sJ = "";
          "object" === typeof ZJ ? (eJ = JJ, cJ = ZJ.ignoreIllegals, sJ = ZJ.language) : (JZ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), JZ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sJ = JJ, eJ = ZJ), void 0 === cJ && (cJ = !0);
          const nJ = {
            code: eJ,
            language: sJ
          };
          HJ("before:highlight", nJ);
          const WJ = nJ.result ? nJ.result : qJ(nJ.language, nJ.code, cJ);
          return WJ.code = nJ.code, HJ("after:highlight", WJ), WJ
        }

        function qJ(JJ, ZJ, sJ, nJ) {
          const xJ = Object.create(null);

          function FJ() {
            if (!HJ.keywords) return void vJ.addText(zJ);
            let JJ = 0;
            HJ.keywordPatternRe.lastIndex = 0;
            let ZJ = HJ.keywordPatternRe.exec(zJ),
              cJ = "";
            for (; ZJ;) {
              cJ += zJ.substring(JJ, ZJ.index);
              const sJ = LJ.case_insensitive ? ZJ[0].toLowerCase() : ZJ[0],
                nJ = (eJ = sJ, HJ.keywords[eJ]);
              if (nJ) {
                const [JJ, eJ] = nJ;
                if (vJ.addText(cJ), cJ = "", xJ[sJ] = (xJ[sJ] || 0) + 1, xJ[sJ] <= 7 && (QJ += eJ), JJ.startsWith("_")) cJ += ZJ[0];
                else {
                  const cJ = LJ.classNameAliases[JJ] || JJ;
                  SJ(ZJ[0], cJ)
                }
              } else cJ += ZJ[0];
              JJ = HJ.keywordPatternRe.lastIndex, ZJ = HJ.keywordPatternRe.exec(zJ)
            }
            var eJ;
            cJ += zJ.substring(JJ), vJ.addText(cJ)
          }

          function hJ() {
            null != HJ.subLanguage ? function() {
              if ("" === zJ) return;
              let JJ = null;
              if ("string" === typeof HJ.subLanguage) {
                if (!eJ[HJ.subLanguage]) return void vJ.addText(zJ);
                JJ = qJ(HJ.subLanguage, zJ, !0, aJ[HJ.subLanguage]), aJ[HJ.subLanguage] = JJ._top
              } else JJ = jJ(zJ, HJ.subLanguage.length ? HJ.subLanguage : null);
              HJ.relevance > 0 && (QJ += JJ.relevance), vJ.__addSublanguage(JJ._emitter, JJ.language)
            }() : FJ(), zJ = ""
          }

          function SJ(JJ, ZJ) {
            "" !== JJ && (vJ.startScope(ZJ), vJ.addText(JJ), vJ.endScope())
          }

          function RJ(JJ, ZJ) {
            let cJ = 1;
            const eJ = ZJ.length - 1;
            for (; cJ <= eJ;) {
              if (!JJ._emit[cJ]) {
                cJ++;
                continue
              }
              const eJ = LJ.classNameAliases[JJ[cJ]] || JJ[cJ],
                sJ = ZJ[cJ];
              eJ ? SJ(sJ, eJ) : (zJ = sJ, FJ(), zJ = ""), cJ++
            }
          }

          function CJ(JJ, ZJ) {
            return JJ.scope && "string" === typeof JJ.scope && vJ.openNode(LJ.classNameAliases[JJ.scope] || JJ.scope), JJ.beginScope && (JJ.beginScope._wrap ? (SJ(zJ, LJ.classNameAliases[JJ.beginScope._wrap] || JJ.beginScope._wrap), zJ = "") : JJ.beginScope._multi && (RJ(JJ.beginScope, ZJ), zJ = "")), HJ = Object.create(JJ, {
              parent: {
                value: HJ
              }
            }), HJ
          }

          function tJ(JJ, ZJ, eJ) {
            let sJ = function(JJ, ZJ) {
              const cJ = JJ && JJ.exec(ZJ);
              return cJ && 0 === cJ.index
            }(JJ.endRe, eJ);
            if (sJ) {
              if (JJ["on:end"]) {
                const eJ = new cJ(JJ);
                JJ["on:end"](ZJ, eJ), eJ.isMatchIgnored && (sJ = !1)
              }
              if (sJ) {
                for (; JJ.endsParent && JJ.parent;) JJ = JJ.parent;
                return JJ
              }
            }
            if (JJ.endsWithParent) return tJ(JJ.parent, ZJ, eJ)
          }

          function gJ(JJ) {
            return 0 === HJ.matcher.regexIndex ? (zJ += JJ[0], 1) : (kJ = !0, 0)
          }

          function pJ(JJ) {
            const cJ = JJ[0],
              eJ = ZJ.substring(JJ.index),
              sJ = tJ(HJ, JJ, eJ);
            if (!sJ) return FZ;
            const nJ = HJ;
            HJ.endScope && HJ.endScope._wrap ? (hJ(), SJ(cJ, HJ.endScope._wrap)) : HJ.endScope && HJ.endScope._multi ? (hJ(), RJ(HJ.endScope, JJ)) : nJ.skip ? zJ += cJ : (nJ.returnEnd || nJ.excludeEnd || (zJ += cJ), hJ(), nJ.excludeEnd && (zJ = cJ));
            do {
              HJ.scope && vJ.closeNode(), HJ.skip || HJ.subLanguage || (QJ += HJ.relevance), HJ = HJ.parent
            } while (HJ !== sJ.parent);
            return sJ.starts && CJ(sJ.starts, JJ), nJ.returnEnd ? 0 : cJ.length
          }
          let IJ = {};

          function wJ(eJ, nJ) {
            const PJ = nJ && nJ[0];
            if (zJ += eJ, null == PJ) return hJ(), 0;
            if ("Mh" === IJ.type && "end" === nJ.type && IJ.index === nJ.index && "" === PJ) {
              if (zJ += ZJ.slice(nJ.index, nJ.index + 1), !WJ) {
                const ZJ = new Error(`0 width match regex (${JJ})`);
                throw ZJ.languageName = JJ, ZJ.badRule = IJ.rule, ZJ
              }
              return 1
            }
            if (IJ = nJ, "Mh" === nJ.type) return function(JJ) {
              const ZJ = JJ[0],
                eJ = JJ.rule,
                sJ = new cJ(eJ),
                nJ = [eJ.__beforeBegin, eJ["on:begin"]];
              for (const cJ of nJ)
                if (cJ && (cJ(JJ, sJ), sJ.isMatchIgnored)) return gJ(ZJ);
              return eJ.skip ? zJ += ZJ : (eJ.excludeBegin && (zJ += ZJ), hJ(), eJ.returnBegin || eJ.excludeBegin || (zJ = ZJ)), CJ(eJ, JJ), eJ.returnBegin ? 0 : ZJ.length
            }(nJ);
            if ("illegal" === nJ.type && !sJ) {
              const JJ = new Error('Illegal lexeme "' + PJ + '" for mode "' + (HJ.scope || "<unnamed>") + '"');
              throw JJ.mode = HJ, JJ
            }
            if ("end" === nJ.type) {
              const JJ = pJ(nJ);
              if (JJ !== FZ) return JJ
            }
            if ("illegal" === nJ.type && "" === PJ) return zJ += "\n", 1;
            if (GJ > 1e5 && GJ > 3 * nJ.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return zJ += PJ, PJ.length
          }
          const LJ = AJ(JJ);
          if (!LJ) throw TJ(PJ.replace("{}", JJ)), new Error('Unknown language: "' + JJ + '"');
          const bJ = sZ(LJ);
          let EJ = "",
            HJ = nJ || bJ;
          const aJ = {},
            vJ = new iJ.__emitter(iJ);
          ! function() {
            const JJ = [];
            for (let ZJ = HJ; ZJ !== LJ; ZJ = ZJ.parent) ZJ.scope && JJ.unshift(ZJ.scope);
            JJ.forEach((JJ => vJ.openNode(JJ)))
          }();
          let zJ = "",
            QJ = 0,
            VJ = 0,
            GJ = 0,
            kJ = !1;
          try {
            if (LJ.__emitTokens) LJ.__emitTokens(ZJ, vJ);
            else {
              for (HJ.matcher.considerAll();;) {
                GJ++, kJ ? kJ = !1 : HJ.matcher.considerAll(), HJ.matcher.lastIndex = VJ;
                const JJ = HJ.matcher.exec(ZJ);
                if (!JJ) break;
                const cJ = wJ(ZJ.substring(VJ, JJ.index), JJ);
                VJ = JJ.index + cJ
              }
              wJ(ZJ.substring(VJ))
            }
            return vJ.finalize(), EJ = vJ.toHTML(), {
              language: JJ,
              value: EJ,
              relevance: QJ,
              illegal: !1,
              _emitter: vJ,
              _top: HJ
            }
          } catch (dJ) {
            if (dJ.message && dJ.message.includes("Illegal")) return {
              language: JJ,
              value: PZ(ZJ),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: dJ.message,
                index: VJ,
                context: ZJ.slice(VJ - 100, VJ + 100),
                mode: dJ.mode,
                resultSoFar: EJ
              },
              _emitter: vJ
            };
            if (WJ) return {
              language: JJ,
              value: PZ(ZJ),
              illegal: !1,
              relevance: 0,
              errorRaised: dJ,
              _emitter: vJ,
              _top: HJ
            };
            throw dJ
          }
        }

        function jJ(JJ, ZJ) {
          ZJ = ZJ || iJ.languages || Object.keys(eJ);
          const cJ = function(JJ) {
              const ZJ = {
                value: PZ(JJ),
                illegal: !1,
                relevance: 0,
                _top: xJ,
                _emitter: new iJ.__emitter(iJ)
              };
              return ZJ._emitter.addText(JJ), ZJ
            }(JJ),
            sJ = ZJ.filter(AJ).filter(EJ).map((ZJ => qJ(ZJ, JJ, !1)));
          sJ.unshift(cJ);
          const nJ = sJ.sort(((JJ, ZJ) => {
              if (JJ.relevance !== ZJ.relevance) return ZJ.relevance - JJ.relevance;
              if (JJ.language && ZJ.language) {
                if (AJ(JJ.language).supersetOf === ZJ.language) return 1;
                if (AJ(ZJ.language).supersetOf === JJ.language) return -1
              }
              return 0
            })),
            [WJ, PJ] = nJ,
            FJ = WJ;
          return FJ.secondBest = PJ, FJ
        }

        function IJ(JJ) {
          let ZJ = null;
          const cJ = function(JJ) {
            let ZJ = JJ.className + " ";
            ZJ += JJ.parentNode ? JJ.parentNode.className : "";
            const cJ = iJ.languageDetectRe.exec(ZJ);
            if (cJ) {
              const ZJ = AJ(cJ[1]);
              return ZJ || (oJ(PJ.replace("{}", cJ[1])), oJ("Falling back to no-highlight mode for this block.", JJ)), ZJ ? cJ[1] : "no-highlight"
            }
            return ZJ.split(/\s+/).find((JJ => gJ(JJ) || AJ(JJ)))
          }(JJ);
          if (gJ(cJ)) return;
          if (HJ("before:highlightElement", {
              el: JJ,
              language: cJ
            }), JJ.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", JJ);
          if (JJ.children.length > 0 && (iJ.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(JJ)), iJ.throwUnescapedHTML)) {
            throw new WZ("One of your code blocks includes unescaped HTML.", JJ.innerHTML)
          }
          ZJ = JJ;
          const eJ = ZJ.textContent,
            nJ = cJ ? pJ(eJ, {
              language: cJ,
              ignoreIllegals: !0
            }) : jJ(eJ);
          JJ.innerHTML = nJ.value, JJ.dataset.highlighted = "yes",
            function(JJ, ZJ, cJ) {
              const eJ = ZJ && sJ[ZJ] || cJ;
              JJ.classList.add("hljs"), JJ.classList.add(`language-${eJ}`)
            }(JJ, cJ, nJ.language), JJ.result = {
              language: nJ.language,
              re: nJ.relevance,
              relevance: nJ.relevance
            }, nJ.secondBest && (JJ.secondBest = {
              language: nJ.secondBest.language,
              relevance: nJ.secondBest.relevance
            }), HJ("after:highlightElement", {
              el: JJ,
              result: nJ,
              text: eJ
            })
        }
        let wJ = !1;

        function LJ() {
          if ("loading" === document.readyState) return wJ || window.addEventListener("DOMContentLoaded", (function() {
            LJ()
          }), !1), void(wJ = !0);
          document.querySelectorAll(iJ.cssSelector).forEach(IJ)
        }

        function AJ(JJ) {
          return JJ = (JJ || "").toLowerCase(), eJ[JJ] || eJ[sJ[JJ]]
        }

        function bJ(JJ, ZJ) {
          let {
            languageName: cJ
          } = ZJ;
          "string" === typeof JJ && (JJ = [JJ]), JJ.forEach((JJ => {
            sJ[JJ.toLowerCase()] = cJ
          }))
        }

        function EJ(JJ) {
          const ZJ = AJ(JJ);
          return ZJ && !ZJ.disableAutodetect
        }

        function HJ(JJ, ZJ) {
          const cJ = JJ;
          nJ.forEach((function(JJ) {
            JJ[cJ] && JJ[cJ](ZJ)
          }))
        }
        Object.assign(JJ, {
          highlight: pJ,
          highlightAuto: jJ,
          highlightAll: LJ,
          highlightElement: IJ,
          highlightBlock: function(JJ) {
            return JZ("10.7.0", "highlightBlock will be removed entirely in v12.0"), JZ("10.7.0", "Please use highlightElement now."), IJ(JJ)
          },
          configure: function(JJ) {
            iJ = xZ(iJ, JJ)
          },
          initHighlighting: () => {
            LJ(), JZ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            LJ(), JZ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ZJ, cJ) {
            let sJ = null;
            try {
              sJ = cJ(JJ)
            } catch (nJ) {
              if (TJ("Language definition for '{}' could not be registered.".replace("{}", ZJ)), !WJ) throw nJ;
              TJ(nJ), sJ = xJ
            }
            sJ.name || (sJ.name = ZJ), eJ[ZJ] = sJ, sJ.rawDefinition = cJ.bind(null, JJ), sJ.aliases && bJ(sJ.aliases, {
              languageName: ZJ
            })
          },
          unregisterLanguage: function(JJ) {
            delete eJ[JJ];
            for (const ZJ of Object.keys(sJ)) sJ[ZJ] === JJ && delete sJ[ZJ]
          },
          listLanguages: function() {
            return Object.keys(eJ)
          },
          getLanguage: AJ,
          registerAliases: bJ,
          autoDetection: EJ,
          inherit: xZ,
          addPlugin: function(JJ) {
            ! function(JJ) {
              JJ["before:highlightBlock"] && !JJ["before:highlightElement"] && (JJ["before:highlightElement"] = ZJ => {
                JJ["before:highlightBlock"](Object.assign({
                  block: ZJ.el
                }, ZJ))
              }), JJ["after:highlightBlock"] && !JJ["after:highlightElement"] && (JJ["after:highlightElement"] = ZJ => {
                JJ["after:highlightBlock"](Object.assign({
                  block: ZJ.el
                }, ZJ))
              })
            }(JJ), nJ.push(JJ)
          },
          removePlugin: function(JJ) {
            const ZJ = nJ.indexOf(JJ); - 1 !== ZJ && nJ.splice(ZJ, 1)
          }
        }), JJ.debugMode = function() {
          WJ = !1
        }, JJ.safeMode = function() {
          WJ = !0
        }, JJ.versionString = "11.11.1", JJ.regex = {
          concat: CJ,
          lookahead: hJ,
          either: tJ,
          optional: RJ,
          anyNumberOfTimes: SJ
        };
        for (const cJ in OJ) "object" === typeof OJ[cJ] && ZJ(OJ[cJ]);
        return Object.assign(JJ, OJ), JJ
      },
      hZ = iZ({});
    hZ.newInstance = () => iZ({}), JJ.exports = hZ, hZ.HighlightJS = hZ, hZ.default = hZ
  },
  5597: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = cJ(5605)
  },
  5609: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => hJ
    });
    const eJ = "[A-Za-z$_][0-9A-Za-z$_]*",
      sJ = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      nJ = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      WJ = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      PJ = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      xJ = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      FJ = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      iJ = [].concat(xJ, WJ, PJ);

    function hJ(JJ) {
      const ZJ = JJ.regex,
        cJ = eJ,
        hJ = "<>",
        SJ = "</>",
        RJ = {
          Mh: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (JJ, ZJ) => {
            const cJ = JJ[0].length + JJ.index,
              eJ = JJ.input[cJ];
            if ("<" === eJ || "," === eJ) return void ZJ.ignoreMatch();
            let sJ;
            ">" === eJ && (((JJ, ZJ) => {
              let {
                after: cJ
              } = ZJ;
              const eJ = "</" + JJ[0].slice(1);
              return -1 !== JJ.input.indexOf(eJ, cJ)
            })(JJ, {
              after: cJ
            }) || ZJ.ignoreMatch());
            const nJ = JJ.input.substring(cJ);
            ((sJ = nJ.match(/^\s*=/)) || (sJ = nJ.match(/^\s+extends\s+/)) && 0 === sJ.index) && ZJ.ignoreMatch()
          }
        },
        CJ = {
          $pattern: eJ,
          keyword: sJ,
          literal: nJ,
          built_in: iJ,
          "variable.language": FJ
        },
        tJ = "[0-9](_?[0-9])*",
        gJ = `\\.(${tJ})`,
        pJ = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qJ = {
          className: "number",
          variants: [{
            Mh: `(\\b(${pJ})((${gJ})|\\.)?|(${gJ}))[eE][+-]?(${tJ})\\b`
          }, {
            Mh: `\\b(${pJ})\\b((${gJ})\\b|\\.)?|(${gJ})\\b`
          }, {
            Mh: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Mh: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Mh: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Mh: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Mh: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        jJ = {
          className: "subst",
          Mh: "\\$\\{",
          end: "\\}",
          keywords: CJ,
          contains: []
        },
        IJ = {
          Mh: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "xml"
          }
        },
        wJ = {
          Mh: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "css"
          }
        },
        LJ = {
          Mh: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "graphql"
          }
        },
        AJ = {
          className: "string",
          Mh: "`",
          end: "`",
          contains: [JJ.BACKSLASH_ESCAPE, jJ]
        },
        bJ = {
          className: "comment",
          variants: [JJ.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Mh: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Mh: "@[A-Za-z]+"
              }, {
                className: "type",
                Mh: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Mh: cJ + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Mh: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), JJ.C_BLOCK_COMMENT_MODE, JJ.C_LINE_COMMENT_MODE]
        },
        EJ = [JJ.APOS_STRING_MODE, JJ.QUOTE_STRING_MODE, IJ, wJ, LJ, AJ, {
          match: /\$\d+/
        }, qJ];
      jJ.contains = EJ.concat({
        Mh: /\{/,
        end: /\}/,
        keywords: CJ,
        contains: ["self"].concat(EJ)
      });
      const HJ = [].concat(bJ, jJ.contains),
        aJ = HJ.concat([{
          Mh: /(\s*)\(/,
          end: /\)/,
          keywords: CJ,
          contains: ["self"].concat(HJ)
        }]),
        vJ = {
          className: "params",
          Mh: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: CJ,
          contains: aJ
        },
        zJ = {
          variants: [{
            match: [/class/, /\s+/, cJ, /\s+/, /extends/, /\s+/, ZJ.concat(cJ, "(", ZJ.concat(/\./, cJ), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, cJ],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        QJ = {
          relevance: 0,
          match: ZJ.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...WJ, ...PJ]
          }
        },
        VJ = {
          variants: [{
            match: [/function/, /\s+/, cJ, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [vJ],
          illegal: /%/
        };
      const GJ = {
        match: ZJ.concat(/\b/, (kJ = [...xJ, "super", "import"].map((JJ => `${JJ}\\s*\\(`)), ZJ.concat("(?!", kJ.join("|"), ")")), cJ, ZJ.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var kJ;
      const dJ = {
          Mh: ZJ.concat(/\./, ZJ.lookahead(ZJ.concat(cJ, /(?![0-9A-Za-z$_(])/))),
          end: cJ,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        MJ = {
          match: [/get|set/, /\s+/, cJ, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Mh: /\(\)/
          }, vJ]
        },
        YJ = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + JJ.UNDERSCORE_IDENT_RE + ")\\s*=>",
        uJ = {
          match: [/const|var|let/, /\s+/, cJ, /\s*/, /=\s*/, /(async\s*)?/, ZJ.lookahead(YJ)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [vJ]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: CJ,
        exports: {
          PARAMS_CONTAINS: aJ,
          CLASS_REFERENCE: QJ
        },
        illegal: /#(?![$_A-z])/,
        contains: [JJ.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Mh: /^\s*['"]use (strict|asm)['"]/
        }, JJ.APOS_STRING_MODE, JJ.QUOTE_STRING_MODE, IJ, wJ, LJ, AJ, bJ, {
          match: /\$\d+/
        }, qJ, QJ, {
          scope: "attr",
          match: cJ + ZJ.lookahead(":"),
          relevance: 0
        }, uJ, {
          Mh: "(" + JJ.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [bJ, JJ.REGEXP_MODE, {
            className: "function",
            Mh: YJ,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Mh: JJ.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Mh: /\(\s*\)/,
                skip: !0
              }, {
                Mh: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: CJ,
                contains: aJ
              }]
            }]
          }, {
            Mh: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Mh: hJ,
              end: SJ
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Mh: RJ.Mh,
              "on:begin": RJ.isTrulyOpeningTag,
              end: RJ.end
            }],
            subLanguage: "xml",
            contains: [{
              Mh: RJ.Mh,
              end: RJ.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, VJ, {
          beginKeywords: "while if switch catch for"
        }, {
          Mh: "\\b(?!function)" + JJ.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [vJ, JJ.inherit(JJ.TITLE_MODE, {
            Mh: cJ,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dJ, {
          match: "\\$" + cJ,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [vJ]
        }, GJ, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, zJ, MJ, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5614: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ
    });
    const eJ = "[A-Za-z$_][0-9A-Za-z$_]*",
      sJ = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      nJ = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      WJ = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      PJ = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      xJ = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      FJ = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      iJ = [].concat(xJ, WJ, PJ);

    function hJ(JJ) {
      const ZJ = JJ.regex,
        cJ = eJ,
        hJ = "<>",
        SJ = "</>",
        RJ = {
          Mh: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (JJ, ZJ) => {
            const cJ = JJ[0].length + JJ.index,
              eJ = JJ.input[cJ];
            if ("<" === eJ || "," === eJ) return void ZJ.ignoreMatch();
            let sJ;
            ">" === eJ && (((JJ, ZJ) => {
              let {
                after: cJ
              } = ZJ;
              const eJ = "</" + JJ[0].slice(1);
              return -1 !== JJ.input.indexOf(eJ, cJ)
            })(JJ, {
              after: cJ
            }) || ZJ.ignoreMatch());
            const nJ = JJ.input.substring(cJ);
            ((sJ = nJ.match(/^\s*=/)) || (sJ = nJ.match(/^\s+extends\s+/)) && 0 === sJ.index) && ZJ.ignoreMatch()
          }
        },
        CJ = {
          $pattern: eJ,
          keyword: sJ,
          literal: nJ,
          built_in: iJ,
          "variable.language": FJ
        },
        tJ = "[0-9](_?[0-9])*",
        gJ = `\\.(${tJ})`,
        pJ = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qJ = {
          className: "number",
          variants: [{
            Mh: `(\\b(${pJ})((${gJ})|\\.)?|(${gJ}))[eE][+-]?(${tJ})\\b`
          }, {
            Mh: `\\b(${pJ})\\b((${gJ})\\b|\\.)?|(${gJ})\\b`
          }, {
            Mh: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Mh: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Mh: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Mh: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Mh: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        jJ = {
          className: "subst",
          Mh: "\\$\\{",
          end: "\\}",
          keywords: CJ,
          contains: []
        },
        IJ = {
          Mh: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "xml"
          }
        },
        wJ = {
          Mh: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "css"
          }
        },
        LJ = {
          Mh: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [JJ.BACKSLASH_ESCAPE, jJ],
            subLanguage: "graphql"
          }
        },
        AJ = {
          className: "string",
          Mh: "`",
          end: "`",
          contains: [JJ.BACKSLASH_ESCAPE, jJ]
        },
        bJ = {
          className: "comment",
          variants: [JJ.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Mh: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Mh: "@[A-Za-z]+"
              }, {
                className: "type",
                Mh: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Mh: cJ + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Mh: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), JJ.C_BLOCK_COMMENT_MODE, JJ.C_LINE_COMMENT_MODE]
        },
        EJ = [JJ.APOS_STRING_MODE, JJ.QUOTE_STRING_MODE, IJ, wJ, LJ, AJ, {
          match: /\$\d+/
        }, qJ];
      jJ.contains = EJ.concat({
        Mh: /\{/,
        end: /\}/,
        keywords: CJ,
        contains: ["self"].concat(EJ)
      });
      const HJ = [].concat(bJ, jJ.contains),
        aJ = HJ.concat([{
          Mh: /(\s*)\(/,
          end: /\)/,
          keywords: CJ,
          contains: ["self"].concat(HJ)
        }]),
        vJ = {
          className: "params",
          Mh: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: CJ,
          contains: aJ
        },
        zJ = {
          variants: [{
            match: [/class/, /\s+/, cJ, /\s+/, /extends/, /\s+/, ZJ.concat(cJ, "(", ZJ.concat(/\./, cJ), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, cJ],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        QJ = {
          relevance: 0,
          match: ZJ.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...WJ, ...PJ]
          }
        },
        VJ = {
          variants: [{
            match: [/function/, /\s+/, cJ, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [vJ],
          illegal: /%/
        };
      const GJ = {
        match: ZJ.concat(/\b/, (kJ = [...xJ, "super", "import"].map((JJ => `${JJ}\\s*\\(`)), ZJ.concat("(?!", kJ.join("|"), ")")), cJ, ZJ.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var kJ;
      const dJ = {
          Mh: ZJ.concat(/\./, ZJ.lookahead(ZJ.concat(cJ, /(?![0-9A-Za-z$_(])/))),
          end: cJ,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        MJ = {
          match: [/get|set/, /\s+/, cJ, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Mh: /\(\)/
          }, vJ]
        },
        YJ = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + JJ.UNDERSCORE_IDENT_RE + ")\\s*=>",
        uJ = {
          match: [/const|var|let/, /\s+/, cJ, /\s*/, /=\s*/, /(async\s*)?/, ZJ.lookahead(YJ)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [vJ]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: CJ,
        exports: {
          PARAMS_CONTAINS: aJ,
          CLASS_REFERENCE: QJ
        },
        illegal: /#(?![$_A-z])/,
        contains: [JJ.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Mh: /^\s*['"]use (strict|asm)['"]/
        }, JJ.APOS_STRING_MODE, JJ.QUOTE_STRING_MODE, IJ, wJ, LJ, AJ, bJ, {
          match: /\$\d+/
        }, qJ, QJ, {
          scope: "attr",
          match: cJ + ZJ.lookahead(":"),
          relevance: 0
        }, uJ, {
          Mh: "(" + JJ.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [bJ, JJ.REGEXP_MODE, {
            className: "function",
            Mh: YJ,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Mh: JJ.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Mh: /\(\s*\)/,
                skip: !0
              }, {
                Mh: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: CJ,
                contains: aJ
              }]
            }]
          }, {
            Mh: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Mh: hJ,
              end: SJ
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Mh: RJ.Mh,
              "on:begin": RJ.isTrulyOpeningTag,
              end: RJ.end
            }],
            subLanguage: "xml",
            contains: [{
              Mh: RJ.Mh,
              end: RJ.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, VJ, {
          beginKeywords: "while if switch catch for"
        }, {
          Mh: "\\b(?!function)" + JJ.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [vJ, JJ.inherit(JJ.TITLE_MODE, {
            Mh: cJ,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dJ, {
          match: "\\$" + cJ,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [vJ]
        }, GJ, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, zJ, MJ, {
          match: /\$[(.]/
        }]
      }
    }

    function SJ(JJ) {
      const ZJ = JJ.regex,
        cJ = hJ(JJ),
        WJ = eJ,
        PJ = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        xJ = {
          Mh: [/namespace/, /\s+/, JJ.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        SJ = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: PJ
          },
          contains: [cJ.exports.CLASS_REFERENCE]
        },
        RJ = {
          $pattern: eJ,
          keyword: sJ.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: nJ,
          built_in: iJ.concat(PJ),
          "variable.language": FJ
        },
        CJ = {
          className: "meta",
          Mh: "@" + WJ
        },
        tJ = (JJ, ZJ, cJ) => {
          const eJ = JJ.contains.findIndex((JJ => JJ.label === ZJ));
          if (-1 === eJ) throw new Error("can not find mode to replace");
          JJ.contains.splice(eJ, 1, cJ)
        };
      Object.assign(cJ.keywords, RJ), cJ.exports.PARAMS_CONTAINS.push(CJ);
      const gJ = cJ.contains.find((JJ => "attr" === JJ.scope)),
        pJ = Object.assign({}, gJ, {
          match: ZJ.concat(WJ, ZJ.lookahead(/\s*\?:/))
        });
      cJ.exports.PARAMS_CONTAINS.push([cJ.exports.CLASS_REFERENCE, gJ, pJ]), cJ.contains = cJ.contains.concat([CJ, xJ, SJ, pJ]), tJ(cJ, "shebang", JJ.SHEBANG()), tJ(cJ, "use_strict", {
        className: "meta",
        relevance: 10,
        Mh: /^\s*['"]use strict['"]/
      });
      return cJ.contains.find((JJ => "func.def" === JJ.label)).relevance = 0, Object.assign(cJ, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), cJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);