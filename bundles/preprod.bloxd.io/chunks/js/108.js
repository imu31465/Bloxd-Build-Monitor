export const id = 108;
export const ids = [108];
export const modules = {
  7076: tt => {
    function pt(tt) {
      return tt instanceof Map ? tt.clear = tt.delete = tt.set = function() {
        throw new Error("map is read-only")
      } : tt instanceof Set && (tt.add = tt.clear = tt.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(tt), Object.getOwnPropertyNames(tt).forEach((ht => {
        const Lt = tt[ht],
          Rt = typeof Lt;
        "object" !== Rt && "function" !== Rt || Object.isFrozen(Lt) || pt(Lt)
      })), tt
    }
    class ht {
      constructor(tt) {
        void 0 === tt.data && (tt.data = {}), this.data = tt.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Lt(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Rt(tt) {
      const pt = Object.create(null);
      for (const At in tt) pt[At] = tt[At];
      for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
      return Lt.forEach((function(tt) {
        for (const ht in tt) pt[ht] = tt[ht]
      })), pt
    }
    const At = tt => !!tt.scope;
    class bt {
      constructor(tt, pt) {
        this.buffer = "", this.classPrefix = pt.classPrefix, tt.walk(this)
      }
      addText(tt) {
        this.buffer += Lt(tt)
      }
      openNode(tt) {
        if (!At(tt)) return;
        const pt = ((tt, pt) => {
          let {
            prefix: ht
          } = pt;
          if (tt.startsWith("language:")) return tt.replace("language:", "language-");
          if (tt.includes(".")) {
            const pt = tt.split(".");
            return [`${ht}${pt.shift()}`, ...pt.map(((tt, pt) => `${tt}${"_".repeat(pt+1)}`))].join(" ")
          }
          return `${ht}${tt}`
        })(tt.scope, {
          prefix: this.classPrefix
        });
        this.span(pt)
      }
      closeNode(tt) {
        At(tt) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(tt) {
        this.buffer += `<span class="${tt}">`
      }
    }
    const Ut = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pt = {
        children: []
      };
      return Object.assign(pt, tt), pt
    };
    class Gt {
      constructor() {
        this.VY = Ut(), this.stack = [this.VY]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.VY
      }
      add(tt) {
        this.top.children.push(tt)
      }
      openNode(tt) {
        const pt = Ut({
          scope: tt
        });
        this.add(pt), this.stack.push(pt)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.VY, null, 4)
      }
      walk(tt) {
        return this.constructor._walk(tt, this.VY)
      }
      static _walk(tt, pt) {
        return "string" === typeof pt ? tt.addText(pt) : pt.children && (tt.openNode(pt), pt.children.forEach((pt => this._walk(tt, pt))), tt.closeNode(pt)), tt
      }
      static _collapse(tt) {
        "string" !== typeof tt && tt.children && (tt.children.every((tt => "string" === typeof tt)) ? tt.children = [tt.children.join("")] : tt.children.forEach((tt => {
          Gt._collapse(tt)
        })))
      }
    }
    class et extends Gt {
      constructor(tt) {
        super(), this.options = tt
      }
      addText(tt) {
        "" !== tt && this.add(tt)
      }
      startScope(tt) {
        this.openNode(tt)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(tt, pt) {
        const ht = tt.root;
        pt && (ht.scope = `language:${pt}`), this.add(ht)
      }
      toHTML() {
        return new bt(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function kt(tt) {
      return tt ? "string" === typeof tt ? tt : tt.source : null
    }

    function mt(tt) {
      return rt("(?=", tt, ")")
    }

    function Tt(tt) {
      return rt("(?:", tt, ")*")
    }

    function Ot(tt) {
      return rt("(?:", tt, ")?")
    }

    function rt() {
      for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
      return pt.map((tt => kt(tt))).join("")
    }

    function ft() {
      for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
      const Lt = function(tt) {
        const pt = tt[tt.length - 1];
        return "object" === typeof pt && pt.constructor === Object ? (tt.splice(tt.length - 1, 1), pt) : {}
      }(pt);
      return "(" + (Lt.capture ? "" : "?:") + pt.map((tt => kt(tt))).join("|") + ")"
    }

    function Kt(tt) {
      return new RegExp(tt.toString() + "|").exec("").length - 1
    }
    const it = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function qt(tt, pt) {
      let {
        joinWith: ht
      } = pt, Lt = 0;
      return tt.map((tt => {
        Lt += 1;
        const pt = Lt;
        let ht = kt(tt),
          Rt = "";
        for (; ht.length > 0;) {
          const tt = it.exec(ht);
          if (!tt) {
            Rt += ht;
            break
          }
          Rt += ht.substring(0, tt.index), ht = ht.substring(tt.index + tt[0].length), "\\" === tt[0][0] && tt[1] ? Rt += "\\" + String(Number(tt[1]) + pt) : (Rt += tt[0], "(" === tt[0] && Lt++)
        }
        return Rt
      })).map((tt => `(${tt})`)).join(ht)
    }
    const ot = "[a-zA-Z]\\w*",
      It = "[a-zA-Z_]\\w*",
      Qt = "\\b\\d+(\\.\\d+)?",
      Yt = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Bt = "\\b(0b[01]+)",
      Dt = {
        Mm: "\\\\[\\s\\S]",
        relevance: 0
      },
      Mt = {
        scope: "string",
        Mm: "'",
        end: "'",
        illegal: "\\n",
        contains: [Dt]
      },
      Ct = {
        scope: "string",
        Mm: '"',
        end: '"',
        illegal: "\\n",
        contains: [Dt]
      },
      jt = function(tt, pt) {
        const ht = Rt({
          scope: "comment",
          Mm: tt,
          end: pt,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        ht.contains.push({
          scope: "doctag",
          Mm: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Lt = ft("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return ht.contains.push({
          Mm: rt(/[ ]+/, "(", Lt, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), ht
      },
      lt = jt("//", "$"),
      Xt = jt("/\\*", "\\*/"),
      st = jt("#", "$"),
      dt = {
        scope: "number",
        Mm: Qt,
        relevance: 0
      },
      Wt = {
        scope: "number",
        Mm: Yt,
        relevance: 0
      },
      ut = {
        scope: "number",
        Mm: Bt,
        relevance: 0
      },
      Pt = {
        scope: "regexp",
        Mm: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Dt, {
          Mm: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Dt]
        }]
      },
      gt = {
        scope: "title",
        Mm: ot,
        relevance: 0
      },
      Ft = {
        scope: "title",
        Mm: It,
        relevance: 0
      },
      nt = {
        Mm: "\\.\\s*" + It,
        relevance: 0
      };
    var vt = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Mt,
      BACKSLASH_ESCAPE: Dt,
      BINARY_NUMBER_MODE: ut,
      BINARY_NUMBER_RE: Bt,
      COMMENT: jt,
      C_BLOCK_COMMENT_MODE: Xt,
      C_LINE_COMMENT_MODE: lt,
      C_NUMBER_MODE: Wt,
      C_NUMBER_RE: Yt,
      END_SAME_AS_BEGIN: function(tt) {
        return Object.assign(tt, {
          "on:begin": (tt, pt) => {
            pt.data._beginMatch = tt[1]
          },
          "on:end": (tt, pt) => {
            pt.data._beginMatch !== tt[1] && pt.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: st,
      IDENT_RE: ot,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: nt,
      NUMBER_MODE: dt,
      NUMBER_RE: Qt,
      PHRASAL_WORDS_MODE: {
        Mm: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Ct,
      REGEXP_MODE: Pt,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const pt = /^#![ ]*\//;
        return tt.binary && (tt.Mm = rt(pt, /.*\b/, tt.binary, /\b.*/)), Rt({
          scope: "meta",
          Mm: pt,
          end: /$/,
          relevance: 0,
          "on:begin": (tt, pt) => {
            0 !== tt.index && pt.ignoreMatch()
          }
        }, tt)
      },
      TITLE_MODE: gt,
      UNDERSCORE_IDENT_RE: It,
      UNDERSCORE_TITLE_MODE: Ft
    });

    function Zt(tt, pt) {
      "." === tt.input[tt.index - 1] && pt.ignoreMatch()
    }

    function yt(tt, pt) {
      void 0 !== tt.className && (tt.scope = tt.className, delete tt.className)
    }

    function Nt(tt, pt) {
      pt && tt.beginKeywords && (tt.Mm = "\\b(" + tt.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", tt.__beforeBegin = Zt, tt.keywords = tt.keywords || tt.beginKeywords, delete tt.beginKeywords, void 0 === tt.relevance && (tt.relevance = 0))
    }

    function wt(tt, pt) {
      Array.isArray(tt.illegal) && (tt.illegal = ft(...tt.illegal))
    }

    function xt(tt, pt) {
      if (tt.match) {
        if (tt.Mm || tt.end) throw new Error("begin & end are not supported with match");
        tt.Mm = tt.match, delete tt.match
      }
    }

    function Ht(tt, pt) {
      void 0 === tt.relevance && (tt.relevance = 1)
    }
    const Vt = (tt, pt) => {
        if (!tt.beforeMatch) return;
        if (tt.starts) throw new Error("beforeMatch cannot be used with starts");
        const ht = Object.assign({}, tt);
        Object.keys(tt).forEach((pt => {
          delete tt[pt]
        })), tt.keywords = ht.keywords, tt.Mm = rt(ht.beforeMatch, mt(ht.Mm)), tt.starts = {
          relevance: 0,
          contains: [Object.assign(ht, {
            endsParent: !0
          })]
        }, tt.relevance = 0, delete ht.beforeMatch
      },
      ct = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function zt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Lt = Object.create(null);
      return "string" === typeof tt ? Rt(ht, tt.split(" ")) : Array.isArray(tt) ? Rt(ht, tt) : Object.keys(tt).forEach((function(ht) {
        Object.assign(Lt, zt(tt[ht], pt, ht))
      })), Lt;

      function Rt(tt, ht) {
        pt && (ht = ht.map((tt => tt.toLowerCase()))), ht.forEach((function(pt) {
          const ht = pt.split("|");
          Lt[ht[0]] = [tt, Et(ht[0], ht[1])]
        }))
      }
    }

    function Et(tt, pt) {
      return pt ? Number(pt) : function(tt) {
        return ct.includes(tt.toLowerCase())
      }(tt) ? 0 : 1
    }
    const St = {},
      Jt = tt => {
        console.error(tt)
      },
      tp = function(tt) {
        for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
        console.log(`WARN: ${tt}`, ...ht)
      },
      pp = (tt, pt) => {
        St[`${tt}/${pt}`] || (console.log(`Deprecated as of ${tt}. ${pt}`), St[`${tt}/${pt}`] = !0)
      },
      hp = new Error;

    function Lp(tt, pt, ht) {
      let {
        key: Lt
      } = ht, Rt = 0;
      const At = tt[Lt],
        bt = {},
        Ut = {};
      for (let Gt = 1; Gt <= pt.length; Gt++) Ut[Gt + Rt] = At[Gt], bt[Gt + Rt] = !0, Rt += Kt(pt[Gt - 1]);
      tt[Lt] = Ut, tt[Lt]._emit = bt, tt[Lt]._multi = !0
    }

    function Rp(tt) {
      ! function(tt) {
        tt.scope && "object" === typeof tt.scope && null !== tt.scope && (tt.beginScope = tt.scope, delete tt.scope)
      }(tt), "string" === typeof tt.beginScope && (tt.beginScope = {
          _wrap: tt.beginScope
        }), "string" === typeof tt.endScope && (tt.endScope = {
          _wrap: tt.endScope
        }),
        function(tt) {
          if (Array.isArray(tt.Mm)) {
            if (tt.skip || tt.excludeBegin || tt.returnBegin) throw Jt("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), hp;
            if ("object" !== typeof tt.beginScope || null === tt.beginScope) throw Jt("beginScope must be object"), hp;
            Lp(tt, tt.Mm, {
              key: "beginScope"
            }), tt.Mm = qt(tt.Mm, {
              joinWith: ""
            })
          }
        }(tt),
        function(tt) {
          if (Array.isArray(tt.end)) {
            if (tt.skip || tt.excludeEnd || tt.returnEnd) throw Jt("skip, excludeEnd, returnEnd not compatible with endScope: {}"), hp;
            if ("object" !== typeof tt.endScope || null === tt.endScope) throw Jt("endScope must be object"), hp;
            Lp(tt, tt.end, {
              key: "endScope"
            }), tt.end = qt(tt.end, {
              joinWith: ""
            })
          }
        }(tt)
    }

    function Ap(tt) {
      function pt(pt, ht) {
        return new RegExp(kt(pt), "m" + (tt.case_insensitive ? "i" : "") + (tt.unicodeRegex ? "u" : "") + (ht ? "g" : ""))
      }
      class ht {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(tt, pt) {
          pt.position = this.position++, this.matchIndexes[this.matchAt] = pt, this.regexes.push([pt, tt]), this.matchAt += Kt(tt) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const tt = this.regexes.map((tt => tt[1]));
          this.matcherRe = pt(qt(tt, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(tt) {
          this.matcherRe.lastIndex = this.lastIndex;
          const pt = this.matcherRe.exec(tt);
          if (!pt) return null;
          const ht = pt.findIndex(((tt, pt) => pt > 0 && void 0 !== tt)),
            Lt = this.matchIndexes[ht];
          return pt.splice(0, ht), Object.assign(pt, Lt)
        }
      }
      class Lt {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(tt) {
          if (this.multiRegexes[tt]) return this.multiRegexes[tt];
          const pt = new ht;
          return this.rules.slice(tt).forEach((tt => {
            let [ht, Lt] = tt;
            return pt.addRule(ht, Lt)
          })), pt.compile(), this.multiRegexes[tt] = pt, pt
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(tt, pt) {
          this.rules.push([tt, pt]), "Mm" === pt.type && this.count++
        }
        exec(tt) {
          const pt = this.getMatcher(this.regexIndex);
          pt.lastIndex = this.lastIndex;
          let ht = pt.exec(tt);
          if (this.resumingScanAtSamePosition())
            if (ht && ht.index === this.lastIndex);
            else {
              const pt = this.getMatcher(0);
              pt.lastIndex = this.lastIndex + 1, ht = pt.exec(tt)
            } return ht && (this.regexIndex += ht.position + 1, this.regexIndex === this.count && this.considerAll()), ht
        }
      }
      if (tt.compilerExtensions || (tt.compilerExtensions = []), tt.contains && tt.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return tt.classNameAliases = Rt(tt.classNameAliases || {}),
        function ht(At, bt) {
          const Ut = At;
          if (At.isCompiled) return Ut;
          [yt, xt, Rp, Vt].forEach((tt => tt(At, bt))), tt.compilerExtensions.forEach((tt => tt(At, bt))), At.__beforeBegin = null, [Nt, wt, Ht].forEach((tt => tt(At, bt))), At.isCompiled = !0;
          let Gt = null;
          return "object" === typeof At.keywords && At.keywords.$pattern && (At.keywords = Object.assign({}, At.keywords), Gt = At.keywords.$pattern, delete At.keywords.$pattern), Gt = Gt || /\w+/, At.keywords && (At.keywords = zt(At.keywords, tt.case_insensitive)), Ut.keywordPatternRe = pt(Gt, !0), bt && (At.Mm || (At.Mm = /\B|\b/), Ut.beginRe = pt(Ut.Mm), At.end || At.endsWithParent || (At.end = /\B|\b/), At.end && (Ut.endRe = pt(Ut.end)), Ut.terminatorEnd = kt(Ut.end) || "", At.endsWithParent && bt.terminatorEnd && (Ut.terminatorEnd += (At.end ? "|" : "") + bt.terminatorEnd)), At.illegal && (Ut.illegalRe = pt(At.illegal)), At.contains || (At.contains = []), At.contains = [].concat(...At.contains.map((function(tt) {
            return function(tt) {
              tt.variants && !tt.cachedVariants && (tt.cachedVariants = tt.variants.map((function(pt) {
                return Rt(tt, {
                  variants: null
                }, pt)
              })));
              if (tt.cachedVariants) return tt.cachedVariants;
              if (bp(tt)) return Rt(tt, {
                starts: tt.starts ? Rt(tt.starts) : null
              });
              if (Object.isFrozen(tt)) return Rt(tt);
              return tt
            }("self" === tt ? At : tt)
          }))), At.contains.forEach((function(tt) {
            ht(tt, Ut)
          })), At.starts && ht(At.starts, bt), Ut.matcher = function(tt) {
            const pt = new Lt;
            return tt.contains.forEach((tt => pt.addRule(tt.Mm, {
              rule: tt,
              type: "Mm"
            }))), tt.terminatorEnd && pt.addRule(tt.terminatorEnd, {
              type: "end"
            }), tt.illegal && pt.addRule(tt.illegal, {
              type: "illegal"
            }), pt
          }(Ut), Ut
        }(tt)
    }

    function bp(tt) {
      return !!tt && (tt.endsWithParent || bp(tt.starts))
    }
    class Up extends Error {
      constructor(tt, pt) {
        super(tt), this.name = "HTMLInjectionError", this.html = pt
      }
    }
    const Gp = Lt,
      ep = Rt,
      kp = Symbol("nomatch"),
      mp = function(tt) {
        const Lt = Object.create(null),
          Rt = Object.create(null),
          At = [];
        let bt = !0;
        const Ut = "Could not find the language '{}', did you forget to load/include a language module?",
          Gt = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let kt = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: et
        };

        function Kt(tt) {
          return kt.noHighlightRe.test(tt)
        }

        function it(tt, pt, ht) {
          let Lt = "",
            Rt = "";
          "object" === typeof pt ? (Lt = tt, ht = pt.ignoreIllegals, Rt = pt.language) : (pp("10.7.0", "highlight(lang, code, ...args) has been deprecated."), pp("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Rt = tt, Lt = pt), void 0 === ht && (ht = !0);
          const At = {
            code: Lt,
            language: Rt
          };
          Ct("before:highlight", At);
          const bt = At.result ? At.result : qt(At.language, At.code, ht);
          return bt.code = At.code, Ct("after:highlight", bt), bt
        }

        function qt(tt, pt, Rt, At) {
          const Gt = Object.create(null);

          function et() {
            if (!Ct.keywords) return void lt.addText(Xt);
            let tt = 0;
            Ct.keywordPatternRe.lastIndex = 0;
            let pt = Ct.keywordPatternRe.exec(Xt),
              ht = "";
            for (; pt;) {
              ht += Xt.substring(tt, pt.index);
              const Rt = Yt.case_insensitive ? pt[0].toLowerCase() : pt[0],
                At = (Lt = Rt, Ct.keywords[Lt]);
              if (At) {
                const [tt, Lt] = At;
                if (lt.addText(ht), ht = "", Gt[Rt] = (Gt[Rt] || 0) + 1, Gt[Rt] <= 7 && (st += Lt), tt.startsWith("_")) ht += pt[0];
                else {
                  const ht = Yt.classNameAliases[tt] || tt;
                  Tt(pt[0], ht)
                }
              } else ht += pt[0];
              tt = Ct.keywordPatternRe.lastIndex, pt = Ct.keywordPatternRe.exec(Xt)
            }
            var Lt;
            ht += Xt.substring(tt), lt.addText(ht)
          }

          function mt() {
            null != Ct.subLanguage ? function() {
              if ("" === Xt) return;
              let tt = null;
              if ("string" === typeof Ct.subLanguage) {
                if (!Lt[Ct.subLanguage]) return void lt.addText(Xt);
                tt = qt(Ct.subLanguage, Xt, !0, jt[Ct.subLanguage]), jt[Ct.subLanguage] = tt._top
              } else tt = ot(Xt, Ct.subLanguage.length ? Ct.subLanguage : null);
              Ct.relevance > 0 && (st += tt.relevance), lt.__addSublanguage(tt._emitter, tt.language)
            }() : et(), Xt = ""
          }

          function Tt(tt, pt) {
            "" !== tt && (lt.startScope(pt), lt.addText(tt), lt.endScope())
          }

          function Ot(tt, pt) {
            let ht = 1;
            const Lt = pt.length - 1;
            for (; ht <= Lt;) {
              if (!tt._emit[ht]) {
                ht++;
                continue
              }
              const Lt = Yt.classNameAliases[tt[ht]] || tt[ht],
                Rt = pt[ht];
              Lt ? Tt(Rt, Lt) : (Xt = Rt, et(), Xt = ""), ht++
            }
          }

          function rt(tt, pt) {
            return tt.scope && "string" === typeof tt.scope && lt.openNode(Yt.classNameAliases[tt.scope] || tt.scope), tt.beginScope && (tt.beginScope._wrap ? (Tt(Xt, Yt.classNameAliases[tt.beginScope._wrap] || tt.beginScope._wrap), Xt = "") : tt.beginScope._multi && (Ot(tt.beginScope, pt), Xt = "")), Ct = Object.create(tt, {
              parent: {
                value: Ct
              }
            }), Ct
          }

          function ft(tt, pt, Lt) {
            let Rt = function(tt, pt) {
              const ht = tt && tt.exec(pt);
              return ht && 0 === ht.index
            }(tt.endRe, Lt);
            if (Rt) {
              if (tt["on:end"]) {
                const Lt = new ht(tt);
                tt["on:end"](pt, Lt), Lt.isMatchIgnored && (Rt = !1)
              }
              if (Rt) {
                for (; tt.endsParent && tt.parent;) tt = tt.parent;
                return tt
              }
            }
            if (tt.endsWithParent) return ft(tt.parent, pt, Lt)
          }

          function Kt(tt) {
            return 0 === Ct.matcher.regexIndex ? (Xt += tt[0], 1) : (ut = !0, 0)
          }

          function it(tt) {
            const ht = tt[0],
              Lt = pt.substring(tt.index),
              Rt = ft(Ct, tt, Lt);
            if (!Rt) return kp;
            const At = Ct;
            Ct.endScope && Ct.endScope._wrap ? (mt(), Tt(ht, Ct.endScope._wrap)) : Ct.endScope && Ct.endScope._multi ? (mt(), Ot(Ct.endScope, tt)) : At.skip ? Xt += ht : (At.returnEnd || At.excludeEnd || (Xt += ht), mt(), At.excludeEnd && (Xt = ht));
            do {
              Ct.scope && lt.closeNode(), Ct.skip || Ct.subLanguage || (st += Ct.relevance), Ct = Ct.parent
            } while (Ct !== Rt.parent);
            return Rt.starts && rt(Rt.starts, tt), At.returnEnd ? 0 : ht.length
          }
          let It = {};

          function Qt(Lt, At) {
            const Ut = At && At[0];
            if (Xt += Lt, null == Ut) return mt(), 0;
            if ("Mm" === It.type && "end" === At.type && It.index === At.index && "" === Ut) {
              if (Xt += pt.slice(At.index, At.index + 1), !bt) {
                const pt = new Error(`0 width match regex (${tt})`);
                throw pt.languageName = tt, pt.badRule = It.rule, pt
              }
              return 1
            }
            if (It = At, "Mm" === At.type) return function(tt) {
              const pt = tt[0],
                Lt = tt.rule,
                Rt = new ht(Lt),
                At = [Lt.__beforeBegin, Lt["on:begin"]];
              for (const ht of At)
                if (ht && (ht(tt, Rt), Rt.isMatchIgnored)) return Kt(pt);
              return Lt.skip ? Xt += pt : (Lt.excludeBegin && (Xt += pt), mt(), Lt.returnBegin || Lt.excludeBegin || (Xt = pt)), rt(Lt, tt), Lt.returnBegin ? 0 : pt.length
            }(At);
            if ("illegal" === At.type && !Rt) {
              const tt = new Error('Illegal lexeme "' + Ut + '" for mode "' + (Ct.scope || "<unnamed>") + '"');
              throw tt.mode = Ct, tt
            }
            if ("end" === At.type) {
              const tt = it(At);
              if (tt !== kp) return tt
            }
            if ("illegal" === At.type && "" === Ut) return Xt += "\n", 1;
            if (Wt > 1e5 && Wt > 3 * At.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Xt += Ut, Ut.length
          }
          const Yt = Bt(tt);
          if (!Yt) throw Jt(Ut.replace("{}", tt)), new Error('Unknown language: "' + tt + '"');
          const Dt = Ap(Yt);
          let Mt = "",
            Ct = At || Dt;
          const jt = {},
            lt = new kt.__emitter(kt);
          ! function() {
            const tt = [];
            for (let pt = Ct; pt !== Yt; pt = pt.parent) pt.scope && tt.unshift(pt.scope);
            tt.forEach((tt => lt.openNode(tt)))
          }();
          let Xt = "",
            st = 0,
            dt = 0,
            Wt = 0,
            ut = !1;
          try {
            if (Yt.__emitTokens) Yt.__emitTokens(pt, lt);
            else {
              for (Ct.matcher.considerAll();;) {
                Wt++, ut ? ut = !1 : Ct.matcher.considerAll(), Ct.matcher.lastIndex = dt;
                const tt = Ct.matcher.exec(pt);
                if (!tt) break;
                const ht = Qt(pt.substring(dt, tt.index), tt);
                dt = tt.index + ht
              }
              Qt(pt.substring(dt))
            }
            return lt.finalize(), Mt = lt.toHTML(), {
              language: tt,
              value: Mt,
              relevance: st,
              illegal: !1,
              _emitter: lt,
              _top: Ct
            }
          } catch (Pt) {
            if (Pt.message && Pt.message.includes("Illegal")) return {
              language: tt,
              value: Gp(pt),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Pt.message,
                index: dt,
                context: pt.slice(dt - 100, dt + 100),
                mode: Pt.mode,
                resultSoFar: Mt
              },
              _emitter: lt
            };
            if (bt) return {
              language: tt,
              value: Gp(pt),
              illegal: !1,
              relevance: 0,
              errorRaised: Pt,
              _emitter: lt,
              _top: Ct
            };
            throw Pt
          }
        }

        function ot(tt, pt) {
          pt = pt || kt.languages || Object.keys(Lt);
          const ht = function(tt) {
              const pt = {
                value: Gp(tt),
                illegal: !1,
                relevance: 0,
                _top: Gt,
                _emitter: new kt.__emitter(kt)
              };
              return pt._emitter.addText(tt), pt
            }(tt),
            Rt = pt.filter(Bt).filter(Mt).map((pt => qt(pt, tt, !1)));
          Rt.unshift(ht);
          const At = Rt.sort(((tt, pt) => {
              if (tt.relevance !== pt.relevance) return pt.relevance - tt.relevance;
              if (tt.language && pt.language) {
                if (Bt(tt.language).supersetOf === pt.language) return 1;
                if (Bt(pt.language).supersetOf === tt.language) return -1
              }
              return 0
            })),
            [bt, Ut] = At,
            et = bt;
          return et.secondBest = Ut, et
        }

        function It(tt) {
          let pt = null;
          const ht = function(tt) {
            let pt = tt.className + " ";
            pt += tt.parentNode ? tt.parentNode.className : "";
            const ht = kt.languageDetectRe.exec(pt);
            if (ht) {
              const pt = Bt(ht[1]);
              return pt || (tp(Ut.replace("{}", ht[1])), tp("Falling back to no-highlight mode for this block.", tt)), pt ? ht[1] : "no-highlight"
            }
            return pt.split(/\s+/).find((tt => Kt(tt) || Bt(tt)))
          }(tt);
          if (Kt(ht)) return;
          if (Ct("before:highlightElement", {
              el: tt,
              language: ht
            }), tt.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", tt);
          if (tt.children.length > 0 && (kt.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(tt)), kt.throwUnescapedHTML)) {
            throw new Up("One of your code blocks includes unescaped HTML.", tt.innerHTML)
          }
          pt = tt;
          const Lt = pt.textContent,
            At = ht ? it(Lt, {
              language: ht,
              ignoreIllegals: !0
            }) : ot(Lt);
          tt.innerHTML = At.value, tt.dataset.highlighted = "yes",
            function(tt, pt, ht) {
              const Lt = pt && Rt[pt] || ht;
              tt.classList.add("hljs"), tt.classList.add(`language-${Lt}`)
            }(tt, ht, At.language), tt.result = {
              language: At.language,
              re: At.relevance,
              relevance: At.relevance
            }, At.secondBest && (tt.secondBest = {
              language: At.secondBest.language,
              relevance: At.secondBest.relevance
            }), Ct("after:highlightElement", {
              el: tt,
              result: At,
              text: Lt
            })
        }
        let Qt = !1;

        function Yt() {
          if ("loading" === document.readyState) return Qt || window.addEventListener("DOMContentLoaded", (function() {
            Yt()
          }), !1), void(Qt = !0);
          document.querySelectorAll(kt.cssSelector).forEach(It)
        }

        function Bt(tt) {
          return tt = (tt || "").toLowerCase(), Lt[tt] || Lt[Rt[tt]]
        }

        function Dt(tt, pt) {
          let {
            languageName: ht
          } = pt;
          "string" === typeof tt && (tt = [tt]), tt.forEach((tt => {
            Rt[tt.toLowerCase()] = ht
          }))
        }

        function Mt(tt) {
          const pt = Bt(tt);
          return pt && !pt.disableAutodetect
        }

        function Ct(tt, pt) {
          const ht = tt;
          At.forEach((function(tt) {
            tt[ht] && tt[ht](pt)
          }))
        }
        Object.assign(tt, {
          highlight: it,
          highlightAuto: ot,
          highlightAll: Yt,
          highlightElement: It,
          highlightBlock: function(tt) {
            return pp("10.7.0", "highlightBlock will be removed entirely in v12.0"), pp("10.7.0", "Please use highlightElement now."), It(tt)
          },
          configure: function(tt) {
            kt = ep(kt, tt)
          },
          initHighlighting: () => {
            Yt(), pp("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Yt(), pp("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(pt, ht) {
            let Rt = null;
            try {
              Rt = ht(tt)
            } catch (At) {
              if (Jt("Language definition for '{}' could not be registered.".replace("{}", pt)), !bt) throw At;
              Jt(At), Rt = Gt
            }
            Rt.name || (Rt.name = pt), Lt[pt] = Rt, Rt.rawDefinition = ht.bind(null, tt), Rt.aliases && Dt(Rt.aliases, {
              languageName: pt
            })
          },
          unregisterLanguage: function(tt) {
            delete Lt[tt];
            for (const pt of Object.keys(Rt)) Rt[pt] === tt && delete Rt[pt]
          },
          listLanguages: function() {
            return Object.keys(Lt)
          },
          getLanguage: Bt,
          registerAliases: Dt,
          autoDetection: Mt,
          inherit: ep,
          addPlugin: function(tt) {
            ! function(tt) {
              tt["before:highlightBlock"] && !tt["before:highlightElement"] && (tt["before:highlightElement"] = pt => {
                tt["before:highlightBlock"](Object.assign({
                  block: pt.el
                }, pt))
              }), tt["after:highlightBlock"] && !tt["after:highlightElement"] && (tt["after:highlightElement"] = pt => {
                tt["after:highlightBlock"](Object.assign({
                  block: pt.el
                }, pt))
              })
            }(tt), At.push(tt)
          },
          removePlugin: function(tt) {
            const pt = At.indexOf(tt); - 1 !== pt && At.splice(pt, 1)
          }
        }), tt.debugMode = function() {
          bt = !1
        }, tt.safeMode = function() {
          bt = !0
        }, tt.versionString = "11.11.1", tt.regex = {
          concat: rt,
          lookahead: mt,
          either: ft,
          optional: Ot,
          anyNumberOfTimes: Tt
        };
        for (const ht in vt) "object" === typeof vt[ht] && pt(vt[ht]);
        return Object.assign(tt, vt), tt
      },
      Tp = mp({});
    Tp.newInstance = () => mp({}), tt.exports = Tp, Tp.HighlightJS = Tp, Tp.default = Tp
  },
  7069: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = ht(7076)
  },
  7081: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    const Lt = "[A-Za-z$_][0-9A-Za-z$_]*",
      Rt = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      At = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ut = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      et = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      kt = [].concat(Gt, bt, Ut);

    function mt(tt) {
      const pt = tt.regex,
        ht = Lt,
        mt = "<>",
        Tt = "</>",
        Ot = {
          Mm: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, pt) => {
            const ht = tt[0].length + tt.index,
              Lt = tt.input[ht];
            if ("<" === Lt || "," === Lt) return void pt.ignoreMatch();
            let Rt;
            ">" === Lt && (((tt, pt) => {
              let {
                after: ht
              } = pt;
              const Lt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(Lt, ht)
            })(tt, {
              after: ht
            }) || pt.ignoreMatch());
            const At = tt.input.substring(ht);
            ((Rt = At.match(/^\s*=/)) || (Rt = At.match(/^\s+extends\s+/)) && 0 === Rt.index) && pt.ignoreMatch()
          }
        },
        rt = {
          $pattern: Lt,
          keyword: Rt,
          literal: At,
          built_in: kt,
          "variable.language": et
        },
        ft = "[0-9](_?[0-9])*",
        Kt = `\\.(${ft})`,
        it = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qt = {
          className: "number",
          variants: [{
            Mm: `(\\b(${it})((${Kt})|\\.)?|(${Kt}))[eE][+-]?(${ft})\\b`
          }, {
            Mm: `\\b(${it})\\b((${Kt})\\b|\\.)?|(${Kt})\\b`
          }, {
            Mm: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Mm: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Mm: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Mm: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Mm: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ot = {
          className: "subst",
          Mm: "\\$\\{",
          end: "\\}",
          keywords: rt,
          contains: []
        },
        It = {
          Mm: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "xml"
          }
        },
        Qt = {
          Mm: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "css"
          }
        },
        Yt = {
          Mm: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "graphql"
          }
        },
        Bt = {
          className: "string",
          Mm: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, ot]
        },
        Dt = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Mm: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Mm: "@[A-Za-z]+"
              }, {
                className: "type",
                Mm: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Mm: ht + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Mm: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        Mt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, It, Qt, Yt, Bt, {
          match: /\$\d+/
        }, qt];
      ot.contains = Mt.concat({
        Mm: /\{/,
        end: /\}/,
        keywords: rt,
        contains: ["self"].concat(Mt)
      });
      const Ct = [].concat(Dt, ot.contains),
        jt = Ct.concat([{
          Mm: /(\s*)\(/,
          end: /\)/,
          keywords: rt,
          contains: ["self"].concat(Ct)
        }]),
        lt = {
          className: "params",
          Mm: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: rt,
          contains: jt
        },
        Xt = {
          variants: [{
            match: [/class/, /\s+/, ht, /\s+/, /extends/, /\s+/, pt.concat(ht, "(", pt.concat(/\./, ht), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, ht],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        st = {
          relevance: 0,
          match: pt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bt, ...Ut]
          }
        },
        dt = {
          variants: [{
            match: [/function/, /\s+/, ht, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [lt],
          illegal: /%/
        };
      const Wt = {
        match: pt.concat(/\b/, (ut = [...Gt, "super", "import"].map((tt => `${tt}\\s*\\(`)), pt.concat("(?!", ut.join("|"), ")")), ht, pt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var ut;
      const Pt = {
          Mm: pt.concat(/\./, pt.lookahead(pt.concat(ht, /(?![0-9A-Za-z$_(])/))),
          end: ht,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        gt = {
          match: [/get|set/, /\s+/, ht, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Mm: /\(\)/
          }, lt]
        },
        Ft = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        nt = {
          match: [/const|var|let/, /\s+/, ht, /\s*/, /=\s*/, /(async\s*)?/, pt.lookahead(Ft)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [lt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: rt,
        exports: {
          PARAMS_CONTAINS: jt,
          CLASS_REFERENCE: st
        },
        illegal: /#(?![$_A-z])/,
        contains: [tt.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Mm: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, It, Qt, Yt, Bt, Dt, {
          match: /\$\d+/
        }, qt, st, {
          scope: "attr",
          match: ht + pt.lookahead(":"),
          relevance: 0
        }, nt, {
          Mm: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Dt, tt.REGEXP_MODE, {
            className: "function",
            Mm: Ft,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Mm: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Mm: /\(\s*\)/,
                skip: !0
              }, {
                Mm: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: rt,
                contains: jt
              }]
            }]
          }, {
            Mm: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Mm: mt,
              end: Tt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Mm: Ot.Mm,
              "on:begin": Ot.isTrulyOpeningTag,
              end: Ot.end
            }],
            subLanguage: "xml",
            contains: [{
              Mm: Ot.Mm,
              end: Ot.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, dt, {
          beginKeywords: "while if switch catch for"
        }, {
          Mm: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [lt, tt.inherit(tt.TITLE_MODE, {
            Mm: ht,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Pt, {
          match: "\\$" + ht,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [lt]
        }, Wt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Xt, gt, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7087: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt
    });
    const Lt = "[A-Za-z$_][0-9A-Za-z$_]*",
      Rt = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      At = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ut = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      et = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      kt = [].concat(Gt, bt, Ut);

    function mt(tt) {
      const pt = tt.regex,
        ht = Lt,
        mt = "<>",
        Tt = "</>",
        Ot = {
          Mm: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, pt) => {
            const ht = tt[0].length + tt.index,
              Lt = tt.input[ht];
            if ("<" === Lt || "," === Lt) return void pt.ignoreMatch();
            let Rt;
            ">" === Lt && (((tt, pt) => {
              let {
                after: ht
              } = pt;
              const Lt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(Lt, ht)
            })(tt, {
              after: ht
            }) || pt.ignoreMatch());
            const At = tt.input.substring(ht);
            ((Rt = At.match(/^\s*=/)) || (Rt = At.match(/^\s+extends\s+/)) && 0 === Rt.index) && pt.ignoreMatch()
          }
        },
        rt = {
          $pattern: Lt,
          keyword: Rt,
          literal: At,
          built_in: kt,
          "variable.language": et
        },
        ft = "[0-9](_?[0-9])*",
        Kt = `\\.(${ft})`,
        it = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        qt = {
          className: "number",
          variants: [{
            Mm: `(\\b(${it})((${Kt})|\\.)?|(${Kt}))[eE][+-]?(${ft})\\b`
          }, {
            Mm: `\\b(${it})\\b((${Kt})\\b|\\.)?|(${Kt})\\b`
          }, {
            Mm: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Mm: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Mm: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Mm: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Mm: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        ot = {
          className: "subst",
          Mm: "\\$\\{",
          end: "\\}",
          keywords: rt,
          contains: []
        },
        It = {
          Mm: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "xml"
          }
        },
        Qt = {
          Mm: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "css"
          }
        },
        Yt = {
          Mm: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, ot],
            subLanguage: "graphql"
          }
        },
        Bt = {
          className: "string",
          Mm: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, ot]
        },
        Dt = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Mm: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Mm: "@[A-Za-z]+"
              }, {
                className: "type",
                Mm: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Mm: ht + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Mm: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        Mt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, It, Qt, Yt, Bt, {
          match: /\$\d+/
        }, qt];
      ot.contains = Mt.concat({
        Mm: /\{/,
        end: /\}/,
        keywords: rt,
        contains: ["self"].concat(Mt)
      });
      const Ct = [].concat(Dt, ot.contains),
        jt = Ct.concat([{
          Mm: /(\s*)\(/,
          end: /\)/,
          keywords: rt,
          contains: ["self"].concat(Ct)
        }]),
        lt = {
          className: "params",
          Mm: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: rt,
          contains: jt
        },
        Xt = {
          variants: [{
            match: [/class/, /\s+/, ht, /\s+/, /extends/, /\s+/, pt.concat(ht, "(", pt.concat(/\./, ht), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, ht],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        st = {
          relevance: 0,
          match: pt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bt, ...Ut]
          }
        },
        dt = {
          variants: [{
            match: [/function/, /\s+/, ht, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [lt],
          illegal: /%/
        };
      const Wt = {
        match: pt.concat(/\b/, (ut = [...Gt, "super", "import"].map((tt => `${tt}\\s*\\(`)), pt.concat("(?!", ut.join("|"), ")")), ht, pt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var ut;
      const Pt = {
          Mm: pt.concat(/\./, pt.lookahead(pt.concat(ht, /(?![0-9A-Za-z$_(])/))),
          end: ht,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        gt = {
          match: [/get|set/, /\s+/, ht, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Mm: /\(\)/
          }, lt]
        },
        Ft = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        nt = {
          match: [/const|var|let/, /\s+/, ht, /\s*/, /=\s*/, /(async\s*)?/, pt.lookahead(Ft)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [lt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: rt,
        exports: {
          PARAMS_CONTAINS: jt,
          CLASS_REFERENCE: st
        },
        illegal: /#(?![$_A-z])/,
        contains: [tt.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Mm: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, It, Qt, Yt, Bt, Dt, {
          match: /\$\d+/
        }, qt, st, {
          scope: "attr",
          match: ht + pt.lookahead(":"),
          relevance: 0
        }, nt, {
          Mm: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Dt, tt.REGEXP_MODE, {
            className: "function",
            Mm: Ft,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Mm: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Mm: /\(\s*\)/,
                skip: !0
              }, {
                Mm: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: rt,
                contains: jt
              }]
            }]
          }, {
            Mm: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Mm: mt,
              end: Tt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Mm: Ot.Mm,
              "on:begin": Ot.isTrulyOpeningTag,
              end: Ot.end
            }],
            subLanguage: "xml",
            contains: [{
              Mm: Ot.Mm,
              end: Ot.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, dt, {
          beginKeywords: "while if switch catch for"
        }, {
          Mm: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [lt, tt.inherit(tt.TITLE_MODE, {
            Mm: ht,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Pt, {
          match: "\\$" + ht,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [lt]
        }, Wt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Xt, gt, {
          match: /\$[(.]/
        }]
      }
    }

    function Tt(tt) {
      const pt = tt.regex,
        ht = mt(tt),
        bt = Lt,
        Ut = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Gt = {
          Mm: [/namespace/, /\s+/, tt.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Tt = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Ut
          },
          contains: [ht.exports.CLASS_REFERENCE]
        },
        Ot = {
          $pattern: Lt,
          keyword: Rt.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: At,
          built_in: kt.concat(Ut),
          "variable.language": et
        },
        rt = {
          className: "meta",
          Mm: "@" + bt
        },
        ft = (tt, pt, ht) => {
          const Lt = tt.contains.findIndex((tt => tt.label === pt));
          if (-1 === Lt) throw new Error("can not find mode to replace");
          tt.contains.splice(Lt, 1, ht)
        };
      Object.assign(ht.keywords, Ot), ht.exports.PARAMS_CONTAINS.push(rt);
      const Kt = ht.contains.find((tt => "attr" === tt.scope)),
        it = Object.assign({}, Kt, {
          match: pt.concat(bt, pt.lookahead(/\s*\?:/))
        });
      ht.exports.PARAMS_CONTAINS.push([ht.exports.CLASS_REFERENCE, Kt, it]), ht.contains = ht.contains.concat([rt, Gt, Tt, it]), ft(ht, "shebang", tt.SHEBANG()), ft(ht, "use_strict", {
        className: "meta",
        relevance: 10,
        Mm: /^\s*['"]use strict['"]/
      });
      return ht.contains.find((tt => "func.def" === tt.label)).relevance = 0, Object.assign(ht, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), ht
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);