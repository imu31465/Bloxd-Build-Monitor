export const id = 9;
export const ids = [9];
export const modules = {
  7046: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => Gt,
      g: () => Tt,
      j: () => bt,
      n: () => Ot,
      o: () => rt
    });
    var Lt = ht(1613),
      Rt = ht(7054);
    const At = "skyblock_hub";

    function bt() {
      var tt;
      const pt = (0, Lt.d)();
      return pt.gameNameWithVariation !== At || null === pt.websocketUrl ? null : `${pt.websocketUrl} ${null!==(tt=pt.lobbyName)&&void 0!==tt?tt:""}`
    }
    const Ut = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gt = "other",
      et = new Map;
    let kt = null,
      mt = new Map;

    function Tt() {
      et.clear(), kt = null
    }

    function Ot(tt, pt, ht, Lt) {
      var At, Tt;
      const Ot = bt();
      if (null === Ot) return;
      Ot !== kt && (et.clear(), kt = Ot);
      const rt = (0, Rt.h)(tt, {}),
        ft = "string" === typeof rt.opts ? rt.opts : null,
        Kt = "string" === typeof rt.top ? rt.top : null,
        it = JSON.stringify(null !== (At = rt.around) && void 0 !== At ? At : null),
        qt = function(tt) {
          var pt;
          const ht = null === (pt = (0, Rt.h)(tt, null)) || void 0 === pt ? void 0 : pt.leaderboard;
          return "string" === typeof ht ? ht : ""
        }(ft),
        ot = null !== (Tt = Ut.get(qt)) && void 0 !== Tt ? Tt : Gt;
      let It = mt.get(ot);
      void 0 === It && (It = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, mt.set(ot, It)), It.rasters++, It.pixels += pt * ht, It.ms += Lt;
      const Qt = et.get(qt);
      void 0 === Qt ? It.first++ : Qt.text === tt ? It.same++ : Qt.top !== Kt ? It.top++ : Qt.around !== it ? It.around++ : It.opts++, et.set(qt, {
        text: tt,
        top: Kt,
        around: it
      })
    }

    function rt() {
      const tt = mt;
      return mt = new Map, tt
    }
  },
  7043: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startBoardRasterDebug: () => ft
    });
    var Lt = ht(7046);
    const Rt = 6e4,
      At = 5,
      bt = [...Lt.b.values(), Lt.f];
    var Ut = ht(2792);
    const Gt = 1e3,
      et = [];
    let kt = 0,
      mt = 0,
      Tt = 0,
      Ot = 0,
      rt = !1;

    function ft() {
      (0, Ut.q)() && (0, Ut.x)((() => {
        it(), qt()
      })), Ot = Date.now(), document.addEventListener("visibilitychange", (() => {
        rt ||= document.hidden
      })), setInterval(Kt, Gt)
    }

    function Kt() {
      const tt = Date.now(),
        pt = Math.max(0, tt - Ot);
      Ot = tt;
      const ht = rt || document.hidden;
      if (rt = document.hidden, null === (0, Lt.j)()) return it(), void(0, Lt.g)();
      mt += pt, ht && (Tt += pt), mt >= Rt && it()
    }

    function it() {
      const tt = (0, Lt.o)();
      if (0 === tt.size && (0 === mt || Tt >= mt)) return mt = 0, void(Tt = 0);
      const pt = function(tt) {
        let {
          minute: pt,
          hubMs: ht,
          hiddenMs: Lt,
          counts: Rt
        } = tt;
        const At = [`boards v1 min=${pt} hubS=${Math.round(ht/1e3)} hidS=${Math.round(Lt/1e3)}`];
        for (const Ut of bt) {
          const tt = Rt.get(Ut);
          if (void 0 === tt || 0 === tt.rasters) continue;
          const pt = (tt.pixels / 1e6).toFixed(1);
          At.push(`${Ut}=${tt.rasters}/${tt.first}/${tt.same}/${tt.top}/${tt.around}/${tt.opts}/${pt}/${Math.round(tt.ms)}`)
        }
        return 1 === At.length && At.push("none"), At.join(" ")
      }({
        minute: kt,
        hubMs: mt,
        hiddenMs: Tt,
        counts: tt
      });
      kt++, mt = 0, Tt = 0, (0, Ut.q)() ? (et.push(pt), et.length >= At && qt()) : (0, Ut.j)("boards", pt)
    }

    function qt() {
      for (const tt of et.splice(0))(0, Ut.j)("boards", tt)
    }
  },
  7054: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ft,
      c: () => rt,
      d: () => Tt,
      h: () => kt,
      l: () => mt
    });
    var Lt = ht(3658),
      Rt = ht(432);
    const At = 1024,
      bt = 1536,
      Ut = 2 * Lt.m + 1,
      Gt = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      et = 1.5;

    function kt(tt, pt, ht) {
      if ("string" !== typeof tt) return pt;
      try {
        const ht = JSON.parse(tt);
        return ht && "object" === typeof ht ? ht : pt
      } catch (Lt) {
        return void 0 !== ht && console.error(`Couldn't parse ${ht}`, Lt), pt
      }
    }

    function mt(tt) {
      return kt(tt, null, "a leaderboard's rows")
    }

    function Tt(tt, pt) {
      var ht, Lt;
      return null !== pt && void 0 !== pt ? pt : {
        status: null !== (ht = tt.status) && void 0 !== ht ? ht : "loading",
        entries: null !== (Lt = tt.entries) && void 0 !== Lt ? Lt : []
      }
    }

    function Ot(tt, pt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? tt : pt
    }

    function rt(tt, pt) {
      const ht = Ot(tt.size, 1);
      let Lt = Ot(tt.width, Ot(2.5 * ht, 2.5)),
        Rt = Ot(tt.height, Ot(3.75 * ht, 3.75));
      Number.isFinite(At * Rt / Lt) && Number.isFinite(bt * Lt / Rt) || (Lt = 2.5, Rt = 3.75);
      const Ut = Rt / Lt,
        Gt = Math.max(1, Math.min(At, pt / Ut));
      return {
        width: Lt,
        height: Rt,
        layoutWidth: Math.max(At, bt / Ut),
        layoutHeight: Math.max(bt, At * Ut),
        pixelWidth: Math.round(Gt),
        pixelHeight: Math.round(Math.max(1, Math.min(pt, Gt * Ut)))
      }
    }

    function ft(tt, pt, ht, bt, kt, mt) {
      tt.setTransform(1, 0, 0, 1, 0, 0), tt.fillStyle = Rt.I.defaultNameTagBackground, tt.fillRect(0, 0, pt, ht), tt.scale(pt / bt.layoutWidth, ht / bt.layoutHeight), tt.translate((bt.layoutWidth - At) / 2, 0),
        function(tt, pt, ht, At) {
          var bt, kt, mt, Tt;
          const {
            top: Ot,
            around: rt,
            showPlayerText: ft,
            localPlayerDbId: qt
          } = ht, {
            whiteUiText: ot,
            grayUiText: It,
            yellowUiText: Qt
          } = Rt.I;
          tt.textBaseline = "middle";
          const Yt = function(pt, ht, Lt, Rt, At, bt) {
              let Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              tt.font = `bold ${Rt}px 'Jetbrains Mono', monospace`, tt.fillStyle = At, tt.textAlign = Ut;
              let Gt = pt.replace(/[\r\n\t]/g, " ");
              if (tt.measureText(Gt).width > bt) {
                for (; Gt.length > 0 && tt.measureText(`${Gt}\u2026`).width > bt;) Gt = Gt.slice(0, -1);
                Gt += "\u2026"
              }
              tt.fillText(Gt, ht, Lt)
            },
            Bt = pt => {
              tt.fillStyle = ot, tt.globalAlpha = .15, tt.fillRect(24, pt, 976, 2), tt.globalAlpha = 1
            },
            Dt = null === qt ? null : (0, Rt.zc)(qt),
            Mt = tt => null !== Dt && tt.playerHash === Dt,
            Ct = Kt(Ot.entries, Lt.p),
            jt = "ready" === Ot.status && Ct.length > 0,
            lt = null === rt ? [] : Kt(rt.entries, Ut),
            Xt = Ct.some(Mt),
            st = null === rt ? null : function(tt) {
              const pt = tt;
              if (!pt || !Number.isFinite(pt.rank) || !Number.isFinite(pt.tied) || !Number.isFinite(pt.total)) return null;
              return pt
            }(rt.standing),
            dt = lt.find(Mt),
            Wt = Ct.find(Mt),
            ut = null === st || void 0 === dt ? null : {
              value: dt.value,
              rank: st.rank
            },
            Pt = it(Ct, void 0 === Wt || Wt.value === (null === ut || void 0 === ut ? void 0 : ut.value) ? ut : null),
            gt = it(lt, ut),
            Ft = (tt, pt) => {
              const ht = tt.findIndex(Mt);
              return ht >= 0 ? pt[ht] : null
            },
            nt = null !== (bt = null !== (kt = null === st || void 0 === st ? void 0 : st.rank) && void 0 !== kt ? kt : Ft(lt, gt)) && void 0 !== bt ? bt : Ft(Ct, Pt);
          tt.font = "bold 34px 'Jetbrains Mono', monospace";
          const vt = [...jt ? Pt : [], ...Xt ? [] : gt],
            Zt = Math.min(280, Math.max(0, ...vt.map((pt => tt.measureText(Gt.format(pt)).width)))),
            yt = Zt <= 80,
            Nt = yt ? 80 : 32 + Zt,
            wt = yt ? 148 : Nt + 28,
            xt = 660 - wt;
          Yt(`TOP ${Lt.p}  /  ALL TIME`, 24, 52, 28, It, 976), Yt(ft ? String(null !== (mt = pt.title) && void 0 !== mt ? mt : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, ot, 976), Yt("RANK", 32, 174, 28, It, wt - 40), Yt("PLAYER", wt, 174, 28, It, xt), Yt(ft ? String(null !== (Tt = pt.scoreLabel) && void 0 !== Tt ? Tt : "Score").slice(0, 24) : "Score", 992, 174, 28, It, 304, "right"), Bt(202);
          const Ht = (At - 232) / (Lt.p + et + Ut),
            Vt = 208 + Lt.p * Ht,
            ct = Vt + et * Ht,
            zt = (pt, ht, Lt, Rt) => {
              const At = Mt(pt);
              tt.fillStyle = At ? Qt : ot, tt.globalAlpha = At ? .15 : Rt ? .035 : 0, tt.fillRect(24, Lt - Ht / 2 + 1, 976, Ht - 2), tt.globalAlpha = 1;
              const bt = At ? Qt : ot;
              Yt(Gt.format(ht), Nt, Lt, 34, bt, yt ? 80 : Zt, yt ? "center" : "right"), Yt(ft ? String(pt.name).slice(0, 64) : "Player", wt, Lt, 34, bt, xt);
              const Ut = Gt.format(pt.value);
              Yt(tt.measureText(Ut).width > 304 ? pt.value.toExponential(6) : Ut, 992, Lt, 34, bt, 304, "right")
            };
          if (jt)
            for (const [Lt, Rt] of Ct.entries()) zt(Rt, Pt[Lt], 208 + (Lt + .5) * Ht, Lt % 2 === 0);
          else {
            const tt = "error" === Ot.status,
              pt = tt ? "Couldn't load leaderboard" : "ready" === Ot.status ? "No scores yet" : "Loading leaderboard\u2026",
              ht = tt ? "Trying again shortly" : "ready" === Ot.status ? "Be the first on the board!" : "Fetching the top players",
              Lt = (208 + Vt) / 2;
            Yt(pt, 512, Lt - 28, 40, tt ? Rt.I.redUiText : ot, 960, "center"), Yt(ht, 512, Lt + 27, 30, It, 960, "center")
          }
          const Et = Vt + et * Ht / 2;
          if (null === nt) Bt(Et);
          else {
            const pt = null === st ? 0 : st.tied - 1,
              ht = `YOUR RANK #${Gt.format(nt)}${null===st?"":` of ${Gt.format(st.total)}`}`;
            tt.font = "bold 36px 'Jetbrains Mono', monospace";
            const Lt = Math.max(20, Math.min(36, Math.floor(34560 / tt.measureText(ht).width)));
            Yt(ht, 512, Et - (pt > 0 ? 15 : 0), Lt, Qt, 960, "center"), pt > 0 && Yt(`Tied with ${Gt.format(pt)} other${1===pt?"":"s"}`, 512, Et + 24, 24, It, 960, "center")
          }
          if (null === rt) return;
          const St = ct + Ut * Ht / 2;
          if (Xt) Yt(`You're in the top ${Lt.p}!`, 512, St, 40, Qt, 960, "center");
          else if (0 === lt.length) Yt("You're not on this board yet", 512, St, 34, It, 960, "center");
          else
            for (const [Lt, Rt] of lt.entries()) zt(Rt, gt[Lt], ct + (Lt + .5) * Ht, Lt % 2 === 0)
        }(tt, kt, mt, bt.layoutHeight)
    }

    function Kt(tt, pt) {
      return Array.isArray(tt) ? tt.slice(0, pt).filter((tt => tt && Number.isFinite(tt.rank) && Number.isFinite(tt.value))) : []
    }

    function it(tt, pt) {
      const ht = [];
      let Lt = !1;
      return tt.forEach(((Rt, At) => {
        if (null !== pt && Rt.value === pt.value) return void ht.push(pt.rank);
        const bt = At > 0 && Rt.value === tt[At - 1].value;
        bt || (Lt = 0 === At && 1 !== Rt.rank), ht.push(bt && !Lt ? ht[At - 1] : Rt.rank)
      })), ht
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);