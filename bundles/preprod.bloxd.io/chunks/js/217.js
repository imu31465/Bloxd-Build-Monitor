export const id = 217;
export const ids = [217];
export const modules = {
  40787: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      d: () => aC
    });
    const oC = new Map;

    function aC(CC, DC) {
      oC.set(CC, DC)
    }

    function PC(CC) {
      return CC ? oC.get(CC) : void 0
    }
  },
  41915: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(40285);

    function aC(CC, DC, lC) {
      var aC, PC, AC, KC, LC, vC, bC;
      const cC = (0, oC.d)(CC, DC, lC[0], lC[1], lC[2]),
        hC = cC ? null !== (aC = cC.textCell) && void 0 !== aC ? aC : cC.rect.anchor : lC,
        kC = DC(hC[0], hC[1], hC[2]);
      return {
        pos: [lC[0], lC[1], lC[2]],
        noticeboardSpan: cC && {
          width: cC.rect.width,
          height: cC.rect.height
        },
        text: null !== (PC = null === kC || void 0 === kC || null === (AC = kC.persisted) || void 0 === AC || null === (KC = AC.shared) || void 0 === KC ? void 0 : KC.text) && void 0 !== PC ? PC : "",
        textSize: null !== (LC = null === kC || void 0 === kC || null === (vC = kC.persisted) || void 0 === vC || null === (bC = vC.shared) || void 0 === bC ? void 0 : bC.textSize) && void 0 !== LC ? LC : null
      }
    }
  },
  40585: (CC, DC, lC) => {
    function oC(CC) {
      switch (CC.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    lC.d(DC, {
      b: () => aC,
      e: () => PC,
      h: () => oC
    });
    const aC = 4,
      PC = 3
  },
  41273: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => PC
    });
    var oC = lC(382);
    const aC = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class PC {
      constructor(CC) {
        this.importGame = CC, this.loads = new Map, this.loaded = new Map
      }
      load(CC) {
        const DC = (0, oC._b)(CC);
        if (!aC.has(DC)) return Promise.resolve(void 0);
        let lC = this.loads.get(DC);
        return lC || (lC = this.importGame(DC).then((CC => {
          const lC = CC.default;
          if ("function" !== typeof lC) throw new Error(`${DC}'s client code has no default-exported factory`);
          return this.loaded.set(DC, lC), lC
        })).catch((CC => {
          throw this.loads.delete(DC), CC
        })), this.loads.set(DC, lC)), lC
      }
      loadedFactory(CC) {
        const DC = (0, oC._b)(CC);
        if (!aC.has(DC)) return;
        const lC = this.loaded.get(DC);
        if (!lC) throw new Error(`${DC}'s client code started before it loaded`);
        return lC
      }
    }
  },
  41264: (CC, DC, lC) => {
    function oC(CC, DC) {
      return Object.values({
        ...CC,
        ...DC
      }).filter((CC => null !== CC))
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  41918: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(10813),
      aC = lC(35846),
      PC = lC(4738);

    function AC(CC) {
      if (CC === oC.c) return 0;
      const DC = (0, PC.c)(CC);
      if (void 0 !== DC && DC <= aC.MAX_BLOCK_ID) return DC;
      const lC = (0, PC.c)(CC.split("|")[0]);
      if (void 0 !== lC && lC <= aC.MAX_BLOCK_ID && (0, aC.rootMetaDescOf)(lC) === CC) return lC;
      throw new Error(`Invalid block name. You sent ${CC}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41330: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(22);
    class aC {
      constructor(CC) {
        this.screen = CC, this.hidesHud = !1
      }
      show(CC, DC) {
        this.screen.setFade(CC.colour, CC.alpha), this.screen.setLetterbox(!0 === DC.letterbox, CC.alpha < 1), this.setHudHidden(!0 === DC.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(CC) {
        this.hidesHud !== CC && (this.hidesHud = CC, oC.e.set({
          isUiHiddenByCamera: CC
        }))
      }
    }
  },
  41325: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      h: () => aC
    });
    var oC = lC(38804);

    function aC(CC) {
      var DC;
      const lC = "default" === CC.mode ? "movement" : null !== (DC = CC.playerFacing) && void 0 !== DC ? DC : "movement";
      return "cursor" === lC ? {
        facing: lC,
        mouseTurns: null
      } : {
        facing: lC,
        mouseTurns: "default" !== CC.mode && void 0 !== CC.playerLook ? "look" : "view"
      }
    }

    function PC(CC, DC, lC, aC, PC, AC) {
      return AC.mJ = 0, AC.GJ = 0, AC.pointedAt = void 0, void 0 !== aC ? PC ? (AC.pointedAt = aC, CC) : (0, oC.v)(aC.heading) : PC ? (AC.mJ = DC, AC.GJ = lC, CC) : (0, oC.v)(CC + DC)
    }
  },
  41302: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => fC
    });
    var oC = lC(41311),
      aC = lC(38804),
      PC = lC(39047);

    function AC(CC, DC, lC, oC) {
      if (!(oC > 0)) return DC;
      const aC = DC > CC ? Math.min(DC, CC + lC / oC) : Math.max(DC, CC - lC / oC);
      return Math.abs(DC - aC) < 1e-9 ? DC : aC
    }
    class KC {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.gJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: oC.c,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(CC) {
        !this.isGoingOut() && this.sinceTurnMs < oC.l.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: CC
        } : (this.waiting = null, this.startOut(CC))
      }
      fadeIn(CC) {
        this.isGoingOut() ? this.sinceTurnMs < oC.l.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: CC
        } : (this.waiting = null, this.startIn(CC)) : this.waiting = null
      }
      advance(CC) {
        const DC = this.waiting;
        if (null === DC) return this.step(CC);
        const lC = oC.l.minFadeTurnMs - this.sinceTurnMs;
        if (lC > CC) return this.step(CC);
        const aC = this.step(lC);
        return this.waiting = null, "out" === DC.turn ? this.startOut(DC.transition) : this.startIn(DC.minMs), this.step(CC - lC) || aC
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(CC) {
        ("in" === this.phase || null === this.phase && this.clearMs < oC.l.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = CC.colour), this.outMs = CC.outMs, this.holdMs = CC.holdMs, this.inMs = CC.inMs
      }
      startIn(CC) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(CC, this.inMs)
      }
      step(CC) {
        const DC = this.screen;
        this.sinceTurnMs += CC, null === this.phase && (this.clearMs += CC);
        let lC = !1,
          aC = CC;
        if ("out" === this.phase) {
          const oC = (1 - DC.alpha) * this.outMs;
          if (DC.alpha = AC(DC.alpha, 1, CC, this.outMs), DC.alpha < 1) return !1;
          this.phase = "hold", this.gJ = 0, aC = Math.max(0, CC - oC), lC = !0
        }
        let PC = CC;
        if ("hold" === this.phase) {
          this.gJ += aC;
          const CC = Math.min(this.gJ - this.holdMs, this.sinceTurnMs - oC.l.minFadeTurnMs);
          if (CC < 0 || lC) return lC;
          this.phase = "in", this.sinceTurnMs = CC, PC = CC
        }
        return "in" === this.phase && (DC.alpha = AC(DC.alpha, 0, PC, this.inMs), DC.alpha <= 0 && (this.phase = null, this.clearMs = 0)), lC
      }
    }
    var LC = lC(41286),
      vC = lC(41320),
      bC = lC(2178),
      cC = lC(38731);

    function hC(CC, DC) {
      for (let lC = 0; lC < DC.length; lC++) DC[lC] = CC[lC]
    }

    function kC(CC, DC) {
      var lC;
      return null !== (lC = CC.fov) && void 0 !== lC ? lC : DC.getDefaultFov()
    }

    function QC(CC, DC, lC, oC, aC) {
      const PC = 2 / oC,
        AC = Math.exp(-PC * aC);
      for (let KC = 0; KC < CC.length; KC++) {
        const oC = CC[KC] - lC[KC],
          LC = (DC[KC] + PC * oC) * aC;
        CC[KC] = lC[KC] + (oC + LC) * AC, DC[KC] = (DC[KC] - PC * LC) * AC
      }
    }
    class rC {
      constructor(CC, DC, lC, oC) {
        var PC, AC, KC, LC, vC;
        this.settings = CC, this.Zc = DC, this.targets = lC, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Zy = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, aC.v)((0, bC.o)(null !== (PC = CC.viewHeading) && void 0 !== PC ? PC : 0)),
          pitch: (0, aC.i)((0, bC.o)(null !== (AC = CC.viewElevation) && void 0 !== AC ? AC : 45))
        }, this.closestDistance = null !== (KC = CC.closestDistance) && void 0 !== KC ? KC : Math.min(6, null !== (LC = CC.furthestDistance) && void 0 !== LC ? LC : 1 / 0), this.furthestDistance = null !== (vC = CC.furthestDistance) && void 0 !== vC ? vC : Math.max(64, this.closestDistance);
        const cC = (0, aC.f)(this.base.heading, this.base.pitch, this.forward),
          hC = oC.position,
          kC = this.closestDistance;
        this.goal = [hC[0] + cC[0] * kC, hC[1] + cC[1] * kC, hC[2] + cC[2] * kC, kC, this.base.heading, this.base.pitch]
      }
      update(CC, DC, lC) {
        var oC, PC;
        this.placeGoal(null !== (oC = this.settings.fov) && void 0 !== oC ? oC : this.Zc.getBaseFov()), this.goal[4] = (0, aC.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const AC = null !== (PC = this.settings.smoothMs) && void 0 !== PC ? PC : 400;
        !this.started || AC < 1 ? (hC(this.goal, this.smoothed), this.Zy.fill(0), this.started = !0) : QC(this.smoothed, this.Zy, this.goal, AC, CC), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, aC.i)(this.smoothed[5]), DC.apply(this.angles, lC);
        const KC = (0, aC.f)(lC.heading, lC.pitch, this.forward);
        for (let aC = 0; aC < 3; aC++) lC.position[aC] = this.smoothed[aC] - KC[aC] * this.smoothed[3];
        lC.fov = kC(this.settings, this.Zc)
      }
      continueFrom(CC) {
        CC instanceof rC && (hC(CC.goal, this.goal), hC(CC.smoothed, this.smoothed), hC(CC.Zy, this.Zy), this.framedTargets = CC.framedTargets, this.started = CC.started)
      }
      reset() {
        this.Zy.fill(0), this.started = !1
      }
      placeGoal(CC) {
        var DC;
        let lC = 0;
        for (const bC of this.settings.targets) {
          const CC = this.targets.currentAimPoint(bC);
          CC && (0, LC.m)(CC, this.pointAt(lC++))
        }
        if (lC > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const CC = this.targets.aimPoint(this.Zc.localPlayerId);
          CC && (0, LC.m)(CC, this.pointAt(lC++))
        }
        const oC = this.goal;
        if (0 === lC) return void(oC[3] = this.withinDistances(oC[3]));
        for (let LC = 0; LC < 3; LC++) {
          let CC = 1 / 0,
            DC = -1 / 0;
          for (let oC = 0; oC < lC; oC++) CC = Math.min(CC, this.points[oC][LC]), DC = Math.max(DC, this.points[oC][LC]);
          oC[LC] = (CC + DC) / 2
        }
        let aC = 0;
        for (let LC = 0; LC < lC; LC++) {
          const CC = this.points[LC];
          aC = Math.max(aC, Math.hypot(CC[0] - oC[0], CC[1] - oC[1], CC[2] - oC[2]))
        }
        const PC = Math.tan((0, bC.o)(CC) / 2),
          AC = Math.atan(PC * (!0 === this.settings.letterbox ? cC.c : 1)),
          KC = Math.atan(PC * this.Zc.getAspectRatio()),
          vC = (aC + (null !== (DC = this.settings.padding) && void 0 !== DC ? DC : 2)) / Math.sin(Math.min(AC, KC));
        oC[3] = this.withinDistances(vC)
      }
      withinDistances(CC) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, CC))
      }
      pointAt(CC) {
        return CC === this.points.length && this.points.push([0, 0, 0]), this.points[CC]
      }
    }
    class yC {
      constructor(CC) {
        this.limits = CC, this.yawOffset = 0, this.pitchOffset = 0, this.ky = 0, this.pointedAt = null
      }
      continueFrom(CC) {
        this.limits && (this.yawOffset = CC.yawOffset, this.pitchOffset = CC.pitchOffset, this.ky = CC.ky)
      }
      update(CC, DC) {
        const lC = this.limits;
        if (!lC) return;
        const oC = Number.isFinite(DC.mJ) ? DC.mJ : 0,
          aC = Number.isFinite(DC.GJ) ? DC.GJ : 0;
        if (DC.pointedAt) this.ky = 0, this.pointedAt = {
          heading: DC.pointedAt.heading,
          pitch: DC.pointedAt.pitch
        };
        else if (0 !== oC || 0 !== aC) this.ky = 0, this.yawOffset += oC, this.pitchOffset += aC;
        else {
          const DC = Math.max(0, this.ky + CC - 200) - Math.max(0, this.ky - 200);
          if (this.ky += CC, void 0 !== lC.returnMs && DC > 0) {
            const CC = lC.returnMs > 0 ? Math.exp(-3 * DC / lC.returnMs) : 0;
            this.yawOffset *= CC, this.pitchOffset *= CC
          }
        }
        this.clampOffsets(lC)
      }
      clampOffsets(CC) {
        if (CC.maxYaw >= 180) this.yawOffset = (0, aC.y)(0, this.yawOffset);
        else {
          const DC = (0, bC.o)(CC.maxYaw);
          this.yawOffset = Math.max(-DC, Math.min(DC, this.yawOffset))
        }
        const DC = (0, bC.o)(CC.maxPitch);
        this.pitchOffset = Math.max(-DC, Math.min(DC, this.pitchOffset))
      }
      apply(CC, DC) {
        this.pointedAt && this.limits && (this.yawOffset = (0, aC.y)(CC.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - CC.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const lC = (0, aC.i)(CC.pitch + this.pitchOffset);
        this.pitchOffset = lC - CC.pitch, DC.heading = (0, aC.v)(CC.heading + this.yawOffset), DC.pitch = lC
      }
      unapply(CC, DC) {
        DC.heading = (0, aC.v)(CC.heading - this.yawOffset), DC.pitch = (0, aC.i)(CC.pitch - this.pitchOffset)
      }
    }
    const iC = 1e-6;

    function XC(CC) {
      return Math.sqrt(CC[0] * CC[0] + CC[1] * CC[1] + CC[2] * CC[2])
    }

    function RC(CC, DC, lC, oC, aC) {
      const PC = aC * aC,
        AC = PC * aC;
      return (2 * AC - 3 * PC + 1) * CC + (AC - 2 * PC + aC) * DC + (-2 * AC + 3 * PC) * lC + (AC - PC) * oC
    }

    function EC(CC, DC, lC, oC, aC) {
      const PC = aC * aC;
      return (6 * PC - 6 * aC) * CC + (3 * PC - 4 * aC + 1) * DC + (-6 * PC + 6 * aC) * lC + (3 * PC - 2 * aC) * oC
    }

    function xC(CC, DC) {
      const lC = DC[0] - CC[0],
        oC = DC[1] - CC[1],
        aC = DC[2] - CC[2];
      return Math.sqrt(lC * lC + oC * oC + aC * aC)
    }

    function nC(CC, DC, lC, oC, aC, PC) {
      for (let AC = 0; AC < 3; AC++) PC[AC] = aC ? CC[AC] * oC : lC[AC] - DC[AC];
      return aC && function(CC, DC) {
        const lC = XC(CC);
        if (lC > DC) {
          const oC = DC / lC;
          CC[0] *= oC, CC[1] *= oC, CC[2] *= oC
        }
      }(PC, 3 * xC(DC, lC)), PC
    }

    function wC(CC, DC, lC, oC) {
      for (let aC = 0; aC < 3; aC++) oC[aC] = 6 * (DC[aC] - CC[aC]) - 2 * lC[aC];
      if (XC(oC) < iC)
        for (let aC = 0; aC < 3; aC++) oC[aC] = DC[aC] - CC[aC];
      return oC
    }

    function uC(CC, DC) {
      return [2 * DC[0] - CC[0], 2 * DC[1] - CC[1], 2 * DC[2] - CC[2]]
    }

    function jC(CC, DC, lC, oC, aC, PC, AC) {
      if (!PC && !AC) return 0;
      const KC = PC ? CC : 2 * DC - lC,
        LC = AC ? lC : 2 * DC - CC,
        vC = PC ? oC : aC,
        bC = AC ? aC : oC,
        cC = (DC - KC) / vC,
        hC = (LC - DC) / bC;
      if (cC * hC <= 0) return 0;
      const kC = (LC - KC) / (vC + bC),
        QC = 3 * Math.min(Math.abs(cC), Math.abs(hC));
      return Math.max(-QC, Math.min(QC, kC))
    }

    function SC(CC, DC, lC, oC, aC, PC, AC) {
      const {
        u: KC,
        segmentMs: LC
      } = CC;
      if (!CC.curved) return lC + (oC - lC) * KC;
      return RC(lC, jC(DC, lC, oC, CC.beforeMs, LC, PC, !0) * LC, oC, jC(lC, oC, aC, LC, CC.afterMs, !0, AC) * LC, KC)
    }

    function BC(CC) {
      return Math.abs(CC.pitch) >= aC.c
    }
    class sC {
      constructor(CC, DC, lC, oC, aC) {
        this.nodes = CC, this.prevNodes = lC, this.nextNodes = oC, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = CC.map(((CC, lC) => this.nodeTangent(DC, aC, lC)))
      }
      sample(CC, DC, lC) {
        const {
          index: oC,
          toIndex: PC,
          segmentMs: AC,
          curved: KC
        } = CC, LC = this.fromAngles, vC = this.toAngles, bC = this.nodeAngles(oC, lC.position, DC, LC), cC = this.nodeAngles(PC, lC.position, DC, vC);
        if (AC > 0 && "aim" !== bC && "aim" !== cC && this.liveTangent(CC, LC)) return lC.heading = (0, aC.v)(LC.heading), void(lC.pitch = LC.pitch);
        if ("none" === bC && "none" === cC) return;
        !KC && AC > 0 && ("tangent" === bC && this.liveTangent(CC, LC), "tangent" === cC && this.liveTangent(CC, vC)), "none" === bC ? (0, aC.j)(vC, LC) : "none" === cC && (0, aC.j)(LC, vC);
        const hC = KC && CC.beforeIndex >= 0 && "none" !== this.nodeAngles(CC.beforeIndex, lC.position, DC, this.beforeAngles),
          kC = KC && CC.afterIndex >= 0 && "none" !== this.nodeAngles(CC.afterIndex, lC.position, DC, this.afterAngles),
          QC = (0, aC.B)(LC.heading, vC.heading),
          rC = SC(CC, hC ? (0, aC.B)(LC.heading, this.beforeAngles.heading) : 0, LC.heading, QC, kC ? (0, aC.B)(QC, this.afterAngles.heading) : 0, hC, kC);
        lC.heading = (0, aC.v)(rC), lC.pitch = (0, aC.i)(SC(CC, this.beforeAngles.pitch, LC.pitch, vC.pitch, this.afterAngles.pitch, hC, kC))
      }
      nodeAngles(CC, DC, lC, oC) {
        const aC = this.rawNodeAngles(CC, DC, lC, oC);
        return "none" !== aC && BC(oC) && !this.borrowHeading(this.prevNodes[CC], DC, lC, oC) && this.borrowHeading(this.nextNodes[CC], DC, lC, oC), aC
      }
      borrowHeading(CC, DC, lC, oC) {
        const aC = this.borrowedAngles;
        return !(CC < 0 || "none" === this.rawNodeAngles(CC, DC, lC, aC) || BC(aC)) && (oC.heading = aC.heading, !0)
      }
      rawNodeAngles(CC, DC, lC, oC) {
        const PC = this.nodes[CC].keyframe;
        if (PC.lookDirection) return (0, aC.m)(PC.lookDirection, oC), "aim";
        if (void 0 !== PC.lookAt) {
          const CC = lC(PC.lookAt);
          if (CC) return (0, aC.s)(DC, CC, oC), "aim"
        }
        const AC = this.tangents[CC];
        return AC ? ((0, aC.j)(AC, oC), "tangent") : "none"
      }
      liveTangent(CC, DC) {
        const lC = this.nodes[CC.index].position,
          oC = this.nodes[CC.toIndex].position,
          PC = this.derivative;
        for (let aC = 0; aC < 3; aC++) PC[aC] = EC(lC[aC], CC.fromTangent[aC], oC[aC], CC.toTangent[aC], CC.u);
        return XC(PC) > 1e-9 ? ((0, aC.m)(PC, DC), !0) : !(xC(lC, oC) < iC) && ((0, aC.m)(wC(lC, oC, CC.u < .5 ? CC.toTangent : CC.fromTangent, PC), DC), !0)
      }
      nodeTangent(CC, DC, lC) {
        var oC;
        const PC = CC[lC];
        if (XC(PC) > 1e-9) return (0, aC.m)(PC, {
          heading: 0,
          pitch: 0
        });
        const AC = null !== (oC = this.restDirectionTo(lC, lC + 1, CC, DC)) && void 0 !== oC ? oC : this.restDirectionTo(lC, lC - 1, CC, DC);
        return AC ? (0, aC.m)(AC, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(CC, DC, lC, oC) {
        const aC = this.nodes[CC],
          PC = this.nodes[DC];
        if (!PC || xC(aC.position, PC.position) < iC) return null;
        const [AC, KC] = DC > CC ? [aC, PC] : [PC, aC], LC = nC(lC[DC], AC.position, KC.position, KC.timeMs - AC.timeMs, oC, [0, 0, 0]);
        return wC(AC.position, KC.position, LC, [0, 0, 0])
      }
    }

    function ZC(CC, DC) {
      const lC = CC.lookDirection || DC.lookDirection ? function(CC, DC) {
        if (!CC || !DC) return CC === DC;
        const lC = XC(CC),
          oC = XC(DC);
        return Math.hypot(CC[0] / lC - DC[0] / oC, CC[1] / lC - DC[1] / oC, CC[2] / lC - DC[2] / oC) < iC
      }(CC.lookDirection, DC.lookDirection) : (oC = CC.lookAt, aC = DC.lookAt, "object" !== typeof oC || "object" !== typeof aC ? oC === aC : xC(oC, aC) < iC);
      var oC, aC;
      return xC(CC.position, DC.position) < iC && CC.fov === DC.fov && lC
    }
    class UC {
      constructor(CC, DC, lC) {
        if (this.smooth = DC, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === CC.length) throw new Error("A camera path needs at least one keyframe");
        for (let PC = 1; PC < CC.length; PC++)
          if (!(CC[PC].timeMs > CC[PC - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = CC.map((CC => {
          var DC;
          return {
            timeMs: CC.timeMs,
            position: [...CC.position],
            keyframe: CC,
            easing: (0, PC.v)(null !== (DC = CC.easing) && void 0 !== DC ? DC : "linear")
          }
        }));
        const oC = this.nodes[0],
          aC = this.nodes[this.nodes.length - 1],
          AC = lC && this.nodes.length > 1;
        AC && !ZC(oC.keyframe, aC.keyframe) && this.nodes.push({
          ...oC,
          timeMs: aC.timeMs + (aC.timeMs - oC.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = AC ? this.nodes[this.nodes.length - 1].timeMs - oC.timeMs : 0, this.prevNodes = this.nodes.map(((CC, DC) => this.neighbour(DC, -1))), this.nextNodes = this.nodes.map(((CC, DC) => this.neighbour(DC, 1))), this.prevGaps = this.prevNodes.map(((CC, DC) => CC >= 0 ? this.gapMs(DC, -1) : 0)), this.nextGaps = this.nextNodes.map(((CC, DC) => CC >= 0 ? this.gapMs(DC, 1) : 0)), this.velocities = this.nodes.map(((CC, DC) => {
          const lC = this.prevNodes[DC],
            oC = this.nextNodes[DC];
          return function(CC, DC, lC, oC, aC, PC) {
            if (PC[0] = 0, PC[1] = 0, PC[2] = 0, !CC && !lC) return PC;
            const AC = null !== CC && void 0 !== CC ? CC : uC(null !== lC && void 0 !== lC ? lC : DC, DC),
              KC = null !== lC && void 0 !== lC ? lC : uC(null !== CC && void 0 !== CC ? CC : DC, DC),
              LC = CC ? oC : aC,
              vC = lC ? aC : oC,
              bC = xC(AC, DC),
              cC = xC(DC, KC);
            if (bC < iC || cC < iC) return PC;
            const hC = Math.sqrt(bC),
              kC = Math.sqrt(cC),
              QC = (hC + kC) / (LC + vC);
            for (let rC = 0; rC < 3; rC++) {
              const CC = (DC[rC] - AC[rC]) / hC - (KC[rC] - AC[rC]) / (hC + kC) + (KC[rC] - DC[rC]) / kC;
              PC[rC] = CC * QC
            }
            return PC
          }(lC >= 0 ? this.nodes[lC].position : null, CC.position, oC >= 0 ? this.nodes[oC].position : null, this.prevGaps[DC], this.nextGaps[DC], [0, 0, 0])
        })), this.aim = new sC(this.nodes, this.velocities, this.prevNodes, this.nextNodes, DC)
      }
      sample(CC, DC, lC, oC) {
        const aC = this.findSegment(this.pathTime(CC));
        this.samplePosition(aC, oC.position), this.aim.sample(aC, DC, oC);
        const {
          beforeIndex: PC,
          afterIndex: AC
        } = aC;
        oC.fov = SC(aC, PC >= 0 ? this.fovAt(PC, lC) : 0, this.fovAt(aC.index, lC), this.fovAt(aC.toIndex, lC), AC >= 0 ? this.fovAt(AC, lC) : 0, PC >= 0, AC >= 0)
      }
      pathTime(CC) {
        const DC = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || CC <= DC) return CC;
        const lC = CC - DC;
        return DC + lC - this.loopMs * Math.floor(lC / this.loopMs)
      }
      findSegment(CC) {
        const DC = this.nodes,
          lC = this.segment;
        let oC = lC.index;
        for (CC < DC[oC].timeMs && (oC = 0); oC < DC.length - 2 && DC[oC + 1].timeMs <= CC;) oC++;
        const aC = Math.min(oC + 1, DC.length - 1),
          AC = DC[aC].timeMs - DC[oC].timeMs;
        return lC.index = oC, lC.toIndex = aC, lC.segmentMs = AC, lC.u = AC > 0 ? (0, PC.s)((CC - DC[oC].timeMs) / AC, DC[oC].easing) : 1, lC.curved = this.smooth && AC > 0, lC.beforeIndex = this.prevNodes[oC], lC.afterIndex = this.nextNodes[aC], lC.beforeMs = this.prevGaps[oC], lC.afterMs = this.nextGaps[aC], lC
      }
      samplePosition(CC, DC) {
        const {
          fromTangent: lC,
          toTangent: oC,
          curved: aC
        } = CC, PC = this.nodes[CC.index].position, AC = this.nodes[CC.toIndex].position;
        nC(this.velocities[CC.index], PC, AC, CC.segmentMs, aC, lC), nC(this.velocities[CC.toIndex], PC, AC, CC.segmentMs, aC, oC);
        const KC = CC.u;
        for (let LC = 0; LC < 3; LC++) DC[LC] = aC ? RC(PC[LC], lC[LC], AC[LC], oC[LC], KC) : PC[LC] + (AC[LC] - PC[LC]) * KC
      }
      fovAt(CC, DC) {
        var lC;
        return null !== (lC = this.nodes[CC].keyframe.fov) && void 0 !== lC ? lC : DC
      }
      neighbour(CC, DC) {
        const lC = this.nodes.length - 1,
          oC = CC + DC;
        return oC >= 0 && oC <= lC ? oC : this.loopMs <= 0 || lC < 2 ? -1 : oC < 0 ? lC - 1 : 1
      }
      gapMs(CC, DC) {
        const lC = this.nodes.length - 1;
        if (1 === DC) {
          const DC = CC === lC ? 0 : CC;
          return this.nodes[DC + 1].timeMs - this.nodes[DC].timeMs
        }
        const oC = 0 === CC ? lC : CC;
        return this.nodes[oC].timeMs - this.nodes[oC - 1].timeMs
      }
    }

    function TC(CC, DC, lC) {
      return null !== lC && Number.isFinite(lC) ? (CC.set(DC, lC), lC) : CC.get(DC)
    }
    class dC {
      constructor(CC) {
        this.Zc = CC, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = DC => CC.getEntityPosition(DC), this.readAimPoint = DC => CC.getEntityAimPoint(DC)
      }
      aimPoint(CC) {
        return "string" !== typeof CC ? (0, LC.w)(CC, 3) ? CC : null : this.resolve(CC, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(CC) {
        const DC = "string" === typeof CC ? this.Zc.getEntityAimPoint(CC) : CC;
        return DC && (0, LC.w)(DC, 3) ? DC : null
      }
      feetPosition(CC) {
        return this.resolve(CC, this.readFeet, this.lastFeet)
      }
      heading(CC) {
        const DC = TC(this.lastHeadings, CC, this.Zc.getEntityHeading(CC));
        return void 0 !== DC ? DC : CC === this.Zc.localPlayerId ? 0 : this.heading(this.Zc.localPlayerId)
      }
      pitch(CC) {
        var DC;
        return null !== (DC = TC(this.lastPitches, CC, this.Zc.getEntityPitch(CC))) && void 0 !== DC ? DC : 0
      }
      lookHeading(CC) {
        var DC;
        return null !== (DC = TC(this.lastLookHeadings, CC, this.Zc.getEntityLookHeading(CC))) && void 0 !== DC ? DC : this.heading(CC)
      }
      resolve(CC, DC, lC) {
        const oC = DC(CC);
        let aC = lC.get(CC);
        return oC && (0, LC.w)(oC, 3) ? (aC || (aC = [0, 0, 0], lC.set(CC, aC)), aC[0] = oC[0], aC[1] = oC[1], aC[2] = oC[2], aC) : aC || (CC === this.Zc.localPlayerId ? null : this.resolve(this.Zc.localPlayerId, DC, lC))
      }
    }
    const MC = 20 * Math.PI / 180,
      IC = Math.cos(MC);
    class eC {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(CC, DC, lC, oC) {
        this.advance(oC);
        const aC = this.slice;
        CC < DC && (CC < this.nearest[aC] || !this.holdsAlong(aC, lC)) && (this.nearest[aC] = CC, this.nearestDir.set(lC, 3 * aC));
        let PC = Math.min(CC, DC);
        for (let LC = 0; LC < 8; LC++) this.nearest[LC] < PC && this.holdsAlong(LC, lC) && (PC = this.nearest[LC]);
        const AC = this.distance,
          KC = AC < 0 || PC <= AC ? PC : PC + (AC - PC) * Math.exp(-oC / 150);
        return DC - KC < .001 ? (this.reset(), DC) : (this.distance = KC, KC)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      mF(CC) {
        this.distance = CC.distance, this.nearest.set(CC.nearest), this.nearestDir.set(CC.nearestDir), this.slice = CC.slice, this.sliceLeftMs = CC.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(CC, DC) {
        const lC = 3 * CC;
        return DC[0] * this.nearestDir[lC] + DC[1] * this.nearestDir[lC + 1] + DC[2] * this.nearestDir[lC + 2] >= IC
      }
      advance(CC) {
        if (CC >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= CC; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function qC(CC) {
      return {
        heading: CC.heading,
        pitch: CC.pitch
      }
    }

    function tC(CC, DC) {
      Number.isFinite(CC.heading) && Number.isFinite(CC.pitch) || (0, aC.j)(DC, CC)
    }

    function FC(CC, DC, lC, oC, PC) {
      if (DC) return void(0, aC.m)(DC, PC);
      const AC = oC.aimPoint(lC);
      AC && (0, aC.s)(CC, AC, PC)
    }
    class JC {
      constructor(CC, DC, lC, oC) {
        this.settings = CC, this.Zc = DC, this.targets = lC, this.base = void 0, this.base = qC(oC)
      }
      update(CC, DC, lC) {
        var oC;
        const aC = this.settings;
        (0, LC.m)(aC.position, lC.position), FC(aC.position, aC.lookDirection, null !== (oC = aC.lookAt) && void 0 !== oC ? oC : this.Zc.localPlayerId, this.targets, this.base), DC.apply(this.base, lC), lC.fov = kC(aC, this.Zc)
      }
      continueFrom(CC) {
        CC instanceof JC && (0, aC.j)(CC.base, this.base)
      }
      reset(CC) {
        tC(this.base, CC)
      }
    }
    class OC {
      constructor(CC, DC, lC, oC) {
        this.settings = CC, this.Zc = DC, this.targets = lC, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Zy = [0, 0, 0], this.started = !1, this.pull = new eC, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = qC(oC), this.goal = [...oC.position]
      }
      update(CC, DC, lC) {
        var oC, PC;
        const AC = this.settings,
          KC = null !== (oC = AC.target) && void 0 !== oC ? oC : this.Zc.localPlayerId,
          vC = this.targets.feetPosition(KC),
          bC = "eye" === AC.anchor;
        let cC = !1;
        var hC;
        vC && (cC = this.foundFeet && xC(this.lastFeet, vC) > 32 + .1 * CC, (0, LC.m)(vC, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (hC = bC ? this.targets.aimPoint(KC) : null) && void 0 !== hC ? hC : vC, KC));
        const rC = null !== (PC = AC.smoothMs) && void 0 !== PC ? PC : 0;
        !this.started || rC < 1 || cC ? ((0, LC.m)(this.goal, this.smoothed), this.Zy.fill(0), this.started = !0) : QC(this.smoothed, this.Zy, this.goal, rC, CC), cC && this.pull.reset(), (0, LC.m)(this.smoothed, lC.position);
        const yC = !0 === AC.avoidTerrain ? this.pullIn(KC, CC, lC) : 1;
        let iC = this.goal;
        if ("target" === AC.offsetSpace) iC = lC.position;
        else if (yC < 1) {
          iC = this.aimOrigin;
          for (let CC = 0; CC < 3; CC++) iC[CC] = lC.position[CC] + (this.goal[CC] - this.smoothed[CC]) * yC
        }
        if (bC && !AC.lookDirection && void 0 === AC.lookAt) {
          const DC = this.targets.lookHeading(KC),
            lC = this.targets.pitch(KC),
            oC = 1 - Math.exp(-CC / 50),
            PC = (0, aC.v)(this.eyeHeading + (0, aC.y)(this.eyeHeading, DC) * oC),
            AC = this.eyePitch + (lC - this.eyePitch) * oC,
            LC = KC !== this.Zc.localPlayerId && Number.isFinite(PC) && Number.isFinite(AC) && !cC;
          this.eyeHeading = LC ? PC : (0, aC.v)(DC), this.eyePitch = LC ? AC : lC, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var XC;
          this.eyeHeading = NaN, this.eyePitch = NaN, FC(iC, AC.lookDirection, null !== (XC = AC.lookAt) && void 0 !== XC ? XC : KC, this.targets, this.base)
        }
        DC.apply(this.base, lC), lC.fov = kC(AC, this.Zc)
      }
      continueFrom(CC) {
        CC instanceof OC && (0, oC.q)(CC.settings.target, this.settings.target) && ((0, aC.j)(CC.base, this.base), (0, LC.m)(CC.goal, this.goal), (0, LC.m)(CC.lastFeet, this.lastFeet), this.foundFeet = CC.foundFeet, (0, LC.m)(CC.smoothed, this.smoothed), (0, LC.m)(CC.Zy, this.Zy), this.started = CC.started, this.eyeHeading = CC.eyeHeading, this.eyePitch = CC.eyePitch, !0 === CC.settings.avoidTerrain && this.pull.mF(CC.pull))
      }
      reset(CC) {
        tC(this.base, CC), this.Zy.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(CC, DC, lC) {
        const oC = this.targets.aimPoint(CC),
          aC = lC.position,
          PC = oC ? xC(oC, aC) : NaN;
        if (!oC || !(PC > 0)) return this.pull.reset(), 1;
        const AC = this.toCamera;
        for (let LC = 0; LC < 3; LC++) AC[LC] = (aC[LC] - oC[LC]) / PC;
        const KC = this.pull.update(function(CC, DC, lC, oC) {
          const aC = CC.raycastTerrain(DC, lC, oC);
          return null !== aC && Number.isFinite(aC) ? Math.min(oC, Math.max(0, aC - .2)) : oC
        }(this.Zc, oC, AC, PC), PC, AC, DC);
        if (KC >= PC) return 1;
        for (let LC = 0; LC < 3; LC++) aC[LC] = oC[LC] + AC[LC] * KC;
        return KC / PC
      }
      placeGoal(CC, DC) {
        const lC = this.settings.offset;
        let oC = lC[0],
          aC = lC[2];
        if ("target" === this.settings.offsetSpace) {
          const CC = this.targets.heading(DC),
            PC = Math.cos(CC),
            AC = Math.sin(CC);
          oC = lC[0] * PC + lC[2] * AC, aC = -lC[0] * AC + lC[2] * PC
        }
        this.goal[0] = CC[0] + oC, this.goal[1] = CC[1] + lC[1], this.goal[2] = CC[2] + aC
      }
    }
    class VC {
      constructor(CC, DC, lC, oC) {
        var aC, PC;
        this.settings = CC, this.Zc = DC, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = CC.keyframes.length > 0 ? new UC(CC.keyframes, null === (aC = CC.smooth) || void 0 === aC || aC, null !== (PC = CC.loop) && void 0 !== PC && PC) : null, this.base = (0, LC.i)(oC, (0, LC.q)()), this.resolveTarget = CC => lC.aimPoint(CC)
      }
      update(CC, DC, lC) {
        this.elapsedMs += CC;
        const oC = kC(this.settings, this.Zc);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, oC, this.base) : this.base.fov = oC, (0, LC.m)(this.base.position, lC.position), lC.fov = this.base.fov, DC.apply(this.base, lC)
      }
      continueFrom(CC) {
        CC instanceof VC && (0, oC.q)(CC.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = CC.elapsedMs, (0, LC.i)(CC.base, this.base))
      }
      reset(CC) {
        tC(this.base, CC), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function HC(CC, DC) {
      return (0, oC.u)(CC, DC)
    }
    class WC {
      constructor(CC, DC, lC) {
        var oC;
        this.settings = CC, this.Zc = DC, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const aC = null !== lC && lC.settings.mode === CC.mode,
          PC = aC ? lC.pose : DC.getDefaultPose();
        this.pose = (0, LC.i)(PC, (0, LC.q)()), this.lastGoodPose = (0, LC.i)(aC ? lC.lastGoodPose : PC, (0, LC.q)()), this.look = new yC(CC.playerLook), this.targets = null !== (oC = null === lC || void 0 === lC ? void 0 : lC.targets) && void 0 !== oC ? oC : new dC(DC);
        const AC = (0, LC.i)(PC, (0, LC.q)());
        aC && lC.look.unapply(AC, AC), this.mode = function(CC, DC, lC, oC) {
          switch (CC.mode) {
            case "fixed":
              return new JC(CC, DC, lC, oC);
            case "follow":
              return new OC(CC, DC, lC, oC);
            case "path":
              return new VC(CC, DC, lC, oC);
            case "frame":
              return new rC(CC, DC, lC, oC)
          }
        }(CC, DC, this.targets, AC), aC && (this.look.continueFrom(lC.look), this.mode.continueFrom(lC.mode))
      }
      update(CC, DC) {
        return this.look.update(CC, DC), this.mode.update(CC, this.look, this.pose), (0, LC.t)(this.pose) ? (0, LC.i)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, LC.i)(this.lastGoodPose, this.pose), this.mode.reset((0, LC.t)(this.lastGoodPose) ? this.lastGoodPose : this.Zc.getDefaultPose())), this.pose
      }
    }

    function mC(CC) {
      return [0, 0, CC[2], CC[3]]
    }
    class fC {
      constructor(CC) {
        this.Zc = CC, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new KC, this.shot = null, this.blend = null, this.mixed = (0, LC.q)(), this.output = (0, LC.q)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(CC) {
        const DC = (0, vC.d)(CC);
        if ((0, oC.q)(DC, this.pending ? this.pending.settings : this.settings)) return;
        const lC = HC(this.settings, DC);
        if (void 0 !== DC.transition && !lC) return this.pending = {
          settings: DC,
          shot: "default" === DC.mode ? null : new WC(DC, this.Zc, null)
        }, void this.fade.fadeOut(DC.transition);
        const aC = null !== this.pending;
        this.pending = null, !aC && lC || this.fade.fadeIn(oC.l.minTransitionFadeMs), this.show(DC, !1)
      }
      show(CC, DC) {
        var lC, aC;
        if ((0, oC.q)(CC, this.settings)) return;
        const AC = !DC && HC(this.settings, CC);
        this.settings = CC;
        const KC = null !== this.blend && this.blend.elapsedMs > 0,
          vC = (0, LC.i)(this.hasOutput ? this.output : this.Zc.getDefaultPose(), (0, LC.q)());
        if (this.shot = "default" === CC.mode ? null : new WC(CC, this.Zc, DC ? null : this.shot), AC) return;
        const bC = DC || !this.shot && !this.hasOutput ? 0 : null !== (lC = CC.blendInMs) && void 0 !== lC ? lC : 0;
        if (bC <= 0) return void(this.blend = null);
        const cC = (0, PC.v)(null !== (aC = CC.blendEasing) && void 0 !== aC ? aC : "easeInOut");
        this.blend = {
          from: vC,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: bC,
          easing: KC ? mC(cC) : cC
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
      update(CC, DC) {
        const lC = Number.isFinite(CC) && CC > 0 ? CC : 0;
        if (this.fade.advance(lC) && null !== this.pending) {
          const {
            settings: CC
          } = this.pending;
          this.pending = null, this.show(CC, !0)
        }
        this.loadingPositions.length = 0;
        const oC = this.pending;
        if (null !== oC && void 0 !== oC && oC.shot) {
          const CC = "path" === oC.settings.mode ? 0 : lC;
          this.noteLoadingPosition(oC.shot.update(CC, LC.e).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const AC = this.shot ? this.shot.update(lC, DC) : this.Zc.getDefaultPose();
        this.shot && this.noteLoadingPosition(AC.position);
        const KC = this.blend;
        if (!KC) return this.writeOutput(AC);
        KC.elapsedMs += lC;
        const vC = Math.min(1, KC.elapsedMs / KC.durationMs);
        if (KC.headingDelta = Number.isFinite(KC.headingDelta) ? (0, aC.B)(KC.headingDelta, AC.heading - KC.from.heading) : (0, aC.y)(KC.from.heading, AC.heading), (0, LC.y)(KC.from, AC, KC.headingDelta, (0, PC.s)(vC, KC.easing), this.mixed), vC >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else KC.fromScripted && this.noteLoadingPosition(KC.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(CC) {
        if (CC.every(Number.isFinite)) {
          const DC = this.loadingPositions;
          DC.push((0, LC.m)(CC, this.loadingSlots[DC.length]))
        }
      }
      writeOutput(CC) {
        const DC = this.output;
        (0, LC.t)(CC) ? (0, LC.i)(CC, DC) : this.hasOutput || (0, LC.i)(this.Zc.getDefaultPose(), DC), DC.pitch = (0, aC.i)(DC.pitch);
        const lC = this.Zc.getDefaultFov(),
          PC = Number.isFinite(lC) && lC > 0 && lC < 180,
          AC = PC ? Math.min(oC.l.minFov, lC) : oC.l.minFov,
          KC = PC ? Math.max(oC.l.maxFov, lC) : oC.l.maxFov;
        return DC.fov = Number.isFinite(DC.fov) ? Math.min(KC, Math.max(AC, DC.fov)) : KC, this.hasOutput = !0, DC
      }
    }
  },
  41286: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => KC,
      m: () => AC,
      q: () => PC,
      t: () => vC,
      w: () => LC,
      y: () => bC
    });
    var oC = lC(38804);
    const aC = {
      mJ: 0,
      GJ: 0
    };

    function PC() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function AC(CC, DC) {
      return DC[0] = CC[0], DC[1] = CC[1], DC[2] = CC[2], DC
    }

    function KC(CC, DC) {
      return AC(CC.position, DC.position), DC.heading = CC.heading, DC.pitch = CC.pitch, DC.fov = CC.fov, DC
    }

    function LC(CC, DC) {
      return Array.isArray(CC) && CC.length === DC && CC.every(Number.isFinite)
    }

    function vC(CC) {
      return LC(CC.position, 3) && Number.isFinite(CC.heading) && Number.isFinite(CC.pitch) && Number.isFinite(CC.fov)
    }

    function bC(CC, DC, lC, aC, PC) {
      for (let oC = 0; oC < 3; oC++) PC.position[oC] = CC.position[oC] + (DC.position[oC] - CC.position[oC]) * aC;
      return PC.heading = (0, oC.v)(CC.heading + lC * aC), PC.pitch = CC.pitch + (DC.pitch - CC.pitch) * aC, PC.fov = CC.fov + (DC.fov - CC.fov) * aC, PC
    }
  },
  41320: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => uC,
      h: () => kC
    });
    var oC = lC(41311),
      aC = lC(41286);
    const PC = oC.f,
      AC = oC.n,
      KC = oC.i;

    function LC(CC, DC, lC, oC) {
      return Number.isFinite(CC) ? Math.min(lC, Math.max(DC, CC)) : oC
    }

    function vC(CC, DC, lC) {
      return void 0 !== CC && Number.isFinite(CC) ? Math.min(lC, Math.max(DC, CC)) : void 0
    }

    function bC(CC) {
      const DC = oC.l.maxCoordinate;
      return [Math.min(DC, Math.max(-DC, CC[0])), Math.min(DC, Math.max(-DC, CC[1])), Math.min(DC, Math.max(-DC, CC[2]))]
    }

    function cC(CC) {
      return "string" === typeof CC ? CC : (0, aC.w)(CC, 3) ? bC(CC) : void 0
    }
    const hC = new RegExp(oC.o);

    function kC(CC) {
      return "string" === typeof CC && hC.test(CC)
    }

    function QC(CC) {
      const DC = [];
      if (!Array.isArray(CC)) return DC;
      for (const lC of CC.slice(0, oC.l.maxFrameTargets)) {
        const CC = cC(lC);
        void 0 === CC || "string" === typeof CC && !kC(CC) || DC.push(CC)
      }
      return DC
    }

    function rC(CC) {
      if (!(0, aC.w)(CC, 3)) return;
      const DC = Math.max(Math.abs(CC[0]), Math.abs(CC[1]), Math.abs(CC[2])),
        lC = Math.hypot(CC[0] / DC, CC[1] / DC, CC[2] / DC);
      return 0 === DC || DC * lC < oC.l.minDirectionLength ? void 0 : [CC[0] / DC / lC, CC[1] / DC / lC, CC[2] / DC / lC]
    }

    function yC(CC) {
      if (void 0 !== CC) return "string" === typeof CC ? PC.includes(CC) ? CC : void 0 : (0, aC.w)(CC, 4) ? [LC(CC[0], 0, 1, 0), LC(CC[1], oC.l.minEasingY, oC.l.maxEasingY, 0), LC(CC[2], 0, 1, 1), LC(CC[3], oC.l.minEasingY, oC.l.maxEasingY, 1)] : "linear"
    }

    function iC(CC) {
      if (CC) return {
        maxYaw: LC(CC.maxYaw, 0, oC.l.maxPlayerLook, 0),
        maxPitch: LC(CC.maxPitch, 0, oC.l.maxPlayerLook, 0),
        returnMs: vC(CC.returnMs, 0, oC.l.maxReturnMs)
      }
    }
    const XC = new RegExp(oC.b);

    function RC(CC) {
      var DC;
      if ("object" !== typeof CC || null === CC) return;
      const lC = oC.l.maxTransitionMs,
        aC = oC.l.minTransitionFadeMs;
      return {
        colour: "string" === typeof CC.colour && XC.test(CC.colour) ? CC.colour : oC.c,
        outMs: LC(CC.outMs, aC, lC, aC),
        holdMs: LC(null !== (DC = CC.holdMs) && void 0 !== DC ? DC : 0, 0, lC, 0),
        inMs: LC(CC.inMs, aC, lC, aC)
      }
    }

    function EC(CC) {
      return !0 === CC || void 0
    }

    function xC(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const DC = CC.lookAt;
      return Number.isFinite(CC.timeMs) && (0, aC.w)(CC.position, 3) && (void 0 === DC || "string" === typeof DC || (0, aC.w)(DC, 3))
    }

    function nC(CC) {
      return {
        ...CC,
        timeMs: LC(CC.timeMs, 0, oC.l.maxPathMs, 0),
        position: bC(CC.position),
        lookAt: cC(CC.lookAt),
        lookDirection: rC(CC.lookDirection),
        fov: vC(CC.fov, oC.l.minFov, oC.l.maxFov),
        easing: yC(CC.easing)
      }
    }

    function wC(CC) {
      const DC = [];
      if (!Array.isArray(CC)) return DC;
      for (const lC of CC.slice(0, oC.l.maxKeyframes)) {
        if (!xC(lC)) continue;
        const CC = nC(lC);
        (0 === DC.length || CC.timeMs > DC[DC.length - 1].timeMs) && DC.push(CC)
      }
      return DC
    }

    function uC(CC) {
      if ("object" !== typeof CC || null === CC) return {
        mode: "default"
      };
      const DC = {
          blendInMs: vC(CC.blendInMs, 0, oC.l.maxBlendInMs),
          blendEasing: yC(CC.blendEasing),
          transition: RC(CC.transition),
          letterbox: EC(CC.letterbox),
          hideHud: EC(CC.hideHud)
        },
        lC = {
          mode: "default",
          ...DC
        };
      if ("default" === CC.mode || "fixed" === CC.mode && !(0, aC.w)(CC.position, 3)) return lC;
      const PC = {
        ...DC,
        fov: vC(CC.fov, oC.l.minFov, oC.l.maxFov),
        playerFacing: (hC = CC.playerFacing, AC.includes(hC) ? hC : void 0),
        playerLook: iC(CC.playerLook)
      };
      var hC, kC, XC;
      switch (CC.mode) {
        case "fixed":
          return {
            ...CC, ...PC, position: bC(CC.position), lookAt: cC(CC.lookAt), lookDirection: rC(CC.lookDirection)
          };
        case "follow":
          return {
            ...CC, ...PC, target: "string" === typeof CC.target ? CC.target : void 0, anchor: (XC = CC.anchor, KC.includes(XC) ? XC : void 0), lookAt: cC(CC.lookAt), offset: (kC = CC.offset, Array.isArray(kC) ? [LC(kC[0], -oC.l.maxOffset, oC.l.maxOffset, 0), LC(kC[1], -oC.l.maxOffset, oC.l.maxOffset, 0), LC(kC[2], -oC.l.maxOffset, oC.l.maxOffset, 0)] : [0, 0, 0]), lookDirection: rC(CC.lookDirection), smoothMs: vC(CC.smoothMs, 0, oC.l.maxSmoothMs)
          };
        case "path":
          return {
            ...CC, ...PC, keyframes: wC(CC.keyframes)
          };
        case "frame":
          return {
            ...CC, ...PC, targets: QC(CC.targets), viewHeading: vC(CC.viewHeading, -oC.l.maxFrameHeading, oC.l.maxFrameHeading), viewElevation: vC(CC.viewElevation, 0, oC.l.maxFrameElevation), padding: vC(CC.padding, 0, oC.l.maxFrameDistance), closestDistance: vC(CC.closestDistance, 0, oC.l.maxFrameDistance), furthestDistance: vC(CC.furthestDistance, 0, oC.l.maxFrameDistance), smoothMs: vC(CC.smoothMs, 0, oC.l.maxSmoothMs)
          };
        default:
          return lC
      }
    }
  },
  41345: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41230: (CC, DC, lC) => {
    function oC(CC, DC) {
      return DC.set(CC), DC
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  41226: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(3627),
      aC = lC.n(oC);
    const PC = [1, 1, 1];

    function AC(CC) {
      if (!CC) return [...PC];
      try {
        const [DC, lC, oC] = aC()(CC).rgb().array();
        return [DC / 255, lC / 255, oC / 255]
      } catch (DC) {
        return console.warn(`Invalid groundArrowPath colour "${CC}":`, DC), [...PC]
      }
    }
  },
  41337: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      g: () => vC,
      h: () => LC
    });
    var oC = lC(326),
      aC = lC(4159);
    const PC = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      AC = 512;

    function KC(CC) {
      var DC;
      const lC = Math.min(screen.width, screen.height) * (null !== (DC = (0, oC.d)()) && void 0 !== DC ? DC : (0, aC.m)());
      return Math.max(window.innerHeight * (0, aC.m)(), lC) / (0, aC.p)(CC)
    }

    function LC(CC, DC, lC) {
      return DC / (2 * Math.tan(lC / 2)) > AC ? CC : vC(CC)
    }

    function vC(CC) {
      return CC.map((CC => CC.replace(PC, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41073: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      g: () => KC,
      i: () => LC
    });
    const oC = "waterEnter",
      aC = "waterDive",
      PC = "waterSwim",
      AC = "waterUnder",
      KC = [oC, aC, PC, AC];
    class LC {
      constructor(CC) {
        this.host = CC, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      jc(CC) {
        const DC = CC.eligible && CC.bodyInWater,
          lC = CC.eligible && CC.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = DC, this.outSinceMs = DC ? 1 / 0 : -1 / 0), DC !== this.bodyIn && (this.bodyIn = DC, DC ? this.enter(CC) : this.outSinceMs = CC.nowMs), DC && !CC.onGround && CC.hspeed >= 1 && CC.rL > 0 && (this.swum += CC.rL, this.swum >= 3 && (this.swum = 0, this.host.play(PC, .1, .9 + .2 * this.host.random()))), this.eye(lC, DC, CC.nowMs), this.prevHspeed = Number.isFinite(CC.hspeed) ? CC.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(CC) {
        const DC = CC.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, DC >= 1e3 && (this.swum = 0), CC.jumped || DC < 1e3 || CC.nowMs - this.lastSplashMs < 1e3) return;
        const lC = Math.min(.5 * Math.max(CC.hspeed, this.prevHspeed), 14),
          PC = Math.max(-Math.min(CC.vy, CC.prevVy), lC);
        if (!(PC >= 2)) return;
        this.lastSplashMs = CC.nowMs;
        const AC = this.host.random();
        PC >= 15 ? this.host.play(aC, .35 + .25 * Math.min(1, (PC - 15) / 9), .92 + .08 * AC) : this.host.play(oC, .1 + (PC - 2) / 13 * .3, .95 + .15 * AC)
      }
      eye(CC, DC, lC) {
        if (CC) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = lC), !(lC - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(AC), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = lC), void(lC - this.eyeOutSinceMs >= (DC ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = lC));
          this.looping && lC - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41217: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(226);

    function aC(CC, DC, lC, aC, PC, AC, KC, LC, vC, bC, cC) {
      const hC = oC.c.kc,
        kC = PC - lC;
      let QC = kC * (AC - aC);
      bC.fill(0, 0, QC);
      for (let oC = Math.floor((LC - 1) / hC);
        (oC + 1) * hC > KC; oC--) {
        const rC = oC * hC;
        for (let yC = Math.floor(lC / hC); yC * hC < PC; yC++) {
          const iC = yC * hC,
            XC = Math.max(lC - iC, 0),
            RC = Math.min(PC - iC, hC);
          for (let PC = Math.floor(aC / hC); PC * hC < AC; PC++) {
            const EC = CC(yC, oC, PC);
            if (!EC) continue;
            const xC = PC * hC,
              nC = Math.max(aC - xC, 0),
              wC = Math.min(AC - xC, hC),
              uC = EC.Gk,
              jC = EC.Yh,
              SC = jC.data;
            for (let CC = Math.min(LC - 1 - rC, hC - 1); CC >= Math.max(KC - rC, 0); CC--) {
              const oC = uC[CC],
                PC = oC === DC;
              if (PC || 0 !== vC[oC]) {
                for (let DC = XC; DC < RC; DC++)
                  for (let AC = nC; AC < wC; AC++) {
                    const KC = (xC + AC - aC) * kC + iC + DC - lC;
                    if (0 !== bC[KC]) continue;
                    const LC = PC ? SC[jC.index(DC, CC, AC)] : oC;
                    0 !== vC[LC] && (bC[KC] = LC, cC[KC] = rC + CC, QC--)
                  }
                if (0 === QC) return
              }
            }
          }
        }
      }
    }
  },
  35624: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      d: () => KC,
      e: () => AC,
      g: () => aC,
      k: () => oC
    });
    const oC = {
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
      aC = "/textures/dayNight/sun.png",
      PC = "/textures/dayNight/moon.png",
      AC = "/textures/dayNight/stars",
      KC = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41311: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC,
      c: () => hC,
      f: () => oC,
      i: () => aC,
      l: () => vC,
      n: () => PC,
      o: () => bC,
      q: () => LC,
      u: () => KC
    });
    const oC = ["linear", "easeIn", "easeOut", "easeInOut"],
      aC = ["feet", "eye"],
      PC = ["movement", "camera", "cursor"],
      AC = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function KC(CC, DC) {
      return LC(CC, DC, AC)
    }

    function LC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (CC === DC || Number.isNaN(CC) && Number.isNaN(DC)) return !0;
      if ("object" !== typeof CC || "object" !== typeof DC || null === CC || null === DC || Array.isArray(CC) !== Array.isArray(DC)) return !1;
      const oC = CC,
        aC = DC;
      for (const PC of new Set([...Object.keys(oC), ...Object.keys(aC)]))
        if (!lC.includes(PC) && !LC(oC[PC], aC[PC])) return !1;
      return !0
    }
    const vC = {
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
      bC = "^-[1-9][0-9]*$",
      cC = "^#[0-9a-fA-F]{6}$",
      hC = "#000000"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);