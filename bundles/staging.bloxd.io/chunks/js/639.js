export const id = 639;
export const ids = [639];
export const modules = {
  55248: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ReadExrDataAsync: () => oH,
      _ExrTextureLoader: () => DH
    });
    var rx = Ox(41066),
      Kx = Ox(39472),
      hx = Ox(42819);
    const cx = 4,
      Jx = 4,
      tx = 1,
      Sx = 2,
      Dx = 8,
      ox = 65536,
      ix = ox >> 3,
      Xx = 14,
      Ix = 65537,
      jx = 1 << Xx,
      Nx = jx - 1,
      Ax = 59,
      fx = 63,
      Tx = 2 + fx - Ax;
    var ax, Px;

    function zx(xx, Hx) {
      const Ox = new Uint8Array(xx);
      let rx = 0;
      for (; 0 != Ox[Hx.value + rx];) rx += 1;
      const Kx = (new TextDecoder).decode(Ox.slice(Hx.value, Hx.value + rx));
      return Hx.value = Hx.value + rx + 1, Kx
    }

    function Wx(xx, Hx) {
      const Ox = xx.getInt32(Hx.value, !0);
      return Hx.value += cx, Ox
    }

    function Yx(xx, Hx) {
      const Ox = xx.getUint32(Hx.value, !0);
      return Hx.value += cx, Ox
    }

    function Fx(xx, Hx) {
      const Ox = xx.getUint8(Hx.value);
      return Hx.value += tx, Ox
    }

    function ux(xx, Hx) {
      const Ox = xx.getUint16(Hx.value, !0);
      return Hx.value += Sx, Ox
    }

    function dx(xx, Hx) {
      const Ox = xx[Hx.value];
      return Hx.value += tx, Ox
    }

    function Gx(xx, Hx) {
      let Ox;
      return Ox = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(Hx.value, !0)) : xx.getUint32(Hx.value + 4, !0) + Number(xx.getUint32(Hx.value, !0) << 32), Hx.value += Dx, Ox
    }

    function bx(xx, Hx) {
      const Ox = xx.getFloat32(Hx.value, !0);
      return Hx.value += Jx, Ox
    }

    function Mx(xx, Hx) {
      return (0, hx.e)(ux(xx, Hx))
    }

    function Qx(xx, Hx) {
      return (0, hx.l)((0, Kx.Clamp)(bx(xx, Hx), -hx.h, hx.h))
    }

    function mx(xx, Hx, Ox, rx) {
      switch (Ox) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(xx, Hx, Ox) {
            const rx = (new TextDecoder).decode(new Uint8Array(xx).slice(Hx.value, Hx.value + Ox));
            return Hx.value = Hx.value + Ox, rx
          }(xx.buffer, Hx, rx);
        case "chlist":
          return function(xx, Hx, Ox) {
            const rx = Hx.value,
              Kx = [];
            for (; Hx.value < rx + Ox - 1;) {
              const Ox = zx(xx.buffer, Hx),
                rx = Wx(xx, Hx),
                hx = Fx(xx, Hx);
              Hx.value += 3;
              const cx = Wx(xx, Hx),
                Jx = Wx(xx, Hx);
              Kx.push({
                name: Ox,
                pixelType: rx,
                pLinear: hx,
                xSampling: cx,
                ySampling: Jx
              })
            }
            return Hx.value += 1, Kx
          }(xx, Hx, rx);
        case "chromaticities":
          return function(xx, Hx) {
            return {
              redX: bx(xx, Hx),
              redY: bx(xx, Hx),
              greenX: bx(xx, Hx),
              greenY: bx(xx, Hx),
              blueX: bx(xx, Hx),
              blueY: bx(xx, Hx),
              whiteX: bx(xx, Hx),
              whiteY: bx(xx, Hx)
            }
          }(xx, Hx);
        case "compression":
          return function(xx, Hx) {
            return Fx(xx, Hx)
          }(xx, Hx);
        case "box2i":
          return function(xx, Hx) {
            return {
              xMin: Wx(xx, Hx),
              yMin: Wx(xx, Hx),
              xMax: Wx(xx, Hx),
              yMax: Wx(xx, Hx)
            }
          }(xx, Hx);
        case "lineOrder":
          return function(xx, Hx) {
            const Ox = Fx(xx, Hx);
            return Px[Ox]
          }(xx, Hx);
        case "float":
          return bx(xx, Hx);
        case "v2f":
          return function(xx, Hx) {
            return [bx(xx, Hx), bx(xx, Hx)]
          }(xx, Hx);
        case "v3f":
          return function(xx, Hx) {
            return [bx(xx, Hx), bx(xx, Hx), bx(xx, Hx)]
          }(xx, Hx);
        case "int":
          return Wx(xx, Hx);
        case "rational":
          return function(xx, Hx) {
            return [Wx(xx, Hx), Yx(xx, Hx)]
          }(xx, Hx);
        case "timecode":
          return function(xx, Hx) {
            return [Yx(xx, Hx), Yx(xx, Hx)]
          }(xx, Hx);
        case "preview":
          return Hx.value += rx, "skipped";
        default:
          return void(Hx.value += rx)
      }
    }

    function sx(xx) {
      for (let Hx = 1; Hx < xx.length; Hx++) {
        const Ox = xx[Hx - 1] + xx[Hx] - 128;
        xx[Hx] = Ox
      }
    }

    function nx(xx, Hx) {
      let Ox = 0,
        rx = Math.floor((xx.length + 1) / 2),
        Kx = 0;
      const hx = xx.length - 1;
      for (; !(Kx > hx) && (Hx[Kx++] = xx[Ox++], !(Kx > hx));) Hx[Kx++] = xx[rx++]
    }! function(xx) {
      xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(ax || (ax = {})),
    function(xx) {
      xx[xx.INCREASING_Y = 0] = "INCREASING_Y", xx[xx.DECREASING_Y = 1] = "DECREASING_Y"
    }(Px || (Px = {}));
    const lx = 20000630;

    function ex(xx, Hx) {
      if (xx.getUint32(0, !0) != lx) throw new Error("Incorrect OpenEXR format");
      const Ox = xx.getUint8(4),
        Kx = xx.getUint8(5),
        hx = {
          singleTile: !!(2 & Kx),
          longName: !!(4 & Kx),
          deepFormat: !!(8 & Kx),
          multiPart: !!(16 & Kx)
        };
      Hx.value = 8;
      const cx = {};
      let Jx = !0;
      for (; Jx;) {
        const Ox = zx(xx.buffer, Hx);
        if (Ox) {
          const Kx = zx(xx.buffer, Hx),
            hx = mx(xx, Hx, Kx, Yx(xx, Hx));
          void 0 === hx ? rx.d.Warn(`Unknown header attribute type ${Kx}'.`) : cx[Ox] = hx
        } else Jx = !1
      }
      if (0 != (-5 & Kx)) throw new Error("Unsupported file format");
      return {
        version: Ox,
        spec: hx,
        ...cx
      }
    }
    const px = 32768,
      Ex = 65535;

    function Rx(xx, Hx, Ox, rx, Kx) {
      for (; Ox < xx;) Hx = Hx << 8 | dx(rx, Kx), Ox += 8;
      return {
        l: Hx >> (Ox -= xx) & (1 << xx) - 1,
        c: Hx,
        lc: Ox
      }
    }

    function Ux(xx, Hx, Ox, rx) {
      return {
        c: xx = xx << 8 | dx(Ox, rx),
        lc: Hx += 8
      }
    }

    function qx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
      if (xx == Hx) {
        if (rx < 8) {
          const xx = Ux(Ox, rx, Kx, hx);
          Ox = xx.c, rx = xx.lc
        }
        let xx = Ox >> (rx -= 8);
        if (xx = new Uint8Array([xx])[0], Jx.value + xx > tx) return null;
        const Hx = cx[Jx.value - 1];
        for (; xx-- > 0;) cx[Jx.value++] = Hx
      } else {
        if (!(Jx.value < tx)) return null;
        cx[Jx.value++] = xx
      }
      return {
        c: Ox,
        lc: rx
      }
    }
    const Lx = new Array(59);

    function Vx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = Hx;
      let Jx = 0,
        tx = 0;
      for (; rx <= Kx; rx++) {
        if (cx.value - Hx.value > Ox) return;
        let Sx = Rx(6, Jx, tx, xx, cx);
        const Dx = Sx.l;
        if (Jx = Sx.c, tx = Sx.lc, hx[rx] = Dx, Dx == fx) {
          if (cx.value - Hx.value > Ox) throw new Error("Error in HufUnpackEncTable");
          Sx = Rx(8, Jx, tx, xx, cx);
          let Dx = Sx.l + Tx;
          if (Jx = Sx.c, tx = Sx.lc, rx + Dx > Kx + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Dx--;) hx[rx++] = 0;
          rx--
        } else if (Dx >= Ax) {
          let xx = Dx - Ax + 2;
          if (rx + xx > Kx + 1) throw new Error("Error in HufUnpackEncTable");
          for (; xx--;) hx[rx++] = 0;
          rx--
        }
      }! function(xx) {
        for (let Ox = 0; Ox <= 58; ++Ox) Lx[Ox] = 0;
        for (let Ox = 0; Ox < Ix; ++Ox) Lx[xx[Ox]] += 1;
        let Hx = 0;
        for (let Ox = 58; Ox > 0; --Ox) {
          const xx = Hx + Lx[Ox] >> 1;
          Lx[Ox] = Hx, Hx = xx
        }
        for (let Ox = 0; Ox < Ix; ++Ox) {
          const Hx = xx[Ox];
          Hx > 0 && (xx[Ox] = Hx | Lx[Hx]++ << 6)
        }
      }(hx)
    }

    function wx(xx) {
      return 63 & xx
    }

    function Bx(xx) {
      return xx >> 6
    }

    function Zx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = Ox.value,
        Jx = Yx(Hx, Ox),
        tx = Yx(Hx, Ox);
      Ox.value += 4;
      const Sx = Yx(Hx, Ox);
      if (Ox.value += 4, Jx < 0 || Jx >= Ix || tx < 0 || tx >= Ix) throw new Error("Wrong HUF_ENCSIZE");
      const Dx = new Array(Ix),
        ox = new Array(jx);
      ! function(xx) {
        for (let Hx = 0; Hx < jx; Hx++) xx[Hx] = {}, xx[Hx].len = 0, xx[Hx].lit = 0, xx[Hx].p = null
      }(ox);
      if (Vx(xx, Ox, rx - (Ox.value - cx), Jx, tx, Dx), Sx > 8 * (rx - (Ox.value - cx))) throw new Error("Wrong hufUncompress");
      ! function(xx, Hx, Ox, rx) {
        for (; Hx <= Ox; Hx++) {
          const Ox = Bx(xx[Hx]),
            Kx = wx(xx[Hx]);
          if (Ox >> Kx) throw new Error("Invalid table entry");
          if (Kx > Xx) {
            const xx = rx[Ox >> Kx - Xx];
            if (xx.len) throw new Error("Invalid table entry");
            if (xx.lit++, xx.p) {
              const Hx = xx.p;
              xx.p = new Array(xx.lit);
              for (let Ox = 0; Ox < xx.lit - 1; ++Ox) xx.p[Ox] = Hx[Ox]
            } else xx.p = new Array(1);
            xx.p[xx.lit - 1] = Hx
          } else if (Kx) {
            let xx = 0;
            for (let hx = 1 << Xx - Kx; hx > 0; hx--) {
              const hx = rx[(Ox << Xx - Kx) + xx];
              if (hx.len || hx.p) throw new Error("Invalid table entry");
              hx.len = Kx, hx.lit = Hx, xx++
            }
          }
        }
      }(Dx, Jx, tx, ox),
      function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        let Sx = 0,
          Dx = 0;
        const ox = cx,
          ix = Math.trunc(rx.value + (Kx + 7) / 8);
        for (; rx.value < ix;) {
          let Kx = Ux(Sx, Dx, Ox, rx);
          for (Sx = Kx.c, Dx = Kx.lc; Dx >= Xx;) {
            const cx = Hx[Sx >> Dx - Xx & Nx];
            if (cx.len) {
              Dx -= cx.len;
              const xx = qx(cx.lit, hx, Sx, Dx, Ox, rx, Jx, tx, ox);
              xx && (Sx = xx.c, Dx = xx.lc)
            } else {
              if (!cx.p) throw new Error("hufDecode issues");
              let Hx;
              for (Hx = 0; Hx < cx.lit; Hx++) {
                const Xx = wx(xx[cx.p[Hx]]);
                for (; Dx < Xx && rx.value < ix;) Kx = Ux(Sx, Dx, Ox, rx), Sx = Kx.c, Dx = Kx.lc;
                if (Dx >= Xx && Bx(xx[cx.p[Hx]]) == (Sx >> Dx - Xx & (1 << Xx) - 1)) {
                  Dx -= Xx;
                  const xx = qx(cx.p[Hx], hx, Sx, Dx, Ox, rx, Jx, tx, ox);
                  xx && (Sx = xx.c, Dx = xx.lc);
                  break
                }
              }
              if (Hx == cx.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Ix = 8 - Kx & 7;
        for (Sx >>= Ix, Dx -= Ix; Dx > 0;) {
          const xx = Hx[Sx << Xx - Dx & Nx];
          if (!xx.len) throw new Error("HufDecode issues");
          {
            Dx -= xx.len;
            const Hx = qx(xx.lit, hx, Sx, Dx, Ox, rx, Jx, tx, ox);
            Hx && (Sx = Hx.c, Dx = Hx.lc)
          }
        }
      }(Dx, ox, xx, Ox, Sx, tx, hx, Kx, {
        value: 0
      })
    }

    function gx(xx) {
      return 65535 & xx
    }

    function Cx(xx) {
      const Hx = gx(xx);
      return Hx > 32767 ? Hx - 65536 : Hx
    }

    function kx(xx, Hx) {
      const Ox = Cx(xx),
        rx = Cx(Hx),
        Kx = Ox + (1 & rx) + (rx >> 1);
      return {
        a: Kx,
        b: Kx - rx
      }
    }

    function yx(xx, Hx) {
      const Ox = gx(xx),
        rx = gx(Hx),
        Kx = Ox - (rx >> 1) & Ex;
      return {
        a: rx + Kx - px & Ex,
        b: Kx
      }
    }

    function vx(xx, Hx, Ox, rx, Kx, hx, cx) {
      const Jx = cx < 16384,
        tx = Ox > Kx ? Kx : Ox;
      let Sx, Dx, ox = 1;
      for (; ox <= tx;) ox <<= 1;
      for (ox >>= 1, Sx = ox, ox >>= 1; ox >= 1;) {
        Dx = 0;
        const cx = Dx + hx * (Kx - Sx),
          tx = hx * ox,
          ix = hx * Sx,
          Xx = rx * ox,
          Ix = rx * Sx;
        let jx, Nx, Ax, fx;
        for (; Dx <= cx; Dx += ix) {
          let Kx = Dx;
          const hx = Dx + rx * (Ox - Sx);
          for (; Kx <= hx; Kx += Ix) {
            const Ox = Kx + Xx,
              rx = Kx + tx,
              hx = rx + Xx;
            if (Jx) {
              let cx = kx(xx[Kx + Hx], xx[rx + Hx]);
              jx = cx.a, Ax = cx.b, cx = kx(xx[Ox + Hx], xx[hx + Hx]), Nx = cx.a, fx = cx.b, cx = kx(jx, Nx), xx[Kx + Hx] = cx.a, xx[Ox + Hx] = cx.b, cx = kx(Ax, fx), xx[rx + Hx] = cx.a, xx[hx + Hx] = cx.b
            } else {
              let cx = yx(xx[Kx + Hx], xx[rx + Hx]);
              jx = cx.a, Ax = cx.b, cx = yx(xx[Ox + Hx], xx[hx + Hx]), Nx = cx.a, fx = cx.b, cx = yx(jx, Nx), xx[Kx + Hx] = cx.a, xx[Ox + Hx] = cx.b, cx = yx(Ax, fx), xx[rx + Hx] = cx.a, xx[hx + Hx] = cx.b
            }
          }
          if (Ox & ox) {
            const Ox = Kx + tx;
            let rx;
            rx = Jx ? kx(xx[Kx + Hx], xx[Ox + Hx]) : yx(xx[Kx + Hx], xx[Ox + Hx]), jx = rx.a, xx[Ox + Hx] = rx.b, xx[Kx + Hx] = jx
          }
        }
        if (Kx & ox) {
          let Kx = Dx;
          const hx = Dx + rx * (Ox - Sx);
          for (; Kx <= hx; Kx += Ix) {
            const Ox = Kx + Xx;
            let rx;
            rx = Jx ? kx(xx[Kx + Hx], xx[Ox + Hx]) : yx(xx[Kx + Hx], xx[Ox + Hx]), jx = rx.a, xx[Ox + Hx] = rx.b, xx[Kx + Hx] = jx
          }
        }
        Sx = ox, ox >>= 1
      }
      return Dx
    }

    function xH(xx) {
      return new DataView(xx.array.buffer, xx.offset.value, xx.size)
    }

    function HH(xx) {
      const Hx = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
        Ox = new Uint8Array(function(xx) {
          let Hx = xx.byteLength;
          const Ox = [];
          let rx = 0;
          const Kx = new DataView(xx);
          for (; Hx > 0;) {
            const xx = Kx.getInt8(rx++);
            if (xx < 0) {
              const hx = -xx;
              Hx -= hx + 1;
              for (let xx = 0; xx < hx; xx++) Ox.push(Kx.getUint8(rx++))
            } else {
              const hx = xx;
              Hx -= 2;
              const cx = Kx.getUint8(rx++);
              for (let xx = 0; xx < hx + 1; xx++) Ox.push(cx)
            }
          }
          return Ox
        }(Hx)),
        rx = new Uint8Array(Ox.length);
      return sx(Ox), nx(Ox, rx), new DataView(rx.buffer)
    }

    function OH(xx) {
      const Hx = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        Ox = fflate.unzlibSync(Hx),
        rx = new Uint8Array(Ox.length);
      return sx(Ox), nx(Ox, rx), new DataView(rx.buffer)
    }

    function rH(xx) {
      const Hx = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
        Ox = fflate.unzlibSync(Hx),
        rx = xx.lines * xx.channels * xx.width,
        Kx = 1 == xx.type ? new Uint16Array(rx) : new Uint32Array(rx);
      let hx = 0,
        cx = 0;
      const Jx = new Array(4);
      for (let tx = 0; tx < xx.lines; tx++)
        for (let Hx = 0; Hx < xx.channels; Hx++) {
          let Hx = 0;
          switch (xx.type) {
            case 1:
              Jx[0] = hx, Jx[1] = Jx[0] + xx.width, hx = Jx[1] + xx.width;
              for (let rx = 0; rx < xx.width; ++rx) {
                Hx += Ox[Jx[0]++] << 8 | Ox[Jx[1]++], Kx[cx] = Hx, cx++
              }
              break;
            case 2:
              Jx[0] = hx, Jx[1] = Jx[0] + xx.width, Jx[2] = Jx[1] + xx.width, hx = Jx[2] + xx.width;
              for (let rx = 0; rx < xx.width; ++rx) {
                Hx += Ox[Jx[0]++] << 24 | Ox[Jx[1]++] << 16 | Ox[Jx[2]++] << 8, Kx[cx] = Hx, cx++
              }
          }
        }
      return new DataView(Kx.buffer)
    }

    function KH(xx) {
      const Hx = xx.viewer,
        Ox = {
          value: xx.offset.value
        },
        rx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
        Kx = new Uint8Array(ix);
      let hx = 0;
      const cx = new Array(xx.channels);
      for (let Sx = 0; Sx < xx.channels; Sx++) cx[Sx] = {}, cx[Sx].start = hx, cx[Sx].end = cx[Sx].start, cx[Sx].nx = xx.width, cx[Sx].ny = xx.lines, cx[Sx].size = xx.type, hx += cx[Sx].nx * cx[Sx].ny * cx[Sx].size;
      const Jx = ux(Hx, Ox),
        tx = ux(Hx, Ox);
      if (tx >= ix) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Jx <= tx)
        for (let Sx = 0; Sx < tx - Jx + 1; Sx++) Kx[Sx + Jx] = Fx(Hx, Ox);
      const Dx = new Uint16Array(ox),
        Xx = function(xx, Hx) {
          let Ox = 0;
          for (let Kx = 0; Kx < ox; ++Kx)(0 == Kx || xx[Kx >> 3] & 1 << (7 & Kx)) && (Hx[Ox++] = Kx);
          const rx = Ox - 1;
          for (; Ox < ox;) Hx[Ox++] = 0;
          return rx
        }(Kx, Dx),
        Ix = Yx(Hx, Ox);
      Zx(xx.array, Hx, Ox, Ix, rx, hx);
      for (let Sx = 0; Sx < xx.channels; ++Sx) {
        const xx = cx[Sx];
        for (let Hx = 0; Hx < cx[Sx].size; ++Hx) vx(rx, xx.start + Hx, xx.nx, xx.size, xx.ny, xx.nx * xx.size, Xx)
      }! function(xx, Hx, Ox) {
        for (let rx = 0; rx < Ox; ++rx) Hx[rx] = xx[Hx[rx]]
      }(Dx, rx, hx);
      let jx = 0;
      const Nx = new Uint8Array(rx.buffer.byteLength);
      for (let ox = 0; ox < xx.lines; ox++)
        for (let Hx = 0; Hx < xx.channels; Hx++) {
          const xx = cx[Hx],
            Ox = xx.nx * xx.size,
            Kx = new Uint8Array(rx.buffer, xx.end * Sx, Ox * Sx);
          Nx.set(Kx, jx), jx += Ox * Sx, xx.end += Ox
        }
      return new DataView(Nx.buffer)
    }
    var hH, cH = Ox(42853);
    ! function(xx) {
      xx[xx.Float = 0] = "Float", xx[xx.HalfFloat = 1] = "HalfFloat"
    }(hH || (hH = {}));
    class JH {}
    async function tH(xx, Hx, Ox, rx) {
      const Kx = {
        size: 0,
        viewer: Hx,
        array: new Uint8Array(Hx.buffer),
        offset: Ox,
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
        case ax.NO_COMPRESSION:
          Kx.lines = 1, Kx.uncompress = xH;
          break;
        case ax.RLE_COMPRESSION:
          Kx.lines = 1, Kx.uncompress = HH;
          break;
        case ax.ZIPS_COMPRESSION:
          Kx.lines = 1, Kx.uncompress = OH, await cH.h.LoadScriptAsync(JH.FFLATEUrl);
          break;
        case ax.ZIP_COMPRESSION:
          Kx.lines = 16, Kx.uncompress = OH, await cH.h.LoadScriptAsync(JH.FFLATEUrl);
          break;
        case ax.PIZ_COMPRESSION:
          Kx.lines = 32, Kx.uncompress = KH;
          break;
        case ax.PXR24_COMPRESSION:
          Kx.lines = 16, Kx.uncompress = rH, await cH.h.LoadScriptAsync(JH.FFLATEUrl);
          break;
        default:
          throw new Error(ax[xx.compression] + " is unsupported")
      }
      Kx.scanlineBlockSize = Kx.lines;
      const hx = {};
      for (const Jx of xx.channels) switch (Jx.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          hx[Jx.name] = !0, Kx.type = Jx.pixelType
      }
      let cx = !1;
      if (hx.R && hx.G && hx.B && hx.A) Kx.outputChannels = 4, Kx.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (hx.R && hx.G && hx.B) cx = !0, Kx.outputChannels = 4, Kx.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (hx.R && hx.G) Kx.outputChannels = 2, Kx.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (hx.R) Kx.outputChannels = 1, Kx.decodeChannels = {
        R: 0
      };
      else {
        if (!hx.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Kx.outputChannels = 1, Kx.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Kx.type) switch (rx) {
        case hH.Float:
          Kx.getter = Mx, Kx.inputSize = Sx;
          break;
        case hH.HalfFloat:
          Kx.getter = ux, Kx.inputSize = Sx
      } else {
        if (2 !== Kx.type) throw new Error("Unsupported pixelType " + Kx.type + " for " + xx.compression);
        switch (rx) {
          case hH.Float:
            Kx.getter = bx, Kx.inputSize = Jx;
            break;
          case hH.HalfFloat:
            Kx.getter = Qx, Kx.inputSize = Jx
        }
      }
      Kx.blockCount = Kx.height / Kx.scanlineBlockSize;
      for (let Jx = 0; Jx < Kx.blockCount; Jx++) Gx(Hx, Ox);
      const tx = Kx.width * Kx.height * Kx.outputChannels;
      switch (rx) {
        case hH.Float:
          Kx.byteArray = new Float32Array(tx), Kx.textureType = 1, cx && Kx.byteArray.fill(1, 0, tx);
          break;
        case hH.HalfFloat:
          Kx.byteArray = new Uint16Array(tx), Kx.textureType = 2, cx && Kx.byteArray.fill(15360, 0, tx);
          break;
        default:
          throw new Error("Unsupported type: " + rx)
      }
      let Dx = 0;
      for (const Jx of xx.channels) void 0 !== Kx.decodeChannels[Jx.name] && (Kx.channelLineOffsets[Jx.name] = Dx * Kx.width), Dx += 2 * Jx.pixelType;
      return Kx.bytesPerLine = Kx.width * Dx, Kx.outLineWidth = Kx.width * Kx.outputChannels, "INCREASING_Y" === xx.lineOrder ? Kx.scanOrder = xx => xx : Kx.scanOrder = xx => Kx.height - 1 - xx, 4 == Kx.outputChannels ? (Kx.format = 5, Kx.linearSpace = !0) : (Kx.format = 6, Kx.linearSpace = !1), Kx
    }

    function SH(xx, Hx, Ox, rx) {
      const Kx = {
        value: 0
      };
      for (let hx = 0; hx < xx.height / xx.scanlineBlockSize; hx++) {
        const cx = Wx(Ox, rx) - Hx.dataWindow.yMin;
        xx.size = Yx(Ox, rx), xx.lines = cx + xx.scanlineBlockSize > xx.height ? xx.height - cx : xx.scanlineBlockSize;
        const Jx = xx.size < xx.lines * xx.bytesPerLine && xx.uncompress ? xx.uncompress(xx) : xH(xx);
        rx.value += xx.size;
        for (let Ox = 0; Ox < xx.scanlineBlockSize; Ox++) {
          const rx = hx * xx.scanlineBlockSize,
            cx = Ox + xx.scanOrder(rx);
          if (cx >= xx.height) continue;
          const tx = Ox * xx.bytesPerLine,
            Sx = (xx.height - 1 - cx) * xx.outLineWidth;
          for (let Ox = 0; Ox < xx.channels; Ox++) {
            const rx = Hx.channels[Ox].name,
              hx = xx.channelLineOffsets[rx],
              cx = xx.decodeChannels[rx];
            if (void 0 !== cx) {
              Kx.value = tx + hx;
              for (let Hx = 0; Hx < xx.width; Hx++) {
                const Ox = Sx + Hx * xx.outputChannels + cx;
                xx.byteArray && (xx.byteArray[Ox] = xx.getter(Jx, Kx))
              }
            }
          }
        }
      }
    }
    JH.DefaultOutputType = hH.HalfFloat, JH.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class DH {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Hx, Ox, rx, Kx) {
        throw ".exr not supported in Cube."
      }
      loadData(xx, Hx, Ox) {
        const Kx = new DataView(xx.buffer),
          hx = {
            value: 0
          },
          cx = ex(Kx, hx);
        tH(cx, Kx, hx, JH.DefaultOutputType).then((xx => {
          SH(xx, cx, Kx, hx);
          const rx = cx.dataWindow.xMax - cx.dataWindow.xMin + 1,
            Jx = cx.dataWindow.yMax - cx.dataWindow.yMin + 1;
          Ox(rx, Jx, Hx.generateMipMaps, !1, (() => {
            const Ox = Hx.rj();
            Hx.format = cx.format, Hx.type = xx.textureType, Hx.invertY = !1, Hx._gammaSpace = !cx.linearSpace, xx.byteArray && Ox._uploadDataToTextureDirectly(Hx, xx.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((xx => {
          rx.d.Error("Failed to load EXR texture: ", xx)
        }))
      }
    }
    async function oH(xx) {
      const Hx = new DataView(xx),
        Ox = {
          value: 0
        },
        Kx = ex(Hx, Ox);
      try {
        const xx = await tH(Kx, Hx, Ox, hH.Float);
        return SH(xx, Kx, Hx, Ox), xx.byteArray ? {
          width: Kx.dataWindow.xMax - Kx.dataWindow.xMin + 1,
          height: Kx.dataWindow.yMax - Kx.dataWindow.yMin + 1,
          data: new Float32Array(xx.byteArray)
        } : (rx.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (hx) {
        rx.d.Error("Failed to load EXR data: ", hx)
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