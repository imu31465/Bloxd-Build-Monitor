export const id = 243;
export const ids = [243];
export const modules = {
  54344: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadGlbAsset: () => LQ,
      loadGlbTree: () => ZQ
    });
    var Ts = fs(39913),
      ws = fs(128),
      Ds = fs(1279);

    function Ks(ss) {
      return (0, ws.isDiscordClient)() ? `https://${Ds.e.discordDomain}/${ss.href}` : ss.href
    }
    const ls = {
      scriptUrl: Ks(new fs.U(fs(54350))),
      wasmBinaryUrl: Ks(new fs.U(fs(54359)))
    };
    var Fs = fs(2457),
      vs = fs(37890),
      Us = fs.n(vs);

    function Hs() {
      return Us()('(()=>{class ss extends Error{}function Qs(Qs,fs){const Ts=Qs._malloc(fs);if(0===Ts)throw new ss(`Draco: the decoder\'s heap refused ${fs} bytes`);return Ts}function fs(fs,Ts,ws,Ds){let Ks=null,ls=null,Fs=null;try{Ks=new fs.Decoder,ls=new fs.DecoderBuffer,ls.Init(Ts,Ts.byteLength);let vs=0;const Us=Ks.GetEncodedGeometryType(ls);if(Us===fs.TRIANGULAR_MESH){const Qs=new fs.Mesh;Fs=Qs;const Ts=Ks.DecodeBufferToMesh(ls,Qs);if(!Ts.ok()||0===Qs.ptr)throw new ss(Ts.error_msg());vs=3*Qs.num_faces()}else{if(Us!==fs.POINT_CLOUD)throw new ss(`Draco: Cannot decode invalid geometry type ${Us}`);{const Qs=new fs.PointCloud;Fs=Qs;const Ts=Ks.DecodeBufferToPointCloud(ls,Qs);if(!Ts.ok()||!Qs.ptr)throw new ss(Ts.error_msg())}}const Hs=Fs.num_points();if(Hs!==Ds.vertices||vs!==Ds.indices)throw new ss(`Draco: decoded ${Hs} vertices and ${vs} indices, the accessors declare ${Ds.vertices} and ${Ds.indices}`);const as=function(ss){return{[ss.DT_FLOAT32]:Float32Array,[ss.DT_INT8]:Int8Array,[ss.DT_INT16]:Int16Array,[ss.DT_INT32]:Int32Array,[ss.DT_UINT8]:Uint8Array,[ss.DT_UINT16]:Uint16Array,[ss.DT_UINT32]:Uint32Array}}(fs),Bs=[];for(const Qs of Object.keys(ws)){const fs=ws[Qs],Ts=Ds.components[Qs],ls=Ks.GetAttributeByUniqueId(Fs,fs);if(!ls||0===ls.ptr)throw new ss(`Draco: no attribute with id ${fs} (${Qs})`);const vs=ls.data_type();if(!as[vs])throw new ss(`Draco: Cannot decode invalid data type ${vs}`);if(ls.num_components()!==Ts)throw new ss(`Draco: ${Qs} decodes to ${ls.num_components()} components, its accessor declares ${Ts}`);Bs.push([Qs,ls,as[vs]])}let Os=null;if(Us===fs.TRIANGULAR_MESH){const ss=4*vs,Ts=Qs(fs,ss);try{Ks.GetTrianglesUInt32Array(Fs,ss,Ts),Os=new Uint32Array(vs),Os.set(new Uint32Array(fs.HEAPF32.buffer,Ts,vs))}finally{fs._free(Ts)}}const As=[];for(const[ss,Ts,ws]of Bs){const Ds=Ts.num_components(),ls=Hs*Ds,vs=ls*ws.BYTES_PER_ELEMENT,Us=Qs(fs,vs);try{Ks.GetAttributeDataArrayForAllPoints(Fs,Ts,Ts.data_type(),vs,Us),As.push({kind:ss,data:new ws(fs.HEAPF32.buffer,Us,ls).slice(),size:Ds,byteOffset:Ts.byte_offset(),byteStride:Ts.byte_stride(),normalized:Ts.normalized()})}finally{fs._free(Us)}}return{indices:Os,attributes:As,totalVertices:Hs}}finally{Fs&&fs.destroy(Fs),ls&&fs.destroy(ls),Ks&&fs.destroy(Ks)}}const Ts=self;let ws=null;self.onmessage=ss=>{let{data:Qs}=ss;if("init"===Qs.id){try{importScripts(Qs.url),ws=DracoDecoderModule({wasmBinary:Qs.wasmBinary}),Ts.postMessage({id:"initDone"})}catch(vs){Ts.postMessage({id:"initError",message:vs instanceof Error?vs.message:String(vs)})}return}const{seq:Ds,data:Ks,attributeIds:ls,expected:Fs}=Qs;ws?ws.then((ss=>{try{const Qs=fs(ss,Ks,ls,Fs),ws=Qs.attributes.map((ss=>ss.data.buffer));Qs.indices&&ws.push(Qs.indices.buffer),Ts.postMessage({id:"decoded",seq:Ds,...Qs},ws)}catch(vs){Ts.postMessage({id:"decodeError",seq:Ds,message:vs instanceof Error?vs.message:String(vs)})}}),(ss=>{Ts.postMessage({id:"decodeError",seq:Ds,message:ss instanceof Error?ss.message:String(ss)})})):Ts.postMessage({id:"decodeError",seq:Ds,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, fs.p + "dracoDecode.worker.988bd199.worker.js")
    }
    var as = fs(101),
      Bs = fs(5419),
      Os = fs(322);
    const As = 2;
    const Ms = 1e3;
    let ys = null,
      es = null;
    const ns = [],
      Ns = [];
    let cs = 0;
    const Gs = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Cs = null;

    function ks() {
      if (!ys) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ss,
        wasmBinaryUrl: Qs
      } = ys;
      return es ??= (0, Fs.J)(Qs), es.catch((() => {
        es = null
      })), Gs.workersStarted++, Promise.all([es, (0, Os.o)()]).then((Qs => {
        let [fs] = Qs;
        return new Promise(((Qs, Ts) => {
          const ws = new Hs;
          ws.onerror = ss => {
            ws.onmessage = null, ws.onerror = null, ws.terminate(), Ts(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
          }, ws.onmessage = ss => {
            let {
              data: fs
            } = ss;
            ws.onmessage = null, ws.onerror = null, "initDone" === fs.id ? Qs(ws) : (ws.terminate(), Ts(new Error(`Draco: ${"initError"===fs.id?fs.message:"the worker did not start"}`)))
          };
          const Ds = fs.slice().buffer,
            Ks = {
              id: "init",
              url: ss,
              wasmBinary: Ds
            };
          ws.postMessage(Ks, [Ds])
        }))
      }))
    }

    function hs(ss) {
      const Qs = ns.indexOf(ss); - 1 !== Qs && ns.splice(Qs, 1);
      const fs = Ns.shift();
      fs && Ls(fs)
    }

    function Zs(ss, Qs) {
      ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
      ss.worker.then((fs => {
        const Ts = cs++;
        fs.onmessage = ws => {
          let {
            data: Ds
          } = ws;
          if (("decoded" === Ds.id || "decodeError" === Ds.id) && Ds.seq === Ts) {
            if (fs.onmessage = null, fs.onerror = null, "decoded" === Ds.id) return Gs.decodes++, Qs.resolve({
              indices: Ds.indices,
              attributes: Ds.attributes,
              totalVertices: Ds.totalVertices
            }), void(() => {
              const Qs = Ns.shift();
              Qs ? Zs(ss, Qs) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
                const Qs = ns.indexOf(ss); - 1 !== Qs && ns.splice(Qs, 1), ss.worker.then((ss => {
                  ss.terminate()
                }))
              }), Ms))
            })();
            fs.terminate(), Qs.reject(new Error(Ds.message)), hs(ss)
          }
        }, fs.onerror = Ts => {
          fs.onmessage = null, fs.onerror = null, fs.terminate(), Qs.reject(new Error(`Draco: the decode worker failed: ${Ts.message}`)), hs(ss)
        };
        const ws = {
          id: "decode",
          seq: Ts,
          data: Qs.data,
          attributeIds: Qs.attributeIds,
          expected: Qs.expected
        };
        fs.postMessage(ws, [Qs.data.buffer])
      }), (fs => {
        Qs.reject(fs instanceof Error ? fs : new Error(String(fs))), hs(ss)
      }))
    }

    function Ls(ss) {
      const Qs = ns.find((ss => !ss.busy));
      if (Qs) Zs(Qs, ss);
      else {
        if (Cs ??= (0, Bs.e)() ? 1 : function(ss, Qs) {
            const fs = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
            return Qs ? Math.min(fs, As) : fs
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, as.isMobile)()), ns.length < Cs) {
          const Qs = {
            worker: ks(),
            busy: !0,
            releaseTimer: null
          };
          return ns.push(Qs), Gs.mostWorkers = Math.max(Gs.mostWorkers, ns.length), void Zs(Qs, ss)
        }
        Ns.push(ss)
      }
    }

    function ds(ss, Qs, fs) {
      return new Promise(((Ts, ws) => {
        Ls({
          data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
          attributeIds: Qs,
          expected: fs,
          resolve: Ts,
          reject: ws
        })
      }))
    }
    var ts = fs(39343),
      rs = fs(39357),
      us = fs(35892),
      Is = fs(35886);
    const ps = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function xs(ss) {
      const Qs = (0, Is.l)(ss.byteLength);
      if (Qs) throw new us.l(Qs);
      const {
        json: fs,
        bin: Ts
      } = (0, us.w)(ss), ws = (0, Is.h)(fs, Ts);
      if (ws) throw new us.l(ws);
      try {
        return function(ss, Qs) {
          var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms;
          const ys = new Map,
            es = fs => {
              let Ts = ys.get(fs);
              if (!Ts) {
                var ws;
                const Ds = ss.bufferViews[fs],
                  Ks = null !== (ws = Ds.byteOffset) && void 0 !== ws ? ws : 0;
                Ts = {
                  index: fs,
                  bytes: Qs.subarray(Ks, Ks + Ds.byteLength),
                  byteStride: Ds.byteStride
                }, ys.set(fs, Ts)
              }
              return Ts
            },
            ns = new Map,
            Ns = Qs => {
              let fs = ns.get(Qs);
              if (!fs) {
                var Ts;
                const ws = ss.accessors[Qs];
                fs = {
                  index: Qs,
                  count: ws.count,
                  type: ws.type,
                  numComponents: us.n[ws.type],
                  componentType: ws.componentType,
                  normalized: null !== (Ts = ws.normalized) && void 0 !== Ts && Ts,
                  byteOffset: ws.byteOffset,
                  bufferView: void 0 === ws.bufferView ? null : es(ws.bufferView),
                  min: ws.min,
                  max: ws.max
                }, ns.set(Qs, fs)
              }
              return fs
            },
            cs = null !== (fs = null === (Ts = ss.extensionsUsed) || void 0 === Ts ? void 0 : Ts.includes("KHR_draco_mesh_compression")) && void 0 !== fs && fs,
            Gs = (null !== (ws = ss.meshes) && void 0 !== ws ? ws : []).map(((Qs, fs) => {
              const Ts = Qs.primitives.map(((Qs, fs) => {
                var Ts, ws, Ds;
                const Ks = cs ? null === (Ts = Qs.extensions) || void 0 === Ts ? void 0 : Ts.KHR_draco_mesh_compression : void 0;
                let ls = null;
                const Fs = [];
                if (Ks) {
                  const fs = {
                    vertices: ss.accessors[Qs.attributes.POSITION].count,
                    indices: void 0 === Qs.indices ? 0 : ss.accessors[Qs.indices].count,
                    components: {}
                  };
                  ls = {
                    bufferView: es(Ks.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: fs
                  };
                  for (const [Ts, ws] of us.g) {
                    const Ds = Ks.attributes[Ts];
                    if (void 0 === Ds) continue;
                    ls.attributeIds[ws] = Ds;
                    const Fs = Qs.attributes[Ts];
                    var vs;
                    if (void 0 !== Fs) ls.normalized[ws] = null !== (vs = ss.accessors[Fs].normalized) && void 0 !== vs && vs, fs.components[ws] = us.n[ss.accessors[Fs].type]
                  }
                } else
                  for (const [ss, Us] of us.g) {
                    const fs = Qs.attributes[ss];
                    void 0 !== fs && Fs.push({
                      semantic: ss,
                      kind: Us,
                      accessor: Ns(fs)
                    })
                  }
                return {
                  index: fs,
                  mode: null !== (ws = Qs.mode) && void 0 !== ws ? ws : 4,
                  attributes: Fs,
                  indices: Ks || void 0 === Qs.indices ? null : Ns(Qs.indices),
                  position: void 0 === Qs.attributes.POSITION ? null : Ns(Qs.attributes.POSITION),
                  material: null !== (Ds = Qs.material) && void 0 !== Ds ? Ds : null,
                  draco: ls
                }
              }));
              return {
                index: fs,
                name: Qs.name,
                primitives: Ts,
                extras: Qs.extras
              }
            })),
            Cs = (null !== (Ds = ss.nodes) && void 0 !== Ds ? Ds : []).map(((ss, Qs) => {
              var fs, Ts;
              return {
                index: Qs,
                name: ss.name,
                children: null !== (fs = ss.children) && void 0 !== fs ? fs : [],
                mesh: null !== (Ts = ss.mesh) && void 0 !== Ts ? Ts : null,
                translation: ss.translation,
                rotation: ss.rotation,
                scale: ss.scale,
                hasCamera: void 0 !== ss.camera,
                extras: ss.extras
              }
            })),
            ks = null !== (Ks = null === (ls = ss.extensionsUsed) || void 0 === ls ? void 0 : ls.includes("KHR_materials_unlit")) && void 0 !== Ks && Ks,
            hs = null !== (Fs = null === (vs = ss.extensionsUsed) || void 0 === vs ? void 0 : vs.includes("KHR_texture_transform")) && void 0 !== Fs && Fs,
            Zs = (null !== (Us = ss.materials) && void 0 !== Us ? Us : []).map(((ss, Qs) => {
              var fs, Ts, ws, Ds;
              const Ks = ss.pbrMetallicRoughness,
                ls = null === Ks || void 0 === Ks ? void 0 : Ks.baseColorTexture;
              return {
                index: Qs,
                name: ss.name,
                extras: ss.extras,
                unlit: ks && void 0 !== (null === (fs = ss.extensions) || void 0 === fs ? void 0 : fs.KHR_materials_unlit),
                pbr: Ks ? {
                  baseColorFactor: Ks.baseColorFactor,
                  metallicFactor: Ks.metallicFactor,
                  roughnessFactor: Ks.roughnessFactor
                } : null,
                baseColorTexture: ls ? {
                  texture: ls.index,
                  transform: hs && (null === (Ts = ls.extensions) || void 0 === Ts ? void 0 : Ts.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ss.emissiveFactor,
                alphaMode: null !== (ws = ss.alphaMode) && void 0 !== ws ? ws : "OPAQUE",
                alphaCutoff: ss.alphaCutoff,
                doubleSided: null !== (Ds = ss.doubleSided) && void 0 !== Ds && Ds
              }
            })),
            Ls = (null !== (Hs = ss.textures) && void 0 !== Hs ? Hs : []).map(((Qs, fs) => {
              var Ts, ws;
              const Ds = void 0 === Qs.sampler ? ps : {
                index: Qs.sampler,
                ...null === (Ts = ss.samplers) || void 0 === Ts ? void 0 : Ts[Qs.sampler]
              };
              return {
                index: fs,
                sampler: {
                  index: Ds.index,
                  magFilter: Ds.magFilter,
                  minFilter: Ds.minFilter,
                  wrapS: Ds.wrapS,
                  wrapT: Ds.wrapT
                },
                image: null !== (ws = Qs.source) && void 0 !== ws ? ws : -1
              }
            })),
            ds = (null !== (as = ss.images) && void 0 !== as ? as : []).map(((ss, Qs) => ({
              index: Qs,
              name: ss.name,
              mimeType: ss.mimeType,
              bufferView: es(ss.bufferView)
            }))),
            ts = null !== (Bs = (0, us.t)(ss)) && void 0 !== Bs ? Bs : 0;
          return {
            json: ss,
            rootNodes: null !== (Os = null === (As = ss.scenes) || void 0 === As || null === (Ms = As[ts]) || void 0 === Ms ? void 0 : Ms.nodes) && void 0 !== Os ? Os : [],
            nodes: Cs,
            meshes: Gs,
            materials: Zs,
            textures: Ls,
            images: ds
          }
        }(fs, Ts)
      } catch (Ds) {
        throw Ds instanceof us.i ? Ds : new us.i(`reading the GLB failed: ${Ds instanceof Error?Ds.message:String(Ds)}`)
      }
    }
    async function qs(ss, Qs) {
      var fs, Ts;
      const ws = ss.draco;
      if (!ws) throw new us.i("not a Draco primitive");
      let Ds;
      try {
        Ds = await Qs(ws.bufferView.bytes, ws.attributeIds, ws.expected)
      } catch (vs) {
        throw new us.i(`Draco decoding failed: ${vs instanceof Error?vs.message:String(vs)}`)
      }
      const {
        vertices: Ks,
        indices: ls,
        components: Fs
      } = ws.expected;
      if (Ds.totalVertices !== Ks || (null !== (fs = null === (Ts = Ds.indices) || void 0 === Ts ? void 0 : Ts.length) && void 0 !== fs ? fs : 0) !== ls || Ds.attributes.some((ss => ss.size !== Fs[ss.kind] || ss.data.length !== Ks * ss.size))) throw new us.i("Draco decoding gave other counts than the accessors declare");
      for (const Us of Ds.attributes) {
        const ss = ws.normalized[Us.kind];
        void 0 !== ss && (Us.normalized = ss)
      }
      return Ds
    }
    const ms = new WeakMap;

    function is(ss, Qs) {
      var fs;
      const Ts = null !== (fs = ms.get(ss)) && void 0 !== fs ? fs : Qs(ss);
      return ms.set(ss, Ts), Ts
    }

    function Vs(ss) {
      const Qs = ss.bufferView,
        fs = 5125 === ss.componentType ? Uint32Array : Uint16Array,
        Ts = Qs.bytes.buffer,
        ws = Qs.bytes.byteOffset + (ss.byteOffset || 0);
      return ws % fs.BYTES_PER_ELEMENT !== 0 ? new fs(Ts.slice(ws, ws + ss.count * fs.BYTES_PER_ELEMENT), 0) : new fs(Ts, ws, ss.count)
    }

    function Es(ss, Qs) {
      if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
      const fs = Qs.find((ss => {
          let {
            kind: Qs
          } = ss;
          return "position" === Qs
        })),
        Ts = fs ? (0, rs.k)(fs, ss.count) : new Float32Array(0);
      return (0, rs.v)(Ts.length / 3, ((ss, Qs) => Ts[3 * ss + Qs]))
    }

    function zs(ss) {
      const Qs = ss.attributes.map((ss => {
          var Qs, fs;
          let {
            kind: Ts,
            accessor: ws
          } = ss;
          const {
            bufferView: Ds,
            numComponents: Ks
          } = ws;
          if (!Ds) {
            return {
              kind: Ts,
              data: is(ws, (() => new Float32Array(Ks * ws.count))),
              offset: 0,
              stride: 4 * Ks,
              components: Ks,
              glType: 5126,
              isNormalized: !1
            }
          }
          const ls = null !== (Qs = Ds.byteStride) && void 0 !== Qs ? Qs : Ks * us.b[ws.componentType];
          return {
            kind: Ts,
            data: Ds.bytes,
            offset: null !== (fs = ws.byteOffset) && void 0 !== fs ? fs : 0,
            stride: ls,
            components: Ks,
            glType: ws.componentType,
            isNormalized: ws.normalized
          }
        })),
        fs = ss.indices,
        Ts = fs && is(fs, Vs),
        ws = ss.position;
      return new rs.i(Qs, Ts, ws.count, ...Es(ws, Qs))
    }
    const Ys = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function gs(ss, Qs) {
      const fs = Qs.attributes.map((ss => {
        let {
          kind: Qs,
          data: fs,
          size: Ts,
          byteOffset: ws,
          byteStride: Ds,
          normalized: Ks
        } = ss;
        return {
          kind: Qs,
          data: fs,
          offset: ws,
          stride: Ds,
          components: Ts,
          glType: 5120 + Ys.indexOf(fs.constructor),
          isNormalized: Ks
        }
      }));
      return new rs.i(fs, Qs.indices, Qs.totalVertices, ...Es(ss.position, fs))
    }

    function bs(ss) {
      const Qs = ss.lastIndexOf("/");
      return Qs < 0 ? ss : ss.substring(Qs + 1)
    }

    function Ws(ss) {
      const Qs = ss.lastIndexOf("/");
      return Qs < 0 ? "" : ss.substring(0, Qs + 1)
    }

    function Xs(ss) {
      return ss.name || `node${ss.index}`
    }
    const Rs = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      Ps = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      os = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Ss(ss) {
      var Qs, fs, Ts, ws;
      const Ds = null !== (Qs = ss.minFilter) && void 0 !== Qs ? Qs : 9987;
      return 9729 === (null !== (fs = ss.magFilter) && void 0 !== fs ? fs : 9729) ? null !== (Ts = Ps[Ds]) && void 0 !== Ts ? Ts : 3 : null !== (ws = os[Ds]) && void 0 !== ws ? ws : 4
    }
    const sQ = {
      33071: 0,
      33648: 2
    };

    function QQ(ss) {
      var Qs;
      return null !== (Qs = sQ[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== Qs ? Qs : 1
    }

    function fQ(ss) {
      return 9728 === ss.minFilter || 9729 === ss.minFilter
    }

    function TQ(ss) {
      var Qs, fs, Ts;
      const ws = Float64Array.from(null !== (Qs = ss.scale) && void 0 !== Qs ? Qs : [1, 1, 1]);
      return ss.hasCamera && (ws[0] = -1), {
        translation: Float64Array.from(null !== (fs = ss.translation) && void 0 !== fs ? fs : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Ts = ss.rotation) && void 0 !== Ts ? Ts : [0, 0, 0, 1]),
        scale: ws
      }
    }

    function wQ(ss, Qs) {
      let {
        translation: fs,
        rotation: Ts,
        scale: ws
      } = ss;
      const Ds = new Float32Array(16);
      return (0, ts.d)(ws, 0, Ts, 0, fs, 0, Ds), Qs && (0, ts.o)(Ds, Qs, 0, Ds), Ds
    }
    class DQ {
      constructor(ss, Qs, fs, Ts) {
        this.model = ss, this.decode = Qs, this.fileInfo = fs, this.uniqueRootUrl = Ts, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const ws = new Set,
          Ds = (Qs, fs) => {
            const Ts = ss.nodes[Qs];
            if (this.parents.has(Ts)) throw new us.i(`/nodes/${Qs}: Invalid recursive node hierarchy`);
            this.parents.set(Ts, fs);
            const Ks = null === Ts.mesh ? [] : ss.meshes[Ts.mesh].primitives,
              ls = Ks.map((ss => {
                const Qs = Ks.length > 1;
                return {
                  name: Qs ? `${Xs(Ts)}_primitive${ss.index}` : Xs(Ts),
                  node: Ts,
                  primitive: ss,
                  part: Qs,
                  geometry: null
                }
              }));
            this.uses.set(Ts, ls);
            const Fs = null !== Ts.mesh && ws.has(Ts.mesh);
            ws.add(Ts.mesh), this.own.set(Ts, Fs ? [] : ls);
            for (const ss of Ts.children) Ds(ss, Ts)
          };
        for (const Ks of ss.rootNodes) Ds(Ks, null);
        this.primitives = ss.nodes.flatMap((ss => {
          var Qs;
          return null !== (Qs = this.own.get(ss)) && void 0 !== Qs ? Qs : []
        }))
      }
      decodeGeometries() {
        const ss = new Map;
        return Promise.all(this.primitives.map((async Qs => {
          const {
            primitive: fs
          } = Qs, Ts = fs.draco;
          let ws = Ts ? ss.get(Ts.bufferView.index) : Promise.resolve(zs(fs));
          ws || (ws = qs(fs, this.decode).then((ss => gs(fs, ss))), ss.set(Ts.bufferView.index, ws)), Qs.geometry = await ws
        })))
      }
      parentOf(ss) {
        var Qs;
        return null !== (Qs = this.parents.get(ss)) && void 0 !== Qs ? Qs : null
      }
      meshesUnder(ss) {
        const Qs = this.model.nodes.filter((ss => this.uses.has(ss)));
        for (const Ts of Qs) {
          const Qs = this.uses.get(Ts),
            fs = Qs.find((Qs => Qs.name === ss));
          if (fs) return 1 === Qs.length ? this.subtree(Ts) : this.own.get(Ts).includes(fs) ? [fs] : []
        }
        const fs = Qs.find((Qs => 1 !== this.uses.get(Qs).length && Xs(Qs) === ss));
        return fs ? this.subtree(fs) : null
      }
      subtree(ss) {
        return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
      }
      worldMatrix(ss, Qs, fs) {
        let Ts = wQ(TQ(Qs ? Rs : {}), null);
        const ws = [];
        for (let Ks = ss.part ? ss.node : this.parentOf(ss.node); Ks; Ks = this.parentOf(Ks)) ws.unshift(Ks);
        for (const Ks of ws) Ts = wQ(TQ(Ks), Ts);
        const Ds = TQ(ss.part ? {} : ss.node);
        return void 0 !== fs && Ds.scale.fill(fs), wQ(Ds, Ts)
      }
      floats(ss) {
        const {
          vertexAttributes: Qs,
          vertexCount: fs
        } = ss.geometry;
        return new Map(Qs.map((ss => [ss.kind, (0, rs.k)(ss, fs)])))
      }
      imageUrl(ss) {
        return function(ss, Qs, fs) {
          let {
            name: Ts
          } = Qs;
          return `data:${ss}${Ts}#image${fs}`
        }(this.uniqueRootUrl, this.fileInfo, ss)
      }
      textureDesc(ss, Qs) {
        var fs;
        let {
          texture: Ts,
          transform: ws
        } = ss;
        const {
          sampler: Ds,
          image: Ks
        } = this.model.textures[Ts], {
          bufferView: ls,
          mimeType: Fs,
          name: vs
        } = this.model.images[Ks], Us = ws && {
          ...ws.offset ? {
            uOffset: ws.offset[0],
            vOffset: ws.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...ws.rotation ? {
            wAng: -ws.rotation
          } : {},
          ...ws.scale ? {
            uScale: ws.scale[0],
            vScale: ws.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Ks),
          noMipmap: fQ(Ds),
          invertY: !1,
          samplingMode: Ss(Ds),
          data: {
            bytes: ls.bytes,
            mimeType: Fs,
            label: vs,
            context: `/textures/${Ts}`
          },
          sets: {
            wrapU: QQ(Ds.wrapS),
            wrapV: QQ(Ds.wrapT),
            ...Us,
            coordinatesIndex: null !== (fs = null === ws || void 0 === ws ? void 0 : ws.texCoord) && void 0 !== fs ? fs : 0,
            hasAlpha: Qs
          }
        }
      }
    }
    async function KQ(ss, Qs, fs, Ts, ws, Ds) {
      let Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const ls = function(ss, Qs, fs) {
          return "string" !== typeof Qs ? {
            url: "",
            rootUrl: ss,
            name: fs()
          } : Qs ? Qs.startsWith("data:") ? {
            url: Qs,
            rootUrl: ss,
            name: ""
          } : ss ? {
            url: ss + Qs,
            rootUrl: ss,
            name: Qs
          } : {
            url: Qs,
            rootUrl: Ws(Qs),
            name: bs(Qs)
          } : {
            url: ss,
            rootUrl: Ws(ss),
            name: bs(ss)
          }
        }(fs, ss, ws),
        Fs = {};
      Qs.addPendingData(Fs);
      try {
        const fs = xs(await async function(ss, Qs) {
            return "string" !== typeof Qs ? Qs : ss.url.startsWith("data:") ? (0, us.p)(ss.url) : await (0, us.r)(ss.url)
          }(ls, ss)),
          Fs = new DQ(fs, Ts, ls, function(ss, Qs) {
            let {
              rootUrl: fs,
              name: Ts
            } = ss;
            return !fs.startsWith("file:") && Ts ? fs : `${fs}${Qs()}/`
          }(ls, ws));
        return await Ds(Fs), Qs.importedMeshesFiles && (Qs.loadingPluginName = "Mq", Ks && Qs.importedMeshesFiles.push(ls.url)), Fs
      } finally {
        Qs.removePendingData(Fs)
      }
    }
    var lQ = fs(39493),
      FQ = fs(39322),
      vQ = fs(39901);

    function UQ(ss) {
      if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
      const [Qs, fs, Ts] = ss.min, [ws, Ds, Ks] = ss.max, {
        BoundingInfo: ls,
        rO: Fs
      } = (0, lQ.e)();
      return new ls(new Fs(Qs, fs, Ts), new Fs(ws, Ds, Ks))
    }

    function HQ(ss) {
      (0, FQ.f)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
    }
    class aQ {
      constructor(ss, Qs) {
        this.qA = ss, this.decode = Qs, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ss) {
        let Qs = this.viewData.get(ss.index);
        return Qs || (Qs = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, Qs)), Qs
      }
      viewBuffer(ss) {
        let Qs = this.viewBuffers.get(ss.index);
        return Qs || (Qs = this.viewBytes(ss).then((ss => new((0, lQ.e)().SU)(this.qA.tO(), ss, !1))), this.viewBuffers.set(ss.index, Qs)), Qs
      }
      vertexBuffer(ss, Qs) {
        const {
          kind: fs,
          data: Ts
        } = Qs, ws = `${ss.index}:${fs}`;
        let Ds = this.vertexBuffers.get(ws);
        if (!Ds) {
          const Ks = ss.bufferView;
          Ds = Ks ? this.viewBuffer(Ks).then((ss => this.layoutVertexBuffer(ss, Qs))) : Promise.resolve(Ts).then((ss => new((0, lQ.e)().VertexBuffer)(this.qA.tO(), ss, fs, !1))), this.vertexBuffers.set(ws, Ds)
        }
        return Ds
      }
      layoutVertexBuffer(ss, Qs) {
        let {
          kind: fs,
          offset: Ts,
          stride: ws,
          components: Ds,
          glType: Ks,
          isNormalized: ls
        } = Qs;
        const Fs = this.qA.tO();
        return new((0, lQ.e)().VertexBuffer)(Fs, ss, fs, !1, void 0, ws, void 0, Ts, Ds, Ks, ls, !0, void 0, !0)
      }
      load(ss, Qs, fs) {
        const Ts = (0, FQ.f)(fs),
          ws = ss => {
            Ts || (fs._delayInfo = fs._delayInfo || [], -1 === fs._delayInfo.indexOf(ss) && fs._delayInfo.push(ss))
          },
          Ds = Qs.draco;
        if (Ds) {
          for (const ss in Ds.attributeIds) ws(ss);
          let Ks = this.dracoGeometry.get(Ds.bufferView.index);
          return Ks || (Ks = this.viewBytes(Ds.bufferView).then((async () => {
            let ws;
            try {
              ws = await qs(Qs, this.decode)
            } catch (Fs) {
              throw new us.i(`${ss}: ${Fs instanceof Error?Fs.message:String(Fs)}`)
            }
            const Ds = gs(Qs, ws);
            if (Ts) return Ds;
            const Ks = UQ(Qs.position),
              ls = new((0, lQ.e)().MirroredGeometry)(fs.name, this.qA);
            Ks && (ls._boundingInfo = Ks, ls.useBoundingInfoFromGeometry = !0), Ds.indexData && ls.setIndices(Ds.indexData);
            for (const ss of Ds.vertexAttributes) ls.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), Ds.vertexCount);
            return ls.link(Ds), ls
          })), this.dracoGeometry.set(Ds.bufferView.index, Ks)), Ks
        }
        const Ks = [],
          ls = zs(Qs);
        if (Ts) return fs.isUnIndexed = !ls.indexData, fs.hasVertexAlpha = (0, vQ.f)(Qs), Promise.resolve(ls);
        const Fs = new((0, lQ.e)().MirroredGeometry)(fs.name, this.qA),
          {
            indexData: vs
          } = ls;
        vs ? Ks.push(this.viewBytes(Qs.indices.bufferView).then((() => {
          Fs.setIndices(vs)
        }))) : fs.isUnIndexed = !0;
        for (const [Us, {
            kind: Hs,
            accessor: as
          }] of Qs.attributes.entries()) ws(Hs), Ks.push(this.vertexBuffer(as, ls.vertexAttributes[Us]).then((ss => {
          if ("position" === ss.getKind()) {
            const ss = UQ(as);
            ss && (Fs._boundingInfo = ss, Fs.useBoundingInfoFromGeometry = !0)
          }
          Fs.setVerticesBuffer(ss, ls.vertexCount)
        })));
        return (0, vQ.f)(Qs) && (fs.hasVertexAlpha = !0), Promise.all(Ks).then((() => (Fs.link(ls), Fs)))
      }
    }
    var BQ, OQ = fs(39259),
      AQ = fs(39044),
      MQ = fs(39909),
      yQ = fs(39161),
      eQ = fs(39237),
      nQ = fs(2438),
      NQ = fs(39203);

    function cQ(ss, Qs) {
      ss.metadata = ss.metadata || {};
      const fs = ss._internalMetadata = ss._internalMetadata || {},
        Ts = fs.Mq = fs.Mq || {};
      (Ts.pointers = Ts.pointers || []).push(Qs)
    }

    function GQ(ss, Qs) {
      if (Qs && Object.keys(Qs).length > 0) {
        const fs = ss.metadata = ss.metadata || {};
        (fs.Mq = fs.Mq || {}).extras = Qs
      }
    }

    function jQ(ss, Qs) {
      Qs.position = ss.translation ? AQ.rO.FromArray(ss.translation) : AQ.rO.Zero(), Qs.rotationQuaternion = ss.rotation ? AQ.Quaternion.FromArray(ss.rotation) : AQ.Quaternion.Identity(), Qs.cH = ss.scale ? AQ.rO.FromArray(ss.scale) : AQ.rO.One()
    }
    class CQ {
      constructor(ss, Qs) {
        if (this.qA = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Qs) {
          const Qs = ss.tO(),
            fs = ss.sV.add((() => {
              this.dispose()
            })),
            Ts = Qs.dO.add((() => {
              for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
            }));
          this.release = () => {
            ss.sV.remove(fs), Qs.dO.remove(Ts)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ss of this.meshes) this.qA.vDs(ss);
          for (const ss of this.materials) this.qA.addMaterial(ss);
          for (const ss of this.geometries) this.qA.addGeometry(ss);
          for (const ss of this.transformNodes) this.qA.addTransformNode(ss);
          for (const ss of this.textures) this.qA.addTexture(ss)
        }
      }
      dispose() {
        var ss;
        for (const Qs of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ss of Qs.slice()) ss.dispose();
          Qs.length = 0
        }
        null === (ss = this.release) || void 0 === ss || ss.call(this), this.release = null
      }
    }
    class kQ {
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks) {
        this.asset = ss, this.qA = Qs, this.tree = fs, this.geometryData = ws, this.materials = Ds, this.lite = Ks, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Ts ? fs : null
      }
      create(ss) {
        if (this.lite) return ss();
        const Qs = this.qA;
        Qs._blockEntityCollection = !!this.container;
        try {
          const Qs = ss();
          return this.container && (Qs._parentContainer = this.container), Qs
        } finally {
          Qs._blockEntityCollection = !1
        }
      }
      node(ss, Qs) {
        return this.create((() => this.lite ? Qs ? (0, MQ.g)(this.lite, ss) : (0, MQ.l)(this.lite, ss) : Qs ? new((0, lQ.e)().Mesh)(ss, this.qA) : new((0, lQ.e)().TransformNode)(ss, this.qA)))
      }
      async load() {
        var ss;
        this.asset.model.json.nodes && this.createRoot();
        const Qs = this.lite ? null : this.qA,
          fs = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
        let Ts;
        Qs && (Qs.blockMaterialDirtyMechanism = !0);
        try {
          Ts = this.loadScene()
        } finally {
          null === Qs || void 0 === Qs || Qs._forceBlockMaterialDirtyMechanism(fs)
        }
        await Ts;
        const {
          root: ws,
          tree: Ds
        } = this;
        ws && (ws.JG(!0), Ds.meshes.push(ws), Ds.rootNodes.push(ws));
        for (const ls of this.asset.model.nodes) {
          const ss = this.nodeObjects.get(ls.index);
          ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && Ds.transformNodes.push(ss);
          for (const Qs of null !== (Ks = this.nodePrimitives.get(ls.index)) && void 0 !== Ks ? Ks : []) {
            var Ks;
            Ds.meshes.push(Qs);
            const ss = Qs.geometry;
            ss && !Ds.geometries.includes(ss) && Ds.geometries.push(ss)
          }
        }
      }
      createRoot() {
        const ss = this.node("__root__", !0);
        this.root = ss, ss.JG(!1), this.qA.useRightHandedSystem || jQ(Rs, ss)
      }
      loadScene() {
        const ss = [];
        for (const Qs of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[Qs], (ss => {
          ss.parent = this.root
        })));
        return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
      }
      loadNode(ss, Qs) {
        const fs = `/nodes/${ss.index}`,
          Ts = [],
          ws = ws => {
            if (cQ(ws, fs), jQ(ss, ws), ss.hasCamera && !this.qA.useRightHandedSystem) {
              const {
                cH: ss
              } = ws;
              ss.set(-1, ss.y, ss.z)
            }
            for (const Qs of ss.children) Ts.push(this.loadNode(this.asset.model.nodes[Qs], (ss => {
              ss.parent = ws
            })));
            (fs => {
              GQ(fs, ss.extras), Qs(fs)
            })(ws)
          };
        if (null === ss.mesh) {
          const Qs = this.node(Xs(ss), !1);
          this.nodeObjects.set(ss.index, Qs), ws(Qs)
        } else {
          const Qs = this.asset.model.meshes[ss.mesh];
          Ts.push(this.loadMesh(`/meshes/${Qs.index}`, ss, Qs, ws))
        }
        return Promise.all(Ts).then((() => {
          for (const fs of null !== (Qs = this.nodePrimitives.get(ss.index)) && void 0 !== Qs ? Qs : []) {
            var Qs;
            HQ(fs)
          }
          return this.nodeObjects.get(ss.index)
        }))
      }
      loadMesh(ss, Qs, fs, Ts) {
        const ws = [],
          Ds = Xs(Qs);
        if (1 === fs.primitives.length) {
          const Ts = fs.primitives[0];
          ws.push(this.loadPrimitive(`${ss}/primitives/${Ts.index}`, Ds, Ts, (ss => {
            this.nodeObjects.set(Qs.index, ss), this.nodePrimitives.set(Qs.index, [ss])
          })))
        } else {
          const Ts = this.node(Ds, !1);
          this.nodeObjects.set(Qs.index, Ts);
          const Ks = [];
          this.nodePrimitives.set(Qs.index, Ks);
          for (const Qs of fs.primitives) ws.push(this.loadPrimitive(`${ss}/primitives/${Qs.index}`, `${Ds}_primitive${Qs.index}`, Qs, (ss => {
            ss.parent = Ts, Ks.push(ss)
          })))
        }
        const Ks = this.nodeObjects.get(Qs.index);
        return Ts(Ks), Promise.all(ws).then((() => Ks))
      }
      loadPrimitive(ss, Qs, fs, Ts) {
        const ws = [],
          Ds = this.node(Qs, !0);
        if (Ds.sideOrientation = this.qA.useRightHandedSystem ? yQ.b.CounterClockWiseSideOrientation : yQ.b.ClockWiseSideOrientation, ws.push(this.geometryData.load(ss, fs, Ds).then((ss => {
            if ((0, FQ.f)(Ds)) {
              var Qs, fs;
              const Ts = ss;
              Ds.replaceModel(Ts, Int32Array.of(0, null !== (Qs = null === (fs = Ts.indexData) || void 0 === fs ? void 0 : fs.length) && void 0 !== Qs ? Qs : Ts.vertexCount, 0, Ts.vertexCount))
            } else this.create((() => (ss.applyToMesh(Ds), ss)))
          }))), this.materials) {
          const ss = 0 === fs.mode ? yQ.b.PointListDrawMode : yQ.b.TriangleFillMode,
            Qs = null === fs.material ? null : this.asset.model.materials[fs.material];
          ws.push(this.loadMaterial(Qs, ss, (ss => {
            Ds.material = ss
          })))
        }
        return cQ(Ds, ss), Ts(Ds), Promise.all(ws).then((() => Ds))
      }
      loadMaterial(ss, Qs, fs) {
        var Ts;
        const ws = `${null!==(Ts=null===ss||void 0===ss?void 0:ss.index)&&void 0!==Ts?Ts:"default"}:${Qs}`;
        let Ds = this.materialData.get(ws);
        return Ds || (Ds = this.createMaterial(ss, Qs), this.materialData.set(ws, Ds)), fs(Ds.material), Ds.promise
      }
      createMaterial(ss, Qs) {
        const fs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
          {
            style: Ts,
            unlit: ws
          } = this.materials;
        let Ds;
        const Ks = this.create((() => {
          const Ks = (0, NQ.c)({
            name: fs,
            qA: this.qA,
            sets: {
              ...(0, vQ.e)(this.asset, ss, Ts, ws),
              fillMode: Qs
            },
            unrendered: !0
          });
          return Ds = Ks.model, Ks.mirror
        }));
        let ls = Promise.resolve();
        if (ss) {
          const Qs = `/materials/${ss.index}`,
            Ts = Ds.diffuseTexture;
          if (Ts && !Ts.mirror) ls = new Promise((ss => setTimeout(ss)));
          else if (Ts) {
            const ws = Ts.mirror;
            ws._parentContainer = this.container, ws.name = `${fs} (Base Color)`, cQ(ws, `${Qs}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(ws), ls = (0, eQ.s)(Ts)
          }
          GQ(Ks, ss.extras), cQ(Ks, Qs)
        }
        return this.tree.materials.push(Ks), {
          material: Ks,
          promise: ls
        }
      }
    }

    function hQ() {
      OQ.e.dracoDecodes = Gs.decodes, OQ.e.dracoWorkersStarted = Gs.workersStarted, OQ.e.dracoMostWorkers = Gs.mostWorkers
    }
    async function ZQ(ss, Qs, fs, ws, Ds) {
      try {
        return await async function(ss, Qs, fs, ws, Ds, Ks) {
          var ls;
          let Fs;
          const vs = null === (ls = (0, nQ.h)()) || void 0 === ls ? void 0 : ls.jH,
            Us = null !== vs && void 0 !== vs && vs.oO && Qs === vs.Rm() ? vs : null,
            Hs = Ds && !Us;
          return await KQ(ss, Qs, fs, ws, Ts.e, (ss => (Fs = new CQ(Qs, Hs), new kQ(ss, Qs, Fs, Hs, new aQ(Qs, ws), Ks, Us).load())), !Ds), Fs
        }(ss, Qs, fs, ds, ws, Ds)
      } finally {
        hQ()
      }
    }
    async function LQ(ss, Qs, fs, ws) {
      try {
        return await KQ(ss, Qs, fs, ds, Ts.e, (ss => ws(ss, new aQ(Qs, ds))))
      } finally {
        hQ()
      }
    }
    BQ = ls, ys || (ys = {
      scriptUrl: new URL(BQ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(BQ.wasmBinaryUrl, location.href).href
    })
  },
  37890: ss => {
    ss.exports = function(ss, Qs, fs, Ts) {
      var ws = self || window;
      try {
        try {
          var Ds;
          try {
            Ds = new ws.Blob([ss])
          } catch (vs) {
            (Ds = new(ws.BlobBuilder || ws.WebKitBlobBuilder || ws.MozBlobBuilder || ws.MSBlobBuilder)).append(ss), Ds = Ds.getBlob()
          }
          var Ks = ws.URL || ws.webkitURL,
            ls = Ks.createObjectURL(Ds),
            Fs = new ws[Qs](ls, fs);
          return Ks.revokeObjectURL(ls), Fs
        } catch (vs) {
          return new ws[Qs]("data:application/javascript,".concat(encodeURIComponent(ss)), fs)
        }
      } catch (vs) {
        if (!Ts) throw Error("Inline worker is not supported");
        return new ws[Qs](Ts, fs)
      }
    }
  },
  54359: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  54350: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);