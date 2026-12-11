export const id = 277;
export const ids = [277];
export const modules = {
  64029: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      loadGlbAsset: () => QE,
      loadGlbTree: () => bE
    });
    var Kx = Hx(41574),
      rx = Hx(799),
      vx = Hx(1407);

    function Bx(xx) {
      return (0, rx.isThroughDiscordProxy)() ? `https://${vx.b.discordDomain}/${xx.href}` : xx.href
    }
    const ox = {
      scriptUrl: Bx(new Hx.U(Hx(64033))),
      wasmBinaryUrl: Bx(new Hx.U(Hx(64040)))
    };
    var fx = Hx(3148),
      cx = Hx(39733),
      Tx = Hx.n(cx);

    function px() {
      return Tx()('(()=>{class xx extends Error{}function Ex(Ex,Hx){const Kx=Ex._malloc(Hx);if(0===Kx)throw new xx(`Draco: the decoder\'s heap refused ${Hx} bytes`);return Kx}function Hx(Hx,Kx,rx,vx){let Bx=null,ox=null,fx=null;try{Bx=new Hx.Decoder,ox=new Hx.DecoderBuffer,ox.Init(Kx,Kx.byteLength);let cx=0;const Tx=Bx.GetEncodedGeometryType(ox);if(Tx===Hx.TRIANGULAR_MESH){const Ex=new Hx.Mesh;fx=Ex;const Kx=Bx.DecodeBufferToMesh(ox,Ex);if(!Kx.ok()||0===Ex.ptr)throw new xx(Kx.error_msg());cx=3*Ex.num_faces()}else{if(Tx!==Hx.POINT_CLOUD)throw new xx(`Draco: Cannot decode invalid geometry type ${Tx}`);{const Ex=new Hx.PointCloud;fx=Ex;const Kx=Bx.DecodeBufferToPointCloud(ox,Ex);if(!Kx.ok()||!Ex.ptr)throw new xx(Kx.error_msg())}}const px=fx.num_points();if(px!==vx.vertices||cx!==vx.indices)throw new xx(`Draco: decoded ${px} vertices and ${cx} indices, the accessors declare ${vx.vertices} and ${vx.indices}`);const hx=function(xx){return{[xx.DT_FLOAT32]:Float32Array,[xx.DT_INT8]:Int8Array,[xx.DT_INT16]:Int16Array,[xx.DT_INT32]:Int32Array,[xx.DT_UINT8]:Uint8Array,[xx.DT_UINT16]:Uint16Array,[xx.DT_UINT32]:Uint32Array}}(Hx),Px=[];for(const Ex of Object.keys(rx)){const Hx=rx[Ex],Kx=vx.components[Ex],ox=Bx.GetAttributeByUniqueId(fx,Hx);if(!ox||0===ox.ptr)throw new xx(`Draco: no attribute with id ${Hx} (${Ex})`);const cx=ox.data_type();if(!hx[cx])throw new xx(`Draco: Cannot decode invalid data type ${cx}`);if(ox.num_components()!==Kx)throw new xx(`Draco: ${Ex} decodes to ${ox.num_components()} components, its accessor declares ${Kx}`);Px.push([Ex,ox,hx[cx]])}let Zx=null;if(Tx===Hx.TRIANGULAR_MESH){const xx=4*cx,Kx=Ex(Hx,xx);try{Bx.GetTrianglesUInt32Array(fx,xx,Kx),Zx=new Uint32Array(cx),Zx.set(new Uint32Array(Hx.HEAPF32.buffer,Kx,cx))}finally{Hx._free(Kx)}}const jx=[];for(const[xx,Kx,rx]of Px){const vx=Kx.num_components(),ox=px*vx,cx=ox*rx.BYTES_PER_ELEMENT,Tx=Ex(Hx,cx);try{Bx.GetAttributeDataArrayForAllPoints(fx,Kx,Kx.data_type(),cx,Tx),jx.push({kind:xx,data:new rx(Hx.HEAPF32.buffer,Tx,ox).slice(),size:vx,byteOffset:Kx.byte_offset(),byteStride:Kx.byte_stride(),normalized:Kx.normalized()})}finally{Hx._free(Tx)}}return{indices:Zx,attributes:jx,totalVertices:px}}finally{fx&&Hx.destroy(fx),ox&&Hx.destroy(ox),Bx&&Hx.destroy(Bx)}}const Kx=self;let rx=null;self.onmessage=xx=>{let{data:Ex}=xx;if("init"===Ex.id){try{importScripts(Ex.url),rx=DracoDecoderModule({wasmBinary:Ex.wasmBinary}),Kx.postMessage({id:"initDone"})}catch(cx){Kx.postMessage({id:"initError",message:cx instanceof Error?cx.message:String(cx)})}return}const{seq:vx,data:Bx,attributeIds:ox,expected:fx}=Ex;rx?rx.then((xx=>{try{const Ex=Hx(xx,Bx,ox,fx),rx=Ex.attributes.map((xx=>xx.data.buffer));Ex.indices&&rx.push(Ex.indices.buffer),Kx.postMessage({id:"decoded",seq:vx,...Ex},rx)}catch(cx){Kx.postMessage({id:"decodeError",seq:vx,message:cx instanceof Error?cx.message:String(cx)})}}),(xx=>{Kx.postMessage({id:"decodeError",seq:vx,message:xx instanceof Error?xx.message:String(xx)})})):Kx.postMessage({id:"decodeError",seq:vx,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Hx.p + "dracoDecode.worker.344b5d5a.worker.js")
    }
    var hx = Hx(113),
      Px = Hx(6315),
      Zx = Hx(971);
    const jx = 2;
    const Yx = 1e3;
    let Sx = null,
      dx = null;
    const Gx = [],
      ux = [];
    let ax = 0;
    const Rx = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let tx = null;

    function Ax() {
      if (!Sx) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: xx,
        wasmBinaryUrl: Ex
      } = Sx;
      return dx ??= (0, fx.F)(Ex), dx.catch((() => {
        dx = null
      })), Rx.workersStarted++, Promise.all([dx, (0, Zx.k)()]).then((Ex => {
        let [Hx] = Ex;
        return new Promise(((Ex, Kx) => {
          const rx = new px;
          rx.onerror = xx => {
            rx.onmessage = null, rx.onerror = null, rx.terminate(), Kx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
          }, rx.onmessage = xx => {
            let {
              data: Hx
            } = xx;
            rx.onmessage = null, rx.onerror = null, "initDone" === Hx.id ? Ex(rx) : (rx.terminate(), Kx(new Error(`Draco: ${"initError"===Hx.id?Hx.message:"the worker did not start"}`)))
          };
          const vx = Hx.slice().buffer,
            Bx = {
              id: "init",
              url: xx,
              wasmBinary: vx
            };
          rx.postMessage(Bx, [vx])
        }))
      }))
    }

    function bx(xx) {
      const Ex = Gx.indexOf(xx); - 1 !== Ex && Gx.splice(Ex, 1);
      const Hx = ux.shift();
      Hx && nx(Hx)
    }

    function Qx(xx, Ex) {
      xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
      xx.worker.then((Hx => {
        const Kx = ax++;
        Hx.onmessage = rx => {
          let {
            data: vx
          } = rx;
          if (("decoded" === vx.id || "decodeError" === vx.id) && vx.seq === Kx) {
            if (Hx.onmessage = null, Hx.onerror = null, "decoded" === vx.id) return Rx.decodes++, Ex.resolve({
              indices: vx.indices,
              attributes: vx.attributes,
              totalVertices: vx.totalVertices
            }), void(() => {
              const Ex = ux.shift();
              Ex ? Qx(xx, Ex) : (xx.busy = !1, xx.releaseTimer = setTimeout((() => {
                const Ex = Gx.indexOf(xx); - 1 !== Ex && Gx.splice(Ex, 1), xx.worker.then((xx => {
                  xx.terminate()
                }))
              }), Yx))
            })();
            Hx.terminate(), Ex.reject(new Error(vx.message)), bx(xx)
          }
        }, Hx.onerror = Kx => {
          Hx.onmessage = null, Hx.onerror = null, Hx.terminate(), Ex.reject(new Error(`Draco: the decode worker failed: ${Kx.message}`)), bx(xx)
        };
        const rx = {
          id: "decode",
          seq: Kx,
          data: Ex.data,
          attributeIds: Ex.attributeIds,
          expected: Ex.expected
        };
        Hx.postMessage(rx, [Ex.data.buffer])
      }), (Hx => {
        Ex.reject(Hx instanceof Error ? Hx : new Error(String(Hx))), bx(xx)
      }))
    }

    function nx(xx) {
      const Ex = Gx.find((xx => !xx.busy));
      if (Ex) Qx(Ex, xx);
      else {
        if (tx ??= (0, Px.f)() ? 1 : function(xx, Ex) {
            const Hx = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
            return Ex ? Math.min(Hx, jx) : Hx
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hx.isMobile)()), Gx.length < tx) {
          const Ex = {
            worker: Ax(),
            busy: !0,
            releaseTimer: null
          };
          return Gx.push(Ex), Rx.mostWorkers = Math.max(Rx.mostWorkers, Gx.length), void Qx(Ex, xx)
        }
        ux.push(xx)
      }
    }

    function wx(xx, Ex, Hx) {
      return new Promise(((Kx, rx) => {
        nx({
          data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
          attributeIds: Ex,
          expected: Hx,
          resolve: Kx,
          reject: rx
        })
      }))
    }
    var Dx = Hx(42898),
      Fx = Hx(42915),
      Xx = Hx(37712),
      qx = Hx(37709);
    const gx = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Vx(xx) {
      const Ex = (0, qx.h)(xx.byteLength);
      if (Ex) throw new Xx.m(Ex);
      const {
        json: Hx,
        bin: Kx
      } = (0, Xx.v)(xx), rx = (0, qx.g)(Hx, Kx);
      if (rx) throw new Xx.m(rx);
      try {
        return function(xx, Ex) {
          var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx;
          const Sx = new Map,
            dx = Hx => {
              let Kx = Sx.get(Hx);
              if (!Kx) {
                var rx;
                const vx = xx.bufferViews[Hx],
                  Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
                Kx = {
                  index: Hx,
                  bytes: Ex.subarray(Bx, Bx + vx.byteLength),
                  byteStride: vx.byteStride
                }, Sx.set(Hx, Kx)
              }
              return Kx
            },
            Gx = new Map,
            ux = Ex => {
              let Hx = Gx.get(Ex);
              if (!Hx) {
                var Kx;
                const rx = xx.accessors[Ex];
                Hx = {
                  index: Ex,
                  count: rx.count,
                  type: rx.type,
                  numComponents: Xx.o[rx.type],
                  componentType: rx.componentType,
                  normalized: null !== (Kx = rx.normalized) && void 0 !== Kx && Kx,
                  byteOffset: rx.byteOffset,
                  bufferView: void 0 === rx.bufferView ? null : dx(rx.bufferView),
                  min: rx.min,
                  max: rx.max
                }, Gx.set(Ex, Hx)
              }
              return Hx
            },
            ax = null !== (Hx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) && void 0 !== Hx && Hx,
            Rx = (null !== (rx = xx.meshes) && void 0 !== rx ? rx : []).map(((Ex, Hx) => {
              const Kx = Ex.primitives.map(((Ex, Hx) => {
                var Kx, rx, vx;
                const Bx = ax ? null === (Kx = Ex.extensions) || void 0 === Kx ? void 0 : Kx.KHR_draco_mesh_compression : void 0;
                let ox = null;
                const fx = [];
                if (Bx) {
                  const Hx = {
                    vertices: xx.accessors[Ex.attributes.POSITION].count,
                    indices: void 0 === Ex.indices ? 0 : xx.accessors[Ex.indices].count,
                    components: {}
                  };
                  ox = {
                    bufferView: dx(Bx.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Hx
                  };
                  for (const [Kx, rx] of Xx.g) {
                    const vx = Bx.attributes[Kx];
                    if (void 0 === vx) continue;
                    ox.attributeIds[rx] = vx;
                    const fx = Ex.attributes[Kx];
                    var cx;
                    if (void 0 !== fx) ox.normalized[rx] = null !== (cx = xx.accessors[fx].normalized) && void 0 !== cx && cx, Hx.components[rx] = Xx.o[xx.accessors[fx].type]
                  }
                } else
                  for (const [xx, Tx] of Xx.g) {
                    const Hx = Ex.attributes[xx];
                    void 0 !== Hx && fx.push({
                      semantic: xx,
                      kind: Tx,
                      accessor: ux(Hx)
                    })
                  }
                return {
                  index: Hx,
                  mode: null !== (rx = Ex.mode) && void 0 !== rx ? rx : 4,
                  attributes: fx,
                  indices: Bx || void 0 === Ex.indices ? null : ux(Ex.indices),
                  position: void 0 === Ex.attributes.POSITION ? null : ux(Ex.attributes.POSITION),
                  material: null !== (vx = Ex.material) && void 0 !== vx ? vx : null,
                  draco: ox
                }
              }));
              return {
                index: Hx,
                name: Ex.name,
                primitives: Kx,
                extras: Ex.extras
              }
            })),
            tx = (null !== (vx = xx.nodes) && void 0 !== vx ? vx : []).map(((xx, Ex) => {
              var Hx, Kx;
              return {
                index: Ex,
                name: xx.name,
                children: null !== (Hx = xx.children) && void 0 !== Hx ? Hx : [],
                mesh: null !== (Kx = xx.mesh) && void 0 !== Kx ? Kx : null,
                translation: xx.translation,
                rotation: xx.rotation,
                scale: xx.scale,
                hasCamera: void 0 !== xx.camera,
                extras: xx.extras
              }
            })),
            Ax = null !== (Bx = null === (ox = xx.extensionsUsed) || void 0 === ox ? void 0 : ox.includes("KHR_materials_unlit")) && void 0 !== Bx && Bx,
            bx = null !== (fx = null === (cx = xx.extensionsUsed) || void 0 === cx ? void 0 : cx.includes("KHR_texture_transform")) && void 0 !== fx && fx,
            Qx = (null !== (Tx = xx.materials) && void 0 !== Tx ? Tx : []).map(((xx, Ex) => {
              var Hx, Kx, rx, vx;
              const Bx = xx.pbrMetallicRoughness,
                ox = null === Bx || void 0 === Bx ? void 0 : Bx.baseColorTexture;
              return {
                index: Ex,
                name: xx.name,
                extras: xx.extras,
                unlit: Ax && void 0 !== (null === (Hx = xx.extensions) || void 0 === Hx ? void 0 : Hx.KHR_materials_unlit),
                pbr: Bx ? {
                  baseColorFactor: Bx.baseColorFactor,
                  metallicFactor: Bx.metallicFactor,
                  roughnessFactor: Bx.roughnessFactor
                } : null,
                baseColorTexture: ox ? {
                  texture: ox.index,
                  transform: bx && (null === (Kx = ox.extensions) || void 0 === Kx ? void 0 : Kx.KHR_texture_transform) || null
                } : null,
                emissiveFactor: xx.emissiveFactor,
                alphaMode: null !== (rx = xx.alphaMode) && void 0 !== rx ? rx : "OPAQUE",
                alphaCutoff: xx.alphaCutoff,
                doubleSided: null !== (vx = xx.doubleSided) && void 0 !== vx && vx
              }
            })),
            nx = (null !== (px = xx.textures) && void 0 !== px ? px : []).map(((Ex, Hx) => {
              var Kx, rx;
              const vx = void 0 === Ex.sampler ? gx : {
                index: Ex.sampler,
                ...null === (Kx = xx.samplers) || void 0 === Kx ? void 0 : Kx[Ex.sampler]
              };
              return {
                index: Hx,
                sampler: {
                  index: vx.index,
                  magFilter: vx.magFilter,
                  minFilter: vx.minFilter,
                  wrapS: vx.wrapS,
                  wrapT: vx.wrapT
                },
                image: null !== (rx = Ex.source) && void 0 !== rx ? rx : -1
              }
            })),
            wx = (null !== (hx = xx.images) && void 0 !== hx ? hx : []).map(((xx, Ex) => ({
              index: Ex,
              name: xx.name,
              mimeType: xx.mimeType,
              bufferView: dx(xx.bufferView)
            }))),
            Dx = null !== (Px = (0, Xx.u)(xx)) && void 0 !== Px ? Px : 0;
          return {
            json: xx,
            rootNodes: null !== (Zx = null === (jx = xx.scenes) || void 0 === jx || null === (Yx = jx[Dx]) || void 0 === Yx ? void 0 : Yx.nodes) && void 0 !== Zx ? Zx : [],
            nodes: tx,
            meshes: Rx,
            materials: Qx,
            textures: nx,
            images: wx
          }
        }(Hx, Kx)
      } catch (vx) {
        throw vx instanceof Xx.j ? vx : new Xx.j(`reading the GLB failed: ${vx instanceof Error?vx.message:String(vx)}`)
      }
    }
    async function Ix(xx, Ex) {
      var Hx, Kx;
      const rx = xx.draco;
      if (!rx) throw new Xx.j("not a Draco primitive");
      let vx;
      try {
        vx = await Ex(rx.bufferView.bytes, rx.attributeIds, rx.expected)
      } catch (cx) {
        throw new Xx.j(`Draco decoding failed: ${cx instanceof Error?cx.message:String(cx)}`)
      }
      const {
        vertices: Bx,
        indices: ox,
        components: fx
      } = rx.expected;
      if (vx.totalVertices !== Bx || (null !== (Hx = null === (Kx = vx.indices) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) !== ox || vx.attributes.some((xx => xx.size !== fx[xx.kind] || xx.data.length !== Bx * xx.size))) throw new Xx.j("Draco decoding gave other counts than the accessors declare");
      for (const Tx of vx.attributes) {
        const xx = rx.normalized[Tx.kind];
        void 0 !== xx && (Tx.normalized = xx)
      }
      return vx
    }
    const lx = new WeakMap;

    function yx(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = lx.get(xx)) && void 0 !== Hx ? Hx : Ex(xx);
      return lx.set(xx, Kx), Kx
    }

    function Ux(xx) {
      const Ex = xx.bufferView,
        Hx = 5125 === xx.componentType ? Uint32Array : Uint16Array,
        Kx = Ex.bytes.buffer,
        rx = Ex.bytes.byteOffset + (xx.byteOffset || 0);
      return rx % Hx.BYTES_PER_ELEMENT !== 0 ? new Hx(Kx.slice(rx, rx + xx.count * Hx.BYTES_PER_ELEMENT), 0) : new Hx(Kx, rx, xx.count)
    }

    function kx(xx, Ex) {
      if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
      const Hx = Ex.find((xx => {
          let {
            kind: Ex
          } = xx;
          return "position" === Ex
        })),
        Kx = Hx ? (0, Fx.g)(Hx, xx.count) : new Float32Array(0);
      return (0, Fx.n)(Kx.length / 3, ((xx, Ex) => Kx[3 * xx + Ex]))
    }

    function Mx(xx) {
      const Ex = xx.attributes.map((xx => {
          var Ex, Hx;
          let {
            kind: Kx,
            accessor: rx
          } = xx;
          const {
            bufferView: vx,
            numComponents: Bx
          } = rx;
          if (!vx) {
            return {
              kind: Kx,
              data: yx(rx, (() => new Float32Array(Bx * rx.count))),
              offset: 0,
              stride: 4 * Bx,
              components: Bx,
              glType: 5126,
              isNormalized: !1
            }
          }
          const ox = null !== (Ex = vx.byteStride) && void 0 !== Ex ? Ex : Bx * Xx.b[rx.componentType];
          return {
            kind: Kx,
            data: vx.bytes,
            offset: null !== (Hx = rx.byteOffset) && void 0 !== Hx ? Hx : 0,
            stride: ox,
            components: Bx,
            glType: rx.componentType,
            isNormalized: rx.normalized
          }
        })),
        Hx = xx.indices,
        Kx = Hx && yx(Hx, Ux),
        rx = xx.position;
      return new Fx.e(Ex, Kx, rx.count, ...kx(rx, Ex))
    }
    const Jx = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function ex(xx, Ex) {
      const Hx = Ex.attributes.map((xx => {
        let {
          kind: Ex,
          data: Hx,
          size: Kx,
          byteOffset: rx,
          byteStride: vx,
          normalized: Bx
        } = xx;
        return {
          kind: Ex,
          data: Hx,
          offset: rx,
          stride: vx,
          components: Kx,
          glType: 5120 + Jx.indexOf(Hx.constructor),
          isNormalized: Bx
        }
      }));
      return new Fx.e(Hx, Ex.indices, Ex.totalVertices, ...kx(xx.position, Hx))
    }

    function mx(xx) {
      const Ex = xx.lastIndexOf("/");
      return Ex < 0 ? xx : xx.substring(Ex + 1)
    }

    function Lx(xx) {
      const Ex = xx.lastIndexOf("/");
      return Ex < 0 ? "" : xx.substring(0, Ex + 1)
    }

    function Ox(xx) {
      return xx.name || `node${xx.index}`
    }
    const Wx = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ix = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      zx = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Nx(xx) {
      var Ex, Hx, Kx, rx;
      const vx = null !== (Ex = xx.minFilter) && void 0 !== Ex ? Ex : 9987;
      return 9729 === (null !== (Hx = xx.magFilter) && void 0 !== Hx ? Hx : 9729) ? null !== (Kx = ix[vx]) && void 0 !== Kx ? Kx : 3 : null !== (rx = zx[vx]) && void 0 !== rx ? rx : 4
    }
    const Cx = {
      33071: 0,
      33648: 2
    };

    function sx(xx) {
      var Ex;
      return null !== (Ex = Cx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== Ex ? Ex : 1
    }

    function xE(xx) {
      return 9728 === xx.minFilter || 9729 === xx.minFilter
    }

    function EE(xx) {
      var Ex, Hx, Kx;
      const rx = Float64Array.from(null !== (Ex = xx.scale) && void 0 !== Ex ? Ex : [1, 1, 1]);
      return xx.hasCamera && (rx[0] = -1), {
        translation: Float64Array.from(null !== (Hx = xx.translation) && void 0 !== Hx ? Hx : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Kx = xx.rotation) && void 0 !== Kx ? Kx : [0, 0, 0, 1]),
        scale: rx
      }
    }

    function HE(xx, Ex) {
      let {
        translation: Hx,
        rotation: Kx,
        scale: rx
      } = xx;
      const vx = new Float32Array(16);
      return (0, Dx.d)(rx, 0, Kx, 0, Hx, 0, vx), Ex && (0, Dx.j)(vx, Ex, 0, vx), vx
    }
    class KE {
      constructor(xx, Ex, Hx, Kx) {
        this.model = xx, this.decode = Ex, this.fileInfo = Hx, this.uniqueRootUrl = Kx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const rx = new Set,
          vx = (Ex, Hx) => {
            const Kx = xx.nodes[Ex];
            if (this.parents.has(Kx)) throw new Xx.j(`/nodes/${Ex}: Invalid recursive node hierarchy`);
            this.parents.set(Kx, Hx);
            const Bx = null === Kx.mesh ? [] : xx.meshes[Kx.mesh].primitives,
              ox = Bx.map((xx => {
                const Ex = Bx.length > 1;
                return {
                  name: Ex ? `${Ox(Kx)}_primitive${xx.index}` : Ox(Kx),
                  node: Kx,
                  primitive: xx,
                  part: Ex,
                  geometry: null
                }
              }));
            this.uses.set(Kx, ox);
            const fx = null !== Kx.mesh && rx.has(Kx.mesh);
            rx.add(Kx.mesh), this.own.set(Kx, fx ? [] : ox);
            for (const xx of Kx.children) vx(xx, Kx)
          };
        for (const Bx of xx.rootNodes) vx(Bx, null);
        this.primitives = xx.nodes.flatMap((xx => {
          var Ex;
          return null !== (Ex = this.own.get(xx)) && void 0 !== Ex ? Ex : []
        }))
      }
      decodeGeometries() {
        const xx = new Map;
        return Promise.all(this.primitives.map((async Ex => {
          const {
            primitive: Hx
          } = Ex, Kx = Hx.draco;
          let rx = Kx ? xx.get(Kx.bufferView.index) : Promise.resolve(Mx(Hx));
          rx || (rx = Ix(Hx, this.decode).then((xx => ex(Hx, xx))), xx.set(Kx.bufferView.index, rx)), Ex.geometry = await rx
        })))
      }
      parentOf(xx) {
        var Ex;
        return null !== (Ex = this.parents.get(xx)) && void 0 !== Ex ? Ex : null
      }
      meshesUnder(xx) {
        const Ex = this.model.nodes.filter((xx => this.uses.has(xx)));
        for (const Kx of Ex) {
          const Ex = this.uses.get(Kx),
            Hx = Ex.find((Ex => Ex.name === xx));
          if (Hx) return 1 === Ex.length ? this.subtree(Kx) : this.own.get(Kx).includes(Hx) ? [Hx] : []
        }
        const Hx = Ex.find((Ex => 1 !== this.uses.get(Ex).length && Ox(Ex) === xx));
        return Hx ? this.subtree(Hx) : null
      }
      subtree(xx) {
        return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
      }
      worldMatrix(xx, Ex, Hx) {
        let Kx = HE(EE(Ex ? Wx : {}), null);
        const rx = [];
        for (let Bx = xx.part ? xx.node : this.parentOf(xx.node); Bx; Bx = this.parentOf(Bx)) rx.unshift(Bx);
        for (const Bx of rx) Kx = HE(EE(Bx), Kx);
        const vx = EE(xx.part ? {} : xx.node);
        return void 0 !== Hx && vx.scale.fill(Hx), HE(vx, Kx)
      }
      floats(xx) {
        const {
          vertexAttributes: Ex,
          vertexCount: Hx
        } = xx.geometry;
        return new Map(Ex.map((xx => [xx.kind, (0, Fx.g)(xx, Hx)])))
      }
      imageUrl(xx) {
        return function(xx, Ex, Hx) {
          let {
            name: Kx
          } = Ex;
          return `data:${xx}${Kx}#image${Hx}`
        }(this.uniqueRootUrl, this.fileInfo, xx)
      }
      textureDesc(xx, Ex) {
        var Hx;
        let {
          texture: Kx,
          transform: rx
        } = xx;
        const {
          sampler: vx,
          image: Bx
        } = this.model.textures[Kx], {
          bufferView: ox,
          mimeType: fx,
          name: cx
        } = this.model.images[Bx], Tx = rx && {
          ...rx.offset ? {
            uOffset: rx.offset[0],
            vOffset: rx.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...rx.rotation ? {
            wAng: -rx.rotation
          } : {},
          ...rx.scale ? {
            uScale: rx.scale[0],
            vScale: rx.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Bx),
          noMipmap: xE(vx),
          invertY: !1,
          samplingMode: Nx(vx),
          data: {
            bytes: ox.bytes,
            mimeType: fx,
            label: cx,
            context: `/textures/${Kx}`
          },
          sets: {
            wrapU: sx(vx.wrapS),
            wrapV: sx(vx.wrapT),
            ...Tx,
            coordinatesIndex: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.texCoord) && void 0 !== Hx ? Hx : 0,
            hasAlpha: Ex
          }
        }
      }
    }
    async function rE(xx, Ex, Hx, Kx, rx, vx) {
      let Bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const ox = function(xx, Ex, Hx) {
          return "string" !== typeof Ex ? {
            url: "",
            rootUrl: xx,
            name: Hx()
          } : Ex ? Ex.startsWith("data:") ? {
            url: Ex,
            rootUrl: xx,
            name: ""
          } : xx ? {
            url: xx + Ex,
            rootUrl: xx,
            name: Ex
          } : {
            url: Ex,
            rootUrl: Lx(Ex),
            name: mx(Ex)
          } : {
            url: xx,
            rootUrl: Lx(xx),
            name: mx(xx)
          }
        }(Hx, xx, rx),
        fx = {};
      Ex.addPendingData(fx);
      try {
        const Hx = Vx(await async function(xx, Ex) {
            return "string" !== typeof Ex ? Ex : xx.url.startsWith("data:") ? (0, Xx.q)(xx.url) : await (0, Xx.s)(xx.url)
          }(ox, xx)),
          fx = new KE(Hx, Kx, ox, function(xx, Ex) {
            let {
              rootUrl: Hx,
              name: Kx
            } = xx;
            return !Hx.startsWith("file:") && Kx ? Hx : `${Hx}${Ex()}/`
          }(ox, rx));
        return await vx(fx), Ex.importedMeshesFiles && (Ex.loadingPluginName = "pU", Bx && Ex.importedMeshesFiles.push(ox.url)), fx
      } finally {
        Ex.removePendingData(fx)
      }
    }
    var vE = Hx(42952),
      BE = Hx(42866),
      oE = Hx(43208);

    function fE(xx) {
      if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
      const [Ex, Hx, Kx] = xx.min, [rx, vx, Bx] = xx.max, {
        BoundingInfo: ox,
        bD: fx
      } = (0, vE.c)();
      return new ox(new fx(Ex, Hx, Kx), new fx(rx, vx, Bx))
    }

    function cE(xx) {
      (0, BE.e)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
    }
    class TE {
      constructor(xx, Ex) {
        this.xx = xx, this.decode = Ex, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(xx) {
        let Ex = this.viewData.get(xx.index);
        return Ex || (Ex = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Ex)), Ex
      }
      viewBuffer(xx) {
        let Ex = this.viewBuffers.get(xx.index);
        return Ex || (Ex = this.viewBytes(xx).then((xx => new((0, vE.c)().Rp)(this.xx.bS(), xx, !1))), this.viewBuffers.set(xx.index, Ex)), Ex
      }
      vertexBuffer(xx, Ex) {
        const {
          kind: Hx,
          data: Kx
        } = Ex, rx = `${xx.index}:${Hx}`;
        let vx = this.vertexBuffers.get(rx);
        if (!vx) {
          const Bx = xx.bufferView;
          vx = Bx ? this.viewBuffer(Bx).then((xx => this.layoutVertexBuffer(xx, Ex))) : Promise.resolve(Kx).then((xx => new((0, vE.c)().VertexBuffer)(this.xx.bS(), xx, Hx, !1))), this.vertexBuffers.set(rx, vx)
        }
        return vx
      }
      layoutVertexBuffer(xx, Ex) {
        let {
          kind: Hx,
          offset: Kx,
          stride: rx,
          components: vx,
          glType: Bx,
          isNormalized: ox
        } = Ex;
        const fx = this.xx.bS();
        return new((0, vE.c)().VertexBuffer)(fx, xx, Hx, !1, void 0, rx, void 0, Kx, vx, Bx, ox, !0, void 0, !0)
      }
      load(xx, Ex, Hx) {
        const Kx = (0, BE.e)(Hx),
          rx = xx => {
            Kx || (Hx._delayInfo = Hx._delayInfo || [], -1 === Hx._delayInfo.indexOf(xx) && Hx._delayInfo.push(xx))
          },
          vx = Ex.draco;
        if (vx) {
          for (const xx in vx.attributeIds) rx(xx);
          let Bx = this.dracoGeometry.get(vx.bufferView.index);
          return Bx || (Bx = this.viewBytes(vx.bufferView).then((async () => {
            let rx;
            try {
              rx = await Ix(Ex, this.decode)
            } catch (fx) {
              throw new Xx.j(`${xx}: ${fx instanceof Error?fx.message:String(fx)}`)
            }
            const vx = ex(Ex, rx);
            if (Kx) return vx;
            const Bx = fE(Ex.position),
              ox = new((0, vE.c)().MirroredGeometry)(Hx.name, this.xx);
            Bx && (ox._boundingInfo = Bx, ox.useBoundingInfoFromGeometry = !0), vx.indexData && ox.setIndices(vx.indexData);
            for (const xx of vx.vertexAttributes) ox.setVerticesBuffer(this.layoutVertexBuffer(xx.data, xx), vx.vertexCount);
            return ox.link(vx), ox
          })), this.dracoGeometry.set(vx.bufferView.index, Bx)), Bx
        }
        const Bx = [],
          ox = Mx(Ex);
        if (Kx) return Hx.isUnIndexed = !ox.indexData, Hx.hasVertexAlpha = (0, oE.g)(Ex), Promise.resolve(ox);
        const fx = new((0, vE.c)().MirroredGeometry)(Hx.name, this.xx),
          {
            indexData: cx
          } = ox;
        cx ? Bx.push(this.viewBytes(Ex.indices.bufferView).then((() => {
          fx.setIndices(cx)
        }))) : Hx.isUnIndexed = !0;
        for (const [Tx, {
            kind: px,
            accessor: hx
          }] of Ex.attributes.entries()) rx(px), Bx.push(this.vertexBuffer(hx, ox.vertexAttributes[Tx]).then((xx => {
          if ("position" === xx.getKind()) {
            const xx = fE(hx);
            xx && (fx._boundingInfo = xx, fx.useBoundingInfoFromGeometry = !0)
          }
          fx.setVerticesBuffer(xx, ox.vertexCount)
        })));
        return (0, oE.g)(Ex) && (Hx.hasVertexAlpha = !0), Promise.all(Bx).then((() => (fx.link(ox), fx)))
      }
    }
    var pE, hE = Hx(42805),
      PE = Hx(41945),
      ZE = Hx(43127),
      jE = Hx(42729),
      YE = Hx(42790),
      SE = Hx(3130),
      dE = Hx(42756);

    function GE(xx, Ex) {
      xx.metadata = xx.metadata || {};
      const Hx = xx._internalMetadata = xx._internalMetadata || {},
        Kx = Hx.pU = Hx.pU || {};
      (Kx.pointers = Kx.pointers || []).push(Ex)
    }

    function uE(xx, Ex) {
      if (Ex && Object.keys(Ex).length > 0) {
        const Hx = xx.metadata = xx.metadata || {};
        (Hx.pU = Hx.pU || {}).extras = Ex
      }
    }

    function aE(xx, Ex) {
      Ex.position = xx.translation ? PE.l.FromArray(xx.translation) : PE.l.Zero(), Ex.rotationQuaternion = xx.rotation ? PE.e.FromArray(xx.rotation) : PE.e.Identity(), Ex.mp = xx.scale ? PE.l.FromArray(xx.scale) : PE.l.One()
    }
    class RE {
      constructor(xx, Ex) {
        if (this.xx = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ex) {
          const Ex = xx.bS(),
            Hx = xx.h_.add((() => {
              this.dispose()
            })),
            Kx = Ex.uHx.add((() => {
              for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
            }));
          this.release = () => {
            xx.h_.remove(Hx), Ex.uHx.remove(Kx)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const xx of this.meshes) this.xx.tHx(xx);
          for (const xx of this.materials) this.xx.addMaterial(xx);
          for (const xx of this.geometries) this.xx.addGeometry(xx);
          for (const xx of this.transformNodes) this.xx.addTransformNode(xx);
          for (const xx of this.textures) this.xx.addTexture(xx)
        }
      }
      dispose() {
        var xx;
        for (const Ex of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const xx of Ex.slice()) xx.dispose();
          Ex.length = 0
        }
        null === (xx = this.release) || void 0 === xx || xx.call(this), this.release = null
      }
    }
    class tE {
      constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
        this.asset = xx, this.xx = Ex, this.tree = Hx, this.geometryData = rx, this.materials = vx, this.lite = Bx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Kx ? Hx : null
      }
      create(xx) {
        if (this.lite) return xx();
        const Ex = this.xx;
        Ex._blockEntityCollection = !!this.container;
        try {
          const Ex = xx();
          return this.container && (Ex._parentContainer = this.container), Ex
        } finally {
          Ex._blockEntityCollection = !1
        }
      }
      node(xx, Ex) {
        return this.create((() => this.lite ? Ex ? (0, ZE.b)(this.lite, xx) : (0, ZE.j)(this.lite, xx) : Ex ? new((0, vE.c)().Mesh)(xx, this.xx) : new((0, vE.c)().TransformNode)(xx, this.xx)))
      }
      async load() {
        var xx;
        this.asset.model.json.nodes && this.createRoot();
        const Ex = this.lite ? null : this.xx,
          Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.blockMaterialDirtyMechanism) && void 0 !== xx && xx;
        let Kx;
        Ex && (Ex.blockMaterialDirtyMechanism = !0);
        try {
          Kx = this.loadScene()
        } finally {
          null === Ex || void 0 === Ex || Ex._forceBlockMaterialDirtyMechanism(Hx)
        }
        await Kx;
        const {
          root: rx,
          tree: vx
        } = this;
        rx && (rx.JQ(!0), vx.meshes.push(rx), vx.rootNodes.push(rx));
        for (const ox of this.asset.model.nodes) {
          const xx = this.nodeObjects.get(ox.index);
          xx && ["TransformNode", "LiteNode"].includes(xx.getClassName()) && vx.transformNodes.push(xx);
          for (const Ex of null !== (Bx = this.nodePrimitives.get(ox.index)) && void 0 !== Bx ? Bx : []) {
            var Bx;
            vx.meshes.push(Ex);
            const xx = Ex.geometry;
            xx && !vx.geometries.includes(xx) && vx.geometries.push(xx)
          }
        }
      }
      createRoot() {
        const xx = this.node("__root__", !0);
        this.root = xx, xx.JQ(!1), this.xx.useRightHandedSystem || aE(Wx, xx)
      }
      loadScene() {
        const xx = [];
        for (const Ex of this.asset.model.rootNodes) xx.push(this.loadNode(this.asset.model.nodes[Ex], (xx => {
          xx.parent = this.root
        })));
        return xx.push(Promise.resolve()), Promise.all(xx).then((() => {}))
      }
      loadNode(xx, Ex) {
        const Hx = `/nodes/${xx.index}`,
          Kx = [],
          rx = rx => {
            if (GE(rx, Hx), aE(xx, rx), xx.hasCamera && !this.xx.useRightHandedSystem) {
              const {
                mp: xx
              } = rx;
              xx.set(-1, xx.y, xx.z)
            }
            for (const Ex of xx.children) Kx.push(this.loadNode(this.asset.model.nodes[Ex], (xx => {
              xx.parent = rx
            })));
            (Hx => {
              uE(Hx, xx.extras), Ex(Hx)
            })(rx)
          };
        if (null === xx.mesh) {
          const Ex = this.node(Ox(xx), !1);
          this.nodeObjects.set(xx.index, Ex), rx(Ex)
        } else {
          const Ex = this.asset.model.meshes[xx.mesh];
          Kx.push(this.loadMesh(`/meshes/${Ex.index}`, xx, Ex, rx))
        }
        return Promise.all(Kx).then((() => {
          for (const Hx of null !== (Ex = this.nodePrimitives.get(xx.index)) && void 0 !== Ex ? Ex : []) {
            var Ex;
            cE(Hx)
          }
          return this.nodeObjects.get(xx.index)
        }))
      }
      loadMesh(xx, Ex, Hx, Kx) {
        const rx = [],
          vx = Ox(Ex);
        if (1 === Hx.primitives.length) {
          const Kx = Hx.primitives[0];
          rx.push(this.loadPrimitive(`${xx}/primitives/${Kx.index}`, vx, Kx, (xx => {
            this.nodeObjects.set(Ex.index, xx), this.nodePrimitives.set(Ex.index, [xx])
          })))
        } else {
          const Kx = this.node(vx, !1);
          this.nodeObjects.set(Ex.index, Kx);
          const Bx = [];
          this.nodePrimitives.set(Ex.index, Bx);
          for (const Ex of Hx.primitives) rx.push(this.loadPrimitive(`${xx}/primitives/${Ex.index}`, `${vx}_primitive${Ex.index}`, Ex, (xx => {
            xx.parent = Kx, Bx.push(xx)
          })))
        }
        const Bx = this.nodeObjects.get(Ex.index);
        return Kx(Bx), Promise.all(rx).then((() => Bx))
      }
      loadPrimitive(xx, Ex, Hx, Kx) {
        const rx = [],
          vx = this.node(Ex, !0);
        if (vx.sideOrientation = this.xx.useRightHandedSystem ? jE.b.CounterClockWiseSideOrientation : jE.b.ClockWiseSideOrientation, rx.push(this.geometryData.load(xx, Hx, vx).then((xx => {
            if ((0, BE.e)(vx)) {
              var Ex, Hx;
              const Kx = xx;
              vx.replaceModel(Kx, Int32Array.of(0, null !== (Ex = null === (Hx = Kx.indexData) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : Kx.vertexCount, 0, Kx.vertexCount))
            } else this.create((() => (xx.applyToMesh(vx), xx)))
          }))), this.materials) {
          const xx = 0 === Hx.mode ? jE.b.PointListDrawMode : jE.b.TriangleFillMode,
            Ex = null === Hx.material ? null : this.asset.model.materials[Hx.material];
          rx.push(this.loadMaterial(Ex, xx, (xx => {
            vx.material = xx
          })))
        }
        return GE(vx, xx), Kx(vx), Promise.all(rx).then((() => vx))
      }
      loadMaterial(xx, Ex, Hx) {
        var Kx;
        const rx = `${null!==(Kx=null===xx||void 0===xx?void 0:xx.index)&&void 0!==Kx?Kx:"default"}:${Ex}`;
        let vx = this.materialData.get(rx);
        return vx || (vx = this.createMaterial(xx, Ex), this.materialData.set(rx, vx)), Hx(vx.material), vx.promise
      }
      createMaterial(xx, Ex) {
        const Hx = xx ? xx.name || `material${xx.index}` : "__GLTFLoader._default",
          {
            style: Kx,
            unlit: rx
          } = this.materials;
        let vx;
        const Bx = this.create((() => {
          const Bx = (0, dE.d)({
            name: Hx,
            xx: this.xx,
            sets: {
              ...(0, oE.c)(this.asset, xx, Kx, rx),
              fillMode: Ex
            },
            unrendered: !0
          });
          return vx = Bx.model, Bx.mirror
        }));
        let ox = Promise.resolve();
        if (xx) {
          const Ex = `/materials/${xx.index}`,
            Kx = vx.diffuseTexture;
          if (Kx && !Kx.mirror) ox = new Promise((xx => setTimeout(xx)));
          else if (Kx) {
            const rx = Kx.mirror;
            rx._parentContainer = this.container, rx.name = `${Hx} (Base Color)`, GE(rx, `${Ex}${xx.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(rx), ox = (0, YE.n)(Kx)
          }
          uE(Bx, xx.extras), GE(Bx, Ex)
        }
        return this.tree.materials.push(Bx), {
          material: Bx,
          promise: ox
        }
      }
    }

    function AE() {
      hE.h.dracoDecodes = Rx.decodes, hE.h.dracoWorkersStarted = Rx.workersStarted, hE.h.dracoMostWorkers = Rx.mostWorkers
    }
    async function bE(xx, Ex, Hx, rx, vx) {
      try {
        return await async function(xx, Ex, Hx, rx, vx, Bx) {
          var ox;
          let fx;
          const cx = null === (ox = (0, SE.e)()) || void 0 === ox ? void 0 : ox.Op,
            Tx = null !== cx && void 0 !== cx && cx.oq && Ex === cx.r_() ? cx : null,
            px = vx && !Tx;
          return await rE(xx, Ex, Hx, rx, Kx.c, (xx => (fx = new RE(Ex, px), new tE(xx, Ex, fx, px, new TE(Ex, rx), Bx, Tx).load())), !vx), fx
        }(xx, Ex, Hx, wx, rx, vx)
      } finally {
        AE()
      }
    }
    async function QE(xx, Ex, Hx, rx) {
      try {
        return await rE(xx, Ex, Hx, wx, Kx.c, (xx => rx(xx, new TE(Ex, wx))))
      } finally {
        AE()
      }
    }
    pE = ox, Sx || (Sx = {
      scriptUrl: new URL(pE.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(pE.wasmBinaryUrl, location.href).href
    })
  },
  39733: xx => {
    xx.exports = function(xx, Ex, Hx, Kx) {
      var rx = self || window;
      try {
        try {
          var vx;
          try {
            vx = new rx.Blob([xx])
          } catch (cx) {
            (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
          }
          var Bx = rx.URL || rx.webkitURL,
            ox = Bx.createObjectURL(vx),
            fx = new rx[Ex](ox, Hx);
          return Bx.revokeObjectURL(ox), fx
        } catch (cx) {
          return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
        }
      } catch (cx) {
        if (!Kx) throw Error("Inline worker is not supported");
        return new rx[Ex](Kx, Hx)
      }
    }
  },
  64040: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  64033: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);