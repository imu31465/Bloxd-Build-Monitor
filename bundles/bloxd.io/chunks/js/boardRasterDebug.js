export const id = 9;
export const ids = [9];
export const modules = {
  6967: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      f: () => bs,
      j: () => Ps,
      l: () => Es,
      o: () => xs,
      s: () => qs
    });
    var us = Gs(1593),
      ns = Gs(6974);
    const cs = "skyblock_hub";

    function Es() {
      var ss;
      const ws = (0, us.b)();
      return ws.gameNameWithVariation !== cs || null === ws.websocketUrl ? null : `${ws.websocketUrl} ${null!==(ss=ws.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Ks = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      bs = "other",
      os = new Map;
    let Zs = null,
      Us = new Map;

    function Ps() {
      os.clear(), Zs = null
    }

    function xs(ss, ws, Gs, us) {
      var cs, Ps;
      const xs = Es();
      if (null === xs) return;
      xs !== Zs && (os.clear(), Zs = xs);
      const qs = (0, ns.n)(ss, {}),
        ks = "string" === typeof qs.opts ? qs.opts : null,
        Qs = "string" === typeof qs.top ? qs.top : null,
        Ms = JSON.stringify(null !== (cs = qs.around) && void 0 !== cs ? cs : null),
        ls = function(ss) {
          var ws;
          const Gs = null === (ws = (0, ns.n)(ss, null)) || void 0 === ws ? void 0 : ws.leaderboard;
          return "string" === typeof Gs ? Gs : ""
        }(ks),
        Cs = null !== (Ps = Ks.get(ls)) && void 0 !== Ps ? Ps : bs;
      let ms = Us.get(Cs);
      void 0 === ms && (ms = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Us.set(Cs, ms)), ms.rasters++, ms.pixels += ws * Gs, ms.ms += us;
      const gs = os.get(ls);
      void 0 === gs ? ms.first++ : gs.text === ss ? ms.same++ : gs.top !== Qs ? ms.top++ : gs.around !== Ms ? ms.around++ : ms.opts++, os.set(ls, {
        text: ss,
        top: Qs,
        around: Ms
      })
    }

    function qs() {
      const ss = Us;
      return Us = new Map, ss
    }
  },
  6962: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startBoardRasterDebug: () => ks
    });
    var us = Gs(6967);
    const ns = 6e4,
      cs = 5,
      Es = [...us.c.values(), us.f];
    var Ks = Gs(2745);
    const bs = 1e3,
      os = [];
    let Zs = 0,
      Us = 0,
      Ps = 0,
      xs = 0,
      qs = !1;

    function ks() {
      (0, Ks.q)() && (0, Ks.w)((() => {
        Ms(), ls()
      })), xs = Date.now(), document.addEventListener("visibilitychange", (() => {
        qs ||= document.hidden
      })), setInterval(Qs, bs)
    }

    function Qs() {
      const ss = Date.now(),
        ws = Math.max(0, ss - xs);
      xs = ss;
      const Gs = qs || document.hidden;
      if (qs = document.hidden, null === (0, us.l)()) return Ms(), void(0, us.j)();
      Us += ws, Gs && (Ps += ws), Us >= ns && Ms()
    }

    function Ms() {
      const ss = (0, us.s)();
      if (0 === ss.size && (0 === Us || Ps >= Us)) return Us = 0, void(Ps = 0);
      const ws = function(ss) {
        let {
          minute: ws,
          hubMs: Gs,
          hiddenMs: us,
          counts: ns
        } = ss;
        const cs = [`boards v1 min=${ws} hubS=${Math.round(Gs/1e3)} hidS=${Math.round(us/1e3)}`];
        for (const Ks of Es) {
          const ss = ns.get(Ks);
          if (void 0 === ss || 0 === ss.rasters) continue;
          const ws = (ss.pixels / 1e6).toFixed(1);
          cs.push(`${Ks}=${ss.rasters}/${ss.first}/${ss.same}/${ss.top}/${ss.around}/${ss.opts}/${ws}/${Math.round(ss.ms)}`)
        }
        return 1 === cs.length && cs.push("none"), cs.join(" ")
      }({
        minute: Zs,
        hubMs: Us,
        hiddenMs: Ps,
        counts: ss
      });
      Zs++, Us = 0, Ps = 0, (0, Ks.q)() ? (os.push(ws), os.length >= cs && ls()) : (0, Ks.l)("boards", ws)
    }

    function ls() {
      for (const ss of os.splice(0))(0, Ks.l)("boards", ss)
    }
  },
  6974: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs,
      l: () => Ps,
      n: () => Zs,
      o: () => Us
    });
    var us = Gs(3603),
      ns = Gs(418);
    const cs = 1024,
      Es = 1536,
      Ks = 2 * us.l + 1,
      bs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      os = 1.5;

    function Zs(ss, ws, Gs) {
      if ("string" !== typeof ss) return ws;
      try {
        const Gs = JSON.parse(ss);
        return Gs && "object" === typeof Gs ? Gs : ws
      } catch (us) {
        return void 0 !== Gs && console.error(`Couldn't parse ${Gs}`, us), ws
      }
    }

    function Us(ss) {
      return Zs(ss, null, "a leaderboard's rows")
    }

    function Ps(ss, ws) {
      var Gs, us;
      return null !== ws && void 0 !== ws ? ws : {
        status: null !== (Gs = ss.status) && void 0 !== Gs ? Gs : "loading",
        entries: null !== (us = ss.entries) && void 0 !== us ? us : []
      }
    }

    function xs(ss, ws) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : ws
    }

    function qs(ss, ws) {
      const Gs = xs(ss.size, 1);
      let us = xs(ss.width, xs(2.5 * Gs, 2.5)),
        ns = xs(ss.height, xs(3.75 * Gs, 3.75));
      Number.isFinite(cs * ns / us) && Number.isFinite(Es * us / ns) || (us = 2.5, ns = 3.75);
      const Ks = ns / us,
        bs = Math.max(1, Math.min(cs, ws / Ks));
      return {
        width: us,
        height: ns,
        layoutWidth: Math.max(cs, Es / Ks),
        layoutHeight: Math.max(Es, cs * Ks),
        pixelWidth: Math.round(bs),
        pixelHeight: Math.round(Math.max(1, Math.min(ws, bs * Ks)))
      }
    }

    function ks(ss, ws, Gs, Es, Zs, Us) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = ns.L.defaultNameTagBackground, ss.fillRect(0, 0, ws, Gs), ss.scale(ws / Es.layoutWidth, Gs / Es.layoutHeight), ss.translate((Es.layoutWidth - cs) / 2, 0),
        function(ss, ws, Gs, cs) {
          var Es, Zs, Us, Ps;
          const {
            top: xs,
            around: qs,
            showPlayerText: ks,
            localPlayerDbId: ls
          } = Gs, {
            whiteUiText: Cs,
            grayUiText: ms,
            yellowUiText: gs
          } = ns.L;
          ss.textBaseline = "middle";
          const rs = function(ws, Gs, us, ns, cs, Es) {
              let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${ns}px 'Jetbrains Mono', monospace`, ss.fillStyle = cs, ss.textAlign = Ks;
              let bs = ws.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(bs).width > Es) {
                for (; bs.length > 0 && ss.measureText(`${bs}\u2026`).width > Es;) bs = bs.slice(0, -1);
                bs += "\u2026"
              }
              ss.fillText(bs, Gs, us)
            },
            Ds = ws => {
              ss.fillStyle = Cs, ss.globalAlpha = .15, ss.fillRect(24, ws, 976, 2), ss.globalAlpha = 1
            },
            ys = null === ls ? null : (0, ns.xc)(ls),
            Fs = ss => null !== ys && ss.playerHash === ys,
            zs = Qs(xs.entries, us.m),
            Os = "ready" === xs.status && zs.length > 0,
            Is = null === qs ? [] : Qs(qs.entries, Ks),
            es = zs.some(Fs),
            Bs = null === qs ? null : function(ss) {
              const ws = ss;
              if (!ws || !Number.isFinite(ws.rank) || !Number.isFinite(ws.tied) || !Number.isFinite(ws.total)) return null;
              return ws
            }(qs.standing),
            Hs = Is.find(Fs),
            Ts = zs.find(Fs),
            hs = null === Bs || void 0 === Hs ? null : {
              value: Hs.value,
              rank: Bs.rank
            },
            Ss = Ms(zs, void 0 === Ts || Ts.value === (null === hs || void 0 === hs ? void 0 : hs.value) ? hs : null),
            ts = Ms(Is, hs),
            Rs = (ss, ws) => {
              const Gs = ss.findIndex(Fs);
              return Gs >= 0 ? ws[Gs] : null
            },
            Ws = null !== (Es = null !== (Zs = null === Bs || void 0 === Bs ? void 0 : Bs.rank) && void 0 !== Zs ? Zs : Rs(Is, ts)) && void 0 !== Es ? Es : Rs(zs, Ss);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const Vs = [...Os ? Ss : [], ...es ? [] : ts],
            Ls = Math.min(280, Math.max(0, ...Vs.map((ws => ss.measureText(bs.format(ws)).width)))),
            ps = Ls <= 80,
            vs = ps ? 80 : 32 + Ls,
            Ys = ps ? 148 : vs + 28,
            as = 660 - Ys;
          rs(`TOP ${us.m}  /  ALL TIME`, 24, 52, 28, ms, 976), rs(ks ? String(null !== (Us = ws.title) && void 0 !== Us ? Us : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Cs, 976), rs("RANK", 32, 174, 28, ms, Ys - 40), rs("PLAYER", Ys, 174, 28, ms, as), rs(ks ? String(null !== (Ps = ws.scoreLabel) && void 0 !== Ps ? Ps : "Score").slice(0, 24) : "Score", 992, 174, 28, ms, 304, "right"), Ds(202);
          const fs = (cs - 232) / (us.m + os + Ks),
            Ns = 208 + us.m * fs,
            Xs = Ns + os * fs,
            As = (ws, Gs, us, ns) => {
              const cs = Fs(ws);
              ss.fillStyle = cs ? gs : Cs, ss.globalAlpha = cs ? .15 : ns ? .035 : 0, ss.fillRect(24, us - fs / 2 + 1, 976, fs - 2), ss.globalAlpha = 1;
              const Es = cs ? gs : Cs;
              rs(bs.format(Gs), vs, us, 34, Es, ps ? 80 : Ls, ps ? "center" : "right"), rs(ks ? String(ws.name).slice(0, 64) : "Player", Ys, us, 34, Es, as);
              const Ks = bs.format(ws.value);
              rs(ss.measureText(Ks).width > 304 ? ws.value.toExponential(6) : Ks, 992, us, 34, Es, 304, "right")
            };
          if (Os)
            for (const [us, ns] of zs.entries()) As(ns, Ss[us], 208 + (us + .5) * fs, us % 2 === 0);
          else {
            const ss = "error" === xs.status,
              ws = ss ? "Couldn't load leaderboard" : "ready" === xs.status ? "No scores yet" : "Loading leaderboard\u2026",
              Gs = ss ? "Trying again shortly" : "ready" === xs.status ? "Be the first on the board!" : "Fetching the top players",
              us = (208 + Ns) / 2;
            rs(ws, 512, us - 28, 40, ss ? ns.L.redUiText : Cs, 960, "center"), rs(Gs, 512, us + 27, 30, ms, 960, "center")
          }
          const ds = Ns + os * fs / 2;
          if (null === Ws) Ds(ds);
          else {
            const ws = null === Bs ? 0 : Bs.tied - 1,
              Gs = `YOUR RANK #${bs.format(Ws)}${null===Bs?"":` of ${bs.format(Bs.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const us = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(Gs).width)));
            rs(Gs, 512, ds - (ws > 0 ? 15 : 0), us, gs, 960, "center"), ws > 0 && rs(`Tied with ${bs.format(ws)} other${1===ws?"":"s"}`, 512, ds + 24, 24, ms, 960, "center")
          }
          if (null === qs) return;
          const is = Xs + Ks * fs / 2;
          if (es) rs(`You're in the top ${us.m}!`, 512, is, 40, gs, 960, "center");
          else if (0 === Is.length) rs("You're not on this board yet", 512, is, 34, ms, 960, "center");
          else
            for (const [us, ns] of Is.entries()) As(ns, ts[us], Xs + (us + .5) * fs, us % 2 === 0)
        }(ss, Zs, Us, Es.layoutHeight)
    }

    function Qs(ss, ws) {
      return Array.isArray(ss) ? ss.slice(0, ws).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ms(ss, ws) {
      const Gs = [];
      let us = !1;
      return ss.forEach(((ns, cs) => {
        if (null !== ws && ns.value === ws.value) return void Gs.push(ws.rank);
        const Es = cs > 0 && ns.value === ss[cs - 1].value;
        Es || (us = 0 === cs && 1 !== ns.rank), Gs.push(Es && !us ? Gs[cs - 1] : ns.rank)
      })), Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);