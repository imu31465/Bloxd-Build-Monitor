export const id = 59;
export const ids = [59, 286];
export const modules = {
  38635: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      f: () => qp,
      i: () => Up,
      k: () => Op,
      o: () => Dp,
      q: () => zp,
      u: () => ip,
      x: () => bp,
      A: () => jp,
      E: () => ap,
      I: () => lp
    });
    const Zp = 1179937895,
      Tp = 1313821514;
    class zp extends Error {
      constructor(pp) {
        super(`GLB refused: it ${pp}`), this.reason = pp, this.name = "GlbRefused"
      }
    }
    class Op extends Error {
      constructor(pp) {
        super(pp), this.name = "GlbError"
      }
    }
    class Dp extends Op {
      constructor(pp, op, gp) {
        super(`fetching ${pp} failed: ${0===op?gp:`${op} ${gp}`}`), this.status = op
      }
    }

    function ap(pp) {
      return Reflect.get(pp, "scene")
    }
    const Bp = 5130562,
      Ip = "is not a binary glTF 2.0 file";

    function lp(pp) {
      var op;
      const gp = pp instanceof Uint8Array ? pp : new Uint8Array(pp),
        Op = function(pp) {
          const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
          if (pp.byteLength < 20 || op.getUint32(0, !0) !== Zp || 2 !== op.getUint32(4, !0)) return null;
          const gp = Math.min(op.getUint32(8, !0), pp.byteLength),
            zp = op.getUint32(12, !0);
          if (op.getUint32(16, !0) !== Tp || 20 + zp > gp) return null;
          let Op;
          try {
            Op = JSON.parse((new TextDecoder).decode(pp.subarray(20, 20 + zp)))
          } catch {
            return null
          }
          return "object" === typeof Op && null !== Op ? {
            json: Op,
            jsonEnd: 20 + zp,
            length: gp
          } : null
        }(gp);
      if (null === Op) throw new zp(Ip);
      const Dp = Op.json,
        {
          jsonEnd: ap,
          length: lp
        } = Op,
        bp = new DataView(gp.buffer, gp.byteOffset, gp.byteLength);
      let jp = -1,
        qp = 0;
      for (let Zp = ap; Zp < lp;) {
        if (Zp + 8 > lp) throw new zp(Ip);
        const pp = bp.getUint32(Zp, !0),
          op = bp.getUint32(Zp + 4, !0);
        if (Zp + 8 + pp > lp || op === Tp || op === Bp && -1 !== jp) throw new zp(Ip);
        op === Bp && (jp = Zp + 8, qp = pp), Zp += 8 + pp
      }
      let Cp = null;
      const ip = null === (op = Dp.buffers) || void 0 === op ? void 0 : op[0];
      if (-1 !== jp && ip && void 0 === ip.uri) {
        if (!(ip.byteLength >= 0) || ip.byteLength > qp) throw new zp(Ip);
        Cp = new Uint8Array(gp.buffer, gp.byteOffset + jp, ip.byteLength)
      }
      return {
        json: Dp,
        bin: Cp,
        fileBytes: gp.byteLength
      }
    }

    function bp(pp) {
      const op = pp.slice(pp.indexOf(",") + 1),
        gp = Uint8Array.fromBase64;
      if (gp) return gp(op).buffer;
      const Zp = atob(op),
        Tp = new Uint8Array(Zp.length);
      for (let zp = 0; zp < Zp.length; zp++) Tp[zp] = Zp.charCodeAt(zp);
      return Tp.buffer
    }
    async function jp(pp) {
      if (pp.startsWith("data:")) return bp(pp);
      const op = await fetch(pp);
      if (!op.ok) throw new Dp(pp, op.status, op.statusText);
      try {
        return await op.arrayBuffer()
      } catch (gp) {
        if (gp instanceof TypeError) throw new Dp(pp, 0, `its download was cut off: ${gp.message}`);
        throw gp
      }
    }
    const qp = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Cp = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      ip = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Up = [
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
  38626: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      packDisplayName: () => Cp,
      packModelMessage: () => ip,
      packModelSummary: () => rp,
      refusedPackModels: () => Up
    });
    var Zp = gp(38631),
      Tp = gp(38635);
    const zp = "DRACO",
      Op = 0,
      Dp = 1,
      ap = 0,
      Bp = 1,
      Ip = 32768;

    function lp(pp) {
      const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
      let gp = 0;
      const Zp = () => {
          if (gp >= pp.byteLength) throw new RangeError("past the stream");
          return pp[gp++]
        },
        Tp = () => {
          if (gp + 4 > pp.byteLength) throw new RangeError("past the stream");
          const Zp = op.getUint32(gp, !0);
          return gp += 4, Zp
        },
        lp = () => {
          let pp = 0;
          for (let op = 0; op < 35; op += 7) {
            const gp = Zp();
            if (pp += (127 & gp) * 2 ** op, 0 === (128 & gp)) return pp
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let pp = 0; pp < zp.length; pp++)
          if (Zp() !== zp.charCodeAt(pp)) return null;
        const op = Zp(),
          bp = Zp(),
          jp = Zp(),
          qp = Zp(),
          Cp = Zp() | Zp() << 8;
        if (2 !== op) return null;
        0 !== (Cp & Ip) && function(pp, op, gp) {
          const Zp = () => {
              op(gp())
            },
            Tp = () => {
              let gp = 1,
                Tp = !0;
              for (; gp > 0;) {
                gp--, Tp || Zp(), Tp = !1;
                const zp = pp();
                for (let gp = 0; gp < zp; gp++) Zp(), op(pp());
                gp += pp()
              }
            },
            zp = pp();
          for (let Op = 0; Op < zp; Op++) pp(), Tp();
          Tp()
        }(lp, (op => {
          if (gp + op > pp.byteLength) throw new RangeError("past the stream");
          gp += op
        }), Zp);
        const ip = bp < 2 ? Tp : lp;
        if (jp === Op) return {
          faces: 0,
          vertices: Tp(),
          minor: bp
        };
        if (jp !== Dp) return null;
        if (qp === ap) {
          return {
            faces: ip(),
            vertices: ip(),
            minor: bp
          }
        }
        if (qp !== Bp) return null;
        Zp(), bp < 2 && lp();
        const Up = lp();
        return {
          faces: lp(),
          vertices: Up,
          minor: bp
        }
      } catch {
        return null
      }
    }

    function bp(pp, op, gp) {
      var Zp, Tp;
      if (null === (Zp = null === (Tp = pp.extensionsUsed) || void 0 === Tp ? void 0 : Tp.includes("KHR_draco_mesh_compression")) || void 0 === Zp || !Zp) return null;
      for (const Cp of null !== (zp = pp.meshes) && void 0 !== zp ? zp : []) {
        var zp;
        for (const Zp of Cp.primitives) {
          var Op, Dp, ap, Bp, Ip, bp;
          const Tp = null === (Op = Zp.extensions) || void 0 === Op ? void 0 : Op.KHR_draco_mesh_compression;
          if ("object" !== typeof Tp || null === Tp) continue;
          const zp = null === (Dp = pp.bufferViews) || void 0 === Dp ? void 0 : Dp[Tp.bufferView];
          if (null === op || void 0 === zp) return jp;
          const Cp = null !== (ap = zp.byteOffset) && void 0 !== ap ? ap : 0,
            ip = lp(op.subarray(Cp, Cp + zp.byteLength));
          if (null === ip && !gp) continue;
          const Up = null !== (Bp = pp.accessors) && void 0 !== Bp ? Bp : [],
            rp = null === (Ip = Up[Zp.attributes.POSITION]) || void 0 === Ip ? void 0 : Ip.count,
            dp = void 0 === Zp.indices ? 0 : null === (bp = Up[Zp.indices]) || void 0 === bp ? void 0 : bp.count;
          if (null === ip || void 0 === rp || void 0 === dp || 3 * ip.faces !== dp || ip.vertices > rp) return jp;
          if (gp && ip.minor < 2) return qp
        }
      }
      return null
    }
    const jp = "has a Draco stream whose counts don't match its accessors",
      qp = "has a Draco stream too old to decode: export it again";

    function Cp(pp) {
      var op;
      return null !== (op = pp.name) && void 0 !== op ? op : pp.fromFolderName || pp.id
    }

    function ip(pp, op, gp) {
      return `Texture pack "${pp}": model "${op}" was not loaded because it ${gp}. The default model is used instead.`
    }

    function Up(pp, op, gp) {
      let {
        strictDraco: zp = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Op = {};
      for (const [Dp, ap] of Object.entries(op)) {
        let op;
        if (ap.startsWith("data:")) try {
          const pp = new Uint8Array((0, Tp.x)(ap));
          if (op = (0, Zp.d)(pp), null === op) {
            const {
              json: gp,
              bin: Zp
            } = (0, Tp.I)(pp);
            op = bp(gp, Zp, zp)
          }
        } catch {
          op = "is not a binary glTF 2.0 file"
        } else op = "loads data from outside the file";
        op && (Op[Dp] = op, gp && console.warn(ip(pp, Dp, op)))
      }
      return Op
    }

    function rp(pp, op) {
      const gp = Object.keys(op);
      if (0 === gp.length) return null;
      if (1 === gp.length) return ip(pp, gp[0], op[gp[0]]);
      const Zp = gp.map((pp => `"${pp}" ${op[pp]}`)).join("; ");
      return `Texture pack "${pp}": ${gp.length} models were not loaded (${Zp}). The default models are used instead.`
    }
  },
  66146: (pp, op, gp) => {
    gp.d(op, {
      packAssets: () => Up
    });
    var Zp = gp(2994),
      Tp = gp(2977),
      zp = gp(38626),
      Op = gp(5986),
      Dp = gp(6010);

    function ap(pp, op, gp, Zp) {
      const Tp = `${(0,Op.b)(pp,op)}|sheets${gp}`;
      return Zp === Dp.b ? Tp : `${Tp}|layers${Zp}`
    }
    var Bp = gp(6014),
      Ip = gp(5963),
      lp = gp(5948),
      bp = gp(5990);
    var jp = gp(55597);
    const qp = 256;
    let Cp = null,
      ip = null;

    function Up(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp.b;
      if ((null === (op = Cp) || void 0 === op ? void 0 : op.pack) === pp.pack && Cp.maxLayerWidth === gp) return Cp.assets;
      const Up = (0, jp.g)(pp.pack, (0, jp.k)(pp));
      if (null === Up || !(0, Tp.f)(Up)) return Promise.resolve(null);
      const dp = async function(pp, op, gp) {
        var jp;
        const Cp = null !== (jp = pp.textureOverrides) && void 0 !== jp ? jp : {},
          {
            id: Up,
            version: dp
          } = pp.metaData,
          Vp = op && Up !== Zp.o.CUSTOM,
          vp = {};
        Vp && (ip = vp);
        let Sp, Rp, Fp = Vp ? await async function(pp, op, gp, Zp) {
          const Tp = ap(pp, op, gp, Dp.b),
            zp = ap(pp, op, gp, Zp),
            Bp = await (0, Op.e)((pp => pp === Tp || pp === zp));
          return null !== Bp && (Zp === Dp.b || Bp.blockAtlasWidth <= Zp) ? Bp : null
        }(Up, dp, qp, gp): null;
        if (null === Fp) {
          const {
            blockMetadata: pp,
            getDefaultTexture: op,
            textureNameToIndex: zp
          } = await (0, Tp.i)(), Dp = (0, Ip.e)(pp, ((pp, gp) => ({
            url: rp(Cp, op, pp, "block" === gp ? lp.d.BLOCK : lp.d.ITEM)
          }))), Bp = await
          function(pp, op, gp, Zp, Tp, zp) {
            return (0, bp.b)((Op => Op.WasmTextureWorker.generateRequired(pp, op, gp, Zp, Tp, zp)))
          }(pp, zp, Dp, Up === Zp.e, gp, qp), jp = Bp.assets;
          Fp = {
            ...jp,
            averageColors: {}
          }, Sp = Bp.averageColors(), Vp && (Rp = Sp.then((async pp => {
            null !== pp && ip === vp && await
            function(pp, op, gp, Zp, Tp) {
              return (0, Op.i)(ap(pp, op, Zp, Tp), gp)
            }(Up, dp, {
              ...jp,
              averageColors: pp
            }, qp, Bp.layerCap)
          })))
        }
        return function(pp, op) {
          var gp, Zp;
          let Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Dp = pp.averageColors, 0 === Object.keys(null !== Dp && void 0 !== Dp ? Dp : {}).length ? null : pp.averageColors)),
            Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Dp;
          const ap = null !== (gp = op.textureOverrides) && void 0 !== gp ? gp : {},
            Ip = null !== (Zp = op.modelOverrides) && void 0 !== Zp ? Zp : {},
            lp = 0 === Object.keys(Ip).length ? {} : (0, zp.refusedPackModels)((0, zp.packDisplayName)(op.metaData), Ip, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: bp,
              rotatedBlockTextures: jp
            } = pp,
            qp = pp => {
              var op, gp;
              return null !== (op = null !== (gp = bp[pp]) && void 0 !== gp ? gp : jp[pp]) && void 0 !== op ? op : null
            };
          return {
            terrain: {
              atlasSheets: pp.blockAtlasArr,
              texture: qp
            },
            sheetPixels: [...pp.blockAtlasPixels],
            heldUntil: Op,
            sheetLayout: pp.imagesPerAtlas,
            sheetWidth: pp.blockAtlasWidth,
            armourAtlasUrl: pp.armourAtlas,
            texture: pp => {
              var op, gp;
              return null !== (op = null !== (gp = qp(pp)) && void 0 !== gp ? gp : (0, Bp.g)(ap, pp)) && void 0 !== op ? op : null
            },
            model: pp => void 0 === lp[pp] && Ip[pp] || null,
            averageColours: Tp
          }
        }(Fp, pp, Sp, Rp)
      }(Up, null === pp.gameSource, gp), Vp = {
        pack: pp.pack,
        maxLayerWidth: gp,
        assets: dp
      };
      return Cp = Vp, dp.catch((() => {
        Cp === Vp && (Cp = null)
      })), dp
    }

    function rp(pp, op, Zp, Tp) {
      const zp = (0, Bp.e)(pp, Zp);
      if (zp) return zp;
      try {
        return op(Zp, Tp).url
      } catch {
        return gp(6069)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);