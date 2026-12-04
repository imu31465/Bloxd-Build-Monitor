export const id = 9;
export const ids = [9];
export const modules = {
  6406: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      e: () => vs,
      h: () => ds,
      i: () => bs,
      l: () => os,
      p: () => Bs
    });
    var Ps = qs(1654),
      as = qs(6412);
    const Ys = "skyblock_hub";

    function bs() {
      var ss;
      const Ms = (0, Ps.e)();
      return Ms.gameNameWithVariation !== Ys || null === Ms.websocketUrl ? null : `${Ms.websocketUrl} ${null!==(ss=Ms.lobbyName)&&void 0!==ss?ss:""}`
    }
    const gs = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      vs = "other",
      Fs = new Map;
    let zs = null,
      Xs = new Map;

    function ds() {
      Fs.clear(), zs = null
    }

    function os(ss, Ms, qs, Ps) {
      var Ys, ds;
      const os = bs();
      if (null === os) return;
      os !== zs && (Fs.clear(), zs = os);
      const Bs = (0, as.k)(ss, {}),
        Os = "string" === typeof Bs.opts ? Bs.opts : null,
        is = "string" === typeof Bs.top ? Bs.top : null,
        Ds = JSON.stringify(null !== (Ys = Bs.around) && void 0 !== Ys ? Ys : null),
        ts = function(ss) {
          var Ms;
          const qs = null === (Ms = (0, as.k)(ss, null)) || void 0 === Ms ? void 0 : Ms.leaderboard;
          return "string" === typeof qs ? qs : ""
        }(Os),
        Gs = null !== (ds = gs.get(ts)) && void 0 !== ds ? ds : vs;
      let Zs = Xs.get(Gs);
      void 0 === Zs && (Zs = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Xs.set(Gs, Zs)), Zs.rasters++, Zs.pixels += Ms * qs, Zs.ms += Ps;
      const Us = Fs.get(ts);
      void 0 === Us ? Zs.first++ : Us.text === ss ? Zs.same++ : Us.top !== is ? Zs.top++ : Us.around !== Ds ? Zs.around++ : Zs.opts++, Fs.set(ts, {
        text: ss,
        top: is,
        around: Ds
      })
    }

    function Bs() {
      const ss = Xs;
      return Xs = new Map, ss
    }
  },
  6402: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startBoardRasterDebug: () => Os
    });
    var Ps = qs(6406);
    const as = 6e4,
      Ys = 5,
      bs = [...Ps.b.values(), Ps.e];
    var gs = qs(4321);
    const vs = 1e3,
      Fs = [];
    let zs = 0,
      Xs = 0,
      ds = 0,
      os = 0,
      Bs = !1;

    function Os() {
      (0, gs.v)() && (0, gs.D)((() => {
        Ds(), ts()
      })), os = Date.now(), document.addEventListener("visibilitychange", (() => {
        Bs ||= document.hidden
      })), setInterval(is, vs)
    }

    function is() {
      const ss = Date.now(),
        Ms = Math.max(0, ss - os);
      os = ss;
      const qs = Bs || document.hidden;
      if (Bs = document.hidden, null === (0, Ps.i)()) return Ds(), void(0, Ps.h)();
      Xs += Ms, qs && (ds += Ms), Xs >= as && Ds()
    }

    function Ds() {
      const ss = (0, Ps.p)();
      if (0 === ss.size && (0 === Xs || ds >= Xs)) return Xs = 0, void(ds = 0);
      const Ms = function(ss) {
        let {
          minute: Ms,
          hubMs: qs,
          hiddenMs: Ps,
          counts: as
        } = ss;
        const Ys = [`boards v1 min=${Ms} hubS=${Math.round(qs/1e3)} hidS=${Math.round(Ps/1e3)}`];
        for (const gs of bs) {
          const ss = as.get(gs);
          if (void 0 === ss || 0 === ss.rasters) continue;
          const Ms = (ss.pixels / 1e6).toFixed(1);
          Ys.push(`${gs}=${ss.rasters}/${ss.first}/${ss.same}/${ss.top}/${ss.around}/${ss.opts}/${Ms}/${Math.round(ss.ms)}`)
        }
        return 1 === Ys.length && Ys.push("none"), Ys.join(" ")
      }({
        minute: zs,
        hubMs: Xs,
        hiddenMs: ds,
        counts: ss
      });
      zs++, Xs = 0, ds = 0, (0, gs.v)() ? (Fs.push(Ms), Fs.length >= Ys && ts()) : (0, gs.k)("boards", Ms)
    }

    function ts() {
      for (const ss of Fs.splice(0))(0, gs.k)("boards", ss)
    }
  },
  6412: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Os,
      f: () => Bs,
      j: () => ds,
      k: () => zs,
      l: () => Xs
    });
    var Ps = qs(3373),
      as = qs(450);
    const Ys = 1024,
      bs = 1536,
      gs = 2 * Ps.f + 1,
      vs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Fs = 1.5;

    function zs(ss, Ms, qs) {
      if ("string" !== typeof ss) return Ms;
      try {
        const qs = JSON.parse(ss);
        return qs && "object" === typeof qs ? qs : Ms
      } catch (Ps) {
        return void 0 !== qs && console.error(`Couldn't parse ${qs}`, Ps), Ms
      }
    }

    function Xs(ss) {
      return zs(ss, null, "a leaderboard's rows")
    }

    function ds(ss, Ms) {
      var qs, Ps;
      return null !== Ms && void 0 !== Ms ? Ms : {
        status: null !== (qs = ss.status) && void 0 !== qs ? qs : "loading",
        entries: null !== (Ps = ss.entries) && void 0 !== Ps ? Ps : []
      }
    }

    function os(ss, Ms) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : Ms
    }

    function Bs(ss, Ms) {
      const qs = os(ss.size, 1);
      let Ps = os(ss.width, os(2.5 * qs, 2.5)),
        as = os(ss.height, os(3.75 * qs, 3.75));
      Number.isFinite(Ys * as / Ps) && Number.isFinite(bs * Ps / as) || (Ps = 2.5, as = 3.75);
      const gs = as / Ps,
        vs = Math.max(1, Math.min(Ys, Ms / gs));
      return {
        width: Ps,
        height: as,
        layoutWidth: Math.max(Ys, bs / gs),
        layoutHeight: Math.max(bs, Ys * gs),
        pixelWidth: Math.round(vs),
        pixelHeight: Math.round(Math.max(1, Math.min(Ms, vs * gs)))
      }
    }

    function Os(ss, Ms, qs, bs, zs, Xs) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = as.G.defaultNameTagBackground, ss.fillRect(0, 0, Ms, qs), ss.scale(Ms / bs.layoutWidth, qs / bs.layoutHeight), ss.translate((bs.layoutWidth - Ys) / 2, 0),
        function(ss, Ms, qs, Ys) {
          var bs, zs, Xs, ds;
          const {
            top: os,
            around: Bs,
            showPlayerText: Os,
            localPlayerDbId: ts
          } = qs, {
            whiteUiText: Gs,
            grayUiText: Zs,
            yellowUiText: Us
          } = as.G;
          ss.textBaseline = "middle";
          const Qs = function(Ms, qs, Ps, as, Ys, bs) {
              let gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${as}px 'Jetbrains Mono', monospace`, ss.fillStyle = Ys, ss.textAlign = gs;
              let vs = Ms.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(vs).width > bs) {
                for (; vs.length > 0 && ss.measureText(`${vs}\u2026`).width > bs;) vs = vs.slice(0, -1);
                vs += "\u2026"
              }
              ss.fillText(vs, qs, Ps)
            },
            Ws = Ms => {
              ss.fillStyle = Gs, ss.globalAlpha = .15, ss.fillRect(24, Ms, 976, 2), ss.globalAlpha = 1
            },
            Es = null === ts ? null : (0, as.Mc)(ts),
            cs = ss => null !== Es && ss.playerHash === Es,
            Ss = is(os.entries, Ps.h),
            ps = "ready" === os.status && Ss.length > 0,
            Hs = null === Bs ? [] : is(Bs.entries, gs),
            Ks = Ss.some(cs),
            ns = null === Bs ? null : function(ss) {
              const Ms = ss;
              if (!Ms || !Number.isFinite(Ms.rank) || !Number.isFinite(Ms.tied) || !Number.isFinite(Ms.total)) return null;
              return Ms
            }(Bs.standing),
            Is = Hs.find(cs),
            ks = Ss.find(cs),
            xs = null === ns || void 0 === Is ? null : {
              value: Is.value,
              rank: ns.rank
            },
            Ls = Ds(Ss, void 0 === ks || ks.value === (null === xs || void 0 === xs ? void 0 : xs.value) ? xs : null),
            Ts = Ds(Hs, xs),
            ls = (ss, Ms) => {
              const qs = ss.findIndex(cs);
              return qs >= 0 ? Ms[qs] : null
            },
            As = null !== (bs = null !== (zs = null === ns || void 0 === ns ? void 0 : ns.rank) && void 0 !== zs ? zs : ls(Hs, Ts)) && void 0 !== bs ? bs : ls(Ss, Ls);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const fs = [...ps ? Ls : [], ...Ks ? [] : Ts],
            Rs = Math.min(280, Math.max(0, ...fs.map((Ms => ss.measureText(vs.format(Ms)).width)))),
            ys = Rs <= 80,
            Cs = ys ? 80 : 32 + Rs,
            es = ys ? 148 : Cs + 28,
            hs = 660 - es;
          Qs(`TOP ${Ps.h}  /  ALL TIME`, 24, 52, 28, Zs, 976), Qs(Os ? String(null !== (Xs = Ms.title) && void 0 !== Xs ? Xs : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Gs, 976), Qs("RANK", 32, 174, 28, Zs, es - 40), Qs("PLAYER", es, 174, 28, Zs, hs), Qs(Os ? String(null !== (ds = Ms.scoreLabel) && void 0 !== ds ? ds : "Score").slice(0, 24) : "Score", 992, 174, 28, Zs, 304, "right"), Ws(202);
          const Ns = (Ys - 232) / (Ps.h + Fs + gs),
            us = 208 + Ps.h * Ns,
            Vs = us + Fs * Ns,
            ws = (Ms, qs, Ps, as) => {
              const Ys = cs(Ms);
              ss.fillStyle = Ys ? Us : Gs, ss.globalAlpha = Ys ? .15 : as ? .035 : 0, ss.fillRect(24, Ps - Ns / 2 + 1, 976, Ns - 2), ss.globalAlpha = 1;
              const bs = Ys ? Us : Gs;
              Qs(vs.format(qs), Cs, Ps, 34, bs, ys ? 80 : Rs, ys ? "center" : "right"), Qs(Os ? String(Ms.name).slice(0, 64) : "Player", es, Ps, 34, bs, hs);
              const gs = vs.format(Ms.value);
              Qs(ss.measureText(gs).width > 304 ? Ms.value.toExponential(6) : gs, 992, Ps, 34, bs, 304, "right")
            };
          if (ps)
            for (const [Ps, as] of Ss.entries()) ws(as, Ls[Ps], 208 + (Ps + .5) * Ns, Ps % 2 === 0);
          else {
            const ss = "error" === os.status,
              Ms = ss ? "Couldn't load leaderboard" : "ready" === os.status ? "No scores yet" : "Loading leaderboard\u2026",
              qs = ss ? "Trying again shortly" : "ready" === os.status ? "Be the first on the board!" : "Fetching the top players",
              Ps = (208 + us) / 2;
            Qs(Ms, 512, Ps - 28, 40, ss ? as.G.redUiText : Gs, 960, "center"), Qs(qs, 512, Ps + 27, 30, Zs, 960, "center")
          }
          const rs = us + Fs * Ns / 2;
          if (null === As) Ws(rs);
          else {
            const Ms = null === ns ? 0 : ns.tied - 1,
              qs = `YOUR RANK #${vs.format(As)}${null===ns?"":` of ${vs.format(ns.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const Ps = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(qs).width)));
            Qs(qs, 512, rs - (Ms > 0 ? 15 : 0), Ps, Us, 960, "center"), Ms > 0 && Qs(`Tied with ${vs.format(Ms)} other${1===Ms?"":"s"}`, 512, rs + 24, 24, Zs, 960, "center")
          }
          if (null === Bs) return;
          const ms = Vs + gs * Ns / 2;
          if (Ks) Qs(`You're in the top ${Ps.h}!`, 512, ms, 40, Us, 960, "center");
          else if (0 === Hs.length) Qs("You're not on this board yet", 512, ms, 34, Zs, 960, "center");
          else
            for (const [Ps, as] of Hs.entries()) ws(as, Ts[Ps], Vs + (Ps + .5) * Ns, Ps % 2 === 0)
        }(ss, zs, Xs, bs.layoutHeight)
    }

    function is(ss, Ms) {
      return Array.isArray(ss) ? ss.slice(0, Ms).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ds(ss, Ms) {
      const qs = [];
      let Ps = !1;
      return ss.forEach(((as, Ys) => {
        if (null !== Ms && as.value === Ms.value) return void qs.push(Ms.rank);
        const bs = Ys > 0 && as.value === ss[Ys - 1].value;
        bs || (Ps = 0 === Ys && 1 !== as.rank), qs.push(bs && !Ps ? qs[Ys - 1] : as.rank)
      })), qs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);