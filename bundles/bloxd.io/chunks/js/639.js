export const id = 639;
export const ids = [639];
export const modules = {
  54727: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ReadExrDataAsync: () => BQ,
      _ExrTextureLoader: () => aQ
    });
    var Ts = fs(40759),
      ws = fs(39085),
      Ds = fs(42472);
    const Ks = 4,
      ls = 4,
      Fs = 1,
      vs = 2,
      Us = 8,
      Hs = 65536,
      as = Hs >> 3,
      Bs = 14,
      Os = 65537,
      As = 1 << Bs,
      Ms = As - 1,
      ys = 59,
      es = 63,
      ns = 2 + es - ys;
    var Ns, cs;

    function Gs(ss, Qs) {
      const fs = new Uint8Array(ss);
      let Ts = 0;
      for (; 0 != fs[Qs.value + Ts];) Ts += 1;
      const ws = (new TextDecoder).decode(fs.slice(Qs.value, Qs.value + Ts));
      return Qs.value = Qs.value + Ts + 1, ws
    }

    function Cs(ss, Qs) {
      const fs = ss.getInt32(Qs.value, !0);
      return Qs.value += Ks, fs
    }

    function ks(ss, Qs) {
      const fs = ss.getUint32(Qs.value, !0);
      return Qs.value += Ks, fs
    }

    function hs(ss, Qs) {
      const fs = ss.getUint8(Qs.value);
      return Qs.value += Fs, fs
    }

    function Zs(ss, Qs) {
      const fs = ss.getUint16(Qs.value, !0);
      return Qs.value += vs, fs
    }

    function Ls(ss, Qs) {
      const fs = ss[Qs.value];
      return Qs.value += Fs, fs
    }

    function ds(ss, Qs) {
      let fs;
      return fs = "getBigInt64" in DataView.prototype ? Number(ss.getBigInt64(Qs.value, !0)) : ss.getUint32(Qs.value + 4, !0) + Number(ss.getUint32(Qs.value, !0) << 32), Qs.value += Us, fs
    }

    function ts(ss, Qs) {
      const fs = ss.getFloat32(Qs.value, !0);
      return Qs.value += ls, fs
    }

    function rs(ss, Qs) {
      return (0, Ds.c)(Zs(ss, Qs))
    }

    function us(ss, Qs) {
      return (0, Ds.e)((0, ws.Clamp)(ts(ss, Qs), -Ds.d, Ds.d))
    }

    function Is(ss, Qs, fs, Ts) {
      switch (fs) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ss, Qs, fs) {
            const Ts = (new TextDecoder).decode(new Uint8Array(ss).slice(Qs.value, Qs.value + fs));
            return Qs.value = Qs.value + fs, Ts
          }(ss.buffer, Qs, Ts);
        case "chlist":
          return function(ss, Qs, fs) {
            const Ts = Qs.value,
              ws = [];
            for (; Qs.value < Ts + fs - 1;) {
              const fs = Gs(ss.buffer, Qs),
                Ts = Cs(ss, Qs),
                Ds = hs(ss, Qs);
              Qs.value += 3;
              const Ks = Cs(ss, Qs),
                ls = Cs(ss, Qs);
              ws.push({
                name: fs,
                pixelType: Ts,
                pLinear: Ds,
                xSampling: Ks,
                ySampling: ls
              })
            }
            return Qs.value += 1, ws
          }(ss, Qs, Ts);
        case "chromaticities":
          return function(ss, Qs) {
            return {
              redX: ts(ss, Qs),
              redY: ts(ss, Qs),
              greenX: ts(ss, Qs),
              greenY: ts(ss, Qs),
              blueX: ts(ss, Qs),
              blueY: ts(ss, Qs),
              whiteX: ts(ss, Qs),
              whiteY: ts(ss, Qs)
            }
          }(ss, Qs);
        case "compression":
          return function(ss, Qs) {
            return hs(ss, Qs)
          }(ss, Qs);
        case "box2i":
          return function(ss, Qs) {
            return {
              xMin: Cs(ss, Qs),
              yMin: Cs(ss, Qs),
              xMax: Cs(ss, Qs),
              yMax: Cs(ss, Qs)
            }
          }(ss, Qs);
        case "lineOrder":
          return function(ss, Qs) {
            const fs = hs(ss, Qs);
            return cs[fs]
          }(ss, Qs);
        case "float":
          return ts(ss, Qs);
        case "v2f":
          return function(ss, Qs) {
            return [ts(ss, Qs), ts(ss, Qs)]
          }(ss, Qs);
        case "v3f":
          return function(ss, Qs) {
            return [ts(ss, Qs), ts(ss, Qs), ts(ss, Qs)]
          }(ss, Qs);
        case "int":
          return Cs(ss, Qs);
        case "rational":
          return function(ss, Qs) {
            return [Cs(ss, Qs), ks(ss, Qs)]
          }(ss, Qs);
        case "timecode":
          return function(ss, Qs) {
            return [ks(ss, Qs), ks(ss, Qs)]
          }(ss, Qs);
        case "preview":
          return Qs.value += Ts, "skipped";
        default:
          return void(Qs.value += Ts)
      }
    }

    function ps(ss) {
      for (let Qs = 1; Qs < ss.length; Qs++) {
        const fs = ss[Qs - 1] + ss[Qs] - 128;
        ss[Qs] = fs
      }
    }

    function xs(ss, Qs) {
      let fs = 0,
        Ts = Math.floor((ss.length + 1) / 2),
        ws = 0;
      const Ds = ss.length - 1;
      for (; !(ws > Ds) && (Qs[ws++] = ss[fs++], !(ws > Ds));) Qs[ws++] = ss[Ts++]
    }! function(ss) {
      ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Ns || (Ns = {})),
    function(ss) {
      ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
    }(cs || (cs = {}));
    const qs = 20000630;

    function ms(ss, Qs) {
      if (ss.getUint32(0, !0) != qs) throw new Error("Incorrect OpenEXR format");
      const fs = ss.getUint8(4),
        ws = ss.getUint8(5),
        Ds = {
          singleTile: !!(2 & ws),
          longName: !!(4 & ws),
          deepFormat: !!(8 & ws),
          multiPart: !!(16 & ws)
        };
      Qs.value = 8;
      const Ks = {};
      let ls = !0;
      for (; ls;) {
        const fs = Gs(ss.buffer, Qs);
        if (fs) {
          const ws = Gs(ss.buffer, Qs),
            Ds = Is(ss, Qs, ws, ks(ss, Qs));
          void 0 === Ds ? Ts.e.Warn(`Unknown header attribute type ${ws}'.`) : Ks[fs] = Ds
        } else ls = !1
      }
      if (0 != (-5 & ws)) throw new Error("Unsupported file format");
      return {
        version: fs,
        spec: Ds,
        ...Ks
      }
    }
    const is = 32768,
      Vs = 65535;

    function Es(ss, Qs, fs, Ts, ws) {
      for (; fs < ss;) Qs = Qs << 8 | Ls(Ts, ws), fs += 8;
      return {
        l: Qs >> (fs -= ss) & (1 << ss) - 1,
        c: Qs,
        lc: fs
      }
    }

    function zs(ss, Qs, fs, Ts) {
      return {
        c: ss = ss << 8 | Ls(fs, Ts),
        lc: Qs += 8
      }
    }

    function Ys(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
      if (ss == Qs) {
        if (Ts < 8) {
          const ss = zs(fs, Ts, ws, Ds);
          fs = ss.c, Ts = ss.lc
        }
        let ss = fs >> (Ts -= 8);
        if (ss = new Uint8Array([ss])[0], ls.value + ss > Fs) return null;
        const Qs = Ks[ls.value - 1];
        for (; ss-- > 0;) Ks[ls.value++] = Qs
      } else {
        if (!(ls.value < Fs)) return null;
        Ks[ls.value++] = ss
      }
      return {
        c: fs,
        lc: Ts
      }
    }
    const gs = new Array(59);

    function bs(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = Qs;
      let ls = 0,
        Fs = 0;
      for (; Ts <= ws; Ts++) {
        if (Ks.value - Qs.value > fs) return;
        let vs = Es(6, ls, Fs, ss, Ks);
        const Us = vs.l;
        if (ls = vs.c, Fs = vs.lc, Ds[Ts] = Us, Us == es) {
          if (Ks.value - Qs.value > fs) throw new Error("Error in HufUnpackEncTable");
          vs = Es(8, ls, Fs, ss, Ks);
          let Us = vs.l + ns;
          if (ls = vs.c, Fs = vs.lc, Ts + Us > ws + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Us--;) Ds[Ts++] = 0;
          Ts--
        } else if (Us >= ys) {
          let ss = Us - ys + 2;
          if (Ts + ss > ws + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ss--;) Ds[Ts++] = 0;
          Ts--
        }
      }! function(ss) {
        for (let fs = 0; fs <= 58; ++fs) gs[fs] = 0;
        for (let fs = 0; fs < Os; ++fs) gs[ss[fs]] += 1;
        let Qs = 0;
        for (let fs = 58; fs > 0; --fs) {
          const ss = Qs + gs[fs] >> 1;
          gs[fs] = Qs, Qs = ss
        }
        for (let fs = 0; fs < Os; ++fs) {
          const Qs = ss[fs];
          Qs > 0 && (ss[fs] = Qs | gs[Qs]++ << 6)
        }
      }(Ds)
    }

    function Ws(ss) {
      return 63 & ss
    }

    function Xs(ss) {
      return ss >> 6
    }

    function Rs(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = fs.value,
        ls = ks(Qs, fs),
        Fs = ks(Qs, fs);
      fs.value += 4;
      const vs = ks(Qs, fs);
      if (fs.value += 4, ls < 0 || ls >= Os || Fs < 0 || Fs >= Os) throw new Error("Wrong HUF_ENCSIZE");
      const Us = new Array(Os),
        Hs = new Array(As);
      ! function(ss) {
        for (let Qs = 0; Qs < As; Qs++) ss[Qs] = {}, ss[Qs].len = 0, ss[Qs].lit = 0, ss[Qs].p = null
      }(Hs);
      if (bs(ss, fs, Ts - (fs.value - Ks), ls, Fs, Us), vs > 8 * (Ts - (fs.value - Ks))) throw new Error("Wrong hufUncompress");
      ! function(ss, Qs, fs, Ts) {
        for (; Qs <= fs; Qs++) {
          const fs = Xs(ss[Qs]),
            ws = Ws(ss[Qs]);
          if (fs >> ws) throw new Error("Invalid table entry");
          if (ws > Bs) {
            const ss = Ts[fs >> ws - Bs];
            if (ss.len) throw new Error("Invalid table entry");
            if (ss.lit++, ss.p) {
              const Qs = ss.p;
              ss.p = new Array(ss.lit);
              for (let fs = 0; fs < ss.lit - 1; ++fs) ss.p[fs] = Qs[fs]
            } else ss.p = new Array(1);
            ss.p[ss.lit - 1] = Qs
          } else if (ws) {
            let ss = 0;
            for (let Ds = 1 << Bs - ws; Ds > 0; Ds--) {
              const Ds = Ts[(fs << Bs - ws) + ss];
              if (Ds.len || Ds.p) throw new Error("Invalid table entry");
              Ds.len = ws, Ds.lit = Qs, ss++
            }
          }
        }
      }(Us, ls, Fs, Hs),
      function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        let vs = 0,
          Us = 0;
        const Hs = Ks,
          as = Math.trunc(Ts.value + (ws + 7) / 8);
        for (; Ts.value < as;) {
          let ws = zs(vs, Us, fs, Ts);
          for (vs = ws.c, Us = ws.lc; Us >= Bs;) {
            const Ks = Qs[vs >> Us - Bs & Ms];
            if (Ks.len) {
              Us -= Ks.len;
              const ss = Ys(Ks.lit, Ds, vs, Us, fs, Ts, ls, Fs, Hs);
              ss && (vs = ss.c, Us = ss.lc)
            } else {
              if (!Ks.p) throw new Error("hufDecode issues");
              let Qs;
              for (Qs = 0; Qs < Ks.lit; Qs++) {
                const Bs = Ws(ss[Ks.p[Qs]]);
                for (; Us < Bs && Ts.value < as;) ws = zs(vs, Us, fs, Ts), vs = ws.c, Us = ws.lc;
                if (Us >= Bs && Xs(ss[Ks.p[Qs]]) == (vs >> Us - Bs & (1 << Bs) - 1)) {
                  Us -= Bs;
                  const ss = Ys(Ks.p[Qs], Ds, vs, Us, fs, Ts, ls, Fs, Hs);
                  ss && (vs = ss.c, Us = ss.lc);
                  break
                }
              }
              if (Qs == Ks.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Os = 8 - ws & 7;
        for (vs >>= Os, Us -= Os; Us > 0;) {
          const ss = Qs[vs << Bs - Us & Ms];
          if (!ss.len) throw new Error("HufDecode issues");
          {
            Us -= ss.len;
            const Qs = Ys(ss.lit, Ds, vs, Us, fs, Ts, ls, Fs, Hs);
            Qs && (vs = Qs.c, Us = Qs.lc)
          }
        }
      }(Us, Hs, ss, fs, vs, Fs, Ds, ws, {
        value: 0
      })
    }

    function Ps(ss) {
      return 65535 & ss
    }

    function os(ss) {
      const Qs = Ps(ss);
      return Qs > 32767 ? Qs - 65536 : Qs
    }

    function Ss(ss, Qs) {
      const fs = os(ss),
        Ts = os(Qs),
        ws = fs + (1 & Ts) + (Ts >> 1);
      return {
        a: ws,
        b: ws - Ts
      }
    }

    function sQ(ss, Qs) {
      const fs = Ps(ss),
        Ts = Ps(Qs),
        ws = fs - (Ts >> 1) & Vs;
      return {
        a: Ts + ws - is & Vs,
        b: ws
      }
    }

    function QQ(ss, Qs, fs, Ts, ws, Ds, Ks) {
      const ls = Ks < 16384,
        Fs = fs > ws ? ws : fs;
      let vs, Us, Hs = 1;
      for (; Hs <= Fs;) Hs <<= 1;
      for (Hs >>= 1, vs = Hs, Hs >>= 1; Hs >= 1;) {
        Us = 0;
        const Ks = Us + Ds * (ws - vs),
          Fs = Ds * Hs,
          as = Ds * vs,
          Bs = Ts * Hs,
          Os = Ts * vs;
        let As, Ms, ys, es;
        for (; Us <= Ks; Us += as) {
          let ws = Us;
          const Ds = Us + Ts * (fs - vs);
          for (; ws <= Ds; ws += Os) {
            const fs = ws + Bs,
              Ts = ws + Fs,
              Ds = Ts + Bs;
            if (ls) {
              let Ks = Ss(ss[ws + Qs], ss[Ts + Qs]);
              As = Ks.a, ys = Ks.b, Ks = Ss(ss[fs + Qs], ss[Ds + Qs]), Ms = Ks.a, es = Ks.b, Ks = Ss(As, Ms), ss[ws + Qs] = Ks.a, ss[fs + Qs] = Ks.b, Ks = Ss(ys, es), ss[Ts + Qs] = Ks.a, ss[Ds + Qs] = Ks.b
            } else {
              let Ks = sQ(ss[ws + Qs], ss[Ts + Qs]);
              As = Ks.a, ys = Ks.b, Ks = sQ(ss[fs + Qs], ss[Ds + Qs]), Ms = Ks.a, es = Ks.b, Ks = sQ(As, Ms), ss[ws + Qs] = Ks.a, ss[fs + Qs] = Ks.b, Ks = sQ(ys, es), ss[Ts + Qs] = Ks.a, ss[Ds + Qs] = Ks.b
            }
          }
          if (fs & Hs) {
            const fs = ws + Fs;
            let Ts;
            Ts = ls ? Ss(ss[ws + Qs], ss[fs + Qs]) : sQ(ss[ws + Qs], ss[fs + Qs]), As = Ts.a, ss[fs + Qs] = Ts.b, ss[ws + Qs] = As
          }
        }
        if (ws & Hs) {
          let ws = Us;
          const Ds = Us + Ts * (fs - vs);
          for (; ws <= Ds; ws += Os) {
            const fs = ws + Bs;
            let Ts;
            Ts = ls ? Ss(ss[ws + Qs], ss[fs + Qs]) : sQ(ss[ws + Qs], ss[fs + Qs]), As = Ts.a, ss[fs + Qs] = Ts.b, ss[ws + Qs] = As
          }
        }
        vs = Hs, Hs >>= 1
      }
      return Us
    }

    function fQ(ss) {
      return new DataView(ss.array.buffer, ss.offset.value, ss.size)
    }

    function TQ(ss) {
      const Qs = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
        fs = new Uint8Array(function(ss) {
          let Qs = ss.byteLength;
          const fs = [];
          let Ts = 0;
          const ws = new DataView(ss);
          for (; Qs > 0;) {
            const ss = ws.getInt8(Ts++);
            if (ss < 0) {
              const Ds = -ss;
              Qs -= Ds + 1;
              for (let ss = 0; ss < Ds; ss++) fs.push(ws.getUint8(Ts++))
            } else {
              const Ds = ss;
              Qs -= 2;
              const Ks = ws.getUint8(Ts++);
              for (let ss = 0; ss < Ds + 1; ss++) fs.push(Ks)
            }
          }
          return fs
        }(Qs)),
        Ts = new Uint8Array(fs.length);
      return ps(fs), xs(fs, Ts), new DataView(Ts.buffer)
    }

    function wQ(ss) {
      const Qs = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        fs = fflate.unzlibSync(Qs),
        Ts = new Uint8Array(fs.length);
      return ps(fs), xs(fs, Ts), new DataView(Ts.buffer)
    }

    function DQ(ss) {
      const Qs = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        fs = fflate.unzlibSync(Qs),
        Ts = ss.lines * ss.channels * ss.width,
        ws = 1 == ss.type ? new Uint16Array(Ts) : new Uint32Array(Ts);
      let Ds = 0,
        Ks = 0;
      const ls = new Array(4);
      for (let Fs = 0; Fs < ss.lines; Fs++)
        for (let Qs = 0; Qs < ss.channels; Qs++) {
          let Qs = 0;
          switch (ss.type) {
            case 1:
              ls[0] = Ds, ls[1] = ls[0] + ss.width, Ds = ls[1] + ss.width;
              for (let Ts = 0; Ts < ss.width; ++Ts) {
                Qs += fs[ls[0]++] << 8 | fs[ls[1]++], ws[Ks] = Qs, Ks++
              }
              break;
            case 2:
              ls[0] = Ds, ls[1] = ls[0] + ss.width, ls[2] = ls[1] + ss.width, Ds = ls[2] + ss.width;
              for (let Ts = 0; Ts < ss.width; ++Ts) {
                Qs += fs[ls[0]++] << 24 | fs[ls[1]++] << 16 | fs[ls[2]++] << 8, ws[Ks] = Qs, Ks++
              }
          }
        }
      return new DataView(ws.buffer)
    }

    function KQ(ss) {
      const Qs = ss.viewer,
        fs = {
          value: ss.offset.value
        },
        Ts = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
        ws = new Uint8Array(as);
      let Ds = 0;
      const Ks = new Array(ss.channels);
      for (let vs = 0; vs < ss.channels; vs++) Ks[vs] = {}, Ks[vs].start = Ds, Ks[vs].end = Ks[vs].start, Ks[vs].nx = ss.width, Ks[vs].ny = ss.lines, Ks[vs].size = ss.type, Ds += Ks[vs].nx * Ks[vs].ny * Ks[vs].size;
      const ls = Zs(Qs, fs),
        Fs = Zs(Qs, fs);
      if (Fs >= as) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (ls <= Fs)
        for (let vs = 0; vs < Fs - ls + 1; vs++) ws[vs + ls] = hs(Qs, fs);
      const Us = new Uint16Array(Hs),
        Bs = function(ss, Qs) {
          let fs = 0;
          for (let ws = 0; ws < Hs; ++ws)(0 == ws || ss[ws >> 3] & 1 << (7 & ws)) && (Qs[fs++] = ws);
          const Ts = fs - 1;
          for (; fs < Hs;) Qs[fs++] = 0;
          return Ts
        }(ws, Us),
        Os = ks(Qs, fs);
      Rs(ss.array, Qs, fs, Os, Ts, Ds);
      for (let vs = 0; vs < ss.channels; ++vs) {
        const ss = Ks[vs];
        for (let Qs = 0; Qs < Ks[vs].size; ++Qs) QQ(Ts, ss.start + Qs, ss.nx, ss.size, ss.ny, ss.nx * ss.size, Bs)
      }! function(ss, Qs, fs) {
        for (let Ts = 0; Ts < fs; ++Ts) Qs[Ts] = ss[Qs[Ts]]
      }(Us, Ts, Ds);
      let As = 0;
      const Ms = new Uint8Array(Ts.buffer.byteLength);
      for (let Hs = 0; Hs < ss.lines; Hs++)
        for (let Qs = 0; Qs < ss.channels; Qs++) {
          const ss = Ks[Qs],
            fs = ss.nx * ss.size,
            ws = new Uint8Array(Ts.buffer, ss.end * vs, fs * vs);
          Ms.set(ws, As), As += fs * vs, ss.end += fs
        }
      return new DataView(Ms.buffer)
    }
    var lQ, FQ = fs(42490);
    ! function(ss) {
      ss[ss.Float = 0] = "Float", ss[ss.HalfFloat = 1] = "HalfFloat"
    }(lQ || (lQ = {}));
    class vQ {}
    async function UQ(ss, Qs, fs, Ts) {
      const ws = {
        size: 0,
        viewer: Qs,
        array: new Uint8Array(Qs.buffer),
        offset: fs,
        width: ss.dataWindow.xMax - ss.dataWindow.xMin + 1,
        height: ss.dataWindow.yMax - ss.dataWindow.yMin + 1,
        channels: ss.channels.length,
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
      switch (ss.compression) {
        case Ns.NO_COMPRESSION:
          ws.lines = 1, ws.uncompress = fQ;
          break;
        case Ns.RLE_COMPRESSION:
          ws.lines = 1, ws.uncompress = TQ;
          break;
        case Ns.ZIPS_COMPRESSION:
          ws.lines = 1, ws.uncompress = wQ, await FQ.k.LoadScriptAsync(vQ.FFLATEUrl);
          break;
        case Ns.ZIP_COMPRESSION:
          ws.lines = 16, ws.uncompress = wQ, await FQ.k.LoadScriptAsync(vQ.FFLATEUrl);
          break;
        case Ns.PIZ_COMPRESSION:
          ws.lines = 32, ws.uncompress = KQ;
          break;
        case Ns.PXR24_COMPRESSION:
          ws.lines = 16, ws.uncompress = DQ, await FQ.k.LoadScriptAsync(vQ.FFLATEUrl);
          break;
        default:
          throw new Error(Ns[ss.compression] + " is unsupported")
      }
      ws.scanlineBlockSize = ws.lines;
      const Ds = {};
      for (const ls of ss.channels) switch (ls.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Ds[ls.name] = !0, ws.type = ls.pixelType
      }
      let Ks = !1;
      if (Ds.R && Ds.G && Ds.B && Ds.A) ws.outputChannels = 4, ws.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ds.R && Ds.G && Ds.B) Ks = !0, ws.outputChannels = 4, ws.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ds.R && Ds.G) ws.outputChannels = 2, ws.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Ds.R) ws.outputChannels = 1, ws.decodeChannels = {
        R: 0
      };
      else {
        if (!Ds.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        ws.outputChannels = 1, ws.decodeChannels = {
          Y: 0
        }
      }
      if (1 === ws.type) switch (Ts) {
        case lQ.Float:
          ws.getter = rs, ws.inputSize = vs;
          break;
        case lQ.HalfFloat:
          ws.getter = Zs, ws.inputSize = vs
      } else {
        if (2 !== ws.type) throw new Error("Unsupported pixelType " + ws.type + " for " + ss.compression);
        switch (Ts) {
          case lQ.Float:
            ws.getter = ts, ws.inputSize = ls;
            break;
          case lQ.HalfFloat:
            ws.getter = us, ws.inputSize = ls
        }
      }
      ws.blockCount = ws.height / ws.scanlineBlockSize;
      for (let ls = 0; ls < ws.blockCount; ls++) ds(Qs, fs);
      const Fs = ws.width * ws.height * ws.outputChannels;
      switch (Ts) {
        case lQ.Float:
          ws.byteArray = new Float32Array(Fs), ws.textureType = 1, Ks && ws.byteArray.fill(1, 0, Fs);
          break;
        case lQ.HalfFloat:
          ws.byteArray = new Uint16Array(Fs), ws.textureType = 2, Ks && ws.byteArray.fill(15360, 0, Fs);
          break;
        default:
          throw new Error("Unsupported type: " + Ts)
      }
      let Us = 0;
      for (const ls of ss.channels) void 0 !== ws.decodeChannels[ls.name] && (ws.channelLineOffsets[ls.name] = Us * ws.width), Us += 2 * ls.pixelType;
      return ws.bytesPerLine = ws.width * Us, ws.outLineWidth = ws.width * ws.outputChannels, "INCREASING_Y" === ss.lineOrder ? ws.scanOrder = ss => ss : ws.scanOrder = ss => ws.height - 1 - ss, 4 == ws.outputChannels ? (ws.format = 5, ws.linearSpace = !0) : (ws.format = 6, ws.linearSpace = !1), ws
    }

    function HQ(ss, Qs, fs, Ts) {
      const ws = {
        value: 0
      };
      for (let Ds = 0; Ds < ss.height / ss.scanlineBlockSize; Ds++) {
        const Ks = Cs(fs, Ts) - Qs.dataWindow.yMin;
        ss.size = ks(fs, Ts), ss.lines = Ks + ss.scanlineBlockSize > ss.height ? ss.height - Ks : ss.scanlineBlockSize;
        const ls = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : fQ(ss);
        Ts.value += ss.size;
        for (let fs = 0; fs < ss.scanlineBlockSize; fs++) {
          const Ts = Ds * ss.scanlineBlockSize,
            Ks = fs + ss.scanOrder(Ts);
          if (Ks >= ss.height) continue;
          const Fs = fs * ss.bytesPerLine,
            vs = (ss.height - 1 - Ks) * ss.outLineWidth;
          for (let fs = 0; fs < ss.channels; fs++) {
            const Ts = Qs.channels[fs].name,
              Ds = ss.channelLineOffsets[Ts],
              Ks = ss.decodeChannels[Ts];
            if (void 0 !== Ks) {
              ws.value = Fs + Ds;
              for (let Qs = 0; Qs < ss.width; Qs++) {
                const fs = vs + Qs * ss.outputChannels + Ks;
                ss.byteArray && (ss.byteArray[fs] = ss.getter(ls, ws))
              }
            }
          }
        }
      }
    }
    vQ.DefaultOutputType = lQ.HalfFloat, vQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class aQ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Qs, fs, Ts, ws) {
        throw ".exr not supported in Cube."
      }
      loadData(ss, Qs, fs) {
        const ws = new DataView(ss.buffer),
          Ds = {
            value: 0
          },
          Ks = ms(ws, Ds);
        UQ(Ks, ws, Ds, vQ.DefaultOutputType).then((ss => {
          HQ(ss, Ks, ws, Ds);
          const Ts = Ks.dataWindow.xMax - Ks.dataWindow.xMin + 1,
            ls = Ks.dataWindow.yMax - Ks.dataWindow.yMin + 1;
          fs(Ts, ls, Qs.generateMipMaps, !1, (() => {
            const fs = Qs.tO();
            Qs.format = Ks.format, Qs.type = ss.textureType, Qs.invertY = !1, Qs._gammaSpace = !Ks.linearSpace, ss.byteArray && fs._uploadDataToTextureDirectly(Qs, ss.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ss => {
          Ts.e.Error("Failed to load EXR texture: ", ss)
        }))
      }
    }
    async function BQ(ss) {
      const Qs = new DataView(ss),
        fs = {
          value: 0
        },
        ws = ms(Qs, fs);
      try {
        const ss = await UQ(ws, Qs, fs, lQ.Float);
        return HQ(ss, ws, Qs, fs), ss.byteArray ? {
          width: ws.dataWindow.xMax - ws.dataWindow.xMin + 1,
          height: ws.dataWindow.yMax - ws.dataWindow.yMin + 1,
          data: new Float32Array(ss.byteArray)
        } : (Ts.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Ds) {
        Ts.e.Error("Failed to load EXR data: ", Ds)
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
for (const ss in modules) Object.freeze(modules[ss]);