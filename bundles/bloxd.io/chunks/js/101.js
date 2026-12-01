export const id = 101;
export const ids = [101];
export const modules = {
  6002: rr => {
    function Lr(rr) {
      return rr instanceof Map ? rr.clear = rr.delete = rr.set = function() {
        throw new Error("map is read-only")
      } : rr instanceof Set && (rr.add = rr.clear = rr.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(rr), Object.getOwnPropertyNames(rr).forEach((tr => {
        const pr = rr[tr],
          sr = typeof pr;
        "object" !== sr && "function" !== sr || Object.isFrozen(pr) || Lr(pr)
      })), rr
    }
    class tr {
      constructor(rr) {
        void 0 === rr.data && (rr.data = {}), this.data = rr.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function pr(rr) {
      return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function sr(rr) {
      const Lr = Object.create(null);
      for (const Kr in rr) Lr[Kr] = rr[Kr];
      for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
      return pr.forEach((function(rr) {
        for (const tr in rr) Lr[tr] = rr[tr]
      })), Lr
    }
    const Kr = rr => !!rr.scope;
    class Cr {
      constructor(rr, Lr) {
        this.buffer = "", this.classPrefix = Lr.classPrefix, rr.walk(this)
      }
      addText(rr) {
        this.buffer += pr(rr)
      }
      openNode(rr) {
        if (!Kr(rr)) return;
        const Lr = ((rr, Lr) => {
          let {
            prefix: tr
          } = Lr;
          if (rr.startsWith("language:")) return rr.replace("language:", "language-");
          if (rr.includes(".")) {
            const Lr = rr.split(".");
            return [`${tr}${Lr.shift()}`, ...Lr.map(((rr, Lr) => `${rr}${"_".repeat(Lr+1)}`))].join(" ")
          }
          return `${tr}${rr}`
        })(rr.scope, {
          prefix: this.classPrefix
        });
        this.span(Lr)
      }
      closeNode(rr) {
        Kr(rr) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(rr) {
        this.buffer += `<span class="${rr}">`
      }
    }
    const br = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lr = {
        children: []
      };
      return Object.assign(Lr, rr), Lr
    };
    class kr {
      constructor() {
        this.kH = br(), this.stack = [this.kH]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.kH
      }
      add(rr) {
        this.top.children.push(rr)
      }
      openNode(rr) {
        const Lr = br({
          scope: rr
        });
        this.add(Lr), this.stack.push(Lr)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.kH, null, 4)
      }
      walk(rr) {
        return this.constructor._walk(rr, this.kH)
      }
      static _walk(rr, Lr) {
        return "string" === typeof Lr ? rr.addText(Lr) : Lr.children && (rr.openNode(Lr), Lr.children.forEach((Lr => this._walk(rr, Lr))), rr.closeNode(Lr)), rr
      }
      static _collapse(rr) {
        "string" !== typeof rr && rr.children && (rr.children.every((rr => "string" === typeof rr)) ? rr.children = [rr.children.join("")] : rr.children.forEach((rr => {
          kr._collapse(rr)
        })))
      }
    }
    class Sr extends kr {
      constructor(rr) {
        super(), this.options = rr
      }
      addText(rr) {
        "" !== rr && this.add(rr)
      }
      startScope(rr) {
        this.openNode(rr)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(rr, Lr) {
        const tr = rr.root;
        Lr && (tr.scope = `language:${Lr}`), this.add(tr)
      }
      toHTML() {
        return new Cr(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Rr(rr) {
      return rr ? "string" === typeof rr ? rr : rr.source : null
    }

    function Nr(rr) {
      return Br("(?=", rr, ")")
    }

    function yr(rr) {
      return Br("(?:", rr, ")*")
    }

    function qr(rr) {
      return Br("(?:", rr, ")?")
    }

    function Br() {
      for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
      return Lr.map((rr => Rr(rr))).join("")
    }

    function ar() {
      for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
      const pr = function(rr) {
        const Lr = rr[rr.length - 1];
        return "object" === typeof Lr && Lr.constructor === Object ? (rr.splice(rr.length - 1, 1), Lr) : {}
      }(Lr);
      return "(" + (pr.capture ? "" : "?:") + Lr.map((rr => Rr(rr))).join("|") + ")"
    }

    function er(rr) {
      return new RegExp(rr.toString() + "|").exec("").length - 1
    }
    const Zr = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function vr(rr, Lr) {
      let {
        joinWith: tr
      } = Lr, pr = 0;
      return rr.map((rr => {
        pr += 1;
        const Lr = pr;
        let tr = Rr(rr),
          sr = "";
        for (; tr.length > 0;) {
          const rr = Zr.exec(tr);
          if (!rr) {
            sr += tr;
            break
          }
          sr += tr.substring(0, rr.index), tr = tr.substring(rr.index + rr[0].length), "\\" === rr[0][0] && rr[1] ? sr += "\\" + String(Number(rr[1]) + Lr) : (sr += rr[0], "(" === rr[0] && pr++)
        }
        return sr
      })).map((rr => `(${rr})`)).join(tr)
    }
    const wr = "[a-zA-Z]\\w*",
      xr = "[a-zA-Z_]\\w*",
      jr = "\\b\\d+(\\.\\d+)?",
      gr = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      cr = "\\b(0b[01]+)",
      lr = {
        FN: "\\\\[\\s\\S]",
        relevance: 0
      },
      fr = {
        scope: "string",
        FN: "'",
        end: "'",
        illegal: "\\n",
        contains: [lr]
      },
      ur = {
        scope: "string",
        FN: '"',
        end: '"',
        illegal: "\\n",
        contains: [lr]
      },
      Hr = function(rr, Lr) {
        const tr = sr({
          scope: "comment",
          FN: rr,
          end: Lr,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        tr.contains.push({
          scope: "doctag",
          FN: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const pr = ar("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return tr.contains.push({
          FN: Br(/[ ]+/, "(", pr, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), tr
      },
      Er = Hr("//", "$"),
      Yr = Hr("/\\*", "\\*/"),
      Fr = Hr("#", "$"),
      ir = {
        scope: "number",
        FN: jr,
        relevance: 0
      },
      nr = {
        scope: "number",
        FN: gr,
        relevance: 0
      },
      Dr = {
        scope: "number",
        FN: cr,
        relevance: 0
      },
      Tr = {
        scope: "regexp",
        FN: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [lr, {
          FN: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [lr]
        }]
      },
      Jr = {
        scope: "title",
        FN: wr,
        relevance: 0
      },
      Wr = {
        scope: "title",
        FN: xr,
        relevance: 0
      },
      Pr = {
        FN: "\\.\\s*" + xr,
        relevance: 0
      };
    var or = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: fr,
      BACKSLASH_ESCAPE: lr,
      BINARY_NUMBER_MODE: Dr,
      BINARY_NUMBER_RE: cr,
      COMMENT: Hr,
      C_BLOCK_COMMENT_MODE: Yr,
      C_LINE_COMMENT_MODE: Er,
      C_NUMBER_MODE: nr,
      C_NUMBER_RE: gr,
      END_SAME_AS_BEGIN: function(rr) {
        return Object.assign(rr, {
          "on:begin": (rr, Lr) => {
            Lr.data._beginMatch = rr[1]
          },
          "on:end": (rr, Lr) => {
            Lr.data._beginMatch !== rr[1] && Lr.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Fr,
      IDENT_RE: wr,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Pr,
      NUMBER_MODE: ir,
      NUMBER_RE: jr,
      PHRASAL_WORDS_MODE: {
        FN: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ur,
      REGEXP_MODE: Tr,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Lr = /^#![ ]*\//;
        return rr.binary && (rr.FN = Br(Lr, /.*\b/, rr.binary, /\b.*/)), sr({
          scope: "meta",
          FN: Lr,
          end: /$/,
          relevance: 0,
          "on:begin": (rr, Lr) => {
            0 !== rr.index && Lr.ignoreMatch()
          }
        }, rr)
      },
      TITLE_MODE: Jr,
      UNDERSCORE_IDENT_RE: xr,
      UNDERSCORE_TITLE_MODE: Wr
    });

    function Or(rr, Lr) {
      "." === rr.input[rr.index - 1] && Lr.ignoreMatch()
    }

    function Ar(rr, Lr) {
      void 0 !== rr.className && (rr.scope = rr.className, delete rr.className)
    }

    function dr(rr, Lr) {
      Lr && rr.beginKeywords && (rr.FN = "\\b(" + rr.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", rr.__beforeBegin = Or, rr.keywords = rr.keywords || rr.beginKeywords, delete rr.beginKeywords, void 0 === rr.relevance && (rr.relevance = 0))
    }

    function Ir(rr, Lr) {
      Array.isArray(rr.illegal) && (rr.illegal = ar(...rr.illegal))
    }

    function Xr(rr, Lr) {
      if (rr.match) {
        if (rr.FN || rr.end) throw new Error("begin & end are not supported with match");
        rr.FN = rr.match, delete rr.match
      }
    }

    function Mr(rr, Lr) {
      void 0 === rr.relevance && (rr.relevance = 1)
    }
    const hr = (rr, Lr) => {
        if (!rr.beforeMatch) return;
        if (rr.starts) throw new Error("beforeMatch cannot be used with starts");
        const tr = Object.assign({}, rr);
        Object.keys(rr).forEach((Lr => {
          delete rr[Lr]
        })), rr.keywords = tr.keywords, rr.FN = Br(tr.beforeMatch, Nr(tr.FN)), rr.starts = {
          relevance: 0,
          contains: [Object.assign(tr, {
            endsParent: !0
          })]
        }, rr.relevance = 0, delete tr.beforeMatch
      },
      mr = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Gr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const pr = Object.create(null);
      return "string" === typeof rr ? sr(tr, rr.split(" ")) : Array.isArray(rr) ? sr(tr, rr) : Object.keys(rr).forEach((function(tr) {
        Object.assign(pr, Gr(rr[tr], Lr, tr))
      })), pr;

      function sr(rr, tr) {
        Lr && (tr = tr.map((rr => rr.toLowerCase()))), tr.forEach((function(Lr) {
          const tr = Lr.split("|");
          pr[tr[0]] = [rr, Qr(tr[0], tr[1])]
        }))
      }
    }

    function Qr(rr, Lr) {
      return Lr ? Number(Lr) : function(rr) {
        return mr.includes(rr.toLowerCase())
      }(rr) ? 0 : 1
    }
    const Vr = {},
      zr = rr => {
        console.error(rr)
      },
      Ur = function(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        console.log(`WARN: ${rr}`, ...tr)
      },
      rL = (rr, Lr) => {
        Vr[`${rr}/${Lr}`] || (console.log(`Deprecated as of ${rr}. ${Lr}`), Vr[`${rr}/${Lr}`] = !0)
      },
      LL = new Error;

    function tL(rr, Lr, tr) {
      let {
        key: pr
      } = tr, sr = 0;
      const Kr = rr[pr],
        Cr = {},
        br = {};
      for (let kr = 1; kr <= Lr.length; kr++) br[kr + sr] = Kr[kr], Cr[kr + sr] = !0, sr += er(Lr[kr - 1]);
      rr[pr] = br, rr[pr]._emit = Cr, rr[pr]._multi = !0
    }

    function pL(rr) {
      ! function(rr) {
        rr.scope && "object" === typeof rr.scope && null !== rr.scope && (rr.beginScope = rr.scope, delete rr.scope)
      }(rr), "string" === typeof rr.beginScope && (rr.beginScope = {
          _wrap: rr.beginScope
        }), "string" === typeof rr.endScope && (rr.endScope = {
          _wrap: rr.endScope
        }),
        function(rr) {
          if (Array.isArray(rr.FN)) {
            if (rr.skip || rr.excludeBegin || rr.returnBegin) throw zr("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), LL;
            if ("object" !== typeof rr.beginScope || null === rr.beginScope) throw zr("beginScope must be object"), LL;
            tL(rr, rr.FN, {
              key: "beginScope"
            }), rr.FN = vr(rr.FN, {
              joinWith: ""
            })
          }
        }(rr),
        function(rr) {
          if (Array.isArray(rr.end)) {
            if (rr.skip || rr.excludeEnd || rr.returnEnd) throw zr("skip, excludeEnd, returnEnd not compatible with endScope: {}"), LL;
            if ("object" !== typeof rr.endScope || null === rr.endScope) throw zr("endScope must be object"), LL;
            tL(rr, rr.end, {
              key: "endScope"
            }), rr.end = vr(rr.end, {
              joinWith: ""
            })
          }
        }(rr)
    }

    function sL(rr) {
      function Lr(Lr, tr) {
        return new RegExp(Rr(Lr), "m" + (rr.case_insensitive ? "i" : "") + (rr.unicodeRegex ? "u" : "") + (tr ? "g" : ""))
      }
      class tr {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(rr, Lr) {
          Lr.position = this.position++, this.matchIndexes[this.matchAt] = Lr, this.regexes.push([Lr, rr]), this.matchAt += er(rr) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const rr = this.regexes.map((rr => rr[1]));
          this.matcherRe = Lr(vr(rr, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(rr) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Lr = this.matcherRe.exec(rr);
          if (!Lr) return null;
          const tr = Lr.findIndex(((rr, Lr) => Lr > 0 && void 0 !== rr)),
            pr = this.matchIndexes[tr];
          return Lr.splice(0, tr), Object.assign(Lr, pr)
        }
      }
      class pr {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(rr) {
          if (this.multiRegexes[rr]) return this.multiRegexes[rr];
          const Lr = new tr;
          return this.rules.slice(rr).forEach((rr => {
            let [tr, pr] = rr;
            return Lr.addRule(tr, pr)
          })), Lr.compile(), this.multiRegexes[rr] = Lr, Lr
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(rr, Lr) {
          this.rules.push([rr, Lr]), "FN" === Lr.type && this.count++
        }
        exec(rr) {
          const Lr = this.getMatcher(this.regexIndex);
          Lr.lastIndex = this.lastIndex;
          let tr = Lr.exec(rr);
          if (this.resumingScanAtSamePosition())
            if (tr && tr.index === this.lastIndex);
            else {
              const Lr = this.getMatcher(0);
              Lr.lastIndex = this.lastIndex + 1, tr = Lr.exec(rr)
            } return tr && (this.regexIndex += tr.position + 1, this.regexIndex === this.count && this.considerAll()), tr
        }
      }
      if (rr.compilerExtensions || (rr.compilerExtensions = []), rr.contains && rr.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return rr.classNameAliases = sr(rr.classNameAliases || {}),
        function tr(Kr, Cr) {
          const br = Kr;
          if (Kr.isCompiled) return br;
          [Ar, Xr, pL, hr].forEach((rr => rr(Kr, Cr))), rr.compilerExtensions.forEach((rr => rr(Kr, Cr))), Kr.__beforeBegin = null, [dr, Ir, Mr].forEach((rr => rr(Kr, Cr))), Kr.isCompiled = !0;
          let kr = null;
          return "object" === typeof Kr.keywords && Kr.keywords.$pattern && (Kr.keywords = Object.assign({}, Kr.keywords), kr = Kr.keywords.$pattern, delete Kr.keywords.$pattern), kr = kr || /\w+/, Kr.keywords && (Kr.keywords = Gr(Kr.keywords, rr.case_insensitive)), br.keywordPatternRe = Lr(kr, !0), Cr && (Kr.FN || (Kr.FN = /\B|\b/), br.beginRe = Lr(br.FN), Kr.end || Kr.endsWithParent || (Kr.end = /\B|\b/), Kr.end && (br.endRe = Lr(br.end)), br.terminatorEnd = Rr(br.end) || "", Kr.endsWithParent && Cr.terminatorEnd && (br.terminatorEnd += (Kr.end ? "|" : "") + Cr.terminatorEnd)), Kr.illegal && (br.illegalRe = Lr(Kr.illegal)), Kr.contains || (Kr.contains = []), Kr.contains = [].concat(...Kr.contains.map((function(rr) {
            return function(rr) {
              rr.variants && !rr.cachedVariants && (rr.cachedVariants = rr.variants.map((function(Lr) {
                return sr(rr, {
                  variants: null
                }, Lr)
              })));
              if (rr.cachedVariants) return rr.cachedVariants;
              if (KL(rr)) return sr(rr, {
                starts: rr.starts ? sr(rr.starts) : null
              });
              if (Object.isFrozen(rr)) return sr(rr);
              return rr
            }("self" === rr ? Kr : rr)
          }))), Kr.contains.forEach((function(rr) {
            tr(rr, br)
          })), Kr.starts && tr(Kr.starts, Cr), br.matcher = function(rr) {
            const Lr = new pr;
            return rr.contains.forEach((rr => Lr.addRule(rr.FN, {
              rule: rr,
              type: "FN"
            }))), rr.terminatorEnd && Lr.addRule(rr.terminatorEnd, {
              type: "end"
            }), rr.illegal && Lr.addRule(rr.illegal, {
              type: "illegal"
            }), Lr
          }(br), br
        }(rr)
    }

    function KL(rr) {
      return !!rr && (rr.endsWithParent || KL(rr.starts))
    }
    class CL extends Error {
      constructor(rr, Lr) {
        super(rr), this.name = "HTMLInjectionError", this.html = Lr
      }
    }
    const bL = pr,
      kL = sr,
      SL = Symbol("nomatch"),
      RL = function(rr) {
        const pr = Object.create(null),
          sr = Object.create(null),
          Kr = [];
        let Cr = !0;
        const br = "Could not find the language '{}', did you forget to load/include a language module?",
          kr = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Rr = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Sr
        };

        function er(rr) {
          return Rr.noHighlightRe.test(rr)
        }

        function Zr(rr, Lr, tr) {
          let pr = "",
            sr = "";
          "object" === typeof Lr ? (pr = rr, tr = Lr.ignoreIllegals, sr = Lr.language) : (rL("10.7.0", "highlight(lang, code, ...args) has been deprecated."), rL("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sr = rr, pr = Lr), void 0 === tr && (tr = !0);
          const Kr = {
            code: pr,
            language: sr
          };
          ur("before:highlight", Kr);
          const Cr = Kr.result ? Kr.result : vr(Kr.language, Kr.code, tr);
          return Cr.code = Kr.code, ur("after:highlight", Cr), Cr
        }

        function vr(rr, Lr, sr, Kr) {
          const kr = Object.create(null);

          function Sr() {
            if (!ur.keywords) return void Er.addText(Yr);
            let rr = 0;
            ur.keywordPatternRe.lastIndex = 0;
            let Lr = ur.keywordPatternRe.exec(Yr),
              tr = "";
            for (; Lr;) {
              tr += Yr.substring(rr, Lr.index);
              const sr = gr.case_insensitive ? Lr[0].toLowerCase() : Lr[0],
                Kr = (pr = sr, ur.keywords[pr]);
              if (Kr) {
                const [rr, pr] = Kr;
                if (Er.addText(tr), tr = "", kr[sr] = (kr[sr] || 0) + 1, kr[sr] <= 7 && (Fr += pr), rr.startsWith("_")) tr += Lr[0];
                else {
                  const tr = gr.classNameAliases[rr] || rr;
                  yr(Lr[0], tr)
                }
              } else tr += Lr[0];
              rr = ur.keywordPatternRe.lastIndex, Lr = ur.keywordPatternRe.exec(Yr)
            }
            var pr;
            tr += Yr.substring(rr), Er.addText(tr)
          }

          function Nr() {
            null != ur.subLanguage ? function() {
              if ("" === Yr) return;
              let rr = null;
              if ("string" === typeof ur.subLanguage) {
                if (!pr[ur.subLanguage]) return void Er.addText(Yr);
                rr = vr(ur.subLanguage, Yr, !0, Hr[ur.subLanguage]), Hr[ur.subLanguage] = rr._top
              } else rr = wr(Yr, ur.subLanguage.length ? ur.subLanguage : null);
              ur.relevance > 0 && (Fr += rr.relevance), Er.__addSublanguage(rr._emitter, rr.language)
            }() : Sr(), Yr = ""
          }

          function yr(rr, Lr) {
            "" !== rr && (Er.startScope(Lr), Er.addText(rr), Er.endScope())
          }

          function qr(rr, Lr) {
            let tr = 1;
            const pr = Lr.length - 1;
            for (; tr <= pr;) {
              if (!rr._emit[tr]) {
                tr++;
                continue
              }
              const pr = gr.classNameAliases[rr[tr]] || rr[tr],
                sr = Lr[tr];
              pr ? yr(sr, pr) : (Yr = sr, Sr(), Yr = ""), tr++
            }
          }

          function Br(rr, Lr) {
            return rr.scope && "string" === typeof rr.scope && Er.openNode(gr.classNameAliases[rr.scope] || rr.scope), rr.beginScope && (rr.beginScope._wrap ? (yr(Yr, gr.classNameAliases[rr.beginScope._wrap] || rr.beginScope._wrap), Yr = "") : rr.beginScope._multi && (qr(rr.beginScope, Lr), Yr = "")), ur = Object.create(rr, {
              parent: {
                value: ur
              }
            }), ur
          }

          function ar(rr, Lr, pr) {
            let sr = function(rr, Lr) {
              const tr = rr && rr.exec(Lr);
              return tr && 0 === tr.index
            }(rr.endRe, pr);
            if (sr) {
              if (rr["on:end"]) {
                const pr = new tr(rr);
                rr["on:end"](Lr, pr), pr.isMatchIgnored && (sr = !1)
              }
              if (sr) {
                for (; rr.endsParent && rr.parent;) rr = rr.parent;
                return rr
              }
            }
            if (rr.endsWithParent) return ar(rr.parent, Lr, pr)
          }

          function er(rr) {
            return 0 === ur.matcher.regexIndex ? (Yr += rr[0], 1) : (Dr = !0, 0)
          }

          function Zr(rr) {
            const tr = rr[0],
              pr = Lr.substring(rr.index),
              sr = ar(ur, rr, pr);
            if (!sr) return SL;
            const Kr = ur;
            ur.endScope && ur.endScope._wrap ? (Nr(), yr(tr, ur.endScope._wrap)) : ur.endScope && ur.endScope._multi ? (Nr(), qr(ur.endScope, rr)) : Kr.skip ? Yr += tr : (Kr.returnEnd || Kr.excludeEnd || (Yr += tr), Nr(), Kr.excludeEnd && (Yr = tr));
            do {
              ur.scope && Er.closeNode(), ur.skip || ur.subLanguage || (Fr += ur.relevance), ur = ur.parent
            } while (ur !== sr.parent);
            return sr.starts && Br(sr.starts, rr), Kr.returnEnd ? 0 : tr.length
          }
          let xr = {};

          function jr(pr, Kr) {
            const br = Kr && Kr[0];
            if (Yr += pr, null == br) return Nr(), 0;
            if ("FN" === xr.type && "end" === Kr.type && xr.index === Kr.index && "" === br) {
              if (Yr += Lr.slice(Kr.index, Kr.index + 1), !Cr) {
                const Lr = new Error(`0 width match regex (${rr})`);
                throw Lr.languageName = rr, Lr.badRule = xr.rule, Lr
              }
              return 1
            }
            if (xr = Kr, "FN" === Kr.type) return function(rr) {
              const Lr = rr[0],
                pr = rr.rule,
                sr = new tr(pr),
                Kr = [pr.__beforeBegin, pr["on:begin"]];
              for (const tr of Kr)
                if (tr && (tr(rr, sr), sr.isMatchIgnored)) return er(Lr);
              return pr.skip ? Yr += Lr : (pr.excludeBegin && (Yr += Lr), Nr(), pr.returnBegin || pr.excludeBegin || (Yr = Lr)), Br(pr, rr), pr.returnBegin ? 0 : Lr.length
            }(Kr);
            if ("illegal" === Kr.type && !sr) {
              const rr = new Error('Illegal lexeme "' + br + '" for mode "' + (ur.scope || "<unnamed>") + '"');
              throw rr.mode = ur, rr
            }
            if ("end" === Kr.type) {
              const rr = Zr(Kr);
              if (rr !== SL) return rr
            }
            if ("illegal" === Kr.type && "" === br) return Yr += "\n", 1;
            if (nr > 1e5 && nr > 3 * Kr.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Yr += br, br.length
          }
          const gr = cr(rr);
          if (!gr) throw zr(br.replace("{}", rr)), new Error('Unknown language: "' + rr + '"');
          const lr = sL(gr);
          let fr = "",
            ur = Kr || lr;
          const Hr = {},
            Er = new Rr.__emitter(Rr);
          ! function() {
            const rr = [];
            for (let Lr = ur; Lr !== gr; Lr = Lr.parent) Lr.scope && rr.unshift(Lr.scope);
            rr.forEach((rr => Er.openNode(rr)))
          }();
          let Yr = "",
            Fr = 0,
            ir = 0,
            nr = 0,
            Dr = !1;
          try {
            if (gr.__emitTokens) gr.__emitTokens(Lr, Er);
            else {
              for (ur.matcher.considerAll();;) {
                nr++, Dr ? Dr = !1 : ur.matcher.considerAll(), ur.matcher.lastIndex = ir;
                const rr = ur.matcher.exec(Lr);
                if (!rr) break;
                const tr = jr(Lr.substring(ir, rr.index), rr);
                ir = rr.index + tr
              }
              jr(Lr.substring(ir))
            }
            return Er.finalize(), fr = Er.toHTML(), {
              language: rr,
              value: fr,
              relevance: Fr,
              illegal: !1,
              _emitter: Er,
              _top: ur
            }
          } catch (Tr) {
            if (Tr.message && Tr.message.includes("Illegal")) return {
              language: rr,
              value: bL(Lr),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Tr.message,
                index: ir,
                context: Lr.slice(ir - 100, ir + 100),
                mode: Tr.mode,
                resultSoFar: fr
              },
              _emitter: Er
            };
            if (Cr) return {
              language: rr,
              value: bL(Lr),
              illegal: !1,
              relevance: 0,
              errorRaised: Tr,
              _emitter: Er,
              _top: ur
            };
            throw Tr
          }
        }

        function wr(rr, Lr) {
          Lr = Lr || Rr.languages || Object.keys(pr);
          const tr = function(rr) {
              const Lr = {
                value: bL(rr),
                illegal: !1,
                relevance: 0,
                _top: kr,
                _emitter: new Rr.__emitter(Rr)
              };
              return Lr._emitter.addText(rr), Lr
            }(rr),
            sr = Lr.filter(cr).filter(fr).map((Lr => vr(Lr, rr, !1)));
          sr.unshift(tr);
          const Kr = sr.sort(((rr, Lr) => {
              if (rr.relevance !== Lr.relevance) return Lr.relevance - rr.relevance;
              if (rr.language && Lr.language) {
                if (cr(rr.language).supersetOf === Lr.language) return 1;
                if (cr(Lr.language).supersetOf === rr.language) return -1
              }
              return 0
            })),
            [Cr, br] = Kr,
            Sr = Cr;
          return Sr.secondBest = br, Sr
        }

        function xr(rr) {
          let Lr = null;
          const tr = function(rr) {
            let Lr = rr.className + " ";
            Lr += rr.parentNode ? rr.parentNode.className : "";
            const tr = Rr.languageDetectRe.exec(Lr);
            if (tr) {
              const Lr = cr(tr[1]);
              return Lr || (Ur(br.replace("{}", tr[1])), Ur("Falling back to no-highlight mode for this block.", rr)), Lr ? tr[1] : "no-highlight"
            }
            return Lr.split(/\s+/).find((rr => er(rr) || cr(rr)))
          }(rr);
          if (er(tr)) return;
          if (ur("before:highlightElement", {
              el: rr,
              language: tr
            }), rr.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", rr);
          if (rr.children.length > 0 && (Rr.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(rr)), Rr.throwUnescapedHTML)) {
            throw new CL("One of your code blocks includes unescaped HTML.", rr.innerHTML)
          }
          Lr = rr;
          const pr = Lr.textContent,
            Kr = tr ? Zr(pr, {
              language: tr,
              ignoreIllegals: !0
            }) : wr(pr);
          rr.innerHTML = Kr.value, rr.dataset.highlighted = "yes",
            function(rr, Lr, tr) {
              const pr = Lr && sr[Lr] || tr;
              rr.classList.add("hljs"), rr.classList.add(`language-${pr}`)
            }(rr, tr, Kr.language), rr.result = {
              language: Kr.language,
              re: Kr.relevance,
              relevance: Kr.relevance
            }, Kr.secondBest && (rr.secondBest = {
              language: Kr.secondBest.language,
              relevance: Kr.secondBest.relevance
            }), ur("after:highlightElement", {
              el: rr,
              result: Kr,
              text: pr
            })
        }
        let jr = !1;

        function gr() {
          if ("loading" === document.readyState) return jr || window.addEventListener("DOMContentLoaded", (function() {
            gr()
          }), !1), void(jr = !0);
          document.querySelectorAll(Rr.cssSelector).forEach(xr)
        }

        function cr(rr) {
          return rr = (rr || "").toLowerCase(), pr[rr] || pr[sr[rr]]
        }

        function lr(rr, Lr) {
          let {
            languageName: tr
          } = Lr;
          "string" === typeof rr && (rr = [rr]), rr.forEach((rr => {
            sr[rr.toLowerCase()] = tr
          }))
        }

        function fr(rr) {
          const Lr = cr(rr);
          return Lr && !Lr.disableAutodetect
        }

        function ur(rr, Lr) {
          const tr = rr;
          Kr.forEach((function(rr) {
            rr[tr] && rr[tr](Lr)
          }))
        }
        Object.assign(rr, {
          highlight: Zr,
          highlightAuto: wr,
          highlightAll: gr,
          highlightElement: xr,
          highlightBlock: function(rr) {
            return rL("10.7.0", "highlightBlock will be removed entirely in v12.0"), rL("10.7.0", "Please use highlightElement now."), xr(rr)
          },
          configure: function(rr) {
            Rr = kL(Rr, rr)
          },
          initHighlighting: () => {
            gr(), rL("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            gr(), rL("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Lr, tr) {
            let sr = null;
            try {
              sr = tr(rr)
            } catch (Kr) {
              if (zr("Language definition for '{}' could not be registered.".replace("{}", Lr)), !Cr) throw Kr;
              zr(Kr), sr = kr
            }
            sr.name || (sr.name = Lr), pr[Lr] = sr, sr.rawDefinition = tr.bind(null, rr), sr.aliases && lr(sr.aliases, {
              languageName: Lr
            })
          },
          unregisterLanguage: function(rr) {
            delete pr[rr];
            for (const Lr of Object.keys(sr)) sr[Lr] === rr && delete sr[Lr]
          },
          listLanguages: function() {
            return Object.keys(pr)
          },
          getLanguage: cr,
          registerAliases: lr,
          autoDetection: fr,
          inherit: kL,
          addPlugin: function(rr) {
            ! function(rr) {
              rr["before:highlightBlock"] && !rr["before:highlightElement"] && (rr["before:highlightElement"] = Lr => {
                rr["before:highlightBlock"](Object.assign({
                  block: Lr.el
                }, Lr))
              }), rr["after:highlightBlock"] && !rr["after:highlightElement"] && (rr["after:highlightElement"] = Lr => {
                rr["after:highlightBlock"](Object.assign({
                  block: Lr.el
                }, Lr))
              })
            }(rr), Kr.push(rr)
          },
          removePlugin: function(rr) {
            const Lr = Kr.indexOf(rr); - 1 !== Lr && Kr.splice(Lr, 1)
          }
        }), rr.debugMode = function() {
          Cr = !1
        }, rr.safeMode = function() {
          Cr = !0
        }, rr.versionString = "11.11.1", rr.regex = {
          concat: Br,
          lookahead: Nr,
          either: ar,
          optional: qr,
          anyNumberOfTimes: yr
        };
        for (const tr in or) "object" === typeof or[tr] && Lr(or[tr]);
        return Object.assign(rr, or), rr
      },
      NL = RL({});
    NL.newInstance = () => RL({}), rr.exports = NL, NL.HighlightJS = NL, NL.default = NL
  },
  5995: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    const pr = tr(6002)
  },
  6006: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr
    });
    const pr = "[A-Za-z$_][0-9A-Za-z$_]*",
      sr = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Kr = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Cr = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      br = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kr = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sr = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Rr = [].concat(kr, Cr, br);

    function Nr(rr) {
      const Lr = rr.regex,
        tr = pr,
        Nr = "<>",
        yr = "</>",
        qr = {
          FN: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (rr, Lr) => {
            const tr = rr[0].length + rr.index,
              pr = rr.input[tr];
            if ("<" === pr || "," === pr) return void Lr.ignoreMatch();
            let sr;
            ">" === pr && (((rr, Lr) => {
              let {
                after: tr
              } = Lr;
              const pr = "</" + rr[0].slice(1);
              return -1 !== rr.input.indexOf(pr, tr)
            })(rr, {
              after: tr
            }) || Lr.ignoreMatch());
            const Kr = rr.input.substring(tr);
            ((sr = Kr.match(/^\s*=/)) || (sr = Kr.match(/^\s+extends\s+/)) && 0 === sr.index) && Lr.ignoreMatch()
          }
        },
        Br = {
          $pattern: pr,
          keyword: sr,
          literal: Kr,
          built_in: Rr,
          "variable.language": Sr
        },
        ar = "[0-9](_?[0-9])*",
        er = `\\.(${ar})`,
        Zr = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vr = {
          className: "number",
          variants: [{
            FN: `(\\b(${Zr})((${er})|\\.)?|(${er}))[eE][+-]?(${ar})\\b`
          }, {
            FN: `\\b(${Zr})\\b((${er})\\b|\\.)?|(${er})\\b`
          }, {
            FN: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            FN: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            FN: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            FN: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            FN: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wr = {
          className: "subst",
          FN: "\\$\\{",
          end: "\\}",
          keywords: Br,
          contains: []
        },
        xr = {
          FN: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "xml"
          }
        },
        jr = {
          FN: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "css"
          }
        },
        gr = {
          FN: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "graphql"
          }
        },
        cr = {
          className: "string",
          FN: "`",
          end: "`",
          contains: [rr.BACKSLASH_ESCAPE, wr]
        },
        lr = {
          className: "comment",
          variants: [rr.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              FN: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                FN: "@[A-Za-z]+"
              }, {
                className: "type",
                FN: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                FN: tr + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                FN: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), rr.C_BLOCK_COMMENT_MODE, rr.C_LINE_COMMENT_MODE]
        },
        fr = [rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, xr, jr, gr, cr, {
          match: /\$\d+/
        }, vr];
      wr.contains = fr.concat({
        FN: /\{/,
        end: /\}/,
        keywords: Br,
        contains: ["self"].concat(fr)
      });
      const ur = [].concat(lr, wr.contains),
        Hr = ur.concat([{
          FN: /(\s*)\(/,
          end: /\)/,
          keywords: Br,
          contains: ["self"].concat(ur)
        }]),
        Er = {
          className: "params",
          FN: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Br,
          contains: Hr
        },
        Yr = {
          variants: [{
            match: [/class/, /\s+/, tr, /\s+/, /extends/, /\s+/, Lr.concat(tr, "(", Lr.concat(/\./, tr), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, tr],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Fr = {
          relevance: 0,
          match: Lr.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Cr, ...br]
          }
        },
        ir = {
          variants: [{
            match: [/function/, /\s+/, tr, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Er],
          illegal: /%/
        };
      const nr = {
        match: Lr.concat(/\b/, (Dr = [...kr, "super", "import"].map((rr => `${rr}\\s*\\(`)), Lr.concat("(?!", Dr.join("|"), ")")), tr, Lr.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Dr;
      const Tr = {
          FN: Lr.concat(/\./, Lr.lookahead(Lr.concat(tr, /(?![0-9A-Za-z$_(])/))),
          end: tr,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Jr = {
          match: [/get|set/, /\s+/, tr, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            FN: /\(\)/
          }, Er]
        },
        Wr = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + rr.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Pr = {
          match: [/const|var|let/, /\s+/, tr, /\s*/, /=\s*/, /(async\s*)?/, Lr.lookahead(Wr)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Er]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Br,
        exports: {
          PARAMS_CONTAINS: Hr,
          CLASS_REFERENCE: Fr
        },
        illegal: /#(?![$_A-z])/,
        contains: [rr.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          FN: /^\s*['"]use (strict|asm)['"]/
        }, rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, xr, jr, gr, cr, lr, {
          match: /\$\d+/
        }, vr, Fr, {
          scope: "attr",
          match: tr + Lr.lookahead(":"),
          relevance: 0
        }, Pr, {
          FN: "(" + rr.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [lr, rr.REGEXP_MODE, {
            className: "function",
            FN: Wr,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                FN: rr.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                FN: /\(\s*\)/,
                skip: !0
              }, {
                FN: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Br,
                contains: Hr
              }]
            }]
          }, {
            FN: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              FN: Nr,
              end: yr
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              FN: qr.FN,
              "on:begin": qr.isTrulyOpeningTag,
              end: qr.end
            }],
            subLanguage: "xml",
            contains: [{
              FN: qr.FN,
              end: qr.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ir, {
          beginKeywords: "while if switch catch for"
        }, {
          FN: "\\b(?!function)" + rr.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Er, rr.inherit(rr.TITLE_MODE, {
            FN: tr,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Tr, {
          match: "\\$" + tr,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Er]
        }, nr, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Yr, Jr, {
          match: /\$[(.]/
        }]
      }
    }
  },
  6010: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr
    });
    const pr = "[A-Za-z$_][0-9A-Za-z$_]*",
      sr = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Kr = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Cr = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      br = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kr = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sr = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Rr = [].concat(kr, Cr, br);

    function Nr(rr) {
      const Lr = rr.regex,
        tr = pr,
        Nr = "<>",
        yr = "</>",
        qr = {
          FN: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (rr, Lr) => {
            const tr = rr[0].length + rr.index,
              pr = rr.input[tr];
            if ("<" === pr || "," === pr) return void Lr.ignoreMatch();
            let sr;
            ">" === pr && (((rr, Lr) => {
              let {
                after: tr
              } = Lr;
              const pr = "</" + rr[0].slice(1);
              return -1 !== rr.input.indexOf(pr, tr)
            })(rr, {
              after: tr
            }) || Lr.ignoreMatch());
            const Kr = rr.input.substring(tr);
            ((sr = Kr.match(/^\s*=/)) || (sr = Kr.match(/^\s+extends\s+/)) && 0 === sr.index) && Lr.ignoreMatch()
          }
        },
        Br = {
          $pattern: pr,
          keyword: sr,
          literal: Kr,
          built_in: Rr,
          "variable.language": Sr
        },
        ar = "[0-9](_?[0-9])*",
        er = `\\.(${ar})`,
        Zr = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vr = {
          className: "number",
          variants: [{
            FN: `(\\b(${Zr})((${er})|\\.)?|(${er}))[eE][+-]?(${ar})\\b`
          }, {
            FN: `\\b(${Zr})\\b((${er})\\b|\\.)?|(${er})\\b`
          }, {
            FN: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            FN: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            FN: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            FN: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            FN: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wr = {
          className: "subst",
          FN: "\\$\\{",
          end: "\\}",
          keywords: Br,
          contains: []
        },
        xr = {
          FN: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "xml"
          }
        },
        jr = {
          FN: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "css"
          }
        },
        gr = {
          FN: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [rr.BACKSLASH_ESCAPE, wr],
            subLanguage: "graphql"
          }
        },
        cr = {
          className: "string",
          FN: "`",
          end: "`",
          contains: [rr.BACKSLASH_ESCAPE, wr]
        },
        lr = {
          className: "comment",
          variants: [rr.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              FN: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                FN: "@[A-Za-z]+"
              }, {
                className: "type",
                FN: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                FN: tr + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                FN: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), rr.C_BLOCK_COMMENT_MODE, rr.C_LINE_COMMENT_MODE]
        },
        fr = [rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, xr, jr, gr, cr, {
          match: /\$\d+/
        }, vr];
      wr.contains = fr.concat({
        FN: /\{/,
        end: /\}/,
        keywords: Br,
        contains: ["self"].concat(fr)
      });
      const ur = [].concat(lr, wr.contains),
        Hr = ur.concat([{
          FN: /(\s*)\(/,
          end: /\)/,
          keywords: Br,
          contains: ["self"].concat(ur)
        }]),
        Er = {
          className: "params",
          FN: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Br,
          contains: Hr
        },
        Yr = {
          variants: [{
            match: [/class/, /\s+/, tr, /\s+/, /extends/, /\s+/, Lr.concat(tr, "(", Lr.concat(/\./, tr), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, tr],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Fr = {
          relevance: 0,
          match: Lr.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Cr, ...br]
          }
        },
        ir = {
          variants: [{
            match: [/function/, /\s+/, tr, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Er],
          illegal: /%/
        };
      const nr = {
        match: Lr.concat(/\b/, (Dr = [...kr, "super", "import"].map((rr => `${rr}\\s*\\(`)), Lr.concat("(?!", Dr.join("|"), ")")), tr, Lr.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Dr;
      const Tr = {
          FN: Lr.concat(/\./, Lr.lookahead(Lr.concat(tr, /(?![0-9A-Za-z$_(])/))),
          end: tr,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Jr = {
          match: [/get|set/, /\s+/, tr, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            FN: /\(\)/
          }, Er]
        },
        Wr = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + rr.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Pr = {
          match: [/const|var|let/, /\s+/, tr, /\s*/, /=\s*/, /(async\s*)?/, Lr.lookahead(Wr)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Er]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Br,
        exports: {
          PARAMS_CONTAINS: Hr,
          CLASS_REFERENCE: Fr
        },
        illegal: /#(?![$_A-z])/,
        contains: [rr.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          FN: /^\s*['"]use (strict|asm)['"]/
        }, rr.APOS_STRING_MODE, rr.QUOTE_STRING_MODE, xr, jr, gr, cr, lr, {
          match: /\$\d+/
        }, vr, Fr, {
          scope: "attr",
          match: tr + Lr.lookahead(":"),
          relevance: 0
        }, Pr, {
          FN: "(" + rr.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [lr, rr.REGEXP_MODE, {
            className: "function",
            FN: Wr,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                FN: rr.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                FN: /\(\s*\)/,
                skip: !0
              }, {
                FN: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Br,
                contains: Hr
              }]
            }]
          }, {
            FN: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              FN: Nr,
              end: yr
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              FN: qr.FN,
              "on:begin": qr.isTrulyOpeningTag,
              end: qr.end
            }],
            subLanguage: "xml",
            contains: [{
              FN: qr.FN,
              end: qr.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, ir, {
          beginKeywords: "while if switch catch for"
        }, {
          FN: "\\b(?!function)" + rr.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Er, rr.inherit(rr.TITLE_MODE, {
            FN: tr,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Tr, {
          match: "\\$" + tr,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Er]
        }, nr, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Yr, Jr, {
          match: /\$[(.]/
        }]
      }
    }

    function yr(rr) {
      const Lr = rr.regex,
        tr = Nr(rr),
        Cr = pr,
        br = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        kr = {
          FN: [/namespace/, /\s+/, rr.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        yr = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: br
          },
          contains: [tr.exports.CLASS_REFERENCE]
        },
        qr = {
          $pattern: pr,
          keyword: sr.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Kr,
          built_in: Rr.concat(br),
          "variable.language": Sr
        },
        Br = {
          className: "meta",
          FN: "@" + Cr
        },
        ar = (rr, Lr, tr) => {
          const pr = rr.contains.findIndex((rr => rr.label === Lr));
          if (-1 === pr) throw new Error("can not find mode to replace");
          rr.contains.splice(pr, 1, tr)
        };
      Object.assign(tr.keywords, qr), tr.exports.PARAMS_CONTAINS.push(Br);
      const er = tr.contains.find((rr => "attr" === rr.scope)),
        Zr = Object.assign({}, er, {
          match: Lr.concat(Cr, Lr.lookahead(/\s*\?:/))
        });
      tr.exports.PARAMS_CONTAINS.push([tr.exports.CLASS_REFERENCE, er, Zr]), tr.contains = tr.contains.concat([Br, kr, yr, Zr]), ar(tr, "shebang", rr.SHEBANG()), ar(tr, "use_strict", {
        className: "meta",
        relevance: 10,
        FN: /^\s*['"]use strict['"]/
      });
      return tr.contains.find((rr => "func.def" === rr.label)).relevance = 0, Object.assign(tr, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), tr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);