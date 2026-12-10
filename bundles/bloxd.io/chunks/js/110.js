export const id = 110;
export const ids = [110];
export const modules = {
  6894: ff => {
    function tf(ff) {
      return ff instanceof Map ? ff.clear = ff.delete = ff.set = function() {
        throw new Error("map is read-only")
      } : ff instanceof Set && (ff.add = ff.clear = ff.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ff), Object.getOwnPropertyNames(ff).forEach((If => {
        const bf = ff[If],
          ef = typeof bf;
        "object" !== ef && "function" !== ef || Object.isFrozen(bf) || tf(bf)
      })), ff
    }
    class If {
      constructor(ff) {
        void 0 === ff.data && (ff.data = {}), this.data = ff.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function bf(ff) {
      return ff.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function ef(ff) {
      const tf = Object.create(null);
      for (const Lf in ff) tf[Lf] = ff[Lf];
      for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
      return bf.forEach((function(ff) {
        for (const If in ff) tf[If] = ff[If]
      })), tf
    }
    const Lf = ff => !!ff.scope;
    class nf {
      constructor(ff, tf) {
        this.buffer = "", this.classPrefix = tf.classPrefix, ff.walk(this)
      }
      addText(ff) {
        this.buffer += bf(ff)
      }
      openNode(ff) {
        if (!Lf(ff)) return;
        const tf = ((ff, tf) => {
          let {
            prefix: If
          } = tf;
          if (ff.startsWith("language:")) return ff.replace("language:", "language-");
          if (ff.includes(".")) {
            const tf = ff.split(".");
            return [`${If}${tf.shift()}`, ...tf.map(((ff, tf) => `${ff}${"_".repeat(tf+1)}`))].join(" ")
          }
          return `${If}${ff}`
        })(ff.scope, {
          prefix: this.classPrefix
        });
        this.span(tf)
      }
      closeNode(ff) {
        Lf(ff) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ff) {
        this.buffer += `<span class="${ff}">`
      }
    }
    const Ef = function() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const tf = {
        children: []
      };
      return Object.assign(tf, ff), tf
    };
    class af {
      constructor() {
        this.KU = Ef(), this.stack = [this.KU]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.KU
      }
      add(ff) {
        this.top.children.push(ff)
      }
      openNode(ff) {
        const tf = Ef({
          scope: ff
        });
        this.add(tf), this.stack.push(tf)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.KU, null, 4)
      }
      walk(ff) {
        return this.constructor._walk(ff, this.KU)
      }
      static _walk(ff, tf) {
        return "string" === typeof tf ? ff.addText(tf) : tf.children && (ff.openNode(tf), tf.children.forEach((tf => this._walk(ff, tf))), ff.closeNode(tf)), ff
      }
      static _collapse(ff) {
        "string" !== typeof ff && ff.children && (ff.children.every((ff => "string" === typeof ff)) ? ff.children = [ff.children.join("")] : ff.children.forEach((ff => {
          af._collapse(ff)
        })))
      }
    }
    class df extends af {
      constructor(ff) {
        super(), this.options = ff
      }
      addText(ff) {
        "" !== ff && this.add(ff)
      }
      startScope(ff) {
        this.openNode(ff)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ff, tf) {
        const If = ff.root;
        tf && (If.scope = `language:${tf}`), this.add(If)
      }
      toHTML() {
        return new nf(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function sf(ff) {
      return ff ? "string" === typeof ff ? ff : ff.source : null
    }

    function Df(ff) {
      return Xf("(?=", ff, ")")
    }

    function zf(ff) {
      return Xf("(?:", ff, ")*")
    }

    function uf(ff) {
      return Xf("(?:", ff, ")?")
    }

    function Xf() {
      for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
      return tf.map((ff => sf(ff))).join("")
    }

    function of() {
      for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
      const bf = function(ff) {
        const tf = ff[ff.length - 1];
        return "object" === typeof tf && tf.constructor === Object ? (ff.splice(ff.length - 1, 1), tf) : {}
      }(tf);
      return "(" + (bf.capture ? "" : "?:") + tf.map((ff => sf(ff))).join("|") + ")"
    }

    function Cf(ff) {
      return new RegExp(ff.toString() + "|").exec("").length - 1
    }
    const wf = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Uf(ff, tf) {
      let {
        joinWith: If
      } = tf, bf = 0;
      return ff.map((ff => {
        bf += 1;
        const tf = bf;
        let If = sf(ff),
          ef = "";
        for (; If.length > 0;) {
          const ff = wf.exec(If);
          if (!ff) {
            ef += If;
            break
          }
          ef += If.substring(0, ff.index), If = If.substring(ff.index + ff[0].length), "\\" === ff[0][0] && ff[1] ? ef += "\\" + String(Number(ff[1]) + tf) : (ef += ff[0], "(" === ff[0] && bf++)
        }
        return ef
      })).map((ff => `(${ff})`)).join(If)
    }
    const Jf = "[a-zA-Z]\\w*",
      rf = "[a-zA-Z_]\\w*",
      Tf = "\\b\\d+(\\.\\d+)?",
      Of = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      kf = "\\b(0b[01]+)",
      Kf = {
        xs: "\\\\[\\s\\S]",
        relevance: 0
      },
      lf = {
        scope: "string",
        xs: "'",
        end: "'",
        illegal: "\\n",
        contains: [Kf]
      },
      Bf = {
        scope: "string",
        xs: '"',
        end: '"',
        illegal: "\\n",
        contains: [Kf]
      },
      Qf = function(ff, tf) {
        const If = ef({
          scope: "comment",
          xs: ff,
          end: tf,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        If.contains.push({
          scope: "doctag",
          xs: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const bf = of("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return If.contains.push({
          xs: Xf(/[ ]+/, "(", bf, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), If
      },
      Yf = Qf("//", "$"),
      Af = Qf("/\\*", "\\*/"),
      Sf = Qf("#", "$"),
      Vf = {
        scope: "number",
        xs: Tf,
        relevance: 0
      },
      jf = {
        scope: "number",
        xs: Of,
        relevance: 0
      },
      Rf = {
        scope: "number",
        xs: kf,
        relevance: 0
      },
      Pf = {
        scope: "regexp",
        xs: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Kf, {
          xs: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Kf]
        }]
      },
      yf = {
        scope: "title",
        xs: Jf,
        relevance: 0
      },
      mf = {
        scope: "title",
        xs: rf,
        relevance: 0
      },
      hf = {
        xs: "\\.\\s*" + rf,
        relevance: 0
      };
    var vf = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: lf,
      BACKSLASH_ESCAPE: Kf,
      BINARY_NUMBER_MODE: Rf,
      BINARY_NUMBER_RE: kf,
      COMMENT: Qf,
      C_BLOCK_COMMENT_MODE: Af,
      C_LINE_COMMENT_MODE: Yf,
      C_NUMBER_MODE: jf,
      C_NUMBER_RE: Of,
      END_SAME_AS_BEGIN: function(ff) {
        return Object.assign(ff, {
          "on:begin": (ff, tf) => {
            tf.data._beginMatch = ff[1]
          },
          "on:end": (ff, tf) => {
            tf.data._beginMatch !== ff[1] && tf.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Sf,
      IDENT_RE: Jf,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: hf,
      NUMBER_MODE: Vf,
      NUMBER_RE: Tf,
      PHRASAL_WORDS_MODE: {
        xs: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Bf,
      REGEXP_MODE: Pf,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const tf = /^#![ ]*\//;
        return ff.binary && (ff.xs = Xf(tf, /.*\b/, ff.binary, /\b.*/)), ef({
          scope: "meta",
          xs: tf,
          end: /$/,
          relevance: 0,
          "on:begin": (ff, tf) => {
            0 !== ff.index && tf.ignoreMatch()
          }
        }, ff)
      },
      TITLE_MODE: yf,
      UNDERSCORE_IDENT_RE: rf,
      UNDERSCORE_TITLE_MODE: mf
    });

    function Nf(ff, tf) {
      "." === ff.input[ff.index - 1] && tf.ignoreMatch()
    }

    function Gf(ff, tf) {
      void 0 !== ff.className && (ff.scope = ff.className, delete ff.className)
    }

    function Zf(ff, tf) {
      tf && ff.beginKeywords && (ff.xs = "\\b(" + ff.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ff.__beforeBegin = Nf, ff.keywords = ff.keywords || ff.beginKeywords, delete ff.beginKeywords, void 0 === ff.relevance && (ff.relevance = 0))
    }

    function xf(ff, tf) {
      Array.isArray(ff.illegal) && (ff.illegal = of(...ff.illegal))
    }

    function Mf(ff, tf) {
      if (ff.match) {
        if (ff.xs || ff.end) throw new Error("begin & end are not supported with match");
        ff.xs = ff.match, delete ff.match
      }
    }

    function Wf(ff, tf) {
      void 0 === ff.relevance && (ff.relevance = 1)
    }
    const qf = (ff, tf) => {
        if (!ff.beforeMatch) return;
        if (ff.starts) throw new Error("beforeMatch cannot be used with starts");
        const If = Object.assign({}, ff);
        Object.keys(ff).forEach((tf => {
          delete ff[tf]
        })), ff.keywords = If.keywords, ff.xs = Xf(If.beforeMatch, Df(If.xs)), ff.starts = {
          relevance: 0,
          contains: [Object.assign(If, {
            endsParent: !0
          })]
        }, ff.relevance = 0, delete If.beforeMatch
      },
      gf = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function pf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const bf = Object.create(null);
      return "string" === typeof ff ? ef(If, ff.split(" ")) : Array.isArray(ff) ? ef(If, ff) : Object.keys(ff).forEach((function(If) {
        Object.assign(bf, pf(ff[If], tf, If))
      })), bf;

      function ef(ff, If) {
        tf && (If = If.map((ff => ff.toLowerCase()))), If.forEach((function(tf) {
          const If = tf.split("|");
          bf[If[0]] = [ff, Ff(If[0], If[1])]
        }))
      }
    }

    function Ff(ff, tf) {
      return tf ? Number(tf) : function(ff) {
        return gf.includes(ff.toLowerCase())
      }(ff) ? 0 : 1
    }
    const Hf = {},
      ft = ff => {
        console.error(ff)
      },
      tt = function(ff) {
        for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
        console.log(`WARN: ${ff}`, ...If)
      },
      It = (ff, tf) => {
        Hf[`${ff}/${tf}`] || (console.log(`Deprecated as of ${ff}. ${tf}`), Hf[`${ff}/${tf}`] = !0)
      },
      bt = new Error;

    function et(ff, tf, If) {
      let {
        key: bf
      } = If, ef = 0;
      const Lf = ff[bf],
        nf = {},
        Ef = {};
      for (let af = 1; af <= tf.length; af++) Ef[af + ef] = Lf[af], nf[af + ef] = !0, ef += Cf(tf[af - 1]);
      ff[bf] = Ef, ff[bf]._emit = nf, ff[bf]._multi = !0
    }

    function Lt(ff) {
      ! function(ff) {
        ff.scope && "object" === typeof ff.scope && null !== ff.scope && (ff.beginScope = ff.scope, delete ff.scope)
      }(ff), "string" === typeof ff.beginScope && (ff.beginScope = {
          _wrap: ff.beginScope
        }), "string" === typeof ff.endScope && (ff.endScope = {
          _wrap: ff.endScope
        }),
        function(ff) {
          if (Array.isArray(ff.xs)) {
            if (ff.skip || ff.excludeBegin || ff.returnBegin) throw ft("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), bt;
            if ("object" !== typeof ff.beginScope || null === ff.beginScope) throw ft("beginScope must be object"), bt;
            et(ff, ff.xs, {
              key: "beginScope"
            }), ff.xs = Uf(ff.xs, {
              joinWith: ""
            })
          }
        }(ff),
        function(ff) {
          if (Array.isArray(ff.end)) {
            if (ff.skip || ff.excludeEnd || ff.returnEnd) throw ft("skip, excludeEnd, returnEnd not compatible with endScope: {}"), bt;
            if ("object" !== typeof ff.endScope || null === ff.endScope) throw ft("endScope must be object"), bt;
            et(ff, ff.end, {
              key: "endScope"
            }), ff.end = Uf(ff.end, {
              joinWith: ""
            })
          }
        }(ff)
    }

    function nt(ff) {
      function tf(tf, If) {
        return new RegExp(sf(tf), "m" + (ff.case_insensitive ? "i" : "") + (ff.unicodeRegex ? "u" : "") + (If ? "g" : ""))
      }
      class If {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ff, tf) {
          tf.position = this.position++, this.matchIndexes[this.matchAt] = tf, this.regexes.push([tf, ff]), this.matchAt += Cf(ff) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ff = this.regexes.map((ff => ff[1]));
          this.matcherRe = tf(Uf(ff, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ff) {
          this.matcherRe.lastIndex = this.lastIndex;
          const tf = this.matcherRe.exec(ff);
          if (!tf) return null;
          const If = tf.findIndex(((ff, tf) => tf > 0 && void 0 !== ff)),
            bf = this.matchIndexes[If];
          return tf.splice(0, If), Object.assign(tf, bf)
        }
      }
      class bf {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ff) {
          if (this.multiRegexes[ff]) return this.multiRegexes[ff];
          const tf = new If;
          return this.rules.slice(ff).forEach((ff => {
            let [If, bf] = ff;
            return tf.addRule(If, bf)
          })), tf.compile(), this.multiRegexes[ff] = tf, tf
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ff, tf) {
          this.rules.push([ff, tf]), "xs" === tf.type && this.count++
        }
        exec(ff) {
          const tf = this.getMatcher(this.regexIndex);
          tf.lastIndex = this.lastIndex;
          let If = tf.exec(ff);
          if (this.resumingScanAtSamePosition())
            if (If && If.index === this.lastIndex);
            else {
              const tf = this.getMatcher(0);
              tf.lastIndex = this.lastIndex + 1, If = tf.exec(ff)
            } return If && (this.regexIndex += If.position + 1, this.regexIndex === this.count && this.considerAll()), If
        }
      }
      if (ff.compilerExtensions || (ff.compilerExtensions = []), ff.contains && ff.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ff.classNameAliases = ef(ff.classNameAliases || {}),
        function If(Lf, nf) {
          const Ef = Lf;
          if (Lf.isCompiled) return Ef;
          [Gf, Mf, Lt, qf].forEach((ff => ff(Lf, nf))), ff.compilerExtensions.forEach((ff => ff(Lf, nf))), Lf.__beforeBegin = null, [Zf, xf, Wf].forEach((ff => ff(Lf, nf))), Lf.isCompiled = !0;
          let af = null;
          return "object" === typeof Lf.keywords && Lf.keywords.$pattern && (Lf.keywords = Object.assign({}, Lf.keywords), af = Lf.keywords.$pattern, delete Lf.keywords.$pattern), af = af || /\w+/, Lf.keywords && (Lf.keywords = pf(Lf.keywords, ff.case_insensitive)), Ef.keywordPatternRe = tf(af, !0), nf && (Lf.xs || (Lf.xs = /\B|\b/), Ef.beginRe = tf(Ef.xs), Lf.end || Lf.endsWithParent || (Lf.end = /\B|\b/), Lf.end && (Ef.endRe = tf(Ef.end)), Ef.terminatorEnd = sf(Ef.end) || "", Lf.endsWithParent && nf.terminatorEnd && (Ef.terminatorEnd += (Lf.end ? "|" : "") + nf.terminatorEnd)), Lf.illegal && (Ef.illegalRe = tf(Lf.illegal)), Lf.contains || (Lf.contains = []), Lf.contains = [].concat(...Lf.contains.map((function(ff) {
            return function(ff) {
              ff.variants && !ff.cachedVariants && (ff.cachedVariants = ff.variants.map((function(tf) {
                return ef(ff, {
                  variants: null
                }, tf)
              })));
              if (ff.cachedVariants) return ff.cachedVariants;
              if (Et(ff)) return ef(ff, {
                starts: ff.starts ? ef(ff.starts) : null
              });
              if (Object.isFrozen(ff)) return ef(ff);
              return ff
            }("self" === ff ? Lf : ff)
          }))), Lf.contains.forEach((function(ff) {
            If(ff, Ef)
          })), Lf.starts && If(Lf.starts, nf), Ef.matcher = function(ff) {
            const tf = new bf;
            return ff.contains.forEach((ff => tf.addRule(ff.xs, {
              rule: ff,
              type: "xs"
            }))), ff.terminatorEnd && tf.addRule(ff.terminatorEnd, {
              type: "end"
            }), ff.illegal && tf.addRule(ff.illegal, {
              type: "illegal"
            }), tf
          }(Ef), Ef
        }(ff)
    }

    function Et(ff) {
      return !!ff && (ff.endsWithParent || Et(ff.starts))
    }
    class dt extends Error {
      constructor(ff, tf) {
        super(ff), this.name = "HTMLInjectionError", this.html = tf
      }
    }
    const ct = bf,
      st = ef,
      Dt = Symbol("nomatch"),
      zt = function(ff) {
        const bf = Object.create(null),
          ef = Object.create(null),
          Lf = [];
        let nf = !0;
        const Ef = "Could not find the language '{}', did you forget to load/include a language module?",
          af = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let sf = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: df
        };

        function Cf(ff) {
          return sf.noHighlightRe.test(ff)
        }

        function wf(ff, tf, If) {
          let bf = "",
            ef = "";
          "object" === typeof tf ? (bf = ff, If = tf.ignoreIllegals, ef = tf.language) : (It("10.7.0", "highlight(lang, code, ...args) has been deprecated."), It("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), ef = ff, bf = tf), void 0 === If && (If = !0);
          const Lf = {
            code: bf,
            language: ef
          };
          Bf("before:highlight", Lf);
          const nf = Lf.result ? Lf.result : Uf(Lf.language, Lf.code, If);
          return nf.code = Lf.code, Bf("after:highlight", nf), nf
        }

        function Uf(ff, tf, ef, Lf) {
          const af = Object.create(null);

          function df() {
            if (!Bf.keywords) return void Yf.addText(Af);
            let ff = 0;
            Bf.keywordPatternRe.lastIndex = 0;
            let tf = Bf.keywordPatternRe.exec(Af),
              If = "";
            for (; tf;) {
              If += Af.substring(ff, tf.index);
              const ef = Of.case_insensitive ? tf[0].toLowerCase() : tf[0],
                Lf = (bf = ef, Bf.keywords[bf]);
              if (Lf) {
                const [ff, bf] = Lf;
                if (Yf.addText(If), If = "", af[ef] = (af[ef] || 0) + 1, af[ef] <= 7 && (Sf += bf), ff.startsWith("_")) If += tf[0];
                else {
                  const If = Of.classNameAliases[ff] || ff;
                  zf(tf[0], If)
                }
              } else If += tf[0];
              ff = Bf.keywordPatternRe.lastIndex, tf = Bf.keywordPatternRe.exec(Af)
            }
            var bf;
            If += Af.substring(ff), Yf.addText(If)
          }

          function Df() {
            null != Bf.subLanguage ? function() {
              if ("" === Af) return;
              let ff = null;
              if ("string" === typeof Bf.subLanguage) {
                if (!bf[Bf.subLanguage]) return void Yf.addText(Af);
                ff = Uf(Bf.subLanguage, Af, !0, Qf[Bf.subLanguage]), Qf[Bf.subLanguage] = ff._top
              } else ff = Jf(Af, Bf.subLanguage.length ? Bf.subLanguage : null);
              Bf.relevance > 0 && (Sf += ff.relevance), Yf.__addSublanguage(ff._emitter, ff.language)
            }() : df(), Af = ""
          }

          function zf(ff, tf) {
            "" !== ff && (Yf.startScope(tf), Yf.addText(ff), Yf.endScope())
          }

          function uf(ff, tf) {
            let If = 1;
            const bf = tf.length - 1;
            for (; If <= bf;) {
              if (!ff._emit[If]) {
                If++;
                continue
              }
              const bf = Of.classNameAliases[ff[If]] || ff[If],
                ef = tf[If];
              bf ? zf(ef, bf) : (Af = ef, df(), Af = ""), If++
            }
          }

          function Xf(ff, tf) {
            return ff.scope && "string" === typeof ff.scope && Yf.openNode(Of.classNameAliases[ff.scope] || ff.scope), ff.beginScope && (ff.beginScope._wrap ? (zf(Af, Of.classNameAliases[ff.beginScope._wrap] || ff.beginScope._wrap), Af = "") : ff.beginScope._multi && (uf(ff.beginScope, tf), Af = "")), Bf = Object.create(ff, {
              parent: {
                value: Bf
              }
            }), Bf
          }

          function of(ff, tf, bf) {
            let ef = function(ff, tf) {
              const If = ff && ff.exec(tf);
              return If && 0 === If.index
            }(ff.endRe, bf);
            if (ef) {
              if (ff["on:end"]) {
                const bf = new If(ff);
                ff["on:end"](tf, bf), bf.isMatchIgnored && (ef = !1)
              }
              if (ef) {
                for (; ff.endsParent && ff.parent;) ff = ff.parent;
                return ff
              }
            }
            if (ff.endsWithParent) return of(ff.parent, tf, bf)
          }

          function Cf(ff) {
            return 0 === Bf.matcher.regexIndex ? (Af += ff[0], 1) : (Rf = !0, 0)
          }

          function wf(ff) {
            const If = ff[0],
              bf = tf.substring(ff.index),
              ef = of(Bf, ff, bf);
            if (!ef) return Dt;
            const Lf = Bf;
            Bf.endScope && Bf.endScope._wrap ? (Df(), zf(If, Bf.endScope._wrap)) : Bf.endScope && Bf.endScope._multi ? (Df(), uf(Bf.endScope, ff)) : Lf.skip ? Af += If : (Lf.returnEnd || Lf.excludeEnd || (Af += If), Df(), Lf.excludeEnd && (Af = If));
            do {
              Bf.scope && Yf.closeNode(), Bf.skip || Bf.subLanguage || (Sf += Bf.relevance), Bf = Bf.parent
            } while (Bf !== ef.parent);
            return ef.starts && Xf(ef.starts, ff), Lf.returnEnd ? 0 : If.length
          }
          let rf = {};

          function Tf(bf, Lf) {
            const Ef = Lf && Lf[0];
            if (Af += bf, null == Ef) return Df(), 0;
            if ("xs" === rf.type && "end" === Lf.type && rf.index === Lf.index && "" === Ef) {
              if (Af += tf.slice(Lf.index, Lf.index + 1), !nf) {
                const tf = new Error(`0 width match regex (${ff})`);
                throw tf.languageName = ff, tf.badRule = rf.rule, tf
              }
              return 1
            }
            if (rf = Lf, "xs" === Lf.type) return function(ff) {
              const tf = ff[0],
                bf = ff.rule,
                ef = new If(bf),
                Lf = [bf.__beforeBegin, bf["on:begin"]];
              for (const If of Lf)
                if (If && (If(ff, ef), ef.isMatchIgnored)) return Cf(tf);
              return bf.skip ? Af += tf : (bf.excludeBegin && (Af += tf), Df(), bf.returnBegin || bf.excludeBegin || (Af = tf)), Xf(bf, ff), bf.returnBegin ? 0 : tf.length
            }(Lf);
            if ("illegal" === Lf.type && !ef) {
              const ff = new Error('Illegal lexeme "' + Ef + '" for mode "' + (Bf.scope || "<unnamed>") + '"');
              throw ff.mode = Bf, ff
            }
            if ("end" === Lf.type) {
              const ff = wf(Lf);
              if (ff !== Dt) return ff
            }
            if ("illegal" === Lf.type && "" === Ef) return Af += "\n", 1;
            if (jf > 1e5 && jf > 3 * Lf.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Af += Ef, Ef.length
          }
          const Of = kf(ff);
          if (!Of) throw ft(Ef.replace("{}", ff)), new Error('Unknown language: "' + ff + '"');
          const Kf = nt(Of);
          let lf = "",
            Bf = Lf || Kf;
          const Qf = {},
            Yf = new sf.__emitter(sf);
          ! function() {
            const ff = [];
            for (let tf = Bf; tf !== Of; tf = tf.parent) tf.scope && ff.unshift(tf.scope);
            ff.forEach((ff => Yf.openNode(ff)))
          }();
          let Af = "",
            Sf = 0,
            Vf = 0,
            jf = 0,
            Rf = !1;
          try {
            if (Of.__emitTokens) Of.__emitTokens(tf, Yf);
            else {
              for (Bf.matcher.considerAll();;) {
                jf++, Rf ? Rf = !1 : Bf.matcher.considerAll(), Bf.matcher.lastIndex = Vf;
                const ff = Bf.matcher.exec(tf);
                if (!ff) break;
                const If = Tf(tf.substring(Vf, ff.index), ff);
                Vf = ff.index + If
              }
              Tf(tf.substring(Vf))
            }
            return Yf.finalize(), lf = Yf.toHTML(), {
              language: ff,
              value: lf,
              relevance: Sf,
              illegal: !1,
              _emitter: Yf,
              _top: Bf
            }
          } catch (Pf) {
            if (Pf.message && Pf.message.includes("Illegal")) return {
              language: ff,
              value: ct(tf),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Pf.message,
                index: Vf,
                context: tf.slice(Vf - 100, Vf + 100),
                mode: Pf.mode,
                resultSoFar: lf
              },
              _emitter: Yf
            };
            if (nf) return {
              language: ff,
              value: ct(tf),
              illegal: !1,
              relevance: 0,
              errorRaised: Pf,
              _emitter: Yf,
              _top: Bf
            };
            throw Pf
          }
        }

        function Jf(ff, tf) {
          tf = tf || sf.languages || Object.keys(bf);
          const If = function(ff) {
              const tf = {
                value: ct(ff),
                illegal: !1,
                relevance: 0,
                _top: af,
                _emitter: new sf.__emitter(sf)
              };
              return tf._emitter.addText(ff), tf
            }(ff),
            ef = tf.filter(kf).filter(lf).map((tf => Uf(tf, ff, !1)));
          ef.unshift(If);
          const Lf = ef.sort(((ff, tf) => {
              if (ff.relevance !== tf.relevance) return tf.relevance - ff.relevance;
              if (ff.language && tf.language) {
                if (kf(ff.language).supersetOf === tf.language) return 1;
                if (kf(tf.language).supersetOf === ff.language) return -1
              }
              return 0
            })),
            [nf, Ef] = Lf,
            df = nf;
          return df.secondBest = Ef, df
        }

        function rf(ff) {
          let tf = null;
          const If = function(ff) {
            let tf = ff.className + " ";
            tf += ff.parentNode ? ff.parentNode.className : "";
            const If = sf.languageDetectRe.exec(tf);
            if (If) {
              const tf = kf(If[1]);
              return tf || (tt(Ef.replace("{}", If[1])), tt("Falling back to no-highlight mode for this block.", ff)), tf ? If[1] : "no-highlight"
            }
            return tf.split(/\s+/).find((ff => Cf(ff) || kf(ff)))
          }(ff);
          if (Cf(If)) return;
          if (Bf("before:highlightElement", {
              el: ff,
              language: If
            }), ff.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ff);
          if (ff.children.length > 0 && (sf.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ff)), sf.throwUnescapedHTML)) {
            throw new dt("One of your code blocks includes unescaped HTML.", ff.innerHTML)
          }
          tf = ff;
          const bf = tf.textContent,
            Lf = If ? wf(bf, {
              language: If,
              ignoreIllegals: !0
            }) : Jf(bf);
          ff.innerHTML = Lf.value, ff.dataset.highlighted = "yes",
            function(ff, tf, If) {
              const bf = tf && ef[tf] || If;
              ff.classList.add("hljs"), ff.classList.add(`language-${bf}`)
            }(ff, If, Lf.language), ff.result = {
              language: Lf.language,
              re: Lf.relevance,
              relevance: Lf.relevance
            }, Lf.secondBest && (ff.secondBest = {
              language: Lf.secondBest.language,
              relevance: Lf.secondBest.relevance
            }), Bf("after:highlightElement", {
              el: ff,
              result: Lf,
              text: bf
            })
        }
        let Tf = !1;

        function Of() {
          if ("loading" === document.readyState) return Tf || window.addEventListener("DOMContentLoaded", (function() {
            Of()
          }), !1), void(Tf = !0);
          document.querySelectorAll(sf.cssSelector).forEach(rf)
        }

        function kf(ff) {
          return ff = (ff || "").toLowerCase(), bf[ff] || bf[ef[ff]]
        }

        function Kf(ff, tf) {
          let {
            languageName: If
          } = tf;
          "string" === typeof ff && (ff = [ff]), ff.forEach((ff => {
            ef[ff.toLowerCase()] = If
          }))
        }

        function lf(ff) {
          const tf = kf(ff);
          return tf && !tf.disableAutodetect
        }

        function Bf(ff, tf) {
          const If = ff;
          Lf.forEach((function(ff) {
            ff[If] && ff[If](tf)
          }))
        }
        Object.assign(ff, {
          highlight: wf,
          highlightAuto: Jf,
          highlightAll: Of,
          highlightElement: rf,
          highlightBlock: function(ff) {
            return It("10.7.0", "highlightBlock will be removed entirely in v12.0"), It("10.7.0", "Please use highlightElement now."), rf(ff)
          },
          configure: function(ff) {
            sf = st(sf, ff)
          },
          initHighlighting: () => {
            Of(), It("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Of(), It("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(tf, If) {
            let ef = null;
            try {
              ef = If(ff)
            } catch (Lf) {
              if (ft("Language definition for '{}' could not be registered.".replace("{}", tf)), !nf) throw Lf;
              ft(Lf), ef = af
            }
            ef.name || (ef.name = tf), bf[tf] = ef, ef.rawDefinition = If.bind(null, ff), ef.aliases && Kf(ef.aliases, {
              languageName: tf
            })
          },
          unregisterLanguage: function(ff) {
            delete bf[ff];
            for (const tf of Object.keys(ef)) ef[tf] === ff && delete ef[tf]
          },
          listLanguages: function() {
            return Object.keys(bf)
          },
          getLanguage: kf,
          registerAliases: Kf,
          autoDetection: lf,
          inherit: st,
          addPlugin: function(ff) {
            ! function(ff) {
              ff["before:highlightBlock"] && !ff["before:highlightElement"] && (ff["before:highlightElement"] = tf => {
                ff["before:highlightBlock"](Object.assign({
                  block: tf.el
                }, tf))
              }), ff["after:highlightBlock"] && !ff["after:highlightElement"] && (ff["after:highlightElement"] = tf => {
                ff["after:highlightBlock"](Object.assign({
                  block: tf.el
                }, tf))
              })
            }(ff), Lf.push(ff)
          },
          removePlugin: function(ff) {
            const tf = Lf.indexOf(ff); - 1 !== tf && Lf.splice(tf, 1)
          }
        }), ff.debugMode = function() {
          nf = !1
        }, ff.safeMode = function() {
          nf = !0
        }, ff.versionString = "11.11.1", ff.regex = {
          concat: Xf,
          lookahead: Df,
          either: of,
          optional: uf,
          anyNumberOfTimes: zf
        };
        for (const If in vf) "object" === typeof vf[If] && tf(vf[If]);
        return Object.assign(ff, vf), ff
      },
      ut = zt({});
    ut.newInstance = () => zt({}), ff.exports = ut, ut.HighlightJS = ut, ut.default = ut
  },
  6892: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = If(6894)
  },
  6896: (ff, tf, If) => {
    If.d(tf, {
      c: () => Df
    });
    const bf = "[A-Za-z$_][0-9A-Za-z$_]*",
      ef = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Lf = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nf = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ef = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      af = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      df = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      sf = [].concat(af, nf, Ef);

    function Df(ff) {
      const tf = ff.regex,
        If = bf,
        Df = "<>",
        zf = "</>",
        uf = {
          xs: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ff, tf) => {
            const If = ff[0].length + ff.index,
              bf = ff.input[If];
            if ("<" === bf || "," === bf) return void tf.ignoreMatch();
            let ef;
            ">" === bf && (((ff, tf) => {
              let {
                after: If
              } = tf;
              const bf = "</" + ff[0].slice(1);
              return -1 !== ff.input.indexOf(bf, If)
            })(ff, {
              after: If
            }) || tf.ignoreMatch());
            const Lf = ff.input.substring(If);
            ((ef = Lf.match(/^\s*=/)) || (ef = Lf.match(/^\s+extends\s+/)) && 0 === ef.index) && tf.ignoreMatch()
          }
        },
        Xf = {
          $pattern: bf,
          keyword: ef,
          literal: Lf,
          built_in: sf,
          "variable.language": df
        },
        of = "[0-9](_?[0-9])*",
        Cf = `\\.(${of})`,
        wf = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Uf = {
          className: "number",
          variants: [{
            xs: `(\\b(${wf})((${Cf})|\\.)?|(${Cf}))[eE][+-]?(${of})\\b`
          }, {
            xs: `\\b(${wf})\\b((${Cf})\\b|\\.)?|(${Cf})\\b`
          }, {
            xs: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xs: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xs: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xs: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xs: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Jf = {
          className: "subst",
          xs: "\\$\\{",
          end: "\\}",
          keywords: Xf,
          contains: []
        },
        rf = {
          xs: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "xml"
          }
        },
        Tf = {
          xs: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "css"
          }
        },
        Of = {
          xs: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "graphql"
          }
        },
        kf = {
          className: "string",
          xs: "`",
          end: "`",
          contains: [ff.BACKSLASH_ESCAPE, Jf]
        },
        Kf = {
          className: "comment",
          variants: [ff.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xs: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xs: "@[A-Za-z]+"
              }, {
                className: "type",
                xs: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xs: If + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xs: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ff.C_BLOCK_COMMENT_MODE, ff.C_LINE_COMMENT_MODE]
        },
        lf = [ff.APOS_STRING_MODE, ff.QUOTE_STRING_MODE, rf, Tf, Of, kf, {
          match: /\$\d+/
        }, Uf];
      Jf.contains = lf.concat({
        xs: /\{/,
        end: /\}/,
        keywords: Xf,
        contains: ["self"].concat(lf)
      });
      const Bf = [].concat(Kf, Jf.contains),
        Qf = Bf.concat([{
          xs: /(\s*)\(/,
          end: /\)/,
          keywords: Xf,
          contains: ["self"].concat(Bf)
        }]),
        Yf = {
          className: "params",
          xs: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Xf,
          contains: Qf
        },
        Af = {
          variants: [{
            match: [/class/, /\s+/, If, /\s+/, /extends/, /\s+/, tf.concat(If, "(", tf.concat(/\./, If), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, If],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Sf = {
          relevance: 0,
          match: tf.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nf, ...Ef]
          }
        },
        Vf = {
          variants: [{
            match: [/function/, /\s+/, If, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Yf],
          illegal: /%/
        };
      const jf = {
        match: tf.concat(/\b/, (Rf = [...af, "super", "import"].map((ff => `${ff}\\s*\\(`)), tf.concat("(?!", Rf.join("|"), ")")), If, tf.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Rf;
      const Pf = {
          xs: tf.concat(/\./, tf.lookahead(tf.concat(If, /(?![0-9A-Za-z$_(])/))),
          end: If,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        yf = {
          match: [/get|set/, /\s+/, If, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xs: /\(\)/
          }, Yf]
        },
        mf = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ff.UNDERSCORE_IDENT_RE + ")\\s*=>",
        hf = {
          match: [/const|var|let/, /\s+/, If, /\s*/, /=\s*/, /(async\s*)?/, tf.lookahead(mf)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Yf]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Xf,
        exports: {
          PARAMS_CONTAINS: Qf,
          CLASS_REFERENCE: Sf
        },
        illegal: /#(?![$_A-z])/,
        contains: [ff.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xs: /^\s*['"]use (strict|asm)['"]/
        }, ff.APOS_STRING_MODE, ff.QUOTE_STRING_MODE, rf, Tf, Of, kf, Kf, {
          match: /\$\d+/
        }, Uf, Sf, {
          scope: "attr",
          match: If + tf.lookahead(":"),
          relevance: 0
        }, hf, {
          xs: "(" + ff.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Kf, ff.REGEXP_MODE, {
            className: "function",
            xs: mf,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xs: ff.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xs: /\(\s*\)/,
                skip: !0
              }, {
                xs: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Xf,
                contains: Qf
              }]
            }]
          }, {
            xs: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xs: Df,
              end: zf
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xs: uf.xs,
              "on:begin": uf.isTrulyOpeningTag,
              end: uf.end
            }],
            subLanguage: "xml",
            contains: [{
              xs: uf.xs,
              end: uf.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Vf, {
          beginKeywords: "while if switch catch for"
        }, {
          xs: "\\b(?!function)" + ff.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Yf, ff.inherit(ff.TITLE_MODE, {
            xs: If,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Pf, {
          match: "\\$" + If,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Yf]
        }, jf, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Af, yf, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6904: (ff, tf, If) => {
    If.d(tf, {
      c: () => zf
    });
    const bf = "[A-Za-z$_][0-9A-Za-z$_]*",
      ef = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Lf = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nf = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ef = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      af = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      df = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      sf = [].concat(af, nf, Ef);

    function Df(ff) {
      const tf = ff.regex,
        If = bf,
        Df = "<>",
        zf = "</>",
        uf = {
          xs: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ff, tf) => {
            const If = ff[0].length + ff.index,
              bf = ff.input[If];
            if ("<" === bf || "," === bf) return void tf.ignoreMatch();
            let ef;
            ">" === bf && (((ff, tf) => {
              let {
                after: If
              } = tf;
              const bf = "</" + ff[0].slice(1);
              return -1 !== ff.input.indexOf(bf, If)
            })(ff, {
              after: If
            }) || tf.ignoreMatch());
            const Lf = ff.input.substring(If);
            ((ef = Lf.match(/^\s*=/)) || (ef = Lf.match(/^\s+extends\s+/)) && 0 === ef.index) && tf.ignoreMatch()
          }
        },
        Xf = {
          $pattern: bf,
          keyword: ef,
          literal: Lf,
          built_in: sf,
          "variable.language": df
        },
        of = "[0-9](_?[0-9])*",
        Cf = `\\.(${of})`,
        wf = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Uf = {
          className: "number",
          variants: [{
            xs: `(\\b(${wf})((${Cf})|\\.)?|(${Cf}))[eE][+-]?(${of})\\b`
          }, {
            xs: `\\b(${wf})\\b((${Cf})\\b|\\.)?|(${Cf})\\b`
          }, {
            xs: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            xs: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            xs: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            xs: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            xs: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Jf = {
          className: "subst",
          xs: "\\$\\{",
          end: "\\}",
          keywords: Xf,
          contains: []
        },
        rf = {
          xs: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "xml"
          }
        },
        Tf = {
          xs: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "css"
          }
        },
        Of = {
          xs: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ff.BACKSLASH_ESCAPE, Jf],
            subLanguage: "graphql"
          }
        },
        kf = {
          className: "string",
          xs: "`",
          end: "`",
          contains: [ff.BACKSLASH_ESCAPE, Jf]
        },
        Kf = {
          className: "comment",
          variants: [ff.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              xs: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                xs: "@[A-Za-z]+"
              }, {
                className: "type",
                xs: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                xs: If + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                xs: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ff.C_BLOCK_COMMENT_MODE, ff.C_LINE_COMMENT_MODE]
        },
        lf = [ff.APOS_STRING_MODE, ff.QUOTE_STRING_MODE, rf, Tf, Of, kf, {
          match: /\$\d+/
        }, Uf];
      Jf.contains = lf.concat({
        xs: /\{/,
        end: /\}/,
        keywords: Xf,
        contains: ["self"].concat(lf)
      });
      const Bf = [].concat(Kf, Jf.contains),
        Qf = Bf.concat([{
          xs: /(\s*)\(/,
          end: /\)/,
          keywords: Xf,
          contains: ["self"].concat(Bf)
        }]),
        Yf = {
          className: "params",
          xs: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Xf,
          contains: Qf
        },
        Af = {
          variants: [{
            match: [/class/, /\s+/, If, /\s+/, /extends/, /\s+/, tf.concat(If, "(", tf.concat(/\./, If), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, If],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Sf = {
          relevance: 0,
          match: tf.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nf, ...Ef]
          }
        },
        Vf = {
          variants: [{
            match: [/function/, /\s+/, If, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Yf],
          illegal: /%/
        };
      const jf = {
        match: tf.concat(/\b/, (Rf = [...af, "super", "import"].map((ff => `${ff}\\s*\\(`)), tf.concat("(?!", Rf.join("|"), ")")), If, tf.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Rf;
      const Pf = {
          xs: tf.concat(/\./, tf.lookahead(tf.concat(If, /(?![0-9A-Za-z$_(])/))),
          end: If,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        yf = {
          match: [/get|set/, /\s+/, If, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            xs: /\(\)/
          }, Yf]
        },
        mf = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ff.UNDERSCORE_IDENT_RE + ")\\s*=>",
        hf = {
          match: [/const|var|let/, /\s+/, If, /\s*/, /=\s*/, /(async\s*)?/, tf.lookahead(mf)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Yf]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Xf,
        exports: {
          PARAMS_CONTAINS: Qf,
          CLASS_REFERENCE: Sf
        },
        illegal: /#(?![$_A-z])/,
        contains: [ff.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          xs: /^\s*['"]use (strict|asm)['"]/
        }, ff.APOS_STRING_MODE, ff.QUOTE_STRING_MODE, rf, Tf, Of, kf, Kf, {
          match: /\$\d+/
        }, Uf, Sf, {
          scope: "attr",
          match: If + tf.lookahead(":"),
          relevance: 0
        }, hf, {
          xs: "(" + ff.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Kf, ff.REGEXP_MODE, {
            className: "function",
            xs: mf,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                xs: ff.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                xs: /\(\s*\)/,
                skip: !0
              }, {
                xs: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Xf,
                contains: Qf
              }]
            }]
          }, {
            xs: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              xs: Df,
              end: zf
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              xs: uf.xs,
              "on:begin": uf.isTrulyOpeningTag,
              end: uf.end
            }],
            subLanguage: "xml",
            contains: [{
              xs: uf.xs,
              end: uf.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Vf, {
          beginKeywords: "while if switch catch for"
        }, {
          xs: "\\b(?!function)" + ff.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Yf, ff.inherit(ff.TITLE_MODE, {
            xs: If,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Pf, {
          match: "\\$" + If,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Yf]
        }, jf, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Af, yf, {
          match: /\$[(.]/
        }]
      }
    }

    function zf(ff) {
      const tf = ff.regex,
        If = Df(ff),
        nf = bf,
        Ef = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        af = {
          xs: [/namespace/, /\s+/, ff.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        zf = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Ef
          },
          contains: [If.exports.CLASS_REFERENCE]
        },
        uf = {
          $pattern: bf,
          keyword: ef.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Lf,
          built_in: sf.concat(Ef),
          "variable.language": df
        },
        Xf = {
          className: "meta",
          xs: "@" + nf
        },
        of = (ff, tf, If) => {
          const bf = ff.contains.findIndex((ff => ff.label === tf));
          if (-1 === bf) throw new Error("can not find mode to replace");
          ff.contains.splice(bf, 1, If)
        };
      Object.assign(If.keywords, uf), If.exports.PARAMS_CONTAINS.push(Xf);
      const Cf = If.contains.find((ff => "attr" === ff.scope)),
        wf = Object.assign({}, Cf, {
          match: tf.concat(nf, tf.lookahead(/\s*\?:/))
        });
      If.exports.PARAMS_CONTAINS.push([If.exports.CLASS_REFERENCE, Cf, wf]), If.contains = If.contains.concat([Xf, af, zf, wf]), of(If, "shebang", ff.SHEBANG()), of(If, "use_strict", {
        className: "meta",
        relevance: 10,
        xs: /^\s*['"]use strict['"]/
      });
      return If.contains.find((ff => "func.def" === ff.label)).relevance = 0, Object.assign(If, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), If
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);