(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var CC = __webpack_require__.u,
        DC = __webpack_require__.e,
        lC = {},
        oC = {};
      __webpack_require__.u = function(DC) {
        return CC(DC) + (lC.hasOwnProperty(DC) ? "?" + lC[DC] : "")
      }, __webpack_require__.e = function(aC) {
        return DC(aC).catch((function(DC) {
          var PC = oC.hasOwnProperty(aC) ? oC[aC] : 4;
          if (PC < 1) {
            var AC = CC(aC);
            if (DC.message = "Loading chunk " + aC + " failed after 4 retries.\n(" + AC + ")", DC.request = AC, lC[aC] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete oC[aC]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DC.code) {
              var KC = __webpack_require__.miniCssF(aC);
              DC.message = DC.message.replace("Loading chunk", "Loading CSS chunk").replace(AC, KC), DC.request = KC
            }
            throw DC
          }
          return new Promise((function(CC) {
            var DC = 4 - PC + 1;
            setTimeout((function() {
              var DC = "cache-bust=" + Date.now();
              lC[aC] = DC, oC[aC] = PC - 1, CC(__webpack_require__.e(aC))
            }), function(CC) {
              return 500 * Math.pow(2, CC)
            }(DC))
          }))
        }))
      }
    }
  })();
  const CC = Math.SQRT1_2,
    DC = Math.SQRT1_2 / 2,
    lC = Math.sqrt(3) / 2,
    oC = 2 * CC,
    aC = 2 * DC + lC;

  function PC(DC, lC) {
    const oC = lC > 0 ? lC + 1 : 0,
      PC = .6 * DC - lC / CC;
    return Math.max(0, Math.min(PC, (DC - 2 * oC) / aC))
  }
  const AC = [15, 15, 15],
    KC = {
      top: 1,
      left: .85,
      right: .7
    };

  function LC(CC, DC, lC, AC) {
    const {
      vertices: KC,
      uvs: LC,
      indices: vC,
      shades: bC
    } = CC, hC = function(CC, DC) {
      const lC = PC(CC, DC),
        AC = oC * lC,
        KC = aC * lC;
      return {
        left: (CC - AC) / 2,
        top: (CC - KC) / 2,
        width: AC,
        height: KC
      }
    }(lC, AC), kC = new Float32Array(KC.length);
    for (let oC = 0; oC < KC.length; oC += 3) kC[oC] = hC.left + KC[oC] * hC.width, kC[oC + 1] = hC.top + KC[oC + 1] * hC.height, kC[oC + 2] = KC[oC + 2];
    const QC = new Float32Array(lC * lC).fill(-1 / 0),
      rC = new Uint8ClampedArray(lC * lC * 4),
      yC = 255 * CC.alphaCutoff;
    for (let oC = 0; oC < vC.length; oC += 3) {
      const [CC, aC, PC] = [vC[oC], vC[oC + 1], vC[oC + 2]], [AC, KC, cC] = [3 * CC, 3 * aC, 3 * PC], [hC, iC, XC, RC, EC, xC] = [kC[AC], kC[AC + 1], kC[KC], kC[KC + 1], kC[cC], kC[cC + 1]], nC = (XC - hC) * (xC - iC) - (EC - hC) * (RC - iC);
      if (Math.abs(nC) < 1e-9) continue;
      const wC = bC[oC / 3],
        [uC, jC, SC, BC, sC, ZC] = [LC[2 * CC], LC[2 * CC + 1], LC[2 * aC], LC[2 * aC + 1], LC[2 * PC], LC[2 * PC + 1]],
        UC = Math.max(0, Math.floor(Math.min(hC, XC, EC))),
        TC = Math.min(lC - 1, Math.ceil(Math.max(hC, XC, EC))),
        dC = Math.max(0, Math.floor(Math.min(iC, RC, xC))),
        MC = Math.min(lC - 1, Math.ceil(Math.max(iC, RC, xC)));
      for (let oC = dC; oC <= MC; oC++)
        for (let CC = UC; CC <= TC; CC++) {
          const [aC, PC] = [CC + .5, oC + .5], LC = ((aC - hC) * (xC - iC) - (EC - hC) * (PC - iC)) / nC, vC = ((XC - hC) * (PC - iC) - (aC - hC) * (RC - iC)) / nC, bC = 1 - LC - vC;
          if (bC < 0 || LC < 0 || vC < 0) continue;
          const UC = bC * kC[AC + 2] + LC * kC[KC + 2] + vC * kC[cC + 2],
            TC = oC * lC + CC;
          if (UC <= QC[TC]) continue;
          const dC = Math.max(0, Math.min(DC.width - 1, Math.floor((bC * uC + LC * SC + vC * sC) * DC.width))),
            MC = 4 * (Math.max(0, Math.min(DC.height - 1, Math.floor((bC * jC + LC * BC + vC * ZC) * DC.height))) * DC.width + dC);
          DC.pixels[MC + 3] < yC || (QC[TC] = UC, rC[4 * TC] = DC.pixels[MC] * wC, rC[4 * TC + 1] = DC.pixels[MC + 1] * wC, rC[4 * TC + 2] = DC.pixels[MC + 2] * wC, rC[4 * TC + 3] = 255)
        }
    }
    return cC(rC, lC, AC), rC
  }
  let vC = NaN,
    bC = new Int32Array(0);

  function cC(CC, DC, lC) {
    let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DC => 0 !== CC[4 * DC + 3];
    const aC = new Uint8Array(DC * DC);
    for (let AC = 0; AC < DC * DC; AC++) aC[AC] = oC(AC) ? 1 : 0;
    const PC = (CC, lC) => CC >= 0 && lC >= 0 && CC < DC && lC < DC && 0 === aC[lC * DC + CC],
      KC = new Float32Array(DC * DC).fill(1 / 0),
      LC = function(CC) {
        if (CC !== vC) {
          const DC = Math.ceil(CC + 1),
            lC = [];
          for (let oC = -DC; oC <= DC; oC++)
            for (let aC = -DC; aC <= DC; aC++) {
              const DC = aC * aC + oC * oC;
              DC > 0 && DC < (CC + 1) ** 2 && lC.push(aC, oC, DC)
            }
          vC = CC, bC = Int32Array.from(lC)
        }
        return bC
      }(lC);
    for (let AC = 0; AC < DC; AC++)
      for (let CC = 0; CC < DC; CC++) {
        if (1 === aC[AC * DC + CC] && (PC(CC - 1, AC) || PC(CC + 1, AC) || PC(CC, AC - 1) || PC(CC, AC + 1)))
          for (let lC = 0; lC < LC.length; lC += 3) {
            const oC = CC + LC[lC],
              aC = AC + LC[lC + 1];
            if (oC >= 0 && aC >= 0 && oC < DC && aC < DC) {
              const CC = aC * DC + oC;
              KC[CC] = Math.min(KC[CC], LC[lC + 2])
            }
          }
      }
    for (let vC = 0; vC < DC * DC; vC++) 1 !== aC[vC] && KC[vC] !== 1 / 0 && (CC.set(AC, 4 * vC), CC[4 * vC + 3] = Math.round(255 * Math.min(1, lC + 1 - Math.sqrt(KC[vC]))))
  }
  const hC = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    kC = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    QC = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const rC = 1e-6;

  function yC(CC, DC, lC, oC) {
    let {
      origin: aC,
      across: PC,
      down: AC,
      texture: KC,
      rect: [LC, vC, bC, cC],
      shade: hC
    } = oC;
    const kC = PC.x * AC.y - PC.y * AC.x;
    if (Math.abs(kC) < 1e-9) return;
    const QC = [aC.x, aC.x + PC.x, aC.x + AC.x, aC.x + PC.x + AC.x],
      yC = [aC.y, aC.y + PC.y, aC.y + AC.y, aC.y + PC.y + AC.y],
      iC = Math.max(0, Math.floor(Math.min(...QC))),
      XC = Math.min(lC - 1, Math.ceil(Math.max(...QC))),
      RC = Math.max(0, Math.floor(Math.min(...yC))),
      EC = Math.min(lC - 1, Math.ceil(Math.max(...yC)));
    for (let xC = RC; xC <= EC; xC++)
      for (let oC = iC; oC <= XC; oC++) {
        const QC = oC + .5 - aC.x,
          yC = xC + .5 - aC.y,
          iC = (QC * AC.y - yC * AC.x) / kC,
          XC = (PC.x * yC - PC.y * QC) / kC;
        if (iC < -rC || iC > 1 + rC || XC < -rC || XC > 1 + rC) continue;
        const RC = xC * lC + oC;
        DC[RC] = 1;
        const EC = LC + Math.min(Math.max(iC, 0), 1) * (bC - LC),
          nC = vC + Math.min(Math.max(XC, 0), 1) * (cC - vC),
          wC = Math.min(KC.width - 1, Math.floor(EC * KC.width)),
          uC = 4 * (Math.min(KC.height - 1, Math.floor(nC * KC.height)) * KC.width + wC),
          jC = KC.pixels[uC + 3] / 255;
        if (0 === jC) continue;
        const SC = 4 * RC,
          BC = CC[SC + 3] / 255 * (1 - jC),
          sC = jC + BC;
        for (let DC = 0; DC < 3; DC++) CC[SC + DC] = (KC.pixels[uC + DC] * hC * jC + CC[SC + DC] * BC) / sC;
        CC[SC + 3] = 255 * sC
      }
  }

  function iC(CC, DC, lC) {
    const oC = CC.get(DC);
    if (void 0 === oC) throw new Error(`no ${lC} was sent for ${DC.slice(0,100)}`);
    return oC
  }
  const XC = {
      pixelsOf(CC) {
        const DC = new OffscreenCanvas(CC.width, CC.height),
          lC = DC.getContext("2d");
        if (!lC) throw new Error("no 2D context");
        return lC.drawImage(CC, 0, 0), CC.close(), {
          width: DC.width,
          height: DC.height,
          pixels: lC.getImageData(0, 0, DC.width, DC.height).data
        }
      },
      async encode(CC, DC) {
        const lC = new OffscreenCanvas(DC, DC),
          oC = lC.getContext("2d");
        if (!oC) throw new Error("no 2D context");
        oC.putImageData(new ImageData(CC, DC, DC), 0, 0);
        const aC = await lC.convertToBlob();
        return new Promise(((CC, DC) => {
          const lC = new FileReader;
          lC.onload = () => {
            CC(lC.result)
          }, lC.onerror = () => {
            var CC;
            DC(null !== (CC = lC.error) && void 0 !== CC ? CC : new Error("the icon did not encode"))
          }, lC.readAsDataURL(aC)
        }))
      }
    },
    RC = globalThis.WorkerGlobalScope;
  void 0 !== RC && globalThis instanceof RC && function(oC, aC) {
    const AC = new Map,
      vC = new Map,
      bC = (CC, DC, lC) => {
        (async () => {
          try {
            oC.postMessage({
              type: "drawn",
              id: CC,
              url: await aC.encode(lC(), DC)
            })
          } catch (PC) {
            oC.postMessage({
              type: "failed",
              message: String(PC)
            })
          }
        })()
      };
    oC.onmessage = oC => {
      let {
        data: rC
      } = oC;
      if ("texture" === rC.type) AC.set(rC.url, aC.pixelsOf(rC.bitmap));
      else if ("model" === rC.type) vC.set(rC.name, {
        geometry: rC.geometry,
        texture: aC.pixelsOf(rC.bitmap)
      });
      else if ("draw" === rC.type) {
        const {
          id: oC,
          top: aC,
          left: LC,
          right: vC,
          itemType: XC,
          size: RC,
          outlineWidth: EC
        } = rC;
        bC(oC, RC, (() => function(oC, aC, AC, LC) {
          const vC = PC(AC, LC),
            bC = vC * CC,
            hC = vC * DC,
            kC = vC * lC,
            QC = Math.max(...aC.boxes.map((CC => CC[4]))),
            rC = AC / 2,
            iC = hC + (AC - hC - hC - QC * kC) / 2,
            XC = (CC, DC, lC) => ({
              x: rC + (CC - lC) * bC,
              y: iC - hC + (CC + lC) * hC + (QC - DC) * kC
            }),
            RC = (CC, DC, lC, oC, PC, AC) => ({
              origin: CC,
              across: {
                x: DC.x - CC.x,
                y: DC.y - CC.y
              },
              down: {
                x: lC.x - CC.x,
                y: lC.y - CC.y
              },
              texture: oC,
              rect: aC.cropFaces ? PC : [0, 0, 1, 1],
              shade: AC
            }),
            EC = new Uint8ClampedArray(AC * AC * 4),
            xC = new Uint8Array(AC * AC),
            nC = KC;
          for (const [CC, DC, lC, PC, KC, cC] of aC.boxes) {
            const aC = RC(XC(PC, KC, cC), XC(PC, KC, lC), XC(PC, DC, cC), oC.right, [1 - cC, 1 - KC, 1 - lC, 1 - DC], nC.right),
              LC = RC(XC(CC, KC, cC), XC(PC, KC, cC), XC(CC, DC, cC), oC.left, [CC, 1 - KC, PC, 1 - DC], nC.left),
              vC = RC(XC(CC, KC, lC), XC(PC, KC, lC), XC(CC, KC, cC), oC.top, [CC, lC, PC, cC], nC.top);
            for (const CC of [aC, LC, vC]) yC(EC, xC, AC, CC)
          }
          return cC(EC, AC, LC, (CC => 1 === xC[CC])), EC
        }({
          top: iC(AC, aC, "texture"),
          left: iC(AC, LC, "texture"),
          right: iC(AC, vC, "texture")
        }, function(CC) {
          return "SlabBlock" === CC ? kC : "StairsBlock" === CC ? QC : hC
        }(XC), RC, EC)))
      } else {
        const {
          id: CC,
          name: DC,
          size: lC,
          outlineWidth: oC
        } = rC;
        bC(CC, lC, (() => {
          const {
            geometry: CC,
            texture: aC
          } = iC(vC, DC, "model");
          return LC(CC, aC, lC, oC)
        }))
      }
    }, oC.postMessage({
      type: "started"
    })
  }(globalThis, XC)
})();