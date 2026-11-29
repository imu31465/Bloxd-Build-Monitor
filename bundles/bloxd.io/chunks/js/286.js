export const id = 286;
export const ids = [286];
export const modules = {
  41781: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => sX
    });
    CX(7393);
    var fX = CX(58),
      aX = CX(41789),
      nX = CX(42057),
      AX = CX(42170),
      oX = CX(42212),
      iX = CX(42231),
      LX = CX(38657),
      cX = CX(38542),
      dX = CX(42375),
      hX = CX(42433),
      PX = (CX(42455), CX(1314)),
      GX = CX(210),
      NX = CX(1275),
      eX = CX(23),
      bX = CX(3886),
      QX = CX(1590),
      TX = CX(1482),
      uX = CX(7388),
      jX = CX(7395),
      SX = CX(5132),
      zX = CX(1373);
    const WX = 1.2,
      ZX = .2,
      JX = .0066 * Math.PI / 180,
      pX = new Set(["Escape", "KeyG"]),
      BX = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      VX = "ArrowUp",
      MX = new Set([...Object.keys(BX), VX, "ArrowDown"]),
      UX = 32,
      FX = 1,
      xX = 10,
      yX = "F4",
      kX = "Period",
      mX = Math.PI / 2 - .001,
      vX = Math.PI / 6,
      KX = Math.PI / 6,
      qX = 1.08,
      lX = [{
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
      YX = 24,
      DX = 7,
      IX = 4,
      wX = .01,
      HX = 4;

    function sX(XX) {
      let {
        heatmap: RX,
        scale: CX,
        fullyOpaqueFrom: FX,
        bounds: vX,
        fitBounds: KX,
        schematic: qX,
        controls: lX,
        onStepTime: YX,
        onShowAllTime: DX,
        onTogglePlaying: IX,
        getReadout: HX = null
      } = XX;
      const {
        t: sX
      } = (0, NX.E)(), {
        clientEscMenuOptions: nR
      } = (0, eX.n)(["clientEscMenuOptions"]), iR = (0, fX.useRef)(null), LR = (0, fX.useRef)(null), cR = (0, fX.useRef)(null), dR = (0, bX.c)(iR), [hR, PR] = (0, fX.useState)(!1), [GR, NR] = (0, fX.useState)(!1), [eR, bR] = (0, fX.useState)(!0), QR = (0, fX.useRef)(!1), [TR, uR] = (0, fX.useState)(!1), jR = GR || !eR && TR, [SR, zR] = (0, fX.useState)(!1), [WR, ZR] = (0, fX.useState)(!0), [JR, pR] = (0, fX.useState)(null), BR = vX.min, [VR, MR] = (0, fX.useState)(BR);
      VR[0] === BR[0] && VR[1] === BR[1] && VR[2] === BR[2] || (MR(BR), null !== JR && pR({
        ...JR,
        position: AR(JR.position, AR(VR, oR(BR, -1)))
      }));
      const UR = (0, fX.useMemo)((() => function(XX) {
          return [XX.max[0] - XX.min[0] + 1, XX.max[1] - XX.min[1] + 1, XX.max[2] - XX.min[2] + 1]
        }(vX)), [vX]),
        FR = (0, fX.useMemo)((() => function(XX, RX) {
          const CX = [],
            fX = [];
          for (const [aX, nX] of Object.entries(XX.frequencies)) {
            const XX = Number(aX);
            for (const [aX, AX] of Object.entries(nX)) {
              const nX = Number(aX);
              for (const [aX, oX] of Object.entries(AX)) oX <= 0 || (CX.push(XX - RX[0], nX - RX[1], Number(aX) - RX[2]), fX.push(oX))
            }
          }
          return {
            positions: Int32Array.from(CX),
            values: Float64Array.from(fX),
            count: fX.length
          }
        }(RX, BR)), [RX, BR]),
        xR = WX * nR.cameraFOV / 100,
        yR = dR.height > 0 ? dR.width / dR.height : 1,
        kR = (0, fX.useMemo)((() => function(XX, RX) {
          return {
            min: [XX.min[0] - RX[0], XX.min[1] - RX[1], XX.min[2] - RX[2]],
            max: [XX.max[0] - RX[0] + 1, XX.max[1] - RX[1] + 1, XX.max[2] - RX[2] + 1]
          }
        }(KX, BR)), [KX, BR]),
        mR = CR(kR, yR, xR),
        vR = null !== JR && void 0 !== JR ? JR : mR,
        KR = (0, fX.useRef)({
          fittedView: mR,
          fieldOfView: xR,
          mouseSensitivity: nR.mouseSensitivity,
          canLock: eR
        });
      KR.current = {
        fittedView: mR,
        fieldOfView: xR,
        mouseSensitivity: nR.mouseSensitivity,
        canLock: eR
      };
      const qR = (0, fX.useMemo)((() => {
          if (!jR) return null;
          const XX = (XX, CX, fX) => {
              var aX, nX, AX;
              return null !== (aX = null === (nX = RX.frequencies[XX + BR[0]]) || void 0 === nX || null === (AX = nX[CX + BR[1]]) || void 0 === AX ? void 0 : AX[fX + BR[2]]) && void 0 !== aX ? aX : 0
            },
            fX = function(XX, RX, CX, fX) {
              let aX = 0,
                nX = 1 / 0;
              for (const dX of [0, 1, 2]) {
                if (0 === RX[dX]) {
                  if (XX[dX] < 0 || XX[dX] > CX[dX]) return null;
                  continue
                }
                const fX = (0 - XX[dX]) / RX[dX],
                  AX = (CX[dX] - XX[dX]) / RX[dX];
                aX = Math.max(aX, Math.min(fX, AX)), nX = Math.min(nX, Math.max(fX, AX))
              }
              if (aX > nX) return null;
              const AX = [0, 1, 2].map((fX => Math.min(CX[fX] - 1, Math.max(0, Math.floor(XX[fX] + RX[fX] * aX))))),
                oX = [0, 1, 2].map((XX => Math.sign(RX[XX]))),
                iX = [0, 1, 2].map((CX => {
                  if (0 === oX[CX]) return 1 / 0;
                  return ((oX[CX] > 0 ? AX[CX] + 1 : AX[CX]) - XX[CX]) / RX[CX]
                })),
                LX = [0, 1, 2].map((XX => 0 === oX[XX] ? 1 / 0 : Math.abs(1 / RX[XX])));
              let cX = null;
              for (;;) {
                const XX = fX(AX[0], AX[1], AX[2]);
                if (XX >= 1) return AX;
                XX > 0 && (cX = [AX[0], AX[1], AX[2]]);
                const RX = iX[0] < iX[1] ? iX[0] < iX[2] ? 0 : 2 : iX[1] < iX[2] ? 1 : 2;
                if (iX[RX] > nX) return cX;
                if (AX[RX] += oX[RX], iX[RX] += LX[RX], AX[RX] < 0 || AX[RX] >= CX[RX]) return cX
              }
            }(vR.position, XR(vR), UR, ((RX, fX, aX) => (0, uX.z)(XX(RX, fX, aX), CX, FX)));
          return null === fX ? null : {
            x: fX[0] + BR[0],
            y: fX[1] + BR[1],
            z: fX[2] + BR[2],
            value: XX(fX[0], fX[1], fX[2])
          }
        }), [jR, RX, BR, vR, UR, CX, FX]),
        {
          keyHandlers: lR
        } = (0, jX.i)({
          isEnabled: jR,
          claimedKeyCodes: MX,
          RP: XX => {
            pR((RX => function(XX, RX) {
              const CX = [Math.sin(XX.heading), 0, Math.cos(XX.heading)],
                fX = AR(AR(oR(CX, RX.forward), oR(RR(XX.heading), RX.right)), [0, RX.up, 0]);
              return {
                ...XX,
                position: AR(XX.position, fX)
              }
            }(null !== RX && void 0 !== RX ? RX : KR.current.fittedView, XX)))
          },
          onZoomChange: zR
        });
      (0, fX.useEffect)((() => {
        const XX = LR.current;
        if (!XX) return;
        let RX;
        try {
          RX = function(XX, RX) {
            const CX = new aX.c(XX, !0, {
                stencil: !1
              }, !0),
              fX = new nX.c(CX),
              [PX, GX, NX] = uX._;
            fX.clearColor = new LX.d(PX / 255, GX / 255, NX / 255, 1);
            const eX = new AX.d("Heatmap3DCamera", cX.tG.Zero(), fX);
            eX.fov = RX, eX.minZ = .05;
            const bX = new oX.e("Heatmap3DLight", new cX.tG(.4, 1, -.6), fX);
            bX.diffuse = LX.Color3.White(), bX.groundColor = LX.Color3.Black(), bX.specular = LX.Color3.Black();
            const QX = new iX.StandardMaterial("Heatmap3DCellMaterial", fX);
            QX.diffuseColor = new LX.Color3(.4, .4, .4), QX.emissiveColor = new LX.Color3(.62, .62, .62), QX.specularColor = LX.Color3.Black();
            const TX = (0, dX.d)("Heatmap3DCells", {
              size: 1
            }, fX);
            TX.material = QX, TX.ne = !1, TX.EG = !0, TX.isVisible = !1;
            const jX = (0, dX.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, fX);
            jX.material = QX, jX.hasVertexAlpha = !0, jX.ne = !1, jX.EG = !0, jX.isVisible = !1;
            const SX = new iX.StandardMaterial("Heatmap3DSchematicMaterial", fX);
            SX.diffuseColor = new LX.Color3(.6, .6, .6), SX.emissiveColor = new LX.Color3(.4, .4, .4), SX.specularColor = LX.Color3.Black();
            const zX = (0, dX.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, fX);
            zX.material = SX, zX.ne = !1, zX.EG = !0, zX.isVisible = !1;
            const WX = (0, hX.d)("Heatmap3DTarget", {
              lines: rX([-.52, -.52, -.52], [.52, .52, .52])
            }, fX);
            return WX.color = new LX.Color3(.06, .14, .23), WX.renderingGroupId = 1, WX.ne = !1, WX.isVisible = !1, {
              engine: CX,
              fe: fX,
              camera: eX,
              cells: TX,
              translucentCells: jX,
              translucent: {
                Te: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: zX,
              targetOutline: WX,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: RX,
              needsRender: !0
            }
          }(XX, KR.current.fieldOfView)
        } catch (CX) {
          return console.error("Failed to start the 3D heatmap", CX), void PR(!0)
        }
        return cR.current = RX, RX.engine.runRenderLoop((() => {
          const XX = RX.camera;
          XX.fov !== RX.targetFieldOfView && (XX.fov += (RX.targetFieldOfView - XX.fov) * (XX.fov > RX.targetFieldOfView ? .3 : .2), Math.abs(RX.targetFieldOfView - XX.fov) < 5e-4 && (XX.fov = RX.targetFieldOfView), RX.needsRender = !0), RX.needsRender && (RX.fe.render(), RX.needsRender = !RX.fe.isReady() || !RX.engine.areAllEffectsReady())
        })), () => {
          cR.current = null, RX.engine.dispose()
        }
      }), []), (0, fX.useEffect)((() => {
        const XX = LR.current;
        if (!XX) return;
        const RX = () => {
            QR.current = !1, NR(document.pointerLockElement === XX)
          },
          CX = () => {
            QR.current && (QR.current = !1, bR(!1))
          },
          fX = RX => {
            const CX = !KR.current.canLock && document.activeElement === XX && 0 !== (1 & RX.buttons);
            if (document.pointerLockElement !== XX && !CX) return;
            const fX = KR.current.mouseSensitivity * JX;
            pR((XX => function(XX, RX, CX) {
              const fX = 2 * Math.PI;
              return {
                ...XX,
                heading: ((XX.heading + RX) % fX + fX) % fX,
                pitch: Math.max(-mX, Math.min(mX, XX.pitch + CX))
              }
            }(null !== XX && void 0 !== XX ? XX : KR.current.fittedView, RX.movementX * fX, RX.movementY * fX)))
          };
        return document.addEventListener("pointerlockchange", RX), document.addEventListener("pointerlockerror", CX), document.addEventListener("pointermove", fX), () => {
          document.removeEventListener("pointerlockchange", RX), document.removeEventListener("pointerlockerror", CX), document.removeEventListener("pointermove", fX), document.pointerLockElement === XX && (0, SX.d)()
        }
      }), []), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && 0 !== dR.width && 0 !== dR.height && (XX.engine.resize(), XX.needsRender = !0)
      }), [dR.width, dR.height]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && (XX.targetFieldOfView = xR * (SR ? ZX : 1))
      }), [xR, SR]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && function(XX, RX, CX, fX) {
          const aX = [],
            nX = [],
            AX = [],
            oX = [];
          for (let iX = 0; iX < RX.count; iX++) {
            const XX = RX.values[iX],
              LX = (0, uX.z)(XX, CX, fX);
            if (LX <= 0) continue;
            const [cX, dX, hX] = (0, uX.q)((0, uX.O)(XX, CX)), PX = LX >= 1;
            (PX ? aX : AX).push(RX.positions[3 * iX] + .5, RX.positions[3 * iX + 1] + .5, RX.positions[3 * iX + 2] + .5), (PX ? nX : oX).push(cX / 255, dX / 255, hX / 255, LX)
          }
          EX(XX.cells, Float32Array.from(aX), Float32Array.from(nX), nX.length / 4), XX.translucent = {
            Te: Float32Array.from(AX),
            colours: Float32Array.from(oX),
            count: oX.length / 4
          }, XX.translucentSortedFrom = null, tX(XX), XX.needsRender = !0
        }(XX, FR, CX, FX)
      }), [FR, CX, FX]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && function(XX, RX) {
          XX.chunkGridOrigin = RX, XX.chunkGridCentre = null, gX(XX)
        }(XX, vX.min)
      }), [vX]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && function(XX, RX, CX) {
          const fX = [],
            aX = [];
          if (null !== RX) {
            const {
              positions: XX,
              colours: nX,
              count: AX
            } = RX.surface;
            for (let RX = 0; RX < AX; RX++) {
              const AX = [XX[3 * RX], XX[3 * RX + 1], XX[3 * RX + 2]];
              [0, 1, 2].every((XX => AX[XX] >= CX.min[XX] - UX && AX[XX] <= CX.max[XX] + UX)) && (fX.push(AX[0] - CX.min[0] + .5, AX[1] - CX.min[1] + .5, AX[2] - CX.min[2] + .5), aX.push(nX[3 * RX] / 255, nX[3 * RX + 1] / 255, nX[3 * RX + 2] / 255, 1))
            }
          }
          EX(XX.schematicBlocks, Float32Array.from(fX), Float32Array.from(aX), aX.length / 4), XX.needsRender = !0
        }(XX, qX, vX)
      }), [qX, vX]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && null !== XX.chunkGrid && (XX.chunkGrid.isVisible = WR, XX.needsRender = !0)
      }), [WR, vX]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && function(XX, RX, CX) {
          const {
            camera: fX
          } = XX;
          fX.position.set(RX.position[0], RX.position[1], RX.position[2]), fX.rotation.set(RX.pitch, RX.heading, 0);
          const aX = (xX + 1) * GX.d.Ud * Math.sqrt(3);
          fX.maxZ = Math.max(aX, Math.hypot(...AR(RX.position, oR(aR({
            min: [0, 0, 0],
            max: CX
          }), -1))) + 2 * Math.hypot(...CX)), gX(XX), tX(XX), XX.needsRender = !0
        }(XX, vR, UR)
      }), [vR, UR]), (0, fX.useEffect)((() => {
        const XX = cR.current;
        null !== XX && (XX.targetOutline.isVisible = null !== qR, null !== qR && XX.targetOutline.position.set(qR.x - BR[0] + .5, qR.y - BR[1] + .5, qR.z - BR[2] + .5), XX.needsRender = !0)
      }), [qR, BR]);
      return (0, zX.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: iR,
        children: [(0, zX.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: LR,
          style: {
            width: `${dR.width}px`,
            height: `${dR.height}px`
          },
          tabIndex: 0,
          "aria-label": sX("3D heatmap"),
          onClick: () => {
            const XX = LR.current;
            if (null === XX) return;
            if (XX.focus({
                preventScroll: !0
              }), GR || !eR) return;
            const RX = XX.requestPointerLock();
            RX instanceof Promise ? RX.catch((XX => {
              XX instanceof DOMException && ("WrongDocumentError" === XX.name || "NotSupportedError" === XX.name) && bR(!1)
            })) : QR.current = !0
          },
          ...lR,
          onKeyDown: XX => {
            if (jR && pX.has(XX.code)) return XX.preventDefault(), void(() => {
              const XX = LR.current;
              null !== XX && document.pointerLockElement === XX ? (0, SX.d)() : null === XX || void 0 === XX || XX.blur()
            })();
            const RX = BX[XX.code];
            return jR && void 0 !== RX ? (XX.preventDefault(), void YX(RX)) : jR && (0, jX.e)("replayPlayPause", XX.code) && !(0, jX.e)("Zoom", XX.code) ? (XX.preventDefault(), void(XX.repeat || IX())) : jR && XX.code === VX ? (XX.preventDefault(), void DX()) : jR && XX.code === kX ? (XX.preventDefault(), void pR(null)) : jR && XX.code === yX ? (XX.preventDefault(), void ZR((XX => !XX))) : void lR.onKeyDown(XX)
          },
          onFocus: () => {
            uR(!0)
          },
          onBlur: () => {
            uR(!1), lR.onBlur()
          }
        }), hR && (0, zX.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: sX("3D view isn't available in this browser.")
        }), jR && (0, zX.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, zX.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: vR.position.map(((XX, RX) => (XX + BR[RX]).toFixed(2))).join(" ")
        }), WR && (0, zX.jsx)(OX, {
          heading: vR.heading,
          pitch: vR.pitch,
          onViewFrom: XX => {
            const RX = oR(XX, -1),
              CX = 0 === RX[1] ? {
                heading: Math.atan2(RX[0], RX[2]),
                pitch: 0
              } : {
                heading: vR.heading,
                pitch: RX[1] < 0 ? mX : -mX
              };
            pR(CR(kR, yR, xR, CX))
          },
          onTurn: (XX, RX) => {
            pR((CX => function(XX, RX, CX, fX) {
              return fR(XX, RX, {
                heading: XX.heading + CX * wX,
                pitch: Math.max(-mX, Math.min(mX, XX.pitch + fX * wX))
              })
            }(null !== CX && void 0 !== CX ? CX : KR.current.fittedView, aR(kR), XX, RX)))
          },
          onFlip: () => {
            pR((XX => function(XX, RX) {
              return fR(XX, RX, {
                heading: XX.heading + Math.PI,
                pitch: -XX.pitch
              })
            }(null !== XX && void 0 !== XX ? XX : KR.current.fittedView, aR(kR))))
          }
        }), null !== qR && (0, zX.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === HX ? sX("studio:heatmapBlockReadout", {
            x: qR.x,
            y: qR.y,
            z: qR.z,
            count: (0, PX.H)(qR.value)
          }) : HX(qR.x, qR.y, qR.z, qR.value)
        }), (0, zX.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [lX, (0, zX.jsx)(QX.R, {
            active: null === JR,
            onClick: () => {
              pR(null)
            },
            children: (0, zX.jsx)(TX.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function OX(XX) {
      let {
        heading: RX,
        pitch: CX,
        onViewFrom: aX,
        onTurn: nX,
        onFlip: AX
      } = XX;
      const {
        t: oX
      } = (0, NX.E)(), iX = (0, fX.useRef)(null), LX = XR({
        heading: RX,
        pitch: CX
      }), cX = RR(RX), dX = LR(LX, cX), hX = YX + DX + 2, PX = lX.flatMap((XX => [1, -1].map((RX => {
        const CX = oR(XX.direction, RX);
        return {
          ...XX,
          sign: RX,
          direction: CX,
          endX: hX + iR(CX, cX) * YX,
          endY: hX - iR(CX, dX) * YX,
          depth: iR(CX, LX)
        }
      })))).sort(((XX, RX) => RX.depth - XX.depth));
      return (0, zX.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * hX,
        height: 2 * hX,
        "aria-hidden": !0,
        onPointerDown: XX => {
          var RX, CX;
          XX.currentTarget.setPointerCapture(XX.pointerId);
          const fX = XX.target,
            aX = fX.getAttribute("data-end");
          iX.current = {
            pointerId: XX.pointerId,
            x: XX.clientX,
            y: XX.clientY,
            travel: 0,
            side: null === aX ? null : null !== (RX = null === (CX = PX[Number(aX)]) || void 0 === CX ? void 0 : CX.direction) && void 0 !== RX ? RX : null,
            isOnMiddle: fX.hasAttribute("data-middle")
          }
        },
        onPointerMove: XX => {
          const RX = iX.current;
          if (null === RX || RX.pointerId !== XX.pointerId) return;
          const CX = XX.clientX - RX.x,
            fX = XX.clientY - RX.y;
          RX.x = XX.clientX, RX.y = XX.clientY, RX.travel += Math.abs(CX) + Math.abs(fX), RX.travel >= HX && nX(CX, fX)
        },
        onPointerUp: XX => {
          const RX = iX.current;
          iX.current = null, null === RX || RX.pointerId !== XX.pointerId || RX.travel >= HX || (null !== RX.side ? aX(RX.side) : RX.isOnMiddle && AX())
        },
        onPointerCancel: () => {
          iX.current = null
        },
        children: [PX.map(((XX, RX) => {
          const CX = XX.sign > 0;
          return (0, zX.jsxs)("g", {
            children: [(0, zX.jsx)("line", {
              x1: hX,
              y1: hX,
              x2: XX.endX,
              y2: XX.endY,
              stroke: XX.colour,
              strokeOpacity: CX ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, zX.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": RX,
              cx: XX.endX,
              cy: XX.endY,
              r: CX ? DX : DX - 1,
              fill: XX.colour,
              fillOpacity: CX ? 1 : .3,
              stroke: XX.colour,
              strokeWidth: CX ? 0 : 1.5,
              children: (0, zX.jsx)("title", {
                children: `${oX("View from")} ${CX?"+":"\u2212"}${XX.name}`
              })
            }), CX && (0, zX.jsx)("text", {
              pointerEvents: "none",
              x: XX.endX,
              y: XX.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: XX.name
            })]
          }, `${CX?"+":"-"}${XX.name}`)
        })), (0, zX.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: hX,
          cy: hX,
          r: IX,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, zX.jsx)("title", {
            children: oX("View from the opposite side")
          })
        })]
      })
    }

    function gX(XX) {
      var RX, CX, fX;
      const {
        chunkGridOrigin: aX,
        camera: nX
      } = XX;
      if (null === aX) return;
      const AX = [nX.position.x, nX.position.y, nX.position.z],
        oX = [0, 2].map((XX => Math.floor((AX[XX] + aX[XX]) / GX.d.Ud))),
        iX = XX.chunkGridCentre;
      if (null !== iX && iX.every(((XX, RX) => XX === oX[RX]))) return;
      const dX = null === (RX = null === (CX = XX.chunkGrid) || void 0 === CX ? void 0 : CX.isVisible) || void 0 === RX || RX;
      null === (fX = XX.chunkGrid) || void 0 === fX || fX.dispose();
      const [PX, NX] = [0, 2].map(((XX, RX) => {
        const CX = [];
        for (let fX = oX[RX] - xX; fX <= oX[RX] + xX + 1; fX++) CX.push(fX * GX.d.Ud - aX[XX]);
        return CX
      })), eX = -aX[1], bX = [];
      for (const LX of NX) bX.push([new cX.tG(PX[0], eX, LX), new cX.tG(PX[PX.length - 1], eX, LX)]);
      for (const LX of PX) bX.push([new cX.tG(LX, eX, NX[0]), new cX.tG(LX, eX, NX[NX.length - 1])]);
      const QX = (0, hX.d)("Heatmap3DChunkGrid", {
        lines: bX
      }, XX.fe);
      QX.color = new LX.Color3(.45, .6, .78), QX.ne = !1, QX.isVisible = dX, XX.chunkGrid = QX, XX.chunkGridCentre = oX, XX.needsRender = !0
    }

    function EX(XX, RX, CX, fX) {
      XX.fXX("matrix", function(XX, RX) {
        const CX = new Float32Array(16 * RX);
        for (let fX = 0; fX < RX; fX++) {
          const RX = 16 * fX;
          CX[RX] = 1, CX[RX + 5] = 1, CX[RX + 10] = 1, CX[RX + 12] = XX[3 * fX], CX[RX + 13] = XX[3 * fX + 1], CX[RX + 14] = XX[3 * fX + 2], CX[RX + 15] = 1
        }
        return CX
      }(RX, fX), 16, !0), XX.fXX("color", CX, 4, !0), XX.isVisible = fX > 0
    }

    function tX(XX) {
      const {
        camera: RX,
        translucent: CX
      } = XX, fX = [RX.position.x, RX.position.y, RX.position.z], aX = XX.translucentSortedFrom;
      if (null !== aX && Math.hypot(fX[0] - aX[0], fX[1] - aX[1], fX[2] - aX[2]) < FX) return;
      XX.translucentSortedFrom = fX;
      const nX = new Float64Array(CX.count),
        AX = new Uint32Array(CX.count);
      for (let LX = 0; LX < CX.count; LX++) {
        const XX = CX.Te[3 * LX] - fX[0],
          RX = CX.Te[3 * LX + 1] - fX[1],
          aX = CX.Te[3 * LX + 2] - fX[2];
        nX[LX] = XX * XX + RX * RX + aX * aX, AX[LX] = LX
      }
      AX.sort(((XX, RX) => nX[RX] - nX[XX]));
      const oX = new Float32Array(3 * CX.count),
        iX = new Float32Array(4 * CX.count);
      AX.forEach(((XX, RX) => {
        oX.set(CX.Te.subarray(3 * XX, 3 * XX + 3), 3 * RX), iX.set(CX.colours.subarray(4 * XX, 4 * XX + 4), 4 * RX)
      })), EX(XX.translucentCells, oX, iX, CX.count), XX.needsRender = !0
    }

    function rX(XX, RX) {
      const CX = (CX, fX, aX) => new cX.tG(0 === CX ? XX[0] : RX[0], 0 === fX ? XX[1] : RX[1], 0 === aX ? XX[2] : RX[2]),
        fX = [];
      for (const aX of [0, 1])
        for (const XX of [0, 1]) fX.push([CX(0, aX, XX), CX(1, aX, XX)], [CX(aX, 0, XX), CX(aX, 1, XX)], [CX(aX, XX, 0), CX(aX, XX, 1)]);
      return fX
    }

    function XR(XX) {
      return [Math.sin(XX.heading) * Math.cos(XX.pitch), -Math.sin(XX.pitch), Math.cos(XX.heading) * Math.cos(XX.pitch)]
    }

    function RR(XX) {
      return [Math.cos(XX), 0, -Math.sin(XX)]
    }

    function CR(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: vX,
        pitch: KX
      };
      const aX = [XX.max[0] - XX.min[0], XX.max[1] - XX.min[1], XX.max[2] - XX.min[2]],
        nX = XR(fX),
        AX = RR(fX.heading),
        oX = LR(nX, AX),
        iX = Math.tan(CX / 2),
        LX = iX * RX;
      let cX = 1;
      for (const dX of [-aX[0] / 2, aX[0] / 2])
        for (const XX of [-aX[1] / 2, aX[1] / 2])
          for (const RX of [-aX[2] / 2, aX[2] / 2]) {
            const CX = [dX, XX, RX],
              fX = iR(CX, nX);
            cX = Math.max(cX, Math.abs(iR(CX, AX)) / LX - fX, Math.abs(iR(CX, oX)) / iX - fX)
          }
      return {
        position: AR([XX.min[0] + aX[0] / 2, XX.min[1] + aX[1] / 2, XX.min[2] + aX[2] / 2], oR(nX, -cX * qX)),
        heading: fX.heading,
        pitch: fX.pitch
      }
    }

    function fR(XX, RX, CX) {
      const fX = nR(XX),
        aX = nR(CX),
        nX = AR(XX.position, oR(RX, -1)),
        AX = [0, 1, 2].reduce(((XX, RX) => AR(XX, oR(aX[RX], iR(nX, fX[RX])))), [0, 0, 0]);
      return {
        position: AR(RX, AX),
        heading: CX.heading,
        pitch: CX.pitch
      }
    }

    function aR(XX) {
      return oR(AR(XX.min, XX.max), .5)
    }

    function nR(XX) {
      const RX = XR(XX),
        CX = RR(XX.heading);
      return [RX, CX, LR(RX, CX)]
    }

    function AR(XX, RX) {
      return [XX[0] + RX[0], XX[1] + RX[1], XX[2] + RX[2]]
    }

    function oR(XX, RX) {
      return [XX[0] * RX, XX[1] * RX, XX[2] * RX]
    }

    function iR(XX, RX) {
      return XX[0] * RX[0] + XX[1] * RX[1] + XX[2] * RX[2]
    }

    function LR(XX, RX) {
      return [XX[1] * RX[2] - XX[2] * RX[1], XX[2] * RX[0] - XX[0] * RX[2], XX[0] * RX[1] - XX[1] * RX[0]]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);