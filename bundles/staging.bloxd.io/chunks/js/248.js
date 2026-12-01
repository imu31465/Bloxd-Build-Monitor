export const id = 248;
export const ids = [248];
export const modules = {
  36123: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      packDisplayName: () => ar,
      packModelMessage: () => er,
      packModelSummary: () => vr,
      refusedPackModels: () => Zr
    });
    var pr = tr(36132),
      sr = tr(36139);
    const Kr = "DRACO",
      Cr = 0,
      br = 1,
      kr = 0,
      Sr = 1,
      Rr = 32768;

    function Nr(rr) {
      const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      let tr = 0;
      const pr = () => {
          if (tr >= rr.byteLength) throw new RangeError("past the stream");
          return rr[tr++]
        },
        sr = () => {
          if (tr + 4 > rr.byteLength) throw new RangeError("past the stream");
          const pr = Lr.getUint32(tr, !0);
          return tr += 4, pr
        },
        Nr = () => {
          let rr = 0;
          for (let Lr = 0; Lr < 35; Lr += 7) {
            const tr = pr();
            if (rr += (127 & tr) * 2 ** Lr, 0 === (128 & tr)) return rr
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let rr = 0; rr < Kr.length; rr++)
          if (pr() !== Kr.charCodeAt(rr)) return null;
        const Lr = pr(),
          yr = pr(),
          qr = pr(),
          Br = pr(),
          ar = pr() | pr() << 8;
        if (2 !== Lr) return null;
        0 !== (ar & Rr) && function(rr, Lr, tr) {
          const pr = () => {
              Lr(tr())
            },
            sr = () => {
              let tr = 1,
                sr = !0;
              for (; tr > 0;) {
                tr--, sr || pr(), sr = !1;
                const Kr = rr();
                for (let tr = 0; tr < Kr; tr++) pr(), Lr(rr());
                tr += rr()
              }
            },
            Kr = rr();
          for (let Cr = 0; Cr < Kr; Cr++) rr(), sr();
          sr()
        }(Nr, (Lr => {
          if (tr + Lr > rr.byteLength) throw new RangeError("past the stream");
          tr += Lr
        }), pr);
        const er = yr < 2 ? sr : Nr;
        if (qr === Cr) return {
          faces: 0,
          vertices: sr(),
          minor: yr
        };
        if (qr !== br) return null;
        if (Br === kr) {
          return {
            faces: er(),
            vertices: er(),
            minor: yr
          }
        }
        if (Br !== Sr) return null;
        pr(), yr < 2 && Nr();
        const Zr = Nr();
        return {
          faces: Nr(),
          vertices: Zr,
          minor: yr
        }
      } catch {
        return null
      }
    }

    function yr(rr, Lr, tr) {
      var pr, sr;
      if (null === (pr = null === (sr = rr.extensionsUsed) || void 0 === sr ? void 0 : sr.includes("KHR_draco_mesh_compression")) || void 0 === pr || !pr) return null;
      for (const ar of null !== (Kr = rr.meshes) && void 0 !== Kr ? Kr : []) {
        var Kr;
        for (const pr of ar.primitives) {
          var Cr, br, kr, Sr, Rr, yr;
          const sr = null === (Cr = pr.extensions) || void 0 === Cr ? void 0 : Cr.KHR_draco_mesh_compression;
          if ("object" !== typeof sr || null === sr) continue;
          const Kr = null === (br = rr.bufferViews) || void 0 === br ? void 0 : br[sr.bufferView];
          if (null === Lr || void 0 === Kr) return qr;
          const ar = null !== (kr = Kr.byteOffset) && void 0 !== kr ? kr : 0,
            er = Nr(Lr.subarray(ar, ar + Kr.byteLength));
          if (null === er && !tr) continue;
          const Zr = null !== (Sr = rr.accessors) && void 0 !== Sr ? Sr : [],
            vr = null === (Rr = Zr[pr.attributes.POSITION]) || void 0 === Rr ? void 0 : Rr.count,
            wr = void 0 === pr.indices ? 0 : null === (yr = Zr[pr.indices]) || void 0 === yr ? void 0 : yr.count;
          if (null === er || void 0 === vr || void 0 === wr || 3 * er.faces !== wr || er.vertices > vr) return qr;
          if (tr && er.minor < 2) return Br
        }
      }
      return null
    }
    const qr = "has a Draco stream whose counts don't match its accessors",
      Br = "has a Draco stream too old to decode: export it again";

    function ar(rr) {
      var Lr;
      return null !== (Lr = rr.name) && void 0 !== Lr ? Lr : rr.fromFolderName || rr.id
    }

    function er(rr, Lr, tr) {
      return `Texture pack "${rr}": model "${Lr}" was not loaded because it ${tr}. The default model is used instead.`
    }

    function Zr(rr, Lr, tr) {
      let {
        strictDraco: Kr = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Cr = {};
      for (const [br, kr] of Object.entries(Lr)) {
        let Lr;
        if (kr.startsWith("data:")) try {
          const rr = new Uint8Array((0, sr.p)(kr));
          if (Lr = (0, pr.b)(rr), null === Lr) {
            const {
              json: tr,
              bin: pr
            } = (0, sr.s)(rr);
            Lr = yr(tr, pr, Kr)
          }
        } catch {
          Lr = "is not a binary glTF 2.0 file"
        } else Lr = "loads data from outside the file";
        Lr && (Cr[br] = Lr, tr && console.warn(er(rr, br, Lr)))
      }
      return Cr
    }

    function vr(rr, Lr) {
      const tr = Object.keys(Lr);
      if (0 === tr.length) return null;
      if (1 === tr.length) return er(rr, tr[0], Lr[tr[0]]);
      const pr = tr.map((rr => `"${rr}" ${Lr[rr]}`)).join("; ");
      return `Texture pack "${rr}": ${tr.length} models were not loaded (${pr}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);