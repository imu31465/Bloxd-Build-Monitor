export const id = 162;
export const ids = [162];
export const modules = {
    9281: (DD, JD, FD) => {
      FD.d(JD, {
        A: () => hD,
        D: () => TD,
        c: () => ED,
        f: () => pD,
        j: () => tD,
        l: () => CD,
        m: () => RD,
        p: () => GD,
        t: () => jD,
        x: () => uD
      });
      var kD = FD(9217),
        sD = FD(9289);
      const UD = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        xD = new Set(["giveItem", "applyEffect"]);

      function dD(DD) {
        return DD.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function uD(DD, JD) {
        const FD = [];
        let kD = 0,
          sD = null,
          UD = JD;
        for (let xD = JD; xD < DD.length; xD++) {
          const JD = DD[xD];
          if (null !== sD) "\\" === JD ? xD++ : JD === sD && (sD = null);
          else if ('"' === JD || "'" === JD || "`" === JD) sD = JD;
          else if ("([{".includes(JD)) kD++;
          else if (")]}".includes(JD)) {
            if (0 === kD) return FD.push(DD.slice(UD, xD).trim()), FD;
            kD--
          } else "," === JD && 0 === kD && (FD.push(DD.slice(UD, xD).trim()), UD = xD + 1)
        }
        return null
      }

      function pD(DD, JD) {
        var FD, kD, sD, UD;
        const xD = null !== (FD = null !== (kD = null === (sD = /^\[\s*(.*?)\s*\]$/.exec(null !== DD && void 0 !== DD ? DD : "")) || void 0 === sD ? void 0 : sD[1]) && void 0 !== kD ? kD : DD) && void 0 !== FD ? FD : "",
          dD = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(xD);
        return null !== dD ? dD[2] : null !== (UD = JD.get(xD)) && void 0 !== UD ? UD : null
      }

      function zD(DD) {
        const JD = /\bapi\.\w+\s*\(/.exec(DD);
        return null === JD ? null : uD(DD, JD.index + JD[0].length)
      }

      function jD(DD, JD, FD, kD) {
        var sD, UD;
        const xD = null === (sD = zD(JD)) || void 0 === sD ? void 0 : sD[0];
        if (void 0 === DD || void 0 === xD) return !1;
        if (DD.replace(/\s+/g, "") === xD.replace(/\s+/g, "")) return !0;
        const dD = null === (UD = kD.callbacks.find((DD => {
            let {
              name: JD
            } = DD;
            return JD === FD
          }))) || void 0 === UD ? void 0 : UD.params,
          uD = (null !== dD && void 0 !== dD ? dD : []).filter((DD => null !== DD && /player|id$|^p$/i.test(DD)));
        return void 0 !== dD && 1 === uD.length
      }

      function tD(DD, JD, FD) {
        let zD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === DD || null === JD || null === FD || void 0 === FD || DD.length > kD.u || /\breplace\b/i.test(JD)) return null;
        const tD = new Set(FD.callbacks.map((DD => {
            let {
              name: JD
            } = DD;
            return JD
          }))),
          eD = [...JD.matchAll(sD.g)].map((DD => {
            let [JD] = DD;
            return JD
          })).filter((DD => tD.has(DD)));
        if (1 !== new Set(eD).size) return null;
        const yD = eD[0],
          hD = HD(FD.constants);
        for (const kD of DD.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var rD;
          const JD = kD[1],
            tD = uD(DD, kD.index + kD[0].length);
          if (null === tD) continue;
          const eD = Object.hasOwn(UD, JD) ? UD[JD] : void 0;
          if (void 0 !== eD) {
            var GD;
            const DD = pD(tD[eD], hD),
              kD = null === DD ? void 0 : (null !== (GD = FD.messages) && void 0 !== GD ? GD : []).find((FD => {
                var kD;
                const UD = void 0 === FD.line || null === (kD = /\bapi\.(\w+)/.exec(FD.line)) || void 0 === kD ? void 0 : kD[1];
                return (0, sD.k)(FD.where) === yD && !FD.text.includes("\u2026") && dD(FD.text) === dD(DD) && (void 0 === UD || UD === JD)
              }));
            var BD;
            if (void 0 !== kD) return {
              where: kD.where,
              line: null !== (BD = kD.line) && void 0 !== BD ? BD : null,
              text: kD.text
            };
            continue
          }
          if (!xD.has(JD)) continue;
          const fD = tD.flatMap((DD => {
              const JD = pD(DD, hD);
              return null === JD ? [] : [JD]
            })),
            nD = 0 === fD.length ? void 0 : (null !== (rD = FD.calls) && void 0 !== rD ? rD : []).find((DD => DD.name === JD && (0, sD.k)(DD.where) === yD && DD.strings.join("\n") === fD.join("\n") && (void 0 === DD.line || jD(tD[0], DD.line, yD, FD)) && (zD || void 0 === DD.line || SD(tD, DD.line, hD, !0))));
          var LD;
          if (void 0 !== nD) return {
            where: nD.where,
            line: null !== (LD = nD.line) && void 0 !== LD ? LD : null,
            text: nD.strings.join(", ")
          }
        }
        return null
      }
      const eD = /^\s*api\.\w+\s*\(/,
        yD = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function hD(DD, JD, FD) {
        if (null === DD || DD.length > kD.u) return null;
        const sD = DD.split("\n"),
          UD = [],
          xD = [];
        let dD = "";
        for (const kD of sD) {
          const DD = rD(kD) && !BD(dD) ? tD(kD, JD, FD) : null;
          null !== DD && LD(kD, DD, FD) ? UD.push({
            line: kD.trim(),
            done: DD
          }) : xD.push(kD), "" === kD.trim() || /^\s*\/\//.test(kD) || (dD = kD)
        }
        const uD = xD.join("\n").trim(),
          pD = uD.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          zD = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(pD);
        return 0 !== UD.length && zD ? {
          code: uD,
          leftOut: UD
        } : null
      }

      function rD(DD) {
        const JD = eD.exec(DD);
        if (null === JD) return !1;
        const FD = GD(DD, JD[0].length);
        return null !== FD && /^\s*;?\s*(?:\/\/.*)?$/.test(DD.slice(FD + 1))
      }

      function GD(DD, JD) {
        let FD = 0,
          kD = null;
        for (let sD = JD; sD < DD.length; sD++) {
          const JD = DD[sD];
          if (null !== kD) "\\" === JD ? sD++ : JD === kD && (kD = null);
          else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
          else if ("([{".includes(JD)) FD++;
          else if (")]}".includes(JD)) {
            if (0 === FD) return sD;
            FD--
          }
        }
        return null
      }

      function BD(DD) {
        const JD = DD.replace(/\/\/.*$/, "").trim();
        return yD.test(JD) && !/[{;]$/.test(JD)
      }

      function LD(DD, JD, FD) {
        var kD, sD;
        if (!xD.has(null !== (kD = YD(DD)) && void 0 !== kD ? kD : "") || null === JD.line) return !0;
        const UD = zD(DD),
          dD = HD(null !== (sD = null === FD || void 0 === FD ? void 0 : FD.constants) && void 0 !== sD ? sD : []);
        return null !== UD && SD(UD, JD.line, dD)
      }

      function SD(DD, JD, FD) {
        var kD, sD;
        let UD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xD = zD(JD);
        if (null === xD) return !1;
        const dD = null !== (kD = fD[null !== (sD = YD(JD)) && void 0 !== sD ? sD : ""]) && void 0 !== kD ? kD : [],
          uD = DD => {
            var JD;
            return null !== (JD = pD(DD, FD)) && void 0 !== JD ? JD : DD.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let zD = 1; zD < Math.max(DD.length, xD.length); zD++) {
          var jD, tD;
          const JD = null !== (jD = DD[zD]) && void 0 !== jD ? jD : dD[zD],
            kD = null !== (tD = xD[zD]) && void 0 !== tD ? tD : dD[zD];
          if (void 0 === JD || void 0 === kD) return !1;
          if ((!UD || null === pD(JD, FD)) && uD(JD) !== uD(kD)) return !1
        }
        return !0
      }
      const fD = {
          giveItem: [void 0, void 0, "1"]
        },
        nD = {
          giveItem: 1,
          applyEffect: 1
        },
        qD = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        ID = /`([^`\n]+)`/g,
        cD = 1e3;

      function CD(DD, JD) {
        if (null === JD || void 0 === JD || DD.length > cD || !DD.includes("api.")) return null;
        const FD = new Set([...DD.matchAll(sD.g)].map((DD => {
          let [JD] = DD;
          return JD
        })));
        if (FD.size > 1 || 0 === FD.size && !qD.test(DD)) return null;
        const kD = 1 === FD.size ? [...FD][0] : "onPlayerJoin",
          UD = HD(JD.constants);
        for (const [, zD] of DD.matchAll(ID))
          for (const DD of zD.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var xD;
            const FD = DD[1],
              jD = Object.hasOwn(nD, FD) ? nD[FD] : void 0,
              tD = void 0 === jD ? null : uD(zD, DD.index + DD[0].length),
              eD = null === tD || void 0 === jD ? null : pD(tD[jD], UD);
            if (null === eD) continue;
            const yD = (null !== (xD = JD.calls) && void 0 !== xD ? xD : []).find((DD => {
              var JD;
              return DD.name === FD && (0, sD.k)(DD.where) === kD && (null === (JD = DD.strings[0]) || void 0 === JD ? void 0 : JD.trim().toLowerCase()) === eD.trim().toLowerCase()
            }));
            var dD;
            if (void 0 !== yD) return {
              where: yD.where,
              line: null !== (dD = yD.line) && void 0 !== dD ? dD : null,
              text: yD.strings[0]
            }
          }
        return null
      }
      const ZD = 4,
        VD = 2,
        bD = 50;

      function TD(DD) {
        var JD, FD;
        if (null === DD || void 0 === DD) return null;
        const kD = (null !== (JD = DD.calls) && void 0 !== JD ? JD : []).flatMap((DD => {
            let {
              name: JD,
              strings: FD,
              where: kD
            } = DD;
            return "onPlayerJoin" !== (0, sD.k)(kD) || void 0 === FD[0] ? [] : "giveItem" === JD ? [FD[0]] : "applyEffect" === JD ? [`the ${FD[0]} effect`] : []
          })),
          UD = (null !== (FD = DD.messages) && void 0 !== FD ? FD : []).filter((DD => {
            let {
              where: JD
            } = DD;
            return "onPlayerJoin" === (0, sD.k)(JD)
          })).slice(0, VD).map((DD => {
            let {
              text: JD
            } = DD;
            return JSON.stringify(JD.length > bD ? `${JD.slice(0,bD-1).trimEnd()}\u2026` : JD)
          })),
          xD = [...new Set(kD)].slice(0, ZD),
          dD = [...0 === xD.length ? [] : [`gives ${iD(xD)}`], ...0 === UD.length ? [] : [`says ${iD(UD)}`]];
        return 0 === dD.length ? null : dD.join(", and ")
      }

      function iD(DD) {
        var JD;
        return DD.length <= 1 ? null !== (JD = DD[0]) && void 0 !== JD ? JD : "" : `${DD.slice(0,-1).join(", ")} and ${DD[DD.length-1]}`
      }
      const mD = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function KD(DD) {
        return new Set(DD.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((DD => "" === DD || mD.has(DD) ? [] : /^(?:minutes?|mins?)$/.test(DD) ? ["min"] : /^(?:seconds?|secs?)$/.test(DD) ? ["sec"] : [DD.length > 3 && DD.endsWith("s") && !DD.endsWith("ss") ? DD.slice(0, -1) : DD])))
      }

      function ED(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kD = KD(DD),
          sD = KD(JD);
        return kD.size >= 2 && kD.size >= FD * sD.size && [...kD].every((DD => sD.has(DD)))
      }

      function YD(DD) {
        var JD, FD;
        return void 0 === DD ? null : null !== (JD = null === (FD = /\bapi\.(\w+)/.exec(DD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : null
      }
      const MD = .7,
        ND = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        aD = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function RD(DD, JD, FD, xD, zD) {
        var jD, eD;
        if (null === DD || null === JD || null === zD || void 0 === zD || DD.length > kD.u) return null;
        const yD = (null !== (jD = zD.messages) && void 0 !== jD ? jD : []).filter((DD => !DD.text.includes("\u2026"))),
          hD = HD(zD.constants),
          rD = [];
        for (const kD of DD.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const JD = kD[1],
            FD = Object.hasOwn(UD, JD) ? UD[JD] : void 0,
            sD = void 0 === FD ? null : uD(DD, kD.index + kD[0].length),
            xD = null === sD || void 0 === FD ? null : pD(sD[FD], hD);
          null !== xD && rD.push({
            name: JD,
            text: xD
          })
        }
        if (/\breplace\b/i.test(JD)) {
          var GD, BD, LD;
          const DD = null === (GD = /`([^`\n]+)`/.exec(JD)) || void 0 === GD || null === (BD = GD[1]) || void 0 === BD ? void 0 : BD.replace(/\s+/g, " ").trim(),
            FD = void 0 === DD ? void 0 : yD.find((JD => void 0 !== JD.line && JD.line.replace(/\s+/g, " ").trim() === DD));
          return void 0 !== FD && 1 === rD.length && YD(FD.line) === rD[0].name && ED(rD[0].text, FD.text, MD) && dD(rD[0].text) !== dD(FD.text) ? {
            kind: "sameWords",
            where: FD.where,
            line: null !== (LD = FD.line) && void 0 !== LD ? LD : null,
            text: FD.text
          } : null
        }
        const SD = new Set(zD.callbacks.map((DD => {
            let {
              name: JD
            } = DD;
            return JD
          }))),
          fD = new Set([...JD.matchAll(sD.g)].map((DD => {
            let [JD] = DD;
            return JD
          })).filter((DD => SD.has(DD))));
        if (1 !== fD.size) return null;
        const nD = [...fD][0],
          qD = yD.filter((DD => (0, sD.k)(DD.where) === nD));
        for (const {
            name: kD,
            text: sD
          }
          of rD) {
          const DD = qD.find((DD => YD(DD.line) === kD && ED(sD, DD.text) && dD(sD) !== dD(DD.text)));
          var ID;
          if (void 0 !== DD) return {
            kind: "sameWords",
            where: DD.where,
            line: null !== (ID = DD.line) && void 0 !== ID ? ID : null,
            text: DD.text
          }
        }
        const cD = qD.find((DD => void 0 !== DD.line && /\bapi\.sendMessage\b/.test(DD.line))),
          CD = ND.test(`${null!==FD&&void 0!==FD?FD:""}\n${xD}`);
        var ZD;
        if ("onPlayerJoin" === nD && void 0 !== cD && CD && rD.some((DD => {
            let {
              name: JD
            } = DD;
            return "sendMessage" === JD
          }))) return {
          kind: "secondMessage",
          where: cD.where,
          line: null !== (ZD = cD.line) && void 0 !== ZD ? ZD : null,
          text: cD.text
        };
        const VD = (null !== (eD = zD.calls) && void 0 !== eD ? eD : []).filter((DD => "giveItem" === DD.name && (0, sD.k)(DD.where) === nD && void 0 !== DD.strings[0]));
        return aD.test(null !== FD && void 0 !== FD ? FD : "") && DD.split("\n").some((DD => /\bapi\.giveItem\s*\(/.test(DD) && null !== tD(DD, JD, zD, !0))) && VD.length > 0 ? {
          kind: "gives",
          where: nD,
          items: [...new Set(VD.map((DD => DD.strings[0])))]
        } : null
      }

      function HD(DD) {
        return new Map(DD.flatMap((DD => {
          var JD;
          let {
            name: FD,
            value: kD
          } = DD;
          const sD = null === (JD = /^(["'`])(.*)\1$/.exec(kD)) || void 0 === JD ? void 0 : JD[2];
          return void 0 === sD ? [] : [
            [FD, sD]
          ]
        })))
      }
    },
    9289: (DD, JD, FD) => {
      FD.d(JD, {
        e: () => sD,
        g: () => kD,
        k: () => UD,
        o: () => xD,
        r: () => dD
      });
      const kD = /\b(?:on[A-Z]\w*|tick)\b/g,
        sD = /tick|loop|update/i;

      function UD(DD) {
        return DD.split(" > ")[0].trim()
      }

      function xD(DD) {
        return DD.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((DD => DD.split(">").map((DD => DD.trim()))))
      }

      function dD(DD) {
        var JD;
        const FD = DD.trim(),
          kD = null === (JD = /^\((.*)\)$/.exec(FD)) || void 0 === JD ? void 0 : JD[1];
        if (void 0 === kD) return FD;
        let sD = 0;
        for (const UD of kD)
          if (sD += "(" === UD ? 1 : ")" === UD ? -1 : 0, sD < 0) return FD;
        return kD.trim()
      }
    },
    9274: (DD, JD, FD) => {
      FD.d(JD, {
        c: () => cD,
        f: () => CD
      });
      var kD = FD(9217),
        sD = FD(7627);
      const UD = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        xD = /(<=|>=|<|>)\s*$/,
        dD = /^\s*(<=|>=|<|>)(?![<>=])/,
        uD = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        pD = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        zD = 50,
        jD = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function tD(DD) {
        return UD.test(DD.split(".").pop())
      }

      function eD(DD, JD, FD) {
        let kD = 0,
          sD = JD;
        for (; sD >= 0 && sD < DD.length; sD += FD) {
          const JD = DD[sD],
            UD = 1 === FD ? ")]}" : "([{";
          if ((1 === FD ? "([{" : ")]}").includes(JD)) kD++;
          else if (UD.includes(JD)) {
            if (0 === kD) break;
            kD--
          } else if (0 === kD) {
            const kD = 1 === FD ? DD.slice(sD, sD + 2) : DD.slice(sD - 1, sD + 1),
              UD = ">" === JD && "=" === DD[sD - 1];
            if ("&&" === kD || "||" === kD || "?:,;".includes(JD) || "=" === JD && "<=" !== kD && ">=" !== kD || UD) break;
            if ("!" === JD && -1 === FD && "=" !== DD[sD + 1]) return null
          }
        }
        const UD = (1 === FD ? DD.slice(JD, sD) : DD.slice(sD + 1, JD + 1)).trim();
        return "" === UD || UD.includes("\u2026") || 0 !== kD ? null : UD
      }
      const yD = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        hD = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        rD = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        GD = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function BD(DD) {
        return DD.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function LD(DD) {
        const JD = BD(DD);
        return /^(?:cost|price)$/.test(JD.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(JD[0]) || /^(?:needed|required)$/.test(JD.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const SD = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const fD = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        nD = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function qD(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (JD.length > zD) return null;
        if (kD) return {
          hint: `a bigger ${DD} makes \`${JD}\` true later, so it lasts longer`,
          ...yD
        };
        const dD = `a bigger ${DD} makes \`${JD}\` true ${FD?"more":"less"} often`,
          uD = function(DD, JD, FD, kD) {
            var sD, UD;
            if (null === JD || ! function(DD) {
                const JD = BD(DD);
                return JD.includes("void") || JD.includes("height") || "y" === JD.at(-1) && JD.some((DD => nD.test(DD)))
              }(DD) || !fD.test(JD)) return null;
            const [xD, dD] = kD ? ["sooner", "later"] : ["later", "sooner"], uD = null !== FD && /^-?\d+(?:\.\d+)?$/.test(FD.trim()) ? Number(FD) : null, pD = null !== (sD = null === FD || void 0 === FD || null === (UD = FD.trim().split(".")[1]) || void 0 === UD ? void 0 : UD.length) && void 0 !== sD ? sD : 0, zD = DD => Number(((null !== uD && void 0 !== uD ? uD : 0) + DD).toFixed(pD)), jD = null === uD ? "" : ` (${zD(3)} ${xD} than ${uD}, ${zD(-3)} ${dD})`;
            return {
              bigger: `higher = players are caught ${xD}`,
              smaller: `lower = players are caught ${dD}`,
              example: jD
            }
          }(DD, sD, UD, FD !== xD);
        var pD;
        return null === uD ? FD && null !== sD && GD.test(sD) ? {
          hint: dD,
          ...rD
        } : {
          hint: dD,
          ...null !== (pD = LD(DD)) && void 0 !== pD ? pD : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${dD}: ${uD.bigger}${uD.example}`,
          bigger: uD.bigger,
          smaller: uD.smaller
        }
      }

      function ID(DD, JD) {
        const FD = (0, kD.h)(DD);
        if (function(DD, JD) {
            const FD = new RegExp(`^\\s*${(0,kD.h)(DD)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...JD.matchAll(/\bsetTimeout\s*\(/g)].some((DD => {
              const kD = function(DD, JD) {
                let FD = 0,
                  kD = null,
                  sD = -1;
                for (let UD = JD; UD < DD.length; UD++) {
                  const JD = DD[UD];
                  if (null !== kD) "\\" === JD ? UD++ : JD === kD && (kD = null);
                  else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
                  else if ("([{".includes(JD)) FD++;
                  else if (")]}".includes(JD)) {
                    if (0 === FD) return -1 === sD ? null : DD.slice(sD + 1, UD);
                    FD--
                  } else "," === JD && 0 === FD && (sD = UD)
                }
                return null
              }(JD, DD.index + DD[0].length);
              return null !== kD && FD.test(kD)
            }))
          }(DD, JD)) return {
          hint: `a bigger ${DD} makes the wait before it runs longer`,
          ...hD
        };
        const sD = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${FD}(?![\\w$])(?!\\s*[/-])`);
        return tD(DD) && sD.test(JD) ? {
          hint: `a bigger ${DD} makes it last longer`,
          ...yD
        } : null
      }

      function cD(DD, JD) {
        var FD;
        return null !== (FD = function(DD, JD, FD) {
          const UD = `${(0,kD.h)(DD)}(?![\\w$])`,
            zD = DD => (0, sD.g)(DD, new RegExp(UD), sD.q).length > 0;
          for (const kD of (0, sD.g)(JD, new RegExp(UD, "g"), sD.q)) {
            const UD = JD.slice(0, kD.index),
              yD = JD.slice(kD.index + DD.length),
              hD = (0, sD.g)(UD, xD, (0, sD.n)("<>=!"))[0];
            if (void 0 !== hD && uD.test(yD)) {
              const kD = hD[1],
                sD = eD(JD, UD.length - hD[0].length - 1, -1);
              if (null !== sD && !zD(sD)) {
                const JD = kD.startsWith(">") && tD(DD) && jD.test(sD);
                return qD(DD, `${sD} ${kD} ${DD}`, kD.startsWith("<"), JD, sD, FD, SD.test(yD))
              }
            }
            const rD = dD.exec(yD);
            if (null !== rD && pD.test(UD)) {
              const sD = rD[1],
                UD = eD(JD, kD.index + DD.length + rD[0].length, 1);
              if (null !== UD && !zD(UD)) return qD(DD, `${DD} ${sD} ${UD}`, sD.startsWith(">"), !1, UD, FD, SD.test(yD))
            }
          }
          return null
        }(DD, JD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FD ? FD : ID(DD, JD)
      }

      function CD(DD, JD) {
        var FD, kD;
        return null !== (FD = null === (kD = cD(DD, JD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kD ? void 0 : kD.hint) && void 0 !== FD ? FD : null
      }
    },
    9265: (DD, JD, FD) => {
        FD.d(JD, {
          B: () => ED,
          D: () => hD,
          F: () => rD,
          G: () => gD,
          H: () => BD,
          e: () => yD,
          i: () => zD,
          j: () => HD,
          k: () => MD,
          o: () => uD,
          p: () => bD,
          q: () => iD,
          t: () => nD,
          x: () => wD
        });
        var kD = FD(9274),
          sD = FD(9281),
          UD = FD(9296);
        const xD = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          dD = /[\u0000-\u001f\u007f-\u009f]/g;

        function uD(DD, JD) {
          const FD = DD.replace(xD, "").replace(dD, " ").replace(/\s+/g, " ").trim();
          return FD.length > JD ? `${pD(FD,JD-1).trimEnd()}\u2026` : FD
        }

        function pD(DD, JD) {
          const FD = DD.charCodeAt(JD - 1);
          return DD.slice(0, FD >= 55296 && FD <= 56319 ? JD - 1 : JD)
        }

        function zD(DD, JD) {
          return DD.length <= JD ? DD : `${pD(DD,Math.max(0,JD-1))}\u2026`
        }
        const jD = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          tD = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          eD = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function yD(DD) {
          var JD, FD, kD, sD;
          const UD = uD(DD, 1 / 0);
          if ("" === UD) return "empty";
          const xD = null !== (JD = null === (FD = UD.match(jD)) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : 0,
            dD = null !== (kD = null === (sD = UD.match(eD)) || void 0 === sD ? void 0 : sD.length) && void 0 !== kD ? kD : 0;
          return xD > 0 && (tD.test(UD) ? xD >= dD : xD >= 2 && xD > dD) ? "updateNotes" : "description"
        }

        function hD(DD) {
          return `game-text-${DD}`
        }

        function rD() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const GD = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function BD(DD, JD) {
          let FD = JD;
          for (let kD = ""; FD !== kD;) kD = FD, FD = FD.replace(GD, "");
          return `<${DD}>\n${FD}\n</${DD}>`
        }
        const LD = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          SD = .15,
          fD = 100,
          nD = "Messages my game sends";

        function qD(DD) {
          return DD.map((DD => {
                let {
                  text: JD,
                  where: FD,
                  line: kD
                } = DD;
                return void 0 === kD ? `- ${FD}: ${JSON.stringify(zD(JD,fD))}` : `- ${FD}, current line ${sD=kD,sD.includes("`")?`\`\` ${sD} \`\``: `\`${sD}\``
              }
              `;var sD}))}const ID=/[<>*/%+]|-\s*[\w(]|[!=]==?/,cD=.2;function CD(DD){return DD>=1e3?Math.round(DD/100)/10+"k":String(DD)}function ZD(DD,JD){return DD.length>JD?`
              $ {
                pD(DD, JD - 2)
              }
              \u2026.
              `:DD}function VD(DD,JD,FD){const kD=[];let sD=0;for(const[UD,xD]of DD.entries()){const dD=DD.length-UD-1,uD=dD>0?FD(dD).length+1:0;if(sD+xD.length+1+uD>JD){const sD=DD.length-UD;return 0===kD.length&&FD(sD).length>JD?[]:[...kD,FD(sD)]}kD.push(xD),sD+=xD.length+1}return kD}const bD=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),TD=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],iD=Object.fromEntries(TD.map((DD=>{let{callback:JD,params:FD}=DD;return[JD,FD]}))),mD=2;function KD(DD,JD){const FD=[];for(const kD of(null!==JD&&void 0!==JD?JD:[]).slice(0,mD)){if(null===kD)break;FD.push(kD)}return 0===FD.length?DD:`
              $ {
                DD
              }($ {
                FD.join(", ")
              })`}function ED(DD,JD){let FD=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const kD=new Map(DD.callbacks.map((DD=>{let{name:JD,params:FD}=DD;return[JD,FD]}))),sD=[...JD,...kD.keys()].join(" "),UD=TD.filter((DD=>{let{callback:JD,pattern:UD,isOnlyDefined:xD}=DD;return(!FD||"tick"!==JD)&&(kD.has(JD)||!0!==xD&&(void 0===UD||UD.test(sD)))})),xD=MD(DD),dD=UD.map((DD=>{let{callback:JD,action:FD,params:sD}=DD;const UD=kD.has(JD),dD=kD.get(JD),uD=KD(JD,UD?dD:sD),pD=UD&&0===(null===dD||void 0===dD?void 0:dD.length)&&sD.length>0?`, add its parameter$ {
                1 === sD.length ? "" : "s"
              }
              $ {
                sD.join(", ")
              }
              `:"";return`
              $ {
                uD
              }($ {
                  FD
                }
                $ {
                  UD || xD ? "" : ", not in my code yet"
                }
                $ {
                  pD
                })`})),uD=FD?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                dD.join(", ")
              }.$ {
                uD
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const YD=/past \d+k characters|don'
              t parse / ;

              function MD(DD) {
                return DD.omitted.some((DD => YD.test(DD)))
              }
              const ND = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), aD = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, RD = /snapshot|balance|heartbeat|periodic|autosave/i;

              function HD(DD, JD, FD) {
                var kD;
                const sD = (null !== (kD = null === FD || void 0 === FD ? void 0 : FD.events) && void 0 !== kD ? kD : []).filter((JD => JD.isLiteralType && JD.eventType.toLowerCase() === DD.toLowerCase()));
                return sD.length > 0 && sD.every((DD => {
                  let {
                    where: JD,
                    guard: FD
                  } = DD;
                  const kD = JD.split(" > ")[0];
                  return ND.has(kD) || "tick" === JD && (null === FD || aD.test(FD))
                })) ? "timed" : RD.test(DD) || RD.test(JD) ? "named" : null
              }

              function oD(DD) {
                return `fires when: ${DD.where}${null===DD.guard?"":` if ${DD.guard}`}`
              }

              function gD(DD, JD, FD) {
                var sD;
                let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JD.length;
                const dD = DD => Math.floor(FD * LD[DD]),
                  uD = [],
                  pD = DD.sources.map((DD => `${DD.name} (${CD(DD.chars)} characters)`)),
                  jD = `Code: ${CD(DD.totalChars)} characters, ${DD.codeBlockCount} code block${1===DD.codeBlockCount?"":"s"}, ${DD.style}. Largest: ${pD.join(", ")}.`;
                uD.push(ZD(jD, dD("sources")));
                const tD = new Map;
                for (const kD of DD.events) {
                  var eD;
                  const DD = kD.isLiteralType ? kD.eventType : `(${kD.eventType})`;
                  tD.set(DD, [...null !== (eD = tD.get(DD)) && void 0 !== eD ? eD : [], kD])
                }
                const yD = new Map([...tD].map((DD => {
                    let [JD, FD] = DD;
                    return [JD.toLowerCase(), {
                      eventType: JD,
                      events: FD
                    }]
                  }))),
                  hD = new Set;
                let rD = !1;
                const GD = DD => {
                    const JD = tD.has(DD) ? {
                      eventType: DD,
                      events: tD.get(DD)
                    } : yD.get(DD.toLowerCase());
                    return void 0 === JD ? rD = !0 : hD.add(JD.eventType), JD
                  },
                  BD = JD.slice(0, xD).map((DD => {
                    let {
                      eventType: JD
                    } = DD;
                    const FD = GD(JD);
                    return void 0 === FD ? `- ${JD}: not in the current code` : `- ${JD}: ${function(DD){const JD=DD.map(oD),FD=[...new Set(DD.flatMap((DD=>null===DD.numberExpression?[]:[DD.numberExpression])))],kD=[...new Set(DD.flatMap((DD=>null===DD.valueExpression?[]:[DD.valueExpression])))];return[...JD,...kD.length>0?[`value = ${kD.join(" or ")}`]:[],...FD.length>0?[`number = ${FD.join(" or ")}`]:[],...DD.some((DD=>!DD.hasPosition))?[]:["with a position"]].join("; ")}(FD.events)}`
                  }));
                for (const {
                    eventType: kD
                  }
                  of JD.slice(xD)) GD(kD);
                BD.length > 0 && uD.push("Events in my data, and where my code sends them:", ...VD(BD, dD("events"), (DD => `- and ${DD} more`)));
                const TD = [...tD.keys()].filter((DD => !hD.has(DD) && (!rD || tD.get(DD).some((DD => DD.isLiteralType)))));
                if (TD.length > 0) {
                  const DD = `Events my code already sends that my data doesn't show yet, so they are built already: ${TD.join(", ")}.`;
                  uD.push(ZD(DD, dD("codeOnlyEvents")))
                }
                if (DD.analyticsHelpers.length > 0 && uD.push(`My code sends events through its own function${1===DD.analyticsHelpers.length?"":"s"} ${DD.analyticsHelpers.join(", ")}.`), uD.push(DD.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), DD.callbacks.length > 0) {
                  const JD = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${DD.callbacks.map((DD=>{const JD=[bD.get(DD.name),DD.chars>0?`${CD(DD.chars)} characters`:void 0].filter((DD=>void 0!==DD)),FD=KD(DD.name,DD.params);return JD.length>0?`${FD} (${JD.join(", ")})`:FD})).join(", ")}.`;
                  uD.push(ZD(JD, dD("callbacks")))
                } else uD.push("My code defines no game callbacks.");
                const iD = null !== (sD = DD.messages) && void 0 !== sD ? sD : [];
                let mD = dD("playerText");
                if (iD.length > 0) {
                  const DD = [`${nD} players, with where and its current line if known:`, ...VD(qD(iD), Math.floor(FD * SD), (DD => `- and ${DD} more`))];
                  uD.push(...DD), mD -= DD.join("\n").length + 1
                }
                const ED = iD.map((DD => {
                    let {
                      text: JD
                    } = DD;
                    return JD.toLowerCase()
                  })),
                  YD = DD.playerText.filter((DD => {
                    const JD = DD.toLowerCase().trim();
                    return !ED.some((DD => DD.includes(JD)))
                  })).map((DD => `- ${JSON.stringify(zD(DD,fD))}`)),
                  MD = iD.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                YD.length > 0 && mD > MD.length && uD.push(MD, ...VD(YD, mD, (DD => `- and ${DD} more`)));
                const ND = 0 === DD.omitted.length ? null : ZD(`Left out of this summary of my code: ${DD.omitted.join("; ")}.`, dD("notes")),
                  aD = FD - uD.join("\n").length - 1 - (null === ND ? 0 : ND.length + 1);
                return uD.push(... function(DD, JD) {
                  let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD;
                  const sD = DD.map((DD => {
                      let {
                        name: JD,
                        value: FD,
                        declaredWith: kD
                      } = DD;
                      const sD = (0, UD.e)(JD);
                      return null !== sD ? `${sD.object} { ${sD.key}: ${FD} }` : `${void 0===kD?"":`${kD} `}${JD} = ${FD}`
                    })),
                    xD = DD.map((DD => void 0 === DD.usedIn ? null : (0, kD.f)(DD.name, DD.usedIn, DD.value))),
                    dD = JD => null !== xD[JD] ? 2 : Number(ID.test(DD[JD].usedIn)),
                    uD = DD.map(((DD, JD) => ({
                      index: JD,
                      usedIn: DD.usedIn
                    }))).filter((DD => {
                      let {
                        usedIn: JD
                      } = DD;
                      return void 0 !== JD
                    })).sort(((DD, JD) => dD(DD.index) - dD(JD.index) || JD.index - DD.index)),
                    pD = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let kD = 0; kD < uD.length; kD++) {
                    const FD = new Set(uD.slice(0, kD).map((DD => {
                        let {
                          index: JD
                        } = DD;
                        return JD
                      }))),
                      UD = DD.map(((DD, JD) => {
                        if (void 0 === DD.usedIn || FD.has(JD)) return `- ${sD[JD]}`;
                        const kD = xD[JD];
                        return null === kD ? `- ${sD[JD]}, used in: ${DD.usedIn}` : `- ${sD[JD]}, used in: ${DD.usedIn.replace(/;$/,"")}. So ${kD}`
                      }));
                    if ([pD, ...UD].join("\n").length <= JD) return [pD, ...UD]
                  }
                  const zD = VD(sD, Math.min(JD, FD) - 40, (DD => `and ${DD} more`));
                  return 0 === zD.length ? [] : [`Constants my code is tuned by: ${PD(zD).join("; ")}.`]
                }(DD.constants, Math.max(dD("constants"), Math.min(aD, Math.floor(FD * cD))), dD("constants"))), null !== ND && uD.push(ND), uD
              }
              const vD = /^(.+?) \{ (.*) \}$/;

              function PD(DD) {
                const JD = [];
                let FD = null;
                for (const sD of DD) {
                  var kD;
                  const DD = vD.exec(sD);
                  null === DD || (null === (kD = FD) || void 0 === kD ? void 0 : kD.object) !== DD[1] ? (FD = null === DD ? null : {
                    object: DD[1],
                    properties: [DD[2]]
                  }, JD.push(sD)) : (FD.properties.push(DD[2]), JD[JD.length - 1] = `${FD.object} { ${FD.properties.join(", ")} }`)
                }
                return JD
              }
              const lD = 8, OD = 4, QD = 4, XD = 60;

              function wD(DD, JD) {
                var FD, kD, UD;
                const xD = [],
                  dD = JD.slice(0, lD).map((DD => {
                    let {
                      eventType: JD,
                      values: FD
                    } = DD;
                    const kD = (null !== FD && void 0 !== FD ? FD : []).filter((DD => "" !== DD)),
                      sD = kD.slice(0, OD).join(", ");
                    return 0 === kD.length ? JD : `${JD} (${sD}${kD.length>OD?", \u2026":""})`
                  })),
                  uD = new Set(JD.map((DD => {
                    let {
                      eventType: JD
                    } = DD;
                    return JD.toLowerCase()
                  }))),
                  pD = (null !== (FD = null === DD || void 0 === DD ? void 0 : DD.events) && void 0 !== FD ? FD : []).filter((DD => DD.isLiteralType && !uD.has(DD.eventType.toLowerCase()))).map((DD => DD.eventType)),
                  jD = [...dD, ...new Set(pD)].slice(0, lD + 2);
                jD.length > 0 && xD.push(`- Logs these custom events: ${jD.join(", ")}.`);
                const tD = (0, sD.D)(DD);
                if (null !== tD && xD.push(`- When a player joins (onPlayerJoin), my code already ${tD}.`), null !== DD && 0 === (null !== (kD = null === (UD = DD.messages) || void 0 === UD ? void 0 : UD.length) && void 0 !== kD ? kD : 0)) {
                  const JD = DD.playerText.slice(0, QD).map((DD => JSON.stringify(zD(DD, XD))));
                  JD.length > 0 && xD.push(`- Already shows players messages like ${JD.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return xD
              }
            }, 9296: (DD, JD, FD) => {
              FD.d(JD, {
                b: () => uD,
                c: () => nD,
                d: () => rD,
                e: () => dD,
                g: () => sD,
                j: () => xD,
                l: () => eD,
                m: () => zD,
                n: () => tD,
                o: () => pD
              });
              const kD = [{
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
                sD = new Set(kD.map((DD => {
                  let {
                    call: JD
                  } = DD;
                  return /^api\.(\w+)/.exec(JD)[1]
                }))),
                UD = "Game API calls";

              function xD() {
                return [`${UD}, the only ones your code may use (playerId: the player, as my callback names it):`, ...kD.map((DD => {
                  let {
                    call: JD,
                    does: FD
                  } = DD;
                  return `- \`${JD}\`: ${FD}`
                }))]
              }

              function dD(DD) {
                const JD = DD.lastIndexOf(".");
                return -1 === JD ? null : {
                  object: DD.slice(0, JD),
                  key: DD.slice(JD + 1)
                }
              }

              function uD(DD) {
                const JD = new Map;
                for (const {
                    name: UD
                  }
                  of DD) {
                  var FD, kD, sD;
                  const DD = null !== (FD = null === (kD = dD(UD)) || void 0 === kD ? void 0 : kD.key) && void 0 !== FD ? FD : UD;
                  JD.set(DD, (null !== (sD = JD.get(DD)) && void 0 !== sD ? sD : 0) + 1)
                }
                return JD
              }

              function pD(DD, JD) {
                var FD;
                const kD = null === (FD = dD(DD)) || void 0 === FD ? void 0 : FD.key;
                return void 0 !== kD && 1 === JD.get(kD) ? kD : null
              }

              function zD(DD) {
                const JD = DD.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(JD) ? Number(JD.replace(/_/g, "")) : null
              }

              function jD(DD) {
                const {
                  name: JD,
                  value: FD,
                  declaredWith: kD,
                  isOwnLine: sD
                } = DD;
                if (void 0 === kD || !0 !== sD || FD.includes("\u2026") || /^["'`]/.test(FD)) return null;
                const UD = dD(JD);
                return null === UD ? `${kD} ${JD} = ${FD}` : `${UD.key}: ${FD},`
              }

              function tD(DD) {
                return null === DD || void 0 === DD ? null : new Map(DD.constants.flatMap((DD => {
                  const JD = jD(DD);
                  return null === JD ? [] : [
                    [DD.name, JD]
                  ]
                })))
              }

              function eD(DD) {
                const JD = jD(DD);
                if (null === JD) return null;
                const FD = dD(DD.name);
                return `current line \`${JD}\`${null===FD?"":` inside \`${FD.object}\``}`
              }
              const yD = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                hD = 200;

              function rD(DD) {
                const JD = DD.length > hD ? null : yD.exec(DD.trim());
                return null === JD ? null : {
                  path: JD[2],
                  value: JD[3].trim()
                }
              }
              const GD = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                BD = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                LD = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                SD = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                fD = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function nD(DD, JD, FD, kD) {
                var sD, UD, xD;
                let uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const pD = DD.split("\n").filter((DD => "" !== DD.trim())),
                  zD = 1 === pD.length ? pD[0].trim() : "",
                  jD = zD.length > hD ? null : yD.exec(zD);
                if (null === jD) return {
                  code: DD,
                  where: JD
                };
                const [, tD, eD, rD] = jD, nD = dD(eD), ID = null !== (sD = null === nD || void 0 === nD ? void 0 : nD.key) && void 0 !== sD ? sD : eD, cD = `${ID}: ${rD.trim()},`, CD = null === JD || null === (UD = LD.exec(JD)) || void 0 === UD ? void 0 : UD[1];
                if (null !== nD && void 0 !== CD && !qD(CD, nD.object)) return {
                  code: DD,
                  where: JD
                };
                if (null !== JD && (null === (xD = GD.exec(JD)) || void 0 === xD ? void 0 : xD[1]) === ID) return {
                  code: cD,
                  where: JD
                };
                const ZD = null === JD ? null : BD.exec(JD);
                if (null === nD && void 0 === tD && (null === ZD || void 0 === ZD ? void 0 : ZD[2]) === eD) return {
                  code: `${ZD[1]} ${eD} = ${rD.trim()}`,
                  where: JD
                };
                if (null === nD || !0 !== (null === FD || void 0 === FD ? void 0 : FD.has(eD))) return {
                  code: DD,
                  where: JD
                };
                if (!(null === JD || /\breplace the line\b/i.test(JD) || [...JD.matchAll(fD)].some((DD => {
                    let [JD] = DD;
                    return qD(JD, nD.object)
                  })))) return {
                  code: DD,
                  where: JD
                };
                const VD = null === uD || void 0 === uD ? void 0 : uD.get(eD),
                  bD = null === JD ? null : SD.exec(JD),
                  TD = void 0 !== VD && VD.startsWith(`${ID}:`) ? VD : null !== bD && bD[1] === eD ? `${ID}: ${bD[2].trim()},` : null;
                return null !== TD ? {
                  code: cD,
                  where: `${kD("Replace the line")} \`${TD}\` ${kD("inside")} \`${nD.object}\``
                } : {
                  code: cD,
                  where: void 0 === CD ? `${kD("Replace the line starting")} \`${ID}:\` ${kD("inside")} \`${nD.object}\`` : JD
                }
              }

              function qD(DD, JD) {
                return DD === JD || JD.startsWith(`${DD}.`)
              }
            }, 9217: (DD, JD, FD) => {
              FD.d(JD, {
                A: () => nD,
                C: () => rD,
                F: () => LD,
                J: () => fD,
                N: () => BD,
                O: () => jD,
                R: () => pD,
                S: () => eD,
                e: () => yD,
                g: () => dD,
                h: () => xD,
                j: () => hD,
                m: () => tD,
                p: () => zD,
                t: () => UD,
                u: () => sD,
                y: () => SD
              });
              var kD = FD(7627);
              const sD = 2e3,
                UD = 2e4;

              function xD(DD) {
                return DD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function dD(DD) {
                return DD.replace(/\$/g, "\\$")
              }
              const uD = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function pD(DD, JD) {
                uD.lastIndex = JD;
                const FD = uD.exec(DD);
                return FD.index + FD[0].length
              }

              function zD(DD) {
                return (0, kD.z)(DD, /\s+/g, (0, kD.w)(".!?")).flatMap((DD => DD.split("\n")))
              }

              function jD(DD, JD) {
                let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD;
                const kD = [...DD.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((DD => DD.index)),
                  sD = kD.filter((DD => DD < JD)),
                  UD = kD.find((DD => DD >= FD));
                return [0 === sD.length ? 0 : sD.at(-1) + 1, void 0 === UD ? DD.length : UD + 1]
              }

              function tD(DD, JD) {
                const FD = DD.charCodeAt(JD - 1);
                return DD.slice(0, JD > 0 && JD < DD.length && FD >= 55296 && FD <= 56319 ? JD - 1 : JD)
              }

              function eD(DD, JD) {
                return `${JD}${DD.replace(/\\/g,"\\\\").split(JD).join(`\\${JD}`)}${JD}`
              }

              function yD(DD) {
                return DD.charAt(0).toUpperCase() + DD.slice(1)
              }

              function hD(DD) {
                return Math.round(DD).toLocaleString("en-US")
              }

              function rD(DD) {
                return DD.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((DD => "" !== DD))
              }
              const GD = 3;

              function BD(DD, JD) {
                return rD(DD).filter((DD => DD.length >= GD && !/\d/.test(DD))).map((DD => `${DD} ${JD}`))
              }

              function LD(DD) {
                return DD.split(/[\s:_]+/).filter((DD => "" !== DD)).map(xD).join("[`:_\\s]+")
              }

              function SD(DD) {
                return rD(DD.split(".").pop())
              }

              function fD(DD) {
                return DD.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function nD(DD) {
                let JD = null;
                return () => {
                  const FD = JD ??= DD();
                  return FD.catch((() => {
                    JD === FD && (JD = null)
                  })), FD
                }
              }
            }
          };
          Object.freeze(modules);
          for (const DD in modules) Object.freeze(modules[DD]);