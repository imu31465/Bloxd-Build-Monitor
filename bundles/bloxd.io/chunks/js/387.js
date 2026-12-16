export const id = 387;
export const ids = [387];
export const modules = {
  56e3: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ReadExrDataAsync: () => eP,
      _ExrTextureLoader: () => tP
    });
    var Fw = Uw(42929),
      Dw = Uw(43094),
      uw = Uw(43175);
    const jw = 4,
      pw = 4,
      ow = 1,
      Lw = 2,
      Kw = 8,
      tw = 65536,
      ew = tw >> 3,
      Qw = 14,
      hw = 65537,
      Ew = 1 << Qw,
      Zw = Ew - 1,
      gw = 59,
      Ww = 63,
      nw = 2 + Ww - gw;
    var sw, aw;

    function Aw(ww, Pw) {
      const Uw = new Uint8Array(ww);
      let Fw = 0;
      for (; 0 != Uw[Pw.value + Fw];) Fw += 1;
      const Dw = (new TextDecoder).decode(Uw.slice(Pw.value, Pw.value + Fw));
      return Pw.value = Pw.value + Fw + 1, Dw
    }

    function lw(ww, Pw) {
      const Uw = ww.getInt32(Pw.value, !0);
      return Pw.value += jw, Uw
    }

    function dw(ww, Pw) {
      const Uw = ww.getUint32(Pw.value, !0);
      return Pw.value += jw, Uw
    }

    function Hw(ww, Pw) {
      const Uw = ww.getUint8(Pw.value);
      return Pw.value += ow, Uw
    }

    function qw(ww, Pw) {
      const Uw = ww.getUint16(Pw.value, !0);
      return Pw.value += Lw, Uw
    }

    function Mw(ww, Pw) {
      const Uw = ww[Pw.value];
      return Pw.value += ow, Uw
    }

    function mw(ww, Pw) {
      let Uw;
      return Uw = "getBigInt64" in DataView.prototype ? Number(ww.getBigInt64(Pw.value, !0)) : ww.getUint32(Pw.value + 4, !0) + Number(ww.getUint32(Pw.value, !0) << 32), Pw.value += Kw, Uw
    }

    function fw(ww, Pw) {
      const Uw = ww.getFloat32(Pw.value, !0);
      return Pw.value += pw, Uw
    }

    function Bw(ww, Pw) {
      return (0, uw.c)(qw(ww, Pw))
    }

    function zw(ww, Pw) {
      return (0, uw.h)((0, Dw.e)(fw(ww, Pw), -uw.d, uw.d))
    }

    function Yw(ww, Pw, Uw, Fw) {
      switch (Uw) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ww, Pw, Uw) {
            const Fw = (new TextDecoder).decode(new Uint8Array(ww).slice(Pw.value, Pw.value + Uw));
            return Pw.value = Pw.value + Uw, Fw
          }(ww.buffer, Pw, Fw);
        case "chlist":
          return function(ww, Pw, Uw) {
            const Fw = Pw.value,
              Dw = [];
            for (; Pw.value < Fw + Uw - 1;) {
              const Uw = Aw(ww.buffer, Pw),
                Fw = lw(ww, Pw),
                uw = Hw(ww, Pw);
              Pw.value += 3;
              const jw = lw(ww, Pw),
                pw = lw(ww, Pw);
              Dw.push({
                name: Uw,
                pixelType: Fw,
                pLinear: uw,
                xSampling: jw,
                ySampling: pw
              })
            }
            return Pw.value += 1, Dw
          }(ww, Pw, Fw);
        case "chromaticities":
          return function(ww, Pw) {
            return {
              redX: fw(ww, Pw),
              redY: fw(ww, Pw),
              greenX: fw(ww, Pw),
              greenY: fw(ww, Pw),
              blueX: fw(ww, Pw),
              blueY: fw(ww, Pw),
              whiteX: fw(ww, Pw),
              whiteY: fw(ww, Pw)
            }
          }(ww, Pw);
        case "compression":
          return function(ww, Pw) {
            return Hw(ww, Pw)
          }(ww, Pw);
        case "box2i":
          return function(ww, Pw) {
            return {
              xMin: lw(ww, Pw),
              yMin: lw(ww, Pw),
              xMax: lw(ww, Pw),
              yMax: lw(ww, Pw)
            }
          }(ww, Pw);
        case "lineOrder":
          return function(ww, Pw) {
            const Uw = Hw(ww, Pw);
            return aw[Uw]
          }(ww, Pw);
        case "float":
          return fw(ww, Pw);
        case "v2f":
          return function(ww, Pw) {
            return [fw(ww, Pw), fw(ww, Pw)]
          }(ww, Pw);
        case "v3f":
          return function(ww, Pw) {
            return [fw(ww, Pw), fw(ww, Pw), fw(ww, Pw)]
          }(ww, Pw);
        case "int":
          return lw(ww, Pw);
        case "rational":
          return function(ww, Pw) {
            return [lw(ww, Pw), dw(ww, Pw)]
          }(ww, Pw);
        case "timecode":
          return function(ww, Pw) {
            return [dw(ww, Pw), dw(ww, Pw)]
          }(ww, Pw);
        case "preview":
          return Pw.value += Fw, "skipped";
        default:
          return void(Pw.value += Fw)
      }
    }

    function Sw(ww) {
      for (let Pw = 1; Pw < ww.length; Pw++) {
        const Uw = ww[Pw - 1] + ww[Pw] - 128;
        ww[Pw] = Uw
      }
    }

    function iw(ww, Pw) {
      let Uw = 0,
        Fw = Math.floor((ww.length + 1) / 2),
        Dw = 0;
      const uw = ww.length - 1;
      for (; !(Dw > uw) && (Pw[Dw++] = ww[Uw++], !(Dw > uw));) Pw[Dw++] = ww[Fw++]
    }! function(ww) {
      ww[ww.NO_COMPRESSION = 0] = "NO_COMPRESSION", ww[ww.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ww[ww.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ww[ww.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ww[ww.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ww[ww.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(sw || (sw = {})),
    function(ww) {
      ww[ww.INCREASING_Y = 0] = "INCREASING_Y", ww[ww.DECREASING_Y = 1] = "DECREASING_Y"
    }(aw || (aw = {}));
    const kw = 20000630;

    function xw(ww, Pw) {
      if (ww.getUint32(0, !0) != kw) throw new Error("Incorrect OpenEXR format");
      const Uw = ww.getUint8(4),
        Dw = ww.getUint8(5),
        uw = {
          singleTile: !!(2 & Dw),
          longName: !!(4 & Dw),
          deepFormat: !!(8 & Dw),
          multiPart: !!(16 & Dw)
        };
      Pw.value = 8;
      const jw = {};
      let pw = !0;
      for (; pw;) {
        const Uw = Aw(ww.buffer, Pw);
        if (Uw) {
          const Dw = Aw(ww.buffer, Pw),
            uw = Yw(ww, Pw, Dw, dw(ww, Pw));
          void 0 === uw ? Fw.b.Warn(`Unknown header attribute type ${Dw}'.`) : jw[Uw] = uw
        } else pw = !1
      }
      if (0 != (-5 & Dw)) throw new Error("Unsupported file format");
      return {
        version: Uw,
        spec: uw,
        ...jw
      }
    }
    const Gw = 32768,
      vw = 65535;

    function Cw(ww, Pw, Uw, Fw, Dw) {
      for (; Uw < ww;) Pw = Pw << 8 | Mw(Fw, Dw), Uw += 8;
      return {
        l: Pw >> (Uw -= ww) & (1 << ww) - 1,
        c: Pw,
        lc: Uw
      }
    }

    function yw(ww, Pw, Uw, Fw) {
      return {
        c: ww = ww << 8 | Mw(Uw, Fw),
        lc: Pw += 8
      }
    }

    function Rw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
      if (ww == Pw) {
        if (Fw < 8) {
          const ww = yw(Uw, Fw, Dw, uw);
          Uw = ww.c, Fw = ww.lc
        }
        let ww = Uw >> (Fw -= 8);
        if (ww = new Uint8Array([ww])[0], pw.value + ww > ow) return null;
        const Pw = jw[pw.value - 1];
        for (; ww-- > 0;) jw[pw.value++] = Pw
      } else {
        if (!(pw.value < ow)) return null;
        jw[pw.value++] = ww
      }
      return {
        c: Uw,
        lc: Fw
      }
    }
    const Ow = new Array(59);

    function Tw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Pw;
      let pw = 0,
        ow = 0;
      for (; Fw <= Dw; Fw++) {
        if (jw.value - Pw.value > Uw) return;
        let Lw = Cw(6, pw, ow, ww, jw);
        const Kw = Lw.l;
        if (pw = Lw.c, ow = Lw.lc, uw[Fw] = Kw, Kw == Ww) {
          if (jw.value - Pw.value > Uw) throw new Error("Error in HufUnpackEncTable");
          Lw = Cw(8, pw, ow, ww, jw);
          let Kw = Lw.l + nw;
          if (pw = Lw.c, ow = Lw.lc, Fw + Kw > Dw + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Kw--;) uw[Fw++] = 0;
          Fw--
        } else if (Kw >= gw) {
          let ww = Kw - gw + 2;
          if (Fw + ww > Dw + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ww--;) uw[Fw++] = 0;
          Fw--
        }
      }! function(ww) {
        for (let Uw = 0; Uw <= 58; ++Uw) Ow[Uw] = 0;
        for (let Uw = 0; Uw < hw; ++Uw) Ow[ww[Uw]] += 1;
        let Pw = 0;
        for (let Uw = 58; Uw > 0; --Uw) {
          const ww = Pw + Ow[Uw] >> 1;
          Ow[Uw] = Pw, Pw = ww
        }
        for (let Uw = 0; Uw < hw; ++Uw) {
          const Pw = ww[Uw];
          Pw > 0 && (ww[Uw] = Pw | Ow[Pw]++ << 6)
        }
      }(uw)
    }

    function Jw(ww) {
      return 63 & ww
    }

    function Vw(ww) {
      return ww >> 6
    }

    function rw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Uw.value,
        pw = dw(Pw, Uw),
        ow = dw(Pw, Uw);
      Uw.value += 4;
      const Lw = dw(Pw, Uw);
      if (Uw.value += 4, pw < 0 || pw >= hw || ow < 0 || ow >= hw) throw new Error("Wrong HUF_ENCSIZE");
      const Kw = new Array(hw),
        tw = new Array(Ew);
      ! function(ww) {
        for (let Pw = 0; Pw < Ew; Pw++) ww[Pw] = {}, ww[Pw].len = 0, ww[Pw].lit = 0, ww[Pw].p = null
      }(tw);
      if (Tw(ww, Uw, Fw - (Uw.value - jw), pw, ow, Kw), Lw > 8 * (Fw - (Uw.value - jw))) throw new Error("Wrong hufUncompress");
      ! function(ww, Pw, Uw, Fw) {
        for (; Pw <= Uw; Pw++) {
          const Uw = Vw(ww[Pw]),
            Dw = Jw(ww[Pw]);
          if (Uw >> Dw) throw new Error("Invalid table entry");
          if (Dw > Qw) {
            const ww = Fw[Uw >> Dw - Qw];
            if (ww.len) throw new Error("Invalid table entry");
            if (ww.lit++, ww.p) {
              const Pw = ww.p;
              ww.p = new Array(ww.lit);
              for (let Uw = 0; Uw < ww.lit - 1; ++Uw) ww.p[Uw] = Pw[Uw]
            } else ww.p = new Array(1);
            ww.p[ww.lit - 1] = Pw
          } else if (Dw) {
            let ww = 0;
            for (let uw = 1 << Qw - Dw; uw > 0; uw--) {
              const uw = Fw[(Uw << Qw - Dw) + ww];
              if (uw.len || uw.p) throw new Error("Invalid table entry");
              uw.len = Dw, uw.lit = Pw, ww++
            }
          }
        }
      }(Kw, pw, ow, tw),
      function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        let Lw = 0,
          Kw = 0;
        const tw = jw,
          ew = Math.trunc(Fw.value + (Dw + 7) / 8);
        for (; Fw.value < ew;) {
          let Dw = yw(Lw, Kw, Uw, Fw);
          for (Lw = Dw.c, Kw = Dw.lc; Kw >= Qw;) {
            const jw = Pw[Lw >> Kw - Qw & Zw];
            if (jw.len) {
              Kw -= jw.len;
              const ww = Rw(jw.lit, uw, Lw, Kw, Uw, Fw, pw, ow, tw);
              ww && (Lw = ww.c, Kw = ww.lc)
            } else {
              if (!jw.p) throw new Error("hufDecode issues");
              let Pw;
              for (Pw = 0; Pw < jw.lit; Pw++) {
                const Qw = Jw(ww[jw.p[Pw]]);
                for (; Kw < Qw && Fw.value < ew;) Dw = yw(Lw, Kw, Uw, Fw), Lw = Dw.c, Kw = Dw.lc;
                if (Kw >= Qw && Vw(ww[jw.p[Pw]]) == (Lw >> Kw - Qw & (1 << Qw) - 1)) {
                  Kw -= Qw;
                  const ww = Rw(jw.p[Pw], uw, Lw, Kw, Uw, Fw, pw, ow, tw);
                  ww && (Lw = ww.c, Kw = ww.lc);
                  break
                }
              }
              if (Pw == jw.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const hw = 8 - Dw & 7;
        for (Lw >>= hw, Kw -= hw; Kw > 0;) {
          const ww = Pw[Lw << Qw - Kw & Zw];
          if (!ww.len) throw new Error("HufDecode issues");
          {
            Kw -= ww.len;
            const Pw = Rw(ww.lit, uw, Lw, Kw, Uw, Fw, pw, ow, tw);
            Pw && (Lw = Pw.c, Kw = Pw.lc)
          }
        }
      }(Kw, tw, ww, Uw, Lw, ow, uw, Dw, {
        value: 0
      })
    }

    function Iw(ww) {
      return 65535 & ww
    }

    function Xw(ww) {
      const Pw = Iw(ww);
      return Pw > 32767 ? Pw - 65536 : Pw
    }

    function Nw(ww, Pw) {
      const Uw = Xw(ww),
        Fw = Xw(Pw),
        Dw = Uw + (1 & Fw) + (Fw >> 1);
      return {
        a: Dw,
        b: Dw - Fw
      }
    }

    function bw(ww, Pw) {
      const Uw = Iw(ww),
        Fw = Iw(Pw),
        Dw = Uw - (Fw >> 1) & vw;
      return {
        a: Fw + Dw - Gw & vw,
        b: Dw
      }
    }

    function wP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      const pw = jw < 16384,
        ow = Uw > Dw ? Dw : Uw;
      let Lw, Kw, tw = 1;
      for (; tw <= ow;) tw <<= 1;
      for (tw >>= 1, Lw = tw, tw >>= 1; tw >= 1;) {
        Kw = 0;
        const jw = Kw + uw * (Dw - Lw),
          ow = uw * tw,
          ew = uw * Lw,
          Qw = Fw * tw,
          hw = Fw * Lw;
        let Ew, Zw, gw, Ww;
        for (; Kw <= jw; Kw += ew) {
          let Dw = Kw;
          const uw = Kw + Fw * (Uw - Lw);
          for (; Dw <= uw; Dw += hw) {
            const Uw = Dw + Qw,
              Fw = Dw + ow,
              uw = Fw + Qw;
            if (pw) {
              let jw = Nw(ww[Dw + Pw], ww[Fw + Pw]);
              Ew = jw.a, gw = jw.b, jw = Nw(ww[Uw + Pw], ww[uw + Pw]), Zw = jw.a, Ww = jw.b, jw = Nw(Ew, Zw), ww[Dw + Pw] = jw.a, ww[Uw + Pw] = jw.b, jw = Nw(gw, Ww), ww[Fw + Pw] = jw.a, ww[uw + Pw] = jw.b
            } else {
              let jw = bw(ww[Dw + Pw], ww[Fw + Pw]);
              Ew = jw.a, gw = jw.b, jw = bw(ww[Uw + Pw], ww[uw + Pw]), Zw = jw.a, Ww = jw.b, jw = bw(Ew, Zw), ww[Dw + Pw] = jw.a, ww[Uw + Pw] = jw.b, jw = bw(gw, Ww), ww[Fw + Pw] = jw.a, ww[uw + Pw] = jw.b
            }
          }
          if (Uw & tw) {
            const Uw = Dw + ow;
            let Fw;
            Fw = pw ? Nw(ww[Dw + Pw], ww[Uw + Pw]) : bw(ww[Dw + Pw], ww[Uw + Pw]), Ew = Fw.a, ww[Uw + Pw] = Fw.b, ww[Dw + Pw] = Ew
          }
        }
        if (Dw & tw) {
          let Dw = Kw;
          const uw = Kw + Fw * (Uw - Lw);
          for (; Dw <= uw; Dw += hw) {
            const Uw = Dw + Qw;
            let Fw;
            Fw = pw ? Nw(ww[Dw + Pw], ww[Uw + Pw]) : bw(ww[Dw + Pw], ww[Uw + Pw]), Ew = Fw.a, ww[Uw + Pw] = Fw.b, ww[Dw + Pw] = Ew
          }
        }
        Lw = tw, tw >>= 1
      }
      return Kw
    }

    function PP(ww) {
      return new DataView(ww.array.buffer, ww.offset.value, ww.size)
    }

    function UP(ww) {
      const Pw = ww.viewer.buffer.slice(ww.offset.value, ww.offset.value + ww.size),
        Uw = new Uint8Array(function(ww) {
          let Pw = ww.byteLength;
          const Uw = [];
          let Fw = 0;
          const Dw = new DataView(ww);
          for (; Pw > 0;) {
            const ww = Dw.getInt8(Fw++);
            if (ww < 0) {
              const uw = -ww;
              Pw -= uw + 1;
              for (let ww = 0; ww < uw; ww++) Uw.push(Dw.getUint8(Fw++))
            } else {
              const uw = ww;
              Pw -= 2;
              const jw = Dw.getUint8(Fw++);
              for (let ww = 0; ww < uw + 1; ww++) Uw.push(jw)
            }
          }
          return Uw
        }(Pw)),
        Fw = new Uint8Array(Uw.length);
      return Sw(Uw), iw(Uw, Fw), new DataView(Fw.buffer)
    }

    function FP(ww) {
      const Pw = ww.array.slice(ww.offset.value, ww.offset.value + ww.size),
        Uw = fflate.unzlibSync(Pw),
        Fw = new Uint8Array(Uw.length);
      return Sw(Uw), iw(Uw, Fw), new DataView(Fw.buffer)
    }

    function DP(ww) {
      const Pw = ww.array.slice(ww.offset.value, ww.offset.value + ww.size),
        Uw = fflate.unzlibSync(Pw),
        Fw = ww.lines * ww.channels * ww.width,
        Dw = 1 == ww.type ? new Uint16Array(Fw) : new Uint32Array(Fw);
      let uw = 0,
        jw = 0;
      const pw = new Array(4);
      for (let ow = 0; ow < ww.lines; ow++)
        for (let Pw = 0; Pw < ww.channels; Pw++) {
          let Pw = 0;
          switch (ww.type) {
            case 1:
              pw[0] = uw, pw[1] = pw[0] + ww.width, uw = pw[1] + ww.width;
              for (let Fw = 0; Fw < ww.width; ++Fw) {
                Pw += Uw[pw[0]++] << 8 | Uw[pw[1]++], Dw[jw] = Pw, jw++
              }
              break;
            case 2:
              pw[0] = uw, pw[1] = pw[0] + ww.width, pw[2] = pw[1] + ww.width, uw = pw[2] + ww.width;
              for (let Fw = 0; Fw < ww.width; ++Fw) {
                Pw += Uw[pw[0]++] << 24 | Uw[pw[1]++] << 16 | Uw[pw[2]++] << 8, Dw[jw] = Pw, jw++
              }
          }
        }
      return new DataView(Dw.buffer)
    }

    function uP(ww) {
      const Pw = ww.viewer,
        Uw = {
          value: ww.offset.value
        },
        Fw = new Uint16Array(ww.width * ww.scanlineBlockSize * (ww.channels * ww.type)),
        Dw = new Uint8Array(ew);
      let uw = 0;
      const jw = new Array(ww.channels);
      for (let Lw = 0; Lw < ww.channels; Lw++) jw[Lw] = {}, jw[Lw].start = uw, jw[Lw].end = jw[Lw].start, jw[Lw].nx = ww.width, jw[Lw].ny = ww.lines, jw[Lw].size = ww.type, uw += jw[Lw].nx * jw[Lw].ny * jw[Lw].size;
      const pw = qw(Pw, Uw),
        ow = qw(Pw, Uw);
      if (ow >= ew) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (pw <= ow)
        for (let Lw = 0; Lw < ow - pw + 1; Lw++) Dw[Lw + pw] = Hw(Pw, Uw);
      const Kw = new Uint16Array(tw),
        Qw = function(ww, Pw) {
          let Uw = 0;
          for (let Dw = 0; Dw < tw; ++Dw)(0 == Dw || ww[Dw >> 3] & 1 << (7 & Dw)) && (Pw[Uw++] = Dw);
          const Fw = Uw - 1;
          for (; Uw < tw;) Pw[Uw++] = 0;
          return Fw
        }(Dw, Kw),
        hw = dw(Pw, Uw);
      rw(ww.array, Pw, Uw, hw, Fw, uw);
      for (let Lw = 0; Lw < ww.channels; ++Lw) {
        const ww = jw[Lw];
        for (let Pw = 0; Pw < jw[Lw].size; ++Pw) wP(Fw, ww.start + Pw, ww.nx, ww.size, ww.ny, ww.nx * ww.size, Qw)
      }! function(ww, Pw, Uw) {
        for (let Fw = 0; Fw < Uw; ++Fw) Pw[Fw] = ww[Pw[Fw]]
      }(Kw, Fw, uw);
      let Ew = 0;
      const Zw = new Uint8Array(Fw.buffer.byteLength);
      for (let tw = 0; tw < ww.lines; tw++)
        for (let Pw = 0; Pw < ww.channels; Pw++) {
          const ww = jw[Pw],
            Uw = ww.nx * ww.size,
            Dw = new Uint8Array(Fw.buffer, ww.end * Lw, Uw * Lw);
          Zw.set(Dw, Ew), Ew += Uw * Lw, ww.end += Uw
        }
      return new DataView(Zw.buffer)
    }
    var jP, pP = Uw(43206);
    ! function(ww) {
      ww[ww.Float = 0] = "Float", ww[ww.HalfFloat = 1] = "HalfFloat"
    }(jP || (jP = {}));
    class oP {}
    async function LP(ww, Pw, Uw, Fw) {
      const Dw = {
        size: 0,
        viewer: Pw,
        array: new Uint8Array(Pw.buffer),
        offset: Uw,
        width: ww.dataWindow.xMax - ww.dataWindow.xMin + 1,
        height: ww.dataWindow.yMax - ww.dataWindow.yMin + 1,
        channels: ww.channels.length,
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
      switch (ww.compression) {
        case sw.NO_COMPRESSION:
          Dw.lines = 1, Dw.uncompress = PP;
          break;
        case sw.RLE_COMPRESSION:
          Dw.lines = 1, Dw.uncompress = UP;
          break;
        case sw.ZIPS_COMPRESSION:
          Dw.lines = 1, Dw.uncompress = FP, await pP.f.LoadScriptAsync(oP.FFLATEUrl);
          break;
        case sw.ZIP_COMPRESSION:
          Dw.lines = 16, Dw.uncompress = FP, await pP.f.LoadScriptAsync(oP.FFLATEUrl);
          break;
        case sw.PIZ_COMPRESSION:
          Dw.lines = 32, Dw.uncompress = uP;
          break;
        case sw.PXR24_COMPRESSION:
          Dw.lines = 16, Dw.uncompress = DP, await pP.f.LoadScriptAsync(oP.FFLATEUrl);
          break;
        default:
          throw new Error(sw[ww.compression] + " is unsupported")
      }
      Dw.scanlineBlockSize = Dw.lines;
      const uw = {};
      for (const pw of ww.channels) switch (pw.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          uw[pw.name] = !0, Dw.type = pw.pixelType
      }
      let jw = !1;
      if (uw.R && uw.G && uw.B && uw.A) Dw.outputChannels = 4, Dw.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (uw.R && uw.G && uw.B) jw = !0, Dw.outputChannels = 4, Dw.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (uw.R && uw.G) Dw.outputChannels = 2, Dw.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (uw.R) Dw.outputChannels = 1, Dw.decodeChannels = {
        R: 0
      };
      else {
        if (!uw.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Dw.outputChannels = 1, Dw.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Dw.type) switch (Fw) {
        case jP.Float:
          Dw.getter = Bw, Dw.inputSize = Lw;
          break;
        case jP.HalfFloat:
          Dw.getter = qw, Dw.inputSize = Lw
      } else {
        if (2 !== Dw.type) throw new Error("Unsupported pixelType " + Dw.type + " for " + ww.compression);
        switch (Fw) {
          case jP.Float:
            Dw.getter = fw, Dw.inputSize = pw;
            break;
          case jP.HalfFloat:
            Dw.getter = zw, Dw.inputSize = pw
        }
      }
      Dw.blockCount = Dw.height / Dw.scanlineBlockSize;
      for (let pw = 0; pw < Dw.blockCount; pw++) mw(Pw, Uw);
      const ow = Dw.width * Dw.height * Dw.outputChannels;
      switch (Fw) {
        case jP.Float:
          Dw.byteArray = new Float32Array(ow), Dw.textureType = 1, jw && Dw.byteArray.fill(1, 0, ow);
          break;
        case jP.HalfFloat:
          Dw.byteArray = new Uint16Array(ow), Dw.textureType = 2, jw && Dw.byteArray.fill(15360, 0, ow);
          break;
        default:
          throw new Error("Unsupported type: " + Fw)
      }
      let Kw = 0;
      for (const pw of ww.channels) void 0 !== Dw.decodeChannels[pw.name] && (Dw.channelLineOffsets[pw.name] = Kw * Dw.width), Kw += 2 * pw.pixelType;
      return Dw.bytesPerLine = Dw.width * Kw, Dw.outLineWidth = Dw.width * Dw.outputChannels, "INCREASING_Y" === ww.lineOrder ? Dw.scanOrder = ww => ww : Dw.scanOrder = ww => Dw.height - 1 - ww, 4 == Dw.outputChannels ? (Dw.format = 5, Dw.linearSpace = !0) : (Dw.format = 6, Dw.linearSpace = !1), Dw
    }

    function KP(ww, Pw, Uw, Fw) {
      const Dw = {
        value: 0
      };
      for (let uw = 0; uw < ww.height / ww.scanlineBlockSize; uw++) {
        const jw = lw(Uw, Fw) - Pw.dataWindow.yMin;
        ww.size = dw(Uw, Fw), ww.lines = jw + ww.scanlineBlockSize > ww.height ? ww.height - jw : ww.scanlineBlockSize;
        const pw = ww.size < ww.lines * ww.bytesPerLine && ww.uncompress ? ww.uncompress(ww) : PP(ww);
        Fw.value += ww.size;
        for (let Uw = 0; Uw < ww.scanlineBlockSize; Uw++) {
          const Fw = uw * ww.scanlineBlockSize,
            jw = Uw + ww.scanOrder(Fw);
          if (jw >= ww.height) continue;
          const ow = Uw * ww.bytesPerLine,
            Lw = (ww.height - 1 - jw) * ww.outLineWidth;
          for (let Uw = 0; Uw < ww.channels; Uw++) {
            const Fw = Pw.channels[Uw].name,
              uw = ww.channelLineOffsets[Fw],
              jw = ww.decodeChannels[Fw];
            if (void 0 !== jw) {
              Dw.value = ow + uw;
              for (let Pw = 0; Pw < ww.width; Pw++) {
                const Uw = Lw + Pw * ww.outputChannels + jw;
                ww.byteArray && (ww.byteArray[Uw] = ww.getter(pw, Dw))
              }
            }
          }
        }
      }
    }
    oP.DefaultOutputType = jP.HalfFloat, oP.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class tP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, Pw, Uw, Fw, Dw) {
        throw ".exr not supported in Cube."
      }
      loadData(ww, Pw, Uw) {
        const Dw = new DataView(ww.buffer),
          uw = {
            value: 0
          },
          jw = xw(Dw, uw);
        LP(jw, Dw, uw, oP.DefaultOutputType).then((ww => {
          KP(ww, jw, Dw, uw);
          const Fw = jw.dataWindow.xMax - jw.dataWindow.xMin + 1,
            pw = jw.dataWindow.yMax - jw.dataWindow.yMin + 1;
          Uw(Fw, pw, Pw.generateMipMaps, !1, (() => {
            const Uw = Pw.jW();
            Pw.format = jw.format, Pw.type = ww.textureType, Pw.invertY = !1, Pw._gammaSpace = !jw.linearSpace, ww.byteArray && Uw._uploadDataToTextureDirectly(Pw, ww.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ww => {
          Fw.b.Error("Failed to load EXR texture: ", ww)
        }))
      }
    }
    async function eP(ww) {
      const Pw = new DataView(ww),
        Uw = {
          value: 0
        },
        Dw = xw(Pw, Uw);
      try {
        const ww = await LP(Dw, Pw, Uw, jP.Float);
        return KP(ww, Dw, Pw, Uw), ww.byteArray ? {
          width: Dw.dataWindow.xMax - Dw.dataWindow.xMin + 1,
          height: Dw.dataWindow.yMax - Dw.dataWindow.yMin + 1,
          data: new Float32Array(ww.byteArray)
        } : (Fw.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (uw) {
        Fw.b.Error("Failed to load EXR data: ", uw)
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
for (const ww in modules) Object.freeze(modules[ww]);