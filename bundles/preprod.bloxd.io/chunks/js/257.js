export const id = 257;
export const ids = [257];
export const modules = {
  36675: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      packDisplayName: () => zF,
      packModelMessage: () => BF,
      packModelSummary: () => SF,
      refusedPackModels: () => JF
    });
    var KF = IF(36680),
      sF = IF(36687);
    const AF = "DRACO",
      uF = 0,
      iF = 1,
      bF = 0,
      oF = 1,
      rF = 32768;

    function GF(FF) {
      const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let IF = 0;
      const KF = () => {
          if (IF >= FF.byteLength) throw new RangeError("past the stream");
          return FF[IF++]
        },
        sF = () => {
          if (IF + 4 > FF.byteLength) throw new RangeError("past the stream");
          const KF = cF.getUint32(IF, !0);
          return IF += 4, KF
        },
        GF = () => {
          let FF = 0;
          for (let cF = 0; cF < 35; cF += 7) {
            const IF = KF();
            if (FF += (127 & IF) * 2 ** cF, 0 === (128 & IF)) return FF
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let FF = 0; FF < AF.length; FF++)
          if (KF() !== AF.charCodeAt(FF)) return null;
        const cF = KF(),
          kF = KF(),
          QF = KF(),
          YF = KF(),
          zF = KF() | KF() << 8;
        if (2 !== cF) return null;
        0 !== (zF & rF) && function(FF, cF, IF) {
          const KF = () => {
              cF(IF())
            },
            sF = () => {
              let IF = 1,
                sF = !0;
              for (; IF > 0;) {
                IF--, sF || KF(), sF = !1;
                const AF = FF();
                for (let IF = 0; IF < AF; IF++) KF(), cF(FF());
                IF += FF()
              }
            },
            AF = FF();
          for (let uF = 0; uF < AF; uF++) FF(), sF();
          sF()
        }(GF, (cF => {
          if (IF + cF > FF.byteLength) throw new RangeError("past the stream");
          IF += cF
        }), KF);
        const BF = kF < 2 ? sF : GF;
        if (QF === uF) return {
          faces: 0,
          vertices: sF(),
          minor: kF
        };
        if (QF !== iF) return null;
        if (YF === bF) {
          return {
            faces: BF(),
            vertices: BF(),
            minor: kF
          }
        }
        if (YF !== oF) return null;
        KF(), kF < 2 && GF();
        const JF = GF();
        return {
          faces: GF(),
          vertices: JF,
          minor: kF
        }
      } catch {
        return null
      }
    }

    function kF(FF, cF, IF) {
      var KF, sF;
      if (null === (KF = null === (sF = FF.extensionsUsed) || void 0 === sF ? void 0 : sF.includes("KHR_draco_mesh_compression")) || void 0 === KF || !KF) return null;
      for (const zF of null !== (AF = FF.meshes) && void 0 !== AF ? AF : []) {
        var AF;
        for (const KF of zF.primitives) {
          var uF, iF, bF, oF, rF, kF;
          const sF = null === (uF = KF.extensions) || void 0 === uF ? void 0 : uF.KHR_draco_mesh_compression;
          if ("object" !== typeof sF || null === sF) continue;
          const AF = null === (iF = FF.bufferViews) || void 0 === iF ? void 0 : iF[sF.bufferView];
          if (null === cF || void 0 === AF) return QF;
          const zF = null !== (bF = AF.byteOffset) && void 0 !== bF ? bF : 0,
            BF = GF(cF.subarray(zF, zF + AF.byteLength));
          if (null === BF && !IF) continue;
          const JF = null !== (oF = FF.accessors) && void 0 !== oF ? oF : [],
            SF = null === (rF = JF[KF.attributes.POSITION]) || void 0 === rF ? void 0 : rF.count,
            VF = void 0 === KF.indices ? 0 : null === (kF = JF[KF.indices]) || void 0 === kF ? void 0 : kF.count;
          if (null === BF || void 0 === SF || void 0 === VF || 3 * BF.faces !== VF || BF.vertices > SF) return QF;
          if (IF && BF.minor < 2) return YF
        }
      }
      return null
    }
    const QF = "has a Draco stream whose counts don't match its accessors",
      YF = "has a Draco stream too old to decode: export it again";

    function zF(FF) {
      var cF;
      return null !== (cF = FF.name) && void 0 !== cF ? cF : FF.fromFolderName || FF.id
    }

    function BF(FF, cF, IF) {
      return `Texture pack "${FF}": model "${cF}" was not loaded because it ${IF}. The default model is used instead.`
    }

    function JF(FF, cF, IF) {
      let {
        strictDraco: AF = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const uF = {};
      for (const [iF, bF] of Object.entries(cF)) {
        let cF;
        if (bF.startsWith("data:")) try {
          const FF = new Uint8Array((0, sF.p)(bF));
          if (cF = (0, KF.e)(FF), null === cF) {
            const {
              json: IF,
              bin: KF
            } = (0, sF.v)(FF);
            cF = kF(IF, KF, AF)
          }
        } catch {
          cF = "is not a binary glTF 2.0 file"
        } else cF = "loads data from outside the file";
        cF && (uF[iF] = cF, IF && console.warn(BF(FF, iF, cF)))
      }
      return uF
    }

    function SF(FF, cF) {
      const IF = Object.keys(cF);
      if (0 === IF.length) return null;
      if (1 === IF.length) return BF(FF, IF[0], cF[IF[0]]);
      const KF = IF.map((FF => `"${FF}" ${cF[FF]}`)).join("; ");
      return `Texture pack "${FF}": ${IF.length} models were not loaded (${KF}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);