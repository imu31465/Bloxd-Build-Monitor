export const id = 9;
export const ids = [9];
export const modules = {
  6495: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => rs,
      e: () => Ks,
      g: () => Ys,
      k: () => ws,
      o: () => Ls
    });
    var fs = xs(1621),
      Bs = xs(6498);
    const Gs = "skyblock_hub";

    function Ys() {
      var ss;
      const ds = (0, fs.d)();
      return ds.gameNameWithVariation !== Gs || null === ds.websocketUrl ? null : `${ds.websocketUrl} ${null!==(ss=ds.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Xs = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      rs = "other",
      Es = new Map;
    let qs = null,
      Ns = new Map;

    function Ks() {
      Es.clear(), qs = null
    }

    function ws(ss, ds, xs, fs) {
      var Gs, Ks;
      const ws = Ys();
      if (null === ws) return;
      ws !== qs && (Es.clear(), qs = ws);
      const Ls = (0, Bs.k)(ss, {}),
        Vs = "string" === typeof Ls.opts ? Ls.opts : null,
        Fs = "string" === typeof Ls.top ? Ls.top : null,
        is = JSON.stringify(null !== (Gs = Ls.around) && void 0 !== Gs ? Gs : null),
        Os = function(ss) {
          var ds;
          const xs = null === (ds = (0, Bs.k)(ss, null)) || void 0 === ds ? void 0 : ds.leaderboard;
          return "string" === typeof xs ? xs : ""
        }(Vs),
        ps = null !== (Ks = Xs.get(Os)) && void 0 !== Ks ? Ks : rs;
      let us = Ns.get(ps);
      void 0 === us && (us = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ns.set(ps, us)), us.rasters++, us.pixels += ds * xs, us.ms += fs;
      const gs = Es.get(Os);
      void 0 === gs ? us.first++ : gs.text === ss ? us.same++ : gs.top !== Fs ? us.top++ : gs.around !== is ? us.around++ : us.opts++, Es.set(Os, {
        text: ss,
        top: Fs,
        around: is
      })
    }

    function Ls() {
      const ss = Ns;
      return Ns = new Map, ss
    }
  },
  6489: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startBoardRasterDebug: () => Vs
    });
    var fs = xs(6495);
    const Bs = 6e4,
      Gs = 5,
      Ys = [...fs.b.values(), fs.d];
    var Xs = xs(4348);
    const rs = 1e3,
      Es = [];
    let qs = 0,
      Ns = 0,
      Ks = 0,
      ws = 0,
      Ls = !1;

    function Vs() {
      (0, Xs.q)() && (0, Xs.w)((() => {
        is(), Os()
      })), ws = Date.now(), document.addEventListener("visibilitychange", (() => {
        Ls ||= document.hidden
      })), setInterval(Fs, rs)
    }

    function Fs() {
      const ss = Date.now(),
        ds = Math.max(0, ss - ws);
      ws = ss;
      const xs = Ls || document.hidden;
      if (Ls = document.hidden, null === (0, fs.g)()) return is(), void(0, fs.e)();
      Ns += ds, xs && (Ks += ds), Ns >= Bs && is()
    }

    function is() {
      const ss = (0, fs.o)();
      if (0 === ss.size && (0 === Ns || Ks >= Ns)) return Ns = 0, void(Ks = 0);
      const ds = function(ss) {
        let {
          minute: ds,
          hubMs: xs,
          hiddenMs: fs,
          counts: Bs
        } = ss;
        const Gs = [`boards v1 min=${ds} hubS=${Math.round(xs/1e3)} hidS=${Math.round(fs/1e3)}`];
        for (const Xs of Ys) {
          const ss = Bs.get(Xs);
          if (void 0 === ss || 0 === ss.rasters) continue;
          const ds = (ss.pixels / 1e6).toFixed(1);
          Gs.push(`${Xs}=${ss.rasters}/${ss.first}/${ss.same}/${ss.top}/${ss.around}/${ss.opts}/${ds}/${Math.round(ss.ms)}`)
        }
        return 1 === Gs.length && Gs.push("none"), Gs.join(" ")
      }({
        minute: qs,
        hubMs: Ns,
        hiddenMs: Ks,
        counts: ss
      });
      qs++, Ns = 0, Ks = 0, (0, Xs.q)() ? (Es.push(ds), Es.length >= Gs && Os()) : (0, Xs.k)("boards", ds)
    }

    function Os() {
      for (const ss of Es.splice(0))(0, Xs.k)("boards", ss)
    }
  },
  6498: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      f: () => Ls,
      j: () => Ks,
      k: () => qs,
      m: () => Ns
    });
    var fs = xs(3409),
      Bs = xs(456);
    const Gs = 1024,
      Ys = 1536,
      Xs = 2 * fs.i + 1,
      rs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Es = 1.5;

    function qs(ss, ds, xs) {
      if ("string" !== typeof ss) return ds;
      try {
        const xs = JSON.parse(ss);
        return xs && "object" === typeof xs ? xs : ds
      } catch (fs) {
        return void 0 !== xs && console.error(`Couldn't parse ${xs}`, fs), ds
      }
    }

    function Ns(ss) {
      return qs(ss, null, "a leaderboard's rows")
    }

    function Ks(ss, ds) {
      var xs, fs;
      return null !== ds && void 0 !== ds ? ds : {
        status: null !== (xs = ss.status) && void 0 !== xs ? xs : "loading",
        entries: null !== (fs = ss.entries) && void 0 !== fs ? fs : []
      }
    }

    function ws(ss, ds) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : ds
    }

    function Ls(ss, ds) {
      const xs = ws(ss.size, 1);
      let fs = ws(ss.width, ws(2.5 * xs, 2.5)),
        Bs = ws(ss.height, ws(3.75 * xs, 3.75));
      Number.isFinite(Gs * Bs / fs) && Number.isFinite(Ys * fs / Bs) || (fs = 2.5, Bs = 3.75);
      const Xs = Bs / fs,
        rs = Math.max(1, Math.min(Gs, ds / Xs));
      return {
        width: fs,
        height: Bs,
        layoutWidth: Math.max(Gs, Ys / Xs),
        layoutHeight: Math.max(Ys, Gs * Xs),
        pixelWidth: Math.round(rs),
        pixelHeight: Math.round(Math.max(1, Math.min(ds, rs * Xs)))
      }
    }

    function Vs(ss, ds, xs, Ys, qs, Ns) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = Bs.M.defaultNameTagBackground, ss.fillRect(0, 0, ds, xs), ss.scale(ds / Ys.layoutWidth, xs / Ys.layoutHeight), ss.translate((Ys.layoutWidth - Gs) / 2, 0),
        function(ss, ds, xs, Gs) {
          var Ys, qs, Ns, Ks;
          const {
            top: ws,
            around: Ls,
            showPlayerText: Vs,
            localPlayerDbId: Os
          } = xs, {
            whiteUiText: ps,
            grayUiText: us,
            yellowUiText: gs
          } = Bs.M;
          ss.textBaseline = "middle";
          const es = function(ds, xs, fs, Bs, Gs, Ys) {
              let Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${Bs}px 'Jetbrains Mono', monospace`, ss.fillStyle = Gs, ss.textAlign = Xs;
              let rs = ds.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(rs).width > Ys) {
                for (; rs.length > 0 && ss.measureText(`${rs}\u2026`).width > Ys;) rs = rs.slice(0, -1);
                rs += "\u2026"
              }
              ss.fillText(rs, xs, fs)
            },
            Rs = ds => {
              ss.fillStyle = ps, ss.globalAlpha = .15, ss.fillRect(24, ds, 976, 2), ss.globalAlpha = 1
            },
            Ss = null === Os ? null : (0, Bs.Wc)(Os),
            bs = ss => null !== Ss && ss.playerHash === Ss,
            Ws = Fs(ws.entries, fs.j),
            cs = "ready" === ws.status && Ws.length > 0,
            Hs = null === Ls ? [] : Fs(Ls.entries, Xs),
            vs = Ws.some(bs),
            Us = null === Ls ? null : function(ss) {
              const ds = ss;
              if (!ds || !Number.isFinite(ds.rank) || !Number.isFinite(ds.tied) || !Number.isFinite(ds.total)) return null;
              return ds
            }(Ls.standing),
            Ts = Hs.find(bs),
            ys = Ws.find(bs),
            Zs = null === Us || void 0 === Ts ? null : {
              value: Ts.value,
              rank: Us.rank
            },
            Cs = is(Ws, void 0 === ys || ys.value === (null === Zs || void 0 === Zs ? void 0 : Zs.value) ? Zs : null),
            As = is(Hs, Zs),
            zs = (ss, ds) => {
              const xs = ss.findIndex(bs);
              return xs >= 0 ? ds[xs] : null
            },
            as = null !== (Ys = null !== (qs = null === Us || void 0 === Us ? void 0 : Us.rank) && void 0 !== qs ? qs : zs(Hs, As)) && void 0 !== Ys ? Ys : zs(Ws, Cs);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const ls = [...cs ? Cs : [], ...vs ? [] : As],
            os = Math.min(280, Math.max(0, ...ls.map((ds => ss.measureText(rs.format(ds)).width)))),
            ms = os <= 80,
            Is = ms ? 80 : 32 + os,
            Qs = ms ? 148 : Is + 28,
            ks = 660 - Qs;
          es(`TOP ${fs.j}  /  ALL TIME`, 24, 52, 28, us, 976), es(Vs ? String(null !== (Ns = ds.title) && void 0 !== Ns ? Ns : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, ps, 976), es("RANK", 32, 174, 28, us, Qs - 40), es("PLAYER", Qs, 174, 28, us, ks), es(Vs ? String(null !== (Ks = ds.scoreLabel) && void 0 !== Ks ? Ks : "Score").slice(0, 24) : "Score", 992, 174, 28, us, 304, "right"), Rs(202);
          const Ps = (Gs - 232) / (fs.j + Es + Xs),
            ns = 208 + fs.j * Ps,
            Ms = ns + Es * Ps,
            ts = (ds, xs, fs, Bs) => {
              const Gs = bs(ds);
              ss.fillStyle = Gs ? gs : ps, ss.globalAlpha = Gs ? .15 : Bs ? .035 : 0, ss.fillRect(24, fs - Ps / 2 + 1, 976, Ps - 2), ss.globalAlpha = 1;
              const Ys = Gs ? gs : ps;
              es(rs.format(xs), Is, fs, 34, Ys, ms ? 80 : os, ms ? "center" : "right"), es(Vs ? String(ds.name).slice(0, 64) : "Player", Qs, fs, 34, Ys, ks);
              const Xs = rs.format(ds.value);
              es(ss.measureText(Xs).width > 304 ? ds.value.toExponential(6) : Xs, 992, fs, 34, Ys, 304, "right")
            };
          if (cs)
            for (const [fs, Bs] of Ws.entries()) ts(Bs, Cs[fs], 208 + (fs + .5) * Ps, fs % 2 === 0);
          else {
            const ss = "error" === ws.status,
              ds = ss ? "Couldn't load leaderboard" : "ready" === ws.status ? "No scores yet" : "Loading leaderboard\u2026",
              xs = ss ? "Trying again shortly" : "ready" === ws.status ? "Be the first on the board!" : "Fetching the top players",
              fs = (208 + ns) / 2;
            es(ds, 512, fs - 28, 40, ss ? Bs.M.redUiText : ps, 960, "center"), es(xs, 512, fs + 27, 30, us, 960, "center")
          }
          const hs = ns + Es * Ps / 2;
          if (null === as) Rs(hs);
          else {
            const ds = null === Us ? 0 : Us.tied - 1,
              xs = `YOUR RANK #${rs.format(as)}${null===Us?"":` of ${rs.format(Us.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const fs = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(xs).width)));
            es(xs, 512, hs - (ds > 0 ? 15 : 0), fs, gs, 960, "center"), ds > 0 && es(`Tied with ${rs.format(ds)} other${1===ds?"":"s"}`, 512, hs + 24, 24, us, 960, "center")
          }
          if (null === Ls) return;
          const Ds = Ms + Xs * Ps / 2;
          if (vs) es(`You're in the top ${fs.j}!`, 512, Ds, 40, gs, 960, "center");
          else if (0 === Hs.length) es("You're not on this board yet", 512, Ds, 34, us, 960, "center");
          else
            for (const [fs, Bs] of Hs.entries()) ts(Bs, As[fs], Ms + (fs + .5) * Ps, fs % 2 === 0)
        }(ss, qs, Ns, Ys.layoutHeight)
    }

    function Fs(ss, ds) {
      return Array.isArray(ss) ? ss.slice(0, ds).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function is(ss, ds) {
      const xs = [];
      let fs = !1;
      return ss.forEach(((Bs, Gs) => {
        if (null !== ds && Bs.value === ds.value) return void xs.push(ds.rank);
        const Ys = Gs > 0 && Bs.value === ss[Gs - 1].value;
        Ys || (fs = 0 === Gs && 1 !== Bs.rank), xs.push(Ys && !fs ? xs[Gs - 1] : Bs.rank)
      })), xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);