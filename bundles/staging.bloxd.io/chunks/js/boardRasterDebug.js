export const id = 9;
export const ids = [9];
export const modules = {
  6710: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      f: () => fx,
      g: () => ax,
      h: () => bx,
      i: () => wx,
      m: () => Nx
    });
    var Zx = gx(1626),
      Px = gx(6714);
    const Ux = "skyblock_hub";

    function bx() {
      var xx;
      const px = (0, Zx.c)();
      return px.gameNameWithVariation !== Ux || null === px.websocketUrl ? null : `${px.websocketUrl} ${null!==(xx=px.lobbyName)&&void 0!==xx?xx:""}`
    }
    const Fx = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      fx = "other",
      zx = new Map;
    let kx = null,
      sx = new Map;

    function ax() {
      zx.clear(), kx = null
    }

    function wx(xx, px, gx, Zx) {
      var Ux, ax;
      const wx = bx();
      if (null === wx) return;
      wx !== kx && (zx.clear(), kx = wx);
      const Nx = (0, Px.i)(xx, {}),
        lx = "string" === typeof Nx.opts ? Nx.opts : null,
        Ix = "string" === typeof Nx.top ? Nx.top : null,
        cx = JSON.stringify(null !== (Ux = Nx.around) && void 0 !== Ux ? Ux : null),
        vx = function(xx) {
          var px;
          const gx = null === (px = (0, Px.i)(xx, null)) || void 0 === px ? void 0 : px.leaderboard;
          return "string" === typeof gx ? gx : ""
        }(lx),
        dx = null !== (ax = Fx.get(vx)) && void 0 !== ax ? ax : fx;
      let Yx = sx.get(dx);
      void 0 === Yx && (Yx = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, sx.set(dx, Yx)), Yx.rasters++, Yx.pixels += px * gx, Yx.ms += Zx;
      const qx = zx.get(vx);
      void 0 === qx ? Yx.first++ : qx.text === xx ? Yx.same++ : qx.top !== Ix ? Yx.top++ : qx.around !== cx ? Yx.around++ : Yx.opts++, zx.set(vx, {
        text: xx,
        top: Ix,
        around: cx
      })
    }

    function Nx() {
      const xx = sx;
      return sx = new Map, xx
    }
  },
  6703: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startBoardRasterDebug: () => lx
    });
    var Zx = gx(6710);
    const Px = 6e4,
      Ux = 5,
      bx = [...Zx.d.values(), Zx.f];
    var Fx = gx(4468);
    const fx = 1e3,
      zx = [];
    let kx = 0,
      sx = 0,
      ax = 0,
      wx = 0,
      Nx = !1;

    function lx() {
      (0, Fx.l)() && (0, Fx.r)((() => {
        cx(), vx()
      })), wx = Date.now(), document.addEventListener("visibilitychange", (() => {
        Nx ||= document.hidden
      })), setInterval(Ix, fx)
    }

    function Ix() {
      const xx = Date.now(),
        px = Math.max(0, xx - wx);
      wx = xx;
      const gx = Nx || document.hidden;
      if (Nx = document.hidden, null === (0, Zx.h)()) return cx(), void(0, Zx.g)();
      sx += px, gx && (ax += px), sx >= Px && cx()
    }

    function cx() {
      const xx = (0, Zx.m)();
      if (0 === xx.size && (0 === sx || ax >= sx)) return sx = 0, void(ax = 0);
      const px = function(xx) {
        let {
          minute: px,
          hubMs: gx,
          hiddenMs: Zx,
          counts: Px
        } = xx;
        const Ux = [`boards v1 min=${px} hubS=${Math.round(gx/1e3)} hidS=${Math.round(Zx/1e3)}`];
        for (const Fx of bx) {
          const xx = Px.get(Fx);
          if (void 0 === xx || 0 === xx.rasters) continue;
          const px = (xx.pixels / 1e6).toFixed(1);
          Ux.push(`${Fx}=${xx.rasters}/${xx.first}/${xx.same}/${xx.top}/${xx.around}/${xx.opts}/${px}/${Math.round(xx.ms)}`)
        }
        return 1 === Ux.length && Ux.push("none"), Ux.join(" ")
      }({
        minute: kx,
        hubMs: sx,
        hiddenMs: ax,
        counts: xx
      });
      kx++, sx = 0, ax = 0, (0, Fx.l)() ? (zx.push(px), zx.length >= Ux && vx()) : (0, Fx.i)("boards", px)
    }

    function vx() {
      for (const xx of zx.splice(0))(0, Fx.i)("boards", xx)
    }
  },
  6714: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      e: () => Nx,
      f: () => ax,
      i: () => kx,
      j: () => sx
    });
    var Zx = gx(3595),
      Px = gx(488);
    const Ux = 1024,
      bx = 1536,
      Fx = 2 * Zx.m + 1,
      fx = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      zx = 1.5;

    function kx(xx, px, gx) {
      if ("string" !== typeof xx) return px;
      try {
        const gx = JSON.parse(xx);
        return gx && "object" === typeof gx ? gx : px
      } catch (Zx) {
        return void 0 !== gx && console.error(`Couldn't parse ${gx}`, Zx), px
      }
    }

    function sx(xx) {
      return kx(xx, null, "a leaderboard's rows")
    }

    function ax(xx, px) {
      var gx, Zx;
      return null !== px && void 0 !== px ? px : {
        status: null !== (gx = xx.status) && void 0 !== gx ? gx : "loading",
        entries: null !== (Zx = xx.entries) && void 0 !== Zx ? Zx : []
      }
    }

    function wx(xx, px) {
      return "number" === typeof xx && Number.isFinite(xx) && xx > 0 ? xx : px
    }

    function Nx(xx, px) {
      const gx = wx(xx.size, 1);
      let Zx = wx(xx.width, wx(2.5 * gx, 2.5)),
        Px = wx(xx.height, wx(3.75 * gx, 3.75));
      Number.isFinite(Ux * Px / Zx) && Number.isFinite(bx * Zx / Px) || (Zx = 2.5, Px = 3.75);
      const Fx = Px / Zx,
        fx = Math.max(1, Math.min(Ux, px / Fx));
      return {
        width: Zx,
        height: Px,
        layoutWidth: Math.max(Ux, bx / Fx),
        layoutHeight: Math.max(bx, Ux * Fx),
        pixelWidth: Math.round(fx),
        pixelHeight: Math.round(Math.max(1, Math.min(px, fx * Fx)))
      }
    }

    function lx(xx, px, gx, bx, kx, sx) {
      xx.setTransform(1, 0, 0, 1, 0, 0), xx.fillStyle = Px.I.defaultNameTagBackground, xx.fillRect(0, 0, px, gx), xx.scale(px / bx.layoutWidth, gx / bx.layoutHeight), xx.translate((bx.layoutWidth - Ux) / 2, 0),
        function(xx, px, gx, Ux) {
          var bx, kx, sx, ax;
          const {
            top: wx,
            around: Nx,
            showPlayerText: lx,
            localPlayerDbId: vx
          } = gx, {
            whiteUiText: dx,
            grayUiText: Yx,
            yellowUiText: qx
          } = Px.I;
          xx.textBaseline = "middle";
          const hx = function(px, gx, Zx, Px, Ux, bx) {
              let Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              xx.font = `bold ${Px}px 'Jetbrains Mono', monospace`, xx.fillStyle = Ux, xx.textAlign = Fx;
              let fx = px.replace(/[\r\n\t]/g, " ");
              if (xx.measureText(fx).width > bx) {
                for (; fx.length > 0 && xx.measureText(`${fx}\u2026`).width > bx;) fx = fx.slice(0, -1);
                fx += "\u2026"
              }
              xx.fillText(fx, gx, Zx)
            },
            nx = px => {
              xx.fillStyle = dx, xx.globalAlpha = .15, xx.fillRect(24, px, 976, 2), xx.globalAlpha = 1
            },
            ox = null === vx ? null : (0, Px.Dc)(vx),
            Lx = xx => null !== ox && xx.playerHash === ox,
            Tx = Ix(wx.entries, Zx.o),
            Cx = "ready" === wx.status && Tx.length > 0,
            Hx = null === Nx ? [] : Ix(Nx.entries, Fx),
            Bx = Tx.some(Lx),
            ex = null === Nx ? null : function(xx) {
              const px = xx;
              if (!px || !Number.isFinite(px.rank) || !Number.isFinite(px.tied) || !Number.isFinite(px.total)) return null;
              return px
            }(Nx.standing),
            Xx = Hx.find(Lx),
            yx = Tx.find(Lx),
            Dx = null === ex || void 0 === Xx ? null : {
              value: Xx.value,
              rank: ex.rank
            },
            Jx = cx(Tx, void 0 === yx || yx.value === (null === Dx || void 0 === Dx ? void 0 : Dx.value) ? Dx : null),
            Qx = cx(Hx, Dx),
            Kx = (xx, px) => {
              const gx = xx.findIndex(Lx);
              return gx >= 0 ? px[gx] : null
            },
            Wx = null !== (bx = null !== (kx = null === ex || void 0 === ex ? void 0 : ex.rank) && void 0 !== kx ? kx : Kx(Hx, Qx)) && void 0 !== bx ? bx : Kx(Tx, Jx);
          xx.font = "bold 34px 'Jetbrains Mono', monospace";
          const tx = [...Cx ? Jx : [], ...Bx ? [] : Qx],
            Ox = Math.min(280, Math.max(0, ...tx.map((px => xx.measureText(fx.format(px)).width)))),
            Vx = Ox <= 80,
            Mx = Vx ? 80 : 32 + Ox,
            Gx = Vx ? 148 : Mx + 28,
            Sx = 660 - Gx;
          hx(`TOP ${Zx.o}  /  ALL TIME`, 24, 52, 28, Yx, 976), hx(lx ? String(null !== (sx = px.title) && void 0 !== sx ? sx : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, dx, 976), hx("RANK", 32, 174, 28, Yx, Gx - 40), hx("PLAYER", Gx, 174, 28, Yx, Sx), hx(lx ? String(null !== (ax = px.scoreLabel) && void 0 !== ax ? ax : "Score").slice(0, 24) : "Score", 992, 174, 28, Yx, 304, "right"), nx(202);
          const ux = (Ux - 232) / (Zx.o + zx + Fx),
            ix = 208 + Zx.o * ux,
            rx = ix + zx * ux,
            mx = (px, gx, Zx, Px) => {
              const Ux = Lx(px);
              xx.fillStyle = Ux ? qx : dx, xx.globalAlpha = Ux ? .15 : Px ? .035 : 0, xx.fillRect(24, Zx - ux / 2 + 1, 976, ux - 2), xx.globalAlpha = 1;
              const bx = Ux ? qx : dx;
              hx(fx.format(gx), Mx, Zx, 34, bx, Vx ? 80 : Ox, Vx ? "center" : "right"), hx(lx ? String(px.name).slice(0, 64) : "Player", Gx, Zx, 34, bx, Sx);
              const Fx = fx.format(px.value);
              hx(xx.measureText(Fx).width > 304 ? px.value.toExponential(6) : Fx, 992, Zx, 34, bx, 304, "right")
            };
          if (Cx)
            for (const [Zx, Px] of Tx.entries()) mx(Px, Jx[Zx], 208 + (Zx + .5) * ux, Zx % 2 === 0);
          else {
            const xx = "error" === wx.status,
              px = xx ? "Couldn't load leaderboard" : "ready" === wx.status ? "No scores yet" : "Loading leaderboard\u2026",
              gx = xx ? "Trying again shortly" : "ready" === wx.status ? "Be the first on the board!" : "Fetching the top players",
              Zx = (208 + ix) / 2;
            hx(px, 512, Zx - 28, 40, xx ? Px.I.redUiText : dx, 960, "center"), hx(gx, 512, Zx + 27, 30, Yx, 960, "center")
          }
          const Ex = ix + zx * ux / 2;
          if (null === Wx) nx(Ex);
          else {
            const px = null === ex ? 0 : ex.tied - 1,
              gx = `YOUR RANK #${fx.format(Wx)}${null===ex?"":` of ${fx.format(ex.total)}`}`;
            xx.font = "bold 36px 'Jetbrains Mono', monospace";
            const Zx = Math.max(20, Math.min(36, Math.floor(34560 / xx.measureText(gx).width)));
            hx(gx, 512, Ex - (px > 0 ? 15 : 0), Zx, qx, 960, "center"), px > 0 && hx(`Tied with ${fx.format(px)} other${1===px?"":"s"}`, 512, Ex + 24, 24, Yx, 960, "center")
          }
          if (null === Nx) return;
          const jx = rx + Fx * ux / 2;
          if (Bx) hx(`You're in the top ${Zx.o}!`, 512, jx, 40, qx, 960, "center");
          else if (0 === Hx.length) hx("You're not on this board yet", 512, jx, 34, Yx, 960, "center");
          else
            for (const [Zx, Px] of Hx.entries()) mx(Px, Qx[Zx], rx + (Zx + .5) * ux, Zx % 2 === 0)
        }(xx, kx, sx, bx.layoutHeight)
    }

    function Ix(xx, px) {
      return Array.isArray(xx) ? xx.slice(0, px).filter((xx => xx && Number.isFinite(xx.rank) && Number.isFinite(xx.value))) : []
    }

    function cx(xx, px) {
      const gx = [];
      let Zx = !1;
      return xx.forEach(((Px, Ux) => {
        if (null !== px && Px.value === px.value) return void gx.push(px.rank);
        const bx = Ux > 0 && Px.value === xx[Ux - 1].value;
        bx || (Zx = 0 === Ux && 1 !== Px.rank), gx.push(bx && !Zx ? gx[Ux - 1] : Px.rank)
      })), gx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);