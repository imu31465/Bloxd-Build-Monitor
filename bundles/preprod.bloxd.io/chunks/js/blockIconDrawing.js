export const id = 2;
export const ids = [2];
export const modules = {
  63957: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      drawBlockIcon: () => DT,
      drawBlockIconUrl: () => MT,
      getDrawnBlockIcon: () => AT,
      resetBlockIconDrawingForTests: () => FT
    });
    var dT = NT(53786);
    const yT = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      rT = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      xT = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const YT = 1e-6;

    function GT(TT, wT, NT, dT) {
      let {
        origin: yT,
        across: rT,
        down: xT,
        texture: GT,
        rect: [oT, VT, hT, mT],
        shade: WT
      } = dT;
      const BT = rT.x * xT.y - rT.y * xT.x;
      if (Math.abs(BT) < 1e-9) return;
      const FT = [yT.x, yT.x + rT.x, yT.x + xT.x, yT.x + rT.x + xT.x],
        RT = [yT.y, yT.y + rT.y, yT.y + xT.y, yT.y + rT.y + xT.y],
        ST = Math.max(0, Math.floor(Math.min(...FT))),
        AT = Math.min(NT - 1, Math.ceil(Math.max(...FT))),
        DT = Math.max(0, Math.floor(Math.min(...RT))),
        MT = Math.min(NT - 1, Math.ceil(Math.max(...RT)));
      for (let uT = DT; uT <= MT; uT++)
        for (let dT = ST; dT <= AT; dT++) {
          const FT = dT + .5 - yT.x,
            RT = uT + .5 - yT.y,
            ST = (FT * xT.y - RT * xT.x) / BT,
            AT = (rT.x * RT - rT.y * FT) / BT;
          if (ST < -YT || ST > 1 + YT || AT < -YT || AT > 1 + YT) continue;
          const DT = uT * NT + dT;
          wT[DT] = 1;
          const MT = oT + Math.min(Math.max(ST, 0), 1) * (hT - oT),
            fT = VT + Math.min(Math.max(AT, 0), 1) * (mT - VT),
            kT = Math.min(GT.width - 1, Math.floor(MT * GT.width)),
            XT = 4 * (Math.min(GT.height - 1, Math.floor(fT * GT.height)) * GT.width + kT),
            UT = GT.pixels[XT + 3] / 255;
          if (0 === UT) continue;
          const lT = 4 * DT,
            bT = TT[lT + 3] / 255 * (1 - UT),
            gT = UT + bT;
          for (let wT = 0; wT < 3; wT++) TT[lT + wT] = (GT.pixels[XT + wT] * WT * UT + TT[lT + wT] * bT) / gT;
          TT[lT + 3] = 255 * gT
        }
    }
    var oT = NT(42200),
      VT = NT(37159);
    const hT = new Map,
      mT = new Map,
      WT = new Map,
      BT = new Map;

    function FT() {
      hT.clear(), mT.clear(), WT.clear(), BT.clear()
    }

    function RT(TT, wT, NT) {
      return `${wT}|${NT}|${TT}`
    }

    function ST(TT, wT, NT) {
      let dT = TT.get(wT);
      return void 0 === dT && (dT = NT().catch((NT => {
        throw TT.delete(wT), NT
      })), TT.set(wT, dT)), dT
    }

    function AT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return mT.get(RT(TT, wT, NT))
    }

    function DT(TT, wT, NT, dT) {
      const yT = RT(TT, wT, NT);
      return ST(hT, yT, (async () => {
        const rT = await uT(dT(TT), wT, NT);
        return mT.set(yT, rT), rT
      }))
    }

    function MT(TT, wT, NT, dT) {
      return ST(WT, RT(TT, wT, NT), (async () => {
        const yT = dT(TT),
          rT = await (0, oT.c)(yT, wT, NT);
        if (null !== rT) return rT;
        const xT = await uT(yT, wT, NT);
        return (0, VT.r)("encodeMs", (() => xT.toDataURL()))
      }))
    }
    async function uT(TT, wT, NT) {
      let {
        top: YT,
        left: oT,
        right: hT,
        itemType: mT
      } = TT;
      const [WT, BT, FT] = await Promise.all([fT(YT), fT(oT), fT(hT)]);
      return (0, VT.m)(!1), (0, VT.r)("rasterMs", (() => {
        const TT = function(TT, wT, NT, yT) {
            const rT = (0, dT.i)(NT, yT),
              xT = rT * dT.b.across,
              YT = rT * dT.b.down,
              oT = rT * dT.b.up,
              VT = Math.max(...wT.boxes.map((TT => TT[4]))),
              hT = NT / 2,
              mT = YT + (NT - YT - YT - VT * oT) / 2,
              WT = (TT, wT, NT) => ({
                x: hT + (TT - NT) * xT,
                y: mT - YT + (TT + NT) * YT + (VT - wT) * oT
              }),
              BT = (TT, NT, dT, yT, rT, xT) => ({
                origin: TT,
                across: {
                  x: NT.x - TT.x,
                  y: NT.y - TT.y
                },
                down: {
                  x: dT.x - TT.x,
                  y: dT.y - TT.y
                },
                texture: yT,
                rect: wT.cropFaces ? rT : [0, 0, 1, 1],
                shade: xT
              }),
              FT = new Uint8ClampedArray(NT * NT * 4),
              RT = new Uint8Array(NT * NT),
              ST = dT.f;
            for (const [dT, AT, DT, MT, uT, fT] of wT.boxes) {
              const wT = BT(WT(MT, uT, fT), WT(MT, uT, DT), WT(MT, AT, fT), TT.right, [1 - fT, 1 - uT, 1 - DT, 1 - AT], ST.right),
                yT = BT(WT(dT, uT, fT), WT(MT, uT, fT), WT(dT, AT, fT), TT.left, [dT, 1 - uT, MT, 1 - AT], ST.left),
                rT = BT(WT(dT, uT, DT), WT(MT, uT, DT), WT(dT, uT, fT), TT.top, [dT, DT, MT, fT], ST.top);
              for (const TT of [wT, yT, rT]) GT(FT, RT, NT, TT)
            }
            return (0, dT.j)(FT, NT, yT, (TT => 1 === RT[TT])), FT
          }({
            top: WT,
            left: BT,
            right: FT
          }, function(TT) {
            return "SlabBlock" === TT ? rT : "StairsBlock" === TT ? xT : yT
          }(mT), wT, NT),
          YT = document.createElement("canvas");
        YT.width = wT, YT.height = wT;
        const oT = YT.getContext("2d", {
          willReadFrequently: !0
        });
        if (!oT) throw new Error("Failed to get 2D context");
        return oT.putImageData(new ImageData(TT, wT, wT), 0, 0), YT
      }))
    }

    function fT(TT) {
      return ST(BT, TT, (async () => {
        const wT = await (0, oT.k)(TT);
        return (0, VT.r)("textureMs", (() => {
          const TT = document.createElement("canvas");
          TT.width = wT.width, TT.height = wT.height;
          const NT = TT.getContext("2d", {
            willReadFrequently: !0
          });
          if (!NT) throw new Error("Failed to get 2D context");
          return NT.drawImage(wT, 0, 0), {
            width: wT.width,
            height: wT.height,
            pixels: NT.getImageData(0, 0, wT.width, wT.height).data
          }
        }))
      }))
    }
  },
  53786: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      f: () => GT,
      i: () => xT,
      j: () => mT,
      l: () => oT
    });
    const dT = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      yT = .6,
      rT = {
        width: 2 * dT.across,
        height: 2 * dT.down + dT.up
      };

    function xT(TT, wT) {
      const NT = wT > 0 ? wT + 1 : 0,
        xT = TT * yT - wT / dT.across;
      return Math.max(0, Math.min(xT, (TT - 2 * NT) / rT.height))
    }
    const YT = [15, 15, 15],
      GT = {
        top: 1,
        left: .85,
        right: .7
      };

    function oT(TT, wT, NT, dT) {
      const {
        vertices: yT,
        uvs: YT,
        indices: GT,
        shades: oT
      } = TT, VT = function(TT, wT) {
        const NT = xT(TT, wT),
          dT = rT.width * NT,
          yT = rT.height * NT;
        return {
          left: (TT - dT) / 2,
          top: (TT - yT) / 2,
          width: dT,
          height: yT
        }
      }(NT, dT), hT = new Float32Array(yT.length);
      for (let rT = 0; rT < yT.length; rT += 3) hT[rT] = VT.left + yT[rT] * VT.width, hT[rT + 1] = VT.top + yT[rT + 1] * VT.height, hT[rT + 2] = yT[rT + 2];
      const WT = new Float32Array(NT * NT).fill(-1 / 0),
        BT = new Uint8ClampedArray(NT * NT * 4),
        FT = 255 * TT.alphaCutoff;
      for (let rT = 0; rT < GT.length; rT += 3) {
        const [TT, dT, yT] = [GT[rT], GT[rT + 1], GT[rT + 2]], [xT, VT, mT] = [3 * TT, 3 * dT, 3 * yT], [RT, ST, AT, DT, MT, uT] = [hT[xT], hT[xT + 1], hT[VT], hT[VT + 1], hT[mT], hT[mT + 1]], fT = (AT - RT) * (uT - ST) - (MT - RT) * (DT - ST);
        if (Math.abs(fT) < 1e-9) continue;
        const kT = oT[rT / 3],
          [XT, UT, lT, bT, gT, eT] = [YT[2 * TT], YT[2 * TT + 1], YT[2 * dT], YT[2 * dT + 1], YT[2 * yT], YT[2 * yT + 1]],
          LT = Math.max(0, Math.floor(Math.min(RT, AT, MT))),
          ET = Math.min(NT - 1, Math.ceil(Math.max(RT, AT, MT))),
          iT = Math.max(0, Math.floor(Math.min(ST, DT, uT))),
          cT = Math.min(NT - 1, Math.ceil(Math.max(ST, DT, uT)));
        for (let rT = iT; rT <= cT; rT++)
          for (let TT = LT; TT <= ET; TT++) {
            const [dT, yT] = [TT + .5, rT + .5], YT = ((dT - RT) * (uT - ST) - (MT - RT) * (yT - ST)) / fT, GT = ((AT - RT) * (yT - ST) - (dT - RT) * (DT - ST)) / fT, oT = 1 - YT - GT;
            if (oT < 0 || YT < 0 || GT < 0) continue;
            const LT = oT * hT[xT + 2] + YT * hT[VT + 2] + GT * hT[mT + 2],
              ET = rT * NT + TT;
            if (LT <= WT[ET]) continue;
            const iT = Math.max(0, Math.min(wT.width - 1, Math.floor((oT * XT + YT * lT + GT * gT) * wT.width))),
              cT = 4 * (Math.max(0, Math.min(wT.height - 1, Math.floor((oT * UT + YT * bT + GT * eT) * wT.height))) * wT.width + iT);
            wT.pixels[cT + 3] < FT || (WT[ET] = LT, BT[4 * ET] = wT.pixels[cT] * kT, BT[4 * ET + 1] = wT.pixels[cT + 1] * kT, BT[4 * ET + 2] = wT.pixels[cT + 2] * kT, BT[4 * ET + 3] = 255)
          }
      }
      return mT(BT, NT, dT), BT
    }
    let VT = NaN,
      hT = new Int32Array(0);

    function mT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wT => 0 !== TT[4 * wT + 3];
      const yT = new Uint8Array(wT * wT);
      for (let YT = 0; YT < wT * wT; YT++) yT[YT] = dT(YT) ? 1 : 0;
      const rT = (TT, NT) => TT >= 0 && NT >= 0 && TT < wT && NT < wT && 0 === yT[NT * wT + TT],
        xT = new Float32Array(wT * wT).fill(1 / 0),
        GT = function(TT) {
          if (TT !== VT) {
            const wT = Math.ceil(TT + 1),
              NT = [];
            for (let dT = -wT; dT <= wT; dT++)
              for (let yT = -wT; yT <= wT; yT++) {
                const wT = yT * yT + dT * dT;
                wT > 0 && wT < (TT + 1) ** 2 && NT.push(yT, dT, wT)
              }
            VT = TT, hT = Int32Array.from(NT)
          }
          return hT
        }(NT);
      for (let YT = 0; YT < wT; YT++)
        for (let TT = 0; TT < wT; TT++) {
          if (1 === yT[YT * wT + TT] && (rT(TT - 1, YT) || rT(TT + 1, YT) || rT(TT, YT - 1) || rT(TT, YT + 1)))
            for (let NT = 0; NT < GT.length; NT += 3) {
              const dT = TT + GT[NT],
                yT = YT + GT[NT + 1];
              if (dT >= 0 && yT >= 0 && dT < wT && yT < wT) {
                const TT = yT * wT + dT;
                xT[TT] = Math.min(xT[TT], GT[NT + 2])
              }
            }
        }
      for (let oT = 0; oT < wT * wT; oT++) 1 !== yT[oT] && xT[oT] !== 1 / 0 && (TT.set(YT, 4 * oT), TT[4 * oT + 3] = Math.round(255 * Math.min(1, NT + 1 - Math.sqrt(xT[oT]))))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);