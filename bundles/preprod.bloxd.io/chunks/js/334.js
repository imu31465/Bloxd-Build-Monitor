export const id = 334;
export const ids = [334];
export const modules = {
  43009: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => aD
    });
    MO(9414);
    var TO = MO(63),
      SO = MO(43017),
      HO = MO(43310),
      IO = MO(43449),
      uO = MO(43497),
      kO = MO(43514),
      aO = MO(43621),
      QO = MO(43627),
      LO = MO(43183),
      gO = MO(43256),
      zO = MO(43635),
      EO = MO(43647),
      PO = MO(43667);

    function xO(OO) {
      let DO = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const MO = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        TO = [],
        SO = OO.width || OO.size || 1,
        HO = OO.height || OO.size || 1,
        IO = OO.depth || OO.size || 1,
        uO = OO.wrap || !1;
      let kO = void 0 === OO.topBaseAt ? 1 : OO.topBaseAt,
        aO = void 0 === OO.bottomBaseAt ? 0 : OO.bottomBaseAt;
      kO = (kO + 4) % 4, aO = (aO + 4) % 4;
      let QO = [2, 0, 3, 1][kO],
        zO = [2, 0, 1, 3][aO],
        xO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (uO) {
        DO = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], xO = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let OO = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          MO = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const TO = [17, 18, 19, 16],
          SO = [22, 23, 20, 21];
        for (; QO > 0;) OO.unshift(OO.pop()), TO.unshift(TO.pop()), QO--;
        for (; zO > 0;) MO.unshift(MO.pop()), SO.unshift(SO.pop()), zO--;
        OO = OO.flat(), MO = MO.flat(), xO = xO.concat(OO).concat(MO), DO.push(TO[0], TO[2], TO[3], TO[0], TO[1], TO[2]), DO.push(SO[0], SO[2], SO[3], SO[0], SO[1], SO[2])
      }
      const XO = [SO / 2, HO / 2, IO / 2],
        pO = xO.reduce(((OO, DO, MO) => OO.concat(DO * XO[MO % 3])), []),
        wO = 0 === OO.sideOrientation ? 0 : OO.sideOrientation || EO.b.DEFAULTSIDE,
        CO = OO.faceUV || new Array(6),
        ZO = OO.faceColors,
        KO = [];
      for (let EO = 0; EO < 6; EO++) void 0 === CO[EO] && (CO[EO] = new LO.q(0, 0, 1, 1)), ZO && void 0 === ZO[EO] && (ZO[EO] = new gO.e(1, 1, 1, 1));
      for (let LO = 0; LO < 6; LO++)
        if (TO.push(CO[LO].z, PO.e ? 1 - CO[LO].w : CO[LO].w), TO.push(CO[LO].x, PO.e ? 1 - CO[LO].w : CO[LO].w), TO.push(CO[LO].x, PO.e ? 1 - CO[LO].y : CO[LO].y), TO.push(CO[LO].z, PO.e ? 1 - CO[LO].y : CO[LO].y), ZO)
          for (let OO = 0; OO < 4; OO++) KO.push(ZO[LO].r, ZO[LO].g, ZO[LO].b, ZO[LO].a);
      EO.b._ComputeSides(wO, pO, DO, MO, TO, OO.frontUVs, OO.backUVs);
      const UO = new EO.b;
      if (UO.indices = DO, UO.positions = pO, UO.normals = MO, UO.uvs = TO, ZO) {
        const OO = wO === EO.b.DOUBLESIDE ? KO.concat(KO) : KO;
        UO.colors = OO
      }
      return UO
    }

    function XO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = new zO.d(OO, MO);
      DO.sideOrientation = zO.d._GetDefaultSideOrientation(DO.sideOrientation), TO._originalBuilderSideOrientation = DO.sideOrientation;
      return xO(DO).applyToMesh(TO, DO.updatable), TO
    }
    let pO = !1;
    pO || (pO = !0, EO.b.CreateBox = xO, zO.d.CreateBox = function(OO, DO) {
      return XO(OO, {
        size: DO,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var wO = MO(43682),
      CO = MO(43360),
      ZO = MO(43048);

    function KO(OO) {
      const DO = [],
        MO = [],
        TO = OO.lines,
        SO = OO.colors,
        HO = [];
      let IO = 0;
      for (let kO = 0; kO < TO.length; kO++) {
        const OO = TO[kO];
        for (let TO = 0; TO < OO.length; TO++) {
          const {
            x: uO,
            y: aO,
            z: QO
          } = OO[TO];
          if (MO.push(uO, aO, QO), SO) {
            const OO = SO[kO],
              {
                r: DO,
                g: MO,
                b: IO,
                a: uO
              } = OO[TO];
            HO.push(DO, MO, IO, uO)
          }
          TO > 0 && (DO.push(IO - 1), DO.push(IO)), IO++
        }
      }
      const uO = new EO.b;
      return uO.indices = DO, uO.positions = MO, SO && (uO.colors = HO), uO
    }

    function UO(OO) {
      const DO = OO.dashSize || 3,
        MO = OO.gapSize || 1,
        TO = OO.dashNb || 200,
        SO = OO.points,
        HO = [],
        IO = [],
        uO = LO.p.Zero();
      let kO, aO, QO, gO = 0,
        zO = 0;
      for (QO = 0; QO < SO.length - 1; QO++) SO[QO + 1].subtractToRef(SO[QO], uO), gO += uO.length();
      const PO = gO / TO,
        xO = DO * PO / (DO + MO);
      for (QO = 0; QO < SO.length - 1; QO++) {
        SO[QO + 1].subtractToRef(SO[QO], uO), kO = Math.floor(uO.length() / PO), uO.normalize();
        for (let OO = 0; OO < kO; OO++) aO = PO * OO, HO.push(SO[QO].x + aO * uO.x, SO[QO].y + aO * uO.y, SO[QO].z + aO * uO.z), HO.push(SO[QO].x + (aO + xO) * uO.x, SO[QO].y + (aO + xO) * uO.y, SO[QO].z + (aO + xO) * uO.z), IO.push(zO, zO + 1), zO += 2
      }
      const XO = new EO.b;
      return XO.positions = HO, XO.indices = IO, XO
    }

    function sO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = DO.instance,
        SO = DO.lines,
        HO = DO.colors;
      if (TO) {
        const OO = TO.getVerticesData(CO.l.PositionKind);
        let DO, MO;
        HO && (DO = TO.getVerticesData(CO.l.ColorKind));
        let IO = 0,
          uO = 0;
        for (let TO = 0; TO < SO.length; TO++) {
          const kO = SO[TO];
          for (let SO = 0; SO < kO.length; SO++) OO[IO] = kO[SO].x, OO[IO + 1] = kO[SO].y, OO[IO + 2] = kO[SO].z, HO && DO && (MO = HO[TO], DO[uO] = MO[SO].r, DO[uO + 1] = MO[SO].g, DO[uO + 2] = MO[SO].b, DO[uO + 3] = MO[SO].a, uO += 4), IO += 3
        }
        return TO.updateVerticesData(CO.l.PositionKind, OO, !1, !1), HO && DO && TO.updateVerticesData(CO.l.ColorKind, DO, !1, !1), TO.refreshBoundingInfo(), TO
      }
      const IO = !!HO,
        uO = new wO.e(OO, MO, null, void 0, void 0, IO, DO.useVertexAlpha, DO.material);
      return KO(DO).applyToMesh(uO, DO.updatable), uO
    }

    function AO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = DO.colors ? [DO.colors] : null;
      return sO(OO, {
        lines: [DO.points],
        updatable: DO.updatable,
        instance: DO.instance,
        colors: TO,
        useVertexAlpha: DO.useVertexAlpha,
        material: DO.material
      }, MO)
    }

    function RO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = DO.points,
        SO = DO.instance,
        HO = DO.gapSize || 1,
        IO = DO.dashSize || 3;
      if (SO) {
        const OO = OO => {
          const DO = LO.p.Zero(),
            MO = OO.length / 6;
          let HO, IO, uO, kO, aO = 0,
            QO = 0;
          for (uO = 0; uO < TO.length - 1; uO++) TO[uO + 1].subtractToRef(TO[uO], DO), aO += DO.length();
          const gO = aO / MO,
            zO = SO._creationDataStorage.dashSize,
            EO = zO * gO / (zO + SO._creationDataStorage.gapSize);
          for (uO = 0; uO < TO.length - 1; uO++)
            for (TO[uO + 1].subtractToRef(TO[uO], DO), HO = Math.floor(DO.length() / gO), DO.normalize(), kO = 0; kO < HO && QO < OO.length;) IO = gO * kO, OO[QO] = TO[uO].x + IO * DO.x, OO[QO + 1] = TO[uO].y + IO * DO.y, OO[QO + 2] = TO[uO].z + IO * DO.z, OO[QO + 3] = TO[uO].x + (IO + EO) * DO.x, OO[QO + 4] = TO[uO].y + (IO + EO) * DO.y, OO[QO + 5] = TO[uO].z + (IO + EO) * DO.z, QO += 6, kO++;
          for (; QO < OO.length;) OO[QO] = TO[uO].x, OO[QO + 1] = TO[uO].y, OO[QO + 2] = TO[uO].z, QO += 3
        };
        return (DO.dashNb || DO.dashSize || DO.gapSize || DO.useVertexAlpha || DO.material) && ZO.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), SO.updateMeshPositions(OO, !1), SO
      }
      const uO = new wO.e(OO, MO, null, void 0, void 0, void 0, DO.useVertexAlpha, DO.material);
      return UO(DO).applyToMesh(uO, DO.updatable), uO._creationDataStorage = new zO.i, uO._creationDataStorage.dashSize = IO, uO._creationDataStorage.gapSize = HO, uO
    }
    let jO = !1;
    jO || (jO = !0, EO.b.CreateLineSystem = KO, EO.b.CreateDashedLines = UO, zO.d.CreateLines = function(OO, DO) {
      return AO(OO, {
        points: DO,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, zO.d.CreateDashedLines = function(OO, DO, MO, TO, SO) {
      return RO(OO, {
        points: DO,
        dashSize: MO,
        gapSize: TO,
        dashNb: SO,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    MO(43692);
    var eO = MO(372),
      yO = MO(861),
      iO = MO(1489),
      YO = MO(13),
      WO = MO(5591),
      fO = MO(1940),
      NO = MO(1844),
      lO = MO(9411),
      dO = MO(9420),
      qO = MO(43701),
      hO = MO(42106),
      rO = MO(1386);
    const cO = 1.2,
      JO = .2,
      BO = new Set(["Escape", "KeyG"]),
      mO = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      FO = "ArrowUp",
      tO = new Set([...Object.keys(mO), FO, "ArrowDown"]),
      oO = 32,
      vO = 1,
      VO = 10,
      bO = "F4",
      GO = "Period",
      nO = Math.PI / 2 - .001,
      OD = Math.PI / 6,
      DD = Math.PI / 6,
      MD = 1.08,
      TD = [{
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
      SD = 24,
      HD = 7,
      ID = 4,
      uD = .01,
      kD = 4;

    function aD(OO) {
      let {
        heatmap: DO,
        scale: MO,
        fullyOpaqueFrom: LO,
        bounds: gO,
        fitBounds: zO,
        schematic: EO,
        controls: PO,
        onStepTime: xO,
        onShowAllTime: pO,
        onTogglePlaying: wO,
        getReadout: CO = null
      } = OO;
      const {
        t: ZO
      } = (0, iO.E)(), {
        clientEscMenuOptions: KO
      } = (0, YO.n)(["clientEscMenuOptions"]), UO = (0, TO.useRef)(null), AO = (0, TO.useRef)(null), RO = (0, TO.useRef)(null), jO = (0, WO.b)(UO), [vO, OD] = (0, TO.useState)(!1), [DD, MD] = (0, TO.useState)(!1), [TD, SD] = (0, TO.useState)(!0), HD = (0, TO.useRef)(!1), [ID, kD] = (0, TO.useState)(!1), aD = DD || !TD && ID, [CD, UD] = (0, TO.useState)(!1), [sD, AD] = (0, TO.useState)(!0), [RD, jD] = (0, TO.useState)(null), eD = gO.min, [yD, iD] = (0, TO.useState)(eD);
      yD[0] === eD[0] && yD[1] === eD[1] && yD[2] === eD[2] || (iD(eD), null !== RD && jD({
        ...RD,
        position: ZD(RD.position, ZD(yD, KD(eD, -1)))
      }));
      const YD = (0, TO.useMemo)((() => function(OO) {
          return [OO.max[0] - OO.min[0] + 1, OO.max[1] - OO.min[1] + 1, OO.max[2] - OO.min[2] + 1]
        }(gO)), [gO]),
        WD = (0, TO.useMemo)((() => function(OO, DO) {
          const MO = [],
            TO = [];
          for (const [SO, HO] of Object.entries(OO.frequencies)) {
            const OO = Number(SO);
            for (const [SO, IO] of Object.entries(HO)) {
              const HO = Number(SO);
              for (const [SO, uO] of Object.entries(IO)) uO <= 0 || (MO.push(OO - DO[0], HO - DO[1], Number(SO) - DO[2]), TO.push(uO))
            }
          }
          return {
            positions: Int32Array.from(MO),
            values: Float64Array.from(TO),
            count: TO.length
          }
        }(DO, eD)), [DO, eD]),
        fD = cO * KO.cameraFOV / 100,
        ND = jO.height > 0 ? jO.width / jO.height : 1,
        lD = (0, TO.useMemo)((() => function(OO, DO) {
          return {
            min: [OO.min[0] - DO[0], OO.min[1] - DO[1], OO.min[2] - DO[2]],
            max: [OO.max[0] - DO[0] + 1, OO.max[1] - DO[1] + 1, OO.max[2] - DO[2] + 1]
          }
        }(zO, eD)), [zO, eD]),
        dD = XD(lD, ND, fD),
        qD = null !== RD && void 0 !== RD ? RD : dD,
        hD = (0, TO.useRef)({
          fittedView: dD,
          fieldOfView: fD,
          mouseSensitivity: KO.mouseSensitivity,
          canLock: TD
        });
      hD.current = {
        fittedView: dD,
        fieldOfView: fD,
        mouseSensitivity: KO.mouseSensitivity,
        canLock: TD
      };
      const rD = (0, TO.useMemo)((() => {
          if (!aD) return null;
          const OO = (OO, MO, TO) => {
              var SO, HO, IO;
              return null !== (SO = null === (HO = DO.frequencies[OO + eD[0]]) || void 0 === HO || null === (IO = HO[MO + eD[1]]) || void 0 === IO ? void 0 : IO[TO + eD[2]]) && void 0 !== SO ? SO : 0
            },
            TO = function(OO, DO, MO, TO) {
              let SO = 0,
                HO = 1 / 0;
              for (const LO of [0, 1, 2]) {
                if (0 === DO[LO]) {
                  if (OO[LO] < 0 || OO[LO] > MO[LO]) return null;
                  continue
                }
                const TO = (0 - OO[LO]) / DO[LO],
                  IO = (MO[LO] - OO[LO]) / DO[LO];
                SO = Math.max(SO, Math.min(TO, IO)), HO = Math.min(HO, Math.max(TO, IO))
              }
              if (SO > HO) return null;
              const IO = [0, 1, 2].map((TO => Math.min(MO[TO] - 1, Math.max(0, Math.floor(OO[TO] + DO[TO] * SO))))),
                uO = [0, 1, 2].map((OO => Math.sign(DO[OO]))),
                kO = [0, 1, 2].map((MO => {
                  if (0 === uO[MO]) return 1 / 0;
                  return ((uO[MO] > 0 ? IO[MO] + 1 : IO[MO]) - OO[MO]) / DO[MO]
                })),
                aO = [0, 1, 2].map((OO => 0 === uO[OO] ? 1 / 0 : Math.abs(1 / DO[OO])));
              let QO = null;
              for (;;) {
                const OO = TO(IO[0], IO[1], IO[2]);
                if (OO >= 1) return IO;
                OO > 0 && (QO = [IO[0], IO[1], IO[2]]);
                const DO = kO[0] < kO[1] ? kO[0] < kO[2] ? 0 : 2 : kO[1] < kO[2] ? 1 : 2;
                if (kO[DO] > HO) return QO;
                if (IO[DO] += uO[DO], kO[DO] += aO[DO], IO[DO] < 0 || IO[DO] >= MO[DO]) return QO
              }
            }(qD.position, PD(qD), YD, ((DO, TO, SO) => (0, lO.x)(OO(DO, TO, SO), MO, LO)));
          return null === TO ? null : {
            x: TO[0] + eD[0],
            y: TO[1] + eD[1],
            z: TO[2] + eD[2],
            value: OO(TO[0], TO[1], TO[2])
          }
        }), [aD, DO, eD, qD, YD, MO, LO]),
        {
          keyHandlers: cD
        } = (0, dO.f)({
          isEnabled: aD,
          claimedKeyCodes: tO,
          UE: OO => {
            jD((DO => function(OO, DO) {
              const MO = [Math.sin(OO.heading), 0, Math.cos(OO.heading)],
                TO = ZD(ZD(KD(MO, DO.forward), KD(xD(OO.heading), DO.right)), [0, DO.up, 0]);
              return {
                ...OO,
                position: ZD(OO.position, TO)
              }
            }(null !== DO && void 0 !== DO ? DO : hD.current.fittedView, OO)))
          },
          onZoomChange: UD
        });
      (0, TO.useEffect)((() => {
        const OO = AO.current;
        if (!OO) return;
        let DO;
        try {
          DO = function(OO, DO) {
            const MO = new SO.d(OO, !0, {
                stencil: !1
              }, !0),
              TO = new HO.e(MO),
              [LO, gO, zO] = lO.N;
            TO.clearColor = new aO.e(LO / 255, gO / 255, zO / 255, 1);
            const EO = new IO.c("Heatmap3DCamera", QO.k.Zero(), TO);
            EO.fov = DO, EO.minZ = .05;
            const PO = new uO.c("Heatmap3DLight", new QO.k(.4, 1, -.6), TO);
            PO.diffuse = aO.d.White(), PO.groundColor = aO.d.Black(), PO.specular = aO.d.Black();
            const xO = new kO.c("Heatmap3DCellMaterial", TO);
            xO.diffuseColor = new aO.d(.4, .4, .4), xO.emissiveColor = new aO.d(.62, .62, .62), xO.specularColor = aO.d.Black();
            const pO = XO("Heatmap3DCells", {
              size: 1
            }, TO);
            pO.material = xO, pO.dW = !1, pO.FW = !0, pO.isVisible = !1;
            const wO = XO("Heatmap3DTranslucentCells", {
              size: 1
            }, TO);
            wO.material = xO, wO.hasVertexAlpha = !0, wO.dW = !1, wO.FW = !0, wO.isVisible = !1;
            const CO = new kO.c("Heatmap3DSchematicMaterial", TO);
            CO.diffuseColor = new aO.d(.6, .6, .6), CO.emissiveColor = new aO.d(.4, .4, .4), CO.specularColor = aO.d.Black();
            const ZO = XO("Heatmap3DSchematicBlocks", {
              size: 1
            }, TO);
            ZO.material = CO, ZO.dW = !1, ZO.FW = !0, ZO.isVisible = !1;
            const KO = sO("Heatmap3DTarget", {
              lines: ED([-.52, -.52, -.52], [.52, .52, .52])
            }, TO);
            return KO.color = new aO.d(.06, .14, .23), KO.renderingGroupId = 1, KO.dW = !1, KO.isVisible = !1, {
              engine: MO,
              TO: TO,
              camera: EO,
              cells: pO,
              translucentCells: wO,
              translucent: {
                Qz: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ZO,
              targetOutline: KO,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: DO,
              needsRender: !0
            }
          }(OO, hD.current.fieldOfView)
        } catch (MO) {
          return console.error("Failed to start the 3D heatmap", MO), void OD(!0)
        }
        return RO.current = DO, DO.engine.runRenderLoop((() => {
          const OO = DO.camera;
          OO.fov !== DO.targetFieldOfView && (OO.fov += (DO.targetFieldOfView - OO.fov) * (OO.fov > DO.targetFieldOfView ? .3 : .2), Math.abs(DO.targetFieldOfView - OO.fov) < 5e-4 && (OO.fov = DO.targetFieldOfView), DO.needsRender = !0), DO.needsRender && (DO.TO.render(), DO.needsRender = !DO.TO.isReady() || !DO.engine.areAllEffectsReady())
        })), () => {
          RO.current = null, DO.engine.dispose()
        }
      }), []), (0, TO.useEffect)((() => {
        const OO = AO.current;
        if (!OO) return;
        const DO = () => {
            HD.current = !1, MD(document.pointerLockElement === OO)
          },
          MO = () => {
            HD.current && (HD.current = !1, SD(!1))
          },
          TO = DO => {
            const MO = !hD.current.canLock && document.activeElement === OO && 0 !== (1 & DO.buttons);
            if (document.pointerLockElement !== OO && !MO) return;
            const TO = hD.current.mouseSensitivity * hO.f;
            jD((OO => function(OO, DO, MO) {
              const TO = 2 * Math.PI;
              return {
                ...OO,
                heading: ((OO.heading + DO) % TO + TO) % TO,
                pitch: Math.max(-nO, Math.min(nO, OO.pitch + MO))
              }
            }(null !== OO && void 0 !== OO ? OO : hD.current.fittedView, DO.movementX * TO, DO.movementY * TO)))
          };
        return document.addEventListener("pointerlockchange", DO), document.addEventListener("pointerlockerror", MO), document.addEventListener("pointermove", TO), () => {
          document.removeEventListener("pointerlockchange", DO), document.removeEventListener("pointerlockerror", MO), document.removeEventListener("pointermove", TO), document.pointerLockElement === OO && (0, qO.c)()
        }
      }), []), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && 0 !== jO.width && 0 !== jO.height && (OO.engine.resize(), OO.needsRender = !0)
      }), [jO.width, jO.height]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && (OO.targetFieldOfView = fD * (CD ? JO : 1))
      }), [fD, CD]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && function(OO, DO, MO, TO) {
          const SO = [],
            HO = [],
            IO = [],
            uO = [];
          for (let kO = 0; kO < DO.count; kO++) {
            const OO = DO.values[kO],
              aO = (0, lO.x)(OO, MO, TO);
            if (aO <= 0) continue;
            const [QO, LO, gO] = (0, lO.q)((0, lO.F)(OO, MO)), zO = aO >= 1;
            (zO ? SO : IO).push(DO.positions[3 * kO] + .5, DO.positions[3 * kO + 1] + .5, DO.positions[3 * kO + 2] + .5), (zO ? HO : uO).push(QO / 255, LO / 255, gO / 255, aO)
          }
          gD(OO.cells, Float32Array.from(SO), Float32Array.from(HO), HO.length / 4), OO.translucent = {
            Qz: Float32Array.from(IO),
            colours: Float32Array.from(uO),
            count: uO.length / 4
          }, OO.translucentSortedFrom = null, zD(OO), OO.needsRender = !0
        }(OO, WD, MO, LO)
      }), [WD, MO, LO]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && function(OO, DO) {
          OO.chunkGridOrigin = DO, OO.chunkGridCentre = null, LD(OO)
        }(OO, gO.min)
      }), [gO]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && function(OO, DO, MO) {
          const TO = [],
            SO = [];
          if (null !== DO) {
            const {
              positions: OO,
              colours: HO,
              count: IO
            } = DO.surface;
            for (let DO = 0; DO < IO; DO++) {
              const IO = [OO[3 * DO], OO[3 * DO + 1], OO[3 * DO + 2]];
              [0, 1, 2].every((OO => IO[OO] >= MO.min[OO] - oO && IO[OO] <= MO.max[OO] + oO)) && (TO.push(IO[0] - MO.min[0] + .5, IO[1] - MO.min[1] + .5, IO[2] - MO.min[2] + .5), SO.push(HO[3 * DO] / 255, HO[3 * DO + 1] / 255, HO[3 * DO + 2] / 255, 1))
            }
          }
          gD(OO.schematicBlocks, Float32Array.from(TO), Float32Array.from(SO), SO.length / 4), OO.needsRender = !0
        }(OO, EO, gO)
      }), [EO, gO]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && null !== OO.chunkGrid && (OO.chunkGrid.isVisible = sD, OO.needsRender = !0)
      }), [sD, gO]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && function(OO, DO, MO) {
          const {
            camera: TO
          } = OO;
          TO.position.set(DO.position[0], DO.position[1], DO.position[2]), TO.rotation.set(DO.pitch, DO.heading, 0);
          const SO = (VO + 1) * yO.g.UL * Math.sqrt(3);
          TO.maxZ = Math.max(SO, Math.hypot(...ZD(DO.position, KD(wD({
            min: [0, 0, 0],
            max: MO
          }), -1))) + 2 * Math.hypot(...MO)), LD(OO), zD(OO), OO.needsRender = !0
        }(OO, qD, YD)
      }), [qD, YD]), (0, TO.useEffect)((() => {
        const OO = RO.current;
        null !== OO && (OO.targetOutline.isVisible = null !== rD, null !== rD && OO.targetOutline.position.set(rD.x - eD[0] + .5, rD.y - eD[1] + .5, rD.z - eD[2] + .5), OO.needsRender = !0)
      }), [rD, eD]);
      return (0, rO.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: UO,
        children: [(0, rO.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: AO,
          style: {
            width: `${jO.width}px`,
            height: `${jO.height}px`
          },
          tabIndex: 0,
          "aria-label": ZO("3D heatmap"),
          onClick: () => {
            const OO = AO.current;
            if (null === OO) return;
            if (OO.focus({
                preventScroll: !0
              }), DD || !TD) return;
            const DO = OO.requestPointerLock();
            DO instanceof Promise ? DO.catch((OO => {
              OO instanceof DOMException && ("WrongDocumentError" === OO.name || "NotSupportedError" === OO.name) && SD(!1)
            })) : HD.current = !0
          },
          ...cD,
          onKeyDown: OO => {
            if (aD && BO.has(OO.code)) return OO.preventDefault(), void(() => {
              const OO = AO.current;
              null !== OO && document.pointerLockElement === OO ? (0, qO.c)() : null === OO || void 0 === OO || OO.blur()
            })();
            const DO = mO[OO.code];
            return aD && void 0 !== DO ? (OO.preventDefault(), void xO(DO)) : aD && (0, dO.d)("replayPlayPause", OO.code) && !(0, dO.d)("Zoom", OO.code) ? (OO.preventDefault(), void(OO.repeat || wO())) : aD && OO.code === FO ? (OO.preventDefault(), void pO()) : aD && OO.code === GO ? (OO.preventDefault(), void jD(null)) : aD && OO.code === bO ? (OO.preventDefault(), void AD((OO => !OO))) : void cD.onKeyDown(OO)
          },
          onFocus: () => {
            kD(!0)
          },
          onBlur: () => {
            kD(!1), cD.onBlur()
          }
        }), vO && (0, rO.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: ZO("3D view isn't available in this browser.")
        }), aD && (0, rO.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, rO.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: qD.position.map(((OO, DO) => (OO + eD[DO]).toFixed(2))).join(" ")
        }), sD && (0, rO.jsx)(QD, {
          heading: qD.heading,
          pitch: qD.pitch,
          onViewFrom: OO => {
            const DO = KD(OO, -1),
              MO = 0 === DO[1] ? {
                heading: Math.atan2(DO[0], DO[2]),
                pitch: 0
              } : {
                heading: qD.heading,
                pitch: DO[1] < 0 ? nO : -nO
              };
            jD(XD(lD, ND, fD, MO))
          },
          onTurn: (OO, DO) => {
            jD((MO => function(OO, DO, MO, TO) {
              return pD(OO, DO, {
                heading: OO.heading + MO * uD,
                pitch: Math.max(-nO, Math.min(nO, OO.pitch + TO * uD))
              })
            }(null !== MO && void 0 !== MO ? MO : hD.current.fittedView, wD(lD), OO, DO)))
          },
          onFlip: () => {
            jD((OO => function(OO, DO) {
              return pD(OO, DO, {
                heading: OO.heading + Math.PI,
                pitch: -OO.pitch
              })
            }(null !== OO && void 0 !== OO ? OO : hD.current.fittedView, wD(lD))))
          }
        }), null !== rD && (0, rO.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === CO ? ZO("studio:heatmapBlockReadout", {
            x: rD.x,
            y: rD.y,
            z: rD.z,
            count: (0, eO.M)(rD.value)
          }) : CO(rD.x, rD.y, rD.z, rD.value)
        }), (0, rO.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [PO, (0, rO.jsx)(fO.X, {
            active: null === RD,
            onClick: () => {
              jD(null)
            },
            children: (0, rO.jsx)(NO.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function QD(OO) {
      let {
        heading: DO,
        pitch: MO,
        onViewFrom: SO,
        onTurn: HO,
        onFlip: IO
      } = OO;
      const {
        t: uO
      } = (0, iO.E)(), kO = (0, TO.useRef)(null), aO = PD({
        heading: DO,
        pitch: MO
      }), QO = xD(DO), LO = sD(aO, QO), gO = SD + HD + 2, zO = TD.flatMap((OO => [1, -1].map((DO => {
        const MO = KD(OO.direction, DO);
        return {
          ...OO,
          sign: DO,
          direction: MO,
          endX: gO + UD(MO, QO) * SD,
          endY: gO - UD(MO, LO) * SD,
          depth: UD(MO, aO)
        }
      })))).sort(((OO, DO) => DO.depth - OO.depth));
      return (0, rO.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * gO,
        height: 2 * gO,
        "aria-hidden": !0,
        onPointerDown: OO => {
          var DO, MO;
          OO.currentTarget.setPointerCapture(OO.pointerId);
          const TO = OO.target,
            SO = TO.getAttribute("data-end");
          kO.current = {
            pointerId: OO.pointerId,
            x: OO.clientX,
            y: OO.clientY,
            travel: 0,
            side: null === SO ? null : null !== (DO = null === (MO = zO[Number(SO)]) || void 0 === MO ? void 0 : MO.direction) && void 0 !== DO ? DO : null,
            isOnMiddle: TO.hasAttribute("data-middle")
          }
        },
        onPointerMove: OO => {
          const DO = kO.current;
          if (null === DO || DO.pointerId !== OO.pointerId) return;
          const MO = OO.clientX - DO.x,
            TO = OO.clientY - DO.y;
          DO.x = OO.clientX, DO.y = OO.clientY, DO.travel += Math.abs(MO) + Math.abs(TO), DO.travel >= kD && HO(MO, TO)
        },
        onPointerUp: OO => {
          const DO = kO.current;
          kO.current = null, null === DO || DO.pointerId !== OO.pointerId || DO.travel >= kD || (null !== DO.side ? SO(DO.side) : DO.isOnMiddle && IO())
        },
        onPointerCancel: () => {
          kO.current = null
        },
        children: [zO.map(((OO, DO) => {
          const MO = OO.sign > 0;
          return (0, rO.jsxs)("g", {
            children: [(0, rO.jsx)("line", {
              x1: gO,
              y1: gO,
              x2: OO.endX,
              y2: OO.endY,
              stroke: OO.colour,
              strokeOpacity: MO ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, rO.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": DO,
              cx: OO.endX,
              cy: OO.endY,
              r: MO ? HD : HD - 1,
              fill: OO.colour,
              fillOpacity: MO ? 1 : .3,
              stroke: OO.colour,
              strokeWidth: MO ? 0 : 1.5,
              children: (0, rO.jsx)("title", {
                children: `${uO("View from")} ${MO?"+":"\u2212"}${OO.name}`
              })
            }), MO && (0, rO.jsx)("text", {
              pointerEvents: "none",
              x: OO.endX,
              y: OO.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: OO.name
            })]
          }, `${MO?"+":"-"}${OO.name}`)
        })), (0, rO.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: gO,
          cy: gO,
          r: ID,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, rO.jsx)("title", {
            children: uO("View from the opposite side")
          })
        })]
      })
    }

    function LD(OO) {
      var DO, MO, TO;
      const {
        chunkGridOrigin: SO,
        camera: HO
      } = OO;
      if (null === SO) return;
      const IO = [HO.position.x, HO.position.y, HO.position.z],
        uO = [0, 2].map((OO => Math.floor((IO[OO] + SO[OO]) / yO.g.UL))),
        kO = OO.chunkGridCentre;
      if (null !== kO && kO.every(((OO, DO) => OO === uO[DO]))) return;
      const LO = null === (DO = null === (MO = OO.chunkGrid) || void 0 === MO ? void 0 : MO.isVisible) || void 0 === DO || DO;
      null === (TO = OO.chunkGrid) || void 0 === TO || TO.dispose();
      const [gO, zO] = [0, 2].map(((OO, DO) => {
        const MO = [];
        for (let TO = uO[DO] - VO; TO <= uO[DO] + VO + 1; TO++) MO.push(TO * yO.g.UL - SO[OO]);
        return MO
      })), EO = -SO[1], PO = [];
      for (const aO of zO) PO.push([new QO.k(gO[0], EO, aO), new QO.k(gO[gO.length - 1], EO, aO)]);
      for (const aO of gO) PO.push([new QO.k(aO, EO, zO[0]), new QO.k(aO, EO, zO[zO.length - 1])]);
      const xO = sO("Heatmap3DChunkGrid", {
        lines: PO
      }, OO.TO);
      xO.color = new aO.d(.45, .6, .78), xO.dW = !1, xO.isVisible = LO, OO.chunkGrid = xO, OO.chunkGridCentre = uO, OO.needsRender = !0
    }

    function gD(OO, DO, MO, TO) {
      OO.kN("matrix", function(OO, DO) {
        const MO = new Float32Array(16 * DO);
        for (let TO = 0; TO < DO; TO++) {
          const DO = 16 * TO;
          MO[DO] = 1, MO[DO + 5] = 1, MO[DO + 10] = 1, MO[DO + 12] = OO[3 * TO], MO[DO + 13] = OO[3 * TO + 1], MO[DO + 14] = OO[3 * TO + 2], MO[DO + 15] = 1
        }
        return MO
      }(DO, TO), 16, !0), OO.kN("color", MO, 4, !0), OO.isVisible = TO > 0
    }

    function zD(OO) {
      const {
        camera: DO,
        translucent: MO
      } = OO, TO = [DO.position.x, DO.position.y, DO.position.z], SO = OO.translucentSortedFrom;
      if (null !== SO && Math.hypot(TO[0] - SO[0], TO[1] - SO[1], TO[2] - SO[2]) < vO) return;
      OO.translucentSortedFrom = TO;
      const HO = new Float64Array(MO.count),
        IO = new Uint32Array(MO.count);
      for (let aO = 0; aO < MO.count; aO++) {
        const OO = MO.Qz[3 * aO] - TO[0],
          DO = MO.Qz[3 * aO + 1] - TO[1],
          SO = MO.Qz[3 * aO + 2] - TO[2];
        HO[aO] = OO * OO + DO * DO + SO * SO, IO[aO] = aO
      }
      IO.sort(((OO, DO) => HO[DO] - HO[OO]));
      const uO = new Float32Array(3 * MO.count),
        kO = new Float32Array(4 * MO.count);
      IO.forEach(((OO, DO) => {
        uO.set(MO.Qz.subarray(3 * OO, 3 * OO + 3), 3 * DO), kO.set(MO.colours.subarray(4 * OO, 4 * OO + 4), 4 * DO)
      })), gD(OO.translucentCells, uO, kO, MO.count), OO.needsRender = !0
    }

    function ED(OO, DO) {
      const MO = (MO, TO, SO) => new QO.k(0 === MO ? OO[0] : DO[0], 0 === TO ? OO[1] : DO[1], 0 === SO ? OO[2] : DO[2]),
        TO = [];
      for (const SO of [0, 1])
        for (const OO of [0, 1]) TO.push([MO(0, SO, OO), MO(1, SO, OO)], [MO(SO, 0, OO), MO(SO, 1, OO)], [MO(SO, OO, 0), MO(SO, OO, 1)]);
      return TO
    }

    function PD(OO) {
      return [Math.sin(OO.heading) * Math.cos(OO.pitch), -Math.sin(OO.pitch), Math.cos(OO.heading) * Math.cos(OO.pitch)]
    }

    function xD(OO) {
      return [Math.cos(OO), 0, -Math.sin(OO)]
    }

    function XD(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: OD,
        pitch: DD
      };
      const SO = [OO.max[0] - OO.min[0], OO.max[1] - OO.min[1], OO.max[2] - OO.min[2]],
        HO = PD(TO),
        IO = xD(TO.heading),
        uO = sD(HO, IO),
        kO = Math.tan(MO / 2),
        aO = kO * DO;
      let QO = 1;
      for (const LO of [-SO[0] / 2, SO[0] / 2])
        for (const OO of [-SO[1] / 2, SO[1] / 2])
          for (const DO of [-SO[2] / 2, SO[2] / 2]) {
            const MO = [LO, OO, DO],
              TO = UD(MO, HO);
            QO = Math.max(QO, Math.abs(UD(MO, IO)) / aO - TO, Math.abs(UD(MO, uO)) / kO - TO)
          }
      return {
        position: ZD([OO.min[0] + SO[0] / 2, OO.min[1] + SO[1] / 2, OO.min[2] + SO[2] / 2], KD(HO, -QO * MD)),
        heading: TO.heading,
        pitch: TO.pitch
      }
    }

    function pD(OO, DO, MO) {
      const TO = CD(OO),
        SO = CD(MO),
        HO = ZD(OO.position, KD(DO, -1)),
        IO = [0, 1, 2].reduce(((OO, DO) => ZD(OO, KD(SO[DO], UD(HO, TO[DO])))), [0, 0, 0]);
      return {
        position: ZD(DO, IO),
        heading: MO.heading,
        pitch: MO.pitch
      }
    }

    function wD(OO) {
      return KD(ZD(OO.min, OO.max), .5)
    }

    function CD(OO) {
      const DO = PD(OO),
        MO = xD(OO.heading);
      return [DO, MO, sD(DO, MO)]
    }

    function ZD(OO, DO) {
      return [OO[0] + DO[0], OO[1] + DO[1], OO[2] + DO[2]]
    }

    function KD(OO, DO) {
      return [OO[0] * DO, OO[1] * DO, OO[2] * DO]
    }

    function UD(OO, DO) {
      return OO[0] * DO[0] + OO[1] * DO[1] + OO[2] * DO[2]
    }

    function sD(OO, DO) {
      return [OO[1] * DO[2] - OO[2] * DO[1], OO[2] * DO[0] - OO[0] * DO[2], OO[0] * DO[1] - OO[1] * DO[0]]
    }
  },
  42106: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      f: () => SO,
      g: () => gO,
      i: () => LO,
      l: () => uO,
      o: () => EO,
      r: () => PO,
      t: () => aO,
      x: () => kO,
      y: () => QO
    });
    const TO = Math.PI / 2 - .001,
      SO = .0066 * Math.PI / 180,
      HO = 2 * Math.PI,
      IO = 1e-9;

    function uO(OO, DO) {
      DO.heading = OO.heading, DO.pitch = OO.pitch
    }

    function kO(OO, DO) {
      const MO = DO - OO;
      return MO - HO * Math.floor((MO + Math.PI) / HO)
    }

    function aO(OO) {
      if (!Number.isFinite(OO)) return OO;
      const DO = OO - HO * Math.floor(OO / HO);
      return DO < HO ? DO : 0
    }

    function QO(OO, DO) {
      return OO + kO(OO, DO)
    }

    function LO(OO) {
      return Math.max(-TO, Math.min(TO, OO))
    }

    function gO(OO, DO, MO) {
      const TO = Math.cos(DO);
      return MO[0] = TO * Math.sin(OO), MO[1] = -Math.sin(DO), MO[2] = TO * Math.cos(OO), MO
    }

    function zO(OO, DO, MO, TO) {
      const SO = Math.sqrt(OO * OO + MO * MO);
      return SO < IO && Math.abs(DO) < IO || (SO >= IO && (TO.heading = Math.atan2(OO, MO)), TO.pitch = LO(Math.atan2(-DO, SO) + 0)), TO
    }

    function EO(OO, DO) {
      return zO(OO[0], OO[1], OO[2], DO)
    }

    function PO(OO, DO, MO) {
      return zO(DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2], MO)
    }
  },
  43701: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(4205),
      SO = MO(4209);

    function HO() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function IO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
      (0, SO.r)(TO.i.PointerLock, TO.k.Releasing, 0, 0, 0), OO()
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);