export const id = 233;
export const ids = [233];
export const modules = {
  35553: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      packDisplayName: () => tJ,
      packModelMessage: () => gJ,
      packModelSummary: () => qJ,
      refusedPackModels: () => pJ
    });
    var eJ = cJ(35555),
      sJ = cJ(35561);
    const nJ = "DRACO",
      WJ = 0,
      PJ = 1,
      xJ = 0,
      FJ = 1,
      iJ = 32768;

    function hJ(JJ) {
      const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
      let cJ = 0;
      const eJ = () => {
          if (cJ >= JJ.byteLength) throw new RangeError("past the stream");
          return JJ[cJ++]
        },
        sJ = () => {
          if (cJ + 4 > JJ.byteLength) throw new RangeError("past the stream");
          const eJ = ZJ.getUint32(cJ, !0);
          return cJ += 4, eJ
        },
        hJ = () => {
          let JJ = 0;
          for (let ZJ = 0; ZJ < 35; ZJ += 7) {
            const cJ = eJ();
            if (JJ += (127 & cJ) * 2 ** ZJ, 0 === (128 & cJ)) return JJ
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let JJ = 0; JJ < nJ.length; JJ++)
          if (eJ() !== nJ.charCodeAt(JJ)) return null;
        const ZJ = eJ(),
          SJ = eJ(),
          RJ = eJ(),
          CJ = eJ(),
          tJ = eJ() | eJ() << 8;
        if (2 !== ZJ) return null;
        0 !== (tJ & iJ) && function(JJ, ZJ, cJ) {
          const eJ = () => {
              ZJ(cJ())
            },
            sJ = () => {
              let cJ = 1,
                sJ = !0;
              for (; cJ > 0;) {
                cJ--, sJ || eJ(), sJ = !1;
                const nJ = JJ();
                for (let cJ = 0; cJ < nJ; cJ++) eJ(), ZJ(JJ());
                cJ += JJ()
              }
            },
            nJ = JJ();
          for (let WJ = 0; WJ < nJ; WJ++) JJ(), sJ();
          sJ()
        }(hJ, (ZJ => {
          if (cJ + ZJ > JJ.byteLength) throw new RangeError("past the stream");
          cJ += ZJ
        }), eJ);
        const gJ = SJ < 2 ? sJ : hJ;
        if (RJ === WJ) return {
          faces: 0,
          vertices: sJ(),
          minor: SJ
        };
        if (RJ !== PJ) return null;
        if (CJ === xJ) {
          return {
            faces: gJ(),
            vertices: gJ(),
            minor: SJ
          }
        }
        if (CJ !== FJ) return null;
        eJ(), SJ < 2 && hJ();
        const pJ = hJ();
        return {
          faces: hJ(),
          vertices: pJ,
          minor: SJ
        }
      } catch {
        return null
      }
    }

    function SJ(JJ, ZJ, cJ) {
      var eJ, sJ;
      if (null === (eJ = null === (sJ = JJ.extensionsUsed) || void 0 === sJ ? void 0 : sJ.includes("KHR_draco_mesh_compression")) || void 0 === eJ || !eJ) return null;
      for (const tJ of null !== (nJ = JJ.meshes) && void 0 !== nJ ? nJ : []) {
        var nJ;
        for (const eJ of tJ.primitives) {
          var WJ, PJ, xJ, FJ, iJ, SJ;
          const sJ = null === (WJ = eJ.extensions) || void 0 === WJ ? void 0 : WJ.KHR_draco_mesh_compression;
          if ("object" !== typeof sJ || null === sJ) continue;
          const nJ = null === (PJ = JJ.bufferViews) || void 0 === PJ ? void 0 : PJ[sJ.bufferView];
          if (null === ZJ || void 0 === nJ) return RJ;
          const tJ = null !== (xJ = nJ.byteOffset) && void 0 !== xJ ? xJ : 0,
            gJ = hJ(ZJ.subarray(tJ, tJ + nJ.byteLength));
          if (null === gJ && !cJ) continue;
          const pJ = null !== (FJ = JJ.accessors) && void 0 !== FJ ? FJ : [],
            qJ = null === (iJ = pJ[eJ.attributes.POSITION]) || void 0 === iJ ? void 0 : iJ.count,
            jJ = void 0 === eJ.indices ? 0 : null === (SJ = pJ[eJ.indices]) || void 0 === SJ ? void 0 : SJ.count;
          if (null === gJ || void 0 === qJ || void 0 === jJ || 3 * gJ.faces !== jJ || gJ.vertices > qJ) return RJ;
          if (cJ && gJ.minor < 2) return CJ
        }
      }
      return null
    }
    const RJ = "has a Draco stream whose counts don't match its accessors",
      CJ = "has a Draco stream too old to decode: export it again";

    function tJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.name) && void 0 !== ZJ ? ZJ : JJ.fromFolderName || JJ.id
    }

    function gJ(JJ, ZJ, cJ) {
      return `Texture pack "${JJ}": model "${ZJ}" was not loaded because it ${cJ}. The default model is used instead.`
    }

    function pJ(JJ, ZJ, cJ) {
      let {
        strictDraco: nJ = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const WJ = {};
      for (const [PJ, xJ] of Object.entries(ZJ)) {
        let ZJ;
        if (xJ.startsWith("data:")) try {
          const JJ = new Uint8Array((0, sJ.y)(xJ));
          if (ZJ = (0, eJ.c)(JJ), null === ZJ) {
            const {
              json: cJ,
              bin: eJ
            } = (0, sJ.G)(JJ);
            ZJ = SJ(cJ, eJ, nJ)
          }
        } catch {
          ZJ = "is not a binary glTF 2.0 file"
        } else ZJ = "loads data from outside the file";
        ZJ && (WJ[PJ] = ZJ, cJ && console.warn(gJ(JJ, PJ, ZJ)))
      }
      return WJ
    }

    function qJ(JJ, ZJ) {
      const cJ = Object.keys(ZJ);
      if (0 === cJ.length) return null;
      if (1 === cJ.length) return gJ(JJ, cJ[0], ZJ[cJ[0]]);
      const eJ = cJ.map((JJ => `"${JJ}" ${ZJ[JJ]}`)).join("; ");
      return `Texture pack "${JJ}": ${cJ.length} models were not loaded (${eJ}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);