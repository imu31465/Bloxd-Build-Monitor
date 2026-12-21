export const id = 118;
export const ids = [118];
export const modules = {
  7722: kk => {
    function Rk(kk) {
      return kk instanceof Map ? kk.clear = kk.delete = kk.set = function() {
        throw new Error("map is read-only")
      } : kk instanceof Set && (kk.add = kk.clear = kk.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(kk), Object.getOwnPropertyNames(kk).forEach((jk => {
        const rk = kk[jk],
          Yk = typeof rk;
        "object" !== Yk && "function" !== Yk || Object.isFrozen(rk) || Rk(rk)
      })), kk
    }
    class jk {
      constructor(kk) {
        void 0 === kk.data && (kk.data = {}), this.data = kk.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function rk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Yk(kk) {
      const Rk = Object.create(null);
      for (const Qk in kk) Rk[Qk] = kk[Qk];
      for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
      return rk.forEach((function(kk) {
        for (const jk in kk) Rk[jk] = kk[jk]
      })), Rk
    }
    const Qk = kk => !!kk.scope;
    class wk {
      constructor(kk, Rk) {
        this.buffer = "", this.classPrefix = Rk.classPrefix, kk.walk(this)
      }
      addText(kk) {
        this.buffer += rk(kk)
      }
      openNode(kk) {
        if (!Qk(kk)) return;
        const Rk = ((kk, Rk) => {
          let {
            prefix: jk
          } = Rk;
          if (kk.startsWith("language:")) return kk.replace("language:", "language-");
          if (kk.includes(".")) {
            const Rk = kk.split(".");
            return [`${jk}${Rk.shift()}`, ...Rk.map(((kk, Rk) => `${kk}${"_".repeat(Rk+1)}`))].join(" ")
          }
          return `${jk}${kk}`
        })(kk.scope, {
          prefix: this.classPrefix
        });
        this.span(Rk)
      }
      closeNode(kk) {
        Qk(kk) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(kk) {
        this.buffer += `<span class="${kk}">`
      }
    }
    const Tk = function() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Rk = {
        children: []
      };
      return Object.assign(Rk, kk), Rk
    };
    class ck {
      constructor() {
        this.mI = Tk(), this.stack = [this.mI]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.mI
      }
      add(kk) {
        this.top.children.push(kk)
      }
      openNode(kk) {
        const Rk = Tk({
          scope: kk
        });
        this.add(Rk), this.stack.push(Rk)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.mI, null, 4)
      }
      walk(kk) {
        return this.constructor._walk(kk, this.mI)
      }
      static _walk(kk, Rk) {
        return "string" === typeof Rk ? kk.addText(Rk) : Rk.children && (kk.openNode(Rk), Rk.children.forEach((Rk => this._walk(kk, Rk))), kk.closeNode(Rk)), kk
      }
      static _collapse(kk) {
        "string" !== typeof kk && kk.children && (kk.children.every((kk => "string" === typeof kk)) ? kk.children = [kk.children.join("")] : kk.children.forEach((kk => {
          ck._collapse(kk)
        })))
      }
    }
    class yk extends ck {
      constructor(kk) {
        super(), this.options = kk
      }
      addText(kk) {
        "" !== kk && this.add(kk)
      }
      startScope(kk) {
        this.openNode(kk)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(kk, Rk) {
        const jk = kk.root;
        Rk && (jk.scope = `language:${Rk}`), this.add(jk)
      }
      toHTML() {
        return new wk(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Uk(kk) {
      return kk ? "string" === typeof kk ? kk : kk.source : null
    }

    function Ak(kk) {
      return Gk("(?=", kk, ")")
    }

    function Ck(kk) {
      return Gk("(?:", kk, ")*")
    }

    function Ek(kk) {
      return Gk("(?:", kk, ")?")
    }

    function Gk() {
      for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
      return Rk.map((kk => Uk(kk))).join("")
    }

    function Lk() {
      for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
      const rk = function(kk) {
        const Rk = kk[kk.length - 1];
        return "object" === typeof Rk && Rk.constructor === Object ? (kk.splice(kk.length - 1, 1), Rk) : {}
      }(Rk);
      return "(" + (rk.capture ? "" : "?:") + Rk.map((kk => Uk(kk))).join("|") + ")"
    }

    function Dk(kk) {
      return new RegExp(kk.toString() + "|").exec("").length - 1
    }
    const bk = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Bk(kk, Rk) {
      let {
        joinWith: jk
      } = Rk, rk = 0;
      return kk.map((kk => {
        rk += 1;
        const Rk = rk;
        let jk = Uk(kk),
          Yk = "";
        for (; jk.length > 0;) {
          const kk = bk.exec(jk);
          if (!kk) {
            Yk += jk;
            break
          }
          Yk += jk.substring(0, kk.index), jk = jk.substring(kk.index + kk[0].length), "\\" === kk[0][0] && kk[1] ? Yk += "\\" + String(Number(kk[1]) + Rk) : (Yk += kk[0], "(" === kk[0] && rk++)
        }
        return Yk
      })).map((kk => `(${kk})`)).join(jk)
    }
    const Ik = "[a-zA-Z]\\w*",
      dk = "[a-zA-Z_]\\w*",
      lk = "\\b\\d+(\\.\\d+)?",
      Sk = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      qk = "\\b(0b[01]+)",
      nk = {
        HA: "\\\\[\\s\\S]",
        relevance: 0
      },
      Kk = {
        scope: "string",
        HA: "'",
        end: "'",
        illegal: "\\n",
        contains: [nk]
      },
      ak = {
        scope: "string",
        HA: '"',
        end: '"',
        illegal: "\\n",
        contains: [nk]
      },
      pk = function(kk, Rk) {
        const jk = Yk({
          scope: "comment",
          HA: kk,
          end: Rk,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        jk.contains.push({
          scope: "doctag",
          HA: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const rk = Lk("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return jk.contains.push({
          HA: Gk(/[ ]+/, "(", rk, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), jk
      },
      zk = pk("//", "$"),
      Fk = pk("/\\*", "\\*/"),
      Hk = pk("#", "$"),
      Zk = {
        scope: "number",
        HA: lk,
        relevance: 0
      },
      tk = {
        scope: "number",
        HA: Sk,
        relevance: 0
      },
      Xk = {
        scope: "number",
        HA: qk,
        relevance: 0
      },
      xk = {
        scope: "regexp",
        HA: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [nk, {
          HA: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [nk]
        }]
      },
      Jk = {
        scope: "title",
        HA: Ik,
        relevance: 0
      },
      Nk = {
        scope: "title",
        HA: dk,
        relevance: 0
      },
      vk = {
        HA: "\\.\\s*" + dk,
        relevance: 0
      };
    var fk = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Kk,
      BACKSLASH_ESCAPE: nk,
      BINARY_NUMBER_MODE: Xk,
      BINARY_NUMBER_RE: qk,
      COMMENT: pk,
      C_BLOCK_COMMENT_MODE: Fk,
      C_LINE_COMMENT_MODE: zk,
      C_NUMBER_MODE: tk,
      C_NUMBER_RE: Sk,
      END_SAME_AS_BEGIN: function(kk) {
        return Object.assign(kk, {
          "on:begin": (kk, Rk) => {
            Rk.data._beginMatch = kk[1]
          },
          "on:end": (kk, Rk) => {
            Rk.data._beginMatch !== kk[1] && Rk.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Hk,
      IDENT_RE: Ik,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: vk,
      NUMBER_MODE: Zk,
      NUMBER_RE: lk,
      PHRASAL_WORDS_MODE: {
        HA: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ak,
      REGEXP_MODE: xk,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Rk = /^#![ ]*\//;
        return kk.binary && (kk.HA = Gk(Rk, /.*\b/, kk.binary, /\b.*/)), Yk({
          scope: "meta",
          HA: Rk,
          end: /$/,
          relevance: 0,
          "on:begin": (kk, Rk) => {
            0 !== kk.index && Rk.ignoreMatch()
          }
        }, kk)
      },
      TITLE_MODE: Jk,
      UNDERSCORE_IDENT_RE: dk,
      UNDERSCORE_TITLE_MODE: Nk
    });

    function ik(kk, Rk) {
      "." === kk.input[kk.index - 1] && Rk.ignoreMatch()
    }

    function Vk(kk, Rk) {
      void 0 !== kk.className && (kk.scope = kk.className, delete kk.className)
    }

    function sk(kk, Rk) {
      Rk && kk.beginKeywords && (kk.HA = "\\b(" + kk.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", kk.__beforeBegin = ik, kk.keywords = kk.keywords || kk.beginKeywords, delete kk.beginKeywords, void 0 === kk.relevance && (kk.relevance = 0))
    }

    function uk(kk, Rk) {
      Array.isArray(kk.illegal) && (kk.illegal = Lk(...kk.illegal))
    }

    function Pk(kk, Rk) {
      if (kk.match) {
        if (kk.HA || kk.end) throw new Error("begin & end are not supported with match");
        kk.HA = kk.match, delete kk.match
      }
    }

    function mk(kk, Rk) {
      void 0 === kk.relevance && (kk.relevance = 1)
    }
    const hk = (kk, Rk) => {
        if (!kk.beforeMatch) return;
        if (kk.starts) throw new Error("beforeMatch cannot be used with starts");
        const jk = Object.assign({}, kk);
        Object.keys(kk).forEach((Rk => {
          delete kk[Rk]
        })), kk.keywords = jk.keywords, kk.HA = Gk(jk.beforeMatch, Ak(jk.HA)), kk.starts = {
          relevance: 0,
          contains: [Object.assign(jk, {
            endsParent: !0
          })]
        }, kk.relevance = 0, delete jk.beforeMatch
      },
      gk = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ek(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const rk = Object.create(null);
      return "string" === typeof kk ? Yk(jk, kk.split(" ")) : Array.isArray(kk) ? Yk(jk, kk) : Object.keys(kk).forEach((function(jk) {
        Object.assign(rk, ek(kk[jk], Rk, jk))
      })), rk;

      function Yk(kk, jk) {
        Rk && (jk = jk.map((kk => kk.toLowerCase()))), jk.forEach((function(Rk) {
          const jk = Rk.split("|");
          rk[jk[0]] = [kk, Wk(jk[0], jk[1])]
        }))
      }
    }

    function Wk(kk, Rk) {
      return Rk ? Number(Rk) : function(kk) {
        return gk.includes(kk.toLowerCase())
      }(kk) ? 0 : 1
    }
    const Ok = {},
      Mk = kk => {
        console.error(kk)
      },
      kR = function(kk) {
        for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
        console.log(`WARN: ${kk}`, ...jk)
      },
      RR = (kk, Rk) => {
        Ok[`${kk}/${Rk}`] || (console.log(`Deprecated as of ${kk}. ${Rk}`), Ok[`${kk}/${Rk}`] = !0)
      },
      jR = new Error;

    function rR(kk, Rk, jk) {
      let {
        key: rk
      } = jk, Yk = 0;
      const Qk = kk[rk],
        wk = {},
        Tk = {};
      for (let ck = 1; ck <= Rk.length; ck++) Tk[ck + Yk] = Qk[ck], wk[ck + Yk] = !0, Yk += Dk(Rk[ck - 1]);
      kk[rk] = Tk, kk[rk]._emit = wk, kk[rk]._multi = !0
    }

    function YR(kk) {
      ! function(kk) {
        kk.scope && "object" === typeof kk.scope && null !== kk.scope && (kk.beginScope = kk.scope, delete kk.scope)
      }(kk), "string" === typeof kk.beginScope && (kk.beginScope = {
          _wrap: kk.beginScope
        }), "string" === typeof kk.endScope && (kk.endScope = {
          _wrap: kk.endScope
        }),
        function(kk) {
          if (Array.isArray(kk.HA)) {
            if (kk.skip || kk.excludeBegin || kk.returnBegin) throw Mk("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), jR;
            if ("object" !== typeof kk.beginScope || null === kk.beginScope) throw Mk("beginScope must be object"), jR;
            rR(kk, kk.HA, {
              key: "beginScope"
            }), kk.HA = Bk(kk.HA, {
              joinWith: ""
            })
          }
        }(kk),
        function(kk) {
          if (Array.isArray(kk.end)) {
            if (kk.skip || kk.excludeEnd || kk.returnEnd) throw Mk("skip, excludeEnd, returnEnd not compatible with endScope: {}"), jR;
            if ("object" !== typeof kk.endScope || null === kk.endScope) throw Mk("endScope must be object"), jR;
            rR(kk, kk.end, {
              key: "endScope"
            }), kk.end = Bk(kk.end, {
              joinWith: ""
            })
          }
        }(kk)
    }

    function QR(kk) {
      function Rk(Rk, jk) {
        return new RegExp(Uk(Rk), "m" + (kk.case_insensitive ? "i" : "") + (kk.unicodeRegex ? "u" : "") + (jk ? "g" : ""))
      }
      class jk {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(kk, Rk) {
          Rk.position = this.position++, this.matchIndexes[this.matchAt] = Rk, this.regexes.push([Rk, kk]), this.matchAt += Dk(kk) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const kk = this.regexes.map((kk => kk[1]));
          this.matcherRe = Rk(Bk(kk, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(kk) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Rk = this.matcherRe.exec(kk);
          if (!Rk) return null;
          const jk = Rk.findIndex(((kk, Rk) => Rk > 0 && void 0 !== kk)),
            rk = this.matchIndexes[jk];
          return Rk.splice(0, jk), Object.assign(Rk, rk)
        }
      }
      class rk {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(kk) {
          if (this.multiRegexes[kk]) return this.multiRegexes[kk];
          const Rk = new jk;
          return this.rules.slice(kk).forEach((kk => {
            let [jk, rk] = kk;
            return Rk.addRule(jk, rk)
          })), Rk.compile(), this.multiRegexes[kk] = Rk, Rk
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(kk, Rk) {
          this.rules.push([kk, Rk]), "HA" === Rk.type && this.count++
        }
        exec(kk) {
          const Rk = this.getMatcher(this.regexIndex);
          Rk.lastIndex = this.lastIndex;
          let jk = Rk.exec(kk);
          if (this.resumingScanAtSamePosition())
            if (jk && jk.index === this.lastIndex);
            else {
              const Rk = this.getMatcher(0);
              Rk.lastIndex = this.lastIndex + 1, jk = Rk.exec(kk)
            } return jk && (this.regexIndex += jk.position + 1, this.regexIndex === this.count && this.considerAll()), jk
        }
      }
      if (kk.compilerExtensions || (kk.compilerExtensions = []), kk.contains && kk.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return kk.classNameAliases = Yk(kk.classNameAliases || {}),
        function jk(Qk, wk) {
          const Tk = Qk;
          if (Qk.isCompiled) return Tk;
          [Vk, Pk, YR, hk].forEach((kk => kk(Qk, wk))), kk.compilerExtensions.forEach((kk => kk(Qk, wk))), Qk.__beforeBegin = null, [sk, uk, mk].forEach((kk => kk(Qk, wk))), Qk.isCompiled = !0;
          let ck = null;
          return "object" === typeof Qk.keywords && Qk.keywords.$pattern && (Qk.keywords = Object.assign({}, Qk.keywords), ck = Qk.keywords.$pattern, delete Qk.keywords.$pattern), ck = ck || /\w+/, Qk.keywords && (Qk.keywords = ek(Qk.keywords, kk.case_insensitive)), Tk.keywordPatternRe = Rk(ck, !0), wk && (Qk.HA || (Qk.HA = /\B|\b/), Tk.beginRe = Rk(Tk.HA), Qk.end || Qk.endsWithParent || (Qk.end = /\B|\b/), Qk.end && (Tk.endRe = Rk(Tk.end)), Tk.terminatorEnd = Uk(Tk.end) || "", Qk.endsWithParent && wk.terminatorEnd && (Tk.terminatorEnd += (Qk.end ? "|" : "") + wk.terminatorEnd)), Qk.illegal && (Tk.illegalRe = Rk(Qk.illegal)), Qk.contains || (Qk.contains = []), Qk.contains = [].concat(...Qk.contains.map((function(kk) {
            return function(kk) {
              kk.variants && !kk.cachedVariants && (kk.cachedVariants = kk.variants.map((function(Rk) {
                return Yk(kk, {
                  variants: null
                }, Rk)
              })));
              if (kk.cachedVariants) return kk.cachedVariants;
              if (wR(kk)) return Yk(kk, {
                starts: kk.starts ? Yk(kk.starts) : null
              });
              if (Object.isFrozen(kk)) return Yk(kk);
              return kk
            }("self" === kk ? Qk : kk)
          }))), Qk.contains.forEach((function(kk) {
            jk(kk, Tk)
          })), Qk.starts && jk(Qk.starts, wk), Tk.matcher = function(kk) {
            const Rk = new rk;
            return kk.contains.forEach((kk => Rk.addRule(kk.HA, {
              rule: kk,
              type: "HA"
            }))), kk.terminatorEnd && Rk.addRule(kk.terminatorEnd, {
              type: "end"
            }), kk.illegal && Rk.addRule(kk.illegal, {
              type: "illegal"
            }), Rk
          }(Tk), Tk
        }(kk)
    }

    function wR(kk) {
      return !!kk && (kk.endsWithParent || wR(kk.starts))
    }
    class TR extends Error {
      constructor(kk, Rk) {
        super(kk), this.name = "HTMLInjectionError", this.html = Rk
      }
    }
    const cR = rk,
      yR = Yk,
      UR = Symbol("nomatch"),
      AR = function(kk) {
        const rk = Object.create(null),
          Yk = Object.create(null),
          Qk = [];
        let wk = !0;
        const Tk = "Could not find the language '{}', did you forget to load/include a language module?",
          ck = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Uk = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: yk
        };

        function Dk(kk) {
          return Uk.noHighlightRe.test(kk)
        }

        function bk(kk, Rk, jk) {
          let rk = "",
            Yk = "";
          "object" === typeof Rk ? (rk = kk, jk = Rk.ignoreIllegals, Yk = Rk.language) : (RR("10.7.0", "highlight(lang, code, ...args) has been deprecated."), RR("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Yk = kk, rk = Rk), void 0 === jk && (jk = !0);
          const Qk = {
            code: rk,
            language: Yk
          };
          ak("before:highlight", Qk);
          const wk = Qk.result ? Qk.result : Bk(Qk.language, Qk.code, jk);
          return wk.code = Qk.code, ak("after:highlight", wk), wk
        }

        function Bk(kk, Rk, Yk, Qk) {
          const ck = Object.create(null);

          function yk() {
            if (!ak.keywords) return void zk.addText(Fk);
            let kk = 0;
            ak.keywordPatternRe.lastIndex = 0;
            let Rk = ak.keywordPatternRe.exec(Fk),
              jk = "";
            for (; Rk;) {
              jk += Fk.substring(kk, Rk.index);
              const Yk = Sk.case_insensitive ? Rk[0].toLowerCase() : Rk[0],
                Qk = (rk = Yk, ak.keywords[rk]);
              if (Qk) {
                const [kk, rk] = Qk;
                if (zk.addText(jk), jk = "", ck[Yk] = (ck[Yk] || 0) + 1, ck[Yk] <= 7 && (Hk += rk), kk.startsWith("_")) jk += Rk[0];
                else {
                  const jk = Sk.classNameAliases[kk] || kk;
                  Ck(Rk[0], jk)
                }
              } else jk += Rk[0];
              kk = ak.keywordPatternRe.lastIndex, Rk = ak.keywordPatternRe.exec(Fk)
            }
            var rk;
            jk += Fk.substring(kk), zk.addText(jk)
          }

          function Ak() {
            null != ak.subLanguage ? function() {
              if ("" === Fk) return;
              let kk = null;
              if ("string" === typeof ak.subLanguage) {
                if (!rk[ak.subLanguage]) return void zk.addText(Fk);
                kk = Bk(ak.subLanguage, Fk, !0, pk[ak.subLanguage]), pk[ak.subLanguage] = kk._top
              } else kk = Ik(Fk, ak.subLanguage.length ? ak.subLanguage : null);
              ak.relevance > 0 && (Hk += kk.relevance), zk.__addSublanguage(kk._emitter, kk.language)
            }() : yk(), Fk = ""
          }

          function Ck(kk, Rk) {
            "" !== kk && (zk.startScope(Rk), zk.addText(kk), zk.endScope())
          }

          function Ek(kk, Rk) {
            let jk = 1;
            const rk = Rk.length - 1;
            for (; jk <= rk;) {
              if (!kk._emit[jk]) {
                jk++;
                continue
              }
              const rk = Sk.classNameAliases[kk[jk]] || kk[jk],
                Yk = Rk[jk];
              rk ? Ck(Yk, rk) : (Fk = Yk, yk(), Fk = ""), jk++
            }
          }

          function Gk(kk, Rk) {
            return kk.scope && "string" === typeof kk.scope && zk.openNode(Sk.classNameAliases[kk.scope] || kk.scope), kk.beginScope && (kk.beginScope._wrap ? (Ck(Fk, Sk.classNameAliases[kk.beginScope._wrap] || kk.beginScope._wrap), Fk = "") : kk.beginScope._multi && (Ek(kk.beginScope, Rk), Fk = "")), ak = Object.create(kk, {
              parent: {
                value: ak
              }
            }), ak
          }

          function Lk(kk, Rk, rk) {
            let Yk = function(kk, Rk) {
              const jk = kk && kk.exec(Rk);
              return jk && 0 === jk.index
            }(kk.endRe, rk);
            if (Yk) {
              if (kk["on:end"]) {
                const rk = new jk(kk);
                kk["on:end"](Rk, rk), rk.isMatchIgnored && (Yk = !1)
              }
              if (Yk) {
                for (; kk.endsParent && kk.parent;) kk = kk.parent;
                return kk
              }
            }
            if (kk.endsWithParent) return Lk(kk.parent, Rk, rk)
          }

          function Dk(kk) {
            return 0 === ak.matcher.regexIndex ? (Fk += kk[0], 1) : (Xk = !0, 0)
          }

          function bk(kk) {
            const jk = kk[0],
              rk = Rk.substring(kk.index),
              Yk = Lk(ak, kk, rk);
            if (!Yk) return UR;
            const Qk = ak;
            ak.endScope && ak.endScope._wrap ? (Ak(), Ck(jk, ak.endScope._wrap)) : ak.endScope && ak.endScope._multi ? (Ak(), Ek(ak.endScope, kk)) : Qk.skip ? Fk += jk : (Qk.returnEnd || Qk.excludeEnd || (Fk += jk), Ak(), Qk.excludeEnd && (Fk = jk));
            do {
              ak.scope && zk.closeNode(), ak.skip || ak.subLanguage || (Hk += ak.relevance), ak = ak.parent
            } while (ak !== Yk.parent);
            return Yk.starts && Gk(Yk.starts, kk), Qk.returnEnd ? 0 : jk.length
          }
          let dk = {};

          function lk(rk, Qk) {
            const Tk = Qk && Qk[0];
            if (Fk += rk, null == Tk) return Ak(), 0;
            if ("HA" === dk.type && "end" === Qk.type && dk.index === Qk.index && "" === Tk) {
              if (Fk += Rk.slice(Qk.index, Qk.index + 1), !wk) {
                const Rk = new Error(`0 width match regex (${kk})`);
                throw Rk.languageName = kk, Rk.badRule = dk.rule, Rk
              }
              return 1
            }
            if (dk = Qk, "HA" === Qk.type) return function(kk) {
              const Rk = kk[0],
                rk = kk.rule,
                Yk = new jk(rk),
                Qk = [rk.__beforeBegin, rk["on:begin"]];
              for (const jk of Qk)
                if (jk && (jk(kk, Yk), Yk.isMatchIgnored)) return Dk(Rk);
              return rk.skip ? Fk += Rk : (rk.excludeBegin && (Fk += Rk), Ak(), rk.returnBegin || rk.excludeBegin || (Fk = Rk)), Gk(rk, kk), rk.returnBegin ? 0 : Rk.length
            }(Qk);
            if ("illegal" === Qk.type && !Yk) {
              const kk = new Error('Illegal lexeme "' + Tk + '" for mode "' + (ak.scope || "<unnamed>") + '"');
              throw kk.mode = ak, kk
            }
            if ("end" === Qk.type) {
              const kk = bk(Qk);
              if (kk !== UR) return kk
            }
            if ("illegal" === Qk.type && "" === Tk) return Fk += "\n", 1;
            if (tk > 1e5 && tk > 3 * Qk.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Fk += Tk, Tk.length
          }
          const Sk = qk(kk);
          if (!Sk) throw Mk(Tk.replace("{}", kk)), new Error('Unknown language: "' + kk + '"');
          const nk = QR(Sk);
          let Kk = "",
            ak = Qk || nk;
          const pk = {},
            zk = new Uk.__emitter(Uk);
          ! function() {
            const kk = [];
            for (let Rk = ak; Rk !== Sk; Rk = Rk.parent) Rk.scope && kk.unshift(Rk.scope);
            kk.forEach((kk => zk.openNode(kk)))
          }();
          let Fk = "",
            Hk = 0,
            Zk = 0,
            tk = 0,
            Xk = !1;
          try {
            if (Sk.__emitTokens) Sk.__emitTokens(Rk, zk);
            else {
              for (ak.matcher.considerAll();;) {
                tk++, Xk ? Xk = !1 : ak.matcher.considerAll(), ak.matcher.lastIndex = Zk;
                const kk = ak.matcher.exec(Rk);
                if (!kk) break;
                const jk = lk(Rk.substring(Zk, kk.index), kk);
                Zk = kk.index + jk
              }
              lk(Rk.substring(Zk))
            }
            return zk.finalize(), Kk = zk.toHTML(), {
              language: kk,
              value: Kk,
              relevance: Hk,
              illegal: !1,
              _emitter: zk,
              _top: ak
            }
          } catch (xk) {
            if (xk.message && xk.message.includes("Illegal")) return {
              language: kk,
              value: cR(Rk),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: xk.message,
                index: Zk,
                context: Rk.slice(Zk - 100, Zk + 100),
                mode: xk.mode,
                resultSoFar: Kk
              },
              _emitter: zk
            };
            if (wk) return {
              language: kk,
              value: cR(Rk),
              illegal: !1,
              relevance: 0,
              errorRaised: xk,
              _emitter: zk,
              _top: ak
            };
            throw xk
          }
        }

        function Ik(kk, Rk) {
          Rk = Rk || Uk.languages || Object.keys(rk);
          const jk = function(kk) {
              const Rk = {
                value: cR(kk),
                illegal: !1,
                relevance: 0,
                _top: ck,
                _emitter: new Uk.__emitter(Uk)
              };
              return Rk._emitter.addText(kk), Rk
            }(kk),
            Yk = Rk.filter(qk).filter(Kk).map((Rk => Bk(Rk, kk, !1)));
          Yk.unshift(jk);
          const Qk = Yk.sort(((kk, Rk) => {
              if (kk.relevance !== Rk.relevance) return Rk.relevance - kk.relevance;
              if (kk.language && Rk.language) {
                if (qk(kk.language).supersetOf === Rk.language) return 1;
                if (qk(Rk.language).supersetOf === kk.language) return -1
              }
              return 0
            })),
            [wk, Tk] = Qk,
            yk = wk;
          return yk.secondBest = Tk, yk
        }

        function dk(kk) {
          let Rk = null;
          const jk = function(kk) {
            let Rk = kk.className + " ";
            Rk += kk.parentNode ? kk.parentNode.className : "";
            const jk = Uk.languageDetectRe.exec(Rk);
            if (jk) {
              const Rk = qk(jk[1]);
              return Rk || (kR(Tk.replace("{}", jk[1])), kR("Falling back to no-highlight mode for this block.", kk)), Rk ? jk[1] : "no-highlight"
            }
            return Rk.split(/\s+/).find((kk => Dk(kk) || qk(kk)))
          }(kk);
          if (Dk(jk)) return;
          if (ak("before:highlightElement", {
              el: kk,
              language: jk
            }), kk.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", kk);
          if (kk.children.length > 0 && (Uk.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(kk)), Uk.throwUnescapedHTML)) {
            throw new TR("One of your code blocks includes unescaped HTML.", kk.innerHTML)
          }
          Rk = kk;
          const rk = Rk.textContent,
            Qk = jk ? bk(rk, {
              language: jk,
              ignoreIllegals: !0
            }) : Ik(rk);
          kk.innerHTML = Qk.value, kk.dataset.highlighted = "yes",
            function(kk, Rk, jk) {
              const rk = Rk && Yk[Rk] || jk;
              kk.classList.add("hljs"), kk.classList.add(`language-${rk}`)
            }(kk, jk, Qk.language), kk.result = {
              language: Qk.language,
              re: Qk.relevance,
              relevance: Qk.relevance
            }, Qk.secondBest && (kk.secondBest = {
              language: Qk.secondBest.language,
              relevance: Qk.secondBest.relevance
            }), ak("after:highlightElement", {
              el: kk,
              result: Qk,
              text: rk
            })
        }
        let lk = !1;

        function Sk() {
          if ("loading" === document.readyState) return lk || window.addEventListener("DOMContentLoaded", (function() {
            Sk()
          }), !1), void(lk = !0);
          document.querySelectorAll(Uk.cssSelector).forEach(dk)
        }

        function qk(kk) {
          return kk = (kk || "").toLowerCase(), rk[kk] || rk[Yk[kk]]
        }

        function nk(kk, Rk) {
          let {
            languageName: jk
          } = Rk;
          "string" === typeof kk && (kk = [kk]), kk.forEach((kk => {
            Yk[kk.toLowerCase()] = jk
          }))
        }

        function Kk(kk) {
          const Rk = qk(kk);
          return Rk && !Rk.disableAutodetect
        }

        function ak(kk, Rk) {
          const jk = kk;
          Qk.forEach((function(kk) {
            kk[jk] && kk[jk](Rk)
          }))
        }
        Object.assign(kk, {
          highlight: bk,
          highlightAuto: Ik,
          highlightAll: Sk,
          highlightElement: dk,
          highlightBlock: function(kk) {
            return RR("10.7.0", "highlightBlock will be removed entirely in v12.0"), RR("10.7.0", "Please use highlightElement now."), dk(kk)
          },
          configure: function(kk) {
            Uk = yR(Uk, kk)
          },
          initHighlighting: () => {
            Sk(), RR("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Sk(), RR("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Rk, jk) {
            let Yk = null;
            try {
              Yk = jk(kk)
            } catch (Qk) {
              if (Mk("Language definition for '{}' could not be registered.".replace("{}", Rk)), !wk) throw Qk;
              Mk(Qk), Yk = ck
            }
            Yk.name || (Yk.name = Rk), rk[Rk] = Yk, Yk.rawDefinition = jk.bind(null, kk), Yk.aliases && nk(Yk.aliases, {
              languageName: Rk
            })
          },
          unregisterLanguage: function(kk) {
            delete rk[kk];
            for (const Rk of Object.keys(Yk)) Yk[Rk] === kk && delete Yk[Rk]
          },
          listLanguages: function() {
            return Object.keys(rk)
          },
          getLanguage: qk,
          registerAliases: nk,
          autoDetection: Kk,
          inherit: yR,
          addPlugin: function(kk) {
            ! function(kk) {
              kk["before:highlightBlock"] && !kk["before:highlightElement"] && (kk["before:highlightElement"] = Rk => {
                kk["before:highlightBlock"](Object.assign({
                  block: Rk.el
                }, Rk))
              }), kk["after:highlightBlock"] && !kk["after:highlightElement"] && (kk["after:highlightElement"] = Rk => {
                kk["after:highlightBlock"](Object.assign({
                  block: Rk.el
                }, Rk))
              })
            }(kk), Qk.push(kk)
          },
          removePlugin: function(kk) {
            const Rk = Qk.indexOf(kk); - 1 !== Rk && Qk.splice(Rk, 1)
          }
        }), kk.debugMode = function() {
          wk = !1
        }, kk.safeMode = function() {
          wk = !0
        }, kk.versionString = "11.11.1", kk.regex = {
          concat: Gk,
          lookahead: Ak,
          either: Lk,
          optional: Ek,
          anyNumberOfTimes: Ck
        };
        for (const jk in fk) "object" === typeof fk[jk] && Rk(fk[jk]);
        return Object.assign(kk, fk), kk
      },
      CR = AR({});
    CR.newInstance = () => AR({}), kk.exports = CR, CR.HighlightJS = CR, CR.default = CR
  },
  7720: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = jk(7722)
  },
  7725: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    const rk = "[A-Za-z$_][0-9A-Za-z$_]*",
      Yk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Qk = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      wk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Tk = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ck = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      yk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Uk = [].concat(ck, wk, Tk);

    function Ak(kk) {
      const Rk = kk.regex,
        jk = rk,
        Ak = "<>",
        Ck = "</>",
        Ek = {
          HA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, Rk) => {
            const jk = kk[0].length + kk.index,
              rk = kk.input[jk];
            if ("<" === rk || "," === rk) return void Rk.ignoreMatch();
            let Yk;
            ">" === rk && (((kk, Rk) => {
              let {
                after: jk
              } = Rk;
              const rk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(rk, jk)
            })(kk, {
              after: jk
            }) || Rk.ignoreMatch());
            const Qk = kk.input.substring(jk);
            ((Yk = Qk.match(/^\s*=/)) || (Yk = Qk.match(/^\s+extends\s+/)) && 0 === Yk.index) && Rk.ignoreMatch()
          }
        },
        Gk = {
          $pattern: rk,
          keyword: Yk,
          literal: Qk,
          built_in: Uk,
          "variable.language": yk
        },
        Lk = "[0-9](_?[0-9])*",
        Dk = `\\.(${Lk})`,
        bk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Bk = {
          className: "number",
          variants: [{
            HA: `(\\b(${bk})((${Dk})|\\.)?|(${Dk}))[eE][+-]?(${Lk})\\b`
          }, {
            HA: `\\b(${bk})\\b((${Dk})\\b|\\.)?|(${Dk})\\b`
          }, {
            HA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            HA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            HA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            HA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            HA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ik = {
          className: "subst",
          HA: "\\$\\{",
          end: "\\}",
          keywords: Gk,
          contains: []
        },
        dk = {
          HA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "xml"
          }
        },
        lk = {
          HA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "css"
          }
        },
        Sk = {
          HA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "graphql"
          }
        },
        qk = {
          className: "string",
          HA: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, Ik]
        },
        nk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              HA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                HA: "@[A-Za-z]+"
              }, {
                className: "type",
                HA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                HA: jk + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                HA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        Kk = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, {
          match: /\$\d+/
        }, Bk];
      Ik.contains = Kk.concat({
        HA: /\{/,
        end: /\}/,
        keywords: Gk,
        contains: ["self"].concat(Kk)
      });
      const ak = [].concat(nk, Ik.contains),
        pk = ak.concat([{
          HA: /(\s*)\(/,
          end: /\)/,
          keywords: Gk,
          contains: ["self"].concat(ak)
        }]),
        zk = {
          className: "params",
          HA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Gk,
          contains: pk
        },
        Fk = {
          variants: [{
            match: [/class/, /\s+/, jk, /\s+/, /extends/, /\s+/, Rk.concat(jk, "(", Rk.concat(/\./, jk), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, jk],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Hk = {
          relevance: 0,
          match: Rk.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...wk, ...Tk]
          }
        },
        Zk = {
          variants: [{
            match: [/function/, /\s+/, jk, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [zk],
          illegal: /%/
        };
      const tk = {
        match: Rk.concat(/\b/, (Xk = [...ck, "super", "import"].map((kk => `${kk}\\s*\\(`)), Rk.concat("(?!", Xk.join("|"), ")")), jk, Rk.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Xk;
      const xk = {
          HA: Rk.concat(/\./, Rk.lookahead(Rk.concat(jk, /(?![0-9A-Za-z$_(])/))),
          end: jk,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Jk = {
          match: [/get|set/, /\s+/, jk, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            HA: /\(\)/
          }, zk]
        },
        Nk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        vk = {
          match: [/const|var|let/, /\s+/, jk, /\s*/, /=\s*/, /(async\s*)?/, Rk.lookahead(Nk)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [zk]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Gk,
        exports: {
          PARAMS_CONTAINS: pk,
          CLASS_REFERENCE: Hk
        },
        illegal: /#(?![$_A-z])/,
        contains: [kk.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          HA: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, nk, {
          match: /\$\d+/
        }, Bk, Hk, {
          scope: "attr",
          match: jk + Rk.lookahead(":"),
          relevance: 0
        }, vk, {
          HA: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [nk, kk.REGEXP_MODE, {
            className: "function",
            HA: Nk,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                HA: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                HA: /\(\s*\)/,
                skip: !0
              }, {
                HA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Gk,
                contains: pk
              }]
            }]
          }, {
            HA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              HA: Ak,
              end: Ck
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              HA: Ek.HA,
              "on:begin": Ek.isTrulyOpeningTag,
              end: Ek.end
            }],
            subLanguage: "xml",
            contains: [{
              HA: Ek.HA,
              end: Ek.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Zk, {
          beginKeywords: "while if switch catch for"
        }, {
          HA: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [zk, kk.inherit(kk.TITLE_MODE, {
            HA: jk,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, xk, {
          match: "\\$" + jk,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [zk]
        }, tk, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Fk, Jk, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7727: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    const rk = "[A-Za-z$_][0-9A-Za-z$_]*",
      Yk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Qk = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      wk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Tk = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ck = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      yk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Uk = [].concat(ck, wk, Tk);

    function Ak(kk) {
      const Rk = kk.regex,
        jk = rk,
        Ak = "<>",
        Ck = "</>",
        Ek = {
          HA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, Rk) => {
            const jk = kk[0].length + kk.index,
              rk = kk.input[jk];
            if ("<" === rk || "," === rk) return void Rk.ignoreMatch();
            let Yk;
            ">" === rk && (((kk, Rk) => {
              let {
                after: jk
              } = Rk;
              const rk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(rk, jk)
            })(kk, {
              after: jk
            }) || Rk.ignoreMatch());
            const Qk = kk.input.substring(jk);
            ((Yk = Qk.match(/^\s*=/)) || (Yk = Qk.match(/^\s+extends\s+/)) && 0 === Yk.index) && Rk.ignoreMatch()
          }
        },
        Gk = {
          $pattern: rk,
          keyword: Yk,
          literal: Qk,
          built_in: Uk,
          "variable.language": yk
        },
        Lk = "[0-9](_?[0-9])*",
        Dk = `\\.(${Lk})`,
        bk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Bk = {
          className: "number",
          variants: [{
            HA: `(\\b(${bk})((${Dk})|\\.)?|(${Dk}))[eE][+-]?(${Lk})\\b`
          }, {
            HA: `\\b(${bk})\\b((${Dk})\\b|\\.)?|(${Dk})\\b`
          }, {
            HA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            HA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            HA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            HA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            HA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ik = {
          className: "subst",
          HA: "\\$\\{",
          end: "\\}",
          keywords: Gk,
          contains: []
        },
        dk = {
          HA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "xml"
          }
        },
        lk = {
          HA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "css"
          }
        },
        Sk = {
          HA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ik],
            subLanguage: "graphql"
          }
        },
        qk = {
          className: "string",
          HA: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, Ik]
        },
        nk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              HA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                HA: "@[A-Za-z]+"
              }, {
                className: "type",
                HA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                HA: jk + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                HA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        Kk = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, {
          match: /\$\d+/
        }, Bk];
      Ik.contains = Kk.concat({
        HA: /\{/,
        end: /\}/,
        keywords: Gk,
        contains: ["self"].concat(Kk)
      });
      const ak = [].concat(nk, Ik.contains),
        pk = ak.concat([{
          HA: /(\s*)\(/,
          end: /\)/,
          keywords: Gk,
          contains: ["self"].concat(ak)
        }]),
        zk = {
          className: "params",
          HA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Gk,
          contains: pk
        },
        Fk = {
          variants: [{
            match: [/class/, /\s+/, jk, /\s+/, /extends/, /\s+/, Rk.concat(jk, "(", Rk.concat(/\./, jk), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, jk],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Hk = {
          relevance: 0,
          match: Rk.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...wk, ...Tk]
          }
        },
        Zk = {
          variants: [{
            match: [/function/, /\s+/, jk, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [zk],
          illegal: /%/
        };
      const tk = {
        match: Rk.concat(/\b/, (Xk = [...ck, "super", "import"].map((kk => `${kk}\\s*\\(`)), Rk.concat("(?!", Xk.join("|"), ")")), jk, Rk.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Xk;
      const xk = {
          HA: Rk.concat(/\./, Rk.lookahead(Rk.concat(jk, /(?![0-9A-Za-z$_(])/))),
          end: jk,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Jk = {
          match: [/get|set/, /\s+/, jk, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            HA: /\(\)/
          }, zk]
        },
        Nk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        vk = {
          match: [/const|var|let/, /\s+/, jk, /\s*/, /=\s*/, /(async\s*)?/, Rk.lookahead(Nk)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [zk]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Gk,
        exports: {
          PARAMS_CONTAINS: pk,
          CLASS_REFERENCE: Hk
        },
        illegal: /#(?![$_A-z])/,
        contains: [kk.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          HA: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, nk, {
          match: /\$\d+/
        }, Bk, Hk, {
          scope: "attr",
          match: jk + Rk.lookahead(":"),
          relevance: 0
        }, vk, {
          HA: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [nk, kk.REGEXP_MODE, {
            className: "function",
            HA: Nk,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                HA: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                HA: /\(\s*\)/,
                skip: !0
              }, {
                HA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Gk,
                contains: pk
              }]
            }]
          }, {
            HA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              HA: Ak,
              end: Ck
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              HA: Ek.HA,
              "on:begin": Ek.isTrulyOpeningTag,
              end: Ek.end
            }],
            subLanguage: "xml",
            contains: [{
              HA: Ek.HA,
              end: Ek.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Zk, {
          beginKeywords: "while if switch catch for"
        }, {
          HA: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [zk, kk.inherit(kk.TITLE_MODE, {
            HA: jk,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, xk, {
          match: "\\$" + jk,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [zk]
        }, tk, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Fk, Jk, {
          match: /\$[(.]/
        }]
      }
    }

    function Ck(kk) {
      const Rk = kk.regex,
        jk = Ak(kk),
        wk = rk,
        Tk = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        ck = {
          HA: [/namespace/, /\s+/, kk.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Ck = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Tk
          },
          contains: [jk.exports.CLASS_REFERENCE]
        },
        Ek = {
          $pattern: rk,
          keyword: Yk.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Qk,
          built_in: Uk.concat(Tk),
          "variable.language": yk
        },
        Gk = {
          className: "meta",
          HA: "@" + wk
        },
        Lk = (kk, Rk, jk) => {
          const rk = kk.contains.findIndex((kk => kk.label === Rk));
          if (-1 === rk) throw new Error("can not find mode to replace");
          kk.contains.splice(rk, 1, jk)
        };
      Object.assign(jk.keywords, Ek), jk.exports.PARAMS_CONTAINS.push(Gk);
      const Dk = jk.contains.find((kk => "attr" === kk.scope)),
        bk = Object.assign({}, Dk, {
          match: Rk.concat(wk, Rk.lookahead(/\s*\?:/))
        });
      jk.exports.PARAMS_CONTAINS.push([jk.exports.CLASS_REFERENCE, Dk, bk]), jk.contains = jk.contains.concat([Gk, ck, Ck, bk]), Lk(jk, "shebang", kk.SHEBANG()), Lk(jk, "use_strict", {
        className: "meta",
        relevance: 10,
        HA: /^\s*['"]use strict['"]/
      });
      return jk.contains.find((kk => "func.def" === kk.label)).relevance = 0, Object.assign(jk, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);