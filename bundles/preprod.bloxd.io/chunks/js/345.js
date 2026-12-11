export const id = 345;
export const ids = [345];
export const modules = {
  54025: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ReadExrDataAsync: () => pE,
      _ExrTextureLoader: () => TE
    });
    var Kx = Hx(41392),
      rx = Hx(41544),
      vx = Hx(41617);
    const Bx = 4,
      ox = 4,
      fx = 1,
      cx = 2,
      Tx = 8,
      px = 65536,
      hx = px >> 3,
      Px = 14,
      Zx = 65537,
      jx = 1 << Px,
      Yx = jx - 1,
      Sx = 59,
      dx = 63,
      Gx = 2 + dx - Sx;
    var ux, ax;

    function Rx(xx, Ex) {
      const Hx = new Uint8Array(xx);
      let Kx = 0;
      for (; 0 != Hx[Ex.value + Kx];) Kx += 1;
      const rx = (new TextDecoder).decode(Hx.slice(Ex.value, Ex.value + Kx));
      return Ex.value = Ex.value + Kx + 1, rx
    }

    function tx(xx, Ex) {
      const Hx = xx.getInt32(Ex.value, !0);
      return Ex.value += Bx, Hx
    }

    function Ax(xx, Ex) {
      const Hx = xx.getUint32(Ex.value, !0);
      return Ex.value += Bx, Hx
    }

    function bx(xx, Ex) {
      const Hx = xx.getUint8(Ex.value);
      return Ex.value += fx, Hx
    }

    function Qx(xx, Ex) {
      const Hx = xx.getUint16(Ex.value, !0);
      return Ex.value += cx, Hx
    }

    function nx(xx, Ex) {
      const Hx = xx[Ex.value];
      return Ex.value += fx, Hx
    }

    function wx(xx, Ex) {
      let Hx;
      return Hx = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(Ex.value, !0)) : xx.getUint32(Ex.value + 4, !0) + Number(xx.getUint32(Ex.value, !0) << 32), Ex.value += Tx, Hx
    }

    function Dx(xx, Ex) {
      const Hx = xx.getFloat32(Ex.value, !0);
      return Ex.value += ox, Hx
    }

    function Fx(xx, Ex) {
      return (0, vx.d)(Qx(xx, Ex))
    }

    function Xx(xx, Ex) {
      return (0, vx.i)((0, rx.b)(Dx(xx, Ex), -vx.h, vx.h))
    }

    function qx(xx, Ex, Hx, Kx) {
      switch (Hx) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(xx, Ex, Hx) {
            const Kx = (new TextDecoder).decode(new Uint8Array(xx).slice(Ex.value, Ex.value + Hx));
            return Ex.value = Ex.value + Hx, Kx
          }(xx.buffer, Ex, Kx);
        case "chlist":
          return function(xx, Ex, Hx) {
            const Kx = Ex.value,
              rx = [];
            for (; Ex.value < Kx + Hx - 1;) {
              const Hx = Rx(xx.buffer, Ex),
                Kx = tx(xx, Ex),
                vx = bx(xx, Ex);
              Ex.value += 3;
              const Bx = tx(xx, Ex),
                ox = tx(xx, Ex);
              rx.push({
                name: Hx,
                pixelType: Kx,
                pLinear: vx,
                xSampling: Bx,
                ySampling: ox
              })
            }
            return Ex.value += 1, rx
          }(xx, Ex, Kx);
        case "chromaticities":
          return function(xx, Ex) {
            return {
              redX: Dx(xx, Ex),
              redY: Dx(xx, Ex),
              greenX: Dx(xx, Ex),
              greenY: Dx(xx, Ex),
              blueX: Dx(xx, Ex),
              blueY: Dx(xx, Ex),
              whiteX: Dx(xx, Ex),
              whiteY: Dx(xx, Ex)
            }
          }(xx, Ex);
        case "compression":
          return function(xx, Ex) {
            return bx(xx, Ex)
          }(xx, Ex);
        case "box2i":
          return function(xx, Ex) {
            return {
              xMin: tx(xx, Ex),
              yMin: tx(xx, Ex),
              xMax: tx(xx, Ex),
              yMax: tx(xx, Ex)
            }
          }(xx, Ex);
        case "lineOrder":
          return function(xx, Ex) {
            const Hx = bx(xx, Ex);
            return ax[Hx]
          }(xx, Ex);
        case "float":
          return Dx(xx, Ex);
        case "v2f":
          return function(xx, Ex) {
            return [Dx(xx, Ex), Dx(xx, Ex)]
          }(xx, Ex);
        case "v3f":
          return function(xx, Ex) {
            return [Dx(xx, Ex), Dx(xx, Ex), Dx(xx, Ex)]
          }(xx, Ex);
        case "int":
          return tx(xx, Ex);
        case "rational":
          return function(xx, Ex) {
            return [tx(xx, Ex), Ax(xx, Ex)]
          }(xx, Ex);
        case "timecode":
          return function(xx, Ex) {
            return [Ax(xx, Ex), Ax(xx, Ex)]
          }(xx, Ex);
        case "preview":
          return Ex.value += Kx, "skipped";
        default:
          return void(Ex.value += Kx)
      }
    }

    function gx(xx) {
      for (let Ex = 1; Ex < xx.length; Ex++) {
        const Hx = xx[Ex - 1] + xx[Ex] - 128;
        xx[Ex] = Hx
      }
    }

    function Vx(xx, Ex) {
      let Hx = 0,
        Kx = Math.floor((xx.length + 1) / 2),
        rx = 0;
      const vx = xx.length - 1;
      for (; !(rx > vx) && (Ex[rx++] = xx[Hx++], !(rx > vx));) Ex[rx++] = xx[Kx++]
    }! function(xx) {
      xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(ux || (ux = {})),
    function(xx) {
      xx[xx.INCREASING_Y = 0] = "INCREASING_Y", xx[xx.DECREASING_Y = 1] = "DECREASING_Y"
    }(ax || (ax = {}));
    const Ix = 20000630;

    function lx(xx, Ex) {
      if (xx.getUint32(0, !0) != Ix) throw new Error("Incorrect OpenEXR format");
      const Hx = xx.getUint8(4),
        rx = xx.getUint8(5),
        vx = {
          singleTile: !!(2 & rx),
          longName: !!(4 & rx),
          deepFormat: !!(8 & rx),
          multiPart: !!(16 & rx)
        };
      Ex.value = 8;
      const Bx = {};
      let ox = !0;
      for (; ox;) {
        const Hx = Rx(xx.buffer, Ex);
        if (Hx) {
          const rx = Rx(xx.buffer, Ex),
            vx = qx(xx, Ex, rx, Ax(xx, Ex));
          void 0 === vx ? Kx.d.Warn(`Unknown header attribute type ${rx}'.`) : Bx[Hx] = vx
        } else ox = !1
      }
      if (0 != (-5 & rx)) throw new Error("Unsupported file format");
      return {
        version: Hx,
        spec: vx,
        ...Bx
      }
    }
    const yx = 32768,
      Ux = 65535;

    function kx(xx, Ex, Hx, Kx, rx) {
      for (; Hx < xx;) Ex = Ex << 8 | nx(Kx, rx), Hx += 8;
      return {
        l: Ex >> (Hx -= xx) & (1 << xx) - 1,
        c: Ex,
        lc: Hx
      }
    }

    function Mx(xx, Ex, Hx, Kx) {
      return {
        c: xx = xx << 8 | nx(Hx, Kx),
        lc: Ex += 8
      }
    }

    function Jx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
      if (xx == Ex) {
        if (Kx < 8) {
          const xx = Mx(Hx, Kx, rx, vx);
          Hx = xx.c, Kx = xx.lc
        }
        let xx = Hx >> (Kx -= 8);
        if (xx = new Uint8Array([xx])[0], ox.value + xx > fx) return null;
        const Ex = Bx[ox.value - 1];
        for (; xx-- > 0;) Bx[ox.value++] = Ex
      } else {
        if (!(ox.value < fx)) return null;
        Bx[ox.value++] = xx
      }
      return {
        c: Hx,
        lc: Kx
      }
    }
    const ex = new Array(59);

    function mx(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = Ex;
      let ox = 0,
        fx = 0;
      for (; Kx <= rx; Kx++) {
        if (Bx.value - Ex.value > Hx) return;
        let cx = kx(6, ox, fx, xx, Bx);
        const Tx = cx.l;
        if (ox = cx.c, fx = cx.lc, vx[Kx] = Tx, Tx == dx) {
          if (Bx.value - Ex.value > Hx) throw new Error("Error in HufUnpackEncTable");
          cx = kx(8, ox, fx, xx, Bx);
          let Tx = cx.l + Gx;
          if (ox = cx.c, fx = cx.lc, Kx + Tx > rx + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Tx--;) vx[Kx++] = 0;
          Kx--
        } else if (Tx >= Sx) {
          let xx = Tx - Sx + 2;
          if (Kx + xx > rx + 1) throw new Error("Error in HufUnpackEncTable");
          for (; xx--;) vx[Kx++] = 0;
          Kx--
        }
      }! function(xx) {
        for (let Hx = 0; Hx <= 58; ++Hx) ex[Hx] = 0;
        for (let Hx = 0; Hx < Zx; ++Hx) ex[xx[Hx]] += 1;
        let Ex = 0;
        for (let Hx = 58; Hx > 0; --Hx) {
          const xx = Ex + ex[Hx] >> 1;
          ex[Hx] = Ex, Ex = xx
        }
        for (let Hx = 0; Hx < Zx; ++Hx) {
          const Ex = xx[Hx];
          Ex > 0 && (xx[Hx] = Ex | ex[Ex]++ << 6)
        }
      }(vx)
    }

    function Lx(xx) {
      return 63 & xx
    }

    function Ox(xx) {
      return xx >> 6
    }

    function Wx(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = Hx.value,
        ox = Ax(Ex, Hx),
        fx = Ax(Ex, Hx);
      Hx.value += 4;
      const cx = Ax(Ex, Hx);
      if (Hx.value += 4, ox < 0 || ox >= Zx || fx < 0 || fx >= Zx) throw new Error("Wrong HUF_ENCSIZE");
      const Tx = new Array(Zx),
        px = new Array(jx);
      ! function(xx) {
        for (let Ex = 0; Ex < jx; Ex++) xx[Ex] = {}, xx[Ex].len = 0, xx[Ex].lit = 0, xx[Ex].p = null
      }(px);
      if (mx(xx, Hx, Kx - (Hx.value - Bx), ox, fx, Tx), cx > 8 * (Kx - (Hx.value - Bx))) throw new Error("Wrong hufUncompress");
      ! function(xx, Ex, Hx, Kx) {
        for (; Ex <= Hx; Ex++) {
          const Hx = Ox(xx[Ex]),
            rx = Lx(xx[Ex]);
          if (Hx >> rx) throw new Error("Invalid table entry");
          if (rx > Px) {
            const xx = Kx[Hx >> rx - Px];
            if (xx.len) throw new Error("Invalid table entry");
            if (xx.lit++, xx.p) {
              const Ex = xx.p;
              xx.p = new Array(xx.lit);
              for (let Hx = 0; Hx < xx.lit - 1; ++Hx) xx.p[Hx] = Ex[Hx]
            } else xx.p = new Array(1);
            xx.p[xx.lit - 1] = Ex
          } else if (rx) {
            let xx = 0;
            for (let vx = 1 << Px - rx; vx > 0; vx--) {
              const vx = Kx[(Hx << Px - rx) + xx];
              if (vx.len || vx.p) throw new Error("Invalid table entry");
              vx.len = rx, vx.lit = Ex, xx++
            }
          }
        }
      }(Tx, ox, fx, px),
      function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        let cx = 0,
          Tx = 0;
        const px = Bx,
          hx = Math.trunc(Kx.value + (rx + 7) / 8);
        for (; Kx.value < hx;) {
          let rx = Mx(cx, Tx, Hx, Kx);
          for (cx = rx.c, Tx = rx.lc; Tx >= Px;) {
            const Bx = Ex[cx >> Tx - Px & Yx];
            if (Bx.len) {
              Tx -= Bx.len;
              const xx = Jx(Bx.lit, vx, cx, Tx, Hx, Kx, ox, fx, px);
              xx && (cx = xx.c, Tx = xx.lc)
            } else {
              if (!Bx.p) throw new Error("hufDecode issues");
              let Ex;
              for (Ex = 0; Ex < Bx.lit; Ex++) {
                const Px = Lx(xx[Bx.p[Ex]]);
                for (; Tx < Px && Kx.value < hx;) rx = Mx(cx, Tx, Hx, Kx), cx = rx.c, Tx = rx.lc;
                if (Tx >= Px && Ox(xx[Bx.p[Ex]]) == (cx >> Tx - Px & (1 << Px) - 1)) {
                  Tx -= Px;
                  const xx = Jx(Bx.p[Ex], vx, cx, Tx, Hx, Kx, ox, fx, px);
                  xx && (cx = xx.c, Tx = xx.lc);
                  break
                }
              }
              if (Ex == Bx.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Zx = 8 - rx & 7;
        for (cx >>= Zx, Tx -= Zx; Tx > 0;) {
          const xx = Ex[cx << Px - Tx & Yx];
          if (!xx.len) throw new Error("HufDecode issues");
          {
            Tx -= xx.len;
            const Ex = Jx(xx.lit, vx, cx, Tx, Hx, Kx, ox, fx, px);
            Ex && (cx = Ex.c, Tx = Ex.lc)
          }
        }
      }(Tx, px, xx, Hx, cx, fx, vx, rx, {
        value: 0
      })
    }

    function ix(xx) {
      return 65535 & xx
    }

    function zx(xx) {
      const Ex = ix(xx);
      return Ex > 32767 ? Ex - 65536 : Ex
    }

    function Nx(xx, Ex) {
      const Hx = zx(xx),
        Kx = zx(Ex),
        rx = Hx + (1 & Kx) + (Kx >> 1);
      return {
        a: rx,
        b: rx - Kx
      }
    }

    function Cx(xx, Ex) {
      const Hx = ix(xx),
        Kx = ix(Ex),
        rx = Hx - (Kx >> 1) & Ux;
      return {
        a: Kx + rx - yx & Ux,
        b: rx
      }
    }

    function sx(xx, Ex, Hx, Kx, rx, vx, Bx) {
      const ox = Bx < 16384,
        fx = Hx > rx ? rx : Hx;
      let cx, Tx, px = 1;
      for (; px <= fx;) px <<= 1;
      for (px >>= 1, cx = px, px >>= 1; px >= 1;) {
        Tx = 0;
        const Bx = Tx + vx * (rx - cx),
          fx = vx * px,
          hx = vx * cx,
          Px = Kx * px,
          Zx = Kx * cx;
        let jx, Yx, Sx, dx;
        for (; Tx <= Bx; Tx += hx) {
          let rx = Tx;
          const vx = Tx + Kx * (Hx - cx);
          for (; rx <= vx; rx += Zx) {
            const Hx = rx + Px,
              Kx = rx + fx,
              vx = Kx + Px;
            if (ox) {
              let Bx = Nx(xx[rx + Ex], xx[Kx + Ex]);
              jx = Bx.a, Sx = Bx.b, Bx = Nx(xx[Hx + Ex], xx[vx + Ex]), Yx = Bx.a, dx = Bx.b, Bx = Nx(jx, Yx), xx[rx + Ex] = Bx.a, xx[Hx + Ex] = Bx.b, Bx = Nx(Sx, dx), xx[Kx + Ex] = Bx.a, xx[vx + Ex] = Bx.b
            } else {
              let Bx = Cx(xx[rx + Ex], xx[Kx + Ex]);
              jx = Bx.a, Sx = Bx.b, Bx = Cx(xx[Hx + Ex], xx[vx + Ex]), Yx = Bx.a, dx = Bx.b, Bx = Cx(jx, Yx), xx[rx + Ex] = Bx.a, xx[Hx + Ex] = Bx.b, Bx = Cx(Sx, dx), xx[Kx + Ex] = Bx.a, xx[vx + Ex] = Bx.b
            }
          }
          if (Hx & px) {
            const Hx = rx + fx;
            let Kx;
            Kx = ox ? Nx(xx[rx + Ex], xx[Hx + Ex]) : Cx(xx[rx + Ex], xx[Hx + Ex]), jx = Kx.a, xx[Hx + Ex] = Kx.b, xx[rx + Ex] = jx
          }
        }
        if (rx & px) {
          let rx = Tx;
          const vx = Tx + Kx * (Hx - cx);
          for (; rx <= vx; rx += Zx) {
            const Hx = rx + Px;
            let Kx;
            Kx = ox ? Nx(xx[rx + Ex], xx[Hx + Ex]) : Cx(xx[rx + Ex], xx[Hx + Ex]), jx = Kx.a, xx[Hx + Ex] = Kx.b, xx[rx + Ex] = jx
          }
        }
        cx = px, px >>= 1
      }
      return Tx
    }

    function xE(xx) {
      return new DataView(xx.array.buffer, xx.offset.value, xx.size)
    }

    function EE(xx) {
      const Ex = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
        Hx = new Uint8Array(function(xx) {
          let Ex = xx.byteLength;
          const Hx = [];
          let Kx = 0;
          const rx = new DataView(xx);
          for (; Ex > 0;) {
            const xx = rx.getInt8(Kx++);
            if (xx < 0) {
              const vx = -xx;
              Ex -= vx + 1;
              for (let xx = 0; xx < vx; xx++) Hx.push(rx.getUint8(Kx++))
            } else {
              const vx = xx;
              Ex -= 2;
              const Bx = rx.getUint8(Kx++);
              for (let xx = 0; xx < vx + 1; xx++) Hx.push(Bx)
            }
          }
          return Hx
        }(Ex)),
        Kx = new Uint8Array(Hx.length);
      return gx(Hx), Vx(Hx, Kx), new DataView(Kx.buffer)
    }

    function HE(xx) {
      const Ex = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        Hx = fflate.unzlibSync(Ex),
        Kx = new Uint8Array(Hx.length);
      return gx(Hx), Vx(Hx, Kx), new DataView(Kx.buffer)
    }

    function KE(xx) {
      const Ex = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        Hx = fflate.unzlibSync(Ex),
        Kx = xx.lines * xx.channels * xx.width,
        rx = 1 == xx.type ? new Uint16Array(Kx) : new Uint32Array(Kx);
      let vx = 0,
        Bx = 0;
      const ox = new Array(4);
      for (let fx = 0; fx < xx.lines; fx++)
        for (let Ex = 0; Ex < xx.channels; Ex++) {
          let Ex = 0;
          switch (xx.type) {
            case 1:
              ox[0] = vx, ox[1] = ox[0] + xx.width, vx = ox[1] + xx.width;
              for (let Kx = 0; Kx < xx.width; ++Kx) {
                Ex += Hx[ox[0]++] << 8 | Hx[ox[1]++], rx[Bx] = Ex, Bx++
              }
              break;
            case 2:
              ox[0] = vx, ox[1] = ox[0] + xx.width, ox[2] = ox[1] + xx.width, vx = ox[2] + xx.width;
              for (let Kx = 0; Kx < xx.width; ++Kx) {
                Ex += Hx[ox[0]++] << 24 | Hx[ox[1]++] << 16 | Hx[ox[2]++] << 8, rx[Bx] = Ex, Bx++
              }
          }
        }
      return new DataView(rx.buffer)
    }

    function rE(xx) {
      const Ex = xx.viewer,
        Hx = {
          value: xx.offset.value
        },
        Kx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
        rx = new Uint8Array(hx);
      let vx = 0;
      const Bx = new Array(xx.channels);
      for (let cx = 0; cx < xx.channels; cx++) Bx[cx] = {}, Bx[cx].start = vx, Bx[cx].end = Bx[cx].start, Bx[cx].nx = xx.width, Bx[cx].ny = xx.lines, Bx[cx].size = xx.type, vx += Bx[cx].nx * Bx[cx].ny * Bx[cx].size;
      const ox = Qx(Ex, Hx),
        fx = Qx(Ex, Hx);
      if (fx >= hx) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (ox <= fx)
        for (let cx = 0; cx < fx - ox + 1; cx++) rx[cx + ox] = bx(Ex, Hx);
      const Tx = new Uint16Array(px),
        Px = function(xx, Ex) {
          let Hx = 0;
          for (let rx = 0; rx < px; ++rx)(0 == rx || xx[rx >> 3] & 1 << (7 & rx)) && (Ex[Hx++] = rx);
          const Kx = Hx - 1;
          for (; Hx < px;) Ex[Hx++] = 0;
          return Kx
        }(rx, Tx),
        Zx = Ax(Ex, Hx);
      Wx(xx.array, Ex, Hx, Zx, Kx, vx);
      for (let cx = 0; cx < xx.channels; ++cx) {
        const xx = Bx[cx];
        for (let Ex = 0; Ex < Bx[cx].size; ++Ex) sx(Kx, xx.start + Ex, xx.nx, xx.size, xx.ny, xx.nx * xx.size, Px)
      }! function(xx, Ex, Hx) {
        for (let Kx = 0; Kx < Hx; ++Kx) Ex[Kx] = xx[Ex[Kx]]
      }(Tx, Kx, vx);
      let jx = 0;
      const Yx = new Uint8Array(Kx.buffer.byteLength);
      for (let px = 0; px < xx.lines; px++)
        for (let Ex = 0; Ex < xx.channels; Ex++) {
          const xx = Bx[Ex],
            Hx = xx.nx * xx.size,
            rx = new Uint8Array(Kx.buffer, xx.end * cx, Hx * cx);
          Yx.set(rx, jx), jx += Hx * cx, xx.end += Hx
        }
      return new DataView(Yx.buffer)
    }
    var vE, BE = Hx(41636);
    ! function(xx) {
      xx[xx.Float = 0] = "Float", xx[xx.HalfFloat = 1] = "HalfFloat"
    }(vE || (vE = {}));
    class oE {}
    async function fE(xx, Ex, Hx, Kx) {
      const rx = {
        size: 0,
        viewer: Ex,
        array: new Uint8Array(Ex.buffer),
        offset: Hx,
        width: xx.dataWindow.xMax - xx.dataWindow.xMin + 1,
        height: xx.dataWindow.yMax - xx.dataWindow.yMin + 1,
        channels: xx.channels.length,
        channelLineOffsets: {},
        scanOrder: () => 0,
        bytesPerLine: 0,
        outLineWidth: 0,
        lines: 0,
        scanlineBlockSize: 0,
        inputSize: null,
        type: 0,
        uncompress: null,
        getter: () => 0,
        format: 5,
        outputChannels: 0,
        decodeChannels: {},
        blockCount: null,
        byteArray: null,
        linearSpace: !1,
        textureType: 0
      };
      switch (xx.compression) {
        case ux.NO_COMPRESSION:
          rx.lines = 1, rx.uncompress = xE;
          break;
        case ux.RLE_COMPRESSION:
          rx.lines = 1, rx.uncompress = EE;
          break;
        case ux.ZIPS_COMPRESSION:
          rx.lines = 1, rx.uncompress = HE, await BE.e.LoadScriptAsync(oE.FFLATEUrl);
          break;
        case ux.ZIP_COMPRESSION:
          rx.lines = 16, rx.uncompress = HE, await BE.e.LoadScriptAsync(oE.FFLATEUrl);
          break;
        case ux.PIZ_COMPRESSION:
          rx.lines = 32, rx.uncompress = rE;
          break;
        case ux.PXR24_COMPRESSION:
          rx.lines = 16, rx.uncompress = KE, await BE.e.LoadScriptAsync(oE.FFLATEUrl);
          break;
        default:
          throw new Error(ux[xx.compression] + " is unsupported")
      }
      rx.scanlineBlockSize = rx.lines;
      const vx = {};
      for (const ox of xx.channels) switch (ox.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          vx[ox.name] = !0, rx.type = ox.pixelType
      }
      let Bx = !1;
      if (vx.R && vx.G && vx.B && vx.A) rx.outputChannels = 4, rx.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vx.R && vx.G && vx.B) Bx = !0, rx.outputChannels = 4, rx.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vx.R && vx.G) rx.outputChannels = 2, rx.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (vx.R) rx.outputChannels = 1, rx.decodeChannels = {
        R: 0
      };
      else {
        if (!vx.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        rx.outputChannels = 1, rx.decodeChannels = {
          Y: 0
        }
      }
      if (1 === rx.type) switch (Kx) {
        case vE.Float:
          rx.getter = Fx, rx.inputSize = cx;
          break;
        case vE.HalfFloat:
          rx.getter = Qx, rx.inputSize = cx
      } else {
        if (2 !== rx.type) throw new Error("Unsupported pixelType " + rx.type + " for " + xx.compression);
        switch (Kx) {
          case vE.Float:
            rx.getter = Dx, rx.inputSize = ox;
            break;
          case vE.HalfFloat:
            rx.getter = Xx, rx.inputSize = ox
        }
      }
      rx.blockCount = rx.height / rx.scanlineBlockSize;
      for (let ox = 0; ox < rx.blockCount; ox++) wx(Ex, Hx);
      const fx = rx.width * rx.height * rx.outputChannels;
      switch (Kx) {
        case vE.Float:
          rx.byteArray = new Float32Array(fx), rx.textureType = 1, Bx && rx.byteArray.fill(1, 0, fx);
          break;
        case vE.HalfFloat:
          rx.byteArray = new Uint16Array(fx), rx.textureType = 2, Bx && rx.byteArray.fill(15360, 0, fx);
          break;
        default:
          throw new Error("Unsupported type: " + Kx)
      }
      let Tx = 0;
      for (const ox of xx.channels) void 0 !== rx.decodeChannels[ox.name] && (rx.channelLineOffsets[ox.name] = Tx * rx.width), Tx += 2 * ox.pixelType;
      return rx.bytesPerLine = rx.width * Tx, rx.outLineWidth = rx.width * rx.outputChannels, "INCREASING_Y" === xx.lineOrder ? rx.scanOrder = xx => xx : rx.scanOrder = xx => rx.height - 1 - xx, 4 == rx.outputChannels ? (rx.format = 5, rx.linearSpace = !0) : (rx.format = 6, rx.linearSpace = !1), rx
    }

    function cE(xx, Ex, Hx, Kx) {
      const rx = {
        value: 0
      };
      for (let vx = 0; vx < xx.height / xx.scanlineBlockSize; vx++) {
        const Bx = tx(Hx, Kx) - Ex.dataWindow.yMin;
        xx.size = Ax(Hx, Kx), xx.lines = Bx + xx.scanlineBlockSize > xx.height ? xx.height - Bx : xx.scanlineBlockSize;
        const ox = xx.size < xx.lines * xx.bytesPerLine && xx.uncompress ? xx.uncompress(xx) : xE(xx);
        Kx.value += xx.size;
        for (let Hx = 0; Hx < xx.scanlineBlockSize; Hx++) {
          const Kx = vx * xx.scanlineBlockSize,
            Bx = Hx + xx.scanOrder(Kx);
          if (Bx >= xx.height) continue;
          const fx = Hx * xx.bytesPerLine,
            cx = (xx.height - 1 - Bx) * xx.outLineWidth;
          for (let Hx = 0; Hx < xx.channels; Hx++) {
            const Kx = Ex.channels[Hx].name,
              vx = xx.channelLineOffsets[Kx],
              Bx = xx.decodeChannels[Kx];
            if (void 0 !== Bx) {
              rx.value = fx + vx;
              for (let Ex = 0; Ex < xx.width; Ex++) {
                const Hx = cx + Ex * xx.outputChannels + Bx;
                xx.byteArray && (xx.byteArray[Hx] = xx.getter(ox, rx))
              }
            }
          }
        }
      }
    }
    oE.DefaultOutputType = vE.HalfFloat, oE.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class TE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Ex, Hx, Kx, rx) {
        throw ".exr not supported in Cube."
      }
      loadData(xx, Ex, Hx) {
        const rx = new DataView(xx.buffer),
          vx = {
            value: 0
          },
          Bx = lx(rx, vx);
        fE(Bx, rx, vx, oE.DefaultOutputType).then((xx => {
          cE(xx, Bx, rx, vx);
          const Kx = Bx.dataWindow.xMax - Bx.dataWindow.xMin + 1,
            ox = Bx.dataWindow.yMax - Bx.dataWindow.yMin + 1;
          Hx(Kx, ox, Ex.generateMipMaps, !1, (() => {
            const Hx = Ex.bS();
            Ex.format = Bx.format, Ex.type = xx.textureType, Ex.invertY = !1, Ex._gammaSpace = !Bx.linearSpace, xx.byteArray && Hx._uploadDataToTextureDirectly(Ex, xx.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((xx => {
          Kx.d.Error("Failed to load EXR texture: ", xx)
        }))
      }
    }
    async function pE(xx) {
      const Ex = new DataView(xx),
        Hx = {
          value: 0
        },
        rx = lx(Ex, Hx);
      try {
        const xx = await fE(rx, Ex, Hx, vE.Float);
        return cE(xx, rx, Ex, Hx), xx.byteArray ? {
          width: rx.dataWindow.xMax - rx.dataWindow.xMin + 1,
          height: rx.dataWindow.yMax - rx.dataWindow.yMin + 1,
          data: new Float32Array(xx.byteArray)
        } : (Kx.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (vx) {
        Kx.d.Error("Failed to load EXR data: ", vx)
      }
      return {
        width: 0,
        height: 0,
        data: null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);