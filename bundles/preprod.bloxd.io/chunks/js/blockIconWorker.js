(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        jF = __webpack_require__.e,
        pF = {},
        HF = {};
      __webpack_require__.u = function(jF) {
        return FF(jF) + (pF.hasOwnProperty(jF) ? "?" + pF[jF] : "")
      }, __webpack_require__.e = function(oF) {
        return jF(oF).catch((function(jF) {
          var vF = HF.hasOwnProperty(oF) ? HF[oF] : 4;
          if (vF < 1) {
            var WF = FF(oF);
            if (jF.message = "Loading chunk " + oF + " failed after 4 retries.\n(" + WF + ")", jF.request = WF, pF[oF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete HF[oF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jF.code) {
              var tF = __webpack_require__.miniCssF(oF);
              jF.message = jF.message.replace("Loading chunk", "Loading CSS chunk").replace(WF, tF), jF.request = tF
            }
            throw jF
          }
          return new Promise((function(FF) {
            var jF = 4 - vF + 1;
            setTimeout((function() {
              var jF = "cache-bust=" + Date.now();
              pF[oF] = jF, HF[oF] = vF - 1, FF(__webpack_require__.e(oF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(jF))
          }))
        }))
      }
    }
  })();
  const FF = Math.SQRT1_2,
    jF = Math.SQRT1_2 / 2,
    pF = Math.sqrt(3) / 2,
    HF = 2 * FF,
    oF = 2 * jF + pF;

  function vF(jF, pF) {
    const HF = pF > 0 ? pF + 1 : 0,
      vF = .6 * jF - pF / FF;
    return Math.max(0, Math.min(vF, (jF - 2 * HF) / oF))
  }
  const WF = [15, 15, 15],
    tF = {
      top: 1,
      left: .85,
      right: .7
    };

  function KF(FF, jF, pF, WF) {
    const {
      vertices: tF,
      uvs: KF,
      indices: zF,
      shades: CF
    } = FF, gF = function(FF, jF) {
      const pF = vF(FF, jF),
        WF = HF * pF,
        tF = oF * pF;
      return {
        left: (FF - WF) / 2,
        top: (FF - tF) / 2,
        width: WF,
        height: tF
      }
    }(pF, WF), iF = new Float32Array(tF.length);
    for (let HF = 0; HF < tF.length; HF += 3) iF[HF] = gF.left + tF[HF] * gF.width, iF[HF + 1] = gF.top + tF[HF + 1] * gF.height, iF[HF + 2] = tF[HF + 2];
    const lF = new Float32Array(pF * pF).fill(-1 / 0),
      sF = new Uint8ClampedArray(pF * pF * 4),
      ZF = 255 * FF.alphaCutoff;
    for (let HF = 0; HF < zF.length; HF += 3) {
      const [FF, oF, vF] = [zF[HF], zF[HF + 1], zF[HF + 2]], [WF, tF, qF] = [3 * FF, 3 * oF, 3 * vF], [gF, yF, JF, RF, DF, hF] = [iF[WF], iF[WF + 1], iF[tF], iF[tF + 1], iF[qF], iF[qF + 1]], bF = (JF - gF) * (hF - yF) - (DF - gF) * (RF - yF);
      if (Math.abs(bF) < 1e-9) continue;
      const OF = CF[HF / 3],
        [YF, XF, QF, mF, IF, MF] = [KF[2 * FF], KF[2 * FF + 1], KF[2 * oF], KF[2 * oF + 1], KF[2 * vF], KF[2 * vF + 1]],
        TF = Math.max(0, Math.floor(Math.min(gF, JF, DF))),
        LF = Math.min(pF - 1, Math.ceil(Math.max(gF, JF, DF))),
        xF = Math.max(0, Math.floor(Math.min(yF, RF, hF))),
        fF = Math.min(pF - 1, Math.ceil(Math.max(yF, RF, hF)));
      for (let HF = xF; HF <= fF; HF++)
        for (let FF = TF; FF <= LF; FF++) {
          const [oF, vF] = [FF + .5, HF + .5], KF = ((oF - gF) * (hF - yF) - (DF - gF) * (vF - yF)) / bF, zF = ((JF - gF) * (vF - yF) - (oF - gF) * (RF - yF)) / bF, CF = 1 - KF - zF;
          if (CF < 0 || KF < 0 || zF < 0) continue;
          const TF = CF * iF[WF + 2] + KF * iF[tF + 2] + zF * iF[qF + 2],
            LF = HF * pF + FF;
          if (TF <= lF[LF]) continue;
          const xF = Math.max(0, Math.min(jF.width - 1, Math.floor((CF * YF + KF * QF + zF * IF) * jF.width))),
            fF = 4 * (Math.max(0, Math.min(jF.height - 1, Math.floor((CF * XF + KF * mF + zF * MF) * jF.height))) * jF.width + xF);
          jF.pixels[fF + 3] < ZF || (lF[LF] = TF, sF[4 * LF] = jF.pixels[fF] * OF, sF[4 * LF + 1] = jF.pixels[fF + 1] * OF, sF[4 * LF + 2] = jF.pixels[fF + 2] * OF, sF[4 * LF + 3] = 255)
        }
    }
    return qF(sF, pF, WF), sF
  }
  let zF = NaN,
    CF = new Int32Array(0);

  function qF(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jF => 0 !== FF[4 * jF + 3];
    const oF = new Uint8Array(jF * jF);
    for (let WF = 0; WF < jF * jF; WF++) oF[WF] = HF(WF) ? 1 : 0;
    const vF = (FF, pF) => FF >= 0 && pF >= 0 && FF < jF && pF < jF && 0 === oF[pF * jF + FF],
      tF = new Float32Array(jF * jF).fill(1 / 0),
      KF = function(FF) {
        if (FF !== zF) {
          const jF = Math.ceil(FF + 1),
            pF = [];
          for (let HF = -jF; HF <= jF; HF++)
            for (let oF = -jF; oF <= jF; oF++) {
              const jF = oF * oF + HF * HF;
              jF > 0 && jF < (FF + 1) ** 2 && pF.push(oF, HF, jF)
            }
          zF = FF, CF = Int32Array.from(pF)
        }
        return CF
      }(pF);
    for (let WF = 0; WF < jF; WF++)
      for (let FF = 0; FF < jF; FF++) {
        if (1 === oF[WF * jF + FF] && (vF(FF - 1, WF) || vF(FF + 1, WF) || vF(FF, WF - 1) || vF(FF, WF + 1)))
          for (let pF = 0; pF < KF.length; pF += 3) {
            const HF = FF + KF[pF],
              oF = WF + KF[pF + 1];
            if (HF >= 0 && oF >= 0 && HF < jF && oF < jF) {
              const FF = oF * jF + HF;
              tF[FF] = Math.min(tF[FF], KF[pF + 2])
            }
          }
      }
    for (let zF = 0; zF < jF * jF; zF++) 1 !== oF[zF] && tF[zF] !== 1 / 0 && (FF.set(WF, 4 * zF), FF[4 * zF + 3] = Math.round(255 * Math.min(1, pF + 1 - Math.sqrt(tF[zF]))))
  }
  const gF = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    iF = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    lF = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const sF = 1e-6;

  function ZF(FF, jF, pF, HF) {
    let {
      origin: oF,
      across: vF,
      down: WF,
      texture: tF,
      rect: [KF, zF, CF, qF],
      shade: gF
    } = HF;
    const iF = vF.x * WF.y - vF.y * WF.x;
    if (Math.abs(iF) < 1e-9) return;
    const lF = [oF.x, oF.x + vF.x, oF.x + WF.x, oF.x + vF.x + WF.x],
      ZF = [oF.y, oF.y + vF.y, oF.y + WF.y, oF.y + vF.y + WF.y],
      yF = Math.max(0, Math.floor(Math.min(...lF))),
      JF = Math.min(pF - 1, Math.ceil(Math.max(...lF))),
      RF = Math.max(0, Math.floor(Math.min(...ZF))),
      DF = Math.min(pF - 1, Math.ceil(Math.max(...ZF)));
    for (let hF = RF; hF <= DF; hF++)
      for (let HF = yF; HF <= JF; HF++) {
        const lF = HF + .5 - oF.x,
          ZF = hF + .5 - oF.y,
          yF = (lF * WF.y - ZF * WF.x) / iF,
          JF = (vF.x * ZF - vF.y * lF) / iF;
        if (yF < -sF || yF > 1 + sF || JF < -sF || JF > 1 + sF) continue;
        const RF = hF * pF + HF;
        jF[RF] = 1;
        const DF = KF + Math.min(Math.max(yF, 0), 1) * (CF - KF),
          bF = zF + Math.min(Math.max(JF, 0), 1) * (qF - zF),
          OF = Math.min(tF.width - 1, Math.floor(DF * tF.width)),
          YF = 4 * (Math.min(tF.height - 1, Math.floor(bF * tF.height)) * tF.width + OF),
          XF = tF.pixels[YF + 3] / 255;
        if (0 === XF) continue;
        const QF = 4 * RF,
          mF = FF[QF + 3] / 255 * (1 - XF),
          IF = XF + mF;
        for (let jF = 0; jF < 3; jF++) FF[QF + jF] = (tF.pixels[YF + jF] * gF * XF + FF[QF + jF] * mF) / IF;
        FF[QF + 3] = 255 * IF
      }
  }

  function yF(FF, jF, pF) {
    const HF = FF.get(jF);
    if (void 0 === HF) throw new Error(`no ${pF} was sent for ${jF.slice(0,100)}`);
    return HF
  }
  const JF = {
      pixelsOf(FF) {
        const jF = new OffscreenCanvas(FF.width, FF.height),
          pF = jF.getContext("2d");
        if (!pF) throw new Error("no 2D context");
        return pF.drawImage(FF, 0, 0), FF.close(), {
          width: jF.width,
          height: jF.height,
          pixels: pF.getImageData(0, 0, jF.width, jF.height).data
        }
      },
      async encode(FF, jF) {
        const pF = new OffscreenCanvas(jF, jF),
          HF = pF.getContext("2d");
        if (!HF) throw new Error("no 2D context");
        HF.putImageData(new ImageData(FF, jF, jF), 0, 0);
        const oF = await pF.convertToBlob();
        return new Promise(((FF, jF) => {
          const pF = new FileReader;
          pF.onload = () => {
            FF(pF.result)
          }, pF.onerror = () => {
            var FF;
            jF(null !== (FF = pF.error) && void 0 !== FF ? FF : new Error("the icon did not encode"))
          }, pF.readAsDataURL(oF)
        }))
      }
    },
    RF = globalThis.WorkerGlobalScope;
  void 0 !== RF && globalThis instanceof RF && function(HF, oF) {
    const WF = new Map,
      zF = new Map,
      CF = (FF, jF, pF) => {
        (async () => {
          try {
            HF.postMessage({
              type: "drawn",
              id: FF,
              url: await oF.encode(pF(), jF)
            })
          } catch (vF) {
            HF.postMessage({
              type: "failed",
              message: String(vF)
            })
          }
        })()
      };
    HF.onmessage = HF => {
      let {
        data: sF
      } = HF;
      if ("texture" === sF.type) WF.set(sF.url, oF.pixelsOf(sF.bitmap));
      else if ("model" === sF.type) zF.set(sF.name, {
        geometry: sF.geometry,
        texture: oF.pixelsOf(sF.bitmap)
      });
      else if ("draw" === sF.type) {
        const {
          id: HF,
          top: oF,
          left: KF,
          right: zF,
          itemType: JF,
          size: RF,
          outlineWidth: DF
        } = sF;
        CF(HF, RF, (() => function(HF, oF, WF, KF) {
          const zF = vF(WF, KF),
            CF = zF * FF,
            gF = zF * jF,
            iF = zF * pF,
            lF = Math.max(...oF.boxes.map((FF => FF[4]))),
            sF = WF / 2,
            yF = gF + (WF - gF - gF - lF * iF) / 2,
            JF = (FF, jF, pF) => ({
              x: sF + (FF - pF) * CF,
              y: yF - gF + (FF + pF) * gF + (lF - jF) * iF
            }),
            RF = (FF, jF, pF, HF, vF, WF) => ({
              origin: FF,
              across: {
                x: jF.x - FF.x,
                y: jF.y - FF.y
              },
              down: {
                x: pF.x - FF.x,
                y: pF.y - FF.y
              },
              texture: HF,
              rect: oF.cropFaces ? vF : [0, 0, 1, 1],
              shade: WF
            }),
            DF = new Uint8ClampedArray(WF * WF * 4),
            hF = new Uint8Array(WF * WF),
            bF = tF;
          for (const [FF, jF, pF, vF, tF, qF] of oF.boxes) {
            const oF = RF(JF(vF, tF, qF), JF(vF, tF, pF), JF(vF, jF, qF), HF.right, [1 - qF, 1 - tF, 1 - pF, 1 - jF], bF.right),
              KF = RF(JF(FF, tF, qF), JF(vF, tF, qF), JF(FF, jF, qF), HF.left, [FF, 1 - tF, vF, 1 - jF], bF.left),
              zF = RF(JF(FF, tF, pF), JF(vF, tF, pF), JF(FF, tF, qF), HF.top, [FF, pF, vF, qF], bF.top);
            for (const FF of [oF, KF, zF]) ZF(DF, hF, WF, FF)
          }
          return qF(DF, WF, KF, (FF => 1 === hF[FF])), DF
        }({
          top: yF(WF, oF, "texture"),
          left: yF(WF, KF, "texture"),
          right: yF(WF, zF, "texture")
        }, function(FF) {
          return "SlabBlock" === FF ? iF : "StairsBlock" === FF ? lF : gF
        }(JF), RF, DF)))
      } else {
        const {
          id: FF,
          name: jF,
          size: pF,
          outlineWidth: HF
        } = sF;
        CF(FF, pF, (() => {
          const {
            geometry: FF,
            texture: oF
          } = yF(zF, jF, "model");
          return KF(FF, oF, pF, HF)
        }))
      }
    }, HF.postMessage({
      type: "started"
    })
  }(globalThis, JF)
})();