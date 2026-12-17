export const id = 334;
export const ids = [334];
export const modules = {
  43363: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => wj
    });
    eU(9750);
    var nU = eU(70),
      FU = eU(43370),
      OU = eU(43657),
      pU = eU(43796),
      KU = eU(43845),
      TU = eU(43856),
      wU = eU(43960),
      qU = eU(43966),
      uU = eU(43547),
      AU = eU(43614),
      lU = eU(43974),
      JU = eU(43990),
      WU = eU(44015);

    function aU(UU) {
      let jU = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const eU = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        nU = [],
        FU = UU.width || UU.size || 1,
        OU = UU.height || UU.size || 1,
        pU = UU.depth || UU.size || 1,
        KU = UU.wrap || !1;
      let TU = void 0 === UU.topBaseAt ? 1 : UU.topBaseAt,
        wU = void 0 === UU.bottomBaseAt ? 0 : UU.bottomBaseAt;
      TU = (TU + 4) % 4, wU = (wU + 4) % 4;
      let qU = [2, 0, 3, 1][TU],
        lU = [2, 0, 1, 3][wU],
        aU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (KU) {
        jU = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], aU = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let UU = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          eU = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const nU = [17, 18, 19, 16],
          FU = [22, 23, 20, 21];
        for (; qU > 0;) UU.unshift(UU.pop()), nU.unshift(nU.pop()), qU--;
        for (; lU > 0;) eU.unshift(eU.pop()), FU.unshift(FU.pop()), lU--;
        UU = UU.flat(), eU = eU.flat(), aU = aU.concat(UU).concat(eU), jU.push(nU[0], nU[2], nU[3], nU[0], nU[1], nU[2]), jU.push(FU[0], FU[2], FU[3], FU[0], FU[1], FU[2])
      }
      const zU = [FU / 2, OU / 2, pU / 2],
        fU = aU.reduce(((UU, jU, eU) => UU.concat(jU * zU[eU % 3])), []),
        tU = 0 === UU.sideOrientation ? 0 : UU.sideOrientation || JU.e.DEFAULTSIDE,
        HU = UU.faceUV || new Array(6),
        DU = UU.faceColors,
        RU = [];
      for (let JU = 0; JU < 6; JU++) void 0 === HU[JU] && (HU[JU] = new uU.t(0, 0, 1, 1)), DU && void 0 === DU[JU] && (DU[JU] = new AU.g(1, 1, 1, 1));
      for (let uU = 0; uU < 6; uU++)
        if (nU.push(HU[uU].z, WU.c ? 1 - HU[uU].w : HU[uU].w), nU.push(HU[uU].x, WU.c ? 1 - HU[uU].w : HU[uU].w), nU.push(HU[uU].x, WU.c ? 1 - HU[uU].y : HU[uU].y), nU.push(HU[uU].z, WU.c ? 1 - HU[uU].y : HU[uU].y), DU)
          for (let UU = 0; UU < 4; UU++) RU.push(DU[uU].r, DU[uU].g, DU[uU].b, DU[uU].a);
      JU.e._ComputeSides(tU, fU, jU, eU, nU, UU.frontUVs, UU.backUVs);
      const LU = new JU.e;
      if (LU.indices = jU, LU.positions = fU, LU.normals = eU, LU.uvs = nU, DU) {
        const UU = tU === JU.e.DOUBLESIDE ? RU.concat(RU) : RU;
        LU.colors = UU
      }
      return LU
    }

    function zU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = new lU.c(UU, eU);
      jU.sideOrientation = lU.c._GetDefaultSideOrientation(jU.sideOrientation), nU._originalBuilderSideOrientation = jU.sideOrientation;
      return aU(jU).applyToMesh(nU, jU.updatable), nU
    }
    let fU = !1;
    fU || (fU = !0, JU.e.CreateBox = aU, lU.c.CreateBox = function(UU, jU) {
      return zU(UU, {
        size: jU,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var tU = eU(44027),
      HU = eU(43723),
      DU = eU(43397);

    function RU(UU) {
      const jU = [],
        eU = [],
        nU = UU.lines,
        FU = UU.colors,
        OU = [];
      let pU = 0;
      for (let TU = 0; TU < nU.length; TU++) {
        const UU = nU[TU];
        for (let nU = 0; nU < UU.length; nU++) {
          const {
            x: KU,
            y: wU,
            z: qU
          } = UU[nU];
          if (eU.push(KU, wU, qU), FU) {
            const UU = FU[TU],
              {
                r: jU,
                g: eU,
                b: pU,
                a: KU
              } = UU[nU];
            OU.push(jU, eU, pU, KU)
          }
          nU > 0 && (jU.push(pU - 1), jU.push(pU)), pU++
        }
      }
      const KU = new JU.e;
      return KU.indices = jU, KU.positions = eU, FU && (KU.colors = OU), KU
    }

    function LU(UU) {
      const jU = UU.dashSize || 3,
        eU = UU.gapSize || 1,
        nU = UU.dashNb || 200,
        FU = UU.points,
        OU = [],
        pU = [],
        KU = uU.s.Zero();
      let TU, wU, qU, AU = 0,
        lU = 0;
      for (qU = 0; qU < FU.length - 1; qU++) FU[qU + 1].subtractToRef(FU[qU], KU), AU += KU.length();
      const WU = AU / nU,
        aU = jU * WU / (jU + eU);
      for (qU = 0; qU < FU.length - 1; qU++) {
        FU[qU + 1].subtractToRef(FU[qU], KU), TU = Math.floor(KU.length() / WU), KU.normalize();
        for (let UU = 0; UU < TU; UU++) wU = WU * UU, OU.push(FU[qU].x + wU * KU.x, FU[qU].y + wU * KU.y, FU[qU].z + wU * KU.z), OU.push(FU[qU].x + (wU + aU) * KU.x, FU[qU].y + (wU + aU) * KU.y, FU[qU].z + (wU + aU) * KU.z), pU.push(lU, lU + 1), lU += 2
      }
      const zU = new JU.e;
      return zU.positions = OU, zU.indices = pU, zU
    }

    function SU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = jU.instance,
        FU = jU.lines,
        OU = jU.colors;
      if (nU) {
        const UU = nU.getVerticesData(HU.l.PositionKind);
        let jU, eU;
        OU && (jU = nU.getVerticesData(HU.l.ColorKind));
        let pU = 0,
          KU = 0;
        for (let nU = 0; nU < FU.length; nU++) {
          const TU = FU[nU];
          for (let FU = 0; FU < TU.length; FU++) UU[pU] = TU[FU].x, UU[pU + 1] = TU[FU].y, UU[pU + 2] = TU[FU].z, OU && jU && (eU = OU[nU], jU[KU] = eU[FU].r, jU[KU + 1] = eU[FU].g, jU[KU + 2] = eU[FU].b, jU[KU + 3] = eU[FU].a, KU += 4), pU += 3
        }
        return nU.updateVerticesData(HU.l.PositionKind, UU, !1, !1), OU && jU && nU.updateVerticesData(HU.l.ColorKind, jU, !1, !1), nU.refreshBoundingInfo(), nU
      }
      const pU = !!OU,
        KU = new tU.b(UU, eU, null, void 0, void 0, pU, jU.useVertexAlpha, jU.material);
      return RU(jU).applyToMesh(KU, jU.updatable), KU
    }

    function cU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = jU.colors ? [jU.colors] : null;
      return SU(UU, {
        lines: [jU.points],
        updatable: jU.updatable,
        instance: jU.instance,
        colors: nU,
        useVertexAlpha: jU.useVertexAlpha,
        material: jU.material
      }, eU)
    }

    function NU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = jU.points,
        FU = jU.instance,
        OU = jU.gapSize || 1,
        pU = jU.dashSize || 3;
      if (FU) {
        const UU = UU => {
          const jU = uU.s.Zero(),
            eU = UU.length / 6;
          let OU, pU, KU, TU, wU = 0,
            qU = 0;
          for (KU = 0; KU < nU.length - 1; KU++) nU[KU + 1].subtractToRef(nU[KU], jU), wU += jU.length();
          const AU = wU / eU,
            lU = FU._creationDataStorage.dashSize,
            JU = lU * AU / (lU + FU._creationDataStorage.gapSize);
          for (KU = 0; KU < nU.length - 1; KU++)
            for (nU[KU + 1].subtractToRef(nU[KU], jU), OU = Math.floor(jU.length() / AU), jU.normalize(), TU = 0; TU < OU && qU < UU.length;) pU = AU * TU, UU[qU] = nU[KU].x + pU * jU.x, UU[qU + 1] = nU[KU].y + pU * jU.y, UU[qU + 2] = nU[KU].z + pU * jU.z, UU[qU + 3] = nU[KU].x + (pU + JU) * jU.x, UU[qU + 4] = nU[KU].y + (pU + JU) * jU.y, UU[qU + 5] = nU[KU].z + (pU + JU) * jU.z, qU += 6, TU++;
          for (; qU < UU.length;) UU[qU] = nU[KU].x, UU[qU + 1] = nU[KU].y, UU[qU + 2] = nU[KU].z, qU += 3
        };
        return (jU.dashNb || jU.dashSize || jU.gapSize || jU.useVertexAlpha || jU.material) && DU.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), FU.updateMeshPositions(UU, !1), FU
      }
      const KU = new tU.b(UU, eU, null, void 0, void 0, void 0, jU.useVertexAlpha, jU.material);
      return LU(jU).applyToMesh(KU, jU.updatable), KU._creationDataStorage = new lU.e, KU._creationDataStorage.dashSize = pU, KU._creationDataStorage.gapSize = OU, KU
    }
    let XU = !1;
    XU || (XU = !0, JU.e.CreateLineSystem = RU, JU.e.CreateDashedLines = LU, lU.c.CreateLines = function(UU, jU) {
      return cU(UU, {
        points: jU,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, lU.c.CreateDashedLines = function(UU, jU, eU, nU, FU) {
      return NU(UU, {
        points: jU,
        dashSize: eU,
        gapSize: nU,
        dashNb: FU,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    eU(44035);
    var oU = eU(448),
      EU = eU(938),
      BU = eU(1527),
      ZU = eU(15),
      rU = eU(5792),
      YU = eU(1979),
      IU = eU(1899),
      GU = eU(9747),
      hU = eU(9753),
      VU = eU(44042),
      yU = eU(42491),
      iU = eU(1435);
    const gU = 1.2,
      QU = .2,
      CU = new Set(["Escape", "KeyG"]),
      mU = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      kU = "ArrowUp",
      sU = new Set([...Object.keys(mU), kU, "ArrowDown"]),
      bU = 32,
      MU = 1,
      xU = 10,
      vU = "F4",
      PU = "Period",
      dU = Math.PI / 2 - .001,
      Uj = Math.PI / 6,
      jj = Math.PI / 6,
      ej = 1.08,
      nj = [{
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
      Fj = 24,
      Oj = 7,
      pj = 4,
      Kj = .01,
      Tj = 4;

    function wj(UU) {
      let {
        heatmap: jU,
        scale: eU,
        fullyOpaqueFrom: uU,
        bounds: AU,
        fitBounds: lU,
        schematic: JU,
        controls: WU,
        onStepTime: aU,
        onShowAllTime: fU,
        onTogglePlaying: tU,
        getReadout: HU = null
      } = UU;
      const {
        t: DU
      } = (0, BU.P)(), {
        clientEscMenuOptions: RU
      } = (0, ZU.p)(["clientEscMenuOptions"]), LU = (0, nU.useRef)(null), cU = (0, nU.useRef)(null), NU = (0, nU.useRef)(null), XU = (0, rU.e)(LU), [MU, Uj] = (0, nU.useState)(!1), [jj, ej] = (0, nU.useState)(!1), [nj, Fj] = (0, nU.useState)(!0), Oj = (0, nU.useRef)(!1), [pj, Tj] = (0, nU.useState)(!1), wj = jj || !nj && pj, [Hj, Lj] = (0, nU.useState)(!1), [Sj, cj] = (0, nU.useState)(!0), [Nj, Xj] = (0, nU.useState)(null), oj = AU.min, [Ej, Bj] = (0, nU.useState)(oj);
      Ej[0] === oj[0] && Ej[1] === oj[1] && Ej[2] === oj[2] || (Bj(oj), null !== Nj && Xj({
        ...Nj,
        position: Dj(Nj.position, Dj(Ej, Rj(oj, -1)))
      }));
      const Zj = (0, nU.useMemo)((() => function(UU) {
          return [UU.max[0] - UU.min[0] + 1, UU.max[1] - UU.min[1] + 1, UU.max[2] - UU.min[2] + 1]
        }(AU)), [AU]),
        rj = (0, nU.useMemo)((() => function(UU, jU) {
          const eU = [],
            nU = [];
          for (const [FU, OU] of Object.entries(UU.frequencies)) {
            const UU = Number(FU);
            for (const [FU, pU] of Object.entries(OU)) {
              const OU = Number(FU);
              for (const [FU, KU] of Object.entries(pU)) KU <= 0 || (eU.push(UU - jU[0], OU - jU[1], Number(FU) - jU[2]), nU.push(KU))
            }
          }
          return {
            positions: Int32Array.from(eU),
            values: Float64Array.from(nU),
            count: nU.length
          }
        }(jU, oj)), [jU, oj]),
        Yj = gU * RU.cameraFOV / 100,
        Ij = XU.height > 0 ? XU.width / XU.height : 1,
        Gj = (0, nU.useMemo)((() => function(UU, jU) {
          return {
            min: [UU.min[0] - jU[0], UU.min[1] - jU[1], UU.min[2] - jU[2]],
            max: [UU.max[0] - jU[0] + 1, UU.max[1] - jU[1] + 1, UU.max[2] - jU[2] + 1]
          }
        }(lU, oj)), [lU, oj]),
        hj = zj(Gj, Ij, Yj),
        Vj = null !== Nj && void 0 !== Nj ? Nj : hj,
        yj = (0, nU.useRef)({
          fittedView: hj,
          fieldOfView: Yj,
          mouseSensitivity: RU.mouseSensitivity,
          canLock: nj
        });
      yj.current = {
        fittedView: hj,
        fieldOfView: Yj,
        mouseSensitivity: RU.mouseSensitivity,
        canLock: nj
      };
      const ij = (0, nU.useMemo)((() => {
          if (!wj) return null;
          const UU = (UU, eU, nU) => {
              var FU, OU, pU;
              return null !== (FU = null === (OU = jU.frequencies[UU + oj[0]]) || void 0 === OU || null === (pU = OU[eU + oj[1]]) || void 0 === pU ? void 0 : pU[nU + oj[2]]) && void 0 !== FU ? FU : 0
            },
            nU = function(UU, jU, eU, nU) {
              let FU = 0,
                OU = 1 / 0;
              for (const uU of [0, 1, 2]) {
                if (0 === jU[uU]) {
                  if (UU[uU] < 0 || UU[uU] > eU[uU]) return null;
                  continue
                }
                const nU = (0 - UU[uU]) / jU[uU],
                  pU = (eU[uU] - UU[uU]) / jU[uU];
                FU = Math.max(FU, Math.min(nU, pU)), OU = Math.min(OU, Math.max(nU, pU))
              }
              if (FU > OU) return null;
              const pU = [0, 1, 2].map((nU => Math.min(eU[nU] - 1, Math.max(0, Math.floor(UU[nU] + jU[nU] * FU))))),
                KU = [0, 1, 2].map((UU => Math.sign(jU[UU]))),
                TU = [0, 1, 2].map((eU => {
                  if (0 === KU[eU]) return 1 / 0;
                  return ((KU[eU] > 0 ? pU[eU] + 1 : pU[eU]) - UU[eU]) / jU[eU]
                })),
                wU = [0, 1, 2].map((UU => 0 === KU[UU] ? 1 / 0 : Math.abs(1 / jU[UU])));
              let qU = null;
              for (;;) {
                const UU = nU(pU[0], pU[1], pU[2]);
                if (UU >= 1) return pU;
                UU > 0 && (qU = [pU[0], pU[1], pU[2]]);
                const jU = TU[0] < TU[1] ? TU[0] < TU[2] ? 0 : 2 : TU[1] < TU[2] ? 1 : 2;
                if (TU[jU] > OU) return qU;
                if (pU[jU] += KU[jU], TU[jU] += wU[jU], pU[jU] < 0 || pU[jU] >= eU[jU]) return qU
              }
            }(Vj.position, Wj(Vj), Zj, ((jU, nU, FU) => (0, GU.y)(UU(jU, nU, FU), eU, uU)));
          return null === nU ? null : {
            x: nU[0] + oj[0],
            y: nU[1] + oj[1],
            z: nU[2] + oj[2],
            value: UU(nU[0], nU[1], nU[2])
          }
        }), [wj, jU, oj, Vj, Zj, eU, uU]),
        {
          keyHandlers: gj
        } = (0, hU.g)({
          isEnabled: wj,
          claimedKeyCodes: sU,
          zJ: UU => {
            Xj((jU => function(UU, jU) {
              const eU = [Math.sin(UU.heading), 0, Math.cos(UU.heading)],
                nU = Dj(Dj(Rj(eU, jU.forward), Rj(aj(UU.heading), jU.right)), [0, jU.up, 0]);
              return {
                ...UU,
                position: Dj(UU.position, nU)
              }
            }(null !== jU && void 0 !== jU ? jU : yj.current.fittedView, UU)))
          },
          onZoomChange: Lj
        });
      (0, nU.useEffect)((() => {
        const UU = cU.current;
        if (!UU) return;
        let jU;
        try {
          jU = function(UU, jU) {
            const eU = new FU.b(UU, !0, {
                stencil: !1
              }, !0),
              nU = new OU.c(eU),
              [uU, AU, lU] = GU.S;
            nU.clearColor = new wU.e(uU / 255, AU / 255, lU / 255, 1);
            const JU = new pU.d("Heatmap3DCamera", qU.h.Zero(), nU);
            JU.fov = jU, JU.minZ = .05;
            const WU = new KU.b("Heatmap3DLight", new qU.h(.4, 1, -.6), nU);
            WU.diffuse = wU.c.White(), WU.groundColor = wU.c.Black(), WU.specular = wU.c.Black();
            const aU = new TU.d("Heatmap3DCellMaterial", nU);
            aU.diffuseColor = new wU.c(.4, .4, .4), aU.emissiveColor = new wU.c(.62, .62, .62), aU.specularColor = wU.c.Black();
            const fU = zU("Heatmap3DCells", {
              size: 1
            }, nU);
            fU.material = aU, fU.xG = !1, fU.vG = !0, fU.isVisible = !1;
            const tU = zU("Heatmap3DTranslucentCells", {
              size: 1
            }, nU);
            tU.material = aU, tU.hasVertexAlpha = !0, tU.xG = !1, tU.vG = !0, tU.isVisible = !1;
            const HU = new TU.d("Heatmap3DSchematicMaterial", nU);
            HU.diffuseColor = new wU.c(.6, .6, .6), HU.emissiveColor = new wU.c(.4, .4, .4), HU.specularColor = wU.c.Black();
            const DU = zU("Heatmap3DSchematicBlocks", {
              size: 1
            }, nU);
            DU.material = HU, DU.xG = !1, DU.vG = !0, DU.isVisible = !1;
            const RU = SU("Heatmap3DTarget", {
              lines: Jj([-.52, -.52, -.52], [.52, .52, .52])
            }, nU);
            return RU.color = new wU.c(.06, .14, .23), RU.renderingGroupId = 1, RU.xG = !1, RU.isVisible = !1, {
              engine: eU,
              OF: nU,
              camera: JU,
              cells: fU,
              translucentCells: tU,
              translucent: {
                QA: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: DU,
              targetOutline: RU,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: jU,
              needsRender: !0
            }
          }(UU, yj.current.fieldOfView)
        } catch (eU) {
          return console.error("Failed to start the 3D heatmap", eU), void Uj(!0)
        }
        return NU.current = jU, jU.engine.runRenderLoop((() => {
          const UU = jU.camera;
          UU.fov !== jU.targetFieldOfView && (UU.fov += (jU.targetFieldOfView - UU.fov) * (UU.fov > jU.targetFieldOfView ? .3 : .2), Math.abs(jU.targetFieldOfView - UU.fov) < 5e-4 && (UU.fov = jU.targetFieldOfView), jU.needsRender = !0), jU.needsRender && (jU.OF.render(), jU.needsRender = !jU.OF.isReady() || !jU.engine.areAllEffectsReady())
        })), () => {
          NU.current = null, jU.engine.dispose()
        }
      }), []), (0, nU.useEffect)((() => {
        const UU = cU.current;
        if (!UU) return;
        const jU = () => {
            Oj.current = !1, ej(document.pointerLockElement === UU)
          },
          eU = () => {
            Oj.current && (Oj.current = !1, Fj(!1))
          },
          nU = jU => {
            const eU = !yj.current.canLock && document.activeElement === UU && 0 !== (1 & jU.buttons);
            if (document.pointerLockElement !== UU && !eU) return;
            const nU = yj.current.mouseSensitivity * yU.i;
            Xj((UU => function(UU, jU, eU) {
              const nU = 2 * Math.PI;
              return {
                ...UU,
                heading: ((UU.heading + jU) % nU + nU) % nU,
                pitch: Math.max(-dU, Math.min(dU, UU.pitch + eU))
              }
            }(null !== UU && void 0 !== UU ? UU : yj.current.fittedView, jU.movementX * nU, jU.movementY * nU)))
          };
        return document.addEventListener("pointerlockchange", jU), document.addEventListener("pointerlockerror", eU), document.addEventListener("pointermove", nU), () => {
          document.removeEventListener("pointerlockchange", jU), document.removeEventListener("pointerlockerror", eU), document.removeEventListener("pointermove", nU), document.pointerLockElement === UU && (0, VU.d)()
        }
      }), []), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && 0 !== XU.width && 0 !== XU.height && (UU.engine.resize(), UU.needsRender = !0)
      }), [XU.width, XU.height]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && (UU.targetFieldOfView = Yj * (Hj ? QU : 1))
      }), [Yj, Hj]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && function(UU, jU, eU, nU) {
          const FU = [],
            OU = [],
            pU = [],
            KU = [];
          for (let TU = 0; TU < jU.count; TU++) {
            const UU = jU.values[TU],
              wU = (0, GU.y)(UU, eU, nU);
            if (wU <= 0) continue;
            const [qU, uU, AU] = (0, GU.s)((0, GU.H)(UU, eU)), lU = wU >= 1;
            (lU ? FU : pU).push(jU.positions[3 * TU] + .5, jU.positions[3 * TU + 1] + .5, jU.positions[3 * TU + 2] + .5), (lU ? OU : KU).push(qU / 255, uU / 255, AU / 255, wU)
          }
          Aj(UU.cells, Float32Array.from(FU), Float32Array.from(OU), OU.length / 4), UU.translucent = {
            QA: Float32Array.from(pU),
            colours: Float32Array.from(KU),
            count: KU.length / 4
          }, UU.translucentSortedFrom = null, lj(UU), UU.needsRender = !0
        }(UU, rj, eU, uU)
      }), [rj, eU, uU]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && function(UU, jU) {
          UU.chunkGridOrigin = jU, UU.chunkGridCentre = null, uj(UU)
        }(UU, AU.min)
      }), [AU]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && function(UU, jU, eU) {
          const nU = [],
            FU = [];
          if (null !== jU) {
            const {
              positions: UU,
              colours: OU,
              count: pU
            } = jU.surface;
            for (let jU = 0; jU < pU; jU++) {
              const pU = [UU[3 * jU], UU[3 * jU + 1], UU[3 * jU + 2]];
              [0, 1, 2].every((UU => pU[UU] >= eU.min[UU] - bU && pU[UU] <= eU.max[UU] + bU)) && (nU.push(pU[0] - eU.min[0] + .5, pU[1] - eU.min[1] + .5, pU[2] - eU.min[2] + .5), FU.push(OU[3 * jU] / 255, OU[3 * jU + 1] / 255, OU[3 * jU + 2] / 255, 1))
            }
          }
          Aj(UU.schematicBlocks, Float32Array.from(nU), Float32Array.from(FU), FU.length / 4), UU.needsRender = !0
        }(UU, JU, AU)
      }), [JU, AU]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && null !== UU.chunkGrid && (UU.chunkGrid.isVisible = Sj, UU.needsRender = !0)
      }), [Sj, AU]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && function(UU, jU, eU) {
          const {
            camera: nU
          } = UU;
          nU.position.set(jU.position[0], jU.position[1], jU.position[2]), nU.rotation.set(jU.pitch, jU.heading, 0);
          const FU = (xU + 1) * EU.g.ou * Math.sqrt(3);
          nU.maxZ = Math.max(FU, Math.hypot(...Dj(jU.position, Rj(tj({
            min: [0, 0, 0],
            max: eU
          }), -1))) + 2 * Math.hypot(...eU)), uj(UU), lj(UU), UU.needsRender = !0
        }(UU, Vj, Zj)
      }), [Vj, Zj]), (0, nU.useEffect)((() => {
        const UU = NU.current;
        null !== UU && (UU.targetOutline.isVisible = null !== ij, null !== ij && UU.targetOutline.position.set(ij.x - oj[0] + .5, ij.y - oj[1] + .5, ij.z - oj[2] + .5), UU.needsRender = !0)
      }), [ij, oj]);
      return (0, iU.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: LU,
        children: [(0, iU.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: cU,
          style: {
            width: `${XU.width}px`,
            height: `${XU.height}px`
          },
          tabIndex: 0,
          "aria-label": DU("3D heatmap"),
          onClick: () => {
            const UU = cU.current;
            if (null === UU) return;
            if (UU.focus({
                preventScroll: !0
              }), jj || !nj) return;
            const jU = UU.requestPointerLock();
            jU instanceof Promise ? jU.catch((UU => {
              UU instanceof DOMException && ("WrongDocumentError" === UU.name || "NotSupportedError" === UU.name) && Fj(!1)
            })) : Oj.current = !0
          },
          ...gj,
          onKeyDown: UU => {
            if (wj && CU.has(UU.code)) return UU.preventDefault(), void(() => {
              const UU = cU.current;
              null !== UU && document.pointerLockElement === UU ? (0, VU.d)() : null === UU || void 0 === UU || UU.blur()
            })();
            const jU = mU[UU.code];
            return wj && void 0 !== jU ? (UU.preventDefault(), void aU(jU)) : wj && (0, hU.c)("replayPlayPause", UU.code) && !(0, hU.c)("Zoom", UU.code) ? (UU.preventDefault(), void(UU.repeat || tU())) : wj && UU.code === kU ? (UU.preventDefault(), void fU()) : wj && UU.code === PU ? (UU.preventDefault(), void Xj(null)) : wj && UU.code === vU ? (UU.preventDefault(), void cj((UU => !UU))) : void gj.onKeyDown(UU)
          },
          onFocus: () => {
            Tj(!0)
          },
          onBlur: () => {
            Tj(!1), gj.onBlur()
          }
        }), MU && (0, iU.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: DU("3D view isn't available in this browser.")
        }), wj && (0, iU.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, iU.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Vj.position.map(((UU, jU) => (UU + oj[jU]).toFixed(2))).join(" ")
        }), Sj && (0, iU.jsx)(qj, {
          heading: Vj.heading,
          pitch: Vj.pitch,
          onViewFrom: UU => {
            const jU = Rj(UU, -1),
              eU = 0 === jU[1] ? {
                heading: Math.atan2(jU[0], jU[2]),
                pitch: 0
              } : {
                heading: Vj.heading,
                pitch: jU[1] < 0 ? dU : -dU
              };
            Xj(zj(Gj, Ij, Yj, eU))
          },
          onTurn: (UU, jU) => {
            Xj((eU => function(UU, jU, eU, nU) {
              return fj(UU, jU, {
                heading: UU.heading + eU * Kj,
                pitch: Math.max(-dU, Math.min(dU, UU.pitch + nU * Kj))
              })
            }(null !== eU && void 0 !== eU ? eU : yj.current.fittedView, tj(Gj), UU, jU)))
          },
          onFlip: () => {
            Xj((UU => function(UU, jU) {
              return fj(UU, jU, {
                heading: UU.heading + Math.PI,
                pitch: -UU.pitch
              })
            }(null !== UU && void 0 !== UU ? UU : yj.current.fittedView, tj(Gj))))
          }
        }), null !== ij && (0, iU.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === HU ? DU("studio:heatmapBlockReadout", {
            x: ij.x,
            y: ij.y,
            z: ij.z,
            count: (0, oU.H)(ij.value)
          }) : HU(ij.x, ij.y, ij.z, ij.value)
        }), (0, iU.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [WU, (0, iU.jsx)(YU.Z, {
            active: null === Nj,
            onClick: () => {
              Xj(null)
            },
            children: (0, iU.jsx)(IU.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function qj(UU) {
      let {
        heading: jU,
        pitch: eU,
        onViewFrom: FU,
        onTurn: OU,
        onFlip: pU
      } = UU;
      const {
        t: KU
      } = (0, BU.P)(), TU = (0, nU.useRef)(null), wU = Wj({
        heading: jU,
        pitch: eU
      }), qU = aj(jU), uU = Sj(wU, qU), AU = Fj + Oj + 2, lU = nj.flatMap((UU => [1, -1].map((jU => {
        const eU = Rj(UU.direction, jU);
        return {
          ...UU,
          sign: jU,
          direction: eU,
          endX: AU + Lj(eU, qU) * Fj,
          endY: AU - Lj(eU, uU) * Fj,
          depth: Lj(eU, wU)
        }
      })))).sort(((UU, jU) => jU.depth - UU.depth));
      return (0, iU.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * AU,
        height: 2 * AU,
        "aria-hidden": !0,
        onPointerDown: UU => {
          var jU, eU;
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const nU = UU.target,
            FU = nU.getAttribute("data-end");
          TU.current = {
            pointerId: UU.pointerId,
            x: UU.clientX,
            y: UU.clientY,
            travel: 0,
            side: null === FU ? null : null !== (jU = null === (eU = lU[Number(FU)]) || void 0 === eU ? void 0 : eU.direction) && void 0 !== jU ? jU : null,
            isOnMiddle: nU.hasAttribute("data-middle")
          }
        },
        onPointerMove: UU => {
          const jU = TU.current;
          if (null === jU || jU.pointerId !== UU.pointerId) return;
          const eU = UU.clientX - jU.x,
            nU = UU.clientY - jU.y;
          jU.x = UU.clientX, jU.y = UU.clientY, jU.travel += Math.abs(eU) + Math.abs(nU), jU.travel >= Tj && OU(eU, nU)
        },
        onPointerUp: UU => {
          const jU = TU.current;
          TU.current = null, null === jU || jU.pointerId !== UU.pointerId || jU.travel >= Tj || (null !== jU.side ? FU(jU.side) : jU.isOnMiddle && pU())
        },
        onPointerCancel: () => {
          TU.current = null
        },
        children: [lU.map(((UU, jU) => {
          const eU = UU.sign > 0;
          return (0, iU.jsxs)("g", {
            children: [(0, iU.jsx)("line", {
              x1: AU,
              y1: AU,
              x2: UU.endX,
              y2: UU.endY,
              stroke: UU.colour,
              strokeOpacity: eU ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, iU.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": jU,
              cx: UU.endX,
              cy: UU.endY,
              r: eU ? Oj : Oj - 1,
              fill: UU.colour,
              fillOpacity: eU ? 1 : .3,
              stroke: UU.colour,
              strokeWidth: eU ? 0 : 1.5,
              children: (0, iU.jsx)("title", {
                children: `${KU("View from")} ${eU?"+":"\u2212"}${UU.name}`
              })
            }), eU && (0, iU.jsx)("text", {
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
          }, `${eU?"+":"-"}${UU.name}`)
        })), (0, iU.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: AU,
          cy: AU,
          r: pj,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, iU.jsx)("title", {
            children: KU("View from the opposite side")
          })
        })]
      })
    }

    function uj(UU) {
      var jU, eU, nU;
      const {
        chunkGridOrigin: FU,
        camera: OU
      } = UU;
      if (null === FU) return;
      const pU = [OU.position.x, OU.position.y, OU.position.z],
        KU = [0, 2].map((UU => Math.floor((pU[UU] + FU[UU]) / EU.g.ou))),
        TU = UU.chunkGridCentre;
      if (null !== TU && TU.every(((UU, jU) => UU === KU[jU]))) return;
      const uU = null === (jU = null === (eU = UU.chunkGrid) || void 0 === eU ? void 0 : eU.isVisible) || void 0 === jU || jU;
      null === (nU = UU.chunkGrid) || void 0 === nU || nU.dispose();
      const [AU, lU] = [0, 2].map(((UU, jU) => {
        const eU = [];
        for (let nU = KU[jU] - xU; nU <= KU[jU] + xU + 1; nU++) eU.push(nU * EU.g.ou - FU[UU]);
        return eU
      })), JU = -FU[1], WU = [];
      for (const wU of lU) WU.push([new qU.h(AU[0], JU, wU), new qU.h(AU[AU.length - 1], JU, wU)]);
      for (const wU of AU) WU.push([new qU.h(wU, JU, lU[0]), new qU.h(wU, JU, lU[lU.length - 1])]);
      const aU = SU("Heatmap3DChunkGrid", {
        lines: WU
      }, UU.OF);
      aU.color = new wU.c(.45, .6, .78), aU.xG = !1, aU.isVisible = uU, UU.chunkGrid = aU, UU.chunkGridCentre = KU, UU.needsRender = !0
    }

    function Aj(UU, jU, eU, nU) {
      UU.jV("matrix", function(UU, jU) {
        const eU = new Float32Array(16 * jU);
        for (let nU = 0; nU < jU; nU++) {
          const jU = 16 * nU;
          eU[jU] = 1, eU[jU + 5] = 1, eU[jU + 10] = 1, eU[jU + 12] = UU[3 * nU], eU[jU + 13] = UU[3 * nU + 1], eU[jU + 14] = UU[3 * nU + 2], eU[jU + 15] = 1
        }
        return eU
      }(jU, nU), 16, !0), UU.jV("color", eU, 4, !0), UU.isVisible = nU > 0
    }

    function lj(UU) {
      const {
        camera: jU,
        translucent: eU
      } = UU, nU = [jU.position.x, jU.position.y, jU.position.z], FU = UU.translucentSortedFrom;
      if (null !== FU && Math.hypot(nU[0] - FU[0], nU[1] - FU[1], nU[2] - FU[2]) < MU) return;
      UU.translucentSortedFrom = nU;
      const OU = new Float64Array(eU.count),
        pU = new Uint32Array(eU.count);
      for (let wU = 0; wU < eU.count; wU++) {
        const UU = eU.QA[3 * wU] - nU[0],
          jU = eU.QA[3 * wU + 1] - nU[1],
          FU = eU.QA[3 * wU + 2] - nU[2];
        OU[wU] = UU * UU + jU * jU + FU * FU, pU[wU] = wU
      }
      pU.sort(((UU, jU) => OU[jU] - OU[UU]));
      const KU = new Float32Array(3 * eU.count),
        TU = new Float32Array(4 * eU.count);
      pU.forEach(((UU, jU) => {
        KU.set(eU.QA.subarray(3 * UU, 3 * UU + 3), 3 * jU), TU.set(eU.colours.subarray(4 * UU, 4 * UU + 4), 4 * jU)
      })), Aj(UU.translucentCells, KU, TU, eU.count), UU.needsRender = !0
    }

    function Jj(UU, jU) {
      const eU = (eU, nU, FU) => new qU.h(0 === eU ? UU[0] : jU[0], 0 === nU ? UU[1] : jU[1], 0 === FU ? UU[2] : jU[2]),
        nU = [];
      for (const FU of [0, 1])
        for (const UU of [0, 1]) nU.push([eU(0, FU, UU), eU(1, FU, UU)], [eU(FU, 0, UU), eU(FU, 1, UU)], [eU(FU, UU, 0), eU(FU, UU, 1)]);
      return nU
    }

    function Wj(UU) {
      return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
    }

    function aj(UU) {
      return [Math.cos(UU), 0, -Math.sin(UU)]
    }

    function zj(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Uj,
        pitch: jj
      };
      const FU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
        OU = Wj(nU),
        pU = aj(nU.heading),
        KU = Sj(OU, pU),
        TU = Math.tan(eU / 2),
        wU = TU * jU;
      let qU = 1;
      for (const uU of [-FU[0] / 2, FU[0] / 2])
        for (const UU of [-FU[1] / 2, FU[1] / 2])
          for (const jU of [-FU[2] / 2, FU[2] / 2]) {
            const eU = [uU, UU, jU],
              nU = Lj(eU, OU);
            qU = Math.max(qU, Math.abs(Lj(eU, pU)) / wU - nU, Math.abs(Lj(eU, KU)) / TU - nU)
          }
      return {
        position: Dj([UU.min[0] + FU[0] / 2, UU.min[1] + FU[1] / 2, UU.min[2] + FU[2] / 2], Rj(OU, -qU * ej)),
        heading: nU.heading,
        pitch: nU.pitch
      }
    }

    function fj(UU, jU, eU) {
      const nU = Hj(UU),
        FU = Hj(eU),
        OU = Dj(UU.position, Rj(jU, -1)),
        pU = [0, 1, 2].reduce(((UU, jU) => Dj(UU, Rj(FU[jU], Lj(OU, nU[jU])))), [0, 0, 0]);
      return {
        position: Dj(jU, pU),
        heading: eU.heading,
        pitch: eU.pitch
      }
    }

    function tj(UU) {
      return Rj(Dj(UU.min, UU.max), .5)
    }

    function Hj(UU) {
      const jU = Wj(UU),
        eU = aj(UU.heading);
      return [jU, eU, Sj(jU, eU)]
    }

    function Dj(UU, jU) {
      return [UU[0] + jU[0], UU[1] + jU[1], UU[2] + jU[2]]
    }

    function Rj(UU, jU) {
      return [UU[0] * jU, UU[1] * jU, UU[2] * jU]
    }

    function Lj(UU, jU) {
      return UU[0] * jU[0] + UU[1] * jU[1] + UU[2] * jU[2]
    }

    function Sj(UU, jU) {
      return [UU[1] * jU[2] - UU[2] * jU[1], UU[2] * jU[0] - UU[0] * jU[2], UU[0] * jU[1] - UU[1] * jU[0]]
    }
  },
  42491: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => qU,
      e: () => nU,
      i: () => FU,
      k: () => AU,
      m: () => uU,
      n: () => KU,
      r: () => JU,
      v: () => WU,
      w: () => wU,
      z: () => TU
    });
    const nU = Math.PI / 2 - .001,
      FU = .0066 * Math.PI / 180,
      OU = 2 * Math.PI,
      pU = 1e-9;

    function KU(UU, jU) {
      jU.heading = UU.heading, jU.pitch = UU.pitch
    }

    function TU(UU, jU) {
      const eU = jU - UU;
      return eU - OU * Math.floor((eU + Math.PI) / OU)
    }

    function wU(UU) {
      if (!Number.isFinite(UU)) return UU;
      const jU = UU - OU * Math.floor(UU / OU);
      return jU < OU ? jU : 0
    }

    function qU(UU, jU) {
      return UU + TU(UU, jU)
    }

    function uU(UU) {
      return Math.max(-nU, Math.min(nU, UU))
    }

    function AU(UU, jU, eU) {
      const nU = Math.cos(jU);
      return eU[0] = nU * Math.sin(UU), eU[1] = -Math.sin(jU), eU[2] = nU * Math.cos(UU), eU
    }

    function lU(UU, jU, eU, nU) {
      const FU = Math.sqrt(UU * UU + eU * eU);
      return FU < pU && Math.abs(jU) < pU || (FU >= pU && (nU.heading = Math.atan2(UU, eU)), nU.pitch = uU(Math.atan2(-jU, FU) + 0)), nU
    }

    function JU(UU, jU) {
      return lU(UU[0], UU[1], UU[2], jU)
    }

    function WU(UU, jU, eU) {
      return lU(jU[0] - UU[0], jU[1] - UU[1], jU[2] - UU[2], eU)
    }
  },
  44042: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(4301),
      FU = eU(4307);

    function OU() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function pU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OU;
      (0, FU.q)(nU.j.PointerLock, nU.k.Releasing, 0, 0, 0), UU()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);