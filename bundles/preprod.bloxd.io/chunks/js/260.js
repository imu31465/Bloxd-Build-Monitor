export const id = 260;
export const ids = [260];
export const modules = {
  37058: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb,
      h: () => Gb,
      l: () => ib,
      m: () => Sb,
      n: () => rb,
      p: () => Hb,
      q: () => kb,
      u: () => wb,
      y: () => Xb,
      C: () => fb,
      G: () => Fb
    });
    const Yb = 1179937895,
      Vb = 1313821514;
    class Hb extends Error {
      constructor(bb) {
        super(`GLB refused: it ${bb}`), this.reason = bb, this.name = "GlbRefused"
      }
    }
    class Sb extends Error {
      constructor(bb) {
        super(bb), this.name = "GlbError"
      }
    }
    class rb extends Sb {
      constructor(bb, Lb, Qb) {
        super(`fetching ${bb} failed: ${0===Lb?Qb:`${Lb} ${Qb}`}`), this.status = Lb
      }
    }

    function fb(bb) {
      return Reflect.get(bb, "scene")
    }
    const mb = 5130562,
      Ab = "is not a binary glTF 2.0 file";

    function Fb(bb) {
      var Lb;
      const Qb = bb instanceof Uint8Array ? bb : new Uint8Array(bb),
        Sb = function(bb) {
          const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
          if (bb.byteLength < 20 || Lb.getUint32(0, !0) !== Yb || 2 !== Lb.getUint32(4, !0)) return null;
          const Qb = Math.min(Lb.getUint32(8, !0), bb.byteLength),
            Hb = Lb.getUint32(12, !0);
          if (Lb.getUint32(16, !0) !== Vb || 20 + Hb > Qb) return null;
          let Sb;
          try {
            Sb = JSON.parse((new TextDecoder).decode(bb.subarray(20, 20 + Hb)))
          } catch {
            return null
          }
          return "object" === typeof Sb && null !== Sb ? {
            json: Sb,
            jsonEnd: 20 + Hb,
            length: Qb
          } : null
        }(Qb);
      if (null === Sb) throw new Hb(Ab);
      const rb = Sb.json,
        {
          jsonEnd: fb,
          length: Fb
        } = Sb,
        wb = new DataView(Qb.buffer, Qb.byteOffset, Qb.byteLength);
      let Xb = -1,
        Gb = 0;
      for (let Yb = fb; Yb < Fb;) {
        if (Yb + 8 > Fb) throw new Hb(Ab);
        const bb = wb.getUint32(Yb, !0),
          Lb = wb.getUint32(Yb + 4, !0);
        if (Yb + 8 + bb > Fb || Lb === Vb || Lb === mb && -1 !== Xb) throw new Hb(Ab);
        Lb === mb && (Xb = Yb + 8, Gb = bb), Yb += 8 + bb
      }
      let Tb = null;
      const kb = null === (Lb = rb.buffers) || void 0 === Lb ? void 0 : Lb[0];
      if (-1 !== Xb && kb && void 0 === kb.uri) {
        if (!(kb.byteLength >= 0) || kb.byteLength > Gb) throw new Hb(Ab);
        Tb = new Uint8Array(Qb.buffer, Qb.byteOffset + Xb, kb.byteLength)
      }
      return {
        json: rb,
        bin: Tb,
        fileBytes: Qb.byteLength
      }
    }

    function wb(bb) {
      const Lb = bb.slice(bb.indexOf(",") + 1),
        Qb = Uint8Array.fromBase64;
      if (Qb) return Qb(Lb).buffer;
      const Yb = atob(Lb),
        Vb = new Uint8Array(Yb.length);
      for (let Hb = 0; Hb < Yb.length; Hb++) Vb[Hb] = Yb.charCodeAt(Hb);
      return Vb.buffer
    }
    async function Xb(bb) {
      if (bb.startsWith("data:")) return wb(bb);
      const Lb = await fetch(bb);
      if (!Lb.ok) throw new rb(bb, Lb.status, Lb.statusText);
      try {
        return await Lb.arrayBuffer()
      } catch (Qb) {
        if (Qb instanceof TypeError) throw new rb(bb, 0, `its download was cut off: ${Qb.message}`);
        throw Qb
      }
    }
    const Gb = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Tb = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      kb = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      ib = [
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
  37042: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      packDisplayName: () => Tb,
      packModelMessage: () => kb,
      packModelSummary: () => ab,
      refusedPackModels: () => ib
    });
    var Yb = Qb(37050),
      Vb = Qb(37058);
    const Hb = "DRACO",
      Sb = 0,
      rb = 1,
      fb = 0,
      mb = 1,
      Ab = 32768;

    function Fb(bb) {
      const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
      let Qb = 0;
      const Yb = () => {
          if (Qb >= bb.byteLength) throw new RangeError("past the stream");
          return bb[Qb++]
        },
        Vb = () => {
          if (Qb + 4 > bb.byteLength) throw new RangeError("past the stream");
          const Yb = Lb.getUint32(Qb, !0);
          return Qb += 4, Yb
        },
        Fb = () => {
          let bb = 0;
          for (let Lb = 0; Lb < 35; Lb += 7) {
            const Qb = Yb();
            if (bb += (127 & Qb) * 2 ** Lb, 0 === (128 & Qb)) return bb
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let bb = 0; bb < Hb.length; bb++)
          if (Yb() !== Hb.charCodeAt(bb)) return null;
        const Lb = Yb(),
          wb = Yb(),
          Xb = Yb(),
          Gb = Yb(),
          Tb = Yb() | Yb() << 8;
        if (2 !== Lb) return null;
        0 !== (Tb & Ab) && function(bb, Lb, Qb) {
          const Yb = () => {
              Lb(Qb())
            },
            Vb = () => {
              let Qb = 1,
                Vb = !0;
              for (; Qb > 0;) {
                Qb--, Vb || Yb(), Vb = !1;
                const Hb = bb();
                for (let Qb = 0; Qb < Hb; Qb++) Yb(), Lb(bb());
                Qb += bb()
              }
            },
            Hb = bb();
          for (let Sb = 0; Sb < Hb; Sb++) bb(), Vb();
          Vb()
        }(Fb, (Lb => {
          if (Qb + Lb > bb.byteLength) throw new RangeError("past the stream");
          Qb += Lb
        }), Yb);
        const kb = wb < 2 ? Vb : Fb;
        if (Xb === Sb) return {
          faces: 0,
          vertices: Vb(),
          minor: wb
        };
        if (Xb !== rb) return null;
        if (Gb === fb) {
          return {
            faces: kb(),
            vertices: kb(),
            minor: wb
          }
        }
        if (Gb !== mb) return null;
        Yb(), wb < 2 && Fb();
        const ib = Fb();
        return {
          faces: Fb(),
          vertices: ib,
          minor: wb
        }
      } catch {
        return null
      }
    }

    function wb(bb, Lb, Qb) {
      var Yb, Vb;
      if (null === (Yb = null === (Vb = bb.extensionsUsed) || void 0 === Vb ? void 0 : Vb.includes("KHR_draco_mesh_compression")) || void 0 === Yb || !Yb) return null;
      for (const Tb of null !== (Hb = bb.meshes) && void 0 !== Hb ? Hb : []) {
        var Hb;
        for (const Yb of Tb.primitives) {
          var Sb, rb, fb, mb, Ab, wb;
          const Vb = null === (Sb = Yb.extensions) || void 0 === Sb ? void 0 : Sb.KHR_draco_mesh_compression;
          if ("object" !== typeof Vb || null === Vb) continue;
          const Hb = null === (rb = bb.bufferViews) || void 0 === rb ? void 0 : rb[Vb.bufferView];
          if (null === Lb || void 0 === Hb) return Xb;
          const Tb = null !== (fb = Hb.byteOffset) && void 0 !== fb ? fb : 0,
            kb = Fb(Lb.subarray(Tb, Tb + Hb.byteLength));
          if (null === kb && !Qb) continue;
          const ib = null !== (mb = bb.accessors) && void 0 !== mb ? mb : [],
            ab = null === (Ab = ib[Yb.attributes.POSITION]) || void 0 === Ab ? void 0 : Ab.count,
            lb = void 0 === Yb.indices ? 0 : null === (wb = ib[Yb.indices]) || void 0 === wb ? void 0 : wb.count;
          if (null === kb || void 0 === ab || void 0 === lb || 3 * kb.faces !== lb || kb.vertices > ab) return Xb;
          if (Qb && kb.minor < 2) return Gb
        }
      }
      return null
    }
    const Xb = "has a Draco stream whose counts don't match its accessors",
      Gb = "has a Draco stream too old to decode: export it again";

    function Tb(bb) {
      var Lb;
      return null !== (Lb = bb.name) && void 0 !== Lb ? Lb : bb.fromFolderName || bb.id
    }

    function kb(bb, Lb, Qb) {
      return `Texture pack "${bb}": model "${Lb}" was not loaded because it ${Qb}. The default model is used instead.`
    }

    function ib(bb, Lb, Qb) {
      let {
        strictDraco: Hb = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Sb = {};
      for (const [rb, fb] of Object.entries(Lb)) {
        let Lb;
        if (fb.startsWith("data:")) try {
          const bb = new Uint8Array((0, Vb.u)(fb));
          if (Lb = (0, Yb.d)(bb), null === Lb) {
            const {
              json: Qb,
              bin: Yb
            } = (0, Vb.G)(bb);
            Lb = wb(Qb, Yb, Hb)
          }
        } catch {
          Lb = "is not a binary glTF 2.0 file"
        } else Lb = "loads data from outside the file";
        Lb && (Sb[rb] = Lb, Qb && console.warn(kb(bb, rb, Lb)))
      }
      return Sb
    }

    function ab(bb, Lb) {
      const Qb = Object.keys(Lb);
      if (0 === Qb.length) return null;
      if (1 === Qb.length) return kb(bb, Qb[0], Lb[Qb[0]]);
      const Yb = Qb.map((bb => `"${bb}" ${Lb[bb]}`)).join("; ");
      return `Texture pack "${bb}": ${Qb.length} models were not loaded (${Yb}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);