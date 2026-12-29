export const id = 382;
export const ids = [382];
export const modules = {
  55834: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ReadExrDataAsync: () => de,
      _ExrTextureLoader: () => Ye
    });
    var Xk = Ck(44041),
      Sk = Ck(44162),
      Tk = Ck(44249);
    const wk = 4,
      ik = 4,
      Gk = 1,
      Vk = 2,
      Yk = 8,
      dk = 65536,
      uk = dk >> 3,
      Kk = 14,
      Qk = 65537,
      Jk = 1 << Kk,
      Pk = Jk - 1,
      xk = 59,
      ck = 63,
      Ak = 2 + ck - xk;
    var yk, Uk;

    function Rk(kk, ek) {
      const Ck = new Uint8Array(kk);
      let Xk = 0;
      for (; 0 != Ck[ek.value + Xk];) Xk += 1;
      const Sk = (new TextDecoder).decode(Ck.slice(ek.value, ek.value + Xk));
      return ek.value = ek.value + Xk + 1, Sk
    }

    function lk(kk, ek) {
      const Ck = kk.getInt32(ek.value, !0);
      return ek.value += wk, Ck
    }

    function pk(kk, ek) {
      const Ck = kk.getUint32(ek.value, !0);
      return ek.value += wk, Ck
    }

    function nk(kk, ek) {
      const Ck = kk.getUint8(ek.value);
      return ek.value += Gk, Ck
    }

    function fk(kk, ek) {
      const Ck = kk.getUint16(ek.value, !0);
      return ek.value += Vk, Ck
    }

    function Zk(kk, ek) {
      const Ck = kk[ek.value];
      return ek.value += Gk, Ck
    }

    function ak(kk, ek) {
      let Ck;
      return Ck = "getBigInt64" in DataView.prototype ? Number(kk.getBigInt64(ek.value, !0)) : kk.getUint32(ek.value + 4, !0) + Number(kk.getUint32(ek.value, !0) << 32), ek.value += Yk, Ck
    }

    function qk(kk, ek) {
      const Ck = kk.getFloat32(ek.value, !0);
      return ek.value += ik, Ck
    }

    function bk(kk, ek) {
      return (0, Tk.b)(fk(kk, ek))
    }

    function rk(kk, ek) {
      return (0, Tk.f)((0, Sk.b)(qk(kk, ek), -Tk.e, Tk.e))
    }

    function Mk(kk, ek, Ck, Xk) {
      switch (Ck) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(kk, ek, Ck) {
            const Xk = (new TextDecoder).decode(new Uint8Array(kk).slice(ek.value, ek.value + Ck));
            return ek.value = ek.value + Ck, Xk
          }(kk.buffer, ek, Xk);
        case "chlist":
          return function(kk, ek, Ck) {
            const Xk = ek.value,
              Sk = [];
            for (; ek.value < Xk + Ck - 1;) {
              const Ck = Rk(kk.buffer, ek),
                Xk = lk(kk, ek),
                Tk = nk(kk, ek);
              ek.value += 3;
              const wk = lk(kk, ek),
                ik = lk(kk, ek);
              Sk.push({
                name: Ck,
                pixelType: Xk,
                pLinear: Tk,
                xSampling: wk,
                ySampling: ik
              })
            }
            return ek.value += 1, Sk
          }(kk, ek, Xk);
        case "chromaticities":
          return function(kk, ek) {
            return {
              redX: qk(kk, ek),
              redY: qk(kk, ek),
              greenX: qk(kk, ek),
              greenY: qk(kk, ek),
              blueX: qk(kk, ek),
              blueY: qk(kk, ek),
              whiteX: qk(kk, ek),
              whiteY: qk(kk, ek)
            }
          }(kk, ek);
        case "compression":
          return function(kk, ek) {
            return nk(kk, ek)
          }(kk, ek);
        case "box2i":
          return function(kk, ek) {
            return {
              xMin: lk(kk, ek),
              yMin: lk(kk, ek),
              xMax: lk(kk, ek),
              yMax: lk(kk, ek)
            }
          }(kk, ek);
        case "lineOrder":
          return function(kk, ek) {
            const Ck = nk(kk, ek);
            return Uk[Ck]
          }(kk, ek);
        case "float":
          return qk(kk, ek);
        case "v2f":
          return function(kk, ek) {
            return [qk(kk, ek), qk(kk, ek)]
          }(kk, ek);
        case "v3f":
          return function(kk, ek) {
            return [qk(kk, ek), qk(kk, ek), qk(kk, ek)]
          }(kk, ek);
        case "int":
          return lk(kk, ek);
        case "rational":
          return function(kk, ek) {
            return [lk(kk, ek), pk(kk, ek)]
          }(kk, ek);
        case "timecode":
          return function(kk, ek) {
            return [pk(kk, ek), pk(kk, ek)]
          }(kk, ek);
        case "preview":
          return ek.value += Xk, "skipped";
        default:
          return void(ek.value += Xk)
      }
    }

    function jk(kk) {
      for (let ek = 1; ek < kk.length; ek++) {
        const Ck = kk[ek - 1] + kk[ek] - 128;
        kk[ek] = Ck
      }
    }

    function Lk(kk, ek) {
      let Ck = 0,
        Xk = Math.floor((kk.length + 1) / 2),
        Sk = 0;
      const Tk = kk.length - 1;
      for (; !(Sk > Tk) && (ek[Sk++] = kk[Ck++], !(Sk > Tk));) ek[Sk++] = kk[Xk++]
    }! function(kk) {
      kk[kk.NO_COMPRESSION = 0] = "NO_COMPRESSION", kk[kk.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", kk[kk.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", kk[kk.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", kk[kk.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", kk[kk.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(yk || (yk = {})),
    function(kk) {
      kk[kk.INCREASING_Y = 0] = "INCREASING_Y", kk[kk.DECREASING_Y = 1] = "DECREASING_Y"
    }(Uk || (Uk = {}));
    const zk = 20000630;

    function hk(kk, ek) {
      if (kk.getUint32(0, !0) != zk) throw new Error("Incorrect OpenEXR format");
      const Ck = kk.getUint8(4),
        Sk = kk.getUint8(5),
        Tk = {
          singleTile: !!(2 & Sk),
          longName: !!(4 & Sk),
          deepFormat: !!(8 & Sk),
          multiPart: !!(16 & Sk)
        };
      ek.value = 8;
      const wk = {};
      let ik = !0;
      for (; ik;) {
        const Ck = Rk(kk.buffer, ek);
        if (Ck) {
          const Sk = Rk(kk.buffer, ek),
            Tk = Mk(kk, ek, Sk, pk(kk, ek));
          void 0 === Tk ? Xk.c.Warn(`Unknown header attribute type ${Sk}'.`) : wk[Ck] = Tk
        } else ik = !1
      }
      if (0 != (-5 & Sk)) throw new Error("Unsupported file format");
      return {
        version: Ck,
        spec: Tk,
        ...wk
      }
    }
    const Dk = 32768,
      Ek = 65535;

    function sk(kk, ek, Ck, Xk, Sk) {
      for (; Ck < kk;) ek = ek << 8 | Zk(Xk, Sk), Ck += 8;
      return {
        l: ek >> (Ck -= kk) & (1 << kk) - 1,
        c: ek,
        lc: Ck
      }
    }

    function Ik(kk, ek, Ck, Xk) {
      return {
        c: kk = kk << 8 | Zk(Ck, Xk),
        lc: ek += 8
      }
    }

    function tk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
      if (kk == ek) {
        if (Xk < 8) {
          const kk = Ik(Ck, Xk, Sk, Tk);
          Ck = kk.c, Xk = kk.lc
        }
        let kk = Ck >> (Xk -= 8);
        if (kk = new Uint8Array([kk])[0], ik.value + kk > Gk) return null;
        const ek = wk[ik.value - 1];
        for (; kk-- > 0;) wk[ik.value++] = ek
      } else {
        if (!(ik.value < Gk)) return null;
        wk[ik.value++] = kk
      }
      return {
        c: Ck,
        lc: Xk
      }
    }
    const Wk = new Array(59);

    function Hk(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = ek;
      let ik = 0,
        Gk = 0;
      for (; Xk <= Sk; Xk++) {
        if (wk.value - ek.value > Ck) return;
        let Vk = sk(6, ik, Gk, kk, wk);
        const Yk = Vk.l;
        if (ik = Vk.c, Gk = Vk.lc, Tk[Xk] = Yk, Yk == ck) {
          if (wk.value - ek.value > Ck) throw new Error("Error in HufUnpackEncTable");
          Vk = sk(8, ik, Gk, kk, wk);
          let Yk = Vk.l + Ak;
          if (ik = Vk.c, Gk = Vk.lc, Xk + Yk > Sk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Yk--;) Tk[Xk++] = 0;
          Xk--
        } else if (Yk >= xk) {
          let kk = Yk - xk + 2;
          if (Xk + kk > Sk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; kk--;) Tk[Xk++] = 0;
          Xk--
        }
      }! function(kk) {
        for (let Ck = 0; Ck <= 58; ++Ck) Wk[Ck] = 0;
        for (let Ck = 0; Ck < Qk; ++Ck) Wk[kk[Ck]] += 1;
        let ek = 0;
        for (let Ck = 58; Ck > 0; --Ck) {
          const kk = ek + Wk[Ck] >> 1;
          Wk[Ck] = ek, ek = kk
        }
        for (let Ck = 0; Ck < Qk; ++Ck) {
          const ek = kk[Ck];
          ek > 0 && (kk[Ck] = ek | Wk[ek]++ << 6)
        }
      }(Tk)
    }

    function vk(kk) {
      return 63 & kk
    }

    function mk(kk) {
      return kk >> 6
    }

    function Ok(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = Ck.value,
        ik = pk(ek, Ck),
        Gk = pk(ek, Ck);
      Ck.value += 4;
      const Vk = pk(ek, Ck);
      if (Ck.value += 4, ik < 0 || ik >= Qk || Gk < 0 || Gk >= Qk) throw new Error("Wrong HUF_ENCSIZE");
      const Yk = new Array(Qk),
        dk = new Array(Jk);
      ! function(kk) {
        for (let ek = 0; ek < Jk; ek++) kk[ek] = {}, kk[ek].len = 0, kk[ek].lit = 0, kk[ek].p = null
      }(dk);
      if (Hk(kk, Ck, Xk - (Ck.value - wk), ik, Gk, Yk), Vk > 8 * (Xk - (Ck.value - wk))) throw new Error("Wrong hufUncompress");
      ! function(kk, ek, Ck, Xk) {
        for (; ek <= Ck; ek++) {
          const Ck = mk(kk[ek]),
            Sk = vk(kk[ek]);
          if (Ck >> Sk) throw new Error("Invalid table entry");
          if (Sk > Kk) {
            const kk = Xk[Ck >> Sk - Kk];
            if (kk.len) throw new Error("Invalid table entry");
            if (kk.lit++, kk.p) {
              const ek = kk.p;
              kk.p = new Array(kk.lit);
              for (let Ck = 0; Ck < kk.lit - 1; ++Ck) kk.p[Ck] = ek[Ck]
            } else kk.p = new Array(1);
            kk.p[kk.lit - 1] = ek
          } else if (Sk) {
            let kk = 0;
            for (let Tk = 1 << Kk - Sk; Tk > 0; Tk--) {
              const Tk = Xk[(Ck << Kk - Sk) + kk];
              if (Tk.len || Tk.p) throw new Error("Invalid table entry");
              Tk.len = Sk, Tk.lit = ek, kk++
            }
          }
        }
      }(Yk, ik, Gk, dk),
      function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        let Vk = 0,
          Yk = 0;
        const dk = wk,
          uk = Math.trunc(Xk.value + (Sk + 7) / 8);
        for (; Xk.value < uk;) {
          let Sk = Ik(Vk, Yk, Ck, Xk);
          for (Vk = Sk.c, Yk = Sk.lc; Yk >= Kk;) {
            const wk = ek[Vk >> Yk - Kk & Pk];
            if (wk.len) {
              Yk -= wk.len;
              const kk = tk(wk.lit, Tk, Vk, Yk, Ck, Xk, ik, Gk, dk);
              kk && (Vk = kk.c, Yk = kk.lc)
            } else {
              if (!wk.p) throw new Error("hufDecode issues");
              let ek;
              for (ek = 0; ek < wk.lit; ek++) {
                const Kk = vk(kk[wk.p[ek]]);
                for (; Yk < Kk && Xk.value < uk;) Sk = Ik(Vk, Yk, Ck, Xk), Vk = Sk.c, Yk = Sk.lc;
                if (Yk >= Kk && mk(kk[wk.p[ek]]) == (Vk >> Yk - Kk & (1 << Kk) - 1)) {
                  Yk -= Kk;
                  const kk = tk(wk.p[ek], Tk, Vk, Yk, Ck, Xk, ik, Gk, dk);
                  kk && (Vk = kk.c, Yk = kk.lc);
                  break
                }
              }
              if (ek == wk.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Qk = 8 - Sk & 7;
        for (Vk >>= Qk, Yk -= Qk; Yk > 0;) {
          const kk = ek[Vk << Kk - Yk & Pk];
          if (!kk.len) throw new Error("HufDecode issues");
          {
            Yk -= kk.len;
            const ek = tk(kk.lit, Tk, Vk, Yk, Ck, Xk, ik, Gk, dk);
            ek && (Vk = ek.c, Yk = ek.lc)
          }
        }
      }(Yk, dk, kk, Ck, Vk, Gk, Tk, Sk, {
        value: 0
      })
    }

    function gk(kk) {
      return 65535 & kk
    }

    function Nk(kk) {
      const ek = gk(kk);
      return ek > 32767 ? ek - 65536 : ek
    }

    function Bk(kk, ek) {
      const Ck = Nk(kk),
        Xk = Nk(ek),
        Sk = Ck + (1 & Xk) + (Xk >> 1);
      return {
        a: Sk,
        b: Sk - Xk
      }
    }

    function Fk(kk, ek) {
      const Ck = gk(kk),
        Xk = gk(ek),
        Sk = Ck - (Xk >> 1) & Ek;
      return {
        a: Xk + Sk - Dk & Ek,
        b: Sk
      }
    }

    function ke(kk, ek, Ck, Xk, Sk, Tk, wk) {
      const ik = wk < 16384,
        Gk = Ck > Sk ? Sk : Ck;
      let Vk, Yk, dk = 1;
      for (; dk <= Gk;) dk <<= 1;
      for (dk >>= 1, Vk = dk, dk >>= 1; dk >= 1;) {
        Yk = 0;
        const wk = Yk + Tk * (Sk - Vk),
          Gk = Tk * dk,
          uk = Tk * Vk,
          Kk = Xk * dk,
          Qk = Xk * Vk;
        let Jk, Pk, xk, ck;
        for (; Yk <= wk; Yk += uk) {
          let Sk = Yk;
          const Tk = Yk + Xk * (Ck - Vk);
          for (; Sk <= Tk; Sk += Qk) {
            const Ck = Sk + Kk,
              Xk = Sk + Gk,
              Tk = Xk + Kk;
            if (ik) {
              let wk = Bk(kk[Sk + ek], kk[Xk + ek]);
              Jk = wk.a, xk = wk.b, wk = Bk(kk[Ck + ek], kk[Tk + ek]), Pk = wk.a, ck = wk.b, wk = Bk(Jk, Pk), kk[Sk + ek] = wk.a, kk[Ck + ek] = wk.b, wk = Bk(xk, ck), kk[Xk + ek] = wk.a, kk[Tk + ek] = wk.b
            } else {
              let wk = Fk(kk[Sk + ek], kk[Xk + ek]);
              Jk = wk.a, xk = wk.b, wk = Fk(kk[Ck + ek], kk[Tk + ek]), Pk = wk.a, ck = wk.b, wk = Fk(Jk, Pk), kk[Sk + ek] = wk.a, kk[Ck + ek] = wk.b, wk = Fk(xk, ck), kk[Xk + ek] = wk.a, kk[Tk + ek] = wk.b
            }
          }
          if (Ck & dk) {
            const Ck = Sk + Gk;
            let Xk;
            Xk = ik ? Bk(kk[Sk + ek], kk[Ck + ek]) : Fk(kk[Sk + ek], kk[Ck + ek]), Jk = Xk.a, kk[Ck + ek] = Xk.b, kk[Sk + ek] = Jk
          }
        }
        if (Sk & dk) {
          let Sk = Yk;
          const Tk = Yk + Xk * (Ck - Vk);
          for (; Sk <= Tk; Sk += Qk) {
            const Ck = Sk + Kk;
            let Xk;
            Xk = ik ? Bk(kk[Sk + ek], kk[Ck + ek]) : Fk(kk[Sk + ek], kk[Ck + ek]), Jk = Xk.a, kk[Ck + ek] = Xk.b, kk[Sk + ek] = Jk
          }
        }
        Vk = dk, dk >>= 1
      }
      return Yk
    }

    function ee(kk) {
      return new DataView(kk.array.buffer, kk.offset.value, kk.size)
    }

    function Ce(kk) {
      const ek = kk.viewer.buffer.slice(kk.offset.value, kk.offset.value + kk.size),
        Ck = new Uint8Array(function(kk) {
          let ek = kk.byteLength;
          const Ck = [];
          let Xk = 0;
          const Sk = new DataView(kk);
          for (; ek > 0;) {
            const kk = Sk.getInt8(Xk++);
            if (kk < 0) {
              const Tk = -kk;
              ek -= Tk + 1;
              for (let kk = 0; kk < Tk; kk++) Ck.push(Sk.getUint8(Xk++))
            } else {
              const Tk = kk;
              ek -= 2;
              const wk = Sk.getUint8(Xk++);
              for (let kk = 0; kk < Tk + 1; kk++) Ck.push(wk)
            }
          }
          return Ck
        }(ek)),
        Xk = new Uint8Array(Ck.length);
      return jk(Ck), Lk(Ck, Xk), new DataView(Xk.buffer)
    }

    function Xe(kk) {
      const ek = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        Ck = fflate.unzlibSync(ek),
        Xk = new Uint8Array(Ck.length);
      return jk(Ck), Lk(Ck, Xk), new DataView(Xk.buffer)
    }

    function Se(kk) {
      const ek = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        Ck = fflate.unzlibSync(ek),
        Xk = kk.lines * kk.channels * kk.width,
        Sk = 1 == kk.type ? new Uint16Array(Xk) : new Uint32Array(Xk);
      let Tk = 0,
        wk = 0;
      const ik = new Array(4);
      for (let Gk = 0; Gk < kk.lines; Gk++)
        for (let ek = 0; ek < kk.channels; ek++) {
          let ek = 0;
          switch (kk.type) {
            case 1:
              ik[0] = Tk, ik[1] = ik[0] + kk.width, Tk = ik[1] + kk.width;
              for (let Xk = 0; Xk < kk.width; ++Xk) {
                ek += Ck[ik[0]++] << 8 | Ck[ik[1]++], Sk[wk] = ek, wk++
              }
              break;
            case 2:
              ik[0] = Tk, ik[1] = ik[0] + kk.width, ik[2] = ik[1] + kk.width, Tk = ik[2] + kk.width;
              for (let Xk = 0; Xk < kk.width; ++Xk) {
                ek += Ck[ik[0]++] << 24 | Ck[ik[1]++] << 16 | Ck[ik[2]++] << 8, Sk[wk] = ek, wk++
              }
          }
        }
      return new DataView(Sk.buffer)
    }

    function oe(kk) {
      const ek = kk.viewer,
        Ck = {
          value: kk.offset.value
        },
        Xk = new Uint16Array(kk.width * kk.scanlineBlockSize * (kk.channels * kk.type)),
        Sk = new Uint8Array(uk);
      let Tk = 0;
      const wk = new Array(kk.channels);
      for (let Vk = 0; Vk < kk.channels; Vk++) wk[Vk] = {}, wk[Vk].start = Tk, wk[Vk].end = wk[Vk].start, wk[Vk].nx = kk.width, wk[Vk].ny = kk.lines, wk[Vk].size = kk.type, Tk += wk[Vk].nx * wk[Vk].ny * wk[Vk].size;
      const ik = fk(ek, Ck),
        Gk = fk(ek, Ck);
      if (Gk >= uk) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (ik <= Gk)
        for (let Vk = 0; Vk < Gk - ik + 1; Vk++) Sk[Vk + ik] = nk(ek, Ck);
      const Yk = new Uint16Array(dk),
        Kk = function(kk, ek) {
          let Ck = 0;
          for (let Sk = 0; Sk < dk; ++Sk)(0 == Sk || kk[Sk >> 3] & 1 << (7 & Sk)) && (ek[Ck++] = Sk);
          const Xk = Ck - 1;
          for (; Ck < dk;) ek[Ck++] = 0;
          return Xk
        }(Sk, Yk),
        Qk = pk(ek, Ck);
      Ok(kk.array, ek, Ck, Qk, Xk, Tk);
      for (let Vk = 0; Vk < kk.channels; ++Vk) {
        const kk = wk[Vk];
        for (let ek = 0; ek < wk[Vk].size; ++ek) ke(Xk, kk.start + ek, kk.nx, kk.size, kk.ny, kk.nx * kk.size, Kk)
      }! function(kk, ek, Ck) {
        for (let Xk = 0; Xk < Ck; ++Xk) ek[Xk] = kk[ek[Xk]]
      }(Yk, Xk, Tk);
      let Jk = 0;
      const Pk = new Uint8Array(Xk.buffer.byteLength);
      for (let dk = 0; dk < kk.lines; dk++)
        for (let ek = 0; ek < kk.channels; ek++) {
          const kk = wk[ek],
            Ck = kk.nx * kk.size,
            Sk = new Uint8Array(Xk.buffer, kk.end * Vk, Ck * Vk);
          Pk.set(Sk, Jk), Jk += Ck * Vk, kk.end += Ck
        }
      return new DataView(Pk.buffer)
    }
    var Te, we = Ck(44267);
    ! function(kk) {
      kk[kk.Float = 0] = "Float", kk[kk.HalfFloat = 1] = "HalfFloat"
    }(Te || (Te = {}));
    class ie {}
    async function Ge(kk, ek, Ck, Xk) {
      const Sk = {
        size: 0,
        viewer: ek,
        array: new Uint8Array(ek.buffer),
        offset: Ck,
        width: kk.dataWindow.xMax - kk.dataWindow.xMin + 1,
        height: kk.dataWindow.yMax - kk.dataWindow.yMin + 1,
        channels: kk.channels.length,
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
      switch (kk.compression) {
        case yk.NO_COMPRESSION:
          Sk.lines = 1, Sk.uncompress = ee;
          break;
        case yk.RLE_COMPRESSION:
          Sk.lines = 1, Sk.uncompress = Ce;
          break;
        case yk.ZIPS_COMPRESSION:
          Sk.lines = 1, Sk.uncompress = Xe, await we.g.LoadScriptAsync(ie.FFLATEUrl);
          break;
        case yk.ZIP_COMPRESSION:
          Sk.lines = 16, Sk.uncompress = Xe, await we.g.LoadScriptAsync(ie.FFLATEUrl);
          break;
        case yk.PIZ_COMPRESSION:
          Sk.lines = 32, Sk.uncompress = oe;
          break;
        case yk.PXR24_COMPRESSION:
          Sk.lines = 16, Sk.uncompress = Se, await we.g.LoadScriptAsync(ie.FFLATEUrl);
          break;
        default:
          throw new Error(yk[kk.compression] + " is unsupported")
      }
      Sk.scanlineBlockSize = Sk.lines;
      const Tk = {};
      for (const ik of kk.channels) switch (ik.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Tk[ik.name] = !0, Sk.type = ik.pixelType
      }
      let wk = !1;
      if (Tk.R && Tk.G && Tk.B && Tk.A) Sk.outputChannels = 4, Sk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Tk.R && Tk.G && Tk.B) wk = !0, Sk.outputChannels = 4, Sk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Tk.R && Tk.G) Sk.outputChannels = 2, Sk.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Tk.R) Sk.outputChannels = 1, Sk.decodeChannels = {
        R: 0
      };
      else {
        if (!Tk.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Sk.outputChannels = 1, Sk.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Sk.type) switch (Xk) {
        case Te.Float:
          Sk.getter = bk, Sk.inputSize = Vk;
          break;
        case Te.HalfFloat:
          Sk.getter = fk, Sk.inputSize = Vk
      } else {
        if (2 !== Sk.type) throw new Error("Unsupported pixelType " + Sk.type + " for " + kk.compression);
        switch (Xk) {
          case Te.Float:
            Sk.getter = qk, Sk.inputSize = ik;
            break;
          case Te.HalfFloat:
            Sk.getter = rk, Sk.inputSize = ik
        }
      }
      Sk.blockCount = Sk.height / Sk.scanlineBlockSize;
      for (let ik = 0; ik < Sk.blockCount; ik++) ak(ek, Ck);
      const Gk = Sk.width * Sk.height * Sk.outputChannels;
      switch (Xk) {
        case Te.Float:
          Sk.byteArray = new Float32Array(Gk), Sk.textureType = 1, wk && Sk.byteArray.fill(1, 0, Gk);
          break;
        case Te.HalfFloat:
          Sk.byteArray = new Uint16Array(Gk), Sk.textureType = 2, wk && Sk.byteArray.fill(15360, 0, Gk);
          break;
        default:
          throw new Error("Unsupported type: " + Xk)
      }
      let Yk = 0;
      for (const ik of kk.channels) void 0 !== Sk.decodeChannels[ik.name] && (Sk.channelLineOffsets[ik.name] = Yk * Sk.width), Yk += 2 * ik.pixelType;
      return Sk.bytesPerLine = Sk.width * Yk, Sk.outLineWidth = Sk.width * Sk.outputChannels, "INCREASING_Y" === kk.lineOrder ? Sk.scanOrder = kk => kk : Sk.scanOrder = kk => Sk.height - 1 - kk, 4 == Sk.outputChannels ? (Sk.format = 5, Sk.linearSpace = !0) : (Sk.format = 6, Sk.linearSpace = !1), Sk
    }

    function Ve(kk, ek, Ck, Xk) {
      const Sk = {
        value: 0
      };
      for (let Tk = 0; Tk < kk.height / kk.scanlineBlockSize; Tk++) {
        const wk = lk(Ck, Xk) - ek.dataWindow.yMin;
        kk.size = pk(Ck, Xk), kk.lines = wk + kk.scanlineBlockSize > kk.height ? kk.height - wk : kk.scanlineBlockSize;
        const ik = kk.size < kk.lines * kk.bytesPerLine && kk.uncompress ? kk.uncompress(kk) : ee(kk);
        Xk.value += kk.size;
        for (let Ck = 0; Ck < kk.scanlineBlockSize; Ck++) {
          const Xk = Tk * kk.scanlineBlockSize,
            wk = Ck + kk.scanOrder(Xk);
          if (wk >= kk.height) continue;
          const Gk = Ck * kk.bytesPerLine,
            Vk = (kk.height - 1 - wk) * kk.outLineWidth;
          for (let Ck = 0; Ck < kk.channels; Ck++) {
            const Xk = ek.channels[Ck].name,
              Tk = kk.channelLineOffsets[Xk],
              wk = kk.decodeChannels[Xk];
            if (void 0 !== wk) {
              Sk.value = Gk + Tk;
              for (let ek = 0; ek < kk.width; ek++) {
                const Ck = Vk + ek * kk.outputChannels + wk;
                kk.byteArray && (kk.byteArray[Ck] = kk.getter(ik, Sk))
              }
            }
          }
        }
      }
    }
    ie.DefaultOutputType = Te.HalfFloat, ie.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Ye {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, ek, Ck, Xk, Sk) {
        throw ".exr not supported in Cube."
      }
      loadData(kk, ek, Ck) {
        const Sk = new DataView(kk.buffer),
          Tk = {
            value: 0
          },
          wk = hk(Sk, Tk);
        Ge(wk, Sk, Tk, ie.DefaultOutputType).then((kk => {
          Ve(kk, wk, Sk, Tk);
          const Xk = wk.dataWindow.xMax - wk.dataWindow.xMin + 1,
            ik = wk.dataWindow.yMax - wk.dataWindow.yMin + 1;
          Ck(Xk, ik, ek.generateMipMaps, !1, (() => {
            const Ck = ek.xJ();
            ek.format = wk.format, ek.type = kk.textureType, ek.invertY = !1, ek._gammaSpace = !wk.linearSpace, kk.byteArray && Ck._uploadDataToTextureDirectly(ek, kk.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((kk => {
          Xk.c.Error("Failed to load EXR texture: ", kk)
        }))
      }
    }
    async function de(kk) {
      const ek = new DataView(kk),
        Ck = {
          value: 0
        },
        Sk = hk(ek, Ck);
      try {
        const kk = await Ge(Sk, ek, Ck, Te.Float);
        return Ve(kk, Sk, ek, Ck), kk.byteArray ? {
          width: Sk.dataWindow.xMax - Sk.dataWindow.xMin + 1,
          height: Sk.dataWindow.yMax - Sk.dataWindow.yMin + 1,
          data: new Float32Array(kk.byteArray)
        } : (Xk.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Tk) {
        Xk.c.Error("Failed to load EXR data: ", Tk)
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
for (const kk in modules) Object.freeze(modules[kk]);