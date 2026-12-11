export const id = 110;
export const ids = [110];
export const modules = {
  7085: xx => {
    function Ex(xx) {
      return xx instanceof Map ? xx.clear = xx.delete = xx.set = function() {
        throw new Error("map is read-only")
      } : xx instanceof Set && (xx.add = xx.clear = xx.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(xx), Object.getOwnPropertyNames(xx).forEach((Hx => {
        const Kx = xx[Hx],
          rx = typeof Kx;
        "object" !== rx && "function" !== rx || Object.isFrozen(Kx) || Ex(Kx)
      })), xx
    }
    class Hx {
      constructor(xx) {
        void 0 === xx.data && (xx.data = {}), this.data = xx.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Kx(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function rx(xx) {
      const Ex = Object.create(null);
      for (const vx in xx) Ex[vx] = xx[vx];
      for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
      return Kx.forEach((function(xx) {
        for (const Hx in xx) Ex[Hx] = xx[Hx]
      })), Ex
    }
    const vx = xx => !!xx.scope;
    class Bx {
      constructor(xx, Ex) {
        this.buffer = "", this.classPrefix = Ex.classPrefix, xx.walk(this)
      }
      addText(xx) {
        this.buffer += Kx(xx)
      }
      openNode(xx) {
        if (!vx(xx)) return;
        const Ex = ((xx, Ex) => {
          let {
            prefix: Hx
          } = Ex;
          if (xx.startsWith("language:")) return xx.replace("language:", "language-");
          if (xx.includes(".")) {
            const Ex = xx.split(".");
            return [`${Hx}${Ex.shift()}`, ...Ex.map(((xx, Ex) => `${xx}${"_".repeat(Ex+1)}`))].join(" ")
          }
          return `${Hx}${xx}`
        })(xx.scope, {
          prefix: this.classPrefix
        });
        this.span(Ex)
      }
      closeNode(xx) {
        vx(xx) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(xx) {
        this.buffer += `<span class="${xx}">`
      }
    }
    const ox = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ex = {
        children: []
      };
      return Object.assign(Ex, xx), Ex
    };
    class fx {
      constructor() {
        this.lG = ox(), this.stack = [this.lG]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.lG
      }
      add(xx) {
        this.top.children.push(xx)
      }
      openNode(xx) {
        const Ex = ox({
          scope: xx
        });
        this.add(Ex), this.stack.push(Ex)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.lG, null, 4)
      }
      walk(xx) {
        return this.constructor._walk(xx, this.lG)
      }
      static _walk(xx, Ex) {
        return "string" === typeof Ex ? xx.addText(Ex) : Ex.children && (xx.openNode(Ex), Ex.children.forEach((Ex => this._walk(xx, Ex))), xx.closeNode(Ex)), xx
      }
      static _collapse(xx) {
        "string" !== typeof xx && xx.children && (xx.children.every((xx => "string" === typeof xx)) ? xx.children = [xx.children.join("")] : xx.children.forEach((xx => {
          fx._collapse(xx)
        })))
      }
    }
    class cx extends fx {
      constructor(xx) {
        super(), this.options = xx
      }
      addText(xx) {
        "" !== xx && this.add(xx)
      }
      startScope(xx) {
        this.openNode(xx)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(xx, Ex) {
        const Hx = xx.root;
        Ex && (Hx.scope = `language:${Ex}`), this.add(Hx)
      }
      toHTML() {
        return new Bx(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Tx(xx) {
      return xx ? "string" === typeof xx ? xx : xx.source : null
    }

    function px(xx) {
      return Zx("(?=", xx, ")")
    }

    function hx(xx) {
      return Zx("(?:", xx, ")*")
    }

    function Px(xx) {
      return Zx("(?:", xx, ")?")
    }

    function Zx() {
      for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
      return Ex.map((xx => Tx(xx))).join("")
    }

    function jx() {
      for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
      const Kx = function(xx) {
        const Ex = xx[xx.length - 1];
        return "object" === typeof Ex && Ex.constructor === Object ? (xx.splice(xx.length - 1, 1), Ex) : {}
      }(Ex);
      return "(" + (Kx.capture ? "" : "?:") + Ex.map((xx => Tx(xx))).join("|") + ")"
    }

    function Yx(xx) {
      return new RegExp(xx.toString() + "|").exec("").length - 1
    }
    const Sx = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function dx(xx, Ex) {
      let {
        joinWith: Hx
      } = Ex, Kx = 0;
      return xx.map((xx => {
        Kx += 1;
        const Ex = Kx;
        let Hx = Tx(xx),
          rx = "";
        for (; Hx.length > 0;) {
          const xx = Sx.exec(Hx);
          if (!xx) {
            rx += Hx;
            break
          }
          rx += Hx.substring(0, xx.index), Hx = Hx.substring(xx.index + xx[0].length), "\\" === xx[0][0] && xx[1] ? rx += "\\" + String(Number(xx[1]) + Ex) : (rx += xx[0], "(" === xx[0] && Kx++)
        }
        return rx
      })).map((xx => `(${xx})`)).join(Hx)
    }
    const Gx = "[a-zA-Z]\\w*",
      ux = "[a-zA-Z_]\\w*",
      ax = "\\b\\d+(\\.\\d+)?",
      Rx = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      tx = "\\b(0b[01]+)",
      Ax = {
        Up: "\\\\[\\s\\S]",
        relevance: 0
      },
      bx = {
        scope: "string",
        Up: "'",
        end: "'",
        illegal: "\\n",
        contains: [Ax]
      },
      Qx = {
        scope: "string",
        Up: '"',
        end: '"',
        illegal: "\\n",
        contains: [Ax]
      },
      nx = function(xx, Ex) {
        const Hx = rx({
          scope: "comment",
          Up: xx,
          end: Ex,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Hx.contains.push({
          scope: "doctag",
          Up: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Kx = jx("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Hx.contains.push({
          Up: Zx(/[ ]+/, "(", Kx, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Hx
      },
      wx = nx("//", "$"),
      Dx = nx("/\\*", "\\*/"),
      Fx = nx("#", "$"),
      Xx = {
        scope: "number",
        Up: ax,
        relevance: 0
      },
      qx = {
        scope: "number",
        Up: Rx,
        relevance: 0
      },
      gx = {
        scope: "number",
        Up: tx,
        relevance: 0
      },
      Vx = {
        scope: "regexp",
        Up: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Ax, {
          Up: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Ax]
        }]
      },
      Ix = {
        scope: "title",
        Up: Gx,
        relevance: 0
      },
      lx = {
        scope: "title",
        Up: ux,
        relevance: 0
      },
      yx = {
        Up: "\\.\\s*" + ux,
        relevance: 0
      };
    var Ux = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: bx,
      BACKSLASH_ESCAPE: Ax,
      BINARY_NUMBER_MODE: gx,
      BINARY_NUMBER_RE: tx,
      COMMENT: nx,
      C_BLOCK_COMMENT_MODE: Dx,
      C_LINE_COMMENT_MODE: wx,
      C_NUMBER_MODE: qx,
      C_NUMBER_RE: Rx,
      END_SAME_AS_BEGIN: function(xx) {
        return Object.assign(xx, {
          "on:begin": (xx, Ex) => {
            Ex.data._beginMatch = xx[1]
          },
          "on:end": (xx, Ex) => {
            Ex.data._beginMatch !== xx[1] && Ex.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Fx,
      IDENT_RE: Gx,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: yx,
      NUMBER_MODE: Xx,
      NUMBER_RE: ax,
      PHRASAL_WORDS_MODE: {
        Up: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Qx,
      REGEXP_MODE: Vx,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Ex = /^#![ ]*\//;
        return xx.binary && (xx.Up = Zx(Ex, /.*\b/, xx.binary, /\b.*/)), rx({
          scope: "meta",
          Up: Ex,
          end: /$/,
          relevance: 0,
          "on:begin": (xx, Ex) => {
            0 !== xx.index && Ex.ignoreMatch()
          }
        }, xx)
      },
      TITLE_MODE: Ix,
      UNDERSCORE_IDENT_RE: ux,
      UNDERSCORE_TITLE_MODE: lx
    });

    function kx(xx, Ex) {
      "." === xx.input[xx.index - 1] && Ex.ignoreMatch()
    }

    function Mx(xx, Ex) {
      void 0 !== xx.className && (xx.scope = xx.className, delete xx.className)
    }

    function Jx(xx, Ex) {
      Ex && xx.beginKeywords && (xx.Up = "\\b(" + xx.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", xx.__beforeBegin = kx, xx.keywords = xx.keywords || xx.beginKeywords, delete xx.beginKeywords, void 0 === xx.relevance && (xx.relevance = 0))
    }

    function ex(xx, Ex) {
      Array.isArray(xx.illegal) && (xx.illegal = jx(...xx.illegal))
    }

    function mx(xx, Ex) {
      if (xx.match) {
        if (xx.Up || xx.end) throw new Error("begin & end are not supported with match");
        xx.Up = xx.match, delete xx.match
      }
    }

    function Lx(xx, Ex) {
      void 0 === xx.relevance && (xx.relevance = 1)
    }
    const Ox = (xx, Ex) => {
        if (!xx.beforeMatch) return;
        if (xx.starts) throw new Error("beforeMatch cannot be used with starts");
        const Hx = Object.assign({}, xx);
        Object.keys(xx).forEach((Ex => {
          delete xx[Ex]
        })), xx.keywords = Hx.keywords, xx.Up = Zx(Hx.beforeMatch, px(Hx.Up)), xx.starts = {
          relevance: 0,
          contains: [Object.assign(Hx, {
            endsParent: !0
          })]
        }, xx.relevance = 0, delete Hx.beforeMatch
      },
      Wx = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ix(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Kx = Object.create(null);
      return "string" === typeof xx ? rx(Hx, xx.split(" ")) : Array.isArray(xx) ? rx(Hx, xx) : Object.keys(xx).forEach((function(Hx) {
        Object.assign(Kx, ix(xx[Hx], Ex, Hx))
      })), Kx;

      function rx(xx, Hx) {
        Ex && (Hx = Hx.map((xx => xx.toLowerCase()))), Hx.forEach((function(Ex) {
          const Hx = Ex.split("|");
          Kx[Hx[0]] = [xx, zx(Hx[0], Hx[1])]
        }))
      }
    }

    function zx(xx, Ex) {
      return Ex ? Number(Ex) : function(xx) {
        return Wx.includes(xx.toLowerCase())
      }(xx) ? 0 : 1
    }
    const Nx = {},
      Cx = xx => {
        console.error(xx)
      },
      sx = function(xx) {
        for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
        console.log(`WARN: ${xx}`, ...Hx)
      },
      xE = (xx, Ex) => {
        Nx[`${xx}/${Ex}`] || (console.log(`Deprecated as of ${xx}. ${Ex}`), Nx[`${xx}/${Ex}`] = !0)
      },
      EE = new Error;

    function HE(xx, Ex, Hx) {
      let {
        key: Kx
      } = Hx, rx = 0;
      const vx = xx[Kx],
        Bx = {},
        ox = {};
      for (let fx = 1; fx <= Ex.length; fx++) ox[fx + rx] = vx[fx], Bx[fx + rx] = !0, rx += Yx(Ex[fx - 1]);
      xx[Kx] = ox, xx[Kx]._emit = Bx, xx[Kx]._multi = !0
    }

    function KE(xx) {
      ! function(xx) {
        xx.scope && "object" === typeof xx.scope && null !== xx.scope && (xx.beginScope = xx.scope, delete xx.scope)
      }(xx), "string" === typeof xx.beginScope && (xx.beginScope = {
          _wrap: xx.beginScope
        }), "string" === typeof xx.endScope && (xx.endScope = {
          _wrap: xx.endScope
        }),
        function(xx) {
          if (Array.isArray(xx.Up)) {
            if (xx.skip || xx.excludeBegin || xx.returnBegin) throw Cx("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), EE;
            if ("object" !== typeof xx.beginScope || null === xx.beginScope) throw Cx("beginScope must be object"), EE;
            HE(xx, xx.Up, {
              key: "beginScope"
            }), xx.Up = dx(xx.Up, {
              joinWith: ""
            })
          }
        }(xx),
        function(xx) {
          if (Array.isArray(xx.end)) {
            if (xx.skip || xx.excludeEnd || xx.returnEnd) throw Cx("skip, excludeEnd, returnEnd not compatible with endScope: {}"), EE;
            if ("object" !== typeof xx.endScope || null === xx.endScope) throw Cx("endScope must be object"), EE;
            HE(xx, xx.end, {
              key: "endScope"
            }), xx.end = dx(xx.end, {
              joinWith: ""
            })
          }
        }(xx)
    }

    function rE(xx) {
      function Ex(Ex, Hx) {
        return new RegExp(Tx(Ex), "m" + (xx.case_insensitive ? "i" : "") + (xx.unicodeRegex ? "u" : "") + (Hx ? "g" : ""))
      }
      class Hx {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(xx, Ex) {
          Ex.position = this.position++, this.matchIndexes[this.matchAt] = Ex, this.regexes.push([Ex, xx]), this.matchAt += Yx(xx) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const xx = this.regexes.map((xx => xx[1]));
          this.matcherRe = Ex(dx(xx, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(xx) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Ex = this.matcherRe.exec(xx);
          if (!Ex) return null;
          const Hx = Ex.findIndex(((xx, Ex) => Ex > 0 && void 0 !== xx)),
            Kx = this.matchIndexes[Hx];
          return Ex.splice(0, Hx), Object.assign(Ex, Kx)
        }
      }
      class Kx {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(xx) {
          if (this.multiRegexes[xx]) return this.multiRegexes[xx];
          const Ex = new Hx;
          return this.rules.slice(xx).forEach((xx => {
            let [Hx, Kx] = xx;
            return Ex.addRule(Hx, Kx)
          })), Ex.compile(), this.multiRegexes[xx] = Ex, Ex
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(xx, Ex) {
          this.rules.push([xx, Ex]), "Up" === Ex.type && this.count++
        }
        exec(xx) {
          const Ex = this.getMatcher(this.regexIndex);
          Ex.lastIndex = this.lastIndex;
          let Hx = Ex.exec(xx);
          if (this.resumingScanAtSamePosition())
            if (Hx && Hx.index === this.lastIndex);
            else {
              const Ex = this.getMatcher(0);
              Ex.lastIndex = this.lastIndex + 1, Hx = Ex.exec(xx)
            } return Hx && (this.regexIndex += Hx.position + 1, this.regexIndex === this.count && this.considerAll()), Hx
        }
      }
      if (xx.compilerExtensions || (xx.compilerExtensions = []), xx.contains && xx.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return xx.classNameAliases = rx(xx.classNameAliases || {}),
        function Hx(vx, Bx) {
          const ox = vx;
          if (vx.isCompiled) return ox;
          [Mx, mx, KE, Ox].forEach((xx => xx(vx, Bx))), xx.compilerExtensions.forEach((xx => xx(vx, Bx))), vx.__beforeBegin = null, [Jx, ex, Lx].forEach((xx => xx(vx, Bx))), vx.isCompiled = !0;
          let fx = null;
          return "object" === typeof vx.keywords && vx.keywords.$pattern && (vx.keywords = Object.assign({}, vx.keywords), fx = vx.keywords.$pattern, delete vx.keywords.$pattern), fx = fx || /\w+/, vx.keywords && (vx.keywords = ix(vx.keywords, xx.case_insensitive)), ox.keywordPatternRe = Ex(fx, !0), Bx && (vx.Up || (vx.Up = /\B|\b/), ox.beginRe = Ex(ox.Up), vx.end || vx.endsWithParent || (vx.end = /\B|\b/), vx.end && (ox.endRe = Ex(ox.end)), ox.terminatorEnd = Tx(ox.end) || "", vx.endsWithParent && Bx.terminatorEnd && (ox.terminatorEnd += (vx.end ? "|" : "") + Bx.terminatorEnd)), vx.illegal && (ox.illegalRe = Ex(vx.illegal)), vx.contains || (vx.contains = []), vx.contains = [].concat(...vx.contains.map((function(xx) {
            return function(xx) {
              xx.variants && !xx.cachedVariants && (xx.cachedVariants = xx.variants.map((function(Ex) {
                return rx(xx, {
                  variants: null
                }, Ex)
              })));
              if (xx.cachedVariants) return xx.cachedVariants;
              if (vE(xx)) return rx(xx, {
                starts: xx.starts ? rx(xx.starts) : null
              });
              if (Object.isFrozen(xx)) return rx(xx);
              return xx
            }("self" === xx ? vx : xx)
          }))), vx.contains.forEach((function(xx) {
            Hx(xx, ox)
          })), vx.starts && Hx(vx.starts, Bx), ox.matcher = function(xx) {
            const Ex = new Kx;
            return xx.contains.forEach((xx => Ex.addRule(xx.Up, {
              rule: xx,
              type: "Up"
            }))), xx.terminatorEnd && Ex.addRule(xx.terminatorEnd, {
              type: "end"
            }), xx.illegal && Ex.addRule(xx.illegal, {
              type: "illegal"
            }), Ex
          }(ox), ox
        }(xx)
    }

    function vE(xx) {
      return !!xx && (xx.endsWithParent || vE(xx.starts))
    }
    class BE extends Error {
      constructor(xx, Ex) {
        super(xx), this.name = "HTMLInjectionError", this.html = Ex
      }
    }
    const oE = Kx,
      fE = rx,
      cE = Symbol("nomatch"),
      TE = function(xx) {
        const Kx = Object.create(null),
          rx = Object.create(null),
          vx = [];
        let Bx = !0;
        const ox = "Could not find the language '{}', did you forget to load/include a language module?",
          fx = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Tx = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: cx
        };

        function Yx(xx) {
          return Tx.noHighlightRe.test(xx)
        }

        function Sx(xx, Ex, Hx) {
          let Kx = "",
            rx = "";
          "object" === typeof Ex ? (Kx = xx, Hx = Ex.ignoreIllegals, rx = Ex.language) : (xE("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xE("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), rx = xx, Kx = Ex), void 0 === Hx && (Hx = !0);
          const vx = {
            code: Kx,
            language: rx
          };
          Qx("before:highlight", vx);
          const Bx = vx.result ? vx.result : dx(vx.language, vx.code, Hx);
          return Bx.code = vx.code, Qx("after:highlight", Bx), Bx
        }

        function dx(xx, Ex, rx, vx) {
          const fx = Object.create(null);

          function cx() {
            if (!Qx.keywords) return void wx.addText(Dx);
            let xx = 0;
            Qx.keywordPatternRe.lastIndex = 0;
            let Ex = Qx.keywordPatternRe.exec(Dx),
              Hx = "";
            for (; Ex;) {
              Hx += Dx.substring(xx, Ex.index);
              const rx = Rx.case_insensitive ? Ex[0].toLowerCase() : Ex[0],
                vx = (Kx = rx, Qx.keywords[Kx]);
              if (vx) {
                const [xx, Kx] = vx;
                if (wx.addText(Hx), Hx = "", fx[rx] = (fx[rx] || 0) + 1, fx[rx] <= 7 && (Fx += Kx), xx.startsWith("_")) Hx += Ex[0];
                else {
                  const Hx = Rx.classNameAliases[xx] || xx;
                  hx(Ex[0], Hx)
                }
              } else Hx += Ex[0];
              xx = Qx.keywordPatternRe.lastIndex, Ex = Qx.keywordPatternRe.exec(Dx)
            }
            var Kx;
            Hx += Dx.substring(xx), wx.addText(Hx)
          }

          function px() {
            null != Qx.subLanguage ? function() {
              if ("" === Dx) return;
              let xx = null;
              if ("string" === typeof Qx.subLanguage) {
                if (!Kx[Qx.subLanguage]) return void wx.addText(Dx);
                xx = dx(Qx.subLanguage, Dx, !0, nx[Qx.subLanguage]), nx[Qx.subLanguage] = xx._top
              } else xx = Gx(Dx, Qx.subLanguage.length ? Qx.subLanguage : null);
              Qx.relevance > 0 && (Fx += xx.relevance), wx.__addSublanguage(xx._emitter, xx.language)
            }() : cx(), Dx = ""
          }

          function hx(xx, Ex) {
            "" !== xx && (wx.startScope(Ex), wx.addText(xx), wx.endScope())
          }

          function Px(xx, Ex) {
            let Hx = 1;
            const Kx = Ex.length - 1;
            for (; Hx <= Kx;) {
              if (!xx._emit[Hx]) {
                Hx++;
                continue
              }
              const Kx = Rx.classNameAliases[xx[Hx]] || xx[Hx],
                rx = Ex[Hx];
              Kx ? hx(rx, Kx) : (Dx = rx, cx(), Dx = ""), Hx++
            }
          }

          function Zx(xx, Ex) {
            return xx.scope && "string" === typeof xx.scope && wx.openNode(Rx.classNameAliases[xx.scope] || xx.scope), xx.beginScope && (xx.beginScope._wrap ? (hx(Dx, Rx.classNameAliases[xx.beginScope._wrap] || xx.beginScope._wrap), Dx = "") : xx.beginScope._multi && (Px(xx.beginScope, Ex), Dx = "")), Qx = Object.create(xx, {
              parent: {
                value: Qx
              }
            }), Qx
          }

          function jx(xx, Ex, Kx) {
            let rx = function(xx, Ex) {
              const Hx = xx && xx.exec(Ex);
              return Hx && 0 === Hx.index
            }(xx.endRe, Kx);
            if (rx) {
              if (xx["on:end"]) {
                const Kx = new Hx(xx);
                xx["on:end"](Ex, Kx), Kx.isMatchIgnored && (rx = !1)
              }
              if (rx) {
                for (; xx.endsParent && xx.parent;) xx = xx.parent;
                return xx
              }
            }
            if (xx.endsWithParent) return jx(xx.parent, Ex, Kx)
          }

          function Yx(xx) {
            return 0 === Qx.matcher.regexIndex ? (Dx += xx[0], 1) : (gx = !0, 0)
          }

          function Sx(xx) {
            const Hx = xx[0],
              Kx = Ex.substring(xx.index),
              rx = jx(Qx, xx, Kx);
            if (!rx) return cE;
            const vx = Qx;
            Qx.endScope && Qx.endScope._wrap ? (px(), hx(Hx, Qx.endScope._wrap)) : Qx.endScope && Qx.endScope._multi ? (px(), Px(Qx.endScope, xx)) : vx.skip ? Dx += Hx : (vx.returnEnd || vx.excludeEnd || (Dx += Hx), px(), vx.excludeEnd && (Dx = Hx));
            do {
              Qx.scope && wx.closeNode(), Qx.skip || Qx.subLanguage || (Fx += Qx.relevance), Qx = Qx.parent
            } while (Qx !== rx.parent);
            return rx.starts && Zx(rx.starts, xx), vx.returnEnd ? 0 : Hx.length
          }
          let ux = {};

          function ax(Kx, vx) {
            const ox = vx && vx[0];
            if (Dx += Kx, null == ox) return px(), 0;
            if ("Up" === ux.type && "end" === vx.type && ux.index === vx.index && "" === ox) {
              if (Dx += Ex.slice(vx.index, vx.index + 1), !Bx) {
                const Ex = new Error(`0 width match regex (${xx})`);
                throw Ex.languageName = xx, Ex.badRule = ux.rule, Ex
              }
              return 1
            }
            if (ux = vx, "Up" === vx.type) return function(xx) {
              const Ex = xx[0],
                Kx = xx.rule,
                rx = new Hx(Kx),
                vx = [Kx.__beforeBegin, Kx["on:begin"]];
              for (const Hx of vx)
                if (Hx && (Hx(xx, rx), rx.isMatchIgnored)) return Yx(Ex);
              return Kx.skip ? Dx += Ex : (Kx.excludeBegin && (Dx += Ex), px(), Kx.returnBegin || Kx.excludeBegin || (Dx = Ex)), Zx(Kx, xx), Kx.returnBegin ? 0 : Ex.length
            }(vx);
            if ("illegal" === vx.type && !rx) {
              const xx = new Error('Illegal lexeme "' + ox + '" for mode "' + (Qx.scope || "<unnamed>") + '"');
              throw xx.mode = Qx, xx
            }
            if ("end" === vx.type) {
              const xx = Sx(vx);
              if (xx !== cE) return xx
            }
            if ("illegal" === vx.type && "" === ox) return Dx += "\n", 1;
            if (qx > 1e5 && qx > 3 * vx.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Dx += ox, ox.length
          }
          const Rx = tx(xx);
          if (!Rx) throw Cx(ox.replace("{}", xx)), new Error('Unknown language: "' + xx + '"');
          const Ax = rE(Rx);
          let bx = "",
            Qx = vx || Ax;
          const nx = {},
            wx = new Tx.__emitter(Tx);
          ! function() {
            const xx = [];
            for (let Ex = Qx; Ex !== Rx; Ex = Ex.parent) Ex.scope && xx.unshift(Ex.scope);
            xx.forEach((xx => wx.openNode(xx)))
          }();
          let Dx = "",
            Fx = 0,
            Xx = 0,
            qx = 0,
            gx = !1;
          try {
            if (Rx.__emitTokens) Rx.__emitTokens(Ex, wx);
            else {
              for (Qx.matcher.considerAll();;) {
                qx++, gx ? gx = !1 : Qx.matcher.considerAll(), Qx.matcher.lastIndex = Xx;
                const xx = Qx.matcher.exec(Ex);
                if (!xx) break;
                const Hx = ax(Ex.substring(Xx, xx.index), xx);
                Xx = xx.index + Hx
              }
              ax(Ex.substring(Xx))
            }
            return wx.finalize(), bx = wx.toHTML(), {
              language: xx,
              value: bx,
              relevance: Fx,
              illegal: !1,
              _emitter: wx,
              _top: Qx
            }
          } catch (Vx) {
            if (Vx.message && Vx.message.includes("Illegal")) return {
              language: xx,
              value: oE(Ex),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Vx.message,
                index: Xx,
                context: Ex.slice(Xx - 100, Xx + 100),
                mode: Vx.mode,
                resultSoFar: bx
              },
              _emitter: wx
            };
            if (Bx) return {
              language: xx,
              value: oE(Ex),
              illegal: !1,
              relevance: 0,
              errorRaised: Vx,
              _emitter: wx,
              _top: Qx
            };
            throw Vx
          }
        }

        function Gx(xx, Ex) {
          Ex = Ex || Tx.languages || Object.keys(Kx);
          const Hx = function(xx) {
              const Ex = {
                value: oE(xx),
                illegal: !1,
                relevance: 0,
                _top: fx,
                _emitter: new Tx.__emitter(Tx)
              };
              return Ex._emitter.addText(xx), Ex
            }(xx),
            rx = Ex.filter(tx).filter(bx).map((Ex => dx(Ex, xx, !1)));
          rx.unshift(Hx);
          const vx = rx.sort(((xx, Ex) => {
              if (xx.relevance !== Ex.relevance) return Ex.relevance - xx.relevance;
              if (xx.language && Ex.language) {
                if (tx(xx.language).supersetOf === Ex.language) return 1;
                if (tx(Ex.language).supersetOf === xx.language) return -1
              }
              return 0
            })),
            [Bx, ox] = vx,
            cx = Bx;
          return cx.secondBest = ox, cx
        }

        function ux(xx) {
          let Ex = null;
          const Hx = function(xx) {
            let Ex = xx.className + " ";
            Ex += xx.parentNode ? xx.parentNode.className : "";
            const Hx = Tx.languageDetectRe.exec(Ex);
            if (Hx) {
              const Ex = tx(Hx[1]);
              return Ex || (sx(ox.replace("{}", Hx[1])), sx("Falling back to no-highlight mode for this block.", xx)), Ex ? Hx[1] : "no-highlight"
            }
            return Ex.split(/\s+/).find((xx => Yx(xx) || tx(xx)))
          }(xx);
          if (Yx(Hx)) return;
          if (Qx("before:highlightElement", {
              el: xx,
              language: Hx
            }), xx.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", xx);
          if (xx.children.length > 0 && (Tx.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(xx)), Tx.throwUnescapedHTML)) {
            throw new BE("One of your code blocks includes unescaped HTML.", xx.innerHTML)
          }
          Ex = xx;
          const Kx = Ex.textContent,
            vx = Hx ? Sx(Kx, {
              language: Hx,
              ignoreIllegals: !0
            }) : Gx(Kx);
          xx.innerHTML = vx.value, xx.dataset.highlighted = "yes",
            function(xx, Ex, Hx) {
              const Kx = Ex && rx[Ex] || Hx;
              xx.classList.add("hljs"), xx.classList.add(`language-${Kx}`)
            }(xx, Hx, vx.language), xx.result = {
              language: vx.language,
              re: vx.relevance,
              relevance: vx.relevance
            }, vx.secondBest && (xx.secondBest = {
              language: vx.secondBest.language,
              relevance: vx.secondBest.relevance
            }), Qx("after:highlightElement", {
              el: xx,
              result: vx,
              text: Kx
            })
        }
        let ax = !1;

        function Rx() {
          if ("loading" === document.readyState) return ax || window.addEventListener("DOMContentLoaded", (function() {
            Rx()
          }), !1), void(ax = !0);
          document.querySelectorAll(Tx.cssSelector).forEach(ux)
        }

        function tx(xx) {
          return xx = (xx || "").toLowerCase(), Kx[xx] || Kx[rx[xx]]
        }

        function Ax(xx, Ex) {
          let {
            languageName: Hx
          } = Ex;
          "string" === typeof xx && (xx = [xx]), xx.forEach((xx => {
            rx[xx.toLowerCase()] = Hx
          }))
        }

        function bx(xx) {
          const Ex = tx(xx);
          return Ex && !Ex.disableAutodetect
        }

        function Qx(xx, Ex) {
          const Hx = xx;
          vx.forEach((function(xx) {
            xx[Hx] && xx[Hx](Ex)
          }))
        }
        Object.assign(xx, {
          highlight: Sx,
          highlightAuto: Gx,
          highlightAll: Rx,
          highlightElement: ux,
          highlightBlock: function(xx) {
            return xE("10.7.0", "highlightBlock will be removed entirely in v12.0"), xE("10.7.0", "Please use highlightElement now."), ux(xx)
          },
          configure: function(xx) {
            Tx = fE(Tx, xx)
          },
          initHighlighting: () => {
            Rx(), xE("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Rx(), xE("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Ex, Hx) {
            let rx = null;
            try {
              rx = Hx(xx)
            } catch (vx) {
              if (Cx("Language definition for '{}' could not be registered.".replace("{}", Ex)), !Bx) throw vx;
              Cx(vx), rx = fx
            }
            rx.name || (rx.name = Ex), Kx[Ex] = rx, rx.rawDefinition = Hx.bind(null, xx), rx.aliases && Ax(rx.aliases, {
              languageName: Ex
            })
          },
          unregisterLanguage: function(xx) {
            delete Kx[xx];
            for (const Ex of Object.keys(rx)) rx[Ex] === xx && delete rx[Ex]
          },
          listLanguages: function() {
            return Object.keys(Kx)
          },
          getLanguage: tx,
          registerAliases: Ax,
          autoDetection: bx,
          inherit: fE,
          addPlugin: function(xx) {
            ! function(xx) {
              xx["before:highlightBlock"] && !xx["before:highlightElement"] && (xx["before:highlightElement"] = Ex => {
                xx["before:highlightBlock"](Object.assign({
                  block: Ex.el
                }, Ex))
              }), xx["after:highlightBlock"] && !xx["after:highlightElement"] && (xx["after:highlightElement"] = Ex => {
                xx["after:highlightBlock"](Object.assign({
                  block: Ex.el
                }, Ex))
              })
            }(xx), vx.push(xx)
          },
          removePlugin: function(xx) {
            const Ex = vx.indexOf(xx); - 1 !== Ex && vx.splice(Ex, 1)
          }
        }), xx.debugMode = function() {
          Bx = !1
        }, xx.safeMode = function() {
          Bx = !0
        }, xx.versionString = "11.11.1", xx.regex = {
          concat: Zx,
          lookahead: px,
          either: jx,
          optional: Px,
          anyNumberOfTimes: hx
        };
        for (const Hx in Ux) "object" === typeof Ux[Hx] && Ex(Ux[Hx]);
        return Object.assign(xx, Ux), xx
      },
      pE = TE({});
    pE.newInstance = () => TE({}), xx.exports = pE, pE.HighlightJS = pE, pE.default = pE
  },
  7080: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    const Kx = Hx(7085)
  },
  7092: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px
    });
    const Kx = "[A-Za-z$_][0-9A-Za-z$_]*",
      rx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Bx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ox = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      cx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Tx = [].concat(fx, Bx, ox);

    function px(xx) {
      const Ex = xx.regex,
        Hx = Kx,
        px = "<>",
        hx = "</>",
        Px = {
          Up: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, Ex) => {
            const Hx = xx[0].length + xx.index,
              Kx = xx.input[Hx];
            if ("<" === Kx || "," === Kx) return void Ex.ignoreMatch();
            let rx;
            ">" === Kx && (((xx, Ex) => {
              let {
                after: Hx
              } = Ex;
              const Kx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(Kx, Hx)
            })(xx, {
              after: Hx
            }) || Ex.ignoreMatch());
            const vx = xx.input.substring(Hx);
            ((rx = vx.match(/^\s*=/)) || (rx = vx.match(/^\s+extends\s+/)) && 0 === rx.index) && Ex.ignoreMatch()
          }
        },
        Zx = {
          $pattern: Kx,
          keyword: rx,
          literal: vx,
          built_in: Tx,
          "variable.language": cx
        },
        jx = "[0-9](_?[0-9])*",
        Yx = `\\.(${jx})`,
        Sx = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        dx = {
          className: "number",
          variants: [{
            Up: `(\\b(${Sx})((${Yx})|\\.)?|(${Yx}))[eE][+-]?(${jx})\\b`
          }, {
            Up: `\\b(${Sx})\\b((${Yx})\\b|\\.)?|(${Yx})\\b`
          }, {
            Up: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Up: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Up: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Up: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Up: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Gx = {
          className: "subst",
          Up: "\\$\\{",
          end: "\\}",
          keywords: Zx,
          contains: []
        },
        ux = {
          Up: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "xml"
          }
        },
        ax = {
          Up: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "css"
          }
        },
        Rx = {
          Up: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "graphql"
          }
        },
        tx = {
          className: "string",
          Up: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, Gx]
        },
        Ax = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Up: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Up: "@[A-Za-z]+"
              }, {
                className: "type",
                Up: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Up: Hx + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Up: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        bx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ux, ax, Rx, tx, {
          match: /\$\d+/
        }, dx];
      Gx.contains = bx.concat({
        Up: /\{/,
        end: /\}/,
        keywords: Zx,
        contains: ["self"].concat(bx)
      });
      const Qx = [].concat(Ax, Gx.contains),
        nx = Qx.concat([{
          Up: /(\s*)\(/,
          end: /\)/,
          keywords: Zx,
          contains: ["self"].concat(Qx)
        }]),
        wx = {
          className: "params",
          Up: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Zx,
          contains: nx
        },
        Dx = {
          variants: [{
            match: [/class/, /\s+/, Hx, /\s+/, /extends/, /\s+/, Ex.concat(Hx, "(", Ex.concat(/\./, Hx), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Hx],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Fx = {
          relevance: 0,
          match: Ex.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Bx, ...ox]
          }
        },
        Xx = {
          variants: [{
            match: [/function/, /\s+/, Hx, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [wx],
          illegal: /%/
        };
      const qx = {
        match: Ex.concat(/\b/, (gx = [...fx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Ex.concat("(?!", gx.join("|"), ")")), Hx, Ex.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var gx;
      const Vx = {
          Up: Ex.concat(/\./, Ex.lookahead(Ex.concat(Hx, /(?![0-9A-Za-z$_(])/))),
          end: Hx,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ix = {
          match: [/get|set/, /\s+/, Hx, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Up: /\(\)/
          }, wx]
        },
        lx = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        yx = {
          match: [/const|var|let/, /\s+/, Hx, /\s*/, /=\s*/, /(async\s*)?/, Ex.lookahead(lx)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [wx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Zx,
        exports: {
          PARAMS_CONTAINS: nx,
          CLASS_REFERENCE: Fx
        },
        illegal: /#(?![$_A-z])/,
        contains: [xx.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Up: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ux, ax, Rx, tx, Ax, {
          match: /\$\d+/
        }, dx, Fx, {
          scope: "attr",
          match: Hx + Ex.lookahead(":"),
          relevance: 0
        }, yx, {
          Up: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ax, xx.REGEXP_MODE, {
            className: "function",
            Up: lx,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Up: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Up: /\(\s*\)/,
                skip: !0
              }, {
                Up: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Zx,
                contains: nx
              }]
            }]
          }, {
            Up: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Up: px,
              end: hx
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Up: Px.Up,
              "on:begin": Px.isTrulyOpeningTag,
              end: Px.end
            }],
            subLanguage: "xml",
            contains: [{
              Up: Px.Up,
              end: Px.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Xx, {
          beginKeywords: "while if switch catch for"
        }, {
          Up: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [wx, xx.inherit(xx.TITLE_MODE, {
            Up: Hx,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Vx, {
          match: "\\$" + Hx,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [wx]
        }, qx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Dx, Ix, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7098: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx
    });
    const Kx = "[A-Za-z$_][0-9A-Za-z$_]*",
      rx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Bx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ox = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      cx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Tx = [].concat(fx, Bx, ox);

    function px(xx) {
      const Ex = xx.regex,
        Hx = Kx,
        px = "<>",
        hx = "</>",
        Px = {
          Up: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, Ex) => {
            const Hx = xx[0].length + xx.index,
              Kx = xx.input[Hx];
            if ("<" === Kx || "," === Kx) return void Ex.ignoreMatch();
            let rx;
            ">" === Kx && (((xx, Ex) => {
              let {
                after: Hx
              } = Ex;
              const Kx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(Kx, Hx)
            })(xx, {
              after: Hx
            }) || Ex.ignoreMatch());
            const vx = xx.input.substring(Hx);
            ((rx = vx.match(/^\s*=/)) || (rx = vx.match(/^\s+extends\s+/)) && 0 === rx.index) && Ex.ignoreMatch()
          }
        },
        Zx = {
          $pattern: Kx,
          keyword: rx,
          literal: vx,
          built_in: Tx,
          "variable.language": cx
        },
        jx = "[0-9](_?[0-9])*",
        Yx = `\\.(${jx})`,
        Sx = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        dx = {
          className: "number",
          variants: [{
            Up: `(\\b(${Sx})((${Yx})|\\.)?|(${Yx}))[eE][+-]?(${jx})\\b`
          }, {
            Up: `\\b(${Sx})\\b((${Yx})\\b|\\.)?|(${Yx})\\b`
          }, {
            Up: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Up: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Up: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Up: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Up: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Gx = {
          className: "subst",
          Up: "\\$\\{",
          end: "\\}",
          keywords: Zx,
          contains: []
        },
        ux = {
          Up: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "xml"
          }
        },
        ax = {
          Up: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "css"
          }
        },
        Rx = {
          Up: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Gx],
            subLanguage: "graphql"
          }
        },
        tx = {
          className: "string",
          Up: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, Gx]
        },
        Ax = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Up: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Up: "@[A-Za-z]+"
              }, {
                className: "type",
                Up: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Up: Hx + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Up: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        bx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ux, ax, Rx, tx, {
          match: /\$\d+/
        }, dx];
      Gx.contains = bx.concat({
        Up: /\{/,
        end: /\}/,
        keywords: Zx,
        contains: ["self"].concat(bx)
      });
      const Qx = [].concat(Ax, Gx.contains),
        nx = Qx.concat([{
          Up: /(\s*)\(/,
          end: /\)/,
          keywords: Zx,
          contains: ["self"].concat(Qx)
        }]),
        wx = {
          className: "params",
          Up: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Zx,
          contains: nx
        },
        Dx = {
          variants: [{
            match: [/class/, /\s+/, Hx, /\s+/, /extends/, /\s+/, Ex.concat(Hx, "(", Ex.concat(/\./, Hx), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Hx],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Fx = {
          relevance: 0,
          match: Ex.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Bx, ...ox]
          }
        },
        Xx = {
          variants: [{
            match: [/function/, /\s+/, Hx, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [wx],
          illegal: /%/
        };
      const qx = {
        match: Ex.concat(/\b/, (gx = [...fx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Ex.concat("(?!", gx.join("|"), ")")), Hx, Ex.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var gx;
      const Vx = {
          Up: Ex.concat(/\./, Ex.lookahead(Ex.concat(Hx, /(?![0-9A-Za-z$_(])/))),
          end: Hx,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ix = {
          match: [/get|set/, /\s+/, Hx, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Up: /\(\)/
          }, wx]
        },
        lx = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        yx = {
          match: [/const|var|let/, /\s+/, Hx, /\s*/, /=\s*/, /(async\s*)?/, Ex.lookahead(lx)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [wx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Zx,
        exports: {
          PARAMS_CONTAINS: nx,
          CLASS_REFERENCE: Fx
        },
        illegal: /#(?![$_A-z])/,
        contains: [xx.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Up: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ux, ax, Rx, tx, Ax, {
          match: /\$\d+/
        }, dx, Fx, {
          scope: "attr",
          match: Hx + Ex.lookahead(":"),
          relevance: 0
        }, yx, {
          Up: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ax, xx.REGEXP_MODE, {
            className: "function",
            Up: lx,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Up: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Up: /\(\s*\)/,
                skip: !0
              }, {
                Up: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Zx,
                contains: nx
              }]
            }]
          }, {
            Up: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Up: px,
              end: hx
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Up: Px.Up,
              "on:begin": Px.isTrulyOpeningTag,
              end: Px.end
            }],
            subLanguage: "xml",
            contains: [{
              Up: Px.Up,
              end: Px.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Xx, {
          beginKeywords: "while if switch catch for"
        }, {
          Up: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [wx, xx.inherit(xx.TITLE_MODE, {
            Up: Hx,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Vx, {
          match: "\\$" + Hx,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [wx]
        }, qx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Dx, Ix, {
          match: /\$[(.]/
        }]
      }
    }

    function hx(xx) {
      const Ex = xx.regex,
        Hx = px(xx),
        Bx = Kx,
        ox = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        fx = {
          Up: [/namespace/, /\s+/, xx.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        hx = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: ox
          },
          contains: [Hx.exports.CLASS_REFERENCE]
        },
        Px = {
          $pattern: Kx,
          keyword: rx.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: vx,
          built_in: Tx.concat(ox),
          "variable.language": cx
        },
        Zx = {
          className: "meta",
          Up: "@" + Bx
        },
        jx = (xx, Ex, Hx) => {
          const Kx = xx.contains.findIndex((xx => xx.label === Ex));
          if (-1 === Kx) throw new Error("can not find mode to replace");
          xx.contains.splice(Kx, 1, Hx)
        };
      Object.assign(Hx.keywords, Px), Hx.exports.PARAMS_CONTAINS.push(Zx);
      const Yx = Hx.contains.find((xx => "attr" === xx.scope)),
        Sx = Object.assign({}, Yx, {
          match: Ex.concat(Bx, Ex.lookahead(/\s*\?:/))
        });
      Hx.exports.PARAMS_CONTAINS.push([Hx.exports.CLASS_REFERENCE, Yx, Sx]), Hx.contains = Hx.contains.concat([Zx, fx, hx, Sx]), jx(Hx, "shebang", xx.SHEBANG()), jx(Hx, "use_strict", {
        className: "meta",
        relevance: 10,
        Up: /^\s*['"]use strict['"]/
      });
      return Hx.contains.find((xx => "func.def" === xx.label)).relevance = 0, Object.assign(Hx, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);