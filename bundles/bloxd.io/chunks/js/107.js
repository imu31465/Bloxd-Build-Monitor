export const id = 107;
export const ids = [107];
export const modules = {
  6744: bb => {
    function Lb(bb) {
      return bb instanceof Map ? bb.clear = bb.delete = bb.set = function() {
        throw new Error("map is read-only")
      } : bb instanceof Set && (bb.add = bb.clear = bb.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(bb), Object.getOwnPropertyNames(bb).forEach((Qb => {
        const Yb = bb[Qb],
          Vb = typeof Yb;
        "object" !== Vb && "function" !== Vb || Object.isFrozen(Yb) || Lb(Yb)
      })), bb
    }
    class Qb {
      constructor(bb) {
        void 0 === bb.data && (bb.data = {}), this.data = bb.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Yb(bb) {
      return bb.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Vb(bb) {
      const Lb = Object.create(null);
      for (const Hb in bb) Lb[Hb] = bb[Hb];
      for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
      return Yb.forEach((function(bb) {
        for (const Qb in bb) Lb[Qb] = bb[Qb]
      })), Lb
    }
    const Hb = bb => !!bb.scope;
    class Sb {
      constructor(bb, Lb) {
        this.buffer = "", this.classPrefix = Lb.classPrefix, bb.walk(this)
      }
      addText(bb) {
        this.buffer += Yb(bb)
      }
      openNode(bb) {
        if (!Hb(bb)) return;
        const Lb = ((bb, Lb) => {
          let {
            prefix: Qb
          } = Lb;
          if (bb.startsWith("language:")) return bb.replace("language:", "language-");
          if (bb.includes(".")) {
            const Lb = bb.split(".");
            return [`${Qb}${Lb.shift()}`, ...Lb.map(((bb, Lb) => `${bb}${"_".repeat(Lb+1)}`))].join(" ")
          }
          return `${Qb}${bb}`
        })(bb.scope, {
          prefix: this.classPrefix
        });
        this.span(Lb)
      }
      closeNode(bb) {
        Hb(bb) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(bb) {
        this.buffer += `<span class="${bb}">`
      }
    }
    const rb = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lb = {
        children: []
      };
      return Object.assign(Lb, bb), Lb
    };
    class fb {
      constructor() {
        this.gJ = rb(), this.stack = [this.gJ]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.gJ
      }
      add(bb) {
        this.top.children.push(bb)
      }
      openNode(bb) {
        const Lb = rb({
          scope: bb
        });
        this.add(Lb), this.stack.push(Lb)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.gJ, null, 4)
      }
      walk(bb) {
        return this.constructor._walk(bb, this.gJ)
      }
      static _walk(bb, Lb) {
        return "string" === typeof Lb ? bb.addText(Lb) : Lb.children && (bb.openNode(Lb), Lb.children.forEach((Lb => this._walk(bb, Lb))), bb.closeNode(Lb)), bb
      }
      static _collapse(bb) {
        "string" !== typeof bb && bb.children && (bb.children.every((bb => "string" === typeof bb)) ? bb.children = [bb.children.join("")] : bb.children.forEach((bb => {
          fb._collapse(bb)
        })))
      }
    }
    class mb extends fb {
      constructor(bb) {
        super(), this.options = bb
      }
      addText(bb) {
        "" !== bb && this.add(bb)
      }
      startScope(bb) {
        this.openNode(bb)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(bb, Lb) {
        const Qb = bb.root;
        Lb && (Qb.scope = `language:${Lb}`), this.add(Qb)
      }
      toHTML() {
        return new Sb(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Ab(bb) {
      return bb ? "string" === typeof bb ? bb : bb.source : null
    }

    function Fb(bb) {
      return Gb("(?=", bb, ")")
    }

    function wb(bb) {
      return Gb("(?:", bb, ")*")
    }

    function Xb(bb) {
      return Gb("(?:", bb, ")?")
    }

    function Gb() {
      for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
      return Lb.map((bb => Ab(bb))).join("")
    }

    function Tb() {
      for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
      const Yb = function(bb) {
        const Lb = bb[bb.length - 1];
        return "object" === typeof Lb && Lb.constructor === Object ? (bb.splice(bb.length - 1, 1), Lb) : {}
      }(Lb);
      return "(" + (Yb.capture ? "" : "?:") + Lb.map((bb => Ab(bb))).join("|") + ")"
    }

    function kb(bb) {
      return new RegExp(bb.toString() + "|").exec("").length - 1
    }
    const ib = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ab(bb, Lb) {
      let {
        joinWith: Qb
      } = Lb, Yb = 0;
      return bb.map((bb => {
        Yb += 1;
        const Lb = Yb;
        let Qb = Ab(bb),
          Vb = "";
        for (; Qb.length > 0;) {
          const bb = ib.exec(Qb);
          if (!bb) {
            Vb += Qb;
            break
          }
          Vb += Qb.substring(0, bb.index), Qb = Qb.substring(bb.index + bb[0].length), "\\" === bb[0][0] && bb[1] ? Vb += "\\" + String(Number(bb[1]) + Lb) : (Vb += bb[0], "(" === bb[0] && Yb++)
        }
        return Vb
      })).map((bb => `(${bb})`)).join(Qb)
    }
    const lb = "[a-zA-Z]\\w*",
      Nb = "[a-zA-Z_]\\w*",
      sb = "\\b\\d+(\\.\\d+)?",
      xb = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      zb = "\\b(0b[01]+)",
      Pb = {
        NF: "\\\\[\\s\\S]",
        relevance: 0
      },
      gb = {
        scope: "string",
        NF: "'",
        end: "'",
        illegal: "\\n",
        contains: [Pb]
      },
      Jb = {
        scope: "string",
        NF: '"',
        end: '"',
        illegal: "\\n",
        contains: [Pb]
      },
      eb = function(bb, Lb) {
        const Qb = Vb({
          scope: "comment",
          NF: bb,
          end: Lb,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Qb.contains.push({
          scope: "doctag",
          NF: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Yb = Tb("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Qb.contains.push({
          NF: Gb(/[ ]+/, "(", Yb, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Qb
      },
      Kb = eb("//", "$"),
      pb = eb("/\\*", "\\*/"),
      Mb = eb("#", "$"),
      ob = {
        scope: "number",
        NF: sb,
        relevance: 0
      },
      jb = {
        scope: "number",
        NF: xb,
        relevance: 0
      },
      Ib = {
        scope: "number",
        NF: zb,
        relevance: 0
      },
      Eb = {
        scope: "regexp",
        NF: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Pb, {
          NF: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Pb]
        }]
      },
      Ob = {
        scope: "title",
        NF: lb,
        relevance: 0
      },
      Bb = {
        scope: "title",
        NF: Nb,
        relevance: 0
      },
      hb = {
        NF: "\\.\\s*" + Nb,
        relevance: 0
      };
    var tb = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: gb,
      BACKSLASH_ESCAPE: Pb,
      BINARY_NUMBER_MODE: Ib,
      BINARY_NUMBER_RE: zb,
      COMMENT: eb,
      C_BLOCK_COMMENT_MODE: pb,
      C_LINE_COMMENT_MODE: Kb,
      C_NUMBER_MODE: jb,
      C_NUMBER_RE: xb,
      END_SAME_AS_BEGIN: function(bb) {
        return Object.assign(bb, {
          "on:begin": (bb, Lb) => {
            Lb.data._beginMatch = bb[1]
          },
          "on:end": (bb, Lb) => {
            Lb.data._beginMatch !== bb[1] && Lb.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Mb,
      IDENT_RE: lb,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: hb,
      NUMBER_MODE: ob,
      NUMBER_RE: sb,
      PHRASAL_WORDS_MODE: {
        NF: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Jb,
      REGEXP_MODE: Eb,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Lb = /^#![ ]*\//;
        return bb.binary && (bb.NF = Gb(Lb, /.*\b/, bb.binary, /\b.*/)), Vb({
          scope: "meta",
          NF: Lb,
          end: /$/,
          relevance: 0,
          "on:begin": (bb, Lb) => {
            0 !== bb.index && Lb.ignoreMatch()
          }
        }, bb)
      },
      TITLE_MODE: Ob,
      UNDERSCORE_IDENT_RE: Nb,
      UNDERSCORE_TITLE_MODE: Bb
    });

    function Cb(bb, Lb) {
      "." === bb.input[bb.index - 1] && Lb.ignoreMatch()
    }

    function qb(bb, Lb) {
      void 0 !== bb.className && (bb.scope = bb.className, delete bb.className)
    }

    function ub(bb, Lb) {
      Lb && bb.beginKeywords && (bb.NF = "\\b(" + bb.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", bb.__beforeBegin = Cb, bb.keywords = bb.keywords || bb.beginKeywords, delete bb.beginKeywords, void 0 === bb.relevance && (bb.relevance = 0))
    }

    function cb(bb, Lb) {
      Array.isArray(bb.illegal) && (bb.illegal = Tb(...bb.illegal))
    }

    function yb(bb, Lb) {
      if (bb.match) {
        if (bb.NF || bb.end) throw new Error("begin & end are not supported with match");
        bb.NF = bb.match, delete bb.match
      }
    }

    function Wb(bb, Lb) {
      void 0 === bb.relevance && (bb.relevance = 1)
    }
    const Db = (bb, Lb) => {
        if (!bb.beforeMatch) return;
        if (bb.starts) throw new Error("beforeMatch cannot be used with starts");
        const Qb = Object.assign({}, bb);
        Object.keys(bb).forEach((Lb => {
          delete bb[Lb]
        })), bb.keywords = Qb.keywords, bb.NF = Gb(Qb.beforeMatch, Fb(Qb.NF)), bb.starts = {
          relevance: 0,
          contains: [Object.assign(Qb, {
            endsParent: !0
          })]
        }, bb.relevance = 0, delete Qb.beforeMatch
      },
      Ub = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Zb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Yb = Object.create(null);
      return "string" === typeof bb ? Vb(Qb, bb.split(" ")) : Array.isArray(bb) ? Vb(Qb, bb) : Object.keys(bb).forEach((function(Qb) {
        Object.assign(Yb, Zb(bb[Qb], Lb, Qb))
      })), Yb;

      function Vb(bb, Qb) {
        Lb && (Qb = Qb.map((bb => bb.toLowerCase()))), Qb.forEach((function(Lb) {
          const Qb = Lb.split("|");
          Yb[Qb[0]] = [bb, nb(Qb[0], Qb[1])]
        }))
      }
    }

    function nb(bb, Lb) {
      return Lb ? Number(Lb) : function(bb) {
        return Ub.includes(bb.toLowerCase())
      }(bb) ? 0 : 1
    }
    const vb = {},
      Rb = bb => {
        console.error(bb)
      },
      db = function(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        console.log(`WARN: ${bb}`, ...Qb)
      },
      bL = (bb, Lb) => {
        vb[`${bb}/${Lb}`] || (console.log(`Deprecated as of ${bb}. ${Lb}`), vb[`${bb}/${Lb}`] = !0)
      },
      LL = new Error;

    function QL(bb, Lb, Qb) {
      let {
        key: Yb
      } = Qb, Vb = 0;
      const Hb = bb[Yb],
        Sb = {},
        rb = {};
      for (let fb = 1; fb <= Lb.length; fb++) rb[fb + Vb] = Hb[fb], Sb[fb + Vb] = !0, Vb += kb(Lb[fb - 1]);
      bb[Yb] = rb, bb[Yb]._emit = Sb, bb[Yb]._multi = !0
    }

    function YL(bb) {
      ! function(bb) {
        bb.scope && "object" === typeof bb.scope && null !== bb.scope && (bb.beginScope = bb.scope, delete bb.scope)
      }(bb), "string" === typeof bb.beginScope && (bb.beginScope = {
          _wrap: bb.beginScope
        }), "string" === typeof bb.endScope && (bb.endScope = {
          _wrap: bb.endScope
        }),
        function(bb) {
          if (Array.isArray(bb.NF)) {
            if (bb.skip || bb.excludeBegin || bb.returnBegin) throw Rb("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), LL;
            if ("object" !== typeof bb.beginScope || null === bb.beginScope) throw Rb("beginScope must be object"), LL;
            QL(bb, bb.NF, {
              key: "beginScope"
            }), bb.NF = ab(bb.NF, {
              joinWith: ""
            })
          }
        }(bb),
        function(bb) {
          if (Array.isArray(bb.end)) {
            if (bb.skip || bb.excludeEnd || bb.returnEnd) throw Rb("skip, excludeEnd, returnEnd not compatible with endScope: {}"), LL;
            if ("object" !== typeof bb.endScope || null === bb.endScope) throw Rb("endScope must be object"), LL;
            QL(bb, bb.end, {
              key: "endScope"
            }), bb.end = ab(bb.end, {
              joinWith: ""
            })
          }
        }(bb)
    }

    function VL(bb) {
      function Lb(Lb, Qb) {
        return new RegExp(Ab(Lb), "m" + (bb.case_insensitive ? "i" : "") + (bb.unicodeRegex ? "u" : "") + (Qb ? "g" : ""))
      }
      class Qb {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(bb, Lb) {
          Lb.position = this.position++, this.matchIndexes[this.matchAt] = Lb, this.regexes.push([Lb, bb]), this.matchAt += kb(bb) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const bb = this.regexes.map((bb => bb[1]));
          this.matcherRe = Lb(ab(bb, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(bb) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Lb = this.matcherRe.exec(bb);
          if (!Lb) return null;
          const Qb = Lb.findIndex(((bb, Lb) => Lb > 0 && void 0 !== bb)),
            Yb = this.matchIndexes[Qb];
          return Lb.splice(0, Qb), Object.assign(Lb, Yb)
        }
      }
      class Yb {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(bb) {
          if (this.multiRegexes[bb]) return this.multiRegexes[bb];
          const Lb = new Qb;
          return this.rules.slice(bb).forEach((bb => {
            let [Qb, Yb] = bb;
            return Lb.addRule(Qb, Yb)
          })), Lb.compile(), this.multiRegexes[bb] = Lb, Lb
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(bb, Lb) {
          this.rules.push([bb, Lb]), "NF" === Lb.type && this.count++
        }
        exec(bb) {
          const Lb = this.getMatcher(this.regexIndex);
          Lb.lastIndex = this.lastIndex;
          let Qb = Lb.exec(bb);
          if (this.resumingScanAtSamePosition())
            if (Qb && Qb.index === this.lastIndex);
            else {
              const Lb = this.getMatcher(0);
              Lb.lastIndex = this.lastIndex + 1, Qb = Lb.exec(bb)
            } return Qb && (this.regexIndex += Qb.position + 1, this.regexIndex === this.count && this.considerAll()), Qb
        }
      }
      if (bb.compilerExtensions || (bb.compilerExtensions = []), bb.contains && bb.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return bb.classNameAliases = Vb(bb.classNameAliases || {}),
        function Qb(Hb, Sb) {
          const rb = Hb;
          if (Hb.isCompiled) return rb;
          [qb, yb, YL, Db].forEach((bb => bb(Hb, Sb))), bb.compilerExtensions.forEach((bb => bb(Hb, Sb))), Hb.__beforeBegin = null, [ub, cb, Wb].forEach((bb => bb(Hb, Sb))), Hb.isCompiled = !0;
          let fb = null;
          return "object" === typeof Hb.keywords && Hb.keywords.$pattern && (Hb.keywords = Object.assign({}, Hb.keywords), fb = Hb.keywords.$pattern, delete Hb.keywords.$pattern), fb = fb || /\w+/, Hb.keywords && (Hb.keywords = Zb(Hb.keywords, bb.case_insensitive)), rb.keywordPatternRe = Lb(fb, !0), Sb && (Hb.NF || (Hb.NF = /\B|\b/), rb.beginRe = Lb(rb.NF), Hb.end || Hb.endsWithParent || (Hb.end = /\B|\b/), Hb.end && (rb.endRe = Lb(rb.end)), rb.terminatorEnd = Ab(rb.end) || "", Hb.endsWithParent && Sb.terminatorEnd && (rb.terminatorEnd += (Hb.end ? "|" : "") + Sb.terminatorEnd)), Hb.illegal && (rb.illegalRe = Lb(Hb.illegal)), Hb.contains || (Hb.contains = []), Hb.contains = [].concat(...Hb.contains.map((function(bb) {
            return function(bb) {
              bb.variants && !bb.cachedVariants && (bb.cachedVariants = bb.variants.map((function(Lb) {
                return Vb(bb, {
                  variants: null
                }, Lb)
              })));
              if (bb.cachedVariants) return bb.cachedVariants;
              if (HL(bb)) return Vb(bb, {
                starts: bb.starts ? Vb(bb.starts) : null
              });
              if (Object.isFrozen(bb)) return Vb(bb);
              return bb
            }("self" === bb ? Hb : bb)
          }))), Hb.contains.forEach((function(bb) {
            Qb(bb, rb)
          })), Hb.starts && Qb(Hb.starts, Sb), rb.matcher = function(bb) {
            const Lb = new Yb;
            return bb.contains.forEach((bb => Lb.addRule(bb.NF, {
              rule: bb,
              type: "NF"
            }))), bb.terminatorEnd && Lb.addRule(bb.terminatorEnd, {
              type: "end"
            }), bb.illegal && Lb.addRule(bb.illegal, {
              type: "illegal"
            }), Lb
          }(rb), rb
        }(bb)
    }

    function HL(bb) {
      return !!bb && (bb.endsWithParent || HL(bb.starts))
    }
    class SL extends Error {
      constructor(bb, Lb) {
        super(bb), this.name = "HTMLInjectionError", this.html = Lb
      }
    }
    const rL = Yb,
      fL = Vb,
      mL = Symbol("nomatch"),
      AL = function(bb) {
        const Yb = Object.create(null),
          Vb = Object.create(null),
          Hb = [];
        let Sb = !0;
        const rb = "Could not find the language '{}', did you forget to load/include a language module?",
          fb = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Ab = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: mb
        };

        function kb(bb) {
          return Ab.noHighlightRe.test(bb)
        }

        function ib(bb, Lb, Qb) {
          let Yb = "",
            Vb = "";
          "object" === typeof Lb ? (Yb = bb, Qb = Lb.ignoreIllegals, Vb = Lb.language) : (bL("10.7.0", "highlight(lang, code, ...args) has been deprecated."), bL("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Vb = bb, Yb = Lb), void 0 === Qb && (Qb = !0);
          const Hb = {
            code: Yb,
            language: Vb
          };
          Jb("before:highlight", Hb);
          const Sb = Hb.result ? Hb.result : ab(Hb.language, Hb.code, Qb);
          return Sb.code = Hb.code, Jb("after:highlight", Sb), Sb
        }

        function ab(bb, Lb, Vb, Hb) {
          const fb = Object.create(null);

          function mb() {
            if (!Jb.keywords) return void Kb.addText(pb);
            let bb = 0;
            Jb.keywordPatternRe.lastIndex = 0;
            let Lb = Jb.keywordPatternRe.exec(pb),
              Qb = "";
            for (; Lb;) {
              Qb += pb.substring(bb, Lb.index);
              const Vb = xb.case_insensitive ? Lb[0].toLowerCase() : Lb[0],
                Hb = (Yb = Vb, Jb.keywords[Yb]);
              if (Hb) {
                const [bb, Yb] = Hb;
                if (Kb.addText(Qb), Qb = "", fb[Vb] = (fb[Vb] || 0) + 1, fb[Vb] <= 7 && (Mb += Yb), bb.startsWith("_")) Qb += Lb[0];
                else {
                  const Qb = xb.classNameAliases[bb] || bb;
                  wb(Lb[0], Qb)
                }
              } else Qb += Lb[0];
              bb = Jb.keywordPatternRe.lastIndex, Lb = Jb.keywordPatternRe.exec(pb)
            }
            var Yb;
            Qb += pb.substring(bb), Kb.addText(Qb)
          }

          function Fb() {
            null != Jb.subLanguage ? function() {
              if ("" === pb) return;
              let bb = null;
              if ("string" === typeof Jb.subLanguage) {
                if (!Yb[Jb.subLanguage]) return void Kb.addText(pb);
                bb = ab(Jb.subLanguage, pb, !0, eb[Jb.subLanguage]), eb[Jb.subLanguage] = bb._top
              } else bb = lb(pb, Jb.subLanguage.length ? Jb.subLanguage : null);
              Jb.relevance > 0 && (Mb += bb.relevance), Kb.__addSublanguage(bb._emitter, bb.language)
            }() : mb(), pb = ""
          }

          function wb(bb, Lb) {
            "" !== bb && (Kb.startScope(Lb), Kb.addText(bb), Kb.endScope())
          }

          function Xb(bb, Lb) {
            let Qb = 1;
            const Yb = Lb.length - 1;
            for (; Qb <= Yb;) {
              if (!bb._emit[Qb]) {
                Qb++;
                continue
              }
              const Yb = xb.classNameAliases[bb[Qb]] || bb[Qb],
                Vb = Lb[Qb];
              Yb ? wb(Vb, Yb) : (pb = Vb, mb(), pb = ""), Qb++
            }
          }

          function Gb(bb, Lb) {
            return bb.scope && "string" === typeof bb.scope && Kb.openNode(xb.classNameAliases[bb.scope] || bb.scope), bb.beginScope && (bb.beginScope._wrap ? (wb(pb, xb.classNameAliases[bb.beginScope._wrap] || bb.beginScope._wrap), pb = "") : bb.beginScope._multi && (Xb(bb.beginScope, Lb), pb = "")), Jb = Object.create(bb, {
              parent: {
                value: Jb
              }
            }), Jb
          }

          function Tb(bb, Lb, Yb) {
            let Vb = function(bb, Lb) {
              const Qb = bb && bb.exec(Lb);
              return Qb && 0 === Qb.index
            }(bb.endRe, Yb);
            if (Vb) {
              if (bb["on:end"]) {
                const Yb = new Qb(bb);
                bb["on:end"](Lb, Yb), Yb.isMatchIgnored && (Vb = !1)
              }
              if (Vb) {
                for (; bb.endsParent && bb.parent;) bb = bb.parent;
                return bb
              }
            }
            if (bb.endsWithParent) return Tb(bb.parent, Lb, Yb)
          }

          function kb(bb) {
            return 0 === Jb.matcher.regexIndex ? (pb += bb[0], 1) : (Ib = !0, 0)
          }

          function ib(bb) {
            const Qb = bb[0],
              Yb = Lb.substring(bb.index),
              Vb = Tb(Jb, bb, Yb);
            if (!Vb) return mL;
            const Hb = Jb;
            Jb.endScope && Jb.endScope._wrap ? (Fb(), wb(Qb, Jb.endScope._wrap)) : Jb.endScope && Jb.endScope._multi ? (Fb(), Xb(Jb.endScope, bb)) : Hb.skip ? pb += Qb : (Hb.returnEnd || Hb.excludeEnd || (pb += Qb), Fb(), Hb.excludeEnd && (pb = Qb));
            do {
              Jb.scope && Kb.closeNode(), Jb.skip || Jb.subLanguage || (Mb += Jb.relevance), Jb = Jb.parent
            } while (Jb !== Vb.parent);
            return Vb.starts && Gb(Vb.starts, bb), Hb.returnEnd ? 0 : Qb.length
          }
          let Nb = {};

          function sb(Yb, Hb) {
            const rb = Hb && Hb[0];
            if (pb += Yb, null == rb) return Fb(), 0;
            if ("NF" === Nb.type && "end" === Hb.type && Nb.index === Hb.index && "" === rb) {
              if (pb += Lb.slice(Hb.index, Hb.index + 1), !Sb) {
                const Lb = new Error(`0 width match regex (${bb})`);
                throw Lb.languageName = bb, Lb.badRule = Nb.rule, Lb
              }
              return 1
            }
            if (Nb = Hb, "NF" === Hb.type) return function(bb) {
              const Lb = bb[0],
                Yb = bb.rule,
                Vb = new Qb(Yb),
                Hb = [Yb.__beforeBegin, Yb["on:begin"]];
              for (const Qb of Hb)
                if (Qb && (Qb(bb, Vb), Vb.isMatchIgnored)) return kb(Lb);
              return Yb.skip ? pb += Lb : (Yb.excludeBegin && (pb += Lb), Fb(), Yb.returnBegin || Yb.excludeBegin || (pb = Lb)), Gb(Yb, bb), Yb.returnBegin ? 0 : Lb.length
            }(Hb);
            if ("illegal" === Hb.type && !Vb) {
              const bb = new Error('Illegal lexeme "' + rb + '" for mode "' + (Jb.scope || "<unnamed>") + '"');
              throw bb.mode = Jb, bb
            }
            if ("end" === Hb.type) {
              const bb = ib(Hb);
              if (bb !== mL) return bb
            }
            if ("illegal" === Hb.type && "" === rb) return pb += "\n", 1;
            if (jb > 1e5 && jb > 3 * Hb.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return pb += rb, rb.length
          }
          const xb = zb(bb);
          if (!xb) throw Rb(rb.replace("{}", bb)), new Error('Unknown language: "' + bb + '"');
          const Pb = VL(xb);
          let gb = "",
            Jb = Hb || Pb;
          const eb = {},
            Kb = new Ab.__emitter(Ab);
          ! function() {
            const bb = [];
            for (let Lb = Jb; Lb !== xb; Lb = Lb.parent) Lb.scope && bb.unshift(Lb.scope);
            bb.forEach((bb => Kb.openNode(bb)))
          }();
          let pb = "",
            Mb = 0,
            ob = 0,
            jb = 0,
            Ib = !1;
          try {
            if (xb.__emitTokens) xb.__emitTokens(Lb, Kb);
            else {
              for (Jb.matcher.considerAll();;) {
                jb++, Ib ? Ib = !1 : Jb.matcher.considerAll(), Jb.matcher.lastIndex = ob;
                const bb = Jb.matcher.exec(Lb);
                if (!bb) break;
                const Qb = sb(Lb.substring(ob, bb.index), bb);
                ob = bb.index + Qb
              }
              sb(Lb.substring(ob))
            }
            return Kb.finalize(), gb = Kb.toHTML(), {
              language: bb,
              value: gb,
              relevance: Mb,
              illegal: !1,
              _emitter: Kb,
              _top: Jb
            }
          } catch (Eb) {
            if (Eb.message && Eb.message.includes("Illegal")) return {
              language: bb,
              value: rL(Lb),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Eb.message,
                index: ob,
                context: Lb.slice(ob - 100, ob + 100),
                mode: Eb.mode,
                resultSoFar: gb
              },
              _emitter: Kb
            };
            if (Sb) return {
              language: bb,
              value: rL(Lb),
              illegal: !1,
              relevance: 0,
              errorRaised: Eb,
              _emitter: Kb,
              _top: Jb
            };
            throw Eb
          }
        }

        function lb(bb, Lb) {
          Lb = Lb || Ab.languages || Object.keys(Yb);
          const Qb = function(bb) {
              const Lb = {
                value: rL(bb),
                illegal: !1,
                relevance: 0,
                _top: fb,
                _emitter: new Ab.__emitter(Ab)
              };
              return Lb._emitter.addText(bb), Lb
            }(bb),
            Vb = Lb.filter(zb).filter(gb).map((Lb => ab(Lb, bb, !1)));
          Vb.unshift(Qb);
          const Hb = Vb.sort(((bb, Lb) => {
              if (bb.relevance !== Lb.relevance) return Lb.relevance - bb.relevance;
              if (bb.language && Lb.language) {
                if (zb(bb.language).supersetOf === Lb.language) return 1;
                if (zb(Lb.language).supersetOf === bb.language) return -1
              }
              return 0
            })),
            [Sb, rb] = Hb,
            mb = Sb;
          return mb.secondBest = rb, mb
        }

        function Nb(bb) {
          let Lb = null;
          const Qb = function(bb) {
            let Lb = bb.className + " ";
            Lb += bb.parentNode ? bb.parentNode.className : "";
            const Qb = Ab.languageDetectRe.exec(Lb);
            if (Qb) {
              const Lb = zb(Qb[1]);
              return Lb || (db(rb.replace("{}", Qb[1])), db("Falling back to no-highlight mode for this block.", bb)), Lb ? Qb[1] : "no-highlight"
            }
            return Lb.split(/\s+/).find((bb => kb(bb) || zb(bb)))
          }(bb);
          if (kb(Qb)) return;
          if (Jb("before:highlightElement", {
              el: bb,
              language: Qb
            }), bb.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", bb);
          if (bb.children.length > 0 && (Ab.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(bb)), Ab.throwUnescapedHTML)) {
            throw new SL("One of your code blocks includes unescaped HTML.", bb.innerHTML)
          }
          Lb = bb;
          const Yb = Lb.textContent,
            Hb = Qb ? ib(Yb, {
              language: Qb,
              ignoreIllegals: !0
            }) : lb(Yb);
          bb.innerHTML = Hb.value, bb.dataset.highlighted = "yes",
            function(bb, Lb, Qb) {
              const Yb = Lb && Vb[Lb] || Qb;
              bb.classList.add("hljs"), bb.classList.add(`language-${Yb}`)
            }(bb, Qb, Hb.language), bb.result = {
              language: Hb.language,
              re: Hb.relevance,
              relevance: Hb.relevance
            }, Hb.secondBest && (bb.secondBest = {
              language: Hb.secondBest.language,
              relevance: Hb.secondBest.relevance
            }), Jb("after:highlightElement", {
              el: bb,
              result: Hb,
              text: Yb
            })
        }
        let sb = !1;

        function xb() {
          if ("loading" === document.readyState) return sb || window.addEventListener("DOMContentLoaded", (function() {
            xb()
          }), !1), void(sb = !0);
          document.querySelectorAll(Ab.cssSelector).forEach(Nb)
        }

        function zb(bb) {
          return bb = (bb || "").toLowerCase(), Yb[bb] || Yb[Vb[bb]]
        }

        function Pb(bb, Lb) {
          let {
            languageName: Qb
          } = Lb;
          "string" === typeof bb && (bb = [bb]), bb.forEach((bb => {
            Vb[bb.toLowerCase()] = Qb
          }))
        }

        function gb(bb) {
          const Lb = zb(bb);
          return Lb && !Lb.disableAutodetect
        }

        function Jb(bb, Lb) {
          const Qb = bb;
          Hb.forEach((function(bb) {
            bb[Qb] && bb[Qb](Lb)
          }))
        }
        Object.assign(bb, {
          highlight: ib,
          highlightAuto: lb,
          highlightAll: xb,
          highlightElement: Nb,
          highlightBlock: function(bb) {
            return bL("10.7.0", "highlightBlock will be removed entirely in v12.0"), bL("10.7.0", "Please use highlightElement now."), Nb(bb)
          },
          configure: function(bb) {
            Ab = fL(Ab, bb)
          },
          initHighlighting: () => {
            xb(), bL("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            xb(), bL("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Lb, Qb) {
            let Vb = null;
            try {
              Vb = Qb(bb)
            } catch (Hb) {
              if (Rb("Language definition for '{}' could not be registered.".replace("{}", Lb)), !Sb) throw Hb;
              Rb(Hb), Vb = fb
            }
            Vb.name || (Vb.name = Lb), Yb[Lb] = Vb, Vb.rawDefinition = Qb.bind(null, bb), Vb.aliases && Pb(Vb.aliases, {
              languageName: Lb
            })
          },
          unregisterLanguage: function(bb) {
            delete Yb[bb];
            for (const Lb of Object.keys(Vb)) Vb[Lb] === bb && delete Vb[Lb]
          },
          listLanguages: function() {
            return Object.keys(Yb)
          },
          getLanguage: zb,
          registerAliases: Pb,
          autoDetection: gb,
          inherit: fL,
          addPlugin: function(bb) {
            ! function(bb) {
              bb["before:highlightBlock"] && !bb["before:highlightElement"] && (bb["before:highlightElement"] = Lb => {
                bb["before:highlightBlock"](Object.assign({
                  block: Lb.el
                }, Lb))
              }), bb["after:highlightBlock"] && !bb["after:highlightElement"] && (bb["after:highlightElement"] = Lb => {
                bb["after:highlightBlock"](Object.assign({
                  block: Lb.el
                }, Lb))
              })
            }(bb), Hb.push(bb)
          },
          removePlugin: function(bb) {
            const Lb = Hb.indexOf(bb); - 1 !== Lb && Hb.splice(Lb, 1)
          }
        }), bb.debugMode = function() {
          Sb = !1
        }, bb.safeMode = function() {
          Sb = !0
        }, bb.versionString = "11.11.1", bb.regex = {
          concat: Gb,
          lookahead: Fb,
          either: Tb,
          optional: Xb,
          anyNumberOfTimes: wb
        };
        for (const Qb in tb) "object" === typeof tb[Qb] && Lb(tb[Qb]);
        return Object.assign(bb, tb), bb
      },
      FL = AL({});
    FL.newInstance = () => AL({}), bb.exports = FL, FL.HighlightJS = FL, FL.default = FL
  },
  6742: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = Qb(6744)
  },
  6751: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb
    });
    const Yb = "[A-Za-z$_][0-9A-Za-z$_]*",
      Vb = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Hb = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Sb = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      rb = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fb = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      mb = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ab = [].concat(fb, Sb, rb);

    function Fb(bb) {
      const Lb = bb.regex,
        Qb = Yb,
        Fb = "<>",
        wb = "</>",
        Xb = {
          NF: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (bb, Lb) => {
            const Qb = bb[0].length + bb.index,
              Yb = bb.input[Qb];
            if ("<" === Yb || "," === Yb) return void Lb.ignoreMatch();
            let Vb;
            ">" === Yb && (((bb, Lb) => {
              let {
                after: Qb
              } = Lb;
              const Yb = "</" + bb[0].slice(1);
              return -1 !== bb.input.indexOf(Yb, Qb)
            })(bb, {
              after: Qb
            }) || Lb.ignoreMatch());
            const Hb = bb.input.substring(Qb);
            ((Vb = Hb.match(/^\s*=/)) || (Vb = Hb.match(/^\s+extends\s+/)) && 0 === Vb.index) && Lb.ignoreMatch()
          }
        },
        Gb = {
          $pattern: Yb,
          keyword: Vb,
          literal: Hb,
          built_in: Ab,
          "variable.language": mb
        },
        Tb = "[0-9](_?[0-9])*",
        kb = `\\.(${Tb})`,
        ib = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ab = {
          className: "number",
          variants: [{
            NF: `(\\b(${ib})((${kb})|\\.)?|(${kb}))[eE][+-]?(${Tb})\\b`
          }, {
            NF: `\\b(${ib})\\b((${kb})\\b|\\.)?|(${kb})\\b`
          }, {
            NF: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            NF: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            NF: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            NF: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            NF: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        lb = {
          className: "subst",
          NF: "\\$\\{",
          end: "\\}",
          keywords: Gb,
          contains: []
        },
        Nb = {
          NF: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "xml"
          }
        },
        sb = {
          NF: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "css"
          }
        },
        xb = {
          NF: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "graphql"
          }
        },
        zb = {
          className: "string",
          NF: "`",
          end: "`",
          contains: [bb.BACKSLASH_ESCAPE, lb]
        },
        Pb = {
          className: "comment",
          variants: [bb.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              NF: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                NF: "@[A-Za-z]+"
              }, {
                className: "type",
                NF: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                NF: Qb + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                NF: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), bb.C_BLOCK_COMMENT_MODE, bb.C_LINE_COMMENT_MODE]
        },
        gb = [bb.APOS_STRING_MODE, bb.QUOTE_STRING_MODE, Nb, sb, xb, zb, {
          match: /\$\d+/
        }, ab];
      lb.contains = gb.concat({
        NF: /\{/,
        end: /\}/,
        keywords: Gb,
        contains: ["self"].concat(gb)
      });
      const Jb = [].concat(Pb, lb.contains),
        eb = Jb.concat([{
          NF: /(\s*)\(/,
          end: /\)/,
          keywords: Gb,
          contains: ["self"].concat(Jb)
        }]),
        Kb = {
          className: "params",
          NF: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Gb,
          contains: eb
        },
        pb = {
          variants: [{
            match: [/class/, /\s+/, Qb, /\s+/, /extends/, /\s+/, Lb.concat(Qb, "(", Lb.concat(/\./, Qb), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Qb],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Mb = {
          relevance: 0,
          match: Lb.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Sb, ...rb]
          }
        },
        ob = {
          variants: [{
            match: [/function/, /\s+/, Qb, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Kb],
          illegal: /%/
        };
      const jb = {
        match: Lb.concat(/\b/, (Ib = [...fb, "super", "import"].map((bb => `${bb}\\s*\\(`)), Lb.concat("(?!", Ib.join("|"), ")")), Qb, Lb.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ib;
      const Eb = {
          NF: Lb.concat(/\./, Lb.lookahead(Lb.concat(Qb, /(?![0-9A-Za-z$_(])/))),
          end: Qb,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ob = {
          match: [/get|set/, /\s+/, Qb, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            NF: /\(\)/
          }, Kb]
        },
        Bb = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + bb.UNDERSCORE_IDENT_RE + ")\\s*=>",
        hb = {
          match: [/const|var|let/, /\s+/, Qb, /\s*/, /=\s*/, /(async\s*)?/, Lb.lookahead(Bb)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Kb]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Gb,
        exports: {
          PARAMS_CONTAINS: eb,
          CLASS_REFERENCE: Mb
        },
        illegal: /#(?![$_A-z])/,
        contains: [bb.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          NF: /^\s*['"]use (strict|asm)['"]/
        }, bb.APOS_STRING_MODE, bb.QUOTE_STRING_MODE, Nb, sb, xb, zb, Pb, {
          match: /\$\d+/
        }, ab, Mb, {
          scope: "attr",
          match: Qb + Lb.lookahead(":"),
          relevance: 0
        }, hb, {
          NF: "(" + bb.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Pb, bb.REGEXP_MODE, {
            className: "function",
            NF: Bb,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                NF: bb.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                NF: /\(\s*\)/,
                skip: !0
              }, {
                NF: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Gb,
                contains: eb
              }]
            }]
          }, {
            NF: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              NF: Fb,
              end: wb
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              NF: Xb.NF,
              "on:begin": Xb.isTrulyOpeningTag,
              end: Xb.end
            }],
            subLanguage: "xml",
            contains: [{
              NF: Xb.NF,
              end: Xb.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ob, {
          beginKeywords: "while if switch catch for"
        }, {
          NF: "\\b(?!function)" + bb.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Kb, bb.inherit(bb.TITLE_MODE, {
            NF: Qb,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Eb, {
          match: "\\$" + Qb,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Kb]
        }, jb, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, pb, Ob, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6756: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb
    });
    const Yb = "[A-Za-z$_][0-9A-Za-z$_]*",
      Vb = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Hb = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Sb = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      rb = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fb = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      mb = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ab = [].concat(fb, Sb, rb);

    function Fb(bb) {
      const Lb = bb.regex,
        Qb = Yb,
        Fb = "<>",
        wb = "</>",
        Xb = {
          NF: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (bb, Lb) => {
            const Qb = bb[0].length + bb.index,
              Yb = bb.input[Qb];
            if ("<" === Yb || "," === Yb) return void Lb.ignoreMatch();
            let Vb;
            ">" === Yb && (((bb, Lb) => {
              let {
                after: Qb
              } = Lb;
              const Yb = "</" + bb[0].slice(1);
              return -1 !== bb.input.indexOf(Yb, Qb)
            })(bb, {
              after: Qb
            }) || Lb.ignoreMatch());
            const Hb = bb.input.substring(Qb);
            ((Vb = Hb.match(/^\s*=/)) || (Vb = Hb.match(/^\s+extends\s+/)) && 0 === Vb.index) && Lb.ignoreMatch()
          }
        },
        Gb = {
          $pattern: Yb,
          keyword: Vb,
          literal: Hb,
          built_in: Ab,
          "variable.language": mb
        },
        Tb = "[0-9](_?[0-9])*",
        kb = `\\.(${Tb})`,
        ib = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ab = {
          className: "number",
          variants: [{
            NF: `(\\b(${ib})((${kb})|\\.)?|(${kb}))[eE][+-]?(${Tb})\\b`
          }, {
            NF: `\\b(${ib})\\b((${kb})\\b|\\.)?|(${kb})\\b`
          }, {
            NF: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            NF: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            NF: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            NF: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            NF: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        lb = {
          className: "subst",
          NF: "\\$\\{",
          end: "\\}",
          keywords: Gb,
          contains: []
        },
        Nb = {
          NF: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "xml"
          }
        },
        sb = {
          NF: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "css"
          }
        },
        xb = {
          NF: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [bb.BACKSLASH_ESCAPE, lb],
            subLanguage: "graphql"
          }
        },
        zb = {
          className: "string",
          NF: "`",
          end: "`",
          contains: [bb.BACKSLASH_ESCAPE, lb]
        },
        Pb = {
          className: "comment",
          variants: [bb.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              NF: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                NF: "@[A-Za-z]+"
              }, {
                className: "type",
                NF: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                NF: Qb + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                NF: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), bb.C_BLOCK_COMMENT_MODE, bb.C_LINE_COMMENT_MODE]
        },
        gb = [bb.APOS_STRING_MODE, bb.QUOTE_STRING_MODE, Nb, sb, xb, zb, {
          match: /\$\d+/
        }, ab];
      lb.contains = gb.concat({
        NF: /\{/,
        end: /\}/,
        keywords: Gb,
        contains: ["self"].concat(gb)
      });
      const Jb = [].concat(Pb, lb.contains),
        eb = Jb.concat([{
          NF: /(\s*)\(/,
          end: /\)/,
          keywords: Gb,
          contains: ["self"].concat(Jb)
        }]),
        Kb = {
          className: "params",
          NF: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Gb,
          contains: eb
        },
        pb = {
          variants: [{
            match: [/class/, /\s+/, Qb, /\s+/, /extends/, /\s+/, Lb.concat(Qb, "(", Lb.concat(/\./, Qb), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Qb],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Mb = {
          relevance: 0,
          match: Lb.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Sb, ...rb]
          }
        },
        ob = {
          variants: [{
            match: [/function/, /\s+/, Qb, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Kb],
          illegal: /%/
        };
      const jb = {
        match: Lb.concat(/\b/, (Ib = [...fb, "super", "import"].map((bb => `${bb}\\s*\\(`)), Lb.concat("(?!", Ib.join("|"), ")")), Qb, Lb.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ib;
      const Eb = {
          NF: Lb.concat(/\./, Lb.lookahead(Lb.concat(Qb, /(?![0-9A-Za-z$_(])/))),
          end: Qb,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ob = {
          match: [/get|set/, /\s+/, Qb, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            NF: /\(\)/
          }, Kb]
        },
        Bb = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + bb.UNDERSCORE_IDENT_RE + ")\\s*=>",
        hb = {
          match: [/const|var|let/, /\s+/, Qb, /\s*/, /=\s*/, /(async\s*)?/, Lb.lookahead(Bb)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Kb]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Gb,
        exports: {
          PARAMS_CONTAINS: eb,
          CLASS_REFERENCE: Mb
        },
        illegal: /#(?![$_A-z])/,
        contains: [bb.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          NF: /^\s*['"]use (strict|asm)['"]/
        }, bb.APOS_STRING_MODE, bb.QUOTE_STRING_MODE, Nb, sb, xb, zb, Pb, {
          match: /\$\d+/
        }, ab, Mb, {
          scope: "attr",
          match: Qb + Lb.lookahead(":"),
          relevance: 0
        }, hb, {
          NF: "(" + bb.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Pb, bb.REGEXP_MODE, {
            className: "function",
            NF: Bb,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                NF: bb.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                NF: /\(\s*\)/,
                skip: !0
              }, {
                NF: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Gb,
                contains: eb
              }]
            }]
          }, {
            NF: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              NF: Fb,
              end: wb
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              NF: Xb.NF,
              "on:begin": Xb.isTrulyOpeningTag,
              end: Xb.end
            }],
            subLanguage: "xml",
            contains: [{
              NF: Xb.NF,
              end: Xb.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ob, {
          beginKeywords: "while if switch catch for"
        }, {
          NF: "\\b(?!function)" + bb.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Kb, bb.inherit(bb.TITLE_MODE, {
            NF: Qb,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Eb, {
          match: "\\$" + Qb,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Kb]
        }, jb, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, pb, Ob, {
          match: /\$[(.]/
        }]
      }
    }

    function wb(bb) {
      const Lb = bb.regex,
        Qb = Fb(bb),
        Sb = Yb,
        rb = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        fb = {
          NF: [/namespace/, /\s+/, bb.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        wb = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: rb
          },
          contains: [Qb.exports.CLASS_REFERENCE]
        },
        Xb = {
          $pattern: Yb,
          keyword: Vb.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Hb,
          built_in: Ab.concat(rb),
          "variable.language": mb
        },
        Gb = {
          className: "meta",
          NF: "@" + Sb
        },
        Tb = (bb, Lb, Qb) => {
          const Yb = bb.contains.findIndex((bb => bb.label === Lb));
          if (-1 === Yb) throw new Error("can not find mode to replace");
          bb.contains.splice(Yb, 1, Qb)
        };
      Object.assign(Qb.keywords, Xb), Qb.exports.PARAMS_CONTAINS.push(Gb);
      const kb = Qb.contains.find((bb => "attr" === bb.scope)),
        ib = Object.assign({}, kb, {
          match: Lb.concat(Sb, Lb.lookahead(/\s*\?:/))
        });
      Qb.exports.PARAMS_CONTAINS.push([Qb.exports.CLASS_REFERENCE, kb, ib]), Qb.contains = Qb.contains.concat([Gb, fb, wb, ib]), Tb(Qb, "shebang", bb.SHEBANG()), Tb(Qb, "use_strict", {
        className: "meta",
        relevance: 10,
        NF: /^\s*['"]use strict['"]/
      });
      return Qb.contains.find((bb => "func.def" === bb.label)).relevance = 0, Object.assign(Qb, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Qb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);