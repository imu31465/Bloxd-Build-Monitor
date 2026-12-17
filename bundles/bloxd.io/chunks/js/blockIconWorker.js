(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        jU = __webpack_require__.e,
        eU = {},
        nU = {};
      __webpack_require__.u = function(jU) {
        return UU(jU) + (eU.hasOwnProperty(jU) ? "?" + eU[jU] : "")
      }, __webpack_require__.e = function(FU) {
        return jU(FU).catch((function(jU) {
          var OU = nU.hasOwnProperty(FU) ? nU[FU] : 4;
          if (OU < 1) {
            var pU = UU(FU);
            if (jU.message = "Loading chunk " + FU + " failed after 4 retries.\n(" + pU + ")", jU.request = pU, eU[FU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete nU[FU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jU.code) {
              var KU = __webpack_require__.miniCssF(FU);
              jU.message = jU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, KU), jU.request = KU, "function" === typeof reportError ? reportError(jU) : console.error(jU);
              var TU = [];
              return __webpack_require__.f.j(FU, TU), Promise.all(TU)
            }
            throw jU
          }
          return new Promise((function(UU) {
            var jU = 4 - OU + 1;
            setTimeout((function() {
              var jU = "cache-bust=" + Date.now();
              eU[FU] = jU, nU[FU] = OU - 1, UU(__webpack_require__.e(FU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(jU))
          }))
        }))
      }
    }
  })();
  const UU = Math.SQRT1_2,
    jU = Math.SQRT1_2 / 2,
    eU = Math.sqrt(3) / 2,
    nU = 2 * UU,
    FU = 2 * jU + eU;

  function OU(jU, eU) {
    const nU = eU > 0 ? eU + 1 : 0,
      OU = .6 * jU - eU / UU;
    return Math.max(0, Math.min(OU, (jU - 2 * nU) / FU))
  }
  const pU = [15, 15, 15],
    KU = {
      top: 1,
      left: .85,
      right: .7
    };

  function TU(UU, jU, eU, pU) {
    const {
      vertices: KU,
      uvs: TU,
      indices: wU,
      shades: qU
    } = UU, AU = function(UU, jU) {
      const eU = OU(UU, jU),
        pU = nU * eU,
        KU = FU * eU;
      return {
        left: (UU - pU) / 2,
        top: (UU - KU) / 2,
        width: pU,
        height: KU
      }
    }(eU, pU), lU = new Float32Array(KU.length);
    for (let nU = 0; nU < KU.length; nU += 3) lU[nU] = AU.left + KU[nU] * AU.width, lU[nU + 1] = AU.top + KU[nU + 1] * AU.height, lU[nU + 2] = KU[nU + 2];
    const JU = new Float32Array(eU * eU).fill(-1 / 0),
      WU = new Uint8ClampedArray(eU * eU * 4),
      aU = 255 * UU.alphaCutoff;
    for (let nU = 0; nU < wU.length; nU += 3) {
      const [UU, FU, OU] = [wU[nU], wU[nU + 1], wU[nU + 2]], [pU, KU, uU] = [3 * UU, 3 * FU, 3 * OU], [AU, zU, fU, tU, HU, DU] = [lU[pU], lU[pU + 1], lU[KU], lU[KU + 1], lU[uU], lU[uU + 1]], RU = (fU - AU) * (DU - zU) - (HU - AU) * (tU - zU);
      if (Math.abs(RU) < 1e-9) continue;
      const LU = qU[nU / 3],
        [SU, cU, NU, XU, oU, EU] = [TU[2 * UU], TU[2 * UU + 1], TU[2 * FU], TU[2 * FU + 1], TU[2 * OU], TU[2 * OU + 1]],
        BU = Math.max(0, Math.floor(Math.min(AU, fU, HU))),
        ZU = Math.min(eU - 1, Math.ceil(Math.max(AU, fU, HU))),
        rU = Math.max(0, Math.floor(Math.min(zU, tU, DU))),
        YU = Math.min(eU - 1, Math.ceil(Math.max(zU, tU, DU)));
      for (let nU = rU; nU <= YU; nU++)
        for (let UU = BU; UU <= ZU; UU++) {
          const [FU, OU] = [UU + .5, nU + .5], TU = ((FU - AU) * (DU - zU) - (HU - AU) * (OU - zU)) / RU, wU = ((fU - AU) * (OU - zU) - (FU - AU) * (tU - zU)) / RU, qU = 1 - TU - wU;
          if (qU < 0 || TU < 0 || wU < 0) continue;
          const BU = qU * lU[pU + 2] + TU * lU[KU + 2] + wU * lU[uU + 2],
            ZU = nU * eU + UU;
          if (BU <= JU[ZU]) continue;
          const rU = Math.max(0, Math.min(jU.width - 1, Math.floor((qU * SU + TU * NU + wU * oU) * jU.width))),
            YU = 4 * (Math.max(0, Math.min(jU.height - 1, Math.floor((qU * cU + TU * XU + wU * EU) * jU.height))) * jU.width + rU);
          jU.pixels[YU + 3] < aU || (JU[ZU] = BU, WU[4 * ZU] = jU.pixels[YU] * LU, WU[4 * ZU + 1] = jU.pixels[YU + 1] * LU, WU[4 * ZU + 2] = jU.pixels[YU + 2] * LU, WU[4 * ZU + 3] = 255)
        }
    }
    return uU(WU, eU, pU), WU
  }
  let wU = NaN,
    qU = new Int32Array(0);

  function uU(UU, jU, eU) {
    let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jU => 0 !== UU[4 * jU + 3];
    const FU = new Uint8Array(jU * jU);
    for (let pU = 0; pU < jU * jU; pU++) FU[pU] = nU(pU) ? 1 : 0;
    const OU = (UU, eU) => UU >= 0 && eU >= 0 && UU < jU && eU < jU && 0 === FU[eU * jU + UU],
      KU = new Float32Array(jU * jU).fill(1 / 0),
      TU = function(UU) {
        if (UU !== wU) {
          const jU = Math.ceil(UU + 1),
            eU = [];
          for (let nU = -jU; nU <= jU; nU++)
            for (let FU = -jU; FU <= jU; FU++) {
              const jU = FU * FU + nU * nU;
              jU > 0 && jU < (UU + 1) ** 2 && eU.push(FU, nU, jU)
            }
          wU = UU, qU = Int32Array.from(eU)
        }
        return qU
      }(eU);
    for (let pU = 0; pU < jU; pU++)
      for (let UU = 0; UU < jU; UU++) {
        if (1 === FU[pU * jU + UU] && (OU(UU - 1, pU) || OU(UU + 1, pU) || OU(UU, pU - 1) || OU(UU, pU + 1)))
          for (let eU = 0; eU < TU.length; eU += 3) {
            const nU = UU + TU[eU],
              FU = pU + TU[eU + 1];
            if (nU >= 0 && FU >= 0 && nU < jU && FU < jU) {
              const UU = FU * jU + nU;
              KU[UU] = Math.min(KU[UU], TU[eU + 2])
            }
          }
      }
    for (let wU = 0; wU < jU * jU; wU++) 1 !== FU[wU] && KU[wU] !== 1 / 0 && (UU.set(pU, 4 * wU), UU[4 * wU + 3] = Math.round(255 * Math.min(1, eU + 1 - Math.sqrt(KU[wU]))))
  }
  const AU = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    lU = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    JU = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const WU = 1e-6;

  function aU(UU, jU, eU, nU) {
    let {
      origin: FU,
      across: OU,
      down: pU,
      texture: KU,
      rect: [TU, wU, qU, uU],
      shade: AU
    } = nU;
    const lU = OU.x * pU.y - OU.y * pU.x;
    if (Math.abs(lU) < 1e-9) return;
    const JU = [FU.x, FU.x + OU.x, FU.x + pU.x, FU.x + OU.x + pU.x],
      aU = [FU.y, FU.y + OU.y, FU.y + pU.y, FU.y + OU.y + pU.y],
      zU = Math.max(0, Math.floor(Math.min(...JU))),
      fU = Math.min(eU - 1, Math.ceil(Math.max(...JU))),
      tU = Math.max(0, Math.floor(Math.min(...aU))),
      HU = Math.min(eU - 1, Math.ceil(Math.max(...aU)));
    for (let DU = tU; DU <= HU; DU++)
      for (let nU = zU; nU <= fU; nU++) {
        const JU = nU + .5 - FU.x,
          aU = DU + .5 - FU.y,
          zU = (JU * pU.y - aU * pU.x) / lU,
          fU = (OU.x * aU - OU.y * JU) / lU;
        if (zU < -WU || zU > 1 + WU || fU < -WU || fU > 1 + WU) continue;
        const tU = DU * eU + nU;
        jU[tU] = 1;
        const HU = TU + Math.min(Math.max(zU, 0), 1) * (qU - TU),
          RU = wU + Math.min(Math.max(fU, 0), 1) * (uU - wU),
          LU = Math.min(KU.width - 1, Math.floor(HU * KU.width)),
          SU = 4 * (Math.min(KU.height - 1, Math.floor(RU * KU.height)) * KU.width + LU),
          cU = KU.pixels[SU + 3] / 255;
        if (0 === cU) continue;
        const NU = 4 * tU,
          XU = UU[NU + 3] / 255 * (1 - cU),
          oU = cU + XU;
        for (let jU = 0; jU < 3; jU++) UU[NU + jU] = (KU.pixels[SU + jU] * AU * cU + UU[NU + jU] * XU) / oU;
        UU[NU + 3] = 255 * oU
      }
  }

  function zU(UU, jU, eU) {
    const nU = UU.get(jU);
    if (void 0 === nU) throw new Error(`no ${eU} was sent for ${jU.slice(0,100)}`);
    return nU
  }
  const fU = {
      pixelsOf(UU) {
        const jU = new OffscreenCanvas(UU.width, UU.height),
          eU = jU.getContext("2d");
        if (!eU) throw new Error("no 2D context");
        return eU.drawImage(UU, 0, 0), UU.close(), {
          width: jU.width,
          height: jU.height,
          pixels: eU.getImageData(0, 0, jU.width, jU.height).data
        }
      },
      async encode(UU, jU) {
        const eU = new OffscreenCanvas(jU, jU),
          nU = eU.getContext("2d");
        if (!nU) throw new Error("no 2D context");
        nU.putImageData(new ImageData(UU, jU, jU), 0, 0);
        const FU = await eU.convertToBlob();
        return new Promise(((UU, jU) => {
          const eU = new FileReader;
          eU.onload = () => {
            UU(eU.result)
          }, eU.onerror = () => {
            var UU;
            jU(null !== (UU = eU.error) && void 0 !== UU ? UU : new Error("the icon did not encode"))
          }, eU.readAsDataURL(FU)
        }))
      }
    },
    tU = globalThis.WorkerGlobalScope;
  void 0 !== tU && globalThis instanceof tU && function(nU, FU) {
    const pU = new Map,
      wU = new Map,
      qU = (UU, jU, eU) => {
        (async () => {
          try {
            nU.postMessage({
              type: "drawn",
              id: UU,
              url: await FU.encode(eU(), jU)
            })
          } catch (OU) {
            nU.postMessage({
              type: "failed",
              message: String(OU)
            })
          }
        })()
      };
    nU.onmessage = nU => {
      let {
        data: WU
      } = nU;
      if ("texture" === WU.type) pU.set(WU.url, FU.pixelsOf(WU.bitmap));
      else if ("model" === WU.type) wU.set(WU.name, {
        geometry: WU.geometry,
        texture: FU.pixelsOf(WU.bitmap)
      });
      else if ("draw" === WU.type) {
        const {
          id: nU,
          top: FU,
          left: TU,
          right: wU,
          itemType: fU,
          size: tU,
          outlineWidth: HU
        } = WU;
        qU(nU, tU, (() => function(nU, FU, pU, TU) {
          const wU = OU(pU, TU),
            qU = wU * UU,
            AU = wU * jU,
            lU = wU * eU,
            JU = Math.max(...FU.boxes.map((UU => UU[4]))),
            WU = pU / 2,
            zU = AU + (pU - AU - AU - JU * lU) / 2,
            fU = (UU, jU, eU) => ({
              x: WU + (UU - eU) * qU,
              y: zU - AU + (UU + eU) * AU + (JU - jU) * lU
            }),
            tU = (UU, jU, eU, nU, OU, pU) => ({
              origin: UU,
              across: {
                x: jU.x - UU.x,
                y: jU.y - UU.y
              },
              down: {
                x: eU.x - UU.x,
                y: eU.y - UU.y
              },
              texture: nU,
              rect: FU.cropFaces ? OU : [0, 0, 1, 1],
              shade: pU
            }),
            HU = new Uint8ClampedArray(pU * pU * 4),
            DU = new Uint8Array(pU * pU),
            RU = KU;
          for (const [UU, jU, eU, OU, KU, uU] of FU.boxes) {
            const FU = tU(fU(OU, KU, uU), fU(OU, KU, eU), fU(OU, jU, uU), nU.right, [1 - uU, 1 - KU, 1 - eU, 1 - jU], RU.right),
              TU = tU(fU(UU, KU, uU), fU(OU, KU, uU), fU(UU, jU, uU), nU.left, [UU, 1 - KU, OU, 1 - jU], RU.left),
              wU = tU(fU(UU, KU, eU), fU(OU, KU, eU), fU(UU, KU, uU), nU.top, [UU, eU, OU, uU], RU.top);
            for (const UU of [FU, TU, wU]) aU(HU, DU, pU, UU)
          }
          return uU(HU, pU, TU, (UU => 1 === DU[UU])), HU
        }({
          top: zU(pU, FU, "texture"),
          left: zU(pU, TU, "texture"),
          right: zU(pU, wU, "texture")
        }, function(UU) {
          return "SlabBlock" === UU ? lU : "StairsBlock" === UU ? JU : AU
        }(fU), tU, HU)))
      } else {
        const {
          id: UU,
          name: jU,
          size: eU,
          outlineWidth: nU
        } = WU;
        qU(UU, eU, (() => {
          const {
            geometry: UU,
            texture: FU
          } = zU(wU, jU, "model");
          return TU(UU, FU, eU, nU)
        }))
      }
    }, nU.postMessage({
      type: "started"
    })
  }(globalThis, fU)
})();