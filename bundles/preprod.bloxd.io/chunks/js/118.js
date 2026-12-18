export const id = 118;
export const ids = [118];
export const modules = {
  7760: ee => {
    function Pe(ee) {
      return ee instanceof Map ? ee.clear = ee.delete = ee.set = function() {
        throw new Error("map is read-only")
      } : ee instanceof Set && (ee.add = ee.clear = ee.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ee), Object.getOwnPropertyNames(ee).forEach((Ne => {
        const Me = ee[Ne],
          qe = typeof Me;
        "object" !== qe && "function" !== qe || Object.isFrozen(Me) || Pe(Me)
      })), ee
    }
    class Ne {
      constructor(ee) {
        void 0 === ee.data && (ee.data = {}), this.data = ee.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Me(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function qe(ee) {
      const Pe = Object.create(null);
      for (const ye in ee) Pe[ye] = ee[ye];
      for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
      return Me.forEach((function(ee) {
        for (const Ne in ee) Pe[Ne] = ee[Ne]
      })), Pe
    }
    const ye = ee => !!ee.scope;
    class Ye {
      constructor(ee, Pe) {
        this.buffer = "", this.classPrefix = Pe.classPrefix, ee.walk(this)
      }
      addText(ee) {
        this.buffer += Me(ee)
      }
      openNode(ee) {
        if (!ye(ee)) return;
        const Pe = ((ee, Pe) => {
          let {
            prefix: Ne
          } = Pe;
          if (ee.startsWith("language:")) return ee.replace("language:", "language-");
          if (ee.includes(".")) {
            const Pe = ee.split(".");
            return [`${Ne}${Pe.shift()}`, ...Pe.map(((ee, Pe) => `${ee}${"_".repeat(Pe+1)}`))].join(" ")
          }
          return `${Ne}${ee}`
        })(ee.scope, {
          prefix: this.classPrefix
        });
        this.span(Pe)
      }
      closeNode(ee) {
        ye(ee) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ee) {
        this.buffer += `<span class="${ee}">`
      }
    }
    const te = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pe = {
        children: []
      };
      return Object.assign(Pe, ee), Pe
    };
    class le {
      constructor() {
        this.jV = te(), this.stack = [this.jV]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.jV
      }
      add(ee) {
        this.top.children.push(ee)
      }
      openNode(ee) {
        const Pe = te({
          scope: ee
        });
        this.add(Pe), this.stack.push(Pe)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.jV, null, 4)
      }
      walk(ee) {
        return this.constructor._walk(ee, this.jV)
      }
      static _walk(ee, Pe) {
        return "string" === typeof Pe ? ee.addText(Pe) : Pe.children && (ee.openNode(Pe), Pe.children.forEach((Pe => this._walk(ee, Pe))), ee.closeNode(Pe)), ee
      }
      static _collapse(ee) {
        "string" !== typeof ee && ee.children && (ee.children.every((ee => "string" === typeof ee)) ? ee.children = [ee.children.join("")] : ee.children.forEach((ee => {
          le._collapse(ee)
        })))
      }
    }
    class se extends le {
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
      __addSublanguage(ee, Pe) {
        const Ne = ee.root;
        Pe && (Ne.scope = `language:${Pe}`), this.add(Ne)
      }
      toHTML() {
        return new Ye(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Qe(ee) {
      return ee ? "string" === typeof ee ? ee : ee.source : null
    }

    function xe(ee) {
      return me("(?=", ee, ")")
    }

    function Re(ee) {
      return me("(?:", ee, ")*")
    }

    function Le(ee) {
      return me("(?:", ee, ")?")
    }

    function me() {
      for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
      return Pe.map((ee => Qe(ee))).join("")
    }

    function he() {
      for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
      const Me = function(ee) {
        const Pe = ee[ee.length - 1];
        return "object" === typeof Pe && Pe.constructor === Object ? (ee.splice(ee.length - 1, 1), Pe) : {}
      }(Pe);
      return "(" + (Me.capture ? "" : "?:") + Pe.map((ee => Qe(ee))).join("|") + ")"
    }

    function ue(ee) {
      return new RegExp(ee.toString() + "|").exec("").length - 1
    }
    const He = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Xe(ee, Pe) {
      let {
        joinWith: Ne
      } = Pe, Me = 0;
      return ee.map((ee => {
        Me += 1;
        const Pe = Me;
        let Ne = Qe(ee),
          qe = "";
        for (; Ne.length > 0;) {
          const ee = He.exec(Ne);
          if (!ee) {
            qe += Ne;
            break
          }
          qe += Ne.substring(0, ee.index), Ne = Ne.substring(ee.index + ee[0].length), "\\" === ee[0][0] && ee[1] ? qe += "\\" + String(Number(ee[1]) + Pe) : (qe += ee[0], "(" === ee[0] && Me++)
        }
        return qe
      })).map((ee => `(${ee})`)).join(Ne)
    }
    const de = "[a-zA-Z]\\w*",
      Ve = "[a-zA-Z_]\\w*",
      Fe = "\\b\\d+(\\.\\d+)?",
      Se = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Ze = "\\b(0b[01]+)",
      je = {
        bx: "\\\\[\\s\\S]",
        relevance: 0
      },
      Ke = {
        scope: "string",
        bx: "'",
        end: "'",
        illegal: "\\n",
        contains: [je]
      },
      ze = {
        scope: "string",
        bx: '"',
        end: '"',
        illegal: "\\n",
        contains: [je]
      },
      We = function(ee, Pe) {
        const Ne = qe({
          scope: "comment",
          bx: ee,
          end: Pe,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Ne.contains.push({
          scope: "doctag",
          bx: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Me = he("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Ne.contains.push({
          bx: me(/[ ]+/, "(", Me, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Ne
      },
      ke = We("//", "$"),
      De = We("/\\*", "\\*/"),
      Je = We("#", "$"),
      ve = {
        scope: "number",
        bx: Fe,
        relevance: 0
      },
      pe = {
        scope: "number",
        bx: Se,
        relevance: 0
      },
      Ae = {
        scope: "number",
        bx: Ze,
        relevance: 0
      },
      ne = {
        scope: "regexp",
        bx: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [je, {
          bx: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [je]
        }]
      },
      Ue = {
        scope: "title",
        bx: de,
        relevance: 0
      },
      we = {
        scope: "title",
        bx: Ve,
        relevance: 0
      },
      Ee = {
        bx: "\\.\\s*" + Ve,
        relevance: 0
      };
    var Te = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Ke,
      BACKSLASH_ESCAPE: je,
      BINARY_NUMBER_MODE: Ae,
      BINARY_NUMBER_RE: Ze,
      COMMENT: We,
      C_BLOCK_COMMENT_MODE: De,
      C_LINE_COMMENT_MODE: ke,
      C_NUMBER_MODE: pe,
      C_NUMBER_RE: Se,
      END_SAME_AS_BEGIN: function(ee) {
        return Object.assign(ee, {
          "on:begin": (ee, Pe) => {
            Pe.data._beginMatch = ee[1]
          },
          "on:end": (ee, Pe) => {
            Pe.data._beginMatch !== ee[1] && Pe.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Je,
      IDENT_RE: de,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Ee,
      NUMBER_MODE: ve,
      NUMBER_RE: Fe,
      PHRASAL_WORDS_MODE: {
        bx: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ze,
      REGEXP_MODE: ne,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Pe = /^#![ ]*\//;
        return ee.binary && (ee.bx = me(Pe, /.*\b/, ee.binary, /\b.*/)), qe({
          scope: "meta",
          bx: Pe,
          end: /$/,
          relevance: 0,
          "on:begin": (ee, Pe) => {
            0 !== ee.index && Pe.ignoreMatch()
          }
        }, ee)
      },
      TITLE_MODE: Ue,
      UNDERSCORE_IDENT_RE: Ve,
      UNDERSCORE_TITLE_MODE: we
    });

    function oe(ee, Pe) {
      "." === ee.input[ee.index - 1] && Pe.ignoreMatch()
    }

    function ge(ee, Pe) {
      void 0 !== ee.className && (ee.scope = ee.className, delete ee.className)
    }

    function Ge(ee, Pe) {
      Pe && ee.beginKeywords && (ee.bx = "\\b(" + ee.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ee.__beforeBegin = oe, ee.keywords = ee.keywords || ee.beginKeywords, delete ee.beginKeywords, void 0 === ee.relevance && (ee.relevance = 0))
    }

    function re(ee, Pe) {
      Array.isArray(ee.illegal) && (ee.illegal = he(...ee.illegal))
    }

    function Be(ee, Pe) {
      if (ee.match) {
        if (ee.bx || ee.end) throw new Error("begin & end are not supported with match");
        ee.bx = ee.match, delete ee.match
      }
    }

    function Ce(ee, Pe) {
      void 0 === ee.relevance && (ee.relevance = 1)
    }
    const fe = (ee, Pe) => {
        if (!ee.beforeMatch) return;
        if (ee.starts) throw new Error("beforeMatch cannot be used with starts");
        const Ne = Object.assign({}, ee);
        Object.keys(ee).forEach((Pe => {
          delete ee[Pe]
        })), ee.keywords = Ne.keywords, ee.bx = me(Ne.beforeMatch, xe(Ne.bx)), ee.starts = {
          relevance: 0,
          contains: [Object.assign(Ne, {
            endsParent: !0
          })]
        }, ee.relevance = 0, delete Ne.beforeMatch
      },
      Ie = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function ie(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Me = Object.create(null);
      return "string" === typeof ee ? qe(Ne, ee.split(" ")) : Array.isArray(ee) ? qe(Ne, ee) : Object.keys(ee).forEach((function(Ne) {
        Object.assign(Me, ie(ee[Ne], Pe, Ne))
      })), Me;

      function qe(ee, Ne) {
        Pe && (Ne = Ne.map((ee => ee.toLowerCase()))), Ne.forEach((function(Pe) {
          const Ne = Pe.split("|");
          Me[Ne[0]] = [ee, Oe(Ne[0], Ne[1])]
        }))
      }
    }

    function Oe(ee, Pe) {
      return Pe ? Number(Pe) : function(ee) {
        return Ie.includes(ee.toLowerCase())
      }(ee) ? 0 : 1
    }
    const ce = {},
      ae = ee => {
        console.error(ee)
      },
      be = function(ee) {
        for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
        console.log(`WARN: ${ee}`, ...Ne)
      },
      eP = (ee, Pe) => {
        ce[`${ee}/${Pe}`] || (console.log(`Deprecated as of ${ee}. ${Pe}`), ce[`${ee}/${Pe}`] = !0)
      },
      PP = new Error;

    function NP(ee, Pe, Ne) {
      let {
        key: Me
      } = Ne, qe = 0;
      const ye = ee[Me],
        Ye = {},
        te = {};
      for (let le = 1; le <= Pe.length; le++) te[le + qe] = ye[le], Ye[le + qe] = !0, qe += ue(Pe[le - 1]);
      ee[Me] = te, ee[Me]._emit = Ye, ee[Me]._multi = !0
    }

    function MP(ee) {
      ! function(ee) {
        ee.scope && "object" === typeof ee.scope && null !== ee.scope && (ee.beginScope = ee.scope, delete ee.scope)
      }(ee), "string" === typeof ee.beginScope && (ee.beginScope = {
          _wrap: ee.beginScope
        }), "string" === typeof ee.endScope && (ee.endScope = {
          _wrap: ee.endScope
        }),
        function(ee) {
          if (Array.isArray(ee.bx)) {
            if (ee.skip || ee.excludeBegin || ee.returnBegin) throw ae("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), PP;
            if ("object" !== typeof ee.beginScope || null === ee.beginScope) throw ae("beginScope must be object"), PP;
            NP(ee, ee.bx, {
              key: "beginScope"
            }), ee.bx = Xe(ee.bx, {
              joinWith: ""
            })
          }
        }(ee),
        function(ee) {
          if (Array.isArray(ee.end)) {
            if (ee.skip || ee.excludeEnd || ee.returnEnd) throw ae("skip, excludeEnd, returnEnd not compatible with endScope: {}"), PP;
            if ("object" !== typeof ee.endScope || null === ee.endScope) throw ae("endScope must be object"), PP;
            NP(ee, ee.end, {
              key: "endScope"
            }), ee.end = Xe(ee.end, {
              joinWith: ""
            })
          }
        }(ee)
    }

    function qP(ee) {
      function Pe(Pe, Ne) {
        return new RegExp(Qe(Pe), "m" + (ee.case_insensitive ? "i" : "") + (ee.unicodeRegex ? "u" : "") + (Ne ? "g" : ""))
      }
      class Ne {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ee, Pe) {
          Pe.position = this.position++, this.matchIndexes[this.matchAt] = Pe, this.regexes.push([Pe, ee]), this.matchAt += ue(ee) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ee = this.regexes.map((ee => ee[1]));
          this.matcherRe = Pe(Xe(ee, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ee) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Pe = this.matcherRe.exec(ee);
          if (!Pe) return null;
          const Ne = Pe.findIndex(((ee, Pe) => Pe > 0 && void 0 !== ee)),
            Me = this.matchIndexes[Ne];
          return Pe.splice(0, Ne), Object.assign(Pe, Me)
        }
      }
      class Me {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ee) {
          if (this.multiRegexes[ee]) return this.multiRegexes[ee];
          const Pe = new Ne;
          return this.rules.slice(ee).forEach((ee => {
            let [Ne, Me] = ee;
            return Pe.addRule(Ne, Me)
          })), Pe.compile(), this.multiRegexes[ee] = Pe, Pe
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ee, Pe) {
          this.rules.push([ee, Pe]), "bx" === Pe.type && this.count++
        }
        exec(ee) {
          const Pe = this.getMatcher(this.regexIndex);
          Pe.lastIndex = this.lastIndex;
          let Ne = Pe.exec(ee);
          if (this.resumingScanAtSamePosition())
            if (Ne && Ne.index === this.lastIndex);
            else {
              const Pe = this.getMatcher(0);
              Pe.lastIndex = this.lastIndex + 1, Ne = Pe.exec(ee)
            } return Ne && (this.regexIndex += Ne.position + 1, this.regexIndex === this.count && this.considerAll()), Ne
        }
      }
      if (ee.compilerExtensions || (ee.compilerExtensions = []), ee.contains && ee.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ee.classNameAliases = qe(ee.classNameAliases || {}),
        function Ne(ye, Ye) {
          const te = ye;
          if (ye.isCompiled) return te;
          [ge, Be, MP, fe].forEach((ee => ee(ye, Ye))), ee.compilerExtensions.forEach((ee => ee(ye, Ye))), ye.__beforeBegin = null, [Ge, re, Ce].forEach((ee => ee(ye, Ye))), ye.isCompiled = !0;
          let le = null;
          return "object" === typeof ye.keywords && ye.keywords.$pattern && (ye.keywords = Object.assign({}, ye.keywords), le = ye.keywords.$pattern, delete ye.keywords.$pattern), le = le || /\w+/, ye.keywords && (ye.keywords = ie(ye.keywords, ee.case_insensitive)), te.keywordPatternRe = Pe(le, !0), Ye && (ye.bx || (ye.bx = /\B|\b/), te.beginRe = Pe(te.bx), ye.end || ye.endsWithParent || (ye.end = /\B|\b/), ye.end && (te.endRe = Pe(te.end)), te.terminatorEnd = Qe(te.end) || "", ye.endsWithParent && Ye.terminatorEnd && (te.terminatorEnd += (ye.end ? "|" : "") + Ye.terminatorEnd)), ye.illegal && (te.illegalRe = Pe(ye.illegal)), ye.contains || (ye.contains = []), ye.contains = [].concat(...ye.contains.map((function(ee) {
            return function(ee) {
              ee.variants && !ee.cachedVariants && (ee.cachedVariants = ee.variants.map((function(Pe) {
                return qe(ee, {
                  variants: null
                }, Pe)
              })));
              if (ee.cachedVariants) return ee.cachedVariants;
              if (yP(ee)) return qe(ee, {
                starts: ee.starts ? qe(ee.starts) : null
              });
              if (Object.isFrozen(ee)) return qe(ee);
              return ee
            }("self" === ee ? ye : ee)
          }))), ye.contains.forEach((function(ee) {
            Ne(ee, te)
          })), ye.starts && Ne(ye.starts, Ye), te.matcher = function(ee) {
            const Pe = new Me;
            return ee.contains.forEach((ee => Pe.addRule(ee.bx, {
              rule: ee,
              type: "bx"
            }))), ee.terminatorEnd && Pe.addRule(ee.terminatorEnd, {
              type: "end"
            }), ee.illegal && Pe.addRule(ee.illegal, {
              type: "illegal"
            }), Pe
          }(te), te
        }(ee)
    }

    function yP(ee) {
      return !!ee && (ee.endsWithParent || yP(ee.starts))
    }
    class YP extends Error {
      constructor(ee, Pe) {
        super(ee), this.name = "HTMLInjectionError", this.html = Pe
      }
    }
    const tP = Me,
      lP = qe,
      sP = Symbol("nomatch"),
      QP = function(ee) {
        const Me = Object.create(null),
          qe = Object.create(null),
          ye = [];
        let Ye = !0;
        const te = "Could not find the language '{}', did you forget to load/include a language module?",
          le = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Qe = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: se
        };

        function ue(ee) {
          return Qe.noHighlightRe.test(ee)
        }

        function He(ee, Pe, Ne) {
          let Me = "",
            qe = "";
          "object" === typeof Pe ? (Me = ee, Ne = Pe.ignoreIllegals, qe = Pe.language) : (eP("10.7.0", "highlight(lang, code, ...args) has been deprecated."), eP("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), qe = ee, Me = Pe), void 0 === Ne && (Ne = !0);
          const ye = {
            code: Me,
            language: qe
          };
          ze("before:highlight", ye);
          const Ye = ye.result ? ye.result : Xe(ye.language, ye.code, Ne);
          return Ye.code = ye.code, ze("after:highlight", Ye), Ye
        }

        function Xe(ee, Pe, qe, ye) {
          const le = Object.create(null);

          function se() {
            if (!ze.keywords) return void ke.addText(De);
            let ee = 0;
            ze.keywordPatternRe.lastIndex = 0;
            let Pe = ze.keywordPatternRe.exec(De),
              Ne = "";
            for (; Pe;) {
              Ne += De.substring(ee, Pe.index);
              const qe = Se.case_insensitive ? Pe[0].toLowerCase() : Pe[0],
                ye = (Me = qe, ze.keywords[Me]);
              if (ye) {
                const [ee, Me] = ye;
                if (ke.addText(Ne), Ne = "", le[qe] = (le[qe] || 0) + 1, le[qe] <= 7 && (Je += Me), ee.startsWith("_")) Ne += Pe[0];
                else {
                  const Ne = Se.classNameAliases[ee] || ee;
                  Re(Pe[0], Ne)
                }
              } else Ne += Pe[0];
              ee = ze.keywordPatternRe.lastIndex, Pe = ze.keywordPatternRe.exec(De)
            }
            var Me;
            Ne += De.substring(ee), ke.addText(Ne)
          }

          function xe() {
            null != ze.subLanguage ? function() {
              if ("" === De) return;
              let ee = null;
              if ("string" === typeof ze.subLanguage) {
                if (!Me[ze.subLanguage]) return void ke.addText(De);
                ee = Xe(ze.subLanguage, De, !0, We[ze.subLanguage]), We[ze.subLanguage] = ee._top
              } else ee = de(De, ze.subLanguage.length ? ze.subLanguage : null);
              ze.relevance > 0 && (Je += ee.relevance), ke.__addSublanguage(ee._emitter, ee.language)
            }() : se(), De = ""
          }

          function Re(ee, Pe) {
            "" !== ee && (ke.startScope(Pe), ke.addText(ee), ke.endScope())
          }

          function Le(ee, Pe) {
            let Ne = 1;
            const Me = Pe.length - 1;
            for (; Ne <= Me;) {
              if (!ee._emit[Ne]) {
                Ne++;
                continue
              }
              const Me = Se.classNameAliases[ee[Ne]] || ee[Ne],
                qe = Pe[Ne];
              Me ? Re(qe, Me) : (De = qe, se(), De = ""), Ne++
            }
          }

          function me(ee, Pe) {
            return ee.scope && "string" === typeof ee.scope && ke.openNode(Se.classNameAliases[ee.scope] || ee.scope), ee.beginScope && (ee.beginScope._wrap ? (Re(De, Se.classNameAliases[ee.beginScope._wrap] || ee.beginScope._wrap), De = "") : ee.beginScope._multi && (Le(ee.beginScope, Pe), De = "")), ze = Object.create(ee, {
              parent: {
                value: ze
              }
            }), ze
          }

          function he(ee, Pe, Me) {
            let qe = function(ee, Pe) {
              const Ne = ee && ee.exec(Pe);
              return Ne && 0 === Ne.index
            }(ee.endRe, Me);
            if (qe) {
              if (ee["on:end"]) {
                const Me = new Ne(ee);
                ee["on:end"](Pe, Me), Me.isMatchIgnored && (qe = !1)
              }
              if (qe) {
                for (; ee.endsParent && ee.parent;) ee = ee.parent;
                return ee
              }
            }
            if (ee.endsWithParent) return he(ee.parent, Pe, Me)
          }

          function ue(ee) {
            return 0 === ze.matcher.regexIndex ? (De += ee[0], 1) : (Ae = !0, 0)
          }

          function He(ee) {
            const Ne = ee[0],
              Me = Pe.substring(ee.index),
              qe = he(ze, ee, Me);
            if (!qe) return sP;
            const ye = ze;
            ze.endScope && ze.endScope._wrap ? (xe(), Re(Ne, ze.endScope._wrap)) : ze.endScope && ze.endScope._multi ? (xe(), Le(ze.endScope, ee)) : ye.skip ? De += Ne : (ye.returnEnd || ye.excludeEnd || (De += Ne), xe(), ye.excludeEnd && (De = Ne));
            do {
              ze.scope && ke.closeNode(), ze.skip || ze.subLanguage || (Je += ze.relevance), ze = ze.parent
            } while (ze !== qe.parent);
            return qe.starts && me(qe.starts, ee), ye.returnEnd ? 0 : Ne.length
          }
          let Ve = {};

          function Fe(Me, ye) {
            const te = ye && ye[0];
            if (De += Me, null == te) return xe(), 0;
            if ("bx" === Ve.type && "end" === ye.type && Ve.index === ye.index && "" === te) {
              if (De += Pe.slice(ye.index, ye.index + 1), !Ye) {
                const Pe = new Error(`0 width match regex (${ee})`);
                throw Pe.languageName = ee, Pe.badRule = Ve.rule, Pe
              }
              return 1
            }
            if (Ve = ye, "bx" === ye.type) return function(ee) {
              const Pe = ee[0],
                Me = ee.rule,
                qe = new Ne(Me),
                ye = [Me.__beforeBegin, Me["on:begin"]];
              for (const Ne of ye)
                if (Ne && (Ne(ee, qe), qe.isMatchIgnored)) return ue(Pe);
              return Me.skip ? De += Pe : (Me.excludeBegin && (De += Pe), xe(), Me.returnBegin || Me.excludeBegin || (De = Pe)), me(Me, ee), Me.returnBegin ? 0 : Pe.length
            }(ye);
            if ("illegal" === ye.type && !qe) {
              const ee = new Error('Illegal lexeme "' + te + '" for mode "' + (ze.scope || "<unnamed>") + '"');
              throw ee.mode = ze, ee
            }
            if ("end" === ye.type) {
              const ee = He(ye);
              if (ee !== sP) return ee
            }
            if ("illegal" === ye.type && "" === te) return De += "\n", 1;
            if (pe > 1e5 && pe > 3 * ye.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return De += te, te.length
          }
          const Se = Ze(ee);
          if (!Se) throw ae(te.replace("{}", ee)), new Error('Unknown language: "' + ee + '"');
          const je = qP(Se);
          let Ke = "",
            ze = ye || je;
          const We = {},
            ke = new Qe.__emitter(Qe);
          ! function() {
            const ee = [];
            for (let Pe = ze; Pe !== Se; Pe = Pe.parent) Pe.scope && ee.unshift(Pe.scope);
            ee.forEach((ee => ke.openNode(ee)))
          }();
          let De = "",
            Je = 0,
            ve = 0,
            pe = 0,
            Ae = !1;
          try {
            if (Se.__emitTokens) Se.__emitTokens(Pe, ke);
            else {
              for (ze.matcher.considerAll();;) {
                pe++, Ae ? Ae = !1 : ze.matcher.considerAll(), ze.matcher.lastIndex = ve;
                const ee = ze.matcher.exec(Pe);
                if (!ee) break;
                const Ne = Fe(Pe.substring(ve, ee.index), ee);
                ve = ee.index + Ne
              }
              Fe(Pe.substring(ve))
            }
            return ke.finalize(), Ke = ke.toHTML(), {
              language: ee,
              value: Ke,
              relevance: Je,
              illegal: !1,
              _emitter: ke,
              _top: ze
            }
          } catch (ne) {
            if (ne.message && ne.message.includes("Illegal")) return {
              language: ee,
              value: tP(Pe),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: ne.message,
                index: ve,
                context: Pe.slice(ve - 100, ve + 100),
                mode: ne.mode,
                resultSoFar: Ke
              },
              _emitter: ke
            };
            if (Ye) return {
              language: ee,
              value: tP(Pe),
              illegal: !1,
              relevance: 0,
              errorRaised: ne,
              _emitter: ke,
              _top: ze
            };
            throw ne
          }
        }

        function de(ee, Pe) {
          Pe = Pe || Qe.languages || Object.keys(Me);
          const Ne = function(ee) {
              const Pe = {
                value: tP(ee),
                illegal: !1,
                relevance: 0,
                _top: le,
                _emitter: new Qe.__emitter(Qe)
              };
              return Pe._emitter.addText(ee), Pe
            }(ee),
            qe = Pe.filter(Ze).filter(Ke).map((Pe => Xe(Pe, ee, !1)));
          qe.unshift(Ne);
          const ye = qe.sort(((ee, Pe) => {
              if (ee.relevance !== Pe.relevance) return Pe.relevance - ee.relevance;
              if (ee.language && Pe.language) {
                if (Ze(ee.language).supersetOf === Pe.language) return 1;
                if (Ze(Pe.language).supersetOf === ee.language) return -1
              }
              return 0
            })),
            [Ye, te] = ye,
            se = Ye;
          return se.secondBest = te, se
        }

        function Ve(ee) {
          let Pe = null;
          const Ne = function(ee) {
            let Pe = ee.className + " ";
            Pe += ee.parentNode ? ee.parentNode.className : "";
            const Ne = Qe.languageDetectRe.exec(Pe);
            if (Ne) {
              const Pe = Ze(Ne[1]);
              return Pe || (be(te.replace("{}", Ne[1])), be("Falling back to no-highlight mode for this block.", ee)), Pe ? Ne[1] : "no-highlight"
            }
            return Pe.split(/\s+/).find((ee => ue(ee) || Ze(ee)))
          }(ee);
          if (ue(Ne)) return;
          if (ze("before:highlightElement", {
              el: ee,
              language: Ne
            }), ee.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ee);
          if (ee.children.length > 0 && (Qe.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ee)), Qe.throwUnescapedHTML)) {
            throw new YP("One of your code blocks includes unescaped HTML.", ee.innerHTML)
          }
          Pe = ee;
          const Me = Pe.textContent,
            ye = Ne ? He(Me, {
              language: Ne,
              ignoreIllegals: !0
            }) : de(Me);
          ee.innerHTML = ye.value, ee.dataset.highlighted = "yes",
            function(ee, Pe, Ne) {
              const Me = Pe && qe[Pe] || Ne;
              ee.classList.add("hljs"), ee.classList.add(`language-${Me}`)
            }(ee, Ne, ye.language), ee.result = {
              language: ye.language,
              re: ye.relevance,
              relevance: ye.relevance
            }, ye.secondBest && (ee.secondBest = {
              language: ye.secondBest.language,
              relevance: ye.secondBest.relevance
            }), ze("after:highlightElement", {
              el: ee,
              result: ye,
              text: Me
            })
        }
        let Fe = !1;

        function Se() {
          if ("loading" === document.readyState) return Fe || window.addEventListener("DOMContentLoaded", (function() {
            Se()
          }), !1), void(Fe = !0);
          document.querySelectorAll(Qe.cssSelector).forEach(Ve)
        }

        function Ze(ee) {
          return ee = (ee || "").toLowerCase(), Me[ee] || Me[qe[ee]]
        }

        function je(ee, Pe) {
          let {
            languageName: Ne
          } = Pe;
          "string" === typeof ee && (ee = [ee]), ee.forEach((ee => {
            qe[ee.toLowerCase()] = Ne
          }))
        }

        function Ke(ee) {
          const Pe = Ze(ee);
          return Pe && !Pe.disableAutodetect
        }

        function ze(ee, Pe) {
          const Ne = ee;
          ye.forEach((function(ee) {
            ee[Ne] && ee[Ne](Pe)
          }))
        }
        Object.assign(ee, {
          highlight: He,
          highlightAuto: de,
          highlightAll: Se,
          highlightElement: Ve,
          highlightBlock: function(ee) {
            return eP("10.7.0", "highlightBlock will be removed entirely in v12.0"), eP("10.7.0", "Please use highlightElement now."), Ve(ee)
          },
          configure: function(ee) {
            Qe = lP(Qe, ee)
          },
          initHighlighting: () => {
            Se(), eP("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Se(), eP("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Pe, Ne) {
            let qe = null;
            try {
              qe = Ne(ee)
            } catch (ye) {
              if (ae("Language definition for '{}' could not be registered.".replace("{}", Pe)), !Ye) throw ye;
              ae(ye), qe = le
            }
            qe.name || (qe.name = Pe), Me[Pe] = qe, qe.rawDefinition = Ne.bind(null, ee), qe.aliases && je(qe.aliases, {
              languageName: Pe
            })
          },
          unregisterLanguage: function(ee) {
            delete Me[ee];
            for (const Pe of Object.keys(qe)) qe[Pe] === ee && delete qe[Pe]
          },
          listLanguages: function() {
            return Object.keys(Me)
          },
          getLanguage: Ze,
          registerAliases: je,
          autoDetection: Ke,
          inherit: lP,
          addPlugin: function(ee) {
            ! function(ee) {
              ee["before:highlightBlock"] && !ee["before:highlightElement"] && (ee["before:highlightElement"] = Pe => {
                ee["before:highlightBlock"](Object.assign({
                  block: Pe.el
                }, Pe))
              }), ee["after:highlightBlock"] && !ee["after:highlightElement"] && (ee["after:highlightElement"] = Pe => {
                ee["after:highlightBlock"](Object.assign({
                  block: Pe.el
                }, Pe))
              })
            }(ee), ye.push(ee)
          },
          removePlugin: function(ee) {
            const Pe = ye.indexOf(ee); - 1 !== Pe && ye.splice(Pe, 1)
          }
        }), ee.debugMode = function() {
          Ye = !1
        }, ee.safeMode = function() {
          Ye = !0
        }, ee.versionString = "11.11.1", ee.regex = {
          concat: me,
          lookahead: xe,
          either: he,
          optional: Le,
          anyNumberOfTimes: Re
        };
        for (const Ne in Te) "object" === typeof Te[Ne] && Pe(Te[Ne]);
        return Object.assign(ee, Te), ee
      },
      xP = QP({});
    xP.newInstance = () => QP({}), ee.exports = xP, xP.HighlightJS = xP, xP.default = xP
  },
  7755: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = Ne(7760)
  },
  7767: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe
    });
    const Me = "[A-Za-z$_][0-9A-Za-z$_]*",
      qe = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ye = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ye = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      te = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      le = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      se = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Qe = [].concat(le, Ye, te);

    function xe(ee) {
      const Pe = ee.regex,
        Ne = Me,
        xe = "<>",
        Re = "</>",
        Le = {
          bx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Pe) => {
            const Ne = ee[0].length + ee.index,
              Me = ee.input[Ne];
            if ("<" === Me || "," === Me) return void Pe.ignoreMatch();
            let qe;
            ">" === Me && (((ee, Pe) => {
              let {
                after: Ne
              } = Pe;
              const Me = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(Me, Ne)
            })(ee, {
              after: Ne
            }) || Pe.ignoreMatch());
            const ye = ee.input.substring(Ne);
            ((qe = ye.match(/^\s*=/)) || (qe = ye.match(/^\s+extends\s+/)) && 0 === qe.index) && Pe.ignoreMatch()
          }
        },
        me = {
          $pattern: Me,
          keyword: qe,
          literal: ye,
          built_in: Qe,
          "variable.language": se
        },
        he = "[0-9](_?[0-9])*",
        ue = `\\.(${he})`,
        He = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Xe = {
          className: "number",
          variants: [{
            bx: `(\\b(${He})((${ue})|\\.)?|(${ue}))[eE][+-]?(${he})\\b`
          }, {
            bx: `\\b(${He})\\b((${ue})\\b|\\.)?|(${ue})\\b`
          }, {
            bx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            bx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            bx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            bx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            bx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        de = {
          className: "subst",
          bx: "\\$\\{",
          end: "\\}",
          keywords: me,
          contains: []
        },
        Ve = {
          bx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "xml"
          }
        },
        Fe = {
          bx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "css"
          }
        },
        Se = {
          bx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "graphql"
          }
        },
        Ze = {
          className: "string",
          bx: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, de]
        },
        je = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              bx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                bx: "@[A-Za-z]+"
              }, {
                className: "type",
                bx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                bx: Ne + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                bx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        Ke = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, {
          match: /\$\d+/
        }, Xe];
      de.contains = Ke.concat({
        bx: /\{/,
        end: /\}/,
        keywords: me,
        contains: ["self"].concat(Ke)
      });
      const ze = [].concat(je, de.contains),
        We = ze.concat([{
          bx: /(\s*)\(/,
          end: /\)/,
          keywords: me,
          contains: ["self"].concat(ze)
        }]),
        ke = {
          className: "params",
          bx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: me,
          contains: We
        },
        De = {
          variants: [{
            match: [/class/, /\s+/, Ne, /\s+/, /extends/, /\s+/, Pe.concat(Ne, "(", Pe.concat(/\./, Ne), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ne],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Je = {
          relevance: 0,
          match: Pe.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ye, ...te]
          }
        },
        ve = {
          variants: [{
            match: [/function/, /\s+/, Ne, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ke],
          illegal: /%/
        };
      const pe = {
        match: Pe.concat(/\b/, (Ae = [...le, "super", "import"].map((ee => `${ee}\\s*\\(`)), Pe.concat("(?!", Ae.join("|"), ")")), Ne, Pe.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ae;
      const ne = {
          bx: Pe.concat(/\./, Pe.lookahead(Pe.concat(Ne, /(?![0-9A-Za-z$_(])/))),
          end: Ne,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ue = {
          match: [/get|set/, /\s+/, Ne, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            bx: /\(\)/
          }, ke]
        },
        we = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Ee = {
          match: [/const|var|let/, /\s+/, Ne, /\s*/, /=\s*/, /(async\s*)?/, Pe.lookahead(we)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ke]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: me,
        exports: {
          PARAMS_CONTAINS: We,
          CLASS_REFERENCE: Je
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
          bx: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, je, {
          match: /\$\d+/
        }, Xe, Je, {
          scope: "attr",
          match: Ne + Pe.lookahead(":"),
          relevance: 0
        }, Ee, {
          bx: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [je, ee.REGEXP_MODE, {
            className: "function",
            bx: we,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                bx: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                bx: /\(\s*\)/,
                skip: !0
              }, {
                bx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: me,
                contains: We
              }]
            }]
          }, {
            bx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              bx: xe,
              end: Re
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              bx: Le.bx,
              "on:begin": Le.isTrulyOpeningTag,
              end: Le.end
            }],
            subLanguage: "xml",
            contains: [{
              bx: Le.bx,
              end: Le.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ve, {
          beginKeywords: "while if switch catch for"
        }, {
          bx: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ke, ee.inherit(ee.TITLE_MODE, {
            bx: Ne,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, ne, {
          match: "\\$" + Ne,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ke]
        }, pe, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, De, Ue, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7773: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Re
    });
    const Me = "[A-Za-z$_][0-9A-Za-z$_]*",
      qe = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ye = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Ye = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      te = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      le = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      se = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Qe = [].concat(le, Ye, te);

    function xe(ee) {
      const Pe = ee.regex,
        Ne = Me,
        xe = "<>",
        Re = "</>",
        Le = {
          bx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Pe) => {
            const Ne = ee[0].length + ee.index,
              Me = ee.input[Ne];
            if ("<" === Me || "," === Me) return void Pe.ignoreMatch();
            let qe;
            ">" === Me && (((ee, Pe) => {
              let {
                after: Ne
              } = Pe;
              const Me = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(Me, Ne)
            })(ee, {
              after: Ne
            }) || Pe.ignoreMatch());
            const ye = ee.input.substring(Ne);
            ((qe = ye.match(/^\s*=/)) || (qe = ye.match(/^\s+extends\s+/)) && 0 === qe.index) && Pe.ignoreMatch()
          }
        },
        me = {
          $pattern: Me,
          keyword: qe,
          literal: ye,
          built_in: Qe,
          "variable.language": se
        },
        he = "[0-9](_?[0-9])*",
        ue = `\\.(${he})`,
        He = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Xe = {
          className: "number",
          variants: [{
            bx: `(\\b(${He})((${ue})|\\.)?|(${ue}))[eE][+-]?(${he})\\b`
          }, {
            bx: `\\b(${He})\\b((${ue})\\b|\\.)?|(${ue})\\b`
          }, {
            bx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            bx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            bx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            bx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            bx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        de = {
          className: "subst",
          bx: "\\$\\{",
          end: "\\}",
          keywords: me,
          contains: []
        },
        Ve = {
          bx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "xml"
          }
        },
        Fe = {
          bx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "css"
          }
        },
        Se = {
          bx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, de],
            subLanguage: "graphql"
          }
        },
        Ze = {
          className: "string",
          bx: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, de]
        },
        je = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              bx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                bx: "@[A-Za-z]+"
              }, {
                className: "type",
                bx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                bx: Ne + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                bx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        Ke = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, {
          match: /\$\d+/
        }, Xe];
      de.contains = Ke.concat({
        bx: /\{/,
        end: /\}/,
        keywords: me,
        contains: ["self"].concat(Ke)
      });
      const ze = [].concat(je, de.contains),
        We = ze.concat([{
          bx: /(\s*)\(/,
          end: /\)/,
          keywords: me,
          contains: ["self"].concat(ze)
        }]),
        ke = {
          className: "params",
          bx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: me,
          contains: We
        },
        De = {
          variants: [{
            match: [/class/, /\s+/, Ne, /\s+/, /extends/, /\s+/, Pe.concat(Ne, "(", Pe.concat(/\./, Ne), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ne],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Je = {
          relevance: 0,
          match: Pe.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Ye, ...te]
          }
        },
        ve = {
          variants: [{
            match: [/function/, /\s+/, Ne, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ke],
          illegal: /%/
        };
      const pe = {
        match: Pe.concat(/\b/, (Ae = [...le, "super", "import"].map((ee => `${ee}\\s*\\(`)), Pe.concat("(?!", Ae.join("|"), ")")), Ne, Pe.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Ae;
      const ne = {
          bx: Pe.concat(/\./, Pe.lookahead(Pe.concat(Ne, /(?![0-9A-Za-z$_(])/))),
          end: Ne,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Ue = {
          match: [/get|set/, /\s+/, Ne, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            bx: /\(\)/
          }, ke]
        },
        we = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Ee = {
          match: [/const|var|let/, /\s+/, Ne, /\s*/, /=\s*/, /(async\s*)?/, Pe.lookahead(we)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ke]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: me,
        exports: {
          PARAMS_CONTAINS: We,
          CLASS_REFERENCE: Je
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
          bx: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, je, {
          match: /\$\d+/
        }, Xe, Je, {
          scope: "attr",
          match: Ne + Pe.lookahead(":"),
          relevance: 0
        }, Ee, {
          bx: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [je, ee.REGEXP_MODE, {
            className: "function",
            bx: we,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                bx: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                bx: /\(\s*\)/,
                skip: !0
              }, {
                bx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: me,
                contains: We
              }]
            }]
          }, {
            bx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              bx: xe,
              end: Re
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              bx: Le.bx,
              "on:begin": Le.isTrulyOpeningTag,
              end: Le.end
            }],
            subLanguage: "xml",
            contains: [{
              bx: Le.bx,
              end: Le.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ve, {
          beginKeywords: "while if switch catch for"
        }, {
          bx: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ke, ee.inherit(ee.TITLE_MODE, {
            bx: Ne,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, ne, {
          match: "\\$" + Ne,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ke]
        }, pe, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, De, Ue, {
          match: /\$[(.]/
        }]
      }
    }

    function Re(ee) {
      const Pe = ee.regex,
        Ne = xe(ee),
        Ye = Me,
        te = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        le = {
          bx: [/namespace/, /\s+/, ee.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Re = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: te
          },
          contains: [Ne.exports.CLASS_REFERENCE]
        },
        Le = {
          $pattern: Me,
          keyword: qe.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: ye,
          built_in: Qe.concat(te),
          "variable.language": se
        },
        me = {
          className: "meta",
          bx: "@" + Ye
        },
        he = (ee, Pe, Ne) => {
          const Me = ee.contains.findIndex((ee => ee.label === Pe));
          if (-1 === Me) throw new Error("can not find mode to replace");
          ee.contains.splice(Me, 1, Ne)
        };
      Object.assign(Ne.keywords, Le), Ne.exports.PARAMS_CONTAINS.push(me);
      const ue = Ne.contains.find((ee => "attr" === ee.scope)),
        He = Object.assign({}, ue, {
          match: Pe.concat(Ye, Pe.lookahead(/\s*\?:/))
        });
      Ne.exports.PARAMS_CONTAINS.push([Ne.exports.CLASS_REFERENCE, ue, He]), Ne.contains = Ne.contains.concat([me, le, Re, He]), he(Ne, "shebang", ee.SHEBANG()), he(Ne, "use_strict", {
        className: "meta",
        relevance: 10,
        bx: /^\s*['"]use strict['"]/
      });
      return Ne.contains.find((ee => "func.def" === ee.label)).relevance = 0, Object.assign(Ne, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Ne
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);