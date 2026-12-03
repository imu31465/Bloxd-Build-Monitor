(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        RI = __webpack_require__.e,
        sI = {},
        WI = {};
      __webpack_require__.u = function(RI) {
        return II(RI) + (sI.hasOwnProperty(RI) ? "?" + sI[RI] : "")
      }, __webpack_require__.e = function(QI) {
        return RI(QI).catch((function(RI) {
          var TI = WI.hasOwnProperty(QI) ? WI[QI] : 4;
          if (TI < 1) {
            var eI = II(QI);
            if (RI.message = "Loading chunk " + QI + " failed after 4 retries.\n(" + eI + ")", RI.request = eI, sI[QI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete WI[QI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === RI.code) {
              var gI = __webpack_require__.miniCssF(QI);
              RI.message = RI.message.replace("Loading chunk", "Loading CSS chunk").replace(eI, gI), RI.request = gI, "function" === typeof reportError ? reportError(RI) : console.error(RI);
              var MI = [];
              return __webpack_require__.f.j(QI, MI), Promise.all(MI)
            }
            throw RI
          }
          return new Promise((function(II) {
            var RI = 4 - TI + 1;
            setTimeout((function() {
              var RI = "cache-bust=" + Date.now();
              sI[QI] = RI, WI[QI] = TI - 1, II(__webpack_require__.e(QI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(RI))
          }))
        }))
      }
    }
  })();
  const II = Math.SQRT1_2,
    RI = Math.SQRT1_2 / 2,
    sI = Math.sqrt(3) / 2,
    WI = 2 * II,
    QI = 2 * RI + sI;

  function TI(RI, sI) {
    const WI = sI > 0 ? sI + 1 : 0,
      TI = .6 * RI - sI / II;
    return Math.max(0, Math.min(TI, (RI - 2 * WI) / QI))
  }
  const eI = [15, 15, 15],
    gI = {
      top: 1,
      left: .85,
      right: .7
    };

  function MI(II, RI, sI, eI) {
    const {
      vertices: gI,
      uvs: MI,
      indices: OI,
      shades: lI
    } = II, cI = function(II, RI) {
      const sI = TI(II, RI),
        eI = WI * sI,
        gI = QI * sI;
      return {
        left: (II - eI) / 2,
        top: (II - gI) / 2,
        width: eI,
        height: gI
      }
    }(sI, eI), zI = new Float32Array(gI.length);
    for (let WI = 0; WI < gI.length; WI += 3) zI[WI] = cI.left + gI[WI] * cI.width, zI[WI + 1] = cI.top + gI[WI + 1] * cI.height, zI[WI + 2] = gI[WI + 2];
    const JI = new Float32Array(sI * sI).fill(-1 / 0),
      qI = new Uint8ClampedArray(sI * sI * 4),
      XI = 255 * II.alphaCutoff;
    for (let WI = 0; WI < OI.length; WI += 3) {
      const [II, QI, TI] = [OI[WI], OI[WI + 1], OI[WI + 2]], [eI, gI, AI] = [3 * II, 3 * QI, 3 * TI], [cI, wI, EI, kI, bI, xI] = [zI[eI], zI[eI + 1], zI[gI], zI[gI + 1], zI[AI], zI[AI + 1]], SI = (EI - cI) * (xI - wI) - (bI - cI) * (kI - wI);
      if (Math.abs(SI) < 1e-9) continue;
      const HI = lI[WI / 3],
        [pI, vI, KI, rI, dI, jI] = [MI[2 * II], MI[2 * II + 1], MI[2 * QI], MI[2 * QI + 1], MI[2 * TI], MI[2 * TI + 1]],
        nI = Math.max(0, Math.floor(Math.min(cI, EI, bI))),
        ZI = Math.min(sI - 1, Math.ceil(Math.max(cI, EI, bI))),
        LI = Math.max(0, Math.floor(Math.min(wI, kI, xI))),
        CI = Math.min(sI - 1, Math.ceil(Math.max(wI, kI, xI)));
      for (let WI = LI; WI <= CI; WI++)
        for (let II = nI; II <= ZI; II++) {
          const [QI, TI] = [II + .5, WI + .5], MI = ((QI - cI) * (xI - wI) - (bI - cI) * (TI - wI)) / SI, OI = ((EI - cI) * (TI - wI) - (QI - cI) * (kI - wI)) / SI, lI = 1 - MI - OI;
          if (lI < 0 || MI < 0 || OI < 0) continue;
          const nI = lI * zI[eI + 2] + MI * zI[gI + 2] + OI * zI[AI + 2],
            ZI = WI * sI + II;
          if (nI <= JI[ZI]) continue;
          const LI = Math.max(0, Math.min(RI.width - 1, Math.floor((lI * pI + MI * KI + OI * dI) * RI.width))),
            CI = 4 * (Math.max(0, Math.min(RI.height - 1, Math.floor((lI * vI + MI * rI + OI * jI) * RI.height))) * RI.width + LI);
          RI.pixels[CI + 3] < XI || (JI[ZI] = nI, qI[4 * ZI] = RI.pixels[CI] * HI, qI[4 * ZI + 1] = RI.pixels[CI + 1] * HI, qI[4 * ZI + 2] = RI.pixels[CI + 2] * HI, qI[4 * ZI + 3] = 255)
        }
    }
    return AI(qI, sI, eI), qI
  }
  let OI = NaN,
    lI = new Int32Array(0);

  function AI(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RI => 0 !== II[4 * RI + 3];
    const QI = new Uint8Array(RI * RI);
    for (let eI = 0; eI < RI * RI; eI++) QI[eI] = WI(eI) ? 1 : 0;
    const TI = (II, sI) => II >= 0 && sI >= 0 && II < RI && sI < RI && 0 === QI[sI * RI + II],
      gI = new Float32Array(RI * RI).fill(1 / 0),
      MI = function(II) {
        if (II !== OI) {
          const RI = Math.ceil(II + 1),
            sI = [];
          for (let WI = -RI; WI <= RI; WI++)
            for (let QI = -RI; QI <= RI; QI++) {
              const RI = QI * QI + WI * WI;
              RI > 0 && RI < (II + 1) ** 2 && sI.push(QI, WI, RI)
            }
          OI = II, lI = Int32Array.from(sI)
        }
        return lI
      }(sI);
    for (let eI = 0; eI < RI; eI++)
      for (let II = 0; II < RI; II++) {
        if (1 === QI[eI * RI + II] && (TI(II - 1, eI) || TI(II + 1, eI) || TI(II, eI - 1) || TI(II, eI + 1)))
          for (let sI = 0; sI < MI.length; sI += 3) {
            const WI = II + MI[sI],
              QI = eI + MI[sI + 1];
            if (WI >= 0 && QI >= 0 && WI < RI && QI < RI) {
              const II = QI * RI + WI;
              gI[II] = Math.min(gI[II], MI[sI + 2])
            }
          }
      }
    for (let OI = 0; OI < RI * RI; OI++) 1 !== QI[OI] && gI[OI] !== 1 / 0 && (II.set(eI, 4 * OI), II[4 * OI + 3] = Math.round(255 * Math.min(1, sI + 1 - Math.sqrt(gI[OI]))))
  }
  const cI = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    zI = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    JI = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const qI = 1e-6;

  function XI(II, RI, sI, WI) {
    let {
      origin: QI,
      across: TI,
      down: eI,
      texture: gI,
      rect: [MI, OI, lI, AI],
      shade: cI
    } = WI;
    const zI = TI.x * eI.y - TI.y * eI.x;
    if (Math.abs(zI) < 1e-9) return;
    const JI = [QI.x, QI.x + TI.x, QI.x + eI.x, QI.x + TI.x + eI.x],
      XI = [QI.y, QI.y + TI.y, QI.y + eI.y, QI.y + TI.y + eI.y],
      wI = Math.max(0, Math.floor(Math.min(...JI))),
      EI = Math.min(sI - 1, Math.ceil(Math.max(...JI))),
      kI = Math.max(0, Math.floor(Math.min(...XI))),
      bI = Math.min(sI - 1, Math.ceil(Math.max(...XI)));
    for (let xI = kI; xI <= bI; xI++)
      for (let WI = wI; WI <= EI; WI++) {
        const JI = WI + .5 - QI.x,
          XI = xI + .5 - QI.y,
          wI = (JI * eI.y - XI * eI.x) / zI,
          EI = (TI.x * XI - TI.y * JI) / zI;
        if (wI < -qI || wI > 1 + qI || EI < -qI || EI > 1 + qI) continue;
        const kI = xI * sI + WI;
        RI[kI] = 1;
        const bI = MI + Math.min(Math.max(wI, 0), 1) * (lI - MI),
          SI = OI + Math.min(Math.max(EI, 0), 1) * (AI - OI),
          HI = Math.min(gI.width - 1, Math.floor(bI * gI.width)),
          pI = 4 * (Math.min(gI.height - 1, Math.floor(SI * gI.height)) * gI.width + HI),
          vI = gI.pixels[pI + 3] / 255;
        if (0 === vI) continue;
        const KI = 4 * kI,
          rI = II[KI + 3] / 255 * (1 - vI),
          dI = vI + rI;
        for (let RI = 0; RI < 3; RI++) II[KI + RI] = (gI.pixels[pI + RI] * cI * vI + II[KI + RI] * rI) / dI;
        II[KI + 3] = 255 * dI
      }
  }

  function wI(II, RI, sI) {
    const WI = II.get(RI);
    if (void 0 === WI) throw new Error(`no ${sI} was sent for ${RI.slice(0,100)}`);
    return WI
  }
  const EI = {
      pixelsOf(II) {
        const RI = new OffscreenCanvas(II.width, II.height),
          sI = RI.getContext("2d");
        if (!sI) throw new Error("no 2D context");
        return sI.drawImage(II, 0, 0), II.close(), {
          width: RI.width,
          height: RI.height,
          pixels: sI.getImageData(0, 0, RI.width, RI.height).data
        }
      },
      async encode(II, RI) {
        const sI = new OffscreenCanvas(RI, RI),
          WI = sI.getContext("2d");
        if (!WI) throw new Error("no 2D context");
        WI.putImageData(new ImageData(II, RI, RI), 0, 0);
        const QI = await sI.convertToBlob();
        return new Promise(((II, RI) => {
          const sI = new FileReader;
          sI.onload = () => {
            II(sI.result)
          }, sI.onerror = () => {
            var II;
            RI(null !== (II = sI.error) && void 0 !== II ? II : new Error("the icon did not encode"))
          }, sI.readAsDataURL(QI)
        }))
      }
    },
    kI = globalThis.WorkerGlobalScope;
  void 0 !== kI && globalThis instanceof kI && function(WI, QI) {
    const eI = new Map,
      OI = new Map,
      lI = (II, RI, sI) => {
        (async () => {
          try {
            WI.postMessage({
              type: "drawn",
              id: II,
              url: await QI.encode(sI(), RI)
            })
          } catch (TI) {
            WI.postMessage({
              type: "failed",
              message: String(TI)
            })
          }
        })()
      };
    WI.onmessage = WI => {
      let {
        data: qI
      } = WI;
      if ("texture" === qI.type) eI.set(qI.url, QI.pixelsOf(qI.bitmap));
      else if ("model" === qI.type) OI.set(qI.name, {
        geometry: qI.geometry,
        texture: QI.pixelsOf(qI.bitmap)
      });
      else if ("draw" === qI.type) {
        const {
          id: WI,
          top: QI,
          left: MI,
          right: OI,
          itemType: EI,
          size: kI,
          outlineWidth: bI
        } = qI;
        lI(WI, kI, (() => function(WI, QI, eI, MI) {
          const OI = TI(eI, MI),
            lI = OI * II,
            cI = OI * RI,
            zI = OI * sI,
            JI = Math.max(...QI.boxes.map((II => II[4]))),
            qI = eI / 2,
            wI = cI + (eI - cI - cI - JI * zI) / 2,
            EI = (II, RI, sI) => ({
              x: qI + (II - sI) * lI,
              y: wI - cI + (II + sI) * cI + (JI - RI) * zI
            }),
            kI = (II, RI, sI, WI, TI, eI) => ({
              origin: II,
              across: {
                x: RI.x - II.x,
                y: RI.y - II.y
              },
              down: {
                x: sI.x - II.x,
                y: sI.y - II.y
              },
              texture: WI,
              rect: QI.cropFaces ? TI : [0, 0, 1, 1],
              shade: eI
            }),
            bI = new Uint8ClampedArray(eI * eI * 4),
            xI = new Uint8Array(eI * eI),
            SI = gI;
          for (const [II, RI, sI, TI, gI, AI] of QI.boxes) {
            const QI = kI(EI(TI, gI, AI), EI(TI, gI, sI), EI(TI, RI, AI), WI.right, [1 - AI, 1 - gI, 1 - sI, 1 - RI], SI.right),
              MI = kI(EI(II, gI, AI), EI(TI, gI, AI), EI(II, RI, AI), WI.left, [II, 1 - gI, TI, 1 - RI], SI.left),
              OI = kI(EI(II, gI, sI), EI(TI, gI, sI), EI(II, gI, AI), WI.top, [II, sI, TI, AI], SI.top);
            for (const II of [QI, MI, OI]) XI(bI, xI, eI, II)
          }
          return AI(bI, eI, MI, (II => 1 === xI[II])), bI
        }({
          top: wI(eI, QI, "texture"),
          left: wI(eI, MI, "texture"),
          right: wI(eI, OI, "texture")
        }, function(II) {
          return "SlabBlock" === II ? zI : "StairsBlock" === II ? JI : cI
        }(EI), kI, bI)))
      } else {
        const {
          id: II,
          name: RI,
          size: sI,
          outlineWidth: WI
        } = qI;
        lI(II, sI, (() => {
          const {
            geometry: II,
            texture: QI
          } = wI(OI, RI, "model");
          return MI(II, QI, sI, WI)
        }))
      }
    }, WI.postMessage({
      type: "started"
    })
  }(globalThis, EI)
})();