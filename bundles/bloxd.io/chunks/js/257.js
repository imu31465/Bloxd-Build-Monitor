export const id = 257;
export const ids = [257];
export const modules = {
  36964: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      packDisplayName: () => LU,
      packModelMessage: () => eU,
      packModelSummary: () => qU,
      refusedPackModels: () => bU
    });
    var tU = FU(36972),
      aU = FU(36975);
    const gU = "DRACO",
      pU = 0,
      nU = 1,
      NU = 0,
      dU = 1,
      AU = 32768;

    function oU(UU) {
      const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let FU = 0;
      const tU = () => {
          if (FU >= UU.byteLength) throw new RangeError("past the stream");
          return UU[FU++]
        },
        aU = () => {
          if (FU + 4 > UU.byteLength) throw new RangeError("past the stream");
          const tU = uU.getUint32(FU, !0);
          return FU += 4, tU
        },
        oU = () => {
          let UU = 0;
          for (let uU = 0; uU < 35; uU += 7) {
            const FU = tU();
            if (UU += (127 & FU) * 2 ** uU, 0 === (128 & FU)) return UU
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let UU = 0; UU < gU.length; UU++)
          if (tU() !== gU.charCodeAt(UU)) return null;
        const uU = tU(),
          WU = tU(),
          KU = tU(),
          xU = tU(),
          LU = tU() | tU() << 8;
        if (2 !== uU) return null;
        0 !== (LU & AU) && function(UU, uU, FU) {
          const tU = () => {
              uU(FU())
            },
            aU = () => {
              let FU = 1,
                aU = !0;
              for (; FU > 0;) {
                FU--, aU || tU(), aU = !1;
                const gU = UU();
                for (let FU = 0; FU < gU; FU++) tU(), uU(UU());
                FU += UU()
              }
            },
            gU = UU();
          for (let pU = 0; pU < gU; pU++) UU(), aU();
          aU()
        }(oU, (uU => {
          if (FU + uU > UU.byteLength) throw new RangeError("past the stream");
          FU += uU
        }), tU);
        const eU = WU < 2 ? aU : oU;
        if (KU === pU) return {
          faces: 0,
          vertices: aU(),
          minor: WU
        };
        if (KU !== nU) return null;
        if (xU === NU) {
          return {
            faces: eU(),
            vertices: eU(),
            minor: WU
          }
        }
        if (xU !== dU) return null;
        tU(), WU < 2 && oU();
        const bU = oU();
        return {
          faces: oU(),
          vertices: bU,
          minor: WU
        }
      } catch {
        return null
      }
    }

    function WU(UU, uU, FU) {
      var tU, aU;
      if (null === (tU = null === (aU = UU.extensionsUsed) || void 0 === aU ? void 0 : aU.includes("KHR_draco_mesh_compression")) || void 0 === tU || !tU) return null;
      for (const LU of null !== (gU = UU.meshes) && void 0 !== gU ? gU : []) {
        var gU;
        for (const tU of LU.primitives) {
          var pU, nU, NU, dU, AU, WU;
          const aU = null === (pU = tU.extensions) || void 0 === pU ? void 0 : pU.KHR_draco_mesh_compression;
          if ("object" !== typeof aU || null === aU) continue;
          const gU = null === (nU = UU.bufferViews) || void 0 === nU ? void 0 : nU[aU.bufferView];
          if (null === uU || void 0 === gU) return KU;
          const LU = null !== (NU = gU.byteOffset) && void 0 !== NU ? NU : 0,
            eU = oU(uU.subarray(LU, LU + gU.byteLength));
          if (null === eU && !FU) continue;
          const bU = null !== (dU = UU.accessors) && void 0 !== dU ? dU : [],
            qU = null === (AU = bU[tU.attributes.POSITION]) || void 0 === AU ? void 0 : AU.count,
            CU = void 0 === tU.indices ? 0 : null === (WU = bU[tU.indices]) || void 0 === WU ? void 0 : WU.count;
          if (null === eU || void 0 === qU || void 0 === CU || 3 * eU.faces !== CU || eU.vertices > qU) return KU;
          if (FU && eU.minor < 2) return xU
        }
      }
      return null
    }
    const KU = "has a Draco stream whose counts don't match its accessors",
      xU = "has a Draco stream too old to decode: export it again";

    function LU(UU) {
      var uU;
      return null !== (uU = UU.name) && void 0 !== uU ? uU : UU.fromFolderName || UU.id
    }

    function eU(UU, uU, FU) {
      return `Texture pack "${UU}": model "${uU}" was not loaded because it ${FU}. The default model is used instead.`
    }

    function bU(UU, uU, FU) {
      let {
        strictDraco: gU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pU = {};
      for (const [nU, NU] of Object.entries(uU)) {
        let uU;
        if (NU.startsWith("data:")) try {
          const UU = new Uint8Array((0, aU.l)(NU));
          if (uU = (0, tU.c)(UU), null === uU) {
            const {
              json: FU,
              bin: tU
            } = (0, aU.u)(UU);
            uU = WU(FU, tU, gU)
          }
        } catch {
          uU = "is not a binary glTF 2.0 file"
        } else uU = "loads data from outside the file";
        uU && (pU[nU] = uU, FU && console.warn(eU(UU, nU, uU)))
      }
      return pU
    }

    function qU(UU, uU) {
      const FU = Object.keys(uU);
      if (0 === FU.length) return null;
      if (1 === FU.length) return eU(UU, FU[0], uU[FU[0]]);
      const tU = FU.map((UU => `"${UU}" ${uU[UU]}`)).join("; ");
      return `Texture pack "${UU}": ${FU.length} models were not loaded (${tU}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);