export const id = 270;
export const ids = [270];
export const modules = {
  42889: (tt, jt, bt) => {
    bt.d(jt, {
      noaDevTools: () => Vt
    });
    var dt = bt(38923),
      qt = bt(38913),
      Kt = bt(2381),
      Wt = bt(1880),
      Dt = bt(42817);

    function Qt(tt) {
      const {
        zJ: jt
      } = tt, bt = jt.engine, dt = {
        width: bt.getRenderWidth(),
        height: bt.getRenderHeight()
      };
      return {
        canvas: bt.getRenderingCanvas(),
        maxTextureSize: bt.getCaps().maxTextureSize,
        oJ: () => !tt.lJ,
        resize: (tt, jt) => {
          bt.setSize(tt, jt)
        },
        restoreSize: () => {
          bt.setSize(dt.width, dt.height), jt.resize()
        },
        onFrameDrawn: bt => {
          const dt = () => {
            jt.FN && bt()
          };
          return tt.on("afterRender", dt), () => {
            tt.off("afterRender", dt)
          }
        }
      }
    }
    var Ct = bt(35321);

    function Jt(tt, jt) {
      let {
        width: Ct,
        height: Jt,
        colouring: Vt
      } = jt;
      const pt = "normals" === Vt,
        It = "depth" === Vt;
      return new Promise((jt => {
        try {
          const Tt = (0, Kt.g)();
          if (Tt.zJ.AI) return "screenshot" !== tt || null !== Vt ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void jt()) : void(0, Dt.f)(Qt(Tt), Ct, Jt).finally(jt);
          const nt = Tt.zJ.engine,
            ot = Tt.zJ.Hx(),
            rt = Ct,
            it = Jt;
          Promise.all([Promise.all([bt.e(290), bt.e(291), bt.e(266)]).then((() => bt(64646))), Promise.all([bt.e(265), bt.e(264), bt.e(290), bt.e(291), bt.e(288), bt.e(292), bt.e(295), bt.e(630), bt.e(272)]).then((() => bt(64652))), Promise.all([bt.e(265), bt.e(264), bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(300), bt.e(274)]).then((() => bt(64659))), bt.e(671).then((() => bt(64666))), Promise.all([bt.e(264), bt.e(260)]).then((() => bt(38543))), bt.e(289).then((() => bt(64671))), bt.e(269).then((() => bt(64680)))]).then((Kt => {
            const {
              CreateScreenshotUsingRenderTarget: Dt
            } = Kt[1], {
              ShaderMaterial: Qt
            } = Kt[2], {
              ShaderLanguage: Ct
            } = Kt[3], {
              sI: Jt
            } = Kt[4], {
              registerDevtoolsShader: Vt
            } = Kt[6], Tt = Ct.GLSL, Rt = new Map, zt = ot.meshes.filter((tt => tt.material));
            let lt = !1,
              Bt = null;

            function Yt() {
              var tt;
              lt && (lt = !1, (0, dt.d)(ot.meshes, !1)), null === (tt = Bt) || void 0 === tt || tt(), Bt = null, zt.forEach((tt => {
                const jt = Rt.get(tt);
                jt && (tt.material = jt)
              }))
            }
            if (pt) {
              const tt = [],
                jt = [];
              zt.forEach((bt => {
                const dt = bt.name.toLowerCase(),
                  qt = bt.aE().boundingBox.center,
                  Kt = ot.activeCamera.position.subtract(qt).length();
                dt.includes("sky") || dt.includes("background") || dt.includes("environment") || Kt > 1e3 ? jt.push(bt) : tt.push(bt)
              })), Vt("devtoolsNormal", Tt);
              const bt = new Qt("normalMaterial", ot, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Tt
              });
              Vt("devtoolsWhite", Tt);
              const dt = new Qt("whiteMaterial", ot, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Tt
              });
              tt.forEach((tt => {
                Rt.set(tt, tt.material), tt.material = bt
              })), jt.forEach((tt => {
                Rt.set(tt, tt.material), tt.material = dt
              }))
            } else if (It) {
              Vt("devtoolsDepth", Tt);
              const tt = ot.activeCamera.position;
              let jt = 0,
                bt = 1 / 0;
              zt.forEach((dt => {
                const qt = dt.name.toLowerCase();
                if (qt.includes("sky") || qt.includes("background") || qt.includes("environment")) return;
                const Kt = dt.aE().boundingBox.center,
                  Wt = Jt.TransformCoordinates(Kt, dt.getWorldMatrix()),
                  Dt = tt.subtract(Wt).length();
                Dt > 1e3 || (jt = Math.max(jt, Dt), bt = Math.min(bt, Dt))
              }));
              const dt = jt - bt;
              jt += .1 * dt, bt = Math.max(0, bt - .1 * dt), console.log(`Depth range: min=${bt.toFixed(2)}, max=${jt.toFixed(2)}, range=${dt.toFixed(2)}`), dt < 1 && (jt = bt + 10);
              const qt = new Qt("depthMaterial", ot, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Tt
              });
              qt.setVector3("cameraPosition", tt), qt.setFloat("maxDepth", jt), qt.setFloat("minDepth", bt), zt.forEach((tt => {
                Rt.set(tt, tt.material), tt.material = qt
              }))
            }
            if ((0, dt.d)(ot.meshes, !0), lt = !0, "glb" === tt && (Bt = (0, qt.d)(ot.meshes)), "screenshot" === tt) {
              let tt = `bloxd-screenshot-${rt}x${it}-${Date.now()}.png`;
              pt ? tt = `bloxd-screenshot-normals-${rt}x${it}-${Date.now()}.png` : It && (tt = `bloxd-screenshot-depth-${rt}x${it}-${Date.now()}.png`), Dt(nt, ot.activeCamera, {
                width: rt,
                height: it
              }, (function(bt) {
                Yt(), fetch(bt).then((function(tt) {
                  return tt.blob()
                })).then((function(bt) {
                  (0, Wt.downloadBlob)(bt, tt), jt()
                })).catch((function(tt) {
                  console.error("Error processing screenshot:", tt), jt()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Yt(), jt()
              }))
            } else {
              let tt = "xT";
              pt ? tt = "scene-normals" : It && (tt = "scene-depth"), pt || It ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: tt
                  } = await Promise.all([bt.e(265), bt.e(264), bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(297), bt.e(273)]).then((() => bt(42075))), {
                    Color3: jt
                  } = await Promise.all([bt.e(265), bt.e(268)]).then((() => bt(38660))), dt = [], qt = [];
                  if (zt.forEach((tt => {
                      const jt = tt.name.toLowerCase(),
                        bt = tt.aE().boundingBox.center,
                        Kt = ot.activeCamera.position.subtract(bt).length();
                      jt.includes("sky") || jt.includes("background") || jt.includes("environment") || Kt > 1e3 ? qt.push(tt) : dt.push(tt)
                    })), pt) dt.forEach(((bt, dt) => {
                    const qt = bt.getVerticesData("normal");
                    if (qt) {
                      const Kt = [];
                      for (let tt = 0; tt < qt.length; tt += 3) {
                        const jt = Math.abs(qt[tt]),
                          bt = Math.abs(qt[tt + 1]),
                          dt = Math.abs(qt[tt + 2]);
                        Kt.push(jt, bt, dt, 1)
                      }
                      bt.setVerticesData("color", Kt);
                      const Wt = new tt(`vertexColorMat_${dt}`, ot);
                      Wt.disableLighting = !0, Wt.emissiveColor = new jt(1, 1, 1), Wt.specularColor = new jt(0, 0, 0), bt.material = Wt
                    }
                  })), qt.forEach(((bt, dt) => {
                    const qt = bt.getVerticesData("position");
                    if (qt) {
                      const Kt = [],
                        Wt = qt.length / 3;
                      for (let tt = 0; tt < Wt; tt++) Kt.push(1, 1, 1, 1);
                      bt.setVerticesData("color", Kt);
                      const Dt = new tt(`whiteMat_${dt}`, ot);
                      Dt.disableLighting = !0, Dt.emissiveColor = new jt(1, 1, 1), Dt.specularColor = new jt(0, 0, 0), bt.material = Dt
                    }
                  }));
                  else if (It) {
                    const bt = ot.activeCamera.position;
                    let qt = 0,
                      Kt = 1 / 0;
                    dt.forEach((tt => {
                      const jt = tt.aE().boundingBox.center,
                        dt = Jt.TransformCoordinates(jt, tt.getWorldMatrix()),
                        Wt = bt.subtract(dt).length();
                      qt = Math.max(qt, Wt), Kt = Math.min(Kt, Wt)
                    }));
                    const Wt = qt - Kt;
                    qt += .1 * Wt, Kt = Math.max(0, Kt - .1 * Wt), Wt < 1 && (qt = Kt + 10), zt.forEach(((dt, Wt) => {
                      const Dt = dt.name.toLowerCase(),
                        Qt = dt.aE().boundingBox.center,
                        Ct = Jt.TransformCoordinates(Qt, dt.getWorldMatrix()),
                        Vt = bt.subtract(Ct).length();
                      if (!(Dt.includes("sky") || Dt.includes("background") || Dt.includes("environment") || Vt > 1e3)) {
                        const bt = 1 - Math.min(Math.max((Vt - Kt) / (qt - Kt), 0), 1),
                          Dt = new tt(`depthMat_${Wt}`, ot);
                        Dt.diffuseColor = new jt(bt, bt, bt), Dt.specularColor = new jt(0, 0, 0), dt.material = Dt
                      }
                    }))
                  }
                })().then((() => Promise.all([bt.e(265), bt.e(264), bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(300), bt.e(312), bt.e(630), bt.e(279), bt.e(299), bt.e(263)]).then((() => bt(64682))))).then((jt => jt.GLTF2Export.GLBAsync(ot, tt))).then((tt => {
                  Yt(), tt.downloadFiles(), jt()
                })).catch((tt => {
                  console.error("Error exporting GLB:", tt), Yt(), jt()
                }))
              }), 100) : Promise.all([bt.e(265), bt.e(264), bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(300), bt.e(312), bt.e(630), bt.e(279), bt.e(299), bt.e(263)]).then((() => bt(64682))).then((bt => {
                bt.GLTF2Export.GLBAsync(ot, tt).then((tt => {
                  Yt(), tt.downloadFiles(), jt()
                })).catch((tt => {
                  console.error("Error exporting GLB:", tt), Yt(), jt()
                }))
              })).catch((tt => {
                console.error("Error importing serializers:", tt), Yt(), jt()
              }))
            }
          })).catch((tt => {
            console.error("Error downloading the scene:", tt), jt()
          }))
        } catch (Tt) {
          console.error("Error taking screenshot:", Tt), jt()
        }
      }))
    }
    const Vt = new class {
      constructor() {
        this.tools = Ct.ALL_DEV_TOOLS
      }
      downloadScene(tt, jt) {
        return Jt(tt, jt)
      }
      async setAmbientLightIntensity(tt) {
        const {
          Color3: jt
        } = await Promise.all([bt.e(265), bt.e(268)]).then((() => bt(38660)));
        (0, Kt.g)().zJ.Hx().ambientColor = jt.FromArray([tt, tt, tt])
      }
      capturePhoto(tt, jt, bt) {
        return function(tt, jt, bt, dt) {
          return (0, Dt.e)(Qt(tt), jt, bt, dt)
        }((0, Kt.g)(), tt, jt, bt)
      }
      snapshotNextFrame() {
        return (0, Dt.h)(Qt((0, Kt.g)()))
      }
    }
  },
  42817: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      f: () => Ct,
      h: () => Qt
    });
    var dt = bt(1893);
    const qt = 33177600,
      Kt = 3e4;
    let Wt = !1;

    function Dt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Dt = 1,
        type: Qt = "image/png",
        quality: Ct
      } = dt;
      return tt.oJ() ? Wt ? Promise.reject(new Error("A screenshot is already being taken")) : (Wt = !0, new Promise(((dt, Jt) => {
        let Vt, pt = 2,
          It = null;
        const Tt = () => {
          var jt;
          Wt = !1, null === (jt = It) || void 0 === jt || jt(), clearTimeout(Vt);
          try {
            tt.restoreSize()
          } catch (bt) {
            console.error("A screenshot couldn't size the canvas back", bt)
          }
        };
        Vt = setTimeout((() => {
          Tt(), Jt(new Error("No frame was drawn to capture"))
        }), Kt);
        try {
          const dt = function(tt, jt, bt) {
            const dt = Math.max(1, tt),
              Kt = Math.max(1, jt),
              Wt = Math.min(1, bt / Math.max(dt, Kt), Math.sqrt(qt / (dt * Kt)));
            return {
              width: Math.max(1, Math.floor(dt * Wt)),
              height: Math.max(1, Math.floor(Kt * Wt))
            }
          }(jt, bt, tt.maxTextureSize);
          tt.resize(dt.width, dt.height, Dt * dt.width / Math.max(1, jt))
        } catch (nt) {
          return Tt(), void Jt(nt)
        }
        It = tt.onFrameDrawn((() => {
          if (pt--, pt > 0) return;
          const {
            canvas: jt
          } = tt, bt = {
            width: jt.width,
            height: jt.height
          };
          try {
            jt.toBlob((tt => {
              tt ? dt({
                blob: tt,
                ...bt
              }) : Jt(new Error("The canvas gave no image"))
            }), Qt, Ct)
          } catch (nt) {
            Jt(nt)
          } finally {
            Tt()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Qt(tt) {
      return tt.oJ() ? new Promise(((jt, bt) => {
        let dt;
        const qt = tt.onFrameDrawn((() => {
          qt(), clearTimeout(dt), createImageBitmap(tt.canvas).then(jt, bt)
        }));
        dt = setTimeout((() => {
          qt(), bt(new Error("No frame was drawn to take"))
        }), Kt)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Ct(tt, jt, bt) {
      try {
        const qt = await Dt(tt, jt, bt);
        (0, dt.e)(qt.blob, `bloxd-screenshot-${qt.width}x${qt.height}-${Date.now()}.png`)
      } catch (qt) {
        console.error("Error taking screenshot:", qt)
      }
    }
  },
  38923: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      d: () => Dt,
      f: () => Wt
    });
    var dt = bt(38917),
      qt = bt(38925);
    let Kt = 0;

    function Wt(tt, jt) {
      const bt = tt;
      bt._noaFaceGroups = null !== jt && void 0 !== jt ? jt : null, bt._noaFaceEpoch = -1, bt._noaFaceMask = -1, bt._noaFaceCount = -1, bt._noaFaceMaterial = null;
      const dt = tt.kN;
      dt && 1 === dt.length && (dt[0].indexStart = 0, dt[0].indexCount = tt.getTotalIndices())
    }

    function Dt(tt, jt) {
      if (jt) {
        Kt++;
        for (const jt of tt) {
          const tt = jt._noaFaceGroups;
          tt && Wt(jt, tt)
        }
      } else Kt = Math.max(0, Kt - 1)
    }

    function Qt(tt, jt, bt) {
      let qt = -1,
        Kt = 0;
      for (let Wt = 0; Wt < dt.e; Wt++) {
        const bt = tt[Wt],
          Dt = tt[Wt + 1];
        Dt > bt && jt & 1 << dt.b[Wt] && (qt < 0 && (qt = bt), Kt = Dt)
      }
      return qt < 0 ? (bt[0] = 0, bt[1] = 0, 0) : (bt[0] = qt, bt[1] = Kt - qt, Kt - qt)
    }
    class Ct {
      constructor(tt, jt) {
        this.VJ = tt, this.engine = jt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(tt, jt) {
        if (!jt) return;
        const bt = jt.getProjectionMatrix().m,
          Wt = 0 === Kt && 0 === bt[15],
          Dt = jt.globalPosition,
          {
            engine: Ct
          } = this,
          Jt = Wt ? (0, qt.d)(bt, Ct.getRenderWidth(), Ct.getRenderHeight()) : 0;
        Dt.x === this.eyeX && Dt.y === this.eyeY && Dt.z === this.eyeZ && Jt === this.focalPx && Wt === this.culling || (this.epoch++, this.eyeX = Dt.x, this.eyeY = Dt.y, this.eyeZ = Dt.z, this.focalPx = Jt, this.culling = Wt);
        const {
          epoch: Vt,
          range: pt
        } = this, It = this.VJ / 2, Tt = It * Math.sqrt(3), nt = tt.data, ot = tt.length;
        let rt = 0;
        for (let Kt = 0; Kt < ot; Kt++) {
          const tt = nt[Kt],
            jt = tt._noaFaceGroups;
          if (jt && (tt._noaFaceEpoch !== Vt || tt._noaFaceMaterial !== tt.material)) {
            tt._noaFaceEpoch = Vt, tt._noaFaceMaterial = tt.material;
            const bt = tt.kN,
              Kt = bt && 1 === bt.length ? bt[0] : null;
            let Ct = -1;
            if (Wt && Kt && (0, dt.n)(tt.material)) {
              const bt = tt.position,
                dt = Dt.x - bt.x,
                Kt = Dt.y - bt.y,
                Wt = Dt.z - bt.z,
                Qt = dt - It,
                Vt = Kt - It,
                pt = Wt - It,
                nt = Math.sqrt(Qt * Qt + Vt * Vt + pt * pt) + Tt;
              Ct = (0, qt.l)(jt, dt, Kt, Wt, (0, qt.g)(nt, Jt))
            }
            if (Kt && Ct !== tt._noaFaceMask) {
              tt._noaFaceMask = Ct;
              let bt = 0,
                qt = jt[dt.e]; - 1 !== Ct && (qt = Qt(jt, Ct, pt), bt = pt[0]), tt._noaFaceCount = qt, Kt.indexStart = 6 * bt, Kt.indexCount = 6 * qt, Kt.setBoundingInfo(tt.aE())
            }
          }
          jt && 0 === tt._noaFaceCount || (nt[rt++] = tt)
        }
        tt.length = rt
      }
    }
  },
  38913: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      h: () => Dt
    });
    const dt = new WeakSet;
    let qt = 0;
    const Kt = new Set;

    function Wt(tt, jt) {
      tt._data = jt
    }

    function Dt(tt) {
      var jt, bt;
      (null !== (jt = null === (bt = tt.getBuffer()) || void 0 === bt ? void 0 : bt.EJ) && void 0 !== jt ? jt : 0) > 0 && (dt.add(tt), 0 === qt ? Wt(tt, null) : Kt.add(tt))
    }

    function Qt(tt) {
      qt++;
      for (const bt of function(tt) {
          const jt = new Set;
          for (const qt of tt) {
            const tt = qt.geometry;
            for (const qt of Object.values(null !== (bt = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== bt ? bt : {})) {
              var bt;
              const tt = qt.getWrapperBuffer();
              dt.has(tt) && jt.add(tt)
            }
          }
          return jt
        }(tt)) bt.getData() || Ct(bt), Kt.add(bt);
      let jt = !0;
      return () => {
        if (jt && (jt = !1, qt--, 0 === qt)) {
          for (const tt of Kt) Wt(tt, null);
          Kt.clear()
        }
      }
    }

    function Ct(tt) {
      const jt = tt.getBuffer();
      if (!jt || !(jt.EJ > 0)) return;
      const bt = tt._engine,
        dt = new Uint8Array(jt.EJ);
      bt.bindArrayBuffer(jt), bt._gl.getBufferSubData(bt._gl.ARRAY_BUFFER, 0, dt), bt._resetVertexBufferBinding(), Wt(tt, dt)
    }
  },
  38917: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Kt,
      h: () => Qt,
      i: () => dt,
      j: () => Dt,
      k: () => qt,
      n: () => Ct
    });
    const dt = 6,
      qt = [0, 2, 4, 1, 3, 5, 0, 2],
      Kt = 6,
      Wt = [1, 0, 3, 2, 5, 4];
    for (let Jt = Kt; Jt < qt.length; Jt++)
      if (qt[Jt] !== qt[Jt - Kt]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Dt = qt.length + 1,
      Qt = (() => {
        const tt = [];
        for (let jt = 0; jt < Kt; jt++) tt[qt[jt]] = jt;
        return tt
      })();

    function Ct(tt) {
      return !!tt && tt.backFaceCulling && (0 === tt.transparencyMode || 1 === tt.transparencyMode)
    }
  },
  38925: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Qt,
      k: () => Jt,
      l: () => Ct,
      n: () => Tt
    });
    var dt = bt(38917);
    const qt = 1 / 16,
      Kt = 1 / 64,
      Wt = 2048;
    dt.i;

    function Dt(tt, jt, bt) {
      return Math.min(Math.abs(tt[0] * jt), Math.abs(tt[5] * bt)) / 2
    }

    function Qt(tt, jt) {
      return qt + Kt * tt * tt / jt
    }

    function Ct(tt, jt, bt, qt, Kt) {
      const Wt = dt.j;
      return Jt(tt[Wt], tt[Wt + 1], tt[Wt + 2], tt[Wt + 3], tt[Wt + 4], tt[Wt + 5], jt, bt, qt, Kt)
    }

    function Jt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
      return (Wt <= tt - Ct ? 0 : 1) | (Wt >= jt + Ct ? 0 : 2) | (Dt <= bt - Ct ? 0 : 4) | (Dt >= dt + Ct ? 0 : 8) | (Qt <= qt - Ct ? 0 : 16) | (Qt >= Kt + Ct ? 0 : 32)
    }
    const Vt = (() => {
        const tt = [];
        for (let jt = 0; jt < dt.k.length; jt++) {
          let bt = 0;
          for (let qt = jt + 1; qt <= dt.k.length; qt++) {
            const Kt = 1 << dt.k[qt - 1];
            if (bt & Kt) break;
            bt |= Kt, tt.push({
              start: jt,
              end: qt,
              jt: bt
            })
          }
        }
        return tt
      })(),
      pt = [];

    function It(tt, jt) {
      const bt = dt.h[jt];
      return tt[bt + 1] - tt[bt]
    }

    function Tt(tt, jt, bt) {
      let qt = 0;
      for (let Wt = 0; Wt < dt.i; Wt++) It(tt, Wt) > 0 && (qt |= 1 << Wt);
      if (0 === (jt &= qt)) return 0;
      if (jt === qt) return bt[0] = 0, bt[1] = tt[dt.e], 1;
      let Kt = null,
        Dt = 1 / 0;
      for (const Ct of function(tt) {
          let jt = pt[tt];
          if (jt) return jt;
          const bt = new Map,
            dt = (tt, jt) => {
              const dt = 4 * tt + jt.length / 2;
              bt.has(dt) || bt.set(dt, {
                jt: tt,
                windows: jt
              })
            };
          for (const Kt of Vt)
            if ((Kt.jt & tt) === tt && dt(Kt.jt, [Kt.start, Kt.end]), 0 !== (Kt.jt & tt))
              for (const jt of Vt) jt.start < Kt.end || 0 !== (Kt.jt & jt.jt) || 0 === (jt.jt & tt) || ((Kt.jt | jt.jt) & tt) !== tt || dt(Kt.jt | jt.jt, [Kt.start, Kt.end, jt.start, jt.end]);
          const qt = [...bt.values()];
          return jt = qt.filter((tt => !qt.some((jt => jt !== tt && (jt.jt & tt.jt) === jt.jt && jt.windows.length <= tt.windows.length)))), pt[tt] = jt, jt
        }(jt)) {
        let bt = (Ct.windows.length / 2 - 1) * Wt;
        const Qt = Ct.jt & ~jt & qt;
        for (let jt = 0; jt < dt.i; jt++) Qt & 1 << jt && (bt += It(tt, jt));
        bt < Dt && (Kt = Ct, Dt = bt)
      }
      const Qt = Kt.windows;
      for (let dt = 0; dt < Qt.length; dt += 2) {
        const jt = tt[Qt[dt]];
        bt[dt] = jt, bt[dt + 1] = tt[Qt[dt + 1]] - jt
      }
      return Qt.length / 2
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);