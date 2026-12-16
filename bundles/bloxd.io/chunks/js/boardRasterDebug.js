export const id = 9;
export const ids = [9];
export const modules = {
  7661: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => ow,
      i: () => ew,
      l: () => jw,
      m: () => Qw,
      o: () => hw
    });
    var Fw = Uw(1784),
      Dw = Uw(7665);
    const uw = "skyblock_hub";

    function jw() {
      var ww;
      const Pw = (0, Fw.e)();
      return Pw.gameNameWithVariation !== uw || null === Pw.websocketUrl ? null : `${Pw.websocketUrl} ${null!==(ww=Pw.lobbyName)&&void 0!==ww?ww:""}`
    }
    const pw = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ow = "other",
      Lw = new Map;
    let Kw = null,
      tw = new Map;

    function ew() {
      Lw.clear(), Kw = null
    }

    function Qw(ww, Pw, Uw, Fw) {
      var uw, ew;
      const Qw = jw();
      if (null === Qw) return;
      Qw !== Kw && (Lw.clear(), Kw = Qw);
      const hw = (0, Dw.l)(ww, {}),
        Ew = "string" === typeof hw.opts ? hw.opts : null,
        Zw = "string" === typeof hw.top ? hw.top : null,
        gw = JSON.stringify(null !== (uw = hw.around) && void 0 !== uw ? uw : null),
        Ww = function(ww) {
          var Pw;
          const Uw = null === (Pw = (0, Dw.l)(ww, null)) || void 0 === Pw ? void 0 : Pw.leaderboard;
          return "string" === typeof Uw ? Uw : ""
        }(Ew),
        nw = null !== (ew = pw.get(Ww)) && void 0 !== ew ? ew : ow;
      let sw = tw.get(nw);
      void 0 === sw && (sw = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, tw.set(nw, sw)), sw.rasters++, sw.pixels += Pw * Uw, sw.ms += Fw;
      const aw = Lw.get(Ww);
      void 0 === aw ? sw.first++ : aw.text === ww ? sw.same++ : aw.top !== Zw ? sw.top++ : aw.around !== gw ? sw.around++ : sw.opts++, Lw.set(Ww, {
        text: ww,
        top: Zw,
        around: gw
      })
    }

    function hw() {
      const ww = tw;
      return tw = new Map, ww
    }
  },
  7659: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startBoardRasterDebug: () => Ew
    });
    var Fw = Uw(7661);
    const Dw = 6e4,
      uw = 5,
      jw = [...Fw.c.values(), Fw.g];
    var pw = Uw(1691);
    const ow = 1e3,
      Lw = [];
    let Kw = 0,
      tw = 0,
      ew = 0,
      Qw = 0,
      hw = !1;

    function Ew() {
      (0, pw.n)() && (0, pw.x)((() => {
        gw(), Ww()
      })), Qw = Date.now(), document.addEventListener("visibilitychange", (() => {
        hw ||= document.hidden
      })), setInterval(Zw, ow)
    }

    function Zw() {
      const ww = Date.now(),
        Pw = Math.max(0, ww - Qw);
      Qw = ww;
      const Uw = hw || document.hidden;
      if (hw = document.hidden, null === (0, Fw.l)()) return gw(), void(0, Fw.i)();
      tw += Pw, Uw && (ew += Pw), tw >= Dw && gw()
    }

    function gw() {
      const ww = (0, Fw.o)();
      if (0 === ww.size && (0 === tw || ew >= tw)) return tw = 0, void(ew = 0);
      const Pw = function(ww) {
        let {
          minute: Pw,
          hubMs: Uw,
          hiddenMs: Fw,
          counts: Dw
        } = ww;
        const uw = [`boards v1 min=${Pw} hubS=${Math.round(Uw/1e3)} hidS=${Math.round(Fw/1e3)}`];
        for (const pw of jw) {
          const ww = Dw.get(pw);
          if (void 0 === ww || 0 === ww.rasters) continue;
          const Pw = (ww.pixels / 1e6).toFixed(1);
          uw.push(`${pw}=${ww.rasters}/${ww.first}/${ww.same}/${ww.top}/${ww.around}/${ww.opts}/${Pw}/${Math.round(ww.ms)}`)
        }
        return 1 === uw.length && uw.push("none"), uw.join(" ")
      }({
        minute: Kw,
        hubMs: tw,
        hiddenMs: ew,
        counts: ww
      });
      Kw++, tw = 0, ew = 0, (0, pw.n)() ? (Lw.push(Pw), Lw.length >= uw && Ww()) : (0, pw.i)("boards", Pw)
    }

    function Ww() {
      for (const ww of Lw.splice(0))(0, pw.i)("boards", ww)
    }
  },
  7665: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      h: () => hw,
      k: () => ew,
      l: () => Kw,
      o: () => tw
    });
    var Fw = Uw(4014),
      Dw = Uw(472);
    const uw = 1024,
      jw = 1536,
      pw = 2 * Fw.j + 1,
      ow = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Lw = 1.5;

    function Kw(ww, Pw, Uw) {
      if ("string" !== typeof ww) return Pw;
      try {
        const Uw = JSON.parse(ww);
        return Uw && "object" === typeof Uw ? Uw : Pw
      } catch (Fw) {
        return void 0 !== Uw && console.error(`Couldn't parse ${Uw}`, Fw), Pw
      }
    }

    function tw(ww) {
      return Kw(ww, null, "a leaderboard's rows")
    }

    function ew(ww, Pw) {
      var Uw, Fw;
      return null !== Pw && void 0 !== Pw ? Pw : {
        status: null !== (Uw = ww.status) && void 0 !== Uw ? Uw : "loading",
        entries: null !== (Fw = ww.entries) && void 0 !== Fw ? Fw : []
      }
    }

    function Qw(ww, Pw) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? ww : Pw
    }

    function hw(ww, Pw) {
      const Uw = Qw(ww.size, 1);
      let Fw = Qw(ww.width, Qw(2.5 * Uw, 2.5)),
        Dw = Qw(ww.height, Qw(3.75 * Uw, 3.75));
      Number.isFinite(uw * Dw / Fw) && Number.isFinite(jw * Fw / Dw) || (Fw = 2.5, Dw = 3.75);
      const pw = Dw / Fw,
        ow = Math.max(1, Math.min(uw, Pw / pw));
      return {
        width: Fw,
        height: Dw,
        layoutWidth: Math.max(uw, jw / pw),
        layoutHeight: Math.max(jw, uw * pw),
        pixelWidth: Math.round(ow),
        pixelHeight: Math.round(Math.max(1, Math.min(Pw, ow * pw)))
      }
    }

    function Ew(ww, Pw, Uw, jw, Kw, tw) {
      ww.setTransform(1, 0, 0, 1, 0, 0), ww.fillStyle = Dw.z.defaultNameTagBackground, ww.fillRect(0, 0, Pw, Uw), ww.scale(Pw / jw.layoutWidth, Uw / jw.layoutHeight), ww.translate((jw.layoutWidth - uw) / 2, 0),
        function(ww, Pw, Uw, uw) {
          var jw, Kw, tw, ew;
          const {
            top: Qw,
            around: hw,
            showPlayerText: Ew,
            localPlayerDbId: Ww
          } = Uw, {
            whiteUiText: nw,
            grayUiText: sw,
            yellowUiText: aw
          } = Dw.z;
          ww.textBaseline = "middle";
          const Aw = function(Pw, Uw, Fw, Dw, uw, jw) {
              let pw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ww.font = `bold ${Dw}px 'Jetbrains Mono', monospace`, ww.fillStyle = uw, ww.textAlign = pw;
              let ow = Pw.replace(/[\r\n\t]/g, " ");
              if (ww.measureText(ow).width > jw) {
                for (; ow.length > 0 && ww.measureText(`${ow}\u2026`).width > jw;) ow = ow.slice(0, -1);
                ow += "\u2026"
              }
              ww.fillText(ow, Uw, Fw)
            },
            lw = Pw => {
              ww.fillStyle = nw, ww.globalAlpha = .15, ww.fillRect(24, Pw, 976, 2), ww.globalAlpha = 1
            },
            dw = null === Ww ? null : (0, Dw.tc)(Ww),
            Hw = ww => null !== dw && ww.playerHash === dw,
            qw = Zw(Qw.entries, Fw.m),
            Mw = "ready" === Qw.status && qw.length > 0,
            mw = null === hw ? [] : Zw(hw.entries, pw),
            fw = qw.some(Hw),
            Bw = null === hw ? null : function(ww) {
              const Pw = ww;
              if (!Pw || !Number.isFinite(Pw.rank) || !Number.isFinite(Pw.tied) || !Number.isFinite(Pw.total)) return null;
              return Pw
            }(hw.standing),
            zw = mw.find(Hw),
            Yw = qw.find(Hw),
            Sw = null === Bw || void 0 === zw ? null : {
              value: zw.value,
              rank: Bw.rank
            },
            iw = gw(qw, void 0 === Yw || Yw.value === (null === Sw || void 0 === Sw ? void 0 : Sw.value) ? Sw : null),
            kw = gw(mw, Sw),
            xw = (ww, Pw) => {
              const Uw = ww.findIndex(Hw);
              return Uw >= 0 ? Pw[Uw] : null
            },
            Gw = null !== (jw = null !== (Kw = null === Bw || void 0 === Bw ? void 0 : Bw.rank) && void 0 !== Kw ? Kw : xw(mw, kw)) && void 0 !== jw ? jw : xw(qw, iw);
          ww.font = "bold 34px 'Jetbrains Mono', monospace";
          const vw = [...Mw ? iw : [], ...fw ? [] : kw],
            Cw = Math.min(280, Math.max(0, ...vw.map((Pw => ww.measureText(ow.format(Pw)).width)))),
            yw = Cw <= 80,
            Rw = yw ? 80 : 32 + Cw,
            Ow = yw ? 148 : Rw + 28,
            Tw = 660 - Ow;
          Aw(`TOP ${Fw.m}  /  ALL TIME`, 24, 52, 28, sw, 976), Aw(Ew ? String(null !== (tw = Pw.title) && void 0 !== tw ? tw : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, nw, 976), Aw("RANK", 32, 174, 28, sw, Ow - 40), Aw("PLAYER", Ow, 174, 28, sw, Tw), Aw(Ew ? String(null !== (ew = Pw.scoreLabel) && void 0 !== ew ? ew : "Score").slice(0, 24) : "Score", 992, 174, 28, sw, 304, "right"), lw(202);
          const Jw = (uw - 232) / (Fw.m + Lw + pw),
            Vw = 208 + Fw.m * Jw,
            rw = Vw + Lw * Jw,
            Iw = (Pw, Uw, Fw, Dw) => {
              const uw = Hw(Pw);
              ww.fillStyle = uw ? aw : nw, ww.globalAlpha = uw ? .15 : Dw ? .035 : 0, ww.fillRect(24, Fw - Jw / 2 + 1, 976, Jw - 2), ww.globalAlpha = 1;
              const jw = uw ? aw : nw;
              Aw(ow.format(Uw), Rw, Fw, 34, jw, yw ? 80 : Cw, yw ? "center" : "right"), Aw(Ew ? String(Pw.name).slice(0, 64) : "Player", Ow, Fw, 34, jw, Tw);
              const pw = ow.format(Pw.value);
              Aw(ww.measureText(pw).width > 304 ? Pw.value.toExponential(6) : pw, 992, Fw, 34, jw, 304, "right")
            };
          if (Mw)
            for (const [Fw, Dw] of qw.entries()) Iw(Dw, iw[Fw], 208 + (Fw + .5) * Jw, Fw % 2 === 0);
          else {
            const ww = "error" === Qw.status,
              Pw = ww ? "Couldn't load leaderboard" : "ready" === Qw.status ? "No scores yet" : "Loading leaderboard\u2026",
              Uw = ww ? "Trying again shortly" : "ready" === Qw.status ? "Be the first on the board!" : "Fetching the top players",
              Fw = (208 + Vw) / 2;
            Aw(Pw, 512, Fw - 28, 40, ww ? Dw.z.redUiText : nw, 960, "center"), Aw(Uw, 512, Fw + 27, 30, sw, 960, "center")
          }
          const Xw = Vw + Lw * Jw / 2;
          if (null === Gw) lw(Xw);
          else {
            const Pw = null === Bw ? 0 : Bw.tied - 1,
              Uw = `YOUR RANK #${ow.format(Gw)}${null===Bw?"":` of ${ow.format(Bw.total)}`}`;
            ww.font = "bold 36px 'Jetbrains Mono', monospace";
            const Fw = Math.max(20, Math.min(36, Math.floor(34560 / ww.measureText(Uw).width)));
            Aw(Uw, 512, Xw - (Pw > 0 ? 15 : 0), Fw, aw, 960, "center"), Pw > 0 && Aw(`Tied with ${ow.format(Pw)} other${1===Pw?"":"s"}`, 512, Xw + 24, 24, sw, 960, "center")
          }
          if (null === hw) return;
          const Nw = rw + pw * Jw / 2;
          if (fw) Aw(`You're in the top ${Fw.m}!`, 512, Nw, 40, aw, 960, "center");
          else if (0 === mw.length) Aw("You're not on this board yet", 512, Nw, 34, sw, 960, "center");
          else
            for (const [Fw, Dw] of mw.entries()) Iw(Dw, kw[Fw], rw + (Fw + .5) * Jw, Fw % 2 === 0)
        }(ww, Kw, tw, jw.layoutHeight)
    }

    function Zw(ww, Pw) {
      return Array.isArray(ww) ? ww.slice(0, Pw).filter((ww => ww && Number.isFinite(ww.rank) && Number.isFinite(ww.value))) : []
    }

    function gw(ww, Pw) {
      const Uw = [];
      let Fw = !1;
      return ww.forEach(((Dw, uw) => {
        if (null !== Pw && Dw.value === Pw.value) return void Uw.push(Pw.rank);
        const jw = uw > 0 && Dw.value === ww[uw - 1].value;
        jw || (Fw = 0 === uw && 1 !== Dw.rank), Uw.push(jw && !Fw ? Uw[uw - 1] : Dw.rank)
      })), Uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);