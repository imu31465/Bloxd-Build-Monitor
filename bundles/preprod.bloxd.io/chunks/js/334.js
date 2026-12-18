export const id = 334;
export const ids = [334];
export const modules = {
  42919: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => sP
    });
    Ne(9551);
    var Me = Ne(64),
      qe = Ne(42924),
      ye = Ne(43232),
      Ye = Ne(43358),
      te = Ne(43409),
      le = Ne(43418),
      se = Ne(43520),
      Qe = Ne(43529),
      xe = Ne(43110),
      Re = Ne(43184),
      Le = Ne(43531),
      me = Ne(43539),
      he = Ne(43561);

    function ue(ee) {
      let Pe = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Ne = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Me = [],
        qe = ee.width || ee.size || 1,
        ye = ee.height || ee.size || 1,
        Ye = ee.depth || ee.size || 1,
        te = ee.wrap || !1;
      let le = void 0 === ee.topBaseAt ? 1 : ee.topBaseAt,
        se = void 0 === ee.bottomBaseAt ? 0 : ee.bottomBaseAt;
      le = (le + 4) % 4, se = (se + 4) % 4;
      let Qe = [2, 0, 3, 1][le],
        Le = [2, 0, 1, 3][se],
        ue = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (te) {
        Pe = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ue = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ee = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Ne = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Me = [17, 18, 19, 16],
          qe = [22, 23, 20, 21];
        for (; Qe > 0;) ee.unshift(ee.pop()), Me.unshift(Me.pop()), Qe--;
        for (; Le > 0;) Ne.unshift(Ne.pop()), qe.unshift(qe.pop()), Le--;
        ee = ee.flat(), Ne = Ne.flat(), ue = ue.concat(ee).concat(Ne), Pe.push(Me[0], Me[2], Me[3], Me[0], Me[1], Me[2]), Pe.push(qe[0], qe[2], qe[3], qe[0], qe[1], qe[2])
      }
      const He = [qe / 2, ye / 2, Ye / 2],
        Xe = ue.reduce(((ee, Pe, Ne) => ee.concat(Pe * He[Ne % 3])), []),
        de = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || me.d.DEFAULTSIDE,
        Ve = ee.faceUV || new Array(6),
        Fe = ee.faceColors,
        Se = [];
      for (let me = 0; me < 6; me++) void 0 === Ve[me] && (Ve[me] = new xe.r(0, 0, 1, 1)), Fe && void 0 === Fe[me] && (Fe[me] = new Re.f(1, 1, 1, 1));
      for (let xe = 0; xe < 6; xe++)
        if (Me.push(Ve[xe].z, he.d ? 1 - Ve[xe].w : Ve[xe].w), Me.push(Ve[xe].x, he.d ? 1 - Ve[xe].w : Ve[xe].w), Me.push(Ve[xe].x, he.d ? 1 - Ve[xe].y : Ve[xe].y), Me.push(Ve[xe].z, he.d ? 1 - Ve[xe].y : Ve[xe].y), Fe)
          for (let ee = 0; ee < 4; ee++) Se.push(Fe[xe].r, Fe[xe].g, Fe[xe].b, Fe[xe].a);
      me.d._ComputeSides(de, Xe, Pe, Ne, Me, ee.frontUVs, ee.backUVs);
      const Ze = new me.d;
      if (Ze.indices = Pe, Ze.positions = Xe, Ze.normals = Ne, Ze.uvs = Me, Fe) {
        const ee = de === me.d.DOUBLESIDE ? Se.concat(Se) : Se;
        Ze.colors = ee
      }
      return Ze
    }

    function He(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = new Le.d(ee, Ne);
      Pe.sideOrientation = Le.d._GetDefaultSideOrientation(Pe.sideOrientation), Me._originalBuilderSideOrientation = Pe.sideOrientation;
      return ue(Pe).applyToMesh(Me, Pe.updatable), Me
    }
    let Xe = !1;
    Xe || (Xe = !0, me.d.CreateBox = ue, Le.d.CreateBox = function(ee, Pe) {
      return He(ee, {
        size: Pe,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var de = Ne(43570),
      Ve = Ne(43286),
      Fe = Ne(42956);

    function Se(ee) {
      const Pe = [],
        Ne = [],
        Me = ee.lines,
        qe = ee.colors,
        ye = [];
      let Ye = 0;
      for (let le = 0; le < Me.length; le++) {
        const ee = Me[le];
        for (let Me = 0; Me < ee.length; Me++) {
          const {
            x: te,
            y: se,
            z: Qe
          } = ee[Me];
          if (Ne.push(te, se, Qe), qe) {
            const ee = qe[le],
              {
                r: Pe,
                g: Ne,
                b: Ye,
                a: te
              } = ee[Me];
            ye.push(Pe, Ne, Ye, te)
          }
          Me > 0 && (Pe.push(Ye - 1), Pe.push(Ye)), Ye++
        }
      }
      const te = new me.d;
      return te.indices = Pe, te.positions = Ne, qe && (te.colors = ye), te
    }

    function Ze(ee) {
      const Pe = ee.dashSize || 3,
        Ne = ee.gapSize || 1,
        Me = ee.dashNb || 200,
        qe = ee.points,
        ye = [],
        Ye = [],
        te = xe.q.Zero();
      let le, se, Qe, Re = 0,
        Le = 0;
      for (Qe = 0; Qe < qe.length - 1; Qe++) qe[Qe + 1].subtractToRef(qe[Qe], te), Re += te.length();
      const he = Re / Me,
        ue = Pe * he / (Pe + Ne);
      for (Qe = 0; Qe < qe.length - 1; Qe++) {
        qe[Qe + 1].subtractToRef(qe[Qe], te), le = Math.floor(te.length() / he), te.normalize();
        for (let ee = 0; ee < le; ee++) se = he * ee, ye.push(qe[Qe].x + se * te.x, qe[Qe].y + se * te.y, qe[Qe].z + se * te.z), ye.push(qe[Qe].x + (se + ue) * te.x, qe[Qe].y + (se + ue) * te.y, qe[Qe].z + (se + ue) * te.z), Ye.push(Le, Le + 1), Le += 2
      }
      const He = new me.d;
      return He.positions = ye, He.indices = Ye, He
    }

    function je(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = Pe.instance,
        qe = Pe.lines,
        ye = Pe.colors;
      if (Me) {
        const ee = Me.getVerticesData(Ve.o.PositionKind);
        let Pe, Ne;
        ye && (Pe = Me.getVerticesData(Ve.o.ColorKind));
        let Ye = 0,
          te = 0;
        for (let Me = 0; Me < qe.length; Me++) {
          const le = qe[Me];
          for (let qe = 0; qe < le.length; qe++) ee[Ye] = le[qe].x, ee[Ye + 1] = le[qe].y, ee[Ye + 2] = le[qe].z, ye && Pe && (Ne = ye[Me], Pe[te] = Ne[qe].r, Pe[te + 1] = Ne[qe].g, Pe[te + 2] = Ne[qe].b, Pe[te + 3] = Ne[qe].a, te += 4), Ye += 3
        }
        return Me.updateVerticesData(Ve.o.PositionKind, ee, !1, !1), ye && Pe && Me.updateVerticesData(Ve.o.ColorKind, Pe, !1, !1), Me.refreshBoundingInfo(), Me
      }
      const Ye = !!ye,
        te = new de.e(ee, Ne, null, void 0, void 0, Ye, Pe.useVertexAlpha, Pe.material);
      return Se(Pe).applyToMesh(te, Pe.updatable), te
    }

    function Ke(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = Pe.colors ? [Pe.colors] : null;
      return je(ee, {
        lines: [Pe.points],
        updatable: Pe.updatable,
        instance: Pe.instance,
        colors: Me,
        useVertexAlpha: Pe.useVertexAlpha,
        material: Pe.material
      }, Ne)
    }

    function ze(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = Pe.points,
        qe = Pe.instance,
        ye = Pe.gapSize || 1,
        Ye = Pe.dashSize || 3;
      if (qe) {
        const ee = ee => {
          const Pe = xe.q.Zero(),
            Ne = ee.length / 6;
          let ye, Ye, te, le, se = 0,
            Qe = 0;
          for (te = 0; te < Me.length - 1; te++) Me[te + 1].subtractToRef(Me[te], Pe), se += Pe.length();
          const Re = se / Ne,
            Le = qe._creationDataStorage.dashSize,
            me = Le * Re / (Le + qe._creationDataStorage.gapSize);
          for (te = 0; te < Me.length - 1; te++)
            for (Me[te + 1].subtractToRef(Me[te], Pe), ye = Math.floor(Pe.length() / Re), Pe.normalize(), le = 0; le < ye && Qe < ee.length;) Ye = Re * le, ee[Qe] = Me[te].x + Ye * Pe.x, ee[Qe + 1] = Me[te].y + Ye * Pe.y, ee[Qe + 2] = Me[te].z + Ye * Pe.z, ee[Qe + 3] = Me[te].x + (Ye + me) * Pe.x, ee[Qe + 4] = Me[te].y + (Ye + me) * Pe.y, ee[Qe + 5] = Me[te].z + (Ye + me) * Pe.z, Qe += 6, le++;
          for (; Qe < ee.length;) ee[Qe] = Me[te].x, ee[Qe + 1] = Me[te].y, ee[Qe + 2] = Me[te].z, Qe += 3
        };
        return (Pe.dashNb || Pe.dashSize || Pe.gapSize || Pe.useVertexAlpha || Pe.material) && Fe.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), qe.updateMeshPositions(ee, !1), qe
      }
      const te = new de.e(ee, Ne, null, void 0, void 0, void 0, Pe.useVertexAlpha, Pe.material);
      return Ze(Pe).applyToMesh(te, Pe.updatable), te._creationDataStorage = new Le.h, te._creationDataStorage.dashSize = Ye, te._creationDataStorage.gapSize = ye, te
    }
    let We = !1;
    We || (We = !0, me.d.CreateLineSystem = Se, me.d.CreateDashedLines = Ze, Le.d.CreateLines = function(ee, Pe) {
      return Ke(ee, {
        points: Pe,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Le.d.CreateDashedLines = function(ee, Pe, Ne, Me, qe) {
      return ze(ee, {
        points: Pe,
        dashSize: Ne,
        gapSize: Me,
        dashNb: qe,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    Ne(43577);
    var ke = Ne(437),
      De = Ne(923),
      Je = Ne(1535),
      ve = Ne(23),
      pe = Ne(5714),
      Ae = Ne(1974),
      ne = Ne(1874),
      Ue = Ne(9542),
      we = Ne(9555),
      Ee = Ne(43584),
      Te = Ne(42040),
      oe = Ne(1411);
    const ge = 1.2,
      Ge = .2,
      re = new Set(["Escape", "KeyG"]),
      Be = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Ce = "ArrowUp",
      fe = new Set([...Object.keys(Be), Ce, "ArrowDown"]),
      Ie = 32,
      ie = 1,
      Oe = 10,
      ce = "F4",
      ae = "Period",
      be = Math.PI / 2 - .001,
      eP = Math.PI / 6,
      PP = Math.PI / 6,
      NP = 1.08,
      MP = [{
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
      qP = 24,
      yP = 7,
      YP = 4,
      tP = .01,
      lP = 4;

    function sP(ee) {
      let {
        heatmap: Pe,
        scale: Ne,
        fullyOpaqueFrom: xe,
        bounds: Re,
        fitBounds: Le,
        schematic: me,
        controls: he,
        onStepTime: ue,
        onShowAllTime: Xe,
        onTogglePlaying: de,
        getReadout: Ve = null
      } = ee;
      const {
        t: Fe
      } = (0, Je.D)(), {
        clientEscMenuOptions: Se
      } = (0, ve.m)(["clientEscMenuOptions"]), Ze = (0, Me.useRef)(null), Ke = (0, Me.useRef)(null), ze = (0, Me.useRef)(null), We = (0, pe.b)(Ze), [ie, eP] = (0, Me.useState)(!1), [PP, NP] = (0, Me.useState)(!1), [MP, qP] = (0, Me.useState)(!0), yP = (0, Me.useRef)(!1), [YP, lP] = (0, Me.useState)(!1), sP = PP || !MP && YP, [VP, ZP] = (0, Me.useState)(!1), [jP, KP] = (0, Me.useState)(!0), [zP, WP] = (0, Me.useState)(null), kP = Re.min, [DP, JP] = (0, Me.useState)(kP);
      DP[0] === kP[0] && DP[1] === kP[1] && DP[2] === kP[2] || (JP(kP), null !== zP && WP({
        ...zP,
        position: FP(zP.position, FP(DP, SP(kP, -1)))
      }));
      const vP = (0, Me.useMemo)((() => function(ee) {
          return [ee.max[0] - ee.min[0] + 1, ee.max[1] - ee.min[1] + 1, ee.max[2] - ee.min[2] + 1]
        }(Re)), [Re]),
        pP = (0, Me.useMemo)((() => function(ee, Pe) {
          const Ne = [],
            Me = [];
          for (const [qe, ye] of Object.entries(ee.frequencies)) {
            const ee = Number(qe);
            for (const [qe, Ye] of Object.entries(ye)) {
              const ye = Number(qe);
              for (const [qe, te] of Object.entries(Ye)) te <= 0 || (Ne.push(ee - Pe[0], ye - Pe[1], Number(qe) - Pe[2]), Me.push(te))
            }
          }
          return {
            positions: Int32Array.from(Ne),
            values: Float64Array.from(Me),
            count: Me.length
          }
        }(Pe, kP)), [Pe, kP]),
        AP = ge * Se.cameraFOV / 100,
        nP = We.height > 0 ? We.width / We.height : 1,
        UP = (0, Me.useMemo)((() => function(ee, Pe) {
          return {
            min: [ee.min[0] - Pe[0], ee.min[1] - Pe[1], ee.min[2] - Pe[2]],
            max: [ee.max[0] - Pe[0] + 1, ee.max[1] - Pe[1] + 1, ee.max[2] - Pe[2] + 1]
          }
        }(Le, kP)), [Le, kP]),
        wP = HP(UP, nP, AP),
        EP = null !== zP && void 0 !== zP ? zP : wP,
        TP = (0, Me.useRef)({
          fittedView: wP,
          fieldOfView: AP,
          mouseSensitivity: Se.mouseSensitivity,
          canLock: MP
        });
      TP.current = {
        fittedView: wP,
        fieldOfView: AP,
        mouseSensitivity: Se.mouseSensitivity,
        canLock: MP
      };
      const oP = (0, Me.useMemo)((() => {
          if (!sP) return null;
          const ee = (ee, Ne, Me) => {
              var qe, ye, Ye;
              return null !== (qe = null === (ye = Pe.frequencies[ee + kP[0]]) || void 0 === ye || null === (Ye = ye[Ne + kP[1]]) || void 0 === Ye ? void 0 : Ye[Me + kP[2]]) && void 0 !== qe ? qe : 0
            },
            Me = function(ee, Pe, Ne, Me) {
              let qe = 0,
                ye = 1 / 0;
              for (const xe of [0, 1, 2]) {
                if (0 === Pe[xe]) {
                  if (ee[xe] < 0 || ee[xe] > Ne[xe]) return null;
                  continue
                }
                const Me = (0 - ee[xe]) / Pe[xe],
                  Ye = (Ne[xe] - ee[xe]) / Pe[xe];
                qe = Math.max(qe, Math.min(Me, Ye)), ye = Math.min(ye, Math.max(Me, Ye))
              }
              if (qe > ye) return null;
              const Ye = [0, 1, 2].map((Me => Math.min(Ne[Me] - 1, Math.max(0, Math.floor(ee[Me] + Pe[Me] * qe))))),
                te = [0, 1, 2].map((ee => Math.sign(Pe[ee]))),
                le = [0, 1, 2].map((Ne => {
                  if (0 === te[Ne]) return 1 / 0;
                  return ((te[Ne] > 0 ? Ye[Ne] + 1 : Ye[Ne]) - ee[Ne]) / Pe[Ne]
                })),
                se = [0, 1, 2].map((ee => 0 === te[ee] ? 1 / 0 : Math.abs(1 / Pe[ee])));
              let Qe = null;
              for (;;) {
                const ee = Me(Ye[0], Ye[1], Ye[2]);
                if (ee >= 1) return Ye;
                ee > 0 && (Qe = [Ye[0], Ye[1], Ye[2]]);
                const Pe = le[0] < le[1] ? le[0] < le[2] ? 0 : 2 : le[1] < le[2] ? 1 : 2;
                if (le[Pe] > ye) return Qe;
                if (Ye[Pe] += te[Pe], le[Pe] += se[Pe], Ye[Pe] < 0 || Ye[Pe] >= Ne[Pe]) return Qe
              }
            }(EP.position, hP(EP), vP, ((Pe, Me, qe) => (0, Ue.C)(ee(Pe, Me, qe), Ne, xe)));
          return null === Me ? null : {
            x: Me[0] + kP[0],
            y: Me[1] + kP[1],
            z: Me[2] + kP[2],
            value: ee(Me[0], Me[1], Me[2])
          }
        }), [sP, Pe, kP, EP, vP, Ne, xe]),
        {
          keyHandlers: gP
        } = (0, we.f)({
          isEnabled: sP,
          claimedKeyCodes: fe,
          pm: ee => {
            WP((Pe => function(ee, Pe) {
              const Ne = [Math.sin(ee.heading), 0, Math.cos(ee.heading)],
                Me = FP(FP(SP(Ne, Pe.forward), SP(uP(ee.heading), Pe.right)), [0, Pe.up, 0]);
              return {
                ...ee,
                position: FP(ee.position, Me)
              }
            }(null !== Pe && void 0 !== Pe ? Pe : TP.current.fittedView, ee)))
          },
          onZoomChange: ZP
        });
      (0, Me.useEffect)((() => {
        const ee = Ke.current;
        if (!ee) return;
        let Pe;
        try {
          Pe = function(ee, Pe) {
            const Ne = new qe.c(ee, !0, {
                stencil: !1
              }, !0),
              Me = new ye.c(Ne),
              [xe, Re, Le] = Ue.W;
            Me.clearColor = new se.g(xe / 255, Re / 255, Le / 255, 1);
            const me = new Ye.e("Heatmap3DCamera", Qe.k.Zero(), Me);
            me.fov = Pe, me.minZ = .05;
            const he = new te.c("Heatmap3DLight", new Qe.k(.4, 1, -.6), Me);
            he.diffuse = se.d.White(), he.groundColor = se.d.Black(), he.specular = se.d.Black();
            const ue = new le.c("Heatmap3DCellMaterial", Me);
            ue.diffuseColor = new se.d(.4, .4, .4), ue.emissiveColor = new se.d(.62, .62, .62), ue.specularColor = se.d.Black();
            const Xe = He("Heatmap3DCells", {
              size: 1
            }, Me);
            Xe.material = ue, Xe.pU = !1, Xe.rU = !0, Xe.isVisible = !1;
            const de = He("Heatmap3DTranslucentCells", {
              size: 1
            }, Me);
            de.material = ue, de.hasVertexAlpha = !0, de.pU = !1, de.rU = !0, de.isVisible = !1;
            const Ve = new le.c("Heatmap3DSchematicMaterial", Me);
            Ve.diffuseColor = new se.d(.6, .6, .6), Ve.emissiveColor = new se.d(.4, .4, .4), Ve.specularColor = se.d.Black();
            const Fe = He("Heatmap3DSchematicBlocks", {
              size: 1
            }, Me);
            Fe.material = Ve, Fe.pU = !1, Fe.rU = !0, Fe.isVisible = !1;
            const Se = je("Heatmap3DTarget", {
              lines: mP([-.52, -.52, -.52], [.52, .52, .52])
            }, Me);
            return Se.color = new se.d(.06, .14, .23), Se.renderingGroupId = 1, Se.pU = !1, Se.isVisible = !1, {
              engine: Ne,
              AN: Me,
              camera: me,
              cells: Xe,
              translucentCells: de,
              translucent: {
                PL: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Fe,
              targetOutline: Se,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Pe,
              needsRender: !0
            }
          }(ee, TP.current.fieldOfView)
        } catch (Ne) {
          return console.error("Failed to start the 3D heatmap", Ne), void eP(!0)
        }
        return ze.current = Pe, Pe.engine.runRenderLoop((() => {
          const ee = Pe.camera;
          ee.fov !== Pe.targetFieldOfView && (ee.fov += (Pe.targetFieldOfView - ee.fov) * (ee.fov > Pe.targetFieldOfView ? .3 : .2), Math.abs(Pe.targetFieldOfView - ee.fov) < 5e-4 && (ee.fov = Pe.targetFieldOfView), Pe.needsRender = !0), Pe.needsRender && (Pe.AN.render(), Pe.needsRender = !Pe.AN.isReady() || !Pe.engine.areAllEffectsReady())
        })), () => {
          ze.current = null, Pe.engine.dispose()
        }
      }), []), (0, Me.useEffect)((() => {
        const ee = Ke.current;
        if (!ee) return;
        const Pe = () => {
            yP.current = !1, NP(document.pointerLockElement === ee)
          },
          Ne = () => {
            yP.current && (yP.current = !1, qP(!1))
          },
          Me = Pe => {
            const Ne = !TP.current.canLock && document.activeElement === ee && 0 !== (1 & Pe.buttons);
            if (document.pointerLockElement !== ee && !Ne) return;
            const Me = TP.current.mouseSensitivity * Te.d;
            WP((ee => function(ee, Pe, Ne) {
              const Me = 2 * Math.PI;
              return {
                ...ee,
                heading: ((ee.heading + Pe) % Me + Me) % Me,
                pitch: Math.max(-be, Math.min(be, ee.pitch + Ne))
              }
            }(null !== ee && void 0 !== ee ? ee : TP.current.fittedView, Pe.movementX * Me, Pe.movementY * Me)))
          };
        return document.addEventListener("pointerlockchange", Pe), document.addEventListener("pointerlockerror", Ne), document.addEventListener("pointermove", Me), () => {
          document.removeEventListener("pointerlockchange", Pe), document.removeEventListener("pointerlockerror", Ne), document.removeEventListener("pointermove", Me), document.pointerLockElement === ee && (0, Ee.e)()
        }
      }), []), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && 0 !== We.width && 0 !== We.height && (ee.engine.resize(), ee.needsRender = !0)
      }), [We.width, We.height]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && (ee.targetFieldOfView = AP * (VP ? Ge : 1))
      }), [AP, VP]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && function(ee, Pe, Ne, Me) {
          const qe = [],
            ye = [],
            Ye = [],
            te = [];
          for (let le = 0; le < Pe.count; le++) {
            const ee = Pe.values[le],
              se = (0, Ue.C)(ee, Ne, Me);
            if (se <= 0) continue;
            const [Qe, xe, Re] = (0, Ue.v)((0, Ue.M)(ee, Ne)), Le = se >= 1;
            (Le ? qe : Ye).push(Pe.positions[3 * le] + .5, Pe.positions[3 * le + 1] + .5, Pe.positions[3 * le + 2] + .5), (Le ? ye : te).push(Qe / 255, xe / 255, Re / 255, se)
          }
          RP(ee.cells, Float32Array.from(qe), Float32Array.from(ye), ye.length / 4), ee.translucent = {
            PL: Float32Array.from(Ye),
            colours: Float32Array.from(te),
            count: te.length / 4
          }, ee.translucentSortedFrom = null, LP(ee), ee.needsRender = !0
        }(ee, pP, Ne, xe)
      }), [pP, Ne, xe]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && function(ee, Pe) {
          ee.chunkGridOrigin = Pe, ee.chunkGridCentre = null, xP(ee)
        }(ee, Re.min)
      }), [Re]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && function(ee, Pe, Ne) {
          const Me = [],
            qe = [];
          if (null !== Pe) {
            const {
              positions: ee,
              colours: ye,
              count: Ye
            } = Pe.surface;
            for (let Pe = 0; Pe < Ye; Pe++) {
              const Ye = [ee[3 * Pe], ee[3 * Pe + 1], ee[3 * Pe + 2]];
              [0, 1, 2].every((ee => Ye[ee] >= Ne.min[ee] - Ie && Ye[ee] <= Ne.max[ee] + Ie)) && (Me.push(Ye[0] - Ne.min[0] + .5, Ye[1] - Ne.min[1] + .5, Ye[2] - Ne.min[2] + .5), qe.push(ye[3 * Pe] / 255, ye[3 * Pe + 1] / 255, ye[3 * Pe + 2] / 255, 1))
            }
          }
          RP(ee.schematicBlocks, Float32Array.from(Me), Float32Array.from(qe), qe.length / 4), ee.needsRender = !0
        }(ee, me, Re)
      }), [me, Re]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && null !== ee.chunkGrid && (ee.chunkGrid.isVisible = jP, ee.needsRender = !0)
      }), [jP, Re]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && function(ee, Pe, Ne) {
          const {
            camera: Me
          } = ee;
          Me.position.set(Pe.position[0], Pe.position[1], Pe.position[2]), Me.rotation.set(Pe.pitch, Pe.heading, 0);
          const qe = (Oe + 1) * De.d.ix * Math.sqrt(3);
          Me.maxZ = Math.max(qe, Math.hypot(...FP(Pe.position, SP(dP({
            min: [0, 0, 0],
            max: Ne
          }), -1))) + 2 * Math.hypot(...Ne)), xP(ee), LP(ee), ee.needsRender = !0
        }(ee, EP, vP)
      }), [EP, vP]), (0, Me.useEffect)((() => {
        const ee = ze.current;
        null !== ee && (ee.targetOutline.isVisible = null !== oP, null !== oP && ee.targetOutline.position.set(oP.x - kP[0] + .5, oP.y - kP[1] + .5, oP.z - kP[2] + .5), ee.needsRender = !0)
      }), [oP, kP]);
      return (0, oe.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Ze,
        children: [(0, oe.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Ke,
          style: {
            width: `${We.width}px`,
            height: `${We.height}px`
          },
          tabIndex: 0,
          "aria-label": Fe("3D heatmap"),
          onClick: () => {
            const ee = Ke.current;
            if (null === ee) return;
            if (ee.focus({
                preventScroll: !0
              }), PP || !MP) return;
            const Pe = ee.requestPointerLock();
            Pe instanceof Promise ? Pe.catch((ee => {
              ee instanceof DOMException && ("WrongDocumentError" === ee.name || "NotSupportedError" === ee.name) && qP(!1)
            })) : yP.current = !0
          },
          ...gP,
          onKeyDown: ee => {
            if (sP && re.has(ee.code)) return ee.preventDefault(), void(() => {
              const ee = Ke.current;
              null !== ee && document.pointerLockElement === ee ? (0, Ee.e)() : null === ee || void 0 === ee || ee.blur()
            })();
            const Pe = Be[ee.code];
            return sP && void 0 !== Pe ? (ee.preventDefault(), void ue(Pe)) : sP && (0, we.c)("replayPlayPause", ee.code) && !(0, we.c)("Zoom", ee.code) ? (ee.preventDefault(), void(ee.repeat || de())) : sP && ee.code === Ce ? (ee.preventDefault(), void Xe()) : sP && ee.code === ae ? (ee.preventDefault(), void WP(null)) : sP && ee.code === ce ? (ee.preventDefault(), void KP((ee => !ee))) : void gP.onKeyDown(ee)
          },
          onFocus: () => {
            lP(!0)
          },
          onBlur: () => {
            lP(!1), gP.onBlur()
          }
        }), ie && (0, oe.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Fe("3D view isn't available in this browser.")
        }), sP && (0, oe.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, oe.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: EP.position.map(((ee, Pe) => (ee + kP[Pe]).toFixed(2))).join(" ")
        }), jP && (0, oe.jsx)(QP, {
          heading: EP.heading,
          pitch: EP.pitch,
          onViewFrom: ee => {
            const Pe = SP(ee, -1),
              Ne = 0 === Pe[1] ? {
                heading: Math.atan2(Pe[0], Pe[2]),
                pitch: 0
              } : {
                heading: EP.heading,
                pitch: Pe[1] < 0 ? be : -be
              };
            WP(HP(UP, nP, AP, Ne))
          },
          onTurn: (ee, Pe) => {
            WP((Ne => function(ee, Pe, Ne, Me) {
              return XP(ee, Pe, {
                heading: ee.heading + Ne * tP,
                pitch: Math.max(-be, Math.min(be, ee.pitch + Me * tP))
              })
            }(null !== Ne && void 0 !== Ne ? Ne : TP.current.fittedView, dP(UP), ee, Pe)))
          },
          onFlip: () => {
            WP((ee => function(ee, Pe) {
              return XP(ee, Pe, {
                heading: ee.heading + Math.PI,
                pitch: -ee.pitch
              })
            }(null !== ee && void 0 !== ee ? ee : TP.current.fittedView, dP(UP))))
          }
        }), null !== oP && (0, oe.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ve ? Fe("studio:heatmapBlockReadout", {
            x: oP.x,
            y: oP.y,
            z: oP.z,
            count: (0, ke.I)(oP.value)
          }) : Ve(oP.x, oP.y, oP.z, oP.value)
        }), (0, oe.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [he, (0, oe.jsx)(Ae.Z, {
            active: null === zP,
            onClick: () => {
              WP(null)
            },
            children: (0, oe.jsx)(ne.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function QP(ee) {
      let {
        heading: Pe,
        pitch: Ne,
        onViewFrom: qe,
        onTurn: ye,
        onFlip: Ye
      } = ee;
      const {
        t: te
      } = (0, Je.D)(), le = (0, Me.useRef)(null), se = hP({
        heading: Pe,
        pitch: Ne
      }), Qe = uP(Pe), xe = jP(se, Qe), Re = qP + yP + 2, Le = MP.flatMap((ee => [1, -1].map((Pe => {
        const Ne = SP(ee.direction, Pe);
        return {
          ...ee,
          sign: Pe,
          direction: Ne,
          endX: Re + ZP(Ne, Qe) * qP,
          endY: Re - ZP(Ne, xe) * qP,
          depth: ZP(Ne, se)
        }
      })))).sort(((ee, Pe) => Pe.depth - ee.depth));
      return (0, oe.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Re,
        height: 2 * Re,
        "aria-hidden": !0,
        onPointerDown: ee => {
          var Pe, Ne;
          ee.currentTarget.setPointerCapture(ee.pointerId);
          const Me = ee.target,
            qe = Me.getAttribute("data-end");
          le.current = {
            pointerId: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY,
            travel: 0,
            side: null === qe ? null : null !== (Pe = null === (Ne = Le[Number(qe)]) || void 0 === Ne ? void 0 : Ne.direction) && void 0 !== Pe ? Pe : null,
            isOnMiddle: Me.hasAttribute("data-middle")
          }
        },
        onPointerMove: ee => {
          const Pe = le.current;
          if (null === Pe || Pe.pointerId !== ee.pointerId) return;
          const Ne = ee.clientX - Pe.x,
            Me = ee.clientY - Pe.y;
          Pe.x = ee.clientX, Pe.y = ee.clientY, Pe.travel += Math.abs(Ne) + Math.abs(Me), Pe.travel >= lP && ye(Ne, Me)
        },
        onPointerUp: ee => {
          const Pe = le.current;
          le.current = null, null === Pe || Pe.pointerId !== ee.pointerId || Pe.travel >= lP || (null !== Pe.side ? qe(Pe.side) : Pe.isOnMiddle && Ye())
        },
        onPointerCancel: () => {
          le.current = null
        },
        children: [Le.map(((ee, Pe) => {
          const Ne = ee.sign > 0;
          return (0, oe.jsxs)("g", {
            children: [(0, oe.jsx)("line", {
              x1: Re,
              y1: Re,
              x2: ee.endX,
              y2: ee.endY,
              stroke: ee.colour,
              strokeOpacity: Ne ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, oe.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Pe,
              cx: ee.endX,
              cy: ee.endY,
              r: Ne ? yP : yP - 1,
              fill: ee.colour,
              fillOpacity: Ne ? 1 : .3,
              stroke: ee.colour,
              strokeWidth: Ne ? 0 : 1.5,
              children: (0, oe.jsx)("title", {
                children: `${te("View from")} ${Ne?"+":"\u2212"}${ee.name}`
              })
            }), Ne && (0, oe.jsx)("text", {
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
          }, `${Ne?"+":"-"}${ee.name}`)
        })), (0, oe.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Re,
          cy: Re,
          r: YP,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, oe.jsx)("title", {
            children: te("View from the opposite side")
          })
        })]
      })
    }

    function xP(ee) {
      var Pe, Ne, Me;
      const {
        chunkGridOrigin: qe,
        camera: ye
      } = ee;
      if (null === qe) return;
      const Ye = [ye.position.x, ye.position.y, ye.position.z],
        te = [0, 2].map((ee => Math.floor((Ye[ee] + qe[ee]) / De.d.ix))),
        le = ee.chunkGridCentre;
      if (null !== le && le.every(((ee, Pe) => ee === te[Pe]))) return;
      const xe = null === (Pe = null === (Ne = ee.chunkGrid) || void 0 === Ne ? void 0 : Ne.isVisible) || void 0 === Pe || Pe;
      null === (Me = ee.chunkGrid) || void 0 === Me || Me.dispose();
      const [Re, Le] = [0, 2].map(((ee, Pe) => {
        const Ne = [];
        for (let Me = te[Pe] - Oe; Me <= te[Pe] + Oe + 1; Me++) Ne.push(Me * De.d.ix - qe[ee]);
        return Ne
      })), me = -qe[1], he = [];
      for (const se of Le) he.push([new Qe.k(Re[0], me, se), new Qe.k(Re[Re.length - 1], me, se)]);
      for (const se of Re) he.push([new Qe.k(se, me, Le[0]), new Qe.k(se, me, Le[Le.length - 1])]);
      const ue = je("Heatmap3DChunkGrid", {
        lines: he
      }, ee.AN);
      ue.color = new se.d(.45, .6, .78), ue.pU = !1, ue.isVisible = xe, ee.chunkGrid = ue, ee.chunkGridCentre = te, ee.needsRender = !0
    }

    function RP(ee, Pe, Ne, Me) {
      ee.IU("matrix", function(ee, Pe) {
        const Ne = new Float32Array(16 * Pe);
        for (let Me = 0; Me < Pe; Me++) {
          const Pe = 16 * Me;
          Ne[Pe] = 1, Ne[Pe + 5] = 1, Ne[Pe + 10] = 1, Ne[Pe + 12] = ee[3 * Me], Ne[Pe + 13] = ee[3 * Me + 1], Ne[Pe + 14] = ee[3 * Me + 2], Ne[Pe + 15] = 1
        }
        return Ne
      }(Pe, Me), 16, !0), ee.IU("color", Ne, 4, !0), ee.isVisible = Me > 0
    }

    function LP(ee) {
      const {
        camera: Pe,
        translucent: Ne
      } = ee, Me = [Pe.position.x, Pe.position.y, Pe.position.z], qe = ee.translucentSortedFrom;
      if (null !== qe && Math.hypot(Me[0] - qe[0], Me[1] - qe[1], Me[2] - qe[2]) < ie) return;
      ee.translucentSortedFrom = Me;
      const ye = new Float64Array(Ne.count),
        Ye = new Uint32Array(Ne.count);
      for (let se = 0; se < Ne.count; se++) {
        const ee = Ne.PL[3 * se] - Me[0],
          Pe = Ne.PL[3 * se + 1] - Me[1],
          qe = Ne.PL[3 * se + 2] - Me[2];
        ye[se] = ee * ee + Pe * Pe + qe * qe, Ye[se] = se
      }
      Ye.sort(((ee, Pe) => ye[Pe] - ye[ee]));
      const te = new Float32Array(3 * Ne.count),
        le = new Float32Array(4 * Ne.count);
      Ye.forEach(((ee, Pe) => {
        te.set(Ne.PL.subarray(3 * ee, 3 * ee + 3), 3 * Pe), le.set(Ne.colours.subarray(4 * ee, 4 * ee + 4), 4 * Pe)
      })), RP(ee.translucentCells, te, le, Ne.count), ee.needsRender = !0
    }

    function mP(ee, Pe) {
      const Ne = (Ne, Me, qe) => new Qe.k(0 === Ne ? ee[0] : Pe[0], 0 === Me ? ee[1] : Pe[1], 0 === qe ? ee[2] : Pe[2]),
        Me = [];
      for (const qe of [0, 1])
        for (const ee of [0, 1]) Me.push([Ne(0, qe, ee), Ne(1, qe, ee)], [Ne(qe, 0, ee), Ne(qe, 1, ee)], [Ne(qe, ee, 0), Ne(qe, ee, 1)]);
      return Me
    }

    function hP(ee) {
      return [Math.sin(ee.heading) * Math.cos(ee.pitch), -Math.sin(ee.pitch), Math.cos(ee.heading) * Math.cos(ee.pitch)]
    }

    function uP(ee) {
      return [Math.cos(ee), 0, -Math.sin(ee)]
    }

    function HP(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: eP,
        pitch: PP
      };
      const qe = [ee.max[0] - ee.min[0], ee.max[1] - ee.min[1], ee.max[2] - ee.min[2]],
        ye = hP(Me),
        Ye = uP(Me.heading),
        te = jP(ye, Ye),
        le = Math.tan(Ne / 2),
        se = le * Pe;
      let Qe = 1;
      for (const xe of [-qe[0] / 2, qe[0] / 2])
        for (const ee of [-qe[1] / 2, qe[1] / 2])
          for (const Pe of [-qe[2] / 2, qe[2] / 2]) {
            const Ne = [xe, ee, Pe],
              Me = ZP(Ne, ye);
            Qe = Math.max(Qe, Math.abs(ZP(Ne, Ye)) / se - Me, Math.abs(ZP(Ne, te)) / le - Me)
          }
      return {
        position: FP([ee.min[0] + qe[0] / 2, ee.min[1] + qe[1] / 2, ee.min[2] + qe[2] / 2], SP(ye, -Qe * NP)),
        heading: Me.heading,
        pitch: Me.pitch
      }
    }

    function XP(ee, Pe, Ne) {
      const Me = VP(ee),
        qe = VP(Ne),
        ye = FP(ee.position, SP(Pe, -1)),
        Ye = [0, 1, 2].reduce(((ee, Pe) => FP(ee, SP(qe[Pe], ZP(ye, Me[Pe])))), [0, 0, 0]);
      return {
        position: FP(Pe, Ye),
        heading: Ne.heading,
        pitch: Ne.pitch
      }
    }

    function dP(ee) {
      return SP(FP(ee.min, ee.max), .5)
    }

    function VP(ee) {
      const Pe = hP(ee),
        Ne = uP(ee.heading);
      return [Pe, Ne, jP(Pe, Ne)]
    }

    function FP(ee, Pe) {
      return [ee[0] + Pe[0], ee[1] + Pe[1], ee[2] + Pe[2]]
    }

    function SP(ee, Pe) {
      return [ee[0] * Pe, ee[1] * Pe, ee[2] * Pe]
    }

    function ZP(ee, Pe) {
      return ee[0] * Pe[0] + ee[1] * Pe[1] + ee[2] * Pe[2]
    }

    function jP(ee, Pe) {
      return [ee[1] * Pe[2] - ee[2] * Pe[1], ee[2] * Pe[0] - ee[0] * Pe[2], ee[0] * Pe[1] - ee[1] * Pe[0]]
    }
  },
  42040: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => le,
      D: () => Qe,
      c: () => Me,
      d: () => qe,
      h: () => Re,
      j: () => xe,
      n: () => te,
      r: () => me,
      u: () => he,
      x: () => se
    });
    const Me = Math.PI / 2 - .001,
      qe = .0066 * Math.PI / 180,
      ye = 2 * Math.PI,
      Ye = 1e-9;

    function te(ee, Pe) {
      Pe.heading = ee.heading, Pe.pitch = ee.pitch
    }

    function le(ee, Pe) {
      const Ne = Pe - ee;
      return Ne - ye * Math.floor((Ne + Math.PI) / ye)
    }

    function se(ee) {
      if (!Number.isFinite(ee)) return ee;
      const Pe = ee - ye * Math.floor(ee / ye);
      return Pe < ye ? Pe : 0
    }

    function Qe(ee, Pe) {
      return ee + le(ee, Pe)
    }

    function xe(ee) {
      return Math.max(-Me, Math.min(Me, ee))
    }

    function Re(ee, Pe, Ne) {
      const Me = Math.cos(Pe);
      return Ne[0] = Me * Math.sin(ee), Ne[1] = -Math.sin(Pe), Ne[2] = Me * Math.cos(ee), Ne
    }

    function Le(ee, Pe, Ne, Me) {
      const qe = Math.sqrt(ee * ee + Ne * Ne);
      return qe < Ye && Math.abs(Pe) < Ye || (qe >= Ye && (Me.heading = Math.atan2(ee, Ne)), Me.pitch = xe(Math.atan2(-Pe, qe) + 0)), Me
    }

    function me(ee, Pe) {
      return Le(ee[0], ee[1], ee[2], Pe)
    }

    function he(ee, Pe, Ne) {
      return Le(Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2], Ne)
    }
  },
  43584: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(4223),
      qe = Ne(4231);

    function ye() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Ye() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
      (0, qe.t)(Me.g.PointerLock, Me.i.Releasing, 0, 0, 0), ee()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);