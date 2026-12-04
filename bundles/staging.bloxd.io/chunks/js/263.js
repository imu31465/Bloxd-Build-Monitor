export const id = 263;
export const ids = [263];
export const modules = {
  56440: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      loadGlbAsset: () => pM,
      loadGlbTree: () => SM
    });
    var Ps = qs(40945),
      as = qs(830),
      Ys = qs(1484);

    function bs(ss) {
      return (0, as.isDiscordClient)() ? `https://${Ys.b.discordDomain}/${ss.href}` : ss.href
    }
    const gs = {
      scriptUrl: bs(new qs.U(qs(56445))),
      wasmBinaryUrl: bs(new qs.U(qs(56450)))
    };
    var vs = qs(2797),
      Fs = qs(38639),
      zs = qs.n(Fs);

    function Xs() {
      return zs()('(()=>{class ss extends Error{}function Ms(Ms,qs){const Ps=Ms._malloc(qs);if(0===Ps)throw new ss(`Draco: the decoder\'s heap refused ${qs} bytes`);return Ps}function qs(qs,Ps,as,Ys){let bs=null,gs=null,vs=null;try{bs=new qs.Decoder,gs=new qs.DecoderBuffer,gs.Init(Ps,Ps.byteLength);let Fs=0;const zs=bs.GetEncodedGeometryType(gs);if(zs===qs.TRIANGULAR_MESH){const Ms=new qs.Mesh;vs=Ms;const Ps=bs.DecodeBufferToMesh(gs,Ms);if(!Ps.ok()||0===Ms.ptr)throw new ss(Ps.error_msg());Fs=3*Ms.num_faces()}else{if(zs!==qs.POINT_CLOUD)throw new ss(`Draco: Cannot decode invalid geometry type ${zs}`);{const Ms=new qs.PointCloud;vs=Ms;const Ps=bs.DecodeBufferToPointCloud(gs,Ms);if(!Ps.ok()||!Ms.ptr)throw new ss(Ps.error_msg())}}const Xs=vs.num_points();if(Xs!==Ys.vertices||Fs!==Ys.indices)throw new ss(`Draco: decoded ${Xs} vertices and ${Fs} indices, the accessors declare ${Ys.vertices} and ${Ys.indices}`);const ds=function(ss){return{[ss.DT_FLOAT32]:Float32Array,[ss.DT_INT8]:Int8Array,[ss.DT_INT16]:Int16Array,[ss.DT_INT32]:Int32Array,[ss.DT_UINT8]:Uint8Array,[ss.DT_UINT16]:Uint16Array,[ss.DT_UINT32]:Uint32Array}}(qs),os=[];for(const Ms of Object.keys(as)){const qs=as[Ms],Ps=Ys.components[Ms],gs=bs.GetAttributeByUniqueId(vs,qs);if(!gs||0===gs.ptr)throw new ss(`Draco: no attribute with id ${qs} (${Ms})`);const Fs=gs.data_type();if(!ds[Fs])throw new ss(`Draco: Cannot decode invalid data type ${Fs}`);if(gs.num_components()!==Ps)throw new ss(`Draco: ${Ms} decodes to ${gs.num_components()} components, its accessor declares ${Ps}`);os.push([Ms,gs,ds[Fs]])}let Bs=null;if(zs===qs.TRIANGULAR_MESH){const ss=4*Fs,Ps=Ms(qs,ss);try{bs.GetTrianglesUInt32Array(vs,ss,Ps),Bs=new Uint32Array(Fs),Bs.set(new Uint32Array(qs.HEAPF32.buffer,Ps,Fs))}finally{qs._free(Ps)}}const Os=[];for(const[ss,Ps,as]of os){const Ys=Ps.num_components(),gs=Xs*Ys,Fs=gs*as.BYTES_PER_ELEMENT,zs=Ms(qs,Fs);try{bs.GetAttributeDataArrayForAllPoints(vs,Ps,Ps.data_type(),Fs,zs),Os.push({kind:ss,data:new as(qs.HEAPF32.buffer,zs,gs).slice(),size:Ys,byteOffset:Ps.byte_offset(),byteStride:Ps.byte_stride(),normalized:Ps.normalized()})}finally{qs._free(zs)}}return{indices:Bs,attributes:Os,totalVertices:Xs}}finally{vs&&qs.destroy(vs),gs&&qs.destroy(gs),bs&&qs.destroy(bs)}}const Ps=self;let as=null;self.onmessage=ss=>{let{data:Ms}=ss;if("init"===Ms.id){try{importScripts(Ms.url),as=DracoDecoderModule({wasmBinary:Ms.wasmBinary}),Ps.postMessage({id:"initDone"})}catch(Fs){Ps.postMessage({id:"initError",message:Fs instanceof Error?Fs.message:String(Fs)})}return}const{seq:Ys,data:bs,attributeIds:gs,expected:vs}=Ms;as?as.then((ss=>{try{const Ms=qs(ss,bs,gs,vs),as=Ms.attributes.map((ss=>ss.data.buffer));Ms.indices&&as.push(Ms.indices.buffer),Ps.postMessage({id:"decoded",seq:Ys,...Ms},as)}catch(Fs){Ps.postMessage({id:"decodeError",seq:Ys,message:Fs instanceof Error?Fs.message:String(Fs)})}}),(ss=>{Ps.postMessage({id:"decodeError",seq:Ys,message:ss instanceof Error?ss.message:String(ss)})})):Ps.postMessage({id:"decodeError",seq:Ys,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, qs.p + "dracoDecode.worker.965d094a.worker.js")
    }
    var ds = qs(90),
      os = qs(5729),
      Bs = qs(1003);
    const Os = 2;
    const is = 1e3;
    let Ds = null,
      ts = null;
    const Gs = [],
      Zs = [];
    let Us = 0;
    const Qs = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Ws = null;

    function Es() {
      if (!Ds) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ss,
        wasmBinaryUrl: Ms
      } = Ds;
      return ts ??= (0, vs.G)(Ms), ts.catch((() => {
        ts = null
      })), Qs.workersStarted++, Promise.all([ts, (0, Bs.r)()]).then((Ms => {
        let [qs] = Ms;
        return new Promise(((Ms, Ps) => {
          const as = new Xs;
          as.onerror = ss => {
            as.onmessage = null, as.onerror = null, as.terminate(), Ps(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
          }, as.onmessage = ss => {
            let {
              data: qs
            } = ss;
            as.onmessage = null, as.onerror = null, "initDone" === qs.id ? Ms(as) : (as.terminate(), Ps(new Error(`Draco: ${"initError"===qs.id?qs.message:"the worker did not start"}`)))
          };
          const Ys = qs.slice().buffer,
            bs = {
              id: "init",
              url: ss,
              wasmBinary: Ys
            };
          as.postMessage(bs, [Ys])
        }))
      }))
    }

    function cs(ss) {
      const Ms = Gs.indexOf(ss); - 1 !== Ms && Gs.splice(Ms, 1);
      const qs = Zs.shift();
      qs && ps(qs)
    }

    function Ss(ss, Ms) {
      ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
      ss.worker.then((qs => {
        const Ps = Us++;
        qs.onmessage = as => {
          let {
            data: Ys
          } = as;
          if (("decoded" === Ys.id || "decodeError" === Ys.id) && Ys.seq === Ps) {
            if (qs.onmessage = null, qs.onerror = null, "decoded" === Ys.id) return Qs.decodes++, Ms.resolve({
              indices: Ys.indices,
              attributes: Ys.attributes,
              totalVertices: Ys.totalVertices
            }), void(() => {
              const Ms = Zs.shift();
              Ms ? Ss(ss, Ms) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
                const Ms = Gs.indexOf(ss); - 1 !== Ms && Gs.splice(Ms, 1), ss.worker.then((ss => {
                  ss.terminate()
                }))
              }), is))
            })();
            qs.terminate(), Ms.reject(new Error(Ys.message)), cs(ss)
          }
        }, qs.onerror = Ps => {
          qs.onmessage = null, qs.onerror = null, qs.terminate(), Ms.reject(new Error(`Draco: the decode worker failed: ${Ps.message}`)), cs(ss)
        };
        const as = {
          id: "decode",
          seq: Ps,
          data: Ms.data,
          attributeIds: Ms.attributeIds,
          expected: Ms.expected
        };
        qs.postMessage(as, [Ms.data.buffer])
      }), (qs => {
        Ms.reject(qs instanceof Error ? qs : new Error(String(qs))), cs(ss)
      }))
    }

    function ps(ss) {
      const Ms = Gs.find((ss => !ss.busy));
      if (Ms) Ss(Ms, ss);
      else {
        if (Ws ??= (0, os.g)() ? 1 : function(ss, Ms) {
            const qs = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
            return Ms ? Math.min(qs, Os) : qs
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ds.isMobile)()), Gs.length < Ws) {
          const Ms = {
            worker: Es(),
            busy: !0,
            releaseTimer: null
          };
          return Gs.push(Ms), Qs.mostWorkers = Math.max(Qs.mostWorkers, Gs.length), void Ss(Ms, ss)
        }
        Zs.push(ss)
      }
    }

    function Hs(ss, Ms, qs) {
      return new Promise(((Ps, as) => {
        ps({
          data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
          attributeIds: Ms,
          expected: qs,
          resolve: Ps,
          reject: as
        })
      }))
    }
    var Ks = qs(40378),
      ns = qs(40394),
      Is = qs(36642),
      ks = qs(36638);
    const xs = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Ls(ss) {
      const Ms = (0, ks.h)(ss.byteLength);
      if (Ms) throw new Is.p(Ms);
      const {
        json: qs,
        bin: Ps
      } = (0, Is.B)(ss), as = (0, ks.f)(qs, Ps);
      if (as) throw new Is.p(as);
      try {
        return function(ss, Ms) {
          var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is;
          const Ds = new Map,
            ts = qs => {
              let Ps = Ds.get(qs);
              if (!Ps) {
                var as;
                const Ys = ss.bufferViews[qs],
                  bs = null !== (as = Ys.byteOffset) && void 0 !== as ? as : 0;
                Ps = {
                  index: qs,
                  bytes: Ms.subarray(bs, bs + Ys.byteLength),
                  byteStride: Ys.byteStride
                }, Ds.set(qs, Ps)
              }
              return Ps
            },
            Gs = new Map,
            Zs = Ms => {
              let qs = Gs.get(Ms);
              if (!qs) {
                var Ps;
                const as = ss.accessors[Ms];
                qs = {
                  index: Ms,
                  count: as.count,
                  type: as.type,
                  numComponents: Is.t[as.type],
                  componentType: as.componentType,
                  normalized: null !== (Ps = as.normalized) && void 0 !== Ps && Ps,
                  byteOffset: as.byteOffset,
                  bufferView: void 0 === as.bufferView ? null : ts(as.bufferView),
                  min: as.min,
                  max: as.max
                }, Gs.set(Ms, qs)
              }
              return qs
            },
            Us = null !== (qs = null === (Ps = ss.extensionsUsed) || void 0 === Ps ? void 0 : Ps.includes("KHR_draco_mesh_compression")) && void 0 !== qs && qs,
            Qs = (null !== (as = ss.meshes) && void 0 !== as ? as : []).map(((Ms, qs) => {
              const Ps = Ms.primitives.map(((Ms, qs) => {
                var Ps, as, Ys;
                const bs = Us ? null === (Ps = Ms.extensions) || void 0 === Ps ? void 0 : Ps.KHR_draco_mesh_compression : void 0;
                let gs = null;
                const vs = [];
                if (bs) {
                  const qs = {
                    vertices: ss.accessors[Ms.attributes.POSITION].count,
                    indices: void 0 === Ms.indices ? 0 : ss.accessors[Ms.indices].count,
                    components: {}
                  };
                  gs = {
                    bufferView: ts(bs.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: qs
                  };
                  for (const [Ps, as] of Is.i) {
                    const Ys = bs.attributes[Ps];
                    if (void 0 === Ys) continue;
                    gs.attributeIds[as] = Ys;
                    const vs = Ms.attributes[Ps];
                    var Fs;
                    if (void 0 !== vs) gs.normalized[as] = null !== (Fs = ss.accessors[vs].normalized) && void 0 !== Fs && Fs, qs.components[as] = Is.t[ss.accessors[vs].type]
                  }
                } else
                  for (const [ss, zs] of Is.i) {
                    const qs = Ms.attributes[ss];
                    void 0 !== qs && vs.push({
                      semantic: ss,
                      kind: zs,
                      accessor: Zs(qs)
                    })
                  }
                return {
                  index: qs,
                  mode: null !== (as = Ms.mode) && void 0 !== as ? as : 4,
                  attributes: vs,
                  indices: bs || void 0 === Ms.indices ? null : Zs(Ms.indices),
                  position: void 0 === Ms.attributes.POSITION ? null : Zs(Ms.attributes.POSITION),
                  material: null !== (Ys = Ms.material) && void 0 !== Ys ? Ys : null,
                  draco: gs
                }
              }));
              return {
                index: qs,
                name: Ms.name,
                primitives: Ps,
                extras: Ms.extras
              }
            })),
            Ws = (null !== (Ys = ss.nodes) && void 0 !== Ys ? Ys : []).map(((ss, Ms) => {
              var qs, Ps;
              return {
                index: Ms,
                name: ss.name,
                children: null !== (qs = ss.children) && void 0 !== qs ? qs : [],
                mesh: null !== (Ps = ss.mesh) && void 0 !== Ps ? Ps : null,
                translation: ss.translation,
                rotation: ss.rotation,
                scale: ss.scale,
                hasCamera: void 0 !== ss.camera,
                extras: ss.extras
              }
            })),
            Es = null !== (bs = null === (gs = ss.extensionsUsed) || void 0 === gs ? void 0 : gs.includes("KHR_materials_unlit")) && void 0 !== bs && bs,
            cs = null !== (vs = null === (Fs = ss.extensionsUsed) || void 0 === Fs ? void 0 : Fs.includes("KHR_texture_transform")) && void 0 !== vs && vs,
            Ss = (null !== (zs = ss.materials) && void 0 !== zs ? zs : []).map(((ss, Ms) => {
              var qs, Ps, as, Ys;
              const bs = ss.pbrMetallicRoughness,
                gs = null === bs || void 0 === bs ? void 0 : bs.baseColorTexture;
              return {
                index: Ms,
                name: ss.name,
                extras: ss.extras,
                unlit: Es && void 0 !== (null === (qs = ss.extensions) || void 0 === qs ? void 0 : qs.KHR_materials_unlit),
                pbr: bs ? {
                  baseColorFactor: bs.baseColorFactor,
                  metallicFactor: bs.metallicFactor,
                  roughnessFactor: bs.roughnessFactor
                } : null,
                baseColorTexture: gs ? {
                  texture: gs.index,
                  transform: cs && (null === (Ps = gs.extensions) || void 0 === Ps ? void 0 : Ps.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ss.emissiveFactor,
                alphaMode: null !== (as = ss.alphaMode) && void 0 !== as ? as : "OPAQUE",
                alphaCutoff: ss.alphaCutoff,
                doubleSided: null !== (Ys = ss.doubleSided) && void 0 !== Ys && Ys
              }
            })),
            ps = (null !== (Xs = ss.textures) && void 0 !== Xs ? Xs : []).map(((Ms, qs) => {
              var Ps, as;
              const Ys = void 0 === Ms.sampler ? xs : {
                index: Ms.sampler,
                ...null === (Ps = ss.samplers) || void 0 === Ps ? void 0 : Ps[Ms.sampler]
              };
              return {
                index: qs,
                sampler: {
                  index: Ys.index,
                  magFilter: Ys.magFilter,
                  minFilter: Ys.minFilter,
                  wrapS: Ys.wrapS,
                  wrapT: Ys.wrapT
                },
                image: null !== (as = Ms.source) && void 0 !== as ? as : -1
              }
            })),
            Hs = (null !== (ds = ss.images) && void 0 !== ds ? ds : []).map(((ss, Ms) => ({
              index: Ms,
              name: ss.name,
              mimeType: ss.mimeType,
              bufferView: ts(ss.bufferView)
            }))),
            Ks = null !== (os = (0, Is.A)(ss)) && void 0 !== os ? os : 0;
          return {
            json: ss,
            rootNodes: null !== (Bs = null === (Os = ss.scenes) || void 0 === Os || null === (is = Os[Ks]) || void 0 === is ? void 0 : is.nodes) && void 0 !== Bs ? Bs : [],
            nodes: Ws,
            meshes: Qs,
            materials: Ss,
            textures: ps,
            images: Hs
          }
        }(qs, Ps)
      } catch (Ys) {
        throw Ys instanceof Is.m ? Ys : new Is.m(`reading the GLB failed: ${Ys instanceof Error?Ys.message:String(Ys)}`)
      }
    }
    async function Ts(ss, Ms) {
      var qs, Ps;
      const as = ss.draco;
      if (!as) throw new Is.m("not a Draco primitive");
      let Ys;
      try {
        Ys = await Ms(as.bufferView.bytes, as.attributeIds, as.expected)
      } catch (Fs) {
        throw new Is.m(`Draco decoding failed: ${Fs instanceof Error?Fs.message:String(Fs)}`)
      }
      const {
        vertices: bs,
        indices: gs,
        components: vs
      } = as.expected;
      if (Ys.totalVertices !== bs || (null !== (qs = null === (Ps = Ys.indices) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== qs ? qs : 0) !== gs || Ys.attributes.some((ss => ss.size !== vs[ss.kind] || ss.data.length !== bs * ss.size))) throw new Is.m("Draco decoding gave other counts than the accessors declare");
      for (const zs of Ys.attributes) {
        const ss = as.normalized[zs.kind];
        void 0 !== ss && (zs.normalized = ss)
      }
      return Ys
    }
    const ls = new WeakMap;

    function As(ss, Ms) {
      var qs;
      const Ps = null !== (qs = ls.get(ss)) && void 0 !== qs ? qs : Ms(ss);
      return ls.set(ss, Ps), Ps
    }

    function fs(ss) {
      const Ms = ss.bufferView,
        qs = 5125 === ss.componentType ? Uint32Array : Uint16Array,
        Ps = Ms.bytes.buffer,
        as = Ms.bytes.byteOffset + (ss.byteOffset || 0);
      return as % qs.BYTES_PER_ELEMENT !== 0 ? new qs(Ps.slice(as, as + ss.count * qs.BYTES_PER_ELEMENT), 0) : new qs(Ps, as, ss.count)
    }

    function Rs(ss, Ms) {
      if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
      const qs = Ms.find((ss => {
          let {
            kind: Ms
          } = ss;
          return "position" === Ms
        })),
        Ps = qs ? (0, ns.d)(qs, ss.count) : new Float32Array(0);
      return (0, ns.l)(Ps.length / 3, ((ss, Ms) => Ps[3 * ss + Ms]))
    }

    function ys(ss) {
      const Ms = ss.attributes.map((ss => {
          var Ms, qs;
          let {
            kind: Ps,
            accessor: as
          } = ss;
          const {
            bufferView: Ys,
            numComponents: bs
          } = as;
          if (!Ys) {
            return {
              kind: Ps,
              data: As(as, (() => new Float32Array(bs * as.count))),
              offset: 0,
              stride: 4 * bs,
              components: bs,
              glType: 5126,
              isNormalized: !1
            }
          }
          const gs = null !== (Ms = Ys.byteStride) && void 0 !== Ms ? Ms : bs * Is.e[as.componentType];
          return {
            kind: Ps,
            data: Ys.bytes,
            offset: null !== (qs = as.byteOffset) && void 0 !== qs ? qs : 0,
            stride: gs,
            components: bs,
            glType: as.componentType,
            isNormalized: as.normalized
          }
        })),
        qs = ss.indices,
        Ps = qs && As(qs, fs),
        as = ss.position;
      return new ns.c(Ms, Ps, as.count, ...Rs(as, Ms))
    }
    const Cs = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function es(ss, Ms) {
      const qs = Ms.attributes.map((ss => {
        let {
          kind: Ms,
          data: qs,
          size: Ps,
          byteOffset: as,
          byteStride: Ys,
          normalized: bs
        } = ss;
        return {
          kind: Ms,
          data: qs,
          offset: as,
          stride: Ys,
          components: Ps,
          glType: 5120 + Cs.indexOf(qs.constructor),
          isNormalized: bs
        }
      }));
      return new ns.c(qs, Ms.indices, Ms.totalVertices, ...Rs(ss.position, qs))
    }

    function hs(ss) {
      const Ms = ss.lastIndexOf("/");
      return Ms < 0 ? ss : ss.substring(Ms + 1)
    }

    function Ns(ss) {
      const Ms = ss.lastIndexOf("/");
      return Ms < 0 ? "" : ss.substring(0, Ms + 1)
    }

    function us(ss) {
      return ss.name || `node${ss.index}`
    }
    const Vs = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ws = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      rs = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function ms(ss) {
      var Ms, qs, Ps, as;
      const Ys = null !== (Ms = ss.minFilter) && void 0 !== Ms ? Ms : 9987;
      return 9729 === (null !== (qs = ss.magFilter) && void 0 !== qs ? qs : 9729) ? null !== (Ps = ws[Ys]) && void 0 !== Ps ? Ps : 3 : null !== (as = rs[Ys]) && void 0 !== as ? as : 4
    }
    const sM = {
      33071: 0,
      33648: 2
    };

    function MM(ss) {
      var Ms;
      return null !== (Ms = sM[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== Ms ? Ms : 1
    }

    function qM(ss) {
      return 9728 === ss.minFilter || 9729 === ss.minFilter
    }

    function PM(ss) {
      var Ms, qs, Ps;
      const as = Float64Array.from(null !== (Ms = ss.scale) && void 0 !== Ms ? Ms : [1, 1, 1]);
      return ss.hasCamera && (as[0] = -1), {
        translation: Float64Array.from(null !== (qs = ss.translation) && void 0 !== qs ? qs : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Ps = ss.rotation) && void 0 !== Ps ? Ps : [0, 0, 0, 1]),
        scale: as
      }
    }

    function aM(ss, Ms) {
      let {
        translation: qs,
        rotation: Ps,
        scale: as
      } = ss;
      const Ys = new Float32Array(16);
      return (0, Ks.e)(as, 0, Ps, 0, qs, 0, Ys), Ms && (0, Ks.m)(Ys, Ms, 0, Ys), Ys
    }
    class YM {
      constructor(ss, Ms, qs, Ps) {
        this.model = ss, this.decode = Ms, this.fileInfo = qs, this.uniqueRootUrl = Ps, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const as = new Set,
          Ys = (Ms, qs) => {
            const Ps = ss.nodes[Ms];
            if (this.parents.has(Ps)) throw new Is.m(`/nodes/${Ms}: Invalid recursive node hierarchy`);
            this.parents.set(Ps, qs);
            const bs = null === Ps.mesh ? [] : ss.meshes[Ps.mesh].primitives,
              gs = bs.map((ss => {
                const Ms = bs.length > 1;
                return {
                  name: Ms ? `${us(Ps)}_primitive${ss.index}` : us(Ps),
                  node: Ps,
                  primitive: ss,
                  part: Ms,
                  geometry: null
                }
              }));
            this.uses.set(Ps, gs);
            const vs = null !== Ps.mesh && as.has(Ps.mesh);
            as.add(Ps.mesh), this.own.set(Ps, vs ? [] : gs);
            for (const ss of Ps.children) Ys(ss, Ps)
          };
        for (const bs of ss.rootNodes) Ys(bs, null);
        this.primitives = ss.nodes.flatMap((ss => {
          var Ms;
          return null !== (Ms = this.own.get(ss)) && void 0 !== Ms ? Ms : []
        }))
      }
      decodeGeometries() {
        const ss = new Map;
        return Promise.all(this.primitives.map((async Ms => {
          const {
            primitive: qs
          } = Ms, Ps = qs.draco;
          let as = Ps ? ss.get(Ps.bufferView.index) : Promise.resolve(ys(qs));
          as || (as = Ts(qs, this.decode).then((ss => es(qs, ss))), ss.set(Ps.bufferView.index, as)), Ms.geometry = await as
        })))
      }
      parentOf(ss) {
        var Ms;
        return null !== (Ms = this.parents.get(ss)) && void 0 !== Ms ? Ms : null
      }
      meshesUnder(ss) {
        const Ms = this.model.nodes.filter((ss => this.uses.has(ss)));
        for (const Ps of Ms) {
          const Ms = this.uses.get(Ps),
            qs = Ms.find((Ms => Ms.name === ss));
          if (qs) return 1 === Ms.length ? this.subtree(Ps) : this.own.get(Ps).includes(qs) ? [qs] : []
        }
        const qs = Ms.find((Ms => 1 !== this.uses.get(Ms).length && us(Ms) === ss));
        return qs ? this.subtree(qs) : null
      }
      subtree(ss) {
        return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
      }
      worldMatrix(ss, Ms, qs) {
        let Ps = aM(PM(Ms ? Vs : {}), null);
        const as = [];
        for (let bs = ss.part ? ss.node : this.parentOf(ss.node); bs; bs = this.parentOf(bs)) as.unshift(bs);
        for (const bs of as) Ps = aM(PM(bs), Ps);
        const Ys = PM(ss.part ? {} : ss.node);
        return void 0 !== qs && Ys.scale.fill(qs), aM(Ys, Ps)
      }
      floats(ss) {
        const {
          vertexAttributes: Ms,
          vertexCount: qs
        } = ss.geometry;
        return new Map(Ms.map((ss => [ss.kind, (0, ns.d)(ss, qs)])))
      }
      imageUrl(ss) {
        return function(ss, Ms, qs) {
          let {
            name: Ps
          } = Ms;
          return `data:${ss}${Ps}#image${qs}`
        }(this.uniqueRootUrl, this.fileInfo, ss)
      }
      textureDesc(ss, Ms) {
        var qs;
        let {
          texture: Ps,
          transform: as
        } = ss;
        const {
          sampler: Ys,
          image: bs
        } = this.model.textures[Ps], {
          bufferView: gs,
          mimeType: vs,
          name: Fs
        } = this.model.images[bs], zs = as && {
          ...as.offset ? {
            uOffset: as.offset[0],
            vOffset: as.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...as.rotation ? {
            wAng: -as.rotation
          } : {},
          ...as.scale ? {
            uScale: as.scale[0],
            vScale: as.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(bs),
          noMipmap: qM(Ys),
          invertY: !1,
          samplingMode: ms(Ys),
          data: {
            bytes: gs.bytes,
            mimeType: vs,
            label: Fs,
            context: `/textures/${Ps}`
          },
          sets: {
            wrapU: MM(Ys.wrapS),
            wrapV: MM(Ys.wrapT),
            ...zs,
            coordinatesIndex: null !== (qs = null === as || void 0 === as ? void 0 : as.texCoord) && void 0 !== qs ? qs : 0,
            hasAlpha: Ms
          }
        }
      }
    }
    async function bM(ss, Ms, qs, Ps, as, Ys) {
      let bs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const gs = function(ss, Ms, qs) {
          return "string" !== typeof Ms ? {
            url: "",
            rootUrl: ss,
            name: qs()
          } : Ms ? Ms.startsWith("data:") ? {
            url: Ms,
            rootUrl: ss,
            name: ""
          } : ss ? {
            url: ss + Ms,
            rootUrl: ss,
            name: Ms
          } : {
            url: Ms,
            rootUrl: Ns(Ms),
            name: hs(Ms)
          } : {
            url: ss,
            rootUrl: Ns(ss),
            name: hs(ss)
          }
        }(qs, ss, as),
        vs = {};
      Ms.addPendingData(vs);
      try {
        const qs = Ls(await async function(ss, Ms) {
            return "string" !== typeof Ms ? Ms : ss.url.startsWith("data:") ? (0, Is.w)(ss.url) : await (0, Is.y)(ss.url)
          }(gs, ss)),
          vs = new YM(qs, Ps, gs, function(ss, Ms) {
            let {
              rootUrl: qs,
              name: Ps
            } = ss;
            return !qs.startsWith("file:") && Ps ? qs : `${qs}${Ms()}/`
          }(gs, as));
        return await Ys(vs), Ms.importedMeshesFiles && (Ms.loadingPluginName = "JC", bs && Ms.importedMeshesFiles.push(gs.url)), vs
      } finally {
        Ms.removePendingData(vs)
      }
    }
    var gM = qs(40509),
      vM = qs(40356),
      FM = qs(40935);

    function zM(ss) {
      if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
      const [Ms, qs, Ps] = ss.min, [as, Ys, bs] = ss.max, {
        BoundingInfo: gs,
        uB: vs
      } = (0, gM.d)();
      return new gs(new vs(Ms, qs, Ps), new vs(as, Ys, bs))
    }

    function XM(ss) {
      (0, vM.e)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
    }
    class dM {
      constructor(ss, Ms) {
        this.mO = ss, this.decode = Ms, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ss) {
        let Ms = this.viewData.get(ss.index);
        return Ms || (Ms = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, Ms)), Ms
      }
      viewBuffer(ss) {
        let Ms = this.viewBuffers.get(ss.index);
        return Ms || (Ms = this.viewBytes(ss).then((ss => new((0, gM.d)().hz)(this.mO.hB(), ss, !1))), this.viewBuffers.set(ss.index, Ms)), Ms
      }
      vertexBuffer(ss, Ms) {
        const {
          kind: qs,
          data: Ps
        } = Ms, as = `${ss.index}:${qs}`;
        let Ys = this.vertexBuffers.get(as);
        if (!Ys) {
          const bs = ss.bufferView;
          Ys = bs ? this.viewBuffer(bs).then((ss => this.layoutVertexBuffer(ss, Ms))) : Promise.resolve(Ps).then((ss => new((0, gM.d)().VertexBuffer)(this.mO.hB(), ss, qs, !1))), this.vertexBuffers.set(as, Ys)
        }
        return Ys
      }
      layoutVertexBuffer(ss, Ms) {
        let {
          kind: qs,
          offset: Ps,
          stride: as,
          components: Ys,
          glType: bs,
          isNormalized: gs
        } = Ms;
        const vs = this.mO.hB();
        return new((0, gM.d)().VertexBuffer)(vs, ss, qs, !1, void 0, as, void 0, Ps, Ys, bs, gs, !0, void 0, !0)
      }
      load(ss, Ms, qs) {
        const Ps = (0, vM.e)(qs),
          as = ss => {
            Ps || (qs._delayInfo = qs._delayInfo || [], -1 === qs._delayInfo.indexOf(ss) && qs._delayInfo.push(ss))
          },
          Ys = Ms.draco;
        if (Ys) {
          for (const ss in Ys.attributeIds) as(ss);
          let bs = this.dracoGeometry.get(Ys.bufferView.index);
          return bs || (bs = this.viewBytes(Ys.bufferView).then((async () => {
            let as;
            try {
              as = await Ts(Ms, this.decode)
            } catch (vs) {
              throw new Is.m(`${ss}: ${vs instanceof Error?vs.message:String(vs)}`)
            }
            const Ys = es(Ms, as);
            if (Ps) return Ys;
            const bs = zM(Ms.position),
              gs = new((0, gM.d)().MirroredGeometry)(qs.name, this.mO);
            bs && (gs._boundingInfo = bs, gs.useBoundingInfoFromGeometry = !0), Ys.indexData && gs.setIndices(Ys.indexData);
            for (const ss of Ys.vertexAttributes) gs.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), Ys.vertexCount);
            return gs.link(Ys), gs
          })), this.dracoGeometry.set(Ys.bufferView.index, bs)), bs
        }
        const bs = [],
          gs = ys(Ms);
        if (Ps) return qs.isUnIndexed = !gs.indexData, qs.hasVertexAlpha = (0, FM.f)(Ms), Promise.resolve(gs);
        const vs = new((0, gM.d)().MirroredGeometry)(qs.name, this.mO),
          {
            indexData: Fs
          } = gs;
        Fs ? bs.push(this.viewBytes(Ms.indices.bufferView).then((() => {
          vs.setIndices(Fs)
        }))) : qs.isUnIndexed = !0;
        for (const [zs, {
            kind: Xs,
            accessor: ds
          }] of Ms.attributes.entries()) as(Xs), bs.push(this.vertexBuffer(ds, gs.vertexAttributes[zs]).then((ss => {
          if ("position" === ss.getKind()) {
            const ss = zM(ds);
            ss && (vs._boundingInfo = ss, vs.useBoundingInfoFromGeometry = !0)
          }
          vs.setVerticesBuffer(ss, gs.vertexCount)
        })));
        return (0, FM.f)(Ms) && (qs.hasVertexAlpha = !0), Promise.all(bs).then((() => (vs.link(gs), vs)))
      }
    }
    var oM, BM = qs(40291),
      OM = qs(40063),
      JM = qs(40940),
      iM = qs(40185),
      DM = qs(40267),
      tM = qs(2779),
      GM = qs(40234);

    function ZM(ss, Ms) {
      ss.metadata = ss.metadata || {};
      const qs = ss._internalMetadata = ss._internalMetadata || {},
        Ps = qs.JC = qs.JC || {};
      (Ps.pointers = Ps.pointers || []).push(Ms)
    }

    function UM(ss, Ms) {
      if (Ms && Object.keys(Ms).length > 0) {
        const qs = ss.metadata = ss.metadata || {};
        (qs.JC = qs.JC || {}).extras = Ms
      }
    }

    function QM(ss, Ms) {
      Ms.position = ss.translation ? OM.uB.FromArray(ss.translation) : OM.uB.Zero(), Ms.rotationQuaternion = ss.rotation ? OM.Quaternion.FromArray(ss.rotation) : OM.Quaternion.Identity(), Ms.oX = ss.scale ? OM.uB.FromArray(ss.scale) : OM.uB.One()
    }
    class WM {
      constructor(ss, Ms) {
        if (this.mO = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ms) {
          const Ms = ss.hB(),
            qs = ss.lN.add((() => {
              this.dispose()
            })),
            Ps = Ms.eB.add((() => {
              for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
            }));
          this.release = () => {
            ss.lN.remove(qs), Ms.eB.remove(Ps)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ss of this.meshes) this.mO.Vbs(ss);
          for (const ss of this.materials) this.mO.addMaterial(ss);
          for (const ss of this.geometries) this.mO.addGeometry(ss);
          for (const ss of this.transformNodes) this.mO.addTransformNode(ss);
          for (const ss of this.textures) this.mO.addTexture(ss)
        }
      }
      dispose() {
        var ss;
        for (const Ms of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ss of Ms.slice()) ss.dispose();
          Ms.length = 0
        }
        null === (ss = this.release) || void 0 === ss || ss.call(this), this.release = null
      }
    }
    class EM {
      constructor(ss, Ms, qs, Ps, as, Ys, bs) {
        this.asset = ss, this.mO = Ms, this.tree = qs, this.geometryData = as, this.materials = Ys, this.lite = bs, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Ps ? qs : null
      }
      create(ss) {
        if (this.lite) return ss();
        const Ms = this.mO;
        Ms._blockEntityCollection = !!this.container;
        try {
          const Ms = ss();
          return this.container && (Ms._parentContainer = this.container), Ms
        } finally {
          Ms._blockEntityCollection = !1
        }
      }
      node(ss, Ms) {
        return this.create((() => this.lite ? Ms ? (0, JM.g)(this.lite, ss) : (0, JM.p)(this.lite, ss) : Ms ? new((0, gM.d)().Mesh)(ss, this.mO) : new((0, gM.d)().TransformNode)(ss, this.mO)))
      }
      async load() {
        var ss;
        this.asset.model.json.nodes && this.createRoot();
        const Ms = this.lite ? null : this.mO,
          qs = null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
        let Ps;
        Ms && (Ms.blockMaterialDirtyMechanism = !0);
        try {
          Ps = this.loadScene()
        } finally {
          null === Ms || void 0 === Ms || Ms._forceBlockMaterialDirtyMechanism(qs)
        }
        await Ps;
        const {
          root: as,
          tree: Ys
        } = this;
        as && (as.WU(!0), Ys.meshes.push(as), Ys.rootNodes.push(as));
        for (const gs of this.asset.model.nodes) {
          const ss = this.nodeObjects.get(gs.index);
          ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && Ys.transformNodes.push(ss);
          for (const Ms of null !== (bs = this.nodePrimitives.get(gs.index)) && void 0 !== bs ? bs : []) {
            var bs;
            Ys.meshes.push(Ms);
            const ss = Ms.geometry;
            ss && !Ys.geometries.includes(ss) && Ys.geometries.push(ss)
          }
        }
      }
      createRoot() {
        const ss = this.node("__root__", !0);
        this.root = ss, ss.WU(!1), this.mO.useRightHandedSystem || QM(Vs, ss)
      }
      loadScene() {
        const ss = [];
        for (const Ms of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[Ms], (ss => {
          ss.parent = this.root
        })));
        return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
      }
      loadNode(ss, Ms) {
        const qs = `/nodes/${ss.index}`,
          Ps = [],
          as = as => {
            if (ZM(as, qs), QM(ss, as), ss.hasCamera && !this.mO.useRightHandedSystem) {
              const {
                oX: ss
              } = as;
              ss.set(-1, ss.y, ss.z)
            }
            for (const Ms of ss.children) Ps.push(this.loadNode(this.asset.model.nodes[Ms], (ss => {
              ss.parent = as
            })));
            (qs => {
              UM(qs, ss.extras), Ms(qs)
            })(as)
          };
        if (null === ss.mesh) {
          const Ms = this.node(us(ss), !1);
          this.nodeObjects.set(ss.index, Ms), as(Ms)
        } else {
          const Ms = this.asset.model.meshes[ss.mesh];
          Ps.push(this.loadMesh(`/meshes/${Ms.index}`, ss, Ms, as))
        }
        return Promise.all(Ps).then((() => {
          for (const qs of null !== (Ms = this.nodePrimitives.get(ss.index)) && void 0 !== Ms ? Ms : []) {
            var Ms;
            XM(qs)
          }
          return this.nodeObjects.get(ss.index)
        }))
      }
      loadMesh(ss, Ms, qs, Ps) {
        const as = [],
          Ys = us(Ms);
        if (1 === qs.primitives.length) {
          const Ps = qs.primitives[0];
          as.push(this.loadPrimitive(`${ss}/primitives/${Ps.index}`, Ys, Ps, (ss => {
            this.nodeObjects.set(Ms.index, ss), this.nodePrimitives.set(Ms.index, [ss])
          })))
        } else {
          const Ps = this.node(Ys, !1);
          this.nodeObjects.set(Ms.index, Ps);
          const bs = [];
          this.nodePrimitives.set(Ms.index, bs);
          for (const Ms of qs.primitives) as.push(this.loadPrimitive(`${ss}/primitives/${Ms.index}`, `${Ys}_primitive${Ms.index}`, Ms, (ss => {
            ss.parent = Ps, bs.push(ss)
          })))
        }
        const bs = this.nodeObjects.get(Ms.index);
        return Ps(bs), Promise.all(as).then((() => bs))
      }
      loadPrimitive(ss, Ms, qs, Ps) {
        const as = [],
          Ys = this.node(Ms, !0);
        if (Ys.sideOrientation = this.mO.useRightHandedSystem ? iM.c.CounterClockWiseSideOrientation : iM.c.ClockWiseSideOrientation, as.push(this.geometryData.load(ss, qs, Ys).then((ss => {
            if ((0, vM.e)(Ys)) {
              var Ms, qs;
              const Ps = ss;
              Ys.replaceModel(Ps, Int32Array.of(0, null !== (Ms = null === (qs = Ps.indexData) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : Ps.vertexCount, 0, Ps.vertexCount))
            } else this.create((() => (ss.applyToMesh(Ys), ss)))
          }))), this.materials) {
          const ss = 0 === qs.mode ? iM.c.PointListDrawMode : iM.c.TriangleFillMode,
            Ms = null === qs.material ? null : this.asset.model.materials[qs.material];
          as.push(this.loadMaterial(Ms, ss, (ss => {
            Ys.material = ss
          })))
        }
        return ZM(Ys, ss), Ps(Ys), Promise.all(as).then((() => Ys))
      }
      loadMaterial(ss, Ms, qs) {
        var Ps;
        const as = `${null!==(Ps=null===ss||void 0===ss?void 0:ss.index)&&void 0!==Ps?Ps:"default"}:${Ms}`;
        let Ys = this.materialData.get(as);
        return Ys || (Ys = this.createMaterial(ss, Ms), this.materialData.set(as, Ys)), qs(Ys.material), Ys.promise
      }
      createMaterial(ss, Ms) {
        const qs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
          {
            style: Ps,
            unlit: as
          } = this.materials;
        let Ys;
        const bs = this.create((() => {
          const bs = (0, GM.b)({
            name: qs,
            mO: this.mO,
            sets: {
              ...(0, FM.e)(this.asset, ss, Ps, as),
              fillMode: Ms
            },
            unrendered: !0
          });
          return Ys = bs.model, bs.mirror
        }));
        let gs = Promise.resolve();
        if (ss) {
          const Ms = `/materials/${ss.index}`,
            Ps = Ys.diffuseTexture;
          if (Ps && !Ps.mirror) gs = new Promise((ss => setTimeout(ss)));
          else if (Ps) {
            const as = Ps.mirror;
            as._parentContainer = this.container, as.name = `${qs} (Base Color)`, ZM(as, `${Ms}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(as), gs = (0, DM.x)(Ps)
          }
          UM(bs, ss.extras), ZM(bs, Ms)
        }
        return this.tree.materials.push(bs), {
          material: bs,
          promise: gs
        }
      }
    }

    function cM() {
      BM.h.dracoDecodes = Qs.decodes, BM.h.dracoWorkersStarted = Qs.workersStarted, BM.h.dracoMostWorkers = Qs.mostWorkers
    }
    async function SM(ss, Ms, qs, as, Ys) {
      try {
        return await async function(ss, Ms, qs, as, Ys, bs) {
          var gs;
          let vs;
          const Fs = null === (gs = (0, tM.h)()) || void 0 === gs ? void 0 : gs.OX,
            zs = null !== Fs && void 0 !== Fs && Fs.dO && Ms === Fs.kN() ? Fs : null,
            Xs = Ys && !zs;
          return await bM(ss, Ms, qs, as, Ps.b, (ss => (vs = new WM(Ms, Xs), new EM(ss, Ms, vs, Xs, new dM(Ms, as), bs, zs).load())), !Ys), vs
        }(ss, Ms, qs, Hs, as, Ys)
      } finally {
        cM()
      }
    }
    async function pM(ss, Ms, qs, as) {
      try {
        return await bM(ss, Ms, qs, Hs, Ps.b, (ss => as(ss, new dM(Ms, Hs))))
      } finally {
        cM()
      }
    }
    oM = gs, Ds || (Ds = {
      scriptUrl: new URL(oM.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(oM.wasmBinaryUrl, location.href).href
    })
  },
  38639: ss => {
    ss.exports = function(ss, Ms, qs, Ps) {
      var as = self || window;
      try {
        try {
          var Ys;
          try {
            Ys = new as.Blob([ss])
          } catch (Fs) {
            (Ys = new(as.BlobBuilder || as.WebKitBlobBuilder || as.MozBlobBuilder || as.MSBlobBuilder)).append(ss), Ys = Ys.getBlob()
          }
          var bs = as.URL || as.webkitURL,
            gs = bs.createObjectURL(Ys),
            vs = new as[Ms](gs, qs);
          return bs.revokeObjectURL(gs), vs
        } catch (Fs) {
          return new as[Ms]("data:application/javascript,".concat(encodeURIComponent(ss)), qs)
        }
      } catch (Fs) {
        if (!Ps) throw Error("Inline worker is not supported");
        return new as[Ms](Ps, qs)
      }
    }
  },
  56450: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  56445: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);