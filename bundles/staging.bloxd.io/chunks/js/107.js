export const id = 107;
export const ids = [107];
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
  },
  39806: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    const Kx = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39810: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => zx,
      i: () => yx,
      k: () => Mx
    });
    var Kx = Hx(39890),
      rx = Hx(7055),
      vx = Hx(2888),
      Bx = Hx(39819);
    const ox = 32;

    function fx(xx) {
      return Array.from(xx).length
    }

    function cx(xx) {
      const Ex = [""];
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Kx = "";
      const rx = () => {
        Ex.push(""), Hx = 0, Kx = ""
      };
      for (const vx of xx.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(vx)) rx();
        else if (/^\s+$/.test(vx)) Kx += vx;
      else if (vx.length > 0) {
        const xx = Array.from(vx);
        Hx > 0 && Hx + Kx.length + xx.length > ox && rx(), Ex[Ex.length - 1] += Kx, Hx += Kx.length, Kx = "";
        for (const Kx of xx) Hx >= ox && rx(), Ex[Ex.length - 1] += Kx, Hx++
      }
      return Ex[Ex.length - 1] += Kx, Ex
    }
    var Tx = Hx(39822);

    function px(xx, Ex, Hx) {
      const Kx = "object" === typeof xx && null !== xx ? xx : {},
        rx = function(xx, Ex, Hx) {
          if (!Array.isArray(xx) || 0 === xx.length) return [];
          const Kx = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const vx of (0, Tx.d)(xx, Tx.b.DEFAULT_FONT_SIZE, Hx)) {
            if ("text" !== vx.kind) {
              Kx[Kx.length - 1].items.push({
                content: vx,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === vx.text.length) continue;
            const xx = Kx[Kx.length - 1].items.reduce(((xx, Ex) => xx + ("text" === Ex.content.kind ? fx(Ex.content.text) : Ex.chars)), 0);
            cx(vx.text, xx).forEach(((xx, Ex) => {
              Ex > 0 && Kx.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), xx.length > 0 && Kx[Kx.length - 1].items.push({
                content: {
                  ...vx,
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
          let rx = Tx.b.VERTICAL_PADDING / 2;
          for (const vx of Kx) {
            if (0 === vx.items.length) continue;
            const {
              width: xx,
              height: Kx,
              sizes: Bx
            } = (0, Tx.c)(vx.items.map((xx => xx.content)), Ex, Hx);
            vx.items.forEach(((xx, Ex) => {
              xx.size = Bx[Ex]
            })), vx.width = xx, vx.height = Kx, vx.y = rx, rx += Kx + Tx.b.LINE_SPACING
          }
          return Kx
        }(Kx.content, Ex, Hx);
      let vx = 0,
        Bx = Tx.b.VERTICAL_PADDING,
        ox = 0;
      for (const fx of rx) {
        vx = Math.max(vx, fx.width + 2 * Tx.b.HORIZONTAL_PADDING), Bx += fx.height + Tx.b.LINE_SPACING;
        for (const xx of fx.items) ox += xx.chars
      }
      const px = "string" === typeof Kx.backgroundColor ? Kx.backgroundColor : "#22283b";
      return {
        width: vx,
        height: Bx,
        chars: ox,
        draw: (xx, Ex) => {
          const Kx = [];
          if (xx.fillStyle = px, xx.fillRect(0, 0, vx, Bx), null === Ex)
            for (const vx of rx) vx.items.length > 0 && (0, Tx.m)(vx.items.map((xx => xx.content)), 0, vx.y, vx.height, xx, Hx, Kx);
          else {
            let vx = 0;
            for (const Bx of rx)
              for (const rx of Bx.items) {
                if (vx >= Ex) break;
                const ox = "text" === rx.content.kind ? {
                  ...rx.content,
                  text: rx.content.text.substring(0, Ex - vx)
                } : rx.content;
                (0, Tx.j)(ox, rx.size.x, Bx.y, Bx.height, xx, Hx, Kx, rx.size.width), vx += rx.chars
              }
          }(0, Tx.g)(Kx, xx)
        }
      }
    }
    var hx = Hx(39830),
      Px = Hx(444);

    function Zx(xx) {
      const Ex = /(\d*\.?\d+)px/.exec(xx);
      return Ex ? Number(Ex[1]) : null
    }

    function jx(xx) {
      return xx.split(/[\s,]+/).pop()
    }
    let Yx = !1;
    const Sx = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(xx, Ex, Kx, rx, vx, Bx) {
          if (vx <= 0 || Bx <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: ox,
            fontVariant: fx,
            fontWeight: cx,
            fontSize: Tx,
            font: px
          } = this, hx = [ox, fx, cx, `${Tx}px`, px].filter(Boolean).join(" "), Px = [
            [cx, `${Tx}px`, jx(px)].filter(Boolean).join(" "), `${Tx}px sans-serif`
          ], Sx = xx.font, dx = function(xx, Ex, Hx) {
            for (const Kx of Ex) {
              xx.font = Kx;
              const Ex = Zx(xx.font),
                rx = jx(Kx);
              if (null !== Ex && Math.abs(Ex - Hx) <= .5 && xx.font.toLowerCase().includes(rx.toLowerCase())) return Kx
            }
            return null
          }(xx, [hx, ...Px], Tx);
          dx !== hx && function(xx, Ex, Kx) {
            Yx || (Yx = !0, Promise.resolve().then((() => Hx(1524))).then((Hx => {
              let {
                QG: rx
              } = Hx;
              rx(new Error("A canvas didn't take canvasTxt's font"), {
                font: xx,
                Ap: Ex,
                drawnWith: null !== Kx && void 0 !== Kx ? Kx : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(hx, Sx, dx);
          const Gx = Zx(xx.font);
          if (null === dx && null !== Gx && Gx > 0) {
            const Hx = Tx / Gx;
            xx.save();
            try {
              return xx.scale(Hx, Hx), {
                height: this.drawLines(xx, Ex, Kx / Hx, rx / Hx, vx / Hx, Bx / Hx, Gx).height * Hx
              }
            } finally {
              xx.restore()
            }
          }
          return this.drawLines(xx, Ex, Kx, rx, vx, Bx, Tx)
        },
        drawLines: function(xx, Ex, Hx, Kx, rx, vx, Bx) {
          const ox = Hx + rx,
            fx = Kx + vx;
          let cx, Tx = Kx + vx / 2 + Bx / 2;
          "right" === this.align ? (cx = ox, xx.textAlign = "right") : "left" === this.align ? (cx = Hx, xx.textAlign = "left") : (cx = Hx + rx / 2, xx.textAlign = "center");
          for (const Px of Ex) {
            xx.measureText(Px).width >= rx && (Ex = Ex.replace(Px, ""))
          }
          Ex = (0, Px.M)(Ex);
          const px = [],
            hx = Ex.split("\n"),
            Zx = this.justify ? xx.measureText("\u200a").width : 0;
          hx.forEach((Ex => {
            let Hx = xx.measureText(Ex).width;
            if (Hx <= rx) px.push(Ex);
            else {
              let Kx = Ex;
              const vx = rx;
              let Bx, ox, fx;
              for (Hx = xx.measureText(Kx).width; Hx > vx;) {
                for (Bx = 0, ox = 0, fx = ""; ox < vx;) Bx++, fx = Kx.substr(0, Bx), ox = xx.measureText(fx).width;
                Bx--, fx = fx.substr(0, Bx);
                const Ex = Bx;
                if (" " !== Kx.substr(Bx, 1)) {
                  for (;
                    " " !== Kx.substr(Bx, 1) && 0 !== Bx;) Bx--;
                  0 === Bx && (Bx = Ex), fx = Kx.substr(0, Bx)
                }
                fx = this.justify ? this.justifyLine(xx, fx, Zx, "\u200a", rx) : fx, Kx = Kx.substr(Bx), Hx = xx.measureText(Kx).width, px.push(fx)
              }
              Hx > 0 && px.push(Kx)
            }
          }));
          const jx = this.lineHeight ? this.lineHeight : this.getTextHeight(xx, Ex),
            Yx = jx * (px.length - 1),
            Sx = Yx / 2;
          let dx = Kx;
          "top" === this.vAlign ? Tx = Kx + Bx : "bottom" === this.vAlign ? (Tx = fx - Yx, dx = fx) : (dx = Kx + vx / 2, Tx -= Sx), px.forEach((Ex => {
            Ex = Ex.trim(), xx.fillText(Ex, cx, Tx), Tx += jx
          })), this.debug && (xx.lineWidth = 3, xx.strokeStyle = "#00909e", xx.strokeRect(Hx, Kx, rx, vx), xx.lineWidth = 2, xx.strokeStyle = "#f6d743", xx.beginPath(), xx.moveTo(cx, Kx), xx.lineTo(cx, fx), xx.stroke(), xx.strokeStyle = "#ff6363", xx.beginPath(), xx.moveTo(Hx, dx), xx.lineTo(ox, dx), xx.stroke());
          return {
            height: Yx + jx
          }
        },
        getTextHeight: function(xx, Ex) {
          const Hx = xx.textBaseline;
          xx.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Kx
          } = xx.measureText(Ex);
          return xx.textBaseline = Hx, Kx
        },
        justifyLine: function(xx, Ex, Hx, Kx, rx) {
          const vx = Ex.trim(),
            Bx = xx.measureText(vx).width,
            ox = vx.split(/\s+/).length - 1,
            fx = Math.floor((rx - Bx) / Hx);
          if (ox <= 0 || fx <= 0) return vx;
          const cx = Math.floor(fx / ox);
          let Tx = fx - ox * cx,
            px = [];
          for (let hx = 0; hx < cx; hx++) px.push(Kx);
          px = px.join("");
          return vx.replace(/\s+/g, (xx => {
            const Ex = Tx > 0 ? px + Kx : px;
            return Tx--, xx + Ex
          }))
        }
      },
      dx = 256,
      Gx = 1024,
      ux = {
        width: 1,
        height: 7 / 8
      };
    var ax = Hx(7062);
    const Rx = {
      leaderboard: ""
    };
    var tx = Hx(39893),
      Ax = Hx(39806);
    const bx = 2048,
      Qx = 256,
      nx = 10,
      wx = 4,
      Dx = 65536,
      Fx = new TextDecoder;
    let Xx = tx.t,
      qx = -1;
    const gx = new Map,
      Vx = new Map;
    let Ix = 0;
    const lx = new TextEncoder;

    function yx(xx, Ex) {
      const Hx = lx.encode(JSON.stringify(Ex)),
        Kx = new Uint8Array(Hx.length + 1);
      return Kx[0] = xx, Kx.set(Hx, 1), Kx
    }
    const Ux = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        aB: null,
        hideNameSeed: null
      },
      kx = [yx(Ax.d.Nametag, Ux), yx(Ax.d.Nametag, {
        ...Ux,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), yx(Ax.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Kx.e.map(((xx, Ex) => yx(Ax.d.Board, {
        shared: {
          text: "Ag",
          textSize: Ex
        },
        w: 0,
        h: 0
      })))];

    function Mx(xx) {
      tx.j.load().then((() => {
        if (xx()) return;
        const Ex = "undefined" === typeof document ? (0, Bx.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Hx;
        Ex && (Hx = Ex.canvas, kx.map((xx => zx(xx, Hx))))
      }))
    }
    let Jx = tx.y;

    function ex() {
      gx.clear(), Vx.clear()
    }

    function mx(xx, Ex) {
      const Hx = xx.get(Ex);
      return void 0 !== Hx && (xx.delete(Ex), xx.set(Ex, Hx)), Hx
    }

    function Lx(xx, Ex, Hx) {
      xx.set(Ex, Hx), xx.size > Qx && xx.delete(xx.keys().next().value)
    }

    function Ox(xx, Ex, Hx) {
      if (xx === Ax.d.Nametag) {
        let xx = mx(gx, Ex);
        return void 0 === xx && (xx = (0, hx.d)(JSON.parse(Ex), Hx, Xx), Lx(gx, Ex, xx)), xx
      }
      if (xx === Ax.d.MultilineText) {
        var rx;
        const xx = JSON.parse(Ex),
          Kx = JSON.stringify(null !== (rx = xx.box) && void 0 !== rx ? rx : null),
          vx = "number" === typeof xx.shown ? xx.shown : null;
        let Bx = mx(Vx, Kx);
        void 0 === Bx && (Bx = px(xx.box, Hx, Xx), Lx(Vx, Kx, Bx));
        const ox = null === vx ? null : Math.min(Math.max(0, Math.floor(vx)), Bx.chars),
          fx = Bx;
        return {
          width: fx.width,
          height: fx.height,
          draw: xx => {
            fx.draw(xx, ox)
          }
        }
      }
      if (xx === Ax.d.Board) return function(xx, Ex) {
        var Hx;
        if (!Ex.canSeePlayerWrittenText) return null;
        const {
          shared: rx,
          w: vx = 0,
          h: Bx = 0
        } = xx, ox = !vx;
        let fx;
        if (ox) {
          var cx, Tx;
          fx = null !== (cx = null === rx || void 0 === rx || null === (Tx = rx.text) || void 0 === Tx ? void 0 : Tx.toString()) && void 0 !== cx ? cx : ""
        } else {
          if ("string" !== typeof(null === rx || void 0 === rx ? void 0 : rx.text)) return null;
          fx = rx.text
        }
        if ("" === fx.trim()) return null;
        const px = null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.textSize) && void 0 !== Hx ? Hx : 0,
          hx = Kx.e[px].ingameFontSize;
        let Px = ux,
          Zx = dx;
        ox || (fx = (0, Kx.r)(fx, px, vx, Bx), Px = (0, Kx.z)(vx, Bx), Zx = Math.min(dx, Gx / Math.max(Px.width, Px.height)));
        const jx = Math.round(Zx * Px.width),
          Yx = Math.round(Zx * Px.height),
          ax = Zx / dx;
        return {
          width: jx,
          height: Yx,
          draw: xx => {
            Sx.fontSize = hx * ax, Sx.fontWeight = "bold", Sx.font = "'Jetbrains Mono', monospace", Sx.drawText(xx, fx, 0, (-10 - 7 * px) * ax, jx, Yx)
          }
        }
      }(JSON.parse(Ex), Xx);
      if (xx === Ax.d.Leaderboard) return function(xx, Ex, Hx) {
        var Kx;
        const rx = (0, ax.g)(xx.opts, Rx),
          vx = (0, ax.d)(rx, Hx),
          Bx = {
            top: (0, ax.f)(rx, (0, ax.h)(xx.top)),
            around: null !== (Kx = xx.around) && void 0 !== Kx ? Kx : null,
            showPlayerText: Ex.canSeePlayerWrittenText,
            localPlayerDbId: Ex.localPlayerDbId
          };
        return {
          width: vx.pixelWidth,
          height: vx.pixelHeight,
          draw: xx => {
            const {
              a: Ex,
              d: Hx
            } = xx.getTransform();
            (0, ax.b)(xx, Math.round(vx.pixelWidth * Ex), Math.round(vx.pixelHeight * Hx), vx, rx, Bx)
          }
        }
      }(JSON.parse(Ex), Xx, bx);
      throw new Error(`unknown text plane kind ${xx}`)
    }

    function Wx(xx, Ex) {
      Ix < nx && (Ix++, console.warn(`[bloxd-wasm-client] ${xx}`, Ex))
    }
    const ix = 2 ** Math.floor(Math.log2(bx));

    function zx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (xx.length < 2) return [0, 0];
        const fx = (0, Bx.d)(Ex);
        if (!fx) return [0, 0];
        const cx = Jx();
        cx !== qx && (qx = cx, ex());
        const [Tx] = xx, px = Fx.decode(xx.subarray(1));
        Tx !== Ax.d.Board && Tx !== Ax.d.Leaderboard || (Xx.boardDrawn(px, Tx === Ax.d.Leaderboard), Xx.canSeePlayerWrittenText && Xx.glyphsShown(px));
        const hx = Tx === Ax.d.Leaderboard && (0, vx.q)("boards") ? performance.now() : null;
        let Px;
        fx.save();
        try {
          Px = Ox(Tx, px, fx)
        } finally {
          fx.restore()
        }
        if (null === Px || !(Px.width > 0 && Px.height > 0)) return [0, 0];
        const Zx = Math.min(1, bx / Px.width, bx / Px.height),
          jx = xx => Kx ? function(xx) {
            const Ex = 2 ** Math.ceil(Math.log2(xx));
            return Math.min(ix, Ex - xx > xx - Ex / 2 ? Ex / 2 : Ex)
          }(xx) : Math.min(bx, Math.ceil(xx * Zx)),
          [Yx, Sx] = [jx(Px.width), jx(Px.height)];
        ! function(xx, Ex, Hx, Kx, rx) {
          const vx = Math.max(xx.width, Hx),
            Bx = Math.max(xx.height, Kx),
            ox = rx || vx * Bx > Math.max(wx * Hx * Kx, Dx),
            [fx, cx] = ox ? [Hx, Kx] : [vx, Bx];
          fx === xx.width && cx === xx.height ? Ex.clearRect(0, 0, fx, cx) : (xx.width = fx, xx.height = cx)
        }(Ex, fx, Yx, Sx, Hx), fx.save();
        try {
          const [xx, Ex] = Kx ? [Yx / Px.width, Sx / Px.height] : [Zx, Zx];
          1 === xx && 1 === Ex || fx.scale(xx, Ex), Px.draw(fx)
        } finally {
          fx.restore()
        }
        if (null !== hx) try {
          (0, rx.l)(px, Yx, Sx, performance.now() - hx)
        } catch (ox) {
          Wx("could not count a leaderboard raster", ox)
        }
        return [Yx, Sx]
      } catch (ox) {
        Wx("could not raster a text plane", ox);
        try {
          Ex.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  39890: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => px,
      G: () => Yx,
      K: () => Sx,
      M: () => dx,
      Q: () => ux,
      e: () => rx,
      g: () => Zx,
      i: () => Bx,
      l: () => jx,
      n: () => Gx,
      r: () => hx,
      v: () => ax,
      w: () => vx,
      z: () => Tx
    });
    var Kx = Hx(2391);
    const rx = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function vx(xx) {
      return (0, Kx.p)(xx.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Bx(xx, Ex) {
      const {
        numLines: Hx,
        charsPerLine: Kx
      } = rx[Ex];
      return Rx(xx, Hx, Kx, !1)
    }
    const ox = 7 / 8,
      fx = .25,
      cx = 8;

    function Tx(xx, Ex) {
      return {
        width: Math.min(xx, cx) - 2 * fx,
        height: Math.min(Ex, cx) - 2 * fx
      }
    }

    function px(xx, Ex, Hx) {
      const Kx = Tx(xx, Ex),
        {
          numLines: vx,
          charsPerLine: Bx
        } = rx[Hx];
      return {
        numLines: Math.max(1, Math.floor(vx / ox * Kx.height)),
        charsPerLine: Math.max(1, Math.floor(Bx * Kx.width))
      }
    }

    function hx(xx, Ex, Hx, Kx) {
      const {
        numLines: rx,
        charsPerLine: vx
      } = px(Hx, Kx, Ex);
      return Rx(xx, rx, vx, !1)
    }
    const Px = Math.max(...rx.map(((xx, Ex) => {
        const {
          numLines: Hx,
          charsPerLine: Kx
        } = px(cx, cx, Ex);
        return Hx * (3 * Kx + 1)
      }))),
      Zx = (Math.max(17e3, Px + 1e3), 32e3);

    function jx(xx) {
      return xx.slice(0, Zx)
    }
    const Yx = 512e3,
      Sx = 64,
      dx = Yx;

    function Gx(xx, Ex) {
      const Hx = Math.max(0, dx - Ex),
        Kx = Math.min(Yx, Hx);
      return xx.slice(0, Kx)
    }
    const ux = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      iB: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function ax(xx, Ex) {
      const {
        numLines: Hx,
        charsPerLine: Kx
      } = ux[Ex];
      return Rx(xx, Hx, Kx, !1)
    }

    function Rx(xx, Ex, Hx, Kx, rx) {
      (rx || Kx) && (xx = xx.slice(0, null !== rx && void 0 !== rx ? rx : Ex * Hx));
      const vx = xx.split("\n");
      if (vx.length > Ex && vx.splice(Ex, vx.length - Ex), !Kx)
        for (let Bx = 0; Bx < vx.length; Bx++) {
          const xx = vx[Bx];
          xx.length > Hx && (vx[Bx] = xx.substring(0, Hx), vx.length < Ex && vx.splice(Bx + 1, 0, xx.substring(Hx)))
        }
      return vx.join("\n")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);