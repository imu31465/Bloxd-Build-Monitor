export const id = 118;
export const ids = [118];
export const modules = {
  43135: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      h: () => Me
    });
    var le = je(42376);
    const Me = {
        now: () => performance.now(),
        after: (ee, Qe) => {
          const je = setTimeout(Qe, ee);
          return () => {
            clearTimeout(je)
          }
        }
      },
      ae = le.h / le.o * 1e3 + 200;
    class Re {
      constructor(ee, Qe, je) {
        this.send = ee, this.isSuspended = Qe, this.clock = je, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ee, Qe) {
        const je = (0, le.r)(ee, Qe);
        null !== je && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ee)}: 100 are already waiting to be sent`) : (this.held.push({
          message: je,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(je))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < le.h || this.clock.now() - this.sentAt[0] >= ae
      }
      sendNow(ee) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > le.h && this.sentAt.shift(), this.send(ee)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= le.k) return;
        const ee = this.held.map((ee => {
          let {
            message: Qe
          } = ee;
          return Qe.Oo
        }));
        this.held.length = 0, console.warn(`Dropping ${ee.length} game messages, the oldest held over ${le.k} ms: ${JSON.stringify(ee)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ee = this.isSuspended() ? 250 : this.sentAt[0] + ae - this.clock.now();
        this.cancelFlush = this.clock.after(ee, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ee = this.held[0];
            this.held.shift(), this.sendNow(ee.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42643: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => Me
    });
    const le = new Map;

    function Me(ee, Qe) {
      le.set(ee, Qe)
    }

    function ae(ee) {
      return ee ? le.get(ee) : void 0
    }
  },
  43828: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(42089);

    function Me(ee, Qe, je) {
      var Me, ae, Re, ne, Ye, re, oe;
      const Ke = (0, le.c)(ee, Qe, je[0], je[1], je[2]),
        ie = Ke ? null !== (Me = Ke.textCell) && void 0 !== Me ? Me : Ke.rect.anchor : je,
        Ae = Qe(ie[0], ie[1], ie[2]);
      return {
        pos: [je[0], je[1], je[2]],
        noticeboardSpan: Ke && {
          width: Ke.rect.width,
          height: Ke.rect.height
        },
        text: null !== (ae = null === Ae || void 0 === Ae || null === (Re = Ae.persisted) || void 0 === Re || null === (ne = Re.shared) || void 0 === ne ? void 0 : ne.text) && void 0 !== ae ? ae : "",
        textSize: null !== (Ye = null === Ae || void 0 === Ae || null === (re = Ae.persisted) || void 0 === re || null === (oe = re.shared) || void 0 === oe ? void 0 : oe.textSize) && void 0 !== Ye ? Ye : null
      }
    }
  },
  42406: (ee, Qe, je) => {
    function le(ee) {
      switch (ee.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    je.d(Qe, {
      b: () => Me,
      e: () => ae,
      f: () => le
    });
    const Me = 4,
      ae = 3
  },
  43194: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    var le = je(450);
    const Me = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class ae {
      constructor(ee) {
        this.importGame = ee, this.loads = new Map, this.loaded = new Map
      }
      load(ee) {
        const Qe = (0, le.dc)(ee);
        if (!Me.has(Qe)) return Promise.resolve(void 0);
        let je = this.loads.get(Qe);
        return je || (je = this.importGame(Qe).then((ee => {
          const je = ee.default;
          if ("function" !== typeof je) throw new Error(`${Qe}'s client code has no default-exported factory`);
          return this.loaded.set(Qe, je), je
        })).catch((ee => {
          throw this.loads.delete(Qe), ee
        })), this.loads.set(Qe, je)), je
      }
      loadedFactory(ee) {
        const Qe = (0, le.dc)(ee);
        if (!Me.has(Qe)) return;
        const je = this.loaded.get(Qe);
        if (!je) throw new Error(`${Qe}'s client code started before it loaded`);
        return je
      }
    }
  },
  43188: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Object.values({
        ...ee,
        ...Qe
      }).filter((ee => null !== ee))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  43831: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(11753),
      Me = je(37130),
      ae = je(5422);

    function Re(ee) {
      if (ee === le.d) return 0;
      const Qe = (0, ae.b)(ee);
      if (void 0 !== Qe && Qe <= Me.MAX_BLOCK_ID) return Qe;
      const je = (0, ae.b)(ee.split("|")[0]);
      if (void 0 !== je && je <= Me.MAX_BLOCK_ID && (0, Me.rootMetaDescOf)(je) === ee) return je;
      throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  43237: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(20);
    class Me {
      constructor(ee) {
        this.screen = ee, this.hidesHud = !1
      }
      show(ee, Qe) {
        this.screen.setFade(ee.colour, ee.alpha), this.screen.setLetterbox(!0 === Qe.letterbox, ee.alpha < 1), this.setHudHidden(!0 === Qe.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ee) {
        this.hidesHud !== ee && (this.hidesHud = ee, le.d.set({
          isUiHiddenByCamera: ee
        }))
      }
    }
  },
  43233: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      c: () => Me
    });
    var le = je(40503);

    function Me(ee) {
      var Qe;
      const je = "default" === ee.mode ? "movement" : null !== (Qe = ee.playerFacing) && void 0 !== Qe ? Qe : "movement";
      return "cursor" === je ? {
        facing: je,
        mouseTurns: null
      } : {
        facing: je,
        mouseTurns: "default" !== ee.mode && void 0 !== ee.playerLook ? "look" : "view"
      }
    }

    function ae(ee, Qe, je, Me, ae, Re) {
      return Re.WH = 0, Re.IH = 0, Re.pointedAt = void 0, void 0 !== Me ? ae ? (Re.pointedAt = Me, ee) : (0, le.F)(Me.heading) : ae ? (Re.WH = Qe, Re.IH = je, ee) : (0, le.F)(ee + Qe)
    }
  },
  43217: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => xe
    });
    var le = je(43224),
      Me = je(40503),
      ae = je(40789);

    function Re(ee, Qe, je, le) {
      if (!(le > 0)) return Qe;
      const Me = Qe > ee ? Math.min(Qe, ee + je / le) : Math.max(Qe, ee - je / le);
      return Math.abs(Qe - Me) < 1e-9 ? Qe : Me
    }
    class ne {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.ZH = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: le.e,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ee) {
        !this.isGoingOut() && this.sinceTurnMs < le.m.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ee
        } : (this.waiting = null, this.startOut(ee))
      }
      fadeIn(ee) {
        this.isGoingOut() ? this.sinceTurnMs < le.m.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ee
        } : (this.waiting = null, this.startIn(ee)) : this.waiting = null
      }
      advance(ee) {
        const Qe = this.waiting;
        if (null === Qe) return this.step(ee);
        const je = le.m.minFadeTurnMs - this.sinceTurnMs;
        if (je > ee) return this.step(ee);
        const Me = this.step(je);
        return this.waiting = null, "out" === Qe.turn ? this.startOut(Qe.transition) : this.startIn(Qe.minMs), this.step(ee - je) || Me
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ee) {
        ("in" === this.phase || null === this.phase && this.clearMs < le.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ee.colour), this.outMs = ee.outMs, this.holdMs = ee.holdMs, this.inMs = ee.inMs
      }
      startIn(ee) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ee, this.inMs)
      }
      step(ee) {
        const Qe = this.screen;
        this.sinceTurnMs += ee, null === this.phase && (this.clearMs += ee);
        let je = !1,
          Me = ee;
        if ("out" === this.phase) {
          const le = (1 - Qe.alpha) * this.outMs;
          if (Qe.alpha = Re(Qe.alpha, 1, ee, this.outMs), Qe.alpha < 1) return !1;
          this.phase = "hold", this.ZH = 0, Me = Math.max(0, ee - le), je = !0
        }
        let ae = ee;
        if ("hold" === this.phase) {
          this.ZH += Me;
          const ee = Math.min(this.ZH - this.holdMs, this.sinceTurnMs - le.m.minFadeTurnMs);
          if (ee < 0 || je) return je;
          this.phase = "in", this.sinceTurnMs = ee, ae = ee
        }
        return "in" === this.phase && (Qe.alpha = Re(Qe.alpha, 0, ae, this.inMs), Qe.alpha <= 0 && (this.phase = null, this.clearMs = 0)), je
      }
    }
    var Ye = je(43206),
      re = je(43230),
      oe = je(40800),
      Ke = je(2311),
      ie = je(40320);

    function Ae(ee, Qe) {
      for (let je = 0; je < Qe.length; je++) Qe[je] = ee[je]
    }

    function we(ee, Qe) {
      var je;
      return null !== (je = ee.fov) && void 0 !== je ? je : Qe.getDefaultFov()
    }

    function fe(ee, Qe, je, le, Me) {
      const ae = 2 / le,
        Re = Math.exp(-ae * Me);
      for (let ne = 0; ne < ee.length; ne++) {
        const le = ee[ne] - je[ne],
          Ye = (Qe[ne] + ae * le) * Me;
        ee[ne] = je[ne] + (le + Ye) * Re, Qe[ne] = (Qe[ne] - ae * Ye) * Re
      }
    }
    class Ne {
      constructor(ee, Qe, je, le) {
        var ae, Re, ne, Ye, re;
        this.settings = ee, this.dK = Qe, this.targets = je, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.TN = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Me.F)((0, Ke.l)(null !== (ae = ee.viewHeading) && void 0 !== ae ? ae : 0)),
          pitch: (0, Me.m)((0, Ke.l)(null !== (Re = ee.viewElevation) && void 0 !== Re ? Re : 45))
        }, this.closestDistance = null !== (ne = ee.closestDistance) && void 0 !== ne ? ne : Math.min(6, null !== (Ye = ee.furthestDistance) && void 0 !== Ye ? Ye : 1 / 0), this.furthestDistance = null !== (re = ee.furthestDistance) && void 0 !== re ? re : Math.max(64, this.closestDistance);
        const oe = (0, Me.k)(this.base.heading, this.base.pitch, this.forward),
          ie = le.position,
          Ae = this.closestDistance;
        this.goal = [ie[0] + oe[0] * Ae, ie[1] + oe[1] * Ae, ie[2] + oe[2] * Ae, Ae, this.base.heading, this.base.pitch]
      }
      update(ee, Qe, je) {
        var le, ae;
        this.placeGoal(null !== (le = this.settings.fov) && void 0 !== le ? le : this.dK.getBaseFov()), this.goal[4] = (0, Me.I)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Re = null !== (ae = this.settings.smoothMs) && void 0 !== ae ? ae : 400;
        !this.started || Re < 1 ? (Ae(this.goal, this.smoothed), this.TN.fill(0), this.started = !0) : fe(this.smoothed, this.TN, this.goal, Re, ee), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Me.m)(this.smoothed[5]), Qe.apply(this.angles, je);
        const ne = (0, Me.k)(je.heading, je.pitch, this.forward);
        for (let Me = 0; Me < 3; Me++) je.position[Me] = this.smoothed[Me] - ne[Me] * this.smoothed[3];
        je.fov = we(this.settings, this.dK)
      }
      continueFrom(ee) {
        ee instanceof Ne && (Ae(ee.goal, this.goal), Ae(ee.smoothed, this.smoothed), Ae(ee.TN, this.TN), this.framedTargets = ee.framedTargets, this.started = ee.started)
      }
      reset() {
        this.TN.fill(0), this.started = !1
      }
      placeGoal(ee) {
        var Qe;
        let je = 0;
        for (const oe of this.settings.targets) {
          const ee = this.targets.currentAimPoint(oe);
          ee && (0, Ye.g)(ee, this.pointAt(je++))
        }
        if (je > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ee = this.targets.aimPoint(this.dK.localPlayerId);
          ee && (0, Ye.g)(ee, this.pointAt(je++))
        }
        const le = this.goal;
        if (0 === je) return void(le[3] = this.withinDistances(le[3]));
        for (let Ye = 0; Ye < 3; Ye++) {
          let ee = 1 / 0,
            Qe = -1 / 0;
          for (let le = 0; le < je; le++) ee = Math.min(ee, this.points[le][Ye]), Qe = Math.max(Qe, this.points[le][Ye]);
          le[Ye] = (ee + Qe) / 2
        }
        let Me = 0;
        for (let Ye = 0; Ye < je; Ye++) {
          const ee = this.points[Ye];
          Me = Math.max(Me, Math.hypot(ee[0] - le[0], ee[1] - le[1], ee[2] - le[2]))
        }
        const ae = Math.tan((0, Ke.l)(ee) / 2),
          Re = Math.atan(ae * (!0 === this.settings.letterbox ? ie.e : 1)),
          ne = Math.atan(ae * this.dK.getAspectRatio()),
          re = (Me + (null !== (Qe = this.settings.padding) && void 0 !== Qe ? Qe : 2)) / Math.sin(Math.min(Re, ne));
        le[3] = this.withinDistances(re)
      }
      withinDistances(ee) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ee))
      }
      pointAt(ee) {
        return ee === this.points.length && this.points.push([0, 0, 0]), this.points[ee]
      }
    }
    class Pe {
      constructor(ee) {
        this.limits = ee, this.yawOffset = 0, this.pitchOffset = 0, this.SN = 0, this.pointedAt = null
      }
      continueFrom(ee) {
        this.limits && (this.yawOffset = ee.yawOffset, this.pitchOffset = ee.pitchOffset, this.SN = ee.SN)
      }
      update(ee, Qe) {
        const je = this.limits;
        if (!je) return;
        const le = Number.isFinite(Qe.WH) ? Qe.WH : 0,
          Me = Number.isFinite(Qe.IH) ? Qe.IH : 0;
        if (Qe.pointedAt) this.SN = 0, this.pointedAt = {
          heading: Qe.pointedAt.heading,
          pitch: Qe.pointedAt.pitch
        };
        else if (0 !== le || 0 !== Me) this.SN = 0, this.yawOffset += le, this.pitchOffset += Me;
        else {
          const Qe = Math.max(0, this.SN + ee - 200) - Math.max(0, this.SN - 200);
          if (this.SN += ee, void 0 !== je.returnMs && Qe > 0) {
            const ee = je.returnMs > 0 ? Math.exp(-3 * Qe / je.returnMs) : 0;
            this.yawOffset *= ee, this.pitchOffset *= ee
          }
        }
        this.clampOffsets(je)
      }
      clampOffsets(ee) {
        if (ee.maxYaw >= 180) this.yawOffset = (0, Me.G)(0, this.yawOffset);
        else {
          const Qe = (0, Ke.l)(ee.maxYaw);
          this.yawOffset = Math.max(-Qe, Math.min(Qe, this.yawOffset))
        }
        const Qe = (0, Ke.l)(ee.maxPitch);
        this.pitchOffset = Math.max(-Qe, Math.min(Qe, this.pitchOffset))
      }
      apply(ee, Qe) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Me.G)(ee.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ee.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const je = (0, Me.m)(ee.pitch + this.pitchOffset);
        this.pitchOffset = je - ee.pitch, Qe.heading = (0, Me.F)(ee.heading + this.yawOffset), Qe.pitch = je
      }
      unapply(ee, Qe) {
        Qe.heading = (0, Me.F)(ee.heading - this.yawOffset), Qe.pitch = (0, Me.m)(ee.pitch - this.pitchOffset)
      }
    }
    const me = 1e-6;

    function pe(ee) {
      return Math.sqrt(ee[0] * ee[0] + ee[1] * ee[1] + ee[2] * ee[2])
    }

    function ce(ee, Qe, je, le, Me) {
      const ae = Me * Me,
        Re = ae * Me;
      return (2 * Re - 3 * ae + 1) * ee + (Re - 2 * ae + Me) * Qe + (-2 * Re + 3 * ae) * je + (Re - ae) * le
    }

    function ve(ee, Qe, je, le, Me) {
      const ae = Me * Me;
      return (6 * ae - 6 * Me) * ee + (3 * ae - 4 * Me + 1) * Qe + (-6 * ae + 6 * Me) * je + (3 * ae - 2 * Me) * le
    }

    function Se(ee, Qe) {
      const je = Qe[0] - ee[0],
        le = Qe[1] - ee[1],
        Me = Qe[2] - ee[2];
      return Math.sqrt(je * je + le * le + Me * Me)
    }

    function he(ee, Qe, je, le, Me, ae) {
      for (let Re = 0; Re < 3; Re++) ae[Re] = Me ? ee[Re] * le : je[Re] - Qe[Re];
      return Me && function(ee, Qe) {
        const je = pe(ee);
        if (je > Qe) {
          const le = Qe / je;
          ee[0] *= le, ee[1] *= le, ee[2] *= le
        }
      }(ae, 3 * Se(Qe, je)), ae
    }

    function Ge(ee, Qe, je, le) {
      for (let Me = 0; Me < 3; Me++) le[Me] = 6 * (Qe[Me] - ee[Me]) - 2 * je[Me];
      if (pe(le) < me)
        for (let Me = 0; Me < 3; Me++) le[Me] = Qe[Me] - ee[Me];
      return le
    }

    function Fe(ee, Qe) {
      return [2 * Qe[0] - ee[0], 2 * Qe[1] - ee[1], 2 * Qe[2] - ee[2]]
    }

    function ge(ee, Qe, je, le, Me, ae, Re) {
      if (!ae && !Re) return 0;
      const ne = ae ? ee : 2 * Qe - je,
        Ye = Re ? je : 2 * Qe - ee,
        re = ae ? le : Me,
        oe = Re ? Me : le,
        Ke = (Qe - ne) / re,
        ie = (Ye - Qe) / oe;
      if (Ke * ie <= 0) return 0;
      const Ae = (Ye - ne) / (re + oe),
        we = 3 * Math.min(Math.abs(Ke), Math.abs(ie));
      return Math.max(-we, Math.min(we, Ae))
    }

    function te(ee, Qe, je, le, Me, ae, Re) {
      const {
        u: ne,
        segmentMs: Ye
      } = ee;
      if (!ee.curved) return je + (le - je) * ne;
      return ce(je, ge(Qe, je, le, ee.beforeMs, Ye, ae, !0) * Ye, le, ge(je, le, Me, Ye, ee.afterMs, !0, Re) * Ye, ne)
    }

    function Be(ee) {
      return Math.abs(ee.pitch) >= Me.e
    }
    class ze {
      constructor(ee, Qe, je, le, Me) {
        this.nodes = ee, this.prevNodes = je, this.nextNodes = le, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ee.map(((ee, je) => this.nodeTangent(Qe, Me, je)))
      }
      sample(ee, Qe, je) {
        const {
          index: le,
          toIndex: ae,
          segmentMs: Re,
          curved: ne
        } = ee, Ye = this.fromAngles, re = this.toAngles, oe = this.nodeAngles(le, je.position, Qe, Ye), Ke = this.nodeAngles(ae, je.position, Qe, re);
        if (Re > 0 && "aim" !== oe && "aim" !== Ke && this.liveTangent(ee, Ye)) return je.heading = (0, Me.F)(Ye.heading), void(je.pitch = Ye.pitch);
        if ("none" === oe && "none" === Ke) return;
        !ne && Re > 0 && ("tangent" === oe && this.liveTangent(ee, Ye), "tangent" === Ke && this.liveTangent(ee, re)), "none" === oe ? (0, Me.o)(re, Ye) : "none" === Ke && (0, Me.o)(Ye, re);
        const ie = ne && ee.beforeIndex >= 0 && "none" !== this.nodeAngles(ee.beforeIndex, je.position, Qe, this.beforeAngles),
          Ae = ne && ee.afterIndex >= 0 && "none" !== this.nodeAngles(ee.afterIndex, je.position, Qe, this.afterAngles),
          we = (0, Me.I)(Ye.heading, re.heading),
          fe = te(ee, ie ? (0, Me.I)(Ye.heading, this.beforeAngles.heading) : 0, Ye.heading, we, Ae ? (0, Me.I)(we, this.afterAngles.heading) : 0, ie, Ae);
        je.heading = (0, Me.F)(fe), je.pitch = (0, Me.m)(te(ee, this.beforeAngles.pitch, Ye.pitch, re.pitch, this.afterAngles.pitch, ie, Ae))
      }
      nodeAngles(ee, Qe, je, le) {
        const Me = this.rawNodeAngles(ee, Qe, je, le);
        return "none" !== Me && Be(le) && !this.borrowHeading(this.prevNodes[ee], Qe, je, le) && this.borrowHeading(this.nextNodes[ee], Qe, je, le), Me
      }
      borrowHeading(ee, Qe, je, le) {
        const Me = this.borrowedAngles;
        return !(ee < 0 || "none" === this.rawNodeAngles(ee, Qe, je, Me) || Be(Me)) && (le.heading = Me.heading, !0)
      }
      rawNodeAngles(ee, Qe, je, le) {
        const ae = this.nodes[ee].keyframe;
        if (ae.lookDirection) return (0, Me.s)(ae.lookDirection, le), "aim";
        if (void 0 !== ae.lookAt) {
          const ee = je(ae.lookAt);
          if (ee) return (0, Me.C)(Qe, ee, le), "aim"
        }
        const Re = this.tangents[ee];
        return Re ? ((0, Me.o)(Re, le), "tangent") : "none"
      }
      liveTangent(ee, Qe) {
        const je = this.nodes[ee.index].position,
          le = this.nodes[ee.toIndex].position,
          ae = this.derivative;
        for (let Me = 0; Me < 3; Me++) ae[Me] = ve(je[Me], ee.fromTangent[Me], le[Me], ee.toTangent[Me], ee.u);
        return pe(ae) > 1e-9 ? ((0, Me.s)(ae, Qe), !0) : !(Se(je, le) < me) && ((0, Me.s)(Ge(je, le, ee.u < .5 ? ee.toTangent : ee.fromTangent, ae), Qe), !0)
      }
      nodeTangent(ee, Qe, je) {
        var le;
        const ae = ee[je];
        if (pe(ae) > 1e-9) return (0, Me.s)(ae, {
          heading: 0,
          pitch: 0
        });
        const Re = null !== (le = this.restDirectionTo(je, je + 1, ee, Qe)) && void 0 !== le ? le : this.restDirectionTo(je, je - 1, ee, Qe);
        return Re ? (0, Me.s)(Re, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ee, Qe, je, le) {
        const Me = this.nodes[ee],
          ae = this.nodes[Qe];
        if (!ae || Se(Me.position, ae.position) < me) return null;
        const [Re, ne] = Qe > ee ? [Me, ae] : [ae, Me], Ye = he(je[Qe], Re.position, ne.position, ne.timeMs - Re.timeMs, le, [0, 0, 0]);
        return Ge(Re.position, ne.position, Ye, [0, 0, 0])
      }
    }

    function Le(ee, Qe) {
      const je = ee.lookDirection || Qe.lookDirection ? function(ee, Qe) {
        if (!ee || !Qe) return ee === Qe;
        const je = pe(ee),
          le = pe(Qe);
        return Math.hypot(ee[0] / je - Qe[0] / le, ee[1] / je - Qe[1] / le, ee[2] / je - Qe[2] / le) < me
      }(ee.lookDirection, Qe.lookDirection) : (le = ee.lookAt, Me = Qe.lookAt, "object" !== typeof le || "object" !== typeof Me ? le === Me : Se(le, Me) < me);
      var le, Me;
      return Se(ee.position, Qe.position) < me && ee.fov === Qe.fov && je
    }
    class Te {
      constructor(ee, Qe, je) {
        if (this.smooth = Qe, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let ae = 1; ae < ee.length; ae++)
          if (!(ee[ae].timeMs > ee[ae - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ee.map((ee => {
          var Qe;
          return {
            timeMs: ee.timeMs,
            position: [...ee.position],
            keyframe: ee,
            easing: (0, ae.l)(null !== (Qe = ee.easing) && void 0 !== Qe ? Qe : "linear")
          }
        }));
        const le = this.nodes[0],
          Me = this.nodes[this.nodes.length - 1],
          Re = je && this.nodes.length > 1;
        Re && !Le(le.keyframe, Me.keyframe) && this.nodes.push({
          ...le,
          timeMs: Me.timeMs + (Me.timeMs - le.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Re ? this.nodes[this.nodes.length - 1].timeMs - le.timeMs : 0, this.prevNodes = this.nodes.map(((ee, Qe) => this.neighbour(Qe, -1))), this.nextNodes = this.nodes.map(((ee, Qe) => this.neighbour(Qe, 1))), this.prevGaps = this.prevNodes.map(((ee, Qe) => ee >= 0 ? this.gapMs(Qe, -1) : 0)), this.nextGaps = this.nextNodes.map(((ee, Qe) => ee >= 0 ? this.gapMs(Qe, 1) : 0)), this.velocities = this.nodes.map(((ee, Qe) => {
          const je = this.prevNodes[Qe],
            le = this.nextNodes[Qe];
          return function(ee, Qe, je, le, Me, ae) {
            if (ae[0] = 0, ae[1] = 0, ae[2] = 0, !ee && !je) return ae;
            const Re = null !== ee && void 0 !== ee ? ee : Fe(null !== je && void 0 !== je ? je : Qe, Qe),
              ne = null !== je && void 0 !== je ? je : Fe(null !== ee && void 0 !== ee ? ee : Qe, Qe),
              Ye = ee ? le : Me,
              re = je ? Me : le,
              oe = Se(Re, Qe),
              Ke = Se(Qe, ne);
            if (oe < me || Ke < me) return ae;
            const ie = Math.sqrt(oe),
              Ae = Math.sqrt(Ke),
              we = (ie + Ae) / (Ye + re);
            for (let fe = 0; fe < 3; fe++) {
              const ee = (Qe[fe] - Re[fe]) / ie - (ne[fe] - Re[fe]) / (ie + Ae) + (ne[fe] - Qe[fe]) / Ae;
              ae[fe] = ee * we
            }
            return ae
          }(je >= 0 ? this.nodes[je].position : null, ee.position, le >= 0 ? this.nodes[le].position : null, this.prevGaps[Qe], this.nextGaps[Qe], [0, 0, 0])
        })), this.aim = new ze(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Qe)
      }
      sample(ee, Qe, je, le) {
        const Me = this.findSegment(this.pathTime(ee));
        this.samplePosition(Me, le.position), this.aim.sample(Me, Qe, le);
        const {
          beforeIndex: ae,
          afterIndex: Re
        } = Me;
        le.fov = te(Me, ae >= 0 ? this.fovAt(ae, je) : 0, this.fovAt(Me.index, je), this.fovAt(Me.toIndex, je), Re >= 0 ? this.fovAt(Re, je) : 0, ae >= 0, Re >= 0)
      }
      pathTime(ee) {
        const Qe = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ee <= Qe) return ee;
        const je = ee - Qe;
        return Qe + je - this.loopMs * Math.floor(je / this.loopMs)
      }
      findSegment(ee) {
        const Qe = this.nodes,
          je = this.segment;
        let le = je.index;
        for (ee < Qe[le].timeMs && (le = 0); le < Qe.length - 2 && Qe[le + 1].timeMs <= ee;) le++;
        const Me = Math.min(le + 1, Qe.length - 1),
          Re = Qe[Me].timeMs - Qe[le].timeMs;
        return je.index = le, je.toIndex = Me, je.segmentMs = Re, je.u = Re > 0 ? (0, ae.j)((ee - Qe[le].timeMs) / Re, Qe[le].easing) : 1, je.curved = this.smooth && Re > 0, je.beforeIndex = this.prevNodes[le], je.afterIndex = this.nextNodes[Me], je.beforeMs = this.prevGaps[le], je.afterMs = this.nextGaps[Me], je
      }
      samplePosition(ee, Qe) {
        const {
          fromTangent: je,
          toTangent: le,
          curved: Me
        } = ee, ae = this.nodes[ee.index].position, Re = this.nodes[ee.toIndex].position;
        he(this.velocities[ee.index], ae, Re, ee.segmentMs, Me, je), he(this.velocities[ee.toIndex], ae, Re, ee.segmentMs, Me, le);
        const ne = ee.u;
        for (let Ye = 0; Ye < 3; Ye++) Qe[Ye] = Me ? ce(ae[Ye], je[Ye], Re[Ye], le[Ye], ne) : ae[Ye] + (Re[Ye] - ae[Ye]) * ne
      }
      fovAt(ee, Qe) {
        var je;
        return null !== (je = this.nodes[ee].keyframe.fov) && void 0 !== je ? je : Qe
      }
      neighbour(ee, Qe) {
        const je = this.nodes.length - 1,
          le = ee + Qe;
        return le >= 0 && le <= je ? le : this.loopMs <= 0 || je < 2 ? -1 : le < 0 ? je - 1 : 1
      }
      gapMs(ee, Qe) {
        const je = this.nodes.length - 1;
        if (1 === Qe) {
          const Qe = ee === je ? 0 : ee;
          return this.nodes[Qe + 1].timeMs - this.nodes[Qe].timeMs
        }
        const le = 0 === ee ? je : ee;
        return this.nodes[le].timeMs - this.nodes[le - 1].timeMs
      }
    }

    function Ue(ee, Qe, je) {
      return null !== je && Number.isFinite(je) ? (ee.set(Qe, je), je) : ee.get(Qe)
    }
    class qe {
      constructor(ee) {
        this.dK = ee, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Qe => ee.getEntityPosition(Qe), this.readAimPoint = Qe => ee.getEntityAimPoint(Qe)
      }
      aimPoint(ee) {
        return "string" !== typeof ee ? (0, Ye.o)(ee, 3) ? ee : null : this.resolve(ee, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ee) {
        const Qe = "string" === typeof ee ? this.dK.getEntityAimPoint(ee) : ee;
        return Qe && (0, Ye.o)(Qe, 3) ? Qe : null
      }
      feetPosition(ee) {
        return this.resolve(ee, this.readFeet, this.lastFeet)
      }
      heading(ee) {
        const Qe = Ue(this.lastHeadings, ee, this.dK.getEntityHeading(ee));
        return void 0 !== Qe ? Qe : ee === this.dK.localPlayerId ? 0 : this.heading(this.dK.localPlayerId)
      }
      pitch(ee) {
        var Qe;
        return null !== (Qe = Ue(this.lastPitches, ee, this.dK.getEntityPitch(ee))) && void 0 !== Qe ? Qe : 0
      }
      lookHeading(ee) {
        var Qe;
        return null !== (Qe = Ue(this.lastLookHeadings, ee, this.dK.getEntityLookHeading(ee))) && void 0 !== Qe ? Qe : this.heading(ee)
      }
      resolve(ee, Qe, je) {
        const le = Qe(ee);
        let Me = je.get(ee);
        return le && (0, Ye.o)(le, 3) ? (Me || (Me = [0, 0, 0], je.set(ee, Me)), Me[0] = le[0], Me[1] = le[1], Me[2] = le[2], Me) : Me || (ee === this.dK.localPlayerId ? null : this.resolve(this.dK.localPlayerId, Qe, je))
      }
    }
    const Je = 20 * Math.PI / 180,
      We = Math.cos(Je);
    class Ce {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ee, Qe, je, le) {
        this.advance(le);
        const Me = this.slice;
        ee < Qe && (ee < this.nearest[Me] || !this.holdsAlong(Me, je)) && (this.nearest[Me] = ee, this.nearestDir.set(je, 3 * Me));
        let ae = Math.min(ee, Qe);
        for (let Ye = 0; Ye < 8; Ye++) this.nearest[Ye] < ae && this.holdsAlong(Ye, je) && (ae = this.nearest[Ye]);
        const Re = this.distance,
          ne = Re < 0 || ae <= Re ? ae : ae + (Re - ae) * Math.exp(-le / 150);
        return Qe - ne < .001 ? (this.reset(), Qe) : (this.distance = ne, ne)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      fC(ee) {
        this.distance = ee.distance, this.nearest.set(ee.nearest), this.nearestDir.set(ee.nearestDir), this.slice = ee.slice, this.sliceLeftMs = ee.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ee, Qe) {
        const je = 3 * ee;
        return Qe[0] * this.nearestDir[je] + Qe[1] * this.nearestDir[je + 1] + Qe[2] * this.nearestDir[je + 2] >= We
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

    function Ie(ee, Qe) {
      Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) || (0, Me.o)(Qe, ee)
    }

    function He(ee, Qe, je, le, ae) {
      if (Qe) return void(0, Me.s)(Qe, ae);
      const Re = le.aimPoint(je);
      Re && (0, Me.C)(ee, Re, ae)
    }
    class se {
      constructor(ee, Qe, je, le) {
        this.settings = ee, this.dK = Qe, this.targets = je, this.base = void 0, this.base = ye(le)
      }
      update(ee, Qe, je) {
        var le;
        const Me = this.settings;
        (0, Ye.g)(Me.position, je.position), He(Me.position, Me.lookDirection, null !== (le = Me.lookAt) && void 0 !== le ? le : this.dK.localPlayerId, this.targets, this.base), Qe.apply(this.base, je), je.fov = we(Me, this.dK)
      }
      continueFrom(ee) {
        ee instanceof se && (0, Me.o)(ee.base, this.base)
      }
      reset(ee) {
        Ie(this.base, ee)
      }
    }
    class be {
      constructor(ee, Qe, je, le) {
        this.settings = ee, this.dK = Qe, this.targets = je, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.TN = [0, 0, 0], this.started = !1, this.pull = new Ce, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new oe.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = ye(le), this.goal = [...le.position]
      }
      update(ee, Qe, je, le) {
        var ae, Re;
        const ne = this.settings,
          re = null !== (ae = ne.target) && void 0 !== ae ? ae : this.dK.localPlayerId,
          oe = this.targets.feetPosition(re),
          Ke = "eye" === ne.anchor,
          ie = Ke && !ne.lookDirection && void 0 === ne.lookAt;
        this.drag.update(le);
        let Ae = !1;
        var Ne, Pe;
        oe && (Ae = this.foundFeet && Se(this.lastFeet, oe) > 32 + .1 * ee, (0, Ye.g)(oe, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ne = Ke ? this.targets.aimPoint(re) : null) && void 0 !== Ne ? Ne : oe, re), ie || this.drag.orbit(this.goal, null !== (Pe = this.targets.aimPoint(re)) && void 0 !== Pe ? Pe : oe));
        const me = null !== (Re = ne.smoothMs) && void 0 !== Re ? Re : 0;
        !this.started || me < 1 || Ae ? ((0, Ye.g)(this.goal, this.smoothed), this.TN.fill(0), this.started = !0) : fe(this.smoothed, this.TN, this.goal, me, ee), Ae && this.pull.reset(), (0, Ye.g)(this.smoothed, je.position);
        const pe = !0 === ne.avoidTerrain ? this.pullIn(re, ee, je) : 1;
        let ce = this.goal;
        if ("target" === ne.offsetSpace) ce = je.position;
        else if (pe < 1) {
          ce = this.aimOrigin;
          for (let ee = 0; ee < 3; ee++) ce[ee] = je.position[ee] + (this.goal[ee] - this.smoothed[ee]) * pe
        }
        if (ie) {
          const Qe = this.targets.lookHeading(re),
            je = this.targets.pitch(re),
            le = 1 - Math.exp(-ee / 50),
            ae = (0, Me.F)(this.eyeHeading + (0, Me.G)(this.eyeHeading, Qe) * le),
            Re = this.eyePitch + (je - this.eyePitch) * le,
            ne = re !== this.dK.localPlayerId && Number.isFinite(ae) && Number.isFinite(Re) && !Ae;
          this.eyeHeading = ne ? ae : (0, Me.F)(Qe), this.eyePitch = ne ? Re : je, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ve;
          this.eyeHeading = NaN, this.eyePitch = NaN, He(ce, ne.lookDirection, null !== (ve = ne.lookAt) && void 0 !== ve ? ve : re, this.targets, this.base)
        }
        Qe.apply(ie && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, je), je.fov = we(ne, this.dK)
      }
      continueFrom(ee) {
        ee instanceof be && (0, le.t)(ee.settings.target, this.settings.target) && ((0, Me.o)(ee.base, this.base), (0, Ye.g)(ee.goal, this.goal), (0, Ye.g)(ee.lastFeet, this.lastFeet), this.foundFeet = ee.foundFeet, (0, Ye.g)(ee.smoothed, this.smoothed), (0, Ye.g)(ee.TN, this.TN), this.started = ee.started, this.eyeHeading = ee.eyeHeading, this.eyePitch = ee.eyePitch, ee.settings.anchor === this.settings.anchor && this.drag.fC(ee.drag), !0 === ee.settings.avoidTerrain && this.pull.fC(ee.pull))
      }
      reset(ee) {
        Ie(this.base, ee), this.TN.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ee, Qe, je) {
        const le = this.targets.aimPoint(ee),
          Me = je.position,
          ae = le ? Se(le, Me) : NaN;
        if (!le || !(ae > 0)) return this.pull.reset(), 1;
        const Re = this.toCamera;
        for (let Ye = 0; Ye < 3; Ye++) Re[Ye] = (Me[Ye] - le[Ye]) / ae;
        const ne = this.pull.update(function(ee, Qe, je, le) {
          const Me = ee.raycastTerrain(Qe, je, le);
          return null !== Me && Number.isFinite(Me) ? Math.min(le, Math.max(0, Me - .2)) : le
        }(this.dK, le, Re, ae), ae, Re, Qe);
        if (ne >= ae) return 1;
        for (let Ye = 0; Ye < 3; Ye++) Me[Ye] = le[Ye] + Re[Ye] * ne;
        return ne / ae
      }
      placeGoal(ee, Qe) {
        const je = this.settings.offset;
        let le = je[0],
          Me = je[2];
        if ("target" === this.settings.offsetSpace) {
          const ee = this.targets.heading(Qe),
            ae = Math.cos(ee),
            Re = Math.sin(ee);
          le = je[0] * ae + je[2] * Re, Me = -je[0] * Re + je[2] * ae
        }
        this.goal[0] = ee[0] + le, this.goal[1] = ee[1] + je[1], this.goal[2] = ee[2] + Me
      }
    }
    class de {
      constructor(ee, Qe, je, le) {
        var Me, ae;
        this.settings = ee, this.dK = Qe, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ee.keyframes.length > 0 ? new Te(ee.keyframes, null === (Me = ee.smooth) || void 0 === Me || Me, null !== (ae = ee.loop) && void 0 !== ae && ae) : null, this.base = (0, Ye.f)(le, (0, Ye.j)()), this.resolveTarget = ee => je.aimPoint(ee)
      }
      update(ee, Qe, je) {
        this.elapsedMs += ee;
        const le = we(this.settings, this.dK);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, le, this.base) : this.base.fov = le, (0, Ye.g)(this.base.position, je.position), je.fov = this.base.fov, Qe.apply(this.base, je)
      }
      continueFrom(ee) {
        ee instanceof de && (0, le.t)(ee.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ee.elapsedMs, (0, Ye.f)(ee.base, this.base))
      }
      reset(ee) {
        Ie(this.base, ee), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function ke(ee, Qe) {
      return (0, le.x)(ee, Qe)
    }
    class Oe {
      constructor(ee, Qe, je) {
        var le;
        this.settings = ee, this.dK = Qe, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Me = null !== je && je.settings.mode === ee.mode,
          ae = Me ? je.pose : Qe.getDefaultPose();
        this.pose = (0, Ye.f)(ae, (0, Ye.j)()), this.lastGoodPose = (0, Ye.f)(Me ? je.lastGoodPose : ae, (0, Ye.j)()), this.look = new Pe(ee.playerLook), this.targets = null !== (le = null === je || void 0 === je ? void 0 : je.targets) && void 0 !== le ? le : new qe(Qe);
        const Re = (0, Ye.f)(ae, (0, Ye.j)());
        Me && je.look.unapply(Re, Re), this.mode = function(ee, Qe, je, le) {
          switch (ee.mode) {
            case "fixed":
              return new se(ee, Qe, je, le);
            case "follow":
              return new be(ee, Qe, je, le);
            case "path":
              return new de(ee, Qe, je, le);
            case "frame":
              return new Ne(ee, Qe, je, le)
          }
        }(ee, Qe, this.targets, Re), Me && (this.look.continueFrom(je.look), this.mode.continueFrom(je.mode))
      }
      update(ee, Qe) {
        return this.look.update(ee, Qe), this.mode.update(ee, this.look, this.pose, Qe), (0, Ye.l)(this.pose) ? (0, Ye.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, Ye.f)(this.lastGoodPose, this.pose), this.mode.reset((0, Ye.l)(this.lastGoodPose) ? this.lastGoodPose : this.dK.getDefaultPose())), this.pose
      }
    }

    function Xe(ee) {
      return [0, 0, ee[2], ee[3]]
    }
    class xe {
      constructor(ee) {
        this.dK = ee, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new ne, this.shot = null, this.blend = null, this.mixed = (0, Ye.j)(), this.output = (0, Ye.j)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ee) {
        const Qe = (0, re.b)(ee);
        if ((0, le.t)(Qe, this.pending ? this.pending.settings : this.settings)) return;
        const je = ke(this.settings, Qe);
        if (void 0 !== Qe.transition && !je) return this.pending = {
          settings: Qe,
          shot: "default" === Qe.mode ? null : new Oe(Qe, this.dK, null)
        }, void this.fade.fadeOut(Qe.transition);
        const Me = null !== this.pending;
        this.pending = null, !Me && je || this.fade.fadeIn(le.m.minTransitionFadeMs), this.show(Qe, !1)
      }
      show(ee, Qe) {
        var je, Me;
        if ((0, le.t)(ee, this.settings)) return;
        const Re = !Qe && ke(this.settings, ee);
        this.settings = ee;
        const ne = null !== this.blend && this.blend.elapsedMs > 0,
          re = (0, Ye.f)(this.hasOutput ? this.output : this.dK.getDefaultPose(), (0, Ye.j)());
        if (this.shot = "default" === ee.mode ? null : new Oe(ee, this.dK, Qe ? null : this.shot), Re) return;
        const oe = Qe || !this.shot && !this.hasOutput ? 0 : null !== (je = ee.blendInMs) && void 0 !== je ? je : 0;
        if (oe <= 0) return void(this.blend = null);
        const Ke = (0, ae.l)(null !== (Me = ee.blendEasing) && void 0 !== Me ? Me : "easeInOut");
        this.blend = {
          from: re,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: oe,
          easing: ne ? Xe(Ke) : Ke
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
      update(ee, Qe) {
        const je = Number.isFinite(ee) && ee > 0 ? ee : 0;
        if (this.fade.advance(je) && null !== this.pending) {
          const {
            settings: ee
          } = this.pending;
          this.pending = null, this.show(ee, !0)
        }
        this.loadingPositions.length = 0;
        const le = this.pending;
        if (null !== le && void 0 !== le && le.shot) {
          const ee = "path" === le.settings.mode ? 0 : je;
          this.noteLoadingPosition(le.shot.update(ee, Ye.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Re = this.shot ? this.shot.update(je, Qe) : this.dK.getDefaultPose();
        this.shot && this.noteLoadingPosition(Re.position);
        const ne = this.blend;
        if (!ne) return this.writeOutput(Re);
        ne.elapsedMs += je;
        const re = Math.min(1, ne.elapsedMs / ne.durationMs);
        if (ne.headingDelta = Number.isFinite(ne.headingDelta) ? (0, Me.I)(ne.headingDelta, Re.heading - ne.from.heading) : (0, Me.G)(ne.from.heading, Re.heading), (0, Ye.s)(ne.from, Re, ne.headingDelta, (0, ae.j)(re, ne.easing), this.mixed), re >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else ne.fromScripted && this.noteLoadingPosition(ne.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ee) {
        if (ee.every(Number.isFinite)) {
          const Qe = this.loadingPositions;
          Qe.push((0, Ye.g)(ee, this.loadingSlots[Qe.length]))
        }
      }
      writeOutput(ee) {
        const Qe = this.output;
        (0, Ye.l)(ee) ? (0, Ye.f)(ee, Qe) : this.hasOutput || (0, Ye.f)(this.dK.getDefaultPose(), Qe), Qe.pitch = (0, Me.m)(Qe.pitch);
        const je = this.dK.getDefaultFov(),
          ae = Number.isFinite(je) && je > 0 && je < 180,
          Re = ae ? Math.min(le.m.minFov, je) : le.m.minFov,
          ne = ae ? Math.max(le.m.maxFov, je) : le.m.maxFov;
        return Qe.fov = Number.isFinite(Qe.fov) ? Math.min(ne, Math.max(Re, Qe.fov)) : ne, this.hasOutput = !0, Qe
      }
    }
  },
  43206: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ne,
      g: () => Re,
      j: () => ae,
      l: () => re,
      o: () => Ye,
      s: () => oe
    });
    var le = je(40503);
    const Me = {
      WH: 0,
      IH: 0
    };

    function ae() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Re(ee, Qe) {
      return Qe[0] = ee[0], Qe[1] = ee[1], Qe[2] = ee[2], Qe
    }

    function ne(ee, Qe) {
      return Re(ee.position, Qe.position), Qe.heading = ee.heading, Qe.pitch = ee.pitch, Qe.fov = ee.fov, Qe
    }

    function Ye(ee, Qe) {
      return Array.isArray(ee) && ee.length === Qe && ee.every(Number.isFinite)
    }

    function re(ee) {
      return Ye(ee.position, 3) && Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) && Number.isFinite(ee.fov)
    }

    function oe(ee, Qe, je, Me, ae) {
      for (let le = 0; le < 3; le++) ae.position[le] = ee.position[le] + (Qe.position[le] - ee.position[le]) * Me;
      return ae.heading = (0, le.F)(ee.heading + je * Me), ae.pitch = ee.pitch + (Qe.pitch - ee.pitch) * Me, ae.fov = ee.fov + (Qe.fov - ee.fov) * Me, ae
    }
  },
  43230: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ge,
      f: () => Ae
    });
    var le = je(43224),
      Me = je(43206);
    const ae = le.i,
      Re = le.o,
      ne = le.j;

    function Ye(ee, Qe, je, le) {
      return Number.isFinite(ee) ? Math.min(je, Math.max(Qe, ee)) : le
    }

    function re(ee, Qe, je) {
      return void 0 !== ee && Number.isFinite(ee) ? Math.min(je, Math.max(Qe, ee)) : void 0
    }

    function oe(ee) {
      const Qe = le.m.maxCoordinate;
      return [Math.min(Qe, Math.max(-Qe, ee[0])), Math.min(Qe, Math.max(-Qe, ee[1])), Math.min(Qe, Math.max(-Qe, ee[2]))]
    }

    function Ke(ee) {
      return "string" === typeof ee ? ee : (0, Me.o)(ee, 3) ? oe(ee) : void 0
    }
    const ie = new RegExp(le.q);

    function Ae(ee) {
      return "string" === typeof ee && ie.test(ee)
    }

    function we(ee) {
      const Qe = [];
      if (!Array.isArray(ee)) return Qe;
      for (const je of ee.slice(0, le.m.maxFrameTargets)) {
        const ee = Ke(je);
        void 0 === ee || "string" === typeof ee && !Ae(ee) || Qe.push(ee)
      }
      return Qe
    }

    function fe(ee) {
      if (!(0, Me.o)(ee, 3)) return;
      const Qe = Math.max(Math.abs(ee[0]), Math.abs(ee[1]), Math.abs(ee[2])),
        je = Math.hypot(ee[0] / Qe, ee[1] / Qe, ee[2] / Qe);
      return 0 === Qe || Qe * je < le.m.minDirectionLength ? void 0 : [ee[0] / Qe / je, ee[1] / Qe / je, ee[2] / Qe / je]
    }

    function Ne(ee) {
      if (void 0 !== ee) return "string" === typeof ee ? ae.includes(ee) ? ee : void 0 : (0, Me.o)(ee, 4) ? [Ye(ee[0], 0, 1, 0), Ye(ee[1], le.m.minEasingY, le.m.maxEasingY, 0), Ye(ee[2], 0, 1, 1), Ye(ee[3], le.m.minEasingY, le.m.maxEasingY, 1)] : "linear"
    }

    function Pe(ee) {
      if (ee) return {
        maxYaw: Ye(ee.maxYaw, 0, le.m.maxPlayerLook, 0),
        maxPitch: Ye(ee.maxPitch, 0, le.m.maxPlayerLook, 0),
        returnMs: re(ee.returnMs, 0, le.m.maxReturnMs)
      }
    }
    const me = new RegExp(le.b);

    function pe(ee) {
      var Qe;
      if ("object" !== typeof ee || null === ee) return;
      const je = le.m.maxTransitionMs,
        Me = le.m.minTransitionFadeMs;
      return {
        colour: "string" === typeof ee.colour && me.test(ee.colour) ? ee.colour : le.e,
        outMs: Ye(ee.outMs, Me, je, Me),
        holdMs: Ye(null !== (Qe = ee.holdMs) && void 0 !== Qe ? Qe : 0, 0, je, 0),
        inMs: Ye(ee.inMs, Me, je, Me)
      }
    }

    function ce(ee) {
      return !0 === ee || void 0
    }

    function ve(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const Qe = ee.lookAt;
      return Number.isFinite(ee.timeMs) && (0, Me.o)(ee.position, 3) && (void 0 === Qe || "string" === typeof Qe || (0, Me.o)(Qe, 3))
    }

    function Se(ee) {
      return {
        ...ee,
        timeMs: Ye(ee.timeMs, 0, le.m.maxPathMs, 0),
        position: oe(ee.position),
        lookAt: Ke(ee.lookAt),
        lookDirection: fe(ee.lookDirection),
        fov: re(ee.fov, le.m.minFov, le.m.maxFov),
        easing: Ne(ee.easing)
      }
    }

    function he(ee) {
      const Qe = [];
      if (!Array.isArray(ee)) return Qe;
      for (const je of ee.slice(0, le.m.maxKeyframes)) {
        if (!ve(je)) continue;
        const ee = Se(je);
        (0 === Qe.length || ee.timeMs > Qe[Qe.length - 1].timeMs) && Qe.push(ee)
      }
      return Qe
    }

    function Ge(ee) {
      if ("object" !== typeof ee || null === ee) return {
        mode: "default"
      };
      const Qe = {
          blendInMs: re(ee.blendInMs, 0, le.m.maxBlendInMs),
          blendEasing: Ne(ee.blendEasing),
          transition: pe(ee.transition),
          letterbox: ce(ee.letterbox),
          hideHud: ce(ee.hideHud)
        },
        je = {
          mode: "default",
          ...Qe
        };
      if ("default" === ee.mode || "fixed" === ee.mode && !(0, Me.o)(ee.position, 3)) return je;
      const ae = {
        ...Qe,
        fov: re(ee.fov, le.m.minFov, le.m.maxFov),
        playerFacing: (ie = ee.playerFacing, Re.includes(ie) ? ie : void 0),
        playerLook: Pe(ee.playerLook)
      };
      var ie, Ae, me;
      switch (ee.mode) {
        case "fixed":
          return {
            ...ee, ...ae, position: oe(ee.position), lookAt: Ke(ee.lookAt), lookDirection: fe(ee.lookDirection)
          };
        case "follow":
          return {
            ...ee, ...ae, target: "string" === typeof ee.target ? ee.target : void 0, anchor: (me = ee.anchor, ne.includes(me) ? me : void 0), lookAt: Ke(ee.lookAt), offset: (Ae = ee.offset, Array.isArray(Ae) ? [Ye(Ae[0], -le.m.maxOffset, le.m.maxOffset, 0), Ye(Ae[1], -le.m.maxOffset, le.m.maxOffset, 0), Ye(Ae[2], -le.m.maxOffset, le.m.maxOffset, 0)] : [0, 0, 0]), lookDirection: fe(ee.lookDirection), smoothMs: re(ee.smoothMs, 0, le.m.maxSmoothMs)
          };
        case "path":
          return {
            ...ee, ...ae, keyframes: he(ee.keyframes)
          };
        case "frame":
          return {
            ...ee, ...ae, targets: we(ee.targets), viewHeading: re(ee.viewHeading, -le.m.maxFrameHeading, le.m.maxFrameHeading), viewElevation: re(ee.viewElevation, 0, le.m.maxFrameElevation), padding: re(ee.padding, 0, le.m.maxFrameDistance), closestDistance: re(ee.closestDistance, 0, le.m.maxFrameDistance), furthestDistance: re(ee.furthestDistance, 0, le.m.maxFrameDistance), smoothMs: re(ee.smoothMs, 0, le.m.maxSmoothMs)
          };
        default:
          return je
      }
    }
  },
  43252: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42966: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Number.isFinite(ee) ? ee : Qe
    }
    je.d(Qe, {
      c: () => le
    })
  },
  43142: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Qe.set(ee), Qe
    }
    je.d(Qe, {
      d: () => le
    })
  },
  42958: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => ne
    });
    var le = je(42966);
    const Me = "lavaEnter",
      ae = "lavaExit",
      Re = [Me, ae];
    class ne {
      constructor(ee) {
        this.host = ee, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      IK(ee) {
        const Qe = ee.bodyInLava,
          je = this.prevVy,
          Me = this.prevHspeed;
        this.prevVy = (0, le.c)(ee.Fy, 0), this.prevHspeed = (0, le.c)(ee.hspeed, 0);
        const Re = this.prevEligible;
        this.prevEligible = ee.eligible, this.primed || (this.primed = !0, this.bodyIn = Qe, this.inSinceMs = Qe ? ee.nowMs : 1 / 0, this.outSinceMs = Qe ? 1 / 0 : -1 / 0, this.lastJumpMs = ee.nowMs), ee.jumped && (this.lastJumpMs = ee.nowMs), Qe !== this.bodyIn && (this.bodyIn = Qe, Qe ? this.enter(ee, je, Me) : (this.outSinceMs = ee.nowMs, this.exitPending = ee.eligible && Re && !ee.jumped && ee.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!ee.eligible || ee.jumped ? this.exitPending = !1 : ee.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(ae, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(ee, Qe, je) {
        const ae = ee.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = ee.nowMs, this.exitPending = !1, !ee.eligible || !(ee.nowMs - this.lastJumpMs >= 1e3) || !(ae >= 1e3) || !(ee.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = ee.nowMs;
        const Re = Math.max(-Math.min((0, le.c)(ee.Fy, Qe), Qe), .5 * Math.max((0, le.c)(ee.hspeed, je), je)),
          ne = Math.min(1, Math.max(0, (0, le.c)(Re, 0) / 15));
        this.host.play(Me, .3 + (.55 - .3) * ne, .95 + .1 * this.host.random())
      }
    }
  },
  42973: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(42958),
      Me = je(42982);
    const ae = [...le.d, ...Me.f]
  },
  43139: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(3946),
      Me = je.n(le);
    const ae = [1, 1, 1];

    function Re(ee) {
      if (!ee) return [...ae];
      try {
        const [Qe, je, le] = Me()(ee).rgb().array();
        return [Qe / 255, je / 255, le / 255]
      } catch (Qe) {
        return console.warn(`Invalid groundArrowPath colour "${ee}":`, Qe), [...ae]
      }
    }
  },
  43250: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      j: () => Ye
    });
    var le = je(938),
      Me = je(5110);
    const ae = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Re = 512;

    function ne(ee) {
      var Qe;
      const je = Math.min(screen.width, screen.height) * (null !== (Qe = (0, le.d)()) && void 0 !== Qe ? Qe : (0, Me.m)());
      return Math.max(window.innerHeight * (0, Me.m)(), je) / (0, Me.n)(ee)
    }

    function Ye(ee, Qe, je) {
      return Qe / (2 * Math.tan(je / 2)) > Re ? ee : re(ee)
    }

    function re(ee) {
      return ee.map((ee => ee.replace(ae, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42982: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => Ke,
      j: () => ie
    });
    var le = je(42966);
    const Me = "waterEnter",
      ae = "waterDive",
      Re = "waterSwim",
      ne = "waterUnder",
      Ye = "waterMove",
      re = "waterBubble",
      oe = [ne, Ye],
      Ke = [Me, ae, Re, re, ...oe];
    class ie {
      constructor(ee) {
        this.host = ee, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      IK(ee) {
        const Qe = ee.eligible && ee.bodyInWater,
          je = ee.eligible && ee.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Qe, this.outSinceMs = Qe ? 1 / 0 : -1 / 0, this.left(ee.y, !1)), Qe !== this.bodyIn ? (this.bodyIn = Qe, Qe ? this.enter(ee) : (this.outSinceMs = ee.nowMs, this.left(ee.y, ee.onGround || ee.nowMs - this.floorMs <= 500 && ee.y - this.floorY <= 1.5))) : Qe || (ee.jumped && this.left(ee.y, !1), ee.y > this.outPeak && (this.outPeak = ee.y), this.outLanded ||= ee.onGround), Qe && ee.onGround && (this.floorMs = ee.nowMs, this.floorY = ee.y), Qe && !ee.onGround && ee.hspeed >= 1 && ee.gR > 0 && (this.swum += ee.gR, this.swum >= 3 && (this.swum = 0, this.host.play(Re, .1, .9 + .2 * this.host.random()))), this.swimSpeed(ee, Qe), this.eye(je, Qe, ee.nowMs), this.prevHspeed = (0, le.c)(ee.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const ee of oe) this.host.stopLoop(ee);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(ee, Qe) {
        this.outY = ee, this.outPeak = ee, this.outLanded = Qe
      }
      enter(ee) {
        const Qe = ee.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const je = Qe >= 1e3,
          le = this.outLanded || this.outPeak - this.outY >= 1;
        (je || le) && (this.swum = 0);
        const Re = ee.nowMs - this.lastSplashMs;
        if (ee.jumped || !je && !le || !(Re >= 500)) return;
        const ne = -Math.min(ee.Fy, ee.prevVy),
          Ye = je ? Math.max(ne, Math.min(.5 * Math.max(ee.hspeed, this.prevHspeed), 14)) : ne;
        if (!(Ye >= 2)) return;
        this.lastSplashMs = ee.nowMs;
        const re = Re >= 1e3 ? 1 : .5,
          oe = this.host.random();
        Ye >= 15 ? this.host.play(ae, re * (.35 + .25 * Math.min(1, (Ye - 15) / 9)), .92 + .08 * oe) : this.host.play(Me, re * (.1 + (Ye - 2) / 13 * .3), .95 + .15 * oe)
      }
      swimSpeed(ee, Qe) {
        if (!Qe && !this.eyeIn) return this.speed = 0, void(this.speedMs = ee.nowMs);
        const je = Math.max(ee.hspeed, .5 * Math.abs(ee.Fy)),
          le = Math.max(0, Math.min(1, (ee.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(je) ? je : 0) - this.speed) * (Number.isNaN(le) ? 1 : le), this.speedMs = ee.nowMs
      }
      swimLayer(ee) {
        const Qe = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          je = .16 * Qe * Math.sqrt(Qe),
          le = Math.abs(je - this.moveLevel);
        !(le >= .02 || le > 0 && (je <= 0 || je >= .16)) || ee - this.moveMs < 300 || (this.moveLevel = je, this.moveMs = ee, this.host.fadeLoop(Ye, je, 300))
      }
      eye(ee, Qe, je) {
        if (ee) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = je), !(je - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const ee of oe) this.host.startLoop(ee);
              this.looping = !0
            }
            this.host.fadeLoop(ne, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = je + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(je), je >= this.nextBubbleMs) {
            this.nextBubbleMs = je + 3e3 * (1 + 2 * this.host.random());
            const ee = .08 * (.5 + .5 * this.host.random());
            this.host.play(re, ee, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = je), je - this.eyeOutSinceMs >= (Qe ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(ne, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(Ye, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = je)) : void this.swimLayer(je);
          if (this.looping && je - this.loopQuietSinceMs >= 3e3) {
            for (const ee of oe) this.host.stopLoop(ee);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  6823: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ge,
      E: () => te,
      G: () => Be,
      J: () => me,
      N: () => Re,
      Q: () => ne,
      T: () => Fe,
      d: () => Ge,
      h: () => ce,
      l: () => Le,
      p: () => ze,
      q: () => Pe,
      t: () => Se,
      v: () => pe,
      x: () => ve
    });
    var le = je(6827);
    const Me = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ae = Me;

    function Re(ee) {
      ae = null !== ee && void 0 !== ee ? ee : Me
    }

    function ne() {
      return ae
    }
    const Ye = new Set,
      re = new Set;
    let oe = -1;
    const Ke = new Set,
      ie = new Set;
    let Ae = 0,
      we = 0;
    const fe = new Set,
      Ne = new Set;

    function Pe(ee) {
      return Ye.add(ee), () => {
        Ye.delete(ee)
      }
    }

    function me(ee, Qe) {
      for (const le of Ye) try {
        le(ee)
      } catch (je) {
        Qe(je)
      }
    }

    function pe(ee) {
      return re.add(ee), () => {
        re.delete(ee)
      }
    }

    function ce(ee, Qe) {
      const je = oe < 0 ? 0 : ee - oe;
      oe = ee;
      for (const Me of re) try {
        Me(je)
      } catch (le) {
        Qe(le)
      }
    }

    function ve(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function Se(ee) {
      return ie.add(ee), () => {
        ie.delete(ee)
      }
    }
    let he = 0;

    function Ge(ee) {
      he += ee
    }

    function Fe() {
      const ee = he;
      return he = 0, ee
    }

    function ge(ee) {
      return fe.add(ee), () => {
        fe.delete(ee)
      }
    }

    function te(ee) {
      return Ne.add(ee), () => {
        Ne.delete(ee)
      }
    }

    function Be() {
      Ae = 0, we = 0, oe = -1
    }

    function ze(ee, Qe) {
      if ("paced" === ee) return we += Qe, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const je = Qe + we;
      return we = 0, je
    }

    function Le(ee, Qe, je, Me) {
      const ae = (0, le.h)(Qe),
        Re = ee > 0 ? performance.now() : 0;
      for (let le = 0; le < ee; le++)
        for (const ee of fe) try {
          ee()
        } catch (ne) {
          Me(ne)
        }
      if (ee > 0 && Ge(performance.now() - Re), null !== je) {
        for (const ee of Ke) try {
          ee(je)
        } catch (ne) {
          Me(ne)
        }
        Ae += je
      }
      if ("drawn" === Qe) {
        const ee = Ae;
        Ae = 0;
        for (const Qe of ie) try {
          Qe(ee)
        } catch (ne) {
          Me(ne)
        }
      }
      for (const le of Ne) try {
        le(ee, ae)
      } catch (ne) {
        Me(ne)
      }
    }
  },
  6842: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => ae,
      i: () => ne
    });
    var le = je(3845),
      Me = je(6849);

    function ae(ee) {
      let {
        action: Qe,
        flags: je
      } = ee;
      return "mid-fire" === Qe && 0 !== (je & le.c.AltLeftClick)
    }
    const Re = new Set;

    function ne(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }

    function Ye(ee) {
      const Qe = Me.b[255 & ee];
      if (void 0 === Qe) return;
      const je = ee >>> 8 & 255,
        ae = {
          action: Qe,
          down: 0 !== (je & le.c.Down),
          flags: je,
          press: ee >>> 16
        };
      for (const le of Re) le(ae)
    }
  },
  6849: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      g: () => Re,
      i: () => le,
      l: () => ne
    });
    const le = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      Me = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ae = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      Re = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ne = [16]
  },
  6856: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => Re,
      i: () => re
    });
    var le = je(3845),
      Me = je(3852);
    const ae = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Re(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ae.has(ee.type))
    }

    function ne(ee) {
      let Qe = null;
      const je = je => {
          const Me = Re(je);
          Me !== Qe && (Qe = Me, ee(le.h.UiCapture, le.B.Keyboard, 0, 0, Me ? le.B.Keyboard : 0))
        },
        Me = ee => {
          je(ee.target)
        },
        ae = ee => {
          je(ee.relatedTarget)
        },
        ne = () => {
          je(document.activeElement)
        },
        Ye = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Me, Ye), document.addEventListener("focusout", ae, Ye), document.addEventListener("keydown", ne, Ye), je(document.activeElement), () => {
        document.removeEventListener("focusin", Me, Ye), document.removeEventListener("focusout", ae, Ye), document.removeEventListener("keydown", ne, Ye)
      }
    }
    const Ye = new Map;

    function re(ee, Qe) {
      var je;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ye.set(le, (null !== (je = Ye.get(le)) && void 0 !== je ? je : 0) & ~ee | Qe & ee);
      let ae = 0;
      for (const Me of Ye.values()) ae |= Me;
      return (0, Me.E)(ee, ae & ee)
    }
  },
  43129: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(862);

    function Me(ee, Qe, je, Me, ae, Re, ne, Ye, re, oe, Ke) {
      const ie = le.h.tK,
        Ae = ae - je;
      let we = Ae * (Re - Me);
      oe.fill(0, 0, we);
      for (let le = Math.floor((Ye - 1) / ie);
        (le + 1) * ie > ne; le--) {
        const fe = le * ie;
        for (let Ne = Math.floor(je / ie); Ne * ie < ae; Ne++) {
          const Pe = Ne * ie,
            me = Math.max(je - Pe, 0),
            pe = Math.min(ae - Pe, ie);
          for (let ae = Math.floor(Me / ie); ae * ie < Re; ae++) {
            const ce = ee(Ne, le, ae);
            if (!ce) continue;
            const ve = ae * ie,
              Se = Math.max(Me - ve, 0),
              he = Math.min(Re - ve, ie),
              Ge = ce.rw,
              Fe = ce.wA,
              ge = Fe.data;
            for (let ee = Math.min(Ye - 1 - fe, ie - 1); ee >= Math.max(ne - fe, 0); ee--) {
              const le = Ge[ee],
                ae = le === Qe;
              if (ae || 0 !== re[le]) {
                for (let Qe = me; Qe < pe; Qe++)
                  for (let Re = Se; Re < he; Re++) {
                    const ne = (ve + Re - Me) * Ae + Pe + Qe - je;
                    if (0 !== oe[ne]) continue;
                    const Ye = ae ? ge[Fe.index(Qe, ee, Re)] : le;
                    0 !== re[Ye] && (oe[ne] = Ye, Ke[ne] = fe + ee, we--)
                  }
                if (0 === we) return
              }
            }
          }
        }
      }
    }
  },
  36826: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      c: () => ne,
      g: () => Re,
      h: () => Me,
      l: () => le
    });
    const le = {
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
      Me = "/textures/dayNight/sun.png",
      ae = "/textures/dayNight/moon.png",
      Re = "/textures/dayNight/stars",
      ne = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42376: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      h: () => ae,
      k: () => ne,
      o: () => Re,
      r: () => re
    });
    const le = 64,
      Me = 8e3,
      ae = 20,
      Re = 10,
      ne = 5e3,
      Ye = ne + 3e3;

    function re(ee, Qe) {
      const je = JSON.stringify(Qe);
      return 0 === ee.length || ee.length > le || je.length > Me ? (console.error(`Not sending game message ${JSON.stringify(ee.slice(0,le))}: its type must be 1-${le} characters and its data's JSON at most ${Me} (${je.length})`), null) : {
        Oo: ee,
        Xo: je
      }
    }
  },
  43265: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => ne
    });
    var le = je(450),
      Me = je(6075);
    const ae = new Set(Me.p),
      Re = new Map;

    function ne(ee, Qe) {
      let je = Re.get(Qe);
      void 0 === je && (je = new Map, Re.set(Qe, je));
      let Me = je.get(ee);
      return void 0 === Me && (Me = `${ee}${(0,le.z)(Qe)}`, je.set(ee, Me)), Me
    }
  },
  43224: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      e: () => ie,
      i: () => le,
      j: () => Me,
      m: () => re,
      o: () => ae,
      q: () => oe,
      t: () => Ye,
      x: () => ne
    });
    const le = ["linear", "easeIn", "easeOut", "easeInOut"],
      Me = ["feet", "eye"],
      ae = ["movement", "camera", "cursor"],
      Re = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function ne(ee, Qe) {
      return Ye(ee, Qe, Re)
    }

    function Ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ee === Qe || Number.isNaN(ee) && Number.isNaN(Qe)) return !0;
      if ("object" !== typeof ee || "object" !== typeof Qe || null === ee || null === Qe || Array.isArray(ee) !== Array.isArray(Qe)) return !1;
      const le = ee,
        Me = Qe;
      for (const ae of new Set([...Object.keys(le), ...Object.keys(Me)]))
        if (!je.includes(ae) && !Ye(le[ae], Me[ae])) return !1;
      return !0
    }
    const re = {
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
      oe = "^-[1-9][0-9]*$",
      Ke = "^#[0-9a-fA-F]{6}$",
      ie = "#000000"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);