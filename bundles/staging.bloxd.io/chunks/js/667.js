export const id = 667;
export const ids = [667];
export const modules = {
  56791: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ReadExrDataAsync: () => oM,
      _ExrTextureLoader: () => dM
    });
    var Ps = qs(41789),
      as = qs(40101),
      Ys = qs(43611);
    const bs = 4,
      gs = 4,
      vs = 1,
      Fs = 2,
      zs = 8,
      Xs = 65536,
      ds = Xs >> 3,
      os = 14,
      Bs = 65537,
      Os = 1 << os,
      is = Os - 1,
      Ds = 59,
      ts = 63,
      Gs = 2 + ts - Ds;
    var Zs, Us;

    function Qs(ss, Ms) {
      const qs = new Uint8Array(ss);
      let Ps = 0;
      for (; 0 != qs[Ms.value + Ps];) Ps += 1;
      const as = (new TextDecoder).decode(qs.slice(Ms.value, Ms.value + Ps));
      return Ms.value = Ms.value + Ps + 1, as
    }

    function Ws(ss, Ms) {
      const qs = ss.getInt32(Ms.value, !0);
      return Ms.value += bs, qs
    }

    function Es(ss, Ms) {
      const qs = ss.getUint32(Ms.value, !0);
      return Ms.value += bs, qs
    }

    function cs(ss, Ms) {
      const qs = ss.getUint8(Ms.value);
      return Ms.value += vs, qs
    }

    function Ss(ss, Ms) {
      const qs = ss.getUint16(Ms.value, !0);
      return Ms.value += Fs, qs
    }

    function ps(ss, Ms) {
      const qs = ss[Ms.value];
      return Ms.value += vs, qs
    }

    function Hs(ss, Ms) {
      let qs;
      return qs = "getBigInt64" in DataView.prototype ? Number(ss.getBigInt64(Ms.value, !0)) : ss.getUint32(Ms.value + 4, !0) + Number(ss.getUint32(Ms.value, !0) << 32), Ms.value += zs, qs
    }

    function Ks(ss, Ms) {
      const qs = ss.getFloat32(Ms.value, !0);
      return Ms.value += gs, qs
    }

    function ns(ss, Ms) {
      return (0, Ys.d)(Ss(ss, Ms))
    }

    function Is(ss, Ms) {
      return (0, Ys.f)((0, as.Clamp)(Ks(ss, Ms), -Ys.e, Ys.e))
    }

    function ks(ss, Ms, qs, Ps) {
      switch (qs) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ss, Ms, qs) {
            const Ps = (new TextDecoder).decode(new Uint8Array(ss).slice(Ms.value, Ms.value + qs));
            return Ms.value = Ms.value + qs, Ps
          }(ss.buffer, Ms, Ps);
        case "chlist":
          return function(ss, Ms, qs) {
            const Ps = Ms.value,
              as = [];
            for (; Ms.value < Ps + qs - 1;) {
              const qs = Qs(ss.buffer, Ms),
                Ps = Ws(ss, Ms),
                Ys = cs(ss, Ms);
              Ms.value += 3;
              const bs = Ws(ss, Ms),
                gs = Ws(ss, Ms);
              as.push({
                name: qs,
                pixelType: Ps,
                pLinear: Ys,
                xSampling: bs,
                ySampling: gs
              })
            }
            return Ms.value += 1, as
          }(ss, Ms, Ps);
        case "chromaticities":
          return function(ss, Ms) {
            return {
              redX: Ks(ss, Ms),
              redY: Ks(ss, Ms),
              greenX: Ks(ss, Ms),
              greenY: Ks(ss, Ms),
              blueX: Ks(ss, Ms),
              blueY: Ks(ss, Ms),
              whiteX: Ks(ss, Ms),
              whiteY: Ks(ss, Ms)
            }
          }(ss, Ms);
        case "compression":
          return function(ss, Ms) {
            return cs(ss, Ms)
          }(ss, Ms);
        case "box2i":
          return function(ss, Ms) {
            return {
              xMin: Ws(ss, Ms),
              yMin: Ws(ss, Ms),
              xMax: Ws(ss, Ms),
              yMax: Ws(ss, Ms)
            }
          }(ss, Ms);
        case "lineOrder":
          return function(ss, Ms) {
            const qs = cs(ss, Ms);
            return Us[qs]
          }(ss, Ms);
        case "float":
          return Ks(ss, Ms);
        case "v2f":
          return function(ss, Ms) {
            return [Ks(ss, Ms), Ks(ss, Ms)]
          }(ss, Ms);
        case "v3f":
          return function(ss, Ms) {
            return [Ks(ss, Ms), Ks(ss, Ms), Ks(ss, Ms)]
          }(ss, Ms);
        case "int":
          return Ws(ss, Ms);
        case "rational":
          return function(ss, Ms) {
            return [Ws(ss, Ms), Es(ss, Ms)]
          }(ss, Ms);
        case "timecode":
          return function(ss, Ms) {
            return [Es(ss, Ms), Es(ss, Ms)]
          }(ss, Ms);
        case "preview":
          return Ms.value += Ps, "skipped";
        default:
          return void(Ms.value += Ps)
      }
    }

    function xs(ss) {
      for (let Ms = 1; Ms < ss.length; Ms++) {
        const qs = ss[Ms - 1] + ss[Ms] - 128;
        ss[Ms] = qs
      }
    }

    function Ls(ss, Ms) {
      let qs = 0,
        Ps = Math.floor((ss.length + 1) / 2),
        as = 0;
      const Ys = ss.length - 1;
      for (; !(as > Ys) && (Ms[as++] = ss[qs++], !(as > Ys));) Ms[as++] = ss[Ps++]
    }! function(ss) {
      ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Zs || (Zs = {})),
    function(ss) {
      ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
    }(Us || (Us = {}));
    const Ts = 20000630;

    function ls(ss, Ms) {
      if (ss.getUint32(0, !0) != Ts) throw new Error("Incorrect OpenEXR format");
      const qs = ss.getUint8(4),
        as = ss.getUint8(5),
        Ys = {
          singleTile: !!(2 & as),
          longName: !!(4 & as),
          deepFormat: !!(8 & as),
          multiPart: !!(16 & as)
        };
      Ms.value = 8;
      const bs = {};
      let gs = !0;
      for (; gs;) {
        const qs = Qs(ss.buffer, Ms);
        if (qs) {
          const as = Qs(ss.buffer, Ms),
            Ys = ks(ss, Ms, as, Es(ss, Ms));
          void 0 === Ys ? Ps.e.Warn(`Unknown header attribute type ${as}'.`) : bs[qs] = Ys
        } else gs = !1
      }
      if (0 != (-5 & as)) throw new Error("Unsupported file format");
      return {
        version: qs,
        spec: Ys,
        ...bs
      }
    }
    const As = 32768,
      fs = 65535;

    function Rs(ss, Ms, qs, Ps, as) {
      for (; qs < ss;) Ms = Ms << 8 | ps(Ps, as), qs += 8;
      return {
        l: Ms >> (qs -= ss) & (1 << ss) - 1,
        c: Ms,
        lc: qs
      }
    }

    function ys(ss, Ms, qs, Ps) {
      return {
        c: ss = ss << 8 | ps(qs, Ps),
        lc: Ms += 8
      }
    }

    function Cs(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
      if (ss == Ms) {
        if (Ps < 8) {
          const ss = ys(qs, Ps, as, Ys);
          qs = ss.c, Ps = ss.lc
        }
        let ss = qs >> (Ps -= 8);
        if (ss = new Uint8Array([ss])[0], gs.value + ss > vs) return null;
        const Ms = bs[gs.value - 1];
        for (; ss-- > 0;) bs[gs.value++] = Ms
      } else {
        if (!(gs.value < vs)) return null;
        bs[gs.value++] = ss
      }
      return {
        c: qs,
        lc: Ps
      }
    }
    const es = new Array(59);

    function hs(ss, Ms, qs, Ps, as, Ys) {
      const bs = Ms;
      let gs = 0,
        vs = 0;
      for (; Ps <= as; Ps++) {
        if (bs.value - Ms.value > qs) return;
        let Fs = Rs(6, gs, vs, ss, bs);
        const zs = Fs.l;
        if (gs = Fs.c, vs = Fs.lc, Ys[Ps] = zs, zs == ts) {
          if (bs.value - Ms.value > qs) throw new Error("Error in HufUnpackEncTable");
          Fs = Rs(8, gs, vs, ss, bs);
          let zs = Fs.l + Gs;
          if (gs = Fs.c, vs = Fs.lc, Ps + zs > as + 1) throw new Error("Error in HufUnpackEncTable");
          for (; zs--;) Ys[Ps++] = 0;
          Ps--
        } else if (zs >= Ds) {
          let ss = zs - Ds + 2;
          if (Ps + ss > as + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ss--;) Ys[Ps++] = 0;
          Ps--
        }
      }! function(ss) {
        for (let qs = 0; qs <= 58; ++qs) es[qs] = 0;
        for (let qs = 0; qs < Bs; ++qs) es[ss[qs]] += 1;
        let Ms = 0;
        for (let qs = 58; qs > 0; --qs) {
          const ss = Ms + es[qs] >> 1;
          es[qs] = Ms, Ms = ss
        }
        for (let qs = 0; qs < Bs; ++qs) {
          const Ms = ss[qs];
          Ms > 0 && (ss[qs] = Ms | es[Ms]++ << 6)
        }
      }(Ys)
    }

    function Ns(ss) {
      return 63 & ss
    }

    function us(ss) {
      return ss >> 6
    }

    function Vs(ss, Ms, qs, Ps, as, Ys) {
      const bs = qs.value,
        gs = Es(Ms, qs),
        vs = Es(Ms, qs);
      qs.value += 4;
      const Fs = Es(Ms, qs);
      if (qs.value += 4, gs < 0 || gs >= Bs || vs < 0 || vs >= Bs) throw new Error("Wrong HUF_ENCSIZE");
      const zs = new Array(Bs),
        Xs = new Array(Os);
      ! function(ss) {
        for (let Ms = 0; Ms < Os; Ms++) ss[Ms] = {}, ss[Ms].len = 0, ss[Ms].lit = 0, ss[Ms].p = null
      }(Xs);
      if (hs(ss, qs, Ps - (qs.value - bs), gs, vs, zs), Fs > 8 * (Ps - (qs.value - bs))) throw new Error("Wrong hufUncompress");
      ! function(ss, Ms, qs, Ps) {
        for (; Ms <= qs; Ms++) {
          const qs = us(ss[Ms]),
            as = Ns(ss[Ms]);
          if (qs >> as) throw new Error("Invalid table entry");
          if (as > os) {
            const ss = Ps[qs >> as - os];
            if (ss.len) throw new Error("Invalid table entry");
            if (ss.lit++, ss.p) {
              const Ms = ss.p;
              ss.p = new Array(ss.lit);
              for (let qs = 0; qs < ss.lit - 1; ++qs) ss.p[qs] = Ms[qs]
            } else ss.p = new Array(1);
            ss.p[ss.lit - 1] = Ms
          } else if (as) {
            let ss = 0;
            for (let Ys = 1 << os - as; Ys > 0; Ys--) {
              const Ys = Ps[(qs << os - as) + ss];
              if (Ys.len || Ys.p) throw new Error("Invalid table entry");
              Ys.len = as, Ys.lit = Ms, ss++
            }
          }
        }
      }(zs, gs, vs, Xs),
      function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        let Fs = 0,
          zs = 0;
        const Xs = bs,
          ds = Math.trunc(Ps.value + (as + 7) / 8);
        for (; Ps.value < ds;) {
          let as = ys(Fs, zs, qs, Ps);
          for (Fs = as.c, zs = as.lc; zs >= os;) {
            const bs = Ms[Fs >> zs - os & is];
            if (bs.len) {
              zs -= bs.len;
              const ss = Cs(bs.lit, Ys, Fs, zs, qs, Ps, gs, vs, Xs);
              ss && (Fs = ss.c, zs = ss.lc)
            } else {
              if (!bs.p) throw new Error("hufDecode issues");
              let Ms;
              for (Ms = 0; Ms < bs.lit; Ms++) {
                const os = Ns(ss[bs.p[Ms]]);
                for (; zs < os && Ps.value < ds;) as = ys(Fs, zs, qs, Ps), Fs = as.c, zs = as.lc;
                if (zs >= os && us(ss[bs.p[Ms]]) == (Fs >> zs - os & (1 << os) - 1)) {
                  zs -= os;
                  const ss = Cs(bs.p[Ms], Ys, Fs, zs, qs, Ps, gs, vs, Xs);
                  ss && (Fs = ss.c, zs = ss.lc);
                  break
                }
              }
              if (Ms == bs.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Bs = 8 - as & 7;
        for (Fs >>= Bs, zs -= Bs; zs > 0;) {
          const ss = Ms[Fs << os - zs & is];
          if (!ss.len) throw new Error("HufDecode issues");
          {
            zs -= ss.len;
            const Ms = Cs(ss.lit, Ys, Fs, zs, qs, Ps, gs, vs, Xs);
            Ms && (Fs = Ms.c, zs = Ms.lc)
          }
        }
      }(zs, Xs, ss, qs, Fs, vs, Ys, as, {
        value: 0
      })
    }

    function ws(ss) {
      return 65535 & ss
    }

    function rs(ss) {
      const Ms = ws(ss);
      return Ms > 32767 ? Ms - 65536 : Ms
    }

    function ms(ss, Ms) {
      const qs = rs(ss),
        Ps = rs(Ms),
        as = qs + (1 & Ps) + (Ps >> 1);
      return {
        a: as,
        b: as - Ps
      }
    }

    function sM(ss, Ms) {
      const qs = ws(ss),
        Ps = ws(Ms),
        as = qs - (Ps >> 1) & fs;
      return {
        a: Ps + as - As & fs,
        b: as
      }
    }

    function MM(ss, Ms, qs, Ps, as, Ys, bs) {
      const gs = bs < 16384,
        vs = qs > as ? as : qs;
      let Fs, zs, Xs = 1;
      for (; Xs <= vs;) Xs <<= 1;
      for (Xs >>= 1, Fs = Xs, Xs >>= 1; Xs >= 1;) {
        zs = 0;
        const bs = zs + Ys * (as - Fs),
          vs = Ys * Xs,
          ds = Ys * Fs,
          os = Ps * Xs,
          Bs = Ps * Fs;
        let Os, is, Ds, ts;
        for (; zs <= bs; zs += ds) {
          let as = zs;
          const Ys = zs + Ps * (qs - Fs);
          for (; as <= Ys; as += Bs) {
            const qs = as + os,
              Ps = as + vs,
              Ys = Ps + os;
            if (gs) {
              let bs = ms(ss[as + Ms], ss[Ps + Ms]);
              Os = bs.a, Ds = bs.b, bs = ms(ss[qs + Ms], ss[Ys + Ms]), is = bs.a, ts = bs.b, bs = ms(Os, is), ss[as + Ms] = bs.a, ss[qs + Ms] = bs.b, bs = ms(Ds, ts), ss[Ps + Ms] = bs.a, ss[Ys + Ms] = bs.b
            } else {
              let bs = sM(ss[as + Ms], ss[Ps + Ms]);
              Os = bs.a, Ds = bs.b, bs = sM(ss[qs + Ms], ss[Ys + Ms]), is = bs.a, ts = bs.b, bs = sM(Os, is), ss[as + Ms] = bs.a, ss[qs + Ms] = bs.b, bs = sM(Ds, ts), ss[Ps + Ms] = bs.a, ss[Ys + Ms] = bs.b
            }
          }
          if (qs & Xs) {
            const qs = as + vs;
            let Ps;
            Ps = gs ? ms(ss[as + Ms], ss[qs + Ms]) : sM(ss[as + Ms], ss[qs + Ms]), Os = Ps.a, ss[qs + Ms] = Ps.b, ss[as + Ms] = Os
          }
        }
        if (as & Xs) {
          let as = zs;
          const Ys = zs + Ps * (qs - Fs);
          for (; as <= Ys; as += Bs) {
            const qs = as + os;
            let Ps;
            Ps = gs ? ms(ss[as + Ms], ss[qs + Ms]) : sM(ss[as + Ms], ss[qs + Ms]), Os = Ps.a, ss[qs + Ms] = Ps.b, ss[as + Ms] = Os
          }
        }
        Fs = Xs, Xs >>= 1
      }
      return zs
    }

    function qM(ss) {
      return new DataView(ss.array.buffer, ss.offset.value, ss.size)
    }

    function PM(ss) {
      const Ms = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
        qs = new Uint8Array(function(ss) {
          let Ms = ss.byteLength;
          const qs = [];
          let Ps = 0;
          const as = new DataView(ss);
          for (; Ms > 0;) {
            const ss = as.getInt8(Ps++);
            if (ss < 0) {
              const Ys = -ss;
              Ms -= Ys + 1;
              for (let ss = 0; ss < Ys; ss++) qs.push(as.getUint8(Ps++))
            } else {
              const Ys = ss;
              Ms -= 2;
              const bs = as.getUint8(Ps++);
              for (let ss = 0; ss < Ys + 1; ss++) qs.push(bs)
            }
          }
          return qs
        }(Ms)),
        Ps = new Uint8Array(qs.length);
      return xs(qs), Ls(qs, Ps), new DataView(Ps.buffer)
    }

    function aM(ss) {
      const Ms = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        qs = fflate.unzlibSync(Ms),
        Ps = new Uint8Array(qs.length);
      return xs(qs), Ls(qs, Ps), new DataView(Ps.buffer)
    }

    function YM(ss) {
      const Ms = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        qs = fflate.unzlibSync(Ms),
        Ps = ss.lines * ss.channels * ss.width,
        as = 1 == ss.type ? new Uint16Array(Ps) : new Uint32Array(Ps);
      let Ys = 0,
        bs = 0;
      const gs = new Array(4);
      for (let vs = 0; vs < ss.lines; vs++)
        for (let Ms = 0; Ms < ss.channels; Ms++) {
          let Ms = 0;
          switch (ss.type) {
            case 1:
              gs[0] = Ys, gs[1] = gs[0] + ss.width, Ys = gs[1] + ss.width;
              for (let Ps = 0; Ps < ss.width; ++Ps) {
                Ms += qs[gs[0]++] << 8 | qs[gs[1]++], as[bs] = Ms, bs++
              }
              break;
            case 2:
              gs[0] = Ys, gs[1] = gs[0] + ss.width, gs[2] = gs[1] + ss.width, Ys = gs[2] + ss.width;
              for (let Ps = 0; Ps < ss.width; ++Ps) {
                Ms += qs[gs[0]++] << 24 | qs[gs[1]++] << 16 | qs[gs[2]++] << 8, as[bs] = Ms, bs++
              }
          }
        }
      return new DataView(as.buffer)
    }

    function bM(ss) {
      const Ms = ss.viewer,
        qs = {
          value: ss.offset.value
        },
        Ps = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
        as = new Uint8Array(ds);
      let Ys = 0;
      const bs = new Array(ss.channels);
      for (let Fs = 0; Fs < ss.channels; Fs++) bs[Fs] = {}, bs[Fs].start = Ys, bs[Fs].end = bs[Fs].start, bs[Fs].nx = ss.width, bs[Fs].ny = ss.lines, bs[Fs].size = ss.type, Ys += bs[Fs].nx * bs[Fs].ny * bs[Fs].size;
      const gs = Ss(Ms, qs),
        vs = Ss(Ms, qs);
      if (vs >= ds) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (gs <= vs)
        for (let Fs = 0; Fs < vs - gs + 1; Fs++) as[Fs + gs] = cs(Ms, qs);
      const zs = new Uint16Array(Xs),
        os = function(ss, Ms) {
          let qs = 0;
          for (let as = 0; as < Xs; ++as)(0 == as || ss[as >> 3] & 1 << (7 & as)) && (Ms[qs++] = as);
          const Ps = qs - 1;
          for (; qs < Xs;) Ms[qs++] = 0;
          return Ps
        }(as, zs),
        Bs = Es(Ms, qs);
      Vs(ss.array, Ms, qs, Bs, Ps, Ys);
      for (let Fs = 0; Fs < ss.channels; ++Fs) {
        const ss = bs[Fs];
        for (let Ms = 0; Ms < bs[Fs].size; ++Ms) MM(Ps, ss.start + Ms, ss.nx, ss.size, ss.ny, ss.nx * ss.size, os)
      }! function(ss, Ms, qs) {
        for (let Ps = 0; Ps < qs; ++Ps) Ms[Ps] = ss[Ms[Ps]]
      }(zs, Ps, Ys);
      let Os = 0;
      const is = new Uint8Array(Ps.buffer.byteLength);
      for (let Xs = 0; Xs < ss.lines; Xs++)
        for (let Ms = 0; Ms < ss.channels; Ms++) {
          const ss = bs[Ms],
            qs = ss.nx * ss.size,
            as = new Uint8Array(Ps.buffer, ss.end * Fs, qs * Fs);
          is.set(as, Os), Os += qs * Fs, ss.end += qs
        }
      return new DataView(is.buffer)
    }
    var gM, vM = qs(43637);
    ! function(ss) {
      ss[ss.Float = 0] = "Float", ss[ss.HalfFloat = 1] = "HalfFloat"
    }(gM || (gM = {}));
    class FM {}
    async function zM(ss, Ms, qs, Ps) {
      const as = {
        size: 0,
        viewer: Ms,
        array: new Uint8Array(Ms.buffer),
        offset: qs,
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
        case Zs.NO_COMPRESSION:
          as.lines = 1, as.uncompress = qM;
          break;
        case Zs.RLE_COMPRESSION:
          as.lines = 1, as.uncompress = PM;
          break;
        case Zs.ZIPS_COMPRESSION:
          as.lines = 1, as.uncompress = aM, await vM.j.LoadScriptAsync(FM.FFLATEUrl);
          break;
        case Zs.ZIP_COMPRESSION:
          as.lines = 16, as.uncompress = aM, await vM.j.LoadScriptAsync(FM.FFLATEUrl);
          break;
        case Zs.PIZ_COMPRESSION:
          as.lines = 32, as.uncompress = bM;
          break;
        case Zs.PXR24_COMPRESSION:
          as.lines = 16, as.uncompress = YM, await vM.j.LoadScriptAsync(FM.FFLATEUrl);
          break;
        default:
          throw new Error(Zs[ss.compression] + " is unsupported")
      }
      as.scanlineBlockSize = as.lines;
      const Ys = {};
      for (const gs of ss.channels) switch (gs.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Ys[gs.name] = !0, as.type = gs.pixelType
      }
      let bs = !1;
      if (Ys.R && Ys.G && Ys.B && Ys.A) as.outputChannels = 4, as.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ys.R && Ys.G && Ys.B) bs = !0, as.outputChannels = 4, as.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ys.R && Ys.G) as.outputChannels = 2, as.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Ys.R) as.outputChannels = 1, as.decodeChannels = {
        R: 0
      };
      else {
        if (!Ys.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        as.outputChannels = 1, as.decodeChannels = {
          Y: 0
        }
      }
      if (1 === as.type) switch (Ps) {
        case gM.Float:
          as.getter = ns, as.inputSize = Fs;
          break;
        case gM.HalfFloat:
          as.getter = Ss, as.inputSize = Fs
      } else {
        if (2 !== as.type) throw new Error("Unsupported pixelType " + as.type + " for " + ss.compression);
        switch (Ps) {
          case gM.Float:
            as.getter = Ks, as.inputSize = gs;
            break;
          case gM.HalfFloat:
            as.getter = Is, as.inputSize = gs
        }
      }
      as.blockCount = as.height / as.scanlineBlockSize;
      for (let gs = 0; gs < as.blockCount; gs++) Hs(Ms, qs);
      const vs = as.width * as.height * as.outputChannels;
      switch (Ps) {
        case gM.Float:
          as.byteArray = new Float32Array(vs), as.textureType = 1, bs && as.byteArray.fill(1, 0, vs);
          break;
        case gM.HalfFloat:
          as.byteArray = new Uint16Array(vs), as.textureType = 2, bs && as.byteArray.fill(15360, 0, vs);
          break;
        default:
          throw new Error("Unsupported type: " + Ps)
      }
      let zs = 0;
      for (const gs of ss.channels) void 0 !== as.decodeChannels[gs.name] && (as.channelLineOffsets[gs.name] = zs * as.width), zs += 2 * gs.pixelType;
      return as.bytesPerLine = as.width * zs, as.outLineWidth = as.width * as.outputChannels, "INCREASING_Y" === ss.lineOrder ? as.scanOrder = ss => ss : as.scanOrder = ss => as.height - 1 - ss, 4 == as.outputChannels ? (as.format = 5, as.linearSpace = !0) : (as.format = 6, as.linearSpace = !1), as
    }

    function XM(ss, Ms, qs, Ps) {
      const as = {
        value: 0
      };
      for (let Ys = 0; Ys < ss.height / ss.scanlineBlockSize; Ys++) {
        const bs = Ws(qs, Ps) - Ms.dataWindow.yMin;
        ss.size = Es(qs, Ps), ss.lines = bs + ss.scanlineBlockSize > ss.height ? ss.height - bs : ss.scanlineBlockSize;
        const gs = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : qM(ss);
        Ps.value += ss.size;
        for (let qs = 0; qs < ss.scanlineBlockSize; qs++) {
          const Ps = Ys * ss.scanlineBlockSize,
            bs = qs + ss.scanOrder(Ps);
          if (bs >= ss.height) continue;
          const vs = qs * ss.bytesPerLine,
            Fs = (ss.height - 1 - bs) * ss.outLineWidth;
          for (let qs = 0; qs < ss.channels; qs++) {
            const Ps = Ms.channels[qs].name,
              Ys = ss.channelLineOffsets[Ps],
              bs = ss.decodeChannels[Ps];
            if (void 0 !== bs) {
              as.value = vs + Ys;
              for (let Ms = 0; Ms < ss.width; Ms++) {
                const qs = Fs + Ms * ss.outputChannels + bs;
                ss.byteArray && (ss.byteArray[qs] = ss.getter(gs, as))
              }
            }
          }
        }
      }
    }
    FM.DefaultOutputType = gM.HalfFloat, FM.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class dM {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Ms, qs, Ps, as) {
        throw ".exr not supported in Cube."
      }
      loadData(ss, Ms, qs) {
        const as = new DataView(ss.buffer),
          Ys = {
            value: 0
          },
          bs = ls(as, Ys);
        zM(bs, as, Ys, FM.DefaultOutputType).then((ss => {
          XM(ss, bs, as, Ys);
          const Ps = bs.dataWindow.xMax - bs.dataWindow.xMin + 1,
            gs = bs.dataWindow.yMax - bs.dataWindow.yMin + 1;
          qs(Ps, gs, Ms.generateMipMaps, !1, (() => {
            const qs = Ms.hB();
            Ms.format = bs.format, Ms.type = ss.textureType, Ms.invertY = !1, Ms._gammaSpace = !bs.linearSpace, ss.byteArray && qs._uploadDataToTextureDirectly(Ms, ss.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ss => {
          Ps.e.Error("Failed to load EXR texture: ", ss)
        }))
      }
    }
    async function oM(ss) {
      const Ms = new DataView(ss),
        qs = {
          value: 0
        },
        as = ls(Ms, qs);
      try {
        const ss = await zM(as, Ms, qs, gM.Float);
        return XM(ss, as, Ms, qs), ss.byteArray ? {
          width: as.dataWindow.xMax - as.dataWindow.xMin + 1,
          height: as.dataWindow.yMax - as.dataWindow.yMin + 1,
          data: new Float32Array(ss.byteArray)
        } : (Ps.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Ys) {
        Ps.e.Error("Failed to load EXR data: ", Ys)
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