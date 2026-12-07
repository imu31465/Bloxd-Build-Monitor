export const id = 103;
export const ids = [103];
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
  39289: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39293: (xx, px, gx) => {
    gx.d(px, {
      e: () => Gx,
      f: () => Xx,
      j: () => Jx
    });
    var Zx = gx(39382),
      Px = gx(6710),
      Ux = gx(4468),
      bx = gx(39295),
      Fx = gx(39298),
      fx = gx(39307);

    function zx(xx, px, gx) {
      const Zx = "object" === typeof xx && null !== xx ? xx : {},
        Px = function(xx, px, gx) {
          if (!Array.isArray(xx) || 0 === xx.length) return [];
          const Zx = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Ux of (0, fx.g)(xx, fx.e.DEFAULT_FONT_SIZE, gx)) {
            if ("text" !== Ux.kind) {
              Zx[Zx.length - 1].items.push({
                content: Ux,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Ux.text.length) continue;
            const xx = Zx[Zx.length - 1].items.reduce(((xx, px) => xx + ("text" === px.content.kind ? (0, Fx.e)(px.content.text) : px.chars)), 0);
            (0, Fx.f)(Ux.text, xx).forEach(((xx, px) => {
              px > 0 && Zx.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), xx.length > 0 && Zx[Zx.length - 1].items.push({
                content: {
                  ...Ux,
                  text: xx
                },
                chars: xx.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Px = fx.e.VERTICAL_PADDING / 2;
          for (const Ux of Zx) {
            if (0 === Ux.items.length) continue;
            const {
              width: xx,
              height: Zx,
              sizes: bx
            } = (0, fx.f)(Ux.items.map((xx => xx.content)), px, gx);
            Ux.items.forEach(((xx, px) => {
              xx.size = bx[px]
            })), Ux.width = xx, Ux.height = Zx, Ux.y = Px, Px += Zx + fx.e.LINE_SPACING
          }
          return Zx
        }(Zx.content, px, gx);
      let Ux = 0,
        bx = fx.e.VERTICAL_PADDING,
        zx = 0;
      for (const Fx of Px) {
        Ux = Math.max(Ux, Fx.width + 2 * fx.e.HORIZONTAL_PADDING), bx += Fx.height + fx.e.LINE_SPACING;
        for (const xx of Fx.items) zx += xx.chars
      }
      const kx = "string" === typeof Zx.backgroundColor ? Zx.backgroundColor : "#22283b";
      return {
        width: Ux,
        height: bx,
        chars: zx,
        draw: (xx, px) => {
          const Zx = [];
          if (xx.fillStyle = kx, xx.fillRect(0, 0, Ux, bx), null === px)
            for (const Ux of Px) Ux.items.length > 0 && (0, fx.l)(Ux.items.map((xx => xx.content)), 0, Ux.y, Ux.height, xx, gx, Zx);
          else {
            let Ux = 0;
            for (const bx of Px)
              for (const Px of bx.items) {
                if (Ux >= px) break;
                const Fx = "text" === Px.content.kind ? {
                  ...Px.content,
                  text: Px.content.text.substring(0, px - Ux)
                } : Px.content;
                (0, fx.k)(Fx, Px.size.x, bx.y, bx.height, xx, gx, Zx, Px.size.width), Ux += Px.chars
              }
          }(0, fx.j)(Zx, xx)
        }
      }
    }
    var kx = gx(39322),
      sx = gx(39379);
    const ax = 256,
      wx = 1024,
      Nx = {
        width: 1,
        height: 7 / 8
      };
    var lx = gx(6714);
    const Ix = {
      leaderboard: ""
    };
    var cx = gx(39391),
      vx = gx(39289);
    const dx = 2048,
      Yx = 256,
      qx = 10,
      hx = 4,
      nx = 65536,
      ox = new TextDecoder;
    let Lx = cx.r,
      Tx = -1;
    const Cx = new Map,
      Hx = new Map;
    let Bx = 0;
    const ex = new TextEncoder;

    function Xx(xx, px) {
      const gx = ex.encode(JSON.stringify(px)),
        Zx = new Uint8Array(gx.length + 1);
      return Zx[0] = xx, Zx.set(gx, 1), Zx
    }
    const yx = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Gb: null,
        hideNameSeed: null
      },
      Dx = [Xx(vx.d.Nametag, yx), Xx(vx.d.Nametag, {
        ...yx,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Xx(vx.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Zx.b.map(((xx, px) => Xx(vx.d.Board, {
        shared: {
          text: "Ag",
          textSize: px
        },
        w: 0,
        h: 0
      })))];

    function Jx(xx) {
      cx.l.load().then((() => {
        if (xx()) return;
        const px = (0, bx.h)(1, 1, {
          willReadFrequently: !0
        });
        var gx;
        px && (gx = px.canvas, Dx.map((xx => Gx(xx, gx))))
      }))
    }
    let Qx = cx.u;

    function Kx() {
      Cx.clear(), Hx.clear()
    }

    function Wx(xx, px) {
      const gx = xx.get(px);
      return void 0 !== gx && (xx.delete(px), xx.set(px, gx)), gx
    }

    function tx(xx, px, gx) {
      xx.set(px, gx), xx.size > Yx && xx.delete(xx.keys().next().value)
    }

    function Ox(xx, px, gx) {
      if (xx === vx.d.Nametag) {
        let xx = Wx(Cx, px);
        return void 0 === xx && (xx = (0, kx.c)(JSON.parse(px), gx, Lx), tx(Cx, px, xx)), xx
      }
      if (xx === vx.d.MultilineText) {
        var Px;
        const xx = JSON.parse(px),
          Zx = JSON.stringify(null !== (Px = xx.box) && void 0 !== Px ? Px : null),
          Ux = "number" === typeof xx.shown ? xx.shown : null;
        let bx = Wx(Hx, Zx);
        void 0 === bx && (bx = zx(xx.box, gx, Lx), tx(Hx, Zx, bx));
        const Fx = null === Ux ? null : Math.min(Math.max(0, Math.floor(Ux)), bx.chars),
          fx = bx;
        return {
          width: fx.width,
          height: fx.height,
          draw: xx => {
            fx.draw(xx, Fx)
          }
        }
      }
      if (xx === vx.d.Board) return function(xx, px) {
        var gx;
        if (!px.canSeePlayerWrittenText) return null;
        const {
          shared: Px,
          w: Ux = 0,
          h: bx = 0
        } = xx, Fx = !Ux;
        let fx;
        if (Fx) {
          var zx, kx;
          fx = null !== (zx = null === Px || void 0 === Px || null === (kx = Px.text) || void 0 === kx ? void 0 : kx.toString()) && void 0 !== zx ? zx : ""
        } else {
          if ("string" !== typeof(null === Px || void 0 === Px ? void 0 : Px.text)) return null;
          fx = Px.text
        }
        if ("" === fx.trim()) return null;
        const lx = null !== (gx = null === Px || void 0 === Px ? void 0 : Px.textSize) && void 0 !== gx ? gx : 0,
          Ix = Zx.b[lx].ingameFontSize;
        let cx = Nx,
          vx = ax;
        Fx || (fx = (0, Zx.s)(fx, lx, Ux, bx), cx = (0, Zx.B)(Ux, bx), vx = Math.min(ax, wx / Math.max(cx.width, cx.height)));
        const dx = Math.round(vx * cx.width),
          Yx = Math.round(vx * cx.height),
          qx = vx / ax;
        return {
          width: dx,
          height: Yx,
          draw: xx => {
            sx.e.fontSize = Ix * qx, sx.e.fontWeight = "bold", sx.e.font = "'Jetbrains Mono', monospace", sx.e.drawText(xx, fx, 0, (-10 - 7 * lx) * qx, dx, Yx)
          }
        }
      }(JSON.parse(px), Lx);
      if (xx === vx.d.Leaderboard) return function(xx, px, gx) {
        var Zx;
        const Px = (0, lx.i)(xx.opts, Ix),
          Ux = (0, lx.e)(Px, gx),
          bx = {
            top: (0, lx.f)(Px, (0, lx.j)(xx.top)),
            around: null !== (Zx = xx.around) && void 0 !== Zx ? Zx : null,
            showPlayerText: px.canSeePlayerWrittenText,
            localPlayerDbId: px.localPlayerDbId
          };
        return {
          width: Ux.pixelWidth,
          height: Ux.pixelHeight,
          draw: xx => {
            const {
              a: px,
              d: gx
            } = xx.getTransform();
            (0, lx.b)(xx, Math.round(Ux.pixelWidth * px), Math.round(Ux.pixelHeight * gx), Ux, Px, bx)
          }
        }
      }(JSON.parse(px), Lx, dx);
      throw new Error(`unknown text plane kind ${xx}`)
    }

    function Vx(xx, px) {
      Bx < qx && (Bx++, console.warn(`[bloxd-wasm-client] ${xx}`, px))
    }
    const Mx = 2 ** Math.floor(Math.log2(dx));

    function Gx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (xx.length < 2) return [0, 0];
        const fx = (0, bx.e)(px);
        if (!fx) return [0, 0];
        const zx = Qx();
        zx !== Tx && (Tx = zx, Kx());
        const [kx] = xx, sx = ox.decode(xx.subarray(1));
        kx !== vx.d.Board && kx !== vx.d.Leaderboard || (Lx.boardDrawn(sx, kx === vx.d.Leaderboard), Lx.canSeePlayerWrittenText && Lx.glyphsShown(sx));
        const ax = kx === vx.d.Leaderboard && (0, Ux.k)("boards") ? performance.now() : null;
        let wx;
        fx.save();
        try {
          wx = Ox(kx, sx, fx)
        } finally {
          fx.restore()
        }
        if (null === wx || !(wx.width > 0 && wx.height > 0)) return [0, 0];
        const Nx = Math.min(1, dx / wx.width, dx / wx.height),
          lx = xx => Zx ? function(xx) {
            const px = 2 ** Math.ceil(Math.log2(xx));
            return Math.min(Mx, px - xx > xx - px / 2 ? px / 2 : px)
          }(xx) : Math.min(dx, Math.ceil(xx * Nx)),
          [Ix, cx] = [lx(wx.width), lx(wx.height)];
        ! function(xx, px, gx, Zx, Px) {
          const Ux = Math.max(xx.width, gx),
            bx = Math.max(xx.height, Zx),
            Fx = Px || Ux * bx > Math.max(hx * gx * Zx, nx),
            [fx, zx] = Fx ? [gx, Zx] : [Ux, bx];
          fx === xx.width && zx === xx.height ? px.clearRect(0, 0, fx, zx) : (xx.width = fx, xx.height = zx)
        }(px, fx, Ix, cx, gx), fx.save();
        try {
          const [xx, px] = Zx ? [Ix / wx.width, cx / wx.height] : [Nx, Nx];
          1 === xx && 1 === px || fx.scale(xx, px), wx.draw(fx)
        } finally {
          fx.restore()
        }
        if (null !== ax) try {
          (0, Px.i)(sx, Ix, cx, performance.now() - ax)
        } catch (Fx) {
          Vx("could not count a leaderboard raster", Fx)
        }
        return [Ix, cx]
      } catch (Fx) {
        Vx("could not raster a text plane", Fx);
        try {
          px.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);