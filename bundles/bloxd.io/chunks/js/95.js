export const id = 95;
export const ids = [95];
export const modules = {
  5522: tt => {
    function jt(tt) {
      return tt instanceof Map ? tt.clear = tt.delete = tt.set = function() {
        throw new Error("map is read-only")
      } : tt instanceof Set && (tt.add = tt.clear = tt.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(tt), Object.getOwnPropertyNames(tt).forEach((bt => {
        const dt = tt[bt],
          qt = typeof dt;
        "object" !== qt && "function" !== qt || Object.isFrozen(dt) || jt(dt)
      })), tt
    }
    class bt {
      constructor(tt) {
        void 0 === tt.data && (tt.data = {}), this.data = tt.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function dt(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function qt(tt) {
      const jt = Object.create(null);
      for (const Kt in tt) jt[Kt] = tt[Kt];
      for (var bt = arguments.length, dt = new Array(bt > 1 ? bt - 1 : 0), qt = 1; qt < bt; qt++) dt[qt - 1] = arguments[qt];
      return dt.forEach((function(tt) {
        for (const bt in tt) jt[bt] = tt[bt]
      })), jt
    }
    const Kt = tt => !!tt.scope;
    class Wt {
      constructor(tt, jt) {
        this.buffer = "", this.classPrefix = jt.classPrefix, tt.walk(this)
      }
      addText(tt) {
        this.buffer += dt(tt)
      }
      openNode(tt) {
        if (!Kt(tt)) return;
        const jt = ((tt, jt) => {
          let {
            prefix: bt
          } = jt;
          if (tt.startsWith("language:")) return tt.replace("language:", "language-");
          if (tt.includes(".")) {
            const jt = tt.split(".");
            return [`${bt}${jt.shift()}`, ...jt.map(((tt, jt) => `${tt}${"_".repeat(jt+1)}`))].join(" ")
          }
          return `${bt}${tt}`
        })(tt.scope, {
          prefix: this.classPrefix
        });
        this.span(jt)
      }
      closeNode(tt) {
        Kt(tt) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(tt) {
        this.buffer += `<span class="${tt}">`
      }
    }
    const Dt = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jt = {
        children: []
      };
      return Object.assign(jt, tt), jt
    };
    class Qt {
      constructor() {
        this.oB = Dt(), this.stack = [this.oB]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.oB
      }
      add(tt) {
        this.top.children.push(tt)
      }
      openNode(tt) {
        const jt = Dt({
          scope: tt
        });
        this.add(jt), this.stack.push(jt)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.oB, null, 4)
      }
      walk(tt) {
        return this.constructor._walk(tt, this.oB)
      }
      static _walk(tt, jt) {
        return "string" === typeof jt ? tt.addText(jt) : jt.children && (tt.openNode(jt), jt.children.forEach((jt => this._walk(tt, jt))), tt.closeNode(jt)), tt
      }
      static _collapse(tt) {
        "string" !== typeof tt && tt.children && (tt.children.every((tt => "string" === typeof tt)) ? tt.children = [tt.children.join("")] : tt.children.forEach((tt => {
          Qt._collapse(tt)
        })))
      }
    }
    class Ct extends Qt {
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
      __addSublanguage(tt, jt) {
        const bt = tt.root;
        jt && (bt.scope = `language:${jt}`), this.add(bt)
      }
      toHTML() {
        return new Wt(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Jt(tt) {
      return tt ? "string" === typeof tt ? tt : tt.source : null
    }

    function Vt(tt) {
      return Tt("(?=", tt, ")")
    }

    function pt(tt) {
      return Tt("(?:", tt, ")*")
    }

    function It(tt) {
      return Tt("(?:", tt, ")?")
    }

    function Tt() {
      for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
      return jt.map((tt => Jt(tt))).join("")
    }

    function nt() {
      for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
      const dt = function(tt) {
        const jt = tt[tt.length - 1];
        return "object" === typeof jt && jt.constructor === Object ? (tt.splice(tt.length - 1, 1), jt) : {}
      }(jt);
      return "(" + (dt.capture ? "" : "?:") + jt.map((tt => Jt(tt))).join("|") + ")"
    }

    function ot(tt) {
      return new RegExp(tt.toString() + "|").exec("").length - 1
    }
    const rt = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function it(tt, jt) {
      let {
        joinWith: bt
      } = jt, dt = 0;
      return tt.map((tt => {
        dt += 1;
        const jt = dt;
        let bt = Jt(tt),
          qt = "";
        for (; bt.length > 0;) {
          const tt = rt.exec(bt);
          if (!tt) {
            qt += bt;
            break
          }
          qt += bt.substring(0, tt.index), bt = bt.substring(tt.index + tt[0].length), "\\" === tt[0][0] && tt[1] ? qt += "\\" + String(Number(tt[1]) + jt) : (qt += tt[0], "(" === tt[0] && dt++)
        }
        return qt
      })).map((tt => `(${tt})`)).join(bt)
    }
    const Rt = "[a-zA-Z]\\w*",
      zt = "[a-zA-Z_]\\w*",
      lt = "\\b\\d+(\\.\\d+)?",
      Bt = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Yt = "\\b(0b[01]+)",
      Nt = {
        IJ: "\\\\[\\s\\S]",
        relevance: 0
      },
      vt = {
        scope: "string",
        IJ: "'",
        end: "'",
        illegal: "\\n",
        contains: [Nt]
      },
      Ot = {
        scope: "string",
        IJ: '"',
        end: '"',
        illegal: "\\n",
        contains: [Nt]
      },
      St = function(tt, jt) {
        const bt = qt({
          scope: "comment",
          IJ: tt,
          end: jt,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        bt.contains.push({
          scope: "doctag",
          IJ: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const dt = nt("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return bt.contains.push({
          IJ: Tt(/[ ]+/, "(", dt, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), bt
      },
      Mt = St("//", "$"),
      Ht = St("/\\*", "\\*/"),
      ct = St("#", "$"),
      st = {
        scope: "number",
        IJ: lt,
        relevance: 0
      },
      mt = {
        scope: "number",
        IJ: Bt,
        relevance: 0
      },
      et = {
        scope: "number",
        IJ: Yt,
        relevance: 0
      },
      Ut = {
        scope: "regexp",
        IJ: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Nt, {
          IJ: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Nt]
        }]
      },
      Gt = {
        scope: "title",
        IJ: Rt,
        relevance: 0
      },
      xt = {
        scope: "title",
        IJ: zt,
        relevance: 0
      },
      ht = {
        IJ: "\\.\\s*" + zt,
        relevance: 0
      };
    var Zt = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: vt,
      BACKSLASH_ESCAPE: Nt,
      BINARY_NUMBER_MODE: et,
      BINARY_NUMBER_RE: Yt,
      COMMENT: St,
      C_BLOCK_COMMENT_MODE: Ht,
      C_LINE_COMMENT_MODE: Mt,
      C_NUMBER_MODE: mt,
      C_NUMBER_RE: Bt,
      END_SAME_AS_BEGIN: function(tt) {
        return Object.assign(tt, {
          "on:begin": (tt, jt) => {
            jt.data._beginMatch = tt[1]
          },
          "on:end": (tt, jt) => {
            jt.data._beginMatch !== tt[1] && jt.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: ct,
      IDENT_RE: Rt,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: ht,
      NUMBER_MODE: st,
      NUMBER_RE: lt,
      PHRASAL_WORDS_MODE: {
        IJ: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Ot,
      REGEXP_MODE: Ut,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const jt = /^#![ ]*\//;
        return tt.binary && (tt.IJ = Tt(jt, /.*\b/, tt.binary, /\b.*/)), qt({
          scope: "meta",
          IJ: jt,
          end: /$/,
          relevance: 0,
          "on:begin": (tt, jt) => {
            0 !== tt.index && jt.ignoreMatch()
          }
        }, tt)
      },
      TITLE_MODE: Gt,
      UNDERSCORE_IDENT_RE: zt,
      UNDERSCORE_TITLE_MODE: xt
    });

    function Pt(tt, jt) {
      "." === tt.input[tt.index - 1] && jt.ignoreMatch()
    }

    function ut(tt, jt) {
      void 0 !== tt.className && (tt.scope = tt.className, delete tt.className)
    }

    function gt(tt, jt) {
      jt && tt.beginKeywords && (tt.IJ = "\\b(" + tt.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", tt.__beforeBegin = Pt, tt.keywords = tt.keywords || tt.beginKeywords, delete tt.beginKeywords, void 0 === tt.relevance && (tt.relevance = 0))
    }

    function Xt(tt, jt) {
      Array.isArray(tt.illegal) && (tt.illegal = nt(...tt.illegal))
    }

    function Et(tt, jt) {
      if (tt.match) {
        if (tt.IJ || tt.end) throw new Error("begin & end are not supported with match");
        tt.IJ = tt.match, delete tt.match
      }
    }

    function Ft(tt, jt) {
      void 0 === tt.relevance && (tt.relevance = 1)
    }
    const yt = (tt, jt) => {
        if (!tt.beforeMatch) return;
        if (tt.starts) throw new Error("beforeMatch cannot be used with starts");
        const bt = Object.assign({}, tt);
        Object.keys(tt).forEach((jt => {
          delete tt[jt]
        })), tt.keywords = bt.keywords, tt.IJ = Tt(bt.beforeMatch, Vt(bt.IJ)), tt.starts = {
          relevance: 0,
          contains: [Object.assign(bt, {
            endsParent: !0
          })]
        }, tt.relevance = 0, delete bt.beforeMatch
      },
      Lt = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function kt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const dt = Object.create(null);
      return "string" === typeof tt ? qt(bt, tt.split(" ")) : Array.isArray(tt) ? qt(bt, tt) : Object.keys(tt).forEach((function(bt) {
        Object.assign(dt, kt(tt[bt], jt, bt))
      })), dt;

      function qt(tt, bt) {
        jt && (bt = bt.map((tt => tt.toLowerCase()))), bt.forEach((function(jt) {
          const bt = jt.split("|");
          dt[bt[0]] = [tt, ft(bt[0], bt[1])]
        }))
      }
    }

    function ft(tt, jt) {
      return jt ? Number(jt) : function(tt) {
        return Lt.includes(tt.toLowerCase())
      }(tt) ? 0 : 1
    }
    const wt = {},
      At = tt => {
        console.error(tt)
      },
      tj = function(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        console.log(`WARN: ${tt}`, ...bt)
      },
      jj = (tt, jt) => {
        wt[`${tt}/${jt}`] || (console.log(`Deprecated as of ${tt}. ${jt}`), wt[`${tt}/${jt}`] = !0)
      },
      bj = new Error;

    function dj(tt, jt, bt) {
      let {
        key: dt
      } = bt, qt = 0;
      const Kt = tt[dt],
        Wt = {},
        Dt = {};
      for (let Qt = 1; Qt <= jt.length; Qt++) Dt[Qt + qt] = Kt[Qt], Wt[Qt + qt] = !0, qt += ot(jt[Qt - 1]);
      tt[dt] = Dt, tt[dt]._emit = Wt, tt[dt]._multi = !0
    }

    function qj(tt) {
      ! function(tt) {
        tt.scope && "object" === typeof tt.scope && null !== tt.scope && (tt.beginScope = tt.scope, delete tt.scope)
      }(tt), "string" === typeof tt.beginScope && (tt.beginScope = {
          _wrap: tt.beginScope
        }), "string" === typeof tt.endScope && (tt.endScope = {
          _wrap: tt.endScope
        }),
        function(tt) {
          if (Array.isArray(tt.IJ)) {
            if (tt.skip || tt.excludeBegin || tt.returnBegin) throw At("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), bj;
            if ("object" !== typeof tt.beginScope || null === tt.beginScope) throw At("beginScope must be object"), bj;
            dj(tt, tt.IJ, {
              key: "beginScope"
            }), tt.IJ = it(tt.IJ, {
              joinWith: ""
            })
          }
        }(tt),
        function(tt) {
          if (Array.isArray(tt.end)) {
            if (tt.skip || tt.excludeEnd || tt.returnEnd) throw At("skip, excludeEnd, returnEnd not compatible with endScope: {}"), bj;
            if ("object" !== typeof tt.endScope || null === tt.endScope) throw At("endScope must be object"), bj;
            dj(tt, tt.end, {
              key: "endScope"
            }), tt.end = it(tt.end, {
              joinWith: ""
            })
          }
        }(tt)
    }

    function Kj(tt) {
      function jt(jt, bt) {
        return new RegExp(Jt(jt), "m" + (tt.case_insensitive ? "i" : "") + (tt.unicodeRegex ? "u" : "") + (bt ? "g" : ""))
      }
      class bt {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(tt, jt) {
          jt.position = this.position++, this.matchIndexes[this.matchAt] = jt, this.regexes.push([jt, tt]), this.matchAt += ot(tt) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const tt = this.regexes.map((tt => tt[1]));
          this.matcherRe = jt(it(tt, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(tt) {
          this.matcherRe.lastIndex = this.lastIndex;
          const jt = this.matcherRe.exec(tt);
          if (!jt) return null;
          const bt = jt.findIndex(((tt, jt) => jt > 0 && void 0 !== tt)),
            dt = this.matchIndexes[bt];
          return jt.splice(0, bt), Object.assign(jt, dt)
        }
      }
      class dt {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(tt) {
          if (this.multiRegexes[tt]) return this.multiRegexes[tt];
          const jt = new bt;
          return this.rules.slice(tt).forEach((tt => {
            let [bt, dt] = tt;
            return jt.addRule(bt, dt)
          })), jt.compile(), this.multiRegexes[tt] = jt, jt
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(tt, jt) {
          this.rules.push([tt, jt]), "IJ" === jt.type && this.count++
        }
        exec(tt) {
          const jt = this.getMatcher(this.regexIndex);
          jt.lastIndex = this.lastIndex;
          let bt = jt.exec(tt);
          if (this.resumingScanAtSamePosition())
            if (bt && bt.index === this.lastIndex);
            else {
              const jt = this.getMatcher(0);
              jt.lastIndex = this.lastIndex + 1, bt = jt.exec(tt)
            } return bt && (this.regexIndex += bt.position + 1, this.regexIndex === this.count && this.considerAll()), bt
        }
      }
      if (tt.compilerExtensions || (tt.compilerExtensions = []), tt.contains && tt.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return tt.classNameAliases = qt(tt.classNameAliases || {}),
        function bt(Kt, Wt) {
          const Dt = Kt;
          if (Kt.isCompiled) return Dt;
          [ut, Et, qj, yt].forEach((tt => tt(Kt, Wt))), tt.compilerExtensions.forEach((tt => tt(Kt, Wt))), Kt.__beforeBegin = null, [gt, Xt, Ft].forEach((tt => tt(Kt, Wt))), Kt.isCompiled = !0;
          let Qt = null;
          return "object" === typeof Kt.keywords && Kt.keywords.$pattern && (Kt.keywords = Object.assign({}, Kt.keywords), Qt = Kt.keywords.$pattern, delete Kt.keywords.$pattern), Qt = Qt || /\w+/, Kt.keywords && (Kt.keywords = kt(Kt.keywords, tt.case_insensitive)), Dt.keywordPatternRe = jt(Qt, !0), Wt && (Kt.IJ || (Kt.IJ = /\B|\b/), Dt.beginRe = jt(Dt.IJ), Kt.end || Kt.endsWithParent || (Kt.end = /\B|\b/), Kt.end && (Dt.endRe = jt(Dt.end)), Dt.terminatorEnd = Jt(Dt.end) || "", Kt.endsWithParent && Wt.terminatorEnd && (Dt.terminatorEnd += (Kt.end ? "|" : "") + Wt.terminatorEnd)), Kt.illegal && (Dt.illegalRe = jt(Kt.illegal)), Kt.contains || (Kt.contains = []), Kt.contains = [].concat(...Kt.contains.map((function(tt) {
            return function(tt) {
              tt.variants && !tt.cachedVariants && (tt.cachedVariants = tt.variants.map((function(jt) {
                return qt(tt, {
                  variants: null
                }, jt)
              })));
              if (tt.cachedVariants) return tt.cachedVariants;
              if (Wj(tt)) return qt(tt, {
                starts: tt.starts ? qt(tt.starts) : null
              });
              if (Object.isFrozen(tt)) return qt(tt);
              return tt
            }("self" === tt ? Kt : tt)
          }))), Kt.contains.forEach((function(tt) {
            bt(tt, Dt)
          })), Kt.starts && bt(Kt.starts, Wt), Dt.matcher = function(tt) {
            const jt = new dt;
            return tt.contains.forEach((tt => jt.addRule(tt.IJ, {
              rule: tt,
              type: "IJ"
            }))), tt.terminatorEnd && jt.addRule(tt.terminatorEnd, {
              type: "end"
            }), tt.illegal && jt.addRule(tt.illegal, {
              type: "illegal"
            }), jt
          }(Dt), Dt
        }(tt)
    }

    function Wj(tt) {
      return !!tt && (tt.endsWithParent || Wj(tt.starts))
    }
    class Dj extends Error {
      constructor(tt, jt) {
        super(tt), this.name = "HTMLInjectionError", this.html = jt
      }
    }
    const aj = dt,
      Qj = qt,
      Cj = Symbol("nomatch"),
      Jj = function(tt) {
        const dt = Object.create(null),
          qt = Object.create(null),
          Kt = [];
        let Wt = !0;
        const Dt = "Could not find the language '{}', did you forget to load/include a language module?",
          Qt = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Jt = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Ct
        };

        function ot(tt) {
          return Jt.noHighlightRe.test(tt)
        }

        function rt(tt, jt, bt) {
          let dt = "",
            qt = "";
          "object" === typeof jt ? (dt = tt, bt = jt.ignoreIllegals, qt = jt.language) : (jj("10.7.0", "highlight(lang, code, ...args) has been deprecated."), jj("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), qt = tt, dt = jt), void 0 === bt && (bt = !0);
          const Kt = {
            code: dt,
            language: qt
          };
          Ot("before:highlight", Kt);
          const Wt = Kt.result ? Kt.result : it(Kt.language, Kt.code, bt);
          return Wt.code = Kt.code, Ot("after:highlight", Wt), Wt
        }

        function it(tt, jt, qt, Kt) {
          const Qt = Object.create(null);

          function Ct() {
            if (!Ot.keywords) return void Mt.addText(Ht);
            let tt = 0;
            Ot.keywordPatternRe.lastIndex = 0;
            let jt = Ot.keywordPatternRe.exec(Ht),
              bt = "";
            for (; jt;) {
              bt += Ht.substring(tt, jt.index);
              const qt = Bt.case_insensitive ? jt[0].toLowerCase() : jt[0],
                Kt = (dt = qt, Ot.keywords[dt]);
              if (Kt) {
                const [tt, dt] = Kt;
                if (Mt.addText(bt), bt = "", Qt[qt] = (Qt[qt] || 0) + 1, Qt[qt] <= 7 && (ct += dt), tt.startsWith("_")) bt += jt[0];
                else {
                  const bt = Bt.classNameAliases[tt] || tt;
                  pt(jt[0], bt)
                }
              } else bt += jt[0];
              tt = Ot.keywordPatternRe.lastIndex, jt = Ot.keywordPatternRe.exec(Ht)
            }
            var dt;
            bt += Ht.substring(tt), Mt.addText(bt)
          }

          function Vt() {
            null != Ot.subLanguage ? function() {
              if ("" === Ht) return;
              let tt = null;
              if ("string" === typeof Ot.subLanguage) {
                if (!dt[Ot.subLanguage]) return void Mt.addText(Ht);
                tt = it(Ot.subLanguage, Ht, !0, St[Ot.subLanguage]), St[Ot.subLanguage] = tt._top
              } else tt = Rt(Ht, Ot.subLanguage.length ? Ot.subLanguage : null);
              Ot.relevance > 0 && (ct += tt.relevance), Mt.__addSublanguage(tt._emitter, tt.language)
            }() : Ct(), Ht = ""
          }

          function pt(tt, jt) {
            "" !== tt && (Mt.startScope(jt), Mt.addText(tt), Mt.endScope())
          }

          function It(tt, jt) {
            let bt = 1;
            const dt = jt.length - 1;
            for (; bt <= dt;) {
              if (!tt._emit[bt]) {
                bt++;
                continue
              }
              const dt = Bt.classNameAliases[tt[bt]] || tt[bt],
                qt = jt[bt];
              dt ? pt(qt, dt) : (Ht = qt, Ct(), Ht = ""), bt++
            }
          }

          function Tt(tt, jt) {
            return tt.scope && "string" === typeof tt.scope && Mt.openNode(Bt.classNameAliases[tt.scope] || tt.scope), tt.beginScope && (tt.beginScope._wrap ? (pt(Ht, Bt.classNameAliases[tt.beginScope._wrap] || tt.beginScope._wrap), Ht = "") : tt.beginScope._multi && (It(tt.beginScope, jt), Ht = "")), Ot = Object.create(tt, {
              parent: {
                value: Ot
              }
            }), Ot
          }

          function nt(tt, jt, dt) {
            let qt = function(tt, jt) {
              const bt = tt && tt.exec(jt);
              return bt && 0 === bt.index
            }(tt.endRe, dt);
            if (qt) {
              if (tt["on:end"]) {
                const dt = new bt(tt);
                tt["on:end"](jt, dt), dt.isMatchIgnored && (qt = !1)
              }
              if (qt) {
                for (; tt.endsParent && tt.parent;) tt = tt.parent;
                return tt
              }
            }
            if (tt.endsWithParent) return nt(tt.parent, jt, dt)
          }

          function ot(tt) {
            return 0 === Ot.matcher.regexIndex ? (Ht += tt[0], 1) : (et = !0, 0)
          }

          function rt(tt) {
            const bt = tt[0],
              dt = jt.substring(tt.index),
              qt = nt(Ot, tt, dt);
            if (!qt) return Cj;
            const Kt = Ot;
            Ot.endScope && Ot.endScope._wrap ? (Vt(), pt(bt, Ot.endScope._wrap)) : Ot.endScope && Ot.endScope._multi ? (Vt(), It(Ot.endScope, tt)) : Kt.skip ? Ht += bt : (Kt.returnEnd || Kt.excludeEnd || (Ht += bt), Vt(), Kt.excludeEnd && (Ht = bt));
            do {
              Ot.scope && Mt.closeNode(), Ot.skip || Ot.subLanguage || (ct += Ot.relevance), Ot = Ot.parent
            } while (Ot !== qt.parent);
            return qt.starts && Tt(qt.starts, tt), Kt.returnEnd ? 0 : bt.length
          }
          let zt = {};

          function lt(dt, Kt) {
            const Dt = Kt && Kt[0];
            if (Ht += dt, null == Dt) return Vt(), 0;
            if ("IJ" === zt.type && "end" === Kt.type && zt.index === Kt.index && "" === Dt) {
              if (Ht += jt.slice(Kt.index, Kt.index + 1), !Wt) {
                const jt = new Error(`0 width match regex (${tt})`);
                throw jt.languageName = tt, jt.badRule = zt.rule, jt
              }
              return 1
            }
            if (zt = Kt, "IJ" === Kt.type) return function(tt) {
              const jt = tt[0],
                dt = tt.rule,
                qt = new bt(dt),
                Kt = [dt.__beforeBegin, dt["on:begin"]];
              for (const bt of Kt)
                if (bt && (bt(tt, qt), qt.isMatchIgnored)) return ot(jt);
              return dt.skip ? Ht += jt : (dt.excludeBegin && (Ht += jt), Vt(), dt.returnBegin || dt.excludeBegin || (Ht = jt)), Tt(dt, tt), dt.returnBegin ? 0 : jt.length
            }(Kt);
            if ("illegal" === Kt.type && !qt) {
              const tt = new Error('Illegal lexeme "' + Dt + '" for mode "' + (Ot.scope || "<unnamed>") + '"');
              throw tt.mode = Ot, tt
            }
            if ("end" === Kt.type) {
              const tt = rt(Kt);
              if (tt !== Cj) return tt
            }
            if ("illegal" === Kt.type && "" === Dt) return Ht += "\n", 1;
            if (mt > 1e5 && mt > 3 * Kt.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Ht += Dt, Dt.length
          }
          const Bt = Yt(tt);
          if (!Bt) throw At(Dt.replace("{}", tt)), new Error('Unknown language: "' + tt + '"');
          const Nt = Kj(Bt);
          let vt = "",
            Ot = Kt || Nt;
          const St = {},
            Mt = new Jt.__emitter(Jt);
          ! function() {
            const tt = [];
            for (let jt = Ot; jt !== Bt; jt = jt.parent) jt.scope && tt.unshift(jt.scope);
            tt.forEach((tt => Mt.openNode(tt)))
          }();
          let Ht = "",
            ct = 0,
            st = 0,
            mt = 0,
            et = !1;
          try {
            if (Bt.__emitTokens) Bt.__emitTokens(jt, Mt);
            else {
              for (Ot.matcher.considerAll();;) {
                mt++, et ? et = !1 : Ot.matcher.considerAll(), Ot.matcher.lastIndex = st;
                const tt = Ot.matcher.exec(jt);
                if (!tt) break;
                const bt = lt(jt.substring(st, tt.index), tt);
                st = tt.index + bt
              }
              lt(jt.substring(st))
            }
            return Mt.finalize(), vt = Mt.toHTML(), {
              language: tt,
              value: vt,
              relevance: ct,
              illegal: !1,
              _emitter: Mt,
              _top: Ot
            }
          } catch (Ut) {
            if (Ut.message && Ut.message.includes("Illegal")) return {
              language: tt,
              value: aj(jt),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ut.message,
                index: st,
                context: jt.slice(st - 100, st + 100),
                mode: Ut.mode,
                resultSoFar: vt
              },
              _emitter: Mt
            };
            if (Wt) return {
              language: tt,
              value: aj(jt),
              illegal: !1,
              relevance: 0,
              errorRaised: Ut,
              _emitter: Mt,
              _top: Ot
            };
            throw Ut
          }
        }

        function Rt(tt, jt) {
          jt = jt || Jt.languages || Object.keys(dt);
          const bt = function(tt) {
              const jt = {
                value: aj(tt),
                illegal: !1,
                relevance: 0,
                _top: Qt,
                _emitter: new Jt.__emitter(Jt)
              };
              return jt._emitter.addText(tt), jt
            }(tt),
            qt = jt.filter(Yt).filter(vt).map((jt => it(jt, tt, !1)));
          qt.unshift(bt);
          const Kt = qt.sort(((tt, jt) => {
              if (tt.relevance !== jt.relevance) return jt.relevance - tt.relevance;
              if (tt.language && jt.language) {
                if (Yt(tt.language).supersetOf === jt.language) return 1;
                if (Yt(jt.language).supersetOf === tt.language) return -1
              }
              return 0
            })),
            [Wt, Dt] = Kt,
            Ct = Wt;
          return Ct.secondBest = Dt, Ct
        }

        function zt(tt) {
          let jt = null;
          const bt = function(tt) {
            let jt = tt.className + " ";
            jt += tt.parentNode ? tt.parentNode.className : "";
            const bt = Jt.languageDetectRe.exec(jt);
            if (bt) {
              const jt = Yt(bt[1]);
              return jt || (tj(Dt.replace("{}", bt[1])), tj("Falling back to no-highlight mode for this block.", tt)), jt ? bt[1] : "no-highlight"
            }
            return jt.split(/\s+/).find((tt => ot(tt) || Yt(tt)))
          }(tt);
          if (ot(bt)) return;
          if (Ot("before:highlightElement", {
              el: tt,
              language: bt
            }), tt.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", tt);
          if (tt.children.length > 0 && (Jt.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(tt)), Jt.throwUnescapedHTML)) {
            throw new Dj("One of your code blocks includes unescaped HTML.", tt.innerHTML)
          }
          jt = tt;
          const dt = jt.textContent,
            Kt = bt ? rt(dt, {
              language: bt,
              ignoreIllegals: !0
            }) : Rt(dt);
          tt.innerHTML = Kt.value, tt.dataset.highlighted = "yes",
            function(tt, jt, bt) {
              const dt = jt && qt[jt] || bt;
              tt.classList.add("hljs"), tt.classList.add(`language-${dt}`)
            }(tt, bt, Kt.language), tt.result = {
              language: Kt.language,
              re: Kt.relevance,
              relevance: Kt.relevance
            }, Kt.secondBest && (tt.secondBest = {
              language: Kt.secondBest.language,
              relevance: Kt.secondBest.relevance
            }), Ot("after:highlightElement", {
              el: tt,
              result: Kt,
              text: dt
            })
        }
        let lt = !1;

        function Bt() {
          if ("loading" === document.readyState) return lt || window.addEventListener("DOMContentLoaded", (function() {
            Bt()
          }), !1), void(lt = !0);
          document.querySelectorAll(Jt.cssSelector).forEach(zt)
        }

        function Yt(tt) {
          return tt = (tt || "").toLowerCase(), dt[tt] || dt[qt[tt]]
        }

        function Nt(tt, jt) {
          let {
            languageName: bt
          } = jt;
          "string" === typeof tt && (tt = [tt]), tt.forEach((tt => {
            qt[tt.toLowerCase()] = bt
          }))
        }

        function vt(tt) {
          const jt = Yt(tt);
          return jt && !jt.disableAutodetect
        }

        function Ot(tt, jt) {
          const bt = tt;
          Kt.forEach((function(tt) {
            tt[bt] && tt[bt](jt)
          }))
        }
        Object.assign(tt, {
          highlight: rt,
          highlightAuto: Rt,
          highlightAll: Bt,
          highlightElement: zt,
          highlightBlock: function(tt) {
            return jj("10.7.0", "highlightBlock will be removed entirely in v12.0"), jj("10.7.0", "Please use highlightElement now."), zt(tt)
          },
          configure: function(tt) {
            Jt = Qj(Jt, tt)
          },
          initHighlighting: () => {
            Bt(), jj("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Bt(), jj("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(jt, bt) {
            let qt = null;
            try {
              qt = bt(tt)
            } catch (Kt) {
              if (At("Language definition for '{}' could not be registered.".replace("{}", jt)), !Wt) throw Kt;
              At(Kt), qt = Qt
            }
            qt.name || (qt.name = jt), dt[jt] = qt, qt.rawDefinition = bt.bind(null, tt), qt.aliases && Nt(qt.aliases, {
              languageName: jt
            })
          },
          unregisterLanguage: function(tt) {
            delete dt[tt];
            for (const jt of Object.keys(qt)) qt[jt] === tt && delete qt[jt]
          },
          listLanguages: function() {
            return Object.keys(dt)
          },
          getLanguage: Yt,
          registerAliases: Nt,
          autoDetection: vt,
          inherit: Qj,
          addPlugin: function(tt) {
            ! function(tt) {
              tt["before:highlightBlock"] && !tt["before:highlightElement"] && (tt["before:highlightElement"] = jt => {
                tt["before:highlightBlock"](Object.assign({
                  block: jt.el
                }, jt))
              }), tt["after:highlightBlock"] && !tt["after:highlightElement"] && (tt["after:highlightElement"] = jt => {
                tt["after:highlightBlock"](Object.assign({
                  block: jt.el
                }, jt))
              })
            }(tt), Kt.push(tt)
          },
          removePlugin: function(tt) {
            const jt = Kt.indexOf(tt); - 1 !== jt && Kt.splice(jt, 1)
          }
        }), tt.debugMode = function() {
          Wt = !1
        }, tt.safeMode = function() {
          Wt = !0
        }, tt.versionString = "11.11.1", tt.regex = {
          concat: Tt,
          lookahead: Vt,
          either: nt,
          optional: It,
          anyNumberOfTimes: pt
        };
        for (const bt in Zt) "object" === typeof Zt[bt] && jt(Zt[bt]);
        return Object.assign(tt, Zt), tt
      },
      Vj = Jj({});
    Vj.newInstance = () => Jj({}), tt.exports = Vj, Vj.HighlightJS = Vj, Vj.default = Vj
  },
  5520: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    const dt = bt(5522)
  },
  5531: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt
    });
    const dt = "[A-Za-z$_][0-9A-Za-z$_]*",
      qt = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Kt = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Wt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Dt = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Qt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Ct = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Jt = [].concat(Qt, Wt, Dt);

    function Vt(tt) {
      const jt = tt.regex,
        bt = dt,
        Vt = "<>",
        pt = "</>",
        It = {
          IJ: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, jt) => {
            const bt = tt[0].length + tt.index,
              dt = tt.input[bt];
            if ("<" === dt || "," === dt) return void jt.ignoreMatch();
            let qt;
            ">" === dt && (((tt, jt) => {
              let {
                after: bt
              } = jt;
              const dt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(dt, bt)
            })(tt, {
              after: bt
            }) || jt.ignoreMatch());
            const Kt = tt.input.substring(bt);
            ((qt = Kt.match(/^\s*=/)) || (qt = Kt.match(/^\s+extends\s+/)) && 0 === qt.index) && jt.ignoreMatch()
          }
        },
        Tt = {
          $pattern: dt,
          keyword: qt,
          literal: Kt,
          built_in: Jt,
          "variable.language": Ct
        },
        nt = "[0-9](_?[0-9])*",
        ot = `\\.(${nt})`,
        rt = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        it = {
          className: "number",
          variants: [{
            IJ: `(\\b(${rt})((${ot})|\\.)?|(${ot}))[eE][+-]?(${nt})\\b`
          }, {
            IJ: `\\b(${rt})\\b((${ot})\\b|\\.)?|(${ot})\\b`
          }, {
            IJ: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            IJ: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            IJ: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            IJ: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            IJ: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Rt = {
          className: "subst",
          IJ: "\\$\\{",
          end: "\\}",
          keywords: Tt,
          contains: []
        },
        zt = {
          IJ: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "xml"
          }
        },
        lt = {
          IJ: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "css"
          }
        },
        Bt = {
          IJ: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "graphql"
          }
        },
        Yt = {
          className: "string",
          IJ: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, Rt]
        },
        Nt = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              IJ: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                IJ: "@[A-Za-z]+"
              }, {
                className: "type",
                IJ: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                IJ: bt + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                IJ: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        vt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, zt, lt, Bt, Yt, {
          match: /\$\d+/
        }, it];
      Rt.contains = vt.concat({
        IJ: /\{/,
        end: /\}/,
        keywords: Tt,
        contains: ["self"].concat(vt)
      });
      const Ot = [].concat(Nt, Rt.contains),
        St = Ot.concat([{
          IJ: /(\s*)\(/,
          end: /\)/,
          keywords: Tt,
          contains: ["self"].concat(Ot)
        }]),
        Mt = {
          className: "params",
          IJ: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Tt,
          contains: St
        },
        Ht = {
          variants: [{
            match: [/class/, /\s+/, bt, /\s+/, /extends/, /\s+/, jt.concat(bt, "(", jt.concat(/\./, bt), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, bt],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ct = {
          relevance: 0,
          match: jt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Wt, ...Dt]
          }
        },
        st = {
          variants: [{
            match: [/function/, /\s+/, bt, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Mt],
          illegal: /%/
        };
      const mt = {
        match: jt.concat(/\b/, (et = [...Qt, "super", "import"].map((tt => `${tt}\\s*\\(`)), jt.concat("(?!", et.join("|"), ")")), bt, jt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var et;
      const Ut = {
          IJ: jt.concat(/\./, jt.lookahead(jt.concat(bt, /(?![0-9A-Za-z$_(])/))),
          end: bt,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Gt = {
          match: [/get|set/, /\s+/, bt, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            IJ: /\(\)/
          }, Mt]
        },
        xt = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ht = {
          match: [/const|var|let/, /\s+/, bt, /\s*/, /=\s*/, /(async\s*)?/, jt.lookahead(xt)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Mt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Tt,
        exports: {
          PARAMS_CONTAINS: St,
          CLASS_REFERENCE: ct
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
          IJ: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, zt, lt, Bt, Yt, Nt, {
          match: /\$\d+/
        }, it, ct, {
          scope: "attr",
          match: bt + jt.lookahead(":"),
          relevance: 0
        }, ht, {
          IJ: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Nt, tt.REGEXP_MODE, {
            className: "function",
            IJ: xt,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                IJ: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                IJ: /\(\s*\)/,
                skip: !0
              }, {
                IJ: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Tt,
                contains: St
              }]
            }]
          }, {
            IJ: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              IJ: Vt,
              end: pt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              IJ: It.IJ,
              "on:begin": It.isTrulyOpeningTag,
              end: It.end
            }],
            subLanguage: "xml",
            contains: [{
              IJ: It.IJ,
              end: It.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, st, {
          beginKeywords: "while if switch catch for"
        }, {
          IJ: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Mt, tt.inherit(tt.TITLE_MODE, {
            IJ: bt,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ut, {
          match: "\\$" + bt,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Mt]
        }, mt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ht, Gt, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5538: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => pt
    });
    const dt = "[A-Za-z$_][0-9A-Za-z$_]*",
      qt = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Kt = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Wt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Dt = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Qt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Ct = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Jt = [].concat(Qt, Wt, Dt);

    function Vt(tt) {
      const jt = tt.regex,
        bt = dt,
        Vt = "<>",
        pt = "</>",
        It = {
          IJ: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, jt) => {
            const bt = tt[0].length + tt.index,
              dt = tt.input[bt];
            if ("<" === dt || "," === dt) return void jt.ignoreMatch();
            let qt;
            ">" === dt && (((tt, jt) => {
              let {
                after: bt
              } = jt;
              const dt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(dt, bt)
            })(tt, {
              after: bt
            }) || jt.ignoreMatch());
            const Kt = tt.input.substring(bt);
            ((qt = Kt.match(/^\s*=/)) || (qt = Kt.match(/^\s+extends\s+/)) && 0 === qt.index) && jt.ignoreMatch()
          }
        },
        Tt = {
          $pattern: dt,
          keyword: qt,
          literal: Kt,
          built_in: Jt,
          "variable.language": Ct
        },
        nt = "[0-9](_?[0-9])*",
        ot = `\\.(${nt})`,
        rt = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        it = {
          className: "number",
          variants: [{
            IJ: `(\\b(${rt})((${ot})|\\.)?|(${ot}))[eE][+-]?(${nt})\\b`
          }, {
            IJ: `\\b(${rt})\\b((${ot})\\b|\\.)?|(${ot})\\b`
          }, {
            IJ: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            IJ: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            IJ: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            IJ: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            IJ: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Rt = {
          className: "subst",
          IJ: "\\$\\{",
          end: "\\}",
          keywords: Tt,
          contains: []
        },
        zt = {
          IJ: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "xml"
          }
        },
        lt = {
          IJ: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "css"
          }
        },
        Bt = {
          IJ: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Rt],
            subLanguage: "graphql"
          }
        },
        Yt = {
          className: "string",
          IJ: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, Rt]
        },
        Nt = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              IJ: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                IJ: "@[A-Za-z]+"
              }, {
                className: "type",
                IJ: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                IJ: bt + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                IJ: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        vt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, zt, lt, Bt, Yt, {
          match: /\$\d+/
        }, it];
      Rt.contains = vt.concat({
        IJ: /\{/,
        end: /\}/,
        keywords: Tt,
        contains: ["self"].concat(vt)
      });
      const Ot = [].concat(Nt, Rt.contains),
        St = Ot.concat([{
          IJ: /(\s*)\(/,
          end: /\)/,
          keywords: Tt,
          contains: ["self"].concat(Ot)
        }]),
        Mt = {
          className: "params",
          IJ: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Tt,
          contains: St
        },
        Ht = {
          variants: [{
            match: [/class/, /\s+/, bt, /\s+/, /extends/, /\s+/, jt.concat(bt, "(", jt.concat(/\./, bt), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, bt],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ct = {
          relevance: 0,
          match: jt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Wt, ...Dt]
          }
        },
        st = {
          variants: [{
            match: [/function/, /\s+/, bt, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Mt],
          illegal: /%/
        };
      const mt = {
        match: jt.concat(/\b/, (et = [...Qt, "super", "import"].map((tt => `${tt}\\s*\\(`)), jt.concat("(?!", et.join("|"), ")")), bt, jt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var et;
      const Ut = {
          IJ: jt.concat(/\./, jt.lookahead(jt.concat(bt, /(?![0-9A-Za-z$_(])/))),
          end: bt,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Gt = {
          match: [/get|set/, /\s+/, bt, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            IJ: /\(\)/
          }, Mt]
        },
        xt = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ht = {
          match: [/const|var|let/, /\s+/, bt, /\s*/, /=\s*/, /(async\s*)?/, jt.lookahead(xt)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Mt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Tt,
        exports: {
          PARAMS_CONTAINS: St,
          CLASS_REFERENCE: ct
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
          IJ: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, zt, lt, Bt, Yt, Nt, {
          match: /\$\d+/
        }, it, ct, {
          scope: "attr",
          match: bt + jt.lookahead(":"),
          relevance: 0
        }, ht, {
          IJ: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Nt, tt.REGEXP_MODE, {
            className: "function",
            IJ: xt,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                IJ: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                IJ: /\(\s*\)/,
                skip: !0
              }, {
                IJ: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Tt,
                contains: St
              }]
            }]
          }, {
            IJ: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              IJ: Vt,
              end: pt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              IJ: It.IJ,
              "on:begin": It.isTrulyOpeningTag,
              end: It.end
            }],
            subLanguage: "xml",
            contains: [{
              IJ: It.IJ,
              end: It.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, st, {
          beginKeywords: "while if switch catch for"
        }, {
          IJ: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Mt, tt.inherit(tt.TITLE_MODE, {
            IJ: bt,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ut, {
          match: "\\$" + bt,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Mt]
        }, mt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ht, Gt, {
          match: /\$[(.]/
        }]
      }
    }

    function pt(tt) {
      const jt = tt.regex,
        bt = Vt(tt),
        Wt = dt,
        Dt = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Qt = {
          IJ: [/namespace/, /\s+/, tt.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        pt = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Dt
          },
          contains: [bt.exports.CLASS_REFERENCE]
        },
        It = {
          $pattern: dt,
          keyword: qt.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Kt,
          built_in: Jt.concat(Dt),
          "variable.language": Ct
        },
        Tt = {
          className: "meta",
          IJ: "@" + Wt
        },
        nt = (tt, jt, bt) => {
          const dt = tt.contains.findIndex((tt => tt.label === jt));
          if (-1 === dt) throw new Error("can not find mode to replace");
          tt.contains.splice(dt, 1, bt)
        };
      Object.assign(bt.keywords, It), bt.exports.PARAMS_CONTAINS.push(Tt);
      const ot = bt.contains.find((tt => "attr" === tt.scope)),
        rt = Object.assign({}, ot, {
          match: jt.concat(Wt, jt.lookahead(/\s*\?:/))
        });
      bt.exports.PARAMS_CONTAINS.push([bt.exports.CLASS_REFERENCE, ot, rt]), bt.contains = bt.contains.concat([Tt, Qt, pt, rt]), nt(bt, "shebang", tt.SHEBANG()), nt(bt, "use_strict", {
        className: "meta",
        relevance: 10,
        IJ: /^\s*['"]use strict['"]/
      });
      return bt.contains.find((tt => "func.def" === tt.label)).relevance = 0, Object.assign(bt, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);