export const id = 9;
export const ids = [9];
export const modules = {
  6550: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => zs,
      k: () => Ds,
      l: () => Ps,
      o: () => qs,
      r: () => fs
    });
    var ks = ts(1619),
      os = ts(6558);
    const Es = "skyblock_hub";

    function Ps() {
      var ss;
      const Cs = (0, ks.b)();
      return Cs.gameNameWithVariation !== Es || null === Cs.websocketUrl ? null : `${Cs.websocketUrl} ${null!==(ss=Cs.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Os = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      zs = "other",
      hs = new Map;
    let ps = null,
      xs = new Map;

    function Ds() {
      hs.clear(), ps = null
    }

    function qs(ss, Cs, ts, ks) {
      var Es, Ds;
      const qs = Ps();
      if (null === qs) return;
      qs !== ps && (hs.clear(), ps = qs);
      const fs = (0, os.j)(ss, {}),
        Hs = "string" === typeof fs.opts ? fs.opts : null,
        Ts = "string" === typeof fs.top ? fs.top : null,
        Ms = JSON.stringify(null !== (Es = fs.around) && void 0 !== Es ? Es : null),
        ws = function(ss) {
          var Cs;
          const ts = null === (Cs = (0, os.j)(ss, null)) || void 0 === Cs ? void 0 : Cs.leaderboard;
          return "string" === typeof ts ? ts : ""
        }(Hs),
        Xs = null !== (Ds = Os.get(ws)) && void 0 !== Ds ? Ds : zs;
      let As = xs.get(Xs);
      void 0 === As && (As = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xs.set(Xs, As)), As.rasters++, As.pixels += Cs * ts, As.ms += ks;
      const Ss = hs.get(ws);
      void 0 === Ss ? As.first++ : Ss.text === ss ? As.same++ : Ss.top !== Ts ? As.top++ : Ss.around !== Ms ? As.around++ : As.opts++, hs.set(ws, {
        text: ss,
        top: Ts,
        around: Ms
      })
    }

    function fs() {
      const ss = xs;
      return xs = new Map, ss
    }
  },
  6545: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startBoardRasterDebug: () => Hs
    });
    var ks = ts(6550);
    const os = 6e4,
      Es = 5,
      Ps = [...ks.d.values(), ks.h];
    var Os = ts(4391);
    const zs = 1e3,
      hs = [];
    let ps = 0,
      xs = 0,
      Ds = 0,
      qs = 0,
      fs = !1;

    function Hs() {
      (0, Os.s)() && (0, Os.B)((() => {
        Ms(), ws()
      })), qs = Date.now(), document.addEventListener("visibilitychange", (() => {
        fs ||= document.hidden
      })), setInterval(Ts, zs)
    }

    function Ts() {
      const ss = Date.now(),
        Cs = Math.max(0, ss - qs);
      qs = ss;
      const ts = fs || document.hidden;
      if (fs = document.hidden, null === (0, ks.l)()) return Ms(), void(0, ks.k)();
      xs += Cs, ts && (Ds += Cs), xs >= os && Ms()
    }

    function Ms() {
      const ss = (0, ks.r)();
      if (0 === ss.size && (0 === xs || Ds >= xs)) return xs = 0, void(Ds = 0);
      const Cs = function(ss) {
        let {
          minute: Cs,
          hubMs: ts,
          hiddenMs: ks,
          counts: os
        } = ss;
        const Es = [`boards v1 min=${Cs} hubS=${Math.round(ts/1e3)} hidS=${Math.round(ks/1e3)}`];
        for (const Os of Ps) {
          const ss = os.get(Os);
          if (void 0 === ss || 0 === ss.rasters) continue;
          const Cs = (ss.pixels / 1e6).toFixed(1);
          Es.push(`${Os}=${ss.rasters}/${ss.first}/${ss.same}/${ss.top}/${ss.around}/${ss.opts}/${Cs}/${Math.round(ss.ms)}`)
        }
        return 1 === Es.length && Es.push("none"), Es.join(" ")
      }({
        minute: ps,
        hubMs: xs,
        hiddenMs: Ds,
        counts: ss
      });
      ps++, xs = 0, Ds = 0, (0, Os.s)() ? (hs.push(Cs), hs.length >= Es && ws()) : (0, Os.k)("boards", Cs)
    }

    function ws() {
      for (const ss of hs.splice(0))(0, Os.k)("boards", ss)
    }
  },
  6558: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Hs,
      e: () => fs,
      h: () => Ds,
      j: () => ps,
      n: () => xs
    });
    var ks = ts(3402),
      os = ts(404);
    const Es = 1024,
      Ps = 1536,
      Os = 2 * ks.j + 1,
      zs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      hs = 1.5;

    function ps(ss, Cs, ts) {
      if ("string" !== typeof ss) return Cs;
      try {
        const ts = JSON.parse(ss);
        return ts && "object" === typeof ts ? ts : Cs
      } catch (ks) {
        return void 0 !== ts && console.error(`Couldn't parse ${ts}`, ks), Cs
      }
    }

    function xs(ss) {
      return ps(ss, null, "a leaderboard's rows")
    }

    function Ds(ss, Cs) {
      var ts, ks;
      return null !== Cs && void 0 !== Cs ? Cs : {
        status: null !== (ts = ss.status) && void 0 !== ts ? ts : "loading",
        entries: null !== (ks = ss.entries) && void 0 !== ks ? ks : []
      }
    }

    function qs(ss, Cs) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : Cs
    }

    function fs(ss, Cs) {
      const ts = qs(ss.size, 1);
      let ks = qs(ss.width, qs(2.5 * ts, 2.5)),
        os = qs(ss.height, qs(3.75 * ts, 3.75));
      Number.isFinite(Es * os / ks) && Number.isFinite(Ps * ks / os) || (ks = 2.5, os = 3.75);
      const Os = os / ks,
        zs = Math.max(1, Math.min(Es, Cs / Os));
      return {
        width: ks,
        height: os,
        layoutWidth: Math.max(Es, Ps / Os),
        layoutHeight: Math.max(Ps, Es * Os),
        pixelWidth: Math.round(zs),
        pixelHeight: Math.round(Math.max(1, Math.min(Cs, zs * Os)))
      }
    }

    function Hs(ss, Cs, ts, Ps, ps, xs) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = os.I.defaultNameTagBackground, ss.fillRect(0, 0, Cs, ts), ss.scale(Cs / Ps.layoutWidth, ts / Ps.layoutHeight), ss.translate((Ps.layoutWidth - Es) / 2, 0),
        function(ss, Cs, ts, Es) {
          var Ps, ps, xs, Ds;
          const {
            top: qs,
            around: fs,
            showPlayerText: Hs,
            localPlayerDbId: ws
          } = ts, {
            whiteUiText: Xs,
            grayUiText: As,
            yellowUiText: Ss
          } = os.I;
          ss.textBaseline = "middle";
          const us = function(Cs, ts, ks, os, Es, Ps) {
              let Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${os}px 'Jetbrains Mono', monospace`, ss.fillStyle = Es, ss.textAlign = Os;
              let zs = Cs.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(zs).width > Ps) {
                for (; zs.length > 0 && ss.measureText(`${zs}\u2026`).width > Ps;) zs = zs.slice(0, -1);
                zs += "\u2026"
              }
              ss.fillText(zs, ts, ks)
            },
            ns = Cs => {
              ss.fillStyle = Xs, ss.globalAlpha = .15, ss.fillRect(24, Cs, 976, 2), ss.globalAlpha = 1
            },
            vs = null === ws ? null : (0, os.Qc)(ws),
            ls = ss => null !== vs && ss.playerHash === vs,
            Vs = Ts(qs.entries, ks.n),
            Gs = "ready" === qs.status && Vs.length > 0,
            as = null === fs ? [] : Ts(fs.entries, Os),
            Fs = Vs.some(ls),
            Bs = null === fs ? null : function(ss) {
              const Cs = ss;
              if (!Cs || !Number.isFinite(Cs.rank) || !Number.isFinite(Cs.tied) || !Number.isFinite(Cs.total)) return null;
              return Cs
            }(fs.standing),
            bs = as.find(ls),
            cs = Vs.find(ls),
            Ks = null === Bs || void 0 === bs ? null : {
              value: bs.value,
              rank: Bs.rank
            },
            Rs = Ms(Vs, void 0 === cs || cs.value === (null === Ks || void 0 === Ks ? void 0 : Ks.value) ? Ks : null),
            Ls = Ms(as, Ks),
            gs = (ss, Cs) => {
              const ts = ss.findIndex(ls);
              return ts >= 0 ? Cs[ts] : null
            },
            Us = null !== (Ps = null !== (ps = null === Bs || void 0 === Bs ? void 0 : Bs.rank) && void 0 !== ps ? ps : gs(as, Ls)) && void 0 !== Ps ? Ps : gs(Vs, Rs);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const ys = [...Gs ? Rs : [], ...Fs ? [] : Ls],
            Ws = Math.min(280, Math.max(0, ...ys.map((Cs => ss.measureText(zs.format(Cs)).width)))),
            is = Ws <= 80,
            rs = is ? 80 : 32 + Ws,
            Zs = is ? 148 : rs + 28,
            Qs = 660 - Zs;
          us(`TOP ${ks.n}  /  ALL TIME`, 24, 52, 28, As, 976), us(Hs ? String(null !== (xs = Cs.title) && void 0 !== xs ? xs : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Xs, 976), us("RANK", 32, 174, 28, As, Zs - 40), us("PLAYER", Zs, 174, 28, As, Qs), us(Hs ? String(null !== (Ds = Cs.scoreLabel) && void 0 !== Ds ? Ds : "Score").slice(0, 24) : "Score", 992, 174, 28, As, 304, "right"), ns(202);
          const Is = (Es - 232) / (ks.n + hs + Os),
            Ys = 208 + ks.n * Is,
            ds = Ys + hs * Is,
            es = (Cs, ts, ks, os) => {
              const Es = ls(Cs);
              ss.fillStyle = Es ? Ss : Xs, ss.globalAlpha = Es ? .15 : os ? .035 : 0, ss.fillRect(24, ks - Is / 2 + 1, 976, Is - 2), ss.globalAlpha = 1;
              const Ps = Es ? Ss : Xs;
              us(zs.format(ts), rs, ks, 34, Ps, is ? 80 : Ws, is ? "center" : "right"), us(Hs ? String(Cs.name).slice(0, 64) : "Player", Zs, ks, 34, Ps, Qs);
              const Os = zs.format(Cs.value);
              us(ss.measureText(Os).width > 304 ? Cs.value.toExponential(6) : Os, 992, ks, 34, Ps, 304, "right")
            };
          if (Gs)
            for (const [ks, os] of Vs.entries()) es(os, Rs[ks], 208 + (ks + .5) * Is, ks % 2 === 0);
          else {
            const ss = "error" === qs.status,
              Cs = ss ? "Couldn't load leaderboard" : "ready" === qs.status ? "No scores yet" : "Loading leaderboard\u2026",
              ts = ss ? "Trying again shortly" : "ready" === qs.status ? "Be the first on the board!" : "Fetching the top players",
              ks = (208 + Ys) / 2;
            us(Cs, 512, ks - 28, 40, ss ? os.I.redUiText : Xs, 960, "center"), us(ts, 512, ks + 27, 30, As, 960, "center")
          }
          const Ns = Ys + hs * Is / 2;
          if (null === Us) ns(Ns);
          else {
            const Cs = null === Bs ? 0 : Bs.tied - 1,
              ts = `YOUR RANK #${zs.format(Us)}${null===Bs?"":` of ${zs.format(Bs.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const ks = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(ts).width)));
            us(ts, 512, Ns - (Cs > 0 ? 15 : 0), ks, Ss, 960, "center"), Cs > 0 && us(`Tied with ${zs.format(Cs)} other${1===Cs?"":"s"}`, 512, Ns + 24, 24, As, 960, "center")
          }
          if (null === fs) return;
          const ms = ds + Os * Is / 2;
          if (Fs) us(`You're in the top ${ks.n}!`, 512, ms, 40, Ss, 960, "center");
          else if (0 === as.length) us("You're not on this board yet", 512, ms, 34, As, 960, "center");
          else
            for (const [ks, os] of as.entries()) es(os, Ls[ks], ds + (ks + .5) * Is, ks % 2 === 0)
        }(ss, ps, xs, Ps.layoutHeight)
    }

    function Ts(ss, Cs) {
      return Array.isArray(ss) ? ss.slice(0, Cs).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ms(ss, Cs) {
      const ts = [];
      let ks = !1;
      return ss.forEach(((os, Es) => {
        if (null !== Cs && os.value === Cs.value) return void ts.push(Cs.rank);
        const Ps = Es > 0 && os.value === ss[Es - 1].value;
        Ps || (ks = 0 === Es && 1 !== os.rank), ts.push(Ps && !ks ? ts[Es - 1] : os.rank)
      })), ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);