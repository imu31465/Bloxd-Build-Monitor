export const id = 272;
export const ids = [272];
export const modules = {
  57397: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      loadGlbAsset: () => Ow,
      loadGlbTree: () => zw
    });
    var us = Gs(41901),
      ns = Gs(763),
      cs = Gs(1404);

    function Es(ss) {
      return (0, ns.isThroughDiscordProxy)() ? `https://${cs.c.discordDomain}/${ss.href}` : ss.href
    }
    const Ks = {
      scriptUrl: Es(new Gs.U(Gs(57404))),
      wasmBinaryUrl: Es(new Gs.U(Gs(57407)))
    };
    var bs = Gs(3021),
      os = Gs(39478),
      Zs = Gs.n(os);

    function Us() {
      return Zs()('(()=>{class ss extends Error{}function ws(ws,Gs){const us=ws._malloc(Gs);if(0===us)throw new ss(`Draco: the decoder\'s heap refused ${Gs} bytes`);return us}function Gs(Gs,us,ns,cs){let Es=null,Ks=null,bs=null;try{Es=new Gs.Decoder,Ks=new Gs.DecoderBuffer,Ks.Init(us,us.byteLength);let os=0;const Zs=Es.GetEncodedGeometryType(Ks);if(Zs===Gs.TRIANGULAR_MESH){const ws=new Gs.Mesh;bs=ws;const us=Es.DecodeBufferToMesh(Ks,ws);if(!us.ok()||0===ws.ptr)throw new ss(us.error_msg());os=3*ws.num_faces()}else{if(Zs!==Gs.POINT_CLOUD)throw new ss(`Draco: Cannot decode invalid geometry type ${Zs}`);{const ws=new Gs.PointCloud;bs=ws;const us=Es.DecodeBufferToPointCloud(Ks,ws);if(!us.ok()||!ws.ptr)throw new ss(us.error_msg())}}const Us=bs.num_points();if(Us!==cs.vertices||os!==cs.indices)throw new ss(`Draco: decoded ${Us} vertices and ${os} indices, the accessors declare ${cs.vertices} and ${cs.indices}`);const Ps=function(ss){return{[ss.DT_FLOAT32]:Float32Array,[ss.DT_INT8]:Int8Array,[ss.DT_INT16]:Int16Array,[ss.DT_INT32]:Int32Array,[ss.DT_UINT8]:Uint8Array,[ss.DT_UINT16]:Uint16Array,[ss.DT_UINT32]:Uint32Array}}(Gs),xs=[];for(const ws of Object.keys(ns)){const Gs=ns[ws],us=cs.components[ws],Ks=Es.GetAttributeByUniqueId(bs,Gs);if(!Ks||0===Ks.ptr)throw new ss(`Draco: no attribute with id ${Gs} (${ws})`);const os=Ks.data_type();if(!Ps[os])throw new ss(`Draco: Cannot decode invalid data type ${os}`);if(Ks.num_components()!==us)throw new ss(`Draco: ${ws} decodes to ${Ks.num_components()} components, its accessor declares ${us}`);xs.push([ws,Ks,Ps[os]])}let qs=null;if(Zs===Gs.TRIANGULAR_MESH){const ss=4*os,us=ws(Gs,ss);try{Es.GetTrianglesUInt32Array(bs,ss,us),qs=new Uint32Array(os),qs.set(new Uint32Array(Gs.HEAPF32.buffer,us,os))}finally{Gs._free(us)}}const ks=[];for(const[ss,us,ns]of xs){const cs=us.num_components(),Ks=Us*cs,os=Ks*ns.BYTES_PER_ELEMENT,Zs=ws(Gs,os);try{Es.GetAttributeDataArrayForAllPoints(bs,us,us.data_type(),os,Zs),ks.push({kind:ss,data:new ns(Gs.HEAPF32.buffer,Zs,Ks).slice(),size:cs,byteOffset:us.byte_offset(),byteStride:us.byte_stride(),normalized:us.normalized()})}finally{Gs._free(Zs)}}return{indices:qs,attributes:ks,totalVertices:Us}}finally{bs&&Gs.destroy(bs),Ks&&Gs.destroy(Ks),Es&&Gs.destroy(Es)}}const us=self;let ns=null;self.onmessage=ss=>{let{data:ws}=ss;if("init"===ws.id){try{importScripts(ws.url),ns=DracoDecoderModule({wasmBinary:ws.wasmBinary}),us.postMessage({id:"initDone"})}catch(os){us.postMessage({id:"initError",message:os instanceof Error?os.message:String(os)})}return}const{seq:cs,data:Es,attributeIds:Ks,expected:bs}=ws;ns?ns.then((ss=>{try{const ws=Gs(ss,Es,Ks,bs),ns=ws.attributes.map((ss=>ss.data.buffer));ws.indices&&ns.push(ws.indices.buffer),us.postMessage({id:"decoded",seq:cs,...ws},ns)}catch(os){us.postMessage({id:"decodeError",seq:cs,message:os instanceof Error?os.message:String(os)})}}),(ss=>{us.postMessage({id:"decodeError",seq:cs,message:ss instanceof Error?ss.message:String(ss)})})):us.postMessage({id:"decodeError",seq:cs,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Gs.p + "dracoDecode.worker.43f58838.worker.js")
    }
    var Ps = Gs(100),
      xs = Gs(6156),
      qs = Gs(943);
    const ks = 2;
    const Qs = 1e3;
    let Ms = null,
      ls = null;
    const Cs = [],
      ms = [];
    let gs = 0;
    const rs = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Ds = null;

    function ys() {
      if (!Ms) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ss,
        wasmBinaryUrl: ws
      } = Ms;
      return ls ??= (0, bs.D)(ws), ls.catch((() => {
        ls = null
      })), rs.workersStarted++, Promise.all([ls, (0, qs.o)()]).then((ws => {
        let [Gs] = ws;
        return new Promise(((ws, us) => {
          const ns = new Us;
          ns.onerror = ss => {
            ns.onmessage = null, ns.onerror = null, ns.terminate(), us(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
          }, ns.onmessage = ss => {
            let {
              data: Gs
            } = ss;
            ns.onmessage = null, ns.onerror = null, "initDone" === Gs.id ? ws(ns) : (ns.terminate(), us(new Error(`Draco: ${"initError"===Gs.id?Gs.message:"the worker did not start"}`)))
          };
          const cs = Gs.slice().buffer,
            Es = {
              id: "init",
              url: ss,
              wasmBinary: cs
            };
          ns.postMessage(Es, [cs])
        }))
      }))
    }

    function Fs(ss) {
      const ws = Cs.indexOf(ss); - 1 !== ws && Cs.splice(ws, 1);
      const Gs = ms.shift();
      Gs && Os(Gs)
    }

    function zs(ss, ws) {
      ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
      ss.worker.then((Gs => {
        const us = gs++;
        Gs.onmessage = ns => {
          let {
            data: cs
          } = ns;
          if (("decoded" === cs.id || "decodeError" === cs.id) && cs.seq === us) {
            if (Gs.onmessage = null, Gs.onerror = null, "decoded" === cs.id) return rs.decodes++, ws.resolve({
              indices: cs.indices,
              attributes: cs.attributes,
              totalVertices: cs.totalVertices
            }), void(() => {
              const ws = ms.shift();
              ws ? zs(ss, ws) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
                const ws = Cs.indexOf(ss); - 1 !== ws && Cs.splice(ws, 1), ss.worker.then((ss => {
                  ss.terminate()
                }))
              }), Qs))
            })();
            Gs.terminate(), ws.reject(new Error(cs.message)), Fs(ss)
          }
        }, Gs.onerror = us => {
          Gs.onmessage = null, Gs.onerror = null, Gs.terminate(), ws.reject(new Error(`Draco: the decode worker failed: ${us.message}`)), Fs(ss)
        };
        const ns = {
          id: "decode",
          seq: us,
          data: ws.data,
          attributeIds: ws.attributeIds,
          expected: ws.expected
        };
        Gs.postMessage(ns, [ws.data.buffer])
      }), (Gs => {
        ws.reject(Gs instanceof Error ? Gs : new Error(String(Gs))), Fs(ss)
      }))
    }

    function Os(ss) {
      const ws = Cs.find((ss => !ss.busy));
      if (ws) zs(ws, ss);
      else {
        if (Ds ??= (0, xs.g)() ? 1 : function(ss, ws) {
            const Gs = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
            return ws ? Math.min(Gs, ks) : Gs
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ps.isMobile)()), Cs.length < Ds) {
          const ws = {
            worker: ys(),
            busy: !0,
            releaseTimer: null
          };
          return Cs.push(ws), rs.mostWorkers = Math.max(rs.mostWorkers, Cs.length), void zs(ws, ss)
        }
        ms.push(ss)
      }
    }

    function Is(ss, ws, Gs) {
      return new Promise(((us, ns) => {
        Os({
          data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
          attributeIds: ws,
          expected: Gs,
          resolve: us,
          reject: ns
        })
      }))
    }
    var es = Gs(41351),
      Bs = Gs(41363),
      Hs = Gs(37560),
      Ts = Gs(37553);
    const hs = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Ss(ss) {
      const ws = (0, Ts.j)(ss.byteLength);
      if (ws) throw new Hs.v(ws);
      const {
        json: Gs,
        bin: us
      } = (0, Hs.H)(ss), ns = (0, Ts.h)(Gs, us);
      if (ns) throw new Hs.v(ns);
      try {
        return function(ss, ws) {
          var Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs;
          const Ms = new Map,
            ls = Gs => {
              let us = Ms.get(Gs);
              if (!us) {
                var ns;
                const cs = ss.bufferViews[Gs],
                  Es = null !== (ns = cs.byteOffset) && void 0 !== ns ? ns : 0;
                us = {
                  index: Gs,
                  bytes: ws.subarray(Es, Es + cs.byteLength),
                  byteStride: cs.byteStride
                }, Ms.set(Gs, us)
              }
              return us
            },
            Cs = new Map,
            ms = ws => {
              let Gs = Cs.get(ws);
              if (!Gs) {
                var us;
                const ns = ss.accessors[ws];
                Gs = {
                  index: ws,
                  count: ns.count,
                  type: ns.type,
                  numComponents: Hs.x[ns.type],
                  componentType: ns.componentType,
                  normalized: null !== (us = ns.normalized) && void 0 !== us && us,
                  byteOffset: ns.byteOffset,
                  bufferView: void 0 === ns.bufferView ? null : ls(ns.bufferView),
                  min: ns.min,
                  max: ns.max
                }, Cs.set(ws, Gs)
              }
              return Gs
            },
            gs = null !== (Gs = null === (us = ss.extensionsUsed) || void 0 === us ? void 0 : us.includes("KHR_draco_mesh_compression")) && void 0 !== Gs && Gs,
            rs = (null !== (ns = ss.meshes) && void 0 !== ns ? ns : []).map(((ws, Gs) => {
              const us = ws.primitives.map(((ws, Gs) => {
                var us, ns, cs;
                const Es = gs ? null === (us = ws.extensions) || void 0 === us ? void 0 : us.KHR_draco_mesh_compression : void 0;
                let Ks = null;
                const bs = [];
                if (Es) {
                  const Gs = {
                    vertices: ss.accessors[ws.attributes.POSITION].count,
                    indices: void 0 === ws.indices ? 0 : ss.accessors[ws.indices].count,
                    components: {}
                  };
                  Ks = {
                    bufferView: ls(Es.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Gs
                  };
                  for (const [us, ns] of Hs.l) {
                    const cs = Es.attributes[us];
                    if (void 0 === cs) continue;
                    Ks.attributeIds[ns] = cs;
                    const bs = ws.attributes[us];
                    var os;
                    if (void 0 !== bs) Ks.normalized[ns] = null !== (os = ss.accessors[bs].normalized) && void 0 !== os && os, Gs.components[ns] = Hs.x[ss.accessors[bs].type]
                  }
                } else
                  for (const [ss, Zs] of Hs.l) {
                    const Gs = ws.attributes[ss];
                    void 0 !== Gs && bs.push({
                      semantic: ss,
                      kind: Zs,
                      accessor: ms(Gs)
                    })
                  }
                return {
                  index: Gs,
                  mode: null !== (ns = ws.mode) && void 0 !== ns ? ns : 4,
                  attributes: bs,
                  indices: Es || void 0 === ws.indices ? null : ms(ws.indices),
                  position: void 0 === ws.attributes.POSITION ? null : ms(ws.attributes.POSITION),
                  material: null !== (cs = ws.material) && void 0 !== cs ? cs : null,
                  draco: Ks
                }
              }));
              return {
                index: Gs,
                name: ws.name,
                primitives: us,
                extras: ws.extras
              }
            })),
            Ds = (null !== (cs = ss.nodes) && void 0 !== cs ? cs : []).map(((ss, ws) => {
              var Gs, us;
              return {
                index: ws,
                name: ss.name,
                children: null !== (Gs = ss.children) && void 0 !== Gs ? Gs : [],
                mesh: null !== (us = ss.mesh) && void 0 !== us ? us : null,
                translation: ss.translation,
                rotation: ss.rotation,
                scale: ss.scale,
                hasCamera: void 0 !== ss.camera,
                extras: ss.extras
              }
            })),
            ys = null !== (Es = null === (Ks = ss.extensionsUsed) || void 0 === Ks ? void 0 : Ks.includes("KHR_materials_unlit")) && void 0 !== Es && Es,
            Fs = null !== (bs = null === (os = ss.extensionsUsed) || void 0 === os ? void 0 : os.includes("KHR_texture_transform")) && void 0 !== bs && bs,
            zs = (null !== (Zs = ss.materials) && void 0 !== Zs ? Zs : []).map(((ss, ws) => {
              var Gs, us, ns, cs;
              const Es = ss.pbrMetallicRoughness,
                Ks = null === Es || void 0 === Es ? void 0 : Es.baseColorTexture;
              return {
                index: ws,
                name: ss.name,
                extras: ss.extras,
                unlit: ys && void 0 !== (null === (Gs = ss.extensions) || void 0 === Gs ? void 0 : Gs.KHR_materials_unlit),
                pbr: Es ? {
                  baseColorFactor: Es.baseColorFactor,
                  metallicFactor: Es.metallicFactor,
                  roughnessFactor: Es.roughnessFactor
                } : null,
                baseColorTexture: Ks ? {
                  texture: Ks.index,
                  transform: Fs && (null === (us = Ks.extensions) || void 0 === us ? void 0 : us.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ss.emissiveFactor,
                alphaMode: null !== (ns = ss.alphaMode) && void 0 !== ns ? ns : "OPAQUE",
                alphaCutoff: ss.alphaCutoff,
                doubleSided: null !== (cs = ss.doubleSided) && void 0 !== cs && cs
              }
            })),
            Os = (null !== (Us = ss.textures) && void 0 !== Us ? Us : []).map(((ws, Gs) => {
              var us, ns;
              const cs = void 0 === ws.sampler ? hs : {
                index: ws.sampler,
                ...null === (us = ss.samplers) || void 0 === us ? void 0 : us[ws.sampler]
              };
              return {
                index: Gs,
                sampler: {
                  index: cs.index,
                  magFilter: cs.magFilter,
                  minFilter: cs.minFilter,
                  wrapS: cs.wrapS,
                  wrapT: cs.wrapT
                },
                image: null !== (ns = ws.source) && void 0 !== ns ? ns : -1
              }
            })),
            Is = (null !== (Ps = ss.images) && void 0 !== Ps ? Ps : []).map(((ss, ws) => ({
              index: ws,
              name: ss.name,
              mimeType: ss.mimeType,
              bufferView: ls(ss.bufferView)
            }))),
            es = null !== (xs = (0, Hs.F)(ss)) && void 0 !== xs ? xs : 0;
          return {
            json: ss,
            rootNodes: null !== (qs = null === (ks = ss.scenes) || void 0 === ks || null === (Qs = ks[es]) || void 0 === Qs ? void 0 : Qs.nodes) && void 0 !== qs ? qs : [],
            nodes: Ds,
            meshes: rs,
            materials: zs,
            textures: Os,
            images: Is
          }
        }(Gs, us)
      } catch (cs) {
        throw cs instanceof Hs.n ? cs : new Hs.n(`reading the GLB failed: ${cs instanceof Error?cs.message:String(cs)}`)
      }
    }
    async function ts(ss, ws) {
      var Gs, us;
      const ns = ss.draco;
      if (!ns) throw new Hs.n("not a Draco primitive");
      let cs;
      try {
        cs = await ws(ns.bufferView.bytes, ns.attributeIds, ns.expected)
      } catch (os) {
        throw new Hs.n(`Draco decoding failed: ${os instanceof Error?os.message:String(os)}`)
      }
      const {
        vertices: Es,
        indices: Ks,
        components: bs
      } = ns.expected;
      if (cs.totalVertices !== Es || (null !== (Gs = null === (us = cs.indices) || void 0 === us ? void 0 : us.length) && void 0 !== Gs ? Gs : 0) !== Ks || cs.attributes.some((ss => ss.size !== bs[ss.kind] || ss.data.length !== Es * ss.size))) throw new Hs.n("Draco decoding gave other counts than the accessors declare");
      for (const Zs of cs.attributes) {
        const ss = ns.normalized[Zs.kind];
        void 0 !== ss && (Zs.normalized = ss)
      }
      return cs
    }
    const Rs = new WeakMap;

    function Ws(ss, ws) {
      var Gs;
      const us = null !== (Gs = Rs.get(ss)) && void 0 !== Gs ? Gs : ws(ss);
      return Rs.set(ss, us), us
    }

    function Vs(ss) {
      const ws = ss.bufferView,
        Gs = 5125 === ss.componentType ? Uint32Array : Uint16Array,
        us = ws.bytes.buffer,
        ns = ws.bytes.byteOffset + (ss.byteOffset || 0);
      return ns % Gs.BYTES_PER_ELEMENT !== 0 ? new Gs(us.slice(ns, ns + ss.count * Gs.BYTES_PER_ELEMENT), 0) : new Gs(us, ns, ss.count)
    }

    function Ls(ss, ws) {
      if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
      const Gs = ws.find((ss => {
          let {
            kind: ws
          } = ss;
          return "position" === ws
        })),
        us = Gs ? (0, Bs.j)(Gs, ss.count) : new Float32Array(0);
      return (0, Bs.p)(us.length / 3, ((ss, ws) => us[3 * ss + ws]))
    }

    function ps(ss) {
      const ws = ss.attributes.map((ss => {
          var ws, Gs;
          let {
            kind: us,
            accessor: ns
          } = ss;
          const {
            bufferView: cs,
            numComponents: Es
          } = ns;
          if (!cs) {
            return {
              kind: us,
              data: Ws(ns, (() => new Float32Array(Es * ns.count))),
              offset: 0,
              stride: 4 * Es,
              components: Es,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Ks = null !== (ws = cs.byteStride) && void 0 !== ws ? ws : Es * Hs.e[ns.componentType];
          return {
            kind: us,
            data: cs.bytes,
            offset: null !== (Gs = ns.byteOffset) && void 0 !== Gs ? Gs : 0,
            stride: Ks,
            components: Es,
            glType: ns.componentType,
            isNormalized: ns.normalized
          }
        })),
        Gs = ss.indices,
        us = Gs && Ws(Gs, Vs),
        ns = ss.position;
      return new Bs.g(ws, us, ns.count, ...Ls(ns, ws))
    }
    const vs = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Ys(ss, ws) {
      const Gs = ws.attributes.map((ss => {
        let {
          kind: ws,
          data: Gs,
          size: us,
          byteOffset: ns,
          byteStride: cs,
          normalized: Es
        } = ss;
        return {
          kind: ws,
          data: Gs,
          offset: ns,
          stride: cs,
          components: us,
          glType: 5120 + vs.indexOf(Gs.constructor),
          isNormalized: Es
        }
      }));
      return new Bs.g(Gs, ws.indices, ws.totalVertices, ...Ls(ss.position, Gs))
    }

    function as(ss) {
      const ws = ss.lastIndexOf("/");
      return ws < 0 ? ss : ss.substring(ws + 1)
    }

    function fs(ss) {
      const ws = ss.lastIndexOf("/");
      return ws < 0 ? "" : ss.substring(0, ws + 1)
    }

    function Ns(ss) {
      return ss.name || `node${ss.index}`
    }
    const Xs = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      As = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      ds = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function is(ss) {
      var ws, Gs, us, ns;
      const cs = null !== (ws = ss.minFilter) && void 0 !== ws ? ws : 9987;
      return 9729 === (null !== (Gs = ss.magFilter) && void 0 !== Gs ? Gs : 9729) ? null !== (us = As[cs]) && void 0 !== us ? us : 3 : null !== (ns = ds[cs]) && void 0 !== ns ? ns : 4
    }
    const sw = {
      33071: 0,
      33648: 2
    };

    function ww(ss) {
      var ws;
      return null !== (ws = sw[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== ws ? ws : 1
    }

    function Gw(ss) {
      return 9728 === ss.minFilter || 9729 === ss.minFilter
    }

    function uw(ss) {
      var ws, Gs, us;
      const ns = Float64Array.from(null !== (ws = ss.scale) && void 0 !== ws ? ws : [1, 1, 1]);
      return ss.hasCamera && (ns[0] = -1), {
        translation: Float64Array.from(null !== (Gs = ss.translation) && void 0 !== Gs ? Gs : [0, 0, 0]),
        rotation: Float64Array.from(null !== (us = ss.rotation) && void 0 !== us ? us : [0, 0, 0, 1]),
        scale: ns
      }
    }

    function nw(ss, ws) {
      let {
        translation: Gs,
        rotation: us,
        scale: ns
      } = ss;
      const cs = new Float32Array(16);
      return (0, es.b)(ns, 0, us, 0, Gs, 0, cs), ws && (0, es.k)(cs, ws, 0, cs), cs
    }
    class Ew {
      constructor(ss, ws, Gs, us) {
        this.model = ss, this.decode = ws, this.fileInfo = Gs, this.uniqueRootUrl = us, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const ns = new Set,
          cs = (ws, Gs) => {
            const us = ss.nodes[ws];
            if (this.parents.has(us)) throw new Hs.n(`/nodes/${ws}: Invalid recursive node hierarchy`);
            this.parents.set(us, Gs);
            const Es = null === us.mesh ? [] : ss.meshes[us.mesh].primitives,
              Ks = Es.map((ss => {
                const ws = Es.length > 1;
                return {
                  name: ws ? `${Ns(us)}_primitive${ss.index}` : Ns(us),
                  node: us,
                  primitive: ss,
                  part: ws,
                  geometry: null
                }
              }));
            this.uses.set(us, Ks);
            const bs = null !== us.mesh && ns.has(us.mesh);
            ns.add(us.mesh), this.own.set(us, bs ? [] : Ks);
            for (const ss of us.children) cs(ss, us)
          };
        for (const Es of ss.rootNodes) cs(Es, null);
        this.primitives = ss.nodes.flatMap((ss => {
          var ws;
          return null !== (ws = this.own.get(ss)) && void 0 !== ws ? ws : []
        }))
      }
      decodeGeometries() {
        const ss = new Map;
        return Promise.all(this.primitives.map((async ws => {
          const {
            primitive: Gs
          } = ws, us = Gs.draco;
          let ns = us ? ss.get(us.bufferView.index) : Promise.resolve(ps(Gs));
          ns || (ns = ts(Gs, this.decode).then((ss => Ys(Gs, ss))), ss.set(us.bufferView.index, ns)), ws.geometry = await ns
        })))
      }
      parentOf(ss) {
        var ws;
        return null !== (ws = this.parents.get(ss)) && void 0 !== ws ? ws : null
      }
      meshesUnder(ss) {
        const ws = this.model.nodes.filter((ss => this.uses.has(ss)));
        for (const us of ws) {
          const ws = this.uses.get(us),
            Gs = ws.find((ws => ws.name === ss));
          if (Gs) return 1 === ws.length ? this.subtree(us) : this.own.get(us).includes(Gs) ? [Gs] : []
        }
        const Gs = ws.find((ws => 1 !== this.uses.get(ws).length && Ns(ws) === ss));
        return Gs ? this.subtree(Gs) : null
      }
      subtree(ss) {
        return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
      }
      worldMatrix(ss, ws, Gs) {
        let us = nw(uw(ws ? Xs : {}), null);
        const ns = [];
        for (let Es = ss.part ? ss.node : this.parentOf(ss.node); Es; Es = this.parentOf(Es)) ns.unshift(Es);
        for (const Es of ns) us = nw(uw(Es), us);
        const cs = uw(ss.part ? {} : ss.node);
        return void 0 !== Gs && cs.scale.fill(Gs), nw(cs, us)
      }
      floats(ss) {
        const {
          vertexAttributes: ws,
          vertexCount: Gs
        } = ss.geometry;
        return new Map(ws.map((ss => [ss.kind, (0, Bs.j)(ss, Gs)])))
      }
      imageUrl(ss) {
        return function(ss, ws, Gs) {
          let {
            name: us
          } = ws;
          return `data:${ss}${us}#image${Gs}`
        }(this.uniqueRootUrl, this.fileInfo, ss)
      }
      textureDesc(ss, ws) {
        var Gs;
        let {
          texture: us,
          transform: ns
        } = ss;
        const {
          sampler: cs,
          image: Es
        } = this.model.textures[us], {
          bufferView: Ks,
          mimeType: bs,
          name: os
        } = this.model.images[Es], Zs = ns && {
          ...ns.offset ? {
            uOffset: ns.offset[0],
            vOffset: ns.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...ns.rotation ? {
            wAng: -ns.rotation
          } : {},
          ...ns.scale ? {
            uScale: ns.scale[0],
            vScale: ns.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Es),
          noMipmap: Gw(cs),
          invertY: !1,
          samplingMode: is(cs),
          data: {
            bytes: Ks.bytes,
            mimeType: bs,
            label: os,
            context: `/textures/${us}`
          },
          sets: {
            wrapU: ww(cs.wrapS),
            wrapV: ww(cs.wrapT),
            ...Zs,
            coordinatesIndex: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.texCoord) && void 0 !== Gs ? Gs : 0,
            hasAlpha: ws
          }
        }
      }
    }
    async function Jw(ss, ws, Gs, us, ns, cs) {
      let Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Ks = function(ss, ws, Gs) {
          return "string" !== typeof ws ? {
            url: "",
            rootUrl: ss,
            name: Gs()
          } : ws ? ws.startsWith("data:") ? {
            url: ws,
            rootUrl: ss,
            name: ""
          } : ss ? {
            url: ss + ws,
            rootUrl: ss,
            name: ws
          } : {
            url: ws,
            rootUrl: fs(ws),
            name: as(ws)
          } : {
            url: ss,
            rootUrl: fs(ss),
            name: as(ss)
          }
        }(Gs, ss, ns),
        bs = {};
      ws.addPendingData(bs);
      try {
        const Gs = Ss(await async function(ss, ws) {
            return "string" !== typeof ws ? ws : ss.url.startsWith("data:") ? (0, Hs.B)(ss.url) : await (0, Hs.E)(ss.url)
          }(Ks, ss)),
          bs = new Ew(Gs, us, Ks, function(ss, ws) {
            let {
              rootUrl: Gs,
              name: us
            } = ss;
            return !Gs.startsWith("file:") && us ? Gs : `${Gs}${ws()}/`
          }(Ks, ns));
        return await cs(bs), ws.importedMeshesFiles && (ws.loadingPluginName = "iL", Es && ws.importedMeshesFiles.push(Ks.url)), bs
      } finally {
        ws.removePendingData(bs)
      }
    }
    var Kw = Gs(41478),
      jw = Gs(41324),
      bw = Gs(41884);

    function ow(ss) {
      if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
      const [ws, Gs, us] = ss.min, [ns, cs, Es] = ss.max, {
        BoundingInfo: Ks,
        AP: bs
      } = (0, Kw.b)();
      return new Ks(new bs(ws, Gs, us), new bs(ns, cs, Es))
    }

    function Zw(ss) {
      (0, jw.g)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
    }
    class Uw {
      constructor(ss, ws) {
        this.Zq = ss, this.decode = ws, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ss) {
        let ws = this.viewData.get(ss.index);
        return ws || (ws = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, ws)), ws
      }
      viewBuffer(ss) {
        let ws = this.viewBuffers.get(ss.index);
        return ws || (ws = this.viewBytes(ss).then((ss => new((0, Kw.b)().oo)(this.Zq.NP(), ss, !1))), this.viewBuffers.set(ss.index, ws)), ws
      }
      vertexBuffer(ss, ws) {
        const {
          kind: Gs,
          data: us
        } = ws, ns = `${ss.index}:${Gs}`;
        let cs = this.vertexBuffers.get(ns);
        if (!cs) {
          const Es = ss.bufferView;
          cs = Es ? this.viewBuffer(Es).then((ss => this.layoutVertexBuffer(ss, ws))) : Promise.resolve(us).then((ss => new((0, Kw.b)().VertexBuffer)(this.Zq.NP(), ss, Gs, !1))), this.vertexBuffers.set(ns, cs)
        }
        return cs
      }
      layoutVertexBuffer(ss, ws) {
        let {
          kind: Gs,
          offset: us,
          stride: ns,
          components: cs,
          glType: Es,
          isNormalized: Ks
        } = ws;
        const bs = this.Zq.NP();
        return new((0, Kw.b)().VertexBuffer)(bs, ss, Gs, !1, void 0, ns, void 0, us, cs, Es, Ks, !0, void 0, !0)
      }
      load(ss, ws, Gs) {
        const us = (0, jw.g)(Gs),
          ns = ss => {
            us || (Gs._delayInfo = Gs._delayInfo || [], -1 === Gs._delayInfo.indexOf(ss) && Gs._delayInfo.push(ss))
          },
          cs = ws.draco;
        if (cs) {
          for (const ss in cs.attributeIds) ns(ss);
          let Es = this.dracoGeometry.get(cs.bufferView.index);
          return Es || (Es = this.viewBytes(cs.bufferView).then((async () => {
            let ns;
            try {
              ns = await ts(ws, this.decode)
            } catch (bs) {
              throw new Hs.n(`${ss}: ${bs instanceof Error?bs.message:String(bs)}`)
            }
            const cs = Ys(ws, ns);
            if (us) return cs;
            const Es = ow(ws.position),
              Ks = new((0, Kw.b)().MirroredGeometry)(Gs.name, this.Zq);
            Es && (Ks._boundingInfo = Es, Ks.useBoundingInfoFromGeometry = !0), cs.indexData && Ks.setIndices(cs.indexData);
            for (const ss of cs.vertexAttributes) Ks.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), cs.vertexCount);
            return Ks.link(cs), Ks
          })), this.dracoGeometry.set(cs.bufferView.index, Es)), Es
        }
        const Es = [],
          Ks = ps(ws);
        if (us) return Gs.isUnIndexed = !Ks.indexData, Gs.hasVertexAlpha = (0, bw.g)(ws), Promise.resolve(Ks);
        const bs = new((0, Kw.b)().MirroredGeometry)(Gs.name, this.Zq),
          {
            indexData: os
          } = Ks;
        os ? Es.push(this.viewBytes(ws.indices.bufferView).then((() => {
          bs.setIndices(os)
        }))) : Gs.isUnIndexed = !0;
        for (const [Zs, {
            kind: Us,
            accessor: Ps
          }] of ws.attributes.entries()) ns(Us), Es.push(this.vertexBuffer(Ps, Ks.vertexAttributes[Zs]).then((ss => {
          if ("position" === ss.getKind()) {
            const ss = ow(Ps);
            ss && (bs._boundingInfo = ss, bs.useBoundingInfoFromGeometry = !0)
          }
          bs.setVerticesBuffer(ss, Ks.vertexCount)
        })));
        return (0, bw.g)(ws) && (Gs.hasVertexAlpha = !0), Promise.all(Es).then((() => (bs.link(Ks), bs)))
      }
    }
    var Pw, xw = Gs(41273),
      qw = Gs(41090),
      kw = Gs(41899),
      Qw = Gs(41183),
      Mw = Gs(41250),
      lw = Gs(2998),
      Cw = Gs(41214);

    function mw(ss, ws) {
      ss.metadata = ss.metadata || {};
      const Gs = ss._internalMetadata = ss._internalMetadata || {},
        us = Gs.iL = Gs.iL || {};
      (us.pointers = us.pointers || []).push(ws)
    }

    function gw(ss, ws) {
      if (ws && Object.keys(ws).length > 0) {
        const Gs = ss.metadata = ss.metadata || {};
        (Gs.iL = Gs.iL || {}).extras = ws
      }
    }

    function rw(ss, ws) {
      ws.position = ss.translation ? qw.AP.FromArray(ss.translation) : qw.AP.Zero(), ws.rotationQuaternion = ss.rotation ? qw.Quaternion.FromArray(ss.rotation) : qw.Quaternion.Identity(), ws.Ro = ss.scale ? qw.AP.FromArray(ss.scale) : qw.AP.One()
    }
    class Dw {
      constructor(ss, ws) {
        if (this.Zq = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, ws) {
          const ws = ss.NP(),
            Gs = ss.VY.add((() => {
              this.dispose()
            })),
            us = ws.fP.add((() => {
              for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
            }));
          this.release = () => {
            ss.VY.remove(Gs), ws.fP.remove(us)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ss of this.meshes) this.Zq.xJs(ss);
          for (const ss of this.materials) this.Zq.addMaterial(ss);
          for (const ss of this.geometries) this.Zq.addGeometry(ss);
          for (const ss of this.transformNodes) this.Zq.addTransformNode(ss);
          for (const ss of this.textures) this.Zq.addTexture(ss)
        }
      }
      dispose() {
        var ss;
        for (const ws of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ss of ws.slice()) ss.dispose();
          ws.length = 0
        }
        null === (ss = this.release) || void 0 === ss || ss.call(this), this.release = null
      }
    }
    class yw {
      constructor(ss, ws, Gs, us, ns, cs, Es) {
        this.asset = ss, this.Zq = ws, this.tree = Gs, this.geometryData = ns, this.materials = cs, this.lite = Es, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = us ? Gs : null
      }
      create(ss) {
        if (this.lite) return ss();
        const ws = this.Zq;
        ws._blockEntityCollection = !!this.container;
        try {
          const ws = ss();
          return this.container && (ws._parentContainer = this.container), ws
        } finally {
          ws._blockEntityCollection = !1
        }
      }
      node(ss, ws) {
        return this.create((() => this.lite ? ws ? (0, kw.f)(this.lite, ss) : (0, kw.x)(this.lite, ss) : ws ? new((0, Kw.b)().Mesh)(ss, this.Zq) : new((0, Kw.b)().TransformNode)(ss, this.Zq)))
      }
      async load() {
        var ss;
        this.asset.model.json.nodes && this.createRoot();
        const ws = this.lite ? null : this.Zq,
          Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
        let us;
        ws && (ws.blockMaterialDirtyMechanism = !0);
        try {
          us = this.loadScene()
        } finally {
          null === ws || void 0 === ws || ws._forceBlockMaterialDirtyMechanism(Gs)
        }
        await us;
        const {
          root: ns,
          tree: cs
        } = this;
        ns && (ns.Rm(!0), cs.meshes.push(ns), cs.rootNodes.push(ns));
        for (const Ks of this.asset.model.nodes) {
          const ss = this.nodeObjects.get(Ks.index);
          ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && cs.transformNodes.push(ss);
          for (const ws of null !== (Es = this.nodePrimitives.get(Ks.index)) && void 0 !== Es ? Es : []) {
            var Es;
            cs.meshes.push(ws);
            const ss = ws.geometry;
            ss && !cs.geometries.includes(ss) && cs.geometries.push(ss)
          }
        }
      }
      createRoot() {
        const ss = this.node("__root__", !0);
        this.root = ss, ss.Rm(!1), this.Zq.useRightHandedSystem || rw(Xs, ss)
      }
      loadScene() {
        const ss = [];
        for (const ws of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[ws], (ss => {
          ss.parent = this.root
        })));
        return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
      }
      loadNode(ss, ws) {
        const Gs = `/nodes/${ss.index}`,
          us = [],
          ns = ns => {
            if (mw(ns, Gs), rw(ss, ns), ss.hasCamera && !this.Zq.useRightHandedSystem) {
              const {
                Ro: ss
              } = ns;
              ss.set(-1, ss.y, ss.z)
            }
            for (const ws of ss.children) us.push(this.loadNode(this.asset.model.nodes[ws], (ss => {
              ss.parent = ns
            })));
            (Gs => {
              gw(Gs, ss.extras), ws(Gs)
            })(ns)
          };
        if (null === ss.mesh) {
          const ws = this.node(Ns(ss), !1);
          this.nodeObjects.set(ss.index, ws), ns(ws)
        } else {
          const ws = this.asset.model.meshes[ss.mesh];
          us.push(this.loadMesh(`/meshes/${ws.index}`, ss, ws, ns))
        }
        return Promise.all(us).then((() => {
          for (const Gs of null !== (ws = this.nodePrimitives.get(ss.index)) && void 0 !== ws ? ws : []) {
            var ws;
            Zw(Gs)
          }
          return this.nodeObjects.get(ss.index)
        }))
      }
      loadMesh(ss, ws, Gs, us) {
        const ns = [],
          cs = Ns(ws);
        if (1 === Gs.primitives.length) {
          const us = Gs.primitives[0];
          ns.push(this.loadPrimitive(`${ss}/primitives/${us.index}`, cs, us, (ss => {
            this.nodeObjects.set(ws.index, ss), this.nodePrimitives.set(ws.index, [ss])
          })))
        } else {
          const us = this.node(cs, !1);
          this.nodeObjects.set(ws.index, us);
          const Es = [];
          this.nodePrimitives.set(ws.index, Es);
          for (const ws of Gs.primitives) ns.push(this.loadPrimitive(`${ss}/primitives/${ws.index}`, `${cs}_primitive${ws.index}`, ws, (ss => {
            ss.parent = us, Es.push(ss)
          })))
        }
        const Es = this.nodeObjects.get(ws.index);
        return us(Es), Promise.all(ns).then((() => Es))
      }
      loadPrimitive(ss, ws, Gs, us) {
        const ns = [],
          cs = this.node(ws, !0);
        if (cs.sideOrientation = this.Zq.useRightHandedSystem ? Qw.b.CounterClockWiseSideOrientation : Qw.b.ClockWiseSideOrientation, ns.push(this.geometryData.load(ss, Gs, cs).then((ss => {
            if ((0, jw.g)(cs)) {
              var ws, Gs;
              const us = ss;
              cs.replaceModel(us, Int32Array.of(0, null !== (ws = null === (Gs = us.indexData) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : us.vertexCount, 0, us.vertexCount))
            } else this.create((() => (ss.applyToMesh(cs), ss)))
          }))), this.materials) {
          const ss = 0 === Gs.mode ? Qw.b.PointListDrawMode : Qw.b.TriangleFillMode,
            ws = null === Gs.material ? null : this.asset.model.materials[Gs.material];
          ns.push(this.loadMaterial(ws, ss, (ss => {
            cs.material = ss
          })))
        }
        return mw(cs, ss), us(cs), Promise.all(ns).then((() => cs))
      }
      loadMaterial(ss, ws, Gs) {
        var us;
        const ns = `${null!==(us=null===ss||void 0===ss?void 0:ss.index)&&void 0!==us?us:"default"}:${ws}`;
        let cs = this.materialData.get(ns);
        return cs || (cs = this.createMaterial(ss, ws), this.materialData.set(ns, cs)), Gs(cs.material), cs.promise
      }
      createMaterial(ss, ws) {
        const Gs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
          {
            style: us,
            unlit: ns
          } = this.materials;
        let cs;
        const Es = this.create((() => {
          const Es = (0, Cw.c)({
            name: Gs,
            Zq: this.Zq,
            sets: {
              ...(0, bw.e)(this.asset, ss, us, ns),
              fillMode: ws
            },
            unrendered: !0
          });
          return cs = Es.model, Es.mirror
        }));
        let Ks = Promise.resolve();
        if (ss) {
          const ws = `/materials/${ss.index}`,
            us = cs.diffuseTexture;
          if (us && !us.mirror) Ks = new Promise((ss => setTimeout(ss)));
          else if (us) {
            const ns = us.mirror;
            ns._parentContainer = this.container, ns.name = `${Gs} (Base Color)`, mw(ns, `${ws}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(ns), Ks = (0, Mw.t)(us)
          }
          gw(Es, ss.extras), mw(Es, ws)
        }
        return this.tree.materials.push(Es), {
          material: Es,
          promise: Ks
        }
      }
    }

    function Fw() {
      xw.h.dracoDecodes = rs.decodes, xw.h.dracoWorkersStarted = rs.workersStarted, xw.h.dracoMostWorkers = rs.mostWorkers
    }
    async function zw(ss, ws, Gs, ns, cs) {
      try {
        return await async function(ss, ws, Gs, ns, cs, Es) {
          var Ks;
          let bs;
          const os = null === (Ks = (0, lw.i)()) || void 0 === Ks ? void 0 : Ks.Vo,
            Zs = null !== os && void 0 !== os && os.Mx && ws === os.RY() ? os : null,
            Us = cs && !Zs;
          return await Jw(ss, ws, Gs, ns, us.e, (ss => (bs = new Dw(ws, Us), new yw(ss, ws, bs, Us, new Uw(ws, ns), Es, Zs).load())), !cs), bs
        }(ss, ws, Gs, Is, ns, cs)
      } finally {
        Fw()
      }
    }
    async function Ow(ss, ws, Gs, ns) {
      try {
        return await Jw(ss, ws, Gs, Is, us.e, (ss => ns(ss, new Uw(ws, Is))))
      } finally {
        Fw()
      }
    }
    Pw = Ks, Ms || (Ms = {
      scriptUrl: new URL(Pw.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(Pw.wasmBinaryUrl, location.href).href
    })
  },
  39478: ss => {
    ss.exports = function(ss, ws, Gs, us) {
      var ns = self || window;
      try {
        try {
          var cs;
          try {
            cs = new ns.Blob([ss])
          } catch (os) {
            (cs = new(ns.BlobBuilder || ns.WebKitBlobBuilder || ns.MozBlobBuilder || ns.MSBlobBuilder)).append(ss), cs = cs.getBlob()
          }
          var Es = ns.URL || ns.webkitURL,
            Ks = Es.createObjectURL(cs),
            bs = new ns[ws](Ks, Gs);
          return Es.revokeObjectURL(Ks), bs
        } catch (os) {
          return new ns[ws]("data:application/javascript,".concat(encodeURIComponent(ss)), Gs)
        }
      } catch (os) {
        if (!us) throw Error("Inline worker is not supported");
        return new ns[ws](us, Gs)
      }
    }
  },
  57407: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  57404: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);