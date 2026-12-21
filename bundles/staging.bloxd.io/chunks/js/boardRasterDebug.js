export const id = 9;
export const ids = [9];
export const modules = {
  7692: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => ck,
      g: () => Ck,
      h: () => wk,
      k: () => Ek,
      l: () => Gk
    });
    var rk = jk(1802),
      Yk = jk(7695);
    const Qk = "skyblock_hub";

    function wk() {
      var kk;
      const Rk = (0, rk.e)();
      return Rk.gameNameWithVariation !== Qk || null === Rk.websocketUrl ? null : `${Rk.websocketUrl} ${null!==(kk=Rk.lobbyName)&&void 0!==kk?kk:""}`
    }
    const Tk = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ck = "other",
      yk = new Map;
    let Uk = null,
      Ak = new Map;

    function Ck() {
      yk.clear(), Uk = null
    }

    function Ek(kk, Rk, jk, rk) {
      var Qk, Ck;
      const Ek = wk();
      if (null === Ek) return;
      Ek !== Uk && (yk.clear(), Uk = Ek);
      const Gk = (0, Yk.n)(kk, {}),
        Lk = "string" === typeof Gk.opts ? Gk.opts : null,
        Dk = "string" === typeof Gk.top ? Gk.top : null,
        bk = JSON.stringify(null !== (Qk = Gk.around) && void 0 !== Qk ? Qk : null),
        Bk = function(kk) {
          var Rk;
          const jk = null === (Rk = (0, Yk.n)(kk, null)) || void 0 === Rk ? void 0 : Rk.leaderboard;
          return "string" === typeof jk ? jk : ""
        }(Lk),
        Ik = null !== (Ck = Tk.get(Bk)) && void 0 !== Ck ? Ck : ck;
      let dk = Ak.get(Ik);
      void 0 === dk && (dk = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ak.set(Ik, dk)), dk.rasters++, dk.pixels += Rk * jk, dk.ms += rk;
      const lk = yk.get(Bk);
      void 0 === lk ? dk.first++ : lk.text === kk ? dk.same++ : lk.top !== Dk ? dk.top++ : lk.around !== bk ? dk.around++ : dk.opts++, yk.set(Bk, {
        text: kk,
        top: Dk,
        around: bk
      })
    }

    function Gk() {
      const kk = Ak;
      return Ak = new Map, kk
    }
  },
  7687: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startBoardRasterDebug: () => Lk
    });
    var rk = jk(7692);
    const Yk = 6e4,
      Qk = 5,
      wk = [...rk.c.values(), rk.f];
    var Tk = jk(1720);
    const ck = 1e3,
      yk = [];
    let Uk = 0,
      Ak = 0,
      Ck = 0,
      Ek = 0,
      Gk = !1;

    function Lk() {
      (0, Tk.v)() && (0, Tk.C)((() => {
        bk(), Bk()
      })), Ek = Date.now(), document.addEventListener("visibilitychange", (() => {
        Gk ||= document.hidden
      })), setInterval(Dk, ck)
    }

    function Dk() {
      const kk = Date.now(),
        Rk = Math.max(0, kk - Ek);
      Ek = kk;
      const jk = Gk || document.hidden;
      if (Gk = document.hidden, null === (0, rk.h)()) return bk(), void(0, rk.g)();
      Ak += Rk, jk && (Ck += Rk), Ak >= Yk && bk()
    }

    function bk() {
      const kk = (0, rk.l)();
      if (0 === kk.size && (0 === Ak || Ck >= Ak)) return Ak = 0, void(Ck = 0);
      const Rk = function(kk) {
        let {
          minute: Rk,
          hubMs: jk,
          hiddenMs: rk,
          counts: Yk
        } = kk;
        const Qk = [`boards v1 min=${Rk} hubS=${Math.round(jk/1e3)} hidS=${Math.round(rk/1e3)}`];
        for (const Tk of wk) {
          const kk = Yk.get(Tk);
          if (void 0 === kk || 0 === kk.rasters) continue;
          const Rk = (kk.pixels / 1e6).toFixed(1);
          Qk.push(`${Tk}=${kk.rasters}/${kk.first}/${kk.same}/${kk.top}/${kk.around}/${kk.opts}/${Rk}/${Math.round(kk.ms)}`)
        }
        return 1 === Qk.length && Qk.push("none"), Qk.join(" ")
      }({
        minute: Uk,
        hubMs: Ak,
        hiddenMs: Ck,
        counts: kk
      });
      Uk++, Ak = 0, Ck = 0, (0, Tk.v)() ? (yk.push(Rk), yk.length >= Qk && Bk()) : (0, Tk.k)("boards", Rk)
    }

    function Bk() {
      for (const kk of yk.splice(0))(0, Tk.k)("boards", kk)
    }
  },
  7695: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      f: () => Gk,
      j: () => Ck,
      n: () => Uk,
      q: () => Ak
    });
    var rk = jk(3992),
      Yk = jk(472);
    const Qk = 1024,
      wk = 1536,
      Tk = 2 * rk.j + 1,
      ck = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      yk = 1.5;

    function Uk(kk, Rk, jk) {
      if ("string" !== typeof kk) return Rk;
      try {
        const jk = JSON.parse(kk);
        return jk && "object" === typeof jk ? jk : Rk
      } catch (rk) {
        return void 0 !== jk && console.error(`Couldn't parse ${jk}`, rk), Rk
      }
    }

    function Ak(kk) {
      return Uk(kk, null, "a leaderboard's rows")
    }

    function Ck(kk, Rk) {
      var jk, rk;
      return null !== Rk && void 0 !== Rk ? Rk : {
        status: null !== (jk = kk.status) && void 0 !== jk ? jk : "loading",
        entries: null !== (rk = kk.entries) && void 0 !== rk ? rk : []
      }
    }

    function Ek(kk, Rk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : Rk
    }

    function Gk(kk, Rk) {
      const jk = Ek(kk.size, 1);
      let rk = Ek(kk.width, Ek(2.5 * jk, 2.5)),
        Yk = Ek(kk.height, Ek(3.75 * jk, 3.75));
      Number.isFinite(Qk * Yk / rk) && Number.isFinite(wk * rk / Yk) || (rk = 2.5, Yk = 3.75);
      const Tk = Yk / rk,
        ck = Math.max(1, Math.min(Qk, Rk / Tk));
      return {
        width: rk,
        height: Yk,
        layoutWidth: Math.max(Qk, wk / Tk),
        layoutHeight: Math.max(wk, Qk * Tk),
        pixelWidth: Math.round(ck),
        pixelHeight: Math.round(Math.max(1, Math.min(Rk, ck * Tk)))
      }
    }

    function Lk(kk, Rk, jk, wk, Uk, Ak) {
      kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = Yk.B.defaultNameTagBackground, kk.fillRect(0, 0, Rk, jk), kk.scale(Rk / wk.layoutWidth, jk / wk.layoutHeight), kk.translate((wk.layoutWidth - Qk) / 2, 0),
        function(kk, Rk, jk, Qk) {
          var wk, Uk, Ak, Ck;
          const {
            top: Ek,
            around: Gk,
            showPlayerText: Lk,
            localPlayerDbId: Bk
          } = jk, {
            whiteUiText: Ik,
            grayUiText: dk,
            yellowUiText: lk
          } = Yk.B;
          kk.textBaseline = "middle";
          const Sk = function(Rk, jk, rk, Yk, Qk, wk) {
              let Tk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              kk.font = `bold ${Yk}px 'Jetbrains Mono', monospace`, kk.fillStyle = Qk, kk.textAlign = Tk;
              let ck = Rk.replace(/[\r\n\t]/g, " ");
              if (kk.measureText(ck).width > wk) {
                for (; ck.length > 0 && kk.measureText(`${ck}\u2026`).width > wk;) ck = ck.slice(0, -1);
                ck += "\u2026"
              }
              kk.fillText(ck, jk, rk)
            },
            qk = Rk => {
              kk.fillStyle = Ik, kk.globalAlpha = .15, kk.fillRect(24, Rk, 976, 2), kk.globalAlpha = 1
            },
            nk = null === Bk ? null : (0, Yk.wc)(Bk),
            Kk = kk => null !== nk && kk.playerHash === nk,
            ak = Dk(Ek.entries, rk.l),
            pk = "ready" === Ek.status && ak.length > 0,
            zk = null === Gk ? [] : Dk(Gk.entries, Tk),
            Fk = ak.some(Kk),
            Hk = null === Gk ? null : function(kk) {
              const Rk = kk;
              if (!Rk || !Number.isFinite(Rk.rank) || !Number.isFinite(Rk.tied) || !Number.isFinite(Rk.total)) return null;
              return Rk
            }(Gk.standing),
            Zk = zk.find(Kk),
            tk = ak.find(Kk),
            Xk = null === Hk || void 0 === Zk ? null : {
              value: Zk.value,
              rank: Hk.rank
            },
            xk = bk(ak, void 0 === tk || tk.value === (null === Xk || void 0 === Xk ? void 0 : Xk.value) ? Xk : null),
            Jk = bk(zk, Xk),
            Nk = (kk, Rk) => {
              const jk = kk.findIndex(Kk);
              return jk >= 0 ? Rk[jk] : null
            },
            vk = null !== (wk = null !== (Uk = null === Hk || void 0 === Hk ? void 0 : Hk.rank) && void 0 !== Uk ? Uk : Nk(zk, Jk)) && void 0 !== wk ? wk : Nk(ak, xk);
          kk.font = "bold 34px 'Jetbrains Mono', monospace";
          const fk = [...pk ? xk : [], ...Fk ? [] : Jk],
            ik = Math.min(280, Math.max(0, ...fk.map((Rk => kk.measureText(ck.format(Rk)).width)))),
            Vk = ik <= 80,
            sk = Vk ? 80 : 32 + ik,
            uk = Vk ? 148 : sk + 28,
            Pk = 660 - uk;
          Sk(`TOP ${rk.l}  /  ALL TIME`, 24, 52, 28, dk, 976), Sk(Lk ? String(null !== (Ak = Rk.title) && void 0 !== Ak ? Ak : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Ik, 976), Sk("RANK", 32, 174, 28, dk, uk - 40), Sk("PLAYER", uk, 174, 28, dk, Pk), Sk(Lk ? String(null !== (Ck = Rk.scoreLabel) && void 0 !== Ck ? Ck : "Score").slice(0, 24) : "Score", 992, 174, 28, dk, 304, "right"), qk(202);
          const mk = (Qk - 232) / (rk.l + yk + Tk),
            hk = 208 + rk.l * mk,
            gk = hk + yk * mk,
            ek = (Rk, jk, rk, Yk) => {
              const Qk = Kk(Rk);
              kk.fillStyle = Qk ? lk : Ik, kk.globalAlpha = Qk ? .15 : Yk ? .035 : 0, kk.fillRect(24, rk - mk / 2 + 1, 976, mk - 2), kk.globalAlpha = 1;
              const wk = Qk ? lk : Ik;
              Sk(ck.format(jk), sk, rk, 34, wk, Vk ? 80 : ik, Vk ? "center" : "right"), Sk(Lk ? String(Rk.name).slice(0, 64) : "Player", uk, rk, 34, wk, Pk);
              const Tk = ck.format(Rk.value);
              Sk(kk.measureText(Tk).width > 304 ? Rk.value.toExponential(6) : Tk, 992, rk, 34, wk, 304, "right")
            };
          if (pk)
            for (const [rk, Yk] of ak.entries()) ek(Yk, xk[rk], 208 + (rk + .5) * mk, rk % 2 === 0);
          else {
            const kk = "error" === Ek.status,
              Rk = kk ? "Couldn't load leaderboard" : "ready" === Ek.status ? "No scores yet" : "Loading leaderboard\u2026",
              jk = kk ? "Trying again shortly" : "ready" === Ek.status ? "Be the first on the board!" : "Fetching the top players",
              rk = (208 + hk) / 2;
            Sk(Rk, 512, rk - 28, 40, kk ? Yk.B.redUiText : Ik, 960, "center"), Sk(jk, 512, rk + 27, 30, dk, 960, "center")
          }
          const Wk = hk + yk * mk / 2;
          if (null === vk) qk(Wk);
          else {
            const Rk = null === Hk ? 0 : Hk.tied - 1,
              jk = `YOUR RANK #${ck.format(vk)}${null===Hk?"":` of ${ck.format(Hk.total)}`}`;
            kk.font = "bold 36px 'Jetbrains Mono', monospace";
            const rk = Math.max(20, Math.min(36, Math.floor(34560 / kk.measureText(jk).width)));
            Sk(jk, 512, Wk - (Rk > 0 ? 15 : 0), rk, lk, 960, "center"), Rk > 0 && Sk(`Tied with ${ck.format(Rk)} other${1===Rk?"":"s"}`, 512, Wk + 24, 24, dk, 960, "center")
          }
          if (null === Gk) return;
          const Ok = gk + Tk * mk / 2;
          if (Fk) Sk(`You're in the top ${rk.l}!`, 512, Ok, 40, lk, 960, "center");
          else if (0 === zk.length) Sk("You're not on this board yet", 512, Ok, 34, dk, 960, "center");
          else
            for (const [rk, Yk] of zk.entries()) ek(Yk, Jk[rk], gk + (rk + .5) * mk, rk % 2 === 0)
        }(kk, Uk, Ak, wk.layoutHeight)
    }

    function Dk(kk, Rk) {
      return Array.isArray(kk) ? kk.slice(0, Rk).filter((kk => kk && Number.isFinite(kk.rank) && Number.isFinite(kk.value))) : []
    }

    function bk(kk, Rk) {
      const jk = [];
      let rk = !1;
      return kk.forEach(((Yk, Qk) => {
        if (null !== Rk && Yk.value === Rk.value) return void jk.push(Rk.rank);
        const wk = Qk > 0 && Yk.value === kk[Qk - 1].value;
        wk || (rk = 0 === Qk && 1 !== Yk.rank), jk.push(wk && !rk ? jk[Qk - 1] : Yk.rank)
      })), jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);