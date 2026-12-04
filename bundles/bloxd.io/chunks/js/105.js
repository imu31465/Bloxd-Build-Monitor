export const id = 105;
export const ids = [105];
export const modules = {
  6436: FF => {
    function cF(FF) {
      return FF instanceof Map ? FF.clear = FF.delete = FF.set = function() {
        throw new Error("map is read-only")
      } : FF instanceof Set && (FF.add = FF.clear = FF.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(FF), Object.getOwnPropertyNames(FF).forEach((IF => {
        const KF = FF[IF],
          sF = typeof KF;
        "object" !== sF && "function" !== sF || Object.isFrozen(KF) || cF(KF)
      })), FF
    }
    class IF {
      constructor(FF) {
        void 0 === FF.data && (FF.data = {}), this.data = FF.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function KF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function sF(FF) {
      const cF = Object.create(null);
      for (const AF in FF) cF[AF] = FF[AF];
      for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
      return KF.forEach((function(FF) {
        for (const IF in FF) cF[IF] = FF[IF]
      })), cF
    }
    const AF = FF => !!FF.scope;
    class uF {
      constructor(FF, cF) {
        this.buffer = "", this.classPrefix = cF.classPrefix, FF.walk(this)
      }
      addText(FF) {
        this.buffer += KF(FF)
      }
      openNode(FF) {
        if (!AF(FF)) return;
        const cF = ((FF, cF) => {
          let {
            prefix: IF
          } = cF;
          if (FF.startsWith("language:")) return FF.replace("language:", "language-");
          if (FF.includes(".")) {
            const cF = FF.split(".");
            return [`${IF}${cF.shift()}`, ...cF.map(((FF, cF) => `${FF}${"_".repeat(cF+1)}`))].join(" ")
          }
          return `${IF}${FF}`
        })(FF.scope, {
          prefix: this.classPrefix
        });
        this.span(cF)
      }
      closeNode(FF) {
        AF(FF) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(FF) {
        this.buffer += `<span class="${FF}">`
      }
    }
    const iF = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const cF = {
        children: []
      };
      return Object.assign(cF, FF), cF
    };
    class bF {
      constructor() {
        this.JV = iF(), this.stack = [this.JV]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.JV
      }
      add(FF) {
        this.top.children.push(FF)
      }
      openNode(FF) {
        const cF = iF({
          scope: FF
        });
        this.add(cF), this.stack.push(cF)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.JV, null, 4)
      }
      walk(FF) {
        return this.constructor._walk(FF, this.JV)
      }
      static _walk(FF, cF) {
        return "string" === typeof cF ? FF.addText(cF) : cF.children && (FF.openNode(cF), cF.children.forEach((cF => this._walk(FF, cF))), FF.closeNode(cF)), FF
      }
      static _collapse(FF) {
        "string" !== typeof FF && FF.children && (FF.children.every((FF => "string" === typeof FF)) ? FF.children = [FF.children.join("")] : FF.children.forEach((FF => {
          bF._collapse(FF)
        })))
      }
    }
    class oF extends bF {
      constructor(FF) {
        super(), this.options = FF
      }
      addText(FF) {
        "" !== FF && this.add(FF)
      }
      startScope(FF) {
        this.openNode(FF)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(FF, cF) {
        const IF = FF.root;
        cF && (IF.scope = `language:${cF}`), this.add(IF)
      }
      toHTML() {
        return new uF(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function rF(FF) {
      return FF ? "string" === typeof FF ? FF : FF.source : null
    }

    function GF(FF) {
      return YF("(?=", FF, ")")
    }

    function kF(FF) {
      return YF("(?:", FF, ")*")
    }

    function QF(FF) {
      return YF("(?:", FF, ")?")
    }

    function YF() {
      for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
      return cF.map((FF => rF(FF))).join("")
    }

    function zF() {
      for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
      const KF = function(FF) {
        const cF = FF[FF.length - 1];
        return "object" === typeof cF && cF.constructor === Object ? (FF.splice(FF.length - 1, 1), cF) : {}
      }(cF);
      return "(" + (KF.capture ? "" : "?:") + cF.map((FF => rF(FF))).join("|") + ")"
    }

    function BF(FF) {
      return new RegExp(FF.toString() + "|").exec("").length - 1
    }
    const JF = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function SF(FF, cF) {
      let {
        joinWith: IF
      } = cF, KF = 0;
      return FF.map((FF => {
        KF += 1;
        const cF = KF;
        let IF = rF(FF),
          sF = "";
        for (; IF.length > 0;) {
          const FF = JF.exec(IF);
          if (!FF) {
            sF += IF;
            break
          }
          sF += IF.substring(0, FF.index), IF = IF.substring(FF.index + FF[0].length), "\\" === FF[0][0] && FF[1] ? sF += "\\" + String(Number(FF[1]) + cF) : (sF += FF[0], "(" === FF[0] && KF++)
        }
        return sF
      })).map((FF => `(${FF})`)).join(IF)
    }
    const VF = "[a-zA-Z]\\w*",
      tF = "[a-zA-Z_]\\w*",
      RF = "\\b\\d+(\\.\\d+)?",
      pF = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      fF = "\\b(0b[01]+)",
      MF = {
        TG: "\\\\[\\s\\S]",
        relevance: 0
      },
      eF = {
        scope: "string",
        TG: "'",
        end: "'",
        illegal: "\\n",
        contains: [MF]
      },
      DF = {
        scope: "string",
        TG: '"',
        end: '"',
        illegal: "\\n",
        contains: [MF]
      },
      LF = function(FF, cF) {
        const IF = sF({
          scope: "comment",
          TG: FF,
          end: cF,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        IF.contains.push({
          scope: "doctag",
          TG: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const KF = zF("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return IF.contains.push({
          TG: YF(/[ ]+/, "(", KF, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), IF
      },
      CF = LF("//", "$"),
      xF = LF("/\\*", "\\*/"),
      aF = LF("#", "$"),
      qF = {
        scope: "number",
        TG: RF,
        relevance: 0
      },
      PF = {
        scope: "number",
        TG: pF,
        relevance: 0
      },
      TF = {
        scope: "number",
        TG: fF,
        relevance: 0
      },
      dF = {
        scope: "regexp",
        TG: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [MF, {
          TG: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [MF]
        }]
      },
      XF = {
        scope: "title",
        TG: VF,
        relevance: 0
      },
      yF = {
        scope: "title",
        TG: tF,
        relevance: 0
      },
      lF = {
        TG: "\\.\\s*" + tF,
        relevance: 0
      };
    var HF = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: eF,
      BACKSLASH_ESCAPE: MF,
      BINARY_NUMBER_MODE: TF,
      BINARY_NUMBER_RE: fF,
      COMMENT: LF,
      C_BLOCK_COMMENT_MODE: xF,
      C_LINE_COMMENT_MODE: CF,
      C_NUMBER_MODE: PF,
      C_NUMBER_RE: pF,
      END_SAME_AS_BEGIN: function(FF) {
        return Object.assign(FF, {
          "on:begin": (FF, cF) => {
            cF.data._beginMatch = FF[1]
          },
          "on:end": (FF, cF) => {
            cF.data._beginMatch !== FF[1] && cF.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: aF,
      IDENT_RE: VF,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: lF,
      NUMBER_MODE: qF,
      NUMBER_RE: RF,
      PHRASAL_WORDS_MODE: {
        TG: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: DF,
      REGEXP_MODE: dF,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const cF = /^#![ ]*\//;
        return FF.binary && (FF.TG = YF(cF, /.*\b/, FF.binary, /\b.*/)), sF({
          scope: "meta",
          TG: cF,
          end: /$/,
          relevance: 0,
          "on:begin": (FF, cF) => {
            0 !== FF.index && cF.ignoreMatch()
          }
        }, FF)
      },
      TITLE_MODE: XF,
      UNDERSCORE_IDENT_RE: tF,
      UNDERSCORE_TITLE_MODE: yF
    });

    function OF(FF, cF) {
      "." === FF.input[FF.index - 1] && cF.ignoreMatch()
    }

    function UF(FF, cF) {
      void 0 !== FF.className && (FF.scope = FF.className, delete FF.className)
    }

    function hF(FF, cF) {
      cF && FF.beginKeywords && (FF.TG = "\\b(" + FF.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", FF.__beforeBegin = OF, FF.keywords = FF.keywords || FF.beginKeywords, delete FF.beginKeywords, void 0 === FF.relevance && (FF.relevance = 0))
    }

    function mF(FF, cF) {
      Array.isArray(FF.illegal) && (FF.illegal = zF(...FF.illegal))
    }

    function nF(FF, cF) {
      if (FF.match) {
        if (FF.TG || FF.end) throw new Error("begin & end are not supported with match");
        FF.TG = FF.match, delete FF.match
      }
    }

    function ZF(FF, cF) {
      void 0 === FF.relevance && (FF.relevance = 1)
    }
    const jF = (FF, cF) => {
        if (!FF.beforeMatch) return;
        if (FF.starts) throw new Error("beforeMatch cannot be used with starts");
        const IF = Object.assign({}, FF);
        Object.keys(FF).forEach((cF => {
          delete FF[cF]
        })), FF.keywords = IF.keywords, FF.TG = YF(IF.beforeMatch, GF(IF.TG)), FF.starts = {
          relevance: 0,
          contains: [Object.assign(IF, {
            endsParent: !0
          })]
        }, FF.relevance = 0, delete IF.beforeMatch
      },
      NF = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function wF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const KF = Object.create(null);
      return "string" === typeof FF ? sF(IF, FF.split(" ")) : Array.isArray(FF) ? sF(IF, FF) : Object.keys(FF).forEach((function(IF) {
        Object.assign(KF, wF(FF[IF], cF, IF))
      })), KF;

      function sF(FF, IF) {
        cF && (IF = IF.map((FF => FF.toLowerCase()))), IF.forEach((function(cF) {
          const IF = cF.split("|");
          KF[IF[0]] = [FF, EF(IF[0], IF[1])]
        }))
      }
    }

    function EF(FF, cF) {
      return cF ? Number(cF) : function(FF) {
        return NF.includes(FF.toLowerCase())
      }(FF) ? 0 : 1
    }
    const gF = {},
      WF = FF => {
        console.error(FF)
      },
      vF = function(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        console.log(`WARN: ${FF}`, ...IF)
      },
      Fc = (FF, cF) => {
        gF[`${FF}/${cF}`] || (console.log(`Deprecated as of ${FF}. ${cF}`), gF[`${FF}/${cF}`] = !0)
      },
      cc = new Error;

    function Ic(FF, cF, IF) {
      let {
        key: KF
      } = IF, sF = 0;
      const AF = FF[KF],
        uF = {},
        iF = {};
      for (let bF = 1; bF <= cF.length; bF++) iF[bF + sF] = AF[bF], uF[bF + sF] = !0, sF += BF(cF[bF - 1]);
      FF[KF] = iF, FF[KF]._emit = uF, FF[KF]._multi = !0
    }

    function Kc(FF) {
      ! function(FF) {
        FF.scope && "object" === typeof FF.scope && null !== FF.scope && (FF.beginScope = FF.scope, delete FF.scope)
      }(FF), "string" === typeof FF.beginScope && (FF.beginScope = {
          _wrap: FF.beginScope
        }), "string" === typeof FF.endScope && (FF.endScope = {
          _wrap: FF.endScope
        }),
        function(FF) {
          if (Array.isArray(FF.TG)) {
            if (FF.skip || FF.excludeBegin || FF.returnBegin) throw WF("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), cc;
            if ("object" !== typeof FF.beginScope || null === FF.beginScope) throw WF("beginScope must be object"), cc;
            Ic(FF, FF.TG, {
              key: "beginScope"
            }), FF.TG = SF(FF.TG, {
              joinWith: ""
            })
          }
        }(FF),
        function(FF) {
          if (Array.isArray(FF.end)) {
            if (FF.skip || FF.excludeEnd || FF.returnEnd) throw WF("skip, excludeEnd, returnEnd not compatible with endScope: {}"), cc;
            if ("object" !== typeof FF.endScope || null === FF.endScope) throw WF("endScope must be object"), cc;
            Ic(FF, FF.end, {
              key: "endScope"
            }), FF.end = SF(FF.end, {
              joinWith: ""
            })
          }
        }(FF)
    }

    function sc(FF) {
      function cF(cF, IF) {
        return new RegExp(rF(cF), "m" + (FF.case_insensitive ? "i" : "") + (FF.unicodeRegex ? "u" : "") + (IF ? "g" : ""))
      }
      class IF {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(FF, cF) {
          cF.position = this.position++, this.matchIndexes[this.matchAt] = cF, this.regexes.push([cF, FF]), this.matchAt += BF(FF) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const FF = this.regexes.map((FF => FF[1]));
          this.matcherRe = cF(SF(FF, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(FF) {
          this.matcherRe.lastIndex = this.lastIndex;
          const cF = this.matcherRe.exec(FF);
          if (!cF) return null;
          const IF = cF.findIndex(((FF, cF) => cF > 0 && void 0 !== FF)),
            KF = this.matchIndexes[IF];
          return cF.splice(0, IF), Object.assign(cF, KF)
        }
      }
      class KF {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(FF) {
          if (this.multiRegexes[FF]) return this.multiRegexes[FF];
          const cF = new IF;
          return this.rules.slice(FF).forEach((FF => {
            let [IF, KF] = FF;
            return cF.addRule(IF, KF)
          })), cF.compile(), this.multiRegexes[FF] = cF, cF
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(FF, cF) {
          this.rules.push([FF, cF]), "TG" === cF.type && this.count++
        }
        exec(FF) {
          const cF = this.getMatcher(this.regexIndex);
          cF.lastIndex = this.lastIndex;
          let IF = cF.exec(FF);
          if (this.resumingScanAtSamePosition())
            if (IF && IF.index === this.lastIndex);
            else {
              const cF = this.getMatcher(0);
              cF.lastIndex = this.lastIndex + 1, IF = cF.exec(FF)
            } return IF && (this.regexIndex += IF.position + 1, this.regexIndex === this.count && this.considerAll()), IF
        }
      }
      if (FF.compilerExtensions || (FF.compilerExtensions = []), FF.contains && FF.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return FF.classNameAliases = sF(FF.classNameAliases || {}),
        function IF(AF, uF) {
          const iF = AF;
          if (AF.isCompiled) return iF;
          [UF, nF, Kc, jF].forEach((FF => FF(AF, uF))), FF.compilerExtensions.forEach((FF => FF(AF, uF))), AF.__beforeBegin = null, [hF, mF, ZF].forEach((FF => FF(AF, uF))), AF.isCompiled = !0;
          let bF = null;
          return "object" === typeof AF.keywords && AF.keywords.$pattern && (AF.keywords = Object.assign({}, AF.keywords), bF = AF.keywords.$pattern, delete AF.keywords.$pattern), bF = bF || /\w+/, AF.keywords && (AF.keywords = wF(AF.keywords, FF.case_insensitive)), iF.keywordPatternRe = cF(bF, !0), uF && (AF.TG || (AF.TG = /\B|\b/), iF.beginRe = cF(iF.TG), AF.end || AF.endsWithParent || (AF.end = /\B|\b/), AF.end && (iF.endRe = cF(iF.end)), iF.terminatorEnd = rF(iF.end) || "", AF.endsWithParent && uF.terminatorEnd && (iF.terminatorEnd += (AF.end ? "|" : "") + uF.terminatorEnd)), AF.illegal && (iF.illegalRe = cF(AF.illegal)), AF.contains || (AF.contains = []), AF.contains = [].concat(...AF.contains.map((function(FF) {
            return function(FF) {
              FF.variants && !FF.cachedVariants && (FF.cachedVariants = FF.variants.map((function(cF) {
                return sF(FF, {
                  variants: null
                }, cF)
              })));
              if (FF.cachedVariants) return FF.cachedVariants;
              if (Ac(FF)) return sF(FF, {
                starts: FF.starts ? sF(FF.starts) : null
              });
              if (Object.isFrozen(FF)) return sF(FF);
              return FF
            }("self" === FF ? AF : FF)
          }))), AF.contains.forEach((function(FF) {
            IF(FF, iF)
          })), AF.starts && IF(AF.starts, uF), iF.matcher = function(FF) {
            const cF = new KF;
            return FF.contains.forEach((FF => cF.addRule(FF.TG, {
              rule: FF,
              type: "TG"
            }))), FF.terminatorEnd && cF.addRule(FF.terminatorEnd, {
              type: "end"
            }), FF.illegal && cF.addRule(FF.illegal, {
              type: "illegal"
            }), cF
          }(iF), iF
        }(FF)
    }

    function Ac(FF) {
      return !!FF && (FF.endsWithParent || Ac(FF.starts))
    }
    class uc extends Error {
      constructor(FF, cF) {
        super(FF), this.name = "HTMLInjectionError", this.html = cF
      }
    }
    const ic = KF,
      bc = sF,
      oc = Symbol("nomatch"),
      rc = function(FF) {
        const KF = Object.create(null),
          sF = Object.create(null),
          AF = [];
        let uF = !0;
        const iF = "Could not find the language '{}', did you forget to load/include a language module?",
          bF = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let rF = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: oF
        };

        function BF(FF) {
          return rF.noHighlightRe.test(FF)
        }

        function JF(FF, cF, IF) {
          let KF = "",
            sF = "";
          "object" === typeof cF ? (KF = FF, IF = cF.ignoreIllegals, sF = cF.language) : (Fc("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Fc("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sF = FF, KF = cF), void 0 === IF && (IF = !0);
          const AF = {
            code: KF,
            language: sF
          };
          DF("before:highlight", AF);
          const uF = AF.result ? AF.result : SF(AF.language, AF.code, IF);
          return uF.code = AF.code, DF("after:highlight", uF), uF
        }

        function SF(FF, cF, sF, AF) {
          const bF = Object.create(null);

          function oF() {
            if (!DF.keywords) return void CF.addText(xF);
            let FF = 0;
            DF.keywordPatternRe.lastIndex = 0;
            let cF = DF.keywordPatternRe.exec(xF),
              IF = "";
            for (; cF;) {
              IF += xF.substring(FF, cF.index);
              const sF = pF.case_insensitive ? cF[0].toLowerCase() : cF[0],
                AF = (KF = sF, DF.keywords[KF]);
              if (AF) {
                const [FF, KF] = AF;
                if (CF.addText(IF), IF = "", bF[sF] = (bF[sF] || 0) + 1, bF[sF] <= 7 && (aF += KF), FF.startsWith("_")) IF += cF[0];
                else {
                  const IF = pF.classNameAliases[FF] || FF;
                  kF(cF[0], IF)
                }
              } else IF += cF[0];
              FF = DF.keywordPatternRe.lastIndex, cF = DF.keywordPatternRe.exec(xF)
            }
            var KF;
            IF += xF.substring(FF), CF.addText(IF)
          }

          function GF() {
            null != DF.subLanguage ? function() {
              if ("" === xF) return;
              let FF = null;
              if ("string" === typeof DF.subLanguage) {
                if (!KF[DF.subLanguage]) return void CF.addText(xF);
                FF = SF(DF.subLanguage, xF, !0, LF[DF.subLanguage]), LF[DF.subLanguage] = FF._top
              } else FF = VF(xF, DF.subLanguage.length ? DF.subLanguage : null);
              DF.relevance > 0 && (aF += FF.relevance), CF.__addSublanguage(FF._emitter, FF.language)
            }() : oF(), xF = ""
          }

          function kF(FF, cF) {
            "" !== FF && (CF.startScope(cF), CF.addText(FF), CF.endScope())
          }

          function QF(FF, cF) {
            let IF = 1;
            const KF = cF.length - 1;
            for (; IF <= KF;) {
              if (!FF._emit[IF]) {
                IF++;
                continue
              }
              const KF = pF.classNameAliases[FF[IF]] || FF[IF],
                sF = cF[IF];
              KF ? kF(sF, KF) : (xF = sF, oF(), xF = ""), IF++
            }
          }

          function YF(FF, cF) {
            return FF.scope && "string" === typeof FF.scope && CF.openNode(pF.classNameAliases[FF.scope] || FF.scope), FF.beginScope && (FF.beginScope._wrap ? (kF(xF, pF.classNameAliases[FF.beginScope._wrap] || FF.beginScope._wrap), xF = "") : FF.beginScope._multi && (QF(FF.beginScope, cF), xF = "")), DF = Object.create(FF, {
              parent: {
                value: DF
              }
            }), DF
          }

          function zF(FF, cF, KF) {
            let sF = function(FF, cF) {
              const IF = FF && FF.exec(cF);
              return IF && 0 === IF.index
            }(FF.endRe, KF);
            if (sF) {
              if (FF["on:end"]) {
                const KF = new IF(FF);
                FF["on:end"](cF, KF), KF.isMatchIgnored && (sF = !1)
              }
              if (sF) {
                for (; FF.endsParent && FF.parent;) FF = FF.parent;
                return FF
              }
            }
            if (FF.endsWithParent) return zF(FF.parent, cF, KF)
          }

          function BF(FF) {
            return 0 === DF.matcher.regexIndex ? (xF += FF[0], 1) : (TF = !0, 0)
          }

          function JF(FF) {
            const IF = FF[0],
              KF = cF.substring(FF.index),
              sF = zF(DF, FF, KF);
            if (!sF) return oc;
            const AF = DF;
            DF.endScope && DF.endScope._wrap ? (GF(), kF(IF, DF.endScope._wrap)) : DF.endScope && DF.endScope._multi ? (GF(), QF(DF.endScope, FF)) : AF.skip ? xF += IF : (AF.returnEnd || AF.excludeEnd || (xF += IF), GF(), AF.excludeEnd && (xF = IF));
            do {
              DF.scope && CF.closeNode(), DF.skip || DF.subLanguage || (aF += DF.relevance), DF = DF.parent
            } while (DF !== sF.parent);
            return sF.starts && YF(sF.starts, FF), AF.returnEnd ? 0 : IF.length
          }
          let tF = {};

          function RF(KF, AF) {
            const iF = AF && AF[0];
            if (xF += KF, null == iF) return GF(), 0;
            if ("TG" === tF.type && "end" === AF.type && tF.index === AF.index && "" === iF) {
              if (xF += cF.slice(AF.index, AF.index + 1), !uF) {
                const cF = new Error(`0 width match regex (${FF})`);
                throw cF.languageName = FF, cF.badRule = tF.rule, cF
              }
              return 1
            }
            if (tF = AF, "TG" === AF.type) return function(FF) {
              const cF = FF[0],
                KF = FF.rule,
                sF = new IF(KF),
                AF = [KF.__beforeBegin, KF["on:begin"]];
              for (const IF of AF)
                if (IF && (IF(FF, sF), sF.isMatchIgnored)) return BF(cF);
              return KF.skip ? xF += cF : (KF.excludeBegin && (xF += cF), GF(), KF.returnBegin || KF.excludeBegin || (xF = cF)), YF(KF, FF), KF.returnBegin ? 0 : cF.length
            }(AF);
            if ("illegal" === AF.type && !sF) {
              const FF = new Error('Illegal lexeme "' + iF + '" for mode "' + (DF.scope || "<unnamed>") + '"');
              throw FF.mode = DF, FF
            }
            if ("end" === AF.type) {
              const FF = JF(AF);
              if (FF !== oc) return FF
            }
            if ("illegal" === AF.type && "" === iF) return xF += "\n", 1;
            if (PF > 1e5 && PF > 3 * AF.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return xF += iF, iF.length
          }
          const pF = fF(FF);
          if (!pF) throw WF(iF.replace("{}", FF)), new Error('Unknown language: "' + FF + '"');
          const MF = sc(pF);
          let eF = "",
            DF = AF || MF;
          const LF = {},
            CF = new rF.__emitter(rF);
          ! function() {
            const FF = [];
            for (let cF = DF; cF !== pF; cF = cF.parent) cF.scope && FF.unshift(cF.scope);
            FF.forEach((FF => CF.openNode(FF)))
          }();
          let xF = "",
            aF = 0,
            qF = 0,
            PF = 0,
            TF = !1;
          try {
            if (pF.__emitTokens) pF.__emitTokens(cF, CF);
            else {
              for (DF.matcher.considerAll();;) {
                PF++, TF ? TF = !1 : DF.matcher.considerAll(), DF.matcher.lastIndex = qF;
                const FF = DF.matcher.exec(cF);
                if (!FF) break;
                const IF = RF(cF.substring(qF, FF.index), FF);
                qF = FF.index + IF
              }
              RF(cF.substring(qF))
            }
            return CF.finalize(), eF = CF.toHTML(), {
              language: FF,
              value: eF,
              relevance: aF,
              illegal: !1,
              _emitter: CF,
              _top: DF
            }
          } catch (dF) {
            if (dF.message && dF.message.includes("Illegal")) return {
              language: FF,
              value: ic(cF),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: dF.message,
                index: qF,
                context: cF.slice(qF - 100, qF + 100),
                mode: dF.mode,
                resultSoFar: eF
              },
              _emitter: CF
            };
            if (uF) return {
              language: FF,
              value: ic(cF),
              illegal: !1,
              relevance: 0,
              errorRaised: dF,
              _emitter: CF,
              _top: DF
            };
            throw dF
          }
        }

        function VF(FF, cF) {
          cF = cF || rF.languages || Object.keys(KF);
          const IF = function(FF) {
              const cF = {
                value: ic(FF),
                illegal: !1,
                relevance: 0,
                _top: bF,
                _emitter: new rF.__emitter(rF)
              };
              return cF._emitter.addText(FF), cF
            }(FF),
            sF = cF.filter(fF).filter(eF).map((cF => SF(cF, FF, !1)));
          sF.unshift(IF);
          const AF = sF.sort(((FF, cF) => {
              if (FF.relevance !== cF.relevance) return cF.relevance - FF.relevance;
              if (FF.language && cF.language) {
                if (fF(FF.language).supersetOf === cF.language) return 1;
                if (fF(cF.language).supersetOf === FF.language) return -1
              }
              return 0
            })),
            [uF, iF] = AF,
            oF = uF;
          return oF.secondBest = iF, oF
        }

        function tF(FF) {
          let cF = null;
          const IF = function(FF) {
            let cF = FF.className + " ";
            cF += FF.parentNode ? FF.parentNode.className : "";
            const IF = rF.languageDetectRe.exec(cF);
            if (IF) {
              const cF = fF(IF[1]);
              return cF || (vF(iF.replace("{}", IF[1])), vF("Falling back to no-highlight mode for this block.", FF)), cF ? IF[1] : "no-highlight"
            }
            return cF.split(/\s+/).find((FF => BF(FF) || fF(FF)))
          }(FF);
          if (BF(IF)) return;
          if (DF("before:highlightElement", {
              el: FF,
              language: IF
            }), FF.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", FF);
          if (FF.children.length > 0 && (rF.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(FF)), rF.throwUnescapedHTML)) {
            throw new uc("One of your code blocks includes unescaped HTML.", FF.innerHTML)
          }
          cF = FF;
          const KF = cF.textContent,
            AF = IF ? JF(KF, {
              language: IF,
              ignoreIllegals: !0
            }) : VF(KF);
          FF.innerHTML = AF.value, FF.dataset.highlighted = "yes",
            function(FF, cF, IF) {
              const KF = cF && sF[cF] || IF;
              FF.classList.add("hljs"), FF.classList.add(`language-${KF}`)
            }(FF, IF, AF.language), FF.result = {
              language: AF.language,
              re: AF.relevance,
              relevance: AF.relevance
            }, AF.secondBest && (FF.secondBest = {
              language: AF.secondBest.language,
              relevance: AF.secondBest.relevance
            }), DF("after:highlightElement", {
              el: FF,
              result: AF,
              text: KF
            })
        }
        let RF = !1;

        function pF() {
          if ("loading" === document.readyState) return RF || window.addEventListener("DOMContentLoaded", (function() {
            pF()
          }), !1), void(RF = !0);
          document.querySelectorAll(rF.cssSelector).forEach(tF)
        }

        function fF(FF) {
          return FF = (FF || "").toLowerCase(), KF[FF] || KF[sF[FF]]
        }

        function MF(FF, cF) {
          let {
            languageName: IF
          } = cF;
          "string" === typeof FF && (FF = [FF]), FF.forEach((FF => {
            sF[FF.toLowerCase()] = IF
          }))
        }

        function eF(FF) {
          const cF = fF(FF);
          return cF && !cF.disableAutodetect
        }

        function DF(FF, cF) {
          const IF = FF;
          AF.forEach((function(FF) {
            FF[IF] && FF[IF](cF)
          }))
        }
        Object.assign(FF, {
          highlight: JF,
          highlightAuto: VF,
          highlightAll: pF,
          highlightElement: tF,
          highlightBlock: function(FF) {
            return Fc("10.7.0", "highlightBlock will be removed entirely in v12.0"), Fc("10.7.0", "Please use highlightElement now."), tF(FF)
          },
          configure: function(FF) {
            rF = bc(rF, FF)
          },
          initHighlighting: () => {
            pF(), Fc("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            pF(), Fc("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(cF, IF) {
            let sF = null;
            try {
              sF = IF(FF)
            } catch (AF) {
              if (WF("Language definition for '{}' could not be registered.".replace("{}", cF)), !uF) throw AF;
              WF(AF), sF = bF
            }
            sF.name || (sF.name = cF), KF[cF] = sF, sF.rawDefinition = IF.bind(null, FF), sF.aliases && MF(sF.aliases, {
              languageName: cF
            })
          },
          unregisterLanguage: function(FF) {
            delete KF[FF];
            for (const cF of Object.keys(sF)) sF[cF] === FF && delete sF[cF]
          },
          listLanguages: function() {
            return Object.keys(KF)
          },
          getLanguage: fF,
          registerAliases: MF,
          autoDetection: eF,
          inherit: bc,
          addPlugin: function(FF) {
            ! function(FF) {
              FF["before:highlightBlock"] && !FF["before:highlightElement"] && (FF["before:highlightElement"] = cF => {
                FF["before:highlightBlock"](Object.assign({
                  block: cF.el
                }, cF))
              }), FF["after:highlightBlock"] && !FF["after:highlightElement"] && (FF["after:highlightElement"] = cF => {
                FF["after:highlightBlock"](Object.assign({
                  block: cF.el
                }, cF))
              })
            }(FF), AF.push(FF)
          },
          removePlugin: function(FF) {
            const cF = AF.indexOf(FF); - 1 !== cF && AF.splice(cF, 1)
          }
        }), FF.debugMode = function() {
          uF = !1
        }, FF.safeMode = function() {
          uF = !0
        }, FF.versionString = "11.11.1", FF.regex = {
          concat: YF,
          lookahead: GF,
          either: zF,
          optional: QF,
          anyNumberOfTimes: kF
        };
        for (const IF in HF) "object" === typeof HF[IF] && cF(HF[IF]);
        return Object.assign(FF, HF), FF
      },
      Gc = rc({});
    Gc.newInstance = () => rc({}), FF.exports = Gc, Gc.HighlightJS = Gc, Gc.default = Gc
  },
  6428: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    const KF = IF(6436)
  },
  6444: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF
    });
    const KF = "[A-Za-z$_][0-9A-Za-z$_]*",
      sF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      AF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      uF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      iF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      bF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      oF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      rF = [].concat(bF, uF, iF);

    function GF(FF) {
      const cF = FF.regex,
        IF = KF,
        GF = "<>",
        kF = "</>",
        QF = {
          TG: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, cF) => {
            const IF = FF[0].length + FF.index,
              KF = FF.input[IF];
            if ("<" === KF || "," === KF) return void cF.ignoreMatch();
            let sF;
            ">" === KF && (((FF, cF) => {
              let {
                after: IF
              } = cF;
              const KF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(KF, IF)
            })(FF, {
              after: IF
            }) || cF.ignoreMatch());
            const AF = FF.input.substring(IF);
            ((sF = AF.match(/^\s*=/)) || (sF = AF.match(/^\s+extends\s+/)) && 0 === sF.index) && cF.ignoreMatch()
          }
        },
        YF = {
          $pattern: KF,
          keyword: sF,
          literal: AF,
          built_in: rF,
          "variable.language": oF
        },
        zF = "[0-9](_?[0-9])*",
        BF = `\\.(${zF})`,
        JF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        SF = {
          className: "number",
          variants: [{
            TG: `(\\b(${JF})((${BF})|\\.)?|(${BF}))[eE][+-]?(${zF})\\b`
          }, {
            TG: `\\b(${JF})\\b((${BF})\\b|\\.)?|(${BF})\\b`
          }, {
            TG: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            TG: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            TG: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            TG: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            TG: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        VF = {
          className: "subst",
          TG: "\\$\\{",
          end: "\\}",
          keywords: YF,
          contains: []
        },
        tF = {
          TG: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "xml"
          }
        },
        RF = {
          TG: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "css"
          }
        },
        pF = {
          TG: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "graphql"
          }
        },
        fF = {
          className: "string",
          TG: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, VF]
        },
        MF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              TG: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                TG: "@[A-Za-z]+"
              }, {
                className: "type",
                TG: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                TG: IF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                TG: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        eF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, tF, RF, pF, fF, {
          match: /\$\d+/
        }, SF];
      VF.contains = eF.concat({
        TG: /\{/,
        end: /\}/,
        keywords: YF,
        contains: ["self"].concat(eF)
      });
      const DF = [].concat(MF, VF.contains),
        LF = DF.concat([{
          TG: /(\s*)\(/,
          end: /\)/,
          keywords: YF,
          contains: ["self"].concat(DF)
        }]),
        CF = {
          className: "params",
          TG: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: YF,
          contains: LF
        },
        xF = {
          variants: [{
            match: [/class/, /\s+/, IF, /\s+/, /extends/, /\s+/, cF.concat(IF, "(", cF.concat(/\./, IF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, IF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        aF = {
          relevance: 0,
          match: cF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...uF, ...iF]
          }
        },
        qF = {
          variants: [{
            match: [/function/, /\s+/, IF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [CF],
          illegal: /%/
        };
      const PF = {
        match: cF.concat(/\b/, (TF = [...bF, "super", "import"].map((FF => `${FF}\\s*\\(`)), cF.concat("(?!", TF.join("|"), ")")), IF, cF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var TF;
      const dF = {
          TG: cF.concat(/\./, cF.lookahead(cF.concat(IF, /(?![0-9A-Za-z$_(])/))),
          end: IF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        XF = {
          match: [/get|set/, /\s+/, IF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            TG: /\(\)/
          }, CF]
        },
        yF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        lF = {
          match: [/const|var|let/, /\s+/, IF, /\s*/, /=\s*/, /(async\s*)?/, cF.lookahead(yF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [CF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: YF,
        exports: {
          PARAMS_CONTAINS: LF,
          CLASS_REFERENCE: aF
        },
        illegal: /#(?![$_A-z])/,
        contains: [FF.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          TG: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, tF, RF, pF, fF, MF, {
          match: /\$\d+/
        }, SF, aF, {
          scope: "attr",
          match: IF + cF.lookahead(":"),
          relevance: 0
        }, lF, {
          TG: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [MF, FF.REGEXP_MODE, {
            className: "function",
            TG: yF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                TG: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                TG: /\(\s*\)/,
                skip: !0
              }, {
                TG: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: YF,
                contains: LF
              }]
            }]
          }, {
            TG: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              TG: GF,
              end: kF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              TG: QF.TG,
              "on:begin": QF.isTrulyOpeningTag,
              end: QF.end
            }],
            subLanguage: "xml",
            contains: [{
              TG: QF.TG,
              end: QF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, qF, {
          beginKeywords: "while if switch catch for"
        }, {
          TG: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [CF, FF.inherit(FF.TITLE_MODE, {
            TG: IF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dF, {
          match: "\\$" + IF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [CF]
        }, PF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, xF, XF, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6447: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    const KF = "[A-Za-z$_][0-9A-Za-z$_]*",
      sF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      AF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      uF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      iF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      bF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      oF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      rF = [].concat(bF, uF, iF);

    function GF(FF) {
      const cF = FF.regex,
        IF = KF,
        GF = "<>",
        kF = "</>",
        QF = {
          TG: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, cF) => {
            const IF = FF[0].length + FF.index,
              KF = FF.input[IF];
            if ("<" === KF || "," === KF) return void cF.ignoreMatch();
            let sF;
            ">" === KF && (((FF, cF) => {
              let {
                after: IF
              } = cF;
              const KF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(KF, IF)
            })(FF, {
              after: IF
            }) || cF.ignoreMatch());
            const AF = FF.input.substring(IF);
            ((sF = AF.match(/^\s*=/)) || (sF = AF.match(/^\s+extends\s+/)) && 0 === sF.index) && cF.ignoreMatch()
          }
        },
        YF = {
          $pattern: KF,
          keyword: sF,
          literal: AF,
          built_in: rF,
          "variable.language": oF
        },
        zF = "[0-9](_?[0-9])*",
        BF = `\\.(${zF})`,
        JF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        SF = {
          className: "number",
          variants: [{
            TG: `(\\b(${JF})((${BF})|\\.)?|(${BF}))[eE][+-]?(${zF})\\b`
          }, {
            TG: `\\b(${JF})\\b((${BF})\\b|\\.)?|(${BF})\\b`
          }, {
            TG: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            TG: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            TG: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            TG: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            TG: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        VF = {
          className: "subst",
          TG: "\\$\\{",
          end: "\\}",
          keywords: YF,
          contains: []
        },
        tF = {
          TG: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "xml"
          }
        },
        RF = {
          TG: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "css"
          }
        },
        pF = {
          TG: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, VF],
            subLanguage: "graphql"
          }
        },
        fF = {
          className: "string",
          TG: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, VF]
        },
        MF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              TG: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                TG: "@[A-Za-z]+"
              }, {
                className: "type",
                TG: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                TG: IF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                TG: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        eF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, tF, RF, pF, fF, {
          match: /\$\d+/
        }, SF];
      VF.contains = eF.concat({
        TG: /\{/,
        end: /\}/,
        keywords: YF,
        contains: ["self"].concat(eF)
      });
      const DF = [].concat(MF, VF.contains),
        LF = DF.concat([{
          TG: /(\s*)\(/,
          end: /\)/,
          keywords: YF,
          contains: ["self"].concat(DF)
        }]),
        CF = {
          className: "params",
          TG: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: YF,
          contains: LF
        },
        xF = {
          variants: [{
            match: [/class/, /\s+/, IF, /\s+/, /extends/, /\s+/, cF.concat(IF, "(", cF.concat(/\./, IF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, IF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        aF = {
          relevance: 0,
          match: cF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...uF, ...iF]
          }
        },
        qF = {
          variants: [{
            match: [/function/, /\s+/, IF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [CF],
          illegal: /%/
        };
      const PF = {
        match: cF.concat(/\b/, (TF = [...bF, "super", "import"].map((FF => `${FF}\\s*\\(`)), cF.concat("(?!", TF.join("|"), ")")), IF, cF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var TF;
      const dF = {
          TG: cF.concat(/\./, cF.lookahead(cF.concat(IF, /(?![0-9A-Za-z$_(])/))),
          end: IF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        XF = {
          match: [/get|set/, /\s+/, IF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            TG: /\(\)/
          }, CF]
        },
        yF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        lF = {
          match: [/const|var|let/, /\s+/, IF, /\s*/, /=\s*/, /(async\s*)?/, cF.lookahead(yF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [CF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: YF,
        exports: {
          PARAMS_CONTAINS: LF,
          CLASS_REFERENCE: aF
        },
        illegal: /#(?![$_A-z])/,
        contains: [FF.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          TG: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, tF, RF, pF, fF, MF, {
          match: /\$\d+/
        }, SF, aF, {
          scope: "attr",
          match: IF + cF.lookahead(":"),
          relevance: 0
        }, lF, {
          TG: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [MF, FF.REGEXP_MODE, {
            className: "function",
            TG: yF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                TG: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                TG: /\(\s*\)/,
                skip: !0
              }, {
                TG: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: YF,
                contains: LF
              }]
            }]
          }, {
            TG: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              TG: GF,
              end: kF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              TG: QF.TG,
              "on:begin": QF.isTrulyOpeningTag,
              end: QF.end
            }],
            subLanguage: "xml",
            contains: [{
              TG: QF.TG,
              end: QF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, qF, {
          beginKeywords: "while if switch catch for"
        }, {
          TG: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [CF, FF.inherit(FF.TITLE_MODE, {
            TG: IF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dF, {
          match: "\\$" + IF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [CF]
        }, PF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, xF, XF, {
          match: /\$[(.]/
        }]
      }
    }

    function kF(FF) {
      const cF = FF.regex,
        IF = GF(FF),
        uF = KF,
        iF = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        bF = {
          TG: [/namespace/, /\s+/, FF.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        kF = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: iF
          },
          contains: [IF.exports.CLASS_REFERENCE]
        },
        QF = {
          $pattern: KF,
          keyword: sF.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: AF,
          built_in: rF.concat(iF),
          "variable.language": oF
        },
        YF = {
          className: "meta",
          TG: "@" + uF
        },
        zF = (FF, cF, IF) => {
          const KF = FF.contains.findIndex((FF => FF.label === cF));
          if (-1 === KF) throw new Error("can not find mode to replace");
          FF.contains.splice(KF, 1, IF)
        };
      Object.assign(IF.keywords, QF), IF.exports.PARAMS_CONTAINS.push(YF);
      const BF = IF.contains.find((FF => "attr" === FF.scope)),
        JF = Object.assign({}, BF, {
          match: cF.concat(uF, cF.lookahead(/\s*\?:/))
        });
      IF.exports.PARAMS_CONTAINS.push([IF.exports.CLASS_REFERENCE, BF, JF]), IF.contains = IF.contains.concat([YF, bF, kF, JF]), zF(IF, "shebang", FF.SHEBANG()), zF(IF, "use_strict", {
        className: "meta",
        relevance: 10,
        TG: /^\s*['"]use strict['"]/
      });
      return IF.contains.find((FF => "func.def" === FF.label)).relevance = 0, Object.assign(IF, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), IF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);