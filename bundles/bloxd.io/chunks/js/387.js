export const id = 387;
export const ids = [387];
export const modules = {
  55921: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ReadExrDataAsync: () => CR,
      _ExrTextureLoader: () => AR
    });
    var rk = jk(43185),
      Yk = jk(43326),
      Qk = jk(43400);
    const wk = 4,
      Tk = 4,
      ck = 1,
      yk = 2,
      Uk = 8,
      Ak = 65536,
      Ck = Ak >> 3,
      Ek = 14,
      Gk = 65537,
      Lk = 1 << Ek,
      Dk = Lk - 1,
      bk = 59,
      Bk = 63,
      Ik = 2 + Bk - bk;
    var dk, lk;

    function Sk(kk, Rk) {
      const jk = new Uint8Array(kk);
      let rk = 0;
      for (; 0 != jk[Rk.value + rk];) rk += 1;
      const Yk = (new TextDecoder).decode(jk.slice(Rk.value, Rk.value + rk));
      return Rk.value = Rk.value + rk + 1, Yk
    }

    function qk(kk, Rk) {
      const jk = kk.getInt32(Rk.value, !0);
      return Rk.value += wk, jk
    }

    function nk(kk, Rk) {
      const jk = kk.getUint32(Rk.value, !0);
      return Rk.value += wk, jk
    }

    function Kk(kk, Rk) {
      const jk = kk.getUint8(Rk.value);
      return Rk.value += ck, jk
    }

    function ak(kk, Rk) {
      const jk = kk.getUint16(Rk.value, !0);
      return Rk.value += yk, jk
    }

    function pk(kk, Rk) {
      const jk = kk[Rk.value];
      return Rk.value += ck, jk
    }

    function zk(kk, Rk) {
      let jk;
      return jk = "getBigInt64" in DataView.prototype ? Number(kk.getBigInt64(Rk.value, !0)) : kk.getUint32(Rk.value + 4, !0) + Number(kk.getUint32(Rk.value, !0) << 32), Rk.value += Uk, jk
    }

    function Fk(kk, Rk) {
      const jk = kk.getFloat32(Rk.value, !0);
      return Rk.value += Tk, jk
    }

    function Hk(kk, Rk) {
      return (0, Qk.e)(ak(kk, Rk))
    }

    function Zk(kk, Rk) {
      return (0, Qk.k)((0, Yk.d)(Fk(kk, Rk), -Qk.i, Qk.i))
    }

    function tk(kk, Rk, jk, rk) {
      switch (jk) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(kk, Rk, jk) {
            const rk = (new TextDecoder).decode(new Uint8Array(kk).slice(Rk.value, Rk.value + jk));
            return Rk.value = Rk.value + jk, rk
          }(kk.buffer, Rk, rk);
        case "chlist":
          return function(kk, Rk, jk) {
            const rk = Rk.value,
              Yk = [];
            for (; Rk.value < rk + jk - 1;) {
              const jk = Sk(kk.buffer, Rk),
                rk = qk(kk, Rk),
                Qk = Kk(kk, Rk);
              Rk.value += 3;
              const wk = qk(kk, Rk),
                Tk = qk(kk, Rk);
              Yk.push({
                name: jk,
                pixelType: rk,
                pLinear: Qk,
                xSampling: wk,
                ySampling: Tk
              })
            }
            return Rk.value += 1, Yk
          }(kk, Rk, rk);
        case "chromaticities":
          return function(kk, Rk) {
            return {
              redX: Fk(kk, Rk),
              redY: Fk(kk, Rk),
              greenX: Fk(kk, Rk),
              greenY: Fk(kk, Rk),
              blueX: Fk(kk, Rk),
              blueY: Fk(kk, Rk),
              whiteX: Fk(kk, Rk),
              whiteY: Fk(kk, Rk)
            }
          }(kk, Rk);
        case "compression":
          return function(kk, Rk) {
            return Kk(kk, Rk)
          }(kk, Rk);
        case "box2i":
          return function(kk, Rk) {
            return {
              xMin: qk(kk, Rk),
              yMin: qk(kk, Rk),
              xMax: qk(kk, Rk),
              yMax: qk(kk, Rk)
            }
          }(kk, Rk);
        case "lineOrder":
          return function(kk, Rk) {
            const jk = Kk(kk, Rk);
            return lk[jk]
          }(kk, Rk);
        case "float":
          return Fk(kk, Rk);
        case "v2f":
          return function(kk, Rk) {
            return [Fk(kk, Rk), Fk(kk, Rk)]
          }(kk, Rk);
        case "v3f":
          return function(kk, Rk) {
            return [Fk(kk, Rk), Fk(kk, Rk), Fk(kk, Rk)]
          }(kk, Rk);
        case "int":
          return qk(kk, Rk);
        case "rational":
          return function(kk, Rk) {
            return [qk(kk, Rk), nk(kk, Rk)]
          }(kk, Rk);
        case "timecode":
          return function(kk, Rk) {
            return [nk(kk, Rk), nk(kk, Rk)]
          }(kk, Rk);
        case "preview":
          return Rk.value += rk, "skipped";
        default:
          return void(Rk.value += rk)
      }
    }

    function Xk(kk) {
      for (let Rk = 1; Rk < kk.length; Rk++) {
        const jk = kk[Rk - 1] + kk[Rk] - 128;
        kk[Rk] = jk
      }
    }

    function xk(kk, Rk) {
      let jk = 0,
        rk = Math.floor((kk.length + 1) / 2),
        Yk = 0;
      const Qk = kk.length - 1;
      for (; !(Yk > Qk) && (Rk[Yk++] = kk[jk++], !(Yk > Qk));) Rk[Yk++] = kk[rk++]
    }! function(kk) {
      kk[kk.NO_COMPRESSION = 0] = "NO_COMPRESSION", kk[kk.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", kk[kk.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", kk[kk.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", kk[kk.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", kk[kk.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(dk || (dk = {})),
    function(kk) {
      kk[kk.INCREASING_Y = 0] = "INCREASING_Y", kk[kk.DECREASING_Y = 1] = "DECREASING_Y"
    }(lk || (lk = {}));
    const Jk = 20000630;

    function Nk(kk, Rk) {
      if (kk.getUint32(0, !0) != Jk) throw new Error("Incorrect OpenEXR format");
      const jk = kk.getUint8(4),
        Yk = kk.getUint8(5),
        Qk = {
          singleTile: !!(2 & Yk),
          longName: !!(4 & Yk),
          deepFormat: !!(8 & Yk),
          multiPart: !!(16 & Yk)
        };
      Rk.value = 8;
      const wk = {};
      let Tk = !0;
      for (; Tk;) {
        const jk = Sk(kk.buffer, Rk);
        if (jk) {
          const Yk = Sk(kk.buffer, Rk),
            Qk = tk(kk, Rk, Yk, nk(kk, Rk));
          void 0 === Qk ? rk.b.Warn(`Unknown header attribute type ${Yk}'.`) : wk[jk] = Qk
        } else Tk = !1
      }
      if (0 != (-5 & Yk)) throw new Error("Unsupported file format");
      return {
        version: jk,
        spec: Qk,
        ...wk
      }
    }
    const vk = 32768,
      fk = 65535;

    function ik(kk, Rk, jk, rk, Yk) {
      for (; jk < kk;) Rk = Rk << 8 | pk(rk, Yk), jk += 8;
      return {
        l: Rk >> (jk -= kk) & (1 << kk) - 1,
        c: Rk,
        lc: jk
      }
    }

    function Vk(kk, Rk, jk, rk) {
      return {
        c: kk = kk << 8 | pk(jk, rk),
        lc: Rk += 8
      }
    }

    function sk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
      if (kk == Rk) {
        if (rk < 8) {
          const kk = Vk(jk, rk, Yk, Qk);
          jk = kk.c, rk = kk.lc
        }
        let kk = jk >> (rk -= 8);
        if (kk = new Uint8Array([kk])[0], Tk.value + kk > ck) return null;
        const Rk = wk[Tk.value - 1];
        for (; kk-- > 0;) wk[Tk.value++] = Rk
      } else {
        if (!(Tk.value < ck)) return null;
        wk[Tk.value++] = kk
      }
      return {
        c: jk,
        lc: rk
      }
    }
    const uk = new Array(59);

    function Pk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = Rk;
      let Tk = 0,
        ck = 0;
      for (; rk <= Yk; rk++) {
        if (wk.value - Rk.value > jk) return;
        let yk = ik(6, Tk, ck, kk, wk);
        const Uk = yk.l;
        if (Tk = yk.c, ck = yk.lc, Qk[rk] = Uk, Uk == Bk) {
          if (wk.value - Rk.value > jk) throw new Error("Error in HufUnpackEncTable");
          yk = ik(8, Tk, ck, kk, wk);
          let Uk = yk.l + Ik;
          if (Tk = yk.c, ck = yk.lc, rk + Uk > Yk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Uk--;) Qk[rk++] = 0;
          rk--
        } else if (Uk >= bk) {
          let kk = Uk - bk + 2;
          if (rk + kk > Yk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; kk--;) Qk[rk++] = 0;
          rk--
        }
      }! function(kk) {
        for (let jk = 0; jk <= 58; ++jk) uk[jk] = 0;
        for (let jk = 0; jk < Gk; ++jk) uk[kk[jk]] += 1;
        let Rk = 0;
        for (let jk = 58; jk > 0; --jk) {
          const kk = Rk + uk[jk] >> 1;
          uk[jk] = Rk, Rk = kk
        }
        for (let jk = 0; jk < Gk; ++jk) {
          const Rk = kk[jk];
          Rk > 0 && (kk[jk] = Rk | uk[Rk]++ << 6)
        }
      }(Qk)
    }

    function mk(kk) {
      return 63 & kk
    }

    function hk(kk) {
      return kk >> 6
    }

    function gk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = jk.value,
        Tk = nk(Rk, jk),
        ck = nk(Rk, jk);
      jk.value += 4;
      const yk = nk(Rk, jk);
      if (jk.value += 4, Tk < 0 || Tk >= Gk || ck < 0 || ck >= Gk) throw new Error("Wrong HUF_ENCSIZE");
      const Uk = new Array(Gk),
        Ak = new Array(Lk);
      ! function(kk) {
        for (let Rk = 0; Rk < Lk; Rk++) kk[Rk] = {}, kk[Rk].len = 0, kk[Rk].lit = 0, kk[Rk].p = null
      }(Ak);
      if (Pk(kk, jk, rk - (jk.value - wk), Tk, ck, Uk), yk > 8 * (rk - (jk.value - wk))) throw new Error("Wrong hufUncompress");
      ! function(kk, Rk, jk, rk) {
        for (; Rk <= jk; Rk++) {
          const jk = hk(kk[Rk]),
            Yk = mk(kk[Rk]);
          if (jk >> Yk) throw new Error("Invalid table entry");
          if (Yk > Ek) {
            const kk = rk[jk >> Yk - Ek];
            if (kk.len) throw new Error("Invalid table entry");
            if (kk.lit++, kk.p) {
              const Rk = kk.p;
              kk.p = new Array(kk.lit);
              for (let jk = 0; jk < kk.lit - 1; ++jk) kk.p[jk] = Rk[jk]
            } else kk.p = new Array(1);
            kk.p[kk.lit - 1] = Rk
          } else if (Yk) {
            let kk = 0;
            for (let Qk = 1 << Ek - Yk; Qk > 0; Qk--) {
              const Qk = rk[(jk << Ek - Yk) + kk];
              if (Qk.len || Qk.p) throw new Error("Invalid table entry");
              Qk.len = Yk, Qk.lit = Rk, kk++
            }
          }
        }
      }(Uk, Tk, ck, Ak),
      function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        let yk = 0,
          Uk = 0;
        const Ak = wk,
          Ck = Math.trunc(rk.value + (Yk + 7) / 8);
        for (; rk.value < Ck;) {
          let Yk = Vk(yk, Uk, jk, rk);
          for (yk = Yk.c, Uk = Yk.lc; Uk >= Ek;) {
            const wk = Rk[yk >> Uk - Ek & Dk];
            if (wk.len) {
              Uk -= wk.len;
              const kk = sk(wk.lit, Qk, yk, Uk, jk, rk, Tk, ck, Ak);
              kk && (yk = kk.c, Uk = kk.lc)
            } else {
              if (!wk.p) throw new Error("hufDecode issues");
              let Rk;
              for (Rk = 0; Rk < wk.lit; Rk++) {
                const Ek = mk(kk[wk.p[Rk]]);
                for (; Uk < Ek && rk.value < Ck;) Yk = Vk(yk, Uk, jk, rk), yk = Yk.c, Uk = Yk.lc;
                if (Uk >= Ek && hk(kk[wk.p[Rk]]) == (yk >> Uk - Ek & (1 << Ek) - 1)) {
                  Uk -= Ek;
                  const kk = sk(wk.p[Rk], Qk, yk, Uk, jk, rk, Tk, ck, Ak);
                  kk && (yk = kk.c, Uk = kk.lc);
                  break
                }
              }
              if (Rk == wk.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Gk = 8 - Yk & 7;
        for (yk >>= Gk, Uk -= Gk; Uk > 0;) {
          const kk = Rk[yk << Ek - Uk & Dk];
          if (!kk.len) throw new Error("HufDecode issues");
          {
            Uk -= kk.len;
            const Rk = sk(kk.lit, Qk, yk, Uk, jk, rk, Tk, ck, Ak);
            Rk && (yk = Rk.c, Uk = Rk.lc)
          }
        }
      }(Uk, Ak, kk, jk, yk, ck, Qk, Yk, {
        value: 0
      })
    }

    function ek(kk) {
      return 65535 & kk
    }

    function Wk(kk) {
      const Rk = ek(kk);
      return Rk > 32767 ? Rk - 65536 : Rk
    }

    function Ok(kk, Rk) {
      const jk = Wk(kk),
        rk = Wk(Rk),
        Yk = jk + (1 & rk) + (rk >> 1);
      return {
        a: Yk,
        b: Yk - rk
      }
    }

    function Mk(kk, Rk) {
      const jk = ek(kk),
        rk = ek(Rk),
        Yk = jk - (rk >> 1) & fk;
      return {
        a: rk + Yk - vk & fk,
        b: Yk
      }
    }

    function kR(kk, Rk, jk, rk, Yk, Qk, wk) {
      const Tk = wk < 16384,
        ck = jk > Yk ? Yk : jk;
      let yk, Uk, Ak = 1;
      for (; Ak <= ck;) Ak <<= 1;
      for (Ak >>= 1, yk = Ak, Ak >>= 1; Ak >= 1;) {
        Uk = 0;
        const wk = Uk + Qk * (Yk - yk),
          ck = Qk * Ak,
          Ck = Qk * yk,
          Ek = rk * Ak,
          Gk = rk * yk;
        let Lk, Dk, bk, Bk;
        for (; Uk <= wk; Uk += Ck) {
          let Yk = Uk;
          const Qk = Uk + rk * (jk - yk);
          for (; Yk <= Qk; Yk += Gk) {
            const jk = Yk + Ek,
              rk = Yk + ck,
              Qk = rk + Ek;
            if (Tk) {
              let wk = Ok(kk[Yk + Rk], kk[rk + Rk]);
              Lk = wk.a, bk = wk.b, wk = Ok(kk[jk + Rk], kk[Qk + Rk]), Dk = wk.a, Bk = wk.b, wk = Ok(Lk, Dk), kk[Yk + Rk] = wk.a, kk[jk + Rk] = wk.b, wk = Ok(bk, Bk), kk[rk + Rk] = wk.a, kk[Qk + Rk] = wk.b
            } else {
              let wk = Mk(kk[Yk + Rk], kk[rk + Rk]);
              Lk = wk.a, bk = wk.b, wk = Mk(kk[jk + Rk], kk[Qk + Rk]), Dk = wk.a, Bk = wk.b, wk = Mk(Lk, Dk), kk[Yk + Rk] = wk.a, kk[jk + Rk] = wk.b, wk = Mk(bk, Bk), kk[rk + Rk] = wk.a, kk[Qk + Rk] = wk.b
            }
          }
          if (jk & Ak) {
            const jk = Yk + ck;
            let rk;
            rk = Tk ? Ok(kk[Yk + Rk], kk[jk + Rk]) : Mk(kk[Yk + Rk], kk[jk + Rk]), Lk = rk.a, kk[jk + Rk] = rk.b, kk[Yk + Rk] = Lk
          }
        }
        if (Yk & Ak) {
          let Yk = Uk;
          const Qk = Uk + rk * (jk - yk);
          for (; Yk <= Qk; Yk += Gk) {
            const jk = Yk + Ek;
            let rk;
            rk = Tk ? Ok(kk[Yk + Rk], kk[jk + Rk]) : Mk(kk[Yk + Rk], kk[jk + Rk]), Lk = rk.a, kk[jk + Rk] = rk.b, kk[Yk + Rk] = Lk
          }
        }
        yk = Ak, Ak >>= 1
      }
      return Uk
    }

    function RR(kk) {
      return new DataView(kk.array.buffer, kk.offset.value, kk.size)
    }

    function jR(kk) {
      const Rk = kk.viewer.buffer.slice(kk.offset.value, kk.offset.value + kk.size),
        jk = new Uint8Array(function(kk) {
          let Rk = kk.byteLength;
          const jk = [];
          let rk = 0;
          const Yk = new DataView(kk);
          for (; Rk > 0;) {
            const kk = Yk.getInt8(rk++);
            if (kk < 0) {
              const Qk = -kk;
              Rk -= Qk + 1;
              for (let kk = 0; kk < Qk; kk++) jk.push(Yk.getUint8(rk++))
            } else {
              const Qk = kk;
              Rk -= 2;
              const wk = Yk.getUint8(rk++);
              for (let kk = 0; kk < Qk + 1; kk++) jk.push(wk)
            }
          }
          return jk
        }(Rk)),
        rk = new Uint8Array(jk.length);
      return Xk(jk), xk(jk, rk), new DataView(rk.buffer)
    }

    function rR(kk) {
      const Rk = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        jk = fflate.unzlibSync(Rk),
        rk = new Uint8Array(jk.length);
      return Xk(jk), xk(jk, rk), new DataView(rk.buffer)
    }

    function YR(kk) {
      const Rk = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        jk = fflate.unzlibSync(Rk),
        rk = kk.lines * kk.channels * kk.width,
        Yk = 1 == kk.type ? new Uint16Array(rk) : new Uint32Array(rk);
      let Qk = 0,
        wk = 0;
      const Tk = new Array(4);
      for (let ck = 0; ck < kk.lines; ck++)
        for (let Rk = 0; Rk < kk.channels; Rk++) {
          let Rk = 0;
          switch (kk.type) {
            case 1:
              Tk[0] = Qk, Tk[1] = Tk[0] + kk.width, Qk = Tk[1] + kk.width;
              for (let rk = 0; rk < kk.width; ++rk) {
                Rk += jk[Tk[0]++] << 8 | jk[Tk[1]++], Yk[wk] = Rk, wk++
              }
              break;
            case 2:
              Tk[0] = Qk, Tk[1] = Tk[0] + kk.width, Tk[2] = Tk[1] + kk.width, Qk = Tk[2] + kk.width;
              for (let rk = 0; rk < kk.width; ++rk) {
                Rk += jk[Tk[0]++] << 24 | jk[Tk[1]++] << 16 | jk[Tk[2]++] << 8, Yk[wk] = Rk, wk++
              }
          }
        }
      return new DataView(Yk.buffer)
    }

    function QR(kk) {
      const Rk = kk.viewer,
        jk = {
          value: kk.offset.value
        },
        rk = new Uint16Array(kk.width * kk.scanlineBlockSize * (kk.channels * kk.type)),
        Yk = new Uint8Array(Ck);
      let Qk = 0;
      const wk = new Array(kk.channels);
      for (let yk = 0; yk < kk.channels; yk++) wk[yk] = {}, wk[yk].start = Qk, wk[yk].end = wk[yk].start, wk[yk].nx = kk.width, wk[yk].ny = kk.lines, wk[yk].size = kk.type, Qk += wk[yk].nx * wk[yk].ny * wk[yk].size;
      const Tk = ak(Rk, jk),
        ck = ak(Rk, jk);
      if (ck >= Ck) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Tk <= ck)
        for (let yk = 0; yk < ck - Tk + 1; yk++) Yk[yk + Tk] = Kk(Rk, jk);
      const Uk = new Uint16Array(Ak),
        Ek = function(kk, Rk) {
          let jk = 0;
          for (let Yk = 0; Yk < Ak; ++Yk)(0 == Yk || kk[Yk >> 3] & 1 << (7 & Yk)) && (Rk[jk++] = Yk);
          const rk = jk - 1;
          for (; jk < Ak;) Rk[jk++] = 0;
          return rk
        }(Yk, Uk),
        Gk = nk(Rk, jk);
      gk(kk.array, Rk, jk, Gk, rk, Qk);
      for (let yk = 0; yk < kk.channels; ++yk) {
        const kk = wk[yk];
        for (let Rk = 0; Rk < wk[yk].size; ++Rk) kR(rk, kk.start + Rk, kk.nx, kk.size, kk.ny, kk.nx * kk.size, Ek)
      }! function(kk, Rk, jk) {
        for (let rk = 0; rk < jk; ++rk) Rk[rk] = kk[Rk[rk]]
      }(Uk, rk, Qk);
      let Lk = 0;
      const Dk = new Uint8Array(rk.buffer.byteLength);
      for (let Ak = 0; Ak < kk.lines; Ak++)
        for (let Rk = 0; Rk < kk.channels; Rk++) {
          const kk = wk[Rk],
            jk = kk.nx * kk.size,
            Yk = new Uint8Array(rk.buffer, kk.end * yk, jk * yk);
          Dk.set(Yk, Lk), Lk += jk * yk, kk.end += jk
        }
      return new DataView(Dk.buffer)
    }
    var wR, TR = jk(43420);
    ! function(kk) {
      kk[kk.Float = 0] = "Float", kk[kk.HalfFloat = 1] = "HalfFloat"
    }(wR || (wR = {}));
    class cR {}
    async function yR(kk, Rk, jk, rk) {
      const Yk = {
        size: 0,
        viewer: Rk,
        array: new Uint8Array(Rk.buffer),
        offset: jk,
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
        case dk.NO_COMPRESSION:
          Yk.lines = 1, Yk.uncompress = RR;
          break;
        case dk.RLE_COMPRESSION:
          Yk.lines = 1, Yk.uncompress = jR;
          break;
        case dk.ZIPS_COMPRESSION:
          Yk.lines = 1, Yk.uncompress = rR, await TR.f.LoadScriptAsync(cR.FFLATEUrl);
          break;
        case dk.ZIP_COMPRESSION:
          Yk.lines = 16, Yk.uncompress = rR, await TR.f.LoadScriptAsync(cR.FFLATEUrl);
          break;
        case dk.PIZ_COMPRESSION:
          Yk.lines = 32, Yk.uncompress = QR;
          break;
        case dk.PXR24_COMPRESSION:
          Yk.lines = 16, Yk.uncompress = YR, await TR.f.LoadScriptAsync(cR.FFLATEUrl);
          break;
        default:
          throw new Error(dk[kk.compression] + " is unsupported")
      }
      Yk.scanlineBlockSize = Yk.lines;
      const Qk = {};
      for (const Tk of kk.channels) switch (Tk.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Qk[Tk.name] = !0, Yk.type = Tk.pixelType
      }
      let wk = !1;
      if (Qk.R && Qk.G && Qk.B && Qk.A) Yk.outputChannels = 4, Yk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Qk.R && Qk.G && Qk.B) wk = !0, Yk.outputChannels = 4, Yk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Qk.R && Qk.G) Yk.outputChannels = 2, Yk.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Qk.R) Yk.outputChannels = 1, Yk.decodeChannels = {
        R: 0
      };
      else {
        if (!Qk.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Yk.outputChannels = 1, Yk.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Yk.type) switch (rk) {
        case wR.Float:
          Yk.getter = Hk, Yk.inputSize = yk;
          break;
        case wR.HalfFloat:
          Yk.getter = ak, Yk.inputSize = yk
      } else {
        if (2 !== Yk.type) throw new Error("Unsupported pixelType " + Yk.type + " for " + kk.compression);
        switch (rk) {
          case wR.Float:
            Yk.getter = Fk, Yk.inputSize = Tk;
            break;
          case wR.HalfFloat:
            Yk.getter = Zk, Yk.inputSize = Tk
        }
      }
      Yk.blockCount = Yk.height / Yk.scanlineBlockSize;
      for (let Tk = 0; Tk < Yk.blockCount; Tk++) zk(Rk, jk);
      const ck = Yk.width * Yk.height * Yk.outputChannels;
      switch (rk) {
        case wR.Float:
          Yk.byteArray = new Float32Array(ck), Yk.textureType = 1, wk && Yk.byteArray.fill(1, 0, ck);
          break;
        case wR.HalfFloat:
          Yk.byteArray = new Uint16Array(ck), Yk.textureType = 2, wk && Yk.byteArray.fill(15360, 0, ck);
          break;
        default:
          throw new Error("Unsupported type: " + rk)
      }
      let Uk = 0;
      for (const Tk of kk.channels) void 0 !== Yk.decodeChannels[Tk.name] && (Yk.channelLineOffsets[Tk.name] = Uk * Yk.width), Uk += 2 * Tk.pixelType;
      return Yk.bytesPerLine = Yk.width * Uk, Yk.outLineWidth = Yk.width * Yk.outputChannels, "INCREASING_Y" === kk.lineOrder ? Yk.scanOrder = kk => kk : Yk.scanOrder = kk => Yk.height - 1 - kk, 4 == Yk.outputChannels ? (Yk.format = 5, Yk.linearSpace = !0) : (Yk.format = 6, Yk.linearSpace = !1), Yk
    }

    function UR(kk, Rk, jk, rk) {
      const Yk = {
        value: 0
      };
      for (let Qk = 0; Qk < kk.height / kk.scanlineBlockSize; Qk++) {
        const wk = qk(jk, rk) - Rk.dataWindow.yMin;
        kk.size = nk(jk, rk), kk.lines = wk + kk.scanlineBlockSize > kk.height ? kk.height - wk : kk.scanlineBlockSize;
        const Tk = kk.size < kk.lines * kk.bytesPerLine && kk.uncompress ? kk.uncompress(kk) : RR(kk);
        rk.value += kk.size;
        for (let jk = 0; jk < kk.scanlineBlockSize; jk++) {
          const rk = Qk * kk.scanlineBlockSize,
            wk = jk + kk.scanOrder(rk);
          if (wk >= kk.height) continue;
          const ck = jk * kk.bytesPerLine,
            yk = (kk.height - 1 - wk) * kk.outLineWidth;
          for (let jk = 0; jk < kk.channels; jk++) {
            const rk = Rk.channels[jk].name,
              Qk = kk.channelLineOffsets[rk],
              wk = kk.decodeChannels[rk];
            if (void 0 !== wk) {
              Yk.value = ck + Qk;
              for (let Rk = 0; Rk < kk.width; Rk++) {
                const jk = yk + Rk * kk.outputChannels + wk;
                kk.byteArray && (kk.byteArray[jk] = kk.getter(Tk, Yk))
              }
            }
          }
        }
      }
    }
    cR.DefaultOutputType = wR.HalfFloat, cR.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class AR {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, Rk, jk, rk, Yk) {
        throw ".exr not supported in Cube."
      }
      loadData(kk, Rk, jk) {
        const Yk = new DataView(kk.buffer),
          Qk = {
            value: 0
          },
          wk = Nk(Yk, Qk);
        yR(wk, Yk, Qk, cR.DefaultOutputType).then((kk => {
          UR(kk, wk, Yk, Qk);
          const rk = wk.dataWindow.xMax - wk.dataWindow.xMin + 1,
            Tk = wk.dataWindow.yMax - wk.dataWindow.yMin + 1;
          jk(rk, Tk, Rk.generateMipMaps, !1, (() => {
            const jk = Rk.YB();
            Rk.format = wk.format, Rk.type = kk.textureType, Rk.invertY = !1, Rk._gammaSpace = !wk.linearSpace, kk.byteArray && jk._uploadDataToTextureDirectly(Rk, kk.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((kk => {
          rk.b.Error("Failed to load EXR texture: ", kk)
        }))
      }
    }
    async function CR(kk) {
      const Rk = new DataView(kk),
        jk = {
          value: 0
        },
        Yk = Nk(Rk, jk);
      try {
        const kk = await yR(Yk, Rk, jk, wR.Float);
        return UR(kk, Yk, Rk, jk), kk.byteArray ? {
          width: Yk.dataWindow.xMax - Yk.dataWindow.xMin + 1,
          height: Yk.dataWindow.yMax - Yk.dataWindow.yMin + 1,
          data: new Float32Array(kk.byteArray)
        } : (rk.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Qk) {
        rk.b.Error("Failed to load EXR data: ", Qk)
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