export const id = 290;
export const ids = [290];
export const modules = {
  44244: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => xe
    });
    je(8464);
    var le = je(69),
      Me = je(44253),
      ae = je(44504),
      Re = je(44628),
      ne = je(44667),
      Ye = je(44687),
      re = je(41040),
      oe = je(40907),
      Ke = je(44831),
      ie = je(44895),
      Ae = (je(44920), je(430)),
      we = je(862),
      fe = je(1412),
      Ne = je(20),
      Pe = je(4941),
      me = je(1768),
      pe = je(1676),
      ce = je(8459),
      ve = je(8472),
      Se = je(6051),
      he = je(40503),
      Ge = je(1515);
    const Fe = 1.2,
      ge = .2,
      te = new Set(["Escape", "KeyG"]),
      Be = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ze = "ArrowUp",
      Le = new Set([...Object.keys(Be), ze, "ArrowDown"]),
      Te = 32,
      Ue = 1,
      qe = 10,
      Je = "F4",
      We = "Period",
      Ce = Math.PI / 2 - .001,
      ye = Math.PI / 6,
      Ie = Math.PI / 6,
      He = 1.08,
      se = [{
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
      be = 24,
      de = 7,
      ke = 4,
      Oe = .01,
      Xe = 4;

    function xe(ee) {
      let {
        heatmap: Qe,
        scale: je,
        fullyOpaqueFrom: Ue,
        bounds: ye,
        fitBounds: Ie,
        schematic: He,
        controls: se,
        onStepTime: be,
        onShowAllTime: de,
        onTogglePlaying: ke,
        getReadout: Xe = null
      } = ee;
      const {
        t: xe
      } = (0, fe.F)(), {
        clientEscMenuOptions: aQ
      } = (0, Ne.n)(["clientEscMenuOptions"]), YQ = (0, le.useRef)(null), rQ = (0, le.useRef)(null), oQ = (0, le.useRef)(null), KQ = (0, Pe.e)(YQ), [iQ, AQ] = (0, le.useState)(!1), [wQ, fQ] = (0, le.useState)(!1), [NQ, PQ] = (0, le.useState)(!0), mQ = (0, le.useRef)(!1), [pQ, cQ] = (0, le.useState)(!1), vQ = wQ || !NQ && pQ, [SQ, hQ] = (0, le.useState)(!1), [GQ, FQ] = (0, le.useState)(!0), [gQ, tQ] = (0, le.useState)(null), BQ = ye.min, [zQ, LQ] = (0, le.useState)(BQ);
      zQ[0] === BQ[0] && zQ[1] === BQ[1] && zQ[2] === BQ[2] || (LQ(BQ), null !== gQ && tQ({
        ...gQ,
        position: RQ(gQ.position, RQ(zQ, nQ(BQ, -1)))
      }));
      const TQ = (0, le.useMemo)((() => function(ee) {
          return [ee.max[0] - ee.min[0] + 1, ee.max[1] - ee.min[1] + 1, ee.max[2] - ee.min[2] + 1]
        }(ye)), [ye]),
        UQ = (0, le.useMemo)((() => function(ee, Qe) {
          const je = [],
            le = [];
          for (const [Me, ae] of Object.entries(ee.frequencies)) {
            const ee = Number(Me);
            for (const [Me, Re] of Object.entries(ae)) {
              const ae = Number(Me);
              for (const [Me, ne] of Object.entries(Re)) ne <= 0 || (je.push(ee - Qe[0], ae - Qe[1], Number(Me) - Qe[2]), le.push(ne))
            }
          }
          return {
            positions: Int32Array.from(je),
            values: Float64Array.from(le),
            count: le.length
          }
        }(Qe, BQ)), [Qe, BQ]),
        qQ = Fe * aQ.cameraFOV / 100,
        JQ = KQ.height > 0 ? KQ.width / KQ.height : 1,
        WQ = (0, le.useMemo)((() => function(ee, Qe) {
          return {
            min: [ee.min[0] - Qe[0], ee.min[1] - Qe[1], ee.min[2] - Qe[2]],
            max: [ee.max[0] - Qe[0] + 1, ee.max[1] - Qe[1] + 1, ee.max[2] - Qe[2] + 1]
          }
        }(Ie, BQ)), [Ie, BQ]),
        CQ = jQ(WQ, JQ, qQ),
        yQ = null !== gQ && void 0 !== gQ ? gQ : CQ,
        IQ = (0, le.useRef)({
          fittedView: CQ,
          fieldOfView: qQ,
          mouseSensitivity: aQ.mouseSensitivity,
          canLock: NQ
        });
      IQ.current = {
        fittedView: CQ,
        fieldOfView: qQ,
        mouseSensitivity: aQ.mouseSensitivity,
        canLock: NQ
      };
      const HQ = (0, le.useMemo)((() => {
          if (!vQ) return null;
          const ee = (ee, je, le) => {
              var Me, ae, Re;
              return null !== (Me = null === (ae = Qe.frequencies[ee + BQ[0]]) || void 0 === ae || null === (Re = ae[je + BQ[1]]) || void 0 === Re ? void 0 : Re[le + BQ[2]]) && void 0 !== Me ? Me : 0
            },
            le = function(ee, Qe, je, le) {
              let Me = 0,
                ae = 1 / 0;
              for (const Ke of [0, 1, 2]) {
                if (0 === Qe[Ke]) {
                  if (ee[Ke] < 0 || ee[Ke] > je[Ke]) return null;
                  continue
                }
                const le = (0 - ee[Ke]) / Qe[Ke],
                  Re = (je[Ke] - ee[Ke]) / Qe[Ke];
                Me = Math.max(Me, Math.min(le, Re)), ae = Math.min(ae, Math.max(le, Re))
              }
              if (Me > ae) return null;
              const Re = [0, 1, 2].map((le => Math.min(je[le] - 1, Math.max(0, Math.floor(ee[le] + Qe[le] * Me))))),
                ne = [0, 1, 2].map((ee => Math.sign(Qe[ee]))),
                Ye = [0, 1, 2].map((je => {
                  if (0 === ne[je]) return 1 / 0;
                  return ((ne[je] > 0 ? Re[je] + 1 : Re[je]) - ee[je]) / Qe[je]
                })),
                re = [0, 1, 2].map((ee => 0 === ne[ee] ? 1 / 0 : Math.abs(1 / Qe[ee])));
              let oe = null;
              for (;;) {
                const ee = le(Re[0], Re[1], Re[2]);
                if (ee >= 1) return Re;
                ee > 0 && (oe = [Re[0], Re[1], Re[2]]);
                const Qe = Ye[0] < Ye[1] ? Ye[0] < Ye[2] ? 0 : 2 : Ye[1] < Ye[2] ? 1 : 2;
                if (Ye[Qe] > ae) return oe;
                if (Re[Qe] += ne[Qe], Ye[Qe] += re[Qe], Re[Qe] < 0 || Re[Qe] >= je[Qe]) return oe
              }
            }(yQ.position, eQ(yQ), TQ, ((Qe, le, Me) => (0, ce.y)(ee(Qe, le, Me), je, Ue)));
          return null === le ? null : {
            x: le[0] + BQ[0],
            y: le[1] + BQ[1],
            z: le[2] + BQ[2],
            value: ee(le[0], le[1], le[2])
          }
        }), [vQ, Qe, BQ, yQ, TQ, je, Ue]),
        {
          keyHandlers: sQ
        } = (0, ve.i)({
          isEnabled: vQ,
          claimedKeyCodes: Le,
          QA: ee => {
            tQ((Qe => function(ee, Qe) {
              const je = [Math.sin(ee.heading), 0, Math.cos(ee.heading)],
                le = RQ(RQ(nQ(je, Qe.forward), nQ(QQ(ee.heading), Qe.right)), [0, Qe.up, 0]);
              return {
                ...ee,
                position: RQ(ee.position, le)
              }
            }(null !== Qe && void 0 !== Qe ? Qe : IQ.current.fittedView, ee)))
          },
          onZoomChange: hQ
        });
      (0, le.useEffect)((() => {
        const ee = rQ.current;
        if (!ee) return;
        let Qe;
        try {
          Qe = function(ee, Qe) {
            const je = new Me.b(ee, !0, {
                stencil: !1
              }, !0),
              le = new ae.e(je),
              [Ae, we, fe] = ce.P;
            le.clearColor = new re.e(Ae / 255, we / 255, fe / 255, 1);
            const Ne = new Re.d("Heatmap3DCamera", oe.Qf.Zero(), le);
            Ne.fov = Qe, Ne.minZ = .05;
            const Pe = new ne.d("Heatmap3DLight", new oe.Qf(.4, 1, -.6), le);
            Pe.diffuse = re.Color3.White(), Pe.groundColor = re.Color3.Black(), Pe.specular = re.Color3.Black();
            const me = new Ye.StandardMaterial("Heatmap3DCellMaterial", le);
            me.diffuseColor = new re.Color3(.4, .4, .4), me.emissiveColor = new re.Color3(.62, .62, .62), me.specularColor = re.Color3.Black();
            const pe = (0, Ke.d)("Heatmap3DCells", {
              size: 1
            }, le);
            pe.material = me, pe.AN = !1, pe.ef = !0, pe.isVisible = !1;
            const ve = (0, Ke.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, le);
            ve.material = me, ve.hasVertexAlpha = !0, ve.AN = !1, ve.ef = !0, ve.isVisible = !1;
            const Se = new Ye.StandardMaterial("Heatmap3DSchematicMaterial", le);
            Se.diffuseColor = new re.Color3(.6, .6, .6), Se.emissiveColor = new re.Color3(.4, .4, .4), Se.specularColor = re.Color3.Black();
            const he = (0, Ke.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, le);
            he.material = Se, he.AN = !1, he.ef = !0, he.isVisible = !1;
            const Ge = (0, ie.b)("Heatmap3DTarget", {
              lines: De([-.52, -.52, -.52], [.52, .52, .52])
            }, le);
            return Ge.color = new re.Color3(.06, .14, .23), Ge.renderingGroupId = 1, Ge.AN = !1, Ge.isVisible = !1, {
              engine: je,
              KN: le,
              camera: Ne,
              cells: pe,
              translucentCells: ve,
              translucent: {
                Of: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: he,
              targetOutline: Ge,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Qe,
              needsRender: !0
            }
          }(ee, IQ.current.fieldOfView)
        } catch (je) {
          return console.error("Failed to start the 3D heatmap", je), void AQ(!0)
        }
        return oQ.current = Qe, Qe.engine.runRenderLoop((() => {
          const ee = Qe.camera;
          ee.fov !== Qe.targetFieldOfView && (ee.fov += (Qe.targetFieldOfView - ee.fov) * (ee.fov > Qe.targetFieldOfView ? .3 : .2), Math.abs(Qe.targetFieldOfView - ee.fov) < 5e-4 && (ee.fov = Qe.targetFieldOfView), Qe.needsRender = !0), Qe.needsRender && (Qe.KN.render(), Qe.needsRender = !Qe.KN.isReady() || !Qe.engine.areAllEffectsReady())
        })), () => {
          oQ.current = null, Qe.engine.dispose()
        }
      }), []), (0, le.useEffect)((() => {
        const ee = rQ.current;
        if (!ee) return;
        const Qe = () => {
            mQ.current = !1, fQ(document.pointerLockElement === ee)
          },
          je = () => {
            mQ.current && (mQ.current = !1, PQ(!1))
          },
          le = Qe => {
            const je = !IQ.current.canLock && document.activeElement === ee && 0 !== (1 & Qe.buttons);
            if (document.pointerLockElement !== ee && !je) return;
            const le = IQ.current.mouseSensitivity * he.h;
            tQ((ee => function(ee, Qe, je) {
              const le = 2 * Math.PI;
              return {
                ...ee,
                heading: ((ee.heading + Qe) % le + le) % le,
                pitch: Math.max(-Ce, Math.min(Ce, ee.pitch + je))
              }
            }(null !== ee && void 0 !== ee ? ee : IQ.current.fittedView, Qe.movementX * le, Qe.movementY * le)))
          };
        return document.addEventListener("pointerlockchange", Qe), document.addEventListener("pointerlockerror", je), document.addEventListener("pointermove", le), () => {
          document.removeEventListener("pointerlockchange", Qe), document.removeEventListener("pointerlockerror", je), document.removeEventListener("pointermove", le), document.pointerLockElement === ee && (0, Se.c)()
        }
      }), []), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && 0 !== KQ.width && 0 !== KQ.height && (ee.engine.resize(), ee.needsRender = !0)
      }), [KQ.width, KQ.height]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && (ee.targetFieldOfView = qQ * (SQ ? ge : 1))
      }), [qQ, SQ]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && function(ee, Qe, je, le) {
          const Me = [],
            ae = [],
            Re = [],
            ne = [];
          for (let Ye = 0; Ye < Qe.count; Ye++) {
            const ee = Qe.values[Ye],
              re = (0, ce.y)(ee, je, le);
            if (re <= 0) continue;
            const [oe, Ke, ie] = (0, ce.p)((0, ce.L)(ee, je)), Ae = re >= 1;
            (Ae ? Me : Re).push(Qe.positions[3 * Ye] + .5, Qe.positions[3 * Ye + 1] + .5, Qe.positions[3 * Ye + 2] + .5), (Ae ? ae : ne).push(oe / 255, Ke / 255, ie / 255, re)
          }
          ue(ee.cells, Float32Array.from(Me), Float32Array.from(ae), ae.length / 4), ee.translucent = {
            Of: Float32Array.from(Re),
            colours: Float32Array.from(ne),
            count: ne.length / 4
          }, ee.translucentSortedFrom = null, Ze(ee), ee.needsRender = !0
        }(ee, UQ, je, Ue)
      }), [UQ, je, Ue]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && function(ee, Qe) {
          ee.chunkGridOrigin = Qe, ee.chunkGridCentre = null, Ve(ee)
        }(ee, ye.min)
      }), [ye]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && function(ee, Qe, je) {
          const le = [],
            Me = [];
          if (null !== Qe) {
            const {
              positions: ee,
              colours: ae,
              count: Re
            } = Qe.surface;
            for (let Qe = 0; Qe < Re; Qe++) {
              const Re = [ee[3 * Qe], ee[3 * Qe + 1], ee[3 * Qe + 2]];
              [0, 1, 2].every((ee => Re[ee] >= je.min[ee] - Te && Re[ee] <= je.max[ee] + Te)) && (le.push(Re[0] - je.min[0] + .5, Re[1] - je.min[1] + .5, Re[2] - je.min[2] + .5), Me.push(ae[3 * Qe] / 255, ae[3 * Qe + 1] / 255, ae[3 * Qe + 2] / 255, 1))
            }
          }
          ue(ee.schematicBlocks, Float32Array.from(le), Float32Array.from(Me), Me.length / 4), ee.needsRender = !0
        }(ee, He, ye)
      }), [He, ye]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && null !== ee.chunkGrid && (ee.chunkGrid.isVisible = GQ, ee.needsRender = !0)
      }), [GQ, ye]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && function(ee, Qe, je) {
          const {
            camera: le
          } = ee;
          le.position.set(Qe.position[0], Qe.position[1], Qe.position[2]), le.rotation.set(Qe.pitch, Qe.heading, 0);
          const Me = (qe + 1) * we.h.tK * Math.sqrt(3);
          le.maxZ = Math.max(Me, Math.hypot(...RQ(Qe.position, nQ(MQ({
            min: [0, 0, 0],
            max: je
          }), -1))) + 2 * Math.hypot(...je)), Ve(ee), Ze(ee), ee.needsRender = !0
        }(ee, yQ, TQ)
      }), [yQ, TQ]), (0, le.useEffect)((() => {
        const ee = oQ.current;
        null !== ee && (ee.targetOutline.isVisible = null !== HQ, null !== HQ && ee.targetOutline.position.set(HQ.x - BQ[0] + .5, HQ.y - BQ[1] + .5, HQ.z - BQ[2] + .5), ee.needsRender = !0)
      }), [HQ, BQ]);
      return (0, Ge.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: YQ,
        children: [(0, Ge.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: rQ,
          style: {
            width: `${KQ.width}px`,
            height: `${KQ.height}px`
          },
          tabIndex: 0,
          "aria-label": xe("3D heatmap"),
          onClick: () => {
            const ee = rQ.current;
            if (null === ee) return;
            if (ee.focus({
                preventScroll: !0
              }), wQ || !NQ) return;
            const Qe = ee.requestPointerLock();
            Qe instanceof Promise ? Qe.catch((ee => {
              ee instanceof DOMException && ("WrongDocumentError" === ee.name || "NotSupportedError" === ee.name) && PQ(!1)
            })) : mQ.current = !0
          },
          ...sQ,
          onKeyDown: ee => {
            if (vQ && te.has(ee.code)) return ee.preventDefault(), void(() => {
              const ee = rQ.current;
              null !== ee && document.pointerLockElement === ee ? (0, Se.c)() : null === ee || void 0 === ee || ee.blur()
            })();
            const Qe = Be[ee.code];
            return vQ && void 0 !== Qe ? (ee.preventDefault(), void be(Qe)) : vQ && (0, ve.e)("replayPlayPause", ee.code) && !(0, ve.e)("Zoom", ee.code) ? (ee.preventDefault(), void(ee.repeat || ke())) : vQ && ee.code === ze ? (ee.preventDefault(), void de()) : vQ && ee.code === We ? (ee.preventDefault(), void tQ(null)) : vQ && ee.code === Je ? (ee.preventDefault(), void FQ((ee => !ee))) : void sQ.onKeyDown(ee)
          },
          onFocus: () => {
            cQ(!0)
          },
          onBlur: () => {
            cQ(!1), sQ.onBlur()
          }
        }), iQ && (0, Ge.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: xe("3D view isn't available in this browser.")
        }), vQ && (0, Ge.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Ge.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: yQ.position.map(((ee, Qe) => (ee + BQ[Qe]).toFixed(2))).join(" ")
        }), GQ && (0, Ge.jsx)(Ee, {
          heading: yQ.heading,
          pitch: yQ.pitch,
          onViewFrom: ee => {
            const Qe = nQ(ee, -1),
              je = 0 === Qe[1] ? {
                heading: Math.atan2(Qe[0], Qe[2]),
                pitch: 0
              } : {
                heading: yQ.heading,
                pitch: Qe[1] < 0 ? Ce : -Ce
              };
            tQ(jQ(WQ, JQ, qQ, je))
          },
          onTurn: (ee, Qe) => {
            tQ((je => function(ee, Qe, je, le) {
              return lQ(ee, Qe, {
                heading: ee.heading + je * Oe,
                pitch: Math.max(-Ce, Math.min(Ce, ee.pitch + le * Oe))
              })
            }(null !== je && void 0 !== je ? je : IQ.current.fittedView, MQ(WQ), ee, Qe)))
          },
          onFlip: () => {
            tQ((ee => function(ee, Qe) {
              return lQ(ee, Qe, {
                heading: ee.heading + Math.PI,
                pitch: -ee.pitch
              })
            }(null !== ee && void 0 !== ee ? ee : IQ.current.fittedView, MQ(WQ))))
          }
        }), null !== HQ && (0, Ge.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Xe ? xe("studio:heatmapBlockReadout", {
            x: HQ.x,
            y: HQ.y,
            z: HQ.z,
            count: (0, Ae.T)(HQ.value)
          }) : Xe(HQ.x, HQ.y, HQ.z, HQ.value)
        }), (0, Ge.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [se, (0, Ge.jsx)(me.$, {
            active: null === gQ,
            onClick: () => {
              tQ(null)
            },
            children: (0, Ge.jsx)(pe.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Ee(ee) {
      let {
        heading: Qe,
        pitch: je,
        onViewFrom: Me,
        onTurn: ae,
        onFlip: Re
      } = ee;
      const {
        t: ne
      } = (0, fe.F)(), Ye = (0, le.useRef)(null), re = eQ({
        heading: Qe,
        pitch: je
      }), oe = QQ(Qe), Ke = rQ(re, oe), ie = be + de + 2, Ae = se.flatMap((ee => [1, -1].map((Qe => {
        const je = nQ(ee.direction, Qe);
        return {
          ...ee,
          sign: Qe,
          direction: je,
          endX: ie + YQ(je, oe) * be,
          endY: ie - YQ(je, Ke) * be,
          depth: YQ(je, re)
        }
      })))).sort(((ee, Qe) => Qe.depth - ee.depth));
      return (0, Ge.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ie,
        height: 2 * ie,
        "aria-hidden": !0,
        onPointerDown: ee => {
          var Qe, je;
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const le = ee.target,
            Me = le.getAttribute("data-end");
          Ye.current = {
            pointerId: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY,
            travel: 0,
            side: null === Me ? null : null !== (Qe = null === (je = Ae[Number(Me)]) || void 0 === je ? void 0 : je.direction) && void 0 !== Qe ? Qe : null,
            isOnMiddle: le.hasAttribute("data-middle")
          }
        },
        onPointerMove: ee => {
          const Qe = Ye.current;
          if (null === Qe || Qe.pointerId !== ee.pointerId) return;
          const je = ee.clientX - Qe.x,
            le = ee.clientY - Qe.y;
          Qe.x = ee.clientX, Qe.y = ee.clientY, Qe.travel += Math.abs(je) + Math.abs(le), Qe.travel >= Xe && ae(je, le)
        },
        onPointerUp: ee => {
          const Qe = Ye.current;
          Ye.current = null, null === Qe || Qe.pointerId !== ee.pointerId || Qe.travel >= Xe || (null !== Qe.side ? Me(Qe.side) : Qe.isOnMiddle && Re())
        },
        onPointerCancel: () => {
          Ye.current = null
        },
        children: [Ae.map(((ee, Qe) => {
          const je = ee.sign > 0;
          return (0, Ge.jsxs)("g", {
            children: [(0, Ge.jsx)("line", {
              x1: ie,
              y1: ie,
              x2: ee.endX,
              y2: ee.endY,
              stroke: ee.colour,
              strokeOpacity: je ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Ge.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Qe,
              cx: ee.endX,
              cy: ee.endY,
              r: je ? de : de - 1,
              fill: ee.colour,
              fillOpacity: je ? 1 : .3,
              stroke: ee.colour,
              strokeWidth: je ? 0 : 1.5,
              children: (0, Ge.jsx)("title", {
                children: `${ne("View from")} ${je?"+":"\u2212"}${ee.name}`
              })
            }), je && (0, Ge.jsx)("text", {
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
          }, `${je?"+":"-"}${ee.name}`)
        })), (0, Ge.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ie,
          cy: ie,
          r: ke,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Ge.jsx)("title", {
            children: ne("View from the opposite side")
          })
        })]
      })
    }

    function Ve(ee) {
      var Qe, je, le;
      const {
        chunkGridOrigin: Me,
        camera: ae
      } = ee;
      if (null === Me) return;
      const Re = [ae.position.x, ae.position.y, ae.position.z],
        ne = [0, 2].map((ee => Math.floor((Re[ee] + Me[ee]) / we.h.tK))),
        Ye = ee.chunkGridCentre;
      if (null !== Ye && Ye.every(((ee, Qe) => ee === ne[Qe]))) return;
      const Ke = null === (Qe = null === (je = ee.chunkGrid) || void 0 === je ? void 0 : je.isVisible) || void 0 === Qe || Qe;
      null === (le = ee.chunkGrid) || void 0 === le || le.dispose();
      const [Ae, fe] = [0, 2].map(((ee, Qe) => {
        const je = [];
        for (let le = ne[Qe] - qe; le <= ne[Qe] + qe + 1; le++) je.push(le * we.h.tK - Me[ee]);
        return je
      })), Ne = -Me[1], Pe = [];
      for (const re of fe) Pe.push([new oe.Qf(Ae[0], Ne, re), new oe.Qf(Ae[Ae.length - 1], Ne, re)]);
      for (const re of Ae) Pe.push([new oe.Qf(re, Ne, fe[0]), new oe.Qf(re, Ne, fe[fe.length - 1])]);
      const me = (0, ie.b)("Heatmap3DChunkGrid", {
        lines: Pe
      }, ee.KN);
      me.color = new re.Color3(.45, .6, .78), me.AN = !1, me.isVisible = Ke, ee.chunkGrid = me, ee.chunkGridCentre = ne, ee.needsRender = !0
    }

    function ue(ee, Qe, je, le) {
      ee.nle("matrix", function(ee, Qe) {
        const je = new Float32Array(16 * Qe);
        for (let le = 0; le < Qe; le++) {
          const Qe = 16 * le;
          je[Qe] = 1, je[Qe + 5] = 1, je[Qe + 10] = 1, je[Qe + 12] = ee[3 * le], je[Qe + 13] = ee[3 * le + 1], je[Qe + 14] = ee[3 * le + 2], je[Qe + 15] = 1
        }
        return je
      }(Qe, le), 16, !0), ee.nle("color", je, 4, !0), ee.isVisible = le > 0
    }

    function Ze(ee) {
      const {
        camera: Qe,
        translucent: je
      } = ee, le = [Qe.position.x, Qe.position.y, Qe.position.z], Me = ee.translucentSortedFrom;
      if (null !== Me && Math.hypot(le[0] - Me[0], le[1] - Me[1], le[2] - Me[2]) < Ue) return;
      ee.translucentSortedFrom = le;
      const ae = new Float64Array(je.count),
        Re = new Uint32Array(je.count);
      for (let re = 0; re < je.count; re++) {
        const ee = je.Of[3 * re] - le[0],
          Qe = je.Of[3 * re + 1] - le[1],
          Me = je.Of[3 * re + 2] - le[2];
        ae[re] = ee * ee + Qe * Qe + Me * Me, Re[re] = re
      }
      Re.sort(((ee, Qe) => ae[Qe] - ae[ee]));
      const ne = new Float32Array(3 * je.count),
        Ye = new Float32Array(4 * je.count);
      Re.forEach(((ee, Qe) => {
        ne.set(je.Of.subarray(3 * ee, 3 * ee + 3), 3 * Qe), Ye.set(je.colours.subarray(4 * ee, 4 * ee + 4), 4 * Qe)
      })), ue(ee.translucentCells, ne, Ye, je.count), ee.needsRender = !0
    }

    function De(ee, Qe) {
      const je = (je, le, Me) => new oe.Qf(0 === je ? ee[0] : Qe[0], 0 === le ? ee[1] : Qe[1], 0 === Me ? ee[2] : Qe[2]),
        le = [];
      for (const Me of [0, 1])
        for (const ee of [0, 1]) le.push([je(0, Me, ee), je(1, Me, ee)], [je(Me, 0, ee), je(Me, 1, ee)], [je(Me, ee, 0), je(Me, ee, 1)]);
      return le
    }

    function eQ(ee) {
      return [Math.sin(ee.heading) * Math.cos(ee.pitch), -Math.sin(ee.pitch), Math.cos(ee.heading) * Math.cos(ee.pitch)]
    }

    function QQ(ee) {
      return [Math.cos(ee), 0, -Math.sin(ee)]
    }

    function jQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: ye,
        pitch: Ie
      };
      const Me = [ee.max[0] - ee.min[0], ee.max[1] - ee.min[1], ee.max[2] - ee.min[2]],
        ae = eQ(le),
        Re = QQ(le.heading),
        ne = rQ(ae, Re),
        Ye = Math.tan(je / 2),
        re = Ye * Qe;
      let oe = 1;
      for (const Ke of [-Me[0] / 2, Me[0] / 2])
        for (const ee of [-Me[1] / 2, Me[1] / 2])
          for (const Qe of [-Me[2] / 2, Me[2] / 2]) {
            const je = [Ke, ee, Qe],
              le = YQ(je, ae);
            oe = Math.max(oe, Math.abs(YQ(je, Re)) / re - le, Math.abs(YQ(je, ne)) / Ye - le)
          }
      return {
        position: RQ([ee.min[0] + Me[0] / 2, ee.min[1] + Me[1] / 2, ee.min[2] + Me[2] / 2], nQ(ae, -oe * He)),
        heading: le.heading,
        pitch: le.pitch
      }
    }

    function lQ(ee, Qe, je) {
      const le = aQ(ee),
        Me = aQ(je),
        ae = RQ(ee.position, nQ(Qe, -1)),
        Re = [0, 1, 2].reduce(((ee, Qe) => RQ(ee, nQ(Me[Qe], YQ(ae, le[Qe])))), [0, 0, 0]);
      return {
        position: RQ(Qe, Re),
        heading: je.heading,
        pitch: je.pitch
      }
    }

    function MQ(ee) {
      return nQ(RQ(ee.min, ee.max), .5)
    }

    function aQ(ee) {
      const Qe = eQ(ee),
        je = QQ(ee.heading);
      return [Qe, je, rQ(Qe, je)]
    }

    function RQ(ee, Qe) {
      return [ee[0] + Qe[0], ee[1] + Qe[1], ee[2] + Qe[2]]
    }

    function nQ(ee, Qe) {
      return [ee[0] * Qe, ee[1] * Qe, ee[2] * Qe]
    }

    function YQ(ee, Qe) {
      return ee[0] * Qe[0] + ee[1] * Qe[1] + ee[2] * Qe[2]
    }

    function rQ(ee, Qe) {
      return [ee[1] * Qe[2] - ee[2] * Qe[1], ee[2] * Qe[0] - ee[0] * Qe[2], ee[0] * Qe[1] - ee[1] * Qe[0]]
    }
  },
  40503: (ee, Qe, je) => {
    je.d(Qe, {
      C: () => Pe,
      F: () => oe,
      G: () => Ye,
      I: () => Ke,
      e: () => le,
      h: () => Me,
      k: () => we,
      m: () => Ae,
      o: () => ne,
      s: () => Ne,
      v: () => ie,
      y: () => re
    });
    const le = Math.PI / 2 - .001,
      Me = .0066 * Math.PI / 180,
      ae = 2 * Math.PI,
      Re = 1e-9;

    function ne(ee, Qe) {
      Qe.heading = ee.heading, Qe.pitch = ee.pitch
    }

    function Ye(ee, Qe) {
      const je = Qe - ee;
      return je - ae * Math.floor((je + Math.PI) / ae)
    }

    function re(ee, Qe, je) {
      return ee + Ye(ee, Qe) * je
    }

    function oe(ee) {
      if (!Number.isFinite(ee)) return ee;
      const Qe = ee - ae * Math.floor(ee / ae);
      return Qe < ae ? Qe : 0
    }

    function Ke(ee, Qe) {
      return ee + Ye(ee, Qe)
    }

    function ie(ee) {
      return ee < .5 ? 4 * ee * ee * ee : 1 - (-2 * ee + 2) ** 3 / 2
    }

    function Ae(ee) {
      return Math.max(-le, Math.min(le, ee))
    }

    function we(ee, Qe, je) {
      const le = Math.cos(Qe);
      return je[0] = le * Math.sin(ee), je[1] = -Math.sin(Qe), je[2] = le * Math.cos(ee), je
    }

    function fe(ee, Qe, je, le) {
      const Me = Math.sqrt(ee * ee + je * je);
      return Me < Re && Math.abs(Qe) < Re || (Me >= Re && (le.heading = Math.atan2(ee, je)), le.pitch = Ae(Math.atan2(-Qe, Me) + 0)), le
    }

    function Ne(ee, Qe) {
      return fe(ee[0], ee[1], ee[2], Qe)
    }

    function Pe(ee, Qe, je) {
      return fe(Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2], je)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);