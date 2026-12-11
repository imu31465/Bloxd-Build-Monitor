export const id = 125;
export const ids = [125];
export const modules = {
  39922: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      e: () => Bx
    });
    var Kx = Hx(5731);
    let rx = null,
      vx = null;

    function Bx() {
      return vx ??= Hx.e(280).then((() => Hx(39761))).then((xx => {
        let {
          ITEM_SPRITES: Ex,
          ITEM_SPRITES_WITHOUT_FILE: Hx,
          ITEM_FILES_WITHOUT_SPRITE: vx
        } = xx;
        rx = function(xx, Ex, Hx) {
          const rx = new Set,
            vx = (0, Kx.w)(Ex);
          let Bx = 0;
          for (const [Kx, ox] of xx.entries()) Kx === vx[Bx] ? Bx++ : rx.add(ox);
          if ("" !== Hx)
            for (const ox of Hx.split(Kx.t)) rx.add(ox);
          return rx
        }(Ex.split(Kx.t), Hx, vx)
      }), (xx => {
        throw vx = null, xx
      })), vx
    }

    function ox(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = rx) || void 0 === Hx ? void 0 : Hx.has(xx)) && void 0 !== Ex && Ex
    }
  },
  39834: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Rx,
      d: () => nx,
      e: () => wx,
      i: () => Dx
    });
    var Kx = Hx(39843),
      rx = Hx(9394),
      vx = Hx(9481),
      Bx = Hx(39848),
      ox = Hx(39856),
      fx = Hx(39862),
      cx = Hx(9805),
      Tx = Hx(9933),
      px = Hx(39868),
      hx = Hx(10141),
      Px = Hx(9240),
      Zx = Hx(10388),
      jx = Hx(39871),
      Yx = Hx(39879),
      Sx = Hx(10410),
      dx = Hx(39885),
      Gx = Hx(39888),
      ux = Hx(468);
    const ax = {
        redTeam: vx.f,
        blueTeam: Yx.d,
        greenTeam: Gx.g,
        yellowTeam: Sx.g,
        cyanTeam: fx.f,
        whiteTeam: Px.faPlus,
        pinkTeam: Tx.f,
        grayTeam: px.d,
        blackTeam: jx.f,
        orangeTeam: dx.e,
        lilacTeam: Bx.e,
        purpleTeam: hx.f,
        magentaTeam: ox.h,
        brownTeam: Kx.h,
        limeTeam: rx.faBolt,
        lightGrayTeam: cx.e,
        lightBlueTeam: Zx.g
      },
      Rx = Object.fromEntries(Object.values(ax).map((xx => [tx(xx), xx])));

    function tx(xx) {
      return `team-${xx.iconName}`
    }
    const Ax = new Map;
    for (const [Fx, Xx] of Object.entries(ax)) {
      const xx = tx(Xx),
        Ex = ux.A[Fx];
      Ex && Ax.set(Ex.toLowerCase(), {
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
    let bx = !1;
    const Qx = new Set;

    function nx(xx) {
      if (xx !== bx) {
        bx = xx;
        for (const xx of Qx) xx()
      }
    }

    function wx(xx) {
      var Ex;
      return "string" === typeof xx && bx && null !== (Ex = Ax.get(xx.toLowerCase())) && void 0 !== Ex ? Ex : null
    }

    function Dx(xx) {
      return Qx.add(xx), () => {
        Qx.delete(xx)
      }
    }
  },
  39826: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      g: () => Bx
    });
    var Kx = Hx(10498);

    function rx(xx) {
      const [Ex, Hx, , , Kx] = xx.icon;
      return {
        width: Ex,
        height: Hx,
        path: "string" === typeof Kx ? Kx : Kx.join(" ")
      }
    }
    const vx = new Map([
      ["trophy", rx(Kx.f)]
    ]);

    function Bx(xx) {
      var Ex;
      return null !== (Ex = vx.get(xx)) && void 0 !== Ex ? Ex : null
    }
  },
  39900: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      g: () => fx,
      k: () => ox,
      l: () => cx
    });
    var Kx = Hx(2442);
    let rx = null,
      vx = 0;
    const Bx = new Set;

    function ox() {
      return rx
    }

    function fx() {
      return vx
    }

    function cx(xx) {
      rx = xx, vx++, (0, Kx.b)();
      for (const Ex of Bx) Ex()
    }

    function Tx(xx) {
      Bx.add(xx)
    }
  },
  39917: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => ox
    });
    var Kx = Hx(39922);
    let rx = null,
      vx = null;

    function Bx() {
      return rx ??= Hx.e(84).then((() => Hx(43661))).catch((xx => {
        throw rx = null, xx
      })), rx
    }

    function ox() {
      return vx ??= Promise.all([Bx(), (0, Kx.e)()]).then((xx => {
        let [Ex] = xx;
        return Ex
      }), (xx => {
        throw vx = null, xx
      })), vx
    }
  },
  39830: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ax
    });
    var Kx = Hx(7195),
      rx = Hx(1460),
      vx = Hx(720),
      Bx = Hx(2496),
      ox = Hx(39834),
      fx = Hx(39822);
    const cx = 10,
      Tx = 3,
      px = 3,
      hx = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Px = 64,
      Zx = 69;

    function jx(xx) {
      return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
    }
    const Yx = new Set(Kx.e);

    function Sx(xx, Ex) {
      return "string" === typeof xx ? (0, fx.p)(xx, Ex) : Ex
    }

    function dx(xx) {
      return Sx(xx.width, Tx)
    }

    function Gx(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = xx.applyTo) && void 0 !== Hx ? Hx : "both";
      return "both" === Kx || Kx === Ex
    }

    function ux(xx) {
      const Ex = dx(xx);
      return "glow" === xx.style ? Ex * px : Math.ceil(Ex / 2) + 1
    }

    function ax(xx, Ex, Hx) {
      var Kx, Tx;
      const ax = null !== (Kx = jx(xx.info)) && void 0 !== Kx ? Kx : {},
        Rx = "string" === typeof xx.name ? xx.name : "",
        tx = ax.subtitle;
      if (Array.isArray(ax.content) && 0 === ax.content.length && !(Array.isArray(tx) && tx.length > 0)) return null;
      const Ax = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
        bx = "" === Rx || !0 === xx.mesh ? Rx : (0, rx.d)(Rx, !Hx.canSeeRealPlayerNames, Ax);
      if (!bx && !ax.content) return null;
      const Qx = "string" === typeof xx.colour ? xx.colour : "default",
        nx = Object.hasOwn(vx.v, Qx) ? vx.v[Qx] : void 0,
        wx = ax.content ? (0, fx.d)(ax.content, fx.b.DEFAULT_FONT_SIZE, Hx, nx) : [{
          kind: "text",
          text: bx,
          size: fx.b.DEFAULT_FONT_SIZE,
          colour: nx
        }],
        Dx = [],
        Fx = "boolean" === typeof xx.player ? xx.player : Array.isArray(xx.ranks),
        Xx = Fx ? (0, ox.e)(ax.backgroundColor) : null;
      Xx && Dx.push({
        kind: "rank",
        rank: Xx
      });
      for (const rx of Array.isArray(xx.ranks) ? xx.ranks : []) {
        const xx = (0, fx.s)(rx);
        null !== xx && void 0 !== xx && xx.nameTag && xx.visible && Dx.push({
          kind: "rank",
          rank: xx
        })
      }
      Dx.push(...wx);
      const qx = Fx && "" !== Rx ? Hx.socialBadge(Rx) : null;
      null !== qx && Dx.push({
        kind: "rank",
        rank: Bx.m[qx]
      }), "number" === typeof xx.aB && Dx.push({
        kind: "text",
        text: ` ${xx.aB}m`,
        size: fx.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const gx = tx ? (0, fx.d)(tx, fx.b.DEFAULT_SUBTITLE_FONT_SIZE, Hx) : null,
        Vx = "string" === typeof ax.backgroundColor ? ax.backgroundColor : "#22283b",
        Ix = "string" === typeof ax.subtitleBackgroundColor ? ax.subtitleBackgroundColor : "#1a1e2d",
        lx = jx(ax.healthbar),
        yx = jx(ax.border),
        Ux = Array.isArray(xx.effects) ? xx.effects.filter((xx => "string" === typeof xx && Yx.has(xx))) : [],
        kx = "number" === typeof xx.health ? Math.max(0, Math.min(1, xx.health)) : null,
        Mx = (0, fx.c)(Dx, Ex, Hx),
        Jx = (0, fx.c)(null !== gx && void 0 !== gx ? gx : [], Ex, Hx),
        ex = {
          width: fx.b.EFFECT_ICON_SIZE * Ux.length,
          height: Ux.length > 0 ? fx.b.EFFECT_ICON_SIZE : 0
        },
        mx = yx && Gx(yx, "nametag") ? ux(yx) : 0,
        Lx = Sx(null === lx || void 0 === lx ? void 0 : lx.height, cx),
        Ox = yx && Gx(yx, "healthbar") ? ux(yx) : 0,
        Wx = "never" === (null !== (Tx = null === lx || void 0 === lx ? void 0 : lx.display) && void 0 !== Tx ? Tx : "onDamage") ? 0 : Lx + Ox,
        ix = Math.max(ex.height, mx),
        zx = Math.max(fx.b.VERTICAL_PADDING, Wx, mx);
      let Nx = Math.max(Mx.width, Jx.width, ex.width);
      if (yx) {
        const xx = ux(yx) + fx.b.HORIZONTAL_PADDING / 2;
        Nx = Math.max(Nx, Math.max(Mx.width, Jx.width) + fx.b.HORIZONTAL_PADDING + 2 * xx)
      }
      const Cx = Mx.height + Jx.height + ix + zx,
        sx = Mx.width + fx.b.HORIZONTAL_PADDING,
        xE = Jx.width + fx.b.HORIZONTAL_PADDING,
        EE = Math.max(sx, xE),
        HE = (Nx - EE) / 2,
        KE = Math.max(ex.height, mx);
      return {
        width: Nx,
        height: Cx,
        draw: xx => {
          const Ex = [];
          if (xx.fillStyle = Vx, xx.fillRect(HE, KE, EE, Mx.height), (0, fx.m)(Dx, (Nx - sx) / 2 + fx.b.HORIZONTAL_PADDING / 2, KE, Mx.height, xx, Hx, Ex), gx) {
            const Kx = KE + Mx.height;
            xx.fillStyle = Ix, xx.fillRect(HE, Kx, EE, Jx.height), (0, fx.m)(gx, (Nx - xE) / 2 + fx.b.HORIZONTAL_PADDING / 2, Kx, Jx.height, xx, Hx, Ex)
          }
          let Kx = null;
          if (null !== kx) {
            const Ex = Cx - Lx - Ox;
            null !== lx && void 0 !== lx && lx.backgroundColour && (xx.fillStyle = lx.backgroundColour, xx.fillRect(HE, Ex, EE, Lx)), xx.fillStyle = function(xx, Ex) {
              const Hx = null === xx || void 0 === xx ? void 0 : xx.foregroundColour;
              if ("string" === typeof Hx) return Hx;
              const Kx = [...Array.isArray(Hx) && Hx.length > 0 ? Hx : hx].sort(((xx, Ex) => xx.healthFraction - Ex.healthFraction)),
                rx = Kx.find((xx => Ex <= xx.healthFraction));
              return (null !== rx && void 0 !== rx ? rx : Kx[Kx.length - 1]).colour
            }(lx, kx), xx.fillRect(HE, Ex, Math.round(EE * kx), Lx), Kx = {
              x: HE,
              y: Ex,
              width: EE,
              height: Lx
            }
          }
          if (yx) {
            const Ex = [];
            Gx(yx, "nametag") && Ex.push({
              x: HE,
              y: KE,
              width: EE,
              height: Mx.height + (gx ? Jx.height : 0)
            }), Kx && Gx(yx, "healthbar") && Ex.push(Kx), Ex.length > 0 && function(xx, Ex, Hx) {
              const Kx = dx(Ex),
                rx = Kx / 2,
                vx = xx => xx.width > 0 && xx.height > 0,
                Bx = Hx.map((xx => ({
                  x: xx.x + rx,
                  y: xx.y + rx,
                  width: xx.width - Kx,
                  height: xx.height - Kx
                }))).filter(vx);
              if (0 === Bx.length) return;
              const ox = Ex => {
                const Hx = Ex.filter(vx);
                if (0 !== Hx.length) {
                  xx.beginPath();
                  for (const Ex of Hx) xx.rect(Ex.x, Ex.y, Ex.width, Ex.height);
                  xx.stroke()
                }
              };
              if (xx.save(), xx.strokeStyle = Ex.colour, xx.lineWidth = Kx, xx.lineJoin = "round", "glow" === Ex.style) xx.shadowColor = Ex.colour, xx.shadowBlur = Kx * px, ox(Bx), ox(Bx);
              else if ("double" === Ex.style) {
                ox(Bx);
                const xx = Kx + 2;
                ox(Bx.map((Ex => ({
                  x: Ex.x + xx,
                  y: Ex.y + xx,
                  width: Ex.width - 2 * xx,
                  height: Ex.height - 2 * xx
                }))))
              } else ox(Bx);
              xx.restore()
            }(xx, yx, Ex)
          }(0, fx.g)(Ex, xx);
          for (let rx = 0; rx < Ux.length; rx++) {
            const Ex = Hx.effectImage(Ux[rx]);
            Ex && (xx.imageSmoothingEnabled = !1, xx.drawImage(Ex, 5 + Zx * rx, 5, Px, Px))
          }
        }
      }
    }
  },
  39822: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      c: () => ux,
      d: () => jx,
      g: () => tx,
      j: () => Rx,
      m: () => ax,
      p: () => px,
      s: () => Px
    });
    var Kx = Hx(720),
      rx = Hx(452),
      vx = Hx(2591),
      Bx = Hx(39826);
    const ox = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      fx = 41;

    function cx(xx) {
      return `bolder ${xx}px 'Jetbrains Mono'`
    }

    function Tx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function px(xx, Ex) {
      const Hx = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
      return Number.isFinite(Hx) && Hx > 0 ? Hx : Ex
    }

    function hx(xx) {
      return Tx(xx) ? xx : void 0
    }

    function Px(xx) {
      const Ex = "number" === typeof xx ? Kx.x[xx] : xx;
      return "string" === typeof Ex && Object.hasOwn(Kx.h, Ex) ? Kx.h[Ex] : void 0
    }

    function Zx(xx, Ex) {
      return "string" === typeof xx ? xx : Tx(xx) ? "string" === typeof xx.translationKey ? Ex.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? Ex.shownPlayerName(xx.entityName) : "" : void 0 === xx || null === xx ? "" : String(xx)
    }

    function jx(xx, Ex, Hx, Kx) {
      if (!Array.isArray(xx)) return [];
      const vx = [];
      for (const cx of xx) {
        var Bx, fx;
        if (Tx(cx) && "chatTag" in cx) {
          vx.push({
            kind: "rank",
            rank: cx
          });
          continue
        }
        if (Tx(cx) && "icon" in cx && !("mainRGB" in cx)) {
          const xx = hx(cx.style);
          vx.push({
            kind: "icon",
            icon: String(cx.icon),
            size: px(null === xx || void 0 === xx ? void 0 : xx.fontSize, ox.DEFAULT_FONT_SIZE),
            colour: (0, rx._b)(xx)
          });
          continue
        }
        if (Tx(cx) && (0, rx.Ab)(cx)) {
          vx.push({
            kind: "text",
            text: "",
            size: Ex,
            colour: Kx
          });
          continue
        }
        let xx, Px;
        Tx(cx) && (0, rx.zb)(cx) ? (xx = Hx.keyBindingText(String(cx.action)), Px = hx(cx.style)) : Tx(cx) && "str" in cx ? (xx = cx.str, Px = hx(cx.style)) : xx = cx;
        const jx = px(null === (Bx = Px) || void 0 === Bx ? void 0 : Bx.fontSize, Ex),
          Yx = null !== (fx = (0, rx._b)(Px)) && void 0 !== fx ? fx : Kx;
        if (Tx(xx) && "string" === typeof xx.translationKey) {
          const Ex = Hx.translate(xx.translationKey, xx.params);
          if (Ex.some((xx => "string" !== typeof xx))) {
            for (const xx of Ex) vx.push("string" === typeof xx ? {
              kind: "text",
              text: xx,
              size: jx,
              colour: Yx
            } : {
              kind: "icon",
              icon: xx.icon,
              size: jx
            });
            continue
          }
        }
        vx.push({
          kind: "text",
          text: Zx(xx, Hx),
          size: jx,
          colour: Yx
        })
      }
      return vx
    }

    function Yx(xx) {
      return void 0 !== xx && "rank" !== xx.kind
    }

    function Sx(xx, Ex) {
      const Hx = Yx(xx),
        Kx = Yx(Ex);
      return void 0 === xx && !Kx || !Hx && void 0 === Ex ? 0 : Hx !== Kx ? .5 * ox.HORIZONTAL_PADDING : 0
    }

    function dx(xx) {
      return "rank" === xx.kind ? ox.DEFAULT_FONT_SIZE : xx.size
    }

    function Gx(xx, Ex, Hx) {
      return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? xx.rank.icon === Kx.l ? vx.d + ox.HORIZONTAL_PADDING : function(xx, Ex) {
        const Hx = Ex.rankIcon(xx.rank.icon);
        return Hx ? fx * (Hx.width / Hx.height) : fx
      }(xx, Hx) + ox.HORIZONTAL_PADDING : (Hx.glyphsShown(xx.text), Ex.font = cx(xx.size), Ex.measureText(xx.text).width)
    }

    function ux(xx, Ex, Hx) {
      if (0 === xx.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Kx = 0;
      for (const Bx of xx) Kx = Math.max(Kx, dx(Bx));
      const rx = [];
      let vx = Sx(void 0, xx[0]);
      for (let Bx = 0; Bx < xx.length; Bx++) {
        const Kx = vx;
        vx += Gx(xx[Bx], Ex, Hx), vx += Sx(xx[Bx], xx[Bx + 1]), rx.push({
          x: Kx,
          width: vx - Kx
        })
      }
      return {
        width: vx,
        height: Kx + ox.VERTICAL_PADDING,
        sizes: rx
      }
    }

    function ax(xx, Ex, Hx, Kx, rx, vx, Bx) {
      Ex += Sx(void 0, xx[0]);
      for (let ox = 0; ox < xx.length; ox++) {
        const fx = Rx(xx[ox], Ex, Hx, Kx, rx, vx, Bx);
        Ex += 0 === fx ? 0 : fx + Sx(xx[ox], xx[ox + 1])
      }
    }

    function Rx(xx, Ex, Hx, rx, Tx, px, hx, Px) {
      var Zx;
      if ("icon" === xx.kind) {
        const Kx = (0, Bx.g)(xx.icon);
        var jx;
        if (Kx) return function(xx, Ex, Hx, Kx, rx, vx) {
          const Bx = Kx / Math.max(xx.width, xx.height);
          Ax(vx, new Path2D(xx.path), Ex + (Kx - xx.width * Bx) / 2, Hx + (Kx - xx.height * Bx) / 2, Bx, rx, "black")
        }(Kx, Ex, Hx + ox.VERTICAL_PADDING / 2, xx.size, null !== (jx = xx.colour) && void 0 !== jx ? jx : "white", Tx), xx.size;
        const rx = px.iconImage(xx.icon);
        return rx && hx.push({
          image: rx,
          x: Ex,
          y: Hx + ox.VERTICAL_PADDING / 2,
          size: xx.size
        }), xx.size
      }
      if ("rank" === xx.kind) {
        const Bx = null !== Px && void 0 !== Px ? Px : Gx(xx, Tx, px);
        return function(xx, Ex, Hx, rx, Bx, ox, cx) {
          var Tx, px;
          const {
            rank: hx
          } = xx;
          if (hx.icon === Kx.l) return void(0, vx.i)(ox, Ex, Hx, rx, Bx, ((xx, Ex, Hx, Kx, rx, vx) => {
            Ax(ox, xx, Ex, Hx, Kx, rx, vx)
          }));
          ox.fillStyle = hx.mainRGB, ox.fillRect(Ex, Hx, rx, Bx);
          const Px = cx.rankIcon(hx.icon);
          if (!Px) return;
          const Zx = fx / Px.height,
            jx = Ex + (rx - Px.width * Zx) / 2,
            Yx = Hx + (Bx - fx) / 2;
          Ax(ox, new Path2D(Px.path), jx, Yx, Zx, (null === (Tx = hx.nameTag) || void 0 === Tx ? void 0 : Tx.iconRGB) || "white", (null === (px = hx.nameTag) || void 0 === px ? void 0 : px.iconShadowRGB) || "black")
        }(xx, Ex, Hx, Bx, rx, Tx, px), Bx
      }
      if (0 === xx.text.length) return 0;
      const Yx = cx(xx.size);
      Tx.font = Yx;
      const Sx = null !== Px && void 0 !== Px ? Px : Tx.measureText(xx.text).width;
      return function(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = ox.TEXT_SHADOW_WIDTH;
        vx.font = Kx, vx.fillStyle = "black";
        for (const ox of [-1, 1])
          for (const Kx of [-1, 1]) vx.fillText(xx, Ex + Bx * ox, Hx + Bx * Kx);
        vx.fillStyle = rx, vx.fillText(xx, Ex, Hx)
      }(xx.text, Ex, Hx + rx - ox.VERTICAL_PADDING + 5, Yx, null !== (Zx = xx.colour) && void 0 !== Zx ? Zx : "white", Tx), Sx
    }

    function tx(xx, Ex) {
      for (const {
          image: Hx,
          x: Kx,
          y: rx,
          size: vx
        }
        of xx) Ex.imageSmoothingEnabled = !1, Ex.drawImage(Hx, Kx, rx, vx, vx)
    }

    function Ax(xx, Ex, Hx, Kx, rx, vx, Bx) {
      const fx = ox.TEXT_SHADOW_WIDTH;
      for (const ox of [-1, 1])
        for (const vx of [-1, 1]) bx(xx, Ex, Hx + fx * ox, Kx + fx * vx, rx, Bx);
      bx(xx, Ex, Hx, Kx, rx, vx)
    }

    function bx(xx, Ex, Hx, Kx, rx, vx) {
      xx.save(), xx.translate(Hx, Kx), xx.scale(rx, rx), xx.fillStyle = vx, xx.fill(Ex), xx.restore()
    }
  },
  39893: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => EE,
      e: () => oE,
      h: () => zx,
      j: () => Cx,
      n: () => sx,
      q: () => xE,
      t: () => TE,
      x: () => Nx,
      y: () => Wx
    });
    var Kx = Hx(7195),
      rx = Hx(39928),
      vx = Hx(37493),
      Bx = Hx(5728),
      ox = Hx(5720),
      fx = Hx(1717),
      cx = Hx(39819),
      Tx = Hx(113),
      px = Hx(1452),
      hx = Hx(39834),
      Px = Hx(39900),
      Zx = Hx(468),
      jx = Hx(39904);
    const Yx = "Jetbrains Mono",
      Sx = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      dx = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Gx(xx) {
      return xx.split(",").map((xx => {
        const [Ex, Hx = Ex] = xx.slice(2).split("-");
        return [parseInt(Ex, 16), parseInt(Hx, 16)]
      }))
    }
    const ux = {
        latin: Gx(Sx),
        rest: Gx(dx)
      },
      ax = new RegExp(`[${ux.rest.map((xx=>{let[Ex,Hx]=xx;return`\\u{${Ex.toString(16)}}-\\u{${Hx.toString(16)}}`})).join("")}]`, "u");

    function Rx(xx) {
      return Ex => {
        console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Ex)
      }
    }
    const tx = ["latin", "rest"];
    const Ax = new Set,
      bx = new Set;
    let Qx = !1;
    var nx = Hx(39917),
      wx = Hx(10801),
      Dx = Hx(10233),
      Fx = Hx(10395),
      Xx = Hx(10521),
      qx = Hx(10657),
      gx = Hx(10671),
      Vx = Hx(10687),
      Ix = Hx(39826);
    const lx = {
        youtube: wx.c,
        "person-military-pointing": Dx.e,
        sparkle: Fx.e,
        user: Xx.g,
        wifi: qx.faWifi,
        wrench: gx.h,
        zap: Vx.i,
        ...hx.c
      },
      yx = new Map(Object.entries(lx).map((xx => {
        let [Ex, Hx] = xx;
        return [Ex, (0, Ix.c)(Hx)]
      })));
    let Ux = !1;
    const kx = new Set;
    const Mx = 397,
      Jx = 1,
      ex = {
        translate: xx => [xx],
        keyBindingText: xx => xx,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let mx = null,
      Lx = 0,
      Ox = "none";

    function Wx() {
      return Lx
    }
    const ix = new Set;

    function zx(xx) {
      return ix.add(xx), () => {
        ix.delete(xx)
      }
    }

    function Nx() {
      Lx++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Ax.clear(), bx.clear(), Qx = !1, Ox = "all") : "none" === Ox && (Ox = "notBoards");
      for (const xx of ix) xx()
    }(0, hx.i)((() => {
      Nx(!1)
    })), (0, fx.r)((() => {
      (function() {
        const xx = Ux;
        return Ux = !1, xx
      })() && Nx(!1)
    }));
    const Cx = new class {
      constructor(xx) {
        this.loaded = xx, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Yx, `url(${(0,jx.e)()}) format("woff2")`, {
            unicodeRange: Sx
          }).load().then((xx => {
            document.fonts.add(xx), this.land("latin")
          }), Rx("Latin"));
          const xx = new FontFace(Yx, `url(${(0,jx.g)()}) format("woff2")`, {
            unicodeRange: dx,
            display: "swap"
          });
          document.fonts.add(xx), xx.loaded.then((() => {
            this.land("rest")
          }), Rx("rest")), this.rest = xx, this.restWanted && xx.load()
        }
        return this.latin
      }
      land(xx) {
        this.landed.add(xx), this.loaded(xx)
      }
      drawsWithout(xx, Ex) {
        return !this.landed.has(xx) && ("latin" === xx || ax.test(Ex) || Ex.includes("\\u"))
      }
      loadRest() {
        var xx;
        this.restWanted || (this.restWanted = !0, null === (xx = this.rest) || void 0 === xx || xx.load())
      }
      async untilLoadedFor(xx) {
        await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${Yx}'`, xx).catch((Ex => {
          console.warn("[bloxd-wasm-client] the text font did not load for", xx, Ex)
        }))
      }
      loadFor(xx) {
        !this.restWanted && ax.test(xx) && this.loadRest()
      }
    }((xx => {
      Nx(function(xx) {
        return Ax.has(xx)
      }(xx))
    }));

    function sx(xx) {
      Object.assign(ex, xx), ex.loadsFontRest && Cx.loadRest(), Nx(!1)
    }

    function xE(xx) {
      if (xx === mx) return;
      const Ex = mx;
      mx = xx,
        function(xx) {
          if (Qx) return !0;
          const Ex = xx.flatMap((xx => null === xx ? [] : [(0, Zx.wc)(xx)]));
          for (const Hx of bx)
            for (const xx of Ex)
              if (Hx.includes(xx)) return !0;
          return !1
        }([Ex, xx]) && Nx()
    }

    function EE(xx) {
      if ("none" === Ox || null === xx) return;
      xx(Mx, "all" === Ox ? 0 : Jx, new Uint8Array(0)) && (Ox = "none")
    }
    const HE = new Map,
      KE = new Map;

    function rE(xx, Ex, Hx) {
      var Kx;
      const rx = Hx ? `${xx}#${Hx.join(",")}` : xx,
        vx = HE.get(rx);
      if (vx) return vx.image;
      const Bx = {
        image: null !== (Kx = KE.get(rx)) && void 0 !== Kx ? Kx : null
      };
      return HE.set(rx, Bx), Ex().then((async xx => {
        if (null === xx) return null;
        const Ex = new Image;
        Ex.crossOrigin = "anonymous", Ex.src = xx, await Ex.decode();
        const Kx = await createImageBitmap(Ex);
        if (!Hx) return Kx;
        try {
          return function(xx, Ex) {
            let [Hx, Kx, rx] = Ex;
            const vx = (0, cx.h)(xx.width, xx.height),
              {
                canvas: Bx
              } = vx;
            return vx.drawImage(xx, 0, 0), vx.globalCompositeOperation = "multiply", vx.fillStyle = `rgb(${Hx}, ${Kx}, ${rx})`, vx.fillRect(0, 0, Bx.width, Bx.height), vx.globalCompositeOperation = "destination-in", vx.drawImage(xx, 0, 0), Bx
          }(Kx, Hx)
        } finally {
          Kx.close()
        }
      })).then((xx => {
        HE.get(rx) === Bx && KE.delete(rx), xx !== Bx.image && (Bx.image = xx, Nx(!1))
      }), (Ex => {
        console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, Ex), HE.get(rx) === Bx && (HE.delete(rx), KE.delete(rx), null !== Bx.image && Nx(!1))
      })), Bx.image
    }(0, Px.e)((() => {
      KE.clear();
      for (const [xx, {
          image: Ex
        }] of HE) null !== Ex && KE.set(xx, Ex);
      HE.clear(), Nx(!1)
    }));
    const vE = new Set(Kx.e),
      BE = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function oE() {
      (0, nx.e)().catch((() => {}))
    }

    function fE(xx) {
      return vE.has(xx) ? rE(`icon:${xx}`, (async () => {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = (0, Px.k)()) || void 0 === Hx ? void 0 : Hx.textureUrl(xx)) && void 0 !== Ex ? Ex : (await (0, nx.d)()).ingameIconUrl(xx)
      })) : null
    }
    let cE = "unasked";
    const TE = {
      get canSeeRealPlayerNames() {
        return Tx.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Tx.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return mx
      },
      shownPlayerName: xx => (0, px.f)(xx, ex.hiddenNames),
      translate: (xx, Ex) => {
        const Hx = "object" === typeof Ex && null !== Ex ? Ex : void 0;
        return ex.translate(xx, (0, px.j)(Hx, ex.hiddenNames))
      },
      keyBindingText: xx => ex.keyBindingText(xx),
      socialBadge: xx => ex.socialBadge(xx, ex.hiddenNames),
      iconImage: function(xx) {
        if (vE.has(xx)) return fE(xx);
        if ("unasked" === cE && (cE = "loading", (0, ox.h)().then((() => {
            cE = "in", Nx(!1)
          }), (xx => {
            cE = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", xx)
          }))), "in" !== cE) return null;
        const Ex = (0, Bx.b)(xx),
          Hx = void 0 === Ex ? void 0 : (0, vx.itemTypeNameOf)(Ex);
        if ("Gun" === Hx) return null;
        const Kx = (0, ox.e)(xx),
          fx = void 0 !== Hx && BE.has(Hx);
        if (fx && void 0 === Kx) return null;
        const cx = void 0 !== Ex && "GrayscaleArmour" === (0, vx.itemTypeOf)(Ex) || Object.hasOwn(rx.c, xx),
          Tx = null !== Kx && void 0 !== Kx ? Kx : xx;
        return rE(fx ? `block:${Tx}` : `item:${Tx}`, (async () => {
          var xx, Ex;
          const Hx = (0, Px.k)(),
            Kx = await (0, nx.e)();
          return null !== (xx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.textureUrl(Tx)) && void 0 !== Ex ? Ex : Kx.itemSpriteUrl(Tx)) && void 0 !== xx ? xx : fx ? null : Kx.notFoundUrl()
        }), cx ? (0, rx.e)(xx) : void 0)
      },
      effectImage: fE,
      rankIcon: function(xx) {
        const Ex = yx.get(xx);
        if (Ex) return Ex;
        const Hx = (0, fx.f)(xx, (0, fx.l)(xx));
        if (!Hx) return (0, fx.h)("brands") && (0, fx.h)("solid") ? kx.has(xx) || (kx.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Ux = !0, null;
        const Kx = (0, Ix.c)(Hx);
        return yx.set(xx, Kx), Kx
      },
      glyphsShown: xx => {
        Cx.loadFor(xx)
      },
      boardDrawn: (xx, Ex) => {
        ! function(xx, Ex, Hx) {
          for (const Kx of tx) Hx.drawsWithout(Kx, xx) && Ax.add(Kx);
          !Ex || Qx || bx.has(xx) || (bx.add(xx), bx.size > 64 && (bx.clear(), Qx = !0))
        }(xx, Ex, Cx)
      }
    }
  },
  39928: (xx, Ex, Hx) => {
    function Kx(xx) {
      let Ex = vx[xx];
      const Hx = xx.split(" ");
      if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
        const xx = Hx.join(" "),
          Kx = rx[xx];
        Kx && (Ex = Kx)
      }
      return Ex
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx
    });
    const rx = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      vx = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7195: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);