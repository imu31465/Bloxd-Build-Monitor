export const id = 668;
export const ids = [668];
export const modules = {
  56757: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ReadExrDataAsync: () => Nj,
      _ExrTextureLoader: () => qj
    });
    var fs = xs(42004),
      Bs = xs(40301),
      Gs = xs(43787);
    const Ys = 4,
      Xs = 4,
      rs = 1,
      Es = 2,
      qs = 8,
      Ns = 65536,
      Ks = Ns >> 3,
      ws = 14,
      Ls = 65537,
      Vs = 1 << ws,
      Fs = Vs - 1,
      is = 59,
      Os = 63,
      ps = 2 + Os - is;
    var us, gs;

    function es(ss, ds) {
      const xs = new Uint8Array(ss);
      let fs = 0;
      for (; 0 != xs[ds.value + fs];) fs += 1;
      const Bs = (new TextDecoder).decode(xs.slice(ds.value, ds.value + fs));
      return ds.value = ds.value + fs + 1, Bs
    }

    function Rs(ss, ds) {
      const xs = ss.getInt32(ds.value, !0);
      return ds.value += Ys, xs
    }

    function Ss(ss, ds) {
      const xs = ss.getUint32(ds.value, !0);
      return ds.value += Ys, xs
    }

    function bs(ss, ds) {
      const xs = ss.getUint8(ds.value);
      return ds.value += rs, xs
    }

    function Ws(ss, ds) {
      const xs = ss.getUint16(ds.value, !0);
      return ds.value += Es, xs
    }

    function cs(ss, ds) {
      const xs = ss[ds.value];
      return ds.value += rs, xs
    }

    function Hs(ss, ds) {
      let xs;
      return xs = "getBigInt64" in DataView.prototype ? Number(ss.getBigInt64(ds.value, !0)) : ss.getUint32(ds.value + 4, !0) + Number(ss.getUint32(ds.value, !0) << 32), ds.value += qs, xs
    }

    function vs(ss, ds) {
      const xs = ss.getFloat32(ds.value, !0);
      return ds.value += Xs, xs
    }

    function Us(ss, ds) {
      return (0, Gs.e)(Ws(ss, ds))
    }

    function Ts(ss, ds) {
      return (0, Gs.k)((0, Bs.Clamp)(vs(ss, ds), -Gs.g, Gs.g))
    }

    function ys(ss, ds, xs, fs) {
      switch (xs) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ss, ds, xs) {
            const fs = (new TextDecoder).decode(new Uint8Array(ss).slice(ds.value, ds.value + xs));
            return ds.value = ds.value + xs, fs
          }(ss.buffer, ds, fs);
        case "chlist":
          return function(ss, ds, xs) {
            const fs = ds.value,
              Bs = [];
            for (; ds.value < fs + xs - 1;) {
              const xs = es(ss.buffer, ds),
                fs = Rs(ss, ds),
                Gs = bs(ss, ds);
              ds.value += 3;
              const Ys = Rs(ss, ds),
                Xs = Rs(ss, ds);
              Bs.push({
                name: xs,
                pixelType: fs,
                pLinear: Gs,
                xSampling: Ys,
                ySampling: Xs
              })
            }
            return ds.value += 1, Bs
          }(ss, ds, fs);
        case "chromaticities":
          return function(ss, ds) {
            return {
              redX: vs(ss, ds),
              redY: vs(ss, ds),
              greenX: vs(ss, ds),
              greenY: vs(ss, ds),
              blueX: vs(ss, ds),
              blueY: vs(ss, ds),
              whiteX: vs(ss, ds),
              whiteY: vs(ss, ds)
            }
          }(ss, ds);
        case "compression":
          return function(ss, ds) {
            return bs(ss, ds)
          }(ss, ds);
        case "box2i":
          return function(ss, ds) {
            return {
              xMin: Rs(ss, ds),
              yMin: Rs(ss, ds),
              xMax: Rs(ss, ds),
              yMax: Rs(ss, ds)
            }
          }(ss, ds);
        case "lineOrder":
          return function(ss, ds) {
            const xs = bs(ss, ds);
            return gs[xs]
          }(ss, ds);
        case "float":
          return vs(ss, ds);
        case "v2f":
          return function(ss, ds) {
            return [vs(ss, ds), vs(ss, ds)]
          }(ss, ds);
        case "v3f":
          return function(ss, ds) {
            return [vs(ss, ds), vs(ss, ds), vs(ss, ds)]
          }(ss, ds);
        case "int":
          return Rs(ss, ds);
        case "rational":
          return function(ss, ds) {
            return [Rs(ss, ds), Ss(ss, ds)]
          }(ss, ds);
        case "timecode":
          return function(ss, ds) {
            return [Ss(ss, ds), Ss(ss, ds)]
          }(ss, ds);
        case "preview":
          return ds.value += fs, "skipped";
        default:
          return void(ds.value += fs)
      }
    }

    function Zs(ss) {
      for (let ds = 1; ds < ss.length; ds++) {
        const xs = ss[ds - 1] + ss[ds] - 128;
        ss[ds] = xs
      }
    }

    function Cs(ss, ds) {
      let xs = 0,
        fs = Math.floor((ss.length + 1) / 2),
        Bs = 0;
      const Gs = ss.length - 1;
      for (; !(Bs > Gs) && (ds[Bs++] = ss[xs++], !(Bs > Gs));) ds[Bs++] = ss[fs++]
    }! function(ss) {
      ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(us || (us = {})),
    function(ss) {
      ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
    }(gs || (gs = {}));
    const As = 20000630;

    function zs(ss, ds) {
      if (ss.getUint32(0, !0) != As) throw new Error("Incorrect OpenEXR format");
      const xs = ss.getUint8(4),
        Bs = ss.getUint8(5),
        Gs = {
          singleTile: !!(2 & Bs),
          longName: !!(4 & Bs),
          deepFormat: !!(8 & Bs),
          multiPart: !!(16 & Bs)
        };
      ds.value = 8;
      const Ys = {};
      let Xs = !0;
      for (; Xs;) {
        const xs = es(ss.buffer, ds);
        if (xs) {
          const Bs = es(ss.buffer, ds),
            Gs = ys(ss, ds, Bs, Ss(ss, ds));
          void 0 === Gs ? fs.d.Warn(`Unknown header attribute type ${Bs}'.`) : Ys[xs] = Gs
        } else Xs = !1
      }
      if (0 != (-5 & Bs)) throw new Error("Unsupported file format");
      return {
        version: xs,
        spec: Gs,
        ...Ys
      }
    }
    const as = 32768,
      ls = 65535;

    function os(ss, ds, xs, fs, Bs) {
      for (; xs < ss;) ds = ds << 8 | cs(fs, Bs), xs += 8;
      return {
        l: ds >> (xs -= ss) & (1 << ss) - 1,
        c: ds,
        lc: xs
      }
    }

    function ms(ss, ds, xs, fs) {
      return {
        c: ss = ss << 8 | cs(xs, fs),
        lc: ds += 8
      }
    }

    function Is(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
      if (ss == ds) {
        if (fs < 8) {
          const ss = ms(xs, fs, Bs, Gs);
          xs = ss.c, fs = ss.lc
        }
        let ss = xs >> (fs -= 8);
        if (ss = new Uint8Array([ss])[0], Xs.value + ss > rs) return null;
        const ds = Ys[Xs.value - 1];
        for (; ss-- > 0;) Ys[Xs.value++] = ds
      } else {
        if (!(Xs.value < rs)) return null;
        Ys[Xs.value++] = ss
      }
      return {
        c: xs,
        lc: fs
      }
    }
    const Qs = new Array(59);

    function ks(ss, ds, xs, fs, Bs, Gs) {
      const Ys = ds;
      let Xs = 0,
        rs = 0;
      for (; fs <= Bs; fs++) {
        if (Ys.value - ds.value > xs) return;
        let Es = os(6, Xs, rs, ss, Ys);
        const qs = Es.l;
        if (Xs = Es.c, rs = Es.lc, Gs[fs] = qs, qs == Os) {
          if (Ys.value - ds.value > xs) throw new Error("Error in HufUnpackEncTable");
          Es = os(8, Xs, rs, ss, Ys);
          let qs = Es.l + ps;
          if (Xs = Es.c, rs = Es.lc, fs + qs > Bs + 1) throw new Error("Error in HufUnpackEncTable");
          for (; qs--;) Gs[fs++] = 0;
          fs--
        } else if (qs >= is) {
          let ss = qs - is + 2;
          if (fs + ss > Bs + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ss--;) Gs[fs++] = 0;
          fs--
        }
      }! function(ss) {
        for (let xs = 0; xs <= 58; ++xs) Qs[xs] = 0;
        for (let xs = 0; xs < Ls; ++xs) Qs[ss[xs]] += 1;
        let ds = 0;
        for (let xs = 58; xs > 0; --xs) {
          const ss = ds + Qs[xs] >> 1;
          Qs[xs] = ds, ds = ss
        }
        for (let xs = 0; xs < Ls; ++xs) {
          const ds = ss[xs];
          ds > 0 && (ss[xs] = ds | Qs[ds]++ << 6)
        }
      }(Gs)
    }

    function Ps(ss) {
      return 63 & ss
    }

    function ns(ss) {
      return ss >> 6
    }

    function Ms(ss, ds, xs, fs, Bs, Gs) {
      const Ys = xs.value,
        Xs = Ss(ds, xs),
        rs = Ss(ds, xs);
      xs.value += 4;
      const Es = Ss(ds, xs);
      if (xs.value += 4, Xs < 0 || Xs >= Ls || rs < 0 || rs >= Ls) throw new Error("Wrong HUF_ENCSIZE");
      const qs = new Array(Ls),
        Ns = new Array(Vs);
      ! function(ss) {
        for (let ds = 0; ds < Vs; ds++) ss[ds] = {}, ss[ds].len = 0, ss[ds].lit = 0, ss[ds].p = null
      }(Ns);
      if (ks(ss, xs, fs - (xs.value - Ys), Xs, rs, qs), Es > 8 * (fs - (xs.value - Ys))) throw new Error("Wrong hufUncompress");
      ! function(ss, ds, xs, fs) {
        for (; ds <= xs; ds++) {
          const xs = ns(ss[ds]),
            Bs = Ps(ss[ds]);
          if (xs >> Bs) throw new Error("Invalid table entry");
          if (Bs > ws) {
            const ss = fs[xs >> Bs - ws];
            if (ss.len) throw new Error("Invalid table entry");
            if (ss.lit++, ss.p) {
              const ds = ss.p;
              ss.p = new Array(ss.lit);
              for (let xs = 0; xs < ss.lit - 1; ++xs) ss.p[xs] = ds[xs]
            } else ss.p = new Array(1);
            ss.p[ss.lit - 1] = ds
          } else if (Bs) {
            let ss = 0;
            for (let Gs = 1 << ws - Bs; Gs > 0; Gs--) {
              const Gs = fs[(xs << ws - Bs) + ss];
              if (Gs.len || Gs.p) throw new Error("Invalid table entry");
              Gs.len = Bs, Gs.lit = ds, ss++
            }
          }
        }
      }(qs, Xs, rs, Ns),
      function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        let Es = 0,
          qs = 0;
        const Ns = Ys,
          Ks = Math.trunc(fs.value + (Bs + 7) / 8);
        for (; fs.value < Ks;) {
          let Bs = ms(Es, qs, xs, fs);
          for (Es = Bs.c, qs = Bs.lc; qs >= ws;) {
            const Ys = ds[Es >> qs - ws & Fs];
            if (Ys.len) {
              qs -= Ys.len;
              const ss = Is(Ys.lit, Gs, Es, qs, xs, fs, Xs, rs, Ns);
              ss && (Es = ss.c, qs = ss.lc)
            } else {
              if (!Ys.p) throw new Error("hufDecode issues");
              let ds;
              for (ds = 0; ds < Ys.lit; ds++) {
                const ws = Ps(ss[Ys.p[ds]]);
                for (; qs < ws && fs.value < Ks;) Bs = ms(Es, qs, xs, fs), Es = Bs.c, qs = Bs.lc;
                if (qs >= ws && ns(ss[Ys.p[ds]]) == (Es >> qs - ws & (1 << ws) - 1)) {
                  qs -= ws;
                  const ss = Is(Ys.p[ds], Gs, Es, qs, xs, fs, Xs, rs, Ns);
                  ss && (Es = ss.c, qs = ss.lc);
                  break
                }
              }
              if (ds == Ys.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Ls = 8 - Bs & 7;
        for (Es >>= Ls, qs -= Ls; qs > 0;) {
          const ss = ds[Es << ws - qs & Fs];
          if (!ss.len) throw new Error("HufDecode issues");
          {
            qs -= ss.len;
            const ds = Is(ss.lit, Gs, Es, qs, xs, fs, Xs, rs, Ns);
            ds && (Es = ds.c, qs = ds.lc)
          }
        }
      }(qs, Ns, ss, xs, Es, rs, Gs, Bs, {
        value: 0
      })
    }

    function ts(ss) {
      return 65535 & ss
    }

    function hs(ss) {
      const ds = ts(ss);
      return ds > 32767 ? ds - 65536 : ds
    }

    function Ds(ss, ds) {
      const xs = hs(ss),
        fs = hs(ds),
        Bs = xs + (1 & fs) + (fs >> 1);
      return {
        a: Bs,
        b: Bs - fs
      }
    }

    function sj(ss, ds) {
      const xs = ts(ss),
        fs = ts(ds),
        Bs = xs - (fs >> 1) & ls;
      return {
        a: fs + Bs - as & ls,
        b: Bs
      }
    }

    function jj(ss, ds, xs, fs, Bs, Gs, Ys) {
      const Xs = Ys < 16384,
        rs = xs > Bs ? Bs : xs;
      let Es, qs, Ns = 1;
      for (; Ns <= rs;) Ns <<= 1;
      for (Ns >>= 1, Es = Ns, Ns >>= 1; Ns >= 1;) {
        qs = 0;
        const Ys = qs + Gs * (Bs - Es),
          rs = Gs * Ns,
          Ks = Gs * Es,
          ws = fs * Ns,
          Ls = fs * Es;
        let Vs, Fs, is, Os;
        for (; qs <= Ys; qs += Ks) {
          let Bs = qs;
          const Gs = qs + fs * (xs - Es);
          for (; Bs <= Gs; Bs += Ls) {
            const xs = Bs + ws,
              fs = Bs + rs,
              Gs = fs + ws;
            if (Xs) {
              let Ys = Ds(ss[Bs + ds], ss[fs + ds]);
              Vs = Ys.a, is = Ys.b, Ys = Ds(ss[xs + ds], ss[Gs + ds]), Fs = Ys.a, Os = Ys.b, Ys = Ds(Vs, Fs), ss[Bs + ds] = Ys.a, ss[xs + ds] = Ys.b, Ys = Ds(is, Os), ss[fs + ds] = Ys.a, ss[Gs + ds] = Ys.b
            } else {
              let Ys = sj(ss[Bs + ds], ss[fs + ds]);
              Vs = Ys.a, is = Ys.b, Ys = sj(ss[xs + ds], ss[Gs + ds]), Fs = Ys.a, Os = Ys.b, Ys = sj(Vs, Fs), ss[Bs + ds] = Ys.a, ss[xs + ds] = Ys.b, Ys = sj(is, Os), ss[fs + ds] = Ys.a, ss[Gs + ds] = Ys.b
            }
          }
          if (xs & Ns) {
            const xs = Bs + rs;
            let fs;
            fs = Xs ? Ds(ss[Bs + ds], ss[xs + ds]) : sj(ss[Bs + ds], ss[xs + ds]), Vs = fs.a, ss[xs + ds] = fs.b, ss[Bs + ds] = Vs
          }
        }
        if (Bs & Ns) {
          let Bs = qs;
          const Gs = qs + fs * (xs - Es);
          for (; Bs <= Gs; Bs += Ls) {
            const xs = Bs + ws;
            let fs;
            fs = Xs ? Ds(ss[Bs + ds], ss[xs + ds]) : sj(ss[Bs + ds], ss[xs + ds]), Vs = fs.a, ss[xs + ds] = fs.b, ss[Bs + ds] = Vs
          }
        }
        Es = Ns, Ns >>= 1
      }
      return qs
    }

    function dj(ss) {
      return new DataView(ss.array.buffer, ss.offset.value, ss.size)
    }

    function xj(ss) {
      const ds = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
        xs = new Uint8Array(function(ss) {
          let ds = ss.byteLength;
          const xs = [];
          let fs = 0;
          const Bs = new DataView(ss);
          for (; ds > 0;) {
            const ss = Bs.getInt8(fs++);
            if (ss < 0) {
              const Gs = -ss;
              ds -= Gs + 1;
              for (let ss = 0; ss < Gs; ss++) xs.push(Bs.getUint8(fs++))
            } else {
              const Gs = ss;
              ds -= 2;
              const Ys = Bs.getUint8(fs++);
              for (let ss = 0; ss < Gs + 1; ss++) xs.push(Ys)
            }
          }
          return xs
        }(ds)),
        fs = new Uint8Array(xs.length);
      return Zs(xs), Cs(xs, fs), new DataView(fs.buffer)
    }

    function fj(ss) {
      const ds = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        xs = fflate.unzlibSync(ds),
        fs = new Uint8Array(xs.length);
      return Zs(xs), Cs(xs, fs), new DataView(fs.buffer)
    }

    function Jj(ss) {
      const ds = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        xs = fflate.unzlibSync(ds),
        fs = ss.lines * ss.channels * ss.width,
        Bs = 1 == ss.type ? new Uint16Array(fs) : new Uint32Array(fs);
      let Gs = 0,
        Ys = 0;
      const Xs = new Array(4);
      for (let rs = 0; rs < ss.lines; rs++)
        for (let ds = 0; ds < ss.channels; ds++) {
          let ds = 0;
          switch (ss.type) {
            case 1:
              Xs[0] = Gs, Xs[1] = Xs[0] + ss.width, Gs = Xs[1] + ss.width;
              for (let fs = 0; fs < ss.width; ++fs) {
                ds += xs[Xs[0]++] << 8 | xs[Xs[1]++], Bs[Ys] = ds, Ys++
              }
              break;
            case 2:
              Xs[0] = Gs, Xs[1] = Xs[0] + ss.width, Xs[2] = Xs[1] + ss.width, Gs = Xs[2] + ss.width;
              for (let fs = 0; fs < ss.width; ++fs) {
                ds += xs[Xs[0]++] << 24 | xs[Xs[1]++] << 16 | xs[Xs[2]++] << 8, Bs[Ys] = ds, Ys++
              }
          }
        }
      return new DataView(Bs.buffer)
    }

    function Bj(ss) {
      const ds = ss.viewer,
        xs = {
          value: ss.offset.value
        },
        fs = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
        Bs = new Uint8Array(Ks);
      let Gs = 0;
      const Ys = new Array(ss.channels);
      for (let Es = 0; Es < ss.channels; Es++) Ys[Es] = {}, Ys[Es].start = Gs, Ys[Es].end = Ys[Es].start, Ys[Es].nx = ss.width, Ys[Es].ny = ss.lines, Ys[Es].size = ss.type, Gs += Ys[Es].nx * Ys[Es].ny * Ys[Es].size;
      const Xs = Ws(ds, xs),
        rs = Ws(ds, xs);
      if (rs >= Ks) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Xs <= rs)
        for (let Es = 0; Es < rs - Xs + 1; Es++) Bs[Es + Xs] = bs(ds, xs);
      const qs = new Uint16Array(Ns),
        ws = function(ss, ds) {
          let xs = 0;
          for (let Bs = 0; Bs < Ns; ++Bs)(0 == Bs || ss[Bs >> 3] & 1 << (7 & Bs)) && (ds[xs++] = Bs);
          const fs = xs - 1;
          for (; xs < Ns;) ds[xs++] = 0;
          return fs
        }(Bs, qs),
        Ls = Ss(ds, xs);
      Ms(ss.array, ds, xs, Ls, fs, Gs);
      for (let Es = 0; Es < ss.channels; ++Es) {
        const ss = Ys[Es];
        for (let ds = 0; ds < Ys[Es].size; ++ds) jj(fs, ss.start + ds, ss.nx, ss.size, ss.ny, ss.nx * ss.size, ws)
      }! function(ss, ds, xs) {
        for (let fs = 0; fs < xs; ++fs) ds[fs] = ss[ds[fs]]
      }(qs, fs, Gs);
      let Vs = 0;
      const Fs = new Uint8Array(fs.buffer.byteLength);
      for (let Ns = 0; Ns < ss.lines; Ns++)
        for (let ds = 0; ds < ss.channels; ds++) {
          const ss = Ys[ds],
            xs = ss.nx * ss.size,
            Bs = new Uint8Array(fs.buffer, ss.end * Es, xs * Es);
          Fs.set(Bs, Vs), Vs += xs * Es, ss.end += xs
        }
      return new DataView(Fs.buffer)
    }
    var Gj, Yj = xs(43823);
    ! function(ss) {
      ss[ss.Float = 0] = "Float", ss[ss.HalfFloat = 1] = "HalfFloat"
    }(Gj || (Gj = {}));
    class Xj {}
    async function rj(ss, ds, xs, fs) {
      const Bs = {
        size: 0,
        viewer: ds,
        array: new Uint8Array(ds.buffer),
        offset: xs,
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
        case us.NO_COMPRESSION:
          Bs.lines = 1, Bs.uncompress = dj;
          break;
        case us.RLE_COMPRESSION:
          Bs.lines = 1, Bs.uncompress = xj;
          break;
        case us.ZIPS_COMPRESSION:
          Bs.lines = 1, Bs.uncompress = fj, await Yj.f.LoadScriptAsync(Xj.FFLATEUrl);
          break;
        case us.ZIP_COMPRESSION:
          Bs.lines = 16, Bs.uncompress = fj, await Yj.f.LoadScriptAsync(Xj.FFLATEUrl);
          break;
        case us.PIZ_COMPRESSION:
          Bs.lines = 32, Bs.uncompress = Bj;
          break;
        case us.PXR24_COMPRESSION:
          Bs.lines = 16, Bs.uncompress = Jj, await Yj.f.LoadScriptAsync(Xj.FFLATEUrl);
          break;
        default:
          throw new Error(us[ss.compression] + " is unsupported")
      }
      Bs.scanlineBlockSize = Bs.lines;
      const Gs = {};
      for (const Xs of ss.channels) switch (Xs.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Gs[Xs.name] = !0, Bs.type = Xs.pixelType
      }
      let Ys = !1;
      if (Gs.R && Gs.G && Gs.B && Gs.A) Bs.outputChannels = 4, Bs.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Gs.R && Gs.G && Gs.B) Ys = !0, Bs.outputChannels = 4, Bs.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Gs.R && Gs.G) Bs.outputChannels = 2, Bs.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Gs.R) Bs.outputChannels = 1, Bs.decodeChannels = {
        R: 0
      };
      else {
        if (!Gs.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Bs.outputChannels = 1, Bs.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Bs.type) switch (fs) {
        case Gj.Float:
          Bs.getter = Us, Bs.inputSize = Es;
          break;
        case Gj.HalfFloat:
          Bs.getter = Ws, Bs.inputSize = Es
      } else {
        if (2 !== Bs.type) throw new Error("Unsupported pixelType " + Bs.type + " for " + ss.compression);
        switch (fs) {
          case Gj.Float:
            Bs.getter = vs, Bs.inputSize = Xs;
            break;
          case Gj.HalfFloat:
            Bs.getter = Ts, Bs.inputSize = Xs
        }
      }
      Bs.blockCount = Bs.height / Bs.scanlineBlockSize;
      for (let Xs = 0; Xs < Bs.blockCount; Xs++) Hs(ds, xs);
      const rs = Bs.width * Bs.height * Bs.outputChannels;
      switch (fs) {
        case Gj.Float:
          Bs.byteArray = new Float32Array(rs), Bs.textureType = 1, Ys && Bs.byteArray.fill(1, 0, rs);
          break;
        case Gj.HalfFloat:
          Bs.byteArray = new Uint16Array(rs), Bs.textureType = 2, Ys && Bs.byteArray.fill(15360, 0, rs);
          break;
        default:
          throw new Error("Unsupported type: " + fs)
      }
      let qs = 0;
      for (const Xs of ss.channels) void 0 !== Bs.decodeChannels[Xs.name] && (Bs.channelLineOffsets[Xs.name] = qs * Bs.width), qs += 2 * Xs.pixelType;
      return Bs.bytesPerLine = Bs.width * qs, Bs.outLineWidth = Bs.width * Bs.outputChannels, "INCREASING_Y" === ss.lineOrder ? Bs.scanOrder = ss => ss : Bs.scanOrder = ss => Bs.height - 1 - ss, 4 == Bs.outputChannels ? (Bs.format = 5, Bs.linearSpace = !0) : (Bs.format = 6, Bs.linearSpace = !1), Bs
    }

    function Ej(ss, ds, xs, fs) {
      const Bs = {
        value: 0
      };
      for (let Gs = 0; Gs < ss.height / ss.scanlineBlockSize; Gs++) {
        const Ys = Rs(xs, fs) - ds.dataWindow.yMin;
        ss.size = Ss(xs, fs), ss.lines = Ys + ss.scanlineBlockSize > ss.height ? ss.height - Ys : ss.scanlineBlockSize;
        const Xs = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : dj(ss);
        fs.value += ss.size;
        for (let xs = 0; xs < ss.scanlineBlockSize; xs++) {
          const fs = Gs * ss.scanlineBlockSize,
            Ys = xs + ss.scanOrder(fs);
          if (Ys >= ss.height) continue;
          const rs = xs * ss.bytesPerLine,
            Es = (ss.height - 1 - Ys) * ss.outLineWidth;
          for (let xs = 0; xs < ss.channels; xs++) {
            const fs = ds.channels[xs].name,
              Gs = ss.channelLineOffsets[fs],
              Ys = ss.decodeChannels[fs];
            if (void 0 !== Ys) {
              Bs.value = rs + Gs;
              for (let ds = 0; ds < ss.width; ds++) {
                const xs = Es + ds * ss.outputChannels + Ys;
                ss.byteArray && (ss.byteArray[xs] = ss.getter(Xs, Bs))
              }
            }
          }
        }
      }
    }
    Xj.DefaultOutputType = Gj.HalfFloat, Xj.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class qj {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ds, xs, fs, Bs) {
        throw ".exr not supported in Cube."
      }
      loadData(ss, ds, xs) {
        const Bs = new DataView(ss.buffer),
          Gs = {
            value: 0
          },
          Ys = zs(Bs, Gs);
        rj(Ys, Bs, Gs, Xj.DefaultOutputType).then((ss => {
          Ej(ss, Ys, Bs, Gs);
          const fs = Ys.dataWindow.xMax - Ys.dataWindow.xMin + 1,
            Xs = Ys.dataWindow.yMax - Ys.dataWindow.yMin + 1;
          xs(fs, Xs, ds.generateMipMaps, !1, (() => {
            const xs = ds.IK();
            ds.format = Ys.format, ds.type = ss.textureType, ds.invertY = !1, ds._gammaSpace = !Ys.linearSpace, ss.byteArray && xs._uploadDataToTextureDirectly(ds, ss.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ss => {
          fs.d.Error("Failed to load EXR texture: ", ss)
        }))
      }
    }
    async function Nj(ss) {
      const ds = new DataView(ss),
        xs = {
          value: 0
        },
        Bs = zs(ds, xs);
      try {
        const ss = await rj(Bs, ds, xs, Gj.Float);
        return Ej(ss, Bs, ds, xs), ss.byteArray ? {
          width: Bs.dataWindow.xMax - Bs.dataWindow.xMin + 1,
          height: Bs.dataWindow.yMax - Bs.dataWindow.yMin + 1,
          data: new Float32Array(ss.byteArray)
        } : (fs.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Gs) {
        fs.d.Error("Failed to load EXR data: ", Gs)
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