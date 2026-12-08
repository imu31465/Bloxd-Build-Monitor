export const id = 290;
export const ids = [290];
export const modules = {
  44376: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => UP
    });
    RP(8514);
    var AP = RP(71),
      fP = RP(44379),
      sP = RP(44638),
      SP = RP(44754),
      GP = RP(44799),
      lP = RP(44819),
      wP = RP(41084),
      IP = RP(40965),
      gP = RP(44952),
      jP = RP(45005),
      vP = (RP(45029), RP(433)),
      yP = RP(898),
      zP = RP(1442),
      pP = RP(16),
      xP = RP(4940),
      LP = RP(1784),
      HP = RP(1706),
      ZP = RP(8509),
      nP = RP(8519),
      DP = RP(6077),
      TP = RP(40548),
      hP = RP(1536);
    const aP = 1.2,
      YP = .2,
      iP = new Set(["Escape", "KeyG"]),
      WP = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      mP = "ArrowUp",
      OP = new Set([...Object.keys(WP), mP, "ArrowDown"]),
      rP = 32,
      XP = 1,
      oP = 10,
      NP = "F4",
      cP = "Period",
      FP = Math.PI / 2 - .001,
      kP = Math.PI / 6,
      qP = Math.PI / 6,
      eP = 1.08,
      dP = [{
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
      KP = 24,
      BP = 7,
      QP = 4,
      CP = .01,
      MP = 4;

    function UP(PP) {
      let {
        heatmap: JP,
        scale: RP,
        fullyOpaqueFrom: XP,
        bounds: kP,
        fitBounds: qP,
        schematic: eP,
        controls: dP,
        onStepTime: KP,
        onShowAllTime: BP,
        onTogglePlaying: QP,
        getReadout: MP = null
      } = PP;
      const {
        t: UP
      } = (0, zP.A)(), {
        clientEscMenuOptions: sJ
      } = (0, pP.q)(["clientEscMenuOptions"]), lJ = (0, AP.useRef)(null), wJ = (0, AP.useRef)(null), IJ = (0, AP.useRef)(null), gJ = (0, xP.b)(lJ), [jJ, vJ] = (0, AP.useState)(!1), [yJ, zJ] = (0, AP.useState)(!1), [pJ, xJ] = (0, AP.useState)(!0), LJ = (0, AP.useRef)(!1), [HJ, ZJ] = (0, AP.useState)(!1), nJ = yJ || !pJ && HJ, [DJ, TJ] = (0, AP.useState)(!1), [hJ, aJ] = (0, AP.useState)(!0), [YJ, iJ] = (0, AP.useState)(null), WJ = kP.min, [mJ, OJ] = (0, AP.useState)(WJ);
      mJ[0] === WJ[0] && mJ[1] === WJ[1] && mJ[2] === WJ[2] || (OJ(WJ), null !== YJ && iJ({
        ...YJ,
        position: SJ(YJ.position, SJ(mJ, GJ(WJ, -1)))
      }));
      const rJ = (0, AP.useMemo)((() => function(PP) {
          return [PP.max[0] - PP.min[0] + 1, PP.max[1] - PP.min[1] + 1, PP.max[2] - PP.min[2] + 1]
        }(kP)), [kP]),
        XJ = (0, AP.useMemo)((() => function(PP, JP) {
          const RP = [],
            AP = [];
          for (const [fP, sP] of Object.entries(PP.frequencies)) {
            const PP = Number(fP);
            for (const [fP, SP] of Object.entries(sP)) {
              const sP = Number(fP);
              for (const [fP, GP] of Object.entries(SP)) GP <= 0 || (RP.push(PP - JP[0], sP - JP[1], Number(fP) - JP[2]), AP.push(GP))
            }
          }
          return {
            positions: Int32Array.from(RP),
            values: Float64Array.from(AP),
            count: AP.length
          }
        }(JP, WJ)), [JP, WJ]),
        oJ = aP * sJ.cameraFOV / 100,
        NJ = gJ.height > 0 ? gJ.width / gJ.height : 1,
        cJ = (0, AP.useMemo)((() => function(PP, JP) {
          return {
            min: [PP.min[0] - JP[0], PP.min[1] - JP[1], PP.min[2] - JP[2]],
            max: [PP.max[0] - JP[0] + 1, PP.max[1] - JP[1] + 1, PP.max[2] - JP[2] + 1]
          }
        }(qP, WJ)), [qP, WJ]),
        FJ = RJ(cJ, NJ, oJ),
        kJ = null !== YJ && void 0 !== YJ ? YJ : FJ,
        qJ = (0, AP.useRef)({
          fittedView: FJ,
          fieldOfView: oJ,
          mouseSensitivity: sJ.mouseSensitivity,
          canLock: pJ
        });
      qJ.current = {
        fittedView: FJ,
        fieldOfView: oJ,
        mouseSensitivity: sJ.mouseSensitivity,
        canLock: pJ
      };
      const eJ = (0, AP.useMemo)((() => {
          if (!nJ) return null;
          const PP = (PP, RP, AP) => {
              var fP, sP, SP;
              return null !== (fP = null === (sP = JP.frequencies[PP + WJ[0]]) || void 0 === sP || null === (SP = sP[RP + WJ[1]]) || void 0 === SP ? void 0 : SP[AP + WJ[2]]) && void 0 !== fP ? fP : 0
            },
            AP = function(PP, JP, RP, AP) {
              let fP = 0,
                sP = 1 / 0;
              for (const gP of [0, 1, 2]) {
                if (0 === JP[gP]) {
                  if (PP[gP] < 0 || PP[gP] > RP[gP]) return null;
                  continue
                }
                const AP = (0 - PP[gP]) / JP[gP],
                  SP = (RP[gP] - PP[gP]) / JP[gP];
                fP = Math.max(fP, Math.min(AP, SP)), sP = Math.min(sP, Math.max(AP, SP))
              }
              if (fP > sP) return null;
              const SP = [0, 1, 2].map((AP => Math.min(RP[AP] - 1, Math.max(0, Math.floor(PP[AP] + JP[AP] * fP))))),
                GP = [0, 1, 2].map((PP => Math.sign(JP[PP]))),
                lP = [0, 1, 2].map((RP => {
                  if (0 === GP[RP]) return 1 / 0;
                  return ((GP[RP] > 0 ? SP[RP] + 1 : SP[RP]) - PP[RP]) / JP[RP]
                })),
                wP = [0, 1, 2].map((PP => 0 === GP[PP] ? 1 / 0 : Math.abs(1 / JP[PP])));
              let IP = null;
              for (;;) {
                const PP = AP(SP[0], SP[1], SP[2]);
                if (PP >= 1) return SP;
                PP > 0 && (IP = [SP[0], SP[1], SP[2]]);
                const JP = lP[0] < lP[1] ? lP[0] < lP[2] ? 0 : 2 : lP[1] < lP[2] ? 1 : 2;
                if (lP[JP] > sP) return IP;
                if (SP[JP] += GP[JP], lP[JP] += wP[JP], SP[JP] < 0 || SP[JP] >= RP[JP]) return IP
              }
            }(kJ.position, PJ(kJ), rJ, ((JP, AP, fP) => (0, ZP.w)(PP(JP, AP, fP), RP, XP)));
          return null === AP ? null : {
            x: AP[0] + WJ[0],
            y: AP[1] + WJ[1],
            z: AP[2] + WJ[2],
            value: PP(AP[0], AP[1], AP[2])
          }
        }), [nJ, JP, WJ, kJ, rJ, RP, XP]),
        {
          keyHandlers: dJ
        } = (0, nP.h)({
          isEnabled: nJ,
          claimedKeyCodes: OP,
          kj: PP => {
            iJ((JP => function(PP, JP) {
              const RP = [Math.sin(PP.heading), 0, Math.cos(PP.heading)],
                AP = SJ(SJ(GJ(RP, JP.forward), GJ(JJ(PP.heading), JP.right)), [0, JP.up, 0]);
              return {
                ...PP,
                position: SJ(PP.position, AP)
              }
            }(null !== JP && void 0 !== JP ? JP : qJ.current.fittedView, PP)))
          },
          onZoomChange: TJ
        });
      (0, AP.useEffect)((() => {
        const PP = wJ.current;
        if (!PP) return;
        let JP;
        try {
          JP = function(PP, JP) {
            const RP = new fP.c(PP, !0, {
                stencil: !1
              }, !0),
              AP = new sP.b(RP),
              [vP, yP, zP] = ZP.M;
            AP.clearColor = new wP.c(vP / 255, yP / 255, zP / 255, 1);
            const pP = new SP.c("Heatmap3DCamera", IP.Cy.Zero(), AP);
            pP.fov = JP, pP.minZ = .05;
            const xP = new GP.c("Heatmap3DLight", new IP.Cy(.4, 1, -.6), AP);
            xP.diffuse = wP.Color3.White(), xP.groundColor = wP.Color3.Black(), xP.specular = wP.Color3.Black();
            const LP = new lP.StandardMaterial("Heatmap3DCellMaterial", AP);
            LP.diffuseColor = new wP.Color3(.4, .4, .4), LP.emissiveColor = new wP.Color3(.62, .62, .62), LP.specularColor = wP.Color3.Black();
            const HP = (0, gP.d)("Heatmap3DCells", {
              size: 1
            }, AP);
            HP.material = LP, HP.sp = !1, HP.Qy = !0, HP.isVisible = !1;
            const nP = (0, gP.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, AP);
            nP.material = LP, nP.hasVertexAlpha = !0, nP.sp = !1, nP.Qy = !0, nP.isVisible = !1;
            const DP = new lP.StandardMaterial("Heatmap3DSchematicMaterial", AP);
            DP.diffuseColor = new wP.Color3(.6, .6, .6), DP.emissiveColor = new wP.Color3(.4, .4, .4), DP.specularColor = wP.Color3.Black();
            const TP = (0, gP.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, AP);
            TP.material = DP, TP.sp = !1, TP.Qy = !0, TP.isVisible = !1;
            const hP = (0, jP.c)("Heatmap3DTarget", {
              lines: uP([-.52, -.52, -.52], [.52, .52, .52])
            }, AP);
            return hP.color = new wP.Color3(.06, .14, .23), hP.renderingGroupId = 1, hP.sp = !1, hP.isVisible = !1, {
              engine: RP,
              Rp: AP,
              camera: pP,
              cells: HP,
              translucentCells: nP,
              translucent: {
                pp: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: TP,
              targetOutline: hP,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: JP,
              needsRender: !0
            }
          }(PP, qJ.current.fieldOfView)
        } catch (RP) {
          return console.error("Failed to start the 3D heatmap", RP), void vJ(!0)
        }
        return IJ.current = JP, JP.engine.runRenderLoop((() => {
          const PP = JP.camera;
          PP.fov !== JP.targetFieldOfView && (PP.fov += (JP.targetFieldOfView - PP.fov) * (PP.fov > JP.targetFieldOfView ? .3 : .2), Math.abs(JP.targetFieldOfView - PP.fov) < 5e-4 && (PP.fov = JP.targetFieldOfView), JP.needsRender = !0), JP.needsRender && (JP.Rp.render(), JP.needsRender = !JP.Rp.isReady() || !JP.engine.areAllEffectsReady())
        })), () => {
          IJ.current = null, JP.engine.dispose()
        }
      }), []), (0, AP.useEffect)((() => {
        const PP = wJ.current;
        if (!PP) return;
        const JP = () => {
            LJ.current = !1, zJ(document.pointerLockElement === PP)
          },
          RP = () => {
            LJ.current && (LJ.current = !1, xJ(!1))
          },
          AP = JP => {
            const RP = !qJ.current.canLock && document.activeElement === PP && 0 !== (1 & JP.buttons);
            if (document.pointerLockElement !== PP && !RP) return;
            const AP = qJ.current.mouseSensitivity * TP.d;
            iJ((PP => function(PP, JP, RP) {
              const AP = 2 * Math.PI;
              return {
                ...PP,
                heading: ((PP.heading + JP) % AP + AP) % AP,
                pitch: Math.max(-FP, Math.min(FP, PP.pitch + RP))
              }
            }(null !== PP && void 0 !== PP ? PP : qJ.current.fittedView, JP.movementX * AP, JP.movementY * AP)))
          };
        return document.addEventListener("pointerlockchange", JP), document.addEventListener("pointerlockerror", RP), document.addEventListener("pointermove", AP), () => {
          document.removeEventListener("pointerlockchange", JP), document.removeEventListener("pointerlockerror", RP), document.removeEventListener("pointermove", AP), document.pointerLockElement === PP && (0, DP.d)()
        }
      }), []), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && 0 !== gJ.width && 0 !== gJ.height && (PP.engine.resize(), PP.needsRender = !0)
      }), [gJ.width, gJ.height]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && (PP.targetFieldOfView = oJ * (DJ ? YP : 1))
      }), [oJ, DJ]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && function(PP, JP, RP, AP) {
          const fP = [],
            sP = [],
            SP = [],
            GP = [];
          for (let lP = 0; lP < JP.count; lP++) {
            const PP = JP.values[lP],
              wP = (0, ZP.w)(PP, RP, AP);
            if (wP <= 0) continue;
            const [IP, gP, jP] = (0, ZP.m)((0, ZP.F)(PP, RP)), vP = wP >= 1;
            (vP ? fP : SP).push(JP.positions[3 * lP] + .5, JP.positions[3 * lP + 1] + .5, JP.positions[3 * lP + 2] + .5), (vP ? sP : GP).push(IP / 255, gP / 255, jP / 255, wP)
          }
          VP(PP.cells, Float32Array.from(fP), Float32Array.from(sP), sP.length / 4), PP.translucent = {
            pp: Float32Array.from(SP),
            colours: Float32Array.from(GP),
            count: GP.length / 4
          }, PP.translucentSortedFrom = null, EP(PP), PP.needsRender = !0
        }(PP, XJ, RP, XP)
      }), [XJ, RP, XP]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && function(PP, JP) {
          PP.chunkGridOrigin = JP, PP.chunkGridCentre = null, bP(PP)
        }(PP, kP.min)
      }), [kP]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && function(PP, JP, RP) {
          const AP = [],
            fP = [];
          if (null !== JP) {
            const {
              positions: PP,
              colours: sP,
              count: SP
            } = JP.surface;
            for (let JP = 0; JP < SP; JP++) {
              const SP = [PP[3 * JP], PP[3 * JP + 1], PP[3 * JP + 2]];
              [0, 1, 2].every((PP => SP[PP] >= RP.min[PP] - rP && SP[PP] <= RP.max[PP] + rP)) && (AP.push(SP[0] - RP.min[0] + .5, SP[1] - RP.min[1] + .5, SP[2] - RP.min[2] + .5), fP.push(sP[3 * JP] / 255, sP[3 * JP + 1] / 255, sP[3 * JP + 2] / 255, 1))
            }
          }
          VP(PP.schematicBlocks, Float32Array.from(AP), Float32Array.from(fP), fP.length / 4), PP.needsRender = !0
        }(PP, eP, kP)
      }), [eP, kP]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && null !== PP.chunkGrid && (PP.chunkGrid.isVisible = hJ, PP.needsRender = !0)
      }), [hJ, kP]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && function(PP, JP, RP) {
          const {
            camera: AP
          } = PP;
          AP.position.set(JP.position[0], JP.position[1], JP.position[2]), AP.rotation.set(JP.pitch, JP.heading, 0);
          const fP = (oP + 1) * yP.d.hg * Math.sqrt(3);
          AP.maxZ = Math.max(fP, Math.hypot(...SJ(JP.position, GJ(fJ({
            min: [0, 0, 0],
            max: RP
          }), -1))) + 2 * Math.hypot(...RP)), bP(PP), EP(PP), PP.needsRender = !0
        }(PP, kJ, rJ)
      }), [kJ, rJ]), (0, AP.useEffect)((() => {
        const PP = IJ.current;
        null !== PP && (PP.targetOutline.isVisible = null !== eJ, null !== eJ && PP.targetOutline.position.set(eJ.x - WJ[0] + .5, eJ.y - WJ[1] + .5, eJ.z - WJ[2] + .5), PP.needsRender = !0)
      }), [eJ, WJ]);
      return (0, hP.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: lJ,
        children: [(0, hP.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: wJ,
          style: {
            width: `${gJ.width}px`,
            height: `${gJ.height}px`
          },
          tabIndex: 0,
          "aria-label": UP("3D heatmap"),
          onClick: () => {
            const PP = wJ.current;
            if (null === PP) return;
            if (PP.focus({
                preventScroll: !0
              }), yJ || !pJ) return;
            const JP = PP.requestPointerLock();
            JP instanceof Promise ? JP.catch((PP => {
              PP instanceof DOMException && ("WrongDocumentError" === PP.name || "NotSupportedError" === PP.name) && xJ(!1)
            })) : LJ.current = !0
          },
          ...dJ,
          onKeyDown: PP => {
            if (nJ && iP.has(PP.code)) return PP.preventDefault(), void(() => {
              const PP = wJ.current;
              null !== PP && document.pointerLockElement === PP ? (0, DP.d)() : null === PP || void 0 === PP || PP.blur()
            })();
            const JP = WP[PP.code];
            return nJ && void 0 !== JP ? (PP.preventDefault(), void KP(JP)) : nJ && (0, nP.e)("replayPlayPause", PP.code) && !(0, nP.e)("Zoom", PP.code) ? (PP.preventDefault(), void(PP.repeat || QP())) : nJ && PP.code === mP ? (PP.preventDefault(), void BP()) : nJ && PP.code === cP ? (PP.preventDefault(), void iJ(null)) : nJ && PP.code === NP ? (PP.preventDefault(), void aJ((PP => !PP))) : void dJ.onKeyDown(PP)
          },
          onFocus: () => {
            ZJ(!0)
          },
          onBlur: () => {
            ZJ(!1), dJ.onBlur()
          }
        }), jJ && (0, hP.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: UP("3D view isn't available in this browser.")
        }), nJ && (0, hP.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, hP.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: kJ.position.map(((PP, JP) => (PP + WJ[JP]).toFixed(2))).join(" ")
        }), hJ && (0, hP.jsx)(tP, {
          heading: kJ.heading,
          pitch: kJ.pitch,
          onViewFrom: PP => {
            const JP = GJ(PP, -1),
              RP = 0 === JP[1] ? {
                heading: Math.atan2(JP[0], JP[2]),
                pitch: 0
              } : {
                heading: kJ.heading,
                pitch: JP[1] < 0 ? FP : -FP
              };
            iJ(RJ(cJ, NJ, oJ, RP))
          },
          onTurn: (PP, JP) => {
            iJ((RP => function(PP, JP, RP, AP) {
              return AJ(PP, JP, {
                heading: PP.heading + RP * CP,
                pitch: Math.max(-FP, Math.min(FP, PP.pitch + AP * CP))
              })
            }(null !== RP && void 0 !== RP ? RP : qJ.current.fittedView, fJ(cJ), PP, JP)))
          },
          onFlip: () => {
            iJ((PP => function(PP, JP) {
              return AJ(PP, JP, {
                heading: PP.heading + Math.PI,
                pitch: -PP.pitch
              })
            }(null !== PP && void 0 !== PP ? PP : qJ.current.fittedView, fJ(cJ))))
          }
        }), null !== eJ && (0, hP.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === MP ? UP("studio:heatmapBlockReadout", {
            x: eJ.x,
            y: eJ.y,
            z: eJ.z,
            count: (0, vP.X)(eJ.value)
          }) : MP(eJ.x, eJ.y, eJ.z, eJ.value)
        }), (0, hP.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [dP, (0, hP.jsx)(LP.O, {
            active: null === YJ,
            onClick: () => {
              iJ(null)
            },
            children: (0, hP.jsx)(HP.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function tP(PP) {
      let {
        heading: JP,
        pitch: RP,
        onViewFrom: fP,
        onTurn: sP,
        onFlip: SP
      } = PP;
      const {
        t: GP
      } = (0, zP.A)(), lP = (0, AP.useRef)(null), wP = PJ({
        heading: JP,
        pitch: RP
      }), IP = JJ(JP), gP = wJ(wP, IP), jP = KP + BP + 2, vP = dP.flatMap((PP => [1, -1].map((JP => {
        const RP = GJ(PP.direction, JP);
        return {
          ...PP,
          sign: JP,
          direction: RP,
          endX: jP + lJ(RP, IP) * KP,
          endY: jP - lJ(RP, gP) * KP,
          depth: lJ(RP, wP)
        }
      })))).sort(((PP, JP) => JP.depth - PP.depth));
      return (0, hP.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * jP,
        height: 2 * jP,
        "aria-hidden": !0,
        onPointerDown: PP => {
          var JP, RP;
          PP.currentTarget.setPointerCapture(PP.pointerId);
          const AP = PP.target,
            fP = AP.getAttribute("data-end");
          lP.current = {
            pointerId: PP.pointerId,
            x: PP.clientX,
            y: PP.clientY,
            travel: 0,
            side: null === fP ? null : null !== (JP = null === (RP = vP[Number(fP)]) || void 0 === RP ? void 0 : RP.direction) && void 0 !== JP ? JP : null,
            isOnMiddle: AP.hasAttribute("data-middle")
          }
        },
        onPointerMove: PP => {
          const JP = lP.current;
          if (null === JP || JP.pointerId !== PP.pointerId) return;
          const RP = PP.clientX - JP.x,
            AP = PP.clientY - JP.y;
          JP.x = PP.clientX, JP.y = PP.clientY, JP.travel += Math.abs(RP) + Math.abs(AP), JP.travel >= MP && sP(RP, AP)
        },
        onPointerUp: PP => {
          const JP = lP.current;
          lP.current = null, null === JP || JP.pointerId !== PP.pointerId || JP.travel >= MP || (null !== JP.side ? fP(JP.side) : JP.isOnMiddle && SP())
        },
        onPointerCancel: () => {
          lP.current = null
        },
        children: [vP.map(((PP, JP) => {
          const RP = PP.sign > 0;
          return (0, hP.jsxs)("g", {
            children: [(0, hP.jsx)("line", {
              x1: jP,
              y1: jP,
              x2: PP.endX,
              y2: PP.endY,
              stroke: PP.colour,
              strokeOpacity: RP ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, hP.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": JP,
              cx: PP.endX,
              cy: PP.endY,
              r: RP ? BP : BP - 1,
              fill: PP.colour,
              fillOpacity: RP ? 1 : .3,
              stroke: PP.colour,
              strokeWidth: RP ? 0 : 1.5,
              children: (0, hP.jsx)("title", {
                children: `${GP("View from")} ${RP?"+":"\u2212"}${PP.name}`
              })
            }), RP && (0, hP.jsx)("text", {
              pointerEvents: "none",
              x: PP.endX,
              y: PP.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: PP.name
            })]
          }, `${RP?"+":"-"}${PP.name}`)
        })), (0, hP.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: jP,
          cy: jP,
          r: QP,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, hP.jsx)("title", {
            children: GP("View from the opposite side")
          })
        })]
      })
    }

    function bP(PP) {
      var JP, RP, AP;
      const {
        chunkGridOrigin: fP,
        camera: sP
      } = PP;
      if (null === fP) return;
      const SP = [sP.position.x, sP.position.y, sP.position.z],
        GP = [0, 2].map((PP => Math.floor((SP[PP] + fP[PP]) / yP.d.hg))),
        lP = PP.chunkGridCentre;
      if (null !== lP && lP.every(((PP, JP) => PP === GP[JP]))) return;
      const gP = null === (JP = null === (RP = PP.chunkGrid) || void 0 === RP ? void 0 : RP.isVisible) || void 0 === JP || JP;
      null === (AP = PP.chunkGrid) || void 0 === AP || AP.dispose();
      const [vP, zP] = [0, 2].map(((PP, JP) => {
        const RP = [];
        for (let AP = GP[JP] - oP; AP <= GP[JP] + oP + 1; AP++) RP.push(AP * yP.d.hg - fP[PP]);
        return RP
      })), pP = -fP[1], xP = [];
      for (const wP of zP) xP.push([new IP.Cy(vP[0], pP, wP), new IP.Cy(vP[vP.length - 1], pP, wP)]);
      for (const wP of vP) xP.push([new IP.Cy(wP, pP, zP[0]), new IP.Cy(wP, pP, zP[zP.length - 1])]);
      const LP = (0, jP.c)("Heatmap3DChunkGrid", {
        lines: xP
      }, PP.Rp);
      LP.color = new wP.Color3(.45, .6, .78), LP.sp = !1, LP.isVisible = gP, PP.chunkGrid = LP, PP.chunkGridCentre = GP, PP.needsRender = !0
    }

    function VP(PP, JP, RP, AP) {
      PP.zAP("matrix", function(PP, JP) {
        const RP = new Float32Array(16 * JP);
        for (let AP = 0; AP < JP; AP++) {
          const JP = 16 * AP;
          RP[JP] = 1, RP[JP + 5] = 1, RP[JP + 10] = 1, RP[JP + 12] = PP[3 * AP], RP[JP + 13] = PP[3 * AP + 1], RP[JP + 14] = PP[3 * AP + 2], RP[JP + 15] = 1
        }
        return RP
      }(JP, AP), 16, !0), PP.zAP("color", RP, 4, !0), PP.isVisible = AP > 0
    }

    function EP(PP) {
      const {
        camera: JP,
        translucent: RP
      } = PP, AP = [JP.position.x, JP.position.y, JP.position.z], fP = PP.translucentSortedFrom;
      if (null !== fP && Math.hypot(AP[0] - fP[0], AP[1] - fP[1], AP[2] - fP[2]) < XP) return;
      PP.translucentSortedFrom = AP;
      const sP = new Float64Array(RP.count),
        SP = new Uint32Array(RP.count);
      for (let wP = 0; wP < RP.count; wP++) {
        const PP = RP.pp[3 * wP] - AP[0],
          JP = RP.pp[3 * wP + 1] - AP[1],
          fP = RP.pp[3 * wP + 2] - AP[2];
        sP[wP] = PP * PP + JP * JP + fP * fP, SP[wP] = wP
      }
      SP.sort(((PP, JP) => sP[JP] - sP[PP]));
      const GP = new Float32Array(3 * RP.count),
        lP = new Float32Array(4 * RP.count);
      SP.forEach(((PP, JP) => {
        GP.set(RP.pp.subarray(3 * PP, 3 * PP + 3), 3 * JP), lP.set(RP.colours.subarray(4 * PP, 4 * PP + 4), 4 * JP)
      })), VP(PP.translucentCells, GP, lP, RP.count), PP.needsRender = !0
    }

    function uP(PP, JP) {
      const RP = (RP, AP, fP) => new IP.Cy(0 === RP ? PP[0] : JP[0], 0 === AP ? PP[1] : JP[1], 0 === fP ? PP[2] : JP[2]),
        AP = [];
      for (const fP of [0, 1])
        for (const PP of [0, 1]) AP.push([RP(0, fP, PP), RP(1, fP, PP)], [RP(fP, 0, PP), RP(fP, 1, PP)], [RP(fP, PP, 0), RP(fP, PP, 1)]);
      return AP
    }

    function PJ(PP) {
      return [Math.sin(PP.heading) * Math.cos(PP.pitch), -Math.sin(PP.pitch), Math.cos(PP.heading) * Math.cos(PP.pitch)]
    }

    function JJ(PP) {
      return [Math.cos(PP), 0, -Math.sin(PP)]
    }

    function RJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: kP,
        pitch: qP
      };
      const fP = [PP.max[0] - PP.min[0], PP.max[1] - PP.min[1], PP.max[2] - PP.min[2]],
        sP = PJ(AP),
        SP = JJ(AP.heading),
        GP = wJ(sP, SP),
        lP = Math.tan(RP / 2),
        wP = lP * JP;
      let IP = 1;
      for (const gP of [-fP[0] / 2, fP[0] / 2])
        for (const PP of [-fP[1] / 2, fP[1] / 2])
          for (const JP of [-fP[2] / 2, fP[2] / 2]) {
            const RP = [gP, PP, JP],
              AP = lJ(RP, sP);
            IP = Math.max(IP, Math.abs(lJ(RP, SP)) / wP - AP, Math.abs(lJ(RP, GP)) / lP - AP)
          }
      return {
        position: SJ([PP.min[0] + fP[0] / 2, PP.min[1] + fP[1] / 2, PP.min[2] + fP[2] / 2], GJ(sP, -IP * eP)),
        heading: AP.heading,
        pitch: AP.pitch
      }
    }

    function AJ(PP, JP, RP) {
      const AP = sJ(PP),
        fP = sJ(RP),
        sP = SJ(PP.position, GJ(JP, -1)),
        SP = [0, 1, 2].reduce(((PP, JP) => SJ(PP, GJ(fP[JP], lJ(sP, AP[JP])))), [0, 0, 0]);
      return {
        position: SJ(JP, SP),
        heading: RP.heading,
        pitch: RP.pitch
      }
    }

    function fJ(PP) {
      return GJ(SJ(PP.min, PP.max), .5)
    }

    function sJ(PP) {
      const JP = PJ(PP),
        RP = JJ(PP.heading);
      return [JP, RP, wJ(JP, RP)]
    }

    function SJ(PP, JP) {
      return [PP[0] + JP[0], PP[1] + JP[1], PP[2] + JP[2]]
    }

    function GJ(PP, JP) {
      return [PP[0] * JP, PP[1] * JP, PP[2] * JP]
    }

    function lJ(PP, JP) {
      return PP[0] * JP[0] + PP[1] * JP[1] + PP[2] * JP[2]
    }

    function wJ(PP, JP) {
      return [PP[1] * JP[2] - PP[2] * JP[1], PP[2] * JP[0] - PP[0] * JP[2], PP[0] * JP[1] - PP[1] * JP[0]]
    }
  },
  40548: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      d: () => fP,
      f: () => yP,
      j: () => vP,
      k: () => GP,
      l: () => pP,
      m: () => jP,
      o: () => wP,
      r: () => xP,
      t: () => IP,
      u: () => lP,
      y: () => gP
    });
    const AP = Math.PI / 2 - .001,
      fP = .0066 * Math.PI / 180,
      sP = 2 * Math.PI,
      SP = 1e-9;

    function GP(PP, JP) {
      JP.heading = PP.heading, JP.pitch = PP.pitch
    }

    function lP(PP, JP) {
      const RP = JP - PP;
      return RP - sP * Math.floor((RP + Math.PI) / sP)
    }

    function wP(PP, JP, RP) {
      return PP + lP(PP, JP) * RP
    }

    function IP(PP) {
      if (!Number.isFinite(PP)) return PP;
      const JP = PP - sP * Math.floor(PP / sP);
      return JP < sP ? JP : 0
    }

    function gP(PP, JP) {
      return PP + lP(PP, JP)
    }

    function jP(PP) {
      return PP < .5 ? 4 * PP * PP * PP : 1 - (-2 * PP + 2) ** 3 / 2
    }

    function vP(PP) {
      return Math.max(-AP, Math.min(AP, PP))
    }

    function yP(PP, JP, RP) {
      const AP = Math.cos(JP);
      return RP[0] = AP * Math.sin(PP), RP[1] = -Math.sin(JP), RP[2] = AP * Math.cos(PP), RP
    }

    function zP(PP, JP, RP, AP) {
      const fP = Math.sqrt(PP * PP + RP * RP);
      return fP < SP && Math.abs(JP) < SP || (fP >= SP && (AP.heading = Math.atan2(PP, RP)), AP.pitch = vP(Math.atan2(-JP, fP) + 0)), AP
    }

    function pP(PP, JP) {
      return zP(PP[0], PP[1], PP[2], JP)
    }

    function xP(PP, JP, RP) {
      return zP(JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2], RP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);