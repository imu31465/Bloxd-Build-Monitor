export const id = 167;
export const ids = [167];
export const modules = {
    9441: (OO, DO, MO) => {
      MO.d(DO, {
        d: () => NO,
        f: () => aO,
        j: () => gO,
        k: () => RO,
        l: () => rO,
        m: () => XO,
        n: () => LO,
        p: () => kO,
        r: () => PO,
        t: () => iO
      });
      var TO = MO(9408),
        SO = MO(9448);
      const HO = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        IO = new Set(["giveItem", "applyEffect"]);

      function uO(OO) {
        return OO.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function kO(OO, DO) {
        const MO = [];
        let TO = 0,
          SO = null,
          HO = DO;
        for (let IO = DO; IO < OO.length; IO++) {
          const DO = OO[IO];
          if (null !== SO) "\\" === DO ? IO++ : DO === SO && (SO = null);
          else if ('"' === DO || "'" === DO || "`" === DO) SO = DO;
          else if ("([{".includes(DO)) TO++;
          else if (")]}".includes(DO)) {
            if (0 === TO) return MO.push(OO.slice(HO, IO).trim()), MO;
            TO--
          } else "," === DO && 0 === TO && (MO.push(OO.slice(HO, IO).trim()), HO = IO + 1)
        }
        return null
      }

      function aO(OO, DO) {
        var MO, TO, SO, HO;
        const IO = null !== (MO = null !== (TO = null === (SO = /^\[\s*(.*?)\s*\]$/.exec(null !== OO && void 0 !== OO ? OO : "")) || void 0 === SO ? void 0 : SO[1]) && void 0 !== TO ? TO : OO) && void 0 !== MO ? MO : "",
          uO = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(IO);
        return null !== uO ? uO[2] : null !== (HO = DO.get(IO)) && void 0 !== HO ? HO : null
      }

      function QO(OO) {
        const DO = /\bapi\.\w+\s*\(/.exec(OO);
        return null === DO ? null : kO(OO, DO.index + DO[0].length)
      }

      function LO(OO, DO, MO, TO) {
        var SO, HO;
        const IO = null === (SO = QO(DO)) || void 0 === SO ? void 0 : SO[0];
        if (void 0 === OO || void 0 === IO) return !1;
        if (OO.replace(/\s+/g, "") === IO.replace(/\s+/g, "")) return !0;
        const uO = null === (HO = TO.callbacks.find((OO => {
            let {
              name: DO
            } = OO;
            return DO === MO
          }))) || void 0 === HO ? void 0 : HO.params,
          kO = (null !== uO && void 0 !== uO ? uO : []).filter((OO => null !== OO && /player|id$|^p$/i.test(OO)));
        return void 0 !== uO && 1 === kO.length
      }

      function gO(OO, DO, MO) {
        let QO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === OO || null === DO || null === MO || void 0 === MO || OO.length > TO.x || /\breplace\b/i.test(DO)) return null;
        const gO = new Set(MO.callbacks.map((OO => {
            let {
              name: DO
            } = OO;
            return DO
          }))),
          zO = [...DO.matchAll(SO.g)].map((OO => {
            let [DO] = OO;
            return DO
          })).filter((OO => gO.has(OO)));
        if (1 !== new Set(zO).size) return null;
        const EO = zO[0],
          PO = cO(MO.constants);
        for (const TO of OO.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var xO;
          const DO = TO[1],
            gO = kO(OO, TO.index + TO[0].length);
          if (null === gO) continue;
          const zO = Object.hasOwn(HO, DO) ? HO[DO] : void 0;
          if (void 0 !== zO) {
            var XO;
            const OO = aO(gO[zO], PO),
              TO = null === OO ? void 0 : (null !== (XO = MO.messages) && void 0 !== XO ? XO : []).find((MO => {
                var TO;
                const HO = void 0 === MO.line || null === (TO = /\bapi\.(\w+)/.exec(MO.line)) || void 0 === TO ? void 0 : TO[1];
                return (0, SO.j)(MO.where) === EO && !MO.text.includes("\u2026") && uO(MO.text) === uO(OO) && (void 0 === HO || HO === DO)
              }));
            var pO;
            if (void 0 !== TO) return {
              where: TO.where,
              line: null !== (pO = TO.line) && void 0 !== pO ? pO : null,
              text: TO.text
            };
            continue
          }
          if (!IO.has(DO)) continue;
          const ZO = gO.flatMap((OO => {
              const DO = aO(OO, PO);
              return null === DO ? [] : [DO]
            })),
            KO = 0 === ZO.length ? void 0 : (null !== (xO = MO.calls) && void 0 !== xO ? xO : []).find((OO => OO.name === DO && (0, SO.j)(OO.where) === EO && OO.strings.join("\n") === ZO.join("\n") && (void 0 === OO.line || LO(gO[0], OO.line, EO, MO)) && (QO || void 0 === OO.line || CO(gO, OO.line, PO, !0))));
          var wO;
          if (void 0 !== KO) return {
            where: KO.where,
            line: null !== (wO = KO.line) && void 0 !== wO ? wO : null,
            text: KO.strings.join(", ")
          }
        }
        return null
      }
      const zO = /^\s*api\.\w+\s*\(/,
        EO = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function PO(OO, DO, MO) {
        if (null === OO || OO.length > TO.x) return null;
        const SO = OO.split("\n"),
          HO = [],
          IO = [];
        let uO = "";
        for (const TO of SO) {
          const OO = xO(TO) && !pO(uO) ? gO(TO, DO, MO) : null;
          null !== OO && wO(TO, OO, MO) ? HO.push({
            line: TO.trim(),
            done: OO
          }) : IO.push(TO), "" === TO.trim() || /^\s*\/\//.test(TO) || (uO = TO)
        }
        const kO = IO.join("\n").trim(),
          aO = kO.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          QO = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(aO);
        return 0 !== HO.length && QO ? {
          code: kO,
          leftOut: HO
        } : null
      }

      function xO(OO) {
        const DO = zO.exec(OO);
        if (null === DO) return !1;
        const MO = XO(OO, DO[0].length);
        return null !== MO && /^\s*;?\s*(?:\/\/.*)?$/.test(OO.slice(MO + 1))
      }

      function XO(OO, DO) {
        let MO = 0,
          TO = null;
        for (let SO = DO; SO < OO.length; SO++) {
          const DO = OO[SO];
          if (null !== TO) "\\" === DO ? SO++ : DO === TO && (TO = null);
          else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
          else if ("([{".includes(DO)) MO++;
          else if (")]}".includes(DO)) {
            if (0 === MO) return SO;
            MO--
          }
        }
        return null
      }

      function pO(OO) {
        const DO = OO.replace(/\/\/.*$/, "").trim();
        return EO.test(DO) && !/[{;]$/.test(DO)
      }

      function wO(OO, DO, MO) {
        var TO, SO;
        if (!IO.has(null !== (TO = lO(OO)) && void 0 !== TO ? TO : "") || null === DO.line) return !0;
        const HO = QO(OO),
          uO = cO(null !== (SO = null === MO || void 0 === MO ? void 0 : MO.constants) && void 0 !== SO ? SO : []);
        return null !== HO && CO(HO, DO.line, uO)
      }

      function CO(OO, DO, MO) {
        var TO, SO;
        let HO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const IO = QO(DO);
        if (null === IO) return !1;
        const uO = null !== (TO = ZO[null !== (SO = lO(DO)) && void 0 !== SO ? SO : ""]) && void 0 !== TO ? TO : [],
          kO = OO => {
            var DO;
            return null !== (DO = aO(OO, MO)) && void 0 !== DO ? DO : OO.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let QO = 1; QO < Math.max(OO.length, IO.length); QO++) {
          var LO, gO;
          const DO = null !== (LO = OO[QO]) && void 0 !== LO ? LO : uO[QO],
            TO = null !== (gO = IO[QO]) && void 0 !== gO ? gO : uO[QO];
          if (void 0 === DO || void 0 === TO) return !1;
          if ((!HO || null === aO(DO, MO)) && kO(DO) !== kO(TO)) return !1
        }
        return !0
      }
      const ZO = {
          giveItem: [void 0, void 0, "1"]
        },
        KO = {
          giveItem: 1,
          applyEffect: 1
        },
        UO = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        sO = /`([^`\n]+)`/g,
        AO = 1e3;

      function RO(OO, DO) {
        if (null === DO || void 0 === DO || OO.length > AO || !OO.includes("api.")) return null;
        const MO = new Set([...OO.matchAll(SO.g)].map((OO => {
          let [DO] = OO;
          return DO
        })));
        if (MO.size > 1 || 0 === MO.size && !UO.test(OO)) return null;
        const TO = 1 === MO.size ? [...MO][0] : "onPlayerJoin",
          HO = cO(DO.constants);
        for (const [, QO] of OO.matchAll(sO))
          for (const OO of QO.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var IO;
            const MO = OO[1],
              LO = Object.hasOwn(KO, MO) ? KO[MO] : void 0,
              gO = void 0 === LO ? null : kO(QO, OO.index + OO[0].length),
              zO = null === gO || void 0 === LO ? null : aO(gO[LO], HO);
            if (null === zO) continue;
            const EO = (null !== (IO = DO.calls) && void 0 !== IO ? IO : []).find((OO => {
              var DO;
              return OO.name === MO && (0, SO.j)(OO.where) === TO && (null === (DO = OO.strings[0]) || void 0 === DO ? void 0 : DO.trim().toLowerCase()) === zO.trim().toLowerCase()
            }));
            var uO;
            if (void 0 !== EO) return {
              where: EO.where,
              line: null !== (uO = EO.line) && void 0 !== uO ? uO : null,
              text: EO.strings[0]
            }
          }
        return null
      }
      const jO = 4,
        eO = 2,
        yO = 50;

      function iO(OO) {
        var DO, MO;
        if (null === OO || void 0 === OO) return null;
        const TO = (null !== (DO = OO.calls) && void 0 !== DO ? DO : []).flatMap((OO => {
            let {
              name: DO,
              strings: MO,
              where: TO
            } = OO;
            return "onPlayerJoin" !== (0, SO.j)(TO) || void 0 === MO[0] ? [] : "giveItem" === DO ? [MO[0]] : "applyEffect" === DO ? [`the ${MO[0]} effect`] : []
          })),
          HO = (null !== (MO = OO.messages) && void 0 !== MO ? MO : []).filter((OO => {
            let {
              where: DO
            } = OO;
            return "onPlayerJoin" === (0, SO.j)(DO)
          })).slice(0, eO).map((OO => {
            let {
              text: DO
            } = OO;
            return JSON.stringify(DO.length > yO ? `${DO.slice(0,yO-1).trimEnd()}\u2026` : DO)
          })),
          IO = [...new Set(TO)].slice(0, jO),
          uO = [...0 === IO.length ? [] : [`gives ${YO(IO)}`], ...0 === HO.length ? [] : [`says ${YO(HO)}`]];
        return 0 === uO.length ? null : uO.join(", and ")
      }

      function YO(OO) {
        var DO;
        return OO.length <= 1 ? null !== (DO = OO[0]) && void 0 !== DO ? DO : "" : `${OO.slice(0,-1).join(", ")} and ${OO[OO.length-1]}`
      }
      const WO = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function fO(OO) {
        return new Set(OO.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((OO => "" === OO || WO.has(OO) ? [] : /^(?:minutes?|mins?)$/.test(OO) ? ["min"] : /^(?:seconds?|secs?)$/.test(OO) ? ["sec"] : [OO.length > 3 && OO.endsWith("s") && !OO.endsWith("ss") ? OO.slice(0, -1) : OO])))
      }

      function NO(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const TO = fO(OO),
          SO = fO(DO);
        return TO.size >= 2 && TO.size >= MO * SO.size && [...TO].every((OO => SO.has(OO)))
      }

      function lO(OO) {
        var DO, MO;
        return void 0 === OO ? null : null !== (DO = null === (MO = /\bapi\.(\w+)/.exec(OO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : null
      }
      const dO = .7,
        qO = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        hO = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function rO(OO, DO, MO, IO, QO) {
        var LO, zO;
        if (null === OO || null === DO || null === QO || void 0 === QO || OO.length > TO.x) return null;
        const EO = (null !== (LO = QO.messages) && void 0 !== LO ? LO : []).filter((OO => !OO.text.includes("\u2026"))),
          PO = cO(QO.constants),
          xO = [];
        for (const TO of OO.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const DO = TO[1],
            MO = Object.hasOwn(HO, DO) ? HO[DO] : void 0,
            SO = void 0 === MO ? null : kO(OO, TO.index + TO[0].length),
            IO = null === SO || void 0 === MO ? null : aO(SO[MO], PO);
          null !== IO && xO.push({
            name: DO,
            text: IO
          })
        }
        if (/\breplace\b/i.test(DO)) {
          var XO, pO, wO;
          const OO = null === (XO = /`([^`\n]+)`/.exec(DO)) || void 0 === XO || null === (pO = XO[1]) || void 0 === pO ? void 0 : pO.replace(/\s+/g, " ").trim(),
            MO = void 0 === OO ? void 0 : EO.find((DO => void 0 !== DO.line && DO.line.replace(/\s+/g, " ").trim() === OO));
          return void 0 !== MO && 1 === xO.length && lO(MO.line) === xO[0].name && NO(xO[0].text, MO.text, dO) && uO(xO[0].text) !== uO(MO.text) ? {
            kind: "sameWords",
            where: MO.where,
            line: null !== (wO = MO.line) && void 0 !== wO ? wO : null,
            text: MO.text
          } : null
        }
        const CO = new Set(QO.callbacks.map((OO => {
            let {
              name: DO
            } = OO;
            return DO
          }))),
          ZO = new Set([...DO.matchAll(SO.g)].map((OO => {
            let [DO] = OO;
            return DO
          })).filter((OO => CO.has(OO))));
        if (1 !== ZO.size) return null;
        const KO = [...ZO][0],
          UO = EO.filter((OO => (0, SO.j)(OO.where) === KO));
        for (const {
            name: TO,
            text: SO
          }
          of xO) {
          const OO = UO.find((OO => lO(OO.line) === TO && NO(SO, OO.text) && uO(SO) !== uO(OO.text)));
          var sO;
          if (void 0 !== OO) return {
            kind: "sameWords",
            where: OO.where,
            line: null !== (sO = OO.line) && void 0 !== sO ? sO : null,
            text: OO.text
          }
        }
        const AO = UO.find((OO => void 0 !== OO.line && /\bapi\.sendMessage\b/.test(OO.line))),
          RO = qO.test(`${null!==MO&&void 0!==MO?MO:""}\n${IO}`);
        var jO;
        if ("onPlayerJoin" === KO && void 0 !== AO && RO && xO.some((OO => {
            let {
              name: DO
            } = OO;
            return "sendMessage" === DO
          }))) return {
          kind: "secondMessage",
          where: AO.where,
          line: null !== (jO = AO.line) && void 0 !== jO ? jO : null,
          text: AO.text
        };
        const eO = (null !== (zO = QO.calls) && void 0 !== zO ? zO : []).filter((OO => "giveItem" === OO.name && (0, SO.j)(OO.where) === KO && void 0 !== OO.strings[0]));
        return hO.test(null !== MO && void 0 !== MO ? MO : "") && OO.split("\n").some((OO => /\bapi\.giveItem\s*\(/.test(OO) && null !== gO(OO, DO, QO, !0))) && eO.length > 0 ? {
          kind: "gives",
          where: KO,
          items: [...new Set(eO.map((OO => OO.strings[0])))]
        } : null
      }

      function cO(OO) {
        return new Map(OO.flatMap((OO => {
          var DO;
          let {
            name: MO,
            value: TO
          } = OO;
          const SO = null === (DO = /^(["'`])(.*)\1$/.exec(TO)) || void 0 === DO ? void 0 : DO[2];
          return void 0 === SO ? [] : [
            [MO, SO]
          ]
        })))
      }
    },
    9448: (OO, DO, MO) => {
      MO.d(DO, {
        c: () => SO,
        g: () => TO,
        j: () => HO,
        k: () => IO,
        l: () => uO
      });
      const TO = /\b(?:on[A-Z]\w*|tick)\b/g,
        SO = /tick|loop|update/i;

      function HO(OO) {
        return OO.split(" > ")[0].trim()
      }

      function IO(OO) {
        return OO.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((OO => OO.split(">").map((OO => OO.trim()))))
      }

      function uO(OO) {
        var DO;
        const MO = OO.trim(),
          TO = null === (DO = /^\((.*)\)$/.exec(MO)) || void 0 === DO ? void 0 : DO[1];
        if (void 0 === TO) return MO;
        let SO = 0;
        for (const HO of TO)
          if (SO += "(" === HO ? 1 : ")" === HO ? -1 : 0, SO < 0) return MO;
        return TO.trim()
      }
    },
    9437: (OO, DO, MO) => {
      MO.d(DO, {
        e: () => AO,
        i: () => RO
      });
      var TO = MO(9408),
        SO = MO(7812);
      const HO = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        IO = /(<=|>=|<|>)\s*$/,
        uO = /^\s*(<=|>=|<|>)(?![<>=])/,
        kO = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        aO = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        QO = 50,
        LO = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function gO(OO) {
        return HO.test(OO.split(".").pop())
      }

      function zO(OO, DO, MO) {
        let TO = 0,
          SO = DO;
        for (; SO >= 0 && SO < OO.length; SO += MO) {
          const DO = OO[SO],
            HO = 1 === MO ? ")]}" : "([{";
          if ((1 === MO ? "([{" : ")]}").includes(DO)) TO++;
          else if (HO.includes(DO)) {
            if (0 === TO) break;
            TO--
          } else if (0 === TO) {
            const TO = 1 === MO ? OO.slice(SO, SO + 2) : OO.slice(SO - 1, SO + 1),
              HO = ">" === DO && "=" === OO[SO - 1];
            if ("&&" === TO || "||" === TO || "?:,;".includes(DO) || "=" === DO && "<=" !== TO && ">=" !== TO || HO) break;
            if ("!" === DO && -1 === MO && "=" !== OO[SO + 1]) return null
          }
        }
        const HO = (1 === MO ? OO.slice(DO, SO) : OO.slice(SO + 1, DO + 1)).trim();
        return "" === HO || HO.includes("\u2026") || 0 !== TO ? null : HO
      }
      const EO = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        PO = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        xO = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        XO = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function pO(OO) {
        return OO.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function wO(OO) {
        const DO = pO(OO);
        return /^(?:cost|price)$/.test(DO.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(DO[0]) || /^(?:needed|required)$/.test(DO.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const CO = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const ZO = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        KO = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function UO(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (DO.length > QO) return null;
        if (TO) return {
          hint: `a bigger ${OO} makes \`${DO}\` true later, so it lasts longer`,
          ...EO
        };
        const uO = `a bigger ${OO} makes \`${DO}\` true ${MO?"more":"less"} often`,
          kO = function(OO, DO, MO, TO) {
            var SO, HO;
            if (null === DO || ! function(OO) {
                const DO = pO(OO);
                return DO.includes("void") || DO.includes("height") || "y" === DO.at(-1) && DO.some((OO => KO.test(OO)))
              }(OO) || !ZO.test(DO)) return null;
            const [IO, uO] = TO ? ["sooner", "later"] : ["later", "sooner"], kO = null !== MO && /^-?\d+(?:\.\d+)?$/.test(MO.trim()) ? Number(MO) : null, aO = null !== (SO = null === MO || void 0 === MO || null === (HO = MO.trim().split(".")[1]) || void 0 === HO ? void 0 : HO.length) && void 0 !== SO ? SO : 0, QO = OO => Number(((null !== kO && void 0 !== kO ? kO : 0) + OO).toFixed(aO)), LO = null === kO ? "" : ` (${QO(3)} ${IO} than ${kO}, ${QO(-3)} ${uO})`;
            return {
              bigger: `higher = players are caught ${IO}`,
              smaller: `lower = players are caught ${uO}`,
              example: LO
            }
          }(OO, SO, HO, MO !== IO);
        var aO;
        return null === kO ? MO && null !== SO && XO.test(SO) ? {
          hint: uO,
          ...xO
        } : {
          hint: uO,
          ...null !== (aO = wO(OO)) && void 0 !== aO ? aO : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${uO}: ${kO.bigger}${kO.example}`,
          bigger: kO.bigger,
          smaller: kO.smaller
        }
      }

      function sO(OO, DO) {
        const MO = (0, TO.g)(OO);
        if (function(OO, DO) {
            const MO = new RegExp(`^\\s*${(0,TO.g)(OO)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...DO.matchAll(/\bsetTimeout\s*\(/g)].some((OO => {
              const TO = function(OO, DO) {
                let MO = 0,
                  TO = null,
                  SO = -1;
                for (let HO = DO; HO < OO.length; HO++) {
                  const DO = OO[HO];
                  if (null !== TO) "\\" === DO ? HO++ : DO === TO && (TO = null);
                  else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
                  else if ("([{".includes(DO)) MO++;
                  else if (")]}".includes(DO)) {
                    if (0 === MO) return -1 === SO ? null : OO.slice(SO + 1, HO);
                    MO--
                  } else "," === DO && 0 === MO && (SO = HO)
                }
                return null
              }(DO, OO.index + OO[0].length);
              return null !== TO && MO.test(TO)
            }))
          }(OO, DO)) return {
          hint: `a bigger ${OO} makes the wait before it runs longer`,
          ...PO
        };
        const SO = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${MO}(?![\\w$])(?!\\s*[/-])`);
        return gO(OO) && SO.test(DO) ? {
          hint: `a bigger ${OO} makes it last longer`,
          ...EO
        } : null
      }

      function AO(OO, DO) {
        var MO;
        return null !== (MO = function(OO, DO, MO) {
          const HO = `${(0,TO.g)(OO)}(?![\\w$])`,
            QO = OO => (0, SO.d)(OO, new RegExp(HO), SO.l).length > 0;
          for (const TO of (0, SO.d)(DO, new RegExp(HO, "g"), SO.l)) {
            const HO = DO.slice(0, TO.index),
              EO = DO.slice(TO.index + OO.length),
              PO = (0, SO.d)(HO, IO, (0, SO.k)("<>=!"))[0];
            if (void 0 !== PO && kO.test(EO)) {
              const TO = PO[1],
                SO = zO(DO, HO.length - PO[0].length - 1, -1);
              if (null !== SO && !QO(SO)) {
                const DO = TO.startsWith(">") && gO(OO) && LO.test(SO);
                return UO(OO, `${SO} ${TO} ${OO}`, TO.startsWith("<"), DO, SO, MO, CO.test(EO))
              }
            }
            const xO = uO.exec(EO);
            if (null !== xO && aO.test(HO)) {
              const SO = xO[1],
                HO = zO(DO, TO.index + OO.length + xO[0].length, 1);
              if (null !== HO && !QO(HO)) return UO(OO, `${OO} ${SO} ${HO}`, SO.startsWith(">"), !1, HO, MO, CO.test(EO))
            }
          }
          return null
        }(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== MO ? MO : sO(OO, DO)
      }

      function RO(OO, DO) {
        var MO, TO;
        return null !== (MO = null === (TO = AO(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === TO ? void 0 : TO.hint) && void 0 !== MO ? MO : null
      }
    },
    9432: (OO, DO, MO) => {
        MO.d(DO, {
          A: () => PO,
          C: () => xO,
          D: () => BO,
          F: () => pO,
          c: () => EO,
          g: () => QO,
          j: () => cO,
          l: () => dO,
          p: () => kO,
          q: () => yO,
          r: () => YO,
          u: () => KO,
          v: () => bO,
          x: () => NO
        });
        var TO = MO(9437),
          SO = MO(9441),
          HO = MO(9452);
        const IO = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          uO = /[\u0000-\u001f\u007f-\u009f]/g;

        function kO(OO, DO) {
          const MO = OO.replace(IO, "").replace(uO, " ").replace(/\s+/g, " ").trim();
          return MO.length > DO ? `${aO(MO,DO-1).trimEnd()}\u2026` : MO
        }

        function aO(OO, DO) {
          const MO = OO.charCodeAt(DO - 1);
          return OO.slice(0, MO >= 55296 && MO <= 56319 ? DO - 1 : DO)
        }

        function QO(OO, DO) {
          return OO.length <= DO ? OO : `${aO(OO,Math.max(0,DO-1))}\u2026`
        }
        const LO = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          gO = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          zO = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function EO(OO) {
          var DO, MO, TO, SO;
          const HO = kO(OO, 1 / 0);
          if ("" === HO) return "empty";
          const IO = null !== (DO = null === (MO = HO.match(LO)) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : 0,
            uO = null !== (TO = null === (SO = HO.match(zO)) || void 0 === SO ? void 0 : SO.length) && void 0 !== TO ? TO : 0;
          return IO > 0 && (gO.test(HO) ? IO >= uO : IO >= 2 && IO > uO) ? "updateNotes" : "description"
        }

        function PO(OO) {
          return `game-text-${OO}`
        }

        function xO() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const XO = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function pO(OO, DO) {
          let MO = DO;
          for (let TO = ""; MO !== TO;) TO = MO, MO = MO.replace(XO, "");
          return `<${OO}>\n${MO}\n</${OO}>`
        }
        const wO = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          CO = .15,
          ZO = 100,
          KO = "Messages my game sends";

        function UO(OO) {
          return OO.map((OO => {
                let {
                  text: DO,
                  where: MO,
                  line: TO
                } = OO;
                return void 0 === TO ? `- ${MO}: ${JSON.stringify(QO(DO,ZO))}` : `- ${MO}, current line ${SO=TO,SO.includes("`")?`\`\` ${SO} \`\``: `\`${SO}\``
              }
              `;var SO}))}const sO=/[<>*/%+]|-\s*[\w(]|[!=]==?/,AO=.2;function RO(OO){return OO>=1e3?Math.round(OO/100)/10+"k":String(OO)}function jO(OO,DO){return OO.length>DO?`
              $ {
                aO(OO, DO - 2)
              }
              \u2026.
              `:OO}function eO(OO,DO,MO){const TO=[];let SO=0;for(const[HO,IO]of OO.entries()){const uO=OO.length-HO-1,kO=uO>0?MO(uO).length+1:0;if(SO+IO.length+1+kO>DO){const SO=OO.length-HO;return 0===TO.length&&MO(SO).length>DO?[]:[...TO,MO(SO)]}TO.push(IO),SO+=IO.length+1}return TO}const yO=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),iO=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],YO=Object.fromEntries(iO.map((OO=>{let{callback:DO,params:MO}=OO;return[DO,MO]}))),WO=2;function fO(OO,DO){const MO=[];for(const TO of(null!==DO&&void 0!==DO?DO:[]).slice(0,WO)){if(null===TO)break;MO.push(TO)}return 0===MO.length?OO:`
              $ {
                OO
              }($ {
                MO.join(", ")
              })`}function NO(OO,DO){let MO=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const TO=new Map(OO.callbacks.map((OO=>{let{name:DO,params:MO}=OO;return[DO,MO]}))),SO=[...DO,...TO.keys()].join(" "),HO=iO.filter((OO=>{let{callback:DO,pattern:HO,isOnlyDefined:IO}=OO;return(!MO||"tick"!==DO)&&(TO.has(DO)||!0!==IO&&(void 0===HO||HO.test(SO)))})),IO=dO(OO),uO=HO.map((OO=>{let{callback:DO,action:MO,params:SO}=OO;const HO=TO.has(DO),uO=TO.get(DO),kO=fO(DO,HO?uO:SO),aO=HO&&0===(null===uO||void 0===uO?void 0:uO.length)&&SO.length>0?`, add its parameter$ {
                1 === SO.length ? "" : "s"
              }
              $ {
                SO.join(", ")
              }
              `:"";return`
              $ {
                kO
              }($ {
                  MO
                }
                $ {
                  HO || IO ? "" : ", not in my code yet"
                }
                $ {
                  aO
                })`})),kO=MO?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                uO.join(", ")
              }.$ {
                kO
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const lO=/past \d+k characters|don'
              t parse / ;

              function dO(OO) {
                return OO.omitted.some((OO => lO.test(OO)))
              }
              const qO = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), hO = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, rO = /snapshot|balance|heartbeat|periodic|autosave/i;

              function cO(OO, DO, MO) {
                var TO;
                const SO = (null !== (TO = null === MO || void 0 === MO ? void 0 : MO.events) && void 0 !== TO ? TO : []).filter((DO => DO.isLiteralType && DO.eventType.toLowerCase() === OO.toLowerCase()));
                return SO.length > 0 && SO.every((OO => {
                  let {
                    where: DO,
                    guard: MO
                  } = OO;
                  const TO = DO.split(" > ")[0];
                  return qO.has(TO) || "tick" === DO && (null === MO || hO.test(MO))
                })) ? "timed" : rO.test(OO) || rO.test(DO) ? "named" : null
              }

              function JO(OO) {
                return `fires when: ${OO.where}${null===OO.guard?"":` if ${OO.guard}`}`
              }

              function BO(OO, DO, MO) {
                var SO;
                let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DO.length;
                const uO = OO => Math.floor(MO * wO[OO]),
                  kO = [],
                  aO = OO.sources.map((OO => `${OO.name} (${RO(OO.chars)} characters)`)),
                  LO = `Code: ${RO(OO.totalChars)} characters, ${OO.codeBlockCount} code block${1===OO.codeBlockCount?"":"s"}, ${OO.style}. Largest: ${aO.join(", ")}.`;
                kO.push(jO(LO, uO("sources")));
                const gO = new Map;
                for (const TO of OO.events) {
                  var zO;
                  const OO = TO.isLiteralType ? TO.eventType : `(${TO.eventType})`;
                  gO.set(OO, [...null !== (zO = gO.get(OO)) && void 0 !== zO ? zO : [], TO])
                }
                const EO = new Map([...gO].map((OO => {
                    let [DO, MO] = OO;
                    return [DO.toLowerCase(), {
                      eventType: DO,
                      events: MO
                    }]
                  }))),
                  PO = new Set;
                let xO = !1;
                const XO = OO => {
                    const DO = gO.has(OO) ? {
                      eventType: OO,
                      events: gO.get(OO)
                    } : EO.get(OO.toLowerCase());
                    return void 0 === DO ? xO = !0 : PO.add(DO.eventType), DO
                  },
                  pO = DO.slice(0, IO).map((OO => {
                    let {
                      eventType: DO
                    } = OO;
                    const MO = XO(DO);
                    return void 0 === MO ? `- ${DO}: not in the current code` : `- ${DO}: ${function(OO){const DO=OO.map(JO),MO=[...new Set(OO.flatMap((OO=>null===OO.numberExpression?[]:[OO.numberExpression])))],TO=[...new Set(OO.flatMap((OO=>null===OO.valueExpression?[]:[OO.valueExpression])))];return[...DO,...TO.length>0?[`value = ${TO.join(" or ")}`]:[],...MO.length>0?[`number = ${MO.join(" or ")}`]:[],...OO.some((OO=>!OO.hasPosition))?[]:["with a position"]].join("; ")}(MO.events)}`
                  }));
                for (const {
                    eventType: TO
                  }
                  of DO.slice(IO)) XO(TO);
                pO.length > 0 && kO.push("Events in my data, and where my code sends them:", ...eO(pO, uO("events"), (OO => `- and ${OO} more`)));
                const iO = [...gO.keys()].filter((OO => !PO.has(OO) && (!xO || gO.get(OO).some((OO => OO.isLiteralType)))));
                if (iO.length > 0) {
                  const OO = `Events my code already sends that my data doesn't show yet, so they are built already: ${iO.join(", ")}.`;
                  kO.push(jO(OO, uO("codeOnlyEvents")))
                }
                if (OO.analyticsHelpers.length > 0 && kO.push(`My code sends events through its own function${1===OO.analyticsHelpers.length?"":"s"} ${OO.analyticsHelpers.join(", ")}.`), kO.push(OO.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), OO.callbacks.length > 0) {
                  const DO = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${OO.callbacks.map((OO=>{const DO=[yO.get(OO.name),OO.chars>0?`${RO(OO.chars)} characters`:void 0].filter((OO=>void 0!==OO)),MO=fO(OO.name,OO.params);return DO.length>0?`${MO} (${DO.join(", ")})`:MO})).join(", ")}.`;
                  kO.push(jO(DO, uO("callbacks")))
                } else kO.push("My code defines no game callbacks.");
                const YO = null !== (SO = OO.messages) && void 0 !== SO ? SO : [];
                let WO = uO("playerText");
                if (YO.length > 0) {
                  const OO = [`${KO} players, with where and its current line if known:`, ...eO(UO(YO), Math.floor(MO * CO), (OO => `- and ${OO} more`))];
                  kO.push(...OO), WO -= OO.join("\n").length + 1
                }
                const NO = YO.map((OO => {
                    let {
                      text: DO
                    } = OO;
                    return DO.toLowerCase()
                  })),
                  lO = OO.playerText.filter((OO => {
                    const DO = OO.toLowerCase().trim();
                    return !NO.some((OO => OO.includes(DO)))
                  })).map((OO => `- ${JSON.stringify(QO(OO,ZO))}`)),
                  dO = YO.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                lO.length > 0 && WO > dO.length && kO.push(dO, ...eO(lO, WO, (OO => `- and ${OO} more`)));
                const qO = 0 === OO.omitted.length ? null : jO(`Left out of this summary of my code: ${OO.omitted.join("; ")}.`, uO("notes")),
                  hO = MO - kO.join("\n").length - 1 - (null === qO ? 0 : qO.length + 1);
                return kO.push(... function(OO, DO) {
                  let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO;
                  const SO = OO.map((OO => {
                      let {
                        name: DO,
                        value: MO,
                        declaredWith: TO
                      } = OO;
                      const SO = (0, HO.m)(DO);
                      return null !== SO ? `${SO.object} { ${SO.key}: ${MO} }` : `${void 0===TO?"":`${TO} `}${DO} = ${MO}`
                    })),
                    IO = OO.map((OO => void 0 === OO.usedIn ? null : (0, TO.i)(OO.name, OO.usedIn, OO.value))),
                    uO = DO => null !== IO[DO] ? 2 : Number(sO.test(OO[DO].usedIn)),
                    kO = OO.map(((OO, DO) => ({
                      index: DO,
                      usedIn: OO.usedIn
                    }))).filter((OO => {
                      let {
                        usedIn: DO
                      } = OO;
                      return void 0 !== DO
                    })).sort(((OO, DO) => uO(OO.index) - uO(DO.index) || DO.index - OO.index)),
                    aO = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let TO = 0; TO < kO.length; TO++) {
                    const MO = new Set(kO.slice(0, TO).map((OO => {
                        let {
                          index: DO
                        } = OO;
                        return DO
                      }))),
                      HO = OO.map(((OO, DO) => {
                        if (void 0 === OO.usedIn || MO.has(DO)) return `- ${SO[DO]}`;
                        const TO = IO[DO];
                        return null === TO ? `- ${SO[DO]}, used in: ${OO.usedIn}` : `- ${SO[DO]}, used in: ${OO.usedIn.replace(/;$/,"")}. So ${TO}`
                      }));
                    if ([aO, ...HO].join("\n").length <= DO) return [aO, ...HO]
                  }
                  const QO = eO(SO, Math.min(DO, MO) - 40, (OO => `and ${OO} more`));
                  return 0 === QO.length ? [] : [`Constants my code is tuned by: ${FO(QO).join("; ")}.`]
                }(OO.constants, Math.max(uO("constants"), Math.min(hO, Math.floor(MO * AO))), uO("constants"))), null !== qO && kO.push(qO), kO
              }
              const mO = /^(.+?) \{ (.*) \}$/;

              function FO(OO) {
                const DO = [];
                let MO = null;
                for (const SO of OO) {
                  var TO;
                  const OO = mO.exec(SO);
                  null === OO || (null === (TO = MO) || void 0 === TO ? void 0 : TO.object) !== OO[1] ? (MO = null === OO ? null : {
                    object: OO[1],
                    properties: [OO[2]]
                  }, DO.push(SO)) : (MO.properties.push(OO[2]), DO[DO.length - 1] = `${MO.object} { ${MO.properties.join(", ")} }`)
                }
                return DO
              }
              const tO = 8, oO = 4, vO = 4, VO = 60;

              function bO(OO, DO) {
                var MO, TO, HO;
                const IO = [],
                  uO = DO.slice(0, tO).map((OO => {
                    let {
                      eventType: DO,
                      values: MO
                    } = OO;
                    const TO = (null !== MO && void 0 !== MO ? MO : []).filter((OO => "" !== OO)),
                      SO = TO.slice(0, oO).join(", ");
                    return 0 === TO.length ? DO : `${DO} (${SO}${TO.length>oO?", \u2026":""})`
                  })),
                  kO = new Set(DO.map((OO => {
                    let {
                      eventType: DO
                    } = OO;
                    return DO.toLowerCase()
                  }))),
                  aO = (null !== (MO = null === OO || void 0 === OO ? void 0 : OO.events) && void 0 !== MO ? MO : []).filter((OO => OO.isLiteralType && !kO.has(OO.eventType.toLowerCase()))).map((OO => OO.eventType)),
                  LO = [...uO, ...new Set(aO)].slice(0, tO + 2);
                LO.length > 0 && IO.push(`- Logs these custom events: ${LO.join(", ")}.`);
                const gO = (0, SO.t)(OO);
                if (null !== gO && IO.push(`- When a player joins (onPlayerJoin), my code already ${gO}.`), null !== OO && 0 === (null !== (TO = null === (HO = OO.messages) || void 0 === HO ? void 0 : HO.length) && void 0 !== TO ? TO : 0)) {
                  const DO = OO.playerText.slice(0, vO).map((OO => JSON.stringify(QO(OO, VO))));
                  DO.length > 0 && IO.push(`- Already shows players messages like ${DO.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return IO
              }
            }, 9452: (OO, DO, MO) => {
              MO.d(DO, {
                b: () => kO,
                e: () => KO,
                i: () => xO,
                m: () => uO,
                p: () => SO,
                r: () => IO,
                s: () => zO,
                t: () => QO,
                w: () => gO,
                z: () => aO
              });
              const TO = [{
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
                SO = new Set(TO.map((OO => {
                  let {
                    call: DO
                  } = OO;
                  return /^api\.(\w+)/.exec(DO)[1]
                }))),
                HO = "Game API calls";

              function IO() {
                return [`${HO}, the only ones your code may use (playerId: the player, as my callback names it):`, ...TO.map((OO => {
                  let {
                    call: DO,
                    does: MO
                  } = OO;
                  return `- \`${DO}\`: ${MO}`
                }))]
              }

              function uO(OO) {
                const DO = OO.lastIndexOf(".");
                return -1 === DO ? null : {
                  object: OO.slice(0, DO),
                  key: OO.slice(DO + 1)
                }
              }

              function kO(OO) {
                const DO = new Map;
                for (const {
                    name: HO
                  }
                  of OO) {
                  var MO, TO, SO;
                  const OO = null !== (MO = null === (TO = uO(HO)) || void 0 === TO ? void 0 : TO.key) && void 0 !== MO ? MO : HO;
                  DO.set(OO, (null !== (SO = DO.get(OO)) && void 0 !== SO ? SO : 0) + 1)
                }
                return DO
              }

              function aO(OO, DO) {
                var MO;
                const TO = null === (MO = uO(OO)) || void 0 === MO ? void 0 : MO.key;
                return void 0 !== TO && 1 === DO.get(TO) ? TO : null
              }

              function QO(OO) {
                const DO = OO.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(DO) ? Number(DO.replace(/_/g, "")) : null
              }

              function LO(OO) {
                const {
                  name: DO,
                  value: MO,
                  declaredWith: TO,
                  isOwnLine: SO
                } = OO;
                if (void 0 === TO || !0 !== SO || MO.includes("\u2026") || /^["'`]/.test(MO)) return null;
                const HO = uO(DO);
                return null === HO ? `${TO} ${DO} = ${MO}` : `${HO.key}: ${MO},`
              }

              function gO(OO) {
                return null === OO || void 0 === OO ? null : new Map(OO.constants.flatMap((OO => {
                  const DO = LO(OO);
                  return null === DO ? [] : [
                    [OO.name, DO]
                  ]
                })))
              }

              function zO(OO) {
                const DO = LO(OO);
                if (null === DO) return null;
                const MO = uO(OO.name);
                return `current line \`${DO}\`${null===MO?"":` inside \`${MO.object}\``}`
              }
              const EO = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                PO = 200;

              function xO(OO) {
                const DO = OO.length > PO ? null : EO.exec(OO.trim());
                return null === DO ? null : {
                  path: DO[2],
                  value: DO[3].trim()
                }
              }
              const XO = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                pO = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                wO = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                CO = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                ZO = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function KO(OO, DO, MO, TO) {
                var SO, HO, IO;
                let kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const aO = OO.split("\n").filter((OO => "" !== OO.trim())),
                  QO = 1 === aO.length ? aO[0].trim() : "",
                  LO = QO.length > PO ? null : EO.exec(QO);
                if (null === LO) return {
                  code: OO,
                  where: DO
                };
                const [, gO, zO, xO] = LO, KO = uO(zO), sO = null !== (SO = null === KO || void 0 === KO ? void 0 : KO.key) && void 0 !== SO ? SO : zO, AO = `${sO}: ${xO.trim()},`, RO = null === DO || null === (HO = wO.exec(DO)) || void 0 === HO ? void 0 : HO[1];
                if (null !== KO && void 0 !== RO && !UO(RO, KO.object)) return {
                  code: OO,
                  where: DO
                };
                if (null !== DO && (null === (IO = XO.exec(DO)) || void 0 === IO ? void 0 : IO[1]) === sO) return {
                  code: AO,
                  where: DO
                };
                const jO = null === DO ? null : pO.exec(DO);
                if (null === KO && void 0 === gO && (null === jO || void 0 === jO ? void 0 : jO[2]) === zO) return {
                  code: `${jO[1]} ${zO} = ${xO.trim()}`,
                  where: DO
                };
                if (null === KO || !0 !== (null === MO || void 0 === MO ? void 0 : MO.has(zO))) return {
                  code: OO,
                  where: DO
                };
                if (!(null === DO || /\breplace the line\b/i.test(DO) || [...DO.matchAll(ZO)].some((OO => {
                    let [DO] = OO;
                    return UO(DO, KO.object)
                  })))) return {
                  code: OO,
                  where: DO
                };
                const eO = null === kO || void 0 === kO ? void 0 : kO.get(zO),
                  yO = null === DO ? null : CO.exec(DO),
                  iO = void 0 !== eO && eO.startsWith(`${sO}:`) ? eO : null !== yO && yO[1] === zO ? `${sO}: ${yO[2].trim()},` : null;
                return null !== iO ? {
                  code: AO,
                  where: `${TO("Replace the line")} \`${iO}\` ${TO("inside")} \`${KO.object}\``
                } : {
                  code: AO,
                  where: void 0 === RO ? `${TO("Replace the line starting")} \`${sO}:\` ${TO("inside")} \`${KO.object}\`` : DO
                }
              }

              function UO(OO, DO) {
                return OO === DO || DO.startsWith(`${OO}.`)
              }
            }, 9408: (OO, DO, MO) => {
              MO.d(DO, {
                D: () => KO,
                F: () => xO,
                G: () => wO,
                I: () => ZO,
                J: () => pO,
                M: () => LO,
                Q: () => aO,
                R: () => zO,
                d: () => EO,
                e: () => uO,
                g: () => IO,
                k: () => PO,
                o: () => gO,
                q: () => QO,
                u: () => HO,
                x: () => SO,
                z: () => CO
              });
              var TO = MO(7812);
              const SO = 2e3,
                HO = 2e4;

              function IO(OO) {
                return OO.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function uO(OO) {
                return OO.replace(/\$/g, "\\$")
              }
              const kO = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function aO(OO, DO) {
                kO.lastIndex = DO;
                const MO = kO.exec(OO);
                return MO.index + MO[0].length
              }

              function QO(OO) {
                return (0, TO.s)(OO, /\s+/g, (0, TO.n)(".!?")).flatMap((OO => OO.split("\n")))
              }

              function LO(OO, DO) {
                let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO;
                const TO = [...OO.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((OO => OO.index)),
                  SO = TO.filter((OO => OO < DO)),
                  HO = TO.find((OO => OO >= MO));
                return [0 === SO.length ? 0 : SO.at(-1) + 1, void 0 === HO ? OO.length : HO + 1]
              }

              function gO(OO, DO) {
                const MO = OO.charCodeAt(DO - 1);
                return OO.slice(0, DO > 0 && DO < OO.length && MO >= 55296 && MO <= 56319 ? DO - 1 : DO)
              }

              function zO(OO, DO) {
                return `${DO}${OO.replace(/\\/g,"\\\\").split(DO).join(`\\${DO}`)}${DO}`
              }

              function EO(OO) {
                return OO.charAt(0).toUpperCase() + OO.slice(1)
              }

              function PO(OO) {
                return Math.round(OO).toLocaleString("en-US")
              }

              function xO(OO) {
                return OO.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((OO => "" !== OO))
              }
              const XO = 3;

              function pO(OO, DO) {
                return xO(OO).filter((OO => OO.length >= XO && !/\d/.test(OO))).map((OO => `${OO} ${DO}`))
              }

              function wO(OO) {
                return OO.split(/[\s:_]+/).filter((OO => "" !== OO)).map(IO).join("[`:_\\s]+")
              }

              function CO(OO) {
                return xO(OO.split(".").pop())
              }

              function ZO(OO) {
                return OO.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function KO(OO) {
                let DO = null;
                return () => {
                  const MO = DO ??= OO();
                  return MO.catch((() => {
                    DO === MO && (DO = null)
                  })), MO
                }
              }
            }
          };
          Object.freeze(modules);
          for (const OO in modules) Object.freeze(modules[OO]);