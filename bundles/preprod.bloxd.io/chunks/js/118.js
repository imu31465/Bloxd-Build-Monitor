export const id = 118;
export const ids = [118];
export const modules = {
  7645: OO => {
    function DO(OO) {
      return OO instanceof Map ? OO.clear = OO.delete = OO.set = function() {
        throw new Error("map is read-only")
      } : OO instanceof Set && (OO.add = OO.clear = OO.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(OO), Object.getOwnPropertyNames(OO).forEach((MO => {
        const TO = OO[MO],
          SO = typeof TO;
        "object" !== SO && "function" !== SO || Object.isFrozen(TO) || DO(TO)
      })), OO
    }
    class MO {
      constructor(OO) {
        void 0 === OO.data && (OO.data = {}), this.data = OO.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function TO(OO) {
      return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function SO(OO) {
      const DO = Object.create(null);
      for (const HO in OO) DO[HO] = OO[HO];
      for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
      return TO.forEach((function(OO) {
        for (const MO in OO) DO[MO] = OO[MO]
      })), DO
    }
    const HO = OO => !!OO.scope;
    class IO {
      constructor(OO, DO) {
        this.buffer = "", this.classPrefix = DO.classPrefix, OO.walk(this)
      }
      addText(OO) {
        this.buffer += TO(OO)
      }
      openNode(OO) {
        if (!HO(OO)) return;
        const DO = ((OO, DO) => {
          let {
            prefix: MO
          } = DO;
          if (OO.startsWith("language:")) return OO.replace("language:", "language-");
          if (OO.includes(".")) {
            const DO = OO.split(".");
            return [`${MO}${DO.shift()}`, ...DO.map(((OO, DO) => `${OO}${"_".repeat(DO+1)}`))].join(" ")
          }
          return `${MO}${OO}`
        })(OO.scope, {
          prefix: this.classPrefix
        });
        this.span(DO)
      }
      closeNode(OO) {
        HO(OO) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(OO) {
        this.buffer += `<span class="${OO}">`
      }
    }
    const uO = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DO = {
        children: []
      };
      return Object.assign(DO, OO), DO
    };
    class kO {
      constructor() {
        this.uC = uO(), this.stack = [this.uC]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.uC
      }
      add(OO) {
        this.top.children.push(OO)
      }
      openNode(OO) {
        const DO = uO({
          scope: OO
        });
        this.add(DO), this.stack.push(DO)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.uC, null, 4)
      }
      walk(OO) {
        return this.constructor._walk(OO, this.uC)
      }
      static _walk(OO, DO) {
        return "string" === typeof DO ? OO.addText(DO) : DO.children && (OO.openNode(DO), DO.children.forEach((DO => this._walk(OO, DO))), OO.closeNode(DO)), OO
      }
      static _collapse(OO) {
        "string" !== typeof OO && OO.children && (OO.children.every((OO => "string" === typeof OO)) ? OO.children = [OO.children.join("")] : OO.children.forEach((OO => {
          kO._collapse(OO)
        })))
      }
    }
    class aO extends kO {
      constructor(OO) {
        super(), this.options = OO
      }
      addText(OO) {
        "" !== OO && this.add(OO)
      }
      startScope(OO) {
        this.openNode(OO)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(OO, DO) {
        const MO = OO.root;
        DO && (MO.scope = `language:${DO}`), this.add(MO)
      }
      toHTML() {
        return new IO(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function QO(OO) {
      return OO ? "string" === typeof OO ? OO : OO.source : null
    }

    function LO(OO) {
      return EO("(?=", OO, ")")
    }

    function gO(OO) {
      return EO("(?:", OO, ")*")
    }

    function zO(OO) {
      return EO("(?:", OO, ")?")
    }

    function EO() {
      for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
      return DO.map((OO => QO(OO))).join("")
    }

    function PO() {
      for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
      const TO = function(OO) {
        const DO = OO[OO.length - 1];
        return "object" === typeof DO && DO.constructor === Object ? (OO.splice(OO.length - 1, 1), DO) : {}
      }(DO);
      return "(" + (TO.capture ? "" : "?:") + DO.map((OO => QO(OO))).join("|") + ")"
    }

    function xO(OO) {
      return new RegExp(OO.toString() + "|").exec("").length - 1
    }
    const XO = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function pO(OO, DO) {
      let {
        joinWith: MO
      } = DO, TO = 0;
      return OO.map((OO => {
        TO += 1;
        const DO = TO;
        let MO = QO(OO),
          SO = "";
        for (; MO.length > 0;) {
          const OO = XO.exec(MO);
          if (!OO) {
            SO += MO;
            break
          }
          SO += MO.substring(0, OO.index), MO = MO.substring(OO.index + OO[0].length), "\\" === OO[0][0] && OO[1] ? SO += "\\" + String(Number(OO[1]) + DO) : (SO += OO[0], "(" === OO[0] && TO++)
        }
        return SO
      })).map((OO => `(${OO})`)).join(MO)
    }
    const wO = "[a-zA-Z]\\w*",
      CO = "[a-zA-Z_]\\w*",
      ZO = "\\b\\d+(\\.\\d+)?",
      KO = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      UO = "\\b(0b[01]+)",
      sO = {
        AL: "\\\\[\\s\\S]",
        relevance: 0
      },
      AO = {
        scope: "string",
        AL: "'",
        end: "'",
        illegal: "\\n",
        contains: [sO]
      },
      RO = {
        scope: "string",
        AL: '"',
        end: '"',
        illegal: "\\n",
        contains: [sO]
      },
      jO = function(OO, DO) {
        const MO = SO({
          scope: "comment",
          AL: OO,
          end: DO,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        MO.contains.push({
          scope: "doctag",
          AL: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const TO = PO("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return MO.contains.push({
          AL: EO(/[ ]+/, "(", TO, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), MO
      },
      eO = jO("//", "$"),
      yO = jO("/\\*", "\\*/"),
      iO = jO("#", "$"),
      YO = {
        scope: "number",
        AL: ZO,
        relevance: 0
      },
      WO = {
        scope: "number",
        AL: KO,
        relevance: 0
      },
      fO = {
        scope: "number",
        AL: UO,
        relevance: 0
      },
      NO = {
        scope: "regexp",
        AL: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [sO, {
          AL: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [sO]
        }]
      },
      lO = {
        scope: "title",
        AL: wO,
        relevance: 0
      },
      dO = {
        scope: "title",
        AL: CO,
        relevance: 0
      },
      qO = {
        AL: "\\.\\s*" + CO,
        relevance: 0
      };
    var hO = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: AO,
      BACKSLASH_ESCAPE: sO,
      BINARY_NUMBER_MODE: fO,
      BINARY_NUMBER_RE: UO,
      COMMENT: jO,
      C_BLOCK_COMMENT_MODE: yO,
      C_LINE_COMMENT_MODE: eO,
      C_NUMBER_MODE: WO,
      C_NUMBER_RE: KO,
      END_SAME_AS_BEGIN: function(OO) {
        return Object.assign(OO, {
          "on:begin": (OO, DO) => {
            DO.data._beginMatch = OO[1]
          },
          "on:end": (OO, DO) => {
            DO.data._beginMatch !== OO[1] && DO.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: iO,
      IDENT_RE: wO,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: qO,
      NUMBER_MODE: YO,
      NUMBER_RE: ZO,
      PHRASAL_WORDS_MODE: {
        AL: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: RO,
      REGEXP_MODE: NO,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const DO = /^#![ ]*\//;
        return OO.binary && (OO.AL = EO(DO, /.*\b/, OO.binary, /\b.*/)), SO({
          scope: "meta",
          AL: DO,
          end: /$/,
          relevance: 0,
          "on:begin": (OO, DO) => {
            0 !== OO.index && DO.ignoreMatch()
          }
        }, OO)
      },
      TITLE_MODE: lO,
      UNDERSCORE_IDENT_RE: CO,
      UNDERSCORE_TITLE_MODE: dO
    });

    function rO(OO, DO) {
      "." === OO.input[OO.index - 1] && DO.ignoreMatch()
    }

    function cO(OO, DO) {
      void 0 !== OO.className && (OO.scope = OO.className, delete OO.className)
    }

    function JO(OO, DO) {
      DO && OO.beginKeywords && (OO.AL = "\\b(" + OO.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", OO.__beforeBegin = rO, OO.keywords = OO.keywords || OO.beginKeywords, delete OO.beginKeywords, void 0 === OO.relevance && (OO.relevance = 0))
    }

    function BO(OO, DO) {
      Array.isArray(OO.illegal) && (OO.illegal = PO(...OO.illegal))
    }

    function mO(OO, DO) {
      if (OO.match) {
        if (OO.AL || OO.end) throw new Error("begin & end are not supported with match");
        OO.AL = OO.match, delete OO.match
      }
    }

    function FO(OO, DO) {
      void 0 === OO.relevance && (OO.relevance = 1)
    }
    const tO = (OO, DO) => {
        if (!OO.beforeMatch) return;
        if (OO.starts) throw new Error("beforeMatch cannot be used with starts");
        const MO = Object.assign({}, OO);
        Object.keys(OO).forEach((DO => {
          delete OO[DO]
        })), OO.keywords = MO.keywords, OO.AL = EO(MO.beforeMatch, LO(MO.AL)), OO.starts = {
          relevance: 0,
          contains: [Object.assign(MO, {
            endsParent: !0
          })]
        }, OO.relevance = 0, delete MO.beforeMatch
      },
      oO = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function vO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const TO = Object.create(null);
      return "string" === typeof OO ? SO(MO, OO.split(" ")) : Array.isArray(OO) ? SO(MO, OO) : Object.keys(OO).forEach((function(MO) {
        Object.assign(TO, vO(OO[MO], DO, MO))
      })), TO;

      function SO(OO, MO) {
        DO && (MO = MO.map((OO => OO.toLowerCase()))), MO.forEach((function(DO) {
          const MO = DO.split("|");
          TO[MO[0]] = [OO, VO(MO[0], MO[1])]
        }))
      }
    }

    function VO(OO, DO) {
      return DO ? Number(DO) : function(OO) {
        return oO.includes(OO.toLowerCase())
      }(OO) ? 0 : 1
    }
    const bO = {},
      GO = OO => {
        console.error(OO)
      },
      nO = function(OO) {
        for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
        console.log(`WARN: ${OO}`, ...MO)
      },
      OD = (OO, DO) => {
        bO[`${OO}/${DO}`] || (console.log(`Deprecated as of ${OO}. ${DO}`), bO[`${OO}/${DO}`] = !0)
      },
      DD = new Error;

    function MD(OO, DO, MO) {
      let {
        key: TO
      } = MO, SO = 0;
      const HO = OO[TO],
        IO = {},
        uO = {};
      for (let kO = 1; kO <= DO.length; kO++) uO[kO + SO] = HO[kO], IO[kO + SO] = !0, SO += xO(DO[kO - 1]);
      OO[TO] = uO, OO[TO]._emit = IO, OO[TO]._multi = !0
    }

    function TD(OO) {
      ! function(OO) {
        OO.scope && "object" === typeof OO.scope && null !== OO.scope && (OO.beginScope = OO.scope, delete OO.scope)
      }(OO), "string" === typeof OO.beginScope && (OO.beginScope = {
          _wrap: OO.beginScope
        }), "string" === typeof OO.endScope && (OO.endScope = {
          _wrap: OO.endScope
        }),
        function(OO) {
          if (Array.isArray(OO.AL)) {
            if (OO.skip || OO.excludeBegin || OO.returnBegin) throw GO("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), DD;
            if ("object" !== typeof OO.beginScope || null === OO.beginScope) throw GO("beginScope must be object"), DD;
            MD(OO, OO.AL, {
              key: "beginScope"
            }), OO.AL = pO(OO.AL, {
              joinWith: ""
            })
          }
        }(OO),
        function(OO) {
          if (Array.isArray(OO.end)) {
            if (OO.skip || OO.excludeEnd || OO.returnEnd) throw GO("skip, excludeEnd, returnEnd not compatible with endScope: {}"), DD;
            if ("object" !== typeof OO.endScope || null === OO.endScope) throw GO("endScope must be object"), DD;
            MD(OO, OO.end, {
              key: "endScope"
            }), OO.end = pO(OO.end, {
              joinWith: ""
            })
          }
        }(OO)
    }

    function SD(OO) {
      function DO(DO, MO) {
        return new RegExp(QO(DO), "m" + (OO.case_insensitive ? "i" : "") + (OO.unicodeRegex ? "u" : "") + (MO ? "g" : ""))
      }
      class MO {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(OO, DO) {
          DO.position = this.position++, this.matchIndexes[this.matchAt] = DO, this.regexes.push([DO, OO]), this.matchAt += xO(OO) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const OO = this.regexes.map((OO => OO[1]));
          this.matcherRe = DO(pO(OO, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(OO) {
          this.matcherRe.lastIndex = this.lastIndex;
          const DO = this.matcherRe.exec(OO);
          if (!DO) return null;
          const MO = DO.findIndex(((OO, DO) => DO > 0 && void 0 !== OO)),
            TO = this.matchIndexes[MO];
          return DO.splice(0, MO), Object.assign(DO, TO)
        }
      }
      class TO {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(OO) {
          if (this.multiRegexes[OO]) return this.multiRegexes[OO];
          const DO = new MO;
          return this.rules.slice(OO).forEach((OO => {
            let [MO, TO] = OO;
            return DO.addRule(MO, TO)
          })), DO.compile(), this.multiRegexes[OO] = DO, DO
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(OO, DO) {
          this.rules.push([OO, DO]), "AL" === DO.type && this.count++
        }
        exec(OO) {
          const DO = this.getMatcher(this.regexIndex);
          DO.lastIndex = this.lastIndex;
          let MO = DO.exec(OO);
          if (this.resumingScanAtSamePosition())
            if (MO && MO.index === this.lastIndex);
            else {
              const DO = this.getMatcher(0);
              DO.lastIndex = this.lastIndex + 1, MO = DO.exec(OO)
            } return MO && (this.regexIndex += MO.position + 1, this.regexIndex === this.count && this.considerAll()), MO
        }
      }
      if (OO.compilerExtensions || (OO.compilerExtensions = []), OO.contains && OO.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return OO.classNameAliases = SO(OO.classNameAliases || {}),
        function MO(HO, IO) {
          const uO = HO;
          if (HO.isCompiled) return uO;
          [cO, mO, TD, tO].forEach((OO => OO(HO, IO))), OO.compilerExtensions.forEach((OO => OO(HO, IO))), HO.__beforeBegin = null, [JO, BO, FO].forEach((OO => OO(HO, IO))), HO.isCompiled = !0;
          let kO = null;
          return "object" === typeof HO.keywords && HO.keywords.$pattern && (HO.keywords = Object.assign({}, HO.keywords), kO = HO.keywords.$pattern, delete HO.keywords.$pattern), kO = kO || /\w+/, HO.keywords && (HO.keywords = vO(HO.keywords, OO.case_insensitive)), uO.keywordPatternRe = DO(kO, !0), IO && (HO.AL || (HO.AL = /\B|\b/), uO.beginRe = DO(uO.AL), HO.end || HO.endsWithParent || (HO.end = /\B|\b/), HO.end && (uO.endRe = DO(uO.end)), uO.terminatorEnd = QO(uO.end) || "", HO.endsWithParent && IO.terminatorEnd && (uO.terminatorEnd += (HO.end ? "|" : "") + IO.terminatorEnd)), HO.illegal && (uO.illegalRe = DO(HO.illegal)), HO.contains || (HO.contains = []), HO.contains = [].concat(...HO.contains.map((function(OO) {
            return function(OO) {
              OO.variants && !OO.cachedVariants && (OO.cachedVariants = OO.variants.map((function(DO) {
                return SO(OO, {
                  variants: null
                }, DO)
              })));
              if (OO.cachedVariants) return OO.cachedVariants;
              if (HD(OO)) return SO(OO, {
                starts: OO.starts ? SO(OO.starts) : null
              });
              if (Object.isFrozen(OO)) return SO(OO);
              return OO
            }("self" === OO ? HO : OO)
          }))), HO.contains.forEach((function(OO) {
            MO(OO, uO)
          })), HO.starts && MO(HO.starts, IO), uO.matcher = function(OO) {
            const DO = new TO;
            return OO.contains.forEach((OO => DO.addRule(OO.AL, {
              rule: OO,
              type: "AL"
            }))), OO.terminatorEnd && DO.addRule(OO.terminatorEnd, {
              type: "end"
            }), OO.illegal && DO.addRule(OO.illegal, {
              type: "illegal"
            }), DO
          }(uO), uO
        }(OO)
    }

    function HD(OO) {
      return !!OO && (OO.endsWithParent || HD(OO.starts))
    }
    class ID extends Error {
      constructor(OO, DO) {
        super(OO), this.name = "HTMLInjectionError", this.html = DO
      }
    }
    const uD = TO,
      kD = SO,
      aD = Symbol("nomatch"),
      QD = function(OO) {
        const TO = Object.create(null),
          SO = Object.create(null),
          HO = [];
        let IO = !0;
        const uO = "Could not find the language '{}', did you forget to load/include a language module?",
          kO = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let QO = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: aO
        };

        function xO(OO) {
          return QO.noHighlightRe.test(OO)
        }

        function XO(OO, DO, MO) {
          let TO = "",
            SO = "";
          "object" === typeof DO ? (TO = OO, MO = DO.ignoreIllegals, SO = DO.language) : (OD("10.7.0", "highlight(lang, code, ...args) has been deprecated."), OD("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), SO = OO, TO = DO), void 0 === MO && (MO = !0);
          const HO = {
            code: TO,
            language: SO
          };
          RO("before:highlight", HO);
          const IO = HO.result ? HO.result : pO(HO.language, HO.code, MO);
          return IO.code = HO.code, RO("after:highlight", IO), IO
        }

        function pO(OO, DO, SO, HO) {
          const kO = Object.create(null);

          function aO() {
            if (!RO.keywords) return void eO.addText(yO);
            let OO = 0;
            RO.keywordPatternRe.lastIndex = 0;
            let DO = RO.keywordPatternRe.exec(yO),
              MO = "";
            for (; DO;) {
              MO += yO.substring(OO, DO.index);
              const SO = KO.case_insensitive ? DO[0].toLowerCase() : DO[0],
                HO = (TO = SO, RO.keywords[TO]);
              if (HO) {
                const [OO, TO] = HO;
                if (eO.addText(MO), MO = "", kO[SO] = (kO[SO] || 0) + 1, kO[SO] <= 7 && (iO += TO), OO.startsWith("_")) MO += DO[0];
                else {
                  const MO = KO.classNameAliases[OO] || OO;
                  gO(DO[0], MO)
                }
              } else MO += DO[0];
              OO = RO.keywordPatternRe.lastIndex, DO = RO.keywordPatternRe.exec(yO)
            }
            var TO;
            MO += yO.substring(OO), eO.addText(MO)
          }

          function LO() {
            null != RO.subLanguage ? function() {
              if ("" === yO) return;
              let OO = null;
              if ("string" === typeof RO.subLanguage) {
                if (!TO[RO.subLanguage]) return void eO.addText(yO);
                OO = pO(RO.subLanguage, yO, !0, jO[RO.subLanguage]), jO[RO.subLanguage] = OO._top
              } else OO = wO(yO, RO.subLanguage.length ? RO.subLanguage : null);
              RO.relevance > 0 && (iO += OO.relevance), eO.__addSublanguage(OO._emitter, OO.language)
            }() : aO(), yO = ""
          }

          function gO(OO, DO) {
            "" !== OO && (eO.startScope(DO), eO.addText(OO), eO.endScope())
          }

          function zO(OO, DO) {
            let MO = 1;
            const TO = DO.length - 1;
            for (; MO <= TO;) {
              if (!OO._emit[MO]) {
                MO++;
                continue
              }
              const TO = KO.classNameAliases[OO[MO]] || OO[MO],
                SO = DO[MO];
              TO ? gO(SO, TO) : (yO = SO, aO(), yO = ""), MO++
            }
          }

          function EO(OO, DO) {
            return OO.scope && "string" === typeof OO.scope && eO.openNode(KO.classNameAliases[OO.scope] || OO.scope), OO.beginScope && (OO.beginScope._wrap ? (gO(yO, KO.classNameAliases[OO.beginScope._wrap] || OO.beginScope._wrap), yO = "") : OO.beginScope._multi && (zO(OO.beginScope, DO), yO = "")), RO = Object.create(OO, {
              parent: {
                value: RO
              }
            }), RO
          }

          function PO(OO, DO, TO) {
            let SO = function(OO, DO) {
              const MO = OO && OO.exec(DO);
              return MO && 0 === MO.index
            }(OO.endRe, TO);
            if (SO) {
              if (OO["on:end"]) {
                const TO = new MO(OO);
                OO["on:end"](DO, TO), TO.isMatchIgnored && (SO = !1)
              }
              if (SO) {
                for (; OO.endsParent && OO.parent;) OO = OO.parent;
                return OO
              }
            }
            if (OO.endsWithParent) return PO(OO.parent, DO, TO)
          }

          function xO(OO) {
            return 0 === RO.matcher.regexIndex ? (yO += OO[0], 1) : (fO = !0, 0)
          }

          function XO(OO) {
            const MO = OO[0],
              TO = DO.substring(OO.index),
              SO = PO(RO, OO, TO);
            if (!SO) return aD;
            const HO = RO;
            RO.endScope && RO.endScope._wrap ? (LO(), gO(MO, RO.endScope._wrap)) : RO.endScope && RO.endScope._multi ? (LO(), zO(RO.endScope, OO)) : HO.skip ? yO += MO : (HO.returnEnd || HO.excludeEnd || (yO += MO), LO(), HO.excludeEnd && (yO = MO));
            do {
              RO.scope && eO.closeNode(), RO.skip || RO.subLanguage || (iO += RO.relevance), RO = RO.parent
            } while (RO !== SO.parent);
            return SO.starts && EO(SO.starts, OO), HO.returnEnd ? 0 : MO.length
          }
          let CO = {};

          function ZO(TO, HO) {
            const uO = HO && HO[0];
            if (yO += TO, null == uO) return LO(), 0;
            if ("AL" === CO.type && "end" === HO.type && CO.index === HO.index && "" === uO) {
              if (yO += DO.slice(HO.index, HO.index + 1), !IO) {
                const DO = new Error(`0 width match regex (${OO})`);
                throw DO.languageName = OO, DO.badRule = CO.rule, DO
              }
              return 1
            }
            if (CO = HO, "AL" === HO.type) return function(OO) {
              const DO = OO[0],
                TO = OO.rule,
                SO = new MO(TO),
                HO = [TO.__beforeBegin, TO["on:begin"]];
              for (const MO of HO)
                if (MO && (MO(OO, SO), SO.isMatchIgnored)) return xO(DO);
              return TO.skip ? yO += DO : (TO.excludeBegin && (yO += DO), LO(), TO.returnBegin || TO.excludeBegin || (yO = DO)), EO(TO, OO), TO.returnBegin ? 0 : DO.length
            }(HO);
            if ("illegal" === HO.type && !SO) {
              const OO = new Error('Illegal lexeme "' + uO + '" for mode "' + (RO.scope || "<unnamed>") + '"');
              throw OO.mode = RO, OO
            }
            if ("end" === HO.type) {
              const OO = XO(HO);
              if (OO !== aD) return OO
            }
            if ("illegal" === HO.type && "" === uO) return yO += "\n", 1;
            if (WO > 1e5 && WO > 3 * HO.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return yO += uO, uO.length
          }
          const KO = UO(OO);
          if (!KO) throw GO(uO.replace("{}", OO)), new Error('Unknown language: "' + OO + '"');
          const sO = SD(KO);
          let AO = "",
            RO = HO || sO;
          const jO = {},
            eO = new QO.__emitter(QO);
          ! function() {
            const OO = [];
            for (let DO = RO; DO !== KO; DO = DO.parent) DO.scope && OO.unshift(DO.scope);
            OO.forEach((OO => eO.openNode(OO)))
          }();
          let yO = "",
            iO = 0,
            YO = 0,
            WO = 0,
            fO = !1;
          try {
            if (KO.__emitTokens) KO.__emitTokens(DO, eO);
            else {
              for (RO.matcher.considerAll();;) {
                WO++, fO ? fO = !1 : RO.matcher.considerAll(), RO.matcher.lastIndex = YO;
                const OO = RO.matcher.exec(DO);
                if (!OO) break;
                const MO = ZO(DO.substring(YO, OO.index), OO);
                YO = OO.index + MO
              }
              ZO(DO.substring(YO))
            }
            return eO.finalize(), AO = eO.toHTML(), {
              language: OO,
              value: AO,
              relevance: iO,
              illegal: !1,
              _emitter: eO,
              _top: RO
            }
          } catch (NO) {
            if (NO.message && NO.message.includes("Illegal")) return {
              language: OO,
              value: uD(DO),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: NO.message,
                index: YO,
                context: DO.slice(YO - 100, YO + 100),
                mode: NO.mode,
                resultSoFar: AO
              },
              _emitter: eO
            };
            if (IO) return {
              language: OO,
              value: uD(DO),
              illegal: !1,
              relevance: 0,
              errorRaised: NO,
              _emitter: eO,
              _top: RO
            };
            throw NO
          }
        }

        function wO(OO, DO) {
          DO = DO || QO.languages || Object.keys(TO);
          const MO = function(OO) {
              const DO = {
                value: uD(OO),
                illegal: !1,
                relevance: 0,
                _top: kO,
                _emitter: new QO.__emitter(QO)
              };
              return DO._emitter.addText(OO), DO
            }(OO),
            SO = DO.filter(UO).filter(AO).map((DO => pO(DO, OO, !1)));
          SO.unshift(MO);
          const HO = SO.sort(((OO, DO) => {
              if (OO.relevance !== DO.relevance) return DO.relevance - OO.relevance;
              if (OO.language && DO.language) {
                if (UO(OO.language).supersetOf === DO.language) return 1;
                if (UO(DO.language).supersetOf === OO.language) return -1
              }
              return 0
            })),
            [IO, uO] = HO,
            aO = IO;
          return aO.secondBest = uO, aO
        }

        function CO(OO) {
          let DO = null;
          const MO = function(OO) {
            let DO = OO.className + " ";
            DO += OO.parentNode ? OO.parentNode.className : "";
            const MO = QO.languageDetectRe.exec(DO);
            if (MO) {
              const DO = UO(MO[1]);
              return DO || (nO(uO.replace("{}", MO[1])), nO("Falling back to no-highlight mode for this block.", OO)), DO ? MO[1] : "no-highlight"
            }
            return DO.split(/\s+/).find((OO => xO(OO) || UO(OO)))
          }(OO);
          if (xO(MO)) return;
          if (RO("before:highlightElement", {
              el: OO,
              language: MO
            }), OO.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", OO);
          if (OO.children.length > 0 && (QO.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(OO)), QO.throwUnescapedHTML)) {
            throw new ID("One of your code blocks includes unescaped HTML.", OO.innerHTML)
          }
          DO = OO;
          const TO = DO.textContent,
            HO = MO ? XO(TO, {
              language: MO,
              ignoreIllegals: !0
            }) : wO(TO);
          OO.innerHTML = HO.value, OO.dataset.highlighted = "yes",
            function(OO, DO, MO) {
              const TO = DO && SO[DO] || MO;
              OO.classList.add("hljs"), OO.classList.add(`language-${TO}`)
            }(OO, MO, HO.language), OO.result = {
              language: HO.language,
              re: HO.relevance,
              relevance: HO.relevance
            }, HO.secondBest && (OO.secondBest = {
              language: HO.secondBest.language,
              relevance: HO.secondBest.relevance
            }), RO("after:highlightElement", {
              el: OO,
              result: HO,
              text: TO
            })
        }
        let ZO = !1;

        function KO() {
          if ("loading" === document.readyState) return ZO || window.addEventListener("DOMContentLoaded", (function() {
            KO()
          }), !1), void(ZO = !0);
          document.querySelectorAll(QO.cssSelector).forEach(CO)
        }

        function UO(OO) {
          return OO = (OO || "").toLowerCase(), TO[OO] || TO[SO[OO]]
        }

        function sO(OO, DO) {
          let {
            languageName: MO
          } = DO;
          "string" === typeof OO && (OO = [OO]), OO.forEach((OO => {
            SO[OO.toLowerCase()] = MO
          }))
        }

        function AO(OO) {
          const DO = UO(OO);
          return DO && !DO.disableAutodetect
        }

        function RO(OO, DO) {
          const MO = OO;
          HO.forEach((function(OO) {
            OO[MO] && OO[MO](DO)
          }))
        }
        Object.assign(OO, {
          highlight: XO,
          highlightAuto: wO,
          highlightAll: KO,
          highlightElement: CO,
          highlightBlock: function(OO) {
            return OD("10.7.0", "highlightBlock will be removed entirely in v12.0"), OD("10.7.0", "Please use highlightElement now."), CO(OO)
          },
          configure: function(OO) {
            QO = kD(QO, OO)
          },
          initHighlighting: () => {
            KO(), OD("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            KO(), OD("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(DO, MO) {
            let SO = null;
            try {
              SO = MO(OO)
            } catch (HO) {
              if (GO("Language definition for '{}' could not be registered.".replace("{}", DO)), !IO) throw HO;
              GO(HO), SO = kO
            }
            SO.name || (SO.name = DO), TO[DO] = SO, SO.rawDefinition = MO.bind(null, OO), SO.aliases && sO(SO.aliases, {
              languageName: DO
            })
          },
          unregisterLanguage: function(OO) {
            delete TO[OO];
            for (const DO of Object.keys(SO)) SO[DO] === OO && delete SO[DO]
          },
          listLanguages: function() {
            return Object.keys(TO)
          },
          getLanguage: UO,
          registerAliases: sO,
          autoDetection: AO,
          inherit: kD,
          addPlugin: function(OO) {
            ! function(OO) {
              OO["before:highlightBlock"] && !OO["before:highlightElement"] && (OO["before:highlightElement"] = DO => {
                OO["before:highlightBlock"](Object.assign({
                  block: DO.el
                }, DO))
              }), OO["after:highlightBlock"] && !OO["after:highlightElement"] && (OO["after:highlightElement"] = DO => {
                OO["after:highlightBlock"](Object.assign({
                  block: DO.el
                }, DO))
              })
            }(OO), HO.push(OO)
          },
          removePlugin: function(OO) {
            const DO = HO.indexOf(OO); - 1 !== DO && HO.splice(DO, 1)
          }
        }), OO.debugMode = function() {
          IO = !1
        }, OO.safeMode = function() {
          IO = !0
        }, OO.versionString = "11.11.1", OO.regex = {
          concat: EO,
          lookahead: LO,
          either: PO,
          optional: zO,
          anyNumberOfTimes: gO
        };
        for (const MO in hO) "object" === typeof hO[MO] && DO(hO[MO]);
        return Object.assign(OO, hO), OO
      },
      LD = QD({});
    LD.newInstance = () => QD({}), OO.exports = LD, LD.HighlightJS = LD, LD.default = LD
  },
  7641: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = MO(7645)
  },
  7651: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO
    });
    const TO = "[A-Za-z$_][0-9A-Za-z$_]*",
      SO = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      HO = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      IO = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      uO = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kO = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      aO = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      QO = [].concat(kO, IO, uO);

    function LO(OO) {
      const DO = OO.regex,
        MO = TO,
        LO = "<>",
        gO = "</>",
        zO = {
          AL: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (OO, DO) => {
            const MO = OO[0].length + OO.index,
              TO = OO.input[MO];
            if ("<" === TO || "," === TO) return void DO.ignoreMatch();
            let SO;
            ">" === TO && (((OO, DO) => {
              let {
                after: MO
              } = DO;
              const TO = "</" + OO[0].slice(1);
              return -1 !== OO.input.indexOf(TO, MO)
            })(OO, {
              after: MO
            }) || DO.ignoreMatch());
            const HO = OO.input.substring(MO);
            ((SO = HO.match(/^\s*=/)) || (SO = HO.match(/^\s+extends\s+/)) && 0 === SO.index) && DO.ignoreMatch()
          }
        },
        EO = {
          $pattern: TO,
          keyword: SO,
          literal: HO,
          built_in: QO,
          "variable.language": aO
        },
        PO = "[0-9](_?[0-9])*",
        xO = `\\.(${PO})`,
        XO = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        pO = {
          className: "number",
          variants: [{
            AL: `(\\b(${XO})((${xO})|\\.)?|(${xO}))[eE][+-]?(${PO})\\b`
          }, {
            AL: `\\b(${XO})\\b((${xO})\\b|\\.)?|(${xO})\\b`
          }, {
            AL: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            AL: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            AL: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            AL: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            AL: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wO = {
          className: "subst",
          AL: "\\$\\{",
          end: "\\}",
          keywords: EO,
          contains: []
        },
        CO = {
          AL: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "xml"
          }
        },
        ZO = {
          AL: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "css"
          }
        },
        KO = {
          AL: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "graphql"
          }
        },
        UO = {
          className: "string",
          AL: "`",
          end: "`",
          contains: [OO.BACKSLASH_ESCAPE, wO]
        },
        sO = {
          className: "comment",
          variants: [OO.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              AL: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                AL: "@[A-Za-z]+"
              }, {
                className: "type",
                AL: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                AL: MO + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                AL: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), OO.C_BLOCK_COMMENT_MODE, OO.C_LINE_COMMENT_MODE]
        },
        AO = [OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, CO, ZO, KO, UO, {
          match: /\$\d+/
        }, pO];
      wO.contains = AO.concat({
        AL: /\{/,
        end: /\}/,
        keywords: EO,
        contains: ["self"].concat(AO)
      });
      const RO = [].concat(sO, wO.contains),
        jO = RO.concat([{
          AL: /(\s*)\(/,
          end: /\)/,
          keywords: EO,
          contains: ["self"].concat(RO)
        }]),
        eO = {
          className: "params",
          AL: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: EO,
          contains: jO
        },
        yO = {
          variants: [{
            match: [/class/, /\s+/, MO, /\s+/, /extends/, /\s+/, DO.concat(MO, "(", DO.concat(/\./, MO), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, MO],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        iO = {
          relevance: 0,
          match: DO.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...IO, ...uO]
          }
        },
        YO = {
          variants: [{
            match: [/function/, /\s+/, MO, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [eO],
          illegal: /%/
        };
      const WO = {
        match: DO.concat(/\b/, (fO = [...kO, "super", "import"].map((OO => `${OO}\\s*\\(`)), DO.concat("(?!", fO.join("|"), ")")), MO, DO.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fO;
      const NO = {
          AL: DO.concat(/\./, DO.lookahead(DO.concat(MO, /(?![0-9A-Za-z$_(])/))),
          end: MO,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        lO = {
          match: [/get|set/, /\s+/, MO, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            AL: /\(\)/
          }, eO]
        },
        dO = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + OO.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qO = {
          match: [/const|var|let/, /\s+/, MO, /\s*/, /=\s*/, /(async\s*)?/, DO.lookahead(dO)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [eO]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: EO,
        exports: {
          PARAMS_CONTAINS: jO,
          CLASS_REFERENCE: iO
        },
        illegal: /#(?![$_A-z])/,
        contains: [OO.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          AL: /^\s*['"]use (strict|asm)['"]/
        }, OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, CO, ZO, KO, UO, sO, {
          match: /\$\d+/
        }, pO, iO, {
          scope: "attr",
          match: MO + DO.lookahead(":"),
          relevance: 0
        }, qO, {
          AL: "(" + OO.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [sO, OO.REGEXP_MODE, {
            className: "function",
            AL: dO,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                AL: OO.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                AL: /\(\s*\)/,
                skip: !0
              }, {
                AL: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: EO,
                contains: jO
              }]
            }]
          }, {
            AL: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              AL: LO,
              end: gO
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              AL: zO.AL,
              "on:begin": zO.isTrulyOpeningTag,
              end: zO.end
            }],
            subLanguage: "xml",
            contains: [{
              AL: zO.AL,
              end: zO.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, YO, {
          beginKeywords: "while if switch catch for"
        }, {
          AL: "\\b(?!function)" + OO.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [eO, OO.inherit(OO.TITLE_MODE, {
            AL: MO,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NO, {
          match: "\\$" + MO,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [eO]
        }, WO, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, yO, lO, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7658: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    const TO = "[A-Za-z$_][0-9A-Za-z$_]*",
      SO = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      HO = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      IO = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      uO = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kO = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      aO = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      QO = [].concat(kO, IO, uO);

    function LO(OO) {
      const DO = OO.regex,
        MO = TO,
        LO = "<>",
        gO = "</>",
        zO = {
          AL: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (OO, DO) => {
            const MO = OO[0].length + OO.index,
              TO = OO.input[MO];
            if ("<" === TO || "," === TO) return void DO.ignoreMatch();
            let SO;
            ">" === TO && (((OO, DO) => {
              let {
                after: MO
              } = DO;
              const TO = "</" + OO[0].slice(1);
              return -1 !== OO.input.indexOf(TO, MO)
            })(OO, {
              after: MO
            }) || DO.ignoreMatch());
            const HO = OO.input.substring(MO);
            ((SO = HO.match(/^\s*=/)) || (SO = HO.match(/^\s+extends\s+/)) && 0 === SO.index) && DO.ignoreMatch()
          }
        },
        EO = {
          $pattern: TO,
          keyword: SO,
          literal: HO,
          built_in: QO,
          "variable.language": aO
        },
        PO = "[0-9](_?[0-9])*",
        xO = `\\.(${PO})`,
        XO = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        pO = {
          className: "number",
          variants: [{
            AL: `(\\b(${XO})((${xO})|\\.)?|(${xO}))[eE][+-]?(${PO})\\b`
          }, {
            AL: `\\b(${XO})\\b((${xO})\\b|\\.)?|(${xO})\\b`
          }, {
            AL: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            AL: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            AL: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            AL: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            AL: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wO = {
          className: "subst",
          AL: "\\$\\{",
          end: "\\}",
          keywords: EO,
          contains: []
        },
        CO = {
          AL: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "xml"
          }
        },
        ZO = {
          AL: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "css"
          }
        },
        KO = {
          AL: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [OO.BACKSLASH_ESCAPE, wO],
            subLanguage: "graphql"
          }
        },
        UO = {
          className: "string",
          AL: "`",
          end: "`",
          contains: [OO.BACKSLASH_ESCAPE, wO]
        },
        sO = {
          className: "comment",
          variants: [OO.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              AL: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                AL: "@[A-Za-z]+"
              }, {
                className: "type",
                AL: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                AL: MO + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                AL: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), OO.C_BLOCK_COMMENT_MODE, OO.C_LINE_COMMENT_MODE]
        },
        AO = [OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, CO, ZO, KO, UO, {
          match: /\$\d+/
        }, pO];
      wO.contains = AO.concat({
        AL: /\{/,
        end: /\}/,
        keywords: EO,
        contains: ["self"].concat(AO)
      });
      const RO = [].concat(sO, wO.contains),
        jO = RO.concat([{
          AL: /(\s*)\(/,
          end: /\)/,
          keywords: EO,
          contains: ["self"].concat(RO)
        }]),
        eO = {
          className: "params",
          AL: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: EO,
          contains: jO
        },
        yO = {
          variants: [{
            match: [/class/, /\s+/, MO, /\s+/, /extends/, /\s+/, DO.concat(MO, "(", DO.concat(/\./, MO), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, MO],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        iO = {
          relevance: 0,
          match: DO.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...IO, ...uO]
          }
        },
        YO = {
          variants: [{
            match: [/function/, /\s+/, MO, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [eO],
          illegal: /%/
        };
      const WO = {
        match: DO.concat(/\b/, (fO = [...kO, "super", "import"].map((OO => `${OO}\\s*\\(`)), DO.concat("(?!", fO.join("|"), ")")), MO, DO.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fO;
      const NO = {
          AL: DO.concat(/\./, DO.lookahead(DO.concat(MO, /(?![0-9A-Za-z$_(])/))),
          end: MO,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        lO = {
          match: [/get|set/, /\s+/, MO, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            AL: /\(\)/
          }, eO]
        },
        dO = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + OO.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qO = {
          match: [/const|var|let/, /\s+/, MO, /\s*/, /=\s*/, /(async\s*)?/, DO.lookahead(dO)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [eO]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: EO,
        exports: {
          PARAMS_CONTAINS: jO,
          CLASS_REFERENCE: iO
        },
        illegal: /#(?![$_A-z])/,
        contains: [OO.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          AL: /^\s*['"]use (strict|asm)['"]/
        }, OO.APOS_STRING_MODE, OO.QUOTE_STRING_MODE, CO, ZO, KO, UO, sO, {
          match: /\$\d+/
        }, pO, iO, {
          scope: "attr",
          match: MO + DO.lookahead(":"),
          relevance: 0
        }, qO, {
          AL: "(" + OO.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [sO, OO.REGEXP_MODE, {
            className: "function",
            AL: dO,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                AL: OO.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                AL: /\(\s*\)/,
                skip: !0
              }, {
                AL: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: EO,
                contains: jO
              }]
            }]
          }, {
            AL: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              AL: LO,
              end: gO
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              AL: zO.AL,
              "on:begin": zO.isTrulyOpeningTag,
              end: zO.end
            }],
            subLanguage: "xml",
            contains: [{
              AL: zO.AL,
              end: zO.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, YO, {
          beginKeywords: "while if switch catch for"
        }, {
          AL: "\\b(?!function)" + OO.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [eO, OO.inherit(OO.TITLE_MODE, {
            AL: MO,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NO, {
          match: "\\$" + MO,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [eO]
        }, WO, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, yO, lO, {
          match: /\$[(.]/
        }]
      }
    }

    function gO(OO) {
      const DO = OO.regex,
        MO = LO(OO),
        IO = TO,
        uO = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        kO = {
          AL: [/namespace/, /\s+/, OO.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        gO = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: uO
          },
          contains: [MO.exports.CLASS_REFERENCE]
        },
        zO = {
          $pattern: TO,
          keyword: SO.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: HO,
          built_in: QO.concat(uO),
          "variable.language": aO
        },
        EO = {
          className: "meta",
          AL: "@" + IO
        },
        PO = (OO, DO, MO) => {
          const TO = OO.contains.findIndex((OO => OO.label === DO));
          if (-1 === TO) throw new Error("can not find mode to replace");
          OO.contains.splice(TO, 1, MO)
        };
      Object.assign(MO.keywords, zO), MO.exports.PARAMS_CONTAINS.push(EO);
      const xO = MO.contains.find((OO => "attr" === OO.scope)),
        XO = Object.assign({}, xO, {
          match: DO.concat(IO, DO.lookahead(/\s*\?:/))
        });
      MO.exports.PARAMS_CONTAINS.push([MO.exports.CLASS_REFERENCE, xO, XO]), MO.contains = MO.contains.concat([EO, kO, gO, XO]), PO(MO, "shebang", OO.SHEBANG()), PO(MO, "use_strict", {
        className: "meta",
        relevance: 10,
        AL: /^\s*['"]use strict['"]/
      });
      return MO.contains.find((OO => "func.def" === OO.label)).relevance = 0, Object.assign(MO, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), MO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);