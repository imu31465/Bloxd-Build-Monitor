export const id = 110;
export const ids = [110];
export const modules = {
  6910: rr => {
    function Wr(rr) {
      return rr instanceof Map ? rr.clear = rr.delete = rr.set = function() {
        throw new Error("map is read-only")
      } : rr instanceof Set && (rr.add = rr.clear = rr.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(rr), Object.getOwnPropertyNames(rr).forEach((or => {
        const mr = rr[or],
          xr = typeof mr;
        "object" !== xr && "function" !== xr || Object.isFrozen(mr) || Wr(mr)
      })), rr
    }
    class or {
      constructor(rr) {
        void 0 === rr.data && (rr.data = {}), this.data = rr.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function mr(rr) {
      return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function xr(rr) {
      const Wr = Object.create(null);
      for (const Vr in rr) Wr[Vr] = rr[Vr];
      for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
      return mr.forEach((function(rr) {
        for (const or in rr) Wr[or] = rr[or]
      })), Wr
    }
    const Vr = rr => !!rr.scope;
    class Zr {
      constructor(rr, Wr) {
        this.buffer = "", this.classPrefix = Wr.classPrefix, rr.walk(this)
      }
      addText(rr) {
        this.buffer += mr(rr)
      }
      openNode(rr) {
        if (!Vr(rr)) return;
        const Wr = ((rr, Wr) => {
          let {
            prefix: or
          } = Wr;
          if (rr.startsWith("language:")) return rr.replace("language:", "language-");
          if (rr.includes(".")) {
            const Wr = rr.split(".");
            return [`${or}${Wr.shift()}`, ...Wr.map(((rr, Wr) => `${rr}${"_".repeat(Wr+1)}`))].join(" ")
          }
          return `${or}${rr}`
        })(rr.scope, {
          prefix: this.classPrefix
        });
        this.span(Wr)
      }
      closeNode(rr) {
        Vr(rr) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(rr) {
        this.buffer += `<span class="${rr}">`
      }
    }
    const dr = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Wr = {
        children: []
      };
      return Object.assign(Wr, rr), Wr
    };
    class Rr {
      constructor() {
        this.bK = dr(), this.stack = [this.bK]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.bK
      }
      add(rr) {
        this.top.children.push(rr)
      }
      openNode(rr) {
        const Wr = dr({
          scope: rr
        });
        this.add(Wr), this.stack.push(Wr)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.bK, null, 4)
      }
      walk(rr) {
        return this.constructor._walk(rr, this.bK)
      }
      static _walk(rr, Wr) {
        return "string" === typeof Wr ? rr.addText(Wr) : Wr.children && (rr.openNode(Wr), Wr.children.forEach((Wr => this._walk(rr, Wr))), rr.closeNode(Wr)), rr
      }
      static _collapse(rr) {
        "string" !== typeof rr && rr.children && (rr.children.every((rr => "string" === typeof rr)) ? rr.children = [rr.children.join("")] : rr.children.forEach((rr => {
          Rr._collapse(rr)
        })))
      }
    }
    class gr extends Rr {
      constructor(rr) {
        super(), this.options = rr
      }
      addText(rr) {
        "" !== rr && this.add(rr)
      }
      startScope(rr) {
        this.openNode(rr)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(rr, Wr) {
        const or = rr.root;
        Wr && (or.scope = `language:${Wr}`), this.add(or)
      }
      toHTML() {
        return new Zr(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Xr(rr) {
      return rr ? "string" === typeof rr ? rr : rr.source : null
    }

    function nr(rr) {
      return Br("(?=", rr, ")")
    }

    function Sr(rr) {
      return Br("(?:", rr, ")*")
    }

    function Er(rr) {
      return Br("(?:", rr, ")?")
    }

    function Br() {
      for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
      return Wr.map((rr => Xr(rr))).join("")
    }

    function Nr() {
      for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
      const mr = function(rr) {
        const Wr = rr[rr.length - 1];
        return "object" === typeof Wr && Wr.constructor === Object ? (rr.splice(rr.length - 1, 1), Wr) : {}
      }(Wr);
      return "(" + (mr.capture ? "" : "?:") + Wr.map((rr => Xr(rr))).join("|") + ")"
    }

    function Ur(rr) {
      return new RegExp(rr.toString() + "|").exec("").length - 1
    }
    const zr = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Dr(rr, Wr) {
      let {
        joinWith: or
      } = Wr, mr = 0;
      return rr.map((rr => {
        mr += 1;
        const Wr = mr;
        let or = Xr(rr),
          xr = "";
        for (; or.length > 0;) {
          const rr = zr.exec(or);
          if (!rr) {
            xr += or;
            break
          }
          xr += or.substring(0, rr.index), or = or.substring(rr.index + rr[0].length), "\\" === rr[0][0] && rr[1] ? xr += "\\" + String(Number(rr[1]) + Wr) : (xr += rr[0], "(" === rr[0] && mr++)
        }
        return xr
      })).map((rr => `(${rr})`)).join(or)
    }
    const pr = "[a-zA-Z]\\w*",
      Kr = "[a-zA-Z_]\\w*",
      Lr = "\\b\\d+(\\.\\d+)?",
      lr = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Qr = "\\b(0b[01]+)",
      Fr = {
        vn: "\\\\[\\s\\S]",
        relevance: 0
      },
      ar = {
        scope: "string",
        vn: "'",
        end: "'",
        illegal: "\\n",
        contains: [Fr]
      },
      Cr = {
        scope: "string",
        vn: '"',
        end: '"',
        illegal: "\\n",
        contains: [Fr]
      },
      Ar = function(rr, Wr) {
        const or = xr({
          scope: "comment",
          vn: rr,
          end: Wr,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        or.contains.push({
          scope: "doctag",
          vn: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const mr = Nr("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return or.contains.push({
          vn: Br(/[ ]+/, "(", mr, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), or
      },
      fr = Ar("//", "$"),
      wr = Ar("/\\*", "\\*/"),
      Or = Ar("#", "$"),
      kr = {
        scope: "number",
        vn: Lr,
        relevance: 0
      },
      hr = {
        scope: "number",
        vn: lr,
        relevance: 0
      },
      cr = {
        scope: "number",
        vn: Qr,
        relevance: 0
      },
      br = {
        scope: "regexp",
        vn: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Fr, {
          vn: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Fr]
        }]
      },
      Gr = {
        scope: "title",
        vn: pr,
        relevance: 0
      },
      tr = {
        scope: "title",
        vn: Kr,
        relevance: 0
      },
      er = {
        vn: "\\.\\s*" + Kr,
        relevance: 0
      };
    var Ir = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ar,
      BACKSLASH_ESCAPE: Fr,
      BINARY_NUMBER_MODE: cr,
      BINARY_NUMBER_RE: Qr,
      COMMENT: Ar,
      C_BLOCK_COMMENT_MODE: wr,
      C_LINE_COMMENT_MODE: fr,
      C_NUMBER_MODE: hr,
      C_NUMBER_RE: lr,
      END_SAME_AS_BEGIN: function(rr) {
        return Object.assign(rr, {
          "on:begin": (rr, Wr) => {
            Wr.data._beginMatch = rr[1]
          },
          "on:end": (rr, Wr) => {
            Wr.data._beginMatch !== rr[1] && Wr.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Or,
      IDENT_RE: pr,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: er,
      NUMBER_MODE: kr,
      NUMBER_RE: Lr,
      PHRASAL_WORDS_MODE: {
        vn: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Cr,
      REGEXP_MODE: br,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Wr = /^#![ ]*\//;
        return rr.binary && (rr.vn = Br(Wr, /.*\b/, rr.binary, /\b.*/)), xr({
          scope: "meta",
          vn: Wr,
          end: /$/,
          relevance: 0,
          "on:begin": (rr, Wr) => {
            0 !== rr.index && Wr.ignoreMatch()
          }
        }, rr)
      },
      TITLE_MODE: Gr,
      UNDERSCORE_IDENT_RE: Kr,
      UNDERSCORE_TITLE_MODE: tr
    });

    function vr(rr, Wr) {
      "." === rr.input[rr.index - 1] && Wr.ignoreMatch()
    }

    function Mr(rr, Wr) {
      void 0 !== rr.className && (rr.scope = rr.className, delete rr.className)
    }

    function Jr(rr, Wr) {
      Wr && rr.beginKeywords && (rr.vn = "\\b(" + rr.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", rr.__beforeBegin = vr, rr.keywords = rr.keywords || rr.beginKeywords, delete rr.beginKeywords, void 0 === rr.relevance && (rr.relevance = 0))
    }

    function qr(rr, Wr) {
      Array.isArray(rr.illegal) && (rr.illegal = Nr(...rr.illegal))
    }

    function Hr(rr, Wr) {
      if (rr.match) {
        if (rr.vn || rr.end) throw new Error("begin & end are not supported with match");
        rr.vn = rr.match, delete rr.match
      }
    }

    function ur(rr, Wr) {
      void 0 === rr.relevance && (rr.relevance = 1)
    }
    const Tr = (rr, Wr) => {
        if (!rr.beforeMatch) return;
        if (rr.starts) throw new Error("beforeMatch cannot be used with starts");
        const or = Object.assign({}, rr);
        Object.keys(rr).forEach((Wr => {
          delete rr[Wr]
        })), rr.keywords = or.keywords, rr.vn = Br(or.beforeMatch, nr(or.vn)), rr.starts = {
          relevance: 0,
          contains: [Object.assign(or, {
            endsParent: !0
          })]
        }, rr.relevance = 0, delete or.beforeMatch
      },
      Yr = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function sr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const mr = Object.create(null);
      return "string" === typeof rr ? xr(or, rr.split(" ")) : Array.isArray(rr) ? xr(or, rr) : Object.keys(rr).forEach((function(or) {
        Object.assign(mr, sr(rr[or], Wr, or))
      })), mr;

      function xr(rr, or) {
        Wr && (or = or.map((rr => rr.toLowerCase()))), or.forEach((function(Wr) {
          const or = Wr.split("|");
          mr[or[0]] = [rr, yr(or[0], or[1])]
        }))
      }
    }

    function yr(rr, Wr) {
      return Wr ? Number(Wr) : function(rr) {
        return Yr.includes(rr.toLowerCase())
      }(rr) ? 0 : 1
    }
    const ir = {},
      Pr = rr => {
        console.error(rr)
      },
      jr = function(rr) {
        for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
        console.log(`WARN: ${rr}`, ...or)
      },
      rW = (rr, Wr) => {
        ir[`${rr}/${Wr}`] || (console.log(`Deprecated as of ${rr}. ${Wr}`), ir[`${rr}/${Wr}`] = !0)
      },
      WW = new Error;

    function oW(rr, Wr, or) {
      let {
        key: mr
      } = or, xr = 0;
      const Vr = rr[mr],
        Zr = {},
        dr = {};
      for (let Rr = 1; Rr <= Wr.length; Rr++) dr[Rr + xr] = Vr[Rr], Zr[Rr + xr] = !0, xr += Ur(Wr[Rr - 1]);
      rr[mr] = dr, rr[mr]._emit = Zr, rr[mr]._multi = !0
    }

    function mW(rr) {
      ! function(rr) {
        rr.scope && "object" === typeof rr.scope && null !== rr.scope && (rr.beginScope = rr.scope, delete rr.scope)
      }(rr), "string" === typeof rr.beginScope && (rr.beginScope = {
          _wrap: rr.beginScope
        }), "string" === typeof rr.endScope && (rr.endScope = {
          _wrap: rr.endScope
        }),
        function(rr) {
          if (Array.isArray(rr.vn)) {
            if (rr.skip || rr.excludeBegin || rr.returnBegin) throw Pr("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), WW;
            if ("object" !== typeof rr.beginScope || null === rr.beginScope) throw Pr("beginScope must be object"), WW;
            oW(rr, rr.vn, {
              key: "beginScope"
            }), rr.vn = Dr(rr.vn, {
              joinWith: ""
            })
          }
        }(rr),
        function(rr) {
          if (Array.isArray(rr.end)) {
            if (rr.skip || rr.excludeEnd || rr.returnEnd) throw Pr("skip, excludeEnd, returnEnd not compatible with endScope: {}"), WW;
            if ("object" !== typeof rr.endScope || null === rr.endScope) throw Pr("endScope must be object"), WW;
            oW(rr, rr.end, {
              key: "endScope"
            }), rr.end = Dr(rr.end, {
              joinWith: ""
            })
          }
        }(rr)
    }

    function xW(rr) {
      function Wr(Wr, or) {
        return new RegExp(Xr(Wr), "m" + (rr.case_insensitive ? "i" : "") + (rr.unicodeRegex ? "u" : "") + (or ? "g" : ""))
      }
      class or {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(rr, Wr) {
          Wr.position = this.position++, this.matchIndexes[this.matchAt] = Wr, this.regexes.push([Wr, rr]), this.matchAt += Ur(rr) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const rr = this.regexes.map((rr => rr[1]));
          this.matcherRe = Wr(Dr(rr, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(rr) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Wr = this.matcherRe.exec(rr);
          if (!Wr) return null;
          const or = Wr.findIndex(((rr, Wr) => Wr > 0 && void 0 !== rr)),
            mr = this.matchIndexes[or];
          return Wr.splice(0, or), Object.assign(Wr, mr)
        }
      }
      class mr {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(rr) {
          if (this.multiRegexes[rr]) return this.multiRegexes[rr];
          const Wr = new or;
          return this.rules.slice(rr).forEach((rr => {
            let [or, mr] = rr;
            return Wr.addRule(or, mr)
          })), Wr.compile(), this.multiRegexes[rr] = Wr, Wr
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(rr, Wr) {
          this.rules.push([rr, Wr]), "vn" === Wr.type && this.count++
        }
        exec(rr) {
          const Wr = this.getMatcher(this.regexIndex);
          Wr.lastIndex = this.lastIndex;
          let or = Wr.exec(rr);
          if (this.resumingScanAtSamePosition())
            if (or && or.index === this.lastIndex);
            else {
              const Wr = this.getMatcher(0);
              Wr.lastIndex = this.lastIndex + 1, or = Wr.exec(rr)
            } return or && (this.regexIndex += or.position + 1, this.regexIndex === this.count && this.considerAll()), or
        }
      }
      if (rr.compilerExtensions || (rr.compilerExtensions = []), rr.contains && rr.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return rr.classNameAliases = xr(rr.classNameAliases || {}),
        function or(Vr, Zr) {
          const dr = Vr;
          if (Vr.isCompiled) return dr;
          [Mr, Hr, mW, Tr].forEach((rr => rr(Vr, Zr))), rr.compilerExtensions.forEach((rr => rr(Vr, Zr))), Vr.__beforeBegin = null, [Jr, qr, ur].forEach((rr => rr(Vr, Zr))), Vr.isCompiled = !0;
          let Rr = null;
          return "object" === typeof Vr.keywords && Vr.keywords.$pattern && (Vr.keywords = Object.assign({}, Vr.keywords), Rr = Vr.keywords.$pattern, delete Vr.keywords.$pattern), Rr = Rr || /\w+/, Vr.keywords && (Vr.keywords = sr(Vr.keywords, rr.case_insensitive)), dr.keywordPatternRe = Wr(Rr, !0), Zr && (Vr.vn || (Vr.vn = /\B|\b/), dr.beginRe = Wr(dr.vn), Vr.end || Vr.endsWithParent || (Vr.end = /\B|\b/), Vr.end && (dr.endRe = Wr(dr.end)), dr.terminatorEnd = Xr(dr.end) || "", Vr.endsWithParent && Zr.terminatorEnd && (dr.terminatorEnd += (Vr.end ? "|" : "") + Zr.terminatorEnd)), Vr.illegal && (dr.illegalRe = Wr(Vr.illegal)), Vr.contains || (Vr.contains = []), Vr.contains = [].concat(...Vr.contains.map((function(rr) {
            return function(rr) {
              rr.variants && !rr.cachedVariants && (rr.cachedVariants = rr.variants.map((function(Wr) {
                return xr(rr, {
                  variants: null
                }, Wr)
              })));
              if (rr.cachedVariants) return rr.cachedVariants;
              if (VW(rr)) return xr(rr, {
                starts: rr.starts ? xr(rr.starts) : null
              });
              if (Object.isFrozen(rr)) return xr(rr);
              return rr
            }("self" === rr ? Vr : rr)
          }))), Vr.contains.forEach((function(rr) {
            or(rr, dr)
          })), Vr.starts && or(Vr.starts, Zr), dr.matcher = function(rr) {
            const Wr = new mr;
            return rr.contains.forEach((rr => Wr.addRule(rr.vn, {
              rule: rr,
              type: "vn"
            }))), rr.terminatorEnd && Wr.addRule(rr.terminatorEnd, {
              type: "end"
            }), rr.illegal && Wr.addRule(rr.illegal, {
              type: "illegal"
            }), Wr
          }(dr), dr
        }(rr)
    }

    function VW(rr) {
      return !!rr && (rr.endsWithParent || VW(rr.starts))
    }
    class ZW extends Error {
      constructor(rr, Wr) {
        super(rr), this.name = "HTMLInjectionError", this.html = Wr
      }
    }
    const dW = mr,
      RW = xr,
      gW = Symbol("nomatch"),
      XW = function(rr) {
        const mr = Object.create(null),
          xr = Object.create(null),
          Vr = [];
        let Zr = !0;
        const dr = "Could not find the language '{}', did you forget to load/include a language module?",
          Rr = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Xr = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: gr
        };

        function Ur(rr) {
          return Xr.noHighlightRe.test(rr)
        }

        function zr(rr, Wr, or) {
          let mr = "",
            xr = "";
          "object" === typeof Wr ? (mr = rr, or = Wr.ignoreIllegals, xr = Wr.language) : (rW("10.7.0", "highlight(lang, code, ...args) has been deprecated."), rW("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), xr = rr, mr = Wr), void 0 === or && (or = !0);
          const Vr = {
            code: mr,
            language: xr
          };
          Cr("before:highlight", Vr);
          const Zr = Vr.result ? Vr.result : Dr(Vr.language, Vr.code, or);
          return Zr.code = Vr.code, Cr("after:highlight", Zr), Zr
        }

        function Dr(rr, Wr, xr, Vr) {
          const Rr = Object.create(null);

          function gr() {
            if (!Cr.keywords) return void fr.addText(wr);
            let rr = 0;
            Cr.keywordPatternRe.lastIndex = 0;
            let Wr = Cr.keywordPatternRe.exec(wr),
              or = "";
            for (; Wr;) {
              or += wr.substring(rr, Wr.index);
              const xr = lr.case_insensitive ? Wr[0].toLowerCase() : Wr[0],
                Vr = (mr = xr, Cr.keywords[mr]);
              if (Vr) {
                const [rr, mr] = Vr;
                if (fr.addText(or), or = "", Rr[xr] = (Rr[xr] || 0) + 1, Rr[xr] <= 7 && (Or += mr), rr.startsWith("_")) or += Wr[0];
                else {
                  const or = lr.classNameAliases[rr] || rr;
                  Sr(Wr[0], or)
                }
              } else or += Wr[0];
              rr = Cr.keywordPatternRe.lastIndex, Wr = Cr.keywordPatternRe.exec(wr)
            }
            var mr;
            or += wr.substring(rr), fr.addText(or)
          }

          function nr() {
            null != Cr.subLanguage ? function() {
              if ("" === wr) return;
              let rr = null;
              if ("string" === typeof Cr.subLanguage) {
                if (!mr[Cr.subLanguage]) return void fr.addText(wr);
                rr = Dr(Cr.subLanguage, wr, !0, Ar[Cr.subLanguage]), Ar[Cr.subLanguage] = rr._top
              } else rr = pr(wr, Cr.subLanguage.length ? Cr.subLanguage : null);
              Cr.relevance > 0 && (Or += rr.relevance), fr.__addSublanguage(rr._emitter, rr.language)
            }() : gr(), wr = ""
          }

          function Sr(rr, Wr) {
            "" !== rr && (fr.startScope(Wr), fr.addText(rr), fr.endScope())
          }

          function Er(rr, Wr) {
            let or = 1;
            const mr = Wr.length - 1;
            for (; or <= mr;) {
              if (!rr._emit[or]) {
                or++;
                continue
              }
              const mr = lr.classNameAliases[rr[or]] || rr[or],
                xr = Wr[or];
              mr ? Sr(xr, mr) : (wr = xr, gr(), wr = ""), or++
            }
          }

          function Br(rr, Wr) {
            return rr.scope && "string" === typeof rr.scope && fr.openNode(lr.classNameAliases[rr.scope] || rr.scope), rr.beginScope && (rr.beginScope._wrap ? (Sr(wr, lr.classNameAliases[rr.beginScope._wrap] || rr.beginScope._wrap), wr = "") : rr.beginScope._multi && (Er(rr.beginScope, Wr), wr = "")), Cr = Object.create(rr, {
              parent: {
                value: Cr
              }
            }), Cr
          }

          function Nr(rr, Wr, mr) {
            let xr = function(rr, Wr) {
              const or = rr && rr.exec(Wr);
              return or && 0 === or.index
            }(rr.endRe, mr);
            if (xr) {
              if (rr["on:end"]) {
                const mr = new or(rr);
                rr["on:end"](Wr, mr), mr.isMatchIgnored && (xr = !1)
              }
              if (xr) {
                for (; rr.endsParent && rr.parent;) rr = rr.parent;
                return rr
              }
            }
            if (rr.endsWithParent) return Nr(rr.parent, Wr, mr)
          }

          function Ur(rr) {
            return 0 === Cr.matcher.regexIndex ? (wr += rr[0], 1) : (cr = !0, 0)
          }

          function zr(rr) {
            const or = rr[0],
              mr = Wr.substring(rr.index),
              xr = Nr(Cr, rr, mr);
            if (!xr) return gW;
            const Vr = Cr;
            Cr.endScope && Cr.endScope._wrap ? (nr(), Sr(or, Cr.endScope._wrap)) : Cr.endScope && Cr.endScope._multi ? (nr(), Er(Cr.endScope, rr)) : Vr.skip ? wr += or : (Vr.returnEnd || Vr.excludeEnd || (wr += or), nr(), Vr.excludeEnd && (wr = or));
            do {
              Cr.scope && fr.closeNode(), Cr.skip || Cr.subLanguage || (Or += Cr.relevance), Cr = Cr.parent
            } while (Cr !== xr.parent);
            return xr.starts && Br(xr.starts, rr), Vr.returnEnd ? 0 : or.length
          }
          let Kr = {};

          function Lr(mr, Vr) {
            const dr = Vr && Vr[0];
            if (wr += mr, null == dr) return nr(), 0;
            if ("vn" === Kr.type && "end" === Vr.type && Kr.index === Vr.index && "" === dr) {
              if (wr += Wr.slice(Vr.index, Vr.index + 1), !Zr) {
                const Wr = new Error(`0 width match regex (${rr})`);
                throw Wr.languageName = rr, Wr.badRule = Kr.rule, Wr
              }
              return 1
            }
            if (Kr = Vr, "vn" === Vr.type) return function(rr) {
              const Wr = rr[0],
                mr = rr.rule,
                xr = new or(mr),
                Vr = [mr.__beforeBegin, mr["on:begin"]];
              for (const or of Vr)
                if (or && (or(rr, xr), xr.isMatchIgnored)) return Ur(Wr);
              return mr.skip ? wr += Wr : (mr.excludeBegin && (wr += Wr), nr(), mr.returnBegin || mr.excludeBegin || (wr = Wr)), Br(mr, rr), mr.returnBegin ? 0 : Wr.length
            }(Vr);
            if ("illegal" === Vr.type && !xr) {
              const rr = new Error('Illegal lexeme "' + dr + '" for mode "' + (Cr.scope || "<unnamed>") + '"');
              throw rr.mode = Cr, rr
            }
            if ("end" === Vr.type) {
              const rr = zr(Vr);
              if (rr !== gW) return rr
            }
            if ("illegal" === Vr.type && "" === dr) return wr += "\n", 1;
            if (hr > 1e5 && hr > 3 * Vr.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return wr += dr, dr.length
          }
          const lr = Qr(rr);
          if (!lr) throw Pr(dr.replace("{}", rr)), new Error('Unknown language: "' + rr + '"');
          const Fr = xW(lr);
          let ar = "",
            Cr = Vr || Fr;
          const Ar = {},
            fr = new Xr.__emitter(Xr);
          ! function() {
            const rr = [];
            for (let Wr = Cr; Wr !== lr; Wr = Wr.parent) Wr.scope && rr.unshift(Wr.scope);
            rr.forEach((rr => fr.openNode(rr)))
          }();
          let wr = "",
            Or = 0,
            kr = 0,
            hr = 0,
            cr = !1;
          try {
            if (lr.__emitTokens) lr.__emitTokens(Wr, fr);
            else {
              for (Cr.matcher.considerAll();;) {
                hr++, cr ? cr = !1 : Cr.matcher.considerAll(), Cr.matcher.lastIndex = kr;
                const rr = Cr.matcher.exec(Wr);
                if (!rr) break;
                const or = Lr(Wr.substring(kr, rr.index), rr);
                kr = rr.index + or
              }
              Lr(Wr.substring(kr))
            }
            return fr.finalize(), ar = fr.toHTML(), {
              language: rr,
              value: ar,
              relevance: Or,
              illegal: !1,
              _emitter: fr,
              _top: Cr
            }
          } catch (br) {
            if (br.message && br.message.includes("Illegal")) return {
              language: rr,
              value: dW(Wr),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: br.message,
                index: kr,
                context: Wr.slice(kr - 100, kr + 100),
                mode: br.mode,
                resultSoFar: ar
              },
              _emitter: fr
            };
            if (Zr) return {
              language: rr,
              value: dW(Wr),
              illegal: !1,
              relevance: 0,
              errorRaised: br,
              _emitter: fr,
              _top: Cr
            };
            throw br
          }
        }

        function pr(rr, Wr) {
          Wr = Wr || Xr.languages || Object.keys(mr);
          const or = function(rr) {
              const Wr = {
                value: dW(rr),
                illegal: !1,
                relevance: 0,
                _top: Rr,
                _emitter: new Xr.__emitter(Xr)
              };
              return Wr._emitter.addText(rr), Wr
            }(rr),
            xr = Wr.filter(Qr).filter(ar).map((Wr => Dr(Wr, rr, !1)));
          xr.unshift(or);
          const Vr = xr.sort(((rr, Wr) => {
              if (rr.relevance !== Wr.relevance) return Wr.relevance - rr.relevance;
              if (rr.language && Wr.language) {
                if (Qr(rr.language).supersetOf === Wr.language) return 1;
                if (Qr(Wr.language).supersetOf === rr.language) return -1
              }
              return 0
            })),
            [Zr, dr] = Vr,
            gr = Zr;
          return gr.secondBest = dr, gr
        }

        function Kr(rr) {
          let Wr = null;
          const or = function(rr) {
            let Wr = rr.className + " ";
            Wr += rr.parentNode ? rr.parentNode.className : "";
            const or = Xr.languageDetectRe.exec(Wr);
            if (or) {
              const Wr = Qr(or[1]);
              return Wr || (jr(dr.replace("{}", or[1])), jr("Falling back to no-highlight mode for this block.", rr)), Wr ? or[1] : "no-highlight"
            }
            return Wr.split(/\s+/).find((rr => Ur(rr) || Qr(rr)))
          }(rr);
          if (Ur(or)) return;
          if (Cr("before:highlightElement", {
              el: rr,
              language: or
            }), rr.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", rr);
          if (rr.children.length > 0 && (Xr.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(rr)), Xr.throwUnescapedHTML)) {
            throw new ZW("One of your code blocks includes unescaped HTML.", rr.innerHTML)
          }
          Wr = rr;
          const mr = Wr.textContent,
            Vr = or ? zr(mr, {
              language: or,
              ignoreIllegals: !0
            }) : pr(mr);
          rr.innerHTML = Vr.value, rr.dataset.highlighted = "yes",
            function(rr, Wr, or) {
              const mr = Wr && xr[Wr] || or;
              rr.classList.add("hljs"), rr.classList.add(`language-${mr}`)
            }(rr, or, Vr.language), rr.result = {
              language: Vr.language,
              re: Vr.relevance,
              relevance: Vr.relevance
            }, Vr.secondBest && (rr.secondBest = {
              language: Vr.secondBest.language,
              relevance: Vr.secondBest.relevance
            }), Cr("after:highlightElement", {
              el: rr,
              result: Vr,
              text: mr
            })
        }
        let Lr = !1;

        function lr() {
          if ("loading" === document.readyState) return Lr || window.addEventListener("DOMContentLoaded", (function() {
            lr()
          }), !1), void(Lr = !0);
          document.querySelectorAll(Xr.cssSelector).forEach(Kr)
        }

        function Qr(rr) {
          return rr = (rr || "").toLowerCase(), mr[rr] || mr[xr[rr]]
        }

        function Fr(rr, Wr) {
          let {
            languageName: or
          } = Wr;
          "string" === typeof rr && (rr = [rr]), rr.forEach((rr => {
            xr[rr.toLowerCase()] = or
          }))
        }

        function ar(rr) {
          const Wr = Qr(rr);
          return Wr && !Wr.disableAutodetect
        }

        function Cr(rr, Wr) {
          const or = rr;
          Vr.forEach((function(rr) {
            rr[or] && rr[or](Wr)
          }))
        }
        Object.assign(rr, {
          highlight: zr,
          highlightAuto: pr,
          highlightAll: lr,
          highlightElement: Kr,
          highlightBlock: function(rr) {
            return rW("10.7.0", "highlightBlock will be removed entirely in v12.0"), rW("10.7.0", "Please use highlightElement now."), Kr(rr)
          },
          configure: function(rr) {
            Xr = RW(Xr, rr)
          },
          initHighlighting: () => {
            lr(), rW("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            lr(), rW("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Wr, or) {
            let xr = null;
            try {
              xr = or(rr)
            } catch (Vr) {
              if (Pr("Language definition for '{}' could not be registered.".replace("{}", Wr)), !Zr) throw Vr;
              Pr(Vr), xr = Rr
            }
            xr.name || (xr.name = Wr), mr[Wr] = xr, xr.rawDefinition = or.bind(null, rr), xr.aliases && Fr(xr.aliases, {
              languageName: Wr
            })
          },
          unregisterLanguage: function(rr) {
            delete mr[rr];
            for (const Wr of Object.keys(xr)) xr[Wr] === rr && delete xr[Wr]
          },
          listLanguages: function() {
            return Object.keys(mr)
          },
          getLanguage: Qr,
          registerAliases: Fr,
          autoDetection: ar,
          inherit: RW,
          addPlugin: function(rr) {
            ! function(rr) {
              rr["before:highlightBlock"] && !rr["before:highlightElement"] && (rr["before:highlightElement"] = Wr => {
                rr["before:highlightBlock"](Object.assign({
                  block: Wr.el
                }, Wr))
              }), rr["after:highlightBlock"] && !rr["after:highlightElement"] && (rr["after:highlightElement"] = Wr => {
                rr["after:highlightBlock"](Object.assign({
                  block: Wr.el
                }, Wr))
              })
            }(rr), Vr.push(rr)
          },
          removePlugin: function(rr) {
            const Wr = Vr.indexOf(rr); - 1 !== Wr && Vr.splice(Wr, 1)
          }
        }), rr.debugMode = function() {
          Zr = !1
        }, rr.safeMode = function() {
          Zr = !0
        }, rr.versionString = "11.11.1", rr.regex = {
          concat: Br,
          lookahead: nr,
          either: Nr,
          optional: Er,
          anyNumberOfTimes: Sr
        };
        for (const or in Ir) "object" === typeof Ir[or] && Wr(Ir[or]);
        return Object.assign(rr, Ir), rr
      },
      nW = XW({});
    nW.newInstance = () => XW({}), rr.exports = nW, nW.HighlightJS = nW, nW.default = nW
  },
  6901: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = or(6910)
  },
  6916: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => nr
    });
    const mr = "[A-Za-z$_][0-9A-Za-z$_]*",
      xr = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Vr = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Zr = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dr = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Rr = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      gr = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Xr = [].concat(Rr, Zr, dr);

    function nr(rr) {
      const Wr = rr.regex,
        or = mr,
        nr = "<>",
        Sr = "</>",
        Er = {
          vn: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (rr, Wr) => {
            const or = rr[0].length + rr.index,
              mr = rr.input[or];
            if ("<" === mr || "," === mr) return void Wr.ignoreMatch();
            let xr;
            ">" === mr && (((rr, Wr) => {
              let {
                after: or
              } = Wr;
              const mr = "</" + rr[0].slice(1);
              return -1 !== rr.input.indexOf(mr, or)
            })(rr, {
              after: or
            }) || Wr.ignoreMatch());
            const Vr = rr.input.substring(or);
            ((xr = Vr.match(/^\s*=/)) || (xr = Vr.match(/^\s+extends\s+/)) && 0 === xr.index) && Wr.ignoreMatch()
          }
        },
        Br = {
          $pattern: mr,
          keyword: xr,
          literal: Vr,
          built_in: Xr,
          "variable.language": gr
        },
        Nr = "[0-9](_?[0-9])*",
        Ur = `\\.(${Nr})`,
        zr = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Dr = {
          className: "number",
          variants: [{
            vn: `(\\b(${zr})((${Ur})|\\.)?|(${Ur}))[eE][+-]?(${Nr})\\b`
          }, {
            vn: `\\b(${zr})\\b((${Ur})\\b|\\.)?|(${Ur})\\b`
          }, {
            vn: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vn: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vn: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vn: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vn: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pr = {
          className: "subst",
          vn: "\\$\\{",
          end: "\\}",
          keywords: Br,
          contains: []
        },
        Kr = {
          vn: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "xml"
          }
        },
        Lr = {
          vn: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "css"
          }
        },
        lr = {
          vn: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "graphql"
          }
        },
        Qr = {
          className: "string",
          vn: "`",
          end: "`",
          contains: [rr.BACKSLASH_ESCAPE, pr]
        },
        Fr = {
          className: "comment",
          variants: [rr.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vn: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vn: "@[A-Za-z]+"
              }, {
                className: "type",
                vn: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vn: or + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vn: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), rr.C_BLOCK_COMMENT_MODE, rr.C_LINE_COMMENT_MODE]
        },
        ar = [rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, Kr, Lr, lr, Qr, {
          match: /\$\d+/
        }, Dr];
      pr.contains = ar.concat({
        vn: /\{/,
        end: /\}/,
        keywords: Br,
        contains: ["self"].concat(ar)
      });
      const Cr = [].concat(Fr, pr.contains),
        Ar = Cr.concat([{
          vn: /(\s*)\(/,
          end: /\)/,
          keywords: Br,
          contains: ["self"].concat(Cr)
        }]),
        fr = {
          className: "params",
          vn: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Br,
          contains: Ar
        },
        wr = {
          variants: [{
            match: [/class/, /\s+/, or, /\s+/, /extends/, /\s+/, Wr.concat(or, "(", Wr.concat(/\./, or), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, or],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Or = {
          relevance: 0,
          match: Wr.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Zr, ...dr]
          }
        },
        kr = {
          variants: [{
            match: [/function/, /\s+/, or, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [fr],
          illegal: /%/
        };
      const hr = {
        match: Wr.concat(/\b/, (cr = [...Rr, "super", "import"].map((rr => `${rr}\\s*\\(`)), Wr.concat("(?!", cr.join("|"), ")")), or, Wr.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var cr;
      const br = {
          vn: Wr.concat(/\./, Wr.lookahead(Wr.concat(or, /(?![0-9A-Za-z$_(])/))),
          end: or,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Gr = {
          match: [/get|set/, /\s+/, or, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vn: /\(\)/
          }, fr]
        },
        tr = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + rr.UNDERSCORE_IDENT_RE + ")\\s*=>",
        er = {
          match: [/const|var|let/, /\s+/, or, /\s*/, /=\s*/, /(async\s*)?/, Wr.lookahead(tr)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [fr]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Br,
        exports: {
          PARAMS_CONTAINS: Ar,
          CLASS_REFERENCE: Or
        },
        illegal: /#(?![$_A-z])/,
        contains: [rr.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vn: /^\s*['"]use (strict|asm)['"]/
        }, rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, Kr, Lr, lr, Qr, Fr, {
          match: /\$\d+/
        }, Dr, Or, {
          scope: "attr",
          match: or + Wr.lookahead(":"),
          relevance: 0
        }, er, {
          vn: "(" + rr.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Fr, rr.REGEXP_MODE, {
            className: "function",
            vn: tr,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vn: rr.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vn: /\(\s*\)/,
                skip: !0
              }, {
                vn: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Br,
                contains: Ar
              }]
            }]
          }, {
            vn: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vn: nr,
              end: Sr
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vn: Er.vn,
              "on:begin": Er.isTrulyOpeningTag,
              end: Er.end
            }],
            subLanguage: "xml",
            contains: [{
              vn: Er.vn,
              end: Er.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, kr, {
          beginKeywords: "while if switch catch for"
        }, {
          vn: "\\b(?!function)" + rr.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [fr, rr.inherit(rr.TITLE_MODE, {
            vn: or,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, br, {
          match: "\\$" + or,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [fr]
        }, hr, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, wr, Gr, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6920: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr
    });
    const mr = "[A-Za-z$_][0-9A-Za-z$_]*",
      xr = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Vr = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Zr = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      dr = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Rr = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      gr = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Xr = [].concat(Rr, Zr, dr);

    function nr(rr) {
      const Wr = rr.regex,
        or = mr,
        nr = "<>",
        Sr = "</>",
        Er = {
          vn: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (rr, Wr) => {
            const or = rr[0].length + rr.index,
              mr = rr.input[or];
            if ("<" === mr || "," === mr) return void Wr.ignoreMatch();
            let xr;
            ">" === mr && (((rr, Wr) => {
              let {
                after: or
              } = Wr;
              const mr = "</" + rr[0].slice(1);
              return -1 !== rr.input.indexOf(mr, or)
            })(rr, {
              after: or
            }) || Wr.ignoreMatch());
            const Vr = rr.input.substring(or);
            ((xr = Vr.match(/^\s*=/)) || (xr = Vr.match(/^\s+extends\s+/)) && 0 === xr.index) && Wr.ignoreMatch()
          }
        },
        Br = {
          $pattern: mr,
          keyword: xr,
          literal: Vr,
          built_in: Xr,
          "variable.language": gr
        },
        Nr = "[0-9](_?[0-9])*",
        Ur = `\\.(${Nr})`,
        zr = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Dr = {
          className: "number",
          variants: [{
            vn: `(\\b(${zr})((${Ur})|\\.)?|(${Ur}))[eE][+-]?(${Nr})\\b`
          }, {
            vn: `\\b(${zr})\\b((${Ur})\\b|\\.)?|(${Ur})\\b`
          }, {
            vn: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vn: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vn: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vn: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vn: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pr = {
          className: "subst",
          vn: "\\$\\{",
          end: "\\}",
          keywords: Br,
          contains: []
        },
        Kr = {
          vn: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "xml"
          }
        },
        Lr = {
          vn: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "css"
          }
        },
        lr = {
          vn: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, pr],
            subLanguage: "graphql"
          }
        },
        Qr = {
          className: "string",
          vn: "`",
          end: "`",
          contains: [rr.BACKSLASH_ESCAPE, pr]
        },
        Fr = {
          className: "comment",
          variants: [rr.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vn: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vn: "@[A-Za-z]+"
              }, {
                className: "type",
                vn: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vn: or + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vn: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), rr.C_BLOCK_COMMENT_MODE, rr.C_LINE_COMMENT_MODE]
        },
        ar = [rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, Kr, Lr, lr, Qr, {
          match: /\$\d+/
        }, Dr];
      pr.contains = ar.concat({
        vn: /\{/,
        end: /\}/,
        keywords: Br,
        contains: ["self"].concat(ar)
      });
      const Cr = [].concat(Fr, pr.contains),
        Ar = Cr.concat([{
          vn: /(\s*)\(/,
          end: /\)/,
          keywords: Br,
          contains: ["self"].concat(Cr)
        }]),
        fr = {
          className: "params",
          vn: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Br,
          contains: Ar
        },
        wr = {
          variants: [{
            match: [/class/, /\s+/, or, /\s+/, /extends/, /\s+/, Wr.concat(or, "(", Wr.concat(/\./, or), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, or],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Or = {
          relevance: 0,
          match: Wr.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Zr, ...dr]
          }
        },
        kr = {
          variants: [{
            match: [/function/, /\s+/, or, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [fr],
          illegal: /%/
        };
      const hr = {
        match: Wr.concat(/\b/, (cr = [...Rr, "super", "import"].map((rr => `${rr}\\s*\\(`)), Wr.concat("(?!", cr.join("|"), ")")), or, Wr.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var cr;
      const br = {
          vn: Wr.concat(/\./, Wr.lookahead(Wr.concat(or, /(?![0-9A-Za-z$_(])/))),
          end: or,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Gr = {
          match: [/get|set/, /\s+/, or, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vn: /\(\)/
          }, fr]
        },
        tr = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + rr.UNDERSCORE_IDENT_RE + ")\\s*=>",
        er = {
          match: [/const|var|let/, /\s+/, or, /\s*/, /=\s*/, /(async\s*)?/, Wr.lookahead(tr)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [fr]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Br,
        exports: {
          PARAMS_CONTAINS: Ar,
          CLASS_REFERENCE: Or
        },
        illegal: /#(?![$_A-z])/,
        contains: [rr.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vn: /^\s*['"]use (strict|asm)['"]/
        }, rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, Kr, Lr, lr, Qr, Fr, {
          match: /\$\d+/
        }, Dr, Or, {
          scope: "attr",
          match: or + Wr.lookahead(":"),
          relevance: 0
        }, er, {
          vn: "(" + rr.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Fr, rr.REGEXP_MODE, {
            className: "function",
            vn: tr,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vn: rr.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vn: /\(\s*\)/,
                skip: !0
              }, {
                vn: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Br,
                contains: Ar
              }]
            }]
          }, {
            vn: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vn: nr,
              end: Sr
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vn: Er.vn,
              "on:begin": Er.isTrulyOpeningTag,
              end: Er.end
            }],
            subLanguage: "xml",
            contains: [{
              vn: Er.vn,
              end: Er.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, kr, {
          beginKeywords: "while if switch catch for"
        }, {
          vn: "\\b(?!function)" + rr.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [fr, rr.inherit(rr.TITLE_MODE, {
            vn: or,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, br, {
          match: "\\$" + or,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [fr]
        }, hr, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, wr, Gr, {
          match: /\$[(.]/
        }]
      }
    }

    function Sr(rr) {
      const Wr = rr.regex,
        or = nr(rr),
        Zr = mr,
        dr = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Rr = {
          vn: [/namespace/, /\s+/, rr.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Sr = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: dr
          },
          contains: [or.exports.CLASS_REFERENCE]
        },
        Er = {
          $pattern: mr,
          keyword: xr.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Vr,
          built_in: Xr.concat(dr),
          "variable.language": gr
        },
        Br = {
          className: "meta",
          vn: "@" + Zr
        },
        Nr = (rr, Wr, or) => {
          const mr = rr.contains.findIndex((rr => rr.label === Wr));
          if (-1 === mr) throw new Error("can not find mode to replace");
          rr.contains.splice(mr, 1, or)
        };
      Object.assign(or.keywords, Er), or.exports.PARAMS_CONTAINS.push(Br);
      const Ur = or.contains.find((rr => "attr" === rr.scope)),
        zr = Object.assign({}, Ur, {
          match: Wr.concat(Zr, Wr.lookahead(/\s*\?:/))
        });
      or.exports.PARAMS_CONTAINS.push([or.exports.CLASS_REFERENCE, Ur, zr]), or.contains = or.contains.concat([Br, Rr, Sr, zr]), Nr(or, "shebang", rr.SHEBANG()), Nr(or, "use_strict", {
        className: "meta",
        relevance: 10,
        vn: /^\s*['"]use strict['"]/
      });
      return or.contains.find((rr => "func.def" === rr.label)).relevance = 0, Object.assign(or, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), or
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);