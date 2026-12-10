export const id = 309;
export const ids = [309];
export const modules = {
  45495: (ss, ws, Gs) => {
    Gs.d(ws, {
      noaDevTools: () => Us
    });
    var us = Gs(41435),
      ns = Gs(41416),
      cs = Gs(2998),
      Es = Gs(2090),
      Ks = Gs(45275);

    function bs(ss) {
      const {
        Vo: ws
      } = ss, Gs = ws.engine, us = {
        width: Gs.getRenderWidth(),
        height: Gs.getRenderHeight()
      };
      return {
        canvas: Gs.getRenderingCanvas(),
        maxTextureSize: Gs.getCaps().maxTextureSize,
        Ho: () => !ss.po,
        resize: (ss, ws) => {
          Gs.setSize(ss, ws)
        },
        restoreSize: () => {
          Gs.setSize(us.width, us.height), ws.resize()
        },
        onFrameDrawn: Gs => {
          const us = () => {
            ws.YF && Gs()
          };
          return ss.on("afterRender", us), () => {
            ss.off("afterRender", us)
          }
        }
      }
    }
    var os = Gs(37145);

    function Zs(ss, ws) {
      let {
        width: os,
        height: Zs,
        colouring: Us
      } = ws;
      const Ps = "normals" === Us,
        xs = "depth" === Us;
      return new Promise((ws => {
        try {
          const qs = (0, cs.i)();
          if (qs.Vo.Mx) return "screenshot" !== ss || null !== Us ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void ws()) : void(0, Ks.g)(bs(qs), os, Zs).finally(ws);
          const ks = qs.Vo.engine,
            Qs = qs.Vo.RY(),
            Ms = os,
            ls = Zs;
          Promise.all([Promise.all([Gs.e(328), Gs.e(329), Gs.e(306)]).then((() => Gs(68203))), Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(330), Gs.e(333), Gs.e(677), Gs.e(310)]).then((() => Gs(68205))), Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(338), Gs.e(312)]).then((() => Gs(68209))), Gs.e(718).then((() => Gs(68211))), Promise.all([Gs.e(304), Gs.e(300)]).then((() => Gs(41090))), Gs.e(327).then((() => Gs(68220))), Gs.e(308).then((() => Gs(68229)))]).then((cs => {
            const {
              CreateScreenshotUsingRenderTarget: Ks
            } = cs[1], {
              ShaderMaterial: bs
            } = cs[2], {
              ShaderLanguage: os
            } = cs[3], {
              AP: Zs
            } = cs[4], {
              registerDevtoolsShader: Us
            } = cs[6], qs = os.GLSL, Cs = new Map, ms = Qs.meshes.filter((ss => ss.material));
            let gs = !1,
              rs = null;

            function Ds() {
              var ss;
              gs && (gs = !1, (0, us.f)(Qs.meshes, !1)), null === (ss = rs) || void 0 === ss || ss(), rs = null, ms.forEach((ss => {
                const ws = Cs.get(ss);
                ws && (ss.material = ws)
              }))
            }
            if (Ps) {
              const ss = [],
                ws = [];
              ms.forEach((Gs => {
                const us = Gs.name.toLowerCase(),
                  ns = Gs.P_().boundingBox.center,
                  cs = Qs.activeCamera.position.subtract(ns).length();
                us.includes("sky") || us.includes("background") || us.includes("environment") || cs > 1e3 ? ws.push(Gs) : ss.push(Gs)
              })), Us("devtoolsNormal", qs);
              const Gs = new bs("normalMaterial", Qs, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: qs
              });
              Us("devtoolsWhite", qs);
              const us = new bs("whiteMaterial", Qs, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: qs
              });
              ss.forEach((ss => {
                Cs.set(ss, ss.material), ss.material = Gs
              })), ws.forEach((ss => {
                Cs.set(ss, ss.material), ss.material = us
              }))
            } else if (xs) {
              Us("devtoolsDepth", qs);
              const ss = Qs.activeCamera.position;
              let ws = 0,
                Gs = 1 / 0;
              ms.forEach((us => {
                const ns = us.name.toLowerCase();
                if (ns.includes("sky") || ns.includes("background") || ns.includes("environment")) return;
                const cs = us.P_().boundingBox.center,
                  Es = Zs.TransformCoordinates(cs, us.getWorldMatrix()),
                  Ks = ss.subtract(Es).length();
                Ks > 1e3 || (ws = Math.max(ws, Ks), Gs = Math.min(Gs, Ks))
              }));
              const us = ws - Gs;
              ws += .1 * us, Gs = Math.max(0, Gs - .1 * us), console.log(`Depth range: min=${Gs.toFixed(2)}, max=${ws.toFixed(2)}, range=${us.toFixed(2)}`), us < 1 && (ws = Gs + 10);
              const ns = new bs("depthMaterial", Qs, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: qs
              });
              ns.setVector3("cameraPosition", ss), ns.setFloat("maxDepth", ws), ns.setFloat("minDepth", Gs), ms.forEach((ss => {
                Cs.set(ss, ss.material), ss.material = ns
              }))
            }
            if ((0, us.f)(Qs.meshes, !0), gs = !0, "glb" === ss && (rs = (0, ns.b)(Qs.meshes)), "screenshot" === ss) {
              let ss = `bloxd-screenshot-${Ms}x${ls}-${Date.now()}.png`;
              Ps ? ss = `bloxd-screenshot-normals-${Ms}x${ls}-${Date.now()}.png` : xs && (ss = `bloxd-screenshot-depth-${Ms}x${ls}-${Date.now()}.png`), Ks(ks, Qs.activeCamera, {
                width: Ms,
                height: ls
              }, (function(Gs) {
                Ds(), fetch(Gs).then((function(ss) {
                  return ss.blob()
                })).then((function(Gs) {
                  (0, Es.downloadBlob)(Gs, ss), ws()
                })).catch((function(ss) {
                  console.error("Error processing screenshot:", ss), ws()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Ds(), ws()
              }))
            } else {
              let ss = "Zq";
              Ps ? ss = "scene-normals" : xs && (ss = "scene-depth"), Ps || xs ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ss
                  } = await Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(335), Gs.e(311)]).then((() => Gs(44775))), {
                    Color3: ws
                  } = await Promise.all([Gs.e(305), Gs.e(307)]).then((() => Gs(41189))), us = [], ns = [];
                  if (ms.forEach((ss => {
                      const ws = ss.name.toLowerCase(),
                        Gs = ss.P_().boundingBox.center,
                        cs = Qs.activeCamera.position.subtract(Gs).length();
                      ws.includes("sky") || ws.includes("background") || ws.includes("environment") || cs > 1e3 ? ns.push(ss) : us.push(ss)
                    })), Ps) us.forEach(((Gs, us) => {
                    const ns = Gs.getVerticesData("normal");
                    if (ns) {
                      const cs = [];
                      for (let ss = 0; ss < ns.length; ss += 3) {
                        const ws = Math.abs(ns[ss]),
                          Gs = Math.abs(ns[ss + 1]),
                          us = Math.abs(ns[ss + 2]);
                        cs.push(ws, Gs, us, 1)
                      }
                      Gs.setVerticesData("color", cs);
                      const Es = new ss(`vertexColorMat_${us}`, Qs);
                      Es.disableLighting = !0, Es.emissiveColor = new ws(1, 1, 1), Es.specularColor = new ws(0, 0, 0), Gs.material = Es
                    }
                  })), ns.forEach(((Gs, us) => {
                    const ns = Gs.getVerticesData("position");
                    if (ns) {
                      const cs = [],
                        Es = ns.length / 3;
                      for (let ss = 0; ss < Es; ss++) cs.push(1, 1, 1, 1);
                      Gs.setVerticesData("color", cs);
                      const Ks = new ss(`whiteMat_${us}`, Qs);
                      Ks.disableLighting = !0, Ks.emissiveColor = new ws(1, 1, 1), Ks.specularColor = new ws(0, 0, 0), Gs.material = Ks
                    }
                  }));
                  else if (xs) {
                    const Gs = Qs.activeCamera.position;
                    let ns = 0,
                      cs = 1 / 0;
                    us.forEach((ss => {
                      const ws = ss.P_().boundingBox.center,
                        us = Zs.TransformCoordinates(ws, ss.getWorldMatrix()),
                        Es = Gs.subtract(us).length();
                      ns = Math.max(ns, Es), cs = Math.min(cs, Es)
                    }));
                    const Es = ns - cs;
                    ns += .1 * Es, cs = Math.max(0, cs - .1 * Es), Es < 1 && (ns = cs + 10), ms.forEach(((us, Es) => {
                      const Ks = us.name.toLowerCase(),
                        bs = us.P_().boundingBox.center,
                        os = Zs.TransformCoordinates(bs, us.getWorldMatrix()),
                        Us = Gs.subtract(os).length();
                      if (!(Ks.includes("sky") || Ks.includes("background") || Ks.includes("environment") || Us > 1e3)) {
                        const Gs = 1 - Math.min(Math.max((Us - cs) / (ns - cs), 0), 1),
                          Ks = new ss(`depthMat_${Es}`, Qs);
                        Ks.diffuseColor = new ws(Gs, Gs, Gs), Ks.specularColor = new ws(0, 0, 0), us.material = Ks
                      }
                    }))
                  }
                })().then((() => Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(338), Gs.e(354), Gs.e(677), Gs.e(316), Gs.e(337), Gs.e(303)]).then((() => Gs(68234))))).then((ws => ws.GLTF2Export.GLBAsync(Qs, ss))).then((ss => {
                  Ds(), ss.downloadFiles(), ws()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Ds(), ws()
                }))
              }), 100) : Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(338), Gs.e(354), Gs.e(677), Gs.e(316), Gs.e(337), Gs.e(303)]).then((() => Gs(68234))).then((Gs => {
                Gs.GLTF2Export.GLBAsync(Qs, ss).then((ss => {
                  Ds(), ss.downloadFiles(), ws()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Ds(), ws()
                }))
              })).catch((ss => {
                console.error("Error importing serializers:", ss), Ds(), ws()
              }))
            }
          })).catch((ss => {
            console.error("Error downloading the scene:", ss), ws()
          }))
        } catch (qs) {
          console.error("Error taking screenshot:", qs), ws()
        }
      }))
    }
    const Us = new class {
      constructor() {
        this.tools = os.ALL_DEV_TOOLS
      }
      downloadScene(ss, ws) {
        return Zs(ss, ws)
      }
      async setAmbientLightIntensity(ss) {
        const {
          Color3: ws
        } = await Promise.all([Gs.e(305), Gs.e(307)]).then((() => Gs(41189)));
        (0, cs.i)().Vo.RY().ambientColor = ws.FromArray([ss, ss, ss])
      }
      capturePhoto(ss, ws, Gs) {
        return function(ss, ws, Gs, us) {
          return (0, Ks.e)(bs(ss), ws, Gs, us)
        }((0, cs.i)(), ss, ws, Gs)
      }
      snapshotNextFrame() {
        return (0, Ks.k)(bs((0, cs.i)()))
      }
    }
  },
  45275: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      g: () => os,
      k: () => bs
    });
    var us = Gs(2110);
    const ns = 33177600,
      cs = 3e4;
    let Es = !1;

    function Ks(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Ks = 1,
        type: bs = "image/png",
        quality: os
      } = us;
      return ss.Ho() ? Es ? Promise.reject(new Error("A screenshot is already being taken")) : (Es = !0, new Promise(((us, Zs) => {
        let Us, Ps = 2,
          xs = null;
        const qs = () => {
          var ws;
          Es = !1, null === (ws = xs) || void 0 === ws || ws(), clearTimeout(Us);
          try {
            ss.restoreSize()
          } catch (Gs) {
            console.error("A screenshot couldn't size the canvas back", Gs)
          }
        };
        Us = setTimeout((() => {
          qs(), Zs(new Error("No frame was drawn to capture"))
        }), cs);
        try {
          const us = function(ss, ws, Gs) {
            const us = Math.max(1, ss),
              cs = Math.max(1, ws),
              Es = Math.min(1, Gs / Math.max(us, cs), Math.sqrt(ns / (us * cs)));
            return {
              width: Math.max(1, Math.floor(us * Es)),
              height: Math.max(1, Math.floor(cs * Es))
            }
          }(ws, Gs, ss.maxTextureSize);
          ss.resize(us.width, us.height, Ks * us.width / Math.max(1, ws))
        } catch (ks) {
          return qs(), void Zs(ks)
        }
        xs = ss.onFrameDrawn((() => {
          if (Ps--, Ps > 0) return;
          const {
            canvas: ws
          } = ss, Gs = {
            width: ws.width,
            height: ws.height
          };
          try {
            "toBlob" in ws ? ws.toBlob((ss => {
              ss ? us({
                blob: ss,
                ...Gs
              }) : Zs(new Error("The canvas gave no image"))
            }), bs, os) : ws.convertToBlob({
              type: bs,
              quality: os
            }).then((ss => {
              us({
                blob: ss,
                ...Gs
              })
            }), Zs)
          } catch (ks) {
            Zs(ks)
          } finally {
            qs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function bs(ss) {
      return ss.Ho() ? new Promise(((ws, Gs) => {
        let us;
        const ns = ss.onFrameDrawn((() => {
          ns(), clearTimeout(us), createImageBitmap(ss.canvas).then(ws, Gs)
        }));
        us = setTimeout((() => {
          ns(), Gs(new Error("No frame was drawn to take"))
        }), cs)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function os(ss, ws, Gs) {
      try {
        const ns = await Ks(ss, ws, Gs);
        (0, us.b)(ns.blob, `bloxd-screenshot-${ns.width}x${ns.height}-${Date.now()}.png`)
      } catch (ns) {
        console.error("Error taking screenshot:", ns)
      }
    }
  },
  41435: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      f: () => Ks,
      h: () => Es
    });
    var us = Gs(41431),
      ns = Gs(41437);
    let cs = 0;

    function Es(ss, ws) {
      const Gs = ss;
      Gs._noaFaceGroups = null !== ws && void 0 !== ws ? ws : null, Gs._noaFaceEpoch = -1, Gs._noaFaceMask = -1, Gs._noaFaceCount = -1, Gs._noaFaceMaterial = null;
      const us = ss.JI;
      us && 1 === us.length && (us[0].indexStart = 0, us[0].indexCount = ss.getTotalIndices())
    }

    function Ks(ss, ws) {
      if (ws) {
        cs++;
        for (const ws of ss) {
          const ss = ws._noaFaceGroups;
          ss && Es(ws, ss)
        }
      } else cs = Math.max(0, cs - 1)
    }

    function bs(ss, ws, Gs) {
      let ns = -1,
        cs = 0;
      for (let Es = 0; Es < us.h; Es++) {
        const Gs = ss[Es],
          Ks = ss[Es + 1];
        Ks > Gs && ws & 1 << us.d[Es] && (ns < 0 && (ns = Gs), cs = Ks)
      }
      return ns < 0 ? (Gs[0] = 0, Gs[1] = 0, 0) : (Gs[0] = ns, Gs[1] = cs - ns, cs - ns)
    }
    class os {
      constructor(ss, ws) {
        this.zo = ss, this.engine = ws, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ss, ws) {
        if (!ws) return;
        const Gs = ws.getProjectionMatrix().m,
          Es = 0 === cs && 0 === Gs[15],
          Ks = ws.globalPosition,
          {
            engine: os
          } = this,
          Zs = Es ? (0, ns.b)(Gs, os.getRenderWidth(), os.getRenderHeight()) : 0;
        Ks.x === this.eyeX && Ks.y === this.eyeY && Ks.z === this.eyeZ && Zs === this.focalPx && Es === this.culling || (this.epoch++, this.eyeX = Ks.x, this.eyeY = Ks.y, this.eyeZ = Ks.z, this.focalPx = Zs, this.culling = Es);
        const {
          epoch: Us,
          range: Ps
        } = this, xs = this.zo / 2, qs = xs * Math.sqrt(3), ks = ss.data, Qs = ss.length;
        let Ms = 0;
        for (let cs = 0; cs < Qs; cs++) {
          const ss = ks[cs],
            ws = ss._noaFaceGroups;
          if (ws && (ss._noaFaceEpoch !== Us || ss._noaFaceMaterial !== ss.material)) {
            ss._noaFaceEpoch = Us, ss._noaFaceMaterial = ss.material;
            const Gs = ss.JI,
              cs = Gs && 1 === Gs.length ? Gs[0] : null;
            let os = -1;
            if (Es && cs && (0, us.u)(ss.material)) {
              const Gs = ss.position,
                us = Ks.x - Gs.x,
                cs = Ks.y - Gs.y,
                Es = Ks.z - Gs.z,
                bs = us - xs,
                Us = cs - xs,
                Ps = Es - xs,
                ks = Math.sqrt(bs * bs + Us * Us + Ps * Ps) + qs;
              os = (0, ns.i)(ws, us, cs, Es, (0, ns.e)(ks, Zs))
            }
            if (cs && os !== ss._noaFaceMask) {
              ss._noaFaceMask = os;
              let Gs = 0,
                ns = ws[us.h]; - 1 !== os && (ns = bs(ws, os, Ps), Gs = Ps[0]), ss._noaFaceCount = ns, cs.indexStart = 6 * Gs, cs.indexCount = 6 * ns, cs.setBoundingInfo(ss.P_())
            }
          }
          ws && 0 === ss._noaFaceCount || (ks[Ms++] = ss)
        }
        ss.length = Ms
      }
    }
  },
  41416: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Ks
    });
    const us = new WeakSet;
    let ns = 0;
    const cs = new Set;

    function Es(ss, ws) {
      ss._data = ws
    }

    function Ks(ss) {
      var ws, Gs;
      (null !== (ws = null === (Gs = ss.getBuffer()) || void 0 === Gs ? void 0 : Gs.capacity) && void 0 !== ws ? ws : 0) > 0 && (us.add(ss), 0 === ns ? Es(ss, null) : cs.add(ss))
    }

    function bs(ss) {
      ns++;
      for (const Gs of function(ss) {
          const ws = new Set;
          for (const ns of ss) {
            const ss = ns.geometry;
            for (const ns of Object.values(null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== Gs ? Gs : {})) {
              var Gs;
              const ss = ns.getWrapperBuffer();
              us.has(ss) && ws.add(ss)
            }
          }
          return ws
        }(ss)) Gs.getData() || os(Gs), cs.add(Gs);
      let ws = !0;
      return () => {
        if (ws && (ws = !1, ns--, 0 === ns)) {
          for (const ss of cs) Es(ss, null);
          cs.clear()
        }
      }
    }

    function os(ss) {
      const ws = ss.getBuffer();
      if (!ws || !(ws.capacity > 0)) return;
      const Gs = ss._engine,
        us = new Uint8Array(ws.capacity);
      Gs.bindArrayBuffer(ws), Gs._gl.getBufferSubData(Gs._gl.ARRAY_BUFFER, 0, us), Gs._resetVertexBufferBinding(), Es(ss, us)
    }
  },
  41431: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      h: () => cs,
      l: () => bs,
      o: () => us,
      p: () => Ks,
      t: () => ns,
      u: () => os
    });
    const us = 6,
      ns = [0, 2, 4, 1, 3, 5, 0, 2],
      cs = 6,
      Es = [1, 0, 3, 2, 5, 4];
    for (let Zs = cs; Zs < ns.length; Zs++)
      if (ns[Zs] !== ns[Zs - cs]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Ks = ns.length + 1,
      bs = (() => {
        const ss = [];
        for (let ws = 0; ws < cs; ws++) ss[ns[ws]] = ws;
        return ss
      })();

    function os(ss) {
      return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
    }
  },
  41437: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      e: () => bs,
      g: () => Zs,
      i: () => os,
      j: () => qs
    });
    var us = Gs(41431);
    const ns = 1 / 16,
      cs = 1 / 64,
      Es = 2048;
    us.o;

    function Ks(ss, ws, Gs) {
      return Math.min(Math.abs(ss[0] * ws), Math.abs(ss[5] * Gs)) / 2
    }

    function bs(ss, ws) {
      return ns + cs * ss * ss / ws
    }

    function os(ss, ws, Gs, ns, cs) {
      const Es = us.p;
      return Zs(ss[Es], ss[Es + 1], ss[Es + 2], ss[Es + 3], ss[Es + 4], ss[Es + 5], ws, Gs, ns, cs)
    }

    function Zs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
      return (Es <= ss - os ? 0 : 1) | (Es >= ws + os ? 0 : 2) | (Ks <= Gs - os ? 0 : 4) | (Ks >= us + os ? 0 : 8) | (bs <= ns - os ? 0 : 16) | (bs >= cs + os ? 0 : 32)
    }
    const Us = (() => {
        const ss = [];
        for (let ws = 0; ws < us.t.length; ws++) {
          let Gs = 0;
          for (let ns = ws + 1; ns <= us.t.length; ns++) {
            const cs = 1 << us.t[ns - 1];
            if (Gs & cs) break;
            Gs |= cs, ss.push({
              start: ws,
              end: ns,
              rG: Gs
            })
          }
        }
        return ss
      })(),
      Ps = [];

    function xs(ss, ws) {
      const Gs = us.l[ws];
      return ss[Gs + 1] - ss[Gs]
    }

    function qs(ss, ws, Gs) {
      let ns = 0;
      for (let Es = 0; Es < us.o; Es++) xs(ss, Es) > 0 && (ns |= 1 << Es);
      if (0 === (ws &= ns)) return 0;
      if (ws === ns) return Gs[0] = 0, Gs[1] = ss[us.h], 1;
      let cs = null,
        Ks = 1 / 0;
      for (const os of function(ss) {
          let ws = Ps[ss];
          if (ws) return ws;
          const Gs = new Map,
            us = (ss, ws) => {
              const us = 4 * ss + ws.length / 2;
              Gs.has(us) || Gs.set(us, {
                rG: ss,
                windows: ws
              })
            };
          for (const cs of Us)
            if ((cs.rG & ss) === ss && us(cs.rG, [cs.start, cs.end]), 0 !== (cs.rG & ss))
              for (const ws of Us) ws.start < cs.end || 0 !== (cs.rG & ws.rG) || 0 === (ws.rG & ss) || ((cs.rG | ws.rG) & ss) !== ss || us(cs.rG | ws.rG, [cs.start, cs.end, ws.start, ws.end]);
          const ns = [...Gs.values()];
          return ws = ns.filter((ss => !ns.some((ws => ws !== ss && (ws.rG & ss.rG) === ws.rG && ws.windows.length <= ss.windows.length)))), Ps[ss] = ws, ws
        }(ws)) {
        let Gs = (os.windows.length / 2 - 1) * Es;
        const bs = os.rG & ~ws & ns;
        for (let ws = 0; ws < us.o; ws++) bs & 1 << ws && (Gs += xs(ss, ws));
        Gs < Ks && (cs = os, Ks = Gs)
      }
      const bs = cs.windows;
      for (let us = 0; us < bs.length; us += 2) {
        const ws = ss[bs[us]];
        Gs[us] = ws, Gs[us + 1] = ss[bs[us + 1]] - ws
      }
      return bs.length / 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);