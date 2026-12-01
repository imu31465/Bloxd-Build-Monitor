export const id = 251;
export const ids = [251];
export const modules = {
  38380: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(1399);

    function Kx(xx) {
      const Hx = /(\d*\.?\d+)px/.exec(xx);
      return Hx ? Number(Hx[1]) : null
    }

    function hx(xx) {
      return xx.split(/[\s,]+/).pop()
    }
    let cx = !1;
    const Jx = {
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
      drawText: function(xx, Hx, rx, Jx, tx, Sx) {
        if (tx <= 0 || Sx <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Dx,
          fontVariant: ox,
          fontWeight: ix,
          fontSize: Xx,
          font: Ix
        } = this, jx = [Dx, ox, ix, `${Xx}px`, Ix].filter(Boolean).join(" "), Nx = [
          [ix, `${Xx}px`, hx(Ix)].filter(Boolean).join(" "), `${Xx}px sans-serif`
        ], Ax = xx.font, fx = function(xx, Hx, Ox) {
          for (const rx of Hx) {
            xx.font = rx;
            const Hx = Kx(xx.font),
              cx = hx(rx);
            if (null !== Hx && Math.abs(Hx - Ox) <= .5 && xx.font.toLowerCase().includes(cx.toLowerCase())) return rx
          }
          return null
        }(xx, [jx, ...Nx], Xx);
        fx !== jx && function(xx, Hx, rx) {
          cx || (cx = !0, Promise.resolve().then((() => Ox(1518))).then((Ox => {
            let {
              gj: Kx
            } = Ox;
            Kx(new Error("A canvas didn't take canvasTxt's font"), {
              font: xx,
              Wo: Hx,
              drawnWith: null !== rx && void 0 !== rx ? rx : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(jx, Ax, fx);
        const Tx = Kx(xx.font);
        if (null === fx && null !== Tx && Tx > 0) {
          const Ox = Xx / Tx;
          xx.save();
          try {
            return xx.scale(Ox, Ox), {
              height: this.drawLines(xx, Hx, rx / Ox, Jx / Ox, tx / Ox, Sx / Ox, Tx).height * Ox
            }
          } finally {
            xx.restore()
          }
        }
        return this.drawLines(xx, Hx, rx, Jx, tx, Sx, Xx)
      },
      drawLines: function(xx, Hx, Ox, Kx, hx, cx, Jx) {
        const tx = Ox + hx,
          Sx = Kx + cx;
        let Dx, ox = Kx + cx / 2 + Jx / 2;
        "right" === this.align ? (Dx = tx, xx.textAlign = "right") : "left" === this.align ? (Dx = Ox, xx.textAlign = "left") : (Dx = Ox + hx / 2, xx.textAlign = "center");
        for (const rx of Hx) {
          xx.measureText(rx).width >= hx && (Hx = Hx.replace(rx, ""))
        }
        Hx = (0, rx.O)(Hx);
        const ix = [],
          Xx = Hx.split("\n"),
          Ix = this.justify ? xx.measureText("\u200a").width : 0;
        Xx.forEach((Hx => {
          let Ox = xx.measureText(Hx).width;
          if (Ox <= hx) ix.push(Hx);
          else {
            let rx = Hx;
            const Kx = hx;
            let cx, Jx, tx;
            for (Ox = xx.measureText(rx).width; Ox > Kx;) {
              for (cx = 0, Jx = 0, tx = ""; Jx < Kx;) cx++, tx = rx.substr(0, cx), Jx = xx.measureText(tx).width;
              cx--, tx = tx.substr(0, cx);
              const Hx = cx;
              if (" " !== rx.substr(cx, 1)) {
                for (;
                  " " !== rx.substr(cx, 1) && 0 !== cx;) cx--;
                0 === cx && (cx = Hx), tx = rx.substr(0, cx)
              }
              tx = this.justify ? this.justifyLine(xx, tx, Ix, "\u200a", hx) : tx, rx = rx.substr(cx), Ox = xx.measureText(rx).width, ix.push(tx)
            }
            Ox > 0 && ix.push(rx)
          }
        }));
        const jx = this.lineHeight ? this.lineHeight : this.getTextHeight(xx, Hx),
          Nx = jx * (ix.length - 1),
          Ax = Nx / 2;
        let fx = Kx;
        "top" === this.vAlign ? ox = Kx + Jx : "bottom" === this.vAlign ? (ox = Sx - Nx, fx = Sx) : (fx = Kx + cx / 2, ox -= Ax), ix.forEach((Hx => {
          Hx = Hx.trim(), xx.fillText(Hx, Dx, ox), ox += jx
        })), this.debug && (xx.lineWidth = 3, xx.strokeStyle = "#00909e", xx.strokeRect(Ox, Kx, hx, cx), xx.lineWidth = 2, xx.strokeStyle = "#f6d743", xx.beginPath(), xx.moveTo(Dx, Kx), xx.lineTo(Dx, Sx), xx.stroke(), xx.strokeStyle = "#ff6363", xx.beginPath(), xx.moveTo(Ox, fx), xx.lineTo(tx, fx), xx.stroke());
        return {
          height: Nx + jx
        }
      },
      getTextHeight: function(xx, Hx) {
        const Ox = xx.textBaseline;
        xx.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: rx
        } = xx.measureText(Hx);
        return xx.textBaseline = Ox, rx
      },
      justifyLine: function(xx, Hx, Ox, rx, Kx) {
        const hx = Hx.trim(),
          cx = xx.measureText(hx).width,
          Jx = hx.split(/\s+/).length - 1,
          tx = Math.floor((Kx - cx) / Ox);
        if (Jx <= 0 || tx <= 0) return hx;
        const Sx = Math.floor(tx / Jx);
        let Dx = tx - Jx * Sx,
          ox = [];
        for (let ix = 0; ix < Sx; ix++) ox.push(rx);
        ox = ox.join("");
        return hx.replace(/\s+/g, (xx => {
          const Hx = Dx > 0 ? ox + rx : ox;
          return Dx--, xx + Hx
        }))
      }
    }
  },
  38390: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => jx,
      g: () => Ix,
      i: () => ix,
      j: () => Dx,
      m: () => ox
    });
    var rx = Ox(3229),
      Kx = Ox(409);
    const hx = 1024,
      cx = 1536,
      Jx = 2 * rx.e + 1,
      tx = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Sx = 1.5;

    function Dx(xx, Hx, Ox) {
      if ("string" !== typeof xx) return Hx;
      try {
        const Ox = JSON.parse(xx);
        return Ox && "object" === typeof Ox ? Ox : Hx
      } catch (rx) {
        return void 0 !== Ox && console.error(`Couldn't parse ${Ox}`, rx), Hx
      }
    }

    function ox(xx) {
      return Dx(xx, null, "a leaderboard's rows")
    }

    function ix(xx, Hx) {
      var Ox, rx;
      return null !== Hx && void 0 !== Hx ? Hx : {
        status: null !== (Ox = xx.status) && void 0 !== Ox ? Ox : "loading",
        entries: null !== (rx = xx.entries) && void 0 !== rx ? rx : []
      }
    }

    function Xx(xx, Hx) {
      return "number" === typeof xx && Number.isFinite(xx) && xx > 0 ? xx : Hx
    }

    function Ix(xx, Hx) {
      const Ox = Xx(xx.size, 1);
      let rx = Xx(xx.width, Xx(2.5 * Ox, 2.5)),
        Kx = Xx(xx.height, Xx(3.75 * Ox, 3.75));
      Number.isFinite(hx * Kx / rx) && Number.isFinite(cx * rx / Kx) || (rx = 2.5, Kx = 3.75);
      const Jx = Kx / rx,
        tx = Math.max(1, Math.min(hx, Hx / Jx));
      return {
        width: rx,
        height: Kx,
        layoutWidth: Math.max(hx, cx / Jx),
        layoutHeight: Math.max(cx, hx * Jx),
        pixelWidth: Math.round(tx),
        pixelHeight: Math.round(Math.max(1, Math.min(Hx, tx * Jx)))
      }
    }

    function jx(xx, Hx, Ox, cx, Dx, ox) {
      xx.setTransform(1, 0, 0, 1, 0, 0), xx.fillStyle = Kx.H.defaultNameTagBackground, xx.fillRect(0, 0, Hx, Ox), xx.scale(Hx / cx.layoutWidth, Ox / cx.layoutHeight), xx.translate((cx.layoutWidth - hx) / 2, 0),
        function(xx, Hx, Ox, hx) {
          var cx, Dx, ox, ix;
          const {
            top: Xx,
            around: Ix,
            showPlayerText: jx,
            localPlayerDbId: fx
          } = Ox, {
            whiteUiText: Tx,
            grayUiText: ax,
            yellowUiText: Px
          } = Kx.H;
          xx.textBaseline = "middle";
          const zx = function(Hx, Ox, rx, Kx, hx, cx) {
              let Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              xx.font = `bold ${Kx}px 'Jetbrains Mono', monospace`, xx.fillStyle = hx, xx.textAlign = Jx;
              let tx = Hx.replace(/[\r\n\t]/g, " ");
              if (xx.measureText(tx).width > cx) {
                for (; tx.length > 0 && xx.measureText(`${tx}\u2026`).width > cx;) tx = tx.slice(0, -1);
                tx += "\u2026"
              }
              xx.fillText(tx, Ox, rx)
            },
            Wx = Hx => {
              xx.fillStyle = Tx, xx.globalAlpha = .15, xx.fillRect(24, Hx, 976, 2), xx.globalAlpha = 1
            },
            Yx = null === fx ? null : (0, Kx.wc)(fx),
            Fx = xx => null !== Yx && xx.playerHash === Yx,
            ux = Nx(Xx.entries, rx.i),
            dx = "ready" === Xx.status && ux.length > 0,
            Gx = null === Ix ? [] : Nx(Ix.entries, Jx),
            bx = ux.some(Fx),
            Mx = null === Ix ? null : function(xx) {
              const Hx = xx;
              if (!Hx || !Number.isFinite(Hx.rank) || !Number.isFinite(Hx.tied) || !Number.isFinite(Hx.total)) return null;
              return Hx
            }(Ix.standing),
            Qx = Gx.find(Fx),
            mx = ux.find(Fx),
            sx = null === Mx || void 0 === Qx ? null : {
              value: Qx.value,
              rank: Mx.rank
            },
            nx = Ax(ux, void 0 === mx || mx.value === (null === sx || void 0 === sx ? void 0 : sx.value) ? sx : null),
            lx = Ax(Gx, sx),
            ex = (xx, Hx) => {
              const Ox = xx.findIndex(Fx);
              return Ox >= 0 ? Hx[Ox] : null
            },
            px = null !== (cx = null !== (Dx = null === Mx || void 0 === Mx ? void 0 : Mx.rank) && void 0 !== Dx ? Dx : ex(Gx, lx)) && void 0 !== cx ? cx : ex(ux, nx);
          xx.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ex = [...dx ? nx : [], ...bx ? [] : lx],
            Rx = Math.min(280, Math.max(0, ...Ex.map((Hx => xx.measureText(tx.format(Hx)).width)))),
            Ux = Rx <= 80,
            qx = Ux ? 80 : 32 + Rx,
            Lx = Ux ? 148 : qx + 28,
            Vx = 660 - Lx;
          zx(`TOP ${rx.i}  /  ALL TIME`, 24, 52, 28, ax, 976), zx(jx ? String(null !== (ox = Hx.title) && void 0 !== ox ? ox : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Tx, 976), zx("RANK", 32, 174, 28, ax, Lx - 40), zx("PLAYER", Lx, 174, 28, ax, Vx), zx(jx ? String(null !== (ix = Hx.scoreLabel) && void 0 !== ix ? ix : "Score").slice(0, 24) : "Score", 992, 174, 28, ax, 304, "right"), Wx(202);
          const wx = (hx - 232) / (rx.i + Sx + Jx),
            Bx = 208 + rx.i * wx,
            Zx = Bx + Sx * wx,
            gx = (Hx, Ox, rx, Kx) => {
              const hx = Fx(Hx);
              xx.fillStyle = hx ? Px : Tx, xx.globalAlpha = hx ? .15 : Kx ? .035 : 0, xx.fillRect(24, rx - wx / 2 + 1, 976, wx - 2), xx.globalAlpha = 1;
              const cx = hx ? Px : Tx;
              zx(tx.format(Ox), qx, rx, 34, cx, Ux ? 80 : Rx, Ux ? "center" : "right"), zx(jx ? String(Hx.name).slice(0, 64) : "Player", Lx, rx, 34, cx, Vx);
              const Jx = tx.format(Hx.value);
              zx(xx.measureText(Jx).width > 304 ? Hx.value.toExponential(6) : Jx, 992, rx, 34, cx, 304, "right")
            };
          if (dx)
            for (const [rx, Kx] of ux.entries()) gx(Kx, nx[rx], 208 + (rx + .5) * wx, rx % 2 === 0);
          else {
            const xx = "error" === Xx.status,
              Hx = xx ? "Couldn't load leaderboard" : "ready" === Xx.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ox = xx ? "Trying again shortly" : "ready" === Xx.status ? "Be the first on the board!" : "Fetching the top players",
              rx = (208 + Bx) / 2;
            zx(Hx, 512, rx - 28, 40, xx ? Kx.H.redUiText : Tx, 960, "center"), zx(Ox, 512, rx + 27, 30, ax, 960, "center")
          }
          const Cx = Bx + Sx * wx / 2;
          if (null === px) Wx(Cx);
          else {
            const Hx = null === Mx ? 0 : Mx.tied - 1,
              Ox = `YOUR RANK #${tx.format(px)}${null===Mx?"":` of ${tx.format(Mx.total)}`}`;
            xx.font = "bold 36px 'Jetbrains Mono', monospace";
            const rx = Math.max(20, Math.min(36, Math.floor(34560 / xx.measureText(Ox).width)));
            zx(Ox, 512, Cx - (Hx > 0 ? 15 : 0), rx, Px, 960, "center"), Hx > 0 && zx(`Tied with ${tx.format(Hx)} other${1===Hx?"":"s"}`, 512, Cx + 24, 24, ax, 960, "center")
          }
          if (null === Ix) return;
          const kx = Zx + Jx * wx / 2;
          if (bx) zx(`You're in the top ${rx.i}!`, 512, kx, 40, Px, 960, "center");
          else if (0 === Gx.length) zx("You're not on this board yet", 512, kx, 34, ax, 960, "center");
          else
            for (const [rx, Kx] of Gx.entries()) gx(Kx, lx[rx], Zx + (rx + .5) * wx, rx % 2 === 0)
        }(xx, Dx, ox, cx.layoutHeight)
    }

    function Nx(xx, Hx) {
      return Array.isArray(xx) ? xx.slice(0, Hx).filter((xx => xx && Number.isFinite(xx.rank) && Number.isFinite(xx.value))) : []
    }

    function Ax(xx, Hx) {
      const Ox = [];
      let rx = !1;
      return xx.forEach(((Kx, hx) => {
        if (null !== Hx && Kx.value === Hx.value) return void Ox.push(Hx.rank);
        const cx = hx > 0 && Kx.value === xx[hx - 1].value;
        cx || (rx = 0 === hx && 1 !== Kx.rank), Ox.push(cx && !rx ? Ox[hx - 1] : Kx.rank)
      })), Ox
    }
  },
  38309: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      h: () => hx
    });
    const rx = 32;

    function Kx(xx) {
      return Array.from(xx).length
    }

    function hx(xx) {
      const Hx = [""];
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Kx = "";
      const hx = () => {
        Hx.push(""), Ox = 0, Kx = ""
      };
      for (const cx of xx.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(cx)) hx();
        else if (/^\s+$/.test(cx)) Kx += cx;
      else if (cx.length > 0) {
        const xx = Array.from(cx);
        Ox > 0 && Ox + Kx.length + xx.length > rx && hx(), Hx[Hx.length - 1] += Kx, Ox += Kx.length, Kx = "";
        for (const Kx of xx) Ox >= rx && hx(), Hx[Hx.length - 1] += Kx, Ox++
      }
      return Hx[Hx.length - 1] += Kx, Hx
    }
  },
  38324: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => zx,
      f: () => dx,
      h: () => Gx,
      l: () => bx
    });
    var rx = Ox(38332),
      Kx = Ox(8244),
      hx = Ox(8336),
      cx = Ox(38339),
      Jx = Ox(38344),
      tx = Ox(38348),
      Sx = Ox(8640),
      Dx = Ox(8760),
      ox = Ox(38355),
      ix = Ox(8967),
      Xx = Ox(8099),
      Ix = Ox(9215),
      jx = Ox(38363),
      Nx = Ox(38365),
      Ax = Ox(9235),
      fx = Ox(38368),
      Tx = Ox(38376),
      ax = Ox(409);
    const Px = {
        redTeam: hx.g,
        blueTeam: Nx.g,
        greenTeam: Tx.i,
        yellowTeam: Ax.h,
        cyanTeam: tx.d,
        whiteTeam: Xx.faPlus,
        pinkTeam: Dx.c,
        grayTeam: ox.h,
        blackTeam: jx.d,
        orangeTeam: fx.h,
        lilacTeam: cx.e,
        purpleTeam: ix.f,
        magentaTeam: Jx.d,
        brownTeam: rx.e,
        limeTeam: Kx.faBolt,
        lightGrayTeam: Sx.f,
        lightBlueTeam: Ix.e
      },
      zx = Object.fromEntries(Object.values(Px).map((xx => [Wx(xx), xx])));

    function Wx(xx) {
      return `team-${xx.iconName}`
    }
    const Yx = new Map;
    for (const [Mx, Qx] of Object.entries(Px)) {
      const xx = Wx(Qx),
        Hx = ax.H[Mx];
      Hx && Yx.set(Hx.toLowerCase(), {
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
    let Fx = !1;
    const ux = new Set;

    function dx(xx) {
      if (xx !== Fx) {
        Fx = xx;
        for (const xx of ux) xx()
      }
    }

    function Gx(xx) {
      var Hx;
      return "string" === typeof xx && Fx && null !== (Hx = Yx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : null
    }

    function bx(xx) {
      return ux.add(xx), () => {
        ux.delete(xx)
      }
    }
  },
  38383: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      C: () => jx,
      G: () => Nx,
      I: () => Ax,
      K: () => Tx,
      b: () => Kx,
      c: () => Xx,
      g: () => cx,
      i: () => Ix,
      j: () => fx,
      n: () => ix,
      q: () => ax,
      s: () => hx,
      u: () => Dx,
      y: () => ox
    });
    var rx = Ox(2282);
    const Kx = [{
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

    function hx(xx) {
      return (0, rx.t)(xx.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function cx(xx, Hx) {
      const {
        numLines: Ox,
        charsPerLine: rx
      } = Kx[Hx];
      return Px(xx, Ox, rx, !1)
    }
    const Jx = 7 / 8,
      tx = .25,
      Sx = 8;

    function Dx(xx, Hx) {
      return {
        width: Math.min(xx, Sx) - 2 * tx,
        height: Math.min(Hx, Sx) - 2 * tx
      }
    }

    function ox(xx, Hx, Ox) {
      const rx = Dx(xx, Hx),
        {
          numLines: hx,
          charsPerLine: cx
        } = Kx[Ox];
      return {
        numLines: Math.max(1, Math.floor(hx / Jx * rx.height)),
        charsPerLine: Math.max(1, Math.floor(cx * rx.width))
      }
    }

    function ix(xx, Hx, Ox, rx) {
      const {
        numLines: Kx,
        charsPerLine: hx
      } = ox(Ox, rx, Hx);
      return Px(xx, Kx, hx, !1)
    }
    const Xx = 32e3;

    function Ix(xx) {
      return xx.slice(0, Xx)
    }
    const jx = 512e3,
      Nx = 64,
      Ax = jx;

    function fx(xx, Hx) {
      const Ox = Math.max(0, Ax - Hx),
        rx = Math.min(jx, Ox);
      return xx.slice(0, rx)
    }
    const Tx = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Wc: {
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

    function ax(xx, Hx) {
      const {
        numLines: Ox,
        charsPerLine: rx
      } = Tx[Hx];
      return Px(xx, Ox, rx, !1)
    }

    function Px(xx, Hx, Ox, rx, Kx) {
      (Kx || rx) && (xx = xx.slice(0, null !== Kx && void 0 !== Kx ? Kx : Hx * Ox));
      const hx = xx.split("\n");
      if (hx.length > Hx && hx.splice(Hx, hx.length - Hx), !rx)
        for (let cx = 0; cx < hx.length; cx++) {
          const xx = hx[cx];
          xx.length > Ox && (hx[cx] = xx.substring(0, Ox), hx.length < Hx && hx.splice(cx + 1, 0, xx.substring(Ox)))
        }
      return hx.join("\n")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);