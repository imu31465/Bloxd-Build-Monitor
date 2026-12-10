(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var NN = __webpack_require__.u,
        nN = __webpack_require__.e,
        eN = {},
        tN = {};
      __webpack_require__.u = function(nN) {
        return NN(nN) + (eN.hasOwnProperty(nN) ? "?" + eN[nN] : "")
      }, __webpack_require__.e = function(ON) {
        return nN(ON).catch((function(nN) {
          var VN = tN.hasOwnProperty(ON) ? tN[ON] : 4;
          if (VN < 1) {
            var uN = NN(ON);
            if (nN.message = "Loading chunk " + ON + " failed after 4 retries.\n(" + uN + ")", nN.request = uN, eN[ON] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tN[ON]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === nN.code) {
              var KN = __webpack_require__.miniCssF(ON);
              nN.message = nN.message.replace("Loading chunk", "Loading CSS chunk").replace(uN, KN), nN.request = KN, "function" === typeof reportError ? reportError(nN) : console.error(nN);
              var HN = [];
              return __webpack_require__.f.j(ON, HN), Promise.all(HN)
            }
            throw nN
          }
          return new Promise((function(NN) {
            var nN = 4 - VN + 1;
            setTimeout((function() {
              var nN = "cache-bust=" + Date.now();
              eN[ON] = nN, tN[ON] = VN - 1, NN(__webpack_require__.e(ON))
            }), function(NN) {
              return 500 * Math.pow(2, NN)
            }(nN))
          }))
        }))
      }
    }
  })();
  const NN = Math.SQRT1_2,
    nN = Math.SQRT1_2 / 2,
    eN = Math.sqrt(3) / 2,
    tN = 2 * NN,
    ON = 2 * nN + eN;

  function VN(nN, eN) {
    const tN = eN > 0 ? eN + 1 : 0,
      VN = .6 * nN - eN / NN;
    return Math.max(0, Math.min(VN, (nN - 2 * tN) / ON))
  }
  const uN = [15, 15, 15],
    KN = {
      top: 1,
      left: .85,
      right: .7
    };

  function HN(NN, nN, eN, uN) {
    const {
      vertices: KN,
      uvs: HN,
      indices: FN,
      shades: fN
    } = NN, dN = function(NN, nN) {
      const eN = VN(NN, nN),
        uN = tN * eN,
        KN = ON * eN;
      return {
        left: (NN - uN) / 2,
        top: (NN - KN) / 2,
        width: uN,
        height: KN
      }
    }(eN, uN), LN = new Float32Array(KN.length);
    for (let tN = 0; tN < KN.length; tN += 3) LN[tN] = dN.left + KN[tN] * dN.width, LN[tN + 1] = dN.top + KN[tN + 1] * dN.height, LN[tN + 2] = KN[tN + 2];
    const BN = new Float32Array(eN * eN).fill(-1 / 0),
      jN = new Uint8ClampedArray(eN * eN * 4),
      TN = 255 * NN.alphaCutoff;
    for (let tN = 0; tN < FN.length; tN += 3) {
      const [NN, ON, VN] = [FN[tN], FN[tN + 1], FN[tN + 2]], [uN, KN, rN] = [3 * NN, 3 * ON, 3 * VN], [dN, hN, RN, XN, YN, gN] = [LN[uN], LN[uN + 1], LN[KN], LN[KN + 1], LN[rN], LN[rN + 1]], JN = (RN - dN) * (gN - hN) - (YN - dN) * (XN - hN);
      if (Math.abs(JN) < 1e-9) continue;
      const iN = fN[tN / 3],
        [wN, ZN, bN, GN, sN, cN] = [HN[2 * NN], HN[2 * NN + 1], HN[2 * ON], HN[2 * ON + 1], HN[2 * VN], HN[2 * VN + 1]],
        oN = Math.max(0, Math.floor(Math.min(dN, RN, YN))),
        yN = Math.min(eN - 1, Math.ceil(Math.max(dN, RN, YN))),
        CN = Math.max(0, Math.floor(Math.min(hN, XN, gN))),
        MN = Math.min(eN - 1, Math.ceil(Math.max(hN, XN, gN)));
      for (let tN = CN; tN <= MN; tN++)
        for (let NN = oN; NN <= yN; NN++) {
          const [ON, VN] = [NN + .5, tN + .5], HN = ((ON - dN) * (gN - hN) - (YN - dN) * (VN - hN)) / JN, FN = ((RN - dN) * (VN - hN) - (ON - dN) * (XN - hN)) / JN, fN = 1 - HN - FN;
          if (fN < 0 || HN < 0 || FN < 0) continue;
          const oN = fN * LN[uN + 2] + HN * LN[KN + 2] + FN * LN[rN + 2],
            yN = tN * eN + NN;
          if (oN <= BN[yN]) continue;
          const CN = Math.max(0, Math.min(nN.width - 1, Math.floor((fN * wN + HN * bN + FN * sN) * nN.width))),
            MN = 4 * (Math.max(0, Math.min(nN.height - 1, Math.floor((fN * ZN + HN * GN + FN * cN) * nN.height))) * nN.width + CN);
          nN.pixels[MN + 3] < TN || (BN[yN] = oN, jN[4 * yN] = nN.pixels[MN] * iN, jN[4 * yN + 1] = nN.pixels[MN + 1] * iN, jN[4 * yN + 2] = nN.pixels[MN + 2] * iN, jN[4 * yN + 3] = 255)
        }
    }
    return rN(jN, eN, uN), jN
  }
  let FN = NaN,
    fN = new Int32Array(0);

  function rN(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nN => 0 !== NN[4 * nN + 3];
    const ON = new Uint8Array(nN * nN);
    for (let uN = 0; uN < nN * nN; uN++) ON[uN] = tN(uN) ? 1 : 0;
    const VN = (NN, eN) => NN >= 0 && eN >= 0 && NN < nN && eN < nN && 0 === ON[eN * nN + NN],
      KN = new Float32Array(nN * nN).fill(1 / 0),
      HN = function(NN) {
        if (NN !== FN) {
          const nN = Math.ceil(NN + 1),
            eN = [];
          for (let tN = -nN; tN <= nN; tN++)
            for (let ON = -nN; ON <= nN; ON++) {
              const nN = ON * ON + tN * tN;
              nN > 0 && nN < (NN + 1) ** 2 && eN.push(ON, tN, nN)
            }
          FN = NN, fN = Int32Array.from(eN)
        }
        return fN
      }(eN);
    for (let uN = 0; uN < nN; uN++)
      for (let NN = 0; NN < nN; NN++) {
        if (1 === ON[uN * nN + NN] && (VN(NN - 1, uN) || VN(NN + 1, uN) || VN(NN, uN - 1) || VN(NN, uN + 1)))
          for (let eN = 0; eN < HN.length; eN += 3) {
            const tN = NN + HN[eN],
              ON = uN + HN[eN + 1];
            if (tN >= 0 && ON >= 0 && tN < nN && ON < nN) {
              const NN = ON * nN + tN;
              KN[NN] = Math.min(KN[NN], HN[eN + 2])
            }
          }
      }
    for (let FN = 0; FN < nN * nN; FN++) 1 !== ON[FN] && KN[FN] !== 1 / 0 && (NN.set(uN, 4 * FN), NN[4 * FN + 3] = Math.round(255 * Math.min(1, eN + 1 - Math.sqrt(KN[FN]))))
  }
  const dN = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    LN = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    BN = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const jN = 1e-6;

  function TN(NN, nN, eN, tN) {
    let {
      origin: ON,
      across: VN,
      down: uN,
      texture: KN,
      rect: [HN, FN, fN, rN],
      shade: dN
    } = tN;
    const LN = VN.x * uN.y - VN.y * uN.x;
    if (Math.abs(LN) < 1e-9) return;
    const BN = [ON.x, ON.x + VN.x, ON.x + uN.x, ON.x + VN.x + uN.x],
      TN = [ON.y, ON.y + VN.y, ON.y + uN.y, ON.y + VN.y + uN.y],
      hN = Math.max(0, Math.floor(Math.min(...BN))),
      RN = Math.min(eN - 1, Math.ceil(Math.max(...BN))),
      XN = Math.max(0, Math.floor(Math.min(...TN))),
      YN = Math.min(eN - 1, Math.ceil(Math.max(...TN)));
    for (let gN = XN; gN <= YN; gN++)
      for (let tN = hN; tN <= RN; tN++) {
        const BN = tN + .5 - ON.x,
          TN = gN + .5 - ON.y,
          hN = (BN * uN.y - TN * uN.x) / LN,
          RN = (VN.x * TN - VN.y * BN) / LN;
        if (hN < -jN || hN > 1 + jN || RN < -jN || RN > 1 + jN) continue;
        const XN = gN * eN + tN;
        nN[XN] = 1;
        const YN = HN + Math.min(Math.max(hN, 0), 1) * (fN - HN),
          JN = FN + Math.min(Math.max(RN, 0), 1) * (rN - FN),
          iN = Math.min(KN.width - 1, Math.floor(YN * KN.width)),
          wN = 4 * (Math.min(KN.height - 1, Math.floor(JN * KN.height)) * KN.width + iN),
          ZN = KN.pixels[wN + 3] / 255;
        if (0 === ZN) continue;
        const bN = 4 * XN,
          GN = NN[bN + 3] / 255 * (1 - ZN),
          sN = ZN + GN;
        for (let nN = 0; nN < 3; nN++) NN[bN + nN] = (KN.pixels[wN + nN] * dN * ZN + NN[bN + nN] * GN) / sN;
        NN[bN + 3] = 255 * sN
      }
  }

  function hN(NN, nN, eN) {
    const tN = NN.get(nN);
    if (void 0 === tN) throw new Error(`no ${eN} was sent for ${nN.slice(0,100)}`);
    return tN
  }
  const RN = {
      pixelsOf(NN) {
        const nN = new OffscreenCanvas(NN.width, NN.height),
          eN = nN.getContext("2d");
        if (!eN) throw new Error("no 2D context");
        return eN.drawImage(NN, 0, 0), NN.close(), {
          width: nN.width,
          height: nN.height,
          pixels: eN.getImageData(0, 0, nN.width, nN.height).data
        }
      },
      async encode(NN, nN) {
        const eN = new OffscreenCanvas(nN, nN),
          tN = eN.getContext("2d");
        if (!tN) throw new Error("no 2D context");
        tN.putImageData(new ImageData(NN, nN, nN), 0, 0);
        const ON = await eN.convertToBlob();
        return new Promise(((NN, nN) => {
          const eN = new FileReader;
          eN.onload = () => {
            NN(eN.result)
          }, eN.onerror = () => {
            var NN;
            nN(null !== (NN = eN.error) && void 0 !== NN ? NN : new Error("the icon did not encode"))
          }, eN.readAsDataURL(ON)
        }))
      }
    },
    XN = globalThis.WorkerGlobalScope;
  void 0 !== XN && globalThis instanceof XN && function(tN, ON) {
    const uN = new Map,
      FN = new Map,
      fN = (NN, nN, eN) => {
        (async () => {
          try {
            tN.postMessage({
              type: "drawn",
              id: NN,
              url: await ON.encode(eN(), nN)
            })
          } catch (VN) {
            tN.postMessage({
              type: "failed",
              message: String(VN)
            })
          }
        })()
      };
    tN.onmessage = tN => {
      let {
        data: jN
      } = tN;
      if ("texture" === jN.type) uN.set(jN.url, ON.pixelsOf(jN.bitmap));
      else if ("model" === jN.type) FN.set(jN.name, {
        geometry: jN.geometry,
        texture: ON.pixelsOf(jN.bitmap)
      });
      else if ("draw" === jN.type) {
        const {
          id: tN,
          top: ON,
          left: HN,
          right: FN,
          itemType: RN,
          size: XN,
          outlineWidth: YN
        } = jN;
        fN(tN, XN, (() => function(tN, ON, uN, HN) {
          const FN = VN(uN, HN),
            fN = FN * NN,
            dN = FN * nN,
            LN = FN * eN,
            BN = Math.max(...ON.boxes.map((NN => NN[4]))),
            jN = uN / 2,
            hN = dN + (uN - dN - dN - BN * LN) / 2,
            RN = (NN, nN, eN) => ({
              x: jN + (NN - eN) * fN,
              y: hN - dN + (NN + eN) * dN + (BN - nN) * LN
            }),
            XN = (NN, nN, eN, tN, VN, uN) => ({
              origin: NN,
              across: {
                x: nN.x - NN.x,
                y: nN.y - NN.y
              },
              down: {
                x: eN.x - NN.x,
                y: eN.y - NN.y
              },
              texture: tN,
              rect: ON.cropFaces ? VN : [0, 0, 1, 1],
              shade: uN
            }),
            YN = new Uint8ClampedArray(uN * uN * 4),
            gN = new Uint8Array(uN * uN),
            JN = KN;
          for (const [NN, nN, eN, VN, KN, rN] of ON.boxes) {
            const ON = XN(RN(VN, KN, rN), RN(VN, KN, eN), RN(VN, nN, rN), tN.right, [1 - rN, 1 - KN, 1 - eN, 1 - nN], JN.right),
              HN = XN(RN(NN, KN, rN), RN(VN, KN, rN), RN(NN, nN, rN), tN.left, [NN, 1 - KN, VN, 1 - nN], JN.left),
              FN = XN(RN(NN, KN, eN), RN(VN, KN, eN), RN(NN, KN, rN), tN.top, [NN, eN, VN, rN], JN.top);
            for (const NN of [ON, HN, FN]) TN(YN, gN, uN, NN)
          }
          return rN(YN, uN, HN, (NN => 1 === gN[NN])), YN
        }({
          top: hN(uN, ON, "texture"),
          left: hN(uN, HN, "texture"),
          right: hN(uN, FN, "texture")
        }, function(NN) {
          return "SlabBlock" === NN ? LN : "StairsBlock" === NN ? BN : dN
        }(RN), XN, YN)))
      } else {
        const {
          id: NN,
          name: nN,
          size: eN,
          outlineWidth: tN
        } = jN;
        fN(NN, eN, (() => {
          const {
            geometry: NN,
            texture: ON
          } = hN(FN, nN, "model");
          return HN(NN, ON, eN, tN)
        }))
      }
    }, tN.postMessage({
      type: "started"
    })
  }(globalThis, RN)
})();