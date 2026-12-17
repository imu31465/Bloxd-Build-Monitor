(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        DO = __webpack_require__.e,
        MO = {},
        TO = {};
      __webpack_require__.u = function(DO) {
        return OO(DO) + (MO.hasOwnProperty(DO) ? "?" + MO[DO] : "")
      }, __webpack_require__.e = function(SO) {
        return DO(SO).catch((function(DO) {
          var HO = TO.hasOwnProperty(SO) ? TO[SO] : 4;
          if (HO < 1) {
            var IO = OO(SO);
            if (DO.message = "Loading chunk " + SO + " failed after 4 retries.\n(" + IO + ")", DO.request = IO, MO[SO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete TO[SO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DO.code) {
              var uO = __webpack_require__.miniCssF(SO);
              DO.message = DO.message.replace("Loading chunk", "Loading CSS chunk").replace(IO, uO), DO.request = uO, "function" === typeof reportError ? reportError(DO) : console.error(DO);
              var kO = [];
              return __webpack_require__.f.j(SO, kO), Promise.all(kO)
            }
            throw DO
          }
          return new Promise((function(OO) {
            var DO = 4 - HO + 1;
            setTimeout((function() {
              var DO = "cache-bust=" + Date.now();
              MO[SO] = DO, TO[SO] = HO - 1, OO(__webpack_require__.e(SO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(DO))
          }))
        }))
      }
    }
  })();
  const OO = Math.SQRT1_2,
    DO = Math.SQRT1_2 / 2,
    MO = Math.sqrt(3) / 2,
    TO = 2 * OO,
    SO = 2 * DO + MO;

  function HO(DO, MO) {
    const TO = MO > 0 ? MO + 1 : 0,
      HO = .6 * DO - MO / OO;
    return Math.max(0, Math.min(HO, (DO - 2 * TO) / SO))
  }
  const IO = [15, 15, 15],
    uO = {
      top: 1,
      left: .85,
      right: .7
    };

  function kO(OO, DO, MO, IO) {
    const {
      vertices: uO,
      uvs: kO,
      indices: aO,
      shades: QO
    } = OO, gO = function(OO, DO) {
      const MO = HO(OO, DO),
        IO = TO * MO,
        uO = SO * MO;
      return {
        left: (OO - IO) / 2,
        top: (OO - uO) / 2,
        width: IO,
        height: uO
      }
    }(MO, IO), zO = new Float32Array(uO.length);
    for (let TO = 0; TO < uO.length; TO += 3) zO[TO] = gO.left + uO[TO] * gO.width, zO[TO + 1] = gO.top + uO[TO + 1] * gO.height, zO[TO + 2] = uO[TO + 2];
    const EO = new Float32Array(MO * MO).fill(-1 / 0),
      PO = new Uint8ClampedArray(MO * MO * 4),
      xO = 255 * OO.alphaCutoff;
    for (let TO = 0; TO < aO.length; TO += 3) {
      const [OO, SO, HO] = [aO[TO], aO[TO + 1], aO[TO + 2]], [IO, uO, LO] = [3 * OO, 3 * SO, 3 * HO], [gO, XO, pO, wO, CO, ZO] = [zO[IO], zO[IO + 1], zO[uO], zO[uO + 1], zO[LO], zO[LO + 1]], KO = (pO - gO) * (ZO - XO) - (CO - gO) * (wO - XO);
      if (Math.abs(KO) < 1e-9) continue;
      const UO = QO[TO / 3],
        [sO, AO, RO, jO, eO, yO] = [kO[2 * OO], kO[2 * OO + 1], kO[2 * SO], kO[2 * SO + 1], kO[2 * HO], kO[2 * HO + 1]],
        iO = Math.max(0, Math.floor(Math.min(gO, pO, CO))),
        YO = Math.min(MO - 1, Math.ceil(Math.max(gO, pO, CO))),
        WO = Math.max(0, Math.floor(Math.min(XO, wO, ZO))),
        fO = Math.min(MO - 1, Math.ceil(Math.max(XO, wO, ZO)));
      for (let TO = WO; TO <= fO; TO++)
        for (let OO = iO; OO <= YO; OO++) {
          const [SO, HO] = [OO + .5, TO + .5], kO = ((SO - gO) * (ZO - XO) - (CO - gO) * (HO - XO)) / KO, aO = ((pO - gO) * (HO - XO) - (SO - gO) * (wO - XO)) / KO, QO = 1 - kO - aO;
          if (QO < 0 || kO < 0 || aO < 0) continue;
          const iO = QO * zO[IO + 2] + kO * zO[uO + 2] + aO * zO[LO + 2],
            YO = TO * MO + OO;
          if (iO <= EO[YO]) continue;
          const WO = Math.max(0, Math.min(DO.width - 1, Math.floor((QO * sO + kO * RO + aO * eO) * DO.width))),
            fO = 4 * (Math.max(0, Math.min(DO.height - 1, Math.floor((QO * AO + kO * jO + aO * yO) * DO.height))) * DO.width + WO);
          DO.pixels[fO + 3] < xO || (EO[YO] = iO, PO[4 * YO] = DO.pixels[fO] * UO, PO[4 * YO + 1] = DO.pixels[fO + 1] * UO, PO[4 * YO + 2] = DO.pixels[fO + 2] * UO, PO[4 * YO + 3] = 255)
        }
    }
    return LO(PO, MO, IO), PO
  }
  let aO = NaN,
    QO = new Int32Array(0);

  function LO(OO, DO, MO) {
    let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DO => 0 !== OO[4 * DO + 3];
    const SO = new Uint8Array(DO * DO);
    for (let IO = 0; IO < DO * DO; IO++) SO[IO] = TO(IO) ? 1 : 0;
    const HO = (OO, MO) => OO >= 0 && MO >= 0 && OO < DO && MO < DO && 0 === SO[MO * DO + OO],
      uO = new Float32Array(DO * DO).fill(1 / 0),
      kO = function(OO) {
        if (OO !== aO) {
          const DO = Math.ceil(OO + 1),
            MO = [];
          for (let TO = -DO; TO <= DO; TO++)
            for (let SO = -DO; SO <= DO; SO++) {
              const DO = SO * SO + TO * TO;
              DO > 0 && DO < (OO + 1) ** 2 && MO.push(SO, TO, DO)
            }
          aO = OO, QO = Int32Array.from(MO)
        }
        return QO
      }(MO);
    for (let IO = 0; IO < DO; IO++)
      for (let OO = 0; OO < DO; OO++) {
        if (1 === SO[IO * DO + OO] && (HO(OO - 1, IO) || HO(OO + 1, IO) || HO(OO, IO - 1) || HO(OO, IO + 1)))
          for (let MO = 0; MO < kO.length; MO += 3) {
            const TO = OO + kO[MO],
              SO = IO + kO[MO + 1];
            if (TO >= 0 && SO >= 0 && TO < DO && SO < DO) {
              const OO = SO * DO + TO;
              uO[OO] = Math.min(uO[OO], kO[MO + 2])
            }
          }
      }
    for (let aO = 0; aO < DO * DO; aO++) 1 !== SO[aO] && uO[aO] !== 1 / 0 && (OO.set(IO, 4 * aO), OO[4 * aO + 3] = Math.round(255 * Math.min(1, MO + 1 - Math.sqrt(uO[aO]))))
  }
  const gO = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    zO = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    EO = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const PO = 1e-6;

  function xO(OO, DO, MO, TO) {
    let {
      origin: SO,
      across: HO,
      down: IO,
      texture: uO,
      rect: [kO, aO, QO, LO],
      shade: gO
    } = TO;
    const zO = HO.x * IO.y - HO.y * IO.x;
    if (Math.abs(zO) < 1e-9) return;
    const EO = [SO.x, SO.x + HO.x, SO.x + IO.x, SO.x + HO.x + IO.x],
      xO = [SO.y, SO.y + HO.y, SO.y + IO.y, SO.y + HO.y + IO.y],
      XO = Math.max(0, Math.floor(Math.min(...EO))),
      pO = Math.min(MO - 1, Math.ceil(Math.max(...EO))),
      wO = Math.max(0, Math.floor(Math.min(...xO))),
      CO = Math.min(MO - 1, Math.ceil(Math.max(...xO)));
    for (let ZO = wO; ZO <= CO; ZO++)
      for (let TO = XO; TO <= pO; TO++) {
        const EO = TO + .5 - SO.x,
          xO = ZO + .5 - SO.y,
          XO = (EO * IO.y - xO * IO.x) / zO,
          pO = (HO.x * xO - HO.y * EO) / zO;
        if (XO < -PO || XO > 1 + PO || pO < -PO || pO > 1 + PO) continue;
        const wO = ZO * MO + TO;
        DO[wO] = 1;
        const CO = kO + Math.min(Math.max(XO, 0), 1) * (QO - kO),
          KO = aO + Math.min(Math.max(pO, 0), 1) * (LO - aO),
          UO = Math.min(uO.width - 1, Math.floor(CO * uO.width)),
          sO = 4 * (Math.min(uO.height - 1, Math.floor(KO * uO.height)) * uO.width + UO),
          AO = uO.pixels[sO + 3] / 255;
        if (0 === AO) continue;
        const RO = 4 * wO,
          jO = OO[RO + 3] / 255 * (1 - AO),
          eO = AO + jO;
        for (let DO = 0; DO < 3; DO++) OO[RO + DO] = (uO.pixels[sO + DO] * gO * AO + OO[RO + DO] * jO) / eO;
        OO[RO + 3] = 255 * eO
      }
  }

  function XO(OO, DO, MO) {
    const TO = OO.get(DO);
    if (void 0 === TO) throw new Error(`no ${MO} was sent for ${DO.slice(0,100)}`);
    return TO
  }
  const pO = {
      pixelsOf(OO) {
        const DO = new OffscreenCanvas(OO.width, OO.height),
          MO = DO.getContext("2d");
        if (!MO) throw new Error("no 2D context");
        return MO.drawImage(OO, 0, 0), OO.close(), {
          width: DO.width,
          height: DO.height,
          pixels: MO.getImageData(0, 0, DO.width, DO.height).data
        }
      },
      async encode(OO, DO) {
        const MO = new OffscreenCanvas(DO, DO),
          TO = MO.getContext("2d");
        if (!TO) throw new Error("no 2D context");
        TO.putImageData(new ImageData(OO, DO, DO), 0, 0);
        const SO = await MO.convertToBlob();
        return new Promise(((OO, DO) => {
          const MO = new FileReader;
          MO.onload = () => {
            OO(MO.result)
          }, MO.onerror = () => {
            var OO;
            DO(null !== (OO = MO.error) && void 0 !== OO ? OO : new Error("the icon did not encode"))
          }, MO.readAsDataURL(SO)
        }))
      }
    },
    wO = globalThis.WorkerGlobalScope;
  void 0 !== wO && globalThis instanceof wO && function(TO, SO) {
    const IO = new Map,
      aO = new Map,
      QO = (OO, DO, MO) => {
        (async () => {
          try {
            TO.postMessage({
              type: "drawn",
              id: OO,
              url: await SO.encode(MO(), DO)
            })
          } catch (HO) {
            TO.postMessage({
              type: "failed",
              message: String(HO)
            })
          }
        })()
      };
    TO.onmessage = TO => {
      let {
        data: PO
      } = TO;
      if ("texture" === PO.type) IO.set(PO.url, SO.pixelsOf(PO.bitmap));
      else if ("model" === PO.type) aO.set(PO.name, {
        geometry: PO.geometry,
        texture: SO.pixelsOf(PO.bitmap)
      });
      else if ("draw" === PO.type) {
        const {
          id: TO,
          top: SO,
          left: kO,
          right: aO,
          itemType: pO,
          size: wO,
          outlineWidth: CO
        } = PO;
        QO(TO, wO, (() => function(TO, SO, IO, kO) {
          const aO = HO(IO, kO),
            QO = aO * OO,
            gO = aO * DO,
            zO = aO * MO,
            EO = Math.max(...SO.boxes.map((OO => OO[4]))),
            PO = IO / 2,
            XO = gO + (IO - gO - gO - EO * zO) / 2,
            pO = (OO, DO, MO) => ({
              x: PO + (OO - MO) * QO,
              y: XO - gO + (OO + MO) * gO + (EO - DO) * zO
            }),
            wO = (OO, DO, MO, TO, HO, IO) => ({
              origin: OO,
              across: {
                x: DO.x - OO.x,
                y: DO.y - OO.y
              },
              down: {
                x: MO.x - OO.x,
                y: MO.y - OO.y
              },
              texture: TO,
              rect: SO.cropFaces ? HO : [0, 0, 1, 1],
              shade: IO
            }),
            CO = new Uint8ClampedArray(IO * IO * 4),
            ZO = new Uint8Array(IO * IO),
            KO = uO;
          for (const [OO, DO, MO, HO, uO, LO] of SO.boxes) {
            const SO = wO(pO(HO, uO, LO), pO(HO, uO, MO), pO(HO, DO, LO), TO.right, [1 - LO, 1 - uO, 1 - MO, 1 - DO], KO.right),
              kO = wO(pO(OO, uO, LO), pO(HO, uO, LO), pO(OO, DO, LO), TO.left, [OO, 1 - uO, HO, 1 - DO], KO.left),
              aO = wO(pO(OO, uO, MO), pO(HO, uO, MO), pO(OO, uO, LO), TO.top, [OO, MO, HO, LO], KO.top);
            for (const OO of [SO, kO, aO]) xO(CO, ZO, IO, OO)
          }
          return LO(CO, IO, kO, (OO => 1 === ZO[OO])), CO
        }({
          top: XO(IO, SO, "texture"),
          left: XO(IO, kO, "texture"),
          right: XO(IO, aO, "texture")
        }, function(OO) {
          return "SlabBlock" === OO ? zO : "StairsBlock" === OO ? EO : gO
        }(pO), wO, CO)))
      } else {
        const {
          id: OO,
          name: DO,
          size: MO,
          outlineWidth: TO
        } = PO;
        QO(OO, MO, (() => {
          const {
            geometry: OO,
            texture: SO
          } = XO(aO, DO, "model");
          return kO(OO, SO, MO, TO)
        }))
      }
    }, TO.postMessage({
      type: "started"
    })
  }(globalThis, pO)
})();