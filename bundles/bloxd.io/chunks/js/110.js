export const id = 110;
export const ids = [110];
export const modules = {
  7393: YY => {
    function QY(YY) {
      return YY instanceof Map ? YY.clear = YY.delete = YY.set = function() {
        throw new Error("map is read-only")
      } : YY instanceof Set && (YY.add = YY.clear = YY.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(YY), Object.getOwnPropertyNames(YY).forEach((bY => {
        const lY = YY[bY],
          HY = typeof lY;
        "object" !== HY && "function" !== HY || Object.isFrozen(lY) || QY(lY)
      })), YY
    }
    class bY {
      constructor(YY) {
        void 0 === YY.data && (YY.data = {}), this.data = YY.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function lY(YY) {
      return YY.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function HY(YY) {
      const QY = Object.create(null);
      for (const vY in YY) QY[vY] = YY[vY];
      for (var bY = arguments.length, lY = new Array(bY > 1 ? bY - 1 : 0), HY = 1; HY < bY; HY++) lY[HY - 1] = arguments[HY];
      return lY.forEach((function(YY) {
        for (const bY in YY) QY[bY] = YY[bY]
      })), QY
    }
    const vY = YY => !!YY.scope;
    class qY {
      constructor(YY, QY) {
        this.buffer = "", this.classPrefix = QY.classPrefix, YY.walk(this)
      }
      addText(YY) {
        this.buffer += lY(YY)
      }
      openNode(YY) {
        if (!vY(YY)) return;
        const QY = ((YY, QY) => {
          let {
            prefix: bY
          } = QY;
          if (YY.startsWith("language:")) return YY.replace("language:", "language-");
          if (YY.includes(".")) {
            const QY = YY.split(".");
            return [`${bY}${QY.shift()}`, ...QY.map(((YY, QY) => `${YY}${"_".repeat(QY+1)}`))].join(" ")
          }
          return `${bY}${YY}`
        })(YY.scope, {
          prefix: this.classPrefix
        });
        this.span(QY)
      }
      closeNode(YY) {
        vY(YY) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(YY) {
        this.buffer += `<span class="${YY}">`
      }
    }
    const BY = function() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const QY = {
        children: []
      };
      return Object.assign(QY, YY), QY
    };
    class VY {
      constructor() {
        this.mD = BY(), this.stack = [this.mD]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.mD
      }
      add(YY) {
        this.top.children.push(YY)
      }
      openNode(YY) {
        const QY = BY({
          scope: YY
        });
        this.add(QY), this.stack.push(QY)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.mD, null, 4)
      }
      walk(YY) {
        return this.constructor._walk(YY, this.mD)
      }
      static _walk(YY, QY) {
        return "string" === typeof QY ? YY.addText(QY) : QY.children && (YY.openNode(QY), QY.children.forEach((QY => this._walk(YY, QY))), YY.closeNode(QY)), YY
      }
      static _collapse(YY) {
        "string" !== typeof YY && YY.children && (YY.children.every((YY => "string" === typeof YY)) ? YY.children = [YY.children.join("")] : YY.children.forEach((YY => {
          VY._collapse(YY)
        })))
      }
    }
    class yY extends VY {
      constructor(YY) {
        super(), this.options = YY
      }
      addText(YY) {
        "" !== YY && this.add(YY)
      }
      startScope(YY) {
        this.openNode(YY)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(YY, QY) {
        const bY = YY.root;
        QY && (bY.scope = `language:${QY}`), this.add(bY)
      }
      toHTML() {
        return new qY(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function pY(YY) {
      return YY ? "string" === typeof YY ? YY : YY.source : null
    }

    function ZY(YY) {
      return oY("(?=", YY, ")")
    }

    function fY(YY) {
      return oY("(?:", YY, ")*")
    }

    function CY(YY) {
      return oY("(?:", YY, ")?")
    }

    function oY() {
      for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
      return QY.map((YY => pY(YY))).join("")
    }

    function FY() {
      for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
      const lY = function(YY) {
        const QY = YY[YY.length - 1];
        return "object" === typeof QY && QY.constructor === Object ? (YY.splice(YY.length - 1, 1), QY) : {}
      }(QY);
      return "(" + (lY.capture ? "" : "?:") + QY.map((YY => pY(YY))).join("|") + ")"
    }

    function xY(YY) {
      return new RegExp(YY.toString() + "|").exec("").length - 1
    }
    const KY = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function eY(YY, QY) {
      let {
        joinWith: bY
      } = QY, lY = 0;
      return YY.map((YY => {
        lY += 1;
        const QY = lY;
        let bY = pY(YY),
          HY = "";
        for (; bY.length > 0;) {
          const YY = KY.exec(bY);
          if (!YY) {
            HY += bY;
            break
          }
          HY += bY.substring(0, YY.index), bY = bY.substring(YY.index + YY[0].length), "\\" === YY[0][0] && YY[1] ? HY += "\\" + String(Number(YY[1]) + QY) : (HY += YY[0], "(" === YY[0] && lY++)
        }
        return HY
      })).map((YY => `(${YY})`)).join(bY)
    }
    const DY = "[a-zA-Z]\\w*",
      GY = "[a-zA-Z_]\\w*",
      AY = "\\b\\d+(\\.\\d+)?",
      LY = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      mY = "\\b(0b[01]+)",
      PY = {
        CZ: "\\\\[\\s\\S]",
        relevance: 0
      },
      rY = {
        scope: "string",
        CZ: "'",
        end: "'",
        illegal: "\\n",
        contains: [PY]
      },
      jY = {
        scope: "string",
        CZ: '"',
        end: '"',
        illegal: "\\n",
        contains: [PY]
      },
      cY = function(YY, QY) {
        const bY = HY({
          scope: "comment",
          CZ: YY,
          end: QY,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        bY.contains.push({
          scope: "doctag",
          CZ: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const lY = FY("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return bY.contains.push({
          CZ: oY(/[ ]+/, "(", lY, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), bY
      },
      hY = cY("//", "$"),
      wY = cY("/\\*", "\\*/"),
      dY = cY("#", "$"),
      gY = {
        scope: "number",
        CZ: AY,
        relevance: 0
      },
      zY = {
        scope: "number",
        CZ: LY,
        relevance: 0
      },
      iY = {
        scope: "number",
        CZ: mY,
        relevance: 0
      },
      uY = {
        scope: "regexp",
        CZ: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [PY, {
          CZ: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [PY]
        }]
      },
      OY = {
        scope: "title",
        CZ: DY,
        relevance: 0
      },
      WY = {
        scope: "title",
        CZ: GY,
        relevance: 0
      },
      tY = {
        CZ: "\\.\\s*" + GY,
        relevance: 0
      };
    var EY = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: rY,
      BACKSLASH_ESCAPE: PY,
      BINARY_NUMBER_MODE: iY,
      BINARY_NUMBER_RE: mY,
      COMMENT: cY,
      C_BLOCK_COMMENT_MODE: wY,
      C_LINE_COMMENT_MODE: hY,
      C_NUMBER_MODE: zY,
      C_NUMBER_RE: LY,
      END_SAME_AS_BEGIN: function(YY) {
        return Object.assign(YY, {
          "on:begin": (YY, QY) => {
            QY.data._beginMatch = YY[1]
          },
          "on:end": (YY, QY) => {
            QY.data._beginMatch !== YY[1] && QY.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: dY,
      IDENT_RE: DY,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: tY,
      NUMBER_MODE: gY,
      NUMBER_RE: AY,
      PHRASAL_WORDS_MODE: {
        CZ: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: jY,
      REGEXP_MODE: uY,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const QY = /^#![ ]*\//;
        return YY.binary && (YY.CZ = oY(QY, /.*\b/, YY.binary, /\b.*/)), HY({
          scope: "meta",
          CZ: QY,
          end: /$/,
          relevance: 0,
          "on:begin": (YY, QY) => {
            0 !== YY.index && QY.ignoreMatch()
          }
        }, YY)
      },
      TITLE_MODE: OY,
      UNDERSCORE_IDENT_RE: GY,
      UNDERSCORE_TITLE_MODE: WY
    });

    function UY(YY, QY) {
      "." === YY.input[YY.index - 1] && QY.ignoreMatch()
    }

    function NY(YY, QY) {
      void 0 !== YY.className && (YY.scope = YY.className, delete YY.className)
    }

    function IY(YY, QY) {
      QY && YY.beginKeywords && (YY.CZ = "\\b(" + YY.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", YY.__beforeBegin = UY, YY.keywords = YY.keywords || YY.beginKeywords, delete YY.beginKeywords, void 0 === YY.relevance && (YY.relevance = 0))
    }

    function sY(YY, QY) {
      Array.isArray(YY.illegal) && (YY.illegal = FY(...YY.illegal))
    }

    function nY(YY, QY) {
      if (YY.match) {
        if (YY.CZ || YY.end) throw new Error("begin & end are not supported with match");
        YY.CZ = YY.match, delete YY.match
      }
    }

    function MY(YY, QY) {
      void 0 === YY.relevance && (YY.relevance = 1)
    }
    const aY = (YY, QY) => {
        if (!YY.beforeMatch) return;
        if (YY.starts) throw new Error("beforeMatch cannot be used with starts");
        const bY = Object.assign({}, YY);
        Object.keys(YY).forEach((QY => {
          delete YY[QY]
        })), YY.keywords = bY.keywords, YY.CZ = oY(bY.beforeMatch, ZY(bY.CZ)), YY.starts = {
          relevance: 0,
          contains: [Object.assign(bY, {
            endsParent: !0
          })]
        }, YY.relevance = 0, delete bY.beforeMatch
      },
      XY = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function TY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const lY = Object.create(null);
      return "string" === typeof YY ? HY(bY, YY.split(" ")) : Array.isArray(YY) ? HY(bY, YY) : Object.keys(YY).forEach((function(bY) {
        Object.assign(lY, TY(YY[bY], QY, bY))
      })), lY;

      function HY(YY, bY) {
        QY && (bY = bY.map((YY => YY.toLowerCase()))), bY.forEach((function(QY) {
          const bY = QY.split("|");
          lY[bY[0]] = [YY, RY(bY[0], bY[1])]
        }))
      }
    }

    function RY(YY, QY) {
      return QY ? Number(QY) : function(YY) {
        return XY.includes(YY.toLowerCase())
      }(YY) ? 0 : 1
    }
    const SY = {},
      JY = YY => {
        console.error(YY)
      },
      kY = function(YY) {
        for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
        console.log(`WARN: ${YY}`, ...bY)
      },
      YQ = (YY, QY) => {
        SY[`${YY}/${QY}`] || (console.log(`Deprecated as of ${YY}. ${QY}`), SY[`${YY}/${QY}`] = !0)
      },
      QQ = new Error;

    function bQ(YY, QY, bY) {
      let {
        key: lY
      } = bY, HY = 0;
      const vY = YY[lY],
        qY = {},
        BY = {};
      for (let VY = 1; VY <= QY.length; VY++) BY[VY + HY] = vY[VY], qY[VY + HY] = !0, HY += xY(QY[VY - 1]);
      YY[lY] = BY, YY[lY]._emit = qY, YY[lY]._multi = !0
    }

    function lQ(YY) {
      ! function(YY) {
        YY.scope && "object" === typeof YY.scope && null !== YY.scope && (YY.beginScope = YY.scope, delete YY.scope)
      }(YY), "string" === typeof YY.beginScope && (YY.beginScope = {
          _wrap: YY.beginScope
        }), "string" === typeof YY.endScope && (YY.endScope = {
          _wrap: YY.endScope
        }),
        function(YY) {
          if (Array.isArray(YY.CZ)) {
            if (YY.skip || YY.excludeBegin || YY.returnBegin) throw JY("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), QQ;
            if ("object" !== typeof YY.beginScope || null === YY.beginScope) throw JY("beginScope must be object"), QQ;
            bQ(YY, YY.CZ, {
              key: "beginScope"
            }), YY.CZ = eY(YY.CZ, {
              joinWith: ""
            })
          }
        }(YY),
        function(YY) {
          if (Array.isArray(YY.end)) {
            if (YY.skip || YY.excludeEnd || YY.returnEnd) throw JY("skip, excludeEnd, returnEnd not compatible with endScope: {}"), QQ;
            if ("object" !== typeof YY.endScope || null === YY.endScope) throw JY("endScope must be object"), QQ;
            bQ(YY, YY.end, {
              key: "endScope"
            }), YY.end = eY(YY.end, {
              joinWith: ""
            })
          }
        }(YY)
    }

    function HQ(YY) {
      function QY(QY, bY) {
        return new RegExp(pY(QY), "m" + (YY.case_insensitive ? "i" : "") + (YY.unicodeRegex ? "u" : "") + (bY ? "g" : ""))
      }
      class bY {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(YY, QY) {
          QY.position = this.position++, this.matchIndexes[this.matchAt] = QY, this.regexes.push([QY, YY]), this.matchAt += xY(YY) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const YY = this.regexes.map((YY => YY[1]));
          this.matcherRe = QY(eY(YY, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(YY) {
          this.matcherRe.lastIndex = this.lastIndex;
          const QY = this.matcherRe.exec(YY);
          if (!QY) return null;
          const bY = QY.findIndex(((YY, QY) => QY > 0 && void 0 !== YY)),
            lY = this.matchIndexes[bY];
          return QY.splice(0, bY), Object.assign(QY, lY)
        }
      }
      class lY {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(YY) {
          if (this.multiRegexes[YY]) return this.multiRegexes[YY];
          const QY = new bY;
          return this.rules.slice(YY).forEach((YY => {
            let [bY, lY] = YY;
            return QY.addRule(bY, lY)
          })), QY.compile(), this.multiRegexes[YY] = QY, QY
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(YY, QY) {
          this.rules.push([YY, QY]), "CZ" === QY.type && this.count++
        }
        exec(YY) {
          const QY = this.getMatcher(this.regexIndex);
          QY.lastIndex = this.lastIndex;
          let bY = QY.exec(YY);
          if (this.resumingScanAtSamePosition())
            if (bY && bY.index === this.lastIndex);
            else {
              const QY = this.getMatcher(0);
              QY.lastIndex = this.lastIndex + 1, bY = QY.exec(YY)
            } return bY && (this.regexIndex += bY.position + 1, this.regexIndex === this.count && this.considerAll()), bY
        }
      }
      if (YY.compilerExtensions || (YY.compilerExtensions = []), YY.contains && YY.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return YY.classNameAliases = HY(YY.classNameAliases || {}),
        function bY(vY, qY) {
          const BY = vY;
          if (vY.isCompiled) return BY;
          [NY, nY, lQ, aY].forEach((YY => YY(vY, qY))), YY.compilerExtensions.forEach((YY => YY(vY, qY))), vY.__beforeBegin = null, [IY, sY, MY].forEach((YY => YY(vY, qY))), vY.isCompiled = !0;
          let VY = null;
          return "object" === typeof vY.keywords && vY.keywords.$pattern && (vY.keywords = Object.assign({}, vY.keywords), VY = vY.keywords.$pattern, delete vY.keywords.$pattern), VY = VY || /\w+/, vY.keywords && (vY.keywords = TY(vY.keywords, YY.case_insensitive)), BY.keywordPatternRe = QY(VY, !0), qY && (vY.CZ || (vY.CZ = /\B|\b/), BY.beginRe = QY(BY.CZ), vY.end || vY.endsWithParent || (vY.end = /\B|\b/), vY.end && (BY.endRe = QY(BY.end)), BY.terminatorEnd = pY(BY.end) || "", vY.endsWithParent && qY.terminatorEnd && (BY.terminatorEnd += (vY.end ? "|" : "") + qY.terminatorEnd)), vY.illegal && (BY.illegalRe = QY(vY.illegal)), vY.contains || (vY.contains = []), vY.contains = [].concat(...vY.contains.map((function(YY) {
            return function(YY) {
              YY.variants && !YY.cachedVariants && (YY.cachedVariants = YY.variants.map((function(QY) {
                return HY(YY, {
                  variants: null
                }, QY)
              })));
              if (YY.cachedVariants) return YY.cachedVariants;
              if (vQ(YY)) return HY(YY, {
                starts: YY.starts ? HY(YY.starts) : null
              });
              if (Object.isFrozen(YY)) return HY(YY);
              return YY
            }("self" === YY ? vY : YY)
          }))), vY.contains.forEach((function(YY) {
            bY(YY, BY)
          })), vY.starts && bY(vY.starts, qY), BY.matcher = function(YY) {
            const QY = new lY;
            return YY.contains.forEach((YY => QY.addRule(YY.CZ, {
              rule: YY,
              type: "CZ"
            }))), YY.terminatorEnd && QY.addRule(YY.terminatorEnd, {
              type: "end"
            }), YY.illegal && QY.addRule(YY.illegal, {
              type: "illegal"
            }), QY
          }(BY), BY
        }(YY)
    }

    function vQ(YY) {
      return !!YY && (YY.endsWithParent || vQ(YY.starts))
    }
    class qQ extends Error {
      constructor(YY, QY) {
        super(YY), this.name = "HTMLInjectionError", this.html = QY
      }
    }
    const BQ = lY,
      VQ = HY,
      yQ = Symbol("nomatch"),
      pQ = function(YY) {
        const lY = Object.create(null),
          HY = Object.create(null),
          vY = [];
        let qY = !0;
        const BY = "Could not find the language '{}', did you forget to load/include a language module?",
          VY = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let pY = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: yY
        };

        function xY(YY) {
          return pY.noHighlightRe.test(YY)
        }

        function KY(YY, QY, bY) {
          let lY = "",
            HY = "";
          "object" === typeof QY ? (lY = YY, bY = QY.ignoreIllegals, HY = QY.language) : (YQ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), YQ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), HY = YY, lY = QY), void 0 === bY && (bY = !0);
          const vY = {
            code: lY,
            language: HY
          };
          jY("before:highlight", vY);
          const qY = vY.result ? vY.result : eY(vY.language, vY.code, bY);
          return qY.code = vY.code, jY("after:highlight", qY), qY
        }

        function eY(YY, QY, HY, vY) {
          const VY = Object.create(null);

          function yY() {
            if (!jY.keywords) return void hY.addText(wY);
            let YY = 0;
            jY.keywordPatternRe.lastIndex = 0;
            let QY = jY.keywordPatternRe.exec(wY),
              bY = "";
            for (; QY;) {
              bY += wY.substring(YY, QY.index);
              const HY = LY.case_insensitive ? QY[0].toLowerCase() : QY[0],
                vY = (lY = HY, jY.keywords[lY]);
              if (vY) {
                const [YY, lY] = vY;
                if (hY.addText(bY), bY = "", VY[HY] = (VY[HY] || 0) + 1, VY[HY] <= 7 && (dY += lY), YY.startsWith("_")) bY += QY[0];
                else {
                  const bY = LY.classNameAliases[YY] || YY;
                  fY(QY[0], bY)
                }
              } else bY += QY[0];
              YY = jY.keywordPatternRe.lastIndex, QY = jY.keywordPatternRe.exec(wY)
            }
            var lY;
            bY += wY.substring(YY), hY.addText(bY)
          }

          function ZY() {
            null != jY.subLanguage ? function() {
              if ("" === wY) return;
              let YY = null;
              if ("string" === typeof jY.subLanguage) {
                if (!lY[jY.subLanguage]) return void hY.addText(wY);
                YY = eY(jY.subLanguage, wY, !0, cY[jY.subLanguage]), cY[jY.subLanguage] = YY._top
              } else YY = DY(wY, jY.subLanguage.length ? jY.subLanguage : null);
              jY.relevance > 0 && (dY += YY.relevance), hY.__addSublanguage(YY._emitter, YY.language)
            }() : yY(), wY = ""
          }

          function fY(YY, QY) {
            "" !== YY && (hY.startScope(QY), hY.addText(YY), hY.endScope())
          }

          function CY(YY, QY) {
            let bY = 1;
            const lY = QY.length - 1;
            for (; bY <= lY;) {
              if (!YY._emit[bY]) {
                bY++;
                continue
              }
              const lY = LY.classNameAliases[YY[bY]] || YY[bY],
                HY = QY[bY];
              lY ? fY(HY, lY) : (wY = HY, yY(), wY = ""), bY++
            }
          }

          function oY(YY, QY) {
            return YY.scope && "string" === typeof YY.scope && hY.openNode(LY.classNameAliases[YY.scope] || YY.scope), YY.beginScope && (YY.beginScope._wrap ? (fY(wY, LY.classNameAliases[YY.beginScope._wrap] || YY.beginScope._wrap), wY = "") : YY.beginScope._multi && (CY(YY.beginScope, QY), wY = "")), jY = Object.create(YY, {
              parent: {
                value: jY
              }
            }), jY
          }

          function FY(YY, QY, lY) {
            let HY = function(YY, QY) {
              const bY = YY && YY.exec(QY);
              return bY && 0 === bY.index
            }(YY.endRe, lY);
            if (HY) {
              if (YY["on:end"]) {
                const lY = new bY(YY);
                YY["on:end"](QY, lY), lY.isMatchIgnored && (HY = !1)
              }
              if (HY) {
                for (; YY.endsParent && YY.parent;) YY = YY.parent;
                return YY
              }
            }
            if (YY.endsWithParent) return FY(YY.parent, QY, lY)
          }

          function xY(YY) {
            return 0 === jY.matcher.regexIndex ? (wY += YY[0], 1) : (iY = !0, 0)
          }

          function KY(YY) {
            const bY = YY[0],
              lY = QY.substring(YY.index),
              HY = FY(jY, YY, lY);
            if (!HY) return yQ;
            const vY = jY;
            jY.endScope && jY.endScope._wrap ? (ZY(), fY(bY, jY.endScope._wrap)) : jY.endScope && jY.endScope._multi ? (ZY(), CY(jY.endScope, YY)) : vY.skip ? wY += bY : (vY.returnEnd || vY.excludeEnd || (wY += bY), ZY(), vY.excludeEnd && (wY = bY));
            do {
              jY.scope && hY.closeNode(), jY.skip || jY.subLanguage || (dY += jY.relevance), jY = jY.parent
            } while (jY !== HY.parent);
            return HY.starts && oY(HY.starts, YY), vY.returnEnd ? 0 : bY.length
          }
          let GY = {};

          function AY(lY, vY) {
            const BY = vY && vY[0];
            if (wY += lY, null == BY) return ZY(), 0;
            if ("CZ" === GY.type && "end" === vY.type && GY.index === vY.index && "" === BY) {
              if (wY += QY.slice(vY.index, vY.index + 1), !qY) {
                const QY = new Error(`0 width match regex (${YY})`);
                throw QY.languageName = YY, QY.badRule = GY.rule, QY
              }
              return 1
            }
            if (GY = vY, "CZ" === vY.type) return function(YY) {
              const QY = YY[0],
                lY = YY.rule,
                HY = new bY(lY),
                vY = [lY.__beforeBegin, lY["on:begin"]];
              for (const bY of vY)
                if (bY && (bY(YY, HY), HY.isMatchIgnored)) return xY(QY);
              return lY.skip ? wY += QY : (lY.excludeBegin && (wY += QY), ZY(), lY.returnBegin || lY.excludeBegin || (wY = QY)), oY(lY, YY), lY.returnBegin ? 0 : QY.length
            }(vY);
            if ("illegal" === vY.type && !HY) {
              const YY = new Error('Illegal lexeme "' + BY + '" for mode "' + (jY.scope || "<unnamed>") + '"');
              throw YY.mode = jY, YY
            }
            if ("end" === vY.type) {
              const YY = KY(vY);
              if (YY !== yQ) return YY
            }
            if ("illegal" === vY.type && "" === BY) return wY += "\n", 1;
            if (zY > 1e5 && zY > 3 * vY.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return wY += BY, BY.length
          }
          const LY = mY(YY);
          if (!LY) throw JY(BY.replace("{}", YY)), new Error('Unknown language: "' + YY + '"');
          const PY = HQ(LY);
          let rY = "",
            jY = vY || PY;
          const cY = {},
            hY = new pY.__emitter(pY);
          ! function() {
            const YY = [];
            for (let QY = jY; QY !== LY; QY = QY.parent) QY.scope && YY.unshift(QY.scope);
            YY.forEach((YY => hY.openNode(YY)))
          }();
          let wY = "",
            dY = 0,
            gY = 0,
            zY = 0,
            iY = !1;
          try {
            if (LY.__emitTokens) LY.__emitTokens(QY, hY);
            else {
              for (jY.matcher.considerAll();;) {
                zY++, iY ? iY = !1 : jY.matcher.considerAll(), jY.matcher.lastIndex = gY;
                const YY = jY.matcher.exec(QY);
                if (!YY) break;
                const bY = AY(QY.substring(gY, YY.index), YY);
                gY = YY.index + bY
              }
              AY(QY.substring(gY))
            }
            return hY.finalize(), rY = hY.toHTML(), {
              language: YY,
              value: rY,
              relevance: dY,
              illegal: !1,
              _emitter: hY,
              _top: jY
            }
          } catch (uY) {
            if (uY.message && uY.message.includes("Illegal")) return {
              language: YY,
              value: BQ(QY),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: uY.message,
                index: gY,
                context: QY.slice(gY - 100, gY + 100),
                mode: uY.mode,
                resultSoFar: rY
              },
              _emitter: hY
            };
            if (qY) return {
              language: YY,
              value: BQ(QY),
              illegal: !1,
              relevance: 0,
              errorRaised: uY,
              _emitter: hY,
              _top: jY
            };
            throw uY
          }
        }

        function DY(YY, QY) {
          QY = QY || pY.languages || Object.keys(lY);
          const bY = function(YY) {
              const QY = {
                value: BQ(YY),
                illegal: !1,
                relevance: 0,
                _top: VY,
                _emitter: new pY.__emitter(pY)
              };
              return QY._emitter.addText(YY), QY
            }(YY),
            HY = QY.filter(mY).filter(rY).map((QY => eY(QY, YY, !1)));
          HY.unshift(bY);
          const vY = HY.sort(((YY, QY) => {
              if (YY.relevance !== QY.relevance) return QY.relevance - YY.relevance;
              if (YY.language && QY.language) {
                if (mY(YY.language).supersetOf === QY.language) return 1;
                if (mY(QY.language).supersetOf === YY.language) return -1
              }
              return 0
            })),
            [qY, BY] = vY,
            yY = qY;
          return yY.secondBest = BY, yY
        }

        function GY(YY) {
          let QY = null;
          const bY = function(YY) {
            let QY = YY.className + " ";
            QY += YY.parentNode ? YY.parentNode.className : "";
            const bY = pY.languageDetectRe.exec(QY);
            if (bY) {
              const QY = mY(bY[1]);
              return QY || (kY(BY.replace("{}", bY[1])), kY("Falling back to no-highlight mode for this block.", YY)), QY ? bY[1] : "no-highlight"
            }
            return QY.split(/\s+/).find((YY => xY(YY) || mY(YY)))
          }(YY);
          if (xY(bY)) return;
          if (jY("before:highlightElement", {
              el: YY,
              language: bY
            }), YY.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", YY);
          if (YY.children.length > 0 && (pY.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(YY)), pY.throwUnescapedHTML)) {
            throw new qQ("One of your code blocks includes unescaped HTML.", YY.innerHTML)
          }
          QY = YY;
          const lY = QY.textContent,
            vY = bY ? KY(lY, {
              language: bY,
              ignoreIllegals: !0
            }) : DY(lY);
          YY.innerHTML = vY.value, YY.dataset.highlighted = "yes",
            function(YY, QY, bY) {
              const lY = QY && HY[QY] || bY;
              YY.classList.add("hljs"), YY.classList.add(`language-${lY}`)
            }(YY, bY, vY.language), YY.result = {
              language: vY.language,
              re: vY.relevance,
              relevance: vY.relevance
            }, vY.secondBest && (YY.secondBest = {
              language: vY.secondBest.language,
              relevance: vY.secondBest.relevance
            }), jY("after:highlightElement", {
              el: YY,
              result: vY,
              text: lY
            })
        }
        let AY = !1;

        function LY() {
          if ("loading" === document.readyState) return AY || window.addEventListener("DOMContentLoaded", (function() {
            LY()
          }), !1), void(AY = !0);
          document.querySelectorAll(pY.cssSelector).forEach(GY)
        }

        function mY(YY) {
          return YY = (YY || "").toLowerCase(), lY[YY] || lY[HY[YY]]
        }

        function PY(YY, QY) {
          let {
            languageName: bY
          } = QY;
          "string" === typeof YY && (YY = [YY]), YY.forEach((YY => {
            HY[YY.toLowerCase()] = bY
          }))
        }

        function rY(YY) {
          const QY = mY(YY);
          return QY && !QY.disableAutodetect
        }

        function jY(YY, QY) {
          const bY = YY;
          vY.forEach((function(YY) {
            YY[bY] && YY[bY](QY)
          }))
        }
        Object.assign(YY, {
          highlight: KY,
          highlightAuto: DY,
          highlightAll: LY,
          highlightElement: GY,
          highlightBlock: function(YY) {
            return YQ("10.7.0", "highlightBlock will be removed entirely in v12.0"), YQ("10.7.0", "Please use highlightElement now."), GY(YY)
          },
          configure: function(YY) {
            pY = VQ(pY, YY)
          },
          initHighlighting: () => {
            LY(), YQ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            LY(), YQ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(QY, bY) {
            let HY = null;
            try {
              HY = bY(YY)
            } catch (vY) {
              if (JY("Language definition for '{}' could not be registered.".replace("{}", QY)), !qY) throw vY;
              JY(vY), HY = VY
            }
            HY.name || (HY.name = QY), lY[QY] = HY, HY.rawDefinition = bY.bind(null, YY), HY.aliases && PY(HY.aliases, {
              languageName: QY
            })
          },
          unregisterLanguage: function(YY) {
            delete lY[YY];
            for (const QY of Object.keys(HY)) HY[QY] === YY && delete HY[QY]
          },
          listLanguages: function() {
            return Object.keys(lY)
          },
          getLanguage: mY,
          registerAliases: PY,
          autoDetection: rY,
          inherit: VQ,
          addPlugin: function(YY) {
            ! function(YY) {
              YY["before:highlightBlock"] && !YY["before:highlightElement"] && (YY["before:highlightElement"] = QY => {
                YY["before:highlightBlock"](Object.assign({
                  block: QY.el
                }, QY))
              }), YY["after:highlightBlock"] && !YY["after:highlightElement"] && (YY["after:highlightElement"] = QY => {
                YY["after:highlightBlock"](Object.assign({
                  block: QY.el
                }, QY))
              })
            }(YY), vY.push(YY)
          },
          removePlugin: function(YY) {
            const QY = vY.indexOf(YY); - 1 !== QY && vY.splice(QY, 1)
          }
        }), YY.debugMode = function() {
          qY = !1
        }, YY.safeMode = function() {
          qY = !0
        }, YY.versionString = "11.11.1", YY.regex = {
          concat: oY,
          lookahead: ZY,
          either: FY,
          optional: CY,
          anyNumberOfTimes: fY
        };
        for (const bY in EY) "object" === typeof EY[bY] && QY(EY[bY]);
        return Object.assign(YY, EY), YY
      },
      ZQ = pQ({});
    ZQ.newInstance = () => pQ({}), YY.exports = ZQ, ZQ.HighlightJS = ZQ, ZQ.default = ZQ
  },
  7387: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = bY(7393)
  },
  7399: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY
    });
    const lY = "[A-Za-z$_][0-9A-Za-z$_]*",
      HY = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vY = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      qY = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      BY = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      VY = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      yY = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      pY = [].concat(VY, qY, BY);

    function ZY(YY) {
      const QY = YY.regex,
        bY = lY,
        ZY = "<>",
        fY = "</>",
        CY = {
          CZ: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (YY, QY) => {
            const bY = YY[0].length + YY.index,
              lY = YY.input[bY];
            if ("<" === lY || "," === lY) return void QY.ignoreMatch();
            let HY;
            ">" === lY && (((YY, QY) => {
              let {
                after: bY
              } = QY;
              const lY = "</" + YY[0].slice(1);
              return -1 !== YY.input.indexOf(lY, bY)
            })(YY, {
              after: bY
            }) || QY.ignoreMatch());
            const vY = YY.input.substring(bY);
            ((HY = vY.match(/^\s*=/)) || (HY = vY.match(/^\s+extends\s+/)) && 0 === HY.index) && QY.ignoreMatch()
          }
        },
        oY = {
          $pattern: lY,
          keyword: HY,
          literal: vY,
          built_in: pY,
          "variable.language": yY
        },
        FY = "[0-9](_?[0-9])*",
        xY = `\\.(${FY})`,
        KY = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eY = {
          className: "number",
          variants: [{
            CZ: `(\\b(${KY})((${xY})|\\.)?|(${xY}))[eE][+-]?(${FY})\\b`
          }, {
            CZ: `\\b(${KY})\\b((${xY})\\b|\\.)?|(${xY})\\b`
          }, {
            CZ: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            CZ: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            CZ: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            CZ: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            CZ: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        DY = {
          className: "subst",
          CZ: "\\$\\{",
          end: "\\}",
          keywords: oY,
          contains: []
        },
        GY = {
          CZ: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "xml"
          }
        },
        AY = {
          CZ: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "css"
          }
        },
        LY = {
          CZ: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "graphql"
          }
        },
        mY = {
          className: "string",
          CZ: "`",
          end: "`",
          contains: [YY.BACKSLASH_ESCAPE, DY]
        },
        PY = {
          className: "comment",
          variants: [YY.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              CZ: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                CZ: "@[A-Za-z]+"
              }, {
                className: "type",
                CZ: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                CZ: bY + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                CZ: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), YY.C_BLOCK_COMMENT_MODE, YY.C_LINE_COMMENT_MODE]
        },
        rY = [YY.APOS_STRING_MODE, YY.QUOTE_STRING_MODE, GY, AY, LY, mY, {
          match: /\$\d+/
        }, eY];
      DY.contains = rY.concat({
        CZ: /\{/,
        end: /\}/,
        keywords: oY,
        contains: ["self"].concat(rY)
      });
      const jY = [].concat(PY, DY.contains),
        cY = jY.concat([{
          CZ: /(\s*)\(/,
          end: /\)/,
          keywords: oY,
          contains: ["self"].concat(jY)
        }]),
        hY = {
          className: "params",
          CZ: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: oY,
          contains: cY
        },
        wY = {
          variants: [{
            match: [/class/, /\s+/, bY, /\s+/, /extends/, /\s+/, QY.concat(bY, "(", QY.concat(/\./, bY), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, bY],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        dY = {
          relevance: 0,
          match: QY.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...qY, ...BY]
          }
        },
        gY = {
          variants: [{
            match: [/function/, /\s+/, bY, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [hY],
          illegal: /%/
        };
      const zY = {
        match: QY.concat(/\b/, (iY = [...VY, "super", "import"].map((YY => `${YY}\\s*\\(`)), QY.concat("(?!", iY.join("|"), ")")), bY, QY.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var iY;
      const uY = {
          CZ: QY.concat(/\./, QY.lookahead(QY.concat(bY, /(?![0-9A-Za-z$_(])/))),
          end: bY,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        OY = {
          match: [/get|set/, /\s+/, bY, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            CZ: /\(\)/
          }, hY]
        },
        WY = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + YY.UNDERSCORE_IDENT_RE + ")\\s*=>",
        tY = {
          match: [/const|var|let/, /\s+/, bY, /\s*/, /=\s*/, /(async\s*)?/, QY.lookahead(WY)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [hY]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: oY,
        exports: {
          PARAMS_CONTAINS: cY,
          CLASS_REFERENCE: dY
        },
        illegal: /#(?![$_A-z])/,
        contains: [YY.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          CZ: /^\s*['"]use (strict|asm)['"]/
        }, YY.APOS_STRING_MODE, YY.QUOTE_STRING_MODE, GY, AY, LY, mY, PY, {
          match: /\$\d+/
        }, eY, dY, {
          scope: "attr",
          match: bY + QY.lookahead(":"),
          relevance: 0
        }, tY, {
          CZ: "(" + YY.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PY, YY.REGEXP_MODE, {
            className: "function",
            CZ: WY,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                CZ: YY.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                CZ: /\(\s*\)/,
                skip: !0
              }, {
                CZ: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: oY,
                contains: cY
              }]
            }]
          }, {
            CZ: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              CZ: ZY,
              end: fY
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              CZ: CY.CZ,
              "on:begin": CY.isTrulyOpeningTag,
              end: CY.end
            }],
            subLanguage: "xml",
            contains: [{
              CZ: CY.CZ,
              end: CY.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, gY, {
          beginKeywords: "while if switch catch for"
        }, {
          CZ: "\\b(?!function)" + YY.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [hY, YY.inherit(YY.TITLE_MODE, {
            CZ: bY,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, uY, {
          match: "\\$" + bY,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [hY]
        }, zY, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, wY, OY, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7402: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY
    });
    const lY = "[A-Za-z$_][0-9A-Za-z$_]*",
      HY = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      vY = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      qY = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      BY = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      VY = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      yY = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      pY = [].concat(VY, qY, BY);

    function ZY(YY) {
      const QY = YY.regex,
        bY = lY,
        ZY = "<>",
        fY = "</>",
        CY = {
          CZ: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (YY, QY) => {
            const bY = YY[0].length + YY.index,
              lY = YY.input[bY];
            if ("<" === lY || "," === lY) return void QY.ignoreMatch();
            let HY;
            ">" === lY && (((YY, QY) => {
              let {
                after: bY
              } = QY;
              const lY = "</" + YY[0].slice(1);
              return -1 !== YY.input.indexOf(lY, bY)
            })(YY, {
              after: bY
            }) || QY.ignoreMatch());
            const vY = YY.input.substring(bY);
            ((HY = vY.match(/^\s*=/)) || (HY = vY.match(/^\s+extends\s+/)) && 0 === HY.index) && QY.ignoreMatch()
          }
        },
        oY = {
          $pattern: lY,
          keyword: HY,
          literal: vY,
          built_in: pY,
          "variable.language": yY
        },
        FY = "[0-9](_?[0-9])*",
        xY = `\\.(${FY})`,
        KY = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eY = {
          className: "number",
          variants: [{
            CZ: `(\\b(${KY})((${xY})|\\.)?|(${xY}))[eE][+-]?(${FY})\\b`
          }, {
            CZ: `\\b(${KY})\\b((${xY})\\b|\\.)?|(${xY})\\b`
          }, {
            CZ: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            CZ: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            CZ: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            CZ: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            CZ: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        DY = {
          className: "subst",
          CZ: "\\$\\{",
          end: "\\}",
          keywords: oY,
          contains: []
        },
        GY = {
          CZ: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "xml"
          }
        },
        AY = {
          CZ: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "css"
          }
        },
        LY = {
          CZ: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [YY.BACKSLASH_ESCAPE, DY],
            subLanguage: "graphql"
          }
        },
        mY = {
          className: "string",
          CZ: "`",
          end: "`",
          contains: [YY.BACKSLASH_ESCAPE, DY]
        },
        PY = {
          className: "comment",
          variants: [YY.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              CZ: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                CZ: "@[A-Za-z]+"
              }, {
                className: "type",
                CZ: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                CZ: bY + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                CZ: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), YY.C_BLOCK_COMMENT_MODE, YY.C_LINE_COMMENT_MODE]
        },
        rY = [YY.APOS_STRING_MODE, YY.QUOTE_STRING_MODE, GY, AY, LY, mY, {
          match: /\$\d+/
        }, eY];
      DY.contains = rY.concat({
        CZ: /\{/,
        end: /\}/,
        keywords: oY,
        contains: ["self"].concat(rY)
      });
      const jY = [].concat(PY, DY.contains),
        cY = jY.concat([{
          CZ: /(\s*)\(/,
          end: /\)/,
          keywords: oY,
          contains: ["self"].concat(jY)
        }]),
        hY = {
          className: "params",
          CZ: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: oY,
          contains: cY
        },
        wY = {
          variants: [{
            match: [/class/, /\s+/, bY, /\s+/, /extends/, /\s+/, QY.concat(bY, "(", QY.concat(/\./, bY), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, bY],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        dY = {
          relevance: 0,
          match: QY.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...qY, ...BY]
          }
        },
        gY = {
          variants: [{
            match: [/function/, /\s+/, bY, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [hY],
          illegal: /%/
        };
      const zY = {
        match: QY.concat(/\b/, (iY = [...VY, "super", "import"].map((YY => `${YY}\\s*\\(`)), QY.concat("(?!", iY.join("|"), ")")), bY, QY.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var iY;
      const uY = {
          CZ: QY.concat(/\./, QY.lookahead(QY.concat(bY, /(?![0-9A-Za-z$_(])/))),
          end: bY,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        OY = {
          match: [/get|set/, /\s+/, bY, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            CZ: /\(\)/
          }, hY]
        },
        WY = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + YY.UNDERSCORE_IDENT_RE + ")\\s*=>",
        tY = {
          match: [/const|var|let/, /\s+/, bY, /\s*/, /=\s*/, /(async\s*)?/, QY.lookahead(WY)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [hY]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: oY,
        exports: {
          PARAMS_CONTAINS: cY,
          CLASS_REFERENCE: dY
        },
        illegal: /#(?![$_A-z])/,
        contains: [YY.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          CZ: /^\s*['"]use (strict|asm)['"]/
        }, YY.APOS_STRING_MODE, YY.QUOTE_STRING_MODE, GY, AY, LY, mY, PY, {
          match: /\$\d+/
        }, eY, dY, {
          scope: "attr",
          match: bY + QY.lookahead(":"),
          relevance: 0
        }, tY, {
          CZ: "(" + YY.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PY, YY.REGEXP_MODE, {
            className: "function",
            CZ: WY,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                CZ: YY.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                CZ: /\(\s*\)/,
                skip: !0
              }, {
                CZ: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: oY,
                contains: cY
              }]
            }]
          }, {
            CZ: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              CZ: ZY,
              end: fY
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              CZ: CY.CZ,
              "on:begin": CY.isTrulyOpeningTag,
              end: CY.end
            }],
            subLanguage: "xml",
            contains: [{
              CZ: CY.CZ,
              end: CY.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, gY, {
          beginKeywords: "while if switch catch for"
        }, {
          CZ: "\\b(?!function)" + YY.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [hY, YY.inherit(YY.TITLE_MODE, {
            CZ: bY,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, uY, {
          match: "\\$" + bY,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [hY]
        }, zY, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, wY, OY, {
          match: /\$[(.]/
        }]
      }
    }

    function fY(YY) {
      const QY = YY.regex,
        bY = ZY(YY),
        qY = lY,
        BY = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        VY = {
          CZ: [/namespace/, /\s+/, YY.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        fY = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: BY
          },
          contains: [bY.exports.CLASS_REFERENCE]
        },
        CY = {
          $pattern: lY,
          keyword: HY.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: vY,
          built_in: pY.concat(BY),
          "variable.language": yY
        },
        oY = {
          className: "meta",
          CZ: "@" + qY
        },
        FY = (YY, QY, bY) => {
          const lY = YY.contains.findIndex((YY => YY.label === QY));
          if (-1 === lY) throw new Error("can not find mode to replace");
          YY.contains.splice(lY, 1, bY)
        };
      Object.assign(bY.keywords, CY), bY.exports.PARAMS_CONTAINS.push(oY);
      const xY = bY.contains.find((YY => "attr" === YY.scope)),
        KY = Object.assign({}, xY, {
          match: QY.concat(qY, QY.lookahead(/\s*\?:/))
        });
      bY.exports.PARAMS_CONTAINS.push([bY.exports.CLASS_REFERENCE, xY, KY]), bY.contains = bY.contains.concat([oY, VY, fY, KY]), FY(bY, "shebang", YY.SHEBANG()), FY(bY, "use_strict", {
        className: "meta",
        relevance: 10,
        CZ: /^\s*['"]use strict['"]/
      });
      return bY.contains.find((YY => "func.def" === YY.label)).relevance = 0, Object.assign(bY, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), bY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);