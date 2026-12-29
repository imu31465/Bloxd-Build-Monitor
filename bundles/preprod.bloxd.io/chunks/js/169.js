export const id = 169;
export const ids = [169];
export const modules = {
    10334: (kk, ek, Ck) => {
      Ck.d(ek, {
        C: () => Jk,
        D: () => bk,
        c: () => Lk,
        d: () => Vk,
        f: () => uk,
        j: () => fk,
        n: () => sk,
        r: () => xk,
        v: () => dk,
        z: () => Gk
      });
      var Xk = Ck(10304),
        Sk = Ck(10341);
      const Tk = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        wk = new Set(["giveItem", "applyEffect"]);

      function ik(kk) {
        return kk.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Gk(kk, ek) {
        const Ck = [];
        let Xk = 0,
          Sk = null,
          Tk = ek;
        for (let wk = ek; wk < kk.length; wk++) {
          const ek = kk[wk];
          if (null !== Sk) "\\" === ek ? wk++ : ek === Sk && (Sk = null);
          else if ('"' === ek || "'" === ek || "`" === ek) Sk = ek;
          else if ("([{".includes(ek)) Xk++;
          else if (")]}".includes(ek)) {
            if (0 === Xk) return Ck.push(kk.slice(Tk, wk).trim()), Ck;
            Xk--
          } else "," === ek && 0 === Xk && (Ck.push(kk.slice(Tk, wk).trim()), Tk = wk + 1)
        }
        return null
      }

      function Vk(kk, ek) {
        var Ck, Xk, Sk, Tk;
        const wk = null !== (Ck = null !== (Xk = null === (Sk = /^\[\s*(.*?)\s*\]$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === Sk ? void 0 : Sk[1]) && void 0 !== Xk ? Xk : kk) && void 0 !== Ck ? Ck : "",
          ik = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(wk);
        return null !== ik ? ik[2] : null !== (Tk = ek.get(wk)) && void 0 !== Tk ? Tk : null
      }

      function Yk(kk) {
        const ek = /\bapi\.\w+\s*\(/.exec(kk);
        return null === ek ? null : Gk(kk, ek.index + ek[0].length)
      }

      function dk(kk, ek, Ck, Xk) {
        var Sk, Tk;
        const wk = null === (Sk = Yk(ek)) || void 0 === Sk ? void 0 : Sk[0];
        if (void 0 === kk || void 0 === wk) return !1;
        if (kk.replace(/\s+/g, "") === wk.replace(/\s+/g, "")) return !0;
        const ik = null === (Tk = Xk.callbacks.find((kk => {
            let {
              name: ek
            } = kk;
            return ek === Ck
          }))) || void 0 === Tk ? void 0 : Tk.params,
          Gk = (null !== ik && void 0 !== ik ? ik : []).filter((kk => null !== kk && /player|id$|^p$/i.test(kk)));
        return void 0 !== ik && 1 === Gk.length
      }

      function uk(kk, ek, Ck) {
        let Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || null === ek || null === Ck || void 0 === Ck || kk.length > Xk.s || /\breplace\b/i.test(ek)) return null;
        const uk = new Set(Ck.callbacks.map((kk => {
            let {
              name: ek
            } = kk;
            return ek
          }))),
          Kk = [...ek.matchAll(Sk.d)].map((kk => {
            let [ek] = kk;
            return ek
          })).filter((kk => uk.has(kk)));
        if (1 !== new Set(Kk).size) return null;
        const Qk = Kk[0],
          Jk = Ik(Ck.constants);
        for (const Xk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Pk;
          const ek = Xk[1],
            uk = Gk(kk, Xk.index + Xk[0].length);
          if (null === uk) continue;
          const Kk = Object.hasOwn(Tk, ek) ? Tk[ek] : void 0;
          if (void 0 !== Kk) {
            var xk;
            const kk = Vk(uk[Kk], Jk),
              Xk = null === kk ? void 0 : (null !== (xk = Ck.messages) && void 0 !== xk ? xk : []).find((Ck => {
                var Xk;
                const Tk = void 0 === Ck.line || null === (Xk = /\bapi\.(\w+)/.exec(Ck.line)) || void 0 === Xk ? void 0 : Xk[1];
                return (0, Sk.f)(Ck.where) === Qk && !Ck.text.includes("\u2026") && ik(Ck.text) === ik(kk) && (void 0 === Tk || Tk === ek)
              }));
            var ck;
            if (void 0 !== Xk) return {
              where: Xk.where,
              line: null !== (ck = Xk.line) && void 0 !== ck ? ck : null,
              text: Xk.text
            };
            continue
          }
          if (!wk.has(ek)) continue;
          const Uk = uk.flatMap((kk => {
              const ek = Vk(kk, Jk);
              return null === ek ? [] : [ek]
            })),
            Rk = 0 === Uk.length ? void 0 : (null !== (Pk = Ck.calls) && void 0 !== Pk ? Pk : []).find((kk => kk.name === ek && (0, Sk.f)(kk.where) === Qk && kk.strings.join("\n") === Uk.join("\n") && (void 0 === kk.line || dk(uk[0], kk.line, Qk, Ck)) && (Yk || void 0 === kk.line || yk(uk, kk.line, Jk, !0))));
          var Ak;
          if (void 0 !== Rk) return {
            where: Rk.where,
            line: null !== (Ak = Rk.line) && void 0 !== Ak ? Ak : null,
            text: Rk.strings.join(", ")
          }
        }
        return null
      }
      const Kk = /^\s*api\.\w+\s*\(/,
        Qk = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Jk(kk, ek, Ck) {
        if (null === kk || kk.length > Xk.s) return null;
        const Sk = kk.split("\n"),
          Tk = [],
          wk = [];
        let ik = "";
        for (const Xk of Sk) {
          const kk = Pk(Xk) && !ck(ik) ? uk(Xk, ek, Ck) : null;
          null !== kk && Ak(Xk, kk, Ck) ? Tk.push({
            line: Xk.trim(),
            done: kk
          }) : wk.push(Xk), "" === Xk.trim() || /^\s*\/\//.test(Xk) || (ik = Xk)
        }
        const Gk = wk.join("\n").trim(),
          Vk = Gk.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Yk = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Vk);
        return 0 !== Tk.length && Yk ? {
          code: Gk,
          leftOut: Tk
        } : null
      }

      function Pk(kk) {
        const ek = Kk.exec(kk);
        if (null === ek) return !1;
        const Ck = xk(kk, ek[0].length);
        return null !== Ck && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(Ck + 1))
      }

      function xk(kk, ek) {
        let Ck = 0,
          Xk = null;
        for (let Sk = ek; Sk < kk.length; Sk++) {
          const ek = kk[Sk];
          if (null !== Xk) "\\" === ek ? Sk++ : ek === Xk && (Xk = null);
          else if ('"' === ek || "'" === ek || "`" === ek) Xk = ek;
          else if ("([{".includes(ek)) Ck++;
          else if (")]}".includes(ek)) {
            if (0 === Ck) return Sk;
            Ck--
          }
        }
        return null
      }

      function ck(kk) {
        const ek = kk.replace(/\/\/.*$/, "").trim();
        return Qk.test(ek) && !/[{;]$/.test(ek)
      }

      function Ak(kk, ek, Ck) {
        var Xk, Sk;
        if (!wk.has(null !== (Xk = zk(kk)) && void 0 !== Xk ? Xk : "") || null === ek.line) return !0;
        const Tk = Yk(kk),
          ik = Ik(null !== (Sk = null === Ck || void 0 === Ck ? void 0 : Ck.constants) && void 0 !== Sk ? Sk : []);
        return null !== Tk && yk(Tk, ek.line, ik)
      }

      function yk(kk, ek, Ck) {
        var Xk, Sk;
        let Tk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const wk = Yk(ek);
        if (null === wk) return !1;
        const ik = null !== (Xk = Uk[null !== (Sk = zk(ek)) && void 0 !== Sk ? Sk : ""]) && void 0 !== Xk ? Xk : [],
          Gk = kk => {
            var ek;
            return null !== (ek = Vk(kk, Ck)) && void 0 !== ek ? ek : kk.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Yk = 1; Yk < Math.max(kk.length, wk.length); Yk++) {
          var dk, uk;
          const ek = null !== (dk = kk[Yk]) && void 0 !== dk ? dk : ik[Yk],
            Xk = null !== (uk = wk[Yk]) && void 0 !== uk ? uk : ik[Yk];
          if (void 0 === ek || void 0 === Xk) return !1;
          if ((!Tk || null === Vk(ek, Ck)) && Gk(ek) !== Gk(Xk)) return !1
        }
        return !0
      }
      const Uk = {
          giveItem: [void 0, void 0, "1"]
        },
        Rk = {
          giveItem: 1,
          applyEffect: 1
        },
        lk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        pk = /`([^`\n]+)`/g,
        nk = 1e3;

      function fk(kk, ek) {
        if (null === ek || void 0 === ek || kk.length > nk || !kk.includes("api.")) return null;
        const Ck = new Set([...kk.matchAll(Sk.d)].map((kk => {
          let [ek] = kk;
          return ek
        })));
        if (Ck.size > 1 || 0 === Ck.size && !lk.test(kk)) return null;
        const Xk = 1 === Ck.size ? [...Ck][0] : "onPlayerJoin",
          Tk = Ik(ek.constants);
        for (const [, Yk] of kk.matchAll(pk))
          for (const kk of Yk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var wk;
            const Ck = kk[1],
              dk = Object.hasOwn(Rk, Ck) ? Rk[Ck] : void 0,
              uk = void 0 === dk ? null : Gk(Yk, kk.index + kk[0].length),
              Kk = null === uk || void 0 === dk ? null : Vk(uk[dk], Tk);
            if (null === Kk) continue;
            const Qk = (null !== (wk = ek.calls) && void 0 !== wk ? wk : []).find((kk => {
              var ek;
              return kk.name === Ck && (0, Sk.f)(kk.where) === Xk && (null === (ek = kk.strings[0]) || void 0 === ek ? void 0 : ek.trim().toLowerCase()) === Kk.trim().toLowerCase()
            }));
            var ik;
            if (void 0 !== Qk) return {
              where: Qk.where,
              line: null !== (ik = Qk.line) && void 0 !== ik ? ik : null,
              text: Qk.strings[0]
            }
          }
        return null
      }
      const Zk = 4,
        ak = 2,
        qk = 50;

      function bk(kk) {
        var ek, Ck;
        if (null === kk || void 0 === kk) return null;
        const Xk = (null !== (ek = kk.calls) && void 0 !== ek ? ek : []).flatMap((kk => {
            let {
              name: ek,
              strings: Ck,
              where: Xk
            } = kk;
            return "onPlayerJoin" !== (0, Sk.f)(Xk) || void 0 === Ck[0] ? [] : "giveItem" === ek ? [Ck[0]] : "applyEffect" === ek ? [`the ${Ck[0]} effect`] : []
          })),
          Tk = (null !== (Ck = kk.messages) && void 0 !== Ck ? Ck : []).filter((kk => {
            let {
              where: ek
            } = kk;
            return "onPlayerJoin" === (0, Sk.f)(ek)
          })).slice(0, ak).map((kk => {
            let {
              text: ek
            } = kk;
            return JSON.stringify(ek.length > qk ? `${ek.slice(0,qk-1).trimEnd()}\u2026` : ek)
          })),
          wk = [...new Set(Xk)].slice(0, Zk),
          ik = [...0 === wk.length ? [] : [`gives ${rk(wk)}`], ...0 === Tk.length ? [] : [`says ${rk(Tk)}`]];
        return 0 === ik.length ? null : ik.join(", and ")
      }

      function rk(kk) {
        var ek;
        return kk.length <= 1 ? null !== (ek = kk[0]) && void 0 !== ek ? ek : "" : `${kk.slice(0,-1).join(", ")} and ${kk[kk.length-1]}`
      }
      const Mk = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function jk(kk) {
        return new Set(kk.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((kk => "" === kk || Mk.has(kk) ? [] : /^(?:minutes?|mins?)$/.test(kk) ? ["min"] : /^(?:seconds?|secs?)$/.test(kk) ? ["sec"] : [kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk])))
      }

      function Lk(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Xk = jk(kk),
          Sk = jk(ek);
        return Xk.size >= 2 && Xk.size >= Ck * Sk.size && [...Xk].every((kk => Sk.has(kk)))
      }

      function zk(kk) {
        var ek, Ck;
        return void 0 === kk ? null : null !== (ek = null === (Ck = /\bapi\.(\w+)/.exec(kk)) || void 0 === Ck ? void 0 : Ck[1]) && void 0 !== ek ? ek : null
      }
      const hk = .7,
        Dk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        Ek = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function sk(kk, ek, Ck, wk, Yk) {
        var dk, Kk;
        if (null === kk || null === ek || null === Yk || void 0 === Yk || kk.length > Xk.s) return null;
        const Qk = (null !== (dk = Yk.messages) && void 0 !== dk ? dk : []).filter((kk => !kk.text.includes("\u2026"))),
          Jk = Ik(Yk.constants),
          Pk = [];
        for (const Xk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const ek = Xk[1],
            Ck = Object.hasOwn(Tk, ek) ? Tk[ek] : void 0,
            Sk = void 0 === Ck ? null : Gk(kk, Xk.index + Xk[0].length),
            wk = null === Sk || void 0 === Ck ? null : Vk(Sk[Ck], Jk);
          null !== wk && Pk.push({
            name: ek,
            text: wk
          })
        }
        if (/\breplace\b/i.test(ek)) {
          var xk, ck, Ak;
          const kk = null === (xk = /`([^`\n]+)`/.exec(ek)) || void 0 === xk || null === (ck = xk[1]) || void 0 === ck ? void 0 : ck.replace(/\s+/g, " ").trim(),
            Ck = void 0 === kk ? void 0 : Qk.find((ek => void 0 !== ek.line && ek.line.replace(/\s+/g, " ").trim() === kk));
          return void 0 !== Ck && 1 === Pk.length && zk(Ck.line) === Pk[0].name && Lk(Pk[0].text, Ck.text, hk) && ik(Pk[0].text) !== ik(Ck.text) ? {
            kind: "sameWords",
            where: Ck.where,
            line: null !== (Ak = Ck.line) && void 0 !== Ak ? Ak : null,
            text: Ck.text
          } : null
        }
        const yk = new Set(Yk.callbacks.map((kk => {
            let {
              name: ek
            } = kk;
            return ek
          }))),
          Uk = new Set([...ek.matchAll(Sk.d)].map((kk => {
            let [ek] = kk;
            return ek
          })).filter((kk => yk.has(kk))));
        if (1 !== Uk.size) return null;
        const Rk = [...Uk][0],
          lk = Qk.filter((kk => (0, Sk.f)(kk.where) === Rk));
        for (const {
            name: Xk,
            text: Sk
          }
          of Pk) {
          const kk = lk.find((kk => zk(kk.line) === Xk && Lk(Sk, kk.text) && ik(Sk) !== ik(kk.text)));
          var pk;
          if (void 0 !== kk) return {
            kind: "sameWords",
            where: kk.where,
            line: null !== (pk = kk.line) && void 0 !== pk ? pk : null,
            text: kk.text
          }
        }
        const nk = lk.find((kk => void 0 !== kk.line && /\bapi\.sendMessage\b/.test(kk.line))),
          fk = Dk.test(`${null!==Ck&&void 0!==Ck?Ck:""}\n${wk}`);
        var Zk;
        if ("onPlayerJoin" === Rk && void 0 !== nk && fk && Pk.some((kk => {
            let {
              name: ek
            } = kk;
            return "sendMessage" === ek
          }))) return {
          kind: "secondMessage",
          where: nk.where,
          line: null !== (Zk = nk.line) && void 0 !== Zk ? Zk : null,
          text: nk.text
        };
        const ak = (null !== (Kk = Yk.calls) && void 0 !== Kk ? Kk : []).filter((kk => "giveItem" === kk.name && (0, Sk.f)(kk.where) === Rk && void 0 !== kk.strings[0]));
        return Ek.test(null !== Ck && void 0 !== Ck ? Ck : "") && kk.split("\n").some((kk => /\bapi\.giveItem\s*\(/.test(kk) && null !== uk(kk, ek, Yk, !0))) && ak.length > 0 ? {
          kind: "gives",
          where: Rk,
          items: [...new Set(ak.map((kk => kk.strings[0])))]
        } : null
      }

      function Ik(kk) {
        return new Map(kk.flatMap((kk => {
          var ek;
          let {
            name: Ck,
            value: Xk
          } = kk;
          const Sk = null === (ek = /^(["'`])(.*)\1$/.exec(Xk)) || void 0 === ek ? void 0 : ek[2];
          return void 0 === Sk ? [] : [
            [Ck, Sk]
          ]
        })))
      }
    },
    10341: (kk, ek, Ck) => {
      Ck.d(ek, {
        c: () => Sk,
        d: () => Xk,
        f: () => Tk,
        j: () => wk,
        m: () => ik
      });
      const Xk = /\b(?:on[A-Z]\w*|tick)\b/g,
        Sk = /tick|loop|update/i;

      function Tk(kk) {
        return kk.split(" > ")[0].trim()
      }

      function wk(kk) {
        return kk.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((kk => kk.split(">").map((kk => kk.trim()))))
      }

      function ik(kk) {
        var ek;
        const Ck = kk.trim(),
          Xk = null === (ek = /^\((.*)\)$/.exec(Ck)) || void 0 === ek ? void 0 : ek[1];
        if (void 0 === Xk) return Ck;
        let Sk = 0;
        for (const Tk of Xk)
          if (Sk += "(" === Tk ? 1 : ")" === Tk ? -1 : 0, Sk < 0) return Ck;
        return Xk.trim()
      }
    },
    10328: (kk, ek, Ck) => {
      Ck.d(ek, {
        c: () => nk,
        f: () => fk
      });
      var Xk = Ck(10304),
        Sk = Ck(8686);
      const Tk = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        wk = /(<=|>=|<|>)\s*$/,
        ik = /^\s*(<=|>=|<|>)(?![<>=])/,
        Gk = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Vk = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Yk = 50,
        dk = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function uk(kk) {
        return Tk.test(kk.split(".").pop())
      }

      function Kk(kk, ek, Ck) {
        let Xk = 0,
          Sk = ek;
        for (; Sk >= 0 && Sk < kk.length; Sk += Ck) {
          const ek = kk[Sk],
            Tk = 1 === Ck ? ")]}" : "([{";
          if ((1 === Ck ? "([{" : ")]}").includes(ek)) Xk++;
          else if (Tk.includes(ek)) {
            if (0 === Xk) break;
            Xk--
          } else if (0 === Xk) {
            const Xk = 1 === Ck ? kk.slice(Sk, Sk + 2) : kk.slice(Sk - 1, Sk + 1),
              Tk = ">" === ek && "=" === kk[Sk - 1];
            if ("&&" === Xk || "||" === Xk || "?:,;".includes(ek) || "=" === ek && "<=" !== Xk && ">=" !== Xk || Tk) break;
            if ("!" === ek && -1 === Ck && "=" !== kk[Sk + 1]) return null
          }
        }
        const Tk = (1 === Ck ? kk.slice(ek, Sk) : kk.slice(Sk + 1, ek + 1)).trim();
        return "" === Tk || Tk.includes("\u2026") || 0 !== Xk ? null : Tk
      }
      const Qk = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Jk = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Pk = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        xk = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function ck(kk) {
        return kk.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function Ak(kk) {
        const ek = ck(kk);
        return /^(?:cost|price)$/.test(ek.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(ek[0]) || /^(?:needed|required)$/.test(ek.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const yk = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Uk = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Rk = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function lk(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (ek.length > Yk) return null;
        if (Xk) return {
          hint: `a bigger ${kk} makes \`${ek}\` true later, so it lasts longer`,
          ...Qk
        };
        const ik = `a bigger ${kk} makes \`${ek}\` true ${Ck?"more":"less"} often`,
          Gk = function(kk, ek, Ck, Xk) {
            var Sk, Tk;
            if (null === ek || ! function(kk) {
                const ek = ck(kk);
                return ek.includes("void") || ek.includes("height") || "y" === ek.at(-1) && ek.some((kk => Rk.test(kk)))
              }(kk) || !Uk.test(ek)) return null;
            const [wk, ik] = Xk ? ["sooner", "later"] : ["later", "sooner"], Gk = null !== Ck && /^-?\d+(?:\.\d+)?$/.test(Ck.trim()) ? Number(Ck) : null, Vk = null !== (Sk = null === Ck || void 0 === Ck || null === (Tk = Ck.trim().split(".")[1]) || void 0 === Tk ? void 0 : Tk.length) && void 0 !== Sk ? Sk : 0, Yk = kk => Number(((null !== Gk && void 0 !== Gk ? Gk : 0) + kk).toFixed(Vk)), dk = null === Gk ? "" : ` (${Yk(3)} ${wk} than ${Gk}, ${Yk(-3)} ${ik})`;
            return {
              bigger: `higher = players are caught ${wk}`,
              smaller: `lower = players are caught ${ik}`,
              example: dk
            }
          }(kk, Sk, Tk, Ck !== wk);
        var Vk;
        return null === Gk ? Ck && null !== Sk && xk.test(Sk) ? {
          hint: ik,
          ...Pk
        } : {
          hint: ik,
          ...null !== (Vk = Ak(kk)) && void 0 !== Vk ? Vk : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${ik}: ${Gk.bigger}${Gk.example}`,
          bigger: Gk.bigger,
          smaller: Gk.smaller
        }
      }

      function pk(kk, ek) {
        const Ck = (0, Xk.g)(kk);
        if (function(kk, ek) {
            const Ck = new RegExp(`^\\s*${(0,Xk.g)(kk)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...ek.matchAll(/\bsetTimeout\s*\(/g)].some((kk => {
              const Xk = function(kk, ek) {
                let Ck = 0,
                  Xk = null,
                  Sk = -1;
                for (let Tk = ek; Tk < kk.length; Tk++) {
                  const ek = kk[Tk];
                  if (null !== Xk) "\\" === ek ? Tk++ : ek === Xk && (Xk = null);
                  else if ('"' === ek || "'" === ek || "`" === ek) Xk = ek;
                  else if ("([{".includes(ek)) Ck++;
                  else if (")]}".includes(ek)) {
                    if (0 === Ck) return -1 === Sk ? null : kk.slice(Sk + 1, Tk);
                    Ck--
                  } else "," === ek && 0 === Ck && (Sk = Tk)
                }
                return null
              }(ek, kk.index + kk[0].length);
              return null !== Xk && Ck.test(Xk)
            }))
          }(kk, ek)) return {
          hint: `a bigger ${kk} makes the wait before it runs longer`,
          ...Jk
        };
        const Sk = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Ck}(?![\\w$])(?!\\s*[/-])`);
        return uk(kk) && Sk.test(ek) ? {
          hint: `a bigger ${kk} makes it last longer`,
          ...Qk
        } : null
      }

      function nk(kk, ek) {
        var Ck;
        return null !== (Ck = function(kk, ek, Ck) {
          const Tk = `${(0,Xk.g)(kk)}(?![\\w$])`,
            Yk = kk => (0, Sk.c)(kk, new RegExp(Tk), Sk.g).length > 0;
          for (const Xk of (0, Sk.c)(ek, new RegExp(Tk, "g"), Sk.g)) {
            const Tk = ek.slice(0, Xk.index),
              Qk = ek.slice(Xk.index + kk.length),
              Jk = (0, Sk.c)(Tk, wk, (0, Sk.f)("<>=!"))[0];
            if (void 0 !== Jk && Gk.test(Qk)) {
              const Xk = Jk[1],
                Sk = Kk(ek, Tk.length - Jk[0].length - 1, -1);
              if (null !== Sk && !Yk(Sk)) {
                const ek = Xk.startsWith(">") && uk(kk) && dk.test(Sk);
                return lk(kk, `${Sk} ${Xk} ${kk}`, Xk.startsWith("<"), ek, Sk, Ck, yk.test(Qk))
              }
            }
            const Pk = ik.exec(Qk);
            if (null !== Pk && Vk.test(Tk)) {
              const Sk = Pk[1],
                Tk = Kk(ek, Xk.index + kk.length + Pk[0].length, 1);
              if (null !== Tk && !Yk(Tk)) return lk(kk, `${kk} ${Sk} ${Tk}`, Sk.startsWith(">"), !1, Tk, Ck, yk.test(Qk))
            }
          }
          return null
        }(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ck ? Ck : pk(kk, ek)
      }

      function fk(kk, ek) {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = nk(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Xk ? void 0 : Xk.hint) && void 0 !== Ck ? Ck : null
      }
    },
    10326: (kk, ek, Ck) => {
        Ck.d(ek, {
          B: () => Bk,
          D: () => Lk,
          E: () => Jk,
          H: () => Pk,
          L: () => Wk,
          M: () => ck,
          b: () => Qk,
          f: () => Yk,
          j: () => Ik,
          l: () => hk,
          o: () => Gk,
          r: () => qk,
          v: () => rk,
          z: () => Rk
        });
        var Xk = Ck(10328),
          Sk = Ck(10334),
          Tk = Ck(10348);
        const wk = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          ik = /[\u0000-\u001f\u007f-\u009f]/g;

        function Gk(kk, ek) {
          const Ck = kk.replace(wk, "").replace(ik, " ").replace(/\s+/g, " ").trim();
          return Ck.length > ek ? `${Vk(Ck,ek-1).trimEnd()}\u2026` : Ck
        }

        function Vk(kk, ek) {
          const Ck = kk.charCodeAt(ek - 1);
          return kk.slice(0, Ck >= 55296 && Ck <= 56319 ? ek - 1 : ek)
        }

        function Yk(kk, ek) {
          return kk.length <= ek ? kk : `${Vk(kk,Math.max(0,ek-1))}\u2026`
        }
        const dk = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          uk = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Kk = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Qk(kk) {
          var ek, Ck, Xk, Sk;
          const Tk = Gk(kk, 1 / 0);
          if ("" === Tk) return "empty";
          const wk = null !== (ek = null === (Ck = Tk.match(dk)) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0,
            ik = null !== (Xk = null === (Sk = Tk.match(Kk)) || void 0 === Sk ? void 0 : Sk.length) && void 0 !== Xk ? Xk : 0;
          return wk > 0 && (uk.test(Tk) ? wk >= ik : wk >= 2 && wk > ik) ? "updateNotes" : "description"
        }

        function Jk(kk) {
          return `game-text-${kk}`
        }

        function Pk() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const xk = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function ck(kk, ek) {
          let Ck = ek;
          for (let Xk = ""; Ck !== Xk;) Xk = Ck, Ck = Ck.replace(xk, "");
          return `<${kk}>\n${Ck}\n</${kk}>`
        }
        const Ak = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          yk = .15,
          Uk = 100,
          Rk = "Messages my game sends";

        function lk(kk) {
          return kk.map((kk => {
                let {
                  text: ek,
                  where: Ck,
                  line: Xk
                } = kk;
                return void 0 === Xk ? `- ${Ck}: ${JSON.stringify(Yk(ek,Uk))}` : `- ${Ck}, current line ${Sk=Xk,Sk.includes("`")?`\`\` ${Sk} \`\``: `\`${Sk}\``
              }
              `;var Sk}))}const pk=/[<>*/%+]|-\s*[\w(]|[!=]==?/,nk=.2;function fk(kk){return kk>=1e3?Math.round(kk/100)/10+"k":String(kk)}function Zk(kk,ek){return kk.length>ek?`
              $ {
                Vk(kk, ek - 2)
              }
              \u2026.
              `:kk}function ak(kk,ek,Ck){const Xk=[];let Sk=0;for(const[Tk,wk]of kk.entries()){const ik=kk.length-Tk-1,Gk=ik>0?Ck(ik).length+1:0;if(Sk+wk.length+1+Gk>ek){const Sk=kk.length-Tk;return 0===Xk.length&&Ck(Sk).length>ek?[]:[...Xk,Ck(Sk)]}Xk.push(wk),Sk+=wk.length+1}return Xk}const qk=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),bk=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],rk=Object.fromEntries(bk.map((kk=>{let{callback:ek,params:Ck}=kk;return[ek,Ck]}))),Mk=2;function jk(kk,ek){const Ck=[];for(const Xk of(null!==ek&&void 0!==ek?ek:[]).slice(0,Mk)){if(null===Xk)break;Ck.push(Xk)}return 0===Ck.length?kk:`
              $ {
                kk
              }($ {
                Ck.join(", ")
              })`}function Lk(kk,ek){let Ck=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const Xk=new Map(kk.callbacks.map((kk=>{let{name:ek,params:Ck}=kk;return[ek,Ck]}))),Sk=[...ek,...Xk.keys()].join(" "),Tk=bk.filter((kk=>{let{callback:ek,pattern:Tk,isOnlyDefined:wk}=kk;return(!Ck||"tick"!==ek)&&(Xk.has(ek)||!0!==wk&&(void 0===Tk||Tk.test(Sk)))})),wk=hk(kk),ik=Tk.map((kk=>{let{callback:ek,action:Ck,params:Sk}=kk;const Tk=Xk.has(ek),ik=Xk.get(ek),Gk=jk(ek,Tk?ik:Sk),Vk=Tk&&0===(null===ik||void 0===ik?void 0:ik.length)&&Sk.length>0?`, add its parameter$ {
                1 === Sk.length ? "" : "s"
              }
              $ {
                Sk.join(", ")
              }
              `:"";return`
              $ {
                Gk
              }($ {
                  Ck
                }
                $ {
                  Tk || wk ? "" : ", not in my code yet"
                }
                $ {
                  Vk
                })`})),Gk=Ck?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                ik.join(", ")
              }.$ {
                Gk
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const zk=/past \d+k characters|don'
              t parse / ;

              function hk(kk) {
                return kk.omitted.some((kk => zk.test(kk)))
              }
              const Dk = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Ek = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, sk = /snapshot|balance|heartbeat|periodic|autosave/i;

              function Ik(kk, ek, Ck) {
                var Xk;
                const Sk = (null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.events) && void 0 !== Xk ? Xk : []).filter((ek => ek.isLiteralType && ek.eventType.toLowerCase() === kk.toLowerCase()));
                return Sk.length > 0 && Sk.every((kk => {
                  let {
                    where: ek,
                    guard: Ck
                  } = kk;
                  const Xk = ek.split(" > ")[0];
                  return Dk.has(Xk) || "tick" === ek && (null === Ck || Ek.test(Ck))
                })) ? "timed" : sk.test(kk) || sk.test(ek) ? "named" : null
              }

              function tk(kk) {
                return `fires when: ${kk.where}${null===kk.guard?"":` if ${kk.guard}`}`
              }

              function Wk(kk, ek, Ck) {
                var Sk;
                let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ek.length;
                const ik = kk => Math.floor(Ck * Ak[kk]),
                  Gk = [],
                  Vk = kk.sources.map((kk => `${kk.name} (${fk(kk.chars)} characters)`)),
                  dk = `Code: ${fk(kk.totalChars)} characters, ${kk.codeBlockCount} code block${1===kk.codeBlockCount?"":"s"}, ${kk.style}. Largest: ${Vk.join(", ")}.`;
                Gk.push(Zk(dk, ik("sources")));
                const uk = new Map;
                for (const Xk of kk.events) {
                  var Kk;
                  const kk = Xk.isLiteralType ? Xk.eventType : `(${Xk.eventType})`;
                  uk.set(kk, [...null !== (Kk = uk.get(kk)) && void 0 !== Kk ? Kk : [], Xk])
                }
                const Qk = new Map([...uk].map((kk => {
                    let [ek, Ck] = kk;
                    return [ek.toLowerCase(), {
                      eventType: ek,
                      events: Ck
                    }]
                  }))),
                  Jk = new Set;
                let Pk = !1;
                const xk = kk => {
                    const ek = uk.has(kk) ? {
                      eventType: kk,
                      events: uk.get(kk)
                    } : Qk.get(kk.toLowerCase());
                    return void 0 === ek ? Pk = !0 : Jk.add(ek.eventType), ek
                  },
                  ck = ek.slice(0, wk).map((kk => {
                    let {
                      eventType: ek
                    } = kk;
                    const Ck = xk(ek);
                    return void 0 === Ck ? `- ${ek}: not in the current code` : `- ${ek}: ${function(kk){const ek=kk.map(tk),Ck=[...new Set(kk.flatMap((kk=>null===kk.numberExpression?[]:[kk.numberExpression])))],Xk=[...new Set(kk.flatMap((kk=>null===kk.valueExpression?[]:[kk.valueExpression])))];return[...ek,...Xk.length>0?[`value = ${Xk.join(" or ")}`]:[],...Ck.length>0?[`number = ${Ck.join(" or ")}`]:[],...kk.some((kk=>!kk.hasPosition))?[]:["with a position"]].join("; ")}(Ck.events)}`
                  }));
                for (const {
                    eventType: Xk
                  }
                  of ek.slice(wk)) xk(Xk);
                ck.length > 0 && Gk.push("Events in my data, and where my code sends them:", ...ak(ck, ik("events"), (kk => `- and ${kk} more`)));
                const bk = [...uk.keys()].filter((kk => !Jk.has(kk) && (!Pk || uk.get(kk).some((kk => kk.isLiteralType)))));
                if (bk.length > 0) {
                  const kk = `Events my code already sends that my data doesn't show yet, so they are built already: ${bk.join(", ")}.`;
                  Gk.push(Zk(kk, ik("codeOnlyEvents")))
                }
                if (kk.analyticsHelpers.length > 0 && Gk.push(`My code sends events through its own function${1===kk.analyticsHelpers.length?"":"s"} ${kk.analyticsHelpers.join(", ")}.`), Gk.push(kk.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), kk.callbacks.length > 0) {
                  const ek = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${kk.callbacks.map((kk=>{const ek=[qk.get(kk.name),kk.chars>0?`${fk(kk.chars)} characters`:void 0].filter((kk=>void 0!==kk)),Ck=jk(kk.name,kk.params);return ek.length>0?`${Ck} (${ek.join(", ")})`:Ck})).join(", ")}.`;
                  Gk.push(Zk(ek, ik("callbacks")))
                } else Gk.push("My code defines no game callbacks.");
                const rk = null !== (Sk = kk.messages) && void 0 !== Sk ? Sk : [];
                let Mk = ik("playerText");
                if (rk.length > 0) {
                  const kk = [`${Rk} players, with where and its current line if known:`, ...ak(lk(rk), Math.floor(Ck * yk), (kk => `- and ${kk} more`))];
                  Gk.push(...kk), Mk -= kk.join("\n").length + 1
                }
                const Lk = rk.map((kk => {
                    let {
                      text: ek
                    } = kk;
                    return ek.toLowerCase()
                  })),
                  zk = kk.playerText.filter((kk => {
                    const ek = kk.toLowerCase().trim();
                    return !Lk.some((kk => kk.includes(ek)))
                  })).map((kk => `- ${JSON.stringify(Yk(kk,Uk))}`)),
                  hk = rk.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                zk.length > 0 && Mk > hk.length && Gk.push(hk, ...ak(zk, Mk, (kk => `- and ${kk} more`)));
                const Dk = 0 === kk.omitted.length ? null : Zk(`Left out of this summary of my code: ${kk.omitted.join("; ")}.`, ik("notes")),
                  Ek = Ck - Gk.join("\n").length - 1 - (null === Dk ? 0 : Dk.length + 1);
                return Gk.push(... function(kk, ek) {
                  let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
                  const Sk = kk.map((kk => {
                      let {
                        name: ek,
                        value: Ck,
                        declaredWith: Xk
                      } = kk;
                      const Sk = (0, Tk.f)(ek);
                      return null !== Sk ? `${Sk.object} { ${Sk.key}: ${Ck} }` : `${void 0===Xk?"":`${Xk} `}${ek} = ${Ck}`
                    })),
                    wk = kk.map((kk => void 0 === kk.usedIn ? null : (0, Xk.f)(kk.name, kk.usedIn, kk.value))),
                    ik = ek => null !== wk[ek] ? 2 : Number(pk.test(kk[ek].usedIn)),
                    Gk = kk.map(((kk, ek) => ({
                      index: ek,
                      usedIn: kk.usedIn
                    }))).filter((kk => {
                      let {
                        usedIn: ek
                      } = kk;
                      return void 0 !== ek
                    })).sort(((kk, ek) => ik(kk.index) - ik(ek.index) || ek.index - kk.index)),
                    Vk = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let Xk = 0; Xk < Gk.length; Xk++) {
                    const Ck = new Set(Gk.slice(0, Xk).map((kk => {
                        let {
                          index: ek
                        } = kk;
                        return ek
                      }))),
                      Tk = kk.map(((kk, ek) => {
                        if (void 0 === kk.usedIn || Ck.has(ek)) return `- ${Sk[ek]}`;
                        const Xk = wk[ek];
                        return null === Xk ? `- ${Sk[ek]}, used in: ${kk.usedIn}` : `- ${Sk[ek]}, used in: ${kk.usedIn.replace(/;$/,"")}. So ${Xk}`
                      }));
                    if ([Vk, ...Tk].join("\n").length <= ek) return [Vk, ...Tk]
                  }
                  const Yk = ak(Sk, Math.min(ek, Ck) - 40, (kk => `and ${kk} more`));
                  return 0 === Yk.length ? [] : [`Constants my code is tuned by: ${vk(Yk).join("; ")}.`]
                }(kk.constants, Math.max(ik("constants"), Math.min(Ek, Math.floor(Ck * nk))), ik("constants"))), null !== Dk && Gk.push(Dk), Gk
              }
              const Hk = /^(.+?) \{ (.*) \}$/;

              function vk(kk) {
                const ek = [];
                let Ck = null;
                for (const Sk of kk) {
                  var Xk;
                  const kk = Hk.exec(Sk);
                  null === kk || (null === (Xk = Ck) || void 0 === Xk ? void 0 : Xk.object) !== kk[1] ? (Ck = null === kk ? null : {
                    object: kk[1],
                    properties: [kk[2]]
                  }, ek.push(Sk)) : (Ck.properties.push(kk[2]), ek[ek.length - 1] = `${Ck.object} { ${Ck.properties.join(", ")} }`)
                }
                return ek
              }
              const mk = 8, Ok = 4, gk = 4, Nk = 60;

              function Bk(kk, ek) {
                var Ck, Xk, Tk;
                const wk = [],
                  ik = ek.slice(0, mk).map((kk => {
                    let {
                      eventType: ek,
                      values: Ck
                    } = kk;
                    const Xk = (null !== Ck && void 0 !== Ck ? Ck : []).filter((kk => "" !== kk)),
                      Sk = Xk.slice(0, Ok).join(", ");
                    return 0 === Xk.length ? ek : `${ek} (${Sk}${Xk.length>Ok?", \u2026":""})`
                  })),
                  Gk = new Set(ek.map((kk => {
                    let {
                      eventType: ek
                    } = kk;
                    return ek.toLowerCase()
                  }))),
                  Vk = (null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.events) && void 0 !== Ck ? Ck : []).filter((kk => kk.isLiteralType && !Gk.has(kk.eventType.toLowerCase()))).map((kk => kk.eventType)),
                  dk = [...ik, ...new Set(Vk)].slice(0, mk + 2);
                dk.length > 0 && wk.push(`- Logs these custom events: ${dk.join(", ")}.`);
                const uk = (0, Sk.D)(kk);
                if (null !== uk && wk.push(`- When a player joins (onPlayerJoin), my code already ${uk}.`), null !== kk && 0 === (null !== (Xk = null === (Tk = kk.messages) || void 0 === Tk ? void 0 : Tk.length) && void 0 !== Xk ? Xk : 0)) {
                  const ek = kk.playerText.slice(0, gk).map((kk => JSON.stringify(Yk(kk, Nk))));
                  ek.length > 0 && wk.push(`- Already shows players messages like ${ek.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return wk
              }
            }, 10348: (kk, ek, Ck) => {
              Ck.d(ek, {
                b: () => Gk,
                c: () => Rk,
                d: () => Pk,
                f: () => ik,
                j: () => Sk,
                n: () => wk,
                r: () => Kk,
                t: () => Yk,
                v: () => uk,
                y: () => Vk
              });
              const Xk = [{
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
                Sk = new Set(Xk.map((kk => {
                  let {
                    call: ek
                  } = kk;
                  return /^api\.(\w+)/.exec(ek)[1]
                }))),
                Tk = "Game API calls";

              function wk() {
                return [`${Tk}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Xk.map((kk => {
                  let {
                    call: ek,
                    does: Ck
                  } = kk;
                  return `- \`${ek}\`: ${Ck}`
                }))]
              }

              function ik(kk) {
                const ek = kk.lastIndexOf(".");
                return -1 === ek ? null : {
                  object: kk.slice(0, ek),
                  key: kk.slice(ek + 1)
                }
              }

              function Gk(kk) {
                const ek = new Map;
                for (const {
                    name: Tk
                  }
                  of kk) {
                  var Ck, Xk, Sk;
                  const kk = null !== (Ck = null === (Xk = ik(Tk)) || void 0 === Xk ? void 0 : Xk.key) && void 0 !== Ck ? Ck : Tk;
                  ek.set(kk, (null !== (Sk = ek.get(kk)) && void 0 !== Sk ? Sk : 0) + 1)
                }
                return ek
              }

              function Vk(kk, ek) {
                var Ck;
                const Xk = null === (Ck = ik(kk)) || void 0 === Ck ? void 0 : Ck.key;
                return void 0 !== Xk && 1 === ek.get(Xk) ? Xk : null
              }

              function Yk(kk) {
                const ek = kk.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(ek) ? Number(ek.replace(/_/g, "")) : null
              }

              function dk(kk) {
                const {
                  name: ek,
                  value: Ck,
                  declaredWith: Xk,
                  isOwnLine: Sk
                } = kk;
                if (void 0 === Xk || !0 !== Sk || Ck.includes("\u2026") || /^["'`]/.test(Ck)) return null;
                const Tk = ik(ek);
                return null === Tk ? `${Xk} ${ek} = ${Ck}` : `${Tk.key}: ${Ck},`
              }

              function uk(kk) {
                return null === kk || void 0 === kk ? null : new Map(kk.constants.flatMap((kk => {
                  const ek = dk(kk);
                  return null === ek ? [] : [
                    [kk.name, ek]
                  ]
                })))
              }

              function Kk(kk) {
                const ek = dk(kk);
                if (null === ek) return null;
                const Ck = ik(kk.name);
                return `current line \`${ek}\`${null===Ck?"":` inside \`${Ck.object}\``}`
              }
              const Qk = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Jk = 200;

              function Pk(kk) {
                const ek = kk.length > Jk ? null : Qk.exec(kk.trim());
                return null === ek ? null : {
                  path: ek[2],
                  value: ek[3].trim()
                }
              }
              const xk = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                ck = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                Ak = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                yk = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Uk = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Rk(kk, ek, Ck, Xk) {
                var Sk, Tk, wk;
                let Gk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Vk = kk.split("\n").filter((kk => "" !== kk.trim())),
                  Yk = 1 === Vk.length ? Vk[0].trim() : "",
                  dk = Yk.length > Jk ? null : Qk.exec(Yk);
                if (null === dk) return {
                  code: kk,
                  where: ek
                };
                const [, uk, Kk, Pk] = dk, Rk = ik(Kk), pk = null !== (Sk = null === Rk || void 0 === Rk ? void 0 : Rk.key) && void 0 !== Sk ? Sk : Kk, nk = `${pk}: ${Pk.trim()},`, fk = null === ek || null === (Tk = Ak.exec(ek)) || void 0 === Tk ? void 0 : Tk[1];
                if (null !== Rk && void 0 !== fk && !lk(fk, Rk.object)) return {
                  code: kk,
                  where: ek
                };
                if (null !== ek && (null === (wk = xk.exec(ek)) || void 0 === wk ? void 0 : wk[1]) === pk) return {
                  code: nk,
                  where: ek
                };
                const Zk = null === ek ? null : ck.exec(ek);
                if (null === Rk && void 0 === uk && (null === Zk || void 0 === Zk ? void 0 : Zk[2]) === Kk) return {
                  code: `${Zk[1]} ${Kk} = ${Pk.trim()}`,
                  where: ek
                };
                if (null === Rk || !0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.has(Kk))) return {
                  code: kk,
                  where: ek
                };
                if (!(null === ek || /\breplace the line\b/i.test(ek) || [...ek.matchAll(Uk)].some((kk => {
                    let [ek] = kk;
                    return lk(ek, Rk.object)
                  })))) return {
                  code: kk,
                  where: ek
                };
                const ak = null === Gk || void 0 === Gk ? void 0 : Gk.get(Kk),
                  qk = null === ek ? null : yk.exec(ek),
                  bk = void 0 !== ak && ak.startsWith(`${pk}:`) ? ak : null !== qk && qk[1] === Kk ? `${pk}: ${qk[2].trim()},` : null;
                return null !== bk ? {
                  code: nk,
                  where: `${Xk("Replace the line")} \`${bk}\` ${Xk("inside")} \`${Rk.object}\``
                } : {
                  code: nk,
                  where: void 0 === fk ? `${Xk("Replace the line starting")} \`${pk}:\` ${Xk("inside")} \`${Rk.object}\`` : ek
                }
              }

              function lk(kk, ek) {
                return kk === ek || ek.startsWith(`${kk}.`)
              }
            }, 10304: (kk, ek, Ck) => {
              Ck.d(ek, {
                B: () => Pk,
                C: () => Ak,
                D: () => Uk,
                H: () => ck,
                L: () => dk,
                M: () => Vk,
                O: () => Kk,
                b: () => Qk,
                d: () => ik,
                g: () => wk,
                h: () => Jk,
                l: () => uk,
                o: () => Yk,
                r: () => Tk,
                s: () => Sk,
                w: () => yk,
                x: () => Rk
              });
              var Xk = Ck(8686);
              const Sk = 2e3,
                Tk = 2e4;

              function wk(kk) {
                return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function ik(kk) {
                return kk.replace(/\$/g, "\\$")
              }
              const Gk = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Vk(kk, ek) {
                Gk.lastIndex = ek;
                const Ck = Gk.exec(kk);
                return Ck.index + Ck[0].length
              }

              function Yk(kk) {
                return (0, Xk.q)(kk, /\s+/g, (0, Xk.l)(".!?")).flatMap((kk => kk.split("\n")))
              }

              function dk(kk, ek) {
                let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
                const Xk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
                  Sk = Xk.filter((kk => kk < ek)),
                  Tk = Xk.find((kk => kk >= Ck));
                return [0 === Sk.length ? 0 : Sk.at(-1) + 1, void 0 === Tk ? kk.length : Tk + 1]
              }

              function uk(kk, ek) {
                const Ck = kk.charCodeAt(ek - 1);
                return kk.slice(0, ek > 0 && ek < kk.length && Ck >= 55296 && Ck <= 56319 ? ek - 1 : ek)
              }

              function Kk(kk, ek) {
                return `${ek}${kk.replace(/\\/g,"\\\\").split(ek).join(`\\${ek}`)}${ek}`
              }

              function Qk(kk) {
                return kk.charAt(0).toUpperCase() + kk.slice(1)
              }

              function Jk(kk) {
                return Math.round(kk).toLocaleString("en-US")
              }

              function Pk(kk) {
                return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
              }
              const xk = 3;

              function ck(kk, ek) {
                return Pk(kk).filter((kk => kk.length >= xk && !/\d/.test(kk))).map((kk => `${kk} ${ek}`))
              }

              function Ak(kk) {
                return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(wk).join("[`:_\\s]+")
              }

              function yk(kk) {
                return Pk(kk.split(".").pop())
              }

              function Uk(kk) {
                return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Rk(kk) {
                let ek = null;
                return () => {
                  const Ck = ek ??= kk();
                  return Ck.catch((() => {
                    ek === Ck && (ek = null)
                  })), Ck
                }
              }
            }
          };
          Object.freeze(modules);
          for (const kk in modules) Object.freeze(modules[kk]);