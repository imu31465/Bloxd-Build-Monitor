export const id = 108;
export const ids = [108];
export const modules = {
  6770: PP => {
    function JP(PP) {
      return PP instanceof Map ? PP.clear = PP.delete = PP.set = function() {
        throw new Error("map is read-only")
      } : PP instanceof Set && (PP.add = PP.clear = PP.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(PP), Object.getOwnPropertyNames(PP).forEach((RP => {
        const AP = PP[RP],
          fP = typeof AP;
        "object" !== fP && "function" !== fP || Object.isFrozen(AP) || JP(AP)
      })), PP
    }
    class RP {
      constructor(PP) {
        void 0 === PP.data && (PP.data = {}), this.data = PP.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function AP(PP) {
      return PP.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function fP(PP) {
      const JP = Object.create(null);
      for (const sP in PP) JP[sP] = PP[sP];
      for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
      return AP.forEach((function(PP) {
        for (const RP in PP) JP[RP] = PP[RP]
      })), JP
    }
    const sP = PP => !!PP.scope;
    class SP {
      constructor(PP, JP) {
        this.buffer = "", this.classPrefix = JP.classPrefix, PP.walk(this)
      }
      addText(PP) {
        this.buffer += AP(PP)
      }
      openNode(PP) {
        if (!sP(PP)) return;
        const JP = ((PP, JP) => {
          let {
            prefix: RP
          } = JP;
          if (PP.startsWith("language:")) return PP.replace("language:", "language-");
          if (PP.includes(".")) {
            const JP = PP.split(".");
            return [`${RP}${JP.shift()}`, ...JP.map(((PP, JP) => `${PP}${"_".repeat(JP+1)}`))].join(" ")
          }
          return `${RP}${PP}`
        })(PP.scope, {
          prefix: this.classPrefix
        });
        this.span(JP)
      }
      closeNode(PP) {
        sP(PP) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(PP) {
        this.buffer += `<span class="${PP}">`
      }
    }
    const GP = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JP = {
        children: []
      };
      return Object.assign(JP, PP), JP
    };
    class lP {
      constructor() {
        this.DH = GP(), this.stack = [this.DH]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.DH
      }
      add(PP) {
        this.top.children.push(PP)
      }
      openNode(PP) {
        const JP = GP({
          scope: PP
        });
        this.add(JP), this.stack.push(JP)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.DH, null, 4)
      }
      walk(PP) {
        return this.constructor._walk(PP, this.DH)
      }
      static _walk(PP, JP) {
        return "string" === typeof JP ? PP.addText(JP) : JP.children && (PP.openNode(JP), JP.children.forEach((JP => this._walk(PP, JP))), PP.closeNode(JP)), PP
      }
      static _collapse(PP) {
        "string" !== typeof PP && PP.children && (PP.children.every((PP => "string" === typeof PP)) ? PP.children = [PP.children.join("")] : PP.children.forEach((PP => {
          lP._collapse(PP)
        })))
      }
    }
    class wP extends lP {
      constructor(PP) {
        super(), this.options = PP
      }
      addText(PP) {
        "" !== PP && this.add(PP)
      }
      startScope(PP) {
        this.openNode(PP)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(PP, JP) {
        const RP = PP.root;
        JP && (RP.scope = `language:${JP}`), this.add(RP)
      }
      toHTML() {
        return new SP(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function IP(PP) {
      return PP ? "string" === typeof PP ? PP : PP.source : null
    }

    function gP(PP) {
      return yP("(?=", PP, ")")
    }

    function jP(PP) {
      return yP("(?:", PP, ")*")
    }

    function vP(PP) {
      return yP("(?:", PP, ")?")
    }

    function yP() {
      for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
      return JP.map((PP => IP(PP))).join("")
    }

    function zP() {
      for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
      const AP = function(PP) {
        const JP = PP[PP.length - 1];
        return "object" === typeof JP && JP.constructor === Object ? (PP.splice(PP.length - 1, 1), JP) : {}
      }(JP);
      return "(" + (AP.capture ? "" : "?:") + JP.map((PP => IP(PP))).join("|") + ")"
    }

    function pP(PP) {
      return new RegExp(PP.toString() + "|").exec("").length - 1
    }
    const xP = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function LP(PP, JP) {
      let {
        joinWith: RP
      } = JP, AP = 0;
      return PP.map((PP => {
        AP += 1;
        const JP = AP;
        let RP = IP(PP),
          fP = "";
        for (; RP.length > 0;) {
          const PP = xP.exec(RP);
          if (!PP) {
            fP += RP;
            break
          }
          fP += RP.substring(0, PP.index), RP = RP.substring(PP.index + PP[0].length), "\\" === PP[0][0] && PP[1] ? fP += "\\" + String(Number(PP[1]) + JP) : (fP += PP[0], "(" === PP[0] && AP++)
        }
        return fP
      })).map((PP => `(${PP})`)).join(RP)
    }
    const HP = "[a-zA-Z]\\w*",
      ZP = "[a-zA-Z_]\\w*",
      nP = "\\b\\d+(\\.\\d+)?",
      DP = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      TP = "\\b(0b[01]+)",
      hP = {
        Yg: "\\\\[\\s\\S]",
        relevance: 0
      },
      aP = {
        scope: "string",
        Yg: "'",
        end: "'",
        illegal: "\\n",
        contains: [hP]
      },
      YP = {
        scope: "string",
        Yg: '"',
        end: '"',
        illegal: "\\n",
        contains: [hP]
      },
      iP = function(PP, JP) {
        const RP = fP({
          scope: "comment",
          Yg: PP,
          end: JP,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        RP.contains.push({
          scope: "doctag",
          Yg: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const AP = zP("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return RP.contains.push({
          Yg: yP(/[ ]+/, "(", AP, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), RP
      },
      WP = iP("//", "$"),
      mP = iP("/\\*", "\\*/"),
      OP = iP("#", "$"),
      rP = {
        scope: "number",
        Yg: nP,
        relevance: 0
      },
      XP = {
        scope: "number",
        Yg: DP,
        relevance: 0
      },
      oP = {
        scope: "number",
        Yg: TP,
        relevance: 0
      },
      NP = {
        scope: "regexp",
        Yg: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [hP, {
          Yg: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [hP]
        }]
      },
      cP = {
        scope: "title",
        Yg: HP,
        relevance: 0
      },
      FP = {
        scope: "title",
        Yg: ZP,
        relevance: 0
      },
      kP = {
        Yg: "\\.\\s*" + ZP,
        relevance: 0
      };
    var qP = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: aP,
      BACKSLASH_ESCAPE: hP,
      BINARY_NUMBER_MODE: oP,
      BINARY_NUMBER_RE: TP,
      COMMENT: iP,
      C_BLOCK_COMMENT_MODE: mP,
      C_LINE_COMMENT_MODE: WP,
      C_NUMBER_MODE: XP,
      C_NUMBER_RE: DP,
      END_SAME_AS_BEGIN: function(PP) {
        return Object.assign(PP, {
          "on:begin": (PP, JP) => {
            JP.data._beginMatch = PP[1]
          },
          "on:end": (PP, JP) => {
            JP.data._beginMatch !== PP[1] && JP.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: OP,
      IDENT_RE: HP,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: kP,
      NUMBER_MODE: rP,
      NUMBER_RE: nP,
      PHRASAL_WORDS_MODE: {
        Yg: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: YP,
      REGEXP_MODE: NP,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const JP = /^#![ ]*\//;
        return PP.binary && (PP.Yg = yP(JP, /.*\b/, PP.binary, /\b.*/)), fP({
          scope: "meta",
          Yg: JP,
          end: /$/,
          relevance: 0,
          "on:begin": (PP, JP) => {
            0 !== PP.index && JP.ignoreMatch()
          }
        }, PP)
      },
      TITLE_MODE: cP,
      UNDERSCORE_IDENT_RE: ZP,
      UNDERSCORE_TITLE_MODE: FP
    });

    function eP(PP, JP) {
      "." === PP.input[PP.index - 1] && JP.ignoreMatch()
    }

    function dP(PP, JP) {
      void 0 !== PP.className && (PP.scope = PP.className, delete PP.className)
    }

    function KP(PP, JP) {
      JP && PP.beginKeywords && (PP.Yg = "\\b(" + PP.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", PP.__beforeBegin = eP, PP.keywords = PP.keywords || PP.beginKeywords, delete PP.beginKeywords, void 0 === PP.relevance && (PP.relevance = 0))
    }

    function BP(PP, JP) {
      Array.isArray(PP.illegal) && (PP.illegal = zP(...PP.illegal))
    }

    function QP(PP, JP) {
      if (PP.match) {
        if (PP.Yg || PP.end) throw new Error("begin & end are not supported with match");
        PP.Yg = PP.match, delete PP.match
      }
    }

    function CP(PP, JP) {
      void 0 === PP.relevance && (PP.relevance = 1)
    }
    const MP = (PP, JP) => {
        if (!PP.beforeMatch) return;
        if (PP.starts) throw new Error("beforeMatch cannot be used with starts");
        const RP = Object.assign({}, PP);
        Object.keys(PP).forEach((JP => {
          delete PP[JP]
        })), PP.keywords = RP.keywords, PP.Yg = yP(RP.beforeMatch, gP(RP.Yg)), PP.starts = {
          relevance: 0,
          contains: [Object.assign(RP, {
            endsParent: !0
          })]
        }, PP.relevance = 0, delete RP.beforeMatch
      },
      UP = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function tP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const AP = Object.create(null);
      return "string" === typeof PP ? fP(RP, PP.split(" ")) : Array.isArray(PP) ? fP(RP, PP) : Object.keys(PP).forEach((function(RP) {
        Object.assign(AP, tP(PP[RP], JP, RP))
      })), AP;

      function fP(PP, RP) {
        JP && (RP = RP.map((PP => PP.toLowerCase()))), RP.forEach((function(JP) {
          const RP = JP.split("|");
          AP[RP[0]] = [PP, bP(RP[0], RP[1])]
        }))
      }
    }

    function bP(PP, JP) {
      return JP ? Number(JP) : function(PP) {
        return UP.includes(PP.toLowerCase())
      }(PP) ? 0 : 1
    }
    const VP = {},
      EP = PP => {
        console.error(PP)
      },
      uP = function(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        console.log(`WARN: ${PP}`, ...RP)
      },
      PJ = (PP, JP) => {
        VP[`${PP}/${JP}`] || (console.log(`Deprecated as of ${PP}. ${JP}`), VP[`${PP}/${JP}`] = !0)
      },
      JJ = new Error;

    function RJ(PP, JP, RP) {
      let {
        key: AP
      } = RP, fP = 0;
      const sP = PP[AP],
        SP = {},
        GP = {};
      for (let lP = 1; lP <= JP.length; lP++) GP[lP + fP] = sP[lP], SP[lP + fP] = !0, fP += pP(JP[lP - 1]);
      PP[AP] = GP, PP[AP]._emit = SP, PP[AP]._multi = !0
    }

    function AJ(PP) {
      ! function(PP) {
        PP.scope && "object" === typeof PP.scope && null !== PP.scope && (PP.beginScope = PP.scope, delete PP.scope)
      }(PP), "string" === typeof PP.beginScope && (PP.beginScope = {
          _wrap: PP.beginScope
        }), "string" === typeof PP.endScope && (PP.endScope = {
          _wrap: PP.endScope
        }),
        function(PP) {
          if (Array.isArray(PP.Yg)) {
            if (PP.skip || PP.excludeBegin || PP.returnBegin) throw EP("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), JJ;
            if ("object" !== typeof PP.beginScope || null === PP.beginScope) throw EP("beginScope must be object"), JJ;
            RJ(PP, PP.Yg, {
              key: "beginScope"
            }), PP.Yg = LP(PP.Yg, {
              joinWith: ""
            })
          }
        }(PP),
        function(PP) {
          if (Array.isArray(PP.end)) {
            if (PP.skip || PP.excludeEnd || PP.returnEnd) throw EP("skip, excludeEnd, returnEnd not compatible with endScope: {}"), JJ;
            if ("object" !== typeof PP.endScope || null === PP.endScope) throw EP("endScope must be object"), JJ;
            RJ(PP, PP.end, {
              key: "endScope"
            }), PP.end = LP(PP.end, {
              joinWith: ""
            })
          }
        }(PP)
    }

    function fJ(PP) {
      function JP(JP, RP) {
        return new RegExp(IP(JP), "m" + (PP.case_insensitive ? "i" : "") + (PP.unicodeRegex ? "u" : "") + (RP ? "g" : ""))
      }
      class RP {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(PP, JP) {
          JP.position = this.position++, this.matchIndexes[this.matchAt] = JP, this.regexes.push([JP, PP]), this.matchAt += pP(PP) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const PP = this.regexes.map((PP => PP[1]));
          this.matcherRe = JP(LP(PP, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(PP) {
          this.matcherRe.lastIndex = this.lastIndex;
          const JP = this.matcherRe.exec(PP);
          if (!JP) return null;
          const RP = JP.findIndex(((PP, JP) => JP > 0 && void 0 !== PP)),
            AP = this.matchIndexes[RP];
          return JP.splice(0, RP), Object.assign(JP, AP)
        }
      }
      class AP {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(PP) {
          if (this.multiRegexes[PP]) return this.multiRegexes[PP];
          const JP = new RP;
          return this.rules.slice(PP).forEach((PP => {
            let [RP, AP] = PP;
            return JP.addRule(RP, AP)
          })), JP.compile(), this.multiRegexes[PP] = JP, JP
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(PP, JP) {
          this.rules.push([PP, JP]), "Yg" === JP.type && this.count++
        }
        exec(PP) {
          const JP = this.getMatcher(this.regexIndex);
          JP.lastIndex = this.lastIndex;
          let RP = JP.exec(PP);
          if (this.resumingScanAtSamePosition())
            if (RP && RP.index === this.lastIndex);
            else {
              const JP = this.getMatcher(0);
              JP.lastIndex = this.lastIndex + 1, RP = JP.exec(PP)
            } return RP && (this.regexIndex += RP.position + 1, this.regexIndex === this.count && this.considerAll()), RP
        }
      }
      if (PP.compilerExtensions || (PP.compilerExtensions = []), PP.contains && PP.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return PP.classNameAliases = fP(PP.classNameAliases || {}),
        function RP(sP, SP) {
          const GP = sP;
          if (sP.isCompiled) return GP;
          [dP, QP, AJ, MP].forEach((PP => PP(sP, SP))), PP.compilerExtensions.forEach((PP => PP(sP, SP))), sP.__beforeBegin = null, [KP, BP, CP].forEach((PP => PP(sP, SP))), sP.isCompiled = !0;
          let lP = null;
          return "object" === typeof sP.keywords && sP.keywords.$pattern && (sP.keywords = Object.assign({}, sP.keywords), lP = sP.keywords.$pattern, delete sP.keywords.$pattern), lP = lP || /\w+/, sP.keywords && (sP.keywords = tP(sP.keywords, PP.case_insensitive)), GP.keywordPatternRe = JP(lP, !0), SP && (sP.Yg || (sP.Yg = /\B|\b/), GP.beginRe = JP(GP.Yg), sP.end || sP.endsWithParent || (sP.end = /\B|\b/), sP.end && (GP.endRe = JP(GP.end)), GP.terminatorEnd = IP(GP.end) || "", sP.endsWithParent && SP.terminatorEnd && (GP.terminatorEnd += (sP.end ? "|" : "") + SP.terminatorEnd)), sP.illegal && (GP.illegalRe = JP(sP.illegal)), sP.contains || (sP.contains = []), sP.contains = [].concat(...sP.contains.map((function(PP) {
            return function(PP) {
              PP.variants && !PP.cachedVariants && (PP.cachedVariants = PP.variants.map((function(JP) {
                return fP(PP, {
                  variants: null
                }, JP)
              })));
              if (PP.cachedVariants) return PP.cachedVariants;
              if (sJ(PP)) return fP(PP, {
                starts: PP.starts ? fP(PP.starts) : null
              });
              if (Object.isFrozen(PP)) return fP(PP);
              return PP
            }("self" === PP ? sP : PP)
          }))), sP.contains.forEach((function(PP) {
            RP(PP, GP)
          })), sP.starts && RP(sP.starts, SP), GP.matcher = function(PP) {
            const JP = new AP;
            return PP.contains.forEach((PP => JP.addRule(PP.Yg, {
              rule: PP,
              type: "Yg"
            }))), PP.terminatorEnd && JP.addRule(PP.terminatorEnd, {
              type: "end"
            }), PP.illegal && JP.addRule(PP.illegal, {
              type: "illegal"
            }), JP
          }(GP), GP
        }(PP)
    }

    function sJ(PP) {
      return !!PP && (PP.endsWithParent || sJ(PP.starts))
    }
    class SJ extends Error {
      constructor(PP, JP) {
        super(PP), this.name = "HTMLInjectionError", this.html = JP
      }
    }
    const GJ = AP,
      lJ = fP,
      wJ = Symbol("nomatch"),
      IJ = function(PP) {
        const AP = Object.create(null),
          fP = Object.create(null),
          sP = [];
        let SP = !0;
        const GP = "Could not find the language '{}', did you forget to load/include a language module?",
          lP = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let IP = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: wP
        };

        function pP(PP) {
          return IP.noHighlightRe.test(PP)
        }

        function xP(PP, JP, RP) {
          let AP = "",
            fP = "";
          "object" === typeof JP ? (AP = PP, RP = JP.ignoreIllegals, fP = JP.language) : (PJ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), PJ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), fP = PP, AP = JP), void 0 === RP && (RP = !0);
          const sP = {
            code: AP,
            language: fP
          };
          YP("before:highlight", sP);
          const SP = sP.result ? sP.result : LP(sP.language, sP.code, RP);
          return SP.code = sP.code, YP("after:highlight", SP), SP
        }

        function LP(PP, JP, fP, sP) {
          const lP = Object.create(null);

          function wP() {
            if (!YP.keywords) return void WP.addText(mP);
            let PP = 0;
            YP.keywordPatternRe.lastIndex = 0;
            let JP = YP.keywordPatternRe.exec(mP),
              RP = "";
            for (; JP;) {
              RP += mP.substring(PP, JP.index);
              const fP = DP.case_insensitive ? JP[0].toLowerCase() : JP[0],
                sP = (AP = fP, YP.keywords[AP]);
              if (sP) {
                const [PP, AP] = sP;
                if (WP.addText(RP), RP = "", lP[fP] = (lP[fP] || 0) + 1, lP[fP] <= 7 && (OP += AP), PP.startsWith("_")) RP += JP[0];
                else {
                  const RP = DP.classNameAliases[PP] || PP;
                  jP(JP[0], RP)
                }
              } else RP += JP[0];
              PP = YP.keywordPatternRe.lastIndex, JP = YP.keywordPatternRe.exec(mP)
            }
            var AP;
            RP += mP.substring(PP), WP.addText(RP)
          }

          function gP() {
            null != YP.subLanguage ? function() {
              if ("" === mP) return;
              let PP = null;
              if ("string" === typeof YP.subLanguage) {
                if (!AP[YP.subLanguage]) return void WP.addText(mP);
                PP = LP(YP.subLanguage, mP, !0, iP[YP.subLanguage]), iP[YP.subLanguage] = PP._top
              } else PP = HP(mP, YP.subLanguage.length ? YP.subLanguage : null);
              YP.relevance > 0 && (OP += PP.relevance), WP.__addSublanguage(PP._emitter, PP.language)
            }() : wP(), mP = ""
          }

          function jP(PP, JP) {
            "" !== PP && (WP.startScope(JP), WP.addText(PP), WP.endScope())
          }

          function vP(PP, JP) {
            let RP = 1;
            const AP = JP.length - 1;
            for (; RP <= AP;) {
              if (!PP._emit[RP]) {
                RP++;
                continue
              }
              const AP = DP.classNameAliases[PP[RP]] || PP[RP],
                fP = JP[RP];
              AP ? jP(fP, AP) : (mP = fP, wP(), mP = ""), RP++
            }
          }

          function yP(PP, JP) {
            return PP.scope && "string" === typeof PP.scope && WP.openNode(DP.classNameAliases[PP.scope] || PP.scope), PP.beginScope && (PP.beginScope._wrap ? (jP(mP, DP.classNameAliases[PP.beginScope._wrap] || PP.beginScope._wrap), mP = "") : PP.beginScope._multi && (vP(PP.beginScope, JP), mP = "")), YP = Object.create(PP, {
              parent: {
                value: YP
              }
            }), YP
          }

          function zP(PP, JP, AP) {
            let fP = function(PP, JP) {
              const RP = PP && PP.exec(JP);
              return RP && 0 === RP.index
            }(PP.endRe, AP);
            if (fP) {
              if (PP["on:end"]) {
                const AP = new RP(PP);
                PP["on:end"](JP, AP), AP.isMatchIgnored && (fP = !1)
              }
              if (fP) {
                for (; PP.endsParent && PP.parent;) PP = PP.parent;
                return PP
              }
            }
            if (PP.endsWithParent) return zP(PP.parent, JP, AP)
          }

          function pP(PP) {
            return 0 === YP.matcher.regexIndex ? (mP += PP[0], 1) : (oP = !0, 0)
          }

          function xP(PP) {
            const RP = PP[0],
              AP = JP.substring(PP.index),
              fP = zP(YP, PP, AP);
            if (!fP) return wJ;
            const sP = YP;
            YP.endScope && YP.endScope._wrap ? (gP(), jP(RP, YP.endScope._wrap)) : YP.endScope && YP.endScope._multi ? (gP(), vP(YP.endScope, PP)) : sP.skip ? mP += RP : (sP.returnEnd || sP.excludeEnd || (mP += RP), gP(), sP.excludeEnd && (mP = RP));
            do {
              YP.scope && WP.closeNode(), YP.skip || YP.subLanguage || (OP += YP.relevance), YP = YP.parent
            } while (YP !== fP.parent);
            return fP.starts && yP(fP.starts, PP), sP.returnEnd ? 0 : RP.length
          }
          let ZP = {};

          function nP(AP, sP) {
            const GP = sP && sP[0];
            if (mP += AP, null == GP) return gP(), 0;
            if ("Yg" === ZP.type && "end" === sP.type && ZP.index === sP.index && "" === GP) {
              if (mP += JP.slice(sP.index, sP.index + 1), !SP) {
                const JP = new Error(`0 width match regex (${PP})`);
                throw JP.languageName = PP, JP.badRule = ZP.rule, JP
              }
              return 1
            }
            if (ZP = sP, "Yg" === sP.type) return function(PP) {
              const JP = PP[0],
                AP = PP.rule,
                fP = new RP(AP),
                sP = [AP.__beforeBegin, AP["on:begin"]];
              for (const RP of sP)
                if (RP && (RP(PP, fP), fP.isMatchIgnored)) return pP(JP);
              return AP.skip ? mP += JP : (AP.excludeBegin && (mP += JP), gP(), AP.returnBegin || AP.excludeBegin || (mP = JP)), yP(AP, PP), AP.returnBegin ? 0 : JP.length
            }(sP);
            if ("illegal" === sP.type && !fP) {
              const PP = new Error('Illegal lexeme "' + GP + '" for mode "' + (YP.scope || "<unnamed>") + '"');
              throw PP.mode = YP, PP
            }
            if ("end" === sP.type) {
              const PP = xP(sP);
              if (PP !== wJ) return PP
            }
            if ("illegal" === sP.type && "" === GP) return mP += "\n", 1;
            if (XP > 1e5 && XP > 3 * sP.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return mP += GP, GP.length
          }
          const DP = TP(PP);
          if (!DP) throw EP(GP.replace("{}", PP)), new Error('Unknown language: "' + PP + '"');
          const hP = fJ(DP);
          let aP = "",
            YP = sP || hP;
          const iP = {},
            WP = new IP.__emitter(IP);
          ! function() {
            const PP = [];
            for (let JP = YP; JP !== DP; JP = JP.parent) JP.scope && PP.unshift(JP.scope);
            PP.forEach((PP => WP.openNode(PP)))
          }();
          let mP = "",
            OP = 0,
            rP = 0,
            XP = 0,
            oP = !1;
          try {
            if (DP.__emitTokens) DP.__emitTokens(JP, WP);
            else {
              for (YP.matcher.considerAll();;) {
                XP++, oP ? oP = !1 : YP.matcher.considerAll(), YP.matcher.lastIndex = rP;
                const PP = YP.matcher.exec(JP);
                if (!PP) break;
                const RP = nP(JP.substring(rP, PP.index), PP);
                rP = PP.index + RP
              }
              nP(JP.substring(rP))
            }
            return WP.finalize(), aP = WP.toHTML(), {
              language: PP,
              value: aP,
              relevance: OP,
              illegal: !1,
              _emitter: WP,
              _top: YP
            }
          } catch (NP) {
            if (NP.message && NP.message.includes("Illegal")) return {
              language: PP,
              value: GJ(JP),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: NP.message,
                index: rP,
                context: JP.slice(rP - 100, rP + 100),
                mode: NP.mode,
                resultSoFar: aP
              },
              _emitter: WP
            };
            if (SP) return {
              language: PP,
              value: GJ(JP),
              illegal: !1,
              relevance: 0,
              errorRaised: NP,
              _emitter: WP,
              _top: YP
            };
            throw NP
          }
        }

        function HP(PP, JP) {
          JP = JP || IP.languages || Object.keys(AP);
          const RP = function(PP) {
              const JP = {
                value: GJ(PP),
                illegal: !1,
                relevance: 0,
                _top: lP,
                _emitter: new IP.__emitter(IP)
              };
              return JP._emitter.addText(PP), JP
            }(PP),
            fP = JP.filter(TP).filter(aP).map((JP => LP(JP, PP, !1)));
          fP.unshift(RP);
          const sP = fP.sort(((PP, JP) => {
              if (PP.relevance !== JP.relevance) return JP.relevance - PP.relevance;
              if (PP.language && JP.language) {
                if (TP(PP.language).supersetOf === JP.language) return 1;
                if (TP(JP.language).supersetOf === PP.language) return -1
              }
              return 0
            })),
            [SP, GP] = sP,
            wP = SP;
          return wP.secondBest = GP, wP
        }

        function ZP(PP) {
          let JP = null;
          const RP = function(PP) {
            let JP = PP.className + " ";
            JP += PP.parentNode ? PP.parentNode.className : "";
            const RP = IP.languageDetectRe.exec(JP);
            if (RP) {
              const JP = TP(RP[1]);
              return JP || (uP(GP.replace("{}", RP[1])), uP("Falling back to no-highlight mode for this block.", PP)), JP ? RP[1] : "no-highlight"
            }
            return JP.split(/\s+/).find((PP => pP(PP) || TP(PP)))
          }(PP);
          if (pP(RP)) return;
          if (YP("before:highlightElement", {
              el: PP,
              language: RP
            }), PP.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", PP);
          if (PP.children.length > 0 && (IP.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(PP)), IP.throwUnescapedHTML)) {
            throw new SJ("One of your code blocks includes unescaped HTML.", PP.innerHTML)
          }
          JP = PP;
          const AP = JP.textContent,
            sP = RP ? xP(AP, {
              language: RP,
              ignoreIllegals: !0
            }) : HP(AP);
          PP.innerHTML = sP.value, PP.dataset.highlighted = "yes",
            function(PP, JP, RP) {
              const AP = JP && fP[JP] || RP;
              PP.classList.add("hljs"), PP.classList.add(`language-${AP}`)
            }(PP, RP, sP.language), PP.result = {
              language: sP.language,
              re: sP.relevance,
              relevance: sP.relevance
            }, sP.secondBest && (PP.secondBest = {
              language: sP.secondBest.language,
              relevance: sP.secondBest.relevance
            }), YP("after:highlightElement", {
              el: PP,
              result: sP,
              text: AP
            })
        }
        let nP = !1;

        function DP() {
          if ("loading" === document.readyState) return nP || window.addEventListener("DOMContentLoaded", (function() {
            DP()
          }), !1), void(nP = !0);
          document.querySelectorAll(IP.cssSelector).forEach(ZP)
        }

        function TP(PP) {
          return PP = (PP || "").toLowerCase(), AP[PP] || AP[fP[PP]]
        }

        function hP(PP, JP) {
          let {
            languageName: RP
          } = JP;
          "string" === typeof PP && (PP = [PP]), PP.forEach((PP => {
            fP[PP.toLowerCase()] = RP
          }))
        }

        function aP(PP) {
          const JP = TP(PP);
          return JP && !JP.disableAutodetect
        }

        function YP(PP, JP) {
          const RP = PP;
          sP.forEach((function(PP) {
            PP[RP] && PP[RP](JP)
          }))
        }
        Object.assign(PP, {
          highlight: xP,
          highlightAuto: HP,
          highlightAll: DP,
          highlightElement: ZP,
          highlightBlock: function(PP) {
            return PJ("10.7.0", "highlightBlock will be removed entirely in v12.0"), PJ("10.7.0", "Please use highlightElement now."), ZP(PP)
          },
          configure: function(PP) {
            IP = lJ(IP, PP)
          },
          initHighlighting: () => {
            DP(), PJ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            DP(), PJ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(JP, RP) {
            let fP = null;
            try {
              fP = RP(PP)
            } catch (sP) {
              if (EP("Language definition for '{}' could not be registered.".replace("{}", JP)), !SP) throw sP;
              EP(sP), fP = lP
            }
            fP.name || (fP.name = JP), AP[JP] = fP, fP.rawDefinition = RP.bind(null, PP), fP.aliases && hP(fP.aliases, {
              languageName: JP
            })
          },
          unregisterLanguage: function(PP) {
            delete AP[PP];
            for (const JP of Object.keys(fP)) fP[JP] === PP && delete fP[JP]
          },
          listLanguages: function() {
            return Object.keys(AP)
          },
          getLanguage: TP,
          registerAliases: hP,
          autoDetection: aP,
          inherit: lJ,
          addPlugin: function(PP) {
            ! function(PP) {
              PP["before:highlightBlock"] && !PP["before:highlightElement"] && (PP["before:highlightElement"] = JP => {
                PP["before:highlightBlock"](Object.assign({
                  block: JP.el
                }, JP))
              }), PP["after:highlightBlock"] && !PP["after:highlightElement"] && (PP["after:highlightElement"] = JP => {
                PP["after:highlightBlock"](Object.assign({
                  block: JP.el
                }, JP))
              })
            }(PP), sP.push(PP)
          },
          removePlugin: function(PP) {
            const JP = sP.indexOf(PP); - 1 !== JP && sP.splice(JP, 1)
          }
        }), PP.debugMode = function() {
          SP = !1
        }, PP.safeMode = function() {
          SP = !0
        }, PP.versionString = "11.11.1", PP.regex = {
          concat: yP,
          lookahead: gP,
          either: zP,
          optional: vP,
          anyNumberOfTimes: jP
        };
        for (const RP in qP) "object" === typeof qP[RP] && JP(qP[RP]);
        return Object.assign(PP, qP), PP
      },
      gJ = IJ({});
    gJ.newInstance = () => IJ({}), PP.exports = gJ, gJ.HighlightJS = gJ, gJ.default = gJ
  },
  6768: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = RP(6770)
  },
  6777: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP
    });
    const AP = "[A-Za-z$_][0-9A-Za-z$_]*",
      fP = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      sP = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      SP = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      GP = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      lP = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      wP = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      IP = [].concat(lP, SP, GP);

    function gP(PP) {
      const JP = PP.regex,
        RP = AP,
        gP = "<>",
        jP = "</>",
        vP = {
          Yg: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (PP, JP) => {
            const RP = PP[0].length + PP.index,
              AP = PP.input[RP];
            if ("<" === AP || "," === AP) return void JP.ignoreMatch();
            let fP;
            ">" === AP && (((PP, JP) => {
              let {
                after: RP
              } = JP;
              const AP = "</" + PP[0].slice(1);
              return -1 !== PP.input.indexOf(AP, RP)
            })(PP, {
              after: RP
            }) || JP.ignoreMatch());
            const sP = PP.input.substring(RP);
            ((fP = sP.match(/^\s*=/)) || (fP = sP.match(/^\s+extends\s+/)) && 0 === fP.index) && JP.ignoreMatch()
          }
        },
        yP = {
          $pattern: AP,
          keyword: fP,
          literal: sP,
          built_in: IP,
          "variable.language": wP
        },
        zP = "[0-9](_?[0-9])*",
        pP = `\\.(${zP})`,
        xP = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        LP = {
          className: "number",
          variants: [{
            Yg: `(\\b(${xP})((${pP})|\\.)?|(${pP}))[eE][+-]?(${zP})\\b`
          }, {
            Yg: `\\b(${xP})\\b((${pP})\\b|\\.)?|(${pP})\\b`
          }, {
            Yg: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Yg: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Yg: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Yg: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Yg: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        HP = {
          className: "subst",
          Yg: "\\$\\{",
          end: "\\}",
          keywords: yP,
          contains: []
        },
        ZP = {
          Yg: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "xml"
          }
        },
        nP = {
          Yg: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "css"
          }
        },
        DP = {
          Yg: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "graphql"
          }
        },
        TP = {
          className: "string",
          Yg: "`",
          end: "`",
          contains: [PP.BACKSLASH_ESCAPE, HP]
        },
        hP = {
          className: "comment",
          variants: [PP.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Yg: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Yg: "@[A-Za-z]+"
              }, {
                className: "type",
                Yg: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Yg: RP + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Yg: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), PP.C_BLOCK_COMMENT_MODE, PP.C_LINE_COMMENT_MODE]
        },
        aP = [PP.APOS_STRING_MODE, PP.QUOTE_STRING_MODE, ZP, nP, DP, TP, {
          match: /\$\d+/
        }, LP];
      HP.contains = aP.concat({
        Yg: /\{/,
        end: /\}/,
        keywords: yP,
        contains: ["self"].concat(aP)
      });
      const YP = [].concat(hP, HP.contains),
        iP = YP.concat([{
          Yg: /(\s*)\(/,
          end: /\)/,
          keywords: yP,
          contains: ["self"].concat(YP)
        }]),
        WP = {
          className: "params",
          Yg: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: yP,
          contains: iP
        },
        mP = {
          variants: [{
            match: [/class/, /\s+/, RP, /\s+/, /extends/, /\s+/, JP.concat(RP, "(", JP.concat(/\./, RP), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, RP],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        OP = {
          relevance: 0,
          match: JP.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...SP, ...GP]
          }
        },
        rP = {
          variants: [{
            match: [/function/, /\s+/, RP, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [WP],
          illegal: /%/
        };
      const XP = {
        match: JP.concat(/\b/, (oP = [...lP, "super", "import"].map((PP => `${PP}\\s*\\(`)), JP.concat("(?!", oP.join("|"), ")")), RP, JP.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var oP;
      const NP = {
          Yg: JP.concat(/\./, JP.lookahead(JP.concat(RP, /(?![0-9A-Za-z$_(])/))),
          end: RP,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        cP = {
          match: [/get|set/, /\s+/, RP, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Yg: /\(\)/
          }, WP]
        },
        FP = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + PP.UNDERSCORE_IDENT_RE + ")\\s*=>",
        kP = {
          match: [/const|var|let/, /\s+/, RP, /\s*/, /=\s*/, /(async\s*)?/, JP.lookahead(FP)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [WP]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: yP,
        exports: {
          PARAMS_CONTAINS: iP,
          CLASS_REFERENCE: OP
        },
        illegal: /#(?![$_A-z])/,
        contains: [PP.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Yg: /^\s*['"]use (strict|asm)['"]/
        }, PP.APOS_STRING_MODE, PP.QUOTE_STRING_MODE, ZP, nP, DP, TP, hP, {
          match: /\$\d+/
        }, LP, OP, {
          scope: "attr",
          match: RP + JP.lookahead(":"),
          relevance: 0
        }, kP, {
          Yg: "(" + PP.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [hP, PP.REGEXP_MODE, {
            className: "function",
            Yg: FP,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Yg: PP.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Yg: /\(\s*\)/,
                skip: !0
              }, {
                Yg: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: yP,
                contains: iP
              }]
            }]
          }, {
            Yg: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Yg: gP,
              end: jP
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Yg: vP.Yg,
              "on:begin": vP.isTrulyOpeningTag,
              end: vP.end
            }],
            subLanguage: "xml",
            contains: [{
              Yg: vP.Yg,
              end: vP.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rP, {
          beginKeywords: "while if switch catch for"
        }, {
          Yg: "\\b(?!function)" + PP.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [WP, PP.inherit(PP.TITLE_MODE, {
            Yg: RP,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NP, {
          match: "\\$" + RP,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [WP]
        }, XP, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mP, cP, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6785: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => jP
    });
    const AP = "[A-Za-z$_][0-9A-Za-z$_]*",
      fP = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      sP = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      SP = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      GP = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      lP = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      wP = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      IP = [].concat(lP, SP, GP);

    function gP(PP) {
      const JP = PP.regex,
        RP = AP,
        gP = "<>",
        jP = "</>",
        vP = {
          Yg: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (PP, JP) => {
            const RP = PP[0].length + PP.index,
              AP = PP.input[RP];
            if ("<" === AP || "," === AP) return void JP.ignoreMatch();
            let fP;
            ">" === AP && (((PP, JP) => {
              let {
                after: RP
              } = JP;
              const AP = "</" + PP[0].slice(1);
              return -1 !== PP.input.indexOf(AP, RP)
            })(PP, {
              after: RP
            }) || JP.ignoreMatch());
            const sP = PP.input.substring(RP);
            ((fP = sP.match(/^\s*=/)) || (fP = sP.match(/^\s+extends\s+/)) && 0 === fP.index) && JP.ignoreMatch()
          }
        },
        yP = {
          $pattern: AP,
          keyword: fP,
          literal: sP,
          built_in: IP,
          "variable.language": wP
        },
        zP = "[0-9](_?[0-9])*",
        pP = `\\.(${zP})`,
        xP = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        LP = {
          className: "number",
          variants: [{
            Yg: `(\\b(${xP})((${pP})|\\.)?|(${pP}))[eE][+-]?(${zP})\\b`
          }, {
            Yg: `\\b(${xP})\\b((${pP})\\b|\\.)?|(${pP})\\b`
          }, {
            Yg: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Yg: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Yg: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Yg: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Yg: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        HP = {
          className: "subst",
          Yg: "\\$\\{",
          end: "\\}",
          keywords: yP,
          contains: []
        },
        ZP = {
          Yg: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "xml"
          }
        },
        nP = {
          Yg: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "css"
          }
        },
        DP = {
          Yg: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [PP.BACKSLASH_ESCAPE, HP],
            subLanguage: "graphql"
          }
        },
        TP = {
          className: "string",
          Yg: "`",
          end: "`",
          contains: [PP.BACKSLASH_ESCAPE, HP]
        },
        hP = {
          className: "comment",
          variants: [PP.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Yg: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Yg: "@[A-Za-z]+"
              }, {
                className: "type",
                Yg: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Yg: RP + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Yg: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), PP.C_BLOCK_COMMENT_MODE, PP.C_LINE_COMMENT_MODE]
        },
        aP = [PP.APOS_STRING_MODE, PP.QUOTE_STRING_MODE, ZP, nP, DP, TP, {
          match: /\$\d+/
        }, LP];
      HP.contains = aP.concat({
        Yg: /\{/,
        end: /\}/,
        keywords: yP,
        contains: ["self"].concat(aP)
      });
      const YP = [].concat(hP, HP.contains),
        iP = YP.concat([{
          Yg: /(\s*)\(/,
          end: /\)/,
          keywords: yP,
          contains: ["self"].concat(YP)
        }]),
        WP = {
          className: "params",
          Yg: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: yP,
          contains: iP
        },
        mP = {
          variants: [{
            match: [/class/, /\s+/, RP, /\s+/, /extends/, /\s+/, JP.concat(RP, "(", JP.concat(/\./, RP), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, RP],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        OP = {
          relevance: 0,
          match: JP.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...SP, ...GP]
          }
        },
        rP = {
          variants: [{
            match: [/function/, /\s+/, RP, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [WP],
          illegal: /%/
        };
      const XP = {
        match: JP.concat(/\b/, (oP = [...lP, "super", "import"].map((PP => `${PP}\\s*\\(`)), JP.concat("(?!", oP.join("|"), ")")), RP, JP.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var oP;
      const NP = {
          Yg: JP.concat(/\./, JP.lookahead(JP.concat(RP, /(?![0-9A-Za-z$_(])/))),
          end: RP,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        cP = {
          match: [/get|set/, /\s+/, RP, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Yg: /\(\)/
          }, WP]
        },
        FP = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + PP.UNDERSCORE_IDENT_RE + ")\\s*=>",
        kP = {
          match: [/const|var|let/, /\s+/, RP, /\s*/, /=\s*/, /(async\s*)?/, JP.lookahead(FP)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [WP]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: yP,
        exports: {
          PARAMS_CONTAINS: iP,
          CLASS_REFERENCE: OP
        },
        illegal: /#(?![$_A-z])/,
        contains: [PP.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Yg: /^\s*['"]use (strict|asm)['"]/
        }, PP.APOS_STRING_MODE, PP.QUOTE_STRING_MODE, ZP, nP, DP, TP, hP, {
          match: /\$\d+/
        }, LP, OP, {
          scope: "attr",
          match: RP + JP.lookahead(":"),
          relevance: 0
        }, kP, {
          Yg: "(" + PP.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [hP, PP.REGEXP_MODE, {
            className: "function",
            Yg: FP,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Yg: PP.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Yg: /\(\s*\)/,
                skip: !0
              }, {
                Yg: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: yP,
                contains: iP
              }]
            }]
          }, {
            Yg: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Yg: gP,
              end: jP
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Yg: vP.Yg,
              "on:begin": vP.isTrulyOpeningTag,
              end: vP.end
            }],
            subLanguage: "xml",
            contains: [{
              Yg: vP.Yg,
              end: vP.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rP, {
          beginKeywords: "while if switch catch for"
        }, {
          Yg: "\\b(?!function)" + PP.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [WP, PP.inherit(PP.TITLE_MODE, {
            Yg: RP,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NP, {
          match: "\\$" + RP,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [WP]
        }, XP, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mP, cP, {
          match: /\$[(.]/
        }]
      }
    }

    function jP(PP) {
      const JP = PP.regex,
        RP = gP(PP),
        SP = AP,
        GP = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        lP = {
          Yg: [/namespace/, /\s+/, PP.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        jP = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: GP
          },
          contains: [RP.exports.CLASS_REFERENCE]
        },
        vP = {
          $pattern: AP,
          keyword: fP.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: sP,
          built_in: IP.concat(GP),
          "variable.language": wP
        },
        yP = {
          className: "meta",
          Yg: "@" + SP
        },
        zP = (PP, JP, RP) => {
          const AP = PP.contains.findIndex((PP => PP.label === JP));
          if (-1 === AP) throw new Error("can not find mode to replace");
          PP.contains.splice(AP, 1, RP)
        };
      Object.assign(RP.keywords, vP), RP.exports.PARAMS_CONTAINS.push(yP);
      const pP = RP.contains.find((PP => "attr" === PP.scope)),
        xP = Object.assign({}, pP, {
          match: JP.concat(SP, JP.lookahead(/\s*\?:/))
        });
      RP.exports.PARAMS_CONTAINS.push([RP.exports.CLASS_REFERENCE, pP, xP]), RP.contains = RP.contains.concat([yP, lP, jP, xP]), zP(RP, "shebang", PP.SHEBANG()), zP(RP, "use_strict", {
        className: "meta",
        relevance: 10,
        Yg: /^\s*['"]use strict['"]/
      });
      return RP.contains.find((PP => "func.def" === PP.label)).relevance = 0, Object.assign(RP, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), RP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);