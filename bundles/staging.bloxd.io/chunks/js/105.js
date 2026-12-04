export const id = 105;
export const ids = [105];
export const modules = {
  6437: ss => {
    function Ms(ss) {
      return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
        throw new Error("map is read-only")
      } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((qs => {
        const Ps = ss[qs],
          as = typeof Ps;
        "object" !== as && "function" !== as || Object.isFrozen(Ps) || Ms(Ps)
      })), ss
    }
    class qs {
      constructor(ss) {
        void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Ps(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function as(ss) {
      const Ms = Object.create(null);
      for (const Ys in ss) Ms[Ys] = ss[Ys];
      for (var qs = arguments.length, Ps = new Array(qs > 1 ? qs - 1 : 0), as = 1; as < qs; as++) Ps[as - 1] = arguments[as];
      return Ps.forEach((function(ss) {
        for (const qs in ss) Ms[qs] = ss[qs]
      })), Ms
    }
    const Ys = ss => !!ss.scope;
    class bs {
      constructor(ss, Ms) {
        this.buffer = "", this.classPrefix = Ms.classPrefix, ss.walk(this)
      }
      addText(ss) {
        this.buffer += Ps(ss)
      }
      openNode(ss) {
        if (!Ys(ss)) return;
        const Ms = ((ss, Ms) => {
          let {
            prefix: qs
          } = Ms;
          if (ss.startsWith("language:")) return ss.replace("language:", "language-");
          if (ss.includes(".")) {
            const Ms = ss.split(".");
            return [`${qs}${Ms.shift()}`, ...Ms.map(((ss, Ms) => `${ss}${"_".repeat(Ms+1)}`))].join(" ")
          }
          return `${qs}${ss}`
        })(ss.scope, {
          prefix: this.classPrefix
        });
        this.span(Ms)
      }
      closeNode(ss) {
        Ys(ss) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ss) {
        this.buffer += `<span class="${ss}">`
      }
    }
    const gs = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ms = {
        children: []
      };
      return Object.assign(Ms, ss), Ms
    };
    class vs {
      constructor() {
        this.lG = gs(), this.stack = [this.lG]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.lG
      }
      add(ss) {
        this.top.children.push(ss)
      }
      openNode(ss) {
        const Ms = gs({
          scope: ss
        });
        this.add(Ms), this.stack.push(Ms)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.lG, null, 4)
      }
      walk(ss) {
        return this.constructor._walk(ss, this.lG)
      }
      static _walk(ss, Ms) {
        return "string" === typeof Ms ? ss.addText(Ms) : Ms.children && (ss.openNode(Ms), Ms.children.forEach((Ms => this._walk(ss, Ms))), ss.closeNode(Ms)), ss
      }
      static _collapse(ss) {
        "string" !== typeof ss && ss.children && (ss.children.every((ss => "string" === typeof ss)) ? ss.children = [ss.children.join("")] : ss.children.forEach((ss => {
          vs._collapse(ss)
        })))
      }
    }
    class Fs extends vs {
      constructor(ss) {
        super(), this.options = ss
      }
      addText(ss) {
        "" !== ss && this.add(ss)
      }
      startScope(ss) {
        this.openNode(ss)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ss, Ms) {
        const qs = ss.root;
        Ms && (qs.scope = `language:${Ms}`), this.add(qs)
      }
      toHTML() {
        return new bs(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function zs(ss) {
      return ss ? "string" === typeof ss ? ss : ss.source : null
    }

    function Xs(ss) {
      return Bs("(?=", ss, ")")
    }

    function ds(ss) {
      return Bs("(?:", ss, ")*")
    }

    function os(ss) {
      return Bs("(?:", ss, ")?")
    }

    function Bs() {
      for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
      return Ms.map((ss => zs(ss))).join("")
    }

    function Os() {
      for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
      const Ps = function(ss) {
        const Ms = ss[ss.length - 1];
        return "object" === typeof Ms && Ms.constructor === Object ? (ss.splice(ss.length - 1, 1), Ms) : {}
      }(Ms);
      return "(" + (Ps.capture ? "" : "?:") + Ms.map((ss => zs(ss))).join("|") + ")"
    }

    function is(ss) {
      return new RegExp(ss.toString() + "|").exec("").length - 1
    }
    const Ds = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ts(ss, Ms) {
      let {
        joinWith: qs
      } = Ms, Ps = 0;
      return ss.map((ss => {
        Ps += 1;
        const Ms = Ps;
        let qs = zs(ss),
          as = "";
        for (; qs.length > 0;) {
          const ss = Ds.exec(qs);
          if (!ss) {
            as += qs;
            break
          }
          as += qs.substring(0, ss.index), qs = qs.substring(ss.index + ss[0].length), "\\" === ss[0][0] && ss[1] ? as += "\\" + String(Number(ss[1]) + Ms) : (as += ss[0], "(" === ss[0] && Ps++)
        }
        return as
      })).map((ss => `(${ss})`)).join(qs)
    }
    const Gs = "[a-zA-Z]\\w*",
      Zs = "[a-zA-Z_]\\w*",
      Us = "\\b\\d+(\\.\\d+)?",
      Qs = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Ws = "\\b(0b[01]+)",
      Es = {
        vX: "\\\\[\\s\\S]",
        relevance: 0
      },
      cs = {
        scope: "string",
        vX: "'",
        end: "'",
        illegal: "\\n",
        contains: [Es]
      },
      Ss = {
        scope: "string",
        vX: '"',
        end: '"',
        illegal: "\\n",
        contains: [Es]
      },
      ps = function(ss, Ms) {
        const qs = as({
          scope: "comment",
          vX: ss,
          end: Ms,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        qs.contains.push({
          scope: "doctag",
          vX: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Ps = Os("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return qs.contains.push({
          vX: Bs(/[ ]+/, "(", Ps, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), qs
      },
      Hs = ps("//", "$"),
      Ks = ps("/\\*", "\\*/"),
      ns = ps("#", "$"),
      Is = {
        scope: "number",
        vX: Us,
        relevance: 0
      },
      ks = {
        scope: "number",
        vX: Qs,
        relevance: 0
      },
      xs = {
        scope: "number",
        vX: Ws,
        relevance: 0
      },
      Ls = {
        scope: "regexp",
        vX: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Es, {
          vX: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Es]
        }]
      },
      Ts = {
        scope: "title",
        vX: Gs,
        relevance: 0
      },
      ls = {
        scope: "title",
        vX: Zs,
        relevance: 0
      },
      As = {
        vX: "\\.\\s*" + Zs,
        relevance: 0
      };
    var fs = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: cs,
      BACKSLASH_ESCAPE: Es,
      BINARY_NUMBER_MODE: xs,
      BINARY_NUMBER_RE: Ws,
      COMMENT: ps,
      C_BLOCK_COMMENT_MODE: Ks,
      C_LINE_COMMENT_MODE: Hs,
      C_NUMBER_MODE: ks,
      C_NUMBER_RE: Qs,
      END_SAME_AS_BEGIN: function(ss) {
        return Object.assign(ss, {
          "on:begin": (ss, Ms) => {
            Ms.data._beginMatch = ss[1]
          },
          "on:end": (ss, Ms) => {
            Ms.data._beginMatch !== ss[1] && Ms.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: ns,
      IDENT_RE: Gs,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: As,
      NUMBER_MODE: Is,
      NUMBER_RE: Us,
      PHRASAL_WORDS_MODE: {
        vX: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Ss,
      REGEXP_MODE: Ls,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Ms = /^#![ ]*\//;
        return ss.binary && (ss.vX = Bs(Ms, /.*\b/, ss.binary, /\b.*/)), as({
          scope: "meta",
          vX: Ms,
          end: /$/,
          relevance: 0,
          "on:begin": (ss, Ms) => {
            0 !== ss.index && Ms.ignoreMatch()
          }
        }, ss)
      },
      TITLE_MODE: Ts,
      UNDERSCORE_IDENT_RE: Zs,
      UNDERSCORE_TITLE_MODE: ls
    });

    function Rs(ss, Ms) {
      "." === ss.input[ss.index - 1] && Ms.ignoreMatch()
    }

    function ys(ss, Ms) {
      void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
    }

    function Cs(ss, Ms) {
      Ms && ss.beginKeywords && (ss.vX = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Rs, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
    }

    function es(ss, Ms) {
      Array.isArray(ss.illegal) && (ss.illegal = Os(...ss.illegal))
    }

    function hs(ss, Ms) {
      if (ss.match) {
        if (ss.vX || ss.end) throw new Error("begin & end are not supported with match");
        ss.vX = ss.match, delete ss.match
      }
    }

    function Ns(ss, Ms) {
      void 0 === ss.relevance && (ss.relevance = 1)
    }
    const us = (ss, Ms) => {
        if (!ss.beforeMatch) return;
        if (ss.starts) throw new Error("beforeMatch cannot be used with starts");
        const qs = Object.assign({}, ss);
        Object.keys(ss).forEach((Ms => {
          delete ss[Ms]
        })), ss.keywords = qs.keywords, ss.vX = Bs(qs.beforeMatch, Xs(qs.vX)), ss.starts = {
          relevance: 0,
          contains: [Object.assign(qs, {
            endsParent: !0
          })]
        }, ss.relevance = 0, delete qs.beforeMatch
      },
      Vs = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ws(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Ps = Object.create(null);
      return "string" === typeof ss ? as(qs, ss.split(" ")) : Array.isArray(ss) ? as(qs, ss) : Object.keys(ss).forEach((function(qs) {
        Object.assign(Ps, ws(ss[qs], Ms, qs))
      })), Ps;

      function as(ss, qs) {
        Ms && (qs = qs.map((ss => ss.toLowerCase()))), qs.forEach((function(Ms) {
          const qs = Ms.split("|");
          Ps[qs[0]] = [ss, rs(qs[0], qs[1])]
        }))
      }
    }

    function rs(ss, Ms) {
      return Ms ? Number(Ms) : function(ss) {
        return Vs.includes(ss.toLowerCase())
      }(ss) ? 0 : 1
    }
    const ms = {},
      sM = ss => {
        console.error(ss)
      },
      MM = function(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        console.log(`WARN: ${ss}`, ...qs)
      },
      qM = (ss, Ms) => {
        ms[`${ss}/${Ms}`] || (console.log(`Deprecated as of ${ss}. ${Ms}`), ms[`${ss}/${Ms}`] = !0)
      },
      PM = new Error;

    function aM(ss, Ms, qs) {
      let {
        key: Ps
      } = qs, as = 0;
      const Ys = ss[Ps],
        bs = {},
        gs = {};
      for (let vs = 1; vs <= Ms.length; vs++) gs[vs + as] = Ys[vs], bs[vs + as] = !0, as += is(Ms[vs - 1]);
      ss[Ps] = gs, ss[Ps]._emit = bs, ss[Ps]._multi = !0
    }

    function YM(ss) {
      ! function(ss) {
        ss.scope && "object" === typeof ss.scope && null !== ss.scope && (ss.beginScope = ss.scope, delete ss.scope)
      }(ss), "string" === typeof ss.beginScope && (ss.beginScope = {
          _wrap: ss.beginScope
        }), "string" === typeof ss.endScope && (ss.endScope = {
          _wrap: ss.endScope
        }),
        function(ss) {
          if (Array.isArray(ss.vX)) {
            if (ss.skip || ss.excludeBegin || ss.returnBegin) throw sM("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), PM;
            if ("object" !== typeof ss.beginScope || null === ss.beginScope) throw sM("beginScope must be object"), PM;
            aM(ss, ss.vX, {
              key: "beginScope"
            }), ss.vX = ts(ss.vX, {
              joinWith: ""
            })
          }
        }(ss),
        function(ss) {
          if (Array.isArray(ss.end)) {
            if (ss.skip || ss.excludeEnd || ss.returnEnd) throw sM("skip, excludeEnd, returnEnd not compatible with endScope: {}"), PM;
            if ("object" !== typeof ss.endScope || null === ss.endScope) throw sM("endScope must be object"), PM;
            aM(ss, ss.end, {
              key: "endScope"
            }), ss.end = ts(ss.end, {
              joinWith: ""
            })
          }
        }(ss)
    }

    function bM(ss) {
      function Ms(Ms, qs) {
        return new RegExp(zs(Ms), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (qs ? "g" : ""))
      }
      class qs {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ss, Ms) {
          Ms.position = this.position++, this.matchIndexes[this.matchAt] = Ms, this.regexes.push([Ms, ss]), this.matchAt += is(ss) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ss = this.regexes.map((ss => ss[1]));
          this.matcherRe = Ms(ts(ss, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ss) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Ms = this.matcherRe.exec(ss);
          if (!Ms) return null;
          const qs = Ms.findIndex(((ss, Ms) => Ms > 0 && void 0 !== ss)),
            Ps = this.matchIndexes[qs];
          return Ms.splice(0, qs), Object.assign(Ms, Ps)
        }
      }
      class Ps {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ss) {
          if (this.multiRegexes[ss]) return this.multiRegexes[ss];
          const Ms = new qs;
          return this.rules.slice(ss).forEach((ss => {
            let [qs, Ps] = ss;
            return Ms.addRule(qs, Ps)
          })), Ms.compile(), this.multiRegexes[ss] = Ms, Ms
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ss, Ms) {
          this.rules.push([ss, Ms]), "vX" === Ms.type && this.count++
        }
        exec(ss) {
          const Ms = this.getMatcher(this.regexIndex);
          Ms.lastIndex = this.lastIndex;
          let qs = Ms.exec(ss);
          if (this.resumingScanAtSamePosition())
            if (qs && qs.index === this.lastIndex);
            else {
              const Ms = this.getMatcher(0);
              Ms.lastIndex = this.lastIndex + 1, qs = Ms.exec(ss)
            } return qs && (this.regexIndex += qs.position + 1, this.regexIndex === this.count && this.considerAll()), qs
        }
      }
      if (ss.compilerExtensions || (ss.compilerExtensions = []), ss.contains && ss.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ss.classNameAliases = as(ss.classNameAliases || {}),
        function qs(Ys, bs) {
          const gs = Ys;
          if (Ys.isCompiled) return gs;
          [ys, hs, YM, us].forEach((ss => ss(Ys, bs))), ss.compilerExtensions.forEach((ss => ss(Ys, bs))), Ys.__beforeBegin = null, [Cs, es, Ns].forEach((ss => ss(Ys, bs))), Ys.isCompiled = !0;
          let vs = null;
          return "object" === typeof Ys.keywords && Ys.keywords.$pattern && (Ys.keywords = Object.assign({}, Ys.keywords), vs = Ys.keywords.$pattern, delete Ys.keywords.$pattern), vs = vs || /\w+/, Ys.keywords && (Ys.keywords = ws(Ys.keywords, ss.case_insensitive)), gs.keywordPatternRe = Ms(vs, !0), bs && (Ys.vX || (Ys.vX = /\B|\b/), gs.beginRe = Ms(gs.vX), Ys.end || Ys.endsWithParent || (Ys.end = /\B|\b/), Ys.end && (gs.endRe = Ms(gs.end)), gs.terminatorEnd = zs(gs.end) || "", Ys.endsWithParent && bs.terminatorEnd && (gs.terminatorEnd += (Ys.end ? "|" : "") + bs.terminatorEnd)), Ys.illegal && (gs.illegalRe = Ms(Ys.illegal)), Ys.contains || (Ys.contains = []), Ys.contains = [].concat(...Ys.contains.map((function(ss) {
            return function(ss) {
              ss.variants && !ss.cachedVariants && (ss.cachedVariants = ss.variants.map((function(Ms) {
                return as(ss, {
                  variants: null
                }, Ms)
              })));
              if (ss.cachedVariants) return ss.cachedVariants;
              if (gM(ss)) return as(ss, {
                starts: ss.starts ? as(ss.starts) : null
              });
              if (Object.isFrozen(ss)) return as(ss);
              return ss
            }("self" === ss ? Ys : ss)
          }))), Ys.contains.forEach((function(ss) {
            qs(ss, gs)
          })), Ys.starts && qs(Ys.starts, bs), gs.matcher = function(ss) {
            const Ms = new Ps;
            return ss.contains.forEach((ss => Ms.addRule(ss.vX, {
              rule: ss,
              type: "vX"
            }))), ss.terminatorEnd && Ms.addRule(ss.terminatorEnd, {
              type: "end"
            }), ss.illegal && Ms.addRule(ss.illegal, {
              type: "illegal"
            }), Ms
          }(gs), gs
        }(ss)
    }

    function gM(ss) {
      return !!ss && (ss.endsWithParent || gM(ss.starts))
    }
    class vM extends Error {
      constructor(ss, Ms) {
        super(ss), this.name = "HTMLInjectionError", this.html = Ms
      }
    }
    const FM = Ps,
      zM = as,
      XM = Symbol("nomatch"),
      dM = function(ss) {
        const Ps = Object.create(null),
          as = Object.create(null),
          Ys = [];
        let bs = !0;
        const gs = "Could not find the language '{}', did you forget to load/include a language module?",
          vs = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let zs = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Fs
        };

        function is(ss) {
          return zs.noHighlightRe.test(ss)
        }

        function Ds(ss, Ms, qs) {
          let Ps = "",
            as = "";
          "object" === typeof Ms ? (Ps = ss, qs = Ms.ignoreIllegals, as = Ms.language) : (qM("10.7.0", "highlight(lang, code, ...args) has been deprecated."), qM("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), as = ss, Ps = Ms), void 0 === qs && (qs = !0);
          const Ys = {
            code: Ps,
            language: as
          };
          Ss("before:highlight", Ys);
          const bs = Ys.result ? Ys.result : ts(Ys.language, Ys.code, qs);
          return bs.code = Ys.code, Ss("after:highlight", bs), bs
        }

        function ts(ss, Ms, as, Ys) {
          const vs = Object.create(null);

          function Fs() {
            if (!Ss.keywords) return void Hs.addText(Ks);
            let ss = 0;
            Ss.keywordPatternRe.lastIndex = 0;
            let Ms = Ss.keywordPatternRe.exec(Ks),
              qs = "";
            for (; Ms;) {
              qs += Ks.substring(ss, Ms.index);
              const as = Qs.case_insensitive ? Ms[0].toLowerCase() : Ms[0],
                Ys = (Ps = as, Ss.keywords[Ps]);
              if (Ys) {
                const [ss, Ps] = Ys;
                if (Hs.addText(qs), qs = "", vs[as] = (vs[as] || 0) + 1, vs[as] <= 7 && (ns += Ps), ss.startsWith("_")) qs += Ms[0];
                else {
                  const qs = Qs.classNameAliases[ss] || ss;
                  ds(Ms[0], qs)
                }
              } else qs += Ms[0];
              ss = Ss.keywordPatternRe.lastIndex, Ms = Ss.keywordPatternRe.exec(Ks)
            }
            var Ps;
            qs += Ks.substring(ss), Hs.addText(qs)
          }

          function Xs() {
            null != Ss.subLanguage ? function() {
              if ("" === Ks) return;
              let ss = null;
              if ("string" === typeof Ss.subLanguage) {
                if (!Ps[Ss.subLanguage]) return void Hs.addText(Ks);
                ss = ts(Ss.subLanguage, Ks, !0, ps[Ss.subLanguage]), ps[Ss.subLanguage] = ss._top
              } else ss = Gs(Ks, Ss.subLanguage.length ? Ss.subLanguage : null);
              Ss.relevance > 0 && (ns += ss.relevance), Hs.__addSublanguage(ss._emitter, ss.language)
            }() : Fs(), Ks = ""
          }

          function ds(ss, Ms) {
            "" !== ss && (Hs.startScope(Ms), Hs.addText(ss), Hs.endScope())
          }

          function os(ss, Ms) {
            let qs = 1;
            const Ps = Ms.length - 1;
            for (; qs <= Ps;) {
              if (!ss._emit[qs]) {
                qs++;
                continue
              }
              const Ps = Qs.classNameAliases[ss[qs]] || ss[qs],
                as = Ms[qs];
              Ps ? ds(as, Ps) : (Ks = as, Fs(), Ks = ""), qs++
            }
          }

          function Bs(ss, Ms) {
            return ss.scope && "string" === typeof ss.scope && Hs.openNode(Qs.classNameAliases[ss.scope] || ss.scope), ss.beginScope && (ss.beginScope._wrap ? (ds(Ks, Qs.classNameAliases[ss.beginScope._wrap] || ss.beginScope._wrap), Ks = "") : ss.beginScope._multi && (os(ss.beginScope, Ms), Ks = "")), Ss = Object.create(ss, {
              parent: {
                value: Ss
              }
            }), Ss
          }

          function Os(ss, Ms, Ps) {
            let as = function(ss, Ms) {
              const qs = ss && ss.exec(Ms);
              return qs && 0 === qs.index
            }(ss.endRe, Ps);
            if (as) {
              if (ss["on:end"]) {
                const Ps = new qs(ss);
                ss["on:end"](Ms, Ps), Ps.isMatchIgnored && (as = !1)
              }
              if (as) {
                for (; ss.endsParent && ss.parent;) ss = ss.parent;
                return ss
              }
            }
            if (ss.endsWithParent) return Os(ss.parent, Ms, Ps)
          }

          function is(ss) {
            return 0 === Ss.matcher.regexIndex ? (Ks += ss[0], 1) : (xs = !0, 0)
          }

          function Ds(ss) {
            const qs = ss[0],
              Ps = Ms.substring(ss.index),
              as = Os(Ss, ss, Ps);
            if (!as) return XM;
            const Ys = Ss;
            Ss.endScope && Ss.endScope._wrap ? (Xs(), ds(qs, Ss.endScope._wrap)) : Ss.endScope && Ss.endScope._multi ? (Xs(), os(Ss.endScope, ss)) : Ys.skip ? Ks += qs : (Ys.returnEnd || Ys.excludeEnd || (Ks += qs), Xs(), Ys.excludeEnd && (Ks = qs));
            do {
              Ss.scope && Hs.closeNode(), Ss.skip || Ss.subLanguage || (ns += Ss.relevance), Ss = Ss.parent
            } while (Ss !== as.parent);
            return as.starts && Bs(as.starts, ss), Ys.returnEnd ? 0 : qs.length
          }
          let Zs = {};

          function Us(Ps, Ys) {
            const gs = Ys && Ys[0];
            if (Ks += Ps, null == gs) return Xs(), 0;
            if ("vX" === Zs.type && "end" === Ys.type && Zs.index === Ys.index && "" === gs) {
              if (Ks += Ms.slice(Ys.index, Ys.index + 1), !bs) {
                const Ms = new Error(`0 width match regex (${ss})`);
                throw Ms.languageName = ss, Ms.badRule = Zs.rule, Ms
              }
              return 1
            }
            if (Zs = Ys, "vX" === Ys.type) return function(ss) {
              const Ms = ss[0],
                Ps = ss.rule,
                as = new qs(Ps),
                Ys = [Ps.__beforeBegin, Ps["on:begin"]];
              for (const qs of Ys)
                if (qs && (qs(ss, as), as.isMatchIgnored)) return is(Ms);
              return Ps.skip ? Ks += Ms : (Ps.excludeBegin && (Ks += Ms), Xs(), Ps.returnBegin || Ps.excludeBegin || (Ks = Ms)), Bs(Ps, ss), Ps.returnBegin ? 0 : Ms.length
            }(Ys);
            if ("illegal" === Ys.type && !as) {
              const ss = new Error('Illegal lexeme "' + gs + '" for mode "' + (Ss.scope || "<unnamed>") + '"');
              throw ss.mode = Ss, ss
            }
            if ("end" === Ys.type) {
              const ss = Ds(Ys);
              if (ss !== XM) return ss
            }
            if ("illegal" === Ys.type && "" === gs) return Ks += "\n", 1;
            if (ks > 1e5 && ks > 3 * Ys.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Ks += gs, gs.length
          }
          const Qs = Ws(ss);
          if (!Qs) throw sM(gs.replace("{}", ss)), new Error('Unknown language: "' + ss + '"');
          const Es = bM(Qs);
          let cs = "",
            Ss = Ys || Es;
          const ps = {},
            Hs = new zs.__emitter(zs);
          ! function() {
            const ss = [];
            for (let Ms = Ss; Ms !== Qs; Ms = Ms.parent) Ms.scope && ss.unshift(Ms.scope);
            ss.forEach((ss => Hs.openNode(ss)))
          }();
          let Ks = "",
            ns = 0,
            Is = 0,
            ks = 0,
            xs = !1;
          try {
            if (Qs.__emitTokens) Qs.__emitTokens(Ms, Hs);
            else {
              for (Ss.matcher.considerAll();;) {
                ks++, xs ? xs = !1 : Ss.matcher.considerAll(), Ss.matcher.lastIndex = Is;
                const ss = Ss.matcher.exec(Ms);
                if (!ss) break;
                const qs = Us(Ms.substring(Is, ss.index), ss);
                Is = ss.index + qs
              }
              Us(Ms.substring(Is))
            }
            return Hs.finalize(), cs = Hs.toHTML(), {
              language: ss,
              value: cs,
              relevance: ns,
              illegal: !1,
              _emitter: Hs,
              _top: Ss
            }
          } catch (Ls) {
            if (Ls.message && Ls.message.includes("Illegal")) return {
              language: ss,
              value: FM(Ms),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ls.message,
                index: Is,
                context: Ms.slice(Is - 100, Is + 100),
                mode: Ls.mode,
                resultSoFar: cs
              },
              _emitter: Hs
            };
            if (bs) return {
              language: ss,
              value: FM(Ms),
              illegal: !1,
              relevance: 0,
              errorRaised: Ls,
              _emitter: Hs,
              _top: Ss
            };
            throw Ls
          }
        }

        function Gs(ss, Ms) {
          Ms = Ms || zs.languages || Object.keys(Ps);
          const qs = function(ss) {
              const Ms = {
                value: FM(ss),
                illegal: !1,
                relevance: 0,
                _top: vs,
                _emitter: new zs.__emitter(zs)
              };
              return Ms._emitter.addText(ss), Ms
            }(ss),
            as = Ms.filter(Ws).filter(cs).map((Ms => ts(Ms, ss, !1)));
          as.unshift(qs);
          const Ys = as.sort(((ss, Ms) => {
              if (ss.relevance !== Ms.relevance) return Ms.relevance - ss.relevance;
              if (ss.language && Ms.language) {
                if (Ws(ss.language).supersetOf === Ms.language) return 1;
                if (Ws(Ms.language).supersetOf === ss.language) return -1
              }
              return 0
            })),
            [bs, gs] = Ys,
            Fs = bs;
          return Fs.secondBest = gs, Fs
        }

        function Zs(ss) {
          let Ms = null;
          const qs = function(ss) {
            let Ms = ss.className + " ";
            Ms += ss.parentNode ? ss.parentNode.className : "";
            const qs = zs.languageDetectRe.exec(Ms);
            if (qs) {
              const Ms = Ws(qs[1]);
              return Ms || (MM(gs.replace("{}", qs[1])), MM("Falling back to no-highlight mode for this block.", ss)), Ms ? qs[1] : "no-highlight"
            }
            return Ms.split(/\s+/).find((ss => is(ss) || Ws(ss)))
          }(ss);
          if (is(qs)) return;
          if (Ss("before:highlightElement", {
              el: ss,
              language: qs
            }), ss.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ss);
          if (ss.children.length > 0 && (zs.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ss)), zs.throwUnescapedHTML)) {
            throw new vM("One of your code blocks includes unescaped HTML.", ss.innerHTML)
          }
          Ms = ss;
          const Ps = Ms.textContent,
            Ys = qs ? Ds(Ps, {
              language: qs,
              ignoreIllegals: !0
            }) : Gs(Ps);
          ss.innerHTML = Ys.value, ss.dataset.highlighted = "yes",
            function(ss, Ms, qs) {
              const Ps = Ms && as[Ms] || qs;
              ss.classList.add("hljs"), ss.classList.add(`language-${Ps}`)
            }(ss, qs, Ys.language), ss.result = {
              language: Ys.language,
              re: Ys.relevance,
              relevance: Ys.relevance
            }, Ys.secondBest && (ss.secondBest = {
              language: Ys.secondBest.language,
              relevance: Ys.secondBest.relevance
            }), Ss("after:highlightElement", {
              el: ss,
              result: Ys,
              text: Ps
            })
        }
        let Us = !1;

        function Qs() {
          if ("loading" === document.readyState) return Us || window.addEventListener("DOMContentLoaded", (function() {
            Qs()
          }), !1), void(Us = !0);
          document.querySelectorAll(zs.cssSelector).forEach(Zs)
        }

        function Ws(ss) {
          return ss = (ss || "").toLowerCase(), Ps[ss] || Ps[as[ss]]
        }

        function Es(ss, Ms) {
          let {
            languageName: qs
          } = Ms;
          "string" === typeof ss && (ss = [ss]), ss.forEach((ss => {
            as[ss.toLowerCase()] = qs
          }))
        }

        function cs(ss) {
          const Ms = Ws(ss);
          return Ms && !Ms.disableAutodetect
        }

        function Ss(ss, Ms) {
          const qs = ss;
          Ys.forEach((function(ss) {
            ss[qs] && ss[qs](Ms)
          }))
        }
        Object.assign(ss, {
          highlight: Ds,
          highlightAuto: Gs,
          highlightAll: Qs,
          highlightElement: Zs,
          highlightBlock: function(ss) {
            return qM("10.7.0", "highlightBlock will be removed entirely in v12.0"), qM("10.7.0", "Please use highlightElement now."), Zs(ss)
          },
          configure: function(ss) {
            zs = zM(zs, ss)
          },
          initHighlighting: () => {
            Qs(), qM("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Qs(), qM("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Ms, qs) {
            let as = null;
            try {
              as = qs(ss)
            } catch (Ys) {
              if (sM("Language definition for '{}' could not be registered.".replace("{}", Ms)), !bs) throw Ys;
              sM(Ys), as = vs
            }
            as.name || (as.name = Ms), Ps[Ms] = as, as.rawDefinition = qs.bind(null, ss), as.aliases && Es(as.aliases, {
              languageName: Ms
            })
          },
          unregisterLanguage: function(ss) {
            delete Ps[ss];
            for (const Ms of Object.keys(as)) as[Ms] === ss && delete as[Ms]
          },
          listLanguages: function() {
            return Object.keys(Ps)
          },
          getLanguage: Ws,
          registerAliases: Es,
          autoDetection: cs,
          inherit: zM,
          addPlugin: function(ss) {
            ! function(ss) {
              ss["before:highlightBlock"] && !ss["before:highlightElement"] && (ss["before:highlightElement"] = Ms => {
                ss["before:highlightBlock"](Object.assign({
                  block: Ms.el
                }, Ms))
              }), ss["after:highlightBlock"] && !ss["after:highlightElement"] && (ss["after:highlightElement"] = Ms => {
                ss["after:highlightBlock"](Object.assign({
                  block: Ms.el
                }, Ms))
              })
            }(ss), Ys.push(ss)
          },
          removePlugin: function(ss) {
            const Ms = Ys.indexOf(ss); - 1 !== Ms && Ys.splice(Ms, 1)
          }
        }), ss.debugMode = function() {
          bs = !1
        }, ss.safeMode = function() {
          bs = !0
        }, ss.versionString = "11.11.1", ss.regex = {
          concat: Bs,
          lookahead: Xs,
          either: Os,
          optional: os,
          anyNumberOfTimes: ds
        };
        for (const qs in fs) "object" === typeof fs[qs] && Ms(fs[qs]);
        return Object.assign(ss, fs), ss
      },
      oM = dM({});
    oM.newInstance = () => dM({}), ss.exports = oM, oM.HighlightJS = oM, oM.default = oM
  },
  6434: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = qs(6437)
  },
  6441: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs
    });
    const Ps = "[A-Za-z$_][0-9A-Za-z$_]*",
      as = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ys = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bs = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gs = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      vs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Fs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      zs = [].concat(vs, bs, gs);

    function Xs(ss) {
      const Ms = ss.regex,
        qs = Ps,
        Xs = "<>",
        ds = "</>",
        os = {
          vX: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Ms) => {
            const qs = ss[0].length + ss.index,
              Ps = ss.input[qs];
            if ("<" === Ps || "," === Ps) return void Ms.ignoreMatch();
            let as;
            ">" === Ps && (((ss, Ms) => {
              let {
                after: qs
              } = Ms;
              const Ps = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(Ps, qs)
            })(ss, {
              after: qs
            }) || Ms.ignoreMatch());
            const Ys = ss.input.substring(qs);
            ((as = Ys.match(/^\s*=/)) || (as = Ys.match(/^\s+extends\s+/)) && 0 === as.index) && Ms.ignoreMatch()
          }
        },
        Bs = {
          $pattern: Ps,
          keyword: as,
          literal: Ys,
          built_in: zs,
          "variable.language": Fs
        },
        Os = "[0-9](_?[0-9])*",
        is = `\\.(${Os})`,
        Ds = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ts = {
          className: "number",
          variants: [{
            vX: `(\\b(${Ds})((${is})|\\.)?|(${is}))[eE][+-]?(${Os})\\b`
          }, {
            vX: `\\b(${Ds})\\b((${is})\\b|\\.)?|(${is})\\b`
          }, {
            vX: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vX: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vX: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vX: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vX: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Gs = {
          className: "subst",
          vX: "\\$\\{",
          end: "\\}",
          keywords: Bs,
          contains: []
        },
        Zs = {
          vX: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "xml"
          }
        },
        Us = {
          vX: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "css"
          }
        },
        Qs = {
          vX: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "graphql"
          }
        },
        Ws = {
          className: "string",
          vX: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Gs]
        },
        Es = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vX: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vX: "@[A-Za-z]+"
              }, {
                className: "type",
                vX: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vX: qs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vX: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        cs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Zs, Us, Qs, Ws, {
          match: /\$\d+/
        }, ts];
      Gs.contains = cs.concat({
        vX: /\{/,
        end: /\}/,
        keywords: Bs,
        contains: ["self"].concat(cs)
      });
      const Ss = [].concat(Es, Gs.contains),
        ps = Ss.concat([{
          vX: /(\s*)\(/,
          end: /\)/,
          keywords: Bs,
          contains: ["self"].concat(Ss)
        }]),
        Hs = {
          className: "params",
          vX: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Bs,
          contains: ps
        },
        Ks = {
          variants: [{
            match: [/class/, /\s+/, qs, /\s+/, /extends/, /\s+/, Ms.concat(qs, "(", Ms.concat(/\./, qs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, qs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ns = {
          relevance: 0,
          match: Ms.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bs, ...gs]
          }
        },
        Is = {
          variants: [{
            match: [/function/, /\s+/, qs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Hs],
          illegal: /%/
        };
      const ks = {
        match: Ms.concat(/\b/, (xs = [...vs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Ms.concat("(?!", xs.join("|"), ")")), qs, Ms.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var xs;
      const Ls = {
          vX: Ms.concat(/\./, Ms.lookahead(Ms.concat(qs, /(?![0-9A-Za-z$_(])/))),
          end: qs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ts = {
          match: [/get|set/, /\s+/, qs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vX: /\(\)/
          }, Hs]
        },
        ls = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        As = {
          match: [/const|var|let/, /\s+/, qs, /\s*/, /=\s*/, /(async\s*)?/, Ms.lookahead(ls)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Hs]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Bs,
        exports: {
          PARAMS_CONTAINS: ps,
          CLASS_REFERENCE: ns
        },
        illegal: /#(?![$_A-z])/,
        contains: [ss.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vX: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Zs, Us, Qs, Ws, Es, {
          match: /\$\d+/
        }, ts, ns, {
          scope: "attr",
          match: qs + Ms.lookahead(":"),
          relevance: 0
        }, As, {
          vX: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Es, ss.REGEXP_MODE, {
            className: "function",
            vX: ls,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vX: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vX: /\(\s*\)/,
                skip: !0
              }, {
                vX: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Bs,
                contains: ps
              }]
            }]
          }, {
            vX: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vX: Xs,
              end: ds
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vX: os.vX,
              "on:begin": os.isTrulyOpeningTag,
              end: os.end
            }],
            subLanguage: "xml",
            contains: [{
              vX: os.vX,
              end: os.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Is, {
          beginKeywords: "while if switch catch for"
        }, {
          vX: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hs, ss.inherit(ss.TITLE_MODE, {
            vX: qs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ls, {
          match: "\\$" + qs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hs]
        }, ks, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ks, Ts, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6444: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    const Ps = "[A-Za-z$_][0-9A-Za-z$_]*",
      as = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ys = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bs = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gs = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      vs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Fs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      zs = [].concat(vs, bs, gs);

    function Xs(ss) {
      const Ms = ss.regex,
        qs = Ps,
        Xs = "<>",
        ds = "</>",
        os = {
          vX: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Ms) => {
            const qs = ss[0].length + ss.index,
              Ps = ss.input[qs];
            if ("<" === Ps || "," === Ps) return void Ms.ignoreMatch();
            let as;
            ">" === Ps && (((ss, Ms) => {
              let {
                after: qs
              } = Ms;
              const Ps = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(Ps, qs)
            })(ss, {
              after: qs
            }) || Ms.ignoreMatch());
            const Ys = ss.input.substring(qs);
            ((as = Ys.match(/^\s*=/)) || (as = Ys.match(/^\s+extends\s+/)) && 0 === as.index) && Ms.ignoreMatch()
          }
        },
        Bs = {
          $pattern: Ps,
          keyword: as,
          literal: Ys,
          built_in: zs,
          "variable.language": Fs
        },
        Os = "[0-9](_?[0-9])*",
        is = `\\.(${Os})`,
        Ds = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ts = {
          className: "number",
          variants: [{
            vX: `(\\b(${Ds})((${is})|\\.)?|(${is}))[eE][+-]?(${Os})\\b`
          }, {
            vX: `\\b(${Ds})\\b((${is})\\b|\\.)?|(${is})\\b`
          }, {
            vX: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vX: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vX: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vX: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vX: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Gs = {
          className: "subst",
          vX: "\\$\\{",
          end: "\\}",
          keywords: Bs,
          contains: []
        },
        Zs = {
          vX: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "xml"
          }
        },
        Us = {
          vX: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "css"
          }
        },
        Qs = {
          vX: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Gs],
            subLanguage: "graphql"
          }
        },
        Ws = {
          className: "string",
          vX: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Gs]
        },
        Es = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vX: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vX: "@[A-Za-z]+"
              }, {
                className: "type",
                vX: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vX: qs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vX: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        cs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Zs, Us, Qs, Ws, {
          match: /\$\d+/
        }, ts];
      Gs.contains = cs.concat({
        vX: /\{/,
        end: /\}/,
        keywords: Bs,
        contains: ["self"].concat(cs)
      });
      const Ss = [].concat(Es, Gs.contains),
        ps = Ss.concat([{
          vX: /(\s*)\(/,
          end: /\)/,
          keywords: Bs,
          contains: ["self"].concat(Ss)
        }]),
        Hs = {
          className: "params",
          vX: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Bs,
          contains: ps
        },
        Ks = {
          variants: [{
            match: [/class/, /\s+/, qs, /\s+/, /extends/, /\s+/, Ms.concat(qs, "(", Ms.concat(/\./, qs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, qs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ns = {
          relevance: 0,
          match: Ms.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bs, ...gs]
          }
        },
        Is = {
          variants: [{
            match: [/function/, /\s+/, qs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Hs],
          illegal: /%/
        };
      const ks = {
        match: Ms.concat(/\b/, (xs = [...vs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Ms.concat("(?!", xs.join("|"), ")")), qs, Ms.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var xs;
      const Ls = {
          vX: Ms.concat(/\./, Ms.lookahead(Ms.concat(qs, /(?![0-9A-Za-z$_(])/))),
          end: qs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ts = {
          match: [/get|set/, /\s+/, qs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vX: /\(\)/
          }, Hs]
        },
        ls = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        As = {
          match: [/const|var|let/, /\s+/, qs, /\s*/, /=\s*/, /(async\s*)?/, Ms.lookahead(ls)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Hs]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Bs,
        exports: {
          PARAMS_CONTAINS: ps,
          CLASS_REFERENCE: ns
        },
        illegal: /#(?![$_A-z])/,
        contains: [ss.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vX: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Zs, Us, Qs, Ws, Es, {
          match: /\$\d+/
        }, ts, ns, {
          scope: "attr",
          match: qs + Ms.lookahead(":"),
          relevance: 0
        }, As, {
          vX: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Es, ss.REGEXP_MODE, {
            className: "function",
            vX: ls,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vX: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vX: /\(\s*\)/,
                skip: !0
              }, {
                vX: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Bs,
                contains: ps
              }]
            }]
          }, {
            vX: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vX: Xs,
              end: ds
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vX: os.vX,
              "on:begin": os.isTrulyOpeningTag,
              end: os.end
            }],
            subLanguage: "xml",
            contains: [{
              vX: os.vX,
              end: os.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Is, {
          beginKeywords: "while if switch catch for"
        }, {
          vX: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hs, ss.inherit(ss.TITLE_MODE, {
            vX: qs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ls, {
          match: "\\$" + qs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hs]
        }, ks, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ks, Ts, {
          match: /\$[(.]/
        }]
      }
    }

    function ds(ss) {
      const Ms = ss.regex,
        qs = Xs(ss),
        bs = Ps,
        gs = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        vs = {
          vX: [/namespace/, /\s+/, ss.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ds = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: gs
          },
          contains: [qs.exports.CLASS_REFERENCE]
        },
        os = {
          $pattern: Ps,
          keyword: as.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Ys,
          built_in: zs.concat(gs),
          "variable.language": Fs
        },
        Bs = {
          className: "meta",
          vX: "@" + bs
        },
        Os = (ss, Ms, qs) => {
          const Ps = ss.contains.findIndex((ss => ss.label === Ms));
          if (-1 === Ps) throw new Error("can not find mode to replace");
          ss.contains.splice(Ps, 1, qs)
        };
      Object.assign(qs.keywords, os), qs.exports.PARAMS_CONTAINS.push(Bs);
      const is = qs.contains.find((ss => "attr" === ss.scope)),
        Ds = Object.assign({}, is, {
          match: Ms.concat(bs, Ms.lookahead(/\s*\?:/))
        });
      qs.exports.PARAMS_CONTAINS.push([qs.exports.CLASS_REFERENCE, is, Ds]), qs.contains = qs.contains.concat([Bs, vs, ds, Ds]), Os(qs, "shebang", ss.SHEBANG()), Os(qs, "use_strict", {
        className: "meta",
        relevance: 10,
        vX: /^\s*['"]use strict['"]/
      });
      return qs.contains.find((ss => "func.def" === ss.label)).relevance = 0, Object.assign(qs, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), qs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);