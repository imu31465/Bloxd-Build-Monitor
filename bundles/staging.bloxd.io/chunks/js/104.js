export const id = 104;
export const ids = [104];
export const modules = {
  39379: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = gx(462);

    function Px(xx) {
      const px = /(\d*\.?\d+)px/.exec(xx);
      return px ? Number(px[1]) : null
    }

    function Ux(xx) {
      return xx.split(/[\s,]+/).pop()
    }
    let bx = !1;
    const Fx = {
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
      drawText: function(xx, px, Zx, Fx, fx, zx) {
        if (fx <= 0 || zx <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: kx,
          fontVariant: sx,
          fontWeight: ax,
          fontSize: wx,
          font: Nx
        } = this, lx = [kx, sx, ax, `${wx}px`, Nx].filter(Boolean).join(" "), Ix = [
          [ax, `${wx}px`, Ux(Nx)].filter(Boolean).join(" "), `${wx}px sans-serif`
        ], cx = xx.font, vx = function(xx, px, gx) {
          for (const Zx of px) {
            xx.font = Zx;
            const px = Px(xx.font),
              bx = Ux(Zx);
            if (null !== px && Math.abs(px - gx) <= .5 && xx.font.toLowerCase().includes(bx.toLowerCase())) return Zx
          }
          return null
        }(xx, [lx, ...Ix], wx);
        vx !== lx && function(xx, px, Zx) {
          bx || (bx = !0, Promise.resolve().then((() => gx(1551))).then((gx => {
            let {
              Jl: Px
            } = gx;
            Px(new Error("A canvas didn't take canvasTxt's font"), {
              font: xx,
              gs: px,
              drawnWith: null !== Zx && void 0 !== Zx ? Zx : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(lx, cx, vx);
        const dx = Px(xx.font);
        if (null === vx && null !== dx && dx > 0) {
          const gx = wx / dx;
          xx.save();
          try {
            return xx.scale(gx, gx), {
              height: this.drawLines(xx, px, Zx / gx, Fx / gx, fx / gx, zx / gx, dx).height * gx
            }
          } finally {
            xx.restore()
          }
        }
        return this.drawLines(xx, px, Zx, Fx, fx, zx, wx)
      },
      drawLines: function(xx, px, gx, Px, Ux, bx, Fx) {
        const fx = gx + Ux,
          zx = Px + bx;
        let kx, sx = Px + bx / 2 + Fx / 2;
        "right" === this.align ? (kx = fx, xx.textAlign = "right") : "left" === this.align ? (kx = gx, xx.textAlign = "left") : (kx = gx + Ux / 2, xx.textAlign = "center");
        for (const Zx of px) {
          xx.measureText(Zx).width >= Ux && (px = px.replace(Zx, ""))
        }
        px = (0, Zx.V)(px);
        const ax = [],
          wx = px.split("\n"),
          Nx = this.justify ? xx.measureText("\u200a").width : 0;
        wx.forEach((px => {
          let gx = xx.measureText(px).width;
          if (gx <= Ux) ax.push(px);
          else {
            let Zx = px;
            const Px = Ux;
            let bx, Fx, fx;
            for (gx = xx.measureText(Zx).width; gx > Px;) {
              for (bx = 0, Fx = 0, fx = ""; Fx < Px;) bx++, fx = Zx.substr(0, bx), Fx = xx.measureText(fx).width;
              bx--, fx = fx.substr(0, bx);
              const px = bx;
              if (" " !== Zx.substr(bx, 1)) {
                for (;
                  " " !== Zx.substr(bx, 1) && 0 !== bx;) bx--;
                0 === bx && (bx = px), fx = Zx.substr(0, bx)
              }
              fx = this.justify ? this.justifyLine(xx, fx, Nx, "\u200a", Ux) : fx, Zx = Zx.substr(bx), gx = xx.measureText(Zx).width, ax.push(fx)
            }
            gx > 0 && ax.push(Zx)
          }
        }));
        const lx = this.lineHeight ? this.lineHeight : this.getTextHeight(xx, px),
          Ix = lx * (ax.length - 1),
          cx = Ix / 2;
        let vx = Px;
        "top" === this.vAlign ? sx = Px + Fx : "bottom" === this.vAlign ? (sx = zx - Ix, vx = zx) : (vx = Px + bx / 2, sx -= cx), ax.forEach((px => {
          px = px.trim(), xx.fillText(px, kx, sx), sx += lx
        })), this.debug && (xx.lineWidth = 3, xx.strokeStyle = "#00909e", xx.strokeRect(gx, Px, Ux, bx), xx.lineWidth = 2, xx.strokeStyle = "#f6d743", xx.beginPath(), xx.moveTo(kx, Px), xx.lineTo(kx, zx), xx.stroke(), xx.strokeStyle = "#ff6363", xx.beginPath(), xx.moveTo(gx, vx), xx.lineTo(fx, vx), xx.stroke());
        return {
          height: Ix + lx
        }
      },
      getTextHeight: function(xx, px) {
        const gx = xx.textBaseline;
        xx.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Zx
        } = xx.measureText(px);
        return xx.textBaseline = gx, Zx
      },
      justifyLine: function(xx, px, gx, Zx, Px) {
        const Ux = px.trim(),
          bx = xx.measureText(Ux).width,
          Fx = Ux.split(/\s+/).length - 1,
          fx = Math.floor((Px - bx) / gx);
        if (Fx <= 0 || fx <= 0) return Ux;
        const zx = Math.floor(fx / Fx);
        let kx = fx - Fx * zx,
          sx = [];
        for (let ax = 0; ax < zx; ax++) sx.push(Zx);
        sx = sx.join("");
        return Ux.replace(/\s+/g, (xx => {
          const px = kx > 0 ? sx + Zx : sx;
          return kx--, xx + px
        }))
      }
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
  },
  39298: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => Ux
    });
    const Zx = 32;

    function Px(xx) {
      return Array.from(xx).length
    }

    function Ux(xx) {
      const px = [""];
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Px = "";
      const Ux = () => {
        px.push(""), gx = 0, Px = ""
      };
      for (const bx of xx.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(bx)) Ux();
        else if (/^\s+$/.test(bx)) Px += bx;
      else if (bx.length > 0) {
        const xx = Array.from(bx);
        gx > 0 && gx + Px.length + xx.length > Zx && Ux(), px[px.length - 1] += Px, gx += Px.length, Px = "";
        for (const Px of xx) gx >= Zx && Ux(), px[px.length - 1] += Px, gx++
      }
      return px[px.length - 1] += Px, px
    }
  },
  39382: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      B: () => kx,
      F: () => sx,
      J: () => lx,
      L: () => Ix,
      M: () => cx,
      O: () => dx,
      b: () => Px,
      e: () => wx,
      i: () => bx,
      l: () => Nx,
      p: () => vx,
      s: () => ax,
      w: () => Yx
    });
    var Zx = gx(2355);
    const Px = [{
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

    function Ux(xx) {
      return (0, Zx.v)(xx.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bx(xx, px) {
      const {
        numLines: gx,
        charsPerLine: Zx
      } = Px[px];
      return qx(xx, gx, Zx, !1)
    }
    const Fx = 7 / 8,
      fx = .25,
      zx = 8;

    function kx(xx, px) {
      return {
        width: Math.min(xx, zx) - 2 * fx,
        height: Math.min(px, zx) - 2 * fx
      }
    }

    function sx(xx, px, gx) {
      const Zx = kx(xx, px),
        {
          numLines: Ux,
          charsPerLine: bx
        } = Px[gx];
      return {
        numLines: Math.max(1, Math.floor(Ux / Fx * Zx.height)),
        charsPerLine: Math.max(1, Math.floor(bx * Zx.width))
      }
    }

    function ax(xx, px, gx, Zx) {
      const {
        numLines: Px,
        charsPerLine: Ux
      } = sx(gx, Zx, px);
      return qx(xx, Px, Ux, !1)
    }
    const wx = 32e3;

    function Nx(xx) {
      return xx.slice(0, wx)
    }
    const lx = 512e3,
      Ix = 64,
      cx = lx;

    function vx(xx, px) {
      const gx = Math.max(0, cx - px),
        Zx = Math.min(lx, gx);
      return xx.slice(0, Zx)
    }
    const dx = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wk: {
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

    function Yx(xx, px) {
      const {
        numLines: gx,
        charsPerLine: Zx
      } = dx[px];
      return qx(xx, gx, Zx, !1)
    }

    function qx(xx, px, gx, Zx, Px) {
      (Px || Zx) && (xx = xx.slice(0, null !== Px && void 0 !== Px ? Px : px * gx));
      const Ux = xx.split("\n");
      if (Ux.length > px && Ux.splice(px, Ux.length - px), !Zx)
        for (let bx = 0; bx < Ux.length; bx++) {
          const xx = Ux[bx];
          xx.length > gx && (Ux[bx] = xx.substring(0, gx), Ux.length < px && Ux.splice(bx + 1, 0, xx.substring(gx)))
        }
      return Ux.join("\n")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);