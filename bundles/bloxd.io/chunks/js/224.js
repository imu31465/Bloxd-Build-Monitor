export const id = 224;
export const ids = [224];
export const modules = {
  41272: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    const Be = new Map;

    function fe(ee, Me) {
      Be.set(ee, Me)
    }

    function Ee(ee) {
      return ee ? Be.get(ee) : void 0
    }
  },
  42391: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    var Be = Pe(40744);

    function fe(ee, Me, Pe) {
      var fe, Ee, Ne, Qe, Fe, ge, Ue;
      const Ke = (0, Be.e)(ee, Me, Pe[0], Pe[1], Pe[2]),
        ke = Ke ? null !== (fe = Ke.textCell) && void 0 !== fe ? fe : Ke.rect.anchor : Pe,
        ie = Me(ke[0], ke[1], ke[2]);
      return {
        pos: [Pe[0], Pe[1], Pe[2]],
        noticeboardSpan: Ke && {
          width: Ke.rect.width,
          height: Ke.rect.height
        },
        text: null !== (Ee = null === ie || void 0 === ie || null === (Ne = ie.persisted) || void 0 === Ne || null === (Qe = Ne.shared) || void 0 === Qe ? void 0 : Qe.text) && void 0 !== Ee ? Ee : "",
        textSize: null !== (Fe = null === ie || void 0 === ie || null === (ge = ie.persisted) || void 0 === ge || null === (Ue = ge.shared) || void 0 === Ue ? void 0 : Ue.textSize) && void 0 !== Fe ? Fe : null
      }
    }
  },
  41067: (ee, Me, Pe) => {
    function Be(ee) {
      switch (ee.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee,
      k: () => Be
    });
    const fe = 4,
      Ee = 3
  },
  41757: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee
    });
    var Be = Pe(349);
    const fe = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Ee {
      constructor(ee) {
        this.importGame = ee, this.loads = new Map, this.loaded = new Map
      }
      load(ee) {
        const Me = (0, Be.Sb)(ee);
        if (!fe.has(Me)) return Promise.resolve(void 0);
        let Pe = this.loads.get(Me);
        return Pe || (Pe = this.importGame(Me).then((ee => {
          const Pe = ee.default;
          if ("function" !== typeof Pe) throw new Error(`${Me}'s client code has no default-exported factory`);
          return this.loaded.set(Me, Pe), Pe
        })).catch((ee => {
          throw this.loads.delete(Me), ee
        })), this.loads.set(Me, Pe)), Pe
      }
      loadedFactory(ee) {
        const Me = (0, Be.Sb)(ee);
        if (!fe.has(Me)) return;
        const Pe = this.loaded.get(Me);
        if (!Pe) throw new Error(`${Me}'s client code started before it loaded`);
        return Pe
      }
    }
  },
  41753: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Object.values({
        ...ee,
        ...Me
      }).filter((ee => null !== ee))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  42400: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(10812),
      fe = Pe(36133),
      Ee = Pe(4737);

    function Ne(ee) {
      if (ee === Be.e) return 0;
      const Me = (0, Ee.e)(ee);
      if (void 0 !== Me && Me <= fe.MAX_BLOCK_ID) return Me;
      const Pe = (0, Ee.e)(ee.split("|")[0]);
      if (void 0 !== Pe && Pe <= fe.MAX_BLOCK_ID && (0, fe.rootMetaDescOf)(Pe) === ee) return Pe;
      throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41804: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(24);
    class fe {
      constructor(ee) {
        this.screen = ee, this.hidesHud = !1
      }
      show(ee, Me) {
        this.screen.setFade(ee.colour, ee.alpha), this.screen.setLetterbox(!0 === Me.letterbox, ee.alpha < 1), this.setHudHidden(!0 === Me.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ee) {
        this.hidesHud !== ee && (this.hidesHud = ee, Be.d.set({
          isUiHiddenByCamera: ee
        }))
      }
    }
  },
  41795: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      e: () => fe
    });
    var Be = Pe(39198);

    function fe(ee) {
      var Me;
      const Pe = "default" === ee.mode ? "movement" : null !== (Me = ee.playerFacing) && void 0 !== Me ? Me : "movement";
      return "cursor" === Pe ? {
        facing: Pe,
        mouseTurns: null
      } : {
        facing: Pe,
        mouseTurns: "default" !== ee.mode && void 0 !== ee.playerLook ? "look" : "view"
      }
    }

    function Ee(ee, Me, Pe, fe, Ee, Ne) {
      return Ne.fC = 0, Ne.gC = 0, Ne.pointedAt = void 0, void 0 !== fe ? Ee ? (Ne.pointedAt = fe, ee) : (0, Be.A)(fe.heading) : Ee ? (Ne.fC = Me, Ne.gC = Pe, ee) : (0, Be.A)(ee + Me)
    }
  },
  41776: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ze
    });
    var Be = Pe(41783),
      fe = Pe(39198),
      Ee = Pe(39448);

    function Ne(ee, Me, Pe, Be) {
      if (!(Be > 0)) return Me;
      const fe = Me > ee ? Math.min(Me, ee + Pe / Be) : Math.max(Me, ee - Pe / Be);
      return Math.abs(Me - fe) < 1e-9 ? Me : fe
    }
    class Qe {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.mC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Be.f,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ee) {
        !this.isGoingOut() && this.sinceTurnMs < Be.m.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ee
        } : (this.waiting = null, this.startOut(ee))
      }
      fadeIn(ee) {
        this.isGoingOut() ? this.sinceTurnMs < Be.m.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ee
        } : (this.waiting = null, this.startIn(ee)) : this.waiting = null
      }
      advance(ee) {
        const Me = this.waiting;
        if (null === Me) return this.step(ee);
        const Pe = Be.m.minFadeTurnMs - this.sinceTurnMs;
        if (Pe > ee) return this.step(ee);
        const fe = this.step(Pe);
        return this.waiting = null, "out" === Me.turn ? this.startOut(Me.transition) : this.startIn(Me.minMs), this.step(ee - Pe) || fe
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ee) {
        ("in" === this.phase || null === this.phase && this.clearMs < Be.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ee.colour), this.outMs = ee.outMs, this.holdMs = ee.holdMs, this.inMs = ee.inMs
      }
      startIn(ee) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ee, this.inMs)
      }
      step(ee) {
        const Me = this.screen;
        this.sinceTurnMs += ee, null === this.phase && (this.clearMs += ee);
        let Pe = !1,
          fe = ee;
        if ("out" === this.phase) {
          const Be = (1 - Me.alpha) * this.outMs;
          if (Me.alpha = Ne(Me.alpha, 1, ee, this.outMs), Me.alpha < 1) return !1;
          this.phase = "hold", this.mC = 0, fe = Math.max(0, ee - Be), Pe = !0
        }
        let Ee = ee;
        if ("hold" === this.phase) {
          this.mC += fe;
          const ee = Math.min(this.mC - this.holdMs, this.sinceTurnMs - Be.m.minFadeTurnMs);
          if (ee < 0 || Pe) return Pe;
          this.phase = "in", this.sinceTurnMs = ee, Ee = ee
        }
        return "in" === this.phase && (Me.alpha = Ne(Me.alpha, 0, Ee, this.inMs), Me.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Pe
      }
    }
    var Fe = Pe(41763),
      ge = Pe(41788),
      Ue = Pe(2239),
      Ke = Pe(39110);

    function ke(ee, Me) {
      for (let Pe = 0; Pe < Me.length; Pe++) Me[Pe] = ee[Pe]
    }

    function ie(ee, Me) {
      var Pe;
      return null !== (Pe = ee.fov) && void 0 !== Pe ? Pe : Me.getDefaultFov()
    }

    function de(ee, Me, Pe, Be, fe) {
      const Ee = 2 / Be,
        Ne = Math.exp(-Ee * fe);
      for (let Qe = 0; Qe < ee.length; Qe++) {
        const Be = ee[Qe] - Pe[Qe],
          Fe = (Me[Qe] + Ee * Be) * fe;
        ee[Qe] = Pe[Qe] + (Be + Fe) * Ne, Me[Qe] = (Me[Qe] - Ee * Fe) * Ne
      }
    }
    class me {
      constructor(ee, Me, Pe, Be) {
        var Ee, Ne, Qe, Fe, ge;
        this.settings = ee, this.nK = Me, this.targets = Pe, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.SO = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, fe.A)((0, Ue.l)(null !== (Ee = ee.viewHeading) && void 0 !== Ee ? Ee : 0)),
          pitch: (0, fe.i)((0, Ue.l)(null !== (Ne = ee.viewElevation) && void 0 !== Ne ? Ne : 45))
        }, this.closestDistance = null !== (Qe = ee.closestDistance) && void 0 !== Qe ? Qe : Math.min(6, null !== (Fe = ee.furthestDistance) && void 0 !== Fe ? Fe : 1 / 0), this.furthestDistance = null !== (ge = ee.furthestDistance) && void 0 !== ge ? ge : Math.max(64, this.closestDistance);
        const Ke = (0, fe.f)(this.base.heading, this.base.pitch, this.forward),
          ke = Be.position,
          ie = this.closestDistance;
        this.goal = [ke[0] + Ke[0] * ie, ke[1] + Ke[1] * ie, ke[2] + Ke[2] * ie, ie, this.base.heading, this.base.pitch]
      }
      update(ee, Me, Pe) {
        var Be, Ee;
        this.placeGoal(null !== (Be = this.settings.fov) && void 0 !== Be ? Be : this.nK.getBaseFov()), this.goal[4] = (0, fe.G)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Ne = null !== (Ee = this.settings.smoothMs) && void 0 !== Ee ? Ee : 400;
        !this.started || Ne < 1 ? (ke(this.goal, this.smoothed), this.SO.fill(0), this.started = !0) : de(this.smoothed, this.SO, this.goal, Ne, ee), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, fe.i)(this.smoothed[5]), Me.apply(this.angles, Pe);
        const Qe = (0, fe.f)(Pe.heading, Pe.pitch, this.forward);
        for (let fe = 0; fe < 3; fe++) Pe.position[fe] = this.smoothed[fe] - Qe[fe] * this.smoothed[3];
        Pe.fov = ie(this.settings, this.nK)
      }
      continueFrom(ee) {
        ee instanceof me && (ke(ee.goal, this.goal), ke(ee.smoothed, this.smoothed), ke(ee.SO, this.SO), this.framedTargets = ee.framedTargets, this.started = ee.started)
      }
      reset() {
        this.SO.fill(0), this.started = !1
      }
      placeGoal(ee) {
        var Me;
        let Pe = 0;
        for (const Ue of this.settings.targets) {
          const ee = this.targets.currentAimPoint(Ue);
          ee && (0, Fe.j)(ee, this.pointAt(Pe++))
        }
        if (Pe > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ee = this.targets.aimPoint(this.nK.localPlayerId);
          ee && (0, Fe.j)(ee, this.pointAt(Pe++))
        }
        const Be = this.goal;
        if (0 === Pe) return void(Be[3] = this.withinDistances(Be[3]));
        for (let Fe = 0; Fe < 3; Fe++) {
          let ee = 1 / 0,
            Me = -1 / 0;
          for (let Be = 0; Be < Pe; Be++) ee = Math.min(ee, this.points[Be][Fe]), Me = Math.max(Me, this.points[Be][Fe]);
          Be[Fe] = (ee + Me) / 2
        }
        let fe = 0;
        for (let Fe = 0; Fe < Pe; Fe++) {
          const ee = this.points[Fe];
          fe = Math.max(fe, Math.hypot(ee[0] - Be[0], ee[1] - Be[1], ee[2] - Be[2]))
        }
        const Ee = Math.tan((0, Ue.l)(ee) / 2),
          Ne = Math.atan(Ee * (!0 === this.settings.letterbox ? Ke.e : 1)),
          Qe = Math.atan(Ee * this.nK.getAspectRatio()),
          ge = (fe + (null !== (Me = this.settings.padding) && void 0 !== Me ? Me : 2)) / Math.sin(Math.min(Ne, Qe));
        Be[3] = this.withinDistances(ge)
      }
      withinDistances(ee) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ee))
      }
      pointAt(ee) {
        return ee === this.points.length && this.points.push([0, 0, 0]), this.points[ee]
      }
    }
    class Oe {
      constructor(ee) {
        this.limits = ee, this.yawOffset = 0, this.pitchOffset = 0, this.gd = 0, this.pointedAt = null
      }
      continueFrom(ee) {
        this.limits && (this.yawOffset = ee.yawOffset, this.pitchOffset = ee.pitchOffset, this.gd = ee.gd)
      }
      update(ee, Me) {
        const Pe = this.limits;
        if (!Pe) return;
        const Be = Number.isFinite(Me.fC) ? Me.fC : 0,
          fe = Number.isFinite(Me.gC) ? Me.gC : 0;
        if (Me.pointedAt) this.gd = 0, this.pointedAt = {
          heading: Me.pointedAt.heading,
          pitch: Me.pointedAt.pitch
        };
        else if (0 !== Be || 0 !== fe) this.gd = 0, this.yawOffset += Be, this.pitchOffset += fe;
        else {
          const Me = Math.max(0, this.gd + ee - 200) - Math.max(0, this.gd - 200);
          if (this.gd += ee, void 0 !== Pe.returnMs && Me > 0) {
            const ee = Pe.returnMs > 0 ? Math.exp(-3 * Me / Pe.returnMs) : 0;
            this.yawOffset *= ee, this.pitchOffset *= ee
          }
        }
        this.clampOffsets(Pe)
      }
      clampOffsets(ee) {
        if (ee.maxYaw >= 180) this.yawOffset = (0, fe.D)(0, this.yawOffset);
        else {
          const Me = (0, Ue.l)(ee.maxYaw);
          this.yawOffset = Math.max(-Me, Math.min(Me, this.yawOffset))
        }
        const Me = (0, Ue.l)(ee.maxPitch);
        this.pitchOffset = Math.max(-Me, Math.min(Me, this.pitchOffset))
      }
      apply(ee, Me) {
        this.pointedAt && this.limits && (this.yawOffset = (0, fe.D)(ee.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ee.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Pe = (0, fe.i)(ee.pitch + this.pitchOffset);
        this.pitchOffset = Pe - ee.pitch, Me.heading = (0, fe.A)(ee.heading + this.yawOffset), Me.pitch = Pe
      }
      unapply(ee, Me) {
        Me.heading = (0, fe.A)(ee.heading - this.yawOffset), Me.pitch = (0, fe.i)(ee.pitch - this.pitchOffset)
      }
    }
    const Re = 1e-6;

    function ue(ee) {
      return Math.sqrt(ee[0] * ee[0] + ee[1] * ee[1] + ee[2] * ee[2])
    }

    function Ze(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe,
        Ne = Ee * fe;
      return (2 * Ne - 3 * Ee + 1) * ee + (Ne - 2 * Ee + fe) * Me + (-2 * Ne + 3 * Ee) * Pe + (Ne - Ee) * Be
    }

    function Se(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe;
      return (6 * Ee - 6 * fe) * ee + (3 * Ee - 4 * fe + 1) * Me + (-6 * Ee + 6 * fe) * Pe + (3 * Ee - 2 * fe) * Be
    }

    function re(ee, Me) {
      const Pe = Me[0] - ee[0],
        Be = Me[1] - ee[1],
        fe = Me[2] - ee[2];
      return Math.sqrt(Pe * Pe + Be * Be + fe * fe)
    }

    function Ie(ee, Me, Pe, Be, fe, Ee) {
      for (let Ne = 0; Ne < 3; Ne++) Ee[Ne] = fe ? ee[Ne] * Be : Pe[Ne] - Me[Ne];
      return fe && function(ee, Me) {
        const Pe = ue(ee);
        if (Pe > Me) {
          const Be = Me / Pe;
          ee[0] *= Be, ee[1] *= Be, ee[2] *= Be
        }
      }(Ee, 3 * re(Me, Pe)), Ee
    }

    function De(ee, Me, Pe, Be) {
      for (let fe = 0; fe < 3; fe++) Be[fe] = 6 * (Me[fe] - ee[fe]) - 2 * Pe[fe];
      if (ue(Be) < Re)
        for (let fe = 0; fe < 3; fe++) Be[fe] = Me[fe] - ee[fe];
      return Be
    }

    function be(ee, Me) {
      return [2 * Me[0] - ee[0], 2 * Me[1] - ee[1], 2 * Me[2] - ee[2]]
    }

    function ve(ee, Me, Pe, Be, fe, Ee, Ne) {
      if (!Ee && !Ne) return 0;
      const Qe = Ee ? ee : 2 * Me - Pe,
        Fe = Ne ? Pe : 2 * Me - ee,
        ge = Ee ? Be : fe,
        Ue = Ne ? fe : Be,
        Ke = (Me - Qe) / ge,
        ke = (Fe - Me) / Ue;
      if (Ke * ke <= 0) return 0;
      const ie = (Fe - Qe) / (ge + Ue),
        de = 3 * Math.min(Math.abs(Ke), Math.abs(ke));
      return Math.max(-de, Math.min(de, ie))
    }

    function ne(ee, Me, Pe, Be, fe, Ee, Ne) {
      const {
        u: Qe,
        segmentMs: Fe
      } = ee;
      if (!ee.curved) return Pe + (Be - Pe) * Qe;
      return Ze(Pe, ve(Me, Pe, Be, ee.beforeMs, Fe, Ee, !0) * Fe, Be, ve(Pe, Be, fe, Fe, ee.afterMs, !0, Ne) * Fe, Qe)
    }

    function Ae(ee) {
      return Math.abs(ee.pitch) >= fe.d
    }
    class ae {
      constructor(ee, Me, Pe, Be, fe) {
        this.nodes = ee, this.prevNodes = Pe, this.nextNodes = Be, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = ee.map(((ee, Pe) => this.nodeTangent(Me, fe, Pe)))
      }
      sample(ee, Me, Pe) {
        const {
          index: Be,
          toIndex: Ee,
          segmentMs: Ne,
          curved: Qe
        } = ee, Fe = this.fromAngles, ge = this.toAngles, Ue = this.nodeAngles(Be, Pe.position, Me, Fe), Ke = this.nodeAngles(Ee, Pe.position, Me, ge);
        if (Ne > 0 && "aim" !== Ue && "aim" !== Ke && this.liveTangent(ee, Fe)) return Pe.heading = (0, fe.A)(Fe.heading), void(Pe.pitch = Fe.pitch);
        if ("none" === Ue && "none" === Ke) return;
        !Qe && Ne > 0 && ("tangent" === Ue && this.liveTangent(ee, Fe), "tangent" === Ke && this.liveTangent(ee, ge)), "none" === Ue ? (0, fe.l)(ge, Fe) : "none" === Ke && (0, fe.l)(Fe, ge);
        const ke = Qe && ee.beforeIndex >= 0 && "none" !== this.nodeAngles(ee.beforeIndex, Pe.position, Me, this.beforeAngles),
          ie = Qe && ee.afterIndex >= 0 && "none" !== this.nodeAngles(ee.afterIndex, Pe.position, Me, this.afterAngles),
          de = (0, fe.G)(Fe.heading, ge.heading),
          me = ne(ee, ke ? (0, fe.G)(Fe.heading, this.beforeAngles.heading) : 0, Fe.heading, de, ie ? (0, fe.G)(de, this.afterAngles.heading) : 0, ke, ie);
        Pe.heading = (0, fe.A)(me), Pe.pitch = (0, fe.i)(ne(ee, this.beforeAngles.pitch, Fe.pitch, ge.pitch, this.afterAngles.pitch, ke, ie))
      }
      nodeAngles(ee, Me, Pe, Be) {
        const fe = this.rawNodeAngles(ee, Me, Pe, Be);
        return "none" !== fe && Ae(Be) && !this.borrowHeading(this.prevNodes[ee], Me, Pe, Be) && this.borrowHeading(this.nextNodes[ee], Me, Pe, Be), fe
      }
      borrowHeading(ee, Me, Pe, Be) {
        const fe = this.borrowedAngles;
        return !(ee < 0 || "none" === this.rawNodeAngles(ee, Me, Pe, fe) || Ae(fe)) && (Be.heading = fe.heading, !0)
      }
      rawNodeAngles(ee, Me, Pe, Be) {
        const Ee = this.nodes[ee].keyframe;
        if (Ee.lookDirection) return (0, fe.o)(Ee.lookDirection, Be), "aim";
        if (void 0 !== Ee.lookAt) {
          const ee = Pe(Ee.lookAt);
          if (ee) return (0, fe.x)(Me, ee, Be), "aim"
        }
        const Ne = this.tangents[ee];
        return Ne ? ((0, fe.l)(Ne, Be), "tangent") : "none"
      }
      liveTangent(ee, Me) {
        const Pe = this.nodes[ee.index].position,
          Be = this.nodes[ee.toIndex].position,
          Ee = this.derivative;
        for (let fe = 0; fe < 3; fe++) Ee[fe] = Se(Pe[fe], ee.fromTangent[fe], Be[fe], ee.toTangent[fe], ee.u);
        return ue(Ee) > 1e-9 ? ((0, fe.o)(Ee, Me), !0) : !(re(Pe, Be) < Re) && ((0, fe.o)(De(Pe, Be, ee.u < .5 ? ee.toTangent : ee.fromTangent, Ee), Me), !0)
      }
      nodeTangent(ee, Me, Pe) {
        var Be;
        const Ee = ee[Pe];
        if (ue(Ee) > 1e-9) return (0, fe.o)(Ee, {
          heading: 0,
          pitch: 0
        });
        const Ne = null !== (Be = this.restDirectionTo(Pe, Pe + 1, ee, Me)) && void 0 !== Be ? Be : this.restDirectionTo(Pe, Pe - 1, ee, Me);
        return Ne ? (0, fe.o)(Ne, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ee, Me, Pe, Be) {
        const fe = this.nodes[ee],
          Ee = this.nodes[Me];
        if (!Ee || re(fe.position, Ee.position) < Re) return null;
        const [Ne, Qe] = Me > ee ? [fe, Ee] : [Ee, fe], Fe = Ie(Pe[Me], Ne.position, Qe.position, Qe.timeMs - Ne.timeMs, Be, [0, 0, 0]);
        return De(Ne.position, Qe.position, Fe, [0, 0, 0])
      }
    }

    function oe(ee, Me) {
      const Pe = ee.lookDirection || Me.lookDirection ? function(ee, Me) {
        if (!ee || !Me) return ee === Me;
        const Pe = ue(ee),
          Be = ue(Me);
        return Math.hypot(ee[0] / Pe - Me[0] / Be, ee[1] / Pe - Me[1] / Be, ee[2] / Pe - Me[2] / Be) < Re
      }(ee.lookDirection, Me.lookDirection) : (Be = ee.lookAt, fe = Me.lookAt, "object" !== typeof Be || "object" !== typeof fe ? Be === fe : re(Be, fe) < Re);
      var Be, fe;
      return re(ee.position, Me.position) < Re && ee.fov === Me.fov && Pe
    }
    class we {
      constructor(ee, Me, Pe) {
        if (this.smooth = Me, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === ee.length) throw new Error("A camera path needs at least one keyframe");
        for (let Ee = 1; Ee < ee.length; Ee++)
          if (!(ee[Ee].timeMs > ee[Ee - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ee.map((ee => {
          var Me;
          return {
            timeMs: ee.timeMs,
            position: [...ee.position],
            keyframe: ee,
            easing: (0, Ee.o)(null !== (Me = ee.easing) && void 0 !== Me ? Me : "linear")
          }
        }));
        const Be = this.nodes[0],
          fe = this.nodes[this.nodes.length - 1],
          Ne = Pe && this.nodes.length > 1;
        Ne && !oe(Be.keyframe, fe.keyframe) && this.nodes.push({
          ...Be,
          timeMs: fe.timeMs + (fe.timeMs - Be.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Ne ? this.nodes[this.nodes.length - 1].timeMs - Be.timeMs : 0, this.prevNodes = this.nodes.map(((ee, Me) => this.neighbour(Me, -1))), this.nextNodes = this.nodes.map(((ee, Me) => this.neighbour(Me, 1))), this.prevGaps = this.prevNodes.map(((ee, Me) => ee >= 0 ? this.gapMs(Me, -1) : 0)), this.nextGaps = this.nextNodes.map(((ee, Me) => ee >= 0 ? this.gapMs(Me, 1) : 0)), this.velocities = this.nodes.map(((ee, Me) => {
          const Pe = this.prevNodes[Me],
            Be = this.nextNodes[Me];
          return function(ee, Me, Pe, Be, fe, Ee) {
            if (Ee[0] = 0, Ee[1] = 0, Ee[2] = 0, !ee && !Pe) return Ee;
            const Ne = null !== ee && void 0 !== ee ? ee : be(null !== Pe && void 0 !== Pe ? Pe : Me, Me),
              Qe = null !== Pe && void 0 !== Pe ? Pe : be(null !== ee && void 0 !== ee ? ee : Me, Me),
              Fe = ee ? Be : fe,
              ge = Pe ? fe : Be,
              Ue = re(Ne, Me),
              Ke = re(Me, Qe);
            if (Ue < Re || Ke < Re) return Ee;
            const ke = Math.sqrt(Ue),
              ie = Math.sqrt(Ke),
              de = (ke + ie) / (Fe + ge);
            for (let me = 0; me < 3; me++) {
              const ee = (Me[me] - Ne[me]) / ke - (Qe[me] - Ne[me]) / (ke + ie) + (Qe[me] - Me[me]) / ie;
              Ee[me] = ee * de
            }
            return Ee
          }(Pe >= 0 ? this.nodes[Pe].position : null, ee.position, Be >= 0 ? this.nodes[Be].position : null, this.prevGaps[Me], this.nextGaps[Me], [0, 0, 0])
        })), this.aim = new ae(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Me)
      }
      sample(ee, Me, Pe, Be) {
        const fe = this.findSegment(this.pathTime(ee));
        this.samplePosition(fe, Be.position), this.aim.sample(fe, Me, Be);
        const {
          beforeIndex: Ee,
          afterIndex: Ne
        } = fe;
        Be.fov = ne(fe, Ee >= 0 ? this.fovAt(Ee, Pe) : 0, this.fovAt(fe.index, Pe), this.fovAt(fe.toIndex, Pe), Ne >= 0 ? this.fovAt(Ne, Pe) : 0, Ee >= 0, Ne >= 0)
      }
      pathTime(ee) {
        const Me = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ee <= Me) return ee;
        const Pe = ee - Me;
        return Me + Pe - this.loopMs * Math.floor(Pe / this.loopMs)
      }
      findSegment(ee) {
        const Me = this.nodes,
          Pe = this.segment;
        let Be = Pe.index;
        for (ee < Me[Be].timeMs && (Be = 0); Be < Me.length - 2 && Me[Be + 1].timeMs <= ee;) Be++;
        const fe = Math.min(Be + 1, Me.length - 1),
          Ne = Me[fe].timeMs - Me[Be].timeMs;
        return Pe.index = Be, Pe.toIndex = fe, Pe.segmentMs = Ne, Pe.u = Ne > 0 ? (0, Ee.n)((ee - Me[Be].timeMs) / Ne, Me[Be].easing) : 1, Pe.curved = this.smooth && Ne > 0, Pe.beforeIndex = this.prevNodes[Be], Pe.afterIndex = this.nextNodes[fe], Pe.beforeMs = this.prevGaps[Be], Pe.afterMs = this.nextGaps[fe], Pe
      }
      samplePosition(ee, Me) {
        const {
          fromTangent: Pe,
          toTangent: Be,
          curved: fe
        } = ee, Ee = this.nodes[ee.index].position, Ne = this.nodes[ee.toIndex].position;
        Ie(this.velocities[ee.index], Ee, Ne, ee.segmentMs, fe, Pe), Ie(this.velocities[ee.toIndex], Ee, Ne, ee.segmentMs, fe, Be);
        const Qe = ee.u;
        for (let Fe = 0; Fe < 3; Fe++) Me[Fe] = fe ? Ze(Ee[Fe], Pe[Fe], Ne[Fe], Be[Fe], Qe) : Ee[Fe] + (Ne[Fe] - Ee[Fe]) * Qe
      }
      fovAt(ee, Me) {
        var Pe;
        return null !== (Pe = this.nodes[ee].keyframe.fov) && void 0 !== Pe ? Pe : Me
      }
      neighbour(ee, Me) {
        const Pe = this.nodes.length - 1,
          Be = ee + Me;
        return Be >= 0 && Be <= Pe ? Be : this.loopMs <= 0 || Pe < 2 ? -1 : Be < 0 ? Pe - 1 : 1
      }
      gapMs(ee, Me) {
        const Pe = this.nodes.length - 1;
        if (1 === Me) {
          const Me = ee === Pe ? 0 : ee;
          return this.nodes[Me + 1].timeMs - this.nodes[Me].timeMs
        }
        const Be = 0 === ee ? Pe : ee;
        return this.nodes[Be].timeMs - this.nodes[Be - 1].timeMs
      }
    }

    function Je(ee, Me, Pe) {
      return null !== Pe && Number.isFinite(Pe) ? (ee.set(Me, Pe), Pe) : ee.get(Me)
    }
    class Xe {
      constructor(ee) {
        this.nK = ee, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Me => ee.getEntityPosition(Me), this.readAimPoint = Me => ee.getEntityAimPoint(Me)
      }
      aimPoint(ee) {
        return "string" !== typeof ee ? (0, Fe.r)(ee, 3) ? ee : null : this.resolve(ee, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ee) {
        const Me = "string" === typeof ee ? this.nK.getEntityAimPoint(ee) : ee;
        return Me && (0, Fe.r)(Me, 3) ? Me : null
      }
      feetPosition(ee) {
        return this.resolve(ee, this.readFeet, this.lastFeet)
      }
      heading(ee) {
        const Me = Je(this.lastHeadings, ee, this.nK.getEntityHeading(ee));
        return void 0 !== Me ? Me : ee === this.nK.localPlayerId ? 0 : this.heading(this.nK.localPlayerId)
      }
      pitch(ee) {
        var Me;
        return null !== (Me = Je(this.lastPitches, ee, this.nK.getEntityPitch(ee))) && void 0 !== Me ? Me : 0
      }
      lookHeading(ee) {
        var Me;
        return null !== (Me = Je(this.lastLookHeadings, ee, this.nK.getEntityLookHeading(ee))) && void 0 !== Me ? Me : this.heading(ee)
      }
      resolve(ee, Me, Pe) {
        const Be = Me(ee);
        let fe = Pe.get(ee);
        return Be && (0, Fe.r)(Be, 3) ? (fe || (fe = [0, 0, 0], Pe.set(ee, fe)), fe[0] = Be[0], fe[1] = Be[1], fe[2] = Be[2], fe) : fe || (ee === this.nK.localPlayerId ? null : this.resolve(this.nK.localPlayerId, Me, Pe))
      }
    }
    const le = 20 * Math.PI / 180,
      Ge = Math.cos(le);
    class Ve {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ee, Me, Pe, Be) {
        this.advance(Be);
        const fe = this.slice;
        ee < Me && (ee < this.nearest[fe] || !this.holdsAlong(fe, Pe)) && (this.nearest[fe] = ee, this.nearestDir.set(Pe, 3 * fe));
        let Ee = Math.min(ee, Me);
        for (let Fe = 0; Fe < 8; Fe++) this.nearest[Fe] < Ee && this.holdsAlong(Fe, Pe) && (Ee = this.nearest[Fe]);
        const Ne = this.distance,
          Qe = Ne < 0 || Ee <= Ne ? Ee : Ee + (Ne - Ee) * Math.exp(-Be / 150);
        return Me - Qe < .001 ? (this.reset(), Me) : (this.distance = Qe, Qe)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      tV(ee) {
        this.distance = ee.distance, this.nearest.set(ee.nearest), this.nearestDir.set(ee.nearestDir), this.slice = ee.slice, this.sliceLeftMs = ee.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ee, Me) {
        const Pe = 3 * ee;
        return Me[0] * this.nearestDir[Pe] + Me[1] * this.nearestDir[Pe + 1] + Me[2] * this.nearestDir[Pe + 2] >= Ge
      }
      advance(ee) {
        if (ee >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ee; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ye(ee) {
      return {
        heading: ee.heading,
        pitch: ee.pitch
      }
    }

    function Le(ee, Me) {
      Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) || (0, fe.l)(Me, ee)
    }

    function Ce(ee, Me, Pe, Be, Ee) {
      if (Me) return void(0, fe.o)(Me, Ee);
      const Ne = Be.aimPoint(Pe);
      Ne && (0, fe.x)(ee, Ne, Ee)
    }
    class We {
      constructor(ee, Me, Pe, Be) {
        this.settings = ee, this.nK = Me, this.targets = Pe, this.base = void 0, this.base = ye(Be)
      }
      update(ee, Me, Pe) {
        var Be;
        const fe = this.settings;
        (0, Fe.j)(fe.position, Pe.position), Ce(fe.position, fe.lookDirection, null !== (Be = fe.lookAt) && void 0 !== Be ? Be : this.nK.localPlayerId, this.targets, this.base), Me.apply(this.base, Pe), Pe.fov = ie(fe, this.nK)
      }
      continueFrom(ee) {
        ee instanceof We && (0, fe.l)(ee.base, this.base)
      }
      reset(ee) {
        Le(this.base, ee)
      }
    }
    class Ye {
      constructor(ee, Me, Pe, Be) {
        this.settings = ee, this.nK = Me, this.targets = Pe, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.SO = [0, 0, 0], this.started = !1, this.pull = new Ve, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = ye(Be), this.goal = [...Be.position]
      }
      update(ee, Me, Pe) {
        var Be, Ee;
        const Ne = this.settings,
          Qe = null !== (Be = Ne.target) && void 0 !== Be ? Be : this.nK.localPlayerId,
          ge = this.targets.feetPosition(Qe),
          Ue = "eye" === Ne.anchor;
        let Ke = !1;
        var ke;
        ge && (Ke = this.foundFeet && re(this.lastFeet, ge) > 32 + .1 * ee, (0, Fe.j)(ge, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (ke = Ue ? this.targets.aimPoint(Qe) : null) && void 0 !== ke ? ke : ge, Qe));
        const me = null !== (Ee = Ne.smoothMs) && void 0 !== Ee ? Ee : 0;
        !this.started || me < 1 || Ke ? ((0, Fe.j)(this.goal, this.smoothed), this.SO.fill(0), this.started = !0) : de(this.smoothed, this.SO, this.goal, me, ee), Ke && this.pull.reset(), (0, Fe.j)(this.smoothed, Pe.position);
        const Oe = !0 === Ne.avoidTerrain ? this.pullIn(Qe, ee, Pe) : 1;
        let Re = this.goal;
        if ("target" === Ne.offsetSpace) Re = Pe.position;
        else if (Oe < 1) {
          Re = this.aimOrigin;
          for (let ee = 0; ee < 3; ee++) Re[ee] = Pe.position[ee] + (this.goal[ee] - this.smoothed[ee]) * Oe
        }
        if (Ue && !Ne.lookDirection && void 0 === Ne.lookAt) {
          const Me = this.targets.lookHeading(Qe),
            Pe = this.targets.pitch(Qe),
            Be = 1 - Math.exp(-ee / 50),
            Ee = (0, fe.A)(this.eyeHeading + (0, fe.D)(this.eyeHeading, Me) * Be),
            Ne = this.eyePitch + (Pe - this.eyePitch) * Be,
            Fe = Qe !== this.nK.localPlayerId && Number.isFinite(Ee) && Number.isFinite(Ne) && !Ke;
          this.eyeHeading = Fe ? Ee : (0, fe.A)(Me), this.eyePitch = Fe ? Ne : Pe, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ue;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ce(Re, Ne.lookDirection, null !== (ue = Ne.lookAt) && void 0 !== ue ? ue : Qe, this.targets, this.base)
        }
        Me.apply(this.base, Pe), Pe.fov = ie(Ne, this.nK)
      }
      continueFrom(ee) {
        ee instanceof Ye && (0, Be.t)(ee.settings.target, this.settings.target) && ((0, fe.l)(ee.base, this.base), (0, Fe.j)(ee.goal, this.goal), (0, Fe.j)(ee.lastFeet, this.lastFeet), this.foundFeet = ee.foundFeet, (0, Fe.j)(ee.smoothed, this.smoothed), (0, Fe.j)(ee.SO, this.SO), this.started = ee.started, this.eyeHeading = ee.eyeHeading, this.eyePitch = ee.eyePitch, !0 === ee.settings.avoidTerrain && this.pull.tV(ee.pull))
      }
      reset(ee) {
        Le(this.base, ee), this.SO.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ee, Me, Pe) {
        const Be = this.targets.aimPoint(ee),
          fe = Pe.position,
          Ee = Be ? re(Be, fe) : NaN;
        if (!Be || !(Ee > 0)) return this.pull.reset(), 1;
        const Ne = this.toCamera;
        for (let Fe = 0; Fe < 3; Fe++) Ne[Fe] = (fe[Fe] - Be[Fe]) / Ee;
        const Qe = this.pull.update(function(ee, Me, Pe, Be) {
          const fe = ee.raycastTerrain(Me, Pe, Be);
          return null !== fe && Number.isFinite(fe) ? Math.min(Be, Math.max(0, fe - .2)) : Be
        }(this.nK, Be, Ne, Ee), Ee, Ne, Me);
        if (Qe >= Ee) return 1;
        for (let Fe = 0; Fe < 3; Fe++) fe[Fe] = Be[Fe] + Ne[Fe] * Qe;
        return Qe / Ee
      }
      placeGoal(ee, Me) {
        const Pe = this.settings.offset;
        let Be = Pe[0],
          fe = Pe[2];
        if ("target" === this.settings.offsetSpace) {
          const ee = this.targets.heading(Me),
            Ee = Math.cos(ee),
            Ne = Math.sin(ee);
          Be = Pe[0] * Ee + Pe[2] * Ne, fe = -Pe[0] * Ne + Pe[2] * Ee
        }
        this.goal[0] = ee[0] + Be, this.goal[1] = ee[1] + Pe[1], this.goal[2] = ee[2] + fe
      }
    }
    class Te {
      constructor(ee, Me, Pe, Be) {
        var fe, Ee;
        this.settings = ee, this.nK = Me, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ee.keyframes.length > 0 ? new we(ee.keyframes, null === (fe = ee.smooth) || void 0 === fe || fe, null !== (Ee = ee.loop) && void 0 !== Ee && Ee) : null, this.base = (0, Fe.f)(Be, (0, Fe.k)()), this.resolveTarget = ee => Pe.aimPoint(ee)
      }
      update(ee, Me, Pe) {
        this.elapsedMs += ee;
        const Be = ie(this.settings, this.nK);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Be, this.base) : this.base.fov = Be, (0, Fe.j)(this.base.position, Pe.position), Pe.fov = this.base.fov, Me.apply(this.base, Pe)
      }
      continueFrom(ee) {
        ee instanceof Te && (0, Be.t)(ee.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ee.elapsedMs, (0, Fe.f)(ee.base, this.base))
      }
      reset(ee) {
        Le(this.base, ee), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function xe(ee, Me) {
      return (0, Be.v)(ee, Me)
    }
    class He {
      constructor(ee, Me, Pe) {
        var Be;
        this.settings = ee, this.nK = Me, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const fe = null !== Pe && Pe.settings.mode === ee.mode,
          Ee = fe ? Pe.pose : Me.getDefaultPose();
        this.pose = (0, Fe.f)(Ee, (0, Fe.k)()), this.lastGoodPose = (0, Fe.f)(fe ? Pe.lastGoodPose : Ee, (0, Fe.k)()), this.look = new Oe(ee.playerLook), this.targets = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.targets) && void 0 !== Be ? Be : new Xe(Me);
        const Ne = (0, Fe.f)(Ee, (0, Fe.k)());
        fe && Pe.look.unapply(Ne, Ne), this.mode = function(ee, Me, Pe, Be) {
          switch (ee.mode) {
            case "fixed":
              return new We(ee, Me, Pe, Be);
            case "follow":
              return new Ye(ee, Me, Pe, Be);
            case "path":
              return new Te(ee, Me, Pe, Be);
            case "frame":
              return new me(ee, Me, Pe, Be)
          }
        }(ee, Me, this.targets, Ne), fe && (this.look.continueFrom(Pe.look), this.mode.continueFrom(Pe.mode))
      }
      update(ee, Me) {
        return this.look.update(ee, Me), this.mode.update(ee, this.look, this.pose), (0, Fe.n)(this.pose) ? (0, Fe.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, Fe.f)(this.lastGoodPose, this.pose), this.mode.reset((0, Fe.n)(this.lastGoodPose) ? this.lastGoodPose : this.nK.getDefaultPose())), this.pose
      }
    }

    function qe(ee) {
      return [0, 0, ee[2], ee[3]]
    }
    class ze {
      constructor(ee) {
        this.nK = ee, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Qe, this.shot = null, this.blend = null, this.mixed = (0, Fe.k)(), this.output = (0, Fe.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ee) {
        const Me = (0, ge.b)(ee);
        if ((0, Be.t)(Me, this.pending ? this.pending.settings : this.settings)) return;
        const Pe = xe(this.settings, Me);
        if (void 0 !== Me.transition && !Pe) return this.pending = {
          settings: Me,
          shot: "default" === Me.mode ? null : new He(Me, this.nK, null)
        }, void this.fade.fadeOut(Me.transition);
        const fe = null !== this.pending;
        this.pending = null, !fe && Pe || this.fade.fadeIn(Be.m.minTransitionFadeMs), this.show(Me, !1)
      }
      show(ee, Me) {
        var Pe, fe;
        if ((0, Be.t)(ee, this.settings)) return;
        const Ne = !Me && xe(this.settings, ee);
        this.settings = ee;
        const Qe = null !== this.blend && this.blend.elapsedMs > 0,
          ge = (0, Fe.f)(this.hasOutput ? this.output : this.nK.getDefaultPose(), (0, Fe.k)());
        if (this.shot = "default" === ee.mode ? null : new He(ee, this.nK, Me ? null : this.shot), Ne) return;
        const Ue = Me || !this.shot && !this.hasOutput ? 0 : null !== (Pe = ee.blendInMs) && void 0 !== Pe ? Pe : 0;
        if (Ue <= 0) return void(this.blend = null);
        const Ke = (0, Ee.o)(null !== (fe = ee.blendEasing) && void 0 !== fe ? fe : "easeInOut");
        this.blend = {
          from: ge,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Ue,
          easing: Qe ? qe(Ke) : Ke
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(ee, Me) {
        const Pe = Number.isFinite(ee) && ee > 0 ? ee : 0;
        if (this.fade.advance(Pe) && null !== this.pending) {
          const {
            settings: ee
          } = this.pending;
          this.pending = null, this.show(ee, !0)
        }
        this.loadingPositions.length = 0;
        const Be = this.pending;
        if (null !== Be && void 0 !== Be && Be.shot) {
          const ee = "path" === Be.settings.mode ? 0 : Pe;
          this.noteLoadingPosition(Be.shot.update(ee, Fe.d).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Ne = this.shot ? this.shot.update(Pe, Me) : this.nK.getDefaultPose();
        this.shot && this.noteLoadingPosition(Ne.position);
        const Qe = this.blend;
        if (!Qe) return this.writeOutput(Ne);
        Qe.elapsedMs += Pe;
        const ge = Math.min(1, Qe.elapsedMs / Qe.durationMs);
        if (Qe.headingDelta = Number.isFinite(Qe.headingDelta) ? (0, fe.G)(Qe.headingDelta, Ne.heading - Qe.from.heading) : (0, fe.D)(Qe.from.heading, Ne.heading), (0, Fe.t)(Qe.from, Ne, Qe.headingDelta, (0, Ee.n)(ge, Qe.easing), this.mixed), ge >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Qe.fromScripted && this.noteLoadingPosition(Qe.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ee) {
        if (ee.every(Number.isFinite)) {
          const Me = this.loadingPositions;
          Me.push((0, Fe.j)(ee, this.loadingSlots[Me.length]))
        }
      }
      writeOutput(ee) {
        const Me = this.output;
        (0, Fe.n)(ee) ? (0, Fe.f)(ee, Me) : this.hasOutput || (0, Fe.f)(this.nK.getDefaultPose(), Me), Me.pitch = (0, fe.i)(Me.pitch);
        const Pe = this.nK.getDefaultFov(),
          Ee = Number.isFinite(Pe) && Pe > 0 && Pe < 180,
          Ne = Ee ? Math.min(Be.m.minFov, Pe) : Be.m.minFov,
          Qe = Ee ? Math.max(Be.m.maxFov, Pe) : Be.m.maxFov;
        return Me.fov = Number.isFinite(Me.fov) ? Math.min(Qe, Math.max(Ne, Me.fov)) : Qe, this.hasOutput = !0, Me
      }
    }
  },
  41763: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      f: () => Qe,
      j: () => Ne,
      k: () => Ee,
      n: () => ge,
      r: () => Fe,
      t: () => Ue
    });
    var Be = Pe(39198);
    const fe = {
      fC: 0,
      gC: 0
    };

    function Ee() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Ne(ee, Me) {
      return Me[0] = ee[0], Me[1] = ee[1], Me[2] = ee[2], Me
    }

    function Qe(ee, Me) {
      return Ne(ee.position, Me.position), Me.heading = ee.heading, Me.pitch = ee.pitch, Me.fov = ee.fov, Me
    }

    function Fe(ee, Me) {
      return Array.isArray(ee) && ee.length === Me && ee.every(Number.isFinite)
    }

    function ge(ee) {
      return Fe(ee.position, 3) && Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) && Number.isFinite(ee.fov)
    }

    function Ue(ee, Me, Pe, fe, Ee) {
      for (let Be = 0; Be < 3; Be++) Ee.position[Be] = ee.position[Be] + (Me.position[Be] - ee.position[Be]) * fe;
      return Ee.heading = (0, Be.A)(ee.heading + Pe * fe), Ee.pitch = ee.pitch + (Me.pitch - ee.pitch) * fe, Ee.fov = ee.fov + (Me.fov - ee.fov) * fe, Ee
    }
  },
  41788: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => be,
      e: () => ie
    });
    var Be = Pe(41783),
      fe = Pe(41763);
    const Ee = Be.i,
      Ne = Be.p,
      Qe = Be.k;

    function Fe(ee, Me, Pe, Be) {
      return Number.isFinite(ee) ? Math.min(Pe, Math.max(Me, ee)) : Be
    }

    function ge(ee, Me, Pe) {
      return void 0 !== ee && Number.isFinite(ee) ? Math.min(Pe, Math.max(Me, ee)) : void 0
    }

    function Ue(ee) {
      const Me = Be.m.maxCoordinate;
      return [Math.min(Me, Math.max(-Me, ee[0])), Math.min(Me, Math.max(-Me, ee[1])), Math.min(Me, Math.max(-Me, ee[2]))]
    }

    function Ke(ee) {
      return "string" === typeof ee ? ee : (0, fe.r)(ee, 3) ? Ue(ee) : void 0
    }
    const ke = new RegExp(Be.s);

    function ie(ee) {
      return "string" === typeof ee && ke.test(ee)
    }

    function de(ee) {
      const Me = [];
      if (!Array.isArray(ee)) return Me;
      for (const Pe of ee.slice(0, Be.m.maxFrameTargets)) {
        const ee = Ke(Pe);
        void 0 === ee || "string" === typeof ee && !ie(ee) || Me.push(ee)
      }
      return Me
    }

    function me(ee) {
      if (!(0, fe.r)(ee, 3)) return;
      const Me = Math.max(Math.abs(ee[0]), Math.abs(ee[1]), Math.abs(ee[2])),
        Pe = Math.hypot(ee[0] / Me, ee[1] / Me, ee[2] / Me);
      return 0 === Me || Me * Pe < Be.m.minDirectionLength ? void 0 : [ee[0] / Me / Pe, ee[1] / Me / Pe, ee[2] / Me / Pe]
    }

    function Oe(ee) {
      if (void 0 !== ee) return "string" === typeof ee ? Ee.includes(ee) ? ee : void 0 : (0, fe.r)(ee, 4) ? [Fe(ee[0], 0, 1, 0), Fe(ee[1], Be.m.minEasingY, Be.m.maxEasingY, 0), Fe(ee[2], 0, 1, 1), Fe(ee[3], Be.m.minEasingY, Be.m.maxEasingY, 1)] : "linear"
    }

    function Re(ee) {
      if (ee) return {
        maxYaw: Fe(ee.maxYaw, 0, Be.m.maxPlayerLook, 0),
        maxPitch: Fe(ee.maxPitch, 0, Be.m.maxPlayerLook, 0),
        returnMs: ge(ee.returnMs, 0, Be.m.maxReturnMs)
      }
    }
    const ue = new RegExp(Be.c);

    function Ze(ee) {
      var Me;
      if ("object" !== typeof ee || null === ee) return;
      const Pe = Be.m.maxTransitionMs,
        fe = Be.m.minTransitionFadeMs;
      return {
        colour: "string" === typeof ee.colour && ue.test(ee.colour) ? ee.colour : Be.f,
        outMs: Fe(ee.outMs, fe, Pe, fe),
        holdMs: Fe(null !== (Me = ee.holdMs) && void 0 !== Me ? Me : 0, 0, Pe, 0),
        inMs: Fe(ee.inMs, fe, Pe, fe)
      }
    }

    function Se(ee) {
      return !0 === ee || void 0
    }

    function re(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const Me = ee.lookAt;
      return Number.isFinite(ee.timeMs) && (0, fe.r)(ee.position, 3) && (void 0 === Me || "string" === typeof Me || (0, fe.r)(Me, 3))
    }

    function Ie(ee) {
      return {
        ...ee,
        timeMs: Fe(ee.timeMs, 0, Be.m.maxPathMs, 0),
        position: Ue(ee.position),
        lookAt: Ke(ee.lookAt),
        lookDirection: me(ee.lookDirection),
        fov: ge(ee.fov, Be.m.minFov, Be.m.maxFov),
        easing: Oe(ee.easing)
      }
    }

    function De(ee) {
      const Me = [];
      if (!Array.isArray(ee)) return Me;
      for (const Pe of ee.slice(0, Be.m.maxKeyframes)) {
        if (!re(Pe)) continue;
        const ee = Ie(Pe);
        (0 === Me.length || ee.timeMs > Me[Me.length - 1].timeMs) && Me.push(ee)
      }
      return Me
    }

    function be(ee) {
      if ("object" !== typeof ee || null === ee) return {
        mode: "default"
      };
      const Me = {
          blendInMs: ge(ee.blendInMs, 0, Be.m.maxBlendInMs),
          blendEasing: Oe(ee.blendEasing),
          transition: Ze(ee.transition),
          letterbox: Se(ee.letterbox),
          hideHud: Se(ee.hideHud)
        },
        Pe = {
          mode: "default",
          ...Me
        };
      if ("default" === ee.mode || "fixed" === ee.mode && !(0, fe.r)(ee.position, 3)) return Pe;
      const Ee = {
        ...Me,
        fov: ge(ee.fov, Be.m.minFov, Be.m.maxFov),
        playerFacing: (ke = ee.playerFacing, Ne.includes(ke) ? ke : void 0),
        playerLook: Re(ee.playerLook)
      };
      var ke, ie, ue;
      switch (ee.mode) {
        case "fixed":
          return {
            ...ee, ...Ee, position: Ue(ee.position), lookAt: Ke(ee.lookAt), lookDirection: me(ee.lookDirection)
          };
        case "follow":
          return {
            ...ee, ...Ee, target: "string" === typeof ee.target ? ee.target : void 0, anchor: (ue = ee.anchor, Qe.includes(ue) ? ue : void 0), lookAt: Ke(ee.lookAt), offset: (ie = ee.offset, Array.isArray(ie) ? [Fe(ie[0], -Be.m.maxOffset, Be.m.maxOffset, 0), Fe(ie[1], -Be.m.maxOffset, Be.m.maxOffset, 0), Fe(ie[2], -Be.m.maxOffset, Be.m.maxOffset, 0)] : [0, 0, 0]), lookDirection: me(ee.lookDirection), smoothMs: ge(ee.smoothMs, 0, Be.m.maxSmoothMs)
          };
        case "path":
          return {
            ...ee, ...Ee, keyframes: De(ee.keyframes)
          };
        case "frame":
          return {
            ...ee, ...Ee, targets: de(ee.targets), viewHeading: ge(ee.viewHeading, -Be.m.maxFrameHeading, Be.m.maxFrameHeading), viewElevation: ge(ee.viewElevation, 0, Be.m.maxFrameElevation), padding: ge(ee.padding, 0, Be.m.maxFrameDistance), closestDistance: ge(ee.closestDistance, 0, Be.m.maxFrameDistance), furthestDistance: ge(ee.furthestDistance, 0, Be.m.maxFrameDistance), smoothMs: ge(ee.smoothMs, 0, Be.m.maxSmoothMs)
          };
        default:
          return Pe
      }
    }
  },
  41814: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41710: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Me.set(ee), Me
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41706: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(3574),
      fe = Pe.n(Be);
    const Ee = [1, 1, 1];

    function Ne(ee) {
      if (!ee) return [...Ee];
      try {
        const [Me, Pe, Be] = fe()(ee).rgb().array();
        return [Me / 255, Pe / 255, Be / 255]
      } catch (Me) {
        return console.warn(`Invalid groundArrowPath colour "${ee}":`, Me), [...Ee]
      }
    }
  },
  41809: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      f: () => ge,
      h: () => Fe
    });
    var Be = Pe(296),
      fe = Pe(4166);
    const Ee = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Ne = 512;

    function Qe(ee) {
      var Me;
      const Pe = Math.min(screen.width, screen.height) * (null !== (Me = (0, Be.c)()) && void 0 !== Me ? Me : (0, fe.o)());
      return Math.max(window.innerHeight * (0, fe.o)(), Pe) / (0, fe.p)(ee)
    }

    function Fe(ee, Me, Pe) {
      return Me / (2 * Math.tan(Pe / 2)) > Ne ? ee : ge(ee)
    }

    function ge(ee) {
      return ee.map((ee => ee.replace(Ee, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41550: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Qe,
      h: () => Fe
    });
    const Be = "waterEnter",
      fe = "waterDive",
      Ee = "waterSwim",
      Ne = "waterUnder",
      Qe = [Be, fe, Ee, Ne];
    class Fe {
      constructor(ee) {
        this.host = ee, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      IK(ee) {
        const Me = ee.eligible && ee.bodyInWater,
          Pe = ee.eligible && ee.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Me, this.outSinceMs = Me ? 1 / 0 : -1 / 0), Me !== this.bodyIn && (this.bodyIn = Me, Me ? this.enter(ee) : this.outSinceMs = ee.nowMs), Me && !ee.onGround && ee.hspeed >= 1 && ee.KQ > 0 && (this.swum += ee.KQ, this.swum >= 3 && (this.swum = 0, this.host.play(Ee, .1, .9 + .2 * this.host.random()))), this.eye(Pe, Me, ee.nowMs), this.prevHspeed = Number.isFinite(ee.hspeed) ? ee.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(ee) {
        const Me = ee.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, Me >= 1e3 && (this.swum = 0), ee.jumped || Me < 1e3 || ee.nowMs - this.lastSplashMs < 1e3) return;
        const Pe = Math.min(.5 * Math.max(ee.hspeed, this.prevHspeed), 14),
          Ee = Math.max(-Math.min(ee.uR, ee.prevVy), Pe);
        if (!(Ee >= 2)) return;
        this.lastSplashMs = ee.nowMs;
        const Ne = this.host.random();
        Ee >= 15 ? this.host.play(fe, .35 + .25 * Math.min(1, (Ee - 15) / 9), .92 + .08 * Ne) : this.host.play(Be, .1 + (Ee - 2) / 13 * .3, .95 + .15 * Ne)
      }
      eye(ee, Me, Pe) {
        if (ee) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = Pe), !(Pe - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(Ne), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = Pe), void(Pe - this.eyeOutSinceMs >= (Me ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = Pe));
          this.looping && Pe - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41703: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(219);

    function fe(ee, Me, Pe, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
      const ke = Be.e.UK,
        ie = Ee - Pe;
      let de = ie * (Ne - fe);
      Ue.fill(0, 0, de);
      for (let Be = Math.floor((Fe - 1) / ke);
        (Be + 1) * ke > Qe; Be--) {
        const me = Be * ke;
        for (let Oe = Math.floor(Pe / ke); Oe * ke < Ee; Oe++) {
          const Re = Oe * ke,
            ue = Math.max(Pe - Re, 0),
            Ze = Math.min(Ee - Re, ke);
          for (let Ee = Math.floor(fe / ke); Ee * ke < Ne; Ee++) {
            const Se = ee(Oe, Be, Ee);
            if (!Se) continue;
            const re = Ee * ke,
              Ie = Math.max(fe - re, 0),
              De = Math.min(Ne - re, ke),
              be = Se.qi,
              ve = Se.Hk,
              ne = ve.data;
            for (let ee = Math.min(Fe - 1 - me, ke - 1); ee >= Math.max(Qe - me, 0); ee--) {
              const Be = be[ee],
                Ee = Be === Me;
              if (Ee || 0 !== ge[Be]) {
                for (let Me = ue; Me < Ze; Me++)
                  for (let Ne = Ie; Ne < De; Ne++) {
                    const Qe = (re + Ne - fe) * ie + Re + Me - Pe;
                    if (0 !== Ue[Qe]) continue;
                    const Fe = Ee ? ne[ve.index(Me, ee, Ne)] : Be;
                    0 !== ge[Fe] && (Ue[Qe] = Fe, Ke[Qe] = me + ee, de--)
                  }
                if (0 === de) return
              }
            }
          }
        }
      }
    }
  },
  35864: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => Qe,
      j: () => Ne,
      m: () => fe,
      q: () => Be
    });
    const Be = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      fe = "/textures/dayNight/sun.png",
      Ee = "/textures/dayNight/moon.png",
      Ne = "/textures/dayNight/stars",
      Qe = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41783: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ke,
      f: () => ke,
      i: () => Be,
      k: () => fe,
      m: () => ge,
      p: () => Ee,
      s: () => Ue,
      t: () => Fe,
      v: () => Qe
    });
    const Be = ["linear", "easeIn", "easeOut", "easeInOut"],
      fe = ["feet", "eye"],
      Ee = ["movement", "camera", "cursor"],
      Ne = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Qe(ee, Me) {
      return Fe(ee, Me, Ne)
    }

    function Fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ee === Me || Number.isNaN(ee) && Number.isNaN(Me)) return !0;
      if ("object" !== typeof ee || "object" !== typeof Me || null === ee || null === Me || Array.isArray(ee) !== Array.isArray(Me)) return !1;
      const Be = ee,
        fe = Me;
      for (const Ee of new Set([...Object.keys(Be), ...Object.keys(fe)]))
        if (!Pe.includes(Ee) && !Fe(Be[Ee], fe[Ee])) return !1;
      return !0
    }
    const ge = {
        maxBlendInMs: 1e4,
        minFov: 10,
        maxFov: 120,
        maxOffset: 128,
        maxSmoothMs: 5e3,
        maxReturnMs: 1e4,
        maxTransitionMs: 5e3,
        minTransitionFadeMs: 200,
        minFadeTurnMs: 333,
        maxPlayerLook: 180,
        maxKeyframes: 64,
        maxPathMs: 6e5,
        maxFrameTargets: 64,
        maxFrameDistance: 128,
        maxFrameHeading: 360,
        maxFrameElevation: 90,
        maxCoordinate: 1e6,
        minDirectionLength: 1e-6,
        minEasingY: -1,
        maxEasingY: 2
      },
      Ue = "^-[1-9][0-9]*$",
      Ke = "^#[0-9a-fA-F]{6}$",
      ke = "#000000"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);