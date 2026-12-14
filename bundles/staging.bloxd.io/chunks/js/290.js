export const id = 290;
export const ids = [290];
export const modules = {
  65177: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      loadGlbAsset: () => Lo,
      loadGlbTree: () => Jo
    });
    var Zp = gp(42373),
      Tp = gp(848),
      zp = gp(1536);

    function Op(pp) {
      return (0, Tp.isThroughDiscordProxy)() ? `https://${zp.e.discordDomain}/${pp.href}` : pp.href
    }
    const Dp = {
      scriptUrl: Op(new gp.U(gp(65179))),
      wasmBinaryUrl: Op(new gp.U(gp(65181)))
    };
    var ap = gp(3341),
      Bp = gp(40553),
      Ip = gp.n(Bp);

    function lp() {
      return Ip()('(()=>{class pp extends Error{}function op(op,gp){const Zp=op._malloc(gp);if(0===Zp)throw new pp(`Draco: the decoder\'s heap refused ${gp} bytes`);return Zp}function gp(gp,Zp,Tp,zp){let Op=null,Dp=null,ap=null;try{Op=new gp.Decoder,Dp=new gp.DecoderBuffer,Dp.Init(Zp,Zp.byteLength);let Bp=0;const Ip=Op.GetEncodedGeometryType(Dp);if(Ip===gp.TRIANGULAR_MESH){const op=new gp.Mesh;ap=op;const Zp=Op.DecodeBufferToMesh(Dp,op);if(!Zp.ok()||0===op.ptr)throw new pp(Zp.error_msg());Bp=3*op.num_faces()}else{if(Ip!==gp.POINT_CLOUD)throw new pp(`Draco: Cannot decode invalid geometry type ${Ip}`);{const op=new gp.PointCloud;ap=op;const Zp=Op.DecodeBufferToPointCloud(Dp,op);if(!Zp.ok()||!op.ptr)throw new pp(Zp.error_msg())}}const lp=ap.num_points();if(lp!==zp.vertices||Bp!==zp.indices)throw new pp(`Draco: decoded ${lp} vertices and ${Bp} indices, the accessors declare ${zp.vertices} and ${zp.indices}`);const bp=function(pp){return{[pp.DT_FLOAT32]:Float32Array,[pp.DT_INT8]:Int8Array,[pp.DT_INT16]:Int16Array,[pp.DT_INT32]:Int32Array,[pp.DT_UINT8]:Uint8Array,[pp.DT_UINT16]:Uint16Array,[pp.DT_UINT32]:Uint32Array}}(gp),jp=[];for(const op of Object.keys(Tp)){const gp=Tp[op],Zp=zp.components[op],Dp=Op.GetAttributeByUniqueId(ap,gp);if(!Dp||0===Dp.ptr)throw new pp(`Draco: no attribute with id ${gp} (${op})`);const Bp=Dp.data_type();if(!bp[Bp])throw new pp(`Draco: Cannot decode invalid data type ${Bp}`);if(Dp.num_components()!==Zp)throw new pp(`Draco: ${op} decodes to ${Dp.num_components()} components, its accessor declares ${Zp}`);jp.push([op,Dp,bp[Bp]])}let qp=null;if(Ip===gp.TRIANGULAR_MESH){const pp=4*Bp,Zp=op(gp,pp);try{Op.GetTrianglesUInt32Array(ap,pp,Zp),qp=new Uint32Array(Bp),qp.set(new Uint32Array(gp.HEAPF32.buffer,Zp,Bp))}finally{gp._free(Zp)}}const Cp=[];for(const[pp,Zp,Tp]of jp){const zp=Zp.num_components(),Dp=lp*zp,Bp=Dp*Tp.BYTES_PER_ELEMENT,Ip=op(gp,Bp);try{Op.GetAttributeDataArrayForAllPoints(ap,Zp,Zp.data_type(),Bp,Ip),Cp.push({kind:pp,data:new Tp(gp.HEAPF32.buffer,Ip,Dp).slice(),size:zp,byteOffset:Zp.byte_offset(),byteStride:Zp.byte_stride(),normalized:Zp.normalized()})}finally{gp._free(Ip)}}return{indices:qp,attributes:Cp,totalVertices:lp}}finally{ap&&gp.destroy(ap),Dp&&gp.destroy(Dp),Op&&gp.destroy(Op)}}const Zp=self;let Tp=null;self.onmessage=pp=>{let{data:op}=pp;if("init"===op.id){try{importScripts(op.url),Tp=DracoDecoderModule({wasmBinary:op.wasmBinary}),Zp.postMessage({id:"initDone"})}catch(Bp){Zp.postMessage({id:"initError",message:Bp instanceof Error?Bp.message:String(Bp)})}return}const{seq:zp,data:Op,attributeIds:Dp,expected:ap}=op;Tp?Tp.then((pp=>{try{const op=gp(pp,Op,Dp,ap),Tp=op.attributes.map((pp=>pp.data.buffer));op.indices&&Tp.push(op.indices.buffer),Zp.postMessage({id:"decoded",seq:zp,...op},Tp)}catch(Bp){Zp.postMessage({id:"decodeError",seq:zp,message:Bp instanceof Error?Bp.message:String(Bp)})}}),(pp=>{Zp.postMessage({id:"decodeError",seq:zp,message:pp instanceof Error?pp.message:String(pp)})})):Zp.postMessage({id:"decodeError",seq:zp,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, gp.p + "dracoDecode.worker.8244a834.worker.js")
    }
    var bp = gp(106),
      jp = gp(6558),
      qp = gp(1050);
    const Cp = 2;
    const ip = 1e3;
    let Up = null,
      rp = null;
    const dp = [],
      Vp = [];
    let vp = 0;
    const Sp = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Rp = null;

    function Fp() {
      if (!Up) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: pp,
        wasmBinaryUrl: op
      } = Up;
      return rp ??= (0, ap.E)(op), rp.catch((() => {
        rp = null
      })), Sp.workersStarted++, Promise.all([rp, (0, qp.o)()]).then((op => {
        let [gp] = op;
        return new Promise(((op, Zp) => {
          const Tp = new lp;
          Tp.onerror = pp => {
            Tp.onmessage = null, Tp.onerror = null, Tp.terminate(), Zp(new Error("Draco: the decode worker failed to start" + (pp.message ? `: ${pp.message}` : " (its script did not load)")))
          }, Tp.onmessage = pp => {
            let {
              data: gp
            } = pp;
            Tp.onmessage = null, Tp.onerror = null, "initDone" === gp.id ? op(Tp) : (Tp.terminate(), Zp(new Error(`Draco: ${"initError"===gp.id?gp.message:"the worker did not start"}`)))
          };
          const zp = gp.slice().buffer,
            Op = {
              id: "init",
              url: pp,
              wasmBinary: zp
            };
          Tp.postMessage(Op, [zp])
        }))
      }))
    }

    function Ap(pp) {
      const op = dp.indexOf(pp); - 1 !== op && dp.splice(op, 1);
      const gp = Vp.shift();
      gp && sp(gp)
    }

    function yp(pp, op) {
      pp.busy = !0, pp.releaseTimer && (clearTimeout(pp.releaseTimer), pp.releaseTimer = null);
      pp.worker.then((gp => {
        const Zp = vp++;
        gp.onmessage = Tp => {
          let {
            data: zp
          } = Tp;
          if (("decoded" === zp.id || "decodeError" === zp.id) && zp.seq === Zp) {
            if (gp.onmessage = null, gp.onerror = null, "decoded" === zp.id) return Sp.decodes++, op.resolve({
              indices: zp.indices,
              attributes: zp.attributes,
              totalVertices: zp.totalVertices
            }), void(() => {
              const op = Vp.shift();
              op ? yp(pp, op) : (pp.busy = !1, pp.releaseTimer = setTimeout((() => {
                const op = dp.indexOf(pp); - 1 !== op && dp.splice(op, 1), pp.worker.then((pp => {
                  pp.terminate()
                }))
              }), ip))
            })();
            gp.terminate(), op.reject(new Error(zp.message)), Ap(pp)
          }
        }, gp.onerror = Zp => {
          gp.onmessage = null, gp.onerror = null, gp.terminate(), op.reject(new Error(`Draco: the decode worker failed: ${Zp.message}`)), Ap(pp)
        };
        const Tp = {
          id: "decode",
          seq: Zp,
          data: op.data,
          attributeIds: op.attributeIds,
          expected: op.expected
        };
        gp.postMessage(Tp, [op.data.buffer])
      }), (gp => {
        op.reject(gp instanceof Error ? gp : new Error(String(gp))), Ap(pp)
      }))
    }

    function sp(pp) {
      const op = dp.find((pp => !pp.busy));
      if (op) yp(op, pp);
      else {
        if (Rp ??= (0, jp.e)() ? 1 : function(pp, op) {
            const gp = pp ? Math.max(1, Math.min(Math.floor(.5 * pp), 4)) : 1;
            return op ? Math.min(gp, Cp) : gp
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, bp.isMobile)()), dp.length < Rp) {
          const op = {
            worker: Fp(),
            busy: !0,
            releaseTimer: null
          };
          return dp.push(op), Sp.mostWorkers = Math.max(Sp.mostWorkers, dp.length), void yp(op, pp)
        }
        Vp.push(pp)
      }
    }

    function Jp(pp, op, gp) {
      return new Promise(((Zp, Tp) => {
        sp({
          data: new Int8Array(pp.buffer, pp.byteOffset, pp.byteLength).slice(),
          attributeIds: op,
          expected: gp,
          resolve: Zp,
          reject: Tp
        })
      }))
    }
    var Lp = gp(43824),
      kp = gp(43839),
      Mp = gp(38635),
      np = gp(38631);
    const Xp = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function mp(pp) {
      const op = (0, np.i)(pp.byteLength);
      if (op) throw new Mp.q(op);
      const {
        json: gp,
        bin: Zp
      } = (0, Mp.I)(pp), Tp = (0, np.g)(gp, Zp);
      if (Tp) throw new Mp.q(Tp);
      try {
        return function(pp, op) {
          var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip;
          const Up = new Map,
            rp = gp => {
              let Zp = Up.get(gp);
              if (!Zp) {
                var Tp;
                const zp = pp.bufferViews[gp],
                  Op = null !== (Tp = zp.byteOffset) && void 0 !== Tp ? Tp : 0;
                Zp = {
                  index: gp,
                  bytes: op.subarray(Op, Op + zp.byteLength),
                  byteStride: zp.byteStride
                }, Up.set(gp, Zp)
              }
              return Zp
            },
            dp = new Map,
            Vp = op => {
              let gp = dp.get(op);
              if (!gp) {
                var Zp;
                const Tp = pp.accessors[op];
                gp = {
                  index: op,
                  count: Tp.count,
                  type: Tp.type,
                  numComponents: Mp.u[Tp.type],
                  componentType: Tp.componentType,
                  normalized: null !== (Zp = Tp.normalized) && void 0 !== Zp && Zp,
                  byteOffset: Tp.byteOffset,
                  bufferView: void 0 === Tp.bufferView ? null : rp(Tp.bufferView),
                  min: Tp.min,
                  max: Tp.max
                }, dp.set(op, gp)
              }
              return gp
            },
            vp = null !== (gp = null === (Zp = pp.extensionsUsed) || void 0 === Zp ? void 0 : Zp.includes("KHR_draco_mesh_compression")) && void 0 !== gp && gp,
            Sp = (null !== (Tp = pp.meshes) && void 0 !== Tp ? Tp : []).map(((op, gp) => {
              const Zp = op.primitives.map(((op, gp) => {
                var Zp, Tp, zp;
                const Op = vp ? null === (Zp = op.extensions) || void 0 === Zp ? void 0 : Zp.KHR_draco_mesh_compression : void 0;
                let Dp = null;
                const ap = [];
                if (Op) {
                  const gp = {
                    vertices: pp.accessors[op.attributes.POSITION].count,
                    indices: void 0 === op.indices ? 0 : pp.accessors[op.indices].count,
                    components: {}
                  };
                  Dp = {
                    bufferView: rp(Op.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: gp
                  };
                  for (const [Zp, Tp] of Mp.i) {
                    const zp = Op.attributes[Zp];
                    if (void 0 === zp) continue;
                    Dp.attributeIds[Tp] = zp;
                    const ap = op.attributes[Zp];
                    var Bp;
                    if (void 0 !== ap) Dp.normalized[Tp] = null !== (Bp = pp.accessors[ap].normalized) && void 0 !== Bp && Bp, gp.components[Tp] = Mp.u[pp.accessors[ap].type]
                  }
                } else
                  for (const [pp, Ip] of Mp.i) {
                    const gp = op.attributes[pp];
                    void 0 !== gp && ap.push({
                      semantic: pp,
                      kind: Ip,
                      accessor: Vp(gp)
                    })
                  }
                return {
                  index: gp,
                  mode: null !== (Tp = op.mode) && void 0 !== Tp ? Tp : 4,
                  attributes: ap,
                  indices: Op || void 0 === op.indices ? null : Vp(op.indices),
                  position: void 0 === op.attributes.POSITION ? null : Vp(op.attributes.POSITION),
                  material: null !== (zp = op.material) && void 0 !== zp ? zp : null,
                  draco: Dp
                }
              }));
              return {
                index: gp,
                name: op.name,
                primitives: Zp,
                extras: op.extras
              }
            })),
            Rp = (null !== (zp = pp.nodes) && void 0 !== zp ? zp : []).map(((pp, op) => {
              var gp, Zp;
              return {
                index: op,
                name: pp.name,
                children: null !== (gp = pp.children) && void 0 !== gp ? gp : [],
                mesh: null !== (Zp = pp.mesh) && void 0 !== Zp ? Zp : null,
                translation: pp.translation,
                rotation: pp.rotation,
                scale: pp.scale,
                hasCamera: void 0 !== pp.camera,
                extras: pp.extras
              }
            })),
            Fp = null !== (Op = null === (Dp = pp.extensionsUsed) || void 0 === Dp ? void 0 : Dp.includes("KHR_materials_unlit")) && void 0 !== Op && Op,
            Ap = null !== (ap = null === (Bp = pp.extensionsUsed) || void 0 === Bp ? void 0 : Bp.includes("KHR_texture_transform")) && void 0 !== ap && ap,
            yp = (null !== (Ip = pp.materials) && void 0 !== Ip ? Ip : []).map(((pp, op) => {
              var gp, Zp, Tp, zp;
              const Op = pp.pbrMetallicRoughness,
                Dp = null === Op || void 0 === Op ? void 0 : Op.baseColorTexture;
              return {
                index: op,
                name: pp.name,
                extras: pp.extras,
                unlit: Fp && void 0 !== (null === (gp = pp.extensions) || void 0 === gp ? void 0 : gp.KHR_materials_unlit),
                pbr: Op ? {
                  baseColorFactor: Op.baseColorFactor,
                  metallicFactor: Op.metallicFactor,
                  roughnessFactor: Op.roughnessFactor
                } : null,
                baseColorTexture: Dp ? {
                  texture: Dp.index,
                  transform: Ap && (null === (Zp = Dp.extensions) || void 0 === Zp ? void 0 : Zp.KHR_texture_transform) || null
                } : null,
                emissiveFactor: pp.emissiveFactor,
                alphaMode: null !== (Tp = pp.alphaMode) && void 0 !== Tp ? Tp : "OPAQUE",
                alphaCutoff: pp.alphaCutoff,
                doubleSided: null !== (zp = pp.doubleSided) && void 0 !== zp && zp
              }
            })),
            sp = (null !== (lp = pp.textures) && void 0 !== lp ? lp : []).map(((op, gp) => {
              var Zp, Tp;
              const zp = void 0 === op.sampler ? Xp : {
                index: op.sampler,
                ...null === (Zp = pp.samplers) || void 0 === Zp ? void 0 : Zp[op.sampler]
              };
              return {
                index: gp,
                sampler: {
                  index: zp.index,
                  magFilter: zp.magFilter,
                  minFilter: zp.minFilter,
                  wrapS: zp.wrapS,
                  wrapT: zp.wrapT
                },
                image: null !== (Tp = op.source) && void 0 !== Tp ? Tp : -1
              }
            })),
            Jp = (null !== (bp = pp.images) && void 0 !== bp ? bp : []).map(((pp, op) => ({
              index: op,
              name: pp.name,
              mimeType: pp.mimeType,
              bufferView: rp(pp.bufferView)
            }))),
            Lp = null !== (jp = (0, Mp.E)(pp)) && void 0 !== jp ? jp : 0;
          return {
            json: pp,
            rootNodes: null !== (qp = null === (Cp = pp.scenes) || void 0 === Cp || null === (ip = Cp[Lp]) || void 0 === ip ? void 0 : ip.nodes) && void 0 !== qp ? qp : [],
            nodes: Rp,
            meshes: Sp,
            materials: yp,
            textures: sp,
            images: Jp
          }
        }(gp, Zp)
      } catch (zp) {
        throw zp instanceof Mp.k ? zp : new Mp.k(`reading the GLB failed: ${zp instanceof Error?zp.message:String(zp)}`)
      }
    }
    async function Wp(pp, op) {
      var gp, Zp;
      const Tp = pp.draco;
      if (!Tp) throw new Mp.k("not a Draco primitive");
      let zp;
      try {
        zp = await op(Tp.bufferView.bytes, Tp.attributeIds, Tp.expected)
      } catch (Bp) {
        throw new Mp.k(`Draco decoding failed: ${Bp instanceof Error?Bp.message:String(Bp)}`)
      }
      const {
        vertices: Op,
        indices: Dp,
        components: ap
      } = Tp.expected;
      if (zp.totalVertices !== Op || (null !== (gp = null === (Zp = zp.indices) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0) !== Dp || zp.attributes.some((pp => pp.size !== ap[pp.kind] || pp.data.length !== Op * pp.size))) throw new Mp.k("Draco decoding gave other counts than the accessors declare");
      for (const Ip of zp.attributes) {
        const pp = Tp.normalized[Ip.kind];
        void 0 !== pp && (Ip.normalized = pp)
      }
      return zp
    }
    const cp = new WeakMap;

    function Gp(pp, op) {
      var gp;
      const Zp = null !== (gp = cp.get(pp)) && void 0 !== gp ? gp : op(pp);
      return cp.set(pp, Zp), Zp
    }

    function wp(pp) {
      const op = pp.bufferView,
        gp = 5125 === pp.componentType ? Uint32Array : Uint16Array,
        Zp = op.bytes.buffer,
        Tp = op.bytes.byteOffset + (pp.byteOffset || 0);
      return Tp % gp.BYTES_PER_ELEMENT !== 0 ? new gp(Zp.slice(Tp, Tp + pp.count * gp.BYTES_PER_ELEMENT), 0) : new gp(Zp, Tp, pp.count)
    }

    function Pp(pp, op) {
      if (pp.min && pp.max) return [new Float64Array(pp.min), new Float64Array(pp.max)];
      const gp = op.find((pp => {
          let {
            kind: op
          } = pp;
          return "position" === op
        })),
        Zp = gp ? (0, kp.i)(gp, pp.count) : new Float32Array(0);
      return (0, kp.r)(Zp.length / 3, ((pp, op) => Zp[3 * pp + op]))
    }

    function Hp(pp) {
      const op = pp.attributes.map((pp => {
          var op, gp;
          let {
            kind: Zp,
            accessor: Tp
          } = pp;
          const {
            bufferView: zp,
            numComponents: Op
          } = Tp;
          if (!zp) {
            return {
              kind: Zp,
              data: Gp(Tp, (() => new Float32Array(Op * Tp.count))),
              offset: 0,
              stride: 4 * Op,
              components: Op,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Dp = null !== (op = zp.byteStride) && void 0 !== op ? op : Op * Mp.c[Tp.componentType];
          return {
            kind: Zp,
            data: zp.bytes,
            offset: null !== (gp = Tp.byteOffset) && void 0 !== gp ? gp : 0,
            stride: Dp,
            components: Op,
            glType: Tp.componentType,
            isNormalized: Tp.normalized
          }
        })),
        gp = pp.indices,
        Zp = gp && Gp(gp, wp),
        Tp = pp.position;
      return new kp.f(op, Zp, Tp.count, ...Pp(Tp, op))
    }
    const Yp = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function xp(pp, op) {
      const gp = op.attributes.map((pp => {
        let {
          kind: op,
          data: gp,
          size: Zp,
          byteOffset: Tp,
          byteStride: zp,
          normalized: Op
        } = pp;
        return {
          kind: op,
          data: gp,
          offset: Tp,
          stride: zp,
          components: Zp,
          glType: 5120 + Yp.indexOf(gp.constructor),
          isNormalized: Op
        }
      }));
      return new kp.f(gp, op.indices, op.totalVertices, ...Pp(pp.position, gp))
    }

    function Qp(pp) {
      const op = pp.lastIndexOf("/");
      return op < 0 ? pp : pp.substring(op + 1)
    }

    function Ep(pp) {
      const op = pp.lastIndexOf("/");
      return op < 0 ? "" : pp.substring(0, op + 1)
    }

    function hp(pp) {
      return pp.name || `node${pp.index}`
    }
    const tp = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ep = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      fp = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Kp(pp) {
      var op, gp, Zp, Tp;
      const zp = null !== (op = pp.minFilter) && void 0 !== op ? op : 9987;
      return 9729 === (null !== (gp = pp.magFilter) && void 0 !== gp ? gp : 9729) ? null !== (Zp = ep[zp]) && void 0 !== Zp ? Zp : 3 : null !== (Tp = fp[zp]) && void 0 !== Tp ? Tp : 4
    }
    const Np = {
      33071: 0,
      33648: 2
    };

    function po(pp) {
      var op;
      return null !== (op = Np[null !== pp && void 0 !== pp ? pp : 10497]) && void 0 !== op ? op : 1
    }

    function oo(pp) {
      return 9728 === pp.minFilter || 9729 === pp.minFilter
    }

    function go(pp) {
      var op, gp, Zp;
      const Tp = Float64Array.from(null !== (op = pp.scale) && void 0 !== op ? op : [1, 1, 1]);
      return pp.hasCamera && (Tp[0] = -1), {
        translation: Float64Array.from(null !== (gp = pp.translation) && void 0 !== gp ? gp : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Zp = pp.rotation) && void 0 !== Zp ? Zp : [0, 0, 0, 1]),
        scale: Tp
      }
    }

    function Zo(pp, op) {
      let {
        translation: gp,
        rotation: Zp,
        scale: Tp
      } = pp;
      const zp = new Float32Array(16);
      return (0, Lp.c)(Tp, 0, Zp, 0, gp, 0, zp), op && (0, Lp.i)(zp, op, 0, zp), zp
    }
    class To {
      constructor(pp, op, gp, Zp) {
        this.model = pp, this.decode = op, this.fileInfo = gp, this.uniqueRootUrl = Zp, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Tp = new Set,
          zp = (op, gp) => {
            const Zp = pp.nodes[op];
            if (this.parents.has(Zp)) throw new Mp.k(`/nodes/${op}: Invalid recursive node hierarchy`);
            this.parents.set(Zp, gp);
            const Op = null === Zp.mesh ? [] : pp.meshes[Zp.mesh].primitives,
              Dp = Op.map((pp => {
                const op = Op.length > 1;
                return {
                  name: op ? `${hp(Zp)}_primitive${pp.index}` : hp(Zp),
                  node: Zp,
                  primitive: pp,
                  part: op,
                  geometry: null
                }
              }));
            this.uses.set(Zp, Dp);
            const ap = null !== Zp.mesh && Tp.has(Zp.mesh);
            Tp.add(Zp.mesh), this.own.set(Zp, ap ? [] : Dp);
            for (const pp of Zp.children) zp(pp, Zp)
          };
        for (const Op of pp.rootNodes) zp(Op, null);
        this.primitives = pp.nodes.flatMap((pp => {
          var op;
          return null !== (op = this.own.get(pp)) && void 0 !== op ? op : []
        }))
      }
      decodeGeometries() {
        const pp = new Map;
        return Promise.all(this.primitives.map((async op => {
          const {
            primitive: gp
          } = op, Zp = gp.draco;
          let Tp = Zp ? pp.get(Zp.bufferView.index) : Promise.resolve(Hp(gp));
          Tp || (Tp = Wp(gp, this.decode).then((pp => xp(gp, pp))), pp.set(Zp.bufferView.index, Tp)), op.geometry = await Tp
        })))
      }
      parentOf(pp) {
        var op;
        return null !== (op = this.parents.get(pp)) && void 0 !== op ? op : null
      }
      meshesUnder(pp) {
        const op = this.model.nodes.filter((pp => this.uses.has(pp)));
        for (const Zp of op) {
          const op = this.uses.get(Zp),
            gp = op.find((op => op.name === pp));
          if (gp) return 1 === op.length ? this.subtree(Zp) : this.own.get(Zp).includes(gp) ? [gp] : []
        }
        const gp = op.find((op => 1 !== this.uses.get(op).length && hp(op) === pp));
        return gp ? this.subtree(gp) : null
      }
      subtree(pp) {
        return [...this.own.get(pp), ...pp.children.flatMap((pp => this.subtree(this.model.nodes[pp])))]
      }
      worldMatrix(pp, op, gp) {
        let Zp = Zo(go(op ? tp : {}), null);
        const Tp = [];
        for (let Op = pp.part ? pp.node : this.parentOf(pp.node); Op; Op = this.parentOf(Op)) Tp.unshift(Op);
        for (const Op of Tp) Zp = Zo(go(Op), Zp);
        const zp = go(pp.part ? {} : pp.node);
        return void 0 !== gp && zp.scale.fill(gp), Zo(zp, Zp)
      }
      floats(pp) {
        const {
          vertexAttributes: op,
          vertexCount: gp
        } = pp.geometry;
        return new Map(op.map((pp => [pp.kind, (0, kp.i)(pp, gp)])))
      }
      imageUrl(pp) {
        return function(pp, op, gp) {
          let {
            name: Zp
          } = op;
          return `data:${pp}${Zp}#image${gp}`
        }(this.uniqueRootUrl, this.fileInfo, pp)
      }
      textureDesc(pp, op) {
        var gp;
        let {
          texture: Zp,
          transform: Tp
        } = pp;
        const {
          sampler: zp,
          image: Op
        } = this.model.textures[Zp], {
          bufferView: Dp,
          mimeType: ap,
          name: Bp
        } = this.model.images[Op], Ip = Tp && {
          ...Tp.offset ? {
            uOffset: Tp.offset[0],
            vOffset: Tp.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Tp.rotation ? {
            wAng: -Tp.rotation
          } : {},
          ...Tp.scale ? {
            uScale: Tp.scale[0],
            vScale: Tp.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Op),
          noMipmap: oo(zp),
          invertY: !1,
          samplingMode: Kp(zp),
          data: {
            bytes: Dp.bytes,
            mimeType: ap,
            label: Bp,
            context: `/textures/${Zp}`
          },
          sets: {
            wrapU: po(zp.wrapS),
            wrapV: po(zp.wrapT),
            ...Ip,
            coordinatesIndex: null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.texCoord) && void 0 !== gp ? gp : 0,
            hasAlpha: op
          }
        }
      }
    }
    async function zo(pp, op, gp, Zp, Tp, zp) {
      let Op = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Dp = function(pp, op, gp) {
          return "string" !== typeof op ? {
            url: "",
            rootUrl: pp,
            name: gp()
          } : op ? op.startsWith("data:") ? {
            url: op,
            rootUrl: pp,
            name: ""
          } : pp ? {
            url: pp + op,
            rootUrl: pp,
            name: op
          } : {
            url: op,
            rootUrl: Ep(op),
            name: Qp(op)
          } : {
            url: pp,
            rootUrl: Ep(pp),
            name: Qp(pp)
          }
        }(gp, pp, Tp),
        ap = {};
      op.addPendingData(ap);
      try {
        const gp = mp(await async function(pp, op) {
            return "string" !== typeof op ? op : pp.url.startsWith("data:") ? (0, Mp.x)(pp.url) : await (0, Mp.A)(pp.url)
          }(Dp, pp)),
          ap = new To(gp, Zp, Dp, function(pp, op) {
            let {
              rootUrl: gp,
              name: Zp
            } = pp;
            return !gp.startsWith("file:") && Zp ? gp : `${gp}${op()}/`
          }(Dp, Tp));
        return await zp(ap), op.importedMeshesFiles && (op.loadingPluginName = "jW", Op && op.importedMeshesFiles.push(Dp.url)), ap
      } finally {
        op.removePendingData(ap)
      }
    }
    var Oo = gp(43881),
      Do = gp(43786),
      ao = gp(44139);

    function Bo(pp) {
      if (null === pp || void 0 === pp || !pp.min || !pp.max) return null;
      const [op, gp, Zp] = pp.min, [Tp, zp, Op] = pp.max, {
        BoundingInfo: Dp,
        Gy: ap
      } = (0, Oo.b)();
      return new Dp(new ap(op, gp, Zp), new ap(Tp, zp, Op))
    }

    function Io(pp) {
      (0, Do.g)(pp) || (pp.geometry && pp.geometry.useBoundingInfoFromGeometry ? pp._updateBoundingInfo() : pp.refreshBoundingInfo(!0, !0))
    }
    class bo {
      constructor(pp, op) {
        this.ip = pp, this.decode = op, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(pp) {
        let op = this.viewData.get(pp.index);
        return op || (op = this.bufferData.then((() => pp.bytes)), this.viewData.set(pp.index, op)), op
      }
      viewBuffer(pp) {
        let op = this.viewBuffers.get(pp.index);
        return op || (op = this.viewBytes(pp).then((pp => new((0, Oo.b)().Tl)(this.ip.kU(), pp, !1))), this.viewBuffers.set(pp.index, op)), op
      }
      vertexBuffer(pp, op) {
        const {
          kind: gp,
          data: Zp
        } = op, Tp = `${pp.index}:${gp}`;
        let zp = this.vertexBuffers.get(Tp);
        if (!zp) {
          const Op = pp.bufferView;
          zp = Op ? this.viewBuffer(Op).then((pp => this.layoutVertexBuffer(pp, op))) : Promise.resolve(Zp).then((pp => new((0, Oo.b)().VertexBuffer)(this.ip.kU(), pp, gp, !1))), this.vertexBuffers.set(Tp, zp)
        }
        return zp
      }
      layoutVertexBuffer(pp, op) {
        let {
          kind: gp,
          offset: Zp,
          stride: Tp,
          components: zp,
          glType: Op,
          isNormalized: Dp
        } = op;
        const ap = this.ip.kU();
        return new((0, Oo.b)().VertexBuffer)(ap, pp, gp, !1, void 0, Tp, void 0, Zp, zp, Op, Dp, !0, void 0, !0)
      }
      load(pp, op, gp) {
        const Zp = (0, Do.g)(gp),
          Tp = pp => {
            Zp || (gp._delayInfo = gp._delayInfo || [], -1 === gp._delayInfo.indexOf(pp) && gp._delayInfo.push(pp))
          },
          zp = op.draco;
        if (zp) {
          for (const pp in zp.attributeIds) Tp(pp);
          let Op = this.dracoGeometry.get(zp.bufferView.index);
          return Op || (Op = this.viewBytes(zp.bufferView).then((async () => {
            let Tp;
            try {
              Tp = await Wp(op, this.decode)
            } catch (ap) {
              throw new Mp.k(`${pp}: ${ap instanceof Error?ap.message:String(ap)}`)
            }
            const zp = xp(op, Tp);
            if (Zp) return zp;
            const Op = Bo(op.position),
              Dp = new((0, Oo.b)().MirroredGeometry)(gp.name, this.ip);
            Op && (Dp._boundingInfo = Op, Dp.useBoundingInfoFromGeometry = !0), zp.indexData && Dp.setIndices(zp.indexData);
            for (const pp of zp.vertexAttributes) Dp.setVerticesBuffer(this.layoutVertexBuffer(pp.data, pp), zp.vertexCount);
            return Dp.link(zp), Dp
          })), this.dracoGeometry.set(zp.bufferView.index, Op)), Op
        }
        const Op = [],
          Dp = Hp(op);
        if (Zp) return gp.isUnIndexed = !Dp.indexData, gp.hasVertexAlpha = (0, ao.f)(op), Promise.resolve(Dp);
        const ap = new((0, Oo.b)().MirroredGeometry)(gp.name, this.ip),
          {
            indexData: Bp
          } = Dp;
        Bp ? Op.push(this.viewBytes(op.indices.bufferView).then((() => {
          ap.setIndices(Bp)
        }))) : gp.isUnIndexed = !0;
        for (const [Ip, {
            kind: lp,
            accessor: bp
          }] of op.attributes.entries()) Tp(lp), Op.push(this.vertexBuffer(bp, Dp.vertexAttributes[Ip]).then((pp => {
          if ("position" === pp.getKind()) {
            const pp = Bo(bp);
            pp && (ap._boundingInfo = pp, ap.useBoundingInfoFromGeometry = !0)
          }
          ap.setVerticesBuffer(pp, Dp.vertexCount)
        })));
        return (0, ao.f)(op) && (gp.hasVertexAlpha = !0), Promise.all(Op).then((() => (ap.link(Dp), ap)))
      }
    }
    var jo, qo = gp(43715),
      Co = gp(42747),
      io = gp(44050),
      Uo = gp(43640),
      ro = gp(43698),
      Vo = gp(3329),
      vo = gp(43675);

    function So(pp, op) {
      pp.metadata = pp.metadata || {};
      const gp = pp._internalMetadata = pp._internalMetadata || {},
        Zp = gp.jW = gp.jW || {};
      (Zp.pointers = Zp.pointers || []).push(op)
    }

    function Ro(pp, op) {
      if (op && Object.keys(op).length > 0) {
        const gp = pp.metadata = pp.metadata || {};
        (gp.jW = gp.jW || {}).extras = op
      }
    }

    function Fo(pp, op) {
      op.position = pp.translation ? Co.j.FromArray(pp.translation) : Co.j.Zero(), op.rotationQuaternion = pp.rotation ? Co.d.FromArray(pp.rotation) : Co.d.Identity(), op.Al = pp.scale ? Co.j.FromArray(pp.scale) : Co.j.One()
    }
    class Ao {
      constructor(pp, op) {
        if (this.ip = pp, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, op) {
          const op = pp.kU(),
            gp = pp.NK.add((() => {
              this.dispose()
            })),
            Zp = op.Ugp.add((() => {
              for (const pp of [...this.geometries, ...this.meshes, ...this.textures]) pp._rebuild()
            }));
          this.release = () => {
            pp.NK.remove(gp), op.Ugp.remove(Zp)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const pp of this.meshes) this.ip.Vgp(pp);
          for (const pp of this.materials) this.ip.addMaterial(pp);
          for (const pp of this.geometries) this.ip.addGeometry(pp);
          for (const pp of this.transformNodes) this.ip.addTransformNode(pp);
          for (const pp of this.textures) this.ip.addTexture(pp)
        }
      }
      dispose() {
        var pp;
        for (const op of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const pp of op.slice()) pp.dispose();
          op.length = 0
        }
        null === (pp = this.release) || void 0 === pp || pp.call(this), this.release = null
      }
    }
    class yo {
      constructor(pp, op, gp, Zp, Tp, zp, Op) {
        this.asset = pp, this.ip = op, this.tree = gp, this.geometryData = Tp, this.materials = zp, this.lite = Op, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Zp ? gp : null
      }
      create(pp) {
        if (this.lite) return pp();
        const op = this.ip;
        op._blockEntityCollection = !!this.container;
        try {
          const op = pp();
          return this.container && (op._parentContainer = this.container), op
        } finally {
          op._blockEntityCollection = !1
        }
      }
      node(pp, op) {
        return this.create((() => this.lite ? op ? (0, io.c)(this.lite, pp) : (0, io.i)(this.lite, pp) : op ? new((0, Oo.b)().Mesh)(pp, this.ip) : new((0, Oo.b)().TransformNode)(pp, this.ip)))
      }
      async load() {
        var pp;
        this.asset.model.json.nodes && this.createRoot();
        const op = this.lite ? null : this.ip,
          gp = null !== (pp = null === op || void 0 === op ? void 0 : op.blockMaterialDirtyMechanism) && void 0 !== pp && pp;
        let Zp;
        op && (op.blockMaterialDirtyMechanism = !0);
        try {
          Zp = this.loadScene()
        } finally {
          null === op || void 0 === op || op._forceBlockMaterialDirtyMechanism(gp)
        }
        await Zp;
        const {
          root: Tp,
          tree: zp
        } = this;
        Tp && (Tp.dF(!0), zp.meshes.push(Tp), zp.rootNodes.push(Tp));
        for (const Dp of this.asset.model.nodes) {
          const pp = this.nodeObjects.get(Dp.index);
          pp && ["TransformNode", "LiteNode"].includes(pp.getClassName()) && zp.transformNodes.push(pp);
          for (const op of null !== (Op = this.nodePrimitives.get(Dp.index)) && void 0 !== Op ? Op : []) {
            var Op;
            zp.meshes.push(op);
            const pp = op.geometry;
            pp && !zp.geometries.includes(pp) && zp.geometries.push(pp)
          }
        }
      }
      createRoot() {
        const pp = this.node("__root__", !0);
        this.root = pp, pp.dF(!1), this.ip.useRightHandedSystem || Fo(tp, pp)
      }
      loadScene() {
        const pp = [];
        for (const op of this.asset.model.rootNodes) pp.push(this.loadNode(this.asset.model.nodes[op], (pp => {
          pp.parent = this.root
        })));
        return pp.push(Promise.resolve()), Promise.all(pp).then((() => {}))
      }
      loadNode(pp, op) {
        const gp = `/nodes/${pp.index}`,
          Zp = [],
          Tp = Tp => {
            if (So(Tp, gp), Fo(pp, Tp), pp.hasCamera && !this.ip.useRightHandedSystem) {
              const {
                Al: pp
              } = Tp;
              pp.set(-1, pp.y, pp.z)
            }
            for (const op of pp.children) Zp.push(this.loadNode(this.asset.model.nodes[op], (pp => {
              pp.parent = Tp
            })));
            (gp => {
              Ro(gp, pp.extras), op(gp)
            })(Tp)
          };
        if (null === pp.mesh) {
          const op = this.node(hp(pp), !1);
          this.nodeObjects.set(pp.index, op), Tp(op)
        } else {
          const op = this.asset.model.meshes[pp.mesh];
          Zp.push(this.loadMesh(`/meshes/${op.index}`, pp, op, Tp))
        }
        return Promise.all(Zp).then((() => {
          for (const gp of null !== (op = this.nodePrimitives.get(pp.index)) && void 0 !== op ? op : []) {
            var op;
            Io(gp)
          }
          return this.nodeObjects.get(pp.index)
        }))
      }
      loadMesh(pp, op, gp, Zp) {
        const Tp = [],
          zp = hp(op);
        if (1 === gp.primitives.length) {
          const Zp = gp.primitives[0];
          Tp.push(this.loadPrimitive(`${pp}/primitives/${Zp.index}`, zp, Zp, (pp => {
            this.nodeObjects.set(op.index, pp), this.nodePrimitives.set(op.index, [pp])
          })))
        } else {
          const Zp = this.node(zp, !1);
          this.nodeObjects.set(op.index, Zp);
          const Op = [];
          this.nodePrimitives.set(op.index, Op);
          for (const op of gp.primitives) Tp.push(this.loadPrimitive(`${pp}/primitives/${op.index}`, `${zp}_primitive${op.index}`, op, (pp => {
            pp.parent = Zp, Op.push(pp)
          })))
        }
        const Op = this.nodeObjects.get(op.index);
        return Zp(Op), Promise.all(Tp).then((() => Op))
      }
      loadPrimitive(pp, op, gp, Zp) {
        const Tp = [],
          zp = this.node(op, !0);
        if (zp.sideOrientation = this.ip.useRightHandedSystem ? Uo.e.CounterClockWiseSideOrientation : Uo.e.ClockWiseSideOrientation, Tp.push(this.geometryData.load(pp, gp, zp).then((pp => {
            if ((0, Do.g)(zp)) {
              var op, gp;
              const Zp = pp;
              zp.replaceModel(Zp, Int32Array.of(0, null !== (op = null === (gp = Zp.indexData) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : Zp.vertexCount, 0, Zp.vertexCount))
            } else this.create((() => (pp.applyToMesh(zp), pp)))
          }))), this.materials) {
          const pp = 0 === gp.mode ? Uo.e.PointListDrawMode : Uo.e.TriangleFillMode,
            op = null === gp.material ? null : this.asset.model.materials[gp.material];
          Tp.push(this.loadMaterial(op, pp, (pp => {
            zp.material = pp
          })))
        }
        return So(zp, pp), Zp(zp), Promise.all(Tp).then((() => zp))
      }
      loadMaterial(pp, op, gp) {
        var Zp;
        const Tp = `${null!==(Zp=null===pp||void 0===pp?void 0:pp.index)&&void 0!==Zp?Zp:"default"}:${op}`;
        let zp = this.materialData.get(Tp);
        return zp || (zp = this.createMaterial(pp, op), this.materialData.set(Tp, zp)), gp(zp.material), zp.promise
      }
      createMaterial(pp, op) {
        const gp = pp ? pp.name || `material${pp.index}` : "__GLTFLoader._default",
          {
            style: Zp,
            unlit: Tp
          } = this.materials;
        let zp;
        const Op = this.create((() => {
          const Op = (0, vo.b)({
            name: gp,
            ip: this.ip,
            sets: {
              ...(0, ao.b)(this.asset, pp, Zp, Tp),
              fillMode: op
            },
            unrendered: !0
          });
          return zp = Op.model, Op.mirror
        }));
        let Dp = Promise.resolve();
        if (pp) {
          const op = `/materials/${pp.index}`,
            Zp = zp.diffuseTexture;
          if (Zp && !Zp.mirror) Dp = new Promise((pp => setTimeout(pp)));
          else if (Zp) {
            const Tp = Zp.mirror;
            Tp._parentContainer = this.container, Tp.name = `${gp} (Base Color)`, So(Tp, `${op}${pp.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Tp), Dp = (0, ro.l)(Zp)
          }
          Ro(Op, pp.extras), So(Op, op)
        }
        return this.tree.materials.push(Op), {
          material: Op,
          promise: Dp
        }
      }
    }

    function so() {
      qo.d.dracoDecodes = Sp.decodes, qo.d.dracoWorkersStarted = Sp.workersStarted, qo.d.dracoMostWorkers = Sp.mostWorkers
    }
    async function Jo(pp, op, gp, Tp, zp) {
      try {
        return await async function(pp, op, gp, Tp, zp, Op) {
          var Dp;
          let ap;
          const Bp = null === (Dp = (0, Vo.g)()) || void 0 === Dp ? void 0 : Dp.sl,
            Ip = null !== Bp && void 0 !== Bp && Bp.pL && op === Bp.rK() ? Bp : null,
            lp = zp && !Ip;
          return await zo(pp, op, gp, Tp, Zp.c, (pp => (ap = new Ao(op, lp), new yo(pp, op, ap, lp, new bo(op, Tp), Op, Ip).load())), !zp), ap
        }(pp, op, gp, Jp, Tp, zp)
      } finally {
        so()
      }
    }
    async function Lo(pp, op, gp, Tp) {
      try {
        return await zo(pp, op, gp, Jp, Zp.c, (pp => Tp(pp, new bo(op, Jp))))
      } finally {
        so()
      }
    }
    jo = Dp, Up || (Up = {
      scriptUrl: new URL(jo.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(jo.wasmBinaryUrl, location.href).href
    })
  },
  40553: pp => {
    pp.exports = function(pp, op, gp, Zp) {
      var Tp = self || window;
      try {
        try {
          var zp;
          try {
            zp = new Tp.Blob([pp])
          } catch (Bp) {
            (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
          }
          var Op = Tp.URL || Tp.webkitURL,
            Dp = Op.createObjectURL(zp),
            ap = new Tp[op](Dp, gp);
          return Op.revokeObjectURL(Dp), ap
        } catch (Bp) {
          return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
        }
      } catch (Bp) {
        if (!Zp) throw Error("Inline worker is not supported");
        return new Tp[op](Zp, gp)
      }
    }
  },
  65181: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  65179: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);