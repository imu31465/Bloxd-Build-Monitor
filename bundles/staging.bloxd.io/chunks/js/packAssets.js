export const id = 56;
export const ids = [56, 248];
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
  },
  65698: (rr, Lr, tr) => {
    tr.d(Lr, {
      packAssets: () => Zr
    });
    var pr = tr(2531),
      sr = tr(2520),
      Kr = tr(36123),
      Cr = tr(4772),
      br = tr(4799);

    function kr(rr, Lr, tr, pr) {
      const sr = `${(0,Cr.d)(rr,Lr)}|sheets${tr}`;
      return pr === br.d ? sr : `${sr}|layers${pr}`
    }
    var Sr = tr(4808),
      Rr = tr(4740),
      Nr = tr(4730),
      yr = tr(4781);
    var qr = tr(55864);
    const Br = 256;
    let ar = null,
      er = null;

    function Zr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br.d;
      if ((null === (Lr = ar) || void 0 === Lr ? void 0 : Lr.pack) === rr.pack && ar.maxLayerWidth === tr) return ar.assets;
      const Zr = (0, qr.f)(rr.pack, (0, qr.l)(rr));
      if (null === Zr || !(0, sr.e)(Zr)) return Promise.resolve(null);
      const wr = async function(rr, Lr, tr) {
        var qr;
        const ar = null !== (qr = rr.textureOverrides) && void 0 !== qr ? qr : {},
          {
            id: Zr,
            version: wr
          } = rr.metaData,
          xr = Lr && Zr !== pr.n.CUSTOM,
          jr = {};
        xr && (er = jr);
        let gr, cr, lr = xr ? await async function(rr, Lr, tr, pr) {
          const sr = kr(rr, Lr, tr, br.d),
            Kr = kr(rr, Lr, tr, pr),
            Sr = await (0, Cr.i)((rr => rr === sr || rr === Kr));
          return null !== Sr && (pr === br.d || Sr.blockAtlasWidth <= pr) ? Sr : null
        }(Zr, wr, Br, tr): null;
        if (null === lr) {
          const {
            blockMetadata: rr,
            getDefaultTexture: Lr,
            textureNameToIndex: Kr
          } = await (0, sr.k)(), br = (0, Rr.e)(rr, ((rr, tr) => ({
            url: vr(ar, Lr, rr, "block" === tr ? Nr.g.BLOCK : Nr.g.ITEM)
          }))), Sr = await
          function(rr, Lr, tr, pr, sr, Kr) {
            return (0, yr.e)((Cr => Cr.WasmTextureWorker.generateRequired(rr, Lr, tr, pr, sr, Kr)))
          }(rr, Kr, br, Zr === pr.e, tr, Br), qr = Sr.assets;
          lr = {
            ...qr,
            averageColors: {}
          }, gr = Sr.averageColors(), xr && (cr = gr.then((async rr => {
            null !== rr && er === jr && await
            function(rr, Lr, tr, pr, sr) {
              return (0, Cr.p)(kr(rr, Lr, pr, sr), tr)
            }(Zr, wr, {
              ...qr,
              averageColors: rr
            }, Br, Sr.layerCap)
          })))
        }
        return function(rr, Lr) {
          var tr, pr;
          let sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((br = rr.averageColors, 0 === Object.keys(null !== br && void 0 !== br ? br : {}).length ? null : rr.averageColors)),
            Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var br;
          const kr = null !== (tr = Lr.textureOverrides) && void 0 !== tr ? tr : {},
            Rr = null !== (pr = Lr.modelOverrides) && void 0 !== pr ? pr : {},
            Nr = 0 === Object.keys(Rr).length ? {} : (0, Kr.refusedPackModels)((0, Kr.packDisplayName)(Lr.metaData), Rr, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: yr,
              rotatedBlockTextures: qr
            } = rr,
            Br = rr => {
              var Lr, tr;
              return null !== (Lr = null !== (tr = yr[rr]) && void 0 !== tr ? tr : qr[rr]) && void 0 !== Lr ? Lr : null
            };
          return {
            terrain: {
              atlasSheets: rr.blockAtlasArr,
              texture: Br
            },
            sheetPixels: [...rr.blockAtlasPixels],
            heldUntil: Cr,
            sheetLayout: rr.imagesPerAtlas,
            sheetWidth: rr.blockAtlasWidth,
            armourAtlasUrl: rr.armourAtlas,
            texture: rr => {
              var Lr, tr;
              return null !== (Lr = null !== (tr = Br(rr)) && void 0 !== tr ? tr : (0, Sr.d)(kr, rr)) && void 0 !== Lr ? Lr : null
            },
            model: rr => void 0 === Nr[rr] && Rr[rr] || null,
            averageColours: sr
          }
        }(lr, rr, gr, cr)
      }(Zr, null === rr.gameSource, tr), xr = {
        pack: rr.pack,
        maxLayerWidth: tr,
        assets: wr
      };
      return ar = xr, wr.catch((() => {
        ar === xr && (ar = null)
      })), wr
    }

    function vr(rr, Lr, pr, sr) {
      const Kr = (0, Sr.d)(rr, pr);
      if (Kr) return Kr;
      try {
        return Lr(pr, sr).url
      } catch {
        return tr(4867)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);