export const id = 107;
export const ids = [107];
export const modules = {
  6744: xx => {
    function px(xx) {
      return xx instanceof Map ? xx.clear = xx.delete = xx.set = function() {
        throw new Error("map is read-only")
      } : xx instanceof Set && (xx.add = xx.clear = xx.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(xx), Object.getOwnPropertyNames(xx).forEach((gx => {
        const Zx = xx[gx],
          Px = typeof Zx;
        "object" !== Px && "function" !== Px || Object.isFrozen(Zx) || px(Zx)
      })), xx
    }
    class gx {
      constructor(xx) {
        void 0 === xx.data && (xx.data = {}), this.data = xx.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Zx(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Px(xx) {
      const px = Object.create(null);
      for (const Ux in xx) px[Ux] = xx[Ux];
      for (var gx = arguments.length, Zx = new Array(gx > 1 ? gx - 1 : 0), Px = 1; Px < gx; Px++) Zx[Px - 1] = arguments[Px];
      return Zx.forEach((function(xx) {
        for (const gx in xx) px[gx] = xx[gx]
      })), px
    }
    const Ux = xx => !!xx.scope;
    class bx {
      constructor(xx, px) {
        this.buffer = "", this.classPrefix = px.classPrefix, xx.walk(this)
      }
      addText(xx) {
        this.buffer += Zx(xx)
      }
      openNode(xx) {
        if (!Ux(xx)) return;
        const px = ((xx, px) => {
          let {
            prefix: gx
          } = px;
          if (xx.startsWith("language:")) return xx.replace("language:", "language-");
          if (xx.includes(".")) {
            const px = xx.split(".");
            return [`${gx}${px.shift()}`, ...px.map(((xx, px) => `${xx}${"_".repeat(px+1)}`))].join(" ")
          }
          return `${gx}${xx}`
        })(xx.scope, {
          prefix: this.classPrefix
        });
        this.span(px)
      }
      closeNode(xx) {
        Ux(xx) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(xx) {
        this.buffer += `<span class="${xx}">`
      }
    }
    const Fx = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const px = {
        children: []
      };
      return Object.assign(px, xx), px
    };
    class fx {
      constructor() {
        this.oq = Fx(), this.stack = [this.oq]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.oq
      }
      add(xx) {
        this.top.children.push(xx)
      }
      openNode(xx) {
        const px = Fx({
          scope: xx
        });
        this.add(px), this.stack.push(px)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.oq, null, 4)
      }
      walk(xx) {
        return this.constructor._walk(xx, this.oq)
      }
      static _walk(xx, px) {
        return "string" === typeof px ? xx.addText(px) : px.children && (xx.openNode(px), px.children.forEach((px => this._walk(xx, px))), xx.closeNode(px)), xx
      }
      static _collapse(xx) {
        "string" !== typeof xx && xx.children && (xx.children.every((xx => "string" === typeof xx)) ? xx.children = [xx.children.join("")] : xx.children.forEach((xx => {
          fx._collapse(xx)
        })))
      }
    }
    class zx extends fx {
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
      __addSublanguage(xx, px) {
        const gx = xx.root;
        px && (gx.scope = `language:${px}`), this.add(gx)
      }
      toHTML() {
        return new bx(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function kx(xx) {
      return xx ? "string" === typeof xx ? xx : xx.source : null
    }

    function sx(xx) {
      return Nx("(?=", xx, ")")
    }

    function ax(xx) {
      return Nx("(?:", xx, ")*")
    }

    function wx(xx) {
      return Nx("(?:", xx, ")?")
    }

    function Nx() {
      for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
      return px.map((xx => kx(xx))).join("")
    }

    function lx() {
      for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
      const Zx = function(xx) {
        const px = xx[xx.length - 1];
        return "object" === typeof px && px.constructor === Object ? (xx.splice(xx.length - 1, 1), px) : {}
      }(px);
      return "(" + (Zx.capture ? "" : "?:") + px.map((xx => kx(xx))).join("|") + ")"
    }

    function Ix(xx) {
      return new RegExp(xx.toString() + "|").exec("").length - 1
    }
    const cx = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function vx(xx, px) {
      let {
        joinWith: gx
      } = px, Zx = 0;
      return xx.map((xx => {
        Zx += 1;
        const px = Zx;
        let gx = kx(xx),
          Px = "";
        for (; gx.length > 0;) {
          const xx = cx.exec(gx);
          if (!xx) {
            Px += gx;
            break
          }
          Px += gx.substring(0, xx.index), gx = gx.substring(xx.index + xx[0].length), "\\" === xx[0][0] && xx[1] ? Px += "\\" + String(Number(xx[1]) + px) : (Px += xx[0], "(" === xx[0] && Zx++)
        }
        return Px
      })).map((xx => `(${xx})`)).join(gx)
    }
    const dx = "[a-zA-Z]\\w*",
      Yx = "[a-zA-Z_]\\w*",
      qx = "\\b\\d+(\\.\\d+)?",
      hx = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      nx = "\\b(0b[01]+)",
      ox = {
        vs: "\\\\[\\s\\S]",
        relevance: 0
      },
      Lx = {
        scope: "string",
        vs: "'",
        end: "'",
        illegal: "\\n",
        contains: [ox]
      },
      Tx = {
        scope: "string",
        vs: '"',
        end: '"',
        illegal: "\\n",
        contains: [ox]
      },
      Cx = function(xx, px) {
        const gx = Px({
          scope: "comment",
          vs: xx,
          end: px,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        gx.contains.push({
          scope: "doctag",
          vs: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Zx = lx("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return gx.contains.push({
          vs: Nx(/[ ]+/, "(", Zx, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), gx
      },
      Hx = Cx("//", "$"),
      Bx = Cx("/\\*", "\\*/"),
      ex = Cx("#", "$"),
      Xx = {
        scope: "number",
        vs: qx,
        relevance: 0
      },
      yx = {
        scope: "number",
        vs: hx,
        relevance: 0
      },
      Dx = {
        scope: "number",
        vs: nx,
        relevance: 0
      },
      Jx = {
        scope: "regexp",
        vs: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [ox, {
          vs: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [ox]
        }]
      },
      Qx = {
        scope: "title",
        vs: dx,
        relevance: 0
      },
      Kx = {
        scope: "title",
        vs: Yx,
        relevance: 0
      },
      Wx = {
        vs: "\\.\\s*" + Yx,
        relevance: 0
      };
    var tx = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Lx,
      BACKSLASH_ESCAPE: ox,
      BINARY_NUMBER_MODE: Dx,
      BINARY_NUMBER_RE: nx,
      COMMENT: Cx,
      C_BLOCK_COMMENT_MODE: Bx,
      C_LINE_COMMENT_MODE: Hx,
      C_NUMBER_MODE: yx,
      C_NUMBER_RE: hx,
      END_SAME_AS_BEGIN: function(xx) {
        return Object.assign(xx, {
          "on:begin": (xx, px) => {
            px.data._beginMatch = xx[1]
          },
          "on:end": (xx, px) => {
            px.data._beginMatch !== xx[1] && px.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: ex,
      IDENT_RE: dx,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Wx,
      NUMBER_MODE: Xx,
      NUMBER_RE: qx,
      PHRASAL_WORDS_MODE: {
        vs: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Tx,
      REGEXP_MODE: Jx,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const px = /^#![ ]*\//;
        return xx.binary && (xx.vs = Nx(px, /.*\b/, xx.binary, /\b.*/)), Px({
          scope: "meta",
          vs: px,
          end: /$/,
          relevance: 0,
          "on:begin": (xx, px) => {
            0 !== xx.index && px.ignoreMatch()
          }
        }, xx)
      },
      TITLE_MODE: Qx,
      UNDERSCORE_IDENT_RE: Yx,
      UNDERSCORE_TITLE_MODE: Kx
    });

    function Ox(xx, px) {
      "." === xx.input[xx.index - 1] && px.ignoreMatch()
    }

    function Vx(xx, px) {
      void 0 !== xx.className && (xx.scope = xx.className, delete xx.className)
    }

    function Mx(xx, px) {
      px && xx.beginKeywords && (xx.vs = "\\b(" + xx.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", xx.__beforeBegin = Ox, xx.keywords = xx.keywords || xx.beginKeywords, delete xx.beginKeywords, void 0 === xx.relevance && (xx.relevance = 0))
    }

    function Gx(xx, px) {
      Array.isArray(xx.illegal) && (xx.illegal = lx(...xx.illegal))
    }

    function Sx(xx, px) {
      if (xx.match) {
        if (xx.vs || xx.end) throw new Error("begin & end are not supported with match");
        xx.vs = xx.match, delete xx.match
      }
    }

    function ux(xx, px) {
      void 0 === xx.relevance && (xx.relevance = 1)
    }
    const ix = (xx, px) => {
        if (!xx.beforeMatch) return;
        if (xx.starts) throw new Error("beforeMatch cannot be used with starts");
        const gx = Object.assign({}, xx);
        Object.keys(xx).forEach((px => {
          delete xx[px]
        })), xx.keywords = gx.keywords, xx.vs = Nx(gx.beforeMatch, sx(gx.vs)), xx.starts = {
          relevance: 0,
          contains: [Object.assign(gx, {
            endsParent: !0
          })]
        }, xx.relevance = 0, delete gx.beforeMatch
      },
      rx = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function mx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Zx = Object.create(null);
      return "string" === typeof xx ? Px(gx, xx.split(" ")) : Array.isArray(xx) ? Px(gx, xx) : Object.keys(xx).forEach((function(gx) {
        Object.assign(Zx, mx(xx[gx], px, gx))
      })), Zx;

      function Px(xx, gx) {
        px && (gx = gx.map((xx => xx.toLowerCase()))), gx.forEach((function(px) {
          const gx = px.split("|");
          Zx[gx[0]] = [xx, Ex(gx[0], gx[1])]
        }))
      }
    }

    function Ex(xx, px) {
      return px ? Number(px) : function(xx) {
        return rx.includes(xx.toLowerCase())
      }(xx) ? 0 : 1
    }
    const jx = {},
      Rx = xx => {
        console.error(xx)
      },
      Ax = function(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        console.log(`WARN: ${xx}`, ...gx)
      },
      xp = (xx, px) => {
        jx[`${xx}/${px}`] || (console.log(`Deprecated as of ${xx}. ${px}`), jx[`${xx}/${px}`] = !0)
      },
      pp = new Error;

    function gp(xx, px, gx) {
      let {
        key: Zx
      } = gx, Px = 0;
      const Ux = xx[Zx],
        bx = {},
        Fx = {};
      for (let fx = 1; fx <= px.length; fx++) Fx[fx + Px] = Ux[fx], bx[fx + Px] = !0, Px += Ix(px[fx - 1]);
      xx[Zx] = Fx, xx[Zx]._emit = bx, xx[Zx]._multi = !0
    }

    function Zp(xx) {
      ! function(xx) {
        xx.scope && "object" === typeof xx.scope && null !== xx.scope && (xx.beginScope = xx.scope, delete xx.scope)
      }(xx), "string" === typeof xx.beginScope && (xx.beginScope = {
          _wrap: xx.beginScope
        }), "string" === typeof xx.endScope && (xx.endScope = {
          _wrap: xx.endScope
        }),
        function(xx) {
          if (Array.isArray(xx.vs)) {
            if (xx.skip || xx.excludeBegin || xx.returnBegin) throw Rx("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), pp;
            if ("object" !== typeof xx.beginScope || null === xx.beginScope) throw Rx("beginScope must be object"), pp;
            gp(xx, xx.vs, {
              key: "beginScope"
            }), xx.vs = vx(xx.vs, {
              joinWith: ""
            })
          }
        }(xx),
        function(xx) {
          if (Array.isArray(xx.end)) {
            if (xx.skip || xx.excludeEnd || xx.returnEnd) throw Rx("skip, excludeEnd, returnEnd not compatible with endScope: {}"), pp;
            if ("object" !== typeof xx.endScope || null === xx.endScope) throw Rx("endScope must be object"), pp;
            gp(xx, xx.end, {
              key: "endScope"
            }), xx.end = vx(xx.end, {
              joinWith: ""
            })
          }
        }(xx)
    }

    function Pp(xx) {
      function px(px, gx) {
        return new RegExp(kx(px), "m" + (xx.case_insensitive ? "i" : "") + (xx.unicodeRegex ? "u" : "") + (gx ? "g" : ""))
      }
      class gx {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(xx, px) {
          px.position = this.position++, this.matchIndexes[this.matchAt] = px, this.regexes.push([px, xx]), this.matchAt += Ix(xx) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const xx = this.regexes.map((xx => xx[1]));
          this.matcherRe = px(vx(xx, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(xx) {
          this.matcherRe.lastIndex = this.lastIndex;
          const px = this.matcherRe.exec(xx);
          if (!px) return null;
          const gx = px.findIndex(((xx, px) => px > 0 && void 0 !== xx)),
            Zx = this.matchIndexes[gx];
          return px.splice(0, gx), Object.assign(px, Zx)
        }
      }
      class Zx {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(xx) {
          if (this.multiRegexes[xx]) return this.multiRegexes[xx];
          const px = new gx;
          return this.rules.slice(xx).forEach((xx => {
            let [gx, Zx] = xx;
            return px.addRule(gx, Zx)
          })), px.compile(), this.multiRegexes[xx] = px, px
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(xx, px) {
          this.rules.push([xx, px]), "vs" === px.type && this.count++
        }
        exec(xx) {
          const px = this.getMatcher(this.regexIndex);
          px.lastIndex = this.lastIndex;
          let gx = px.exec(xx);
          if (this.resumingScanAtSamePosition())
            if (gx && gx.index === this.lastIndex);
            else {
              const px = this.getMatcher(0);
              px.lastIndex = this.lastIndex + 1, gx = px.exec(xx)
            } return gx && (this.regexIndex += gx.position + 1, this.regexIndex === this.count && this.considerAll()), gx
        }
      }
      if (xx.compilerExtensions || (xx.compilerExtensions = []), xx.contains && xx.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return xx.classNameAliases = Px(xx.classNameAliases || {}),
        function gx(Ux, bx) {
          const Fx = Ux;
          if (Ux.isCompiled) return Fx;
          [Vx, Sx, Zp, ix].forEach((xx => xx(Ux, bx))), xx.compilerExtensions.forEach((xx => xx(Ux, bx))), Ux.__beforeBegin = null, [Mx, Gx, ux].forEach((xx => xx(Ux, bx))), Ux.isCompiled = !0;
          let fx = null;
          return "object" === typeof Ux.keywords && Ux.keywords.$pattern && (Ux.keywords = Object.assign({}, Ux.keywords), fx = Ux.keywords.$pattern, delete Ux.keywords.$pattern), fx = fx || /\w+/, Ux.keywords && (Ux.keywords = mx(Ux.keywords, xx.case_insensitive)), Fx.keywordPatternRe = px(fx, !0), bx && (Ux.vs || (Ux.vs = /\B|\b/), Fx.beginRe = px(Fx.vs), Ux.end || Ux.endsWithParent || (Ux.end = /\B|\b/), Ux.end && (Fx.endRe = px(Fx.end)), Fx.terminatorEnd = kx(Fx.end) || "", Ux.endsWithParent && bx.terminatorEnd && (Fx.terminatorEnd += (Ux.end ? "|" : "") + bx.terminatorEnd)), Ux.illegal && (Fx.illegalRe = px(Ux.illegal)), Ux.contains || (Ux.contains = []), Ux.contains = [].concat(...Ux.contains.map((function(xx) {
            return function(xx) {
              xx.variants && !xx.cachedVariants && (xx.cachedVariants = xx.variants.map((function(px) {
                return Px(xx, {
                  variants: null
                }, px)
              })));
              if (xx.cachedVariants) return xx.cachedVariants;
              if (Up(xx)) return Px(xx, {
                starts: xx.starts ? Px(xx.starts) : null
              });
              if (Object.isFrozen(xx)) return Px(xx);
              return xx
            }("self" === xx ? Ux : xx)
          }))), Ux.contains.forEach((function(xx) {
            gx(xx, Fx)
          })), Ux.starts && gx(Ux.starts, bx), Fx.matcher = function(xx) {
            const px = new Zx;
            return xx.contains.forEach((xx => px.addRule(xx.vs, {
              rule: xx,
              type: "vs"
            }))), xx.terminatorEnd && px.addRule(xx.terminatorEnd, {
              type: "end"
            }), xx.illegal && px.addRule(xx.illegal, {
              type: "illegal"
            }), px
          }(Fx), Fx
        }(xx)
    }

    function Up(xx) {
      return !!xx && (xx.endsWithParent || Up(xx.starts))
    }
    class bp extends Error {
      constructor(xx, px) {
        super(xx), this.name = "HTMLInjectionError", this.html = px
      }
    }
    const Fp = Zx,
      fp = Px,
      zp = Symbol("nomatch"),
      kp = function(xx) {
        const Zx = Object.create(null),
          Px = Object.create(null),
          Ux = [];
        let bx = !0;
        const Fx = "Could not find the language '{}', did you forget to load/include a language module?",
          fx = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let kx = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: zx
        };

        function Ix(xx) {
          return kx.noHighlightRe.test(xx)
        }

        function cx(xx, px, gx) {
          let Zx = "",
            Px = "";
          "object" === typeof px ? (Zx = xx, gx = px.ignoreIllegals, Px = px.language) : (xp("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xp("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Px = xx, Zx = px), void 0 === gx && (gx = !0);
          const Ux = {
            code: Zx,
            language: Px
          };
          Tx("before:highlight", Ux);
          const bx = Ux.result ? Ux.result : vx(Ux.language, Ux.code, gx);
          return bx.code = Ux.code, Tx("after:highlight", bx), bx
        }

        function vx(xx, px, Px, Ux) {
          const fx = Object.create(null);

          function zx() {
            if (!Tx.keywords) return void Hx.addText(Bx);
            let xx = 0;
            Tx.keywordPatternRe.lastIndex = 0;
            let px = Tx.keywordPatternRe.exec(Bx),
              gx = "";
            for (; px;) {
              gx += Bx.substring(xx, px.index);
              const Px = hx.case_insensitive ? px[0].toLowerCase() : px[0],
                Ux = (Zx = Px, Tx.keywords[Zx]);
              if (Ux) {
                const [xx, Zx] = Ux;
                if (Hx.addText(gx), gx = "", fx[Px] = (fx[Px] || 0) + 1, fx[Px] <= 7 && (ex += Zx), xx.startsWith("_")) gx += px[0];
                else {
                  const gx = hx.classNameAliases[xx] || xx;
                  ax(px[0], gx)
                }
              } else gx += px[0];
              xx = Tx.keywordPatternRe.lastIndex, px = Tx.keywordPatternRe.exec(Bx)
            }
            var Zx;
            gx += Bx.substring(xx), Hx.addText(gx)
          }

          function sx() {
            null != Tx.subLanguage ? function() {
              if ("" === Bx) return;
              let xx = null;
              if ("string" === typeof Tx.subLanguage) {
                if (!Zx[Tx.subLanguage]) return void Hx.addText(Bx);
                xx = vx(Tx.subLanguage, Bx, !0, Cx[Tx.subLanguage]), Cx[Tx.subLanguage] = xx._top
              } else xx = dx(Bx, Tx.subLanguage.length ? Tx.subLanguage : null);
              Tx.relevance > 0 && (ex += xx.relevance), Hx.__addSublanguage(xx._emitter, xx.language)
            }() : zx(), Bx = ""
          }

          function ax(xx, px) {
            "" !== xx && (Hx.startScope(px), Hx.addText(xx), Hx.endScope())
          }

          function wx(xx, px) {
            let gx = 1;
            const Zx = px.length - 1;
            for (; gx <= Zx;) {
              if (!xx._emit[gx]) {
                gx++;
                continue
              }
              const Zx = hx.classNameAliases[xx[gx]] || xx[gx],
                Px = px[gx];
              Zx ? ax(Px, Zx) : (Bx = Px, zx(), Bx = ""), gx++
            }
          }

          function Nx(xx, px) {
            return xx.scope && "string" === typeof xx.scope && Hx.openNode(hx.classNameAliases[xx.scope] || xx.scope), xx.beginScope && (xx.beginScope._wrap ? (ax(Bx, hx.classNameAliases[xx.beginScope._wrap] || xx.beginScope._wrap), Bx = "") : xx.beginScope._multi && (wx(xx.beginScope, px), Bx = "")), Tx = Object.create(xx, {
              parent: {
                value: Tx
              }
            }), Tx
          }

          function lx(xx, px, Zx) {
            let Px = function(xx, px) {
              const gx = xx && xx.exec(px);
              return gx && 0 === gx.index
            }(xx.endRe, Zx);
            if (Px) {
              if (xx["on:end"]) {
                const Zx = new gx(xx);
                xx["on:end"](px, Zx), Zx.isMatchIgnored && (Px = !1)
              }
              if (Px) {
                for (; xx.endsParent && xx.parent;) xx = xx.parent;
                return xx
              }
            }
            if (xx.endsWithParent) return lx(xx.parent, px, Zx)
          }

          function Ix(xx) {
            return 0 === Tx.matcher.regexIndex ? (Bx += xx[0], 1) : (Dx = !0, 0)
          }

          function cx(xx) {
            const gx = xx[0],
              Zx = px.substring(xx.index),
              Px = lx(Tx, xx, Zx);
            if (!Px) return zp;
            const Ux = Tx;
            Tx.endScope && Tx.endScope._wrap ? (sx(), ax(gx, Tx.endScope._wrap)) : Tx.endScope && Tx.endScope._multi ? (sx(), wx(Tx.endScope, xx)) : Ux.skip ? Bx += gx : (Ux.returnEnd || Ux.excludeEnd || (Bx += gx), sx(), Ux.excludeEnd && (Bx = gx));
            do {
              Tx.scope && Hx.closeNode(), Tx.skip || Tx.subLanguage || (ex += Tx.relevance), Tx = Tx.parent
            } while (Tx !== Px.parent);
            return Px.starts && Nx(Px.starts, xx), Ux.returnEnd ? 0 : gx.length
          }
          let Yx = {};

          function qx(Zx, Ux) {
            const Fx = Ux && Ux[0];
            if (Bx += Zx, null == Fx) return sx(), 0;
            if ("vs" === Yx.type && "end" === Ux.type && Yx.index === Ux.index && "" === Fx) {
              if (Bx += px.slice(Ux.index, Ux.index + 1), !bx) {
                const px = new Error(`0 width match regex (${xx})`);
                throw px.languageName = xx, px.badRule = Yx.rule, px
              }
              return 1
            }
            if (Yx = Ux, "vs" === Ux.type) return function(xx) {
              const px = xx[0],
                Zx = xx.rule,
                Px = new gx(Zx),
                Ux = [Zx.__beforeBegin, Zx["on:begin"]];
              for (const gx of Ux)
                if (gx && (gx(xx, Px), Px.isMatchIgnored)) return Ix(px);
              return Zx.skip ? Bx += px : (Zx.excludeBegin && (Bx += px), sx(), Zx.returnBegin || Zx.excludeBegin || (Bx = px)), Nx(Zx, xx), Zx.returnBegin ? 0 : px.length
            }(Ux);
            if ("illegal" === Ux.type && !Px) {
              const xx = new Error('Illegal lexeme "' + Fx + '" for mode "' + (Tx.scope || "<unnamed>") + '"');
              throw xx.mode = Tx, xx
            }
            if ("end" === Ux.type) {
              const xx = cx(Ux);
              if (xx !== zp) return xx
            }
            if ("illegal" === Ux.type && "" === Fx) return Bx += "\n", 1;
            if (yx > 1e5 && yx > 3 * Ux.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Bx += Fx, Fx.length
          }
          const hx = nx(xx);
          if (!hx) throw Rx(Fx.replace("{}", xx)), new Error('Unknown language: "' + xx + '"');
          const ox = Pp(hx);
          let Lx = "",
            Tx = Ux || ox;
          const Cx = {},
            Hx = new kx.__emitter(kx);
          ! function() {
            const xx = [];
            for (let px = Tx; px !== hx; px = px.parent) px.scope && xx.unshift(px.scope);
            xx.forEach((xx => Hx.openNode(xx)))
          }();
          let Bx = "",
            ex = 0,
            Xx = 0,
            yx = 0,
            Dx = !1;
          try {
            if (hx.__emitTokens) hx.__emitTokens(px, Hx);
            else {
              for (Tx.matcher.considerAll();;) {
                yx++, Dx ? Dx = !1 : Tx.matcher.considerAll(), Tx.matcher.lastIndex = Xx;
                const xx = Tx.matcher.exec(px);
                if (!xx) break;
                const gx = qx(px.substring(Xx, xx.index), xx);
                Xx = xx.index + gx
              }
              qx(px.substring(Xx))
            }
            return Hx.finalize(), Lx = Hx.toHTML(), {
              language: xx,
              value: Lx,
              relevance: ex,
              illegal: !1,
              _emitter: Hx,
              _top: Tx
            }
          } catch (Jx) {
            if (Jx.message && Jx.message.includes("Illegal")) return {
              language: xx,
              value: Fp(px),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Jx.message,
                index: Xx,
                context: px.slice(Xx - 100, Xx + 100),
                mode: Jx.mode,
                resultSoFar: Lx
              },
              _emitter: Hx
            };
            if (bx) return {
              language: xx,
              value: Fp(px),
              illegal: !1,
              relevance: 0,
              errorRaised: Jx,
              _emitter: Hx,
              _top: Tx
            };
            throw Jx
          }
        }

        function dx(xx, px) {
          px = px || kx.languages || Object.keys(Zx);
          const gx = function(xx) {
              const px = {
                value: Fp(xx),
                illegal: !1,
                relevance: 0,
                _top: fx,
                _emitter: new kx.__emitter(kx)
              };
              return px._emitter.addText(xx), px
            }(xx),
            Px = px.filter(nx).filter(Lx).map((px => vx(px, xx, !1)));
          Px.unshift(gx);
          const Ux = Px.sort(((xx, px) => {
              if (xx.relevance !== px.relevance) return px.relevance - xx.relevance;
              if (xx.language && px.language) {
                if (nx(xx.language).supersetOf === px.language) return 1;
                if (nx(px.language).supersetOf === xx.language) return -1
              }
              return 0
            })),
            [bx, Fx] = Ux,
            zx = bx;
          return zx.secondBest = Fx, zx
        }

        function Yx(xx) {
          let px = null;
          const gx = function(xx) {
            let px = xx.className + " ";
            px += xx.parentNode ? xx.parentNode.className : "";
            const gx = kx.languageDetectRe.exec(px);
            if (gx) {
              const px = nx(gx[1]);
              return px || (Ax(Fx.replace("{}", gx[1])), Ax("Falling back to no-highlight mode for this block.", xx)), px ? gx[1] : "no-highlight"
            }
            return px.split(/\s+/).find((xx => Ix(xx) || nx(xx)))
          }(xx);
          if (Ix(gx)) return;
          if (Tx("before:highlightElement", {
              el: xx,
              language: gx
            }), xx.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", xx);
          if (xx.children.length > 0 && (kx.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(xx)), kx.throwUnescapedHTML)) {
            throw new bp("One of your code blocks includes unescaped HTML.", xx.innerHTML)
          }
          px = xx;
          const Zx = px.textContent,
            Ux = gx ? cx(Zx, {
              language: gx,
              ignoreIllegals: !0
            }) : dx(Zx);
          xx.innerHTML = Ux.value, xx.dataset.highlighted = "yes",
            function(xx, px, gx) {
              const Zx = px && Px[px] || gx;
              xx.classList.add("hljs"), xx.classList.add(`language-${Zx}`)
            }(xx, gx, Ux.language), xx.result = {
              language: Ux.language,
              re: Ux.relevance,
              relevance: Ux.relevance
            }, Ux.secondBest && (xx.secondBest = {
              language: Ux.secondBest.language,
              relevance: Ux.secondBest.relevance
            }), Tx("after:highlightElement", {
              el: xx,
              result: Ux,
              text: Zx
            })
        }
        let qx = !1;

        function hx() {
          if ("loading" === document.readyState) return qx || window.addEventListener("DOMContentLoaded", (function() {
            hx()
          }), !1), void(qx = !0);
          document.querySelectorAll(kx.cssSelector).forEach(Yx)
        }

        function nx(xx) {
          return xx = (xx || "").toLowerCase(), Zx[xx] || Zx[Px[xx]]
        }

        function ox(xx, px) {
          let {
            languageName: gx
          } = px;
          "string" === typeof xx && (xx = [xx]), xx.forEach((xx => {
            Px[xx.toLowerCase()] = gx
          }))
        }

        function Lx(xx) {
          const px = nx(xx);
          return px && !px.disableAutodetect
        }

        function Tx(xx, px) {
          const gx = xx;
          Ux.forEach((function(xx) {
            xx[gx] && xx[gx](px)
          }))
        }
        Object.assign(xx, {
          highlight: cx,
          highlightAuto: dx,
          highlightAll: hx,
          highlightElement: Yx,
          highlightBlock: function(xx) {
            return xp("10.7.0", "highlightBlock will be removed entirely in v12.0"), xp("10.7.0", "Please use highlightElement now."), Yx(xx)
          },
          configure: function(xx) {
            kx = fp(kx, xx)
          },
          initHighlighting: () => {
            hx(), xp("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            hx(), xp("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(px, gx) {
            let Px = null;
            try {
              Px = gx(xx)
            } catch (Ux) {
              if (Rx("Language definition for '{}' could not be registered.".replace("{}", px)), !bx) throw Ux;
              Rx(Ux), Px = fx
            }
            Px.name || (Px.name = px), Zx[px] = Px, Px.rawDefinition = gx.bind(null, xx), Px.aliases && ox(Px.aliases, {
              languageName: px
            })
          },
          unregisterLanguage: function(xx) {
            delete Zx[xx];
            for (const px of Object.keys(Px)) Px[px] === xx && delete Px[px]
          },
          listLanguages: function() {
            return Object.keys(Zx)
          },
          getLanguage: nx,
          registerAliases: ox,
          autoDetection: Lx,
          inherit: fp,
          addPlugin: function(xx) {
            ! function(xx) {
              xx["before:highlightBlock"] && !xx["before:highlightElement"] && (xx["before:highlightElement"] = px => {
                xx["before:highlightBlock"](Object.assign({
                  block: px.el
                }, px))
              }), xx["after:highlightBlock"] && !xx["after:highlightElement"] && (xx["after:highlightElement"] = px => {
                xx["after:highlightBlock"](Object.assign({
                  block: px.el
                }, px))
              })
            }(xx), Ux.push(xx)
          },
          removePlugin: function(xx) {
            const px = Ux.indexOf(xx); - 1 !== px && Ux.splice(px, 1)
          }
        }), xx.debugMode = function() {
          bx = !1
        }, xx.safeMode = function() {
          bx = !0
        }, xx.versionString = "11.11.1", xx.regex = {
          concat: Nx,
          lookahead: sx,
          either: lx,
          optional: wx,
          anyNumberOfTimes: ax
        };
        for (const gx in tx) "object" === typeof tx[gx] && px(tx[gx]);
        return Object.assign(xx, tx), xx
      },
      sp = kp({});
    sp.newInstance = () => kp({}), xx.exports = sp, sp.HighlightJS = sp, sp.default = sp
  },
  6736: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    const Zx = gx(6744)
  },
  6752: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx
    });
    const Zx = "[A-Za-z$_][0-9A-Za-z$_]*",
      Px = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ux = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Fx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      zx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      kx = [].concat(fx, bx, Fx);

    function sx(xx) {
      const px = xx.regex,
        gx = Zx,
        sx = "<>",
        ax = "</>",
        wx = {
          vs: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, px) => {
            const gx = xx[0].length + xx.index,
              Zx = xx.input[gx];
            if ("<" === Zx || "," === Zx) return void px.ignoreMatch();
            let Px;
            ">" === Zx && (((xx, px) => {
              let {
                after: gx
              } = px;
              const Zx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(Zx, gx)
            })(xx, {
              after: gx
            }) || px.ignoreMatch());
            const Ux = xx.input.substring(gx);
            ((Px = Ux.match(/^\s*=/)) || (Px = Ux.match(/^\s+extends\s+/)) && 0 === Px.index) && px.ignoreMatch()
          }
        },
        Nx = {
          $pattern: Zx,
          keyword: Px,
          literal: Ux,
          built_in: kx,
          "variable.language": zx
        },
        lx = "[0-9](_?[0-9])*",
        Ix = `\\.(${lx})`,
        cx = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vx = {
          className: "number",
          variants: [{
            vs: `(\\b(${cx})((${Ix})|\\.)?|(${Ix}))[eE][+-]?(${lx})\\b`
          }, {
            vs: `\\b(${cx})\\b((${Ix})\\b|\\.)?|(${Ix})\\b`
          }, {
            vs: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vs: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vs: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vs: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vs: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        dx = {
          className: "subst",
          vs: "\\$\\{",
          end: "\\}",
          keywords: Nx,
          contains: []
        },
        Yx = {
          vs: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "xml"
          }
        },
        qx = {
          vs: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "css"
          }
        },
        hx = {
          vs: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "graphql"
          }
        },
        nx = {
          className: "string",
          vs: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, dx]
        },
        ox = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vs: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vs: "@[A-Za-z]+"
              }, {
                className: "type",
                vs: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vs: gx + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vs: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        Lx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, Yx, qx, hx, nx, {
          match: /\$\d+/
        }, vx];
      dx.contains = Lx.concat({
        vs: /\{/,
        end: /\}/,
        keywords: Nx,
        contains: ["self"].concat(Lx)
      });
      const Tx = [].concat(ox, dx.contains),
        Cx = Tx.concat([{
          vs: /(\s*)\(/,
          end: /\)/,
          keywords: Nx,
          contains: ["self"].concat(Tx)
        }]),
        Hx = {
          className: "params",
          vs: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Nx,
          contains: Cx
        },
        Bx = {
          variants: [{
            match: [/class/, /\s+/, gx, /\s+/, /extends/, /\s+/, px.concat(gx, "(", px.concat(/\./, gx), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, gx],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ex = {
          relevance: 0,
          match: px.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bx, ...Fx]
          }
        },
        Xx = {
          variants: [{
            match: [/function/, /\s+/, gx, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Hx],
          illegal: /%/
        };
      const yx = {
        match: px.concat(/\b/, (Dx = [...fx, "super", "import"].map((xx => `${xx}\\s*\\(`)), px.concat("(?!", Dx.join("|"), ")")), gx, px.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Dx;
      const Jx = {
          vs: px.concat(/\./, px.lookahead(px.concat(gx, /(?![0-9A-Za-z$_(])/))),
          end: gx,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Qx = {
          match: [/get|set/, /\s+/, gx, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vs: /\(\)/
          }, Hx]
        },
        Kx = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Wx = {
          match: [/const|var|let/, /\s+/, gx, /\s*/, /=\s*/, /(async\s*)?/, px.lookahead(Kx)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Hx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Nx,
        exports: {
          PARAMS_CONTAINS: Cx,
          CLASS_REFERENCE: ex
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
          vs: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, Yx, qx, hx, nx, ox, {
          match: /\$\d+/
        }, vx, ex, {
          scope: "attr",
          match: gx + px.lookahead(":"),
          relevance: 0
        }, Wx, {
          vs: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ox, xx.REGEXP_MODE, {
            className: "function",
            vs: Kx,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vs: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vs: /\(\s*\)/,
                skip: !0
              }, {
                vs: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Nx,
                contains: Cx
              }]
            }]
          }, {
            vs: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vs: sx,
              end: ax
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vs: wx.vs,
              "on:begin": wx.isTrulyOpeningTag,
              end: wx.end
            }],
            subLanguage: "xml",
            contains: [{
              vs: wx.vs,
              end: wx.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Xx, {
          beginKeywords: "while if switch catch for"
        }, {
          vs: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hx, xx.inherit(xx.TITLE_MODE, {
            vs: gx,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Jx, {
          match: "\\$" + gx,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hx]
        }, yx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Bx, Qx, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6761: (xx, px, gx) => {
    gx.d(px, {
      b: () => ax
    });
    const Zx = "[A-Za-z$_][0-9A-Za-z$_]*",
      Px = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ux = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      bx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Fx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      zx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      kx = [].concat(fx, bx, Fx);

    function sx(xx) {
      const px = xx.regex,
        gx = Zx,
        sx = "<>",
        ax = "</>",
        wx = {
          vs: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (xx, px) => {
            const gx = xx[0].length + xx.index,
              Zx = xx.input[gx];
            if ("<" === Zx || "," === Zx) return void px.ignoreMatch();
            let Px;
            ">" === Zx && (((xx, px) => {
              let {
                after: gx
              } = px;
              const Zx = "</" + xx[0].slice(1);
              return -1 !== xx.input.indexOf(Zx, gx)
            })(xx, {
              after: gx
            }) || px.ignoreMatch());
            const Ux = xx.input.substring(gx);
            ((Px = Ux.match(/^\s*=/)) || (Px = Ux.match(/^\s+extends\s+/)) && 0 === Px.index) && px.ignoreMatch()
          }
        },
        Nx = {
          $pattern: Zx,
          keyword: Px,
          literal: Ux,
          built_in: kx,
          "variable.language": zx
        },
        lx = "[0-9](_?[0-9])*",
        Ix = `\\.(${lx})`,
        cx = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vx = {
          className: "number",
          variants: [{
            vs: `(\\b(${cx})((${Ix})|\\.)?|(${Ix}))[eE][+-]?(${lx})\\b`
          }, {
            vs: `\\b(${cx})\\b((${Ix})\\b|\\.)?|(${Ix})\\b`
          }, {
            vs: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            vs: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            vs: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            vs: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            vs: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        dx = {
          className: "subst",
          vs: "\\$\\{",
          end: "\\}",
          keywords: Nx,
          contains: []
        },
        Yx = {
          vs: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "xml"
          }
        },
        qx = {
          vs: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "css"
          }
        },
        hx = {
          vs: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [xx.BACKSLASH_ESCAPE, dx],
            subLanguage: "graphql"
          }
        },
        nx = {
          className: "string",
          vs: "`",
          end: "`",
          contains: [xx.BACKSLASH_ESCAPE, dx]
        },
        ox = {
          className: "comment",
          variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              vs: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                vs: "@[A-Za-z]+"
              }, {
                className: "type",
                vs: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                vs: gx + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                vs: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), xx.C_BLOCK_COMMENT_MODE, xx.C_LINE_COMMENT_MODE]
        },
        Lx = [xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, Yx, qx, hx, nx, {
          match: /\$\d+/
        }, vx];
      dx.contains = Lx.concat({
        vs: /\{/,
        end: /\}/,
        keywords: Nx,
        contains: ["self"].concat(Lx)
      });
      const Tx = [].concat(ox, dx.contains),
        Cx = Tx.concat([{
          vs: /(\s*)\(/,
          end: /\)/,
          keywords: Nx,
          contains: ["self"].concat(Tx)
        }]),
        Hx = {
          className: "params",
          vs: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Nx,
          contains: Cx
        },
        Bx = {
          variants: [{
            match: [/class/, /\s+/, gx, /\s+/, /extends/, /\s+/, px.concat(gx, "(", px.concat(/\./, gx), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, gx],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        ex = {
          relevance: 0,
          match: px.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...bx, ...Fx]
          }
        },
        Xx = {
          variants: [{
            match: [/function/, /\s+/, gx, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Hx],
          illegal: /%/
        };
      const yx = {
        match: px.concat(/\b/, (Dx = [...fx, "super", "import"].map((xx => `${xx}\\s*\\(`)), px.concat("(?!", Dx.join("|"), ")")), gx, px.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Dx;
      const Jx = {
          vs: px.concat(/\./, px.lookahead(px.concat(gx, /(?![0-9A-Za-z$_(])/))),
          end: gx,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Qx = {
          match: [/get|set/, /\s+/, gx, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            vs: /\(\)/
          }, Hx]
        },
        Kx = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Wx = {
          match: [/const|var|let/, /\s+/, gx, /\s*/, /=\s*/, /(async\s*)?/, px.lookahead(Kx)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Hx]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Nx,
        exports: {
          PARAMS_CONTAINS: Cx,
          CLASS_REFERENCE: ex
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
          vs: /^\s*['"]use (strict|asm)['"]/
        }, xx.APOS_STRING_MODE, xx.QUOTE_STRING_MODE, Yx, qx, hx, nx, ox, {
          match: /\$\d+/
        }, vx, ex, {
          scope: "attr",
          match: gx + px.lookahead(":"),
          relevance: 0
        }, Wx, {
          vs: "(" + xx.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [ox, xx.REGEXP_MODE, {
            className: "function",
            vs: Kx,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                vs: xx.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                vs: /\(\s*\)/,
                skip: !0
              }, {
                vs: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Nx,
                contains: Cx
              }]
            }]
          }, {
            vs: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              vs: sx,
              end: ax
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              vs: wx.vs,
              "on:begin": wx.isTrulyOpeningTag,
              end: wx.end
            }],
            subLanguage: "xml",
            contains: [{
              vs: wx.vs,
              end: wx.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Xx, {
          beginKeywords: "while if switch catch for"
        }, {
          vs: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Hx, xx.inherit(xx.TITLE_MODE, {
            vs: gx,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Jx, {
          match: "\\$" + gx,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Hx]
        }, yx, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Bx, Qx, {
          match: /\$[(.]/
        }]
      }
    }

    function ax(xx) {
      const px = xx.regex,
        gx = sx(xx),
        bx = Zx,
        Fx = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        fx = {
          vs: [/namespace/, /\s+/, xx.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ax = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Fx
          },
          contains: [gx.exports.CLASS_REFERENCE]
        },
        wx = {
          $pattern: Zx,
          keyword: Px.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Ux,
          built_in: kx.concat(Fx),
          "variable.language": zx
        },
        Nx = {
          className: "meta",
          vs: "@" + bx
        },
        lx = (xx, px, gx) => {
          const Zx = xx.contains.findIndex((xx => xx.label === px));
          if (-1 === Zx) throw new Error("can not find mode to replace");
          xx.contains.splice(Zx, 1, gx)
        };
      Object.assign(gx.keywords, wx), gx.exports.PARAMS_CONTAINS.push(Nx);
      const Ix = gx.contains.find((xx => "attr" === xx.scope)),
        cx = Object.assign({}, Ix, {
          match: px.concat(bx, px.lookahead(/\s*\?:/))
        });
      gx.exports.PARAMS_CONTAINS.push([gx.exports.CLASS_REFERENCE, Ix, cx]), gx.contains = gx.contains.concat([Nx, fx, ax, cx]), lx(gx, "shebang", xx.SHEBANG()), lx(gx, "use_strict", {
        className: "meta",
        relevance: 10,
        vs: /^\s*['"]use strict['"]/
      });
      return gx.contains.find((xx => "func.def" === xx.label)).relevance = 0, Object.assign(gx, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), gx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);