export const id = 312;
export const ids = [312];
export const modules = {
  66316: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      loadGlbAsset: () => RD,
      loadGlbTree: () => AD
    });
    var TO = MO(43232),
      SO = MO(761),
      HO = MO(1510);

    function IO(OO) {
      return (0, SO.isThroughDiscordProxy)() ? `https://${HO.e.discordDomain}/${OO.href}` : OO.href
    }
    const uO = {
      scriptUrl: IO(new MO.U(MO(66324))),
      wasmBinaryUrl: IO(new MO.U(MO(66332)))
    };
    var kO = MO(3338),
      aO = MO(41154),
      QO = MO.n(aO);

    function LO() {
      return QO()('(()=>{class OO extends Error{}function DO(DO,MO){const TO=DO._malloc(MO);if(0===TO)throw new OO(`Draco: the decoder\'s heap refused ${MO} bytes`);return TO}function MO(MO,TO,SO,HO){let IO=null,uO=null,kO=null;try{IO=new MO.Decoder,uO=new MO.DecoderBuffer,uO.Init(TO,TO.byteLength);let aO=0;const QO=IO.GetEncodedGeometryType(uO);if(QO===MO.TRIANGULAR_MESH){const DO=new MO.Mesh;kO=DO;const TO=IO.DecodeBufferToMesh(uO,DO);if(!TO.ok()||0===DO.ptr)throw new OO(TO.error_msg());aO=3*DO.num_faces()}else{if(QO!==MO.POINT_CLOUD)throw new OO(`Draco: Cannot decode invalid geometry type ${QO}`);{const DO=new MO.PointCloud;kO=DO;const TO=IO.DecodeBufferToPointCloud(uO,DO);if(!TO.ok()||!DO.ptr)throw new OO(TO.error_msg())}}const LO=kO.num_points();if(LO!==HO.vertices||aO!==HO.indices)throw new OO(`Draco: decoded ${LO} vertices and ${aO} indices, the accessors declare ${HO.vertices} and ${HO.indices}`);const gO=function(OO){return{[OO.DT_FLOAT32]:Float32Array,[OO.DT_INT8]:Int8Array,[OO.DT_INT16]:Int16Array,[OO.DT_INT32]:Int32Array,[OO.DT_UINT8]:Uint8Array,[OO.DT_UINT16]:Uint16Array,[OO.DT_UINT32]:Uint32Array}}(MO),zO=[];for(const DO of Object.keys(SO)){const MO=SO[DO],TO=HO.components[DO],uO=IO.GetAttributeByUniqueId(kO,MO);if(!uO||0===uO.ptr)throw new OO(`Draco: no attribute with id ${MO} (${DO})`);const aO=uO.data_type();if(!gO[aO])throw new OO(`Draco: Cannot decode invalid data type ${aO}`);if(uO.num_components()!==TO)throw new OO(`Draco: ${DO} decodes to ${uO.num_components()} components, its accessor declares ${TO}`);zO.push([DO,uO,gO[aO]])}let EO=null;if(QO===MO.TRIANGULAR_MESH){const OO=4*aO,TO=DO(MO,OO);try{IO.GetTrianglesUInt32Array(kO,OO,TO),EO=new Uint32Array(aO),EO.set(new Uint32Array(MO.HEAPF32.buffer,TO,aO))}finally{MO._free(TO)}}const PO=[];for(const[OO,TO,SO]of zO){const HO=TO.num_components(),uO=LO*HO,aO=uO*SO.BYTES_PER_ELEMENT,QO=DO(MO,aO);try{IO.GetAttributeDataArrayForAllPoints(kO,TO,TO.data_type(),aO,QO),PO.push({kind:OO,data:new SO(MO.HEAPF32.buffer,QO,uO).slice(),size:HO,byteOffset:TO.byte_offset(),byteStride:TO.byte_stride(),normalized:TO.normalized()})}finally{MO._free(QO)}}return{indices:EO,attributes:PO,totalVertices:LO}}finally{kO&&MO.destroy(kO),uO&&MO.destroy(uO),IO&&MO.destroy(IO)}}const TO=self;let SO=null;self.onmessage=OO=>{let{data:DO}=OO;if("init"===DO.id){try{importScripts(DO.url),SO=DracoDecoderModule({wasmBinary:DO.wasmBinary}),TO.postMessage({id:"initDone"})}catch(aO){TO.postMessage({id:"initError",message:aO instanceof Error?aO.message:String(aO)})}return}const{seq:HO,data:IO,attributeIds:uO,expected:kO}=DO;SO?SO.then((OO=>{try{const DO=MO(OO,IO,uO,kO),SO=DO.attributes.map((OO=>OO.data.buffer));DO.indices&&SO.push(DO.indices.buffer),TO.postMessage({id:"decoded",seq:HO,...DO},SO)}catch(aO){TO.postMessage({id:"decodeError",seq:HO,message:aO instanceof Error?aO.message:String(aO)})}}),(OO=>{TO.postMessage({id:"decodeError",seq:HO,message:OO instanceof Error?OO.message:String(OO)})})):TO.postMessage({id:"decodeError",seq:HO,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, MO.p + "dracoDecode.worker.d2b914f4.worker.js")
    }
    var gO = MO(96),
      zO = MO(6857),
      EO = MO(957);
    const PO = 2;
    const xO = 1e3;
    let XO = null,
      pO = null;
    const wO = [],
      CO = [];
    let ZO = 0;
    const KO = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let UO = null;

    function sO() {
      if (!XO) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: OO,
        wasmBinaryUrl: DO
      } = XO;
      return pO ??= (0, kO.F)(DO), pO.catch((() => {
        pO = null
      })), KO.workersStarted++, Promise.all([pO, (0, EO.j)()]).then((DO => {
        let [MO] = DO;
        return new Promise(((DO, TO) => {
          const SO = new LO;
          SO.onerror = OO => {
            SO.onmessage = null, SO.onerror = null, SO.terminate(), TO(new Error("Draco: the decode worker failed to start" + (OO.message ? `: ${OO.message}` : " (its script did not load)")))
          }, SO.onmessage = OO => {
            let {
              data: MO
            } = OO;
            SO.onmessage = null, SO.onerror = null, "initDone" === MO.id ? DO(SO) : (SO.terminate(), TO(new Error(`Draco: ${"initError"===MO.id?MO.message:"the worker did not start"}`)))
          };
          const HO = MO.slice().buffer,
            IO = {
              id: "init",
              url: OO,
              wasmBinary: HO
            };
          SO.postMessage(IO, [HO])
        }))
      }))
    }

    function AO(OO) {
      const DO = wO.indexOf(OO); - 1 !== DO && wO.splice(DO, 1);
      const MO = CO.shift();
      MO && jO(MO)
    }

    function RO(OO, DO) {
      OO.busy = !0, OO.releaseTimer && (clearTimeout(OO.releaseTimer), OO.releaseTimer = null);
      OO.worker.then((MO => {
        const TO = ZO++;
        MO.onmessage = SO => {
          let {
            data: HO
          } = SO;
          if (("decoded" === HO.id || "decodeError" === HO.id) && HO.seq === TO) {
            if (MO.onmessage = null, MO.onerror = null, "decoded" === HO.id) return KO.decodes++, DO.resolve({
              indices: HO.indices,
              attributes: HO.attributes,
              totalVertices: HO.totalVertices
            }), void(() => {
              const DO = CO.shift();
              DO ? RO(OO, DO) : (OO.busy = !1, OO.releaseTimer = setTimeout((() => {
                const DO = wO.indexOf(OO); - 1 !== DO && wO.splice(DO, 1), OO.worker.then((OO => {
                  OO.terminate()
                }))
              }), xO))
            })();
            MO.terminate(), DO.reject(new Error(HO.message)), AO(OO)
          }
        }, MO.onerror = TO => {
          MO.onmessage = null, MO.onerror = null, MO.terminate(), DO.reject(new Error(`Draco: the decode worker failed: ${TO.message}`)), AO(OO)
        };
        const SO = {
          id: "decode",
          seq: TO,
          data: DO.data,
          attributeIds: DO.attributeIds,
          expected: DO.expected
        };
        MO.postMessage(SO, [DO.data.buffer])
      }), (MO => {
        DO.reject(MO instanceof Error ? MO : new Error(String(MO))), AO(OO)
      }))
    }

    function jO(OO) {
      const DO = wO.find((OO => !OO.busy));
      if (DO) RO(DO, OO);
      else {
        if (UO ??= (0, zO.g)() ? 1 : function(OO, DO) {
            const MO = OO ? Math.max(1, Math.min(Math.floor(.5 * OO), 4)) : 1;
            return DO ? Math.min(MO, PO) : MO
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, gO.isMobile)()), wO.length < UO) {
          const DO = {
            worker: sO(),
            busy: !0,
            releaseTimer: null
          };
          return wO.push(DO), KO.mostWorkers = Math.max(KO.mostWorkers, wO.length), void RO(DO, OO)
        }
        CO.push(OO)
      }
    }

    function eO(OO, DO, MO) {
      return new Promise(((TO, SO) => {
        jO({
          data: new Int8Array(OO.buffer, OO.byteOffset, OO.byteLength).slice(),
          attributeIds: DO,
          expected: MO,
          resolve: TO,
          reject: SO
        })
      }))
    }
    var yO = MO(45007),
      iO = MO(45019),
      YO = MO(6113),
      WO = MO(6105);
    const fO = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function NO(OO) {
      const DO = (0, WO.f)(OO.byteLength);
      if (DO) throw new YO.o(DO);
      const {
        json: MO,
        bin: TO
      } = (0, YO.A)(OO), SO = (0, WO.e)(MO, TO);
      if (SO) throw new YO.o(SO);
      try {
        return function(OO, DO) {
          var MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO;
          const XO = new Map,
            pO = MO => {
              let TO = XO.get(MO);
              if (!TO) {
                var SO;
                const HO = OO.bufferViews[MO],
                  IO = null !== (SO = HO.byteOffset) && void 0 !== SO ? SO : 0;
                TO = {
                  index: MO,
                  bytes: DO.subarray(IO, IO + HO.byteLength),
                  byteStride: HO.byteStride
                }, XO.set(MO, TO)
              }
              return TO
            },
            wO = new Map,
            CO = DO => {
              let MO = wO.get(DO);
              if (!MO) {
                var TO;
                const SO = OO.accessors[DO];
                MO = {
                  index: DO,
                  count: SO.count,
                  type: SO.type,
                  numComponents: YO.p[SO.type],
                  componentType: SO.componentType,
                  normalized: null !== (TO = SO.normalized) && void 0 !== TO && TO,
                  byteOffset: SO.byteOffset,
                  bufferView: void 0 === SO.bufferView ? null : pO(SO.bufferView),
                  min: SO.min,
                  max: SO.max
                }, wO.set(DO, MO)
              }
              return MO
            },
            ZO = null !== (MO = null === (TO = OO.extensionsUsed) || void 0 === TO ? void 0 : TO.includes("KHR_draco_mesh_compression")) && void 0 !== MO && MO,
            KO = (null !== (SO = OO.meshes) && void 0 !== SO ? SO : []).map(((DO, MO) => {
              const TO = DO.primitives.map(((DO, MO) => {
                var TO, SO, HO;
                const IO = ZO ? null === (TO = DO.extensions) || void 0 === TO ? void 0 : TO.KHR_draco_mesh_compression : void 0;
                let uO = null;
                const kO = [];
                if (IO) {
                  const MO = {
                    vertices: OO.accessors[DO.attributes.POSITION].count,
                    indices: void 0 === DO.indices ? 0 : OO.accessors[DO.indices].count,
                    components: {}
                  };
                  uO = {
                    bufferView: pO(IO.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: MO
                  };
                  for (const [TO, SO] of YO.h) {
                    const HO = IO.attributes[TO];
                    if (void 0 === HO) continue;
                    uO.attributeIds[SO] = HO;
                    const kO = DO.attributes[TO];
                    var aO;
                    if (void 0 !== kO) uO.normalized[SO] = null !== (aO = OO.accessors[kO].normalized) && void 0 !== aO && aO, MO.components[SO] = YO.p[OO.accessors[kO].type]
                  }
                } else
                  for (const [OO, QO] of YO.h) {
                    const MO = DO.attributes[OO];
                    void 0 !== MO && kO.push({
                      semantic: OO,
                      kind: QO,
                      accessor: CO(MO)
                    })
                  }
                return {
                  index: MO,
                  mode: null !== (SO = DO.mode) && void 0 !== SO ? SO : 4,
                  attributes: kO,
                  indices: IO || void 0 === DO.indices ? null : CO(DO.indices),
                  position: void 0 === DO.attributes.POSITION ? null : CO(DO.attributes.POSITION),
                  material: null !== (HO = DO.material) && void 0 !== HO ? HO : null,
                  draco: uO
                }
              }));
              return {
                index: MO,
                name: DO.name,
                primitives: TO,
                extras: DO.extras
              }
            })),
            UO = (null !== (HO = OO.nodes) && void 0 !== HO ? HO : []).map(((OO, DO) => {
              var MO, TO;
              return {
                index: DO,
                name: OO.name,
                children: null !== (MO = OO.children) && void 0 !== MO ? MO : [],
                mesh: null !== (TO = OO.mesh) && void 0 !== TO ? TO : null,
                translation: OO.translation,
                rotation: OO.rotation,
                scale: OO.scale,
                hasCamera: void 0 !== OO.camera,
                extras: OO.extras
              }
            })),
            sO = null !== (IO = null === (uO = OO.extensionsUsed) || void 0 === uO ? void 0 : uO.includes("KHR_materials_unlit")) && void 0 !== IO && IO,
            AO = null !== (kO = null === (aO = OO.extensionsUsed) || void 0 === aO ? void 0 : aO.includes("KHR_texture_transform")) && void 0 !== kO && kO,
            RO = (null !== (QO = OO.materials) && void 0 !== QO ? QO : []).map(((OO, DO) => {
              var MO, TO, SO, HO;
              const IO = OO.pbrMetallicRoughness,
                uO = null === IO || void 0 === IO ? void 0 : IO.baseColorTexture;
              return {
                index: DO,
                name: OO.name,
                extras: OO.extras,
                unlit: sO && void 0 !== (null === (MO = OO.extensions) || void 0 === MO ? void 0 : MO.KHR_materials_unlit),
                pbr: IO ? {
                  baseColorFactor: IO.baseColorFactor,
                  metallicFactor: IO.metallicFactor,
                  roughnessFactor: IO.roughnessFactor
                } : null,
                baseColorTexture: uO ? {
                  texture: uO.index,
                  transform: AO && (null === (TO = uO.extensions) || void 0 === TO ? void 0 : TO.KHR_texture_transform) || null
                } : null,
                emissiveFactor: OO.emissiveFactor,
                alphaMode: null !== (SO = OO.alphaMode) && void 0 !== SO ? SO : "OPAQUE",
                alphaCutoff: OO.alphaCutoff,
                doubleSided: null !== (HO = OO.doubleSided) && void 0 !== HO && HO
              }
            })),
            jO = (null !== (LO = OO.textures) && void 0 !== LO ? LO : []).map(((DO, MO) => {
              var TO, SO;
              const HO = void 0 === DO.sampler ? fO : {
                index: DO.sampler,
                ...null === (TO = OO.samplers) || void 0 === TO ? void 0 : TO[DO.sampler]
              };
              return {
                index: MO,
                sampler: {
                  index: HO.index,
                  magFilter: HO.magFilter,
                  minFilter: HO.minFilter,
                  wrapS: HO.wrapS,
                  wrapT: HO.wrapT
                },
                image: null !== (SO = DO.source) && void 0 !== SO ? SO : -1
              }
            })),
            eO = (null !== (gO = OO.images) && void 0 !== gO ? gO : []).map(((OO, DO) => ({
              index: DO,
              name: OO.name,
              mimeType: OO.mimeType,
              bufferView: pO(OO.bufferView)
            }))),
            yO = null !== (zO = (0, YO.x)(OO)) && void 0 !== zO ? zO : 0;
          return {
            json: OO,
            rootNodes: null !== (EO = null === (PO = OO.scenes) || void 0 === PO || null === (xO = PO[yO]) || void 0 === xO ? void 0 : xO.nodes) && void 0 !== EO ? EO : [],
            nodes: UO,
            meshes: KO,
            materials: RO,
            textures: jO,
            images: eO
          }
        }(MO, TO)
      } catch (HO) {
        throw HO instanceof YO.i ? HO : new YO.i(`reading the GLB failed: ${HO instanceof Error?HO.message:String(HO)}`)
      }
    }
    async function lO(OO, DO) {
      var MO, TO;
      const SO = OO.draco;
      if (!SO) throw new YO.i("not a Draco primitive");
      let HO;
      try {
        HO = await DO(SO.bufferView.bytes, SO.attributeIds, SO.expected)
      } catch (aO) {
        throw new YO.i(`Draco decoding failed: ${aO instanceof Error?aO.message:String(aO)}`)
      }
      const {
        vertices: IO,
        indices: uO,
        components: kO
      } = SO.expected;
      if (HO.totalVertices !== IO || (null !== (MO = null === (TO = HO.indices) || void 0 === TO ? void 0 : TO.length) && void 0 !== MO ? MO : 0) !== uO || HO.attributes.some((OO => OO.size !== kO[OO.kind] || OO.data.length !== IO * OO.size))) throw new YO.i("Draco decoding gave other counts than the accessors declare");
      for (const QO of HO.attributes) {
        const OO = SO.normalized[QO.kind];
        void 0 !== OO && (QO.normalized = OO)
      }
      return HO
    }
    const dO = new WeakMap;

    function qO(OO, DO) {
      var MO;
      const TO = null !== (MO = dO.get(OO)) && void 0 !== MO ? MO : DO(OO);
      return dO.set(OO, TO), TO
    }

    function hO(OO) {
      const DO = OO.bufferView,
        MO = 5125 === OO.componentType ? Uint32Array : Uint16Array,
        TO = DO.bytes.buffer,
        SO = DO.bytes.byteOffset + (OO.byteOffset || 0);
      return SO % MO.BYTES_PER_ELEMENT !== 0 ? new MO(TO.slice(SO, SO + OO.count * MO.BYTES_PER_ELEMENT), 0) : new MO(TO, SO, OO.count)
    }

    function rO(OO, DO) {
      if (OO.min && OO.max) return [new Float64Array(OO.min), new Float64Array(OO.max)];
      const MO = DO.find((OO => {
          let {
            kind: DO
          } = OO;
          return "position" === DO
        })),
        TO = MO ? (0, iO.i)(MO, OO.count) : new Float32Array(0);
      return (0, iO.w)(TO.length / 3, ((OO, DO) => TO[3 * OO + DO]))
    }

    function cO(OO) {
      const DO = OO.attributes.map((OO => {
          var DO, MO;
          let {
            kind: TO,
            accessor: SO
          } = OO;
          const {
            bufferView: HO,
            numComponents: IO
          } = SO;
          if (!HO) {
            return {
              kind: TO,
              data: qO(SO, (() => new Float32Array(IO * SO.count))),
              offset: 0,
              stride: 4 * IO,
              components: IO,
              glType: 5126,
              isNormalized: !1
            }
          }
          const uO = null !== (DO = HO.byteStride) && void 0 !== DO ? DO : IO * YO.c[SO.componentType];
          return {
            kind: TO,
            data: HO.bytes,
            offset: null !== (MO = SO.byteOffset) && void 0 !== MO ? MO : 0,
            stride: uO,
            components: IO,
            glType: SO.componentType,
            isNormalized: SO.normalized
          }
        })),
        MO = OO.indices,
        TO = MO && qO(MO, hO),
        SO = OO.position;
      return new iO.h(DO, TO, SO.count, ...rO(SO, DO))
    }
    const JO = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function BO(OO, DO) {
      const MO = DO.attributes.map((OO => {
        let {
          kind: DO,
          data: MO,
          size: TO,
          byteOffset: SO,
          byteStride: HO,
          normalized: IO
        } = OO;
        return {
          kind: DO,
          data: MO,
          offset: SO,
          stride: HO,
          components: TO,
          glType: 5120 + JO.indexOf(MO.constructor),
          isNormalized: IO
        }
      }));
      return new iO.h(MO, DO.indices, DO.totalVertices, ...rO(OO.position, MO))
    }

    function mO(OO) {
      const DO = OO.lastIndexOf("/");
      return DO < 0 ? OO : OO.substring(DO + 1)
    }

    function FO(OO) {
      const DO = OO.lastIndexOf("/");
      return DO < 0 ? "" : OO.substring(0, DO + 1)
    }

    function tO(OO) {
      return OO.name || `node${OO.index}`
    }
    const oO = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      vO = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      VO = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function bO(OO) {
      var DO, MO, TO, SO;
      const HO = null !== (DO = OO.minFilter) && void 0 !== DO ? DO : 9987;
      return 9729 === (null !== (MO = OO.magFilter) && void 0 !== MO ? MO : 9729) ? null !== (TO = vO[HO]) && void 0 !== TO ? TO : 3 : null !== (SO = VO[HO]) && void 0 !== SO ? SO : 4
    }
    const GO = {
      33071: 0,
      33648: 2
    };

    function nO(OO) {
      var DO;
      return null !== (DO = GO[null !== OO && void 0 !== OO ? OO : 10497]) && void 0 !== DO ? DO : 1
    }

    function OD(OO) {
      return 9728 === OO.minFilter || 9729 === OO.minFilter
    }

    function DD(OO) {
      var DO, MO, TO;
      const SO = Float64Array.from(null !== (DO = OO.scale) && void 0 !== DO ? DO : [1, 1, 1]);
      return OO.hasCamera && (SO[0] = -1), {
        translation: Float64Array.from(null !== (MO = OO.translation) && void 0 !== MO ? MO : [0, 0, 0]),
        rotation: Float64Array.from(null !== (TO = OO.rotation) && void 0 !== TO ? TO : [0, 0, 0, 1]),
        scale: SO
      }
    }

    function MD(OO, DO) {
      let {
        translation: MO,
        rotation: TO,
        scale: SO
      } = OO;
      const HO = new Float32Array(16);
      return (0, yO.b)(SO, 0, TO, 0, MO, 0, HO), DO && (0, yO.i)(HO, DO, 0, HO), HO
    }
    class TD {
      constructor(OO, DO, MO, TO) {
        this.model = OO, this.decode = DO, this.fileInfo = MO, this.uniqueRootUrl = TO, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const SO = new Set,
          HO = (DO, MO) => {
            const TO = OO.nodes[DO];
            if (this.parents.has(TO)) throw new YO.i(`/nodes/${DO}: Invalid recursive node hierarchy`);
            this.parents.set(TO, MO);
            const IO = null === TO.mesh ? [] : OO.meshes[TO.mesh].primitives,
              uO = IO.map((OO => {
                const DO = IO.length > 1;
                return {
                  name: DO ? `${tO(TO)}_primitive${OO.index}` : tO(TO),
                  node: TO,
                  primitive: OO,
                  part: DO,
                  geometry: null
                }
              }));
            this.uses.set(TO, uO);
            const kO = null !== TO.mesh && SO.has(TO.mesh);
            SO.add(TO.mesh), this.own.set(TO, kO ? [] : uO);
            for (const OO of TO.children) HO(OO, TO)
          };
        for (const IO of OO.rootNodes) HO(IO, null);
        this.primitives = OO.nodes.flatMap((OO => {
          var DO;
          return null !== (DO = this.own.get(OO)) && void 0 !== DO ? DO : []
        }))
      }
      decodeGeometries() {
        const OO = new Map;
        return Promise.all(this.primitives.map((async DO => {
          const {
            primitive: MO
          } = DO, TO = MO.draco;
          let SO = TO ? OO.get(TO.bufferView.index) : Promise.resolve(cO(MO));
          SO || (SO = lO(MO, this.decode).then((OO => BO(MO, OO))), OO.set(TO.bufferView.index, SO)), DO.geometry = await SO
        })))
      }
      parentOf(OO) {
        var DO;
        return null !== (DO = this.parents.get(OO)) && void 0 !== DO ? DO : null
      }
      meshesUnder(OO) {
        const DO = this.model.nodes.filter((OO => this.uses.has(OO)));
        for (const TO of DO) {
          const DO = this.uses.get(TO),
            MO = DO.find((DO => DO.name === OO));
          if (MO) return 1 === DO.length ? this.subtree(TO) : this.own.get(TO).includes(MO) ? [MO] : []
        }
        const MO = DO.find((DO => 1 !== this.uses.get(DO).length && tO(DO) === OO));
        return MO ? this.subtree(MO) : null
      }
      subtree(OO) {
        return [...this.own.get(OO), ...OO.children.flatMap((OO => this.subtree(this.model.nodes[OO])))]
      }
      worldMatrix(OO, DO, MO) {
        let TO = MD(DD(DO ? oO : {}), null);
        const SO = [];
        for (let IO = OO.part ? OO.node : this.parentOf(OO.node); IO; IO = this.parentOf(IO)) SO.unshift(IO);
        for (const IO of SO) TO = MD(DD(IO), TO);
        const HO = DD(OO.part ? {} : OO.node);
        return void 0 !== MO && HO.scale.fill(MO), MD(HO, TO)
      }
      floats(OO) {
        const {
          vertexAttributes: DO,
          vertexCount: MO
        } = OO.geometry;
        return new Map(DO.map((OO => [OO.kind, (0, iO.i)(OO, MO)])))
      }
      imageUrl(OO) {
        return function(OO, DO, MO) {
          let {
            name: TO
          } = DO;
          return `data:${OO}${TO}#image${MO}`
        }(this.uniqueRootUrl, this.fileInfo, OO)
      }
      textureDesc(OO, DO) {
        var MO;
        let {
          texture: TO,
          transform: SO
        } = OO;
        const {
          sampler: HO,
          image: IO
        } = this.model.textures[TO], {
          bufferView: uO,
          mimeType: kO,
          name: aO
        } = this.model.images[IO], QO = SO && {
          ...SO.offset ? {
            uOffset: SO.offset[0],
            vOffset: SO.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...SO.rotation ? {
            wAng: -SO.rotation
          } : {},
          ...SO.scale ? {
            uScale: SO.scale[0],
            vScale: SO.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(IO),
          noMipmap: OD(HO),
          invertY: !1,
          samplingMode: bO(HO),
          data: {
            bytes: uO.bytes,
            mimeType: kO,
            label: aO,
            context: `/textures/${TO}`
          },
          sets: {
            wrapU: nO(HO.wrapS),
            wrapV: nO(HO.wrapT),
            ...QO,
            coordinatesIndex: null !== (MO = null === SO || void 0 === SO ? void 0 : SO.texCoord) && void 0 !== MO ? MO : 0,
            hasAlpha: DO
          }
        }
      }
    }
    async function SD(OO, DO, MO, TO, SO, HO) {
      let IO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const uO = function(OO, DO, MO) {
          return "string" !== typeof DO ? {
            url: "",
            rootUrl: OO,
            name: MO()
          } : DO ? DO.startsWith("data:") ? {
            url: DO,
            rootUrl: OO,
            name: ""
          } : OO ? {
            url: OO + DO,
            rootUrl: OO,
            name: DO
          } : {
            url: DO,
            rootUrl: FO(DO),
            name: mO(DO)
          } : {
            url: OO,
            rootUrl: FO(OO),
            name: mO(OO)
          }
        }(MO, OO, SO),
        kO = {};
      DO.addPendingData(kO);
      try {
        const MO = NO(await async function(OO, DO) {
            return "string" !== typeof DO ? DO : OO.url.startsWith("data:") ? (0, YO.t)(OO.url) : await (0, YO.u)(OO.url)
          }(uO, OO)),
          kO = new TD(MO, TO, uO, function(OO, DO) {
            let {
              rootUrl: MO,
              name: TO
            } = OO;
            return !MO.startsWith("file:") && TO ? MO : `${MO}${DO()}/`
          }(uO, SO));
        return await HO(kO), DO.importedMeshesFiles && (DO.loadingPluginName = "Uy", IO && DO.importedMeshesFiles.push(uO.url)), kO
      } finally {
        DO.removePendingData(kO)
      }
    }
    var HD = MO(45056),
      ID = MO(44973),
      uD = MO(45325);

    function kD(OO) {
      if (null === OO || void 0 === OO || !OO.min || !OO.max) return null;
      const [DO, MO, TO] = OO.min, [SO, HO, IO] = OO.max, {
        BoundingInfo: uO,
        rK: kO
      } = (0, HD.e)();
      return new uO(new kO(DO, MO, TO), new kO(SO, HO, IO))
    }

    function aD(OO) {
      (0, ID.h)(OO) || (OO.geometry && OO.geometry.useBoundingInfoFromGeometry ? OO._updateBoundingInfo() : OO.refreshBoundingInfo(!0, !0))
    }
    class QD {
      constructor(OO, DO) {
        this.TO = OO, this.decode = DO, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(OO) {
        let DO = this.viewData.get(OO.index);
        return DO || (DO = this.bufferData.then((() => OO.bytes)), this.viewData.set(OO.index, DO)), DO
      }
      viewBuffer(OO) {
        let DO = this.viewBuffers.get(OO.index);
        return DO || (DO = this.viewBytes(OO).then((OO => new((0, HD.e)().aL)(this.TO.Dp(), OO, !1))), this.viewBuffers.set(OO.index, DO)), DO
      }
      vertexBuffer(OO, DO) {
        const {
          kind: MO,
          data: TO
        } = DO, SO = `${OO.index}:${MO}`;
        let HO = this.vertexBuffers.get(SO);
        if (!HO) {
          const IO = OO.bufferView;
          HO = IO ? this.viewBuffer(IO).then((OO => this.layoutVertexBuffer(OO, DO))) : Promise.resolve(TO).then((OO => new((0, HD.e)().VertexBuffer)(this.TO.Dp(), OO, MO, !1))), this.vertexBuffers.set(SO, HO)
        }
        return HO
      }
      layoutVertexBuffer(OO, DO) {
        let {
          kind: MO,
          offset: TO,
          stride: SO,
          components: HO,
          glType: IO,
          isNormalized: uO
        } = DO;
        const kO = this.TO.Dp();
        return new((0, HD.e)().VertexBuffer)(kO, OO, MO, !1, void 0, SO, void 0, TO, HO, IO, uO, !0, void 0, !0)
      }
      load(OO, DO, MO) {
        const TO = (0, ID.h)(MO),
          SO = OO => {
            TO || (MO._delayInfo = MO._delayInfo || [], -1 === MO._delayInfo.indexOf(OO) && MO._delayInfo.push(OO))
          },
          HO = DO.draco;
        if (HO) {
          for (const OO in HO.attributeIds) SO(OO);
          let IO = this.dracoGeometry.get(HO.bufferView.index);
          return IO || (IO = this.viewBytes(HO.bufferView).then((async () => {
            let SO;
            try {
              SO = await lO(DO, this.decode)
            } catch (kO) {
              throw new YO.i(`${OO}: ${kO instanceof Error?kO.message:String(kO)}`)
            }
            const HO = BO(DO, SO);
            if (TO) return HO;
            const IO = kD(DO.position),
              uO = new((0, HD.e)().MirroredGeometry)(MO.name, this.TO);
            IO && (uO._boundingInfo = IO, uO.useBoundingInfoFromGeometry = !0), HO.indexData && uO.setIndices(HO.indexData);
            for (const OO of HO.vertexAttributes) uO.setVerticesBuffer(this.layoutVertexBuffer(OO.data, OO), HO.vertexCount);
            return uO.link(HO), uO
          })), this.dracoGeometry.set(HO.bufferView.index, IO)), IO
        }
        const IO = [],
          uO = cO(DO);
        if (TO) return MO.isUnIndexed = !uO.indexData, MO.hasVertexAlpha = (0, uD.e)(DO), Promise.resolve(uO);
        const kO = new((0, HD.e)().MirroredGeometry)(MO.name, this.TO),
          {
            indexData: aO
          } = uO;
        aO ? IO.push(this.viewBytes(DO.indices.bufferView).then((() => {
          kO.setIndices(aO)
        }))) : MO.isUnIndexed = !0;
        for (const [QO, {
            kind: LO,
            accessor: gO
          }] of DO.attributes.entries()) SO(LO), IO.push(this.vertexBuffer(gO, uO.vertexAttributes[QO]).then((OO => {
          if ("position" === OO.getKind()) {
            const OO = kD(gO);
            OO && (kO._boundingInfo = OO, kO.useBoundingInfoFromGeometry = !0)
          }
          kO.setVerticesBuffer(OO, uO.vertexCount)
        })));
        return (0, uD.e)(DO) && (MO.hasVertexAlpha = !0), Promise.all(IO).then((() => (kO.link(uO), kO)))
      }
    }
    var LD, gD = MO(44915),
      zD = MO(43627),
      ED = MO(45228),
      PD = MO(44813),
      xD = MO(44894),
      XD = MO(3320),
      pD = MO(44870);

    function wD(OO, DO) {
      OO.metadata = OO.metadata || {};
      const MO = OO._internalMetadata = OO._internalMetadata || {},
        TO = MO.Uy = MO.Uy || {};
      (TO.pointers = TO.pointers || []).push(DO)
    }

    function CD(OO, DO) {
      if (DO && Object.keys(DO).length > 0) {
        const MO = OO.metadata = OO.metadata || {};
        (MO.Uy = MO.Uy || {}).extras = DO
      }
    }

    function ZD(OO, DO) {
      DO.position = OO.translation ? zD.k.FromArray(OO.translation) : zD.k.Zero(), DO.rotationQuaternion = OO.rotation ? zD.g.FromArray(OO.rotation) : zD.g.Identity(), DO.yL = OO.scale ? zD.k.FromArray(OO.scale) : zD.k.One()
    }
    class KD {
      constructor(OO, DO) {
        if (this.TO = OO, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, DO) {
          const DO = OO.Dp(),
            MO = OO.mG.add((() => {
              this.dispose()
            })),
            TO = DO.wMO.add((() => {
              for (const OO of [...this.geometries, ...this.meshes, ...this.textures]) OO._rebuild()
            }));
          this.release = () => {
            OO.mG.remove(MO), DO.wMO.remove(TO)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const OO of this.meshes) this.TO.KMO(OO);
          for (const OO of this.materials) this.TO.addMaterial(OO);
          for (const OO of this.geometries) this.TO.addGeometry(OO);
          for (const OO of this.transformNodes) this.TO.addTransformNode(OO);
          for (const OO of this.textures) this.TO.addTexture(OO)
        }
      }
      dispose() {
        var OO;
        for (const DO of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const OO of DO.slice()) OO.dispose();
          DO.length = 0
        }
        null === (OO = this.release) || void 0 === OO || OO.call(this), this.release = null
      }
    }
    class UD {
      constructor(OO, DO, MO, TO, SO, HO, IO) {
        this.asset = OO, this.TO = DO, this.tree = MO, this.geometryData = SO, this.materials = HO, this.lite = IO, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = TO ? MO : null
      }
      create(OO) {
        if (this.lite) return OO();
        const DO = this.TO;
        DO._blockEntityCollection = !!this.container;
        try {
          const DO = OO();
          return this.container && (DO._parentContainer = this.container), DO
        } finally {
          DO._blockEntityCollection = !1
        }
      }
      node(OO, DO) {
        return this.create((() => this.lite ? DO ? (0, ED.e)(this.lite, OO) : (0, ED.m)(this.lite, OO) : DO ? new((0, HD.e)().Mesh)(OO, this.TO) : new((0, HD.e)().TransformNode)(OO, this.TO)))
      }
      async load() {
        var OO;
        this.asset.model.json.nodes && this.createRoot();
        const DO = this.lite ? null : this.TO,
          MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.blockMaterialDirtyMechanism) && void 0 !== OO && OO;
        let TO;
        DO && (DO.blockMaterialDirtyMechanism = !0);
        try {
          TO = this.loadScene()
        } finally {
          null === DO || void 0 === DO || DO._forceBlockMaterialDirtyMechanism(MO)
        }
        await TO;
        const {
          root: SO,
          tree: HO
        } = this;
        SO && (SO.eZ(!0), HO.meshes.push(SO), HO.rootNodes.push(SO));
        for (const uO of this.asset.model.nodes) {
          const OO = this.nodeObjects.get(uO.index);
          OO && ["TransformNode", "LiteNode"].includes(OO.getClassName()) && HO.transformNodes.push(OO);
          for (const DO of null !== (IO = this.nodePrimitives.get(uO.index)) && void 0 !== IO ? IO : []) {
            var IO;
            HO.meshes.push(DO);
            const OO = DO.geometry;
            OO && !HO.geometries.includes(OO) && HO.geometries.push(OO)
          }
        }
      }
      createRoot() {
        const OO = this.node("__root__", !0);
        this.root = OO, OO.eZ(!1), this.TO.useRightHandedSystem || ZD(oO, OO)
      }
      loadScene() {
        const OO = [];
        for (const DO of this.asset.model.rootNodes) OO.push(this.loadNode(this.asset.model.nodes[DO], (OO => {
          OO.parent = this.root
        })));
        return OO.push(Promise.resolve()), Promise.all(OO).then((() => {}))
      }
      loadNode(OO, DO) {
        const MO = `/nodes/${OO.index}`,
          TO = [],
          SO = SO => {
            if (wD(SO, MO), ZD(OO, SO), OO.hasCamera && !this.TO.useRightHandedSystem) {
              const {
                yL: OO
              } = SO;
              OO.set(-1, OO.y, OO.z)
            }
            for (const DO of OO.children) TO.push(this.loadNode(this.asset.model.nodes[DO], (OO => {
              OO.parent = SO
            })));
            (MO => {
              CD(MO, OO.extras), DO(MO)
            })(SO)
          };
        if (null === OO.mesh) {
          const DO = this.node(tO(OO), !1);
          this.nodeObjects.set(OO.index, DO), SO(DO)
        } else {
          const DO = this.asset.model.meshes[OO.mesh];
          TO.push(this.loadMesh(`/meshes/${DO.index}`, OO, DO, SO))
        }
        return Promise.all(TO).then((() => {
          for (const MO of null !== (DO = this.nodePrimitives.get(OO.index)) && void 0 !== DO ? DO : []) {
            var DO;
            aD(MO)
          }
          return this.nodeObjects.get(OO.index)
        }))
      }
      loadMesh(OO, DO, MO, TO) {
        const SO = [],
          HO = tO(DO);
        if (1 === MO.primitives.length) {
          const TO = MO.primitives[0];
          SO.push(this.loadPrimitive(`${OO}/primitives/${TO.index}`, HO, TO, (OO => {
            this.nodeObjects.set(DO.index, OO), this.nodePrimitives.set(DO.index, [OO])
          })))
        } else {
          const TO = this.node(HO, !1);
          this.nodeObjects.set(DO.index, TO);
          const IO = [];
          this.nodePrimitives.set(DO.index, IO);
          for (const DO of MO.primitives) SO.push(this.loadPrimitive(`${OO}/primitives/${DO.index}`, `${HO}_primitive${DO.index}`, DO, (OO => {
            OO.parent = TO, IO.push(OO)
          })))
        }
        const IO = this.nodeObjects.get(DO.index);
        return TO(IO), Promise.all(SO).then((() => IO))
      }
      loadPrimitive(OO, DO, MO, TO) {
        const SO = [],
          HO = this.node(DO, !0);
        if (HO.sideOrientation = this.TO.useRightHandedSystem ? PD.d.CounterClockWiseSideOrientation : PD.d.ClockWiseSideOrientation, SO.push(this.geometryData.load(OO, MO, HO).then((OO => {
            if ((0, ID.h)(HO)) {
              var DO, MO;
              const TO = OO;
              HO.replaceModel(TO, Int32Array.of(0, null !== (DO = null === (MO = TO.indexData) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : TO.vertexCount, 0, TO.vertexCount))
            } else this.create((() => (OO.applyToMesh(HO), OO)))
          }))), this.materials) {
          const OO = 0 === MO.mode ? PD.d.PointListDrawMode : PD.d.TriangleFillMode,
            DO = null === MO.material ? null : this.asset.model.materials[MO.material];
          SO.push(this.loadMaterial(DO, OO, (OO => {
            HO.material = OO
          })))
        }
        return wD(HO, OO), TO(HO), Promise.all(SO).then((() => HO))
      }
      loadMaterial(OO, DO, MO) {
        var TO;
        const SO = `${null!==(TO=null===OO||void 0===OO?void 0:OO.index)&&void 0!==TO?TO:"default"}:${DO}`;
        let HO = this.materialData.get(SO);
        return HO || (HO = this.createMaterial(OO, DO), this.materialData.set(SO, HO)), MO(HO.material), HO.promise
      }
      createMaterial(OO, DO) {
        const MO = OO ? OO.name || `material${OO.index}` : "__GLTFLoader._default",
          {
            style: TO,
            unlit: SO
          } = this.materials;
        let HO;
        const IO = this.create((() => {
          const IO = (0, pD.f)({
            name: MO,
            TO: this.TO,
            sets: {
              ...(0, uD.c)(this.asset, OO, TO, SO),
              fillMode: DO
            },
            unrendered: !0
          });
          return HO = IO.model, IO.mirror
        }));
        let uO = Promise.resolve();
        if (OO) {
          const DO = `/materials/${OO.index}`,
            TO = HO.diffuseTexture;
          if (TO && !TO.mirror) uO = new Promise((OO => setTimeout(OO)));
          else if (TO) {
            const SO = TO.mirror;
            SO._parentContainer = this.container, SO.name = `${MO} (Base Color)`, wD(SO, `${DO}${OO.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(SO), uO = (0, xD.m)(TO)
          }
          CD(IO, OO.extras), wD(IO, DO)
        }
        return this.tree.materials.push(IO), {
          material: IO,
          promise: uO
        }
      }
    }

    function sD() {
      gD.h.dracoDecodes = KO.decodes, gD.h.dracoWorkersStarted = KO.workersStarted, gD.h.dracoMostWorkers = KO.mostWorkers
    }
    async function AD(OO, DO, MO, SO, HO) {
      try {
        return await async function(OO, DO, MO, SO, HO, IO) {
          var uO;
          let kO;
          const aO = null === (uO = (0, XD.f)()) || void 0 === uO ? void 0 : uO.YL,
            QO = null !== aO && void 0 !== aO && aO.yR && DO === aO.iG() ? aO : null,
            LO = HO && !QO;
          return await SD(OO, DO, MO, SO, TO.d, (OO => (kO = new KD(DO, LO), new UD(OO, DO, kO, LO, new QD(DO, SO), IO, QO).load())), !HO), kO
        }(OO, DO, MO, eO, SO, HO)
      } finally {
        sD()
      }
    }
    async function RD(OO, DO, MO, SO) {
      try {
        return await SD(OO, DO, MO, eO, TO.d, (OO => SO(OO, new QD(DO, eO))))
      } finally {
        sD()
      }
    }
    LD = uO, XO || (XO = {
      scriptUrl: new URL(LD.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(LD.wasmBinaryUrl, location.href).href
    })
  },
  41154: OO => {
    OO.exports = function(OO, DO, MO, TO) {
      var SO = self || window;
      try {
        try {
          var HO;
          try {
            HO = new SO.Blob([OO])
          } catch (aO) {
            (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
          }
          var IO = SO.URL || SO.webkitURL,
            uO = IO.createObjectURL(HO),
            kO = new SO[DO](uO, MO);
          return IO.revokeObjectURL(uO), kO
        } catch (aO) {
          return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
        }
      } catch (aO) {
        if (!TO) throw Error("Inline worker is not supported");
        return new SO[DO](TO, MO)
      }
    }
  },
  66332: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  66324: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);