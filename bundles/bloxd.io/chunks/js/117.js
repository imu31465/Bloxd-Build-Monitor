export const id = 117;
export const ids = [117];
export const modules = {
  7695: ww => {
    function Pw(ww) {
      return ww instanceof Map ? ww.clear = ww.delete = ww.set = function() {
        throw new Error("map is read-only")
      } : ww instanceof Set && (ww.add = ww.clear = ww.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ww), Object.getOwnPropertyNames(ww).forEach((Uw => {
        const Fw = ww[Uw],
          Dw = typeof Fw;
        "object" !== Dw && "function" !== Dw || Object.isFrozen(Fw) || Pw(Fw)
      })), ww
    }
    class Uw {
      constructor(ww) {
        void 0 === ww.data && (ww.data = {}), this.data = ww.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Fw(ww) {
      return ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Dw(ww) {
      const Pw = Object.create(null);
      for (const uw in ww) Pw[uw] = ww[uw];
      for (var Uw = arguments.length, Fw = new Array(Uw > 1 ? Uw - 1 : 0), Dw = 1; Dw < Uw; Dw++) Fw[Dw - 1] = arguments[Dw];
      return Fw.forEach((function(ww) {
        for (const Uw in ww) Pw[Uw] = ww[Uw]
      })), Pw
    }
    const uw = ww => !!ww.scope;
    class jw {
      constructor(ww, Pw) {
        this.buffer = "", this.classPrefix = Pw.classPrefix, ww.walk(this)
      }
      addText(ww) {
        this.buffer += Fw(ww)
      }
      openNode(ww) {
        if (!uw(ww)) return;
        const Pw = ((ww, Pw) => {
          let {
            prefix: Uw
          } = Pw;
          if (ww.startsWith("language:")) return ww.replace("language:", "language-");
          if (ww.includes(".")) {
            const Pw = ww.split(".");
            return [`${Uw}${Pw.shift()}`, ...Pw.map(((ww, Pw) => `${ww}${"_".repeat(Pw+1)}`))].join(" ")
          }
          return `${Uw}${ww}`
        })(ww.scope, {
          prefix: this.classPrefix
        });
        this.span(Pw)
      }
      closeNode(ww) {
        uw(ww) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ww) {
        this.buffer += `<span class="${ww}">`
      }
    }
    const pw = function() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pw = {
        children: []
      };
      return Object.assign(Pw, ww), Pw
    };
    class ow {
      constructor() {
        this.jH = pw(), this.stack = [this.jH]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.jH
      }
      add(ww) {
        this.top.children.push(ww)
      }
      openNode(ww) {
        const Pw = pw({
          scope: ww
        });
        this.add(Pw), this.stack.push(Pw)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.jH, null, 4)
      }
      walk(ww) {
        return this.constructor._walk(ww, this.jH)
      }
      static _walk(ww, Pw) {
        return "string" === typeof Pw ? ww.addText(Pw) : Pw.children && (ww.openNode(Pw), Pw.children.forEach((Pw => this._walk(ww, Pw))), ww.closeNode(Pw)), ww
      }
      static _collapse(ww) {
        "string" !== typeof ww && ww.children && (ww.children.every((ww => "string" === typeof ww)) ? ww.children = [ww.children.join("")] : ww.children.forEach((ww => {
          ow._collapse(ww)
        })))
      }
    }
    class Lw extends ow {
      constructor(ww) {
        super(), this.options = ww
      }
      addText(ww) {
        "" !== ww && this.add(ww)
      }
      startScope(ww) {
        this.openNode(ww)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ww, Pw) {
        const Uw = ww.root;
        Pw && (Uw.scope = `language:${Pw}`), this.add(Uw)
      }
      toHTML() {
        return new jw(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Kw(ww) {
      return ww ? "string" === typeof ww ? ww : ww.source : null
    }

    function tw(ww) {
      return hw("(?=", ww, ")")
    }

    function ew(ww) {
      return hw("(?:", ww, ")*")
    }

    function Qw(ww) {
      return hw("(?:", ww, ")?")
    }

    function hw() {
      for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
      return Pw.map((ww => Kw(ww))).join("")
    }

    function Ew() {
      for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
      const Fw = function(ww) {
        const Pw = ww[ww.length - 1];
        return "object" === typeof Pw && Pw.constructor === Object ? (ww.splice(ww.length - 1, 1), Pw) : {}
      }(Pw);
      return "(" + (Fw.capture ? "" : "?:") + Pw.map((ww => Kw(ww))).join("|") + ")"
    }

    function Zw(ww) {
      return new RegExp(ww.toString() + "|").exec("").length - 1
    }
    const gw = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Ww(ww, Pw) {
      let {
        joinWith: Uw
      } = Pw, Fw = 0;
      return ww.map((ww => {
        Fw += 1;
        const Pw = Fw;
        let Uw = Kw(ww),
          Dw = "";
        for (; Uw.length > 0;) {
          const ww = gw.exec(Uw);
          if (!ww) {
            Dw += Uw;
            break
          }
          Dw += Uw.substring(0, ww.index), Uw = Uw.substring(ww.index + ww[0].length), "\\" === ww[0][0] && ww[1] ? Dw += "\\" + String(Number(ww[1]) + Pw) : (Dw += ww[0], "(" === ww[0] && Fw++)
        }
        return Dw
      })).map((ww => `(${ww})`)).join(Uw)
    }
    const nw = "[a-zA-Z]\\w*",
      sw = "[a-zA-Z_]\\w*",
      aw = "\\b\\d+(\\.\\d+)?",
      Aw = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      lw = "\\b(0b[01]+)",
      dw = {
        zt: "\\\\[\\s\\S]",
        relevance: 0
      },
      Hw = {
        scope: "string",
        zt: "'",
        end: "'",
        illegal: "\\n",
        contains: [dw]
      },
      qw = {
        scope: "string",
        zt: '"',
        end: '"',
        illegal: "\\n",
        contains: [dw]
      },
      Mw = function(ww, Pw) {
        const Uw = Dw({
          scope: "comment",
          zt: ww,
          end: Pw,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Uw.contains.push({
          scope: "doctag",
          zt: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Fw = Ew("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Uw.contains.push({
          zt: hw(/[ ]+/, "(", Fw, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Uw
      },
      mw = Mw("//", "$"),
      fw = Mw("/\\*", "\\*/"),
      Bw = Mw("#", "$"),
      zw = {
        scope: "number",
        zt: aw,
        relevance: 0
      },
      Yw = {
        scope: "number",
        zt: Aw,
        relevance: 0
      },
      Sw = {
        scope: "number",
        zt: lw,
        relevance: 0
      },
      iw = {
        scope: "regexp",
        zt: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [dw, {
          zt: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [dw]
        }]
      },
      kw = {
        scope: "title",
        zt: nw,
        relevance: 0
      },
      xw = {
        scope: "title",
        zt: sw,
        relevance: 0
      },
      Gw = {
        zt: "\\.\\s*" + sw,
        relevance: 0
      };
    var vw = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Hw,
      BACKSLASH_ESCAPE: dw,
      BINARY_NUMBER_MODE: Sw,
      BINARY_NUMBER_RE: lw,
      COMMENT: Mw,
      C_BLOCK_COMMENT_MODE: fw,
      C_LINE_COMMENT_MODE: mw,
      C_NUMBER_MODE: Yw,
      C_NUMBER_RE: Aw,
      END_SAME_AS_BEGIN: function(ww) {
        return Object.assign(ww, {
          "on:begin": (ww, Pw) => {
            Pw.data._beginMatch = ww[1]
          },
          "on:end": (ww, Pw) => {
            Pw.data._beginMatch !== ww[1] && Pw.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Bw,
      IDENT_RE: nw,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Gw,
      NUMBER_MODE: zw,
      NUMBER_RE: aw,
      PHRASAL_WORDS_MODE: {
        zt: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: qw,
      REGEXP_MODE: iw,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Pw = /^#![ ]*\//;
        return ww.binary && (ww.zt = hw(Pw, /.*\b/, ww.binary, /\b.*/)), Dw({
          scope: "meta",
          zt: Pw,
          end: /$/,
          relevance: 0,
          "on:begin": (ww, Pw) => {
            0 !== ww.index && Pw.ignoreMatch()
          }
        }, ww)
      },
      TITLE_MODE: kw,
      UNDERSCORE_IDENT_RE: sw,
      UNDERSCORE_TITLE_MODE: xw
    });

    function Cw(ww, Pw) {
      "." === ww.input[ww.index - 1] && Pw.ignoreMatch()
    }

    function yw(ww, Pw) {
      void 0 !== ww.className && (ww.scope = ww.className, delete ww.className)
    }

    function Rw(ww, Pw) {
      Pw && ww.beginKeywords && (ww.zt = "\\b(" + ww.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ww.__beforeBegin = Cw, ww.keywords = ww.keywords || ww.beginKeywords, delete ww.beginKeywords, void 0 === ww.relevance && (ww.relevance = 0))
    }

    function Ow(ww, Pw) {
      Array.isArray(ww.illegal) && (ww.illegal = Ew(...ww.illegal))
    }

    function Tw(ww, Pw) {
      if (ww.match) {
        if (ww.zt || ww.end) throw new Error("begin & end are not supported with match");
        ww.zt = ww.match, delete ww.match
      }
    }

    function Jw(ww, Pw) {
      void 0 === ww.relevance && (ww.relevance = 1)
    }
    const Vw = (ww, Pw) => {
        if (!ww.beforeMatch) return;
        if (ww.starts) throw new Error("beforeMatch cannot be used with starts");
        const Uw = Object.assign({}, ww);
        Object.keys(ww).forEach((Pw => {
          delete ww[Pw]
        })), ww.keywords = Uw.keywords, ww.zt = hw(Uw.beforeMatch, tw(Uw.zt)), ww.starts = {
          relevance: 0,
          contains: [Object.assign(Uw, {
            endsParent: !0
          })]
        }, ww.relevance = 0, delete Uw.beforeMatch
      },
      rw = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Iw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Fw = Object.create(null);
      return "string" === typeof ww ? Dw(Uw, ww.split(" ")) : Array.isArray(ww) ? Dw(Uw, ww) : Object.keys(ww).forEach((function(Uw) {
        Object.assign(Fw, Iw(ww[Uw], Pw, Uw))
      })), Fw;

      function Dw(ww, Uw) {
        Pw && (Uw = Uw.map((ww => ww.toLowerCase()))), Uw.forEach((function(Pw) {
          const Uw = Pw.split("|");
          Fw[Uw[0]] = [ww, Xw(Uw[0], Uw[1])]
        }))
      }
    }

    function Xw(ww, Pw) {
      return Pw ? Number(Pw) : function(ww) {
        return rw.includes(ww.toLowerCase())
      }(ww) ? 0 : 1
    }
    const Nw = {},
      bw = ww => {
        console.error(ww)
      },
      wP = function(ww) {
        for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
        console.log(`WARN: ${ww}`, ...Uw)
      },
      PP = (ww, Pw) => {
        Nw[`${ww}/${Pw}`] || (console.log(`Deprecated as of ${ww}. ${Pw}`), Nw[`${ww}/${Pw}`] = !0)
      },
      UP = new Error;

    function FP(ww, Pw, Uw) {
      let {
        key: Fw
      } = Uw, Dw = 0;
      const uw = ww[Fw],
        jw = {},
        pw = {};
      for (let ow = 1; ow <= Pw.length; ow++) pw[ow + Dw] = uw[ow], jw[ow + Dw] = !0, Dw += Zw(Pw[ow - 1]);
      ww[Fw] = pw, ww[Fw]._emit = jw, ww[Fw]._multi = !0
    }

    function DP(ww) {
      ! function(ww) {
        ww.scope && "object" === typeof ww.scope && null !== ww.scope && (ww.beginScope = ww.scope, delete ww.scope)
      }(ww), "string" === typeof ww.beginScope && (ww.beginScope = {
          _wrap: ww.beginScope
        }), "string" === typeof ww.endScope && (ww.endScope = {
          _wrap: ww.endScope
        }),
        function(ww) {
          if (Array.isArray(ww.zt)) {
            if (ww.skip || ww.excludeBegin || ww.returnBegin) throw bw("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), UP;
            if ("object" !== typeof ww.beginScope || null === ww.beginScope) throw bw("beginScope must be object"), UP;
            FP(ww, ww.zt, {
              key: "beginScope"
            }), ww.zt = Ww(ww.zt, {
              joinWith: ""
            })
          }
        }(ww),
        function(ww) {
          if (Array.isArray(ww.end)) {
            if (ww.skip || ww.excludeEnd || ww.returnEnd) throw bw("skip, excludeEnd, returnEnd not compatible with endScope: {}"), UP;
            if ("object" !== typeof ww.endScope || null === ww.endScope) throw bw("endScope must be object"), UP;
            FP(ww, ww.end, {
              key: "endScope"
            }), ww.end = Ww(ww.end, {
              joinWith: ""
            })
          }
        }(ww)
    }

    function uP(ww) {
      function Pw(Pw, Uw) {
        return new RegExp(Kw(Pw), "m" + (ww.case_insensitive ? "i" : "") + (ww.unicodeRegex ? "u" : "") + (Uw ? "g" : ""))
      }
      class Uw {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ww, Pw) {
          Pw.position = this.position++, this.matchIndexes[this.matchAt] = Pw, this.regexes.push([Pw, ww]), this.matchAt += Zw(ww) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ww = this.regexes.map((ww => ww[1]));
          this.matcherRe = Pw(Ww(ww, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ww) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Pw = this.matcherRe.exec(ww);
          if (!Pw) return null;
          const Uw = Pw.findIndex(((ww, Pw) => Pw > 0 && void 0 !== ww)),
            Fw = this.matchIndexes[Uw];
          return Pw.splice(0, Uw), Object.assign(Pw, Fw)
        }
      }
      class Fw {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ww) {
          if (this.multiRegexes[ww]) return this.multiRegexes[ww];
          const Pw = new Uw;
          return this.rules.slice(ww).forEach((ww => {
            let [Uw, Fw] = ww;
            return Pw.addRule(Uw, Fw)
          })), Pw.compile(), this.multiRegexes[ww] = Pw, Pw
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ww, Pw) {
          this.rules.push([ww, Pw]), "zt" === Pw.type && this.count++
        }
        exec(ww) {
          const Pw = this.getMatcher(this.regexIndex);
          Pw.lastIndex = this.lastIndex;
          let Uw = Pw.exec(ww);
          if (this.resumingScanAtSamePosition())
            if (Uw && Uw.index === this.lastIndex);
            else {
              const Pw = this.getMatcher(0);
              Pw.lastIndex = this.lastIndex + 1, Uw = Pw.exec(ww)
            } return Uw && (this.regexIndex += Uw.position + 1, this.regexIndex === this.count && this.considerAll()), Uw
        }
      }
      if (ww.compilerExtensions || (ww.compilerExtensions = []), ww.contains && ww.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ww.classNameAliases = Dw(ww.classNameAliases || {}),
        function Uw(uw, jw) {
          const pw = uw;
          if (uw.isCompiled) return pw;
          [yw, Tw, DP, Vw].forEach((ww => ww(uw, jw))), ww.compilerExtensions.forEach((ww => ww(uw, jw))), uw.__beforeBegin = null, [Rw, Ow, Jw].forEach((ww => ww(uw, jw))), uw.isCompiled = !0;
          let ow = null;
          return "object" === typeof uw.keywords && uw.keywords.$pattern && (uw.keywords = Object.assign({}, uw.keywords), ow = uw.keywords.$pattern, delete uw.keywords.$pattern), ow = ow || /\w+/, uw.keywords && (uw.keywords = Iw(uw.keywords, ww.case_insensitive)), pw.keywordPatternRe = Pw(ow, !0), jw && (uw.zt || (uw.zt = /\B|\b/), pw.beginRe = Pw(pw.zt), uw.end || uw.endsWithParent || (uw.end = /\B|\b/), uw.end && (pw.endRe = Pw(pw.end)), pw.terminatorEnd = Kw(pw.end) || "", uw.endsWithParent && jw.terminatorEnd && (pw.terminatorEnd += (uw.end ? "|" : "") + jw.terminatorEnd)), uw.illegal && (pw.illegalRe = Pw(uw.illegal)), uw.contains || (uw.contains = []), uw.contains = [].concat(...uw.contains.map((function(ww) {
            return function(ww) {
              ww.variants && !ww.cachedVariants && (ww.cachedVariants = ww.variants.map((function(Pw) {
                return Dw(ww, {
                  variants: null
                }, Pw)
              })));
              if (ww.cachedVariants) return ww.cachedVariants;
              if (jP(ww)) return Dw(ww, {
                starts: ww.starts ? Dw(ww.starts) : null
              });
              if (Object.isFrozen(ww)) return Dw(ww);
              return ww
            }("self" === ww ? uw : ww)
          }))), uw.contains.forEach((function(ww) {
            Uw(ww, pw)
          })), uw.starts && Uw(uw.starts, jw), pw.matcher = function(ww) {
            const Pw = new Fw;
            return ww.contains.forEach((ww => Pw.addRule(ww.zt, {
              rule: ww,
              type: "zt"
            }))), ww.terminatorEnd && Pw.addRule(ww.terminatorEnd, {
              type: "end"
            }), ww.illegal && Pw.addRule(ww.illegal, {
              type: "illegal"
            }), Pw
          }(pw), pw
        }(ww)
    }

    function jP(ww) {
      return !!ww && (ww.endsWithParent || jP(ww.starts))
    }
    class pP extends Error {
      constructor(ww, Pw) {
        super(ww), this.name = "HTMLInjectionError", this.html = Pw
      }
    }
    const oP = Fw,
      LP = Dw,
      KP = Symbol("nomatch"),
      tP = function(ww) {
        const Fw = Object.create(null),
          Dw = Object.create(null),
          uw = [];
        let jw = !0;
        const pw = "Could not find the language '{}', did you forget to load/include a language module?",
          ow = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Kw = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Lw
        };

        function Zw(ww) {
          return Kw.noHighlightRe.test(ww)
        }

        function gw(ww, Pw, Uw) {
          let Fw = "",
            Dw = "";
          "object" === typeof Pw ? (Fw = ww, Uw = Pw.ignoreIllegals, Dw = Pw.language) : (PP("10.7.0", "highlight(lang, code, ...args) has been deprecated."), PP("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Dw = ww, Fw = Pw), void 0 === Uw && (Uw = !0);
          const uw = {
            code: Fw,
            language: Dw
          };
          qw("before:highlight", uw);
          const jw = uw.result ? uw.result : Ww(uw.language, uw.code, Uw);
          return jw.code = uw.code, qw("after:highlight", jw), jw
        }

        function Ww(ww, Pw, Dw, uw) {
          const ow = Object.create(null);

          function Lw() {
            if (!qw.keywords) return void mw.addText(fw);
            let ww = 0;
            qw.keywordPatternRe.lastIndex = 0;
            let Pw = qw.keywordPatternRe.exec(fw),
              Uw = "";
            for (; Pw;) {
              Uw += fw.substring(ww, Pw.index);
              const Dw = Aw.case_insensitive ? Pw[0].toLowerCase() : Pw[0],
                uw = (Fw = Dw, qw.keywords[Fw]);
              if (uw) {
                const [ww, Fw] = uw;
                if (mw.addText(Uw), Uw = "", ow[Dw] = (ow[Dw] || 0) + 1, ow[Dw] <= 7 && (Bw += Fw), ww.startsWith("_")) Uw += Pw[0];
                else {
                  const Uw = Aw.classNameAliases[ww] || ww;
                  ew(Pw[0], Uw)
                }
              } else Uw += Pw[0];
              ww = qw.keywordPatternRe.lastIndex, Pw = qw.keywordPatternRe.exec(fw)
            }
            var Fw;
            Uw += fw.substring(ww), mw.addText(Uw)
          }

          function tw() {
            null != qw.subLanguage ? function() {
              if ("" === fw) return;
              let ww = null;
              if ("string" === typeof qw.subLanguage) {
                if (!Fw[qw.subLanguage]) return void mw.addText(fw);
                ww = Ww(qw.subLanguage, fw, !0, Mw[qw.subLanguage]), Mw[qw.subLanguage] = ww._top
              } else ww = nw(fw, qw.subLanguage.length ? qw.subLanguage : null);
              qw.relevance > 0 && (Bw += ww.relevance), mw.__addSublanguage(ww._emitter, ww.language)
            }() : Lw(), fw = ""
          }

          function ew(ww, Pw) {
            "" !== ww && (mw.startScope(Pw), mw.addText(ww), mw.endScope())
          }

          function Qw(ww, Pw) {
            let Uw = 1;
            const Fw = Pw.length - 1;
            for (; Uw <= Fw;) {
              if (!ww._emit[Uw]) {
                Uw++;
                continue
              }
              const Fw = Aw.classNameAliases[ww[Uw]] || ww[Uw],
                Dw = Pw[Uw];
              Fw ? ew(Dw, Fw) : (fw = Dw, Lw(), fw = ""), Uw++
            }
          }

          function hw(ww, Pw) {
            return ww.scope && "string" === typeof ww.scope && mw.openNode(Aw.classNameAliases[ww.scope] || ww.scope), ww.beginScope && (ww.beginScope._wrap ? (ew(fw, Aw.classNameAliases[ww.beginScope._wrap] || ww.beginScope._wrap), fw = "") : ww.beginScope._multi && (Qw(ww.beginScope, Pw), fw = "")), qw = Object.create(ww, {
              parent: {
                value: qw
              }
            }), qw
          }

          function Ew(ww, Pw, Fw) {
            let Dw = function(ww, Pw) {
              const Uw = ww && ww.exec(Pw);
              return Uw && 0 === Uw.index
            }(ww.endRe, Fw);
            if (Dw) {
              if (ww["on:end"]) {
                const Fw = new Uw(ww);
                ww["on:end"](Pw, Fw), Fw.isMatchIgnored && (Dw = !1)
              }
              if (Dw) {
                for (; ww.endsParent && ww.parent;) ww = ww.parent;
                return ww
              }
            }
            if (ww.endsWithParent) return Ew(ww.parent, Pw, Fw)
          }

          function Zw(ww) {
            return 0 === qw.matcher.regexIndex ? (fw += ww[0], 1) : (Sw = !0, 0)
          }

          function gw(ww) {
            const Uw = ww[0],
              Fw = Pw.substring(ww.index),
              Dw = Ew(qw, ww, Fw);
            if (!Dw) return KP;
            const uw = qw;
            qw.endScope && qw.endScope._wrap ? (tw(), ew(Uw, qw.endScope._wrap)) : qw.endScope && qw.endScope._multi ? (tw(), Qw(qw.endScope, ww)) : uw.skip ? fw += Uw : (uw.returnEnd || uw.excludeEnd || (fw += Uw), tw(), uw.excludeEnd && (fw = Uw));
            do {
              qw.scope && mw.closeNode(), qw.skip || qw.subLanguage || (Bw += qw.relevance), qw = qw.parent
            } while (qw !== Dw.parent);
            return Dw.starts && hw(Dw.starts, ww), uw.returnEnd ? 0 : Uw.length
          }
          let sw = {};

          function aw(Fw, uw) {
            const pw = uw && uw[0];
            if (fw += Fw, null == pw) return tw(), 0;
            if ("zt" === sw.type && "end" === uw.type && sw.index === uw.index && "" === pw) {
              if (fw += Pw.slice(uw.index, uw.index + 1), !jw) {
                const Pw = new Error(`0 width match regex (${ww})`);
                throw Pw.languageName = ww, Pw.badRule = sw.rule, Pw
              }
              return 1
            }
            if (sw = uw, "zt" === uw.type) return function(ww) {
              const Pw = ww[0],
                Fw = ww.rule,
                Dw = new Uw(Fw),
                uw = [Fw.__beforeBegin, Fw["on:begin"]];
              for (const Uw of uw)
                if (Uw && (Uw(ww, Dw), Dw.isMatchIgnored)) return Zw(Pw);
              return Fw.skip ? fw += Pw : (Fw.excludeBegin && (fw += Pw), tw(), Fw.returnBegin || Fw.excludeBegin || (fw = Pw)), hw(Fw, ww), Fw.returnBegin ? 0 : Pw.length
            }(uw);
            if ("illegal" === uw.type && !Dw) {
              const ww = new Error('Illegal lexeme "' + pw + '" for mode "' + (qw.scope || "<unnamed>") + '"');
              throw ww.mode = qw, ww
            }
            if ("end" === uw.type) {
              const ww = gw(uw);
              if (ww !== KP) return ww
            }
            if ("illegal" === uw.type && "" === pw) return fw += "\n", 1;
            if (Yw > 1e5 && Yw > 3 * uw.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return fw += pw, pw.length
          }
          const Aw = lw(ww);
          if (!Aw) throw bw(pw.replace("{}", ww)), new Error('Unknown language: "' + ww + '"');
          const dw = uP(Aw);
          let Hw = "",
            qw = uw || dw;
          const Mw = {},
            mw = new Kw.__emitter(Kw);
          ! function() {
            const ww = [];
            for (let Pw = qw; Pw !== Aw; Pw = Pw.parent) Pw.scope && ww.unshift(Pw.scope);
            ww.forEach((ww => mw.openNode(ww)))
          }();
          let fw = "",
            Bw = 0,
            zw = 0,
            Yw = 0,
            Sw = !1;
          try {
            if (Aw.__emitTokens) Aw.__emitTokens(Pw, mw);
            else {
              for (qw.matcher.considerAll();;) {
                Yw++, Sw ? Sw = !1 : qw.matcher.considerAll(), qw.matcher.lastIndex = zw;
                const ww = qw.matcher.exec(Pw);
                if (!ww) break;
                const Uw = aw(Pw.substring(zw, ww.index), ww);
                zw = ww.index + Uw
              }
              aw(Pw.substring(zw))
            }
            return mw.finalize(), Hw = mw.toHTML(), {
              language: ww,
              value: Hw,
              relevance: Bw,
              illegal: !1,
              _emitter: mw,
              _top: qw
            }
          } catch (iw) {
            if (iw.message && iw.message.includes("Illegal")) return {
              language: ww,
              value: oP(Pw),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: iw.message,
                index: zw,
                context: Pw.slice(zw - 100, zw + 100),
                mode: iw.mode,
                resultSoFar: Hw
              },
              _emitter: mw
            };
            if (jw) return {
              language: ww,
              value: oP(Pw),
              illegal: !1,
              relevance: 0,
              errorRaised: iw,
              _emitter: mw,
              _top: qw
            };
            throw iw
          }
        }

        function nw(ww, Pw) {
          Pw = Pw || Kw.languages || Object.keys(Fw);
          const Uw = function(ww) {
              const Pw = {
                value: oP(ww),
                illegal: !1,
                relevance: 0,
                _top: ow,
                _emitter: new Kw.__emitter(Kw)
              };
              return Pw._emitter.addText(ww), Pw
            }(ww),
            Dw = Pw.filter(lw).filter(Hw).map((Pw => Ww(Pw, ww, !1)));
          Dw.unshift(Uw);
          const uw = Dw.sort(((ww, Pw) => {
              if (ww.relevance !== Pw.relevance) return Pw.relevance - ww.relevance;
              if (ww.language && Pw.language) {
                if (lw(ww.language).supersetOf === Pw.language) return 1;
                if (lw(Pw.language).supersetOf === ww.language) return -1
              }
              return 0
            })),
            [jw, pw] = uw,
            Lw = jw;
          return Lw.secondBest = pw, Lw
        }

        function sw(ww) {
          let Pw = null;
          const Uw = function(ww) {
            let Pw = ww.className + " ";
            Pw += ww.parentNode ? ww.parentNode.className : "";
            const Uw = Kw.languageDetectRe.exec(Pw);
            if (Uw) {
              const Pw = lw(Uw[1]);
              return Pw || (wP(pw.replace("{}", Uw[1])), wP("Falling back to no-highlight mode for this block.", ww)), Pw ? Uw[1] : "no-highlight"
            }
            return Pw.split(/\s+/).find((ww => Zw(ww) || lw(ww)))
          }(ww);
          if (Zw(Uw)) return;
          if (qw("before:highlightElement", {
              el: ww,
              language: Uw
            }), ww.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ww);
          if (ww.children.length > 0 && (Kw.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ww)), Kw.throwUnescapedHTML)) {
            throw new pP("One of your code blocks includes unescaped HTML.", ww.innerHTML)
          }
          Pw = ww;
          const Fw = Pw.textContent,
            uw = Uw ? gw(Fw, {
              language: Uw,
              ignoreIllegals: !0
            }) : nw(Fw);
          ww.innerHTML = uw.value, ww.dataset.highlighted = "yes",
            function(ww, Pw, Uw) {
              const Fw = Pw && Dw[Pw] || Uw;
              ww.classList.add("hljs"), ww.classList.add(`language-${Fw}`)
            }(ww, Uw, uw.language), ww.result = {
              language: uw.language,
              re: uw.relevance,
              relevance: uw.relevance
            }, uw.secondBest && (ww.secondBest = {
              language: uw.secondBest.language,
              relevance: uw.secondBest.relevance
            }), qw("after:highlightElement", {
              el: ww,
              result: uw,
              text: Fw
            })
        }
        let aw = !1;

        function Aw() {
          if ("loading" === document.readyState) return aw || window.addEventListener("DOMContentLoaded", (function() {
            Aw()
          }), !1), void(aw = !0);
          document.querySelectorAll(Kw.cssSelector).forEach(sw)
        }

        function lw(ww) {
          return ww = (ww || "").toLowerCase(), Fw[ww] || Fw[Dw[ww]]
        }

        function dw(ww, Pw) {
          let {
            languageName: Uw
          } = Pw;
          "string" === typeof ww && (ww = [ww]), ww.forEach((ww => {
            Dw[ww.toLowerCase()] = Uw
          }))
        }

        function Hw(ww) {
          const Pw = lw(ww);
          return Pw && !Pw.disableAutodetect
        }

        function qw(ww, Pw) {
          const Uw = ww;
          uw.forEach((function(ww) {
            ww[Uw] && ww[Uw](Pw)
          }))
        }
        Object.assign(ww, {
          highlight: gw,
          highlightAuto: nw,
          highlightAll: Aw,
          highlightElement: sw,
          highlightBlock: function(ww) {
            return PP("10.7.0", "highlightBlock will be removed entirely in v12.0"), PP("10.7.0", "Please use highlightElement now."), sw(ww)
          },
          configure: function(ww) {
            Kw = LP(Kw, ww)
          },
          initHighlighting: () => {
            Aw(), PP("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Aw(), PP("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Pw, Uw) {
            let Dw = null;
            try {
              Dw = Uw(ww)
            } catch (uw) {
              if (bw("Language definition for '{}' could not be registered.".replace("{}", Pw)), !jw) throw uw;
              bw(uw), Dw = ow
            }
            Dw.name || (Dw.name = Pw), Fw[Pw] = Dw, Dw.rawDefinition = Uw.bind(null, ww), Dw.aliases && dw(Dw.aliases, {
              languageName: Pw
            })
          },
          unregisterLanguage: function(ww) {
            delete Fw[ww];
            for (const Pw of Object.keys(Dw)) Dw[Pw] === ww && delete Dw[Pw]
          },
          listLanguages: function() {
            return Object.keys(Fw)
          },
          getLanguage: lw,
          registerAliases: dw,
          autoDetection: Hw,
          inherit: LP,
          addPlugin: function(ww) {
            ! function(ww) {
              ww["before:highlightBlock"] && !ww["before:highlightElement"] && (ww["before:highlightElement"] = Pw => {
                ww["before:highlightBlock"](Object.assign({
                  block: Pw.el
                }, Pw))
              }), ww["after:highlightBlock"] && !ww["after:highlightElement"] && (ww["after:highlightElement"] = Pw => {
                ww["after:highlightBlock"](Object.assign({
                  block: Pw.el
                }, Pw))
              })
            }(ww), uw.push(ww)
          },
          removePlugin: function(ww) {
            const Pw = uw.indexOf(ww); - 1 !== Pw && uw.splice(Pw, 1)
          }
        }), ww.debugMode = function() {
          jw = !1
        }, ww.safeMode = function() {
          jw = !0
        }, ww.versionString = "11.11.1", ww.regex = {
          concat: hw,
          lookahead: tw,
          either: Ew,
          optional: Qw,
          anyNumberOfTimes: ew
        };
        for (const Uw in vw) "object" === typeof vw[Uw] && Pw(vw[Uw]);
        return Object.assign(ww, vw), ww
      },
      eP = tP({});
    eP.newInstance = () => tP({}), ww.exports = eP, eP.HighlightJS = eP, eP.default = eP
  },
  7688: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    const Fw = Uw(7695)
  },
  7698: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw
    });
    const Fw = "[A-Za-z$_][0-9A-Za-z$_]*",
      Dw = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      uw = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      jw = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      pw = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ow = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Lw = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Kw = [].concat(ow, jw, pw);

    function tw(ww) {
      const Pw = ww.regex,
        Uw = Fw,
        tw = "<>",
        ew = "</>",
        Qw = {
          zt: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ww, Pw) => {
            const Uw = ww[0].length + ww.index,
              Fw = ww.input[Uw];
            if ("<" === Fw || "," === Fw) return void Pw.ignoreMatch();
            let Dw;
            ">" === Fw && (((ww, Pw) => {
              let {
                after: Uw
              } = Pw;
              const Fw = "</" + ww[0].slice(1);
              return -1 !== ww.input.indexOf(Fw, Uw)
            })(ww, {
              after: Uw
            }) || Pw.ignoreMatch());
            const uw = ww.input.substring(Uw);
            ((Dw = uw.match(/^\s*=/)) || (Dw = uw.match(/^\s+extends\s+/)) && 0 === Dw.index) && Pw.ignoreMatch()
          }
        },
        hw = {
          $pattern: Fw,
          keyword: Dw,
          literal: uw,
          built_in: Kw,
          "variable.language": Lw
        },
        Ew = "[0-9](_?[0-9])*",
        Zw = `\\.(${Ew})`,
        gw = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Ww = {
          className: "number",
          variants: [{
            zt: `(\\b(${gw})((${Zw})|\\.)?|(${Zw}))[eE][+-]?(${Ew})\\b`
          }, {
            zt: `\\b(${gw})\\b((${Zw})\\b|\\.)?|(${Zw})\\b`
          }, {
            zt: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zt: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zt: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zt: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zt: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        nw = {
          className: "subst",
          zt: "\\$\\{",
          end: "\\}",
          keywords: hw,
          contains: []
        },
        sw = {
          zt: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "xml"
          }
        },
        aw = {
          zt: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "css"
          }
        },
        Aw = {
          zt: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "graphql"
          }
        },
        lw = {
          className: "string",
          zt: "`",
          end: "`",
          contains: [ww.BACKSLASH_ESCAPE, nw]
        },
        dw = {
          className: "comment",
          variants: [ww.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zt: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zt: "@[A-Za-z]+"
              }, {
                className: "type",
                zt: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zt: Uw + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zt: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ww.C_BLOCK_COMMENT_MODE, ww.C_LINE_COMMENT_MODE]
        },
        Hw = [ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, sw, aw, Aw, lw, {
          match: /\$\d+/
        }, Ww];
      nw.contains = Hw.concat({
        zt: /\{/,
        end: /\}/,
        keywords: hw,
        contains: ["self"].concat(Hw)
      });
      const qw = [].concat(dw, nw.contains),
        Mw = qw.concat([{
          zt: /(\s*)\(/,
          end: /\)/,
          keywords: hw,
          contains: ["self"].concat(qw)
        }]),
        mw = {
          className: "params",
          zt: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: hw,
          contains: Mw
        },
        fw = {
          variants: [{
            match: [/class/, /\s+/, Uw, /\s+/, /extends/, /\s+/, Pw.concat(Uw, "(", Pw.concat(/\./, Uw), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Uw],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bw = {
          relevance: 0,
          match: Pw.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...jw, ...pw]
          }
        },
        zw = {
          variants: [{
            match: [/function/, /\s+/, Uw, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [mw],
          illegal: /%/
        };
      const Yw = {
        match: Pw.concat(/\b/, (Sw = [...ow, "super", "import"].map((ww => `${ww}\\s*\\(`)), Pw.concat("(?!", Sw.join("|"), ")")), Uw, Pw.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Sw;
      const iw = {
          zt: Pw.concat(/\./, Pw.lookahead(Pw.concat(Uw, /(?![0-9A-Za-z$_(])/))),
          end: Uw,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        kw = {
          match: [/get|set/, /\s+/, Uw, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zt: /\(\)/
          }, mw]
        },
        xw = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ww.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Gw = {
          match: [/const|var|let/, /\s+/, Uw, /\s*/, /=\s*/, /(async\s*)?/, Pw.lookahead(xw)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [mw]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: hw,
        exports: {
          PARAMS_CONTAINS: Mw,
          CLASS_REFERENCE: Bw
        },
        illegal: /#(?![$_A-z])/,
        contains: [ww.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          zt: /^\s*['"]use (strict|asm)['"]/
        }, ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, sw, aw, Aw, lw, dw, {
          match: /\$\d+/
        }, Ww, Bw, {
          scope: "attr",
          match: Uw + Pw.lookahead(":"),
          relevance: 0
        }, Gw, {
          zt: "(" + ww.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [dw, ww.REGEXP_MODE, {
            className: "function",
            zt: xw,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zt: ww.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zt: /\(\s*\)/,
                skip: !0
              }, {
                zt: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: hw,
                contains: Mw
              }]
            }]
          }, {
            zt: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zt: tw,
              end: ew
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zt: Qw.zt,
              "on:begin": Qw.isTrulyOpeningTag,
              end: Qw.end
            }],
            subLanguage: "xml",
            contains: [{
              zt: Qw.zt,
              end: Qw.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, zw, {
          beginKeywords: "while if switch catch for"
        }, {
          zt: "\\b(?!function)" + ww.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [mw, ww.inherit(ww.TITLE_MODE, {
            zt: Uw,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, iw, {
          match: "\\$" + Uw,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [mw]
        }, Yw, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, fw, kw, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7701: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    const Fw = "[A-Za-z$_][0-9A-Za-z$_]*",
      Dw = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      uw = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      jw = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      pw = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ow = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Lw = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Kw = [].concat(ow, jw, pw);

    function tw(ww) {
      const Pw = ww.regex,
        Uw = Fw,
        tw = "<>",
        ew = "</>",
        Qw = {
          zt: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ww, Pw) => {
            const Uw = ww[0].length + ww.index,
              Fw = ww.input[Uw];
            if ("<" === Fw || "," === Fw) return void Pw.ignoreMatch();
            let Dw;
            ">" === Fw && (((ww, Pw) => {
              let {
                after: Uw
              } = Pw;
              const Fw = "</" + ww[0].slice(1);
              return -1 !== ww.input.indexOf(Fw, Uw)
            })(ww, {
              after: Uw
            }) || Pw.ignoreMatch());
            const uw = ww.input.substring(Uw);
            ((Dw = uw.match(/^\s*=/)) || (Dw = uw.match(/^\s+extends\s+/)) && 0 === Dw.index) && Pw.ignoreMatch()
          }
        },
        hw = {
          $pattern: Fw,
          keyword: Dw,
          literal: uw,
          built_in: Kw,
          "variable.language": Lw
        },
        Ew = "[0-9](_?[0-9])*",
        Zw = `\\.(${Ew})`,
        gw = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Ww = {
          className: "number",
          variants: [{
            zt: `(\\b(${gw})((${Zw})|\\.)?|(${Zw}))[eE][+-]?(${Ew})\\b`
          }, {
            zt: `\\b(${gw})\\b((${Zw})\\b|\\.)?|(${Zw})\\b`
          }, {
            zt: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zt: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zt: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zt: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zt: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        nw = {
          className: "subst",
          zt: "\\$\\{",
          end: "\\}",
          keywords: hw,
          contains: []
        },
        sw = {
          zt: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "xml"
          }
        },
        aw = {
          zt: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "css"
          }
        },
        Aw = {
          zt: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, nw],
            subLanguage: "graphql"
          }
        },
        lw = {
          className: "string",
          zt: "`",
          end: "`",
          contains: [ww.BACKSLASH_ESCAPE, nw]
        },
        dw = {
          className: "comment",
          variants: [ww.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zt: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zt: "@[A-Za-z]+"
              }, {
                className: "type",
                zt: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zt: Uw + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zt: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ww.C_BLOCK_COMMENT_MODE, ww.C_LINE_COMMENT_MODE]
        },
        Hw = [ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, sw, aw, Aw, lw, {
          match: /\$\d+/
        }, Ww];
      nw.contains = Hw.concat({
        zt: /\{/,
        end: /\}/,
        keywords: hw,
        contains: ["self"].concat(Hw)
      });
      const qw = [].concat(dw, nw.contains),
        Mw = qw.concat([{
          zt: /(\s*)\(/,
          end: /\)/,
          keywords: hw,
          contains: ["self"].concat(qw)
        }]),
        mw = {
          className: "params",
          zt: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: hw,
          contains: Mw
        },
        fw = {
          variants: [{
            match: [/class/, /\s+/, Uw, /\s+/, /extends/, /\s+/, Pw.concat(Uw, "(", Pw.concat(/\./, Uw), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Uw],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Bw = {
          relevance: 0,
          match: Pw.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...jw, ...pw]
          }
        },
        zw = {
          variants: [{
            match: [/function/, /\s+/, Uw, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [mw],
          illegal: /%/
        };
      const Yw = {
        match: Pw.concat(/\b/, (Sw = [...ow, "super", "import"].map((ww => `${ww}\\s*\\(`)), Pw.concat("(?!", Sw.join("|"), ")")), Uw, Pw.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Sw;
      const iw = {
          zt: Pw.concat(/\./, Pw.lookahead(Pw.concat(Uw, /(?![0-9A-Za-z$_(])/))),
          end: Uw,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        kw = {
          match: [/get|set/, /\s+/, Uw, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zt: /\(\)/
          }, mw]
        },
        xw = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ww.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Gw = {
          match: [/const|var|let/, /\s+/, Uw, /\s*/, /=\s*/, /(async\s*)?/, Pw.lookahead(xw)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [mw]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: hw,
        exports: {
          PARAMS_CONTAINS: Mw,
          CLASS_REFERENCE: Bw
        },
        illegal: /#(?![$_A-z])/,
        contains: [ww.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          zt: /^\s*['"]use (strict|asm)['"]/
        }, ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, sw, aw, Aw, lw, dw, {
          match: /\$\d+/
        }, Ww, Bw, {
          scope: "attr",
          match: Uw + Pw.lookahead(":"),
          relevance: 0
        }, Gw, {
          zt: "(" + ww.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [dw, ww.REGEXP_MODE, {
            className: "function",
            zt: xw,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zt: ww.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zt: /\(\s*\)/,
                skip: !0
              }, {
                zt: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: hw,
                contains: Mw
              }]
            }]
          }, {
            zt: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zt: tw,
              end: ew
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zt: Qw.zt,
              "on:begin": Qw.isTrulyOpeningTag,
              end: Qw.end
            }],
            subLanguage: "xml",
            contains: [{
              zt: Qw.zt,
              end: Qw.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, zw, {
          beginKeywords: "while if switch catch for"
        }, {
          zt: "\\b(?!function)" + ww.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [mw, ww.inherit(ww.TITLE_MODE, {
            zt: Uw,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, iw, {
          match: "\\$" + Uw,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [mw]
        }, Yw, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, fw, kw, {
          match: /\$[(.]/
        }]
      }
    }

    function ew(ww) {
      const Pw = ww.regex,
        Uw = tw(ww),
        jw = Fw,
        pw = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        ow = {
          zt: [/namespace/, /\s+/, ww.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ew = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: pw
          },
          contains: [Uw.exports.CLASS_REFERENCE]
        },
        Qw = {
          $pattern: Fw,
          keyword: Dw.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: uw,
          built_in: Kw.concat(pw),
          "variable.language": Lw
        },
        hw = {
          className: "meta",
          zt: "@" + jw
        },
        Ew = (ww, Pw, Uw) => {
          const Fw = ww.contains.findIndex((ww => ww.label === Pw));
          if (-1 === Fw) throw new Error("can not find mode to replace");
          ww.contains.splice(Fw, 1, Uw)
        };
      Object.assign(Uw.keywords, Qw), Uw.exports.PARAMS_CONTAINS.push(hw);
      const Zw = Uw.contains.find((ww => "attr" === ww.scope)),
        gw = Object.assign({}, Zw, {
          match: Pw.concat(jw, Pw.lookahead(/\s*\?:/))
        });
      Uw.exports.PARAMS_CONTAINS.push([Uw.exports.CLASS_REFERENCE, Zw, gw]), Uw.contains = Uw.contains.concat([hw, ow, ew, gw]), Ew(Uw, "shebang", ww.SHEBANG()), Ew(Uw, "use_strict", {
        className: "meta",
        relevance: 10,
        zt: /^\s*['"]use strict['"]/
      });
      return Uw.contains.find((ww => "func.def" === ww.label)).relevance = 0, Object.assign(Uw, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);