export const id = 649;
export const ids = [649];
export const modules = {
  55125: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ReadExrDataAsync: () => NL,
      _ExrTextureLoader: () => RL
    });
    var pr = tr(41029),
      sr = tr(39319),
      Kr = tr(42839);
    const Cr = 4,
      br = 4,
      kr = 1,
      Sr = 2,
      Rr = 8,
      Nr = 65536,
      yr = Nr >> 3,
      qr = 14,
      Br = 65537,
      ar = 1 << qr,
      er = ar - 1,
      Zr = 59,
      vr = 63,
      wr = 2 + vr - Zr;
    var xr, jr;

    function gr(rr, Lr) {
      const tr = new Uint8Array(rr);
      let pr = 0;
      for (; 0 != tr[Lr.value + pr];) pr += 1;
      const sr = (new TextDecoder).decode(tr.slice(Lr.value, Lr.value + pr));
      return Lr.value = Lr.value + pr + 1, sr
    }

    function cr(rr, Lr) {
      const tr = rr.getInt32(Lr.value, !0);
      return Lr.value += Cr, tr
    }

    function lr(rr, Lr) {
      const tr = rr.getUint32(Lr.value, !0);
      return Lr.value += Cr, tr
    }

    function fr(rr, Lr) {
      const tr = rr.getUint8(Lr.value);
      return Lr.value += kr, tr
    }

    function ur(rr, Lr) {
      const tr = rr.getUint16(Lr.value, !0);
      return Lr.value += Sr, tr
    }

    function Hr(rr, Lr) {
      const tr = rr[Lr.value];
      return Lr.value += kr, tr
    }

    function Er(rr, Lr) {
      let tr;
      return tr = "getBigInt64" in DataView.prototype ? Number(rr.getBigInt64(Lr.value, !0)) : rr.getUint32(Lr.value + 4, !0) + Number(rr.getUint32(Lr.value, !0) << 32), Lr.value += Rr, tr
    }

    function Yr(rr, Lr) {
      const tr = rr.getFloat32(Lr.value, !0);
      return Lr.value += br, tr
    }

    function Fr(rr, Lr) {
      return (0, Kr.c)(ur(rr, Lr))
    }

    function ir(rr, Lr) {
      return (0, Kr.i)((0, sr.Clamp)(Yr(rr, Lr), -Kr.e, Kr.e))
    }

    function nr(rr, Lr, tr, pr) {
      switch (tr) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(rr, Lr, tr) {
            const pr = (new TextDecoder).decode(new Uint8Array(rr).slice(Lr.value, Lr.value + tr));
            return Lr.value = Lr.value + tr, pr
          }(rr.buffer, Lr, pr);
        case "chlist":
          return function(rr, Lr, tr) {
            const pr = Lr.value,
              sr = [];
            for (; Lr.value < pr + tr - 1;) {
              const tr = gr(rr.buffer, Lr),
                pr = cr(rr, Lr),
                Kr = fr(rr, Lr);
              Lr.value += 3;
              const Cr = cr(rr, Lr),
                br = cr(rr, Lr);
              sr.push({
                name: tr,
                pixelType: pr,
                pLinear: Kr,
                xSampling: Cr,
                ySampling: br
              })
            }
            return Lr.value += 1, sr
          }(rr, Lr, pr);
        case "chromaticities":
          return function(rr, Lr) {
            return {
              redX: Yr(rr, Lr),
              redY: Yr(rr, Lr),
              greenX: Yr(rr, Lr),
              greenY: Yr(rr, Lr),
              blueX: Yr(rr, Lr),
              blueY: Yr(rr, Lr),
              whiteX: Yr(rr, Lr),
              whiteY: Yr(rr, Lr)
            }
          }(rr, Lr);
        case "compression":
          return function(rr, Lr) {
            return fr(rr, Lr)
          }(rr, Lr);
        case "box2i":
          return function(rr, Lr) {
            return {
              xMin: cr(rr, Lr),
              yMin: cr(rr, Lr),
              xMax: cr(rr, Lr),
              yMax: cr(rr, Lr)
            }
          }(rr, Lr);
        case "lineOrder":
          return function(rr, Lr) {
            const tr = fr(rr, Lr);
            return jr[tr]
          }(rr, Lr);
        case "float":
          return Yr(rr, Lr);
        case "v2f":
          return function(rr, Lr) {
            return [Yr(rr, Lr), Yr(rr, Lr)]
          }(rr, Lr);
        case "v3f":
          return function(rr, Lr) {
            return [Yr(rr, Lr), Yr(rr, Lr), Yr(rr, Lr)]
          }(rr, Lr);
        case "int":
          return cr(rr, Lr);
        case "rational":
          return function(rr, Lr) {
            return [cr(rr, Lr), lr(rr, Lr)]
          }(rr, Lr);
        case "timecode":
          return function(rr, Lr) {
            return [lr(rr, Lr), lr(rr, Lr)]
          }(rr, Lr);
        case "preview":
          return Lr.value += pr, "skipped";
        default:
          return void(Lr.value += pr)
      }
    }

    function Dr(rr) {
      for (let Lr = 1; Lr < rr.length; Lr++) {
        const tr = rr[Lr - 1] + rr[Lr] - 128;
        rr[Lr] = tr
      }
    }

    function Tr(rr, Lr) {
      let tr = 0,
        pr = Math.floor((rr.length + 1) / 2),
        sr = 0;
      const Kr = rr.length - 1;
      for (; !(sr > Kr) && (Lr[sr++] = rr[tr++], !(sr > Kr));) Lr[sr++] = rr[pr++]
    }! function(rr) {
      rr[rr.NO_COMPRESSION = 0] = "NO_COMPRESSION", rr[rr.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", rr[rr.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", rr[rr.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", rr[rr.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", rr[rr.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(xr || (xr = {})),
    function(rr) {
      rr[rr.INCREASING_Y = 0] = "INCREASING_Y", rr[rr.DECREASING_Y = 1] = "DECREASING_Y"
    }(jr || (jr = {}));
    const Jr = 20000630;

    function Wr(rr, Lr) {
      if (rr.getUint32(0, !0) != Jr) throw new Error("Incorrect OpenEXR format");
      const tr = rr.getUint8(4),
        sr = rr.getUint8(5),
        Kr = {
          singleTile: !!(2 & sr),
          longName: !!(4 & sr),
          deepFormat: !!(8 & sr),
          multiPart: !!(16 & sr)
        };
      Lr.value = 8;
      const Cr = {};
      let br = !0;
      for (; br;) {
        const tr = gr(rr.buffer, Lr);
        if (tr) {
          const sr = gr(rr.buffer, Lr),
            Kr = nr(rr, Lr, sr, lr(rr, Lr));
          void 0 === Kr ? pr.b.Warn(`Unknown header attribute type ${sr}'.`) : Cr[tr] = Kr
        } else br = !1
      }
      if (0 != (-5 & sr)) throw new Error("Unsupported file format");
      return {
        version: tr,
        spec: Kr,
        ...Cr
      }
    }
    const Pr = 32768,
      or = 65535;

    function Or(rr, Lr, tr, pr, sr) {
      for (; tr < rr;) Lr = Lr << 8 | Hr(pr, sr), tr += 8;
      return {
        l: Lr >> (tr -= rr) & (1 << rr) - 1,
        c: Lr,
        lc: tr
      }
    }

    function Ar(rr, Lr, tr, pr) {
      return {
        c: rr = rr << 8 | Hr(tr, pr),
        lc: Lr += 8
      }
    }

    function dr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      if (rr == Lr) {
        if (pr < 8) {
          const rr = Ar(tr, pr, sr, Kr);
          tr = rr.c, pr = rr.lc
        }
        let rr = tr >> (pr -= 8);
        if (rr = new Uint8Array([rr])[0], br.value + rr > kr) return null;
        const Lr = Cr[br.value - 1];
        for (; rr-- > 0;) Cr[br.value++] = Lr
      } else {
        if (!(br.value < kr)) return null;
        Cr[br.value++] = rr
      }
      return {
        c: tr,
        lc: pr
      }
    }
    const Ir = new Array(59);

    function Xr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = Lr;
      let br = 0,
        kr = 0;
      for (; pr <= sr; pr++) {
        if (Cr.value - Lr.value > tr) return;
        let Sr = Or(6, br, kr, rr, Cr);
        const Rr = Sr.l;
        if (br = Sr.c, kr = Sr.lc, Kr[pr] = Rr, Rr == vr) {
          if (Cr.value - Lr.value > tr) throw new Error("Error in HufUnpackEncTable");
          Sr = Or(8, br, kr, rr, Cr);
          let Rr = Sr.l + wr;
          if (br = Sr.c, kr = Sr.lc, pr + Rr > sr + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Rr--;) Kr[pr++] = 0;
          pr--
        } else if (Rr >= Zr) {
          let rr = Rr - Zr + 2;
          if (pr + rr > sr + 1) throw new Error("Error in HufUnpackEncTable");
          for (; rr--;) Kr[pr++] = 0;
          pr--
        }
      }! function(rr) {
        for (let tr = 0; tr <= 58; ++tr) Ir[tr] = 0;
        for (let tr = 0; tr < Br; ++tr) Ir[rr[tr]] += 1;
        let Lr = 0;
        for (let tr = 58; tr > 0; --tr) {
          const rr = Lr + Ir[tr] >> 1;
          Ir[tr] = Lr, Lr = rr
        }
        for (let tr = 0; tr < Br; ++tr) {
          const Lr = rr[tr];
          Lr > 0 && (rr[tr] = Lr | Ir[Lr]++ << 6)
        }
      }(Kr)
    }

    function Mr(rr) {
      return 63 & rr
    }

    function hr(rr) {
      return rr >> 6
    }

    function mr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = tr.value,
        br = lr(Lr, tr),
        kr = lr(Lr, tr);
      tr.value += 4;
      const Sr = lr(Lr, tr);
      if (tr.value += 4, br < 0 || br >= Br || kr < 0 || kr >= Br) throw new Error("Wrong HUF_ENCSIZE");
      const Rr = new Array(Br),
        Nr = new Array(ar);
      ! function(rr) {
        for (let Lr = 0; Lr < ar; Lr++) rr[Lr] = {}, rr[Lr].len = 0, rr[Lr].lit = 0, rr[Lr].p = null
      }(Nr);
      if (Xr(rr, tr, pr - (tr.value - Cr), br, kr, Rr), Sr > 8 * (pr - (tr.value - Cr))) throw new Error("Wrong hufUncompress");
      ! function(rr, Lr, tr, pr) {
        for (; Lr <= tr; Lr++) {
          const tr = hr(rr[Lr]),
            sr = Mr(rr[Lr]);
          if (tr >> sr) throw new Error("Invalid table entry");
          if (sr > qr) {
            const rr = pr[tr >> sr - qr];
            if (rr.len) throw new Error("Invalid table entry");
            if (rr.lit++, rr.p) {
              const Lr = rr.p;
              rr.p = new Array(rr.lit);
              for (let tr = 0; tr < rr.lit - 1; ++tr) rr.p[tr] = Lr[tr]
            } else rr.p = new Array(1);
            rr.p[rr.lit - 1] = Lr
          } else if (sr) {
            let rr = 0;
            for (let Kr = 1 << qr - sr; Kr > 0; Kr--) {
              const Kr = pr[(tr << qr - sr) + rr];
              if (Kr.len || Kr.p) throw new Error("Invalid table entry");
              Kr.len = sr, Kr.lit = Lr, rr++
            }
          }
        }
      }(Rr, br, kr, Nr),
      function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        let Sr = 0,
          Rr = 0;
        const Nr = Cr,
          yr = Math.trunc(pr.value + (sr + 7) / 8);
        for (; pr.value < yr;) {
          let sr = Ar(Sr, Rr, tr, pr);
          for (Sr = sr.c, Rr = sr.lc; Rr >= qr;) {
            const Cr = Lr[Sr >> Rr - qr & er];
            if (Cr.len) {
              Rr -= Cr.len;
              const rr = dr(Cr.lit, Kr, Sr, Rr, tr, pr, br, kr, Nr);
              rr && (Sr = rr.c, Rr = rr.lc)
            } else {
              if (!Cr.p) throw new Error("hufDecode issues");
              let Lr;
              for (Lr = 0; Lr < Cr.lit; Lr++) {
                const qr = Mr(rr[Cr.p[Lr]]);
                for (; Rr < qr && pr.value < yr;) sr = Ar(Sr, Rr, tr, pr), Sr = sr.c, Rr = sr.lc;
                if (Rr >= qr && hr(rr[Cr.p[Lr]]) == (Sr >> Rr - qr & (1 << qr) - 1)) {
                  Rr -= qr;
                  const rr = dr(Cr.p[Lr], Kr, Sr, Rr, tr, pr, br, kr, Nr);
                  rr && (Sr = rr.c, Rr = rr.lc);
                  break
                }
              }
              if (Lr == Cr.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Br = 8 - sr & 7;
        for (Sr >>= Br, Rr -= Br; Rr > 0;) {
          const rr = Lr[Sr << qr - Rr & er];
          if (!rr.len) throw new Error("HufDecode issues");
          {
            Rr -= rr.len;
            const Lr = dr(rr.lit, Kr, Sr, Rr, tr, pr, br, kr, Nr);
            Lr && (Sr = Lr.c, Rr = Lr.lc)
          }
        }
      }(Rr, Nr, rr, tr, Sr, kr, Kr, sr, {
        value: 0
      })
    }

    function Gr(rr) {
      return 65535 & rr
    }

    function Qr(rr) {
      const Lr = Gr(rr);
      return Lr > 32767 ? Lr - 65536 : Lr
    }

    function Vr(rr, Lr) {
      const tr = Qr(rr),
        pr = Qr(Lr),
        sr = tr + (1 & pr) + (pr >> 1);
      return {
        a: sr,
        b: sr - pr
      }
    }

    function zr(rr, Lr) {
      const tr = Gr(rr),
        pr = Gr(Lr),
        sr = tr - (pr >> 1) & or;
      return {
        a: pr + sr - Pr & or,
        b: sr
      }
    }

    function Ur(rr, Lr, tr, pr, sr, Kr, Cr) {
      const br = Cr < 16384,
        kr = tr > sr ? sr : tr;
      let Sr, Rr, Nr = 1;
      for (; Nr <= kr;) Nr <<= 1;
      for (Nr >>= 1, Sr = Nr, Nr >>= 1; Nr >= 1;) {
        Rr = 0;
        const Cr = Rr + Kr * (sr - Sr),
          kr = Kr * Nr,
          yr = Kr * Sr,
          qr = pr * Nr,
          Br = pr * Sr;
        let ar, er, Zr, vr;
        for (; Rr <= Cr; Rr += yr) {
          let sr = Rr;
          const Kr = Rr + pr * (tr - Sr);
          for (; sr <= Kr; sr += Br) {
            const tr = sr + qr,
              pr = sr + kr,
              Kr = pr + qr;
            if (br) {
              let Cr = Vr(rr[sr + Lr], rr[pr + Lr]);
              ar = Cr.a, Zr = Cr.b, Cr = Vr(rr[tr + Lr], rr[Kr + Lr]), er = Cr.a, vr = Cr.b, Cr = Vr(ar, er), rr[sr + Lr] = Cr.a, rr[tr + Lr] = Cr.b, Cr = Vr(Zr, vr), rr[pr + Lr] = Cr.a, rr[Kr + Lr] = Cr.b
            } else {
              let Cr = zr(rr[sr + Lr], rr[pr + Lr]);
              ar = Cr.a, Zr = Cr.b, Cr = zr(rr[tr + Lr], rr[Kr + Lr]), er = Cr.a, vr = Cr.b, Cr = zr(ar, er), rr[sr + Lr] = Cr.a, rr[tr + Lr] = Cr.b, Cr = zr(Zr, vr), rr[pr + Lr] = Cr.a, rr[Kr + Lr] = Cr.b
            }
          }
          if (tr & Nr) {
            const tr = sr + kr;
            let pr;
            pr = br ? Vr(rr[sr + Lr], rr[tr + Lr]) : zr(rr[sr + Lr], rr[tr + Lr]), ar = pr.a, rr[tr + Lr] = pr.b, rr[sr + Lr] = ar
          }
        }
        if (sr & Nr) {
          let sr = Rr;
          const Kr = Rr + pr * (tr - Sr);
          for (; sr <= Kr; sr += Br) {
            const tr = sr + qr;
            let pr;
            pr = br ? Vr(rr[sr + Lr], rr[tr + Lr]) : zr(rr[sr + Lr], rr[tr + Lr]), ar = pr.a, rr[tr + Lr] = pr.b, rr[sr + Lr] = ar
          }
        }
        Sr = Nr, Nr >>= 1
      }
      return Rr
    }

    function rL(rr) {
      return new DataView(rr.array.buffer, rr.offset.value, rr.size)
    }

    function LL(rr) {
      const Lr = rr.viewer.buffer.slice(rr.offset.value, rr.offset.value + rr.size),
        tr = new Uint8Array(function(rr) {
          let Lr = rr.byteLength;
          const tr = [];
          let pr = 0;
          const sr = new DataView(rr);
          for (; Lr > 0;) {
            const rr = sr.getInt8(pr++);
            if (rr < 0) {
              const Kr = -rr;
              Lr -= Kr + 1;
              for (let rr = 0; rr < Kr; rr++) tr.push(sr.getUint8(pr++))
            } else {
              const Kr = rr;
              Lr -= 2;
              const Cr = sr.getUint8(pr++);
              for (let rr = 0; rr < Kr + 1; rr++) tr.push(Cr)
            }
          }
          return tr
        }(Lr)),
        pr = new Uint8Array(tr.length);
      return Dr(tr), Tr(tr, pr), new DataView(pr.buffer)
    }

    function tL(rr) {
      const Lr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
        tr = fflate.unzlibSync(Lr),
        pr = new Uint8Array(tr.length);
      return Dr(tr), Tr(tr, pr), new DataView(pr.buffer)
    }

    function pL(rr) {
      const Lr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
        tr = fflate.unzlibSync(Lr),
        pr = rr.lines * rr.channels * rr.width,
        sr = 1 == rr.type ? new Uint16Array(pr) : new Uint32Array(pr);
      let Kr = 0,
        Cr = 0;
      const br = new Array(4);
      for (let kr = 0; kr < rr.lines; kr++)
        for (let Lr = 0; Lr < rr.channels; Lr++) {
          let Lr = 0;
          switch (rr.type) {
            case 1:
              br[0] = Kr, br[1] = br[0] + rr.width, Kr = br[1] + rr.width;
              for (let pr = 0; pr < rr.width; ++pr) {
                Lr += tr[br[0]++] << 8 | tr[br[1]++], sr[Cr] = Lr, Cr++
              }
              break;
            case 2:
              br[0] = Kr, br[1] = br[0] + rr.width, br[2] = br[1] + rr.width, Kr = br[2] + rr.width;
              for (let pr = 0; pr < rr.width; ++pr) {
                Lr += tr[br[0]++] << 24 | tr[br[1]++] << 16 | tr[br[2]++] << 8, sr[Cr] = Lr, Cr++
              }
          }
        }
      return new DataView(sr.buffer)
    }

    function sL(rr) {
      const Lr = rr.viewer,
        tr = {
          value: rr.offset.value
        },
        pr = new Uint16Array(rr.width * rr.scanlineBlockSize * (rr.channels * rr.type)),
        sr = new Uint8Array(yr);
      let Kr = 0;
      const Cr = new Array(rr.channels);
      for (let Sr = 0; Sr < rr.channels; Sr++) Cr[Sr] = {}, Cr[Sr].start = Kr, Cr[Sr].end = Cr[Sr].start, Cr[Sr].nx = rr.width, Cr[Sr].ny = rr.lines, Cr[Sr].size = rr.type, Kr += Cr[Sr].nx * Cr[Sr].ny * Cr[Sr].size;
      const br = ur(Lr, tr),
        kr = ur(Lr, tr);
      if (kr >= yr) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (br <= kr)
        for (let Sr = 0; Sr < kr - br + 1; Sr++) sr[Sr + br] = fr(Lr, tr);
      const Rr = new Uint16Array(Nr),
        qr = function(rr, Lr) {
          let tr = 0;
          for (let sr = 0; sr < Nr; ++sr)(0 == sr || rr[sr >> 3] & 1 << (7 & sr)) && (Lr[tr++] = sr);
          const pr = tr - 1;
          for (; tr < Nr;) Lr[tr++] = 0;
          return pr
        }(sr, Rr),
        Br = lr(Lr, tr);
      mr(rr.array, Lr, tr, Br, pr, Kr);
      for (let Sr = 0; Sr < rr.channels; ++Sr) {
        const rr = Cr[Sr];
        for (let Lr = 0; Lr < Cr[Sr].size; ++Lr) Ur(pr, rr.start + Lr, rr.nx, rr.size, rr.ny, rr.nx * rr.size, qr)
      }! function(rr, Lr, tr) {
        for (let pr = 0; pr < tr; ++pr) Lr[pr] = rr[Lr[pr]]
      }(Rr, pr, Kr);
      let ar = 0;
      const er = new Uint8Array(pr.buffer.byteLength);
      for (let Nr = 0; Nr < rr.lines; Nr++)
        for (let Lr = 0; Lr < rr.channels; Lr++) {
          const rr = Cr[Lr],
            tr = rr.nx * rr.size,
            sr = new Uint8Array(pr.buffer, rr.end * Sr, tr * Sr);
          er.set(sr, ar), ar += tr * Sr, rr.end += tr
        }
      return new DataView(er.buffer)
    }
    var KL, CL = tr(42866);
    ! function(rr) {
      rr[rr.Float = 0] = "Float", rr[rr.HalfFloat = 1] = "HalfFloat"
    }(KL || (KL = {}));
    class bL {}
    async function kL(rr, Lr, tr, pr) {
      const sr = {
        size: 0,
        viewer: Lr,
        array: new Uint8Array(Lr.buffer),
        offset: tr,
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
        case xr.NO_COMPRESSION:
          sr.lines = 1, sr.uncompress = rL;
          break;
        case xr.RLE_COMPRESSION:
          sr.lines = 1, sr.uncompress = LL;
          break;
        case xr.ZIPS_COMPRESSION:
          sr.lines = 1, sr.uncompress = tL, await CL.j.LoadScriptAsync(bL.FFLATEUrl);
          break;
        case xr.ZIP_COMPRESSION:
          sr.lines = 16, sr.uncompress = tL, await CL.j.LoadScriptAsync(bL.FFLATEUrl);
          break;
        case xr.PIZ_COMPRESSION:
          sr.lines = 32, sr.uncompress = sL;
          break;
        case xr.PXR24_COMPRESSION:
          sr.lines = 16, sr.uncompress = pL, await CL.j.LoadScriptAsync(bL.FFLATEUrl);
          break;
        default:
          throw new Error(xr[rr.compression] + " is unsupported")
      }
      sr.scanlineBlockSize = sr.lines;
      const Kr = {};
      for (const br of rr.channels) switch (br.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Kr[br.name] = !0, sr.type = br.pixelType
      }
      let Cr = !1;
      if (Kr.R && Kr.G && Kr.B && Kr.A) sr.outputChannels = 4, sr.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Kr.R && Kr.G && Kr.B) Cr = !0, sr.outputChannels = 4, sr.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Kr.R && Kr.G) sr.outputChannels = 2, sr.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Kr.R) sr.outputChannels = 1, sr.decodeChannels = {
        R: 0
      };
      else {
        if (!Kr.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        sr.outputChannels = 1, sr.decodeChannels = {
          Y: 0
        }
      }
      if (1 === sr.type) switch (pr) {
        case KL.Float:
          sr.getter = Fr, sr.inputSize = Sr;
          break;
        case KL.HalfFloat:
          sr.getter = ur, sr.inputSize = Sr
      } else {
        if (2 !== sr.type) throw new Error("Unsupported pixelType " + sr.type + " for " + rr.compression);
        switch (pr) {
          case KL.Float:
            sr.getter = Yr, sr.inputSize = br;
            break;
          case KL.HalfFloat:
            sr.getter = ir, sr.inputSize = br
        }
      }
      sr.blockCount = sr.height / sr.scanlineBlockSize;
      for (let br = 0; br < sr.blockCount; br++) Er(Lr, tr);
      const kr = sr.width * sr.height * sr.outputChannels;
      switch (pr) {
        case KL.Float:
          sr.byteArray = new Float32Array(kr), sr.textureType = 1, Cr && sr.byteArray.fill(1, 0, kr);
          break;
        case KL.HalfFloat:
          sr.byteArray = new Uint16Array(kr), sr.textureType = 2, Cr && sr.byteArray.fill(15360, 0, kr);
          break;
        default:
          throw new Error("Unsupported type: " + pr)
      }
      let Rr = 0;
      for (const br of rr.channels) void 0 !== sr.decodeChannels[br.name] && (sr.channelLineOffsets[br.name] = Rr * sr.width), Rr += 2 * br.pixelType;
      return sr.bytesPerLine = sr.width * Rr, sr.outLineWidth = sr.width * sr.outputChannels, "INCREASING_Y" === rr.lineOrder ? sr.scanOrder = rr => rr : sr.scanOrder = rr => sr.height - 1 - rr, 4 == sr.outputChannels ? (sr.format = 5, sr.linearSpace = !0) : (sr.format = 6, sr.linearSpace = !1), sr
    }

    function SL(rr, Lr, tr, pr) {
      const sr = {
        value: 0
      };
      for (let Kr = 0; Kr < rr.height / rr.scanlineBlockSize; Kr++) {
        const Cr = cr(tr, pr) - Lr.dataWindow.yMin;
        rr.size = lr(tr, pr), rr.lines = Cr + rr.scanlineBlockSize > rr.height ? rr.height - Cr : rr.scanlineBlockSize;
        const br = rr.size < rr.lines * rr.bytesPerLine && rr.uncompress ? rr.uncompress(rr) : rL(rr);
        pr.value += rr.size;
        for (let tr = 0; tr < rr.scanlineBlockSize; tr++) {
          const pr = Kr * rr.scanlineBlockSize,
            Cr = tr + rr.scanOrder(pr);
          if (Cr >= rr.height) continue;
          const kr = tr * rr.bytesPerLine,
            Sr = (rr.height - 1 - Cr) * rr.outLineWidth;
          for (let tr = 0; tr < rr.channels; tr++) {
            const pr = Lr.channels[tr].name,
              Kr = rr.channelLineOffsets[pr],
              Cr = rr.decodeChannels[pr];
            if (void 0 !== Cr) {
              sr.value = kr + Kr;
              for (let Lr = 0; Lr < rr.width; Lr++) {
                const tr = Sr + Lr * rr.outputChannels + Cr;
                rr.byteArray && (rr.byteArray[tr] = rr.getter(br, sr))
              }
            }
          }
        }
      }
    }
    bL.DefaultOutputType = KL.HalfFloat, bL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class RL {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Lr, tr, pr, sr) {
        throw ".exr not supported in Cube."
      }
      loadData(rr, Lr, tr) {
        const sr = new DataView(rr.buffer),
          Kr = {
            value: 0
          },
          Cr = Wr(sr, Kr);
        kL(Cr, sr, Kr, bL.DefaultOutputType).then((rr => {
          SL(rr, Cr, sr, Kr);
          const pr = Cr.dataWindow.xMax - Cr.dataWindow.xMin + 1,
            br = Cr.dataWindow.yMax - Cr.dataWindow.yMin + 1;
          tr(pr, br, Lr.generateMipMaps, !1, (() => {
            const tr = Lr.zB();
            Lr.format = Cr.format, Lr.type = rr.textureType, Lr.invertY = !1, Lr._gammaSpace = !Cr.linearSpace, rr.byteArray && tr._uploadDataToTextureDirectly(Lr, rr.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((rr => {
          pr.b.Error("Failed to load EXR texture: ", rr)
        }))
      }
    }
    async function NL(rr) {
      const Lr = new DataView(rr),
        tr = {
          value: 0
        },
        sr = Wr(Lr, tr);
      try {
        const rr = await kL(sr, Lr, tr, KL.Float);
        return SL(rr, sr, Lr, tr), rr.byteArray ? {
          width: sr.dataWindow.xMax - sr.dataWindow.xMin + 1,
          height: sr.dataWindow.yMax - sr.dataWindow.yMin + 1,
          data: new Float32Array(rr.byteArray)
        } : (pr.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Kr) {
        pr.b.Error("Failed to load EXR data: ", Kr)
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