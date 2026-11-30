export const id = 96;
export const ids = [96];
export const modules = {
  5854: ss => {
    function Qs(ss) {
      return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
        throw new Error("map is read-only")
      } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((fs => {
        const Ts = ss[fs],
          ws = typeof Ts;
        "object" !== ws && "function" !== ws || Object.isFrozen(Ts) || Qs(Ts)
      })), ss
    }
    class fs {
      constructor(ss) {
        void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Ts(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function ws(ss) {
      const Qs = Object.create(null);
      for (const Ds in ss) Qs[Ds] = ss[Ds];
      for (var fs = arguments.length, Ts = new Array(fs > 1 ? fs - 1 : 0), ws = 1; ws < fs; ws++) Ts[ws - 1] = arguments[ws];
      return Ts.forEach((function(ss) {
        for (const fs in ss) Qs[fs] = ss[fs]
      })), Qs
    }
    const Ds = ss => !!ss.scope;
    class Ks {
      constructor(ss, Qs) {
        this.buffer = "", this.classPrefix = Qs.classPrefix, ss.walk(this)
      }
      addText(ss) {
        this.buffer += Ts(ss)
      }
      openNode(ss) {
        if (!Ds(ss)) return;
        const Qs = ((ss, Qs) => {
          let {
            prefix: fs
          } = Qs;
          if (ss.startsWith("language:")) return ss.replace("language:", "language-");
          if (ss.includes(".")) {
            const Qs = ss.split(".");
            return [`${fs}${Qs.shift()}`, ...Qs.map(((ss, Qs) => `${ss}${"_".repeat(Qs+1)}`))].join(" ")
          }
          return `${fs}${ss}`
        })(ss.scope, {
          prefix: this.classPrefix
        });
        this.span(Qs)
      }
      closeNode(ss) {
        Ds(ss) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ss) {
        this.buffer += `<span class="${ss}">`
      }
    }
    const ls = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qs = {
        children: []
      };
      return Object.assign(Qs, ss), Qs
    };
    class Fs {
      constructor() {
        this.zN = ls(), this.stack = [this.zN]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.zN
      }
      add(ss) {
        this.top.children.push(ss)
      }
      openNode(ss) {
        const Qs = ls({
          scope: ss
        });
        this.add(Qs), this.stack.push(Qs)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.zN, null, 4)
      }
      walk(ss) {
        return this.constructor._walk(ss, this.zN)
      }
      static _walk(ss, Qs) {
        return "string" === typeof Qs ? ss.addText(Qs) : Qs.children && (ss.openNode(Qs), Qs.children.forEach((Qs => this._walk(ss, Qs))), ss.closeNode(Qs)), ss
      }
      static _collapse(ss) {
        "string" !== typeof ss && ss.children && (ss.children.every((ss => "string" === typeof ss)) ? ss.children = [ss.children.join("")] : ss.children.forEach((ss => {
          Fs._collapse(ss)
        })))
      }
    }
    class vs extends Fs {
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
      __addSublanguage(ss, Qs) {
        const fs = ss.root;
        Qs && (fs.scope = `language:${Qs}`), this.add(fs)
      }
      toHTML() {
        return new Ks(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Us(ss) {
      return ss ? "string" === typeof ss ? ss : ss.source : null
    }

    function Hs(ss) {
      return Os("(?=", ss, ")")
    }

    function as(ss) {
      return Os("(?:", ss, ")*")
    }

    function Bs(ss) {
      return Os("(?:", ss, ")?")
    }

    function Os() {
      for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
      return Qs.map((ss => Us(ss))).join("")
    }

    function As() {
      for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
      const Ts = function(ss) {
        const Qs = ss[ss.length - 1];
        return "object" === typeof Qs && Qs.constructor === Object ? (ss.splice(ss.length - 1, 1), Qs) : {}
      }(Qs);
      return "(" + (Ts.capture ? "" : "?:") + Qs.map((ss => Us(ss))).join("|") + ")"
    }

    function Ms(ss) {
      return new RegExp(ss.toString() + "|").exec("").length - 1
    }
    const ys = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function es(ss, Qs) {
      let {
        joinWith: fs
      } = Qs, Ts = 0;
      return ss.map((ss => {
        Ts += 1;
        const Qs = Ts;
        let fs = Us(ss),
          ws = "";
        for (; fs.length > 0;) {
          const ss = ys.exec(fs);
          if (!ss) {
            ws += fs;
            break
          }
          ws += fs.substring(0, ss.index), fs = fs.substring(ss.index + ss[0].length), "\\" === ss[0][0] && ss[1] ? ws += "\\" + String(Number(ss[1]) + Qs) : (ws += ss[0], "(" === ss[0] && Ts++)
        }
        return ws
      })).map((ss => `(${ss})`)).join(fs)
    }
    const ns = "[a-zA-Z]\\w*",
      Ns = "[a-zA-Z_]\\w*",
      cs = "\\b\\d+(\\.\\d+)?",
      Gs = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Cs = "\\b(0b[01]+)",
      ks = {
        AH: "\\\\[\\s\\S]",
        relevance: 0
      },
      hs = {
        scope: "string",
        AH: "'",
        end: "'",
        illegal: "\\n",
        contains: [ks]
      },
      Zs = {
        scope: "string",
        AH: '"',
        end: '"',
        illegal: "\\n",
        contains: [ks]
      },
      Ls = function(ss, Qs) {
        const fs = ws({
          scope: "comment",
          AH: ss,
          end: Qs,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        fs.contains.push({
          scope: "doctag",
          AH: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Ts = As("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return fs.contains.push({
          AH: Os(/[ ]+/, "(", Ts, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), fs
      },
      ds = Ls("//", "$"),
      ts = Ls("/\\*", "\\*/"),
      rs = Ls("#", "$"),
      us = {
        scope: "number",
        AH: cs,
        relevance: 0
      },
      Is = {
        scope: "number",
        AH: Gs,
        relevance: 0
      },
      ps = {
        scope: "number",
        AH: Cs,
        relevance: 0
      },
      xs = {
        scope: "regexp",
        AH: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [ks, {
          AH: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [ks]
        }]
      },
      qs = {
        scope: "title",
        AH: ns,
        relevance: 0
      },
      ms = {
        scope: "title",
        AH: Ns,
        relevance: 0
      },
      is = {
        AH: "\\.\\s*" + Ns,
        relevance: 0
      };
    var Vs = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: hs,
      BACKSLASH_ESCAPE: ks,
      BINARY_NUMBER_MODE: ps,
      BINARY_NUMBER_RE: Cs,
      COMMENT: Ls,
      C_BLOCK_COMMENT_MODE: ts,
      C_LINE_COMMENT_MODE: ds,
      C_NUMBER_MODE: Is,
      C_NUMBER_RE: Gs,
      END_SAME_AS_BEGIN: function(ss) {
        return Object.assign(ss, {
          "on:begin": (ss, Qs) => {
            Qs.data._beginMatch = ss[1]
          },
          "on:end": (ss, Qs) => {
            Qs.data._beginMatch !== ss[1] && Qs.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: rs,
      IDENT_RE: ns,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: is,
      NUMBER_MODE: us,
      NUMBER_RE: cs,
      PHRASAL_WORDS_MODE: {
        AH: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Zs,
      REGEXP_MODE: xs,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Qs = /^#![ ]*\//;
        return ss.binary && (ss.AH = Os(Qs, /.*\b/, ss.binary, /\b.*/)), ws({
          scope: "meta",
          AH: Qs,
          end: /$/,
          relevance: 0,
          "on:begin": (ss, Qs) => {
            0 !== ss.index && Qs.ignoreMatch()
          }
        }, ss)
      },
      TITLE_MODE: qs,
      UNDERSCORE_IDENT_RE: Ns,
      UNDERSCORE_TITLE_MODE: ms
    });

    function Es(ss, Qs) {
      "." === ss.input[ss.index - 1] && Qs.ignoreMatch()
    }

    function zs(ss, Qs) {
      void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
    }

    function Ys(ss, Qs) {
      Qs && ss.beginKeywords && (ss.AH = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Es, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
    }

    function gs(ss, Qs) {
      Array.isArray(ss.illegal) && (ss.illegal = As(...ss.illegal))
    }

    function bs(ss, Qs) {
      if (ss.match) {
        if (ss.AH || ss.end) throw new Error("begin & end are not supported with match");
        ss.AH = ss.match, delete ss.match
      }
    }

    function Ws(ss, Qs) {
      void 0 === ss.relevance && (ss.relevance = 1)
    }
    const Xs = (ss, Qs) => {
        if (!ss.beforeMatch) return;
        if (ss.starts) throw new Error("beforeMatch cannot be used with starts");
        const fs = Object.assign({}, ss);
        Object.keys(ss).forEach((Qs => {
          delete ss[Qs]
        })), ss.keywords = fs.keywords, ss.AH = Os(fs.beforeMatch, Hs(fs.AH)), ss.starts = {
          relevance: 0,
          contains: [Object.assign(fs, {
            endsParent: !0
          })]
        }, ss.relevance = 0, delete fs.beforeMatch
      },
      Rs = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Ps(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Ts = Object.create(null);
      return "string" === typeof ss ? ws(fs, ss.split(" ")) : Array.isArray(ss) ? ws(fs, ss) : Object.keys(ss).forEach((function(fs) {
        Object.assign(Ts, Ps(ss[fs], Qs, fs))
      })), Ts;

      function ws(ss, fs) {
        Qs && (fs = fs.map((ss => ss.toLowerCase()))), fs.forEach((function(Qs) {
          const fs = Qs.split("|");
          Ts[fs[0]] = [ss, os(fs[0], fs[1])]
        }))
      }
    }

    function os(ss, Qs) {
      return Qs ? Number(Qs) : function(ss) {
        return Rs.includes(ss.toLowerCase())
      }(ss) ? 0 : 1
    }
    const Ss = {},
      sQ = ss => {
        console.error(ss)
      },
      QQ = function(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        console.log(`WARN: ${ss}`, ...fs)
      },
      fQ = (ss, Qs) => {
        Ss[`${ss}/${Qs}`] || (console.log(`Deprecated as of ${ss}. ${Qs}`), Ss[`${ss}/${Qs}`] = !0)
      },
      TQ = new Error;

    function wQ(ss, Qs, fs) {
      let {
        key: Ts
      } = fs, ws = 0;
      const Ds = ss[Ts],
        Ks = {},
        ls = {};
      for (let Fs = 1; Fs <= Qs.length; Fs++) ls[Fs + ws] = Ds[Fs], Ks[Fs + ws] = !0, ws += Ms(Qs[Fs - 1]);
      ss[Ts] = ls, ss[Ts]._emit = Ks, ss[Ts]._multi = !0
    }

    function DQ(ss) {
      ! function(ss) {
        ss.scope && "object" === typeof ss.scope && null !== ss.scope && (ss.beginScope = ss.scope, delete ss.scope)
      }(ss), "string" === typeof ss.beginScope && (ss.beginScope = {
          _wrap: ss.beginScope
        }), "string" === typeof ss.endScope && (ss.endScope = {
          _wrap: ss.endScope
        }),
        function(ss) {
          if (Array.isArray(ss.AH)) {
            if (ss.skip || ss.excludeBegin || ss.returnBegin) throw sQ("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), TQ;
            if ("object" !== typeof ss.beginScope || null === ss.beginScope) throw sQ("beginScope must be object"), TQ;
            wQ(ss, ss.AH, {
              key: "beginScope"
            }), ss.AH = es(ss.AH, {
              joinWith: ""
            })
          }
        }(ss),
        function(ss) {
          if (Array.isArray(ss.end)) {
            if (ss.skip || ss.excludeEnd || ss.returnEnd) throw sQ("skip, excludeEnd, returnEnd not compatible with endScope: {}"), TQ;
            if ("object" !== typeof ss.endScope || null === ss.endScope) throw sQ("endScope must be object"), TQ;
            wQ(ss, ss.end, {
              key: "endScope"
            }), ss.end = es(ss.end, {
              joinWith: ""
            })
          }
        }(ss)
    }

    function KQ(ss) {
      function Qs(Qs, fs) {
        return new RegExp(Us(Qs), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (fs ? "g" : ""))
      }
      class fs {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ss, Qs) {
          Qs.position = this.position++, this.matchIndexes[this.matchAt] = Qs, this.regexes.push([Qs, ss]), this.matchAt += Ms(ss) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ss = this.regexes.map((ss => ss[1]));
          this.matcherRe = Qs(es(ss, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ss) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Qs = this.matcherRe.exec(ss);
          if (!Qs) return null;
          const fs = Qs.findIndex(((ss, Qs) => Qs > 0 && void 0 !== ss)),
            Ts = this.matchIndexes[fs];
          return Qs.splice(0, fs), Object.assign(Qs, Ts)
        }
      }
      class Ts {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ss) {
          if (this.multiRegexes[ss]) return this.multiRegexes[ss];
          const Qs = new fs;
          return this.rules.slice(ss).forEach((ss => {
            let [fs, Ts] = ss;
            return Qs.addRule(fs, Ts)
          })), Qs.compile(), this.multiRegexes[ss] = Qs, Qs
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ss, Qs) {
          this.rules.push([ss, Qs]), "AH" === Qs.type && this.count++
        }
        exec(ss) {
          const Qs = this.getMatcher(this.regexIndex);
          Qs.lastIndex = this.lastIndex;
          let fs = Qs.exec(ss);
          if (this.resumingScanAtSamePosition())
            if (fs && fs.index === this.lastIndex);
            else {
              const Qs = this.getMatcher(0);
              Qs.lastIndex = this.lastIndex + 1, fs = Qs.exec(ss)
            } return fs && (this.regexIndex += fs.position + 1, this.regexIndex === this.count && this.considerAll()), fs
        }
      }
      if (ss.compilerExtensions || (ss.compilerExtensions = []), ss.contains && ss.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ss.classNameAliases = ws(ss.classNameAliases || {}),
        function fs(Ds, Ks) {
          const ls = Ds;
          if (Ds.isCompiled) return ls;
          [zs, bs, DQ, Xs].forEach((ss => ss(Ds, Ks))), ss.compilerExtensions.forEach((ss => ss(Ds, Ks))), Ds.__beforeBegin = null, [Ys, gs, Ws].forEach((ss => ss(Ds, Ks))), Ds.isCompiled = !0;
          let Fs = null;
          return "object" === typeof Ds.keywords && Ds.keywords.$pattern && (Ds.keywords = Object.assign({}, Ds.keywords), Fs = Ds.keywords.$pattern, delete Ds.keywords.$pattern), Fs = Fs || /\w+/, Ds.keywords && (Ds.keywords = Ps(Ds.keywords, ss.case_insensitive)), ls.keywordPatternRe = Qs(Fs, !0), Ks && (Ds.AH || (Ds.AH = /\B|\b/), ls.beginRe = Qs(ls.AH), Ds.end || Ds.endsWithParent || (Ds.end = /\B|\b/), Ds.end && (ls.endRe = Qs(ls.end)), ls.terminatorEnd = Us(ls.end) || "", Ds.endsWithParent && Ks.terminatorEnd && (ls.terminatorEnd += (Ds.end ? "|" : "") + Ks.terminatorEnd)), Ds.illegal && (ls.illegalRe = Qs(Ds.illegal)), Ds.contains || (Ds.contains = []), Ds.contains = [].concat(...Ds.contains.map((function(ss) {
            return function(ss) {
              ss.variants && !ss.cachedVariants && (ss.cachedVariants = ss.variants.map((function(Qs) {
                return ws(ss, {
                  variants: null
                }, Qs)
              })));
              if (ss.cachedVariants) return ss.cachedVariants;
              if (lQ(ss)) return ws(ss, {
                starts: ss.starts ? ws(ss.starts) : null
              });
              if (Object.isFrozen(ss)) return ws(ss);
              return ss
            }("self" === ss ? Ds : ss)
          }))), Ds.contains.forEach((function(ss) {
            fs(ss, ls)
          })), Ds.starts && fs(Ds.starts, Ks), ls.matcher = function(ss) {
            const Qs = new Ts;
            return ss.contains.forEach((ss => Qs.addRule(ss.AH, {
              rule: ss,
              type: "AH"
            }))), ss.terminatorEnd && Qs.addRule(ss.terminatorEnd, {
              type: "end"
            }), ss.illegal && Qs.addRule(ss.illegal, {
              type: "illegal"
            }), Qs
          }(ls), ls
        }(ss)
    }

    function lQ(ss) {
      return !!ss && (ss.endsWithParent || lQ(ss.starts))
    }
    class FQ extends Error {
      constructor(ss, Qs) {
        super(ss), this.name = "HTMLInjectionError", this.html = Qs
      }
    }
    const vQ = Ts,
      UQ = ws,
      HQ = Symbol("nomatch"),
      aQ = function(ss) {
        const Ts = Object.create(null),
          ws = Object.create(null),
          Ds = [];
        let Ks = !0;
        const ls = "Could not find the language '{}', did you forget to load/include a language module?",
          Fs = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Us = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: vs
        };

        function Ms(ss) {
          return Us.noHighlightRe.test(ss)
        }

        function ys(ss, Qs, fs) {
          let Ts = "",
            ws = "";
          "object" === typeof Qs ? (Ts = ss, fs = Qs.ignoreIllegals, ws = Qs.language) : (fQ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), fQ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), ws = ss, Ts = Qs), void 0 === fs && (fs = !0);
          const Ds = {
            code: Ts,
            language: ws
          };
          Zs("before:highlight", Ds);
          const Ks = Ds.result ? Ds.result : es(Ds.language, Ds.code, fs);
          return Ks.code = Ds.code, Zs("after:highlight", Ks), Ks
        }

        function es(ss, Qs, ws, Ds) {
          const Fs = Object.create(null);

          function vs() {
            if (!Zs.keywords) return void ds.addText(ts);
            let ss = 0;
            Zs.keywordPatternRe.lastIndex = 0;
            let Qs = Zs.keywordPatternRe.exec(ts),
              fs = "";
            for (; Qs;) {
              fs += ts.substring(ss, Qs.index);
              const ws = Gs.case_insensitive ? Qs[0].toLowerCase() : Qs[0],
                Ds = (Ts = ws, Zs.keywords[Ts]);
              if (Ds) {
                const [ss, Ts] = Ds;
                if (ds.addText(fs), fs = "", Fs[ws] = (Fs[ws] || 0) + 1, Fs[ws] <= 7 && (rs += Ts), ss.startsWith("_")) fs += Qs[0];
                else {
                  const fs = Gs.classNameAliases[ss] || ss;
                  as(Qs[0], fs)
                }
              } else fs += Qs[0];
              ss = Zs.keywordPatternRe.lastIndex, Qs = Zs.keywordPatternRe.exec(ts)
            }
            var Ts;
            fs += ts.substring(ss), ds.addText(fs)
          }

          function Hs() {
            null != Zs.subLanguage ? function() {
              if ("" === ts) return;
              let ss = null;
              if ("string" === typeof Zs.subLanguage) {
                if (!Ts[Zs.subLanguage]) return void ds.addText(ts);
                ss = es(Zs.subLanguage, ts, !0, Ls[Zs.subLanguage]), Ls[Zs.subLanguage] = ss._top
              } else ss = ns(ts, Zs.subLanguage.length ? Zs.subLanguage : null);
              Zs.relevance > 0 && (rs += ss.relevance), ds.__addSublanguage(ss._emitter, ss.language)
            }() : vs(), ts = ""
          }

          function as(ss, Qs) {
            "" !== ss && (ds.startScope(Qs), ds.addText(ss), ds.endScope())
          }

          function Bs(ss, Qs) {
            let fs = 1;
            const Ts = Qs.length - 1;
            for (; fs <= Ts;) {
              if (!ss._emit[fs]) {
                fs++;
                continue
              }
              const Ts = Gs.classNameAliases[ss[fs]] || ss[fs],
                ws = Qs[fs];
              Ts ? as(ws, Ts) : (ts = ws, vs(), ts = ""), fs++
            }
          }

          function Os(ss, Qs) {
            return ss.scope && "string" === typeof ss.scope && ds.openNode(Gs.classNameAliases[ss.scope] || ss.scope), ss.beginScope && (ss.beginScope._wrap ? (as(ts, Gs.classNameAliases[ss.beginScope._wrap] || ss.beginScope._wrap), ts = "") : ss.beginScope._multi && (Bs(ss.beginScope, Qs), ts = "")), Zs = Object.create(ss, {
              parent: {
                value: Zs
              }
            }), Zs
          }

          function As(ss, Qs, Ts) {
            let ws = function(ss, Qs) {
              const fs = ss && ss.exec(Qs);
              return fs && 0 === fs.index
            }(ss.endRe, Ts);
            if (ws) {
              if (ss["on:end"]) {
                const Ts = new fs(ss);
                ss["on:end"](Qs, Ts), Ts.isMatchIgnored && (ws = !1)
              }
              if (ws) {
                for (; ss.endsParent && ss.parent;) ss = ss.parent;
                return ss
              }
            }
            if (ss.endsWithParent) return As(ss.parent, Qs, Ts)
          }

          function Ms(ss) {
            return 0 === Zs.matcher.regexIndex ? (ts += ss[0], 1) : (ps = !0, 0)
          }

          function ys(ss) {
            const fs = ss[0],
              Ts = Qs.substring(ss.index),
              ws = As(Zs, ss, Ts);
            if (!ws) return HQ;
            const Ds = Zs;
            Zs.endScope && Zs.endScope._wrap ? (Hs(), as(fs, Zs.endScope._wrap)) : Zs.endScope && Zs.endScope._multi ? (Hs(), Bs(Zs.endScope, ss)) : Ds.skip ? ts += fs : (Ds.returnEnd || Ds.excludeEnd || (ts += fs), Hs(), Ds.excludeEnd && (ts = fs));
            do {
              Zs.scope && ds.closeNode(), Zs.skip || Zs.subLanguage || (rs += Zs.relevance), Zs = Zs.parent
            } while (Zs !== ws.parent);
            return ws.starts && Os(ws.starts, ss), Ds.returnEnd ? 0 : fs.length
          }
          let Ns = {};

          function cs(Ts, Ds) {
            const ls = Ds && Ds[0];
            if (ts += Ts, null == ls) return Hs(), 0;
            if ("AH" === Ns.type && "end" === Ds.type && Ns.index === Ds.index && "" === ls) {
              if (ts += Qs.slice(Ds.index, Ds.index + 1), !Ks) {
                const Qs = new Error(`0 width match regex (${ss})`);
                throw Qs.languageName = ss, Qs.badRule = Ns.rule, Qs
              }
              return 1
            }
            if (Ns = Ds, "AH" === Ds.type) return function(ss) {
              const Qs = ss[0],
                Ts = ss.rule,
                ws = new fs(Ts),
                Ds = [Ts.__beforeBegin, Ts["on:begin"]];
              for (const fs of Ds)
                if (fs && (fs(ss, ws), ws.isMatchIgnored)) return Ms(Qs);
              return Ts.skip ? ts += Qs : (Ts.excludeBegin && (ts += Qs), Hs(), Ts.returnBegin || Ts.excludeBegin || (ts = Qs)), Os(Ts, ss), Ts.returnBegin ? 0 : Qs.length
            }(Ds);
            if ("illegal" === Ds.type && !ws) {
              const ss = new Error('Illegal lexeme "' + ls + '" for mode "' + (Zs.scope || "<unnamed>") + '"');
              throw ss.mode = Zs, ss
            }
            if ("end" === Ds.type) {
              const ss = ys(Ds);
              if (ss !== HQ) return ss
            }
            if ("illegal" === Ds.type && "" === ls) return ts += "\n", 1;
            if (Is > 1e5 && Is > 3 * Ds.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return ts += ls, ls.length
          }
          const Gs = Cs(ss);
          if (!Gs) throw sQ(ls.replace("{}", ss)), new Error('Unknown language: "' + ss + '"');
          const ks = KQ(Gs);
          let hs = "",
            Zs = Ds || ks;
          const Ls = {},
            ds = new Us.__emitter(Us);
          ! function() {
            const ss = [];
            for (let Qs = Zs; Qs !== Gs; Qs = Qs.parent) Qs.scope && ss.unshift(Qs.scope);
            ss.forEach((ss => ds.openNode(ss)))
          }();
          let ts = "",
            rs = 0,
            us = 0,
            Is = 0,
            ps = !1;
          try {
            if (Gs.__emitTokens) Gs.__emitTokens(Qs, ds);
            else {
              for (Zs.matcher.considerAll();;) {
                Is++, ps ? ps = !1 : Zs.matcher.considerAll(), Zs.matcher.lastIndex = us;
                const ss = Zs.matcher.exec(Qs);
                if (!ss) break;
                const fs = cs(Qs.substring(us, ss.index), ss);
                us = ss.index + fs
              }
              cs(Qs.substring(us))
            }
            return ds.finalize(), hs = ds.toHTML(), {
              language: ss,
              value: hs,
              relevance: rs,
              illegal: !1,
              _emitter: ds,
              _top: Zs
            }
          } catch (xs) {
            if (xs.message && xs.message.includes("Illegal")) return {
              language: ss,
              value: vQ(Qs),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: xs.message,
                index: us,
                context: Qs.slice(us - 100, us + 100),
                mode: xs.mode,
                resultSoFar: hs
              },
              _emitter: ds
            };
            if (Ks) return {
              language: ss,
              value: vQ(Qs),
              illegal: !1,
              relevance: 0,
              errorRaised: xs,
              _emitter: ds,
              _top: Zs
            };
            throw xs
          }
        }

        function ns(ss, Qs) {
          Qs = Qs || Us.languages || Object.keys(Ts);
          const fs = function(ss) {
              const Qs = {
                value: vQ(ss),
                illegal: !1,
                relevance: 0,
                _top: Fs,
                _emitter: new Us.__emitter(Us)
              };
              return Qs._emitter.addText(ss), Qs
            }(ss),
            ws = Qs.filter(Cs).filter(hs).map((Qs => es(Qs, ss, !1)));
          ws.unshift(fs);
          const Ds = ws.sort(((ss, Qs) => {
              if (ss.relevance !== Qs.relevance) return Qs.relevance - ss.relevance;
              if (ss.language && Qs.language) {
                if (Cs(ss.language).supersetOf === Qs.language) return 1;
                if (Cs(Qs.language).supersetOf === ss.language) return -1
              }
              return 0
            })),
            [Ks, ls] = Ds,
            vs = Ks;
          return vs.secondBest = ls, vs
        }

        function Ns(ss) {
          let Qs = null;
          const fs = function(ss) {
            let Qs = ss.className + " ";
            Qs += ss.parentNode ? ss.parentNode.className : "";
            const fs = Us.languageDetectRe.exec(Qs);
            if (fs) {
              const Qs = Cs(fs[1]);
              return Qs || (QQ(ls.replace("{}", fs[1])), QQ("Falling back to no-highlight mode for this block.", ss)), Qs ? fs[1] : "no-highlight"
            }
            return Qs.split(/\s+/).find((ss => Ms(ss) || Cs(ss)))
          }(ss);
          if (Ms(fs)) return;
          if (Zs("before:highlightElement", {
              el: ss,
              language: fs
            }), ss.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ss);
          if (ss.children.length > 0 && (Us.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ss)), Us.throwUnescapedHTML)) {
            throw new FQ("One of your code blocks includes unescaped HTML.", ss.innerHTML)
          }
          Qs = ss;
          const Ts = Qs.textContent,
            Ds = fs ? ys(Ts, {
              language: fs,
              ignoreIllegals: !0
            }) : ns(Ts);
          ss.innerHTML = Ds.value, ss.dataset.highlighted = "yes",
            function(ss, Qs, fs) {
              const Ts = Qs && ws[Qs] || fs;
              ss.classList.add("hljs"), ss.classList.add(`language-${Ts}`)
            }(ss, fs, Ds.language), ss.result = {
              language: Ds.language,
              re: Ds.relevance,
              relevance: Ds.relevance
            }, Ds.secondBest && (ss.secondBest = {
              language: Ds.secondBest.language,
              relevance: Ds.secondBest.relevance
            }), Zs("after:highlightElement", {
              el: ss,
              result: Ds,
              text: Ts
            })
        }
        let cs = !1;

        function Gs() {
          if ("loading" === document.readyState) return cs || window.addEventListener("DOMContentLoaded", (function() {
            Gs()
          }), !1), void(cs = !0);
          document.querySelectorAll(Us.cssSelector).forEach(Ns)
        }

        function Cs(ss) {
          return ss = (ss || "").toLowerCase(), Ts[ss] || Ts[ws[ss]]
        }

        function ks(ss, Qs) {
          let {
            languageName: fs
          } = Qs;
          "string" === typeof ss && (ss = [ss]), ss.forEach((ss => {
            ws[ss.toLowerCase()] = fs
          }))
        }

        function hs(ss) {
          const Qs = Cs(ss);
          return Qs && !Qs.disableAutodetect
        }

        function Zs(ss, Qs) {
          const fs = ss;
          Ds.forEach((function(ss) {
            ss[fs] && ss[fs](Qs)
          }))
        }
        Object.assign(ss, {
          highlight: ys,
          highlightAuto: ns,
          highlightAll: Gs,
          highlightElement: Ns,
          highlightBlock: function(ss) {
            return fQ("10.7.0", "highlightBlock will be removed entirely in v12.0"), fQ("10.7.0", "Please use highlightElement now."), Ns(ss)
          },
          configure: function(ss) {
            Us = UQ(Us, ss)
          },
          initHighlighting: () => {
            Gs(), fQ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Gs(), fQ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Qs, fs) {
            let ws = null;
            try {
              ws = fs(ss)
            } catch (Ds) {
              if (sQ("Language definition for '{}' could not be registered.".replace("{}", Qs)), !Ks) throw Ds;
              sQ(Ds), ws = Fs
            }
            ws.name || (ws.name = Qs), Ts[Qs] = ws, ws.rawDefinition = fs.bind(null, ss), ws.aliases && ks(ws.aliases, {
              languageName: Qs
            })
          },
          unregisterLanguage: function(ss) {
            delete Ts[ss];
            for (const Qs of Object.keys(ws)) ws[Qs] === ss && delete ws[Qs]
          },
          listLanguages: function() {
            return Object.keys(Ts)
          },
          getLanguage: Cs,
          registerAliases: ks,
          autoDetection: hs,
          inherit: UQ,
          addPlugin: function(ss) {
            ! function(ss) {
              ss["before:highlightBlock"] && !ss["before:highlightElement"] && (ss["before:highlightElement"] = Qs => {
                ss["before:highlightBlock"](Object.assign({
                  block: Qs.el
                }, Qs))
              }), ss["after:highlightBlock"] && !ss["after:highlightElement"] && (ss["after:highlightElement"] = Qs => {
                ss["after:highlightBlock"](Object.assign({
                  block: Qs.el
                }, Qs))
              })
            }(ss), Ds.push(ss)
          },
          removePlugin: function(ss) {
            const Qs = Ds.indexOf(ss); - 1 !== Qs && Ds.splice(Qs, 1)
          }
        }), ss.debugMode = function() {
          Ks = !1
        }, ss.safeMode = function() {
          Ks = !0
        }, ss.versionString = "11.11.1", ss.regex = {
          concat: Os,
          lookahead: Hs,
          either: As,
          optional: Bs,
          anyNumberOfTimes: as
        };
        for (const fs in Vs) "object" === typeof Vs[fs] && Qs(Vs[fs]);
        return Object.assign(ss, Vs), ss
      },
      BQ = aQ({});
    BQ.newInstance = () => aQ({}), ss.exports = BQ, BQ.HighlightJS = BQ, BQ.default = BQ
  },
  5845: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = fs(5854)
  },
  5859: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Hs
    });
    const Ts = "[A-Za-z$_][0-9A-Za-z$_]*",
      ws = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ds = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ks = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ls = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Fs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      vs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Us = [].concat(Fs, Ks, ls);

    function Hs(ss) {
      const Qs = ss.regex,
        fs = Ts,
        Hs = "<>",
        as = "</>",
        Bs = {
          AH: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Qs) => {
            const fs = ss[0].length + ss.index,
              Ts = ss.input[fs];
            if ("<" === Ts || "," === Ts) return void Qs.ignoreMatch();
            let ws;
            ">" === Ts && (((ss, Qs) => {
              let {
                after: fs
              } = Qs;
              const Ts = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(Ts, fs)
            })(ss, {
              after: fs
            }) || Qs.ignoreMatch());
            const Ds = ss.input.substring(fs);
            ((ws = Ds.match(/^\s*=/)) || (ws = Ds.match(/^\s+extends\s+/)) && 0 === ws.index) && Qs.ignoreMatch()
          }
        },
        Os = {
          $pattern: Ts,
          keyword: ws,
          literal: Ds,
          built_in: Us,
          "variable.language": vs
        },
        As = "[0-9](_?[0-9])*",
        Ms = `\\.(${As})`,
        ys = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        es = {
          className: "number",
          variants: [{
            AH: `(\\b(${ys})((${Ms})|\\.)?|(${Ms}))[eE][+-]?(${As})\\b`
          }, {
            AH: `\\b(${ys})\\b((${Ms})\\b|\\.)?|(${Ms})\\b`
          }, {
            AH: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            AH: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            AH: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            AH: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            AH: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ns = {
          className: "subst",
          AH: "\\$\\{",
          end: "\\}",
          keywords: Os,
          contains: []
        },
        Ns = {
          AH: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "xml"
          }
        },
        cs = {
          AH: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "css"
          }
        },
        Gs = {
          AH: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "graphql"
          }
        },
        Cs = {
          className: "string",
          AH: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, ns]
        },
        ks = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              AH: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                AH: "@[A-Za-z]+"
              }, {
                className: "type",
                AH: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                AH: fs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                AH: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        hs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Ns, cs, Gs, Cs, {
          match: /\$\d+/
        }, es];
      ns.contains = hs.concat({
        AH: /\{/,
        end: /\}/,
        keywords: Os,
        contains: ["self"].concat(hs)
      });
      const Zs = [].concat(ks, ns.contains),
        Ls = Zs.concat([{
          AH: /(\s*)\(/,
          end: /\)/,
          keywords: Os,
          contains: ["self"].concat(Zs)
        }]),
        ds = {
          className: "params",
          AH: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Os,
          contains: Ls
        },
        ts = {
          variants: [{
            match: [/class/, /\s+/, fs, /\s+/, /extends/, /\s+/, Qs.concat(fs, "(", Qs.concat(/\./, fs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, fs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        rs = {
          relevance: 0,
          match: Qs.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ks, ...ls]
          }
        },
        us = {
          variants: [{
            match: [/function/, /\s+/, fs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ds],
          illegal: /%/
        };
      const Is = {
        match: Qs.concat(/\b/, (ps = [...Fs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Qs.concat("(?!", ps.join("|"), ")")), fs, Qs.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var ps;
      const xs = {
          AH: Qs.concat(/\./, Qs.lookahead(Qs.concat(fs, /(?![0-9A-Za-z$_(])/))),
          end: fs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        qs = {
          match: [/get|set/, /\s+/, fs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            AH: /\(\)/
          }, ds]
        },
        ms = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        is = {
          match: [/const|var|let/, /\s+/, fs, /\s*/, /=\s*/, /(async\s*)?/, Qs.lookahead(ms)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ds]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Os,
        exports: {
          PARAMS_CONTAINS: Ls,
          CLASS_REFERENCE: rs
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
          AH: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Ns, cs, Gs, Cs, ks, {
          match: /\$\d+/
        }, es, rs, {
          scope: "attr",
          match: fs + Qs.lookahead(":"),
          relevance: 0
        }, is, {
          AH: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ks, ss.REGEXP_MODE, {
            className: "function",
            AH: ms,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                AH: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                AH: /\(\s*\)/,
                skip: !0
              }, {
                AH: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Os,
                contains: Ls
              }]
            }]
          }, {
            AH: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              AH: Hs,
              end: as
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              AH: Bs.AH,
              "on:begin": Bs.isTrulyOpeningTag,
              end: Bs.end
            }],
            subLanguage: "xml",
            contains: [{
              AH: Bs.AH,
              end: Bs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, us, {
          beginKeywords: "while if switch catch for"
        }, {
          AH: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ds, ss.inherit(ss.TITLE_MODE, {
            AH: fs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, xs, {
          match: "\\$" + fs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ds]
        }, Is, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ts, qs, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5863: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => as
    });
    const Ts = "[A-Za-z$_][0-9A-Za-z$_]*",
      ws = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ds = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ks = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ls = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Fs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      vs = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Us = [].concat(Fs, Ks, ls);

    function Hs(ss) {
      const Qs = ss.regex,
        fs = Ts,
        Hs = "<>",
        as = "</>",
        Bs = {
          AH: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, Qs) => {
            const fs = ss[0].length + ss.index,
              Ts = ss.input[fs];
            if ("<" === Ts || "," === Ts) return void Qs.ignoreMatch();
            let ws;
            ">" === Ts && (((ss, Qs) => {
              let {
                after: fs
              } = Qs;
              const Ts = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(Ts, fs)
            })(ss, {
              after: fs
            }) || Qs.ignoreMatch());
            const Ds = ss.input.substring(fs);
            ((ws = Ds.match(/^\s*=/)) || (ws = Ds.match(/^\s+extends\s+/)) && 0 === ws.index) && Qs.ignoreMatch()
          }
        },
        Os = {
          $pattern: Ts,
          keyword: ws,
          literal: Ds,
          built_in: Us,
          "variable.language": vs
        },
        As = "[0-9](_?[0-9])*",
        Ms = `\\.(${As})`,
        ys = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        es = {
          className: "number",
          variants: [{
            AH: `(\\b(${ys})((${Ms})|\\.)?|(${Ms}))[eE][+-]?(${As})\\b`
          }, {
            AH: `\\b(${ys})\\b((${Ms})\\b|\\.)?|(${Ms})\\b`
          }, {
            AH: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            AH: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            AH: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            AH: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            AH: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ns = {
          className: "subst",
          AH: "\\$\\{",
          end: "\\}",
          keywords: Os,
          contains: []
        },
        Ns = {
          AH: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "xml"
          }
        },
        cs = {
          AH: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "css"
          }
        },
        Gs = {
          AH: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, ns],
            subLanguage: "graphql"
          }
        },
        Cs = {
          className: "string",
          AH: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, ns]
        },
        ks = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              AH: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                AH: "@[A-Za-z]+"
              }, {
                className: "type",
                AH: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                AH: fs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                AH: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        hs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Ns, cs, Gs, Cs, {
          match: /\$\d+/
        }, es];
      ns.contains = hs.concat({
        AH: /\{/,
        end: /\}/,
        keywords: Os,
        contains: ["self"].concat(hs)
      });
      const Zs = [].concat(ks, ns.contains),
        Ls = Zs.concat([{
          AH: /(\s*)\(/,
          end: /\)/,
          keywords: Os,
          contains: ["self"].concat(Zs)
        }]),
        ds = {
          className: "params",
          AH: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Os,
          contains: Ls
        },
        ts = {
          variants: [{
            match: [/class/, /\s+/, fs, /\s+/, /extends/, /\s+/, Qs.concat(fs, "(", Qs.concat(/\./, fs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, fs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        rs = {
          relevance: 0,
          match: Qs.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ks, ...ls]
          }
        },
        us = {
          variants: [{
            match: [/function/, /\s+/, fs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ds],
          illegal: /%/
        };
      const Is = {
        match: Qs.concat(/\b/, (ps = [...Fs, "super", "import"].map((ss => `${ss}\\s*\\(`)), Qs.concat("(?!", ps.join("|"), ")")), fs, Qs.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var ps;
      const xs = {
          AH: Qs.concat(/\./, Qs.lookahead(Qs.concat(fs, /(?![0-9A-Za-z$_(])/))),
          end: fs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        qs = {
          match: [/get|set/, /\s+/, fs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            AH: /\(\)/
          }, ds]
        },
        ms = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        is = {
          match: [/const|var|let/, /\s+/, fs, /\s*/, /=\s*/, /(async\s*)?/, Qs.lookahead(ms)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ds]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Os,
        exports: {
          PARAMS_CONTAINS: Ls,
          CLASS_REFERENCE: rs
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
          AH: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, Ns, cs, Gs, Cs, ks, {
          match: /\$\d+/
        }, es, rs, {
          scope: "attr",
          match: fs + Qs.lookahead(":"),
          relevance: 0
        }, is, {
          AH: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ks, ss.REGEXP_MODE, {
            className: "function",
            AH: ms,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                AH: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                AH: /\(\s*\)/,
                skip: !0
              }, {
                AH: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Os,
                contains: Ls
              }]
            }]
          }, {
            AH: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              AH: Hs,
              end: as
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              AH: Bs.AH,
              "on:begin": Bs.isTrulyOpeningTag,
              end: Bs.end
            }],
            subLanguage: "xml",
            contains: [{
              AH: Bs.AH,
              end: Bs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, us, {
          beginKeywords: "while if switch catch for"
        }, {
          AH: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ds, ss.inherit(ss.TITLE_MODE, {
            AH: fs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, xs, {
          match: "\\$" + fs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ds]
        }, Is, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ts, qs, {
          match: /\$[(.]/
        }]
      }
    }

    function as(ss) {
      const Qs = ss.regex,
        fs = Hs(ss),
        Ks = Ts,
        ls = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Fs = {
          AH: [/namespace/, /\s+/, ss.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        as = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: ls
          },
          contains: [fs.exports.CLASS_REFERENCE]
        },
        Bs = {
          $pattern: Ts,
          keyword: ws.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Ds,
          built_in: Us.concat(ls),
          "variable.language": vs
        },
        Os = {
          className: "meta",
          AH: "@" + Ks
        },
        As = (ss, Qs, fs) => {
          const Ts = ss.contains.findIndex((ss => ss.label === Qs));
          if (-1 === Ts) throw new Error("can not find mode to replace");
          ss.contains.splice(Ts, 1, fs)
        };
      Object.assign(fs.keywords, Bs), fs.exports.PARAMS_CONTAINS.push(Os);
      const Ms = fs.contains.find((ss => "attr" === ss.scope)),
        ys = Object.assign({}, Ms, {
          match: Qs.concat(Ks, Qs.lookahead(/\s*\?:/))
        });
      fs.exports.PARAMS_CONTAINS.push([fs.exports.CLASS_REFERENCE, Ms, ys]), fs.contains = fs.contains.concat([Os, Fs, as, ys]), As(fs, "shebang", ss.SHEBANG()), As(fs, "use_strict", {
        className: "meta",
        relevance: 10,
        AH: /^\s*['"]use strict['"]/
      });
      return fs.contains.find((ss => "func.def" === ss.label)).relevance = 0, Object.assign(fs, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), fs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);