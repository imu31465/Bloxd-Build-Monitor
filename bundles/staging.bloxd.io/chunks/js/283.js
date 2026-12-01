export const id = 283;
export const ids = [283];
export const modules = {
  43867: (ee, Me, Pe) => {
    Pe.d(Me, {
      noaDevTools: () => Ke
    });
    var Be = Pe(39926),
      fe = Pe(39907),
      Ee = Pe(2595),
      Ne = Pe(2034),
      Qe = Pe(43795);

    function Fe(ee) {
      const {
        SK: Me
      } = ee, Pe = Me.engine, Be = {
        width: Pe.getRenderWidth(),
        height: Pe.getRenderHeight()
      };
      return {
        canvas: Pe.getRenderingCanvas(),
        maxTextureSize: Pe.getCaps().maxTextureSize,
        mK: () => !ee.rK,
        resize: (ee, Me) => {
          Pe.setSize(ee, Me)
        },
        restoreSize: () => {
          Pe.setSize(Be.width, Be.height), Me.resize()
        },
        onFrameDrawn: Pe => {
          const Be = () => {
            Me.ZJ && Pe()
          };
          return ee.on("afterRender", Be), () => {
            ee.off("afterRender", Be)
          }
        }
      }
    }
    var ge = Pe(35973);

    function Ue(ee, Me) {
      let {
        width: ge,
        height: Ue,
        colouring: Ke
      } = Me;
      const ke = "normals" === Ke,
        ie = "depth" === Ke;
      return new Promise((Me => {
        try {
          const de = (0, Ee.h)();
          if (de.SK.km) return "screenshot" !== ee || null !== Ke ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Me()) : void(0, Qe.g)(Fe(de), ge, Ue).finally(Me);
          const me = de.SK.engine,
            Oe = de.SK.oW(),
            Re = ge,
            ue = Ue;
          Promise.all([Promise.all([Pe.e(302), Pe.e(303), Pe.e(279)]).then((() => Pe(65983))), Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(304), Pe.e(307), Pe.e(645), Pe.e(284)]).then((() => Pe(65991))), Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(312), Pe.e(286)]).then((() => Pe(65995))), Pe.e(686).then((() => Pe(66004))), Promise.all([Pe.e(277), Pe.e(273)]).then((() => Pe(39545))), Pe.e(301).then((() => Pe(66012))), Pe.e(282).then((() => Pe(66014)))]).then((Ee => {
            const {
              CreateScreenshotUsingRenderTarget: Qe
            } = Ee[1], {
              ShaderMaterial: Fe
            } = Ee[2], {
              ShaderLanguage: ge
            } = Ee[3], {
              qd: Ue
            } = Ee[4], {
              registerDevtoolsShader: Ke
            } = Ee[6], de = ge.GLSL, Ze = new Map, Se = Oe.meshes.filter((ee => ee.material));
            let re = !1,
              Ie = null;

            function De() {
              var ee;
              re && (re = !1, (0, Be.e)(Oe.meshes, !1)), null === (ee = Ie) || void 0 === ee || ee(), Ie = null, Se.forEach((ee => {
                const Me = Ze.get(ee);
                Me && (ee.material = Me)
              }))
            }
            if (ke) {
              const ee = [],
                Me = [];
              Se.forEach((Pe => {
                const Be = Pe.name.toLowerCase(),
                  fe = Pe.TY().boundingBox.center,
                  Ee = Oe.activeCamera.position.subtract(fe).length();
                Be.includes("sky") || Be.includes("background") || Be.includes("environment") || Ee > 1e3 ? Me.push(Pe) : ee.push(Pe)
              })), Ke("devtoolsNormal", de);
              const Pe = new Fe("normalMaterial", Oe, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: de
              });
              Ke("devtoolsWhite", de);
              const Be = new Fe("whiteMaterial", Oe, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: de
              });
              ee.forEach((ee => {
                Ze.set(ee, ee.material), ee.material = Pe
              })), Me.forEach((ee => {
                Ze.set(ee, ee.material), ee.material = Be
              }))
            } else if (ie) {
              Ke("devtoolsDepth", de);
              const ee = Oe.activeCamera.position;
              let Me = 0,
                Pe = 1 / 0;
              Se.forEach((Be => {
                const fe = Be.name.toLowerCase();
                if (fe.includes("sky") || fe.includes("background") || fe.includes("environment")) return;
                const Ee = Be.TY().boundingBox.center,
                  Ne = Ue.TransformCoordinates(Ee, Be.getWorldMatrix()),
                  Qe = ee.subtract(Ne).length();
                Qe > 1e3 || (Me = Math.max(Me, Qe), Pe = Math.min(Pe, Qe))
              }));
              const Be = Me - Pe;
              Me += .1 * Be, Pe = Math.max(0, Pe - .1 * Be), console.log(`Depth range: min=${Pe.toFixed(2)}, max=${Me.toFixed(2)}, range=${Be.toFixed(2)}`), Be < 1 && (Me = Pe + 10);
              const fe = new Fe("depthMaterial", Oe, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: de
              });
              fe.setVector3("cameraPosition", ee), fe.setFloat("maxDepth", Me), fe.setFloat("minDepth", Pe), Se.forEach((ee => {
                Ze.set(ee, ee.material), ee.material = fe
              }))
            }
            if ((0, Be.e)(Oe.meshes, !0), re = !0, "glb" === ee && (Ie = (0, fe.b)(Oe.meshes)), "screenshot" === ee) {
              let ee = `bloxd-screenshot-${Re}x${ue}-${Date.now()}.png`;
              ke ? ee = `bloxd-screenshot-normals-${Re}x${ue}-${Date.now()}.png` : ie && (ee = `bloxd-screenshot-depth-${Re}x${ue}-${Date.now()}.png`), Qe(me, Oe.activeCamera, {
                width: Re,
                height: ue
              }, (function(Pe) {
                De(), fetch(Pe).then((function(ee) {
                  return ee.blob()
                })).then((function(Pe) {
                  (0, Ne.downloadBlob)(Pe, ee), Me()
                })).catch((function(ee) {
                  console.error("Error processing screenshot:", ee), Me()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), De(), Me()
              }))
            } else {
              let ee = "PO";
              ke ? ee = "scene-normals" : ie && (ee = "scene-depth"), ke || ie ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ee
                  } = await Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(309), Pe.e(285)]).then((() => Pe(43273))), {
                    Color3: Me
                  } = await Promise.all([Pe.e(278), Pe.e(281)]).then((() => Pe(39666))), Be = [], fe = [];
                  if (Se.forEach((ee => {
                      const Me = ee.name.toLowerCase(),
                        Pe = ee.TY().boundingBox.center,
                        Ee = Oe.activeCamera.position.subtract(Pe).length();
                      Me.includes("sky") || Me.includes("background") || Me.includes("environment") || Ee > 1e3 ? fe.push(ee) : Be.push(ee)
                    })), ke) Be.forEach(((Pe, Be) => {
                    const fe = Pe.getVerticesData("normal");
                    if (fe) {
                      const Ee = [];
                      for (let ee = 0; ee < fe.length; ee += 3) {
                        const Me = Math.abs(fe[ee]),
                          Pe = Math.abs(fe[ee + 1]),
                          Be = Math.abs(fe[ee + 2]);
                        Ee.push(Me, Pe, Be, 1)
                      }
                      Pe.setVerticesData("color", Ee);
                      const Ne = new ee(`vertexColorMat_${Be}`, Oe);
                      Ne.disableLighting = !0, Ne.emissiveColor = new Me(1, 1, 1), Ne.specularColor = new Me(0, 0, 0), Pe.material = Ne
                    }
                  })), fe.forEach(((Pe, Be) => {
                    const fe = Pe.getVerticesData("position");
                    if (fe) {
                      const Ee = [],
                        Ne = fe.length / 3;
                      for (let ee = 0; ee < Ne; ee++) Ee.push(1, 1, 1, 1);
                      Pe.setVerticesData("color", Ee);
                      const Qe = new ee(`whiteMat_${Be}`, Oe);
                      Qe.disableLighting = !0, Qe.emissiveColor = new Me(1, 1, 1), Qe.specularColor = new Me(0, 0, 0), Pe.material = Qe
                    }
                  }));
                  else if (ie) {
                    const Pe = Oe.activeCamera.position;
                    let fe = 0,
                      Ee = 1 / 0;
                    Be.forEach((ee => {
                      const Me = ee.TY().boundingBox.center,
                        Be = Ue.TransformCoordinates(Me, ee.getWorldMatrix()),
                        Ne = Pe.subtract(Be).length();
                      fe = Math.max(fe, Ne), Ee = Math.min(Ee, Ne)
                    }));
                    const Ne = fe - Ee;
                    fe += .1 * Ne, Ee = Math.max(0, Ee - .1 * Ne), Ne < 1 && (fe = Ee + 10), Se.forEach(((Be, Ne) => {
                      const Qe = Be.name.toLowerCase(),
                        Fe = Be.TY().boundingBox.center,
                        ge = Ue.TransformCoordinates(Fe, Be.getWorldMatrix()),
                        Ke = Pe.subtract(ge).length();
                      if (!(Qe.includes("sky") || Qe.includes("background") || Qe.includes("environment") || Ke > 1e3)) {
                        const Pe = 1 - Math.min(Math.max((Ke - Ee) / (fe - Ee), 0), 1),
                          Qe = new ee(`depthMat_${Ne}`, Oe);
                        Qe.diffuseColor = new Me(Pe, Pe, Pe), Qe.specularColor = new Me(0, 0, 0), Be.material = Qe
                      }
                    }))
                  }
                })().then((() => Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(645), Pe.e(290), Pe.e(311), Pe.e(276)]).then((() => Pe(66018))))).then((Me => Me.GLTF2Export.GLBAsync(Oe, ee))).then((ee => {
                  De(), ee.downloadFiles(), Me()
                })).catch((ee => {
                  console.error("Error exporting GLB:", ee), De(), Me()
                }))
              }), 100) : Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(645), Pe.e(290), Pe.e(311), Pe.e(276)]).then((() => Pe(66018))).then((Pe => {
                Pe.GLTF2Export.GLBAsync(Oe, ee).then((ee => {
                  De(), ee.downloadFiles(), Me()
                })).catch((ee => {
                  console.error("Error exporting GLB:", ee), De(), Me()
                }))
              })).catch((ee => {
                console.error("Error importing serializers:", ee), De(), Me()
              }))
            }
          })).catch((ee => {
            console.error("Error downloading the scene:", ee), Me()
          }))
        } catch (de) {
          console.error("Error taking screenshot:", de), Me()
        }
      }))
    }
    const Ke = new class {
      constructor() {
        this.tools = ge.ALL_DEV_TOOLS
      }
      downloadScene(ee, Me) {
        return Ue(ee, Me)
      }
      async setAmbientLightIntensity(ee) {
        const {
          Color3: Me
        } = await Promise.all([Pe.e(278), Pe.e(281)]).then((() => Pe(39666)));
        (0, Ee.h)().SK.oW().ambientColor = Me.FromArray([ee, ee, ee])
      }
      capturePhoto(ee, Me, Pe) {
        return function(ee, Me, Pe, Be) {
          return (0, Qe.e)(Fe(ee), Me, Pe, Be)
        }((0, Ee.h)(), ee, Me, Pe)
      }
      snapshotNextFrame() {
        return (0, Qe.i)(Fe((0, Ee.h)()))
      }
    }
  },
  43795: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      g: () => ge,
      i: () => Fe
    });
    var Be = Pe(2047);
    const fe = 33177600,
      Ee = 3e4;
    let Ne = !1;

    function Qe(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Qe = 1,
        type: Fe = "image/png",
        quality: ge
      } = Be;
      return ee.mK() ? Ne ? Promise.reject(new Error("A screenshot is already being taken")) : (Ne = !0, new Promise(((Be, Ue) => {
        let Ke, ke = 2,
          ie = null;
        const de = () => {
          var Me;
          Ne = !1, null === (Me = ie) || void 0 === Me || Me(), clearTimeout(Ke);
          try {
            ee.restoreSize()
          } catch (Pe) {
            console.error("A screenshot couldn't size the canvas back", Pe)
          }
        };
        Ke = setTimeout((() => {
          de(), Ue(new Error("No frame was drawn to capture"))
        }), Ee);
        try {
          const Be = function(ee, Me, Pe) {
            const Be = Math.max(1, ee),
              Ee = Math.max(1, Me),
              Ne = Math.min(1, Pe / Math.max(Be, Ee), Math.sqrt(fe / (Be * Ee)));
            return {
              width: Math.max(1, Math.floor(Be * Ne)),
              height: Math.max(1, Math.floor(Ee * Ne))
            }
          }(Me, Pe, ee.maxTextureSize);
          ee.resize(Be.width, Be.height, Qe * Be.width / Math.max(1, Me))
        } catch (me) {
          return de(), void Ue(me)
        }
        ie = ee.onFrameDrawn((() => {
          if (ke--, ke > 0) return;
          const {
            canvas: Me
          } = ee, Pe = {
            width: Me.width,
            height: Me.height
          };
          try {
            "toBlob" in Me ? Me.toBlob((ee => {
              ee ? Be({
                blob: ee,
                ...Pe
              }) : Ue(new Error("The canvas gave no image"))
            }), Fe, ge) : Me.convertToBlob({
              type: Fe,
              quality: ge
            }).then((ee => {
              Be({
                blob: ee,
                ...Pe
              })
            }), Ue)
          } catch (me) {
            Ue(me)
          } finally {
            de()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Fe(ee) {
      return ee.mK() ? new Promise(((Me, Pe) => {
        let Be;
        const fe = ee.onFrameDrawn((() => {
          fe(), clearTimeout(Be), createImageBitmap(ee.canvas).then(Me, Pe)
        }));
        Be = setTimeout((() => {
          fe(), Pe(new Error("No frame was drawn to take"))
        }), Ee)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function ge(ee, Me, Pe) {
      try {
        const fe = await Qe(ee, Me, Pe);
        (0, Be.d)(fe.blob, `bloxd-screenshot-${fe.width}x${fe.height}-${Date.now()}.png`)
      } catch (fe) {
        console.error("Error taking screenshot:", fe)
      }
    }
  },
  39926: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      e: () => Qe,
      f: () => Ne
    });
    var Be = Pe(39919),
      fe = Pe(39929);
    let Ee = 0;

    function Ne(ee, Me) {
      const Pe = ee;
      Pe._noaFaceGroups = null !== Me && void 0 !== Me ? Me : null, Pe._noaFaceEpoch = -1, Pe._noaFaceMask = -1, Pe._noaFaceCount = -1, Pe._noaFaceMaterial = null;
      const Be = ee.aJ;
      Be && 1 === Be.length && (Be[0].indexStart = 0, Be[0].indexCount = ee.getTotalIndices())
    }

    function Qe(ee, Me) {
      if (Me) {
        Ee++;
        for (const Me of ee) {
          const ee = Me._noaFaceGroups;
          ee && Ne(Me, ee)
        }
      } else Ee = Math.max(0, Ee - 1)
    }

    function Fe(ee, Me, Pe) {
      let fe = -1,
        Ee = 0;
      for (let Ne = 0; Ne < Be.f; Ne++) {
        const Pe = ee[Ne],
          Qe = ee[Ne + 1];
        Qe > Pe && Me & 1 << Be.c[Ne] && (fe < 0 && (fe = Pe), Ee = Qe)
      }
      return fe < 0 ? (Pe[0] = 0, Pe[1] = 0, 0) : (Pe[0] = fe, Pe[1] = Ee - fe, Ee - fe)
    }
    class ge {
      constructor(ee, Me) {
        this.UK = ee, this.engine = Me, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ee, Me) {
        if (!Me) return;
        const Pe = Me.getProjectionMatrix().m,
          Ne = 0 === Ee && 0 === Pe[15],
          Qe = Me.globalPosition,
          {
            engine: ge
          } = this,
          Ue = Ne ? (0, fe.b)(Pe, ge.getRenderWidth(), ge.getRenderHeight()) : 0;
        Qe.x === this.eyeX && Qe.y === this.eyeY && Qe.z === this.eyeZ && Ue === this.focalPx && Ne === this.culling || (this.epoch++, this.eyeX = Qe.x, this.eyeY = Qe.y, this.eyeZ = Qe.z, this.focalPx = Ue, this.culling = Ne);
        const {
          epoch: Ke,
          range: ke
        } = this, ie = this.UK / 2, de = ie * Math.sqrt(3), me = ee.data, Oe = ee.length;
        let Re = 0;
        for (let Ee = 0; Ee < Oe; Ee++) {
          const ee = me[Ee],
            Me = ee._noaFaceGroups;
          if (Me && (ee._noaFaceEpoch !== Ke || ee._noaFaceMaterial !== ee.material)) {
            ee._noaFaceEpoch = Ke, ee._noaFaceMaterial = ee.material;
            const Pe = ee.aJ,
              Ee = Pe && 1 === Pe.length ? Pe[0] : null;
            let ge = -1;
            if (Ne && Ee && (0, Be.s)(ee.material)) {
              const Pe = ee.position,
                Be = Qe.x - Pe.x,
                Ee = Qe.y - Pe.y,
                Ne = Qe.z - Pe.z,
                Fe = Be - ie,
                Ke = Ee - ie,
                ke = Ne - ie,
                me = Math.sqrt(Fe * Fe + Ke * Ke + ke * ke) + de;
              ge = (0, fe.i)(Me, Be, Ee, Ne, (0, fe.f)(me, Ue))
            }
            if (Ee && ge !== ee._noaFaceMask) {
              ee._noaFaceMask = ge;
              let Pe = 0,
                fe = Me[Be.f]; - 1 !== ge && (fe = Fe(Me, ge, ke), Pe = ke[0]), ee._noaFaceCount = fe, Ee.indexStart = 6 * Pe, Ee.indexCount = 6 * fe, Ee.setBoundingInfo(ee.TY())
            }
          }
          Me && 0 === ee._noaFaceCount || (me[Re++] = ee)
        }
        ee.length = Re
      }
    }
  },
  39907: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      f: () => Qe
    });
    const Be = new WeakSet;
    let fe = 0;
    const Ee = new Set;

    function Ne(ee, Me) {
      ee._data = Me
    }

    function Qe(ee) {
      var Me, Pe;
      (null !== (Me = null === (Pe = ee.getBuffer()) || void 0 === Pe ? void 0 : Pe.TK) && void 0 !== Me ? Me : 0) > 0 && (Be.add(ee), 0 === fe ? Ne(ee, null) : Ee.add(ee))
    }

    function Fe(ee) {
      fe++;
      for (const Pe of function(ee) {
          const Me = new Set;
          for (const fe of ee) {
            const ee = fe.geometry;
            for (const fe of Object.values(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.getVertexBuffers()) && void 0 !== Pe ? Pe : {})) {
              var Pe;
              const ee = fe.getWrapperBuffer();
              Be.has(ee) && Me.add(ee)
            }
          }
          return Me
        }(ee)) Pe.getData() || ge(Pe), Ee.add(Pe);
      let Me = !0;
      return () => {
        if (Me && (Me = !1, fe--, 0 === fe)) {
          for (const ee of Ee) Ne(ee, null);
          Ee.clear()
        }
      }
    }

    function ge(ee) {
      const Me = ee.getBuffer();
      if (!Me || !(Me.TK > 0)) return;
      const Pe = ee._engine,
        Be = new Uint8Array(Me.TK);
      Pe.bindArrayBuffer(Me), Pe._gl.getBufferSubData(Pe._gl.ARRAY_BUFFER, 0, Be), Pe._resetVertexBufferBinding(), Ne(ee, Be)
    }
  },
  39919: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      f: () => Ee,
      h: () => Fe,
      i: () => Be,
      m: () => Qe,
      q: () => fe,
      s: () => ge
    });
    const Be = 6,
      fe = [0, 2, 4, 1, 3, 5, 0, 2],
      Ee = 6,
      Ne = [1, 0, 3, 2, 5, 4];
    for (let Ue = Ee; Ue < fe.length; Ue++)
      if (fe[Ue] !== fe[Ue - Ee]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Qe = fe.length + 1,
      Fe = (() => {
        const ee = [];
        for (let Me = 0; Me < Ee; Me++) ee[fe[Me]] = Me;
        return ee
      })();

    function ge(ee) {
      return !!ee && ee.backFaceCulling && (0 === ee.transparencyMode || 1 === ee.transparencyMode)
    }
  },
  39929: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      f: () => Fe,
      g: () => Ue,
      i: () => ge,
      l: () => de
    });
    var Be = Pe(39919);
    const fe = 1 / 16,
      Ee = 1 / 64,
      Ne = 2048;
    Be.i;

    function Qe(ee, Me, Pe) {
      return Math.min(Math.abs(ee[0] * Me), Math.abs(ee[5] * Pe)) / 2
    }

    function Fe(ee, Me) {
      return fe + Ee * ee * ee / Me
    }

    function ge(ee, Me, Pe, fe, Ee) {
      const Ne = Be.m;
      return Ue(ee[Ne], ee[Ne + 1], ee[Ne + 2], ee[Ne + 3], ee[Ne + 4], ee[Ne + 5], Me, Pe, fe, Ee)
    }

    function Ue(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
      return (Ne <= ee - ge ? 0 : 1) | (Ne >= Me + ge ? 0 : 2) | (Qe <= Pe - ge ? 0 : 4) | (Qe >= Be + ge ? 0 : 8) | (Fe <= fe - ge ? 0 : 16) | (Fe >= Ee + ge ? 0 : 32)
    }
    const Ke = (() => {
        const ee = [];
        for (let Me = 0; Me < Be.q.length; Me++) {
          let Pe = 0;
          for (let fe = Me + 1; fe <= Be.q.length; fe++) {
            const Ee = 1 << Be.q[fe - 1];
            if (Pe & Ee) break;
            Pe |= Ee, ee.push({
              start: Me,
              end: fe,
              Me: Pe
            })
          }
        }
        return ee
      })(),
      ke = [];

    function ie(ee, Me) {
      const Pe = Be.h[Me];
      return ee[Pe + 1] - ee[Pe]
    }

    function de(ee, Me, Pe) {
      let fe = 0;
      for (let Ne = 0; Ne < Be.i; Ne++) ie(ee, Ne) > 0 && (fe |= 1 << Ne);
      if (0 === (Me &= fe)) return 0;
      if (Me === fe) return Pe[0] = 0, Pe[1] = ee[Be.f], 1;
      let Ee = null,
        Qe = 1 / 0;
      for (const ge of function(ee) {
          let Me = ke[ee];
          if (Me) return Me;
          const Pe = new Map,
            Be = (ee, Me) => {
              const Be = 4 * ee + Me.length / 2;
              Pe.has(Be) || Pe.set(Be, {
                Me: ee,
                windows: Me
              })
            };
          for (const Ee of Ke)
            if ((Ee.Me & ee) === ee && Be(Ee.Me, [Ee.start, Ee.end]), 0 !== (Ee.Me & ee))
              for (const Me of Ke) Me.start < Ee.end || 0 !== (Ee.Me & Me.Me) || 0 === (Me.Me & ee) || ((Ee.Me | Me.Me) & ee) !== ee || Be(Ee.Me | Me.Me, [Ee.start, Ee.end, Me.start, Me.end]);
          const fe = [...Pe.values()];
          return Me = fe.filter((ee => !fe.some((Me => Me !== ee && (Me.Me & ee.Me) === Me.Me && Me.windows.length <= ee.windows.length)))), ke[ee] = Me, Me
        }(Me)) {
        let Pe = (ge.windows.length / 2 - 1) * Ne;
        const Fe = ge.Me & ~Me & fe;
        for (let Me = 0; Me < Be.i; Me++) Fe & 1 << Me && (Pe += ie(ee, Me));
        Pe < Qe && (Ee = ge, Qe = Pe)
      }
      const Fe = Ee.windows;
      for (let Be = 0; Be < Fe.length; Be += 2) {
        const Me = ee[Fe[Be]];
        Pe[Be] = Me, Pe[Be + 1] = ee[Fe[Be + 1]] - Me
      }
      return Fe.length / 2
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);