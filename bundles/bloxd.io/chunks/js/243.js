export const id = 243;
export const ids = [243];
export const modules = {
  36823: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(5864),
      Px = gx(1429),
      Ux = gx(4719),
      bx = gx(1770),
      Fx = gx(1526);

    function fx(xx) {
      let {
        text: px,
        shareLabel: gx
      } = xx;
      const {
        t: fx
      } = (0, Px.D)(), [zx, kx] = (0, Ux.f)(), sx = void 0 !== gx && (0, Ux.d)();
      return (0, Fx.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Fx.jsx)("div", {
          className: "CopyTextRowText",
          children: px
        }), (0, Fx.jsx)(bx.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            sx ? (0, Ux.e)(px, {
              useShareSheet: !0,
              onOutcome: xx => {
                "copied" === xx && kx()
              }
            }) : ((0, Zx.c)(px).catch((xx => {
              console.error("Failed to copy text:", xx)
            })), kx())
          },
          disabled: zx,
          children: zx ? fx("general:copied") : sx ? gx : fx("general:copy")
        })]
      })
    }
  },
  37123: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      DevPhoneTestOverlay: () => mx
    });
    var Zx = gx(74),
      Px = (xx => (xx[xx.Border = -1] = "Border", xx[xx.Data = 0] = "Data", xx[xx.Function = 1] = "Function", xx[xx.Position = 2] = "Position", xx[xx.Timing = 3] = "Timing", xx[xx.Alignment = 4] = "Alignment", xx))(Px || {});
    const Ux = [1, 0],
      bx = [2, 3],
      Fx = [3, 2],
      fx = {
        L: [0, 1],
        M: Ux,
        Q: bx,
        H: Fx
      },
      zx = /^\d*$/,
      kx = /^[A-Z0-9 $%*+./:-]*$/,
      sx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      ax = 1,
      wx = 40,
      Nx = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      lx = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Ix {
      constructor(xx, px, gx, Zx) {
        if (this.version = xx, this.ecc = px, xx < ax || xx > wx) throw new RangeError("Version value out of range");
        if (Zx < -1 || Zx > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * xx + 17;
        const Px = Array.from({
          length: this.size
        }).fill(!1);
        for (let bx = 0; bx < this.size; bx++) this.modules.push(Px.slice()), this.types.push(Px.map((() => 0)));
        this.drawFunctionPatterns();
        const Ux = this.addEccAndInterleave(gx);
        if (this.drawCodewords(Ux), -1 === Zx) {
          let xx = 1e9;
          for (let px = 0; px < 8; px++) {
            this.applyMask(px), this.drawFormatBits(px);
            const gx = this.getPenaltyScore();
            gx < xx && (Zx = px, xx = gx), this.applyMask(px)
          }
        }
        this.mask = Zx, this.applyMask(Zx), this.drawFormatBits(Zx)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(xx, px) {
        return xx >= 0 && xx < this.size && px >= 0 && px < this.size && this.modules[px][xx]
      }
      drawFunctionPatterns() {
        for (let gx = 0; gx < this.size; gx++) this.setFunctionModule(6, gx, gx % 2 === 0, Px.Timing), this.setFunctionModule(gx, 6, gx % 2 === 0, Px.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const xx = this.getAlignmentPatternPositions(),
          px = xx.length;
        for (let gx = 0; gx < px; gx++)
          for (let Zx = 0; Zx < px; Zx++) 0 === gx && 0 === Zx || 0 === gx && Zx === px - 1 || gx === px - 1 && 0 === Zx || this.drawAlignmentPattern(xx[gx], xx[Zx]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(xx) {
        const px = this.ecc[1] << 3 | xx;
        let gx = px;
        for (let Px = 0; Px < 10; Px++) gx = gx << 1 ^ 1335 * (gx >>> 9);
        const Zx = 21522 ^ (px << 10 | gx);
        for (let Px = 0; Px <= 5; Px++) this.setFunctionModule(8, Px, vx(Zx, Px));
        this.setFunctionModule(8, 7, vx(Zx, 6)), this.setFunctionModule(8, 8, vx(Zx, 7)), this.setFunctionModule(7, 8, vx(Zx, 8));
        for (let Px = 9; Px < 15; Px++) this.setFunctionModule(14 - Px, 8, vx(Zx, Px));
        for (let Px = 0; Px < 8; Px++) this.setFunctionModule(this.size - 1 - Px, 8, vx(Zx, Px));
        for (let Px = 8; Px < 15; Px++) this.setFunctionModule(8, this.size - 15 + Px, vx(Zx, Px));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let xx = this.version;
        for (let gx = 0; gx < 12; gx++) xx = xx << 1 ^ 7973 * (xx >>> 11);
        const px = this.version << 12 | xx;
        for (let gx = 0; gx < 18; gx++) {
          const xx = vx(px, gx),
            Zx = this.size - 11 + gx % 3,
            Px = Math.floor(gx / 3);
          this.setFunctionModule(Zx, Px, xx), this.setFunctionModule(Px, Zx, xx)
        }
      }
      drawFinderPattern(xx, px) {
        for (let gx = -4; gx <= 4; gx++)
          for (let Zx = -4; Zx <= 4; Zx++) {
            const Ux = Math.max(Math.abs(Zx), Math.abs(gx)),
              bx = xx + Zx,
              Fx = px + gx;
            bx >= 0 && bx < this.size && Fx >= 0 && Fx < this.size && this.setFunctionModule(bx, Fx, 2 !== Ux && 4 !== Ux, Px.Position)
          }
      }
      drawAlignmentPattern(xx, px) {
        for (let gx = -2; gx <= 2; gx++)
          for (let Zx = -2; Zx <= 2; Zx++) this.setFunctionModule(xx + Zx, px + gx, 1 !== Math.max(Math.abs(Zx), Math.abs(gx)), Px.Alignment)
      }
      setFunctionModule(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.Function;
        this.modules[px][xx] = gx, this.types[px][xx] = Zx
      }
      addEccAndInterleave(xx) {
        const px = this.version,
          gx = this.ecc;
        if (xx.length !== yx(px, gx)) throw new RangeError("Invalid argument");
        const Zx = lx[gx[0]][px],
          Px = Nx[gx[0]][px],
          Ux = Math.floor(Xx(px) / 8),
          bx = Zx - Ux % Zx,
          Fx = Math.floor(Ux / Zx),
          fx = [],
          zx = function(xx) {
            if (xx < 1 || xx > 255) throw new RangeError("Degree out of range");
            const px = [];
            for (let Zx = 0; Zx < xx - 1; Zx++) px.push(0);
            px.push(1);
            let gx = 1;
            for (let Zx = 0; Zx < xx; Zx++) {
              for (let xx = 0; xx < px.length; xx++) px[xx] = Jx(px[xx], gx), xx + 1 < px.length && (px[xx] ^= px[xx + 1]);
              gx = Jx(gx, 2)
            }
            return px
          }(Px);
        for (let sx = 0, ax = 0; sx < Zx; sx++) {
          const px = xx.slice(ax, ax + Fx - Px + (sx < bx ? 0 : 1));
          ax += px.length;
          const gx = Dx(px, zx);
          sx < bx && px.push(0), fx.push(px.concat(gx))
        }
        const kx = [];
        for (let sx = 0; sx < fx[0].length; sx++) fx.forEach(((xx, px) => {
          (sx !== Fx - Px || px >= bx) && kx.push(xx[sx])
        }));
        return kx
      }
      drawCodewords(xx) {
        if (xx.length !== Math.floor(Xx(this.version) / 8)) throw new RangeError("Invalid argument");
        let px = 0;
        for (let gx = this.size - 1; gx >= 1; gx -= 2) {
          6 === gx && (gx = 5);
          for (let Zx = 0; Zx < this.size; Zx++)
            for (let Px = 0; Px < 2; Px++) {
              const Ux = gx - Px,
                bx = 0 === (gx + 1 & 2) ? this.size - 1 - Zx : Zx;
              !this.types[bx][Ux] && px < 8 * xx.length && (this.modules[bx][Ux] = vx(xx[px >>> 3], 7 - (7 & px)), px++)
            }
        }
      }
      applyMask(xx) {
        if (xx < 0 || xx > 7) throw new RangeError("Mask value out of range");
        for (let px = 0; px < this.size; px++)
          for (let gx = 0; gx < this.size; gx++) {
            let Zx;
            switch (xx) {
              case 0:
                Zx = (gx + px) % 2 === 0;
                break;
              case 1:
                Zx = px % 2 === 0;
                break;
              case 2:
                Zx = gx % 3 === 0;
                break;
              case 3:
                Zx = (gx + px) % 3 === 0;
                break;
              case 4:
                Zx = (Math.floor(gx / 3) + Math.floor(px / 2)) % 2 === 0;
                break;
              case 5:
                Zx = gx * px % 2 + gx * px % 3 === 0;
                break;
              case 6:
                Zx = (gx * px % 2 + gx * px % 3) % 2 === 0;
                break;
              case 7:
                Zx = ((gx + px) % 2 + gx * px % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[px][gx] && Zx && (this.modules[px][gx] = !this.modules[px][gx])
          }
      }
      getPenaltyScore() {
        let xx = 0;
        for (let Zx = 0; Zx < this.size; Zx++) {
          let px = !1,
            gx = 0;
          const Px = [0, 0, 0, 0, 0, 0, 0];
          for (let Ux = 0; Ux < this.size; Ux++) this.modules[Zx][Ux] === px ? (gx++, 5 === gx ? xx += 3 : gx > 5 && xx++) : (this.finderPenaltyAddHistory(gx, Px), px || (xx += 40 * this.finderPenaltyCountPatterns(Px)), px = this.modules[Zx][Ux], gx = 1);
          xx += 40 * this.finderPenaltyTerminateAndCount(px, gx, Px)
        }
        for (let Zx = 0; Zx < this.size; Zx++) {
          let px = !1,
            gx = 0;
          const Px = [0, 0, 0, 0, 0, 0, 0];
          for (let Ux = 0; Ux < this.size; Ux++) this.modules[Ux][Zx] === px ? (gx++, 5 === gx ? xx += 3 : gx > 5 && xx++) : (this.finderPenaltyAddHistory(gx, Px), px || (xx += 40 * this.finderPenaltyCountPatterns(Px)), px = this.modules[Ux][Zx], gx = 1);
          xx += 40 * this.finderPenaltyTerminateAndCount(px, gx, Px)
        }
        for (let Zx = 0; Zx < this.size - 1; Zx++)
          for (let px = 0; px < this.size - 1; px++) {
            const gx = this.modules[Zx][px];
            gx === this.modules[Zx][px + 1] && gx === this.modules[Zx + 1][px] && gx === this.modules[Zx + 1][px + 1] && (xx += 3)
          }
        let px = 0;
        for (const Zx of this.modules) px = Zx.reduce(((xx, px) => xx + (px ? 1 : 0)), px);
        const gx = this.size * this.size;
        return xx += 10 * (Math.ceil(Math.abs(20 * px - 10 * gx) / gx) - 1), xx
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const xx = Math.floor(this.version / 7) + 2,
            px = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * xx - 2)),
            gx = [6];
          for (let Zx = this.size - 7; gx.length < xx; Zx -= px) gx.splice(1, 0, Zx);
          return gx
        }
      }
      finderPenaltyCountPatterns(xx) {
        const px = xx[1],
          gx = px > 0 && xx[2] === px && xx[3] === 3 * px && xx[4] === px && xx[5] === px;
        return (gx && xx[0] >= 4 * px && xx[6] >= px ? 1 : 0) + (gx && xx[6] >= 4 * px && xx[0] >= px ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(xx, px, gx) {
        return xx && (this.finderPenaltyAddHistory(px, gx), px = 0), px += this.size, this.finderPenaltyAddHistory(px, gx), this.finderPenaltyCountPatterns(gx)
      }
      finderPenaltyAddHistory(xx, px) {
        0 === px[0] && (xx += this.size), px.pop(), px.unshift(xx)
      }
    }

    function cx(xx, px, gx) {
      if (px < 0 || px > 31 || xx >>> px !== 0) throw new RangeError("Value out of range");
      for (let Zx = px - 1; Zx >= 0; Zx--) gx.push(xx >>> Zx & 1)
    }

    function vx(xx, px) {
      return 0 !== (xx >>> px & 1)
    }
    class dx {
      constructor(xx, px, gx) {
        if (this.mode = xx, this.numChars = px, this.bitData = gx, px < 0) throw new RangeError("Invalid argument");
        this.bitData = gx.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Yx = [1, 10, 12, 14],
      qx = [2, 9, 11, 13],
      hx = [4, 8, 16, 16];

    function nx(xx, px) {
      return xx[Math.floor((px + 7) / 17) + 1]
    }

    function ox(xx) {
      const px = [];
      for (const gx of xx) cx(gx, 8, px);
      return new dx(hx, xx.length, px)
    }

    function Lx(xx) {
      if (!Cx(xx)) throw new RangeError("String contains non-numeric characters");
      const px = [];
      for (let gx = 0; gx < xx.length;) {
        const Zx = Math.min(xx.length - gx, 3);
        cx(Number.parseInt(xx.substring(gx, gx + Zx), 10), 3 * Zx + 1, px), gx += Zx
      }
      return new dx(Yx, xx.length, px)
    }

    function Tx(xx) {
      if (!Hx(xx)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const px = [];
      let gx;
      for (gx = 0; gx + 2 <= xx.length; gx += 2) {
        let Zx = 45 * sx.indexOf(xx.charAt(gx));
        Zx += sx.indexOf(xx.charAt(gx + 1)), cx(Zx, 11, px)
      }
      return gx < xx.length && cx(sx.indexOf(xx.charAt(gx)), 6, px), new dx(qx, xx.length, px)
    }

    function Cx(xx) {
      return zx.test(xx)
    }

    function Hx(xx) {
      return kx.test(xx)
    }

    function Bx(xx, px) {
      let gx = 0;
      for (const Zx of xx) {
        const xx = nx(Zx.mode, px);
        if (Zx.numChars >= 1 << xx) return Number.POSITIVE_INFINITY;
        gx += 4 + xx + Zx.bitData.length
      }
      return gx
    }

    function ex(xx) {
      xx = encodeURI(xx);
      const px = [];
      for (let gx = 0; gx < xx.length; gx++) "%" !== xx.charAt(gx) ? px.push(xx.charCodeAt(gx)) : (px.push(Number.parseInt(xx.substring(gx + 1, gx + 3), 16)), gx += 2);
      return px
    }

    function Xx(xx) {
      if (xx < ax || xx > wx) throw new RangeError("Version number out of range");
      let px = (16 * xx + 128) * xx + 64;
      if (xx >= 2) {
        const gx = Math.floor(xx / 7) + 2;
        px -= (25 * gx - 10) * gx - 55, xx >= 7 && (px -= 36)
      }
      return px
    }

    function yx(xx, px) {
      return Math.floor(Xx(xx) / 8) - Nx[px[0]][xx] * lx[px[0]][xx]
    }

    function Dx(xx, px) {
      const gx = px.map((xx => 0));
      for (const Zx of xx) {
        const xx = Zx ^ gx.shift();
        gx.push(0), px.forEach(((px, Zx) => gx[Zx] ^= Jx(px, xx)))
      }
      return gx
    }

    function Jx(xx, px) {
      if (xx >>> 8 !== 0 || px >>> 8 !== 0) throw new RangeError("Byte out of range");
      let gx = 0;
      for (let Zx = 7; Zx >= 0; Zx--) gx = gx << 1 ^ 285 * (gx >>> 7), gx ^= (px >>> Zx & 1) * xx;
      return gx
    }

    function Qx(xx, px) {
      const {
        ecc: gx = "L",
        boostEcc: Zx = !1,
        minVersion: zx = 1,
        maxVersion: kx = 40,
        maskPattern: sx = -1,
        border: Nx = 1
      } = px || {}, lx = "string" === typeof xx ? "" === (vx = xx) ? [] : Cx(vx) ? [Lx(vx)] : Hx(vx) ? [Tx(vx)] : [ox(ex(vx))] : Array.isArray(xx) ? [ox(xx)] : void 0;
      var vx;
      if (!lx) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof xx);
      const dx = function(xx, px) {
          let gx, Zx, Px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            zx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            kx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(ax <= Px && Px <= fx && fx <= wx) || zx < -1 || zx > 7) throw new RangeError("Invalid value");
          for (gx = Px;; gx++) {
            const Px = 8 * yx(gx, px),
              Ux = Bx(xx, gx);
            if (Ux <= Px) {
              Zx = Ux;
              break
            }
            if (gx >= fx) throw new RangeError("Data too long")
          }
          for (const ax of [Ux, bx, Fx]) kx && Zx <= 8 * yx(gx, ax) && (px = ax);
          const sx = [];
          for (const Ux of xx) {
            cx(Ux.mode[0], 4, sx), cx(Ux.numChars, nx(Ux.mode, gx), sx);
            for (const xx of Ux.getData()) sx.push(xx)
          }
          const Nx = 8 * yx(gx, px);
          cx(0, Math.min(4, Nx - sx.length), sx), cx(0, (8 - sx.length % 8) % 8, sx);
          for (let Ux = 236; sx.length < Nx; Ux ^= 253) cx(Ux, 8, sx);
          const lx = Array.from({
            length: Math.ceil(sx.length / 8)
          }, (() => 0));
          return sx.forEach(((xx, px) => lx[px >>> 3] |= xx << 7 - (7 & px))), new Ix(gx, px, lx, zx)
        }(lx, fx[gx], zx, kx, sx, Zx),
        Yx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!px) return xx;
          const {
            size: gx
          } = xx, Zx = gx + 2 * px;
          xx.size = Zx, xx.data.forEach((xx => {
            for (let gx = 0; gx < px; gx++) xx.unshift(!1), xx.push(!1)
          }));
          for (let Px = 0; Px < px; Px++) xx.data.unshift(Array.from({
            length: Zx
          }, (xx => !1))), xx.data.push(Array.from({
            length: Zx
          }, (xx => !1)));
          const Ux = Px.Border;
          xx.types.forEach((xx => {
            for (let gx = 0; gx < px; gx++) xx.unshift(Ux), xx.push(Ux)
          }));
          for (let Px = 0; Px < px; Px++) xx.types.unshift(Array.from({
            length: Zx
          }, (xx => Ux))), xx.types.push(Array.from({
            length: Zx
          }, (xx => Ux)));
          return xx
        }({
          version: dx.version,
          maskPattern: dx.mask,
          size: dx.size,
          data: dx.modules,
          types: dx.types
        }, Nx);
      return px?.invert && (Yx.data = Yx.data.map((xx => xx.map((xx => !xx))))), px?.onEncoded?.(Yx), Yx
    }
    var Kx = gx(859),
      Wx = gx(441),
      tx = gx(36823),
      Ox = gx(5168),
      Vx = gx(1540),
      Mx = gx(5195),
      Gx = gx(5199),
      Sx = gx(1526);
    const ux = "DevPhoneTest";

    function ix() {
      const [xx, px] = (0, Zx.useState)((() => (0, Gx.j)(window.location.hostname, (0, Mx.m)()) ? window.location.href : void 0));
      return (0, Zx.useEffect)((() => {
        if (void 0 !== xx) return;
        let gx = !0;
        return async function() {
          if ((0, Kx.g)(Wx.b.localDomain)) return Wx.b.localDomain;
          try {
            const xx = await fetch(Kx.b, {
                cache: "no-store"
              }),
              {
                addresses: px
              } = await xx.json();
            return Array.isArray(px) && "string" === typeof px[0] ? px[0] : null
          } catch (xx) {
            return console.warn("The dev server gave no LAN address for the phone link", xx), null
          }
        }().then((xx => {
          gx && px((0, Gx.m)(window.location.href, xx, (0, Mx.m)()))
        })), () => {
          gx = !1
        }
      }), [xx]), xx
    }

    function rx(xx) {
      let {
        text: px
      } = xx;
      const {
        data: gx,
        size: Px
      } = (0, Zx.useMemo)((() => Qx(px, {
        ecc: "M",
        border: 4
      })), [px]), Ux = gx.flatMap(((xx, px) => xx.map(((xx, gx) => xx ? `M${gx} ${px}h1v1h-1z` : "")))).join("");
      return (0, Sx.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Px} ${Px}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": px,
        children: [(0, Sx.jsx)("rect", {
          width: Px,
          height: Px,
          fill: "white"
        }), (0, Sx.jsx)("path", {
          d: Ux,
          fill: "black"
        })]
      })
    }

    function mx(xx) {
      let {
        onDismiss: px
      } = xx;
      const gx = ix(),
        Px = (0, Zx.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Ox.f)("skipped"), (0, Zx.useEffect)((() => ((0, Vx.u)(ux, {
        overridesPause: !0
      }), () => {
        (0, Vx.q)(ux)
      })), []);
      return (0, Sx.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Sx.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Sx.jsx)("span", {
            onClick: () => {
              const xx = performance.now();
              Px.current = {
                run: (0, Gx.h)(Px.current.run, Px.current.at, xx),
                at: xx
              }, Px.current.run >= Gx.e && ((0, Mx.b)(), px())
            },
            children: "p"
          }), "hone"]
        }), null === gx && (0, Sx.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== gx && void 0 !== gx && (0, Sx.jsxs)(Sx.Fragment, {
          children: [(0, Sx.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Sx.jsx)(rx, {
            text: gx
          }), (0, Sx.jsx)(tx.e, {
            text: gx,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);