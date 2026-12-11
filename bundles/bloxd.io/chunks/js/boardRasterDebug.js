export const id = 9;
export const ids = [9];
export const modules = {
  7055: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      f: () => fx,
      g: () => hx,
      h: () => Bx,
      l: () => Px,
      m: () => Zx
    });
    var Kx = Hx(1646),
      rx = Hx(7062);
    const vx = "skyblock_hub";

    function Bx() {
      var xx;
      const Ex = (0, Kx.c)();
      return Ex.gameNameWithVariation !== vx || null === Ex.websocketUrl ? null : `${Ex.websocketUrl} ${null!==(xx=Ex.lobbyName)&&void 0!==xx?xx:""}`
    }
    const ox = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      fx = "other",
      cx = new Map;
    let Tx = null,
      px = new Map;

    function hx() {
      cx.clear(), Tx = null
    }

    function Px(xx, Ex, Hx, Kx) {
      var vx, hx;
      const Px = Bx();
      if (null === Px) return;
      Px !== Tx && (cx.clear(), Tx = Px);
      const Zx = (0, rx.g)(xx, {}),
        jx = "string" === typeof Zx.opts ? Zx.opts : null,
        Yx = "string" === typeof Zx.top ? Zx.top : null,
        Sx = JSON.stringify(null !== (vx = Zx.around) && void 0 !== vx ? vx : null),
        dx = function(xx) {
          var Ex;
          const Hx = null === (Ex = (0, rx.g)(xx, null)) || void 0 === Ex ? void 0 : Ex.leaderboard;
          return "string" === typeof Hx ? Hx : ""
        }(jx),
        Gx = null !== (hx = ox.get(dx)) && void 0 !== hx ? hx : fx;
      let ux = px.get(Gx);
      void 0 === ux && (ux = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, px.set(Gx, ux)), ux.rasters++, ux.pixels += Ex * Hx, ux.ms += Kx;
      const ax = cx.get(dx);
      void 0 === ax ? ux.first++ : ax.text === xx ? ux.same++ : ax.top !== Yx ? ux.top++ : ax.around !== Sx ? ux.around++ : ux.opts++, cx.set(dx, {
        text: xx,
        top: Yx,
        around: Sx
      })
    }

    function Zx() {
      const xx = px;
      return px = new Map, xx
    }
  },
  7048: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startBoardRasterDebug: () => jx
    });
    var Kx = Hx(7055);
    const rx = 6e4,
      vx = 5,
      Bx = [...Kx.e.values(), Kx.f];
    var ox = Hx(2888);
    const fx = 1e3,
      cx = [];
    let Tx = 0,
      px = 0,
      hx = 0,
      Px = 0,
      Zx = !1;

    function jx() {
      (0, ox.s)() && (0, ox.A)((() => {
        Sx(), dx()
      })), Px = Date.now(), document.addEventListener("visibilitychange", (() => {
        Zx ||= document.hidden
      })), setInterval(Yx, fx)
    }

    function Yx() {
      const xx = Date.now(),
        Ex = Math.max(0, xx - Px);
      Px = xx;
      const Hx = Zx || document.hidden;
      if (Zx = document.hidden, null === (0, Kx.h)()) return Sx(), void(0, Kx.g)();
      px += Ex, Hx && (hx += Ex), px >= rx && Sx()
    }

    function Sx() {
      const xx = (0, Kx.m)();
      if (0 === xx.size && (0 === px || hx >= px)) return px = 0, void(hx = 0);
      const Ex = function(xx) {
        let {
          minute: Ex,
          hubMs: Hx,
          hiddenMs: Kx,
          counts: rx
        } = xx;
        const vx = [`boards v1 min=${Ex} hubS=${Math.round(Hx/1e3)} hidS=${Math.round(Kx/1e3)}`];
        for (const ox of Bx) {
          const xx = rx.get(ox);
          if (void 0 === xx || 0 === xx.rasters) continue;
          const Ex = (xx.pixels / 1e6).toFixed(1);
          vx.push(`${ox}=${xx.rasters}/${xx.first}/${xx.same}/${xx.top}/${xx.around}/${xx.opts}/${Ex}/${Math.round(xx.ms)}`)
        }
        return 1 === vx.length && vx.push("none"), vx.join(" ")
      }({
        minute: Tx,
        hubMs: px,
        hiddenMs: hx,
        counts: xx
      });
      Tx++, px = 0, hx = 0, (0, ox.s)() ? (cx.push(Ex), cx.length >= vx && dx()) : (0, ox.m)("boards", Ex)
    }

    function dx() {
      for (const xx of cx.splice(0))(0, ox.m)("boards", xx)
    }
  },
  7062: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      d: () => Zx,
      f: () => hx,
      g: () => Tx,
      h: () => px
    });
    var Kx = Hx(3722),
      rx = Hx(468);
    const vx = 1024,
      Bx = 1536,
      ox = 2 * Kx.l + 1,
      fx = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      cx = 1.5;

    function Tx(xx, Ex, Hx) {
      if ("string" !== typeof xx) return Ex;
      try {
        const Hx = JSON.parse(xx);
        return Hx && "object" === typeof Hx ? Hx : Ex
      } catch (Kx) {
        return void 0 !== Hx && console.error(`Couldn't parse ${Hx}`, Kx), Ex
      }
    }

    function px(xx) {
      return Tx(xx, null, "a leaderboard's rows")
    }

    function hx(xx, Ex) {
      var Hx, Kx;
      return null !== Ex && void 0 !== Ex ? Ex : {
        status: null !== (Hx = xx.status) && void 0 !== Hx ? Hx : "loading",
        entries: null !== (Kx = xx.entries) && void 0 !== Kx ? Kx : []
      }
    }

    function Px(xx, Ex) {
      return "number" === typeof xx && Number.isFinite(xx) && xx > 0 ? xx : Ex
    }

    function Zx(xx, Ex) {
      const Hx = Px(xx.size, 1);
      let Kx = Px(xx.width, Px(2.5 * Hx, 2.5)),
        rx = Px(xx.height, Px(3.75 * Hx, 3.75));
      Number.isFinite(vx * rx / Kx) && Number.isFinite(Bx * Kx / rx) || (Kx = 2.5, rx = 3.75);
      const ox = rx / Kx,
        fx = Math.max(1, Math.min(vx, Ex / ox));
      return {
        width: Kx,
        height: rx,
        layoutWidth: Math.max(vx, Bx / ox),
        layoutHeight: Math.max(Bx, vx * ox),
        pixelWidth: Math.round(fx),
        pixelHeight: Math.round(Math.max(1, Math.min(Ex, fx * ox)))
      }
    }

    function jx(xx, Ex, Hx, Bx, Tx, px) {
      xx.setTransform(1, 0, 0, 1, 0, 0), xx.fillStyle = rx.A.defaultNameTagBackground, xx.fillRect(0, 0, Ex, Hx), xx.scale(Ex / Bx.layoutWidth, Hx / Bx.layoutHeight), xx.translate((Bx.layoutWidth - vx) / 2, 0),
        function(xx, Ex, Hx, vx) {
          var Bx, Tx, px, hx;
          const {
            top: Px,
            around: Zx,
            showPlayerText: jx,
            localPlayerDbId: dx
          } = Hx, {
            whiteUiText: Gx,
            grayUiText: ux,
            yellowUiText: ax
          } = rx.A;
          xx.textBaseline = "middle";
          const Rx = function(Ex, Hx, Kx, rx, vx, Bx) {
              let ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              xx.font = `bold ${rx}px 'Jetbrains Mono', monospace`, xx.fillStyle = vx, xx.textAlign = ox;
              let fx = Ex.replace(/[\r\n\t]/g, " ");
              if (xx.measureText(fx).width > Bx) {
                for (; fx.length > 0 && xx.measureText(`${fx}\u2026`).width > Bx;) fx = fx.slice(0, -1);
                fx += "\u2026"
              }
              xx.fillText(fx, Hx, Kx)
            },
            tx = Ex => {
              xx.fillStyle = Gx, xx.globalAlpha = .15, xx.fillRect(24, Ex, 976, 2), xx.globalAlpha = 1
            },
            Ax = null === dx ? null : (0, rx.wc)(dx),
            bx = xx => null !== Ax && xx.playerHash === Ax,
            Qx = Yx(Px.entries, Kx.o),
            nx = "ready" === Px.status && Qx.length > 0,
            wx = null === Zx ? [] : Yx(Zx.entries, ox),
            Dx = Qx.some(bx),
            Fx = null === Zx ? null : function(xx) {
              const Ex = xx;
              if (!Ex || !Number.isFinite(Ex.rank) || !Number.isFinite(Ex.tied) || !Number.isFinite(Ex.total)) return null;
              return Ex
            }(Zx.standing),
            Xx = wx.find(bx),
            qx = Qx.find(bx),
            gx = null === Fx || void 0 === Xx ? null : {
              value: Xx.value,
              rank: Fx.rank
            },
            Vx = Sx(Qx, void 0 === qx || qx.value === (null === gx || void 0 === gx ? void 0 : gx.value) ? gx : null),
            Ix = Sx(wx, gx),
            lx = (xx, Ex) => {
              const Hx = xx.findIndex(bx);
              return Hx >= 0 ? Ex[Hx] : null
            },
            yx = null !== (Bx = null !== (Tx = null === Fx || void 0 === Fx ? void 0 : Fx.rank) && void 0 !== Tx ? Tx : lx(wx, Ix)) && void 0 !== Bx ? Bx : lx(Qx, Vx);
          xx.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ux = [...nx ? Vx : [], ...Dx ? [] : Ix],
            kx = Math.min(280, Math.max(0, ...Ux.map((Ex => xx.measureText(fx.format(Ex)).width)))),
            Mx = kx <= 80,
            Jx = Mx ? 80 : 32 + kx,
            ex = Mx ? 148 : Jx + 28,
            mx = 660 - ex;
          Rx(`TOP ${Kx.o}  /  ALL TIME`, 24, 52, 28, ux, 976), Rx(jx ? String(null !== (px = Ex.title) && void 0 !== px ? px : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Gx, 976), Rx("RANK", 32, 174, 28, ux, ex - 40), Rx("PLAYER", ex, 174, 28, ux, mx), Rx(jx ? String(null !== (hx = Ex.scoreLabel) && void 0 !== hx ? hx : "Score").slice(0, 24) : "Score", 992, 174, 28, ux, 304, "right"), tx(202);
          const Lx = (vx - 232) / (Kx.o + cx + ox),
            Ox = 208 + Kx.o * Lx,
            Wx = Ox + cx * Lx,
            ix = (Ex, Hx, Kx, rx) => {
              const vx = bx(Ex);
              xx.fillStyle = vx ? ax : Gx, xx.globalAlpha = vx ? .15 : rx ? .035 : 0, xx.fillRect(24, Kx - Lx / 2 + 1, 976, Lx - 2), xx.globalAlpha = 1;
              const Bx = vx ? ax : Gx;
              Rx(fx.format(Hx), Jx, Kx, 34, Bx, Mx ? 80 : kx, Mx ? "center" : "right"), Rx(jx ? String(Ex.name).slice(0, 64) : "Player", ex, Kx, 34, Bx, mx);
              const ox = fx.format(Ex.value);
              Rx(xx.measureText(ox).width > 304 ? Ex.value.toExponential(6) : ox, 992, Kx, 34, Bx, 304, "right")
            };
          if (nx)
            for (const [Kx, rx] of Qx.entries()) ix(rx, Vx[Kx], 208 + (Kx + .5) * Lx, Kx % 2 === 0);
          else {
            const xx = "error" === Px.status,
              Ex = xx ? "Couldn't load leaderboard" : "ready" === Px.status ? "No scores yet" : "Loading leaderboard\u2026",
              Hx = xx ? "Trying again shortly" : "ready" === Px.status ? "Be the first on the board!" : "Fetching the top players",
              Kx = (208 + Ox) / 2;
            Rx(Ex, 512, Kx - 28, 40, xx ? rx.A.redUiText : Gx, 960, "center"), Rx(Hx, 512, Kx + 27, 30, ux, 960, "center")
          }
          const zx = Ox + cx * Lx / 2;
          if (null === yx) tx(zx);
          else {
            const Ex = null === Fx ? 0 : Fx.tied - 1,
              Hx = `YOUR RANK #${fx.format(yx)}${null===Fx?"":` of ${fx.format(Fx.total)}`}`;
            xx.font = "bold 36px 'Jetbrains Mono', monospace";
            const Kx = Math.max(20, Math.min(36, Math.floor(34560 / xx.measureText(Hx).width)));
            Rx(Hx, 512, zx - (Ex > 0 ? 15 : 0), Kx, ax, 960, "center"), Ex > 0 && Rx(`Tied with ${fx.format(Ex)} other${1===Ex?"":"s"}`, 512, zx + 24, 24, ux, 960, "center")
          }
          if (null === Zx) return;
          const Nx = Wx + ox * Lx / 2;
          if (Dx) Rx(`You're in the top ${Kx.o}!`, 512, Nx, 40, ax, 960, "center");
          else if (0 === wx.length) Rx("You're not on this board yet", 512, Nx, 34, ux, 960, "center");
          else
            for (const [Kx, rx] of wx.entries()) ix(rx, Ix[Kx], Wx + (Kx + .5) * Lx, Kx % 2 === 0)
        }(xx, Tx, px, Bx.layoutHeight)
    }

    function Yx(xx, Ex) {
      return Array.isArray(xx) ? xx.slice(0, Ex).filter((xx => xx && Number.isFinite(xx.rank) && Number.isFinite(xx.value))) : []
    }

    function Sx(xx, Ex) {
      const Hx = [];
      let Kx = !1;
      return xx.forEach(((rx, vx) => {
        if (null !== Ex && rx.value === Ex.value) return void Hx.push(Ex.rank);
        const Bx = vx > 0 && rx.value === xx[vx - 1].value;
        Bx || (Kx = 0 === vx && 1 !== rx.rank), Hx.push(Bx && !Kx ? Hx[vx - 1] : rx.rank)
      })), Hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);