export const id = 105;
export const ids = [105];
export const modules = {
  6582: ss => {
    function Cs(ss) {
      return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
        throw new Error("map is read-only")
      } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((ts => {
        const ks = ss[ts],
          os = typeof ks;
        "object" !== os && "function" !== os || Object.isFrozen(ks) || Cs(ks)
      })), ss
    }
    class ts {
      constructor(ss) {
        void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function ks(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function os(ss) {
      const Cs = Object.create(null);
      for (const Es in ss) Cs[Es] = ss[Es];
      for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
      return ks.forEach((function(ss) {
        for (const ts in ss) Cs[ts] = ss[ts]
      })), Cs
    }
    const Es = ss => !!ss.scope;
    class Ps {
      constructor(ss, Cs) {
        this.buffer = "", this.classPrefix = Cs.classPrefix, ss.walk(this)
      }
      addText(ss) {
        this.buffer += ks(ss)
      }
      openNode(ss) {
        if (!Es(ss)) return;
        const Cs = ((ss, Cs) => {
          let {
            prefix: ts
          } = Cs;
          if (ss.startsWith("language:")) return ss.replace("language:", "language-");
          if (ss.includes(".")) {
            const Cs = ss.split(".");
            return [`${ts}${Cs.shift()}`, ...Cs.map(((ss, Cs) => `${ss}${"_".repeat(Cs+1)}`))].join(" ")
          }
          return `${ts}${ss}`
        })(ss.scope, {
          prefix: this.classPrefix
        });
        this.span(Cs)
      }
      closeNode(ss) {
        Es(ss) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ss) {
        this.buffer += `<span class="${ss}">`
      }
    }
    const Os = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Cs = {
        children: []
      };
      return Object.assign(Cs, ss), Cs
    };
    class zs {
      constructor() {
        this.GV = Os(), this.stack = [this.GV]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.GV
      }
      add(ss) {
        this.top.children.push(ss)
      }
      openNode(ss) {
        const Cs = Os({
          scope: ss
        });
        this.add(Cs), this.stack.push(Cs)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.GV, null, 4)
      }
      walk(ss) {
        return this.constructor._walk(ss, this.GV)
      }
      static _walk(ss, Cs) {
        return "string" === typeof Cs ? ss.addText(Cs) : Cs.children && (ss.openNode(Cs), Cs.children.forEach((Cs => this._walk(ss, Cs))), ss.closeNode(Cs)), ss
      }
      static _collapse(ss) {
        "string" !== typeof ss && ss.children && (ss.children.every((ss => "string" === typeof ss)) ? ss.children = [ss.children.join("")] : ss.children.forEach((ss => {
          zs._collapse(ss)
        })))
      }
    }
    class hs extends zs {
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
      __addSublanguage(ss, Cs) {
        const ts = ss.root;
        Cs && (ts.scope = `language:${Cs}`), this.add(ts)
      }
      toHTML() {
        return new Ps(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function ps(ss) {
      return ss ? "string" === typeof ss ? ss : ss.source : null
    }

    function xs(ss) {
      return fs("(?=", ss, ")")
    }

    function Ds(ss) {
      return fs("(?:", ss, ")*")
    }

    function qs(ss) {
      return fs("(?:", ss, ")?")
    }

    function fs() {
      for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
      return Cs.map((ss => ps(ss))).join("")
    }

    function Hs() {
      for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
      const ks = function(ss) {
        const Cs = ss[ss.length - 1];
        return "object" === typeof Cs && Cs.constructor === Object ? (ss.splice(ss.length - 1, 1), Cs) : {}
      }(Cs);
      return "(" + (ks.capture ? "" : "?:") + Cs.map((ss => ps(ss))).join("|") + ")"
    }

    function Ts(ss) {
      return new RegExp(ss.toString() + "|").exec("").length - 1
    }
    const Ms = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ws(ss, Cs) {
      let {
        joinWith: ts
      } = Cs, ks = 0;
      return ss.map((ss => {
        ks += 1;
        const Cs = ks;
        let ts = ps(ss),
          os = "";
        for (; ts.length > 0;) {
          const ss = Ms.exec(ts);
          if (!ss) {
            os += ts;
            break
          }
          os += ts.substring(0, ss.index), ts = ts.substring(ss.index + ss[0].length), "\\" === ss[0][0] && ss[1] ? os += "\\" + String(Number(ss[1]) + Cs) : (os += ss[0], "(" === ss[0] && ks++)
        }
        return os
      })).map((ss => `(${ss})`)).join(ts)
    }
    const Xs = "[a-zA-Z]\\w*",
      As = "[a-zA-Z_]\\w*",
      Ss = "\\b\\d+(\\.\\d+)?",
      us = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      ns = "\\b(0b[01]+)",
      vs = {
        Jx: "\\\\[\\s\\S]",
        relevance: 0
      },
      ls = {
        scope: "string",
        Jx: "'",
        end: "'",
        illegal: "\\n",
        contains: [vs]
      },
      Vs = {
        scope: "string",
        Jx: '"',
        end: '"',
        illegal: "\\n",
        contains: [vs]
      },
      Gs = function(ss, Cs) {
        const ts = os({
          scope: "comment",
          Jx: ss,
          end: Cs,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        ts.contains.push({
          scope: "doctag",
          Jx: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const ks = Hs("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return ts.contains.push({
          Jx: fs(/[ ]+/, "(", ks, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), ts
      },
      as = Gs("//", "$"),
      Fs = Gs("/\\*", "\\*/"),
      Bs = Gs("#", "$"),
      bs = {
        scope: "number",
        Jx: Ss,
        relevance: 0
      },
      cs = {
        scope: "number",
        Jx: us,
        relevance: 0
      },
      Ks = {
        scope: "number",
        Jx: ns,
        relevance: 0
      },
      Rs = {
        scope: "regexp",
        Jx: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [vs, {
          Jx: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [vs]
        }]
      },
      Ls = {
        scope: "title",
        Jx: Xs,
        relevance: 0
      },
      gs = {
        scope: "title",
        Jx: As,
        relevance: 0
      },
      Us = {
        Jx: "\\.\\s*" + As,
        relevance: 0
      };
    var ys = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ls,
      BACKSLASH_ESCAPE: vs,
      BINARY_NUMBER_MODE: Ks,
      BINARY_NUMBER_RE: ns,
      COMMENT: Gs,
      C_BLOCK_COMMENT_MODE: Fs,
      C_LINE_COMMENT_MODE: as,
      C_NUMBER_MODE: cs,
      C_NUMBER_RE: us,
      END_SAME_AS_BEGIN: function(ss) {
        return Object.assign(ss, {
          "on:begin": (ss, Cs) => {
            Cs.data._beginMatch = ss[1]
          },
          "on:end": (ss, Cs) => {
            Cs.data._beginMatch !== ss[1] && Cs.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Bs,
      IDENT_RE: Xs,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Us,
      NUMBER_MODE: bs,
      NUMBER_RE: Ss,
      PHRASAL_WORDS_MODE: {
        Jx: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Vs,
      REGEXP_MODE: Rs,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Cs = /^#![ ]*\//;
        return ss.binary && (ss.Jx = fs(Cs, /.*\b/, ss.binary, /\b.*/)), os({
          scope: "meta",
          Jx: Cs,
          end: /$/,
          relevance: 0,
          "on:begin": (ss, Cs) => {
            0 !== ss.index && Cs.ignoreMatch()
          }
        }, ss)
      },
      TITLE_MODE: Ls,
      UNDERSCORE_IDENT_RE: As,
      UNDERSCORE_TITLE_MODE: gs
    });

    function Ws(ss, Cs) {
      "." === ss.input[ss.index - 1] && Cs.ignoreMatch()
    }

    function is(ss, Cs) {
      void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
    }

    function rs(ss, Cs) {
      Cs && ss.beginKeywords && (ss.Jx = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Ws, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
    }

    function Zs(ss, Cs) {
      Array.isArray(ss.illegal) && (ss.illegal = Hs(...ss.illegal))
    }

    function Qs(ss, Cs) {
      if (ss.match) {
        if (ss.Jx || ss.end) throw new Error("begin & end are not supported with match");
        ss.Jx = ss.match, delete ss.match
      }
    }

    function Is(ss, Cs) {
      void 0 === ss.relevance && (ss.relevance = 1)
    }
    const Ys = (ss, Cs) => {
        if (!ss.beforeMatch) return;
        if (ss.starts) throw new Error("beforeMatch cannot be used with starts");
        const ts = Object.assign({}, ss);
        Object.keys(ss).forEach((Cs => {
          delete ss[Cs]
        })), ss.keywords = ts.keywords, ss.Jx = fs(ts.beforeMatch, xs(ts.Jx)), ss.starts = {
          relevance: 0,
          contains: [Object.assign(ts, {
            endsParent: !0
          })]
        }, ss.relevance = 0, delete ts.beforeMatch
      },
      ds = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function es(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const ks = Object.create(null);
      return "string" === typeof ss ? os(ts, ss.split(" ")) : Array.isArray(ss) ? os(ts, ss) : Object.keys(ss).forEach((function(ts) {
        Object.assign(ks, es(ss[ts], Cs, ts))
      })), ks;

      function os(ss, ts) {
        Cs && (ts = ts.map((ss => ss.toLowerCase()))), ts.forEach((function(Cs) {
          const ts = Cs.split("|");
          ks[ts[0]] = [ss, Ns(ts[0], ts[1])]
        }))
      }
    }

    function Ns(ss, Cs) {
      return Cs ? Number(Cs) : function(ss) {
        return ds.includes(ss.toLowerCase())
      }(ss) ? 0 : 1
    }
    const ms = {},
      sC = ss => {
        console.error(ss)
      },
      CC = function(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        console.log(`WARN: ${ss}`, ...ts)
      },
      tC = (ss, Cs) => {
        ms[`${ss}/${Cs}`] || (console.log(`Deprecated as of ${ss}. ${Cs}`), ms[`${ss}/${Cs}`] = !0)
      },
      kC = new Error;

    function oC(ss, Cs, ts) {
      let {
        key: ks
      } = ts, os = 0;
      const Es = ss[ks],
        Ps = {},
        Os = {};
      for (let zs = 1; zs <= Cs.length; zs++) Os[zs + os] = Es[zs], Ps[zs + os] = !0, os += Ts(Cs[zs - 1]);
      ss[ks] = Os, ss[ks]._emit = Ps, ss[ks]._multi = !0
    }

    function EC(ss) {
      ! function(ss) {
        ss.scope && "object" === typeof ss.scope && null !== ss.scope && (ss.beginScope = ss.scope, delete ss.scope)
      }(ss), "string" === typeof ss.beginScope && (ss.beginScope = {
          _wrap: ss.beginScope
        }), "string" === typeof ss.endScope && (ss.endScope = {
          _wrap: ss.endScope
        }),
        function(ss) {
          if (Array.isArray(ss.Jx)) {
            if (ss.skip || ss.excludeBegin || ss.returnBegin) throw sC("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), kC;
            if ("object" !== typeof ss.beginScope || null === ss.beginScope) throw sC("beginScope must be object"), kC;
            oC(ss, ss.Jx, {
              key: "beginScope"
            }), ss.Jx = ws(ss.Jx, {
              joinWith: ""
            })
          }
        }(ss),
        function(ss) {
          if (Array.isArray(ss.end)) {
            if (ss.skip || ss.excludeEnd || ss.returnEnd) throw sC("skip, excludeEnd, returnEnd not compatible with endScope: {}"), kC;
            if ("object" !== typeof ss.endScope || null === ss.endScope) throw sC("endScope must be object"), kC;
            oC(ss, ss.end, {
              key: "endScope"
            }), ss.end = ws(ss.end, {
              joinWith: ""
            })
          }
        }(ss)
    }

    function PC(ss) {
      function Cs(Cs, ts) {
        return new RegExp(ps(Cs), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (ts ? "g" : ""))
      }
      class ts {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ss, Cs) {
          Cs.position = this.position++, this.matchIndexes[this.matchAt] = Cs, this.regexes.push([Cs, ss]), this.matchAt += Ts(ss) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ss = this.regexes.map((ss => ss[1]));
          this.matcherRe = Cs(ws(ss, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ss) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Cs = this.matcherRe.exec(ss);
          if (!Cs) return null;
          const ts = Cs.findIndex(((ss, Cs) => Cs > 0 && void 0 !== ss)),
            ks = this.matchIndexes[ts];
          return Cs.splice(0, ts), Object.assign(Cs, ks)
        }
      }
      class ks {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ss) {
          if (this.multiRegexes[ss]) return this.multiRegexes[ss];
          const Cs = new ts;
          return this.rules.slice(ss).forEach((ss => {
            let [ts, ks] = ss;
            return Cs.addRule(ts, ks)
          })), Cs.compile(), this.multiRegexes[ss] = Cs, Cs
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ss, Cs) {
          this.rules.push([ss, Cs]), "Jx" === Cs.type && this.count++
        }
        exec(ss) {
          const Cs = this.getMatcher(this.regexIndex);
          Cs.lastIndex = this.lastIndex;
          let ts = Cs.exec(ss);
          if (this.resumingScanAtSamePosition())
            if (ts && ts.index === this.lastIndex);
            else {
              const Cs = this.getMatcher(0);
              Cs.lastIndex = this.lastIndex + 1, ts = Cs.exec(ss)
            } return ts && (this.regexIndex += ts.position + 1, this.regexIndex === this.count && this.considerAll()), ts
        }
      }
      if (ss.compilerExtensions || (ss.compilerExtensions = []), ss.contains && ss.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ss.classNameAliases = os(ss.classNameAliases || {}),
        function ts(Es, Ps) {
          const Os = Es;
          if (Es.isCompiled) return Os;
          [is, Qs, EC, Ys].forEach((ss => ss(Es, Ps))), ss.compilerExtensions.forEach((ss => ss(Es, Ps))), Es.__beforeBegin = null, [rs, Zs, Is].forEach((ss => ss(Es, Ps))), Es.isCompiled = !0;
          let zs = null;
          return "object" === typeof Es.keywords && Es.keywords.$pattern && (Es.keywords = Object.assign({}, Es.keywords), zs = Es.keywords.$pattern, delete Es.keywords.$pattern), zs = zs || /\w+/, Es.keywords && (Es.keywords = es(Es.keywords, ss.case_insensitive)), Os.keywordPatternRe = Cs(zs, !0), Ps && (Es.Jx || (Es.Jx = /\B|\b/), Os.beginRe = Cs(Os.Jx), Es.end || Es.endsWithParent || (Es.end = /\B|\b/), Es.end && (Os.endRe = Cs(Os.end)), Os.terminatorEnd = ps(Os.end) || "", Es.endsWithParent && Ps.terminatorEnd && (Os.terminatorEnd += (Es.end ? "|" : "") + Ps.terminatorEnd)), Es.illegal && (Os.illegalRe = Cs(Es.illegal)), Es.contains || (Es.contains = []), Es.contains = [].concat(...Es.contains.map((function(ss) {
            return function(ss) {
              ss.variants && !ss.cachedVariants && (ss.cachedVariants = ss.variants.map((function(Cs) {
                return os(ss, {
                  variants: null
                }, Cs)
              })));
              if (ss.cachedVariants) return ss.cachedVariants;
              if (OC(ss)) return os(ss, {
                starts: ss.starts ? os(ss.starts) : null
              });
              if (Object.isFrozen(ss)) return os(ss);
              return ss
            }("self" === ss ? Es : ss)
          }))), Es.contains.forEach((function(ss) {
            ts(ss, Os)
          })), Es.starts && ts(Es.starts, Ps), Os.matcher = function(ss) {
            const Cs = new ks;
            return ss.contains.forEach((ss => Cs.addRule(ss.Jx, {
              rule: ss,
              type: "Jx"
            }))), ss.terminatorEnd && Cs.addRule(ss.terminatorEnd, {
              type: "end"
            }), ss.illegal && Cs.addRule(ss.illegal, {
              type: "illegal"
            }), Cs
          }(Os), Os
        }(ss)
    }

    function OC(ss) {
      return !!ss && (ss.endsWithParent || OC(ss.starts))
    }
    class zC extends Error {
      constructor(ss, Cs) {
        super(ss), this.name = "HTMLInjectionError", this.html = Cs
      }
    }
    const hC = ks,
      pC = os,
      xC = Symbol("nomatch"),
      DC = function(ss) {
        const ks = Object.create(null),
          os = Object.create(null),
          Es = [];
        let Ps = !0;
        const Os = "Could not find the language '{}', did you forget to load/include a language module?",
          zs = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let ps = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: hs
        };

        function Ts(ss) {
          return ps.noHighlightRe.test(ss)
        }

        function Ms(ss, Cs, ts) {
          let ks = "",
            os = "";
          "object" === typeof Cs ? (ks = ss, ts = Cs.ignoreIllegals, os = Cs.language) : (tC("10.7.0", "highlight(lang, code, ...args) has been deprecated."), tC("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), os = ss, ks = Cs), void 0 === ts && (ts = !0);
          const Es = {
            code: ks,
            language: os
          };
          Vs("before:highlight", Es);
          const Ps = Es.result ? Es.result : ws(Es.language, Es.code, ts);
          return Ps.code = Es.code, Vs("after:highlight", Ps), Ps
        }

        function ws(ss, Cs, os, Es) {
          const zs = Object.create(null);

          function hs() {
            if (!Vs.keywords) return void as.addText(Fs);
            let ss = 0;
            Vs.keywordPatternRe.lastIndex = 0;
            let Cs = Vs.keywordPatternRe.exec(Fs),
              ts = "";
            for (; Cs;) {
              ts += Fs.substring(ss, Cs.index);
              const os = us.case_insensitive ? Cs[0].toLowerCase() : Cs[0],
                Es = (ks = os, Vs.keywords[ks]);
              if (Es) {
                const [ss, ks] = Es;
                if (as.addText(ts), ts = "", zs[os] = (zs[os] || 0) + 1, zs[os] <= 7 && (Bs += ks), ss.startsWith("_")) ts += Cs[0];
                else {
                  const ts = us.classNameAliases[ss] || ss;
                  Ds(Cs[0], ts)
                }
              } else ts += Cs[0];
              ss = Vs.keywordPatternRe.lastIndex, Cs = Vs.keywordPatternRe.exec(Fs)
            }
            var ks;
            ts += Fs.substring(ss), as.addText(ts)
          }

          function xs() {
            null != Vs.subLanguage ? function() {
              if ("" === Fs) return;
              let ss = null;
              if ("string" === typeof Vs.subLanguage) {
                if (!ks[Vs.subLanguage]) return void as.addText(Fs);
                ss = ws(Vs.subLanguage, Fs, !0, Gs[Vs.subLanguage]), Gs[Vs.subLanguage] = ss._top
              } else ss = Xs(Fs, Vs.subLanguage.length ? Vs.subLanguage : null);
              Vs.relevance > 0 && (Bs += ss.relevance), as.__addSublanguage(ss._emitter, ss.language)
            }() : hs(), Fs = ""
          }

          function Ds(ss, Cs) {
            "" !== ss && (as.startScope(Cs), as.addText(ss), as.endScope())
          }

          function qs(ss, Cs) {
            let ts = 1;
            const ks = Cs.length - 1;
            for (; ts <= ks;) {
              if (!ss._emit[ts]) {
                ts++;
                continue
              }
              const ks = us.classNameAliases[ss[ts]] || ss[ts],
                os = Cs[ts];
              ks ? Ds(os, ks) : (Fs = os, hs(), Fs = ""), ts++
            }
          }

          function fs(ss, Cs) {
            return ss.scope && "string" === typeof ss.scope && as.openNode(us.classNameAliases[ss.scope] || ss.scope), ss.beginScope && (ss.beginScope._wrap ? (Ds(Fs, us.classNameAliases[ss.beginScope._wrap] || ss.beginScope._wrap), Fs = "") : ss.beginScope._multi && (qs(ss.beginScope, Cs), Fs = "")), Vs = Object.create(ss, {
              parent: {
                value: Vs
              }
            }), Vs
          }

          function Hs(ss, Cs, ks) {
            let os = function(ss, Cs) {
              const ts = ss && ss.exec(Cs);
              return ts && 0 === ts.index
            }(ss.endRe, ks);
            if (os) {
              if (ss["on:end"]) {
                const ks = new ts(ss);
                ss["on:end"](Cs, ks), ks.isMatchIgnored && (os = !1)
              }
              if (os) {
                for (; ss.endsParent && ss.parent;) ss = ss.parent;
                return ss
              }
            }
            if (ss.endsWithParent) return Hs(ss.parent, Cs, ks)
          }

          function Ts(ss) {
            return 0 === Vs.matcher.regexIndex ? (Fs += ss[0], 1) : (Ks = !0, 0)
          }

          function Ms(ss) {
            const ts = ss[0],
              ks = Cs.substring(ss.index),
              os = Hs(Vs, ss, ks);
            if (!os) return xC;
            const Es = Vs;
            Vs.endScope && Vs.endScope._wrap ? (xs(), Ds(ts, Vs.endScope._wrap)) : Vs.endScope && Vs.endScope._multi ? (xs(), qs(Vs.endScope, ss)) : Es.skip ? Fs += ts : (Es.returnEnd || Es.excludeEnd || (Fs += ts), xs(), Es.excludeEnd && (Fs = ts));
            do {
              Vs.scope && as.closeNode(), Vs.skip || Vs.subLanguage || (Bs += Vs.relevance), Vs = Vs.parent
            } while (Vs !== os.parent);
            return os.starts && fs(os.starts, ss), Es.returnEnd ? 0 : ts.length
          }
          let As = {};

          function Ss(ks, Es) {
            const Os = Es && Es[0];
            if (Fs += ks, null == Os) return xs(), 0;
            if ("Jx" === As.type && "end" === Es.type && As.index === Es.index && "" === Os) {
              if (Fs += Cs.slice(Es.index, Es.index + 1), !Ps) {
                const Cs = new Error(`0 width match regex (${ss})`);
                throw Cs.languageName = ss, Cs.badRule = As.rule, Cs
              }
              return 1
            }
            if (As = Es, "Jx" === Es.type) return function(ss) {
              const Cs = ss[0],
                ks = ss.rule,
                os = new ts(ks),
                Es = [ks.__beforeBegin, ks["on:begin"]];
              for (const ts of Es)
                if (ts && (ts(ss, os), os.isMatchIgnored)) return Ts(Cs);
              return ks.skip ? Fs += Cs : (ks.excludeBegin && (Fs += Cs), xs(), ks.returnBegin || ks.excludeBegin || (Fs = Cs)), fs(ks, ss), ks.returnBegin ? 0 : Cs.length
            }(Es);
            if ("illegal" === Es.type && !os) {
              const ss = new Error('Illegal lexeme "' + Os + '" for mode "' + (Vs.scope || "<unnamed>") + '"');
              throw ss.mode = Vs, ss
            }
            if ("end" === Es.type) {
              const ss = Ms(Es);
              if (ss !== xC) return ss
            }
            if ("illegal" === Es.type && "" === Os) return Fs += "\n", 1;
            if (cs > 1e5 && cs > 3 * Es.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Fs += Os, Os.length
          }
          const us = ns(ss);
          if (!us) throw sC(Os.replace("{}", ss)), new Error('Unknown language: "' + ss + '"');
          const vs = PC(us);
          let ls = "",
            Vs = Es || vs;
          const Gs = {},
            as = new ps.__emitter(ps);
          ! function() {
            const ss = [];
            for (let Cs = Vs; Cs !== us; Cs = Cs.parent) Cs.scope && ss.unshift(Cs.scope);
            ss.forEach((ss => as.openNode(ss)))
          }();
          let Fs = "",
            Bs = 0,
            bs = 0,
            cs = 0,
            Ks = !1;
          try {
            if (us.__emitTokens) us.__emitTokens(Cs, as);
            else {
              for (Vs.matcher.considerAll();;) {
                cs++, Ks ? Ks = !1 : Vs.matcher.considerAll(), Vs.matcher.lastIndex = bs;
                const ss = Vs.matcher.exec(Cs);
                if (!ss) break;
                const ts = Ss(Cs.substring(bs, ss.index), ss);
                bs = ss.index + ts
              }
              Ss(Cs.substring(bs))
            }
            return as.finalize(), ls = as.toHTML(), {
              language: ss,
              value: ls,
              relevance: Bs,
              illegal: !1,
              _emitter: as,
              _top: Vs
            }
          } catch (Rs) {
            if (Rs.message && Rs.message.includes("Illegal")) return {
              language: ss,
              value: hC(Cs),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Rs.message,
                index: bs,
                context: Cs.slice(bs - 100, bs + 100),
                mode: Rs.mode,
                resultSoFar: ls
              },
              _emitter: as
            };
            if (Ps) return {
              language: ss,
              value: hC(Cs),
              illegal: !1,
              relevance: 0,
              errorRaised: Rs,
              _emitter: as,
              _top: Vs
            };
            throw Rs
          }
        }

        function Xs(ss, Cs) {
          Cs = Cs || ps.languages || Object.keys(ks);
          const ts = function(ss) {
              const Cs = {
                value: hC(ss),
                illegal: !1,
                relevance: 0,
                _top: zs,
                _emitter: new ps.__emitter(ps)
              };
              return Cs._emitter.addText(ss), Cs
            }(ss),
            os = Cs.filter(ns).filter(ls).map((Cs => ws(Cs, ss, !1)));
          os.unshift(ts);
          const Es = os.sort(((ss, Cs) => {
              if (ss.relevance !== Cs.relevance) return Cs.relevance - ss.relevance;
              if (ss.language && Cs.language) {
                if (ns(ss.language).supersetOf === Cs.language) return 1;
                if (ns(Cs.language).supersetOf === ss.language) return -1
              }
              return 0
            })),
            [Ps, Os] = Es,
            hs = Ps;
          return hs.secondBest = Os, hs
        }

        function As(ss) {
          let Cs = null;
          const ts = function(ss) {
            let Cs = ss.className + " ";
            Cs += ss.parentNode ? ss.parentNode.className : "";
            const ts = ps.languageDetectRe.exec(Cs);
            if (ts) {
              const Cs = ns(ts[1]);
              return Cs || (CC(Os.replace("{}", ts[1])), CC("Falling back to no-highlight mode for this block.", ss)), Cs ? ts[1] : "no-highlight"
            }
            return Cs.split(/\s+/).find((ss => Ts(ss) || ns(ss)))
          }(ss);
          if (Ts(ts)) return;
          if (Vs("before:highlightElement", {
              el: ss,
              language: ts
            }), ss.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ss);
          if (ss.children.length > 0 && (ps.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ss)), ps.throwUnescapedHTML)) {
            throw new zC("One of your code blocks includes unescaped HTML.", ss.innerHTML)
          }
          Cs = ss;
          const ks = Cs.textContent,
            Es = ts ? Ms(ks, {
              language: ts,
              ignoreIllegals: !0
            }) : Xs(ks);
          ss.innerHTML = Es.value, ss.dataset.highlighted = "yes",
            function(ss, Cs, ts) {
              const ks = Cs && os[Cs] || ts;
              ss.classList.add("hljs"), ss.classList.add(`language-${ks}`)
            }(ss, ts, Es.language), ss.result = {
              language: Es.language,
              re: Es.relevance,
              relevance: Es.relevance
            }, Es.secondBest && (ss.secondBest = {
              language: Es.secondBest.language,
              relevance: Es.secondBest.relevance
            }), Vs("after:highlightElement", {
              el: ss,
              result: Es,
              text: ks
            })
        }
        let Ss = !1;

        function us() {
          if ("loading" === document.readyState) return Ss || window.addEventListener("DOMContentLoaded", (function() {
            us()
          }), !1), void(Ss = !0);
          document.querySelectorAll(ps.cssSelector).forEach(As)
        }

        function ns(ss) {
          return ss = (ss || "").toLowerCase(), ks[ss] || ks[os[ss]]
        }

        function vs(ss, Cs) {
          let {
            languageName: ts
          } = Cs;
          "string" === typeof ss && (ss = [ss]), ss.forEach((ss => {
            os[ss.toLowerCase()] = ts
          }))
        }

        function ls(ss) {
          const Cs = ns(ss);
          return Cs && !Cs.disableAutodetect
        }

        function Vs(ss, Cs) {
          const ts = ss;
          Es.forEach((function(ss) {
            ss[ts] && ss[ts](Cs)
          }))
        }
        Object.assign(ss, {
          highlight: Ms,
          highlightAuto: Xs,
          highlightAll: us,
          highlightElement: As,
          highlightBlock: function(ss) {
            return tC("10.7.0", "highlightBlock will be removed entirely in v12.0"), tC("10.7.0", "Please use highlightElement now."), As(ss)
          },
          configure: function(ss) {
            ps = pC(ps, ss)
          },
          initHighlighting: () => {
            us(), tC("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            us(), tC("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Cs, ts) {
            let os = null;
            try {
              os = ts(ss)
            } catch (Es) {
              if (sC("Language definition for '{}' could not be registered.".replace("{}", Cs)), !Ps) throw Es;
              sC(Es), os = zs
            }
            os.name || (os.name = Cs), ks[Cs] = os, os.rawDefinition = ts.bind(null, ss), os.aliases && vs(os.aliases, {
              languageName: Cs
            })
          },
          unregisterLanguage: function(ss) {
            delete ks[ss];
            for (const Cs of Object.keys(os)) os[Cs] === ss && delete os[Cs]
          },
          listLanguages: function() {
            return Object.keys(ks)
          },
          getLanguage: ns,
          registerAliases: vs,
          autoDetection: ls,
          inherit: pC,
          addPlugin: function(ss) {
            ! function(ss) {
              ss["before:highlightBlock"] && !ss["before:highlightElement"] && (ss["before:highlightElement"] = Cs => {
                ss["before:highlightBlock"](Object.assign({
                  block: Cs.el
                }, Cs))
              }), ss["after:highlightBlock"] && !ss["after:highlightElement"] && (ss["after:highlightElement"] = Cs => {
                ss["after:highlightBlock"](Object.assign({
                  block: Cs.el
                }, Cs))
              })
            }(ss), Es.push(ss)
          },
          removePlugin: function(ss) {
            const Cs = Es.indexOf(ss); - 1 !== Cs && Es.splice(Cs, 1)
          }
        }), ss.debugMode = function() {
          Ps = !1
        }, ss.safeMode = function() {
          Ps = !0
        }, ss.versionString = "11.11.1", ss.regex = {
          concat: fs,
          lookahead: xs,
          either: Hs,
          optional: qs,
          anyNumberOfTimes: Ds
        };
        for (const ts in ys) "object" === typeof ys[ts] && Cs(ys[ts]);
        return Object.assign(ss, ys), ss
      },
      qC = DC({});
    qC.newInstance = () => DC({}), ss.exports = qC, qC.HighlightJS = qC, qC.default = qC
  },
  6575: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    const ks = ts(6582)
  },
  6589: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => xs
    });
    const ks = "[A-Za-z$_][0-9A-Za-z$_]*",
      os = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Es = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ps = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Os = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      zs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      hs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ps = [].concat(zs, Ps, Os);

    function xs(ss) {
      const Cs = ss.regex,
        ts = ks,
        xs = "<>",
        Ds = "</>",
        qs = {
          Jx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Cs) => {
            const ts = ss[0].length + ss.index,
              ks = ss.input[ts];
            if ("<" === ks || "," === ks) return void Cs.ignoreMatch();
            let os;
            ">" === ks && (((ss, Cs) => {
              let {
                after: ts
              } = Cs;
              const ks = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(ks, ts)
            })(ss, {
              after: ts
            }) || Cs.ignoreMatch());
            const Es = ss.input.substring(ts);
            ((os = Es.match(/^\s*=/)) || (os = Es.match(/^\s+extends\s+/)) && 0 === os.index) && Cs.ignoreMatch()
          }
        },
        fs = {
          $pattern: ks,
          keyword: os,
          literal: Es,
          built_in: ps,
          "variable.language": hs
        },
        Hs = "[0-9](_?[0-9])*",
        Ts = `\\.(${Hs})`,
        Ms = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ws = {
          className: "number",
          variants: [{
            Jx: `(\\b(${Ms})((${Ts})|\\.)?|(${Ts}))[eE][+-]?(${Hs})\\b`
          }, {
            Jx: `\\b(${Ms})\\b((${Ts})\\b|\\.)?|(${Ts})\\b`
          }, {
            Jx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Jx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Jx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Jx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Jx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Xs = {
          className: "subst",
          Jx: "\\$\\{",
          end: "\\}",
          keywords: fs,
          contains: []
        },
        As = {
          Jx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "xml"
          }
        },
        Ss = {
          Jx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "css"
          }
        },
        us = {
          Jx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "graphql"
          }
        },
        ns = {
          className: "string",
          Jx: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Xs]
        },
        vs = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Jx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Jx: "@[A-Za-z]+"
              }, {
                className: "type",
                Jx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Jx: ts + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Jx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        ls = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, As, Ss, us, ns, {
          match: /\$\d+/
        }, ws];
      Xs.contains = ls.concat({
        Jx: /\{/,
        end: /\}/,
        keywords: fs,
        contains: ["self"].concat(ls)
      });
      const Vs = [].concat(vs, Xs.contains),
        Gs = Vs.concat([{
          Jx: /(\s*)\(/,
          end: /\)/,
          keywords: fs,
          contains: ["self"].concat(Vs)
        }]),
        as = {
          className: "params",
          Jx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: fs,
          contains: Gs
        },
        Fs = {
          variants: [{
            match: [/class/, /\s+/, ts, /\s+/, /extends/, /\s+/, Cs.concat(ts, "(", Cs.concat(/\./, ts), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, ts],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bs = {
          relevance: 0,
          match: Cs.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ps, ...Os]
          }
        },
        bs = {
          variants: [{
            match: [/function/, /\s+/, ts, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [as],
          illegal: /%/
        };
      const cs = {
        match: Cs.concat(/\b/, (Ks = [...zs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Cs.concat("(?!", Ks.join("|"), ")")), ts, Cs.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ks;
      const Rs = {
          Jx: Cs.concat(/\./, Cs.lookahead(Cs.concat(ts, /(?![0-9A-Za-z$_(])/))),
          end: ts,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ls = {
          match: [/get|set/, /\s+/, ts, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Jx: /\(\)/
          }, as]
        },
        gs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Us = {
          match: [/const|var|let/, /\s+/, ts, /\s*/, /=\s*/, /(async\s*)?/, Cs.lookahead(gs)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [as]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: fs,
        exports: {
          PARAMS_CONTAINS: Gs,
          CLASS_REFERENCE: Bs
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
          Jx: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, As, Ss, us, ns, vs, {
          match: /\$\d+/
        }, ws, Bs, {
          scope: "attr",
          match: ts + Cs.lookahead(":"),
          relevance: 0
        }, Us, {
          Jx: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [vs, ss.REGEXP_MODE, {
            className: "function",
            Jx: gs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Jx: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Jx: /\(\s*\)/,
                skip: !0
              }, {
                Jx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: fs,
                contains: Gs
              }]
            }]
          }, {
            Jx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Jx: xs,
              end: Ds
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Jx: qs.Jx,
              "on:begin": qs.isTrulyOpeningTag,
              end: qs.end
            }],
            subLanguage: "xml",
            contains: [{
              Jx: qs.Jx,
              end: qs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, bs, {
          beginKeywords: "while if switch catch for"
        }, {
          Jx: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [as, ss.inherit(ss.TITLE_MODE, {
            Jx: ts,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Rs, {
          match: "\\$" + ts,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [as]
        }, cs, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Fs, Ls, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6595: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds
    });
    const ks = "[A-Za-z$_][0-9A-Za-z$_]*",
      os = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Es = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ps = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Os = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      zs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      hs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ps = [].concat(zs, Ps, Os);

    function xs(ss) {
      const Cs = ss.regex,
        ts = ks,
        xs = "<>",
        Ds = "</>",
        qs = {
          Jx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Cs) => {
            const ts = ss[0].length + ss.index,
              ks = ss.input[ts];
            if ("<" === ks || "," === ks) return void Cs.ignoreMatch();
            let os;
            ">" === ks && (((ss, Cs) => {
              let {
                after: ts
              } = Cs;
              const ks = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(ks, ts)
            })(ss, {
              after: ts
            }) || Cs.ignoreMatch());
            const Es = ss.input.substring(ts);
            ((os = Es.match(/^\s*=/)) || (os = Es.match(/^\s+extends\s+/)) && 0 === os.index) && Cs.ignoreMatch()
          }
        },
        fs = {
          $pattern: ks,
          keyword: os,
          literal: Es,
          built_in: ps,
          "variable.language": hs
        },
        Hs = "[0-9](_?[0-9])*",
        Ts = `\\.(${Hs})`,
        Ms = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ws = {
          className: "number",
          variants: [{
            Jx: `(\\b(${Ms})((${Ts})|\\.)?|(${Ts}))[eE][+-]?(${Hs})\\b`
          }, {
            Jx: `\\b(${Ms})\\b((${Ts})\\b|\\.)?|(${Ts})\\b`
          }, {
            Jx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Jx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Jx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Jx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Jx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Xs = {
          className: "subst",
          Jx: "\\$\\{",
          end: "\\}",
          keywords: fs,
          contains: []
        },
        As = {
          Jx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "xml"
          }
        },
        Ss = {
          Jx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "css"
          }
        },
        us = {
          Jx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Xs],
            subLanguage: "graphql"
          }
        },
        ns = {
          className: "string",
          Jx: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Xs]
        },
        vs = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Jx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Jx: "@[A-Za-z]+"
              }, {
                className: "type",
                Jx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Jx: ts + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Jx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        ls = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, As, Ss, us, ns, {
          match: /\$\d+/
        }, ws];
      Xs.contains = ls.concat({
        Jx: /\{/,
        end: /\}/,
        keywords: fs,
        contains: ["self"].concat(ls)
      });
      const Vs = [].concat(vs, Xs.contains),
        Gs = Vs.concat([{
          Jx: /(\s*)\(/,
          end: /\)/,
          keywords: fs,
          contains: ["self"].concat(Vs)
        }]),
        as = {
          className: "params",
          Jx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: fs,
          contains: Gs
        },
        Fs = {
          variants: [{
            match: [/class/, /\s+/, ts, /\s+/, /extends/, /\s+/, Cs.concat(ts, "(", Cs.concat(/\./, ts), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, ts],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bs = {
          relevance: 0,
          match: Cs.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ps, ...Os]
          }
        },
        bs = {
          variants: [{
            match: [/function/, /\s+/, ts, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [as],
          illegal: /%/
        };
      const cs = {
        match: Cs.concat(/\b/, (Ks = [...zs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Cs.concat("(?!", Ks.join("|"), ")")), ts, Cs.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ks;
      const Rs = {
          Jx: Cs.concat(/\./, Cs.lookahead(Cs.concat(ts, /(?![0-9A-Za-z$_(])/))),
          end: ts,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ls = {
          match: [/get|set/, /\s+/, ts, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Jx: /\(\)/
          }, as]
        },
        gs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Us = {
          match: [/const|var|let/, /\s+/, ts, /\s*/, /=\s*/, /(async\s*)?/, Cs.lookahead(gs)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [as]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: fs,
        exports: {
          PARAMS_CONTAINS: Gs,
          CLASS_REFERENCE: Bs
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
          Jx: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, As, Ss, us, ns, vs, {
          match: /\$\d+/
        }, ws, Bs, {
          scope: "attr",
          match: ts + Cs.lookahead(":"),
          relevance: 0
        }, Us, {
          Jx: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [vs, ss.REGEXP_MODE, {
            className: "function",
            Jx: gs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Jx: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Jx: /\(\s*\)/,
                skip: !0
              }, {
                Jx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: fs,
                contains: Gs
              }]
            }]
          }, {
            Jx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Jx: xs,
              end: Ds
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Jx: qs.Jx,
              "on:begin": qs.isTrulyOpeningTag,
              end: qs.end
            }],
            subLanguage: "xml",
            contains: [{
              Jx: qs.Jx,
              end: qs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, bs, {
          beginKeywords: "while if switch catch for"
        }, {
          Jx: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [as, ss.inherit(ss.TITLE_MODE, {
            Jx: ts,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Rs, {
          match: "\\$" + ts,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [as]
        }, cs, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Fs, Ls, {
          match: /\$[(.]/
        }]
      }
    }

    function Ds(ss) {
      const Cs = ss.regex,
        ts = xs(ss),
        Ps = ks,
        Os = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        zs = {
          Jx: [/namespace/, /\s+/, ss.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Ds = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Os
          },
          contains: [ts.exports.CLASS_REFERENCE]
        },
        qs = {
          $pattern: ks,
          keyword: os.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Es,
          built_in: ps.concat(Os),
          "variable.language": hs
        },
        fs = {
          className: "meta",
          Jx: "@" + Ps
        },
        Hs = (ss, Cs, ts) => {
          const ks = ss.contains.findIndex((ss => ss.label === Cs));
          if (-1 === ks) throw new Error("can not find mode to replace");
          ss.contains.splice(ks, 1, ts)
        };
      Object.assign(ts.keywords, qs), ts.exports.PARAMS_CONTAINS.push(fs);
      const Ts = ts.contains.find((ss => "attr" === ss.scope)),
        Ms = Object.assign({}, Ts, {
          match: Cs.concat(Ps, Cs.lookahead(/\s*\?:/))
        });
      ts.exports.PARAMS_CONTAINS.push([ts.exports.CLASS_REFERENCE, Ts, Ms]), ts.contains = ts.contains.concat([fs, zs, Ds, Ms]), Hs(ts, "shebang", ss.SHEBANG()), Hs(ts, "use_strict", {
        className: "meta",
        relevance: 10,
        Jx: /^\s*['"]use strict['"]/
      });
      return ts.contains.find((ss => "func.def" === ss.label)).relevance = 0, Object.assign(ts, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);