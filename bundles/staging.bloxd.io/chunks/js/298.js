export const id = 298;
export const ids = [298];
export const modules = {
  42839: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => pe
    });
    Pe(7614);
    var Be = Pe(59),
      fe = Pe(42842),
      Ee = Pe(43098),
      Ne = Pe(43203),
      Qe = Pe(43255),
      Fe = Pe(43273),
      ge = Pe(39666),
      Ue = Pe(39545),
      Ke = Pe(43402),
      ke = Pe(43461),
      ie = (Pe(43497), Pe(1394)),
      de = Pe(219),
      me = Pe(1355),
      Oe = Pe(24),
      Re = Pe(4009),
      ue = Pe(1702),
      Ze = Pe(1585),
      Se = Pe(7607),
      re = Pe(7622),
      Ie = Pe(5428),
      De = Pe(1456);
    const be = 1.2,
      ve = .2,
      ne = .0066 * Math.PI / 180,
      Ae = new Set(["Escape", "KeyG"]),
      ae = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      oe = "ArrowUp",
      we = new Set([...Object.keys(ae), oe, "ArrowDown"]),
      Je = 32,
      Xe = 1,
      le = 10,
      Ge = "F4",
      Ve = "Period",
      ye = Math.PI / 2 - .001,
      Le = Math.PI / 6,
      Ce = Math.PI / 6,
      We = 1.08,
      Ye = [{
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
      Te = 24,
      xe = 7,
      He = 4,
      qe = .01,
      ze = 4;

    function pe(ee) {
      let {
        heatmap: Me,
        scale: Pe,
        fullyOpaqueFrom: Xe,
        bounds: Le,
        fitBounds: Ce,
        schematic: We,
        controls: Ye,
        onStepTime: Te,
        onShowAllTime: xe,
        onTogglePlaying: He,
        getReadout: ze = null
      } = ee;
      const {
        t: pe
      } = (0, me.A)(), {
        clientEscMenuOptions: EM
      } = (0, Oe.o)(["clientEscMenuOptions"]), FM = (0, Be.useRef)(null), gM = (0, Be.useRef)(null), UM = (0, Be.useRef)(null), KM = (0, Re.b)(FM), [kM, iM] = (0, Be.useState)(!1), [dM, mM] = (0, Be.useState)(!1), [OM, RM] = (0, Be.useState)(!0), uM = (0, Be.useRef)(!1), [ZM, SM] = (0, Be.useState)(!1), rM = dM || !OM && ZM, [IM, DM] = (0, Be.useState)(!1), [bM, vM] = (0, Be.useState)(!0), [nM, AM] = (0, Be.useState)(null), aM = Le.min, [oM, wM] = (0, Be.useState)(aM);
      oM[0] === aM[0] && oM[1] === aM[1] && oM[2] === aM[2] || (wM(aM), null !== nM && AM({
        ...nM,
        position: NM(nM.position, NM(oM, QM(aM, -1)))
      }));
      const JM = (0, Be.useMemo)((() => function(ee) {
          return [ee.max[0] - ee.min[0] + 1, ee.max[1] - ee.min[1] + 1, ee.max[2] - ee.min[2] + 1]
        }(Le)), [Le]),
        XM = (0, Be.useMemo)((() => function(ee, Me) {
          const Pe = [],
            Be = [];
          for (const [fe, Ee] of Object.entries(ee.frequencies)) {
            const ee = Number(fe);
            for (const [fe, Ne] of Object.entries(Ee)) {
              const Ee = Number(fe);
              for (const [fe, Qe] of Object.entries(Ne)) Qe <= 0 || (Pe.push(ee - Me[0], Ee - Me[1], Number(fe) - Me[2]), Be.push(Qe))
            }
          }
          return {
            positions: Int32Array.from(Pe),
            values: Float64Array.from(Be),
            count: Be.length
          }
        }(Me, aM)), [Me, aM]),
        lM = be * EM.cameraFOV / 100,
        GM = KM.height > 0 ? KM.width / KM.height : 1,
        VM = (0, Be.useMemo)((() => function(ee, Me) {
          return {
            min: [ee.min[0] - Me[0], ee.min[1] - Me[1], ee.min[2] - Me[2]],
            max: [ee.max[0] - Me[0] + 1, ee.max[1] - Me[1] + 1, ee.max[2] - Me[2] + 1]
          }
        }(Ce, aM)), [Ce, aM]),
        yM = PM(VM, GM, lM),
        LM = null !== nM && void 0 !== nM ? nM : yM,
        CM = (0, Be.useRef)({
          fittedView: yM,
          fieldOfView: lM,
          mouseSensitivity: EM.mouseSensitivity,
          canLock: OM
        });
      CM.current = {
        fittedView: yM,
        fieldOfView: lM,
        mouseSensitivity: EM.mouseSensitivity,
        canLock: OM
      };
      const WM = (0, Be.useMemo)((() => {
          if (!rM) return null;
          const ee = (ee, Pe, Be) => {
              var fe, Ee, Ne;
              return null !== (fe = null === (Ee = Me.frequencies[ee + aM[0]]) || void 0 === Ee || null === (Ne = Ee[Pe + aM[1]]) || void 0 === Ne ? void 0 : Ne[Be + aM[2]]) && void 0 !== fe ? fe : 0
            },
            Be = function(ee, Me, Pe, Be) {
              let fe = 0,
                Ee = 1 / 0;
              for (const Ke of [0, 1, 2]) {
                if (0 === Me[Ke]) {
                  if (ee[Ke] < 0 || ee[Ke] > Pe[Ke]) return null;
                  continue
                }
                const Be = (0 - ee[Ke]) / Me[Ke],
                  Ne = (Pe[Ke] - ee[Ke]) / Me[Ke];
                fe = Math.max(fe, Math.min(Be, Ne)), Ee = Math.min(Ee, Math.max(Be, Ne))
              }
              if (fe > Ee) return null;
              const Ne = [0, 1, 2].map((Be => Math.min(Pe[Be] - 1, Math.max(0, Math.floor(ee[Be] + Me[Be] * fe))))),
                Qe = [0, 1, 2].map((ee => Math.sign(Me[ee]))),
                Fe = [0, 1, 2].map((Pe => {
                  if (0 === Qe[Pe]) return 1 / 0;
                  return ((Qe[Pe] > 0 ? Ne[Pe] + 1 : Ne[Pe]) - ee[Pe]) / Me[Pe]
                })),
                ge = [0, 1, 2].map((ee => 0 === Qe[ee] ? 1 / 0 : Math.abs(1 / Me[ee])));
              let Ue = null;
              for (;;) {
                const ee = Be(Ne[0], Ne[1], Ne[2]);
                if (ee >= 1) return Ne;
                ee > 0 && (Ue = [Ne[0], Ne[1], Ne[2]]);
                const Me = Fe[0] < Fe[1] ? Fe[0] < Fe[2] ? 0 : 2 : Fe[1] < Fe[2] ? 1 : 2;
                if (Fe[Me] > Ee) return Ue;
                if (Ne[Me] += Qe[Me], Fe[Me] += ge[Me], Ne[Me] < 0 || Ne[Me] >= Pe[Me]) return Ue
              }
            }(LM.position, eM(LM), JM, ((Me, Be, fe) => (0, Se.u)(ee(Me, Be, fe), Pe, Xe)));
          return null === Be ? null : {
            x: Be[0] + aM[0],
            y: Be[1] + aM[1],
            z: Be[2] + aM[2],
            value: ee(Be[0], Be[1], Be[2])
          }
        }), [rM, Me, aM, LM, JM, Pe, Xe]),
        {
          keyHandlers: YM
        } = (0, re.e)({
          isEnabled: rM,
          claimedKeyCodes: we,
          wk: ee => {
            AM((Me => function(ee, Me) {
              const Pe = [Math.sin(ee.heading), 0, Math.cos(ee.heading)],
                Be = NM(NM(QM(Pe, Me.forward), QM(MM(ee.heading), Me.right)), [0, Me.up, 0]);
              return {
                ...ee,
                position: NM(ee.position, Be)
              }
            }(null !== Me && void 0 !== Me ? Me : CM.current.fittedView, ee)))
          },
          onZoomChange: DM
        });
      (0, Be.useEffect)((() => {
        const ee = gM.current;
        if (!ee) return;
        let Me;
        try {
          Me = function(ee, Me) {
            const Pe = new fe.c(ee, !0, {
                stencil: !1
              }, !0),
              Be = new Ee.d(Pe),
              [ie, de, me] = Se.L;
            Be.clearColor = new ge.d(ie / 255, de / 255, me / 255, 1);
            const Oe = new Ne.d("Heatmap3DCamera", Ue.qd.Zero(), Be);
            Oe.fov = Me, Oe.minZ = .05;
            const Re = new Qe.e("Heatmap3DLight", new Ue.qd(.4, 1, -.6), Be);
            Re.diffuse = ge.Color3.White(), Re.groundColor = ge.Color3.Black(), Re.specular = ge.Color3.Black();
            const ue = new Fe.StandardMaterial("Heatmap3DCellMaterial", Be);
            ue.diffuseColor = new ge.Color3(.4, .4, .4), ue.emissiveColor = new ge.Color3(.62, .62, .62), ue.specularColor = ge.Color3.Black();
            const Ze = (0, Ke.e)("Heatmap3DCells", {
              size: 1
            }, Be);
            Ze.material = ue, Ze.fO = !1, Ze.Hd = !0, Ze.isVisible = !1;
            const re = (0, Ke.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, Be);
            re.material = ue, re.hasVertexAlpha = !0, re.fO = !1, re.Hd = !0, re.isVisible = !1;
            const Ie = new Fe.StandardMaterial("Heatmap3DSchematicMaterial", Be);
            Ie.diffuseColor = new ge.Color3(.6, .6, .6), Ie.emissiveColor = new ge.Color3(.4, .4, .4), Ie.specularColor = ge.Color3.Black();
            const De = (0, Ke.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Be);
            De.material = Ie, De.fO = !1, De.Hd = !0, De.isVisible = !1;
            const be = (0, ke.c)("Heatmap3DTarget", {
              lines: te([-.52, -.52, -.52], [.52, .52, .52])
            }, Be);
            return be.color = new ge.Color3(.06, .14, .23), be.renderingGroupId = 1, be.fO = !1, be.isVisible = !1, {
              engine: Pe,
              PO: Be,
              camera: Oe,
              cells: Ze,
              translucentCells: re,
              translucent: {
                ti: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: De,
              targetOutline: be,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Me,
              needsRender: !0
            }
          }(ee, CM.current.fieldOfView)
        } catch (Pe) {
          return console.error("Failed to start the 3D heatmap", Pe), void iM(!0)
        }
        return UM.current = Me, Me.engine.runRenderLoop((() => {
          const ee = Me.camera;
          ee.fov !== Me.targetFieldOfView && (ee.fov += (Me.targetFieldOfView - ee.fov) * (ee.fov > Me.targetFieldOfView ? .3 : .2), Math.abs(Me.targetFieldOfView - ee.fov) < 5e-4 && (ee.fov = Me.targetFieldOfView), Me.needsRender = !0), Me.needsRender && (Me.PO.render(), Me.needsRender = !Me.PO.isReady() || !Me.engine.areAllEffectsReady())
        })), () => {
          UM.current = null, Me.engine.dispose()
        }
      }), []), (0, Be.useEffect)((() => {
        const ee = gM.current;
        if (!ee) return;
        const Me = () => {
            uM.current = !1, mM(document.pointerLockElement === ee)
          },
          Pe = () => {
            uM.current && (uM.current = !1, RM(!1))
          },
          Be = Me => {
            const Pe = !CM.current.canLock && document.activeElement === ee && 0 !== (1 & Me.buttons);
            if (document.pointerLockElement !== ee && !Pe) return;
            const Be = CM.current.mouseSensitivity * ne;
            AM((ee => function(ee, Me, Pe) {
              const Be = 2 * Math.PI;
              return {
                ...ee,
                heading: ((ee.heading + Me) % Be + Be) % Be,
                pitch: Math.max(-ye, Math.min(ye, ee.pitch + Pe))
              }
            }(null !== ee && void 0 !== ee ? ee : CM.current.fittedView, Me.movementX * Be, Me.movementY * Be)))
          };
        return document.addEventListener("pointerlockchange", Me), document.addEventListener("pointerlockerror", Pe), document.addEventListener("pointermove", Be), () => {
          document.removeEventListener("pointerlockchange", Me), document.removeEventListener("pointerlockerror", Pe), document.removeEventListener("pointermove", Be), document.pointerLockElement === ee && (0, Ie.b)()
        }
      }), []), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && 0 !== KM.width && 0 !== KM.height && (ee.engine.resize(), ee.needsRender = !0)
      }), [KM.width, KM.height]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && (ee.targetFieldOfView = lM * (IM ? ve : 1))
      }), [lM, IM]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && function(ee, Me, Pe, Be) {
          const fe = [],
            Ee = [],
            Ne = [],
            Qe = [];
          for (let Fe = 0; Fe < Me.count; Fe++) {
            const ee = Me.values[Fe],
              ge = (0, Se.u)(ee, Pe, Be);
            if (ge <= 0) continue;
            const [Ue, Ke, ke] = (0, Se.m)((0, Se.D)(ee, Pe)), ie = ge >= 1;
            (ie ? fe : Ne).push(Me.positions[3 * Fe] + .5, Me.positions[3 * Fe + 1] + .5, Me.positions[3 * Fe + 2] + .5), (ie ? Ee : Qe).push(Ue / 255, Ke / 255, ke / 255, ge)
          }
          se(ee.cells, Float32Array.from(fe), Float32Array.from(Ee), Ee.length / 4), ee.translucent = {
            ti: Float32Array.from(Ne),
            colours: Float32Array.from(Qe),
            count: Qe.length / 4
          }, ee.translucentSortedFrom = null, he(ee), ee.needsRender = !0
        }(ee, XM, Pe, Xe)
      }), [XM, Pe, Xe]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && function(ee, Me) {
          ee.chunkGridOrigin = Me, ee.chunkGridCentre = null, je(ee)
        }(ee, Le.min)
      }), [Le]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && function(ee, Me, Pe) {
          const Be = [],
            fe = [];
          if (null !== Me) {
            const {
              positions: ee,
              colours: Ee,
              count: Ne
            } = Me.surface;
            for (let Me = 0; Me < Ne; Me++) {
              const Ne = [ee[3 * Me], ee[3 * Me + 1], ee[3 * Me + 2]];
              [0, 1, 2].every((ee => Ne[ee] >= Pe.min[ee] - Je && Ne[ee] <= Pe.max[ee] + Je)) && (Be.push(Ne[0] - Pe.min[0] + .5, Ne[1] - Pe.min[1] + .5, Ne[2] - Pe.min[2] + .5), fe.push(Ee[3 * Me] / 255, Ee[3 * Me + 1] / 255, Ee[3 * Me + 2] / 255, 1))
            }
          }
          se(ee.schematicBlocks, Float32Array.from(Be), Float32Array.from(fe), fe.length / 4), ee.needsRender = !0
        }(ee, We, Le)
      }), [We, Le]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && null !== ee.chunkGrid && (ee.chunkGrid.isVisible = bM, ee.needsRender = !0)
      }), [bM, Le]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && function(ee, Me, Pe) {
          const {
            camera: Be
          } = ee;
          Be.position.set(Me.position[0], Me.position[1], Me.position[2]), Be.rotation.set(Me.pitch, Me.heading, 0);
          const fe = (le + 1) * de.e.UK * Math.sqrt(3);
          Be.maxZ = Math.max(fe, Math.hypot(...NM(Me.position, QM(fM({
            min: [0, 0, 0],
            max: Pe
          }), -1))) + 2 * Math.hypot(...Pe)), je(ee), he(ee), ee.needsRender = !0
        }(ee, LM, JM)
      }), [LM, JM]), (0, Be.useEffect)((() => {
        const ee = UM.current;
        null !== ee && (ee.targetOutline.isVisible = null !== WM, null !== WM && ee.targetOutline.position.set(WM.x - aM[0] + .5, WM.y - aM[1] + .5, WM.z - aM[2] + .5), ee.needsRender = !0)
      }), [WM, aM]);
      return (0, De.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: FM,
        children: [(0, De.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: gM,
          style: {
            width: `${KM.width}px`,
            height: `${KM.height}px`
          },
          tabIndex: 0,
          "aria-label": pe("3D heatmap"),
          onClick: () => {
            const ee = gM.current;
            if (null === ee) return;
            if (ee.focus({
                preventScroll: !0
              }), dM || !OM) return;
            const Me = ee.requestPointerLock();
            Me instanceof Promise ? Me.catch((ee => {
              ee instanceof DOMException && ("WrongDocumentError" === ee.name || "NotSupportedError" === ee.name) && RM(!1)
            })) : uM.current = !0
          },
          ...YM,
          onKeyDown: ee => {
            if (rM && Ae.has(ee.code)) return ee.preventDefault(), void(() => {
              const ee = gM.current;
              null !== ee && document.pointerLockElement === ee ? (0, Ie.b)() : null === ee || void 0 === ee || ee.blur()
            })();
            const Me = ae[ee.code];
            return rM && void 0 !== Me ? (ee.preventDefault(), void Te(Me)) : rM && (0, re.c)("replayPlayPause", ee.code) && !(0, re.c)("Zoom", ee.code) ? (ee.preventDefault(), void(ee.repeat || He())) : rM && ee.code === oe ? (ee.preventDefault(), void xe()) : rM && ee.code === Ve ? (ee.preventDefault(), void AM(null)) : rM && ee.code === Ge ? (ee.preventDefault(), void vM((ee => !ee))) : void YM.onKeyDown(ee)
          },
          onFocus: () => {
            SM(!0)
          },
          onBlur: () => {
            SM(!1), YM.onBlur()
          }
        }), kM && (0, De.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: pe("3D view isn't available in this browser.")
        }), rM && (0, De.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, De.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: LM.position.map(((ee, Me) => (ee + aM[Me]).toFixed(2))).join(" ")
        }), bM && (0, De.jsx)(ce, {
          heading: LM.heading,
          pitch: LM.pitch,
          onViewFrom: ee => {
            const Me = QM(ee, -1),
              Pe = 0 === Me[1] ? {
                heading: Math.atan2(Me[0], Me[2]),
                pitch: 0
              } : {
                heading: LM.heading,
                pitch: Me[1] < 0 ? ye : -ye
              };
            AM(PM(VM, GM, lM, Pe))
          },
          onTurn: (ee, Me) => {
            AM((Pe => function(ee, Me, Pe, Be) {
              return BM(ee, Me, {
                heading: ee.heading + Pe * qe,
                pitch: Math.max(-ye, Math.min(ye, ee.pitch + Be * qe))
              })
            }(null !== Pe && void 0 !== Pe ? Pe : CM.current.fittedView, fM(VM), ee, Me)))
          },
          onFlip: () => {
            AM((ee => function(ee, Me) {
              return BM(ee, Me, {
                heading: ee.heading + Math.PI,
                pitch: -ee.pitch
              })
            }(null !== ee && void 0 !== ee ? ee : CM.current.fittedView, fM(VM))))
          }
        }), null !== WM && (0, De.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === ze ? pe("studio:heatmapBlockReadout", {
            x: WM.x,
            y: WM.y,
            z: WM.z,
            count: (0, ie.F)(WM.value)
          }) : ze(WM.x, WM.y, WM.z, WM.value)
        }), (0, De.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Ye, (0, De.jsx)(ue.S, {
            active: null === nM,
            onClick: () => {
              AM(null)
            },
            children: (0, De.jsx)(Ze.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function ce(ee) {
      let {
        heading: Me,
        pitch: Pe,
        onViewFrom: fe,
        onTurn: Ee,
        onFlip: Ne
      } = ee;
      const {
        t: Qe
      } = (0, me.A)(), Fe = (0, Be.useRef)(null), ge = eM({
        heading: Me,
        pitch: Pe
      }), Ue = MM(Me), Ke = gM(ge, Ue), ke = Te + xe + 2, ie = Ye.flatMap((ee => [1, -1].map((Me => {
        const Pe = QM(ee.direction, Me);
        return {
          ...ee,
          sign: Me,
          direction: Pe,
          endX: ke + FM(Pe, Ue) * Te,
          endY: ke - FM(Pe, Ke) * Te,
          depth: FM(Pe, ge)
        }
      })))).sort(((ee, Me) => Me.depth - ee.depth));
      return (0, De.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ke,
        height: 2 * ke,
        "aria-hidden": !0,
        onPointerDown: ee => {
          var Me, Pe;
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const Be = ee.target,
            fe = Be.getAttribute("data-end");
          Fe.current = {
            pointerId: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY,
            travel: 0,
            side: null === fe ? null : null !== (Me = null === (Pe = ie[Number(fe)]) || void 0 === Pe ? void 0 : Pe.direction) && void 0 !== Me ? Me : null,
            isOnMiddle: Be.hasAttribute("data-middle")
          }
        },
        onPointerMove: ee => {
          const Me = Fe.current;
          if (null === Me || Me.pointerId !== ee.pointerId) return;
          const Pe = ee.clientX - Me.x,
            Be = ee.clientY - Me.y;
          Me.x = ee.clientX, Me.y = ee.clientY, Me.travel += Math.abs(Pe) + Math.abs(Be), Me.travel >= ze && Ee(Pe, Be)
        },
        onPointerUp: ee => {
          const Me = Fe.current;
          Fe.current = null, null === Me || Me.pointerId !== ee.pointerId || Me.travel >= ze || (null !== Me.side ? fe(Me.side) : Me.isOnMiddle && Ne())
        },
        onPointerCancel: () => {
          Fe.current = null
        },
        children: [ie.map(((ee, Me) => {
          const Pe = ee.sign > 0;
          return (0, De.jsxs)("g", {
            children: [(0, De.jsx)("line", {
              x1: ke,
              y1: ke,
              x2: ee.endX,
              y2: ee.endY,
              stroke: ee.colour,
              strokeOpacity: Pe ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, De.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Me,
              cx: ee.endX,
              cy: ee.endY,
              r: Pe ? xe : xe - 1,
              fill: ee.colour,
              fillOpacity: Pe ? 1 : .3,
              stroke: ee.colour,
              strokeWidth: Pe ? 0 : 1.5,
              children: (0, De.jsx)("title", {
                children: `${Qe("View from")} ${Pe?"+":"\u2212"}${ee.name}`
              })
            }), Pe && (0, De.jsx)("text", {
              pointerEvents: "none",
              x: ee.endX,
              y: ee.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ee.name
            })]
          }, `${Pe?"+":"-"}${ee.name}`)
        })), (0, De.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ke,
          cy: ke,
          r: He,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, De.jsx)("title", {
            children: Qe("View from the opposite side")
          })
        })]
      })
    }

    function je(ee) {
      var Me, Pe, Be;
      const {
        chunkGridOrigin: fe,
        camera: Ee
      } = ee;
      if (null === fe) return;
      const Ne = [Ee.position.x, Ee.position.y, Ee.position.z],
        Qe = [0, 2].map((ee => Math.floor((Ne[ee] + fe[ee]) / de.e.UK))),
        Fe = ee.chunkGridCentre;
      if (null !== Fe && Fe.every(((ee, Me) => ee === Qe[Me]))) return;
      const Ke = null === (Me = null === (Pe = ee.chunkGrid) || void 0 === Pe ? void 0 : Pe.isVisible) || void 0 === Me || Me;
      null === (Be = ee.chunkGrid) || void 0 === Be || Be.dispose();
      const [ie, me] = [0, 2].map(((ee, Me) => {
        const Pe = [];
        for (let Be = Qe[Me] - le; Be <= Qe[Me] + le + 1; Be++) Pe.push(Be * de.e.UK - fe[ee]);
        return Pe
      })), Oe = -fe[1], Re = [];
      for (const ge of me) Re.push([new Ue.qd(ie[0], Oe, ge), new Ue.qd(ie[ie.length - 1], Oe, ge)]);
      for (const ge of ie) Re.push([new Ue.qd(ge, Oe, me[0]), new Ue.qd(ge, Oe, me[me.length - 1])]);
      const ue = (0, ke.c)("Heatmap3DChunkGrid", {
        lines: Re
      }, ee.PO);
      ue.color = new ge.Color3(.45, .6, .78), ue.fO = !1, ue.isVisible = Ke, ee.chunkGrid = ue, ee.chunkGridCentre = Qe, ee.needsRender = !0
    }

    function se(ee, Me, Pe, Be) {
      ee.PPe("matrix", function(ee, Me) {
        const Pe = new Float32Array(16 * Me);
        for (let Be = 0; Be < Me; Be++) {
          const Me = 16 * Be;
          Pe[Me] = 1, Pe[Me + 5] = 1, Pe[Me + 10] = 1, Pe[Me + 12] = ee[3 * Be], Pe[Me + 13] = ee[3 * Be + 1], Pe[Me + 14] = ee[3 * Be + 2], Pe[Me + 15] = 1
        }
        return Pe
      }(Me, Be), 16, !0), ee.PPe("color", Pe, 4, !0), ee.isVisible = Be > 0
    }

    function he(ee) {
      const {
        camera: Me,
        translucent: Pe
      } = ee, Be = [Me.position.x, Me.position.y, Me.position.z], fe = ee.translucentSortedFrom;
      if (null !== fe && Math.hypot(Be[0] - fe[0], Be[1] - fe[1], Be[2] - fe[2]) < Xe) return;
      ee.translucentSortedFrom = Be;
      const Ee = new Float64Array(Pe.count),
        Ne = new Uint32Array(Pe.count);
      for (let ge = 0; ge < Pe.count; ge++) {
        const ee = Pe.ti[3 * ge] - Be[0],
          Me = Pe.ti[3 * ge + 1] - Be[1],
          fe = Pe.ti[3 * ge + 2] - Be[2];
        Ee[ge] = ee * ee + Me * Me + fe * fe, Ne[ge] = ge
      }
      Ne.sort(((ee, Me) => Ee[Me] - Ee[ee]));
      const Qe = new Float32Array(3 * Pe.count),
        Fe = new Float32Array(4 * Pe.count);
      Ne.forEach(((ee, Me) => {
        Qe.set(Pe.ti.subarray(3 * ee, 3 * ee + 3), 3 * Me), Fe.set(Pe.colours.subarray(4 * ee, 4 * ee + 4), 4 * Me)
      })), se(ee.translucentCells, Qe, Fe, Pe.count), ee.needsRender = !0
    }

    function te(ee, Me) {
      const Pe = (Pe, Be, fe) => new Ue.qd(0 === Pe ? ee[0] : Me[0], 0 === Be ? ee[1] : Me[1], 0 === fe ? ee[2] : Me[2]),
        Be = [];
      for (const fe of [0, 1])
        for (const ee of [0, 1]) Be.push([Pe(0, fe, ee), Pe(1, fe, ee)], [Pe(fe, 0, ee), Pe(fe, 1, ee)], [Pe(fe, ee, 0), Pe(fe, ee, 1)]);
      return Be
    }

    function eM(ee) {
      return [Math.sin(ee.heading) * Math.cos(ee.pitch), -Math.sin(ee.pitch), Math.cos(ee.heading) * Math.cos(ee.pitch)]
    }

    function MM(ee) {
      return [Math.cos(ee), 0, -Math.sin(ee)]
    }

    function PM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Le,
        pitch: Ce
      };
      const fe = [ee.max[0] - ee.min[0], ee.max[1] - ee.min[1], ee.max[2] - ee.min[2]],
        Ee = eM(Be),
        Ne = MM(Be.heading),
        Qe = gM(Ee, Ne),
        Fe = Math.tan(Pe / 2),
        ge = Fe * Me;
      let Ue = 1;
      for (const Ke of [-fe[0] / 2, fe[0] / 2])
        for (const ee of [-fe[1] / 2, fe[1] / 2])
          for (const Me of [-fe[2] / 2, fe[2] / 2]) {
            const Pe = [Ke, ee, Me],
              Be = FM(Pe, Ee);
            Ue = Math.max(Ue, Math.abs(FM(Pe, Ne)) / ge - Be, Math.abs(FM(Pe, Qe)) / Fe - Be)
          }
      return {
        position: NM([ee.min[0] + fe[0] / 2, ee.min[1] + fe[1] / 2, ee.min[2] + fe[2] / 2], QM(Ee, -Ue * We)),
        heading: Be.heading,
        pitch: Be.pitch
      }
    }

    function BM(ee, Me, Pe) {
      const Be = EM(ee),
        fe = EM(Pe),
        Ee = NM(ee.position, QM(Me, -1)),
        Ne = [0, 1, 2].reduce(((ee, Me) => NM(ee, QM(fe[Me], FM(Ee, Be[Me])))), [0, 0, 0]);
      return {
        position: NM(Me, Ne),
        heading: Pe.heading,
        pitch: Pe.pitch
      }
    }

    function fM(ee) {
      return QM(NM(ee.min, ee.max), .5)
    }

    function EM(ee) {
      const Me = eM(ee),
        Pe = MM(ee.heading);
      return [Me, Pe, gM(Me, Pe)]
    }

    function NM(ee, Me) {
      return [ee[0] + Me[0], ee[1] + Me[1], ee[2] + Me[2]]
    }

    function QM(ee, Me) {
      return [ee[0] * Me, ee[1] * Me, ee[2] * Me]
    }

    function FM(ee, Me) {
      return ee[0] * Me[0] + ee[1] * Me[1] + ee[2] * Me[2]
    }

    function gM(ee, Me) {
      return [ee[1] * Me[2] - ee[2] * Me[1], ee[2] * Me[0] - ee[0] * Me[2], ee[0] * Me[1] - ee[1] * Me[0]]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);