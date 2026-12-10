export const id = 108;
export const ids = [108];
export const modules = {
  6995: ss => {
    function ws(ss) {
      return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
        throw new Error("map is read-only")
      } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((Gs => {
        const us = ss[Gs],
          ns = typeof us;
        "object" !== ns && "function" !== ns || Object.isFrozen(us) || ws(us)
      })), ss
    }
    class Gs {
      constructor(ss) {
        void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function us(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function ns(ss) {
      const ws = Object.create(null);
      for (const cs in ss) ws[cs] = ss[cs];
      for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
      return us.forEach((function(ss) {
        for (const Gs in ss) ws[Gs] = ss[Gs]
      })), ws
    }
    const cs = ss => !!ss.scope;
    class Es {
      constructor(ss, ws) {
        this.buffer = "", this.classPrefix = ws.classPrefix, ss.walk(this)
      }
      addText(ss) {
        this.buffer += us(ss)
      }
      openNode(ss) {
        if (!cs(ss)) return;
        const ws = ((ss, ws) => {
          let {
            prefix: Gs
          } = ws;
          if (ss.startsWith("language:")) return ss.replace("language:", "language-");
          if (ss.includes(".")) {
            const ws = ss.split(".");
            return [`${Gs}${ws.shift()}`, ...ws.map(((ss, ws) => `${ss}${"_".repeat(ws+1)}`))].join(" ")
          }
          return `${Gs}${ss}`
        })(ss.scope, {
          prefix: this.classPrefix
        });
        this.span(ws)
      }
      closeNode(ss) {
        cs(ss) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ss) {
        this.buffer += `<span class="${ss}">`
      }
    }
    const Ks = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ws = {
        children: []
      };
      return Object.assign(ws, ss), ws
    };
    class bs {
      constructor() {
        this.rC = Ks(), this.stack = [this.rC]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rC
      }
      add(ss) {
        this.top.children.push(ss)
      }
      openNode(ss) {
        const ws = Ks({
          scope: ss
        });
        this.add(ws), this.stack.push(ws)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.rC, null, 4)
      }
      walk(ss) {
        return this.constructor._walk(ss, this.rC)
      }
      static _walk(ss, ws) {
        return "string" === typeof ws ? ss.addText(ws) : ws.children && (ss.openNode(ws), ws.children.forEach((ws => this._walk(ss, ws))), ss.closeNode(ws)), ss
      }
      static _collapse(ss) {
        "string" !== typeof ss && ss.children && (ss.children.every((ss => "string" === typeof ss)) ? ss.children = [ss.children.join("")] : ss.children.forEach((ss => {
          bs._collapse(ss)
        })))
      }
    }
    class os extends bs {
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
      __addSublanguage(ss, ws) {
        const Gs = ss.root;
        ws && (Gs.scope = `language:${ws}`), this.add(Gs)
      }
      toHTML() {
        return new Es(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Zs(ss) {
      return ss ? "string" === typeof ss ? ss : ss.source : null
    }

    function Us(ss) {
      return qs("(?=", ss, ")")
    }

    function Ps(ss) {
      return qs("(?:", ss, ")*")
    }

    function xs(ss) {
      return qs("(?:", ss, ")?")
    }

    function qs() {
      for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
      return ws.map((ss => Zs(ss))).join("")
    }

    function ks() {
      for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
      const us = function(ss) {
        const ws = ss[ss.length - 1];
        return "object" === typeof ws && ws.constructor === Object ? (ss.splice(ss.length - 1, 1), ws) : {}
      }(ws);
      return "(" + (us.capture ? "" : "?:") + ws.map((ss => Zs(ss))).join("|") + ")"
    }

    function Qs(ss) {
      return new RegExp(ss.toString() + "|").exec("").length - 1
    }
    const Ms = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ls(ss, ws) {
      let {
        joinWith: Gs
      } = ws, us = 0;
      return ss.map((ss => {
        us += 1;
        const ws = us;
        let Gs = Zs(ss),
          ns = "";
        for (; Gs.length > 0;) {
          const ss = Ms.exec(Gs);
          if (!ss) {
            ns += Gs;
            break
          }
          ns += Gs.substring(0, ss.index), Gs = Gs.substring(ss.index + ss[0].length), "\\" === ss[0][0] && ss[1] ? ns += "\\" + String(Number(ss[1]) + ws) : (ns += ss[0], "(" === ss[0] && us++)
        }
        return ns
      })).map((ss => `(${ss})`)).join(Gs)
    }
    const Cs = "[a-zA-Z]\\w*",
      ms = "[a-zA-Z_]\\w*",
      gs = "\\b\\d+(\\.\\d+)?",
      rs = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Ds = "\\b(0b[01]+)",
      ys = {
        Io: "\\\\[\\s\\S]",
        relevance: 0
      },
      Fs = {
        scope: "string",
        Io: "'",
        end: "'",
        illegal: "\\n",
        contains: [ys]
      },
      zs = {
        scope: "string",
        Io: '"',
        end: '"',
        illegal: "\\n",
        contains: [ys]
      },
      Os = function(ss, ws) {
        const Gs = ns({
          scope: "comment",
          Io: ss,
          end: ws,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Gs.contains.push({
          scope: "doctag",
          Io: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const us = ks("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Gs.contains.push({
          Io: qs(/[ ]+/, "(", us, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Gs
      },
      Is = Os("//", "$"),
      es = Os("/\\*", "\\*/"),
      Bs = Os("#", "$"),
      Hs = {
        scope: "number",
        Io: gs,
        relevance: 0
      },
      Ts = {
        scope: "number",
        Io: rs,
        relevance: 0
      },
      hs = {
        scope: "number",
        Io: Ds,
        relevance: 0
      },
      Ss = {
        scope: "regexp",
        Io: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [ys, {
          Io: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [ys]
        }]
      },
      ts = {
        scope: "title",
        Io: Cs,
        relevance: 0
      },
      Rs = {
        scope: "title",
        Io: ms,
        relevance: 0
      },
      Ws = {
        Io: "\\.\\s*" + ms,
        relevance: 0
      };
    var Vs = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Fs,
      BACKSLASH_ESCAPE: ys,
      BINARY_NUMBER_MODE: hs,
      BINARY_NUMBER_RE: Ds,
      COMMENT: Os,
      C_BLOCK_COMMENT_MODE: es,
      C_LINE_COMMENT_MODE: Is,
      C_NUMBER_MODE: Ts,
      C_NUMBER_RE: rs,
      END_SAME_AS_BEGIN: function(ss) {
        return Object.assign(ss, {
          "on:begin": (ss, ws) => {
            ws.data._beginMatch = ss[1]
          },
          "on:end": (ss, ws) => {
            ws.data._beginMatch !== ss[1] && ws.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Bs,
      IDENT_RE: Cs,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Ws,
      NUMBER_MODE: Hs,
      NUMBER_RE: gs,
      PHRASAL_WORDS_MODE: {
        Io: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: zs,
      REGEXP_MODE: Ss,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ws = /^#![ ]*\//;
        return ss.binary && (ss.Io = qs(ws, /.*\b/, ss.binary, /\b.*/)), ns({
          scope: "meta",
          Io: ws,
          end: /$/,
          relevance: 0,
          "on:begin": (ss, ws) => {
            0 !== ss.index && ws.ignoreMatch()
          }
        }, ss)
      },
      TITLE_MODE: ts,
      UNDERSCORE_IDENT_RE: ms,
      UNDERSCORE_TITLE_MODE: Rs
    });

    function Ls(ss, ws) {
      "." === ss.input[ss.index - 1] && ws.ignoreMatch()
    }

    function ps(ss, ws) {
      void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
    }

    function vs(ss, ws) {
      ws && ss.beginKeywords && (ss.Io = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Ls, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
    }

    function Ys(ss, ws) {
      Array.isArray(ss.illegal) && (ss.illegal = ks(...ss.illegal))
    }

    function as(ss, ws) {
      if (ss.match) {
        if (ss.Io || ss.end) throw new Error("begin & end are not supported with match");
        ss.Io = ss.match, delete ss.match
      }
    }

    function fs(ss, ws) {
      void 0 === ss.relevance && (ss.relevance = 1)
    }
    const Ns = (ss, ws) => {
        if (!ss.beforeMatch) return;
        if (ss.starts) throw new Error("beforeMatch cannot be used with starts");
        const Gs = Object.assign({}, ss);
        Object.keys(ss).forEach((ws => {
          delete ss[ws]
        })), ss.keywords = Gs.keywords, ss.Io = qs(Gs.beforeMatch, Us(Gs.Io)), ss.starts = {
          relevance: 0,
          contains: [Object.assign(Gs, {
            endsParent: !0
          })]
        }, ss.relevance = 0, delete Gs.beforeMatch
      },
      Xs = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function As(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const us = Object.create(null);
      return "string" === typeof ss ? ns(Gs, ss.split(" ")) : Array.isArray(ss) ? ns(Gs, ss) : Object.keys(ss).forEach((function(Gs) {
        Object.assign(us, As(ss[Gs], ws, Gs))
      })), us;

      function ns(ss, Gs) {
        ws && (Gs = Gs.map((ss => ss.toLowerCase()))), Gs.forEach((function(ws) {
          const Gs = ws.split("|");
          us[Gs[0]] = [ss, ds(Gs[0], Gs[1])]
        }))
      }
    }

    function ds(ss, ws) {
      return ws ? Number(ws) : function(ss) {
        return Xs.includes(ss.toLowerCase())
      }(ss) ? 0 : 1
    }
    const is = {},
      sw = ss => {
        console.error(ss)
      },
      ww = function(ss) {
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        console.log(`WARN: ${ss}`, ...Gs)
      },
      Gw = (ss, ws) => {
        is[`${ss}/${ws}`] || (console.log(`Deprecated as of ${ss}. ${ws}`), is[`${ss}/${ws}`] = !0)
      },
      uw = new Error;

    function nw(ss, ws, Gs) {
      let {
        key: us
      } = Gs, ns = 0;
      const cs = ss[us],
        Es = {},
        Ks = {};
      for (let bs = 1; bs <= ws.length; bs++) Ks[bs + ns] = cs[bs], Es[bs + ns] = !0, ns += Qs(ws[bs - 1]);
      ss[us] = Ks, ss[us]._emit = Es, ss[us]._multi = !0
    }

    function Ew(ss) {
      ! function(ss) {
        ss.scope && "object" === typeof ss.scope && null !== ss.scope && (ss.beginScope = ss.scope, delete ss.scope)
      }(ss), "string" === typeof ss.beginScope && (ss.beginScope = {
          _wrap: ss.beginScope
        }), "string" === typeof ss.endScope && (ss.endScope = {
          _wrap: ss.endScope
        }),
        function(ss) {
          if (Array.isArray(ss.Io)) {
            if (ss.skip || ss.excludeBegin || ss.returnBegin) throw sw("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), uw;
            if ("object" !== typeof ss.beginScope || null === ss.beginScope) throw sw("beginScope must be object"), uw;
            nw(ss, ss.Io, {
              key: "beginScope"
            }), ss.Io = ls(ss.Io, {
              joinWith: ""
            })
          }
        }(ss),
        function(ss) {
          if (Array.isArray(ss.end)) {
            if (ss.skip || ss.excludeEnd || ss.returnEnd) throw sw("skip, excludeEnd, returnEnd not compatible with endScope: {}"), uw;
            if ("object" !== typeof ss.endScope || null === ss.endScope) throw sw("endScope must be object"), uw;
            nw(ss, ss.end, {
              key: "endScope"
            }), ss.end = ls(ss.end, {
              joinWith: ""
            })
          }
        }(ss)
    }

    function Jw(ss) {
      function ws(ws, Gs) {
        return new RegExp(Zs(ws), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (Gs ? "g" : ""))
      }
      class Gs {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ss, ws) {
          ws.position = this.position++, this.matchIndexes[this.matchAt] = ws, this.regexes.push([ws, ss]), this.matchAt += Qs(ss) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ss = this.regexes.map((ss => ss[1]));
          this.matcherRe = ws(ls(ss, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ss) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ws = this.matcherRe.exec(ss);
          if (!ws) return null;
          const Gs = ws.findIndex(((ss, ws) => ws > 0 && void 0 !== ss)),
            us = this.matchIndexes[Gs];
          return ws.splice(0, Gs), Object.assign(ws, us)
        }
      }
      class us {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ss) {
          if (this.multiRegexes[ss]) return this.multiRegexes[ss];
          const ws = new Gs;
          return this.rules.slice(ss).forEach((ss => {
            let [Gs, us] = ss;
            return ws.addRule(Gs, us)
          })), ws.compile(), this.multiRegexes[ss] = ws, ws
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ss, ws) {
          this.rules.push([ss, ws]), "Io" === ws.type && this.count++
        }
        exec(ss) {
          const ws = this.getMatcher(this.regexIndex);
          ws.lastIndex = this.lastIndex;
          let Gs = ws.exec(ss);
          if (this.resumingScanAtSamePosition())
            if (Gs && Gs.index === this.lastIndex);
            else {
              const ws = this.getMatcher(0);
              ws.lastIndex = this.lastIndex + 1, Gs = ws.exec(ss)
            } return Gs && (this.regexIndex += Gs.position + 1, this.regexIndex === this.count && this.considerAll()), Gs
        }
      }
      if (ss.compilerExtensions || (ss.compilerExtensions = []), ss.contains && ss.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ss.classNameAliases = ns(ss.classNameAliases || {}),
        function Gs(cs, Es) {
          const Ks = cs;
          if (cs.isCompiled) return Ks;
          [ps, as, Ew, Ns].forEach((ss => ss(cs, Es))), ss.compilerExtensions.forEach((ss => ss(cs, Es))), cs.__beforeBegin = null, [vs, Ys, fs].forEach((ss => ss(cs, Es))), cs.isCompiled = !0;
          let bs = null;
          return "object" === typeof cs.keywords && cs.keywords.$pattern && (cs.keywords = Object.assign({}, cs.keywords), bs = cs.keywords.$pattern, delete cs.keywords.$pattern), bs = bs || /\w+/, cs.keywords && (cs.keywords = As(cs.keywords, ss.case_insensitive)), Ks.keywordPatternRe = ws(bs, !0), Es && (cs.Io || (cs.Io = /\B|\b/), Ks.beginRe = ws(Ks.Io), cs.end || cs.endsWithParent || (cs.end = /\B|\b/), cs.end && (Ks.endRe = ws(Ks.end)), Ks.terminatorEnd = Zs(Ks.end) || "", cs.endsWithParent && Es.terminatorEnd && (Ks.terminatorEnd += (cs.end ? "|" : "") + Es.terminatorEnd)), cs.illegal && (Ks.illegalRe = ws(cs.illegal)), cs.contains || (cs.contains = []), cs.contains = [].concat(...cs.contains.map((function(ss) {
            return function(ss) {
              ss.variants && !ss.cachedVariants && (ss.cachedVariants = ss.variants.map((function(ws) {
                return ns(ss, {
                  variants: null
                }, ws)
              })));
              if (ss.cachedVariants) return ss.cachedVariants;
              if (Kw(ss)) return ns(ss, {
                starts: ss.starts ? ns(ss.starts) : null
              });
              if (Object.isFrozen(ss)) return ns(ss);
              return ss
            }("self" === ss ? cs : ss)
          }))), cs.contains.forEach((function(ss) {
            Gs(ss, Ks)
          })), cs.starts && Gs(cs.starts, Es), Ks.matcher = function(ss) {
            const ws = new us;
            return ss.contains.forEach((ss => ws.addRule(ss.Io, {
              rule: ss,
              type: "Io"
            }))), ss.terminatorEnd && ws.addRule(ss.terminatorEnd, {
              type: "end"
            }), ss.illegal && ws.addRule(ss.illegal, {
              type: "illegal"
            }), ws
          }(Ks), Ks
        }(ss)
    }

    function Kw(ss) {
      return !!ss && (ss.endsWithParent || Kw(ss.starts))
    }
    class jw extends Error {
      constructor(ss, ws) {
        super(ss), this.name = "HTMLInjectionError", this.html = ws
      }
    }
    const bw = us,
      ow = ns,
      Zw = Symbol("nomatch"),
      Uw = function(ss) {
        const us = Object.create(null),
          ns = Object.create(null),
          cs = [];
        let Es = !0;
        const Ks = "Could not find the language '{}', did you forget to load/include a language module?",
          bs = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Zs = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: os
        };

        function Qs(ss) {
          return Zs.noHighlightRe.test(ss)
        }

        function Ms(ss, ws, Gs) {
          let us = "",
            ns = "";
          "object" === typeof ws ? (us = ss, Gs = ws.ignoreIllegals, ns = ws.language) : (Gw("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Gw("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), ns = ss, us = ws), void 0 === Gs && (Gs = !0);
          const cs = {
            code: us,
            language: ns
          };
          zs("before:highlight", cs);
          const Es = cs.result ? cs.result : ls(cs.language, cs.code, Gs);
          return Es.code = cs.code, zs("after:highlight", Es), Es
        }

        function ls(ss, ws, ns, cs) {
          const bs = Object.create(null);

          function os() {
            if (!zs.keywords) return void Is.addText(es);
            let ss = 0;
            zs.keywordPatternRe.lastIndex = 0;
            let ws = zs.keywordPatternRe.exec(es),
              Gs = "";
            for (; ws;) {
              Gs += es.substring(ss, ws.index);
              const ns = rs.case_insensitive ? ws[0].toLowerCase() : ws[0],
                cs = (us = ns, zs.keywords[us]);
              if (cs) {
                const [ss, us] = cs;
                if (Is.addText(Gs), Gs = "", bs[ns] = (bs[ns] || 0) + 1, bs[ns] <= 7 && (Bs += us), ss.startsWith("_")) Gs += ws[0];
                else {
                  const Gs = rs.classNameAliases[ss] || ss;
                  Ps(ws[0], Gs)
                }
              } else Gs += ws[0];
              ss = zs.keywordPatternRe.lastIndex, ws = zs.keywordPatternRe.exec(es)
            }
            var us;
            Gs += es.substring(ss), Is.addText(Gs)
          }

          function Us() {
            null != zs.subLanguage ? function() {
              if ("" === es) return;
              let ss = null;
              if ("string" === typeof zs.subLanguage) {
                if (!us[zs.subLanguage]) return void Is.addText(es);
                ss = ls(zs.subLanguage, es, !0, Os[zs.subLanguage]), Os[zs.subLanguage] = ss._top
              } else ss = Cs(es, zs.subLanguage.length ? zs.subLanguage : null);
              zs.relevance > 0 && (Bs += ss.relevance), Is.__addSublanguage(ss._emitter, ss.language)
            }() : os(), es = ""
          }

          function Ps(ss, ws) {
            "" !== ss && (Is.startScope(ws), Is.addText(ss), Is.endScope())
          }

          function xs(ss, ws) {
            let Gs = 1;
            const us = ws.length - 1;
            for (; Gs <= us;) {
              if (!ss._emit[Gs]) {
                Gs++;
                continue
              }
              const us = rs.classNameAliases[ss[Gs]] || ss[Gs],
                ns = ws[Gs];
              us ? Ps(ns, us) : (es = ns, os(), es = ""), Gs++
            }
          }

          function qs(ss, ws) {
            return ss.scope && "string" === typeof ss.scope && Is.openNode(rs.classNameAliases[ss.scope] || ss.scope), ss.beginScope && (ss.beginScope._wrap ? (Ps(es, rs.classNameAliases[ss.beginScope._wrap] || ss.beginScope._wrap), es = "") : ss.beginScope._multi && (xs(ss.beginScope, ws), es = "")), zs = Object.create(ss, {
              parent: {
                value: zs
              }
            }), zs
          }

          function ks(ss, ws, us) {
            let ns = function(ss, ws) {
              const Gs = ss && ss.exec(ws);
              return Gs && 0 === Gs.index
            }(ss.endRe, us);
            if (ns) {
              if (ss["on:end"]) {
                const us = new Gs(ss);
                ss["on:end"](ws, us), us.isMatchIgnored && (ns = !1)
              }
              if (ns) {
                for (; ss.endsParent && ss.parent;) ss = ss.parent;
                return ss
              }
            }
            if (ss.endsWithParent) return ks(ss.parent, ws, us)
          }

          function Qs(ss) {
            return 0 === zs.matcher.regexIndex ? (es += ss[0], 1) : (hs = !0, 0)
          }

          function Ms(ss) {
            const Gs = ss[0],
              us = ws.substring(ss.index),
              ns = ks(zs, ss, us);
            if (!ns) return Zw;
            const cs = zs;
            zs.endScope && zs.endScope._wrap ? (Us(), Ps(Gs, zs.endScope._wrap)) : zs.endScope && zs.endScope._multi ? (Us(), xs(zs.endScope, ss)) : cs.skip ? es += Gs : (cs.returnEnd || cs.excludeEnd || (es += Gs), Us(), cs.excludeEnd && (es = Gs));
            do {
              zs.scope && Is.closeNode(), zs.skip || zs.subLanguage || (Bs += zs.relevance), zs = zs.parent
            } while (zs !== ns.parent);
            return ns.starts && qs(ns.starts, ss), cs.returnEnd ? 0 : Gs.length
          }
          let ms = {};

          function gs(us, cs) {
            const Ks = cs && cs[0];
            if (es += us, null == Ks) return Us(), 0;
            if ("Io" === ms.type && "end" === cs.type && ms.index === cs.index && "" === Ks) {
              if (es += ws.slice(cs.index, cs.index + 1), !Es) {
                const ws = new Error(`0 width match regex (${ss})`);
                throw ws.languageName = ss, ws.badRule = ms.rule, ws
              }
              return 1
            }
            if (ms = cs, "Io" === cs.type) return function(ss) {
              const ws = ss[0],
                us = ss.rule,
                ns = new Gs(us),
                cs = [us.__beforeBegin, us["on:begin"]];
              for (const Gs of cs)
                if (Gs && (Gs(ss, ns), ns.isMatchIgnored)) return Qs(ws);
              return us.skip ? es += ws : (us.excludeBegin && (es += ws), Us(), us.returnBegin || us.excludeBegin || (es = ws)), qs(us, ss), us.returnBegin ? 0 : ws.length
            }(cs);
            if ("illegal" === cs.type && !ns) {
              const ss = new Error('Illegal lexeme "' + Ks + '" for mode "' + (zs.scope || "<unnamed>") + '"');
              throw ss.mode = zs, ss
            }
            if ("end" === cs.type) {
              const ss = Ms(cs);
              if (ss !== Zw) return ss
            }
            if ("illegal" === cs.type && "" === Ks) return es += "\n", 1;
            if (Ts > 1e5 && Ts > 3 * cs.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return es += Ks, Ks.length
          }
          const rs = Ds(ss);
          if (!rs) throw sw(Ks.replace("{}", ss)), new Error('Unknown language: "' + ss + '"');
          const ys = Jw(rs);
          let Fs = "",
            zs = cs || ys;
          const Os = {},
            Is = new Zs.__emitter(Zs);
          ! function() {
            const ss = [];
            for (let ws = zs; ws !== rs; ws = ws.parent) ws.scope && ss.unshift(ws.scope);
            ss.forEach((ss => Is.openNode(ss)))
          }();
          let es = "",
            Bs = 0,
            Hs = 0,
            Ts = 0,
            hs = !1;
          try {
            if (rs.__emitTokens) rs.__emitTokens(ws, Is);
            else {
              for (zs.matcher.considerAll();;) {
                Ts++, hs ? hs = !1 : zs.matcher.considerAll(), zs.matcher.lastIndex = Hs;
                const ss = zs.matcher.exec(ws);
                if (!ss) break;
                const Gs = gs(ws.substring(Hs, ss.index), ss);
                Hs = ss.index + Gs
              }
              gs(ws.substring(Hs))
            }
            return Is.finalize(), Fs = Is.toHTML(), {
              language: ss,
              value: Fs,
              relevance: Bs,
              illegal: !1,
              _emitter: Is,
              _top: zs
            }
          } catch (Ss) {
            if (Ss.message && Ss.message.includes("Illegal")) return {
              language: ss,
              value: bw(ws),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ss.message,
                index: Hs,
                context: ws.slice(Hs - 100, Hs + 100),
                mode: Ss.mode,
                resultSoFar: Fs
              },
              _emitter: Is
            };
            if (Es) return {
              language: ss,
              value: bw(ws),
              illegal: !1,
              relevance: 0,
              errorRaised: Ss,
              _emitter: Is,
              _top: zs
            };
            throw Ss
          }
        }

        function Cs(ss, ws) {
          ws = ws || Zs.languages || Object.keys(us);
          const Gs = function(ss) {
              const ws = {
                value: bw(ss),
                illegal: !1,
                relevance: 0,
                _top: bs,
                _emitter: new Zs.__emitter(Zs)
              };
              return ws._emitter.addText(ss), ws
            }(ss),
            ns = ws.filter(Ds).filter(Fs).map((ws => ls(ws, ss, !1)));
          ns.unshift(Gs);
          const cs = ns.sort(((ss, ws) => {
              if (ss.relevance !== ws.relevance) return ws.relevance - ss.relevance;
              if (ss.language && ws.language) {
                if (Ds(ss.language).supersetOf === ws.language) return 1;
                if (Ds(ws.language).supersetOf === ss.language) return -1
              }
              return 0
            })),
            [Es, Ks] = cs,
            os = Es;
          return os.secondBest = Ks, os
        }

        function ms(ss) {
          let ws = null;
          const Gs = function(ss) {
            let ws = ss.className + " ";
            ws += ss.parentNode ? ss.parentNode.className : "";
            const Gs = Zs.languageDetectRe.exec(ws);
            if (Gs) {
              const ws = Ds(Gs[1]);
              return ws || (ww(Ks.replace("{}", Gs[1])), ww("Falling back to no-highlight mode for this block.", ss)), ws ? Gs[1] : "no-highlight"
            }
            return ws.split(/\s+/).find((ss => Qs(ss) || Ds(ss)))
          }(ss);
          if (Qs(Gs)) return;
          if (zs("before:highlightElement", {
              el: ss,
              language: Gs
            }), ss.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ss);
          if (ss.children.length > 0 && (Zs.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ss)), Zs.throwUnescapedHTML)) {
            throw new jw("One of your code blocks includes unescaped HTML.", ss.innerHTML)
          }
          ws = ss;
          const us = ws.textContent,
            cs = Gs ? Ms(us, {
              language: Gs,
              ignoreIllegals: !0
            }) : Cs(us);
          ss.innerHTML = cs.value, ss.dataset.highlighted = "yes",
            function(ss, ws, Gs) {
              const us = ws && ns[ws] || Gs;
              ss.classList.add("hljs"), ss.classList.add(`language-${us}`)
            }(ss, Gs, cs.language), ss.result = {
              language: cs.language,
              re: cs.relevance,
              relevance: cs.relevance
            }, cs.secondBest && (ss.secondBest = {
              language: cs.secondBest.language,
              relevance: cs.secondBest.relevance
            }), zs("after:highlightElement", {
              el: ss,
              result: cs,
              text: us
            })
        }
        let gs = !1;

        function rs() {
          if ("loading" === document.readyState) return gs || window.addEventListener("DOMContentLoaded", (function() {
            rs()
          }), !1), void(gs = !0);
          document.querySelectorAll(Zs.cssSelector).forEach(ms)
        }

        function Ds(ss) {
          return ss = (ss || "").toLowerCase(), us[ss] || us[ns[ss]]
        }

        function ys(ss, ws) {
          let {
            languageName: Gs
          } = ws;
          "string" === typeof ss && (ss = [ss]), ss.forEach((ss => {
            ns[ss.toLowerCase()] = Gs
          }))
        }

        function Fs(ss) {
          const ws = Ds(ss);
          return ws && !ws.disableAutodetect
        }

        function zs(ss, ws) {
          const Gs = ss;
          cs.forEach((function(ss) {
            ss[Gs] && ss[Gs](ws)
          }))
        }
        Object.assign(ss, {
          highlight: Ms,
          highlightAuto: Cs,
          highlightAll: rs,
          highlightElement: ms,
          highlightBlock: function(ss) {
            return Gw("10.7.0", "highlightBlock will be removed entirely in v12.0"), Gw("10.7.0", "Please use highlightElement now."), ms(ss)
          },
          configure: function(ss) {
            Zs = ow(Zs, ss)
          },
          initHighlighting: () => {
            rs(), Gw("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            rs(), Gw("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ws, Gs) {
            let ns = null;
            try {
              ns = Gs(ss)
            } catch (cs) {
              if (sw("Language definition for '{}' could not be registered.".replace("{}", ws)), !Es) throw cs;
              sw(cs), ns = bs
            }
            ns.name || (ns.name = ws), us[ws] = ns, ns.rawDefinition = Gs.bind(null, ss), ns.aliases && ys(ns.aliases, {
              languageName: ws
            })
          },
          unregisterLanguage: function(ss) {
            delete us[ss];
            for (const ws of Object.keys(ns)) ns[ws] === ss && delete ns[ws]
          },
          listLanguages: function() {
            return Object.keys(us)
          },
          getLanguage: Ds,
          registerAliases: ys,
          autoDetection: Fs,
          inherit: ow,
          addPlugin: function(ss) {
            ! function(ss) {
              ss["before:highlightBlock"] && !ss["before:highlightElement"] && (ss["before:highlightElement"] = ws => {
                ss["before:highlightBlock"](Object.assign({
                  block: ws.el
                }, ws))
              }), ss["after:highlightBlock"] && !ss["after:highlightElement"] && (ss["after:highlightElement"] = ws => {
                ss["after:highlightBlock"](Object.assign({
                  block: ws.el
                }, ws))
              })
            }(ss), cs.push(ss)
          },
          removePlugin: function(ss) {
            const ws = cs.indexOf(ss); - 1 !== ws && cs.splice(ws, 1)
          }
        }), ss.debugMode = function() {
          Es = !1
        }, ss.safeMode = function() {
          Es = !0
        }, ss.versionString = "11.11.1", ss.regex = {
          concat: qs,
          lookahead: Us,
          either: ks,
          optional: xs,
          anyNumberOfTimes: Ps
        };
        for (const Gs in Vs) "object" === typeof Vs[Gs] && ws(Vs[Gs]);
        return Object.assign(ss, Vs), ss
      },
      Pw = Uw({});
    Pw.newInstance = () => Uw({}), ss.exports = Pw, Pw.HighlightJS = Pw, Pw.default = Pw
  },
  6991: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = Gs(6995)
  },
  7e3: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Us
    });
    const us = "[A-Za-z$_][0-9A-Za-z$_]*",
      ns = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      cs = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Es = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ks = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      bs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      os = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Zs = [].concat(bs, Es, Ks);

    function Us(ss) {
      const ws = ss.regex,
        Gs = us,
        Us = "<>",
        Ps = "</>",
        xs = {
          Io: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, ws) => {
            const Gs = ss[0].length + ss.index,
              us = ss.input[Gs];
            if ("<" === us || "," === us) return void ws.ignoreMatch();
            let ns;
            ">" === us && (((ss, ws) => {
              let {
                after: Gs
              } = ws;
              const us = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(us, Gs)
            })(ss, {
              after: Gs
            }) || ws.ignoreMatch());
            const cs = ss.input.substring(Gs);
            ((ns = cs.match(/^\s*=/)) || (ns = cs.match(/^\s+extends\s+/)) && 0 === ns.index) && ws.ignoreMatch()
          }
        },
        qs = {
          $pattern: us,
          keyword: ns,
          literal: cs,
          built_in: Zs,
          "variable.language": os
        },
        ks = "[0-9](_?[0-9])*",
        Qs = `\\.(${ks})`,
        Ms = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ls = {
          className: "number",
          variants: [{
            Io: `(\\b(${Ms})((${Qs})|\\.)?|(${Qs}))[eE][+-]?(${ks})\\b`
          }, {
            Io: `\\b(${Ms})\\b((${Qs})\\b|\\.)?|(${Qs})\\b`
          }, {
            Io: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Io: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Io: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Io: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Io: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Cs = {
          className: "subst",
          Io: "\\$\\{",
          end: "\\}",
          keywords: qs,
          contains: []
        },
        ms = {
          Io: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "xml"
          }
        },
        gs = {
          Io: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "css"
          }
        },
        rs = {
          Io: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "graphql"
          }
        },
        Ds = {
          className: "string",
          Io: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Cs]
        },
        ys = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Io: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Io: "@[A-Za-z]+"
              }, {
                className: "type",
                Io: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Io: Gs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Io: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        Fs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, ms, gs, rs, Ds, {
          match: /\$\d+/
        }, ls];
      Cs.contains = Fs.concat({
        Io: /\{/,
        end: /\}/,
        keywords: qs,
        contains: ["self"].concat(Fs)
      });
      const zs = [].concat(ys, Cs.contains),
        Os = zs.concat([{
          Io: /(\s*)\(/,
          end: /\)/,
          keywords: qs,
          contains: ["self"].concat(zs)
        }]),
        Is = {
          className: "params",
          Io: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: qs,
          contains: Os
        },
        es = {
          variants: [{
            match: [/class/, /\s+/, Gs, /\s+/, /extends/, /\s+/, ws.concat(Gs, "(", ws.concat(/\./, Gs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Gs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bs = {
          relevance: 0,
          match: ws.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Es, ...Ks]
          }
        },
        Hs = {
          variants: [{
            match: [/function/, /\s+/, Gs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Is],
          illegal: /%/
        };
      const Ts = {
        match: ws.concat(/\b/, (hs = [...bs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ws.concat("(?!", hs.join("|"), ")")), Gs, ws.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var hs;
      const Ss = {
          Io: ws.concat(/\./, ws.lookahead(ws.concat(Gs, /(?![0-9A-Za-z$_(])/))),
          end: Gs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        ts = {
          match: [/get|set/, /\s+/, Gs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Io: /\(\)/
          }, Is]
        },
        Rs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Ws = {
          match: [/const|var|let/, /\s+/, Gs, /\s*/, /=\s*/, /(async\s*)?/, ws.lookahead(Rs)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Is]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: qs,
        exports: {
          PARAMS_CONTAINS: Os,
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
          Io: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, ms, gs, rs, Ds, ys, {
          match: /\$\d+/
        }, ls, Bs, {
          scope: "attr",
          match: Gs + ws.lookahead(":"),
          relevance: 0
        }, Ws, {
          Io: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ys, ss.REGEXP_MODE, {
            className: "function",
            Io: Rs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Io: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Io: /\(\s*\)/,
                skip: !0
              }, {
                Io: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: qs,
                contains: Os
              }]
            }]
          }, {
            Io: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Io: Us,
              end: Ps
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Io: xs.Io,
              "on:begin": xs.isTrulyOpeningTag,
              end: xs.end
            }],
            subLanguage: "xml",
            contains: [{
              Io: xs.Io,
              end: xs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Hs, {
          beginKeywords: "while if switch catch for"
        }, {
          Io: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Is, ss.inherit(ss.TITLE_MODE, {
            Io: Gs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ss, {
          match: "\\$" + Gs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Is]
        }, Ts, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, es, ts, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7002: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps
    });
    const us = "[A-Za-z$_][0-9A-Za-z$_]*",
      ns = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      cs = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Es = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ks = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      bs = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      os = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Zs = [].concat(bs, Es, Ks);

    function Us(ss) {
      const ws = ss.regex,
        Gs = us,
        Us = "<>",
        Ps = "</>",
        xs = {
          Io: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ss, ws) => {
            const Gs = ss[0].length + ss.index,
              us = ss.input[Gs];
            if ("<" === us || "," === us) return void ws.ignoreMatch();
            let ns;
            ">" === us && (((ss, ws) => {
              let {
                after: Gs
              } = ws;
              const us = "</" + ss[0].slice(1);
              return -1 !== ss.input.indexOf(us, Gs)
            })(ss, {
              after: Gs
            }) || ws.ignoreMatch());
            const cs = ss.input.substring(Gs);
            ((ns = cs.match(/^\s*=/)) || (ns = cs.match(/^\s+extends\s+/)) && 0 === ns.index) && ws.ignoreMatch()
          }
        },
        qs = {
          $pattern: us,
          keyword: ns,
          literal: cs,
          built_in: Zs,
          "variable.language": os
        },
        ks = "[0-9](_?[0-9])*",
        Qs = `\\.(${ks})`,
        Ms = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ls = {
          className: "number",
          variants: [{
            Io: `(\\b(${Ms})((${Qs})|\\.)?|(${Qs}))[eE][+-]?(${ks})\\b`
          }, {
            Io: `\\b(${Ms})\\b((${Qs})\\b|\\.)?|(${Qs})\\b`
          }, {
            Io: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Io: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Io: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Io: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Io: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Cs = {
          className: "subst",
          Io: "\\$\\{",
          end: "\\}",
          keywords: qs,
          contains: []
        },
        ms = {
          Io: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "xml"
          }
        },
        gs = {
          Io: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "css"
          }
        },
        rs = {
          Io: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ss.BACKSLASH_ESCAPE, Cs],
            subLanguage: "graphql"
          }
        },
        Ds = {
          className: "string",
          Io: "`",
          end: "`",
          contains: [ss.BACKSLASH_ESCAPE, Cs]
        },
        ys = {
          className: "comment",
          variants: [ss.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Io: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Io: "@[A-Za-z]+"
              }, {
                className: "type",
                Io: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Io: Gs + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Io: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ss.C_BLOCK_COMMENT_MODE, ss.C_LINE_COMMENT_MODE]
        },
        Fs = [ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, ms, gs, rs, Ds, {
          match: /\$\d+/
        }, ls];
      Cs.contains = Fs.concat({
        Io: /\{/,
        end: /\}/,
        keywords: qs,
        contains: ["self"].concat(Fs)
      });
      const zs = [].concat(ys, Cs.contains),
        Os = zs.concat([{
          Io: /(\s*)\(/,
          end: /\)/,
          keywords: qs,
          contains: ["self"].concat(zs)
        }]),
        Is = {
          className: "params",
          Io: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: qs,
          contains: Os
        },
        es = {
          variants: [{
            match: [/class/, /\s+/, Gs, /\s+/, /extends/, /\s+/, ws.concat(Gs, "(", ws.concat(/\./, Gs), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Gs],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bs = {
          relevance: 0,
          match: ws.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Es, ...Ks]
          }
        },
        Hs = {
          variants: [{
            match: [/function/, /\s+/, Gs, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Is],
          illegal: /%/
        };
      const Ts = {
        match: ws.concat(/\b/, (hs = [...bs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ws.concat("(?!", hs.join("|"), ")")), Gs, ws.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var hs;
      const Ss = {
          Io: ws.concat(/\./, ws.lookahead(ws.concat(Gs, /(?![0-9A-Za-z$_(])/))),
          end: Gs,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        ts = {
          match: [/get|set/, /\s+/, Gs, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Io: /\(\)/
          }, Is]
        },
        Rs = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ss.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Ws = {
          match: [/const|var|let/, /\s+/, Gs, /\s*/, /=\s*/, /(async\s*)?/, ws.lookahead(Rs)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Is]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: qs,
        exports: {
          PARAMS_CONTAINS: Os,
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
          Io: /^\s*['"]use (strict|asm)['"]/
        }, ss.APOS_STRING_MODE, ss.QUOTE_STRING_MODE, ms, gs, rs, Ds, ys, {
          match: /\$\d+/
        }, ls, Bs, {
          scope: "attr",
          match: Gs + ws.lookahead(":"),
          relevance: 0
        }, Ws, {
          Io: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ys, ss.REGEXP_MODE, {
            className: "function",
            Io: Rs,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Io: ss.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Io: /\(\s*\)/,
                skip: !0
              }, {
                Io: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: qs,
                contains: Os
              }]
            }]
          }, {
            Io: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Io: Us,
              end: Ps
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Io: xs.Io,
              "on:begin": xs.isTrulyOpeningTag,
              end: xs.end
            }],
            subLanguage: "xml",
            contains: [{
              Io: xs.Io,
              end: xs.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Hs, {
          beginKeywords: "while if switch catch for"
        }, {
          Io: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Is, ss.inherit(ss.TITLE_MODE, {
            Io: Gs,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ss, {
          match: "\\$" + Gs,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Is]
        }, Ts, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, es, ts, {
          match: /\$[(.]/
        }]
      }
    }

    function Ps(ss) {
      const ws = ss.regex,
        Gs = Us(ss),
        Es = us,
        Ks = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        bs = {
          Io: [/namespace/, /\s+/, ss.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Ps = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Ks
          },
          contains: [Gs.exports.CLASS_REFERENCE]
        },
        xs = {
          $pattern: us,
          keyword: ns.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: cs,
          built_in: Zs.concat(Ks),
          "variable.language": os
        },
        qs = {
          className: "meta",
          Io: "@" + Es
        },
        ks = (ss, ws, Gs) => {
          const us = ss.contains.findIndex((ss => ss.label === ws));
          if (-1 === us) throw new Error("can not find mode to replace");
          ss.contains.splice(us, 1, Gs)
        };
      Object.assign(Gs.keywords, xs), Gs.exports.PARAMS_CONTAINS.push(qs);
      const Qs = Gs.contains.find((ss => "attr" === ss.scope)),
        Ms = Object.assign({}, Qs, {
          match: ws.concat(Es, ws.lookahead(/\s*\?:/))
        });
      Gs.exports.PARAMS_CONTAINS.push([Gs.exports.CLASS_REFERENCE, Qs, Ms]), Gs.contains = Gs.contains.concat([qs, bs, Ps, Ms]), ks(Gs, "shebang", ss.SHEBANG()), ks(Gs, "use_strict", {
        className: "meta",
        relevance: 10,
        Io: /^\s*['"]use strict['"]/
      });
      return Gs.contains.find((ss => "func.def" === ss.label)).relevance = 0, Object.assign(Gs, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);