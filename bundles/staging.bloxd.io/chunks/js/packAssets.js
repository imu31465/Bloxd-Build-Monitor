export const id = 59;
export const ids = [59, 266];
export const modules = {
  37626: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Nr,
      d: () => Br,
      h: () => zr,
      l: () => Zr,
      m: () => dr,
      n: () => Vr,
      q: () => Ur,
      t: () => Sr,
      w: () => Er,
      A: () => Rr,
      C: () => nr
    });
    const mr = 1179937895,
      xr = 1313821514;
    class Vr extends Error {
      constructor(rr) {
        super(`GLB refused: it ${rr}`), this.reason = rr, this.name = "GlbRefused"
      }
    }
    class Zr extends Error {
      constructor(rr) {
        super(rr), this.name = "GlbError"
      }
    }
    class dr extends Zr {
      constructor(rr, Wr, or) {
        super(`fetching ${rr} failed: ${0===Wr?or:`${Wr} ${or}`}`), this.status = Wr
      }
    }

    function Rr(rr) {
      return Reflect.get(rr, "scene")
    }
    const gr = 5130562,
      Xr = "is not a binary glTF 2.0 file";

    function nr(rr) {
      var Wr;
      const or = rr instanceof Uint8Array ? rr : new Uint8Array(rr),
        Zr = function(rr) {
          const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
          if (rr.byteLength < 20 || Wr.getUint32(0, !0) !== mr || 2 !== Wr.getUint32(4, !0)) return null;
          const or = Math.min(Wr.getUint32(8, !0), rr.byteLength),
            Vr = Wr.getUint32(12, !0);
          if (Wr.getUint32(16, !0) !== xr || 20 + Vr > or) return null;
          let Zr;
          try {
            Zr = JSON.parse((new TextDecoder).decode(rr.subarray(20, 20 + Vr)))
          } catch {
            return null
          }
          return "object" === typeof Zr && null !== Zr ? {
            json: Zr,
            jsonEnd: 20 + Vr,
            length: or
          } : null
        }(or);
      if (null === Zr) throw new Vr(Xr);
      const dr = Zr.json,
        {
          jsonEnd: Rr,
          length: nr
        } = Zr,
        Sr = new DataView(or.buffer, or.byteOffset, or.byteLength);
      let Er = -1,
        Br = 0;
      for (let mr = Rr; mr < nr;) {
        if (mr + 8 > nr) throw new Vr(Xr);
        const rr = Sr.getUint32(mr, !0),
          Wr = Sr.getUint32(mr + 4, !0);
        if (mr + 8 + rr > nr || Wr === xr || Wr === gr && -1 !== Er) throw new Vr(Xr);
        Wr === gr && (Er = mr + 8, Br = rr), mr += 8 + rr
      }
      let Nr = null;
      const Ur = null === (Wr = dr.buffers) || void 0 === Wr ? void 0 : Wr[0];
      if (-1 !== Er && Ur && void 0 === Ur.uri) {
        if (!(Ur.byteLength >= 0) || Ur.byteLength > Br) throw new Vr(Xr);
        Nr = new Uint8Array(or.buffer, or.byteOffset + Er, Ur.byteLength)
      }
      return {
        json: dr,
        bin: Nr,
        fileBytes: or.byteLength
      }
    }

    function Sr(rr) {
      const Wr = rr.slice(rr.indexOf(",") + 1),
        or = Uint8Array.fromBase64;
      if (or) return or(Wr).buffer;
      const mr = atob(Wr),
        xr = new Uint8Array(mr.length);
      for (let Vr = 0; Vr < mr.length; Vr++) xr[Vr] = mr.charCodeAt(Vr);
      return xr.buffer
    }
    async function Er(rr) {
      if (rr.startsWith("data:")) return Sr(rr);
      const Wr = await fetch(rr);
      if (!Wr.ok) throw new dr(rr, Wr.status, Wr.statusText);
      try {
        return await Wr.arrayBuffer()
      } catch (or) {
        if (or instanceof TypeError) throw new dr(rr, 0, `its download was cut off: ${or.message}`);
        throw or
      }
    }
    const Br = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Nr = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Ur = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      zr = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  },
  37617: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      packDisplayName: () => Nr,
      packModelMessage: () => Ur,
      packModelSummary: () => Dr,
      refusedPackModels: () => zr
    });
    var mr = or(37619),
      xr = or(37626);
    const Vr = "DRACO",
      Zr = 0,
      dr = 1,
      Rr = 0,
      gr = 1,
      Xr = 32768;

    function nr(rr) {
      const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      let or = 0;
      const mr = () => {
          if (or >= rr.byteLength) throw new RangeError("past the stream");
          return rr[or++]
        },
        xr = () => {
          if (or + 4 > rr.byteLength) throw new RangeError("past the stream");
          const mr = Wr.getUint32(or, !0);
          return or += 4, mr
        },
        nr = () => {
          let rr = 0;
          for (let Wr = 0; Wr < 35; Wr += 7) {
            const or = mr();
            if (rr += (127 & or) * 2 ** Wr, 0 === (128 & or)) return rr
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let rr = 0; rr < Vr.length; rr++)
          if (mr() !== Vr.charCodeAt(rr)) return null;
        const Wr = mr(),
          Sr = mr(),
          Er = mr(),
          Br = mr(),
          Nr = mr() | mr() << 8;
        if (2 !== Wr) return null;
        0 !== (Nr & Xr) && function(rr, Wr, or) {
          const mr = () => {
              Wr(or())
            },
            xr = () => {
              let or = 1,
                xr = !0;
              for (; or > 0;) {
                or--, xr || mr(), xr = !1;
                const Vr = rr();
                for (let or = 0; or < Vr; or++) mr(), Wr(rr());
                or += rr()
              }
            },
            Vr = rr();
          for (let Zr = 0; Zr < Vr; Zr++) rr(), xr();
          xr()
        }(nr, (Wr => {
          if (or + Wr > rr.byteLength) throw new RangeError("past the stream");
          or += Wr
        }), mr);
        const Ur = Sr < 2 ? xr : nr;
        if (Er === Zr) return {
          faces: 0,
          vertices: xr(),
          minor: Sr
        };
        if (Er !== dr) return null;
        if (Br === Rr) {
          return {
            faces: Ur(),
            vertices: Ur(),
            minor: Sr
          }
        }
        if (Br !== gr) return null;
        mr(), Sr < 2 && nr();
        const zr = nr();
        return {
          faces: nr(),
          vertices: zr,
          minor: Sr
        }
      } catch {
        return null
      }
    }

    function Sr(rr, Wr, or) {
      var mr, xr;
      if (null === (mr = null === (xr = rr.extensionsUsed) || void 0 === xr ? void 0 : xr.includes("KHR_draco_mesh_compression")) || void 0 === mr || !mr) return null;
      for (const Nr of null !== (Vr = rr.meshes) && void 0 !== Vr ? Vr : []) {
        var Vr;
        for (const mr of Nr.primitives) {
          var Zr, dr, Rr, gr, Xr, Sr;
          const xr = null === (Zr = mr.extensions) || void 0 === Zr ? void 0 : Zr.KHR_draco_mesh_compression;
          if ("object" !== typeof xr || null === xr) continue;
          const Vr = null === (dr = rr.bufferViews) || void 0 === dr ? void 0 : dr[xr.bufferView];
          if (null === Wr || void 0 === Vr) return Er;
          const Nr = null !== (Rr = Vr.byteOffset) && void 0 !== Rr ? Rr : 0,
            Ur = nr(Wr.subarray(Nr, Nr + Vr.byteLength));
          if (null === Ur && !or) continue;
          const zr = null !== (gr = rr.accessors) && void 0 !== gr ? gr : [],
            Dr = null === (Xr = zr[mr.attributes.POSITION]) || void 0 === Xr ? void 0 : Xr.count,
            pr = void 0 === mr.indices ? 0 : null === (Sr = zr[mr.indices]) || void 0 === Sr ? void 0 : Sr.count;
          if (null === Ur || void 0 === Dr || void 0 === pr || 3 * Ur.faces !== pr || Ur.vertices > Dr) return Er;
          if (or && Ur.minor < 2) return Br
        }
      }
      return null
    }
    const Er = "has a Draco stream whose counts don't match its accessors",
      Br = "has a Draco stream too old to decode: export it again";

    function Nr(rr) {
      var Wr;
      return null !== (Wr = rr.name) && void 0 !== Wr ? Wr : rr.fromFolderName || rr.id
    }

    function Ur(rr, Wr, or) {
      return `Texture pack "${rr}": model "${Wr}" was not loaded because it ${or}. The default model is used instead.`
    }

    function zr(rr, Wr, or) {
      let {
        strictDraco: Vr = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Zr = {};
      for (const [dr, Rr] of Object.entries(Wr)) {
        let Wr;
        if (Rr.startsWith("data:")) try {
          const rr = new Uint8Array((0, xr.t)(Rr));
          if (Wr = (0, mr.e)(rr), null === Wr) {
            const {
              json: or,
              bin: mr
            } = (0, xr.C)(rr);
            Wr = Sr(or, mr, Vr)
          }
        } catch {
          Wr = "is not a binary glTF 2.0 file"
        } else Wr = "loads data from outside the file";
        Wr && (Zr[dr] = Wr, or && console.warn(Ur(rr, dr, Wr)))
      }
      return Zr
    }

    function Dr(rr, Wr) {
      const or = Object.keys(Wr);
      if (0 === or.length) return null;
      if (1 === or.length) return Ur(rr, or[0], Wr[or[0]]);
      const mr = or.map((rr => `"${rr}" ${Wr[rr]}`)).join("; ");
      return `Texture pack "${rr}": ${or.length} models were not loaded (${mr}). The default models are used instead.`
    }
  },
  64773: (rr, Wr, or) => {
    or.d(Wr, {
      packAssets: () => zr
    });
    var mr = or(2670),
      xr = or(2654),
      Vr = or(37617),
      Zr = or(5564),
      dr = or(5593);

    function Rr(rr, Wr, or, mr) {
      const xr = `${(0,Zr.c)(rr,Wr)}|sheets${or}`;
      return mr === dr.c ? xr : `${xr}|layers${mr}`
    }
    var gr = or(5601),
      Xr = or(5530),
      nr = or(5520),
      Sr = or(5568);
    var Er = or(54249);
    const Br = 256;
    let Nr = null,
      Ur = null;

    function zr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr.c;
      if ((null === (Wr = Nr) || void 0 === Wr ? void 0 : Wr.pack) === rr.pack && Nr.maxLayerWidth === or) return Nr.assets;
      const zr = (0, Er.h)(rr.pack, (0, Er.l)(rr));
      if (null === zr || !(0, xr.e)(zr)) return Promise.resolve(null);
      const pr = async function(rr, Wr, or) {
        var Er;
        const Nr = null !== (Er = rr.textureOverrides) && void 0 !== Er ? Er : {},
          {
            id: zr,
            version: pr
          } = rr.metaData,
          Kr = Wr && zr !== mr.p.CUSTOM,
          Lr = {};
        Kr && (Ur = Lr);
        let lr, Qr, Fr = Kr ? await async function(rr, Wr, or, mr) {
          const xr = Rr(rr, Wr, or, dr.c),
            Vr = Rr(rr, Wr, or, mr),
            gr = await (0, Zr.f)((rr => rr === xr || rr === Vr));
          return null !== gr && (mr === dr.c || gr.blockAtlasWidth <= mr) ? gr : null
        }(zr, pr, Br, or): null;
        if (null === Fr) {
          const {
            blockMetadata: rr,
            getDefaultTexture: Wr,
            textureNameToIndex: Vr
          } = await (0, xr.g)(), dr = (0, Xr.c)(rr, ((rr, or) => ({
            url: Dr(Nr, Wr, rr, "block" === or ? nr.f.BLOCK : nr.f.ITEM)
          }))), gr = await
          function(rr, Wr, or, mr, xr, Vr) {
            return (0, Sr.c)((Zr => Zr.WasmTextureWorker.generateRequired(rr, Wr, or, mr, xr, Vr)))
          }(rr, Vr, dr, zr === mr.d, or, Br), Er = gr.assets;
          Fr = {
            ...Er,
            averageColors: {}
          }, lr = gr.averageColors(), Kr && (Qr = lr.then((async rr => {
            null !== rr && Ur === Lr && await
            function(rr, Wr, or, mr, xr) {
              return (0, Zr.k)(Rr(rr, Wr, mr, xr), or)
            }(zr, pr, {
              ...Er,
              averageColors: rr
            }, Br, gr.layerCap)
          })))
        }
        return function(rr, Wr) {
          var or, mr;
          let xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((dr = rr.averageColors, 0 === Object.keys(null !== dr && void 0 !== dr ? dr : {}).length ? null : rr.averageColors)),
            Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var dr;
          const Rr = null !== (or = Wr.textureOverrides) && void 0 !== or ? or : {},
            Xr = null !== (mr = Wr.modelOverrides) && void 0 !== mr ? mr : {},
            nr = 0 === Object.keys(Xr).length ? {} : (0, Vr.refusedPackModels)((0, Vr.packDisplayName)(Wr.metaData), Xr, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Sr,
              rotatedBlockTextures: Er
            } = rr,
            Br = rr => {
              var Wr, or;
              return null !== (Wr = null !== (or = Sr[rr]) && void 0 !== or ? or : Er[rr]) && void 0 !== Wr ? Wr : null
            };
          return {
            terrain: {
              atlasSheets: rr.blockAtlasArr,
              texture: Br
            },
            sheetPixels: [...rr.blockAtlasPixels],
            heldUntil: Zr,
            sheetLayout: rr.imagesPerAtlas,
            sheetWidth: rr.blockAtlasWidth,
            armourAtlasUrl: rr.armourAtlas,
            texture: rr => {
              var Wr, or;
              return null !== (Wr = null !== (or = Br(rr)) && void 0 !== or ? or : (0, gr.d)(Rr, rr)) && void 0 !== Wr ? Wr : null
            },
            model: rr => void 0 === nr[rr] && Xr[rr] || null,
            averageColours: xr
          }
        }(Fr, rr, lr, Qr)
      }(zr, null === rr.gameSource, or), Kr = {
        pack: rr.pack,
        maxLayerWidth: or,
        assets: pr
      };
      return Nr = Kr, pr.catch((() => {
        Nr === Kr && (Nr = null)
      })), pr
    }

    function Dr(rr, Wr, mr, xr) {
      const Vr = (0, gr.d)(rr, mr);
      if (Vr) return Vr;
      try {
        return Wr(mr, xr).url
      } catch {
        return or(5649)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);