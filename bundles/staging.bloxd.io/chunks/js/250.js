export const id = 250;
export const ids = [250];
export const modules = {
  38420: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => cx
    });
    var rx = Ox(4792);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Ox.e(248).then((() => Ox(38275))).then((xx => {
        let {
          ITEM_SPRITES: Hx,
          ITEM_SPRITES_WITHOUT_FILE: Ox,
          ITEM_FILES_WITHOUT_SPRITE: hx
        } = xx;
        Kx = function(xx, Hx, Ox) {
          const Kx = new Set,
            hx = (0, rx.z)(Hx);
          let cx = 0;
          for (const [rx, Jx] of xx.entries()) rx === hx[cx] ? cx++ : Kx.add(Jx);
          if ("" !== Ox)
            for (const Jx of Ox.split(rx.s)) Kx.add(Jx);
          return Kx
        }(Hx.split(rx.s), Ox, hx)
      }), (xx => {
        throw hx = null, xx
      })), hx
    }

    function Jx(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = Kx) || void 0 === Ox ? void 0 : Ox.has(xx)) && void 0 !== Hx && Hx
    }
  },
  38403: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      d: () => tx,
      h: () => Jx,
      l: () => Sx
    });
    var rx = Ox(2322);
    let Kx = null,
      hx = 0;
    const cx = new Set;

    function Jx() {
      return Kx
    }

    function tx() {
      return hx
    }

    function Sx(xx) {
      Kx = xx, hx++, (0, rx.e)();
      for (const Hx of cx) Hx()
    }

    function Dx(xx) {
      cx.add(xx)
    }
  },
  38412: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(38420);
    let Kx = null,
      hx = null;

    function cx() {
      return Kx ??= Ox.e(75).then((() => Ox(43791))).catch((xx => {
        throw Kx = null, xx
      })), Kx
    }

    function Jx() {
      return hx ??= Promise.all([cx(), (0, rx.e)()]).then((xx => {
        let [Hx] = xx;
        return Hx
      }), (xx => {
        throw hx = null, xx
      })), hx
    }
  },
  38315: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => zx
    });
    var rx = Ox(5566),
      Kx = Ox(1452),
      hx = Ox(716),
      cx = Ox(2432),
      Jx = Ox(38324),
      tx = Ox(38311);
    const Sx = 10,
      Dx = 3,
      ox = 3,
      ix = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Xx = 64,
      Ix = 69,
      jx = {
        icon: cx.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function Nx(xx) {
      return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
    }
    const Ax = new Set(rx.e);

    function fx(xx, Hx) {
      return "string" === typeof xx ? (0, tx.u)(xx, Hx) : Hx
    }

    function Tx(xx) {
      return fx(xx.width, Dx)
    }

    function ax(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = xx.applyTo) && void 0 !== Ox ? Ox : "both";
      return "both" === rx || rx === Hx
    }

    function Px(xx) {
      const Hx = Tx(xx);
      return "glow" === xx.style ? Hx * ox : Math.ceil(Hx / 2) + 1
    }

    function zx(xx, Hx, Ox) {
      var rx, cx;
      const Dx = null !== (rx = Nx(xx.info)) && void 0 !== rx ? rx : {},
        zx = "string" === typeof xx.name ? xx.name : "",
        Wx = Dx.subtitle;
      if (Array.isArray(Dx.content) && 0 === Dx.content.length && !(Array.isArray(Wx) && Wx.length > 0)) return null;
      const Yx = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
        Fx = "" === zx || !0 === xx.mesh ? zx : (0, Kx.e)(zx, !Ox.canSeeRealPlayerNames, Yx);
      if (!Fx && !Dx.content) return null;
      const ux = "string" === typeof xx.colour ? xx.colour : "default",
        dx = Object.hasOwn(hx.r, ux) ? hx.r[ux] : void 0,
        Gx = Dx.content ? (0, tx.i)(Dx.content, tx.d.DEFAULT_FONT_SIZE, Ox, dx) : [{
          kind: "text",
          text: Fx,
          size: tx.d.DEFAULT_FONT_SIZE,
          colour: dx
        }],
        bx = [],
        Mx = "boolean" === typeof xx.player ? xx.player : Array.isArray(xx.ranks),
        Qx = Mx ? (0, Jx.h)(Dx.backgroundColor) : null;
      Qx && bx.push({
        kind: "rank",
        rank: Qx
      });
      for (const Kx of Array.isArray(xx.ranks) ? xx.ranks : []) {
        const xx = (0, tx.w)(Kx);
        null !== xx && void 0 !== xx && xx.nameTag && xx.visible && bx.push({
          kind: "rank",
          rank: xx
        })
      }
      bx.push(...Gx), Mx && "" !== zx && Ox.isFriend(zx) && bx.push({
        kind: "rank",
        rank: jx
      }), "number" === typeof xx.Wt && bx.push({
        kind: "text",
        text: ` ${xx.Wt}m`,
        size: tx.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const mx = Wx ? (0, tx.i)(Wx, tx.d.DEFAULT_SUBTITLE_FONT_SIZE, Ox) : null,
        sx = "string" === typeof Dx.backgroundColor ? Dx.backgroundColor : "#22283b",
        nx = "string" === typeof Dx.subtitleBackgroundColor ? Dx.subtitleBackgroundColor : "#1a1e2d",
        lx = Nx(Dx.healthbar),
        ex = Nx(Dx.border),
        px = Array.isArray(xx.effects) ? xx.effects.filter((xx => "string" === typeof xx && Ax.has(xx))) : [],
        Ex = "number" === typeof xx.health ? Math.max(0, Math.min(1, xx.health)) : null,
        Rx = (0, tx.g)(bx, Hx, Ox),
        Ux = (0, tx.g)(null !== mx && void 0 !== mx ? mx : [], Hx, Ox),
        qx = {
          width: tx.d.EFFECT_ICON_SIZE * px.length,
          height: px.length > 0 ? tx.d.EFFECT_ICON_SIZE : 0
        },
        Lx = ex && ax(ex, "nametag") ? Px(ex) : 0,
        Vx = fx(null === lx || void 0 === lx ? void 0 : lx.height, Sx),
        wx = ex && ax(ex, "healthbar") ? Px(ex) : 0,
        Bx = "never" === (null !== (cx = null === lx || void 0 === lx ? void 0 : lx.display) && void 0 !== cx ? cx : "onDamage") ? 0 : Vx + wx,
        Zx = Math.max(qx.height, Lx),
        gx = Math.max(tx.d.VERTICAL_PADDING, Bx, Lx);
      let Cx = Math.max(Rx.width, Ux.width, qx.width);
      if (ex) {
        const xx = Px(ex) + tx.d.HORIZONTAL_PADDING / 2;
        Cx = Math.max(Cx, Math.max(Rx.width, Ux.width) + tx.d.HORIZONTAL_PADDING + 2 * xx)
      }
      const kx = Rx.height + Ux.height + Zx + gx,
        yx = Rx.width + tx.d.HORIZONTAL_PADDING,
        vx = Ux.width + tx.d.HORIZONTAL_PADDING,
        xH = Math.max(yx, vx),
        HH = (Cx - xH) / 2,
        OH = Math.max(qx.height, Lx);
      return {
        width: Cx,
        height: kx,
        draw: xx => {
          const Hx = [];
          if (xx.fillStyle = sx, xx.fillRect(HH, OH, xH, Rx.height), (0, tx.r)(bx, (Cx - yx) / 2 + tx.d.HORIZONTAL_PADDING / 2, OH, Rx.height, xx, Ox, Hx), mx) {
            const rx = OH + Rx.height;
            xx.fillStyle = nx, xx.fillRect(HH, rx, xH, Ux.height), (0, tx.r)(mx, (Cx - vx) / 2 + tx.d.HORIZONTAL_PADDING / 2, rx, Ux.height, xx, Ox, Hx)
          }
          let rx = null;
          if (null !== Ex) {
            const Hx = kx - Vx - wx;
            null !== lx && void 0 !== lx && lx.backgroundColour && (xx.fillStyle = lx.backgroundColour, xx.fillRect(HH, Hx, xH, Vx)), xx.fillStyle = function(xx, Hx) {
              const Ox = null === xx || void 0 === xx ? void 0 : xx.foregroundColour;
              if ("string" === typeof Ox) return Ox;
              const rx = [...Array.isArray(Ox) && Ox.length > 0 ? Ox : ix].sort(((xx, Hx) => xx.healthFraction - Hx.healthFraction)),
                Kx = rx.find((xx => Hx <= xx.healthFraction));
              return (null !== Kx && void 0 !== Kx ? Kx : rx[rx.length - 1]).colour
            }(lx, Ex), xx.fillRect(HH, Hx, Math.round(xH * Ex), Vx), rx = {
              x: HH,
              y: Hx,
              width: xH,
              height: Vx
            }
          }
          if (ex) {
            const Hx = [];
            ax(ex, "nametag") && Hx.push({
              x: HH,
              y: OH,
              width: xH,
              height: Rx.height + (mx ? Ux.height : 0)
            }), rx && ax(ex, "healthbar") && Hx.push(rx), Hx.length > 0 && function(xx, Hx, Ox) {
              const rx = Tx(Hx),
                Kx = rx / 2,
                hx = xx => xx.width > 0 && xx.height > 0,
                cx = Ox.map((xx => ({
                  x: xx.x + Kx,
                  y: xx.y + Kx,
                  width: xx.width - rx,
                  height: xx.height - rx
                }))).filter(hx);
              if (0 === cx.length) return;
              const Jx = Hx => {
                const Ox = Hx.filter(hx);
                if (0 !== Ox.length) {
                  xx.beginPath();
                  for (const Hx of Ox) xx.rect(Hx.x, Hx.y, Hx.width, Hx.height);
                  xx.stroke()
                }
              };
              if (xx.save(), xx.strokeStyle = Hx.colour, xx.lineWidth = rx, xx.lineJoin = "round", "glow" === Hx.style) xx.shadowColor = Hx.colour, xx.shadowBlur = rx * ox, Jx(cx), Jx(cx);
              else if ("double" === Hx.style) {
                Jx(cx);
                const xx = rx + 2;
                Jx(cx.map((Hx => ({
                  x: Hx.x + xx,
                  y: Hx.y + xx,
                  width: Hx.width - 2 * xx,
                  height: Hx.height - 2 * xx
                }))))
              } else Jx(cx);
              xx.restore()
            }(xx, ex, Hx)
          }(0, tx.k)(Hx, xx);
          for (let Kx = 0; Kx < px.length; Kx++) {
            const Hx = Ox.effectImage(px[Kx]);
            Hx && (xx.imageSmoothingEnabled = !1, xx.drawImage(Hx, 5 + Ix * Kx, 5, Xx, Xx))
          }
        }
      }
    }
  },
  38311: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      g: () => fx,
      i: () => Xx,
      k: () => Px,
      n: () => ax,
      r: () => Tx,
      u: () => Sx,
      w: () => ox
    });
    var rx = Ox(716),
      Kx = Ox(390);
    const hx = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      cx = 41;

    function Jx(xx) {
      return `bolder ${xx}px 'Jetbrains Mono'`
    }

    function tx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function Sx(xx, Hx) {
      const Ox = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
      return Number.isFinite(Ox) && Ox > 0 ? Ox : Hx
    }

    function Dx(xx) {
      return tx(xx) ? xx : void 0
    }

    function ox(xx) {
      const Hx = "number" === typeof xx ? rx.s[xx] : xx;
      return "string" === typeof Hx && Object.hasOwn(rx.i, Hx) ? rx.i[Hx] : void 0
    }

    function ix(xx, Hx) {
      return "string" === typeof xx ? xx : tx(xx) ? "string" === typeof xx.translationKey ? Hx.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? Hx.shownPlayerName(xx.entityName) : "" : void 0 === xx || null === xx ? "" : String(xx)
    }

    function Xx(xx, Hx, Ox, rx) {
      if (!Array.isArray(xx)) return [];
      const cx = [];
      for (const Ix of xx) {
        var Jx, ox;
        if (tx(Ix) && "chatTag" in Ix) {
          cx.push({
            kind: "rank",
            rank: Ix
          });
          continue
        }
        if (tx(Ix) && "icon" in Ix && !("mainRGB" in Ix)) {
          var Xx;
          cx.push({
            kind: "icon",
            icon: String(Ix.icon),
            size: Sx(null === (Xx = Dx(Ix.style)) || void 0 === Xx ? void 0 : Xx.fontSize, hx.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (tx(Ix) && (0, Kx.xb)(Ix)) {
          cx.push({
            kind: "text",
            text: "",
            size: Hx,
            colour: rx
          });
          continue
        }
        let xx, jx;
        tx(Ix) && (0, Kx.tb)(Ix) ? (xx = Ox.keyBindingText(String(Ix.action)), jx = Dx(Ix.style)) : tx(Ix) && "str" in Ix ? (xx = Ix.str, jx = Dx(Ix.style)) : xx = Ix;
        const Nx = Sx(null === (Jx = jx) || void 0 === Jx ? void 0 : Jx.fontSize, Hx),
          Ax = null !== (ox = (0, Kx.Ub)(jx)) && void 0 !== ox ? ox : rx;
        if (tx(xx) && "string" === typeof xx.translationKey) {
          const Hx = Ox.translate(xx.translationKey, xx.params);
          if (Hx.some((xx => "string" !== typeof xx))) {
            for (const xx of Hx) cx.push("string" === typeof xx ? {
              kind: "text",
              text: xx,
              size: Nx,
              colour: Ax
            } : {
              kind: "icon",
              icon: xx.icon,
              size: Nx
            });
            continue
          }
        }
        cx.push({
          kind: "text",
          text: ix(xx, Ox),
          size: Nx,
          colour: Ax
        })
      }
      return cx
    }

    function Ix(xx) {
      return void 0 !== xx && "rank" !== xx.kind
    }

    function jx(xx, Hx) {
      const Ox = Ix(xx),
        rx = Ix(Hx);
      return void 0 === xx && !rx || !Ox && void 0 === Hx ? 0 : Ox !== rx ? .5 * hx.HORIZONTAL_PADDING : 0
    }

    function Nx(xx) {
      return "rank" === xx.kind ? hx.DEFAULT_FONT_SIZE : xx.size
    }

    function Ax(xx, Hx, Ox) {
      return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? function(xx, Hx) {
        const Ox = Hx.rankIcon(xx.rank.icon);
        return Ox ? cx * (Ox.width / Ox.height) : cx
      }(xx, Ox) + hx.HORIZONTAL_PADDING : (Ox.glyphsShown(xx.text), Hx.font = Jx(xx.size), Hx.measureText(xx.text).width)
    }

    function fx(xx, Hx, Ox) {
      if (0 === xx.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let rx = 0;
      for (const hx of xx) rx = Math.max(rx, Nx(hx));
      const Kx = [];
      let cx = jx(void 0, xx[0]);
      for (let hx = 0; hx < xx.length; hx++) {
        const rx = cx;
        cx += Ax(xx[hx], Hx, Ox), cx += jx(xx[hx], xx[hx + 1]), Kx.push({
          x: rx,
          width: cx - rx
        })
      }
      return {
        width: cx,
        height: rx + hx.VERTICAL_PADDING,
        sizes: Kx
      }
    }

    function Tx(xx, Hx, Ox, rx, Kx, hx, cx) {
      Hx += jx(void 0, xx[0]);
      for (let Jx = 0; Jx < xx.length; Jx++) {
        const tx = ax(xx[Jx], Hx, Ox, rx, Kx, hx, cx);
        Hx += 0 === tx ? 0 : tx + jx(xx[Jx], xx[Jx + 1])
      }
    }

    function ax(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
      var ox;
      if ("icon" === xx.kind) {
        const rx = tx.iconImage(xx.icon);
        return rx && Sx.push({
          image: rx,
          x: Hx,
          y: Ox + hx.VERTICAL_PADDING / 2,
          size: xx.size
        }), xx.size
      }
      if ("rank" === xx.kind) {
        const Jx = null !== Dx && void 0 !== Dx ? Dx : Ax(xx, Kx, tx);
        return function(xx, Hx, Ox, rx, Kx, Jx, tx) {
          var Sx, Dx;
          const {
            rank: ox
          } = xx;
          Jx.fillStyle = ox.mainRGB, Jx.fillRect(Hx, Ox, rx, Kx);
          const ix = tx.rankIcon(ox.icon);
          if (!ix) return;
          const Xx = cx / ix.height,
            Ix = Hx + (rx - ix.width * Xx) / 2,
            jx = Ox + (Kx - cx) / 2,
            Nx = new Path2D(ix.path),
            Ax = hx.TEXT_SHADOW_WIDTH,
            fx = (null === (Sx = ox.nameTag) || void 0 === Sx ? void 0 : Sx.iconShadowRGB) || "black";
          for (const hx of [-1, 1])
            for (const xx of [-1, 1]) zx(Jx, Nx, Ix + Ax * hx, jx + Ax * xx, Xx, fx);
          zx(Jx, Nx, Ix, jx, Xx, (null === (Dx = ox.nameTag) || void 0 === Dx ? void 0 : Dx.iconRGB) || "white")
        }(xx, Hx, Ox, Jx, rx, Kx, tx), Jx
      }
      if (0 === xx.text.length) return 0;
      const ix = Jx(xx.size);
      Kx.font = ix;
      const Xx = null !== Dx && void 0 !== Dx ? Dx : Kx.measureText(xx.text).width;
      return function(xx, Hx, Ox, rx, Kx, cx) {
        const Jx = hx.TEXT_SHADOW_WIDTH;
        cx.font = rx, cx.fillStyle = "black";
        for (const hx of [-1, 1])
          for (const rx of [-1, 1]) cx.fillText(xx, Hx + Jx * hx, Ox + Jx * rx);
        cx.fillStyle = Kx, cx.fillText(xx, Hx, Ox)
      }(xx.text, Hx, Ox + rx - hx.VERTICAL_PADDING + 5, ix, null !== (ox = xx.colour) && void 0 !== ox ? ox : "white", Kx), Xx
    }

    function Px(xx, Hx) {
      for (const {
          image: Ox,
          x: rx,
          y: Kx,
          size: hx
        }
        of xx) Hx.imageSmoothingEnabled = !1, Hx.drawImage(Ox, rx, Kx, hx, hx)
    }

    function zx(xx, Hx, Ox, rx, Kx, hx) {
      xx.save(), xx.translate(Ox, rx), xx.scale(Kx, Kx), xx.fillStyle = hx, xx.fill(Hx), xx.restore()
    }
  },
  38395: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => gx,
      g: () => HH,
      j: () => Lx,
      n: () => wx,
      r: () => Bx,
      v: () => Zx,
      z: () => KH,
      B: () => Vx,
      F: () => Ux
    });
    var rx = Ox(5566),
      Kx = Ox(5591),
      hx = Ox(35985),
      cx = Ox(4787),
      Jx = Ox(4778),
      tx = Ox(1652),
      Sx = Ox(38304),
      Dx = Ox(99),
      ox = Ox(1444),
      ix = Ox(38324),
      Xx = Ox(38403),
      Ix = Ox(38412),
      jx = Ox(9606),
      Nx = Ox(9053),
      Ax = Ox(9225),
      fx = Ox(9332),
      Tx = Ox(9471),
      ax = Ox(9490);
    const Px = {
      youtube: jx.h,
      "person-military-pointing": Nx.f,
      sparkle: Ax.e,
      user: fx.e,
      wrench: Tx.d,
      zap: ax.c,
      ...ix.d
    };

    function zx(xx) {
      const [Hx, Ox, , , rx] = xx.icon;
      return {
        width: Hx,
        height: Ox,
        path: "string" === typeof rx ? rx : rx.join(" ")
      }
    }
    const Wx = new Map(Object.entries(Px).map((xx => {
      let [Hx, Ox] = xx;
      return [Hx, zx(Ox)]
    })));
    let Yx = !1;
    const Fx = new Set;
    var ux = Ox(38424);
    const dx = "Jetbrains Mono",
      Gx = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      bx = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Mx(xx) {
      return xx.split(",").map((xx => {
        const [Hx, Ox = Hx] = xx.slice(2).split("-");
        return [parseInt(Hx, 16), parseInt(Ox, 16)]
      }))
    }
    const Qx = {
        latin: Mx(Gx),
        rest: Mx(bx)
      },
      mx = new RegExp(`[${Qx.rest.map((xx=>{let[Hx,Ox]=xx;return`\\u{${Hx.toString(16)}}-\\u{${Ox.toString(16)}}`})).join("")}]`, "u");

    function sx(xx) {
      return Hx => {
        console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Hx)
      }
    }
    const nx = 397,
      lx = 1,
      ex = {
        translate: xx => [xx],
        keyBindingText: xx => xx,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let px = null,
      Ex = 0,
      Rx = "none";

    function Ux() {
      return Ex
    }
    const qx = new Set;

    function Lx(xx) {
      return qx.add(xx), () => {
        qx.delete(xx)
      }
    }

    function Vx() {
      Ex++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Rx = "all" : "none" === Rx && (Rx = "notBoards");
      for (const xx of qx) xx()
    }(0, ix.l)((() => {
      Vx(!1)
    })), (0, tx.o)((() => {
      (function() {
        const xx = Yx;
        return Yx = !1, xx
      })() && Vx(!1)
    }));
    const wx = new class {
      constructor(xx) {
        this.loaded = xx, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(dx, `url(${(0,ux.f)()}) format("woff2")`, {
            unicodeRange: Gx
          }).load().then((xx => {
            document.fonts.add(xx), this.loaded()
          }), sx("Latin"));
          const xx = new FontFace(dx, `url(${(0,ux.i)()}) format("woff2")`, {
            unicodeRange: bx,
            display: "swap"
          });
          document.fonts.add(xx), xx.loaded.then((() => {
            this.loaded()
          }), sx("rest")), this.rest = xx, this.restWanted && xx.load()
        }
        return this.latin
      }
      loadRest() {
        var xx;
        this.restWanted || (this.restWanted = !0, null === (xx = this.rest) || void 0 === xx || xx.load())
      }
      async untilLoadedFor(xx) {
        await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${dx}'`, xx).catch((Hx => {
          console.warn("[bloxd-wasm-client] the text font did not load for", xx, Hx)
        }))
      }
      loadFor(xx) {
        !this.restWanted && mx.test(xx) && this.loadRest()
      }
    }(Vx);

    function Bx(xx) {
      Object.assign(ex, xx), ex.loadsFontRest && wx.loadRest(), Vx(!1)
    }

    function Zx(xx) {
      xx !== px && (px = xx, Vx())
    }

    function gx(xx) {
      if ("none" === Rx || null === xx) return;
      xx(nx, "all" === Rx ? 0 : lx, new Uint8Array(0)) && (Rx = "none")
    }
    const Cx = new Map,
      kx = new Map;

    function yx(xx, Hx, Ox) {
      var rx;
      const Kx = Ox ? `${xx}#${Ox.join(",")}` : xx,
        hx = Cx.get(Kx);
      if (hx) return hx.image;
      const cx = {
        image: null !== (rx = kx.get(Kx)) && void 0 !== rx ? rx : null
      };
      return Cx.set(Kx, cx), Hx().then((async xx => {
        if (null === xx) return null;
        const Hx = new Image;
        Hx.crossOrigin = "anonymous", Hx.src = xx, await Hx.decode();
        const rx = await createImageBitmap(Hx);
        if (!Ox) return rx;
        try {
          return function(xx, Hx) {
            let [Ox, rx, Kx] = Hx;
            const hx = (0, Sx.f)(xx.width, xx.height),
              {
                canvas: cx
              } = hx;
            return hx.drawImage(xx, 0, 0), hx.globalCompositeOperation = "multiply", hx.fillStyle = `rgb(${Ox}, ${rx}, ${Kx})`, hx.fillRect(0, 0, cx.width, cx.height), hx.globalCompositeOperation = "destination-in", hx.drawImage(xx, 0, 0), cx
          }(rx, Ox)
        } finally {
          rx.close()
        }
      })).then((xx => {
        Cx.get(Kx) === cx && kx.delete(Kx), xx !== cx.image && (cx.image = xx, Vx(!1))
      }), (Hx => {
        console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, Hx), Cx.get(Kx) === cx && (Cx.delete(Kx), kx.delete(Kx), null !== cx.image && Vx(!1))
      })), cx.image
    }(0, Xx.b)((() => {
      kx.clear();
      for (const [xx, {
          image: Hx
        }] of Cx) null !== Hx && kx.set(xx, Hx);
      Cx.clear(), Vx(!1)
    }));
    const vx = new Set(rx.e),
      xH = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function HH() {
      (0, Ix.e)().catch((() => {}))
    }

    function OH(xx) {
      return vx.has(xx) ? yx(`icon:${xx}`, (async () => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, Xx.h)()) || void 0 === Ox ? void 0 : Ox.textureUrl(xx)) && void 0 !== Hx ? Hx : (await (0, Ix.c)()).ingameIconUrl(xx)
      })) : null
    }
    let rH = "unasked";
    const KH = {
      get canSeeRealPlayerNames() {
        return Dx.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Dx.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return px
      },
      shownPlayerName: xx => (0, ox.f)(xx, ex.hiddenNames),
      translate: (xx, Hx) => {
        const Ox = "object" === typeof Hx && null !== Hx ? Hx : void 0;
        return ex.translate(xx, (0, ox.h)(Ox, ex.hiddenNames))
      },
      keyBindingText: xx => ex.keyBindingText(xx),
      isFriend: xx => ex.isFriend(xx, ex.hiddenNames),
      iconImage: function(xx) {
        if (vx.has(xx)) return OH(xx);
        if ("unasked" === rH && (rH = "loading", (0, Jx.e)().then((() => {
            rH = "in", Vx(!1)
          }), (xx => {
            rH = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", xx)
          }))), "in" !== rH) return null;
        const Hx = (0, cx.e)(xx),
          Ox = void 0 === Hx ? void 0 : (0, hx.itemTypeNameOf)(Hx);
        if ("Gun" === Ox) return null;
        const rx = (0, Jx.b)(xx),
          tx = void 0 !== Ox && xH.has(Ox);
        if (tx && void 0 === rx) return null;
        const Sx = void 0 !== Hx && "GrayscaleArmour" === (0, hx.itemTypeOf)(Hx) || Object.hasOwn(Kx.d, xx),
          Dx = null !== rx && void 0 !== rx ? rx : xx;
        return yx(tx ? `block:${Dx}` : `item:${Dx}`, (async () => {
          var xx, Hx;
          const Ox = (0, Xx.h)(),
            rx = await (0, Ix.e)();
          return null !== (xx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.textureUrl(Dx)) && void 0 !== Hx ? Hx : rx.itemSpriteUrl(Dx)) && void 0 !== xx ? xx : tx ? null : rx.notFoundUrl()
        }), Sx ? (0, Kx.g)(xx) : void 0)
      },
      effectImage: OH,
      rankIcon: function(xx) {
        const Hx = Wx.get(xx);
        if (Hx) return Hx;
        const Ox = (0, tx.e)(xx, (0, tx.g)(xx));
        if (!Ox) return (0, tx.f)("brands") && (0, tx.f)("solid") ? Fx.has(xx) || (Fx.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Yx = !0, null;
        const rx = zx(Ox);
        return Wx.set(xx, rx), rx
      },
      glyphsShown: xx => {
        wx.loadFor(xx)
      }
    }
  },
  38302: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      g: () => Rx,
      i: () => bx,
      m: () => mx
    });
    var rx = Ox(38383),
      Kx = Ox(38304),
      hx = Ox(38309),
      cx = Ox(38311);

    function Jx(xx, Hx, Ox) {
      const rx = "object" === typeof xx && null !== xx ? xx : {},
        Kx = function(xx, Hx, Ox) {
          if (!Array.isArray(xx) || 0 === xx.length) return [];
          const rx = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Jx of (0, cx.i)(xx, cx.d.DEFAULT_FONT_SIZE, Ox)) {
            if ("text" !== Jx.kind) {
              rx[rx.length - 1].items.push({
                content: Jx,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Jx.text.length) continue;
            const xx = rx[rx.length - 1].items.reduce(((xx, Hx) => xx + ("text" === Hx.content.kind ? (0, hx.e)(Hx.content.text) : Hx.chars)), 0);
            (0, hx.h)(Jx.text, xx).forEach(((xx, Hx) => {
              Hx > 0 && rx.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), xx.length > 0 && rx[rx.length - 1].items.push({
                content: {
                  ...Jx,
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
          let Kx = cx.d.VERTICAL_PADDING / 2;
          for (const hx of rx) {
            if (0 === hx.items.length) continue;
            const {
              width: xx,
              height: rx,
              sizes: Jx
            } = (0, cx.g)(hx.items.map((xx => xx.content)), Hx, Ox);
            hx.items.forEach(((xx, Hx) => {
              xx.size = Jx[Hx]
            })), hx.width = xx, hx.height = rx, hx.y = Kx, Kx += rx + cx.d.LINE_SPACING
          }
          return rx
        }(rx.content, Hx, Ox);
      let Jx = 0,
        tx = cx.d.VERTICAL_PADDING,
        Sx = 0;
      for (const hx of Kx) {
        Jx = Math.max(Jx, hx.width + 2 * cx.d.HORIZONTAL_PADDING), tx += hx.height + cx.d.LINE_SPACING;
        for (const xx of hx.items) Sx += xx.chars
      }
      const Dx = "string" === typeof rx.backgroundColor ? rx.backgroundColor : "#22283b";
      return {
        width: Jx,
        height: tx,
        chars: Sx,
        draw: (xx, Hx) => {
          const rx = [];
          if (xx.fillStyle = Dx, xx.fillRect(0, 0, Jx, tx), null === Hx)
            for (const hx of Kx) hx.items.length > 0 && (0, cx.r)(hx.items.map((xx => xx.content)), 0, hx.y, hx.height, xx, Ox, rx);
          else {
            let hx = 0;
            for (const Jx of Kx)
              for (const Kx of Jx.items) {
                if (hx >= Hx) break;
                const tx = "text" === Kx.content.kind ? {
                  ...Kx.content,
                  text: Kx.content.text.substring(0, Hx - hx)
                } : Kx.content;
                (0, cx.n)(tx, Kx.size.x, Jx.y, Jx.height, xx, Ox, rx, Kx.size.width), hx += Kx.chars
              }
          }(0, cx.k)(rx, xx)
        }
      }
    }
    var tx = Ox(38315),
      Sx = Ox(38380);
    const Dx = 256,
      ox = 1024,
      ix = {
        width: 1,
        height: 7 / 8
      };
    var Xx = Ox(38390);
    const Ix = {
      leaderboard: ""
    };
    var jx = Ox(38395);
    const Nx = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      Ax = 2048,
      fx = 256,
      Tx = 10,
      ax = 4,
      Px = 65536,
      zx = new TextDecoder;
    let Wx = jx.z,
      Yx = -1;
    const Fx = new Map,
      ux = new Map;
    let dx = 0;
    const Gx = new TextEncoder;

    function bx(xx, Hx) {
      const Ox = Gx.encode(JSON.stringify(Hx)),
        rx = new Uint8Array(Ox.length + 1);
      return rx[0] = xx, rx.set(Ox, 1), rx
    }
    const Mx = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Wt: null,
        hideNameSeed: null
      },
      Qx = [bx(Nx.Nametag, Mx), bx(Nx.Nametag, {
        ...Mx,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), bx(Nx.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...rx.b.map(((xx, Hx) => bx(Nx.Board, {
        shared: {
          text: "Ag",
          textSize: Hx
        },
        w: 0,
        h: 0
      })))];

    function mx(xx) {
      jx.n.load().then((() => {
        if (xx()) return;
        const Hx = (0, Kx.f)(1, 1, {
          willReadFrequently: !0
        });
        var Ox;
        Hx && (Ox = Hx.canvas, Qx.map((xx => Rx(xx, Ox))))
      }))
    }
    let sx = jx.F;

    function nx() {
      Fx.clear(), ux.clear()
    }

    function lx(xx, Hx) {
      const Ox = xx.get(Hx);
      return void 0 !== Ox && (xx.delete(Hx), xx.set(Hx, Ox)), Ox
    }

    function ex(xx, Hx, Ox) {
      xx.set(Hx, Ox), xx.size > fx && xx.delete(xx.keys().next().value)
    }

    function px(xx, Hx, Ox) {
      if (xx === Nx.Nametag) {
        let xx = lx(Fx, Hx);
        return void 0 === xx && (xx = (0, tx.c)(JSON.parse(Hx), Ox, Wx), ex(Fx, Hx, xx)), xx
      }
      if (xx === Nx.MultilineText) {
        var Kx;
        const xx = JSON.parse(Hx),
          rx = JSON.stringify(null !== (Kx = xx.box) && void 0 !== Kx ? Kx : null),
          hx = "number" === typeof xx.shown ? xx.shown : null;
        let cx = lx(ux, rx);
        void 0 === cx && (cx = Jx(xx.box, Ox, Wx), ex(ux, rx, cx));
        const tx = null === hx ? null : Math.min(Math.max(0, Math.floor(hx)), cx.chars),
          Sx = cx;
        return {
          width: Sx.width,
          height: Sx.height,
          draw: xx => {
            Sx.draw(xx, tx)
          }
        }
      }
      if (xx === Nx.Board) return function(xx, Hx) {
        var Ox;
        if (!Hx.canSeePlayerWrittenText) return null;
        const {
          shared: Kx,
          w: hx = 0,
          h: cx = 0
        } = xx, Jx = !hx;
        let tx;
        if (Jx) {
          var Xx, Ix;
          tx = null !== (Xx = null === Kx || void 0 === Kx || null === (Ix = Kx.text) || void 0 === Ix ? void 0 : Ix.toString()) && void 0 !== Xx ? Xx : ""
        } else {
          if ("string" !== typeof(null === Kx || void 0 === Kx ? void 0 : Kx.text)) return null;
          tx = Kx.text
        }
        if ("" === tx.trim()) return null;
        const jx = null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.textSize) && void 0 !== Ox ? Ox : 0,
          Nx = rx.b[jx].ingameFontSize;
        let Ax = ix,
          fx = Dx;
        Jx || (tx = (0, rx.n)(tx, jx, hx, cx), Ax = (0, rx.u)(hx, cx), fx = Math.min(Dx, ox / Math.max(Ax.width, Ax.height)));
        const Tx = Math.round(fx * Ax.width),
          ax = Math.round(fx * Ax.height),
          Px = fx / Dx;
        return {
          width: Tx,
          height: ax,
          draw: xx => {
            Sx.d.fontSize = Nx * Px, Sx.d.fontWeight = "bold", Sx.d.font = "'Jetbrains Mono', monospace", Sx.d.drawText(xx, tx, 0, (-10 - 7 * jx) * Px, Tx, ax)
          }
        }
      }(JSON.parse(Hx), Wx);
      if (xx === Nx.Leaderboard) return function(xx, Hx, Ox) {
        var rx;
        const Kx = (0, Xx.j)(xx.opts, Ix),
          hx = (0, Xx.g)(Kx, Ox),
          cx = {
            top: (0, Xx.i)(Kx, (0, Xx.m)(xx.top)),
            around: null !== (rx = xx.around) && void 0 !== rx ? rx : null,
            showPlayerText: Hx.canSeePlayerWrittenText,
            localPlayerDbId: Hx.localPlayerDbId
          };
        return {
          width: hx.pixelWidth,
          height: hx.pixelHeight,
          draw: xx => {
            const {
              a: Hx,
              d: Ox
            } = xx.getTransform();
            (0, Xx.d)(xx, Math.round(hx.pixelWidth * Hx), Math.round(hx.pixelHeight * Ox), hx, Kx, cx)
          }
        }
      }(JSON.parse(Hx), Wx, Ax);
      throw new Error(`unknown text plane kind ${xx}`)
    }
    const Ex = 2 ** Math.floor(Math.log2(Ax));

    function Rx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (xx.length < 2) return [0, 0];
        const hx = (0, Kx.e)(Hx);
        if (!hx) return [0, 0];
        const cx = sx();
        cx !== Yx && (Yx = cx, nx());
        const [Jx] = xx, tx = zx.decode(xx.subarray(1));
        let Sx;
        Jx !== Nx.Board && Jx !== Nx.Leaderboard || !Wx.canSeePlayerWrittenText || Wx.glyphsShown(tx), hx.save();
        try {
          Sx = px(Jx, tx, hx)
        } finally {
          hx.restore()
        }
        if (null === Sx || !(Sx.width > 0 && Sx.height > 0)) return [0, 0];
        const Dx = Math.min(1, Ax / Sx.width, Ax / Sx.height),
          ox = xx => rx ? function(xx) {
            const Hx = 2 ** Math.ceil(Math.log2(xx));
            return Math.min(Ex, Hx - xx > xx - Hx / 2 ? Hx / 2 : Hx)
          }(xx) : Math.min(Ax, Math.ceil(xx * Dx)),
          [ix, Xx] = [ox(Sx.width), ox(Sx.height)];
        ! function(xx, Hx, Ox, rx, Kx) {
          const hx = Math.max(xx.width, Ox),
            cx = Math.max(xx.height, rx),
            Jx = Kx || hx * cx > Math.max(ax * Ox * rx, Px),
            [tx, Sx] = Jx ? [Ox, rx] : [hx, cx];
          tx === xx.width && Sx === xx.height ? Hx.clearRect(0, 0, tx, Sx) : (xx.width = tx, xx.height = Sx)
        }(Hx, hx, ix, Xx, Ox), hx.save();
        try {
          const [xx, Hx] = rx ? [ix / Sx.width, Xx / Sx.height] : [Dx, Dx];
          1 === xx && 1 === Hx || hx.scale(xx, Hx), Sx.draw(hx)
        } finally {
          hx.restore()
        }
        return [ix, Xx]
      } catch (hx) {
        ! function(xx, Hx) {
          dx < Tx && (dx++, console.warn(`[bloxd-wasm-client] ${xx}`, Hx))
        }("could not raster a text plane", hx);
        try {
          Hx.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);