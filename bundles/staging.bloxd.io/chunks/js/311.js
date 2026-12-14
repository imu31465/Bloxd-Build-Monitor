export const id = 311;
export const ids = [311];
export const modules = {
  43515: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => qY
    });
    var lY = bY(2561);
    let HY = !1;

    function vY() {
      HY = !0
    }

    function qY() {
      HY && (HY = !1, (0, lY.c)())
    }
  },
  41476: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => qY,
      j: () => BY
    });
    let lY = !1;
    const HY = [];

    function vY() {
      return lY
    }

    function qY(YY) {
      if (lY === YY) return !1;
      lY = YY;
      for (const QY of HY) QY();
      return !0
    }

    function BY(YY) {
      HY.push(YY)
    }
  },
  43296: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => sY,
      C: () => zY,
      b: () => MY,
      c: () => EY,
      d: () => cY,
      e: () => aY,
      f: () => hY,
      i: () => jY,
      j: () => tY,
      l: () => gY,
      o: () => uY,
      p: () => iY,
      r: () => RY,
      s: () => WY,
      t: () => dY,
      v: () => OY,
      w: () => wY,
      z: () => nY
    });
    var lY = bY(1843),
      HY = bY(18),
      vY = bY(1626),
      qY = bY(4127),
      BY = bY(7484),
      VY = bY(7443),
      yY = bY(6093);
    let pY, ZY = !1,
      fY = !1,
      CY = !1,
      oY = !1;
    const FY = 1300,
      xY = 3e3;
    let KY = 0,
      eY = !1,
      DY = !1,
      GY = 0;
    const AY = 2;
    let LY = !1,
      mY = !1;
    const PY = new Set,
      rY = new Set;

    function jY() {
      return ZY
    }

    function cY() {
      return DY
    }

    function hY() {
      return mY
    }

    function wY() {
      return (0, vY.x)() && !mY
    }

    function dY(YY) {
      let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (YY !== mY) {
        mY = YY;
        for (const YY of [...rY]) YY(mY);
        QY && sY()
      }
    }

    function gY(YY) {
      return rY.add(YY), () => {
        rY.delete(YY)
      }
    }

    function zY() {
      (0, BY.f)(qY.x.Menu, (0, vY.x)() ? 0 : qY.x.Menu)
    }

    function iY() {
      DY = !1, GY = 0, zY(), sY()
    }

    function uY(YY) {
      return PY.add(YY), () => {
        PY.delete(YY)
      }
    }

    function OY(YY) {
      fY = !1, YY !== ZY && (ZY = YY, oY = !1, clearTimeout(pY), CY = !ZY && LY, ZY ? (eY = !1, DY = !1, GY = 0) : wY() && !LY && (DY = !0), LY = !1, ZY && !wY() && TY(), SY(), CY && sY())
    }

    function WY(YY) {
      YY !== eY && (eY = YY, YY || sY())
    }

    function tY() {
      fY = !1, oY || !0 !== (0, yY.e)() || (oY = !0, clearTimeout(pY), pY = setTimeout(UY, FY))
    }

    function EY() {
      return (!fY || performance.now() - KY > xY) && (fY = (0, VY.H)().lockPointer(), KY = performance.now()), fY
    }

    function UY() {
      NY() && IY() && EY()
    }

    function NY() {
      return wY() && !ZY && !eY && !(0, lY.k)()
    }

    function IY() {
      return CY && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, yY.c)()
    }

    function sY() {
      wY() ? NY() && !DY && IY() && EY() : ZY && !LY && TY()
    }

    function nY() {
      DY ? (0, yY.d)() ? XY() : GY = AY : sY()
    }

    function MY() {
      GY > 0 && 0 === --GY && XY()
    }

    function aY() {
      GY = 0
    }

    function XY() {
      NY() && !0 === (0, yY.e)() && EY()
    }

    function TY() {
      LY = !0, (0, VY.H)().unlockPointer()
    }

    function RY() {
      fY = !1, CY = !1, oY = !1, clearTimeout(pY), eY = !1, DY = !1, GY = 0, LY = !1;
      const YY = ZY;
      ZY = !1, YY && SY()
    }

    function SY() {
      for (const YY of [...PY]) YY(ZY);
      HY.n.Rp("pointerLockUpdate", ZY)
    }
  },
  42157: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY,
      f: () => BY,
      h: () => ZY,
      i: () => yY,
      l: () => qY,
      o: () => pY,
      p: () => VY
    });
    let lY = null,
      HY = null,
      vY = null;

    function qY(YY) {
      lY = YY
    }

    function BY() {
      return lY
    }

    function VY(YY) {
      HY = YY
    }

    function yY() {
      return HY
    }

    function pY(YY) {
      vY = YY
    }

    function ZY() {
      return vY
    }

    function fY() {
      var YY, QY;
      return !0 === (null === (YY = HY) || void 0 === YY || null === (QY = YY.currentViewer) || void 0 === QY ? void 0 : QY.inPlayback)
    }
  },
  43506: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      d: () => vY,
      g: () => BY
    });
    var lY = bY(43147),
      HY = bY(41137);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function vY(YY) {
      if (YY.queries.drawCensus() < lY.Bb.BYTES) return null;
      const QY = YY.memoryData(YY.scratch(), lY.Bb.BYTES, 4, "the draw census");
      return null === QY ? null : {
        terrainOpaque: lY.Bb.terrainOpaque(QY, 0),
        terrainTransparent: lY.Bb.terrainTransparent(QY, 0),
        terrainPack: lY.Bb.terrainPack(QY, 0),
        earthSky: lY.Bb.earthSky(QY, 0),
        skyMeshes: lY.Bb.skyMeshes(QY, 0),
        regular: lY.Bb.regular(QY, 0),
        thin: lY.Bb.thin(QY, 0),
        line: lY.Bb.line(QY, 0),
        text: lY.Bb.text(QY, 0),
        particles: lY.Bb.particles(QY, 0),
        terrainParts: lY.Bb.terrainParts(QY, 0),
        terrainCompiling: lY.Bb.terrainCompiling(QY, 0),
        ringCopiesMax: lY.Bb.ringCopiesMax(QY, 0),
        ringBusyWrites: lY.Bb.ringBusyWrites(QY, 0),
        glCalls: lY.Bb.glCalls(QY, 0),
        glDraws: lY.Bb.glDraws(QY, 0),
        glBufferBinds: lY.Bb.glBufferBinds(QY, 0),
        glRangeBinds: lY.Bb.glRangeBinds(QY, 0),
        glAttributes: lY.Bb.glAttributes(QY, 0),
        glUniforms: lY.Bb.glUniforms(QY, 0),
        glBufferWrites: lY.Bb.glBufferWrites(QY, 0),
        glBufferBytes: lY.Bb.glBufferBytes(QY, 0),
        glTextureUploads: lY.Bb.glTextureUploads(QY, 0),
        glTextureBytes: lY.Bb.glTextureBytes(QY, 0),
        glPrograms: lY.Bb.glPrograms(QY, 0),
        glTextureBinds: lY.Bb.glTextureBinds(QY, 0)
      }
    }

    function qY(YY) {
      const {
        terrainOpaque: QY,
        terrainTransparent: bY,
        earthSky: lY,
        skyMeshes: HY,
        regular: vY,
        thin: qY,
        line: BY,
        text: VY,
        particles: yY
      } = YY;
      return QY + bY + lY + HY + vY + qY + BY + VY + yY
    }

    function BY() {
      const YY = (0, HY.i)();
      return !0 === (null === YY || void 0 === YY ? void 0 : YY.isCoreRunning) ? function(YY) {
        const QY = vY(YY);
        if (null === QY) return [];
        const {
          terrainOpaque: bY,
          terrainTransparent: lY,
          terrainPack: HY,
          earthSky: BY,
          skyMeshes: VY,
          regular: yY,
          thin: pY,
          line: ZY,
          text: fY,
          particles: CY
        } = QY;
        return [{
          label: "Drawn",
          value: `${qY(QY)}`
        }, {
          label: "Terrain",
          value: `${bY} opaque / ${lY} transparent (${HY} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${yY} / ${pY}`
        }, {
          label: "Text / Lines",
          value: `${fY} / ${ZY}`
        }, {
          label: "Sky / Particles",
          value: `${BY+VY} / ${CY}`
        }]
      }(YY.api) : []
    }
  },
  43481: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      g: () => CY,
      i: () => oY
    });
    var lY = bY(2563),
      HY = bY(11855),
      vY = bY(1628),
      qY = bY(41137),
      BY = bY(43171),
      VY = bY(43175),
      yY = bY(43187);
    const pY = new vY.d;
    let ZY = !1;

    function fY(YY) {
      const QY = (0, qY.i)();
      return null !== QY && +YY === QY.api.localId
    }

    function CY() {
      ZY || (ZY = !0, (0, yY.k)(BY.n, (YY => {
        var QY, bY;
        const lY = (0, VY.d)(BY.n, YY);
        if (!(0, VY.b)(lY)) return;
        const vY = lY;
        (0, HY.b)(vY.kH, fY) && oY(vY.Yv, {
          icon: vY.Lv,
          level: vY.Pv,
          displayName: null !== (QY = vY.Qv) && void 0 !== QY ? QY : null,
          durationMs: null !== (bY = vY.mv) && void 0 !== bY ? bY : null
        })
      })), (0, yY.k)(BY.O, (YY => {
        const QY = (0, VY.d)(BY.O, YY);
        if (!(0, VY.b)(QY)) return;
        const bY = QY;
        (0, HY.b)(bY.kH, fY) && lY.c.remove(bY.Yv)
      })), (0, yY.f)((() => {
        lY.c.clear()
      })), (0, HY.l)((() => {
        lY.c.clear()
      })))
    }

    function oY(YY, QY) {
      lY.c.update(YY, QY), pY.forEach((QY => {
        QY(YY)
      }))
    }
    const FY = {
      localEffectUpdated: {
        watch: YY => pY.add(YY)
      }
    }
  },
  43486: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY
    });
    var lY = bY(7463),
      HY = bY(7455),
      vY = bY(43179),
      qY = bY(43187);
    const BY = new Set(lY.N),
      VY = lY.N.map((YY => (new TextEncoder).encode(YY))),
      yY = new Map;

    function pY(YY, QY) {
      var bY;
      return null === (bY = yY.get(YY)) || void 0 === bY ? void 0 : bY[QY]
    }(0, qY.k)(lY.gc.NewOtherEntitySettings, (YY => {
      YY.payloadKind === HY.mc.Msgpack && VY.some((QY => function(YY, QY) {
        const bY = QY[0];
        for (let lY = YY.indexOf(bY); - 1 !== lY && lY + QY.length <= YY.length; lY = YY.indexOf(bY, lY + 1)) {
          let bY = 1;
          for (; bY < QY.length && YY[lY + bY] === QY[bY];) bY++;
          if (bY === QY.length) return !0
        }
        return !1
      }(YY.payload, QY))) && function(YY) {
        if (null === YY || "object" !== typeof YY || null === YY.settings || "object" !== typeof YY.settings) return;
        const QY = String(YY.eId),
          bY = YY.settings;
        let lY = yY.get(QY);
        for (const HY in bY) {
          if (!BY.has(HY)) continue;
          const YY = bY[HY];
          null === YY || void 0 === YY ? lY && delete lY[HY] : (lY ??= {}, lY[HY] = YY)
        }
        lY && yY.set(QY, lY)
      }((0, vY.b)(YY.payload))
    })), (0, qY.f)((() => {
      yY.clear()
    }))
  },
  43477: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      f: () => VY,
      i: () => pY
    });
    var lY = bY(2553),
      HY = bY(1628),
      vY = bY(43171),
      qY = bY(43175),
      BY = bY(43187);
    const VY = new class {
      constructor() {
        this.members = new Map
      }
      apply(YY) {
        const QY = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const lY of YY.eY) {
          let YY = this.members.get(lY.DY);
          if (YY || (YY = {
              name: null,
              settings: {}
            }, this.members.set(lY.DY, YY), QY.added.push(lY.DY)), null !== lY.GY && (YY.name = lY.GY), null !== lY.AY || lY.LY.length > 0) {
            const bY = null === lY.AY ? {} : JSON.parse(lY.AY);
            Object.assign(YY.settings, bY);
            for (const QY of lY.LY) delete YY.settings[QY], bY[QY] = void 0;
            QY.settingChanges.push({
              playerId: lY.DY,
              settings: bY
            })
          }
        }
        for (const lY of YY.mY) {
          const YY = this.members.get(lY);
          var bY;
          if (YY) this.members.delete(lY), QY.removed.push({
            playerId: lY,
            name: null !== (bY = YY.name) && void 0 !== bY ? bY : void 0
          })
        }
        return QY
      }
      has(YY) {
        return this.members.has(YY)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : void 0
      }
      getSettings(YY) {
        var QY;
        return null === (QY = this.members.get(YY)) || void 0 === QY ? void 0 : QY.settings
      }
      getSetting(YY, QY) {
        var bY;
        return null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.settings[QY]
      }
      clear() {
        this.members.clear()
      }
    };
    let yY = {};

    function pY(YY) {
      return yY[YY]
    }
    const ZY = new HY.d;

    function fY(YY) {
      return ZY.add(YY)
    }

    function CY(YY) {
      ZY.callEach(YY, "a roster listener")
    }(0, BY.k)(vY.Z, (YY => {
      const QY = (0, qY.d)(vY.Z, YY);
      if (void 0 === QY) return;
      const bY = QY.eY.some((YY => {
          let {
            DY: QY,
            GY: bY
          } = YY;
          return null !== bY && VY.has(QY) && VY.getName(QY) !== bY
        })),
        {
          added: HY,
          removed: BY,
          settingChanges: yY
        } = VY.apply(QY),
        pY = new Set;
      for (const lY of yY)
        for (const YY in lY.settings) pY.add(YY);
      const ZY = bY || HY.length > 0 || BY.length > 0;
      (ZY || pY.has("hideNameSeed")) && function() {
        const YY = new Map;
        for (const QY of VY.ids()) {
          const bY = VY.getName(QY),
            lY = VY.getSetting(QY, "hideNameSeed");
          void 0 !== bY && void 0 !== lY && null !== lY && YY.set(bY, lY)
        }
        lY.d.replaceAll(YY)
      }(), CY({
        kind: "roster",
        members: ZY,
        settings: pY
      })
    })), (0, BY.k)(vY.L, (YY => {
      const QY = (0, qY.d)(vY.L, YY);
      if (void 0 !== QY) {
        for (const {
            kb: YY,
            Yl: bY,
            Ql: lY
          }
          of QY) yY[YY] = {
          ...yY[YY],
          [bY]: lY
        };
        CY({
          kind: "cosmetics",
          updates: QY
        })
      }
    })), (0, BY.f)((() => {
      VY.clear(), yY = {}, lY.d.clear(), CY({
        kind: "reset",
        resume: !1
      })
    })), (0, BY.i)((() => {
      VY.clear(), CY({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43493: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => cY,
      e: () => xY,
      i: () => gY,
      l: () => zY
    });
    var lY = bY(1577),
      HY = bY(722),
      vY = bY(105),
      qY = bY(7463),
      BY = bY(43147),
      VY = bY(43167),
      yY = bY(41137),
      pY = bY(43486),
      ZY = bY(43477),
      fY = bY(43175),
      CY = bY(43187);

    function oY(YY) {
      let {
        deadEId: QY,
        killerEId: bY,
        killerLifeformType: lY,
        withItem: HY,
        killstreak: vY
      } = YY;
      return {
        killer: GY({
          eId: bY,
          lifeformType: lY
        }),
        victim: GY({
          eId: QY
        }),
        withItem: HY,
        killstreak: vY
      }
    }

    function FY(YY) {
      let {
        killer: QY,
        victim: bY,
        withItem: lY
      } = YY;
      return {
        killer: GY(QY),
        victim: GY(bY),
        withItem: lY,
        killstreak: 0
      }
    }

    function xY(YY) {
      PY && jY((() => "killed" === YY.kind ? oY(YY.body) : FY(YY.body)))
    }
    const KY = "#2727f1",
      eY = "#912c2c";

    function DY(YY, QY) {
      var bY;
      return ZY.f.has(YY) ? null === (bY = ZY.f.getSettings(YY)) || void 0 === bY ? void 0 : bY[QY] : (0, pY.c)(YY, QY)
    }

    function GY(YY) {
      var QY, bY, qY, BY, pY;
      let {
        eId: fY,
        name: CY,
        colour: oY,
        lifeformType: FY
      } = YY;
      if (void 0 === fY || null === fY || "" === fY) {
        const YY = CY || null;
        return {
          id: null,
          shownName: YY,
          lifeformType: null === YY && null !== FY && void 0 !== FY ? FY : null,
          colour: oY || null,
          local: !1,
          realName: null
        }
      }
      const xY = String(fY),
        GY = null === (QY = (0, yY.i)()) || void 0 === QY ? void 0 : QY.api,
        AY = void 0 !== GY && String(GY.localId) === xY,
        LY = null !== (bY = ZY.f.getName(xY)) && void 0 !== bY ? bY : null,
        mY = null !== (qY = DY(xY, "hideNameSeed")) && void 0 !== qY ? qY : null;
      let PY = null === LY ? null : (0, lY.b)(LY, !vY.featureFlags.canSeeRealPlayerNames, mY) || null,
        rY = null;
      if (null === PY && void 0 !== GY) {
        const YY = GY.getEntityType(xY);
        "Player" !== YY && (PY = (0, VY.h)(GY, +xY) || null), rY = HY.g.includes(YY) ? YY : null
      }
      return {
        id: xY,
        shownName: PY,
        lifeformType: null === PY && null !== (BY = null !== (pY = rY) && void 0 !== pY ? pY : FY) && void 0 !== BY ? BY : null,
        colour: oY || DY(xY, "killfeedColour") || (AY ? KY : eY),
        local: AY,
        realName: LY
      }
    }
    const AY = 32;
    let LY = [],
      mY = null,
      PY = !1,
      rY = !1;

    function jY(YY) {
      null === mY ? (LY.length === AY && LY.shift(), LY.push(YY)) : mY(YY())
    }

    function cY() {
      rY || (rY = !0, (0, CY.k)(qY.gc.PlayerKilled, (YY => {
        const QY = (0, fY.f)(YY);
        (0, fY.b)(QY) && jY((() => oY(QY)))
      })), (0, CY.k)(qY.gc.CustomKillfeed, (YY => {
        const QY = (0, fY.f)(YY);
        (0, fY.b)(QY) && (0, fY.b)(QY.killer) && (0, fY.b)(QY.victim) && jY((() => FY(QY)))
      })), (0, CY.f)((() => {
        LY = []
      })))
    }
    const hY = Object.freeze([0, 0, 0]),
      wY = [0, 0, 0],
      dY = [0, 0, 0],
      gY = {
        kill: {
          watch(YY) {
            if (PY = !0, 0 === LY.length) return mY = YY, () => {
              PY = !1, mY = null
            };
            const QY = setTimeout((() => {
              const QY = LY;
              LY = [], mY = YY;
              for (const lY of QY) try {
                YY(lY())
              } catch (bY) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", bY)
              }
            }), 0);
            return () => {
              clearTimeout(QY), PY = !1, mY = null
            }
          }
        }
      },
      zY = {
        localPos() {
          const YY = (0, yY.i)();
          if (null === YY) return hY;
          const QY = YY.api.apiView;
          for (let bY = 0; bY < 3; bY++) wY[bY] = BY.v.localPos(QY, 0, bY);
          return wY
        },
        targetedBlockPos() {
          const YY = (0, yY.i)();
          if (null === YY || BY.v.targetBlockId(YY.api.apiView, 0) === BY.kd) return null;
          for (let QY = 0; QY < 3; QY++) dY[QY] = BY.v.targetBlock(YY.api.apiView, 0, QY);
          return dY
        }
      }
  },
  43167: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      g: () => VY,
      h: () => BY
    });
    var lY = bY(1577),
      HY = bY(43147);
    const vY = new TextDecoder,
      qY = new TextEncoder;

    function BY(YY, QY) {
      const bY = YY.queries.entityName(QY);
      if (bY === HY.Lc) return;
      const qY = YY.memoryData(YY.scratch(), 4 + bY, 4, "entity_name's answer");
      if (!qY) return;
      const BY = qY.getUint32(0, !0),
        VY = vY.decode(new Uint8Array(qY.buffer, qY.byteOffset + 4, bY));
      return (0, lY.b)(VY, !1, BY === HY.ae ? null : BY)
    }

    function VY(YY, QY, bY) {
      const lY = qY.encode(bY);
      if (lY.length > HY.Eb) return !1;
      const vY = YY.memoryView(Uint8Array, YY.scratch(), lY.length, "has_effect's name");
      return !!vY && (vY.set(lY), 1 === YY.queries.hasEffect(QY, lY.length))
    }

    function yY(YY, QY, bY, lY) {
      const qY = YY.queries.blockData(QY, bY, lY);
      if (qY === HY.Lc) return;
      const BY = YY.memoryView(Uint8Array, YY.scratch(), qY, "block_data's answer");
      return BY ? JSON.parse(vY.decode(BY)) : void 0
    }
  },
  43156: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => eY,
      A: () => rY,
      D: () => mY,
      G: () => wY,
      J: () => GY,
      K: () => AY,
      N: () => xY,
      R: () => jY,
      S: () => gY,
      U: () => oY,
      Y: () => OY,
      ab: () => KY,
      c: () => HY,
      db: () => DY,
      e: () => iY,
      eb: () => LY,
      g: () => zY,
      k: () => dY,
      m: () => CY,
      o: () => FY,
      p: () => hY,
      r: () => PY,
      t: () => uY,
      x: () => cY
    });
    var lY = bY(3817);
    const HY = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function vY(YY, QY) {
      return !ArrayBuffer.isView(YY) || YY instanceof DataView ? Array.isArray(YY) ? YY.map((YY => QY(YY))) : YY : Array.from(YY, (YY => QY(YY)))
    }

    function qY(YY) {
      if ("string" !== typeof YY) return YY;
      for (let QY = 0; QY < YY.length; QY++) {
        const bY = YY.charCodeAt(QY);
        if (bY >= 55296 && bY <= 57343) return VY.decode(BY.encode(YY))
      }
      return YY
    }
    const BY = new TextEncoder,
      VY = new TextDecoder;

    function yY(YY) {
      return YY
    }
    let pY;

    function ZY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [qY(YY.policy), qY(YY.uB)]
    }

    function fY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [vY(YY.Cb, yY), vY(YY.LV, yY)]
    }

    function CY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.vB), qY(QY.qB)];
      var QY
    }

    function oY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.id, QY.zV];
      var QY
    }

    function FY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.Vv, qY(QY.yv), QY.pv, qY(QY.Cv), QY.Kv, QY.ev, QY.Sv, qY(QY.Jv), qY(QY.kv)];
      var QY
    }

    function xY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.Vq, yY), QY.yq];
      var QY
    }

    function KY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.EV, (YY => qY(YY))), qY(QY.NV), QY.IV];
      var QY
    }

    function eY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.FB, yY), qY(QY.xB), qY(QY.eB), QY.DB];
      var QY
    }

    function DY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Yl), qY(QY.Ql)];
      var QY
    }

    function GY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.BB)];
      var QY
    }

    function AY(YY) {
      return qY(YY)
    }

    function LY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.zB), qY(QY.iB), qY(QY.policy), qY(QY.uB), vY(QY.OB, (YY => qY(YY)))];
      var QY
    }

    function mY(YY) {
      return ZY(YY)
    }

    function PY(YY) {
      return ZY(YY)
    }

    function rY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Mq)];
      var QY
    }

    function jY(YY) {
      return YY
    }

    function cY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Zq), qY(QY.fq)];
      var QY
    }

    function hY(YY) {
      return qY(YY)
    }

    function wY(YY) {
      return fY(YY)
    }

    function dY(YY) {
      return fY(YY)
    }

    function gY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.aq)];
      var QY
    }

    function zY(YY) {
      return (pY ??= (0, lY.g)().map((YY => YY.name)), pY).map((QY => {
        return "string" === typeof(bY = YY[QY]) ? qY(bY) : vY(bY, yY);
        var bY
      }))
    }

    function iY(YY) {
      return qY(YY)
    }

    function uY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.dV), qY(QY.gV)];
      var QY
    }

    function OY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.EB, QY.UB, QY.NB];
      var QY
    }
  },
  43208: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      d: () => BY
    });
    var lY = bY(446),
      HY = bY(12637);
    const vY = new Set(HY.o),
      qY = new Map;

    function BY(YY, QY) {
      let bY = qY.get(QY);
      void 0 === bY && (bY = new Map, qY.set(QY, bY));
      let HY = bY.get(YY);
      return void 0 === HY && (HY = `${YY}${(0,lY.y)(QY)}`, bY.set(YY, HY)), HY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);