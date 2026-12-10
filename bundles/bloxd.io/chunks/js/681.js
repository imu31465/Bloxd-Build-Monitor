export const id = 681;
export const ids = [681];
export const modules = {
  57755: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ReadExrDataAsync: () => Pw,
      _ExrTextureLoader: () => Uw
    });
    var us = Gs(42727),
      ns = Gs(41124),
      cs = Gs(44575);
    const Es = 4,
      Ks = 4,
      bs = 1,
      os = 2,
      Zs = 8,
      Us = 65536,
      Ps = Us >> 3,
      xs = 14,
      qs = 65537,
      ks = 1 << xs,
      Qs = ks - 1,
      Ms = 59,
      ls = 63,
      Cs = 2 + ls - Ms;
    var ms, gs;

    function rs(ss, ws) {
      const Gs = new Uint8Array(ss);
      let us = 0;
      for (; 0 != Gs[ws.value + us];) us += 1;
      const ns = (new TextDecoder).decode(Gs.slice(ws.value, ws.value + us));
      return ws.value = ws.value + us + 1, ns
    }

    function Ds(ss, ws) {
      const Gs = ss.getInt32(ws.value, !0);
      return ws.value += Es, Gs
    }

    function ys(ss, ws) {
      const Gs = ss.getUint32(ws.value, !0);
      return ws.value += Es, Gs
    }

    function Fs(ss, ws) {
      const Gs = ss.getUint8(ws.value);
      return ws.value += bs, Gs
    }

    function zs(ss, ws) {
      const Gs = ss.getUint16(ws.value, !0);
      return ws.value += os, Gs
    }

    function Os(ss, ws) {
      const Gs = ss[ws.value];
      return ws.value += bs, Gs
    }

    function Is(ss, ws) {
      let Gs;
      return Gs = "getBigInt64" in DataView.prototype ? Number(ss.getBigInt64(ws.value, !0)) : ss.getUint32(ws.value + 4, !0) + Number(ss.getUint32(ws.value, !0) << 32), ws.value += Zs, Gs
    }

    function es(ss, ws) {
      const Gs = ss.getFloat32(ws.value, !0);
      return ws.value += Ks, Gs
    }

    function Bs(ss, ws) {
      return (0, cs.b)(zs(ss, ws))
    }

    function Hs(ss, ws) {
      return (0, cs.i)((0, ns.Clamp)(es(ss, ws), -cs.f, cs.f))
    }

    function Ts(ss, ws, Gs, us) {
      switch (Gs) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ss, ws, Gs) {
            const us = (new TextDecoder).decode(new Uint8Array(ss).slice(ws.value, ws.value + Gs));
            return ws.value = ws.value + Gs, us
          }(ss.buffer, ws, us);
        case "chlist":
          return function(ss, ws, Gs) {
            const us = ws.value,
              ns = [];
            for (; ws.value < us + Gs - 1;) {
              const Gs = rs(ss.buffer, ws),
                us = Ds(ss, ws),
                cs = Fs(ss, ws);
              ws.value += 3;
              const Es = Ds(ss, ws),
                Ks = Ds(ss, ws);
              ns.push({
                name: Gs,
                pixelType: us,
                pLinear: cs,
                xSampling: Es,
                ySampling: Ks
              })
            }
            return ws.value += 1, ns
          }(ss, ws, us);
        case "chromaticities":
          return function(ss, ws) {
            return {
              redX: es(ss, ws),
              redY: es(ss, ws),
              greenX: es(ss, ws),
              greenY: es(ss, ws),
              blueX: es(ss, ws),
              blueY: es(ss, ws),
              whiteX: es(ss, ws),
              whiteY: es(ss, ws)
            }
          }(ss, ws);
        case "compression":
          return function(ss, ws) {
            return Fs(ss, ws)
          }(ss, ws);
        case "box2i":
          return function(ss, ws) {
            return {
              xMin: Ds(ss, ws),
              yMin: Ds(ss, ws),
              xMax: Ds(ss, ws),
              yMax: Ds(ss, ws)
            }
          }(ss, ws);
        case "lineOrder":
          return function(ss, ws) {
            const Gs = Fs(ss, ws);
            return gs[Gs]
          }(ss, ws);
        case "float":
          return es(ss, ws);
        case "v2f":
          return function(ss, ws) {
            return [es(ss, ws), es(ss, ws)]
          }(ss, ws);
        case "v3f":
          return function(ss, ws) {
            return [es(ss, ws), es(ss, ws), es(ss, ws)]
          }(ss, ws);
        case "int":
          return Ds(ss, ws);
        case "rational":
          return function(ss, ws) {
            return [Ds(ss, ws), ys(ss, ws)]
          }(ss, ws);
        case "timecode":
          return function(ss, ws) {
            return [ys(ss, ws), ys(ss, ws)]
          }(ss, ws);
        case "preview":
          return ws.value += us, "skipped";
        default:
          return void(ws.value += us)
      }
    }

    function hs(ss) {
      for (let ws = 1; ws < ss.length; ws++) {
        const Gs = ss[ws - 1] + ss[ws] - 128;
        ss[ws] = Gs
      }
    }

    function Ss(ss, ws) {
      let Gs = 0,
        us = Math.floor((ss.length + 1) / 2),
        ns = 0;
      const cs = ss.length - 1;
      for (; !(ns > cs) && (ws[ns++] = ss[Gs++], !(ns > cs));) ws[ns++] = ss[us++]
    }! function(ss) {
      ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(ms || (ms = {})),
    function(ss) {
      ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
    }(gs || (gs = {}));
    const ts = 20000630;

    function Rs(ss, ws) {
      if (ss.getUint32(0, !0) != ts) throw new Error("Incorrect OpenEXR format");
      const Gs = ss.getUint8(4),
        ns = ss.getUint8(5),
        cs = {
          singleTile: !!(2 & ns),
          longName: !!(4 & ns),
          deepFormat: !!(8 & ns),
          multiPart: !!(16 & ns)
        };
      ws.value = 8;
      const Es = {};
      let Ks = !0;
      for (; Ks;) {
        const Gs = rs(ss.buffer, ws);
        if (Gs) {
          const ns = rs(ss.buffer, ws),
            cs = Ts(ss, ws, ns, ys(ss, ws));
          void 0 === cs ? us.c.Warn(`Unknown header attribute type ${ns}'.`) : Es[Gs] = cs
        } else Ks = !1
      }
      if (0 != (-5 & ns)) throw new Error("Unsupported file format");
      return {
        version: Gs,
        spec: cs,
        ...Es
      }
    }
    const Ws = 32768,
      Vs = 65535;

    function Ls(ss, ws, Gs, us, ns) {
      for (; Gs < ss;) ws = ws << 8 | Os(us, ns), Gs += 8;
      return {
        l: ws >> (Gs -= ss) & (1 << ss) - 1,
        c: ws,
        lc: Gs
      }
    }

    function ps(ss, ws, Gs, us) {
      return {
        c: ss = ss << 8 | Os(Gs, us),
        lc: ws += 8
      }
    }

    function vs(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      if (ss == ws) {
        if (us < 8) {
          const ss = ps(Gs, us, ns, cs);
          Gs = ss.c, us = ss.lc
        }
        let ss = Gs >> (us -= 8);
        if (ss = new Uint8Array([ss])[0], Ks.value + ss > bs) return null;
        const ws = Es[Ks.value - 1];
        for (; ss-- > 0;) Es[Ks.value++] = ws
      } else {
        if (!(Ks.value < bs)) return null;
        Es[Ks.value++] = ss
      }
      return {
        c: Gs,
        lc: us
      }
    }
    const Ys = new Array(59);

    function as(ss, ws, Gs, us, ns, cs) {
      const Es = ws;
      let Ks = 0,
        bs = 0;
      for (; us <= ns; us++) {
        if (Es.value - ws.value > Gs) return;
        let os = Ls(6, Ks, bs, ss, Es);
        const Zs = os.l;
        if (Ks = os.c, bs = os.lc, cs[us] = Zs, Zs == ls) {
          if (Es.value - ws.value > Gs) throw new Error("Error in HufUnpackEncTable");
          os = Ls(8, Ks, bs, ss, Es);
          let Zs = os.l + Cs;
          if (Ks = os.c, bs = os.lc, us + Zs > ns + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Zs--;) cs[us++] = 0;
          us--
        } else if (Zs >= Ms) {
          let ss = Zs - Ms + 2;
          if (us + ss > ns + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ss--;) cs[us++] = 0;
          us--
        }
      }! function(ss) {
        for (let Gs = 0; Gs <= 58; ++Gs) Ys[Gs] = 0;
        for (let Gs = 0; Gs < qs; ++Gs) Ys[ss[Gs]] += 1;
        let ws = 0;
        for (let Gs = 58; Gs > 0; --Gs) {
          const ss = ws + Ys[Gs] >> 1;
          Ys[Gs] = ws, ws = ss
        }
        for (let Gs = 0; Gs < qs; ++Gs) {
          const ws = ss[Gs];
          ws > 0 && (ss[Gs] = ws | Ys[ws]++ << 6)
        }
      }(cs)
    }

    function fs(ss) {
      return 63 & ss
    }

    function Ns(ss) {
      return ss >> 6
    }

    function Xs(ss, ws, Gs, us, ns, cs) {
      const Es = Gs.value,
        Ks = ys(ws, Gs),
        bs = ys(ws, Gs);
      Gs.value += 4;
      const os = ys(ws, Gs);
      if (Gs.value += 4, Ks < 0 || Ks >= qs || bs < 0 || bs >= qs) throw new Error("Wrong HUF_ENCSIZE");
      const Zs = new Array(qs),
        Us = new Array(ks);
      ! function(ss) {
        for (let ws = 0; ws < ks; ws++) ss[ws] = {}, ss[ws].len = 0, ss[ws].lit = 0, ss[ws].p = null
      }(Us);
      if (as(ss, Gs, us - (Gs.value - Es), Ks, bs, Zs), os > 8 * (us - (Gs.value - Es))) throw new Error("Wrong hufUncompress");
      ! function(ss, ws, Gs, us) {
        for (; ws <= Gs; ws++) {
          const Gs = Ns(ss[ws]),
            ns = fs(ss[ws]);
          if (Gs >> ns) throw new Error("Invalid table entry");
          if (ns > xs) {
            const ss = us[Gs >> ns - xs];
            if (ss.len) throw new Error("Invalid table entry");
            if (ss.lit++, ss.p) {
              const ws = ss.p;
              ss.p = new Array(ss.lit);
              for (let Gs = 0; Gs < ss.lit - 1; ++Gs) ss.p[Gs] = ws[Gs]
            } else ss.p = new Array(1);
            ss.p[ss.lit - 1] = ws
          } else if (ns) {
            let ss = 0;
            for (let cs = 1 << xs - ns; cs > 0; cs--) {
              const cs = us[(Gs << xs - ns) + ss];
              if (cs.len || cs.p) throw new Error("Invalid table entry");
              cs.len = ns, cs.lit = ws, ss++
            }
          }
        }
      }(Zs, Ks, bs, Us),
      function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        let os = 0,
          Zs = 0;
        const Us = Es,
          Ps = Math.trunc(us.value + (ns + 7) / 8);
        for (; us.value < Ps;) {
          let ns = ps(os, Zs, Gs, us);
          for (os = ns.c, Zs = ns.lc; Zs >= xs;) {
            const Es = ws[os >> Zs - xs & Qs];
            if (Es.len) {
              Zs -= Es.len;
              const ss = vs(Es.lit, cs, os, Zs, Gs, us, Ks, bs, Us);
              ss && (os = ss.c, Zs = ss.lc)
            } else {
              if (!Es.p) throw new Error("hufDecode issues");
              let ws;
              for (ws = 0; ws < Es.lit; ws++) {
                const xs = fs(ss[Es.p[ws]]);
                for (; Zs < xs && us.value < Ps;) ns = ps(os, Zs, Gs, us), os = ns.c, Zs = ns.lc;
                if (Zs >= xs && Ns(ss[Es.p[ws]]) == (os >> Zs - xs & (1 << xs) - 1)) {
                  Zs -= xs;
                  const ss = vs(Es.p[ws], cs, os, Zs, Gs, us, Ks, bs, Us);
                  ss && (os = ss.c, Zs = ss.lc);
                  break
                }
              }
              if (ws == Es.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const qs = 8 - ns & 7;
        for (os >>= qs, Zs -= qs; Zs > 0;) {
          const ss = ws[os << xs - Zs & Qs];
          if (!ss.len) throw new Error("HufDecode issues");
          {
            Zs -= ss.len;
            const ws = vs(ss.lit, cs, os, Zs, Gs, us, Ks, bs, Us);
            ws && (os = ws.c, Zs = ws.lc)
          }
        }
      }(Zs, Us, ss, Gs, os, bs, cs, ns, {
        value: 0
      })
    }

    function As(ss) {
      return 65535 & ss
    }

    function ds(ss) {
      const ws = As(ss);
      return ws > 32767 ? ws - 65536 : ws
    }

    function is(ss, ws) {
      const Gs = ds(ss),
        us = ds(ws),
        ns = Gs + (1 & us) + (us >> 1);
      return {
        a: ns,
        b: ns - us
      }
    }

    function sw(ss, ws) {
      const Gs = As(ss),
        us = As(ws),
        ns = Gs - (us >> 1) & Vs;
      return {
        a: us + ns - Ws & Vs,
        b: ns
      }
    }

    function ww(ss, ws, Gs, us, ns, cs, Es) {
      const Ks = Es < 16384,
        bs = Gs > ns ? ns : Gs;
      let os, Zs, Us = 1;
      for (; Us <= bs;) Us <<= 1;
      for (Us >>= 1, os = Us, Us >>= 1; Us >= 1;) {
        Zs = 0;
        const Es = Zs + cs * (ns - os),
          bs = cs * Us,
          Ps = cs * os,
          xs = us * Us,
          qs = us * os;
        let ks, Qs, Ms, ls;
        for (; Zs <= Es; Zs += Ps) {
          let ns = Zs;
          const cs = Zs + us * (Gs - os);
          for (; ns <= cs; ns += qs) {
            const Gs = ns + xs,
              us = ns + bs,
              cs = us + xs;
            if (Ks) {
              let Es = is(ss[ns + ws], ss[us + ws]);
              ks = Es.a, Ms = Es.b, Es = is(ss[Gs + ws], ss[cs + ws]), Qs = Es.a, ls = Es.b, Es = is(ks, Qs), ss[ns + ws] = Es.a, ss[Gs + ws] = Es.b, Es = is(Ms, ls), ss[us + ws] = Es.a, ss[cs + ws] = Es.b
            } else {
              let Es = sw(ss[ns + ws], ss[us + ws]);
              ks = Es.a, Ms = Es.b, Es = sw(ss[Gs + ws], ss[cs + ws]), Qs = Es.a, ls = Es.b, Es = sw(ks, Qs), ss[ns + ws] = Es.a, ss[Gs + ws] = Es.b, Es = sw(Ms, ls), ss[us + ws] = Es.a, ss[cs + ws] = Es.b
            }
          }
          if (Gs & Us) {
            const Gs = ns + bs;
            let us;
            us = Ks ? is(ss[ns + ws], ss[Gs + ws]) : sw(ss[ns + ws], ss[Gs + ws]), ks = us.a, ss[Gs + ws] = us.b, ss[ns + ws] = ks
          }
        }
        if (ns & Us) {
          let ns = Zs;
          const cs = Zs + us * (Gs - os);
          for (; ns <= cs; ns += qs) {
            const Gs = ns + xs;
            let us;
            us = Ks ? is(ss[ns + ws], ss[Gs + ws]) : sw(ss[ns + ws], ss[Gs + ws]), ks = us.a, ss[Gs + ws] = us.b, ss[ns + ws] = ks
          }
        }
        os = Us, Us >>= 1
      }
      return Zs
    }

    function Gw(ss) {
      return new DataView(ss.array.buffer, ss.offset.value, ss.size)
    }

    function uw(ss) {
      const ws = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
        Gs = new Uint8Array(function(ss) {
          let ws = ss.byteLength;
          const Gs = [];
          let us = 0;
          const ns = new DataView(ss);
          for (; ws > 0;) {
            const ss = ns.getInt8(us++);
            if (ss < 0) {
              const cs = -ss;
              ws -= cs + 1;
              for (let ss = 0; ss < cs; ss++) Gs.push(ns.getUint8(us++))
            } else {
              const cs = ss;
              ws -= 2;
              const Es = ns.getUint8(us++);
              for (let ss = 0; ss < cs + 1; ss++) Gs.push(Es)
            }
          }
          return Gs
        }(ws)),
        us = new Uint8Array(Gs.length);
      return hs(Gs), Ss(Gs, us), new DataView(us.buffer)
    }

    function nw(ss) {
      const ws = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        Gs = fflate.unzlibSync(ws),
        us = new Uint8Array(Gs.length);
      return hs(Gs), Ss(Gs, us), new DataView(us.buffer)
    }

    function Ew(ss) {
      const ws = ss.array.slice(ss.offset.value, ss.offset.value + ss.size),
        Gs = fflate.unzlibSync(ws),
        us = ss.lines * ss.channels * ss.width,
        ns = 1 == ss.type ? new Uint16Array(us) : new Uint32Array(us);
      let cs = 0,
        Es = 0;
      const Ks = new Array(4);
      for (let bs = 0; bs < ss.lines; bs++)
        for (let ws = 0; ws < ss.channels; ws++) {
          let ws = 0;
          switch (ss.type) {
            case 1:
              Ks[0] = cs, Ks[1] = Ks[0] + ss.width, cs = Ks[1] + ss.width;
              for (let us = 0; us < ss.width; ++us) {
                ws += Gs[Ks[0]++] << 8 | Gs[Ks[1]++], ns[Es] = ws, Es++
              }
              break;
            case 2:
              Ks[0] = cs, Ks[1] = Ks[0] + ss.width, Ks[2] = Ks[1] + ss.width, cs = Ks[2] + ss.width;
              for (let us = 0; us < ss.width; ++us) {
                ws += Gs[Ks[0]++] << 24 | Gs[Ks[1]++] << 16 | Gs[Ks[2]++] << 8, ns[Es] = ws, Es++
              }
          }
        }
      return new DataView(ns.buffer)
    }

    function Jw(ss) {
      const ws = ss.viewer,
        Gs = {
          value: ss.offset.value
        },
        us = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
        ns = new Uint8Array(Ps);
      let cs = 0;
      const Es = new Array(ss.channels);
      for (let os = 0; os < ss.channels; os++) Es[os] = {}, Es[os].start = cs, Es[os].end = Es[os].start, Es[os].nx = ss.width, Es[os].ny = ss.lines, Es[os].size = ss.type, cs += Es[os].nx * Es[os].ny * Es[os].size;
      const Ks = zs(ws, Gs),
        bs = zs(ws, Gs);
      if (bs >= Ps) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Ks <= bs)
        for (let os = 0; os < bs - Ks + 1; os++) ns[os + Ks] = Fs(ws, Gs);
      const Zs = new Uint16Array(Us),
        xs = function(ss, ws) {
          let Gs = 0;
          for (let ns = 0; ns < Us; ++ns)(0 == ns || ss[ns >> 3] & 1 << (7 & ns)) && (ws[Gs++] = ns);
          const us = Gs - 1;
          for (; Gs < Us;) ws[Gs++] = 0;
          return us
        }(ns, Zs),
        qs = ys(ws, Gs);
      Xs(ss.array, ws, Gs, qs, us, cs);
      for (let os = 0; os < ss.channels; ++os) {
        const ss = Es[os];
        for (let ws = 0; ws < Es[os].size; ++ws) ww(us, ss.start + ws, ss.nx, ss.size, ss.ny, ss.nx * ss.size, xs)
      }! function(ss, ws, Gs) {
        for (let us = 0; us < Gs; ++us) ws[us] = ss[ws[us]]
      }(Zs, us, cs);
      let ks = 0;
      const Qs = new Uint8Array(us.buffer.byteLength);
      for (let Us = 0; Us < ss.lines; Us++)
        for (let ws = 0; ws < ss.channels; ws++) {
          const ss = Es[ws],
            Gs = ss.nx * ss.size,
            ns = new Uint8Array(us.buffer, ss.end * os, Gs * os);
          Qs.set(ns, ks), ks += Gs * os, ss.end += Gs
        }
      return new DataView(Qs.buffer)
    }
    var Kw, jw = Gs(44603);
    ! function(ss) {
      ss[ss.Float = 0] = "Float", ss[ss.HalfFloat = 1] = "HalfFloat"
    }(Kw || (Kw = {}));
    class bw {}
    async function ow(ss, ws, Gs, us) {
      const ns = {
        size: 0,
        viewer: ws,
        array: new Uint8Array(ws.buffer),
        offset: Gs,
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
        case ms.NO_COMPRESSION:
          ns.lines = 1, ns.uncompress = Gw;
          break;
        case ms.RLE_COMPRESSION:
          ns.lines = 1, ns.uncompress = uw;
          break;
        case ms.ZIPS_COMPRESSION:
          ns.lines = 1, ns.uncompress = nw, await jw.h.LoadScriptAsync(bw.FFLATEUrl);
          break;
        case ms.ZIP_COMPRESSION:
          ns.lines = 16, ns.uncompress = nw, await jw.h.LoadScriptAsync(bw.FFLATEUrl);
          break;
        case ms.PIZ_COMPRESSION:
          ns.lines = 32, ns.uncompress = Jw;
          break;
        case ms.PXR24_COMPRESSION:
          ns.lines = 16, ns.uncompress = Ew, await jw.h.LoadScriptAsync(bw.FFLATEUrl);
          break;
        default:
          throw new Error(ms[ss.compression] + " is unsupported")
      }
      ns.scanlineBlockSize = ns.lines;
      const cs = {};
      for (const Ks of ss.channels) switch (Ks.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          cs[Ks.name] = !0, ns.type = Ks.pixelType
      }
      let Es = !1;
      if (cs.R && cs.G && cs.B && cs.A) ns.outputChannels = 4, ns.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (cs.R && cs.G && cs.B) Es = !0, ns.outputChannels = 4, ns.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (cs.R && cs.G) ns.outputChannels = 2, ns.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (cs.R) ns.outputChannels = 1, ns.decodeChannels = {
        R: 0
      };
      else {
        if (!cs.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        ns.outputChannels = 1, ns.decodeChannels = {
          Y: 0
        }
      }
      if (1 === ns.type) switch (us) {
        case Kw.Float:
          ns.getter = Bs, ns.inputSize = os;
          break;
        case Kw.HalfFloat:
          ns.getter = zs, ns.inputSize = os
      } else {
        if (2 !== ns.type) throw new Error("Unsupported pixelType " + ns.type + " for " + ss.compression);
        switch (us) {
          case Kw.Float:
            ns.getter = es, ns.inputSize = Ks;
            break;
          case Kw.HalfFloat:
            ns.getter = Hs, ns.inputSize = Ks
        }
      }
      ns.blockCount = ns.height / ns.scanlineBlockSize;
      for (let Ks = 0; Ks < ns.blockCount; Ks++) Is(ws, Gs);
      const bs = ns.width * ns.height * ns.outputChannels;
      switch (us) {
        case Kw.Float:
          ns.byteArray = new Float32Array(bs), ns.textureType = 1, Es && ns.byteArray.fill(1, 0, bs);
          break;
        case Kw.HalfFloat:
          ns.byteArray = new Uint16Array(bs), ns.textureType = 2, Es && ns.byteArray.fill(15360, 0, bs);
          break;
        default:
          throw new Error("Unsupported type: " + us)
      }
      let Zs = 0;
      for (const Ks of ss.channels) void 0 !== ns.decodeChannels[Ks.name] && (ns.channelLineOffsets[Ks.name] = Zs * ns.width), Zs += 2 * Ks.pixelType;
      return ns.bytesPerLine = ns.width * Zs, ns.outLineWidth = ns.width * ns.outputChannels, "INCREASING_Y" === ss.lineOrder ? ns.scanOrder = ss => ss : ns.scanOrder = ss => ns.height - 1 - ss, 4 == ns.outputChannels ? (ns.format = 5, ns.linearSpace = !0) : (ns.format = 6, ns.linearSpace = !1), ns
    }

    function Zw(ss, ws, Gs, us) {
      const ns = {
        value: 0
      };
      for (let cs = 0; cs < ss.height / ss.scanlineBlockSize; cs++) {
        const Es = Ds(Gs, us) - ws.dataWindow.yMin;
        ss.size = ys(Gs, us), ss.lines = Es + ss.scanlineBlockSize > ss.height ? ss.height - Es : ss.scanlineBlockSize;
        const Ks = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : Gw(ss);
        us.value += ss.size;
        for (let Gs = 0; Gs < ss.scanlineBlockSize; Gs++) {
          const us = cs * ss.scanlineBlockSize,
            Es = Gs + ss.scanOrder(us);
          if (Es >= ss.height) continue;
          const bs = Gs * ss.bytesPerLine,
            os = (ss.height - 1 - Es) * ss.outLineWidth;
          for (let Gs = 0; Gs < ss.channels; Gs++) {
            const us = ws.channels[Gs].name,
              cs = ss.channelLineOffsets[us],
              Es = ss.decodeChannels[us];
            if (void 0 !== Es) {
              ns.value = bs + cs;
              for (let ws = 0; ws < ss.width; ws++) {
                const Gs = os + ws * ss.outputChannels + Es;
                ss.byteArray && (ss.byteArray[Gs] = ss.getter(Ks, ns))
              }
            }
          }
        }
      }
    }
    bw.DefaultOutputType = Kw.HalfFloat, bw.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Uw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ws, Gs, us, ns) {
        throw ".exr not supported in Cube."
      }
      loadData(ss, ws, Gs) {
        const ns = new DataView(ss.buffer),
          cs = {
            value: 0
          },
          Es = Rs(ns, cs);
        ow(Es, ns, cs, bw.DefaultOutputType).then((ss => {
          Zw(ss, Es, ns, cs);
          const us = Es.dataWindow.xMax - Es.dataWindow.xMin + 1,
            Ks = Es.dataWindow.yMax - Es.dataWindow.yMin + 1;
          Gs(us, Ks, ws.generateMipMaps, !1, (() => {
            const Gs = ws.NP();
            ws.format = Es.format, ws.type = ss.textureType, ws.invertY = !1, ws._gammaSpace = !Es.linearSpace, ss.byteArray && Gs._uploadDataToTextureDirectly(ws, ss.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ss => {
          us.c.Error("Failed to load EXR texture: ", ss)
        }))
      }
    }
    async function Pw(ss) {
      const ws = new DataView(ss),
        Gs = {
          value: 0
        },
        ns = Rs(ws, Gs);
      try {
        const ss = await ow(ns, ws, Gs, Kw.Float);
        return Zw(ss, ns, ws, Gs), ss.byteArray ? {
          width: ns.dataWindow.xMax - ns.dataWindow.xMin + 1,
          height: ns.dataWindow.yMax - ns.dataWindow.yMin + 1,
          data: new Float32Array(ss.byteArray)
        } : (us.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (cs) {
        us.c.Error("Failed to load EXR data: ", cs)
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