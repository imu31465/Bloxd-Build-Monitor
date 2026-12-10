export const id = 108;
export const ids = [108];
export const modules = {
  7131: NN => {
    function nN(NN) {
      return NN instanceof Map ? NN.clear = NN.delete = NN.set = function() {
        throw new Error("map is read-only")
      } : NN instanceof Set && (NN.add = NN.clear = NN.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(NN), Object.getOwnPropertyNames(NN).forEach((eN => {
        const tN = NN[eN],
          ON = typeof tN;
        "object" !== ON && "function" !== ON || Object.isFrozen(tN) || nN(tN)
      })), NN
    }
    class eN {
      constructor(NN) {
        void 0 === NN.data && (NN.data = {}), this.data = NN.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function tN(NN) {
      return NN.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function ON(NN) {
      const nN = Object.create(null);
      for (const VN in NN) nN[VN] = NN[VN];
      for (var eN = arguments.length, tN = new Array(eN > 1 ? eN - 1 : 0), ON = 1; ON < eN; ON++) tN[ON - 1] = arguments[ON];
      return tN.forEach((function(NN) {
        for (const eN in NN) nN[eN] = NN[eN]
      })), nN
    }
    const VN = NN => !!NN.scope;
    class uN {
      constructor(NN, nN) {
        this.buffer = "", this.classPrefix = nN.classPrefix, NN.walk(this)
      }
      addText(NN) {
        this.buffer += tN(NN)
      }
      openNode(NN) {
        if (!VN(NN)) return;
        const nN = ((NN, nN) => {
          let {
            prefix: eN
          } = nN;
          if (NN.startsWith("language:")) return NN.replace("language:", "language-");
          if (NN.includes(".")) {
            const nN = NN.split(".");
            return [`${eN}${nN.shift()}`, ...nN.map(((NN, nN) => `${NN}${"_".repeat(nN+1)}`))].join(" ")
          }
          return `${eN}${NN}`
        })(NN.scope, {
          prefix: this.classPrefix
        });
        this.span(nN)
      }
      closeNode(NN) {
        VN(NN) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(NN) {
        this.buffer += `<span class="${NN}">`
      }
    }
    const KN = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const nN = {
        children: []
      };
      return Object.assign(nN, NN), nN
    };
    class HN {
      constructor() {
        this.kY = KN(), this.stack = [this.kY]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.kY
      }
      add(NN) {
        this.top.children.push(NN)
      }
      openNode(NN) {
        const nN = KN({
          scope: NN
        });
        this.add(nN), this.stack.push(nN)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.kY, null, 4)
      }
      walk(NN) {
        return this.constructor._walk(NN, this.kY)
      }
      static _walk(NN, nN) {
        return "string" === typeof nN ? NN.addText(nN) : nN.children && (NN.openNode(nN), nN.children.forEach((nN => this._walk(NN, nN))), NN.closeNode(nN)), NN
      }
      static _collapse(NN) {
        "string" !== typeof NN && NN.children && (NN.children.every((NN => "string" === typeof NN)) ? NN.children = [NN.children.join("")] : NN.children.forEach((NN => {
          HN._collapse(NN)
        })))
      }
    }
    class FN extends HN {
      constructor(NN) {
        super(), this.options = NN
      }
      addText(NN) {
        "" !== NN && this.add(NN)
      }
      startScope(NN) {
        this.openNode(NN)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(NN, nN) {
        const eN = NN.root;
        nN && (eN.scope = `language:${nN}`), this.add(eN)
      }
      toHTML() {
        return new uN(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function fN(NN) {
      return NN ? "string" === typeof NN ? NN : NN.source : null
    }

    function rN(NN) {
      return BN("(?=", NN, ")")
    }

    function dN(NN) {
      return BN("(?:", NN, ")*")
    }

    function LN(NN) {
      return BN("(?:", NN, ")?")
    }

    function BN() {
      for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
      return nN.map((NN => fN(NN))).join("")
    }

    function jN() {
      for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
      const tN = function(NN) {
        const nN = NN[NN.length - 1];
        return "object" === typeof nN && nN.constructor === Object ? (NN.splice(NN.length - 1, 1), nN) : {}
      }(nN);
      return "(" + (tN.capture ? "" : "?:") + nN.map((NN => fN(NN))).join("|") + ")"
    }

    function TN(NN) {
      return new RegExp(NN.toString() + "|").exec("").length - 1
    }
    const hN = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function RN(NN, nN) {
      let {
        joinWith: eN
      } = nN, tN = 0;
      return NN.map((NN => {
        tN += 1;
        const nN = tN;
        let eN = fN(NN),
          ON = "";
        for (; eN.length > 0;) {
          const NN = hN.exec(eN);
          if (!NN) {
            ON += eN;
            break
          }
          ON += eN.substring(0, NN.index), eN = eN.substring(NN.index + NN[0].length), "\\" === NN[0][0] && NN[1] ? ON += "\\" + String(Number(NN[1]) + nN) : (ON += NN[0], "(" === NN[0] && tN++)
        }
        return ON
      })).map((NN => `(${NN})`)).join(eN)
    }
    const XN = "[a-zA-Z]\\w*",
      YN = "[a-zA-Z_]\\w*",
      gN = "\\b\\d+(\\.\\d+)?",
      JN = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      iN = "\\b(0b[01]+)",
      wN = {
        cr: "\\\\[\\s\\S]",
        relevance: 0
      },
      ZN = {
        scope: "string",
        cr: "'",
        end: "'",
        illegal: "\\n",
        contains: [wN]
      },
      bN = {
        scope: "string",
        cr: '"',
        end: '"',
        illegal: "\\n",
        contains: [wN]
      },
      GN = function(NN, nN) {
        const eN = ON({
          scope: "comment",
          cr: NN,
          end: nN,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        eN.contains.push({
          scope: "doctag",
          cr: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const tN = jN("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return eN.contains.push({
          cr: BN(/[ ]+/, "(", tN, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), eN
      },
      sN = GN("//", "$"),
      cN = GN("/\\*", "\\*/"),
      oN = GN("#", "$"),
      yN = {
        scope: "number",
        cr: gN,
        relevance: 0
      },
      CN = {
        scope: "number",
        cr: JN,
        relevance: 0
      },
      MN = {
        scope: "number",
        cr: iN,
        relevance: 0
      },
      DN = {
        scope: "regexp",
        cr: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [wN, {
          cr: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [wN]
        }]
      },
      pN = {
        scope: "title",
        cr: XN,
        relevance: 0
      },
      vN = {
        scope: "title",
        cr: YN,
        relevance: 0
      },
      IN = {
        cr: "\\.\\s*" + YN,
        relevance: 0
      };
    var SN = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ZN,
      BACKSLASH_ESCAPE: wN,
      BINARY_NUMBER_MODE: MN,
      BINARY_NUMBER_RE: iN,
      COMMENT: GN,
      C_BLOCK_COMMENT_MODE: cN,
      C_LINE_COMMENT_MODE: sN,
      C_NUMBER_MODE: CN,
      C_NUMBER_RE: JN,
      END_SAME_AS_BEGIN: function(NN) {
        return Object.assign(NN, {
          "on:begin": (NN, nN) => {
            nN.data._beginMatch = NN[1]
          },
          "on:end": (NN, nN) => {
            nN.data._beginMatch !== NN[1] && nN.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: oN,
      IDENT_RE: XN,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: IN,
      NUMBER_MODE: yN,
      NUMBER_RE: gN,
      PHRASAL_WORDS_MODE: {
        cr: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: bN,
      REGEXP_MODE: DN,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const nN = /^#![ ]*\//;
        return NN.binary && (NN.cr = BN(nN, /.*\b/, NN.binary, /\b.*/)), ON({
          scope: "meta",
          cr: nN,
          end: /$/,
          relevance: 0,
          "on:begin": (NN, nN) => {
            0 !== NN.index && nN.ignoreMatch()
          }
        }, NN)
      },
      TITLE_MODE: pN,
      UNDERSCORE_IDENT_RE: YN,
      UNDERSCORE_TITLE_MODE: vN
    });

    function kN(NN, nN) {
      "." === NN.input[NN.index - 1] && nN.ignoreMatch()
    }

    function UN(NN, nN) {
      void 0 !== NN.className && (NN.scope = NN.className, delete NN.className)
    }

    function QN(NN, nN) {
      nN && NN.beginKeywords && (NN.cr = "\\b(" + NN.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", NN.__beforeBegin = kN, NN.keywords = NN.keywords || NN.beginKeywords, delete NN.beginKeywords, void 0 === NN.relevance && (NN.relevance = 0))
    }

    function lN(NN, nN) {
      Array.isArray(NN.illegal) && (NN.illegal = jN(...NN.illegal))
    }

    function xN(NN, nN) {
      if (NN.match) {
        if (NN.cr || NN.end) throw new Error("begin & end are not supported with match");
        NN.cr = NN.match, delete NN.match
      }
    }

    function aN(NN, nN) {
      void 0 === NN.relevance && (NN.relevance = 1)
    }
    const PN = (NN, nN) => {
        if (!NN.beforeMatch) return;
        if (NN.starts) throw new Error("beforeMatch cannot be used with starts");
        const eN = Object.assign({}, NN);
        Object.keys(NN).forEach((nN => {
          delete NN[nN]
        })), NN.keywords = eN.keywords, NN.cr = BN(eN.beforeMatch, rN(eN.cr)), NN.starts = {
          relevance: 0,
          contains: [Object.assign(eN, {
            endsParent: !0
          })]
        }, NN.relevance = 0, delete eN.beforeMatch
      },
      EN = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function mN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const tN = Object.create(null);
      return "string" === typeof NN ? ON(eN, NN.split(" ")) : Array.isArray(NN) ? ON(eN, NN) : Object.keys(NN).forEach((function(eN) {
        Object.assign(tN, mN(NN[eN], nN, eN))
      })), tN;

      function ON(NN, eN) {
        nN && (eN = eN.map((NN => NN.toLowerCase()))), eN.forEach((function(nN) {
          const eN = nN.split("|");
          tN[eN[0]] = [NN, WN(eN[0], eN[1])]
        }))
      }
    }

    function WN(NN, nN) {
      return nN ? Number(nN) : function(NN) {
        return EN.includes(NN.toLowerCase())
      }(NN) ? 0 : 1
    }
    const zN = {},
      qN = NN => {
        console.error(NN)
      },
      AN = function(NN) {
        for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
        console.log(`WARN: ${NN}`, ...eN)
      },
      Nn = (NN, nN) => {
        zN[`${NN}/${nN}`] || (console.log(`Deprecated as of ${NN}. ${nN}`), zN[`${NN}/${nN}`] = !0)
      },
      nn = new Error;

    function en(NN, nN, eN) {
      let {
        key: tN
      } = eN, ON = 0;
      const VN = NN[tN],
        uN = {},
        KN = {};
      for (let HN = 1; HN <= nN.length; HN++) KN[HN + ON] = VN[HN], uN[HN + ON] = !0, ON += TN(nN[HN - 1]);
      NN[tN] = KN, NN[tN]._emit = uN, NN[tN]._multi = !0
    }

    function tn(NN) {
      ! function(NN) {
        NN.scope && "object" === typeof NN.scope && null !== NN.scope && (NN.beginScope = NN.scope, delete NN.scope)
      }(NN), "string" === typeof NN.beginScope && (NN.beginScope = {
          _wrap: NN.beginScope
        }), "string" === typeof NN.endScope && (NN.endScope = {
          _wrap: NN.endScope
        }),
        function(NN) {
          if (Array.isArray(NN.cr)) {
            if (NN.skip || NN.excludeBegin || NN.returnBegin) throw qN("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), nn;
            if ("object" !== typeof NN.beginScope || null === NN.beginScope) throw qN("beginScope must be object"), nn;
            en(NN, NN.cr, {
              key: "beginScope"
            }), NN.cr = RN(NN.cr, {
              joinWith: ""
            })
          }
        }(NN),
        function(NN) {
          if (Array.isArray(NN.end)) {
            if (NN.skip || NN.excludeEnd || NN.returnEnd) throw qN("skip, excludeEnd, returnEnd not compatible with endScope: {}"), nn;
            if ("object" !== typeof NN.endScope || null === NN.endScope) throw qN("endScope must be object"), nn;
            en(NN, NN.end, {
              key: "endScope"
            }), NN.end = RN(NN.end, {
              joinWith: ""
            })
          }
        }(NN)
    }

    function On(NN) {
      function nN(nN, eN) {
        return new RegExp(fN(nN), "m" + (NN.case_insensitive ? "i" : "") + (NN.unicodeRegex ? "u" : "") + (eN ? "g" : ""))
      }
      class eN {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(NN, nN) {
          nN.position = this.position++, this.matchIndexes[this.matchAt] = nN, this.regexes.push([nN, NN]), this.matchAt += TN(NN) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const NN = this.regexes.map((NN => NN[1]));
          this.matcherRe = nN(RN(NN, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(NN) {
          this.matcherRe.lastIndex = this.lastIndex;
          const nN = this.matcherRe.exec(NN);
          if (!nN) return null;
          const eN = nN.findIndex(((NN, nN) => nN > 0 && void 0 !== NN)),
            tN = this.matchIndexes[eN];
          return nN.splice(0, eN), Object.assign(nN, tN)
        }
      }
      class tN {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(NN) {
          if (this.multiRegexes[NN]) return this.multiRegexes[NN];
          const nN = new eN;
          return this.rules.slice(NN).forEach((NN => {
            let [eN, tN] = NN;
            return nN.addRule(eN, tN)
          })), nN.compile(), this.multiRegexes[NN] = nN, nN
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(NN, nN) {
          this.rules.push([NN, nN]), "cr" === nN.type && this.count++
        }
        exec(NN) {
          const nN = this.getMatcher(this.regexIndex);
          nN.lastIndex = this.lastIndex;
          let eN = nN.exec(NN);
          if (this.resumingScanAtSamePosition())
            if (eN && eN.index === this.lastIndex);
            else {
              const nN = this.getMatcher(0);
              nN.lastIndex = this.lastIndex + 1, eN = nN.exec(NN)
            } return eN && (this.regexIndex += eN.position + 1, this.regexIndex === this.count && this.considerAll()), eN
        }
      }
      if (NN.compilerExtensions || (NN.compilerExtensions = []), NN.contains && NN.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return NN.classNameAliases = ON(NN.classNameAliases || {}),
        function eN(VN, uN) {
          const KN = VN;
          if (VN.isCompiled) return KN;
          [UN, xN, tn, PN].forEach((NN => NN(VN, uN))), NN.compilerExtensions.forEach((NN => NN(VN, uN))), VN.__beforeBegin = null, [QN, lN, aN].forEach((NN => NN(VN, uN))), VN.isCompiled = !0;
          let HN = null;
          return "object" === typeof VN.keywords && VN.keywords.$pattern && (VN.keywords = Object.assign({}, VN.keywords), HN = VN.keywords.$pattern, delete VN.keywords.$pattern), HN = HN || /\w+/, VN.keywords && (VN.keywords = mN(VN.keywords, NN.case_insensitive)), KN.keywordPatternRe = nN(HN, !0), uN && (VN.cr || (VN.cr = /\B|\b/), KN.beginRe = nN(KN.cr), VN.end || VN.endsWithParent || (VN.end = /\B|\b/), VN.end && (KN.endRe = nN(KN.end)), KN.terminatorEnd = fN(KN.end) || "", VN.endsWithParent && uN.terminatorEnd && (KN.terminatorEnd += (VN.end ? "|" : "") + uN.terminatorEnd)), VN.illegal && (KN.illegalRe = nN(VN.illegal)), VN.contains || (VN.contains = []), VN.contains = [].concat(...VN.contains.map((function(NN) {
            return function(NN) {
              NN.variants && !NN.cachedVariants && (NN.cachedVariants = NN.variants.map((function(nN) {
                return ON(NN, {
                  variants: null
                }, nN)
              })));
              if (NN.cachedVariants) return NN.cachedVariants;
              if (Vn(NN)) return ON(NN, {
                starts: NN.starts ? ON(NN.starts) : null
              });
              if (Object.isFrozen(NN)) return ON(NN);
              return NN
            }("self" === NN ? VN : NN)
          }))), VN.contains.forEach((function(NN) {
            eN(NN, KN)
          })), VN.starts && eN(VN.starts, uN), KN.matcher = function(NN) {
            const nN = new tN;
            return NN.contains.forEach((NN => nN.addRule(NN.cr, {
              rule: NN,
              type: "cr"
            }))), NN.terminatorEnd && nN.addRule(NN.terminatorEnd, {
              type: "end"
            }), NN.illegal && nN.addRule(NN.illegal, {
              type: "illegal"
            }), nN
          }(KN), KN
        }(NN)
    }

    function Vn(NN) {
      return !!NN && (NN.endsWithParent || Vn(NN.starts))
    }
    class un extends Error {
      constructor(NN, nN) {
        super(NN), this.name = "HTMLInjectionError", this.html = nN
      }
    }
    const Kn = tN,
      Hn = ON,
      Fn = Symbol("nomatch"),
      fn = function(NN) {
        const tN = Object.create(null),
          ON = Object.create(null),
          VN = [];
        let uN = !0;
        const KN = "Could not find the language '{}', did you forget to load/include a language module?",
          HN = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let fN = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: FN
        };

        function TN(NN) {
          return fN.noHighlightRe.test(NN)
        }

        function hN(NN, nN, eN) {
          let tN = "",
            ON = "";
          "object" === typeof nN ? (tN = NN, eN = nN.ignoreIllegals, ON = nN.language) : (Nn("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Nn("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), ON = NN, tN = nN), void 0 === eN && (eN = !0);
          const VN = {
            code: tN,
            language: ON
          };
          bN("before:highlight", VN);
          const uN = VN.result ? VN.result : RN(VN.language, VN.code, eN);
          return uN.code = VN.code, bN("after:highlight", uN), uN
        }

        function RN(NN, nN, ON, VN) {
          const HN = Object.create(null);

          function FN() {
            if (!bN.keywords) return void sN.addText(cN);
            let NN = 0;
            bN.keywordPatternRe.lastIndex = 0;
            let nN = bN.keywordPatternRe.exec(cN),
              eN = "";
            for (; nN;) {
              eN += cN.substring(NN, nN.index);
              const ON = JN.case_insensitive ? nN[0].toLowerCase() : nN[0],
                VN = (tN = ON, bN.keywords[tN]);
              if (VN) {
                const [NN, tN] = VN;
                if (sN.addText(eN), eN = "", HN[ON] = (HN[ON] || 0) + 1, HN[ON] <= 7 && (oN += tN), NN.startsWith("_")) eN += nN[0];
                else {
                  const eN = JN.classNameAliases[NN] || NN;
                  dN(nN[0], eN)
                }
              } else eN += nN[0];
              NN = bN.keywordPatternRe.lastIndex, nN = bN.keywordPatternRe.exec(cN)
            }
            var tN;
            eN += cN.substring(NN), sN.addText(eN)
          }

          function rN() {
            null != bN.subLanguage ? function() {
              if ("" === cN) return;
              let NN = null;
              if ("string" === typeof bN.subLanguage) {
                if (!tN[bN.subLanguage]) return void sN.addText(cN);
                NN = RN(bN.subLanguage, cN, !0, GN[bN.subLanguage]), GN[bN.subLanguage] = NN._top
              } else NN = XN(cN, bN.subLanguage.length ? bN.subLanguage : null);
              bN.relevance > 0 && (oN += NN.relevance), sN.__addSublanguage(NN._emitter, NN.language)
            }() : FN(), cN = ""
          }

          function dN(NN, nN) {
            "" !== NN && (sN.startScope(nN), sN.addText(NN), sN.endScope())
          }

          function LN(NN, nN) {
            let eN = 1;
            const tN = nN.length - 1;
            for (; eN <= tN;) {
              if (!NN._emit[eN]) {
                eN++;
                continue
              }
              const tN = JN.classNameAliases[NN[eN]] || NN[eN],
                ON = nN[eN];
              tN ? dN(ON, tN) : (cN = ON, FN(), cN = ""), eN++
            }
          }

          function BN(NN, nN) {
            return NN.scope && "string" === typeof NN.scope && sN.openNode(JN.classNameAliases[NN.scope] || NN.scope), NN.beginScope && (NN.beginScope._wrap ? (dN(cN, JN.classNameAliases[NN.beginScope._wrap] || NN.beginScope._wrap), cN = "") : NN.beginScope._multi && (LN(NN.beginScope, nN), cN = "")), bN = Object.create(NN, {
              parent: {
                value: bN
              }
            }), bN
          }

          function jN(NN, nN, tN) {
            let ON = function(NN, nN) {
              const eN = NN && NN.exec(nN);
              return eN && 0 === eN.index
            }(NN.endRe, tN);
            if (ON) {
              if (NN["on:end"]) {
                const tN = new eN(NN);
                NN["on:end"](nN, tN), tN.isMatchIgnored && (ON = !1)
              }
              if (ON) {
                for (; NN.endsParent && NN.parent;) NN = NN.parent;
                return NN
              }
            }
            if (NN.endsWithParent) return jN(NN.parent, nN, tN)
          }

          function TN(NN) {
            return 0 === bN.matcher.regexIndex ? (cN += NN[0], 1) : (MN = !0, 0)
          }

          function hN(NN) {
            const eN = NN[0],
              tN = nN.substring(NN.index),
              ON = jN(bN, NN, tN);
            if (!ON) return Fn;
            const VN = bN;
            bN.endScope && bN.endScope._wrap ? (rN(), dN(eN, bN.endScope._wrap)) : bN.endScope && bN.endScope._multi ? (rN(), LN(bN.endScope, NN)) : VN.skip ? cN += eN : (VN.returnEnd || VN.excludeEnd || (cN += eN), rN(), VN.excludeEnd && (cN = eN));
            do {
              bN.scope && sN.closeNode(), bN.skip || bN.subLanguage || (oN += bN.relevance), bN = bN.parent
            } while (bN !== ON.parent);
            return ON.starts && BN(ON.starts, NN), VN.returnEnd ? 0 : eN.length
          }
          let YN = {};

          function gN(tN, VN) {
            const KN = VN && VN[0];
            if (cN += tN, null == KN) return rN(), 0;
            if ("cr" === YN.type && "end" === VN.type && YN.index === VN.index && "" === KN) {
              if (cN += nN.slice(VN.index, VN.index + 1), !uN) {
                const nN = new Error(`0 width match regex (${NN})`);
                throw nN.languageName = NN, nN.badRule = YN.rule, nN
              }
              return 1
            }
            if (YN = VN, "cr" === VN.type) return function(NN) {
              const nN = NN[0],
                tN = NN.rule,
                ON = new eN(tN),
                VN = [tN.__beforeBegin, tN["on:begin"]];
              for (const eN of VN)
                if (eN && (eN(NN, ON), ON.isMatchIgnored)) return TN(nN);
              return tN.skip ? cN += nN : (tN.excludeBegin && (cN += nN), rN(), tN.returnBegin || tN.excludeBegin || (cN = nN)), BN(tN, NN), tN.returnBegin ? 0 : nN.length
            }(VN);
            if ("illegal" === VN.type && !ON) {
              const NN = new Error('Illegal lexeme "' + KN + '" for mode "' + (bN.scope || "<unnamed>") + '"');
              throw NN.mode = bN, NN
            }
            if ("end" === VN.type) {
              const NN = hN(VN);
              if (NN !== Fn) return NN
            }
            if ("illegal" === VN.type && "" === KN) return cN += "\n", 1;
            if (CN > 1e5 && CN > 3 * VN.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return cN += KN, KN.length
          }
          const JN = iN(NN);
          if (!JN) throw qN(KN.replace("{}", NN)), new Error('Unknown language: "' + NN + '"');
          const wN = On(JN);
          let ZN = "",
            bN = VN || wN;
          const GN = {},
            sN = new fN.__emitter(fN);
          ! function() {
            const NN = [];
            for (let nN = bN; nN !== JN; nN = nN.parent) nN.scope && NN.unshift(nN.scope);
            NN.forEach((NN => sN.openNode(NN)))
          }();
          let cN = "",
            oN = 0,
            yN = 0,
            CN = 0,
            MN = !1;
          try {
            if (JN.__emitTokens) JN.__emitTokens(nN, sN);
            else {
              for (bN.matcher.considerAll();;) {
                CN++, MN ? MN = !1 : bN.matcher.considerAll(), bN.matcher.lastIndex = yN;
                const NN = bN.matcher.exec(nN);
                if (!NN) break;
                const eN = gN(nN.substring(yN, NN.index), NN);
                yN = NN.index + eN
              }
              gN(nN.substring(yN))
            }
            return sN.finalize(), ZN = sN.toHTML(), {
              language: NN,
              value: ZN,
              relevance: oN,
              illegal: !1,
              _emitter: sN,
              _top: bN
            }
          } catch (DN) {
            if (DN.message && DN.message.includes("Illegal")) return {
              language: NN,
              value: Kn(nN),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: DN.message,
                index: yN,
                context: nN.slice(yN - 100, yN + 100),
                mode: DN.mode,
                resultSoFar: ZN
              },
              _emitter: sN
            };
            if (uN) return {
              language: NN,
              value: Kn(nN),
              illegal: !1,
              relevance: 0,
              errorRaised: DN,
              _emitter: sN,
              _top: bN
            };
            throw DN
          }
        }

        function XN(NN, nN) {
          nN = nN || fN.languages || Object.keys(tN);
          const eN = function(NN) {
              const nN = {
                value: Kn(NN),
                illegal: !1,
                relevance: 0,
                _top: HN,
                _emitter: new fN.__emitter(fN)
              };
              return nN._emitter.addText(NN), nN
            }(NN),
            ON = nN.filter(iN).filter(ZN).map((nN => RN(nN, NN, !1)));
          ON.unshift(eN);
          const VN = ON.sort(((NN, nN) => {
              if (NN.relevance !== nN.relevance) return nN.relevance - NN.relevance;
              if (NN.language && nN.language) {
                if (iN(NN.language).supersetOf === nN.language) return 1;
                if (iN(nN.language).supersetOf === NN.language) return -1
              }
              return 0
            })),
            [uN, KN] = VN,
            FN = uN;
          return FN.secondBest = KN, FN
        }

        function YN(NN) {
          let nN = null;
          const eN = function(NN) {
            let nN = NN.className + " ";
            nN += NN.parentNode ? NN.parentNode.className : "";
            const eN = fN.languageDetectRe.exec(nN);
            if (eN) {
              const nN = iN(eN[1]);
              return nN || (AN(KN.replace("{}", eN[1])), AN("Falling back to no-highlight mode for this block.", NN)), nN ? eN[1] : "no-highlight"
            }
            return nN.split(/\s+/).find((NN => TN(NN) || iN(NN)))
          }(NN);
          if (TN(eN)) return;
          if (bN("before:highlightElement", {
              el: NN,
              language: eN
            }), NN.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", NN);
          if (NN.children.length > 0 && (fN.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(NN)), fN.throwUnescapedHTML)) {
            throw new un("One of your code blocks includes unescaped HTML.", NN.innerHTML)
          }
          nN = NN;
          const tN = nN.textContent,
            VN = eN ? hN(tN, {
              language: eN,
              ignoreIllegals: !0
            }) : XN(tN);
          NN.innerHTML = VN.value, NN.dataset.highlighted = "yes",
            function(NN, nN, eN) {
              const tN = nN && ON[nN] || eN;
              NN.classList.add("hljs"), NN.classList.add(`language-${tN}`)
            }(NN, eN, VN.language), NN.result = {
              language: VN.language,
              re: VN.relevance,
              relevance: VN.relevance
            }, VN.secondBest && (NN.secondBest = {
              language: VN.secondBest.language,
              relevance: VN.secondBest.relevance
            }), bN("after:highlightElement", {
              el: NN,
              result: VN,
              text: tN
            })
        }
        let gN = !1;

        function JN() {
          if ("loading" === document.readyState) return gN || window.addEventListener("DOMContentLoaded", (function() {
            JN()
          }), !1), void(gN = !0);
          document.querySelectorAll(fN.cssSelector).forEach(YN)
        }

        function iN(NN) {
          return NN = (NN || "").toLowerCase(), tN[NN] || tN[ON[NN]]
        }

        function wN(NN, nN) {
          let {
            languageName: eN
          } = nN;
          "string" === typeof NN && (NN = [NN]), NN.forEach((NN => {
            ON[NN.toLowerCase()] = eN
          }))
        }

        function ZN(NN) {
          const nN = iN(NN);
          return nN && !nN.disableAutodetect
        }

        function bN(NN, nN) {
          const eN = NN;
          VN.forEach((function(NN) {
            NN[eN] && NN[eN](nN)
          }))
        }
        Object.assign(NN, {
          highlight: hN,
          highlightAuto: XN,
          highlightAll: JN,
          highlightElement: YN,
          highlightBlock: function(NN) {
            return Nn("10.7.0", "highlightBlock will be removed entirely in v12.0"), Nn("10.7.0", "Please use highlightElement now."), YN(NN)
          },
          configure: function(NN) {
            fN = Hn(fN, NN)
          },
          initHighlighting: () => {
            JN(), Nn("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            JN(), Nn("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(nN, eN) {
            let ON = null;
            try {
              ON = eN(NN)
            } catch (VN) {
              if (qN("Language definition for '{}' could not be registered.".replace("{}", nN)), !uN) throw VN;
              qN(VN), ON = HN
            }
            ON.name || (ON.name = nN), tN[nN] = ON, ON.rawDefinition = eN.bind(null, NN), ON.aliases && wN(ON.aliases, {
              languageName: nN
            })
          },
          unregisterLanguage: function(NN) {
            delete tN[NN];
            for (const nN of Object.keys(ON)) ON[nN] === NN && delete ON[nN]
          },
          listLanguages: function() {
            return Object.keys(tN)
          },
          getLanguage: iN,
          registerAliases: wN,
          autoDetection: ZN,
          inherit: Hn,
          addPlugin: function(NN) {
            ! function(NN) {
              NN["before:highlightBlock"] && !NN["before:highlightElement"] && (NN["before:highlightElement"] = nN => {
                NN["before:highlightBlock"](Object.assign({
                  block: nN.el
                }, nN))
              }), NN["after:highlightBlock"] && !NN["after:highlightElement"] && (NN["after:highlightElement"] = nN => {
                NN["after:highlightBlock"](Object.assign({
                  block: nN.el
                }, nN))
              })
            }(NN), VN.push(NN)
          },
          removePlugin: function(NN) {
            const nN = VN.indexOf(NN); - 1 !== nN && VN.splice(nN, 1)
          }
        }), NN.debugMode = function() {
          uN = !1
        }, NN.safeMode = function() {
          uN = !0
        }, NN.versionString = "11.11.1", NN.regex = {
          concat: BN,
          lookahead: rN,
          either: jN,
          optional: LN,
          anyNumberOfTimes: dN
        };
        for (const eN in SN) "object" === typeof SN[eN] && nN(SN[eN]);
        return Object.assign(NN, SN), NN
      },
      rn = fn({});
    rn.newInstance = () => fn({}), NN.exports = rn, rn.HighlightJS = rn, rn.default = rn
  },
  7127: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    const tN = eN(7131)
  },
  7140: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN
    });
    const tN = "[A-Za-z$_][0-9A-Za-z$_]*",
      ON = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      VN = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      uN = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KN = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      HN = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      FN = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      fN = [].concat(HN, uN, KN);

    function rN(NN) {
      const nN = NN.regex,
        eN = tN,
        rN = "<>",
        dN = "</>",
        LN = {
          cr: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (NN, nN) => {
            const eN = NN[0].length + NN.index,
              tN = NN.input[eN];
            if ("<" === tN || "," === tN) return void nN.ignoreMatch();
            let ON;
            ">" === tN && (((NN, nN) => {
              let {
                after: eN
              } = nN;
              const tN = "</" + NN[0].slice(1);
              return -1 !== NN.input.indexOf(tN, eN)
            })(NN, {
              after: eN
            }) || nN.ignoreMatch());
            const VN = NN.input.substring(eN);
            ((ON = VN.match(/^\s*=/)) || (ON = VN.match(/^\s+extends\s+/)) && 0 === ON.index) && nN.ignoreMatch()
          }
        },
        BN = {
          $pattern: tN,
          keyword: ON,
          literal: VN,
          built_in: fN,
          "variable.language": FN
        },
        jN = "[0-9](_?[0-9])*",
        TN = `\\.(${jN})`,
        hN = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        RN = {
          className: "number",
          variants: [{
            cr: `(\\b(${hN})((${TN})|\\.)?|(${TN}))[eE][+-]?(${jN})\\b`
          }, {
            cr: `\\b(${hN})\\b((${TN})\\b|\\.)?|(${TN})\\b`
          }, {
            cr: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            cr: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            cr: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            cr: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            cr: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        XN = {
          className: "subst",
          cr: "\\$\\{",
          end: "\\}",
          keywords: BN,
          contains: []
        },
        YN = {
          cr: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "xml"
          }
        },
        gN = {
          cr: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "css"
          }
        },
        JN = {
          cr: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "graphql"
          }
        },
        iN = {
          className: "string",
          cr: "`",
          end: "`",
          contains: [NN.BACKSLASH_ESCAPE, XN]
        },
        wN = {
          className: "comment",
          variants: [NN.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              cr: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                cr: "@[A-Za-z]+"
              }, {
                className: "type",
                cr: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                cr: eN + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                cr: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), NN.C_BLOCK_COMMENT_MODE, NN.C_LINE_COMMENT_MODE]
        },
        ZN = [NN.APOS_STRING_MODE, NN.QUOTE_STRING_MODE, YN, gN, JN, iN, {
          match: /\$\d+/
        }, RN];
      XN.contains = ZN.concat({
        cr: /\{/,
        end: /\}/,
        keywords: BN,
        contains: ["self"].concat(ZN)
      });
      const bN = [].concat(wN, XN.contains),
        GN = bN.concat([{
          cr: /(\s*)\(/,
          end: /\)/,
          keywords: BN,
          contains: ["self"].concat(bN)
        }]),
        sN = {
          className: "params",
          cr: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: BN,
          contains: GN
        },
        cN = {
          variants: [{
            match: [/class/, /\s+/, eN, /\s+/, /extends/, /\s+/, nN.concat(eN, "(", nN.concat(/\./, eN), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eN],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        oN = {
          relevance: 0,
          match: nN.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...uN, ...KN]
          }
        },
        yN = {
          variants: [{
            match: [/function/, /\s+/, eN, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [sN],
          illegal: /%/
        };
      const CN = {
        match: nN.concat(/\b/, (MN = [...HN, "super", "import"].map((NN => `${NN}\\s*\\(`)), nN.concat("(?!", MN.join("|"), ")")), eN, nN.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MN;
      const DN = {
          cr: nN.concat(/\./, nN.lookahead(nN.concat(eN, /(?![0-9A-Za-z$_(])/))),
          end: eN,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        pN = {
          match: [/get|set/, /\s+/, eN, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            cr: /\(\)/
          }, sN]
        },
        vN = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + NN.UNDERSCORE_IDENT_RE + ")\\s*=>",
        IN = {
          match: [/const|var|let/, /\s+/, eN, /\s*/, /=\s*/, /(async\s*)?/, nN.lookahead(vN)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [sN]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: BN,
        exports: {
          PARAMS_CONTAINS: GN,
          CLASS_REFERENCE: oN
        },
        illegal: /#(?![$_A-z])/,
        contains: [NN.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          cr: /^\s*['"]use (strict|asm)['"]/
        }, NN.APOS_STRING_MODE, NN.QUOTE_STRING_MODE, YN, gN, JN, iN, wN, {
          match: /\$\d+/
        }, RN, oN, {
          scope: "attr",
          match: eN + nN.lookahead(":"),
          relevance: 0
        }, IN, {
          cr: "(" + NN.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [wN, NN.REGEXP_MODE, {
            className: "function",
            cr: vN,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                cr: NN.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                cr: /\(\s*\)/,
                skip: !0
              }, {
                cr: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: BN,
                contains: GN
              }]
            }]
          }, {
            cr: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              cr: rN,
              end: dN
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              cr: LN.cr,
              "on:begin": LN.isTrulyOpeningTag,
              end: LN.end
            }],
            subLanguage: "xml",
            contains: [{
              cr: LN.cr,
              end: LN.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, yN, {
          beginKeywords: "while if switch catch for"
        }, {
          cr: "\\b(?!function)" + NN.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [sN, NN.inherit(NN.TITLE_MODE, {
            cr: eN,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, DN, {
          match: "\\$" + eN,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [sN]
        }, CN, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, cN, pN, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7149: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN
    });
    const tN = "[A-Za-z$_][0-9A-Za-z$_]*",
      ON = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      VN = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      uN = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KN = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      HN = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      FN = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      fN = [].concat(HN, uN, KN);

    function rN(NN) {
      const nN = NN.regex,
        eN = tN,
        rN = "<>",
        dN = "</>",
        LN = {
          cr: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (NN, nN) => {
            const eN = NN[0].length + NN.index,
              tN = NN.input[eN];
            if ("<" === tN || "," === tN) return void nN.ignoreMatch();
            let ON;
            ">" === tN && (((NN, nN) => {
              let {
                after: eN
              } = nN;
              const tN = "</" + NN[0].slice(1);
              return -1 !== NN.input.indexOf(tN, eN)
            })(NN, {
              after: eN
            }) || nN.ignoreMatch());
            const VN = NN.input.substring(eN);
            ((ON = VN.match(/^\s*=/)) || (ON = VN.match(/^\s+extends\s+/)) && 0 === ON.index) && nN.ignoreMatch()
          }
        },
        BN = {
          $pattern: tN,
          keyword: ON,
          literal: VN,
          built_in: fN,
          "variable.language": FN
        },
        jN = "[0-9](_?[0-9])*",
        TN = `\\.(${jN})`,
        hN = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        RN = {
          className: "number",
          variants: [{
            cr: `(\\b(${hN})((${TN})|\\.)?|(${TN}))[eE][+-]?(${jN})\\b`
          }, {
            cr: `\\b(${hN})\\b((${TN})\\b|\\.)?|(${TN})\\b`
          }, {
            cr: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            cr: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            cr: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            cr: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            cr: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        XN = {
          className: "subst",
          cr: "\\$\\{",
          end: "\\}",
          keywords: BN,
          contains: []
        },
        YN = {
          cr: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "xml"
          }
        },
        gN = {
          cr: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "css"
          }
        },
        JN = {
          cr: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [NN.BACKSLASH_ESCAPE, XN],
            subLanguage: "graphql"
          }
        },
        iN = {
          className: "string",
          cr: "`",
          end: "`",
          contains: [NN.BACKSLASH_ESCAPE, XN]
        },
        wN = {
          className: "comment",
          variants: [NN.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              cr: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                cr: "@[A-Za-z]+"
              }, {
                className: "type",
                cr: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                cr: eN + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                cr: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), NN.C_BLOCK_COMMENT_MODE, NN.C_LINE_COMMENT_MODE]
        },
        ZN = [NN.APOS_STRING_MODE, NN.QUOTE_STRING_MODE, YN, gN, JN, iN, {
          match: /\$\d+/
        }, RN];
      XN.contains = ZN.concat({
        cr: /\{/,
        end: /\}/,
        keywords: BN,
        contains: ["self"].concat(ZN)
      });
      const bN = [].concat(wN, XN.contains),
        GN = bN.concat([{
          cr: /(\s*)\(/,
          end: /\)/,
          keywords: BN,
          contains: ["self"].concat(bN)
        }]),
        sN = {
          className: "params",
          cr: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: BN,
          contains: GN
        },
        cN = {
          variants: [{
            match: [/class/, /\s+/, eN, /\s+/, /extends/, /\s+/, nN.concat(eN, "(", nN.concat(/\./, eN), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eN],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        oN = {
          relevance: 0,
          match: nN.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...uN, ...KN]
          }
        },
        yN = {
          variants: [{
            match: [/function/, /\s+/, eN, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [sN],
          illegal: /%/
        };
      const CN = {
        match: nN.concat(/\b/, (MN = [...HN, "super", "import"].map((NN => `${NN}\\s*\\(`)), nN.concat("(?!", MN.join("|"), ")")), eN, nN.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MN;
      const DN = {
          cr: nN.concat(/\./, nN.lookahead(nN.concat(eN, /(?![0-9A-Za-z$_(])/))),
          end: eN,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        pN = {
          match: [/get|set/, /\s+/, eN, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            cr: /\(\)/
          }, sN]
        },
        vN = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + NN.UNDERSCORE_IDENT_RE + ")\\s*=>",
        IN = {
          match: [/const|var|let/, /\s+/, eN, /\s*/, /=\s*/, /(async\s*)?/, nN.lookahead(vN)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [sN]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: BN,
        exports: {
          PARAMS_CONTAINS: GN,
          CLASS_REFERENCE: oN
        },
        illegal: /#(?![$_A-z])/,
        contains: [NN.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          cr: /^\s*['"]use (strict|asm)['"]/
        }, NN.APOS_STRING_MODE, NN.QUOTE_STRING_MODE, YN, gN, JN, iN, wN, {
          match: /\$\d+/
        }, RN, oN, {
          scope: "attr",
          match: eN + nN.lookahead(":"),
          relevance: 0
        }, IN, {
          cr: "(" + NN.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [wN, NN.REGEXP_MODE, {
            className: "function",
            cr: vN,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                cr: NN.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                cr: /\(\s*\)/,
                skip: !0
              }, {
                cr: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: BN,
                contains: GN
              }]
            }]
          }, {
            cr: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              cr: rN,
              end: dN
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              cr: LN.cr,
              "on:begin": LN.isTrulyOpeningTag,
              end: LN.end
            }],
            subLanguage: "xml",
            contains: [{
              cr: LN.cr,
              end: LN.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, yN, {
          beginKeywords: "while if switch catch for"
        }, {
          cr: "\\b(?!function)" + NN.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [sN, NN.inherit(NN.TITLE_MODE, {
            cr: eN,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, DN, {
          match: "\\$" + eN,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [sN]
        }, CN, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, cN, pN, {
          match: /\$[(.]/
        }]
      }
    }

    function dN(NN) {
      const nN = NN.regex,
        eN = rN(NN),
        uN = tN,
        KN = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        HN = {
          cr: [/namespace/, /\s+/, NN.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        dN = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: KN
          },
          contains: [eN.exports.CLASS_REFERENCE]
        },
        LN = {
          $pattern: tN,
          keyword: ON.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: VN,
          built_in: fN.concat(KN),
          "variable.language": FN
        },
        BN = {
          className: "meta",
          cr: "@" + uN
        },
        jN = (NN, nN, eN) => {
          const tN = NN.contains.findIndex((NN => NN.label === nN));
          if (-1 === tN) throw new Error("can not find mode to replace");
          NN.contains.splice(tN, 1, eN)
        };
      Object.assign(eN.keywords, LN), eN.exports.PARAMS_CONTAINS.push(BN);
      const TN = eN.contains.find((NN => "attr" === NN.scope)),
        hN = Object.assign({}, TN, {
          match: nN.concat(uN, nN.lookahead(/\s*\?:/))
        });
      eN.exports.PARAMS_CONTAINS.push([eN.exports.CLASS_REFERENCE, TN, hN]), eN.contains = eN.contains.concat([BN, HN, dN, hN]), jN(eN, "shebang", NN.SHEBANG()), jN(eN, "use_strict", {
        className: "meta",
        relevance: 10,
        cr: /^\s*['"]use strict['"]/
      });
      return eN.contains.find((NN => "func.def" === NN.label)).relevance = 0, Object.assign(eN, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), eN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);