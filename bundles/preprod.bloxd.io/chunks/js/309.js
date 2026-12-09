export const id = 309;
export const ids = [309];
export const modules = {
  45848: (tt, pt, ht) => {
    ht.d(pt, {
      noaDevTools: () => mt
    });
    var Lt = ht(41615),
      Rt = ht(41595),
      At = ht(3028),
      bt = ht(2169),
      Ut = ht(45648);

    function Gt(tt) {
      const {
        Wm: pt
      } = tt, ht = pt.engine, Lt = {
        width: ht.getRenderWidth(),
        height: ht.getRenderHeight()
      };
      return {
        canvas: ht.getRenderingCanvas(),
        maxTextureSize: ht.getCaps().maxTextureSize,
        lm: () => !tt.um,
        resize: (tt, pt) => {
          ht.setSize(tt, pt)
        },
        restoreSize: () => {
          ht.setSize(Lt.width, Lt.height), pt.resize()
        },
        onFrameDrawn: ht => {
          const Lt = () => {
            pt.JC && ht()
          };
          return tt.on("afterRender", Lt), () => {
            tt.off("afterRender", Lt)
          }
        }
      }
    }
    var et = ht(37269);

    function kt(tt, pt) {
      let {
        width: et,
        height: kt,
        colouring: mt
      } = pt;
      const Tt = "normals" === mt,
        Ot = "depth" === mt;
      return new Promise((pt => {
        try {
          const rt = (0, At.d)();
          if (rt.Wm.ff) return "screenshot" !== tt || null !== mt ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void pt()) : void(0, Ut.c)(Gt(rt), et, kt).finally(pt);
          const ft = rt.Wm.engine,
            Kt = rt.Wm.bJ(),
            it = et,
            qt = kt;
          Promise.all([Promise.all([ht.e(328), ht.e(329), ht.e(306)]).then((() => ht(68398))), Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(330), ht.e(333), ht.e(677), ht.e(310)]).then((() => ht(68400))), Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(338), ht.e(312)]).then((() => ht(68405))), ht.e(718).then((() => ht(68410))), Promise.all([ht.e(304), ht.e(300)]).then((() => ht(41223))), ht.e(327).then((() => ht(68414))), ht.e(308).then((() => ht(68422)))]).then((At => {
            const {
              CreateScreenshotUsingRenderTarget: Ut
            } = At[1], {
              ShaderMaterial: Gt
            } = At[2], {
              ShaderLanguage: et
            } = At[3], {
              ar: kt
            } = At[4], {
              registerDevtoolsShader: mt
            } = At[6], rt = et.GLSL, ot = new Map, It = Kt.meshes.filter((tt => tt.material));
            let Qt = !1,
              Yt = null;

            function Bt() {
              var tt;
              Qt && (Qt = !1, (0, Lt.h)(Kt.meshes, !1)), null === (tt = Yt) || void 0 === tt || tt(), Yt = null, It.forEach((tt => {
                const pt = ot.get(tt);
                pt && (tt.material = pt)
              }))
            }
            if (Tt) {
              const tt = [],
                pt = [];
              It.forEach((ht => {
                const Lt = ht.name.toLowerCase(),
                  Rt = ht.I6().boundingBox.center,
                  At = Kt.activeCamera.position.subtract(Rt).length();
                Lt.includes("sky") || Lt.includes("background") || Lt.includes("environment") || At > 1e3 ? pt.push(ht) : tt.push(ht)
              })), mt("devtoolsNormal", rt);
              const ht = new Gt("normalMaterial", Kt, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: rt
              });
              mt("devtoolsWhite", rt);
              const Lt = new Gt("whiteMaterial", Kt, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: rt
              });
              tt.forEach((tt => {
                ot.set(tt, tt.material), tt.material = ht
              })), pt.forEach((tt => {
                ot.set(tt, tt.material), tt.material = Lt
              }))
            } else if (Ot) {
              mt("devtoolsDepth", rt);
              const tt = Kt.activeCamera.position;
              let pt = 0,
                ht = 1 / 0;
              It.forEach((Lt => {
                const Rt = Lt.name.toLowerCase();
                if (Rt.includes("sky") || Rt.includes("background") || Rt.includes("environment")) return;
                const At = Lt.I6().boundingBox.center,
                  bt = kt.TransformCoordinates(At, Lt.getWorldMatrix()),
                  Ut = tt.subtract(bt).length();
                Ut > 1e3 || (pt = Math.max(pt, Ut), ht = Math.min(ht, Ut))
              }));
              const Lt = pt - ht;
              pt += .1 * Lt, ht = Math.max(0, ht - .1 * Lt), console.log(`Depth range: min=${ht.toFixed(2)}, max=${pt.toFixed(2)}, range=${Lt.toFixed(2)}`), Lt < 1 && (pt = ht + 10);
              const Rt = new Gt("depthMaterial", Kt, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: rt
              });
              Rt.setVector3("cameraPosition", tt), Rt.setFloat("maxDepth", pt), Rt.setFloat("minDepth", ht), It.forEach((tt => {
                ot.set(tt, tt.material), tt.material = Rt
              }))
            }
            if ((0, Lt.h)(Kt.meshes, !0), Qt = !0, "glb" === tt && (Yt = (0, Rt.c)(Kt.meshes)), "screenshot" === tt) {
              let tt = `bloxd-screenshot-${it}x${qt}-${Date.now()}.png`;
              Tt ? tt = `bloxd-screenshot-normals-${it}x${qt}-${Date.now()}.png` : Ot && (tt = `bloxd-screenshot-depth-${it}x${qt}-${Date.now()}.png`), Ut(ft, Kt.activeCamera, {
                width: it,
                height: qt
              }, (function(ht) {
                Bt(), fetch(ht).then((function(tt) {
                  return tt.blob()
                })).then((function(ht) {
                  (0, bt.downloadBlob)(ht, tt), pt()
                })).catch((function(tt) {
                  console.error("Error processing screenshot:", tt), pt()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Bt(), pt()
              }))
            } else {
              let tt = "bK";
              Tt ? tt = "scene-normals" : Ot && (tt = "scene-depth"), Tt || Ot ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: tt
                  } = await Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(335), ht.e(311)]).then((() => ht(45088))), {
                    Color3: pt
                  } = await Promise.all([ht.e(305), ht.e(307)]).then((() => ht(41327))), Lt = [], Rt = [];
                  if (It.forEach((tt => {
                      const pt = tt.name.toLowerCase(),
                        ht = tt.I6().boundingBox.center,
                        At = Kt.activeCamera.position.subtract(ht).length();
                      pt.includes("sky") || pt.includes("background") || pt.includes("environment") || At > 1e3 ? Rt.push(tt) : Lt.push(tt)
                    })), Tt) Lt.forEach(((ht, Lt) => {
                    const Rt = ht.getVerticesData("normal");
                    if (Rt) {
                      const At = [];
                      for (let tt = 0; tt < Rt.length; tt += 3) {
                        const pt = Math.abs(Rt[tt]),
                          ht = Math.abs(Rt[tt + 1]),
                          Lt = Math.abs(Rt[tt + 2]);
                        At.push(pt, ht, Lt, 1)
                      }
                      ht.setVerticesData("color", At);
                      const bt = new tt(`vertexColorMat_${Lt}`, Kt);
                      bt.disableLighting = !0, bt.emissiveColor = new pt(1, 1, 1), bt.specularColor = new pt(0, 0, 0), ht.material = bt
                    }
                  })), Rt.forEach(((ht, Lt) => {
                    const Rt = ht.getVerticesData("position");
                    if (Rt) {
                      const At = [],
                        bt = Rt.length / 3;
                      for (let tt = 0; tt < bt; tt++) At.push(1, 1, 1, 1);
                      ht.setVerticesData("color", At);
                      const Ut = new tt(`whiteMat_${Lt}`, Kt);
                      Ut.disableLighting = !0, Ut.emissiveColor = new pt(1, 1, 1), Ut.specularColor = new pt(0, 0, 0), ht.material = Ut
                    }
                  }));
                  else if (Ot) {
                    const ht = Kt.activeCamera.position;
                    let Rt = 0,
                      At = 1 / 0;
                    Lt.forEach((tt => {
                      const pt = tt.I6().boundingBox.center,
                        Lt = kt.TransformCoordinates(pt, tt.getWorldMatrix()),
                        bt = ht.subtract(Lt).length();
                      Rt = Math.max(Rt, bt), At = Math.min(At, bt)
                    }));
                    const bt = Rt - At;
                    Rt += .1 * bt, At = Math.max(0, At - .1 * bt), bt < 1 && (Rt = At + 10), It.forEach(((Lt, bt) => {
                      const Ut = Lt.name.toLowerCase(),
                        Gt = Lt.I6().boundingBox.center,
                        et = kt.TransformCoordinates(Gt, Lt.getWorldMatrix()),
                        mt = ht.subtract(et).length();
                      if (!(Ut.includes("sky") || Ut.includes("background") || Ut.includes("environment") || mt > 1e3)) {
                        const ht = 1 - Math.min(Math.max((mt - At) / (Rt - At), 0), 1),
                          Ut = new tt(`depthMat_${bt}`, Kt);
                        Ut.diffuseColor = new pt(ht, ht, ht), Ut.specularColor = new pt(0, 0, 0), Lt.material = Ut
                      }
                    }))
                  }
                })().then((() => Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(677), ht.e(316), ht.e(337), ht.e(303)]).then((() => ht(68425))))).then((pt => pt.GLTF2Export.GLBAsync(Kt, tt))).then((tt => {
                  Bt(), tt.downloadFiles(), pt()
                })).catch((tt => {
                  console.error("Error exporting GLB:", tt), Bt(), pt()
                }))
              }), 100) : Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(677), ht.e(316), ht.e(337), ht.e(303)]).then((() => ht(68425))).then((ht => {
                ht.GLTF2Export.GLBAsync(Kt, tt).then((tt => {
                  Bt(), tt.downloadFiles(), pt()
                })).catch((tt => {
                  console.error("Error exporting GLB:", tt), Bt(), pt()
                }))
              })).catch((tt => {
                console.error("Error importing serializers:", tt), Bt(), pt()
              }))
            }
          })).catch((tt => {
            console.error("Error downloading the scene:", tt), pt()
          }))
        } catch (rt) {
          console.error("Error taking screenshot:", rt), pt()
        }
      }))
    }
    const mt = new class {
      constructor() {
        this.tools = et.ALL_DEV_TOOLS
      }
      downloadScene(tt, pt) {
        return kt(tt, pt)
      }
      async setAmbientLightIntensity(tt) {
        const {
          Color3: pt
        } = await Promise.all([ht.e(305), ht.e(307)]).then((() => ht(41327)));
        (0, At.d)().Wm.bJ().ambientColor = pt.FromArray([tt, tt, tt])
      }
      capturePhoto(tt, pt, ht) {
        return function(tt, pt, ht, Lt) {
          return (0, Ut.b)(Gt(tt), pt, ht, Lt)
        }((0, At.d)(), tt, pt, ht)
      }
      snapshotNextFrame() {
        return (0, Ut.g)(Gt((0, At.d)()))
      }
    }
  },
  45648: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => et,
      g: () => Gt
    });
    var Lt = ht(2187);
    const Rt = 33177600,
      At = 3e4;
    let bt = !1;

    function Ut(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Ut = 1,
        type: Gt = "image/png",
        quality: et
      } = Lt;
      return tt.lm() ? bt ? Promise.reject(new Error("A screenshot is already being taken")) : (bt = !0, new Promise(((Lt, kt) => {
        let mt, Tt = 2,
          Ot = null;
        const rt = () => {
          var pt;
          bt = !1, null === (pt = Ot) || void 0 === pt || pt(), clearTimeout(mt);
          try {
            tt.restoreSize()
          } catch (ht) {
            console.error("A screenshot couldn't size the canvas back", ht)
          }
        };
        mt = setTimeout((() => {
          rt(), kt(new Error("No frame was drawn to capture"))
        }), At);
        try {
          const Lt = function(tt, pt, ht) {
            const Lt = Math.max(1, tt),
              At = Math.max(1, pt),
              bt = Math.min(1, ht / Math.max(Lt, At), Math.sqrt(Rt / (Lt * At)));
            return {
              width: Math.max(1, Math.floor(Lt * bt)),
              height: Math.max(1, Math.floor(At * bt))
            }
          }(pt, ht, tt.maxTextureSize);
          tt.resize(Lt.width, Lt.height, Ut * Lt.width / Math.max(1, pt))
        } catch (ft) {
          return rt(), void kt(ft)
        }
        Ot = tt.onFrameDrawn((() => {
          if (Tt--, Tt > 0) return;
          const {
            canvas: pt
          } = tt, ht = {
            width: pt.width,
            height: pt.height
          };
          try {
            "toBlob" in pt ? pt.toBlob((tt => {
              tt ? Lt({
                blob: tt,
                ...ht
              }) : kt(new Error("The canvas gave no image"))
            }), Gt, et) : pt.convertToBlob({
              type: Gt,
              quality: et
            }).then((tt => {
              Lt({
                blob: tt,
                ...ht
              })
            }), kt)
          } catch (ft) {
            kt(ft)
          } finally {
            rt()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Gt(tt) {
      return tt.lm() ? new Promise(((pt, ht) => {
        let Lt;
        const Rt = tt.onFrameDrawn((() => {
          Rt(), clearTimeout(Lt), createImageBitmap(tt.canvas).then(pt, ht)
        }));
        Lt = setTimeout((() => {
          Rt(), ht(new Error("No frame was drawn to take"))
        }), At)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function et(tt, pt, ht) {
      try {
        const Rt = await Ut(tt, pt, ht);
        (0, Lt.b)(Rt.blob, `bloxd-screenshot-${Rt.width}x${Rt.height}-${Date.now()}.png`)
      } catch (Rt) {
        console.error("Error taking screenshot:", Rt)
      }
    }
  },
  41615: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      h: () => Ut,
      j: () => bt
    });
    var Lt = ht(41607),
      Rt = ht(41621);
    let At = 0;

    function bt(tt, pt) {
      const ht = tt;
      ht._noaFaceGroups = null !== pt && void 0 !== pt ? pt : null, ht._noaFaceEpoch = -1, ht._noaFaceMask = -1, ht._noaFaceCount = -1, ht._noaFaceMaterial = null;
      const Lt = tt.FX;
      Lt && 1 === Lt.length && (Lt[0].indexStart = 0, Lt[0].indexCount = tt.getTotalIndices())
    }

    function Ut(tt, pt) {
      if (pt) {
        At++;
        for (const pt of tt) {
          const tt = pt._noaFaceGroups;
          tt && bt(pt, tt)
        }
      } else At = Math.max(0, At - 1)
    }

    function Gt(tt, pt, ht) {
      let Rt = -1,
        At = 0;
      for (let bt = 0; bt < Lt.d; bt++) {
        const ht = tt[bt],
          Ut = tt[bt + 1];
        Ut > ht && pt & 1 << Lt.c[bt] && (Rt < 0 && (Rt = ht), At = Ut)
      }
      return Rt < 0 ? (ht[0] = 0, ht[1] = 0, 0) : (ht[0] = Rt, ht[1] = At - Rt, At - Rt)
    }
    class et {
      constructor(tt, pt) {
        this.Bm = tt, this.engine = pt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(tt, pt) {
        if (!pt) return;
        const ht = pt.getProjectionMatrix().m,
          bt = 0 === At && 0 === ht[15],
          Ut = pt.globalPosition,
          {
            engine: et
          } = this,
          kt = bt ? (0, Rt.c)(ht, et.getRenderWidth(), et.getRenderHeight()) : 0;
        Ut.x === this.eyeX && Ut.y === this.eyeY && Ut.z === this.eyeZ && kt === this.focalPx && bt === this.culling || (this.epoch++, this.eyeX = Ut.x, this.eyeY = Ut.y, this.eyeZ = Ut.z, this.focalPx = kt, this.culling = bt);
        const {
          epoch: mt,
          range: Tt
        } = this, Ot = this.Bm / 2, rt = Ot * Math.sqrt(3), ft = tt.data, Kt = tt.length;
        let it = 0;
        for (let At = 0; At < Kt; At++) {
          const tt = ft[At],
            pt = tt._noaFaceGroups;
          if (pt && (tt._noaFaceEpoch !== mt || tt._noaFaceMaterial !== tt.material)) {
            tt._noaFaceEpoch = mt, tt._noaFaceMaterial = tt.material;
            const ht = tt.FX,
              At = ht && 1 === ht.length ? ht[0] : null;
            let et = -1;
            if (bt && At && (0, Lt.o)(tt.material)) {
              const ht = tt.position,
                Lt = Ut.x - ht.x,
                At = Ut.y - ht.y,
                bt = Ut.z - ht.z,
                Gt = Lt - Ot,
                mt = At - Ot,
                Tt = bt - Ot,
                ft = Math.sqrt(Gt * Gt + mt * mt + Tt * Tt) + rt;
              et = (0, Rt.k)(pt, Lt, At, bt, (0, Rt.e)(ft, kt))
            }
            if (At && et !== tt._noaFaceMask) {
              tt._noaFaceMask = et;
              let ht = 0,
                Rt = pt[Lt.d]; - 1 !== et && (Rt = Gt(pt, et, Tt), ht = Tt[0]), tt._noaFaceCount = Rt, At.indexStart = 6 * ht, At.indexCount = 6 * Rt, At.setBoundingInfo(tt.I6())
            }
          }
          pt && 0 === tt._noaFaceCount || (ft[it++] = tt)
        }
        tt.length = it
      }
    }
  },
  41595: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      g: () => Ut
    });
    const Lt = new WeakSet;
    let Rt = 0;
    const At = new Set;

    function bt(tt, pt) {
      tt._data = pt
    }

    function Ut(tt) {
      var pt, ht;
      (null !== (pt = null === (ht = tt.getBuffer()) || void 0 === ht ? void 0 : ht.capacity) && void 0 !== pt ? pt : 0) > 0 && (Lt.add(tt), 0 === Rt ? bt(tt, null) : At.add(tt))
    }

    function Gt(tt) {
      Rt++;
      for (const ht of function(tt) {
          const pt = new Set;
          for (const Rt of tt) {
            const tt = Rt.geometry;
            for (const Rt of Object.values(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== ht ? ht : {})) {
              var ht;
              const tt = Rt.getWrapperBuffer();
              Lt.has(tt) && pt.add(tt)
            }
          }
          return pt
        }(tt)) ht.getData() || et(ht), At.add(ht);
      let pt = !0;
      return () => {
        if (pt && (pt = !1, Rt--, 0 === Rt)) {
          for (const tt of At) bt(tt, null);
          At.clear()
        }
      }
    }

    function et(tt) {
      const pt = tt.getBuffer();
      if (!pt || !(pt.capacity > 0)) return;
      const ht = tt._engine,
        Lt = new Uint8Array(pt.capacity);
      ht.bindArrayBuffer(pt), ht._gl.getBufferSubData(ht._gl.ARRAY_BUFFER, 0, Lt), ht._resetVertexBufferBinding(), bt(tt, Lt)
    }
  },
  41607: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      d: () => At,
      g: () => Gt,
      i: () => Lt,
      j: () => Ut,
      l: () => Rt,
      o: () => et
    });
    const Lt = 6,
      Rt = [0, 2, 4, 1, 3, 5, 0, 2],
      At = 6,
      bt = [1, 0, 3, 2, 5, 4];
    for (let kt = At; kt < Rt.length; kt++)
      if (Rt[kt] !== Rt[kt - At]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Ut = Rt.length + 1,
      Gt = (() => {
        const tt = [];
        for (let pt = 0; pt < At; pt++) tt[Rt[pt]] = pt;
        return tt
      })();

    function et(tt) {
      return !!tt && tt.backFaceCulling && (0 === tt.transparencyMode || 1 === tt.transparencyMode)
    }
  },
  41621: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      e: () => Gt,
      h: () => kt,
      k: () => et,
      m: () => rt
    });
    var Lt = ht(41607);
    const Rt = 1 / 16,
      At = 1 / 64,
      bt = 2048;
    Lt.i;

    function Ut(tt, pt, ht) {
      return Math.min(Math.abs(tt[0] * pt), Math.abs(tt[5] * ht)) / 2
    }

    function Gt(tt, pt) {
      return Rt + At * tt * tt / pt
    }

    function et(tt, pt, ht, Rt, At) {
      const bt = Lt.j;
      return kt(tt[bt], tt[bt + 1], tt[bt + 2], tt[bt + 3], tt[bt + 4], tt[bt + 5], pt, ht, Rt, At)
    }

    function kt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
      return (bt <= tt - et ? 0 : 1) | (bt >= pt + et ? 0 : 2) | (Ut <= ht - et ? 0 : 4) | (Ut >= Lt + et ? 0 : 8) | (Gt <= Rt - et ? 0 : 16) | (Gt >= At + et ? 0 : 32)
    }
    const mt = (() => {
        const tt = [];
        for (let pt = 0; pt < Lt.l.length; pt++) {
          let ht = 0;
          for (let Rt = pt + 1; Rt <= Lt.l.length; Rt++) {
            const At = 1 << Lt.l[Rt - 1];
            if (ht & At) break;
            ht |= At, tt.push({
              start: pt,
              end: Rt,
              Yh: ht
            })
          }
        }
        return tt
      })(),
      Tt = [];

    function Ot(tt, pt) {
      const ht = Lt.g[pt];
      return tt[ht + 1] - tt[ht]
    }

    function rt(tt, pt, ht) {
      let Rt = 0;
      for (let bt = 0; bt < Lt.i; bt++) Ot(tt, bt) > 0 && (Rt |= 1 << bt);
      if (0 === (pt &= Rt)) return 0;
      if (pt === Rt) return ht[0] = 0, ht[1] = tt[Lt.d], 1;
      let At = null,
        Ut = 1 / 0;
      for (const et of function(tt) {
          let pt = Tt[tt];
          if (pt) return pt;
          const ht = new Map,
            Lt = (tt, pt) => {
              const Lt = 4 * tt + pt.length / 2;
              ht.has(Lt) || ht.set(Lt, {
                Yh: tt,
                windows: pt
              })
            };
          for (const At of mt)
            if ((At.Yh & tt) === tt && Lt(At.Yh, [At.start, At.end]), 0 !== (At.Yh & tt))
              for (const pt of mt) pt.start < At.end || 0 !== (At.Yh & pt.Yh) || 0 === (pt.Yh & tt) || ((At.Yh | pt.Yh) & tt) !== tt || Lt(At.Yh | pt.Yh, [At.start, At.end, pt.start, pt.end]);
          const Rt = [...ht.values()];
          return pt = Rt.filter((tt => !Rt.some((pt => pt !== tt && (pt.Yh & tt.Yh) === pt.Yh && pt.windows.length <= tt.windows.length)))), Tt[tt] = pt, pt
        }(pt)) {
        let ht = (et.windows.length / 2 - 1) * bt;
        const Gt = et.Yh & ~pt & Rt;
        for (let pt = 0; pt < Lt.i; pt++) Gt & 1 << pt && (ht += Ot(tt, pt));
        ht < Ut && (At = et, Ut = ht)
      }
      const Gt = At.windows;
      for (let Lt = 0; Lt < Gt.length; Lt += 2) {
        const pt = tt[Gt[Lt]];
        ht[Lt] = pt, ht[Lt + 1] = tt[Gt[Lt + 1]] - pt
      }
      return Gt.length / 2
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);