export const id = 311;
export const ids = [311];
export const modules = {
  43212: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => XU
    });
    yU(7922);
    var qU = yU(68),
      RU = yU(43215),
      DU = yU(43468),
      VU = yU(43575),
      kU = yU(43623),
      MU = yU(43636),
      ZU = yU(40080),
      nU = yU(39972),
      TU = yU(43776),
      hU = yU(43829),
      PU = (yU(43862), yU(1477)),
      pU = yU(224),
      mU = yU(1440),
      CU = yU(21),
      wU = yU(4404),
      KU = yU(1799),
      FU = yU(1721),
      eU = yU(7914),
      lU = yU(7928),
      sU = yU(5822),
      rU = yU(1548);
    const aU = 1.2,
      OU = .2,
      JU = .0066 * Math.PI / 180,
      GU = new Set(["Escape", "KeyG"]),
      YU = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      QU = "ArrowUp",
      AU = new Set([...Object.keys(YU), QU, "ArrowDown"]),
      HU = 32,
      bU = 1,
      xU = 10,
      NU = "F4",
      zU = "Period",
      vU = Math.PI / 2 - .001,
      tU = Math.PI / 6,
      gU = Math.PI / 6,
      LU = 1.08,
      IU = [{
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
      BU = 24,
      jU = 7,
      SU = 4,
      dU = .01,
      uU = 4;

    function XU(UU) {
      let {
        heatmap: oU,
        scale: yU,
        fullyOpaqueFrom: bU,
        bounds: tU,
        fitBounds: gU,
        schematic: LU,
        controls: IU,
        onStepTime: BU,
        onShowAllTime: jU,
        onTogglePlaying: SU,
        getReadout: uU = null
      } = UU;
      const {
        t: XU
      } = (0, mU.J)(), {
        clientEscMenuOptions: Do
      } = (0, CU.q)(["clientEscMenuOptions"]), Mo = (0, qU.useRef)(null), Zo = (0, qU.useRef)(null), no = (0, qU.useRef)(null), To = (0, wU.e)(Mo), [ho, Po] = (0, qU.useState)(!1), [po, mo] = (0, qU.useState)(!1), [Co, wo] = (0, qU.useState)(!0), Ko = (0, qU.useRef)(!1), [Fo, eo] = (0, qU.useState)(!1), so = po || !Co && Fo, [ro, ao] = (0, qU.useState)(!1), [Oo, Jo] = (0, qU.useState)(!0), [Go, Yo] = (0, qU.useState)(null), Qo = tU.min, [Ao, Ho] = (0, qU.useState)(Qo);
      Ao[0] === Qo[0] && Ao[1] === Qo[1] && Ao[2] === Qo[2] || (Ho(Qo), null !== Go && Yo({
        ...Go,
        position: Vo(Go.position, Vo(Ao, ko(Qo, -1)))
      }));
      const bo = (0, qU.useMemo)((() => function(UU) {
          return [UU.max[0] - UU.min[0] + 1, UU.max[1] - UU.min[1] + 1, UU.max[2] - UU.min[2] + 1]
        }(tU)), [tU]),
        xo = (0, qU.useMemo)((() => function(UU, oU) {
          const yU = [],
            qU = [];
          for (const [RU, DU] of Object.entries(UU.frequencies)) {
            const UU = Number(RU);
            for (const [RU, VU] of Object.entries(DU)) {
              const DU = Number(RU);
              for (const [RU, kU] of Object.entries(VU)) kU <= 0 || (yU.push(UU - oU[0], DU - oU[1], Number(RU) - oU[2]), qU.push(kU))
            }
          }
          return {
            positions: Int32Array.from(yU),
            values: Float64Array.from(qU),
            count: qU.length
          }
        }(oU, Qo)), [oU, Qo]),
        No = aU * Do.cameraFOV / 100,
        zo = To.height > 0 ? To.width / To.height : 1,
        vo = (0, qU.useMemo)((() => function(UU, oU) {
          return {
            min: [UU.min[0] - oU[0], UU.min[1] - oU[1], UU.min[2] - oU[2]],
            max: [UU.max[0] - oU[0] + 1, UU.max[1] - oU[1] + 1, UU.max[2] - oU[2] + 1]
          }
        }(gU, Qo)), [gU, Qo]),
        to = yo(vo, zo, No),
        go = null !== Go && void 0 !== Go ? Go : to,
        Lo = (0, qU.useRef)({
          fittedView: to,
          fieldOfView: No,
          mouseSensitivity: Do.mouseSensitivity,
          canLock: Co
        });
      Lo.current = {
        fittedView: to,
        fieldOfView: No,
        mouseSensitivity: Do.mouseSensitivity,
        canLock: Co
      };
      const Io = (0, qU.useMemo)((() => {
          if (!so) return null;
          const UU = (UU, yU, qU) => {
              var RU, DU, VU;
              return null !== (RU = null === (DU = oU.frequencies[UU + Qo[0]]) || void 0 === DU || null === (VU = DU[yU + Qo[1]]) || void 0 === VU ? void 0 : VU[qU + Qo[2]]) && void 0 !== RU ? RU : 0
            },
            qU = function(UU, oU, yU, qU) {
              let RU = 0,
                DU = 1 / 0;
              for (const TU of [0, 1, 2]) {
                if (0 === oU[TU]) {
                  if (UU[TU] < 0 || UU[TU] > yU[TU]) return null;
                  continue
                }
                const qU = (0 - UU[TU]) / oU[TU],
                  VU = (yU[TU] - UU[TU]) / oU[TU];
                RU = Math.max(RU, Math.min(qU, VU)), DU = Math.min(DU, Math.max(qU, VU))
              }
              if (RU > DU) return null;
              const VU = [0, 1, 2].map((qU => Math.min(yU[qU] - 1, Math.max(0, Math.floor(UU[qU] + oU[qU] * RU))))),
                kU = [0, 1, 2].map((UU => Math.sign(oU[UU]))),
                MU = [0, 1, 2].map((yU => {
                  if (0 === kU[yU]) return 1 / 0;
                  return ((kU[yU] > 0 ? VU[yU] + 1 : VU[yU]) - UU[yU]) / oU[yU]
                })),
                ZU = [0, 1, 2].map((UU => 0 === kU[UU] ? 1 / 0 : Math.abs(1 / oU[UU])));
              let nU = null;
              for (;;) {
                const UU = qU(VU[0], VU[1], VU[2]);
                if (UU >= 1) return VU;
                UU > 0 && (nU = [VU[0], VU[1], VU[2]]);
                const oU = MU[0] < MU[1] ? MU[0] < MU[2] ? 0 : 2 : MU[1] < MU[2] ? 1 : 2;
                if (MU[oU] > DU) return nU;
                if (VU[oU] += kU[oU], MU[oU] += ZU[oU], VU[oU] < 0 || VU[oU] >= yU[oU]) return nU
              }
            }(go.position, Uo(go), bo, ((oU, qU, RU) => (0, eU.u)(UU(oU, qU, RU), yU, bU)));
          return null === qU ? null : {
            x: qU[0] + Qo[0],
            y: qU[1] + Qo[1],
            z: qU[2] + Qo[2],
            value: UU(qU[0], qU[1], qU[2])
          }
        }), [so, oU, Qo, go, bo, yU, bU]),
        {
          keyHandlers: Bo
        } = (0, lU.g)({
          isEnabled: so,
          claimedKeyCodes: AU,
          Xh: UU => {
            Yo((oU => function(UU, oU) {
              const yU = [Math.sin(UU.heading), 0, Math.cos(UU.heading)],
                qU = Vo(Vo(ko(yU, oU.forward), ko(oo(UU.heading), oU.right)), [0, oU.up, 0]);
              return {
                ...UU,
                position: Vo(UU.position, qU)
              }
            }(null !== oU && void 0 !== oU ? oU : Lo.current.fittedView, UU)))
          },
          onZoomChange: ao
        });
      (0, qU.useEffect)((() => {
        const UU = Zo.current;
        if (!UU) return;
        let oU;
        try {
          oU = function(UU, oU) {
            const yU = new RU.b(UU, !0, {
                stencil: !1
              }, !0),
              qU = new DU.b(yU),
              [PU, pU, mU] = eU.N;
            qU.clearColor = new ZU.c(PU / 255, pU / 255, mU / 255, 1);
            const CU = new VU.c("Heatmap3DCamera", nU.cp.Zero(), qU);
            CU.fov = oU, CU.minZ = .05;
            const wU = new kU.d("Heatmap3DLight", new nU.cp(.4, 1, -.6), qU);
            wU.diffuse = ZU.Color3.White(), wU.groundColor = ZU.Color3.Black(), wU.specular = ZU.Color3.Black();
            const KU = new MU.StandardMaterial("Heatmap3DCellMaterial", qU);
            KU.diffuseColor = new ZU.Color3(.4, .4, .4), KU.emissiveColor = new ZU.Color3(.62, .62, .62), KU.specularColor = ZU.Color3.Black();
            const FU = (0, TU.b)("Heatmap3DCells", {
              size: 1
            }, qU);
            FU.material = KU, FU.ZC = !1, FU.Wp = !0, FU.isVisible = !1;
            const lU = (0, TU.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, qU);
            lU.material = KU, lU.hasVertexAlpha = !0, lU.ZC = !1, lU.Wp = !0, lU.isVisible = !1;
            const sU = new MU.StandardMaterial("Heatmap3DSchematicMaterial", qU);
            sU.diffuseColor = new ZU.Color3(.6, .6, .6), sU.emissiveColor = new ZU.Color3(.4, .4, .4), sU.specularColor = ZU.Color3.Black();
            const rU = (0, TU.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, qU);
            rU.material = sU, rU.ZC = !1, rU.Wp = !0, rU.isVisible = !1;
            const aU = (0, hU.d)("Heatmap3DTarget", {
              lines: fU([-.52, -.52, -.52], [.52, .52, .52])
            }, qU);
            return aU.color = new ZU.Color3(.06, .14, .23), aU.renderingGroupId = 1, aU.ZC = !1, aU.isVisible = !1, {
              engine: yU,
              kC: qU,
              camera: CU,
              cells: FU,
              translucentCells: lU,
              translucent: {
                eC: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: rU,
              targetOutline: aU,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: oU,
              needsRender: !0
            }
          }(UU, Lo.current.fieldOfView)
        } catch (yU) {
          return console.error("Failed to start the 3D heatmap", yU), void Po(!0)
        }
        return no.current = oU, oU.engine.runRenderLoop((() => {
          const UU = oU.camera;
          UU.fov !== oU.targetFieldOfView && (UU.fov += (oU.targetFieldOfView - UU.fov) * (UU.fov > oU.targetFieldOfView ? .3 : .2), Math.abs(oU.targetFieldOfView - UU.fov) < 5e-4 && (UU.fov = oU.targetFieldOfView), oU.needsRender = !0), oU.needsRender && (oU.kC.render(), oU.needsRender = !oU.kC.isReady() || !oU.engine.areAllEffectsReady())
        })), () => {
          no.current = null, oU.engine.dispose()
        }
      }), []), (0, qU.useEffect)((() => {
        const UU = Zo.current;
        if (!UU) return;
        const oU = () => {
            Ko.current = !1, mo(document.pointerLockElement === UU)
          },
          yU = () => {
            Ko.current && (Ko.current = !1, wo(!1))
          },
          qU = oU => {
            const yU = !Lo.current.canLock && document.activeElement === UU && 0 !== (1 & oU.buttons);
            if (document.pointerLockElement !== UU && !yU) return;
            const qU = Lo.current.mouseSensitivity * JU;
            Yo((UU => function(UU, oU, yU) {
              const qU = 2 * Math.PI;
              return {
                ...UU,
                heading: ((UU.heading + oU) % qU + qU) % qU,
                pitch: Math.max(-vU, Math.min(vU, UU.pitch + yU))
              }
            }(null !== UU && void 0 !== UU ? UU : Lo.current.fittedView, oU.movementX * qU, oU.movementY * qU)))
          };
        return document.addEventListener("pointerlockchange", oU), document.addEventListener("pointerlockerror", yU), document.addEventListener("pointermove", qU), () => {
          document.removeEventListener("pointerlockchange", oU), document.removeEventListener("pointerlockerror", yU), document.removeEventListener("pointermove", qU), document.pointerLockElement === UU && (0, sU.b)()
        }
      }), []), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && 0 !== To.width && 0 !== To.height && (UU.engine.resize(), UU.needsRender = !0)
      }), [To.width, To.height]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && (UU.targetFieldOfView = No * (ro ? OU : 1))
      }), [No, ro]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && function(UU, oU, yU, qU) {
          const RU = [],
            DU = [],
            VU = [],
            kU = [];
          for (let MU = 0; MU < oU.count; MU++) {
            const UU = oU.values[MU],
              ZU = (0, eU.u)(UU, yU, qU);
            if (ZU <= 0) continue;
            const [nU, TU, hU] = (0, eU.m)((0, eU.F)(UU, yU)), PU = ZU >= 1;
            (PU ? RU : VU).push(oU.positions[3 * MU] + .5, oU.positions[3 * MU + 1] + .5, oU.positions[3 * MU + 2] + .5), (PU ? DU : kU).push(nU / 255, TU / 255, hU / 255, ZU)
          }
          cU(UU.cells, Float32Array.from(RU), Float32Array.from(DU), DU.length / 4), UU.translucent = {
            eC: Float32Array.from(VU),
            colours: Float32Array.from(kU),
            count: kU.length / 4
          }, UU.translucentSortedFrom = null, iU(UU), UU.needsRender = !0
        }(UU, xo, yU, bU)
      }), [xo, yU, bU]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && function(UU, oU) {
          UU.chunkGridOrigin = oU, UU.chunkGridCentre = null, WU(UU)
        }(UU, tU.min)
      }), [tU]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && function(UU, oU, yU) {
          const qU = [],
            RU = [];
          if (null !== oU) {
            const {
              positions: UU,
              colours: DU,
              count: VU
            } = oU.surface;
            for (let oU = 0; oU < VU; oU++) {
              const VU = [UU[3 * oU], UU[3 * oU + 1], UU[3 * oU + 2]];
              [0, 1, 2].every((UU => VU[UU] >= yU.min[UU] - HU && VU[UU] <= yU.max[UU] + HU)) && (qU.push(VU[0] - yU.min[0] + .5, VU[1] - yU.min[1] + .5, VU[2] - yU.min[2] + .5), RU.push(DU[3 * oU] / 255, DU[3 * oU + 1] / 255, DU[3 * oU + 2] / 255, 1))
            }
          }
          cU(UU.schematicBlocks, Float32Array.from(qU), Float32Array.from(RU), RU.length / 4), UU.needsRender = !0
        }(UU, LU, tU)
      }), [LU, tU]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && null !== UU.chunkGrid && (UU.chunkGrid.isVisible = Oo, UU.needsRender = !0)
      }), [Oo, tU]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && function(UU, oU, yU) {
          const {
            camera: qU
          } = UU;
          qU.position.set(oU.position[0], oU.position[1], oU.position[2]), qU.rotation.set(oU.pitch, oU.heading, 0);
          const RU = (xU + 1) * pU.f.rT * Math.sqrt(3);
          qU.maxZ = Math.max(RU, Math.hypot(...Vo(oU.position, ko(Ro({
            min: [0, 0, 0],
            max: yU
          }), -1))) + 2 * Math.hypot(...yU)), WU(UU), iU(UU), UU.needsRender = !0
        }(UU, go, bo)
      }), [go, bo]), (0, qU.useEffect)((() => {
        const UU = no.current;
        null !== UU && (UU.targetOutline.isVisible = null !== Io, null !== Io && UU.targetOutline.position.set(Io.x - Qo[0] + .5, Io.y - Qo[1] + .5, Io.z - Qo[2] + .5), UU.needsRender = !0)
      }), [Io, Qo]);
      return (0, rU.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Mo,
        children: [(0, rU.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Zo,
          style: {
            width: `${To.width}px`,
            height: `${To.height}px`
          },
          tabIndex: 0,
          "aria-label": XU("3D heatmap"),
          onClick: () => {
            const UU = Zo.current;
            if (null === UU) return;
            if (UU.focus({
                preventScroll: !0
              }), po || !Co) return;
            const oU = UU.requestPointerLock();
            oU instanceof Promise ? oU.catch((UU => {
              UU instanceof DOMException && ("WrongDocumentError" === UU.name || "NotSupportedError" === UU.name) && wo(!1)
            })) : Ko.current = !0
          },
          ...Bo,
          onKeyDown: UU => {
            if (so && GU.has(UU.code)) return UU.preventDefault(), void(() => {
              const UU = Zo.current;
              null !== UU && document.pointerLockElement === UU ? (0, sU.b)() : null === UU || void 0 === UU || UU.blur()
            })();
            const oU = YU[UU.code];
            return so && void 0 !== oU ? (UU.preventDefault(), void BU(oU)) : so && (0, lU.e)("replayPlayPause", UU.code) && !(0, lU.e)("Zoom", UU.code) ? (UU.preventDefault(), void(UU.repeat || SU())) : so && UU.code === QU ? (UU.preventDefault(), void jU()) : so && UU.code === zU ? (UU.preventDefault(), void Yo(null)) : so && UU.code === NU ? (UU.preventDefault(), void Jo((UU => !UU))) : void Bo.onKeyDown(UU)
          },
          onFocus: () => {
            eo(!0)
          },
          onBlur: () => {
            eo(!1), Bo.onBlur()
          }
        }), ho && (0, rU.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: XU("3D view isn't available in this browser.")
        }), so && (0, rU.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, rU.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: go.position.map(((UU, oU) => (UU + Qo[oU]).toFixed(2))).join(" ")
        }), Oo && (0, rU.jsx)(EU, {
          heading: go.heading,
          pitch: go.pitch,
          onViewFrom: UU => {
            const oU = ko(UU, -1),
              yU = 0 === oU[1] ? {
                heading: Math.atan2(oU[0], oU[2]),
                pitch: 0
              } : {
                heading: go.heading,
                pitch: oU[1] < 0 ? vU : -vU
              };
            Yo(yo(vo, zo, No, yU))
          },
          onTurn: (UU, oU) => {
            Yo((yU => function(UU, oU, yU, qU) {
              return qo(UU, oU, {
                heading: UU.heading + yU * dU,
                pitch: Math.max(-vU, Math.min(vU, UU.pitch + qU * dU))
              })
            }(null !== yU && void 0 !== yU ? yU : Lo.current.fittedView, Ro(vo), UU, oU)))
          },
          onFlip: () => {
            Yo((UU => function(UU, oU) {
              return qo(UU, oU, {
                heading: UU.heading + Math.PI,
                pitch: -UU.pitch
              })
            }(null !== UU && void 0 !== UU ? UU : Lo.current.fittedView, Ro(vo))))
          }
        }), null !== Io && (0, rU.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === uU ? XU("studio:heatmapBlockReadout", {
            x: Io.x,
            y: Io.y,
            z: Io.z,
            count: (0, PU.J)(Io.value)
          }) : uU(Io.x, Io.y, Io.z, Io.value)
        }), (0, rU.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [IU, (0, rU.jsx)(KU.S, {
            active: null === Go,
            onClick: () => {
              Yo(null)
            },
            children: (0, rU.jsx)(FU.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function EU(UU) {
      let {
        heading: oU,
        pitch: yU,
        onViewFrom: RU,
        onTurn: DU,
        onFlip: VU
      } = UU;
      const {
        t: kU
      } = (0, mU.J)(), MU = (0, qU.useRef)(null), ZU = Uo({
        heading: oU,
        pitch: yU
      }), nU = oo(oU), TU = Zo(ZU, nU), hU = BU + jU + 2, PU = IU.flatMap((UU => [1, -1].map((oU => {
        const yU = ko(UU.direction, oU);
        return {
          ...UU,
          sign: oU,
          direction: yU,
          endX: hU + Mo(yU, nU) * BU,
          endY: hU - Mo(yU, TU) * BU,
          depth: Mo(yU, ZU)
        }
      })))).sort(((UU, oU) => oU.depth - UU.depth));
      return (0, rU.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * hU,
        height: 2 * hU,
        "aria-hidden": !0,
        onPointerDown: UU => {
          var oU, yU;
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const qU = UU.target,
            RU = qU.getAttribute("data-end");
          MU.current = {
            pointerId: UU.pointerId,
            x: UU.clientX,
            y: UU.clientY,
            travel: 0,
            side: null === RU ? null : null !== (oU = null === (yU = PU[Number(RU)]) || void 0 === yU ? void 0 : yU.direction) && void 0 !== oU ? oU : null,
            isOnMiddle: qU.hasAttribute("data-middle")
          }
        },
        onPointerMove: UU => {
          const oU = MU.current;
          if (null === oU || oU.pointerId !== UU.pointerId) return;
          const yU = UU.clientX - oU.x,
            qU = UU.clientY - oU.y;
          oU.x = UU.clientX, oU.y = UU.clientY, oU.travel += Math.abs(yU) + Math.abs(qU), oU.travel >= uU && DU(yU, qU)
        },
        onPointerUp: UU => {
          const oU = MU.current;
          MU.current = null, null === oU || oU.pointerId !== UU.pointerId || oU.travel >= uU || (null !== oU.side ? RU(oU.side) : oU.isOnMiddle && VU())
        },
        onPointerCancel: () => {
          MU.current = null
        },
        children: [PU.map(((UU, oU) => {
          const yU = UU.sign > 0;
          return (0, rU.jsxs)("g", {
            children: [(0, rU.jsx)("line", {
              x1: hU,
              y1: hU,
              x2: UU.endX,
              y2: UU.endY,
              stroke: UU.colour,
              strokeOpacity: yU ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, rU.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": oU,
              cx: UU.endX,
              cy: UU.endY,
              r: yU ? jU : jU - 1,
              fill: UU.colour,
              fillOpacity: yU ? 1 : .3,
              stroke: UU.colour,
              strokeWidth: yU ? 0 : 1.5,
              children: (0, rU.jsx)("title", {
                children: `${kU("View from")} ${yU?"+":"\u2212"}${UU.name}`
              })
            }), yU && (0, rU.jsx)("text", {
              pointerEvents: "none",
              x: UU.endX,
              y: UU.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: UU.name
            })]
          }, `${yU?"+":"-"}${UU.name}`)
        })), (0, rU.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: hU,
          cy: hU,
          r: SU,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, rU.jsx)("title", {
            children: kU("View from the opposite side")
          })
        })]
      })
    }

    function WU(UU) {
      var oU, yU, qU;
      const {
        chunkGridOrigin: RU,
        camera: DU
      } = UU;
      if (null === RU) return;
      const VU = [DU.position.x, DU.position.y, DU.position.z],
        kU = [0, 2].map((UU => Math.floor((VU[UU] + RU[UU]) / pU.f.rT))),
        MU = UU.chunkGridCentre;
      if (null !== MU && MU.every(((UU, oU) => UU === kU[oU]))) return;
      const TU = null === (oU = null === (yU = UU.chunkGrid) || void 0 === yU ? void 0 : yU.isVisible) || void 0 === oU || oU;
      null === (qU = UU.chunkGrid) || void 0 === qU || qU.dispose();
      const [PU, mU] = [0, 2].map(((UU, oU) => {
        const yU = [];
        for (let qU = kU[oU] - xU; qU <= kU[oU] + xU + 1; qU++) yU.push(qU * pU.f.rT - RU[UU]);
        return yU
      })), CU = -RU[1], wU = [];
      for (const ZU of mU) wU.push([new nU.cp(PU[0], CU, ZU), new nU.cp(PU[PU.length - 1], CU, ZU)]);
      for (const ZU of PU) wU.push([new nU.cp(ZU, CU, mU[0]), new nU.cp(ZU, CU, mU[mU.length - 1])]);
      const KU = (0, hU.d)("Heatmap3DChunkGrid", {
        lines: wU
      }, UU.kC);
      KU.color = new ZU.Color3(.45, .6, .78), KU.ZC = !1, KU.isVisible = TU, UU.chunkGrid = KU, UU.chunkGridCentre = kU, UU.needsRender = !0
    }

    function cU(UU, oU, yU, qU) {
      UU.hqU("matrix", function(UU, oU) {
        const yU = new Float32Array(16 * oU);
        for (let qU = 0; qU < oU; qU++) {
          const oU = 16 * qU;
          yU[oU] = 1, yU[oU + 5] = 1, yU[oU + 10] = 1, yU[oU + 12] = UU[3 * qU], yU[oU + 13] = UU[3 * qU + 1], yU[oU + 14] = UU[3 * qU + 2], yU[oU + 15] = 1
        }
        return yU
      }(oU, qU), 16, !0), UU.hqU("color", yU, 4, !0), UU.isVisible = qU > 0
    }

    function iU(UU) {
      const {
        camera: oU,
        translucent: yU
      } = UU, qU = [oU.position.x, oU.position.y, oU.position.z], RU = UU.translucentSortedFrom;
      if (null !== RU && Math.hypot(qU[0] - RU[0], qU[1] - RU[1], qU[2] - RU[2]) < bU) return;
      UU.translucentSortedFrom = qU;
      const DU = new Float64Array(yU.count),
        VU = new Uint32Array(yU.count);
      for (let ZU = 0; ZU < yU.count; ZU++) {
        const UU = yU.eC[3 * ZU] - qU[0],
          oU = yU.eC[3 * ZU + 1] - qU[1],
          RU = yU.eC[3 * ZU + 2] - qU[2];
        DU[ZU] = UU * UU + oU * oU + RU * RU, VU[ZU] = ZU
      }
      VU.sort(((UU, oU) => DU[oU] - DU[UU]));
      const kU = new Float32Array(3 * yU.count),
        MU = new Float32Array(4 * yU.count);
      VU.forEach(((UU, oU) => {
        kU.set(yU.eC.subarray(3 * UU, 3 * UU + 3), 3 * oU), MU.set(yU.colours.subarray(4 * UU, 4 * UU + 4), 4 * oU)
      })), cU(UU.translucentCells, kU, MU, yU.count), UU.needsRender = !0
    }

    function fU(UU, oU) {
      const yU = (yU, qU, RU) => new nU.cp(0 === yU ? UU[0] : oU[0], 0 === qU ? UU[1] : oU[1], 0 === RU ? UU[2] : oU[2]),
        qU = [];
      for (const RU of [0, 1])
        for (const UU of [0, 1]) qU.push([yU(0, RU, UU), yU(1, RU, UU)], [yU(RU, 0, UU), yU(RU, 1, UU)], [yU(RU, UU, 0), yU(RU, UU, 1)]);
      return qU
    }

    function Uo(UU) {
      return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
    }

    function oo(UU) {
      return [Math.cos(UU), 0, -Math.sin(UU)]
    }

    function yo(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: tU,
        pitch: gU
      };
      const RU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
        DU = Uo(qU),
        VU = oo(qU.heading),
        kU = Zo(DU, VU),
        MU = Math.tan(yU / 2),
        ZU = MU * oU;
      let nU = 1;
      for (const TU of [-RU[0] / 2, RU[0] / 2])
        for (const UU of [-RU[1] / 2, RU[1] / 2])
          for (const oU of [-RU[2] / 2, RU[2] / 2]) {
            const yU = [TU, UU, oU],
              qU = Mo(yU, DU);
            nU = Math.max(nU, Math.abs(Mo(yU, VU)) / ZU - qU, Math.abs(Mo(yU, kU)) / MU - qU)
          }
      return {
        position: Vo([UU.min[0] + RU[0] / 2, UU.min[1] + RU[1] / 2, UU.min[2] + RU[2] / 2], ko(DU, -nU * LU)),
        heading: qU.heading,
        pitch: qU.pitch
      }
    }

    function qo(UU, oU, yU) {
      const qU = Do(UU),
        RU = Do(yU),
        DU = Vo(UU.position, ko(oU, -1)),
        VU = [0, 1, 2].reduce(((UU, oU) => Vo(UU, ko(RU[oU], Mo(DU, qU[oU])))), [0, 0, 0]);
      return {
        position: Vo(oU, VU),
        heading: yU.heading,
        pitch: yU.pitch
      }
    }

    function Ro(UU) {
      return ko(Vo(UU.min, UU.max), .5)
    }

    function Do(UU) {
      const oU = Uo(UU),
        yU = oo(UU.heading);
      return [oU, yU, Zo(oU, yU)]
    }

    function Vo(UU, oU) {
      return [UU[0] + oU[0], UU[1] + oU[1], UU[2] + oU[2]]
    }

    function ko(UU, oU) {
      return [UU[0] * oU, UU[1] * oU, UU[2] * oU]
    }

    function Mo(UU, oU) {
      return UU[0] * oU[0] + UU[1] * oU[1] + UU[2] * oU[2]
    }

    function Zo(UU, oU) {
      return [UU[1] * oU[2] - UU[2] * oU[1], UU[2] * oU[0] - UU[0] * oU[2], UU[0] * oU[1] - UU[1] * oU[0]]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);