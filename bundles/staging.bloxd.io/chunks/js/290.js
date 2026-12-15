export const id = 290;
export const ids = [290];
export const modules = {
  65016: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      loadGlbAsset: () => vy,
      loadGlbTree: () => Zy
    });
    var kO = EO(42268),
      LO = EO(741),
      zO = EO(1365);

    function nO(OO) {
      return (0, LO.isThroughDiscordProxy)() ? `https://${zO.e.discordDomain}/${OO.href}` : OO.href
    }
    const dO = {
      scriptUrl: nO(new EO.U(EO(65024))),
      wasmBinaryUrl: nO(new EO.U(EO(65029)))
    };
    var BO = EO(3174),
      HO = EO(40432),
      QO = EO.n(HO);

    function hO() {
      return QO()('(()=>{class OO extends Error{}function yO(yO,EO){const kO=yO._malloc(EO);if(0===kO)throw new OO(`Draco: the decoder\'s heap refused ${EO} bytes`);return kO}function EO(EO,kO,LO,zO){let nO=null,dO=null,BO=null;try{nO=new EO.Decoder,dO=new EO.DecoderBuffer,dO.Init(kO,kO.byteLength);let HO=0;const QO=nO.GetEncodedGeometryType(dO);if(QO===EO.TRIANGULAR_MESH){const yO=new EO.Mesh;BO=yO;const kO=nO.DecodeBufferToMesh(dO,yO);if(!kO.ok()||0===yO.ptr)throw new OO(kO.error_msg());HO=3*yO.num_faces()}else{if(QO!==EO.POINT_CLOUD)throw new OO(`Draco: Cannot decode invalid geometry type ${QO}`);{const yO=new EO.PointCloud;BO=yO;const kO=nO.DecodeBufferToPointCloud(dO,yO);if(!kO.ok()||!yO.ptr)throw new OO(kO.error_msg())}}const hO=BO.num_points();if(hO!==zO.vertices||HO!==zO.indices)throw new OO(`Draco: decoded ${hO} vertices and ${HO} indices, the accessors declare ${zO.vertices} and ${zO.indices}`);const VO=function(OO){return{[OO.DT_FLOAT32]:Float32Array,[OO.DT_INT8]:Int8Array,[OO.DT_INT16]:Int16Array,[OO.DT_INT32]:Int32Array,[OO.DT_UINT8]:Uint8Array,[OO.DT_UINT16]:Uint16Array,[OO.DT_UINT32]:Uint32Array}}(EO),tO=[];for(const yO of Object.keys(LO)){const EO=LO[yO],kO=zO.components[yO],dO=nO.GetAttributeByUniqueId(BO,EO);if(!dO||0===dO.ptr)throw new OO(`Draco: no attribute with id ${EO} (${yO})`);const HO=dO.data_type();if(!VO[HO])throw new OO(`Draco: Cannot decode invalid data type ${HO}`);if(dO.num_components()!==kO)throw new OO(`Draco: ${yO} decodes to ${dO.num_components()} components, its accessor declares ${kO}`);tO.push([yO,dO,VO[HO]])}let gO=null;if(QO===EO.TRIANGULAR_MESH){const OO=4*HO,kO=yO(EO,OO);try{nO.GetTrianglesUInt32Array(BO,OO,kO),gO=new Uint32Array(HO),gO.set(new Uint32Array(EO.HEAPF32.buffer,kO,HO))}finally{EO._free(kO)}}const wO=[];for(const[OO,kO,LO]of tO){const zO=kO.num_components(),dO=hO*zO,HO=dO*LO.BYTES_PER_ELEMENT,QO=yO(EO,HO);try{nO.GetAttributeDataArrayForAllPoints(BO,kO,kO.data_type(),HO,QO),wO.push({kind:OO,data:new LO(EO.HEAPF32.buffer,QO,dO).slice(),size:zO,byteOffset:kO.byte_offset(),byteStride:kO.byte_stride(),normalized:kO.normalized()})}finally{EO._free(QO)}}return{indices:gO,attributes:wO,totalVertices:hO}}finally{BO&&EO.destroy(BO),dO&&EO.destroy(dO),nO&&EO.destroy(nO)}}const kO=self;let LO=null;self.onmessage=OO=>{let{data:yO}=OO;if("init"===yO.id){try{importScripts(yO.url),LO=DracoDecoderModule({wasmBinary:yO.wasmBinary}),kO.postMessage({id:"initDone"})}catch(HO){kO.postMessage({id:"initError",message:HO instanceof Error?HO.message:String(HO)})}return}const{seq:zO,data:nO,attributeIds:dO,expected:BO}=yO;LO?LO.then((OO=>{try{const yO=EO(OO,nO,dO,BO),LO=yO.attributes.map((OO=>OO.data.buffer));yO.indices&&LO.push(yO.indices.buffer),kO.postMessage({id:"decoded",seq:zO,...yO},LO)}catch(HO){kO.postMessage({id:"decodeError",seq:zO,message:HO instanceof Error?HO.message:String(HO)})}}),(OO=>{kO.postMessage({id:"decodeError",seq:zO,message:OO instanceof Error?OO.message:String(OO)})})):kO.postMessage({id:"decodeError",seq:zO,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, EO.p + "dracoDecode.worker.c53d4311.worker.js")
    }
    var VO = EO(92),
      tO = EO(6368),
      gO = EO(910);
    const wO = 2;
    const bO = 1e3;
    let DO = null,
      UO = null;
    const RO = [],
      KO = [];
    let cO = 0;
    const FO = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let fO = null;

    function GO() {
      if (!DO) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: OO,
        wasmBinaryUrl: yO
      } = DO;
      return UO ??= (0, BO.z)(yO), UO.catch((() => {
        UO = null
      })), FO.workersStarted++, Promise.all([UO, (0, gO.l)()]).then((yO => {
        let [EO] = yO;
        return new Promise(((yO, kO) => {
          const LO = new hO;
          LO.onerror = OO => {
            LO.onmessage = null, LO.onerror = null, LO.terminate(), kO(new Error("Draco: the decode worker failed to start" + (OO.message ? `: ${OO.message}` : " (its script did not load)")))
          }, LO.onmessage = OO => {
            let {
              data: EO
            } = OO;
            LO.onmessage = null, LO.onerror = null, "initDone" === EO.id ? yO(LO) : (LO.terminate(), kO(new Error(`Draco: ${"initError"===EO.id?EO.message:"the worker did not start"}`)))
          };
          const zO = EO.slice().buffer,
            nO = {
              id: "init",
              url: OO,
              wasmBinary: zO
            };
          LO.postMessage(nO, [zO])
        }))
      }))
    }

    function ZO(OO) {
      const yO = RO.indexOf(OO); - 1 !== yO && RO.splice(yO, 1);
      const EO = KO.shift();
      EO && JO(EO)
    }

    function vO(OO, yO) {
      OO.busy = !0, OO.releaseTimer && (clearTimeout(OO.releaseTimer), OO.releaseTimer = null);
      OO.worker.then((EO => {
        const kO = cO++;
        EO.onmessage = LO => {
          let {
            data: zO
          } = LO;
          if (("decoded" === zO.id || "decodeError" === zO.id) && zO.seq === kO) {
            if (EO.onmessage = null, EO.onerror = null, "decoded" === zO.id) return FO.decodes++, yO.resolve({
              indices: zO.indices,
              attributes: zO.attributes,
              totalVertices: zO.totalVertices
            }), void(() => {
              const yO = KO.shift();
              yO ? vO(OO, yO) : (OO.busy = !1, OO.releaseTimer = setTimeout((() => {
                const yO = RO.indexOf(OO); - 1 !== yO && RO.splice(yO, 1), OO.worker.then((OO => {
                  OO.terminate()
                }))
              }), bO))
            })();
            EO.terminate(), yO.reject(new Error(zO.message)), ZO(OO)
          }
        }, EO.onerror = kO => {
          EO.onmessage = null, EO.onerror = null, EO.terminate(), yO.reject(new Error(`Draco: the decode worker failed: ${kO.message}`)), ZO(OO)
        };
        const LO = {
          id: "decode",
          seq: kO,
          data: yO.data,
          attributeIds: yO.attributeIds,
          expected: yO.expected
        };
        EO.postMessage(LO, [yO.data.buffer])
      }), (EO => {
        yO.reject(EO instanceof Error ? EO : new Error(String(EO))), ZO(OO)
      }))
    }

    function JO(OO) {
      const yO = RO.find((OO => !OO.busy));
      if (yO) vO(yO, OO);
      else {
        if (fO ??= (0, tO.f)() ? 1 : function(OO, yO) {
            const EO = OO ? Math.max(1, Math.min(Math.floor(.5 * OO), 4)) : 1;
            return yO ? Math.min(EO, wO) : EO
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, VO.isMobile)()), RO.length < fO) {
          const yO = {
            worker: GO(),
            busy: !0,
            releaseTimer: null
          };
          return RO.push(yO), FO.mostWorkers = Math.max(FO.mostWorkers, RO.length), void vO(yO, OO)
        }
        KO.push(OO)
      }
    }

    function pO(OO, yO, EO) {
      return new Promise(((kO, LO) => {
        JO({
          data: new Int8Array(OO.buffer, OO.byteOffset, OO.byteLength).slice(),
          attributeIds: yO,
          expected: EO,
          resolve: kO,
          reject: LO
        })
      }))
    }
    var mO = EO(43755),
      jO = EO(43767),
      sO = EO(38462),
      oO = EO(38456);
    const iO = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function lO(OO) {
      const yO = (0, oO.g)(OO.byteLength);
      if (yO) throw new sO.o(yO);
      const {
        json: EO,
        bin: kO
      } = (0, sO.C)(OO), LO = (0, oO.f)(EO, kO);
      if (LO) throw new sO.o(LO);
      try {
        return function(OO, yO) {
          var EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO;
          const DO = new Map,
            UO = EO => {
              let kO = DO.get(EO);
              if (!kO) {
                var LO;
                const zO = OO.bufferViews[EO],
                  nO = null !== (LO = zO.byteOffset) && void 0 !== LO ? LO : 0;
                kO = {
                  index: EO,
                  bytes: yO.subarray(nO, nO + zO.byteLength),
                  byteStride: zO.byteStride
                }, DO.set(EO, kO)
              }
              return kO
            },
            RO = new Map,
            KO = yO => {
              let EO = RO.get(yO);
              if (!EO) {
                var kO;
                const LO = OO.accessors[yO];
                EO = {
                  index: yO,
                  count: LO.count,
                  type: LO.type,
                  numComponents: sO.r[LO.type],
                  componentType: LO.componentType,
                  normalized: null !== (kO = LO.normalized) && void 0 !== kO && kO,
                  byteOffset: LO.byteOffset,
                  bufferView: void 0 === LO.bufferView ? null : UO(LO.bufferView),
                  min: LO.min,
                  max: LO.max
                }, RO.set(yO, EO)
              }
              return EO
            },
            cO = null !== (EO = null === (kO = OO.extensionsUsed) || void 0 === kO ? void 0 : kO.includes("KHR_draco_mesh_compression")) && void 0 !== EO && EO,
            FO = (null !== (LO = OO.meshes) && void 0 !== LO ? LO : []).map(((yO, EO) => {
              const kO = yO.primitives.map(((yO, EO) => {
                var kO, LO, zO;
                const nO = cO ? null === (kO = yO.extensions) || void 0 === kO ? void 0 : kO.KHR_draco_mesh_compression : void 0;
                let dO = null;
                const BO = [];
                if (nO) {
                  const EO = {
                    vertices: OO.accessors[yO.attributes.POSITION].count,
                    indices: void 0 === yO.indices ? 0 : OO.accessors[yO.indices].count,
                    components: {}
                  };
                  dO = {
                    bufferView: UO(nO.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: EO
                  };
                  for (const [kO, LO] of sO.g) {
                    const zO = nO.attributes[kO];
                    if (void 0 === zO) continue;
                    dO.attributeIds[LO] = zO;
                    const BO = yO.attributes[kO];
                    var HO;
                    if (void 0 !== BO) dO.normalized[LO] = null !== (HO = OO.accessors[BO].normalized) && void 0 !== HO && HO, EO.components[LO] = sO.r[OO.accessors[BO].type]
                  }
                } else
                  for (const [OO, QO] of sO.g) {
                    const EO = yO.attributes[OO];
                    void 0 !== EO && BO.push({
                      semantic: OO,
                      kind: QO,
                      accessor: KO(EO)
                    })
                  }
                return {
                  index: EO,
                  mode: null !== (LO = yO.mode) && void 0 !== LO ? LO : 4,
                  attributes: BO,
                  indices: nO || void 0 === yO.indices ? null : KO(yO.indices),
                  position: void 0 === yO.attributes.POSITION ? null : KO(yO.attributes.POSITION),
                  material: null !== (zO = yO.material) && void 0 !== zO ? zO : null,
                  draco: dO
                }
              }));
              return {
                index: EO,
                name: yO.name,
                primitives: kO,
                extras: yO.extras
              }
            })),
            fO = (null !== (zO = OO.nodes) && void 0 !== zO ? zO : []).map(((OO, yO) => {
              var EO, kO;
              return {
                index: yO,
                name: OO.name,
                children: null !== (EO = OO.children) && void 0 !== EO ? EO : [],
                mesh: null !== (kO = OO.mesh) && void 0 !== kO ? kO : null,
                translation: OO.translation,
                rotation: OO.rotation,
                scale: OO.scale,
                hasCamera: void 0 !== OO.camera,
                extras: OO.extras
              }
            })),
            GO = null !== (nO = null === (dO = OO.extensionsUsed) || void 0 === dO ? void 0 : dO.includes("KHR_materials_unlit")) && void 0 !== nO && nO,
            ZO = null !== (BO = null === (HO = OO.extensionsUsed) || void 0 === HO ? void 0 : HO.includes("KHR_texture_transform")) && void 0 !== BO && BO,
            vO = (null !== (QO = OO.materials) && void 0 !== QO ? QO : []).map(((OO, yO) => {
              var EO, kO, LO, zO;
              const nO = OO.pbrMetallicRoughness,
                dO = null === nO || void 0 === nO ? void 0 : nO.baseColorTexture;
              return {
                index: yO,
                name: OO.name,
                extras: OO.extras,
                unlit: GO && void 0 !== (null === (EO = OO.extensions) || void 0 === EO ? void 0 : EO.KHR_materials_unlit),
                pbr: nO ? {
                  baseColorFactor: nO.baseColorFactor,
                  metallicFactor: nO.metallicFactor,
                  roughnessFactor: nO.roughnessFactor
                } : null,
                baseColorTexture: dO ? {
                  texture: dO.index,
                  transform: ZO && (null === (kO = dO.extensions) || void 0 === kO ? void 0 : kO.KHR_texture_transform) || null
                } : null,
                emissiveFactor: OO.emissiveFactor,
                alphaMode: null !== (LO = OO.alphaMode) && void 0 !== LO ? LO : "OPAQUE",
                alphaCutoff: OO.alphaCutoff,
                doubleSided: null !== (zO = OO.doubleSided) && void 0 !== zO && zO
              }
            })),
            JO = (null !== (hO = OO.textures) && void 0 !== hO ? hO : []).map(((yO, EO) => {
              var kO, LO;
              const zO = void 0 === yO.sampler ? iO : {
                index: yO.sampler,
                ...null === (kO = OO.samplers) || void 0 === kO ? void 0 : kO[yO.sampler]
              };
              return {
                index: EO,
                sampler: {
                  index: zO.index,
                  magFilter: zO.magFilter,
                  minFilter: zO.minFilter,
                  wrapS: zO.wrapS,
                  wrapT: zO.wrapT
                },
                image: null !== (LO = yO.source) && void 0 !== LO ? LO : -1
              }
            })),
            pO = (null !== (VO = OO.images) && void 0 !== VO ? VO : []).map(((OO, yO) => ({
              index: yO,
              name: OO.name,
              mimeType: OO.mimeType,
              bufferView: UO(OO.bufferView)
            }))),
            mO = null !== (tO = (0, sO.y)(OO)) && void 0 !== tO ? tO : 0;
          return {
            json: OO,
            rootNodes: null !== (gO = null === (wO = OO.scenes) || void 0 === wO || null === (bO = wO[mO]) || void 0 === bO ? void 0 : bO.nodes) && void 0 !== gO ? gO : [],
            nodes: fO,
            meshes: FO,
            materials: vO,
            textures: JO,
            images: pO
          }
        }(EO, kO)
      } catch (zO) {
        throw zO instanceof sO.j ? zO : new sO.j(`reading the GLB failed: ${zO instanceof Error?zO.message:String(zO)}`)
      }
    }
    async function TO(OO, yO) {
      var EO, kO;
      const LO = OO.draco;
      if (!LO) throw new sO.j("not a Draco primitive");
      let zO;
      try {
        zO = await yO(LO.bufferView.bytes, LO.attributeIds, LO.expected)
      } catch (HO) {
        throw new sO.j(`Draco decoding failed: ${HO instanceof Error?HO.message:String(HO)}`)
      }
      const {
        vertices: nO,
        indices: dO,
        components: BO
      } = LO.expected;
      if (zO.totalVertices !== nO || (null !== (EO = null === (kO = zO.indices) || void 0 === kO ? void 0 : kO.length) && void 0 !== EO ? EO : 0) !== dO || zO.attributes.some((OO => OO.size !== BO[OO.kind] || OO.data.length !== nO * OO.size))) throw new sO.j("Draco decoding gave other counts than the accessors declare");
      for (const QO of zO.attributes) {
        const OO = LO.normalized[QO.kind];
        void 0 !== OO && (QO.normalized = OO)
      }
      return zO
    }
    const uO = new WeakMap;

    function qO(OO, yO) {
      var EO;
      const kO = null !== (EO = uO.get(OO)) && void 0 !== EO ? EO : yO(OO);
      return uO.set(OO, kO), kO
    }

    function xO(OO) {
      const yO = OO.bufferView,
        EO = 5125 === OO.componentType ? Uint32Array : Uint16Array,
        kO = yO.bytes.buffer,
        LO = yO.bytes.byteOffset + (OO.byteOffset || 0);
      return LO % EO.BYTES_PER_ELEMENT !== 0 ? new EO(kO.slice(LO, LO + OO.count * EO.BYTES_PER_ELEMENT), 0) : new EO(kO, LO, OO.count)
    }

    function NO(OO, yO) {
      if (OO.min && OO.max) return [new Float64Array(OO.min), new Float64Array(OO.max)];
      const EO = yO.find((OO => {
          let {
            kind: yO
          } = OO;
          return "position" === yO
        })),
        kO = EO ? (0, jO.j)(EO, OO.count) : new Float32Array(0);
      return (0, jO.u)(kO.length / 3, ((OO, yO) => kO[3 * OO + yO]))
    }

    function IO(OO) {
      const yO = OO.attributes.map((OO => {
          var yO, EO;
          let {
            kind: kO,
            accessor: LO
          } = OO;
          const {
            bufferView: zO,
            numComponents: nO
          } = LO;
          if (!zO) {
            return {
              kind: kO,
              data: qO(LO, (() => new Float32Array(nO * LO.count))),
              offset: 0,
              stride: 4 * nO,
              components: nO,
              glType: 5126,
              isNormalized: !1
            }
          }
          const dO = null !== (yO = zO.byteStride) && void 0 !== yO ? yO : nO * sO.b[LO.componentType];
          return {
            kind: kO,
            data: zO.bytes,
            offset: null !== (EO = LO.byteOffset) && void 0 !== EO ? EO : 0,
            stride: dO,
            components: nO,
            glType: LO.componentType,
            isNormalized: LO.normalized
          }
        })),
        EO = OO.indices,
        kO = EO && qO(EO, xO),
        LO = OO.position;
      return new jO.h(yO, kO, LO.count, ...NO(LO, yO))
    }
    const YO = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function XO(OO, yO) {
      const EO = yO.attributes.map((OO => {
        let {
          kind: yO,
          data: EO,
          size: kO,
          byteOffset: LO,
          byteStride: zO,
          normalized: nO
        } = OO;
        return {
          kind: yO,
          data: EO,
          offset: LO,
          stride: zO,
          components: kO,
          glType: 5120 + YO.indexOf(EO.constructor),
          isNormalized: nO
        }
      }));
      return new jO.h(EO, yO.indices, yO.totalVertices, ...NO(OO.position, EO))
    }

    function aO(OO) {
      const yO = OO.lastIndexOf("/");
      return yO < 0 ? OO : OO.substring(yO + 1)
    }

    function CO(OO) {
      const yO = OO.lastIndexOf("/");
      return yO < 0 ? "" : OO.substring(0, yO + 1)
    }

    function PO(OO) {
      return OO.name || `node${OO.index}`
    }
    const rO = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      WO = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      AO = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function eO(OO) {
      var yO, EO, kO, LO;
      const zO = null !== (yO = OO.minFilter) && void 0 !== yO ? yO : 9987;
      return 9729 === (null !== (EO = OO.magFilter) && void 0 !== EO ? EO : 9729) ? null !== (kO = WO[zO]) && void 0 !== kO ? kO : 3 : null !== (LO = AO[zO]) && void 0 !== LO ? LO : 4
    }
    const SO = {
      33071: 0,
      33648: 2
    };

    function MO(OO) {
      var yO;
      return null !== (yO = SO[null !== OO && void 0 !== OO ? OO : 10497]) && void 0 !== yO ? yO : 1
    }

    function Oy(OO) {
      return 9728 === OO.minFilter || 9729 === OO.minFilter
    }

    function yy(OO) {
      var yO, EO, kO;
      const LO = Float64Array.from(null !== (yO = OO.scale) && void 0 !== yO ? yO : [1, 1, 1]);
      return OO.hasCamera && (LO[0] = -1), {
        translation: Float64Array.from(null !== (EO = OO.translation) && void 0 !== EO ? EO : [0, 0, 0]),
        rotation: Float64Array.from(null !== (kO = OO.rotation) && void 0 !== kO ? kO : [0, 0, 0, 1]),
        scale: LO
      }
    }

    function Ey(OO, yO) {
      let {
        translation: EO,
        rotation: kO,
        scale: LO
      } = OO;
      const zO = new Float32Array(16);
      return (0, mO.d)(LO, 0, kO, 0, EO, 0, zO), yO && (0, mO.m)(zO, yO, 0, zO), zO
    }
    class ky {
      constructor(OO, yO, EO, kO) {
        this.model = OO, this.decode = yO, this.fileInfo = EO, this.uniqueRootUrl = kO, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const LO = new Set,
          zO = (yO, EO) => {
            const kO = OO.nodes[yO];
            if (this.parents.has(kO)) throw new sO.j(`/nodes/${yO}: Invalid recursive node hierarchy`);
            this.parents.set(kO, EO);
            const nO = null === kO.mesh ? [] : OO.meshes[kO.mesh].primitives,
              dO = nO.map((OO => {
                const yO = nO.length > 1;
                return {
                  name: yO ? `${PO(kO)}_primitive${OO.index}` : PO(kO),
                  node: kO,
                  primitive: OO,
                  part: yO,
                  geometry: null
                }
              }));
            this.uses.set(kO, dO);
            const BO = null !== kO.mesh && LO.has(kO.mesh);
            LO.add(kO.mesh), this.own.set(kO, BO ? [] : dO);
            for (const OO of kO.children) zO(OO, kO)
          };
        for (const nO of OO.rootNodes) zO(nO, null);
        this.primitives = OO.nodes.flatMap((OO => {
          var yO;
          return null !== (yO = this.own.get(OO)) && void 0 !== yO ? yO : []
        }))
      }
      decodeGeometries() {
        const OO = new Map;
        return Promise.all(this.primitives.map((async yO => {
          const {
            primitive: EO
          } = yO, kO = EO.draco;
          let LO = kO ? OO.get(kO.bufferView.index) : Promise.resolve(IO(EO));
          LO || (LO = TO(EO, this.decode).then((OO => XO(EO, OO))), OO.set(kO.bufferView.index, LO)), yO.geometry = await LO
        })))
      }
      parentOf(OO) {
        var yO;
        return null !== (yO = this.parents.get(OO)) && void 0 !== yO ? yO : null
      }
      meshesUnder(OO) {
        const yO = this.model.nodes.filter((OO => this.uses.has(OO)));
        for (const kO of yO) {
          const yO = this.uses.get(kO),
            EO = yO.find((yO => yO.name === OO));
          if (EO) return 1 === yO.length ? this.subtree(kO) : this.own.get(kO).includes(EO) ? [EO] : []
        }
        const EO = yO.find((yO => 1 !== this.uses.get(yO).length && PO(yO) === OO));
        return EO ? this.subtree(EO) : null
      }
      subtree(OO) {
        return [...this.own.get(OO), ...OO.children.flatMap((OO => this.subtree(this.model.nodes[OO])))]
      }
      worldMatrix(OO, yO, EO) {
        let kO = Ey(yy(yO ? rO : {}), null);
        const LO = [];
        for (let nO = OO.part ? OO.node : this.parentOf(OO.node); nO; nO = this.parentOf(nO)) LO.unshift(nO);
        for (const nO of LO) kO = Ey(yy(nO), kO);
        const zO = yy(OO.part ? {} : OO.node);
        return void 0 !== EO && zO.scale.fill(EO), Ey(zO, kO)
      }
      floats(OO) {
        const {
          vertexAttributes: yO,
          vertexCount: EO
        } = OO.geometry;
        return new Map(yO.map((OO => [OO.kind, (0, jO.j)(OO, EO)])))
      }
      imageUrl(OO) {
        return function(OO, yO, EO) {
          let {
            name: kO
          } = yO;
          return `data:${OO}${kO}#image${EO}`
        }(this.uniqueRootUrl, this.fileInfo, OO)
      }
      textureDesc(OO, yO) {
        var EO;
        let {
          texture: kO,
          transform: LO
        } = OO;
        const {
          sampler: zO,
          image: nO
        } = this.model.textures[kO], {
          bufferView: dO,
          mimeType: BO,
          name: HO
        } = this.model.images[nO], QO = LO && {
          ...LO.offset ? {
            uOffset: LO.offset[0],
            vOffset: LO.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...LO.rotation ? {
            wAng: -LO.rotation
          } : {},
          ...LO.scale ? {
            uScale: LO.scale[0],
            vScale: LO.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(nO),
          noMipmap: Oy(zO),
          invertY: !1,
          samplingMode: eO(zO),
          data: {
            bytes: dO.bytes,
            mimeType: BO,
            label: HO,
            context: `/textures/${kO}`
          },
          sets: {
            wrapU: MO(zO.wrapS),
            wrapV: MO(zO.wrapT),
            ...QO,
            coordinatesIndex: null !== (EO = null === LO || void 0 === LO ? void 0 : LO.texCoord) && void 0 !== EO ? EO : 0,
            hasAlpha: yO
          }
        }
      }
    }
    async function Ly(OO, yO, EO, kO, LO, zO) {
      let nO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const dO = function(OO, yO, EO) {
          return "string" !== typeof yO ? {
            url: "",
            rootUrl: OO,
            name: EO()
          } : yO ? yO.startsWith("data:") ? {
            url: yO,
            rootUrl: OO,
            name: ""
          } : OO ? {
            url: OO + yO,
            rootUrl: OO,
            name: yO
          } : {
            url: yO,
            rootUrl: CO(yO),
            name: aO(yO)
          } : {
            url: OO,
            rootUrl: CO(OO),
            name: aO(OO)
          }
        }(EO, OO, LO),
        BO = {};
      yO.addPendingData(BO);
      try {
        const EO = lO(await async function(OO, yO) {
            return "string" !== typeof yO ? yO : OO.url.startsWith("data:") ? (0, sO.s)(OO.url) : await (0, sO.w)(OO.url)
          }(dO, OO)),
          BO = new ky(EO, kO, dO, function(OO, yO) {
            let {
              rootUrl: EO,
              name: kO
            } = OO;
            return !EO.startsWith("file:") && kO ? EO : `${EO}${yO()}/`
          }(dO, LO));
        return await zO(BO), yO.importedMeshesFiles && (yO.loadingPluginName = "Kx", nO && yO.importedMeshesFiles.push(dO.url)), BO
      } finally {
        yO.removePendingData(BO)
      }
    }
    var zy = EO(43801),
      ny = EO(43730),
      dy = EO(44070);

    function By(OO) {
      if (null === OO || void 0 === OO || !OO.min || !OO.max) return null;
      const [yO, EO, kO] = OO.min, [LO, zO, nO] = OO.max, {
        BoundingInfo: dO,
        mG: BO
      } = (0, zy.c)();
      return new dO(new BO(yO, EO, kO), new BO(LO, zO, nO))
    }

    function Hy(OO) {
      (0, ny.d)(OO) || (OO.geometry && OO.geometry.useBoundingInfoFromGeometry ? OO._updateBoundingInfo() : OO.refreshBoundingInfo(!0, !0))
    }
    class Qy {
      constructor(OO, yO) {
        this.TO = OO, this.decode = yO, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(OO) {
        let yO = this.viewData.get(OO.index);
        return yO || (yO = this.bufferData.then((() => OO.bytes)), this.viewData.set(OO.index, yO)), yO
      }
      viewBuffer(OO) {
        let yO = this.viewBuffers.get(OO.index);
        return yO || (yO = this.viewBytes(OO).then((OO => new((0, zy.c)().Hh)(this.TO.IU(), OO, !1))), this.viewBuffers.set(OO.index, yO)), yO
      }
      vertexBuffer(OO, yO) {
        const {
          kind: EO,
          data: kO
        } = yO, LO = `${OO.index}:${EO}`;
        let zO = this.vertexBuffers.get(LO);
        if (!zO) {
          const nO = OO.bufferView;
          zO = nO ? this.viewBuffer(nO).then((OO => this.layoutVertexBuffer(OO, yO))) : Promise.resolve(kO).then((OO => new((0, zy.c)().VertexBuffer)(this.TO.IU(), OO, EO, !1))), this.vertexBuffers.set(LO, zO)
        }
        return zO
      }
      layoutVertexBuffer(OO, yO) {
        let {
          kind: EO,
          offset: kO,
          stride: LO,
          components: zO,
          glType: nO,
          isNormalized: dO
        } = yO;
        const BO = this.TO.IU();
        return new((0, zy.c)().VertexBuffer)(BO, OO, EO, !1, void 0, LO, void 0, kO, zO, nO, dO, !0, void 0, !0)
      }
      load(OO, yO, EO) {
        const kO = (0, ny.d)(EO),
          LO = OO => {
            kO || (EO._delayInfo = EO._delayInfo || [], -1 === EO._delayInfo.indexOf(OO) && EO._delayInfo.push(OO))
          },
          zO = yO.draco;
        if (zO) {
          for (const OO in zO.attributeIds) LO(OO);
          let nO = this.dracoGeometry.get(zO.bufferView.index);
          return nO || (nO = this.viewBytes(zO.bufferView).then((async () => {
            let LO;
            try {
              LO = await TO(yO, this.decode)
            } catch (BO) {
              throw new sO.j(`${OO}: ${BO instanceof Error?BO.message:String(BO)}`)
            }
            const zO = XO(yO, LO);
            if (kO) return zO;
            const nO = By(yO.position),
              dO = new((0, zy.c)().MirroredGeometry)(EO.name, this.TO);
            nO && (dO._boundingInfo = nO, dO.useBoundingInfoFromGeometry = !0), zO.indexData && dO.setIndices(zO.indexData);
            for (const OO of zO.vertexAttributes) dO.setVerticesBuffer(this.layoutVertexBuffer(OO.data, OO), zO.vertexCount);
            return dO.link(zO), dO
          })), this.dracoGeometry.set(zO.bufferView.index, nO)), nO
        }
        const nO = [],
          dO = IO(yO);
        if (kO) return EO.isUnIndexed = !dO.indexData, EO.hasVertexAlpha = (0, dy.d)(yO), Promise.resolve(dO);
        const BO = new((0, zy.c)().MirroredGeometry)(EO.name, this.TO),
          {
            indexData: HO
          } = dO;
        HO ? nO.push(this.viewBytes(yO.indices.bufferView).then((() => {
          BO.setIndices(HO)
        }))) : EO.isUnIndexed = !0;
        for (const [QO, {
            kind: hO,
            accessor: VO
          }] of yO.attributes.entries()) LO(hO), nO.push(this.vertexBuffer(VO, dO.vertexAttributes[QO]).then((OO => {
          if ("position" === OO.getKind()) {
            const OO = By(VO);
            OO && (BO._boundingInfo = OO, BO.useBoundingInfoFromGeometry = !0)
          }
          BO.setVerticesBuffer(OO, dO.vertexCount)
        })));
        return (0, dy.d)(yO) && (EO.hasVertexAlpha = !0), Promise.all(nO).then((() => (BO.link(dO), BO)))
      }
    }
    var hy, Vy = EO(43666),
      ty = EO(42652),
      gy = EO(43987),
      wy = EO(43589),
      by = EO(43641),
      Dy = EO(3154),
      Uy = EO(43620);

    function Ry(OO, yO) {
      OO.metadata = OO.metadata || {};
      const EO = OO._internalMetadata = OO._internalMetadata || {},
        kO = EO.Kx = EO.Kx || {};
      (kO.pointers = kO.pointers || []).push(yO)
    }

    function Ky(OO, yO) {
      if (yO && Object.keys(yO).length > 0) {
        const EO = OO.metadata = OO.metadata || {};
        (EO.Kx = EO.Kx || {}).extras = yO
      }
    }

    function cy(OO, yO) {
      yO.position = OO.translation ? ty.m.FromArray(OO.translation) : ty.m.Zero(), yO.rotationQuaternion = OO.rotation ? ty.f.FromArray(OO.rotation) : ty.f.Identity(), yO.ih = OO.scale ? ty.m.FromArray(OO.scale) : ty.m.One()
    }
    class Fy {
      constructor(OO, yO) {
        if (this.TO = OO, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, yO) {
          const yO = OO.IU(),
            EO = OO.T_.add((() => {
              this.dispose()
            })),
            kO = yO.aEO.add((() => {
              for (const OO of [...this.geometries, ...this.meshes, ...this.textures]) OO._rebuild()
            }));
          this.release = () => {
            OO.T_.remove(EO), yO.aEO.remove(kO)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const OO of this.meshes) this.TO.rEO(OO);
          for (const OO of this.materials) this.TO.addMaterial(OO);
          for (const OO of this.geometries) this.TO.addGeometry(OO);
          for (const OO of this.transformNodes) this.TO.addTransformNode(OO);
          for (const OO of this.textures) this.TO.addTexture(OO)
        }
      }
      dispose() {
        var OO;
        for (const yO of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const OO of yO.slice()) OO.dispose();
          yO.length = 0
        }
        null === (OO = this.release) || void 0 === OO || OO.call(this), this.release = null
      }
    }
    class fy {
      constructor(OO, yO, EO, kO, LO, zO, nO) {
        this.asset = OO, this.TO = yO, this.tree = EO, this.geometryData = LO, this.materials = zO, this.lite = nO, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = kO ? EO : null
      }
      create(OO) {
        if (this.lite) return OO();
        const yO = this.TO;
        yO._blockEntityCollection = !!this.container;
        try {
          const yO = OO();
          return this.container && (yO._parentContainer = this.container), yO
        } finally {
          yO._blockEntityCollection = !1
        }
      }
      node(OO, yO) {
        return this.create((() => this.lite ? yO ? (0, gy.c)(this.lite, OO) : (0, gy.k)(this.lite, OO) : yO ? new((0, zy.c)().Mesh)(OO, this.TO) : new((0, zy.c)().TransformNode)(OO, this.TO)))
      }
      async load() {
        var OO;
        this.asset.model.json.nodes && this.createRoot();
        const yO = this.lite ? null : this.TO,
          EO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.blockMaterialDirtyMechanism) && void 0 !== OO && OO;
        let kO;
        yO && (yO.blockMaterialDirtyMechanism = !0);
        try {
          kO = this.loadScene()
        } finally {
          null === yO || void 0 === yO || yO._forceBlockMaterialDirtyMechanism(EO)
        }
        await kO;
        const {
          root: LO,
          tree: zO
        } = this;
        LO && (LO.JF(!0), zO.meshes.push(LO), zO.rootNodes.push(LO));
        for (const dO of this.asset.model.nodes) {
          const OO = this.nodeObjects.get(dO.index);
          OO && ["TransformNode", "LiteNode"].includes(OO.getClassName()) && zO.transformNodes.push(OO);
          for (const yO of null !== (nO = this.nodePrimitives.get(dO.index)) && void 0 !== nO ? nO : []) {
            var nO;
            zO.meshes.push(yO);
            const OO = yO.geometry;
            OO && !zO.geometries.includes(OO) && zO.geometries.push(OO)
          }
        }
      }
      createRoot() {
        const OO = this.node("__root__", !0);
        this.root = OO, OO.JF(!1), this.TO.useRightHandedSystem || cy(rO, OO)
      }
      loadScene() {
        const OO = [];
        for (const yO of this.asset.model.rootNodes) OO.push(this.loadNode(this.asset.model.nodes[yO], (OO => {
          OO.parent = this.root
        })));
        return OO.push(Promise.resolve()), Promise.all(OO).then((() => {}))
      }
      loadNode(OO, yO) {
        const EO = `/nodes/${OO.index}`,
          kO = [],
          LO = LO => {
            if (Ry(LO, EO), cy(OO, LO), OO.hasCamera && !this.TO.useRightHandedSystem) {
              const {
                ih: OO
              } = LO;
              OO.set(-1, OO.y, OO.z)
            }
            for (const yO of OO.children) kO.push(this.loadNode(this.asset.model.nodes[yO], (OO => {
              OO.parent = LO
            })));
            (EO => {
              Ky(EO, OO.extras), yO(EO)
            })(LO)
          };
        if (null === OO.mesh) {
          const yO = this.node(PO(OO), !1);
          this.nodeObjects.set(OO.index, yO), LO(yO)
        } else {
          const yO = this.asset.model.meshes[OO.mesh];
          kO.push(this.loadMesh(`/meshes/${yO.index}`, OO, yO, LO))
        }
        return Promise.all(kO).then((() => {
          for (const EO of null !== (yO = this.nodePrimitives.get(OO.index)) && void 0 !== yO ? yO : []) {
            var yO;
            Hy(EO)
          }
          return this.nodeObjects.get(OO.index)
        }))
      }
      loadMesh(OO, yO, EO, kO) {
        const LO = [],
          zO = PO(yO);
        if (1 === EO.primitives.length) {
          const kO = EO.primitives[0];
          LO.push(this.loadPrimitive(`${OO}/primitives/${kO.index}`, zO, kO, (OO => {
            this.nodeObjects.set(yO.index, OO), this.nodePrimitives.set(yO.index, [OO])
          })))
        } else {
          const kO = this.node(zO, !1);
          this.nodeObjects.set(yO.index, kO);
          const nO = [];
          this.nodePrimitives.set(yO.index, nO);
          for (const yO of EO.primitives) LO.push(this.loadPrimitive(`${OO}/primitives/${yO.index}`, `${zO}_primitive${yO.index}`, yO, (OO => {
            OO.parent = kO, nO.push(OO)
          })))
        }
        const nO = this.nodeObjects.get(yO.index);
        return kO(nO), Promise.all(LO).then((() => nO))
      }
      loadPrimitive(OO, yO, EO, kO) {
        const LO = [],
          zO = this.node(yO, !0);
        if (zO.sideOrientation = this.TO.useRightHandedSystem ? wy.b.CounterClockWiseSideOrientation : wy.b.ClockWiseSideOrientation, LO.push(this.geometryData.load(OO, EO, zO).then((OO => {
            if ((0, ny.d)(zO)) {
              var yO, EO;
              const kO = OO;
              zO.replaceModel(kO, Int32Array.of(0, null !== (yO = null === (EO = kO.indexData) || void 0 === EO ? void 0 : EO.length) && void 0 !== yO ? yO : kO.vertexCount, 0, kO.vertexCount))
            } else this.create((() => (OO.applyToMesh(zO), OO)))
          }))), this.materials) {
          const OO = 0 === EO.mode ? wy.b.PointListDrawMode : wy.b.TriangleFillMode,
            yO = null === EO.material ? null : this.asset.model.materials[EO.material];
          LO.push(this.loadMaterial(yO, OO, (OO => {
            zO.material = OO
          })))
        }
        return Ry(zO, OO), kO(zO), Promise.all(LO).then((() => zO))
      }
      loadMaterial(OO, yO, EO) {
        var kO;
        const LO = `${null!==(kO=null===OO||void 0===OO?void 0:OO.index)&&void 0!==kO?kO:"default"}:${yO}`;
        let zO = this.materialData.get(LO);
        return zO || (zO = this.createMaterial(OO, yO), this.materialData.set(LO, zO)), EO(zO.material), zO.promise
      }
      createMaterial(OO, yO) {
        const EO = OO ? OO.name || `material${OO.index}` : "__GLTFLoader._default",
          {
            style: kO,
            unlit: LO
          } = this.materials;
        let zO;
        const nO = this.create((() => {
          const nO = (0, Uy.c)({
            name: EO,
            TO: this.TO,
            sets: {
              ...(0, dy.b)(this.asset, OO, kO, LO),
              fillMode: yO
            },
            unrendered: !0
          });
          return zO = nO.model, nO.mirror
        }));
        let dO = Promise.resolve();
        if (OO) {
          const yO = `/materials/${OO.index}`,
            kO = zO.diffuseTexture;
          if (kO && !kO.mirror) dO = new Promise((OO => setTimeout(OO)));
          else if (kO) {
            const LO = kO.mirror;
            LO._parentContainer = this.container, LO.name = `${EO} (Base Color)`, Ry(LO, `${yO}${OO.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(LO), dO = (0, by.n)(kO)
          }
          Ky(nO, OO.extras), Ry(nO, yO)
        }
        return this.tree.materials.push(nO), {
          material: nO,
          promise: dO
        }
      }
    }

    function Gy() {
      Vy.f.dracoDecodes = FO.decodes, Vy.f.dracoWorkersStarted = FO.workersStarted, Vy.f.dracoMostWorkers = FO.mostWorkers
    }
    async function Zy(OO, yO, EO, LO, zO) {
      try {
        return await async function(OO, yO, EO, LO, zO, nO) {
          var dO;
          let BO;
          const HO = null === (dO = (0, Dy.h)()) || void 0 === dO ? void 0 : dO.uh,
            QO = null !== HO && void 0 !== HO && HO.QJ && yO === HO.p_() ? HO : null,
            hO = zO && !QO;
          return await Ly(OO, yO, EO, LO, kO.b, (OO => (BO = new Fy(yO, hO), new fy(OO, yO, BO, hO, new Qy(yO, LO), nO, QO).load())), !zO), BO
        }(OO, yO, EO, pO, LO, zO)
      } finally {
        Gy()
      }
    }
    async function vy(OO, yO, EO, LO) {
      try {
        return await Ly(OO, yO, EO, pO, kO.b, (OO => LO(OO, new Qy(yO, pO))))
      } finally {
        Gy()
      }
    }
    hy = dO, DO || (DO = {
      scriptUrl: new URL(hy.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(hy.wasmBinaryUrl, location.href).href
    })
  },
  40432: OO => {
    OO.exports = function(OO, yO, EO, kO) {
      var LO = self || window;
      try {
        try {
          var zO;
          try {
            zO = new LO.Blob([OO])
          } catch (HO) {
            (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
          }
          var nO = LO.URL || LO.webkitURL,
            dO = nO.createObjectURL(zO),
            BO = new LO[yO](dO, EO);
          return nO.revokeObjectURL(dO), BO
        } catch (HO) {
          return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
        }
      } catch (HO) {
        if (!kO) throw Error("Inline worker is not supported");
        return new LO[yO](kO, EO)
      }
    }
  },
  65029: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  65024: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);