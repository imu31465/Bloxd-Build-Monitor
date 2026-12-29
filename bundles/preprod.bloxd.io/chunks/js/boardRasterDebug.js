export const id = 8;
export const ids = [8];
export const modules = {
  8485: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk,
      k: () => uk,
      l: () => wk,
      n: () => Kk,
      q: () => Qk
    });
    var Xk = Ck(1808),
      Sk = Ck(8490);
    const Tk = "skyblock_hub";

    function wk() {
      var kk;
      const ek = (0, Xk.c)();
      return ek.gameNameWithVariation !== Tk || null === ek.websocketUrl ? null : `${ek.websocketUrl} ${null!==(kk=ek.lobbyName)&&void 0!==kk?kk:""}`
    }
    const ik = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gk = "other",
      Vk = new Map;
    let Yk = null,
      dk = new Map;

    function uk() {
      Vk.clear(), Yk = null
    }

    function Kk(kk, ek, Ck, Xk) {
      var Tk, uk;
      const Kk = wk();
      if (null === Kk) return;
      Kk !== Yk && (Vk.clear(), Yk = Kk);
      const Qk = (0, Sk.m)(kk, {}),
        Jk = "string" === typeof Qk.opts ? Qk.opts : null,
        Pk = "string" === typeof Qk.top ? Qk.top : null,
        xk = JSON.stringify(null !== (Tk = Qk.around) && void 0 !== Tk ? Tk : null),
        ck = function(kk) {
          var ek;
          const Ck = null === (ek = (0, Sk.m)(kk, null)) || void 0 === ek ? void 0 : ek.leaderboard;
          return "string" === typeof Ck ? Ck : ""
        }(Jk),
        Ak = null !== (uk = ik.get(ck)) && void 0 !== uk ? uk : Gk;
      let yk = dk.get(Ak);
      void 0 === yk && (yk = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, dk.set(Ak, yk)), yk.rasters++, yk.pixels += ek * Ck, yk.ms += Xk;
      const Uk = Vk.get(ck);
      void 0 === Uk ? yk.first++ : Uk.text === kk ? yk.same++ : Uk.top !== Pk ? yk.top++ : Uk.around !== xk ? yk.around++ : yk.opts++, Vk.set(ck, {
        text: kk,
        top: Pk,
        around: xk
      })
    }

    function Qk() {
      const kk = dk;
      return dk = new Map, kk
    }
  },
  8479: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startBoardRasterDebug: () => Jk
    });
    var Xk = Ck(8485);
    const Sk = 6e4,
      Tk = 5,
      wk = [...Xk.e.values(), Xk.i];
    var ik = Ck(2417);
    const Gk = 1e3,
      Vk = [];
    let Yk = 0,
      dk = 0,
      uk = 0,
      Kk = 0,
      Qk = !1;

    function Jk() {
      (0, ik.r)() && (0, ik.z)((() => {
        xk(), ck()
      })), Kk = Date.now(), document.addEventListener("visibilitychange", (() => {
        Qk ||= document.hidden
      })), setInterval(Pk, Gk)
    }

    function Pk() {
      const kk = Date.now(),
        ek = Math.max(0, kk - Kk);
      Kk = kk;
      const Ck = Qk || document.hidden;
      if (Qk = document.hidden, null === (0, Xk.l)()) return xk(), void(0, Xk.k)();
      dk += ek, Ck && (uk += ek), dk >= Sk && xk()
    }

    function xk() {
      const kk = (0, Xk.q)();
      if (0 === kk.size && (0 === dk || uk >= dk)) return dk = 0, void(uk = 0);
      const ek = function(kk) {
        let {
          minute: ek,
          hubMs: Ck,
          hiddenMs: Xk,
          counts: Sk
        } = kk;
        const Tk = [`boards v1 min=${ek} hubS=${Math.round(Ck/1e3)} hidS=${Math.round(Xk/1e3)}`];
        for (const ik of wk) {
          const kk = Sk.get(ik);
          if (void 0 === kk || 0 === kk.rasters) continue;
          const ek = (kk.pixels / 1e6).toFixed(1);
          Tk.push(`${ik}=${kk.rasters}/${kk.first}/${kk.same}/${kk.top}/${kk.around}/${kk.opts}/${ek}/${Math.round(kk.ms)}`)
        }
        return 1 === Tk.length && Tk.push("none"), Tk.join(" ")
      }({
        minute: Yk,
        hubMs: dk,
        hiddenMs: uk,
        counts: kk
      });
      Yk++, dk = 0, uk = 0, (0, ik.r)() ? (Vk.push(ek), Vk.length >= Tk && ck()) : (0, ik.i)("boards", ek)
    }

    function ck() {
      for (const kk of Vk.splice(0))(0, ik.i)("boards", kk)
    }
  },
  8490: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Jk,
      g: () => Qk,
      j: () => uk,
      m: () => Yk,
      q: () => dk
    });
    var Xk = Ck(4162),
      Sk = Ck(156);
    const Tk = 1024,
      wk = 1536,
      ik = 2 * Xk.i + 1,
      Gk = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Vk = 1.5;

    function Yk(kk, ek, Ck) {
      if ("string" !== typeof kk) return ek;
      try {
        const Ck = JSON.parse(kk);
        return Ck && "object" === typeof Ck ? Ck : ek
      } catch (Xk) {
        return void 0 !== Ck && console.error(`Couldn't parse ${Ck}`, Xk), ek
      }
    }

    function dk(kk) {
      return Yk(kk, null, "a leaderboard's rows")
    }

    function uk(kk, ek) {
      var Ck, Xk;
      return null !== ek && void 0 !== ek ? ek : {
        status: null !== (Ck = kk.status) && void 0 !== Ck ? Ck : "loading",
        entries: null !== (Xk = kk.entries) && void 0 !== Xk ? Xk : []
      }
    }

    function Kk(kk, ek) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : ek
    }

    function Qk(kk, ek) {
      const Ck = Kk(kk.size, 1);
      let Xk = Kk(kk.width, Kk(2.5 * Ck, 2.5)),
        Sk = Kk(kk.height, Kk(3.75 * Ck, 3.75));
      Number.isFinite(Tk * Sk / Xk) && Number.isFinite(wk * Xk / Sk) || (Xk = 2.5, Sk = 3.75);
      const ik = Sk / Xk,
        Gk = Math.max(1, Math.min(Tk, ek / ik));
      return {
        width: Xk,
        height: Sk,
        layoutWidth: Math.max(Tk, wk / ik),
        layoutHeight: Math.max(wk, Tk * ik),
        pixelWidth: Math.round(Gk),
        pixelHeight: Math.round(Math.max(1, Math.min(ek, Gk * ik)))
      }
    }

    function Jk(kk, ek, Ck, wk, Yk, dk) {
      kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = Sk.x.defaultNameTagBackground, kk.fillRect(0, 0, ek, Ck), kk.scale(ek / wk.layoutWidth, Ck / wk.layoutHeight), kk.translate((wk.layoutWidth - Tk) / 2, 0),
        function(kk, ek, Ck, Tk) {
          var wk, Yk, dk, uk;
          const {
            top: Kk,
            around: Qk,
            showPlayerText: Jk,
            localPlayerDbId: ck
          } = Ck, {
            whiteUiText: Ak,
            grayUiText: yk,
            yellowUiText: Uk
          } = Sk.x;
          kk.textBaseline = "middle";
          const Rk = function(ek, Ck, Xk, Sk, Tk, wk) {
              let ik = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              kk.font = `bold ${Sk}px 'Jetbrains Mono', monospace`, kk.fillStyle = Tk, kk.textAlign = ik;
              let Gk = ek.replace(/[\r\n\t]/g, " ");
              if (kk.measureText(Gk).width > wk) {
                for (; Gk.length > 0 && kk.measureText(`${Gk}\u2026`).width > wk;) Gk = Gk.slice(0, -1);
                Gk += "\u2026"
              }
              kk.fillText(Gk, Ck, Xk)
            },
            lk = ek => {
              kk.fillStyle = Ak, kk.globalAlpha = .15, kk.fillRect(24, ek, 976, 2), kk.globalAlpha = 1
            },
            pk = null === ck ? null : (0, Sk.ec)(ck),
            nk = kk => null !== pk && kk.playerHash === pk,
            fk = Pk(Kk.entries, Xk.k),
            Zk = "ready" === Kk.status && fk.length > 0,
            ak = null === Qk ? [] : Pk(Qk.entries, ik),
            qk = fk.some(nk),
            bk = null === Qk ? null : function(kk) {
              const ek = kk;
              if (!ek || !Number.isFinite(ek.rank) || !Number.isFinite(ek.tied) || !Number.isFinite(ek.total)) return null;
              return ek
            }(Qk.standing),
            rk = ak.find(nk),
            Mk = fk.find(nk),
            jk = null === bk || void 0 === rk ? null : {
              value: rk.value,
              rank: bk.rank
            },
            Lk = xk(fk, void 0 === Mk || Mk.value === (null === jk || void 0 === jk ? void 0 : jk.value) ? jk : null),
            zk = xk(ak, jk),
            hk = (kk, ek) => {
              const Ck = kk.findIndex(nk);
              return Ck >= 0 ? ek[Ck] : null
            },
            Dk = null !== (wk = null !== (Yk = null === bk || void 0 === bk ? void 0 : bk.rank) && void 0 !== Yk ? Yk : hk(ak, zk)) && void 0 !== wk ? wk : hk(fk, Lk);
          kk.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ek = [...Zk ? Lk : [], ...qk ? [] : zk],
            sk = Math.min(280, Math.max(0, ...Ek.map((ek => kk.measureText(Gk.format(ek)).width)))),
            Ik = sk <= 80,
            tk = Ik ? 80 : 32 + sk,
            Wk = Ik ? 148 : tk + 28,
            Hk = 660 - Wk;
          Rk(`TOP ${Xk.k}  /  ALL TIME`, 24, 52, 28, yk, 976), Rk(Jk ? String(null !== (dk = ek.title) && void 0 !== dk ? dk : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Ak, 976), Rk("RANK", 32, 174, 28, yk, Wk - 40), Rk("PLAYER", Wk, 174, 28, yk, Hk), Rk(Jk ? String(null !== (uk = ek.scoreLabel) && void 0 !== uk ? uk : "Score").slice(0, 24) : "Score", 992, 174, 28, yk, 304, "right"), lk(202);
          const vk = (Tk - 232) / (Xk.k + Vk + ik),
            mk = 208 + Xk.k * vk,
            Ok = mk + Vk * vk,
            gk = (ek, Ck, Xk, Sk) => {
              const Tk = nk(ek);
              kk.fillStyle = Tk ? Uk : Ak, kk.globalAlpha = Tk ? .15 : Sk ? .035 : 0, kk.fillRect(24, Xk - vk / 2 + 1, 976, vk - 2), kk.globalAlpha = 1;
              const wk = Tk ? Uk : Ak;
              Rk(Gk.format(Ck), tk, Xk, 34, wk, Ik ? 80 : sk, Ik ? "center" : "right"), Rk(Jk ? String(ek.name).slice(0, 64) : "Player", Wk, Xk, 34, wk, Hk);
              const ik = Gk.format(ek.value);
              Rk(kk.measureText(ik).width > 304 ? ek.value.toExponential(6) : ik, 992, Xk, 34, wk, 304, "right")
            };
          if (Zk)
            for (const [Xk, Sk] of fk.entries()) gk(Sk, Lk[Xk], 208 + (Xk + .5) * vk, Xk % 2 === 0);
          else {
            const kk = "error" === Kk.status,
              ek = kk ? "Couldn't load leaderboard" : "ready" === Kk.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ck = kk ? "Trying again shortly" : "ready" === Kk.status ? "Be the first on the board!" : "Fetching the top players",
              Xk = (208 + mk) / 2;
            Rk(ek, 512, Xk - 28, 40, kk ? Sk.x.redUiText : Ak, 960, "center"), Rk(Ck, 512, Xk + 27, 30, yk, 960, "center")
          }
          const Nk = mk + Vk * vk / 2;
          if (null === Dk) lk(Nk);
          else {
            const ek = null === bk ? 0 : bk.tied - 1,
              Ck = `YOUR RANK #${Gk.format(Dk)}${null===bk?"":` of ${Gk.format(bk.total)}`}`;
            kk.font = "bold 36px 'Jetbrains Mono', monospace";
            const Xk = Math.max(20, Math.min(36, Math.floor(34560 / kk.measureText(Ck).width)));
            Rk(Ck, 512, Nk - (ek > 0 ? 15 : 0), Xk, Uk, 960, "center"), ek > 0 && Rk(`Tied with ${Gk.format(ek)} other${1===ek?"":"s"}`, 512, Nk + 24, 24, yk, 960, "center")
          }
          if (null === Qk) return;
          const Bk = Ok + ik * vk / 2;
          if (qk) Rk(`You're in the top ${Xk.k}!`, 512, Bk, 40, Uk, 960, "center");
          else if (0 === ak.length) Rk("You're not on this board yet", 512, Bk, 34, yk, 960, "center");
          else
            for (const [Xk, Sk] of ak.entries()) gk(Sk, zk[Xk], Ok + (Xk + .5) * vk, Xk % 2 === 0)
        }(kk, Yk, dk, wk.layoutHeight)
    }

    function Pk(kk, ek) {
      return Array.isArray(kk) ? kk.slice(0, ek).filter((kk => kk && Number.isFinite(kk.rank) && Number.isFinite(kk.value))) : []
    }

    function xk(kk, ek) {
      const Ck = [];
      let Xk = !1;
      return kk.forEach(((Sk, Tk) => {
        if (null !== ek && Sk.value === ek.value) return void Ck.push(ek.rank);
        const wk = Tk > 0 && Sk.value === kk[Tk - 1].value;
        wk || (Xk = 0 === Tk && 1 !== Sk.rank), Ck.push(wk && !Xk ? Ck[Tk - 1] : Sk.rank)
      })), Ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);