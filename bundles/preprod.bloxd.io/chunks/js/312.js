export const id = 312;
export const ids = [312];
export const modules = {
  43442: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => NI
    });
    sI(8184);
    var WI = sI(73),
      QI = sI(43448),
      TI = sI(43707),
      eI = sI(43839),
      gI = sI(43887),
      MI = sI(43904),
      OI = sI(40346),
      lI = sI(40238),
      AI = sI(44041),
      cI = sI(44100),
      zI = (sI(44127), sI(1498)),
      JI = sI(237),
      qI = sI(1468),
      XI = sI(30),
      wI = sI(4472),
      EI = sI(1829),
      kI = sI(1747),
      bI = sI(8178),
      xI = sI(8193),
      SI = sI(5947),
      HI = sI(1575);
    const pI = 1.2,
      vI = .2,
      KI = .0066 * Math.PI / 180,
      rI = new Set(["Escape", "KeyG"]),
      dI = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      jI = "ArrowUp",
      nI = new Set([...Object.keys(dI), jI, "ArrowDown"]),
      ZI = 32,
      LI = 1,
      CI = 10,
      FI = "F4",
      iI = "Period",
      mI = Math.PI / 2 - .001,
      VI = Math.PI / 6,
      DI = Math.PI / 6,
      BI = 1.08,
      tI = [{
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
      fI = 24,
      YI = 7,
      UI = 4,
      GI = .01,
      uI = 4;

    function NI(II) {
      let {
        heatmap: RI,
        scale: sI,
        fullyOpaqueFrom: LI,
        bounds: VI,
        fitBounds: DI,
        schematic: BI,
        controls: tI,
        onStepTime: fI,
        onShowAllTime: YI,
        onTogglePlaying: UI,
        getReadout: uI = null
      } = II;
      const {
        t: NI
      } = (0, qI.H)(), {
        clientEscMenuOptions: TR
      } = (0, XI.n)(["clientEscMenuOptions"]), MR = (0, WI.useRef)(null), OR = (0, WI.useRef)(null), lR = (0, WI.useRef)(null), AR = (0, wI.b)(MR), [cR, zR] = (0, WI.useState)(!1), [JR, qR] = (0, WI.useState)(!1), [XR, wR] = (0, WI.useState)(!0), ER = (0, WI.useRef)(!1), [kR, bR] = (0, WI.useState)(!1), xR = JR || !XR && kR, [SR, HR] = (0, WI.useState)(!1), [pR, vR] = (0, WI.useState)(!0), [KR, rR] = (0, WI.useState)(null), dR = VI.min, [jR, nR] = (0, WI.useState)(dR);
      jR[0] === dR[0] && jR[1] === dR[1] && jR[2] === dR[2] || (nR(dR), null !== KR && rR({
        ...KR,
        position: eR(KR.position, eR(jR, gR(dR, -1)))
      }));
      const ZR = (0, WI.useMemo)((() => function(II) {
          return [II.max[0] - II.min[0] + 1, II.max[1] - II.min[1] + 1, II.max[2] - II.min[2] + 1]
        }(VI)), [VI]),
        LR = (0, WI.useMemo)((() => function(II, RI) {
          const sI = [],
            WI = [];
          for (const [QI, TI] of Object.entries(II.frequencies)) {
            const II = Number(QI);
            for (const [QI, eI] of Object.entries(TI)) {
              const TI = Number(QI);
              for (const [QI, gI] of Object.entries(eI)) gI <= 0 || (sI.push(II - RI[0], TI - RI[1], Number(QI) - RI[2]), WI.push(gI))
            }
          }
          return {
            positions: Int32Array.from(sI),
            values: Float64Array.from(WI),
            count: WI.length
          }
        }(RI, dR)), [RI, dR]),
        CR = pI * TR.cameraFOV / 100,
        FR = AR.height > 0 ? AR.width / AR.height : 1,
        iR = (0, WI.useMemo)((() => function(II, RI) {
          return {
            min: [II.min[0] - RI[0], II.min[1] - RI[1], II.min[2] - RI[2]],
            max: [II.max[0] - RI[0] + 1, II.max[1] - RI[1] + 1, II.max[2] - RI[2] + 1]
          }
        }(DI, dR)), [DI, dR]),
        mR = sR(iR, FR, CR),
        VR = null !== KR && void 0 !== KR ? KR : mR,
        DR = (0, WI.useRef)({
          fittedView: mR,
          fieldOfView: CR,
          mouseSensitivity: TR.mouseSensitivity,
          canLock: XR
        });
      DR.current = {
        fittedView: mR,
        fieldOfView: CR,
        mouseSensitivity: TR.mouseSensitivity,
        canLock: XR
      };
      const BR = (0, WI.useMemo)((() => {
          if (!xR) return null;
          const II = (II, sI, WI) => {
              var QI, TI, eI;
              return null !== (QI = null === (TI = RI.frequencies[II + dR[0]]) || void 0 === TI || null === (eI = TI[sI + dR[1]]) || void 0 === eI ? void 0 : eI[WI + dR[2]]) && void 0 !== QI ? QI : 0
            },
            WI = function(II, RI, sI, WI) {
              let QI = 0,
                TI = 1 / 0;
              for (const AI of [0, 1, 2]) {
                if (0 === RI[AI]) {
                  if (II[AI] < 0 || II[AI] > sI[AI]) return null;
                  continue
                }
                const WI = (0 - II[AI]) / RI[AI],
                  eI = (sI[AI] - II[AI]) / RI[AI];
                QI = Math.max(QI, Math.min(WI, eI)), TI = Math.min(TI, Math.max(WI, eI))
              }
              if (QI > TI) return null;
              const eI = [0, 1, 2].map((WI => Math.min(sI[WI] - 1, Math.max(0, Math.floor(II[WI] + RI[WI] * QI))))),
                gI = [0, 1, 2].map((II => Math.sign(RI[II]))),
                MI = [0, 1, 2].map((sI => {
                  if (0 === gI[sI]) return 1 / 0;
                  return ((gI[sI] > 0 ? eI[sI] + 1 : eI[sI]) - II[sI]) / RI[sI]
                })),
                OI = [0, 1, 2].map((II => 0 === gI[II] ? 1 / 0 : Math.abs(1 / RI[II])));
              let lI = null;
              for (;;) {
                const II = WI(eI[0], eI[1], eI[2]);
                if (II >= 1) return eI;
                II > 0 && (lI = [eI[0], eI[1], eI[2]]);
                const RI = MI[0] < MI[1] ? MI[0] < MI[2] ? 0 : 2 : MI[1] < MI[2] ? 1 : 2;
                if (MI[RI] > TI) return lI;
                if (eI[RI] += gI[RI], MI[RI] += OI[RI], eI[RI] < 0 || eI[RI] >= sI[RI]) return lI
              }
            }(VR.position, IR(VR), ZR, ((RI, WI, QI) => (0, bI.w)(II(RI, WI, QI), sI, LI)));
          return null === WI ? null : {
            x: WI[0] + dR[0],
            y: WI[1] + dR[1],
            z: WI[2] + dR[2],
            value: II(WI[0], WI[1], WI[2])
          }
        }), [xR, RI, dR, VR, ZR, sI, LI]),
        {
          keyHandlers: tR
        } = (0, xI.g)({
          isEnabled: xR,
          claimedKeyCodes: nI,
          mc: II => {
            rR((RI => function(II, RI) {
              const sI = [Math.sin(II.heading), 0, Math.cos(II.heading)],
                WI = eR(eR(gR(sI, RI.forward), gR(RR(II.heading), RI.right)), [0, RI.up, 0]);
              return {
                ...II,
                position: eR(II.position, WI)
              }
            }(null !== RI && void 0 !== RI ? RI : DR.current.fittedView, II)))
          },
          onZoomChange: HR
        });
      (0, WI.useEffect)((() => {
        const II = OR.current;
        if (!II) return;
        let RI;
        try {
          RI = function(II, RI) {
            const sI = new QI.b(II, !0, {
                stencil: !1
              }, !0),
              WI = new TI.c(sI),
              [zI, JI, qI] = bI.Q;
            WI.clearColor = new OI.e(zI / 255, JI / 255, qI / 255, 1);
            const XI = new eI.d("Heatmap3DCamera", lI.VJ.Zero(), WI);
            XI.fov = RI, XI.minZ = .05;
            const wI = new gI.b("Heatmap3DLight", new lI.VJ(.4, 1, -.6), WI);
            wI.diffuse = OI.Color3.White(), wI.groundColor = OI.Color3.Black(), wI.specular = OI.Color3.Black();
            const EI = new MI.StandardMaterial("Heatmap3DCellMaterial", WI);
            EI.diffuseColor = new OI.Color3(.4, .4, .4), EI.emissiveColor = new OI.Color3(.62, .62, .62), EI.specularColor = OI.Color3.Black();
            const kI = (0, AI.e)("Heatmap3DCells", {
              size: 1
            }, WI);
            kI.material = EI, kI.uq = !1, kI.mJ = !0, kI.isVisible = !1;
            const xI = (0, AI.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, WI);
            xI.material = EI, xI.hasVertexAlpha = !0, xI.uq = !1, xI.mJ = !0, xI.isVisible = !1;
            const SI = new MI.StandardMaterial("Heatmap3DSchematicMaterial", WI);
            SI.diffuseColor = new OI.Color3(.6, .6, .6), SI.emissiveColor = new OI.Color3(.4, .4, .4), SI.specularColor = OI.Color3.Black();
            const HI = (0, AI.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, WI);
            HI.material = SI, HI.uq = !1, HI.mJ = !0, HI.isVisible = !1;
            const pI = (0, cI.d)("Heatmap3DTarget", {
              lines: hI([-.52, -.52, -.52], [.52, .52, .52])
            }, WI);
            return pI.color = new OI.Color3(.06, .14, .23), pI.renderingGroupId = 1, pI.uq = !1, pI.isVisible = !1, {
              engine: sI,
              Uq: WI,
              camera: XI,
              cells: kI,
              translucentCells: xI,
              translucent: {
                TX: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: HI,
              targetOutline: pI,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: RI,
              needsRender: !0
            }
          }(II, DR.current.fieldOfView)
        } catch (sI) {
          return console.error("Failed to start the 3D heatmap", sI), void zR(!0)
        }
        return lR.current = RI, RI.engine.runRenderLoop((() => {
          const II = RI.camera;
          II.fov !== RI.targetFieldOfView && (II.fov += (RI.targetFieldOfView - II.fov) * (II.fov > RI.targetFieldOfView ? .3 : .2), Math.abs(RI.targetFieldOfView - II.fov) < 5e-4 && (II.fov = RI.targetFieldOfView), RI.needsRender = !0), RI.needsRender && (RI.Uq.render(), RI.needsRender = !RI.Uq.isReady() || !RI.engine.areAllEffectsReady())
        })), () => {
          lR.current = null, RI.engine.dispose()
        }
      }), []), (0, WI.useEffect)((() => {
        const II = OR.current;
        if (!II) return;
        const RI = () => {
            ER.current = !1, qR(document.pointerLockElement === II)
          },
          sI = () => {
            ER.current && (ER.current = !1, wR(!1))
          },
          WI = RI => {
            const sI = !DR.current.canLock && document.activeElement === II && 0 !== (1 & RI.buttons);
            if (document.pointerLockElement !== II && !sI) return;
            const WI = DR.current.mouseSensitivity * KI;
            rR((II => function(II, RI, sI) {
              const WI = 2 * Math.PI;
              return {
                ...II,
                heading: ((II.heading + RI) % WI + WI) % WI,
                pitch: Math.max(-mI, Math.min(mI, II.pitch + sI))
              }
            }(null !== II && void 0 !== II ? II : DR.current.fittedView, RI.movementX * WI, RI.movementY * WI)))
          };
        return document.addEventListener("pointerlockchange", RI), document.addEventListener("pointerlockerror", sI), document.addEventListener("pointermove", WI), () => {
          document.removeEventListener("pointerlockchange", RI), document.removeEventListener("pointerlockerror", sI), document.removeEventListener("pointermove", WI), document.pointerLockElement === II && (0, SI.d)()
        }
      }), []), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && 0 !== AR.width && 0 !== AR.height && (II.engine.resize(), II.needsRender = !0)
      }), [AR.width, AR.height]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && (II.targetFieldOfView = CR * (SR ? vI : 1))
      }), [CR, SR]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && function(II, RI, sI, WI) {
          const QI = [],
            TI = [],
            eI = [],
            gI = [];
          for (let MI = 0; MI < RI.count; MI++) {
            const II = RI.values[MI],
              OI = (0, bI.w)(II, sI, WI);
            if (OI <= 0) continue;
            const [lI, AI, cI] = (0, bI.p)((0, bI.H)(II, sI)), zI = OI >= 1;
            (zI ? QI : eI).push(RI.positions[3 * MI] + .5, RI.positions[3 * MI + 1] + .5, RI.positions[3 * MI + 2] + .5), (zI ? TI : gI).push(lI / 255, AI / 255, cI / 255, OI)
          }
          PI(II.cells, Float32Array.from(QI), Float32Array.from(TI), TI.length / 4), II.translucent = {
            TX: Float32Array.from(eI),
            colours: Float32Array.from(gI),
            count: gI.length / 4
          }, II.translucentSortedFrom = null, yI(II), II.needsRender = !0
        }(II, LR, sI, LI)
      }), [LR, sI, LI]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && function(II, RI) {
          II.chunkGridOrigin = RI, II.chunkGridCentre = null, oI(II)
        }(II, VI.min)
      }), [VI]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && function(II, RI, sI) {
          const WI = [],
            QI = [];
          if (null !== RI) {
            const {
              positions: II,
              colours: TI,
              count: eI
            } = RI.surface;
            for (let RI = 0; RI < eI; RI++) {
              const eI = [II[3 * RI], II[3 * RI + 1], II[3 * RI + 2]];
              [0, 1, 2].every((II => eI[II] >= sI.min[II] - ZI && eI[II] <= sI.max[II] + ZI)) && (WI.push(eI[0] - sI.min[0] + .5, eI[1] - sI.min[1] + .5, eI[2] - sI.min[2] + .5), QI.push(TI[3 * RI] / 255, TI[3 * RI + 1] / 255, TI[3 * RI + 2] / 255, 1))
            }
          }
          PI(II.schematicBlocks, Float32Array.from(WI), Float32Array.from(QI), QI.length / 4), II.needsRender = !0
        }(II, BI, VI)
      }), [BI, VI]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && null !== II.chunkGrid && (II.chunkGrid.isVisible = pR, II.needsRender = !0)
      }), [pR, VI]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && function(II, RI, sI) {
          const {
            camera: WI
          } = II;
          WI.position.set(RI.position[0], RI.position[1], RI.position[2]), WI.rotation.set(RI.pitch, RI.heading, 0);
          const QI = (CI + 1) * JI.i.kA * Math.sqrt(3);
          WI.maxZ = Math.max(QI, Math.hypot(...eR(RI.position, gR(QR({
            min: [0, 0, 0],
            max: sI
          }), -1))) + 2 * Math.hypot(...sI)), oI(II), yI(II), II.needsRender = !0
        }(II, VR, ZR)
      }), [VR, ZR]), (0, WI.useEffect)((() => {
        const II = lR.current;
        null !== II && (II.targetOutline.isVisible = null !== BR, null !== BR && II.targetOutline.position.set(BR.x - dR[0] + .5, BR.y - dR[1] + .5, BR.z - dR[2] + .5), II.needsRender = !0)
      }), [BR, dR]);
      return (0, HI.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: MR,
        children: [(0, HI.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: OR,
          style: {
            width: `${AR.width}px`,
            height: `${AR.height}px`
          },
          tabIndex: 0,
          "aria-label": NI("3D heatmap"),
          onClick: () => {
            const II = OR.current;
            if (null === II) return;
            if (II.focus({
                preventScroll: !0
              }), JR || !XR) return;
            const RI = II.requestPointerLock();
            RI instanceof Promise ? RI.catch((II => {
              II instanceof DOMException && ("WrongDocumentError" === II.name || "NotSupportedError" === II.name) && wR(!1)
            })) : ER.current = !0
          },
          ...tR,
          onKeyDown: II => {
            if (xR && rI.has(II.code)) return II.preventDefault(), void(() => {
              const II = OR.current;
              null !== II && document.pointerLockElement === II ? (0, SI.d)() : null === II || void 0 === II || II.blur()
            })();
            const RI = dI[II.code];
            return xR && void 0 !== RI ? (II.preventDefault(), void fI(RI)) : xR && (0, xI.c)("replayPlayPause", II.code) && !(0, xI.c)("Zoom", II.code) ? (II.preventDefault(), void(II.repeat || UI())) : xR && II.code === jI ? (II.preventDefault(), void YI()) : xR && II.code === iI ? (II.preventDefault(), void rR(null)) : xR && II.code === FI ? (II.preventDefault(), void vR((II => !II))) : void tR.onKeyDown(II)
          },
          onFocus: () => {
            bR(!0)
          },
          onBlur: () => {
            bR(!1), tR.onBlur()
          }
        }), cR && (0, HI.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: NI("3D view isn't available in this browser.")
        }), xR && (0, HI.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, HI.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: VR.position.map(((II, RI) => (II + dR[RI]).toFixed(2))).join(" ")
        }), pR && (0, HI.jsx)(aI, {
          heading: VR.heading,
          pitch: VR.pitch,
          onViewFrom: II => {
            const RI = gR(II, -1),
              sI = 0 === RI[1] ? {
                heading: Math.atan2(RI[0], RI[2]),
                pitch: 0
              } : {
                heading: VR.heading,
                pitch: RI[1] < 0 ? mI : -mI
              };
            rR(sR(iR, FR, CR, sI))
          },
          onTurn: (II, RI) => {
            rR((sI => function(II, RI, sI, WI) {
              return WR(II, RI, {
                heading: II.heading + sI * GI,
                pitch: Math.max(-mI, Math.min(mI, II.pitch + WI * GI))
              })
            }(null !== sI && void 0 !== sI ? sI : DR.current.fittedView, QR(iR), II, RI)))
          },
          onFlip: () => {
            rR((II => function(II, RI) {
              return WR(II, RI, {
                heading: II.heading + Math.PI,
                pitch: -II.pitch
              })
            }(null !== II && void 0 !== II ? II : DR.current.fittedView, QR(iR))))
          }
        }), null !== BR && (0, HI.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === uI ? NI("studio:heatmapBlockReadout", {
            x: BR.x,
            y: BR.y,
            z: BR.z,
            count: (0, zI.Q)(BR.value)
          }) : uI(BR.x, BR.y, BR.z, BR.value)
        }), (0, HI.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [tI, (0, HI.jsx)(EI.V, {
            active: null === KR,
            onClick: () => {
              rR(null)
            },
            children: (0, HI.jsx)(kI.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function aI(II) {
      let {
        heading: RI,
        pitch: sI,
        onViewFrom: QI,
        onTurn: TI,
        onFlip: eI
      } = II;
      const {
        t: gI
      } = (0, qI.H)(), MI = (0, WI.useRef)(null), OI = IR({
        heading: RI,
        pitch: sI
      }), lI = RR(RI), AI = OR(OI, lI), cI = fI + YI + 2, zI = tI.flatMap((II => [1, -1].map((RI => {
        const sI = gR(II.direction, RI);
        return {
          ...II,
          sign: RI,
          direction: sI,
          endX: cI + MR(sI, lI) * fI,
          endY: cI - MR(sI, AI) * fI,
          depth: MR(sI, OI)
        }
      })))).sort(((II, RI) => RI.depth - II.depth));
      return (0, HI.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * cI,
        height: 2 * cI,
        "aria-hidden": !0,
        onPointerDown: II => {
          var RI, sI;
          II.currentTarget.setPointerCapture(II.pointerId);
          const WI = II.target,
            QI = WI.getAttribute("data-end");
          MI.current = {
            pointerId: II.pointerId,
            x: II.clientX,
            y: II.clientY,
            travel: 0,
            side: null === QI ? null : null !== (RI = null === (sI = zI[Number(QI)]) || void 0 === sI ? void 0 : sI.direction) && void 0 !== RI ? RI : null,
            isOnMiddle: WI.hasAttribute("data-middle")
          }
        },
        onPointerMove: II => {
          const RI = MI.current;
          if (null === RI || RI.pointerId !== II.pointerId) return;
          const sI = II.clientX - RI.x,
            WI = II.clientY - RI.y;
          RI.x = II.clientX, RI.y = II.clientY, RI.travel += Math.abs(sI) + Math.abs(WI), RI.travel >= uI && TI(sI, WI)
        },
        onPointerUp: II => {
          const RI = MI.current;
          MI.current = null, null === RI || RI.pointerId !== II.pointerId || RI.travel >= uI || (null !== RI.side ? QI(RI.side) : RI.isOnMiddle && eI())
        },
        onPointerCancel: () => {
          MI.current = null
        },
        children: [zI.map(((II, RI) => {
          const sI = II.sign > 0;
          return (0, HI.jsxs)("g", {
            children: [(0, HI.jsx)("line", {
              x1: cI,
              y1: cI,
              x2: II.endX,
              y2: II.endY,
              stroke: II.colour,
              strokeOpacity: sI ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, HI.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": RI,
              cx: II.endX,
              cy: II.endY,
              r: sI ? YI : YI - 1,
              fill: II.colour,
              fillOpacity: sI ? 1 : .3,
              stroke: II.colour,
              strokeWidth: sI ? 0 : 1.5,
              children: (0, HI.jsx)("title", {
                children: `${gI("View from")} ${sI?"+":"\u2212"}${II.name}`
              })
            }), sI && (0, HI.jsx)("text", {
              pointerEvents: "none",
              x: II.endX,
              y: II.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: II.name
            })]
          }, `${sI?"+":"-"}${II.name}`)
        })), (0, HI.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: cI,
          cy: cI,
          r: UI,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, HI.jsx)("title", {
            children: gI("View from the opposite side")
          })
        })]
      })
    }

    function oI(II) {
      var RI, sI, WI;
      const {
        chunkGridOrigin: QI,
        camera: TI
      } = II;
      if (null === QI) return;
      const eI = [TI.position.x, TI.position.y, TI.position.z],
        gI = [0, 2].map((II => Math.floor((eI[II] + QI[II]) / JI.i.kA))),
        MI = II.chunkGridCentre;
      if (null !== MI && MI.every(((II, RI) => II === gI[RI]))) return;
      const AI = null === (RI = null === (sI = II.chunkGrid) || void 0 === sI ? void 0 : sI.isVisible) || void 0 === RI || RI;
      null === (WI = II.chunkGrid) || void 0 === WI || WI.dispose();
      const [zI, qI] = [0, 2].map(((II, RI) => {
        const sI = [];
        for (let WI = gI[RI] - CI; WI <= gI[RI] + CI + 1; WI++) sI.push(WI * JI.i.kA - QI[II]);
        return sI
      })), XI = -QI[1], wI = [];
      for (const OI of qI) wI.push([new lI.VJ(zI[0], XI, OI), new lI.VJ(zI[zI.length - 1], XI, OI)]);
      for (const OI of zI) wI.push([new lI.VJ(OI, XI, qI[0]), new lI.VJ(OI, XI, qI[qI.length - 1])]);
      const EI = (0, cI.d)("Heatmap3DChunkGrid", {
        lines: wI
      }, II.Uq);
      EI.color = new OI.Color3(.45, .6, .78), EI.uq = !1, EI.isVisible = AI, II.chunkGrid = EI, II.chunkGridCentre = gI, II.needsRender = !0
    }

    function PI(II, RI, sI, WI) {
      II.DsI("matrix", function(II, RI) {
        const sI = new Float32Array(16 * RI);
        for (let WI = 0; WI < RI; WI++) {
          const RI = 16 * WI;
          sI[RI] = 1, sI[RI + 5] = 1, sI[RI + 10] = 1, sI[RI + 12] = II[3 * WI], sI[RI + 13] = II[3 * WI + 1], sI[RI + 14] = II[3 * WI + 2], sI[RI + 15] = 1
        }
        return sI
      }(RI, WI), 16, !0), II.DsI("color", sI, 4, !0), II.isVisible = WI > 0
    }

    function yI(II) {
      const {
        camera: RI,
        translucent: sI
      } = II, WI = [RI.position.x, RI.position.y, RI.position.z], QI = II.translucentSortedFrom;
      if (null !== QI && Math.hypot(WI[0] - QI[0], WI[1] - QI[1], WI[2] - QI[2]) < LI) return;
      II.translucentSortedFrom = WI;
      const TI = new Float64Array(sI.count),
        eI = new Uint32Array(sI.count);
      for (let OI = 0; OI < sI.count; OI++) {
        const II = sI.TX[3 * OI] - WI[0],
          RI = sI.TX[3 * OI + 1] - WI[1],
          QI = sI.TX[3 * OI + 2] - WI[2];
        TI[OI] = II * II + RI * RI + QI * QI, eI[OI] = OI
      }
      eI.sort(((II, RI) => TI[RI] - TI[II]));
      const gI = new Float32Array(3 * sI.count),
        MI = new Float32Array(4 * sI.count);
      eI.forEach(((II, RI) => {
        gI.set(sI.TX.subarray(3 * II, 3 * II + 3), 3 * RI), MI.set(sI.colours.subarray(4 * II, 4 * II + 4), 4 * RI)
      })), PI(II.translucentCells, gI, MI, sI.count), II.needsRender = !0
    }

    function hI(II, RI) {
      const sI = (sI, WI, QI) => new lI.VJ(0 === sI ? II[0] : RI[0], 0 === WI ? II[1] : RI[1], 0 === QI ? II[2] : RI[2]),
        WI = [];
      for (const QI of [0, 1])
        for (const II of [0, 1]) WI.push([sI(0, QI, II), sI(1, QI, II)], [sI(QI, 0, II), sI(QI, 1, II)], [sI(QI, II, 0), sI(QI, II, 1)]);
      return WI
    }

    function IR(II) {
      return [Math.sin(II.heading) * Math.cos(II.pitch), -Math.sin(II.pitch), Math.cos(II.heading) * Math.cos(II.pitch)]
    }

    function RR(II) {
      return [Math.cos(II), 0, -Math.sin(II)]
    }

    function sR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: VI,
        pitch: DI
      };
      const QI = [II.max[0] - II.min[0], II.max[1] - II.min[1], II.max[2] - II.min[2]],
        TI = IR(WI),
        eI = RR(WI.heading),
        gI = OR(TI, eI),
        MI = Math.tan(sI / 2),
        OI = MI * RI;
      let lI = 1;
      for (const AI of [-QI[0] / 2, QI[0] / 2])
        for (const II of [-QI[1] / 2, QI[1] / 2])
          for (const RI of [-QI[2] / 2, QI[2] / 2]) {
            const sI = [AI, II, RI],
              WI = MR(sI, TI);
            lI = Math.max(lI, Math.abs(MR(sI, eI)) / OI - WI, Math.abs(MR(sI, gI)) / MI - WI)
          }
      return {
        position: eR([II.min[0] + QI[0] / 2, II.min[1] + QI[1] / 2, II.min[2] + QI[2] / 2], gR(TI, -lI * BI)),
        heading: WI.heading,
        pitch: WI.pitch
      }
    }

    function WR(II, RI, sI) {
      const WI = TR(II),
        QI = TR(sI),
        TI = eR(II.position, gR(RI, -1)),
        eI = [0, 1, 2].reduce(((II, RI) => eR(II, gR(QI[RI], MR(TI, WI[RI])))), [0, 0, 0]);
      return {
        position: eR(RI, eI),
        heading: sI.heading,
        pitch: sI.pitch
      }
    }

    function QR(II) {
      return gR(eR(II.min, II.max), .5)
    }

    function TR(II) {
      const RI = IR(II),
        sI = RR(II.heading);
      return [RI, sI, OR(RI, sI)]
    }

    function eR(II, RI) {
      return [II[0] + RI[0], II[1] + RI[1], II[2] + RI[2]]
    }

    function gR(II, RI) {
      return [II[0] * RI, II[1] * RI, II[2] * RI]
    }

    function MR(II, RI) {
      return II[0] * RI[0] + II[1] * RI[1] + II[2] * RI[2]
    }

    function OR(II, RI) {
      return [II[1] * RI[2] - II[2] * RI[1], II[2] * RI[0] - II[0] * RI[2], II[0] * RI[1] - II[1] * RI[0]]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);