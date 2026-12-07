export const id = 266;
export const ids = [266];
export const modules = {
  57148: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      loadGlbAsset: () => JL,
      loadGlbTree: () => gL
    });
    var Yb = Qb(41507),
      Vb = Qb(810),
      Hb = Qb(1489);

    function Sb(bb) {
      return (0, Vb.isThroughDiscordProxy)() ? `https://${Hb.b.discordDomain}/${bb.href}` : bb.href
    }
    const rb = {
      scriptUrl: Sb(new Qb.U(Qb(57151))),
      wasmBinaryUrl: Sb(new Qb.U(Qb(57156)))
    };
    var fb = Qb(2979),
      mb = Qb(39088),
      Ab = Qb.n(mb);

    function Fb() {
      return Ab()('(()=>{class bb extends Error{}function Lb(Lb,Qb){const Yb=Lb._malloc(Qb);if(0===Yb)throw new bb(`Draco: the decoder\'s heap refused ${Qb} bytes`);return Yb}function Qb(Qb,Yb,Vb,Hb){let Sb=null,rb=null,fb=null;try{Sb=new Qb.Decoder,rb=new Qb.DecoderBuffer,rb.Init(Yb,Yb.byteLength);let mb=0;const Ab=Sb.GetEncodedGeometryType(rb);if(Ab===Qb.TRIANGULAR_MESH){const Lb=new Qb.Mesh;fb=Lb;const Yb=Sb.DecodeBufferToMesh(rb,Lb);if(!Yb.ok()||0===Lb.ptr)throw new bb(Yb.error_msg());mb=3*Lb.num_faces()}else{if(Ab!==Qb.POINT_CLOUD)throw new bb(`Draco: Cannot decode invalid geometry type ${Ab}`);{const Lb=new Qb.PointCloud;fb=Lb;const Yb=Sb.DecodeBufferToPointCloud(rb,Lb);if(!Yb.ok()||!Lb.ptr)throw new bb(Yb.error_msg())}}const Fb=fb.num_points();if(Fb!==Hb.vertices||mb!==Hb.indices)throw new bb(`Draco: decoded ${Fb} vertices and ${mb} indices, the accessors declare ${Hb.vertices} and ${Hb.indices}`);const wb=function(bb){return{[bb.DT_FLOAT32]:Float32Array,[bb.DT_INT8]:Int8Array,[bb.DT_INT16]:Int16Array,[bb.DT_INT32]:Int32Array,[bb.DT_UINT8]:Uint8Array,[bb.DT_UINT16]:Uint16Array,[bb.DT_UINT32]:Uint32Array}}(Qb),Xb=[];for(const Lb of Object.keys(Vb)){const Qb=Vb[Lb],Yb=Hb.components[Lb],rb=Sb.GetAttributeByUniqueId(fb,Qb);if(!rb||0===rb.ptr)throw new bb(`Draco: no attribute with id ${Qb} (${Lb})`);const mb=rb.data_type();if(!wb[mb])throw new bb(`Draco: Cannot decode invalid data type ${mb}`);if(rb.num_components()!==Yb)throw new bb(`Draco: ${Lb} decodes to ${rb.num_components()} components, its accessor declares ${Yb}`);Xb.push([Lb,rb,wb[mb]])}let Gb=null;if(Ab===Qb.TRIANGULAR_MESH){const bb=4*mb,Yb=Lb(Qb,bb);try{Sb.GetTrianglesUInt32Array(fb,bb,Yb),Gb=new Uint32Array(mb),Gb.set(new Uint32Array(Qb.HEAPF32.buffer,Yb,mb))}finally{Qb._free(Yb)}}const Tb=[];for(const[bb,Yb,Vb]of Xb){const Hb=Yb.num_components(),rb=Fb*Hb,mb=rb*Vb.BYTES_PER_ELEMENT,Ab=Lb(Qb,mb);try{Sb.GetAttributeDataArrayForAllPoints(fb,Yb,Yb.data_type(),mb,Ab),Tb.push({kind:bb,data:new Vb(Qb.HEAPF32.buffer,Ab,rb).slice(),size:Hb,byteOffset:Yb.byte_offset(),byteStride:Yb.byte_stride(),normalized:Yb.normalized()})}finally{Qb._free(Ab)}}return{indices:Gb,attributes:Tb,totalVertices:Fb}}finally{fb&&Qb.destroy(fb),rb&&Qb.destroy(rb),Sb&&Qb.destroy(Sb)}}const Yb=self;let Vb=null;self.onmessage=bb=>{let{data:Lb}=bb;if("init"===Lb.id){try{importScripts(Lb.url),Vb=DracoDecoderModule({wasmBinary:Lb.wasmBinary}),Yb.postMessage({id:"initDone"})}catch(mb){Yb.postMessage({id:"initError",message:mb instanceof Error?mb.message:String(mb)})}return}const{seq:Hb,data:Sb,attributeIds:rb,expected:fb}=Lb;Vb?Vb.then((bb=>{try{const Lb=Qb(bb,Sb,rb,fb),Vb=Lb.attributes.map((bb=>bb.data.buffer));Lb.indices&&Vb.push(Lb.indices.buffer),Yb.postMessage({id:"decoded",seq:Hb,...Lb},Vb)}catch(mb){Yb.postMessage({id:"decodeError",seq:Hb,message:mb instanceof Error?mb.message:String(mb)})}}),(bb=>{Yb.postMessage({id:"decodeError",seq:Hb,message:bb instanceof Error?bb.message:String(bb)})})):Yb.postMessage({id:"decodeError",seq:Hb,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Qb.p + "dracoDecode.worker.f25cead7.worker.js")
    }
    var wb = Qb(111),
      Xb = Qb(5934),
      Gb = Qb(1005);
    const Tb = 2;
    const kb = 1e3;
    let ib = null,
      ab = null;
    const lb = [],
      Nb = [];
    let sb = 0;
    const xb = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let zb = null;

    function Pb() {
      if (!ib) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: bb,
        wasmBinaryUrl: Lb
      } = ib;
      return ab ??= (0, fb.G)(Lb), ab.catch((() => {
        ab = null
      })), xb.workersStarted++, Promise.all([ab, (0, Gb.l)()]).then((Lb => {
        let [Qb] = Lb;
        return new Promise(((Lb, Yb) => {
          const Vb = new Fb;
          Vb.onerror = bb => {
            Vb.onmessage = null, Vb.onerror = null, Vb.terminate(), Yb(new Error("Draco: the decode worker failed to start" + (bb.message ? `: ${bb.message}` : " (its script did not load)")))
          }, Vb.onmessage = bb => {
            let {
              data: Qb
            } = bb;
            Vb.onmessage = null, Vb.onerror = null, "initDone" === Qb.id ? Lb(Vb) : (Vb.terminate(), Yb(new Error(`Draco: ${"initError"===Qb.id?Qb.message:"the worker did not start"}`)))
          };
          const Hb = Qb.slice().buffer,
            Sb = {
              id: "init",
              url: bb,
              wasmBinary: Hb
            };
          Vb.postMessage(Sb, [Hb])
        }))
      }))
    }

    function gb(bb) {
      const Lb = lb.indexOf(bb); - 1 !== Lb && lb.splice(Lb, 1);
      const Qb = Nb.shift();
      Qb && eb(Qb)
    }

    function Jb(bb, Lb) {
      bb.busy = !0, bb.releaseTimer && (clearTimeout(bb.releaseTimer), bb.releaseTimer = null);
      bb.worker.then((Qb => {
        const Yb = sb++;
        Qb.onmessage = Vb => {
          let {
            data: Hb
          } = Vb;
          if (("decoded" === Hb.id || "decodeError" === Hb.id) && Hb.seq === Yb) {
            if (Qb.onmessage = null, Qb.onerror = null, "decoded" === Hb.id) return xb.decodes++, Lb.resolve({
              indices: Hb.indices,
              attributes: Hb.attributes,
              totalVertices: Hb.totalVertices
            }), void(() => {
              const Lb = Nb.shift();
              Lb ? Jb(bb, Lb) : (bb.busy = !1, bb.releaseTimer = setTimeout((() => {
                const Lb = lb.indexOf(bb); - 1 !== Lb && lb.splice(Lb, 1), bb.worker.then((bb => {
                  bb.terminate()
                }))
              }), kb))
            })();
            Qb.terminate(), Lb.reject(new Error(Hb.message)), gb(bb)
          }
        }, Qb.onerror = Yb => {
          Qb.onmessage = null, Qb.onerror = null, Qb.terminate(), Lb.reject(new Error(`Draco: the decode worker failed: ${Yb.message}`)), gb(bb)
        };
        const Vb = {
          id: "decode",
          seq: Yb,
          data: Lb.data,
          attributeIds: Lb.attributeIds,
          expected: Lb.expected
        };
        Qb.postMessage(Vb, [Lb.data.buffer])
      }), (Qb => {
        Lb.reject(Qb instanceof Error ? Qb : new Error(String(Qb))), gb(bb)
      }))
    }

    function eb(bb) {
      const Lb = lb.find((bb => !bb.busy));
      if (Lb) Jb(Lb, bb);
      else {
        if (zb ??= (0, Xb.e)() ? 1 : function(bb, Lb) {
            const Qb = bb ? Math.max(1, Math.min(Math.floor(.5 * bb), 4)) : 1;
            return Lb ? Math.min(Qb, Tb) : Qb
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, wb.isMobile)()), lb.length < zb) {
          const Lb = {
            worker: Pb(),
            busy: !0,
            releaseTimer: null
          };
          return lb.push(Lb), xb.mostWorkers = Math.max(xb.mostWorkers, lb.length), void Jb(Lb, bb)
        }
        Nb.push(bb)
      }
    }

    function Kb(bb, Lb, Qb) {
      return new Promise(((Yb, Vb) => {
        eb({
          data: new Int8Array(bb.buffer, bb.byteOffset, bb.byteLength).slice(),
          attributeIds: Lb,
          expected: Qb,
          resolve: Yb,
          reject: Vb
        })
      }))
    }
    var pb = Qb(40907),
      Mb = Qb(40919),
      ob = Qb(37058),
      jb = Qb(37050);
    const Ib = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Eb(bb) {
      const Lb = (0, jb.h)(bb.byteLength);
      if (Lb) throw new ob.p(Lb);
      const {
        json: Qb,
        bin: Yb
      } = (0, ob.G)(bb), Vb = (0, jb.e)(Qb, Yb);
      if (Vb) throw new ob.p(Vb);
      try {
        return function(bb, Lb) {
          var Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb;
          const ib = new Map,
            ab = Qb => {
              let Yb = ib.get(Qb);
              if (!Yb) {
                var Vb;
                const Hb = bb.bufferViews[Qb],
                  Sb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0;
                Yb = {
                  index: Qb,
                  bytes: Lb.subarray(Sb, Sb + Hb.byteLength),
                  byteStride: Hb.byteStride
                }, ib.set(Qb, Yb)
              }
              return Yb
            },
            lb = new Map,
            Nb = Lb => {
              let Qb = lb.get(Lb);
              if (!Qb) {
                var Yb;
                const Vb = bb.accessors[Lb];
                Qb = {
                  index: Lb,
                  count: Vb.count,
                  type: Vb.type,
                  numComponents: ob.q[Vb.type],
                  componentType: Vb.componentType,
                  normalized: null !== (Yb = Vb.normalized) && void 0 !== Yb && Yb,
                  byteOffset: Vb.byteOffset,
                  bufferView: void 0 === Vb.bufferView ? null : ab(Vb.bufferView),
                  min: Vb.min,
                  max: Vb.max
                }, lb.set(Lb, Qb)
              }
              return Qb
            },
            sb = null !== (Qb = null === (Yb = bb.extensionsUsed) || void 0 === Yb ? void 0 : Yb.includes("KHR_draco_mesh_compression")) && void 0 !== Qb && Qb,
            xb = (null !== (Vb = bb.meshes) && void 0 !== Vb ? Vb : []).map(((Lb, Qb) => {
              const Yb = Lb.primitives.map(((Lb, Qb) => {
                var Yb, Vb, Hb;
                const Sb = sb ? null === (Yb = Lb.extensions) || void 0 === Yb ? void 0 : Yb.KHR_draco_mesh_compression : void 0;
                let rb = null;
                const fb = [];
                if (Sb) {
                  const Qb = {
                    vertices: bb.accessors[Lb.attributes.POSITION].count,
                    indices: void 0 === Lb.indices ? 0 : bb.accessors[Lb.indices].count,
                    components: {}
                  };
                  rb = {
                    bufferView: ab(Sb.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Qb
                  };
                  for (const [Yb, Vb] of ob.l) {
                    const Hb = Sb.attributes[Yb];
                    if (void 0 === Hb) continue;
                    rb.attributeIds[Vb] = Hb;
                    const fb = Lb.attributes[Yb];
                    var mb;
                    if (void 0 !== fb) rb.normalized[Vb] = null !== (mb = bb.accessors[fb].normalized) && void 0 !== mb && mb, Qb.components[Vb] = ob.q[bb.accessors[fb].type]
                  }
                } else
                  for (const [bb, Ab] of ob.l) {
                    const Qb = Lb.attributes[bb];
                    void 0 !== Qb && fb.push({
                      semantic: bb,
                      kind: Ab,
                      accessor: Nb(Qb)
                    })
                  }
                return {
                  index: Qb,
                  mode: null !== (Vb = Lb.mode) && void 0 !== Vb ? Vb : 4,
                  attributes: fb,
                  indices: Sb || void 0 === Lb.indices ? null : Nb(Lb.indices),
                  position: void 0 === Lb.attributes.POSITION ? null : Nb(Lb.attributes.POSITION),
                  material: null !== (Hb = Lb.material) && void 0 !== Hb ? Hb : null,
                  draco: rb
                }
              }));
              return {
                index: Qb,
                name: Lb.name,
                primitives: Yb,
                extras: Lb.extras
              }
            })),
            zb = (null !== (Hb = bb.nodes) && void 0 !== Hb ? Hb : []).map(((bb, Lb) => {
              var Qb, Yb;
              return {
                index: Lb,
                name: bb.name,
                children: null !== (Qb = bb.children) && void 0 !== Qb ? Qb : [],
                mesh: null !== (Yb = bb.mesh) && void 0 !== Yb ? Yb : null,
                translation: bb.translation,
                rotation: bb.rotation,
                scale: bb.scale,
                hasCamera: void 0 !== bb.camera,
                extras: bb.extras
              }
            })),
            Pb = null !== (Sb = null === (rb = bb.extensionsUsed) || void 0 === rb ? void 0 : rb.includes("KHR_materials_unlit")) && void 0 !== Sb && Sb,
            gb = null !== (fb = null === (mb = bb.extensionsUsed) || void 0 === mb ? void 0 : mb.includes("KHR_texture_transform")) && void 0 !== fb && fb,
            Jb = (null !== (Ab = bb.materials) && void 0 !== Ab ? Ab : []).map(((bb, Lb) => {
              var Qb, Yb, Vb, Hb;
              const Sb = bb.pbrMetallicRoughness,
                rb = null === Sb || void 0 === Sb ? void 0 : Sb.baseColorTexture;
              return {
                index: Lb,
                name: bb.name,
                extras: bb.extras,
                unlit: Pb && void 0 !== (null === (Qb = bb.extensions) || void 0 === Qb ? void 0 : Qb.KHR_materials_unlit),
                pbr: Sb ? {
                  baseColorFactor: Sb.baseColorFactor,
                  metallicFactor: Sb.metallicFactor,
                  roughnessFactor: Sb.roughnessFactor
                } : null,
                baseColorTexture: rb ? {
                  texture: rb.index,
                  transform: gb && (null === (Yb = rb.extensions) || void 0 === Yb ? void 0 : Yb.KHR_texture_transform) || null
                } : null,
                emissiveFactor: bb.emissiveFactor,
                alphaMode: null !== (Vb = bb.alphaMode) && void 0 !== Vb ? Vb : "OPAQUE",
                alphaCutoff: bb.alphaCutoff,
                doubleSided: null !== (Hb = bb.doubleSided) && void 0 !== Hb && Hb
              }
            })),
            eb = (null !== (Fb = bb.textures) && void 0 !== Fb ? Fb : []).map(((Lb, Qb) => {
              var Yb, Vb;
              const Hb = void 0 === Lb.sampler ? Ib : {
                index: Lb.sampler,
                ...null === (Yb = bb.samplers) || void 0 === Yb ? void 0 : Yb[Lb.sampler]
              };
              return {
                index: Qb,
                sampler: {
                  index: Hb.index,
                  magFilter: Hb.magFilter,
                  minFilter: Hb.minFilter,
                  wrapS: Hb.wrapS,
                  wrapT: Hb.wrapT
                },
                image: null !== (Vb = Lb.source) && void 0 !== Vb ? Vb : -1
              }
            })),
            Kb = (null !== (wb = bb.images) && void 0 !== wb ? wb : []).map(((bb, Lb) => ({
              index: Lb,
              name: bb.name,
              mimeType: bb.mimeType,
              bufferView: ab(bb.bufferView)
            }))),
            pb = null !== (Xb = (0, ob.C)(bb)) && void 0 !== Xb ? Xb : 0;
          return {
            json: bb,
            rootNodes: null !== (Gb = null === (Tb = bb.scenes) || void 0 === Tb || null === (kb = Tb[pb]) || void 0 === kb ? void 0 : kb.nodes) && void 0 !== Gb ? Gb : [],
            nodes: zb,
            meshes: xb,
            materials: Jb,
            textures: eb,
            images: Kb
          }
        }(Qb, Yb)
      } catch (Hb) {
        throw Hb instanceof ob.m ? Hb : new ob.m(`reading the GLB failed: ${Hb instanceof Error?Hb.message:String(Hb)}`)
      }
    }
    async function Ob(bb, Lb) {
      var Qb, Yb;
      const Vb = bb.draco;
      if (!Vb) throw new ob.m("not a Draco primitive");
      let Hb;
      try {
        Hb = await Lb(Vb.bufferView.bytes, Vb.attributeIds, Vb.expected)
      } catch (mb) {
        throw new ob.m(`Draco decoding failed: ${mb instanceof Error?mb.message:String(mb)}`)
      }
      const {
        vertices: Sb,
        indices: rb,
        components: fb
      } = Vb.expected;
      if (Hb.totalVertices !== Sb || (null !== (Qb = null === (Yb = Hb.indices) || void 0 === Yb ? void 0 : Yb.length) && void 0 !== Qb ? Qb : 0) !== rb || Hb.attributes.some((bb => bb.size !== fb[bb.kind] || bb.data.length !== Sb * bb.size))) throw new ob.m("Draco decoding gave other counts than the accessors declare");
      for (const Ab of Hb.attributes) {
        const bb = Vb.normalized[Ab.kind];
        void 0 !== bb && (Ab.normalized = bb)
      }
      return Hb
    }
    const Bb = new WeakMap;

    function hb(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = Bb.get(bb)) && void 0 !== Qb ? Qb : Lb(bb);
      return Bb.set(bb, Yb), Yb
    }

    function tb(bb) {
      const Lb = bb.bufferView,
        Qb = 5125 === bb.componentType ? Uint32Array : Uint16Array,
        Yb = Lb.bytes.buffer,
        Vb = Lb.bytes.byteOffset + (bb.byteOffset || 0);
      return Vb % Qb.BYTES_PER_ELEMENT !== 0 ? new Qb(Yb.slice(Vb, Vb + bb.count * Qb.BYTES_PER_ELEMENT), 0) : new Qb(Yb, Vb, bb.count)
    }

    function Cb(bb, Lb) {
      if (bb.min && bb.max) return [new Float64Array(bb.min), new Float64Array(bb.max)];
      const Qb = Lb.find((bb => {
          let {
            kind: Lb
          } = bb;
          return "position" === Lb
        })),
        Yb = Qb ? (0, Mb.f)(Qb, bb.count) : new Float32Array(0);
      return (0, Mb.r)(Yb.length / 3, ((bb, Lb) => Yb[3 * bb + Lb]))
    }

    function qb(bb) {
      const Lb = bb.attributes.map((bb => {
          var Lb, Qb;
          let {
            kind: Yb,
            accessor: Vb
          } = bb;
          const {
            bufferView: Hb,
            numComponents: Sb
          } = Vb;
          if (!Hb) {
            return {
              kind: Yb,
              data: hb(Vb, (() => new Float32Array(Sb * Vb.count))),
              offset: 0,
              stride: 4 * Sb,
              components: Sb,
              glType: 5126,
              isNormalized: !1
            }
          }
          const rb = null !== (Lb = Hb.byteStride) && void 0 !== Lb ? Lb : Sb * ob.d[Vb.componentType];
          return {
            kind: Yb,
            data: Hb.bytes,
            offset: null !== (Qb = Vb.byteOffset) && void 0 !== Qb ? Qb : 0,
            stride: rb,
            components: Sb,
            glType: Vb.componentType,
            isNormalized: Vb.normalized
          }
        })),
        Qb = bb.indices,
        Yb = Qb && hb(Qb, tb),
        Vb = bb.position;
      return new Mb.e(Lb, Yb, Vb.count, ...Cb(Vb, Lb))
    }
    const ub = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function cb(bb, Lb) {
      const Qb = Lb.attributes.map((bb => {
        let {
          kind: Lb,
          data: Qb,
          size: Yb,
          byteOffset: Vb,
          byteStride: Hb,
          normalized: Sb
        } = bb;
        return {
          kind: Lb,
          data: Qb,
          offset: Vb,
          stride: Hb,
          components: Yb,
          glType: 5120 + ub.indexOf(Qb.constructor),
          isNormalized: Sb
        }
      }));
      return new Mb.e(Qb, Lb.indices, Lb.totalVertices, ...Cb(bb.position, Qb))
    }

    function yb(bb) {
      const Lb = bb.lastIndexOf("/");
      return Lb < 0 ? bb : bb.substring(Lb + 1)
    }

    function Wb(bb) {
      const Lb = bb.lastIndexOf("/");
      return Lb < 0 ? "" : bb.substring(0, Lb + 1)
    }

    function Db(bb) {
      return bb.name || `node${bb.index}`
    }
    const Ub = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      Zb = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      nb = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function vb(bb) {
      var Lb, Qb, Yb, Vb;
      const Hb = null !== (Lb = bb.minFilter) && void 0 !== Lb ? Lb : 9987;
      return 9729 === (null !== (Qb = bb.magFilter) && void 0 !== Qb ? Qb : 9729) ? null !== (Yb = Zb[Hb]) && void 0 !== Yb ? Yb : 3 : null !== (Vb = nb[Hb]) && void 0 !== Vb ? Vb : 4
    }
    const Rb = {
      33071: 0,
      33648: 2
    };

    function db(bb) {
      var Lb;
      return null !== (Lb = Rb[null !== bb && void 0 !== bb ? bb : 10497]) && void 0 !== Lb ? Lb : 1
    }

    function bL(bb) {
      return 9728 === bb.minFilter || 9729 === bb.minFilter
    }

    function LL(bb) {
      var Lb, Qb, Yb;
      const Vb = Float64Array.from(null !== (Lb = bb.scale) && void 0 !== Lb ? Lb : [1, 1, 1]);
      return bb.hasCamera && (Vb[0] = -1), {
        translation: Float64Array.from(null !== (Qb = bb.translation) && void 0 !== Qb ? Qb : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Yb = bb.rotation) && void 0 !== Yb ? Yb : [0, 0, 0, 1]),
        scale: Vb
      }
    }

    function QL(bb, Lb) {
      let {
        translation: Qb,
        rotation: Yb,
        scale: Vb
      } = bb;
      const Hb = new Float32Array(16);
      return (0, pb.e)(Vb, 0, Yb, 0, Qb, 0, Hb), Lb && (0, pb.n)(Hb, Lb, 0, Hb), Hb
    }
    class YL {
      constructor(bb, Lb, Qb, Yb) {
        this.model = bb, this.decode = Lb, this.fileInfo = Qb, this.uniqueRootUrl = Yb, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Vb = new Set,
          Hb = (Lb, Qb) => {
            const Yb = bb.nodes[Lb];
            if (this.parents.has(Yb)) throw new ob.m(`/nodes/${Lb}: Invalid recursive node hierarchy`);
            this.parents.set(Yb, Qb);
            const Sb = null === Yb.mesh ? [] : bb.meshes[Yb.mesh].primitives,
              rb = Sb.map((bb => {
                const Lb = Sb.length > 1;
                return {
                  name: Lb ? `${Db(Yb)}_primitive${bb.index}` : Db(Yb),
                  node: Yb,
                  primitive: bb,
                  part: Lb,
                  geometry: null
                }
              }));
            this.uses.set(Yb, rb);
            const fb = null !== Yb.mesh && Vb.has(Yb.mesh);
            Vb.add(Yb.mesh), this.own.set(Yb, fb ? [] : rb);
            for (const bb of Yb.children) Hb(bb, Yb)
          };
        for (const Sb of bb.rootNodes) Hb(Sb, null);
        this.primitives = bb.nodes.flatMap((bb => {
          var Lb;
          return null !== (Lb = this.own.get(bb)) && void 0 !== Lb ? Lb : []
        }))
      }
      decodeGeometries() {
        const bb = new Map;
        return Promise.all(this.primitives.map((async Lb => {
          const {
            primitive: Qb
          } = Lb, Yb = Qb.draco;
          let Vb = Yb ? bb.get(Yb.bufferView.index) : Promise.resolve(qb(Qb));
          Vb || (Vb = Ob(Qb, this.decode).then((bb => cb(Qb, bb))), bb.set(Yb.bufferView.index, Vb)), Lb.geometry = await Vb
        })))
      }
      parentOf(bb) {
        var Lb;
        return null !== (Lb = this.parents.get(bb)) && void 0 !== Lb ? Lb : null
      }
      meshesUnder(bb) {
        const Lb = this.model.nodes.filter((bb => this.uses.has(bb)));
        for (const Yb of Lb) {
          const Lb = this.uses.get(Yb),
            Qb = Lb.find((Lb => Lb.name === bb));
          if (Qb) return 1 === Lb.length ? this.subtree(Yb) : this.own.get(Yb).includes(Qb) ? [Qb] : []
        }
        const Qb = Lb.find((Lb => 1 !== this.uses.get(Lb).length && Db(Lb) === bb));
        return Qb ? this.subtree(Qb) : null
      }
      subtree(bb) {
        return [...this.own.get(bb), ...bb.children.flatMap((bb => this.subtree(this.model.nodes[bb])))]
      }
      worldMatrix(bb, Lb, Qb) {
        let Yb = QL(LL(Lb ? Ub : {}), null);
        const Vb = [];
        for (let Sb = bb.part ? bb.node : this.parentOf(bb.node); Sb; Sb = this.parentOf(Sb)) Vb.unshift(Sb);
        for (const Sb of Vb) Yb = QL(LL(Sb), Yb);
        const Hb = LL(bb.part ? {} : bb.node);
        return void 0 !== Qb && Hb.scale.fill(Qb), QL(Hb, Yb)
      }
      floats(bb) {
        const {
          vertexAttributes: Lb,
          vertexCount: Qb
        } = bb.geometry;
        return new Map(Lb.map((bb => [bb.kind, (0, Mb.f)(bb, Qb)])))
      }
      imageUrl(bb) {
        return function(bb, Lb, Qb) {
          let {
            name: Yb
          } = Lb;
          return `data:${bb}${Yb}#image${Qb}`
        }(this.uniqueRootUrl, this.fileInfo, bb)
      }
      textureDesc(bb, Lb) {
        var Qb;
        let {
          texture: Yb,
          transform: Vb
        } = bb;
        const {
          sampler: Hb,
          image: Sb
        } = this.model.textures[Yb], {
          bufferView: rb,
          mimeType: fb,
          name: mb
        } = this.model.images[Sb], Ab = Vb && {
          ...Vb.offset ? {
            uOffset: Vb.offset[0],
            vOffset: Vb.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Vb.rotation ? {
            wAng: -Vb.rotation
          } : {},
          ...Vb.scale ? {
            uScale: Vb.scale[0],
            vScale: Vb.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Sb),
          noMipmap: bL(Hb),
          invertY: !1,
          samplingMode: vb(Hb),
          data: {
            bytes: rb.bytes,
            mimeType: fb,
            label: mb,
            context: `/textures/${Yb}`
          },
          sets: {
            wrapU: db(Hb.wrapS),
            wrapV: db(Hb.wrapT),
            ...Ab,
            coordinatesIndex: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.texCoord) && void 0 !== Qb ? Qb : 0,
            hasAlpha: Lb
          }
        }
      }
    }
    async function VL(bb, Lb, Qb, Yb, Vb, Hb) {
      let Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const rb = function(bb, Lb, Qb) {
          return "string" !== typeof Lb ? {
            url: "",
            rootUrl: bb,
            name: Qb()
          } : Lb ? Lb.startsWith("data:") ? {
            url: Lb,
            rootUrl: bb,
            name: ""
          } : bb ? {
            url: bb + Lb,
            rootUrl: bb,
            name: Lb
          } : {
            url: Lb,
            rootUrl: Wb(Lb),
            name: yb(Lb)
          } : {
            url: bb,
            rootUrl: Wb(bb),
            name: yb(bb)
          }
        }(Qb, bb, Vb),
        fb = {};
      Lb.addPendingData(fb);
      try {
        const Qb = Eb(await async function(bb, Lb) {
            return "string" !== typeof Lb ? Lb : bb.url.startsWith("data:") ? (0, ob.u)(bb.url) : await (0, ob.y)(bb.url)
          }(rb, bb)),
          fb = new YL(Qb, Yb, rb, function(bb, Lb) {
            let {
              rootUrl: Qb,
              name: Yb
            } = bb;
            return !Qb.startsWith("file:") && Yb ? Qb : `${Qb}${Lb()}/`
          }(rb, Vb));
        return await Hb(fb), Lb.importedMeshesFiles && (Lb.loadingPluginName = "jR", Sb && Lb.importedMeshesFiles.push(rb.url)), fb
      } finally {
        Lb.removePendingData(fb)
      }
    }
    var HL = Qb(41056),
      SL = Qb(40886),
      rL = Qb(41493);

    function fL(bb) {
      if (null === bb || void 0 === bb || !bb.min || !bb.max) return null;
      const [Lb, Qb, Yb] = bb.min, [Vb, Hb, Sb] = bb.max, {
        BoundingInfo: rb,
        jG: fb
      } = (0, HL.d)();
      return new rb(new fb(Lb, Qb, Yb), new fb(Vb, Hb, Sb))
    }

    function mL(bb) {
      (0, SL.c)(bb) || (bb.geometry && bb.geometry.useBoundingInfoFromGeometry ? bb._updateBoundingInfo() : bb.refreshBoundingInfo(!0, !0))
    }
    class AL {
      constructor(bb, Lb) {
        this.hT = bb, this.decode = Lb, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(bb) {
        let Lb = this.viewData.get(bb.index);
        return Lb || (Lb = this.bufferData.then((() => bb.bytes)), this.viewData.set(bb.index, Lb)), Lb
      }
      viewBuffer(bb) {
        let Lb = this.viewBuffers.get(bb.index);
        return Lb || (Lb = this.viewBytes(bb).then((bb => new((0, HL.d)().VF)(this.hT.MG(), bb, !1))), this.viewBuffers.set(bb.index, Lb)), Lb
      }
      vertexBuffer(bb, Lb) {
        const {
          kind: Qb,
          data: Yb
        } = Lb, Vb = `${bb.index}:${Qb}`;
        let Hb = this.vertexBuffers.get(Vb);
        if (!Hb) {
          const Sb = bb.bufferView;
          Hb = Sb ? this.viewBuffer(Sb).then((bb => this.layoutVertexBuffer(bb, Lb))) : Promise.resolve(Yb).then((bb => new((0, HL.d)().VertexBuffer)(this.hT.MG(), bb, Qb, !1))), this.vertexBuffers.set(Vb, Hb)
        }
        return Hb
      }
      layoutVertexBuffer(bb, Lb) {
        let {
          kind: Qb,
          offset: Yb,
          stride: Vb,
          components: Hb,
          glType: Sb,
          isNormalized: rb
        } = Lb;
        const fb = this.hT.MG();
        return new((0, HL.d)().VertexBuffer)(fb, bb, Qb, !1, void 0, Vb, void 0, Yb, Hb, Sb, rb, !0, void 0, !0)
      }
      load(bb, Lb, Qb) {
        const Yb = (0, SL.c)(Qb),
          Vb = bb => {
            Yb || (Qb._delayInfo = Qb._delayInfo || [], -1 === Qb._delayInfo.indexOf(bb) && Qb._delayInfo.push(bb))
          },
          Hb = Lb.draco;
        if (Hb) {
          for (const bb in Hb.attributeIds) Vb(bb);
          let Sb = this.dracoGeometry.get(Hb.bufferView.index);
          return Sb || (Sb = this.viewBytes(Hb.bufferView).then((async () => {
            let Vb;
            try {
              Vb = await Ob(Lb, this.decode)
            } catch (fb) {
              throw new ob.m(`${bb}: ${fb instanceof Error?fb.message:String(fb)}`)
            }
            const Hb = cb(Lb, Vb);
            if (Yb) return Hb;
            const Sb = fL(Lb.position),
              rb = new((0, HL.d)().MirroredGeometry)(Qb.name, this.hT);
            Sb && (rb._boundingInfo = Sb, rb.useBoundingInfoFromGeometry = !0), Hb.indexData && rb.setIndices(Hb.indexData);
            for (const bb of Hb.vertexAttributes) rb.setVerticesBuffer(this.layoutVertexBuffer(bb.data, bb), Hb.vertexCount);
            return rb.link(Hb), rb
          })), this.dracoGeometry.set(Hb.bufferView.index, Sb)), Sb
        }
        const Sb = [],
          rb = qb(Lb);
        if (Yb) return Qb.isUnIndexed = !rb.indexData, Qb.hasVertexAlpha = (0, rL.f)(Lb), Promise.resolve(rb);
        const fb = new((0, HL.d)().MirroredGeometry)(Qb.name, this.hT),
          {
            indexData: mb
          } = rb;
        mb ? Sb.push(this.viewBytes(Lb.indices.bufferView).then((() => {
          fb.setIndices(mb)
        }))) : Qb.isUnIndexed = !0;
        for (const [Ab, {
            kind: Fb,
            accessor: wb
          }] of Lb.attributes.entries()) Vb(Fb), Sb.push(this.vertexBuffer(wb, rb.vertexAttributes[Ab]).then((bb => {
          if ("position" === bb.getKind()) {
            const bb = fL(wb);
            bb && (fb._boundingInfo = bb, fb.useBoundingInfoFromGeometry = !0)
          }
          fb.setVerticesBuffer(bb, rb.vertexCount)
        })));
        return (0, rL.f)(Lb) && (Qb.hasVertexAlpha = !0), Promise.all(Sb).then((() => (fb.link(rb), fb)))
      }
    }
    var FL, wL = Qb(40838),
      XL = Qb(40620),
      GL = Qb(41502),
      TL = Qb(40736),
      kL = Qb(40822),
      iL = Qb(2962),
      aL = Qb(40780);

    function lL(bb, Lb) {
      bb.metadata = bb.metadata || {};
      const Qb = bb._internalMetadata = bb._internalMetadata || {},
        Yb = Qb.jR = Qb.jR || {};
      (Yb.pointers = Yb.pointers || []).push(Lb)
    }

    function NL(bb, Lb) {
      if (Lb && Object.keys(Lb).length > 0) {
        const Qb = bb.metadata = bb.metadata || {};
        (Qb.jR = Qb.jR || {}).extras = Lb
      }
    }

    function sL(bb, Lb) {
      Lb.position = bb.translation ? XL.jG.FromArray(bb.translation) : XL.jG.Zero(), Lb.rotationQuaternion = bb.rotation ? XL.Quaternion.FromArray(bb.rotation) : XL.Quaternion.Identity(), Lb.gF = bb.scale ? XL.jG.FromArray(bb.scale) : XL.jG.One()
    }
    class xL {
      constructor(bb, Lb) {
        if (this.hT = bb, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Lb) {
          const Lb = bb.MG(),
            Qb = bb.x_.add((() => {
              this.dispose()
            })),
            Yb = Lb.pG.add((() => {
              for (const bb of [...this.geometries, ...this.meshes, ...this.textures]) bb._rebuild()
            }));
          this.release = () => {
            bb.x_.remove(Qb), Lb.pG.remove(Yb)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const bb of this.meshes) this.hT.Mrb(bb);
          for (const bb of this.materials) this.hT.addMaterial(bb);
          for (const bb of this.geometries) this.hT.addGeometry(bb);
          for (const bb of this.transformNodes) this.hT.addTransformNode(bb);
          for (const bb of this.textures) this.hT.addTexture(bb)
        }
      }
      dispose() {
        var bb;
        for (const Lb of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const bb of Lb.slice()) bb.dispose();
          Lb.length = 0
        }
        null === (bb = this.release) || void 0 === bb || bb.call(this), this.release = null
      }
    }
    class zL {
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        this.asset = bb, this.hT = Lb, this.tree = Qb, this.geometryData = Vb, this.materials = Hb, this.lite = Sb, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Yb ? Qb : null
      }
      create(bb) {
        if (this.lite) return bb();
        const Lb = this.hT;
        Lb._blockEntityCollection = !!this.container;
        try {
          const Lb = bb();
          return this.container && (Lb._parentContainer = this.container), Lb
        } finally {
          Lb._blockEntityCollection = !1
        }
      }
      node(bb, Lb) {
        return this.create((() => this.lite ? Lb ? (0, GL.h)(this.lite, bb) : (0, GL.u)(this.lite, bb) : Lb ? new((0, HL.d)().Mesh)(bb, this.hT) : new((0, HL.d)().TransformNode)(bb, this.hT)))
      }
      async load() {
        var bb;
        this.asset.model.json.nodes && this.createRoot();
        const Lb = this.lite ? null : this.hT,
          Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.blockMaterialDirtyMechanism) && void 0 !== bb && bb;
        let Yb;
        Lb && (Lb.blockMaterialDirtyMechanism = !0);
        try {
          Yb = this.loadScene()
        } finally {
          null === Lb || void 0 === Lb || Lb._forceBlockMaterialDirtyMechanism(Qb)
        }
        await Yb;
        const {
          root: Vb,
          tree: Hb
        } = this;
        Vb && (Vb.NK(!0), Hb.meshes.push(Vb), Hb.rootNodes.push(Vb));
        for (const rb of this.asset.model.nodes) {
          const bb = this.nodeObjects.get(rb.index);
          bb && ["TransformNode", "LiteNode"].includes(bb.getClassName()) && Hb.transformNodes.push(bb);
          for (const Lb of null !== (Sb = this.nodePrimitives.get(rb.index)) && void 0 !== Sb ? Sb : []) {
            var Sb;
            Hb.meshes.push(Lb);
            const bb = Lb.geometry;
            bb && !Hb.geometries.includes(bb) && Hb.geometries.push(bb)
          }
        }
      }
      createRoot() {
        const bb = this.node("__root__", !0);
        this.root = bb, bb.NK(!1), this.hT.useRightHandedSystem || sL(Ub, bb)
      }
      loadScene() {
        const bb = [];
        for (const Lb of this.asset.model.rootNodes) bb.push(this.loadNode(this.asset.model.nodes[Lb], (bb => {
          bb.parent = this.root
        })));
        return bb.push(Promise.resolve()), Promise.all(bb).then((() => {}))
      }
      loadNode(bb, Lb) {
        const Qb = `/nodes/${bb.index}`,
          Yb = [],
          Vb = Vb => {
            if (lL(Vb, Qb), sL(bb, Vb), bb.hasCamera && !this.hT.useRightHandedSystem) {
              const {
                gF: bb
              } = Vb;
              bb.set(-1, bb.y, bb.z)
            }
            for (const Lb of bb.children) Yb.push(this.loadNode(this.asset.model.nodes[Lb], (bb => {
              bb.parent = Vb
            })));
            (Qb => {
              NL(Qb, bb.extras), Lb(Qb)
            })(Vb)
          };
        if (null === bb.mesh) {
          const Lb = this.node(Db(bb), !1);
          this.nodeObjects.set(bb.index, Lb), Vb(Lb)
        } else {
          const Lb = this.asset.model.meshes[bb.mesh];
          Yb.push(this.loadMesh(`/meshes/${Lb.index}`, bb, Lb, Vb))
        }
        return Promise.all(Yb).then((() => {
          for (const Qb of null !== (Lb = this.nodePrimitives.get(bb.index)) && void 0 !== Lb ? Lb : []) {
            var Lb;
            mL(Qb)
          }
          return this.nodeObjects.get(bb.index)
        }))
      }
      loadMesh(bb, Lb, Qb, Yb) {
        const Vb = [],
          Hb = Db(Lb);
        if (1 === Qb.primitives.length) {
          const Yb = Qb.primitives[0];
          Vb.push(this.loadPrimitive(`${bb}/primitives/${Yb.index}`, Hb, Yb, (bb => {
            this.nodeObjects.set(Lb.index, bb), this.nodePrimitives.set(Lb.index, [bb])
          })))
        } else {
          const Yb = this.node(Hb, !1);
          this.nodeObjects.set(Lb.index, Yb);
          const Sb = [];
          this.nodePrimitives.set(Lb.index, Sb);
          for (const Lb of Qb.primitives) Vb.push(this.loadPrimitive(`${bb}/primitives/${Lb.index}`, `${Hb}_primitive${Lb.index}`, Lb, (bb => {
            bb.parent = Yb, Sb.push(bb)
          })))
        }
        const Sb = this.nodeObjects.get(Lb.index);
        return Yb(Sb), Promise.all(Vb).then((() => Sb))
      }
      loadPrimitive(bb, Lb, Qb, Yb) {
        const Vb = [],
          Hb = this.node(Lb, !0);
        if (Hb.sideOrientation = this.hT.useRightHandedSystem ? TL.b.CounterClockWiseSideOrientation : TL.b.ClockWiseSideOrientation, Vb.push(this.geometryData.load(bb, Qb, Hb).then((bb => {
            if ((0, SL.c)(Hb)) {
              var Lb, Qb;
              const Yb = bb;
              Hb.replaceModel(Yb, Int32Array.of(0, null !== (Lb = null === (Qb = Yb.indexData) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : Yb.vertexCount, 0, Yb.vertexCount))
            } else this.create((() => (bb.applyToMesh(Hb), bb)))
          }))), this.materials) {
          const bb = 0 === Qb.mode ? TL.b.PointListDrawMode : TL.b.TriangleFillMode,
            Lb = null === Qb.material ? null : this.asset.model.materials[Qb.material];
          Vb.push(this.loadMaterial(Lb, bb, (bb => {
            Hb.material = bb
          })))
        }
        return lL(Hb, bb), Yb(Hb), Promise.all(Vb).then((() => Hb))
      }
      loadMaterial(bb, Lb, Qb) {
        var Yb;
        const Vb = `${null!==(Yb=null===bb||void 0===bb?void 0:bb.index)&&void 0!==Yb?Yb:"default"}:${Lb}`;
        let Hb = this.materialData.get(Vb);
        return Hb || (Hb = this.createMaterial(bb, Lb), this.materialData.set(Vb, Hb)), Qb(Hb.material), Hb.promise
      }
      createMaterial(bb, Lb) {
        const Qb = bb ? bb.name || `material${bb.index}` : "__GLTFLoader._default",
          {
            style: Yb,
            unlit: Vb
          } = this.materials;
        let Hb;
        const Sb = this.create((() => {
          const Sb = (0, aL.e)({
            name: Qb,
            hT: this.hT,
            sets: {
              ...(0, rL.b)(this.asset, bb, Yb, Vb),
              fillMode: Lb
            },
            unrendered: !0
          });
          return Hb = Sb.model, Sb.mirror
        }));
        let rb = Promise.resolve();
        if (bb) {
          const Lb = `/materials/${bb.index}`,
            Yb = Hb.diffuseTexture;
          if (Yb && !Yb.mirror) rb = new Promise((bb => setTimeout(bb)));
          else if (Yb) {
            const Vb = Yb.mirror;
            Vb._parentContainer = this.container, Vb.name = `${Qb} (Base Color)`, lL(Vb, `${Lb}${bb.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Vb), rb = (0, kL.r)(Yb)
          }
          NL(Sb, bb.extras), lL(Sb, Lb)
        }
        return this.tree.materials.push(Sb), {
          material: Sb,
          promise: rb
        }
      }
    }

    function PL() {
      wL.e.dracoDecodes = xb.decodes, wL.e.dracoWorkersStarted = xb.workersStarted, wL.e.dracoMostWorkers = xb.mostWorkers
    }
    async function gL(bb, Lb, Qb, Vb, Hb) {
      try {
        return await async function(bb, Lb, Qb, Vb, Hb, Sb) {
          var rb;
          let fb;
          const mb = null === (rb = (0, iL.i)()) || void 0 === rb ? void 0 : rb.eF,
            Ab = null !== mb && void 0 !== mb && mb.dG && Lb === mb.N_() ? mb : null,
            Fb = Hb && !Ab;
          return await VL(bb, Lb, Qb, Vb, Yb.b, (bb => (fb = new xL(Lb, Fb), new zL(bb, Lb, fb, Fb, new AL(Lb, Vb), Sb, Ab).load())), !Hb), fb
        }(bb, Lb, Qb, Kb, Vb, Hb)
      } finally {
        PL()
      }
    }
    async function JL(bb, Lb, Qb, Vb) {
      try {
        return await VL(bb, Lb, Qb, Kb, Yb.b, (bb => Vb(bb, new AL(Lb, Kb))))
      } finally {
        PL()
      }
    }
    FL = rb, ib || (ib = {
      scriptUrl: new URL(FL.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(FL.wasmBinaryUrl, location.href).href
    })
  },
  39088: bb => {
    bb.exports = function(bb, Lb, Qb, Yb) {
      var Vb = self || window;
      try {
        try {
          var Hb;
          try {
            Hb = new Vb.Blob([bb])
          } catch (mb) {
            (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
          }
          var Sb = Vb.URL || Vb.webkitURL,
            rb = Sb.createObjectURL(Hb),
            fb = new Vb[Lb](rb, Qb);
          return Sb.revokeObjectURL(rb), fb
        } catch (mb) {
          return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
        }
      } catch (mb) {
        if (!Yb) throw Error("Inline worker is not supported");
        return new Vb[Lb](Yb, Qb)
      }
    }
  },
  57156: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  57151: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);