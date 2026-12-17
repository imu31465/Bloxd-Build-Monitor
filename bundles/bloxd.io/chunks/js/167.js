export const id = 167;
export const ids = [167];
export const modules = {
    9791: (UU, jU, eU) => {
      eU.d(jU, {
        c: () => IU,
        g: () => wU,
        j: () => AU,
        l: () => NU,
        n: () => iU,
        p: () => zU,
        q: () => uU,
        r: () => TU,
        u: () => WU,
        v: () => BU
      });
      var nU = eU(9742),
        FU = eU(9793);
      const OU = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        pU = new Set(["giveItem", "applyEffect"]);

      function KU(UU) {
        return UU.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function TU(UU, jU) {
        const eU = [];
        let nU = 0,
          FU = null,
          OU = jU;
        for (let pU = jU; pU < UU.length; pU++) {
          const jU = UU[pU];
          if (null !== FU) "\\" === jU ? pU++ : jU === FU && (FU = null);
          else if ('"' === jU || "'" === jU || "`" === jU) FU = jU;
          else if ("([{".includes(jU)) nU++;
          else if (")]}".includes(jU)) {
            if (0 === nU) return eU.push(UU.slice(OU, pU).trim()), eU;
            nU--
          } else "," === jU && 0 === nU && (eU.push(UU.slice(OU, pU).trim()), OU = pU + 1)
        }
        return null
      }

      function wU(UU, jU) {
        var eU, nU, FU, OU;
        const pU = null !== (eU = null !== (nU = null === (FU = /^\[\s*(.*?)\s*\]$/.exec(null !== UU && void 0 !== UU ? UU : "")) || void 0 === FU ? void 0 : FU[1]) && void 0 !== nU ? nU : UU) && void 0 !== eU ? eU : "",
          KU = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(pU);
        return null !== KU ? KU[2] : null !== (OU = jU.get(pU)) && void 0 !== OU ? OU : null
      }

      function qU(UU) {
        const jU = /\bapi\.\w+\s*\(/.exec(UU);
        return null === jU ? null : TU(UU, jU.index + jU[0].length)
      }

      function uU(UU, jU, eU, nU) {
        var FU, OU;
        const pU = null === (FU = qU(jU)) || void 0 === FU ? void 0 : FU[0];
        if (void 0 === UU || void 0 === pU) return !1;
        if (UU.replace(/\s+/g, "") === pU.replace(/\s+/g, "")) return !0;
        const KU = null === (OU = nU.callbacks.find((UU => {
            let {
              name: jU
            } = UU;
            return jU === eU
          }))) || void 0 === OU ? void 0 : OU.params,
          TU = (null !== KU && void 0 !== KU ? KU : []).filter((UU => null !== UU && /player|id$|^p$/i.test(UU)));
        return void 0 !== KU && 1 === TU.length
      }

      function AU(UU, jU, eU) {
        let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === UU || null === jU || null === eU || void 0 === eU || UU.length > nU.p || /\breplace\b/i.test(jU)) return null;
        const AU = new Set(eU.callbacks.map((UU => {
            let {
              name: jU
            } = UU;
            return jU
          }))),
          lU = [...jU.matchAll(FU.e)].map((UU => {
            let [jU] = UU;
            return jU
          })).filter((UU => AU.has(UU)));
        if (1 !== new Set(lU).size) return null;
        const JU = lU[0],
          WU = gU(eU.constants);
        for (const nU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var aU;
          const jU = nU[1],
            AU = TU(UU, nU.index + nU[0].length);
          if (null === AU) continue;
          const lU = Object.hasOwn(OU, jU) ? OU[jU] : void 0;
          if (void 0 !== lU) {
            var zU;
            const UU = wU(AU[lU], WU),
              nU = null === UU ? void 0 : (null !== (zU = eU.messages) && void 0 !== zU ? zU : []).find((eU => {
                var nU;
                const OU = void 0 === eU.line || null === (nU = /\bapi\.(\w+)/.exec(eU.line)) || void 0 === nU ? void 0 : nU[1];
                return (0, FU.g)(eU.where) === JU && !eU.text.includes("\u2026") && KU(eU.text) === KU(UU) && (void 0 === OU || OU === jU)
              }));
            var fU;
            if (void 0 !== nU) return {
              where: nU.where,
              line: null !== (fU = nU.line) && void 0 !== fU ? fU : null,
              text: nU.text
            };
            continue
          }
          if (!pU.has(jU)) continue;
          const DU = AU.flatMap((UU => {
              const jU = wU(UU, WU);
              return null === jU ? [] : [jU]
            })),
            RU = 0 === DU.length ? void 0 : (null !== (aU = eU.calls) && void 0 !== aU ? aU : []).find((UU => UU.name === jU && (0, FU.g)(UU.where) === JU && UU.strings.join("\n") === DU.join("\n") && (void 0 === UU.line || uU(AU[0], UU.line, JU, eU)) && (qU || void 0 === UU.line || HU(AU, UU.line, WU, !0))));
          var tU;
          if (void 0 !== RU) return {
            where: RU.where,
            line: null !== (tU = RU.line) && void 0 !== tU ? tU : null,
            text: RU.strings.join(", ")
          }
        }
        return null
      }
      const lU = /^\s*api\.\w+\s*\(/,
        JU = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function WU(UU, jU, eU) {
        if (null === UU || UU.length > nU.p) return null;
        const FU = UU.split("\n"),
          OU = [],
          pU = [];
        let KU = "";
        for (const nU of FU) {
          const UU = aU(nU) && !fU(KU) ? AU(nU, jU, eU) : null;
          null !== UU && tU(nU, UU, eU) ? OU.push({
            line: nU.trim(),
            done: UU
          }) : pU.push(nU), "" === nU.trim() || /^\s*\/\//.test(nU) || (KU = nU)
        }
        const TU = pU.join("\n").trim(),
          wU = TU.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          qU = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(wU);
        return 0 !== OU.length && qU ? {
          code: TU,
          leftOut: OU
        } : null
      }

      function aU(UU) {
        const jU = lU.exec(UU);
        if (null === jU) return !1;
        const eU = zU(UU, jU[0].length);
        return null !== eU && /^\s*;?\s*(?:\/\/.*)?$/.test(UU.slice(eU + 1))
      }

      function zU(UU, jU) {
        let eU = 0,
          nU = null;
        for (let FU = jU; FU < UU.length; FU++) {
          const jU = UU[FU];
          if (null !== nU) "\\" === jU ? FU++ : jU === nU && (nU = null);
          else if ('"' === jU || "'" === jU || "`" === jU) nU = jU;
          else if ("([{".includes(jU)) eU++;
          else if (")]}".includes(jU)) {
            if (0 === eU) return FU;
            eU--
          }
        }
        return null
      }

      function fU(UU) {
        const jU = UU.replace(/\/\/.*$/, "").trim();
        return JU.test(jU) && !/[{;]$/.test(jU)
      }

      function tU(UU, jU, eU) {
        var nU, FU;
        if (!pU.has(null !== (nU = GU(UU)) && void 0 !== nU ? nU : "") || null === jU.line) return !0;
        const OU = qU(UU),
          KU = gU(null !== (FU = null === eU || void 0 === eU ? void 0 : eU.constants) && void 0 !== FU ? FU : []);
        return null !== OU && HU(OU, jU.line, KU)
      }

      function HU(UU, jU, eU) {
        var nU, FU;
        let OU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pU = qU(jU);
        if (null === pU) return !1;
        const KU = null !== (nU = DU[null !== (FU = GU(jU)) && void 0 !== FU ? FU : ""]) && void 0 !== nU ? nU : [],
          TU = UU => {
            var jU;
            return null !== (jU = wU(UU, eU)) && void 0 !== jU ? jU : UU.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let qU = 1; qU < Math.max(UU.length, pU.length); qU++) {
          var uU, AU;
          const jU = null !== (uU = UU[qU]) && void 0 !== uU ? uU : KU[qU],
            nU = null !== (AU = pU[qU]) && void 0 !== AU ? AU : KU[qU];
          if (void 0 === jU || void 0 === nU) return !1;
          if ((!OU || null === wU(jU, eU)) && TU(jU) !== TU(nU)) return !1
        }
        return !0
      }
      const DU = {
          giveItem: [void 0, void 0, "1"]
        },
        RU = {
          giveItem: 1,
          applyEffect: 1
        },
        LU = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        SU = /`([^`\n]+)`/g,
        cU = 1e3;

      function NU(UU, jU) {
        if (null === jU || void 0 === jU || UU.length > cU || !UU.includes("api.")) return null;
        const eU = new Set([...UU.matchAll(FU.e)].map((UU => {
          let [jU] = UU;
          return jU
        })));
        if (eU.size > 1 || 0 === eU.size && !LU.test(UU)) return null;
        const nU = 1 === eU.size ? [...eU][0] : "onPlayerJoin",
          OU = gU(jU.constants);
        for (const [, qU] of UU.matchAll(SU))
          for (const UU of qU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var pU;
            const eU = UU[1],
              uU = Object.hasOwn(RU, eU) ? RU[eU] : void 0,
              AU = void 0 === uU ? null : TU(qU, UU.index + UU[0].length),
              lU = null === AU || void 0 === uU ? null : wU(AU[uU], OU);
            if (null === lU) continue;
            const JU = (null !== (pU = jU.calls) && void 0 !== pU ? pU : []).find((UU => {
              var jU;
              return UU.name === eU && (0, FU.g)(UU.where) === nU && (null === (jU = UU.strings[0]) || void 0 === jU ? void 0 : jU.trim().toLowerCase()) === lU.trim().toLowerCase()
            }));
            var KU;
            if (void 0 !== JU) return {
              where: JU.where,
              line: null !== (KU = JU.line) && void 0 !== KU ? KU : null,
              text: JU.strings[0]
            }
          }
        return null
      }
      const XU = 4,
        oU = 2,
        EU = 50;

      function BU(UU) {
        var jU, eU;
        if (null === UU || void 0 === UU) return null;
        const nU = (null !== (jU = UU.calls) && void 0 !== jU ? jU : []).flatMap((UU => {
            let {
              name: jU,
              strings: eU,
              where: nU
            } = UU;
            return "onPlayerJoin" !== (0, FU.g)(nU) || void 0 === eU[0] ? [] : "giveItem" === jU ? [eU[0]] : "applyEffect" === jU ? [`the ${eU[0]} effect`] : []
          })),
          OU = (null !== (eU = UU.messages) && void 0 !== eU ? eU : []).filter((UU => {
            let {
              where: jU
            } = UU;
            return "onPlayerJoin" === (0, FU.g)(jU)
          })).slice(0, oU).map((UU => {
            let {
              text: jU
            } = UU;
            return JSON.stringify(jU.length > EU ? `${jU.slice(0,EU-1).trimEnd()}\u2026` : jU)
          })),
          pU = [...new Set(nU)].slice(0, XU),
          KU = [...0 === pU.length ? [] : [`gives ${ZU(pU)}`], ...0 === OU.length ? [] : [`says ${ZU(OU)}`]];
        return 0 === KU.length ? null : KU.join(", and ")
      }

      function ZU(UU) {
        var jU;
        return UU.length <= 1 ? null !== (jU = UU[0]) && void 0 !== jU ? jU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
      }
      const rU = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function YU(UU) {
        return new Set(UU.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((UU => "" === UU || rU.has(UU) ? [] : /^(?:minutes?|mins?)$/.test(UU) ? ["min"] : /^(?:seconds?|secs?)$/.test(UU) ? ["sec"] : [UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU])))
      }

      function IU(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const nU = YU(UU),
          FU = YU(jU);
        return nU.size >= 2 && nU.size >= eU * FU.size && [...nU].every((UU => FU.has(UU)))
      }

      function GU(UU) {
        var jU, eU;
        return void 0 === UU ? null : null !== (jU = null === (eU = /\bapi\.(\w+)/.exec(UU)) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : null
      }
      const hU = .7,
        VU = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        yU = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function iU(UU, jU, eU, pU, qU) {
        var uU, lU;
        if (null === UU || null === jU || null === qU || void 0 === qU || UU.length > nU.p) return null;
        const JU = (null !== (uU = qU.messages) && void 0 !== uU ? uU : []).filter((UU => !UU.text.includes("\u2026"))),
          WU = gU(qU.constants),
          aU = [];
        for (const nU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const jU = nU[1],
            eU = Object.hasOwn(OU, jU) ? OU[jU] : void 0,
            FU = void 0 === eU ? null : TU(UU, nU.index + nU[0].length),
            pU = null === FU || void 0 === eU ? null : wU(FU[eU], WU);
          null !== pU && aU.push({
            name: jU,
            text: pU
          })
        }
        if (/\breplace\b/i.test(jU)) {
          var zU, fU, tU;
          const UU = null === (zU = /`([^`\n]+)`/.exec(jU)) || void 0 === zU || null === (fU = zU[1]) || void 0 === fU ? void 0 : fU.replace(/\s+/g, " ").trim(),
            eU = void 0 === UU ? void 0 : JU.find((jU => void 0 !== jU.line && jU.line.replace(/\s+/g, " ").trim() === UU));
          return void 0 !== eU && 1 === aU.length && GU(eU.line) === aU[0].name && IU(aU[0].text, eU.text, hU) && KU(aU[0].text) !== KU(eU.text) ? {
            kind: "sameWords",
            where: eU.where,
            line: null !== (tU = eU.line) && void 0 !== tU ? tU : null,
            text: eU.text
          } : null
        }
        const HU = new Set(qU.callbacks.map((UU => {
            let {
              name: jU
            } = UU;
            return jU
          }))),
          DU = new Set([...jU.matchAll(FU.e)].map((UU => {
            let [jU] = UU;
            return jU
          })).filter((UU => HU.has(UU))));
        if (1 !== DU.size) return null;
        const RU = [...DU][0],
          LU = JU.filter((UU => (0, FU.g)(UU.where) === RU));
        for (const {
            name: nU,
            text: FU
          }
          of aU) {
          const UU = LU.find((UU => GU(UU.line) === nU && IU(FU, UU.text) && KU(FU) !== KU(UU.text)));
          var SU;
          if (void 0 !== UU) return {
            kind: "sameWords",
            where: UU.where,
            line: null !== (SU = UU.line) && void 0 !== SU ? SU : null,
            text: UU.text
          }
        }
        const cU = LU.find((UU => void 0 !== UU.line && /\bapi\.sendMessage\b/.test(UU.line))),
          NU = VU.test(`${null!==eU&&void 0!==eU?eU:""}\n${pU}`);
        var XU;
        if ("onPlayerJoin" === RU && void 0 !== cU && NU && aU.some((UU => {
            let {
              name: jU
            } = UU;
            return "sendMessage" === jU
          }))) return {
          kind: "secondMessage",
          where: cU.where,
          line: null !== (XU = cU.line) && void 0 !== XU ? XU : null,
          text: cU.text
        };
        const oU = (null !== (lU = qU.calls) && void 0 !== lU ? lU : []).filter((UU => "giveItem" === UU.name && (0, FU.g)(UU.where) === RU && void 0 !== UU.strings[0]));
        return yU.test(null !== eU && void 0 !== eU ? eU : "") && UU.split("\n").some((UU => /\bapi\.giveItem\s*\(/.test(UU) && null !== AU(UU, jU, qU, !0))) && oU.length > 0 ? {
          kind: "gives",
          where: RU,
          items: [...new Set(oU.map((UU => UU.strings[0])))]
        } : null
      }

      function gU(UU) {
        return new Map(UU.flatMap((UU => {
          var jU;
          let {
            name: eU,
            value: nU
          } = UU;
          const FU = null === (jU = /^(["'`])(.*)\1$/.exec(nU)) || void 0 === jU ? void 0 : jU[2];
          return void 0 === FU ? [] : [
            [eU, FU]
          ]
        })))
      }
    },
    9793: (UU, jU, eU) => {
      eU.d(jU, {
        b: () => FU,
        e: () => nU,
        g: () => OU,
        h: () => pU,
        l: () => KU
      });
      const nU = /\b(?:on[A-Z]\w*|tick)\b/g,
        FU = /tick|loop|update/i;

      function OU(UU) {
        return UU.split(" > ")[0].trim()
      }

      function pU(UU) {
        return UU.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((UU => UU.split(">").map((UU => UU.trim()))))
      }

      function KU(UU) {
        var jU;
        const eU = UU.trim(),
          nU = null === (jU = /^\((.*)\)$/.exec(eU)) || void 0 === jU ? void 0 : jU[1];
        if (void 0 === nU) return eU;
        let FU = 0;
        for (const OU of nU)
          if (FU += "(" === OU ? 1 : ")" === OU ? -1 : 0, FU < 0) return eU;
        return nU.trim()
      }
    },
    9785: (UU, jU, eU) => {
      eU.d(jU, {
        d: () => cU,
        f: () => NU
      });
      var nU = eU(9742),
        FU = eU(8063);
      const OU = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        pU = /(<=|>=|<|>)\s*$/,
        KU = /^\s*(<=|>=|<|>)(?![<>=])/,
        TU = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        wU = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        qU = 50,
        uU = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function AU(UU) {
        return OU.test(UU.split(".").pop())
      }

      function lU(UU, jU, eU) {
        let nU = 0,
          FU = jU;
        for (; FU >= 0 && FU < UU.length; FU += eU) {
          const jU = UU[FU],
            OU = 1 === eU ? ")]}" : "([{";
          if ((1 === eU ? "([{" : ")]}").includes(jU)) nU++;
          else if (OU.includes(jU)) {
            if (0 === nU) break;
            nU--
          } else if (0 === nU) {
            const nU = 1 === eU ? UU.slice(FU, FU + 2) : UU.slice(FU - 1, FU + 1),
              OU = ">" === jU && "=" === UU[FU - 1];
            if ("&&" === nU || "||" === nU || "?:,;".includes(jU) || "=" === jU && "<=" !== nU && ">=" !== nU || OU) break;
            if ("!" === jU && -1 === eU && "=" !== UU[FU + 1]) return null
          }
        }
        const OU = (1 === eU ? UU.slice(jU, FU) : UU.slice(FU + 1, jU + 1)).trim();
        return "" === OU || OU.includes("\u2026") || 0 !== nU ? null : OU
      }
      const JU = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        WU = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        aU = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        zU = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function fU(UU) {
        return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function tU(UU) {
        const jU = fU(UU);
        return /^(?:cost|price)$/.test(jU.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(jU[0]) || /^(?:needed|required)$/.test(jU.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const HU = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const DU = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        RU = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function LU(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (jU.length > qU) return null;
        if (nU) return {
          hint: `a bigger ${UU} makes \`${jU}\` true later, so it lasts longer`,
          ...JU
        };
        const KU = `a bigger ${UU} makes \`${jU}\` true ${eU?"more":"less"} often`,
          TU = function(UU, jU, eU, nU) {
            var FU, OU;
            if (null === jU || ! function(UU) {
                const jU = fU(UU);
                return jU.includes("void") || jU.includes("height") || "y" === jU.at(-1) && jU.some((UU => RU.test(UU)))
              }(UU) || !DU.test(jU)) return null;
            const [pU, KU] = nU ? ["sooner", "later"] : ["later", "sooner"], TU = null !== eU && /^-?\d+(?:\.\d+)?$/.test(eU.trim()) ? Number(eU) : null, wU = null !== (FU = null === eU || void 0 === eU || null === (OU = eU.trim().split(".")[1]) || void 0 === OU ? void 0 : OU.length) && void 0 !== FU ? FU : 0, qU = UU => Number(((null !== TU && void 0 !== TU ? TU : 0) + UU).toFixed(wU)), uU = null === TU ? "" : ` (${qU(3)} ${pU} than ${TU}, ${qU(-3)} ${KU})`;
            return {
              bigger: `higher = players are caught ${pU}`,
              smaller: `lower = players are caught ${KU}`,
              example: uU
            }
          }(UU, FU, OU, eU !== pU);
        var wU;
        return null === TU ? eU && null !== FU && zU.test(FU) ? {
          hint: KU,
          ...aU
        } : {
          hint: KU,
          ...null !== (wU = tU(UU)) && void 0 !== wU ? wU : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${KU}: ${TU.bigger}${TU.example}`,
          bigger: TU.bigger,
          smaller: TU.smaller
        }
      }

      function SU(UU, jU) {
        const eU = (0, nU.h)(UU);
        if (function(UU, jU) {
            const eU = new RegExp(`^\\s*${(0,nU.h)(UU)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...jU.matchAll(/\bsetTimeout\s*\(/g)].some((UU => {
              const nU = function(UU, jU) {
                let eU = 0,
                  nU = null,
                  FU = -1;
                for (let OU = jU; OU < UU.length; OU++) {
                  const jU = UU[OU];
                  if (null !== nU) "\\" === jU ? OU++ : jU === nU && (nU = null);
                  else if ('"' === jU || "'" === jU || "`" === jU) nU = jU;
                  else if ("([{".includes(jU)) eU++;
                  else if (")]}".includes(jU)) {
                    if (0 === eU) return -1 === FU ? null : UU.slice(FU + 1, OU);
                    eU--
                  } else "," === jU && 0 === eU && (FU = OU)
                }
                return null
              }(jU, UU.index + UU[0].length);
              return null !== nU && eU.test(nU)
            }))
          }(UU, jU)) return {
          hint: `a bigger ${UU} makes the wait before it runs longer`,
          ...WU
        };
        const FU = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${eU}(?![\\w$])(?!\\s*[/-])`);
        return AU(UU) && FU.test(jU) ? {
          hint: `a bigger ${UU} makes it last longer`,
          ...JU
        } : null
      }

      function cU(UU, jU) {
        var eU;
        return null !== (eU = function(UU, jU, eU) {
          const OU = `${(0,nU.h)(UU)}(?![\\w$])`,
            qU = UU => (0, FU.g)(UU, new RegExp(OU), FU.m).length > 0;
          for (const nU of (0, FU.g)(jU, new RegExp(OU, "g"), FU.m)) {
            const OU = jU.slice(0, nU.index),
              JU = jU.slice(nU.index + UU.length),
              WU = (0, FU.g)(OU, pU, (0, FU.k)("<>=!"))[0];
            if (void 0 !== WU && TU.test(JU)) {
              const nU = WU[1],
                FU = lU(jU, OU.length - WU[0].length - 1, -1);
              if (null !== FU && !qU(FU)) {
                const jU = nU.startsWith(">") && AU(UU) && uU.test(FU);
                return LU(UU, `${FU} ${nU} ${UU}`, nU.startsWith("<"), jU, FU, eU, HU.test(JU))
              }
            }
            const aU = KU.exec(JU);
            if (null !== aU && wU.test(OU)) {
              const FU = aU[1],
                OU = lU(jU, nU.index + UU.length + aU[0].length, 1);
              if (null !== OU && !qU(OU)) return LU(UU, `${UU} ${FU} ${OU}`, FU.startsWith(">"), !1, OU, eU, HU.test(JU))
            }
          }
          return null
        }(UU, jU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== eU ? eU : SU(UU, jU)
      }

      function NU(UU, jU) {
        var eU, nU;
        return null !== (eU = null === (nU = cU(UU, jU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === nU ? void 0 : nU.hint) && void 0 !== eU ? eU : null
      }
    },
    9779: (UU, jU, eU) => {
        eU.d(jU, {
          C: () => aU,
          F: () => CU,
          G: () => fU,
          b: () => JU,
          c: () => qU,
          e: () => gU,
          h: () => hU,
          i: () => TU,
          k: () => EU,
          o: () => ZU,
          r: () => RU,
          u: () => vU,
          w: () => IU,
          y: () => WU
        });
        var nU = eU(9785),
          FU = eU(9791),
          OU = eU(9799);
        const pU = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          KU = /[\u0000-\u001f\u007f-\u009f]/g;

        function TU(UU, jU) {
          const eU = UU.replace(pU, "").replace(KU, " ").replace(/\s+/g, " ").trim();
          return eU.length > jU ? `${wU(eU,jU-1).trimEnd()}\u2026` : eU
        }

        function wU(UU, jU) {
          const eU = UU.charCodeAt(jU - 1);
          return UU.slice(0, eU >= 55296 && eU <= 56319 ? jU - 1 : jU)
        }

        function qU(UU, jU) {
          return UU.length <= jU ? UU : `${wU(UU,Math.max(0,jU-1))}\u2026`
        }
        const uU = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          AU = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          lU = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function JU(UU) {
          var jU, eU, nU, FU;
          const OU = TU(UU, 1 / 0);
          if ("" === OU) return "empty";
          const pU = null !== (jU = null === (eU = OU.match(uU)) || void 0 === eU ? void 0 : eU.length) && void 0 !== jU ? jU : 0,
            KU = null !== (nU = null === (FU = OU.match(lU)) || void 0 === FU ? void 0 : FU.length) && void 0 !== nU ? nU : 0;
          return pU > 0 && (AU.test(OU) ? pU >= KU : pU >= 2 && pU > KU) ? "updateNotes" : "description"
        }

        function WU(UU) {
          return `game-text-${UU}`
        }

        function aU() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const zU = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function fU(UU, jU) {
          let eU = jU;
          for (let nU = ""; eU !== nU;) nU = eU, eU = eU.replace(zU, "");
          return `<${UU}>\n${eU}\n</${UU}>`
        }
        const tU = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          HU = .15,
          DU = 100,
          RU = "Messages my game sends";

        function LU(UU) {
          return UU.map((UU => {
                let {
                  text: jU,
                  where: eU,
                  line: nU
                } = UU;
                return void 0 === nU ? `- ${eU}: ${JSON.stringify(qU(jU,DU))}` : `- ${eU}, current line ${FU=nU,FU.includes("`")?`\`\` ${FU} \`\``: `\`${FU}\``
              }
              `;var FU}))}const SU=/[<>*/%+]|-\s*[\w(]|[!=]==?/,cU=.2;function NU(UU){return UU>=1e3?Math.round(UU/100)/10+"k":String(UU)}function XU(UU,jU){return UU.length>jU?`
              $ {
                wU(UU, jU - 2)
              }
              \u2026.
              `:UU}function oU(UU,jU,eU){const nU=[];let FU=0;for(const[OU,pU]of UU.entries()){const KU=UU.length-OU-1,TU=KU>0?eU(KU).length+1:0;if(FU+pU.length+1+TU>jU){const FU=UU.length-OU;return 0===nU.length&&eU(FU).length>jU?[]:[...nU,eU(FU)]}nU.push(pU),FU+=pU.length+1}return nU}const EU=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),BU=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],ZU=Object.fromEntries(BU.map((UU=>{let{callback:jU,params:eU}=UU;return[jU,eU]}))),rU=2;function YU(UU,jU){const eU=[];for(const nU of(null!==jU&&void 0!==jU?jU:[]).slice(0,rU)){if(null===nU)break;eU.push(nU)}return 0===eU.length?UU:`
              $ {
                UU
              }($ {
                eU.join(", ")
              })`}function IU(UU,jU){let eU=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const nU=new Map(UU.callbacks.map((UU=>{let{name:jU,params:eU}=UU;return[jU,eU]}))),FU=[...jU,...nU.keys()].join(" "),OU=BU.filter((UU=>{let{callback:jU,pattern:OU,isOnlyDefined:pU}=UU;return(!eU||"tick"!==jU)&&(nU.has(jU)||!0!==pU&&(void 0===OU||OU.test(FU)))})),pU=hU(UU),KU=OU.map((UU=>{let{callback:jU,action:eU,params:FU}=UU;const OU=nU.has(jU),KU=nU.get(jU),TU=YU(jU,OU?KU:FU),wU=OU&&0===(null===KU||void 0===KU?void 0:KU.length)&&FU.length>0?`, add its parameter$ {
                1 === FU.length ? "" : "s"
              }
              $ {
                FU.join(", ")
              }
              `:"";return`
              $ {
                TU
              }($ {
                  eU
                }
                $ {
                  OU || pU ? "" : ", not in my code yet"
                }
                $ {
                  wU
                })`})),TU=eU?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                KU.join(", ")
              }.$ {
                TU
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const GU=/past \d+k characters|don'
              t parse / ;

              function hU(UU) {
                return UU.omitted.some((UU => GU.test(UU)))
              }
              const VU = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), yU = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, iU = /snapshot|balance|heartbeat|periodic|autosave/i;

              function gU(UU, jU, eU) {
                var nU;
                const FU = (null !== (nU = null === eU || void 0 === eU ? void 0 : eU.events) && void 0 !== nU ? nU : []).filter((jU => jU.isLiteralType && jU.eventType.toLowerCase() === UU.toLowerCase()));
                return FU.length > 0 && FU.every((UU => {
                  let {
                    where: jU,
                    guard: eU
                  } = UU;
                  const nU = jU.split(" > ")[0];
                  return VU.has(nU) || "tick" === jU && (null === eU || yU.test(eU))
                })) ? "timed" : iU.test(UU) || iU.test(jU) ? "named" : null
              }

              function QU(UU) {
                return `fires when: ${UU.where}${null===UU.guard?"":` if ${UU.guard}`}`
              }

              function CU(UU, jU, eU) {
                var FU;
                let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jU.length;
                const KU = UU => Math.floor(eU * tU[UU]),
                  TU = [],
                  wU = UU.sources.map((UU => `${UU.name} (${NU(UU.chars)} characters)`)),
                  uU = `Code: ${NU(UU.totalChars)} characters, ${UU.codeBlockCount} code block${1===UU.codeBlockCount?"":"s"}, ${UU.style}. Largest: ${wU.join(", ")}.`;
                TU.push(XU(uU, KU("sources")));
                const AU = new Map;
                for (const nU of UU.events) {
                  var lU;
                  const UU = nU.isLiteralType ? nU.eventType : `(${nU.eventType})`;
                  AU.set(UU, [...null !== (lU = AU.get(UU)) && void 0 !== lU ? lU : [], nU])
                }
                const JU = new Map([...AU].map((UU => {
                    let [jU, eU] = UU;
                    return [jU.toLowerCase(), {
                      eventType: jU,
                      events: eU
                    }]
                  }))),
                  WU = new Set;
                let aU = !1;
                const zU = UU => {
                    const jU = AU.has(UU) ? {
                      eventType: UU,
                      events: AU.get(UU)
                    } : JU.get(UU.toLowerCase());
                    return void 0 === jU ? aU = !0 : WU.add(jU.eventType), jU
                  },
                  fU = jU.slice(0, pU).map((UU => {
                    let {
                      eventType: jU
                    } = UU;
                    const eU = zU(jU);
                    return void 0 === eU ? `- ${jU}: not in the current code` : `- ${jU}: ${function(UU){const jU=UU.map(QU),eU=[...new Set(UU.flatMap((UU=>null===UU.numberExpression?[]:[UU.numberExpression])))],nU=[...new Set(UU.flatMap((UU=>null===UU.valueExpression?[]:[UU.valueExpression])))];return[...jU,...nU.length>0?[`value = ${nU.join(" or ")}`]:[],...eU.length>0?[`number = ${eU.join(" or ")}`]:[],...UU.some((UU=>!UU.hasPosition))?[]:["with a position"]].join("; ")}(eU.events)}`
                  }));
                for (const {
                    eventType: nU
                  }
                  of jU.slice(pU)) zU(nU);
                fU.length > 0 && TU.push("Events in my data, and where my code sends them:", ...oU(fU, KU("events"), (UU => `- and ${UU} more`)));
                const BU = [...AU.keys()].filter((UU => !WU.has(UU) && (!aU || AU.get(UU).some((UU => UU.isLiteralType)))));
                if (BU.length > 0) {
                  const UU = `Events my code already sends that my data doesn't show yet, so they are built already: ${BU.join(", ")}.`;
                  TU.push(XU(UU, KU("codeOnlyEvents")))
                }
                if (UU.analyticsHelpers.length > 0 && TU.push(`My code sends events through its own function${1===UU.analyticsHelpers.length?"":"s"} ${UU.analyticsHelpers.join(", ")}.`), TU.push(UU.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), UU.callbacks.length > 0) {
                  const jU = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${UU.callbacks.map((UU=>{const jU=[EU.get(UU.name),UU.chars>0?`${NU(UU.chars)} characters`:void 0].filter((UU=>void 0!==UU)),eU=YU(UU.name,UU.params);return jU.length>0?`${eU} (${jU.join(", ")})`:eU})).join(", ")}.`;
                  TU.push(XU(jU, KU("callbacks")))
                } else TU.push("My code defines no game callbacks.");
                const ZU = null !== (FU = UU.messages) && void 0 !== FU ? FU : [];
                let rU = KU("playerText");
                if (ZU.length > 0) {
                  const UU = [`${RU} players, with where and its current line if known:`, ...oU(LU(ZU), Math.floor(eU * HU), (UU => `- and ${UU} more`))];
                  TU.push(...UU), rU -= UU.join("\n").length + 1
                }
                const IU = ZU.map((UU => {
                    let {
                      text: jU
                    } = UU;
                    return jU.toLowerCase()
                  })),
                  GU = UU.playerText.filter((UU => {
                    const jU = UU.toLowerCase().trim();
                    return !IU.some((UU => UU.includes(jU)))
                  })).map((UU => `- ${JSON.stringify(qU(UU,DU))}`)),
                  hU = ZU.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                GU.length > 0 && rU > hU.length && TU.push(hU, ...oU(GU, rU, (UU => `- and ${UU} more`)));
                const VU = 0 === UU.omitted.length ? null : XU(`Left out of this summary of my code: ${UU.omitted.join("; ")}.`, KU("notes")),
                  yU = eU - TU.join("\n").length - 1 - (null === VU ? 0 : VU.length + 1);
                return TU.push(... function(UU, jU) {
                  let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU;
                  const FU = UU.map((UU => {
                      let {
                        name: jU,
                        value: eU,
                        declaredWith: nU
                      } = UU;
                      const FU = (0, OU.g)(jU);
                      return null !== FU ? `${FU.object} { ${FU.key}: ${eU} }` : `${void 0===nU?"":`${nU} `}${jU} = ${eU}`
                    })),
                    pU = UU.map((UU => void 0 === UU.usedIn ? null : (0, nU.f)(UU.name, UU.usedIn, UU.value))),
                    KU = jU => null !== pU[jU] ? 2 : Number(SU.test(UU[jU].usedIn)),
                    TU = UU.map(((UU, jU) => ({
                      index: jU,
                      usedIn: UU.usedIn
                    }))).filter((UU => {
                      let {
                        usedIn: jU
                      } = UU;
                      return void 0 !== jU
                    })).sort(((UU, jU) => KU(UU.index) - KU(jU.index) || jU.index - UU.index)),
                    wU = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let nU = 0; nU < TU.length; nU++) {
                    const eU = new Set(TU.slice(0, nU).map((UU => {
                        let {
                          index: jU
                        } = UU;
                        return jU
                      }))),
                      OU = UU.map(((UU, jU) => {
                        if (void 0 === UU.usedIn || eU.has(jU)) return `- ${FU[jU]}`;
                        const nU = pU[jU];
                        return null === nU ? `- ${FU[jU]}, used in: ${UU.usedIn}` : `- ${FU[jU]}, used in: ${UU.usedIn.replace(/;$/,"")}. So ${nU}`
                      }));
                    if ([wU, ...OU].join("\n").length <= jU) return [wU, ...OU]
                  }
                  const qU = oU(FU, Math.min(jU, eU) - 40, (UU => `and ${UU} more`));
                  return 0 === qU.length ? [] : [`Constants my code is tuned by: ${kU(qU).join("; ")}.`]
                }(UU.constants, Math.max(KU("constants"), Math.min(yU, Math.floor(eU * cU))), KU("constants"))), null !== VU && TU.push(VU), TU
              }
              const mU = /^(.+?) \{ (.*) \}$/;

              function kU(UU) {
                const jU = [];
                let eU = null;
                for (const FU of UU) {
                  var nU;
                  const UU = mU.exec(FU);
                  null === UU || (null === (nU = eU) || void 0 === nU ? void 0 : nU.object) !== UU[1] ? (eU = null === UU ? null : {
                    object: UU[1],
                    properties: [UU[2]]
                  }, jU.push(FU)) : (eU.properties.push(UU[2]), jU[jU.length - 1] = `${eU.object} { ${eU.properties.join(", ")} }`)
                }
                return jU
              }
              const sU = 8, bU = 4, MU = 4, xU = 60;

              function vU(UU, jU) {
                var eU, nU, OU;
                const pU = [],
                  KU = jU.slice(0, sU).map((UU => {
                    let {
                      eventType: jU,
                      values: eU
                    } = UU;
                    const nU = (null !== eU && void 0 !== eU ? eU : []).filter((UU => "" !== UU)),
                      FU = nU.slice(0, bU).join(", ");
                    return 0 === nU.length ? jU : `${jU} (${FU}${nU.length>bU?", \u2026":""})`
                  })),
                  TU = new Set(jU.map((UU => {
                    let {
                      eventType: jU
                    } = UU;
                    return jU.toLowerCase()
                  }))),
                  wU = (null !== (eU = null === UU || void 0 === UU ? void 0 : UU.events) && void 0 !== eU ? eU : []).filter((UU => UU.isLiteralType && !TU.has(UU.eventType.toLowerCase()))).map((UU => UU.eventType)),
                  uU = [...KU, ...new Set(wU)].slice(0, sU + 2);
                uU.length > 0 && pU.push(`- Logs these custom events: ${uU.join(", ")}.`);
                const AU = (0, FU.v)(UU);
                if (null !== AU && pU.push(`- When a player joins (onPlayerJoin), my code already ${AU}.`), null !== UU && 0 === (null !== (nU = null === (OU = UU.messages) || void 0 === OU ? void 0 : OU.length) && void 0 !== nU ? nU : 0)) {
                  const jU = UU.playerText.slice(0, MU).map((UU => JSON.stringify(qU(UU, xU))));
                  jU.length > 0 && pU.push(`- Already shows players messages like ${jU.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return pU
              }
            }, 9799: (UU, jU, eU) => {
              eU.d(jU, {
                c: () => TU,
                e: () => RU,
                f: () => aU,
                g: () => KU,
                h: () => FU,
                l: () => pU,
                o: () => lU,
                p: () => qU,
                r: () => AU,
                s: () => wU
              });
              const nU = [{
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
                FU = new Set(nU.map((UU => {
                  let {
                    call: jU
                  } = UU;
                  return /^api\.(\w+)/.exec(jU)[1]
                }))),
                OU = "Game API calls";

              function pU() {
                return [`${OU}, the only ones your code may use (playerId: the player, as my callback names it):`, ...nU.map((UU => {
                  let {
                    call: jU,
                    does: eU
                  } = UU;
                  return `- \`${jU}\`: ${eU}`
                }))]
              }

              function KU(UU) {
                const jU = UU.lastIndexOf(".");
                return -1 === jU ? null : {
                  object: UU.slice(0, jU),
                  key: UU.slice(jU + 1)
                }
              }

              function TU(UU) {
                const jU = new Map;
                for (const {
                    name: OU
                  }
                  of UU) {
                  var eU, nU, FU;
                  const UU = null !== (eU = null === (nU = KU(OU)) || void 0 === nU ? void 0 : nU.key) && void 0 !== eU ? eU : OU;
                  jU.set(UU, (null !== (FU = jU.get(UU)) && void 0 !== FU ? FU : 0) + 1)
                }
                return jU
              }

              function wU(UU, jU) {
                var eU;
                const nU = null === (eU = KU(UU)) || void 0 === eU ? void 0 : eU.key;
                return void 0 !== nU && 1 === jU.get(nU) ? nU : null
              }

              function qU(UU) {
                const jU = UU.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(jU) ? Number(jU.replace(/_/g, "")) : null
              }

              function uU(UU) {
                const {
                  name: jU,
                  value: eU,
                  declaredWith: nU,
                  isOwnLine: FU
                } = UU;
                if (void 0 === nU || !0 !== FU || eU.includes("\u2026") || /^["'`]/.test(eU)) return null;
                const OU = KU(jU);
                return null === OU ? `${nU} ${jU} = ${eU}` : `${OU.key}: ${eU},`
              }

              function AU(UU) {
                return null === UU || void 0 === UU ? null : new Map(UU.constants.flatMap((UU => {
                  const jU = uU(UU);
                  return null === jU ? [] : [
                    [UU.name, jU]
                  ]
                })))
              }

              function lU(UU) {
                const jU = uU(UU);
                if (null === jU) return null;
                const eU = KU(UU.name);
                return `current line \`${jU}\`${null===eU?"":` inside \`${eU.object}\``}`
              }
              const JU = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                WU = 200;

              function aU(UU) {
                const jU = UU.length > WU ? null : JU.exec(UU.trim());
                return null === jU ? null : {
                  path: jU[2],
                  value: jU[3].trim()
                }
              }
              const zU = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                fU = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                tU = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                HU = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                DU = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function RU(UU, jU, eU, nU) {
                var FU, OU, pU;
                let TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const wU = UU.split("\n").filter((UU => "" !== UU.trim())),
                  qU = 1 === wU.length ? wU[0].trim() : "",
                  uU = qU.length > WU ? null : JU.exec(qU);
                if (null === uU) return {
                  code: UU,
                  where: jU
                };
                const [, AU, lU, aU] = uU, RU = KU(lU), SU = null !== (FU = null === RU || void 0 === RU ? void 0 : RU.key) && void 0 !== FU ? FU : lU, cU = `${SU}: ${aU.trim()},`, NU = null === jU || null === (OU = tU.exec(jU)) || void 0 === OU ? void 0 : OU[1];
                if (null !== RU && void 0 !== NU && !LU(NU, RU.object)) return {
                  code: UU,
                  where: jU
                };
                if (null !== jU && (null === (pU = zU.exec(jU)) || void 0 === pU ? void 0 : pU[1]) === SU) return {
                  code: cU,
                  where: jU
                };
                const XU = null === jU ? null : fU.exec(jU);
                if (null === RU && void 0 === AU && (null === XU || void 0 === XU ? void 0 : XU[2]) === lU) return {
                  code: `${XU[1]} ${lU} = ${aU.trim()}`,
                  where: jU
                };
                if (null === RU || !0 !== (null === eU || void 0 === eU ? void 0 : eU.has(lU))) return {
                  code: UU,
                  where: jU
                };
                if (!(null === jU || /\breplace the line\b/i.test(jU) || [...jU.matchAll(DU)].some((UU => {
                    let [jU] = UU;
                    return LU(jU, RU.object)
                  })))) return {
                  code: UU,
                  where: jU
                };
                const oU = null === TU || void 0 === TU ? void 0 : TU.get(lU),
                  EU = null === jU ? null : HU.exec(jU),
                  BU = void 0 !== oU && oU.startsWith(`${SU}:`) ? oU : null !== EU && EU[1] === lU ? `${SU}: ${EU[2].trim()},` : null;
                return null !== BU ? {
                  code: cU,
                  where: `${nU("Replace the line")} \`${BU}\` ${nU("inside")} \`${RU.object}\``
                } : {
                  code: cU,
                  where: void 0 === NU ? `${nU("Replace the line starting")} \`${SU}:\` ${nU("inside")} \`${RU.object}\`` : jU
                }
              }

              function LU(UU, jU) {
                return UU === jU || jU.startsWith(`${UU}.`)
              }
            }, 9742: (UU, jU, eU) => {
              eU.d(jU, {
                B: () => fU,
                C: () => uU,
                D: () => wU,
                F: () => lU,
                c: () => JU,
                e: () => KU,
                h: () => pU,
                j: () => WU,
                l: () => AU,
                m: () => qU,
                o: () => OU,
                p: () => FU,
                q: () => HU,
                r: () => RU,
                v: () => aU,
                w: () => tU,
                z: () => DU
              });
              var nU = eU(8063);
              const FU = 2e3,
                OU = 2e4;

              function pU(UU) {
                return UU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function KU(UU) {
                return UU.replace(/\$/g, "\\$")
              }
              const TU = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function wU(UU, jU) {
                TU.lastIndex = jU;
                const eU = TU.exec(UU);
                return eU.index + eU[0].length
              }

              function qU(UU) {
                return (0, nU.s)(UU, /\s+/g, (0, nU.p)(".!?")).flatMap((UU => UU.split("\n")))
              }

              function uU(UU, jU) {
                let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU;
                const nU = [...UU.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((UU => UU.index)),
                  FU = nU.filter((UU => UU < jU)),
                  OU = nU.find((UU => UU >= eU));
                return [0 === FU.length ? 0 : FU.at(-1) + 1, void 0 === OU ? UU.length : OU + 1]
              }

              function AU(UU, jU) {
                const eU = UU.charCodeAt(jU - 1);
                return UU.slice(0, jU > 0 && jU < UU.length && eU >= 55296 && eU <= 56319 ? jU - 1 : jU)
              }

              function lU(UU, jU) {
                return `${jU}${UU.replace(/\\/g,"\\\\").split(jU).join(`\\${jU}`)}${jU}`
              }

              function JU(UU) {
                return UU.charAt(0).toUpperCase() + UU.slice(1)
              }

              function WU(UU) {
                return Math.round(UU).toLocaleString("en-US")
              }

              function aU(UU) {
                return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
              }
              const zU = 3;

              function fU(UU, jU) {
                return aU(UU).filter((UU => UU.length >= zU && !/\d/.test(UU))).map((UU => `${UU} ${jU}`))
              }

              function tU(UU) {
                return UU.split(/[\s:_]+/).filter((UU => "" !== UU)).map(pU).join("[`:_\\s]+")
              }

              function HU(UU) {
                return aU(UU.split(".").pop())
              }

              function DU(UU) {
                return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function RU(UU) {
                let jU = null;
                return () => {
                  const eU = jU ??= UU();
                  return eU.catch((() => {
                    jU === eU && (jU = null)
                  })), eU
                }
              }
            }
          };
          Object.freeze(modules);
          for (const UU in modules) Object.freeze(modules[UU]);