(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        JI = __webpack_require__.e,
        iI = {},
        pI = {};
      __webpack_require__.u = function(JI) {
        return II(JI) + (iI.hasOwnProperty(JI) ? "?" + iI[JI] : "")
      }, __webpack_require__.e = function(rI) {
        return JI(rI).catch((function(JI) {
          var mI = pI.hasOwnProperty(rI) ? pI[rI] : 4;
          if (mI < 1) {
            var EI = II(rI);
            if (JI.message = "Loading chunk " + rI + " failed after 4 retries.\n(" + EI + ")", JI.request = EI, iI[rI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pI[rI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JI.code) {
              var gI = __webpack_require__.miniCssF(rI);
              JI.message = JI.message.replace("Loading chunk", "Loading CSS chunk").replace(EI, gI), JI.request = gI, "function" === typeof reportError ? reportError(JI) : console.error(JI);
              var wI = [];
              return __webpack_require__.f.j(rI, wI), Promise.all(wI)
            }
            throw JI
          }
          return new Promise((function(II) {
            var JI = 4 - mI + 1;
            setTimeout((function() {
              var JI = "cache-bust=" + Date.now();
              iI[rI] = JI, pI[rI] = mI - 1, II(__webpack_require__.e(rI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(JI))
          }))
        }))
      }
    }
  })();
  const II = Math.SQRT1_2,
    JI = Math.SQRT1_2 / 2,
    iI = Math.sqrt(3) / 2,
    pI = 2 * II,
    rI = 2 * JI + iI;

  function mI(JI, iI) {
    const pI = iI > 0 ? iI + 1 : 0,
      mI = .6 * JI - iI / II;
    return Math.max(0, Math.min(mI, (JI - 2 * pI) / rI))
  }
  const EI = [15, 15, 15],
    gI = {
      top: 1,
      left: .85,
      right: .7
    };

  function wI(II, JI, iI, EI) {
    const {
      vertices: gI,
      uvs: wI,
      indices: MI,
      shades: uI
    } = II, kI = function(II, JI) {
      const iI = mI(II, JI),
        EI = pI * iI,
        gI = rI * iI;
      return {
        left: (II - EI) / 2,
        top: (II - gI) / 2,
        width: EI,
        height: gI
      }
    }(iI, EI), eI = new Float32Array(gI.length);
    for (let pI = 0; pI < gI.length; pI += 3) eI[pI] = kI.left + gI[pI] * kI.width, eI[pI + 1] = kI.top + gI[pI + 1] * kI.height, eI[pI + 2] = gI[pI + 2];
    const PI = new Float32Array(iI * iI).fill(-1 / 0),
      DI = new Uint8ClampedArray(iI * iI * 4),
      LI = 255 * II.alphaCutoff;
    for (let pI = 0; pI < MI.length; pI += 3) {
      const [II, rI, mI] = [MI[pI], MI[pI + 1], MI[pI + 2]], [EI, gI, xI] = [3 * II, 3 * rI, 3 * mI], [kI, XI, HI, qI, hI, ZI] = [eI[EI], eI[EI + 1], eI[gI], eI[gI + 1], eI[xI], eI[xI + 1]], KI = (HI - kI) * (ZI - XI) - (hI - kI) * (qI - XI);
      if (Math.abs(KI) < 1e-9) continue;
      const yI = uI[pI / 3],
        [cI, nI, CI, FI, NI, AI] = [wI[2 * II], wI[2 * II + 1], wI[2 * rI], wI[2 * rI + 1], wI[2 * mI], wI[2 * mI + 1]],
        VI = Math.max(0, Math.floor(Math.min(kI, HI, hI))),
        bI = Math.min(iI - 1, Math.ceil(Math.max(kI, HI, hI))),
        WI = Math.max(0, Math.floor(Math.min(XI, qI, ZI))),
        GI = Math.min(iI - 1, Math.ceil(Math.max(XI, qI, ZI)));
      for (let pI = WI; pI <= GI; pI++)
        for (let II = VI; II <= bI; II++) {
          const [rI, mI] = [II + .5, pI + .5], wI = ((rI - kI) * (ZI - XI) - (hI - kI) * (mI - XI)) / KI, MI = ((HI - kI) * (mI - XI) - (rI - kI) * (qI - XI)) / KI, uI = 1 - wI - MI;
          if (uI < 0 || wI < 0 || MI < 0) continue;
          const VI = uI * eI[EI + 2] + wI * eI[gI + 2] + MI * eI[xI + 2],
            bI = pI * iI + II;
          if (VI <= PI[bI]) continue;
          const WI = Math.max(0, Math.min(JI.width - 1, Math.floor((uI * cI + wI * CI + MI * NI) * JI.width))),
            GI = 4 * (Math.max(0, Math.min(JI.height - 1, Math.floor((uI * nI + wI * FI + MI * AI) * JI.height))) * JI.width + WI);
          JI.pixels[GI + 3] < LI || (PI[bI] = VI, DI[4 * bI] = JI.pixels[GI] * yI, DI[4 * bI + 1] = JI.pixels[GI + 1] * yI, DI[4 * bI + 2] = JI.pixels[GI + 2] * yI, DI[4 * bI + 3] = 255)
        }
    }
    return xI(DI, iI, EI), DI
  }
  let MI = NaN,
    uI = new Int32Array(0);

  function xI(II, JI, iI) {
    let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI => 0 !== II[4 * JI + 3];
    const rI = new Uint8Array(JI * JI);
    for (let EI = 0; EI < JI * JI; EI++) rI[EI] = pI(EI) ? 1 : 0;
    const mI = (II, iI) => II >= 0 && iI >= 0 && II < JI && iI < JI && 0 === rI[iI * JI + II],
      gI = new Float32Array(JI * JI).fill(1 / 0),
      wI = function(II) {
        if (II !== MI) {
          const JI = Math.ceil(II + 1),
            iI = [];
          for (let pI = -JI; pI <= JI; pI++)
            for (let rI = -JI; rI <= JI; rI++) {
              const JI = rI * rI + pI * pI;
              JI > 0 && JI < (II + 1) ** 2 && iI.push(rI, pI, JI)
            }
          MI = II, uI = Int32Array.from(iI)
        }
        return uI
      }(iI);
    for (let EI = 0; EI < JI; EI++)
      for (let II = 0; II < JI; II++) {
        if (1 === rI[EI * JI + II] && (mI(II - 1, EI) || mI(II + 1, EI) || mI(II, EI - 1) || mI(II, EI + 1)))
          for (let iI = 0; iI < wI.length; iI += 3) {
            const pI = II + wI[iI],
              rI = EI + wI[iI + 1];
            if (pI >= 0 && rI >= 0 && pI < JI && rI < JI) {
              const II = rI * JI + pI;
              gI[II] = Math.min(gI[II], wI[iI + 2])
            }
          }
      }
    for (let MI = 0; MI < JI * JI; MI++) 1 !== rI[MI] && gI[MI] !== 1 / 0 && (II.set(EI, 4 * MI), II[4 * MI + 3] = Math.round(255 * Math.min(1, iI + 1 - Math.sqrt(gI[MI]))))
  }
  const kI = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    eI = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    PI = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const DI = 1e-6;

  function LI(II, JI, iI, pI) {
    let {
      origin: rI,
      across: mI,
      down: EI,
      texture: gI,
      rect: [wI, MI, uI, xI],
      shade: kI
    } = pI;
    const eI = mI.x * EI.y - mI.y * EI.x;
    if (Math.abs(eI) < 1e-9) return;
    const PI = [rI.x, rI.x + mI.x, rI.x + EI.x, rI.x + mI.x + EI.x],
      LI = [rI.y, rI.y + mI.y, rI.y + EI.y, rI.y + mI.y + EI.y],
      XI = Math.max(0, Math.floor(Math.min(...PI))),
      HI = Math.min(iI - 1, Math.ceil(Math.max(...PI))),
      qI = Math.max(0, Math.floor(Math.min(...LI))),
      hI = Math.min(iI - 1, Math.ceil(Math.max(...LI)));
    for (let ZI = qI; ZI <= hI; ZI++)
      for (let pI = XI; pI <= HI; pI++) {
        const PI = pI + .5 - rI.x,
          LI = ZI + .5 - rI.y,
          XI = (PI * EI.y - LI * EI.x) / eI,
          HI = (mI.x * LI - mI.y * PI) / eI;
        if (XI < -DI || XI > 1 + DI || HI < -DI || HI > 1 + DI) continue;
        const qI = ZI * iI + pI;
        JI[qI] = 1;
        const hI = wI + Math.min(Math.max(XI, 0), 1) * (uI - wI),
          KI = MI + Math.min(Math.max(HI, 0), 1) * (xI - MI),
          yI = Math.min(gI.width - 1, Math.floor(hI * gI.width)),
          cI = 4 * (Math.min(gI.height - 1, Math.floor(KI * gI.height)) * gI.width + yI),
          nI = gI.pixels[cI + 3] / 255;
        if (0 === nI) continue;
        const CI = 4 * qI,
          FI = II[CI + 3] / 255 * (1 - nI),
          NI = nI + FI;
        for (let JI = 0; JI < 3; JI++) II[CI + JI] = (gI.pixels[cI + JI] * kI * nI + II[CI + JI] * FI) / NI;
        II[CI + 3] = 255 * NI
      }
  }

  function XI(II, JI, iI) {
    const pI = II.get(JI);
    if (void 0 === pI) throw new Error(`no ${iI} was sent for ${JI.slice(0,100)}`);
    return pI
  }
  const HI = {
      pixelsOf(II) {
        const JI = new OffscreenCanvas(II.width, II.height),
          iI = JI.getContext("2d");
        if (!iI) throw new Error("no 2D context");
        return iI.drawImage(II, 0, 0), II.close(), {
          width: JI.width,
          height: JI.height,
          pixels: iI.getImageData(0, 0, JI.width, JI.height).data
        }
      },
      async encode(II, JI) {
        const iI = new OffscreenCanvas(JI, JI),
          pI = iI.getContext("2d");
        if (!pI) throw new Error("no 2D context");
        pI.putImageData(new ImageData(II, JI, JI), 0, 0);
        const rI = await iI.convertToBlob();
        return new Promise(((II, JI) => {
          const iI = new FileReader;
          iI.onload = () => {
            II(iI.result)
          }, iI.onerror = () => {
            var II;
            JI(null !== (II = iI.error) && void 0 !== II ? II : new Error("the icon did not encode"))
          }, iI.readAsDataURL(rI)
        }))
      }
    },
    qI = globalThis.WorkerGlobalScope;
  void 0 !== qI && globalThis instanceof qI && function(pI, rI) {
    const EI = new Map,
      MI = new Map,
      uI = (II, JI, iI) => {
        (async () => {
          try {
            pI.postMessage({
              type: "drawn",
              id: II,
              url: await rI.encode(iI(), JI)
            })
          } catch (mI) {
            pI.postMessage({
              type: "failed",
              message: String(mI)
            })
          }
        })()
      };
    pI.onmessage = pI => {
      let {
        data: DI
      } = pI;
      if ("texture" === DI.type) EI.set(DI.url, rI.pixelsOf(DI.bitmap));
      else if ("model" === DI.type) MI.set(DI.name, {
        geometry: DI.geometry,
        texture: rI.pixelsOf(DI.bitmap)
      });
      else if ("draw" === DI.type) {
        const {
          id: pI,
          top: rI,
          left: wI,
          right: MI,
          itemType: HI,
          size: qI,
          outlineWidth: hI
        } = DI;
        uI(pI, qI, (() => function(pI, rI, EI, wI) {
          const MI = mI(EI, wI),
            uI = MI * II,
            kI = MI * JI,
            eI = MI * iI,
            PI = Math.max(...rI.boxes.map((II => II[4]))),
            DI = EI / 2,
            XI = kI + (EI - kI - kI - PI * eI) / 2,
            HI = (II, JI, iI) => ({
              x: DI + (II - iI) * uI,
              y: XI - kI + (II + iI) * kI + (PI - JI) * eI
            }),
            qI = (II, JI, iI, pI, mI, EI) => ({
              origin: II,
              across: {
                x: JI.x - II.x,
                y: JI.y - II.y
              },
              down: {
                x: iI.x - II.x,
                y: iI.y - II.y
              },
              texture: pI,
              rect: rI.cropFaces ? mI : [0, 0, 1, 1],
              shade: EI
            }),
            hI = new Uint8ClampedArray(EI * EI * 4),
            ZI = new Uint8Array(EI * EI),
            KI = gI;
          for (const [II, JI, iI, mI, gI, xI] of rI.boxes) {
            const rI = qI(HI(mI, gI, xI), HI(mI, gI, iI), HI(mI, JI, xI), pI.right, [1 - xI, 1 - gI, 1 - iI, 1 - JI], KI.right),
              wI = qI(HI(II, gI, xI), HI(mI, gI, xI), HI(II, JI, xI), pI.left, [II, 1 - gI, mI, 1 - JI], KI.left),
              MI = qI(HI(II, gI, iI), HI(mI, gI, iI), HI(II, gI, xI), pI.top, [II, iI, mI, xI], KI.top);
            for (const II of [rI, wI, MI]) LI(hI, ZI, EI, II)
          }
          return xI(hI, EI, wI, (II => 1 === ZI[II])), hI
        }({
          top: XI(EI, rI, "texture"),
          left: XI(EI, wI, "texture"),
          right: XI(EI, MI, "texture")
        }, function(II) {
          return "SlabBlock" === II ? eI : "StairsBlock" === II ? PI : kI
        }(HI), qI, hI)))
      } else {
        const {
          id: II,
          name: JI,
          size: iI,
          outlineWidth: pI
        } = DI;
        uI(II, iI, (() => {
          const {
            geometry: II,
            texture: rI
          } = XI(MI, JI, "model");
          return wI(II, rI, iI, pI)
        }))
      }
    }, pI.postMessage({
      type: "started"
    })
  }(globalThis, HI)
})();