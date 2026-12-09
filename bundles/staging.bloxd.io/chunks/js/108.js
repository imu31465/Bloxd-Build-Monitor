export const id = 108;
export const ids = [108];
export const modules = {
  6774: ee => {
    function Qe(ee) {
      return ee instanceof Map ? ee.clear = ee.delete = ee.set = function() {
        throw new Error("map is read-only")
      } : ee instanceof Set && (ee.add = ee.clear = ee.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ee), Object.getOwnPropertyNames(ee).forEach((je => {
        const le = ee[je],
          Me = typeof le;
        "object" !== Me && "function" !== Me || Object.isFrozen(le) || Qe(le)
      })), ee
    }
    class je {
      constructor(ee) {
        void 0 === ee.data && (ee.data = {}), this.data = ee.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function le(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Me(ee) {
      const Qe = Object.create(null);
      for (const ae in ee) Qe[ae] = ee[ae];
      for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
      return le.forEach((function(ee) {
        for (const je in ee) Qe[je] = ee[je]
      })), Qe
    }
    const ae = ee => !!ee.scope;
    class Re {
      constructor(ee, Qe) {
        this.buffer = "", this.classPrefix = Qe.classPrefix, ee.walk(this)
      }
      addText(ee) {
        this.buffer += le(ee)
      }
      openNode(ee) {
        if (!ae(ee)) return;
        const Qe = ((ee, Qe) => {
          let {
            prefix: je
          } = Qe;
          if (ee.startsWith("language:")) return ee.replace("language:", "language-");
          if (ee.includes(".")) {
            const Qe = ee.split(".");
            return [`${je}${Qe.shift()}`, ...Qe.map(((ee, Qe) => `${ee}${"_".repeat(Qe+1)}`))].join(" ")
          }
          return `${je}${ee}`
        })(ee.scope, {
          prefix: this.classPrefix
        });
        this.span(Qe)
      }
      closeNode(ee) {
        ae(ee) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ee) {
        this.buffer += `<span class="${ee}">`
      }
    }
    const ne = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qe = {
        children: []
      };
      return Object.assign(Qe, ee), Qe
    };
    class Ye {
      constructor() {
        this.lG = ne(), this.stack = [this.lG]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.lG
      }
      add(ee) {
        this.top.children.push(ee)
      }
      openNode(ee) {
        const Qe = ne({
          scope: ee
        });
        this.add(Qe), this.stack.push(Qe)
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
      walk(ee) {
        return this.constructor._walk(ee, this.lG)
      }
      static _walk(ee, Qe) {
        return "string" === typeof Qe ? ee.addText(Qe) : Qe.children && (ee.openNode(Qe), Qe.children.forEach((Qe => this._walk(ee, Qe))), ee.closeNode(Qe)), ee
      }
      static _collapse(ee) {
        "string" !== typeof ee && ee.children && (ee.children.every((ee => "string" === typeof ee)) ? ee.children = [ee.children.join("")] : ee.children.forEach((ee => {
          Ye._collapse(ee)
        })))
      }
    }
    class re extends Ye {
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
      __addSublanguage(ee, Qe) {
        const je = ee.root;
        Qe && (je.scope = `language:${Qe}`), this.add(je)
      }
      toHTML() {
        return new Re(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function oe(ee) {
      return ee ? "string" === typeof ee ? ee : ee.source : null
    }

    function Ke(ee) {
      return we("(?=", ee, ")")
    }

    function ie(ee) {
      return we("(?:", ee, ")*")
    }

    function Ae(ee) {
      return we("(?:", ee, ")?")
    }

    function we() {
      for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
      return Qe.map((ee => oe(ee))).join("")
    }

    function fe() {
      for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
      const le = function(ee) {
        const Qe = ee[ee.length - 1];
        return "object" === typeof Qe && Qe.constructor === Object ? (ee.splice(ee.length - 1, 1), Qe) : {}
      }(Qe);
      return "(" + (le.capture ? "" : "?:") + Qe.map((ee => oe(ee))).join("|") + ")"
    }

    function Ne(ee) {
      return new RegExp(ee.toString() + "|").exec("").length - 1
    }
    const Pe = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function me(ee, Qe) {
      let {
        joinWith: je
      } = Qe, le = 0;
      return ee.map((ee => {
        le += 1;
        const Qe = le;
        let je = oe(ee),
          Me = "";
        for (; je.length > 0;) {
          const ee = Pe.exec(je);
          if (!ee) {
            Me += je;
            break
          }
          Me += je.substring(0, ee.index), je = je.substring(ee.index + ee[0].length), "\\" === ee[0][0] && ee[1] ? Me += "\\" + String(Number(ee[1]) + Qe) : (Me += ee[0], "(" === ee[0] && le++)
        }
        return Me
      })).map((ee => `(${ee})`)).join(je)
    }
    const pe = "[a-zA-Z]\\w*",
      ce = "[a-zA-Z_]\\w*",
      ve = "\\b\\d+(\\.\\d+)?",
      Se = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      he = "\\b(0b[01]+)",
      Ge = {
        zK: "\\\\[\\s\\S]",
        relevance: 0
      },
      Fe = {
        scope: "string",
        zK: "'",
        end: "'",
        illegal: "\\n",
        contains: [Ge]
      },
      ge = {
        scope: "string",
        zK: '"',
        end: '"',
        illegal: "\\n",
        contains: [Ge]
      },
      te = function(ee, Qe) {
        const je = Me({
          scope: "comment",
          zK: ee,
          end: Qe,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        je.contains.push({
          scope: "doctag",
          zK: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const le = fe("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return je.contains.push({
          zK: we(/[ ]+/, "(", le, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), je
      },
      Be = te("//", "$"),
      ze = te("/\\*", "\\*/"),
      Le = te("#", "$"),
      Te = {
        scope: "number",
        zK: ve,
        relevance: 0
      },
      Ue = {
        scope: "number",
        zK: Se,
        relevance: 0
      },
      qe = {
        scope: "number",
        zK: he,
        relevance: 0
      },
      Je = {
        scope: "regexp",
        zK: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Ge, {
          zK: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Ge]
        }]
      },
      We = {
        scope: "title",
        zK: pe,
        relevance: 0
      },
      Ce = {
        scope: "title",
        zK: ce,
        relevance: 0
      },
      ye = {
        zK: "\\.\\s*" + ce,
        relevance: 0
      };
    var Ie = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Fe,
      BACKSLASH_ESCAPE: Ge,
      BINARY_NUMBER_MODE: qe,
      BINARY_NUMBER_RE: he,
      COMMENT: te,
      C_BLOCK_COMMENT_MODE: ze,
      C_LINE_COMMENT_MODE: Be,
      C_NUMBER_MODE: Ue,
      C_NUMBER_RE: Se,
      END_SAME_AS_BEGIN: function(ee) {
        return Object.assign(ee, {
          "on:begin": (ee, Qe) => {
            Qe.data._beginMatch = ee[1]
          },
          "on:end": (ee, Qe) => {
            Qe.data._beginMatch !== ee[1] && Qe.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Le,
      IDENT_RE: pe,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: ye,
      NUMBER_MODE: Te,
      NUMBER_RE: ve,
      PHRASAL_WORDS_MODE: {
        zK: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ge,
      REGEXP_MODE: Je,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Qe = /^#![ ]*\//;
        return ee.binary && (ee.zK = we(Qe, /.*\b/, ee.binary, /\b.*/)), Me({
          scope: "meta",
          zK: Qe,
          end: /$/,
          relevance: 0,
          "on:begin": (ee, Qe) => {
            0 !== ee.index && Qe.ignoreMatch()
          }
        }, ee)
      },
      TITLE_MODE: We,
      UNDERSCORE_IDENT_RE: ce,
      UNDERSCORE_TITLE_MODE: Ce
    });

    function He(ee, Qe) {
      "." === ee.input[ee.index - 1] && Qe.ignoreMatch()
    }

    function se(ee, Qe) {
      void 0 !== ee.className && (ee.scope = ee.className, delete ee.className)
    }

    function be(ee, Qe) {
      Qe && ee.beginKeywords && (ee.zK = "\\b(" + ee.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ee.__beforeBegin = He, ee.keywords = ee.keywords || ee.beginKeywords, delete ee.beginKeywords, void 0 === ee.relevance && (ee.relevance = 0))
    }

    function de(ee, Qe) {
      Array.isArray(ee.illegal) && (ee.illegal = fe(...ee.illegal))
    }

    function ke(ee, Qe) {
      if (ee.match) {
        if (ee.zK || ee.end) throw new Error("begin & end are not supported with match");
        ee.zK = ee.match, delete ee.match
      }
    }

    function Oe(ee, Qe) {
      void 0 === ee.relevance && (ee.relevance = 1)
    }
    const Xe = (ee, Qe) => {
        if (!ee.beforeMatch) return;
        if (ee.starts) throw new Error("beforeMatch cannot be used with starts");
        const je = Object.assign({}, ee);
        Object.keys(ee).forEach((Qe => {
          delete ee[Qe]
        })), ee.keywords = je.keywords, ee.zK = we(je.beforeMatch, Ke(je.zK)), ee.starts = {
          relevance: 0,
          contains: [Object.assign(je, {
            endsParent: !0
          })]
        }, ee.relevance = 0, delete je.beforeMatch
      },
      xe = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Ee(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const le = Object.create(null);
      return "string" === typeof ee ? Me(je, ee.split(" ")) : Array.isArray(ee) ? Me(je, ee) : Object.keys(ee).forEach((function(je) {
        Object.assign(le, Ee(ee[je], Qe, je))
      })), le;

      function Me(ee, je) {
        Qe && (je = je.map((ee => ee.toLowerCase()))), je.forEach((function(Qe) {
          const je = Qe.split("|");
          le[je[0]] = [ee, Ve(je[0], je[1])]
        }))
      }
    }

    function Ve(ee, Qe) {
      return Qe ? Number(Qe) : function(ee) {
        return xe.includes(ee.toLowerCase())
      }(ee) ? 0 : 1
    }
    const ue = {},
      Ze = ee => {
        console.error(ee)
      },
      De = function(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        console.log(`WARN: ${ee}`, ...je)
      },
      eQ = (ee, Qe) => {
        ue[`${ee}/${Qe}`] || (console.log(`Deprecated as of ${ee}. ${Qe}`), ue[`${ee}/${Qe}`] = !0)
      },
      QQ = new Error;

    function jQ(ee, Qe, je) {
      let {
        key: le
      } = je, Me = 0;
      const ae = ee[le],
        Re = {},
        ne = {};
      for (let Ye = 1; Ye <= Qe.length; Ye++) ne[Ye + Me] = ae[Ye], Re[Ye + Me] = !0, Me += Ne(Qe[Ye - 1]);
      ee[le] = ne, ee[le]._emit = Re, ee[le]._multi = !0
    }

    function lQ(ee) {
      ! function(ee) {
        ee.scope && "object" === typeof ee.scope && null !== ee.scope && (ee.beginScope = ee.scope, delete ee.scope)
      }(ee), "string" === typeof ee.beginScope && (ee.beginScope = {
          _wrap: ee.beginScope
        }), "string" === typeof ee.endScope && (ee.endScope = {
          _wrap: ee.endScope
        }),
        function(ee) {
          if (Array.isArray(ee.zK)) {
            if (ee.skip || ee.excludeBegin || ee.returnBegin) throw Ze("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), QQ;
            if ("object" !== typeof ee.beginScope || null === ee.beginScope) throw Ze("beginScope must be object"), QQ;
            jQ(ee, ee.zK, {
              key: "beginScope"
            }), ee.zK = me(ee.zK, {
              joinWith: ""
            })
          }
        }(ee),
        function(ee) {
          if (Array.isArray(ee.end)) {
            if (ee.skip || ee.excludeEnd || ee.returnEnd) throw Ze("skip, excludeEnd, returnEnd not compatible with endScope: {}"), QQ;
            if ("object" !== typeof ee.endScope || null === ee.endScope) throw Ze("endScope must be object"), QQ;
            jQ(ee, ee.end, {
              key: "endScope"
            }), ee.end = me(ee.end, {
              joinWith: ""
            })
          }
        }(ee)
    }

    function MQ(ee) {
      function Qe(Qe, je) {
        return new RegExp(oe(Qe), "m" + (ee.case_insensitive ? "i" : "") + (ee.unicodeRegex ? "u" : "") + (je ? "g" : ""))
      }
      class je {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ee, Qe) {
          Qe.position = this.position++, this.matchIndexes[this.matchAt] = Qe, this.regexes.push([Qe, ee]), this.matchAt += Ne(ee) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ee = this.regexes.map((ee => ee[1]));
          this.matcherRe = Qe(me(ee, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ee) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Qe = this.matcherRe.exec(ee);
          if (!Qe) return null;
          const je = Qe.findIndex(((ee, Qe) => Qe > 0 && void 0 !== ee)),
            le = this.matchIndexes[je];
          return Qe.splice(0, je), Object.assign(Qe, le)
        }
      }
      class le {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ee) {
          if (this.multiRegexes[ee]) return this.multiRegexes[ee];
          const Qe = new je;
          return this.rules.slice(ee).forEach((ee => {
            let [je, le] = ee;
            return Qe.addRule(je, le)
          })), Qe.compile(), this.multiRegexes[ee] = Qe, Qe
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ee, Qe) {
          this.rules.push([ee, Qe]), "zK" === Qe.type && this.count++
        }
        exec(ee) {
          const Qe = this.getMatcher(this.regexIndex);
          Qe.lastIndex = this.lastIndex;
          let je = Qe.exec(ee);
          if (this.resumingScanAtSamePosition())
            if (je && je.index === this.lastIndex);
            else {
              const Qe = this.getMatcher(0);
              Qe.lastIndex = this.lastIndex + 1, je = Qe.exec(ee)
            } return je && (this.regexIndex += je.position + 1, this.regexIndex === this.count && this.considerAll()), je
        }
      }
      if (ee.compilerExtensions || (ee.compilerExtensions = []), ee.contains && ee.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ee.classNameAliases = Me(ee.classNameAliases || {}),
        function je(ae, Re) {
          const ne = ae;
          if (ae.isCompiled) return ne;
          [se, ke, lQ, Xe].forEach((ee => ee(ae, Re))), ee.compilerExtensions.forEach((ee => ee(ae, Re))), ae.__beforeBegin = null, [be, de, Oe].forEach((ee => ee(ae, Re))), ae.isCompiled = !0;
          let Ye = null;
          return "object" === typeof ae.keywords && ae.keywords.$pattern && (ae.keywords = Object.assign({}, ae.keywords), Ye = ae.keywords.$pattern, delete ae.keywords.$pattern), Ye = Ye || /\w+/, ae.keywords && (ae.keywords = Ee(ae.keywords, ee.case_insensitive)), ne.keywordPatternRe = Qe(Ye, !0), Re && (ae.zK || (ae.zK = /\B|\b/), ne.beginRe = Qe(ne.zK), ae.end || ae.endsWithParent || (ae.end = /\B|\b/), ae.end && (ne.endRe = Qe(ne.end)), ne.terminatorEnd = oe(ne.end) || "", ae.endsWithParent && Re.terminatorEnd && (ne.terminatorEnd += (ae.end ? "|" : "") + Re.terminatorEnd)), ae.illegal && (ne.illegalRe = Qe(ae.illegal)), ae.contains || (ae.contains = []), ae.contains = [].concat(...ae.contains.map((function(ee) {
            return function(ee) {
              ee.variants && !ee.cachedVariants && (ee.cachedVariants = ee.variants.map((function(Qe) {
                return Me(ee, {
                  variants: null
                }, Qe)
              })));
              if (ee.cachedVariants) return ee.cachedVariants;
              if (aQ(ee)) return Me(ee, {
                starts: ee.starts ? Me(ee.starts) : null
              });
              if (Object.isFrozen(ee)) return Me(ee);
              return ee
            }("self" === ee ? ae : ee)
          }))), ae.contains.forEach((function(ee) {
            je(ee, ne)
          })), ae.starts && je(ae.starts, Re), ne.matcher = function(ee) {
            const Qe = new le;
            return ee.contains.forEach((ee => Qe.addRule(ee.zK, {
              rule: ee,
              type: "zK"
            }))), ee.terminatorEnd && Qe.addRule(ee.terminatorEnd, {
              type: "end"
            }), ee.illegal && Qe.addRule(ee.illegal, {
              type: "illegal"
            }), Qe
          }(ne), ne
        }(ee)
    }

    function aQ(ee) {
      return !!ee && (ee.endsWithParent || aQ(ee.starts))
    }
    class RQ extends Error {
      constructor(ee, Qe) {
        super(ee), this.name = "HTMLInjectionError", this.html = Qe
      }
    }
    const nQ = le,
      YQ = Me,
      rQ = Symbol("nomatch"),
      oQ = function(ee) {
        const le = Object.create(null),
          Me = Object.create(null),
          ae = [];
        let Re = !0;
        const ne = "Could not find the language '{}', did you forget to load/include a language module?",
          Ye = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let oe = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: re
        };

        function Ne(ee) {
          return oe.noHighlightRe.test(ee)
        }

        function Pe(ee, Qe, je) {
          let le = "",
            Me = "";
          "object" === typeof Qe ? (le = ee, je = Qe.ignoreIllegals, Me = Qe.language) : (eQ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), eQ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Me = ee, le = Qe), void 0 === je && (je = !0);
          const ae = {
            code: le,
            language: Me
          };
          ge("before:highlight", ae);
          const Re = ae.result ? ae.result : me(ae.language, ae.code, je);
          return Re.code = ae.code, ge("after:highlight", Re), Re
        }

        function me(ee, Qe, Me, ae) {
          const Ye = Object.create(null);

          function re() {
            if (!ge.keywords) return void Be.addText(ze);
            let ee = 0;
            ge.keywordPatternRe.lastIndex = 0;
            let Qe = ge.keywordPatternRe.exec(ze),
              je = "";
            for (; Qe;) {
              je += ze.substring(ee, Qe.index);
              const Me = Se.case_insensitive ? Qe[0].toLowerCase() : Qe[0],
                ae = (le = Me, ge.keywords[le]);
              if (ae) {
                const [ee, le] = ae;
                if (Be.addText(je), je = "", Ye[Me] = (Ye[Me] || 0) + 1, Ye[Me] <= 7 && (Le += le), ee.startsWith("_")) je += Qe[0];
                else {
                  const je = Se.classNameAliases[ee] || ee;
                  ie(Qe[0], je)
                }
              } else je += Qe[0];
              ee = ge.keywordPatternRe.lastIndex, Qe = ge.keywordPatternRe.exec(ze)
            }
            var le;
            je += ze.substring(ee), Be.addText(je)
          }

          function Ke() {
            null != ge.subLanguage ? function() {
              if ("" === ze) return;
              let ee = null;
              if ("string" === typeof ge.subLanguage) {
                if (!le[ge.subLanguage]) return void Be.addText(ze);
                ee = me(ge.subLanguage, ze, !0, te[ge.subLanguage]), te[ge.subLanguage] = ee._top
              } else ee = pe(ze, ge.subLanguage.length ? ge.subLanguage : null);
              ge.relevance > 0 && (Le += ee.relevance), Be.__addSublanguage(ee._emitter, ee.language)
            }() : re(), ze = ""
          }

          function ie(ee, Qe) {
            "" !== ee && (Be.startScope(Qe), Be.addText(ee), Be.endScope())
          }

          function Ae(ee, Qe) {
            let je = 1;
            const le = Qe.length - 1;
            for (; je <= le;) {
              if (!ee._emit[je]) {
                je++;
                continue
              }
              const le = Se.classNameAliases[ee[je]] || ee[je],
                Me = Qe[je];
              le ? ie(Me, le) : (ze = Me, re(), ze = ""), je++
            }
          }

          function we(ee, Qe) {
            return ee.scope && "string" === typeof ee.scope && Be.openNode(Se.classNameAliases[ee.scope] || ee.scope), ee.beginScope && (ee.beginScope._wrap ? (ie(ze, Se.classNameAliases[ee.beginScope._wrap] || ee.beginScope._wrap), ze = "") : ee.beginScope._multi && (Ae(ee.beginScope, Qe), ze = "")), ge = Object.create(ee, {
              parent: {
                value: ge
              }
            }), ge
          }

          function fe(ee, Qe, le) {
            let Me = function(ee, Qe) {
              const je = ee && ee.exec(Qe);
              return je && 0 === je.index
            }(ee.endRe, le);
            if (Me) {
              if (ee["on:end"]) {
                const le = new je(ee);
                ee["on:end"](Qe, le), le.isMatchIgnored && (Me = !1)
              }
              if (Me) {
                for (; ee.endsParent && ee.parent;) ee = ee.parent;
                return ee
              }
            }
            if (ee.endsWithParent) return fe(ee.parent, Qe, le)
          }

          function Ne(ee) {
            return 0 === ge.matcher.regexIndex ? (ze += ee[0], 1) : (qe = !0, 0)
          }

          function Pe(ee) {
            const je = ee[0],
              le = Qe.substring(ee.index),
              Me = fe(ge, ee, le);
            if (!Me) return rQ;
            const ae = ge;
            ge.endScope && ge.endScope._wrap ? (Ke(), ie(je, ge.endScope._wrap)) : ge.endScope && ge.endScope._multi ? (Ke(), Ae(ge.endScope, ee)) : ae.skip ? ze += je : (ae.returnEnd || ae.excludeEnd || (ze += je), Ke(), ae.excludeEnd && (ze = je));
            do {
              ge.scope && Be.closeNode(), ge.skip || ge.subLanguage || (Le += ge.relevance), ge = ge.parent
            } while (ge !== Me.parent);
            return Me.starts && we(Me.starts, ee), ae.returnEnd ? 0 : je.length
          }
          let ce = {};

          function ve(le, ae) {
            const ne = ae && ae[0];
            if (ze += le, null == ne) return Ke(), 0;
            if ("zK" === ce.type && "end" === ae.type && ce.index === ae.index && "" === ne) {
              if (ze += Qe.slice(ae.index, ae.index + 1), !Re) {
                const Qe = new Error(`0 width match regex (${ee})`);
                throw Qe.languageName = ee, Qe.badRule = ce.rule, Qe
              }
              return 1
            }
            if (ce = ae, "zK" === ae.type) return function(ee) {
              const Qe = ee[0],
                le = ee.rule,
                Me = new je(le),
                ae = [le.__beforeBegin, le["on:begin"]];
              for (const je of ae)
                if (je && (je(ee, Me), Me.isMatchIgnored)) return Ne(Qe);
              return le.skip ? ze += Qe : (le.excludeBegin && (ze += Qe), Ke(), le.returnBegin || le.excludeBegin || (ze = Qe)), we(le, ee), le.returnBegin ? 0 : Qe.length
            }(ae);
            if ("illegal" === ae.type && !Me) {
              const ee = new Error('Illegal lexeme "' + ne + '" for mode "' + (ge.scope || "<unnamed>") + '"');
              throw ee.mode = ge, ee
            }
            if ("end" === ae.type) {
              const ee = Pe(ae);
              if (ee !== rQ) return ee
            }
            if ("illegal" === ae.type && "" === ne) return ze += "\n", 1;
            if (Ue > 1e5 && Ue > 3 * ae.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return ze += ne, ne.length
          }
          const Se = he(ee);
          if (!Se) throw Ze(ne.replace("{}", ee)), new Error('Unknown language: "' + ee + '"');
          const Ge = MQ(Se);
          let Fe = "",
            ge = ae || Ge;
          const te = {},
            Be = new oe.__emitter(oe);
          ! function() {
            const ee = [];
            for (let Qe = ge; Qe !== Se; Qe = Qe.parent) Qe.scope && ee.unshift(Qe.scope);
            ee.forEach((ee => Be.openNode(ee)))
          }();
          let ze = "",
            Le = 0,
            Te = 0,
            Ue = 0,
            qe = !1;
          try {
            if (Se.__emitTokens) Se.__emitTokens(Qe, Be);
            else {
              for (ge.matcher.considerAll();;) {
                Ue++, qe ? qe = !1 : ge.matcher.considerAll(), ge.matcher.lastIndex = Te;
                const ee = ge.matcher.exec(Qe);
                if (!ee) break;
                const je = ve(Qe.substring(Te, ee.index), ee);
                Te = ee.index + je
              }
              ve(Qe.substring(Te))
            }
            return Be.finalize(), Fe = Be.toHTML(), {
              language: ee,
              value: Fe,
              relevance: Le,
              illegal: !1,
              _emitter: Be,
              _top: ge
            }
          } catch (Je) {
            if (Je.message && Je.message.includes("Illegal")) return {
              language: ee,
              value: nQ(Qe),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Je.message,
                index: Te,
                context: Qe.slice(Te - 100, Te + 100),
                mode: Je.mode,
                resultSoFar: Fe
              },
              _emitter: Be
            };
            if (Re) return {
              language: ee,
              value: nQ(Qe),
              illegal: !1,
              relevance: 0,
              errorRaised: Je,
              _emitter: Be,
              _top: ge
            };
            throw Je
          }
        }

        function pe(ee, Qe) {
          Qe = Qe || oe.languages || Object.keys(le);
          const je = function(ee) {
              const Qe = {
                value: nQ(ee),
                illegal: !1,
                relevance: 0,
                _top: Ye,
                _emitter: new oe.__emitter(oe)
              };
              return Qe._emitter.addText(ee), Qe
            }(ee),
            Me = Qe.filter(he).filter(Fe).map((Qe => me(Qe, ee, !1)));
          Me.unshift(je);
          const ae = Me.sort(((ee, Qe) => {
              if (ee.relevance !== Qe.relevance) return Qe.relevance - ee.relevance;
              if (ee.language && Qe.language) {
                if (he(ee.language).supersetOf === Qe.language) return 1;
                if (he(Qe.language).supersetOf === ee.language) return -1
              }
              return 0
            })),
            [Re, ne] = ae,
            re = Re;
          return re.secondBest = ne, re
        }

        function ce(ee) {
          let Qe = null;
          const je = function(ee) {
            let Qe = ee.className + " ";
            Qe += ee.parentNode ? ee.parentNode.className : "";
            const je = oe.languageDetectRe.exec(Qe);
            if (je) {
              const Qe = he(je[1]);
              return Qe || (De(ne.replace("{}", je[1])), De("Falling back to no-highlight mode for this block.", ee)), Qe ? je[1] : "no-highlight"
            }
            return Qe.split(/\s+/).find((ee => Ne(ee) || he(ee)))
          }(ee);
          if (Ne(je)) return;
          if (ge("before:highlightElement", {
              el: ee,
              language: je
            }), ee.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ee);
          if (ee.children.length > 0 && (oe.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ee)), oe.throwUnescapedHTML)) {
            throw new RQ("One of your code blocks includes unescaped HTML.", ee.innerHTML)
          }
          Qe = ee;
          const le = Qe.textContent,
            ae = je ? Pe(le, {
              language: je,
              ignoreIllegals: !0
            }) : pe(le);
          ee.innerHTML = ae.value, ee.dataset.highlighted = "yes",
            function(ee, Qe, je) {
              const le = Qe && Me[Qe] || je;
              ee.classList.add("hljs"), ee.classList.add(`language-${le}`)
            }(ee, je, ae.language), ee.result = {
              language: ae.language,
              re: ae.relevance,
              relevance: ae.relevance
            }, ae.secondBest && (ee.secondBest = {
              language: ae.secondBest.language,
              relevance: ae.secondBest.relevance
            }), ge("after:highlightElement", {
              el: ee,
              result: ae,
              text: le
            })
        }
        let ve = !1;

        function Se() {
          if ("loading" === document.readyState) return ve || window.addEventListener("DOMContentLoaded", (function() {
            Se()
          }), !1), void(ve = !0);
          document.querySelectorAll(oe.cssSelector).forEach(ce)
        }

        function he(ee) {
          return ee = (ee || "").toLowerCase(), le[ee] || le[Me[ee]]
        }

        function Ge(ee, Qe) {
          let {
            languageName: je
          } = Qe;
          "string" === typeof ee && (ee = [ee]), ee.forEach((ee => {
            Me[ee.toLowerCase()] = je
          }))
        }

        function Fe(ee) {
          const Qe = he(ee);
          return Qe && !Qe.disableAutodetect
        }

        function ge(ee, Qe) {
          const je = ee;
          ae.forEach((function(ee) {
            ee[je] && ee[je](Qe)
          }))
        }
        Object.assign(ee, {
          highlight: Pe,
          highlightAuto: pe,
          highlightAll: Se,
          highlightElement: ce,
          highlightBlock: function(ee) {
            return eQ("10.7.0", "highlightBlock will be removed entirely in v12.0"), eQ("10.7.0", "Please use highlightElement now."), ce(ee)
          },
          configure: function(ee) {
            oe = YQ(oe, ee)
          },
          initHighlighting: () => {
            Se(), eQ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Se(), eQ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Qe, je) {
            let Me = null;
            try {
              Me = je(ee)
            } catch (ae) {
              if (Ze("Language definition for '{}' could not be registered.".replace("{}", Qe)), !Re) throw ae;
              Ze(ae), Me = Ye
            }
            Me.name || (Me.name = Qe), le[Qe] = Me, Me.rawDefinition = je.bind(null, ee), Me.aliases && Ge(Me.aliases, {
              languageName: Qe
            })
          },
          unregisterLanguage: function(ee) {
            delete le[ee];
            for (const Qe of Object.keys(Me)) Me[Qe] === ee && delete Me[Qe]
          },
          listLanguages: function() {
            return Object.keys(le)
          },
          getLanguage: he,
          registerAliases: Ge,
          autoDetection: Fe,
          inherit: YQ,
          addPlugin: function(ee) {
            ! function(ee) {
              ee["before:highlightBlock"] && !ee["before:highlightElement"] && (ee["before:highlightElement"] = Qe => {
                ee["before:highlightBlock"](Object.assign({
                  block: Qe.el
                }, Qe))
              }), ee["after:highlightBlock"] && !ee["after:highlightElement"] && (ee["after:highlightElement"] = Qe => {
                ee["after:highlightBlock"](Object.assign({
                  block: Qe.el
                }, Qe))
              })
            }(ee), ae.push(ee)
          },
          removePlugin: function(ee) {
            const Qe = ae.indexOf(ee); - 1 !== Qe && ae.splice(Qe, 1)
          }
        }), ee.debugMode = function() {
          Re = !1
        }, ee.safeMode = function() {
          Re = !0
        }, ee.versionString = "11.11.1", ee.regex = {
          concat: we,
          lookahead: Ke,
          either: fe,
          optional: Ae,
          anyNumberOfTimes: ie
        };
        for (const je in Ie) "object" === typeof Ie[je] && Qe(Ie[je]);
        return Object.assign(ee, Ie), ee
      },
      KQ = oQ({});
    KQ.newInstance = () => oQ({}), ee.exports = KQ, KQ.HighlightJS = KQ, KQ.default = KQ
  },
  6770: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = je(6774)
  },
  6779: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke
    });
    const le = "[A-Za-z$_][0-9A-Za-z$_]*",
      Me = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ae = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Re = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ne = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ye = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      re = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      oe = [].concat(Ye, Re, ne);

    function Ke(ee) {
      const Qe = ee.regex,
        je = le,
        Ke = "<>",
        ie = "</>",
        Ae = {
          zK: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Qe) => {
            const je = ee[0].length + ee.index,
              le = ee.input[je];
            if ("<" === le || "," === le) return void Qe.ignoreMatch();
            let Me;
            ">" === le && (((ee, Qe) => {
              let {
                after: je
              } = Qe;
              const le = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(le, je)
            })(ee, {
              after: je
            }) || Qe.ignoreMatch());
            const ae = ee.input.substring(je);
            ((Me = ae.match(/^\s*=/)) || (Me = ae.match(/^\s+extends\s+/)) && 0 === Me.index) && Qe.ignoreMatch()
          }
        },
        we = {
          $pattern: le,
          keyword: Me,
          literal: ae,
          built_in: oe,
          "variable.language": re
        },
        fe = "[0-9](_?[0-9])*",
        Ne = `\\.(${fe})`,
        Pe = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        me = {
          className: "number",
          variants: [{
            zK: `(\\b(${Pe})((${Ne})|\\.)?|(${Ne}))[eE][+-]?(${fe})\\b`
          }, {
            zK: `\\b(${Pe})\\b((${Ne})\\b|\\.)?|(${Ne})\\b`
          }, {
            zK: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zK: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zK: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zK: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zK: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pe = {
          className: "subst",
          zK: "\\$\\{",
          end: "\\}",
          keywords: we,
          contains: []
        },
        ce = {
          zK: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "xml"
          }
        },
        ve = {
          zK: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "css"
          }
        },
        Se = {
          zK: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "graphql"
          }
        },
        he = {
          className: "string",
          zK: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, pe]
        },
        Ge = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zK: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zK: "@[A-Za-z]+"
              }, {
                className: "type",
                zK: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zK: je + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zK: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        Fe = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, ce, ve, Se, he, {
          match: /\$\d+/
        }, me];
      pe.contains = Fe.concat({
        zK: /\{/,
        end: /\}/,
        keywords: we,
        contains: ["self"].concat(Fe)
      });
      const ge = [].concat(Ge, pe.contains),
        te = ge.concat([{
          zK: /(\s*)\(/,
          end: /\)/,
          keywords: we,
          contains: ["self"].concat(ge)
        }]),
        Be = {
          className: "params",
          zK: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: we,
          contains: te
        },
        ze = {
          variants: [{
            match: [/class/, /\s+/, je, /\s+/, /extends/, /\s+/, Qe.concat(je, "(", Qe.concat(/\./, je), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, je],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Le = {
          relevance: 0,
          match: Qe.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Re, ...ne]
          }
        },
        Te = {
          variants: [{
            match: [/function/, /\s+/, je, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Be],
          illegal: /%/
        };
      const Ue = {
        match: Qe.concat(/\b/, (qe = [...Ye, "super", "import"].map((ee => `${ee}\\s*\\(`)), Qe.concat("(?!", qe.join("|"), ")")), je, Qe.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var qe;
      const Je = {
          zK: Qe.concat(/\./, Qe.lookahead(Qe.concat(je, /(?![0-9A-Za-z$_(])/))),
          end: je,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        We = {
          match: [/get|set/, /\s+/, je, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zK: /\(\)/
          }, Be]
        },
        Ce = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ye = {
          match: [/const|var|let/, /\s+/, je, /\s*/, /=\s*/, /(async\s*)?/, Qe.lookahead(Ce)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Be]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: we,
        exports: {
          PARAMS_CONTAINS: te,
          CLASS_REFERENCE: Le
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
          zK: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, ce, ve, Se, he, Ge, {
          match: /\$\d+/
        }, me, Le, {
          scope: "attr",
          match: je + Qe.lookahead(":"),
          relevance: 0
        }, ye, {
          zK: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ge, ee.REGEXP_MODE, {
            className: "function",
            zK: Ce,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zK: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zK: /\(\s*\)/,
                skip: !0
              }, {
                zK: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: we,
                contains: te
              }]
            }]
          }, {
            zK: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zK: Ke,
              end: ie
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zK: Ae.zK,
              "on:begin": Ae.isTrulyOpeningTag,
              end: Ae.end
            }],
            subLanguage: "xml",
            contains: [{
              zK: Ae.zK,
              end: Ae.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Te, {
          beginKeywords: "while if switch catch for"
        }, {
          zK: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Be, ee.inherit(ee.TITLE_MODE, {
            zK: je,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Je, {
          match: "\\$" + je,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Be]
        }, Ue, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ze, We, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6781: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie
    });
    const le = "[A-Za-z$_][0-9A-Za-z$_]*",
      Me = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ae = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Re = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      ne = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ye = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      re = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      oe = [].concat(Ye, Re, ne);

    function Ke(ee) {
      const Qe = ee.regex,
        je = le,
        Ke = "<>",
        ie = "</>",
        Ae = {
          zK: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ee, Qe) => {
            const je = ee[0].length + ee.index,
              le = ee.input[je];
            if ("<" === le || "," === le) return void Qe.ignoreMatch();
            let Me;
            ">" === le && (((ee, Qe) => {
              let {
                after: je
              } = Qe;
              const le = "</" + ee[0].slice(1);
              return -1 !== ee.input.indexOf(le, je)
            })(ee, {
              after: je
            }) || Qe.ignoreMatch());
            const ae = ee.input.substring(je);
            ((Me = ae.match(/^\s*=/)) || (Me = ae.match(/^\s+extends\s+/)) && 0 === Me.index) && Qe.ignoreMatch()
          }
        },
        we = {
          $pattern: le,
          keyword: Me,
          literal: ae,
          built_in: oe,
          "variable.language": re
        },
        fe = "[0-9](_?[0-9])*",
        Ne = `\\.(${fe})`,
        Pe = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        me = {
          className: "number",
          variants: [{
            zK: `(\\b(${Pe})((${Ne})|\\.)?|(${Ne}))[eE][+-]?(${fe})\\b`
          }, {
            zK: `\\b(${Pe})\\b((${Ne})\\b|\\.)?|(${Ne})\\b`
          }, {
            zK: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zK: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zK: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zK: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zK: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pe = {
          className: "subst",
          zK: "\\$\\{",
          end: "\\}",
          keywords: we,
          contains: []
        },
        ce = {
          zK: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "xml"
          }
        },
        ve = {
          zK: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "css"
          }
        },
        Se = {
          zK: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ee.BACKSLASH_ESCAPE, pe],
            subLanguage: "graphql"
          }
        },
        he = {
          className: "string",
          zK: "`",
          end: "`",
          contains: [ee.BACKSLASH_ESCAPE, pe]
        },
        Ge = {
          className: "comment",
          variants: [ee.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zK: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zK: "@[A-Za-z]+"
              }, {
                className: "type",
                zK: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zK: je + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zK: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ee.C_BLOCK_COMMENT_MODE, ee.C_LINE_COMMENT_MODE]
        },
        Fe = [ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, ce, ve, Se, he, {
          match: /\$\d+/
        }, me];
      pe.contains = Fe.concat({
        zK: /\{/,
        end: /\}/,
        keywords: we,
        contains: ["self"].concat(Fe)
      });
      const ge = [].concat(Ge, pe.contains),
        te = ge.concat([{
          zK: /(\s*)\(/,
          end: /\)/,
          keywords: we,
          contains: ["self"].concat(ge)
        }]),
        Be = {
          className: "params",
          zK: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: we,
          contains: te
        },
        ze = {
          variants: [{
            match: [/class/, /\s+/, je, /\s+/, /extends/, /\s+/, Qe.concat(je, "(", Qe.concat(/\./, je), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, je],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Le = {
          relevance: 0,
          match: Qe.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Re, ...ne]
          }
        },
        Te = {
          variants: [{
            match: [/function/, /\s+/, je, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Be],
          illegal: /%/
        };
      const Ue = {
        match: Qe.concat(/\b/, (qe = [...Ye, "super", "import"].map((ee => `${ee}\\s*\\(`)), Qe.concat("(?!", qe.join("|"), ")")), je, Qe.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var qe;
      const Je = {
          zK: Qe.concat(/\./, Qe.lookahead(Qe.concat(je, /(?![0-9A-Za-z$_(])/))),
          end: je,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        We = {
          match: [/get|set/, /\s+/, je, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zK: /\(\)/
          }, Be]
        },
        Ce = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ye = {
          match: [/const|var|let/, /\s+/, je, /\s*/, /=\s*/, /(async\s*)?/, Qe.lookahead(Ce)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Be]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: we,
        exports: {
          PARAMS_CONTAINS: te,
          CLASS_REFERENCE: Le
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
          zK: /^\s*['"]use (strict|asm)['"]/
        }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, ce, ve, Se, he, Ge, {
          match: /\$\d+/
        }, me, Le, {
          scope: "attr",
          match: je + Qe.lookahead(":"),
          relevance: 0
        }, ye, {
          zK: "(" + ee.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ge, ee.REGEXP_MODE, {
            className: "function",
            zK: Ce,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zK: ee.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zK: /\(\s*\)/,
                skip: !0
              }, {
                zK: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: we,
                contains: te
              }]
            }]
          }, {
            zK: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zK: Ke,
              end: ie
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zK: Ae.zK,
              "on:begin": Ae.isTrulyOpeningTag,
              end: Ae.end
            }],
            subLanguage: "xml",
            contains: [{
              zK: Ae.zK,
              end: Ae.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Te, {
          beginKeywords: "while if switch catch for"
        }, {
          zK: "\\b(?!function)" + ee.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Be, ee.inherit(ee.TITLE_MODE, {
            zK: je,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Je, {
          match: "\\$" + je,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Be]
        }, Ue, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ze, We, {
          match: /\$[(.]/
        }]
      }
    }

    function ie(ee) {
      const Qe = ee.regex,
        je = Ke(ee),
        Re = le,
        ne = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Ye = {
          zK: [/namespace/, /\s+/, ee.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        ie = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: ne
          },
          contains: [je.exports.CLASS_REFERENCE]
        },
        Ae = {
          $pattern: le,
          keyword: Me.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: ae,
          built_in: oe.concat(ne),
          "variable.language": re
        },
        we = {
          className: "meta",
          zK: "@" + Re
        },
        fe = (ee, Qe, je) => {
          const le = ee.contains.findIndex((ee => ee.label === Qe));
          if (-1 === le) throw new Error("can not find mode to replace");
          ee.contains.splice(le, 1, je)
        };
      Object.assign(je.keywords, Ae), je.exports.PARAMS_CONTAINS.push(we);
      const Ne = je.contains.find((ee => "attr" === ee.scope)),
        Pe = Object.assign({}, Ne, {
          match: Qe.concat(Re, Qe.lookahead(/\s*\?:/))
        });
      je.exports.PARAMS_CONTAINS.push([je.exports.CLASS_REFERENCE, Ne, Pe]), je.contains = je.contains.concat([we, Ye, ie, Pe]), fe(je, "shebang", ee.SHEBANG()), fe(je, "use_strict", {
        className: "meta",
        relevance: 10,
        zK: /^\s*['"]use strict['"]/
      });
      return je.contains.find((ee => "func.def" === ee.label)).relevance = 0, Object.assign(je, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), je
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);