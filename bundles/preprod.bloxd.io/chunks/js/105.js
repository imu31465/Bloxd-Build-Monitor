export const id = 105;
export const ids = [105];
export const modules = {
  6521: ss => {
    function ds(ss) {
      return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
        throw new Error("map is read-only")
      } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((xs => {
        const fs = ss[xs],
          Bs = typeof fs;
        "object" !== Bs && "function" !== Bs || Object.isFrozen(fs) || ds(fs)
      })), ss
    }
    class xs {
      constructor(ss) {
        void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function fs(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Bs(ss) {
      const ds = Object.create(null);
      for (const Gs in ss) ds[Gs] = ss[Gs];
      for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
      return fs.forEach((function(ss) {
        for (const xs in ss) ds[xs] = ss[xs]
      })), ds
    }
    const Gs = ss => !!ss.scope;
    class Ys {
      constructor(ss, ds) {
        this.buffer = "", this.classPrefix = ds.classPrefix, ss.walk(this)
      }
      addText(ss) {
        this.buffer += fs(ss)
      }
      openNode(ss) {
        if (!Gs(ss)) return;
        const ds = ((ss, ds) => {
          let {
            prefix: xs
          } = ds;
          if (ss.startsWith("language:")) return ss.replace("language:", "language-");
          if (ss.includes(".")) {
            const ds = ss.split(".");
            return [`${xs}${ds.shift()}`, ...ds.map(((ss, ds) => `${ss}${"_".repeat(ds+1)}`))].join(" ")
          }
          return `${xs}${ss}`
        })(ss.scope, {
          prefix: this.classPrefix
        });
        this.span(ds)
      }
      closeNode(ss) {
        Gs(ss) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ss) {
        this.buffer += `<span class="${ss}">`
      }
    }
    const Xs = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ds = {
        children: []
      };
      return Object.assign(ds, ss), ds
    };
    class rs {
      constructor() {
        this.fR = Xs(), this.stack = [this.fR]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.fR
      }
      add(ss) {
        this.top.children.push(ss)
      }
      openNode(ss) {
        const ds = Xs({
          scope: ss
        });
        this.add(ds), this.stack.push(ds)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.fR, null, 4)
      }
      walk(ss) {
        return this.constructor._walk(ss, this.fR)
      }
      static _walk(ss, ds) {
        return "string" === typeof ds ? ss.addText(ds) : ds.children && (ss.openNode(ds), ds.children.forEach((ds => this._walk(ss, ds))), ss.closeNode(ds)), ss
      }
      static _collapse(ss) {
        "string" !== typeof ss && ss.children && (ss.children.every((ss => "string" === typeof ss)) ? ss.children = [ss.children.join("")] : ss.children.forEach((ss => {
          rs._collapse(ss)
        })))
      }
    }
    class Es extends rs {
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
      __addSublanguage(ss, ds) {
        const xs = ss.root;
        ds && (xs.scope = `language:${ds}`), this.add(xs)
      }
      toHTML() {
        return new Ys(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function qs(ss) {
      return ss ? "string" === typeof ss ? ss : ss.source : null
    }

    function Ns(ss) {
      return Ls("(?=", ss, ")")
    }

    function Ks(ss) {
      return Ls("(?:", ss, ")*")
    }

    function ws(ss) {
      return Ls("(?:", ss, ")?")
    }

    function Ls() {
      for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
      return ds.map((ss => qs(ss))).join("")
    }

    function Vs() {
      for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
      const fs = function(ss) {
        const ds = ss[ss.length - 1];
        return "object" === typeof ds && ds.constructor === Object ? (ss.splice(ss.length - 1, 1), ds) : {}
      }(ds);
      return "(" + (fs.capture ? "" : "?:") + ds.map((ss => qs(ss))).join("|") + ")"
    }

    function Fs(ss) {
      return new RegExp(ss.toString() + "|").exec("").length - 1
    }
    const is = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Os(ss, ds) {
      let {
        joinWith: xs
      } = ds, fs = 0;
      return ss.map((ss => {
        fs += 1;
        const ds = fs;
        let xs = qs(ss),
          Bs = "";
        for (; xs.length > 0;) {
          const ss = is.exec(xs);
          if (!ss) {
            Bs += xs;
            break
          }
          Bs += xs.substring(0, ss.index), xs = xs.substring(ss.index + ss[0].length), "\\" === ss[0][0] && ss[1] ? Bs += "\\" + String(Number(ss[1]) + ds) : (Bs += ss[0], "(" === ss[0] && fs++)
        }
        return Bs
      })).map((ss => `(${ss})`)).join(xs)
    }
    const ps = "[a-zA-Z]\\w*",
      us = "[a-zA-Z_]\\w*",
      gs = "\\b\\d+(\\.\\d+)?",
      es = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Rs = "\\b(0b[01]+)",
      Ss = {
        WE: "\\\\[\\s\\S]",
        relevance: 0
      },
      bs = {
        scope: "string",
        WE: "'",
        end: "'",
        illegal: "\\n",
        contains: [Ss]
      },
      Ws = {
        scope: "string",
        WE: '"',
        end: '"',
        illegal: "\\n",
        contains: [Ss]
      },
      cs = function(ss, ds) {
        const xs = Bs({
          scope: "comment",
          WE: ss,
          end: ds,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        xs.contains.push({
          scope: "doctag",
          WE: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const fs = Vs("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return xs.contains.push({
          WE: Ls(/[ ]+/, "(", fs, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), xs
      },
      Hs = cs("//", "$"),
      vs = cs("/\\*", "\\*/"),
      Us = cs("#", "$"),
      Ts = {
        scope: "number",
        WE: gs,
        relevance: 0
      },
      ys = {
        scope: "number",
        WE: es,
        relevance: 0
      },
      Zs = {
        scope: "number",
        WE: Rs,
        relevance: 0
      },
      Cs = {
        scope: "regexp",
        WE: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Ss, {
          WE: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Ss]
        }]
      },
      As = {
        scope: "title",
        WE: ps,
        relevance: 0
      },
      zs = {
        scope: "title",
        WE: us,
        relevance: 0
      },
      as = {
        WE: "\\.\\s*" + us,
        relevance: 0
      };
    var ls = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: bs,
      BACKSLASH_ESCAPE: Ss,
      BINARY_NUMBER_MODE: Zs,
      BINARY_NUMBER_RE: Rs,
      COMMENT: cs,
      C_BLOCK_COMMENT_MODE: vs,
      C_LINE_COMMENT_MODE: Hs,
      C_NUMBER_MODE: ys,
      C_NUMBER_RE: es,
      END_SAME_AS_BEGIN: function(ss) {
        return Object.assign(ss, {
          "on:begin": (ss, ds) => {
            ds.data._beginMatch = ss[1]
          },
          "on:end": (ss, ds) => {
            ds.data._beginMatch !== ss[1] && ds.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Us,
      IDENT_RE: ps,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: as,
      NUMBER_MODE: Ts,
      NUMBER_RE: gs,
      PHRASAL_WORDS_MODE: {
        WE: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Ws,
      REGEXP_MODE: Cs,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ds = /^#![ ]*\//;
        return ss.binary && (ss.WE = Ls(ds, /.*\b/, ss.binary, /\b.*/)), Bs({
          scope: "meta",
          WE: ds,
          end: /$/,
          relevance: 0,
          "on:begin": (ss, ds) => {
            0 !== ss.index && ds.ignoreMatch()
          }
        }, ss)
      },
      TITLE_MODE: As,
      UNDERSCORE_IDENT_RE: us,
      UNDERSCORE_TITLE_MODE: zs
    });

    function os(ss, ds) {
      "." === ss.input[ss.index - 1] && ds.ignoreMatch()
    }

    function ms(ss, ds) {
      void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
    }

    function Is(ss, ds) {
      ds && ss.beginKeywords && (ss.WE = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = os, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
    }

    function Qs(ss, ds) {
      Array.isArray(ss.illegal) && (ss.illegal = Vs(...ss.illegal))
    }

    function ks(ss, ds) {
      if (ss.match) {
        if (ss.WE || ss.end) throw new Error("begin & end are not supported with match");
        ss.WE = ss.match, delete ss.match
      }
    }

    function Ps(ss, ds) {
      void 0 === ss.relevance && (ss.relevance = 1)
    }
    const ns = (ss, ds) => {
        if (!ss.beforeMatch) return;
        if (ss.starts) throw new Error("beforeMatch cannot be used with starts");
        const xs = Object.assign({}, ss);
        Object.keys(ss).forEach((ds => {
          delete ss[ds]
        })), ss.keywords = xs.keywords, ss.WE = Ls(xs.beforeMatch, Ns(xs.WE)), ss.starts = {
          relevance: 0,
          contains: [Object.assign(xs, {
            endsParent: !0
          })]
        }, ss.relevance = 0, delete xs.beforeMatch
      },
      Ms = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ts(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const fs = Object.create(null);
      return "string" === typeof ss ? Bs(xs, ss.split(" ")) : Array.isArray(ss) ? Bs(xs, ss) : Object.keys(ss).forEach((function(xs) {
        Object.assign(fs, ts(ss[xs], ds, xs))
      })), fs;

      function Bs(ss, xs) {
        ds && (xs = xs.map((ss => ss.toLowerCase()))), xs.forEach((function(ds) {
          const xs = ds.split("|");
          fs[xs[0]] = [ss, hs(xs[0], xs[1])]
        }))
      }
    }

    function hs(ss, ds) {
      return ds ? Number(ds) : function(ss) {
        return Ms.includes(ss.toLowerCase())
      }(ss) ? 0 : 1
    }
    const Ds = {},
      sj = ss => {
        console.error(ss)
      },
      jj = function(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        console.log(`WARN: ${ss}`, ...xs)
      },
      dj = (ss, ds) => {
        Ds[`${ss}/${ds}`] || (console.log(`Deprecated as of ${ss}. ${ds}`), Ds[`${ss}/${ds}`] = !0)
      },
      xj = new Error;

    function fj(ss, ds, xs) {
      let {
        key: fs
      } = xs, Bs = 0;
      const Gs = ss[fs],
        Ys = {},
        Xs = {};
      for (let rs = 1; rs <= ds.length; rs++) Xs[rs + Bs] = Gs[rs], Ys[rs + Bs] = !0, Bs += Fs(ds[rs - 1]);
      ss[fs] = Xs, ss[fs]._emit = Ys, ss[fs]._multi = !0
    }

    function Jj(ss) {
      ! function(ss) {
        ss.scope && "object" === typeof ss.scope && null !== ss.scope && (ss.beginScope = ss.scope, delete ss.scope)
      }(ss), "string" === typeof ss.beginScope && (ss.beginScope = {
          _wrap: ss.beginScope
        }), "string" === typeof ss.endScope && (ss.endScope = {
          _wrap: ss.endScope
        }),
        function(ss) {
          if (Array.isArray(ss.WE)) {
            if (ss.skip || ss.excludeBegin || ss.returnBegin) throw sj("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), xj;
            if ("object" !== typeof ss.beginScope || null === ss.beginScope) throw sj("beginScope must be object"), xj;
            fj(ss, ss.WE, {
              key: "beginScope"
            }), ss.WE = Os(ss.WE, {
              joinWith: ""
            })
          }
        }(ss),
        function(ss) {
          if (Array.isArray(ss.end)) {
            if (ss.skip || ss.excludeEnd || ss.returnEnd) throw sj("skip, excludeEnd, returnEnd not compatible with endScope: {}"), xj;
            if ("object" !== typeof ss.endScope || null === ss.endScope) throw sj("endScope must be object"), xj;
            fj(ss, ss.end, {
              key: "endScope"
            }), ss.end = Os(ss.end, {
              joinWith: ""
            })
          }
        }(ss)
    }

    function Bj(ss) {
      function ds(ds, xs) {
        return new RegExp(qs(ds), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (xs ? "g" : ""))
      }
      class xs {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ss, ds) {
          ds.position = this.position++, this.matchIndexes[this.matchAt] = ds, this.regexes.push([ds, ss]), this.matchAt += Fs(ss) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ss = this.regexes.map((ss => ss[1]));
          this.matcherRe = ds(Os(ss, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ss) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ds = this.matcherRe.exec(ss);
          if (!ds) return null;
          const xs = ds.findIndex(((ss, ds) => ds > 0 && void 0 !== ss)),
            fs = this.matchIndexes[xs];
          return ds.splice(0, xs), Object.assign(ds, fs)
        }
      }
      class fs {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ss) {
          if (this.multiRegexes[ss]) return this.multiRegexes[ss];
          const ds = new xs;
          return this.rules.slice(ss).forEach((ss => {
            let [xs, fs] = ss;
            return ds.addRule(xs, fs)
          })), ds.compile(), this.multiRegexes[ss] = ds, ds
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ss, ds) {
          this.rules.push([ss, ds]), "WE" === ds.type && this.count++
        }
        exec(ss) {
          const ds = this.getMatcher(this.regexIndex);
          ds.lastIndex = this.lastIndex;
          let xs = ds.exec(ss);
          if (this.resumingScanAtSamePosition())
            if (xs && xs.index === this.lastIndex);
            else {
              const ds = this.getMatcher(0);
              ds.lastIndex = this.lastIndex + 1, xs = ds.exec(ss)
            } return xs && (this.regexIndex += xs.position + 1, this.regexIndex === this.count && this.considerAll()), xs
        }
      }
      if (ss.compilerExtensions || (ss.compilerExtensions = []), ss.contains && ss.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ss.classNameAliases = Bs(ss.classNameAliases || {}),
        function xs(Gs, Ys) {
          const Xs = Gs;
          if (Gs.isCompiled) return Xs;
          [ms, ks, Jj, ns].forEach((ss => ss(Gs, Ys))), ss.compilerExtensions.forEach((ss => ss(Gs, Ys))), Gs.__beforeBegin = null, [Is, Qs, Ps].forEach((ss => ss(Gs, Ys))), Gs.isCompiled = !0;
          let rs = null;
          return "object" === typeof Gs.keywords && Gs.keywords.$pattern && (Gs.keywords = Object.assign({}, Gs.keywords), rs = Gs.keywords.$pattern, delete Gs.keywords.$pattern), rs = rs || /\w+/, Gs.keywords && (Gs.keywords = ts(Gs.keywords, ss.case_insensitive)), Xs.keywordPatternRe = ds(rs, !0), Ys && (Gs.WE || (Gs.WE = /\B|\b/), Xs.beginRe = ds(Xs.WE), Gs.end || Gs.endsWithParent || (Gs.end = /\B|\b/), Gs.end && (Xs.endRe = ds(Xs.end)), Xs.terminatorEnd = qs(Xs.end) || "", Gs.endsWithParent && Ys.terminatorEnd && (Xs.terminatorEnd += (Gs.end ? "|" : "") + Ys.terminatorEnd)), Gs.illegal && (Xs.illegalRe = ds(Gs.illegal)), Gs.contains || (Gs.contains = []), Gs.contains = [].concat(...Gs.contains.map((function(ss) {
            return function(ss) {
              ss.variants && !ss.cachedVariants && (ss.cachedVariants = ss.variants.map((function(ds) {
                return Bs(ss, {
                  variants: null
                }, ds)
              })));
              if (ss.cachedVariants) return ss.cachedVariants;
              if (Gj(ss)) return Bs(ss, {
                starts: ss.starts ? Bs(ss.starts) : null
              });
              if (Object.isFrozen(ss)) return Bs(ss);
              return ss
            }("self" === ss ? Gs : ss)
          }))), Gs.contains.forEach((function(ss) {
            xs(ss, Xs)
          })), Gs.starts && xs(Gs.starts, Ys), Xs.matcher = function(ss) {
            const ds = new fs;
            return ss.contains.forEach((ss => ds.addRule(ss.WE, {
              rule: ss,
              type: "WE"
            }))), ss.terminatorEnd && ds.addRule(ss.terminatorEnd, {
              type: "end"
            }), ss.illegal && ds.addRule(ss.illegal, {
              type: "illegal"
            }), ds
          }(Xs), Xs
        }(ss)
    }

    function Gj(ss) {
      return !!ss && (ss.endsWithParent || Gj(ss.starts))
    }
    class Yj extends Error {
      constructor(ss, ds) {
        super(ss), this.name = "HTMLInjectionError", this.html = ds
      }
    }
    const Xj = fs,
      rj = Bs,
      Ej = Symbol("nomatch"),
      qj = function(ss) {
        const fs = Object.create(null),
          Bs = Object.create(null),
          Gs = [];
        let Ys = !0;
        const Xs = "Could not find the language '{}', did you forget to load/include a language module?",
          rs = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let qs = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Es
        };

        function Fs(ss) {
          return qs.noHighlightRe.test(ss)
        }

        function is(ss, ds, xs) {
          let fs = "",
            Bs = "";
          "object" === typeof ds ? (fs = ss, xs = ds.ignoreIllegals, Bs = ds.language) : (dj("10.7.0", "highlight(lang, code, ...args) has been deprecated."), dj("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Bs = ss, fs = ds), void 0 === xs && (xs = !0);
          const Gs = {
            code: fs,
            language: Bs
          };
          Ws("before:highlight", Gs);
          const Ys = Gs.result ? Gs.result : Os(Gs.language, Gs.code, xs);
          return Ys.code = Gs.code, Ws("after:highlight", Ys), Ys
        }

        function Os(ss, ds, Bs, Gs) {
          const rs = Object.create(null);

          function Es() {
            if (!Ws.keywords) return void Hs.addText(vs);
            let ss = 0;
            Ws.keywordPatternRe.lastIndex = 0;
            let ds = Ws.keywordPatternRe.exec(vs),
              xs = "";
            for (; ds;) {
              xs += vs.substring(ss, ds.index);
              const Bs = es.case_insensitive ? ds[0].toLowerCase() : ds[0],
                Gs = (fs = Bs, Ws.keywords[fs]);
              if (Gs) {
                const [ss, fs] = Gs;
                if (Hs.addText(xs), xs = "", rs[Bs] = (rs[Bs] || 0) + 1, rs[Bs] <= 7 && (Us += fs), ss.startsWith("_")) xs += ds[0];
                else {
                  const xs = es.classNameAliases[ss] || ss;
                  Ks(ds[0], xs)
                }
              } else xs += ds[0];
              ss = Ws.keywordPatternRe.lastIndex, ds = Ws.keywordPatternRe.exec(vs)
            }
            var fs;
            xs += vs.substring(ss), Hs.addText(xs)
          }

          function Ns() {
            null != Ws.subLanguage ? function() {
              if ("" === vs) return;
              let ss = null;
              if ("string" === typeof Ws.subLanguage) {
                if (!fs[Ws.subLanguage]) return void Hs.addText(vs);
                ss = Os(Ws.subLanguage, vs, !0, cs[Ws.subLanguage]), cs[Ws.subLanguage] = ss._top
              } else ss = ps(vs, Ws.subLanguage.length ? Ws.subLanguage : null);
              Ws.relevance > 0 && (Us += ss.relevance), Hs.__addSublanguage(ss._emitter, ss.language)
            }() : Es(), vs = ""
          }

          function Ks(ss, ds) {
            "" !== ss && (Hs.startScope(ds), Hs.addText(ss), Hs.endScope())
          }

          function ws(ss, ds) {
            let xs = 1;
            const fs = ds.length - 1;
            for (; xs <= fs;) {
              if (!ss._emit[xs]) {
                xs++;
                continue
              }
              const fs = es.classNameAliases[ss[xs]] || ss[xs],
                Bs = ds[xs];
              fs ? Ks(Bs, fs) : (vs = Bs, Es(), vs = ""), xs++
            }
          }

          function Ls(ss, ds) {
            return ss.scope && "string" === typeof ss.scope && Hs.openNode(es.classNameAliases[ss.scope] || ss.scope), ss.beginScope && (ss.beginScope._wrap ? (Ks(vs, es.classNameAliases[ss.beginScope._wrap] || ss.beginScope._wrap), vs = "") : ss.beginScope._multi && (ws(ss.beginScope, ds), vs = "")), Ws = Object.create(ss, {
              parent: {
                value: Ws
              }
            }), Ws
          }

          function Vs(ss, ds, fs) {
            let Bs = function(ss, ds) {
              const xs = ss && ss.exec(ds);
              return xs && 0 === xs.index
            }(ss.endRe, fs);
            if (Bs) {
              if (ss["on:end"]) {
                const fs = new xs(ss);
                ss["on:end"](ds, fs), fs.isMatchIgnored && (Bs = !1)
              }
              if (Bs) {
                for (; ss.endsParent && ss.parent;) ss = ss.parent;
                return ss
              }
            }
            if (ss.endsWithParent) return Vs(ss.parent, ds, fs)
          }

          function Fs(ss) {
            return 0 === Ws.matcher.regexIndex ? (vs += ss[0], 1) : (Zs = !0, 0)
          }

          function is(ss) {
            const xs = ss[0],
              fs = ds.substring(ss.index),
              Bs = Vs(Ws, ss, fs);
            if (!Bs) return Ej;
            const Gs = Ws;
            Ws.endScope && Ws.endScope._wrap ? (Ns(), Ks(xs, Ws.endScope._wrap)) : Ws.endScope && Ws.endScope._multi ? (Ns(), ws(Ws.endScope, ss)) : Gs.skip ? vs += xs : (Gs.returnEnd || Gs.excludeEnd || (vs += xs), Ns(), Gs.excludeEnd && (vs = xs));
            do {
              Ws.scope && Hs.closeNode(), Ws.skip || Ws.subLanguage || (Us += Ws.relevance), Ws = Ws.parent
            } while (Ws !== Bs.parent);
            return Bs.starts && Ls(Bs.starts, ss), Gs.returnEnd ? 0 : xs.length
          }
          let us = {};

          function gs(fs, Gs) {
            const Xs = Gs && Gs[0];
            if (vs += fs, null == Xs) return Ns(), 0;
            if ("WE" === us.type && "end" === Gs.type && us.index === Gs.index && "" === Xs) {
              if (vs += ds.slice(Gs.index, Gs.index + 1), !Ys) {
                const ds = new Error(`0 width match regex (${ss})`);
                throw ds.languageName = ss, ds.badRule = us.rule, ds
              }
              return 1
            }
            if (us = Gs, "WE" === Gs.type) return function(ss) {
              const ds = ss[0],
                fs = ss.rule,
                Bs = new xs(fs),
                Gs = [fs.__beforeBegin, fs["on:begin"]];
              for (const xs of Gs)
                if (xs && (xs(ss, Bs), Bs.isMatchIgnored)) return Fs(ds);
              return fs.skip ? vs += ds : (fs.excludeBegin && (vs += ds), Ns(), fs.returnBegin || fs.excludeBegin || (vs = ds)), Ls(fs, ss), fs.returnBegin ? 0 : ds.length
            }(Gs);
            if ("illegal" === Gs.type && !Bs) {
              const ss = new Error('Illegal lexeme "' + Xs + '" for mode "' + (Ws.scope || "<unnamed>") + '"');
              throw ss.mode = Ws, ss
            }
            if ("end" === Gs.type) {
              const ss = is(Gs);
              if (ss !== Ej) return ss
            }
            if ("illegal" === Gs.type && "" === Xs) return vs += "\n", 1;
            if (ys > 1e5 && ys > 3 * Gs.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return vs += Xs, Xs.length
          }
          const es = Rs(ss);
          if (!es) throw sj(Xs.replace("{}", ss)), new Error('Unknown language: "' + ss + '"');
          const Ss = Bj(es);
          let bs = "",
            Ws = Gs || Ss;
          const cs = {},
            Hs = new qs.__emitter(qs);
          ! function() {
            const ss = [];
            for (let ds = Ws; ds !== es; ds = ds.parent) ds.scope && ss.unshift(ds.scope);
            ss.forEach((ss => Hs.openNode(ss)))
          }();
          let vs = "",
            Us = 0,
            Ts = 0,
            ys = 0,
            Zs = !1;
          try {
            if (es.__emitTokens) es.__emitTokens(ds, Hs);
            else {
              for (Ws.matcher.considerAll();;) {
                ys++, Zs ? Zs = !1 : Ws.matcher.considerAll(), Ws.matcher.lastIndex = Ts;
                const ss = Ws.matcher.exec(ds);
                if (!ss) break;
                const xs = gs(ds.substring(Ts, ss.index), ss);
                Ts = ss.index + xs
              }
              gs(ds.substring(Ts))
            }
            return Hs.finalize(), bs = Hs.toHTML(), {
              language: ss,
              value: bs,
              relevance: Us,
              illegal: !1,
              _emitter: Hs,
              _top: Ws
            }
          } catch (Cs) {
            if (Cs.message && Cs.message.includes("Illegal")) return {
              language: ss,
              value: Xj(ds),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Cs.message,
                index: Ts,
                context: ds.slice(Ts - 100, Ts + 100),
                mode: Cs.mode,
                resultSoFar: bs
              },
              _emitter: Hs
            };
            if (Ys) return {
              language: ss,
              value: Xj(ds),
              illegal: !1,
              relevance: 0,
              errorRaised: Cs,
              _emitter: Hs,
              _top: Ws
            };
            throw Cs
          }
        }

        function ps(ss, ds) {
          ds = ds || qs.languages || Object.keys(fs);
          const xs = function(ss) {
              const ds = {
                value: Xj(ss),
                illegal: !1,
                relevance: 0,
                _top: rs,
                _emitter: new qs.__emitter(qs)
              };
              return ds._emitter.addText(ss), ds
            }(ss),
            Bs = ds.filter(Rs).filter(bs).map((ds => Os(ds, ss, !1)));
          Bs.unshift(xs);
          const Gs = Bs.sort(((ss, ds) => {
              if (ss.relevance !== ds.relevance) return ds.relevance - ss.relevance;
              if (ss.language && ds.language) {
                if (Rs(ss.language).supersetOf === ds.language) return 1;
                if (Rs(ds.language).supersetOf === ss.language) return -1
              }
              return 0
            })),
            [Ys, Xs] = Gs,
            Es = Ys;
          return Es.secondBest = Xs, Es
        }

        function us(ss) {
          let ds = null;
          const xs = function(ss) {
            let ds = ss.className + " ";
            ds += ss.parentNode ? ss.parentNode.className : "";
            const xs = qs.languageDetectRe.exec(ds);
            if (xs) {
              const ds = Rs(xs[1]);
              return ds || (jj(Xs.replace("{}", xs[1])), jj("Falling back to no-highlight mode for this block.", ss)), ds ? xs[1] : "no-highlight"
            }
            return ds.split(/\s+/).find((ss => Fs(ss) || Rs(ss)))
          }(ss);
          if (Fs(xs)) return;
          if (Ws("before:highlightElement", {
              el: ss,
              language: xs
            }), ss.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ss);
          if (ss.children.length > 0 && (qs.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ss)), qs.throwUnescapedHTML)) {
            throw new Yj("One of your code blocks includes unescaped HTML.", ss.innerHTML)
          }
          ds = ss;
          const fs = ds.textContent,
            Gs = xs ? is(fs, {
              language: xs,
              ignoreIllegals: !0
            }) : ps(fs);
          ss.innerHTML = Gs.value, ss.dataset.highlighted = "yes",
            function(ss, ds, xs) {
              const fs = ds && Bs[ds] || xs;
              ss.classList.add("hljs"), ss.classList.add(`language-${fs}`)
            }(ss, xs, Gs.language), ss.result = {
              language: Gs.language,
              re: Gs.relevance,
              relevance: Gs.relevance
            }, Gs.secondBest && (ss.secondBest = {
              language: Gs.secondBest.language,
              relevance: Gs.secondBest.relevance
            }), Ws("after:highlightElement", {
              el: ss,
              result: Gs,
              text: fs
            })
        }
        let gs = !1;

        function es() {
          if ("loading" === document.readyState) return gs || window.addEventListener("DOMContentLoaded", (function() {
            es()
          }), !1), void(gs = !0);
          document.querySelectorAll(qs.cssSelector).forEach(us)
        }

        function Rs(ss) {
          return ss = (ss || "").toLowerCase(), fs[ss] || fs[Bs[ss]]
        }

        function Ss(ss, ds) {
          let {
            languageName: xs
          } = ds;
          "string" === typeof ss && (ss = [ss]), ss.forEach((ss => {
            Bs[ss.toLowerCase()] = xs
          }))
        }

        function bs(ss) {
          const ds = Rs(ss);
          return ds && !ds.disableAutodetect
        }

        function Ws(ss, ds) {
          const xs = ss;
          Gs.forEach((function(ss) {
            ss[xs] && ss[xs](ds)
          }))
        }
        Object.assign(ss, {
          highlight: is,
          highlightAuto: ps,
          highlightAll: es,
          highlightElement: us,
          highlightBlock: function(ss) {
            return dj("10.7.0", "highlightBlock will be removed entirely in v12.0"), dj("10.7.0", "Please use highlightElement now."), us(ss)
          },
          configure: function(ss) {
            qs = rj(qs, ss)
          },
          initHighlighting: () => {
            es(), dj("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            es(), dj("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ds, xs) {
            let Bs = null;
            try {
              Bs = xs(ss)
            } catch (Gs) {
              if (sj("Language definition for '{}' could not be registered.".replace("{}", ds)), !Ys) throw Gs;
              sj(Gs), Bs = rs
            }
            Bs.name || (Bs.name = ds), fs[ds] = Bs, Bs.rawDefinition = xs.bind(null, ss), Bs.aliases && Ss(Bs.aliases, {
              languageName: ds
            })
          },
          unregisterLanguage: function(ss) {
            delete fs[ss];
            for (const ds of Object.keys(Bs)) Bs[ds] === ss && delete Bs[ds]
          },
          listLanguages: function() {
            return Object.keys(fs)
          },
          getLanguage: Rs,
          registerAliases: Ss,
          autoDetection: bs,
          inherit: rj,
          addPlugin: function(ss) {
            ! function(ss) {
              ss["before:highlightBlock"] && !ss["before:highlightElement"] && (ss["before:highlightElement"] = ds => {
                ss["before:highlightBlock"](Object.assign({
                  block: ds.el
                }, ds))
              }), ss["after:highlightBlock"] && !ss["after:highlightElement"] && (ss["after:highlightElement"] = ds => {
                ss["after:highlightBlock"](Object.assign({
                  block: ds.el
                }, ds))
              })
            }(ss), Gs.push(ss)
          },
          removePlugin: function(ss) {
            const ds = Gs.indexOf(ss); - 1 !== ds && Gs.splice(ds, 1)
          }
        }), ss.debugMode = function() {
          Ys = !1
        }, ss.safeMode = function() {
          Ys = !0
        }, ss.versionString = "11.11.1", ss.regex = {
          concat: Ls,
          lookahead: Ns,
          either: Vs,
          optional: ws,
          anyNumberOfTimes: Ks
        };
        for (const xs in ls) "object" === typeof ls[xs] && ds(ls[xs]);
        return Object.assign(ss, ls), ss
      },
      Nj = qj({});
    Nj.newInstance = () => qj({}), ss.exports = Nj, Nj.HighlightJS = Nj, Nj.default = Nj
  },
  6514: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    const fs = xs(6521)
  },
  6530: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns
    });
    const fs = "[A-Za-z$_][0-9A-Za-z$_]*",
      Bs = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Gs = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ys = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Xs = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Es = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      qs = [].concat(rs, Ys, Xs);

    function Ns(ss) {
      const ds = ss.regex,
        xs = fs,
        Ns = "<>",
        Ks = "</>",
        ws = {
          WE: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, ds) => {
            const xs = ss[0].length + ss.index,
              fs = ss.input[xs];
            if ("<" === fs || "," === fs) return void ds.ignoreMatch();
            let Bs;
            ">" === fs && (((ss, ds) => {
              let {
                after: xs
              } = ds;
              const fs = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(fs, xs)
            })(ss, {
              after: xs
            }) || ds.ignoreMatch());
            const Gs = ss.input.substring(xs);
            ((Bs = Gs.match(/^\s*=/)) || (Bs = Gs.match(/^\s+extends\s+/)) && 0 === Bs.index) && ds.ignoreMatch()
          }
        },
        Ls = {
          $pattern: fs,
          keyword: Bs,
          literal: Gs,
          built_in: qs,
          "variable.language": Es
        },
        Vs = "[0-9](_?[0-9])*",
        Fs = `\\.(${Vs})`,
        is = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Os = {
          className: "number",
          variants: [{
            WE: `(\\b(${is})((${Fs})|\\.)?|(${Fs}))[eE][+-]?(${Vs})\\b`
          }, {
            WE: `\\b(${is})\\b((${Fs})\\b|\\.)?|(${Fs})\\b`
          }, {
            WE: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            WE: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            WE: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            WE: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            WE: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ps = {
          className: "subst",
          WE: "\\$\\{",
          end: "\\}",
          keywords: Ls,
          contains: []
        },
        us = {
          WE: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "xml"
          }
        },
        gs = {
          WE: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "css"
          }
        },
        es = {
          WE: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "graphql"
          }
        },
        Rs = {
          className: "string",
          WE: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, ps]
        },
        Ss = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              WE: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                WE: "@[A-Za-z]+"
              }, {
                className: "type",
                WE: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                WE: xs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                WE: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        bs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, us, gs, es, Rs, {
          match: /\$\d+/
        }, Os];
      ps.contains = bs.concat({
        WE: /\{/,
        end: /\}/,
        keywords: Ls,
        contains: ["self"].concat(bs)
      });
      const Ws = [].concat(Ss, ps.contains),
        cs = Ws.concat([{
          WE: /(\s*)\(/,
          end: /\)/,
          keywords: Ls,
          contains: ["self"].concat(Ws)
        }]),
        Hs = {
          className: "params",
          WE: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Ls,
          contains: cs
        },
        vs = {
          variants: [{
            match: [/class/, /\s+/, xs, /\s+/, /extends/, /\s+/, ds.concat(xs, "(", ds.concat(/\./, xs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, xs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Us = {
          relevance: 0,
          match: ds.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ys, ...Xs]
          }
        },
        Ts = {
          variants: [{
            match: [/function/, /\s+/, xs, /(?=\s*\()/]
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
      const ys = {
        match: ds.concat(/\b/, (Zs = [...rs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ds.concat("(?!", Zs.join("|"), ")")), xs, ds.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Zs;
      const Cs = {
          WE: ds.concat(/\./, ds.lookahead(ds.concat(xs, /(?![0-9A-Za-z$_(])/))),
          end: xs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        As = {
          match: [/get|set/, /\s+/, xs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            WE: /\(\)/
          }, Hs]
        },
        zs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        as = {
          match: [/const|var|let/, /\s+/, xs, /\s*/, /=\s*/, /(async\s*)?/, ds.lookahead(zs)],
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
        keywords: Ls,
        exports: {
          PARAMS_CONTAINS: cs,
          CLASS_REFERENCE: Us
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
          WE: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, us, gs, es, Rs, Ss, {
          match: /\$\d+/
        }, Os, Us, {
          scope: "attr",
          match: xs + ds.lookahead(":"),
          relevance: 0
        }, as, {
          WE: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ss, ss.REGEXP_MODE, {
            className: "function",
            WE: zs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                WE: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                WE: /\(\s*\)/,
                skip: !0
              }, {
                WE: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Ls,
                contains: cs
              }]
            }]
          }, {
            WE: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              WE: Ns,
              end: Ks
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              WE: ws.WE,
              "on:begin": ws.isTrulyOpeningTag,
              end: ws.end
            }],
            subLanguage: "xml",
            contains: [{
              WE: ws.WE,
              end: ws.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Ts, {
          beginKeywords: "while if switch catch for"
        }, {
          WE: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hs, ss.inherit(ss.TITLE_MODE, {
            WE: xs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Cs, {
          match: "\\$" + xs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hs]
        }, ys, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, vs, As, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6539: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ks
    });
    const fs = "[A-Za-z$_][0-9A-Za-z$_]*",
      Bs = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Gs = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ys = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Xs = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Es = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      qs = [].concat(rs, Ys, Xs);

    function Ns(ss) {
      const ds = ss.regex,
        xs = fs,
        Ns = "<>",
        Ks = "</>",
        ws = {
          WE: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, ds) => {
            const xs = ss[0].length + ss.index,
              fs = ss.input[xs];
            if ("<" === fs || "," === fs) return void ds.ignoreMatch();
            let Bs;
            ">" === fs && (((ss, ds) => {
              let {
                after: xs
              } = ds;
              const fs = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(fs, xs)
            })(ss, {
              after: xs
            }) || ds.ignoreMatch());
            const Gs = ss.input.substring(xs);
            ((Bs = Gs.match(/^\s*=/)) || (Bs = Gs.match(/^\s+extends\s+/)) && 0 === Bs.index) && ds.ignoreMatch()
          }
        },
        Ls = {
          $pattern: fs,
          keyword: Bs,
          literal: Gs,
          built_in: qs,
          "variable.language": Es
        },
        Vs = "[0-9](_?[0-9])*",
        Fs = `\\.(${Vs})`,
        is = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Os = {
          className: "number",
          variants: [{
            WE: `(\\b(${is})((${Fs})|\\.)?|(${Fs}))[eE][+-]?(${Vs})\\b`
          }, {
            WE: `\\b(${is})\\b((${Fs})\\b|\\.)?|(${Fs})\\b`
          }, {
            WE: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            WE: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            WE: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            WE: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            WE: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ps = {
          className: "subst",
          WE: "\\$\\{",
          end: "\\}",
          keywords: Ls,
          contains: []
        },
        us = {
          WE: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "xml"
          }
        },
        gs = {
          WE: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "css"
          }
        },
        es = {
          WE: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ps],
            subLanguage: "graphql"
          }
        },
        Rs = {
          className: "string",
          WE: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, ps]
        },
        Ss = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              WE: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                WE: "@[A-Za-z]+"
              }, {
                className: "type",
                WE: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                WE: xs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                WE: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        bs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, us, gs, es, Rs, {
          match: /\$\d+/
        }, Os];
      ps.contains = bs.concat({
        WE: /\{/,
        end: /\}/,
        keywords: Ls,
        contains: ["self"].concat(bs)
      });
      const Ws = [].concat(Ss, ps.contains),
        cs = Ws.concat([{
          WE: /(\s*)\(/,
          end: /\)/,
          keywords: Ls,
          contains: ["self"].concat(Ws)
        }]),
        Hs = {
          className: "params",
          WE: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Ls,
          contains: cs
        },
        vs = {
          variants: [{
            match: [/class/, /\s+/, xs, /\s+/, /extends/, /\s+/, ds.concat(xs, "(", ds.concat(/\./, xs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, xs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Us = {
          relevance: 0,
          match: ds.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ys, ...Xs]
          }
        },
        Ts = {
          variants: [{
            match: [/function/, /\s+/, xs, /(?=\s*\()/]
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
      const ys = {
        match: ds.concat(/\b/, (Zs = [...rs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ds.concat("(?!", Zs.join("|"), ")")), xs, ds.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Zs;
      const Cs = {
          WE: ds.concat(/\./, ds.lookahead(ds.concat(xs, /(?![0-9A-Za-z$_(])/))),
          end: xs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        As = {
          match: [/get|set/, /\s+/, xs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            WE: /\(\)/
          }, Hs]
        },
        zs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        as = {
          match: [/const|var|let/, /\s+/, xs, /\s*/, /=\s*/, /(async\s*)?/, ds.lookahead(zs)],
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
        keywords: Ls,
        exports: {
          PARAMS_CONTAINS: cs,
          CLASS_REFERENCE: Us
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
          WE: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, us, gs, es, Rs, Ss, {
          match: /\$\d+/
        }, Os, Us, {
          scope: "attr",
          match: xs + ds.lookahead(":"),
          relevance: 0
        }, as, {
          WE: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ss, ss.REGEXP_MODE, {
            className: "function",
            WE: zs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                WE: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                WE: /\(\s*\)/,
                skip: !0
              }, {
                WE: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Ls,
                contains: cs
              }]
            }]
          }, {
            WE: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              WE: Ns,
              end: Ks
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              WE: ws.WE,
              "on:begin": ws.isTrulyOpeningTag,
              end: ws.end
            }],
            subLanguage: "xml",
            contains: [{
              WE: ws.WE,
              end: ws.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Ts, {
          beginKeywords: "while if switch catch for"
        }, {
          WE: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hs, ss.inherit(ss.TITLE_MODE, {
            WE: xs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Cs, {
          match: "\\$" + xs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hs]
        }, ys, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, vs, As, {
          match: /\$[(.]/
        }]
      }
    }

    function Ks(ss) {
      const ds = ss.regex,
        xs = Ns(ss),
        Ys = fs,
        Xs = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        rs = {
          WE: [/namespace/, /\s+/, ss.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Ks = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Xs
          },
          contains: [xs.exports.CLASS_REFERENCE]
        },
        ws = {
          $pattern: fs,
          keyword: Bs.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Gs,
          built_in: qs.concat(Xs),
          "variable.language": Es
        },
        Ls = {
          className: "meta",
          WE: "@" + Ys
        },
        Vs = (ss, ds, xs) => {
          const fs = ss.contains.findIndex((ss => ss.label === ds));
          if (-1 === fs) throw new Error("can not find mode to replace");
          ss.contains.splice(fs, 1, xs)
        };
      Object.assign(xs.keywords, ws), xs.exports.PARAMS_CONTAINS.push(Ls);
      const Fs = xs.contains.find((ss => "attr" === ss.scope)),
        is = Object.assign({}, Fs, {
          match: ds.concat(Ys, ds.lookahead(/\s*\?:/))
        });
      xs.exports.PARAMS_CONTAINS.push([xs.exports.CLASS_REFERENCE, Fs, is]), xs.contains = xs.contains.concat([Ls, rs, Ks, is]), Vs(xs, "shebang", ss.SHEBANG()), Vs(xs, "use_strict", {
        className: "meta",
        relevance: 10,
        WE: /^\s*['"]use strict['"]/
      });
      return xs.contains.find((ss => "func.def" === ss.label)).relevance = 0, Object.assign(xs, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);