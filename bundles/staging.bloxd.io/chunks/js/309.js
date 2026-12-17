export const id = 309;
export const ids = [309];
export const modules = {
  39667: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      packDisplayName: () => WU,
      packModelMessage: () => aU,
      packModelSummary: () => fU,
      refusedPackModels: () => zU
    });
    var nU = eU(6300),
      FU = eU(6306);
    const OU = "DRACO",
      pU = 0,
      KU = 1,
      TU = 0,
      wU = 1,
      qU = 32768;

    function uU(UU) {
      const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let eU = 0;
      const nU = () => {
          if (eU >= UU.byteLength) throw new RangeError("past the stream");
          return UU[eU++]
        },
        FU = () => {
          if (eU + 4 > UU.byteLength) throw new RangeError("past the stream");
          const nU = jU.getUint32(eU, !0);
          return eU += 4, nU
        },
        uU = () => {
          let UU = 0;
          for (let jU = 0; jU < 35; jU += 7) {
            const eU = nU();
            if (UU += (127 & eU) * 2 ** jU, 0 === (128 & eU)) return UU
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let UU = 0; UU < OU.length; UU++)
          if (nU() !== OU.charCodeAt(UU)) return null;
        const jU = nU(),
          AU = nU(),
          lU = nU(),
          JU = nU(),
          WU = nU() | nU() << 8;
        if (2 !== jU) return null;
        0 !== (WU & qU) && function(UU, jU, eU) {
          const nU = () => {
              jU(eU())
            },
            FU = () => {
              let eU = 1,
                FU = !0;
              for (; eU > 0;) {
                eU--, FU || nU(), FU = !1;
                const OU = UU();
                for (let eU = 0; eU < OU; eU++) nU(), jU(UU());
                eU += UU()
              }
            },
            OU = UU();
          for (let pU = 0; pU < OU; pU++) UU(), FU();
          FU()
        }(uU, (jU => {
          if (eU + jU > UU.byteLength) throw new RangeError("past the stream");
          eU += jU
        }), nU);
        const aU = AU < 2 ? FU : uU;
        if (lU === pU) return {
          faces: 0,
          vertices: FU(),
          minor: AU
        };
        if (lU !== KU) return null;
        if (JU === TU) {
          return {
            faces: aU(),
            vertices: aU(),
            minor: AU
          }
        }
        if (JU !== wU) return null;
        nU(), AU < 2 && uU();
        const zU = uU();
        return {
          faces: uU(),
          vertices: zU,
          minor: AU
        }
      } catch {
        return null
      }
    }

    function AU(UU, jU, eU) {
      var nU, FU;
      if (null === (nU = null === (FU = UU.extensionsUsed) || void 0 === FU ? void 0 : FU.includes("KHR_draco_mesh_compression")) || void 0 === nU || !nU) return null;
      for (const WU of null !== (OU = UU.meshes) && void 0 !== OU ? OU : []) {
        var OU;
        for (const nU of WU.primitives) {
          var pU, KU, TU, wU, qU, AU;
          const FU = null === (pU = nU.extensions) || void 0 === pU ? void 0 : pU.KHR_draco_mesh_compression;
          if ("object" !== typeof FU || null === FU) continue;
          const OU = null === (KU = UU.bufferViews) || void 0 === KU ? void 0 : KU[FU.bufferView];
          if (null === jU || void 0 === OU) return lU;
          const WU = null !== (TU = OU.byteOffset) && void 0 !== TU ? TU : 0,
            aU = uU(jU.subarray(WU, WU + OU.byteLength));
          if (null === aU && !eU) continue;
          const zU = null !== (wU = UU.accessors) && void 0 !== wU ? wU : [],
            fU = null === (qU = zU[nU.attributes.POSITION]) || void 0 === qU ? void 0 : qU.count,
            tU = void 0 === nU.indices ? 0 : null === (AU = zU[nU.indices]) || void 0 === AU ? void 0 : AU.count;
          if (null === aU || void 0 === fU || void 0 === tU || 3 * aU.faces !== tU || aU.vertices > fU) return lU;
          if (eU && aU.minor < 2) return JU
        }
      }
      return null
    }
    const lU = "has a Draco stream whose counts don't match its accessors",
      JU = "has a Draco stream too old to decode: export it again";

    function WU(UU) {
      var jU;
      return null !== (jU = UU.name) && void 0 !== jU ? jU : UU.fromFolderName || UU.id
    }

    function aU(UU, jU, eU) {
      return `Texture pack "${UU}": model "${jU}" was not loaded because it ${eU}. The default model is used instead.`
    }

    function zU(UU, jU, eU) {
      let {
        strictDraco: OU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pU = {};
      for (const [KU, TU] of Object.entries(jU)) {
        let jU;
        if (TU.startsWith("data:")) try {
          const UU = new Uint8Array((0, FU.v)(TU));
          if (jU = (0, nU.b)(UU), null === jU) {
            const {
              json: eU,
              bin: nU
            } = (0, FU.B)(UU);
            jU = AU(eU, nU, OU)
          }
        } catch {
          jU = "is not a binary glTF 2.0 file"
        } else jU = "loads data from outside the file";
        jU && (pU[KU] = jU, eU && console.warn(aU(UU, KU, jU)))
      }
      return pU
    }

    function fU(UU, jU) {
      const eU = Object.keys(jU);
      if (0 === eU.length) return null;
      if (1 === eU.length) return aU(UU, eU[0], jU[eU[0]]);
      const nU = eU.map((UU => `"${UU}" ${jU[UU]}`)).join("; ");
      return `Texture pack "${UU}": ${eU.length} models were not loaded (${nU}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);