export const id = 96;
export const ids = [96];
export const modules = {
  5853: CC => {
    function DC(CC) {
      return CC instanceof Map ? CC.clear = CC.delete = CC.set = function() {
        throw new Error("map is read-only")
      } : CC instanceof Set && (CC.add = CC.clear = CC.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(CC), Object.getOwnPropertyNames(CC).forEach((lC => {
        const oC = CC[lC],
          aC = typeof oC;
        "object" !== aC && "function" !== aC || Object.isFrozen(oC) || DC(oC)
      })), CC
    }
    class lC {
      constructor(CC) {
        void 0 === CC.data && (CC.data = {}), this.data = CC.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function oC(CC) {
      return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function aC(CC) {
      const DC = Object.create(null);
      for (const PC in CC) DC[PC] = CC[PC];
      for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
      return oC.forEach((function(CC) {
        for (const lC in CC) DC[lC] = CC[lC]
      })), DC
    }
    const PC = CC => !!CC.scope;
    class AC {
      constructor(CC, DC) {
        this.buffer = "", this.classPrefix = DC.classPrefix, CC.walk(this)
      }
      addText(CC) {
        this.buffer += oC(CC)
      }
      openNode(CC) {
        if (!PC(CC)) return;
        const DC = ((CC, DC) => {
          let {
            prefix: lC
          } = DC;
          if (CC.startsWith("language:")) return CC.replace("language:", "language-");
          if (CC.includes(".")) {
            const DC = CC.split(".");
            return [`${lC}${DC.shift()}`, ...DC.map(((CC, DC) => `${CC}${"_".repeat(DC+1)}`))].join(" ")
          }
          return `${lC}${CC}`
        })(CC.scope, {
          prefix: this.classPrefix
        });
        this.span(DC)
      }
      closeNode(CC) {
        PC(CC) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(CC) {
        this.buffer += `<span class="${CC}">`
      }
    }
    const KC = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DC = {
        children: []
      };
      return Object.assign(DC, CC), DC
    };
    class LC {
      constructor() {
        this.sE = KC(), this.stack = [this.sE]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.sE
      }
      add(CC) {
        this.top.children.push(CC)
      }
      openNode(CC) {
        const DC = KC({
          scope: CC
        });
        this.add(DC), this.stack.push(DC)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.sE, null, 4)
      }
      walk(CC) {
        return this.constructor._walk(CC, this.sE)
      }
      static _walk(CC, DC) {
        return "string" === typeof DC ? CC.addText(DC) : DC.children && (CC.openNode(DC), DC.children.forEach((DC => this._walk(CC, DC))), CC.closeNode(DC)), CC
      }
      static _collapse(CC) {
        "string" !== typeof CC && CC.children && (CC.children.every((CC => "string" === typeof CC)) ? CC.children = [CC.children.join("")] : CC.children.forEach((CC => {
          LC._collapse(CC)
        })))
      }
    }
    class vC extends LC {
      constructor(CC) {
        super(), this.options = CC
      }
      addText(CC) {
        "" !== CC && this.add(CC)
      }
      startScope(CC) {
        this.openNode(CC)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(CC, DC) {
        const lC = CC.root;
        DC && (lC.scope = `language:${DC}`), this.add(lC)
      }
      toHTML() {
        return new AC(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function bC(CC) {
      return CC ? "string" === typeof CC ? CC : CC.source : null
    }

    function cC(CC) {
      return QC("(?=", CC, ")")
    }

    function hC(CC) {
      return QC("(?:", CC, ")*")
    }

    function kC(CC) {
      return QC("(?:", CC, ")?")
    }

    function QC() {
      for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
      return DC.map((CC => bC(CC))).join("")
    }

    function rC() {
      for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
      const oC = function(CC) {
        const DC = CC[CC.length - 1];
        return "object" === typeof DC && DC.constructor === Object ? (CC.splice(CC.length - 1, 1), DC) : {}
      }(DC);
      return "(" + (oC.capture ? "" : "?:") + DC.map((CC => bC(CC))).join("|") + ")"
    }

    function yC(CC) {
      return new RegExp(CC.toString() + "|").exec("").length - 1
    }
    const iC = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function XC(CC, DC) {
      let {
        joinWith: lC
      } = DC, oC = 0;
      return CC.map((CC => {
        oC += 1;
        const DC = oC;
        let lC = bC(CC),
          aC = "";
        for (; lC.length > 0;) {
          const CC = iC.exec(lC);
          if (!CC) {
            aC += lC;
            break
          }
          aC += lC.substring(0, CC.index), lC = lC.substring(CC.index + CC[0].length), "\\" === CC[0][0] && CC[1] ? aC += "\\" + String(Number(CC[1]) + DC) : (aC += CC[0], "(" === CC[0] && oC++)
        }
        return aC
      })).map((CC => `(${CC})`)).join(lC)
    }
    const RC = "[a-zA-Z]\\w*",
      EC = "[a-zA-Z_]\\w*",
      xC = "\\b\\d+(\\.\\d+)?",
      nC = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      wC = "\\b(0b[01]+)",
      uC = {
        rc: "\\\\[\\s\\S]",
        relevance: 0
      },
      jC = {
        scope: "string",
        rc: "'",
        end: "'",
        illegal: "\\n",
        contains: [uC]
      },
      SC = {
        scope: "string",
        rc: '"',
        end: '"',
        illegal: "\\n",
        contains: [uC]
      },
      BC = function(CC, DC) {
        const lC = aC({
          scope: "comment",
          rc: CC,
          end: DC,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        lC.contains.push({
          scope: "doctag",
          rc: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const oC = rC("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return lC.contains.push({
          rc: QC(/[ ]+/, "(", oC, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), lC
      },
      sC = BC("//", "$"),
      ZC = BC("/\\*", "\\*/"),
      UC = BC("#", "$"),
      TC = {
        scope: "number",
        rc: xC,
        relevance: 0
      },
      dC = {
        scope: "number",
        rc: nC,
        relevance: 0
      },
      MC = {
        scope: "number",
        rc: wC,
        relevance: 0
      },
      IC = {
        scope: "regexp",
        rc: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [uC, {
          rc: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [uC]
        }]
      },
      eC = {
        scope: "title",
        rc: RC,
        relevance: 0
      },
      qC = {
        scope: "title",
        rc: EC,
        relevance: 0
      },
      tC = {
        rc: "\\.\\s*" + EC,
        relevance: 0
      };
    var FC = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: jC,
      BACKSLASH_ESCAPE: uC,
      BINARY_NUMBER_MODE: MC,
      BINARY_NUMBER_RE: wC,
      COMMENT: BC,
      C_BLOCK_COMMENT_MODE: ZC,
      C_LINE_COMMENT_MODE: sC,
      C_NUMBER_MODE: dC,
      C_NUMBER_RE: nC,
      END_SAME_AS_BEGIN: function(CC) {
        return Object.assign(CC, {
          "on:begin": (CC, DC) => {
            DC.data._beginMatch = CC[1]
          },
          "on:end": (CC, DC) => {
            DC.data._beginMatch !== CC[1] && DC.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: UC,
      IDENT_RE: RC,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: tC,
      NUMBER_MODE: TC,
      NUMBER_RE: xC,
      PHRASAL_WORDS_MODE: {
        rc: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: SC,
      REGEXP_MODE: IC,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const DC = /^#![ ]*\//;
        return CC.binary && (CC.rc = QC(DC, /.*\b/, CC.binary, /\b.*/)), aC({
          scope: "meta",
          rc: DC,
          end: /$/,
          relevance: 0,
          "on:begin": (CC, DC) => {
            0 !== CC.index && DC.ignoreMatch()
          }
        }, CC)
      },
      TITLE_MODE: eC,
      UNDERSCORE_IDENT_RE: EC,
      UNDERSCORE_TITLE_MODE: qC
    });

    function JC(CC, DC) {
      "." === CC.input[CC.index - 1] && DC.ignoreMatch()
    }

    function OC(CC, DC) {
      void 0 !== CC.className && (CC.scope = CC.className, delete CC.className)
    }

    function VC(CC, DC) {
      DC && CC.beginKeywords && (CC.rc = "\\b(" + CC.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", CC.__beforeBegin = JC, CC.keywords = CC.keywords || CC.beginKeywords, delete CC.beginKeywords, void 0 === CC.relevance && (CC.relevance = 0))
    }

    function HC(CC, DC) {
      Array.isArray(CC.illegal) && (CC.illegal = rC(...CC.illegal))
    }

    function WC(CC, DC) {
      if (CC.match) {
        if (CC.rc || CC.end) throw new Error("begin & end are not supported with match");
        CC.rc = CC.match, delete CC.match
      }
    }

    function mC(CC, DC) {
      void 0 === CC.relevance && (CC.relevance = 1)
    }
    const fC = (CC, DC) => {
        if (!CC.beforeMatch) return;
        if (CC.starts) throw new Error("beforeMatch cannot be used with starts");
        const lC = Object.assign({}, CC);
        Object.keys(CC).forEach((DC => {
          delete CC[DC]
        })), CC.keywords = lC.keywords, CC.rc = QC(lC.beforeMatch, cC(lC.rc)), CC.starts = {
          relevance: 0,
          contains: [Object.assign(lC, {
            endsParent: !0
          })]
        }, CC.relevance = 0, delete lC.beforeMatch
      },
      GC = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function gC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const oC = Object.create(null);
      return "string" === typeof CC ? aC(lC, CC.split(" ")) : Array.isArray(CC) ? aC(lC, CC) : Object.keys(CC).forEach((function(lC) {
        Object.assign(oC, gC(CC[lC], DC, lC))
      })), oC;

      function aC(CC, lC) {
        DC && (lC = lC.map((CC => CC.toLowerCase()))), lC.forEach((function(DC) {
          const lC = DC.split("|");
          oC[lC[0]] = [CC, zC(lC[0], lC[1])]
        }))
      }
    }

    function zC(CC, DC) {
      return DC ? Number(DC) : function(CC) {
        return GC.includes(CC.toLowerCase())
      }(CC) ? 0 : 1
    }
    const YC = {},
      NC = CC => {
        console.error(CC)
      },
      pC = function(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        console.log(`WARN: ${CC}`, ...lC)
      },
      CD = (CC, DC) => {
        YC[`${CC}/${DC}`] || (console.log(`Deprecated as of ${CC}. ${DC}`), YC[`${CC}/${DC}`] = !0)
      },
      DD = new Error;

    function lD(CC, DC, lC) {
      let {
        key: oC
      } = lC, aC = 0;
      const PC = CC[oC],
        AC = {},
        KC = {};
      for (let LC = 1; LC <= DC.length; LC++) KC[LC + aC] = PC[LC], AC[LC + aC] = !0, aC += yC(DC[LC - 1]);
      CC[oC] = KC, CC[oC]._emit = AC, CC[oC]._multi = !0
    }

    function oD(CC) {
      ! function(CC) {
        CC.scope && "object" === typeof CC.scope && null !== CC.scope && (CC.beginScope = CC.scope, delete CC.scope)
      }(CC), "string" === typeof CC.beginScope && (CC.beginScope = {
          _wrap: CC.beginScope
        }), "string" === typeof CC.endScope && (CC.endScope = {
          _wrap: CC.endScope
        }),
        function(CC) {
          if (Array.isArray(CC.rc)) {
            if (CC.skip || CC.excludeBegin || CC.returnBegin) throw NC("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), DD;
            if ("object" !== typeof CC.beginScope || null === CC.beginScope) throw NC("beginScope must be object"), DD;
            lD(CC, CC.rc, {
              key: "beginScope"
            }), CC.rc = XC(CC.rc, {
              joinWith: ""
            })
          }
        }(CC),
        function(CC) {
          if (Array.isArray(CC.end)) {
            if (CC.skip || CC.excludeEnd || CC.returnEnd) throw NC("skip, excludeEnd, returnEnd not compatible with endScope: {}"), DD;
            if ("object" !== typeof CC.endScope || null === CC.endScope) throw NC("endScope must be object"), DD;
            lD(CC, CC.end, {
              key: "endScope"
            }), CC.end = XC(CC.end, {
              joinWith: ""
            })
          }
        }(CC)
    }

    function aD(CC) {
      function DC(DC, lC) {
        return new RegExp(bC(DC), "m" + (CC.case_insensitive ? "i" : "") + (CC.unicodeRegex ? "u" : "") + (lC ? "g" : ""))
      }
      class lC {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(CC, DC) {
          DC.position = this.position++, this.matchIndexes[this.matchAt] = DC, this.regexes.push([DC, CC]), this.matchAt += yC(CC) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const CC = this.regexes.map((CC => CC[1]));
          this.matcherRe = DC(XC(CC, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(CC) {
          this.matcherRe.lastIndex = this.lastIndex;
          const DC = this.matcherRe.exec(CC);
          if (!DC) return null;
          const lC = DC.findIndex(((CC, DC) => DC > 0 && void 0 !== CC)),
            oC = this.matchIndexes[lC];
          return DC.splice(0, lC), Object.assign(DC, oC)
        }
      }
      class oC {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(CC) {
          if (this.multiRegexes[CC]) return this.multiRegexes[CC];
          const DC = new lC;
          return this.rules.slice(CC).forEach((CC => {
            let [lC, oC] = CC;
            return DC.addRule(lC, oC)
          })), DC.compile(), this.multiRegexes[CC] = DC, DC
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(CC, DC) {
          this.rules.push([CC, DC]), "rc" === DC.type && this.count++
        }
        exec(CC) {
          const DC = this.getMatcher(this.regexIndex);
          DC.lastIndex = this.lastIndex;
          let lC = DC.exec(CC);
          if (this.resumingScanAtSamePosition())
            if (lC && lC.index === this.lastIndex);
            else {
              const DC = this.getMatcher(0);
              DC.lastIndex = this.lastIndex + 1, lC = DC.exec(CC)
            } return lC && (this.regexIndex += lC.position + 1, this.regexIndex === this.count && this.considerAll()), lC
        }
      }
      if (CC.compilerExtensions || (CC.compilerExtensions = []), CC.contains && CC.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return CC.classNameAliases = aC(CC.classNameAliases || {}),
        function lC(PC, AC) {
          const KC = PC;
          if (PC.isCompiled) return KC;
          [OC, WC, oD, fC].forEach((CC => CC(PC, AC))), CC.compilerExtensions.forEach((CC => CC(PC, AC))), PC.__beforeBegin = null, [VC, HC, mC].forEach((CC => CC(PC, AC))), PC.isCompiled = !0;
          let LC = null;
          return "object" === typeof PC.keywords && PC.keywords.$pattern && (PC.keywords = Object.assign({}, PC.keywords), LC = PC.keywords.$pattern, delete PC.keywords.$pattern), LC = LC || /\w+/, PC.keywords && (PC.keywords = gC(PC.keywords, CC.case_insensitive)), KC.keywordPatternRe = DC(LC, !0), AC && (PC.rc || (PC.rc = /\B|\b/), KC.beginRe = DC(KC.rc), PC.end || PC.endsWithParent || (PC.end = /\B|\b/), PC.end && (KC.endRe = DC(KC.end)), KC.terminatorEnd = bC(KC.end) || "", PC.endsWithParent && AC.terminatorEnd && (KC.terminatorEnd += (PC.end ? "|" : "") + AC.terminatorEnd)), PC.illegal && (KC.illegalRe = DC(PC.illegal)), PC.contains || (PC.contains = []), PC.contains = [].concat(...PC.contains.map((function(CC) {
            return function(CC) {
              CC.variants && !CC.cachedVariants && (CC.cachedVariants = CC.variants.map((function(DC) {
                return aC(CC, {
                  variants: null
                }, DC)
              })));
              if (CC.cachedVariants) return CC.cachedVariants;
              if (PD(CC)) return aC(CC, {
                starts: CC.starts ? aC(CC.starts) : null
              });
              if (Object.isFrozen(CC)) return aC(CC);
              return CC
            }("self" === CC ? PC : CC)
          }))), PC.contains.forEach((function(CC) {
            lC(CC, KC)
          })), PC.starts && lC(PC.starts, AC), KC.matcher = function(CC) {
            const DC = new oC;
            return CC.contains.forEach((CC => DC.addRule(CC.rc, {
              rule: CC,
              type: "rc"
            }))), CC.terminatorEnd && DC.addRule(CC.terminatorEnd, {
              type: "end"
            }), CC.illegal && DC.addRule(CC.illegal, {
              type: "illegal"
            }), DC
          }(KC), KC
        }(CC)
    }

    function PD(CC) {
      return !!CC && (CC.endsWithParent || PD(CC.starts))
    }
    class AD extends Error {
      constructor(CC, DC) {
        super(CC), this.name = "HTMLInjectionError", this.html = DC
      }
    }
    const KD = oC,
      LD = aC,
      vD = Symbol("nomatch"),
      bD = function(CC) {
        const oC = Object.create(null),
          aC = Object.create(null),
          PC = [];
        let AC = !0;
        const KC = "Could not find the language '{}', did you forget to load/include a language module?",
          LC = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let bC = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: vC
        };

        function yC(CC) {
          return bC.noHighlightRe.test(CC)
        }

        function iC(CC, DC, lC) {
          let oC = "",
            aC = "";
          "object" === typeof DC ? (oC = CC, lC = DC.ignoreIllegals, aC = DC.language) : (CD("10.7.0", "highlight(lang, code, ...args) has been deprecated."), CD("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), aC = CC, oC = DC), void 0 === lC && (lC = !0);
          const PC = {
            code: oC,
            language: aC
          };
          SC("before:highlight", PC);
          const AC = PC.result ? PC.result : XC(PC.language, PC.code, lC);
          return AC.code = PC.code, SC("after:highlight", AC), AC
        }

        function XC(CC, DC, aC, PC) {
          const LC = Object.create(null);

          function vC() {
            if (!SC.keywords) return void sC.addText(ZC);
            let CC = 0;
            SC.keywordPatternRe.lastIndex = 0;
            let DC = SC.keywordPatternRe.exec(ZC),
              lC = "";
            for (; DC;) {
              lC += ZC.substring(CC, DC.index);
              const aC = nC.case_insensitive ? DC[0].toLowerCase() : DC[0],
                PC = (oC = aC, SC.keywords[oC]);
              if (PC) {
                const [CC, oC] = PC;
                if (sC.addText(lC), lC = "", LC[aC] = (LC[aC] || 0) + 1, LC[aC] <= 7 && (UC += oC), CC.startsWith("_")) lC += DC[0];
                else {
                  const lC = nC.classNameAliases[CC] || CC;
                  hC(DC[0], lC)
                }
              } else lC += DC[0];
              CC = SC.keywordPatternRe.lastIndex, DC = SC.keywordPatternRe.exec(ZC)
            }
            var oC;
            lC += ZC.substring(CC), sC.addText(lC)
          }

          function cC() {
            null != SC.subLanguage ? function() {
              if ("" === ZC) return;
              let CC = null;
              if ("string" === typeof SC.subLanguage) {
                if (!oC[SC.subLanguage]) return void sC.addText(ZC);
                CC = XC(SC.subLanguage, ZC, !0, BC[SC.subLanguage]), BC[SC.subLanguage] = CC._top
              } else CC = RC(ZC, SC.subLanguage.length ? SC.subLanguage : null);
              SC.relevance > 0 && (UC += CC.relevance), sC.__addSublanguage(CC._emitter, CC.language)
            }() : vC(), ZC = ""
          }

          function hC(CC, DC) {
            "" !== CC && (sC.startScope(DC), sC.addText(CC), sC.endScope())
          }

          function kC(CC, DC) {
            let lC = 1;
            const oC = DC.length - 1;
            for (; lC <= oC;) {
              if (!CC._emit[lC]) {
                lC++;
                continue
              }
              const oC = nC.classNameAliases[CC[lC]] || CC[lC],
                aC = DC[lC];
              oC ? hC(aC, oC) : (ZC = aC, vC(), ZC = ""), lC++
            }
          }

          function QC(CC, DC) {
            return CC.scope && "string" === typeof CC.scope && sC.openNode(nC.classNameAliases[CC.scope] || CC.scope), CC.beginScope && (CC.beginScope._wrap ? (hC(ZC, nC.classNameAliases[CC.beginScope._wrap] || CC.beginScope._wrap), ZC = "") : CC.beginScope._multi && (kC(CC.beginScope, DC), ZC = "")), SC = Object.create(CC, {
              parent: {
                value: SC
              }
            }), SC
          }

          function rC(CC, DC, oC) {
            let aC = function(CC, DC) {
              const lC = CC && CC.exec(DC);
              return lC && 0 === lC.index
            }(CC.endRe, oC);
            if (aC) {
              if (CC["on:end"]) {
                const oC = new lC(CC);
                CC["on:end"](DC, oC), oC.isMatchIgnored && (aC = !1)
              }
              if (aC) {
                for (; CC.endsParent && CC.parent;) CC = CC.parent;
                return CC
              }
            }
            if (CC.endsWithParent) return rC(CC.parent, DC, oC)
          }

          function yC(CC) {
            return 0 === SC.matcher.regexIndex ? (ZC += CC[0], 1) : (MC = !0, 0)
          }

          function iC(CC) {
            const lC = CC[0],
              oC = DC.substring(CC.index),
              aC = rC(SC, CC, oC);
            if (!aC) return vD;
            const PC = SC;
            SC.endScope && SC.endScope._wrap ? (cC(), hC(lC, SC.endScope._wrap)) : SC.endScope && SC.endScope._multi ? (cC(), kC(SC.endScope, CC)) : PC.skip ? ZC += lC : (PC.returnEnd || PC.excludeEnd || (ZC += lC), cC(), PC.excludeEnd && (ZC = lC));
            do {
              SC.scope && sC.closeNode(), SC.skip || SC.subLanguage || (UC += SC.relevance), SC = SC.parent
            } while (SC !== aC.parent);
            return aC.starts && QC(aC.starts, CC), PC.returnEnd ? 0 : lC.length
          }
          let EC = {};

          function xC(oC, PC) {
            const KC = PC && PC[0];
            if (ZC += oC, null == KC) return cC(), 0;
            if ("rc" === EC.type && "end" === PC.type && EC.index === PC.index && "" === KC) {
              if (ZC += DC.slice(PC.index, PC.index + 1), !AC) {
                const DC = new Error(`0 width match regex (${CC})`);
                throw DC.languageName = CC, DC.badRule = EC.rule, DC
              }
              return 1
            }
            if (EC = PC, "rc" === PC.type) return function(CC) {
              const DC = CC[0],
                oC = CC.rule,
                aC = new lC(oC),
                PC = [oC.__beforeBegin, oC["on:begin"]];
              for (const lC of PC)
                if (lC && (lC(CC, aC), aC.isMatchIgnored)) return yC(DC);
              return oC.skip ? ZC += DC : (oC.excludeBegin && (ZC += DC), cC(), oC.returnBegin || oC.excludeBegin || (ZC = DC)), QC(oC, CC), oC.returnBegin ? 0 : DC.length
            }(PC);
            if ("illegal" === PC.type && !aC) {
              const CC = new Error('Illegal lexeme "' + KC + '" for mode "' + (SC.scope || "<unnamed>") + '"');
              throw CC.mode = SC, CC
            }
            if ("end" === PC.type) {
              const CC = iC(PC);
              if (CC !== vD) return CC
            }
            if ("illegal" === PC.type && "" === KC) return ZC += "\n", 1;
            if (dC > 1e5 && dC > 3 * PC.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return ZC += KC, KC.length
          }
          const nC = wC(CC);
          if (!nC) throw NC(KC.replace("{}", CC)), new Error('Unknown language: "' + CC + '"');
          const uC = aD(nC);
          let jC = "",
            SC = PC || uC;
          const BC = {},
            sC = new bC.__emitter(bC);
          ! function() {
            const CC = [];
            for (let DC = SC; DC !== nC; DC = DC.parent) DC.scope && CC.unshift(DC.scope);
            CC.forEach((CC => sC.openNode(CC)))
          }();
          let ZC = "",
            UC = 0,
            TC = 0,
            dC = 0,
            MC = !1;
          try {
            if (nC.__emitTokens) nC.__emitTokens(DC, sC);
            else {
              for (SC.matcher.considerAll();;) {
                dC++, MC ? MC = !1 : SC.matcher.considerAll(), SC.matcher.lastIndex = TC;
                const CC = SC.matcher.exec(DC);
                if (!CC) break;
                const lC = xC(DC.substring(TC, CC.index), CC);
                TC = CC.index + lC
              }
              xC(DC.substring(TC))
            }
            return sC.finalize(), jC = sC.toHTML(), {
              language: CC,
              value: jC,
              relevance: UC,
              illegal: !1,
              _emitter: sC,
              _top: SC
            }
          } catch (IC) {
            if (IC.message && IC.message.includes("Illegal")) return {
              language: CC,
              value: KD(DC),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: IC.message,
                index: TC,
                context: DC.slice(TC - 100, TC + 100),
                mode: IC.mode,
                resultSoFar: jC
              },
              _emitter: sC
            };
            if (AC) return {
              language: CC,
              value: KD(DC),
              illegal: !1,
              relevance: 0,
              errorRaised: IC,
              _emitter: sC,
              _top: SC
            };
            throw IC
          }
        }

        function RC(CC, DC) {
          DC = DC || bC.languages || Object.keys(oC);
          const lC = function(CC) {
              const DC = {
                value: KD(CC),
                illegal: !1,
                relevance: 0,
                _top: LC,
                _emitter: new bC.__emitter(bC)
              };
              return DC._emitter.addText(CC), DC
            }(CC),
            aC = DC.filter(wC).filter(jC).map((DC => XC(DC, CC, !1)));
          aC.unshift(lC);
          const PC = aC.sort(((CC, DC) => {
              if (CC.relevance !== DC.relevance) return DC.relevance - CC.relevance;
              if (CC.language && DC.language) {
                if (wC(CC.language).supersetOf === DC.language) return 1;
                if (wC(DC.language).supersetOf === CC.language) return -1
              }
              return 0
            })),
            [AC, KC] = PC,
            vC = AC;
          return vC.secondBest = KC, vC
        }

        function EC(CC) {
          let DC = null;
          const lC = function(CC) {
            let DC = CC.className + " ";
            DC += CC.parentNode ? CC.parentNode.className : "";
            const lC = bC.languageDetectRe.exec(DC);
            if (lC) {
              const DC = wC(lC[1]);
              return DC || (pC(KC.replace("{}", lC[1])), pC("Falling back to no-highlight mode for this block.", CC)), DC ? lC[1] : "no-highlight"
            }
            return DC.split(/\s+/).find((CC => yC(CC) || wC(CC)))
          }(CC);
          if (yC(lC)) return;
          if (SC("before:highlightElement", {
              el: CC,
              language: lC
            }), CC.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", CC);
          if (CC.children.length > 0 && (bC.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(CC)), bC.throwUnescapedHTML)) {
            throw new AD("One of your code blocks includes unescaped HTML.", CC.innerHTML)
          }
          DC = CC;
          const oC = DC.textContent,
            PC = lC ? iC(oC, {
              language: lC,
              ignoreIllegals: !0
            }) : RC(oC);
          CC.innerHTML = PC.value, CC.dataset.highlighted = "yes",
            function(CC, DC, lC) {
              const oC = DC && aC[DC] || lC;
              CC.classList.add("hljs"), CC.classList.add(`language-${oC}`)
            }(CC, lC, PC.language), CC.result = {
              language: PC.language,
              re: PC.relevance,
              relevance: PC.relevance
            }, PC.secondBest && (CC.secondBest = {
              language: PC.secondBest.language,
              relevance: PC.secondBest.relevance
            }), SC("after:highlightElement", {
              el: CC,
              result: PC,
              text: oC
            })
        }
        let xC = !1;

        function nC() {
          if ("loading" === document.readyState) return xC || window.addEventListener("DOMContentLoaded", (function() {
            nC()
          }), !1), void(xC = !0);
          document.querySelectorAll(bC.cssSelector).forEach(EC)
        }

        function wC(CC) {
          return CC = (CC || "").toLowerCase(), oC[CC] || oC[aC[CC]]
        }

        function uC(CC, DC) {
          let {
            languageName: lC
          } = DC;
          "string" === typeof CC && (CC = [CC]), CC.forEach((CC => {
            aC[CC.toLowerCase()] = lC
          }))
        }

        function jC(CC) {
          const DC = wC(CC);
          return DC && !DC.disableAutodetect
        }

        function SC(CC, DC) {
          const lC = CC;
          PC.forEach((function(CC) {
            CC[lC] && CC[lC](DC)
          }))
        }
        Object.assign(CC, {
          highlight: iC,
          highlightAuto: RC,
          highlightAll: nC,
          highlightElement: EC,
          highlightBlock: function(CC) {
            return CD("10.7.0", "highlightBlock will be removed entirely in v12.0"), CD("10.7.0", "Please use highlightElement now."), EC(CC)
          },
          configure: function(CC) {
            bC = LD(bC, CC)
          },
          initHighlighting: () => {
            nC(), CD("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            nC(), CD("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(DC, lC) {
            let aC = null;
            try {
              aC = lC(CC)
            } catch (PC) {
              if (NC("Language definition for '{}' could not be registered.".replace("{}", DC)), !AC) throw PC;
              NC(PC), aC = LC
            }
            aC.name || (aC.name = DC), oC[DC] = aC, aC.rawDefinition = lC.bind(null, CC), aC.aliases && uC(aC.aliases, {
              languageName: DC
            })
          },
          unregisterLanguage: function(CC) {
            delete oC[CC];
            for (const DC of Object.keys(aC)) aC[DC] === CC && delete aC[DC]
          },
          listLanguages: function() {
            return Object.keys(oC)
          },
          getLanguage: wC,
          registerAliases: uC,
          autoDetection: jC,
          inherit: LD,
          addPlugin: function(CC) {
            ! function(CC) {
              CC["before:highlightBlock"] && !CC["before:highlightElement"] && (CC["before:highlightElement"] = DC => {
                CC["before:highlightBlock"](Object.assign({
                  block: DC.el
                }, DC))
              }), CC["after:highlightBlock"] && !CC["after:highlightElement"] && (CC["after:highlightElement"] = DC => {
                CC["after:highlightBlock"](Object.assign({
                  block: DC.el
                }, DC))
              })
            }(CC), PC.push(CC)
          },
          removePlugin: function(CC) {
            const DC = PC.indexOf(CC); - 1 !== DC && PC.splice(DC, 1)
          }
        }), CC.debugMode = function() {
          AC = !1
        }, CC.safeMode = function() {
          AC = !0
        }, CC.versionString = "11.11.1", CC.regex = {
          concat: QC,
          lookahead: cC,
          either: rC,
          optional: kC,
          anyNumberOfTimes: hC
        };
        for (const lC in FC) "object" === typeof FC[lC] && DC(FC[lC]);
        return Object.assign(CC, FC), CC
      },
      cD = bD({});
    cD.newInstance = () => bD({}), CC.exports = cD, cD.HighlightJS = cD, cD.default = cD
  },
  5845: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = lC(5853)
  },
  5862: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC
    });
    const oC = "[A-Za-z$_][0-9A-Za-z$_]*",
      aC = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      PC = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      AC = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KC = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      LC = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      vC = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      bC = [].concat(LC, AC, KC);

    function cC(CC) {
      const DC = CC.regex,
        lC = oC,
        cC = "<>",
        hC = "</>",
        kC = {
          rc: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (CC, DC) => {
            const lC = CC[0].length + CC.index,
              oC = CC.input[lC];
            if ("<" === oC || "," === oC) return void DC.ignoreMatch();
            let aC;
            ">" === oC && (((CC, DC) => {
              let {
                after: lC
              } = DC;
              const oC = "</" + CC[0].slice(1);
              return -1 !== CC.input.indexOf(oC, lC)
            })(CC, {
              after: lC
            }) || DC.ignoreMatch());
            const PC = CC.input.substring(lC);
            ((aC = PC.match(/^\s*=/)) || (aC = PC.match(/^\s+extends\s+/)) && 0 === aC.index) && DC.ignoreMatch()
          }
        },
        QC = {
          $pattern: oC,
          keyword: aC,
          literal: PC,
          built_in: bC,
          "variable.language": vC
        },
        rC = "[0-9](_?[0-9])*",
        yC = `\\.(${rC})`,
        iC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        XC = {
          className: "number",
          variants: [{
            rc: `(\\b(${iC})((${yC})|\\.)?|(${yC}))[eE][+-]?(${rC})\\b`
          }, {
            rc: `\\b(${iC})\\b((${yC})\\b|\\.)?|(${yC})\\b`
          }, {
            rc: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            rc: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            rc: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            rc: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            rc: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RC = {
          className: "subst",
          rc: "\\$\\{",
          end: "\\}",
          keywords: QC,
          contains: []
        },
        EC = {
          rc: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "xml"
          }
        },
        xC = {
          rc: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "css"
          }
        },
        nC = {
          rc: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "graphql"
          }
        },
        wC = {
          className: "string",
          rc: "`",
          end: "`",
          contains: [CC.BACKSLASH_ESCAPE, RC]
        },
        uC = {
          className: "comment",
          variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              rc: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                rc: "@[A-Za-z]+"
              }, {
                className: "type",
                rc: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                rc: lC + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                rc: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), CC.C_BLOCK_COMMENT_MODE, CC.C_LINE_COMMENT_MODE]
        },
        jC = [CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, EC, xC, nC, wC, {
          match: /\$\d+/
        }, XC];
      RC.contains = jC.concat({
        rc: /\{/,
        end: /\}/,
        keywords: QC,
        contains: ["self"].concat(jC)
      });
      const SC = [].concat(uC, RC.contains),
        BC = SC.concat([{
          rc: /(\s*)\(/,
          end: /\)/,
          keywords: QC,
          contains: ["self"].concat(SC)
        }]),
        sC = {
          className: "params",
          rc: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: QC,
          contains: BC
        },
        ZC = {
          variants: [{
            match: [/class/, /\s+/, lC, /\s+/, /extends/, /\s+/, DC.concat(lC, "(", DC.concat(/\./, lC), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, lC],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        UC = {
          relevance: 0,
          match: DC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...AC, ...KC]
          }
        },
        TC = {
          variants: [{
            match: [/function/, /\s+/, lC, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [sC],
          illegal: /%/
        };
      const dC = {
        match: DC.concat(/\b/, (MC = [...LC, "super", "import"].map((CC => `${CC}\\s*\\(`)), DC.concat("(?!", MC.join("|"), ")")), lC, DC.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MC;
      const IC = {
          rc: DC.concat(/\./, DC.lookahead(DC.concat(lC, /(?![0-9A-Za-z$_(])/))),
          end: lC,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        eC = {
          match: [/get|set/, /\s+/, lC, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            rc: /\(\)/
          }, sC]
        },
        qC = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + CC.UNDERSCORE_IDENT_RE + ")\\s*=>",
        tC = {
          match: [/const|var|let/, /\s+/, lC, /\s*/, /=\s*/, /(async\s*)?/, DC.lookahead(qC)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [sC]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: QC,
        exports: {
          PARAMS_CONTAINS: BC,
          CLASS_REFERENCE: UC
        },
        illegal: /#(?![$_A-z])/,
        contains: [CC.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          rc: /^\s*['"]use (strict|asm)['"]/
        }, CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, EC, xC, nC, wC, uC, {
          match: /\$\d+/
        }, XC, UC, {
          scope: "attr",
          match: lC + DC.lookahead(":"),
          relevance: 0
        }, tC, {
          rc: "(" + CC.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [uC, CC.REGEXP_MODE, {
            className: "function",
            rc: qC,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                rc: CC.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                rc: /\(\s*\)/,
                skip: !0
              }, {
                rc: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: QC,
                contains: BC
              }]
            }]
          }, {
            rc: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              rc: cC,
              end: hC
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              rc: kC.rc,
              "on:begin": kC.isTrulyOpeningTag,
              end: kC.end
            }],
            subLanguage: "xml",
            contains: [{
              rc: kC.rc,
              end: kC.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, TC, {
          beginKeywords: "while if switch catch for"
        }, {
          rc: "\\b(?!function)" + CC.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [sC, CC.inherit(CC.TITLE_MODE, {
            rc: lC,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, IC, {
          match: "\\$" + lC,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [sC]
        }, dC, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ZC, eC, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5865: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    const oC = "[A-Za-z$_][0-9A-Za-z$_]*",
      aC = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      PC = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      AC = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KC = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      LC = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      vC = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      bC = [].concat(LC, AC, KC);

    function cC(CC) {
      const DC = CC.regex,
        lC = oC,
        cC = "<>",
        hC = "</>",
        kC = {
          rc: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (CC, DC) => {
            const lC = CC[0].length + CC.index,
              oC = CC.input[lC];
            if ("<" === oC || "," === oC) return void DC.ignoreMatch();
            let aC;
            ">" === oC && (((CC, DC) => {
              let {
                after: lC
              } = DC;
              const oC = "</" + CC[0].slice(1);
              return -1 !== CC.input.indexOf(oC, lC)
            })(CC, {
              after: lC
            }) || DC.ignoreMatch());
            const PC = CC.input.substring(lC);
            ((aC = PC.match(/^\s*=/)) || (aC = PC.match(/^\s+extends\s+/)) && 0 === aC.index) && DC.ignoreMatch()
          }
        },
        QC = {
          $pattern: oC,
          keyword: aC,
          literal: PC,
          built_in: bC,
          "variable.language": vC
        },
        rC = "[0-9](_?[0-9])*",
        yC = `\\.(${rC})`,
        iC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        XC = {
          className: "number",
          variants: [{
            rc: `(\\b(${iC})((${yC})|\\.)?|(${yC}))[eE][+-]?(${rC})\\b`
          }, {
            rc: `\\b(${iC})\\b((${yC})\\b|\\.)?|(${yC})\\b`
          }, {
            rc: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            rc: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            rc: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            rc: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            rc: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RC = {
          className: "subst",
          rc: "\\$\\{",
          end: "\\}",
          keywords: QC,
          contains: []
        },
        EC = {
          rc: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "xml"
          }
        },
        xC = {
          rc: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "css"
          }
        },
        nC = {
          rc: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, RC],
            subLanguage: "graphql"
          }
        },
        wC = {
          className: "string",
          rc: "`",
          end: "`",
          contains: [CC.BACKSLASH_ESCAPE, RC]
        },
        uC = {
          className: "comment",
          variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              rc: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                rc: "@[A-Za-z]+"
              }, {
                className: "type",
                rc: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                rc: lC + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                rc: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), CC.C_BLOCK_COMMENT_MODE, CC.C_LINE_COMMENT_MODE]
        },
        jC = [CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, EC, xC, nC, wC, {
          match: /\$\d+/
        }, XC];
      RC.contains = jC.concat({
        rc: /\{/,
        end: /\}/,
        keywords: QC,
        contains: ["self"].concat(jC)
      });
      const SC = [].concat(uC, RC.contains),
        BC = SC.concat([{
          rc: /(\s*)\(/,
          end: /\)/,
          keywords: QC,
          contains: ["self"].concat(SC)
        }]),
        sC = {
          className: "params",
          rc: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: QC,
          contains: BC
        },
        ZC = {
          variants: [{
            match: [/class/, /\s+/, lC, /\s+/, /extends/, /\s+/, DC.concat(lC, "(", DC.concat(/\./, lC), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, lC],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        UC = {
          relevance: 0,
          match: DC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...AC, ...KC]
          }
        },
        TC = {
          variants: [{
            match: [/function/, /\s+/, lC, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [sC],
          illegal: /%/
        };
      const dC = {
        match: DC.concat(/\b/, (MC = [...LC, "super", "import"].map((CC => `${CC}\\s*\\(`)), DC.concat("(?!", MC.join("|"), ")")), lC, DC.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MC;
      const IC = {
          rc: DC.concat(/\./, DC.lookahead(DC.concat(lC, /(?![0-9A-Za-z$_(])/))),
          end: lC,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        eC = {
          match: [/get|set/, /\s+/, lC, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            rc: /\(\)/
          }, sC]
        },
        qC = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + CC.UNDERSCORE_IDENT_RE + ")\\s*=>",
        tC = {
          match: [/const|var|let/, /\s+/, lC, /\s*/, /=\s*/, /(async\s*)?/, DC.lookahead(qC)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [sC]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: QC,
        exports: {
          PARAMS_CONTAINS: BC,
          CLASS_REFERENCE: UC
        },
        illegal: /#(?![$_A-z])/,
        contains: [CC.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          rc: /^\s*['"]use (strict|asm)['"]/
        }, CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, EC, xC, nC, wC, uC, {
          match: /\$\d+/
        }, XC, UC, {
          scope: "attr",
          match: lC + DC.lookahead(":"),
          relevance: 0
        }, tC, {
          rc: "(" + CC.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [uC, CC.REGEXP_MODE, {
            className: "function",
            rc: qC,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                rc: CC.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                rc: /\(\s*\)/,
                skip: !0
              }, {
                rc: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: QC,
                contains: BC
              }]
            }]
          }, {
            rc: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              rc: cC,
              end: hC
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              rc: kC.rc,
              "on:begin": kC.isTrulyOpeningTag,
              end: kC.end
            }],
            subLanguage: "xml",
            contains: [{
              rc: kC.rc,
              end: kC.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, TC, {
          beginKeywords: "while if switch catch for"
        }, {
          rc: "\\b(?!function)" + CC.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [sC, CC.inherit(CC.TITLE_MODE, {
            rc: lC,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, IC, {
          match: "\\$" + lC,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [sC]
        }, dC, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ZC, eC, {
          match: /\$[(.]/
        }]
      }
    }

    function hC(CC) {
      const DC = CC.regex,
        lC = cC(CC),
        AC = oC,
        KC = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        LC = {
          rc: [/namespace/, /\s+/, CC.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        hC = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: KC
          },
          contains: [lC.exports.CLASS_REFERENCE]
        },
        kC = {
          $pattern: oC,
          keyword: aC.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: PC,
          built_in: bC.concat(KC),
          "variable.language": vC
        },
        QC = {
          className: "meta",
          rc: "@" + AC
        },
        rC = (CC, DC, lC) => {
          const oC = CC.contains.findIndex((CC => CC.label === DC));
          if (-1 === oC) throw new Error("can not find mode to replace");
          CC.contains.splice(oC, 1, lC)
        };
      Object.assign(lC.keywords, kC), lC.exports.PARAMS_CONTAINS.push(QC);
      const yC = lC.contains.find((CC => "attr" === CC.scope)),
        iC = Object.assign({}, yC, {
          match: DC.concat(AC, DC.lookahead(/\s*\?:/))
        });
      lC.exports.PARAMS_CONTAINS.push([lC.exports.CLASS_REFERENCE, yC, iC]), lC.contains = lC.contains.concat([QC, LC, hC, iC]), rC(lC, "shebang", CC.SHEBANG()), rC(lC, "use_strict", {
        className: "meta",
        relevance: 10,
        rc: /^\s*['"]use strict['"]/
      });
      return lC.contains.find((CC => "func.def" === CC.label)).relevance = 0, Object.assign(lC, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), lC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);