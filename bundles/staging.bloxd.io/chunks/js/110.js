export const id = 110;
export const ids = [110];
export const modules = {
  7186: OO => {
    function yO(OO) {
      return OO instanceof Map ? OO.clear = OO.delete = OO.set = function() {
        throw new Error("map is read-only")
      } : OO instanceof Set && (OO.add = OO.clear = OO.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(OO), Object.getOwnPropertyNames(OO).forEach((EO => {
        const kO = OO[EO],
          LO = typeof kO;
        "object" !== LO && "function" !== LO || Object.isFrozen(kO) || yO(kO)
      })), OO
    }
    class EO {
      constructor(OO) {
        void 0 === OO.data && (OO.data = {}), this.data = OO.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function kO(OO) {
      return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function LO(OO) {
      const yO = Object.create(null);
      for (const zO in OO) yO[zO] = OO[zO];
      for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
      return kO.forEach((function(OO) {
        for (const EO in OO) yO[EO] = OO[EO]
      })), yO
    }
    const zO = OO => !!OO.scope;
    class nO {
      constructor(OO, yO) {
        this.buffer = "", this.classPrefix = yO.classPrefix, OO.walk(this)
      }
      addText(OO) {
        this.buffer += kO(OO)
      }
      openNode(OO) {
        if (!zO(OO)) return;
        const yO = ((OO, yO) => {
          let {
            prefix: EO
          } = yO;
          if (OO.startsWith("language:")) return OO.replace("language:", "language-");
          if (OO.includes(".")) {
            const yO = OO.split(".");
            return [`${EO}${yO.shift()}`, ...yO.map(((OO, yO) => `${OO}${"_".repeat(yO+1)}`))].join(" ")
          }
          return `${EO}${OO}`
        })(OO.scope, {
          prefix: this.classPrefix
        });
        this.span(yO)
      }
      closeNode(OO) {
        zO(OO) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(OO) {
        this.buffer += `<span class="${OO}">`
      }
    }
    const dO = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const yO = {
        children: []
      };
      return Object.assign(yO, OO), yO
    };
    class BO {
      constructor() {
        this.jR = dO(), this.stack = [this.jR]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.jR
      }
      add(OO) {
        this.top.children.push(OO)
      }
      openNode(OO) {
        const yO = dO({
          scope: OO
        });
        this.add(yO), this.stack.push(yO)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.jR, null, 4)
      }
      walk(OO) {
        return this.constructor._walk(OO, this.jR)
      }
      static _walk(OO, yO) {
        return "string" === typeof yO ? OO.addText(yO) : yO.children && (OO.openNode(yO), yO.children.forEach((yO => this._walk(OO, yO))), OO.closeNode(yO)), OO
      }
      static _collapse(OO) {
        "string" !== typeof OO && OO.children && (OO.children.every((OO => "string" === typeof OO)) ? OO.children = [OO.children.join("")] : OO.children.forEach((OO => {
          BO._collapse(OO)
        })))
      }
    }
    class HO extends BO {
      constructor(OO) {
        super(), this.options = OO
      }
      addText(OO) {
        "" !== OO && this.add(OO)
      }
      startScope(OO) {
        this.openNode(OO)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(OO, yO) {
        const EO = OO.root;
        yO && (EO.scope = `language:${yO}`), this.add(EO)
      }
      toHTML() {
        return new nO(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function QO(OO) {
      return OO ? "string" === typeof OO ? OO : OO.source : null
    }

    function hO(OO) {
      return gO("(?=", OO, ")")
    }

    function VO(OO) {
      return gO("(?:", OO, ")*")
    }

    function tO(OO) {
      return gO("(?:", OO, ")?")
    }

    function gO() {
      for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
      return yO.map((OO => QO(OO))).join("")
    }

    function wO() {
      for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
      const kO = function(OO) {
        const yO = OO[OO.length - 1];
        return "object" === typeof yO && yO.constructor === Object ? (OO.splice(OO.length - 1, 1), yO) : {}
      }(yO);
      return "(" + (kO.capture ? "" : "?:") + yO.map((OO => QO(OO))).join("|") + ")"
    }

    function bO(OO) {
      return new RegExp(OO.toString() + "|").exec("").length - 1
    }
    const DO = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function UO(OO, yO) {
      let {
        joinWith: EO
      } = yO, kO = 0;
      return OO.map((OO => {
        kO += 1;
        const yO = kO;
        let EO = QO(OO),
          LO = "";
        for (; EO.length > 0;) {
          const OO = DO.exec(EO);
          if (!OO) {
            LO += EO;
            break
          }
          LO += EO.substring(0, OO.index), EO = EO.substring(OO.index + OO[0].length), "\\" === OO[0][0] && OO[1] ? LO += "\\" + String(Number(OO[1]) + yO) : (LO += OO[0], "(" === OO[0] && kO++)
        }
        return LO
      })).map((OO => `(${OO})`)).join(EO)
    }
    const RO = "[a-zA-Z]\\w*",
      KO = "[a-zA-Z_]\\w*",
      cO = "\\b\\d+(\\.\\d+)?",
      FO = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      fO = "\\b(0b[01]+)",
      GO = {
        ph: "\\\\[\\s\\S]",
        relevance: 0
      },
      ZO = {
        scope: "string",
        ph: "'",
        end: "'",
        illegal: "\\n",
        contains: [GO]
      },
      vO = {
        scope: "string",
        ph: '"',
        end: '"',
        illegal: "\\n",
        contains: [GO]
      },
      JO = function(OO, yO) {
        const EO = LO({
          scope: "comment",
          ph: OO,
          end: yO,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        EO.contains.push({
          scope: "doctag",
          ph: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const kO = wO("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return EO.contains.push({
          ph: gO(/[ ]+/, "(", kO, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), EO
      },
      pO = JO("//", "$"),
      mO = JO("/\\*", "\\*/"),
      jO = JO("#", "$"),
      sO = {
        scope: "number",
        ph: cO,
        relevance: 0
      },
      oO = {
        scope: "number",
        ph: FO,
        relevance: 0
      },
      iO = {
        scope: "number",
        ph: fO,
        relevance: 0
      },
      lO = {
        scope: "regexp",
        ph: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [GO, {
          ph: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [GO]
        }]
      },
      TO = {
        scope: "title",
        ph: RO,
        relevance: 0
      },
      uO = {
        scope: "title",
        ph: KO,
        relevance: 0
      },
      qO = {
        ph: "\\.\\s*" + KO,
        relevance: 0
      };
    var xO = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ZO,
      BACKSLASH_ESCAPE: GO,
      BINARY_NUMBER_MODE: iO,
      BINARY_NUMBER_RE: fO,
      COMMENT: JO,
      C_BLOCK_COMMENT_MODE: mO,
      C_LINE_COMMENT_MODE: pO,
      C_NUMBER_MODE: oO,
      C_NUMBER_RE: FO,
      END_SAME_AS_BEGIN: function(OO) {
        return Object.assign(OO, {
          "on:begin": (OO, yO) => {
            yO.data._beginMatch = OO[1]
          },
          "on:end": (OO, yO) => {
            yO.data._beginMatch !== OO[1] && yO.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: jO,
      IDENT_RE: RO,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: qO,
      NUMBER_MODE: sO,
      NUMBER_RE: cO,
      PHRASAL_WORDS_MODE: {
        ph: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: vO,
      REGEXP_MODE: lO,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const yO = /^#![ ]*\//;
        return OO.binary && (OO.ph = gO(yO, /.*\b/, OO.binary, /\b.*/)), LO({
          scope: "meta",
          ph: yO,
          end: /$/,
          relevance: 0,
          "on:begin": (OO, yO) => {
            0 !== OO.index && yO.ignoreMatch()
          }
        }, OO)
      },
      TITLE_MODE: TO,
      UNDERSCORE_IDENT_RE: KO,
      UNDERSCORE_TITLE_MODE: uO
    });

    function NO(OO, yO) {
      "." === OO.input[OO.index - 1] && yO.ignoreMatch()
    }

    function IO(OO, yO) {
      void 0 !== OO.className && (OO.scope = OO.className, delete OO.className)
    }

    function YO(OO, yO) {
      yO && OO.beginKeywords && (OO.ph = "\\b(" + OO.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", OO.__beforeBegin = NO, OO.keywords = OO.keywords || OO.beginKeywords, delete OO.beginKeywords, void 0 === OO.relevance && (OO.relevance = 0))
    }

    function XO(OO, yO) {
      Array.isArray(OO.illegal) && (OO.illegal = wO(...OO.illegal))
    }

    function aO(OO, yO) {
      if (OO.match) {
        if (OO.ph || OO.end) throw new Error("begin & end are not supported with match");
        OO.ph = OO.match, delete OO.match
      }
    }

    function CO(OO, yO) {
      void 0 === OO.relevance && (OO.relevance = 1)
    }
    const PO = (OO, yO) => {
        if (!OO.beforeMatch) return;
        if (OO.starts) throw new Error("beforeMatch cannot be used with starts");
        const EO = Object.assign({}, OO);
        Object.keys(OO).forEach((yO => {
          delete OO[yO]
        })), OO.keywords = EO.keywords, OO.ph = gO(EO.beforeMatch, hO(EO.ph)), OO.starts = {
          relevance: 0,
          contains: [Object.assign(EO, {
            endsParent: !0
          })]
        }, OO.relevance = 0, delete EO.beforeMatch
      },
      rO = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function WO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const kO = Object.create(null);
      return "string" === typeof OO ? LO(EO, OO.split(" ")) : Array.isArray(OO) ? LO(EO, OO) : Object.keys(OO).forEach((function(EO) {
        Object.assign(kO, WO(OO[EO], yO, EO))
      })), kO;

      function LO(OO, EO) {
        yO && (EO = EO.map((OO => OO.toLowerCase()))), EO.forEach((function(yO) {
          const EO = yO.split("|");
          kO[EO[0]] = [OO, AO(EO[0], EO[1])]
        }))
      }
    }

    function AO(OO, yO) {
      return yO ? Number(yO) : function(OO) {
        return rO.includes(OO.toLowerCase())
      }(OO) ? 0 : 1
    }
    const eO = {},
      SO = OO => {
        console.error(OO)
      },
      MO = function(OO) {
        for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
        console.log(`WARN: ${OO}`, ...EO)
      },
      Oy = (OO, yO) => {
        eO[`${OO}/${yO}`] || (console.log(`Deprecated as of ${OO}. ${yO}`), eO[`${OO}/${yO}`] = !0)
      },
      yy = new Error;

    function Ey(OO, yO, EO) {
      let {
        key: kO
      } = EO, LO = 0;
      const zO = OO[kO],
        nO = {},
        dO = {};
      for (let BO = 1; BO <= yO.length; BO++) dO[BO + LO] = zO[BO], nO[BO + LO] = !0, LO += bO(yO[BO - 1]);
      OO[kO] = dO, OO[kO]._emit = nO, OO[kO]._multi = !0
    }

    function ky(OO) {
      ! function(OO) {
        OO.scope && "object" === typeof OO.scope && null !== OO.scope && (OO.beginScope = OO.scope, delete OO.scope)
      }(OO), "string" === typeof OO.beginScope && (OO.beginScope = {
          _wrap: OO.beginScope
        }), "string" === typeof OO.endScope && (OO.endScope = {
          _wrap: OO.endScope
        }),
        function(OO) {
          if (Array.isArray(OO.ph)) {
            if (OO.skip || OO.excludeBegin || OO.returnBegin) throw SO("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), yy;
            if ("object" !== typeof OO.beginScope || null === OO.beginScope) throw SO("beginScope must be object"), yy;
            Ey(OO, OO.ph, {
              key: "beginScope"
            }), OO.ph = UO(OO.ph, {
              joinWith: ""
            })
          }
        }(OO),
        function(OO) {
          if (Array.isArray(OO.end)) {
            if (OO.skip || OO.excludeEnd || OO.returnEnd) throw SO("skip, excludeEnd, returnEnd not compatible with endScope: {}"), yy;
            if ("object" !== typeof OO.endScope || null === OO.endScope) throw SO("endScope must be object"), yy;
            Ey(OO, OO.end, {
              key: "endScope"
            }), OO.end = UO(OO.end, {
              joinWith: ""
            })
          }
        }(OO)
    }

    function Ly(OO) {
      function yO(yO, EO) {
        return new RegExp(QO(yO), "m" + (OO.case_insensitive ? "i" : "") + (OO.unicodeRegex ? "u" : "") + (EO ? "g" : ""))
      }
      class EO {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(OO, yO) {
          yO.position = this.position++, this.matchIndexes[this.matchAt] = yO, this.regexes.push([yO, OO]), this.matchAt += bO(OO) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const OO = this.regexes.map((OO => OO[1]));
          this.matcherRe = yO(UO(OO, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(OO) {
          this.matcherRe.lastIndex = this.lastIndex;
          const yO = this.matcherRe.exec(OO);
          if (!yO) return null;
          const EO = yO.findIndex(((OO, yO) => yO > 0 && void 0 !== OO)),
            kO = this.matchIndexes[EO];
          return yO.splice(0, EO), Object.assign(yO, kO)
        }
      }
      class kO {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(OO) {
          if (this.multiRegexes[OO]) return this.multiRegexes[OO];
          const yO = new EO;
          return this.rules.slice(OO).forEach((OO => {
            let [EO, kO] = OO;
            return yO.addRule(EO, kO)
          })), yO.compile(), this.multiRegexes[OO] = yO, yO
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(OO, yO) {
          this.rules.push([OO, yO]), "ph" === yO.type && this.count++
        }
        exec(OO) {
          const yO = this.getMatcher(this.regexIndex);
          yO.lastIndex = this.lastIndex;
          let EO = yO.exec(OO);
          if (this.resumingScanAtSamePosition())
            if (EO && EO.index === this.lastIndex);
            else {
              const yO = this.getMatcher(0);
              yO.lastIndex = this.lastIndex + 1, EO = yO.exec(OO)
            } return EO && (this.regexIndex += EO.position + 1, this.regexIndex === this.count && this.considerAll()), EO
        }
      }
      if (OO.compilerExtensions || (OO.compilerExtensions = []), OO.contains && OO.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return OO.classNameAliases = LO(OO.classNameAliases || {}),
        function EO(zO, nO) {
          const dO = zO;
          if (zO.isCompiled) return dO;
          [IO, aO, ky, PO].forEach((OO => OO(zO, nO))), OO.compilerExtensions.forEach((OO => OO(zO, nO))), zO.__beforeBegin = null, [YO, XO, CO].forEach((OO => OO(zO, nO))), zO.isCompiled = !0;
          let BO = null;
          return "object" === typeof zO.keywords && zO.keywords.$pattern && (zO.keywords = Object.assign({}, zO.keywords), BO = zO.keywords.$pattern, delete zO.keywords.$pattern), BO = BO || /\w+/, zO.keywords && (zO.keywords = WO(zO.keywords, OO.case_insensitive)), dO.keywordPatternRe = yO(BO, !0), nO && (zO.ph || (zO.ph = /\B|\b/), dO.beginRe = yO(dO.ph), zO.end || zO.endsWithParent || (zO.end = /\B|\b/), zO.end && (dO.endRe = yO(dO.end)), dO.terminatorEnd = QO(dO.end) || "", zO.endsWithParent && nO.terminatorEnd && (dO.terminatorEnd += (zO.end ? "|" : "") + nO.terminatorEnd)), zO.illegal && (dO.illegalRe = yO(zO.illegal)), zO.contains || (zO.contains = []), zO.contains = [].concat(...zO.contains.map((function(OO) {
            return function(OO) {
              OO.variants && !OO.cachedVariants && (OO.cachedVariants = OO.variants.map((function(yO) {
                return LO(OO, {
                  variants: null
                }, yO)
              })));
              if (OO.cachedVariants) return OO.cachedVariants;
              if (zy(OO)) return LO(OO, {
                starts: OO.starts ? LO(OO.starts) : null
              });
              if (Object.isFrozen(OO)) return LO(OO);
              return OO
            }("self" === OO ? zO : OO)
          }))), zO.contains.forEach((function(OO) {
            EO(OO, dO)
          })), zO.starts && EO(zO.starts, nO), dO.matcher = function(OO) {
            const yO = new kO;
            return OO.contains.forEach((OO => yO.addRule(OO.ph, {
              rule: OO,
              type: "ph"
            }))), OO.terminatorEnd && yO.addRule(OO.terminatorEnd, {
              type: "end"
            }), OO.illegal && yO.addRule(OO.illegal, {
              type: "illegal"
            }), yO
          }(dO), dO
        }(OO)
    }

    function zy(OO) {
      return !!OO && (OO.endsWithParent || zy(OO.starts))
    }
    class ny extends Error {
      constructor(OO, yO) {
        super(OO), this.name = "HTMLInjectionError", this.html = yO
      }
    }
    const dy = kO,
      By = LO,
      Hy = Symbol("nomatch"),
      Qy = function(OO) {
        const kO = Object.create(null),
          LO = Object.create(null),
          zO = [];
        let nO = !0;
        const dO = "Could not find the language '{}', did you forget to load/include a language module?",
          BO = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let QO = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: HO
        };

        function bO(OO) {
          return QO.noHighlightRe.test(OO)
        }

        function DO(OO, yO, EO) {
          let kO = "",
            LO = "";
          "object" === typeof yO ? (kO = OO, EO = yO.ignoreIllegals, LO = yO.language) : (Oy("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Oy("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), LO = OO, kO = yO), void 0 === EO && (EO = !0);
          const zO = {
            code: kO,
            language: LO
          };
          vO("before:highlight", zO);
          const nO = zO.result ? zO.result : UO(zO.language, zO.code, EO);
          return nO.code = zO.code, vO("after:highlight", nO), nO
        }

        function UO(OO, yO, LO, zO) {
          const BO = Object.create(null);

          function HO() {
            if (!vO.keywords) return void pO.addText(mO);
            let OO = 0;
            vO.keywordPatternRe.lastIndex = 0;
            let yO = vO.keywordPatternRe.exec(mO),
              EO = "";
            for (; yO;) {
              EO += mO.substring(OO, yO.index);
              const LO = FO.case_insensitive ? yO[0].toLowerCase() : yO[0],
                zO = (kO = LO, vO.keywords[kO]);
              if (zO) {
                const [OO, kO] = zO;
                if (pO.addText(EO), EO = "", BO[LO] = (BO[LO] || 0) + 1, BO[LO] <= 7 && (jO += kO), OO.startsWith("_")) EO += yO[0];
                else {
                  const EO = FO.classNameAliases[OO] || OO;
                  VO(yO[0], EO)
                }
              } else EO += yO[0];
              OO = vO.keywordPatternRe.lastIndex, yO = vO.keywordPatternRe.exec(mO)
            }
            var kO;
            EO += mO.substring(OO), pO.addText(EO)
          }

          function hO() {
            null != vO.subLanguage ? function() {
              if ("" === mO) return;
              let OO = null;
              if ("string" === typeof vO.subLanguage) {
                if (!kO[vO.subLanguage]) return void pO.addText(mO);
                OO = UO(vO.subLanguage, mO, !0, JO[vO.subLanguage]), JO[vO.subLanguage] = OO._top
              } else OO = RO(mO, vO.subLanguage.length ? vO.subLanguage : null);
              vO.relevance > 0 && (jO += OO.relevance), pO.__addSublanguage(OO._emitter, OO.language)
            }() : HO(), mO = ""
          }

          function VO(OO, yO) {
            "" !== OO && (pO.startScope(yO), pO.addText(OO), pO.endScope())
          }

          function tO(OO, yO) {
            let EO = 1;
            const kO = yO.length - 1;
            for (; EO <= kO;) {
              if (!OO._emit[EO]) {
                EO++;
                continue
              }
              const kO = FO.classNameAliases[OO[EO]] || OO[EO],
                LO = yO[EO];
              kO ? VO(LO, kO) : (mO = LO, HO(), mO = ""), EO++
            }
          }

          function gO(OO, yO) {
            return OO.scope && "string" === typeof OO.scope && pO.openNode(FO.classNameAliases[OO.scope] || OO.scope), OO.beginScope && (OO.beginScope._wrap ? (VO(mO, FO.classNameAliases[OO.beginScope._wrap] || OO.beginScope._wrap), mO = "") : OO.beginScope._multi && (tO(OO.beginScope, yO), mO = "")), vO = Object.create(OO, {
              parent: {
                value: vO
              }
            }), vO
          }

          function wO(OO, yO, kO) {
            let LO = function(OO, yO) {
              const EO = OO && OO.exec(yO);
              return EO && 0 === EO.index
            }(OO.endRe, kO);
            if (LO) {
              if (OO["on:end"]) {
                const kO = new EO(OO);
                OO["on:end"](yO, kO), kO.isMatchIgnored && (LO = !1)
              }
              if (LO) {
                for (; OO.endsParent && OO.parent;) OO = OO.parent;
                return OO
              }
            }
            if (OO.endsWithParent) return wO(OO.parent, yO, kO)
          }

          function bO(OO) {
            return 0 === vO.matcher.regexIndex ? (mO += OO[0], 1) : (iO = !0, 0)
          }

          function DO(OO) {
            const EO = OO[0],
              kO = yO.substring(OO.index),
              LO = wO(vO, OO, kO);
            if (!LO) return Hy;
            const zO = vO;
            vO.endScope && vO.endScope._wrap ? (hO(), VO(EO, vO.endScope._wrap)) : vO.endScope && vO.endScope._multi ? (hO(), tO(vO.endScope, OO)) : zO.skip ? mO += EO : (zO.returnEnd || zO.excludeEnd || (mO += EO), hO(), zO.excludeEnd && (mO = EO));
            do {
              vO.scope && pO.closeNode(), vO.skip || vO.subLanguage || (jO += vO.relevance), vO = vO.parent
            } while (vO !== LO.parent);
            return LO.starts && gO(LO.starts, OO), zO.returnEnd ? 0 : EO.length
          }
          let KO = {};

          function cO(kO, zO) {
            const dO = zO && zO[0];
            if (mO += kO, null == dO) return hO(), 0;
            if ("ph" === KO.type && "end" === zO.type && KO.index === zO.index && "" === dO) {
              if (mO += yO.slice(zO.index, zO.index + 1), !nO) {
                const yO = new Error(`0 width match regex (${OO})`);
                throw yO.languageName = OO, yO.badRule = KO.rule, yO
              }
              return 1
            }
            if (KO = zO, "ph" === zO.type) return function(OO) {
              const yO = OO[0],
                kO = OO.rule,
                LO = new EO(kO),
                zO = [kO.__beforeBegin, kO["on:begin"]];
              for (const EO of zO)
                if (EO && (EO(OO, LO), LO.isMatchIgnored)) return bO(yO);
              return kO.skip ? mO += yO : (kO.excludeBegin && (mO += yO), hO(), kO.returnBegin || kO.excludeBegin || (mO = yO)), gO(kO, OO), kO.returnBegin ? 0 : yO.length
            }(zO);
            if ("illegal" === zO.type && !LO) {
              const OO = new Error('Illegal lexeme "' + dO + '" for mode "' + (vO.scope || "<unnamed>") + '"');
              throw OO.mode = vO, OO
            }
            if ("end" === zO.type) {
              const OO = DO(zO);
              if (OO !== Hy) return OO
            }
            if ("illegal" === zO.type && "" === dO) return mO += "\n", 1;
            if (oO > 1e5 && oO > 3 * zO.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return mO += dO, dO.length
          }
          const FO = fO(OO);
          if (!FO) throw SO(dO.replace("{}", OO)), new Error('Unknown language: "' + OO + '"');
          const GO = Ly(FO);
          let ZO = "",
            vO = zO || GO;
          const JO = {},
            pO = new QO.__emitter(QO);
          ! function() {
            const OO = [];
            for (let yO = vO; yO !== FO; yO = yO.parent) yO.scope && OO.unshift(yO.scope);
            OO.forEach((OO => pO.openNode(OO)))
          }();
          let mO = "",
            jO = 0,
            sO = 0,
            oO = 0,
            iO = !1;
          try {
            if (FO.__emitTokens) FO.__emitTokens(yO, pO);
            else {
              for (vO.matcher.considerAll();;) {
                oO++, iO ? iO = !1 : vO.matcher.considerAll(), vO.matcher.lastIndex = sO;
                const OO = vO.matcher.exec(yO);
                if (!OO) break;
                const EO = cO(yO.substring(sO, OO.index), OO);
                sO = OO.index + EO
              }
              cO(yO.substring(sO))
            }
            return pO.finalize(), ZO = pO.toHTML(), {
              language: OO,
              value: ZO,
              relevance: jO,
              illegal: !1,
              _emitter: pO,
              _top: vO
            }
          } catch (lO) {
            if (lO.message && lO.message.includes("Illegal")) return {
              language: OO,
              value: dy(yO),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: lO.message,
                index: sO,
                context: yO.slice(sO - 100, sO + 100),
                mode: lO.mode,
                resultSoFar: ZO
              },
              _emitter: pO
            };
            if (nO) return {
              language: OO,
              value: dy(yO),
              illegal: !1,
              relevance: 0,
              errorRaised: lO,
              _emitter: pO,
              _top: vO
            };
            throw lO
          }
        }

        function RO(OO, yO) {
          yO = yO || QO.languages || Object.keys(kO);
          const EO = function(OO) {
              const yO = {
                value: dy(OO),
                illegal: !1,
                relevance: 0,
                _top: BO,
                _emitter: new QO.__emitter(QO)
              };
              return yO._emitter.addText(OO), yO
            }(OO),
            LO = yO.filter(fO).filter(ZO).map((yO => UO(yO, OO, !1)));
          LO.unshift(EO);
          const zO = LO.sort(((OO, yO) => {
              if (OO.relevance !== yO.relevance) return yO.relevance - OO.relevance;
              if (OO.language && yO.language) {
                if (fO(OO.language).supersetOf === yO.language) return 1;
                if (fO(yO.language).supersetOf === OO.language) return -1
              }
              return 0
            })),
            [nO, dO] = zO,
            HO = nO;
          return HO.secondBest = dO, HO
        }

        function KO(OO) {
          let yO = null;
          const EO = function(OO) {
            let yO = OO.className + " ";
            yO += OO.parentNode ? OO.parentNode.className : "";
            const EO = QO.languageDetectRe.exec(yO);
            if (EO) {
              const yO = fO(EO[1]);
              return yO || (MO(dO.replace("{}", EO[1])), MO("Falling back to no-highlight mode for this block.", OO)), yO ? EO[1] : "no-highlight"
            }
            return yO.split(/\s+/).find((OO => bO(OO) || fO(OO)))
          }(OO);
          if (bO(EO)) return;
          if (vO("before:highlightElement", {
              el: OO,
              language: EO
            }), OO.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", OO);
          if (OO.children.length > 0 && (QO.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(OO)), QO.throwUnescapedHTML)) {
            throw new ny("One of your code blocks includes unescaped HTML.", OO.innerHTML)
          }
          yO = OO;
          const kO = yO.textContent,
            zO = EO ? DO(kO, {
              language: EO,
              ignoreIllegals: !0
            }) : RO(kO);
          OO.innerHTML = zO.value, OO.dataset.highlighted = "yes",
            function(OO, yO, EO) {
              const kO = yO && LO[yO] || EO;
              OO.classList.add("hljs"), OO.classList.add(`language-${kO}`)
            }(OO, EO, zO.language), OO.result = {
              language: zO.language,
              re: zO.relevance,
              relevance: zO.relevance
            }, zO.secondBest && (OO.secondBest = {
              language: zO.secondBest.language,
              relevance: zO.secondBest.relevance
            }), vO("after:highlightElement", {
              el: OO,
              result: zO,
              text: kO
            })
        }
        let cO = !1;

        function FO() {
          if ("loading" === document.readyState) return cO || window.addEventListener("DOMContentLoaded", (function() {
            FO()
          }), !1), void(cO = !0);
          document.querySelectorAll(QO.cssSelector).forEach(KO)
        }

        function fO(OO) {
          return OO = (OO || "").toLowerCase(), kO[OO] || kO[LO[OO]]
        }

        function GO(OO, yO) {
          let {
            languageName: EO
          } = yO;
          "string" === typeof OO && (OO = [OO]), OO.forEach((OO => {
            LO[OO.toLowerCase()] = EO
          }))
        }

        function ZO(OO) {
          const yO = fO(OO);
          return yO && !yO.disableAutodetect
        }

        function vO(OO, yO) {
          const EO = OO;
          zO.forEach((function(OO) {
            OO[EO] && OO[EO](yO)
          }))
        }
        Object.assign(OO, {
          highlight: DO,
          highlightAuto: RO,
          highlightAll: FO,
          highlightElement: KO,
          highlightBlock: function(OO) {
            return Oy("10.7.0", "highlightBlock will be removed entirely in v12.0"), Oy("10.7.0", "Please use highlightElement now."), KO(OO)
          },
          configure: function(OO) {
            QO = By(QO, OO)
          },
          initHighlighting: () => {
            FO(), Oy("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            FO(), Oy("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(yO, EO) {
            let LO = null;
            try {
              LO = EO(OO)
            } catch (zO) {
              if (SO("Language definition for '{}' could not be registered.".replace("{}", yO)), !nO) throw zO;
              SO(zO), LO = BO
            }
            LO.name || (LO.name = yO), kO[yO] = LO, LO.rawDefinition = EO.bind(null, OO), LO.aliases && GO(LO.aliases, {
              languageName: yO
            })
          },
          unregisterLanguage: function(OO) {
            delete kO[OO];
            for (const yO of Object.keys(LO)) LO[yO] === OO && delete LO[yO]
          },
          listLanguages: function() {
            return Object.keys(kO)
          },
          getLanguage: fO,
          registerAliases: GO,
          autoDetection: ZO,
          inherit: By,
          addPlugin: function(OO) {
            ! function(OO) {
              OO["before:highlightBlock"] && !OO["before:highlightElement"] && (OO["before:highlightElement"] = yO => {
                OO["before:highlightBlock"](Object.assign({
                  block: yO.el
                }, yO))
              }), OO["after:highlightBlock"] && !OO["after:highlightElement"] && (OO["after:highlightElement"] = yO => {
                OO["after:highlightBlock"](Object.assign({
                  block: yO.el
                }, yO))
              })
            }(OO), zO.push(OO)
          },
          removePlugin: function(OO) {
            const yO = zO.indexOf(OO); - 1 !== yO && zO.splice(yO, 1)
          }
        }), OO.debugMode = function() {
          nO = !1
        }, OO.safeMode = function() {
          nO = !0
        }, OO.versionString = "11.11.1", OO.regex = {
          concat: gO,
          lookahead: hO,
          either: wO,
          optional: tO,
          anyNumberOfTimes: VO
        };
        for (const EO in xO) "object" === typeof xO[EO] && yO(xO[EO]);
        return Object.assign(OO, xO), OO
      },
      hy = Qy({});
    hy.newInstance = () => Qy({}), OO.exports = hy, hy.HighlightJS = hy, hy.default = hy
  },
  7182: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = EO(7186)
  },
  7193: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO
    });
    const kO = "[A-Za-z$_][0-9A-Za-z$_]*",
      LO = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      zO = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nO = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dO = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      BO = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      HO = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      QO = [].concat(BO, nO, dO);

    function hO(OO) {
      const yO = OO.regex,
        EO = kO,
        hO = "<>",
        VO = "</>",
        tO = {
          ph: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (OO, yO) => {
            const EO = OO[0].length + OO.index,
              kO = OO.input[EO];
            if ("<" === kO || "," === kO) return void yO.ignoreMatch();
            let LO;
            ">" === kO && (((OO, yO) => {
              let {
                after: EO
              } = yO;
              const kO = "</" + OO[0].slice(1);
              return -1 !== OO.input.indexOf(kO, EO)
            })(OO, {
              after: EO
            }) || yO.ignoreMatch());
            const zO = OO.input.substring(EO);
            ((LO = zO.match(/^\s*=/)) || (LO = zO.match(/^\s+extends\s+/)) && 0 === LO.index) && yO.ignoreMatch()
          }
        },
        gO = {
          $pattern: kO,
          keyword: LO,
          literal: zO,
          built_in: QO,
          "variable.language": HO
        },
        wO = "[0-9](_?[0-9])*",
        bO = `\\.(${wO})`,
        DO = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        UO = {
          className: "number",
          variants: [{
            ph: `(\\b(${DO})((${bO})|\\.)?|(${bO}))[eE][+-]?(${wO})\\b`
          }, {
            ph: `\\b(${DO})\\b((${bO})\\b|\\.)?|(${bO})\\b`
          }, {
            ph: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            ph: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            ph: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            ph: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            ph: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RO = {
          className: "subst",
          ph: "\\$\\{",
          end: "\\}",
          keywords: gO,
          contains: []
        },
        KO = {
          ph: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "xml"
          }
        },
        cO = {
          ph: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "css"
          }
        },
        FO = {
          ph: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "graphql"
          }
        },
        fO = {
          className: "string",
          ph: "`",
          end: "`",
          contains: [OO.BACKSLASH_ESCAPE, RO]
        },
        GO = {
          className: "comment",
          variants: [OO.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              ph: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                ph: "@[A-Za-z]+"
              }, {
                className: "type",
                ph: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                ph: EO + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                ph: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), OO.C_BLOCK_COMMENT_MODE, OO.C_LINE_COMMENT_MODE]
        },
        ZO = [OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, KO, cO, FO, fO, {
          match: /\$\d+/
        }, UO];
      RO.contains = ZO.concat({
        ph: /\{/,
        end: /\}/,
        keywords: gO,
        contains: ["self"].concat(ZO)
      });
      const vO = [].concat(GO, RO.contains),
        JO = vO.concat([{
          ph: /(\s*)\(/,
          end: /\)/,
          keywords: gO,
          contains: ["self"].concat(vO)
        }]),
        pO = {
          className: "params",
          ph: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: gO,
          contains: JO
        },
        mO = {
          variants: [{
            match: [/class/, /\s+/, EO, /\s+/, /extends/, /\s+/, yO.concat(EO, "(", yO.concat(/\./, EO), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, EO],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        jO = {
          relevance: 0,
          match: yO.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nO, ...dO]
          }
        },
        sO = {
          variants: [{
            match: [/function/, /\s+/, EO, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [pO],
          illegal: /%/
        };
      const oO = {
        match: yO.concat(/\b/, (iO = [...BO, "super", "import"].map((OO => `${OO}\\s*\\(`)), yO.concat("(?!", iO.join("|"), ")")), EO, yO.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var iO;
      const lO = {
          ph: yO.concat(/\./, yO.lookahead(yO.concat(EO, /(?![0-9A-Za-z$_(])/))),
          end: EO,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        TO = {
          match: [/get|set/, /\s+/, EO, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            ph: /\(\)/
          }, pO]
        },
        uO = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + OO.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qO = {
          match: [/const|var|let/, /\s+/, EO, /\s*/, /=\s*/, /(async\s*)?/, yO.lookahead(uO)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [pO]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: gO,
        exports: {
          PARAMS_CONTAINS: JO,
          CLASS_REFERENCE: jO
        },
        illegal: /#(?![$_A-z])/,
        contains: [OO.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          ph: /^\s*['"]use (strict|asm)['"]/
        }, OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, KO, cO, FO, fO, GO, {
          match: /\$\d+/
        }, UO, jO, {
          scope: "attr",
          match: EO + yO.lookahead(":"),
          relevance: 0
        }, qO, {
          ph: "(" + OO.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [GO, OO.REGEXP_MODE, {
            className: "function",
            ph: uO,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                ph: OO.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                ph: /\(\s*\)/,
                skip: !0
              }, {
                ph: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: gO,
                contains: JO
              }]
            }]
          }, {
            ph: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              ph: hO,
              end: VO
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              ph: tO.ph,
              "on:begin": tO.isTrulyOpeningTag,
              end: tO.end
            }],
            subLanguage: "xml",
            contains: [{
              ph: tO.ph,
              end: tO.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, sO, {
          beginKeywords: "while if switch catch for"
        }, {
          ph: "\\b(?!function)" + OO.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [pO, OO.inherit(OO.TITLE_MODE, {
            ph: EO,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, lO, {
          match: "\\$" + EO,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [pO]
        }, oO, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mO, TO, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7201: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO
    });
    const kO = "[A-Za-z$_][0-9A-Za-z$_]*",
      LO = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      zO = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nO = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dO = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      BO = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      HO = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      QO = [].concat(BO, nO, dO);

    function hO(OO) {
      const yO = OO.regex,
        EO = kO,
        hO = "<>",
        VO = "</>",
        tO = {
          ph: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (OO, yO) => {
            const EO = OO[0].length + OO.index,
              kO = OO.input[EO];
            if ("<" === kO || "," === kO) return void yO.ignoreMatch();
            let LO;
            ">" === kO && (((OO, yO) => {
              let {
                after: EO
              } = yO;
              const kO = "</" + OO[0].slice(1);
              return -1 !== OO.input.indexOf(kO, EO)
            })(OO, {
              after: EO
            }) || yO.ignoreMatch());
            const zO = OO.input.substring(EO);
            ((LO = zO.match(/^\s*=/)) || (LO = zO.match(/^\s+extends\s+/)) && 0 === LO.index) && yO.ignoreMatch()
          }
        },
        gO = {
          $pattern: kO,
          keyword: LO,
          literal: zO,
          built_in: QO,
          "variable.language": HO
        },
        wO = "[0-9](_?[0-9])*",
        bO = `\\.(${wO})`,
        DO = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        UO = {
          className: "number",
          variants: [{
            ph: `(\\b(${DO})((${bO})|\\.)?|(${bO}))[eE][+-]?(${wO})\\b`
          }, {
            ph: `\\b(${DO})\\b((${bO})\\b|\\.)?|(${bO})\\b`
          }, {
            ph: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            ph: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            ph: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            ph: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            ph: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        RO = {
          className: "subst",
          ph: "\\$\\{",
          end: "\\}",
          keywords: gO,
          contains: []
        },
        KO = {
          ph: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "xml"
          }
        },
        cO = {
          ph: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "css"
          }
        },
        FO = {
          ph: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, RO],
            subLanguage: "graphql"
          }
        },
        fO = {
          className: "string",
          ph: "`",
          end: "`",
          contains: [OO.BACKSLASH_ESCAPE, RO]
        },
        GO = {
          className: "comment",
          variants: [OO.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              ph: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                ph: "@[A-Za-z]+"
              }, {
                className: "type",
                ph: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                ph: EO + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                ph: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), OO.C_BLOCK_COMMENT_MODE, OO.C_LINE_COMMENT_MODE]
        },
        ZO = [OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, KO, cO, FO, fO, {
          match: /\$\d+/
        }, UO];
      RO.contains = ZO.concat({
        ph: /\{/,
        end: /\}/,
        keywords: gO,
        contains: ["self"].concat(ZO)
      });
      const vO = [].concat(GO, RO.contains),
        JO = vO.concat([{
          ph: /(\s*)\(/,
          end: /\)/,
          keywords: gO,
          contains: ["self"].concat(vO)
        }]),
        pO = {
          className: "params",
          ph: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: gO,
          contains: JO
        },
        mO = {
          variants: [{
            match: [/class/, /\s+/, EO, /\s+/, /extends/, /\s+/, yO.concat(EO, "(", yO.concat(/\./, EO), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, EO],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        jO = {
          relevance: 0,
          match: yO.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nO, ...dO]
          }
        },
        sO = {
          variants: [{
            match: [/function/, /\s+/, EO, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [pO],
          illegal: /%/
        };
      const oO = {
        match: yO.concat(/\b/, (iO = [...BO, "super", "import"].map((OO => `${OO}\\s*\\(`)), yO.concat("(?!", iO.join("|"), ")")), EO, yO.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var iO;
      const lO = {
          ph: yO.concat(/\./, yO.lookahead(yO.concat(EO, /(?![0-9A-Za-z$_(])/))),
          end: EO,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        TO = {
          match: [/get|set/, /\s+/, EO, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            ph: /\(\)/
          }, pO]
        },
        uO = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + OO.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qO = {
          match: [/const|var|let/, /\s+/, EO, /\s*/, /=\s*/, /(async\s*)?/, yO.lookahead(uO)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [pO]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: gO,
        exports: {
          PARAMS_CONTAINS: JO,
          CLASS_REFERENCE: jO
        },
        illegal: /#(?![$_A-z])/,
        contains: [OO.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          ph: /^\s*['"]use (strict|asm)['"]/
        }, OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, KO, cO, FO, fO, GO, {
          match: /\$\d+/
        }, UO, jO, {
          scope: "attr",
          match: EO + yO.lookahead(":"),
          relevance: 0
        }, qO, {
          ph: "(" + OO.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [GO, OO.REGEXP_MODE, {
            className: "function",
            ph: uO,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                ph: OO.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                ph: /\(\s*\)/,
                skip: !0
              }, {
                ph: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: gO,
                contains: JO
              }]
            }]
          }, {
            ph: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              ph: hO,
              end: VO
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              ph: tO.ph,
              "on:begin": tO.isTrulyOpeningTag,
              end: tO.end
            }],
            subLanguage: "xml",
            contains: [{
              ph: tO.ph,
              end: tO.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, sO, {
          beginKeywords: "while if switch catch for"
        }, {
          ph: "\\b(?!function)" + OO.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [pO, OO.inherit(OO.TITLE_MODE, {
            ph: EO,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, lO, {
          match: "\\$" + EO,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [pO]
        }, oO, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mO, TO, {
          match: /\$[(.]/
        }]
      }
    }

    function VO(OO) {
      const yO = OO.regex,
        EO = hO(OO),
        nO = kO,
        dO = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        BO = {
          ph: [/namespace/, /\s+/, OO.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        VO = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: dO
          },
          contains: [EO.exports.CLASS_REFERENCE]
        },
        tO = {
          $pattern: kO,
          keyword: LO.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: zO,
          built_in: QO.concat(dO),
          "variable.language": HO
        },
        gO = {
          className: "meta",
          ph: "@" + nO
        },
        wO = (OO, yO, EO) => {
          const kO = OO.contains.findIndex((OO => OO.label === yO));
          if (-1 === kO) throw new Error("can not find mode to replace");
          OO.contains.splice(kO, 1, EO)
        };
      Object.assign(EO.keywords, tO), EO.exports.PARAMS_CONTAINS.push(gO);
      const bO = EO.contains.find((OO => "attr" === OO.scope)),
        DO = Object.assign({}, bO, {
          match: yO.concat(nO, yO.lookahead(/\s*\?:/))
        });
      EO.exports.PARAMS_CONTAINS.push([EO.exports.CLASS_REFERENCE, bO, DO]), EO.contains = EO.contains.concat([gO, BO, VO, DO]), wO(EO, "shebang", OO.SHEBANG()), wO(EO, "use_strict", {
        className: "meta",
        relevance: 10,
        ph: /^\s*['"]use strict['"]/
      });
      return EO.contains.find((OO => "func.def" === OO.label)).relevance = 0, Object.assign(EO, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), EO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);