export const id = 167;
export const ids = [167];
export const modules = {
    9572: (ee, Pe, Ne) => {
      Ne.d(Pe, {
        e: () => ne,
        g: () => se,
        h: () => Re,
        l: () => ze,
        o: () => oe,
        s: () => He,
        t: () => xe,
        u: () => le,
        x: () => he,
        y: () => Je
      });
      var Me = Ne(9540),
        qe = Ne(9574);
      const ye = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        Ye = new Set(["giveItem", "applyEffect"]);

      function te(ee) {
        return ee.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function le(ee, Pe) {
        const Ne = [];
        let Me = 0,
          qe = null,
          ye = Pe;
        for (let Ye = Pe; Ye < ee.length; Ye++) {
          const Pe = ee[Ye];
          if (null !== qe) "\\" === Pe ? Ye++ : Pe === qe && (qe = null);
          else if ('"' === Pe || "'" === Pe || "`" === Pe) qe = Pe;
          else if ("([{".includes(Pe)) Me++;
          else if (")]}".includes(Pe)) {
            if (0 === Me) return Ne.push(ee.slice(ye, Ye).trim()), Ne;
            Me--
          } else "," === Pe && 0 === Me && (Ne.push(ee.slice(ye, Ye).trim()), ye = Ye + 1)
        }
        return null
      }

      function se(ee, Pe) {
        var Ne, Me, qe, ye;
        const Ye = null !== (Ne = null !== (Me = null === (qe = /^\[\s*(.*?)\s*\]$/.exec(null !== ee && void 0 !== ee ? ee : "")) || void 0 === qe ? void 0 : qe[1]) && void 0 !== Me ? Me : ee) && void 0 !== Ne ? Ne : "",
          te = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Ye);
        return null !== te ? te[2] : null !== (ye = Pe.get(Ye)) && void 0 !== ye ? ye : null
      }

      function Qe(ee) {
        const Pe = /\bapi\.\w+\s*\(/.exec(ee);
        return null === Pe ? null : le(ee, Pe.index + Pe[0].length)
      }

      function xe(ee, Pe, Ne, Me) {
        var qe, ye;
        const Ye = null === (qe = Qe(Pe)) || void 0 === qe ? void 0 : qe[0];
        if (void 0 === ee || void 0 === Ye) return !1;
        if (ee.replace(/\s+/g, "") === Ye.replace(/\s+/g, "")) return !0;
        const te = null === (ye = Me.callbacks.find((ee => {
            let {
              name: Pe
            } = ee;
            return Pe === Ne
          }))) || void 0 === ye ? void 0 : ye.params,
          le = (null !== te && void 0 !== te ? te : []).filter((ee => null !== ee && /player|id$|^p$/i.test(ee)));
        return void 0 !== te && 1 === le.length
      }

      function Re(ee, Pe, Ne) {
        let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ee || null === Pe || null === Ne || void 0 === Ne || ee.length > Me.r || /\breplace\b/i.test(Pe)) return null;
        const Re = new Set(Ne.callbacks.map((ee => {
            let {
              name: Pe
            } = ee;
            return Pe
          }))),
          Le = [...Pe.matchAll(qe.d)].map((ee => {
            let [Pe] = ee;
            return Pe
          })).filter((ee => Re.has(ee)));
        if (1 !== new Set(Le).size) return null;
        const me = Le[0],
          he = ge(Ne.constants);
        for (const Me of ee.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var ue;
          const Pe = Me[1],
            Re = le(ee, Me.index + Me[0].length);
          if (null === Re) continue;
          const Le = Object.hasOwn(ye, Pe) ? ye[Pe] : void 0;
          if (void 0 !== Le) {
            var He;
            const ee = se(Re[Le], he),
              Me = null === ee ? void 0 : (null !== (He = Ne.messages) && void 0 !== He ? He : []).find((Ne => {
                var Me;
                const ye = void 0 === Ne.line || null === (Me = /\bapi\.(\w+)/.exec(Ne.line)) || void 0 === Me ? void 0 : Me[1];
                return (0, qe.f)(Ne.where) === me && !Ne.text.includes("\u2026") && te(Ne.text) === te(ee) && (void 0 === ye || ye === Pe)
              }));
            var Xe;
            if (void 0 !== Me) return {
              where: Me.where,
              line: null !== (Xe = Me.line) && void 0 !== Xe ? Xe : null,
              text: Me.text
            };
            continue
          }
          if (!Ye.has(Pe)) continue;
          const Fe = Re.flatMap((ee => {
              const Pe = se(ee, he);
              return null === Pe ? [] : [Pe]
            })),
            Se = 0 === Fe.length ? void 0 : (null !== (ue = Ne.calls) && void 0 !== ue ? ue : []).find((ee => ee.name === Pe && (0, qe.f)(ee.where) === me && ee.strings.join("\n") === Fe.join("\n") && (void 0 === ee.line || xe(Re[0], ee.line, me, Ne)) && (Qe || void 0 === ee.line || Ve(Re, ee.line, he, !0))));
          var de;
          if (void 0 !== Se) return {
            where: Se.where,
            line: null !== (de = Se.line) && void 0 !== de ? de : null,
            text: Se.strings.join(", ")
          }
        }
        return null
      }
      const Le = /^\s*api\.\w+\s*\(/,
        me = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function he(ee, Pe, Ne) {
        if (null === ee || ee.length > Me.r) return null;
        const qe = ee.split("\n"),
          ye = [],
          Ye = [];
        let te = "";
        for (const Me of qe) {
          const ee = ue(Me) && !Xe(te) ? Re(Me, Pe, Ne) : null;
          null !== ee && de(Me, ee, Ne) ? ye.push({
            line: Me.trim(),
            done: ee
          }) : Ye.push(Me), "" === Me.trim() || /^\s*\/\//.test(Me) || (te = Me)
        }
        const le = Ye.join("\n").trim(),
          se = le.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Qe = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(se);
        return 0 !== ye.length && Qe ? {
          code: le,
          leftOut: ye
        } : null
      }

      function ue(ee) {
        const Pe = Le.exec(ee);
        if (null === Pe) return !1;
        const Ne = He(ee, Pe[0].length);
        return null !== Ne && /^\s*;?\s*(?:\/\/.*)?$/.test(ee.slice(Ne + 1))
      }

      function He(ee, Pe) {
        let Ne = 0,
          Me = null;
        for (let qe = Pe; qe < ee.length; qe++) {
          const Pe = ee[qe];
          if (null !== Me) "\\" === Pe ? qe++ : Pe === Me && (Me = null);
          else if ('"' === Pe || "'" === Pe || "`" === Pe) Me = Pe;
          else if ("([{".includes(Pe)) Ne++;
          else if (")]}".includes(Pe)) {
            if (0 === Ne) return qe;
            Ne--
          }
        }
        return null
      }

      function Xe(ee) {
        const Pe = ee.replace(/\/\/.*$/, "").trim();
        return me.test(Pe) && !/[{;]$/.test(Pe)
      }

      function de(ee, Pe, Ne) {
        var Me, qe;
        if (!Ye.has(null !== (Me = Ue(ee)) && void 0 !== Me ? Me : "") || null === Pe.line) return !0;
        const ye = Qe(ee),
          te = ge(null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.constants) && void 0 !== qe ? qe : []);
        return null !== ye && Ve(ye, Pe.line, te)
      }

      function Ve(ee, Pe, Ne) {
        var Me, qe;
        let ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ye = Qe(Pe);
        if (null === Ye) return !1;
        const te = null !== (Me = Fe[null !== (qe = Ue(Pe)) && void 0 !== qe ? qe : ""]) && void 0 !== Me ? Me : [],
          le = ee => {
            var Pe;
            return null !== (Pe = se(ee, Ne)) && void 0 !== Pe ? Pe : ee.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Qe = 1; Qe < Math.max(ee.length, Ye.length); Qe++) {
          var xe, Re;
          const Pe = null !== (xe = ee[Qe]) && void 0 !== xe ? xe : te[Qe],
            Me = null !== (Re = Ye[Qe]) && void 0 !== Re ? Re : te[Qe];
          if (void 0 === Pe || void 0 === Me) return !1;
          if ((!ye || null === se(Pe, Ne)) && le(Pe) !== le(Me)) return !1
        }
        return !0
      }
      const Fe = {
          giveItem: [void 0, void 0, "1"]
        },
        Se = {
          giveItem: 1,
          applyEffect: 1
        },
        Ze = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        je = /`([^`\n]+)`/g,
        Ke = 1e3;

      function ze(ee, Pe) {
        if (null === Pe || void 0 === Pe || ee.length > Ke || !ee.includes("api.")) return null;
        const Ne = new Set([...ee.matchAll(qe.d)].map((ee => {
          let [Pe] = ee;
          return Pe
        })));
        if (Ne.size > 1 || 0 === Ne.size && !Ze.test(ee)) return null;
        const Me = 1 === Ne.size ? [...Ne][0] : "onPlayerJoin",
          ye = ge(Pe.constants);
        for (const [, Qe] of ee.matchAll(je))
          for (const ee of Qe.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var Ye;
            const Ne = ee[1],
              xe = Object.hasOwn(Se, Ne) ? Se[Ne] : void 0,
              Re = void 0 === xe ? null : le(Qe, ee.index + ee[0].length),
              Le = null === Re || void 0 === xe ? null : se(Re[xe], ye);
            if (null === Le) continue;
            const me = (null !== (Ye = Pe.calls) && void 0 !== Ye ? Ye : []).find((ee => {
              var Pe;
              return ee.name === Ne && (0, qe.f)(ee.where) === Me && (null === (Pe = ee.strings[0]) || void 0 === Pe ? void 0 : Pe.trim().toLowerCase()) === Le.trim().toLowerCase()
            }));
            var te;
            if (void 0 !== me) return {
              where: me.where,
              line: null !== (te = me.line) && void 0 !== te ? te : null,
              text: me.strings[0]
            }
          }
        return null
      }
      const We = 4,
        ke = 2,
        De = 50;

      function Je(ee) {
        var Pe, Ne;
        if (null === ee || void 0 === ee) return null;
        const Me = (null !== (Pe = ee.calls) && void 0 !== Pe ? Pe : []).flatMap((ee => {
            let {
              name: Pe,
              strings: Ne,
              where: Me
            } = ee;
            return "onPlayerJoin" !== (0, qe.f)(Me) || void 0 === Ne[0] ? [] : "giveItem" === Pe ? [Ne[0]] : "applyEffect" === Pe ? [`the ${Ne[0]} effect`] : []
          })),
          ye = (null !== (Ne = ee.messages) && void 0 !== Ne ? Ne : []).filter((ee => {
            let {
              where: Pe
            } = ee;
            return "onPlayerJoin" === (0, qe.f)(Pe)
          })).slice(0, ke).map((ee => {
            let {
              text: Pe
            } = ee;
            return JSON.stringify(Pe.length > De ? `${Pe.slice(0,De-1).trimEnd()}\u2026` : Pe)
          })),
          Ye = [...new Set(Me)].slice(0, We),
          te = [...0 === Ye.length ? [] : [`gives ${ve(Ye)}`], ...0 === ye.length ? [] : [`says ${ve(ye)}`]];
        return 0 === te.length ? null : te.join(", and ")
      }

      function ve(ee) {
        var Pe;
        return ee.length <= 1 ? null !== (Pe = ee[0]) && void 0 !== Pe ? Pe : "" : `${ee.slice(0,-1).join(", ")} and ${ee[ee.length-1]}`
      }
      const pe = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function Ae(ee) {
        return new Set(ee.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ee => "" === ee || pe.has(ee) ? [] : /^(?:minutes?|mins?)$/.test(ee) ? ["min"] : /^(?:seconds?|secs?)$/.test(ee) ? ["sec"] : [ee.length > 3 && ee.endsWith("s") && !ee.endsWith("ss") ? ee.slice(0, -1) : ee])))
      }

      function ne(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Me = Ae(ee),
          qe = Ae(Pe);
        return Me.size >= 2 && Me.size >= Ne * qe.size && [...Me].every((ee => qe.has(ee)))
      }

      function Ue(ee) {
        var Pe, Ne;
        return void 0 === ee ? null : null !== (Pe = null === (Ne = /\bapi\.(\w+)/.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
      }
      const we = .7,
        Ee = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        Te = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function oe(ee, Pe, Ne, Ye, Qe) {
        var xe, Le;
        if (null === ee || null === Pe || null === Qe || void 0 === Qe || ee.length > Me.r) return null;
        const me = (null !== (xe = Qe.messages) && void 0 !== xe ? xe : []).filter((ee => !ee.text.includes("\u2026"))),
          he = ge(Qe.constants),
          ue = [];
        for (const Me of ee.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const Pe = Me[1],
            Ne = Object.hasOwn(ye, Pe) ? ye[Pe] : void 0,
            qe = void 0 === Ne ? null : le(ee, Me.index + Me[0].length),
            Ye = null === qe || void 0 === Ne ? null : se(qe[Ne], he);
          null !== Ye && ue.push({
            name: Pe,
            text: Ye
          })
        }
        if (/\breplace\b/i.test(Pe)) {
          var He, Xe, de;
          const ee = null === (He = /`([^`\n]+)`/.exec(Pe)) || void 0 === He || null === (Xe = He[1]) || void 0 === Xe ? void 0 : Xe.replace(/\s+/g, " ").trim(),
            Ne = void 0 === ee ? void 0 : me.find((Pe => void 0 !== Pe.line && Pe.line.replace(/\s+/g, " ").trim() === ee));
          return void 0 !== Ne && 1 === ue.length && Ue(Ne.line) === ue[0].name && ne(ue[0].text, Ne.text, we) && te(ue[0].text) !== te(Ne.text) ? {
            kind: "sameWords",
            where: Ne.where,
            line: null !== (de = Ne.line) && void 0 !== de ? de : null,
            text: Ne.text
          } : null
        }
        const Ve = new Set(Qe.callbacks.map((ee => {
            let {
              name: Pe
            } = ee;
            return Pe
          }))),
          Fe = new Set([...Pe.matchAll(qe.d)].map((ee => {
            let [Pe] = ee;
            return Pe
          })).filter((ee => Ve.has(ee))));
        if (1 !== Fe.size) return null;
        const Se = [...Fe][0],
          Ze = me.filter((ee => (0, qe.f)(ee.where) === Se));
        for (const {
            name: Me,
            text: qe
          }
          of ue) {
          const ee = Ze.find((ee => Ue(ee.line) === Me && ne(qe, ee.text) && te(qe) !== te(ee.text)));
          var je;
          if (void 0 !== ee) return {
            kind: "sameWords",
            where: ee.where,
            line: null !== (je = ee.line) && void 0 !== je ? je : null,
            text: ee.text
          }
        }
        const Ke = Ze.find((ee => void 0 !== ee.line && /\bapi\.sendMessage\b/.test(ee.line))),
          ze = Ee.test(`${null!==Ne&&void 0!==Ne?Ne:""}\n${Ye}`);
        var We;
        if ("onPlayerJoin" === Se && void 0 !== Ke && ze && ue.some((ee => {
            let {
              name: Pe
            } = ee;
            return "sendMessage" === Pe
          }))) return {
          kind: "secondMessage",
          where: Ke.where,
          line: null !== (We = Ke.line) && void 0 !== We ? We : null,
          text: Ke.text
        };
        const ke = (null !== (Le = Qe.calls) && void 0 !== Le ? Le : []).filter((ee => "giveItem" === ee.name && (0, qe.f)(ee.where) === Se && void 0 !== ee.strings[0]));
        return Te.test(null !== Ne && void 0 !== Ne ? Ne : "") && ee.split("\n").some((ee => /\bapi\.giveItem\s*\(/.test(ee) && null !== Re(ee, Pe, Qe, !0))) && ke.length > 0 ? {
          kind: "gives",
          where: Se,
          items: [...new Set(ke.map((ee => ee.strings[0])))]
        } : null
      }

      function ge(ee) {
        return new Map(ee.flatMap((ee => {
          var Pe;
          let {
            name: Ne,
            value: Me
          } = ee;
          const qe = null === (Pe = /^(["'`])(.*)\1$/.exec(Me)) || void 0 === Pe ? void 0 : Pe[2];
          return void 0 === qe ? [] : [
            [Ne, qe]
          ]
        })))
      }
    },
    9574: (ee, Pe, Ne) => {
      Ne.d(Pe, {
        c: () => qe,
        d: () => Me,
        f: () => ye,
        g: () => Ye,
        h: () => te
      });
      const Me = /\b(?:on[A-Z]\w*|tick)\b/g,
        qe = /tick|loop|update/i;

      function ye(ee) {
        return ee.split(" > ")[0].trim()
      }

      function Ye(ee) {
        return ee.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ee => ee.split(">").map((ee => ee.trim()))))
      }

      function te(ee) {
        var Pe;
        const Ne = ee.trim(),
          Me = null === (Pe = /^\((.*)\)$/.exec(Ne)) || void 0 === Pe ? void 0 : Pe[1];
        if (void 0 === Me) return Ne;
        let qe = 0;
        for (const ye of Me)
          if (qe += "(" === ye ? 1 : ")" === ye ? -1 : 0, qe < 0) return Ne;
        return Me.trim()
      }
    },
    9570: (ee, Pe, Ne) => {
      Ne.d(Pe, {
        c: () => Ke,
        e: () => ze
      });
      var Me = Ne(9540),
        qe = Ne(7932);
      const ye = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        Ye = /(<=|>=|<|>)\s*$/,
        te = /^\s*(<=|>=|<|>)(?![<>=])/,
        le = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        se = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Qe = 50,
        xe = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function Re(ee) {
        return ye.test(ee.split(".").pop())
      }

      function Le(ee, Pe, Ne) {
        let Me = 0,
          qe = Pe;
        for (; qe >= 0 && qe < ee.length; qe += Ne) {
          const Pe = ee[qe],
            ye = 1 === Ne ? ")]}" : "([{";
          if ((1 === Ne ? "([{" : ")]}").includes(Pe)) Me++;
          else if (ye.includes(Pe)) {
            if (0 === Me) break;
            Me--
          } else if (0 === Me) {
            const Me = 1 === Ne ? ee.slice(qe, qe + 2) : ee.slice(qe - 1, qe + 1),
              ye = ">" === Pe && "=" === ee[qe - 1];
            if ("&&" === Me || "||" === Me || "?:,;".includes(Pe) || "=" === Pe && "<=" !== Me && ">=" !== Me || ye) break;
            if ("!" === Pe && -1 === Ne && "=" !== ee[qe + 1]) return null
          }
        }
        const ye = (1 === Ne ? ee.slice(Pe, qe) : ee.slice(qe + 1, Pe + 1)).trim();
        return "" === ye || ye.includes("\u2026") || 0 !== Me ? null : ye
      }
      const me = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        he = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        ue = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        He = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Xe(ee) {
        return ee.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function de(ee) {
        const Pe = Xe(ee);
        return /^(?:cost|price)$/.test(Pe.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(Pe[0]) || /^(?:needed|required)$/.test(Pe.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const Ve = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Fe = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Se = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function Ze(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (Pe.length > Qe) return null;
        if (Me) return {
          hint: `a bigger ${ee} makes \`${Pe}\` true later, so it lasts longer`,
          ...me
        };
        const te = `a bigger ${ee} makes \`${Pe}\` true ${Ne?"more":"less"} often`,
          le = function(ee, Pe, Ne, Me) {
            var qe, ye;
            if (null === Pe || ! function(ee) {
                const Pe = Xe(ee);
                return Pe.includes("void") || Pe.includes("height") || "y" === Pe.at(-1) && Pe.some((ee => Se.test(ee)))
              }(ee) || !Fe.test(Pe)) return null;
            const [Ye, te] = Me ? ["sooner", "later"] : ["later", "sooner"], le = null !== Ne && /^-?\d+(?:\.\d+)?$/.test(Ne.trim()) ? Number(Ne) : null, se = null !== (qe = null === Ne || void 0 === Ne || null === (ye = Ne.trim().split(".")[1]) || void 0 === ye ? void 0 : ye.length) && void 0 !== qe ? qe : 0, Qe = ee => Number(((null !== le && void 0 !== le ? le : 0) + ee).toFixed(se)), xe = null === le ? "" : ` (${Qe(3)} ${Ye} than ${le}, ${Qe(-3)} ${te})`;
            return {
              bigger: `higher = players are caught ${Ye}`,
              smaller: `lower = players are caught ${te}`,
              example: xe
            }
          }(ee, qe, ye, Ne !== Ye);
        var se;
        return null === le ? Ne && null !== qe && He.test(qe) ? {
          hint: te,
          ...ue
        } : {
          hint: te,
          ...null !== (se = de(ee)) && void 0 !== se ? se : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${te}: ${le.bigger}${le.example}`,
          bigger: le.bigger,
          smaller: le.smaller
        }
      }

      function je(ee, Pe) {
        const Ne = (0, Me.f)(ee);
        if (function(ee, Pe) {
            const Ne = new RegExp(`^\\s*${(0,Me.f)(ee)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...Pe.matchAll(/\bsetTimeout\s*\(/g)].some((ee => {
              const Me = function(ee, Pe) {
                let Ne = 0,
                  Me = null,
                  qe = -1;
                for (let ye = Pe; ye < ee.length; ye++) {
                  const Pe = ee[ye];
                  if (null !== Me) "\\" === Pe ? ye++ : Pe === Me && (Me = null);
                  else if ('"' === Pe || "'" === Pe || "`" === Pe) Me = Pe;
                  else if ("([{".includes(Pe)) Ne++;
                  else if (")]}".includes(Pe)) {
                    if (0 === Ne) return -1 === qe ? null : ee.slice(qe + 1, ye);
                    Ne--
                  } else "," === Pe && 0 === Ne && (qe = ye)
                }
                return null
              }(Pe, ee.index + ee[0].length);
              return null !== Me && Ne.test(Me)
            }))
          }(ee, Pe)) return {
          hint: `a bigger ${ee} makes the wait before it runs longer`,
          ...he
        };
        const qe = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Ne}(?![\\w$])(?!\\s*[/-])`);
        return Re(ee) && qe.test(Pe) ? {
          hint: `a bigger ${ee} makes it last longer`,
          ...me
        } : null
      }

      function Ke(ee, Pe) {
        var Ne;
        return null !== (Ne = function(ee, Pe, Ne) {
          const ye = `${(0,Me.f)(ee)}(?![\\w$])`,
            Qe = ee => (0, qe.h)(ee, new RegExp(ye), qe.n).length > 0;
          for (const Me of (0, qe.h)(Pe, new RegExp(ye, "g"), qe.n)) {
            const ye = Pe.slice(0, Me.index),
              me = Pe.slice(Me.index + ee.length),
              he = (0, qe.h)(ye, Ye, (0, qe.m)("<>=!"))[0];
            if (void 0 !== he && le.test(me)) {
              const Me = he[1],
                qe = Le(Pe, ye.length - he[0].length - 1, -1);
              if (null !== qe && !Qe(qe)) {
                const Pe = Me.startsWith(">") && Re(ee) && xe.test(qe);
                return Ze(ee, `${qe} ${Me} ${ee}`, Me.startsWith("<"), Pe, qe, Ne, Ve.test(me))
              }
            }
            const ue = te.exec(me);
            if (null !== ue && se.test(ye)) {
              const qe = ue[1],
                ye = Le(Pe, Me.index + ee.length + ue[0].length, 1);
              if (null !== ye && !Qe(ye)) return Ze(ee, `${ee} ${qe} ${ye}`, qe.startsWith(">"), !1, ye, Ne, Ve.test(me))
            }
          }
          return null
        }(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ne ? Ne : je(ee, Pe)
      }

      function ze(ee, Pe) {
        var Ne, Me;
        return null !== (Ne = null === (Me = Ke(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Me ? void 0 : Me.hint) && void 0 !== Ne ? Ne : null
      }
    },
    9566: (ee, Pe, Ne) => {
        Ne.d(Pe, {
          B: () => ce,
          D: () => ne,
          F: () => he,
          G: () => ue,
          H: () => re,
          L: () => Xe,
          c: () => me,
          e: () => Qe,
          g: () => ge,
          h: () => we,
          l: () => le,
          p: () => De,
          t: () => ve,
          x: () => Se
        });
        var Me = Ne(9570),
          qe = Ne(9572),
          ye = Ne(9576);
        const Ye = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          te = /[\u0000-\u001f\u007f-\u009f]/g;

        function le(ee, Pe) {
          const Ne = ee.replace(Ye, "").replace(te, " ").replace(/\s+/g, " ").trim();
          return Ne.length > Pe ? `${se(Ne,Pe-1).trimEnd()}\u2026` : Ne
        }

        function se(ee, Pe) {
          const Ne = ee.charCodeAt(Pe - 1);
          return ee.slice(0, Ne >= 55296 && Ne <= 56319 ? Pe - 1 : Pe)
        }

        function Qe(ee, Pe) {
          return ee.length <= Pe ? ee : `${se(ee,Math.max(0,Pe-1))}\u2026`
        }
        const xe = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          Re = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Le = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function me(ee) {
          var Pe, Ne, Me, qe;
          const ye = le(ee, 1 / 0);
          if ("" === ye) return "empty";
          const Ye = null !== (Pe = null === (Ne = ye.match(xe)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Pe ? Pe : 0,
            te = null !== (Me = null === (qe = ye.match(Le)) || void 0 === qe ? void 0 : qe.length) && void 0 !== Me ? Me : 0;
          return Ye > 0 && (Re.test(ye) ? Ye >= te : Ye >= 2 && Ye > te) ? "updateNotes" : "description"
        }

        function he(ee) {
          return `game-text-${ee}`
        }

        function ue() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const He = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Xe(ee, Pe) {
          let Ne = Pe;
          for (let Me = ""; Ne !== Me;) Me = Ne, Ne = Ne.replace(He, "");
          return `<${ee}>\n${Ne}\n</${ee}>`
        }
        const de = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          Ve = .15,
          Fe = 100,
          Se = "Messages my game sends";

        function Ze(ee) {
          return ee.map((ee => {
                let {
                  text: Pe,
                  where: Ne,
                  line: Me
                } = ee;
                return void 0 === Me ? `- ${Ne}: ${JSON.stringify(Qe(Pe,Fe))}` : `- ${Ne}, current line ${qe=Me,qe.includes("`")?`\`\` ${qe} \`\``: `\`${qe}\``
              }
              `;var qe}))}const je=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Ke=.2;function ze(ee){return ee>=1e3?Math.round(ee/100)/10+"k":String(ee)}function We(ee,Pe){return ee.length>Pe?`
              $ {
                se(ee, Pe - 2)
              }
              \u2026.
              `:ee}function ke(ee,Pe,Ne){const Me=[];let qe=0;for(const[ye,Ye]of ee.entries()){const te=ee.length-ye-1,le=te>0?Ne(te).length+1:0;if(qe+Ye.length+1+le>Pe){const qe=ee.length-ye;return 0===Me.length&&Ne(qe).length>Pe?[]:[...Me,Ne(qe)]}Me.push(Ye),qe+=Ye.length+1}return Me}const De=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Je=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],ve=Object.fromEntries(Je.map((ee=>{let{callback:Pe,params:Ne}=ee;return[Pe,Ne]}))),pe=2;function Ae(ee,Pe){const Ne=[];for(const Me of(null!==Pe&&void 0!==Pe?Pe:[]).slice(0,pe)){if(null===Me)break;Ne.push(Me)}return 0===Ne.length?ee:`
              $ {
                ee
              }($ {
                Ne.join(", ")
              })`}function ne(ee,Pe){let Ne=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const Me=new Map(ee.callbacks.map((ee=>{let{name:Pe,params:Ne}=ee;return[Pe,Ne]}))),qe=[...Pe,...Me.keys()].join(" "),ye=Je.filter((ee=>{let{callback:Pe,pattern:ye,isOnlyDefined:Ye}=ee;return(!Ne||"tick"!==Pe)&&(Me.has(Pe)||!0!==Ye&&(void 0===ye||ye.test(qe)))})),Ye=we(ee),te=ye.map((ee=>{let{callback:Pe,action:Ne,params:qe}=ee;const ye=Me.has(Pe),te=Me.get(Pe),le=Ae(Pe,ye?te:qe),se=ye&&0===(null===te||void 0===te?void 0:te.length)&&qe.length>0?`, add its parameter$ {
                1 === qe.length ? "" : "s"
              }
              $ {
                qe.join(", ")
              }
              `:"";return`
              $ {
                le
              }($ {
                  Ne
                }
                $ {
                  ye || Ye ? "" : ", not in my code yet"
                }
                $ {
                  se
                })`})),le=Ne?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                te.join(", ")
              }.$ {
                le
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const Ue=/past \d+k characters|don'
              t parse / ;

              function we(ee) {
                return ee.omitted.some((ee => Ue.test(ee)))
              }
              const Ee = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Te = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, oe = /snapshot|balance|heartbeat|periodic|autosave/i;

              function ge(ee, Pe, Ne) {
                var Me;
                const qe = (null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.events) && void 0 !== Me ? Me : []).filter((Pe => Pe.isLiteralType && Pe.eventType.toLowerCase() === ee.toLowerCase()));
                return qe.length > 0 && qe.every((ee => {
                  let {
                    where: Pe,
                    guard: Ne
                  } = ee;
                  const Me = Pe.split(" > ")[0];
                  return Ee.has(Me) || "tick" === Pe && (null === Ne || Te.test(Ne))
                })) ? "timed" : oe.test(ee) || oe.test(Pe) ? "named" : null
              }

              function Ge(ee) {
                return `fires when: ${ee.where}${null===ee.guard?"":` if ${ee.guard}`}`
              }

              function re(ee, Pe, Ne) {
                var qe;
                let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe.length;
                const te = ee => Math.floor(Ne * de[ee]),
                  le = [],
                  se = ee.sources.map((ee => `${ee.name} (${ze(ee.chars)} characters)`)),
                  xe = `Code: ${ze(ee.totalChars)} characters, ${ee.codeBlockCount} code block${1===ee.codeBlockCount?"":"s"}, ${ee.style}. Largest: ${se.join(", ")}.`;
                le.push(We(xe, te("sources")));
                const Re = new Map;
                for (const Me of ee.events) {
                  var Le;
                  const ee = Me.isLiteralType ? Me.eventType : `(${Me.eventType})`;
                  Re.set(ee, [...null !== (Le = Re.get(ee)) && void 0 !== Le ? Le : [], Me])
                }
                const me = new Map([...Re].map((ee => {
                    let [Pe, Ne] = ee;
                    return [Pe.toLowerCase(), {
                      eventType: Pe,
                      events: Ne
                    }]
                  }))),
                  he = new Set;
                let ue = !1;
                const He = ee => {
                    const Pe = Re.has(ee) ? {
                      eventType: ee,
                      events: Re.get(ee)
                    } : me.get(ee.toLowerCase());
                    return void 0 === Pe ? ue = !0 : he.add(Pe.eventType), Pe
                  },
                  Xe = Pe.slice(0, Ye).map((ee => {
                    let {
                      eventType: Pe
                    } = ee;
                    const Ne = He(Pe);
                    return void 0 === Ne ? `- ${Pe}: not in the current code` : `- ${Pe}: ${function(ee){const Pe=ee.map(Ge),Ne=[...new Set(ee.flatMap((ee=>null===ee.numberExpression?[]:[ee.numberExpression])))],Me=[...new Set(ee.flatMap((ee=>null===ee.valueExpression?[]:[ee.valueExpression])))];return[...Pe,...Me.length>0?[`value = ${Me.join(" or ")}`]:[],...Ne.length>0?[`number = ${Ne.join(" or ")}`]:[],...ee.some((ee=>!ee.hasPosition))?[]:["with a position"]].join("; ")}(Ne.events)}`
                  }));
                for (const {
                    eventType: Me
                  }
                  of Pe.slice(Ye)) He(Me);
                Xe.length > 0 && le.push("Events in my data, and where my code sends them:", ...ke(Xe, te("events"), (ee => `- and ${ee} more`)));
                const Je = [...Re.keys()].filter((ee => !he.has(ee) && (!ue || Re.get(ee).some((ee => ee.isLiteralType)))));
                if (Je.length > 0) {
                  const ee = `Events my code already sends that my data doesn't show yet, so they are built already: ${Je.join(", ")}.`;
                  le.push(We(ee, te("codeOnlyEvents")))
                }
                if (ee.analyticsHelpers.length > 0 && le.push(`My code sends events through its own function${1===ee.analyticsHelpers.length?"":"s"} ${ee.analyticsHelpers.join(", ")}.`), le.push(ee.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), ee.callbacks.length > 0) {
                  const Pe = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ee.callbacks.map((ee=>{const Pe=[De.get(ee.name),ee.chars>0?`${ze(ee.chars)} characters`:void 0].filter((ee=>void 0!==ee)),Ne=Ae(ee.name,ee.params);return Pe.length>0?`${Ne} (${Pe.join(", ")})`:Ne})).join(", ")}.`;
                  le.push(We(Pe, te("callbacks")))
                } else le.push("My code defines no game callbacks.");
                const ve = null !== (qe = ee.messages) && void 0 !== qe ? qe : [];
                let pe = te("playerText");
                if (ve.length > 0) {
                  const ee = [`${Se} players, with where and its current line if known:`, ...ke(Ze(ve), Math.floor(Ne * Ve), (ee => `- and ${ee} more`))];
                  le.push(...ee), pe -= ee.join("\n").length + 1
                }
                const ne = ve.map((ee => {
                    let {
                      text: Pe
                    } = ee;
                    return Pe.toLowerCase()
                  })),
                  Ue = ee.playerText.filter((ee => {
                    const Pe = ee.toLowerCase().trim();
                    return !ne.some((ee => ee.includes(Pe)))
                  })).map((ee => `- ${JSON.stringify(Qe(ee,Fe))}`)),
                  we = ve.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                Ue.length > 0 && pe > we.length && le.push(we, ...ke(Ue, pe, (ee => `- and ${ee} more`)));
                const Ee = 0 === ee.omitted.length ? null : We(`Left out of this summary of my code: ${ee.omitted.join("; ")}.`, te("notes")),
                  Te = Ne - le.join("\n").length - 1 - (null === Ee ? 0 : Ee.length + 1);
                return le.push(... function(ee, Pe) {
                  let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
                  const qe = ee.map((ee => {
                      let {
                        name: Pe,
                        value: Ne,
                        declaredWith: Me
                      } = ee;
                      const qe = (0, ye.k)(Pe);
                      return null !== qe ? `${qe.object} { ${qe.key}: ${Ne} }` : `${void 0===Me?"":`${Me} `}${Pe} = ${Ne}`
                    })),
                    Ye = ee.map((ee => void 0 === ee.usedIn ? null : (0, Me.e)(ee.name, ee.usedIn, ee.value))),
                    te = Pe => null !== Ye[Pe] ? 2 : Number(je.test(ee[Pe].usedIn)),
                    le = ee.map(((ee, Pe) => ({
                      index: Pe,
                      usedIn: ee.usedIn
                    }))).filter((ee => {
                      let {
                        usedIn: Pe
                      } = ee;
                      return void 0 !== Pe
                    })).sort(((ee, Pe) => te(ee.index) - te(Pe.index) || Pe.index - ee.index)),
                    se = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let Me = 0; Me < le.length; Me++) {
                    const Ne = new Set(le.slice(0, Me).map((ee => {
                        let {
                          index: Pe
                        } = ee;
                        return Pe
                      }))),
                      ye = ee.map(((ee, Pe) => {
                        if (void 0 === ee.usedIn || Ne.has(Pe)) return `- ${qe[Pe]}`;
                        const Me = Ye[Pe];
                        return null === Me ? `- ${qe[Pe]}, used in: ${ee.usedIn}` : `- ${qe[Pe]}, used in: ${ee.usedIn.replace(/;$/,"")}. So ${Me}`
                      }));
                    if ([se, ...ye].join("\n").length <= Pe) return [se, ...ye]
                  }
                  const Qe = ke(qe, Math.min(Pe, Ne) - 40, (ee => `and ${ee} more`));
                  return 0 === Qe.length ? [] : [`Constants my code is tuned by: ${Ce(Qe).join("; ")}.`]
                }(ee.constants, Math.max(te("constants"), Math.min(Te, Math.floor(Ne * Ke))), te("constants"))), null !== Ee && le.push(Ee), le
              }
              const Be = /^(.+?) \{ (.*) \}$/;

              function Ce(ee) {
                const Pe = [];
                let Ne = null;
                for (const qe of ee) {
                  var Me;
                  const ee = Be.exec(qe);
                  null === ee || (null === (Me = Ne) || void 0 === Me ? void 0 : Me.object) !== ee[1] ? (Ne = null === ee ? null : {
                    object: ee[1],
                    properties: [ee[2]]
                  }, Pe.push(qe)) : (Ne.properties.push(ee[2]), Pe[Pe.length - 1] = `${Ne.object} { ${Ne.properties.join(", ")} }`)
                }
                return Pe
              }
              const fe = 8, Ie = 4, ie = 4, Oe = 60;

              function ce(ee, Pe) {
                var Ne, Me, ye;
                const Ye = [],
                  te = Pe.slice(0, fe).map((ee => {
                    let {
                      eventType: Pe,
                      values: Ne
                    } = ee;
                    const Me = (null !== Ne && void 0 !== Ne ? Ne : []).filter((ee => "" !== ee)),
                      qe = Me.slice(0, Ie).join(", ");
                    return 0 === Me.length ? Pe : `${Pe} (${qe}${Me.length>Ie?", \u2026":""})`
                  })),
                  le = new Set(Pe.map((ee => {
                    let {
                      eventType: Pe
                    } = ee;
                    return Pe.toLowerCase()
                  }))),
                  se = (null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.events) && void 0 !== Ne ? Ne : []).filter((ee => ee.isLiteralType && !le.has(ee.eventType.toLowerCase()))).map((ee => ee.eventType)),
                  xe = [...te, ...new Set(se)].slice(0, fe + 2);
                xe.length > 0 && Ye.push(`- Logs these custom events: ${xe.join(", ")}.`);
                const Re = (0, qe.y)(ee);
                if (null !== Re && Ye.push(`- When a player joins (onPlayerJoin), my code already ${Re}.`), null !== ee && 0 === (null !== (Me = null === (ye = ee.messages) || void 0 === ye ? void 0 : ye.length) && void 0 !== Me ? Me : 0)) {
                  const Pe = ee.playerText.slice(0, ie).map((ee => JSON.stringify(Qe(ee, Oe))));
                  Pe.length > 0 && Ye.push(`- Already shows players messages like ${Pe.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return Ye
              }
            }, 9576: (ee, Pe, Ne) => {
              Ne.d(Pe, {
                d: () => le,
                h: () => Se,
                j: () => ue,
                k: () => te,
                l: () => qe,
                o: () => Ye,
                q: () => Le,
                u: () => Qe,
                x: () => Re,
                y: () => se
              });
              const Me = [{
                  call: 'api.sendMessage(playerId, "Text", { color: "gold" })',
                  does: "chat to one player"
                }, {
                  call: 'api.broadcastMessage("Text", { color: "gold" })',
                  does: "chat to all"
                }, {
                  call: 'api.sendFlyingMiddleMessage(playerId, ["Text"], 100)',
                  does: "big text on screen"
                }, {
                  call: 'api.giveItem(playerId, "Item Name", 1)',
                  does: "an item my code or data names, by its Bloxd name"
                }, {
                  call: "api.setPosition(playerId, x, y, z)",
                  does: "teleport"
                }, {
                  call: 'api.applyEffect(playerId, "Speed", 10000, { inbuiltLevel: 1 })',
                  does: '10 s of "Speed", "Jump Boost" or "Health Regen"'
                }, {
                  call: "api.setHealth(playerId, 100)",
                  does: "health"
                }, {
                  call: 'api.setClientOption(playerId, "speedMultiplier", 1.5)',
                  does: "walk speed"
                }, {
                  call: "api.getPlayerIds()",
                  does: "all players, for tick"
                }],
                qe = new Set(Me.map((ee => {
                  let {
                    call: Pe
                  } = ee;
                  return /^api\.(\w+)/.exec(Pe)[1]
                }))),
                ye = "Game API calls";

              function Ye() {
                return [`${ye}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Me.map((ee => {
                  let {
                    call: Pe,
                    does: Ne
                  } = ee;
                  return `- \`${Pe}\`: ${Ne}`
                }))]
              }

              function te(ee) {
                const Pe = ee.lastIndexOf(".");
                return -1 === Pe ? null : {
                  object: ee.slice(0, Pe),
                  key: ee.slice(Pe + 1)
                }
              }

              function le(ee) {
                const Pe = new Map;
                for (const {
                    name: ye
                  }
                  of ee) {
                  var Ne, Me, qe;
                  const ee = null !== (Ne = null === (Me = te(ye)) || void 0 === Me ? void 0 : Me.key) && void 0 !== Ne ? Ne : ye;
                  Pe.set(ee, (null !== (qe = Pe.get(ee)) && void 0 !== qe ? qe : 0) + 1)
                }
                return Pe
              }

              function se(ee, Pe) {
                var Ne;
                const Me = null === (Ne = te(ee)) || void 0 === Ne ? void 0 : Ne.key;
                return void 0 !== Me && 1 === Pe.get(Me) ? Me : null
              }

              function Qe(ee) {
                const Pe = ee.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Pe) ? Number(Pe.replace(/_/g, "")) : null
              }

              function xe(ee) {
                const {
                  name: Pe,
                  value: Ne,
                  declaredWith: Me,
                  isOwnLine: qe
                } = ee;
                if (void 0 === Me || !0 !== qe || Ne.includes("\u2026") || /^["'`]/.test(Ne)) return null;
                const ye = te(Pe);
                return null === ye ? `${Me} ${Pe} = ${Ne}` : `${ye.key}: ${Ne},`
              }

              function Re(ee) {
                return null === ee || void 0 === ee ? null : new Map(ee.constants.flatMap((ee => {
                  const Pe = xe(ee);
                  return null === Pe ? [] : [
                    [ee.name, Pe]
                  ]
                })))
              }

              function Le(ee) {
                const Pe = xe(ee);
                if (null === Pe) return null;
                const Ne = te(ee.name);
                return `current line \`${Pe}\`${null===Ne?"":` inside \`${Ne.object}\``}`
              }
              const me = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                he = 200;

              function ue(ee) {
                const Pe = ee.length > he ? null : me.exec(ee.trim());
                return null === Pe ? null : {
                  path: Pe[2],
                  value: Pe[3].trim()
                }
              }
              const He = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Xe = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                de = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                Ve = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Fe = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Se(ee, Pe, Ne, Me) {
                var qe, ye, Ye;
                let le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const se = ee.split("\n").filter((ee => "" !== ee.trim())),
                  Qe = 1 === se.length ? se[0].trim() : "",
                  xe = Qe.length > he ? null : me.exec(Qe);
                if (null === xe) return {
                  code: ee,
                  where: Pe
                };
                const [, Re, Le, ue] = xe, Se = te(Le), je = null !== (qe = null === Se || void 0 === Se ? void 0 : Se.key) && void 0 !== qe ? qe : Le, Ke = `${je}: ${ue.trim()},`, ze = null === Pe || null === (ye = de.exec(Pe)) || void 0 === ye ? void 0 : ye[1];
                if (null !== Se && void 0 !== ze && !Ze(ze, Se.object)) return {
                  code: ee,
                  where: Pe
                };
                if (null !== Pe && (null === (Ye = He.exec(Pe)) || void 0 === Ye ? void 0 : Ye[1]) === je) return {
                  code: Ke,
                  where: Pe
                };
                const We = null === Pe ? null : Xe.exec(Pe);
                if (null === Se && void 0 === Re && (null === We || void 0 === We ? void 0 : We[2]) === Le) return {
                  code: `${We[1]} ${Le} = ${ue.trim()}`,
                  where: Pe
                };
                if (null === Se || !0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.has(Le))) return {
                  code: ee,
                  where: Pe
                };
                if (!(null === Pe || /\breplace the line\b/i.test(Pe) || [...Pe.matchAll(Fe)].some((ee => {
                    let [Pe] = ee;
                    return Ze(Pe, Se.object)
                  })))) return {
                  code: ee,
                  where: Pe
                };
                const ke = null === le || void 0 === le ? void 0 : le.get(Le),
                  De = null === Pe ? null : Ve.exec(Pe),
                  Je = void 0 !== ke && ke.startsWith(`${je}:`) ? ke : null !== De && De[1] === Le ? `${je}: ${De[2].trim()},` : null;
                return null !== Je ? {
                  code: Ke,
                  where: `${Me("Replace the line")} \`${Je}\` ${Me("inside")} \`${Se.object}\``
                } : {
                  code: Ke,
                  where: void 0 === ze ? `${Me("Replace the line starting")} \`${je}:\` ${Me("inside")} \`${Se.object}\`` : Pe
                }
              }

              function Ze(ee, Pe) {
                return ee === Pe || Pe.startsWith(`${ee}.`)
              }
            }, 9540: (ee, Pe, Ne) => {
              Ne.d(Pe, {
                A: () => ue,
                E: () => de,
                G: () => Fe,
                H: () => Xe,
                J: () => xe,
                L: () => se,
                M: () => Le,
                b: () => me,
                e: () => te,
                f: () => Ye,
                h: () => he,
                i: () => Re,
                k: () => Qe,
                n: () => ye,
                r: () => qe,
                u: () => Ve,
                x: () => Se
              });
              var Me = Ne(7932);
              const qe = 2e3,
                ye = 2e4;

              function Ye(ee) {
                return ee.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function te(ee) {
                return ee.replace(/\$/g, "\\$")
              }
              const le = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function se(ee, Pe) {
                le.lastIndex = Pe;
                const Ne = le.exec(ee);
                return Ne.index + Ne[0].length
              }

              function Qe(ee) {
                return (0, Me.u)(ee, /\s+/g, (0, Me.p)(".!?")).flatMap((ee => ee.split("\n")))
              }

              function xe(ee, Pe) {
                let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
                const Me = [...ee.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ee => ee.index)),
                  qe = Me.filter((ee => ee < Pe)),
                  ye = Me.find((ee => ee >= Ne));
                return [0 === qe.length ? 0 : qe.at(-1) + 1, void 0 === ye ? ee.length : ye + 1]
              }

              function Re(ee, Pe) {
                const Ne = ee.charCodeAt(Pe - 1);
                return ee.slice(0, Pe > 0 && Pe < ee.length && Ne >= 55296 && Ne <= 56319 ? Pe - 1 : Pe)
              }

              function Le(ee, Pe) {
                return `${Pe}${ee.replace(/\\/g,"\\\\").split(Pe).join(`\\${Pe}`)}${Pe}`
              }

              function me(ee) {
                return ee.charAt(0).toUpperCase() + ee.slice(1)
              }

              function he(ee) {
                return Math.round(ee).toLocaleString("en-US")
              }

              function ue(ee) {
                return ee.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ee => "" !== ee))
              }
              const He = 3;

              function Xe(ee, Pe) {
                return ue(ee).filter((ee => ee.length >= He && !/\d/.test(ee))).map((ee => `${ee} ${Pe}`))
              }

              function de(ee) {
                return ee.split(/[\s:_]+/).filter((ee => "" !== ee)).map(Ye).join("[`:_\\s]+")
              }

              function Ve(ee) {
                return ue(ee.split(".").pop())
              }

              function Fe(ee) {
                return ee.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Se(ee) {
                let Pe = null;
                return () => {
                  const Ne = Pe ??= ee();
                  return Ne.catch((() => {
                    Pe === Ne && (Pe = null)
                  })), Ne
                }
              }
            }
          };
          Object.freeze(modules);
          for (const ee in modules) Object.freeze(modules[ee]);