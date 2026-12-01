export const id = 96;
export const ids = [96];
export const modules = {
  5886: xx => {
    function Hx(xx) {
      return xx instanceof Map ? xx.clear = xx.delete = xx.set = function() {
        throw new Error("map is read-only")
      } : xx instanceof Set && (xx.add = xx.clear = xx.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(xx), Object.getOwnPropertyNames(xx).forEach((Ox => {
        const rx = xx[Ox],
          Kx = typeof rx;
        "object" !== Kx && "function" !== Kx || Object.isFrozen(rx) || Hx(rx)
      })), xx
    }
    class Ox {
      constructor(xx) {
        void 0 === xx.data && (xx.data = {}), this.data = xx.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function rx(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Kx(xx) {
      const Hx = Object.create(null);
      for (const hx in xx) Hx[hx] = xx[hx];
      for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
      return rx.forEach((function(xx) {
        for (const Ox in xx) Hx[Ox] = xx[Ox]
      })), Hx
    }
    const hx = xx => !!xx.scope;
    class cx {
      constructor(xx, Hx) {
        this.buffer = "", this.classPrefix = Hx.classPrefix, xx.walk(this)
      }
      addText(xx) {
        this.buffer += rx(xx)
      }
      openNode(xx) {
        if (!hx(xx)) return;
        const Hx = ((xx, Hx) => {
          let {
            prefix: Ox
          } = Hx;
          if (xx.startsWith("language:")) return xx.replace("language:", "language-");
          if (xx.includes(".")) {
            const Hx = xx.split(".");
            return [`${Ox}${Hx.shift()}`, ...Hx.map(((xx, Hx) => `${xx}${"_".repeat(Hx+1)}`))].join(" ")
          }
          return `${Ox}${xx}`
        })(xx.scope, {
          prefix: this.classPrefix
        });
        this.span(Hx)
      }
      closeNode(xx) {
        hx(xx) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(xx) {
        this.buffer += `<span class="${xx}">`
      }
    }
    const Jx = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hx = {
        children: []
      };
      return Object.assign(Hx, xx), Hx
    };
    class tx {
      constructor() {
        this.jW = Jx(), this.stack = [this.jW]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.jW
      }
      add(xx) {
        this.top.children.push(xx)
      }
      openNode(xx) {
        const Hx = Jx({
          scope: xx
        });
        this.add(Hx), this.stack.push(Hx)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.jW, null, 4)
      }
      walk(xx) {
        return this.constructor._walk(xx, this.jW)
      }
      static _walk(xx, Hx) {
        return "string" === typeof Hx ? xx.addText(Hx) : Hx.children && (xx.openNode(Hx), Hx.children.forEach((Hx => this._walk(xx, Hx))), xx.closeNode(Hx)), xx
      }
      static _collapse(xx) {
        "string" !== typeof xx && xx.children && (xx.children.every((xx => "string" === typeof xx)) ? xx.children = [xx.children.join("")] : xx.children.forEach((xx => {
          tx._collapse(xx)
        })))
      }
    }
    class Sx extends tx {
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
      __addSublanguage(xx, Hx) {
        const Ox = xx.root;
        Hx && (Ox.scope = `language:${Hx}`), this.add(Ox)
      }
      toHTML() {
        return new cx(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Dx(xx) {
      return xx ? "string" === typeof xx ? xx : xx.source : null
    }

    function ox(xx) {
      return Ix("(?=", xx, ")")
    }

    function ix(xx) {
      return Ix("(?:", xx, ")*")
    }

    function Xx(xx) {
      return Ix("(?:", xx, ")?")
    }

    function Ix() {
      for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
      return Hx.map((xx => Dx(xx))).join("")
    }

    function jx() {
      for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
      const rx = function(xx) {
        const Hx = xx[xx.length - 1];
        return "object" === typeof Hx && Hx.constructor === Object ? (xx.splice(xx.length - 1, 1), Hx) : {}
      }(Hx);
      return "(" + (rx.capture ? "" : "?:") + Hx.map((xx => Dx(xx))).join("|") + ")"
    }

    function Nx(xx) {
      return new RegExp(xx.toString() + "|").exec("").length - 1
    }
    const Ax = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function fx(xx, Hx) {
      let {
        joinWith: Ox
      } = Hx, rx = 0;
      return xx.map((xx => {
        rx += 1;
        const Hx = rx;
        let Ox = Dx(xx),
          Kx = "";
        for (; Ox.length > 0;) {
          const xx = Ax.exec(Ox);
          if (!xx) {
            Kx += Ox;
            break
          }
          Kx += Ox.substring(0, xx.index), Ox = Ox.substring(xx.index + xx[0].length), "\\" === xx[0][0] && xx[1] ? Kx += "\\" + String(Number(xx[1]) + Hx) : (Kx += xx[0], "(" === xx[0] && rx++)
        }
        return Kx
      })).map((xx => `(${xx})`)).join(Ox)
    }
    const Tx = "[a-zA-Z]\\w*",
      ax = "[a-zA-Z_]\\w*",
      Px = "\\b\\d+(\\.\\d+)?",
      zx = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Wx = "\\b(0b[01]+)",
      Yx = {
        qo: "\\\\[\\s\\S]",
        relevance: 0
      },
      Fx = {
        scope: "string",
        qo: "'",
        end: "'",
        illegal: "\\n",
        contains: [Yx]
      },
      ux = {
        scope: "string",
        qo: '"',
        end: '"',
        illegal: "\\n",
        contains: [Yx]
      },
      dx = function(xx, Hx) {
        const Ox = Kx({
          scope: "comment",
          qo: xx,
          end: Hx,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Ox.contains.push({
          scope: "doctag",
          qo: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const rx = jx("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Ox.contains.push({
          qo: Ix(/[ ]+/, "(", rx, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Ox
      },
      Gx = dx("//", "$"),
      bx = dx("/\\*", "\\*/"),
      Mx = dx("#", "$"),
      Qx = {
        scope: "number",
        qo: Px,
        relevance: 0
      },
      mx = {
        scope: "number",
        qo: zx,
        relevance: 0
      },
      sx = {
        scope: "number",
        qo: Wx,
        relevance: 0
      },
      nx = {
        scope: "regexp",
        qo: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Yx, {
          qo: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Yx]
        }]
      },
      lx = {
        scope: "title",
        qo: Tx,
        relevance: 0
      },
      ex = {
        scope: "title",
        qo: ax,
        relevance: 0
      },
      px = {
        qo: "\\.\\s*" + ax,
        relevance: 0
      };
    var Ex = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Fx,
      BACKSLASH_ESCAPE: Yx,
      BINARY_NUMBER_MODE: sx,
      BINARY_NUMBER_RE: Wx,
      COMMENT: dx,
      C_BLOCK_COMMENT_MODE: bx,
      C_LINE_COMMENT_MODE: Gx,
      C_NUMBER_MODE: mx,
      C_NUMBER_RE: zx,
      END_SAME_AS_BEGIN: function(xx) {
        return Object.assign(xx, {
          "on:begin": (xx, Hx) => {
            Hx.data._beginMatch = xx[1]
          },
          "on:end": (xx, Hx) => {
            Hx.data._beginMatch !== xx[1] && Hx.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Mx,
      IDENT_RE: Tx,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: px,
      NUMBER_MODE: Qx,
      NUMBER_RE: Px,
      PHRASAL_WORDS_MODE: {
        qo: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ux,
      REGEXP_MODE: nx,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Hx = /^#![ ]*\//;
        return xx.binary && (xx.qo = Ix(Hx, /.*\b/, xx.binary, /\b.*/)), Kx({
          scope: "meta",
          qo: Hx,
          end: /$/,
          relevance: 0,
          "on:begin": (xx, Hx) => {
            0 !== xx.index && Hx.ignoreMatch()
          }
        }, xx)
      },
      TITLE_MODE: lx,
      UNDERSCORE_IDENT_RE: ax,
      UNDERSCORE_TITLE_MODE: ex
    });

    function Rx(xx, Hx) {
      "." === xx.input[xx.index - 1] && Hx.ignoreMatch()
    }

    function Ux(xx, Hx) {
      void 0 !== xx.className && (xx.scope = xx.className, delete xx.className)
    }

    function qx(xx, Hx) {
      Hx && xx.beginKeywords && (xx.qo = "\\b(" + xx.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", xx.__beforeBegin = Rx, xx.keywords = xx.keywords || xx.beginKeywords, delete xx.beginKeywords, void 0 === xx.relevance && (xx.relevance = 0))
    }

    function Lx(xx, Hx) {
      Array.isArray(xx.illegal) && (xx.illegal = jx(...xx.illegal))
    }

    function Vx(xx, Hx) {
      if (xx.match) {
        if (xx.qo || xx.end) throw new Error("begin & end are not supported with match");
        xx.qo = xx.match, delete xx.match
      }
    }

    function wx(xx, Hx) {
      void 0 === xx.relevance && (xx.relevance = 1)
    }
    const Bx = (xx, Hx) => {
        if (!xx.beforeMatch) return;
        if (xx.starts) throw new Error("beforeMatch cannot be used with starts");
        const Ox = Object.assign({}, xx);
        Object.keys(xx).forEach((Hx => {
          delete xx[Hx]
        })), xx.keywords = Ox.keywords, xx.qo = Ix(Ox.beforeMatch, ox(Ox.qo)), xx.starts = {
          relevance: 0,
          contains: [Object.assign(Ox, {
            endsParent: !0
          })]
        }, xx.relevance = 0, delete Ox.beforeMatch
      },
      Zx = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function gx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const rx = Object.create(null);
      return "string" === typeof xx ? Kx(Ox, xx.split(" ")) : Array.isArray(xx) ? Kx(Ox, xx) : Object.keys(xx).forEach((function(Ox) {
        Object.assign(rx, gx(xx[Ox], Hx, Ox))
      })), rx;

      function Kx(xx, Ox) {
        Hx && (Ox = Ox.map((xx => xx.toLowerCase()))), Ox.forEach((function(Hx) {
          const Ox = Hx.split("|");
          rx[Ox[0]] = [xx, Cx(Ox[0], Ox[1])]
        }))
      }
    }

    function Cx(xx, Hx) {
      return Hx ? Number(Hx) : function(xx) {
        return Zx.includes(xx.toLowerCase())
      }(xx) ? 0 : 1
    }
    const kx = {},
      yx = xx => {
        console.error(xx)
      },
      vx = function(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        console.log(`WARN: ${xx}`, ...Ox)
      },
      xH = (xx, Hx) => {
        kx[`${xx}/${Hx}`] || (console.log(`Deprecated as of ${xx}. ${Hx}`), kx[`${xx}/${Hx}`] = !0)
      },
      HH = new Error;

    function OH(xx, Hx, Ox) {
      let {
        key: rx
      } = Ox, Kx = 0;
      const hx = xx[rx],
        cx = {},
        Jx = {};
      for (let tx = 1; tx <= Hx.length; tx++) Jx[tx + Kx] = hx[tx], cx[tx + Kx] = !0, Kx += Nx(Hx[tx - 1]);
      xx[rx] = Jx, xx[rx]._emit = cx, xx[rx]._multi = !0
    }

    function rH(xx) {
      ! function(xx) {
        xx.scope && "object" === typeof xx.scope && null !== xx.scope && (xx.beginScope = xx.scope, delete xx.scope)
      }(xx), "string" === typeof xx.beginScope && (xx.beginScope = {
          _wrap: xx.beginScope
        }), "string" === typeof xx.endScope && (xx.endScope = {
          _wrap: xx.endScope
        }),
        function(xx) {
          if (Array.isArray(xx.qo)) {
            if (xx.skip || xx.excludeBegin || xx.returnBegin) throw yx("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), HH;
            if ("object" !== typeof xx.beginScope || null === xx.beginScope) throw yx("beginScope must be object"), HH;
            OH(xx, xx.qo, {
              key: "beginScope"
            }), xx.qo = fx(xx.qo, {
              joinWith: ""
            })
          }
        }(xx),
        function(xx) {
          if (Array.isArray(xx.end)) {
            if (xx.skip || xx.excludeEnd || xx.returnEnd) throw yx("skip, excludeEnd, returnEnd not compatible with endScope: {}"), HH;
            if ("object" !== typeof xx.endScope || null === xx.endScope) throw yx("endScope must be object"), HH;
            OH(xx, xx.end, {
              key: "endScope"
            }), xx.end = fx(xx.end, {
              joinWith: ""
            })
          }
        }(xx)
    }

    function KH(xx) {
      function Hx(Hx, Ox) {
        return new RegExp(Dx(Hx), "m" + (xx.case_insensitive ? "i" : "") + (xx.unicodeRegex ? "u" : "") + (Ox ? "g" : ""))
      }
      class Ox {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(xx, Hx) {
          Hx.position = this.position++, this.matchIndexes[this.matchAt] = Hx, this.regexes.push([Hx, xx]), this.matchAt += Nx(xx) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const xx = this.regexes.map((xx => xx[1]));
          this.matcherRe = Hx(fx(xx, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(xx) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Hx = this.matcherRe.exec(xx);
          if (!Hx) return null;
          const Ox = Hx.findIndex(((xx, Hx) => Hx > 0 && void 0 !== xx)),
            rx = this.matchIndexes[Ox];
          return Hx.splice(0, Ox), Object.assign(Hx, rx)
        }
      }
      class rx {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(xx) {
          if (this.multiRegexes[xx]) return this.multiRegexes[xx];
          const Hx = new Ox;
          return this.rules.slice(xx).forEach((xx => {
            let [Ox, rx] = xx;
            return Hx.addRule(Ox, rx)
          })), Hx.compile(), this.multiRegexes[xx] = Hx, Hx
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(xx, Hx) {
          this.rules.push([xx, Hx]), "qo" === Hx.type && this.count++
        }
        exec(xx) {
          const Hx = this.getMatcher(this.regexIndex);
          Hx.lastIndex = this.lastIndex;
          let Ox = Hx.exec(xx);
          if (this.resumingScanAtSamePosition())
            if (Ox && Ox.index === this.lastIndex);
            else {
              const Hx = this.getMatcher(0);
              Hx.lastIndex = this.lastIndex + 1, Ox = Hx.exec(xx)
            } return Ox && (this.regexIndex += Ox.position + 1, this.regexIndex === this.count && this.considerAll()), Ox
        }
      }
      if (xx.compilerExtensions || (xx.compilerExtensions = []), xx.contains && xx.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return xx.classNameAliases = Kx(xx.classNameAliases || {}),
        function Ox(hx, cx) {
          const Jx = hx;
          if (hx.isCompiled) return Jx;
          [Ux, Vx, rH, Bx].forEach((xx => xx(hx, cx))), xx.compilerExtensions.forEach((xx => xx(hx, cx))), hx.__beforeBegin = null, [qx, Lx, wx].forEach((xx => xx(hx, cx))), hx.isCompiled = !0;
          let tx = null;
          return "object" === typeof hx.keywords && hx.keywords.$pattern && (hx.keywords = Object.assign({}, hx.keywords), tx = hx.keywords.$pattern, delete hx.keywords.$pattern), tx = tx || /\w+/, hx.keywords && (hx.keywords = gx(hx.keywords, xx.case_insensitive)), Jx.keywordPatternRe = Hx(tx, !0), cx && (hx.qo || (hx.qo = /\B|\b/), Jx.beginRe = Hx(Jx.qo), hx.end || hx.endsWithParent || (hx.end = /\B|\b/), hx.end && (Jx.endRe = Hx(Jx.end)), Jx.terminatorEnd = Dx(Jx.end) || "", hx.endsWithParent && cx.terminatorEnd && (Jx.terminatorEnd += (hx.end ? "|" : "") + cx.terminatorEnd)), hx.illegal && (Jx.illegalRe = Hx(hx.illegal)), hx.contains || (hx.contains = []), hx.contains = [].concat(...hx.contains.map((function(xx) {
            return function(xx) {
              xx.variants && !xx.cachedVariants && (xx.cachedVariants = xx.variants.map((function(Hx) {
                return Kx(xx, {
                  variants: null
                }, Hx)
              })));
              if (xx.cachedVariants) return xx.cachedVariants;
              if (hH(xx)) return Kx(xx, {
                starts: xx.starts ? Kx(xx.starts) : null
              });
              if (Object.isFrozen(xx)) return Kx(xx);
              return xx
            }("self" === xx ? hx : xx)
          }))), hx.contains.forEach((function(xx) {
            Ox(xx, Jx)
          })), hx.starts && Ox(hx.starts, cx), Jx.matcher = function(xx) {
            const Hx = new rx;
            return xx.contains.forEach((xx => Hx.addRule(xx.qo, {
              rule: xx,
              type: "qo"
            }))), xx.terminatorEnd && Hx.addRule(xx.terminatorEnd, {
              type: "end"
            }), xx.illegal && Hx.addRule(xx.illegal, {
              type: "illegal"
            }), Hx
          }(Jx), Jx
        }(xx)
    }

    function hH(xx) {
      return !!xx && (xx.endsWithParent || hH(xx.starts))
    }
    class cH extends Error {
      constructor(xx, Hx) {
        super(xx), this.name = "HTMLInjectionError", this.html = Hx
      }
    }
    const JH = rx,
      tH = Kx,
      SH = Symbol("nomatch"),
      DH = function(xx) {
        const rx = Object.create(null),
          Kx = Object.create(null),
          hx = [];
        let cx = !0;
        const Jx = "Could not find the language '{}', did you forget to load/include a language module?",
          tx = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Dx = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Sx
        };

        function Nx(xx) {
          return Dx.noHighlightRe.test(xx)
        }

        function Ax(xx, Hx, Ox) {
          let rx = "",
            Kx = "";
          "object" === typeof Hx ? (rx = xx, Ox = Hx.ignoreIllegals, Kx = Hx.language) : (xH("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xH("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Kx = xx, rx = Hx), void 0 === Ox && (Ox = !0);
          const hx = {
            code: rx,
            language: Kx
          };
          ux("before:highlight", hx);
          const cx = hx.result ? hx.result : fx(hx.language, hx.code, Ox);
          return cx.code = hx.code, ux("after:highlight", cx), cx
        }

        function fx(xx, Hx, Kx, hx) {
          const tx = Object.create(null);

          function Sx() {
            if (!ux.keywords) return void Gx.addText(bx);
            let xx = 0;
            ux.keywordPatternRe.lastIndex = 0;
            let Hx = ux.keywordPatternRe.exec(bx),
              Ox = "";
            for (; Hx;) {
              Ox += bx.substring(xx, Hx.index);
              const Kx = zx.case_insensitive ? Hx[0].toLowerCase() : Hx[0],
                hx = (rx = Kx, ux.keywords[rx]);
              if (hx) {
                const [xx, rx] = hx;
                if (Gx.addText(Ox), Ox = "", tx[Kx] = (tx[Kx] || 0) + 1, tx[Kx] <= 7 && (Mx += rx), xx.startsWith("_")) Ox += Hx[0];
                else {
                  const Ox = zx.classNameAliases[xx] || xx;
                  ix(Hx[0], Ox)
                }
              } else Ox += Hx[0];
              xx = ux.keywordPatternRe.lastIndex, Hx = ux.keywordPatternRe.exec(bx)
            }
            var rx;
            Ox += bx.substring(xx), Gx.addText(Ox)
          }

          function ox() {
            null != ux.subLanguage ? function() {
              if ("" === bx) return;
              let xx = null;
              if ("string" === typeof ux.subLanguage) {
                if (!rx[ux.subLanguage]) return void Gx.addText(bx);
                xx = fx(ux.subLanguage, bx, !0, dx[ux.subLanguage]), dx[ux.subLanguage] = xx._top
              } else xx = Tx(bx, ux.subLanguage.length ? ux.subLanguage : null);
              ux.relevance > 0 && (Mx += xx.relevance), Gx.__addSublanguage(xx._emitter, xx.language)
            }() : Sx(), bx = ""
          }

          function ix(xx, Hx) {
            "" !== xx && (Gx.startScope(Hx), Gx.addText(xx), Gx.endScope())
          }

          function Xx(xx, Hx) {
            let Ox = 1;
            const rx = Hx.length - 1;
            for (; Ox <= rx;) {
              if (!xx._emit[Ox]) {
                Ox++;
                continue
              }
              const rx = zx.classNameAliases[xx[Ox]] || xx[Ox],
                Kx = Hx[Ox];
              rx ? ix(Kx, rx) : (bx = Kx, Sx(), bx = ""), Ox++
            }
          }

          function Ix(xx, Hx) {
            return xx.scope && "string" === typeof xx.scope && Gx.openNode(zx.classNameAliases[xx.scope] || xx.scope), xx.beginScope && (xx.beginScope._wrap ? (ix(bx, zx.classNameAliases[xx.beginScope._wrap] || xx.beginScope._wrap), bx = "") : xx.beginScope._multi && (Xx(xx.beginScope, Hx), bx = "")), ux = Object.create(xx, {
              parent: {
                value: ux
              }
            }), ux
          }

          function jx(xx, Hx, rx) {
            let Kx = function(xx, Hx) {
              const Ox = xx && xx.exec(Hx);
              return Ox && 0 === Ox.index
            }(xx.endRe, rx);
            if (Kx) {
              if (xx["on:end"]) {
                const rx = new Ox(xx);
                xx["on:end"](Hx, rx), rx.isMatchIgnored && (Kx = !1)
              }
              if (Kx) {
                for (; xx.endsParent && xx.parent;) xx = xx.parent;
                return xx
              }
            }
            if (xx.endsWithParent) return jx(xx.parent, Hx, rx)
          }

          function Nx(xx) {
            return 0 === ux.matcher.regexIndex ? (bx += xx[0], 1) : (sx = !0, 0)
          }

          function Ax(xx) {
            const Ox = xx[0],
              rx = Hx.substring(xx.index),
              Kx = jx(ux, xx, rx);
            if (!Kx) return SH;
            const hx = ux;
            ux.endScope && ux.endScope._wrap ? (ox(), ix(Ox, ux.endScope._wrap)) : ux.endScope && ux.endScope._multi ? (ox(), Xx(ux.endScope, xx)) : hx.skip ? bx += Ox : (hx.returnEnd || hx.excludeEnd || (bx += Ox), ox(), hx.excludeEnd && (bx = Ox));
            do {
              ux.scope && Gx.closeNode(), ux.skip || ux.subLanguage || (Mx += ux.relevance), ux = ux.parent
            } while (ux !== Kx.parent);
            return Kx.starts && Ix(Kx.starts, xx), hx.returnEnd ? 0 : Ox.length
          }
          let ax = {};

          function Px(rx, hx) {
            const Jx = hx && hx[0];
            if (bx += rx, null == Jx) return ox(), 0;
            if ("qo" === ax.type && "end" === hx.type && ax.index === hx.index && "" === Jx) {
              if (bx += Hx.slice(hx.index, hx.index + 1), !cx) {
                const Hx = new Error(`0 width match regex (${xx})`);
                throw Hx.languageName = xx, Hx.badRule = ax.rule, Hx
              }
              return 1
            }
            if (ax = hx, "qo" === hx.type) return function(xx) {
              const Hx = xx[0],
                rx = xx.rule,
                Kx = new Ox(rx),
                hx = [rx.__beforeBegin, rx["on:begin"]];
              for (const Ox of hx)
                if (Ox && (Ox(xx, Kx), Kx.isMatchIgnored)) return Nx(Hx);
              return rx.skip ? bx += Hx : (rx.excludeBegin && (bx += Hx), ox(), rx.returnBegin || rx.excludeBegin || (bx = Hx)), Ix(rx, xx), rx.returnBegin ? 0 : Hx.length
            }(hx);
            if ("illegal" === hx.type && !Kx) {
              const xx = new Error('Illegal lexeme "' + Jx + '" for mode "' + (ux.scope || "<unnamed>") + '"');
              throw xx.mode = ux, xx
            }
            if ("end" === hx.type) {
              const xx = Ax(hx);
              if (xx !== SH) return xx
            }
            if ("illegal" === hx.type && "" === Jx) return bx += "\n", 1;
            if (mx > 1e5 && mx > 3 * hx.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return bx += Jx, Jx.length
          }
          const zx = Wx(xx);
          if (!zx) throw yx(Jx.replace("{}", xx)), new Error('Unknown language: "' + xx + '"');
          const Yx = KH(zx);
          let Fx = "",
            ux = hx || Yx;
          const dx = {},
            Gx = new Dx.__emitter(Dx);
          ! function() {
            const xx = [];
            for (let Hx = ux; Hx !== zx; Hx = Hx.parent) Hx.scope && xx.unshift(Hx.scope);
            xx.forEach((xx => Gx.openNode(xx)))
          }();
          let bx = "",
            Mx = 0,
            Qx = 0,
            mx = 0,
            sx = !1;
          try {
            if (zx.__emitTokens) zx.__emitTokens(Hx, Gx);
            else {
              for (ux.matcher.considerAll();;) {
                mx++, sx ? sx = !1 : ux.matcher.considerAll(), ux.matcher.lastIndex = Qx;
                const xx = ux.matcher.exec(Hx);
                if (!xx) break;
                const Ox = Px(Hx.substring(Qx, xx.index), xx);
                Qx = xx.index + Ox
              }
              Px(Hx.substring(Qx))
            }
            return Gx.finalize(), Fx = Gx.toHTML(), {
              language: xx,
              value: Fx,
              relevance: Mx,
              illegal: !1,
              _emitter: Gx,
              _top: ux
            }
          } catch (nx) {
            if (nx.message && nx.message.includes("Illegal")) return {
              language: xx,
              value: JH(Hx),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: nx.message,
                index: Qx,
                context: Hx.slice(Qx - 100, Qx + 100),
                mode: nx.mode,
                resultSoFar: Fx
              },
              _emitter: Gx
            };
            if (cx) return {
              language: xx,
              value: JH(Hx),
              illegal: !1,
              relevance: 0,
              errorRaised: nx,
              _emitter: Gx,
              _top: ux
            };
            throw nx
          }
        }

        function Tx(xx, Hx) {
          Hx = Hx || Dx.languages || Object.keys(rx);
          const Ox = function(xx) {
              const Hx = {
                value: JH(xx),
                illegal: !1,
                relevance: 0,
                _top: tx,
                _emitter: new Dx.__emitter(Dx)
              };
              return Hx._emitter.addText(xx), Hx
            }(xx),
            Kx = Hx.filter(Wx).filter(Fx).map((Hx => fx(Hx, xx, !1)));
          Kx.unshift(Ox);
          const hx = Kx.sort(((xx, Hx) => {
              if (xx.relevance !== Hx.relevance) return Hx.relevance - xx.relevance;
              if (xx.language && Hx.language) {
                if (Wx(xx.language).supersetOf === Hx.language) return 1;
                if (Wx(Hx.language).supersetOf === xx.language) return -1
              }
              return 0
            })),
            [cx, Jx] = hx,
            Sx = cx;
          return Sx.secondBest = Jx, Sx
        }

        function ax(xx) {
          let Hx = null;
          const Ox = function(xx) {
            let Hx = xx.className + " ";
            Hx += xx.parentNode ? xx.parentNode.className : "";
            const Ox = Dx.languageDetectRe.exec(Hx);
            if (Ox) {
              const Hx = Wx(Ox[1]);
              return Hx || (vx(Jx.replace("{}", Ox[1])), vx("Falling back to no-highlight mode for this block.", xx)), Hx ? Ox[1] : "no-highlight"
            }
            return Hx.split(/\s+/).find((xx => Nx(xx) || Wx(xx)))
          }(xx);
          if (Nx(Ox)) return;
          if (ux("before:highlightElement", {
              el: xx,
              language: Ox
            }), xx.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", xx);
          if (xx.children.length > 0 && (Dx.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(xx)), Dx.throwUnescapedHTML)) {
            throw new cH("One of your code blocks includes unescaped HTML.", xx.innerHTML)
          }
          Hx = xx;
          const rx = Hx.textContent,
            hx = Ox ? Ax(rx, {
              language: Ox,
              ignoreIllegals: !0
            }) : Tx(rx);
          xx.innerHTML = hx.value, xx.dataset.highlighted = "yes",
            function(xx, Hx, Ox) {
              const rx = Hx && Kx[Hx] || Ox;
              xx.classList.add("hljs"), xx.classList.add(`language-${rx}`)
            }(xx, Ox, hx.language), xx.result = {
              language: hx.language,
              re: hx.relevance,
              relevance: hx.relevance
            }, hx.secondBest && (xx.secondBest = {
              language: hx.secondBest.language,
              relevance: hx.secondBest.relevance
            }), ux("after:highlightElement", {
              el: xx,
              result: hx,
              text: rx
            })
        }
        let Px = !1;

        function zx() {
          if ("loading" === document.readyState) return Px || window.addEventListener("DOMContentLoaded", (function() {
            zx()
          }), !1), void(Px = !0);
          document.querySelectorAll(Dx.cssSelector).forEach(ax)
        }

        function Wx(xx) {
          return xx = (xx || "").toLowerCase(), rx[xx] || rx[Kx[xx]]
        }

        function Yx(xx, Hx) {
          let {
            languageName: Ox
          } = Hx;
          "string" === typeof xx && (xx = [xx]), xx.forEach((xx => {
            Kx[xx.toLowerCase()] = Ox
          }))
        }

        function Fx(xx) {
          const Hx = Wx(xx);
          return Hx && !Hx.disableAutodetect
        }

        function ux(xx, Hx) {
          const Ox = xx;
          hx.forEach((function(xx) {
            xx[Ox] && xx[Ox](Hx)
          }))
        }
        Object.assign(xx, {
          highlight: Ax,
          highlightAuto: Tx,
          highlightAll: zx,
          highlightElement: ax,
          highlightBlock: function(xx) {
            return xH("10.7.0", "highlightBlock will be removed entirely in v12.0"), xH("10.7.0", "Please use highlightElement now."), ax(xx)
          },
          configure: function(xx) {
            Dx = tH(Dx, xx)
          },
          initHighlighting: () => {
            zx(), xH("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            zx(), xH("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Hx, Ox) {
            let Kx = null;
            try {
              Kx = Ox(xx)
            } catch (hx) {
              if (yx("Language definition for '{}' could not be registered.".replace("{}", Hx)), !cx) throw hx;
              yx(hx), Kx = tx
            }
            Kx.name || (Kx.name = Hx), rx[Hx] = Kx, Kx.rawDefinition = Ox.bind(null, xx), Kx.aliases && Yx(Kx.aliases, {
              languageName: Hx
            })
          },
          unregisterLanguage: function(xx) {
            delete rx[xx];
            for (const Hx of Object.keys(Kx)) Kx[Hx] === xx && delete Kx[Hx]
          },
          listLanguages: function() {
            return Object.keys(rx)
          },
          getLanguage: Wx,
          registerAliases: Yx,
          autoDetection: Fx,
          inherit: tH,
          addPlugin: function(xx) {
            ! function(xx) {
              xx["before:highlightBlock"] && !xx["before:highlightElement"] && (xx["before:highlightElement"] = Hx => {
                xx["before:highlightBlock"](Object.assign({
                  block: Hx.el
                }, Hx))
              }), xx["after:highlightBlock"] && !xx["after:highlightElement"] && (xx["after:highlightElement"] = Hx => {
                xx["after:highlightBlock"](Object.assign({
                  block: Hx.el
                }, Hx))
              })
            }(xx), hx.push(xx)
          },
          removePlugin: function(xx) {
            const Hx = hx.indexOf(xx); - 1 !== Hx && hx.splice(Hx, 1)
          }
        }), xx.debugMode = function() {
          cx = !1
        }, xx.safeMode = function() {
          cx = !0
        }, xx.versionString = "11.11.1", xx.regex = {
          concat: Ix,
          lookahead: ox,
          either: jx,
          optional: Xx,
          anyNumberOfTimes: ix
        };
        for (const Ox in Ex) "object" === typeof Ex[Ox] && Hx(Ex[Ox]);
        return Object.assign(xx, Ex), xx
      },
      oH = DH({});
    oH.newInstance = () => DH({}), xx.exports = oH, oH.HighlightJS = oH, oH.default = oH
  },
  5877: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    const rx = Ox(5886)
  },
  5893: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox
    });
    const rx = "[A-Za-z$_][0-9A-Za-z$_]*",
      Kx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      hx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      cx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Jx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      tx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Dx = [].concat(tx, cx, Jx);

    function ox(xx) {
      const Hx = xx.regex,
        Ox = rx,
        ox = "<>",
        ix = "</>",
        Xx = {
          qo: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, Hx) => {
            const Ox = xx[0].length + xx.index,
              rx = xx.input[Ox];
            if ("<" === rx || "," === rx) return void Hx.ignoreMatch();
            let Kx;
            ">" === rx && (((xx, Hx) => {
              let {
                after: Ox
              } = Hx;
              const rx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(rx, Ox)
            })(xx, {
              after: Ox
            }) || Hx.ignoreMatch());
            const hx = xx.input.substring(Ox);
            ((Kx = hx.match(/^\s*=/)) || (Kx = hx.match(/^\s+extends\s+/)) && 0 === Kx.index) && Hx.ignoreMatch()
          }
        },
        Ix = {
          $pattern: rx,
          keyword: Kx,
          literal: hx,
          built_in: Dx,
          "variable.language": Sx
        },
        jx = "[0-9](_?[0-9])*",
        Nx = `\\.(${jx})`,
        Ax = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        fx = {
          className: "number",
          variants: [{
            qo: `(\\b(${Ax})((${Nx})|\\.)?|(${Nx}))[eE][+-]?(${jx})\\b`
          }, {
            qo: `\\b(${Ax})\\b((${Nx})\\b|\\.)?|(${Nx})\\b`
          }, {
            qo: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            qo: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            qo: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            qo: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            qo: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Tx = {
          className: "subst",
          qo: "\\$\\{",
          end: "\\}",
          keywords: Ix,
          contains: []
        },
        ax = {
          qo: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "xml"
          }
        },
        Px = {
          qo: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "css"
          }
        },
        zx = {
          qo: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "graphql"
          }
        },
        Wx = {
          className: "string",
          qo: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, Tx]
        },
        Yx = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              qo: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                qo: "@[A-Za-z]+"
              }, {
                className: "type",
                qo: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                qo: Ox + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                qo: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        Fx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ax, Px, zx, Wx, {
          match: /\$\d+/
        }, fx];
      Tx.contains = Fx.concat({
        qo: /\{/,
        end: /\}/,
        keywords: Ix,
        contains: ["self"].concat(Fx)
      });
      const ux = [].concat(Yx, Tx.contains),
        dx = ux.concat([{
          qo: /(\s*)\(/,
          end: /\)/,
          keywords: Ix,
          contains: ["self"].concat(ux)
        }]),
        Gx = {
          className: "params",
          qo: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Ix,
          contains: dx
        },
        bx = {
          variants: [{
            match: [/class/, /\s+/, Ox, /\s+/, /extends/, /\s+/, Hx.concat(Ox, "(", Hx.concat(/\./, Ox), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ox],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Mx = {
          relevance: 0,
          match: Hx.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...cx, ...Jx]
          }
        },
        Qx = {
          variants: [{
            match: [/function/, /\s+/, Ox, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Gx],
          illegal: /%/
        };
      const mx = {
        match: Hx.concat(/\b/, (sx = [...tx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Hx.concat("(?!", sx.join("|"), ")")), Ox, Hx.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var sx;
      const nx = {
          qo: Hx.concat(/\./, Hx.lookahead(Hx.concat(Ox, /(?![0-9A-Za-z$_(])/))),
          end: Ox,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        lx = {
          match: [/get|set/, /\s+/, Ox, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            qo: /\(\)/
          }, Gx]
        },
        ex = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        px = {
          match: [/const|var|let/, /\s+/, Ox, /\s*/, /=\s*/, /(async\s*)?/, Hx.lookahead(ex)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Gx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Ix,
        exports: {
          PARAMS_CONTAINS: dx,
          CLASS_REFERENCE: Mx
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
          qo: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ax, Px, zx, Wx, Yx, {
          match: /\$\d+/
        }, fx, Mx, {
          scope: "attr",
          match: Ox + Hx.lookahead(":"),
          relevance: 0
        }, px, {
          qo: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Yx, xx.REGEXP_MODE, {
            className: "function",
            qo: ex,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                qo: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                qo: /\(\s*\)/,
                skip: !0
              }, {
                qo: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Ix,
                contains: dx
              }]
            }]
          }, {
            qo: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              qo: ox,
              end: ix
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              qo: Xx.qo,
              "on:begin": Xx.isTrulyOpeningTag,
              end: Xx.end
            }],
            subLanguage: "xml",
            contains: [{
              qo: Xx.qo,
              end: Xx.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Qx, {
          beginKeywords: "while if switch catch for"
        }, {
          qo: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Gx, xx.inherit(xx.TITLE_MODE, {
            qo: Ox,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, nx, {
          match: "\\$" + Ox,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Gx]
        }, mx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, bx, lx, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5895: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix
    });
    const rx = "[A-Za-z$_][0-9A-Za-z$_]*",
      Kx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      hx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      cx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Jx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      tx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Dx = [].concat(tx, cx, Jx);

    function ox(xx) {
      const Hx = xx.regex,
        Ox = rx,
        ox = "<>",
        ix = "</>",
        Xx = {
          qo: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, Hx) => {
            const Ox = xx[0].length + xx.index,
              rx = xx.input[Ox];
            if ("<" === rx || "," === rx) return void Hx.ignoreMatch();
            let Kx;
            ">" === rx && (((xx, Hx) => {
              let {
                after: Ox
              } = Hx;
              const rx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(rx, Ox)
            })(xx, {
              after: Ox
            }) || Hx.ignoreMatch());
            const hx = xx.input.substring(Ox);
            ((Kx = hx.match(/^\s*=/)) || (Kx = hx.match(/^\s+extends\s+/)) && 0 === Kx.index) && Hx.ignoreMatch()
          }
        },
        Ix = {
          $pattern: rx,
          keyword: Kx,
          literal: hx,
          built_in: Dx,
          "variable.language": Sx
        },
        jx = "[0-9](_?[0-9])*",
        Nx = `\\.(${jx})`,
        Ax = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        fx = {
          className: "number",
          variants: [{
            qo: `(\\b(${Ax})((${Nx})|\\.)?|(${Nx}))[eE][+-]?(${jx})\\b`
          }, {
            qo: `\\b(${Ax})\\b((${Nx})\\b|\\.)?|(${Nx})\\b`
          }, {
            qo: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            qo: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            qo: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            qo: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            qo: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Tx = {
          className: "subst",
          qo: "\\$\\{",
          end: "\\}",
          keywords: Ix,
          contains: []
        },
        ax = {
          qo: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "xml"
          }
        },
        Px = {
          qo: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "css"
          }
        },
        zx = {
          qo: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, Tx],
            subLanguage: "graphql"
          }
        },
        Wx = {
          className: "string",
          qo: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, Tx]
        },
        Yx = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              qo: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                qo: "@[A-Za-z]+"
              }, {
                className: "type",
                qo: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                qo: Ox + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                qo: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        Fx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ax, Px, zx, Wx, {
          match: /\$\d+/
        }, fx];
      Tx.contains = Fx.concat({
        qo: /\{/,
        end: /\}/,
        keywords: Ix,
        contains: ["self"].concat(Fx)
      });
      const ux = [].concat(Yx, Tx.contains),
        dx = ux.concat([{
          qo: /(\s*)\(/,
          end: /\)/,
          keywords: Ix,
          contains: ["self"].concat(ux)
        }]),
        Gx = {
          className: "params",
          qo: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Ix,
          contains: dx
        },
        bx = {
          variants: [{
            match: [/class/, /\s+/, Ox, /\s+/, /extends/, /\s+/, Hx.concat(Ox, "(", Hx.concat(/\./, Ox), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ox],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Mx = {
          relevance: 0,
          match: Hx.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...cx, ...Jx]
          }
        },
        Qx = {
          variants: [{
            match: [/function/, /\s+/, Ox, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Gx],
          illegal: /%/
        };
      const mx = {
        match: Hx.concat(/\b/, (sx = [...tx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Hx.concat("(?!", sx.join("|"), ")")), Ox, Hx.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var sx;
      const nx = {
          qo: Hx.concat(/\./, Hx.lookahead(Hx.concat(Ox, /(?![0-9A-Za-z$_(])/))),
          end: Ox,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        lx = {
          match: [/get|set/, /\s+/, Ox, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            qo: /\(\)/
          }, Gx]
        },
        ex = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        px = {
          match: [/const|var|let/, /\s+/, Ox, /\s*/, /=\s*/, /(async\s*)?/, Hx.lookahead(ex)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Gx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Ix,
        exports: {
          PARAMS_CONTAINS: dx,
          CLASS_REFERENCE: Mx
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
          qo: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, ax, Px, zx, Wx, Yx, {
          match: /\$\d+/
        }, fx, Mx, {
          scope: "attr",
          match: Ox + Hx.lookahead(":"),
          relevance: 0
        }, px, {
          qo: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Yx, xx.REGEXP_MODE, {
            className: "function",
            qo: ex,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                qo: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                qo: /\(\s*\)/,
                skip: !0
              }, {
                qo: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Ix,
                contains: dx
              }]
            }]
          }, {
            qo: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              qo: ox,
              end: ix
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              qo: Xx.qo,
              "on:begin": Xx.isTrulyOpeningTag,
              end: Xx.end
            }],
            subLanguage: "xml",
            contains: [{
              qo: Xx.qo,
              end: Xx.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Qx, {
          beginKeywords: "while if switch catch for"
        }, {
          qo: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Gx, xx.inherit(xx.TITLE_MODE, {
            qo: Ox,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, nx, {
          match: "\\$" + Ox,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Gx]
        }, mx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, bx, lx, {
          match: /\$[(.]/
        }]
      }
    }

    function ix(xx) {
      const Hx = xx.regex,
        Ox = ox(xx),
        cx = rx,
        Jx = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        tx = {
          qo: [/namespace/, /\s+/, xx.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ix = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Jx
          },
          contains: [Ox.exports.CLASS_REFERENCE]
        },
        Xx = {
          $pattern: rx,
          keyword: Kx.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: hx,
          built_in: Dx.concat(Jx),
          "variable.language": Sx
        },
        Ix = {
          className: "meta",
          qo: "@" + cx
        },
        jx = (xx, Hx, Ox) => {
          const rx = xx.contains.findIndex((xx => xx.label === Hx));
          if (-1 === rx) throw new Error("can not find mode to replace");
          xx.contains.splice(rx, 1, Ox)
        };
      Object.assign(Ox.keywords, Xx), Ox.exports.PARAMS_CONTAINS.push(Ix);
      const Nx = Ox.contains.find((xx => "attr" === xx.scope)),
        Ax = Object.assign({}, Nx, {
          match: Hx.concat(cx, Hx.lookahead(/\s*\?:/))
        });
      Ox.exports.PARAMS_CONTAINS.push([Ox.exports.CLASS_REFERENCE, Nx, Ax]), Ox.contains = Ox.contains.concat([Ix, tx, ix, Ax]), jx(Ox, "shebang", xx.SHEBANG()), jx(Ox, "use_strict", {
        className: "meta",
        relevance: 10,
        qo: /^\s*['"]use strict['"]/
      });
      return Ox.contains.find((xx => "func.def" === xx.label)).relevance = 0, Object.assign(Ox, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Ox
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);