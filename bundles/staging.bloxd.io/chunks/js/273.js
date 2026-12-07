export const id = 273;
export const ids = [273];
export const modules = {
  39427: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      d: () => bx
    });
    var Zx = gx(5333);
    let Px = null,
      Ux = null;

    function bx() {
      return Ux ??= gx.e(270).then((() => gx(39241))).then((xx => {
        let {
          ITEM_SPRITES: px,
          ITEM_SPRITES_WITHOUT_FILE: gx,
          ITEM_FILES_WITHOUT_SPRITE: Ux
        } = xx;
        Px = function(xx, px, gx) {
          const Px = new Set,
            Ux = (0, Zx.x)(px);
          let bx = 0;
          for (const [Zx, Fx] of xx.entries()) Zx === Ux[bx] ? bx++ : Px.add(Fx);
          if ("" !== gx)
            for (const Fx of gx.split(Zx.t)) Px.add(Fx);
          return Px
        }(px.split(Zx.t), gx, Ux)
      }), (xx => {
        throw Ux = null, xx
      })), Ux
    }

    function Fx(xx) {
      var px, gx;
      return null !== (px = null === (gx = Px) || void 0 === gx ? void 0 : gx.has(xx)) && void 0 !== px && px
    }
  },
  39295: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, px).getContext("2d", gx);
      const Zx = document.createElement("canvas");
      return Zx.width = xx, Zx.height = px, Zx.getContext("2d", gx)
    }

    function Px(xx, px) {
      return xx.getContext("2d", px)
    }
    gx.d(px, {
      e: () => Px,
      h: () => Zx
    })
  },
  39327: (xx, px, gx) => {
    gx.d(px, {
      d: () => hx,
      f: () => Cx,
      g: () => Hx,
      j: () => Bx
    });
    var Zx = gx(39331),
      Px = gx(8995),
      Ux = gx(9101),
      bx = gx(39340),
      Fx = gx(39345),
      fx = gx(39348),
      zx = gx(9414),
      kx = gx(9537),
      sx = gx(39350),
      ax = gx(9762),
      wx = gx(8860),
      Nx = gx(10001),
      lx = gx(39356),
      Ix = gx(39358),
      cx = gx(10038),
      vx = gx(39362),
      dx = gx(39371),
      Yx = gx(488);
    const qx = {
        redTeam: Ux.h,
        blueTeam: Ix.f,
        greenTeam: dx.i,
        yellowTeam: cx.g,
        cyanTeam: fx.f,
        whiteTeam: wx.faPlus,
        pinkTeam: kx.g,
        grayTeam: sx.g,
        blackTeam: lx.d,
        orangeTeam: vx.g,
        lilacTeam: bx.c,
        purpleTeam: ax.c,
        magentaTeam: Fx.g,
        brownTeam: Zx.c,
        limeTeam: Px.faBolt,
        lightGrayTeam: zx.f,
        lightBlueTeam: Nx.c
      },
      hx = Object.fromEntries(Object.values(qx).map((xx => [nx(xx), xx])));

    function nx(xx) {
      return `team-${xx.iconName}`
    }
    const ox = new Map;
    for (const [ex, Xx] of Object.entries(qx)) {
      const xx = nx(Xx),
        px = Yx.I[ex];
      px && ox.set(px.toLowerCase(), {
        icon: xx,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Lx = !1;
    const Tx = new Set;

    function Cx(xx) {
      if (xx !== Lx) {
        Lx = xx;
        for (const xx of Tx) xx()
      }
    }

    function Hx(xx) {
      var px;
      return "string" === typeof xx && Lx && null !== (px = ox.get(xx.toLowerCase())) && void 0 !== px ? px : null
    }

    function Bx(xx) {
      return Tx.add(xx), () => {
        Tx.delete(xx)
      }
    }
  },
  39316: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => bx
    });
    var Zx = gx(10139);

    function Px(xx) {
      const [px, gx, , , Zx] = xx.icon;
      return {
        width: px,
        height: gx,
        path: "string" === typeof Zx ? Zx : Zx.join(" ")
      }
    }
    const Ux = new Map([
      ["trophy", Px(Zx.i)]
    ]);

    function bx(xx) {
      var px;
      return null !== (px = Ux.get(xx)) && void 0 !== px ? px : null
    }
  },
  39396: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      f: () => fx,
      h: () => Fx,
      k: () => zx
    });
    var Zx = gx(2414);
    let Px = null,
      Ux = 0;
    const bx = new Set;

    function Fx() {
      return Px
    }

    function fx() {
      return Ux
    }

    function zx(xx) {
      Px = xx, Ux++, (0, Zx.b)();
      for (const px of bx) px()
    }

    function kx(xx) {
      bx.add(xx)
    }
  },
  39418: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => Fx
    });
    var Zx = gx(39427);
    let Px = null,
      Ux = null;

    function bx() {
      return Px ??= gx.e(82).then((() => gx(45283))).catch((xx => {
        throw Px = null, xx
      })), Px
    }

    function Fx() {
      return Ux ??= Promise.all([bx(), (0, Zx.d)()]).then((xx => {
        let [px] = xx;
        return px
      }), (xx => {
        throw Ux = null, xx
      })), Ux
    }
  },
  39322: (xx, px, gx) => {
    gx.d(px, {
      c: () => qx
    });
    var Zx = gx(6042),
      Px = gx(1498),
      Ux = gx(734),
      bx = gx(2485),
      Fx = gx(39327),
      fx = gx(39307);
    const zx = 10,
      kx = 3,
      sx = 3,
      ax = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      wx = 64,
      Nx = 69;

    function lx(xx) {
      return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
    }
    const Ix = new Set(Zx.d);

    function cx(xx, px) {
      return "string" === typeof xx ? (0, fx.n)(xx, px) : px
    }

    function vx(xx) {
      return cx(xx.width, kx)
    }

    function dx(xx, px) {
      var gx;
      const Zx = null !== (gx = xx.applyTo) && void 0 !== gx ? gx : "both";
      return "both" === Zx || Zx === px
    }

    function Yx(xx) {
      const px = vx(xx);
      return "glow" === xx.style ? px * sx : Math.ceil(px / 2) + 1
    }

    function qx(xx, px, gx) {
      var Zx, kx;
      const qx = null !== (Zx = lx(xx.info)) && void 0 !== Zx ? Zx : {},
        hx = "string" === typeof xx.name ? xx.name : "",
        nx = qx.subtitle;
      if (Array.isArray(qx.content) && 0 === qx.content.length && !(Array.isArray(nx) && nx.length > 0)) return null;
      const ox = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
        Lx = "" === hx || !0 === xx.mesh ? hx : (0, Px.b)(hx, !gx.canSeeRealPlayerNames, ox);
      if (!Lx && !qx.content) return null;
      const Tx = "string" === typeof xx.colour ? xx.colour : "default",
        Cx = Object.hasOwn(Ux.w, Tx) ? Ux.w[Tx] : void 0,
        Hx = qx.content ? (0, fx.g)(qx.content, fx.e.DEFAULT_FONT_SIZE, gx, Cx) : [{
          kind: "text",
          text: Lx,
          size: fx.e.DEFAULT_FONT_SIZE,
          colour: Cx
        }],
        Bx = [],
        ex = "boolean" === typeof xx.player ? xx.player : Array.isArray(xx.ranks),
        Xx = ex ? (0, Fx.g)(qx.backgroundColor) : null;
      Xx && Bx.push({
        kind: "rank",
        rank: Xx
      });
      for (const Px of Array.isArray(xx.ranks) ? xx.ranks : []) {
        const xx = (0, fx.q)(Px);
        null !== xx && void 0 !== xx && xx.nameTag && xx.visible && Bx.push({
          kind: "rank",
          rank: xx
        })
      }
      Bx.push(...Hx);
      const yx = ex && "" !== hx ? gx.socialBadge(hx) : null;
      null !== yx && Bx.push({
        kind: "rank",
        rank: bx.j[yx]
      }), "number" === typeof xx.Gb && Bx.push({
        kind: "text",
        text: ` ${xx.Gb}m`,
        size: fx.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Dx = nx ? (0, fx.g)(nx, fx.e.DEFAULT_SUBTITLE_FONT_SIZE, gx) : null,
        Jx = "string" === typeof qx.backgroundColor ? qx.backgroundColor : "#22283b",
        Qx = "string" === typeof qx.subtitleBackgroundColor ? qx.subtitleBackgroundColor : "#1a1e2d",
        Kx = lx(qx.healthbar),
        Wx = lx(qx.border),
        tx = Array.isArray(xx.effects) ? xx.effects.filter((xx => "string" === typeof xx && Ix.has(xx))) : [],
        Ox = "number" === typeof xx.health ? Math.max(0, Math.min(1, xx.health)) : null,
        Vx = (0, fx.f)(Bx, px, gx),
        Mx = (0, fx.f)(null !== Dx && void 0 !== Dx ? Dx : [], px, gx),
        Gx = {
          width: fx.e.EFFECT_ICON_SIZE * tx.length,
          height: tx.length > 0 ? fx.e.EFFECT_ICON_SIZE : 0
        },
        Sx = Wx && dx(Wx, "nametag") ? Yx(Wx) : 0,
        ux = cx(null === Kx || void 0 === Kx ? void 0 : Kx.height, zx),
        ix = Wx && dx(Wx, "healthbar") ? Yx(Wx) : 0,
        rx = "never" === (null !== (kx = null === Kx || void 0 === Kx ? void 0 : Kx.display) && void 0 !== kx ? kx : "onDamage") ? 0 : ux + ix,
        mx = Math.max(Gx.height, Sx),
        Ex = Math.max(fx.e.VERTICAL_PADDING, rx, Sx);
      let jx = Math.max(Vx.width, Mx.width, Gx.width);
      if (Wx) {
        const xx = Yx(Wx) + fx.e.HORIZONTAL_PADDING / 2;
        jx = Math.max(jx, Math.max(Vx.width, Mx.width) + fx.e.HORIZONTAL_PADDING + 2 * xx)
      }
      const Rx = Vx.height + Mx.height + mx + Ex,
        Ax = Vx.width + fx.e.HORIZONTAL_PADDING,
        xp = Mx.width + fx.e.HORIZONTAL_PADDING,
        pp = Math.max(Ax, xp),
        gp = (jx - pp) / 2,
        Zp = Math.max(Gx.height, Sx);
      return {
        width: jx,
        height: Rx,
        draw: xx => {
          const px = [];
          if (xx.fillStyle = Jx, xx.fillRect(gp, Zp, pp, Vx.height), (0, fx.l)(Bx, (jx - Ax) / 2 + fx.e.HORIZONTAL_PADDING / 2, Zp, Vx.height, xx, gx, px), Dx) {
            const Zx = Zp + Vx.height;
            xx.fillStyle = Qx, xx.fillRect(gp, Zx, pp, Mx.height), (0, fx.l)(Dx, (jx - xp) / 2 + fx.e.HORIZONTAL_PADDING / 2, Zx, Mx.height, xx, gx, px)
          }
          let Zx = null;
          if (null !== Ox) {
            const px = Rx - ux - ix;
            null !== Kx && void 0 !== Kx && Kx.backgroundColour && (xx.fillStyle = Kx.backgroundColour, xx.fillRect(gp, px, pp, ux)), xx.fillStyle = function(xx, px) {
              const gx = null === xx || void 0 === xx ? void 0 : xx.foregroundColour;
              if ("string" === typeof gx) return gx;
              const Zx = [...Array.isArray(gx) && gx.length > 0 ? gx : ax].sort(((xx, px) => xx.healthFraction - px.healthFraction)),
                Px = Zx.find((xx => px <= xx.healthFraction));
              return (null !== Px && void 0 !== Px ? Px : Zx[Zx.length - 1]).colour
            }(Kx, Ox), xx.fillRect(gp, px, Math.round(pp * Ox), ux), Zx = {
              x: gp,
              y: px,
              width: pp,
              height: ux
            }
          }
          if (Wx) {
            const px = [];
            dx(Wx, "nametag") && px.push({
              x: gp,
              y: Zp,
              width: pp,
              height: Vx.height + (Dx ? Mx.height : 0)
            }), Zx && dx(Wx, "healthbar") && px.push(Zx), px.length > 0 && function(xx, px, gx) {
              const Zx = vx(px),
                Px = Zx / 2,
                Ux = xx => xx.width > 0 && xx.height > 0,
                bx = gx.map((xx => ({
                  x: xx.x + Px,
                  y: xx.y + Px,
                  width: xx.width - Zx,
                  height: xx.height - Zx
                }))).filter(Ux);
              if (0 === bx.length) return;
              const Fx = px => {
                const gx = px.filter(Ux);
                if (0 !== gx.length) {
                  xx.beginPath();
                  for (const px of gx) xx.rect(px.x, px.y, px.width, px.height);
                  xx.stroke()
                }
              };
              if (xx.save(), xx.strokeStyle = px.colour, xx.lineWidth = Zx, xx.lineJoin = "round", "glow" === px.style) xx.shadowColor = px.colour, xx.shadowBlur = Zx * sx, Fx(bx), Fx(bx);
              else if ("double" === px.style) {
                Fx(bx);
                const xx = Zx + 2;
                Fx(bx.map((px => ({
                  x: px.x + xx,
                  y: px.y + xx,
                  width: px.width - 2 * xx,
                  height: px.height - 2 * xx
                }))))
              } else Fx(bx);
              xx.restore()
            }(xx, Wx, px)
          }(0, fx.j)(px, xx);
          for (let Px = 0; Px < tx.length; Px++) {
            const px = gx.effectImage(tx[Px]);
            px && (xx.imageSmoothingEnabled = !1, xx.drawImage(px, 5 + Nx * Px, 5, wx, wx))
          }
        }
      }
    }
  },
  39307: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      f: () => Yx,
      g: () => lx,
      j: () => nx,
      k: () => hx,
      l: () => qx,
      n: () => sx,
      q: () => wx
    });
    var Zx = gx(734),
      Px = gx(475),
      Ux = gx(2578),
      bx = gx(39316);
    const Fx = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      fx = 41;

    function zx(xx) {
      return `bolder ${xx}px 'Jetbrains Mono'`
    }

    function kx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function sx(xx, px) {
      const gx = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
      return Number.isFinite(gx) && gx > 0 ? gx : px
    }

    function ax(xx) {
      return kx(xx) ? xx : void 0
    }

    function wx(xx) {
      const px = "number" === typeof xx ? Zx.z[xx] : xx;
      return "string" === typeof px && Object.hasOwn(Zx.k, px) ? Zx.k[px] : void 0
    }

    function Nx(xx, px) {
      return "string" === typeof xx ? xx : kx(xx) ? "string" === typeof xx.translationKey ? px.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? px.shownPlayerName(xx.entityName) : "" : void 0 === xx || null === xx ? "" : String(xx)
    }

    function lx(xx, px, gx, Zx) {
      if (!Array.isArray(xx)) return [];
      const Ux = [];
      for (const zx of xx) {
        var bx, fx;
        if (kx(zx) && "chatTag" in zx) {
          Ux.push({
            kind: "rank",
            rank: zx
          });
          continue
        }
        if (kx(zx) && "icon" in zx && !("mainRGB" in zx)) {
          const xx = ax(zx.style);
          Ux.push({
            kind: "icon",
            icon: String(zx.icon),
            size: sx(null === xx || void 0 === xx ? void 0 : xx.fontSize, Fx.DEFAULT_FONT_SIZE),
            colour: (0, Px.Ub)(xx)
          });
          continue
        }
        if (kx(zx) && (0, Px.tb)(zx)) {
          Ux.push({
            kind: "text",
            text: "",
            size: px,
            colour: Zx
          });
          continue
        }
        let xx, wx;
        kx(zx) && (0, Px.rb)(zx) ? (xx = gx.keyBindingText(String(zx.action)), wx = ax(zx.style)) : kx(zx) && "str" in zx ? (xx = zx.str, wx = ax(zx.style)) : xx = zx;
        const lx = sx(null === (bx = wx) || void 0 === bx ? void 0 : bx.fontSize, px),
          Ix = null !== (fx = (0, Px.Ub)(wx)) && void 0 !== fx ? fx : Zx;
        if (kx(xx) && "string" === typeof xx.translationKey) {
          const px = gx.translate(xx.translationKey, xx.params);
          if (px.some((xx => "string" !== typeof xx))) {
            for (const xx of px) Ux.push("string" === typeof xx ? {
              kind: "text",
              text: xx,
              size: lx,
              colour: Ix
            } : {
              kind: "icon",
              icon: xx.icon,
              size: lx
            });
            continue
          }
        }
        Ux.push({
          kind: "text",
          text: Nx(xx, gx),
          size: lx,
          colour: Ix
        })
      }
      return Ux
    }

    function Ix(xx) {
      return void 0 !== xx && "rank" !== xx.kind
    }

    function cx(xx, px) {
      const gx = Ix(xx),
        Zx = Ix(px);
      return void 0 === xx && !Zx || !gx && void 0 === px ? 0 : gx !== Zx ? .5 * Fx.HORIZONTAL_PADDING : 0
    }

    function vx(xx) {
      return "rank" === xx.kind ? Fx.DEFAULT_FONT_SIZE : xx.size
    }

    function dx(xx, px, gx) {
      return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? xx.rank.icon === Zx.q ? Ux.e + Fx.HORIZONTAL_PADDING : function(xx, px) {
        const gx = px.rankIcon(xx.rank.icon);
        return gx ? fx * (gx.width / gx.height) : fx
      }(xx, gx) + Fx.HORIZONTAL_PADDING : (gx.glyphsShown(xx.text), px.font = zx(xx.size), px.measureText(xx.text).width)
    }

    function Yx(xx, px, gx) {
      if (0 === xx.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Zx = 0;
      for (const bx of xx) Zx = Math.max(Zx, vx(bx));
      const Px = [];
      let Ux = cx(void 0, xx[0]);
      for (let bx = 0; bx < xx.length; bx++) {
        const Zx = Ux;
        Ux += dx(xx[bx], px, gx), Ux += cx(xx[bx], xx[bx + 1]), Px.push({
          x: Zx,
          width: Ux - Zx
        })
      }
      return {
        width: Ux,
        height: Zx + Fx.VERTICAL_PADDING,
        sizes: Px
      }
    }

    function qx(xx, px, gx, Zx, Px, Ux, bx) {
      px += cx(void 0, xx[0]);
      for (let Fx = 0; Fx < xx.length; Fx++) {
        const fx = hx(xx[Fx], px, gx, Zx, Px, Ux, bx);
        px += 0 === fx ? 0 : fx + cx(xx[Fx], xx[Fx + 1])
      }
    }

    function hx(xx, px, gx, Px, kx, sx, ax, wx) {
      var Nx;
      if ("icon" === xx.kind) {
        const Zx = (0, bx.d)(xx.icon);
        var lx;
        if (Zx) return function(xx, px, gx, Zx, Px, Ux) {
          const bx = Zx / Math.max(xx.width, xx.height);
          ox(Ux, new Path2D(xx.path), px + (Zx - xx.width * bx) / 2, gx + (Zx - xx.height * bx) / 2, bx, Px, "black")
        }(Zx, px, gx + Fx.VERTICAL_PADDING / 2, xx.size, null !== (lx = xx.colour) && void 0 !== lx ? lx : "white", kx), xx.size;
        const Px = sx.iconImage(xx.icon);
        return Px && ax.push({
          image: Px,
          x: px,
          y: gx + Fx.VERTICAL_PADDING / 2,
          size: xx.size
        }), xx.size
      }
      if ("rank" === xx.kind) {
        const bx = null !== wx && void 0 !== wx ? wx : dx(xx, kx, sx);
        return function(xx, px, gx, Px, bx, Fx, zx) {
          var kx, sx;
          const {
            rank: ax
          } = xx;
          if (ax.icon === Zx.q) return void(0, Ux.i)(Fx, px, gx, Px, bx, ((xx, px, gx, Zx, Px, Ux) => {
            ox(Fx, xx, px, gx, Zx, Px, Ux)
          }));
          Fx.fillStyle = ax.mainRGB, Fx.fillRect(px, gx, Px, bx);
          const wx = zx.rankIcon(ax.icon);
          if (!wx) return;
          const Nx = fx / wx.height,
            lx = px + (Px - wx.width * Nx) / 2,
            Ix = gx + (bx - fx) / 2;
          ox(Fx, new Path2D(wx.path), lx, Ix, Nx, (null === (kx = ax.nameTag) || void 0 === kx ? void 0 : kx.iconRGB) || "white", (null === (sx = ax.nameTag) || void 0 === sx ? void 0 : sx.iconShadowRGB) || "black")
        }(xx, px, gx, bx, Px, kx, sx), bx
      }
      if (0 === xx.text.length) return 0;
      const Ix = zx(xx.size);
      kx.font = Ix;
      const cx = null !== wx && void 0 !== wx ? wx : kx.measureText(xx.text).width;
      return function(xx, px, gx, Zx, Px, Ux) {
        const bx = Fx.TEXT_SHADOW_WIDTH;
        Ux.font = Zx, Ux.fillStyle = "black";
        for (const Fx of [-1, 1])
          for (const Zx of [-1, 1]) Ux.fillText(xx, px + bx * Fx, gx + bx * Zx);
        Ux.fillStyle = Px, Ux.fillText(xx, px, gx)
      }(xx.text, px, gx + Px - Fx.VERTICAL_PADDING + 5, Ix, null !== (Nx = xx.colour) && void 0 !== Nx ? Nx : "white", kx), cx
    }

    function nx(xx, px) {
      for (const {
          image: gx,
          x: Zx,
          y: Px,
          size: Ux
        }
        of xx) px.imageSmoothingEnabled = !1, px.drawImage(gx, Zx, Px, Ux, Ux)
    }

    function ox(xx, px, gx, Zx, Px, Ux, bx) {
      const fx = Fx.TEXT_SHADOW_WIDTH;
      for (const Fx of [-1, 1])
        for (const Ux of [-1, 1]) Lx(xx, px, gx + fx * Fx, Zx + fx * Ux, Px, bx);
      Lx(xx, px, gx, Zx, Px, Ux)
    }

    function Lx(xx, px, gx, Zx, Px, Ux) {
      xx.save(), xx.translate(gx, Zx), xx.scale(Px, Px), xx.fillStyle = Ux, xx.fill(px), xx.restore()
    }
  },
  39391: (xx, px, gx) => {
    gx.d(px, {
      c: () => pp,
      g: () => Fp,
      h: () => Ex,
      l: () => Rx,
      n: () => Ax,
      q: () => xp,
      r: () => kp,
      s: () => jx,
      u: () => rx
    });
    var Zx = gx(6042),
      Px = gx(6060),
      Ux = gx(36951),
      bx = gx(5328),
      Fx = gx(5322),
      fx = gx(1711),
      zx = gx(39295),
      kx = gx(110),
      sx = gx(1495),
      ax = gx(39327),
      wx = gx(39396),
      Nx = gx(488),
      lx = gx(39402);
    const Ix = "Jetbrains Mono",
      cx = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      vx = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function dx(xx) {
      return xx.split(",").map((xx => {
        const [px, gx = px] = xx.slice(2).split("-");
        return [parseInt(px, 16), parseInt(gx, 16)]
      }))
    }
    const Yx = {
        latin: dx(cx),
        rest: dx(vx)
      },
      qx = new RegExp(`[${Yx.rest.map((xx=>{let[px,gx]=xx;return`\\u{${px.toString(16)}}-\\u{${gx.toString(16)}}`})).join("")}]`, "u");

    function hx(xx) {
      return px => {
        console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, px)
      }
    }
    const nx = ["latin", "rest"];
    const ox = new Set,
      Lx = new Set;
    let Tx = !1;
    var Cx = gx(39418),
      Hx = gx(10463),
      Bx = gx(9840),
      ex = gx(10016),
      Xx = gx(10156),
      yx = gx(10287),
      Dx = gx(10305),
      Jx = gx(10329),
      Qx = gx(39316);
    const Kx = {
        youtube: Hx.h,
        "person-military-pointing": Bx.e,
        sparkle: ex.g,
        user: Xx.e,
        wifi: yx.faWifi,
        wrench: Dx.h,
        zap: Jx.c,
        ...ax.d
      },
      Wx = new Map(Object.entries(Kx).map((xx => {
        let [px, gx] = xx;
        return [px, (0, Qx.b)(gx)]
      })));
    let tx = !1;
    const Ox = new Set;
    const Vx = 397,
      Mx = 1,
      Gx = {
        translate: xx => [xx],
        keyBindingText: xx => xx,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Sx = null,
      ux = 0,
      ix = "none";

    function rx() {
      return ux
    }
    const mx = new Set;

    function Ex(xx) {
      return mx.add(xx), () => {
        mx.delete(xx)
      }
    }

    function jx() {
      ux++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ox.clear(), Lx.clear(), Tx = !1, ix = "all") : "none" === ix && (ix = "notBoards");
      for (const xx of mx) xx()
    }(0, ax.j)((() => {
      jx(!1)
    })), (0, fx.u)((() => {
      (function() {
        const xx = tx;
        return tx = !1, xx
      })() && jx(!1)
    }));
    const Rx = new class {
      constructor(xx) {
        this.loaded = xx, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ix, `url(${(0,lx.d)()}) format("woff2")`, {
            unicodeRange: cx
          }).load().then((xx => {
            document.fonts.add(xx), this.land("latin")
          }), hx("Latin"));
          const xx = new FontFace(Ix, `url(${(0,lx.g)()}) format("woff2")`, {
            unicodeRange: vx,
            display: "swap"
          });
          document.fonts.add(xx), xx.loaded.then((() => {
            this.land("rest")
          }), hx("rest")), this.rest = xx, this.restWanted && xx.load()
        }
        return this.latin
      }
      land(xx) {
        this.landed.add(xx), this.loaded(xx)
      }
      drawsWithout(xx, px) {
        return !this.landed.has(xx) && ("latin" === xx || qx.test(px) || px.includes("\\u"))
      }
      loadRest() {
        var xx;
        this.restWanted || (this.restWanted = !0, null === (xx = this.rest) || void 0 === xx || xx.load())
      }
      async untilLoadedFor(xx) {
        await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${Ix}'`, xx).catch((px => {
          console.warn("[bloxd-wasm-client] the text font did not load for", xx, px)
        }))
      }
      loadFor(xx) {
        !this.restWanted && qx.test(xx) && this.loadRest()
      }
    }((xx => {
      jx(function(xx) {
        return ox.has(xx)
      }(xx))
    }));

    function Ax(xx) {
      Object.assign(Gx, xx), Gx.loadsFontRest && Rx.loadRest(), jx(!1)
    }

    function xp(xx) {
      if (xx === Sx) return;
      const px = Sx;
      Sx = xx,
        function(xx) {
          if (Tx) return !0;
          const px = xx.flatMap((xx => null === xx ? [] : [(0, Nx.Dc)(xx)]));
          for (const gx of Lx)
            for (const xx of px)
              if (gx.includes(xx)) return !0;
          return !1
        }([px, xx]) && jx()
    }

    function pp(xx) {
      if ("none" === ix || null === xx) return;
      xx(Vx, "all" === ix ? 0 : Mx, new Uint8Array(0)) && (ix = "none")
    }
    const gp = new Map,
      Zp = new Map;

    function Pp(xx, px, gx) {
      var Zx;
      const Px = gx ? `${xx}#${gx.join(",")}` : xx,
        Ux = gp.get(Px);
      if (Ux) return Ux.image;
      const bx = {
        image: null !== (Zx = Zp.get(Px)) && void 0 !== Zx ? Zx : null
      };
      return gp.set(Px, bx), px().then((async xx => {
        if (null === xx) return null;
        const px = new Image;
        px.crossOrigin = "anonymous", px.src = xx, await px.decode();
        const Zx = await createImageBitmap(px);
        if (!gx) return Zx;
        try {
          return function(xx, px) {
            let [gx, Zx, Px] = px;
            const Ux = (0, zx.h)(xx.width, xx.height),
              {
                canvas: bx
              } = Ux;
            return Ux.drawImage(xx, 0, 0), Ux.globalCompositeOperation = "multiply", Ux.fillStyle = `rgb(${gx}, ${Zx}, ${Px})`, Ux.fillRect(0, 0, bx.width, bx.height), Ux.globalCompositeOperation = "destination-in", Ux.drawImage(xx, 0, 0), bx
          }(Zx, gx)
        } finally {
          Zx.close()
        }
      })).then((xx => {
        gp.get(Px) === bx && Zp.delete(Px), xx !== bx.image && (bx.image = xx, jx(!1))
      }), (px => {
        console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, px), gp.get(Px) === bx && (gp.delete(Px), Zp.delete(Px), null !== bx.image && jx(!1))
      })), bx.image
    }(0, wx.e)((() => {
      Zp.clear();
      for (const [xx, {
          image: px
        }] of gp) null !== px && Zp.set(xx, px);
      gp.clear(), jx(!1)
    }));
    const Up = new Set(Zx.d),
      bp = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Fp() {
      (0, Cx.g)().catch((() => {}))
    }

    function fp(xx) {
      return Up.has(xx) ? Pp(`icon:${xx}`, (async () => {
        var px, gx;
        return null !== (px = null === (gx = (0, wx.h)()) || void 0 === gx ? void 0 : gx.textureUrl(xx)) && void 0 !== px ? px : (await (0, Cx.e)()).ingameIconUrl(xx)
      })) : null
    }
    let zp = "unasked";
    const kp = {
      get canSeeRealPlayerNames() {
        return kx.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return kx.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Sx
      },
      shownPlayerName: xx => (0, sx.e)(xx, Gx.hiddenNames),
      translate: (xx, px) => {
        const gx = "object" === typeof px && null !== px ? px : void 0;
        return Gx.translate(xx, (0, sx.h)(gx, Gx.hiddenNames))
      },
      keyBindingText: xx => Gx.keyBindingText(xx),
      socialBadge: xx => Gx.socialBadge(xx, Gx.hiddenNames),
      iconImage: function(xx) {
        if (Up.has(xx)) return fp(xx);
        if ("unasked" === zp && (zp = "loading", (0, Fx.h)().then((() => {
            zp = "in", jx(!1)
          }), (xx => {
            zp = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", xx)
          }))), "in" !== zp) return null;
        const px = (0, bx.d)(xx),
          gx = void 0 === px ? void 0 : (0, Ux.itemTypeNameOf)(px);
        if ("Gun" === gx) return null;
        const Zx = (0, Fx.e)(xx),
          fx = void 0 !== gx && bp.has(gx);
        if (fx && void 0 === Zx) return null;
        const zx = void 0 !== px && "GrayscaleArmour" === (0, Ux.itemTypeOf)(px) || Object.hasOwn(Px.e, xx),
          kx = null !== Zx && void 0 !== Zx ? Zx : xx;
        return Pp(fx ? `block:${kx}` : `item:${kx}`, (async () => {
          var xx, px;
          const gx = (0, wx.h)(),
            Zx = await (0, Cx.g)();
          return null !== (xx = null !== (px = null === gx || void 0 === gx ? void 0 : gx.textureUrl(kx)) && void 0 !== px ? px : Zx.itemSpriteUrl(kx)) && void 0 !== xx ? xx : fx ? null : Zx.notFoundUrl()
        }), zx ? (0, Px.g)(xx) : void 0)
      },
      effectImage: fp,
      rankIcon: function(xx) {
        const px = Wx.get(xx);
        if (px) return px;
        const gx = (0, fx.e)(xx, (0, fx.l)(xx));
        if (!gx) return (0, fx.h)("brands") && (0, fx.h)("solid") ? Ox.has(xx) || (Ox.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tx = !0, null;
        const Zx = (0, Qx.b)(gx);
        return Wx.set(xx, Zx), Zx
      },
      glyphsShown: xx => {
        Rx.loadFor(xx)
      },
      boardDrawn: (xx, px) => {
        ! function(xx, px, gx) {
          for (const Zx of nx) gx.drawsWithout(Zx, xx) && ox.add(Zx);
          !px || Tx || Lx.has(xx) || (Lx.add(xx), Lx.size > 64 && (Lx.clear(), Tx = !0))
        }(xx, px, Rx)
      }
    }
  },
  39402: (xx, px, gx) => {
    function Zx() {
      return gx(39411)
    }

    function Px() {
      return gx(39413)
    }

    function Ux(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    gx.d(px, {
      b: () => Ux,
      d: () => Zx,
      g: () => Px
    })
  },
  39411: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);