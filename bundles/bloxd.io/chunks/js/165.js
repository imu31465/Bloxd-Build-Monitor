export const id = 165;
export const ids = [165];
export const modules = {
    9399: (ww, Pw, Uw) => {
      Uw.d(Pw, {
        A: () => Ew,
        B: () => Bw,
        e: () => iw,
        g: () => Lw,
        j: () => ew,
        n: () => qw,
        q: () => Cw,
        t: () => gw,
        x: () => tw,
        y: () => ow
      });
      var Fw = Uw(9344),
        Dw = Uw(9401);
      const uw = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        jw = new Set(["giveItem", "applyEffect"]);

      function pw(ww) {
        return ww.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function ow(ww, Pw) {
        const Uw = [];
        let Fw = 0,
          Dw = null,
          uw = Pw;
        for (let jw = Pw; jw < ww.length; jw++) {
          const Pw = ww[jw];
          if (null !== Dw) "\\" === Pw ? jw++ : Pw === Dw && (Dw = null);
          else if ('"' === Pw || "'" === Pw || "`" === Pw) Dw = Pw;
          else if ("([{".includes(Pw)) Fw++;
          else if (")]}".includes(Pw)) {
            if (0 === Fw) return Uw.push(ww.slice(uw, jw).trim()), Uw;
            Fw--
          } else "," === Pw && 0 === Fw && (Uw.push(ww.slice(uw, jw).trim()), uw = jw + 1)
        }
        return null
      }

      function Lw(ww, Pw) {
        var Uw, Fw, Dw, uw;
        const jw = null !== (Uw = null !== (Fw = null === (Dw = /^\[\s*(.*?)\s*\]$/.exec(null !== ww && void 0 !== ww ? ww : "")) || void 0 === Dw ? void 0 : Dw[1]) && void 0 !== Fw ? Fw : ww) && void 0 !== Uw ? Uw : "",
          pw = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(jw);
        return null !== pw ? pw[2] : null !== (uw = Pw.get(jw)) && void 0 !== uw ? uw : null
      }

      function Kw(ww) {
        const Pw = /\bapi\.\w+\s*\(/.exec(ww);
        return null === Pw ? null : ow(ww, Pw.index + Pw[0].length)
      }

      function tw(ww, Pw, Uw, Fw) {
        var Dw, uw;
        const jw = null === (Dw = Kw(Pw)) || void 0 === Dw ? void 0 : Dw[0];
        if (void 0 === ww || void 0 === jw) return !1;
        if (ww.replace(/\s+/g, "") === jw.replace(/\s+/g, "")) return !0;
        const pw = null === (uw = Fw.callbacks.find((ww => {
            let {
              name: Pw
            } = ww;
            return Pw === Uw
          }))) || void 0 === uw ? void 0 : uw.params,
          ow = (null !== pw && void 0 !== pw ? pw : []).filter((ww => null !== ww && /player|id$|^p$/i.test(ww)));
        return void 0 !== pw && 1 === ow.length
      }

      function ew(ww, Pw, Uw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ww || null === Pw || null === Uw || void 0 === Uw || ww.length > Fw.t || /\breplace\b/i.test(Pw)) return null;
        const ew = new Set(Uw.callbacks.map((ww => {
            let {
              name: Pw
            } = ww;
            return Pw
          }))),
          Qw = [...Pw.matchAll(Dw.f)].map((ww => {
            let [Pw] = ww;
            return Pw
          })).filter((ww => ew.has(ww)));
        if (1 !== new Set(Qw).size) return null;
        const hw = Qw[0],
          Ew = yw(Uw.constants);
        for (const Fw of ww.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Zw;
          const Pw = Fw[1],
            ew = ow(ww, Fw.index + Fw[0].length);
          if (null === ew) continue;
          const Qw = Object.hasOwn(uw, Pw) ? uw[Pw] : void 0;
          if (void 0 !== Qw) {
            var gw;
            const ww = Lw(ew[Qw], Ew),
              Fw = null === ww ? void 0 : (null !== (gw = Uw.messages) && void 0 !== gw ? gw : []).find((Uw => {
                var Fw;
                const uw = void 0 === Uw.line || null === (Fw = /\bapi\.(\w+)/.exec(Uw.line)) || void 0 === Fw ? void 0 : Fw[1];
                return (0, Dw.h)(Uw.where) === hw && !Uw.text.includes("\u2026") && pw(Uw.text) === pw(ww) && (void 0 === uw || uw === Pw)
              }));
            var Ww;
            if (void 0 !== Fw) return {
              where: Fw.where,
              line: null !== (Ww = Fw.line) && void 0 !== Ww ? Ww : null,
              text: Fw.text
            };
            continue
          }
          if (!jw.has(Pw)) continue;
          const aw = ew.flatMap((ww => {
              const Pw = Lw(ww, Ew);
              return null === Pw ? [] : [Pw]
            })),
            Aw = 0 === aw.length ? void 0 : (null !== (Zw = Uw.calls) && void 0 !== Zw ? Zw : []).find((ww => ww.name === Pw && (0, Dw.h)(ww.where) === hw && ww.strings.join("\n") === aw.join("\n") && (void 0 === ww.line || tw(ew[0], ww.line, hw, Uw)) && (Kw || void 0 === ww.line || sw(ew, ww.line, Ew, !0))));
          var nw;
          if (void 0 !== Aw) return {
            where: Aw.where,
            line: null !== (nw = Aw.line) && void 0 !== nw ? nw : null,
            text: Aw.strings.join(", ")
          }
        }
        return null
      }
      const Qw = /^\s*api\.\w+\s*\(/,
        hw = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Ew(ww, Pw, Uw) {
        if (null === ww || ww.length > Fw.t) return null;
        const Dw = ww.split("\n"),
          uw = [],
          jw = [];
        let pw = "";
        for (const Fw of Dw) {
          const ww = Zw(Fw) && !Ww(pw) ? ew(Fw, Pw, Uw) : null;
          null !== ww && nw(Fw, ww, Uw) ? uw.push({
            line: Fw.trim(),
            done: ww
          }) : jw.push(Fw), "" === Fw.trim() || /^\s*\/\//.test(Fw) || (pw = Fw)
        }
        const ow = jw.join("\n").trim(),
          Lw = ow.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Kw = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Lw);
        return 0 !== uw.length && Kw ? {
          code: ow,
          leftOut: uw
        } : null
      }

      function Zw(ww) {
        const Pw = Qw.exec(ww);
        if (null === Pw) return !1;
        const Uw = gw(ww, Pw[0].length);
        return null !== Uw && /^\s*;?\s*(?:\/\/.*)?$/.test(ww.slice(Uw + 1))
      }

      function gw(ww, Pw) {
        let Uw = 0,
          Fw = null;
        for (let Dw = Pw; Dw < ww.length; Dw++) {
          const Pw = ww[Dw];
          if (null !== Fw) "\\" === Pw ? Dw++ : Pw === Fw && (Fw = null);
          else if ('"' === Pw || "'" === Pw || "`" === Pw) Fw = Pw;
          else if ("([{".includes(Pw)) Uw++;
          else if (")]}".includes(Pw)) {
            if (0 === Uw) return Dw;
            Uw--
          }
        }
        return null
      }

      function Ww(ww) {
        const Pw = ww.replace(/\/\/.*$/, "").trim();
        return hw.test(Pw) && !/[{;]$/.test(Pw)
      }

      function nw(ww, Pw, Uw) {
        var Fw, Dw;
        if (!jw.has(null !== (Fw = kw(ww)) && void 0 !== Fw ? Fw : "") || null === Pw.line) return !0;
        const uw = Kw(ww),
          pw = yw(null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.constants) && void 0 !== Dw ? Dw : []);
        return null !== uw && sw(uw, Pw.line, pw)
      }

      function sw(ww, Pw, Uw) {
        var Fw, Dw;
        let uw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const jw = Kw(Pw);
        if (null === jw) return !1;
        const pw = null !== (Fw = aw[null !== (Dw = kw(Pw)) && void 0 !== Dw ? Dw : ""]) && void 0 !== Fw ? Fw : [],
          ow = ww => {
            var Pw;
            return null !== (Pw = Lw(ww, Uw)) && void 0 !== Pw ? Pw : ww.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Kw = 1; Kw < Math.max(ww.length, jw.length); Kw++) {
          var tw, ew;
          const Pw = null !== (tw = ww[Kw]) && void 0 !== tw ? tw : pw[Kw],
            Fw = null !== (ew = jw[Kw]) && void 0 !== ew ? ew : pw[Kw];
          if (void 0 === Pw || void 0 === Fw) return !1;
          if ((!uw || null === Lw(Pw, Uw)) && ow(Pw) !== ow(Fw)) return !1
        }
        return !0
      }
      const aw = {
          giveItem: [void 0, void 0, "1"]
        },
        Aw = {
          giveItem: 1,
          applyEffect: 1
        },
        lw = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        dw = /`([^`\n]+)`/g,
        Hw = 1e3;

      function qw(ww, Pw) {
        if (null === Pw || void 0 === Pw || ww.length > Hw || !ww.includes("api.")) return null;
        const Uw = new Set([...ww.matchAll(Dw.f)].map((ww => {
          let [Pw] = ww;
          return Pw
        })));
        if (Uw.size > 1 || 0 === Uw.size && !lw.test(ww)) return null;
        const Fw = 1 === Uw.size ? [...Uw][0] : "onPlayerJoin",
          uw = yw(Pw.constants);
        for (const [, Kw] of ww.matchAll(dw))
          for (const ww of Kw.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var jw;
            const Uw = ww[1],
              tw = Object.hasOwn(Aw, Uw) ? Aw[Uw] : void 0,
              ew = void 0 === tw ? null : ow(Kw, ww.index + ww[0].length),
              Qw = null === ew || void 0 === tw ? null : Lw(ew[tw], uw);
            if (null === Qw) continue;
            const hw = (null !== (jw = Pw.calls) && void 0 !== jw ? jw : []).find((ww => {
              var Pw;
              return ww.name === Uw && (0, Dw.h)(ww.where) === Fw && (null === (Pw = ww.strings[0]) || void 0 === Pw ? void 0 : Pw.trim().toLowerCase()) === Qw.trim().toLowerCase()
            }));
            var pw;
            if (void 0 !== hw) return {
              where: hw.where,
              line: null !== (pw = hw.line) && void 0 !== pw ? pw : null,
              text: hw.strings[0]
            }
          }
        return null
      }
      const Mw = 4,
        mw = 2,
        fw = 50;

      function Bw(ww) {
        var Pw, Uw;
        if (null === ww || void 0 === ww) return null;
        const Fw = (null !== (Pw = ww.calls) && void 0 !== Pw ? Pw : []).flatMap((ww => {
            let {
              name: Pw,
              strings: Uw,
              where: Fw
            } = ww;
            return "onPlayerJoin" !== (0, Dw.h)(Fw) || void 0 === Uw[0] ? [] : "giveItem" === Pw ? [Uw[0]] : "applyEffect" === Pw ? [`the ${Uw[0]} effect`] : []
          })),
          uw = (null !== (Uw = ww.messages) && void 0 !== Uw ? Uw : []).filter((ww => {
            let {
              where: Pw
            } = ww;
            return "onPlayerJoin" === (0, Dw.h)(Pw)
          })).slice(0, mw).map((ww => {
            let {
              text: Pw
            } = ww;
            return JSON.stringify(Pw.length > fw ? `${Pw.slice(0,fw-1).trimEnd()}\u2026` : Pw)
          })),
          jw = [...new Set(Fw)].slice(0, Mw),
          pw = [...0 === jw.length ? [] : [`gives ${zw(jw)}`], ...0 === uw.length ? [] : [`says ${zw(uw)}`]];
        return 0 === pw.length ? null : pw.join(", and ")
      }

      function zw(ww) {
        var Pw;
        return ww.length <= 1 ? null !== (Pw = ww[0]) && void 0 !== Pw ? Pw : "" : `${ww.slice(0,-1).join(", ")} and ${ww[ww.length-1]}`
      }
      const Yw = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function Sw(ww) {
        return new Set(ww.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ww => "" === ww || Yw.has(ww) ? [] : /^(?:minutes?|mins?)$/.test(ww) ? ["min"] : /^(?:seconds?|secs?)$/.test(ww) ? ["sec"] : [ww.length > 3 && ww.endsWith("s") && !ww.endsWith("ss") ? ww.slice(0, -1) : ww])))
      }

      function iw(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Fw = Sw(ww),
          Dw = Sw(Pw);
        return Fw.size >= 2 && Fw.size >= Uw * Dw.size && [...Fw].every((ww => Dw.has(ww)))
      }

      function kw(ww) {
        var Pw, Uw;
        return void 0 === ww ? null : null !== (Pw = null === (Uw = /\bapi\.(\w+)/.exec(ww)) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : null
      }
      const xw = .7,
        Gw = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        vw = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function Cw(ww, Pw, Uw, jw, Kw) {
        var tw, Qw;
        if (null === ww || null === Pw || null === Kw || void 0 === Kw || ww.length > Fw.t) return null;
        const hw = (null !== (tw = Kw.messages) && void 0 !== tw ? tw : []).filter((ww => !ww.text.includes("\u2026"))),
          Ew = yw(Kw.constants),
          Zw = [];
        for (const Fw of ww.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const Pw = Fw[1],
            Uw = Object.hasOwn(uw, Pw) ? uw[Pw] : void 0,
            Dw = void 0 === Uw ? null : ow(ww, Fw.index + Fw[0].length),
            jw = null === Dw || void 0 === Uw ? null : Lw(Dw[Uw], Ew);
          null !== jw && Zw.push({
            name: Pw,
            text: jw
          })
        }
        if (/\breplace\b/i.test(Pw)) {
          var gw, Ww, nw;
          const ww = null === (gw = /`([^`\n]+)`/.exec(Pw)) || void 0 === gw || null === (Ww = gw[1]) || void 0 === Ww ? void 0 : Ww.replace(/\s+/g, " ").trim(),
            Uw = void 0 === ww ? void 0 : hw.find((Pw => void 0 !== Pw.line && Pw.line.replace(/\s+/g, " ").trim() === ww));
          return void 0 !== Uw && 1 === Zw.length && kw(Uw.line) === Zw[0].name && iw(Zw[0].text, Uw.text, xw) && pw(Zw[0].text) !== pw(Uw.text) ? {
            kind: "sameWords",
            where: Uw.where,
            line: null !== (nw = Uw.line) && void 0 !== nw ? nw : null,
            text: Uw.text
          } : null
        }
        const sw = new Set(Kw.callbacks.map((ww => {
            let {
              name: Pw
            } = ww;
            return Pw
          }))),
          aw = new Set([...Pw.matchAll(Dw.f)].map((ww => {
            let [Pw] = ww;
            return Pw
          })).filter((ww => sw.has(ww))));
        if (1 !== aw.size) return null;
        const Aw = [...aw][0],
          lw = hw.filter((ww => (0, Dw.h)(ww.where) === Aw));
        for (const {
            name: Fw,
            text: Dw
          }
          of Zw) {
          const ww = lw.find((ww => kw(ww.line) === Fw && iw(Dw, ww.text) && pw(Dw) !== pw(ww.text)));
          var dw;
          if (void 0 !== ww) return {
            kind: "sameWords",
            where: ww.where,
            line: null !== (dw = ww.line) && void 0 !== dw ? dw : null,
            text: ww.text
          }
        }
        const Hw = lw.find((ww => void 0 !== ww.line && /\bapi\.sendMessage\b/.test(ww.line))),
          qw = Gw.test(`${null!==Uw&&void 0!==Uw?Uw:""}\n${jw}`);
        var Mw;
        if ("onPlayerJoin" === Aw && void 0 !== Hw && qw && Zw.some((ww => {
            let {
              name: Pw
            } = ww;
            return "sendMessage" === Pw
          }))) return {
          kind: "secondMessage",
          where: Hw.where,
          line: null !== (Mw = Hw.line) && void 0 !== Mw ? Mw : null,
          text: Hw.text
        };
        const mw = (null !== (Qw = Kw.calls) && void 0 !== Qw ? Qw : []).filter((ww => "giveItem" === ww.name && (0, Dw.h)(ww.where) === Aw && void 0 !== ww.strings[0]));
        return vw.test(null !== Uw && void 0 !== Uw ? Uw : "") && ww.split("\n").some((ww => /\bapi\.giveItem\s*\(/.test(ww) && null !== ew(ww, Pw, Kw, !0))) && mw.length > 0 ? {
          kind: "gives",
          where: Aw,
          items: [...new Set(mw.map((ww => ww.strings[0])))]
        } : null
      }

      function yw(ww) {
        return new Map(ww.flatMap((ww => {
          var Pw;
          let {
            name: Uw,
            value: Fw
          } = ww;
          const Dw = null === (Pw = /^(["'`])(.*)\1$/.exec(Fw)) || void 0 === Pw ? void 0 : Pw[2];
          return void 0 === Dw ? [] : [
            [Uw, Dw]
          ]
        })))
      }
    },
    9401: (ww, Pw, Uw) => {
      Uw.d(Pw, {
        d: () => Dw,
        f: () => Fw,
        h: () => uw,
        j: () => jw,
        m: () => pw
      });
      const Fw = /\b(?:on[A-Z]\w*|tick)\b/g,
        Dw = /tick|loop|update/i;

      function uw(ww) {
        return ww.split(" > ")[0].trim()
      }

      function jw(ww) {
        return ww.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ww => ww.split(">").map((ww => ww.trim()))))
      }

      function pw(ww) {
        var Pw;
        const Uw = ww.trim(),
          Fw = null === (Pw = /^\((.*)\)$/.exec(Uw)) || void 0 === Pw ? void 0 : Pw[1];
        if (void 0 === Fw) return Uw;
        let Dw = 0;
        for (const uw of Fw)
          if (Dw += "(" === uw ? 1 : ")" === uw ? -1 : 0, Dw < 0) return Uw;
        return Fw.trim()
      }
    },
    9393: (ww, Pw, Uw) => {
      Uw.d(Pw, {
        d: () => Hw,
        f: () => qw
      });
      var Fw = Uw(9344),
        Dw = Uw(7866);
      const uw = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        jw = /(<=|>=|<|>)\s*$/,
        pw = /^\s*(<=|>=|<|>)(?![<>=])/,
        ow = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Lw = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Kw = 50,
        tw = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function ew(ww) {
        return uw.test(ww.split(".").pop())
      }

      function Qw(ww, Pw, Uw) {
        let Fw = 0,
          Dw = Pw;
        for (; Dw >= 0 && Dw < ww.length; Dw += Uw) {
          const Pw = ww[Dw],
            uw = 1 === Uw ? ")]}" : "([{";
          if ((1 === Uw ? "([{" : ")]}").includes(Pw)) Fw++;
          else if (uw.includes(Pw)) {
            if (0 === Fw) break;
            Fw--
          } else if (0 === Fw) {
            const Fw = 1 === Uw ? ww.slice(Dw, Dw + 2) : ww.slice(Dw - 1, Dw + 1),
              uw = ">" === Pw && "=" === ww[Dw - 1];
            if ("&&" === Fw || "||" === Fw || "?:,;".includes(Pw) || "=" === Pw && "<=" !== Fw && ">=" !== Fw || uw) break;
            if ("!" === Pw && -1 === Uw && "=" !== ww[Dw + 1]) return null
          }
        }
        const uw = (1 === Uw ? ww.slice(Pw, Dw) : ww.slice(Dw + 1, Pw + 1)).trim();
        return "" === uw || uw.includes("\u2026") || 0 !== Fw ? null : uw
      }
      const hw = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Ew = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Zw = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        gw = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Ww(ww) {
        return ww.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function nw(ww) {
        const Pw = Ww(ww);
        return /^(?:cost|price)$/.test(Pw.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(Pw[0]) || /^(?:needed|required)$/.test(Pw.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const sw = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const aw = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Aw = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function lw(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          jw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (Pw.length > Kw) return null;
        if (Fw) return {
          hint: `a bigger ${ww} makes \`${Pw}\` true later, so it lasts longer`,
          ...hw
        };
        const pw = `a bigger ${ww} makes \`${Pw}\` true ${Uw?"more":"less"} often`,
          ow = function(ww, Pw, Uw, Fw) {
            var Dw, uw;
            if (null === Pw || ! function(ww) {
                const Pw = Ww(ww);
                return Pw.includes("void") || Pw.includes("height") || "y" === Pw.at(-1) && Pw.some((ww => Aw.test(ww)))
              }(ww) || !aw.test(Pw)) return null;
            const [jw, pw] = Fw ? ["sooner", "later"] : ["later", "sooner"], ow = null !== Uw && /^-?\d+(?:\.\d+)?$/.test(Uw.trim()) ? Number(Uw) : null, Lw = null !== (Dw = null === Uw || void 0 === Uw || null === (uw = Uw.trim().split(".")[1]) || void 0 === uw ? void 0 : uw.length) && void 0 !== Dw ? Dw : 0, Kw = ww => Number(((null !== ow && void 0 !== ow ? ow : 0) + ww).toFixed(Lw)), tw = null === ow ? "" : ` (${Kw(3)} ${jw} than ${ow}, ${Kw(-3)} ${pw})`;
            return {
              bigger: `higher = players are caught ${jw}`,
              smaller: `lower = players are caught ${pw}`,
              example: tw
            }
          }(ww, Dw, uw, Uw !== jw);
        var Lw;
        return null === ow ? Uw && null !== Dw && gw.test(Dw) ? {
          hint: pw,
          ...Zw
        } : {
          hint: pw,
          ...null !== (Lw = nw(ww)) && void 0 !== Lw ? Lw : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${pw}: ${ow.bigger}${ow.example}`,
          bigger: ow.bigger,
          smaller: ow.smaller
        }
      }

      function dw(ww, Pw) {
        const Uw = (0, Fw.i)(ww);
        if (function(ww, Pw) {
            const Uw = new RegExp(`^\\s*${(0,Fw.i)(ww)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...Pw.matchAll(/\bsetTimeout\s*\(/g)].some((ww => {
              const Fw = function(ww, Pw) {
                let Uw = 0,
                  Fw = null,
                  Dw = -1;
                for (let uw = Pw; uw < ww.length; uw++) {
                  const Pw = ww[uw];
                  if (null !== Fw) "\\" === Pw ? uw++ : Pw === Fw && (Fw = null);
                  else if ('"' === Pw || "'" === Pw || "`" === Pw) Fw = Pw;
                  else if ("([{".includes(Pw)) Uw++;
                  else if (")]}".includes(Pw)) {
                    if (0 === Uw) return -1 === Dw ? null : ww.slice(Dw + 1, uw);
                    Uw--
                  } else "," === Pw && 0 === Uw && (Dw = uw)
                }
                return null
              }(Pw, ww.index + ww[0].length);
              return null !== Fw && Uw.test(Fw)
            }))
          }(ww, Pw)) return {
          hint: `a bigger ${ww} makes the wait before it runs longer`,
          ...Ew
        };
        const Dw = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Uw}(?![\\w$])(?!\\s*[/-])`);
        return ew(ww) && Dw.test(Pw) ? {
          hint: `a bigger ${ww} makes it last longer`,
          ...hw
        } : null
      }

      function Hw(ww, Pw) {
        var Uw;
        return null !== (Uw = function(ww, Pw, Uw) {
          const uw = `${(0,Fw.i)(ww)}(?![\\w$])`,
            Kw = ww => (0, Dw.e)(ww, new RegExp(uw), Dw.n).length > 0;
          for (const Fw of (0, Dw.e)(Pw, new RegExp(uw, "g"), Dw.n)) {
            const uw = Pw.slice(0, Fw.index),
              hw = Pw.slice(Fw.index + ww.length),
              Ew = (0, Dw.e)(uw, jw, (0, Dw.m)("<>=!"))[0];
            if (void 0 !== Ew && ow.test(hw)) {
              const Fw = Ew[1],
                Dw = Qw(Pw, uw.length - Ew[0].length - 1, -1);
              if (null !== Dw && !Kw(Dw)) {
                const Pw = Fw.startsWith(">") && ew(ww) && tw.test(Dw);
                return lw(ww, `${Dw} ${Fw} ${ww}`, Fw.startsWith("<"), Pw, Dw, Uw, sw.test(hw))
              }
            }
            const Zw = pw.exec(hw);
            if (null !== Zw && Lw.test(uw)) {
              const Dw = Zw[1],
                uw = Qw(Pw, Fw.index + ww.length + Zw[0].length, 1);
              if (null !== uw && !Kw(uw)) return lw(ww, `${ww} ${Dw} ${uw}`, Dw.startsWith(">"), !1, uw, Uw, sw.test(hw))
            }
          }
          return null
        }(ww, Pw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Uw ? Uw : dw(ww, Pw)
      }

      function qw(ww, Pw) {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = Hw(ww, Pw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Fw ? void 0 : Fw.hint) && void 0 !== Uw ? Uw : null
      }
    },
    9388: (ww, Pw, Uw) => {
        Uw.d(Pw, {
          B: () => Ow,
          E: () => Ww,
          c: () => hw,
          d: () => Kw,
          h: () => yw,
          k: () => xw,
          l: () => ow,
          n: () => fw,
          r: () => zw,
          t: () => Aw,
          v: () => Nw,
          w: () => iw,
          x: () => Ew,
          y: () => Zw
        });
        var Fw = Uw(9393),
          Dw = Uw(9399),
          uw = Uw(9406);
        const jw = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          pw = /[\u0000-\u001f\u007f-\u009f]/g;

        function ow(ww, Pw) {
          const Uw = ww.replace(jw, "").replace(pw, " ").replace(/\s+/g, " ").trim();
          return Uw.length > Pw ? `${Lw(Uw,Pw-1).trimEnd()}\u2026` : Uw
        }

        function Lw(ww, Pw) {
          const Uw = ww.charCodeAt(Pw - 1);
          return ww.slice(0, Uw >= 55296 && Uw <= 56319 ? Pw - 1 : Pw)
        }

        function Kw(ww, Pw) {
          return ww.length <= Pw ? ww : `${Lw(ww,Math.max(0,Pw-1))}\u2026`
        }
        const tw = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          ew = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Qw = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function hw(ww) {
          var Pw, Uw, Fw, Dw;
          const uw = ow(ww, 1 / 0);
          if ("" === uw) return "empty";
          const jw = null !== (Pw = null === (Uw = uw.match(tw)) || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : 0,
            pw = null !== (Fw = null === (Dw = uw.match(Qw)) || void 0 === Dw ? void 0 : Dw.length) && void 0 !== Fw ? Fw : 0;
          return jw > 0 && (ew.test(uw) ? jw >= pw : jw >= 2 && jw > pw) ? "updateNotes" : "description"
        }

        function Ew(ww) {
          return `game-text-${ww}`
        }

        function Zw() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const gw = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Ww(ww, Pw) {
          let Uw = Pw;
          for (let Fw = ""; Uw !== Fw;) Fw = Uw, Uw = Uw.replace(gw, "");
          return `<${ww}>\n${Uw}\n</${ww}>`
        }
        const nw = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          sw = .15,
          aw = 100,
          Aw = "Messages my game sends";

        function lw(ww) {
          return ww.map((ww => {
                let {
                  text: Pw,
                  where: Uw,
                  line: Fw
                } = ww;
                return void 0 === Fw ? `- ${Uw}: ${JSON.stringify(Kw(Pw,aw))}` : `- ${Uw}, current line ${Dw=Fw,Dw.includes("`")?`\`\` ${Dw} \`\``: `\`${Dw}\``
              }
              `;var Dw}))}const dw=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Hw=.2;function qw(ww){return ww>=1e3?Math.round(ww/100)/10+"k":String(ww)}function Mw(ww,Pw){return ww.length>Pw?`
              $ {
                Lw(ww, Pw - 2)
              }
              \u2026.
              `:ww}function mw(ww,Pw,Uw){const Fw=[];let Dw=0;for(const[uw,jw]of ww.entries()){const pw=ww.length-uw-1,ow=pw>0?Uw(pw).length+1:0;if(Dw+jw.length+1+ow>Pw){const Dw=ww.length-uw;return 0===Fw.length&&Uw(Dw).length>Pw?[]:[...Fw,Uw(Dw)]}Fw.push(jw),Dw+=jw.length+1}return Fw}const fw=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Bw=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],zw=Object.fromEntries(Bw.map((ww=>{let{callback:Pw,params:Uw}=ww;return[Pw,Uw]}))),Yw=2;function Sw(ww,Pw){const Uw=[];for(const Fw of(null!==Pw&&void 0!==Pw?Pw:[]).slice(0,Yw)){if(null===Fw)break;Uw.push(Fw)}return 0===Uw.length?ww:`
              $ {
                ww
              }($ {
                Uw.join(", ")
              })`}function iw(ww,Pw){let Uw=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const Fw=new Map(ww.callbacks.map((ww=>{let{name:Pw,params:Uw}=ww;return[Pw,Uw]}))),Dw=[...Pw,...Fw.keys()].join(" "),uw=Bw.filter((ww=>{let{callback:Pw,pattern:uw,isOnlyDefined:jw}=ww;return(!Uw||"tick"!==Pw)&&(Fw.has(Pw)||!0!==jw&&(void 0===uw||uw.test(Dw)))})),jw=xw(ww),pw=uw.map((ww=>{let{callback:Pw,action:Uw,params:Dw}=ww;const uw=Fw.has(Pw),pw=Fw.get(Pw),ow=Sw(Pw,uw?pw:Dw),Lw=uw&&0===(null===pw||void 0===pw?void 0:pw.length)&&Dw.length>0?`, add its parameter$ {
                1 === Dw.length ? "" : "s"
              }
              $ {
                Dw.join(", ")
              }
              `:"";return`
              $ {
                ow
              }($ {
                  Uw
                }
                $ {
                  uw || jw ? "" : ", not in my code yet"
                }
                $ {
                  Lw
                })`})),ow=Uw?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                pw.join(", ")
              }.$ {
                ow
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const kw=/past \d+k characters|don'
              t parse / ;

              function xw(ww) {
                return ww.omitted.some((ww => kw.test(ww)))
              }
              const Gw = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), vw = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, Cw = /snapshot|balance|heartbeat|periodic|autosave/i;

              function yw(ww, Pw, Uw) {
                var Fw;
                const Dw = (null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.events) && void 0 !== Fw ? Fw : []).filter((Pw => Pw.isLiteralType && Pw.eventType.toLowerCase() === ww.toLowerCase()));
                return Dw.length > 0 && Dw.every((ww => {
                  let {
                    where: Pw,
                    guard: Uw
                  } = ww;
                  const Fw = Pw.split(" > ")[0];
                  return Gw.has(Fw) || "tick" === Pw && (null === Uw || vw.test(Uw))
                })) ? "timed" : Cw.test(ww) || Cw.test(Pw) ? "named" : null
              }

              function Rw(ww) {
                return `fires when: ${ww.where}${null===ww.guard?"":` if ${ww.guard}`}`
              }

              function Ow(ww, Pw, Uw) {
                var Dw;
                let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pw.length;
                const pw = ww => Math.floor(Uw * nw[ww]),
                  ow = [],
                  Lw = ww.sources.map((ww => `${ww.name} (${qw(ww.chars)} characters)`)),
                  tw = `Code: ${qw(ww.totalChars)} characters, ${ww.codeBlockCount} code block${1===ww.codeBlockCount?"":"s"}, ${ww.style}. Largest: ${Lw.join(", ")}.`;
                ow.push(Mw(tw, pw("sources")));
                const ew = new Map;
                for (const Fw of ww.events) {
                  var Qw;
                  const ww = Fw.isLiteralType ? Fw.eventType : `(${Fw.eventType})`;
                  ew.set(ww, [...null !== (Qw = ew.get(ww)) && void 0 !== Qw ? Qw : [], Fw])
                }
                const hw = new Map([...ew].map((ww => {
                    let [Pw, Uw] = ww;
                    return [Pw.toLowerCase(), {
                      eventType: Pw,
                      events: Uw
                    }]
                  }))),
                  Ew = new Set;
                let Zw = !1;
                const gw = ww => {
                    const Pw = ew.has(ww) ? {
                      eventType: ww,
                      events: ew.get(ww)
                    } : hw.get(ww.toLowerCase());
                    return void 0 === Pw ? Zw = !0 : Ew.add(Pw.eventType), Pw
                  },
                  Ww = Pw.slice(0, jw).map((ww => {
                    let {
                      eventType: Pw
                    } = ww;
                    const Uw = gw(Pw);
                    return void 0 === Uw ? `- ${Pw}: not in the current code` : `- ${Pw}: ${function(ww){const Pw=ww.map(Rw),Uw=[...new Set(ww.flatMap((ww=>null===ww.numberExpression?[]:[ww.numberExpression])))],Fw=[...new Set(ww.flatMap((ww=>null===ww.valueExpression?[]:[ww.valueExpression])))];return[...Pw,...Fw.length>0?[`value = ${Fw.join(" or ")}`]:[],...Uw.length>0?[`number = ${Uw.join(" or ")}`]:[],...ww.some((ww=>!ww.hasPosition))?[]:["with a position"]].join("; ")}(Uw.events)}`
                  }));
                for (const {
                    eventType: Fw
                  }
                  of Pw.slice(jw)) gw(Fw);
                Ww.length > 0 && ow.push("Events in my data, and where my code sends them:", ...mw(Ww, pw("events"), (ww => `- and ${ww} more`)));
                const Bw = [...ew.keys()].filter((ww => !Ew.has(ww) && (!Zw || ew.get(ww).some((ww => ww.isLiteralType)))));
                if (Bw.length > 0) {
                  const ww = `Events my code already sends that my data doesn't show yet, so they are built already: ${Bw.join(", ")}.`;
                  ow.push(Mw(ww, pw("codeOnlyEvents")))
                }
                if (ww.analyticsHelpers.length > 0 && ow.push(`My code sends events through its own function${1===ww.analyticsHelpers.length?"":"s"} ${ww.analyticsHelpers.join(", ")}.`), ow.push(ww.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), ww.callbacks.length > 0) {
                  const Pw = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ww.callbacks.map((ww=>{const Pw=[fw.get(ww.name),ww.chars>0?`${qw(ww.chars)} characters`:void 0].filter((ww=>void 0!==ww)),Uw=Sw(ww.name,ww.params);return Pw.length>0?`${Uw} (${Pw.join(", ")})`:Uw})).join(", ")}.`;
                  ow.push(Mw(Pw, pw("callbacks")))
                } else ow.push("My code defines no game callbacks.");
                const zw = null !== (Dw = ww.messages) && void 0 !== Dw ? Dw : [];
                let Yw = pw("playerText");
                if (zw.length > 0) {
                  const ww = [`${Aw} players, with where and its current line if known:`, ...mw(lw(zw), Math.floor(Uw * sw), (ww => `- and ${ww} more`))];
                  ow.push(...ww), Yw -= ww.join("\n").length + 1
                }
                const iw = zw.map((ww => {
                    let {
                      text: Pw
                    } = ww;
                    return Pw.toLowerCase()
                  })),
                  kw = ww.playerText.filter((ww => {
                    const Pw = ww.toLowerCase().trim();
                    return !iw.some((ww => ww.includes(Pw)))
                  })).map((ww => `- ${JSON.stringify(Kw(ww,aw))}`)),
                  xw = zw.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                kw.length > 0 && Yw > xw.length && ow.push(xw, ...mw(kw, Yw, (ww => `- and ${ww} more`)));
                const Gw = 0 === ww.omitted.length ? null : Mw(`Left out of this summary of my code: ${ww.omitted.join("; ")}.`, pw("notes")),
                  vw = Uw - ow.join("\n").length - 1 - (null === Gw ? 0 : Gw.length + 1);
                return ow.push(... function(ww, Pw) {
                  let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw;
                  const Dw = ww.map((ww => {
                      let {
                        name: Pw,
                        value: Uw,
                        declaredWith: Fw
                      } = ww;
                      const Dw = (0, uw.n)(Pw);
                      return null !== Dw ? `${Dw.object} { ${Dw.key}: ${Uw} }` : `${void 0===Fw?"":`${Fw} `}${Pw} = ${Uw}`
                    })),
                    jw = ww.map((ww => void 0 === ww.usedIn ? null : (0, Fw.f)(ww.name, ww.usedIn, ww.value))),
                    pw = Pw => null !== jw[Pw] ? 2 : Number(dw.test(ww[Pw].usedIn)),
                    ow = ww.map(((ww, Pw) => ({
                      index: Pw,
                      usedIn: ww.usedIn
                    }))).filter((ww => {
                      let {
                        usedIn: Pw
                      } = ww;
                      return void 0 !== Pw
                    })).sort(((ww, Pw) => pw(ww.index) - pw(Pw.index) || Pw.index - ww.index)),
                    Lw = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let Fw = 0; Fw < ow.length; Fw++) {
                    const Uw = new Set(ow.slice(0, Fw).map((ww => {
                        let {
                          index: Pw
                        } = ww;
                        return Pw
                      }))),
                      uw = ww.map(((ww, Pw) => {
                        if (void 0 === ww.usedIn || Uw.has(Pw)) return `- ${Dw[Pw]}`;
                        const Fw = jw[Pw];
                        return null === Fw ? `- ${Dw[Pw]}, used in: ${ww.usedIn}` : `- ${Dw[Pw]}, used in: ${ww.usedIn.replace(/;$/,"")}. So ${Fw}`
                      }));
                    if ([Lw, ...uw].join("\n").length <= Pw) return [Lw, ...uw]
                  }
                  const Kw = mw(Dw, Math.min(Pw, Uw) - 40, (ww => `and ${ww} more`));
                  return 0 === Kw.length ? [] : [`Constants my code is tuned by: ${Jw(Kw).join("; ")}.`]
                }(ww.constants, Math.max(pw("constants"), Math.min(vw, Math.floor(Uw * Hw))), pw("constants"))), null !== Gw && ow.push(Gw), ow
              }
              const Tw = /^(.+?) \{ (.*) \}$/;

              function Jw(ww) {
                const Pw = [];
                let Uw = null;
                for (const Dw of ww) {
                  var Fw;
                  const ww = Tw.exec(Dw);
                  null === ww || (null === (Fw = Uw) || void 0 === Fw ? void 0 : Fw.object) !== ww[1] ? (Uw = null === ww ? null : {
                    object: ww[1],
                    properties: [ww[2]]
                  }, Pw.push(Dw)) : (Uw.properties.push(ww[2]), Pw[Pw.length - 1] = `${Uw.object} { ${Uw.properties.join(", ")} }`)
                }
                return Pw
              }
              const Vw = 8, rw = 4, Iw = 4, Xw = 60;

              function Nw(ww, Pw) {
                var Uw, Fw, uw;
                const jw = [],
                  pw = Pw.slice(0, Vw).map((ww => {
                    let {
                      eventType: Pw,
                      values: Uw
                    } = ww;
                    const Fw = (null !== Uw && void 0 !== Uw ? Uw : []).filter((ww => "" !== ww)),
                      Dw = Fw.slice(0, rw).join(", ");
                    return 0 === Fw.length ? Pw : `${Pw} (${Dw}${Fw.length>rw?", \u2026":""})`
                  })),
                  ow = new Set(Pw.map((ww => {
                    let {
                      eventType: Pw
                    } = ww;
                    return Pw.toLowerCase()
                  }))),
                  Lw = (null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.events) && void 0 !== Uw ? Uw : []).filter((ww => ww.isLiteralType && !ow.has(ww.eventType.toLowerCase()))).map((ww => ww.eventType)),
                  tw = [...pw, ...new Set(Lw)].slice(0, Vw + 2);
                tw.length > 0 && jw.push(`- Logs these custom events: ${tw.join(", ")}.`);
                const ew = (0, Dw.B)(ww);
                if (null !== ew && jw.push(`- When a player joins (onPlayerJoin), my code already ${ew}.`), null !== ww && 0 === (null !== (Fw = null === (uw = ww.messages) || void 0 === uw ? void 0 : uw.length) && void 0 !== Fw ? Fw : 0)) {
                  const Pw = ww.playerText.slice(0, Iw).map((ww => JSON.stringify(Kw(ww, Xw))));
                  Pw.length > 0 && jw.push(`- Already shows players messages like ${Pw.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return jw
              }
            }, 9406: (ww, Pw, Uw) => {
              Uw.d(Pw, {
                C: () => Kw,
                D: () => ew,
                E: () => Lw,
                d: () => ow,
                g: () => Aw,
                k: () => Zw,
                n: () => pw,
                r: () => Dw,
                u: () => jw,
                y: () => Qw
              });
              const Fw = [{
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
                Dw = new Set(Fw.map((ww => {
                  let {
                    call: Pw
                  } = ww;
                  return /^api\.(\w+)/.exec(Pw)[1]
                }))),
                uw = "Game API calls";

              function jw() {
                return [`${uw}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Fw.map((ww => {
                  let {
                    call: Pw,
                    does: Uw
                  } = ww;
                  return `- \`${Pw}\`: ${Uw}`
                }))]
              }

              function pw(ww) {
                const Pw = ww.lastIndexOf(".");
                return -1 === Pw ? null : {
                  object: ww.slice(0, Pw),
                  key: ww.slice(Pw + 1)
                }
              }

              function ow(ww) {
                const Pw = new Map;
                for (const {
                    name: uw
                  }
                  of ww) {
                  var Uw, Fw, Dw;
                  const ww = null !== (Uw = null === (Fw = pw(uw)) || void 0 === Fw ? void 0 : Fw.key) && void 0 !== Uw ? Uw : uw;
                  Pw.set(ww, (null !== (Dw = Pw.get(ww)) && void 0 !== Dw ? Dw : 0) + 1)
                }
                return Pw
              }

              function Lw(ww, Pw) {
                var Uw;
                const Fw = null === (Uw = pw(ww)) || void 0 === Uw ? void 0 : Uw.key;
                return void 0 !== Fw && 1 === Pw.get(Fw) ? Fw : null
              }

              function Kw(ww) {
                const Pw = ww.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Pw) ? Number(Pw.replace(/_/g, "")) : null
              }

              function tw(ww) {
                const {
                  name: Pw,
                  value: Uw,
                  declaredWith: Fw,
                  isOwnLine: Dw
                } = ww;
                if (void 0 === Fw || !0 !== Dw || Uw.includes("\u2026") || /^["'`]/.test(Uw)) return null;
                const uw = pw(Pw);
                return null === uw ? `${Fw} ${Pw} = ${Uw}` : `${uw.key}: ${Uw},`
              }

              function ew(ww) {
                return null === ww || void 0 === ww ? null : new Map(ww.constants.flatMap((ww => {
                  const Pw = tw(ww);
                  return null === Pw ? [] : [
                    [ww.name, Pw]
                  ]
                })))
              }

              function Qw(ww) {
                const Pw = tw(ww);
                if (null === Pw) return null;
                const Uw = pw(ww.name);
                return `current line \`${Pw}\`${null===Uw?"":` inside \`${Uw.object}\``}`
              }
              const hw = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Ew = 200;

              function Zw(ww) {
                const Pw = ww.length > Ew ? null : hw.exec(ww.trim());
                return null === Pw ? null : {
                  path: Pw[2],
                  value: Pw[3].trim()
                }
              }
              const gw = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Ww = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                nw = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                sw = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                aw = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Aw(ww, Pw, Uw, Fw) {
                var Dw, uw, jw;
                let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Lw = ww.split("\n").filter((ww => "" !== ww.trim())),
                  Kw = 1 === Lw.length ? Lw[0].trim() : "",
                  tw = Kw.length > Ew ? null : hw.exec(Kw);
                if (null === tw) return {
                  code: ww,
                  where: Pw
                };
                const [, ew, Qw, Zw] = tw, Aw = pw(Qw), dw = null !== (Dw = null === Aw || void 0 === Aw ? void 0 : Aw.key) && void 0 !== Dw ? Dw : Qw, Hw = `${dw}: ${Zw.trim()},`, qw = null === Pw || null === (uw = nw.exec(Pw)) || void 0 === uw ? void 0 : uw[1];
                if (null !== Aw && void 0 !== qw && !lw(qw, Aw.object)) return {
                  code: ww,
                  where: Pw
                };
                if (null !== Pw && (null === (jw = gw.exec(Pw)) || void 0 === jw ? void 0 : jw[1]) === dw) return {
                  code: Hw,
                  where: Pw
                };
                const Mw = null === Pw ? null : Ww.exec(Pw);
                if (null === Aw && void 0 === ew && (null === Mw || void 0 === Mw ? void 0 : Mw[2]) === Qw) return {
                  code: `${Mw[1]} ${Qw} = ${Zw.trim()}`,
                  where: Pw
                };
                if (null === Aw || !0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.has(Qw))) return {
                  code: ww,
                  where: Pw
                };
                if (!(null === Pw || /\breplace the line\b/i.test(Pw) || [...Pw.matchAll(aw)].some((ww => {
                    let [Pw] = ww;
                    return lw(Pw, Aw.object)
                  })))) return {
                  code: ww,
                  where: Pw
                };
                const mw = null === ow || void 0 === ow ? void 0 : ow.get(Qw),
                  fw = null === Pw ? null : sw.exec(Pw),
                  Bw = void 0 !== mw && mw.startsWith(`${dw}:`) ? mw : null !== fw && fw[1] === Qw ? `${dw}: ${fw[2].trim()},` : null;
                return null !== Bw ? {
                  code: Hw,
                  where: `${Fw("Replace the line")} \`${Bw}\` ${Fw("inside")} \`${Aw.object}\``
                } : {
                  code: Hw,
                  where: void 0 === qw ? `${Fw("Replace the line starting")} \`${dw}:\` ${Fw("inside")} \`${Aw.object}\`` : Pw
                }
              }

              function lw(ww, Pw) {
                return ww === Pw || Pw.startsWith(`${ww}.`)
              }
            }, 9344: (ww, Pw, Uw) => {
              Uw.d(Pw, {
                C: () => Zw,
                E: () => nw,
                G: () => aw,
                K: () => Ww,
                M: () => tw,
                N: () => Lw,
                R: () => Qw,
                b: () => hw,
                f: () => pw,
                i: () => jw,
                m: () => Ew,
                n: () => ew,
                o: () => Kw,
                r: () => uw,
                t: () => Dw,
                x: () => sw,
                y: () => Aw
              });
              var Fw = Uw(7866);
              const Dw = 2e3,
                uw = 2e4;

              function jw(ww) {
                return ww.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function pw(ww) {
                return ww.replace(/\$/g, "\\$")
              }
              const ow = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Lw(ww, Pw) {
                ow.lastIndex = Pw;
                const Uw = ow.exec(ww);
                return Uw.index + Uw[0].length
              }

              function Kw(ww) {
                return (0, Fw.w)(ww, /\s+/g, (0, Fw.r)(".!?")).flatMap((ww => ww.split("\n")))
              }

              function tw(ww, Pw) {
                let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw;
                const Fw = [...ww.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ww => ww.index)),
                  Dw = Fw.filter((ww => ww < Pw)),
                  uw = Fw.find((ww => ww >= Uw));
                return [0 === Dw.length ? 0 : Dw.at(-1) + 1, void 0 === uw ? ww.length : uw + 1]
              }

              function ew(ww, Pw) {
                const Uw = ww.charCodeAt(Pw - 1);
                return ww.slice(0, Pw > 0 && Pw < ww.length && Uw >= 55296 && Uw <= 56319 ? Pw - 1 : Pw)
              }

              function Qw(ww, Pw) {
                return `${Pw}${ww.replace(/\\/g,"\\\\").split(Pw).join(`\\${Pw}`)}${Pw}`
              }

              function hw(ww) {
                return ww.charAt(0).toUpperCase() + ww.slice(1)
              }

              function Ew(ww) {
                return Math.round(ww).toLocaleString("en-US")
              }

              function Zw(ww) {
                return ww.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ww => "" !== ww))
              }
              const gw = 3;

              function Ww(ww, Pw) {
                return Zw(ww).filter((ww => ww.length >= gw && !/\d/.test(ww))).map((ww => `${ww} ${Pw}`))
              }

              function nw(ww) {
                return ww.split(/[\s:_]+/).filter((ww => "" !== ww)).map(jw).join("[`:_\\s]+")
              }

              function sw(ww) {
                return Zw(ww.split(".").pop())
              }

              function aw(ww) {
                return ww.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Aw(ww) {
                let Pw = null;
                return () => {
                  const Uw = Pw ??= ww();
                  return Uw.catch((() => {
                    Pw === Uw && (Pw = null)
                  })), Uw
                }
              }
            }
          };
          Object.freeze(modules);
          for (const ww in modules) Object.freeze(modules[ww]);