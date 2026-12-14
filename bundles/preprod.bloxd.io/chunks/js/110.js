export const id = 110;
export const ids = [110];
export const modules = {
  7346: pp => {
    function op(pp) {
      return pp instanceof Map ? pp.clear = pp.delete = pp.set = function() {
        throw new Error("map is read-only")
      } : pp instanceof Set && (pp.add = pp.clear = pp.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(pp), Object.getOwnPropertyNames(pp).forEach((gp => {
        const Zp = pp[gp],
          Tp = typeof Zp;
        "object" !== Tp && "function" !== Tp || Object.isFrozen(Zp) || op(Zp)
      })), pp
    }
    class gp {
      constructor(pp) {
        void 0 === pp.data && (pp.data = {}), this.data = pp.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Zp(pp) {
      return pp.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Tp(pp) {
      const op = Object.create(null);
      for (const zp in pp) op[zp] = pp[zp];
      for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
      return Zp.forEach((function(pp) {
        for (const gp in pp) op[gp] = pp[gp]
      })), op
    }
    const zp = pp => !!pp.scope;
    class Op {
      constructor(pp, op) {
        this.buffer = "", this.classPrefix = op.classPrefix, pp.walk(this)
      }
      addText(pp) {
        this.buffer += Zp(pp)
      }
      openNode(pp) {
        if (!zp(pp)) return;
        const op = ((pp, op) => {
          let {
            prefix: gp
          } = op;
          if (pp.startsWith("language:")) return pp.replace("language:", "language-");
          if (pp.includes(".")) {
            const op = pp.split(".");
            return [`${gp}${op.shift()}`, ...op.map(((pp, op) => `${pp}${"_".repeat(op+1)}`))].join(" ")
          }
          return `${gp}${pp}`
        })(pp.scope, {
          prefix: this.classPrefix
        });
        this.span(op)
      }
      closeNode(pp) {
        zp(pp) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(pp) {
        this.buffer += `<span class="${pp}">`
      }
    }
    const Dp = function() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const op = {
        children: []
      };
      return Object.assign(op, pp), op
    };
    class ap {
      constructor() {
        this.bS = Dp(), this.stack = [this.bS]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.bS
      }
      add(pp) {
        this.top.children.push(pp)
      }
      openNode(pp) {
        const op = Dp({
          scope: pp
        });
        this.add(op), this.stack.push(op)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.bS, null, 4)
      }
      walk(pp) {
        return this.constructor._walk(pp, this.bS)
      }
      static _walk(pp, op) {
        return "string" === typeof op ? pp.addText(op) : op.children && (pp.openNode(op), op.children.forEach((op => this._walk(pp, op))), pp.closeNode(op)), pp
      }
      static _collapse(pp) {
        "string" !== typeof pp && pp.children && (pp.children.every((pp => "string" === typeof pp)) ? pp.children = [pp.children.join("")] : pp.children.forEach((pp => {
          ap._collapse(pp)
        })))
      }
    }
    class Bp extends ap {
      constructor(pp) {
        super(), this.options = pp
      }
      addText(pp) {
        "" !== pp && this.add(pp)
      }
      startScope(pp) {
        this.openNode(pp)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(pp, op) {
        const gp = pp.root;
        op && (gp.scope = `language:${op}`), this.add(gp)
      }
      toHTML() {
        return new Op(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Ip(pp) {
      return pp ? "string" === typeof pp ? pp : pp.source : null
    }

    function lp(pp) {
      return qp("(?=", pp, ")")
    }

    function bp(pp) {
      return qp("(?:", pp, ")*")
    }

    function jp(pp) {
      return qp("(?:", pp, ")?")
    }

    function qp() {
      for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
      return op.map((pp => Ip(pp))).join("")
    }

    function Cp() {
      for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
      const Zp = function(pp) {
        const op = pp[pp.length - 1];
        return "object" === typeof op && op.constructor === Object ? (pp.splice(pp.length - 1, 1), op) : {}
      }(op);
      return "(" + (Zp.capture ? "" : "?:") + op.map((pp => Ip(pp))).join("|") + ")"
    }

    function ip(pp) {
      return new RegExp(pp.toString() + "|").exec("").length - 1
    }
    const Up = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function rp(pp, op) {
      let {
        joinWith: gp
      } = op, Zp = 0;
      return pp.map((pp => {
        Zp += 1;
        const op = Zp;
        let gp = Ip(pp),
          Tp = "";
        for (; gp.length > 0;) {
          const pp = Up.exec(gp);
          if (!pp) {
            Tp += gp;
            break
          }
          Tp += gp.substring(0, pp.index), gp = gp.substring(pp.index + pp[0].length), "\\" === pp[0][0] && pp[1] ? Tp += "\\" + String(Number(pp[1]) + op) : (Tp += pp[0], "(" === pp[0] && Zp++)
        }
        return Tp
      })).map((pp => `(${pp})`)).join(gp)
    }
    const dp = "[a-zA-Z]\\w*",
      Vp = "[a-zA-Z_]\\w*",
      vp = "\\b\\d+(\\.\\d+)?",
      Sp = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Rp = "\\b(0b[01]+)",
      Fp = {
        vl: "\\\\[\\s\\S]",
        relevance: 0
      },
      Ap = {
        scope: "string",
        vl: "'",
        end: "'",
        illegal: "\\n",
        contains: [Fp]
      },
      yp = {
        scope: "string",
        vl: '"',
        end: '"',
        illegal: "\\n",
        contains: [Fp]
      },
      sp = function(pp, op) {
        const gp = Tp({
          scope: "comment",
          vl: pp,
          end: op,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        gp.contains.push({
          scope: "doctag",
          vl: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Zp = Cp("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return gp.contains.push({
          vl: qp(/[ ]+/, "(", Zp, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), gp
      },
      Jp = sp("//", "$"),
      Lp = sp("/\\*", "\\*/"),
      kp = sp("#", "$"),
      Mp = {
        scope: "number",
        vl: vp,
        relevance: 0
      },
      np = {
        scope: "number",
        vl: Sp,
        relevance: 0
      },
      Xp = {
        scope: "number",
        vl: Rp,
        relevance: 0
      },
      mp = {
        scope: "regexp",
        vl: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Fp, {
          vl: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Fp]
        }]
      },
      Wp = {
        scope: "title",
        vl: dp,
        relevance: 0
      },
      cp = {
        scope: "title",
        vl: Vp,
        relevance: 0
      },
      Gp = {
        vl: "\\.\\s*" + Vp,
        relevance: 0
      };
    var wp = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Ap,
      BACKSLASH_ESCAPE: Fp,
      BINARY_NUMBER_MODE: Xp,
      BINARY_NUMBER_RE: Rp,
      COMMENT: sp,
      C_BLOCK_COMMENT_MODE: Lp,
      C_LINE_COMMENT_MODE: Jp,
      C_NUMBER_MODE: np,
      C_NUMBER_RE: Sp,
      END_SAME_AS_BEGIN: function(pp) {
        return Object.assign(pp, {
          "on:begin": (pp, op) => {
            op.data._beginMatch = pp[1]
          },
          "on:end": (pp, op) => {
            op.data._beginMatch !== pp[1] && op.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: kp,
      IDENT_RE: dp,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Gp,
      NUMBER_MODE: Mp,
      NUMBER_RE: vp,
      PHRASAL_WORDS_MODE: {
        vl: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: yp,
      REGEXP_MODE: mp,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const op = /^#![ ]*\//;
        return pp.binary && (pp.vl = qp(op, /.*\b/, pp.binary, /\b.*/)), Tp({
          scope: "meta",
          vl: op,
          end: /$/,
          relevance: 0,
          "on:begin": (pp, op) => {
            0 !== pp.index && op.ignoreMatch()
          }
        }, pp)
      },
      TITLE_MODE: Wp,
      UNDERSCORE_IDENT_RE: Vp,
      UNDERSCORE_TITLE_MODE: cp
    });

    function Pp(pp, op) {
      "." === pp.input[pp.index - 1] && op.ignoreMatch()
    }

    function Hp(pp, op) {
      void 0 !== pp.className && (pp.scope = pp.className, delete pp.className)
    }

    function Yp(pp, op) {
      op && pp.beginKeywords && (pp.vl = "\\b(" + pp.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", pp.__beforeBegin = Pp, pp.keywords = pp.keywords || pp.beginKeywords, delete pp.beginKeywords, void 0 === pp.relevance && (pp.relevance = 0))
    }

    function xp(pp, op) {
      Array.isArray(pp.illegal) && (pp.illegal = Cp(...pp.illegal))
    }

    function Qp(pp, op) {
      if (pp.match) {
        if (pp.vl || pp.end) throw new Error("begin & end are not supported with match");
        pp.vl = pp.match, delete pp.match
      }
    }

    function Ep(pp, op) {
      void 0 === pp.relevance && (pp.relevance = 1)
    }
    const hp = (pp, op) => {
        if (!pp.beforeMatch) return;
        if (pp.starts) throw new Error("beforeMatch cannot be used with starts");
        const gp = Object.assign({}, pp);
        Object.keys(pp).forEach((op => {
          delete pp[op]
        })), pp.keywords = gp.keywords, pp.vl = qp(gp.beforeMatch, lp(gp.vl)), pp.starts = {
          relevance: 0,
          contains: [Object.assign(gp, {
            endsParent: !0
          })]
        }, pp.relevance = 0, delete gp.beforeMatch
      },
      tp = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ep(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Zp = Object.create(null);
      return "string" === typeof pp ? Tp(gp, pp.split(" ")) : Array.isArray(pp) ? Tp(gp, pp) : Object.keys(pp).forEach((function(gp) {
        Object.assign(Zp, ep(pp[gp], op, gp))
      })), Zp;

      function Tp(pp, gp) {
        op && (gp = gp.map((pp => pp.toLowerCase()))), gp.forEach((function(op) {
          const gp = op.split("|");
          Zp[gp[0]] = [pp, fp(gp[0], gp[1])]
        }))
      }
    }

    function fp(pp, op) {
      return op ? Number(op) : function(pp) {
        return tp.includes(pp.toLowerCase())
      }(pp) ? 0 : 1
    }
    const Kp = {},
      Np = pp => {
        console.error(pp)
      },
      po = function(pp) {
        for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
        console.log(`WARN: ${pp}`, ...gp)
      },
      oo = (pp, op) => {
        Kp[`${pp}/${op}`] || (console.log(`Deprecated as of ${pp}. ${op}`), Kp[`${pp}/${op}`] = !0)
      },
      go = new Error;

    function Zo(pp, op, gp) {
      let {
        key: Zp
      } = gp, Tp = 0;
      const zp = pp[Zp],
        Op = {},
        Dp = {};
      for (let ap = 1; ap <= op.length; ap++) Dp[ap + Tp] = zp[ap], Op[ap + Tp] = !0, Tp += ip(op[ap - 1]);
      pp[Zp] = Dp, pp[Zp]._emit = Op, pp[Zp]._multi = !0
    }

    function To(pp) {
      ! function(pp) {
        pp.scope && "object" === typeof pp.scope && null !== pp.scope && (pp.beginScope = pp.scope, delete pp.scope)
      }(pp), "string" === typeof pp.beginScope && (pp.beginScope = {
          _wrap: pp.beginScope
        }), "string" === typeof pp.endScope && (pp.endScope = {
          _wrap: pp.endScope
        }),
        function(pp) {
          if (Array.isArray(pp.vl)) {
            if (pp.skip || pp.excludeBegin || pp.returnBegin) throw Np("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), go;
            if ("object" !== typeof pp.beginScope || null === pp.beginScope) throw Np("beginScope must be object"), go;
            Zo(pp, pp.vl, {
              key: "beginScope"
            }), pp.vl = rp(pp.vl, {
              joinWith: ""
            })
          }
        }(pp),
        function(pp) {
          if (Array.isArray(pp.end)) {
            if (pp.skip || pp.excludeEnd || pp.returnEnd) throw Np("skip, excludeEnd, returnEnd not compatible with endScope: {}"), go;
            if ("object" !== typeof pp.endScope || null === pp.endScope) throw Np("endScope must be object"), go;
            Zo(pp, pp.end, {
              key: "endScope"
            }), pp.end = rp(pp.end, {
              joinWith: ""
            })
          }
        }(pp)
    }

    function zo(pp) {
      function op(op, gp) {
        return new RegExp(Ip(op), "m" + (pp.case_insensitive ? "i" : "") + (pp.unicodeRegex ? "u" : "") + (gp ? "g" : ""))
      }
      class gp {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(pp, op) {
          op.position = this.position++, this.matchIndexes[this.matchAt] = op, this.regexes.push([op, pp]), this.matchAt += ip(pp) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const pp = this.regexes.map((pp => pp[1]));
          this.matcherRe = op(rp(pp, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(pp) {
          this.matcherRe.lastIndex = this.lastIndex;
          const op = this.matcherRe.exec(pp);
          if (!op) return null;
          const gp = op.findIndex(((pp, op) => op > 0 && void 0 !== pp)),
            Zp = this.matchIndexes[gp];
          return op.splice(0, gp), Object.assign(op, Zp)
        }
      }
      class Zp {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(pp) {
          if (this.multiRegexes[pp]) return this.multiRegexes[pp];
          const op = new gp;
          return this.rules.slice(pp).forEach((pp => {
            let [gp, Zp] = pp;
            return op.addRule(gp, Zp)
          })), op.compile(), this.multiRegexes[pp] = op, op
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(pp, op) {
          this.rules.push([pp, op]), "vl" === op.type && this.count++
        }
        exec(pp) {
          const op = this.getMatcher(this.regexIndex);
          op.lastIndex = this.lastIndex;
          let gp = op.exec(pp);
          if (this.resumingScanAtSamePosition())
            if (gp && gp.index === this.lastIndex);
            else {
              const op = this.getMatcher(0);
              op.lastIndex = this.lastIndex + 1, gp = op.exec(pp)
            } return gp && (this.regexIndex += gp.position + 1, this.regexIndex === this.count && this.considerAll()), gp
        }
      }
      if (pp.compilerExtensions || (pp.compilerExtensions = []), pp.contains && pp.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return pp.classNameAliases = Tp(pp.classNameAliases || {}),
        function gp(zp, Op) {
          const Dp = zp;
          if (zp.isCompiled) return Dp;
          [Hp, Qp, To, hp].forEach((pp => pp(zp, Op))), pp.compilerExtensions.forEach((pp => pp(zp, Op))), zp.__beforeBegin = null, [Yp, xp, Ep].forEach((pp => pp(zp, Op))), zp.isCompiled = !0;
          let ap = null;
          return "object" === typeof zp.keywords && zp.keywords.$pattern && (zp.keywords = Object.assign({}, zp.keywords), ap = zp.keywords.$pattern, delete zp.keywords.$pattern), ap = ap || /\w+/, zp.keywords && (zp.keywords = ep(zp.keywords, pp.case_insensitive)), Dp.keywordPatternRe = op(ap, !0), Op && (zp.vl || (zp.vl = /\B|\b/), Dp.beginRe = op(Dp.vl), zp.end || zp.endsWithParent || (zp.end = /\B|\b/), zp.end && (Dp.endRe = op(Dp.end)), Dp.terminatorEnd = Ip(Dp.end) || "", zp.endsWithParent && Op.terminatorEnd && (Dp.terminatorEnd += (zp.end ? "|" : "") + Op.terminatorEnd)), zp.illegal && (Dp.illegalRe = op(zp.illegal)), zp.contains || (zp.contains = []), zp.contains = [].concat(...zp.contains.map((function(pp) {
            return function(pp) {
              pp.variants && !pp.cachedVariants && (pp.cachedVariants = pp.variants.map((function(op) {
                return Tp(pp, {
                  variants: null
                }, op)
              })));
              if (pp.cachedVariants) return pp.cachedVariants;
              if (Oo(pp)) return Tp(pp, {
                starts: pp.starts ? Tp(pp.starts) : null
              });
              if (Object.isFrozen(pp)) return Tp(pp);
              return pp
            }("self" === pp ? zp : pp)
          }))), zp.contains.forEach((function(pp) {
            gp(pp, Dp)
          })), zp.starts && gp(zp.starts, Op), Dp.matcher = function(pp) {
            const op = new Zp;
            return pp.contains.forEach((pp => op.addRule(pp.vl, {
              rule: pp,
              type: "vl"
            }))), pp.terminatorEnd && op.addRule(pp.terminatorEnd, {
              type: "end"
            }), pp.illegal && op.addRule(pp.illegal, {
              type: "illegal"
            }), op
          }(Dp), Dp
        }(pp)
    }

    function Oo(pp) {
      return !!pp && (pp.endsWithParent || Oo(pp.starts))
    }
    class Do extends Error {
      constructor(pp, op) {
        super(pp), this.name = "HTMLInjectionError", this.html = op
      }
    }
    const ao = Zp,
      Bo = Tp,
      Io = Symbol("nomatch"),
      bo = function(pp) {
        const Zp = Object.create(null),
          Tp = Object.create(null),
          zp = [];
        let Op = !0;
        const Dp = "Could not find the language '{}', did you forget to load/include a language module?",
          ap = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Ip = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Bp
        };

        function ip(pp) {
          return Ip.noHighlightRe.test(pp)
        }

        function Up(pp, op, gp) {
          let Zp = "",
            Tp = "";
          "object" === typeof op ? (Zp = pp, gp = op.ignoreIllegals, Tp = op.language) : (oo("10.7.0", "highlight(lang, code, ...args) has been deprecated."), oo("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Tp = pp, Zp = op), void 0 === gp && (gp = !0);
          const zp = {
            code: Zp,
            language: Tp
          };
          yp("before:highlight", zp);
          const Op = zp.result ? zp.result : rp(zp.language, zp.code, gp);
          return Op.code = zp.code, yp("after:highlight", Op), Op
        }

        function rp(pp, op, Tp, zp) {
          const ap = Object.create(null);

          function Bp() {
            if (!yp.keywords) return void Jp.addText(Lp);
            let pp = 0;
            yp.keywordPatternRe.lastIndex = 0;
            let op = yp.keywordPatternRe.exec(Lp),
              gp = "";
            for (; op;) {
              gp += Lp.substring(pp, op.index);
              const Tp = Sp.case_insensitive ? op[0].toLowerCase() : op[0],
                zp = (Zp = Tp, yp.keywords[Zp]);
              if (zp) {
                const [pp, Zp] = zp;
                if (Jp.addText(gp), gp = "", ap[Tp] = (ap[Tp] || 0) + 1, ap[Tp] <= 7 && (kp += Zp), pp.startsWith("_")) gp += op[0];
                else {
                  const gp = Sp.classNameAliases[pp] || pp;
                  bp(op[0], gp)
                }
              } else gp += op[0];
              pp = yp.keywordPatternRe.lastIndex, op = yp.keywordPatternRe.exec(Lp)
            }
            var Zp;
            gp += Lp.substring(pp), Jp.addText(gp)
          }

          function lp() {
            null != yp.subLanguage ? function() {
              if ("" === Lp) return;
              let pp = null;
              if ("string" === typeof yp.subLanguage) {
                if (!Zp[yp.subLanguage]) return void Jp.addText(Lp);
                pp = rp(yp.subLanguage, Lp, !0, sp[yp.subLanguage]), sp[yp.subLanguage] = pp._top
              } else pp = dp(Lp, yp.subLanguage.length ? yp.subLanguage : null);
              yp.relevance > 0 && (kp += pp.relevance), Jp.__addSublanguage(pp._emitter, pp.language)
            }() : Bp(), Lp = ""
          }

          function bp(pp, op) {
            "" !== pp && (Jp.startScope(op), Jp.addText(pp), Jp.endScope())
          }

          function jp(pp, op) {
            let gp = 1;
            const Zp = op.length - 1;
            for (; gp <= Zp;) {
              if (!pp._emit[gp]) {
                gp++;
                continue
              }
              const Zp = Sp.classNameAliases[pp[gp]] || pp[gp],
                Tp = op[gp];
              Zp ? bp(Tp, Zp) : (Lp = Tp, Bp(), Lp = ""), gp++
            }
          }

          function qp(pp, op) {
            return pp.scope && "string" === typeof pp.scope && Jp.openNode(Sp.classNameAliases[pp.scope] || pp.scope), pp.beginScope && (pp.beginScope._wrap ? (bp(Lp, Sp.classNameAliases[pp.beginScope._wrap] || pp.beginScope._wrap), Lp = "") : pp.beginScope._multi && (jp(pp.beginScope, op), Lp = "")), yp = Object.create(pp, {
              parent: {
                value: yp
              }
            }), yp
          }

          function Cp(pp, op, Zp) {
            let Tp = function(pp, op) {
              const gp = pp && pp.exec(op);
              return gp && 0 === gp.index
            }(pp.endRe, Zp);
            if (Tp) {
              if (pp["on:end"]) {
                const Zp = new gp(pp);
                pp["on:end"](op, Zp), Zp.isMatchIgnored && (Tp = !1)
              }
              if (Tp) {
                for (; pp.endsParent && pp.parent;) pp = pp.parent;
                return pp
              }
            }
            if (pp.endsWithParent) return Cp(pp.parent, op, Zp)
          }

          function ip(pp) {
            return 0 === yp.matcher.regexIndex ? (Lp += pp[0], 1) : (Xp = !0, 0)
          }

          function Up(pp) {
            const gp = pp[0],
              Zp = op.substring(pp.index),
              Tp = Cp(yp, pp, Zp);
            if (!Tp) return Io;
            const zp = yp;
            yp.endScope && yp.endScope._wrap ? (lp(), bp(gp, yp.endScope._wrap)) : yp.endScope && yp.endScope._multi ? (lp(), jp(yp.endScope, pp)) : zp.skip ? Lp += gp : (zp.returnEnd || zp.excludeEnd || (Lp += gp), lp(), zp.excludeEnd && (Lp = gp));
            do {
              yp.scope && Jp.closeNode(), yp.skip || yp.subLanguage || (kp += yp.relevance), yp = yp.parent
            } while (yp !== Tp.parent);
            return Tp.starts && qp(Tp.starts, pp), zp.returnEnd ? 0 : gp.length
          }
          let Vp = {};

          function vp(Zp, zp) {
            const Dp = zp && zp[0];
            if (Lp += Zp, null == Dp) return lp(), 0;
            if ("vl" === Vp.type && "end" === zp.type && Vp.index === zp.index && "" === Dp) {
              if (Lp += op.slice(zp.index, zp.index + 1), !Op) {
                const op = new Error(`0 width match regex (${pp})`);
                throw op.languageName = pp, op.badRule = Vp.rule, op
              }
              return 1
            }
            if (Vp = zp, "vl" === zp.type) return function(pp) {
              const op = pp[0],
                Zp = pp.rule,
                Tp = new gp(Zp),
                zp = [Zp.__beforeBegin, Zp["on:begin"]];
              for (const gp of zp)
                if (gp && (gp(pp, Tp), Tp.isMatchIgnored)) return ip(op);
              return Zp.skip ? Lp += op : (Zp.excludeBegin && (Lp += op), lp(), Zp.returnBegin || Zp.excludeBegin || (Lp = op)), qp(Zp, pp), Zp.returnBegin ? 0 : op.length
            }(zp);
            if ("illegal" === zp.type && !Tp) {
              const pp = new Error('Illegal lexeme "' + Dp + '" for mode "' + (yp.scope || "<unnamed>") + '"');
              throw pp.mode = yp, pp
            }
            if ("end" === zp.type) {
              const pp = Up(zp);
              if (pp !== Io) return pp
            }
            if ("illegal" === zp.type && "" === Dp) return Lp += "\n", 1;
            if (np > 1e5 && np > 3 * zp.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Lp += Dp, Dp.length
          }
          const Sp = Rp(pp);
          if (!Sp) throw Np(Dp.replace("{}", pp)), new Error('Unknown language: "' + pp + '"');
          const Fp = zo(Sp);
          let Ap = "",
            yp = zp || Fp;
          const sp = {},
            Jp = new Ip.__emitter(Ip);
          ! function() {
            const pp = [];
            for (let op = yp; op !== Sp; op = op.parent) op.scope && pp.unshift(op.scope);
            pp.forEach((pp => Jp.openNode(pp)))
          }();
          let Lp = "",
            kp = 0,
            Mp = 0,
            np = 0,
            Xp = !1;
          try {
            if (Sp.__emitTokens) Sp.__emitTokens(op, Jp);
            else {
              for (yp.matcher.considerAll();;) {
                np++, Xp ? Xp = !1 : yp.matcher.considerAll(), yp.matcher.lastIndex = Mp;
                const pp = yp.matcher.exec(op);
                if (!pp) break;
                const gp = vp(op.substring(Mp, pp.index), pp);
                Mp = pp.index + gp
              }
              vp(op.substring(Mp))
            }
            return Jp.finalize(), Ap = Jp.toHTML(), {
              language: pp,
              value: Ap,
              relevance: kp,
              illegal: !1,
              _emitter: Jp,
              _top: yp
            }
          } catch (mp) {
            if (mp.message && mp.message.includes("Illegal")) return {
              language: pp,
              value: ao(op),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: mp.message,
                index: Mp,
                context: op.slice(Mp - 100, Mp + 100),
                mode: mp.mode,
                resultSoFar: Ap
              },
              _emitter: Jp
            };
            if (Op) return {
              language: pp,
              value: ao(op),
              illegal: !1,
              relevance: 0,
              errorRaised: mp,
              _emitter: Jp,
              _top: yp
            };
            throw mp
          }
        }

        function dp(pp, op) {
          op = op || Ip.languages || Object.keys(Zp);
          const gp = function(pp) {
              const op = {
                value: ao(pp),
                illegal: !1,
                relevance: 0,
                _top: ap,
                _emitter: new Ip.__emitter(Ip)
              };
              return op._emitter.addText(pp), op
            }(pp),
            Tp = op.filter(Rp).filter(Ap).map((op => rp(op, pp, !1)));
          Tp.unshift(gp);
          const zp = Tp.sort(((pp, op) => {
              if (pp.relevance !== op.relevance) return op.relevance - pp.relevance;
              if (pp.language && op.language) {
                if (Rp(pp.language).supersetOf === op.language) return 1;
                if (Rp(op.language).supersetOf === pp.language) return -1
              }
              return 0
            })),
            [Op, Dp] = zp,
            Bp = Op;
          return Bp.secondBest = Dp, Bp
        }

        function Vp(pp) {
          let op = null;
          const gp = function(pp) {
            let op = pp.className + " ";
            op += pp.parentNode ? pp.parentNode.className : "";
            const gp = Ip.languageDetectRe.exec(op);
            if (gp) {
              const op = Rp(gp[1]);
              return op || (po(Dp.replace("{}", gp[1])), po("Falling back to no-highlight mode for this block.", pp)), op ? gp[1] : "no-highlight"
            }
            return op.split(/\s+/).find((pp => ip(pp) || Rp(pp)))
          }(pp);
          if (ip(gp)) return;
          if (yp("before:highlightElement", {
              el: pp,
              language: gp
            }), pp.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", pp);
          if (pp.children.length > 0 && (Ip.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(pp)), Ip.throwUnescapedHTML)) {
            throw new Do("One of your code blocks includes unescaped HTML.", pp.innerHTML)
          }
          op = pp;
          const Zp = op.textContent,
            zp = gp ? Up(Zp, {
              language: gp,
              ignoreIllegals: !0
            }) : dp(Zp);
          pp.innerHTML = zp.value, pp.dataset.highlighted = "yes",
            function(pp, op, gp) {
              const Zp = op && Tp[op] || gp;
              pp.classList.add("hljs"), pp.classList.add(`language-${Zp}`)
            }(pp, gp, zp.language), pp.result = {
              language: zp.language,
              re: zp.relevance,
              relevance: zp.relevance
            }, zp.secondBest && (pp.secondBest = {
              language: zp.secondBest.language,
              relevance: zp.secondBest.relevance
            }), yp("after:highlightElement", {
              el: pp,
              result: zp,
              text: Zp
            })
        }
        let vp = !1;

        function Sp() {
          if ("loading" === document.readyState) return vp || window.addEventListener("DOMContentLoaded", (function() {
            Sp()
          }), !1), void(vp = !0);
          document.querySelectorAll(Ip.cssSelector).forEach(Vp)
        }

        function Rp(pp) {
          return pp = (pp || "").toLowerCase(), Zp[pp] || Zp[Tp[pp]]
        }

        function Fp(pp, op) {
          let {
            languageName: gp
          } = op;
          "string" === typeof pp && (pp = [pp]), pp.forEach((pp => {
            Tp[pp.toLowerCase()] = gp
          }))
        }

        function Ap(pp) {
          const op = Rp(pp);
          return op && !op.disableAutodetect
        }

        function yp(pp, op) {
          const gp = pp;
          zp.forEach((function(pp) {
            pp[gp] && pp[gp](op)
          }))
        }
        Object.assign(pp, {
          highlight: Up,
          highlightAuto: dp,
          highlightAll: Sp,
          highlightElement: Vp,
          highlightBlock: function(pp) {
            return oo("10.7.0", "highlightBlock will be removed entirely in v12.0"), oo("10.7.0", "Please use highlightElement now."), Vp(pp)
          },
          configure: function(pp) {
            Ip = Bo(Ip, pp)
          },
          initHighlighting: () => {
            Sp(), oo("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Sp(), oo("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(op, gp) {
            let Tp = null;
            try {
              Tp = gp(pp)
            } catch (zp) {
              if (Np("Language definition for '{}' could not be registered.".replace("{}", op)), !Op) throw zp;
              Np(zp), Tp = ap
            }
            Tp.name || (Tp.name = op), Zp[op] = Tp, Tp.rawDefinition = gp.bind(null, pp), Tp.aliases && Fp(Tp.aliases, {
              languageName: op
            })
          },
          unregisterLanguage: function(pp) {
            delete Zp[pp];
            for (const op of Object.keys(Tp)) Tp[op] === pp && delete Tp[op]
          },
          listLanguages: function() {
            return Object.keys(Zp)
          },
          getLanguage: Rp,
          registerAliases: Fp,
          autoDetection: Ap,
          inherit: Bo,
          addPlugin: function(pp) {
            ! function(pp) {
              pp["before:highlightBlock"] && !pp["before:highlightElement"] && (pp["before:highlightElement"] = op => {
                pp["before:highlightBlock"](Object.assign({
                  block: op.el
                }, op))
              }), pp["after:highlightBlock"] && !pp["after:highlightElement"] && (pp["after:highlightElement"] = op => {
                pp["after:highlightBlock"](Object.assign({
                  block: op.el
                }, op))
              })
            }(pp), zp.push(pp)
          },
          removePlugin: function(pp) {
            const op = zp.indexOf(pp); - 1 !== op && zp.splice(op, 1)
          }
        }), pp.debugMode = function() {
          Op = !1
        }, pp.safeMode = function() {
          Op = !0
        }, pp.versionString = "11.11.1", pp.regex = {
          concat: qp,
          lookahead: lp,
          either: Cp,
          optional: jp,
          anyNumberOfTimes: bp
        };
        for (const gp in wp) "object" === typeof wp[gp] && op(wp[gp]);
        return Object.assign(pp, wp), pp
      },
      jo = bo({});
    jo.newInstance = () => bo({}), pp.exports = jo, jo.HighlightJS = jo, jo.default = jo
  },
  7337: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = gp(7346)
  },
  7354: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp
    });
    const Zp = "[A-Za-z$_][0-9A-Za-z$_]*",
      Tp = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      zp = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Op = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Dp = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ap = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Bp = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ip = [].concat(ap, Op, Dp);

    function lp(pp) {
      const op = pp.regex,
        gp = Zp,
        lp = "<>",
        bp = "</>",
        jp = {
          vl: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (pp, op) => {
            const gp = pp[0].length + pp.index,
              Zp = pp.input[gp];
            if ("<" === Zp || "," === Zp) return void op.ignoreMatch();
            let Tp;
            ">" === Zp && (((pp, op) => {
              let {
                after: gp
              } = op;
              const Zp = "</" + pp[0].slice(1);
              return -1 !== pp.input.indexOf(Zp, gp)
            })(pp, {
              after: gp
            }) || op.ignoreMatch());
            const zp = pp.input.substring(gp);
            ((Tp = zp.match(/^\s*=/)) || (Tp = zp.match(/^\s+extends\s+/)) && 0 === Tp.index) && op.ignoreMatch()
          }
        },
        qp = {
          $pattern: Zp,
          keyword: Tp,
          literal: zp,
          built_in: Ip,
          "variable.language": Bp
        },
        Cp = "[0-9](_?[0-9])*",
        ip = `\\.(${Cp})`,
        Up = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        rp = {
          className: "number",
          variants: [{
            vl: `(\\b(${Up})((${ip})|\\.)?|(${ip}))[eE][+-]?(${Cp})\\b`
          }, {
            vl: `\\b(${Up})\\b((${ip})\\b|\\.)?|(${ip})\\b`
          }, {
            vl: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vl: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vl: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vl: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vl: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        dp = {
          className: "subst",
          vl: "\\$\\{",
          end: "\\}",
          keywords: qp,
          contains: []
        },
        Vp = {
          vl: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "xml"
          }
        },
        vp = {
          vl: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "css"
          }
        },
        Sp = {
          vl: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "graphql"
          }
        },
        Rp = {
          className: "string",
          vl: "`",
          end: "`",
          contains: [pp.BACKSLASH_ESCAPE, dp]
        },
        Fp = {
          className: "comment",
          variants: [pp.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vl: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vl: "@[A-Za-z]+"
              }, {
                className: "type",
                vl: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vl: gp + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vl: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), pp.C_BLOCK_COMMENT_MODE, pp.C_LINE_COMMENT_MODE]
        },
        Ap = [pp.APOS_STRING_MODE, pp.QUOTE_STRING_MODE, Vp, vp, Sp, Rp, {
          match: /\$\d+/
        }, rp];
      dp.contains = Ap.concat({
        vl: /\{/,
        end: /\}/,
        keywords: qp,
        contains: ["self"].concat(Ap)
      });
      const yp = [].concat(Fp, dp.contains),
        sp = yp.concat([{
          vl: /(\s*)\(/,
          end: /\)/,
          keywords: qp,
          contains: ["self"].concat(yp)
        }]),
        Jp = {
          className: "params",
          vl: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: qp,
          contains: sp
        },
        Lp = {
          variants: [{
            match: [/class/, /\s+/, gp, /\s+/, /extends/, /\s+/, op.concat(gp, "(", op.concat(/\./, gp), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, gp],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        kp = {
          relevance: 0,
          match: op.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Op, ...Dp]
          }
        },
        Mp = {
          variants: [{
            match: [/function/, /\s+/, gp, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Jp],
          illegal: /%/
        };
      const np = {
        match: op.concat(/\b/, (Xp = [...ap, "super", "import"].map((pp => `${pp}\\s*\\(`)), op.concat("(?!", Xp.join("|"), ")")), gp, op.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Xp;
      const mp = {
          vl: op.concat(/\./, op.lookahead(op.concat(gp, /(?![0-9A-Za-z$_(])/))),
          end: gp,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Wp = {
          match: [/get|set/, /\s+/, gp, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vl: /\(\)/
          }, Jp]
        },
        cp = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + pp.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Gp = {
          match: [/const|var|let/, /\s+/, gp, /\s*/, /=\s*/, /(async\s*)?/, op.lookahead(cp)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Jp]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: qp,
        exports: {
          PARAMS_CONTAINS: sp,
          CLASS_REFERENCE: kp
        },
        illegal: /#(?![$_A-z])/,
        contains: [pp.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vl: /^\s*['"]use (strict|asm)['"]/
        }, pp.APOS_STRING_MODE, pp.QUOTE_STRING_MODE, Vp, vp, Sp, Rp, Fp, {
          match: /\$\d+/
        }, rp, kp, {
          scope: "attr",
          match: gp + op.lookahead(":"),
          relevance: 0
        }, Gp, {
          vl: "(" + pp.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Fp, pp.REGEXP_MODE, {
            className: "function",
            vl: cp,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vl: pp.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vl: /\(\s*\)/,
                skip: !0
              }, {
                vl: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: qp,
                contains: sp
              }]
            }]
          }, {
            vl: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vl: lp,
              end: bp
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vl: jp.vl,
              "on:begin": jp.isTrulyOpeningTag,
              end: jp.end
            }],
            subLanguage: "xml",
            contains: [{
              vl: jp.vl,
              end: jp.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Mp, {
          beginKeywords: "while if switch catch for"
        }, {
          vl: "\\b(?!function)" + pp.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Jp, pp.inherit(pp.TITLE_MODE, {
            vl: gp,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, mp, {
          match: "\\$" + gp,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Jp]
        }, np, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Lp, Wp, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7360: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp
    });
    const Zp = "[A-Za-z$_][0-9A-Za-z$_]*",
      Tp = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      zp = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Op = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Dp = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      ap = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Bp = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ip = [].concat(ap, Op, Dp);

    function lp(pp) {
      const op = pp.regex,
        gp = Zp,
        lp = "<>",
        bp = "</>",
        jp = {
          vl: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (pp, op) => {
            const gp = pp[0].length + pp.index,
              Zp = pp.input[gp];
            if ("<" === Zp || "," === Zp) return void op.ignoreMatch();
            let Tp;
            ">" === Zp && (((pp, op) => {
              let {
                after: gp
              } = op;
              const Zp = "</" + pp[0].slice(1);
              return -1 !== pp.input.indexOf(Zp, gp)
            })(pp, {
              after: gp
            }) || op.ignoreMatch());
            const zp = pp.input.substring(gp);
            ((Tp = zp.match(/^\s*=/)) || (Tp = zp.match(/^\s+extends\s+/)) && 0 === Tp.index) && op.ignoreMatch()
          }
        },
        qp = {
          $pattern: Zp,
          keyword: Tp,
          literal: zp,
          built_in: Ip,
          "variable.language": Bp
        },
        Cp = "[0-9](_?[0-9])*",
        ip = `\\.(${Cp})`,
        Up = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        rp = {
          className: "number",
          variants: [{
            vl: `(\\b(${Up})((${ip})|\\.)?|(${ip}))[eE][+-]?(${Cp})\\b`
          }, {
            vl: `\\b(${Up})\\b((${ip})\\b|\\.)?|(${ip})\\b`
          }, {
            vl: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vl: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vl: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vl: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vl: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        dp = {
          className: "subst",
          vl: "\\$\\{",
          end: "\\}",
          keywords: qp,
          contains: []
        },
        Vp = {
          vl: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "xml"
          }
        },
        vp = {
          vl: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "css"
          }
        },
        Sp = {
          vl: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [pp.BACKSLASH_ESCAPE, dp],
            subLanguage: "graphql"
          }
        },
        Rp = {
          className: "string",
          vl: "`",
          end: "`",
          contains: [pp.BACKSLASH_ESCAPE, dp]
        },
        Fp = {
          className: "comment",
          variants: [pp.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vl: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vl: "@[A-Za-z]+"
              }, {
                className: "type",
                vl: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vl: gp + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vl: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), pp.C_BLOCK_COMMENT_MODE, pp.C_LINE_COMMENT_MODE]
        },
        Ap = [pp.APOS_STRING_MODE, pp.QUOTE_STRING_MODE, Vp, vp, Sp, Rp, {
          match: /\$\d+/
        }, rp];
      dp.contains = Ap.concat({
        vl: /\{/,
        end: /\}/,
        keywords: qp,
        contains: ["self"].concat(Ap)
      });
      const yp = [].concat(Fp, dp.contains),
        sp = yp.concat([{
          vl: /(\s*)\(/,
          end: /\)/,
          keywords: qp,
          contains: ["self"].concat(yp)
        }]),
        Jp = {
          className: "params",
          vl: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: qp,
          contains: sp
        },
        Lp = {
          variants: [{
            match: [/class/, /\s+/, gp, /\s+/, /extends/, /\s+/, op.concat(gp, "(", op.concat(/\./, gp), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, gp],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        kp = {
          relevance: 0,
          match: op.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Op, ...Dp]
          }
        },
        Mp = {
          variants: [{
            match: [/function/, /\s+/, gp, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Jp],
          illegal: /%/
        };
      const np = {
        match: op.concat(/\b/, (Xp = [...ap, "super", "import"].map((pp => `${pp}\\s*\\(`)), op.concat("(?!", Xp.join("|"), ")")), gp, op.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Xp;
      const mp = {
          vl: op.concat(/\./, op.lookahead(op.concat(gp, /(?![0-9A-Za-z$_(])/))),
          end: gp,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Wp = {
          match: [/get|set/, /\s+/, gp, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vl: /\(\)/
          }, Jp]
        },
        cp = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + pp.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Gp = {
          match: [/const|var|let/, /\s+/, gp, /\s*/, /=\s*/, /(async\s*)?/, op.lookahead(cp)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Jp]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: qp,
        exports: {
          PARAMS_CONTAINS: sp,
          CLASS_REFERENCE: kp
        },
        illegal: /#(?![$_A-z])/,
        contains: [pp.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          vl: /^\s*['"]use (strict|asm)['"]/
        }, pp.APOS_STRING_MODE, pp.QUOTE_STRING_MODE, Vp, vp, Sp, Rp, Fp, {
          match: /\$\d+/
        }, rp, kp, {
          scope: "attr",
          match: gp + op.lookahead(":"),
          relevance: 0
        }, Gp, {
          vl: "(" + pp.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Fp, pp.REGEXP_MODE, {
            className: "function",
            vl: cp,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vl: pp.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vl: /\(\s*\)/,
                skip: !0
              }, {
                vl: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: qp,
                contains: sp
              }]
            }]
          }, {
            vl: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vl: lp,
              end: bp
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vl: jp.vl,
              "on:begin": jp.isTrulyOpeningTag,
              end: jp.end
            }],
            subLanguage: "xml",
            contains: [{
              vl: jp.vl,
              end: jp.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Mp, {
          beginKeywords: "while if switch catch for"
        }, {
          vl: "\\b(?!function)" + pp.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Jp, pp.inherit(pp.TITLE_MODE, {
            vl: gp,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, mp, {
          match: "\\$" + gp,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Jp]
        }, np, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Lp, Wp, {
          match: /\$[(.]/
        }]
      }
    }

    function bp(pp) {
      const op = pp.regex,
        gp = lp(pp),
        Op = Zp,
        Dp = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        ap = {
          vl: [/namespace/, /\s+/, pp.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        bp = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Dp
          },
          contains: [gp.exports.CLASS_REFERENCE]
        },
        jp = {
          $pattern: Zp,
          keyword: Tp.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: zp,
          built_in: Ip.concat(Dp),
          "variable.language": Bp
        },
        qp = {
          className: "meta",
          vl: "@" + Op
        },
        Cp = (pp, op, gp) => {
          const Zp = pp.contains.findIndex((pp => pp.label === op));
          if (-1 === Zp) throw new Error("can not find mode to replace");
          pp.contains.splice(Zp, 1, gp)
        };
      Object.assign(gp.keywords, jp), gp.exports.PARAMS_CONTAINS.push(qp);
      const ip = gp.contains.find((pp => "attr" === pp.scope)),
        Up = Object.assign({}, ip, {
          match: op.concat(Op, op.lookahead(/\s*\?:/))
        });
      gp.exports.PARAMS_CONTAINS.push([gp.exports.CLASS_REFERENCE, ip, Up]), gp.contains = gp.contains.concat([qp, ap, bp, Up]), Cp(gp, "shebang", pp.SHEBANG()), Cp(gp, "use_strict", {
        className: "meta",
        relevance: 10,
        vl: /^\s*['"]use strict['"]/
      });
      return gp.contains.find((pp => "func.def" === pp.label)).relevance = 0, Object.assign(gp, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), gp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);