export const id = 305;
export const ids = [305];
export const modules = {
  39511: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      packDisplayName: () => DI,
      packModelMessage: () => LI,
      packModelSummary: () => HI,
      refusedPackModels: () => XI
    });
    var pI = iI(6230),
      rI = iI(6238);
    const mI = "DRACO",
      EI = 0,
      gI = 1,
      wI = 0,
      MI = 1,
      uI = 32768;

    function xI(II) {
      const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let iI = 0;
      const pI = () => {
          if (iI >= II.byteLength) throw new RangeError("past the stream");
          return II[iI++]
        },
        rI = () => {
          if (iI + 4 > II.byteLength) throw new RangeError("past the stream");
          const pI = JI.getUint32(iI, !0);
          return iI += 4, pI
        },
        xI = () => {
          let II = 0;
          for (let JI = 0; JI < 35; JI += 7) {
            const iI = pI();
            if (II += (127 & iI) * 2 ** JI, 0 === (128 & iI)) return II
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let II = 0; II < mI.length; II++)
          if (pI() !== mI.charCodeAt(II)) return null;
        const JI = pI(),
          kI = pI(),
          eI = pI(),
          PI = pI(),
          DI = pI() | pI() << 8;
        if (2 !== JI) return null;
        0 !== (DI & uI) && function(II, JI, iI) {
          const pI = () => {
              JI(iI())
            },
            rI = () => {
              let iI = 1,
                rI = !0;
              for (; iI > 0;) {
                iI--, rI || pI(), rI = !1;
                const mI = II();
                for (let iI = 0; iI < mI; iI++) pI(), JI(II());
                iI += II()
              }
            },
            mI = II();
          for (let EI = 0; EI < mI; EI++) II(), rI();
          rI()
        }(xI, (JI => {
          if (iI + JI > II.byteLength) throw new RangeError("past the stream");
          iI += JI
        }), pI);
        const LI = kI < 2 ? rI : xI;
        if (eI === EI) return {
          faces: 0,
          vertices: rI(),
          minor: kI
        };
        if (eI !== gI) return null;
        if (PI === wI) {
          return {
            faces: LI(),
            vertices: LI(),
            minor: kI
          }
        }
        if (PI !== MI) return null;
        pI(), kI < 2 && xI();
        const XI = xI();
        return {
          faces: xI(),
          vertices: XI,
          minor: kI
        }
      } catch {
        return null
      }
    }

    function kI(II, JI, iI) {
      var pI, rI;
      if (null === (pI = null === (rI = II.extensionsUsed) || void 0 === rI ? void 0 : rI.includes("KHR_draco_mesh_compression")) || void 0 === pI || !pI) return null;
      for (const DI of null !== (mI = II.meshes) && void 0 !== mI ? mI : []) {
        var mI;
        for (const pI of DI.primitives) {
          var EI, gI, wI, MI, uI, kI;
          const rI = null === (EI = pI.extensions) || void 0 === EI ? void 0 : EI.KHR_draco_mesh_compression;
          if ("object" !== typeof rI || null === rI) continue;
          const mI = null === (gI = II.bufferViews) || void 0 === gI ? void 0 : gI[rI.bufferView];
          if (null === JI || void 0 === mI) return eI;
          const DI = null !== (wI = mI.byteOffset) && void 0 !== wI ? wI : 0,
            LI = xI(JI.subarray(DI, DI + mI.byteLength));
          if (null === LI && !iI) continue;
          const XI = null !== (MI = II.accessors) && void 0 !== MI ? MI : [],
            HI = null === (uI = XI[pI.attributes.POSITION]) || void 0 === uI ? void 0 : uI.count,
            qI = void 0 === pI.indices ? 0 : null === (kI = XI[pI.indices]) || void 0 === kI ? void 0 : kI.count;
          if (null === LI || void 0 === HI || void 0 === qI || 3 * LI.faces !== qI || LI.vertices > HI) return eI;
          if (iI && LI.minor < 2) return PI
        }
      }
      return null
    }
    const eI = "has a Draco stream whose counts don't match its accessors",
      PI = "has a Draco stream too old to decode: export it again";

    function DI(II) {
      var JI;
      return null !== (JI = II.name) && void 0 !== JI ? JI : II.fromFolderName || II.id
    }

    function LI(II, JI, iI) {
      return `Texture pack "${II}": model "${JI}" was not loaded because it ${iI}. The default model is used instead.`
    }

    function XI(II, JI, iI) {
      let {
        strictDraco: mI = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const EI = {};
      for (const [gI, wI] of Object.entries(JI)) {
        let JI;
        if (wI.startsWith("data:")) try {
          const II = new Uint8Array((0, rI.z)(wI));
          if (JI = (0, pI.b)(II), null === JI) {
            const {
              json: iI,
              bin: pI
            } = (0, rI.H)(II);
            JI = kI(iI, pI, mI)
          }
        } catch {
          JI = "is not a binary glTF 2.0 file"
        } else JI = "loads data from outside the file";
        JI && (EI[gI] = JI, iI && console.warn(LI(II, gI, JI)))
      }
      return EI
    }

    function HI(II, JI) {
      const iI = Object.keys(JI);
      if (0 === iI.length) return null;
      if (1 === iI.length) return LI(II, iI[0], JI[iI[0]]);
      const pI = iI.map((II => `"${II}" ${JI[II]}`)).join("; ");
      return `Texture pack "${II}": ${iI.length} models were not loaded (${pI}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);