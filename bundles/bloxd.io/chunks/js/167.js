export const id = 167;
export const ids = [167];
export const modules = {
    9522: (kk, Rk, jk) => {
      jk.d(Rk, {
        c: () => xk,
        e: () => yk,
        i: () => Ck,
        m: () => ak,
        n: () => ik,
        o: () => bk,
        q: () => Ak,
        r: () => ck,
        s: () => Lk,
        v: () => Hk
      });
      var rk = jk(9469),
        Yk = jk(9527);
      const Qk = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        wk = new Set(["giveItem", "applyEffect"]);

      function Tk(kk) {
        return kk.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function ck(kk, Rk) {
        const jk = [];
        let rk = 0,
          Yk = null,
          Qk = Rk;
        for (let wk = Rk; wk < kk.length; wk++) {
          const Rk = kk[wk];
          if (null !== Yk) "\\" === Rk ? wk++ : Rk === Yk && (Yk = null);
          else if ('"' === Rk || "'" === Rk || "`" === Rk) Yk = Rk;
          else if ("([{".includes(Rk)) rk++;
          else if (")]}".includes(Rk)) {
            if (0 === rk) return jk.push(kk.slice(Qk, wk).trim()), jk;
            rk--
          } else "," === Rk && 0 === rk && (jk.push(kk.slice(Qk, wk).trim()), Qk = wk + 1)
        }
        return null
      }

      function yk(kk, Rk) {
        var jk, rk, Yk, Qk;
        const wk = null !== (jk = null !== (rk = null === (Yk = /^\[\s*(.*?)\s*\]$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === Yk ? void 0 : Yk[1]) && void 0 !== rk ? rk : kk) && void 0 !== jk ? jk : "",
          Tk = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(wk);
        return null !== Tk ? Tk[2] : null !== (Qk = Rk.get(wk)) && void 0 !== Qk ? Qk : null
      }

      function Uk(kk) {
        const Rk = /\bapi\.\w+\s*\(/.exec(kk);
        return null === Rk ? null : ck(kk, Rk.index + Rk[0].length)
      }

      function Ak(kk, Rk, jk, rk) {
        var Yk, Qk;
        const wk = null === (Yk = Uk(Rk)) || void 0 === Yk ? void 0 : Yk[0];
        if (void 0 === kk || void 0 === wk) return !1;
        if (kk.replace(/\s+/g, "") === wk.replace(/\s+/g, "")) return !0;
        const Tk = null === (Qk = rk.callbacks.find((kk => {
            let {
              name: Rk
            } = kk;
            return Rk === jk
          }))) || void 0 === Qk ? void 0 : Qk.params,
          ck = (null !== Tk && void 0 !== Tk ? Tk : []).filter((kk => null !== kk && /player|id$|^p$/i.test(kk)));
        return void 0 !== Tk && 1 === ck.length
      }

      function Ck(kk, Rk, jk) {
        let Uk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || null === Rk || null === jk || void 0 === jk || kk.length > rk.s || /\breplace\b/i.test(Rk)) return null;
        const Ck = new Set(jk.callbacks.map((kk => {
            let {
              name: Rk
            } = kk;
            return Rk
          }))),
          Ek = [...Rk.matchAll(Yk.c)].map((kk => {
            let [Rk] = kk;
            return Rk
          })).filter((kk => Ck.has(kk)));
        if (1 !== new Set(Ek).size) return null;
        const Gk = Ek[0],
          Lk = Vk(jk.constants);
        for (const rk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Dk;
          const Rk = rk[1],
            Ck = ck(kk, rk.index + rk[0].length);
          if (null === Ck) continue;
          const Ek = Object.hasOwn(Qk, Rk) ? Qk[Rk] : void 0;
          if (void 0 !== Ek) {
            var bk;
            const kk = yk(Ck[Ek], Lk),
              rk = null === kk ? void 0 : (null !== (bk = jk.messages) && void 0 !== bk ? bk : []).find((jk => {
                var rk;
                const Qk = void 0 === jk.line || null === (rk = /\bapi\.(\w+)/.exec(jk.line)) || void 0 === rk ? void 0 : rk[1];
                return (0, Yk.e)(jk.where) === Gk && !jk.text.includes("\u2026") && Tk(jk.text) === Tk(kk) && (void 0 === Qk || Qk === Rk)
              }));
            var Bk;
            if (void 0 !== rk) return {
              where: rk.where,
              line: null !== (Bk = rk.line) && void 0 !== Bk ? Bk : null,
              text: rk.text
            };
            continue
          }
          if (!wk.has(Rk)) continue;
          const lk = Ck.flatMap((kk => {
              const Rk = yk(kk, Lk);
              return null === Rk ? [] : [Rk]
            })),
            Sk = 0 === lk.length ? void 0 : (null !== (Dk = jk.calls) && void 0 !== Dk ? Dk : []).find((kk => kk.name === Rk && (0, Yk.e)(kk.where) === Gk && kk.strings.join("\n") === lk.join("\n") && (void 0 === kk.line || Ak(Ck[0], kk.line, Gk, jk)) && (Uk || void 0 === kk.line || dk(Ck, kk.line, Lk, !0))));
          var Ik;
          if (void 0 !== Sk) return {
            where: Sk.where,
            line: null !== (Ik = Sk.line) && void 0 !== Ik ? Ik : null,
            text: Sk.strings.join(", ")
          }
        }
        return null
      }
      const Ek = /^\s*api\.\w+\s*\(/,
        Gk = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Lk(kk, Rk, jk) {
        if (null === kk || kk.length > rk.s) return null;
        const Yk = kk.split("\n"),
          Qk = [],
          wk = [];
        let Tk = "";
        for (const rk of Yk) {
          const kk = Dk(rk) && !Bk(Tk) ? Ck(rk, Rk, jk) : null;
          null !== kk && Ik(rk, kk, jk) ? Qk.push({
            line: rk.trim(),
            done: kk
          }) : wk.push(rk), "" === rk.trim() || /^\s*\/\//.test(rk) || (Tk = rk)
        }
        const ck = wk.join("\n").trim(),
          yk = ck.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Uk = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(yk);
        return 0 !== Qk.length && Uk ? {
          code: ck,
          leftOut: Qk
        } : null
      }

      function Dk(kk) {
        const Rk = Ek.exec(kk);
        if (null === Rk) return !1;
        const jk = bk(kk, Rk[0].length);
        return null !== jk && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(jk + 1))
      }

      function bk(kk, Rk) {
        let jk = 0,
          rk = null;
        for (let Yk = Rk; Yk < kk.length; Yk++) {
          const Rk = kk[Yk];
          if (null !== rk) "\\" === Rk ? Yk++ : Rk === rk && (rk = null);
          else if ('"' === Rk || "'" === Rk || "`" === Rk) rk = Rk;
          else if ("([{".includes(Rk)) jk++;
          else if (")]}".includes(Rk)) {
            if (0 === jk) return Yk;
            jk--
          }
        }
        return null
      }

      function Bk(kk) {
        const Rk = kk.replace(/\/\/.*$/, "").trim();
        return Gk.test(Rk) && !/[{;]$/.test(Rk)
      }

      function Ik(kk, Rk, jk) {
        var rk, Yk;
        if (!wk.has(null !== (rk = Jk(kk)) && void 0 !== rk ? rk : "") || null === Rk.line) return !0;
        const Qk = Uk(kk),
          Tk = Vk(null !== (Yk = null === jk || void 0 === jk ? void 0 : jk.constants) && void 0 !== Yk ? Yk : []);
        return null !== Qk && dk(Qk, Rk.line, Tk)
      }

      function dk(kk, Rk, jk) {
        var rk, Yk;
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const wk = Uk(Rk);
        if (null === wk) return !1;
        const Tk = null !== (rk = lk[null !== (Yk = Jk(Rk)) && void 0 !== Yk ? Yk : ""]) && void 0 !== rk ? rk : [],
          ck = kk => {
            var Rk;
            return null !== (Rk = yk(kk, jk)) && void 0 !== Rk ? Rk : kk.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Uk = 1; Uk < Math.max(kk.length, wk.length); Uk++) {
          var Ak, Ck;
          const Rk = null !== (Ak = kk[Uk]) && void 0 !== Ak ? Ak : Tk[Uk],
            rk = null !== (Ck = wk[Uk]) && void 0 !== Ck ? Ck : Tk[Uk];
          if (void 0 === Rk || void 0 === rk) return !1;
          if ((!Qk || null === yk(Rk, jk)) && ck(Rk) !== ck(rk)) return !1
        }
        return !0
      }
      const lk = {
          giveItem: [void 0, void 0, "1"]
        },
        Sk = {
          giveItem: 1,
          applyEffect: 1
        },
        qk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        nk = /`([^`\n]+)`/g,
        Kk = 1e3;

      function ak(kk, Rk) {
        if (null === Rk || void 0 === Rk || kk.length > Kk || !kk.includes("api.")) return null;
        const jk = new Set([...kk.matchAll(Yk.c)].map((kk => {
          let [Rk] = kk;
          return Rk
        })));
        if (jk.size > 1 || 0 === jk.size && !qk.test(kk)) return null;
        const rk = 1 === jk.size ? [...jk][0] : "onPlayerJoin",
          Qk = Vk(Rk.constants);
        for (const [, Uk] of kk.matchAll(nk))
          for (const kk of Uk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var wk;
            const jk = kk[1],
              Ak = Object.hasOwn(Sk, jk) ? Sk[jk] : void 0,
              Ck = void 0 === Ak ? null : ck(Uk, kk.index + kk[0].length),
              Ek = null === Ck || void 0 === Ak ? null : yk(Ck[Ak], Qk);
            if (null === Ek) continue;
            const Gk = (null !== (wk = Rk.calls) && void 0 !== wk ? wk : []).find((kk => {
              var Rk;
              return kk.name === jk && (0, Yk.e)(kk.where) === rk && (null === (Rk = kk.strings[0]) || void 0 === Rk ? void 0 : Rk.trim().toLowerCase()) === Ek.trim().toLowerCase()
            }));
            var Tk;
            if (void 0 !== Gk) return {
              where: Gk.where,
              line: null !== (Tk = Gk.line) && void 0 !== Tk ? Tk : null,
              text: Gk.strings[0]
            }
          }
        return null
      }
      const pk = 4,
        zk = 2,
        Fk = 50;

      function Hk(kk) {
        var Rk, jk;
        if (null === kk || void 0 === kk) return null;
        const rk = (null !== (Rk = kk.calls) && void 0 !== Rk ? Rk : []).flatMap((kk => {
            let {
              name: Rk,
              strings: jk,
              where: rk
            } = kk;
            return "onPlayerJoin" !== (0, Yk.e)(rk) || void 0 === jk[0] ? [] : "giveItem" === Rk ? [jk[0]] : "applyEffect" === Rk ? [`the ${jk[0]} effect`] : []
          })),
          Qk = (null !== (jk = kk.messages) && void 0 !== jk ? jk : []).filter((kk => {
            let {
              where: Rk
            } = kk;
            return "onPlayerJoin" === (0, Yk.e)(Rk)
          })).slice(0, zk).map((kk => {
            let {
              text: Rk
            } = kk;
            return JSON.stringify(Rk.length > Fk ? `${Rk.slice(0,Fk-1).trimEnd()}\u2026` : Rk)
          })),
          wk = [...new Set(rk)].slice(0, pk),
          Tk = [...0 === wk.length ? [] : [`gives ${Zk(wk)}`], ...0 === Qk.length ? [] : [`says ${Zk(Qk)}`]];
        return 0 === Tk.length ? null : Tk.join(", and ")
      }

      function Zk(kk) {
        var Rk;
        return kk.length <= 1 ? null !== (Rk = kk[0]) && void 0 !== Rk ? Rk : "" : `${kk.slice(0,-1).join(", ")} and ${kk[kk.length-1]}`
      }
      const tk = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function Xk(kk) {
        return new Set(kk.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((kk => "" === kk || tk.has(kk) ? [] : /^(?:minutes?|mins?)$/.test(kk) ? ["min"] : /^(?:seconds?|secs?)$/.test(kk) ? ["sec"] : [kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk])))
      }

      function xk(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const rk = Xk(kk),
          Yk = Xk(Rk);
        return rk.size >= 2 && rk.size >= jk * Yk.size && [...rk].every((kk => Yk.has(kk)))
      }

      function Jk(kk) {
        var Rk, jk;
        return void 0 === kk ? null : null !== (Rk = null === (jk = /\bapi\.(\w+)/.exec(kk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : null
      }
      const Nk = .7,
        vk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        fk = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function ik(kk, Rk, jk, wk, Uk) {
        var Ak, Ek;
        if (null === kk || null === Rk || null === Uk || void 0 === Uk || kk.length > rk.s) return null;
        const Gk = (null !== (Ak = Uk.messages) && void 0 !== Ak ? Ak : []).filter((kk => !kk.text.includes("\u2026"))),
          Lk = Vk(Uk.constants),
          Dk = [];
        for (const rk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const Rk = rk[1],
            jk = Object.hasOwn(Qk, Rk) ? Qk[Rk] : void 0,
            Yk = void 0 === jk ? null : ck(kk, rk.index + rk[0].length),
            wk = null === Yk || void 0 === jk ? null : yk(Yk[jk], Lk);
          null !== wk && Dk.push({
            name: Rk,
            text: wk
          })
        }
        if (/\breplace\b/i.test(Rk)) {
          var bk, Bk, Ik;
          const kk = null === (bk = /`([^`\n]+)`/.exec(Rk)) || void 0 === bk || null === (Bk = bk[1]) || void 0 === Bk ? void 0 : Bk.replace(/\s+/g, " ").trim(),
            jk = void 0 === kk ? void 0 : Gk.find((Rk => void 0 !== Rk.line && Rk.line.replace(/\s+/g, " ").trim() === kk));
          return void 0 !== jk && 1 === Dk.length && Jk(jk.line) === Dk[0].name && xk(Dk[0].text, jk.text, Nk) && Tk(Dk[0].text) !== Tk(jk.text) ? {
            kind: "sameWords",
            where: jk.where,
            line: null !== (Ik = jk.line) && void 0 !== Ik ? Ik : null,
            text: jk.text
          } : null
        }
        const dk = new Set(Uk.callbacks.map((kk => {
            let {
              name: Rk
            } = kk;
            return Rk
          }))),
          lk = new Set([...Rk.matchAll(Yk.c)].map((kk => {
            let [Rk] = kk;
            return Rk
          })).filter((kk => dk.has(kk))));
        if (1 !== lk.size) return null;
        const Sk = [...lk][0],
          qk = Gk.filter((kk => (0, Yk.e)(kk.where) === Sk));
        for (const {
            name: rk,
            text: Yk
          }
          of Dk) {
          const kk = qk.find((kk => Jk(kk.line) === rk && xk(Yk, kk.text) && Tk(Yk) !== Tk(kk.text)));
          var nk;
          if (void 0 !== kk) return {
            kind: "sameWords",
            where: kk.where,
            line: null !== (nk = kk.line) && void 0 !== nk ? nk : null,
            text: kk.text
          }
        }
        const Kk = qk.find((kk => void 0 !== kk.line && /\bapi\.sendMessage\b/.test(kk.line))),
          ak = vk.test(`${null!==jk&&void 0!==jk?jk:""}\n${wk}`);
        var pk;
        if ("onPlayerJoin" === Sk && void 0 !== Kk && ak && Dk.some((kk => {
            let {
              name: Rk
            } = kk;
            return "sendMessage" === Rk
          }))) return {
          kind: "secondMessage",
          where: Kk.where,
          line: null !== (pk = Kk.line) && void 0 !== pk ? pk : null,
          text: Kk.text
        };
        const zk = (null !== (Ek = Uk.calls) && void 0 !== Ek ? Ek : []).filter((kk => "giveItem" === kk.name && (0, Yk.e)(kk.where) === Sk && void 0 !== kk.strings[0]));
        return fk.test(null !== jk && void 0 !== jk ? jk : "") && kk.split("\n").some((kk => /\bapi\.giveItem\s*\(/.test(kk) && null !== Ck(kk, Rk, Uk, !0))) && zk.length > 0 ? {
          kind: "gives",
          where: Sk,
          items: [...new Set(zk.map((kk => kk.strings[0])))]
        } : null
      }

      function Vk(kk) {
        return new Map(kk.flatMap((kk => {
          var Rk;
          let {
            name: jk,
            value: rk
          } = kk;
          const Yk = null === (Rk = /^(["'`])(.*)\1$/.exec(rk)) || void 0 === Rk ? void 0 : Rk[2];
          return void 0 === Yk ? [] : [
            [jk, Yk]
          ]
        })))
      }
    },
    9527: (kk, Rk, jk) => {
      jk.d(Rk, {
        b: () => Yk,
        c: () => rk,
        e: () => Qk,
        f: () => wk,
        h: () => Tk
      });
      const rk = /\b(?:on[A-Z]\w*|tick)\b/g,
        Yk = /tick|loop|update/i;

      function Qk(kk) {
        return kk.split(" > ")[0].trim()
      }

      function wk(kk) {
        return kk.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((kk => kk.split(">").map((kk => kk.trim()))))
      }

      function Tk(kk) {
        var Rk;
        const jk = kk.trim(),
          rk = null === (Rk = /^\((.*)\)$/.exec(jk)) || void 0 === Rk ? void 0 : Rk[1];
        if (void 0 === rk) return jk;
        let Yk = 0;
        for (const Qk of rk)
          if (Yk += "(" === Qk ? 1 : ")" === Qk ? -1 : 0, Yk < 0) return jk;
        return rk.trim()
      }
    },
    9513: (kk, Rk, jk) => {
      jk.d(Rk, {
        c: () => Kk,
        e: () => ak
      });
      var rk = jk(9469),
        Yk = jk(7881);
      const Qk = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        wk = /(<=|>=|<|>)\s*$/,
        Tk = /^\s*(<=|>=|<|>)(?![<>=])/,
        ck = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        yk = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Uk = 50,
        Ak = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function Ck(kk) {
        return Qk.test(kk.split(".").pop())
      }

      function Ek(kk, Rk, jk) {
        let rk = 0,
          Yk = Rk;
        for (; Yk >= 0 && Yk < kk.length; Yk += jk) {
          const Rk = kk[Yk],
            Qk = 1 === jk ? ")]}" : "([{";
          if ((1 === jk ? "([{" : ")]}").includes(Rk)) rk++;
          else if (Qk.includes(Rk)) {
            if (0 === rk) break;
            rk--
          } else if (0 === rk) {
            const rk = 1 === jk ? kk.slice(Yk, Yk + 2) : kk.slice(Yk - 1, Yk + 1),
              Qk = ">" === Rk && "=" === kk[Yk - 1];
            if ("&&" === rk || "||" === rk || "?:,;".includes(Rk) || "=" === Rk && "<=" !== rk && ">=" !== rk || Qk) break;
            if ("!" === Rk && -1 === jk && "=" !== kk[Yk + 1]) return null
          }
        }
        const Qk = (1 === jk ? kk.slice(Rk, Yk) : kk.slice(Yk + 1, Rk + 1)).trim();
        return "" === Qk || Qk.includes("\u2026") || 0 !== rk ? null : Qk
      }
      const Gk = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Lk = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Dk = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        bk = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Bk(kk) {
        return kk.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function Ik(kk) {
        const Rk = Bk(kk);
        return /^(?:cost|price)$/.test(Rk.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(Rk[0]) || /^(?:needed|required)$/.test(Rk.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const dk = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const lk = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Sk = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function qk(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (Rk.length > Uk) return null;
        if (rk) return {
          hint: `a bigger ${kk} makes \`${Rk}\` true later, so it lasts longer`,
          ...Gk
        };
        const Tk = `a bigger ${kk} makes \`${Rk}\` true ${jk?"more":"less"} often`,
          ck = function(kk, Rk, jk, rk) {
            var Yk, Qk;
            if (null === Rk || ! function(kk) {
                const Rk = Bk(kk);
                return Rk.includes("void") || Rk.includes("height") || "y" === Rk.at(-1) && Rk.some((kk => Sk.test(kk)))
              }(kk) || !lk.test(Rk)) return null;
            const [wk, Tk] = rk ? ["sooner", "later"] : ["later", "sooner"], ck = null !== jk && /^-?\d+(?:\.\d+)?$/.test(jk.trim()) ? Number(jk) : null, yk = null !== (Yk = null === jk || void 0 === jk || null === (Qk = jk.trim().split(".")[1]) || void 0 === Qk ? void 0 : Qk.length) && void 0 !== Yk ? Yk : 0, Uk = kk => Number(((null !== ck && void 0 !== ck ? ck : 0) + kk).toFixed(yk)), Ak = null === ck ? "" : ` (${Uk(3)} ${wk} than ${ck}, ${Uk(-3)} ${Tk})`;
            return {
              bigger: `higher = players are caught ${wk}`,
              smaller: `lower = players are caught ${Tk}`,
              example: Ak
            }
          }(kk, Yk, Qk, jk !== wk);
        var yk;
        return null === ck ? jk && null !== Yk && bk.test(Yk) ? {
          hint: Tk,
          ...Dk
        } : {
          hint: Tk,
          ...null !== (yk = Ik(kk)) && void 0 !== yk ? yk : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${Tk}: ${ck.bigger}${ck.example}`,
          bigger: ck.bigger,
          smaller: ck.smaller
        }
      }

      function nk(kk, Rk) {
        const jk = (0, rk.e)(kk);
        if (function(kk, Rk) {
            const jk = new RegExp(`^\\s*${(0,rk.e)(kk)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...Rk.matchAll(/\bsetTimeout\s*\(/g)].some((kk => {
              const rk = function(kk, Rk) {
                let jk = 0,
                  rk = null,
                  Yk = -1;
                for (let Qk = Rk; Qk < kk.length; Qk++) {
                  const Rk = kk[Qk];
                  if (null !== rk) "\\" === Rk ? Qk++ : Rk === rk && (rk = null);
                  else if ('"' === Rk || "'" === Rk || "`" === Rk) rk = Rk;
                  else if ("([{".includes(Rk)) jk++;
                  else if (")]}".includes(Rk)) {
                    if (0 === jk) return -1 === Yk ? null : kk.slice(Yk + 1, Qk);
                    jk--
                  } else "," === Rk && 0 === jk && (Yk = Qk)
                }
                return null
              }(Rk, kk.index + kk[0].length);
              return null !== rk && jk.test(rk)
            }))
          }(kk, Rk)) return {
          hint: `a bigger ${kk} makes the wait before it runs longer`,
          ...Lk
        };
        const Yk = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${jk}(?![\\w$])(?!\\s*[/-])`);
        return Ck(kk) && Yk.test(Rk) ? {
          hint: `a bigger ${kk} makes it last longer`,
          ...Gk
        } : null
      }

      function Kk(kk, Rk) {
        var jk;
        return null !== (jk = function(kk, Rk, jk) {
          const Qk = `${(0,rk.e)(kk)}(?![\\w$])`,
            Uk = kk => (0, Yk.e)(kk, new RegExp(Qk), Yk.k).length > 0;
          for (const rk of (0, Yk.e)(Rk, new RegExp(Qk, "g"), Yk.k)) {
            const Qk = Rk.slice(0, rk.index),
              Gk = Rk.slice(rk.index + kk.length),
              Lk = (0, Yk.e)(Qk, wk, (0, Yk.i)("<>=!"))[0];
            if (void 0 !== Lk && ck.test(Gk)) {
              const rk = Lk[1],
                Yk = Ek(Rk, Qk.length - Lk[0].length - 1, -1);
              if (null !== Yk && !Uk(Yk)) {
                const Rk = rk.startsWith(">") && Ck(kk) && Ak.test(Yk);
                return qk(kk, `${Yk} ${rk} ${kk}`, rk.startsWith("<"), Rk, Yk, jk, dk.test(Gk))
              }
            }
            const Dk = Tk.exec(Gk);
            if (null !== Dk && yk.test(Qk)) {
              const Yk = Dk[1],
                Qk = Ek(Rk, rk.index + kk.length + Dk[0].length, 1);
              if (null !== Qk && !Uk(Qk)) return qk(kk, `${kk} ${Yk} ${Qk}`, Yk.startsWith(">"), !1, Qk, jk, dk.test(Gk))
            }
          }
          return null
        }(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== jk ? jk : nk(kk, Rk)
      }

      function ak(kk, Rk) {
        var jk, rk;
        return null !== (jk = null === (rk = Kk(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === rk ? void 0 : rk.hint) && void 0 !== jk ? jk : null
      }
    },
    9508: (kk, Rk, jk) => {
        jk.d(Rk, {
          C: () => xk,
          D: () => Lk,
          E: () => Dk,
          H: () => uk,
          L: () => Bk,
          e: () => Gk,
          i: () => Uk,
          l: () => Vk,
          m: () => Nk,
          o: () => ck,
          r: () => Fk,
          t: () => Zk,
          x: () => Sk,
          z: () => Ok
        });
        var rk = jk(9513),
          Yk = jk(9522),
          Qk = jk(9529);
        const wk = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          Tk = /[\u0000-\u001f\u007f-\u009f]/g;

        function ck(kk, Rk) {
          const jk = kk.replace(wk, "").replace(Tk, " ").replace(/\s+/g, " ").trim();
          return jk.length > Rk ? `${yk(jk,Rk-1).trimEnd()}\u2026` : jk
        }

        function yk(kk, Rk) {
          const jk = kk.charCodeAt(Rk - 1);
          return kk.slice(0, jk >= 55296 && jk <= 56319 ? Rk - 1 : Rk)
        }

        function Uk(kk, Rk) {
          return kk.length <= Rk ? kk : `${yk(kk,Math.max(0,Rk-1))}\u2026`
        }
        const Ak = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          Ck = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Ek = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Gk(kk) {
          var Rk, jk, rk, Yk;
          const Qk = ck(kk, 1 / 0);
          if ("" === Qk) return "empty";
          const wk = null !== (Rk = null === (jk = Qk.match(Ak)) || void 0 === jk ? void 0 : jk.length) && void 0 !== Rk ? Rk : 0,
            Tk = null !== (rk = null === (Yk = Qk.match(Ek)) || void 0 === Yk ? void 0 : Yk.length) && void 0 !== rk ? rk : 0;
          return wk > 0 && (Ck.test(Qk) ? wk >= Tk : wk >= 2 && wk > Tk) ? "updateNotes" : "description"
        }

        function Lk(kk) {
          return `game-text-${kk}`
        }

        function Dk() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const bk = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Bk(kk, Rk) {
          let jk = Rk;
          for (let rk = ""; jk !== rk;) rk = jk, jk = jk.replace(bk, "");
          return `<${kk}>\n${jk}\n</${kk}>`
        }
        const Ik = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          dk = .15,
          lk = 100,
          Sk = "Messages my game sends";

        function qk(kk) {
          return kk.map((kk => {
                let {
                  text: Rk,
                  where: jk,
                  line: rk
                } = kk;
                return void 0 === rk ? `- ${jk}: ${JSON.stringify(Uk(Rk,lk))}` : `- ${jk}, current line ${Yk=rk,Yk.includes("`")?`\`\` ${Yk} \`\``: `\`${Yk}\``
              }
              `;var Yk}))}const nk=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Kk=.2;function ak(kk){return kk>=1e3?Math.round(kk/100)/10+"k":String(kk)}function pk(kk,Rk){return kk.length>Rk?`
              $ {
                yk(kk, Rk - 2)
              }
              \u2026.
              `:kk}function zk(kk,Rk,jk){const rk=[];let Yk=0;for(const[Qk,wk]of kk.entries()){const Tk=kk.length-Qk-1,ck=Tk>0?jk(Tk).length+1:0;if(Yk+wk.length+1+ck>Rk){const Yk=kk.length-Qk;return 0===rk.length&&jk(Yk).length>Rk?[]:[...rk,jk(Yk)]}rk.push(wk),Yk+=wk.length+1}return rk}const Fk=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Hk=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],Zk=Object.fromEntries(Hk.map((kk=>{let{callback:Rk,params:jk}=kk;return[Rk,jk]}))),tk=2;function Xk(kk,Rk){const jk=[];for(const rk of(null!==Rk&&void 0!==Rk?Rk:[]).slice(0,tk)){if(null===rk)break;jk.push(rk)}return 0===jk.length?kk:`
              $ {
                kk
              }($ {
                jk.join(", ")
              })`}function xk(kk,Rk){let jk=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const rk=new Map(kk.callbacks.map((kk=>{let{name:Rk,params:jk}=kk;return[Rk,jk]}))),Yk=[...Rk,...rk.keys()].join(" "),Qk=Hk.filter((kk=>{let{callback:Rk,pattern:Qk,isOnlyDefined:wk}=kk;return(!jk||"tick"!==Rk)&&(rk.has(Rk)||!0!==wk&&(void 0===Qk||Qk.test(Yk)))})),wk=Nk(kk),Tk=Qk.map((kk=>{let{callback:Rk,action:jk,params:Yk}=kk;const Qk=rk.has(Rk),Tk=rk.get(Rk),ck=Xk(Rk,Qk?Tk:Yk),yk=Qk&&0===(null===Tk||void 0===Tk?void 0:Tk.length)&&Yk.length>0?`, add its parameter$ {
                1 === Yk.length ? "" : "s"
              }
              $ {
                Yk.join(", ")
              }
              `:"";return`
              $ {
                ck
              }($ {
                  jk
                }
                $ {
                  Qk || wk ? "" : ", not in my code yet"
                }
                $ {
                  yk
                })`})),ck=jk?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                Tk.join(", ")
              }.$ {
                ck
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const Jk=/past \d+k characters|don'
              t parse / ;

              function Nk(kk) {
                return kk.omitted.some((kk => Jk.test(kk)))
              }
              const vk = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), fk = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, ik = /snapshot|balance|heartbeat|periodic|autosave/i;

              function Vk(kk, Rk, jk) {
                var rk;
                const Yk = (null !== (rk = null === jk || void 0 === jk ? void 0 : jk.events) && void 0 !== rk ? rk : []).filter((Rk => Rk.isLiteralType && Rk.eventType.toLowerCase() === kk.toLowerCase()));
                return Yk.length > 0 && Yk.every((kk => {
                  let {
                    where: Rk,
                    guard: jk
                  } = kk;
                  const rk = Rk.split(" > ")[0];
                  return vk.has(rk) || "tick" === Rk && (null === jk || fk.test(jk))
                })) ? "timed" : ik.test(kk) || ik.test(Rk) ? "named" : null
              }

              function sk(kk) {
                return `fires when: ${kk.where}${null===kk.guard?"":` if ${kk.guard}`}`
              }

              function uk(kk, Rk, jk) {
                var Yk;
                let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk.length;
                const Tk = kk => Math.floor(jk * Ik[kk]),
                  ck = [],
                  yk = kk.sources.map((kk => `${kk.name} (${ak(kk.chars)} characters)`)),
                  Ak = `Code: ${ak(kk.totalChars)} characters, ${kk.codeBlockCount} code block${1===kk.codeBlockCount?"":"s"}, ${kk.style}. Largest: ${yk.join(", ")}.`;
                ck.push(pk(Ak, Tk("sources")));
                const Ck = new Map;
                for (const rk of kk.events) {
                  var Ek;
                  const kk = rk.isLiteralType ? rk.eventType : `(${rk.eventType})`;
                  Ck.set(kk, [...null !== (Ek = Ck.get(kk)) && void 0 !== Ek ? Ek : [], rk])
                }
                const Gk = new Map([...Ck].map((kk => {
                    let [Rk, jk] = kk;
                    return [Rk.toLowerCase(), {
                      eventType: Rk,
                      events: jk
                    }]
                  }))),
                  Lk = new Set;
                let Dk = !1;
                const bk = kk => {
                    const Rk = Ck.has(kk) ? {
                      eventType: kk,
                      events: Ck.get(kk)
                    } : Gk.get(kk.toLowerCase());
                    return void 0 === Rk ? Dk = !0 : Lk.add(Rk.eventType), Rk
                  },
                  Bk = Rk.slice(0, wk).map((kk => {
                    let {
                      eventType: Rk
                    } = kk;
                    const jk = bk(Rk);
                    return void 0 === jk ? `- ${Rk}: not in the current code` : `- ${Rk}: ${function(kk){const Rk=kk.map(sk),jk=[...new Set(kk.flatMap((kk=>null===kk.numberExpression?[]:[kk.numberExpression])))],rk=[...new Set(kk.flatMap((kk=>null===kk.valueExpression?[]:[kk.valueExpression])))];return[...Rk,...rk.length>0?[`value = ${rk.join(" or ")}`]:[],...jk.length>0?[`number = ${jk.join(" or ")}`]:[],...kk.some((kk=>!kk.hasPosition))?[]:["with a position"]].join("; ")}(jk.events)}`
                  }));
                for (const {
                    eventType: rk
                  }
                  of Rk.slice(wk)) bk(rk);
                Bk.length > 0 && ck.push("Events in my data, and where my code sends them:", ...zk(Bk, Tk("events"), (kk => `- and ${kk} more`)));
                const Hk = [...Ck.keys()].filter((kk => !Lk.has(kk) && (!Dk || Ck.get(kk).some((kk => kk.isLiteralType)))));
                if (Hk.length > 0) {
                  const kk = `Events my code already sends that my data doesn't show yet, so they are built already: ${Hk.join(", ")}.`;
                  ck.push(pk(kk, Tk("codeOnlyEvents")))
                }
                if (kk.analyticsHelpers.length > 0 && ck.push(`My code sends events through its own function${1===kk.analyticsHelpers.length?"":"s"} ${kk.analyticsHelpers.join(", ")}.`), ck.push(kk.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), kk.callbacks.length > 0) {
                  const Rk = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${kk.callbacks.map((kk=>{const Rk=[Fk.get(kk.name),kk.chars>0?`${ak(kk.chars)} characters`:void 0].filter((kk=>void 0!==kk)),jk=Xk(kk.name,kk.params);return Rk.length>0?`${jk} (${Rk.join(", ")})`:jk})).join(", ")}.`;
                  ck.push(pk(Rk, Tk("callbacks")))
                } else ck.push("My code defines no game callbacks.");
                const Zk = null !== (Yk = kk.messages) && void 0 !== Yk ? Yk : [];
                let tk = Tk("playerText");
                if (Zk.length > 0) {
                  const kk = [`${Sk} players, with where and its current line if known:`, ...zk(qk(Zk), Math.floor(jk * dk), (kk => `- and ${kk} more`))];
                  ck.push(...kk), tk -= kk.join("\n").length + 1
                }
                const xk = Zk.map((kk => {
                    let {
                      text: Rk
                    } = kk;
                    return Rk.toLowerCase()
                  })),
                  Jk = kk.playerText.filter((kk => {
                    const Rk = kk.toLowerCase().trim();
                    return !xk.some((kk => kk.includes(Rk)))
                  })).map((kk => `- ${JSON.stringify(Uk(kk,lk))}`)),
                  Nk = Zk.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                Jk.length > 0 && tk > Nk.length && ck.push(Nk, ...zk(Jk, tk, (kk => `- and ${kk} more`)));
                const vk = 0 === kk.omitted.length ? null : pk(`Left out of this summary of my code: ${kk.omitted.join("; ")}.`, Tk("notes")),
                  fk = jk - ck.join("\n").length - 1 - (null === vk ? 0 : vk.length + 1);
                return ck.push(... function(kk, Rk) {
                  let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
                  const Yk = kk.map((kk => {
                      let {
                        name: Rk,
                        value: jk,
                        declaredWith: rk
                      } = kk;
                      const Yk = (0, Qk.j)(Rk);
                      return null !== Yk ? `${Yk.object} { ${Yk.key}: ${jk} }` : `${void 0===rk?"":`${rk} `}${Rk} = ${jk}`
                    })),
                    wk = kk.map((kk => void 0 === kk.usedIn ? null : (0, rk.e)(kk.name, kk.usedIn, kk.value))),
                    Tk = Rk => null !== wk[Rk] ? 2 : Number(nk.test(kk[Rk].usedIn)),
                    ck = kk.map(((kk, Rk) => ({
                      index: Rk,
                      usedIn: kk.usedIn
                    }))).filter((kk => {
                      let {
                        usedIn: Rk
                      } = kk;
                      return void 0 !== Rk
                    })).sort(((kk, Rk) => Tk(kk.index) - Tk(Rk.index) || Rk.index - kk.index)),
                    yk = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let rk = 0; rk < ck.length; rk++) {
                    const jk = new Set(ck.slice(0, rk).map((kk => {
                        let {
                          index: Rk
                        } = kk;
                        return Rk
                      }))),
                      Qk = kk.map(((kk, Rk) => {
                        if (void 0 === kk.usedIn || jk.has(Rk)) return `- ${Yk[Rk]}`;
                        const rk = wk[Rk];
                        return null === rk ? `- ${Yk[Rk]}, used in: ${kk.usedIn}` : `- ${Yk[Rk]}, used in: ${kk.usedIn.replace(/;$/,"")}. So ${rk}`
                      }));
                    if ([yk, ...Qk].join("\n").length <= Rk) return [yk, ...Qk]
                  }
                  const Uk = zk(Yk, Math.min(Rk, jk) - 40, (kk => `and ${kk} more`));
                  return 0 === Uk.length ? [] : [`Constants my code is tuned by: ${mk(Uk).join("; ")}.`]
                }(kk.constants, Math.max(Tk("constants"), Math.min(fk, Math.floor(jk * Kk))), Tk("constants"))), null !== vk && ck.push(vk), ck
              }
              const Pk = /^(.+?) \{ (.*) \}$/;

              function mk(kk) {
                const Rk = [];
                let jk = null;
                for (const Yk of kk) {
                  var rk;
                  const kk = Pk.exec(Yk);
                  null === kk || (null === (rk = jk) || void 0 === rk ? void 0 : rk.object) !== kk[1] ? (jk = null === kk ? null : {
                    object: kk[1],
                    properties: [kk[2]]
                  }, Rk.push(Yk)) : (jk.properties.push(kk[2]), Rk[Rk.length - 1] = `${jk.object} { ${jk.properties.join(", ")} }`)
                }
                return Rk
              }
              const hk = 8, gk = 4, ek = 4, Wk = 60;

              function Ok(kk, Rk) {
                var jk, rk, Qk;
                const wk = [],
                  Tk = Rk.slice(0, hk).map((kk => {
                    let {
                      eventType: Rk,
                      values: jk
                    } = kk;
                    const rk = (null !== jk && void 0 !== jk ? jk : []).filter((kk => "" !== kk)),
                      Yk = rk.slice(0, gk).join(", ");
                    return 0 === rk.length ? Rk : `${Rk} (${Yk}${rk.length>gk?", \u2026":""})`
                  })),
                  ck = new Set(Rk.map((kk => {
                    let {
                      eventType: Rk
                    } = kk;
                    return Rk.toLowerCase()
                  }))),
                  yk = (null !== (jk = null === kk || void 0 === kk ? void 0 : kk.events) && void 0 !== jk ? jk : []).filter((kk => kk.isLiteralType && !ck.has(kk.eventType.toLowerCase()))).map((kk => kk.eventType)),
                  Ak = [...Tk, ...new Set(yk)].slice(0, hk + 2);
                Ak.length > 0 && wk.push(`- Logs these custom events: ${Ak.join(", ")}.`);
                const Ck = (0, Yk.v)(kk);
                if (null !== Ck && wk.push(`- When a player joins (onPlayerJoin), my code already ${Ck}.`), null !== kk && 0 === (null !== (rk = null === (Qk = kk.messages) || void 0 === Qk ? void 0 : Qk.length) && void 0 !== rk ? rk : 0)) {
                  const Rk = kk.playerText.slice(0, ek).map((kk => JSON.stringify(Uk(kk, Wk))));
                  Rk.length > 0 && wk.push(`- Already shows players messages like ${Rk.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return wk
              }
            }, 9529: (kk, Rk, jk) => {
              jk.d(Rk, {
                c: () => ck,
                g: () => Sk,
                i: () => Dk,
                j: () => Tk,
                m: () => Yk,
                o: () => wk,
                r: () => Ek,
                s: () => Uk,
                v: () => Ck,
                z: () => yk
              });
              const rk = [{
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
                Yk = new Set(rk.map((kk => {
                  let {
                    call: Rk
                  } = kk;
                  return /^api\.(\w+)/.exec(Rk)[1]
                }))),
                Qk = "Game API calls";

              function wk() {
                return [`${Qk}, the only ones your code may use (playerId: the player, as my callback names it):`, ...rk.map((kk => {
                  let {
                    call: Rk,
                    does: jk
                  } = kk;
                  return `- \`${Rk}\`: ${jk}`
                }))]
              }

              function Tk(kk) {
                const Rk = kk.lastIndexOf(".");
                return -1 === Rk ? null : {
                  object: kk.slice(0, Rk),
                  key: kk.slice(Rk + 1)
                }
              }

              function ck(kk) {
                const Rk = new Map;
                for (const {
                    name: Qk
                  }
                  of kk) {
                  var jk, rk, Yk;
                  const kk = null !== (jk = null === (rk = Tk(Qk)) || void 0 === rk ? void 0 : rk.key) && void 0 !== jk ? jk : Qk;
                  Rk.set(kk, (null !== (Yk = Rk.get(kk)) && void 0 !== Yk ? Yk : 0) + 1)
                }
                return Rk
              }

              function yk(kk, Rk) {
                var jk;
                const rk = null === (jk = Tk(kk)) || void 0 === jk ? void 0 : jk.key;
                return void 0 !== rk && 1 === Rk.get(rk) ? rk : null
              }

              function Uk(kk) {
                const Rk = kk.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Rk) ? Number(Rk.replace(/_/g, "")) : null
              }

              function Ak(kk) {
                const {
                  name: Rk,
                  value: jk,
                  declaredWith: rk,
                  isOwnLine: Yk
                } = kk;
                if (void 0 === rk || !0 !== Yk || jk.includes("\u2026") || /^["'`]/.test(jk)) return null;
                const Qk = Tk(Rk);
                return null === Qk ? `${rk} ${Rk} = ${jk}` : `${Qk.key}: ${jk},`
              }

              function Ck(kk) {
                return null === kk || void 0 === kk ? null : new Map(kk.constants.flatMap((kk => {
                  const Rk = Ak(kk);
                  return null === Rk ? [] : [
                    [kk.name, Rk]
                  ]
                })))
              }

              function Ek(kk) {
                const Rk = Ak(kk);
                if (null === Rk) return null;
                const jk = Tk(kk.name);
                return `current line \`${Rk}\`${null===jk?"":` inside \`${jk.object}\``}`
              }
              const Gk = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Lk = 200;

              function Dk(kk) {
                const Rk = kk.length > Lk ? null : Gk.exec(kk.trim());
                return null === Rk ? null : {
                  path: Rk[2],
                  value: Rk[3].trim()
                }
              }
              const bk = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Bk = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                Ik = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                dk = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                lk = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Sk(kk, Rk, jk, rk) {
                var Yk, Qk, wk;
                let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const yk = kk.split("\n").filter((kk => "" !== kk.trim())),
                  Uk = 1 === yk.length ? yk[0].trim() : "",
                  Ak = Uk.length > Lk ? null : Gk.exec(Uk);
                if (null === Ak) return {
                  code: kk,
                  where: Rk
                };
                const [, Ck, Ek, Dk] = Ak, Sk = Tk(Ek), nk = null !== (Yk = null === Sk || void 0 === Sk ? void 0 : Sk.key) && void 0 !== Yk ? Yk : Ek, Kk = `${nk}: ${Dk.trim()},`, ak = null === Rk || null === (Qk = Ik.exec(Rk)) || void 0 === Qk ? void 0 : Qk[1];
                if (null !== Sk && void 0 !== ak && !qk(ak, Sk.object)) return {
                  code: kk,
                  where: Rk
                };
                if (null !== Rk && (null === (wk = bk.exec(Rk)) || void 0 === wk ? void 0 : wk[1]) === nk) return {
                  code: Kk,
                  where: Rk
                };
                const pk = null === Rk ? null : Bk.exec(Rk);
                if (null === Sk && void 0 === Ck && (null === pk || void 0 === pk ? void 0 : pk[2]) === Ek) return {
                  code: `${pk[1]} ${Ek} = ${Dk.trim()}`,
                  where: Rk
                };
                if (null === Sk || !0 !== (null === jk || void 0 === jk ? void 0 : jk.has(Ek))) return {
                  code: kk,
                  where: Rk
                };
                if (!(null === Rk || /\breplace the line\b/i.test(Rk) || [...Rk.matchAll(lk)].some((kk => {
                    let [Rk] = kk;
                    return qk(Rk, Sk.object)
                  })))) return {
                  code: kk,
                  where: Rk
                };
                const zk = null === ck || void 0 === ck ? void 0 : ck.get(Ek),
                  Fk = null === Rk ? null : dk.exec(Rk),
                  Hk = void 0 !== zk && zk.startsWith(`${nk}:`) ? zk : null !== Fk && Fk[1] === Ek ? `${nk}: ${Fk[2].trim()},` : null;
                return null !== Hk ? {
                  code: Kk,
                  where: `${rk("Replace the line")} \`${Hk}\` ${rk("inside")} \`${Sk.object}\``
                } : {
                  code: Kk,
                  where: void 0 === ak ? `${rk("Replace the line starting")} \`${nk}:\` ${rk("inside")} \`${Sk.object}\`` : Rk
                }
              }

              function qk(kk, Rk) {
                return kk === Rk || Rk.startsWith(`${kk}.`)
              }
            }, 9469: (kk, Rk, jk) => {
              jk.d(Rk, {
                B: () => Ik,
                F: () => lk,
                G: () => Bk,
                K: () => Ak,
                N: () => yk,
                R: () => Ek,
                c: () => Gk,
                d: () => Tk,
                e: () => wk,
                h: () => Lk,
                l: () => Ck,
                o: () => Uk,
                p: () => Qk,
                s: () => Yk,
                t: () => dk,
                v: () => Sk,
                x: () => Dk
              });
              var rk = jk(7881);
              const Yk = 2e3,
                Qk = 2e4;

              function wk(kk) {
                return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function Tk(kk) {
                return kk.replace(/\$/g, "\\$")
              }
              const ck = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function yk(kk, Rk) {
                ck.lastIndex = Rk;
                const jk = ck.exec(kk);
                return jk.index + jk[0].length
              }

              function Uk(kk) {
                return (0, rk.v)(kk, /\s+/g, (0, rk.q)(".!?")).flatMap((kk => kk.split("\n")))
              }

              function Ak(kk, Rk) {
                let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
                const rk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
                  Yk = rk.filter((kk => kk < Rk)),
                  Qk = rk.find((kk => kk >= jk));
                return [0 === Yk.length ? 0 : Yk.at(-1) + 1, void 0 === Qk ? kk.length : Qk + 1]
              }

              function Ck(kk, Rk) {
                const jk = kk.charCodeAt(Rk - 1);
                return kk.slice(0, Rk > 0 && Rk < kk.length && jk >= 55296 && jk <= 56319 ? Rk - 1 : Rk)
              }

              function Ek(kk, Rk) {
                return `${Rk}${kk.replace(/\\/g,"\\\\").split(Rk).join(`\\${Rk}`)}${Rk}`
              }

              function Gk(kk) {
                return kk.charAt(0).toUpperCase() + kk.slice(1)
              }

              function Lk(kk) {
                return Math.round(kk).toLocaleString("en-US")
              }

              function Dk(kk) {
                return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
              }
              const bk = 3;

              function Bk(kk, Rk) {
                return Dk(kk).filter((kk => kk.length >= bk && !/\d/.test(kk))).map((kk => `${kk} ${Rk}`))
              }

              function Ik(kk) {
                return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(wk).join("[`:_\\s]+")
              }

              function dk(kk) {
                return Dk(kk.split(".").pop())
              }

              function lk(kk) {
                return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Sk(kk) {
                let Rk = null;
                return () => {
                  const jk = Rk ??= kk();
                  return jk.catch((() => {
                    Rk === jk && (Rk = null)
                  })), jk
                }
              }
            }
          };
          Object.freeze(modules);
          for (const kk in modules) Object.freeze(modules[kk]);