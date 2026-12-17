export const id = 2;
export const ids = [2];
export const modules = {
  66303: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      drawBlockIcon: () => wO,
      drawBlockIconUrl: () => CO,
      getDrawnBlockIcon: () => pO,
      resetBlockIconDrawingForTests: () => PO
    });
    var TO = MO(55904);
    const SO = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      HO = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      IO = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const uO = 1e-6;

    function kO(OO, DO, MO, TO) {
      let {
        origin: SO,
        across: HO,
        down: IO,
        texture: kO,
        rect: [aO, QO, LO, gO],
        shade: zO
      } = TO;
      const EO = HO.x * IO.y - HO.y * IO.x;
      if (Math.abs(EO) < 1e-9) return;
      const PO = [SO.x, SO.x + HO.x, SO.x + IO.x, SO.x + HO.x + IO.x],
        xO = [SO.y, SO.y + HO.y, SO.y + IO.y, SO.y + HO.y + IO.y],
        XO = Math.max(0, Math.floor(Math.min(...PO))),
        pO = Math.min(MO - 1, Math.ceil(Math.max(...PO))),
        wO = Math.max(0, Math.floor(Math.min(...xO))),
        CO = Math.min(MO - 1, Math.ceil(Math.max(...xO)));
      for (let ZO = wO; ZO <= CO; ZO++)
        for (let TO = XO; TO <= pO; TO++) {
          const PO = TO + .5 - SO.x,
            xO = ZO + .5 - SO.y,
            XO = (PO * IO.y - xO * IO.x) / EO,
            pO = (HO.x * xO - HO.y * PO) / EO;
          if (XO < -uO || XO > 1 + uO || pO < -uO || pO > 1 + uO) continue;
          const wO = ZO * MO + TO;
          DO[wO] = 1;
          const CO = aO + Math.min(Math.max(XO, 0), 1) * (LO - aO),
            KO = QO + Math.min(Math.max(pO, 0), 1) * (gO - QO),
            UO = Math.min(kO.width - 1, Math.floor(CO * kO.width)),
            sO = 4 * (Math.min(kO.height - 1, Math.floor(KO * kO.height)) * kO.width + UO),
            AO = kO.pixels[sO + 3] / 255;
          if (0 === AO) continue;
          const RO = 4 * wO,
            jO = OO[RO + 3] / 255 * (1 - AO),
            eO = AO + jO;
          for (let DO = 0; DO < 3; DO++) OO[RO + DO] = (kO.pixels[sO + DO] * zO * AO + OO[RO + DO] * jO) / eO;
          OO[RO + 3] = 255 * eO
        }
    }
    var aO = MO(44175),
      QO = MO(38658);
    const LO = new Map,
      gO = new Map,
      zO = new Map,
      EO = new Map;

    function PO() {
      LO.clear(), gO.clear(), zO.clear(), EO.clear()
    }

    function xO(OO, DO, MO) {
      return `${DO}|${MO}|${OO}`
    }

    function XO(OO, DO, MO) {
      let TO = OO.get(DO);
      return void 0 === TO && (TO = MO().catch((MO => {
        throw OO.delete(DO), MO
      })), OO.set(DO, TO)), TO
    }

    function pO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return gO.get(xO(OO, DO, MO))
    }

    function wO(OO, DO, MO, TO) {
      const SO = xO(OO, DO, MO);
      return XO(LO, SO, (async () => {
        const HO = await ZO(TO(OO), DO, MO);
        return gO.set(SO, HO), HO
      }))
    }

    function CO(OO, DO, MO, TO) {
      return XO(zO, xO(OO, DO, MO), (async () => {
        const SO = TO(OO),
          HO = await (0, aO.d)(SO, DO, MO);
        if (null !== HO) return HO;
        const IO = await ZO(SO, DO, MO);
        return (0, QO.p)("encodeMs", (() => IO.toDataURL()))
      }))
    }
    async function ZO(OO, DO, MO) {
      let {
        top: uO,
        left: aO,
        right: LO,
        itemType: gO
      } = OO;
      const [zO, EO, PO] = await Promise.all([KO(uO), KO(aO), KO(LO)]);
      return (0, QO.m)(!1), (0, QO.p)("rasterMs", (() => {
        const OO = function(OO, DO, MO, SO) {
            const HO = (0, TO.k)(MO, SO),
              IO = HO * TO.e.across,
              uO = HO * TO.e.down,
              aO = HO * TO.e.up,
              QO = Math.max(...DO.boxes.map((OO => OO[4]))),
              LO = MO / 2,
              gO = uO + (MO - uO - uO - QO * aO) / 2,
              zO = (OO, DO, MO) => ({
                x: LO + (OO - MO) * IO,
                y: gO - uO + (OO + MO) * uO + (QO - DO) * aO
              }),
              EO = (OO, MO, TO, SO, HO, IO) => ({
                origin: OO,
                across: {
                  x: MO.x - OO.x,
                  y: MO.y - OO.y
                },
                down: {
                  x: TO.x - OO.x,
                  y: TO.y - OO.y
                },
                texture: SO,
                rect: DO.cropFaces ? HO : [0, 0, 1, 1],
                shade: IO
              }),
              PO = new Uint8ClampedArray(MO * MO * 4),
              xO = new Uint8Array(MO * MO),
              XO = TO.g;
            for (const [TO, pO, wO, CO, ZO, KO] of DO.boxes) {
              const DO = EO(zO(CO, ZO, KO), zO(CO, ZO, wO), zO(CO, pO, KO), OO.right, [1 - KO, 1 - ZO, 1 - wO, 1 - pO], XO.right),
                SO = EO(zO(TO, ZO, KO), zO(CO, ZO, KO), zO(TO, pO, KO), OO.left, [TO, 1 - ZO, CO, 1 - pO], XO.left),
                HO = EO(zO(TO, ZO, wO), zO(CO, ZO, wO), zO(TO, ZO, KO), OO.top, [TO, wO, CO, KO], XO.top);
              for (const OO of [DO, SO, HO]) kO(PO, xO, MO, OO)
            }
            return (0, TO.l)(PO, MO, SO, (OO => 1 === xO[OO])), PO
          }({
            top: zO,
            left: EO,
            right: PO
          }, function(OO) {
            return "SlabBlock" === OO ? HO : "StairsBlock" === OO ? IO : SO
          }(gO), DO, MO),
          uO = document.createElement("canvas");
        uO.width = DO, uO.height = DO;
        const aO = uO.getContext("2d", {
          willReadFrequently: !0
        });
        if (!aO) throw new Error("Failed to get 2D context");
        return aO.putImageData(new ImageData(OO, DO, DO), 0, 0), uO
      }))
    }

    function KO(OO) {
      return XO(EO, OO, (async () => {
        const DO = await (0, aO.i)(OO);
        return (0, QO.p)("textureMs", (() => {
          const OO = document.createElement("canvas");
          OO.width = DO.width, OO.height = DO.height;
          const MO = OO.getContext("2d", {
            willReadFrequently: !0
          });
          if (!MO) throw new Error("Failed to get 2D context");
          return MO.drawImage(DO, 0, 0), {
            width: DO.width,
            height: DO.height,
            pixels: MO.getImageData(0, 0, DO.width, DO.height).data
          }
        }))
      }))
    }
  },
  55904: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      g: () => kO,
      k: () => IO,
      l: () => gO,
      m: () => aO
    });
    const TO = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      SO = .6,
      HO = {
        width: 2 * TO.across,
        height: 2 * TO.down + TO.up
      };

    function IO(OO, DO) {
      const MO = DO > 0 ? DO + 1 : 0,
        IO = OO * SO - DO / TO.across;
      return Math.max(0, Math.min(IO, (OO - 2 * MO) / HO.height))
    }
    const uO = [15, 15, 15],
      kO = {
        top: 1,
        left: .85,
        right: .7
      };

    function aO(OO, DO, MO, TO) {
      const {
        vertices: SO,
        uvs: uO,
        indices: kO,
        shades: aO
      } = OO, QO = function(OO, DO) {
        const MO = IO(OO, DO),
          TO = HO.width * MO,
          SO = HO.height * MO;
        return {
          left: (OO - TO) / 2,
          top: (OO - SO) / 2,
          width: TO,
          height: SO
        }
      }(MO, TO), LO = new Float32Array(SO.length);
      for (let HO = 0; HO < SO.length; HO += 3) LO[HO] = QO.left + SO[HO] * QO.width, LO[HO + 1] = QO.top + SO[HO + 1] * QO.height, LO[HO + 2] = SO[HO + 2];
      const zO = new Float32Array(MO * MO).fill(-1 / 0),
        EO = new Uint8ClampedArray(MO * MO * 4),
        PO = 255 * OO.alphaCutoff;
      for (let HO = 0; HO < kO.length; HO += 3) {
        const [OO, TO, SO] = [kO[HO], kO[HO + 1], kO[HO + 2]], [IO, QO, gO] = [3 * OO, 3 * TO, 3 * SO], [xO, XO, pO, wO, CO, ZO] = [LO[IO], LO[IO + 1], LO[QO], LO[QO + 1], LO[gO], LO[gO + 1]], KO = (pO - xO) * (ZO - XO) - (CO - xO) * (wO - XO);
        if (Math.abs(KO) < 1e-9) continue;
        const UO = aO[HO / 3],
          [sO, AO, RO, jO, eO, yO] = [uO[2 * OO], uO[2 * OO + 1], uO[2 * TO], uO[2 * TO + 1], uO[2 * SO], uO[2 * SO + 1]],
          iO = Math.max(0, Math.floor(Math.min(xO, pO, CO))),
          YO = Math.min(MO - 1, Math.ceil(Math.max(xO, pO, CO))),
          WO = Math.max(0, Math.floor(Math.min(XO, wO, ZO))),
          fO = Math.min(MO - 1, Math.ceil(Math.max(XO, wO, ZO)));
        for (let HO = WO; HO <= fO; HO++)
          for (let OO = iO; OO <= YO; OO++) {
            const [TO, SO] = [OO + .5, HO + .5], uO = ((TO - xO) * (ZO - XO) - (CO - xO) * (SO - XO)) / KO, kO = ((pO - xO) * (SO - XO) - (TO - xO) * (wO - XO)) / KO, aO = 1 - uO - kO;
            if (aO < 0 || uO < 0 || kO < 0) continue;
            const iO = aO * LO[IO + 2] + uO * LO[QO + 2] + kO * LO[gO + 2],
              YO = HO * MO + OO;
            if (iO <= zO[YO]) continue;
            const WO = Math.max(0, Math.min(DO.width - 1, Math.floor((aO * sO + uO * RO + kO * eO) * DO.width))),
              fO = 4 * (Math.max(0, Math.min(DO.height - 1, Math.floor((aO * AO + uO * jO + kO * yO) * DO.height))) * DO.width + WO);
            DO.pixels[fO + 3] < PO || (zO[YO] = iO, EO[4 * YO] = DO.pixels[fO] * UO, EO[4 * YO + 1] = DO.pixels[fO + 1] * UO, EO[4 * YO + 2] = DO.pixels[fO + 2] * UO, EO[4 * YO + 3] = 255)
          }
      }
      return gO(EO, MO, TO), EO
    }
    let QO = NaN,
      LO = new Int32Array(0);

    function gO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DO => 0 !== OO[4 * DO + 3];
      const SO = new Uint8Array(DO * DO);
      for (let uO = 0; uO < DO * DO; uO++) SO[uO] = TO(uO) ? 1 : 0;
      const HO = (OO, MO) => OO >= 0 && MO >= 0 && OO < DO && MO < DO && 0 === SO[MO * DO + OO],
        IO = new Float32Array(DO * DO).fill(1 / 0),
        kO = function(OO) {
          if (OO !== QO) {
            const DO = Math.ceil(OO + 1),
              MO = [];
            for (let TO = -DO; TO <= DO; TO++)
              for (let SO = -DO; SO <= DO; SO++) {
                const DO = SO * SO + TO * TO;
                DO > 0 && DO < (OO + 1) ** 2 && MO.push(SO, TO, DO)
              }
            QO = OO, LO = Int32Array.from(MO)
          }
          return LO
        }(MO);
      for (let uO = 0; uO < DO; uO++)
        for (let OO = 0; OO < DO; OO++) {
          if (1 === SO[uO * DO + OO] && (HO(OO - 1, uO) || HO(OO + 1, uO) || HO(OO, uO - 1) || HO(OO, uO + 1)))
            for (let MO = 0; MO < kO.length; MO += 3) {
              const TO = OO + kO[MO],
                SO = uO + kO[MO + 1];
              if (TO >= 0 && SO >= 0 && TO < DO && SO < DO) {
                const OO = SO * DO + TO;
                IO[OO] = Math.min(IO[OO], kO[MO + 2])
              }
            }
        }
      for (let aO = 0; aO < DO * DO; aO++) 1 !== SO[aO] && IO[aO] !== 1 / 0 && (OO.set(uO, 4 * aO), OO[4 * aO + 3] = Math.round(255 * Math.min(1, MO + 1 - Math.sqrt(IO[aO]))))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);