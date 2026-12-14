(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var TT = __webpack_require__.u,
        wT = __webpack_require__.e,
        NT = {},
        dT = {};
      __webpack_require__.u = function(wT) {
        return TT(wT) + (NT.hasOwnProperty(wT) ? "?" + NT[wT] : "")
      }, __webpack_require__.e = function(yT) {
        return wT(yT).catch((function(wT) {
          var rT = dT.hasOwnProperty(yT) ? dT[yT] : 4;
          if (rT < 1) {
            var xT = TT(yT);
            if (wT.message = "Loading chunk " + yT + " failed after 4 retries.\n(" + xT + ")", wT.request = xT, NT[yT] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dT[yT]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wT.code) {
              var YT = __webpack_require__.miniCssF(yT);
              wT.message = wT.message.replace("Loading chunk", "Loading CSS chunk").replace(xT, YT), wT.request = YT, "function" === typeof reportError ? reportError(wT) : console.error(wT);
              var GT = [];
              return __webpack_require__.f.j(yT, GT), Promise.all(GT)
            }
            throw wT
          }
          return new Promise((function(TT) {
            var wT = 4 - rT + 1;
            setTimeout((function() {
              var wT = "cache-bust=" + Date.now();
              NT[yT] = wT, dT[yT] = rT - 1, TT(__webpack_require__.e(yT))
            }), function(TT) {
              return 500 * Math.pow(2, TT)
            }(wT))
          }))
        }))
      }
    }
  })();
  const TT = Math.SQRT1_2,
    wT = Math.SQRT1_2 / 2,
    NT = Math.sqrt(3) / 2,
    dT = 2 * TT,
    yT = 2 * wT + NT;

  function rT(wT, NT) {
    const dT = NT > 0 ? NT + 1 : 0,
      rT = .6 * wT - NT / TT;
    return Math.max(0, Math.min(rT, (wT - 2 * dT) / yT))
  }
  const xT = [15, 15, 15],
    YT = {
      top: 1,
      left: .85,
      right: .7
    };

  function GT(TT, wT, NT, xT) {
    const {
      vertices: YT,
      uvs: GT,
      indices: oT,
      shades: VT
    } = TT, mT = function(TT, wT) {
      const NT = rT(TT, wT),
        xT = dT * NT,
        YT = yT * NT;
      return {
        left: (TT - xT) / 2,
        top: (TT - YT) / 2,
        width: xT,
        height: YT
      }
    }(NT, xT), WT = new Float32Array(YT.length);
    for (let dT = 0; dT < YT.length; dT += 3) WT[dT] = mT.left + YT[dT] * mT.width, WT[dT + 1] = mT.top + YT[dT + 1] * mT.height, WT[dT + 2] = YT[dT + 2];
    const BT = new Float32Array(NT * NT).fill(-1 / 0),
      FT = new Uint8ClampedArray(NT * NT * 4),
      RT = 255 * TT.alphaCutoff;
    for (let dT = 0; dT < oT.length; dT += 3) {
      const [TT, yT, rT] = [oT[dT], oT[dT + 1], oT[dT + 2]], [xT, YT, hT] = [3 * TT, 3 * yT, 3 * rT], [mT, ST, AT, DT, MT, uT] = [WT[xT], WT[xT + 1], WT[YT], WT[YT + 1], WT[hT], WT[hT + 1]], fT = (AT - mT) * (uT - ST) - (MT - mT) * (DT - ST);
      if (Math.abs(fT) < 1e-9) continue;
      const kT = VT[dT / 3],
        [XT, UT, lT, bT, gT, eT] = [GT[2 * TT], GT[2 * TT + 1], GT[2 * yT], GT[2 * yT + 1], GT[2 * rT], GT[2 * rT + 1]],
        LT = Math.max(0, Math.floor(Math.min(mT, AT, MT))),
        ET = Math.min(NT - 1, Math.ceil(Math.max(mT, AT, MT))),
        iT = Math.max(0, Math.floor(Math.min(ST, DT, uT))),
        cT = Math.min(NT - 1, Math.ceil(Math.max(ST, DT, uT)));
      for (let dT = iT; dT <= cT; dT++)
        for (let TT = LT; TT <= ET; TT++) {
          const [yT, rT] = [TT + .5, dT + .5], GT = ((yT - mT) * (uT - ST) - (MT - mT) * (rT - ST)) / fT, oT = ((AT - mT) * (rT - ST) - (yT - mT) * (DT - ST)) / fT, VT = 1 - GT - oT;
          if (VT < 0 || GT < 0 || oT < 0) continue;
          const LT = VT * WT[xT + 2] + GT * WT[YT + 2] + oT * WT[hT + 2],
            ET = dT * NT + TT;
          if (LT <= BT[ET]) continue;
          const iT = Math.max(0, Math.min(wT.width - 1, Math.floor((VT * XT + GT * lT + oT * gT) * wT.width))),
            cT = 4 * (Math.max(0, Math.min(wT.height - 1, Math.floor((VT * UT + GT * bT + oT * eT) * wT.height))) * wT.width + iT);
          wT.pixels[cT + 3] < RT || (BT[ET] = LT, FT[4 * ET] = wT.pixels[cT] * kT, FT[4 * ET + 1] = wT.pixels[cT + 1] * kT, FT[4 * ET + 2] = wT.pixels[cT + 2] * kT, FT[4 * ET + 3] = 255)
        }
    }
    return hT(FT, NT, xT), FT
  }
  let oT = NaN,
    VT = new Int32Array(0);

  function hT(TT, wT, NT) {
    let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wT => 0 !== TT[4 * wT + 3];
    const yT = new Uint8Array(wT * wT);
    for (let xT = 0; xT < wT * wT; xT++) yT[xT] = dT(xT) ? 1 : 0;
    const rT = (TT, NT) => TT >= 0 && NT >= 0 && TT < wT && NT < wT && 0 === yT[NT * wT + TT],
      YT = new Float32Array(wT * wT).fill(1 / 0),
      GT = function(TT) {
        if (TT !== oT) {
          const wT = Math.ceil(TT + 1),
            NT = [];
          for (let dT = -wT; dT <= wT; dT++)
            for (let yT = -wT; yT <= wT; yT++) {
              const wT = yT * yT + dT * dT;
              wT > 0 && wT < (TT + 1) ** 2 && NT.push(yT, dT, wT)
            }
          oT = TT, VT = Int32Array.from(NT)
        }
        return VT
      }(NT);
    for (let xT = 0; xT < wT; xT++)
      for (let TT = 0; TT < wT; TT++) {
        if (1 === yT[xT * wT + TT] && (rT(TT - 1, xT) || rT(TT + 1, xT) || rT(TT, xT - 1) || rT(TT, xT + 1)))
          for (let NT = 0; NT < GT.length; NT += 3) {
            const dT = TT + GT[NT],
              yT = xT + GT[NT + 1];
            if (dT >= 0 && yT >= 0 && dT < wT && yT < wT) {
              const TT = yT * wT + dT;
              YT[TT] = Math.min(YT[TT], GT[NT + 2])
            }
          }
      }
    for (let oT = 0; oT < wT * wT; oT++) 1 !== yT[oT] && YT[oT] !== 1 / 0 && (TT.set(xT, 4 * oT), TT[4 * oT + 3] = Math.round(255 * Math.min(1, NT + 1 - Math.sqrt(YT[oT]))))
  }
  const mT = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    WT = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    BT = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const FT = 1e-6;

  function RT(TT, wT, NT, dT) {
    let {
      origin: yT,
      across: rT,
      down: xT,
      texture: YT,
      rect: [GT, oT, VT, hT],
      shade: mT
    } = dT;
    const WT = rT.x * xT.y - rT.y * xT.x;
    if (Math.abs(WT) < 1e-9) return;
    const BT = [yT.x, yT.x + rT.x, yT.x + xT.x, yT.x + rT.x + xT.x],
      RT = [yT.y, yT.y + rT.y, yT.y + xT.y, yT.y + rT.y + xT.y],
      ST = Math.max(0, Math.floor(Math.min(...BT))),
      AT = Math.min(NT - 1, Math.ceil(Math.max(...BT))),
      DT = Math.max(0, Math.floor(Math.min(...RT))),
      MT = Math.min(NT - 1, Math.ceil(Math.max(...RT)));
    for (let uT = DT; uT <= MT; uT++)
      for (let dT = ST; dT <= AT; dT++) {
        const BT = dT + .5 - yT.x,
          RT = uT + .5 - yT.y,
          ST = (BT * xT.y - RT * xT.x) / WT,
          AT = (rT.x * RT - rT.y * BT) / WT;
        if (ST < -FT || ST > 1 + FT || AT < -FT || AT > 1 + FT) continue;
        const DT = uT * NT + dT;
        wT[DT] = 1;
        const MT = GT + Math.min(Math.max(ST, 0), 1) * (VT - GT),
          fT = oT + Math.min(Math.max(AT, 0), 1) * (hT - oT),
          kT = Math.min(YT.width - 1, Math.floor(MT * YT.width)),
          XT = 4 * (Math.min(YT.height - 1, Math.floor(fT * YT.height)) * YT.width + kT),
          UT = YT.pixels[XT + 3] / 255;
        if (0 === UT) continue;
        const lT = 4 * DT,
          bT = TT[lT + 3] / 255 * (1 - UT),
          gT = UT + bT;
        for (let wT = 0; wT < 3; wT++) TT[lT + wT] = (YT.pixels[XT + wT] * mT * UT + TT[lT + wT] * bT) / gT;
        TT[lT + 3] = 255 * gT
      }
  }

  function ST(TT, wT, NT) {
    const dT = TT.get(wT);
    if (void 0 === dT) throw new Error(`no ${NT} was sent for ${wT.slice(0,100)}`);
    return dT
  }
  const AT = {
      pixelsOf(TT) {
        const wT = new OffscreenCanvas(TT.width, TT.height),
          NT = wT.getContext("2d");
        if (!NT) throw new Error("no 2D context");
        return NT.drawImage(TT, 0, 0), TT.close(), {
          width: wT.width,
          height: wT.height,
          pixels: NT.getImageData(0, 0, wT.width, wT.height).data
        }
      },
      async encode(TT, wT) {
        const NT = new OffscreenCanvas(wT, wT),
          dT = NT.getContext("2d");
        if (!dT) throw new Error("no 2D context");
        dT.putImageData(new ImageData(TT, wT, wT), 0, 0);
        const yT = await NT.convertToBlob();
        return new Promise(((TT, wT) => {
          const NT = new FileReader;
          NT.onload = () => {
            TT(NT.result)
          }, NT.onerror = () => {
            var TT;
            wT(null !== (TT = NT.error) && void 0 !== TT ? TT : new Error("the icon did not encode"))
          }, NT.readAsDataURL(yT)
        }))
      }
    },
    DT = globalThis.WorkerGlobalScope;
  void 0 !== DT && globalThis instanceof DT && function(dT, yT) {
    const xT = new Map,
      oT = new Map,
      VT = (TT, wT, NT) => {
        (async () => {
          try {
            dT.postMessage({
              type: "drawn",
              id: TT,
              url: await yT.encode(NT(), wT)
            })
          } catch (rT) {
            dT.postMessage({
              type: "failed",
              message: String(rT)
            })
          }
        })()
      };
    dT.onmessage = dT => {
      let {
        data: FT
      } = dT;
      if ("texture" === FT.type) xT.set(FT.url, yT.pixelsOf(FT.bitmap));
      else if ("model" === FT.type) oT.set(FT.name, {
        geometry: FT.geometry,
        texture: yT.pixelsOf(FT.bitmap)
      });
      else if ("draw" === FT.type) {
        const {
          id: dT,
          top: yT,
          left: GT,
          right: oT,
          itemType: AT,
          size: DT,
          outlineWidth: MT
        } = FT;
        VT(dT, DT, (() => function(dT, yT, xT, GT) {
          const oT = rT(xT, GT),
            VT = oT * TT,
            mT = oT * wT,
            WT = oT * NT,
            BT = Math.max(...yT.boxes.map((TT => TT[4]))),
            FT = xT / 2,
            ST = mT + (xT - mT - mT - BT * WT) / 2,
            AT = (TT, wT, NT) => ({
              x: FT + (TT - NT) * VT,
              y: ST - mT + (TT + NT) * mT + (BT - wT) * WT
            }),
            DT = (TT, wT, NT, dT, rT, xT) => ({
              origin: TT,
              across: {
                x: wT.x - TT.x,
                y: wT.y - TT.y
              },
              down: {
                x: NT.x - TT.x,
                y: NT.y - TT.y
              },
              texture: dT,
              rect: yT.cropFaces ? rT : [0, 0, 1, 1],
              shade: xT
            }),
            MT = new Uint8ClampedArray(xT * xT * 4),
            uT = new Uint8Array(xT * xT),
            fT = YT;
          for (const [TT, wT, NT, rT, YT, hT] of yT.boxes) {
            const yT = DT(AT(rT, YT, hT), AT(rT, YT, NT), AT(rT, wT, hT), dT.right, [1 - hT, 1 - YT, 1 - NT, 1 - wT], fT.right),
              GT = DT(AT(TT, YT, hT), AT(rT, YT, hT), AT(TT, wT, hT), dT.left, [TT, 1 - YT, rT, 1 - wT], fT.left),
              oT = DT(AT(TT, YT, NT), AT(rT, YT, NT), AT(TT, YT, hT), dT.top, [TT, NT, rT, hT], fT.top);
            for (const TT of [yT, GT, oT]) RT(MT, uT, xT, TT)
          }
          return hT(MT, xT, GT, (TT => 1 === uT[TT])), MT
        }({
          top: ST(xT, yT, "texture"),
          left: ST(xT, GT, "texture"),
          right: ST(xT, oT, "texture")
        }, function(TT) {
          return "SlabBlock" === TT ? WT : "StairsBlock" === TT ? BT : mT
        }(AT), DT, MT)))
      } else {
        const {
          id: TT,
          name: wT,
          size: NT,
          outlineWidth: dT
        } = FT;
        VT(TT, NT, (() => {
          const {
            geometry: TT,
            texture: yT
          } = ST(oT, wT, "model");
          return GT(TT, yT, NT, dT)
        }))
      }
    }, dT.postMessage({
      type: "started"
    })
  }(globalThis, AT)
})();