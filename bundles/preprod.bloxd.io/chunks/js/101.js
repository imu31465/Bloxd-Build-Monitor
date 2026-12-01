export const id = 101;
export const ids = [101];
export const modules = {
  5999: FF => {
    function jF(FF) {
      return FF instanceof Map ? FF.clear = FF.delete = FF.set = function() {
        throw new Error("map is read-only")
      } : FF instanceof Set && (FF.add = FF.clear = FF.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(FF), Object.getOwnPropertyNames(FF).forEach((pF => {
        const HF = FF[pF],
          oF = typeof HF;
        "object" !== oF && "function" !== oF || Object.isFrozen(HF) || jF(HF)
      })), FF
    }
    class pF {
      constructor(FF) {
        void 0 === FF.data && (FF.data = {}), this.data = FF.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function HF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function oF(FF) {
      const jF = Object.create(null);
      for (const vF in FF) jF[vF] = FF[vF];
      for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
      return HF.forEach((function(FF) {
        for (const pF in FF) jF[pF] = FF[pF]
      })), jF
    }
    const vF = FF => !!FF.scope;
    class WF {
      constructor(FF, jF) {
        this.buffer = "", this.classPrefix = jF.classPrefix, FF.walk(this)
      }
      addText(FF) {
        this.buffer += HF(FF)
      }
      openNode(FF) {
        if (!vF(FF)) return;
        const jF = ((FF, jF) => {
          let {
            prefix: pF
          } = jF;
          if (FF.startsWith("language:")) return FF.replace("language:", "language-");
          if (FF.includes(".")) {
            const jF = FF.split(".");
            return [`${pF}${jF.shift()}`, ...jF.map(((FF, jF) => `${FF}${"_".repeat(jF+1)}`))].join(" ")
          }
          return `${pF}${FF}`
        })(FF.scope, {
          prefix: this.classPrefix
        });
        this.span(jF)
      }
      closeNode(FF) {
        vF(FF) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(FF) {
        this.buffer += `<span class="${FF}">`
      }
    }
    const tF = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jF = {
        children: []
      };
      return Object.assign(jF, FF), jF
    };
    class KF {
      constructor() {
        this.MJ = tF(), this.stack = [this.MJ]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.MJ
      }
      add(FF) {
        this.top.children.push(FF)
      }
      openNode(FF) {
        const jF = tF({
          scope: FF
        });
        this.add(jF), this.stack.push(jF)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.MJ, null, 4)
      }
      walk(FF) {
        return this.constructor._walk(FF, this.MJ)
      }
      static _walk(FF, jF) {
        return "string" === typeof jF ? FF.addText(jF) : jF.children && (FF.openNode(jF), jF.children.forEach((jF => this._walk(FF, jF))), FF.closeNode(jF)), FF
      }
      static _collapse(FF) {
        "string" !== typeof FF && FF.children && (FF.children.every((FF => "string" === typeof FF)) ? FF.children = [FF.children.join("")] : FF.children.forEach((FF => {
          KF._collapse(FF)
        })))
      }
    }
    class zF extends KF {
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
      __addSublanguage(FF, jF) {
        const pF = FF.root;
        jF && (pF.scope = `language:${jF}`), this.add(pF)
      }
      toHTML() {
        return new WF(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function CF(FF) {
      return FF ? "string" === typeof FF ? FF : FF.source : null
    }

    function qF(FF) {
      return lF("(?=", FF, ")")
    }

    function gF(FF) {
      return lF("(?:", FF, ")*")
    }

    function iF(FF) {
      return lF("(?:", FF, ")?")
    }

    function lF() {
      for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
      return jF.map((FF => CF(FF))).join("")
    }

    function sF() {
      for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
      const HF = function(FF) {
        const jF = FF[FF.length - 1];
        return "object" === typeof jF && jF.constructor === Object ? (FF.splice(FF.length - 1, 1), jF) : {}
      }(jF);
      return "(" + (HF.capture ? "" : "?:") + jF.map((FF => CF(FF))).join("|") + ")"
    }

    function ZF(FF) {
      return new RegExp(FF.toString() + "|").exec("").length - 1
    }
    const yF = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function JF(FF, jF) {
      let {
        joinWith: pF
      } = jF, HF = 0;
      return FF.map((FF => {
        HF += 1;
        const jF = HF;
        let pF = CF(FF),
          oF = "";
        for (; pF.length > 0;) {
          const FF = yF.exec(pF);
          if (!FF) {
            oF += pF;
            break
          }
          oF += pF.substring(0, FF.index), pF = pF.substring(FF.index + FF[0].length), "\\" === FF[0][0] && FF[1] ? oF += "\\" + String(Number(FF[1]) + jF) : (oF += FF[0], "(" === FF[0] && HF++)
        }
        return oF
      })).map((FF => `(${FF})`)).join(pF)
    }
    const RF = "[a-zA-Z]\\w*",
      DF = "[a-zA-Z_]\\w*",
      hF = "\\b\\d+(\\.\\d+)?",
      bF = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      OF = "\\b(0b[01]+)",
      YF = {
        Dq: "\\\\[\\s\\S]",
        relevance: 0
      },
      XF = {
        scope: "string",
        Dq: "'",
        end: "'",
        illegal: "\\n",
        contains: [YF]
      },
      QF = {
        scope: "string",
        Dq: '"',
        end: '"',
        illegal: "\\n",
        contains: [YF]
      },
      mF = function(FF, jF) {
        const pF = oF({
          scope: "comment",
          Dq: FF,
          end: jF,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        pF.contains.push({
          scope: "doctag",
          Dq: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const HF = sF("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return pF.contains.push({
          Dq: lF(/[ ]+/, "(", HF, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), pF
      },
      IF = mF("//", "$"),
      MF = mF("/\\*", "\\*/"),
      TF = mF("#", "$"),
      LF = {
        scope: "number",
        Dq: hF,
        relevance: 0
      },
      xF = {
        scope: "number",
        Dq: bF,
        relevance: 0
      },
      fF = {
        scope: "number",
        Dq: OF,
        relevance: 0
      },
      aF = {
        scope: "regexp",
        Dq: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [YF, {
          Dq: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [YF]
        }]
      },
      VF = {
        scope: "title",
        Dq: RF,
        relevance: 0
      },
      EF = {
        scope: "title",
        Dq: DF,
        relevance: 0
      },
      dF = {
        Dq: "\\.\\s*" + DF,
        relevance: 0
      };
    var nF = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: XF,
      BACKSLASH_ESCAPE: YF,
      BINARY_NUMBER_MODE: fF,
      BINARY_NUMBER_RE: OF,
      COMMENT: mF,
      C_BLOCK_COMMENT_MODE: MF,
      C_LINE_COMMENT_MODE: IF,
      C_NUMBER_MODE: xF,
      C_NUMBER_RE: bF,
      END_SAME_AS_BEGIN: function(FF) {
        return Object.assign(FF, {
          "on:begin": (FF, jF) => {
            jF.data._beginMatch = FF[1]
          },
          "on:end": (FF, jF) => {
            jF.data._beginMatch !== FF[1] && jF.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: TF,
      IDENT_RE: RF,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: dF,
      NUMBER_MODE: LF,
      NUMBER_RE: hF,
      PHRASAL_WORDS_MODE: {
        Dq: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: QF,
      REGEXP_MODE: aF,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const jF = /^#![ ]*\//;
        return FF.binary && (FF.Dq = lF(jF, /.*\b/, FF.binary, /\b.*/)), oF({
          scope: "meta",
          Dq: jF,
          end: /$/,
          relevance: 0,
          "on:begin": (FF, jF) => {
            0 !== FF.index && jF.ignoreMatch()
          }
        }, FF)
      },
      TITLE_MODE: VF,
      UNDERSCORE_IDENT_RE: DF,
      UNDERSCORE_TITLE_MODE: EF
    });

    function BF(FF, jF) {
      "." === FF.input[FF.index - 1] && jF.ignoreMatch()
    }

    function AF(FF, jF) {
      void 0 !== FF.className && (FF.scope = FF.className, delete FF.className)
    }

    function UF(FF, jF) {
      jF && FF.beginKeywords && (FF.Dq = "\\b(" + FF.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", FF.__beforeBegin = BF, FF.keywords = FF.keywords || FF.beginKeywords, delete FF.beginKeywords, void 0 === FF.relevance && (FF.relevance = 0))
    }

    function eF(FF, jF) {
      Array.isArray(FF.illegal) && (FF.illegal = sF(...FF.illegal))
    }

    function GF(FF, jF) {
      if (FF.match) {
        if (FF.Dq || FF.end) throw new Error("begin & end are not supported with match");
        FF.Dq = FF.match, delete FF.match
      }
    }

    function SF(FF, jF) {
      void 0 === FF.relevance && (FF.relevance = 1)
    }
    const wF = (FF, jF) => {
        if (!FF.beforeMatch) return;
        if (FF.starts) throw new Error("beforeMatch cannot be used with starts");
        const pF = Object.assign({}, FF);
        Object.keys(FF).forEach((jF => {
          delete FF[jF]
        })), FF.keywords = pF.keywords, FF.Dq = lF(pF.beforeMatch, qF(pF.Dq)), FF.starts = {
          relevance: 0,
          contains: [Object.assign(pF, {
            endsParent: !0
          })]
        }, FF.relevance = 0, delete pF.beforeMatch
      },
      cF = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function uF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const HF = Object.create(null);
      return "string" === typeof FF ? oF(pF, FF.split(" ")) : Array.isArray(FF) ? oF(pF, FF) : Object.keys(FF).forEach((function(pF) {
        Object.assign(HF, uF(FF[pF], jF, pF))
      })), HF;

      function oF(FF, pF) {
        jF && (pF = pF.map((FF => FF.toLowerCase()))), pF.forEach((function(jF) {
          const pF = jF.split("|");
          HF[pF[0]] = [FF, rF(pF[0], pF[1])]
        }))
      }
    }

    function rF(FF, jF) {
      return jF ? Number(jF) : function(FF) {
        return cF.includes(FF.toLowerCase())
      }(FF) ? 0 : 1
    }
    const kF = {},
      PF = FF => {
        console.error(FF)
      },
      NF = function(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        console.log(`WARN: ${FF}`, ...pF)
      },
      Fj = (FF, jF) => {
        kF[`${FF}/${jF}`] || (console.log(`Deprecated as of ${FF}. ${jF}`), kF[`${FF}/${jF}`] = !0)
      },
      jj = new Error;

    function pj(FF, jF, pF) {
      let {
        key: HF
      } = pF, oF = 0;
      const vF = FF[HF],
        WF = {},
        tF = {};
      for (let KF = 1; KF <= jF.length; KF++) tF[KF + oF] = vF[KF], WF[KF + oF] = !0, oF += ZF(jF[KF - 1]);
      FF[HF] = tF, FF[HF]._emit = WF, FF[HF]._multi = !0
    }

    function Hj(FF) {
      ! function(FF) {
        FF.scope && "object" === typeof FF.scope && null !== FF.scope && (FF.beginScope = FF.scope, delete FF.scope)
      }(FF), "string" === typeof FF.beginScope && (FF.beginScope = {
          _wrap: FF.beginScope
        }), "string" === typeof FF.endScope && (FF.endScope = {
          _wrap: FF.endScope
        }),
        function(FF) {
          if (Array.isArray(FF.Dq)) {
            if (FF.skip || FF.excludeBegin || FF.returnBegin) throw PF("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), jj;
            if ("object" !== typeof FF.beginScope || null === FF.beginScope) throw PF("beginScope must be object"), jj;
            pj(FF, FF.Dq, {
              key: "beginScope"
            }), FF.Dq = JF(FF.Dq, {
              joinWith: ""
            })
          }
        }(FF),
        function(FF) {
          if (Array.isArray(FF.end)) {
            if (FF.skip || FF.excludeEnd || FF.returnEnd) throw PF("skip, excludeEnd, returnEnd not compatible with endScope: {}"), jj;
            if ("object" !== typeof FF.endScope || null === FF.endScope) throw PF("endScope must be object"), jj;
            pj(FF, FF.end, {
              key: "endScope"
            }), FF.end = JF(FF.end, {
              joinWith: ""
            })
          }
        }(FF)
    }

    function oj(FF) {
      function jF(jF, pF) {
        return new RegExp(CF(jF), "m" + (FF.case_insensitive ? "i" : "") + (FF.unicodeRegex ? "u" : "") + (pF ? "g" : ""))
      }
      class pF {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(FF, jF) {
          jF.position = this.position++, this.matchIndexes[this.matchAt] = jF, this.regexes.push([jF, FF]), this.matchAt += ZF(FF) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const FF = this.regexes.map((FF => FF[1]));
          this.matcherRe = jF(JF(FF, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(FF) {
          this.matcherRe.lastIndex = this.lastIndex;
          const jF = this.matcherRe.exec(FF);
          if (!jF) return null;
          const pF = jF.findIndex(((FF, jF) => jF > 0 && void 0 !== FF)),
            HF = this.matchIndexes[pF];
          return jF.splice(0, pF), Object.assign(jF, HF)
        }
      }
      class HF {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(FF) {
          if (this.multiRegexes[FF]) return this.multiRegexes[FF];
          const jF = new pF;
          return this.rules.slice(FF).forEach((FF => {
            let [pF, HF] = FF;
            return jF.addRule(pF, HF)
          })), jF.compile(), this.multiRegexes[FF] = jF, jF
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(FF, jF) {
          this.rules.push([FF, jF]), "Dq" === jF.type && this.count++
        }
        exec(FF) {
          const jF = this.getMatcher(this.regexIndex);
          jF.lastIndex = this.lastIndex;
          let pF = jF.exec(FF);
          if (this.resumingScanAtSamePosition())
            if (pF && pF.index === this.lastIndex);
            else {
              const jF = this.getMatcher(0);
              jF.lastIndex = this.lastIndex + 1, pF = jF.exec(FF)
            } return pF && (this.regexIndex += pF.position + 1, this.regexIndex === this.count && this.considerAll()), pF
        }
      }
      if (FF.compilerExtensions || (FF.compilerExtensions = []), FF.contains && FF.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return FF.classNameAliases = oF(FF.classNameAliases || {}),
        function pF(vF, WF) {
          const tF = vF;
          if (vF.isCompiled) return tF;
          [AF, GF, Hj, wF].forEach((FF => FF(vF, WF))), FF.compilerExtensions.forEach((FF => FF(vF, WF))), vF.__beforeBegin = null, [UF, eF, SF].forEach((FF => FF(vF, WF))), vF.isCompiled = !0;
          let KF = null;
          return "object" === typeof vF.keywords && vF.keywords.$pattern && (vF.keywords = Object.assign({}, vF.keywords), KF = vF.keywords.$pattern, delete vF.keywords.$pattern), KF = KF || /\w+/, vF.keywords && (vF.keywords = uF(vF.keywords, FF.case_insensitive)), tF.keywordPatternRe = jF(KF, !0), WF && (vF.Dq || (vF.Dq = /\B|\b/), tF.beginRe = jF(tF.Dq), vF.end || vF.endsWithParent || (vF.end = /\B|\b/), vF.end && (tF.endRe = jF(tF.end)), tF.terminatorEnd = CF(tF.end) || "", vF.endsWithParent && WF.terminatorEnd && (tF.terminatorEnd += (vF.end ? "|" : "") + WF.terminatorEnd)), vF.illegal && (tF.illegalRe = jF(vF.illegal)), vF.contains || (vF.contains = []), vF.contains = [].concat(...vF.contains.map((function(FF) {
            return function(FF) {
              FF.variants && !FF.cachedVariants && (FF.cachedVariants = FF.variants.map((function(jF) {
                return oF(FF, {
                  variants: null
                }, jF)
              })));
              if (FF.cachedVariants) return FF.cachedVariants;
              if (vj(FF)) return oF(FF, {
                starts: FF.starts ? oF(FF.starts) : null
              });
              if (Object.isFrozen(FF)) return oF(FF);
              return FF
            }("self" === FF ? vF : FF)
          }))), vF.contains.forEach((function(FF) {
            pF(FF, tF)
          })), vF.starts && pF(vF.starts, WF), tF.matcher = function(FF) {
            const jF = new HF;
            return FF.contains.forEach((FF => jF.addRule(FF.Dq, {
              rule: FF,
              type: "Dq"
            }))), FF.terminatorEnd && jF.addRule(FF.terminatorEnd, {
              type: "end"
            }), FF.illegal && jF.addRule(FF.illegal, {
              type: "illegal"
            }), jF
          }(tF), tF
        }(FF)
    }

    function vj(FF) {
      return !!FF && (FF.endsWithParent || vj(FF.starts))
    }
    class Wj extends Error {
      constructor(FF, jF) {
        super(FF), this.name = "HTMLInjectionError", this.html = jF
      }
    }
    const tj = HF,
      Kj = oF,
      zj = Symbol("nomatch"),
      Cj = function(FF) {
        const HF = Object.create(null),
          oF = Object.create(null),
          vF = [];
        let WF = !0;
        const tF = "Could not find the language '{}', did you forget to load/include a language module?",
          KF = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let CF = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: zF
        };

        function ZF(FF) {
          return CF.noHighlightRe.test(FF)
        }

        function yF(FF, jF, pF) {
          let HF = "",
            oF = "";
          "object" === typeof jF ? (HF = FF, pF = jF.ignoreIllegals, oF = jF.language) : (Fj("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Fj("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), oF = FF, HF = jF), void 0 === pF && (pF = !0);
          const vF = {
            code: HF,
            language: oF
          };
          QF("before:highlight", vF);
          const WF = vF.result ? vF.result : JF(vF.language, vF.code, pF);
          return WF.code = vF.code, QF("after:highlight", WF), WF
        }

        function JF(FF, jF, oF, vF) {
          const KF = Object.create(null);

          function zF() {
            if (!QF.keywords) return void IF.addText(MF);
            let FF = 0;
            QF.keywordPatternRe.lastIndex = 0;
            let jF = QF.keywordPatternRe.exec(MF),
              pF = "";
            for (; jF;) {
              pF += MF.substring(FF, jF.index);
              const oF = bF.case_insensitive ? jF[0].toLowerCase() : jF[0],
                vF = (HF = oF, QF.keywords[HF]);
              if (vF) {
                const [FF, HF] = vF;
                if (IF.addText(pF), pF = "", KF[oF] = (KF[oF] || 0) + 1, KF[oF] <= 7 && (TF += HF), FF.startsWith("_")) pF += jF[0];
                else {
                  const pF = bF.classNameAliases[FF] || FF;
                  gF(jF[0], pF)
                }
              } else pF += jF[0];
              FF = QF.keywordPatternRe.lastIndex, jF = QF.keywordPatternRe.exec(MF)
            }
            var HF;
            pF += MF.substring(FF), IF.addText(pF)
          }

          function qF() {
            null != QF.subLanguage ? function() {
              if ("" === MF) return;
              let FF = null;
              if ("string" === typeof QF.subLanguage) {
                if (!HF[QF.subLanguage]) return void IF.addText(MF);
                FF = JF(QF.subLanguage, MF, !0, mF[QF.subLanguage]), mF[QF.subLanguage] = FF._top
              } else FF = RF(MF, QF.subLanguage.length ? QF.subLanguage : null);
              QF.relevance > 0 && (TF += FF.relevance), IF.__addSublanguage(FF._emitter, FF.language)
            }() : zF(), MF = ""
          }

          function gF(FF, jF) {
            "" !== FF && (IF.startScope(jF), IF.addText(FF), IF.endScope())
          }

          function iF(FF, jF) {
            let pF = 1;
            const HF = jF.length - 1;
            for (; pF <= HF;) {
              if (!FF._emit[pF]) {
                pF++;
                continue
              }
              const HF = bF.classNameAliases[FF[pF]] || FF[pF],
                oF = jF[pF];
              HF ? gF(oF, HF) : (MF = oF, zF(), MF = ""), pF++
            }
          }

          function lF(FF, jF) {
            return FF.scope && "string" === typeof FF.scope && IF.openNode(bF.classNameAliases[FF.scope] || FF.scope), FF.beginScope && (FF.beginScope._wrap ? (gF(MF, bF.classNameAliases[FF.beginScope._wrap] || FF.beginScope._wrap), MF = "") : FF.beginScope._multi && (iF(FF.beginScope, jF), MF = "")), QF = Object.create(FF, {
              parent: {
                value: QF
              }
            }), QF
          }

          function sF(FF, jF, HF) {
            let oF = function(FF, jF) {
              const pF = FF && FF.exec(jF);
              return pF && 0 === pF.index
            }(FF.endRe, HF);
            if (oF) {
              if (FF["on:end"]) {
                const HF = new pF(FF);
                FF["on:end"](jF, HF), HF.isMatchIgnored && (oF = !1)
              }
              if (oF) {
                for (; FF.endsParent && FF.parent;) FF = FF.parent;
                return FF
              }
            }
            if (FF.endsWithParent) return sF(FF.parent, jF, HF)
          }

          function ZF(FF) {
            return 0 === QF.matcher.regexIndex ? (MF += FF[0], 1) : (fF = !0, 0)
          }

          function yF(FF) {
            const pF = FF[0],
              HF = jF.substring(FF.index),
              oF = sF(QF, FF, HF);
            if (!oF) return zj;
            const vF = QF;
            QF.endScope && QF.endScope._wrap ? (qF(), gF(pF, QF.endScope._wrap)) : QF.endScope && QF.endScope._multi ? (qF(), iF(QF.endScope, FF)) : vF.skip ? MF += pF : (vF.returnEnd || vF.excludeEnd || (MF += pF), qF(), vF.excludeEnd && (MF = pF));
            do {
              QF.scope && IF.closeNode(), QF.skip || QF.subLanguage || (TF += QF.relevance), QF = QF.parent
            } while (QF !== oF.parent);
            return oF.starts && lF(oF.starts, FF), vF.returnEnd ? 0 : pF.length
          }
          let DF = {};

          function hF(HF, vF) {
            const tF = vF && vF[0];
            if (MF += HF, null == tF) return qF(), 0;
            if ("Dq" === DF.type && "end" === vF.type && DF.index === vF.index && "" === tF) {
              if (MF += jF.slice(vF.index, vF.index + 1), !WF) {
                const jF = new Error(`0 width match regex (${FF})`);
                throw jF.languageName = FF, jF.badRule = DF.rule, jF
              }
              return 1
            }
            if (DF = vF, "Dq" === vF.type) return function(FF) {
              const jF = FF[0],
                HF = FF.rule,
                oF = new pF(HF),
                vF = [HF.__beforeBegin, HF["on:begin"]];
              for (const pF of vF)
                if (pF && (pF(FF, oF), oF.isMatchIgnored)) return ZF(jF);
              return HF.skip ? MF += jF : (HF.excludeBegin && (MF += jF), qF(), HF.returnBegin || HF.excludeBegin || (MF = jF)), lF(HF, FF), HF.returnBegin ? 0 : jF.length
            }(vF);
            if ("illegal" === vF.type && !oF) {
              const FF = new Error('Illegal lexeme "' + tF + '" for mode "' + (QF.scope || "<unnamed>") + '"');
              throw FF.mode = QF, FF
            }
            if ("end" === vF.type) {
              const FF = yF(vF);
              if (FF !== zj) return FF
            }
            if ("illegal" === vF.type && "" === tF) return MF += "\n", 1;
            if (xF > 1e5 && xF > 3 * vF.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return MF += tF, tF.length
          }
          const bF = OF(FF);
          if (!bF) throw PF(tF.replace("{}", FF)), new Error('Unknown language: "' + FF + '"');
          const YF = oj(bF);
          let XF = "",
            QF = vF || YF;
          const mF = {},
            IF = new CF.__emitter(CF);
          ! function() {
            const FF = [];
            for (let jF = QF; jF !== bF; jF = jF.parent) jF.scope && FF.unshift(jF.scope);
            FF.forEach((FF => IF.openNode(FF)))
          }();
          let MF = "",
            TF = 0,
            LF = 0,
            xF = 0,
            fF = !1;
          try {
            if (bF.__emitTokens) bF.__emitTokens(jF, IF);
            else {
              for (QF.matcher.considerAll();;) {
                xF++, fF ? fF = !1 : QF.matcher.considerAll(), QF.matcher.lastIndex = LF;
                const FF = QF.matcher.exec(jF);
                if (!FF) break;
                const pF = hF(jF.substring(LF, FF.index), FF);
                LF = FF.index + pF
              }
              hF(jF.substring(LF))
            }
            return IF.finalize(), XF = IF.toHTML(), {
              language: FF,
              value: XF,
              relevance: TF,
              illegal: !1,
              _emitter: IF,
              _top: QF
            }
          } catch (aF) {
            if (aF.message && aF.message.includes("Illegal")) return {
              language: FF,
              value: tj(jF),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: aF.message,
                index: LF,
                context: jF.slice(LF - 100, LF + 100),
                mode: aF.mode,
                resultSoFar: XF
              },
              _emitter: IF
            };
            if (WF) return {
              language: FF,
              value: tj(jF),
              illegal: !1,
              relevance: 0,
              errorRaised: aF,
              _emitter: IF,
              _top: QF
            };
            throw aF
          }
        }

        function RF(FF, jF) {
          jF = jF || CF.languages || Object.keys(HF);
          const pF = function(FF) {
              const jF = {
                value: tj(FF),
                illegal: !1,
                relevance: 0,
                _top: KF,
                _emitter: new CF.__emitter(CF)
              };
              return jF._emitter.addText(FF), jF
            }(FF),
            oF = jF.filter(OF).filter(XF).map((jF => JF(jF, FF, !1)));
          oF.unshift(pF);
          const vF = oF.sort(((FF, jF) => {
              if (FF.relevance !== jF.relevance) return jF.relevance - FF.relevance;
              if (FF.language && jF.language) {
                if (OF(FF.language).supersetOf === jF.language) return 1;
                if (OF(jF.language).supersetOf === FF.language) return -1
              }
              return 0
            })),
            [WF, tF] = vF,
            zF = WF;
          return zF.secondBest = tF, zF
        }

        function DF(FF) {
          let jF = null;
          const pF = function(FF) {
            let jF = FF.className + " ";
            jF += FF.parentNode ? FF.parentNode.className : "";
            const pF = CF.languageDetectRe.exec(jF);
            if (pF) {
              const jF = OF(pF[1]);
              return jF || (NF(tF.replace("{}", pF[1])), NF("Falling back to no-highlight mode for this block.", FF)), jF ? pF[1] : "no-highlight"
            }
            return jF.split(/\s+/).find((FF => ZF(FF) || OF(FF)))
          }(FF);
          if (ZF(pF)) return;
          if (QF("before:highlightElement", {
              el: FF,
              language: pF
            }), FF.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", FF);
          if (FF.children.length > 0 && (CF.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(FF)), CF.throwUnescapedHTML)) {
            throw new Wj("One of your code blocks includes unescaped HTML.", FF.innerHTML)
          }
          jF = FF;
          const HF = jF.textContent,
            vF = pF ? yF(HF, {
              language: pF,
              ignoreIllegals: !0
            }) : RF(HF);
          FF.innerHTML = vF.value, FF.dataset.highlighted = "yes",
            function(FF, jF, pF) {
              const HF = jF && oF[jF] || pF;
              FF.classList.add("hljs"), FF.classList.add(`language-${HF}`)
            }(FF, pF, vF.language), FF.result = {
              language: vF.language,
              re: vF.relevance,
              relevance: vF.relevance
            }, vF.secondBest && (FF.secondBest = {
              language: vF.secondBest.language,
              relevance: vF.secondBest.relevance
            }), QF("after:highlightElement", {
              el: FF,
              result: vF,
              text: HF
            })
        }
        let hF = !1;

        function bF() {
          if ("loading" === document.readyState) return hF || window.addEventListener("DOMContentLoaded", (function() {
            bF()
          }), !1), void(hF = !0);
          document.querySelectorAll(CF.cssSelector).forEach(DF)
        }

        function OF(FF) {
          return FF = (FF || "").toLowerCase(), HF[FF] || HF[oF[FF]]
        }

        function YF(FF, jF) {
          let {
            languageName: pF
          } = jF;
          "string" === typeof FF && (FF = [FF]), FF.forEach((FF => {
            oF[FF.toLowerCase()] = pF
          }))
        }

        function XF(FF) {
          const jF = OF(FF);
          return jF && !jF.disableAutodetect
        }

        function QF(FF, jF) {
          const pF = FF;
          vF.forEach((function(FF) {
            FF[pF] && FF[pF](jF)
          }))
        }
        Object.assign(FF, {
          highlight: yF,
          highlightAuto: RF,
          highlightAll: bF,
          highlightElement: DF,
          highlightBlock: function(FF) {
            return Fj("10.7.0", "highlightBlock will be removed entirely in v12.0"), Fj("10.7.0", "Please use highlightElement now."), DF(FF)
          },
          configure: function(FF) {
            CF = Kj(CF, FF)
          },
          initHighlighting: () => {
            bF(), Fj("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            bF(), Fj("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(jF, pF) {
            let oF = null;
            try {
              oF = pF(FF)
            } catch (vF) {
              if (PF("Language definition for '{}' could not be registered.".replace("{}", jF)), !WF) throw vF;
              PF(vF), oF = KF
            }
            oF.name || (oF.name = jF), HF[jF] = oF, oF.rawDefinition = pF.bind(null, FF), oF.aliases && YF(oF.aliases, {
              languageName: jF
            })
          },
          unregisterLanguage: function(FF) {
            delete HF[FF];
            for (const jF of Object.keys(oF)) oF[jF] === FF && delete oF[jF]
          },
          listLanguages: function() {
            return Object.keys(HF)
          },
          getLanguage: OF,
          registerAliases: YF,
          autoDetection: XF,
          inherit: Kj,
          addPlugin: function(FF) {
            ! function(FF) {
              FF["before:highlightBlock"] && !FF["before:highlightElement"] && (FF["before:highlightElement"] = jF => {
                FF["before:highlightBlock"](Object.assign({
                  block: jF.el
                }, jF))
              }), FF["after:highlightBlock"] && !FF["after:highlightElement"] && (FF["after:highlightElement"] = jF => {
                FF["after:highlightBlock"](Object.assign({
                  block: jF.el
                }, jF))
              })
            }(FF), vF.push(FF)
          },
          removePlugin: function(FF) {
            const jF = vF.indexOf(FF); - 1 !== jF && vF.splice(jF, 1)
          }
        }), FF.debugMode = function() {
          WF = !1
        }, FF.safeMode = function() {
          WF = !0
        }, FF.versionString = "11.11.1", FF.regex = {
          concat: lF,
          lookahead: qF,
          either: sF,
          optional: iF,
          anyNumberOfTimes: gF
        };
        for (const pF in nF) "object" === typeof nF[pF] && jF(nF[pF]);
        return Object.assign(FF, nF), FF
      },
      qj = Cj({});
    qj.newInstance = () => Cj({}), FF.exports = qj, qj.HighlightJS = qj, qj.default = qj
  },
  5996: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    const HF = pF(5999)
  },
  6004: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF
    });
    const HF = "[A-Za-z$_][0-9A-Za-z$_]*",
      oF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      WF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      tF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      KF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      zF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      CF = [].concat(KF, WF, tF);

    function qF(FF) {
      const jF = FF.regex,
        pF = HF,
        qF = "<>",
        gF = "</>",
        iF = {
          Dq: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, jF) => {
            const pF = FF[0].length + FF.index,
              HF = FF.input[pF];
            if ("<" === HF || "," === HF) return void jF.ignoreMatch();
            let oF;
            ">" === HF && (((FF, jF) => {
              let {
                after: pF
              } = jF;
              const HF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(HF, pF)
            })(FF, {
              after: pF
            }) || jF.ignoreMatch());
            const vF = FF.input.substring(pF);
            ((oF = vF.match(/^\s*=/)) || (oF = vF.match(/^\s+extends\s+/)) && 0 === oF.index) && jF.ignoreMatch()
          }
        },
        lF = {
          $pattern: HF,
          keyword: oF,
          literal: vF,
          built_in: CF,
          "variable.language": zF
        },
        sF = "[0-9](_?[0-9])*",
        ZF = `\\.(${sF})`,
        yF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        JF = {
          className: "number",
          variants: [{
            Dq: `(\\b(${yF})((${ZF})|\\.)?|(${ZF}))[eE][+-]?(${sF})\\b`
          }, {
            Dq: `\\b(${yF})\\b((${ZF})\\b|\\.)?|(${ZF})\\b`
          }, {
            Dq: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Dq: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Dq: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Dq: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Dq: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RF = {
          className: "subst",
          Dq: "\\$\\{",
          end: "\\}",
          keywords: lF,
          contains: []
        },
        DF = {
          Dq: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "xml"
          }
        },
        hF = {
          Dq: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "css"
          }
        },
        bF = {
          Dq: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "graphql"
          }
        },
        OF = {
          className: "string",
          Dq: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, RF]
        },
        YF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Dq: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Dq: "@[A-Za-z]+"
              }, {
                className: "type",
                Dq: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Dq: pF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Dq: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        XF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, DF, hF, bF, OF, {
          match: /\$\d+/
        }, JF];
      RF.contains = XF.concat({
        Dq: /\{/,
        end: /\}/,
        keywords: lF,
        contains: ["self"].concat(XF)
      });
      const QF = [].concat(YF, RF.contains),
        mF = QF.concat([{
          Dq: /(\s*)\(/,
          end: /\)/,
          keywords: lF,
          contains: ["self"].concat(QF)
        }]),
        IF = {
          className: "params",
          Dq: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: lF,
          contains: mF
        },
        MF = {
          variants: [{
            match: [/class/, /\s+/, pF, /\s+/, /extends/, /\s+/, jF.concat(pF, "(", jF.concat(/\./, pF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, pF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        TF = {
          relevance: 0,
          match: jF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...WF, ...tF]
          }
        },
        LF = {
          variants: [{
            match: [/function/, /\s+/, pF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [IF],
          illegal: /%/
        };
      const xF = {
        match: jF.concat(/\b/, (fF = [...KF, "super", "import"].map((FF => `${FF}\\s*\\(`)), jF.concat("(?!", fF.join("|"), ")")), pF, jF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fF;
      const aF = {
          Dq: jF.concat(/\./, jF.lookahead(jF.concat(pF, /(?![0-9A-Za-z$_(])/))),
          end: pF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        VF = {
          match: [/get|set/, /\s+/, pF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Dq: /\(\)/
          }, IF]
        },
        EF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        dF = {
          match: [/const|var|let/, /\s+/, pF, /\s*/, /=\s*/, /(async\s*)?/, jF.lookahead(EF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [IF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: lF,
        exports: {
          PARAMS_CONTAINS: mF,
          CLASS_REFERENCE: TF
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
          Dq: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, DF, hF, bF, OF, YF, {
          match: /\$\d+/
        }, JF, TF, {
          scope: "attr",
          match: pF + jF.lookahead(":"),
          relevance: 0
        }, dF, {
          Dq: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [YF, FF.REGEXP_MODE, {
            className: "function",
            Dq: EF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Dq: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Dq: /\(\s*\)/,
                skip: !0
              }, {
                Dq: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: lF,
                contains: mF
              }]
            }]
          }, {
            Dq: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Dq: qF,
              end: gF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Dq: iF.Dq,
              "on:begin": iF.isTrulyOpeningTag,
              end: iF.end
            }],
            subLanguage: "xml",
            contains: [{
              Dq: iF.Dq,
              end: iF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, LF, {
          beginKeywords: "while if switch catch for"
        }, {
          Dq: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [IF, FF.inherit(FF.TITLE_MODE, {
            Dq: pF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, aF, {
          match: "\\$" + pF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [IF]
        }, xF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, MF, VF, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6012: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF
    });
    const HF = "[A-Za-z$_][0-9A-Za-z$_]*",
      oF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      WF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      tF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      KF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      zF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      CF = [].concat(KF, WF, tF);

    function qF(FF) {
      const jF = FF.regex,
        pF = HF,
        qF = "<>",
        gF = "</>",
        iF = {
          Dq: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, jF) => {
            const pF = FF[0].length + FF.index,
              HF = FF.input[pF];
            if ("<" === HF || "," === HF) return void jF.ignoreMatch();
            let oF;
            ">" === HF && (((FF, jF) => {
              let {
                after: pF
              } = jF;
              const HF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(HF, pF)
            })(FF, {
              after: pF
            }) || jF.ignoreMatch());
            const vF = FF.input.substring(pF);
            ((oF = vF.match(/^\s*=/)) || (oF = vF.match(/^\s+extends\s+/)) && 0 === oF.index) && jF.ignoreMatch()
          }
        },
        lF = {
          $pattern: HF,
          keyword: oF,
          literal: vF,
          built_in: CF,
          "variable.language": zF
        },
        sF = "[0-9](_?[0-9])*",
        ZF = `\\.(${sF})`,
        yF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        JF = {
          className: "number",
          variants: [{
            Dq: `(\\b(${yF})((${ZF})|\\.)?|(${ZF}))[eE][+-]?(${sF})\\b`
          }, {
            Dq: `\\b(${yF})\\b((${ZF})\\b|\\.)?|(${ZF})\\b`
          }, {
            Dq: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Dq: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Dq: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Dq: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Dq: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RF = {
          className: "subst",
          Dq: "\\$\\{",
          end: "\\}",
          keywords: lF,
          contains: []
        },
        DF = {
          Dq: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "xml"
          }
        },
        hF = {
          Dq: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "css"
          }
        },
        bF = {
          Dq: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, RF],
            subLanguage: "graphql"
          }
        },
        OF = {
          className: "string",
          Dq: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, RF]
        },
        YF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Dq: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Dq: "@[A-Za-z]+"
              }, {
                className: "type",
                Dq: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Dq: pF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Dq: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        XF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, DF, hF, bF, OF, {
          match: /\$\d+/
        }, JF];
      RF.contains = XF.concat({
        Dq: /\{/,
        end: /\}/,
        keywords: lF,
        contains: ["self"].concat(XF)
      });
      const QF = [].concat(YF, RF.contains),
        mF = QF.concat([{
          Dq: /(\s*)\(/,
          end: /\)/,
          keywords: lF,
          contains: ["self"].concat(QF)
        }]),
        IF = {
          className: "params",
          Dq: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: lF,
          contains: mF
        },
        MF = {
          variants: [{
            match: [/class/, /\s+/, pF, /\s+/, /extends/, /\s+/, jF.concat(pF, "(", jF.concat(/\./, pF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, pF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        TF = {
          relevance: 0,
          match: jF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...WF, ...tF]
          }
        },
        LF = {
          variants: [{
            match: [/function/, /\s+/, pF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [IF],
          illegal: /%/
        };
      const xF = {
        match: jF.concat(/\b/, (fF = [...KF, "super", "import"].map((FF => `${FF}\\s*\\(`)), jF.concat("(?!", fF.join("|"), ")")), pF, jF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fF;
      const aF = {
          Dq: jF.concat(/\./, jF.lookahead(jF.concat(pF, /(?![0-9A-Za-z$_(])/))),
          end: pF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        VF = {
          match: [/get|set/, /\s+/, pF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Dq: /\(\)/
          }, IF]
        },
        EF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        dF = {
          match: [/const|var|let/, /\s+/, pF, /\s*/, /=\s*/, /(async\s*)?/, jF.lookahead(EF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [IF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: lF,
        exports: {
          PARAMS_CONTAINS: mF,
          CLASS_REFERENCE: TF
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
          Dq: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, DF, hF, bF, OF, YF, {
          match: /\$\d+/
        }, JF, TF, {
          scope: "attr",
          match: pF + jF.lookahead(":"),
          relevance: 0
        }, dF, {
          Dq: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [YF, FF.REGEXP_MODE, {
            className: "function",
            Dq: EF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Dq: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Dq: /\(\s*\)/,
                skip: !0
              }, {
                Dq: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: lF,
                contains: mF
              }]
            }]
          }, {
            Dq: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Dq: qF,
              end: gF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Dq: iF.Dq,
              "on:begin": iF.isTrulyOpeningTag,
              end: iF.end
            }],
            subLanguage: "xml",
            contains: [{
              Dq: iF.Dq,
              end: iF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, LF, {
          beginKeywords: "while if switch catch for"
        }, {
          Dq: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [IF, FF.inherit(FF.TITLE_MODE, {
            Dq: pF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, aF, {
          match: "\\$" + pF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [IF]
        }, xF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, MF, VF, {
          match: /\$[(.]/
        }]
      }
    }

    function gF(FF) {
      const jF = FF.regex,
        pF = qF(FF),
        WF = HF,
        tF = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        KF = {
          Dq: [/namespace/, /\s+/, FF.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        gF = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: tF
          },
          contains: [pF.exports.CLASS_REFERENCE]
        },
        iF = {
          $pattern: HF,
          keyword: oF.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: vF,
          built_in: CF.concat(tF),
          "variable.language": zF
        },
        lF = {
          className: "meta",
          Dq: "@" + WF
        },
        sF = (FF, jF, pF) => {
          const HF = FF.contains.findIndex((FF => FF.label === jF));
          if (-1 === HF) throw new Error("can not find mode to replace");
          FF.contains.splice(HF, 1, pF)
        };
      Object.assign(pF.keywords, iF), pF.exports.PARAMS_CONTAINS.push(lF);
      const ZF = pF.contains.find((FF => "attr" === FF.scope)),
        yF = Object.assign({}, ZF, {
          match: jF.concat(WF, jF.lookahead(/\s*\?:/))
        });
      pF.exports.PARAMS_CONTAINS.push([pF.exports.CLASS_REFERENCE, ZF, yF]), pF.contains = pF.contains.concat([lF, KF, gF, yF]), sF(pF, "shebang", FF.SHEBANG()), sF(pF, "use_strict", {
        className: "meta",
        relevance: 10,
        Dq: /^\s*['"]use strict['"]/
      });
      return pF.contains.find((FF => "func.def" === FF.label)).relevance = 0, Object.assign(pF, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), pF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);