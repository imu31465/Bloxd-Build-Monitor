export const id = 286;
export const ids = [286];
export const modules = {
  41782: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => mJ
    });
    cJ(7528);
    var eJ = cJ(45),
      sJ = cJ(41786),
      nJ = cJ(42033),
      WJ = cJ(42150),
      PJ = cJ(42198),
      xJ = cJ(42221),
      FJ = cJ(38699),
      iJ = cJ(38576),
      hJ = cJ(42362),
      SJ = cJ(42424),
      RJ = (cJ(42458), cJ(1247)),
      CJ = cJ(186),
      tJ = cJ(1201),
      gJ = cJ(16),
      pJ = cJ(3940),
      qJ = cJ(1536),
      jJ = cJ(1409),
      IJ = cJ(7521),
      wJ = cJ(7532),
      LJ = cJ(5239),
      AJ = cJ(1317);
    const bJ = 1.2,
      EJ = .2,
      HJ = .0066 * Math.PI / 180,
      aJ = new Set(["Escape", "KeyG"]),
      vJ = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      zJ = "ArrowUp",
      QJ = new Set([...Object.keys(vJ), zJ, "ArrowDown"]),
      VJ = 32,
      GJ = 1,
      kJ = 10,
      dJ = "F4",
      MJ = "Period",
      YJ = Math.PI / 2 - .001,
      uJ = Math.PI / 6,
      OJ = Math.PI / 6,
      KJ = 1.08,
      lJ = [{
        name: "X",
        direction: [1, 0, 0],
        colour: "#e5534b"
      }, {
        name: "Y",
        direction: [0, 1, 0],
        colour: "#57ab5a"
      }, {
        name: "Z",
        direction: [0, 0, 1],
        colour: "#539bf5"
      }],
      NJ = 24,
      yJ = 7,
      DJ = 4,
      BJ = .01,
      rJ = 4;

    function mJ(JJ) {
      let {
        heatmap: ZJ,
        scale: cJ,
        fullyOpaqueFrom: GJ,
        bounds: uJ,
        fitBounds: OJ,
        schematic: KJ,
        controls: lJ,
        onStepTime: NJ,
        onShowAllTime: yJ,
        onTogglePlaying: DJ,
        getReadout: rJ = null
      } = JJ;
      const {
        t: mJ
      } = (0, tJ.y)(), {
        clientEscMenuOptions: nZ
      } = (0, gJ.n)(["clientEscMenuOptions"]), xZ = (0, eJ.useRef)(null), FZ = (0, eJ.useRef)(null), iZ = (0, eJ.useRef)(null), hZ = (0, pJ.b)(xZ), [SZ, RZ] = (0, eJ.useState)(!1), [CZ, tZ] = (0, eJ.useState)(!1), [gZ, pZ] = (0, eJ.useState)(!0), qZ = (0, eJ.useRef)(!1), [jZ, IZ] = (0, eJ.useState)(!1), wZ = CZ || !gZ && jZ, [LZ, AZ] = (0, eJ.useState)(!1), [bZ, EZ] = (0, eJ.useState)(!0), [HZ, aZ] = (0, eJ.useState)(null), vZ = uJ.min, [zZ, QZ] = (0, eJ.useState)(vZ);
      zZ[0] === vZ[0] && zZ[1] === vZ[1] && zZ[2] === vZ[2] || (QZ(vZ), null !== HZ && aZ({
        ...HZ,
        position: WZ(HZ.position, WZ(zZ, PZ(vZ, -1)))
      }));
      const VZ = (0, eJ.useMemo)((() => function(JJ) {
          return [JJ.max[0] - JJ.min[0] + 1, JJ.max[1] - JJ.min[1] + 1, JJ.max[2] - JJ.min[2] + 1]
        }(uJ)), [uJ]),
        GZ = (0, eJ.useMemo)((() => function(JJ, ZJ) {
          const cJ = [],
            eJ = [];
          for (const [sJ, nJ] of Object.entries(JJ.frequencies)) {
            const JJ = Number(sJ);
            for (const [sJ, WJ] of Object.entries(nJ)) {
              const nJ = Number(sJ);
              for (const [sJ, PJ] of Object.entries(WJ)) PJ <= 0 || (cJ.push(JJ - ZJ[0], nJ - ZJ[1], Number(sJ) - ZJ[2]), eJ.push(PJ))
            }
          }
          return {
            positions: Int32Array.from(cJ),
            values: Float64Array.from(eJ),
            count: eJ.length
          }
        }(ZJ, vZ)), [ZJ, vZ]),
        kZ = bJ * nZ.cameraFOV / 100,
        dZ = hZ.height > 0 ? hZ.width / hZ.height : 1,
        MZ = (0, eJ.useMemo)((() => function(JJ, ZJ) {
          return {
            min: [JJ.min[0] - ZJ[0], JJ.min[1] - ZJ[1], JJ.min[2] - ZJ[2]],
            max: [JJ.max[0] - ZJ[0] + 1, JJ.max[1] - ZJ[1] + 1, JJ.max[2] - ZJ[2] + 1]
          }
        }(OJ, vZ)), [OJ, vZ]),
        YZ = cZ(MZ, dZ, kZ),
        uZ = null !== HZ && void 0 !== HZ ? HZ : YZ,
        OZ = (0, eJ.useRef)({
          fittedView: YZ,
          fieldOfView: kZ,
          mouseSensitivity: nZ.mouseSensitivity,
          canLock: gZ
        });
      OZ.current = {
        fittedView: YZ,
        fieldOfView: kZ,
        mouseSensitivity: nZ.mouseSensitivity,
        canLock: gZ
      };
      const KZ = (0, eJ.useMemo)((() => {
          if (!wZ) return null;
          const JJ = (JJ, cJ, eJ) => {
              var sJ, nJ, WJ;
              return null !== (sJ = null === (nJ = ZJ.frequencies[JJ + vZ[0]]) || void 0 === nJ || null === (WJ = nJ[cJ + vZ[1]]) || void 0 === WJ ? void 0 : WJ[eJ + vZ[2]]) && void 0 !== sJ ? sJ : 0
            },
            eJ = function(JJ, ZJ, cJ, eJ) {
              let sJ = 0,
                nJ = 1 / 0;
              for (const hJ of [0, 1, 2]) {
                if (0 === ZJ[hJ]) {
                  if (JJ[hJ] < 0 || JJ[hJ] > cJ[hJ]) return null;
                  continue
                }
                const eJ = (0 - JJ[hJ]) / ZJ[hJ],
                  WJ = (cJ[hJ] - JJ[hJ]) / ZJ[hJ];
                sJ = Math.max(sJ, Math.min(eJ, WJ)), nJ = Math.min(nJ, Math.max(eJ, WJ))
              }
              if (sJ > nJ) return null;
              const WJ = [0, 1, 2].map((eJ => Math.min(cJ[eJ] - 1, Math.max(0, Math.floor(JJ[eJ] + ZJ[eJ] * sJ))))),
                PJ = [0, 1, 2].map((JJ => Math.sign(ZJ[JJ]))),
                xJ = [0, 1, 2].map((cJ => {
                  if (0 === PJ[cJ]) return 1 / 0;
                  return ((PJ[cJ] > 0 ? WJ[cJ] + 1 : WJ[cJ]) - JJ[cJ]) / ZJ[cJ]
                })),
                FJ = [0, 1, 2].map((JJ => 0 === PJ[JJ] ? 1 / 0 : Math.abs(1 / ZJ[JJ])));
              let iJ = null;
              for (;;) {
                const JJ = eJ(WJ[0], WJ[1], WJ[2]);
                if (JJ >= 1) return WJ;
                JJ > 0 && (iJ = [WJ[0], WJ[1], WJ[2]]);
                const ZJ = xJ[0] < xJ[1] ? xJ[0] < xJ[2] ? 0 : 2 : xJ[1] < xJ[2] ? 1 : 2;
                if (xJ[ZJ] > nJ) return iJ;
                if (WJ[ZJ] += PJ[ZJ], xJ[ZJ] += FJ[ZJ], WJ[ZJ] < 0 || WJ[ZJ] >= cJ[ZJ]) return iJ
              }
            }(uZ.position, JZ(uZ), VZ, ((ZJ, eJ, sJ) => (0, IJ.v)(JJ(ZJ, eJ, sJ), cJ, GJ)));
          return null === eJ ? null : {
            x: eJ[0] + vZ[0],
            y: eJ[1] + vZ[1],
            z: eJ[2] + vZ[2],
            value: JJ(eJ[0], eJ[1], eJ[2])
          }
        }), [wZ, ZJ, vZ, uZ, VZ, cJ, GJ]),
        {
          keyHandlers: lZ
        } = (0, wJ.h)({
          isEnabled: wZ,
          claimedKeyCodes: QJ,
          cR: JJ => {
            aZ((ZJ => function(JJ, ZJ) {
              const cJ = [Math.sin(JJ.heading), 0, Math.cos(JJ.heading)],
                eJ = WZ(WZ(PZ(cJ, ZJ.forward), PZ(ZZ(JJ.heading), ZJ.right)), [0, ZJ.up, 0]);
              return {
                ...JJ,
                position: WZ(JJ.position, eJ)
              }
            }(null !== ZJ && void 0 !== ZJ ? ZJ : OZ.current.fittedView, JJ)))
          },
          onZoomChange: AZ
        });
      (0, eJ.useEffect)((() => {
        const JJ = FZ.current;
        if (!JJ) return;
        let ZJ;
        try {
          ZJ = function(JJ, ZJ) {
            const cJ = new sJ.d(JJ, !0, {
                stencil: !1
              }, !0),
              eJ = new nJ.c(cJ),
              [RJ, CJ, tJ] = IJ.N;
            eJ.clearColor = new FJ.b(RJ / 255, CJ / 255, tJ / 255, 1);
            const gJ = new WJ.d("Heatmap3DCamera", iJ.Jt.Zero(), eJ);
            gJ.fov = ZJ, gJ.minZ = .05;
            const pJ = new PJ.b("Heatmap3DLight", new iJ.Jt(.4, 1, -.6), eJ);
            pJ.diffuse = FJ.Color3.White(), pJ.groundColor = FJ.Color3.Black(), pJ.specular = FJ.Color3.Black();
            const qJ = new xJ.StandardMaterial("Heatmap3DCellMaterial", eJ);
            qJ.diffuseColor = new FJ.Color3(.4, .4, .4), qJ.emissiveColor = new FJ.Color3(.62, .62, .62), qJ.specularColor = FJ.Color3.Black();
            const jJ = (0, hJ.c)("Heatmap3DCells", {
              size: 1
            }, eJ);
            jJ.material = qJ, jJ.Rg = !1, jJ.oC = !0, jJ.isVisible = !1;
            const wJ = (0, hJ.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, eJ);
            wJ.material = qJ, wJ.hasVertexAlpha = !0, wJ.Rg = !1, wJ.oC = !0, wJ.isVisible = !1;
            const LJ = new xJ.StandardMaterial("Heatmap3DSchematicMaterial", eJ);
            LJ.diffuseColor = new FJ.Color3(.6, .6, .6), LJ.emissiveColor = new FJ.Color3(.4, .4, .4), LJ.specularColor = FJ.Color3.Black();
            const AJ = (0, hJ.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, eJ);
            AJ.material = LJ, AJ.Rg = !1, AJ.oC = !0, AJ.isVisible = !1;
            const bJ = (0, SJ.c)("Heatmap3DTarget", {
              lines: oJ([-.52, -.52, -.52], [.52, .52, .52])
            }, eJ);
            return bJ.color = new FJ.Color3(.06, .14, .23), bJ.renderingGroupId = 1, bJ.Rg = !1, bJ.isVisible = !1, {
              engine: cJ,
              hg: eJ,
              camera: gJ,
              cells: jJ,
              translucentCells: wJ,
              translucent: {
                vg: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: AJ,
              targetOutline: bJ,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ZJ,
              needsRender: !0
            }
          }(JJ, OZ.current.fieldOfView)
        } catch (cJ) {
          return console.error("Failed to start the 3D heatmap", cJ), void RZ(!0)
        }
        return iZ.current = ZJ, ZJ.engine.runRenderLoop((() => {
          const JJ = ZJ.camera;
          JJ.fov !== ZJ.targetFieldOfView && (JJ.fov += (ZJ.targetFieldOfView - JJ.fov) * (JJ.fov > ZJ.targetFieldOfView ? .3 : .2), Math.abs(ZJ.targetFieldOfView - JJ.fov) < 5e-4 && (JJ.fov = ZJ.targetFieldOfView), ZJ.needsRender = !0), ZJ.needsRender && (ZJ.hg.render(), ZJ.needsRender = !ZJ.hg.isReady() || !ZJ.engine.areAllEffectsReady())
        })), () => {
          iZ.current = null, ZJ.engine.dispose()
        }
      }), []), (0, eJ.useEffect)((() => {
        const JJ = FZ.current;
        if (!JJ) return;
        const ZJ = () => {
            qZ.current = !1, tZ(document.pointerLockElement === JJ)
          },
          cJ = () => {
            qZ.current && (qZ.current = !1, pZ(!1))
          },
          eJ = ZJ => {
            const cJ = !OZ.current.canLock && document.activeElement === JJ && 0 !== (1 & ZJ.buttons);
            if (document.pointerLockElement !== JJ && !cJ) return;
            const eJ = OZ.current.mouseSensitivity * HJ;
            aZ((JJ => function(JJ, ZJ, cJ) {
              const eJ = 2 * Math.PI;
              return {
                ...JJ,
                heading: ((JJ.heading + ZJ) % eJ + eJ) % eJ,
                pitch: Math.max(-YJ, Math.min(YJ, JJ.pitch + cJ))
              }
            }(null !== JJ && void 0 !== JJ ? JJ : OZ.current.fittedView, ZJ.movementX * eJ, ZJ.movementY * eJ)))
          };
        return document.addEventListener("pointerlockchange", ZJ), document.addEventListener("pointerlockerror", cJ), document.addEventListener("pointermove", eJ), () => {
          document.removeEventListener("pointerlockchange", ZJ), document.removeEventListener("pointerlockerror", cJ), document.removeEventListener("pointermove", eJ), document.pointerLockElement === JJ && (0, LJ.e)()
        }
      }), []), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && 0 !== hZ.width && 0 !== hZ.height && (JJ.engine.resize(), JJ.needsRender = !0)
      }), [hZ.width, hZ.height]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && (JJ.targetFieldOfView = kZ * (LZ ? EJ : 1))
      }), [kZ, LZ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && function(JJ, ZJ, cJ, eJ) {
          const sJ = [],
            nJ = [],
            WJ = [],
            PJ = [];
          for (let xJ = 0; xJ < ZJ.count; xJ++) {
            const JJ = ZJ.values[xJ],
              FJ = (0, IJ.v)(JJ, cJ, eJ);
            if (FJ <= 0) continue;
            const [iJ, hJ, SJ] = (0, IJ.o)((0, IJ.G)(JJ, cJ)), RJ = FJ >= 1;
            (RJ ? sJ : WJ).push(ZJ.positions[3 * xJ] + .5, ZJ.positions[3 * xJ + 1] + .5, ZJ.positions[3 * xJ + 2] + .5), (RJ ? nJ : PJ).push(iJ / 255, hJ / 255, SJ / 255, FJ)
          }
          UJ(JJ.cells, Float32Array.from(sJ), Float32Array.from(nJ), nJ.length / 4), JJ.translucent = {
            vg: Float32Array.from(WJ),
            colours: Float32Array.from(PJ),
            count: PJ.length / 4
          }, JJ.translucentSortedFrom = null, TJ(JJ), JJ.needsRender = !0
        }(JJ, GZ, cJ, GJ)
      }), [GZ, cJ, GJ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && function(JJ, ZJ) {
          JJ.chunkGridOrigin = ZJ, JJ.chunkGridCentre = null, XJ(JJ)
        }(JJ, uJ.min)
      }), [uJ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && function(JJ, ZJ, cJ) {
          const eJ = [],
            sJ = [];
          if (null !== ZJ) {
            const {
              positions: JJ,
              colours: nJ,
              count: WJ
            } = ZJ.surface;
            for (let ZJ = 0; ZJ < WJ; ZJ++) {
              const WJ = [JJ[3 * ZJ], JJ[3 * ZJ + 1], JJ[3 * ZJ + 2]];
              [0, 1, 2].every((JJ => WJ[JJ] >= cJ.min[JJ] - VJ && WJ[JJ] <= cJ.max[JJ] + VJ)) && (eJ.push(WJ[0] - cJ.min[0] + .5, WJ[1] - cJ.min[1] + .5, WJ[2] - cJ.min[2] + .5), sJ.push(nJ[3 * ZJ] / 255, nJ[3 * ZJ + 1] / 255, nJ[3 * ZJ + 2] / 255, 1))
            }
          }
          UJ(JJ.schematicBlocks, Float32Array.from(eJ), Float32Array.from(sJ), sJ.length / 4), JJ.needsRender = !0
        }(JJ, KJ, uJ)
      }), [KJ, uJ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && null !== JJ.chunkGrid && (JJ.chunkGrid.isVisible = bZ, JJ.needsRender = !0)
      }), [bZ, uJ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && function(JJ, ZJ, cJ) {
          const {
            camera: eJ
          } = JJ;
          eJ.position.set(ZJ.position[0], ZJ.position[1], ZJ.position[2]), eJ.rotation.set(ZJ.pitch, ZJ.heading, 0);
          const sJ = (kJ + 1) * CJ.h.kh * Math.sqrt(3);
          eJ.maxZ = Math.max(sJ, Math.hypot(...WZ(ZJ.position, PZ(sZ({
            min: [0, 0, 0],
            max: cJ
          }), -1))) + 2 * Math.hypot(...cJ)), XJ(JJ), TJ(JJ), JJ.needsRender = !0
        }(JJ, uZ, VZ)
      }), [uZ, VZ]), (0, eJ.useEffect)((() => {
        const JJ = iZ.current;
        null !== JJ && (JJ.targetOutline.isVisible = null !== KZ, null !== KZ && JJ.targetOutline.position.set(KZ.x - vZ[0] + .5, KZ.y - vZ[1] + .5, KZ.z - vZ[2] + .5), JJ.needsRender = !0)
      }), [KZ, vZ]);
      return (0, AJ.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: xZ,
        children: [(0, AJ.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: FZ,
          style: {
            width: `${hZ.width}px`,
            height: `${hZ.height}px`
          },
          tabIndex: 0,
          "aria-label": mJ("3D heatmap"),
          onClick: () => {
            const JJ = FZ.current;
            if (null === JJ) return;
            if (JJ.focus({
                preventScroll: !0
              }), CZ || !gZ) return;
            const ZJ = JJ.requestPointerLock();
            ZJ instanceof Promise ? ZJ.catch((JJ => {
              JJ instanceof DOMException && ("WrongDocumentError" === JJ.name || "NotSupportedError" === JJ.name) && pZ(!1)
            })) : qZ.current = !0
          },
          ...lZ,
          onKeyDown: JJ => {
            if (wZ && aJ.has(JJ.code)) return JJ.preventDefault(), void(() => {
              const JJ = FZ.current;
              null !== JJ && document.pointerLockElement === JJ ? (0, LJ.e)() : null === JJ || void 0 === JJ || JJ.blur()
            })();
            const ZJ = vJ[JJ.code];
            return wZ && void 0 !== ZJ ? (JJ.preventDefault(), void NJ(ZJ)) : wZ && (0, wJ.e)("replayPlayPause", JJ.code) && !(0, wJ.e)("Zoom", JJ.code) ? (JJ.preventDefault(), void(JJ.repeat || DJ())) : wZ && JJ.code === zJ ? (JJ.preventDefault(), void yJ()) : wZ && JJ.code === MJ ? (JJ.preventDefault(), void aZ(null)) : wZ && JJ.code === dJ ? (JJ.preventDefault(), void EZ((JJ => !JJ))) : void lZ.onKeyDown(JJ)
          },
          onFocus: () => {
            IZ(!0)
          },
          onBlur: () => {
            IZ(!1), lZ.onBlur()
          }
        }), SZ && (0, AJ.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: mJ("3D view isn't available in this browser.")
        }), wZ && (0, AJ.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, AJ.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: uZ.position.map(((JJ, ZJ) => (JJ + vZ[ZJ]).toFixed(2))).join(" ")
        }), bZ && (0, AJ.jsx)(fJ, {
          heading: uZ.heading,
          pitch: uZ.pitch,
          onViewFrom: JJ => {
            const ZJ = PZ(JJ, -1),
              cJ = 0 === ZJ[1] ? {
                heading: Math.atan2(ZJ[0], ZJ[2]),
                pitch: 0
              } : {
                heading: uZ.heading,
                pitch: ZJ[1] < 0 ? YJ : -YJ
              };
            aZ(cZ(MZ, dZ, kZ, cJ))
          },
          onTurn: (JJ, ZJ) => {
            aZ((cJ => function(JJ, ZJ, cJ, eJ) {
              return eZ(JJ, ZJ, {
                heading: JJ.heading + cJ * BJ,
                pitch: Math.max(-YJ, Math.min(YJ, JJ.pitch + eJ * BJ))
              })
            }(null !== cJ && void 0 !== cJ ? cJ : OZ.current.fittedView, sZ(MZ), JJ, ZJ)))
          },
          onFlip: () => {
            aZ((JJ => function(JJ, ZJ) {
              return eZ(JJ, ZJ, {
                heading: JJ.heading + Math.PI,
                pitch: -JJ.pitch
              })
            }(null !== JJ && void 0 !== JJ ? JJ : OZ.current.fittedView, sZ(MZ))))
          }
        }), null !== KZ && (0, AJ.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === rJ ? mJ("studio:heatmapBlockReadout", {
            x: KZ.x,
            y: KZ.y,
            z: KZ.z,
            count: (0, RJ.N)(KZ.value)
          }) : rJ(KZ.x, KZ.y, KZ.z, KZ.value)
        }), (0, AJ.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [lJ, (0, AJ.jsx)(qJ.X, {
            active: null === HZ,
            onClick: () => {
              aZ(null)
            },
            children: (0, AJ.jsx)(jJ.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function fJ(JJ) {
      let {
        heading: ZJ,
        pitch: cJ,
        onViewFrom: sJ,
        onTurn: nJ,
        onFlip: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, tJ.y)(), xJ = (0, eJ.useRef)(null), FJ = JZ({
        heading: ZJ,
        pitch: cJ
      }), iJ = ZZ(ZJ), hJ = FZ(FJ, iJ), SJ = NJ + yJ + 2, RJ = lJ.flatMap((JJ => [1, -1].map((ZJ => {
        const cJ = PZ(JJ.direction, ZJ);
        return {
          ...JJ,
          sign: ZJ,
          direction: cJ,
          endX: SJ + xZ(cJ, iJ) * NJ,
          endY: SJ - xZ(cJ, hJ) * NJ,
          depth: xZ(cJ, FJ)
        }
      })))).sort(((JJ, ZJ) => ZJ.depth - JJ.depth));
      return (0, AJ.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * SJ,
        height: 2 * SJ,
        "aria-hidden": !0,
        onPointerDown: JJ => {
          var ZJ, cJ;
          JJ.currentTarget.setPointerCapture(JJ.pointerId);
          const eJ = JJ.target,
            sJ = eJ.getAttribute("data-end");
          xJ.current = {
            pointerId: JJ.pointerId,
            x: JJ.clientX,
            y: JJ.clientY,
            travel: 0,
            side: null === sJ ? null : null !== (ZJ = null === (cJ = RJ[Number(sJ)]) || void 0 === cJ ? void 0 : cJ.direction) && void 0 !== ZJ ? ZJ : null,
            isOnMiddle: eJ.hasAttribute("data-middle")
          }
        },
        onPointerMove: JJ => {
          const ZJ = xJ.current;
          if (null === ZJ || ZJ.pointerId !== JJ.pointerId) return;
          const cJ = JJ.clientX - ZJ.x,
            eJ = JJ.clientY - ZJ.y;
          ZJ.x = JJ.clientX, ZJ.y = JJ.clientY, ZJ.travel += Math.abs(cJ) + Math.abs(eJ), ZJ.travel >= rJ && nJ(cJ, eJ)
        },
        onPointerUp: JJ => {
          const ZJ = xJ.current;
          xJ.current = null, null === ZJ || ZJ.pointerId !== JJ.pointerId || ZJ.travel >= rJ || (null !== ZJ.side ? sJ(ZJ.side) : ZJ.isOnMiddle && WJ())
        },
        onPointerCancel: () => {
          xJ.current = null
        },
        children: [RJ.map(((JJ, ZJ) => {
          const cJ = JJ.sign > 0;
          return (0, AJ.jsxs)("g", {
            children: [(0, AJ.jsx)("line", {
              x1: SJ,
              y1: SJ,
              x2: JJ.endX,
              y2: JJ.endY,
              stroke: JJ.colour,
              strokeOpacity: cJ ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, AJ.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ZJ,
              cx: JJ.endX,
              cy: JJ.endY,
              r: cJ ? yJ : yJ - 1,
              fill: JJ.colour,
              fillOpacity: cJ ? 1 : .3,
              stroke: JJ.colour,
              strokeWidth: cJ ? 0 : 1.5,
              children: (0, AJ.jsx)("title", {
                children: `${PJ("View from")} ${cJ?"+":"\u2212"}${JJ.name}`
              })
            }), cJ && (0, AJ.jsx)("text", {
              pointerEvents: "none",
              x: JJ.endX,
              y: JJ.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: JJ.name
            })]
          }, `${cJ?"+":"-"}${JJ.name}`)
        })), (0, AJ.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: SJ,
          cy: SJ,
          r: DJ,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, AJ.jsx)("title", {
            children: PJ("View from the opposite side")
          })
        })]
      })
    }

    function XJ(JJ) {
      var ZJ, cJ, eJ;
      const {
        chunkGridOrigin: sJ,
        camera: nJ
      } = JJ;
      if (null === sJ) return;
      const WJ = [nJ.position.x, nJ.position.y, nJ.position.z],
        PJ = [0, 2].map((JJ => Math.floor((WJ[JJ] + sJ[JJ]) / CJ.h.kh))),
        xJ = JJ.chunkGridCentre;
      if (null !== xJ && xJ.every(((JJ, ZJ) => JJ === PJ[ZJ]))) return;
      const hJ = null === (ZJ = null === (cJ = JJ.chunkGrid) || void 0 === cJ ? void 0 : cJ.isVisible) || void 0 === ZJ || ZJ;
      null === (eJ = JJ.chunkGrid) || void 0 === eJ || eJ.dispose();
      const [RJ, tJ] = [0, 2].map(((JJ, ZJ) => {
        const cJ = [];
        for (let eJ = PJ[ZJ] - kJ; eJ <= PJ[ZJ] + kJ + 1; eJ++) cJ.push(eJ * CJ.h.kh - sJ[JJ]);
        return cJ
      })), gJ = -sJ[1], pJ = [];
      for (const FJ of tJ) pJ.push([new iJ.Jt(RJ[0], gJ, FJ), new iJ.Jt(RJ[RJ.length - 1], gJ, FJ)]);
      for (const FJ of RJ) pJ.push([new iJ.Jt(FJ, gJ, tJ[0]), new iJ.Jt(FJ, gJ, tJ[tJ.length - 1])]);
      const qJ = (0, SJ.c)("Heatmap3DChunkGrid", {
        lines: pJ
      }, JJ.hg);
      qJ.color = new FJ.Color3(.45, .6, .78), qJ.Rg = !1, qJ.isVisible = hJ, JJ.chunkGrid = qJ, JJ.chunkGridCentre = PJ, JJ.needsRender = !0
    }

    function UJ(JJ, ZJ, cJ, eJ) {
      JJ.EJJ("matrix", function(JJ, ZJ) {
        const cJ = new Float32Array(16 * ZJ);
        for (let eJ = 0; eJ < ZJ; eJ++) {
          const ZJ = 16 * eJ;
          cJ[ZJ] = 1, cJ[ZJ + 5] = 1, cJ[ZJ + 10] = 1, cJ[ZJ + 12] = JJ[3 * eJ], cJ[ZJ + 13] = JJ[3 * eJ + 1], cJ[ZJ + 14] = JJ[3 * eJ + 2], cJ[ZJ + 15] = 1
        }
        return cJ
      }(ZJ, eJ), 16, !0), JJ.EJJ("color", cJ, 4, !0), JJ.isVisible = eJ > 0
    }

    function TJ(JJ) {
      const {
        camera: ZJ,
        translucent: cJ
      } = JJ, eJ = [ZJ.position.x, ZJ.position.y, ZJ.position.z], sJ = JJ.translucentSortedFrom;
      if (null !== sJ && Math.hypot(eJ[0] - sJ[0], eJ[1] - sJ[1], eJ[2] - sJ[2]) < GJ) return;
      JJ.translucentSortedFrom = eJ;
      const nJ = new Float64Array(cJ.count),
        WJ = new Uint32Array(cJ.count);
      for (let FJ = 0; FJ < cJ.count; FJ++) {
        const JJ = cJ.vg[3 * FJ] - eJ[0],
          ZJ = cJ.vg[3 * FJ + 1] - eJ[1],
          sJ = cJ.vg[3 * FJ + 2] - eJ[2];
        nJ[FJ] = JJ * JJ + ZJ * ZJ + sJ * sJ, WJ[FJ] = FJ
      }
      WJ.sort(((JJ, ZJ) => nJ[ZJ] - nJ[JJ]));
      const PJ = new Float32Array(3 * cJ.count),
        xJ = new Float32Array(4 * cJ.count);
      WJ.forEach(((JJ, ZJ) => {
        PJ.set(cJ.vg.subarray(3 * JJ, 3 * JJ + 3), 3 * ZJ), xJ.set(cJ.colours.subarray(4 * JJ, 4 * JJ + 4), 4 * ZJ)
      })), UJ(JJ.translucentCells, PJ, xJ, cJ.count), JJ.needsRender = !0
    }

    function oJ(JJ, ZJ) {
      const cJ = (cJ, eJ, sJ) => new iJ.Jt(0 === cJ ? JJ[0] : ZJ[0], 0 === eJ ? JJ[1] : ZJ[1], 0 === sJ ? JJ[2] : ZJ[2]),
        eJ = [];
      for (const sJ of [0, 1])
        for (const JJ of [0, 1]) eJ.push([cJ(0, sJ, JJ), cJ(1, sJ, JJ)], [cJ(sJ, 0, JJ), cJ(sJ, 1, JJ)], [cJ(sJ, JJ, 0), cJ(sJ, JJ, 1)]);
      return eJ
    }

    function JZ(JJ) {
      return [Math.sin(JJ.heading) * Math.cos(JJ.pitch), -Math.sin(JJ.pitch), Math.cos(JJ.heading) * Math.cos(JJ.pitch)]
    }

    function ZZ(JJ) {
      return [Math.cos(JJ), 0, -Math.sin(JJ)]
    }

    function cZ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: uJ,
        pitch: OJ
      };
      const sJ = [JJ.max[0] - JJ.min[0], JJ.max[1] - JJ.min[1], JJ.max[2] - JJ.min[2]],
        nJ = JZ(eJ),
        WJ = ZZ(eJ.heading),
        PJ = FZ(nJ, WJ),
        xJ = Math.tan(cJ / 2),
        FJ = xJ * ZJ;
      let iJ = 1;
      for (const hJ of [-sJ[0] / 2, sJ[0] / 2])
        for (const JJ of [-sJ[1] / 2, sJ[1] / 2])
          for (const ZJ of [-sJ[2] / 2, sJ[2] / 2]) {
            const cJ = [hJ, JJ, ZJ],
              eJ = xZ(cJ, nJ);
            iJ = Math.max(iJ, Math.abs(xZ(cJ, WJ)) / FJ - eJ, Math.abs(xZ(cJ, PJ)) / xJ - eJ)
          }
      return {
        position: WZ([JJ.min[0] + sJ[0] / 2, JJ.min[1] + sJ[1] / 2, JJ.min[2] + sJ[2] / 2], PZ(nJ, -iJ * KJ)),
        heading: eJ.heading,
        pitch: eJ.pitch
      }
    }

    function eZ(JJ, ZJ, cJ) {
      const eJ = nZ(JJ),
        sJ = nZ(cJ),
        nJ = WZ(JJ.position, PZ(ZJ, -1)),
        WJ = [0, 1, 2].reduce(((JJ, ZJ) => WZ(JJ, PZ(sJ[ZJ], xZ(nJ, eJ[ZJ])))), [0, 0, 0]);
      return {
        position: WZ(ZJ, WJ),
        heading: cJ.heading,
        pitch: cJ.pitch
      }
    }

    function sZ(JJ) {
      return PZ(WZ(JJ.min, JJ.max), .5)
    }

    function nZ(JJ) {
      const ZJ = JZ(JJ),
        cJ = ZZ(JJ.heading);
      return [ZJ, cJ, FZ(ZJ, cJ)]
    }

    function WZ(JJ, ZJ) {
      return [JJ[0] + ZJ[0], JJ[1] + ZJ[1], JJ[2] + ZJ[2]]
    }

    function PZ(JJ, ZJ) {
      return [JJ[0] * ZJ, JJ[1] * ZJ, JJ[2] * ZJ]
    }

    function xZ(JJ, ZJ) {
      return JJ[0] * ZJ[0] + JJ[1] * ZJ[1] + JJ[2] * ZJ[2]
    }

    function FZ(JJ, ZJ) {
      return [JJ[1] * ZJ[2] - JJ[2] * ZJ[1], JJ[2] * ZJ[0] - JJ[0] * ZJ[2], JJ[0] * ZJ[1] - JJ[1] * ZJ[0]]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);