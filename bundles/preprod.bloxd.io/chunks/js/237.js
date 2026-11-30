export const id = 237;
export const ids = [237];
export const modules = {
  35992: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      packDisplayName: () => rC,
      packModelMessage: () => yC,
      packModelSummary: () => XC,
      refusedPackModels: () => iC
    });
    var oC = lC(35997),
      aC = lC(36004);
    const PC = "DRACO",
      AC = 0,
      KC = 1,
      LC = 0,
      vC = 1,
      bC = 32768;

    function cC(CC) {
      const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      let lC = 0;
      const oC = () => {
          if (lC >= CC.byteLength) throw new RangeError("past the stream");
          return CC[lC++]
        },
        aC = () => {
          if (lC + 4 > CC.byteLength) throw new RangeError("past the stream");
          const oC = DC.getUint32(lC, !0);
          return lC += 4, oC
        },
        cC = () => {
          let CC = 0;
          for (let DC = 0; DC < 35; DC += 7) {
            const lC = oC();
            if (CC += (127 & lC) * 2 ** DC, 0 === (128 & lC)) return CC
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let CC = 0; CC < PC.length; CC++)
          if (oC() !== PC.charCodeAt(CC)) return null;
        const DC = oC(),
          hC = oC(),
          kC = oC(),
          QC = oC(),
          rC = oC() | oC() << 8;
        if (2 !== DC) return null;
        0 !== (rC & bC) && function(CC, DC, lC) {
          const oC = () => {
              DC(lC())
            },
            aC = () => {
              let lC = 1,
                aC = !0;
              for (; lC > 0;) {
                lC--, aC || oC(), aC = !1;
                const PC = CC();
                for (let lC = 0; lC < PC; lC++) oC(), DC(CC());
                lC += CC()
              }
            },
            PC = CC();
          for (let AC = 0; AC < PC; AC++) CC(), aC();
          aC()
        }(cC, (DC => {
          if (lC + DC > CC.byteLength) throw new RangeError("past the stream");
          lC += DC
        }), oC);
        const yC = hC < 2 ? aC : cC;
        if (kC === AC) return {
          faces: 0,
          vertices: aC(),
          minor: hC
        };
        if (kC !== KC) return null;
        if (QC === LC) {
          return {
            faces: yC(),
            vertices: yC(),
            minor: hC
          }
        }
        if (QC !== vC) return null;
        oC(), hC < 2 && cC();
        const iC = cC();
        return {
          faces: cC(),
          vertices: iC,
          minor: hC
        }
      } catch {
        return null
      }
    }

    function hC(CC, DC, lC) {
      var oC, aC;
      if (null === (oC = null === (aC = CC.extensionsUsed) || void 0 === aC ? void 0 : aC.includes("KHR_draco_mesh_compression")) || void 0 === oC || !oC) return null;
      for (const rC of null !== (PC = CC.meshes) && void 0 !== PC ? PC : []) {
        var PC;
        for (const oC of rC.primitives) {
          var AC, KC, LC, vC, bC, hC;
          const aC = null === (AC = oC.extensions) || void 0 === AC ? void 0 : AC.KHR_draco_mesh_compression;
          if ("object" !== typeof aC || null === aC) continue;
          const PC = null === (KC = CC.bufferViews) || void 0 === KC ? void 0 : KC[aC.bufferView];
          if (null === DC || void 0 === PC) return kC;
          const rC = null !== (LC = PC.byteOffset) && void 0 !== LC ? LC : 0,
            yC = cC(DC.subarray(rC, rC + PC.byteLength));
          if (null === yC && !lC) continue;
          const iC = null !== (vC = CC.accessors) && void 0 !== vC ? vC : [],
            XC = null === (bC = iC[oC.attributes.POSITION]) || void 0 === bC ? void 0 : bC.count,
            RC = void 0 === oC.indices ? 0 : null === (hC = iC[oC.indices]) || void 0 === hC ? void 0 : hC.count;
          if (null === yC || void 0 === XC || void 0 === RC || 3 * yC.faces !== RC || yC.vertices > XC) return kC;
          if (lC && yC.minor < 2) return QC
        }
      }
      return null
    }
    const kC = "has a Draco stream whose counts don't match its accessors",
      QC = "has a Draco stream too old to decode: export it again";

    function rC(CC) {
      var DC;
      return null !== (DC = CC.name) && void 0 !== DC ? DC : CC.fromFolderName || CC.id
    }

    function yC(CC, DC, lC) {
      return `Texture pack "${CC}": model "${DC}" was not loaded because it ${lC}. The default model is used instead.`
    }

    function iC(CC, DC, lC) {
      let {
        strictDraco: PC = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AC = {};
      for (const [KC, LC] of Object.entries(DC)) {
        let DC;
        if (LC.startsWith("data:")) try {
          const CC = new Uint8Array((0, aC.q)(LC));
          if (DC = (0, oC.d)(CC), null === DC) {
            const {
              json: lC,
              bin: oC
            } = (0, aC.w)(CC);
            DC = hC(lC, oC, PC)
          }
        } catch {
          DC = "is not a binary glTF 2.0 file"
        } else DC = "loads data from outside the file";
        DC && (AC[KC] = DC, lC && console.warn(yC(CC, KC, DC)))
      }
      return AC
    }

    function XC(CC, DC) {
      const lC = Object.keys(DC);
      if (0 === lC.length) return null;
      if (1 === lC.length) return yC(CC, lC[0], DC[lC[0]]);
      const oC = lC.map((CC => `"${CC}" ${DC[CC]}`)).join("; ");
      return `Texture pack "${CC}": ${lC.length} models were not loaded (${oC}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);