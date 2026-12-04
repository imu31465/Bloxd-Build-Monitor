(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        cF = __webpack_require__.e,
        IF = {},
        KF = {};
      __webpack_require__.u = function(cF) {
        return FF(cF) + (IF.hasOwnProperty(cF) ? "?" + IF[cF] : "")
      }, __webpack_require__.e = function(sF) {
        return cF(sF).catch((function(cF) {
          var AF = KF.hasOwnProperty(sF) ? KF[sF] : 4;
          if (AF < 1) {
            var uF = FF(sF);
            if (cF.message = "Loading chunk " + sF + " failed after 4 retries.\n(" + uF + ")", cF.request = uF, IF[sF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete KF[sF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === cF.code) {
              var iF = __webpack_require__.miniCssF(sF);
              cF.message = cF.message.replace("Loading chunk", "Loading CSS chunk").replace(uF, iF), cF.request = iF, "function" === typeof reportError ? reportError(cF) : console.error(cF);
              var bF = [];
              return __webpack_require__.f.j(sF, bF), Promise.all(bF)
            }
            throw cF
          }
          return new Promise((function(FF) {
            var cF = 4 - AF + 1;
            setTimeout((function() {
              var cF = "cache-bust=" + Date.now();
              IF[sF] = cF, KF[sF] = AF - 1, FF(__webpack_require__.e(sF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(cF))
          }))
        }))
      }
    }
  })();
  const FF = Math.SQRT1_2,
    cF = Math.SQRT1_2 / 2,
    IF = Math.sqrt(3) / 2,
    KF = 2 * FF,
    sF = 2 * cF + IF;

  function AF(cF, IF) {
    const KF = IF > 0 ? IF + 1 : 0,
      AF = .6 * cF - IF / FF;
    return Math.max(0, Math.min(AF, (cF - 2 * KF) / sF))
  }
  const uF = [15, 15, 15],
    iF = {
      top: 1,
      left: .85,
      right: .7
    };

  function bF(FF, cF, IF, uF) {
    const {
      vertices: iF,
      uvs: bF,
      indices: oF,
      shades: rF
    } = FF, kF = function(FF, cF) {
      const IF = AF(FF, cF),
        uF = KF * IF,
        iF = sF * IF;
      return {
        left: (FF - uF) / 2,
        top: (FF - iF) / 2,
        width: uF,
        height: iF
      }
    }(IF, uF), QF = new Float32Array(iF.length);
    for (let KF = 0; KF < iF.length; KF += 3) QF[KF] = kF.left + iF[KF] * kF.width, QF[KF + 1] = kF.top + iF[KF + 1] * kF.height, QF[KF + 2] = iF[KF + 2];
    const YF = new Float32Array(IF * IF).fill(-1 / 0),
      zF = new Uint8ClampedArray(IF * IF * 4),
      BF = 255 * FF.alphaCutoff;
    for (let KF = 0; KF < oF.length; KF += 3) {
      const [FF, sF, AF] = [oF[KF], oF[KF + 1], oF[KF + 2]], [uF, iF, GF] = [3 * FF, 3 * sF, 3 * AF], [kF, JF, SF, VF, tF, RF] = [QF[uF], QF[uF + 1], QF[iF], QF[iF + 1], QF[GF], QF[GF + 1]], pF = (SF - kF) * (RF - JF) - (tF - kF) * (VF - JF);
      if (Math.abs(pF) < 1e-9) continue;
      const fF = rF[KF / 3],
        [MF, eF, DF, LF, CF, xF] = [bF[2 * FF], bF[2 * FF + 1], bF[2 * sF], bF[2 * sF + 1], bF[2 * AF], bF[2 * AF + 1]],
        aF = Math.max(0, Math.floor(Math.min(kF, SF, tF))),
        qF = Math.min(IF - 1, Math.ceil(Math.max(kF, SF, tF))),
        PF = Math.max(0, Math.floor(Math.min(JF, VF, RF))),
        TF = Math.min(IF - 1, Math.ceil(Math.max(JF, VF, RF)));
      for (let KF = PF; KF <= TF; KF++)
        for (let FF = aF; FF <= qF; FF++) {
          const [sF, AF] = [FF + .5, KF + .5], bF = ((sF - kF) * (RF - JF) - (tF - kF) * (AF - JF)) / pF, oF = ((SF - kF) * (AF - JF) - (sF - kF) * (VF - JF)) / pF, rF = 1 - bF - oF;
          if (rF < 0 || bF < 0 || oF < 0) continue;
          const aF = rF * QF[uF + 2] + bF * QF[iF + 2] + oF * QF[GF + 2],
            qF = KF * IF + FF;
          if (aF <= YF[qF]) continue;
          const PF = Math.max(0, Math.min(cF.width - 1, Math.floor((rF * MF + bF * DF + oF * CF) * cF.width))),
            TF = 4 * (Math.max(0, Math.min(cF.height - 1, Math.floor((rF * eF + bF * LF + oF * xF) * cF.height))) * cF.width + PF);
          cF.pixels[TF + 3] < BF || (YF[qF] = aF, zF[4 * qF] = cF.pixels[TF] * fF, zF[4 * qF + 1] = cF.pixels[TF + 1] * fF, zF[4 * qF + 2] = cF.pixels[TF + 2] * fF, zF[4 * qF + 3] = 255)
        }
    }
    return GF(zF, IF, uF), zF
  }
  let oF = NaN,
    rF = new Int32Array(0);

  function GF(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cF => 0 !== FF[4 * cF + 3];
    const sF = new Uint8Array(cF * cF);
    for (let uF = 0; uF < cF * cF; uF++) sF[uF] = KF(uF) ? 1 : 0;
    const AF = (FF, IF) => FF >= 0 && IF >= 0 && FF < cF && IF < cF && 0 === sF[IF * cF + FF],
      iF = new Float32Array(cF * cF).fill(1 / 0),
      bF = function(FF) {
        if (FF !== oF) {
          const cF = Math.ceil(FF + 1),
            IF = [];
          for (let KF = -cF; KF <= cF; KF++)
            for (let sF = -cF; sF <= cF; sF++) {
              const cF = sF * sF + KF * KF;
              cF > 0 && cF < (FF + 1) ** 2 && IF.push(sF, KF, cF)
            }
          oF = FF, rF = Int32Array.from(IF)
        }
        return rF
      }(IF);
    for (let uF = 0; uF < cF; uF++)
      for (let FF = 0; FF < cF; FF++) {
        if (1 === sF[uF * cF + FF] && (AF(FF - 1, uF) || AF(FF + 1, uF) || AF(FF, uF - 1) || AF(FF, uF + 1)))
          for (let IF = 0; IF < bF.length; IF += 3) {
            const KF = FF + bF[IF],
              sF = uF + bF[IF + 1];
            if (KF >= 0 && sF >= 0 && KF < cF && sF < cF) {
              const FF = sF * cF + KF;
              iF[FF] = Math.min(iF[FF], bF[IF + 2])
            }
          }
      }
    for (let oF = 0; oF < cF * cF; oF++) 1 !== sF[oF] && iF[oF] !== 1 / 0 && (FF.set(uF, 4 * oF), FF[4 * oF + 3] = Math.round(255 * Math.min(1, IF + 1 - Math.sqrt(iF[oF]))))
  }
  const kF = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    QF = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    YF = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const zF = 1e-6;

  function BF(FF, cF, IF, KF) {
    let {
      origin: sF,
      across: AF,
      down: uF,
      texture: iF,
      rect: [bF, oF, rF, GF],
      shade: kF
    } = KF;
    const QF = AF.x * uF.y - AF.y * uF.x;
    if (Math.abs(QF) < 1e-9) return;
    const YF = [sF.x, sF.x + AF.x, sF.x + uF.x, sF.x + AF.x + uF.x],
      BF = [sF.y, sF.y + AF.y, sF.y + uF.y, sF.y + AF.y + uF.y],
      JF = Math.max(0, Math.floor(Math.min(...YF))),
      SF = Math.min(IF - 1, Math.ceil(Math.max(...YF))),
      VF = Math.max(0, Math.floor(Math.min(...BF))),
      tF = Math.min(IF - 1, Math.ceil(Math.max(...BF)));
    for (let RF = VF; RF <= tF; RF++)
      for (let KF = JF; KF <= SF; KF++) {
        const YF = KF + .5 - sF.x,
          BF = RF + .5 - sF.y,
          JF = (YF * uF.y - BF * uF.x) / QF,
          SF = (AF.x * BF - AF.y * YF) / QF;
        if (JF < -zF || JF > 1 + zF || SF < -zF || SF > 1 + zF) continue;
        const VF = RF * IF + KF;
        cF[VF] = 1;
        const tF = bF + Math.min(Math.max(JF, 0), 1) * (rF - bF),
          pF = oF + Math.min(Math.max(SF, 0), 1) * (GF - oF),
          fF = Math.min(iF.width - 1, Math.floor(tF * iF.width)),
          MF = 4 * (Math.min(iF.height - 1, Math.floor(pF * iF.height)) * iF.width + fF),
          eF = iF.pixels[MF + 3] / 255;
        if (0 === eF) continue;
        const DF = 4 * VF,
          LF = FF[DF + 3] / 255 * (1 - eF),
          CF = eF + LF;
        for (let cF = 0; cF < 3; cF++) FF[DF + cF] = (iF.pixels[MF + cF] * kF * eF + FF[DF + cF] * LF) / CF;
        FF[DF + 3] = 255 * CF
      }
  }

  function JF(FF, cF, IF) {
    const KF = FF.get(cF);
    if (void 0 === KF) throw new Error(`no ${IF} was sent for ${cF.slice(0,100)}`);
    return KF
  }
  const SF = {
      pixelsOf(FF) {
        const cF = new OffscreenCanvas(FF.width, FF.height),
          IF = cF.getContext("2d");
        if (!IF) throw new Error("no 2D context");
        return IF.drawImage(FF, 0, 0), FF.close(), {
          width: cF.width,
          height: cF.height,
          pixels: IF.getImageData(0, 0, cF.width, cF.height).data
        }
      },
      async encode(FF, cF) {
        const IF = new OffscreenCanvas(cF, cF),
          KF = IF.getContext("2d");
        if (!KF) throw new Error("no 2D context");
        KF.putImageData(new ImageData(FF, cF, cF), 0, 0);
        const sF = await IF.convertToBlob();
        return new Promise(((FF, cF) => {
          const IF = new FileReader;
          IF.onload = () => {
            FF(IF.result)
          }, IF.onerror = () => {
            var FF;
            cF(null !== (FF = IF.error) && void 0 !== FF ? FF : new Error("the icon did not encode"))
          }, IF.readAsDataURL(sF)
        }))
      }
    },
    VF = globalThis.WorkerGlobalScope;
  void 0 !== VF && globalThis instanceof VF && function(KF, sF) {
    const uF = new Map,
      oF = new Map,
      rF = (FF, cF, IF) => {
        (async () => {
          try {
            KF.postMessage({
              type: "drawn",
              id: FF,
              url: await sF.encode(IF(), cF)
            })
          } catch (AF) {
            KF.postMessage({
              type: "failed",
              message: String(AF)
            })
          }
        })()
      };
    KF.onmessage = KF => {
      let {
        data: zF
      } = KF;
      if ("texture" === zF.type) uF.set(zF.url, sF.pixelsOf(zF.bitmap));
      else if ("model" === zF.type) oF.set(zF.name, {
        geometry: zF.geometry,
        texture: sF.pixelsOf(zF.bitmap)
      });
      else if ("draw" === zF.type) {
        const {
          id: KF,
          top: sF,
          left: bF,
          right: oF,
          itemType: SF,
          size: VF,
          outlineWidth: tF
        } = zF;
        rF(KF, VF, (() => function(KF, sF, uF, bF) {
          const oF = AF(uF, bF),
            rF = oF * FF,
            kF = oF * cF,
            QF = oF * IF,
            YF = Math.max(...sF.boxes.map((FF => FF[4]))),
            zF = uF / 2,
            JF = kF + (uF - kF - kF - YF * QF) / 2,
            SF = (FF, cF, IF) => ({
              x: zF + (FF - IF) * rF,
              y: JF - kF + (FF + IF) * kF + (YF - cF) * QF
            }),
            VF = (FF, cF, IF, KF, AF, uF) => ({
              origin: FF,
              across: {
                x: cF.x - FF.x,
                y: cF.y - FF.y
              },
              down: {
                x: IF.x - FF.x,
                y: IF.y - FF.y
              },
              texture: KF,
              rect: sF.cropFaces ? AF : [0, 0, 1, 1],
              shade: uF
            }),
            tF = new Uint8ClampedArray(uF * uF * 4),
            RF = new Uint8Array(uF * uF),
            pF = iF;
          for (const [FF, cF, IF, AF, iF, GF] of sF.boxes) {
            const sF = VF(SF(AF, iF, GF), SF(AF, iF, IF), SF(AF, cF, GF), KF.right, [1 - GF, 1 - iF, 1 - IF, 1 - cF], pF.right),
              bF = VF(SF(FF, iF, GF), SF(AF, iF, GF), SF(FF, cF, GF), KF.left, [FF, 1 - iF, AF, 1 - cF], pF.left),
              oF = VF(SF(FF, iF, IF), SF(AF, iF, IF), SF(FF, iF, GF), KF.top, [FF, IF, AF, GF], pF.top);
            for (const FF of [sF, bF, oF]) BF(tF, RF, uF, FF)
          }
          return GF(tF, uF, bF, (FF => 1 === RF[FF])), tF
        }({
          top: JF(uF, sF, "texture"),
          left: JF(uF, bF, "texture"),
          right: JF(uF, oF, "texture")
        }, function(FF) {
          return "SlabBlock" === FF ? QF : "StairsBlock" === FF ? YF : kF
        }(SF), VF, tF)))
      } else {
        const {
          id: FF,
          name: cF,
          size: IF,
          outlineWidth: KF
        } = zF;
        rF(FF, IF, (() => {
          const {
            geometry: FF,
            texture: sF
          } = JF(oF, cF, "model");
          return bF(FF, sF, IF, KF)
        }))
      }
    }, KF.postMessage({
      type: "started"
    })
  }(globalThis, SF)
})();