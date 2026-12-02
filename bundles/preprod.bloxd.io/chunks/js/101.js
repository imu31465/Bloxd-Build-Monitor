export const id = 101;
export const ids = [101];
export const modules = {
  6142: VV => {
    function XV(VV) {
      return VV instanceof Map ? VV.clear = VV.delete = VV.set = function() {
        throw new Error("map is read-only")
      } : VV instanceof Set && (VV.add = VV.clear = VV.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(VV), Object.getOwnPropertyNames(VV).forEach((PV => {
        const tV = VV[PV],
          pV = typeof tV;
        "object" !== pV && "function" !== pV || Object.isFrozen(tV) || XV(tV)
      })), VV
    }
    class PV {
      constructor(VV) {
        void 0 === VV.data && (VV.data = {}), this.data = VV.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function tV(VV) {
      return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function pV(VV) {
      const XV = Object.create(null);
      for (const fV in VV) XV[fV] = VV[fV];
      for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
      return tV.forEach((function(VV) {
        for (const PV in VV) XV[PV] = VV[PV]
      })), XV
    }
    const fV = VV => !!VV.scope;
    class IV {
      constructor(VV, XV) {
        this.buffer = "", this.classPrefix = XV.classPrefix, VV.walk(this)
      }
      addText(VV) {
        this.buffer += tV(VV)
      }
      openNode(VV) {
        if (!fV(VV)) return;
        const XV = ((VV, XV) => {
          let {
            prefix: PV
          } = XV;
          if (VV.startsWith("language:")) return VV.replace("language:", "language-");
          if (VV.includes(".")) {
            const XV = VV.split(".");
            return [`${PV}${XV.shift()}`, ...XV.map(((VV, XV) => `${VV}${"_".repeat(XV+1)}`))].join(" ")
          }
          return `${PV}${VV}`
        })(VV.scope, {
          prefix: this.classPrefix
        });
        this.span(XV)
      }
      closeNode(VV) {
        fV(VV) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(VV) {
        this.buffer += `<span class="${VV}">`
      }
    }
    const SV = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const XV = {
        children: []
      };
      return Object.assign(XV, VV), XV
    };
    class gV {
      constructor() {
        this.pU = SV(), this.stack = [this.pU]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.pU
      }
      add(VV) {
        this.top.children.push(VV)
      }
      openNode(VV) {
        const XV = SV({
          scope: VV
        });
        this.add(XV), this.stack.push(XV)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.pU, null, 4)
      }
      walk(VV) {
        return this.constructor._walk(VV, this.pU)
      }
      static _walk(VV, XV) {
        return "string" === typeof XV ? VV.addText(XV) : XV.children && (VV.openNode(XV), XV.children.forEach((XV => this._walk(VV, XV))), VV.closeNode(XV)), VV
      }
      static _collapse(VV) {
        "string" !== typeof VV && VV.children && (VV.children.every((VV => "string" === typeof VV)) ? VV.children = [VV.children.join("")] : VV.children.forEach((VV => {
          gV._collapse(VV)
        })))
      }
    }
    class jV extends gV {
      constructor(VV) {
        super(), this.options = VV
      }
      addText(VV) {
        "" !== VV && this.add(VV)
      }
      startScope(VV) {
        this.openNode(VV)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(VV, XV) {
        const PV = VV.root;
        XV && (PV.scope = `language:${XV}`), this.add(PV)
      }
      toHTML() {
        return new IV(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function ZV(VV) {
      return VV ? "string" === typeof VV ? VV : VV.source : null
    }

    function cV(VV) {
      return LV("(?=", VV, ")")
    }

    function bV(VV) {
      return LV("(?:", VV, ")*")
    }

    function kV(VV) {
      return LV("(?:", VV, ")?")
    }

    function LV() {
      for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
      return XV.map((VV => ZV(VV))).join("")
    }

    function TV() {
      for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
      const tV = function(VV) {
        const XV = VV[VV.length - 1];
        return "object" === typeof XV && XV.constructor === Object ? (VV.splice(VV.length - 1, 1), XV) : {}
      }(XV);
      return "(" + (tV.capture ? "" : "?:") + XV.map((VV => ZV(VV))).join("|") + ")"
    }

    function wV(VV) {
      return new RegExp(VV.toString() + "|").exec("").length - 1
    }
    const nV = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function eV(VV, XV) {
      let {
        joinWith: PV
      } = XV, tV = 0;
      return VV.map((VV => {
        tV += 1;
        const XV = tV;
        let PV = ZV(VV),
          pV = "";
        for (; PV.length > 0;) {
          const VV = nV.exec(PV);
          if (!VV) {
            pV += PV;
            break
          }
          pV += PV.substring(0, VV.index), PV = PV.substring(VV.index + VV[0].length), "\\" === VV[0][0] && VV[1] ? pV += "\\" + String(Number(VV[1]) + XV) : (pV += VV[0], "(" === VV[0] && tV++)
        }
        return pV
      })).map((VV => `(${VV})`)).join(PV)
    }
    const sV = "[a-zA-Z]\\w*",
      YV = "[a-zA-Z_]\\w*",
      UV = "\\b\\d+(\\.\\d+)?",
      CV = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      lV = "\\b(0b[01]+)",
      EV = {
        sc: "\\\\[\\s\\S]",
        relevance: 0
      },
      OV = {
        scope: "string",
        sc: "'",
        end: "'",
        illegal: "\\n",
        contains: [EV]
      },
      FV = {
        scope: "string",
        sc: '"',
        end: '"',
        illegal: "\\n",
        contains: [EV]
      },
      KV = function(VV, XV) {
        const PV = pV({
          scope: "comment",
          sc: VV,
          end: XV,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        PV.contains.push({
          scope: "doctag",
          sc: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const tV = TV("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return PV.contains.push({
          sc: LV(/[ ]+/, "(", tV, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), PV
      },
      rV = KV("//", "$"),
      WV = KV("/\\*", "\\*/"),
      dV = KV("#", "$"),
      aV = {
        scope: "number",
        sc: UV,
        relevance: 0
      },
      iV = {
        scope: "number",
        sc: CV,
        relevance: 0
      },
      zV = {
        scope: "number",
        sc: lV,
        relevance: 0
      },
      uV = {
        scope: "regexp",
        sc: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [EV, {
          sc: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [EV]
        }]
      },
      vV = {
        scope: "title",
        sc: sV,
        relevance: 0
      },
      DV = {
        scope: "title",
        sc: YV,
        relevance: 0
      },
      BV = {
        sc: "\\.\\s*" + YV,
        relevance: 0
      };
    var QV = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: OV,
      BACKSLASH_ESCAPE: EV,
      BINARY_NUMBER_MODE: zV,
      BINARY_NUMBER_RE: lV,
      COMMENT: KV,
      C_BLOCK_COMMENT_MODE: WV,
      C_LINE_COMMENT_MODE: rV,
      C_NUMBER_MODE: iV,
      C_NUMBER_RE: CV,
      END_SAME_AS_BEGIN: function(VV) {
        return Object.assign(VV, {
          "on:begin": (VV, XV) => {
            XV.data._beginMatch = VV[1]
          },
          "on:end": (VV, XV) => {
            XV.data._beginMatch !== VV[1] && XV.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: dV,
      IDENT_RE: sV,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: BV,
      NUMBER_MODE: aV,
      NUMBER_RE: UV,
      PHRASAL_WORDS_MODE: {
        sc: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: FV,
      REGEXP_MODE: uV,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const XV = /^#![ ]*\//;
        return VV.binary && (VV.sc = LV(XV, /.*\b/, VV.binary, /\b.*/)), pV({
          scope: "meta",
          sc: XV,
          end: /$/,
          relevance: 0,
          "on:begin": (VV, XV) => {
            0 !== VV.index && XV.ignoreMatch()
          }
        }, VV)
      },
      TITLE_MODE: vV,
      UNDERSCORE_IDENT_RE: YV,
      UNDERSCORE_TITLE_MODE: DV
    });

    function oV(VV, XV) {
      "." === VV.input[VV.index - 1] && XV.ignoreMatch()
    }

    function hV(VV, XV) {
      void 0 !== VV.className && (VV.scope = VV.className, delete VV.className)
    }

    function qV(VV, XV) {
      XV && VV.beginKeywords && (VV.sc = "\\b(" + VV.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", VV.__beforeBegin = oV, VV.keywords = VV.keywords || VV.beginKeywords, delete VV.beginKeywords, void 0 === VV.relevance && (VV.relevance = 0))
    }

    function GV(VV, XV) {
      Array.isArray(VV.illegal) && (VV.illegal = TV(...VV.illegal))
    }

    function JV(VV, XV) {
      if (VV.match) {
        if (VV.sc || VV.end) throw new Error("begin & end are not supported with match");
        VV.sc = VV.match, delete VV.match
      }
    }

    function NV(VV, XV) {
      void 0 === VV.relevance && (VV.relevance = 1)
    }
    const RV = (VV, XV) => {
        if (!VV.beforeMatch) return;
        if (VV.starts) throw new Error("beforeMatch cannot be used with starts");
        const PV = Object.assign({}, VV);
        Object.keys(VV).forEach((XV => {
          delete VV[XV]
        })), VV.keywords = PV.keywords, VV.sc = LV(PV.beforeMatch, cV(PV.sc)), VV.starts = {
          relevance: 0,
          contains: [Object.assign(PV, {
            endsParent: !0
          })]
        }, VV.relevance = 0, delete PV.beforeMatch
      },
      MV = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function AV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const tV = Object.create(null);
      return "string" === typeof VV ? pV(PV, VV.split(" ")) : Array.isArray(VV) ? pV(PV, VV) : Object.keys(VV).forEach((function(PV) {
        Object.assign(tV, AV(VV[PV], XV, PV))
      })), tV;

      function pV(VV, PV) {
        XV && (PV = PV.map((VV => VV.toLowerCase()))), PV.forEach((function(XV) {
          const PV = XV.split("|");
          tV[PV[0]] = [VV, yV(PV[0], PV[1])]
        }))
      }
    }

    function yV(VV, XV) {
      return XV ? Number(XV) : function(VV) {
        return MV.includes(VV.toLowerCase())
      }(VV) ? 0 : 1
    }
    const xV = {},
      HV = VV => {
        console.error(VV)
      },
      mV = function(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        console.log(`WARN: ${VV}`, ...PV)
      },
      VX = (VV, XV) => {
        xV[`${VV}/${XV}`] || (console.log(`Deprecated as of ${VV}. ${XV}`), xV[`${VV}/${XV}`] = !0)
      },
      XX = new Error;

    function PX(VV, XV, PV) {
      let {
        key: tV
      } = PV, pV = 0;
      const fV = VV[tV],
        IV = {},
        SV = {};
      for (let gV = 1; gV <= XV.length; gV++) SV[gV + pV] = fV[gV], IV[gV + pV] = !0, pV += wV(XV[gV - 1]);
      VV[tV] = SV, VV[tV]._emit = IV, VV[tV]._multi = !0
    }

    function tX(VV) {
      ! function(VV) {
        VV.scope && "object" === typeof VV.scope && null !== VV.scope && (VV.beginScope = VV.scope, delete VV.scope)
      }(VV), "string" === typeof VV.beginScope && (VV.beginScope = {
          _wrap: VV.beginScope
        }), "string" === typeof VV.endScope && (VV.endScope = {
          _wrap: VV.endScope
        }),
        function(VV) {
          if (Array.isArray(VV.sc)) {
            if (VV.skip || VV.excludeBegin || VV.returnBegin) throw HV("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), XX;
            if ("object" !== typeof VV.beginScope || null === VV.beginScope) throw HV("beginScope must be object"), XX;
            PX(VV, VV.sc, {
              key: "beginScope"
            }), VV.sc = eV(VV.sc, {
              joinWith: ""
            })
          }
        }(VV),
        function(VV) {
          if (Array.isArray(VV.end)) {
            if (VV.skip || VV.excludeEnd || VV.returnEnd) throw HV("skip, excludeEnd, returnEnd not compatible with endScope: {}"), XX;
            if ("object" !== typeof VV.endScope || null === VV.endScope) throw HV("endScope must be object"), XX;
            PX(VV, VV.end, {
              key: "endScope"
            }), VV.end = eV(VV.end, {
              joinWith: ""
            })
          }
        }(VV)
    }

    function pX(VV) {
      function XV(XV, PV) {
        return new RegExp(ZV(XV), "m" + (VV.case_insensitive ? "i" : "") + (VV.unicodeRegex ? "u" : "") + (PV ? "g" : ""))
      }
      class PV {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(VV, XV) {
          XV.position = this.position++, this.matchIndexes[this.matchAt] = XV, this.regexes.push([XV, VV]), this.matchAt += wV(VV) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const VV = this.regexes.map((VV => VV[1]));
          this.matcherRe = XV(eV(VV, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(VV) {
          this.matcherRe.lastIndex = this.lastIndex;
          const XV = this.matcherRe.exec(VV);
          if (!XV) return null;
          const PV = XV.findIndex(((VV, XV) => XV > 0 && void 0 !== VV)),
            tV = this.matchIndexes[PV];
          return XV.splice(0, PV), Object.assign(XV, tV)
        }
      }
      class tV {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(VV) {
          if (this.multiRegexes[VV]) return this.multiRegexes[VV];
          const XV = new PV;
          return this.rules.slice(VV).forEach((VV => {
            let [PV, tV] = VV;
            return XV.addRule(PV, tV)
          })), XV.compile(), this.multiRegexes[VV] = XV, XV
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(VV, XV) {
          this.rules.push([VV, XV]), "sc" === XV.type && this.count++
        }
        exec(VV) {
          const XV = this.getMatcher(this.regexIndex);
          XV.lastIndex = this.lastIndex;
          let PV = XV.exec(VV);
          if (this.resumingScanAtSamePosition())
            if (PV && PV.index === this.lastIndex);
            else {
              const XV = this.getMatcher(0);
              XV.lastIndex = this.lastIndex + 1, PV = XV.exec(VV)
            } return PV && (this.regexIndex += PV.position + 1, this.regexIndex === this.count && this.considerAll()), PV
        }
      }
      if (VV.compilerExtensions || (VV.compilerExtensions = []), VV.contains && VV.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return VV.classNameAliases = pV(VV.classNameAliases || {}),
        function PV(fV, IV) {
          const SV = fV;
          if (fV.isCompiled) return SV;
          [hV, JV, tX, RV].forEach((VV => VV(fV, IV))), VV.compilerExtensions.forEach((VV => VV(fV, IV))), fV.__beforeBegin = null, [qV, GV, NV].forEach((VV => VV(fV, IV))), fV.isCompiled = !0;
          let gV = null;
          return "object" === typeof fV.keywords && fV.keywords.$pattern && (fV.keywords = Object.assign({}, fV.keywords), gV = fV.keywords.$pattern, delete fV.keywords.$pattern), gV = gV || /\w+/, fV.keywords && (fV.keywords = AV(fV.keywords, VV.case_insensitive)), SV.keywordPatternRe = XV(gV, !0), IV && (fV.sc || (fV.sc = /\B|\b/), SV.beginRe = XV(SV.sc), fV.end || fV.endsWithParent || (fV.end = /\B|\b/), fV.end && (SV.endRe = XV(SV.end)), SV.terminatorEnd = ZV(SV.end) || "", fV.endsWithParent && IV.terminatorEnd && (SV.terminatorEnd += (fV.end ? "|" : "") + IV.terminatorEnd)), fV.illegal && (SV.illegalRe = XV(fV.illegal)), fV.contains || (fV.contains = []), fV.contains = [].concat(...fV.contains.map((function(VV) {
            return function(VV) {
              VV.variants && !VV.cachedVariants && (VV.cachedVariants = VV.variants.map((function(XV) {
                return pV(VV, {
                  variants: null
                }, XV)
              })));
              if (VV.cachedVariants) return VV.cachedVariants;
              if (fX(VV)) return pV(VV, {
                starts: VV.starts ? pV(VV.starts) : null
              });
              if (Object.isFrozen(VV)) return pV(VV);
              return VV
            }("self" === VV ? fV : VV)
          }))), fV.contains.forEach((function(VV) {
            PV(VV, SV)
          })), fV.starts && PV(fV.starts, IV), SV.matcher = function(VV) {
            const XV = new tV;
            return VV.contains.forEach((VV => XV.addRule(VV.sc, {
              rule: VV,
              type: "sc"
            }))), VV.terminatorEnd && XV.addRule(VV.terminatorEnd, {
              type: "end"
            }), VV.illegal && XV.addRule(VV.illegal, {
              type: "illegal"
            }), XV
          }(SV), SV
        }(VV)
    }

    function fX(VV) {
      return !!VV && (VV.endsWithParent || fX(VV.starts))
    }
    class IX extends Error {
      constructor(VV, XV) {
        super(VV), this.name = "HTMLInjectionError", this.html = XV
      }
    }
    const SX = tV,
      gX = pV,
      jX = Symbol("nomatch"),
      ZX = function(VV) {
        const tV = Object.create(null),
          pV = Object.create(null),
          fV = [];
        let IV = !0;
        const SV = "Could not find the language '{}', did you forget to load/include a language module?",
          gV = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let ZV = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: jV
        };

        function wV(VV) {
          return ZV.noHighlightRe.test(VV)
        }

        function nV(VV, XV, PV) {
          let tV = "",
            pV = "";
          "object" === typeof XV ? (tV = VV, PV = XV.ignoreIllegals, pV = XV.language) : (VX("10.7.0", "highlight(lang, code, ...args) has been deprecated."), VX("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), pV = VV, tV = XV), void 0 === PV && (PV = !0);
          const fV = {
            code: tV,
            language: pV
          };
          FV("before:highlight", fV);
          const IV = fV.result ? fV.result : eV(fV.language, fV.code, PV);
          return IV.code = fV.code, FV("after:highlight", IV), IV
        }

        function eV(VV, XV, pV, fV) {
          const gV = Object.create(null);

          function jV() {
            if (!FV.keywords) return void rV.addText(WV);
            let VV = 0;
            FV.keywordPatternRe.lastIndex = 0;
            let XV = FV.keywordPatternRe.exec(WV),
              PV = "";
            for (; XV;) {
              PV += WV.substring(VV, XV.index);
              const pV = CV.case_insensitive ? XV[0].toLowerCase() : XV[0],
                fV = (tV = pV, FV.keywords[tV]);
              if (fV) {
                const [VV, tV] = fV;
                if (rV.addText(PV), PV = "", gV[pV] = (gV[pV] || 0) + 1, gV[pV] <= 7 && (dV += tV), VV.startsWith("_")) PV += XV[0];
                else {
                  const PV = CV.classNameAliases[VV] || VV;
                  bV(XV[0], PV)
                }
              } else PV += XV[0];
              VV = FV.keywordPatternRe.lastIndex, XV = FV.keywordPatternRe.exec(WV)
            }
            var tV;
            PV += WV.substring(VV), rV.addText(PV)
          }

          function cV() {
            null != FV.subLanguage ? function() {
              if ("" === WV) return;
              let VV = null;
              if ("string" === typeof FV.subLanguage) {
                if (!tV[FV.subLanguage]) return void rV.addText(WV);
                VV = eV(FV.subLanguage, WV, !0, KV[FV.subLanguage]), KV[FV.subLanguage] = VV._top
              } else VV = sV(WV, FV.subLanguage.length ? FV.subLanguage : null);
              FV.relevance > 0 && (dV += VV.relevance), rV.__addSublanguage(VV._emitter, VV.language)
            }() : jV(), WV = ""
          }

          function bV(VV, XV) {
            "" !== VV && (rV.startScope(XV), rV.addText(VV), rV.endScope())
          }

          function kV(VV, XV) {
            let PV = 1;
            const tV = XV.length - 1;
            for (; PV <= tV;) {
              if (!VV._emit[PV]) {
                PV++;
                continue
              }
              const tV = CV.classNameAliases[VV[PV]] || VV[PV],
                pV = XV[PV];
              tV ? bV(pV, tV) : (WV = pV, jV(), WV = ""), PV++
            }
          }

          function LV(VV, XV) {
            return VV.scope && "string" === typeof VV.scope && rV.openNode(CV.classNameAliases[VV.scope] || VV.scope), VV.beginScope && (VV.beginScope._wrap ? (bV(WV, CV.classNameAliases[VV.beginScope._wrap] || VV.beginScope._wrap), WV = "") : VV.beginScope._multi && (kV(VV.beginScope, XV), WV = "")), FV = Object.create(VV, {
              parent: {
                value: FV
              }
            }), FV
          }

          function TV(VV, XV, tV) {
            let pV = function(VV, XV) {
              const PV = VV && VV.exec(XV);
              return PV && 0 === PV.index
            }(VV.endRe, tV);
            if (pV) {
              if (VV["on:end"]) {
                const tV = new PV(VV);
                VV["on:end"](XV, tV), tV.isMatchIgnored && (pV = !1)
              }
              if (pV) {
                for (; VV.endsParent && VV.parent;) VV = VV.parent;
                return VV
              }
            }
            if (VV.endsWithParent) return TV(VV.parent, XV, tV)
          }

          function wV(VV) {
            return 0 === FV.matcher.regexIndex ? (WV += VV[0], 1) : (zV = !0, 0)
          }

          function nV(VV) {
            const PV = VV[0],
              tV = XV.substring(VV.index),
              pV = TV(FV, VV, tV);
            if (!pV) return jX;
            const fV = FV;
            FV.endScope && FV.endScope._wrap ? (cV(), bV(PV, FV.endScope._wrap)) : FV.endScope && FV.endScope._multi ? (cV(), kV(FV.endScope, VV)) : fV.skip ? WV += PV : (fV.returnEnd || fV.excludeEnd || (WV += PV), cV(), fV.excludeEnd && (WV = PV));
            do {
              FV.scope && rV.closeNode(), FV.skip || FV.subLanguage || (dV += FV.relevance), FV = FV.parent
            } while (FV !== pV.parent);
            return pV.starts && LV(pV.starts, VV), fV.returnEnd ? 0 : PV.length
          }
          let YV = {};

          function UV(tV, fV) {
            const SV = fV && fV[0];
            if (WV += tV, null == SV) return cV(), 0;
            if ("sc" === YV.type && "end" === fV.type && YV.index === fV.index && "" === SV) {
              if (WV += XV.slice(fV.index, fV.index + 1), !IV) {
                const XV = new Error(`0 width match regex (${VV})`);
                throw XV.languageName = VV, XV.badRule = YV.rule, XV
              }
              return 1
            }
            if (YV = fV, "sc" === fV.type) return function(VV) {
              const XV = VV[0],
                tV = VV.rule,
                pV = new PV(tV),
                fV = [tV.__beforeBegin, tV["on:begin"]];
              for (const PV of fV)
                if (PV && (PV(VV, pV), pV.isMatchIgnored)) return wV(XV);
              return tV.skip ? WV += XV : (tV.excludeBegin && (WV += XV), cV(), tV.returnBegin || tV.excludeBegin || (WV = XV)), LV(tV, VV), tV.returnBegin ? 0 : XV.length
            }(fV);
            if ("illegal" === fV.type && !pV) {
              const VV = new Error('Illegal lexeme "' + SV + '" for mode "' + (FV.scope || "<unnamed>") + '"');
              throw VV.mode = FV, VV
            }
            if ("end" === fV.type) {
              const VV = nV(fV);
              if (VV !== jX) return VV
            }
            if ("illegal" === fV.type && "" === SV) return WV += "\n", 1;
            if (iV > 1e5 && iV > 3 * fV.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return WV += SV, SV.length
          }
          const CV = lV(VV);
          if (!CV) throw HV(SV.replace("{}", VV)), new Error('Unknown language: "' + VV + '"');
          const EV = pX(CV);
          let OV = "",
            FV = fV || EV;
          const KV = {},
            rV = new ZV.__emitter(ZV);
          ! function() {
            const VV = [];
            for (let XV = FV; XV !== CV; XV = XV.parent) XV.scope && VV.unshift(XV.scope);
            VV.forEach((VV => rV.openNode(VV)))
          }();
          let WV = "",
            dV = 0,
            aV = 0,
            iV = 0,
            zV = !1;
          try {
            if (CV.__emitTokens) CV.__emitTokens(XV, rV);
            else {
              for (FV.matcher.considerAll();;) {
                iV++, zV ? zV = !1 : FV.matcher.considerAll(), FV.matcher.lastIndex = aV;
                const VV = FV.matcher.exec(XV);
                if (!VV) break;
                const PV = UV(XV.substring(aV, VV.index), VV);
                aV = VV.index + PV
              }
              UV(XV.substring(aV))
            }
            return rV.finalize(), OV = rV.toHTML(), {
              language: VV,
              value: OV,
              relevance: dV,
              illegal: !1,
              _emitter: rV,
              _top: FV
            }
          } catch (uV) {
            if (uV.message && uV.message.includes("Illegal")) return {
              language: VV,
              value: SX(XV),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: uV.message,
                index: aV,
                context: XV.slice(aV - 100, aV + 100),
                mode: uV.mode,
                resultSoFar: OV
              },
              _emitter: rV
            };
            if (IV) return {
              language: VV,
              value: SX(XV),
              illegal: !1,
              relevance: 0,
              errorRaised: uV,
              _emitter: rV,
              _top: FV
            };
            throw uV
          }
        }

        function sV(VV, XV) {
          XV = XV || ZV.languages || Object.keys(tV);
          const PV = function(VV) {
              const XV = {
                value: SX(VV),
                illegal: !1,
                relevance: 0,
                _top: gV,
                _emitter: new ZV.__emitter(ZV)
              };
              return XV._emitter.addText(VV), XV
            }(VV),
            pV = XV.filter(lV).filter(OV).map((XV => eV(XV, VV, !1)));
          pV.unshift(PV);
          const fV = pV.sort(((VV, XV) => {
              if (VV.relevance !== XV.relevance) return XV.relevance - VV.relevance;
              if (VV.language && XV.language) {
                if (lV(VV.language).supersetOf === XV.language) return 1;
                if (lV(XV.language).supersetOf === VV.language) return -1
              }
              return 0
            })),
            [IV, SV] = fV,
            jV = IV;
          return jV.secondBest = SV, jV
        }

        function YV(VV) {
          let XV = null;
          const PV = function(VV) {
            let XV = VV.className + " ";
            XV += VV.parentNode ? VV.parentNode.className : "";
            const PV = ZV.languageDetectRe.exec(XV);
            if (PV) {
              const XV = lV(PV[1]);
              return XV || (mV(SV.replace("{}", PV[1])), mV("Falling back to no-highlight mode for this block.", VV)), XV ? PV[1] : "no-highlight"
            }
            return XV.split(/\s+/).find((VV => wV(VV) || lV(VV)))
          }(VV);
          if (wV(PV)) return;
          if (FV("before:highlightElement", {
              el: VV,
              language: PV
            }), VV.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", VV);
          if (VV.children.length > 0 && (ZV.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(VV)), ZV.throwUnescapedHTML)) {
            throw new IX("One of your code blocks includes unescaped HTML.", VV.innerHTML)
          }
          XV = VV;
          const tV = XV.textContent,
            fV = PV ? nV(tV, {
              language: PV,
              ignoreIllegals: !0
            }) : sV(tV);
          VV.innerHTML = fV.value, VV.dataset.highlighted = "yes",
            function(VV, XV, PV) {
              const tV = XV && pV[XV] || PV;
              VV.classList.add("hljs"), VV.classList.add(`language-${tV}`)
            }(VV, PV, fV.language), VV.result = {
              language: fV.language,
              re: fV.relevance,
              relevance: fV.relevance
            }, fV.secondBest && (VV.secondBest = {
              language: fV.secondBest.language,
              relevance: fV.secondBest.relevance
            }), FV("after:highlightElement", {
              el: VV,
              result: fV,
              text: tV
            })
        }
        let UV = !1;

        function CV() {
          if ("loading" === document.readyState) return UV || window.addEventListener("DOMContentLoaded", (function() {
            CV()
          }), !1), void(UV = !0);
          document.querySelectorAll(ZV.cssSelector).forEach(YV)
        }

        function lV(VV) {
          return VV = (VV || "").toLowerCase(), tV[VV] || tV[pV[VV]]
        }

        function EV(VV, XV) {
          let {
            languageName: PV
          } = XV;
          "string" === typeof VV && (VV = [VV]), VV.forEach((VV => {
            pV[VV.toLowerCase()] = PV
          }))
        }

        function OV(VV) {
          const XV = lV(VV);
          return XV && !XV.disableAutodetect
        }

        function FV(VV, XV) {
          const PV = VV;
          fV.forEach((function(VV) {
            VV[PV] && VV[PV](XV)
          }))
        }
        Object.assign(VV, {
          highlight: nV,
          highlightAuto: sV,
          highlightAll: CV,
          highlightElement: YV,
          highlightBlock: function(VV) {
            return VX("10.7.0", "highlightBlock will be removed entirely in v12.0"), VX("10.7.0", "Please use highlightElement now."), YV(VV)
          },
          configure: function(VV) {
            ZV = gX(ZV, VV)
          },
          initHighlighting: () => {
            CV(), VX("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            CV(), VX("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(XV, PV) {
            let pV = null;
            try {
              pV = PV(VV)
            } catch (fV) {
              if (HV("Language definition for '{}' could not be registered.".replace("{}", XV)), !IV) throw fV;
              HV(fV), pV = gV
            }
            pV.name || (pV.name = XV), tV[XV] = pV, pV.rawDefinition = PV.bind(null, VV), pV.aliases && EV(pV.aliases, {
              languageName: XV
            })
          },
          unregisterLanguage: function(VV) {
            delete tV[VV];
            for (const XV of Object.keys(pV)) pV[XV] === VV && delete pV[XV]
          },
          listLanguages: function() {
            return Object.keys(tV)
          },
          getLanguage: lV,
          registerAliases: EV,
          autoDetection: OV,
          inherit: gX,
          addPlugin: function(VV) {
            ! function(VV) {
              VV["before:highlightBlock"] && !VV["before:highlightElement"] && (VV["before:highlightElement"] = XV => {
                VV["before:highlightBlock"](Object.assign({
                  block: XV.el
                }, XV))
              }), VV["after:highlightBlock"] && !VV["after:highlightElement"] && (VV["after:highlightElement"] = XV => {
                VV["after:highlightBlock"](Object.assign({
                  block: XV.el
                }, XV))
              })
            }(VV), fV.push(VV)
          },
          removePlugin: function(VV) {
            const XV = fV.indexOf(VV); - 1 !== XV && fV.splice(XV, 1)
          }
        }), VV.debugMode = function() {
          IV = !1
        }, VV.safeMode = function() {
          IV = !0
        }, VV.versionString = "11.11.1", VV.regex = {
          concat: LV,
          lookahead: cV,
          either: TV,
          optional: kV,
          anyNumberOfTimes: bV
        };
        for (const PV in QV) "object" === typeof QV[PV] && XV(QV[PV]);
        return Object.assign(VV, QV), VV
      },
      cX = ZX({});
    cX.newInstance = () => ZX({}), VV.exports = cX, cX.HighlightJS = cX, cX.default = cX
  },
  6137: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    const tV = PV(6142)
  },
  6148: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV
    });
    const tV = "[A-Za-z$_][0-9A-Za-z$_]*",
      pV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      fV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      IV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      SV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      gV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      jV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ZV = [].concat(gV, IV, SV);

    function cV(VV) {
      const XV = VV.regex,
        PV = tV,
        cV = "<>",
        bV = "</>",
        kV = {
          sc: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (VV, XV) => {
            const PV = VV[0].length + VV.index,
              tV = VV.input[PV];
            if ("<" === tV || "," === tV) return void XV.ignoreMatch();
            let pV;
            ">" === tV && (((VV, XV) => {
              let {
                after: PV
              } = XV;
              const tV = "</" + VV[0].slice(1);
              return -1 !== VV.input.indexOf(tV, PV)
            })(VV, {
              after: PV
            }) || XV.ignoreMatch());
            const fV = VV.input.substring(PV);
            ((pV = fV.match(/^\s*=/)) || (pV = fV.match(/^\s+extends\s+/)) && 0 === pV.index) && XV.ignoreMatch()
          }
        },
        LV = {
          $pattern: tV,
          keyword: pV,
          literal: fV,
          built_in: ZV,
          "variable.language": jV
        },
        TV = "[0-9](_?[0-9])*",
        wV = `\\.(${TV})`,
        nV = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eV = {
          className: "number",
          variants: [{
            sc: `(\\b(${nV})((${wV})|\\.)?|(${wV}))[eE][+-]?(${TV})\\b`
          }, {
            sc: `\\b(${nV})\\b((${wV})\\b|\\.)?|(${wV})\\b`
          }, {
            sc: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            sc: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            sc: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            sc: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            sc: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        sV = {
          className: "subst",
          sc: "\\$\\{",
          end: "\\}",
          keywords: LV,
          contains: []
        },
        YV = {
          sc: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "xml"
          }
        },
        UV = {
          sc: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "css"
          }
        },
        CV = {
          sc: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "graphql"
          }
        },
        lV = {
          className: "string",
          sc: "`",
          end: "`",
          contains: [VV.BACKSLASH_ESCAPE, sV]
        },
        EV = {
          className: "comment",
          variants: [VV.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              sc: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                sc: "@[A-Za-z]+"
              }, {
                className: "type",
                sc: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                sc: PV + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                sc: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), VV.C_BLOCK_COMMENT_MODE, VV.C_LINE_COMMENT_MODE]
        },
        OV = [VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, YV, UV, CV, lV, {
          match: /\$\d+/
        }, eV];
      sV.contains = OV.concat({
        sc: /\{/,
        end: /\}/,
        keywords: LV,
        contains: ["self"].concat(OV)
      });
      const FV = [].concat(EV, sV.contains),
        KV = FV.concat([{
          sc: /(\s*)\(/,
          end: /\)/,
          keywords: LV,
          contains: ["self"].concat(FV)
        }]),
        rV = {
          className: "params",
          sc: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: LV,
          contains: KV
        },
        WV = {
          variants: [{
            match: [/class/, /\s+/, PV, /\s+/, /extends/, /\s+/, XV.concat(PV, "(", XV.concat(/\./, PV), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, PV],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        dV = {
          relevance: 0,
          match: XV.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...IV, ...SV]
          }
        },
        aV = {
          variants: [{
            match: [/function/, /\s+/, PV, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [rV],
          illegal: /%/
        };
      const iV = {
        match: XV.concat(/\b/, (zV = [...gV, "super", "import"].map((VV => `${VV}\\s*\\(`)), XV.concat("(?!", zV.join("|"), ")")), PV, XV.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var zV;
      const uV = {
          sc: XV.concat(/\./, XV.lookahead(XV.concat(PV, /(?![0-9A-Za-z$_(])/))),
          end: PV,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        vV = {
          match: [/get|set/, /\s+/, PV, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            sc: /\(\)/
          }, rV]
        },
        DV = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + VV.UNDERSCORE_IDENT_RE + ")\\s*=>",
        BV = {
          match: [/const|var|let/, /\s+/, PV, /\s*/, /=\s*/, /(async\s*)?/, XV.lookahead(DV)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [rV]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: LV,
        exports: {
          PARAMS_CONTAINS: KV,
          CLASS_REFERENCE: dV
        },
        illegal: /#(?![$_A-z])/,
        contains: [VV.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          sc: /^\s*['"]use (strict|asm)['"]/
        }, VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, YV, UV, CV, lV, EV, {
          match: /\$\d+/
        }, eV, dV, {
          scope: "attr",
          match: PV + XV.lookahead(":"),
          relevance: 0
        }, BV, {
          sc: "(" + VV.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [EV, VV.REGEXP_MODE, {
            className: "function",
            sc: DV,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                sc: VV.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                sc: /\(\s*\)/,
                skip: !0
              }, {
                sc: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: LV,
                contains: KV
              }]
            }]
          }, {
            sc: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              sc: cV,
              end: bV
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              sc: kV.sc,
              "on:begin": kV.isTrulyOpeningTag,
              end: kV.end
            }],
            subLanguage: "xml",
            contains: [{
              sc: kV.sc,
              end: kV.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, aV, {
          beginKeywords: "while if switch catch for"
        }, {
          sc: "\\b(?!function)" + VV.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [rV, VV.inherit(VV.TITLE_MODE, {
            sc: PV,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, uV, {
          match: "\\$" + PV,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [rV]
        }, iV, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, WV, vV, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6151: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV
    });
    const tV = "[A-Za-z$_][0-9A-Za-z$_]*",
      pV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      fV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      IV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      SV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      gV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      jV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ZV = [].concat(gV, IV, SV);

    function cV(VV) {
      const XV = VV.regex,
        PV = tV,
        cV = "<>",
        bV = "</>",
        kV = {
          sc: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (VV, XV) => {
            const PV = VV[0].length + VV.index,
              tV = VV.input[PV];
            if ("<" === tV || "," === tV) return void XV.ignoreMatch();
            let pV;
            ">" === tV && (((VV, XV) => {
              let {
                after: PV
              } = XV;
              const tV = "</" + VV[0].slice(1);
              return -1 !== VV.input.indexOf(tV, PV)
            })(VV, {
              after: PV
            }) || XV.ignoreMatch());
            const fV = VV.input.substring(PV);
            ((pV = fV.match(/^\s*=/)) || (pV = fV.match(/^\s+extends\s+/)) && 0 === pV.index) && XV.ignoreMatch()
          }
        },
        LV = {
          $pattern: tV,
          keyword: pV,
          literal: fV,
          built_in: ZV,
          "variable.language": jV
        },
        TV = "[0-9](_?[0-9])*",
        wV = `\\.(${TV})`,
        nV = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eV = {
          className: "number",
          variants: [{
            sc: `(\\b(${nV})((${wV})|\\.)?|(${wV}))[eE][+-]?(${TV})\\b`
          }, {
            sc: `\\b(${nV})\\b((${wV})\\b|\\.)?|(${wV})\\b`
          }, {
            sc: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            sc: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            sc: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            sc: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            sc: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        sV = {
          className: "subst",
          sc: "\\$\\{",
          end: "\\}",
          keywords: LV,
          contains: []
        },
        YV = {
          sc: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "xml"
          }
        },
        UV = {
          sc: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "css"
          }
        },
        CV = {
          sc: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, sV],
            subLanguage: "graphql"
          }
        },
        lV = {
          className: "string",
          sc: "`",
          end: "`",
          contains: [VV.BACKSLASH_ESCAPE, sV]
        },
        EV = {
          className: "comment",
          variants: [VV.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              sc: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                sc: "@[A-Za-z]+"
              }, {
                className: "type",
                sc: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                sc: PV + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                sc: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), VV.C_BLOCK_COMMENT_MODE, VV.C_LINE_COMMENT_MODE]
        },
        OV = [VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, YV, UV, CV, lV, {
          match: /\$\d+/
        }, eV];
      sV.contains = OV.concat({
        sc: /\{/,
        end: /\}/,
        keywords: LV,
        contains: ["self"].concat(OV)
      });
      const FV = [].concat(EV, sV.contains),
        KV = FV.concat([{
          sc: /(\s*)\(/,
          end: /\)/,
          keywords: LV,
          contains: ["self"].concat(FV)
        }]),
        rV = {
          className: "params",
          sc: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: LV,
          contains: KV
        },
        WV = {
          variants: [{
            match: [/class/, /\s+/, PV, /\s+/, /extends/, /\s+/, XV.concat(PV, "(", XV.concat(/\./, PV), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, PV],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        dV = {
          relevance: 0,
          match: XV.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...IV, ...SV]
          }
        },
        aV = {
          variants: [{
            match: [/function/, /\s+/, PV, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [rV],
          illegal: /%/
        };
      const iV = {
        match: XV.concat(/\b/, (zV = [...gV, "super", "import"].map((VV => `${VV}\\s*\\(`)), XV.concat("(?!", zV.join("|"), ")")), PV, XV.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var zV;
      const uV = {
          sc: XV.concat(/\./, XV.lookahead(XV.concat(PV, /(?![0-9A-Za-z$_(])/))),
          end: PV,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        vV = {
          match: [/get|set/, /\s+/, PV, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            sc: /\(\)/
          }, rV]
        },
        DV = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + VV.UNDERSCORE_IDENT_RE + ")\\s*=>",
        BV = {
          match: [/const|var|let/, /\s+/, PV, /\s*/, /=\s*/, /(async\s*)?/, XV.lookahead(DV)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [rV]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: LV,
        exports: {
          PARAMS_CONTAINS: KV,
          CLASS_REFERENCE: dV
        },
        illegal: /#(?![$_A-z])/,
        contains: [VV.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          sc: /^\s*['"]use (strict|asm)['"]/
        }, VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, YV, UV, CV, lV, EV, {
          match: /\$\d+/
        }, eV, dV, {
          scope: "attr",
          match: PV + XV.lookahead(":"),
          relevance: 0
        }, BV, {
          sc: "(" + VV.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [EV, VV.REGEXP_MODE, {
            className: "function",
            sc: DV,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                sc: VV.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                sc: /\(\s*\)/,
                skip: !0
              }, {
                sc: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: LV,
                contains: KV
              }]
            }]
          }, {
            sc: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              sc: cV,
              end: bV
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              sc: kV.sc,
              "on:begin": kV.isTrulyOpeningTag,
              end: kV.end
            }],
            subLanguage: "xml",
            contains: [{
              sc: kV.sc,
              end: kV.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, aV, {
          beginKeywords: "while if switch catch for"
        }, {
          sc: "\\b(?!function)" + VV.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [rV, VV.inherit(VV.TITLE_MODE, {
            sc: PV,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, uV, {
          match: "\\$" + PV,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [rV]
        }, iV, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, WV, vV, {
          match: /\$[(.]/
        }]
      }
    }

    function bV(VV) {
      const XV = VV.regex,
        PV = cV(VV),
        IV = tV,
        SV = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        gV = {
          sc: [/namespace/, /\s+/, VV.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        bV = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: SV
          },
          contains: [PV.exports.CLASS_REFERENCE]
        },
        kV = {
          $pattern: tV,
          keyword: pV.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: fV,
          built_in: ZV.concat(SV),
          "variable.language": jV
        },
        LV = {
          className: "meta",
          sc: "@" + IV
        },
        TV = (VV, XV, PV) => {
          const tV = VV.contains.findIndex((VV => VV.label === XV));
          if (-1 === tV) throw new Error("can not find mode to replace");
          VV.contains.splice(tV, 1, PV)
        };
      Object.assign(PV.keywords, kV), PV.exports.PARAMS_CONTAINS.push(LV);
      const wV = PV.contains.find((VV => "attr" === VV.scope)),
        nV = Object.assign({}, wV, {
          match: XV.concat(IV, XV.lookahead(/\s*\?:/))
        });
      PV.exports.PARAMS_CONTAINS.push([PV.exports.CLASS_REFERENCE, wV, nV]), PV.contains = PV.contains.concat([LV, gV, bV, nV]), TV(PV, "shebang", VV.SHEBANG()), TV(PV, "use_strict", {
        className: "meta",
        relevance: 10,
        sc: /^\s*['"]use strict['"]/
      });
      return PV.contains.find((VV => "func.def" === VV.label)).relevance = 0, Object.assign(PV, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), PV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);