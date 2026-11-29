export const id = 233;
export const ids = [233];
export const modules = {
  35595: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      packDisplayName: () => NX,
      packModelMessage: () => eX,
      packModelSummary: () => QX,
      refusedPackModels: () => bX
    });
    var fX = CX(35603),
      aX = CX(35610);
    const nX = "DRACO",
      AX = 0,
      oX = 1,
      iX = 0,
      LX = 1,
      cX = 32768;

    function dX(XX) {
      const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
      let CX = 0;
      const fX = () => {
          if (CX >= XX.byteLength) throw new RangeError("past the stream");
          return XX[CX++]
        },
        aX = () => {
          if (CX + 4 > XX.byteLength) throw new RangeError("past the stream");
          const fX = RX.getUint32(CX, !0);
          return CX += 4, fX
        },
        dX = () => {
          let XX = 0;
          for (let RX = 0; RX < 35; RX += 7) {
            const CX = fX();
            if (XX += (127 & CX) * 2 ** RX, 0 === (128 & CX)) return XX
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let XX = 0; XX < nX.length; XX++)
          if (fX() !== nX.charCodeAt(XX)) return null;
        const RX = fX(),
          hX = fX(),
          PX = fX(),
          GX = fX(),
          NX = fX() | fX() << 8;
        if (2 !== RX) return null;
        0 !== (NX & cX) && function(XX, RX, CX) {
          const fX = () => {
              RX(CX())
            },
            aX = () => {
              let CX = 1,
                aX = !0;
              for (; CX > 0;) {
                CX--, aX || fX(), aX = !1;
                const nX = XX();
                for (let CX = 0; CX < nX; CX++) fX(), RX(XX());
                CX += XX()
              }
            },
            nX = XX();
          for (let AX = 0; AX < nX; AX++) XX(), aX();
          aX()
        }(dX, (RX => {
          if (CX + RX > XX.byteLength) throw new RangeError("past the stream");
          CX += RX
        }), fX);
        const eX = hX < 2 ? aX : dX;
        if (PX === AX) return {
          faces: 0,
          vertices: aX(),
          minor: hX
        };
        if (PX !== oX) return null;
        if (GX === iX) {
          return {
            faces: eX(),
            vertices: eX(),
            minor: hX
          }
        }
        if (GX !== LX) return null;
        fX(), hX < 2 && dX();
        const bX = dX();
        return {
          faces: dX(),
          vertices: bX,
          minor: hX
        }
      } catch {
        return null
      }
    }

    function hX(XX, RX, CX) {
      var fX, aX;
      if (null === (fX = null === (aX = XX.extensionsUsed) || void 0 === aX ? void 0 : aX.includes("KHR_draco_mesh_compression")) || void 0 === fX || !fX) return null;
      for (const NX of null !== (nX = XX.meshes) && void 0 !== nX ? nX : []) {
        var nX;
        for (const fX of NX.primitives) {
          var AX, oX, iX, LX, cX, hX;
          const aX = null === (AX = fX.extensions) || void 0 === AX ? void 0 : AX.KHR_draco_mesh_compression;
          if ("object" !== typeof aX || null === aX) continue;
          const nX = null === (oX = XX.bufferViews) || void 0 === oX ? void 0 : oX[aX.bufferView];
          if (null === RX || void 0 === nX) return PX;
          const NX = null !== (iX = nX.byteOffset) && void 0 !== iX ? iX : 0,
            eX = dX(RX.subarray(NX, NX + nX.byteLength));
          if (null === eX && !CX) continue;
          const bX = null !== (LX = XX.accessors) && void 0 !== LX ? LX : [],
            QX = null === (cX = bX[fX.attributes.POSITION]) || void 0 === cX ? void 0 : cX.count,
            TX = void 0 === fX.indices ? 0 : null === (hX = bX[fX.indices]) || void 0 === hX ? void 0 : hX.count;
          if (null === eX || void 0 === QX || void 0 === TX || 3 * eX.faces !== TX || eX.vertices > QX) return PX;
          if (CX && eX.minor < 2) return GX
        }
      }
      return null
    }
    const PX = "has a Draco stream whose counts don't match its accessors",
      GX = "has a Draco stream too old to decode: export it again";

    function NX(XX) {
      var RX;
      return null !== (RX = XX.name) && void 0 !== RX ? RX : XX.fromFolderName || XX.id
    }

    function eX(XX, RX, CX) {
      return `Texture pack "${XX}": model "${RX}" was not loaded because it ${CX}. The default model is used instead.`
    }

    function bX(XX, RX, CX) {
      let {
        strictDraco: nX = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AX = {};
      for (const [oX, iX] of Object.entries(RX)) {
        let RX;
        if (iX.startsWith("data:")) try {
          const XX = new Uint8Array((0, aX.x)(iX));
          if (RX = (0, fX.b)(XX), null === RX) {
            const {
              json: CX,
              bin: fX
            } = (0, aX.I)(XX);
            RX = hX(CX, fX, nX)
          }
        } catch {
          RX = "is not a binary glTF 2.0 file"
        } else RX = "loads data from outside the file";
        RX && (AX[oX] = RX, CX && console.warn(eX(XX, oX, RX)))
      }
      return AX
    }

    function QX(XX, RX) {
      const CX = Object.keys(RX);
      if (0 === CX.length) return null;
      if (1 === CX.length) return eX(XX, CX[0], RX[CX[0]]);
      const fX = CX.map((XX => `"${XX}" ${RX[XX]}`)).join("; ");
      return `Texture pack "${XX}": ${CX.length} models were not loaded (${fX}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);