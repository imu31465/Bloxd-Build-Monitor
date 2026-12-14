export const id = 279;
export const ids = [279];
export const modules = {
  37634: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => FT,
      e: () => BT,
      i: () => ST,
      k: () => xT,
      m: () => YT,
      o: () => rT,
      q: () => RT,
      t: () => mT,
      u: () => WT,
      v: () => GT,
      y: () => hT
    });
    const dT = 1179937895,
      yT = 1313821514;
    class rT extends Error {
      constructor(TT) {
        super(`GLB refused: it ${TT}`), this.reason = TT, this.name = "GlbRefused"
      }
    }
    class xT extends Error {
      constructor(TT) {
        super(TT), this.name = "GlbError"
      }
    }
    class YT extends xT {
      constructor(TT, wT, NT) {
        super(`fetching ${TT} failed: ${0===wT?NT:`${wT} ${NT}`}`), this.status = wT
      }
    }

    function GT(TT) {
      return Reflect.get(TT, "scene")
    }
    const oT = 5130562,
      VT = "is not a binary glTF 2.0 file";

    function hT(TT) {
      var wT;
      const NT = TT instanceof Uint8Array ? TT : new Uint8Array(TT),
        xT = function(TT) {
          const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
          if (TT.byteLength < 20 || wT.getUint32(0, !0) !== dT || 2 !== wT.getUint32(4, !0)) return null;
          const NT = Math.min(wT.getUint32(8, !0), TT.byteLength),
            rT = wT.getUint32(12, !0);
          if (wT.getUint32(16, !0) !== yT || 20 + rT > NT) return null;
          let xT;
          try {
            xT = JSON.parse((new TextDecoder).decode(TT.subarray(20, 20 + rT)))
          } catch {
            return null
          }
          return "object" === typeof xT && null !== xT ? {
            json: xT,
            jsonEnd: 20 + rT,
            length: NT
          } : null
        }(NT);
      if (null === xT) throw new rT(VT);
      const YT = xT.json,
        {
          jsonEnd: GT,
          length: hT
        } = xT,
        mT = new DataView(NT.buffer, NT.byteOffset, NT.byteLength);
      let WT = -1,
        BT = 0;
      for (let dT = GT; dT < hT;) {
        if (dT + 8 > hT) throw new rT(VT);
        const TT = mT.getUint32(dT, !0),
          wT = mT.getUint32(dT + 4, !0);
        if (dT + 8 + TT > hT || wT === yT || wT === oT && -1 !== WT) throw new rT(VT);
        wT === oT && (WT = dT + 8, BT = TT), dT += 8 + TT
      }
      let FT = null;
      const RT = null === (wT = YT.buffers) || void 0 === wT ? void 0 : wT[0];
      if (-1 !== WT && RT && void 0 === RT.uri) {
        if (!(RT.byteLength >= 0) || RT.byteLength > BT) throw new rT(VT);
        FT = new Uint8Array(NT.buffer, NT.byteOffset + WT, RT.byteLength)
      }
      return {
        json: YT,
        bin: FT,
        fileBytes: NT.byteLength
      }
    }

    function mT(TT) {
      const wT = TT.slice(TT.indexOf(",") + 1),
        NT = Uint8Array.fromBase64;
      if (NT) return NT(wT).buffer;
      const dT = atob(wT),
        yT = new Uint8Array(dT.length);
      for (let rT = 0; rT < dT.length; rT++) yT[rT] = dT.charCodeAt(rT);
      return yT.buffer
    }
    async function WT(TT) {
      if (TT.startsWith("data:")) return mT(TT);
      const wT = await fetch(TT);
      if (!wT.ok) throw new YT(TT, wT.status, wT.statusText);
      try {
        return await wT.arrayBuffer()
      } catch (NT) {
        if (NT instanceof TypeError) throw new YT(TT, 0, `its download was cut off: ${NT.message}`);
        throw NT
      }
    }
    const BT = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      FT = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      RT = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      ST = [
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
  37620: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      packDisplayName: () => FT,
      packModelMessage: () => RT,
      packModelSummary: () => AT,
      refusedPackModels: () => ST
    });
    var dT = NT(37625),
      yT = NT(37634);
    const rT = "DRACO",
      xT = 0,
      YT = 1,
      GT = 0,
      oT = 1,
      VT = 32768;

    function hT(TT) {
      const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
      let NT = 0;
      const dT = () => {
          if (NT >= TT.byteLength) throw new RangeError("past the stream");
          return TT[NT++]
        },
        yT = () => {
          if (NT + 4 > TT.byteLength) throw new RangeError("past the stream");
          const dT = wT.getUint32(NT, !0);
          return NT += 4, dT
        },
        hT = () => {
          let TT = 0;
          for (let wT = 0; wT < 35; wT += 7) {
            const NT = dT();
            if (TT += (127 & NT) * 2 ** wT, 0 === (128 & NT)) return TT
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let TT = 0; TT < rT.length; TT++)
          if (dT() !== rT.charCodeAt(TT)) return null;
        const wT = dT(),
          mT = dT(),
          WT = dT(),
          BT = dT(),
          FT = dT() | dT() << 8;
        if (2 !== wT) return null;
        0 !== (FT & VT) && function(TT, wT, NT) {
          const dT = () => {
              wT(NT())
            },
            yT = () => {
              let NT = 1,
                yT = !0;
              for (; NT > 0;) {
                NT--, yT || dT(), yT = !1;
                const rT = TT();
                for (let NT = 0; NT < rT; NT++) dT(), wT(TT());
                NT += TT()
              }
            },
            rT = TT();
          for (let xT = 0; xT < rT; xT++) TT(), yT();
          yT()
        }(hT, (wT => {
          if (NT + wT > TT.byteLength) throw new RangeError("past the stream");
          NT += wT
        }), dT);
        const RT = mT < 2 ? yT : hT;
        if (WT === xT) return {
          faces: 0,
          vertices: yT(),
          minor: mT
        };
        if (WT !== YT) return null;
        if (BT === GT) {
          return {
            faces: RT(),
            vertices: RT(),
            minor: mT
          }
        }
        if (BT !== oT) return null;
        dT(), mT < 2 && hT();
        const ST = hT();
        return {
          faces: hT(),
          vertices: ST,
          minor: mT
        }
      } catch {
        return null
      }
    }

    function mT(TT, wT, NT) {
      var dT, yT;
      if (null === (dT = null === (yT = TT.extensionsUsed) || void 0 === yT ? void 0 : yT.includes("KHR_draco_mesh_compression")) || void 0 === dT || !dT) return null;
      for (const FT of null !== (rT = TT.meshes) && void 0 !== rT ? rT : []) {
        var rT;
        for (const dT of FT.primitives) {
          var xT, YT, GT, oT, VT, mT;
          const yT = null === (xT = dT.extensions) || void 0 === xT ? void 0 : xT.KHR_draco_mesh_compression;
          if ("object" !== typeof yT || null === yT) continue;
          const rT = null === (YT = TT.bufferViews) || void 0 === YT ? void 0 : YT[yT.bufferView];
          if (null === wT || void 0 === rT) return WT;
          const FT = null !== (GT = rT.byteOffset) && void 0 !== GT ? GT : 0,
            RT = hT(wT.subarray(FT, FT + rT.byteLength));
          if (null === RT && !NT) continue;
          const ST = null !== (oT = TT.accessors) && void 0 !== oT ? oT : [],
            AT = null === (VT = ST[dT.attributes.POSITION]) || void 0 === VT ? void 0 : VT.count,
            DT = void 0 === dT.indices ? 0 : null === (mT = ST[dT.indices]) || void 0 === mT ? void 0 : mT.count;
          if (null === RT || void 0 === AT || void 0 === DT || 3 * RT.faces !== DT || RT.vertices > AT) return WT;
          if (NT && RT.minor < 2) return BT
        }
      }
      return null
    }
    const WT = "has a Draco stream whose counts don't match its accessors",
      BT = "has a Draco stream too old to decode: export it again";

    function FT(TT) {
      var wT;
      return null !== (wT = TT.name) && void 0 !== wT ? wT : TT.fromFolderName || TT.id
    }

    function RT(TT, wT, NT) {
      return `Texture pack "${TT}": model "${wT}" was not loaded because it ${NT}. The default model is used instead.`
    }

    function ST(TT, wT, NT) {
      let {
        strictDraco: rT = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xT = {};
      for (const [YT, GT] of Object.entries(wT)) {
        let wT;
        if (GT.startsWith("data:")) try {
          const TT = new Uint8Array((0, yT.t)(GT));
          if (wT = (0, dT.b)(TT), null === wT) {
            const {
              json: NT,
              bin: dT
            } = (0, yT.y)(TT);
            wT = mT(NT, dT, rT)
          }
        } catch {
          wT = "is not a binary glTF 2.0 file"
        } else wT = "loads data from outside the file";
        wT && (xT[YT] = wT, NT && console.warn(RT(TT, YT, wT)))
      }
      return xT
    }

    function AT(TT, wT) {
      const NT = Object.keys(wT);
      if (0 === NT.length) return null;
      if (1 === NT.length) return RT(TT, NT[0], wT[NT[0]]);
      const dT = NT.map((TT => `"${TT}" ${wT[TT]}`)).join("; ");
      return `Texture pack "${TT}": ${NT.length} models were not loaded (${dT}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);