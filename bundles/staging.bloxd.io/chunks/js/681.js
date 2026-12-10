export const id = 681;
export const ids = [681];
export const modules = {
  58089: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ReadExrDataAsync: () => rn,
      _ExrTextureLoader: () => fn
    });
    var tN = eN(42991),
      ON = eN(41289),
      VN = eN(44839);
    const uN = 4,
      KN = 4,
      HN = 1,
      FN = 2,
      fN = 8,
      rN = 65536,
      dN = rN >> 3,
      LN = 14,
      BN = 65537,
      jN = 1 << LN,
      TN = jN - 1,
      hN = 59,
      RN = 63,
      XN = 2 + RN - hN;
    var YN, gN;

    function JN(NN, nN) {
      const eN = new Uint8Array(NN);
      let tN = 0;
      for (; 0 != eN[nN.value + tN];) tN += 1;
      const ON = (new TextDecoder).decode(eN.slice(nN.value, nN.value + tN));
      return nN.value = nN.value + tN + 1, ON
    }

    function iN(NN, nN) {
      const eN = NN.getInt32(nN.value, !0);
      return nN.value += uN, eN
    }

    function wN(NN, nN) {
      const eN = NN.getUint32(nN.value, !0);
      return nN.value += uN, eN
    }

    function ZN(NN, nN) {
      const eN = NN.getUint8(nN.value);
      return nN.value += HN, eN
    }

    function bN(NN, nN) {
      const eN = NN.getUint16(nN.value, !0);
      return nN.value += FN, eN
    }

    function GN(NN, nN) {
      const eN = NN[nN.value];
      return nN.value += HN, eN
    }

    function sN(NN, nN) {
      let eN;
      return eN = "getBigInt64" in DataView.prototype ? Number(NN.getBigInt64(nN.value, !0)) : NN.getUint32(nN.value + 4, !0) + Number(NN.getUint32(nN.value, !0) << 32), nN.value += fN, eN
    }

    function cN(NN, nN) {
      const eN = NN.getFloat32(nN.value, !0);
      return nN.value += KN, eN
    }

    function oN(NN, nN) {
      return (0, VN.c)(bN(NN, nN))
    }

    function yN(NN, nN) {
      return (0, VN.g)((0, ON.Clamp)(cN(NN, nN), -VN.f, VN.f))
    }

    function CN(NN, nN, eN, tN) {
      switch (eN) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(NN, nN, eN) {
            const tN = (new TextDecoder).decode(new Uint8Array(NN).slice(nN.value, nN.value + eN));
            return nN.value = nN.value + eN, tN
          }(NN.buffer, nN, tN);
        case "chlist":
          return function(NN, nN, eN) {
            const tN = nN.value,
              ON = [];
            for (; nN.value < tN + eN - 1;) {
              const eN = JN(NN.buffer, nN),
                tN = iN(NN, nN),
                VN = ZN(NN, nN);
              nN.value += 3;
              const uN = iN(NN, nN),
                KN = iN(NN, nN);
              ON.push({
                name: eN,
                pixelType: tN,
                pLinear: VN,
                xSampling: uN,
                ySampling: KN
              })
            }
            return nN.value += 1, ON
          }(NN, nN, tN);
        case "chromaticities":
          return function(NN, nN) {
            return {
              redX: cN(NN, nN),
              redY: cN(NN, nN),
              greenX: cN(NN, nN),
              greenY: cN(NN, nN),
              blueX: cN(NN, nN),
              blueY: cN(NN, nN),
              whiteX: cN(NN, nN),
              whiteY: cN(NN, nN)
            }
          }(NN, nN);
        case "compression":
          return function(NN, nN) {
            return ZN(NN, nN)
          }(NN, nN);
        case "box2i":
          return function(NN, nN) {
            return {
              xMin: iN(NN, nN),
              yMin: iN(NN, nN),
              xMax: iN(NN, nN),
              yMax: iN(NN, nN)
            }
          }(NN, nN);
        case "lineOrder":
          return function(NN, nN) {
            const eN = ZN(NN, nN);
            return gN[eN]
          }(NN, nN);
        case "float":
          return cN(NN, nN);
        case "v2f":
          return function(NN, nN) {
            return [cN(NN, nN), cN(NN, nN)]
          }(NN, nN);
        case "v3f":
          return function(NN, nN) {
            return [cN(NN, nN), cN(NN, nN), cN(NN, nN)]
          }(NN, nN);
        case "int":
          return iN(NN, nN);
        case "rational":
          return function(NN, nN) {
            return [iN(NN, nN), wN(NN, nN)]
          }(NN, nN);
        case "timecode":
          return function(NN, nN) {
            return [wN(NN, nN), wN(NN, nN)]
          }(NN, nN);
        case "preview":
          return nN.value += tN, "skipped";
        default:
          return void(nN.value += tN)
      }
    }

    function MN(NN) {
      for (let nN = 1; nN < NN.length; nN++) {
        const eN = NN[nN - 1] + NN[nN] - 128;
        NN[nN] = eN
      }
    }

    function DN(NN, nN) {
      let eN = 0,
        tN = Math.floor((NN.length + 1) / 2),
        ON = 0;
      const VN = NN.length - 1;
      for (; !(ON > VN) && (nN[ON++] = NN[eN++], !(ON > VN));) nN[ON++] = NN[tN++]
    }! function(NN) {
      NN[NN.NO_COMPRESSION = 0] = "NO_COMPRESSION", NN[NN.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", NN[NN.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", NN[NN.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", NN[NN.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", NN[NN.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(YN || (YN = {})),
    function(NN) {
      NN[NN.INCREASING_Y = 0] = "INCREASING_Y", NN[NN.DECREASING_Y = 1] = "DECREASING_Y"
    }(gN || (gN = {}));
    const pN = 20000630;

    function vN(NN, nN) {
      if (NN.getUint32(0, !0) != pN) throw new Error("Incorrect OpenEXR format");
      const eN = NN.getUint8(4),
        ON = NN.getUint8(5),
        VN = {
          singleTile: !!(2 & ON),
          longName: !!(4 & ON),
          deepFormat: !!(8 & ON),
          multiPart: !!(16 & ON)
        };
      nN.value = 8;
      const uN = {};
      let KN = !0;
      for (; KN;) {
        const eN = JN(NN.buffer, nN);
        if (eN) {
          const ON = JN(NN.buffer, nN),
            VN = CN(NN, nN, ON, wN(NN, nN));
          void 0 === VN ? tN.c.Warn(`Unknown header attribute type ${ON}'.`) : uN[eN] = VN
        } else KN = !1
      }
      if (0 != (-5 & ON)) throw new Error("Unsupported file format");
      return {
        version: eN,
        spec: VN,
        ...uN
      }
    }
    const IN = 32768,
      SN = 65535;

    function kN(NN, nN, eN, tN, ON) {
      for (; eN < NN;) nN = nN << 8 | GN(tN, ON), eN += 8;
      return {
        l: nN >> (eN -= NN) & (1 << NN) - 1,
        c: nN,
        lc: eN
      }
    }

    function UN(NN, nN, eN, tN) {
      return {
        c: NN = NN << 8 | GN(eN, tN),
        lc: nN += 8
      }
    }

    function QN(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
      if (NN == nN) {
        if (tN < 8) {
          const NN = UN(eN, tN, ON, VN);
          eN = NN.c, tN = NN.lc
        }
        let NN = eN >> (tN -= 8);
        if (NN = new Uint8Array([NN])[0], KN.value + NN > HN) return null;
        const nN = uN[KN.value - 1];
        for (; NN-- > 0;) uN[KN.value++] = nN
      } else {
        if (!(KN.value < HN)) return null;
        uN[KN.value++] = NN
      }
      return {
        c: eN,
        lc: tN
      }
    }
    const lN = new Array(59);

    function xN(NN, nN, eN, tN, ON, VN) {
      const uN = nN;
      let KN = 0,
        HN = 0;
      for (; tN <= ON; tN++) {
        if (uN.value - nN.value > eN) return;
        let FN = kN(6, KN, HN, NN, uN);
        const fN = FN.l;
        if (KN = FN.c, HN = FN.lc, VN[tN] = fN, fN == RN) {
          if (uN.value - nN.value > eN) throw new Error("Error in HufUnpackEncTable");
          FN = kN(8, KN, HN, NN, uN);
          let fN = FN.l + XN;
          if (KN = FN.c, HN = FN.lc, tN + fN > ON + 1) throw new Error("Error in HufUnpackEncTable");
          for (; fN--;) VN[tN++] = 0;
          tN--
        } else if (fN >= hN) {
          let NN = fN - hN + 2;
          if (tN + NN > ON + 1) throw new Error("Error in HufUnpackEncTable");
          for (; NN--;) VN[tN++] = 0;
          tN--
        }
      }! function(NN) {
        for (let eN = 0; eN <= 58; ++eN) lN[eN] = 0;
        for (let eN = 0; eN < BN; ++eN) lN[NN[eN]] += 1;
        let nN = 0;
        for (let eN = 58; eN > 0; --eN) {
          const NN = nN + lN[eN] >> 1;
          lN[eN] = nN, nN = NN
        }
        for (let eN = 0; eN < BN; ++eN) {
          const nN = NN[eN];
          nN > 0 && (NN[eN] = nN | lN[nN]++ << 6)
        }
      }(VN)
    }

    function aN(NN) {
      return 63 & NN
    }

    function PN(NN) {
      return NN >> 6
    }

    function EN(NN, nN, eN, tN, ON, VN) {
      const uN = eN.value,
        KN = wN(nN, eN),
        HN = wN(nN, eN);
      eN.value += 4;
      const FN = wN(nN, eN);
      if (eN.value += 4, KN < 0 || KN >= BN || HN < 0 || HN >= BN) throw new Error("Wrong HUF_ENCSIZE");
      const fN = new Array(BN),
        rN = new Array(jN);
      ! function(NN) {
        for (let nN = 0; nN < jN; nN++) NN[nN] = {}, NN[nN].len = 0, NN[nN].lit = 0, NN[nN].p = null
      }(rN);
      if (xN(NN, eN, tN - (eN.value - uN), KN, HN, fN), FN > 8 * (tN - (eN.value - uN))) throw new Error("Wrong hufUncompress");
      ! function(NN, nN, eN, tN) {
        for (; nN <= eN; nN++) {
          const eN = PN(NN[nN]),
            ON = aN(NN[nN]);
          if (eN >> ON) throw new Error("Invalid table entry");
          if (ON > LN) {
            const NN = tN[eN >> ON - LN];
            if (NN.len) throw new Error("Invalid table entry");
            if (NN.lit++, NN.p) {
              const nN = NN.p;
              NN.p = new Array(NN.lit);
              for (let eN = 0; eN < NN.lit - 1; ++eN) NN.p[eN] = nN[eN]
            } else NN.p = new Array(1);
            NN.p[NN.lit - 1] = nN
          } else if (ON) {
            let NN = 0;
            for (let VN = 1 << LN - ON; VN > 0; VN--) {
              const VN = tN[(eN << LN - ON) + NN];
              if (VN.len || VN.p) throw new Error("Invalid table entry");
              VN.len = ON, VN.lit = nN, NN++
            }
          }
        }
      }(fN, KN, HN, rN),
      function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        let FN = 0,
          fN = 0;
        const rN = uN,
          dN = Math.trunc(tN.value + (ON + 7) / 8);
        for (; tN.value < dN;) {
          let ON = UN(FN, fN, eN, tN);
          for (FN = ON.c, fN = ON.lc; fN >= LN;) {
            const uN = nN[FN >> fN - LN & TN];
            if (uN.len) {
              fN -= uN.len;
              const NN = QN(uN.lit, VN, FN, fN, eN, tN, KN, HN, rN);
              NN && (FN = NN.c, fN = NN.lc)
            } else {
              if (!uN.p) throw new Error("hufDecode issues");
              let nN;
              for (nN = 0; nN < uN.lit; nN++) {
                const LN = aN(NN[uN.p[nN]]);
                for (; fN < LN && tN.value < dN;) ON = UN(FN, fN, eN, tN), FN = ON.c, fN = ON.lc;
                if (fN >= LN && PN(NN[uN.p[nN]]) == (FN >> fN - LN & (1 << LN) - 1)) {
                  fN -= LN;
                  const NN = QN(uN.p[nN], VN, FN, fN, eN, tN, KN, HN, rN);
                  NN && (FN = NN.c, fN = NN.lc);
                  break
                }
              }
              if (nN == uN.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const BN = 8 - ON & 7;
        for (FN >>= BN, fN -= BN; fN > 0;) {
          const NN = nN[FN << LN - fN & TN];
          if (!NN.len) throw new Error("HufDecode issues");
          {
            fN -= NN.len;
            const nN = QN(NN.lit, VN, FN, fN, eN, tN, KN, HN, rN);
            nN && (FN = nN.c, fN = nN.lc)
          }
        }
      }(fN, rN, NN, eN, FN, HN, VN, ON, {
        value: 0
      })
    }

    function mN(NN) {
      return 65535 & NN
    }

    function WN(NN) {
      const nN = mN(NN);
      return nN > 32767 ? nN - 65536 : nN
    }

    function zN(NN, nN) {
      const eN = WN(NN),
        tN = WN(nN),
        ON = eN + (1 & tN) + (tN >> 1);
      return {
        a: ON,
        b: ON - tN
      }
    }

    function qN(NN, nN) {
      const eN = mN(NN),
        tN = mN(nN),
        ON = eN - (tN >> 1) & SN;
      return {
        a: tN + ON - IN & SN,
        b: ON
      }
    }

    function AN(NN, nN, eN, tN, ON, VN, uN) {
      const KN = uN < 16384,
        HN = eN > ON ? ON : eN;
      let FN, fN, rN = 1;
      for (; rN <= HN;) rN <<= 1;
      for (rN >>= 1, FN = rN, rN >>= 1; rN >= 1;) {
        fN = 0;
        const uN = fN + VN * (ON - FN),
          HN = VN * rN,
          dN = VN * FN,
          LN = tN * rN,
          BN = tN * FN;
        let jN, TN, hN, RN;
        for (; fN <= uN; fN += dN) {
          let ON = fN;
          const VN = fN + tN * (eN - FN);
          for (; ON <= VN; ON += BN) {
            const eN = ON + LN,
              tN = ON + HN,
              VN = tN + LN;
            if (KN) {
              let uN = zN(NN[ON + nN], NN[tN + nN]);
              jN = uN.a, hN = uN.b, uN = zN(NN[eN + nN], NN[VN + nN]), TN = uN.a, RN = uN.b, uN = zN(jN, TN), NN[ON + nN] = uN.a, NN[eN + nN] = uN.b, uN = zN(hN, RN), NN[tN + nN] = uN.a, NN[VN + nN] = uN.b
            } else {
              let uN = qN(NN[ON + nN], NN[tN + nN]);
              jN = uN.a, hN = uN.b, uN = qN(NN[eN + nN], NN[VN + nN]), TN = uN.a, RN = uN.b, uN = qN(jN, TN), NN[ON + nN] = uN.a, NN[eN + nN] = uN.b, uN = qN(hN, RN), NN[tN + nN] = uN.a, NN[VN + nN] = uN.b
            }
          }
          if (eN & rN) {
            const eN = ON + HN;
            let tN;
            tN = KN ? zN(NN[ON + nN], NN[eN + nN]) : qN(NN[ON + nN], NN[eN + nN]), jN = tN.a, NN[eN + nN] = tN.b, NN[ON + nN] = jN
          }
        }
        if (ON & rN) {
          let ON = fN;
          const VN = fN + tN * (eN - FN);
          for (; ON <= VN; ON += BN) {
            const eN = ON + LN;
            let tN;
            tN = KN ? zN(NN[ON + nN], NN[eN + nN]) : qN(NN[ON + nN], NN[eN + nN]), jN = tN.a, NN[eN + nN] = tN.b, NN[ON + nN] = jN
          }
        }
        FN = rN, rN >>= 1
      }
      return fN
    }

    function Nn(NN) {
      return new DataView(NN.array.buffer, NN.offset.value, NN.size)
    }

    function nn(NN) {
      const nN = NN.viewer.buffer.slice(NN.offset.value, NN.offset.value + NN.size),
        eN = new Uint8Array(function(NN) {
          let nN = NN.byteLength;
          const eN = [];
          let tN = 0;
          const ON = new DataView(NN);
          for (; nN > 0;) {
            const NN = ON.getInt8(tN++);
            if (NN < 0) {
              const VN = -NN;
              nN -= VN + 1;
              for (let NN = 0; NN < VN; NN++) eN.push(ON.getUint8(tN++))
            } else {
              const VN = NN;
              nN -= 2;
              const uN = ON.getUint8(tN++);
              for (let NN = 0; NN < VN + 1; NN++) eN.push(uN)
            }
          }
          return eN
        }(nN)),
        tN = new Uint8Array(eN.length);
      return MN(eN), DN(eN, tN), new DataView(tN.buffer)
    }

    function en(NN) {
      const nN = NN.array.slice(NN.offset.value, NN.offset.value + NN.size),
        eN = fflate.unzlibSync(nN),
        tN = new Uint8Array(eN.length);
      return MN(eN), DN(eN, tN), new DataView(tN.buffer)
    }

    function tn(NN) {
      const nN = NN.array.slice(NN.offset.value, NN.offset.value + NN.size),
        eN = fflate.unzlibSync(nN),
        tN = NN.lines * NN.channels * NN.width,
        ON = 1 == NN.type ? new Uint16Array(tN) : new Uint32Array(tN);
      let VN = 0,
        uN = 0;
      const KN = new Array(4);
      for (let HN = 0; HN < NN.lines; HN++)
        for (let nN = 0; nN < NN.channels; nN++) {
          let nN = 0;
          switch (NN.type) {
            case 1:
              KN[0] = VN, KN[1] = KN[0] + NN.width, VN = KN[1] + NN.width;
              for (let tN = 0; tN < NN.width; ++tN) {
                nN += eN[KN[0]++] << 8 | eN[KN[1]++], ON[uN] = nN, uN++
              }
              break;
            case 2:
              KN[0] = VN, KN[1] = KN[0] + NN.width, KN[2] = KN[1] + NN.width, VN = KN[2] + NN.width;
              for (let tN = 0; tN < NN.width; ++tN) {
                nN += eN[KN[0]++] << 24 | eN[KN[1]++] << 16 | eN[KN[2]++] << 8, ON[uN] = nN, uN++
              }
          }
        }
      return new DataView(ON.buffer)
    }

    function On(NN) {
      const nN = NN.viewer,
        eN = {
          value: NN.offset.value
        },
        tN = new Uint16Array(NN.width * NN.scanlineBlockSize * (NN.channels * NN.type)),
        ON = new Uint8Array(dN);
      let VN = 0;
      const uN = new Array(NN.channels);
      for (let FN = 0; FN < NN.channels; FN++) uN[FN] = {}, uN[FN].start = VN, uN[FN].end = uN[FN].start, uN[FN].nx = NN.width, uN[FN].ny = NN.lines, uN[FN].size = NN.type, VN += uN[FN].nx * uN[FN].ny * uN[FN].size;
      const KN = bN(nN, eN),
        HN = bN(nN, eN);
      if (HN >= dN) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (KN <= HN)
        for (let FN = 0; FN < HN - KN + 1; FN++) ON[FN + KN] = ZN(nN, eN);
      const fN = new Uint16Array(rN),
        LN = function(NN, nN) {
          let eN = 0;
          for (let ON = 0; ON < rN; ++ON)(0 == ON || NN[ON >> 3] & 1 << (7 & ON)) && (nN[eN++] = ON);
          const tN = eN - 1;
          for (; eN < rN;) nN[eN++] = 0;
          return tN
        }(ON, fN),
        BN = wN(nN, eN);
      EN(NN.array, nN, eN, BN, tN, VN);
      for (let FN = 0; FN < NN.channels; ++FN) {
        const NN = uN[FN];
        for (let nN = 0; nN < uN[FN].size; ++nN) AN(tN, NN.start + nN, NN.nx, NN.size, NN.ny, NN.nx * NN.size, LN)
      }! function(NN, nN, eN) {
        for (let tN = 0; tN < eN; ++tN) nN[tN] = NN[nN[tN]]
      }(fN, tN, VN);
      let jN = 0;
      const TN = new Uint8Array(tN.buffer.byteLength);
      for (let rN = 0; rN < NN.lines; rN++)
        for (let nN = 0; nN < NN.channels; nN++) {
          const NN = uN[nN],
            eN = NN.nx * NN.size,
            ON = new Uint8Array(tN.buffer, NN.end * FN, eN * FN);
          TN.set(ON, jN), jN += eN * FN, NN.end += eN
        }
      return new DataView(TN.buffer)
    }
    var Vn, un = eN(44874);
    ! function(NN) {
      NN[NN.Float = 0] = "Float", NN[NN.HalfFloat = 1] = "HalfFloat"
    }(Vn || (Vn = {}));
    class Kn {}
    async function Hn(NN, nN, eN, tN) {
      const ON = {
        size: 0,
        viewer: nN,
        array: new Uint8Array(nN.buffer),
        offset: eN,
        width: NN.dataWindow.xMax - NN.dataWindow.xMin + 1,
        height: NN.dataWindow.yMax - NN.dataWindow.yMin + 1,
        channels: NN.channels.length,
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
      switch (NN.compression) {
        case YN.NO_COMPRESSION:
          ON.lines = 1, ON.uncompress = Nn;
          break;
        case YN.RLE_COMPRESSION:
          ON.lines = 1, ON.uncompress = nn;
          break;
        case YN.ZIPS_COMPRESSION:
          ON.lines = 1, ON.uncompress = en, await un.l.LoadScriptAsync(Kn.FFLATEUrl);
          break;
        case YN.ZIP_COMPRESSION:
          ON.lines = 16, ON.uncompress = en, await un.l.LoadScriptAsync(Kn.FFLATEUrl);
          break;
        case YN.PIZ_COMPRESSION:
          ON.lines = 32, ON.uncompress = On;
          break;
        case YN.PXR24_COMPRESSION:
          ON.lines = 16, ON.uncompress = tn, await un.l.LoadScriptAsync(Kn.FFLATEUrl);
          break;
        default:
          throw new Error(YN[NN.compression] + " is unsupported")
      }
      ON.scanlineBlockSize = ON.lines;
      const VN = {};
      for (const KN of NN.channels) switch (KN.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          VN[KN.name] = !0, ON.type = KN.pixelType
      }
      let uN = !1;
      if (VN.R && VN.G && VN.B && VN.A) ON.outputChannels = 4, ON.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (VN.R && VN.G && VN.B) uN = !0, ON.outputChannels = 4, ON.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (VN.R && VN.G) ON.outputChannels = 2, ON.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (VN.R) ON.outputChannels = 1, ON.decodeChannels = {
        R: 0
      };
      else {
        if (!VN.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        ON.outputChannels = 1, ON.decodeChannels = {
          Y: 0
        }
      }
      if (1 === ON.type) switch (tN) {
        case Vn.Float:
          ON.getter = oN, ON.inputSize = FN;
          break;
        case Vn.HalfFloat:
          ON.getter = bN, ON.inputSize = FN
      } else {
        if (2 !== ON.type) throw new Error("Unsupported pixelType " + ON.type + " for " + NN.compression);
        switch (tN) {
          case Vn.Float:
            ON.getter = cN, ON.inputSize = KN;
            break;
          case Vn.HalfFloat:
            ON.getter = yN, ON.inputSize = KN
        }
      }
      ON.blockCount = ON.height / ON.scanlineBlockSize;
      for (let KN = 0; KN < ON.blockCount; KN++) sN(nN, eN);
      const HN = ON.width * ON.height * ON.outputChannels;
      switch (tN) {
        case Vn.Float:
          ON.byteArray = new Float32Array(HN), ON.textureType = 1, uN && ON.byteArray.fill(1, 0, HN);
          break;
        case Vn.HalfFloat:
          ON.byteArray = new Uint16Array(HN), ON.textureType = 2, uN && ON.byteArray.fill(15360, 0, HN);
          break;
        default:
          throw new Error("Unsupported type: " + tN)
      }
      let fN = 0;
      for (const KN of NN.channels) void 0 !== ON.decodeChannels[KN.name] && (ON.channelLineOffsets[KN.name] = fN * ON.width), fN += 2 * KN.pixelType;
      return ON.bytesPerLine = ON.width * fN, ON.outLineWidth = ON.width * ON.outputChannels, "INCREASING_Y" === NN.lineOrder ? ON.scanOrder = NN => NN : ON.scanOrder = NN => ON.height - 1 - NN, 4 == ON.outputChannels ? (ON.format = 5, ON.linearSpace = !0) : (ON.format = 6, ON.linearSpace = !1), ON
    }

    function Fn(NN, nN, eN, tN) {
      const ON = {
        value: 0
      };
      for (let VN = 0; VN < NN.height / NN.scanlineBlockSize; VN++) {
        const uN = iN(eN, tN) - nN.dataWindow.yMin;
        NN.size = wN(eN, tN), NN.lines = uN + NN.scanlineBlockSize > NN.height ? NN.height - uN : NN.scanlineBlockSize;
        const KN = NN.size < NN.lines * NN.bytesPerLine && NN.uncompress ? NN.uncompress(NN) : Nn(NN);
        tN.value += NN.size;
        for (let eN = 0; eN < NN.scanlineBlockSize; eN++) {
          const tN = VN * NN.scanlineBlockSize,
            uN = eN + NN.scanOrder(tN);
          if (uN >= NN.height) continue;
          const HN = eN * NN.bytesPerLine,
            FN = (NN.height - 1 - uN) * NN.outLineWidth;
          for (let eN = 0; eN < NN.channels; eN++) {
            const tN = nN.channels[eN].name,
              VN = NN.channelLineOffsets[tN],
              uN = NN.decodeChannels[tN];
            if (void 0 !== uN) {
              ON.value = HN + VN;
              for (let nN = 0; nN < NN.width; nN++) {
                const eN = FN + nN * NN.outputChannels + uN;
                NN.byteArray && (NN.byteArray[eN] = NN.getter(KN, ON))
              }
            }
          }
        }
      }
    }
    Kn.DefaultOutputType = Vn.HalfFloat, Kn.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class fn {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(NN, nN, eN, tN, ON) {
        throw ".exr not supported in Cube."
      }
      loadData(NN, nN, eN) {
        const ON = new DataView(NN.buffer),
          VN = {
            value: 0
          },
          uN = vN(ON, VN);
        Hn(uN, ON, VN, Kn.DefaultOutputType).then((NN => {
          Fn(NN, uN, ON, VN);
          const tN = uN.dataWindow.xMax - uN.dataWindow.xMin + 1,
            KN = uN.dataWindow.yMax - uN.dataWindow.yMin + 1;
          eN(tN, KN, nN.generateMipMaps, !1, (() => {
            const eN = nN.zB();
            nN.format = uN.format, nN.type = NN.textureType, nN.invertY = !1, nN._gammaSpace = !uN.linearSpace, NN.byteArray && eN._uploadDataToTextureDirectly(nN, NN.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((NN => {
          tN.c.Error("Failed to load EXR texture: ", NN)
        }))
      }
    }
    async function rn(NN) {
      const nN = new DataView(NN),
        eN = {
          value: 0
        },
        ON = vN(nN, eN);
      try {
        const NN = await Hn(ON, nN, eN, Vn.Float);
        return Fn(NN, ON, nN, eN), NN.byteArray ? {
          width: ON.dataWindow.xMax - ON.dataWindow.xMin + 1,
          height: ON.dataWindow.yMax - ON.dataWindow.yMin + 1,
          data: new Float32Array(NN.byteArray)
        } : (tN.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (VN) {
        tN.c.Error("Failed to load EXR data: ", VN)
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
for (const NN in modules) Object.freeze(modules[NN]);