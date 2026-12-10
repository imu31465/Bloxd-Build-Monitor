export const id = 270;
export const ids = [270];
export const modules = {
  63768: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      loadGlbAsset: () => CW,
      loadGlbTree: () => aW
    });
    var mr = or(41428),
      xr = or(773),
      Vr = or(1345);

    function Zr(rr) {
      return (0, xr.isThroughDiscordProxy)() ? `https://${Vr.c.discordDomain}/${rr.href}` : rr.href
    }
    const dr = {
      scriptUrl: Zr(new or.U(or(63774))),
      wasmBinaryUrl: Zr(new or.U(or(63781)))
    };
    var Rr = or(3050),
      gr = or(39525),
      Xr = or.n(gr);

    function nr() {
      return Xr()('(()=>{class rr extends Error{}function Wr(Wr,or){const mr=Wr._malloc(or);if(0===mr)throw new rr(`Draco: the decoder\'s heap refused ${or} bytes`);return mr}function or(or,mr,xr,Vr){let Zr=null,dr=null,Rr=null;try{Zr=new or.Decoder,dr=new or.DecoderBuffer,dr.Init(mr,mr.byteLength);let gr=0;const Xr=Zr.GetEncodedGeometryType(dr);if(Xr===or.TRIANGULAR_MESH){const Wr=new or.Mesh;Rr=Wr;const mr=Zr.DecodeBufferToMesh(dr,Wr);if(!mr.ok()||0===Wr.ptr)throw new rr(mr.error_msg());gr=3*Wr.num_faces()}else{if(Xr!==or.POINT_CLOUD)throw new rr(`Draco: Cannot decode invalid geometry type ${Xr}`);{const Wr=new or.PointCloud;Rr=Wr;const mr=Zr.DecodeBufferToPointCloud(dr,Wr);if(!mr.ok()||!Wr.ptr)throw new rr(mr.error_msg())}}const nr=Rr.num_points();if(nr!==Vr.vertices||gr!==Vr.indices)throw new rr(`Draco: decoded ${nr} vertices and ${gr} indices, the accessors declare ${Vr.vertices} and ${Vr.indices}`);const Sr=function(rr){return{[rr.DT_FLOAT32]:Float32Array,[rr.DT_INT8]:Int8Array,[rr.DT_INT16]:Int16Array,[rr.DT_INT32]:Int32Array,[rr.DT_UINT8]:Uint8Array,[rr.DT_UINT16]:Uint16Array,[rr.DT_UINT32]:Uint32Array}}(or),Er=[];for(const Wr of Object.keys(xr)){const or=xr[Wr],mr=Vr.components[Wr],dr=Zr.GetAttributeByUniqueId(Rr,or);if(!dr||0===dr.ptr)throw new rr(`Draco: no attribute with id ${or} (${Wr})`);const gr=dr.data_type();if(!Sr[gr])throw new rr(`Draco: Cannot decode invalid data type ${gr}`);if(dr.num_components()!==mr)throw new rr(`Draco: ${Wr} decodes to ${dr.num_components()} components, its accessor declares ${mr}`);Er.push([Wr,dr,Sr[gr]])}let Br=null;if(Xr===or.TRIANGULAR_MESH){const rr=4*gr,mr=Wr(or,rr);try{Zr.GetTrianglesUInt32Array(Rr,rr,mr),Br=new Uint32Array(gr),Br.set(new Uint32Array(or.HEAPF32.buffer,mr,gr))}finally{or._free(mr)}}const Nr=[];for(const[rr,mr,xr]of Er){const Vr=mr.num_components(),dr=nr*Vr,gr=dr*xr.BYTES_PER_ELEMENT,Xr=Wr(or,gr);try{Zr.GetAttributeDataArrayForAllPoints(Rr,mr,mr.data_type(),gr,Xr),Nr.push({kind:rr,data:new xr(or.HEAPF32.buffer,Xr,dr).slice(),size:Vr,byteOffset:mr.byte_offset(),byteStride:mr.byte_stride(),normalized:mr.normalized()})}finally{or._free(Xr)}}return{indices:Br,attributes:Nr,totalVertices:nr}}finally{Rr&&or.destroy(Rr),dr&&or.destroy(dr),Zr&&or.destroy(Zr)}}const mr=self;let xr=null;self.onmessage=rr=>{let{data:Wr}=rr;if("init"===Wr.id){try{importScripts(Wr.url),xr=DracoDecoderModule({wasmBinary:Wr.wasmBinary}),mr.postMessage({id:"initDone"})}catch(gr){mr.postMessage({id:"initError",message:gr instanceof Error?gr.message:String(gr)})}return}const{seq:Vr,data:Zr,attributeIds:dr,expected:Rr}=Wr;xr?xr.then((rr=>{try{const Wr=or(rr,Zr,dr,Rr),xr=Wr.attributes.map((rr=>rr.data.buffer));Wr.indices&&xr.push(Wr.indices.buffer),mr.postMessage({id:"decoded",seq:Vr,...Wr},xr)}catch(gr){mr.postMessage({id:"decodeError",seq:Vr,message:gr instanceof Error?gr.message:String(gr)})}}),(rr=>{mr.postMessage({id:"decodeError",seq:Vr,message:rr instanceof Error?rr.message:String(rr)})})):mr.postMessage({id:"decodeError",seq:Vr,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, or.p + "dracoDecode.worker.a023bdf0.worker.js")
    }
    var Sr = or(103),
      Er = or(6185),
      Br = or(949);
    const Nr = 2;
    const Ur = 1e3;
    let zr = null,
      Dr = null;
    const pr = [],
      Kr = [];
    let Lr = 0;
    const lr = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Qr = null;

    function Fr() {
      if (!zr) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: rr,
        wasmBinaryUrl: Wr
      } = zr;
      return Dr ??= (0, Rr.G)(Wr), Dr.catch((() => {
        Dr = null
      })), lr.workersStarted++, Promise.all([Dr, (0, Br.l)()]).then((Wr => {
        let [or] = Wr;
        return new Promise(((Wr, mr) => {
          const xr = new nr;
          xr.onerror = rr => {
            xr.onmessage = null, xr.onerror = null, xr.terminate(), mr(new Error("Draco: the decode worker failed to start" + (rr.message ? `: ${rr.message}` : " (its script did not load)")))
          }, xr.onmessage = rr => {
            let {
              data: or
            } = rr;
            xr.onmessage = null, xr.onerror = null, "initDone" === or.id ? Wr(xr) : (xr.terminate(), mr(new Error(`Draco: ${"initError"===or.id?or.message:"the worker did not start"}`)))
          };
          const Vr = or.slice().buffer,
            Zr = {
              id: "init",
              url: rr,
              wasmBinary: Vr
            };
          xr.postMessage(Zr, [Vr])
        }))
      }))
    }

    function ar(rr) {
      const Wr = pr.indexOf(rr); - 1 !== Wr && pr.splice(Wr, 1);
      const or = Kr.shift();
      or && Ar(or)
    }

    function Cr(rr, Wr) {
      rr.busy = !0, rr.releaseTimer && (clearTimeout(rr.releaseTimer), rr.releaseTimer = null);
      rr.worker.then((or => {
        const mr = Lr++;
        or.onmessage = xr => {
          let {
            data: Vr
          } = xr;
          if (("decoded" === Vr.id || "decodeError" === Vr.id) && Vr.seq === mr) {
            if (or.onmessage = null, or.onerror = null, "decoded" === Vr.id) return lr.decodes++, Wr.resolve({
              indices: Vr.indices,
              attributes: Vr.attributes,
              totalVertices: Vr.totalVertices
            }), void(() => {
              const Wr = Kr.shift();
              Wr ? Cr(rr, Wr) : (rr.busy = !1, rr.releaseTimer = setTimeout((() => {
                const Wr = pr.indexOf(rr); - 1 !== Wr && pr.splice(Wr, 1), rr.worker.then((rr => {
                  rr.terminate()
                }))
              }), Ur))
            })();
            or.terminate(), Wr.reject(new Error(Vr.message)), ar(rr)
          }
        }, or.onerror = mr => {
          or.onmessage = null, or.onerror = null, or.terminate(), Wr.reject(new Error(`Draco: the decode worker failed: ${mr.message}`)), ar(rr)
        };
        const xr = {
          id: "decode",
          seq: mr,
          data: Wr.data,
          attributeIds: Wr.attributeIds,
          expected: Wr.expected
        };
        or.postMessage(xr, [Wr.data.buffer])
      }), (or => {
        Wr.reject(or instanceof Error ? or : new Error(String(or))), ar(rr)
      }))
    }

    function Ar(rr) {
      const Wr = pr.find((rr => !rr.busy));
      if (Wr) Cr(Wr, rr);
      else {
        if (Qr ??= (0, Er.g)() ? 1 : function(rr, Wr) {
            const or = rr ? Math.max(1, Math.min(Math.floor(.5 * rr), 4)) : 1;
            return Wr ? Math.min(or, Nr) : or
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Sr.isMobile)()), pr.length < Qr) {
          const Wr = {
            worker: Fr(),
            busy: !0,
            releaseTimer: null
          };
          return pr.push(Wr), lr.mostWorkers = Math.max(lr.mostWorkers, pr.length), void Cr(Wr, rr)
        }
        Kr.push(rr)
      }
    }

    function fr(rr, Wr, or) {
      return new Promise(((mr, xr) => {
        Ar({
          data: new Int8Array(rr.buffer, rr.byteOffset, rr.byteLength).slice(),
          attributeIds: Wr,
          expected: or,
          resolve: mr,
          reject: xr
        })
      }))
    }
    var wr = or(42720),
      Or = or(42731),
      kr = or(37626),
      hr = or(37619);
    const cr = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function br(rr) {
      const Wr = (0, hr.j)(rr.byteLength);
      if (Wr) throw new kr.n(Wr);
      const {
        json: or,
        bin: mr
      } = (0, kr.C)(rr), xr = (0, hr.g)(or, mr);
      if (xr) throw new kr.n(xr);
      try {
        return function(rr, Wr) {
          var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur;
          const zr = new Map,
            Dr = or => {
              let mr = zr.get(or);
              if (!mr) {
                var xr;
                const Vr = rr.bufferViews[or],
                  Zr = null !== (xr = Vr.byteOffset) && void 0 !== xr ? xr : 0;
                mr = {
                  index: or,
                  bytes: Wr.subarray(Zr, Zr + Vr.byteLength),
                  byteStride: Vr.byteStride
                }, zr.set(or, mr)
              }
              return mr
            },
            pr = new Map,
            Kr = Wr => {
              let or = pr.get(Wr);
              if (!or) {
                var mr;
                const xr = rr.accessors[Wr];
                or = {
                  index: Wr,
                  count: xr.count,
                  type: xr.type,
                  numComponents: kr.q[xr.type],
                  componentType: xr.componentType,
                  normalized: null !== (mr = xr.normalized) && void 0 !== mr && mr,
                  byteOffset: xr.byteOffset,
                  bufferView: void 0 === xr.bufferView ? null : Dr(xr.bufferView),
                  min: xr.min,
                  max: xr.max
                }, pr.set(Wr, or)
              }
              return or
            },
            Lr = null !== (or = null === (mr = rr.extensionsUsed) || void 0 === mr ? void 0 : mr.includes("KHR_draco_mesh_compression")) && void 0 !== or && or,
            lr = (null !== (xr = rr.meshes) && void 0 !== xr ? xr : []).map(((Wr, or) => {
              const mr = Wr.primitives.map(((Wr, or) => {
                var mr, xr, Vr;
                const Zr = Lr ? null === (mr = Wr.extensions) || void 0 === mr ? void 0 : mr.KHR_draco_mesh_compression : void 0;
                let dr = null;
                const Rr = [];
                if (Zr) {
                  const or = {
                    vertices: rr.accessors[Wr.attributes.POSITION].count,
                    indices: void 0 === Wr.indices ? 0 : rr.accessors[Wr.indices].count,
                    components: {}
                  };
                  dr = {
                    bufferView: Dr(Zr.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: or
                  };
                  for (const [mr, xr] of kr.h) {
                    const Vr = Zr.attributes[mr];
                    if (void 0 === Vr) continue;
                    dr.attributeIds[xr] = Vr;
                    const Rr = Wr.attributes[mr];
                    var gr;
                    if (void 0 !== Rr) dr.normalized[xr] = null !== (gr = rr.accessors[Rr].normalized) && void 0 !== gr && gr, or.components[xr] = kr.q[rr.accessors[Rr].type]
                  }
                } else
                  for (const [rr, Xr] of kr.h) {
                    const or = Wr.attributes[rr];
                    void 0 !== or && Rr.push({
                      semantic: rr,
                      kind: Xr,
                      accessor: Kr(or)
                    })
                  }
                return {
                  index: or,
                  mode: null !== (xr = Wr.mode) && void 0 !== xr ? xr : 4,
                  attributes: Rr,
                  indices: Zr || void 0 === Wr.indices ? null : Kr(Wr.indices),
                  position: void 0 === Wr.attributes.POSITION ? null : Kr(Wr.attributes.POSITION),
                  material: null !== (Vr = Wr.material) && void 0 !== Vr ? Vr : null,
                  draco: dr
                }
              }));
              return {
                index: or,
                name: Wr.name,
                primitives: mr,
                extras: Wr.extras
              }
            })),
            Qr = (null !== (Vr = rr.nodes) && void 0 !== Vr ? Vr : []).map(((rr, Wr) => {
              var or, mr;
              return {
                index: Wr,
                name: rr.name,
                children: null !== (or = rr.children) && void 0 !== or ? or : [],
                mesh: null !== (mr = rr.mesh) && void 0 !== mr ? mr : null,
                translation: rr.translation,
                rotation: rr.rotation,
                scale: rr.scale,
                hasCamera: void 0 !== rr.camera,
                extras: rr.extras
              }
            })),
            Fr = null !== (Zr = null === (dr = rr.extensionsUsed) || void 0 === dr ? void 0 : dr.includes("KHR_materials_unlit")) && void 0 !== Zr && Zr,
            ar = null !== (Rr = null === (gr = rr.extensionsUsed) || void 0 === gr ? void 0 : gr.includes("KHR_texture_transform")) && void 0 !== Rr && Rr,
            Cr = (null !== (Xr = rr.materials) && void 0 !== Xr ? Xr : []).map(((rr, Wr) => {
              var or, mr, xr, Vr;
              const Zr = rr.pbrMetallicRoughness,
                dr = null === Zr || void 0 === Zr ? void 0 : Zr.baseColorTexture;
              return {
                index: Wr,
                name: rr.name,
                extras: rr.extras,
                unlit: Fr && void 0 !== (null === (or = rr.extensions) || void 0 === or ? void 0 : or.KHR_materials_unlit),
                pbr: Zr ? {
                  baseColorFactor: Zr.baseColorFactor,
                  metallicFactor: Zr.metallicFactor,
                  roughnessFactor: Zr.roughnessFactor
                } : null,
                baseColorTexture: dr ? {
                  texture: dr.index,
                  transform: ar && (null === (mr = dr.extensions) || void 0 === mr ? void 0 : mr.KHR_texture_transform) || null
                } : null,
                emissiveFactor: rr.emissiveFactor,
                alphaMode: null !== (xr = rr.alphaMode) && void 0 !== xr ? xr : "OPAQUE",
                alphaCutoff: rr.alphaCutoff,
                doubleSided: null !== (Vr = rr.doubleSided) && void 0 !== Vr && Vr
              }
            })),
            Ar = (null !== (nr = rr.textures) && void 0 !== nr ? nr : []).map(((Wr, or) => {
              var mr, xr;
              const Vr = void 0 === Wr.sampler ? cr : {
                index: Wr.sampler,
                ...null === (mr = rr.samplers) || void 0 === mr ? void 0 : mr[Wr.sampler]
              };
              return {
                index: or,
                sampler: {
                  index: Vr.index,
                  magFilter: Vr.magFilter,
                  minFilter: Vr.minFilter,
                  wrapS: Vr.wrapS,
                  wrapT: Vr.wrapT
                },
                image: null !== (xr = Wr.source) && void 0 !== xr ? xr : -1
              }
            })),
            fr = (null !== (Sr = rr.images) && void 0 !== Sr ? Sr : []).map(((rr, Wr) => ({
              index: Wr,
              name: rr.name,
              mimeType: rr.mimeType,
              bufferView: Dr(rr.bufferView)
            }))),
            wr = null !== (Er = (0, kr.A)(rr)) && void 0 !== Er ? Er : 0;
          return {
            json: rr,
            rootNodes: null !== (Br = null === (Nr = rr.scenes) || void 0 === Nr || null === (Ur = Nr[wr]) || void 0 === Ur ? void 0 : Ur.nodes) && void 0 !== Br ? Br : [],
            nodes: Qr,
            meshes: lr,
            materials: Cr,
            textures: Ar,
            images: fr
          }
        }(or, mr)
      } catch (Vr) {
        throw Vr instanceof kr.l ? Vr : new kr.l(`reading the GLB failed: ${Vr instanceof Error?Vr.message:String(Vr)}`)
      }
    }
    async function Gr(rr, Wr) {
      var or, mr;
      const xr = rr.draco;
      if (!xr) throw new kr.l("not a Draco primitive");
      let Vr;
      try {
        Vr = await Wr(xr.bufferView.bytes, xr.attributeIds, xr.expected)
      } catch (gr) {
        throw new kr.l(`Draco decoding failed: ${gr instanceof Error?gr.message:String(gr)}`)
      }
      const {
        vertices: Zr,
        indices: dr,
        components: Rr
      } = xr.expected;
      if (Vr.totalVertices !== Zr || (null !== (or = null === (mr = Vr.indices) || void 0 === mr ? void 0 : mr.length) && void 0 !== or ? or : 0) !== dr || Vr.attributes.some((rr => rr.size !== Rr[rr.kind] || rr.data.length !== Zr * rr.size))) throw new kr.l("Draco decoding gave other counts than the accessors declare");
      for (const Xr of Vr.attributes) {
        const rr = xr.normalized[Xr.kind];
        void 0 !== rr && (Xr.normalized = rr)
      }
      return Vr
    }
    const tr = new WeakMap;

    function er(rr, Wr) {
      var or;
      const mr = null !== (or = tr.get(rr)) && void 0 !== or ? or : Wr(rr);
      return tr.set(rr, mr), mr
    }

    function Ir(rr) {
      const Wr = rr.bufferView,
        or = 5125 === rr.componentType ? Uint32Array : Uint16Array,
        mr = Wr.bytes.buffer,
        xr = Wr.bytes.byteOffset + (rr.byteOffset || 0);
      return xr % or.BYTES_PER_ELEMENT !== 0 ? new or(mr.slice(xr, xr + rr.count * or.BYTES_PER_ELEMENT), 0) : new or(mr, xr, rr.count)
    }

    function vr(rr, Wr) {
      if (rr.min && rr.max) return [new Float64Array(rr.min), new Float64Array(rr.max)];
      const or = Wr.find((rr => {
          let {
            kind: Wr
          } = rr;
          return "position" === Wr
        })),
        mr = or ? (0, Or.i)(or, rr.count) : new Float32Array(0);
      return (0, Or.s)(mr.length / 3, ((rr, Wr) => mr[3 * rr + Wr]))
    }

    function Mr(rr) {
      const Wr = rr.attributes.map((rr => {
          var Wr, or;
          let {
            kind: mr,
            accessor: xr
          } = rr;
          const {
            bufferView: Vr,
            numComponents: Zr
          } = xr;
          if (!Vr) {
            return {
              kind: mr,
              data: er(xr, (() => new Float32Array(Zr * xr.count))),
              offset: 0,
              stride: 4 * Zr,
              components: Zr,
              glType: 5126,
              isNormalized: !1
            }
          }
          const dr = null !== (Wr = Vr.byteStride) && void 0 !== Wr ? Wr : Zr * kr.b[xr.componentType];
          return {
            kind: mr,
            data: Vr.bytes,
            offset: null !== (or = xr.byteOffset) && void 0 !== or ? or : 0,
            stride: dr,
            components: Zr,
            glType: xr.componentType,
            isNormalized: xr.normalized
          }
        })),
        or = rr.indices,
        mr = or && er(or, Ir),
        xr = rr.position;
      return new Or.f(Wr, mr, xr.count, ...vr(xr, Wr))
    }
    const Jr = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function qr(rr, Wr) {
      const or = Wr.attributes.map((rr => {
        let {
          kind: Wr,
          data: or,
          size: mr,
          byteOffset: xr,
          byteStride: Vr,
          normalized: Zr
        } = rr;
        return {
          kind: Wr,
          data: or,
          offset: xr,
          stride: Vr,
          components: mr,
          glType: 5120 + Jr.indexOf(or.constructor),
          isNormalized: Zr
        }
      }));
      return new Or.f(or, Wr.indices, Wr.totalVertices, ...vr(rr.position, or))
    }

    function Hr(rr) {
      const Wr = rr.lastIndexOf("/");
      return Wr < 0 ? rr : rr.substring(Wr + 1)
    }

    function ur(rr) {
      const Wr = rr.lastIndexOf("/");
      return Wr < 0 ? "" : rr.substring(0, Wr + 1)
    }

    function Tr(rr) {
      return rr.name || `node${rr.index}`
    }
    const Yr = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      sr = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      yr = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function ir(rr) {
      var Wr, or, mr, xr;
      const Vr = null !== (Wr = rr.minFilter) && void 0 !== Wr ? Wr : 9987;
      return 9729 === (null !== (or = rr.magFilter) && void 0 !== or ? or : 9729) ? null !== (mr = sr[Vr]) && void 0 !== mr ? mr : 3 : null !== (xr = yr[Vr]) && void 0 !== xr ? xr : 4
    }
    const Pr = {
      33071: 0,
      33648: 2
    };

    function jr(rr) {
      var Wr;
      return null !== (Wr = Pr[null !== rr && void 0 !== rr ? rr : 10497]) && void 0 !== Wr ? Wr : 1
    }

    function rW(rr) {
      return 9728 === rr.minFilter || 9729 === rr.minFilter
    }

    function WW(rr) {
      var Wr, or, mr;
      const xr = Float64Array.from(null !== (Wr = rr.scale) && void 0 !== Wr ? Wr : [1, 1, 1]);
      return rr.hasCamera && (xr[0] = -1), {
        translation: Float64Array.from(null !== (or = rr.translation) && void 0 !== or ? or : [0, 0, 0]),
        rotation: Float64Array.from(null !== (mr = rr.rotation) && void 0 !== mr ? mr : [0, 0, 0, 1]),
        scale: xr
      }
    }

    function oW(rr, Wr) {
      let {
        translation: or,
        rotation: mr,
        scale: xr
      } = rr;
      const Vr = new Float32Array(16);
      return (0, wr.c)(xr, 0, mr, 0, or, 0, Vr), Wr && (0, wr.j)(Vr, Wr, 0, Vr), Vr
    }
    class mW {
      constructor(rr, Wr, or, mr) {
        this.model = rr, this.decode = Wr, this.fileInfo = or, this.uniqueRootUrl = mr, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const xr = new Set,
          Vr = (Wr, or) => {
            const mr = rr.nodes[Wr];
            if (this.parents.has(mr)) throw new kr.l(`/nodes/${Wr}: Invalid recursive node hierarchy`);
            this.parents.set(mr, or);
            const Zr = null === mr.mesh ? [] : rr.meshes[mr.mesh].primitives,
              dr = Zr.map((rr => {
                const Wr = Zr.length > 1;
                return {
                  name: Wr ? `${Tr(mr)}_primitive${rr.index}` : Tr(mr),
                  node: mr,
                  primitive: rr,
                  part: Wr,
                  geometry: null
                }
              }));
            this.uses.set(mr, dr);
            const Rr = null !== mr.mesh && xr.has(mr.mesh);
            xr.add(mr.mesh), this.own.set(mr, Rr ? [] : dr);
            for (const rr of mr.children) Vr(rr, mr)
          };
        for (const Zr of rr.rootNodes) Vr(Zr, null);
        this.primitives = rr.nodes.flatMap((rr => {
          var Wr;
          return null !== (Wr = this.own.get(rr)) && void 0 !== Wr ? Wr : []
        }))
      }
      decodeGeometries() {
        const rr = new Map;
        return Promise.all(this.primitives.map((async Wr => {
          const {
            primitive: or
          } = Wr, mr = or.draco;
          let xr = mr ? rr.get(mr.bufferView.index) : Promise.resolve(Mr(or));
          xr || (xr = Gr(or, this.decode).then((rr => qr(or, rr))), rr.set(mr.bufferView.index, xr)), Wr.geometry = await xr
        })))
      }
      parentOf(rr) {
        var Wr;
        return null !== (Wr = this.parents.get(rr)) && void 0 !== Wr ? Wr : null
      }
      meshesUnder(rr) {
        const Wr = this.model.nodes.filter((rr => this.uses.has(rr)));
        for (const mr of Wr) {
          const Wr = this.uses.get(mr),
            or = Wr.find((Wr => Wr.name === rr));
          if (or) return 1 === Wr.length ? this.subtree(mr) : this.own.get(mr).includes(or) ? [or] : []
        }
        const or = Wr.find((Wr => 1 !== this.uses.get(Wr).length && Tr(Wr) === rr));
        return or ? this.subtree(or) : null
      }
      subtree(rr) {
        return [...this.own.get(rr), ...rr.children.flatMap((rr => this.subtree(this.model.nodes[rr])))]
      }
      worldMatrix(rr, Wr, or) {
        let mr = oW(WW(Wr ? Yr : {}), null);
        const xr = [];
        for (let Zr = rr.part ? rr.node : this.parentOf(rr.node); Zr; Zr = this.parentOf(Zr)) xr.unshift(Zr);
        for (const Zr of xr) mr = oW(WW(Zr), mr);
        const Vr = WW(rr.part ? {} : rr.node);
        return void 0 !== or && Vr.scale.fill(or), oW(Vr, mr)
      }
      floats(rr) {
        const {
          vertexAttributes: Wr,
          vertexCount: or
        } = rr.geometry;
        return new Map(Wr.map((rr => [rr.kind, (0, Or.i)(rr, or)])))
      }
      imageUrl(rr) {
        return function(rr, Wr, or) {
          let {
            name: mr
          } = Wr;
          return `data:${rr}${mr}#image${or}`
        }(this.uniqueRootUrl, this.fileInfo, rr)
      }
      textureDesc(rr, Wr) {
        var or;
        let {
          texture: mr,
          transform: xr
        } = rr;
        const {
          sampler: Vr,
          image: Zr
        } = this.model.textures[mr], {
          bufferView: dr,
          mimeType: Rr,
          name: gr
        } = this.model.images[Zr], Xr = xr && {
          ...xr.offset ? {
            uOffset: xr.offset[0],
            vOffset: xr.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...xr.rotation ? {
            wAng: -xr.rotation
          } : {},
          ...xr.scale ? {
            uScale: xr.scale[0],
            vScale: xr.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Zr),
          noMipmap: rW(Vr),
          invertY: !1,
          samplingMode: ir(Vr),
          data: {
            bytes: dr.bytes,
            mimeType: Rr,
            label: gr,
            context: `/textures/${mr}`
          },
          sets: {
            wrapU: jr(Vr.wrapS),
            wrapV: jr(Vr.wrapT),
            ...Xr,
            coordinatesIndex: null !== (or = null === xr || void 0 === xr ? void 0 : xr.texCoord) && void 0 !== or ? or : 0,
            hasAlpha: Wr
          }
        }
      }
    }
    async function xW(rr, Wr, or, mr, xr, Vr) {
      let Zr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const dr = function(rr, Wr, or) {
          return "string" !== typeof Wr ? {
            url: "",
            rootUrl: rr,
            name: or()
          } : Wr ? Wr.startsWith("data:") ? {
            url: Wr,
            rootUrl: rr,
            name: ""
          } : rr ? {
            url: rr + Wr,
            rootUrl: rr,
            name: Wr
          } : {
            url: Wr,
            rootUrl: ur(Wr),
            name: Hr(Wr)
          } : {
            url: rr,
            rootUrl: ur(rr),
            name: Hr(rr)
          }
        }(or, rr, xr),
        Rr = {};
      Wr.addPendingData(Rr);
      try {
        const or = br(await async function(rr, Wr) {
            return "string" !== typeof Wr ? Wr : rr.url.startsWith("data:") ? (0, kr.t)(rr.url) : await (0, kr.w)(rr.url)
          }(dr, rr)),
          Rr = new mW(or, mr, dr, function(rr, Wr) {
            let {
              rootUrl: or,
              name: mr
            } = rr;
            return !or.startsWith("file:") && mr ? or : `${or}${Wr()}/`
          }(dr, xr));
        return await Vr(Rr), Wr.importedMeshesFiles && (Wr.loadingPluginName = "qJ", Zr && Wr.importedMeshesFiles.push(dr.url)), Rr
      } finally {
        Wr.removePendingData(Rr)
      }
    }
    var VW = or(42779),
      ZW = or(42683),
      dW = or(43039);

    function RW(rr) {
      if (null === rr || void 0 === rr || !rr.min || !rr.max) return null;
      const [Wr, or, mr] = rr.min, [xr, Vr, Zr] = rr.max, {
        BoundingInfo: dr,
        uC: Rr
      } = (0, VW.d)();
      return new dr(new Rr(Wr, or, mr), new Rr(xr, Vr, Zr))
    }

    function gW(rr) {
      (0, ZW.g)(rr) || (rr.geometry && rr.geometry.useBoundingInfoFromGeometry ? rr._updateBoundingInfo() : rr.refreshBoundingInfo(!0, !0))
    }
    class XW {
      constructor(rr, Wr) {
        this.xx = rr, this.decode = Wr, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(rr) {
        let Wr = this.viewData.get(rr.index);
        return Wr || (Wr = this.bufferData.then((() => rr.bytes)), this.viewData.set(rr.index, Wr)), Wr
      }
      viewBuffer(rr) {
        let Wr = this.viewBuffers.get(rr.index);
        return Wr || (Wr = this.viewBytes(rr).then((rr => new((0, VW.d)().zn)(this.xx.pD(), rr, !1))), this.viewBuffers.set(rr.index, Wr)), Wr
      }
      vertexBuffer(rr, Wr) {
        const {
          kind: or,
          data: mr
        } = Wr, xr = `${rr.index}:${or}`;
        let Vr = this.vertexBuffers.get(xr);
        if (!Vr) {
          const Zr = rr.bufferView;
          Vr = Zr ? this.viewBuffer(Zr).then((rr => this.layoutVertexBuffer(rr, Wr))) : Promise.resolve(mr).then((rr => new((0, VW.d)().VertexBuffer)(this.xx.pD(), rr, or, !1))), this.vertexBuffers.set(xr, Vr)
        }
        return Vr
      }
      layoutVertexBuffer(rr, Wr) {
        let {
          kind: or,
          offset: mr,
          stride: xr,
          components: Vr,
          glType: Zr,
          isNormalized: dr
        } = Wr;
        const Rr = this.xx.pD();
        return new((0, VW.d)().VertexBuffer)(Rr, rr, or, !1, void 0, xr, void 0, mr, Vr, Zr, dr, !0, void 0, !0)
      }
      load(rr, Wr, or) {
        const mr = (0, ZW.g)(or),
          xr = rr => {
            mr || (or._delayInfo = or._delayInfo || [], -1 === or._delayInfo.indexOf(rr) && or._delayInfo.push(rr))
          },
          Vr = Wr.draco;
        if (Vr) {
          for (const rr in Vr.attributeIds) xr(rr);
          let Zr = this.dracoGeometry.get(Vr.bufferView.index);
          return Zr || (Zr = this.viewBytes(Vr.bufferView).then((async () => {
            let xr;
            try {
              xr = await Gr(Wr, this.decode)
            } catch (Rr) {
              throw new kr.l(`${rr}: ${Rr instanceof Error?Rr.message:String(Rr)}`)
            }
            const Vr = qr(Wr, xr);
            if (mr) return Vr;
            const Zr = RW(Wr.position),
              dr = new((0, VW.d)().MirroredGeometry)(or.name, this.xx);
            Zr && (dr._boundingInfo = Zr, dr.useBoundingInfoFromGeometry = !0), Vr.indexData && dr.setIndices(Vr.indexData);
            for (const rr of Vr.vertexAttributes) dr.setVerticesBuffer(this.layoutVertexBuffer(rr.data, rr), Vr.vertexCount);
            return dr.link(Vr), dr
          })), this.dracoGeometry.set(Vr.bufferView.index, Zr)), Zr
        }
        const Zr = [],
          dr = Mr(Wr);
        if (mr) return or.isUnIndexed = !dr.indexData, or.hasVertexAlpha = (0, dW.f)(Wr), Promise.resolve(dr);
        const Rr = new((0, VW.d)().MirroredGeometry)(or.name, this.xx),
          {
            indexData: gr
          } = dr;
        gr ? Zr.push(this.viewBytes(Wr.indices.bufferView).then((() => {
          Rr.setIndices(gr)
        }))) : or.isUnIndexed = !0;
        for (const [Xr, {
            kind: nr,
            accessor: Sr
          }] of Wr.attributes.entries()) xr(nr), Zr.push(this.vertexBuffer(Sr, dr.vertexAttributes[Xr]).then((rr => {
          if ("position" === rr.getKind()) {
            const rr = RW(Sr);
            rr && (Rr._boundingInfo = rr, Rr.useBoundingInfoFromGeometry = !0)
          }
          Rr.setVerticesBuffer(rr, dr.vertexCount)
        })));
        return (0, dW.f)(Wr) && (or.hasVertexAlpha = !0), Promise.all(Zr).then((() => (Rr.link(dr), Rr)))
      }
    }
    var nW, SW = or(42625),
      EW = or(41790),
      BW = or(42953),
      NW = or(42545),
      UW = or(42603),
      zW = or(3030),
      DW = or(42585);

    function pW(rr, Wr) {
      rr.metadata = rr.metadata || {};
      const or = rr._internalMetadata = rr._internalMetadata || {},
        mr = or.qJ = or.qJ || {};
      (mr.pointers = mr.pointers || []).push(Wr)
    }

    function KW(rr, Wr) {
      if (Wr && Object.keys(Wr).length > 0) {
        const or = rr.metadata = rr.metadata || {};
        (or.qJ = or.qJ || {}).extras = Wr
      }
    }

    function LW(rr, Wr) {
      Wr.position = rr.translation ? EW.l.FromArray(rr.translation) : EW.l.Zero(), Wr.rotationQuaternion = rr.rotation ? EW.f.FromArray(rr.rotation) : EW.f.Identity(), Wr.un = rr.scale ? EW.l.FromArray(rr.scale) : EW.l.One()
    }
    class lW {
      constructor(rr, Wr) {
        if (this.xx = rr, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Wr) {
          const Wr = rr.pD(),
            or = rr.k_.add((() => {
              this.dispose()
            })),
            mr = Wr.xmr.add((() => {
              for (const rr of [...this.geometries, ...this.meshes, ...this.textures]) rr._rebuild()
            }));
          this.release = () => {
            rr.k_.remove(or), Wr.xmr.remove(mr)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const rr of this.meshes) this.xx.Rmr(rr);
          for (const rr of this.materials) this.xx.addMaterial(rr);
          for (const rr of this.geometries) this.xx.addGeometry(rr);
          for (const rr of this.transformNodes) this.xx.addTransformNode(rr);
          for (const rr of this.textures) this.xx.addTexture(rr)
        }
      }
      dispose() {
        var rr;
        for (const Wr of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const rr of Wr.slice()) rr.dispose();
          Wr.length = 0
        }
        null === (rr = this.release) || void 0 === rr || rr.call(this), this.release = null
      }
    }
    class QW {
      constructor(rr, Wr, or, mr, xr, Vr, Zr) {
        this.asset = rr, this.xx = Wr, this.tree = or, this.geometryData = xr, this.materials = Vr, this.lite = Zr, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = mr ? or : null
      }
      create(rr) {
        if (this.lite) return rr();
        const Wr = this.xx;
        Wr._blockEntityCollection = !!this.container;
        try {
          const Wr = rr();
          return this.container && (Wr._parentContainer = this.container), Wr
        } finally {
          Wr._blockEntityCollection = !1
        }
      }
      node(rr, Wr) {
        return this.create((() => this.lite ? Wr ? (0, BW.b)(this.lite, rr) : (0, BW.h)(this.lite, rr) : Wr ? new((0, VW.d)().Mesh)(rr, this.xx) : new((0, VW.d)().TransformNode)(rr, this.xx)))
      }
      async load() {
        var rr;
        this.asset.model.json.nodes && this.createRoot();
        const Wr = this.lite ? null : this.xx,
          or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.blockMaterialDirtyMechanism) && void 0 !== rr && rr;
        let mr;
        Wr && (Wr.blockMaterialDirtyMechanism = !0);
        try {
          mr = this.loadScene()
        } finally {
          null === Wr || void 0 === Wr || Wr._forceBlockMaterialDirtyMechanism(or)
        }
        await mr;
        const {
          root: xr,
          tree: Vr
        } = this;
        xr && (xr.YF(!0), Vr.meshes.push(xr), Vr.rootNodes.push(xr));
        for (const dr of this.asset.model.nodes) {
          const rr = this.nodeObjects.get(dr.index);
          rr && ["TransformNode", "LiteNode"].includes(rr.getClassName()) && Vr.transformNodes.push(rr);
          for (const Wr of null !== (Zr = this.nodePrimitives.get(dr.index)) && void 0 !== Zr ? Zr : []) {
            var Zr;
            Vr.meshes.push(Wr);
            const rr = Wr.geometry;
            rr && !Vr.geometries.includes(rr) && Vr.geometries.push(rr)
          }
        }
      }
      createRoot() {
        const rr = this.node("__root__", !0);
        this.root = rr, rr.YF(!1), this.xx.useRightHandedSystem || LW(Yr, rr)
      }
      loadScene() {
        const rr = [];
        for (const Wr of this.asset.model.rootNodes) rr.push(this.loadNode(this.asset.model.nodes[Wr], (rr => {
          rr.parent = this.root
        })));
        return rr.push(Promise.resolve()), Promise.all(rr).then((() => {}))
      }
      loadNode(rr, Wr) {
        const or = `/nodes/${rr.index}`,
          mr = [],
          xr = xr => {
            if (pW(xr, or), LW(rr, xr), rr.hasCamera && !this.xx.useRightHandedSystem) {
              const {
                un: rr
              } = xr;
              rr.set(-1, rr.y, rr.z)
            }
            for (const Wr of rr.children) mr.push(this.loadNode(this.asset.model.nodes[Wr], (rr => {
              rr.parent = xr
            })));
            (or => {
              KW(or, rr.extras), Wr(or)
            })(xr)
          };
        if (null === rr.mesh) {
          const Wr = this.node(Tr(rr), !1);
          this.nodeObjects.set(rr.index, Wr), xr(Wr)
        } else {
          const Wr = this.asset.model.meshes[rr.mesh];
          mr.push(this.loadMesh(`/meshes/${Wr.index}`, rr, Wr, xr))
        }
        return Promise.all(mr).then((() => {
          for (const or of null !== (Wr = this.nodePrimitives.get(rr.index)) && void 0 !== Wr ? Wr : []) {
            var Wr;
            gW(or)
          }
          return this.nodeObjects.get(rr.index)
        }))
      }
      loadMesh(rr, Wr, or, mr) {
        const xr = [],
          Vr = Tr(Wr);
        if (1 === or.primitives.length) {
          const mr = or.primitives[0];
          xr.push(this.loadPrimitive(`${rr}/primitives/${mr.index}`, Vr, mr, (rr => {
            this.nodeObjects.set(Wr.index, rr), this.nodePrimitives.set(Wr.index, [rr])
          })))
        } else {
          const mr = this.node(Vr, !1);
          this.nodeObjects.set(Wr.index, mr);
          const Zr = [];
          this.nodePrimitives.set(Wr.index, Zr);
          for (const Wr of or.primitives) xr.push(this.loadPrimitive(`${rr}/primitives/${Wr.index}`, `${Vr}_primitive${Wr.index}`, Wr, (rr => {
            rr.parent = mr, Zr.push(rr)
          })))
        }
        const Zr = this.nodeObjects.get(Wr.index);
        return mr(Zr), Promise.all(xr).then((() => Zr))
      }
      loadPrimitive(rr, Wr, or, mr) {
        const xr = [],
          Vr = this.node(Wr, !0);
        if (Vr.sideOrientation = this.xx.useRightHandedSystem ? NW.b.CounterClockWiseSideOrientation : NW.b.ClockWiseSideOrientation, xr.push(this.geometryData.load(rr, or, Vr).then((rr => {
            if ((0, ZW.g)(Vr)) {
              var Wr, or;
              const mr = rr;
              Vr.replaceModel(mr, Int32Array.of(0, null !== (Wr = null === (or = mr.indexData) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : mr.vertexCount, 0, mr.vertexCount))
            } else this.create((() => (rr.applyToMesh(Vr), rr)))
          }))), this.materials) {
          const rr = 0 === or.mode ? NW.b.PointListDrawMode : NW.b.TriangleFillMode,
            Wr = null === or.material ? null : this.asset.model.materials[or.material];
          xr.push(this.loadMaterial(Wr, rr, (rr => {
            Vr.material = rr
          })))
        }
        return pW(Vr, rr), mr(Vr), Promise.all(xr).then((() => Vr))
      }
      loadMaterial(rr, Wr, or) {
        var mr;
        const xr = `${null!==(mr=null===rr||void 0===rr?void 0:rr.index)&&void 0!==mr?mr:"default"}:${Wr}`;
        let Vr = this.materialData.get(xr);
        return Vr || (Vr = this.createMaterial(rr, Wr), this.materialData.set(xr, Vr)), or(Vr.material), Vr.promise
      }
      createMaterial(rr, Wr) {
        const or = rr ? rr.name || `material${rr.index}` : "__GLTFLoader._default",
          {
            style: mr,
            unlit: xr
          } = this.materials;
        let Vr;
        const Zr = this.create((() => {
          const Zr = (0, DW.e)({
            name: or,
            xx: this.xx,
            sets: {
              ...(0, dW.d)(this.asset, rr, mr, xr),
              fillMode: Wr
            },
            unrendered: !0
          });
          return Vr = Zr.model, Zr.mirror
        }));
        let dr = Promise.resolve();
        if (rr) {
          const Wr = `/materials/${rr.index}`,
            mr = Vr.diffuseTexture;
          if (mr && !mr.mirror) dr = new Promise((rr => setTimeout(rr)));
          else if (mr) {
            const xr = mr.mirror;
            xr._parentContainer = this.container, xr.name = `${or} (Base Color)`, pW(xr, `${Wr}${rr.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(xr), dr = (0, UW.n)(mr)
          }
          KW(Zr, rr.extras), pW(Zr, Wr)
        }
        return this.tree.materials.push(Zr), {
          material: Zr,
          promise: dr
        }
      }
    }

    function FW() {
      SW.e.dracoDecodes = lr.decodes, SW.e.dracoWorkersStarted = lr.workersStarted, SW.e.dracoMostWorkers = lr.mostWorkers
    }
    async function aW(rr, Wr, or, xr, Vr) {
      try {
        return await async function(rr, Wr, or, xr, Vr, Zr) {
          var dr;
          let Rr;
          const gr = null === (dr = (0, zW.f)()) || void 0 === dr ? void 0 : dr.Yn,
            Xr = null !== gr && void 0 !== gr && gr.WG && Wr === gr.U_() ? gr : null,
            nr = Vr && !Xr;
          return await xW(rr, Wr, or, xr, mr.b, (rr => (Rr = new lW(Wr, nr), new QW(rr, Wr, Rr, nr, new XW(Wr, xr), Zr, Xr).load())), !Vr), Rr
        }(rr, Wr, or, fr, xr, Vr)
      } finally {
        FW()
      }
    }
    async function CW(rr, Wr, or, xr) {
      try {
        return await xW(rr, Wr, or, fr, mr.b, (rr => xr(rr, new XW(Wr, fr))))
      } finally {
        FW()
      }
    }
    nW = dr, zr || (zr = {
      scriptUrl: new URL(nW.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(nW.wasmBinaryUrl, location.href).href
    })
  },
  39525: rr => {
    rr.exports = function(rr, Wr, or, mr) {
      var xr = self || window;
      try {
        try {
          var Vr;
          try {
            Vr = new xr.Blob([rr])
          } catch (gr) {
            (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
          }
          var Zr = xr.URL || xr.webkitURL,
            dr = Zr.createObjectURL(Vr),
            Rr = new xr[Wr](dr, or);
          return Zr.revokeObjectURL(dr), Rr
        } catch (gr) {
          return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
        }
      } catch (gr) {
        if (!mr) throw Error("Inline worker is not supported");
        return new xr[Wr](mr, or)
      }
    }
  },
  63781: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  63774: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);