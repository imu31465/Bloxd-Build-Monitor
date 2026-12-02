export const id = 247;
export const ids = [247];
export const modules = {
  36653: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      packDisplayName: () => TV,
      packModelMessage: () => wV,
      packModelSummary: () => eV,
      refusedPackModels: () => nV
    });
    var tV = PV(36655),
      pV = PV(36659);
    const fV = "DRACO",
      IV = 0,
      SV = 1,
      gV = 0,
      jV = 1,
      ZV = 32768;

    function cV(VV) {
      const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      let PV = 0;
      const tV = () => {
          if (PV >= VV.byteLength) throw new RangeError("past the stream");
          return VV[PV++]
        },
        pV = () => {
          if (PV + 4 > VV.byteLength) throw new RangeError("past the stream");
          const tV = XV.getUint32(PV, !0);
          return PV += 4, tV
        },
        cV = () => {
          let VV = 0;
          for (let XV = 0; XV < 35; XV += 7) {
            const PV = tV();
            if (VV += (127 & PV) * 2 ** XV, 0 === (128 & PV)) return VV
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let VV = 0; VV < fV.length; VV++)
          if (tV() !== fV.charCodeAt(VV)) return null;
        const XV = tV(),
          bV = tV(),
          kV = tV(),
          LV = tV(),
          TV = tV() | tV() << 8;
        if (2 !== XV) return null;
        0 !== (TV & ZV) && function(VV, XV, PV) {
          const tV = () => {
              XV(PV())
            },
            pV = () => {
              let PV = 1,
                pV = !0;
              for (; PV > 0;) {
                PV--, pV || tV(), pV = !1;
                const fV = VV();
                for (let PV = 0; PV < fV; PV++) tV(), XV(VV());
                PV += VV()
              }
            },
            fV = VV();
          for (let IV = 0; IV < fV; IV++) VV(), pV();
          pV()
        }(cV, (XV => {
          if (PV + XV > VV.byteLength) throw new RangeError("past the stream");
          PV += XV
        }), tV);
        const wV = bV < 2 ? pV : cV;
        if (kV === IV) return {
          faces: 0,
          vertices: pV(),
          minor: bV
        };
        if (kV !== SV) return null;
        if (LV === gV) {
          return {
            faces: wV(),
            vertices: wV(),
            minor: bV
          }
        }
        if (LV !== jV) return null;
        tV(), bV < 2 && cV();
        const nV = cV();
        return {
          faces: cV(),
          vertices: nV,
          minor: bV
        }
      } catch {
        return null
      }
    }

    function bV(VV, XV, PV) {
      var tV, pV;
      if (null === (tV = null === (pV = VV.extensionsUsed) || void 0 === pV ? void 0 : pV.includes("KHR_draco_mesh_compression")) || void 0 === tV || !tV) return null;
      for (const TV of null !== (fV = VV.meshes) && void 0 !== fV ? fV : []) {
        var fV;
        for (const tV of TV.primitives) {
          var IV, SV, gV, jV, ZV, bV;
          const pV = null === (IV = tV.extensions) || void 0 === IV ? void 0 : IV.KHR_draco_mesh_compression;
          if ("object" !== typeof pV || null === pV) continue;
          const fV = null === (SV = VV.bufferViews) || void 0 === SV ? void 0 : SV[pV.bufferView];
          if (null === XV || void 0 === fV) return kV;
          const TV = null !== (gV = fV.byteOffset) && void 0 !== gV ? gV : 0,
            wV = cV(XV.subarray(TV, TV + fV.byteLength));
          if (null === wV && !PV) continue;
          const nV = null !== (jV = VV.accessors) && void 0 !== jV ? jV : [],
            eV = null === (ZV = nV[tV.attributes.POSITION]) || void 0 === ZV ? void 0 : ZV.count,
            sV = void 0 === tV.indices ? 0 : null === (bV = nV[tV.indices]) || void 0 === bV ? void 0 : bV.count;
          if (null === wV || void 0 === eV || void 0 === sV || 3 * wV.faces !== sV || wV.vertices > eV) return kV;
          if (PV && wV.minor < 2) return LV
        }
      }
      return null
    }
    const kV = "has a Draco stream whose counts don't match its accessors",
      LV = "has a Draco stream too old to decode: export it again";

    function TV(VV) {
      var XV;
      return null !== (XV = VV.name) && void 0 !== XV ? XV : VV.fromFolderName || VV.id
    }

    function wV(VV, XV, PV) {
      return `Texture pack "${VV}": model "${XV}" was not loaded because it ${PV}. The default model is used instead.`
    }

    function nV(VV, XV, PV) {
      let {
        strictDraco: fV = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const IV = {};
      for (const [SV, gV] of Object.entries(XV)) {
        let XV;
        if (gV.startsWith("data:")) try {
          const VV = new Uint8Array((0, pV.r)(gV));
          if (XV = (0, tV.d)(VV), null === XV) {
            const {
              json: PV,
              bin: tV
            } = (0, pV.B)(VV);
            XV = bV(PV, tV, fV)
          }
        } catch {
          XV = "is not a binary glTF 2.0 file"
        } else XV = "loads data from outside the file";
        XV && (IV[SV] = XV, PV && console.warn(wV(VV, SV, XV)))
      }
      return IV
    }

    function eV(VV, XV) {
      const PV = Object.keys(XV);
      if (0 === PV.length) return null;
      if (1 === PV.length) return wV(VV, PV[0], XV[PV[0]]);
      const tV = PV.map((VV => `"${VV}" ${XV[VV]}`)).join("; ");
      return `Texture pack "${VV}": ${PV.length} models were not loaded (${tV}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);