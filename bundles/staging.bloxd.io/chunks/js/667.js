export const id = 667;
export const ids = [667];
export const modules = {
  56754: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ReadExrDataAsync: () => qC,
      _ExrTextureLoader: () => DC
    });
    var ks = ts(41872),
      os = ts(40206),
      Es = ts(43664);
    const Ps = 4,
      Os = 4,
      zs = 1,
      hs = 2,
      ps = 8,
      xs = 65536,
      Ds = xs >> 3,
      qs = 14,
      fs = 65537,
      Hs = 1 << qs,
      Ts = Hs - 1,
      Ms = 59,
      ws = 63,
      Xs = 2 + ws - Ms;
    var As, Ss;

    function us(ss, Cs) {
      const ts = new Uint8Array(ss);
      let ks = 0;
      for (; 0 != ts[Cs.value + ks];) ks += 1;
      const os = (new TextDecoder).decode(ts.slice(Cs.value, Cs.value + ks));
      return Cs.value = Cs.value + ks + 1, os
    }

    function ns(ss, Cs) {
      const ts = ss.getInt32(Cs.value, !0);
      return Cs.value += Ps, ts
    }

    function vs(ss, Cs) {
      const ts = ss.getUint32(Cs.value, !0);
      return Cs.value += Ps, ts
    }

    function ls(ss, Cs) {
      const ts = ss.getUint8(Cs.value);
      return Cs.value += zs, ts
    }

    function Vs(ss, Cs) {
      const ts = ss.getUint16(Cs.value, !0);
      return Cs.value += hs, ts
    }

    function Gs(ss, Cs) {
      const ts = ss[Cs.value];
      return Cs.value += zs, ts
    }

    function as(ss, Cs) {
      let ts;
      return ts = "getBigInt64" in DataView.prototype ? Number(ss.getBigInt64(Cs.value, !0)) : ss.getUint32(Cs.value + 4, !0) + Number(ss.getUint32(Cs.value, !0) << 32), Cs.value += ps, ts
    }

    function Fs(ss, Cs) {
      const ts = ss.getFloat32(Cs.value, !0);
      return Cs.value += Os, ts
    }

    function Bs(ss, Cs) {
      return (0, Es.d)(Vs(ss, Cs))
    }

    function bs(ss, Cs) {
      return (0, Es.j)((0, os.Clamp)(Fs(ss, Cs), -Es.h, Es.h))
    }

    function cs(ss, Cs, ts, ks) {
      switch (ts) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ss, Cs, ts) {
            const ks = (new TextDecoder).decode(new Uint8Array(ss).slice(Cs.value, Cs.value + ts));
            return Cs.value = Cs.value + ts, ks
          }(ss.buffer, Cs, ks);
        case "chlist":
          return function(ss, Cs, ts) {
            const ks = Cs.value,
              os = [];
            for (; Cs.value < ks + ts - 1;) {
              const ts = us(ss.buffer, Cs),
                ks = ns(ss, Cs),
                Es = ls(ss, Cs);
              Cs.value += 3;
              const Ps = ns(ss, Cs),
                Os = ns(ss, Cs);
              os.push({
                name: ts,
                pixelType: ks,
                pLinear: Es,
                xSampling: Ps,
                ySampling: Os
              })
            }
            return Cs.value += 1, os
          }(ss, Cs, ks);
        case "chromaticities":
          return function(ss, Cs) {
            return {
              redX: Fs(ss, Cs),
              redY: Fs(ss, Cs),
              greenX: Fs(ss, Cs),
              greenY: Fs(ss, Cs),
              blueX: Fs(ss, Cs),
              blueY: Fs(ss, Cs),
              whiteX: Fs(ss, Cs),
              whiteY: Fs(ss, Cs)
            }
          }(ss, Cs);
        case "compression":
          return function(ss, Cs) {
            return ls(ss, Cs)
          }(ss, Cs);
        case "box2i":
          return function(ss, Cs) {
            return {
              xMin: ns(ss, Cs),
              yMin: ns(ss, Cs),
              xMax: ns(ss, Cs),
              yMax: ns(ss, Cs)
            }
          }(ss, Cs);
        case "lineOrder":
          return function(ss, Cs) {
            const ts = ls(ss, Cs);
            return Ss[ts]
          }(ss, Cs);
        case "float":
          return Fs(ss, Cs);
        case "v2f":
          return function(ss, Cs) {
            return [Fs(ss, Cs), Fs(ss, Cs)]
          }(ss, Cs);
        case "v3f":
          return function(ss, Cs) {
            return [Fs(ss, Cs), Fs(ss, Cs), Fs(ss, Cs)]
          }(ss, Cs);
        case "int":
          return ns(ss, Cs);
        case "rational":
          return function(ss, Cs) {
            return [ns(ss, Cs), vs(ss, Cs)]
          }(ss, Cs);
        case "timecode":
          return function(ss, Cs) {
            return [vs(ss, Cs), vs(ss, Cs)]
          }(ss, Cs);
        case "preview":
          return Cs.value += ks, "skipped";
        default:
          return void(Cs.value += ks)
      }
    }

    function Ks(ss) {
      for (let Cs = 1; Cs < ss.length; Cs++) {
        const ts = ss[Cs - 1] + ss[Cs] - 128;
        ss[Cs] = ts
      }
    }

    function Rs(ss, Cs) {
      let ts = 0,
        ks = Math.floor((ss.length + 1) / 2),
        os = 0;
      const Es = ss.length - 1;
      for (; !(os > Es) && (Cs[os++] = ss[ts++], !(os > Es));) Cs[os++] = ss[ks++]
    }! function(ss) {
      ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(As || (As = {})),
    function(ss) {
      ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
    }(Ss || (Ss = {}));
    const Ls = 20000630;

    function gs(ss, Cs) {
      if (ss.getUint32(0, !0) != Ls) throw new Error("Incorrect OpenEXR format");
      const ts = ss.getUint8(4),
        os = ss.getUint8(5),
        Es = {
          singleTile: !!(2 & os),
          longName: !!(4 & os),
          deepFormat: !!(8 & os),
          multiPart: !!(16 & os)
        };
      Cs.value = 8;
      const Ps = {};
      let Os = !0;
      for (; Os;) {
        const ts = us(ss.buffer, Cs);
        if (ts) {
          const os = us(ss.buffer, Cs),
            Es = cs(ss, Cs, os, vs(ss, Cs));
          void 0 === Es ? ks.e.Warn(`Unknown header attribute type ${os}'.`) : Ps[ts] = Es
        } else Os = !1
      }
      if (0 != (-5 & os)) throw new Error("Unsupported file format");
      return {
        version: ts,
        spec: Es,
        ...Ps
      }
    }
    const Us = 32768,
      ys = 65535;

    function Ws(ss, Cs, ts, ks, os) {
      for (; ts < ss;) Cs = Cs << 8 | Gs(ks, os), ts += 8;
      return {
        l: Cs >> (ts -= ss) & (1 << ss) - 1,
        c: Cs,
        lc: ts
      }
    }

    function is(ss, Cs, ts, ks) {
      return {
        c: ss = ss << 8 | Gs(ts, ks),
        lc: Cs += 8
      }
    }

    function rs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      if (ss == Cs) {
        if (ks < 8) {
          const ss = is(ts, ks, os, Es);
          ts = ss.c, ks = ss.lc
        }
        let ss = ts >> (ks -= 8);
        if (ss = new Uint8Array([ss])[0], Os.value + ss > zs) return null;
        const Cs = Ps[Os.value - 1];
        for (; ss-- > 0;) Ps[Os.value++] = Cs
      } else {
        if (!(Os.value < zs)) return null;
        Ps[Os.value++] = ss
      }
      return {
        c: ts,
        lc: ks
      }
    }
    const Zs = new Array(59);

    function Qs(ss, Cs, ts, ks, os, Es) {
      const Ps = Cs;
      let Os = 0,
        zs = 0;
      for (; ks <= os; ks++) {
        if (Ps.value - Cs.value > ts) return;
        let hs = Ws(6, Os, zs, ss, Ps);
        const ps = hs.l;
        if (Os = hs.c, zs = hs.lc, Es[ks] = ps, ps == ws) {
          if (Ps.value - Cs.value > ts) throw new Error("Error in HufUnpackEncTable");
          hs = Ws(8, Os, zs, ss, Ps);
          let ps = hs.l + Xs;
          if (Os = hs.c, zs = hs.lc, ks + ps > os + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ps--;) Es[ks++] = 0;
          ks--
        } else if (ps >= Ms) {
          let ss = ps - Ms + 2;
          if (ks + ss > os + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ss--;) Es[ks++] = 0;
          ks--
        }
      }! function(ss) {
        for (let ts = 0; ts <= 58; ++ts) Zs[ts] = 0;
        for (let ts = 0; ts < fs; ++ts) Zs[ss[ts]] += 1;
        let Cs = 0;
        for (let ts = 58; ts > 0; --ts) {
          const ss = Cs + Zs[ts] >> 1;
          Zs[ts] = Cs, Cs = ss
        }
        for (let ts = 0; ts < fs; ++ts) {
          const Cs = ss[ts];
          Cs > 0 && (ss[ts] = Cs | Zs[Cs]++ << 6)
        }
      }(Es)
    }

    function Is(ss) {
      return 63 & ss
    }

    function Ys(ss) {
      return ss >> 6
    }

    function ds(ss, Cs, ts, ks, os, Es) {
      const Ps = ts.value,
        Os = vs(Cs, ts),
        zs = vs(Cs, ts);
      ts.value += 4;
      const hs = vs(Cs, ts);
      if (ts.value += 4, Os < 0 || Os >= fs || zs < 0 || zs >= fs) throw new Error("Wrong HUF_ENCSIZE");
      const ps = new Array(fs),
        xs = new Array(Hs);
      ! function(ss) {
        for (let Cs = 0; Cs < Hs; Cs++) ss[Cs] = {}, ss[Cs].len = 0, ss[Cs].lit = 0, ss[Cs].p = null
      }(xs);
      if (Qs(ss, ts, ks - (ts.value - Ps), Os, zs, ps), hs > 8 * (ks - (ts.value - Ps))) throw new Error("Wrong hufUncompress");
      ! function(ss, Cs, ts, ks) {
        for (; Cs <= ts; Cs++) {
          const ts = Ys(ss[Cs]),
            os = Is(ss[Cs]);
          if (ts >> os) throw new Error("Invalid table entry");
          if (os > qs) {
            const ss = ks[ts >> os - qs];
            if (ss.len) throw new Error("Invalid table entry");
            if (ss.lit++, ss.p) {
              const Cs = ss.p;
              ss.p = new Array(ss.lit);
              for (let ts = 0; ts < ss.lit - 1; ++ts) ss.p[ts] = Cs[ts]
            } else ss.p = new Array(1);
            ss.p[ss.lit - 1] = Cs
          } else if (os) {
            let ss = 0;
            for (let Es = 1 << qs - os; Es > 0; Es--) {
              const Es = ks[(ts << qs - os) + ss];
              if (Es.len || Es.p) throw new Error("Invalid table entry");
              Es.len = os, Es.lit = Cs, ss++
            }
          }
        }
      }(ps, Os, zs, xs),
      function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        let hs = 0,
          ps = 0;
        const xs = Ps,
          Ds = Math.trunc(ks.value + (os + 7) / 8);
        for (; ks.value < Ds;) {
          let os = is(hs, ps, ts, ks);
          for (hs = os.c, ps = os.lc; ps >= qs;) {
            const Ps = Cs[hs >> ps - qs & Ts];
            if (Ps.len) {
              ps -= Ps.len;
              const ss = rs(Ps.lit, Es, hs, ps, ts, ks, Os, zs, xs);
              ss && (hs = ss.c, ps = ss.lc)
            } else {
              if (!Ps.p) throw new Error("hufDecode issues");
              let Cs;
              for (Cs = 0; Cs < Ps.lit; Cs++) {
                const qs = Is(ss[Ps.p[Cs]]);
                for (; ps < qs && ks.value < Ds;) os = is(hs, ps, ts, ks), hs = os.c, ps = os.lc;
                if (ps >= qs && Ys(ss[Ps.p[Cs]]) == (hs >> ps - qs & (1 << qs) - 1)) {
                  ps -= qs;
                  const ss = rs(Ps.p[Cs], Es, hs, ps, ts, ks, Os, zs, xs);
                  ss && (hs = ss.c, ps = ss.lc);
                  break
                }
              }
              if (Cs == Ps.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const fs = 8 - os & 7;
        for (hs >>= fs, ps -= fs; ps > 0;) {
          const ss = Cs[hs << qs - ps & Ts];
          if (!ss.len) throw new Error("HufDecode issues");
          {
            ps -= ss.len;
            const Cs = rs(ss.lit, Es, hs, ps, ts, ks, Os, zs, xs);
            Cs && (hs = Cs.c, ps = Cs.lc)
          }
        }
      }(ps, xs, ss, ts, hs, zs, Es, os, {
        value: 0
      })
    }

    function es(ss) {
      return 65535 & ss
    }

    function Ns(ss) {
      const Cs = es(ss);
      return Cs > 32767 ? Cs - 65536 : Cs
    }

    function ms(ss, Cs) {
      const ts = Ns(ss),
        ks = Ns(Cs),
        os = ts + (1 & ks) + (ks >> 1);
      return {
        a: os,
        b: os - ks
      }
    }

    function sC(ss, Cs) {
      const ts = es(ss),
        ks = es(Cs),
        os = ts - (ks >> 1) & ys;
      return {
        a: ks + os - Us & ys,
        b: os
      }
    }

    function CC(ss, Cs, ts, ks, os, Es, Ps) {
      const Os = Ps < 16384,
        zs = ts > os ? os : ts;
      let hs, ps, xs = 1;
      for (; xs <= zs;) xs <<= 1;
      for (xs >>= 1, hs = xs, xs >>= 1; xs >= 1;) {
        ps = 0;
        const Ps = ps + Es * (os - hs),
          zs = Es * xs,
          Ds = Es * hs,
          qs = ks * xs,
          fs = ks * hs;
        let Hs, Ts, Ms, ws;
        for (; ps <= Ps; ps += Ds) {
          let os = ps;
          const Es = ps + ks * (ts - hs);
          for (; os <= Es; os += fs) {
            const ts = os + qs,
              ks = os + zs,
              Es = ks + qs;
            if (Os) {
              let Ps = ms(ss[os + Cs], ss[ks + Cs]);
              Hs = Ps.a, Ms = Ps.b, Ps = ms(ss[ts + Cs], ss[Es + Cs]), Ts = Ps.a, ws = Ps.b, Ps = ms(Hs, Ts), ss[os + Cs] = Ps.a, ss[ts + Cs] = Ps.b, Ps = ms(Ms, ws), ss[ks + Cs] = Ps.a, ss[Es + Cs] = Ps.b
            } else {
              let Ps = sC(ss[os + Cs], ss[ks + Cs]);
              Hs = Ps.a, Ms = Ps.b, Ps = sC(ss[ts + Cs], ss[Es + Cs]), Ts = Ps.a, ws = Ps.b, Ps = sC(Hs, Ts), ss[os + Cs] = Ps.a, ss[ts + Cs] = Ps.b, Ps = sC(Ms, ws), ss[ks + Cs] = Ps.a, ss[Es + Cs] = Ps.b
            }
          }
          if (ts & xs) {
            const ts = os + zs;
            let ks;
            ks = Os ? ms(ss[os + Cs], ss[ts + Cs]) : sC(ss[os + Cs], ss[ts + Cs]), Hs = ks.a, ss[ts + Cs] = ks.b, ss[os + Cs] = Hs
          }
        }
        if (os & xs) {
          let os = ps;
          const Es = ps + ks * (ts - hs);
          for (; os <= Es; os += fs) {
            const ts = os + qs;
            let ks;
            ks = Os ? ms(ss[os + Cs], ss[ts + Cs]) : sC(ss[os + Cs], ss[ts + Cs]), Hs = ks.a, ss[ts + Cs] = ks.b, ss[os + Cs] = Hs
          }
        }
        hs = xs, xs >>= 1
      }
      return ps
    }

    function tC(ss) {
      return new DataView(ss.array.buffer, ss.offset.value, ss.size)
    }

    function kC(ss) {
      const Cs = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
        ts = new Uint8Array(function(ss) {
          let Cs = ss.byteLength;
          const ts = [];
          let ks = 0;
          const os = new DataView(ss);
          for (; Cs > 0;) {
            const ss = os.getInt8(ks++);
            if (ss < 0) {
              const Es = -ss;
              Cs -= Es + 1;
              for (let ss = 0; ss < Es; ss++) ts.push(os.getUint8(ks++))
            } else {
              const Es = ss;
              Cs -= 2;
              const Ps = os.getUint8(ks++);
              for (let ss = 0; ss < Es + 1; ss++) ts.push(Ps)
            }
          }
          return ts
        }(Cs)),
        ks = new Uint8Array(ts.length);
      return Ks(ts), Rs(ts, ks), new DataView(ks.buffer)
    }

    function oC(ss) {
      const Cs = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        ts = fflate.unzlibSync(Cs),
        ks = new Uint8Array(ts.length);
      return Ks(ts), Rs(ts, ks), new DataView(ks.buffer)
    }

    function EC(ss) {
      const Cs = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        ts = fflate.unzlibSync(Cs),
        ks = ss.lines * ss.channels * ss.width,
        os = 1 == ss.type ? new Uint16Array(ks) : new Uint32Array(ks);
      let Es = 0,
        Ps = 0;
      const Os = new Array(4);
      for (let zs = 0; zs < ss.lines; zs++)
        for (let Cs = 0; Cs < ss.channels; Cs++) {
          let Cs = 0;
          switch (ss.type) {
            case 1:
              Os[0] = Es, Os[1] = Os[0] + ss.width, Es = Os[1] + ss.width;
              for (let ks = 0; ks < ss.width; ++ks) {
                Cs += ts[Os[0]++] << 8 | ts[Os[1]++], os[Ps] = Cs, Ps++
              }
              break;
            case 2:
              Os[0] = Es, Os[1] = Os[0] + ss.width, Os[2] = Os[1] + ss.width, Es = Os[2] + ss.width;
              for (let ks = 0; ks < ss.width; ++ks) {
                Cs += ts[Os[0]++] << 24 | ts[Os[1]++] << 16 | ts[Os[2]++] << 8, os[Ps] = Cs, Ps++
              }
          }
        }
      return new DataView(os.buffer)
    }

    function PC(ss) {
      const Cs = ss.viewer,
        ts = {
          value: ss.offset.value
        },
        ks = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
        os = new Uint8Array(Ds);
      let Es = 0;
      const Ps = new Array(ss.channels);
      for (let hs = 0; hs < ss.channels; hs++) Ps[hs] = {}, Ps[hs].start = Es, Ps[hs].end = Ps[hs].start, Ps[hs].nx = ss.width, Ps[hs].ny = ss.lines, Ps[hs].size = ss.type, Es += Ps[hs].nx * Ps[hs].ny * Ps[hs].size;
      const Os = Vs(Cs, ts),
        zs = Vs(Cs, ts);
      if (zs >= Ds) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Os <= zs)
        for (let hs = 0; hs < zs - Os + 1; hs++) os[hs + Os] = ls(Cs, ts);
      const ps = new Uint16Array(xs),
        qs = function(ss, Cs) {
          let ts = 0;
          for (let os = 0; os < xs; ++os)(0 == os || ss[os >> 3] & 1 << (7 & os)) && (Cs[ts++] = os);
          const ks = ts - 1;
          for (; ts < xs;) Cs[ts++] = 0;
          return ks
        }(os, ps),
        fs = vs(Cs, ts);
      ds(ss.array, Cs, ts, fs, ks, Es);
      for (let hs = 0; hs < ss.channels; ++hs) {
        const ss = Ps[hs];
        for (let Cs = 0; Cs < Ps[hs].size; ++Cs) CC(ks, ss.start + Cs, ss.nx, ss.size, ss.ny, ss.nx * ss.size, qs)
      }! function(ss, Cs, ts) {
        for (let ks = 0; ks < ts; ++ks) Cs[ks] = ss[Cs[ks]]
      }(ps, ks, Es);
      let Hs = 0;
      const Ts = new Uint8Array(ks.buffer.byteLength);
      for (let xs = 0; xs < ss.lines; xs++)
        for (let Cs = 0; Cs < ss.channels; Cs++) {
          const ss = Ps[Cs],
            ts = ss.nx * ss.size,
            os = new Uint8Array(ks.buffer, ss.end * hs, ts * hs);
          Ts.set(os, Hs), Hs += ts * hs, ss.end += ts
        }
      return new DataView(Ts.buffer)
    }
    var OC, zC = ts(43686);
    ! function(ss) {
      ss[ss.Float = 0] = "Float", ss[ss.HalfFloat = 1] = "HalfFloat"
    }(OC || (OC = {}));
    class hC {}
    async function pC(ss, Cs, ts, ks) {
      const os = {
        size: 0,
        viewer: Cs,
        array: new Uint8Array(Cs.buffer),
        offset: ts,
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
        case As.NO_COMPRESSION:
          os.lines = 1, os.uncompress = tC;
          break;
        case As.RLE_COMPRESSION:
          os.lines = 1, os.uncompress = kC;
          break;
        case As.ZIPS_COMPRESSION:
          os.lines = 1, os.uncompress = oC, await zC.h.LoadScriptAsync(hC.FFLATEUrl);
          break;
        case As.ZIP_COMPRESSION:
          os.lines = 16, os.uncompress = oC, await zC.h.LoadScriptAsync(hC.FFLATEUrl);
          break;
        case As.PIZ_COMPRESSION:
          os.lines = 32, os.uncompress = PC;
          break;
        case As.PXR24_COMPRESSION:
          os.lines = 16, os.uncompress = EC, await zC.h.LoadScriptAsync(hC.FFLATEUrl);
          break;
        default:
          throw new Error(As[ss.compression] + " is unsupported")
      }
      os.scanlineBlockSize = os.lines;
      const Es = {};
      for (const Os of ss.channels) switch (Os.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Es[Os.name] = !0, os.type = Os.pixelType
      }
      let Ps = !1;
      if (Es.R && Es.G && Es.B && Es.A) os.outputChannels = 4, os.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Es.R && Es.G && Es.B) Ps = !0, os.outputChannels = 4, os.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Es.R && Es.G) os.outputChannels = 2, os.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Es.R) os.outputChannels = 1, os.decodeChannels = {
        R: 0
      };
      else {
        if (!Es.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        os.outputChannels = 1, os.decodeChannels = {
          Y: 0
        }
      }
      if (1 === os.type) switch (ks) {
        case OC.Float:
          os.getter = Bs, os.inputSize = hs;
          break;
        case OC.HalfFloat:
          os.getter = Vs, os.inputSize = hs
      } else {
        if (2 !== os.type) throw new Error("Unsupported pixelType " + os.type + " for " + ss.compression);
        switch (ks) {
          case OC.Float:
            os.getter = Fs, os.inputSize = Os;
            break;
          case OC.HalfFloat:
            os.getter = bs, os.inputSize = Os
        }
      }
      os.blockCount = os.height / os.scanlineBlockSize;
      for (let Os = 0; Os < os.blockCount; Os++) as(Cs, ts);
      const zs = os.width * os.height * os.outputChannels;
      switch (ks) {
        case OC.Float:
          os.byteArray = new Float32Array(zs), os.textureType = 1, Ps && os.byteArray.fill(1, 0, zs);
          break;
        case OC.HalfFloat:
          os.byteArray = new Uint16Array(zs), os.textureType = 2, Ps && os.byteArray.fill(15360, 0, zs);
          break;
        default:
          throw new Error("Unsupported type: " + ks)
      }
      let ps = 0;
      for (const Os of ss.channels) void 0 !== os.decodeChannels[Os.name] && (os.channelLineOffsets[Os.name] = ps * os.width), ps += 2 * Os.pixelType;
      return os.bytesPerLine = os.width * ps, os.outLineWidth = os.width * os.outputChannels, "INCREASING_Y" === ss.lineOrder ? os.scanOrder = ss => ss : os.scanOrder = ss => os.height - 1 - ss, 4 == os.outputChannels ? (os.format = 5, os.linearSpace = !0) : (os.format = 6, os.linearSpace = !1), os
    }

    function xC(ss, Cs, ts, ks) {
      const os = {
        value: 0
      };
      for (let Es = 0; Es < ss.height / ss.scanlineBlockSize; Es++) {
        const Ps = ns(ts, ks) - Cs.dataWindow.yMin;
        ss.size = vs(ts, ks), ss.lines = Ps + ss.scanlineBlockSize > ss.height ? ss.height - Ps : ss.scanlineBlockSize;
        const Os = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : tC(ss);
        ks.value += ss.size;
        for (let ts = 0; ts < ss.scanlineBlockSize; ts++) {
          const ks = Es * ss.scanlineBlockSize,
            Ps = ts + ss.scanOrder(ks);
          if (Ps >= ss.height) continue;
          const zs = ts * ss.bytesPerLine,
            hs = (ss.height - 1 - Ps) * ss.outLineWidth;
          for (let ts = 0; ts < ss.channels; ts++) {
            const ks = Cs.channels[ts].name,
              Es = ss.channelLineOffsets[ks],
              Ps = ss.decodeChannels[ks];
            if (void 0 !== Ps) {
              os.value = zs + Es;
              for (let Cs = 0; Cs < ss.width; Cs++) {
                const ts = hs + Cs * ss.outputChannels + Ps;
                ss.byteArray && (ss.byteArray[ts] = ss.getter(Os, os))
              }
            }
          }
        }
      }
    }
    hC.DefaultOutputType = OC.HalfFloat, hC.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class DC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Cs, ts, ks, os) {
        throw ".exr not supported in Cube."
      }
      loadData(ss, Cs, ts) {
        const os = new DataView(ss.buffer),
          Es = {
            value: 0
          },
          Ps = gs(os, Es);
        pC(Ps, os, Es, hC.DefaultOutputType).then((ss => {
          xC(ss, Ps, os, Es);
          const ks = Ps.dataWindow.xMax - Ps.dataWindow.xMin + 1,
            Os = Ps.dataWindow.yMax - Ps.dataWindow.yMin + 1;
          ts(ks, Os, Cs.generateMipMaps, !1, (() => {
            const ts = Cs.zH();
            Cs.format = Ps.format, Cs.type = ss.textureType, Cs.invertY = !1, Cs._gammaSpace = !Ps.linearSpace, ss.byteArray && ts._uploadDataToTextureDirectly(Cs, ss.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ss => {
          ks.e.Error("Failed to load EXR texture: ", ss)
        }))
      }
    }
    async function qC(ss) {
      const Cs = new DataView(ss),
        ts = {
          value: 0
        },
        os = gs(Cs, ts);
      try {
        const ss = await pC(os, Cs, ts, OC.Float);
        return xC(ss, os, Cs, ts), ss.byteArray ? {
          width: os.dataWindow.xMax - os.dataWindow.xMin + 1,
          height: os.dataWindow.yMax - os.dataWindow.yMin + 1,
          data: new Float32Array(ss.byteArray)
        } : (ks.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Es) {
        ks.e.Error("Failed to load EXR data: ", Es)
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