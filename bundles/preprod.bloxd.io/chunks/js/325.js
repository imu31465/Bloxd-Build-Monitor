export const id = 325;
export const ids = [325];
export const modules = {
  43093: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => pJ
    });
    FD(9234);
    var kD = FD(66),
      sD = FD(43101),
      UD = FD(43382),
      xD = FD(43510),
      dD = FD(43555),
      uD = FD(43565),
      pD = FD(43680),
      zD = FD(43682),
      jD = FD(43276),
      tD = FD(43340),
      eD = FD(43691),
      yD = FD(43704),
      hD = FD(43721);

    function rD(DD) {
      let JD = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const FD = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        kD = [],
        sD = DD.width || DD.size || 1,
        UD = DD.height || DD.size || 1,
        xD = DD.depth || DD.size || 1,
        dD = DD.wrap || !1;
      let uD = void 0 === DD.topBaseAt ? 1 : DD.topBaseAt,
        pD = void 0 === DD.bottomBaseAt ? 0 : DD.bottomBaseAt;
      uD = (uD + 4) % 4, pD = (pD + 4) % 4;
      let zD = [2, 0, 3, 1][uD],
        eD = [2, 0, 1, 3][pD],
        rD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (dD) {
        JD = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], rD = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let DD = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          FD = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const kD = [17, 18, 19, 16],
          sD = [22, 23, 20, 21];
        for (; zD > 0;) DD.unshift(DD.pop()), kD.unshift(kD.pop()), zD--;
        for (; eD > 0;) FD.unshift(FD.pop()), sD.unshift(sD.pop()), eD--;
        DD = DD.flat(), FD = FD.flat(), rD = rD.concat(DD).concat(FD), JD.push(kD[0], kD[2], kD[3], kD[0], kD[1], kD[2]), JD.push(sD[0], sD[2], sD[3], sD[0], sD[1], sD[2])
      }
      const GD = [sD / 2, UD / 2, xD / 2],
        BD = rD.reduce(((DD, JD, FD) => DD.concat(JD * GD[FD % 3])), []),
        LD = 0 === DD.sideOrientation ? 0 : DD.sideOrientation || yD.c.DEFAULTSIDE,
        SD = DD.faceUV || new Array(6),
        fD = DD.faceColors,
        nD = [];
      for (let yD = 0; yD < 6; yD++) void 0 === SD[yD] && (SD[yD] = new jD.m(0, 0, 1, 1)), fD && void 0 === fD[yD] && (fD[yD] = new tD.h(1, 1, 1, 1));
      for (let jD = 0; jD < 6; jD++)
        if (kD.push(SD[jD].z, hD.c ? 1 - SD[jD].w : SD[jD].w), kD.push(SD[jD].x, hD.c ? 1 - SD[jD].w : SD[jD].w), kD.push(SD[jD].x, hD.c ? 1 - SD[jD].y : SD[jD].y), kD.push(SD[jD].z, hD.c ? 1 - SD[jD].y : SD[jD].y), fD)
          for (let DD = 0; DD < 4; DD++) nD.push(fD[jD].r, fD[jD].g, fD[jD].b, fD[jD].a);
      yD.c._ComputeSides(LD, BD, JD, FD, kD, DD.frontUVs, DD.backUVs);
      const qD = new yD.c;
      if (qD.indices = JD, qD.positions = BD, qD.normals = FD, qD.uvs = kD, fD) {
        const DD = LD === yD.c.DOUBLESIDE ? nD.concat(nD) : nD;
        qD.colors = DD
      }
      return qD
    }

    function GD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = new eD.b(DD, FD);
      JD.sideOrientation = eD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
      return rD(JD).applyToMesh(kD, JD.updatable), kD
    }
    let BD = !1;
    BD || (BD = !0, yD.c.CreateBox = rD, eD.b.CreateBox = function(DD, JD) {
      return GD(DD, {
        size: JD,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var LD = FD(43737),
      SD = FD(43442),
      fD = FD(43127);

    function nD(DD) {
      const JD = [],
        FD = [],
        kD = DD.lines,
        sD = DD.colors,
        UD = [];
      let xD = 0;
      for (let uD = 0; uD < kD.length; uD++) {
        const DD = kD[uD];
        for (let kD = 0; kD < DD.length; kD++) {
          const {
            x: dD,
            y: pD,
            z: zD
          } = DD[kD];
          if (FD.push(dD, pD, zD), sD) {
            const DD = sD[uD],
              {
                r: JD,
                g: FD,
                b: xD,
                a: dD
              } = DD[kD];
            UD.push(JD, FD, xD, dD)
          }
          kD > 0 && (JD.push(xD - 1), JD.push(xD)), xD++
        }
      }
      const dD = new yD.c;
      return dD.indices = JD, dD.positions = FD, sD && (dD.colors = UD), dD
    }

    function qD(DD) {
      const JD = DD.dashSize || 3,
        FD = DD.gapSize || 1,
        kD = DD.dashNb || 200,
        sD = DD.points,
        UD = [],
        xD = [],
        dD = jD.l.Zero();
      let uD, pD, zD, tD = 0,
        eD = 0;
      for (zD = 0; zD < sD.length - 1; zD++) sD[zD + 1].subtractToRef(sD[zD], dD), tD += dD.length();
      const hD = tD / kD,
        rD = JD * hD / (JD + FD);
      for (zD = 0; zD < sD.length - 1; zD++) {
        sD[zD + 1].subtractToRef(sD[zD], dD), uD = Math.floor(dD.length() / hD), dD.normalize();
        for (let DD = 0; DD < uD; DD++) pD = hD * DD, UD.push(sD[zD].x + pD * dD.x, sD[zD].y + pD * dD.y, sD[zD].z + pD * dD.z), UD.push(sD[zD].x + (pD + rD) * dD.x, sD[zD].y + (pD + rD) * dD.y, sD[zD].z + (pD + rD) * dD.z), xD.push(eD, eD + 1), eD += 2
      }
      const GD = new yD.c;
      return GD.positions = UD, GD.indices = xD, GD
    }

    function ID(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = JD.instance,
        sD = JD.lines,
        UD = JD.colors;
      if (kD) {
        const DD = kD.getVerticesData(SD.k.PositionKind);
        let JD, FD;
        UD && (JD = kD.getVerticesData(SD.k.ColorKind));
        let xD = 0,
          dD = 0;
        for (let kD = 0; kD < sD.length; kD++) {
          const uD = sD[kD];
          for (let sD = 0; sD < uD.length; sD++) DD[xD] = uD[sD].x, DD[xD + 1] = uD[sD].y, DD[xD + 2] = uD[sD].z, UD && JD && (FD = UD[kD], JD[dD] = FD[sD].r, JD[dD + 1] = FD[sD].g, JD[dD + 2] = FD[sD].b, JD[dD + 3] = FD[sD].a, dD += 4), xD += 3
        }
        return kD.updateVerticesData(SD.k.PositionKind, DD, !1, !1), UD && JD && kD.updateVerticesData(SD.k.ColorKind, JD, !1, !1), kD.refreshBoundingInfo(), kD
      }
      const xD = !!UD,
        dD = new LD.d(DD, FD, null, void 0, void 0, xD, JD.useVertexAlpha, JD.material);
      return nD(JD).applyToMesh(dD, JD.updatable), dD
    }

    function cD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = JD.colors ? [JD.colors] : null;
      return ID(DD, {
        lines: [JD.points],
        updatable: JD.updatable,
        instance: JD.instance,
        colors: kD,
        useVertexAlpha: JD.useVertexAlpha,
        material: JD.material
      }, FD)
    }

    function CD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = JD.points,
        sD = JD.instance,
        UD = JD.gapSize || 1,
        xD = JD.dashSize || 3;
      if (sD) {
        const DD = DD => {
          const JD = jD.l.Zero(),
            FD = DD.length / 6;
          let UD, xD, dD, uD, pD = 0,
            zD = 0;
          for (dD = 0; dD < kD.length - 1; dD++) kD[dD + 1].subtractToRef(kD[dD], JD), pD += JD.length();
          const tD = pD / FD,
            eD = sD._creationDataStorage.dashSize,
            yD = eD * tD / (eD + sD._creationDataStorage.gapSize);
          for (dD = 0; dD < kD.length - 1; dD++)
            for (kD[dD + 1].subtractToRef(kD[dD], JD), UD = Math.floor(JD.length() / tD), JD.normalize(), uD = 0; uD < UD && zD < DD.length;) xD = tD * uD, DD[zD] = kD[dD].x + xD * JD.x, DD[zD + 1] = kD[dD].y + xD * JD.y, DD[zD + 2] = kD[dD].z + xD * JD.z, DD[zD + 3] = kD[dD].x + (xD + yD) * JD.x, DD[zD + 4] = kD[dD].y + (xD + yD) * JD.y, DD[zD + 5] = kD[dD].z + (xD + yD) * JD.z, zD += 6, uD++;
          for (; zD < DD.length;) DD[zD] = kD[dD].x, DD[zD + 1] = kD[dD].y, DD[zD + 2] = kD[dD].z, zD += 3
        };
        return (JD.dashNb || JD.dashSize || JD.gapSize || JD.useVertexAlpha || JD.material) && fD.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), sD.updateMeshPositions(DD, !1), sD
      }
      const dD = new LD.d(DD, FD, null, void 0, void 0, void 0, JD.useVertexAlpha, JD.material);
      return qD(JD).applyToMesh(dD, JD.updatable), dD._creationDataStorage = new eD.h, dD._creationDataStorage.dashSize = xD, dD._creationDataStorage.gapSize = UD, dD
    }
    let ZD = !1;
    ZD || (ZD = !0, yD.c.CreateLineSystem = nD, yD.c.CreateDashedLines = qD, eD.b.CreateLines = function(DD, JD) {
      return cD(DD, {
        points: JD,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, eD.b.CreateDashedLines = function(DD, JD, FD, kD, sD) {
      return CD(DD, {
        points: JD,
        dashSize: FD,
        gapSize: kD,
        dashNb: sD,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    FD(43745);
    var VD = FD(409),
      bD = FD(870),
      TD = FD(1447),
      iD = FD(18),
      mD = FD(5516),
      KD = FD(1862),
      ED = FD(1788),
      YD = FD(9225),
      MD = FD(9242),
      ND = FD(43754),
      aD = FD(42161),
      RD = FD(1349);
    const HD = 1.2,
      oD = .2,
      gD = new Set(["Escape", "KeyG"]),
      vD = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      PD = "ArrowUp",
      lD = new Set([...Object.keys(vD), PD, "ArrowDown"]),
      OD = 32,
      QD = 1,
      XD = 10,
      wD = "F4",
      WD = "Period",
      AD = Math.PI / 2 - .001,
      DJ = Math.PI / 6,
      JJ = Math.PI / 6,
      FJ = 1.08,
      kJ = [{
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
      sJ = 24,
      UJ = 7,
      xJ = 4,
      dJ = .01,
      uJ = 4;

    function pJ(DD) {
      let {
        heatmap: JD,
        scale: FD,
        fullyOpaqueFrom: jD,
        bounds: tD,
        fitBounds: eD,
        schematic: yD,
        controls: hD,
        onStepTime: rD,
        onShowAllTime: BD,
        onTogglePlaying: LD,
        getReadout: SD = null
      } = DD;
      const {
        t: fD
      } = (0, TD.I)(), {
        clientEscMenuOptions: nD
      } = (0, iD.p)(["clientEscMenuOptions"]), qD = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), CD = (0, kD.useRef)(null), ZD = (0, mD.e)(qD), [QD, DJ] = (0, kD.useState)(!1), [JJ, FJ] = (0, kD.useState)(!1), [kJ, sJ] = (0, kD.useState)(!0), UJ = (0, kD.useRef)(!1), [xJ, uJ] = (0, kD.useState)(!1), pJ = JJ || !kJ && xJ, [SJ, qJ] = (0, kD.useState)(!1), [IJ, cJ] = (0, kD.useState)(!0), [CJ, ZJ] = (0, kD.useState)(null), VJ = tD.min, [bJ, TJ] = (0, kD.useState)(VJ);
      bJ[0] === VJ[0] && bJ[1] === VJ[1] && bJ[2] === VJ[2] || (TJ(VJ), null !== CJ && ZJ({
        ...CJ,
        position: fJ(CJ.position, fJ(bJ, nJ(VJ, -1)))
      }));
      const iJ = (0, kD.useMemo)((() => function(DD) {
          return [DD.max[0] - DD.min[0] + 1, DD.max[1] - DD.min[1] + 1, DD.max[2] - DD.min[2] + 1]
        }(tD)), [tD]),
        mJ = (0, kD.useMemo)((() => function(DD, JD) {
          const FD = [],
            kD = [];
          for (const [sD, UD] of Object.entries(DD.frequencies)) {
            const DD = Number(sD);
            for (const [sD, xD] of Object.entries(UD)) {
              const UD = Number(sD);
              for (const [sD, dD] of Object.entries(xD)) dD <= 0 || (FD.push(DD - JD[0], UD - JD[1], Number(sD) - JD[2]), kD.push(dD))
            }
          }
          return {
            positions: Int32Array.from(FD),
            values: Float64Array.from(kD),
            count: kD.length
          }
        }(JD, VJ)), [JD, VJ]),
        KJ = HD * nD.cameraFOV / 100,
        EJ = ZD.height > 0 ? ZD.width / ZD.height : 1,
        YJ = (0, kD.useMemo)((() => function(DD, JD) {
          return {
            min: [DD.min[0] - JD[0], DD.min[1] - JD[1], DD.min[2] - JD[2]],
            max: [DD.max[0] - JD[0] + 1, DD.max[1] - JD[1] + 1, DD.max[2] - JD[2] + 1]
          }
        }(eD, VJ)), [eD, VJ]),
        MJ = GJ(YJ, EJ, KJ),
        NJ = null !== CJ && void 0 !== CJ ? CJ : MJ,
        aJ = (0, kD.useRef)({
          fittedView: MJ,
          fieldOfView: KJ,
          mouseSensitivity: nD.mouseSensitivity,
          canLock: kJ
        });
      aJ.current = {
        fittedView: MJ,
        fieldOfView: KJ,
        mouseSensitivity: nD.mouseSensitivity,
        canLock: kJ
      };
      const RJ = (0, kD.useMemo)((() => {
          if (!pJ) return null;
          const DD = (DD, FD, kD) => {
              var sD, UD, xD;
              return null !== (sD = null === (UD = JD.frequencies[DD + VJ[0]]) || void 0 === UD || null === (xD = UD[FD + VJ[1]]) || void 0 === xD ? void 0 : xD[kD + VJ[2]]) && void 0 !== sD ? sD : 0
            },
            kD = function(DD, JD, FD, kD) {
              let sD = 0,
                UD = 1 / 0;
              for (const jD of [0, 1, 2]) {
                if (0 === JD[jD]) {
                  if (DD[jD] < 0 || DD[jD] > FD[jD]) return null;
                  continue
                }
                const kD = (0 - DD[jD]) / JD[jD],
                  xD = (FD[jD] - DD[jD]) / JD[jD];
                sD = Math.max(sD, Math.min(kD, xD)), UD = Math.min(UD, Math.max(kD, xD))
              }
              if (sD > UD) return null;
              const xD = [0, 1, 2].map((kD => Math.min(FD[kD] - 1, Math.max(0, Math.floor(DD[kD] + JD[kD] * sD))))),
                dD = [0, 1, 2].map((DD => Math.sign(JD[DD]))),
                uD = [0, 1, 2].map((FD => {
                  if (0 === dD[FD]) return 1 / 0;
                  return ((dD[FD] > 0 ? xD[FD] + 1 : xD[FD]) - DD[FD]) / JD[FD]
                })),
                pD = [0, 1, 2].map((DD => 0 === dD[DD] ? 1 / 0 : Math.abs(1 / JD[DD])));
              let zD = null;
              for (;;) {
                const DD = kD(xD[0], xD[1], xD[2]);
                if (DD >= 1) return xD;
                DD > 0 && (zD = [xD[0], xD[1], xD[2]]);
                const JD = uD[0] < uD[1] ? uD[0] < uD[2] ? 0 : 2 : uD[1] < uD[2] ? 1 : 2;
                if (uD[JD] > UD) return zD;
                if (xD[JD] += dD[JD], uD[JD] += pD[JD], xD[JD] < 0 || xD[JD] >= FD[JD]) return zD
              }
            }(NJ.position, hJ(NJ), iJ, ((JD, kD, sD) => (0, YD.w)(DD(JD, kD, sD), FD, jD)));
          return null === kD ? null : {
            x: kD[0] + VJ[0],
            y: kD[1] + VJ[1],
            z: kD[2] + VJ[2],
            value: DD(kD[0], kD[1], kD[2])
          }
        }), [pJ, JD, VJ, NJ, iJ, FD, jD]),
        {
          keyHandlers: HJ
        } = (0, MD.d)({
          isEnabled: pJ,
          claimedKeyCodes: lD,
          gy: DD => {
            ZJ((JD => function(DD, JD) {
              const FD = [Math.sin(DD.heading), 0, Math.cos(DD.heading)],
                kD = fJ(fJ(nJ(FD, JD.forward), nJ(rJ(DD.heading), JD.right)), [0, JD.up, 0]);
              return {
                ...DD,
                position: fJ(DD.position, kD)
              }
            }(null !== JD && void 0 !== JD ? JD : aJ.current.fittedView, DD)))
          },
          onZoomChange: qJ
        });
      (0, kD.useEffect)((() => {
        const DD = cD.current;
        if (!DD) return;
        let JD;
        try {
          JD = function(DD, JD) {
            const FD = new sD.d(DD, !0, {
                stencil: !1
              }, !0),
              kD = new UD.d(FD),
              [jD, tD, eD] = YD.K;
            kD.clearColor = new pD.f(jD / 255, tD / 255, eD / 255, 1);
            const yD = new xD.e("Heatmap3DCamera", zD.g.Zero(), kD);
            yD.fov = JD, yD.minZ = .05;
            const hD = new dD.b("Heatmap3DLight", new zD.g(.4, 1, -.6), kD);
            hD.diffuse = pD.d.White(), hD.groundColor = pD.d.Black(), hD.specular = pD.d.Black();
            const rD = new uD.c("Heatmap3DCellMaterial", kD);
            rD.diffuseColor = new pD.d(.4, .4, .4), rD.emissiveColor = new pD.d(.62, .62, .62), rD.specularColor = pD.d.Black();
            const BD = GD("Heatmap3DCells", {
              size: 1
            }, kD);
            BD.material = rD, BD.pM = !1, BD.rM = !0, BD.isVisible = !1;
            const LD = GD("Heatmap3DTranslucentCells", {
              size: 1
            }, kD);
            LD.material = rD, LD.hasVertexAlpha = !0, LD.pM = !1, LD.rM = !0, LD.isVisible = !1;
            const SD = new uD.c("Heatmap3DSchematicMaterial", kD);
            SD.diffuseColor = new pD.d(.6, .6, .6), SD.emissiveColor = new pD.d(.4, .4, .4), SD.specularColor = pD.d.Black();
            const fD = GD("Heatmap3DSchematicBlocks", {
              size: 1
            }, kD);
            fD.material = SD, fD.pM = !1, fD.rM = !0, fD.isVisible = !1;
            const nD = ID("Heatmap3DTarget", {
              lines: yJ([-.52, -.52, -.52], [.52, .52, .52])
            }, kD);
            return nD.color = new pD.d(.06, .14, .23), nD.renderingGroupId = 1, nD.pM = !1, nD.isVisible = !1, {
              engine: FD,
              OF: kD,
              camera: yD,
              cells: BD,
              translucentCells: LD,
              translucent: {
                Se: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: fD,
              targetOutline: nD,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: JD,
              needsRender: !0
            }
          }(DD, aJ.current.fieldOfView)
        } catch (FD) {
          return console.error("Failed to start the 3D heatmap", FD), void DJ(!0)
        }
        return CD.current = JD, JD.engine.runRenderLoop((() => {
          const DD = JD.camera;
          DD.fov !== JD.targetFieldOfView && (DD.fov += (JD.targetFieldOfView - DD.fov) * (DD.fov > JD.targetFieldOfView ? .3 : .2), Math.abs(JD.targetFieldOfView - DD.fov) < 5e-4 && (DD.fov = JD.targetFieldOfView), JD.needsRender = !0), JD.needsRender && (JD.OF.render(), JD.needsRender = !JD.OF.isReady() || !JD.engine.areAllEffectsReady())
        })), () => {
          CD.current = null, JD.engine.dispose()
        }
      }), []), (0, kD.useEffect)((() => {
        const DD = cD.current;
        if (!DD) return;
        const JD = () => {
            UJ.current = !1, FJ(document.pointerLockElement === DD)
          },
          FD = () => {
            UJ.current && (UJ.current = !1, sJ(!1))
          },
          kD = JD => {
            const FD = !aJ.current.canLock && document.activeElement === DD && 0 !== (1 & JD.buttons);
            if (document.pointerLockElement !== DD && !FD) return;
            const kD = aJ.current.mouseSensitivity * aD.e;
            ZJ((DD => function(DD, JD, FD) {
              const kD = 2 * Math.PI;
              return {
                ...DD,
                heading: ((DD.heading + JD) % kD + kD) % kD,
                pitch: Math.max(-AD, Math.min(AD, DD.pitch + FD))
              }
            }(null !== DD && void 0 !== DD ? DD : aJ.current.fittedView, JD.movementX * kD, JD.movementY * kD)))
          };
        return document.addEventListener("pointerlockchange", JD), document.addEventListener("pointerlockerror", FD), document.addEventListener("pointermove", kD), () => {
          document.removeEventListener("pointerlockchange", JD), document.removeEventListener("pointerlockerror", FD), document.removeEventListener("pointermove", kD), document.pointerLockElement === DD && (0, ND.c)()
        }
      }), []), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && 0 !== ZD.width && 0 !== ZD.height && (DD.engine.resize(), DD.needsRender = !0)
      }), [ZD.width, ZD.height]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && (DD.targetFieldOfView = KJ * (SJ ? oD : 1))
      }), [KJ, SJ]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && function(DD, JD, FD, kD) {
          const sD = [],
            UD = [],
            xD = [],
            dD = [];
          for (let uD = 0; uD < JD.count; uD++) {
            const DD = JD.values[uD],
              pD = (0, YD.w)(DD, FD, kD);
            if (pD <= 0) continue;
            const [zD, jD, tD] = (0, YD.n)((0, YD.E)(DD, FD)), eD = pD >= 1;
            (eD ? sD : xD).push(JD.positions[3 * uD] + .5, JD.positions[3 * uD + 1] + .5, JD.positions[3 * uD + 2] + .5), (eD ? UD : dD).push(zD / 255, jD / 255, tD / 255, pD)
          }
          tJ(DD.cells, Float32Array.from(sD), Float32Array.from(UD), UD.length / 4), DD.translucent = {
            Se: Float32Array.from(xD),
            colours: Float32Array.from(dD),
            count: dD.length / 4
          }, DD.translucentSortedFrom = null, eJ(DD), DD.needsRender = !0
        }(DD, mJ, FD, jD)
      }), [mJ, FD, jD]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && function(DD, JD) {
          DD.chunkGridOrigin = JD, DD.chunkGridCentre = null, jJ(DD)
        }(DD, tD.min)
      }), [tD]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && function(DD, JD, FD) {
          const kD = [],
            sD = [];
          if (null !== JD) {
            const {
              positions: DD,
              colours: UD,
              count: xD
            } = JD.surface;
            for (let JD = 0; JD < xD; JD++) {
              const xD = [DD[3 * JD], DD[3 * JD + 1], DD[3 * JD + 2]];
              [0, 1, 2].every((DD => xD[DD] >= FD.min[DD] - OD && xD[DD] <= FD.max[DD] + OD)) && (kD.push(xD[0] - FD.min[0] + .5, xD[1] - FD.min[1] + .5, xD[2] - FD.min[2] + .5), sD.push(UD[3 * JD] / 255, UD[3 * JD + 1] / 255, UD[3 * JD + 2] / 255, 1))
            }
          }
          tJ(DD.schematicBlocks, Float32Array.from(kD), Float32Array.from(sD), sD.length / 4), DD.needsRender = !0
        }(DD, yD, tD)
      }), [yD, tD]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && null !== DD.chunkGrid && (DD.chunkGrid.isVisible = IJ, DD.needsRender = !0)
      }), [IJ, tD]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && function(DD, JD, FD) {
          const {
            camera: kD
          } = DD;
          kD.position.set(JD.position[0], JD.position[1], JD.position[2]), kD.rotation.set(JD.pitch, JD.heading, 0);
          const sD = (XD + 1) * bD.g.cj * Math.sqrt(3);
          kD.maxZ = Math.max(sD, Math.hypot(...fJ(JD.position, nJ(LJ({
            min: [0, 0, 0],
            max: FD
          }), -1))) + 2 * Math.hypot(...FD)), jJ(DD), eJ(DD), DD.needsRender = !0
        }(DD, NJ, iJ)
      }), [NJ, iJ]), (0, kD.useEffect)((() => {
        const DD = CD.current;
        null !== DD && (DD.targetOutline.isVisible = null !== RJ, null !== RJ && DD.targetOutline.position.set(RJ.x - VJ[0] + .5, RJ.y - VJ[1] + .5, RJ.z - VJ[2] + .5), DD.needsRender = !0)
      }), [RJ, VJ]);
      return (0, RD.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: qD,
        children: [(0, RD.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: cD,
          style: {
            width: `${ZD.width}px`,
            height: `${ZD.height}px`
          },
          tabIndex: 0,
          "aria-label": fD("3D heatmap"),
          onClick: () => {
            const DD = cD.current;
            if (null === DD) return;
            if (DD.focus({
                preventScroll: !0
              }), JJ || !kJ) return;
            const JD = DD.requestPointerLock();
            JD instanceof Promise ? JD.catch((DD => {
              DD instanceof DOMException && ("WrongDocumentError" === DD.name || "NotSupportedError" === DD.name) && sJ(!1)
            })) : UJ.current = !0
          },
          ...HJ,
          onKeyDown: DD => {
            if (pJ && gD.has(DD.code)) return DD.preventDefault(), void(() => {
              const DD = cD.current;
              null !== DD && document.pointerLockElement === DD ? (0, ND.c)() : null === DD || void 0 === DD || DD.blur()
            })();
            const JD = vD[DD.code];
            return pJ && void 0 !== JD ? (DD.preventDefault(), void rD(JD)) : pJ && (0, MD.c)("replayPlayPause", DD.code) && !(0, MD.c)("Zoom", DD.code) ? (DD.preventDefault(), void(DD.repeat || LD())) : pJ && DD.code === PD ? (DD.preventDefault(), void BD()) : pJ && DD.code === WD ? (DD.preventDefault(), void ZJ(null)) : pJ && DD.code === wD ? (DD.preventDefault(), void cJ((DD => !DD))) : void HJ.onKeyDown(DD)
          },
          onFocus: () => {
            uJ(!0)
          },
          onBlur: () => {
            uJ(!1), HJ.onBlur()
          }
        }), QD && (0, RD.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: fD("3D view isn't available in this browser.")
        }), pJ && (0, RD.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, RD.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: NJ.position.map(((DD, JD) => (DD + VJ[JD]).toFixed(2))).join(" ")
        }), IJ && (0, RD.jsx)(zJ, {
          heading: NJ.heading,
          pitch: NJ.pitch,
          onViewFrom: DD => {
            const JD = nJ(DD, -1),
              FD = 0 === JD[1] ? {
                heading: Math.atan2(JD[0], JD[2]),
                pitch: 0
              } : {
                heading: NJ.heading,
                pitch: JD[1] < 0 ? AD : -AD
              };
            ZJ(GJ(YJ, EJ, KJ, FD))
          },
          onTurn: (DD, JD) => {
            ZJ((FD => function(DD, JD, FD, kD) {
              return BJ(DD, JD, {
                heading: DD.heading + FD * dJ,
                pitch: Math.max(-AD, Math.min(AD, DD.pitch + kD * dJ))
              })
            }(null !== FD && void 0 !== FD ? FD : aJ.current.fittedView, LJ(YJ), DD, JD)))
          },
          onFlip: () => {
            ZJ((DD => function(DD, JD) {
              return BJ(DD, JD, {
                heading: DD.heading + Math.PI,
                pitch: -DD.pitch
              })
            }(null !== DD && void 0 !== DD ? DD : aJ.current.fittedView, LJ(YJ))))
          }
        }), null !== RJ && (0, RD.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === SD ? fD("studio:heatmapBlockReadout", {
            x: RJ.x,
            y: RJ.y,
            z: RJ.z,
            count: (0, VD.N)(RJ.value)
          }) : SD(RJ.x, RJ.y, RJ.z, RJ.value)
        }), (0, RD.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [hD, (0, RD.jsx)(KD.X, {
            active: null === CJ,
            onClick: () => {
              ZJ(null)
            },
            children: (0, RD.jsx)(ED.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function zJ(DD) {
      let {
        heading: JD,
        pitch: FD,
        onViewFrom: sD,
        onTurn: UD,
        onFlip: xD
      } = DD;
      const {
        t: dD
      } = (0, TD.I)(), uD = (0, kD.useRef)(null), pD = hJ({
        heading: JD,
        pitch: FD
      }), zD = rJ(JD), jD = IJ(pD, zD), tD = sJ + UJ + 2, eD = kJ.flatMap((DD => [1, -1].map((JD => {
        const FD = nJ(DD.direction, JD);
        return {
          ...DD,
          sign: JD,
          direction: FD,
          endX: tD + qJ(FD, zD) * sJ,
          endY: tD - qJ(FD, jD) * sJ,
          depth: qJ(FD, pD)
        }
      })))).sort(((DD, JD) => JD.depth - DD.depth));
      return (0, RD.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * tD,
        height: 2 * tD,
        "aria-hidden": !0,
        onPointerDown: DD => {
          var JD, FD;
          DD.currentTarget.setPointerCapture(DD.pointerId);
          const kD = DD.target,
            sD = kD.getAttribute("data-end");
          uD.current = {
            pointerId: DD.pointerId,
            x: DD.clientX,
            y: DD.clientY,
            travel: 0,
            side: null === sD ? null : null !== (JD = null === (FD = eD[Number(sD)]) || void 0 === FD ? void 0 : FD.direction) && void 0 !== JD ? JD : null,
            isOnMiddle: kD.hasAttribute("data-middle")
          }
        },
        onPointerMove: DD => {
          const JD = uD.current;
          if (null === JD || JD.pointerId !== DD.pointerId) return;
          const FD = DD.clientX - JD.x,
            kD = DD.clientY - JD.y;
          JD.x = DD.clientX, JD.y = DD.clientY, JD.travel += Math.abs(FD) + Math.abs(kD), JD.travel >= uJ && UD(FD, kD)
        },
        onPointerUp: DD => {
          const JD = uD.current;
          uD.current = null, null === JD || JD.pointerId !== DD.pointerId || JD.travel >= uJ || (null !== JD.side ? sD(JD.side) : JD.isOnMiddle && xD())
        },
        onPointerCancel: () => {
          uD.current = null
        },
        children: [eD.map(((DD, JD) => {
          const FD = DD.sign > 0;
          return (0, RD.jsxs)("g", {
            children: [(0, RD.jsx)("line", {
              x1: tD,
              y1: tD,
              x2: DD.endX,
              y2: DD.endY,
              stroke: DD.colour,
              strokeOpacity: FD ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, RD.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": JD,
              cx: DD.endX,
              cy: DD.endY,
              r: FD ? UJ : UJ - 1,
              fill: DD.colour,
              fillOpacity: FD ? 1 : .3,
              stroke: DD.colour,
              strokeWidth: FD ? 0 : 1.5,
              children: (0, RD.jsx)("title", {
                children: `${dD("View from")} ${FD?"+":"\u2212"}${DD.name}`
              })
            }), FD && (0, RD.jsx)("text", {
              pointerEvents: "none",
              x: DD.endX,
              y: DD.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: DD.name
            })]
          }, `${FD?"+":"-"}${DD.name}`)
        })), (0, RD.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: tD,
          cy: tD,
          r: xJ,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, RD.jsx)("title", {
            children: dD("View from the opposite side")
          })
        })]
      })
    }

    function jJ(DD) {
      var JD, FD, kD;
      const {
        chunkGridOrigin: sD,
        camera: UD
      } = DD;
      if (null === sD) return;
      const xD = [UD.position.x, UD.position.y, UD.position.z],
        dD = [0, 2].map((DD => Math.floor((xD[DD] + sD[DD]) / bD.g.cj))),
        uD = DD.chunkGridCentre;
      if (null !== uD && uD.every(((DD, JD) => DD === dD[JD]))) return;
      const jD = null === (JD = null === (FD = DD.chunkGrid) || void 0 === FD ? void 0 : FD.isVisible) || void 0 === JD || JD;
      null === (kD = DD.chunkGrid) || void 0 === kD || kD.dispose();
      const [tD, eD] = [0, 2].map(((DD, JD) => {
        const FD = [];
        for (let kD = dD[JD] - XD; kD <= dD[JD] + XD + 1; kD++) FD.push(kD * bD.g.cj - sD[DD]);
        return FD
      })), yD = -sD[1], hD = [];
      for (const pD of eD) hD.push([new zD.g(tD[0], yD, pD), new zD.g(tD[tD.length - 1], yD, pD)]);
      for (const pD of tD) hD.push([new zD.g(pD, yD, eD[0]), new zD.g(pD, yD, eD[eD.length - 1])]);
      const rD = ID("Heatmap3DChunkGrid", {
        lines: hD
      }, DD.OF);
      rD.color = new pD.d(.45, .6, .78), rD.pM = !1, rD.isVisible = jD, DD.chunkGrid = rD, DD.chunkGridCentre = dD, DD.needsRender = !0
    }

    function tJ(DD, JD, FD, kD) {
      DD.YM("matrix", function(DD, JD) {
        const FD = new Float32Array(16 * JD);
        for (let kD = 0; kD < JD; kD++) {
          const JD = 16 * kD;
          FD[JD] = 1, FD[JD + 5] = 1, FD[JD + 10] = 1, FD[JD + 12] = DD[3 * kD], FD[JD + 13] = DD[3 * kD + 1], FD[JD + 14] = DD[3 * kD + 2], FD[JD + 15] = 1
        }
        return FD
      }(JD, kD), 16, !0), DD.YM("color", FD, 4, !0), DD.isVisible = kD > 0
    }

    function eJ(DD) {
      const {
        camera: JD,
        translucent: FD
      } = DD, kD = [JD.position.x, JD.position.y, JD.position.z], sD = DD.translucentSortedFrom;
      if (null !== sD && Math.hypot(kD[0] - sD[0], kD[1] - sD[1], kD[2] - sD[2]) < QD) return;
      DD.translucentSortedFrom = kD;
      const UD = new Float64Array(FD.count),
        xD = new Uint32Array(FD.count);
      for (let pD = 0; pD < FD.count; pD++) {
        const DD = FD.Se[3 * pD] - kD[0],
          JD = FD.Se[3 * pD + 1] - kD[1],
          sD = FD.Se[3 * pD + 2] - kD[2];
        UD[pD] = DD * DD + JD * JD + sD * sD, xD[pD] = pD
      }
      xD.sort(((DD, JD) => UD[JD] - UD[DD]));
      const dD = new Float32Array(3 * FD.count),
        uD = new Float32Array(4 * FD.count);
      xD.forEach(((DD, JD) => {
        dD.set(FD.Se.subarray(3 * DD, 3 * DD + 3), 3 * JD), uD.set(FD.colours.subarray(4 * DD, 4 * DD + 4), 4 * JD)
      })), tJ(DD.translucentCells, dD, uD, FD.count), DD.needsRender = !0
    }

    function yJ(DD, JD) {
      const FD = (FD, kD, sD) => new zD.g(0 === FD ? DD[0] : JD[0], 0 === kD ? DD[1] : JD[1], 0 === sD ? DD[2] : JD[2]),
        kD = [];
      for (const sD of [0, 1])
        for (const DD of [0, 1]) kD.push([FD(0, sD, DD), FD(1, sD, DD)], [FD(sD, 0, DD), FD(sD, 1, DD)], [FD(sD, DD, 0), FD(sD, DD, 1)]);
      return kD
    }

    function hJ(DD) {
      return [Math.sin(DD.heading) * Math.cos(DD.pitch), -Math.sin(DD.pitch), Math.cos(DD.heading) * Math.cos(DD.pitch)]
    }

    function rJ(DD) {
      return [Math.cos(DD), 0, -Math.sin(DD)]
    }

    function GJ(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: DJ,
        pitch: JJ
      };
      const sD = [DD.max[0] - DD.min[0], DD.max[1] - DD.min[1], DD.max[2] - DD.min[2]],
        UD = hJ(kD),
        xD = rJ(kD.heading),
        dD = IJ(UD, xD),
        uD = Math.tan(FD / 2),
        pD = uD * JD;
      let zD = 1;
      for (const jD of [-sD[0] / 2, sD[0] / 2])
        for (const DD of [-sD[1] / 2, sD[1] / 2])
          for (const JD of [-sD[2] / 2, sD[2] / 2]) {
            const FD = [jD, DD, JD],
              kD = qJ(FD, UD);
            zD = Math.max(zD, Math.abs(qJ(FD, xD)) / pD - kD, Math.abs(qJ(FD, dD)) / uD - kD)
          }
      return {
        position: fJ([DD.min[0] + sD[0] / 2, DD.min[1] + sD[1] / 2, DD.min[2] + sD[2] / 2], nJ(UD, -zD * FJ)),
        heading: kD.heading,
        pitch: kD.pitch
      }
    }

    function BJ(DD, JD, FD) {
      const kD = SJ(DD),
        sD = SJ(FD),
        UD = fJ(DD.position, nJ(JD, -1)),
        xD = [0, 1, 2].reduce(((DD, JD) => fJ(DD, nJ(sD[JD], qJ(UD, kD[JD])))), [0, 0, 0]);
      return {
        position: fJ(JD, xD),
        heading: FD.heading,
        pitch: FD.pitch
      }
    }

    function LJ(DD) {
      return nJ(fJ(DD.min, DD.max), .5)
    }

    function SJ(DD) {
      const JD = hJ(DD),
        FD = rJ(DD.heading);
      return [JD, FD, IJ(JD, FD)]
    }

    function fJ(DD, JD) {
      return [DD[0] + JD[0], DD[1] + JD[1], DD[2] + JD[2]]
    }

    function nJ(DD, JD) {
      return [DD[0] * JD, DD[1] * JD, DD[2] * JD]
    }

    function qJ(DD, JD) {
      return DD[0] * JD[0] + DD[1] * JD[1] + DD[2] * JD[2]
    }

    function IJ(DD, JD) {
      return [DD[1] * JD[2] - DD[2] * JD[1], DD[2] * JD[0] - DD[0] * JD[2], DD[0] * JD[1] - DD[1] * JD[0]]
    }
  },
  42161: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      e: () => sD,
      i: () => tD,
      j: () => jD,
      l: () => dD,
      o: () => yD,
      p: () => hD,
      q: () => pD,
      t: () => uD,
      u: () => zD
    });
    const kD = Math.PI / 2 - .001,
      sD = .0066 * Math.PI / 180,
      UD = 2 * Math.PI,
      xD = 1e-9;

    function dD(DD, JD) {
      JD.heading = DD.heading, JD.pitch = DD.pitch
    }

    function uD(DD, JD) {
      const FD = JD - DD;
      return FD - UD * Math.floor((FD + Math.PI) / UD)
    }

    function pD(DD) {
      if (!Number.isFinite(DD)) return DD;
      const JD = DD - UD * Math.floor(DD / UD);
      return JD < UD ? JD : 0
    }

    function zD(DD, JD) {
      return DD + uD(DD, JD)
    }

    function jD(DD) {
      return Math.max(-kD, Math.min(kD, DD))
    }

    function tD(DD, JD, FD) {
      const kD = Math.cos(JD);
      return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
    }

    function eD(DD, JD, FD, kD) {
      const sD = Math.sqrt(DD * DD + FD * FD);
      return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
    }

    function yD(DD, JD) {
      return eD(DD[0], DD[1], DD[2], JD)
    }

    function hD(DD, JD, FD) {
      return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
    }
  },
  43754: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(4121),
      sD = FD(4129);

    function UD() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
      (0, sD.s)(kD.j.PointerLock, kD.l.Releasing, 0, 0, 0), DD()
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);