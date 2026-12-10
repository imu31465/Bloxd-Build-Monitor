export const id = 340;
export const ids = [340];
export const modules = {
  53847: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ReadExrDataAsync: () => nW,
      _ExrTextureLoader: () => XW
    });
    var mr = or(41230),
      xr = or(41396),
      Vr = or(41488);
    const Zr = 4,
      dr = 4,
      Rr = 1,
      gr = 2,
      Xr = 8,
      nr = 65536,
      Sr = nr >> 3,
      Er = 14,
      Br = 65537,
      Nr = 1 << Er,
      Ur = Nr - 1,
      zr = 59,
      Dr = 63,
      pr = 2 + Dr - zr;
    var Kr, Lr;

    function lr(rr, Wr) {
      const or = new Uint8Array(rr);
      let mr = 0;
      for (; 0 != or[Wr.value + mr];) mr += 1;
      const xr = (new TextDecoder).decode(or.slice(Wr.value, Wr.value + mr));
      return Wr.value = Wr.value + mr + 1, xr
    }

    function Qr(rr, Wr) {
      const or = rr.getInt32(Wr.value, !0);
      return Wr.value += Zr, or
    }

    function Fr(rr, Wr) {
      const or = rr.getUint32(Wr.value, !0);
      return Wr.value += Zr, or
    }

    function ar(rr, Wr) {
      const or = rr.getUint8(Wr.value);
      return Wr.value += Rr, or
    }

    function Cr(rr, Wr) {
      const or = rr.getUint16(Wr.value, !0);
      return Wr.value += gr, or
    }

    function Ar(rr, Wr) {
      const or = rr[Wr.value];
      return Wr.value += Rr, or
    }

    function fr(rr, Wr) {
      let or;
      return or = "getBigInt64" in DataView.prototype ? Number(rr.getBigInt64(Wr.value, !0)) : rr.getUint32(Wr.value + 4, !0) + Number(rr.getUint32(Wr.value, !0) << 32), Wr.value += Xr, or
    }

    function wr(rr, Wr) {
      const or = rr.getFloat32(Wr.value, !0);
      return Wr.value += dr, or
    }

    function Or(rr, Wr) {
      return (0, Vr.b)(Cr(rr, Wr))
    }

    function kr(rr, Wr) {
      return (0, Vr.d)((0, xr.d)(wr(rr, Wr), -Vr.c, Vr.c))
    }

    function hr(rr, Wr, or, mr) {
      switch (or) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(rr, Wr, or) {
            const mr = (new TextDecoder).decode(new Uint8Array(rr).slice(Wr.value, Wr.value + or));
            return Wr.value = Wr.value + or, mr
          }(rr.buffer, Wr, mr);
        case "chlist":
          return function(rr, Wr, or) {
            const mr = Wr.value,
              xr = [];
            for (; Wr.value < mr + or - 1;) {
              const or = lr(rr.buffer, Wr),
                mr = Qr(rr, Wr),
                Vr = ar(rr, Wr);
              Wr.value += 3;
              const Zr = Qr(rr, Wr),
                dr = Qr(rr, Wr);
              xr.push({
                name: or,
                pixelType: mr,
                pLinear: Vr,
                xSampling: Zr,
                ySampling: dr
              })
            }
            return Wr.value += 1, xr
          }(rr, Wr, mr);
        case "chromaticities":
          return function(rr, Wr) {
            return {
              redX: wr(rr, Wr),
              redY: wr(rr, Wr),
              greenX: wr(rr, Wr),
              greenY: wr(rr, Wr),
              blueX: wr(rr, Wr),
              blueY: wr(rr, Wr),
              whiteX: wr(rr, Wr),
              whiteY: wr(rr, Wr)
            }
          }(rr, Wr);
        case "compression":
          return function(rr, Wr) {
            return ar(rr, Wr)
          }(rr, Wr);
        case "box2i":
          return function(rr, Wr) {
            return {
              xMin: Qr(rr, Wr),
              yMin: Qr(rr, Wr),
              xMax: Qr(rr, Wr),
              yMax: Qr(rr, Wr)
            }
          }(rr, Wr);
        case "lineOrder":
          return function(rr, Wr) {
            const or = ar(rr, Wr);
            return Lr[or]
          }(rr, Wr);
        case "float":
          return wr(rr, Wr);
        case "v2f":
          return function(rr, Wr) {
            return [wr(rr, Wr), wr(rr, Wr)]
          }(rr, Wr);
        case "v3f":
          return function(rr, Wr) {
            return [wr(rr, Wr), wr(rr, Wr), wr(rr, Wr)]
          }(rr, Wr);
        case "int":
          return Qr(rr, Wr);
        case "rational":
          return function(rr, Wr) {
            return [Qr(rr, Wr), Fr(rr, Wr)]
          }(rr, Wr);
        case "timecode":
          return function(rr, Wr) {
            return [Fr(rr, Wr), Fr(rr, Wr)]
          }(rr, Wr);
        case "preview":
          return Wr.value += mr, "skipped";
        default:
          return void(Wr.value += mr)
      }
    }

    function cr(rr) {
      for (let Wr = 1; Wr < rr.length; Wr++) {
        const or = rr[Wr - 1] + rr[Wr] - 128;
        rr[Wr] = or
      }
    }

    function br(rr, Wr) {
      let or = 0,
        mr = Math.floor((rr.length + 1) / 2),
        xr = 0;
      const Vr = rr.length - 1;
      for (; !(xr > Vr) && (Wr[xr++] = rr[or++], !(xr > Vr));) Wr[xr++] = rr[mr++]
    }! function(rr) {
      rr[rr.NO_COMPRESSION = 0] = "NO_COMPRESSION", rr[rr.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", rr[rr.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", rr[rr.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", rr[rr.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", rr[rr.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Kr || (Kr = {})),
    function(rr) {
      rr[rr.INCREASING_Y = 0] = "INCREASING_Y", rr[rr.DECREASING_Y = 1] = "DECREASING_Y"
    }(Lr || (Lr = {}));
    const Gr = 20000630;

    function tr(rr, Wr) {
      if (rr.getUint32(0, !0) != Gr) throw new Error("Incorrect OpenEXR format");
      const or = rr.getUint8(4),
        xr = rr.getUint8(5),
        Vr = {
          singleTile: !!(2 & xr),
          longName: !!(4 & xr),
          deepFormat: !!(8 & xr),
          multiPart: !!(16 & xr)
        };
      Wr.value = 8;
      const Zr = {};
      let dr = !0;
      for (; dr;) {
        const or = lr(rr.buffer, Wr);
        if (or) {
          const xr = lr(rr.buffer, Wr),
            Vr = hr(rr, Wr, xr, Fr(rr, Wr));
          void 0 === Vr ? mr.c.Warn(`Unknown header attribute type ${xr}'.`) : Zr[or] = Vr
        } else dr = !1
      }
      if (0 != (-5 & xr)) throw new Error("Unsupported file format");
      return {
        version: or,
        spec: Vr,
        ...Zr
      }
    }
    const er = 32768,
      Ir = 65535;

    function vr(rr, Wr, or, mr, xr) {
      for (; or < rr;) Wr = Wr << 8 | Ar(mr, xr), or += 8;
      return {
        l: Wr >> (or -= rr) & (1 << rr) - 1,
        c: Wr,
        lc: or
      }
    }

    function Mr(rr, Wr, or, mr) {
      return {
        c: rr = rr << 8 | Ar(or, mr),
        lc: Wr += 8
      }
    }

    function Jr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
      if (rr == Wr) {
        if (mr < 8) {
          const rr = Mr(or, mr, xr, Vr);
          or = rr.c, mr = rr.lc
        }
        let rr = or >> (mr -= 8);
        if (rr = new Uint8Array([rr])[0], dr.value + rr > Rr) return null;
        const Wr = Zr[dr.value - 1];
        for (; rr-- > 0;) Zr[dr.value++] = Wr
      } else {
        if (!(dr.value < Rr)) return null;
        Zr[dr.value++] = rr
      }
      return {
        c: or,
        lc: mr
      }
    }
    const qr = new Array(59);

    function Hr(rr, Wr, or, mr, xr, Vr) {
      const Zr = Wr;
      let dr = 0,
        Rr = 0;
      for (; mr <= xr; mr++) {
        if (Zr.value - Wr.value > or) return;
        let gr = vr(6, dr, Rr, rr, Zr);
        const Xr = gr.l;
        if (dr = gr.c, Rr = gr.lc, Vr[mr] = Xr, Xr == Dr) {
          if (Zr.value - Wr.value > or) throw new Error("Error in HufUnpackEncTable");
          gr = vr(8, dr, Rr, rr, Zr);
          let Xr = gr.l + pr;
          if (dr = gr.c, Rr = gr.lc, mr + Xr > xr + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Xr--;) Vr[mr++] = 0;
          mr--
        } else if (Xr >= zr) {
          let rr = Xr - zr + 2;
          if (mr + rr > xr + 1) throw new Error("Error in HufUnpackEncTable");
          for (; rr--;) Vr[mr++] = 0;
          mr--
        }
      }! function(rr) {
        for (let or = 0; or <= 58; ++or) qr[or] = 0;
        for (let or = 0; or < Br; ++or) qr[rr[or]] += 1;
        let Wr = 0;
        for (let or = 58; or > 0; --or) {
          const rr = Wr + qr[or] >> 1;
          qr[or] = Wr, Wr = rr
        }
        for (let or = 0; or < Br; ++or) {
          const Wr = rr[or];
          Wr > 0 && (rr[or] = Wr | qr[Wr]++ << 6)
        }
      }(Vr)
    }

    function ur(rr) {
      return 63 & rr
    }

    function Tr(rr) {
      return rr >> 6
    }

    function Yr(rr, Wr, or, mr, xr, Vr) {
      const Zr = or.value,
        dr = Fr(Wr, or),
        Rr = Fr(Wr, or);
      or.value += 4;
      const gr = Fr(Wr, or);
      if (or.value += 4, dr < 0 || dr >= Br || Rr < 0 || Rr >= Br) throw new Error("Wrong HUF_ENCSIZE");
      const Xr = new Array(Br),
        nr = new Array(Nr);
      ! function(rr) {
        for (let Wr = 0; Wr < Nr; Wr++) rr[Wr] = {}, rr[Wr].len = 0, rr[Wr].lit = 0, rr[Wr].p = null
      }(nr);
      if (Hr(rr, or, mr - (or.value - Zr), dr, Rr, Xr), gr > 8 * (mr - (or.value - Zr))) throw new Error("Wrong hufUncompress");
      ! function(rr, Wr, or, mr) {
        for (; Wr <= or; Wr++) {
          const or = Tr(rr[Wr]),
            xr = ur(rr[Wr]);
          if (or >> xr) throw new Error("Invalid table entry");
          if (xr > Er) {
            const rr = mr[or >> xr - Er];
            if (rr.len) throw new Error("Invalid table entry");
            if (rr.lit++, rr.p) {
              const Wr = rr.p;
              rr.p = new Array(rr.lit);
              for (let or = 0; or < rr.lit - 1; ++or) rr.p[or] = Wr[or]
            } else rr.p = new Array(1);
            rr.p[rr.lit - 1] = Wr
          } else if (xr) {
            let rr = 0;
            for (let Vr = 1 << Er - xr; Vr > 0; Vr--) {
              const Vr = mr[(or << Er - xr) + rr];
              if (Vr.len || Vr.p) throw new Error("Invalid table entry");
              Vr.len = xr, Vr.lit = Wr, rr++
            }
          }
        }
      }(Xr, dr, Rr, nr),
      function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        let gr = 0,
          Xr = 0;
        const nr = Zr,
          Sr = Math.trunc(mr.value + (xr + 7) / 8);
        for (; mr.value < Sr;) {
          let xr = Mr(gr, Xr, or, mr);
          for (gr = xr.c, Xr = xr.lc; Xr >= Er;) {
            const Zr = Wr[gr >> Xr - Er & Ur];
            if (Zr.len) {
              Xr -= Zr.len;
              const rr = Jr(Zr.lit, Vr, gr, Xr, or, mr, dr, Rr, nr);
              rr && (gr = rr.c, Xr = rr.lc)
            } else {
              if (!Zr.p) throw new Error("hufDecode issues");
              let Wr;
              for (Wr = 0; Wr < Zr.lit; Wr++) {
                const Er = ur(rr[Zr.p[Wr]]);
                for (; Xr < Er && mr.value < Sr;) xr = Mr(gr, Xr, or, mr), gr = xr.c, Xr = xr.lc;
                if (Xr >= Er && Tr(rr[Zr.p[Wr]]) == (gr >> Xr - Er & (1 << Er) - 1)) {
                  Xr -= Er;
                  const rr = Jr(Zr.p[Wr], Vr, gr, Xr, or, mr, dr, Rr, nr);
                  rr && (gr = rr.c, Xr = rr.lc);
                  break
                }
              }
              if (Wr == Zr.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Br = 8 - xr & 7;
        for (gr >>= Br, Xr -= Br; Xr > 0;) {
          const rr = Wr[gr << Er - Xr & Ur];
          if (!rr.len) throw new Error("HufDecode issues");
          {
            Xr -= rr.len;
            const Wr = Jr(rr.lit, Vr, gr, Xr, or, mr, dr, Rr, nr);
            Wr && (gr = Wr.c, Xr = Wr.lc)
          }
        }
      }(Xr, nr, rr, or, gr, Rr, Vr, xr, {
        value: 0
      })
    }

    function sr(rr) {
      return 65535 & rr
    }

    function yr(rr) {
      const Wr = sr(rr);
      return Wr > 32767 ? Wr - 65536 : Wr
    }

    function ir(rr, Wr) {
      const or = yr(rr),
        mr = yr(Wr),
        xr = or + (1 & mr) + (mr >> 1);
      return {
        a: xr,
        b: xr - mr
      }
    }

    function Pr(rr, Wr) {
      const or = sr(rr),
        mr = sr(Wr),
        xr = or - (mr >> 1) & Ir;
      return {
        a: mr + xr - er & Ir,
        b: xr
      }
    }

    function jr(rr, Wr, or, mr, xr, Vr, Zr) {
      const dr = Zr < 16384,
        Rr = or > xr ? xr : or;
      let gr, Xr, nr = 1;
      for (; nr <= Rr;) nr <<= 1;
      for (nr >>= 1, gr = nr, nr >>= 1; nr >= 1;) {
        Xr = 0;
        const Zr = Xr + Vr * (xr - gr),
          Rr = Vr * nr,
          Sr = Vr * gr,
          Er = mr * nr,
          Br = mr * gr;
        let Nr, Ur, zr, Dr;
        for (; Xr <= Zr; Xr += Sr) {
          let xr = Xr;
          const Vr = Xr + mr * (or - gr);
          for (; xr <= Vr; xr += Br) {
            const or = xr + Er,
              mr = xr + Rr,
              Vr = mr + Er;
            if (dr) {
              let Zr = ir(rr[xr + Wr], rr[mr + Wr]);
              Nr = Zr.a, zr = Zr.b, Zr = ir(rr[or + Wr], rr[Vr + Wr]), Ur = Zr.a, Dr = Zr.b, Zr = ir(Nr, Ur), rr[xr + Wr] = Zr.a, rr[or + Wr] = Zr.b, Zr = ir(zr, Dr), rr[mr + Wr] = Zr.a, rr[Vr + Wr] = Zr.b
            } else {
              let Zr = Pr(rr[xr + Wr], rr[mr + Wr]);
              Nr = Zr.a, zr = Zr.b, Zr = Pr(rr[or + Wr], rr[Vr + Wr]), Ur = Zr.a, Dr = Zr.b, Zr = Pr(Nr, Ur), rr[xr + Wr] = Zr.a, rr[or + Wr] = Zr.b, Zr = Pr(zr, Dr), rr[mr + Wr] = Zr.a, rr[Vr + Wr] = Zr.b
            }
          }
          if (or & nr) {
            const or = xr + Rr;
            let mr;
            mr = dr ? ir(rr[xr + Wr], rr[or + Wr]) : Pr(rr[xr + Wr], rr[or + Wr]), Nr = mr.a, rr[or + Wr] = mr.b, rr[xr + Wr] = Nr
          }
        }
        if (xr & nr) {
          let xr = Xr;
          const Vr = Xr + mr * (or - gr);
          for (; xr <= Vr; xr += Br) {
            const or = xr + Er;
            let mr;
            mr = dr ? ir(rr[xr + Wr], rr[or + Wr]) : Pr(rr[xr + Wr], rr[or + Wr]), Nr = mr.a, rr[or + Wr] = mr.b, rr[xr + Wr] = Nr
          }
        }
        gr = nr, nr >>= 1
      }
      return Xr
    }

    function rW(rr) {
      return new DataView(rr.array.buffer, rr.offset.value, rr.size)
    }

    function WW(rr) {
      const Wr = rr.viewer.buffer.slice(rr.offset.value, rr.offset.value + rr.size),
        or = new Uint8Array(function(rr) {
          let Wr = rr.byteLength;
          const or = [];
          let mr = 0;
          const xr = new DataView(rr);
          for (; Wr > 0;) {
            const rr = xr.getInt8(mr++);
            if (rr < 0) {
              const Vr = -rr;
              Wr -= Vr + 1;
              for (let rr = 0; rr < Vr; rr++) or.push(xr.getUint8(mr++))
            } else {
              const Vr = rr;
              Wr -= 2;
              const Zr = xr.getUint8(mr++);
              for (let rr = 0; rr < Vr + 1; rr++) or.push(Zr)
            }
          }
          return or
        }(Wr)),
        mr = new Uint8Array(or.length);
      return cr(or), br(or, mr), new DataView(mr.buffer)
    }

    function oW(rr) {
      const Wr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
        or = fflate.unzlibSync(Wr),
        mr = new Uint8Array(or.length);
      return cr(or), br(or, mr), new DataView(mr.buffer)
    }

    function mW(rr) {
      const Wr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
        or = fflate.unzlibSync(Wr),
        mr = rr.lines * rr.channels * rr.width,
        xr = 1 == rr.type ? new Uint16Array(mr) : new Uint32Array(mr);
      let Vr = 0,
        Zr = 0;
      const dr = new Array(4);
      for (let Rr = 0; Rr < rr.lines; Rr++)
        for (let Wr = 0; Wr < rr.channels; Wr++) {
          let Wr = 0;
          switch (rr.type) {
            case 1:
              dr[0] = Vr, dr[1] = dr[0] + rr.width, Vr = dr[1] + rr.width;
              for (let mr = 0; mr < rr.width; ++mr) {
                Wr += or[dr[0]++] << 8 | or[dr[1]++], xr[Zr] = Wr, Zr++
              }
              break;
            case 2:
              dr[0] = Vr, dr[1] = dr[0] + rr.width, dr[2] = dr[1] + rr.width, Vr = dr[2] + rr.width;
              for (let mr = 0; mr < rr.width; ++mr) {
                Wr += or[dr[0]++] << 24 | or[dr[1]++] << 16 | or[dr[2]++] << 8, xr[Zr] = Wr, Zr++
              }
          }
        }
      return new DataView(xr.buffer)
    }

    function xW(rr) {
      const Wr = rr.viewer,
        or = {
          value: rr.offset.value
        },
        mr = new Uint16Array(rr.width * rr.scanlineBlockSize * (rr.channels * rr.type)),
        xr = new Uint8Array(Sr);
      let Vr = 0;
      const Zr = new Array(rr.channels);
      for (let gr = 0; gr < rr.channels; gr++) Zr[gr] = {}, Zr[gr].start = Vr, Zr[gr].end = Zr[gr].start, Zr[gr].nx = rr.width, Zr[gr].ny = rr.lines, Zr[gr].size = rr.type, Vr += Zr[gr].nx * Zr[gr].ny * Zr[gr].size;
      const dr = Cr(Wr, or),
        Rr = Cr(Wr, or);
      if (Rr >= Sr) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (dr <= Rr)
        for (let gr = 0; gr < Rr - dr + 1; gr++) xr[gr + dr] = ar(Wr, or);
      const Xr = new Uint16Array(nr),
        Er = function(rr, Wr) {
          let or = 0;
          for (let xr = 0; xr < nr; ++xr)(0 == xr || rr[xr >> 3] & 1 << (7 & xr)) && (Wr[or++] = xr);
          const mr = or - 1;
          for (; or < nr;) Wr[or++] = 0;
          return mr
        }(xr, Xr),
        Br = Fr(Wr, or);
      Yr(rr.array, Wr, or, Br, mr, Vr);
      for (let gr = 0; gr < rr.channels; ++gr) {
        const rr = Zr[gr];
        for (let Wr = 0; Wr < Zr[gr].size; ++Wr) jr(mr, rr.start + Wr, rr.nx, rr.size, rr.ny, rr.nx * rr.size, Er)
      }! function(rr, Wr, or) {
        for (let mr = 0; mr < or; ++mr) Wr[mr] = rr[Wr[mr]]
      }(Xr, mr, Vr);
      let Nr = 0;
      const Ur = new Uint8Array(mr.buffer.byteLength);
      for (let nr = 0; nr < rr.lines; nr++)
        for (let Wr = 0; Wr < rr.channels; Wr++) {
          const rr = Zr[Wr],
            or = rr.nx * rr.size,
            xr = new Uint8Array(mr.buffer, rr.end * gr, or * gr);
          Ur.set(xr, Nr), Nr += or * gr, rr.end += or
        }
      return new DataView(Ur.buffer)
    }
    var VW, ZW = or(41513);
    ! function(rr) {
      rr[rr.Float = 0] = "Float", rr[rr.HalfFloat = 1] = "HalfFloat"
    }(VW || (VW = {}));
    class dW {}
    async function RW(rr, Wr, or, mr) {
      const xr = {
        size: 0,
        viewer: Wr,
        array: new Uint8Array(Wr.buffer),
        offset: or,
        width: rr.dataWindow.xMax - rr.dataWindow.xMin + 1,
        height: rr.dataWindow.yMax - rr.dataWindow.yMin + 1,
        channels: rr.channels.length,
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
      switch (rr.compression) {
        case Kr.NO_COMPRESSION:
          xr.lines = 1, xr.uncompress = rW;
          break;
        case Kr.RLE_COMPRESSION:
          xr.lines = 1, xr.uncompress = WW;
          break;
        case Kr.ZIPS_COMPRESSION:
          xr.lines = 1, xr.uncompress = oW, await ZW.g.LoadScriptAsync(dW.FFLATEUrl);
          break;
        case Kr.ZIP_COMPRESSION:
          xr.lines = 16, xr.uncompress = oW, await ZW.g.LoadScriptAsync(dW.FFLATEUrl);
          break;
        case Kr.PIZ_COMPRESSION:
          xr.lines = 32, xr.uncompress = xW;
          break;
        case Kr.PXR24_COMPRESSION:
          xr.lines = 16, xr.uncompress = mW, await ZW.g.LoadScriptAsync(dW.FFLATEUrl);
          break;
        default:
          throw new Error(Kr[rr.compression] + " is unsupported")
      }
      xr.scanlineBlockSize = xr.lines;
      const Vr = {};
      for (const dr of rr.channels) switch (dr.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Vr[dr.name] = !0, xr.type = dr.pixelType
      }
      let Zr = !1;
      if (Vr.R && Vr.G && Vr.B && Vr.A) xr.outputChannels = 4, xr.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Vr.R && Vr.G && Vr.B) Zr = !0, xr.outputChannels = 4, xr.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Vr.R && Vr.G) xr.outputChannels = 2, xr.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Vr.R) xr.outputChannels = 1, xr.decodeChannels = {
        R: 0
      };
      else {
        if (!Vr.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        xr.outputChannels = 1, xr.decodeChannels = {
          Y: 0
        }
      }
      if (1 === xr.type) switch (mr) {
        case VW.Float:
          xr.getter = Or, xr.inputSize = gr;
          break;
        case VW.HalfFloat:
          xr.getter = Cr, xr.inputSize = gr
      } else {
        if (2 !== xr.type) throw new Error("Unsupported pixelType " + xr.type + " for " + rr.compression);
        switch (mr) {
          case VW.Float:
            xr.getter = wr, xr.inputSize = dr;
            break;
          case VW.HalfFloat:
            xr.getter = kr, xr.inputSize = dr
        }
      }
      xr.blockCount = xr.height / xr.scanlineBlockSize;
      for (let dr = 0; dr < xr.blockCount; dr++) fr(Wr, or);
      const Rr = xr.width * xr.height * xr.outputChannels;
      switch (mr) {
        case VW.Float:
          xr.byteArray = new Float32Array(Rr), xr.textureType = 1, Zr && xr.byteArray.fill(1, 0, Rr);
          break;
        case VW.HalfFloat:
          xr.byteArray = new Uint16Array(Rr), xr.textureType = 2, Zr && xr.byteArray.fill(15360, 0, Rr);
          break;
        default:
          throw new Error("Unsupported type: " + mr)
      }
      let Xr = 0;
      for (const dr of rr.channels) void 0 !== xr.decodeChannels[dr.name] && (xr.channelLineOffsets[dr.name] = Xr * xr.width), Xr += 2 * dr.pixelType;
      return xr.bytesPerLine = xr.width * Xr, xr.outLineWidth = xr.width * xr.outputChannels, "INCREASING_Y" === rr.lineOrder ? xr.scanOrder = rr => rr : xr.scanOrder = rr => xr.height - 1 - rr, 4 == xr.outputChannels ? (xr.format = 5, xr.linearSpace = !0) : (xr.format = 6, xr.linearSpace = !1), xr
    }

    function gW(rr, Wr, or, mr) {
      const xr = {
        value: 0
      };
      for (let Vr = 0; Vr < rr.height / rr.scanlineBlockSize; Vr++) {
        const Zr = Qr(or, mr) - Wr.dataWindow.yMin;
        rr.size = Fr(or, mr), rr.lines = Zr + rr.scanlineBlockSize > rr.height ? rr.height - Zr : rr.scanlineBlockSize;
        const dr = rr.size < rr.lines * rr.bytesPerLine && rr.uncompress ? rr.uncompress(rr) : rW(rr);
        mr.value += rr.size;
        for (let or = 0; or < rr.scanlineBlockSize; or++) {
          const mr = Vr * rr.scanlineBlockSize,
            Zr = or + rr.scanOrder(mr);
          if (Zr >= rr.height) continue;
          const Rr = or * rr.bytesPerLine,
            gr = (rr.height - 1 - Zr) * rr.outLineWidth;
          for (let or = 0; or < rr.channels; or++) {
            const mr = Wr.channels[or].name,
              Vr = rr.channelLineOffsets[mr],
              Zr = rr.decodeChannels[mr];
            if (void 0 !== Zr) {
              xr.value = Rr + Vr;
              for (let Wr = 0; Wr < rr.width; Wr++) {
                const or = gr + Wr * rr.outputChannels + Zr;
                rr.byteArray && (rr.byteArray[or] = rr.getter(dr, xr))
              }
            }
          }
        }
      }
    }
    dW.DefaultOutputType = VW.HalfFloat, dW.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class XW {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Wr, or, mr, xr) {
        throw ".exr not supported in Cube."
      }
      loadData(rr, Wr, or) {
        const xr = new DataView(rr.buffer),
          Vr = {
            value: 0
          },
          Zr = tr(xr, Vr);
        RW(Zr, xr, Vr, dW.DefaultOutputType).then((rr => {
          gW(rr, Zr, xr, Vr);
          const mr = Zr.dataWindow.xMax - Zr.dataWindow.xMin + 1,
            dr = Zr.dataWindow.yMax - Zr.dataWindow.yMin + 1;
          or(mr, dr, Wr.generateMipMaps, !1, (() => {
            const or = Wr.pD();
            Wr.format = Zr.format, Wr.type = rr.textureType, Wr.invertY = !1, Wr._gammaSpace = !Zr.linearSpace, rr.byteArray && or._uploadDataToTextureDirectly(Wr, rr.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((rr => {
          mr.c.Error("Failed to load EXR texture: ", rr)
        }))
      }
    }
    async function nW(rr) {
      const Wr = new DataView(rr),
        or = {
          value: 0
        },
        xr = tr(Wr, or);
      try {
        const rr = await RW(xr, Wr, or, VW.Float);
        return gW(rr, xr, Wr, or), rr.byteArray ? {
          width: xr.dataWindow.xMax - xr.dataWindow.xMin + 1,
          height: xr.dataWindow.yMax - xr.dataWindow.yMin + 1,
          data: new Float32Array(rr.byteArray)
        } : (mr.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Vr) {
        mr.c.Error("Failed to load EXR data: ", Vr)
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
for (const rr in modules) Object.freeze(modules[rr]);