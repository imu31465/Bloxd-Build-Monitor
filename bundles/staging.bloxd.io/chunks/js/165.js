export const id = 165;
export const ids = [165];
export const modules = {
    9632: (II, JI, iI) => {
      iI.d(JI, {
        d: () => jI,
        g: () => MI,
        j: () => kI,
        k: () => CI,
        m: () => SI,
        p: () => XI,
        q: () => xI,
        u: () => wI,
        v: () => DI,
        x: () => VI
      });
      var pI = iI(9581),
        rI = iI(9635);
      const mI = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        EI = new Set(["giveItem", "applyEffect"]);

      function gI(II) {
        return II.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function wI(II, JI) {
        const iI = [];
        let pI = 0,
          rI = null,
          mI = JI;
        for (let EI = JI; EI < II.length; EI++) {
          const JI = II[EI];
          if (null !== rI) "\\" === JI ? EI++ : JI === rI && (rI = null);
          else if ('"' === JI || "'" === JI || "`" === JI) rI = JI;
          else if ("([{".includes(JI)) pI++;
          else if (")]}".includes(JI)) {
            if (0 === pI) return iI.push(II.slice(mI, EI).trim()), iI;
            pI--
          } else "," === JI && 0 === pI && (iI.push(II.slice(mI, EI).trim()), mI = EI + 1)
        }
        return null
      }

      function MI(II, JI) {
        var iI, pI, rI, mI;
        const EI = null !== (iI = null !== (pI = null === (rI = /^\[\s*(.*?)\s*\]$/.exec(null !== II && void 0 !== II ? II : "")) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : II) && void 0 !== iI ? iI : "",
          gI = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(EI);
        return null !== gI ? gI[2] : null !== (mI = JI.get(EI)) && void 0 !== mI ? mI : null
      }

      function uI(II) {
        const JI = /\bapi\.\w+\s*\(/.exec(II);
        return null === JI ? null : wI(II, JI.index + JI[0].length)
      }

      function xI(II, JI, iI, pI) {
        var rI, mI;
        const EI = null === (rI = uI(JI)) || void 0 === rI ? void 0 : rI[0];
        if (void 0 === II || void 0 === EI) return !1;
        if (II.replace(/\s+/g, "") === EI.replace(/\s+/g, "")) return !0;
        const gI = null === (mI = pI.callbacks.find((II => {
            let {
              name: JI
            } = II;
            return JI === iI
          }))) || void 0 === mI ? void 0 : mI.params,
          wI = (null !== gI && void 0 !== gI ? gI : []).filter((II => null !== II && /player|id$|^p$/i.test(II)));
        return void 0 !== gI && 1 === wI.length
      }

      function kI(II, JI, iI) {
        let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === II || null === JI || null === iI || void 0 === iI || II.length > pI.x || /\breplace\b/i.test(JI)) return null;
        const kI = new Set(iI.callbacks.map((II => {
            let {
              name: JI
            } = II;
            return JI
          }))),
          eI = [...JI.matchAll(rI.f)].map((II => {
            let [JI] = II;
            return JI
          })).filter((II => kI.has(II)));
        if (1 !== new Set(eI).size) return null;
        const PI = eI[0],
          DI = TI(iI.constants);
        for (const pI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var LI;
          const JI = pI[1],
            kI = wI(II, pI.index + pI[0].length);
          if (null === kI) continue;
          const eI = Object.hasOwn(mI, JI) ? mI[JI] : void 0;
          if (void 0 !== eI) {
            var XI;
            const II = MI(kI[eI], DI),
              pI = null === II ? void 0 : (null !== (XI = iI.messages) && void 0 !== XI ? XI : []).find((iI => {
                var pI;
                const mI = void 0 === iI.line || null === (pI = /\bapi\.(\w+)/.exec(iI.line)) || void 0 === pI ? void 0 : pI[1];
                return (0, rI.h)(iI.where) === PI && !iI.text.includes("\u2026") && gI(iI.text) === gI(II) && (void 0 === mI || mI === JI)
              }));
            var HI;
            if (void 0 !== pI) return {
              where: pI.where,
              line: null !== (HI = pI.line) && void 0 !== HI ? HI : null,
              text: pI.text
            };
            continue
          }
          if (!EI.has(JI)) continue;
          const ZI = kI.flatMap((II => {
              const JI = MI(II, DI);
              return null === JI ? [] : [JI]
            })),
            KI = 0 === ZI.length ? void 0 : (null !== (LI = iI.calls) && void 0 !== LI ? LI : []).find((II => II.name === JI && (0, rI.h)(II.where) === PI && II.strings.join("\n") === ZI.join("\n") && (void 0 === II.line || xI(kI[0], II.line, PI, iI)) && (uI || void 0 === II.line || hI(kI, II.line, DI, !0))));
          var qI;
          if (void 0 !== KI) return {
            where: KI.where,
            line: null !== (qI = KI.line) && void 0 !== qI ? qI : null,
            text: KI.strings.join(", ")
          }
        }
        return null
      }
      const eI = /^\s*api\.\w+\s*\(/,
        PI = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function DI(II, JI, iI) {
        if (null === II || II.length > pI.x) return null;
        const rI = II.split("\n"),
          mI = [],
          EI = [];
        let gI = "";
        for (const pI of rI) {
          const II = LI(pI) && !HI(gI) ? kI(pI, JI, iI) : null;
          null !== II && qI(pI, II, iI) ? mI.push({
            line: pI.trim(),
            done: II
          }) : EI.push(pI), "" === pI.trim() || /^\s*\/\//.test(pI) || (gI = pI)
        }
        const wI = EI.join("\n").trim(),
          MI = wI.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          uI = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(MI);
        return 0 !== mI.length && uI ? {
          code: wI,
          leftOut: mI
        } : null
      }

      function LI(II) {
        const JI = eI.exec(II);
        if (null === JI) return !1;
        const iI = XI(II, JI[0].length);
        return null !== iI && /^\s*;?\s*(?:\/\/.*)?$/.test(II.slice(iI + 1))
      }

      function XI(II, JI) {
        let iI = 0,
          pI = null;
        for (let rI = JI; rI < II.length; rI++) {
          const JI = II[rI];
          if (null !== pI) "\\" === JI ? rI++ : JI === pI && (pI = null);
          else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
          else if ("([{".includes(JI)) iI++;
          else if (")]}".includes(JI)) {
            if (0 === iI) return rI;
            iI--
          }
        }
        return null
      }

      function HI(II) {
        const JI = II.replace(/\/\/.*$/, "").trim();
        return PI.test(JI) && !/[{;]$/.test(JI)
      }

      function qI(II, JI, iI) {
        var pI, rI;
        if (!EI.has(null !== (pI = oI(II)) && void 0 !== pI ? pI : "") || null === JI.line) return !0;
        const mI = uI(II),
          gI = TI(null !== (rI = null === iI || void 0 === iI ? void 0 : iI.constants) && void 0 !== rI ? rI : []);
        return null !== mI && hI(mI, JI.line, gI)
      }

      function hI(II, JI, iI) {
        var pI, rI;
        let mI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const EI = uI(JI);
        if (null === EI) return !1;
        const gI = null !== (pI = ZI[null !== (rI = oI(JI)) && void 0 !== rI ? rI : ""]) && void 0 !== pI ? pI : [],
          wI = II => {
            var JI;
            return null !== (JI = MI(II, iI)) && void 0 !== JI ? JI : II.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let uI = 1; uI < Math.max(II.length, EI.length); uI++) {
          var xI, kI;
          const JI = null !== (xI = II[uI]) && void 0 !== xI ? xI : gI[uI],
            pI = null !== (kI = EI[uI]) && void 0 !== kI ? kI : gI[uI];
          if (void 0 === JI || void 0 === pI) return !1;
          if ((!mI || null === MI(JI, iI)) && wI(JI) !== wI(pI)) return !1
        }
        return !0
      }
      const ZI = {
          giveItem: [void 0, void 0, "1"]
        },
        KI = {
          giveItem: 1,
          applyEffect: 1
        },
        yI = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        cI = /`([^`\n]+)`/g,
        nI = 1e3;

      function CI(II, JI) {
        if (null === JI || void 0 === JI || II.length > nI || !II.includes("api.")) return null;
        const iI = new Set([...II.matchAll(rI.f)].map((II => {
          let [JI] = II;
          return JI
        })));
        if (iI.size > 1 || 0 === iI.size && !yI.test(II)) return null;
        const pI = 1 === iI.size ? [...iI][0] : "onPlayerJoin",
          mI = TI(JI.constants);
        for (const [, uI] of II.matchAll(cI))
          for (const II of uI.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var EI;
            const iI = II[1],
              xI = Object.hasOwn(KI, iI) ? KI[iI] : void 0,
              kI = void 0 === xI ? null : wI(uI, II.index + II[0].length),
              eI = null === kI || void 0 === xI ? null : MI(kI[xI], mI);
            if (null === eI) continue;
            const PI = (null !== (EI = JI.calls) && void 0 !== EI ? EI : []).find((II => {
              var JI;
              return II.name === iI && (0, rI.h)(II.where) === pI && (null === (JI = II.strings[0]) || void 0 === JI ? void 0 : JI.trim().toLowerCase()) === eI.trim().toLowerCase()
            }));
            var gI;
            if (void 0 !== PI) return {
              where: PI.where,
              line: null !== (gI = PI.line) && void 0 !== gI ? gI : null,
              text: PI.strings[0]
            }
          }
        return null
      }
      const FI = 4,
        NI = 2,
        AI = 50;

      function VI(II) {
        var JI, iI;
        if (null === II || void 0 === II) return null;
        const pI = (null !== (JI = II.calls) && void 0 !== JI ? JI : []).flatMap((II => {
            let {
              name: JI,
              strings: iI,
              where: pI
            } = II;
            return "onPlayerJoin" !== (0, rI.h)(pI) || void 0 === iI[0] ? [] : "giveItem" === JI ? [iI[0]] : "applyEffect" === JI ? [`the ${iI[0]} effect`] : []
          })),
          mI = (null !== (iI = II.messages) && void 0 !== iI ? iI : []).filter((II => {
            let {
              where: JI
            } = II;
            return "onPlayerJoin" === (0, rI.h)(JI)
          })).slice(0, NI).map((II => {
            let {
              text: JI
            } = II;
            return JSON.stringify(JI.length > AI ? `${JI.slice(0,AI-1).trimEnd()}\u2026` : JI)
          })),
          EI = [...new Set(pI)].slice(0, FI),
          gI = [...0 === EI.length ? [] : [`gives ${bI(EI)}`], ...0 === mI.length ? [] : [`says ${bI(mI)}`]];
        return 0 === gI.length ? null : gI.join(", and ")
      }

      function bI(II) {
        var JI;
        return II.length <= 1 ? null !== (JI = II[0]) && void 0 !== JI ? JI : "" : `${II.slice(0,-1).join(", ")} and ${II[II.length-1]}`
      }
      const WI = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function GI(II) {
        return new Set(II.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((II => "" === II || WI.has(II) ? [] : /^(?:minutes?|mins?)$/.test(II) ? ["min"] : /^(?:seconds?|secs?)$/.test(II) ? ["sec"] : [II.length > 3 && II.endsWith("s") && !II.endsWith("ss") ? II.slice(0, -1) : II])))
      }

      function jI(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pI = GI(II),
          rI = GI(JI);
        return pI.size >= 2 && pI.size >= iI * rI.size && [...pI].every((II => rI.has(II)))
      }

      function oI(II) {
        var JI, iI;
        return void 0 === II ? null : null !== (JI = null === (iI = /\bapi\.(\w+)/.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : null
      }
      const fI = .7,
        sI = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        tI = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function SI(II, JI, iI, EI, uI) {
        var xI, eI;
        if (null === II || null === JI || null === uI || void 0 === uI || II.length > pI.x) return null;
        const PI = (null !== (xI = uI.messages) && void 0 !== xI ? xI : []).filter((II => !II.text.includes("\u2026"))),
          DI = TI(uI.constants),
          LI = [];
        for (const pI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const JI = pI[1],
            iI = Object.hasOwn(mI, JI) ? mI[JI] : void 0,
            rI = void 0 === iI ? null : wI(II, pI.index + pI[0].length),
            EI = null === rI || void 0 === iI ? null : MI(rI[iI], DI);
          null !== EI && LI.push({
            name: JI,
            text: EI
          })
        }
        if (/\breplace\b/i.test(JI)) {
          var XI, HI, qI;
          const II = null === (XI = /`([^`\n]+)`/.exec(JI)) || void 0 === XI || null === (HI = XI[1]) || void 0 === HI ? void 0 : HI.replace(/\s+/g, " ").trim(),
            iI = void 0 === II ? void 0 : PI.find((JI => void 0 !== JI.line && JI.line.replace(/\s+/g, " ").trim() === II));
          return void 0 !== iI && 1 === LI.length && oI(iI.line) === LI[0].name && jI(LI[0].text, iI.text, fI) && gI(LI[0].text) !== gI(iI.text) ? {
            kind: "sameWords",
            where: iI.where,
            line: null !== (qI = iI.line) && void 0 !== qI ? qI : null,
            text: iI.text
          } : null
        }
        const hI = new Set(uI.callbacks.map((II => {
            let {
              name: JI
            } = II;
            return JI
          }))),
          ZI = new Set([...JI.matchAll(rI.f)].map((II => {
            let [JI] = II;
            return JI
          })).filter((II => hI.has(II))));
        if (1 !== ZI.size) return null;
        const KI = [...ZI][0],
          yI = PI.filter((II => (0, rI.h)(II.where) === KI));
        for (const {
            name: pI,
            text: rI
          }
          of LI) {
          const II = yI.find((II => oI(II.line) === pI && jI(rI, II.text) && gI(rI) !== gI(II.text)));
          var cI;
          if (void 0 !== II) return {
            kind: "sameWords",
            where: II.where,
            line: null !== (cI = II.line) && void 0 !== cI ? cI : null,
            text: II.text
          }
        }
        const nI = yI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
          CI = sI.test(`${null!==iI&&void 0!==iI?iI:""}\n${EI}`);
        var FI;
        if ("onPlayerJoin" === KI && void 0 !== nI && CI && LI.some((II => {
            let {
              name: JI
            } = II;
            return "sendMessage" === JI
          }))) return {
          kind: "secondMessage",
          where: nI.where,
          line: null !== (FI = nI.line) && void 0 !== FI ? FI : null,
          text: nI.text
        };
        const NI = (null !== (eI = uI.calls) && void 0 !== eI ? eI : []).filter((II => "giveItem" === II.name && (0, rI.h)(II.where) === KI && void 0 !== II.strings[0]));
        return tI.test(null !== iI && void 0 !== iI ? iI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== kI(II, JI, uI, !0))) && NI.length > 0 ? {
          kind: "gives",
          where: KI,
          items: [...new Set(NI.map((II => II.strings[0])))]
        } : null
      }

      function TI(II) {
        return new Map(II.flatMap((II => {
          var JI;
          let {
            name: iI,
            value: pI
          } = II;
          const rI = null === (JI = /^(["'`])(.*)\1$/.exec(pI)) || void 0 === JI ? void 0 : JI[2];
          return void 0 === rI ? [] : [
            [iI, rI]
          ]
        })))
      }
    },
    9635: (II, JI, iI) => {
      iI.d(JI, {
        d: () => rI,
        f: () => pI,
        h: () => mI,
        i: () => EI,
        m: () => gI
      });
      const pI = /\b(?:on[A-Z]\w*|tick)\b/g,
        rI = /tick|loop|update/i;

      function mI(II) {
        return II.split(" > ")[0].trim()
      }

      function EI(II) {
        return II.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((II => II.split(">").map((II => II.trim()))))
      }

      function gI(II) {
        var JI;
        const iI = II.trim(),
          pI = null === (JI = /^\((.*)\)$/.exec(iI)) || void 0 === JI ? void 0 : JI[1];
        if (void 0 === pI) return iI;
        let rI = 0;
        for (const mI of pI)
          if (rI += "(" === mI ? 1 : ")" === mI ? -1 : 0, rI < 0) return iI;
        return pI.trim()
      }
    },
    9624: (II, JI, iI) => {
      iI.d(JI, {
        d: () => nI,
        f: () => CI
      });
      var pI = iI(9581),
        rI = iI(7935);
      const mI = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        EI = /(<=|>=|<|>)\s*$/,
        gI = /^\s*(<=|>=|<|>)(?![<>=])/,
        wI = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        MI = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        uI = 50,
        xI = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function kI(II) {
        return mI.test(II.split(".").pop())
      }

      function eI(II, JI, iI) {
        let pI = 0,
          rI = JI;
        for (; rI >= 0 && rI < II.length; rI += iI) {
          const JI = II[rI],
            mI = 1 === iI ? ")]}" : "([{";
          if ((1 === iI ? "([{" : ")]}").includes(JI)) pI++;
          else if (mI.includes(JI)) {
            if (0 === pI) break;
            pI--
          } else if (0 === pI) {
            const pI = 1 === iI ? II.slice(rI, rI + 2) : II.slice(rI - 1, rI + 1),
              mI = ">" === JI && "=" === II[rI - 1];
            if ("&&" === pI || "||" === pI || "?:,;".includes(JI) || "=" === JI && "<=" !== pI && ">=" !== pI || mI) break;
            if ("!" === JI && -1 === iI && "=" !== II[rI + 1]) return null
          }
        }
        const mI = (1 === iI ? II.slice(JI, rI) : II.slice(rI + 1, JI + 1)).trim();
        return "" === mI || mI.includes("\u2026") || 0 !== pI ? null : mI
      }
      const PI = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        DI = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        LI = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        XI = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function HI(II) {
        return II.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function qI(II) {
        const JI = HI(II);
        return /^(?:cost|price)$/.test(JI.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(JI[0]) || /^(?:needed|required)$/.test(JI.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const hI = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const ZI = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        KI = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function yI(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (JI.length > uI) return null;
        if (pI) return {
          hint: `a bigger ${II} makes \`${JI}\` true later, so it lasts longer`,
          ...PI
        };
        const gI = `a bigger ${II} makes \`${JI}\` true ${iI?"more":"less"} often`,
          wI = function(II, JI, iI, pI) {
            var rI, mI;
            if (null === JI || ! function(II) {
                const JI = HI(II);
                return JI.includes("void") || JI.includes("height") || "y" === JI.at(-1) && JI.some((II => KI.test(II)))
              }(II) || !ZI.test(JI)) return null;
            const [EI, gI] = pI ? ["sooner", "later"] : ["later", "sooner"], wI = null !== iI && /^-?\d+(?:\.\d+)?$/.test(iI.trim()) ? Number(iI) : null, MI = null !== (rI = null === iI || void 0 === iI || null === (mI = iI.trim().split(".")[1]) || void 0 === mI ? void 0 : mI.length) && void 0 !== rI ? rI : 0, uI = II => Number(((null !== wI && void 0 !== wI ? wI : 0) + II).toFixed(MI)), xI = null === wI ? "" : ` (${uI(3)} ${EI} than ${wI}, ${uI(-3)} ${gI})`;
            return {
              bigger: `higher = players are caught ${EI}`,
              smaller: `lower = players are caught ${gI}`,
              example: xI
            }
          }(II, rI, mI, iI !== EI);
        var MI;
        return null === wI ? iI && null !== rI && XI.test(rI) ? {
          hint: gI,
          ...LI
        } : {
          hint: gI,
          ...null !== (MI = qI(II)) && void 0 !== MI ? MI : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${gI}: ${wI.bigger}${wI.example}`,
          bigger: wI.bigger,
          smaller: wI.smaller
        }
      }

      function cI(II, JI) {
        const iI = (0, pI.k)(II);
        if (function(II, JI) {
            const iI = new RegExp(`^\\s*${(0,pI.k)(II)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...JI.matchAll(/\bsetTimeout\s*\(/g)].some((II => {
              const pI = function(II, JI) {
                let iI = 0,
                  pI = null,
                  rI = -1;
                for (let mI = JI; mI < II.length; mI++) {
                  const JI = II[mI];
                  if (null !== pI) "\\" === JI ? mI++ : JI === pI && (pI = null);
                  else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
                  else if ("([{".includes(JI)) iI++;
                  else if (")]}".includes(JI)) {
                    if (0 === iI) return -1 === rI ? null : II.slice(rI + 1, mI);
                    iI--
                  } else "," === JI && 0 === iI && (rI = mI)
                }
                return null
              }(JI, II.index + II[0].length);
              return null !== pI && iI.test(pI)
            }))
          }(II, JI)) return {
          hint: `a bigger ${II} makes the wait before it runs longer`,
          ...DI
        };
        const rI = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${iI}(?![\\w$])(?!\\s*[/-])`);
        return kI(II) && rI.test(JI) ? {
          hint: `a bigger ${II} makes it last longer`,
          ...PI
        } : null
      }

      function nI(II, JI) {
        var iI;
        return null !== (iI = function(II, JI, iI) {
          const mI = `${(0,pI.k)(II)}(?![\\w$])`,
            uI = II => (0, rI.f)(II, new RegExp(mI), rI.j).length > 0;
          for (const pI of (0, rI.f)(JI, new RegExp(mI, "g"), rI.j)) {
            const mI = JI.slice(0, pI.index),
              PI = JI.slice(pI.index + II.length),
              DI = (0, rI.f)(mI, EI, (0, rI.i)("<>=!"))[0];
            if (void 0 !== DI && wI.test(PI)) {
              const pI = DI[1],
                rI = eI(JI, mI.length - DI[0].length - 1, -1);
              if (null !== rI && !uI(rI)) {
                const JI = pI.startsWith(">") && kI(II) && xI.test(rI);
                return yI(II, `${rI} ${pI} ${II}`, pI.startsWith("<"), JI, rI, iI, hI.test(PI))
              }
            }
            const LI = gI.exec(PI);
            if (null !== LI && MI.test(mI)) {
              const rI = LI[1],
                mI = eI(JI, pI.index + II.length + LI[0].length, 1);
              if (null !== mI && !uI(mI)) return yI(II, `${II} ${rI} ${mI}`, rI.startsWith(">"), !1, mI, iI, hI.test(PI))
            }
          }
          return null
        }(II, JI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== iI ? iI : cI(II, JI)
      }

      function CI(II, JI) {
        var iI, pI;
        return null !== (iI = null === (pI = nI(II, JI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === pI ? void 0 : pI.hint) && void 0 !== iI ? iI : null
      }
    },
    9616: (II, JI, iI) => {
        iI.d(JI, {
          C: () => LI,
          D: () => aI,
          F: () => HI,
          b: () => PI,
          d: () => uI,
          h: () => TI,
          j: () => fI,
          k: () => wI,
          n: () => AI,
          p: () => bI,
          s: () => KI,
          t: () => vI,
          x: () => jI,
          y: () => DI
        });
        var pI = iI(9624),
          rI = iI(9632),
          mI = iI(9640);
        const EI = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          gI = /[\u0000-\u001f\u007f-\u009f]/g;

        function wI(II, JI) {
          const iI = II.replace(EI, "").replace(gI, " ").replace(/\s+/g, " ").trim();
          return iI.length > JI ? `${MI(iI,JI-1).trimEnd()}\u2026` : iI
        }

        function MI(II, JI) {
          const iI = II.charCodeAt(JI - 1);
          return II.slice(0, iI >= 55296 && iI <= 56319 ? JI - 1 : JI)
        }

        function uI(II, JI) {
          return II.length <= JI ? II : `${MI(II,Math.max(0,JI-1))}\u2026`
        }
        const xI = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          kI = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          eI = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function PI(II) {
          var JI, iI, pI, rI;
          const mI = wI(II, 1 / 0);
          if ("" === mI) return "empty";
          const EI = null !== (JI = null === (iI = mI.match(xI)) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : 0,
            gI = null !== (pI = null === (rI = mI.match(eI)) || void 0 === rI ? void 0 : rI.length) && void 0 !== pI ? pI : 0;
          return EI > 0 && (kI.test(mI) ? EI >= gI : EI >= 2 && EI > gI) ? "updateNotes" : "description"
        }

        function DI(II) {
          return `game-text-${II}`
        }

        function LI() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const XI = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function HI(II, JI) {
          let iI = JI;
          for (let pI = ""; iI !== pI;) pI = iI, iI = iI.replace(XI, "");
          return `<${II}>\n${iI}\n</${II}>`
        }
        const qI = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          hI = .15,
          ZI = 100,
          KI = "Messages my game sends";

        function yI(II) {
          return II.map((II => {
                let {
                  text: JI,
                  where: iI,
                  line: pI
                } = II;
                return void 0 === pI ? `- ${iI}: ${JSON.stringify(uI(JI,ZI))}` : `- ${iI}, current line ${rI=pI,rI.includes("`")?`\`\` ${rI} \`\``: `\`${rI}\``
              }
              `;var rI}))}const cI=/[<>*/%+]|-\s*[\w(]|[!=]==?/,nI=.2;function CI(II){return II>=1e3?Math.round(II/100)/10+"k":String(II)}function FI(II,JI){return II.length>JI?`
              $ {
                MI(II, JI - 2)
              }
              \u2026.
              `:II}function NI(II,JI,iI){const pI=[];let rI=0;for(const[mI,EI]of II.entries()){const gI=II.length-mI-1,wI=gI>0?iI(gI).length+1:0;if(rI+EI.length+1+wI>JI){const rI=II.length-mI;return 0===pI.length&&iI(rI).length>JI?[]:[...pI,iI(rI)]}pI.push(EI),rI+=EI.length+1}return pI}const AI=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),VI=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],bI=Object.fromEntries(VI.map((II=>{let{callback:JI,params:iI}=II;return[JI,iI]}))),WI=2;function GI(II,JI){const iI=[];for(const pI of(null!==JI&&void 0!==JI?JI:[]).slice(0,WI)){if(null===pI)break;iI.push(pI)}return 0===iI.length?II:`
              $ {
                II
              }($ {
                iI.join(", ")
              })`}function jI(II,JI){let iI=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const pI=new Map(II.callbacks.map((II=>{let{name:JI,params:iI}=II;return[JI,iI]}))),rI=[...JI,...pI.keys()].join(" "),mI=VI.filter((II=>{let{callback:JI,pattern:mI,isOnlyDefined:EI}=II;return(!iI||"tick"!==JI)&&(pI.has(JI)||!0!==EI&&(void 0===mI||mI.test(rI)))})),EI=fI(II),gI=mI.map((II=>{let{callback:JI,action:iI,params:rI}=II;const mI=pI.has(JI),gI=pI.get(JI),wI=GI(JI,mI?gI:rI),MI=mI&&0===(null===gI||void 0===gI?void 0:gI.length)&&rI.length>0?`, add its parameter$ {
                1 === rI.length ? "" : "s"
              }
              $ {
                rI.join(", ")
              }
              `:"";return`
              $ {
                wI
              }($ {
                  iI
                }
                $ {
                  mI || EI ? "" : ", not in my code yet"
                }
                $ {
                  MI
                })`})),wI=iI?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                gI.join(", ")
              }.$ {
                wI
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const oI=/past \d+k characters|don'
              t parse / ;

              function fI(II) {
                return II.omitted.some((II => oI.test(II)))
              }
              const sI = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), tI = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, SI = /snapshot|balance|heartbeat|periodic|autosave/i;

              function TI(II, JI, iI) {
                var pI;
                const rI = (null !== (pI = null === iI || void 0 === iI ? void 0 : iI.events) && void 0 !== pI ? pI : []).filter((JI => JI.isLiteralType && JI.eventType.toLowerCase() === II.toLowerCase()));
                return rI.length > 0 && rI.every((II => {
                  let {
                    where: JI,
                    guard: iI
                  } = II;
                  const pI = JI.split(" > ")[0];
                  return sI.has(pI) || "tick" === JI && (null === iI || tI.test(iI))
                })) ? "timed" : SI.test(II) || SI.test(JI) ? "named" : null
              }

              function dI(II) {
                return `fires when: ${II.where}${null===II.guard?"":` if ${II.guard}`}`
              }

              function aI(II, JI, iI) {
                var rI;
                let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI.length;
                const gI = II => Math.floor(iI * qI[II]),
                  wI = [],
                  MI = II.sources.map((II => `${II.name} (${CI(II.chars)} characters)`)),
                  xI = `Code: ${CI(II.totalChars)} characters, ${II.codeBlockCount} code block${1===II.codeBlockCount?"":"s"}, ${II.style}. Largest: ${MI.join(", ")}.`;
                wI.push(FI(xI, gI("sources")));
                const kI = new Map;
                for (const pI of II.events) {
                  var eI;
                  const II = pI.isLiteralType ? pI.eventType : `(${pI.eventType})`;
                  kI.set(II, [...null !== (eI = kI.get(II)) && void 0 !== eI ? eI : [], pI])
                }
                const PI = new Map([...kI].map((II => {
                    let [JI, iI] = II;
                    return [JI.toLowerCase(), {
                      eventType: JI,
                      events: iI
                    }]
                  }))),
                  DI = new Set;
                let LI = !1;
                const XI = II => {
                    const JI = kI.has(II) ? {
                      eventType: II,
                      events: kI.get(II)
                    } : PI.get(II.toLowerCase());
                    return void 0 === JI ? LI = !0 : DI.add(JI.eventType), JI
                  },
                  HI = JI.slice(0, EI).map((II => {
                    let {
                      eventType: JI
                    } = II;
                    const iI = XI(JI);
                    return void 0 === iI ? `- ${JI}: not in the current code` : `- ${JI}: ${function(II){const JI=II.map(dI),iI=[...new Set(II.flatMap((II=>null===II.numberExpression?[]:[II.numberExpression])))],pI=[...new Set(II.flatMap((II=>null===II.valueExpression?[]:[II.valueExpression])))];return[...JI,...pI.length>0?[`value = ${pI.join(" or ")}`]:[],...iI.length>0?[`number = ${iI.join(" or ")}`]:[],...II.some((II=>!II.hasPosition))?[]:["with a position"]].join("; ")}(iI.events)}`
                  }));
                for (const {
                    eventType: pI
                  }
                  of JI.slice(EI)) XI(pI);
                HI.length > 0 && wI.push("Events in my data, and where my code sends them:", ...NI(HI, gI("events"), (II => `- and ${II} more`)));
                const VI = [...kI.keys()].filter((II => !DI.has(II) && (!LI || kI.get(II).some((II => II.isLiteralType)))));
                if (VI.length > 0) {
                  const II = `Events my code already sends that my data doesn't show yet, so they are built already: ${VI.join(", ")}.`;
                  wI.push(FI(II, gI("codeOnlyEvents")))
                }
                if (II.analyticsHelpers.length > 0 && wI.push(`My code sends events through its own function${1===II.analyticsHelpers.length?"":"s"} ${II.analyticsHelpers.join(", ")}.`), wI.push(II.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), II.callbacks.length > 0) {
                  const JI = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${II.callbacks.map((II=>{const JI=[AI.get(II.name),II.chars>0?`${CI(II.chars)} characters`:void 0].filter((II=>void 0!==II)),iI=GI(II.name,II.params);return JI.length>0?`${iI} (${JI.join(", ")})`:iI})).join(", ")}.`;
                  wI.push(FI(JI, gI("callbacks")))
                } else wI.push("My code defines no game callbacks.");
                const bI = null !== (rI = II.messages) && void 0 !== rI ? rI : [];
                let WI = gI("playerText");
                if (bI.length > 0) {
                  const II = [`${KI} players, with where and its current line if known:`, ...NI(yI(bI), Math.floor(iI * hI), (II => `- and ${II} more`))];
                  wI.push(...II), WI -= II.join("\n").length + 1
                }
                const jI = bI.map((II => {
                    let {
                      text: JI
                    } = II;
                    return JI.toLowerCase()
                  })),
                  oI = II.playerText.filter((II => {
                    const JI = II.toLowerCase().trim();
                    return !jI.some((II => II.includes(JI)))
                  })).map((II => `- ${JSON.stringify(uI(II,ZI))}`)),
                  fI = bI.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                oI.length > 0 && WI > fI.length && wI.push(fI, ...NI(oI, WI, (II => `- and ${II} more`)));
                const sI = 0 === II.omitted.length ? null : FI(`Left out of this summary of my code: ${II.omitted.join("; ")}.`, gI("notes")),
                  tI = iI - wI.join("\n").length - 1 - (null === sI ? 0 : sI.length + 1);
                return wI.push(... function(II, JI) {
                  let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
                  const rI = II.map((II => {
                      let {
                        name: JI,
                        value: iI,
                        declaredWith: pI
                      } = II;
                      const rI = (0, mI.j)(JI);
                      return null !== rI ? `${rI.object} { ${rI.key}: ${iI} }` : `${void 0===pI?"":`${pI} `}${JI} = ${iI}`
                    })),
                    EI = II.map((II => void 0 === II.usedIn ? null : (0, pI.f)(II.name, II.usedIn, II.value))),
                    gI = JI => null !== EI[JI] ? 2 : Number(cI.test(II[JI].usedIn)),
                    wI = II.map(((II, JI) => ({
                      index: JI,
                      usedIn: II.usedIn
                    }))).filter((II => {
                      let {
                        usedIn: JI
                      } = II;
                      return void 0 !== JI
                    })).sort(((II, JI) => gI(II.index) - gI(JI.index) || JI.index - II.index)),
                    MI = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let pI = 0; pI < wI.length; pI++) {
                    const iI = new Set(wI.slice(0, pI).map((II => {
                        let {
                          index: JI
                        } = II;
                        return JI
                      }))),
                      mI = II.map(((II, JI) => {
                        if (void 0 === II.usedIn || iI.has(JI)) return `- ${rI[JI]}`;
                        const pI = EI[JI];
                        return null === pI ? `- ${rI[JI]}, used in: ${II.usedIn}` : `- ${rI[JI]}, used in: ${II.usedIn.replace(/;$/,"")}. So ${pI}`
                      }));
                    if ([MI, ...mI].join("\n").length <= JI) return [MI, ...mI]
                  }
                  const uI = NI(rI, Math.min(JI, iI) - 40, (II => `and ${II} more`));
                  return 0 === uI.length ? [] : [`Constants my code is tuned by: ${YI(uI).join("; ")}.`]
                }(II.constants, Math.max(gI("constants"), Math.min(tI, Math.floor(iI * nI))), gI("constants"))), null !== sI && wI.push(sI), wI
              }
              const OI = /^(.+?) \{ (.*) \}$/;

              function YI(II) {
                const JI = [];
                let iI = null;
                for (const rI of II) {
                  var pI;
                  const II = OI.exec(rI);
                  null === II || (null === (pI = iI) || void 0 === pI ? void 0 : pI.object) !== II[1] ? (iI = null === II ? null : {
                    object: II[1],
                    properties: [II[2]]
                  }, JI.push(rI)) : (iI.properties.push(II[2]), JI[JI.length - 1] = `${iI.object} { ${iI.properties.join(", ")} }`)
                }
                return JI
              }
              const RI = 8, QI = 4, UI = 4, lI = 60;

              function vI(II, JI) {
                var iI, pI, mI;
                const EI = [],
                  gI = JI.slice(0, RI).map((II => {
                    let {
                      eventType: JI,
                      values: iI
                    } = II;
                    const pI = (null !== iI && void 0 !== iI ? iI : []).filter((II => "" !== II)),
                      rI = pI.slice(0, QI).join(", ");
                    return 0 === pI.length ? JI : `${JI} (${rI}${pI.length>QI?", \u2026":""})`
                  })),
                  wI = new Set(JI.map((II => {
                    let {
                      eventType: JI
                    } = II;
                    return JI.toLowerCase()
                  }))),
                  MI = (null !== (iI = null === II || void 0 === II ? void 0 : II.events) && void 0 !== iI ? iI : []).filter((II => II.isLiteralType && !wI.has(II.eventType.toLowerCase()))).map((II => II.eventType)),
                  xI = [...gI, ...new Set(MI)].slice(0, RI + 2);
                xI.length > 0 && EI.push(`- Logs these custom events: ${xI.join(", ")}.`);
                const kI = (0, rI.x)(II);
                if (null !== kI && EI.push(`- When a player joins (onPlayerJoin), my code already ${kI}.`), null !== II && 0 === (null !== (pI = null === (mI = II.messages) || void 0 === mI ? void 0 : mI.length) && void 0 !== pI ? pI : 0)) {
                  const JI = II.playerText.slice(0, UI).map((II => JSON.stringify(uI(II, lI))));
                  JI.length > 0 && EI.push(`- Already shows players messages like ${JI.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return EI
              }
            }, 9640: (II, JI, iI) => {
              iI.d(JI, {
                c: () => wI,
                f: () => KI,
                g: () => LI,
                j: () => gI,
                k: () => rI,
                o: () => EI,
                p: () => eI,
                s: () => uI,
                v: () => kI,
                x: () => MI
              });
              const pI = [{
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
                rI = new Set(pI.map((II => {
                  let {
                    call: JI
                  } = II;
                  return /^api\.(\w+)/.exec(JI)[1]
                }))),
                mI = "Game API calls";

              function EI() {
                return [`${mI}, the only ones your code may use (playerId: the player, as my callback names it):`, ...pI.map((II => {
                  let {
                    call: JI,
                    does: iI
                  } = II;
                  return `- \`${JI}\`: ${iI}`
                }))]
              }

              function gI(II) {
                const JI = II.lastIndexOf(".");
                return -1 === JI ? null : {
                  object: II.slice(0, JI),
                  key: II.slice(JI + 1)
                }
              }

              function wI(II) {
                const JI = new Map;
                for (const {
                    name: mI
                  }
                  of II) {
                  var iI, pI, rI;
                  const II = null !== (iI = null === (pI = gI(mI)) || void 0 === pI ? void 0 : pI.key) && void 0 !== iI ? iI : mI;
                  JI.set(II, (null !== (rI = JI.get(II)) && void 0 !== rI ? rI : 0) + 1)
                }
                return JI
              }

              function MI(II, JI) {
                var iI;
                const pI = null === (iI = gI(II)) || void 0 === iI ? void 0 : iI.key;
                return void 0 !== pI && 1 === JI.get(pI) ? pI : null
              }

              function uI(II) {
                const JI = II.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(JI) ? Number(JI.replace(/_/g, "")) : null
              }

              function xI(II) {
                const {
                  name: JI,
                  value: iI,
                  declaredWith: pI,
                  isOwnLine: rI
                } = II;
                if (void 0 === pI || !0 !== rI || iI.includes("\u2026") || /^["'`]/.test(iI)) return null;
                const mI = gI(JI);
                return null === mI ? `${pI} ${JI} = ${iI}` : `${mI.key}: ${iI},`
              }

              function kI(II) {
                return null === II || void 0 === II ? null : new Map(II.constants.flatMap((II => {
                  const JI = xI(II);
                  return null === JI ? [] : [
                    [II.name, JI]
                  ]
                })))
              }

              function eI(II) {
                const JI = xI(II);
                if (null === JI) return null;
                const iI = gI(II.name);
                return `current line \`${JI}\`${null===iI?"":` inside \`${iI.object}\``}`
              }
              const PI = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                DI = 200;

              function LI(II) {
                const JI = II.length > DI ? null : PI.exec(II.trim());
                return null === JI ? null : {
                  path: JI[2],
                  value: JI[3].trim()
                }
              }
              const XI = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                HI = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                qI = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                hI = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                ZI = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function KI(II, JI, iI, pI) {
                var rI, mI, EI;
                let wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const MI = II.split("\n").filter((II => "" !== II.trim())),
                  uI = 1 === MI.length ? MI[0].trim() : "",
                  xI = uI.length > DI ? null : PI.exec(uI);
                if (null === xI) return {
                  code: II,
                  where: JI
                };
                const [, kI, eI, LI] = xI, KI = gI(eI), cI = null !== (rI = null === KI || void 0 === KI ? void 0 : KI.key) && void 0 !== rI ? rI : eI, nI = `${cI}: ${LI.trim()},`, CI = null === JI || null === (mI = qI.exec(JI)) || void 0 === mI ? void 0 : mI[1];
                if (null !== KI && void 0 !== CI && !yI(CI, KI.object)) return {
                  code: II,
                  where: JI
                };
                if (null !== JI && (null === (EI = XI.exec(JI)) || void 0 === EI ? void 0 : EI[1]) === cI) return {
                  code: nI,
                  where: JI
                };
                const FI = null === JI ? null : HI.exec(JI);
                if (null === KI && void 0 === kI && (null === FI || void 0 === FI ? void 0 : FI[2]) === eI) return {
                  code: `${FI[1]} ${eI} = ${LI.trim()}`,
                  where: JI
                };
                if (null === KI || !0 !== (null === iI || void 0 === iI ? void 0 : iI.has(eI))) return {
                  code: II,
                  where: JI
                };
                if (!(null === JI || /\breplace the line\b/i.test(JI) || [...JI.matchAll(ZI)].some((II => {
                    let [JI] = II;
                    return yI(JI, KI.object)
                  })))) return {
                  code: II,
                  where: JI
                };
                const NI = null === wI || void 0 === wI ? void 0 : wI.get(eI),
                  AI = null === JI ? null : hI.exec(JI),
                  VI = void 0 !== NI && NI.startsWith(`${cI}:`) ? NI : null !== AI && AI[1] === eI ? `${cI}: ${AI[2].trim()},` : null;
                return null !== VI ? {
                  code: nI,
                  where: `${pI("Replace the line")} \`${VI}\` ${pI("inside")} \`${KI.object}\``
                } : {
                  code: nI,
                  where: void 0 === CI ? `${pI("Replace the line starting")} \`${cI}:\` ${pI("inside")} \`${KI.object}\`` : JI
                }
              }

              function yI(II, JI) {
                return II === JI || JI.startsWith(`${II}.`)
              }
            }, 9581: (II, JI, iI) => {
              iI.d(JI, {
                B: () => hI,
                F: () => KI,
                H: () => LI,
                L: () => qI,
                M: () => ZI,
                O: () => HI,
                R: () => xI,
                U: () => MI,
                Y: () => eI,
                d: () => PI,
                h: () => gI,
                k: () => EI,
                l: () => DI,
                n: () => kI,
                r: () => uI,
                t: () => mI,
                x: () => rI
              });
              var pI = iI(7935);
              const rI = 2e3,
                mI = 2e4;

              function EI(II) {
                return II.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function gI(II) {
                return II.replace(/\$/g, "\\$")
              }
              const wI = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function MI(II, JI) {
                wI.lastIndex = JI;
                const iI = wI.exec(II);
                return iI.index + iI[0].length
              }

              function uI(II) {
                return (0, pI.r)(II, /\s+/g, (0, pI.n)(".!?")).flatMap((II => II.split("\n")))
              }

              function xI(II, JI) {
                let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
                const pI = [...II.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((II => II.index)),
                  rI = pI.filter((II => II < JI)),
                  mI = pI.find((II => II >= iI));
                return [0 === rI.length ? 0 : rI.at(-1) + 1, void 0 === mI ? II.length : mI + 1]
              }

              function kI(II, JI) {
                const iI = II.charCodeAt(JI - 1);
                return II.slice(0, JI > 0 && JI < II.length && iI >= 55296 && iI <= 56319 ? JI - 1 : JI)
              }

              function eI(II, JI) {
                return `${JI}${II.replace(/\\/g,"\\\\").split(JI).join(`\\${JI}`)}${JI}`
              }

              function PI(II) {
                return II.charAt(0).toUpperCase() + II.slice(1)
              }

              function DI(II) {
                return Math.round(II).toLocaleString("en-US")
              }

              function LI(II) {
                return II.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((II => "" !== II))
              }
              const XI = 3;

              function HI(II, JI) {
                return LI(II).filter((II => II.length >= XI && !/\d/.test(II))).map((II => `${II} ${JI}`))
              }

              function qI(II) {
                return II.split(/[\s:_]+/).filter((II => "" !== II)).map(EI).join("[`:_\\s]+")
              }

              function hI(II) {
                return LI(II.split(".").pop())
              }

              function ZI(II) {
                return II.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function KI(II) {
                let JI = null;
                return () => {
                  const iI = JI ??= II();
                  return iI.catch((() => {
                    JI === iI && (JI = null)
                  })), iI
                }
              }
            }
          };
          Object.freeze(modules);
          for (const II in modules) Object.freeze(modules[II]);