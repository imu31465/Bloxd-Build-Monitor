export const id = 113;
export const ids = [113];
export const modules = {
  7448: DD => {
    function JD(DD) {
      return DD instanceof Map ? DD.clear = DD.delete = DD.set = function() {
        throw new Error("map is read-only")
      } : DD instanceof Set && (DD.add = DD.clear = DD.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(DD), Object.getOwnPropertyNames(DD).forEach((FD => {
        const kD = DD[FD],
          sD = typeof kD;
        "object" !== sD && "function" !== sD || Object.isFrozen(kD) || JD(kD)
      })), DD
    }
    class FD {
      constructor(DD) {
        void 0 === DD.data && (DD.data = {}), this.data = DD.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function kD(DD) {
      return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function sD(DD) {
      const JD = Object.create(null);
      for (const UD in DD) JD[UD] = DD[UD];
      for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
      return kD.forEach((function(DD) {
        for (const FD in DD) JD[FD] = DD[FD]
      })), JD
    }
    const UD = DD => !!DD.scope;
    class xD {
      constructor(DD, JD) {
        this.buffer = "", this.classPrefix = JD.classPrefix, DD.walk(this)
      }
      addText(DD) {
        this.buffer += kD(DD)
      }
      openNode(DD) {
        if (!UD(DD)) return;
        const JD = ((DD, JD) => {
          let {
            prefix: FD
          } = JD;
          if (DD.startsWith("language:")) return DD.replace("language:", "language-");
          if (DD.includes(".")) {
            const JD = DD.split(".");
            return [`${FD}${JD.shift()}`, ...JD.map(((DD, JD) => `${DD}${"_".repeat(JD+1)}`))].join(" ")
          }
          return `${FD}${DD}`
        })(DD.scope, {
          prefix: this.classPrefix
        });
        this.span(JD)
      }
      closeNode(DD) {
        UD(DD) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(DD) {
        this.buffer += `<span class="${DD}">`
      }
    }
    const dD = function() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JD = {
        children: []
      };
      return Object.assign(JD, DD), JD
    };
    class uD {
      constructor() {
        this.YB = dD(), this.stack = [this.YB]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.YB
      }
      add(DD) {
        this.top.children.push(DD)
      }
      openNode(DD) {
        const JD = dD({
          scope: DD
        });
        this.add(JD), this.stack.push(JD)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.YB, null, 4)
      }
      walk(DD) {
        return this.constructor._walk(DD, this.YB)
      }
      static _walk(DD, JD) {
        return "string" === typeof JD ? DD.addText(JD) : JD.children && (DD.openNode(JD), JD.children.forEach((JD => this._walk(DD, JD))), DD.closeNode(JD)), DD
      }
      static _collapse(DD) {
        "string" !== typeof DD && DD.children && (DD.children.every((DD => "string" === typeof DD)) ? DD.children = [DD.children.join("")] : DD.children.forEach((DD => {
          uD._collapse(DD)
        })))
      }
    }
    class pD extends uD {
      constructor(DD) {
        super(), this.options = DD
      }
      addText(DD) {
        "" !== DD && this.add(DD)
      }
      startScope(DD) {
        this.openNode(DD)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(DD, JD) {
        const FD = DD.root;
        JD && (FD.scope = `language:${JD}`), this.add(FD)
      }
      toHTML() {
        return new xD(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function zD(DD) {
      return DD ? "string" === typeof DD ? DD : DD.source : null
    }

    function jD(DD) {
      return yD("(?=", DD, ")")
    }

    function tD(DD) {
      return yD("(?:", DD, ")*")
    }

    function eD(DD) {
      return yD("(?:", DD, ")?")
    }

    function yD() {
      for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
      return JD.map((DD => zD(DD))).join("")
    }

    function hD() {
      for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
      const kD = function(DD) {
        const JD = DD[DD.length - 1];
        return "object" === typeof JD && JD.constructor === Object ? (DD.splice(DD.length - 1, 1), JD) : {}
      }(JD);
      return "(" + (kD.capture ? "" : "?:") + JD.map((DD => zD(DD))).join("|") + ")"
    }

    function rD(DD) {
      return new RegExp(DD.toString() + "|").exec("").length - 1
    }
    const GD = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function BD(DD, JD) {
      let {
        joinWith: FD
      } = JD, kD = 0;
      return DD.map((DD => {
        kD += 1;
        const JD = kD;
        let FD = zD(DD),
          sD = "";
        for (; FD.length > 0;) {
          const DD = GD.exec(FD);
          if (!DD) {
            sD += FD;
            break
          }
          sD += FD.substring(0, DD.index), FD = FD.substring(DD.index + DD[0].length), "\\" === DD[0][0] && DD[1] ? sD += "\\" + String(Number(DD[1]) + JD) : (sD += DD[0], "(" === DD[0] && kD++)
        }
        return sD
      })).map((DD => `(${DD})`)).join(FD)
    }
    const LD = "[a-zA-Z]\\w*",
      SD = "[a-zA-Z_]\\w*",
      fD = "\\b\\d+(\\.\\d+)?",
      nD = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      qD = "\\b(0b[01]+)",
      ID = {
        Zj: "\\\\[\\s\\S]",
        relevance: 0
      },
      cD = {
        scope: "string",
        Zj: "'",
        end: "'",
        illegal: "\\n",
        contains: [ID]
      },
      CD = {
        scope: "string",
        Zj: '"',
        end: '"',
        illegal: "\\n",
        contains: [ID]
      },
      ZD = function(DD, JD) {
        const FD = sD({
          scope: "comment",
          Zj: DD,
          end: JD,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        FD.contains.push({
          scope: "doctag",
          Zj: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const kD = hD("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return FD.contains.push({
          Zj: yD(/[ ]+/, "(", kD, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), FD
      },
      VD = ZD("//", "$"),
      bD = ZD("/\\*", "\\*/"),
      TD = ZD("#", "$"),
      iD = {
        scope: "number",
        Zj: fD,
        relevance: 0
      },
      mD = {
        scope: "number",
        Zj: nD,
        relevance: 0
      },
      KD = {
        scope: "number",
        Zj: qD,
        relevance: 0
      },
      ED = {
        scope: "regexp",
        Zj: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [ID, {
          Zj: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [ID]
        }]
      },
      YD = {
        scope: "title",
        Zj: LD,
        relevance: 0
      },
      MD = {
        scope: "title",
        Zj: SD,
        relevance: 0
      },
      ND = {
        Zj: "\\.\\s*" + SD,
        relevance: 0
      };
    var aD = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: cD,
      BACKSLASH_ESCAPE: ID,
      BINARY_NUMBER_MODE: KD,
      BINARY_NUMBER_RE: qD,
      COMMENT: ZD,
      C_BLOCK_COMMENT_MODE: bD,
      C_LINE_COMMENT_MODE: VD,
      C_NUMBER_MODE: mD,
      C_NUMBER_RE: nD,
      END_SAME_AS_BEGIN: function(DD) {
        return Object.assign(DD, {
          "on:begin": (DD, JD) => {
            JD.data._beginMatch = DD[1]
          },
          "on:end": (DD, JD) => {
            JD.data._beginMatch !== DD[1] && JD.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: TD,
      IDENT_RE: LD,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: ND,
      NUMBER_MODE: iD,
      NUMBER_RE: fD,
      PHRASAL_WORDS_MODE: {
        Zj: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: CD,
      REGEXP_MODE: ED,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const JD = /^#![ ]*\//;
        return DD.binary && (DD.Zj = yD(JD, /.*\b/, DD.binary, /\b.*/)), sD({
          scope: "meta",
          Zj: JD,
          end: /$/,
          relevance: 0,
          "on:begin": (DD, JD) => {
            0 !== DD.index && JD.ignoreMatch()
          }
        }, DD)
      },
      TITLE_MODE: YD,
      UNDERSCORE_IDENT_RE: SD,
      UNDERSCORE_TITLE_MODE: MD
    });

    function RD(DD, JD) {
      "." === DD.input[DD.index - 1] && JD.ignoreMatch()
    }

    function HD(DD, JD) {
      void 0 !== DD.className && (DD.scope = DD.className, delete DD.className)
    }

    function oD(DD, JD) {
      JD && DD.beginKeywords && (DD.Zj = "\\b(" + DD.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", DD.__beforeBegin = RD, DD.keywords = DD.keywords || DD.beginKeywords, delete DD.beginKeywords, void 0 === DD.relevance && (DD.relevance = 0))
    }

    function gD(DD, JD) {
      Array.isArray(DD.illegal) && (DD.illegal = hD(...DD.illegal))
    }

    function vD(DD, JD) {
      if (DD.match) {
        if (DD.Zj || DD.end) throw new Error("begin & end are not supported with match");
        DD.Zj = DD.match, delete DD.match
      }
    }

    function PD(DD, JD) {
      void 0 === DD.relevance && (DD.relevance = 1)
    }
    const lD = (DD, JD) => {
        if (!DD.beforeMatch) return;
        if (DD.starts) throw new Error("beforeMatch cannot be used with starts");
        const FD = Object.assign({}, DD);
        Object.keys(DD).forEach((JD => {
          delete DD[JD]
        })), DD.keywords = FD.keywords, DD.Zj = yD(FD.beforeMatch, jD(FD.Zj)), DD.starts = {
          relevance: 0,
          contains: [Object.assign(FD, {
            endsParent: !0
          })]
        }, DD.relevance = 0, delete FD.beforeMatch
      },
      OD = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function QD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const kD = Object.create(null);
      return "string" === typeof DD ? sD(FD, DD.split(" ")) : Array.isArray(DD) ? sD(FD, DD) : Object.keys(DD).forEach((function(FD) {
        Object.assign(kD, QD(DD[FD], JD, FD))
      })), kD;

      function sD(DD, FD) {
        JD && (FD = FD.map((DD => DD.toLowerCase()))), FD.forEach((function(JD) {
          const FD = JD.split("|");
          kD[FD[0]] = [DD, XD(FD[0], FD[1])]
        }))
      }
    }

    function XD(DD, JD) {
      return JD ? Number(JD) : function(DD) {
        return OD.includes(DD.toLowerCase())
      }(DD) ? 0 : 1
    }
    const wD = {},
      WD = DD => {
        console.error(DD)
      },
      AD = function(DD) {
        for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
        console.log(`WARN: ${DD}`, ...FD)
      },
      DJ = (DD, JD) => {
        wD[`${DD}/${JD}`] || (console.log(`Deprecated as of ${DD}. ${JD}`), wD[`${DD}/${JD}`] = !0)
      },
      JJ = new Error;

    function FJ(DD, JD, FD) {
      let {
        key: kD
      } = FD, sD = 0;
      const UD = DD[kD],
        xD = {},
        dD = {};
      for (let uD = 1; uD <= JD.length; uD++) dD[uD + sD] = UD[uD], xD[uD + sD] = !0, sD += rD(JD[uD - 1]);
      DD[kD] = dD, DD[kD]._emit = xD, DD[kD]._multi = !0
    }

    function kJ(DD) {
      ! function(DD) {
        DD.scope && "object" === typeof DD.scope && null !== DD.scope && (DD.beginScope = DD.scope, delete DD.scope)
      }(DD), "string" === typeof DD.beginScope && (DD.beginScope = {
          _wrap: DD.beginScope
        }), "string" === typeof DD.endScope && (DD.endScope = {
          _wrap: DD.endScope
        }),
        function(DD) {
          if (Array.isArray(DD.Zj)) {
            if (DD.skip || DD.excludeBegin || DD.returnBegin) throw WD("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), JJ;
            if ("object" !== typeof DD.beginScope || null === DD.beginScope) throw WD("beginScope must be object"), JJ;
            FJ(DD, DD.Zj, {
              key: "beginScope"
            }), DD.Zj = BD(DD.Zj, {
              joinWith: ""
            })
          }
        }(DD),
        function(DD) {
          if (Array.isArray(DD.end)) {
            if (DD.skip || DD.excludeEnd || DD.returnEnd) throw WD("skip, excludeEnd, returnEnd not compatible with endScope: {}"), JJ;
            if ("object" !== typeof DD.endScope || null === DD.endScope) throw WD("endScope must be object"), JJ;
            FJ(DD, DD.end, {
              key: "endScope"
            }), DD.end = BD(DD.end, {
              joinWith: ""
            })
          }
        }(DD)
    }

    function sJ(DD) {
      function JD(JD, FD) {
        return new RegExp(zD(JD), "m" + (DD.case_insensitive ? "i" : "") + (DD.unicodeRegex ? "u" : "") + (FD ? "g" : ""))
      }
      class FD {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(DD, JD) {
          JD.position = this.position++, this.matchIndexes[this.matchAt] = JD, this.regexes.push([JD, DD]), this.matchAt += rD(DD) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const DD = this.regexes.map((DD => DD[1]));
          this.matcherRe = JD(BD(DD, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(DD) {
          this.matcherRe.lastIndex = this.lastIndex;
          const JD = this.matcherRe.exec(DD);
          if (!JD) return null;
          const FD = JD.findIndex(((DD, JD) => JD > 0 && void 0 !== DD)),
            kD = this.matchIndexes[FD];
          return JD.splice(0, FD), Object.assign(JD, kD)
        }
      }
      class kD {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(DD) {
          if (this.multiRegexes[DD]) return this.multiRegexes[DD];
          const JD = new FD;
          return this.rules.slice(DD).forEach((DD => {
            let [FD, kD] = DD;
            return JD.addRule(FD, kD)
          })), JD.compile(), this.multiRegexes[DD] = JD, JD
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(DD, JD) {
          this.rules.push([DD, JD]), "Zj" === JD.type && this.count++
        }
        exec(DD) {
          const JD = this.getMatcher(this.regexIndex);
          JD.lastIndex = this.lastIndex;
          let FD = JD.exec(DD);
          if (this.resumingScanAtSamePosition())
            if (FD && FD.index === this.lastIndex);
            else {
              const JD = this.getMatcher(0);
              JD.lastIndex = this.lastIndex + 1, FD = JD.exec(DD)
            } return FD && (this.regexIndex += FD.position + 1, this.regexIndex === this.count && this.considerAll()), FD
        }
      }
      if (DD.compilerExtensions || (DD.compilerExtensions = []), DD.contains && DD.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return DD.classNameAliases = sD(DD.classNameAliases || {}),
        function FD(UD, xD) {
          const dD = UD;
          if (UD.isCompiled) return dD;
          [HD, vD, kJ, lD].forEach((DD => DD(UD, xD))), DD.compilerExtensions.forEach((DD => DD(UD, xD))), UD.__beforeBegin = null, [oD, gD, PD].forEach((DD => DD(UD, xD))), UD.isCompiled = !0;
          let uD = null;
          return "object" === typeof UD.keywords && UD.keywords.$pattern && (UD.keywords = Object.assign({}, UD.keywords), uD = UD.keywords.$pattern, delete UD.keywords.$pattern), uD = uD || /\w+/, UD.keywords && (UD.keywords = QD(UD.keywords, DD.case_insensitive)), dD.keywordPatternRe = JD(uD, !0), xD && (UD.Zj || (UD.Zj = /\B|\b/), dD.beginRe = JD(dD.Zj), UD.end || UD.endsWithParent || (UD.end = /\B|\b/), UD.end && (dD.endRe = JD(dD.end)), dD.terminatorEnd = zD(dD.end) || "", UD.endsWithParent && xD.terminatorEnd && (dD.terminatorEnd += (UD.end ? "|" : "") + xD.terminatorEnd)), UD.illegal && (dD.illegalRe = JD(UD.illegal)), UD.contains || (UD.contains = []), UD.contains = [].concat(...UD.contains.map((function(DD) {
            return function(DD) {
              DD.variants && !DD.cachedVariants && (DD.cachedVariants = DD.variants.map((function(JD) {
                return sD(DD, {
                  variants: null
                }, JD)
              })));
              if (DD.cachedVariants) return DD.cachedVariants;
              if (UJ(DD)) return sD(DD, {
                starts: DD.starts ? sD(DD.starts) : null
              });
              if (Object.isFrozen(DD)) return sD(DD);
              return DD
            }("self" === DD ? UD : DD)
          }))), UD.contains.forEach((function(DD) {
            FD(DD, dD)
          })), UD.starts && FD(UD.starts, xD), dD.matcher = function(DD) {
            const JD = new kD;
            return DD.contains.forEach((DD => JD.addRule(DD.Zj, {
              rule: DD,
              type: "Zj"
            }))), DD.terminatorEnd && JD.addRule(DD.terminatorEnd, {
              type: "end"
            }), DD.illegal && JD.addRule(DD.illegal, {
              type: "illegal"
            }), JD
          }(dD), dD
        }(DD)
    }

    function UJ(DD) {
      return !!DD && (DD.endsWithParent || UJ(DD.starts))
    }
    class xJ extends Error {
      constructor(DD, JD) {
        super(DD), this.name = "HTMLInjectionError", this.html = JD
      }
    }
    const dJ = kD,
      uJ = sD,
      pJ = Symbol("nomatch"),
      zJ = function(DD) {
        const kD = Object.create(null),
          sD = Object.create(null),
          UD = [];
        let xD = !0;
        const dD = "Could not find the language '{}', did you forget to load/include a language module?",
          uD = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let zD = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: pD
        };

        function rD(DD) {
          return zD.noHighlightRe.test(DD)
        }

        function GD(DD, JD, FD) {
          let kD = "",
            sD = "";
          "object" === typeof JD ? (kD = DD, FD = JD.ignoreIllegals, sD = JD.language) : (DJ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), DJ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sD = DD, kD = JD), void 0 === FD && (FD = !0);
          const UD = {
            code: kD,
            language: sD
          };
          CD("before:highlight", UD);
          const xD = UD.result ? UD.result : BD(UD.language, UD.code, FD);
          return xD.code = UD.code, CD("after:highlight", xD), xD
        }

        function BD(DD, JD, sD, UD) {
          const uD = Object.create(null);

          function pD() {
            if (!CD.keywords) return void VD.addText(bD);
            let DD = 0;
            CD.keywordPatternRe.lastIndex = 0;
            let JD = CD.keywordPatternRe.exec(bD),
              FD = "";
            for (; JD;) {
              FD += bD.substring(DD, JD.index);
              const sD = nD.case_insensitive ? JD[0].toLowerCase() : JD[0],
                UD = (kD = sD, CD.keywords[kD]);
              if (UD) {
                const [DD, kD] = UD;
                if (VD.addText(FD), FD = "", uD[sD] = (uD[sD] || 0) + 1, uD[sD] <= 7 && (TD += kD), DD.startsWith("_")) FD += JD[0];
                else {
                  const FD = nD.classNameAliases[DD] || DD;
                  tD(JD[0], FD)
                }
              } else FD += JD[0];
              DD = CD.keywordPatternRe.lastIndex, JD = CD.keywordPatternRe.exec(bD)
            }
            var kD;
            FD += bD.substring(DD), VD.addText(FD)
          }

          function jD() {
            null != CD.subLanguage ? function() {
              if ("" === bD) return;
              let DD = null;
              if ("string" === typeof CD.subLanguage) {
                if (!kD[CD.subLanguage]) return void VD.addText(bD);
                DD = BD(CD.subLanguage, bD, !0, ZD[CD.subLanguage]), ZD[CD.subLanguage] = DD._top
              } else DD = LD(bD, CD.subLanguage.length ? CD.subLanguage : null);
              CD.relevance > 0 && (TD += DD.relevance), VD.__addSublanguage(DD._emitter, DD.language)
            }() : pD(), bD = ""
          }

          function tD(DD, JD) {
            "" !== DD && (VD.startScope(JD), VD.addText(DD), VD.endScope())
          }

          function eD(DD, JD) {
            let FD = 1;
            const kD = JD.length - 1;
            for (; FD <= kD;) {
              if (!DD._emit[FD]) {
                FD++;
                continue
              }
              const kD = nD.classNameAliases[DD[FD]] || DD[FD],
                sD = JD[FD];
              kD ? tD(sD, kD) : (bD = sD, pD(), bD = ""), FD++
            }
          }

          function yD(DD, JD) {
            return DD.scope && "string" === typeof DD.scope && VD.openNode(nD.classNameAliases[DD.scope] || DD.scope), DD.beginScope && (DD.beginScope._wrap ? (tD(bD, nD.classNameAliases[DD.beginScope._wrap] || DD.beginScope._wrap), bD = "") : DD.beginScope._multi && (eD(DD.beginScope, JD), bD = "")), CD = Object.create(DD, {
              parent: {
                value: CD
              }
            }), CD
          }

          function hD(DD, JD, kD) {
            let sD = function(DD, JD) {
              const FD = DD && DD.exec(JD);
              return FD && 0 === FD.index
            }(DD.endRe, kD);
            if (sD) {
              if (DD["on:end"]) {
                const kD = new FD(DD);
                DD["on:end"](JD, kD), kD.isMatchIgnored && (sD = !1)
              }
              if (sD) {
                for (; DD.endsParent && DD.parent;) DD = DD.parent;
                return DD
              }
            }
            if (DD.endsWithParent) return hD(DD.parent, JD, kD)
          }

          function rD(DD) {
            return 0 === CD.matcher.regexIndex ? (bD += DD[0], 1) : (KD = !0, 0)
          }

          function GD(DD) {
            const FD = DD[0],
              kD = JD.substring(DD.index),
              sD = hD(CD, DD, kD);
            if (!sD) return pJ;
            const UD = CD;
            CD.endScope && CD.endScope._wrap ? (jD(), tD(FD, CD.endScope._wrap)) : CD.endScope && CD.endScope._multi ? (jD(), eD(CD.endScope, DD)) : UD.skip ? bD += FD : (UD.returnEnd || UD.excludeEnd || (bD += FD), jD(), UD.excludeEnd && (bD = FD));
            do {
              CD.scope && VD.closeNode(), CD.skip || CD.subLanguage || (TD += CD.relevance), CD = CD.parent
            } while (CD !== sD.parent);
            return sD.starts && yD(sD.starts, DD), UD.returnEnd ? 0 : FD.length
          }
          let SD = {};

          function fD(kD, UD) {
            const dD = UD && UD[0];
            if (bD += kD, null == dD) return jD(), 0;
            if ("Zj" === SD.type && "end" === UD.type && SD.index === UD.index && "" === dD) {
              if (bD += JD.slice(UD.index, UD.index + 1), !xD) {
                const JD = new Error(`0 width match regex (${DD})`);
                throw JD.languageName = DD, JD.badRule = SD.rule, JD
              }
              return 1
            }
            if (SD = UD, "Zj" === UD.type) return function(DD) {
              const JD = DD[0],
                kD = DD.rule,
                sD = new FD(kD),
                UD = [kD.__beforeBegin, kD["on:begin"]];
              for (const FD of UD)
                if (FD && (FD(DD, sD), sD.isMatchIgnored)) return rD(JD);
              return kD.skip ? bD += JD : (kD.excludeBegin && (bD += JD), jD(), kD.returnBegin || kD.excludeBegin || (bD = JD)), yD(kD, DD), kD.returnBegin ? 0 : JD.length
            }(UD);
            if ("illegal" === UD.type && !sD) {
              const DD = new Error('Illegal lexeme "' + dD + '" for mode "' + (CD.scope || "<unnamed>") + '"');
              throw DD.mode = CD, DD
            }
            if ("end" === UD.type) {
              const DD = GD(UD);
              if (DD !== pJ) return DD
            }
            if ("illegal" === UD.type && "" === dD) return bD += "\n", 1;
            if (mD > 1e5 && mD > 3 * UD.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return bD += dD, dD.length
          }
          const nD = qD(DD);
          if (!nD) throw WD(dD.replace("{}", DD)), new Error('Unknown language: "' + DD + '"');
          const ID = sJ(nD);
          let cD = "",
            CD = UD || ID;
          const ZD = {},
            VD = new zD.__emitter(zD);
          ! function() {
            const DD = [];
            for (let JD = CD; JD !== nD; JD = JD.parent) JD.scope && DD.unshift(JD.scope);
            DD.forEach((DD => VD.openNode(DD)))
          }();
          let bD = "",
            TD = 0,
            iD = 0,
            mD = 0,
            KD = !1;
          try {
            if (nD.__emitTokens) nD.__emitTokens(JD, VD);
            else {
              for (CD.matcher.considerAll();;) {
                mD++, KD ? KD = !1 : CD.matcher.considerAll(), CD.matcher.lastIndex = iD;
                const DD = CD.matcher.exec(JD);
                if (!DD) break;
                const FD = fD(JD.substring(iD, DD.index), DD);
                iD = DD.index + FD
              }
              fD(JD.substring(iD))
            }
            return VD.finalize(), cD = VD.toHTML(), {
              language: DD,
              value: cD,
              relevance: TD,
              illegal: !1,
              _emitter: VD,
              _top: CD
            }
          } catch (ED) {
            if (ED.message && ED.message.includes("Illegal")) return {
              language: DD,
              value: dJ(JD),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: ED.message,
                index: iD,
                context: JD.slice(iD - 100, iD + 100),
                mode: ED.mode,
                resultSoFar: cD
              },
              _emitter: VD
            };
            if (xD) return {
              language: DD,
              value: dJ(JD),
              illegal: !1,
              relevance: 0,
              errorRaised: ED,
              _emitter: VD,
              _top: CD
            };
            throw ED
          }
        }

        function LD(DD, JD) {
          JD = JD || zD.languages || Object.keys(kD);
          const FD = function(DD) {
              const JD = {
                value: dJ(DD),
                illegal: !1,
                relevance: 0,
                _top: uD,
                _emitter: new zD.__emitter(zD)
              };
              return JD._emitter.addText(DD), JD
            }(DD),
            sD = JD.filter(qD).filter(cD).map((JD => BD(JD, DD, !1)));
          sD.unshift(FD);
          const UD = sD.sort(((DD, JD) => {
              if (DD.relevance !== JD.relevance) return JD.relevance - DD.relevance;
              if (DD.language && JD.language) {
                if (qD(DD.language).supersetOf === JD.language) return 1;
                if (qD(JD.language).supersetOf === DD.language) return -1
              }
              return 0
            })),
            [xD, dD] = UD,
            pD = xD;
          return pD.secondBest = dD, pD
        }

        function SD(DD) {
          let JD = null;
          const FD = function(DD) {
            let JD = DD.className + " ";
            JD += DD.parentNode ? DD.parentNode.className : "";
            const FD = zD.languageDetectRe.exec(JD);
            if (FD) {
              const JD = qD(FD[1]);
              return JD || (AD(dD.replace("{}", FD[1])), AD("Falling back to no-highlight mode for this block.", DD)), JD ? FD[1] : "no-highlight"
            }
            return JD.split(/\s+/).find((DD => rD(DD) || qD(DD)))
          }(DD);
          if (rD(FD)) return;
          if (CD("before:highlightElement", {
              el: DD,
              language: FD
            }), DD.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", DD);
          if (DD.children.length > 0 && (zD.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(DD)), zD.throwUnescapedHTML)) {
            throw new xJ("One of your code blocks includes unescaped HTML.", DD.innerHTML)
          }
          JD = DD;
          const kD = JD.textContent,
            UD = FD ? GD(kD, {
              language: FD,
              ignoreIllegals: !0
            }) : LD(kD);
          DD.innerHTML = UD.value, DD.dataset.highlighted = "yes",
            function(DD, JD, FD) {
              const kD = JD && sD[JD] || FD;
              DD.classList.add("hljs"), DD.classList.add(`language-${kD}`)
            }(DD, FD, UD.language), DD.result = {
              language: UD.language,
              re: UD.relevance,
              relevance: UD.relevance
            }, UD.secondBest && (DD.secondBest = {
              language: UD.secondBest.language,
              relevance: UD.secondBest.relevance
            }), CD("after:highlightElement", {
              el: DD,
              result: UD,
              text: kD
            })
        }
        let fD = !1;

        function nD() {
          if ("loading" === document.readyState) return fD || window.addEventListener("DOMContentLoaded", (function() {
            nD()
          }), !1), void(fD = !0);
          document.querySelectorAll(zD.cssSelector).forEach(SD)
        }

        function qD(DD) {
          return DD = (DD || "").toLowerCase(), kD[DD] || kD[sD[DD]]
        }

        function ID(DD, JD) {
          let {
            languageName: FD
          } = JD;
          "string" === typeof DD && (DD = [DD]), DD.forEach((DD => {
            sD[DD.toLowerCase()] = FD
          }))
        }

        function cD(DD) {
          const JD = qD(DD);
          return JD && !JD.disableAutodetect
        }

        function CD(DD, JD) {
          const FD = DD;
          UD.forEach((function(DD) {
            DD[FD] && DD[FD](JD)
          }))
        }
        Object.assign(DD, {
          highlight: GD,
          highlightAuto: LD,
          highlightAll: nD,
          highlightElement: SD,
          highlightBlock: function(DD) {
            return DJ("10.7.0", "highlightBlock will be removed entirely in v12.0"), DJ("10.7.0", "Please use highlightElement now."), SD(DD)
          },
          configure: function(DD) {
            zD = uJ(zD, DD)
          },
          initHighlighting: () => {
            nD(), DJ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            nD(), DJ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(JD, FD) {
            let sD = null;
            try {
              sD = FD(DD)
            } catch (UD) {
              if (WD("Language definition for '{}' could not be registered.".replace("{}", JD)), !xD) throw UD;
              WD(UD), sD = uD
            }
            sD.name || (sD.name = JD), kD[JD] = sD, sD.rawDefinition = FD.bind(null, DD), sD.aliases && ID(sD.aliases, {
              languageName: JD
            })
          },
          unregisterLanguage: function(DD) {
            delete kD[DD];
            for (const JD of Object.keys(sD)) sD[JD] === DD && delete sD[JD]
          },
          listLanguages: function() {
            return Object.keys(kD)
          },
          getLanguage: qD,
          registerAliases: ID,
          autoDetection: cD,
          inherit: uJ,
          addPlugin: function(DD) {
            ! function(DD) {
              DD["before:highlightBlock"] && !DD["before:highlightElement"] && (DD["before:highlightElement"] = JD => {
                DD["before:highlightBlock"](Object.assign({
                  block: JD.el
                }, JD))
              }), DD["after:highlightBlock"] && !DD["after:highlightElement"] && (DD["after:highlightElement"] = JD => {
                DD["after:highlightBlock"](Object.assign({
                  block: JD.el
                }, JD))
              })
            }(DD), UD.push(DD)
          },
          removePlugin: function(DD) {
            const JD = UD.indexOf(DD); - 1 !== JD && UD.splice(JD, 1)
          }
        }), DD.debugMode = function() {
          xD = !1
        }, DD.safeMode = function() {
          xD = !0
        }, DD.versionString = "11.11.1", DD.regex = {
          concat: yD,
          lookahead: jD,
          either: hD,
          optional: eD,
          anyNumberOfTimes: tD
        };
        for (const FD in aD) "object" === typeof aD[FD] && JD(aD[FD]);
        return Object.assign(DD, aD), DD
      },
      jJ = zJ({});
    jJ.newInstance = () => zJ({}), DD.exports = jJ, jJ.HighlightJS = jJ, jJ.default = jJ
  },
  7440: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = FD(7448)
  },
  7455: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD
    });
    const kD = "[A-Za-z$_][0-9A-Za-z$_]*",
      sD = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      UD = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xD = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dD = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      uD = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      pD = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      zD = [].concat(uD, xD, dD);

    function jD(DD) {
      const JD = DD.regex,
        FD = kD,
        jD = "<>",
        tD = "</>",
        eD = {
          Zj: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (DD, JD) => {
            const FD = DD[0].length + DD.index,
              kD = DD.input[FD];
            if ("<" === kD || "," === kD) return void JD.ignoreMatch();
            let sD;
            ">" === kD && (((DD, JD) => {
              let {
                after: FD
              } = JD;
              const kD = "</" + DD[0].slice(1);
              return -1 !== DD.input.indexOf(kD, FD)
            })(DD, {
              after: FD
            }) || JD.ignoreMatch());
            const UD = DD.input.substring(FD);
            ((sD = UD.match(/^\s*=/)) || (sD = UD.match(/^\s+extends\s+/)) && 0 === sD.index) && JD.ignoreMatch()
          }
        },
        yD = {
          $pattern: kD,
          keyword: sD,
          literal: UD,
          built_in: zD,
          "variable.language": pD
        },
        hD = "[0-9](_?[0-9])*",
        rD = `\\.(${hD})`,
        GD = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        BD = {
          className: "number",
          variants: [{
            Zj: `(\\b(${GD})((${rD})|\\.)?|(${rD}))[eE][+-]?(${hD})\\b`
          }, {
            Zj: `\\b(${GD})\\b((${rD})\\b|\\.)?|(${rD})\\b`
          }, {
            Zj: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Zj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Zj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Zj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Zj: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        LD = {
          className: "subst",
          Zj: "\\$\\{",
          end: "\\}",
          keywords: yD,
          contains: []
        },
        SD = {
          Zj: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "xml"
          }
        },
        fD = {
          Zj: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "css"
          }
        },
        nD = {
          Zj: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "graphql"
          }
        },
        qD = {
          className: "string",
          Zj: "`",
          end: "`",
          contains: [DD.BACKSLASH_ESCAPE, LD]
        },
        ID = {
          className: "comment",
          variants: [DD.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Zj: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Zj: "@[A-Za-z]+"
              }, {
                className: "type",
                Zj: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Zj: FD + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Zj: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), DD.C_BLOCK_COMMENT_MODE, DD.C_LINE_COMMENT_MODE]
        },
        cD = [DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, SD, fD, nD, qD, {
          match: /\$\d+/
        }, BD];
      LD.contains = cD.concat({
        Zj: /\{/,
        end: /\}/,
        keywords: yD,
        contains: ["self"].concat(cD)
      });
      const CD = [].concat(ID, LD.contains),
        ZD = CD.concat([{
          Zj: /(\s*)\(/,
          end: /\)/,
          keywords: yD,
          contains: ["self"].concat(CD)
        }]),
        VD = {
          className: "params",
          Zj: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: yD,
          contains: ZD
        },
        bD = {
          variants: [{
            match: [/class/, /\s+/, FD, /\s+/, /extends/, /\s+/, JD.concat(FD, "(", JD.concat(/\./, FD), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FD],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        TD = {
          relevance: 0,
          match: JD.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xD, ...dD]
          }
        },
        iD = {
          variants: [{
            match: [/function/, /\s+/, FD, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [VD],
          illegal: /%/
        };
      const mD = {
        match: JD.concat(/\b/, (KD = [...uD, "super", "import"].map((DD => `${DD}\\s*\\(`)), JD.concat("(?!", KD.join("|"), ")")), FD, JD.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var KD;
      const ED = {
          Zj: JD.concat(/\./, JD.lookahead(JD.concat(FD, /(?![0-9A-Za-z$_(])/))),
          end: FD,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        YD = {
          match: [/get|set/, /\s+/, FD, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Zj: /\(\)/
          }, VD]
        },
        MD = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + DD.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ND = {
          match: [/const|var|let/, /\s+/, FD, /\s*/, /=\s*/, /(async\s*)?/, JD.lookahead(MD)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [VD]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: yD,
        exports: {
          PARAMS_CONTAINS: ZD,
          CLASS_REFERENCE: TD
        },
        illegal: /#(?![$_A-z])/,
        contains: [DD.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Zj: /^\s*['"]use (strict|asm)['"]/
        }, DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, SD, fD, nD, qD, ID, {
          match: /\$\d+/
        }, BD, TD, {
          scope: "attr",
          match: FD + JD.lookahead(":"),
          relevance: 0
        }, ND, {
          Zj: "(" + DD.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ID, DD.REGEXP_MODE, {
            className: "function",
            Zj: MD,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Zj: DD.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Zj: /\(\s*\)/,
                skip: !0
              }, {
                Zj: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: yD,
                contains: ZD
              }]
            }]
          }, {
            Zj: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Zj: jD,
              end: tD
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Zj: eD.Zj,
              "on:begin": eD.isTrulyOpeningTag,
              end: eD.end
            }],
            subLanguage: "xml",
            contains: [{
              Zj: eD.Zj,
              end: eD.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, iD, {
          beginKeywords: "while if switch catch for"
        }, {
          Zj: "\\b(?!function)" + DD.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [VD, DD.inherit(DD.TITLE_MODE, {
            Zj: FD,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, ED, {
          match: "\\$" + FD,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [VD]
        }, mD, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, bD, YD, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7458: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD
    });
    const kD = "[A-Za-z$_][0-9A-Za-z$_]*",
      sD = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      UD = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xD = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dD = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      uD = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      pD = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      zD = [].concat(uD, xD, dD);

    function jD(DD) {
      const JD = DD.regex,
        FD = kD,
        jD = "<>",
        tD = "</>",
        eD = {
          Zj: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (DD, JD) => {
            const FD = DD[0].length + DD.index,
              kD = DD.input[FD];
            if ("<" === kD || "," === kD) return void JD.ignoreMatch();
            let sD;
            ">" === kD && (((DD, JD) => {
              let {
                after: FD
              } = JD;
              const kD = "</" + DD[0].slice(1);
              return -1 !== DD.input.indexOf(kD, FD)
            })(DD, {
              after: FD
            }) || JD.ignoreMatch());
            const UD = DD.input.substring(FD);
            ((sD = UD.match(/^\s*=/)) || (sD = UD.match(/^\s+extends\s+/)) && 0 === sD.index) && JD.ignoreMatch()
          }
        },
        yD = {
          $pattern: kD,
          keyword: sD,
          literal: UD,
          built_in: zD,
          "variable.language": pD
        },
        hD = "[0-9](_?[0-9])*",
        rD = `\\.(${hD})`,
        GD = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        BD = {
          className: "number",
          variants: [{
            Zj: `(\\b(${GD})((${rD})|\\.)?|(${rD}))[eE][+-]?(${hD})\\b`
          }, {
            Zj: `\\b(${GD})\\b((${rD})\\b|\\.)?|(${rD})\\b`
          }, {
            Zj: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Zj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Zj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Zj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Zj: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        LD = {
          className: "subst",
          Zj: "\\$\\{",
          end: "\\}",
          keywords: yD,
          contains: []
        },
        SD = {
          Zj: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "xml"
          }
        },
        fD = {
          Zj: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "css"
          }
        },
        nD = {
          Zj: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, LD],
            subLanguage: "graphql"
          }
        },
        qD = {
          className: "string",
          Zj: "`",
          end: "`",
          contains: [DD.BACKSLASH_ESCAPE, LD]
        },
        ID = {
          className: "comment",
          variants: [DD.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Zj: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Zj: "@[A-Za-z]+"
              }, {
                className: "type",
                Zj: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Zj: FD + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Zj: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), DD.C_BLOCK_COMMENT_MODE, DD.C_LINE_COMMENT_MODE]
        },
        cD = [DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, SD, fD, nD, qD, {
          match: /\$\d+/
        }, BD];
      LD.contains = cD.concat({
        Zj: /\{/,
        end: /\}/,
        keywords: yD,
        contains: ["self"].concat(cD)
      });
      const CD = [].concat(ID, LD.contains),
        ZD = CD.concat([{
          Zj: /(\s*)\(/,
          end: /\)/,
          keywords: yD,
          contains: ["self"].concat(CD)
        }]),
        VD = {
          className: "params",
          Zj: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: yD,
          contains: ZD
        },
        bD = {
          variants: [{
            match: [/class/, /\s+/, FD, /\s+/, /extends/, /\s+/, JD.concat(FD, "(", JD.concat(/\./, FD), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FD],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        TD = {
          relevance: 0,
          match: JD.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xD, ...dD]
          }
        },
        iD = {
          variants: [{
            match: [/function/, /\s+/, FD, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [VD],
          illegal: /%/
        };
      const mD = {
        match: JD.concat(/\b/, (KD = [...uD, "super", "import"].map((DD => `${DD}\\s*\\(`)), JD.concat("(?!", KD.join("|"), ")")), FD, JD.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var KD;
      const ED = {
          Zj: JD.concat(/\./, JD.lookahead(JD.concat(FD, /(?![0-9A-Za-z$_(])/))),
          end: FD,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        YD = {
          match: [/get|set/, /\s+/, FD, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Zj: /\(\)/
          }, VD]
        },
        MD = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + DD.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ND = {
          match: [/const|var|let/, /\s+/, FD, /\s*/, /=\s*/, /(async\s*)?/, JD.lookahead(MD)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [VD]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: yD,
        exports: {
          PARAMS_CONTAINS: ZD,
          CLASS_REFERENCE: TD
        },
        illegal: /#(?![$_A-z])/,
        contains: [DD.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Zj: /^\s*['"]use (strict|asm)['"]/
        }, DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, SD, fD, nD, qD, ID, {
          match: /\$\d+/
        }, BD, TD, {
          scope: "attr",
          match: FD + JD.lookahead(":"),
          relevance: 0
        }, ND, {
          Zj: "(" + DD.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ID, DD.REGEXP_MODE, {
            className: "function",
            Zj: MD,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Zj: DD.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Zj: /\(\s*\)/,
                skip: !0
              }, {
                Zj: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: yD,
                contains: ZD
              }]
            }]
          }, {
            Zj: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Zj: jD,
              end: tD
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Zj: eD.Zj,
              "on:begin": eD.isTrulyOpeningTag,
              end: eD.end
            }],
            subLanguage: "xml",
            contains: [{
              Zj: eD.Zj,
              end: eD.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, iD, {
          beginKeywords: "while if switch catch for"
        }, {
          Zj: "\\b(?!function)" + DD.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [VD, DD.inherit(DD.TITLE_MODE, {
            Zj: FD,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, ED, {
          match: "\\$" + FD,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [VD]
        }, mD, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, bD, YD, {
          match: /\$[(.]/
        }]
      }
    }

    function tD(DD) {
      const JD = DD.regex,
        FD = jD(DD),
        xD = kD,
        dD = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        uD = {
          Zj: [/namespace/, /\s+/, DD.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        tD = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: dD
          },
          contains: [FD.exports.CLASS_REFERENCE]
        },
        eD = {
          $pattern: kD,
          keyword: sD.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: UD,
          built_in: zD.concat(dD),
          "variable.language": pD
        },
        yD = {
          className: "meta",
          Zj: "@" + xD
        },
        hD = (DD, JD, FD) => {
          const kD = DD.contains.findIndex((DD => DD.label === JD));
          if (-1 === kD) throw new Error("can not find mode to replace");
          DD.contains.splice(kD, 1, FD)
        };
      Object.assign(FD.keywords, eD), FD.exports.PARAMS_CONTAINS.push(yD);
      const rD = FD.contains.find((DD => "attr" === DD.scope)),
        GD = Object.assign({}, rD, {
          match: JD.concat(xD, JD.lookahead(/\s*\?:/))
        });
      FD.exports.PARAMS_CONTAINS.push([FD.exports.CLASS_REFERENCE, rD, GD]), FD.contains = FD.contains.concat([yD, uD, tD, GD]), hD(FD, "shebang", DD.SHEBANG()), hD(FD, "use_strict", {
        className: "meta",
        relevance: 10,
        Zj: /^\s*['"]use strict['"]/
      });
      return FD.contains.find((DD => "func.def" === DD.label)).relevance = 0, Object.assign(FD, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);