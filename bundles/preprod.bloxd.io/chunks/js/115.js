export const id = 115;
export const ids = [115];
export const modules = {
  8507: kk => {
    function ek(kk) {
      return kk instanceof Map ? kk.clear = kk.delete = kk.set = function() {
        throw new Error("map is read-only")
      } : kk instanceof Set && (kk.add = kk.clear = kk.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(kk), Object.getOwnPropertyNames(kk).forEach((Ck => {
        const Xk = kk[Ck],
          Sk = typeof Xk;
        "object" !== Sk && "function" !== Sk || Object.isFrozen(Xk) || ek(Xk)
      })), kk
    }
    class Ck {
      constructor(kk) {
        void 0 === kk.data && (kk.data = {}), this.data = kk.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Xk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Sk(kk) {
      const ek = Object.create(null);
      for (const Tk in kk) ek[Tk] = kk[Tk];
      for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
      return Xk.forEach((function(kk) {
        for (const Ck in kk) ek[Ck] = kk[Ck]
      })), ek
    }
    const Tk = kk => !!kk.scope;
    class wk {
      constructor(kk, ek) {
        this.buffer = "", this.classPrefix = ek.classPrefix, kk.walk(this)
      }
      addText(kk) {
        this.buffer += Xk(kk)
      }
      openNode(kk) {
        if (!Tk(kk)) return;
        const ek = ((kk, ek) => {
          let {
            prefix: Ck
          } = ek;
          if (kk.startsWith("language:")) return kk.replace("language:", "language-");
          if (kk.includes(".")) {
            const ek = kk.split(".");
            return [`${Ck}${ek.shift()}`, ...ek.map(((kk, ek) => `${kk}${"_".repeat(ek+1)}`))].join(" ")
          }
          return `${Ck}${kk}`
        })(kk.scope, {
          prefix: this.classPrefix
        });
        this.span(ek)
      }
      closeNode(kk) {
        Tk(kk) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(kk) {
        this.buffer += `<span class="${kk}">`
      }
    }
    const ik = function() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ek = {
        children: []
      };
      return Object.assign(ek, kk), ek
    };
    class Gk {
      constructor() {
        this.rootNode = ik(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(kk) {
        this.top.children.push(kk)
      }
      openNode(kk) {
        const ek = ik({
          scope: kk
        });
        this.add(ek), this.stack.push(ek)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.rootNode, null, 4)
      }
      walk(kk) {
        return this.constructor._walk(kk, this.rootNode)
      }
      static _walk(kk, ek) {
        return "string" === typeof ek ? kk.addText(ek) : ek.children && (kk.openNode(ek), ek.children.forEach((ek => this._walk(kk, ek))), kk.closeNode(ek)), kk
      }
      static _collapse(kk) {
        "string" !== typeof kk && kk.children && (kk.children.every((kk => "string" === typeof kk)) ? kk.children = [kk.children.join("")] : kk.children.forEach((kk => {
          Gk._collapse(kk)
        })))
      }
    }
    class Vk extends Gk {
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
      __addSublanguage(kk, ek) {
        const Ck = kk.root;
        ek && (Ck.scope = `language:${ek}`), this.add(Ck)
      }
      toHTML() {
        return new wk(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Yk(kk) {
      return kk ? "string" === typeof kk ? kk : kk.source : null
    }

    function dk(kk) {
      return Qk("(?=", kk, ")")
    }

    function uk(kk) {
      return Qk("(?:", kk, ")*")
    }

    function Kk(kk) {
      return Qk("(?:", kk, ")?")
    }

    function Qk() {
      for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
      return ek.map((kk => Yk(kk))).join("")
    }

    function Jk() {
      for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
      const Xk = function(kk) {
        const ek = kk[kk.length - 1];
        return "object" === typeof ek && ek.constructor === Object ? (kk.splice(kk.length - 1, 1), ek) : {}
      }(ek);
      return "(" + (Xk.capture ? "" : "?:") + ek.map((kk => Yk(kk))).join("|") + ")"
    }

    function Pk(kk) {
      return new RegExp(kk.toString() + "|").exec("").length - 1
    }
    const xk = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ck(kk, ek) {
      let {
        joinWith: Ck
      } = ek, Xk = 0;
      return kk.map((kk => {
        Xk += 1;
        const ek = Xk;
        let Ck = Yk(kk),
          Sk = "";
        for (; Ck.length > 0;) {
          const kk = xk.exec(Ck);
          if (!kk) {
            Sk += Ck;
            break
          }
          Sk += Ck.substring(0, kk.index), Ck = Ck.substring(kk.index + kk[0].length), "\\" === kk[0][0] && kk[1] ? Sk += "\\" + String(Number(kk[1]) + ek) : (Sk += kk[0], "(" === kk[0] && Xk++)
        }
        return Sk
      })).map((kk => `(${kk})`)).join(Ck)
    }
    const Ak = "[a-zA-Z]\\w*",
      yk = "[a-zA-Z_]\\w*",
      Uk = "\\b\\d+(\\.\\d+)?",
      Rk = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      lk = "\\b(0b[01]+)",
      pk = {
        xd: "\\\\[\\s\\S]",
        relevance: 0
      },
      nk = {
        scope: "string",
        xd: "'",
        end: "'",
        illegal: "\\n",
        contains: [pk]
      },
      fk = {
        scope: "string",
        xd: '"',
        end: '"',
        illegal: "\\n",
        contains: [pk]
      },
      Zk = function(kk, ek) {
        const Ck = Sk({
          scope: "comment",
          xd: kk,
          end: ek,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Ck.contains.push({
          scope: "doctag",
          xd: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Xk = Jk("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Ck.contains.push({
          xd: Qk(/[ ]+/, "(", Xk, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Ck
      },
      ak = Zk("//", "$"),
      qk = Zk("/\\*", "\\*/"),
      bk = Zk("#", "$"),
      rk = {
        scope: "number",
        xd: Uk,
        relevance: 0
      },
      Mk = {
        scope: "number",
        xd: Rk,
        relevance: 0
      },
      jk = {
        scope: "number",
        xd: lk,
        relevance: 0
      },
      Lk = {
        scope: "regexp",
        xd: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [pk, {
          xd: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [pk]
        }]
      },
      zk = {
        scope: "title",
        xd: Ak,
        relevance: 0
      },
      hk = {
        scope: "title",
        xd: yk,
        relevance: 0
      },
      Dk = {
        xd: "\\.\\s*" + yk,
        relevance: 0
      };
    var Ek = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: nk,
      BACKSLASH_ESCAPE: pk,
      BINARY_NUMBER_MODE: jk,
      BINARY_NUMBER_RE: lk,
      COMMENT: Zk,
      C_BLOCK_COMMENT_MODE: qk,
      C_LINE_COMMENT_MODE: ak,
      C_NUMBER_MODE: Mk,
      C_NUMBER_RE: Rk,
      END_SAME_AS_BEGIN: function(kk) {
        return Object.assign(kk, {
          "on:begin": (kk, ek) => {
            ek.data._beginMatch = kk[1]
          },
          "on:end": (kk, ek) => {
            ek.data._beginMatch !== kk[1] && ek.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: bk,
      IDENT_RE: Ak,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Dk,
      NUMBER_MODE: rk,
      NUMBER_RE: Uk,
      PHRASAL_WORDS_MODE: {
        xd: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: fk,
      REGEXP_MODE: Lk,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ek = /^#![ ]*\//;
        return kk.binary && (kk.xd = Qk(ek, /.*\b/, kk.binary, /\b.*/)), Sk({
          scope: "meta",
          xd: ek,
          end: /$/,
          relevance: 0,
          "on:begin": (kk, ek) => {
            0 !== kk.index && ek.ignoreMatch()
          }
        }, kk)
      },
      TITLE_MODE: zk,
      UNDERSCORE_IDENT_RE: yk,
      UNDERSCORE_TITLE_MODE: hk
    });

    function sk(kk, ek) {
      "." === kk.input[kk.index - 1] && ek.ignoreMatch()
    }

    function Ik(kk, ek) {
      void 0 !== kk.className && (kk.scope = kk.className, delete kk.className)
    }

    function tk(kk, ek) {
      ek && kk.beginKeywords && (kk.xd = "\\b(" + kk.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", kk.__beforeBegin = sk, kk.keywords = kk.keywords || kk.beginKeywords, delete kk.beginKeywords, void 0 === kk.relevance && (kk.relevance = 0))
    }

    function Wk(kk, ek) {
      Array.isArray(kk.illegal) && (kk.illegal = Jk(...kk.illegal))
    }

    function Hk(kk, ek) {
      if (kk.match) {
        if (kk.xd || kk.end) throw new Error("begin & end are not supported with match");
        kk.xd = kk.match, delete kk.match
      }
    }

    function vk(kk, ek) {
      void 0 === kk.relevance && (kk.relevance = 1)
    }
    const mk = (kk, ek) => {
        if (!kk.beforeMatch) return;
        if (kk.starts) throw new Error("beforeMatch cannot be used with starts");
        const Ck = Object.assign({}, kk);
        Object.keys(kk).forEach((ek => {
          delete kk[ek]
        })), kk.keywords = Ck.keywords, kk.xd = Qk(Ck.beforeMatch, dk(Ck.xd)), kk.starts = {
          relevance: 0,
          contains: [Object.assign(Ck, {
            endsParent: !0
          })]
        }, kk.relevance = 0, delete Ck.beforeMatch
      },
      Ok = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function gk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Xk = Object.create(null);
      return "string" === typeof kk ? Sk(Ck, kk.split(" ")) : Array.isArray(kk) ? Sk(Ck, kk) : Object.keys(kk).forEach((function(Ck) {
        Object.assign(Xk, gk(kk[Ck], ek, Ck))
      })), Xk;

      function Sk(kk, Ck) {
        ek && (Ck = Ck.map((kk => kk.toLowerCase()))), Ck.forEach((function(ek) {
          const Ck = ek.split("|");
          Xk[Ck[0]] = [kk, Nk(Ck[0], Ck[1])]
        }))
      }
    }

    function Nk(kk, ek) {
      return ek ? Number(ek) : function(kk) {
        return Ok.includes(kk.toLowerCase())
      }(kk) ? 0 : 1
    }
    const Bk = {},
      Fk = kk => {
        console.error(kk)
      },
      ke = function(kk) {
        for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
        console.log(`WARN: ${kk}`, ...Ck)
      },
      ee = (kk, ek) => {
        Bk[`${kk}/${ek}`] || (console.log(`Deprecated as of ${kk}. ${ek}`), Bk[`${kk}/${ek}`] = !0)
      },
      Ce = new Error;

    function Xe(kk, ek, Ck) {
      let {
        key: Xk
      } = Ck, Sk = 0;
      const Tk = kk[Xk],
        wk = {},
        ik = {};
      for (let Gk = 1; Gk <= ek.length; Gk++) ik[Gk + Sk] = Tk[Gk], wk[Gk + Sk] = !0, Sk += Pk(ek[Gk - 1]);
      kk[Xk] = ik, kk[Xk]._emit = wk, kk[Xk]._multi = !0
    }

    function Se(kk) {
      ! function(kk) {
        kk.scope && "object" === typeof kk.scope && null !== kk.scope && (kk.beginScope = kk.scope, delete kk.scope)
      }(kk), "string" === typeof kk.beginScope && (kk.beginScope = {
          _wrap: kk.beginScope
        }), "string" === typeof kk.endScope && (kk.endScope = {
          _wrap: kk.endScope
        }),
        function(kk) {
          if (Array.isArray(kk.xd)) {
            if (kk.skip || kk.excludeBegin || kk.returnBegin) throw Fk("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), Ce;
            if ("object" !== typeof kk.beginScope || null === kk.beginScope) throw Fk("beginScope must be object"), Ce;
            Xe(kk, kk.xd, {
              key: "beginScope"
            }), kk.xd = ck(kk.xd, {
              joinWith: ""
            })
          }
        }(kk),
        function(kk) {
          if (Array.isArray(kk.end)) {
            if (kk.skip || kk.excludeEnd || kk.returnEnd) throw Fk("skip, excludeEnd, returnEnd not compatible with endScope: {}"), Ce;
            if ("object" !== typeof kk.endScope || null === kk.endScope) throw Fk("endScope must be object"), Ce;
            Xe(kk, kk.end, {
              key: "endScope"
            }), kk.end = ck(kk.end, {
              joinWith: ""
            })
          }
        }(kk)
    }

    function oe(kk) {
      function ek(ek, Ck) {
        return new RegExp(Yk(ek), "m" + (kk.case_insensitive ? "i" : "") + (kk.unicodeRegex ? "u" : "") + (Ck ? "g" : ""))
      }
      class Ck {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(kk, ek) {
          ek.position = this.position++, this.matchIndexes[this.matchAt] = ek, this.regexes.push([ek, kk]), this.matchAt += Pk(kk) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const kk = this.regexes.map((kk => kk[1]));
          this.matcherRe = ek(ck(kk, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(kk) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ek = this.matcherRe.exec(kk);
          if (!ek) return null;
          const Ck = ek.findIndex(((kk, ek) => ek > 0 && void 0 !== kk)),
            Xk = this.matchIndexes[Ck];
          return ek.splice(0, Ck), Object.assign(ek, Xk)
        }
      }
      class Xk {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(kk) {
          if (this.multiRegexes[kk]) return this.multiRegexes[kk];
          const ek = new Ck;
          return this.rules.slice(kk).forEach((kk => {
            let [Ck, Xk] = kk;
            return ek.addRule(Ck, Xk)
          })), ek.compile(), this.multiRegexes[kk] = ek, ek
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(kk, ek) {
          this.rules.push([kk, ek]), "xd" === ek.type && this.count++
        }
        exec(kk) {
          const ek = this.getMatcher(this.regexIndex);
          ek.lastIndex = this.lastIndex;
          let Ck = ek.exec(kk);
          if (this.resumingScanAtSamePosition())
            if (Ck && Ck.index === this.lastIndex);
            else {
              const ek = this.getMatcher(0);
              ek.lastIndex = this.lastIndex + 1, Ck = ek.exec(kk)
            } return Ck && (this.regexIndex += Ck.position + 1, this.regexIndex === this.count && this.considerAll()), Ck
        }
      }
      if (kk.compilerExtensions || (kk.compilerExtensions = []), kk.contains && kk.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return kk.classNameAliases = Sk(kk.classNameAliases || {}),
        function Ck(Tk, wk) {
          const ik = Tk;
          if (Tk.isCompiled) return ik;
          [Ik, Hk, Se, mk].forEach((kk => kk(Tk, wk))), kk.compilerExtensions.forEach((kk => kk(Tk, wk))), Tk.__beforeBegin = null, [tk, Wk, vk].forEach((kk => kk(Tk, wk))), Tk.isCompiled = !0;
          let Gk = null;
          return "object" === typeof Tk.keywords && Tk.keywords.$pattern && (Tk.keywords = Object.assign({}, Tk.keywords), Gk = Tk.keywords.$pattern, delete Tk.keywords.$pattern), Gk = Gk || /\w+/, Tk.keywords && (Tk.keywords = gk(Tk.keywords, kk.case_insensitive)), ik.keywordPatternRe = ek(Gk, !0), wk && (Tk.xd || (Tk.xd = /\B|\b/), ik.beginRe = ek(ik.xd), Tk.end || Tk.endsWithParent || (Tk.end = /\B|\b/), Tk.end && (ik.endRe = ek(ik.end)), ik.terminatorEnd = Yk(ik.end) || "", Tk.endsWithParent && wk.terminatorEnd && (ik.terminatorEnd += (Tk.end ? "|" : "") + wk.terminatorEnd)), Tk.illegal && (ik.illegalRe = ek(Tk.illegal)), Tk.contains || (Tk.contains = []), Tk.contains = [].concat(...Tk.contains.map((function(kk) {
            return function(kk) {
              kk.variants && !kk.cachedVariants && (kk.cachedVariants = kk.variants.map((function(ek) {
                return Sk(kk, {
                  variants: null
                }, ek)
              })));
              if (kk.cachedVariants) return kk.cachedVariants;
              if (Te(kk)) return Sk(kk, {
                starts: kk.starts ? Sk(kk.starts) : null
              });
              if (Object.isFrozen(kk)) return Sk(kk);
              return kk
            }("self" === kk ? Tk : kk)
          }))), Tk.contains.forEach((function(kk) {
            Ck(kk, ik)
          })), Tk.starts && Ck(Tk.starts, wk), ik.matcher = function(kk) {
            const ek = new Xk;
            return kk.contains.forEach((kk => ek.addRule(kk.xd, {
              rule: kk,
              type: "xd"
            }))), kk.terminatorEnd && ek.addRule(kk.terminatorEnd, {
              type: "end"
            }), kk.illegal && ek.addRule(kk.illegal, {
              type: "illegal"
            }), ek
          }(ik), ik
        }(kk)
    }

    function Te(kk) {
      return !!kk && (kk.endsWithParent || Te(kk.starts))
    }
    class we extends Error {
      constructor(kk, ek) {
        super(kk), this.name = "HTMLInjectionError", this.html = ek
      }
    }
    const ie = Xk,
      Ge = Sk,
      Ve = Symbol("nomatch"),
      Ye = function(kk) {
        const Xk = Object.create(null),
          Sk = Object.create(null),
          Tk = [];
        let wk = !0;
        const ik = "Could not find the language '{}', did you forget to load/include a language module?",
          Gk = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Yk = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Vk
        };

        function Pk(kk) {
          return Yk.noHighlightRe.test(kk)
        }

        function xk(kk, ek, Ck) {
          let Xk = "",
            Sk = "";
          "object" === typeof ek ? (Xk = kk, Ck = ek.ignoreIllegals, Sk = ek.language) : (ee("10.7.0", "highlight(lang, code, ...args) has been deprecated."), ee("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Sk = kk, Xk = ek), void 0 === Ck && (Ck = !0);
          const Tk = {
            code: Xk,
            language: Sk
          };
          fk("before:highlight", Tk);
          const wk = Tk.result ? Tk.result : ck(Tk.language, Tk.code, Ck);
          return wk.code = Tk.code, fk("after:highlight", wk), wk
        }

        function ck(kk, ek, Sk, Tk) {
          const Gk = Object.create(null);

          function Vk() {
            if (!fk.keywords) return void ak.addText(qk);
            let kk = 0;
            fk.keywordPatternRe.lastIndex = 0;
            let ek = fk.keywordPatternRe.exec(qk),
              Ck = "";
            for (; ek;) {
              Ck += qk.substring(kk, ek.index);
              const Sk = Rk.case_insensitive ? ek[0].toLowerCase() : ek[0],
                Tk = (Xk = Sk, fk.keywords[Xk]);
              if (Tk) {
                const [kk, Xk] = Tk;
                if (ak.addText(Ck), Ck = "", Gk[Sk] = (Gk[Sk] || 0) + 1, Gk[Sk] <= 7 && (bk += Xk), kk.startsWith("_")) Ck += ek[0];
                else {
                  const Ck = Rk.classNameAliases[kk] || kk;
                  uk(ek[0], Ck)
                }
              } else Ck += ek[0];
              kk = fk.keywordPatternRe.lastIndex, ek = fk.keywordPatternRe.exec(qk)
            }
            var Xk;
            Ck += qk.substring(kk), ak.addText(Ck)
          }

          function dk() {
            null != fk.subLanguage ? function() {
              if ("" === qk) return;
              let kk = null;
              if ("string" === typeof fk.subLanguage) {
                if (!Xk[fk.subLanguage]) return void ak.addText(qk);
                kk = ck(fk.subLanguage, qk, !0, Zk[fk.subLanguage]), Zk[fk.subLanguage] = kk._top
              } else kk = Ak(qk, fk.subLanguage.length ? fk.subLanguage : null);
              fk.relevance > 0 && (bk += kk.relevance), ak.__addSublanguage(kk._emitter, kk.language)
            }() : Vk(), qk = ""
          }

          function uk(kk, ek) {
            "" !== kk && (ak.startScope(ek), ak.addText(kk), ak.endScope())
          }

          function Kk(kk, ek) {
            let Ck = 1;
            const Xk = ek.length - 1;
            for (; Ck <= Xk;) {
              if (!kk._emit[Ck]) {
                Ck++;
                continue
              }
              const Xk = Rk.classNameAliases[kk[Ck]] || kk[Ck],
                Sk = ek[Ck];
              Xk ? uk(Sk, Xk) : (qk = Sk, Vk(), qk = ""), Ck++
            }
          }

          function Qk(kk, ek) {
            return kk.scope && "string" === typeof kk.scope && ak.openNode(Rk.classNameAliases[kk.scope] || kk.scope), kk.beginScope && (kk.beginScope._wrap ? (uk(qk, Rk.classNameAliases[kk.beginScope._wrap] || kk.beginScope._wrap), qk = "") : kk.beginScope._multi && (Kk(kk.beginScope, ek), qk = "")), fk = Object.create(kk, {
              parent: {
                value: fk
              }
            }), fk
          }

          function Jk(kk, ek, Xk) {
            let Sk = function(kk, ek) {
              const Ck = kk && kk.exec(ek);
              return Ck && 0 === Ck.index
            }(kk.endRe, Xk);
            if (Sk) {
              if (kk["on:end"]) {
                const Xk = new Ck(kk);
                kk["on:end"](ek, Xk), Xk.isMatchIgnored && (Sk = !1)
              }
              if (Sk) {
                for (; kk.endsParent && kk.parent;) kk = kk.parent;
                return kk
              }
            }
            if (kk.endsWithParent) return Jk(kk.parent, ek, Xk)
          }

          function Pk(kk) {
            return 0 === fk.matcher.regexIndex ? (qk += kk[0], 1) : (jk = !0, 0)
          }

          function xk(kk) {
            const Ck = kk[0],
              Xk = ek.substring(kk.index),
              Sk = Jk(fk, kk, Xk);
            if (!Sk) return Ve;
            const Tk = fk;
            fk.endScope && fk.endScope._wrap ? (dk(), uk(Ck, fk.endScope._wrap)) : fk.endScope && fk.endScope._multi ? (dk(), Kk(fk.endScope, kk)) : Tk.skip ? qk += Ck : (Tk.returnEnd || Tk.excludeEnd || (qk += Ck), dk(), Tk.excludeEnd && (qk = Ck));
            do {
              fk.scope && ak.closeNode(), fk.skip || fk.subLanguage || (bk += fk.relevance), fk = fk.parent
            } while (fk !== Sk.parent);
            return Sk.starts && Qk(Sk.starts, kk), Tk.returnEnd ? 0 : Ck.length
          }
          let yk = {};

          function Uk(Xk, Tk) {
            const ik = Tk && Tk[0];
            if (qk += Xk, null == ik) return dk(), 0;
            if ("xd" === yk.type && "end" === Tk.type && yk.index === Tk.index && "" === ik) {
              if (qk += ek.slice(Tk.index, Tk.index + 1), !wk) {
                const ek = new Error(`0 width match regex (${kk})`);
                throw ek.languageName = kk, ek.badRule = yk.rule, ek
              }
              return 1
            }
            if (yk = Tk, "xd" === Tk.type) return function(kk) {
              const ek = kk[0],
                Xk = kk.rule,
                Sk = new Ck(Xk),
                Tk = [Xk.__beforeBegin, Xk["on:begin"]];
              for (const Ck of Tk)
                if (Ck && (Ck(kk, Sk), Sk.isMatchIgnored)) return Pk(ek);
              return Xk.skip ? qk += ek : (Xk.excludeBegin && (qk += ek), dk(), Xk.returnBegin || Xk.excludeBegin || (qk = ek)), Qk(Xk, kk), Xk.returnBegin ? 0 : ek.length
            }(Tk);
            if ("illegal" === Tk.type && !Sk) {
              const kk = new Error('Illegal lexeme "' + ik + '" for mode "' + (fk.scope || "<unnamed>") + '"');
              throw kk.mode = fk, kk
            }
            if ("end" === Tk.type) {
              const kk = xk(Tk);
              if (kk !== Ve) return kk
            }
            if ("illegal" === Tk.type && "" === ik) return qk += "\n", 1;
            if (Mk > 1e5 && Mk > 3 * Tk.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return qk += ik, ik.length
          }
          const Rk = lk(kk);
          if (!Rk) throw Fk(ik.replace("{}", kk)), new Error('Unknown language: "' + kk + '"');
          const pk = oe(Rk);
          let nk = "",
            fk = Tk || pk;
          const Zk = {},
            ak = new Yk.__emitter(Yk);
          ! function() {
            const kk = [];
            for (let ek = fk; ek !== Rk; ek = ek.parent) ek.scope && kk.unshift(ek.scope);
            kk.forEach((kk => ak.openNode(kk)))
          }();
          let qk = "",
            bk = 0,
            rk = 0,
            Mk = 0,
            jk = !1;
          try {
            if (Rk.__emitTokens) Rk.__emitTokens(ek, ak);
            else {
              for (fk.matcher.considerAll();;) {
                Mk++, jk ? jk = !1 : fk.matcher.considerAll(), fk.matcher.lastIndex = rk;
                const kk = fk.matcher.exec(ek);
                if (!kk) break;
                const Ck = Uk(ek.substring(rk, kk.index), kk);
                rk = kk.index + Ck
              }
              Uk(ek.substring(rk))
            }
            return ak.finalize(), nk = ak.toHTML(), {
              language: kk,
              value: nk,
              relevance: bk,
              illegal: !1,
              _emitter: ak,
              _top: fk
            }
          } catch (Lk) {
            if (Lk.message && Lk.message.includes("Illegal")) return {
              language: kk,
              value: ie(ek),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Lk.message,
                index: rk,
                context: ek.slice(rk - 100, rk + 100),
                mode: Lk.mode,
                resultSoFar: nk
              },
              _emitter: ak
            };
            if (wk) return {
              language: kk,
              value: ie(ek),
              illegal: !1,
              relevance: 0,
              errorRaised: Lk,
              _emitter: ak,
              _top: fk
            };
            throw Lk
          }
        }

        function Ak(kk, ek) {
          ek = ek || Yk.languages || Object.keys(Xk);
          const Ck = function(kk) {
              const ek = {
                value: ie(kk),
                illegal: !1,
                relevance: 0,
                _top: Gk,
                _emitter: new Yk.__emitter(Yk)
              };
              return ek._emitter.addText(kk), ek
            }(kk),
            Sk = ek.filter(lk).filter(nk).map((ek => ck(ek, kk, !1)));
          Sk.unshift(Ck);
          const Tk = Sk.sort(((kk, ek) => {
              if (kk.relevance !== ek.relevance) return ek.relevance - kk.relevance;
              if (kk.language && ek.language) {
                if (lk(kk.language).supersetOf === ek.language) return 1;
                if (lk(ek.language).supersetOf === kk.language) return -1
              }
              return 0
            })),
            [wk, ik] = Tk,
            Vk = wk;
          return Vk.secondBest = ik, Vk
        }

        function yk(kk) {
          let ek = null;
          const Ck = function(kk) {
            let ek = kk.className + " ";
            ek += kk.parentNode ? kk.parentNode.className : "";
            const Ck = Yk.languageDetectRe.exec(ek);
            if (Ck) {
              const ek = lk(Ck[1]);
              return ek || (ke(ik.replace("{}", Ck[1])), ke("Falling back to no-highlight mode for this block.", kk)), ek ? Ck[1] : "no-highlight"
            }
            return ek.split(/\s+/).find((kk => Pk(kk) || lk(kk)))
          }(kk);
          if (Pk(Ck)) return;
          if (fk("before:highlightElement", {
              el: kk,
              language: Ck
            }), kk.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", kk);
          if (kk.children.length > 0 && (Yk.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(kk)), Yk.throwUnescapedHTML)) {
            throw new we("One of your code blocks includes unescaped HTML.", kk.innerHTML)
          }
          ek = kk;
          const Xk = ek.textContent,
            Tk = Ck ? xk(Xk, {
              language: Ck,
              ignoreIllegals: !0
            }) : Ak(Xk);
          kk.innerHTML = Tk.value, kk.dataset.highlighted = "yes",
            function(kk, ek, Ck) {
              const Xk = ek && Sk[ek] || Ck;
              kk.classList.add("hljs"), kk.classList.add(`language-${Xk}`)
            }(kk, Ck, Tk.language), kk.result = {
              language: Tk.language,
              re: Tk.relevance,
              relevance: Tk.relevance
            }, Tk.secondBest && (kk.secondBest = {
              language: Tk.secondBest.language,
              relevance: Tk.secondBest.relevance
            }), fk("after:highlightElement", {
              el: kk,
              result: Tk,
              text: Xk
            })
        }
        let Uk = !1;

        function Rk() {
          if ("loading" === document.readyState) return Uk || window.addEventListener("DOMContentLoaded", (function() {
            Rk()
          }), !1), void(Uk = !0);
          document.querySelectorAll(Yk.cssSelector).forEach(yk)
        }

        function lk(kk) {
          return kk = (kk || "").toLowerCase(), Xk[kk] || Xk[Sk[kk]]
        }

        function pk(kk, ek) {
          let {
            languageName: Ck
          } = ek;
          "string" === typeof kk && (kk = [kk]), kk.forEach((kk => {
            Sk[kk.toLowerCase()] = Ck
          }))
        }

        function nk(kk) {
          const ek = lk(kk);
          return ek && !ek.disableAutodetect
        }

        function fk(kk, ek) {
          const Ck = kk;
          Tk.forEach((function(kk) {
            kk[Ck] && kk[Ck](ek)
          }))
        }
        Object.assign(kk, {
          highlight: xk,
          highlightAuto: Ak,
          highlightAll: Rk,
          highlightElement: yk,
          highlightBlock: function(kk) {
            return ee("10.7.0", "highlightBlock will be removed entirely in v12.0"), ee("10.7.0", "Please use highlightElement now."), yk(kk)
          },
          configure: function(kk) {
            Yk = Ge(Yk, kk)
          },
          initHighlighting: () => {
            Rk(), ee("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Rk(), ee("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ek, Ck) {
            let Sk = null;
            try {
              Sk = Ck(kk)
            } catch (Tk) {
              if (Fk("Language definition for '{}' could not be registered.".replace("{}", ek)), !wk) throw Tk;
              Fk(Tk), Sk = Gk
            }
            Sk.name || (Sk.name = ek), Xk[ek] = Sk, Sk.rawDefinition = Ck.bind(null, kk), Sk.aliases && pk(Sk.aliases, {
              languageName: ek
            })
          },
          unregisterLanguage: function(kk) {
            delete Xk[kk];
            for (const ek of Object.keys(Sk)) Sk[ek] === kk && delete Sk[ek]
          },
          listLanguages: function() {
            return Object.keys(Xk)
          },
          getLanguage: lk,
          registerAliases: pk,
          autoDetection: nk,
          inherit: Ge,
          addPlugin: function(kk) {
            ! function(kk) {
              kk["before:highlightBlock"] && !kk["before:highlightElement"] && (kk["before:highlightElement"] = ek => {
                kk["before:highlightBlock"](Object.assign({
                  block: ek.el
                }, ek))
              }), kk["after:highlightBlock"] && !kk["after:highlightElement"] && (kk["after:highlightElement"] = ek => {
                kk["after:highlightBlock"](Object.assign({
                  block: ek.el
                }, ek))
              })
            }(kk), Tk.push(kk)
          },
          removePlugin: function(kk) {
            const ek = Tk.indexOf(kk); - 1 !== ek && Tk.splice(ek, 1)
          }
        }), kk.debugMode = function() {
          wk = !1
        }, kk.safeMode = function() {
          wk = !0
        }, kk.versionString = "11.11.1", kk.regex = {
          concat: Qk,
          lookahead: dk,
          either: Jk,
          optional: Kk,
          anyNumberOfTimes: uk
        };
        for (const Ck in Ek) "object" === typeof Ek[Ck] && ek(Ek[Ck]);
        return Object.assign(kk, Ek), kk
      },
      de = Ye({});
    de.newInstance = () => Ye({}), kk.exports = de, de.HighlightJS = de, de.default = de
  },
  8504: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    const Xk = Ck(8507)
  },
  8513: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk
    });
    const Xk = "[A-Za-z$_][0-9A-Za-z$_]*",
      Sk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Tk = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      wk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ik = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gk = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Vk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Yk = [].concat(Gk, wk, ik);

    function dk(kk) {
      const ek = kk.regex,
        Ck = Xk,
        dk = "<>",
        uk = "</>",
        Kk = {
          xd: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, ek) => {
            const Ck = kk[0].length + kk.index,
              Xk = kk.input[Ck];
            if ("<" === Xk || "," === Xk) return void ek.ignoreMatch();
            let Sk;
            ">" === Xk && (((kk, ek) => {
              let {
                after: Ck
              } = ek;
              const Xk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(Xk, Ck)
            })(kk, {
              after: Ck
            }) || ek.ignoreMatch());
            const Tk = kk.input.substring(Ck);
            ((Sk = Tk.match(/^\s*=/)) || (Sk = Tk.match(/^\s+extends\s+/)) && 0 === Sk.index) && ek.ignoreMatch()
          }
        },
        Qk = {
          $pattern: Xk,
          keyword: Sk,
          literal: Tk,
          built_in: Yk,
          "variable.language": Vk
        },
        Jk = "[0-9](_?[0-9])*",
        Pk = `\\.(${Jk})`,
        xk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ck = {
          className: "number",
          variants: [{
            xd: `(\\b(${xk})((${Pk})|\\.)?|(${Pk}))[eE][+-]?(${Jk})\\b`
          }, {
            xd: `\\b(${xk})\\b((${Pk})\\b|\\.)?|(${Pk})\\b`
          }, {
            xd: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xd: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xd: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xd: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xd: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ak = {
          className: "subst",
          xd: "\\$\\{",
          end: "\\}",
          keywords: Qk,
          contains: []
        },
        yk = {
          xd: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "xml"
          }
        },
        Uk = {
          xd: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "css"
          }
        },
        Rk = {
          xd: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "graphql"
          }
        },
        lk = {
          className: "string",
          xd: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, Ak]
        },
        pk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xd: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xd: "@[A-Za-z]+"
              }, {
                className: "type",
                xd: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xd: Ck + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xd: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        nk = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, yk, Uk, Rk, lk, {
          match: /\$\d+/
        }, ck];
      Ak.contains = nk.concat({
        xd: /\{/,
        end: /\}/,
        keywords: Qk,
        contains: ["self"].concat(nk)
      });
      const fk = [].concat(pk, Ak.contains),
        Zk = fk.concat([{
          xd: /(\s*)\(/,
          end: /\)/,
          keywords: Qk,
          contains: ["self"].concat(fk)
        }]),
        ak = {
          className: "params",
          xd: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Qk,
          contains: Zk
        },
        qk = {
          variants: [{
            match: [/class/, /\s+/, Ck, /\s+/, /extends/, /\s+/, ek.concat(Ck, "(", ek.concat(/\./, Ck), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ck],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        bk = {
          relevance: 0,
          match: ek.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...wk, ...ik]
          }
        },
        rk = {
          variants: [{
            match: [/function/, /\s+/, Ck, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ak],
          illegal: /%/
        };
      const Mk = {
        match: ek.concat(/\b/, (jk = [...Gk, "super", "import"].map((kk => `${kk}\\s*\\(`)), ek.concat("(?!", jk.join("|"), ")")), Ck, ek.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jk;
      const Lk = {
          xd: ek.concat(/\./, ek.lookahead(ek.concat(Ck, /(?![0-9A-Za-z$_(])/))),
          end: Ck,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        zk = {
          match: [/get|set/, /\s+/, Ck, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xd: /\(\)/
          }, ak]
        },
        hk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Dk = {
          match: [/const|var|let/, /\s+/, Ck, /\s*/, /=\s*/, /(async\s*)?/, ek.lookahead(hk)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ak]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Qk,
        exports: {
          PARAMS_CONTAINS: Zk,
          CLASS_REFERENCE: bk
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
          xd: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, yk, Uk, Rk, lk, pk, {
          match: /\$\d+/
        }, ck, bk, {
          scope: "attr",
          match: Ck + ek.lookahead(":"),
          relevance: 0
        }, Dk, {
          xd: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [pk, kk.REGEXP_MODE, {
            className: "function",
            xd: hk,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xd: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xd: /\(\s*\)/,
                skip: !0
              }, {
                xd: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Qk,
                contains: Zk
              }]
            }]
          }, {
            xd: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xd: dk,
              end: uk
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xd: Kk.xd,
              "on:begin": Kk.isTrulyOpeningTag,
              end: Kk.end
            }],
            subLanguage: "xml",
            contains: [{
              xd: Kk.xd,
              end: Kk.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rk, {
          beginKeywords: "while if switch catch for"
        }, {
          xd: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ak, kk.inherit(kk.TITLE_MODE, {
            xd: Ck,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Lk, {
          match: "\\$" + Ck,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ak]
        }, Mk, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, qk, zk, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8521: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    const Xk = "[A-Za-z$_][0-9A-Za-z$_]*",
      Sk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Tk = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      wk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ik = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gk = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Vk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Yk = [].concat(Gk, wk, ik);

    function dk(kk) {
      const ek = kk.regex,
        Ck = Xk,
        dk = "<>",
        uk = "</>",
        Kk = {
          xd: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, ek) => {
            const Ck = kk[0].length + kk.index,
              Xk = kk.input[Ck];
            if ("<" === Xk || "," === Xk) return void ek.ignoreMatch();
            let Sk;
            ">" === Xk && (((kk, ek) => {
              let {
                after: Ck
              } = ek;
              const Xk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(Xk, Ck)
            })(kk, {
              after: Ck
            }) || ek.ignoreMatch());
            const Tk = kk.input.substring(Ck);
            ((Sk = Tk.match(/^\s*=/)) || (Sk = Tk.match(/^\s+extends\s+/)) && 0 === Sk.index) && ek.ignoreMatch()
          }
        },
        Qk = {
          $pattern: Xk,
          keyword: Sk,
          literal: Tk,
          built_in: Yk,
          "variable.language": Vk
        },
        Jk = "[0-9](_?[0-9])*",
        Pk = `\\.(${Jk})`,
        xk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ck = {
          className: "number",
          variants: [{
            xd: `(\\b(${xk})((${Pk})|\\.)?|(${Pk}))[eE][+-]?(${Jk})\\b`
          }, {
            xd: `\\b(${xk})\\b((${Pk})\\b|\\.)?|(${Pk})\\b`
          }, {
            xd: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xd: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xd: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xd: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xd: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ak = {
          className: "subst",
          xd: "\\$\\{",
          end: "\\}",
          keywords: Qk,
          contains: []
        },
        yk = {
          xd: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "xml"
          }
        },
        Uk = {
          xd: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "css"
          }
        },
        Rk = {
          xd: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, Ak],
            subLanguage: "graphql"
          }
        },
        lk = {
          className: "string",
          xd: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, Ak]
        },
        pk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xd: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xd: "@[A-Za-z]+"
              }, {
                className: "type",
                xd: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xd: Ck + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xd: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        nk = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, yk, Uk, Rk, lk, {
          match: /\$\d+/
        }, ck];
      Ak.contains = nk.concat({
        xd: /\{/,
        end: /\}/,
        keywords: Qk,
        contains: ["self"].concat(nk)
      });
      const fk = [].concat(pk, Ak.contains),
        Zk = fk.concat([{
          xd: /(\s*)\(/,
          end: /\)/,
          keywords: Qk,
          contains: ["self"].concat(fk)
        }]),
        ak = {
          className: "params",
          xd: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Qk,
          contains: Zk
        },
        qk = {
          variants: [{
            match: [/class/, /\s+/, Ck, /\s+/, /extends/, /\s+/, ek.concat(Ck, "(", ek.concat(/\./, Ck), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ck],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        bk = {
          relevance: 0,
          match: ek.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...wk, ...ik]
          }
        },
        rk = {
          variants: [{
            match: [/function/, /\s+/, Ck, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ak],
          illegal: /%/
        };
      const Mk = {
        match: ek.concat(/\b/, (jk = [...Gk, "super", "import"].map((kk => `${kk}\\s*\\(`)), ek.concat("(?!", jk.join("|"), ")")), Ck, ek.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jk;
      const Lk = {
          xd: ek.concat(/\./, ek.lookahead(ek.concat(Ck, /(?![0-9A-Za-z$_(])/))),
          end: Ck,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        zk = {
          match: [/get|set/, /\s+/, Ck, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xd: /\(\)/
          }, ak]
        },
        hk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Dk = {
          match: [/const|var|let/, /\s+/, Ck, /\s*/, /=\s*/, /(async\s*)?/, ek.lookahead(hk)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ak]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Qk,
        exports: {
          PARAMS_CONTAINS: Zk,
          CLASS_REFERENCE: bk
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
          xd: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, yk, Uk, Rk, lk, pk, {
          match: /\$\d+/
        }, ck, bk, {
          scope: "attr",
          match: Ck + ek.lookahead(":"),
          relevance: 0
        }, Dk, {
          xd: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [pk, kk.REGEXP_MODE, {
            className: "function",
            xd: hk,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xd: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xd: /\(\s*\)/,
                skip: !0
              }, {
                xd: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Qk,
                contains: Zk
              }]
            }]
          }, {
            xd: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xd: dk,
              end: uk
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xd: Kk.xd,
              "on:begin": Kk.isTrulyOpeningTag,
              end: Kk.end
            }],
            subLanguage: "xml",
            contains: [{
              xd: Kk.xd,
              end: Kk.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rk, {
          beginKeywords: "while if switch catch for"
        }, {
          xd: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ak, kk.inherit(kk.TITLE_MODE, {
            xd: Ck,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Lk, {
          match: "\\$" + Ck,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ak]
        }, Mk, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, qk, zk, {
          match: /\$[(.]/
        }]
      }
    }

    function uk(kk) {
      const ek = kk.regex,
        Ck = dk(kk),
        wk = Xk,
        ik = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Gk = {
          xd: [/namespace/, /\s+/, kk.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        uk = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: ik
          },
          contains: [Ck.exports.CLASS_REFERENCE]
        },
        Kk = {
          $pattern: Xk,
          keyword: Sk.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Tk,
          built_in: Yk.concat(ik),
          "variable.language": Vk
        },
        Qk = {
          className: "meta",
          xd: "@" + wk
        },
        Jk = (kk, ek, Ck) => {
          const Xk = kk.contains.findIndex((kk => kk.label === ek));
          if (-1 === Xk) throw new Error("can not find mode to replace");
          kk.contains.splice(Xk, 1, Ck)
        };
      Object.assign(Ck.keywords, Kk), Ck.exports.PARAMS_CONTAINS.push(Qk);
      const Pk = Ck.contains.find((kk => "attr" === kk.scope)),
        xk = Object.assign({}, Pk, {
          match: ek.concat(wk, ek.lookahead(/\s*\?:/))
        });
      Ck.exports.PARAMS_CONTAINS.push([Ck.exports.CLASS_REFERENCE, Pk, xk]), Ck.contains = Ck.contains.concat([Qk, Gk, uk, xk]), Jk(Ck, "shebang", kk.SHEBANG()), Jk(Ck, "use_strict", {
        className: "meta",
        relevance: 10,
        xd: /^\s*['"]use strict['"]/
      });
      return Ck.contains.find((kk => "func.def" === kk.label)).relevance = 0, Object.assign(Ck, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);