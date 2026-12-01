export const id = 101;
export const ids = [101];
export const modules = {
  5852: ee => {
    function Me(ee) {
      return ee instanceof Map ? ee.clear = ee.delete = ee.set = function() {
        throw new Error("map is read-only")
      } : ee instanceof Set && (ee.add = ee.clear = ee.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ee), Object.getOwnPropertyNames(ee).forEach((Pe => {
        const Be = ee[Pe],
          fe = typeof Be;
        "object" !== fe && "function" !== fe || Object.isFrozen(Be) || Me(Be)
      })), ee
    }
    class Pe {
      constructor(ee) {
        void 0 === ee.data && (ee.data = {}), this.data = ee.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Be(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function fe(ee) {
      const Me = Object.create(null);
      for (const Ee in ee) Me[Ee] = ee[Ee];
      for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
      return Be.forEach((function(ee) {
        for (const Pe in ee) Me[Pe] = ee[Pe]
      })), Me
    }
    const Ee = ee => !!ee.scope;
    class Ne {
      constructor(ee, Me) {
        this.buffer = "", this.classPrefix = Me.classPrefix, ee.walk(this)
      }
      addText(ee) {
        this.buffer += Be(ee)
      }
      openNode(ee) {
        if (!Ee(ee)) return;
        const Me = ((ee, Me) => {
          let {
            prefix: Pe
          } = Me;
          if (ee.startsWith("language:")) return ee.replace("language:", "language-");
          if (ee.includes(".")) {
            const Me = ee.split(".");
            return [`${Pe}${Me.shift()}`, ...Me.map(((ee, Me) => `${ee}${"_".repeat(Me+1)}`))].join(" ")
          }
          return `${Pe}${ee}`
        })(ee.scope, {
          prefix: this.classPrefix
        });
        this.span(Me)
      }
      closeNode(ee) {
        Ee(ee) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ee) {
        this.buffer += `<span class="${ee}">`
      }
    }
    const Qe = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Me = {
        children: []
      };
      return Object.assign(Me, ee), Me
    };
    class Fe {
      constructor() {
        this.xI = Qe(), this.stack = [this.xI]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.xI
      }
      add(ee) {
        this.top.children.push(ee)
      }
      openNode(ee) {
        const Me = Qe({
          scope: ee
        });
        this.add(Me), this.stack.push(Me)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.xI, null, 4)
      }
      walk(ee) {
        return this.constructor._walk(ee, this.xI)
      }
      static _walk(ee, Me) {
        return "string" === typeof Me ? ee.addText(Me) : Me.children && (ee.openNode(Me), Me.children.forEach((Me => this._walk(ee, Me))), ee.closeNode(Me)), ee
      }
      static _collapse(ee) {
        "string" !== typeof ee && ee.children && (ee.children.every((ee => "string" === typeof ee)) ? ee.children = [ee.children.join("")] : ee.children.forEach((ee => {
          Fe._collapse(ee)
        })))
      }
    }
    class ge extends Fe {
      constructor(ee) {
        super(), this.options = ee
      }
      addText(ee) {
        "" !== ee && this.add(ee)
      }
      startScope(ee) {
        this.openNode(ee)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ee, Me) {
        const Pe = ee.root;
        Me && (Pe.scope = `language:${Me}`), this.add(Pe)
      }
      toHTML() {
        return new Ne(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Ue(ee) {
      return ee ? "string" === typeof ee ? ee : ee.source : null
    }

    function Ke(ee) {
      return de("(?=", ee, ")")
    }

    function ke(ee) {
      return de("(?:", ee, ")*")
    }

    function ie(ee) {
      return de("(?:", ee, ")?")
    }

    function de() {
      for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
      return Me.map((ee => Ue(ee))).join("")
    }

    function me() {
      for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
      const Be = function(ee) {
        const Me = ee[ee.length - 1];
        return "object" === typeof Me && Me.constructor === Object ? (ee.splice(ee.length - 1, 1), Me) : {}
      }(Me);
      return "(" + (Be.capture ? "" : "?:") + Me.map((ee => Ue(ee))).join("|") + ")"
    }

    function Oe(ee) {
      return new RegExp(ee.toString() + "|").exec("").length - 1
    }
    const Re = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function ue(ee, Me) {
      let {
        joinWith: Pe
      } = Me, Be = 0;
      return ee.map((ee => {
        Be += 1;
        const Me = Be;
        let Pe = Ue(ee),
          fe = "";
        for (; Pe.length > 0;) {
          const ee = Re.exec(Pe);
          if (!ee) {
            fe += Pe;
            break
          }
          fe += Pe.substring(0, ee.index), Pe = Pe.substring(ee.index + ee[0].length), "\\" === ee[0][0] && ee[1] ? fe += "\\" + String(Number(ee[1]) + Me) : (fe += ee[0], "(" === ee[0] && Be++)
        }
        return fe
      })).map((ee => `(${ee})`)).join(Pe)
    }
    const Ze = "[a-zA-Z]\\w*",
      Se = "[a-zA-Z_]\\w*",
      re = "\\b\\d+(\\.\\d+)?",
      Ie = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      De = "\\b(0b[01]+)",
      be = {
        kK: "\\\\[\\s\\S]",
        relevance: 0
      },
      ve = {
        scope: "string",
        kK: "'",
        end: "'",
        illegal: "\\n",
        contains: [be]
      },
      ne = {
        scope: "string",
        kK: '"',
        end: '"',
        illegal: "\\n",
        contains: [be]
      },
      Ae = function(ee, Me) {
        const Pe = fe({
          scope: "comment",
          kK: ee,
          end: Me,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Pe.contains.push({
          scope: "doctag",
          kK: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Be = me("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Pe.contains.push({
          kK: de(/[ ]+/, "(", Be, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Pe
      },
      ae = Ae("//", "$"),
      oe = Ae("/\\*", "\\*/"),
      we = Ae("#", "$"),
      Je = {
        scope: "number",
        kK: re,
        relevance: 0
      },
      Xe = {
        scope: "number",
        kK: Ie,
        relevance: 0
      },
      le = {
        scope: "number",
        kK: De,
        relevance: 0
      },
      Ge = {
        scope: "regexp",
        kK: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [be, {
          kK: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [be]
        }]
      },
      Ve = {
        scope: "title",
        kK: Ze,
        relevance: 0
      },
      ye = {
        scope: "title",
        kK: Se,
        relevance: 0
      },
      Le = {
        kK: "\\.\\s*" + Se,
        relevance: 0
      };
    var Ce = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ve,
      BACKSLASH_ESCAPE: be,
      BINARY_NUMBER_MODE: le,
      BINARY_NUMBER_RE: De,
      COMMENT: Ae,
      C_BLOCK_COMMENT_MODE: oe,
      C_LINE_COMMENT_MODE: ae,
      C_NUMBER_MODE: Xe,
      C_NUMBER_RE: Ie,
      END_SAME_AS_BEGIN: function(ee) {
        return Object.assign(ee, {
          "on:begin": (ee, Me) => {
            Me.data._beginMatch = ee[1]
          },
          "on:end": (ee, Me) => {
            Me.data._beginMatch !== ee[1] && Me.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: we,
      IDENT_RE: Ze,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Le,
      NUMBER_MODE: Je,
      NUMBER_RE: re,
      PHRASAL_WORDS_MODE: {
        kK: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ne,
      REGEXP_MODE: Ge,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Me = /^#![ ]*\//;
        return ee.binary && (ee.kK = de(Me, /.*\b/, ee.binary, /\b.*/)), fe({
          scope: "meta",
          kK: Me,
          end: /$/,
          relevance: 0,
          "on:begin": (ee, Me) => {
            0 !== ee.index && Me.ignoreMatch()
          }
        }, ee)
      },
      TITLE_MODE: Ve,
      UNDERSCORE_IDENT_RE: Se,
      UNDERSCORE_TITLE_MODE: ye
    });

    function We(ee, Me) {
      "." === ee.input[ee.index - 1] && Me.ignoreMatch()
    }

    function Ye(ee, Me) {
      void 0 !== ee.className && (ee.scope = ee.className, delete ee.className)
    }

    function Te(ee, Me) {
      Me && ee.beginKeywords && (ee.kK = "\\b(" + ee.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ee.__beforeBegin = We, ee.keywords = ee.keywords || ee.beginKeywords, delete ee.beginKeywords, void 0 === ee.relevance && (ee.relevance = 0))
    }

    function xe(ee, Me) {
      Array.isArray(ee.illegal) && (ee.illegal = me(...ee.illegal))
    }

    function He(ee, Me) {
      if (ee.match) {
        if (ee.kK || ee.end) throw new Error("begin & end are not supported with match");
        ee.kK = ee.match, delete ee.match
      }
    }

    function qe(ee, Me) {
      void 0 === ee.relevance && (ee.relevance = 1)
    }
    const ze = (ee, Me) => {
        if (!ee.beforeMatch) return;
        if (ee.starts) throw new Error("beforeMatch cannot be used with starts");
        const Pe = Object.assign({}, ee);
        Object.keys(ee).forEach((Me => {
          delete ee[Me]
        })), ee.keywords = Pe.keywords, ee.kK = de(Pe.beforeMatch, Ke(Pe.kK)), ee.starts = {
          relevance: 0,
          contains: [Object.assign(Pe, {
            endsParent: !0
          })]
        }, ee.relevance = 0, delete Pe.beforeMatch
      },
      pe = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ce(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Be = Object.create(null);
      return "string" === typeof ee ? fe(Pe, ee.split(" ")) : Array.isArray(ee) ? fe(Pe, ee) : Object.keys(ee).forEach((function(Pe) {
        Object.assign(Be, ce(ee[Pe], Me, Pe))
      })), Be;

      function fe(ee, Pe) {
        Me && (Pe = Pe.map((ee => ee.toLowerCase()))), Pe.forEach((function(Me) {
          const Pe = Me.split("|");
          Be[Pe[0]] = [ee, je(Pe[0], Pe[1])]
        }))
      }
    }

    function je(ee, Me) {
      return Me ? Number(Me) : function(ee) {
        return pe.includes(ee.toLowerCase())
      }(ee) ? 0 : 1
    }
    const se = {},
      he = ee => {
        console.error(ee)
      },
      te = function(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        console.log(`WARN: ${ee}`, ...Pe)
      },
      eM = (ee, Me) => {
        se[`${ee}/${Me}`] || (console.log(`Deprecated as of ${ee}. ${Me}`), se[`${ee}/${Me}`] = !0)
      },
      MM = new Error;

    function PM(ee, Me, Pe) {
      let {
        key: Be
      } = Pe, fe = 0;
      const Ee = ee[Be],
        Ne = {},
        Qe = {};
      for (let Fe = 1; Fe <= Me.length; Fe++) Qe[Fe + fe] = Ee[Fe], Ne[Fe + fe] = !0, fe += Oe(Me[Fe - 1]);
      ee[Be] = Qe, ee[Be]._emit = Ne, ee[Be]._multi = !0
    }

    function BM(ee) {
      ! function(ee) {
        ee.scope && "object" === typeof ee.scope && null !== ee.scope && (ee.beginScope = ee.scope, delete ee.scope)
      }(ee), "string" === typeof ee.beginScope && (ee.beginScope = {
          _wrap: ee.beginScope
        }), "string" === typeof ee.endScope && (ee.endScope = {
          _wrap: ee.endScope
        }),
        function(ee) {
          if (Array.isArray(ee.kK)) {
            if (ee.skip || ee.excludeBegin || ee.returnBegin) throw he("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), MM;
            if ("object" !== typeof ee.beginScope || null === ee.beginScope) throw he("beginScope must be object"), MM;
            PM(ee, ee.kK, {
              key: "beginScope"
            }), ee.kK = ue(ee.kK, {
              joinWith: ""
            })
          }
        }(ee),
        function(ee) {
          if (Array.isArray(ee.end)) {
            if (ee.skip || ee.excludeEnd || ee.returnEnd) throw he("skip, excludeEnd, returnEnd not compatible with endScope: {}"), MM;
            if ("object" !== typeof ee.endScope || null === ee.endScope) throw he("endScope must be object"), MM;
            PM(ee, ee.end, {
              key: "endScope"
            }), ee.end = ue(ee.end, {
              joinWith: ""
            })
          }
        }(ee)
    }

    function fM(ee) {
      function Me(Me, Pe) {
        return new RegExp(Ue(Me), "m" + (ee.case_insensitive ? "i" : "") + (ee.unicodeRegex ? "u" : "") + (Pe ? "g" : ""))
      }
      class Pe {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ee, Me) {
          Me.position = this.position++, this.matchIndexes[this.matchAt] = Me, this.regexes.push([Me, ee]), this.matchAt += Oe(ee) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ee = this.regexes.map((ee => ee[1]));
          this.matcherRe = Me(ue(ee, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ee) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Me = this.matcherRe.exec(ee);
          if (!Me) return null;
          const Pe = Me.findIndex(((ee, Me) => Me > 0 && void 0 !== ee)),
            Be = this.matchIndexes[Pe];
          return Me.splice(0, Pe), Object.assign(Me, Be)
        }
      }
      class Be {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ee) {
          if (this.multiRegexes[ee]) return this.multiRegexes[ee];
          const Me = new Pe;
          return this.rules.slice(ee).forEach((ee => {
            let [Pe, Be] = ee;
            return Me.addRule(Pe, Be)
          })), Me.compile(), this.multiRegexes[ee] = Me, Me
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ee, Me) {
          this.rules.push([ee, Me]), "kK" === Me.type && this.count++
        }
        exec(ee) {
          const Me = this.getMatcher(this.regexIndex);
          Me.lastIndex = this.lastIndex;
          let Pe = Me.exec(ee);
          if (this.resumingScanAtSamePosition())
            if (Pe && Pe.index === this.lastIndex);
            else {
              const Me = this.getMatcher(0);
              Me.lastIndex = this.lastIndex + 1, Pe = Me.exec(ee)
            } return Pe && (this.regexIndex += Pe.position + 1, this.regexIndex === this.count && this.considerAll()), Pe
        }
      }
      if (ee.compilerExtensions || (ee.compilerExtensions = []), ee.contains && ee.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ee.classNameAliases = fe(ee.classNameAliases || {}),
        function Pe(Ee, Ne) {
          const Qe = Ee;
          if (Ee.isCompiled) return Qe;
          [Ye, He, BM, ze].forEach((ee => ee(Ee, Ne))), ee.compilerExtensions.forEach((ee => ee(Ee, Ne))), Ee.__beforeBegin = null, [Te, xe, qe].forEach((ee => ee(Ee, Ne))), Ee.isCompiled = !0;
          let Fe = null;
          return "object" === typeof Ee.keywords && Ee.keywords.$pattern && (Ee.keywords = Object.assign({}, Ee.keywords), Fe = Ee.keywords.$pattern, delete Ee.keywords.$pattern), Fe = Fe || /\w+/, Ee.keywords && (Ee.keywords = ce(Ee.keywords, ee.case_insensitive)), Qe.keywordPatternRe = Me(Fe, !0), Ne && (Ee.kK || (Ee.kK = /\B|\b/), Qe.beginRe = Me(Qe.kK), Ee.end || Ee.endsWithParent || (Ee.end = /\B|\b/), Ee.end && (Qe.endRe = Me(Qe.end)), Qe.terminatorEnd = Ue(Qe.end) || "", Ee.endsWithParent && Ne.terminatorEnd && (Qe.terminatorEnd += (Ee.end ? "|" : "") + Ne.terminatorEnd)), Ee.illegal && (Qe.illegalRe = Me(Ee.illegal)), Ee.contains || (Ee.contains = []), Ee.contains = [].concat(...Ee.contains.map((function(ee) {
            return function(ee) {
              ee.variants && !ee.cachedVariants && (ee.cachedVariants = ee.variants.map((function(Me) {
                return fe(ee, {
                  variants: null
                }, Me)
              })));
              if (ee.cachedVariants) return ee.cachedVariants;
              if (EM(ee)) return fe(ee, {
                starts: ee.starts ? fe(ee.starts) : null
              });
              if (Object.isFrozen(ee)) return fe(ee);
              return ee
            }("self" === ee ? Ee : ee)
          }))), Ee.contains.forEach((function(ee) {
            Pe(ee, Qe)
          })), Ee.starts && Pe(Ee.starts, Ne), Qe.matcher = function(ee) {
            const Me = new Be;
            return ee.contains.forEach((ee => Me.addRule(ee.kK, {
              rule: ee,
              type: "kK"
            }))), ee.terminatorEnd && Me.addRule(ee.terminatorEnd, {
              type: "end"
            }), ee.illegal && Me.addRule(ee.illegal, {
              type: "illegal"
            }), Me
          }(Qe), Qe
        }(ee)
    }

    function EM(ee) {
      return !!ee && (ee.endsWithParent || EM(ee.starts))
    }
    class NM extends Error {
      constructor(ee, Me) {
        super(ee), this.name = "HTMLInjectionError", this.html = Me
      }
    }
    const QM = Be,
      FM = fe,
      gM = Symbol("nomatch"),
      UM = function(ee) {
        const Be = Object.create(null),
          fe = Object.create(null),
          Ee = [];
        let Ne = !0;
        const Qe = "Could not find the language '{}', did you forget to load/include a language module?",
          Fe = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Ue = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: ge
        };

        function Oe(ee) {
          return Ue.noHighlightRe.test(ee)
        }

        function Re(ee, Me, Pe) {
          let Be = "",
            fe = "";
          "object" === typeof Me ? (Be = ee, Pe = Me.ignoreIllegals, fe = Me.language) : (eM("10.7.0", "highlight(lang, code, ...args) has been deprecated."), eM("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), fe = ee, Be = Me), void 0 === Pe && (Pe = !0);
          const Ee = {
            code: Be,
            language: fe
          };
          ne("before:highlight", Ee);
          const Ne = Ee.result ? Ee.result : ue(Ee.language, Ee.code, Pe);
          return Ne.code = Ee.code, ne("after:highlight", Ne), Ne
        }

        function ue(ee, Me, fe, Ee) {
          const Fe = Object.create(null);

          function ge() {
            if (!ne.keywords) return void ae.addText(oe);
            let ee = 0;
            ne.keywordPatternRe.lastIndex = 0;
            let Me = ne.keywordPatternRe.exec(oe),
              Pe = "";
            for (; Me;) {
              Pe += oe.substring(ee, Me.index);
              const fe = Ie.case_insensitive ? Me[0].toLowerCase() : Me[0],
                Ee = (Be = fe, ne.keywords[Be]);
              if (Ee) {
                const [ee, Be] = Ee;
                if (ae.addText(Pe), Pe = "", Fe[fe] = (Fe[fe] || 0) + 1, Fe[fe] <= 7 && (we += Be), ee.startsWith("_")) Pe += Me[0];
                else {
                  const Pe = Ie.classNameAliases[ee] || ee;
                  ke(Me[0], Pe)
                }
              } else Pe += Me[0];
              ee = ne.keywordPatternRe.lastIndex, Me = ne.keywordPatternRe.exec(oe)
            }
            var Be;
            Pe += oe.substring(ee), ae.addText(Pe)
          }

          function Ke() {
            null != ne.subLanguage ? function() {
              if ("" === oe) return;
              let ee = null;
              if ("string" === typeof ne.subLanguage) {
                if (!Be[ne.subLanguage]) return void ae.addText(oe);
                ee = ue(ne.subLanguage, oe, !0, Ae[ne.subLanguage]), Ae[ne.subLanguage] = ee._top
              } else ee = Ze(oe, ne.subLanguage.length ? ne.subLanguage : null);
              ne.relevance > 0 && (we += ee.relevance), ae.__addSublanguage(ee._emitter, ee.language)
            }() : ge(), oe = ""
          }

          function ke(ee, Me) {
            "" !== ee && (ae.startScope(Me), ae.addText(ee), ae.endScope())
          }

          function ie(ee, Me) {
            let Pe = 1;
            const Be = Me.length - 1;
            for (; Pe <= Be;) {
              if (!ee._emit[Pe]) {
                Pe++;
                continue
              }
              const Be = Ie.classNameAliases[ee[Pe]] || ee[Pe],
                fe = Me[Pe];
              Be ? ke(fe, Be) : (oe = fe, ge(), oe = ""), Pe++
            }
          }

          function de(ee, Me) {
            return ee.scope && "string" === typeof ee.scope && ae.openNode(Ie.classNameAliases[ee.scope] || ee.scope), ee.beginScope && (ee.beginScope._wrap ? (ke(oe, Ie.classNameAliases[ee.beginScope._wrap] || ee.beginScope._wrap), oe = "") : ee.beginScope._multi && (ie(ee.beginScope, Me), oe = "")), ne = Object.create(ee, {
              parent: {
                value: ne
              }
            }), ne
          }

          function me(ee, Me, Be) {
            let fe = function(ee, Me) {
              const Pe = ee && ee.exec(Me);
              return Pe && 0 === Pe.index
            }(ee.endRe, Be);
            if (fe) {
              if (ee["on:end"]) {
                const Be = new Pe(ee);
                ee["on:end"](Me, Be), Be.isMatchIgnored && (fe = !1)
              }
              if (fe) {
                for (; ee.endsParent && ee.parent;) ee = ee.parent;
                return ee
              }
            }
            if (ee.endsWithParent) return me(ee.parent, Me, Be)
          }

          function Oe(ee) {
            return 0 === ne.matcher.regexIndex ? (oe += ee[0], 1) : (le = !0, 0)
          }

          function Re(ee) {
            const Pe = ee[0],
              Be = Me.substring(ee.index),
              fe = me(ne, ee, Be);
            if (!fe) return gM;
            const Ee = ne;
            ne.endScope && ne.endScope._wrap ? (Ke(), ke(Pe, ne.endScope._wrap)) : ne.endScope && ne.endScope._multi ? (Ke(), ie(ne.endScope, ee)) : Ee.skip ? oe += Pe : (Ee.returnEnd || Ee.excludeEnd || (oe += Pe), Ke(), Ee.excludeEnd && (oe = Pe));
            do {
              ne.scope && ae.closeNode(), ne.skip || ne.subLanguage || (we += ne.relevance), ne = ne.parent
            } while (ne !== fe.parent);
            return fe.starts && de(fe.starts, ee), Ee.returnEnd ? 0 : Pe.length
          }
          let Se = {};

          function re(Be, Ee) {
            const Qe = Ee && Ee[0];
            if (oe += Be, null == Qe) return Ke(), 0;
            if ("kK" === Se.type && "end" === Ee.type && Se.index === Ee.index && "" === Qe) {
              if (oe += Me.slice(Ee.index, Ee.index + 1), !Ne) {
                const Me = new Error(`0 width match regex (${ee})`);
                throw Me.languageName = ee, Me.badRule = Se.rule, Me
              }
              return 1
            }
            if (Se = Ee, "kK" === Ee.type) return function(ee) {
              const Me = ee[0],
                Be = ee.rule,
                fe = new Pe(Be),
                Ee = [Be.__beforeBegin, Be["on:begin"]];
              for (const Pe of Ee)
                if (Pe && (Pe(ee, fe), fe.isMatchIgnored)) return Oe(Me);
              return Be.skip ? oe += Me : (Be.excludeBegin && (oe += Me), Ke(), Be.returnBegin || Be.excludeBegin || (oe = Me)), de(Be, ee), Be.returnBegin ? 0 : Me.length
            }(Ee);
            if ("illegal" === Ee.type && !fe) {
              const ee = new Error('Illegal lexeme "' + Qe + '" for mode "' + (ne.scope || "<unnamed>") + '"');
              throw ee.mode = ne, ee
            }
            if ("end" === Ee.type) {
              const ee = Re(Ee);
              if (ee !== gM) return ee
            }
            if ("illegal" === Ee.type && "" === Qe) return oe += "\n", 1;
            if (Xe > 1e5 && Xe > 3 * Ee.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return oe += Qe, Qe.length
          }
          const Ie = De(ee);
          if (!Ie) throw he(Qe.replace("{}", ee)), new Error('Unknown language: "' + ee + '"');
          const be = fM(Ie);
          let ve = "",
            ne = Ee || be;
          const Ae = {},
            ae = new Ue.__emitter(Ue);
          ! function() {
            const ee = [];
            for (let Me = ne; Me !== Ie; Me = Me.parent) Me.scope && ee.unshift(Me.scope);
            ee.forEach((ee => ae.openNode(ee)))
          }();
          let oe = "",
            we = 0,
            Je = 0,
            Xe = 0,
            le = !1;
          try {
            if (Ie.__emitTokens) Ie.__emitTokens(Me, ae);
            else {
              for (ne.matcher.considerAll();;) {
                Xe++, le ? le = !1 : ne.matcher.considerAll(), ne.matcher.lastIndex = Je;
                const ee = ne.matcher.exec(Me);
                if (!ee) break;
                const Pe = re(Me.substring(Je, ee.index), ee);
                Je = ee.index + Pe
              }
              re(Me.substring(Je))
            }
            return ae.finalize(), ve = ae.toHTML(), {
              language: ee,
              value: ve,
              relevance: we,
              illegal: !1,
              _emitter: ae,
              _top: ne
            }
          } catch (Ge) {
            if (Ge.message && Ge.message.includes("Illegal")) return {
              language: ee,
              value: QM(Me),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ge.message,
                index: Je,
                context: Me.slice(Je - 100, Je + 100),
                mode: Ge.mode,
                resultSoFar: ve
              },
              _emitter: ae
            };
            if (Ne) return {
              language: ee,
              value: QM(Me),
              illegal: !1,
              relevance: 0,
              errorRaised: Ge,
              _emitter: ae,
              _top: ne
            };
            throw Ge
          }
        }

        function Ze(ee, Me) {
          Me = Me || Ue.languages || Object.keys(Be);
          const Pe = function(ee) {
              const Me = {
                value: QM(ee),
                illegal: !1,
                relevance: 0,
                _top: Fe,
                _emitter: new Ue.__emitter(Ue)
              };
              return Me._emitter.addText(ee), Me
            }(ee),
            fe = Me.filter(De).filter(ve).map((Me => ue(Me, ee, !1)));
          fe.unshift(Pe);
          const Ee = fe.sort(((ee, Me) => {
              if (ee.relevance !== Me.relevance) return Me.relevance - ee.relevance;
              if (ee.language && Me.language) {
                if (De(ee.language).supersetOf === Me.language) return 1;
                if (De(Me.language).supersetOf === ee.language) return -1
              }
              return 0
            })),
            [Ne, Qe] = Ee,
            ge = Ne;
          return ge.secondBest = Qe, ge
        }

        function Se(ee) {
          let Me = null;
          const Pe = function(ee) {
            let Me = ee.className + " ";
            Me += ee.parentNode ? ee.parentNode.className : "";
            const Pe = Ue.languageDetectRe.exec(Me);
            if (Pe) {
              const Me = De(Pe[1]);
              return Me || (te(Qe.replace("{}", Pe[1])), te("Falling back to no-highlight mode for this block.", ee)), Me ? Pe[1] : "no-highlight"
            }
            return Me.split(/\s+/).find((ee => Oe(ee) || De(ee)))
          }(ee);
          if (Oe(Pe)) return;
          if (ne("before:highlightElement", {
              el: ee,
              language: Pe
            }), ee.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ee);
          if (ee.children.length > 0 && (Ue.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ee)), Ue.throwUnescapedHTML)) {
            throw new NM("One of your code blocks includes unescaped HTML.", ee.innerHTML)
          }
          Me = ee;
          const Be = Me.textContent,
            Ee = Pe ? Re(Be, {
              language: Pe,
              ignoreIllegals: !0
            }) : Ze(Be);
          ee.innerHTML = Ee.value, ee.dataset.highlighted = "yes",
            function(ee, Me, Pe) {
              const Be = Me && fe[Me] || Pe;
              ee.classList.add("hljs"), ee.classList.add(`language-${Be}`)
            }(ee, Pe, Ee.language), ee.result = {
              language: Ee.language,
              re: Ee.relevance,
              relevance: Ee.relevance
            }, Ee.secondBest && (ee.secondBest = {
              language: Ee.secondBest.language,
              relevance: Ee.secondBest.relevance
            }), ne("after:highlightElement", {
              el: ee,
              result: Ee,
              text: Be
            })
        }
        let re = !1;

        function Ie() {
          if ("loading" === document.readyState) return re || window.addEventListener("DOMContentLoaded", (function() {
            Ie()
          }), !1), void(re = !0);
          document.querySelectorAll(Ue.cssSelector).forEach(Se)
        }

        function De(ee) {
          return ee = (ee || "").toLowerCase(), Be[ee] || Be[fe[ee]]
        }

        function be(ee, Me) {
          let {
            languageName: Pe
          } = Me;
          "string" === typeof ee && (ee = [ee]), ee.forEach((ee => {
            fe[ee.toLowerCase()] = Pe
          }))
        }

        function ve(ee) {
          const Me = De(ee);
          return Me && !Me.disableAutodetect
        }

        function ne(ee, Me) {
          const Pe = ee;
          Ee.forEach((function(ee) {
            ee[Pe] && ee[Pe](Me)
          }))
        }
        Object.assign(ee, {
          highlight: Re,
          highlightAuto: Ze,
          highlightAll: Ie,
          highlightElement: Se,
          highlightBlock: function(ee) {
            return eM("10.7.0", "highlightBlock will be removed entirely in v12.0"), eM("10.7.0", "Please use highlightElement now."), Se(ee)
          },
          configure: function(ee) {
            Ue = FM(Ue, ee)
          },
          initHighlighting: () => {
            Ie(), eM("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Ie(), eM("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Me, Pe) {
            let fe = null;
            try {
              fe = Pe(ee)
            } catch (Ee) {
              if (he("Language definition for '{}' could not be registered.".replace("{}", Me)), !Ne) throw Ee;
              he(Ee), fe = Fe
            }
            fe.name || (fe.name = Me), Be[Me] = fe, fe.rawDefinition = Pe.bind(null, ee), fe.aliases && be(fe.aliases, {
              languageName: Me
            })
          },
          unregisterLanguage: function(ee) {
            delete Be[ee];
            for (const Me of Object.keys(fe)) fe[Me] === ee && delete fe[Me]
          },
          listLanguages: function() {
            return Object.keys(Be)
          },
          getLanguage: De,
          registerAliases: be,
          autoDetection: ve,
          inherit: FM,
          addPlugin: function(ee) {
            ! function(ee) {
              ee["before:highlightBlock"] && !ee["before:highlightElement"] && (ee["before:highlightElement"] = Me => {
                ee["before:highlightBlock"](Object.assign({
                  block: Me.el
                }, Me))
              }), ee["after:highlightBlock"] && !ee["after:highlightElement"] && (ee["after:highlightElement"] = Me => {
                ee["after:highlightBlock"](Object.assign({
                  block: Me.el
                }, Me))
              })
            }(ee), Ee.push(ee)
          },
          removePlugin: function(ee) {
            const Me = Ee.indexOf(ee); - 1 !== Me && Ee.splice(Me, 1)
          }
        }), ee.debugMode = function() {
          Ne = !1
        }, ee.safeMode = function() {
          Ne = !0
        }, ee.versionString = "11.11.1", ee.regex = {
          concat: de,
          lookahead: Ke,
          either: me,
          optional: ie,
          anyNumberOfTimes: ke
        };
        for (const Pe in Ce) "object" === typeof Ce[Pe] && Me(Ce[Pe]);
        return Object.assign(ee, Ce), ee
      },
      KM = UM({});
    KM.newInstance = () => UM({}), ee.exports = KM, KM.HighlightJS = KM, KM.default = KM
  },
  5847: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    const Be = Pe(5852)
  },
  5856: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke
    });
    const Be = "[A-Za-z$_][0-9A-Za-z$_]*",
      fe = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ee = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ne = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Qe = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Fe = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      ge = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ue = [].concat(Fe, Ne, Qe);

    function Ke(ee) {
      const Me = ee.regex,
        Pe = Be,
        Ke = "<>",
        ke = "</>",
        ie = {
          kK: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Me) => {
            const Pe = ee[0].length + ee.index,
              Be = ee.input[Pe];
            if ("<" === Be || "," === Be) return void Me.ignoreMatch();
            let fe;
            ">" === Be && (((ee, Me) => {
              let {
                after: Pe
              } = Me;
              const Be = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(Be, Pe)
            })(ee, {
              after: Pe
            }) || Me.ignoreMatch());
            const Ee = ee.input.substring(Pe);
            ((fe = Ee.match(/^\s*=/)) || (fe = Ee.match(/^\s+extends\s+/)) && 0 === fe.index) && Me.ignoreMatch()
          }
        },
        de = {
          $pattern: Be,
          keyword: fe,
          literal: Ee,
          built_in: Ue,
          "variable.language": ge
        },
        me = "[0-9](_?[0-9])*",
        Oe = `\\.(${me})`,
        Re = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ue = {
          className: "number",
          variants: [{
            kK: `(\\b(${Re})((${Oe})|\\.)?|(${Oe}))[eE][+-]?(${me})\\b`
          }, {
            kK: `\\b(${Re})\\b((${Oe})\\b|\\.)?|(${Oe})\\b`
          }, {
            kK: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            kK: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            kK: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            kK: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            kK: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ze = {
          className: "subst",
          kK: "\\$\\{",
          end: "\\}",
          keywords: de,
          contains: []
        },
        Se = {
          kK: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "xml"
          }
        },
        re = {
          kK: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "css"
          }
        },
        Ie = {
          kK: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "graphql"
          }
        },
        De = {
          className: "string",
          kK: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, Ze]
        },
        be = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              kK: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                kK: "@[A-Za-z]+"
              }, {
                className: "type",
                kK: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                kK: Pe + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                kK: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        ve = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Se, re, Ie, De, {
          match: /\$\d+/
        }, ue];
      Ze.contains = ve.concat({
        kK: /\{/,
        end: /\}/,
        keywords: de,
        contains: ["self"].concat(ve)
      });
      const ne = [].concat(be, Ze.contains),
        Ae = ne.concat([{
          kK: /(\s*)\(/,
          end: /\)/,
          keywords: de,
          contains: ["self"].concat(ne)
        }]),
        ae = {
          className: "params",
          kK: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: de,
          contains: Ae
        },
        oe = {
          variants: [{
            match: [/class/, /\s+/, Pe, /\s+/, /extends/, /\s+/, Me.concat(Pe, "(", Me.concat(/\./, Pe), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Pe],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        we = {
          relevance: 0,
          match: Me.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ne, ...Qe]
          }
        },
        Je = {
          variants: [{
            match: [/function/, /\s+/, Pe, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ae],
          illegal: /%/
        };
      const Xe = {
        match: Me.concat(/\b/, (le = [...Fe, "super", "import"].map((ee => `${ee}\\s*\\(`)), Me.concat("(?!", le.join("|"), ")")), Pe, Me.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var le;
      const Ge = {
          kK: Me.concat(/\./, Me.lookahead(Me.concat(Pe, /(?![0-9A-Za-z$_(])/))),
          end: Pe,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ve = {
          match: [/get|set/, /\s+/, Pe, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            kK: /\(\)/
          }, ae]
        },
        ye = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Le = {
          match: [/const|var|let/, /\s+/, Pe, /\s*/, /=\s*/, /(async\s*)?/, Me.lookahead(ye)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ae]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: de,
        exports: {
          PARAMS_CONTAINS: Ae,
          CLASS_REFERENCE: we
        },
        illegal: /#(?![$_A-z])/,
        contains: [ee.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          kK: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Se, re, Ie, De, be, {
          match: /\$\d+/
        }, ue, we, {
          scope: "attr",
          match: Pe + Me.lookahead(":"),
          relevance: 0
        }, Le, {
          kK: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [be, ee.REGEXP_MODE, {
            className: "function",
            kK: ye,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                kK: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                kK: /\(\s*\)/,
                skip: !0
              }, {
                kK: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: de,
                contains: Ae
              }]
            }]
          }, {
            kK: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              kK: Ke,
              end: ke
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              kK: ie.kK,
              "on:begin": ie.isTrulyOpeningTag,
              end: ie.end
            }],
            subLanguage: "xml",
            contains: [{
              kK: ie.kK,
              end: ie.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Je, {
          beginKeywords: "while if switch catch for"
        }, {
          kK: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ae, ee.inherit(ee.TITLE_MODE, {
            kK: Pe,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ge, {
          match: "\\$" + Pe,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ae]
        }, Xe, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, oe, Ve, {
          match: /\$[(.]/
        }]
      }
    }
  },
  5864: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke
    });
    const Be = "[A-Za-z$_][0-9A-Za-z$_]*",
      fe = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Ee = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ne = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Qe = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Fe = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      ge = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Ue = [].concat(Fe, Ne, Qe);

    function Ke(ee) {
      const Me = ee.regex,
        Pe = Be,
        Ke = "<>",
        ke = "</>",
        ie = {
          kK: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Me) => {
            const Pe = ee[0].length + ee.index,
              Be = ee.input[Pe];
            if ("<" === Be || "," === Be) return void Me.ignoreMatch();
            let fe;
            ">" === Be && (((ee, Me) => {
              let {
                after: Pe
              } = Me;
              const Be = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(Be, Pe)
            })(ee, {
              after: Pe
            }) || Me.ignoreMatch());
            const Ee = ee.input.substring(Pe);
            ((fe = Ee.match(/^\s*=/)) || (fe = Ee.match(/^\s+extends\s+/)) && 0 === fe.index) && Me.ignoreMatch()
          }
        },
        de = {
          $pattern: Be,
          keyword: fe,
          literal: Ee,
          built_in: Ue,
          "variable.language": ge
        },
        me = "[0-9](_?[0-9])*",
        Oe = `\\.(${me})`,
        Re = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        ue = {
          className: "number",
          variants: [{
            kK: `(\\b(${Re})((${Oe})|\\.)?|(${Oe}))[eE][+-]?(${me})\\b`
          }, {
            kK: `\\b(${Re})\\b((${Oe})\\b|\\.)?|(${Oe})\\b`
          }, {
            kK: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            kK: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            kK: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            kK: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            kK: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Ze = {
          className: "subst",
          kK: "\\$\\{",
          end: "\\}",
          keywords: de,
          contains: []
        },
        Se = {
          kK: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "xml"
          }
        },
        re = {
          kK: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "css"
          }
        },
        Ie = {
          kK: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, Ze],
            subLanguage: "graphql"
          }
        },
        De = {
          className: "string",
          kK: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, Ze]
        },
        be = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              kK: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                kK: "@[A-Za-z]+"
              }, {
                className: "type",
                kK: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                kK: Pe + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                kK: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        ve = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Se, re, Ie, De, {
          match: /\$\d+/
        }, ue];
      Ze.contains = ve.concat({
        kK: /\{/,
        end: /\}/,
        keywords: de,
        contains: ["self"].concat(ve)
      });
      const ne = [].concat(be, Ze.contains),
        Ae = ne.concat([{
          kK: /(\s*)\(/,
          end: /\)/,
          keywords: de,
          contains: ["self"].concat(ne)
        }]),
        ae = {
          className: "params",
          kK: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: de,
          contains: Ae
        },
        oe = {
          variants: [{
            match: [/class/, /\s+/, Pe, /\s+/, /extends/, /\s+/, Me.concat(Pe, "(", Me.concat(/\./, Pe), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Pe],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        we = {
          relevance: 0,
          match: Me.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ne, ...Qe]
          }
        },
        Je = {
          variants: [{
            match: [/function/, /\s+/, Pe, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ae],
          illegal: /%/
        };
      const Xe = {
        match: Me.concat(/\b/, (le = [...Fe, "super", "import"].map((ee => `${ee}\\s*\\(`)), Me.concat("(?!", le.join("|"), ")")), Pe, Me.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var le;
      const Ge = {
          kK: Me.concat(/\./, Me.lookahead(Me.concat(Pe, /(?![0-9A-Za-z$_(])/))),
          end: Pe,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ve = {
          match: [/get|set/, /\s+/, Pe, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            kK: /\(\)/
          }, ae]
        },
        ye = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Le = {
          match: [/const|var|let/, /\s+/, Pe, /\s*/, /=\s*/, /(async\s*)?/, Me.lookahead(ye)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ae]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: de,
        exports: {
          PARAMS_CONTAINS: Ae,
          CLASS_REFERENCE: we
        },
        illegal: /#(?![$_A-z])/,
        contains: [ee.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          kK: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Se, re, Ie, De, be, {
          match: /\$\d+/
        }, ue, we, {
          scope: "attr",
          match: Pe + Me.lookahead(":"),
          relevance: 0
        }, Le, {
          kK: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [be, ee.REGEXP_MODE, {
            className: "function",
            kK: ye,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                kK: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                kK: /\(\s*\)/,
                skip: !0
              }, {
                kK: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: de,
                contains: Ae
              }]
            }]
          }, {
            kK: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              kK: Ke,
              end: ke
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              kK: ie.kK,
              "on:begin": ie.isTrulyOpeningTag,
              end: ie.end
            }],
            subLanguage: "xml",
            contains: [{
              kK: ie.kK,
              end: ie.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Je, {
          beginKeywords: "while if switch catch for"
        }, {
          kK: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ae, ee.inherit(ee.TITLE_MODE, {
            kK: Pe,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ge, {
          match: "\\$" + Pe,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ae]
        }, Xe, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, oe, Ve, {
          match: /\$[(.]/
        }]
      }
    }

    function ke(ee) {
      const Me = ee.regex,
        Pe = Ke(ee),
        Ne = Be,
        Qe = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Fe = {
          kK: [/namespace/, /\s+/, ee.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ke = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Qe
          },
          contains: [Pe.exports.CLASS_REFERENCE]
        },
        ie = {
          $pattern: Be,
          keyword: fe.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Ee,
          built_in: Ue.concat(Qe),
          "variable.language": ge
        },
        de = {
          className: "meta",
          kK: "@" + Ne
        },
        me = (ee, Me, Pe) => {
          const Be = ee.contains.findIndex((ee => ee.label === Me));
          if (-1 === Be) throw new Error("can not find mode to replace");
          ee.contains.splice(Be, 1, Pe)
        };
      Object.assign(Pe.keywords, ie), Pe.exports.PARAMS_CONTAINS.push(de);
      const Oe = Pe.contains.find((ee => "attr" === ee.scope)),
        Re = Object.assign({}, Oe, {
          match: Me.concat(Ne, Me.lookahead(/\s*\?:/))
        });
      Pe.exports.PARAMS_CONTAINS.push([Pe.exports.CLASS_REFERENCE, Oe, Re]), Pe.contains = Pe.contains.concat([de, Fe, ke, Re]), me(Pe, "shebang", ee.SHEBANG()), me(Pe, "use_strict", {
        className: "meta",
        relevance: 10,
        kK: /^\s*['"]use strict['"]/
      });
      return Pe.contains.find((ee => "func.def" === ee.label)).relevance = 0, Object.assign(Pe, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Pe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);