export const id = 312;
export const ids = [312];
export const modules = {
  43601: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => HU
    });
    FU(8125);
    var tU = FU(55),
      aU = FU(43605),
      gU = FU(43845),
      pU = FU(43964),
      nU = FU(44014),
      NU = FU(44034),
      dU = FU(40512),
      AU = FU(40392),
      oU = FU(44174),
      WU = FU(44235),
      KU = (FU(44266), FU(1471)),
      xU = FU(221),
      LU = FU(1424),
      eU = FU(22),
      bU = FU(4527),
      qU = FU(1796),
      CU = FU(1712),
      vU = FU(8122),
      iU = FU(8133),
      sU = FU(5966),
      GU = FU(1548);
    const PU = 1.2,
      hU = .2,
      EU = .0066 * Math.PI / 180,
      yU = new Set(["Escape", "KeyG"]),
      cU = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      zU = "ArrowUp",
      JU = new Set([...Object.keys(cU), zU, "ArrowDown"]),
      SU = 32,
      ZU = 1,
      jU = 10,
      QU = "F4",
      rU = "Period",
      IU = Math.PI / 2 - .001,
      kU = Math.PI / 6,
      BU = Math.PI / 6,
      MU = 1.08,
      XU = [{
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
      RU = 24,
      fU = 7,
      lU = 4,
      OU = .01,
      TU = 4;

    function HU(UU) {
      let {
        heatmap: uU,
        scale: FU,
        fullyOpaqueFrom: ZU,
        bounds: kU,
        fitBounds: BU,
        schematic: MU,
        controls: XU,
        onStepTime: RU,
        onShowAllTime: fU,
        onTogglePlaying: lU,
        getReadout: TU = null
      } = UU;
      const {
        t: HU
      } = (0, LU.C)(), {
        clientEscMenuOptions: gu
      } = (0, eU.m)(["clientEscMenuOptions"]), Nu = (0, tU.useRef)(null), du = (0, tU.useRef)(null), Au = (0, tU.useRef)(null), ou = (0, bU.b)(Nu), [Wu, Ku] = (0, tU.useState)(!1), [xu, Lu] = (0, tU.useState)(!1), [eu, bu] = (0, tU.useState)(!0), qu = (0, tU.useRef)(!1), [Cu, vu] = (0, tU.useState)(!1), iu = xu || !eu && Cu, [su, Gu] = (0, tU.useState)(!1), [Pu, hu] = (0, tU.useState)(!0), [Eu, yu] = (0, tU.useState)(null), cu = kU.min, [zu, Ju] = (0, tU.useState)(cu);
      zu[0] === cu[0] && zu[1] === cu[1] && zu[2] === cu[2] || (Ju(cu), null !== Eu && yu({
        ...Eu,
        position: pu(Eu.position, pu(zu, nu(cu, -1)))
      }));
      const Su = (0, tU.useMemo)((() => function(UU) {
          return [UU.max[0] - UU.min[0] + 1, UU.max[1] - UU.min[1] + 1, UU.max[2] - UU.min[2] + 1]
        }(kU)), [kU]),
        Zu = (0, tU.useMemo)((() => function(UU, uU) {
          const FU = [],
            tU = [];
          for (const [aU, gU] of Object.entries(UU.frequencies)) {
            const UU = Number(aU);
            for (const [aU, pU] of Object.entries(gU)) {
              const gU = Number(aU);
              for (const [aU, nU] of Object.entries(pU)) nU <= 0 || (FU.push(UU - uU[0], gU - uU[1], Number(aU) - uU[2]), tU.push(nU))
            }
          }
          return {
            positions: Int32Array.from(FU),
            values: Float64Array.from(tU),
            count: tU.length
          }
        }(uU, cu)), [uU, cu]),
        ju = PU * gu.cameraFOV / 100,
        Qu = ou.height > 0 ? ou.width / ou.height : 1,
        ru = (0, tU.useMemo)((() => function(UU, uU) {
          return {
            min: [UU.min[0] - uU[0], UU.min[1] - uU[1], UU.min[2] - uU[2]],
            max: [UU.max[0] - uU[0] + 1, UU.max[1] - uU[1] + 1, UU.max[2] - uU[2] + 1]
          }
        }(BU, cu)), [BU, cu]),
        Iu = Fu(ru, Qu, ju),
        ku = null !== Eu && void 0 !== Eu ? Eu : Iu,
        Bu = (0, tU.useRef)({
          fittedView: Iu,
          fieldOfView: ju,
          mouseSensitivity: gu.mouseSensitivity,
          canLock: eu
        });
      Bu.current = {
        fittedView: Iu,
        fieldOfView: ju,
        mouseSensitivity: gu.mouseSensitivity,
        canLock: eu
      };
      const Mu = (0, tU.useMemo)((() => {
          if (!iu) return null;
          const UU = (UU, FU, tU) => {
              var aU, gU, pU;
              return null !== (aU = null === (gU = uU.frequencies[UU + cu[0]]) || void 0 === gU || null === (pU = gU[FU + cu[1]]) || void 0 === pU ? void 0 : pU[tU + cu[2]]) && void 0 !== aU ? aU : 0
            },
            tU = function(UU, uU, FU, tU) {
              let aU = 0,
                gU = 1 / 0;
              for (const oU of [0, 1, 2]) {
                if (0 === uU[oU]) {
                  if (UU[oU] < 0 || UU[oU] > FU[oU]) return null;
                  continue
                }
                const tU = (0 - UU[oU]) / uU[oU],
                  pU = (FU[oU] - UU[oU]) / uU[oU];
                aU = Math.max(aU, Math.min(tU, pU)), gU = Math.min(gU, Math.max(tU, pU))
              }
              if (aU > gU) return null;
              const pU = [0, 1, 2].map((tU => Math.min(FU[tU] - 1, Math.max(0, Math.floor(UU[tU] + uU[tU] * aU))))),
                nU = [0, 1, 2].map((UU => Math.sign(uU[UU]))),
                NU = [0, 1, 2].map((FU => {
                  if (0 === nU[FU]) return 1 / 0;
                  return ((nU[FU] > 0 ? pU[FU] + 1 : pU[FU]) - UU[FU]) / uU[FU]
                })),
                dU = [0, 1, 2].map((UU => 0 === nU[UU] ? 1 / 0 : Math.abs(1 / uU[UU])));
              let AU = null;
              for (;;) {
                const UU = tU(pU[0], pU[1], pU[2]);
                if (UU >= 1) return pU;
                UU > 0 && (AU = [pU[0], pU[1], pU[2]]);
                const uU = NU[0] < NU[1] ? NU[0] < NU[2] ? 0 : 2 : NU[1] < NU[2] ? 1 : 2;
                if (NU[uU] > gU) return AU;
                if (pU[uU] += nU[uU], NU[uU] += dU[uU], pU[uU] < 0 || pU[uU] >= FU[uU]) return AU
              }
            }(ku.position, Uu(ku), Su, ((uU, tU, aU) => (0, vU.r)(UU(uU, tU, aU), FU, ZU)));
          return null === tU ? null : {
            x: tU[0] + cu[0],
            y: tU[1] + cu[1],
            z: tU[2] + cu[2],
            value: UU(tU[0], tU[1], tU[2])
          }
        }), [iu, uU, cu, ku, Su, FU, ZU]),
        {
          keyHandlers: Xu
        } = (0, iU.f)({
          isEnabled: iu,
          claimedKeyCodes: JU,
          mW: UU => {
            yu((uU => function(UU, uU) {
              const FU = [Math.sin(UU.heading), 0, Math.cos(UU.heading)],
                tU = pu(pu(nu(FU, uU.forward), nu(uu(UU.heading), uU.right)), [0, uU.up, 0]);
              return {
                ...UU,
                position: pu(UU.position, tU)
              }
            }(null !== uU && void 0 !== uU ? uU : Bu.current.fittedView, UU)))
          },
          onZoomChange: Gu
        });
      (0, tU.useEffect)((() => {
        const UU = du.current;
        if (!UU) return;
        let uU;
        try {
          uU = function(UU, uU) {
            const FU = new aU.d(UU, !0, {
                stencil: !1
              }, !0),
              tU = new gU.b(FU),
              [KU, xU, LU] = vU.H;
            tU.clearColor = new dU.d(KU / 255, xU / 255, LU / 255, 1);
            const eU = new pU.b("Heatmap3DCamera", AU.tL.Zero(), tU);
            eU.fov = uU, eU.minZ = .05;
            const bU = new nU.b("Heatmap3DLight", new AU.tL(.4, 1, -.6), tU);
            bU.diffuse = dU.Color3.White(), bU.groundColor = dU.Color3.Black(), bU.specular = dU.Color3.Black();
            const qU = new NU.StandardMaterial("Heatmap3DCellMaterial", tU);
            qU.diffuseColor = new dU.Color3(.4, .4, .4), qU.emissiveColor = new dU.Color3(.62, .62, .62), qU.specularColor = dU.Color3.Black();
            const CU = (0, oU.d)("Heatmap3DCells", {
              size: 1
            }, tU);
            CU.material = qU, CU.oe = !1, CU.FL = !0, CU.isVisible = !1;
            const iU = (0, oU.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, tU);
            iU.material = qU, iU.hasVertexAlpha = !0, iU.oe = !1, iU.FL = !0, iU.isVisible = !1;
            const sU = new NU.StandardMaterial("Heatmap3DSchematicMaterial", tU);
            sU.diffuseColor = new dU.Color3(.6, .6, .6), sU.emissiveColor = new dU.Color3(.4, .4, .4), sU.specularColor = dU.Color3.Black();
            const GU = (0, oU.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, tU);
            GU.material = sU, GU.oe = !1, GU.FL = !0, GU.isVisible = !1;
            const PU = (0, WU.b)("Heatmap3DTarget", {
              lines: DU([-.52, -.52, -.52], [.52, .52, .52])
            }, tU);
            return PU.color = new dU.Color3(.06, .14, .23), PU.renderingGroupId = 1, PU.oe = !1, PU.isVisible = !1, {
              engine: FU,
              de: tU,
              camera: eU,
              cells: CU,
              translucentCells: iU,
              translucent: {
                ze: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: GU,
              targetOutline: PU,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: uU,
              needsRender: !0
            }
          }(UU, Bu.current.fieldOfView)
        } catch (FU) {
          return console.error("Failed to start the 3D heatmap", FU), void Ku(!0)
        }
        return Au.current = uU, uU.engine.runRenderLoop((() => {
          const UU = uU.camera;
          UU.fov !== uU.targetFieldOfView && (UU.fov += (uU.targetFieldOfView - UU.fov) * (UU.fov > uU.targetFieldOfView ? .3 : .2), Math.abs(uU.targetFieldOfView - UU.fov) < 5e-4 && (UU.fov = uU.targetFieldOfView), uU.needsRender = !0), uU.needsRender && (uU.de.render(), uU.needsRender = !uU.de.isReady() || !uU.engine.areAllEffectsReady())
        })), () => {
          Au.current = null, uU.engine.dispose()
        }
      }), []), (0, tU.useEffect)((() => {
        const UU = du.current;
        if (!UU) return;
        const uU = () => {
            qu.current = !1, Lu(document.pointerLockElement === UU)
          },
          FU = () => {
            qu.current && (qu.current = !1, bu(!1))
          },
          tU = uU => {
            const FU = !Bu.current.canLock && document.activeElement === UU && 0 !== (1 & uU.buttons);
            if (document.pointerLockElement !== UU && !FU) return;
            const tU = Bu.current.mouseSensitivity * EU;
            yu((UU => function(UU, uU, FU) {
              const tU = 2 * Math.PI;
              return {
                ...UU,
                heading: ((UU.heading + uU) % tU + tU) % tU,
                pitch: Math.max(-IU, Math.min(IU, UU.pitch + FU))
              }
            }(null !== UU && void 0 !== UU ? UU : Bu.current.fittedView, uU.movementX * tU, uU.movementY * tU)))
          };
        return document.addEventListener("pointerlockchange", uU), document.addEventListener("pointerlockerror", FU), document.addEventListener("pointermove", tU), () => {
          document.removeEventListener("pointerlockchange", uU), document.removeEventListener("pointerlockerror", FU), document.removeEventListener("pointermove", tU), document.pointerLockElement === UU && (0, sU.e)()
        }
      }), []), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && 0 !== ou.width && 0 !== ou.height && (UU.engine.resize(), UU.needsRender = !0)
      }), [ou.width, ou.height]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && (UU.targetFieldOfView = ju * (su ? hU : 1))
      }), [ju, su]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && function(UU, uU, FU, tU) {
          const aU = [],
            gU = [],
            pU = [],
            nU = [];
          for (let NU = 0; NU < uU.count; NU++) {
            const UU = uU.values[NU],
              dU = (0, vU.r)(UU, FU, tU);
            if (dU <= 0) continue;
            const [AU, oU, WU] = (0, vU.m)((0, vU.A)(UU, FU)), KU = dU >= 1;
            (KU ? aU : pU).push(uU.positions[3 * NU] + .5, uU.positions[3 * NU + 1] + .5, uU.positions[3 * NU + 2] + .5), (KU ? gU : nU).push(AU / 255, oU / 255, WU / 255, dU)
          }
          YU(UU.cells, Float32Array.from(aU), Float32Array.from(gU), gU.length / 4), UU.translucent = {
            ze: Float32Array.from(pU),
            colours: Float32Array.from(nU),
            count: nU.length / 4
          }, UU.translucentSortedFrom = null, VU(UU), UU.needsRender = !0
        }(UU, Zu, FU, ZU)
      }), [Zu, FU, ZU]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && function(UU, uU) {
          UU.chunkGridOrigin = uU, UU.chunkGridCentre = null, wU(UU)
        }(UU, kU.min)
      }), [kU]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && function(UU, uU, FU) {
          const tU = [],
            aU = [];
          if (null !== uU) {
            const {
              positions: UU,
              colours: gU,
              count: pU
            } = uU.surface;
            for (let uU = 0; uU < pU; uU++) {
              const pU = [UU[3 * uU], UU[3 * uU + 1], UU[3 * uU + 2]];
              [0, 1, 2].every((UU => pU[UU] >= FU.min[UU] - SU && pU[UU] <= FU.max[UU] + SU)) && (tU.push(pU[0] - FU.min[0] + .5, pU[1] - FU.min[1] + .5, pU[2] - FU.min[2] + .5), aU.push(gU[3 * uU] / 255, gU[3 * uU + 1] / 255, gU[3 * uU + 2] / 255, 1))
            }
          }
          YU(UU.schematicBlocks, Float32Array.from(tU), Float32Array.from(aU), aU.length / 4), UU.needsRender = !0
        }(UU, MU, kU)
      }), [MU, kU]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && null !== UU.chunkGrid && (UU.chunkGrid.isVisible = Pu, UU.needsRender = !0)
      }), [Pu, kU]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && function(UU, uU, FU) {
          const {
            camera: tU
          } = UU;
          tU.position.set(uU.position[0], uU.position[1], uU.position[2]), tU.rotation.set(uU.pitch, uU.heading, 0);
          const aU = (jU + 1) * xU.e.Eo * Math.sqrt(3);
          tU.maxZ = Math.max(aU, Math.hypot(...pu(uU.position, nu(au({
            min: [0, 0, 0],
            max: FU
          }), -1))) + 2 * Math.hypot(...FU)), wU(UU), VU(UU), UU.needsRender = !0
        }(UU, ku, Su)
      }), [ku, Su]), (0, tU.useEffect)((() => {
        const UU = Au.current;
        null !== UU && (UU.targetOutline.isVisible = null !== Mu, null !== Mu && UU.targetOutline.position.set(Mu.x - cu[0] + .5, Mu.y - cu[1] + .5, Mu.z - cu[2] + .5), UU.needsRender = !0)
      }), [Mu, cu]);
      return (0, GU.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Nu,
        children: [(0, GU.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: du,
          style: {
            width: `${ou.width}px`,
            height: `${ou.height}px`
          },
          tabIndex: 0,
          "aria-label": HU("3D heatmap"),
          onClick: () => {
            const UU = du.current;
            if (null === UU) return;
            if (UU.focus({
                preventScroll: !0
              }), xu || !eu) return;
            const uU = UU.requestPointerLock();
            uU instanceof Promise ? uU.catch((UU => {
              UU instanceof DOMException && ("WrongDocumentError" === UU.name || "NotSupportedError" === UU.name) && bu(!1)
            })) : qu.current = !0
          },
          ...Xu,
          onKeyDown: UU => {
            if (iu && yU.has(UU.code)) return UU.preventDefault(), void(() => {
              const UU = du.current;
              null !== UU && document.pointerLockElement === UU ? (0, sU.e)() : null === UU || void 0 === UU || UU.blur()
            })();
            const uU = cU[UU.code];
            return iu && void 0 !== uU ? (UU.preventDefault(), void RU(uU)) : iu && (0, iU.b)("replayPlayPause", UU.code) && !(0, iU.b)("Zoom", UU.code) ? (UU.preventDefault(), void(UU.repeat || lU())) : iu && UU.code === zU ? (UU.preventDefault(), void fU()) : iu && UU.code === rU ? (UU.preventDefault(), void yu(null)) : iu && UU.code === QU ? (UU.preventDefault(), void hu((UU => !UU))) : void Xu.onKeyDown(UU)
          },
          onFocus: () => {
            vu(!0)
          },
          onBlur: () => {
            vu(!1), Xu.onBlur()
          }
        }), Wu && (0, GU.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: HU("3D view isn't available in this browser.")
        }), iu && (0, GU.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, GU.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: ku.position.map(((UU, uU) => (UU + cu[uU]).toFixed(2))).join(" ")
        }), Pu && (0, GU.jsx)(mU, {
          heading: ku.heading,
          pitch: ku.pitch,
          onViewFrom: UU => {
            const uU = nu(UU, -1),
              FU = 0 === uU[1] ? {
                heading: Math.atan2(uU[0], uU[2]),
                pitch: 0
              } : {
                heading: ku.heading,
                pitch: uU[1] < 0 ? IU : -IU
              };
            yu(Fu(ru, Qu, ju, FU))
          },
          onTurn: (UU, uU) => {
            yu((FU => function(UU, uU, FU, tU) {
              return tu(UU, uU, {
                heading: UU.heading + FU * OU,
                pitch: Math.max(-IU, Math.min(IU, UU.pitch + tU * OU))
              })
            }(null !== FU && void 0 !== FU ? FU : Bu.current.fittedView, au(ru), UU, uU)))
          },
          onFlip: () => {
            yu((UU => function(UU, uU) {
              return tu(UU, uU, {
                heading: UU.heading + Math.PI,
                pitch: -UU.pitch
              })
            }(null !== UU && void 0 !== UU ? UU : Bu.current.fittedView, au(ru))))
          }
        }), null !== Mu && (0, GU.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === TU ? HU("studio:heatmapBlockReadout", {
            x: Mu.x,
            y: Mu.y,
            z: Mu.z,
            count: (0, KU.P)(Mu.value)
          }) : TU(Mu.x, Mu.y, Mu.z, Mu.value)
        }), (0, GU.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [XU, (0, GU.jsx)(qU.bb, {
            active: null === Eu,
            onClick: () => {
              yu(null)
            },
            children: (0, GU.jsx)(CU.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function mU(UU) {
      let {
        heading: uU,
        pitch: FU,
        onViewFrom: aU,
        onTurn: gU,
        onFlip: pU
      } = UU;
      const {
        t: nU
      } = (0, LU.C)(), NU = (0, tU.useRef)(null), dU = Uu({
        heading: uU,
        pitch: FU
      }), AU = uu(uU), oU = du(dU, AU), WU = RU + fU + 2, KU = XU.flatMap((UU => [1, -1].map((uU => {
        const FU = nu(UU.direction, uU);
        return {
          ...UU,
          sign: uU,
          direction: FU,
          endX: WU + Nu(FU, AU) * RU,
          endY: WU - Nu(FU, oU) * RU,
          depth: Nu(FU, dU)
        }
      })))).sort(((UU, uU) => uU.depth - UU.depth));
      return (0, GU.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * WU,
        height: 2 * WU,
        "aria-hidden": !0,
        onPointerDown: UU => {
          var uU, FU;
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const tU = UU.target,
            aU = tU.getAttribute("data-end");
          NU.current = {
            pointerId: UU.pointerId,
            x: UU.clientX,
            y: UU.clientY,
            travel: 0,
            side: null === aU ? null : null !== (uU = null === (FU = KU[Number(aU)]) || void 0 === FU ? void 0 : FU.direction) && void 0 !== uU ? uU : null,
            isOnMiddle: tU.hasAttribute("data-middle")
          }
        },
        onPointerMove: UU => {
          const uU = NU.current;
          if (null === uU || uU.pointerId !== UU.pointerId) return;
          const FU = UU.clientX - uU.x,
            tU = UU.clientY - uU.y;
          uU.x = UU.clientX, uU.y = UU.clientY, uU.travel += Math.abs(FU) + Math.abs(tU), uU.travel >= TU && gU(FU, tU)
        },
        onPointerUp: UU => {
          const uU = NU.current;
          NU.current = null, null === uU || uU.pointerId !== UU.pointerId || uU.travel >= TU || (null !== uU.side ? aU(uU.side) : uU.isOnMiddle && pU())
        },
        onPointerCancel: () => {
          NU.current = null
        },
        children: [KU.map(((UU, uU) => {
          const FU = UU.sign > 0;
          return (0, GU.jsxs)("g", {
            children: [(0, GU.jsx)("line", {
              x1: WU,
              y1: WU,
              x2: UU.endX,
              y2: UU.endY,
              stroke: UU.colour,
              strokeOpacity: FU ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, GU.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": uU,
              cx: UU.endX,
              cy: UU.endY,
              r: FU ? fU : fU - 1,
              fill: UU.colour,
              fillOpacity: FU ? 1 : .3,
              stroke: UU.colour,
              strokeWidth: FU ? 0 : 1.5,
              children: (0, GU.jsx)("title", {
                children: `${nU("View from")} ${FU?"+":"\u2212"}${UU.name}`
              })
            }), FU && (0, GU.jsx)("text", {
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
          }, `${FU?"+":"-"}${UU.name}`)
        })), (0, GU.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: WU,
          cy: WU,
          r: lU,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, GU.jsx)("title", {
            children: nU("View from the opposite side")
          })
        })]
      })
    }

    function wU(UU) {
      var uU, FU, tU;
      const {
        chunkGridOrigin: aU,
        camera: gU
      } = UU;
      if (null === aU) return;
      const pU = [gU.position.x, gU.position.y, gU.position.z],
        nU = [0, 2].map((UU => Math.floor((pU[UU] + aU[UU]) / xU.e.Eo))),
        NU = UU.chunkGridCentre;
      if (null !== NU && NU.every(((UU, uU) => UU === nU[uU]))) return;
      const oU = null === (uU = null === (FU = UU.chunkGrid) || void 0 === FU ? void 0 : FU.isVisible) || void 0 === uU || uU;
      null === (tU = UU.chunkGrid) || void 0 === tU || tU.dispose();
      const [KU, LU] = [0, 2].map(((UU, uU) => {
        const FU = [];
        for (let tU = nU[uU] - jU; tU <= nU[uU] + jU + 1; tU++) FU.push(tU * xU.e.Eo - aU[UU]);
        return FU
      })), eU = -aU[1], bU = [];
      for (const dU of LU) bU.push([new AU.tL(KU[0], eU, dU), new AU.tL(KU[KU.length - 1], eU, dU)]);
      for (const dU of KU) bU.push([new AU.tL(dU, eU, LU[0]), new AU.tL(dU, eU, LU[LU.length - 1])]);
      const qU = (0, WU.b)("Heatmap3DChunkGrid", {
        lines: bU
      }, UU.de);
      qU.color = new dU.Color3(.45, .6, .78), qU.oe = !1, qU.isVisible = oU, UU.chunkGrid = qU, UU.chunkGridCentre = nU, UU.needsRender = !0
    }

    function YU(UU, uU, FU, tU) {
      UU.IFU("matrix", function(UU, uU) {
        const FU = new Float32Array(16 * uU);
        for (let tU = 0; tU < uU; tU++) {
          const uU = 16 * tU;
          FU[uU] = 1, FU[uU + 5] = 1, FU[uU + 10] = 1, FU[uU + 12] = UU[3 * tU], FU[uU + 13] = UU[3 * tU + 1], FU[uU + 14] = UU[3 * tU + 2], FU[uU + 15] = 1
        }
        return FU
      }(uU, tU), 16, !0), UU.IFU("color", FU, 4, !0), UU.isVisible = tU > 0
    }

    function VU(UU) {
      const {
        camera: uU,
        translucent: FU
      } = UU, tU = [uU.position.x, uU.position.y, uU.position.z], aU = UU.translucentSortedFrom;
      if (null !== aU && Math.hypot(tU[0] - aU[0], tU[1] - aU[1], tU[2] - aU[2]) < ZU) return;
      UU.translucentSortedFrom = tU;
      const gU = new Float64Array(FU.count),
        pU = new Uint32Array(FU.count);
      for (let dU = 0; dU < FU.count; dU++) {
        const UU = FU.ze[3 * dU] - tU[0],
          uU = FU.ze[3 * dU + 1] - tU[1],
          aU = FU.ze[3 * dU + 2] - tU[2];
        gU[dU] = UU * UU + uU * uU + aU * aU, pU[dU] = dU
      }
      pU.sort(((UU, uU) => gU[uU] - gU[UU]));
      const nU = new Float32Array(3 * FU.count),
        NU = new Float32Array(4 * FU.count);
      pU.forEach(((UU, uU) => {
        nU.set(FU.ze.subarray(3 * UU, 3 * UU + 3), 3 * uU), NU.set(FU.colours.subarray(4 * UU, 4 * UU + 4), 4 * uU)
      })), YU(UU.translucentCells, nU, NU, FU.count), UU.needsRender = !0
    }

    function DU(UU, uU) {
      const FU = (FU, tU, aU) => new AU.tL(0 === FU ? UU[0] : uU[0], 0 === tU ? UU[1] : uU[1], 0 === aU ? UU[2] : uU[2]),
        tU = [];
      for (const aU of [0, 1])
        for (const UU of [0, 1]) tU.push([FU(0, aU, UU), FU(1, aU, UU)], [FU(aU, 0, UU), FU(aU, 1, UU)], [FU(aU, UU, 0), FU(aU, UU, 1)]);
      return tU
    }

    function Uu(UU) {
      return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
    }

    function uu(UU) {
      return [Math.cos(UU), 0, -Math.sin(UU)]
    }

    function Fu(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: kU,
        pitch: BU
      };
      const aU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
        gU = Uu(tU),
        pU = uu(tU.heading),
        nU = du(gU, pU),
        NU = Math.tan(FU / 2),
        dU = NU * uU;
      let AU = 1;
      for (const oU of [-aU[0] / 2, aU[0] / 2])
        for (const UU of [-aU[1] / 2, aU[1] / 2])
          for (const uU of [-aU[2] / 2, aU[2] / 2]) {
            const FU = [oU, UU, uU],
              tU = Nu(FU, gU);
            AU = Math.max(AU, Math.abs(Nu(FU, pU)) / dU - tU, Math.abs(Nu(FU, nU)) / NU - tU)
          }
      return {
        position: pu([UU.min[0] + aU[0] / 2, UU.min[1] + aU[1] / 2, UU.min[2] + aU[2] / 2], nu(gU, -AU * MU)),
        heading: tU.heading,
        pitch: tU.pitch
      }
    }

    function tu(UU, uU, FU) {
      const tU = gu(UU),
        aU = gu(FU),
        gU = pu(UU.position, nu(uU, -1)),
        pU = [0, 1, 2].reduce(((UU, uU) => pu(UU, nu(aU[uU], Nu(gU, tU[uU])))), [0, 0, 0]);
      return {
        position: pu(uU, pU),
        heading: FU.heading,
        pitch: FU.pitch
      }
    }

    function au(UU) {
      return nu(pu(UU.min, UU.max), .5)
    }

    function gu(UU) {
      const uU = Uu(UU),
        FU = uu(UU.heading);
      return [uU, FU, du(uU, FU)]
    }

    function pu(UU, uU) {
      return [UU[0] + uU[0], UU[1] + uU[1], UU[2] + uU[2]]
    }

    function nu(UU, uU) {
      return [UU[0] * uU, UU[1] * uU, UU[2] * uU]
    }

    function Nu(UU, uU) {
      return UU[0] * uU[0] + UU[1] * uU[1] + UU[2] * uU[2]
    }

    function du(UU, uU) {
      return [UU[1] * uU[2] - UU[2] * uU[1], UU[2] * uU[0] - UU[0] * uU[2], UU[0] * uU[1] - UU[1] * uU[0]]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);