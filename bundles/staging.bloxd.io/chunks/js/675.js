export const id = 675;
export const ids = [675];
export const modules = {
  57298: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ReadExrDataAsync: () => sp,
      _ExrTextureLoader: () => kp
    });
    var Zx = gx(42401),
      Px = gx(40700),
      Ux = gx(44190);
    const bx = 4,
      Fx = 4,
      fx = 1,
      zx = 2,
      kx = 8,
      sx = 65536,
      ax = sx >> 3,
      wx = 14,
      Nx = 65537,
      lx = 1 << wx,
      Ix = lx - 1,
      cx = 59,
      vx = 63,
      dx = 2 + vx - cx;
    var Yx, qx;

    function hx(xx, px) {
      const gx = new Uint8Array(xx);
      let Zx = 0;
      for (; 0 != gx[px.value + Zx];) Zx += 1;
      const Px = (new TextDecoder).decode(gx.slice(px.value, px.value + Zx));
      return px.value = px.value + Zx + 1, Px
    }

    function nx(xx, px) {
      const gx = xx.getInt32(px.value, !0);
      return px.value += bx, gx
    }

    function ox(xx, px) {
      const gx = xx.getUint32(px.value, !0);
      return px.value += bx, gx
    }

    function Lx(xx, px) {
      const gx = xx.getUint8(px.value);
      return px.value += fx, gx
    }

    function Tx(xx, px) {
      const gx = xx.getUint16(px.value, !0);
      return px.value += zx, gx
    }

    function Cx(xx, px) {
      const gx = xx[px.value];
      return px.value += fx, gx
    }

    function Hx(xx, px) {
      let gx;
      return gx = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(px.value, !0)) : xx.getUint32(px.value + 4, !0) + Number(xx.getUint32(px.value, !0) << 32), px.value += kx, gx
    }

    function Bx(xx, px) {
      const gx = xx.getFloat32(px.value, !0);
      return px.value += Fx, gx
    }

    function ex(xx, px) {
      return (0, Ux.e)(Tx(xx, px))
    }

    function Xx(xx, px) {
      return (0, Ux.g)((0, Px.Clamp)(Bx(xx, px), -Ux.f, Ux.f))
    }

    function yx(xx, px, gx, Zx) {
      switch (gx) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(xx, px, gx) {
            const Zx = (new TextDecoder).decode(new Uint8Array(xx).slice(px.value, px.value + gx));
            return px.value = px.value + gx, Zx
          }(xx.buffer, px, Zx);
        case "chlist":
          return function(xx, px, gx) {
            const Zx = px.value,
              Px = [];
            for (; px.value < Zx + gx - 1;) {
              const gx = hx(xx.buffer, px),
                Zx = nx(xx, px),
                Ux = Lx(xx, px);
              px.value += 3;
              const bx = nx(xx, px),
                Fx = nx(xx, px);
              Px.push({
                name: gx,
                pixelType: Zx,
                pLinear: Ux,
                xSampling: bx,
                ySampling: Fx
              })
            }
            return px.value += 1, Px
          }(xx, px, Zx);
        case "chromaticities":
          return function(xx, px) {
            return {
              redX: Bx(xx, px),
              redY: Bx(xx, px),
              greenX: Bx(xx, px),
              greenY: Bx(xx, px),
              blueX: Bx(xx, px),
              blueY: Bx(xx, px),
              whiteX: Bx(xx, px),
              whiteY: Bx(xx, px)
            }
          }(xx, px);
        case "compression":
          return function(xx, px) {
            return Lx(xx, px)
          }(xx, px);
        case "box2i":
          return function(xx, px) {
            return {
              xMin: nx(xx, px),
              yMin: nx(xx, px),
              xMax: nx(xx, px),
              yMax: nx(xx, px)
            }
          }(xx, px);
        case "lineOrder":
          return function(xx, px) {
            const gx = Lx(xx, px);
            return qx[gx]
          }(xx, px);
        case "float":
          return Bx(xx, px);
        case "v2f":
          return function(xx, px) {
            return [Bx(xx, px), Bx(xx, px)]
          }(xx, px);
        case "v3f":
          return function(xx, px) {
            return [Bx(xx, px), Bx(xx, px), Bx(xx, px)]
          }(xx, px);
        case "int":
          return nx(xx, px);
        case "rational":
          return function(xx, px) {
            return [nx(xx, px), ox(xx, px)]
          }(xx, px);
        case "timecode":
          return function(xx, px) {
            return [ox(xx, px), ox(xx, px)]
          }(xx, px);
        case "preview":
          return px.value += Zx, "skipped";
        default:
          return void(px.value += Zx)
      }
    }

    function Dx(xx) {
      for (let px = 1; px < xx.length; px++) {
        const gx = xx[px - 1] + xx[px] - 128;
        xx[px] = gx
      }
    }

    function Jx(xx, px) {
      let gx = 0,
        Zx = Math.floor((xx.length + 1) / 2),
        Px = 0;
      const Ux = xx.length - 1;
      for (; !(Px > Ux) && (px[Px++] = xx[gx++], !(Px > Ux));) px[Px++] = xx[Zx++]
    }! function(xx) {
      xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Yx || (Yx = {})),
    function(xx) {
      xx[xx.INCREASING_Y = 0] = "INCREASING_Y", xx[xx.DECREASING_Y = 1] = "DECREASING_Y"
    }(qx || (qx = {}));
    const Qx = 20000630;

    function Kx(xx, px) {
      if (xx.getUint32(0, !0) != Qx) throw new Error("Incorrect OpenEXR format");
      const gx = xx.getUint8(4),
        Px = xx.getUint8(5),
        Ux = {
          singleTile: !!(2 & Px),
          longName: !!(4 & Px),
          deepFormat: !!(8 & Px),
          multiPart: !!(16 & Px)
        };
      px.value = 8;
      const bx = {};
      let Fx = !0;
      for (; Fx;) {
        const gx = hx(xx.buffer, px);
        if (gx) {
          const Px = hx(xx.buffer, px),
            Ux = yx(xx, px, Px, ox(xx, px));
          void 0 === Ux ? Zx.c.Warn(`Unknown header attribute type ${Px}'.`) : bx[gx] = Ux
        } else Fx = !1
      }
      if (0 != (-5 & Px)) throw new Error("Unsupported file format");
      return {
        version: gx,
        spec: Ux,
        ...bx
      }
    }
    const Wx = 32768,
      tx = 65535;

    function Ox(xx, px, gx, Zx, Px) {
      for (; gx < xx;) px = px << 8 | Cx(Zx, Px), gx += 8;
      return {
        l: px >> (gx -= xx) & (1 << xx) - 1,
        c: px,
        lc: gx
      }
    }

    function Vx(xx, px, gx, Zx) {
      return {
        c: xx = xx << 8 | Cx(gx, Zx),
        lc: px += 8
      }
    }

    function Mx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
      if (xx == px) {
        if (Zx < 8) {
          const xx = Vx(gx, Zx, Px, Ux);
          gx = xx.c, Zx = xx.lc
        }
        let xx = gx >> (Zx -= 8);
        if (xx = new Uint8Array([xx])[0], Fx.value + xx > fx) return null;
        const px = bx[Fx.value - 1];
        for (; xx-- > 0;) bx[Fx.value++] = px
      } else {
        if (!(Fx.value < fx)) return null;
        bx[Fx.value++] = xx
      }
      return {
        c: gx,
        lc: Zx
      }
    }
    const Gx = new Array(59);

    function Sx(xx, px, gx, Zx, Px, Ux) {
      const bx = px;
      let Fx = 0,
        fx = 0;
      for (; Zx <= Px; Zx++) {
        if (bx.value - px.value > gx) return;
        let zx = Ox(6, Fx, fx, xx, bx);
        const kx = zx.l;
        if (Fx = zx.c, fx = zx.lc, Ux[Zx] = kx, kx == vx) {
          if (bx.value - px.value > gx) throw new Error("Error in HufUnpackEncTable");
          zx = Ox(8, Fx, fx, xx, bx);
          let kx = zx.l + dx;
          if (Fx = zx.c, fx = zx.lc, Zx + kx > Px + 1) throw new Error("Error in HufUnpackEncTable");
          for (; kx--;) Ux[Zx++] = 0;
          Zx--
        } else if (kx >= cx) {
          let xx = kx - cx + 2;
          if (Zx + xx > Px + 1) throw new Error("Error in HufUnpackEncTable");
          for (; xx--;) Ux[Zx++] = 0;
          Zx--
        }
      }! function(xx) {
        for (let gx = 0; gx <= 58; ++gx) Gx[gx] = 0;
        for (let gx = 0; gx < Nx; ++gx) Gx[xx[gx]] += 1;
        let px = 0;
        for (let gx = 58; gx > 0; --gx) {
          const xx = px + Gx[gx] >> 1;
          Gx[gx] = px, px = xx
        }
        for (let gx = 0; gx < Nx; ++gx) {
          const px = xx[gx];
          px > 0 && (xx[gx] = px | Gx[px]++ << 6)
        }
      }(Ux)
    }

    function ux(xx) {
      return 63 & xx
    }

    function ix(xx) {
      return xx >> 6
    }

    function rx(xx, px, gx, Zx, Px, Ux) {
      const bx = gx.value,
        Fx = ox(px, gx),
        fx = ox(px, gx);
      gx.value += 4;
      const zx = ox(px, gx);
      if (gx.value += 4, Fx < 0 || Fx >= Nx || fx < 0 || fx >= Nx) throw new Error("Wrong HUF_ENCSIZE");
      const kx = new Array(Nx),
        sx = new Array(lx);
      ! function(xx) {
        for (let px = 0; px < lx; px++) xx[px] = {}, xx[px].len = 0, xx[px].lit = 0, xx[px].p = null
      }(sx);
      if (Sx(xx, gx, Zx - (gx.value - bx), Fx, fx, kx), zx > 8 * (Zx - (gx.value - bx))) throw new Error("Wrong hufUncompress");
      ! function(xx, px, gx, Zx) {
        for (; px <= gx; px++) {
          const gx = ix(xx[px]),
            Px = ux(xx[px]);
          if (gx >> Px) throw new Error("Invalid table entry");
          if (Px > wx) {
            const xx = Zx[gx >> Px - wx];
            if (xx.len) throw new Error("Invalid table entry");
            if (xx.lit++, xx.p) {
              const px = xx.p;
              xx.p = new Array(xx.lit);
              for (let gx = 0; gx < xx.lit - 1; ++gx) xx.p[gx] = px[gx]
            } else xx.p = new Array(1);
            xx.p[xx.lit - 1] = px
          } else if (Px) {
            let xx = 0;
            for (let Ux = 1 << wx - Px; Ux > 0; Ux--) {
              const Ux = Zx[(gx << wx - Px) + xx];
              if (Ux.len || Ux.p) throw new Error("Invalid table entry");
              Ux.len = Px, Ux.lit = px, xx++
            }
          }
        }
      }(kx, Fx, fx, sx),
      function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        let zx = 0,
          kx = 0;
        const sx = bx,
          ax = Math.trunc(Zx.value + (Px + 7) / 8);
        for (; Zx.value < ax;) {
          let Px = Vx(zx, kx, gx, Zx);
          for (zx = Px.c, kx = Px.lc; kx >= wx;) {
            const bx = px[zx >> kx - wx & Ix];
            if (bx.len) {
              kx -= bx.len;
              const xx = Mx(bx.lit, Ux, zx, kx, gx, Zx, Fx, fx, sx);
              xx && (zx = xx.c, kx = xx.lc)
            } else {
              if (!bx.p) throw new Error("hufDecode issues");
              let px;
              for (px = 0; px < bx.lit; px++) {
                const wx = ux(xx[bx.p[px]]);
                for (; kx < wx && Zx.value < ax;) Px = Vx(zx, kx, gx, Zx), zx = Px.c, kx = Px.lc;
                if (kx >= wx && ix(xx[bx.p[px]]) == (zx >> kx - wx & (1 << wx) - 1)) {
                  kx -= wx;
                  const xx = Mx(bx.p[px], Ux, zx, kx, gx, Zx, Fx, fx, sx);
                  xx && (zx = xx.c, kx = xx.lc);
                  break
                }
              }
              if (px == bx.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Nx = 8 - Px & 7;
        for (zx >>= Nx, kx -= Nx; kx > 0;) {
          const xx = px[zx << wx - kx & Ix];
          if (!xx.len) throw new Error("HufDecode issues");
          {
            kx -= xx.len;
            const px = Mx(xx.lit, Ux, zx, kx, gx, Zx, Fx, fx, sx);
            px && (zx = px.c, kx = px.lc)
          }
        }
      }(kx, sx, xx, gx, zx, fx, Ux, Px, {
        value: 0
      })
    }

    function mx(xx) {
      return 65535 & xx
    }

    function Ex(xx) {
      const px = mx(xx);
      return px > 32767 ? px - 65536 : px
    }

    function jx(xx, px) {
      const gx = Ex(xx),
        Zx = Ex(px),
        Px = gx + (1 & Zx) + (Zx >> 1);
      return {
        a: Px,
        b: Px - Zx
      }
    }

    function Rx(xx, px) {
      const gx = mx(xx),
        Zx = mx(px),
        Px = gx - (Zx >> 1) & tx;
      return {
        a: Zx + Px - Wx & tx,
        b: Px
      }
    }

    function Ax(xx, px, gx, Zx, Px, Ux, bx) {
      const Fx = bx < 16384,
        fx = gx > Px ? Px : gx;
      let zx, kx, sx = 1;
      for (; sx <= fx;) sx <<= 1;
      for (sx >>= 1, zx = sx, sx >>= 1; sx >= 1;) {
        kx = 0;
        const bx = kx + Ux * (Px - zx),
          fx = Ux * sx,
          ax = Ux * zx,
          wx = Zx * sx,
          Nx = Zx * zx;
        let lx, Ix, cx, vx;
        for (; kx <= bx; kx += ax) {
          let Px = kx;
          const Ux = kx + Zx * (gx - zx);
          for (; Px <= Ux; Px += Nx) {
            const gx = Px + wx,
              Zx = Px + fx,
              Ux = Zx + wx;
            if (Fx) {
              let bx = jx(xx[Px + px], xx[Zx + px]);
              lx = bx.a, cx = bx.b, bx = jx(xx[gx + px], xx[Ux + px]), Ix = bx.a, vx = bx.b, bx = jx(lx, Ix), xx[Px + px] = bx.a, xx[gx + px] = bx.b, bx = jx(cx, vx), xx[Zx + px] = bx.a, xx[Ux + px] = bx.b
            } else {
              let bx = Rx(xx[Px + px], xx[Zx + px]);
              lx = bx.a, cx = bx.b, bx = Rx(xx[gx + px], xx[Ux + px]), Ix = bx.a, vx = bx.b, bx = Rx(lx, Ix), xx[Px + px] = bx.a, xx[gx + px] = bx.b, bx = Rx(cx, vx), xx[Zx + px] = bx.a, xx[Ux + px] = bx.b
            }
          }
          if (gx & sx) {
            const gx = Px + fx;
            let Zx;
            Zx = Fx ? jx(xx[Px + px], xx[gx + px]) : Rx(xx[Px + px], xx[gx + px]), lx = Zx.a, xx[gx + px] = Zx.b, xx[Px + px] = lx
          }
        }
        if (Px & sx) {
          let Px = kx;
          const Ux = kx + Zx * (gx - zx);
          for (; Px <= Ux; Px += Nx) {
            const gx = Px + wx;
            let Zx;
            Zx = Fx ? jx(xx[Px + px], xx[gx + px]) : Rx(xx[Px + px], xx[gx + px]), lx = Zx.a, xx[gx + px] = Zx.b, xx[Px + px] = lx
          }
        }
        zx = sx, sx >>= 1
      }
      return kx
    }

    function xp(xx) {
      return new DataView(xx.array.buffer, xx.offset.value, xx.size)
    }

    function pp(xx) {
      const px = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
        gx = new Uint8Array(function(xx) {
          let px = xx.byteLength;
          const gx = [];
          let Zx = 0;
          const Px = new DataView(xx);
          for (; px > 0;) {
            const xx = Px.getInt8(Zx++);
            if (xx < 0) {
              const Ux = -xx;
              px -= Ux + 1;
              for (let xx = 0; xx < Ux; xx++) gx.push(Px.getUint8(Zx++))
            } else {
              const Ux = xx;
              px -= 2;
              const bx = Px.getUint8(Zx++);
              for (let xx = 0; xx < Ux + 1; xx++) gx.push(bx)
            }
          }
          return gx
        }(px)),
        Zx = new Uint8Array(gx.length);
      return Dx(gx), Jx(gx, Zx), new DataView(Zx.buffer)
    }

    function gp(xx) {
      const px = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        gx = fflate.unzlibSync(px),
        Zx = new Uint8Array(gx.length);
      return Dx(gx), Jx(gx, Zx), new DataView(Zx.buffer)
    }

    function Zp(xx) {
      const px = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        gx = fflate.unzlibSync(px),
        Zx = xx.lines * xx.channels * xx.width,
        Px = 1 == xx.type ? new Uint16Array(Zx) : new Uint32Array(Zx);
      let Ux = 0,
        bx = 0;
      const Fx = new Array(4);
      for (let fx = 0; fx < xx.lines; fx++)
        for (let px = 0; px < xx.channels; px++) {
          let px = 0;
          switch (xx.type) {
            case 1:
              Fx[0] = Ux, Fx[1] = Fx[0] + xx.width, Ux = Fx[1] + xx.width;
              for (let Zx = 0; Zx < xx.width; ++Zx) {
                px += gx[Fx[0]++] << 8 | gx[Fx[1]++], Px[bx] = px, bx++
              }
              break;
            case 2:
              Fx[0] = Ux, Fx[1] = Fx[0] + xx.width, Fx[2] = Fx[1] + xx.width, Ux = Fx[2] + xx.width;
              for (let Zx = 0; Zx < xx.width; ++Zx) {
                px += gx[Fx[0]++] << 24 | gx[Fx[1]++] << 16 | gx[Fx[2]++] << 8, Px[bx] = px, bx++
              }
          }
        }
      return new DataView(Px.buffer)
    }

    function Pp(xx) {
      const px = xx.viewer,
        gx = {
          value: xx.offset.value
        },
        Zx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
        Px = new Uint8Array(ax);
      let Ux = 0;
      const bx = new Array(xx.channels);
      for (let zx = 0; zx < xx.channels; zx++) bx[zx] = {}, bx[zx].start = Ux, bx[zx].end = bx[zx].start, bx[zx].nx = xx.width, bx[zx].ny = xx.lines, bx[zx].size = xx.type, Ux += bx[zx].nx * bx[zx].ny * bx[zx].size;
      const Fx = Tx(px, gx),
        fx = Tx(px, gx);
      if (fx >= ax) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Fx <= fx)
        for (let zx = 0; zx < fx - Fx + 1; zx++) Px[zx + Fx] = Lx(px, gx);
      const kx = new Uint16Array(sx),
        wx = function(xx, px) {
          let gx = 0;
          for (let Px = 0; Px < sx; ++Px)(0 == Px || xx[Px >> 3] & 1 << (7 & Px)) && (px[gx++] = Px);
          const Zx = gx - 1;
          for (; gx < sx;) px[gx++] = 0;
          return Zx
        }(Px, kx),
        Nx = ox(px, gx);
      rx(xx.array, px, gx, Nx, Zx, Ux);
      for (let zx = 0; zx < xx.channels; ++zx) {
        const xx = bx[zx];
        for (let px = 0; px < bx[zx].size; ++px) Ax(Zx, xx.start + px, xx.nx, xx.size, xx.ny, xx.nx * xx.size, wx)
      }! function(xx, px, gx) {
        for (let Zx = 0; Zx < gx; ++Zx) px[Zx] = xx[px[Zx]]
      }(kx, Zx, Ux);
      let lx = 0;
      const Ix = new Uint8Array(Zx.buffer.byteLength);
      for (let sx = 0; sx < xx.lines; sx++)
        for (let px = 0; px < xx.channels; px++) {
          const xx = bx[px],
            gx = xx.nx * xx.size,
            Px = new Uint8Array(Zx.buffer, xx.end * zx, gx * zx);
          Ix.set(Px, lx), lx += gx * zx, xx.end += gx
        }
      return new DataView(Ix.buffer)
    }
    var Up, bp = gx(44214);
    ! function(xx) {
      xx[xx.Float = 0] = "Float", xx[xx.HalfFloat = 1] = "HalfFloat"
    }(Up || (Up = {}));
    class Fp {}
    async function fp(xx, px, gx, Zx) {
      const Px = {
        size: 0,
        viewer: px,
        array: new Uint8Array(px.buffer),
        offset: gx,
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
        case Yx.NO_COMPRESSION:
          Px.lines = 1, Px.uncompress = xp;
          break;
        case Yx.RLE_COMPRESSION:
          Px.lines = 1, Px.uncompress = pp;
          break;
        case Yx.ZIPS_COMPRESSION:
          Px.lines = 1, Px.uncompress = gp, await bp.e.LoadScriptAsync(Fp.FFLATEUrl);
          break;
        case Yx.ZIP_COMPRESSION:
          Px.lines = 16, Px.uncompress = gp, await bp.e.LoadScriptAsync(Fp.FFLATEUrl);
          break;
        case Yx.PIZ_COMPRESSION:
          Px.lines = 32, Px.uncompress = Pp;
          break;
        case Yx.PXR24_COMPRESSION:
          Px.lines = 16, Px.uncompress = Zp, await bp.e.LoadScriptAsync(Fp.FFLATEUrl);
          break;
        default:
          throw new Error(Yx[xx.compression] + " is unsupported")
      }
      Px.scanlineBlockSize = Px.lines;
      const Ux = {};
      for (const Fx of xx.channels) switch (Fx.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Ux[Fx.name] = !0, Px.type = Fx.pixelType
      }
      let bx = !1;
      if (Ux.R && Ux.G && Ux.B && Ux.A) Px.outputChannels = 4, Px.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ux.R && Ux.G && Ux.B) bx = !0, Px.outputChannels = 4, Px.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ux.R && Ux.G) Px.outputChannels = 2, Px.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Ux.R) Px.outputChannels = 1, Px.decodeChannels = {
        R: 0
      };
      else {
        if (!Ux.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Px.outputChannels = 1, Px.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Px.type) switch (Zx) {
        case Up.Float:
          Px.getter = ex, Px.inputSize = zx;
          break;
        case Up.HalfFloat:
          Px.getter = Tx, Px.inputSize = zx
      } else {
        if (2 !== Px.type) throw new Error("Unsupported pixelType " + Px.type + " for " + xx.compression);
        switch (Zx) {
          case Up.Float:
            Px.getter = Bx, Px.inputSize = Fx;
            break;
          case Up.HalfFloat:
            Px.getter = Xx, Px.inputSize = Fx
        }
      }
      Px.blockCount = Px.height / Px.scanlineBlockSize;
      for (let Fx = 0; Fx < Px.blockCount; Fx++) Hx(px, gx);
      const fx = Px.width * Px.height * Px.outputChannels;
      switch (Zx) {
        case Up.Float:
          Px.byteArray = new Float32Array(fx), Px.textureType = 1, bx && Px.byteArray.fill(1, 0, fx);
          break;
        case Up.HalfFloat:
          Px.byteArray = new Uint16Array(fx), Px.textureType = 2, bx && Px.byteArray.fill(15360, 0, fx);
          break;
        default:
          throw new Error("Unsupported type: " + Zx)
      }
      let kx = 0;
      for (const Fx of xx.channels) void 0 !== Px.decodeChannels[Fx.name] && (Px.channelLineOffsets[Fx.name] = kx * Px.width), kx += 2 * Fx.pixelType;
      return Px.bytesPerLine = Px.width * kx, Px.outLineWidth = Px.width * Px.outputChannels, "INCREASING_Y" === xx.lineOrder ? Px.scanOrder = xx => xx : Px.scanOrder = xx => Px.height - 1 - xx, 4 == Px.outputChannels ? (Px.format = 5, Px.linearSpace = !0) : (Px.format = 6, Px.linearSpace = !1), Px
    }

    function zp(xx, px, gx, Zx) {
      const Px = {
        value: 0
      };
      for (let Ux = 0; Ux < xx.height / xx.scanlineBlockSize; Ux++) {
        const bx = nx(gx, Zx) - px.dataWindow.yMin;
        xx.size = ox(gx, Zx), xx.lines = bx + xx.scanlineBlockSize > xx.height ? xx.height - bx : xx.scanlineBlockSize;
        const Fx = xx.size < xx.lines * xx.bytesPerLine && xx.uncompress ? xx.uncompress(xx) : xp(xx);
        Zx.value += xx.size;
        for (let gx = 0; gx < xx.scanlineBlockSize; gx++) {
          const Zx = Ux * xx.scanlineBlockSize,
            bx = gx + xx.scanOrder(Zx);
          if (bx >= xx.height) continue;
          const fx = gx * xx.bytesPerLine,
            zx = (xx.height - 1 - bx) * xx.outLineWidth;
          for (let gx = 0; gx < xx.channels; gx++) {
            const Zx = px.channels[gx].name,
              Ux = xx.channelLineOffsets[Zx],
              bx = xx.decodeChannels[Zx];
            if (void 0 !== bx) {
              Px.value = fx + Ux;
              for (let px = 0; px < xx.width; px++) {
                const gx = zx + px * xx.outputChannels + bx;
                xx.byteArray && (xx.byteArray[gx] = xx.getter(Fx, Px))
              }
            }
          }
        }
      }
    }
    Fp.DefaultOutputType = Up.HalfFloat, Fp.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class kp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, px, gx, Zx, Px) {
        throw ".exr not supported in Cube."
      }
      loadData(xx, px, gx) {
        const Px = new DataView(xx.buffer),
          Ux = {
            value: 0
          },
          bx = Kx(Px, Ux);
        fp(bx, Px, Ux, Fp.DefaultOutputType).then((xx => {
          zp(xx, bx, Px, Ux);
          const Zx = bx.dataWindow.xMax - bx.dataWindow.xMin + 1,
            Fx = bx.dataWindow.yMax - bx.dataWindow.yMin + 1;
          gx(Zx, Fx, px.generateMipMaps, !1, (() => {
            const gx = px.uN();
            px.format = bx.format, px.type = xx.textureType, px.invertY = !1, px._gammaSpace = !bx.linearSpace, xx.byteArray && gx._uploadDataToTextureDirectly(px, xx.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((xx => {
          Zx.c.Error("Failed to load EXR texture: ", xx)
        }))
      }
    }
    async function sp(xx) {
      const px = new DataView(xx),
        gx = {
          value: 0
        },
        Px = Kx(px, gx);
      try {
        const xx = await fp(Px, px, gx, Up.Float);
        return zp(xx, Px, px, gx), xx.byteArray ? {
          width: Px.dataWindow.xMax - Px.dataWindow.xMin + 1,
          height: Px.dataWindow.yMax - Px.dataWindow.yMin + 1,
          data: new Float32Array(xx.byteArray)
        } : (Zx.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Ux) {
        Zx.c.Error("Failed to load EXR data: ", Ux)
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