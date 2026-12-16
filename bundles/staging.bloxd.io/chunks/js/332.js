export const id = 332;
export const ids = [332];
export const modules = {
  43426: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => MJ
    });
    iI(9594);
    var pI = iI(66),
      rI = iI(43428),
      mI = iI(43726),
      EI = iI(43857),
      gI = iI(43910),
      wI = iI(43918),
      MI = iI(44014),
      uI = iI(44021),
      xI = iI(43596),
      kI = iI(43672),
      eI = iI(44028),
      PI = iI(44034),
      DI = iI(44053);

    function LI(II) {
      let JI = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const iI = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        pI = [],
        rI = II.width || II.size || 1,
        mI = II.height || II.size || 1,
        EI = II.depth || II.size || 1,
        gI = II.wrap || !1;
      let wI = void 0 === II.topBaseAt ? 1 : II.topBaseAt,
        MI = void 0 === II.bottomBaseAt ? 0 : II.bottomBaseAt;
      wI = (wI + 4) % 4, MI = (MI + 4) % 4;
      let uI = [2, 0, 3, 1][wI],
        eI = [2, 0, 1, 3][MI],
        LI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (gI) {
        JI = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], LI = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let II = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          iI = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const pI = [17, 18, 19, 16],
          rI = [22, 23, 20, 21];
        for (; uI > 0;) II.unshift(II.pop()), pI.unshift(pI.pop()), uI--;
        for (; eI > 0;) iI.unshift(iI.pop()), rI.unshift(rI.pop()), eI--;
        II = II.flat(), iI = iI.flat(), LI = LI.concat(II).concat(iI), JI.push(pI[0], pI[2], pI[3], pI[0], pI[1], pI[2]), JI.push(rI[0], rI[2], rI[3], rI[0], rI[1], rI[2])
      }
      const XI = [rI / 2, mI / 2, EI / 2],
        HI = LI.reduce(((II, JI, iI) => II.concat(JI * XI[iI % 3])), []),
        qI = 0 === II.sideOrientation ? 0 : II.sideOrientation || PI.d.DEFAULTSIDE,
        hI = II.faceUV || new Array(6),
        ZI = II.faceColors,
        KI = [];
      for (let PI = 0; PI < 6; PI++) void 0 === hI[PI] && (hI[PI] = new xI.x(0, 0, 1, 1)), ZI && void 0 === ZI[PI] && (ZI[PI] = new kI.e(1, 1, 1, 1));
      for (let xI = 0; xI < 6; xI++)
        if (pI.push(hI[xI].z, DI.d ? 1 - hI[xI].w : hI[xI].w), pI.push(hI[xI].x, DI.d ? 1 - hI[xI].w : hI[xI].w), pI.push(hI[xI].x, DI.d ? 1 - hI[xI].y : hI[xI].y), pI.push(hI[xI].z, DI.d ? 1 - hI[xI].y : hI[xI].y), ZI)
          for (let II = 0; II < 4; II++) KI.push(ZI[xI].r, ZI[xI].g, ZI[xI].b, ZI[xI].a);
      PI.d._ComputeSides(qI, HI, JI, iI, pI, II.frontUVs, II.backUVs);
      const yI = new PI.d;
      if (yI.indices = JI, yI.positions = HI, yI.normals = iI, yI.uvs = pI, ZI) {
        const II = qI === PI.d.DOUBLESIDE ? KI.concat(KI) : KI;
        yI.colors = II
      }
      return yI
    }

    function XI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = new eI.b(II, iI);
      JI.sideOrientation = eI.b._GetDefaultSideOrientation(JI.sideOrientation), pI._originalBuilderSideOrientation = JI.sideOrientation;
      return LI(JI).applyToMesh(pI, JI.updatable), pI
    }
    let HI = !1;
    HI || (HI = !0, PI.d.CreateBox = LI, eI.b.CreateBox = function(II, JI) {
      return XI(II, {
        size: JI,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var qI = iI(44070),
      hI = iI(43780),
      ZI = iI(43461);

    function KI(II) {
      const JI = [],
        iI = [],
        pI = II.lines,
        rI = II.colors,
        mI = [];
      let EI = 0;
      for (let wI = 0; wI < pI.length; wI++) {
        const II = pI[wI];
        for (let pI = 0; pI < II.length; pI++) {
          const {
            x: gI,
            y: MI,
            z: uI
          } = II[pI];
          if (iI.push(gI, MI, uI), rI) {
            const II = rI[wI],
              {
                r: JI,
                g: iI,
                b: EI,
                a: gI
              } = II[pI];
            mI.push(JI, iI, EI, gI)
          }
          pI > 0 && (JI.push(EI - 1), JI.push(EI)), EI++
        }
      }
      const gI = new PI.d;
      return gI.indices = JI, gI.positions = iI, rI && (gI.colors = mI), gI
    }

    function yI(II) {
      const JI = II.dashSize || 3,
        iI = II.gapSize || 1,
        pI = II.dashNb || 200,
        rI = II.points,
        mI = [],
        EI = [],
        gI = xI.v.Zero();
      let wI, MI, uI, kI = 0,
        eI = 0;
      for (uI = 0; uI < rI.length - 1; uI++) rI[uI + 1].subtractToRef(rI[uI], gI), kI += gI.length();
      const DI = kI / pI,
        LI = JI * DI / (JI + iI);
      for (uI = 0; uI < rI.length - 1; uI++) {
        rI[uI + 1].subtractToRef(rI[uI], gI), wI = Math.floor(gI.length() / DI), gI.normalize();
        for (let II = 0; II < wI; II++) MI = DI * II, mI.push(rI[uI].x + MI * gI.x, rI[uI].y + MI * gI.y, rI[uI].z + MI * gI.z), mI.push(rI[uI].x + (MI + LI) * gI.x, rI[uI].y + (MI + LI) * gI.y, rI[uI].z + (MI + LI) * gI.z), EI.push(eI, eI + 1), eI += 2
      }
      const XI = new PI.d;
      return XI.positions = mI, XI.indices = EI, XI
    }

    function cI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = JI.instance,
        rI = JI.lines,
        mI = JI.colors;
      if (pI) {
        const II = pI.getVerticesData(hI.l.PositionKind);
        let JI, iI;
        mI && (JI = pI.getVerticesData(hI.l.ColorKind));
        let EI = 0,
          gI = 0;
        for (let pI = 0; pI < rI.length; pI++) {
          const wI = rI[pI];
          for (let rI = 0; rI < wI.length; rI++) II[EI] = wI[rI].x, II[EI + 1] = wI[rI].y, II[EI + 2] = wI[rI].z, mI && JI && (iI = mI[pI], JI[gI] = iI[rI].r, JI[gI + 1] = iI[rI].g, JI[gI + 2] = iI[rI].b, JI[gI + 3] = iI[rI].a, gI += 4), EI += 3
        }
        return pI.updateVerticesData(hI.l.PositionKind, II, !1, !1), mI && JI && pI.updateVerticesData(hI.l.ColorKind, JI, !1, !1), pI.refreshBoundingInfo(), pI
      }
      const EI = !!mI,
        gI = new qI.d(II, iI, null, void 0, void 0, EI, JI.useVertexAlpha, JI.material);
      return KI(JI).applyToMesh(gI, JI.updatable), gI
    }

    function nI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = JI.colors ? [JI.colors] : null;
      return cI(II, {
        lines: [JI.points],
        updatable: JI.updatable,
        instance: JI.instance,
        colors: pI,
        useVertexAlpha: JI.useVertexAlpha,
        material: JI.material
      }, iI)
    }

    function CI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = JI.points,
        rI = JI.instance,
        mI = JI.gapSize || 1,
        EI = JI.dashSize || 3;
      if (rI) {
        const II = II => {
          const JI = xI.v.Zero(),
            iI = II.length / 6;
          let mI, EI, gI, wI, MI = 0,
            uI = 0;
          for (gI = 0; gI < pI.length - 1; gI++) pI[gI + 1].subtractToRef(pI[gI], JI), MI += JI.length();
          const kI = MI / iI,
            eI = rI._creationDataStorage.dashSize,
            PI = eI * kI / (eI + rI._creationDataStorage.gapSize);
          for (gI = 0; gI < pI.length - 1; gI++)
            for (pI[gI + 1].subtractToRef(pI[gI], JI), mI = Math.floor(JI.length() / kI), JI.normalize(), wI = 0; wI < mI && uI < II.length;) EI = kI * wI, II[uI] = pI[gI].x + EI * JI.x, II[uI + 1] = pI[gI].y + EI * JI.y, II[uI + 2] = pI[gI].z + EI * JI.z, II[uI + 3] = pI[gI].x + (EI + PI) * JI.x, II[uI + 4] = pI[gI].y + (EI + PI) * JI.y, II[uI + 5] = pI[gI].z + (EI + PI) * JI.z, uI += 6, wI++;
          for (; uI < II.length;) II[uI] = pI[gI].x, II[uI + 1] = pI[gI].y, II[uI + 2] = pI[gI].z, uI += 3
        };
        return (JI.dashNb || JI.dashSize || JI.gapSize || JI.useVertexAlpha || JI.material) && ZI.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), rI.updateMeshPositions(II, !1), rI
      }
      const gI = new qI.d(II, iI, null, void 0, void 0, void 0, JI.useVertexAlpha, JI.material);
      return yI(JI).applyToMesh(gI, JI.updatable), gI._creationDataStorage = new eI.d, gI._creationDataStorage.dashSize = EI, gI._creationDataStorage.gapSize = mI, gI
    }
    let FI = !1;
    FI || (FI = !0, PI.d.CreateLineSystem = KI, PI.d.CreateDashedLines = yI, eI.b.CreateLines = function(II, JI) {
      return nI(II, {
        points: JI,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, eI.b.CreateDashedLines = function(II, JI, iI, pI, rI) {
      return CI(II, {
        points: JI,
        dashSize: iI,
        gapSize: pI,
        dashNb: rI,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    iI(44086);
    var NI = iI(441),
      AI = iI(955),
      VI = iI(1566),
      bI = iI(12),
      WI = iI(5779),
      GI = iI(2008),
      jI = iI(1908),
      oI = iI(9586),
      fI = iI(9599),
      sI = iI(44094),
      tI = iI(42509),
      SI = iI(1453);
    const TI = 1.2,
      dI = .2,
      aI = new Set(["Escape", "KeyG"]),
      OI = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      YI = "ArrowUp",
      RI = new Set([...Object.keys(OI), YI, "ArrowDown"]),
      QI = 32,
      UI = 1,
      lI = 10,
      vI = "F4",
      zI = "Period",
      BI = Math.PI / 2 - .001,
      IJ = Math.PI / 6,
      JJ = Math.PI / 6,
      iJ = 1.08,
      pJ = [{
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
      rJ = 24,
      mJ = 7,
      EJ = 4,
      gJ = .01,
      wJ = 4;

    function MJ(II) {
      let {
        heatmap: JI,
        scale: iI,
        fullyOpaqueFrom: xI,
        bounds: kI,
        fitBounds: eI,
        schematic: PI,
        controls: DI,
        onStepTime: LI,
        onShowAllTime: HI,
        onTogglePlaying: qI,
        getReadout: hI = null
      } = II;
      const {
        t: ZI
      } = (0, VI.D)(), {
        clientEscMenuOptions: KI
      } = (0, bI.o)(["clientEscMenuOptions"]), yI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), CI = (0, pI.useRef)(null), FI = (0, WI.c)(yI), [UI, IJ] = (0, pI.useState)(!1), [JJ, iJ] = (0, pI.useState)(!1), [pJ, rJ] = (0, pI.useState)(!0), mJ = (0, pI.useRef)(!1), [EJ, wJ] = (0, pI.useState)(!1), MJ = JJ || !pJ && EJ, [hJ, yJ] = (0, pI.useState)(!1), [cJ, nJ] = (0, pI.useState)(!0), [CJ, FJ] = (0, pI.useState)(null), NJ = kI.min, [AJ, VJ] = (0, pI.useState)(NJ);
      AJ[0] === NJ[0] && AJ[1] === NJ[1] && AJ[2] === NJ[2] || (VJ(NJ), null !== CJ && FJ({
        ...CJ,
        position: ZJ(CJ.position, ZJ(AJ, KJ(NJ, -1)))
      }));
      const bJ = (0, pI.useMemo)((() => function(II) {
          return [II.max[0] - II.min[0] + 1, II.max[1] - II.min[1] + 1, II.max[2] - II.min[2] + 1]
        }(kI)), [kI]),
        WJ = (0, pI.useMemo)((() => function(II, JI) {
          const iI = [],
            pI = [];
          for (const [rI, mI] of Object.entries(II.frequencies)) {
            const II = Number(rI);
            for (const [rI, EI] of Object.entries(mI)) {
              const mI = Number(rI);
              for (const [rI, gI] of Object.entries(EI)) gI <= 0 || (iI.push(II - JI[0], mI - JI[1], Number(rI) - JI[2]), pI.push(gI))
            }
          }
          return {
            positions: Int32Array.from(iI),
            values: Float64Array.from(pI),
            count: pI.length
          }
        }(JI, NJ)), [JI, NJ]),
        GJ = TI * KI.cameraFOV / 100,
        jJ = FI.height > 0 ? FI.width / FI.height : 1,
        oJ = (0, pI.useMemo)((() => function(II, JI) {
          return {
            min: [II.min[0] - JI[0], II.min[1] - JI[1], II.min[2] - JI[2]],
            max: [II.max[0] - JI[0] + 1, II.max[1] - JI[1] + 1, II.max[2] - JI[2] + 1]
          }
        }(eI, NJ)), [eI, NJ]),
        fJ = XJ(oJ, jJ, GJ),
        sJ = null !== CJ && void 0 !== CJ ? CJ : fJ,
        tJ = (0, pI.useRef)({
          fittedView: fJ,
          fieldOfView: GJ,
          mouseSensitivity: KI.mouseSensitivity,
          canLock: pJ
        });
      tJ.current = {
        fittedView: fJ,
        fieldOfView: GJ,
        mouseSensitivity: KI.mouseSensitivity,
        canLock: pJ
      };
      const SJ = (0, pI.useMemo)((() => {
          if (!MJ) return null;
          const II = (II, iI, pI) => {
              var rI, mI, EI;
              return null !== (rI = null === (mI = JI.frequencies[II + NJ[0]]) || void 0 === mI || null === (EI = mI[iI + NJ[1]]) || void 0 === EI ? void 0 : EI[pI + NJ[2]]) && void 0 !== rI ? rI : 0
            },
            pI = function(II, JI, iI, pI) {
              let rI = 0,
                mI = 1 / 0;
              for (const xI of [0, 1, 2]) {
                if (0 === JI[xI]) {
                  if (II[xI] < 0 || II[xI] > iI[xI]) return null;
                  continue
                }
                const pI = (0 - II[xI]) / JI[xI],
                  EI = (iI[xI] - II[xI]) / JI[xI];
                rI = Math.max(rI, Math.min(pI, EI)), mI = Math.min(mI, Math.max(pI, EI))
              }
              if (rI > mI) return null;
              const EI = [0, 1, 2].map((pI => Math.min(iI[pI] - 1, Math.max(0, Math.floor(II[pI] + JI[pI] * rI))))),
                gI = [0, 1, 2].map((II => Math.sign(JI[II]))),
                wI = [0, 1, 2].map((iI => {
                  if (0 === gI[iI]) return 1 / 0;
                  return ((gI[iI] > 0 ? EI[iI] + 1 : EI[iI]) - II[iI]) / JI[iI]
                })),
                MI = [0, 1, 2].map((II => 0 === gI[II] ? 1 / 0 : Math.abs(1 / JI[II])));
              let uI = null;
              for (;;) {
                const II = pI(EI[0], EI[1], EI[2]);
                if (II >= 1) return EI;
                II > 0 && (uI = [EI[0], EI[1], EI[2]]);
                const JI = wI[0] < wI[1] ? wI[0] < wI[2] ? 0 : 2 : wI[1] < wI[2] ? 1 : 2;
                if (wI[JI] > mI) return uI;
                if (EI[JI] += gI[JI], wI[JI] += MI[JI], EI[JI] < 0 || EI[JI] >= iI[JI]) return uI
              }
            }(sJ.position, DJ(sJ), bJ, ((JI, pI, rI) => (0, oI.t)(II(JI, pI, rI), iI, xI)));
          return null === pI ? null : {
            x: pI[0] + NJ[0],
            y: pI[1] + NJ[1],
            z: pI[2] + NJ[2],
            value: II(pI[0], pI[1], pI[2])
          }
        }), [MJ, JI, NJ, sJ, bJ, iI, xI]),
        {
          keyHandlers: TJ
        } = (0, fI.i)({
          isEnabled: MJ,
          claimedKeyCodes: RI,
          WP: II => {
            FJ((JI => function(II, JI) {
              const iI = [Math.sin(II.heading), 0, Math.cos(II.heading)],
                pI = ZJ(ZJ(KJ(iI, JI.forward), KJ(LJ(II.heading), JI.right)), [0, JI.up, 0]);
              return {
                ...II,
                position: ZJ(II.position, pI)
              }
            }(null !== JI && void 0 !== JI ? JI : tJ.current.fittedView, II)))
          },
          onZoomChange: yJ
        });
      (0, pI.useEffect)((() => {
        const II = nI.current;
        if (!II) return;
        let JI;
        try {
          JI = function(II, JI) {
            const iI = new rI.e(II, !0, {
                stencil: !1
              }, !0),
              pI = new mI.e(iI),
              [xI, kI, eI] = oI.M;
            pI.clearColor = new MI.e(xI / 255, kI / 255, eI / 255, 1);
            const PI = new EI.c("Heatmap3DCamera", uI.j.Zero(), pI);
            PI.fov = JI, PI.minZ = .05;
            const DI = new gI.e("Heatmap3DLight", new uI.j(.4, 1, -.6), pI);
            DI.diffuse = MI.c.White(), DI.groundColor = MI.c.Black(), DI.specular = MI.c.Black();
            const LI = new wI.d("Heatmap3DCellMaterial", pI);
            LI.diffuseColor = new MI.c(.4, .4, .4), LI.emissiveColor = new MI.c(.62, .62, .62), LI.specularColor = MI.c.Black();
            const HI = XI("Heatmap3DCells", {
              size: 1
            }, pI);
            HI.material = LI, HI.QG = !1, HI.lG = !0, HI.isVisible = !1;
            const qI = XI("Heatmap3DTranslucentCells", {
              size: 1
            }, pI);
            qI.material = LI, qI.hasVertexAlpha = !0, qI.QG = !1, qI.lG = !0, qI.isVisible = !1;
            const hI = new wI.d("Heatmap3DSchematicMaterial", pI);
            hI.diffuseColor = new MI.c(.6, .6, .6), hI.emissiveColor = new MI.c(.4, .4, .4), hI.specularColor = MI.c.Black();
            const ZI = XI("Heatmap3DSchematicBlocks", {
              size: 1
            }, pI);
            ZI.material = hI, ZI.QG = !1, ZI.lG = !0, ZI.isVisible = !1;
            const KI = cI("Heatmap3DTarget", {
              lines: PJ([-.52, -.52, -.52], [.52, .52, .52])
            }, pI);
            return KI.color = new MI.c(.06, .14, .23), KI.renderingGroupId = 1, KI.QG = !1, KI.isVisible = !1, {
              engine: iI,
              ip: pI,
              camera: PI,
              cells: HI,
              translucentCells: qI,
              translucent: {
                ne: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ZI,
              targetOutline: KI,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: JI,
              needsRender: !0
            }
          }(II, tJ.current.fieldOfView)
        } catch (iI) {
          return console.error("Failed to start the 3D heatmap", iI), void IJ(!0)
        }
        return CI.current = JI, JI.engine.runRenderLoop((() => {
          const II = JI.camera;
          II.fov !== JI.targetFieldOfView && (II.fov += (JI.targetFieldOfView - II.fov) * (II.fov > JI.targetFieldOfView ? .3 : .2), Math.abs(JI.targetFieldOfView - II.fov) < 5e-4 && (II.fov = JI.targetFieldOfView), JI.needsRender = !0), JI.needsRender && (JI.ip.render(), JI.needsRender = !JI.ip.isReady() || !JI.engine.areAllEffectsReady())
        })), () => {
          CI.current = null, JI.engine.dispose()
        }
      }), []), (0, pI.useEffect)((() => {
        const II = nI.current;
        if (!II) return;
        const JI = () => {
            mJ.current = !1, iJ(document.pointerLockElement === II)
          },
          iI = () => {
            mJ.current && (mJ.current = !1, rJ(!1))
          },
          pI = JI => {
            const iI = !tJ.current.canLock && document.activeElement === II && 0 !== (1 & JI.buttons);
            if (document.pointerLockElement !== II && !iI) return;
            const pI = tJ.current.mouseSensitivity * tI.d;
            FJ((II => function(II, JI, iI) {
              const pI = 2 * Math.PI;
              return {
                ...II,
                heading: ((II.heading + JI) % pI + pI) % pI,
                pitch: Math.max(-BI, Math.min(BI, II.pitch + iI))
              }
            }(null !== II && void 0 !== II ? II : tJ.current.fittedView, JI.movementX * pI, JI.movementY * pI)))
          };
        return document.addEventListener("pointerlockchange", JI), document.addEventListener("pointerlockerror", iI), document.addEventListener("pointermove", pI), () => {
          document.removeEventListener("pointerlockchange", JI), document.removeEventListener("pointerlockerror", iI), document.removeEventListener("pointermove", pI), document.pointerLockElement === II && (0, sI.c)()
        }
      }), []), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && 0 !== FI.width && 0 !== FI.height && (II.engine.resize(), II.needsRender = !0)
      }), [FI.width, FI.height]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && (II.targetFieldOfView = GJ * (hJ ? dI : 1))
      }), [GJ, hJ]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && function(II, JI, iI, pI) {
          const rI = [],
            mI = [],
            EI = [],
            gI = [];
          for (let wI = 0; wI < JI.count; wI++) {
            const II = JI.values[wI],
              MI = (0, oI.t)(II, iI, pI);
            if (MI <= 0) continue;
            const [uI, xI, kI] = (0, oI.l)((0, oI.G)(II, iI)), eI = MI >= 1;
            (eI ? rI : EI).push(JI.positions[3 * wI] + .5, JI.positions[3 * wI + 1] + .5, JI.positions[3 * wI + 2] + .5), (eI ? mI : gI).push(uI / 255, xI / 255, kI / 255, MI)
          }
          kJ(II.cells, Float32Array.from(rI), Float32Array.from(mI), mI.length / 4), II.translucent = {
            ne: Float32Array.from(EI),
            colours: Float32Array.from(gI),
            count: gI.length / 4
          }, II.translucentSortedFrom = null, eJ(II), II.needsRender = !0
        }(II, WJ, iI, xI)
      }), [WJ, iI, xI]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && function(II, JI) {
          II.chunkGridOrigin = JI, II.chunkGridCentre = null, xJ(II)
        }(II, kI.min)
      }), [kI]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && function(II, JI, iI) {
          const pI = [],
            rI = [];
          if (null !== JI) {
            const {
              positions: II,
              colours: mI,
              count: EI
            } = JI.surface;
            for (let JI = 0; JI < EI; JI++) {
              const EI = [II[3 * JI], II[3 * JI + 1], II[3 * JI + 2]];
              [0, 1, 2].every((II => EI[II] >= iI.min[II] - QI && EI[II] <= iI.max[II] + QI)) && (pI.push(EI[0] - iI.min[0] + .5, EI[1] - iI.min[1] + .5, EI[2] - iI.min[2] + .5), rI.push(mI[3 * JI] / 255, mI[3 * JI + 1] / 255, mI[3 * JI + 2] / 255, 1))
            }
          }
          kJ(II.schematicBlocks, Float32Array.from(pI), Float32Array.from(rI), rI.length / 4), II.needsRender = !0
        }(II, PI, kI)
      }), [PI, kI]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && null !== II.chunkGrid && (II.chunkGrid.isVisible = cJ, II.needsRender = !0)
      }), [cJ, kI]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && function(II, JI, iI) {
          const {
            camera: pI
          } = II;
          pI.position.set(JI.position[0], JI.position[1], JI.position[2]), pI.rotation.set(JI.pitch, JI.heading, 0);
          const rI = (lI + 1) * AI.g.Fx * Math.sqrt(3);
          pI.maxZ = Math.max(rI, Math.hypot(...ZJ(JI.position, KJ(qJ({
            min: [0, 0, 0],
            max: iI
          }), -1))) + 2 * Math.hypot(...iI)), xJ(II), eJ(II), II.needsRender = !0
        }(II, sJ, bJ)
      }), [sJ, bJ]), (0, pI.useEffect)((() => {
        const II = CI.current;
        null !== II && (II.targetOutline.isVisible = null !== SJ, null !== SJ && II.targetOutline.position.set(SJ.x - NJ[0] + .5, SJ.y - NJ[1] + .5, SJ.z - NJ[2] + .5), II.needsRender = !0)
      }), [SJ, NJ]);
      return (0, SI.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: yI,
        children: [(0, SI.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: nI,
          style: {
            width: `${FI.width}px`,
            height: `${FI.height}px`
          },
          tabIndex: 0,
          "aria-label": ZI("3D heatmap"),
          onClick: () => {
            const II = nI.current;
            if (null === II) return;
            if (II.focus({
                preventScroll: !0
              }), JJ || !pJ) return;
            const JI = II.requestPointerLock();
            JI instanceof Promise ? JI.catch((II => {
              II instanceof DOMException && ("WrongDocumentError" === II.name || "NotSupportedError" === II.name) && rJ(!1)
            })) : mJ.current = !0
          },
          ...TJ,
          onKeyDown: II => {
            if (MJ && aI.has(II.code)) return II.preventDefault(), void(() => {
              const II = nI.current;
              null !== II && document.pointerLockElement === II ? (0, sI.c)() : null === II || void 0 === II || II.blur()
            })();
            const JI = OI[II.code];
            return MJ && void 0 !== JI ? (II.preventDefault(), void LI(JI)) : MJ && (0, fI.e)("replayPlayPause", II.code) && !(0, fI.e)("Zoom", II.code) ? (II.preventDefault(), void(II.repeat || qI())) : MJ && II.code === YI ? (II.preventDefault(), void HI()) : MJ && II.code === zI ? (II.preventDefault(), void FJ(null)) : MJ && II.code === vI ? (II.preventDefault(), void nJ((II => !II))) : void TJ.onKeyDown(II)
          },
          onFocus: () => {
            wJ(!0)
          },
          onBlur: () => {
            wJ(!1), TJ.onBlur()
          }
        }), UI && (0, SI.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: ZI("3D view isn't available in this browser.")
        }), MJ && (0, SI.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, SI.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: sJ.position.map(((II, JI) => (II + NJ[JI]).toFixed(2))).join(" ")
        }), cJ && (0, SI.jsx)(uJ, {
          heading: sJ.heading,
          pitch: sJ.pitch,
          onViewFrom: II => {
            const JI = KJ(II, -1),
              iI = 0 === JI[1] ? {
                heading: Math.atan2(JI[0], JI[2]),
                pitch: 0
              } : {
                heading: sJ.heading,
                pitch: JI[1] < 0 ? BI : -BI
              };
            FJ(XJ(oJ, jJ, GJ, iI))
          },
          onTurn: (II, JI) => {
            FJ((iI => function(II, JI, iI, pI) {
              return HJ(II, JI, {
                heading: II.heading + iI * gJ,
                pitch: Math.max(-BI, Math.min(BI, II.pitch + pI * gJ))
              })
            }(null !== iI && void 0 !== iI ? iI : tJ.current.fittedView, qJ(oJ), II, JI)))
          },
          onFlip: () => {
            FJ((II => function(II, JI) {
              return HJ(II, JI, {
                heading: II.heading + Math.PI,
                pitch: -II.pitch
              })
            }(null !== II && void 0 !== II ? II : tJ.current.fittedView, qJ(oJ))))
          }
        }), null !== SJ && (0, SI.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === hI ? ZI("studio:heatmapBlockReadout", {
            x: SJ.x,
            y: SJ.y,
            z: SJ.z,
            count: (0, NI.A)(SJ.value)
          }) : hI(SJ.x, SJ.y, SJ.z, SJ.value)
        }), (0, SI.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [DI, (0, SI.jsx)(GI.V, {
            active: null === CJ,
            onClick: () => {
              FJ(null)
            },
            children: (0, SI.jsx)(jI.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function uJ(II) {
      let {
        heading: JI,
        pitch: iI,
        onViewFrom: rI,
        onTurn: mI,
        onFlip: EI
      } = II;
      const {
        t: gI
      } = (0, VI.D)(), wI = (0, pI.useRef)(null), MI = DJ({
        heading: JI,
        pitch: iI
      }), uI = LJ(JI), xI = cJ(MI, uI), kI = rJ + mJ + 2, eI = pJ.flatMap((II => [1, -1].map((JI => {
        const iI = KJ(II.direction, JI);
        return {
          ...II,
          sign: JI,
          direction: iI,
          endX: kI + yJ(iI, uI) * rJ,
          endY: kI - yJ(iI, xI) * rJ,
          depth: yJ(iI, MI)
        }
      })))).sort(((II, JI) => JI.depth - II.depth));
      return (0, SI.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * kI,
        height: 2 * kI,
        "aria-hidden": !0,
        onPointerDown: II => {
          var JI, iI;
          II.currentTarget.setPointerCapture(II.pointerId);
          const pI = II.target,
            rI = pI.getAttribute("data-end");
          wI.current = {
            pointerId: II.pointerId,
            x: II.clientX,
            y: II.clientY,
            travel: 0,
            side: null === rI ? null : null !== (JI = null === (iI = eI[Number(rI)]) || void 0 === iI ? void 0 : iI.direction) && void 0 !== JI ? JI : null,
            isOnMiddle: pI.hasAttribute("data-middle")
          }
        },
        onPointerMove: II => {
          const JI = wI.current;
          if (null === JI || JI.pointerId !== II.pointerId) return;
          const iI = II.clientX - JI.x,
            pI = II.clientY - JI.y;
          JI.x = II.clientX, JI.y = II.clientY, JI.travel += Math.abs(iI) + Math.abs(pI), JI.travel >= wJ && mI(iI, pI)
        },
        onPointerUp: II => {
          const JI = wI.current;
          wI.current = null, null === JI || JI.pointerId !== II.pointerId || JI.travel >= wJ || (null !== JI.side ? rI(JI.side) : JI.isOnMiddle && EI())
        },
        onPointerCancel: () => {
          wI.current = null
        },
        children: [eI.map(((II, JI) => {
          const iI = II.sign > 0;
          return (0, SI.jsxs)("g", {
            children: [(0, SI.jsx)("line", {
              x1: kI,
              y1: kI,
              x2: II.endX,
              y2: II.endY,
              stroke: II.colour,
              strokeOpacity: iI ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, SI.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": JI,
              cx: II.endX,
              cy: II.endY,
              r: iI ? mJ : mJ - 1,
              fill: II.colour,
              fillOpacity: iI ? 1 : .3,
              stroke: II.colour,
              strokeWidth: iI ? 0 : 1.5,
              children: (0, SI.jsx)("title", {
                children: `${gI("View from")} ${iI?"+":"\u2212"}${II.name}`
              })
            }), iI && (0, SI.jsx)("text", {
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
          }, `${iI?"+":"-"}${II.name}`)
        })), (0, SI.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: kI,
          cy: kI,
          r: EJ,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, SI.jsx)("title", {
            children: gI("View from the opposite side")
          })
        })]
      })
    }

    function xJ(II) {
      var JI, iI, pI;
      const {
        chunkGridOrigin: rI,
        camera: mI
      } = II;
      if (null === rI) return;
      const EI = [mI.position.x, mI.position.y, mI.position.z],
        gI = [0, 2].map((II => Math.floor((EI[II] + rI[II]) / AI.g.Fx))),
        wI = II.chunkGridCentre;
      if (null !== wI && wI.every(((II, JI) => II === gI[JI]))) return;
      const xI = null === (JI = null === (iI = II.chunkGrid) || void 0 === iI ? void 0 : iI.isVisible) || void 0 === JI || JI;
      null === (pI = II.chunkGrid) || void 0 === pI || pI.dispose();
      const [kI, eI] = [0, 2].map(((II, JI) => {
        const iI = [];
        for (let pI = gI[JI] - lI; pI <= gI[JI] + lI + 1; pI++) iI.push(pI * AI.g.Fx - rI[II]);
        return iI
      })), PI = -rI[1], DI = [];
      for (const MI of eI) DI.push([new uI.j(kI[0], PI, MI), new uI.j(kI[kI.length - 1], PI, MI)]);
      for (const MI of kI) DI.push([new uI.j(MI, PI, eI[0]), new uI.j(MI, PI, eI[eI.length - 1])]);
      const LI = cI("Heatmap3DChunkGrid", {
        lines: DI
      }, II.ip);
      LI.color = new MI.c(.45, .6, .78), LI.QG = !1, LI.isVisible = xI, II.chunkGrid = LI, II.chunkGridCentre = gI, II.needsRender = !0
    }

    function kJ(II, JI, iI, pI) {
      II.vG("matrix", function(II, JI) {
        const iI = new Float32Array(16 * JI);
        for (let pI = 0; pI < JI; pI++) {
          const JI = 16 * pI;
          iI[JI] = 1, iI[JI + 5] = 1, iI[JI + 10] = 1, iI[JI + 12] = II[3 * pI], iI[JI + 13] = II[3 * pI + 1], iI[JI + 14] = II[3 * pI + 2], iI[JI + 15] = 1
        }
        return iI
      }(JI, pI), 16, !0), II.vG("color", iI, 4, !0), II.isVisible = pI > 0
    }

    function eJ(II) {
      const {
        camera: JI,
        translucent: iI
      } = II, pI = [JI.position.x, JI.position.y, JI.position.z], rI = II.translucentSortedFrom;
      if (null !== rI && Math.hypot(pI[0] - rI[0], pI[1] - rI[1], pI[2] - rI[2]) < UI) return;
      II.translucentSortedFrom = pI;
      const mI = new Float64Array(iI.count),
        EI = new Uint32Array(iI.count);
      for (let MI = 0; MI < iI.count; MI++) {
        const II = iI.ne[3 * MI] - pI[0],
          JI = iI.ne[3 * MI + 1] - pI[1],
          rI = iI.ne[3 * MI + 2] - pI[2];
        mI[MI] = II * II + JI * JI + rI * rI, EI[MI] = MI
      }
      EI.sort(((II, JI) => mI[JI] - mI[II]));
      const gI = new Float32Array(3 * iI.count),
        wI = new Float32Array(4 * iI.count);
      EI.forEach(((II, JI) => {
        gI.set(iI.ne.subarray(3 * II, 3 * II + 3), 3 * JI), wI.set(iI.colours.subarray(4 * II, 4 * II + 4), 4 * JI)
      })), kJ(II.translucentCells, gI, wI, iI.count), II.needsRender = !0
    }

    function PJ(II, JI) {
      const iI = (iI, pI, rI) => new uI.j(0 === iI ? II[0] : JI[0], 0 === pI ? II[1] : JI[1], 0 === rI ? II[2] : JI[2]),
        pI = [];
      for (const rI of [0, 1])
        for (const II of [0, 1]) pI.push([iI(0, rI, II), iI(1, rI, II)], [iI(rI, 0, II), iI(rI, 1, II)], [iI(rI, II, 0), iI(rI, II, 1)]);
      return pI
    }

    function DJ(II) {
      return [Math.sin(II.heading) * Math.cos(II.pitch), -Math.sin(II.pitch), Math.cos(II.heading) * Math.cos(II.pitch)]
    }

    function LJ(II) {
      return [Math.cos(II), 0, -Math.sin(II)]
    }

    function XJ(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: IJ,
        pitch: JJ
      };
      const rI = [II.max[0] - II.min[0], II.max[1] - II.min[1], II.max[2] - II.min[2]],
        mI = DJ(pI),
        EI = LJ(pI.heading),
        gI = cJ(mI, EI),
        wI = Math.tan(iI / 2),
        MI = wI * JI;
      let uI = 1;
      for (const xI of [-rI[0] / 2, rI[0] / 2])
        for (const II of [-rI[1] / 2, rI[1] / 2])
          for (const JI of [-rI[2] / 2, rI[2] / 2]) {
            const iI = [xI, II, JI],
              pI = yJ(iI, mI);
            uI = Math.max(uI, Math.abs(yJ(iI, EI)) / MI - pI, Math.abs(yJ(iI, gI)) / wI - pI)
          }
      return {
        position: ZJ([II.min[0] + rI[0] / 2, II.min[1] + rI[1] / 2, II.min[2] + rI[2] / 2], KJ(mI, -uI * iJ)),
        heading: pI.heading,
        pitch: pI.pitch
      }
    }

    function HJ(II, JI, iI) {
      const pI = hJ(II),
        rI = hJ(iI),
        mI = ZJ(II.position, KJ(JI, -1)),
        EI = [0, 1, 2].reduce(((II, JI) => ZJ(II, KJ(rI[JI], yJ(mI, pI[JI])))), [0, 0, 0]);
      return {
        position: ZJ(JI, EI),
        heading: iI.heading,
        pitch: iI.pitch
      }
    }

    function qJ(II) {
      return KJ(ZJ(II.min, II.max), .5)
    }

    function hJ(II) {
      const JI = DJ(II),
        iI = LJ(II.heading);
      return [JI, iI, cJ(JI, iI)]
    }

    function ZJ(II, JI) {
      return [II[0] + JI[0], II[1] + JI[1], II[2] + JI[2]]
    }

    function KJ(II, JI) {
      return [II[0] * JI, II[1] * JI, II[2] * JI]
    }

    function yJ(II, JI) {
      return II[0] * JI[0] + II[1] * JI[1] + II[2] * JI[2]
    }

    function cJ(II, JI) {
      return [II[1] * JI[2] - II[2] * JI[1], II[2] * JI[0] - II[0] * JI[2], II[0] * JI[1] - II[1] * JI[0]]
    }
  },
  42509: (II, JI, iI) => {
    iI.d(JI, {
      B: () => uI,
      b: () => pI,
      d: () => rI,
      e: () => kI,
      h: () => xI,
      k: () => gI,
      n: () => PI,
      r: () => DI,
      u: () => MI,
      y: () => wI
    });
    const pI = Math.PI / 2 - .001,
      rI = .0066 * Math.PI / 180,
      mI = 2 * Math.PI,
      EI = 1e-9;

    function gI(II, JI) {
      JI.heading = II.heading, JI.pitch = II.pitch
    }

    function wI(II, JI) {
      const iI = JI - II;
      return iI - mI * Math.floor((iI + Math.PI) / mI)
    }

    function MI(II) {
      if (!Number.isFinite(II)) return II;
      const JI = II - mI * Math.floor(II / mI);
      return JI < mI ? JI : 0
    }

    function uI(II, JI) {
      return II + wI(II, JI)
    }

    function xI(II) {
      return Math.max(-pI, Math.min(pI, II))
    }

    function kI(II, JI, iI) {
      const pI = Math.cos(JI);
      return iI[0] = pI * Math.sin(II), iI[1] = -Math.sin(JI), iI[2] = pI * Math.cos(II), iI
    }

    function eI(II, JI, iI, pI) {
      const rI = Math.sqrt(II * II + iI * iI);
      return rI < EI && Math.abs(JI) < EI || (rI >= EI && (pI.heading = Math.atan2(II, iI)), pI.pitch = xI(Math.atan2(-JI, rI) + 0)), pI
    }

    function PI(II, JI) {
      return eI(II[0], II[1], II[2], JI)
    }

    function DI(II, JI, iI) {
      return eI(JI[0] - II[0], JI[1] - II[1], JI[2] - II[2], iI)
    }
  },
  44094: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(4343),
      rI = iI(4349);

    function mI() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function EI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI;
      (0, rI.w)(pI.f.PointerLock, pI.i.Releasing, 0, 0, 0), II()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);