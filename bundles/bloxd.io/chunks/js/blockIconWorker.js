(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var PP = __webpack_require__.u,
        JP = __webpack_require__.e,
        RP = {},
        AP = {};
      __webpack_require__.u = function(JP) {
        return PP(JP) + (RP.hasOwnProperty(JP) ? "?" + RP[JP] : "")
      }, __webpack_require__.e = function(fP) {
        return JP(fP).catch((function(JP) {
          var sP = AP.hasOwnProperty(fP) ? AP[fP] : 4;
          if (sP < 1) {
            var SP = PP(fP);
            if (JP.message = "Loading chunk " + fP + " failed after 4 retries.\n(" + SP + ")", JP.request = SP, RP[fP] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete AP[fP]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JP.code) {
              var GP = __webpack_require__.miniCssF(fP);
              JP.message = JP.message.replace("Loading chunk", "Loading CSS chunk").replace(SP, GP), JP.request = GP, "function" === typeof reportError ? reportError(JP) : console.error(JP);
              var lP = [];
              return __webpack_require__.f.j(fP, lP), Promise.all(lP)
            }
            throw JP
          }
          return new Promise((function(PP) {
            var JP = 4 - sP + 1;
            setTimeout((function() {
              var JP = "cache-bust=" + Date.now();
              RP[fP] = JP, AP[fP] = sP - 1, PP(__webpack_require__.e(fP))
            }), function(PP) {
              return 500 * Math.pow(2, PP)
            }(JP))
          }))
        }))
      }
    }
  })();
  const PP = Math.SQRT1_2,
    JP = Math.SQRT1_2 / 2,
    RP = Math.sqrt(3) / 2,
    AP = 2 * PP,
    fP = 2 * JP + RP;

  function sP(JP, RP) {
    const AP = RP > 0 ? RP + 1 : 0,
      sP = .6 * JP - RP / PP;
    return Math.max(0, Math.min(sP, (JP - 2 * AP) / fP))
  }
  const SP = [15, 15, 15],
    GP = {
      top: 1,
      left: .85,
      right: .7
    };

  function lP(PP, JP, RP, SP) {
    const {
      vertices: GP,
      uvs: lP,
      indices: wP,
      shades: IP
    } = PP, jP = function(PP, JP) {
      const RP = sP(PP, JP),
        SP = AP * RP,
        GP = fP * RP;
      return {
        left: (PP - SP) / 2,
        top: (PP - GP) / 2,
        width: SP,
        height: GP
      }
    }(RP, SP), vP = new Float32Array(GP.length);
    for (let AP = 0; AP < GP.length; AP += 3) vP[AP] = jP.left + GP[AP] * jP.width, vP[AP + 1] = jP.top + GP[AP + 1] * jP.height, vP[AP + 2] = GP[AP + 2];
    const yP = new Float32Array(RP * RP).fill(-1 / 0),
      zP = new Uint8ClampedArray(RP * RP * 4),
      pP = 255 * PP.alphaCutoff;
    for (let AP = 0; AP < wP.length; AP += 3) {
      const [PP, fP, sP] = [wP[AP], wP[AP + 1], wP[AP + 2]], [SP, GP, gP] = [3 * PP, 3 * fP, 3 * sP], [jP, xP, LP, HP, ZP, nP] = [vP[SP], vP[SP + 1], vP[GP], vP[GP + 1], vP[gP], vP[gP + 1]], DP = (LP - jP) * (nP - xP) - (ZP - jP) * (HP - xP);
      if (Math.abs(DP) < 1e-9) continue;
      const TP = IP[AP / 3],
        [hP, aP, YP, iP, WP, mP] = [lP[2 * PP], lP[2 * PP + 1], lP[2 * fP], lP[2 * fP + 1], lP[2 * sP], lP[2 * sP + 1]],
        OP = Math.max(0, Math.floor(Math.min(jP, LP, ZP))),
        rP = Math.min(RP - 1, Math.ceil(Math.max(jP, LP, ZP))),
        XP = Math.max(0, Math.floor(Math.min(xP, HP, nP))),
        oP = Math.min(RP - 1, Math.ceil(Math.max(xP, HP, nP)));
      for (let AP = XP; AP <= oP; AP++)
        for (let PP = OP; PP <= rP; PP++) {
          const [fP, sP] = [PP + .5, AP + .5], lP = ((fP - jP) * (nP - xP) - (ZP - jP) * (sP - xP)) / DP, wP = ((LP - jP) * (sP - xP) - (fP - jP) * (HP - xP)) / DP, IP = 1 - lP - wP;
          if (IP < 0 || lP < 0 || wP < 0) continue;
          const OP = IP * vP[SP + 2] + lP * vP[GP + 2] + wP * vP[gP + 2],
            rP = AP * RP + PP;
          if (OP <= yP[rP]) continue;
          const XP = Math.max(0, Math.min(JP.width - 1, Math.floor((IP * hP + lP * YP + wP * WP) * JP.width))),
            oP = 4 * (Math.max(0, Math.min(JP.height - 1, Math.floor((IP * aP + lP * iP + wP * mP) * JP.height))) * JP.width + XP);
          JP.pixels[oP + 3] < pP || (yP[rP] = OP, zP[4 * rP] = JP.pixels[oP] * TP, zP[4 * rP + 1] = JP.pixels[oP + 1] * TP, zP[4 * rP + 2] = JP.pixels[oP + 2] * TP, zP[4 * rP + 3] = 255)
        }
    }
    return gP(zP, RP, SP), zP
  }
  let wP = NaN,
    IP = new Int32Array(0);

  function gP(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JP => 0 !== PP[4 * JP + 3];
    const fP = new Uint8Array(JP * JP);
    for (let SP = 0; SP < JP * JP; SP++) fP[SP] = AP(SP) ? 1 : 0;
    const sP = (PP, RP) => PP >= 0 && RP >= 0 && PP < JP && RP < JP && 0 === fP[RP * JP + PP],
      GP = new Float32Array(JP * JP).fill(1 / 0),
      lP = function(PP) {
        if (PP !== wP) {
          const JP = Math.ceil(PP + 1),
            RP = [];
          for (let AP = -JP; AP <= JP; AP++)
            for (let fP = -JP; fP <= JP; fP++) {
              const JP = fP * fP + AP * AP;
              JP > 0 && JP < (PP + 1) ** 2 && RP.push(fP, AP, JP)
            }
          wP = PP, IP = Int32Array.from(RP)
        }
        return IP
      }(RP);
    for (let SP = 0; SP < JP; SP++)
      for (let PP = 0; PP < JP; PP++) {
        if (1 === fP[SP * JP + PP] && (sP(PP - 1, SP) || sP(PP + 1, SP) || sP(PP, SP - 1) || sP(PP, SP + 1)))
          for (let RP = 0; RP < lP.length; RP += 3) {
            const AP = PP + lP[RP],
              fP = SP + lP[RP + 1];
            if (AP >= 0 && fP >= 0 && AP < JP && fP < JP) {
              const PP = fP * JP + AP;
              GP[PP] = Math.min(GP[PP], lP[RP + 2])
            }
          }
      }
    for (let wP = 0; wP < JP * JP; wP++) 1 !== fP[wP] && GP[wP] !== 1 / 0 && (PP.set(SP, 4 * wP), PP[4 * wP + 3] = Math.round(255 * Math.min(1, RP + 1 - Math.sqrt(GP[wP]))))
  }
  const jP = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    vP = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    yP = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const zP = 1e-6;

  function pP(PP, JP, RP, AP) {
    let {
      origin: fP,
      across: sP,
      down: SP,
      texture: GP,
      rect: [lP, wP, IP, gP],
      shade: jP
    } = AP;
    const vP = sP.x * SP.y - sP.y * SP.x;
    if (Math.abs(vP) < 1e-9) return;
    const yP = [fP.x, fP.x + sP.x, fP.x + SP.x, fP.x + sP.x + SP.x],
      pP = [fP.y, fP.y + sP.y, fP.y + SP.y, fP.y + sP.y + SP.y],
      xP = Math.max(0, Math.floor(Math.min(...yP))),
      LP = Math.min(RP - 1, Math.ceil(Math.max(...yP))),
      HP = Math.max(0, Math.floor(Math.min(...pP))),
      ZP = Math.min(RP - 1, Math.ceil(Math.max(...pP)));
    for (let nP = HP; nP <= ZP; nP++)
      for (let AP = xP; AP <= LP; AP++) {
        const yP = AP + .5 - fP.x,
          pP = nP + .5 - fP.y,
          xP = (yP * SP.y - pP * SP.x) / vP,
          LP = (sP.x * pP - sP.y * yP) / vP;
        if (xP < -zP || xP > 1 + zP || LP < -zP || LP > 1 + zP) continue;
        const HP = nP * RP + AP;
        JP[HP] = 1;
        const ZP = lP + Math.min(Math.max(xP, 0), 1) * (IP - lP),
          DP = wP + Math.min(Math.max(LP, 0), 1) * (gP - wP),
          TP = Math.min(GP.width - 1, Math.floor(ZP * GP.width)),
          hP = 4 * (Math.min(GP.height - 1, Math.floor(DP * GP.height)) * GP.width + TP),
          aP = GP.pixels[hP + 3] / 255;
        if (0 === aP) continue;
        const YP = 4 * HP,
          iP = PP[YP + 3] / 255 * (1 - aP),
          WP = aP + iP;
        for (let JP = 0; JP < 3; JP++) PP[YP + JP] = (GP.pixels[hP + JP] * jP * aP + PP[YP + JP] * iP) / WP;
        PP[YP + 3] = 255 * WP
      }
  }

  function xP(PP, JP, RP) {
    const AP = PP.get(JP);
    if (void 0 === AP) throw new Error(`no ${RP} was sent for ${JP.slice(0,100)}`);
    return AP
  }
  const LP = {
      pixelsOf(PP) {
        const JP = new OffscreenCanvas(PP.width, PP.height),
          RP = JP.getContext("2d");
        if (!RP) throw new Error("no 2D context");
        return RP.drawImage(PP, 0, 0), PP.close(), {
          width: JP.width,
          height: JP.height,
          pixels: RP.getImageData(0, 0, JP.width, JP.height).data
        }
      },
      async encode(PP, JP) {
        const RP = new OffscreenCanvas(JP, JP),
          AP = RP.getContext("2d");
        if (!AP) throw new Error("no 2D context");
        AP.putImageData(new ImageData(PP, JP, JP), 0, 0);
        const fP = await RP.convertToBlob();
        return new Promise(((PP, JP) => {
          const RP = new FileReader;
          RP.onload = () => {
            PP(RP.result)
          }, RP.onerror = () => {
            var PP;
            JP(null !== (PP = RP.error) && void 0 !== PP ? PP : new Error("the icon did not encode"))
          }, RP.readAsDataURL(fP)
        }))
      }
    },
    HP = globalThis.WorkerGlobalScope;
  void 0 !== HP && globalThis instanceof HP && function(AP, fP) {
    const SP = new Map,
      wP = new Map,
      IP = (PP, JP, RP) => {
        (async () => {
          try {
            AP.postMessage({
              type: "drawn",
              id: PP,
              url: await fP.encode(RP(), JP)
            })
          } catch (sP) {
            AP.postMessage({
              type: "failed",
              message: String(sP)
            })
          }
        })()
      };
    AP.onmessage = AP => {
      let {
        data: zP
      } = AP;
      if ("texture" === zP.type) SP.set(zP.url, fP.pixelsOf(zP.bitmap));
      else if ("model" === zP.type) wP.set(zP.name, {
        geometry: zP.geometry,
        texture: fP.pixelsOf(zP.bitmap)
      });
      else if ("draw" === zP.type) {
        const {
          id: AP,
          top: fP,
          left: lP,
          right: wP,
          itemType: LP,
          size: HP,
          outlineWidth: ZP
        } = zP;
        IP(AP, HP, (() => function(AP, fP, SP, lP) {
          const wP = sP(SP, lP),
            IP = wP * PP,
            jP = wP * JP,
            vP = wP * RP,
            yP = Math.max(...fP.boxes.map((PP => PP[4]))),
            zP = SP / 2,
            xP = jP + (SP - jP - jP - yP * vP) / 2,
            LP = (PP, JP, RP) => ({
              x: zP + (PP - RP) * IP,
              y: xP - jP + (PP + RP) * jP + (yP - JP) * vP
            }),
            HP = (PP, JP, RP, AP, sP, SP) => ({
              origin: PP,
              across: {
                x: JP.x - PP.x,
                y: JP.y - PP.y
              },
              down: {
                x: RP.x - PP.x,
                y: RP.y - PP.y
              },
              texture: AP,
              rect: fP.cropFaces ? sP : [0, 0, 1, 1],
              shade: SP
            }),
            ZP = new Uint8ClampedArray(SP * SP * 4),
            nP = new Uint8Array(SP * SP),
            DP = GP;
          for (const [PP, JP, RP, sP, GP, gP] of fP.boxes) {
            const fP = HP(LP(sP, GP, gP), LP(sP, GP, RP), LP(sP, JP, gP), AP.right, [1 - gP, 1 - GP, 1 - RP, 1 - JP], DP.right),
              lP = HP(LP(PP, GP, gP), LP(sP, GP, gP), LP(PP, JP, gP), AP.left, [PP, 1 - GP, sP, 1 - JP], DP.left),
              wP = HP(LP(PP, GP, RP), LP(sP, GP, RP), LP(PP, GP, gP), AP.top, [PP, RP, sP, gP], DP.top);
            for (const PP of [fP, lP, wP]) pP(ZP, nP, SP, PP)
          }
          return gP(ZP, SP, lP, (PP => 1 === nP[PP])), ZP
        }({
          top: xP(SP, fP, "texture"),
          left: xP(SP, lP, "texture"),
          right: xP(SP, wP, "texture")
        }, function(PP) {
          return "SlabBlock" === PP ? vP : "StairsBlock" === PP ? yP : jP
        }(LP), HP, ZP)))
      } else {
        const {
          id: PP,
          name: JP,
          size: RP,
          outlineWidth: AP
        } = zP;
        IP(PP, RP, (() => {
          const {
            geometry: PP,
            texture: fP
          } = xP(wP, JP, "model");
          return lP(PP, fP, RP, AP)
        }))
      }
    }, AP.postMessage({
      type: "started"
    })
  }(globalThis, LP)
})();