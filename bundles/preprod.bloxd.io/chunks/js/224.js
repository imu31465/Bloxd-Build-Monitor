export const id = 224;
export const ids = [224];
export const modules = {
  41067: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    const HF = new Map;

    function oF(FF, jF) {
      HF.set(FF, jF)
    }

    function vF(FF) {
      return FF ? HF.get(FF) : void 0
    }
  },
  42194: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(40522);

    function oF(FF, jF, pF) {
      var oF, vF, WF, tF, KF, zF, CF;
      const qF = (0, HF.b)(FF, jF, pF[0], pF[1], pF[2]),
        gF = qF ? null !== (oF = qF.textCell) && void 0 !== oF ? oF : qF.rect.anchor : pF,
        iF = jF(gF[0], gF[1], gF[2]);
      return {
        pos: [pF[0], pF[1], pF[2]],
        noticeboardSpan: qF && {
          width: qF.rect.width,
          height: qF.rect.height
        },
        text: null !== (vF = null === iF || void 0 === iF || null === (WF = iF.persisted) || void 0 === WF || null === (tF = WF.shared) || void 0 === tF ? void 0 : tF.text) && void 0 !== vF ? vF : "",
        textSize: null !== (KF = null === iF || void 0 === iF || null === (zF = iF.persisted) || void 0 === zF || null === (CF = zF.shared) || void 0 === CF ? void 0 : CF.textSize) && void 0 !== KF ? KF : null
      }
    }
  },
  40836: (FF, jF, pF) => {
    function HF(FF) {
      switch (FF.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    pF.d(jF, {
      c: () => oF,
      f: () => vF,
      i: () => HF
    });
    const oF = 4,
      vF = 3
  },
  41595: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    var HF = pF(362);
    const oF = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class vF {
      constructor(FF) {
        this.importGame = FF, this.loads = new Map, this.loaded = new Map
      }
      load(FF) {
        const jF = (0, HF.Yb)(FF);
        if (!oF.has(jF)) return Promise.resolve(void 0);
        let pF = this.loads.get(jF);
        return pF || (pF = this.importGame(jF).then((FF => {
          const pF = FF.default;
          if ("function" !== typeof pF) throw new Error(`${jF}'s client code has no default-exported factory`);
          return this.loaded.set(jF, pF), pF
        })).catch((FF => {
          throw this.loads.delete(jF), FF
        })), this.loads.set(jF, pF)), pF
      }
      loadedFactory(FF) {
        const jF = (0, HF.Yb)(FF);
        if (!oF.has(jF)) return;
        const pF = this.loaded.get(jF);
        if (!pF) throw new Error(`${jF}'s client code started before it loaded`);
        return pF
      }
    }
  },
  41593: (FF, jF, pF) => {
    function HF(FF, jF) {
      return Object.values({
        ...FF,
        ...jF
      }).filter((FF => null !== FF))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  42198: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(10911),
      oF = pF(36058),
      vF = pF(4842);

    function WF(FF) {
      if (FF === HF.d) return 0;
      const jF = (0, vF.e)(FF);
      if (void 0 !== jF && jF <= oF.MAX_BLOCK_ID) return jF;
      const pF = (0, vF.e)(FF.split("|")[0]);
      if (void 0 !== pF && pF <= oF.MAX_BLOCK_ID && (0, oF.rootMetaDescOf)(pF) === FF) return pF;
      throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41619: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(20);
    class oF {
      constructor(FF) {
        this.screen = FF, this.hidesHud = !1
      }
      show(FF, jF) {
        this.screen.setFade(FF.colour, FF.alpha), this.screen.setLetterbox(!0 === jF.letterbox, FF.alpha < 1), this.setHudHidden(!0 === jF.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(FF) {
        this.hidesHud !== FF && (this.hidesHud = FF, HF.e.set({
          isUiHiddenByCamera: FF
        }))
      }
    }
  },
  41616: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => oF
    });
    var HF = pF(39044);

    function oF(FF) {
      var jF;
      const pF = "default" === FF.mode ? "movement" : null !== (jF = FF.playerFacing) && void 0 !== jF ? jF : "movement";
      return "cursor" === pF ? {
        facing: pF,
        mouseTurns: null
      } : {
        facing: pF,
        mouseTurns: "default" !== FF.mode && void 0 !== FF.playerLook ? "look" : "view"
      }
    }

    function vF(FF, jF, pF, oF, vF, WF) {
      return WF.lV = 0, WF.sV = 0, WF.pointedAt = void 0, void 0 !== oF ? vF ? (WF.pointedAt = oF, FF) : (0, HF.w)(oF.heading) : vF ? (WF.lV = jF, WF.sV = pF, FF) : (0, HF.w)(FF + jF)
    }
  },
  41605: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => wF
    });
    var HF = pF(41608),
      oF = pF(39044),
      vF = pF(39321);

    function WF(FF, jF, pF, HF) {
      if (!(HF > 0)) return jF;
      const oF = jF > FF ? Math.min(jF, FF + pF / HF) : Math.max(jF, FF - pF / HF);
      return Math.abs(jF - oF) < 1e-9 ? jF : oF
    }
    class tF {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.yV = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: HF.f,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(FF) {
        !this.isGoingOut() && this.sinceTurnMs < HF.l.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: FF
        } : (this.waiting = null, this.startOut(FF))
      }
      fadeIn(FF) {
        this.isGoingOut() ? this.sinceTurnMs < HF.l.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: FF
        } : (this.waiting = null, this.startIn(FF)) : this.waiting = null
      }
      advance(FF) {
        const jF = this.waiting;
        if (null === jF) return this.step(FF);
        const pF = HF.l.minFadeTurnMs - this.sinceTurnMs;
        if (pF > FF) return this.step(FF);
        const oF = this.step(pF);
        return this.waiting = null, "out" === jF.turn ? this.startOut(jF.transition) : this.startIn(jF.minMs), this.step(FF - pF) || oF
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(FF) {
        ("in" === this.phase || null === this.phase && this.clearMs < HF.l.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = FF.colour), this.outMs = FF.outMs, this.holdMs = FF.holdMs, this.inMs = FF.inMs
      }
      startIn(FF) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(FF, this.inMs)
      }
      step(FF) {
        const jF = this.screen;
        this.sinceTurnMs += FF, null === this.phase && (this.clearMs += FF);
        let pF = !1,
          oF = FF;
        if ("out" === this.phase) {
          const HF = (1 - jF.alpha) * this.outMs;
          if (jF.alpha = WF(jF.alpha, 1, FF, this.outMs), jF.alpha < 1) return !1;
          this.phase = "hold", this.yV = 0, oF = Math.max(0, FF - HF), pF = !0
        }
        let vF = FF;
        if ("hold" === this.phase) {
          this.yV += oF;
          const FF = Math.min(this.yV - this.holdMs, this.sinceTurnMs - HF.l.minFadeTurnMs);
          if (FF < 0 || pF) return pF;
          this.phase = "in", this.sinceTurnMs = FF, vF = FF
        }
        return "in" === this.phase && (jF.alpha = WF(jF.alpha, 0, vF, this.inMs), jF.alpha <= 0 && (this.phase = null, this.clearMs = 0)), pF
      }
    }
    var KF = pF(41599),
      zF = pF(41610),
      CF = pF(2197),
      qF = pF(38956);

    function gF(FF, jF) {
      for (let pF = 0; pF < jF.length; pF++) jF[pF] = FF[pF]
    }

    function iF(FF, jF) {
      var pF;
      return null !== (pF = FF.fov) && void 0 !== pF ? pF : jF.getDefaultFov()
    }

    function lF(FF, jF, pF, HF, oF) {
      const vF = 2 / HF,
        WF = Math.exp(-vF * oF);
      for (let tF = 0; tF < FF.length; tF++) {
        const HF = FF[tF] - pF[tF],
          KF = (jF[tF] + vF * HF) * oF;
        FF[tF] = pF[tF] + (HF + KF) * WF, jF[tF] = (jF[tF] - vF * KF) * WF
      }
    }
    class sF {
      constructor(FF, jF, pF, HF) {
        var vF, WF, tF, KF, zF;
        this.settings = FF, this.fq = jF, this.targets = pF, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.aZ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, oF.w)((0, CF.l)(null !== (vF = FF.viewHeading) && void 0 !== vF ? vF : 0)),
          pitch: (0, oF.h)((0, CF.l)(null !== (WF = FF.viewElevation) && void 0 !== WF ? WF : 45))
        }, this.closestDistance = null !== (tF = FF.closestDistance) && void 0 !== tF ? tF : Math.min(6, null !== (KF = FF.furthestDistance) && void 0 !== KF ? KF : 1 / 0), this.furthestDistance = null !== (zF = FF.furthestDistance) && void 0 !== zF ? zF : Math.max(64, this.closestDistance);
        const qF = (0, oF.d)(this.base.heading, this.base.pitch, this.forward),
          gF = HF.position,
          iF = this.closestDistance;
        this.goal = [gF[0] + qF[0] * iF, gF[1] + qF[1] * iF, gF[2] + qF[2] * iF, iF, this.base.heading, this.base.pitch]
      }
      update(FF, jF, pF) {
        var HF, vF;
        this.placeGoal(null !== (HF = this.settings.fov) && void 0 !== HF ? HF : this.fq.getBaseFov()), this.goal[4] = (0, oF.z)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const WF = null !== (vF = this.settings.smoothMs) && void 0 !== vF ? vF : 400;
        !this.started || WF < 1 ? (gF(this.goal, this.smoothed), this.aZ.fill(0), this.started = !0) : lF(this.smoothed, this.aZ, this.goal, WF, FF), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, oF.h)(this.smoothed[5]), jF.apply(this.angles, pF);
        const tF = (0, oF.d)(pF.heading, pF.pitch, this.forward);
        for (let oF = 0; oF < 3; oF++) pF.position[oF] = this.smoothed[oF] - tF[oF] * this.smoothed[3];
        pF.fov = iF(this.settings, this.fq)
      }
      continueFrom(FF) {
        FF instanceof sF && (gF(FF.goal, this.goal), gF(FF.smoothed, this.smoothed), gF(FF.aZ, this.aZ), this.framedTargets = FF.framedTargets, this.started = FF.started)
      }
      reset() {
        this.aZ.fill(0), this.started = !1
      }
      placeGoal(FF) {
        var jF;
        let pF = 0;
        for (const CF of this.settings.targets) {
          const FF = this.targets.currentAimPoint(CF);
          FF && (0, KF.g)(FF, this.pointAt(pF++))
        }
        if (pF > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const FF = this.targets.aimPoint(this.fq.localPlayerId);
          FF && (0, KF.g)(FF, this.pointAt(pF++))
        }
        const HF = this.goal;
        if (0 === pF) return void(HF[3] = this.withinDistances(HF[3]));
        for (let KF = 0; KF < 3; KF++) {
          let FF = 1 / 0,
            jF = -1 / 0;
          for (let HF = 0; HF < pF; HF++) FF = Math.min(FF, this.points[HF][KF]), jF = Math.max(jF, this.points[HF][KF]);
          HF[KF] = (FF + jF) / 2
        }
        let oF = 0;
        for (let KF = 0; KF < pF; KF++) {
          const FF = this.points[KF];
          oF = Math.max(oF, Math.hypot(FF[0] - HF[0], FF[1] - HF[1], FF[2] - HF[2]))
        }
        const vF = Math.tan((0, CF.l)(FF) / 2),
          WF = Math.atan(vF * (!0 === this.settings.letterbox ? qF.h : 1)),
          tF = Math.atan(vF * this.fq.getAspectRatio()),
          zF = (oF + (null !== (jF = this.settings.padding) && void 0 !== jF ? jF : 2)) / Math.sin(Math.min(WF, tF));
        HF[3] = this.withinDistances(zF)
      }
      withinDistances(FF) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, FF))
      }
      pointAt(FF) {
        return FF === this.points.length && this.points.push([0, 0, 0]), this.points[FF]
      }
    }
    class ZF {
      constructor(FF) {
        this.limits = FF, this.yawOffset = 0, this.pitchOffset = 0, this.YZ = 0, this.pointedAt = null
      }
      continueFrom(FF) {
        this.limits && (this.yawOffset = FF.yawOffset, this.pitchOffset = FF.pitchOffset, this.YZ = FF.YZ)
      }
      update(FF, jF) {
        const pF = this.limits;
        if (!pF) return;
        const HF = Number.isFinite(jF.lV) ? jF.lV : 0,
          oF = Number.isFinite(jF.sV) ? jF.sV : 0;
        if (jF.pointedAt) this.YZ = 0, this.pointedAt = {
          heading: jF.pointedAt.heading,
          pitch: jF.pointedAt.pitch
        };
        else if (0 !== HF || 0 !== oF) this.YZ = 0, this.yawOffset += HF, this.pitchOffset += oF;
        else {
          const jF = Math.max(0, this.YZ + FF - 200) - Math.max(0, this.YZ - 200);
          if (this.YZ += FF, void 0 !== pF.returnMs && jF > 0) {
            const FF = pF.returnMs > 0 ? Math.exp(-3 * jF / pF.returnMs) : 0;
            this.yawOffset *= FF, this.pitchOffset *= FF
          }
        }
        this.clampOffsets(pF)
      }
      clampOffsets(FF) {
        if (FF.maxYaw >= 180) this.yawOffset = (0, oF.y)(0, this.yawOffset);
        else {
          const jF = (0, CF.l)(FF.maxYaw);
          this.yawOffset = Math.max(-jF, Math.min(jF, this.yawOffset))
        }
        const jF = (0, CF.l)(FF.maxPitch);
        this.pitchOffset = Math.max(-jF, Math.min(jF, this.pitchOffset))
      }
      apply(FF, jF) {
        this.pointedAt && this.limits && (this.yawOffset = (0, oF.y)(FF.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - FF.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const pF = (0, oF.h)(FF.pitch + this.pitchOffset);
        this.pitchOffset = pF - FF.pitch, jF.heading = (0, oF.w)(FF.heading + this.yawOffset), jF.pitch = pF
      }
      unapply(FF, jF) {
        jF.heading = (0, oF.w)(FF.heading - this.yawOffset), jF.pitch = (0, oF.h)(FF.pitch - this.pitchOffset)
      }
    }
    const yF = 1e-6;

    function JF(FF) {
      return Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1] + FF[2] * FF[2])
    }

    function RF(FF, jF, pF, HF, oF) {
      const vF = oF * oF,
        WF = vF * oF;
      return (2 * WF - 3 * vF + 1) * FF + (WF - 2 * vF + oF) * jF + (-2 * WF + 3 * vF) * pF + (WF - vF) * HF
    }

    function DF(FF, jF, pF, HF, oF) {
      const vF = oF * oF;
      return (6 * vF - 6 * oF) * FF + (3 * vF - 4 * oF + 1) * jF + (-6 * vF + 6 * oF) * pF + (3 * vF - 2 * oF) * HF
    }

    function hF(FF, jF) {
      const pF = jF[0] - FF[0],
        HF = jF[1] - FF[1],
        oF = jF[2] - FF[2];
      return Math.sqrt(pF * pF + HF * HF + oF * oF)
    }

    function bF(FF, jF, pF, HF, oF, vF) {
      for (let WF = 0; WF < 3; WF++) vF[WF] = oF ? FF[WF] * HF : pF[WF] - jF[WF];
      return oF && function(FF, jF) {
        const pF = JF(FF);
        if (pF > jF) {
          const HF = jF / pF;
          FF[0] *= HF, FF[1] *= HF, FF[2] *= HF
        }
      }(vF, 3 * hF(jF, pF)), vF
    }

    function OF(FF, jF, pF, HF) {
      for (let oF = 0; oF < 3; oF++) HF[oF] = 6 * (jF[oF] - FF[oF]) - 2 * pF[oF];
      if (JF(HF) < yF)
        for (let oF = 0; oF < 3; oF++) HF[oF] = jF[oF] - FF[oF];
      return HF
    }

    function YF(FF, jF) {
      return [2 * jF[0] - FF[0], 2 * jF[1] - FF[1], 2 * jF[2] - FF[2]]
    }

    function XF(FF, jF, pF, HF, oF, vF, WF) {
      if (!vF && !WF) return 0;
      const tF = vF ? FF : 2 * jF - pF,
        KF = WF ? pF : 2 * jF - FF,
        zF = vF ? HF : oF,
        CF = WF ? oF : HF,
        qF = (jF - tF) / zF,
        gF = (KF - jF) / CF;
      if (qF * gF <= 0) return 0;
      const iF = (KF - tF) / (zF + CF),
        lF = 3 * Math.min(Math.abs(qF), Math.abs(gF));
      return Math.max(-lF, Math.min(lF, iF))
    }

    function QF(FF, jF, pF, HF, oF, vF, WF) {
      const {
        u: tF,
        segmentMs: KF
      } = FF;
      if (!FF.curved) return pF + (HF - pF) * tF;
      return RF(pF, XF(jF, pF, HF, FF.beforeMs, KF, vF, !0) * KF, HF, XF(pF, HF, oF, KF, FF.afterMs, !0, WF) * KF, tF)
    }

    function mF(FF) {
      return Math.abs(FF.pitch) >= oF.b
    }
    class IF {
      constructor(FF, jF, pF, HF, oF) {
        this.nodes = FF, this.prevNodes = pF, this.nextNodes = HF, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = FF.map(((FF, pF) => this.nodeTangent(jF, oF, pF)))
      }
      sample(FF, jF, pF) {
        const {
          index: HF,
          toIndex: vF,
          segmentMs: WF,
          curved: tF
        } = FF, KF = this.fromAngles, zF = this.toAngles, CF = this.nodeAngles(HF, pF.position, jF, KF), qF = this.nodeAngles(vF, pF.position, jF, zF);
        if (WF > 0 && "aim" !== CF && "aim" !== qF && this.liveTangent(FF, KF)) return pF.heading = (0, oF.w)(KF.heading), void(pF.pitch = KF.pitch);
        if ("none" === CF && "none" === qF) return;
        !tF && WF > 0 && ("tangent" === CF && this.liveTangent(FF, KF), "tangent" === qF && this.liveTangent(FF, zF)), "none" === CF ? (0, oF.k)(zF, KF) : "none" === qF && (0, oF.k)(KF, zF);
        const gF = tF && FF.beforeIndex >= 0 && "none" !== this.nodeAngles(FF.beforeIndex, pF.position, jF, this.beforeAngles),
          iF = tF && FF.afterIndex >= 0 && "none" !== this.nodeAngles(FF.afterIndex, pF.position, jF, this.afterAngles),
          lF = (0, oF.z)(KF.heading, zF.heading),
          sF = QF(FF, gF ? (0, oF.z)(KF.heading, this.beforeAngles.heading) : 0, KF.heading, lF, iF ? (0, oF.z)(lF, this.afterAngles.heading) : 0, gF, iF);
        pF.heading = (0, oF.w)(sF), pF.pitch = (0, oF.h)(QF(FF, this.beforeAngles.pitch, KF.pitch, zF.pitch, this.afterAngles.pitch, gF, iF))
      }
      nodeAngles(FF, jF, pF, HF) {
        const oF = this.rawNodeAngles(FF, jF, pF, HF);
        return "none" !== oF && mF(HF) && !this.borrowHeading(this.prevNodes[FF], jF, pF, HF) && this.borrowHeading(this.nextNodes[FF], jF, pF, HF), oF
      }
      borrowHeading(FF, jF, pF, HF) {
        const oF = this.borrowedAngles;
        return !(FF < 0 || "none" === this.rawNodeAngles(FF, jF, pF, oF) || mF(oF)) && (HF.heading = oF.heading, !0)
      }
      rawNodeAngles(FF, jF, pF, HF) {
        const vF = this.nodes[FF].keyframe;
        if (vF.lookDirection) return (0, oF.l)(vF.lookDirection, HF), "aim";
        if (void 0 !== vF.lookAt) {
          const FF = pF(vF.lookAt);
          if (FF) return (0, oF.u)(jF, FF, HF), "aim"
        }
        const WF = this.tangents[FF];
        return WF ? ((0, oF.k)(WF, HF), "tangent") : "none"
      }
      liveTangent(FF, jF) {
        const pF = this.nodes[FF.index].position,
          HF = this.nodes[FF.toIndex].position,
          vF = this.derivative;
        for (let oF = 0; oF < 3; oF++) vF[oF] = DF(pF[oF], FF.fromTangent[oF], HF[oF], FF.toTangent[oF], FF.u);
        return JF(vF) > 1e-9 ? ((0, oF.l)(vF, jF), !0) : !(hF(pF, HF) < yF) && ((0, oF.l)(OF(pF, HF, FF.u < .5 ? FF.toTangent : FF.fromTangent, vF), jF), !0)
      }
      nodeTangent(FF, jF, pF) {
        var HF;
        const vF = FF[pF];
        if (JF(vF) > 1e-9) return (0, oF.l)(vF, {
          heading: 0,
          pitch: 0
        });
        const WF = null !== (HF = this.restDirectionTo(pF, pF + 1, FF, jF)) && void 0 !== HF ? HF : this.restDirectionTo(pF, pF - 1, FF, jF);
        return WF ? (0, oF.l)(WF, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(FF, jF, pF, HF) {
        const oF = this.nodes[FF],
          vF = this.nodes[jF];
        if (!vF || hF(oF.position, vF.position) < yF) return null;
        const [WF, tF] = jF > FF ? [oF, vF] : [vF, oF], KF = bF(pF[jF], WF.position, tF.position, tF.timeMs - WF.timeMs, HF, [0, 0, 0]);
        return OF(WF.position, tF.position, KF, [0, 0, 0])
      }
    }

    function MF(FF, jF) {
      const pF = FF.lookDirection || jF.lookDirection ? function(FF, jF) {
        if (!FF || !jF) return FF === jF;
        const pF = JF(FF),
          HF = JF(jF);
        return Math.hypot(FF[0] / pF - jF[0] / HF, FF[1] / pF - jF[1] / HF, FF[2] / pF - jF[2] / HF) < yF
      }(FF.lookDirection, jF.lookDirection) : (HF = FF.lookAt, oF = jF.lookAt, "object" !== typeof HF || "object" !== typeof oF ? HF === oF : hF(HF, oF) < yF);
      var HF, oF;
      return hF(FF.position, jF.position) < yF && FF.fov === jF.fov && pF
    }
    class TF {
      constructor(FF, jF, pF) {
        if (this.smooth = jF, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === FF.length) throw new Error("A camera path needs at least one keyframe");
        for (let vF = 1; vF < FF.length; vF++)
          if (!(FF[vF].timeMs > FF[vF - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = FF.map((FF => {
          var jF;
          return {
            timeMs: FF.timeMs,
            position: [...FF.position],
            keyframe: FF,
            easing: (0, vF.o)(null !== (jF = FF.easing) && void 0 !== jF ? jF : "linear")
          }
        }));
        const HF = this.nodes[0],
          oF = this.nodes[this.nodes.length - 1],
          WF = pF && this.nodes.length > 1;
        WF && !MF(HF.keyframe, oF.keyframe) && this.nodes.push({
          ...HF,
          timeMs: oF.timeMs + (oF.timeMs - HF.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = WF ? this.nodes[this.nodes.length - 1].timeMs - HF.timeMs : 0, this.prevNodes = this.nodes.map(((FF, jF) => this.neighbour(jF, -1))), this.nextNodes = this.nodes.map(((FF, jF) => this.neighbour(jF, 1))), this.prevGaps = this.prevNodes.map(((FF, jF) => FF >= 0 ? this.gapMs(jF, -1) : 0)), this.nextGaps = this.nextNodes.map(((FF, jF) => FF >= 0 ? this.gapMs(jF, 1) : 0)), this.velocities = this.nodes.map(((FF, jF) => {
          const pF = this.prevNodes[jF],
            HF = this.nextNodes[jF];
          return function(FF, jF, pF, HF, oF, vF) {
            if (vF[0] = 0, vF[1] = 0, vF[2] = 0, !FF && !pF) return vF;
            const WF = null !== FF && void 0 !== FF ? FF : YF(null !== pF && void 0 !== pF ? pF : jF, jF),
              tF = null !== pF && void 0 !== pF ? pF : YF(null !== FF && void 0 !== FF ? FF : jF, jF),
              KF = FF ? HF : oF,
              zF = pF ? oF : HF,
              CF = hF(WF, jF),
              qF = hF(jF, tF);
            if (CF < yF || qF < yF) return vF;
            const gF = Math.sqrt(CF),
              iF = Math.sqrt(qF),
              lF = (gF + iF) / (KF + zF);
            for (let sF = 0; sF < 3; sF++) {
              const FF = (jF[sF] - WF[sF]) / gF - (tF[sF] - WF[sF]) / (gF + iF) + (tF[sF] - jF[sF]) / iF;
              vF[sF] = FF * lF
            }
            return vF
          }(pF >= 0 ? this.nodes[pF].position : null, FF.position, HF >= 0 ? this.nodes[HF].position : null, this.prevGaps[jF], this.nextGaps[jF], [0, 0, 0])
        })), this.aim = new IF(this.nodes, this.velocities, this.prevNodes, this.nextNodes, jF)
      }
      sample(FF, jF, pF, HF) {
        const oF = this.findSegment(this.pathTime(FF));
        this.samplePosition(oF, HF.position), this.aim.sample(oF, jF, HF);
        const {
          beforeIndex: vF,
          afterIndex: WF
        } = oF;
        HF.fov = QF(oF, vF >= 0 ? this.fovAt(vF, pF) : 0, this.fovAt(oF.index, pF), this.fovAt(oF.toIndex, pF), WF >= 0 ? this.fovAt(WF, pF) : 0, vF >= 0, WF >= 0)
      }
      pathTime(FF) {
        const jF = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || FF <= jF) return FF;
        const pF = FF - jF;
        return jF + pF - this.loopMs * Math.floor(pF / this.loopMs)
      }
      findSegment(FF) {
        const jF = this.nodes,
          pF = this.segment;
        let HF = pF.index;
        for (FF < jF[HF].timeMs && (HF = 0); HF < jF.length - 2 && jF[HF + 1].timeMs <= FF;) HF++;
        const oF = Math.min(HF + 1, jF.length - 1),
          WF = jF[oF].timeMs - jF[HF].timeMs;
        return pF.index = HF, pF.toIndex = oF, pF.segmentMs = WF, pF.u = WF > 0 ? (0, vF.n)((FF - jF[HF].timeMs) / WF, jF[HF].easing) : 1, pF.curved = this.smooth && WF > 0, pF.beforeIndex = this.prevNodes[HF], pF.afterIndex = this.nextNodes[oF], pF.beforeMs = this.prevGaps[HF], pF.afterMs = this.nextGaps[oF], pF
      }
      samplePosition(FF, jF) {
        const {
          fromTangent: pF,
          toTangent: HF,
          curved: oF
        } = FF, vF = this.nodes[FF.index].position, WF = this.nodes[FF.toIndex].position;
        bF(this.velocities[FF.index], vF, WF, FF.segmentMs, oF, pF), bF(this.velocities[FF.toIndex], vF, WF, FF.segmentMs, oF, HF);
        const tF = FF.u;
        for (let KF = 0; KF < 3; KF++) jF[KF] = oF ? RF(vF[KF], pF[KF], WF[KF], HF[KF], tF) : vF[KF] + (WF[KF] - vF[KF]) * tF
      }
      fovAt(FF, jF) {
        var pF;
        return null !== (pF = this.nodes[FF].keyframe.fov) && void 0 !== pF ? pF : jF
      }
      neighbour(FF, jF) {
        const pF = this.nodes.length - 1,
          HF = FF + jF;
        return HF >= 0 && HF <= pF ? HF : this.loopMs <= 0 || pF < 2 ? -1 : HF < 0 ? pF - 1 : 1
      }
      gapMs(FF, jF) {
        const pF = this.nodes.length - 1;
        if (1 === jF) {
          const jF = FF === pF ? 0 : FF;
          return this.nodes[jF + 1].timeMs - this.nodes[jF].timeMs
        }
        const HF = 0 === FF ? pF : FF;
        return this.nodes[HF].timeMs - this.nodes[HF - 1].timeMs
      }
    }

    function LF(FF, jF, pF) {
      return null !== pF && Number.isFinite(pF) ? (FF.set(jF, pF), pF) : FF.get(jF)
    }
    class xF {
      constructor(FF) {
        this.fq = FF, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = jF => FF.getEntityPosition(jF), this.readAimPoint = jF => FF.getEntityAimPoint(jF)
      }
      aimPoint(FF) {
        return "string" !== typeof FF ? (0, KF.n)(FF, 3) ? FF : null : this.resolve(FF, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(FF) {
        const jF = "string" === typeof FF ? this.fq.getEntityAimPoint(FF) : FF;
        return jF && (0, KF.n)(jF, 3) ? jF : null
      }
      feetPosition(FF) {
        return this.resolve(FF, this.readFeet, this.lastFeet)
      }
      heading(FF) {
        const jF = LF(this.lastHeadings, FF, this.fq.getEntityHeading(FF));
        return void 0 !== jF ? jF : FF === this.fq.localPlayerId ? 0 : this.heading(this.fq.localPlayerId)
      }
      pitch(FF) {
        var jF;
        return null !== (jF = LF(this.lastPitches, FF, this.fq.getEntityPitch(FF))) && void 0 !== jF ? jF : 0
      }
      lookHeading(FF) {
        var jF;
        return null !== (jF = LF(this.lastLookHeadings, FF, this.fq.getEntityLookHeading(FF))) && void 0 !== jF ? jF : this.heading(FF)
      }
      resolve(FF, jF, pF) {
        const HF = jF(FF);
        let oF = pF.get(FF);
        return HF && (0, KF.n)(HF, 3) ? (oF || (oF = [0, 0, 0], pF.set(FF, oF)), oF[0] = HF[0], oF[1] = HF[1], oF[2] = HF[2], oF) : oF || (FF === this.fq.localPlayerId ? null : this.resolve(this.fq.localPlayerId, jF, pF))
      }
    }
    const fF = 20 * Math.PI / 180,
      aF = Math.cos(fF);
    class VF {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(FF, jF, pF, HF) {
        this.advance(HF);
        const oF = this.slice;
        FF < jF && (FF < this.nearest[oF] || !this.holdsAlong(oF, pF)) && (this.nearest[oF] = FF, this.nearestDir.set(pF, 3 * oF));
        let vF = Math.min(FF, jF);
        for (let KF = 0; KF < 8; KF++) this.nearest[KF] < vF && this.holdsAlong(KF, pF) && (vF = this.nearest[KF]);
        const WF = this.distance,
          tF = WF < 0 || vF <= WF ? vF : vF + (WF - vF) * Math.exp(-HF / 150);
        return jF - tF < .001 ? (this.reset(), jF) : (this.distance = tF, tF)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      wT(FF) {
        this.distance = FF.distance, this.nearest.set(FF.nearest), this.nearestDir.set(FF.nearestDir), this.slice = FF.slice, this.sliceLeftMs = FF.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(FF, jF) {
        const pF = 3 * FF;
        return jF[0] * this.nearestDir[pF] + jF[1] * this.nearestDir[pF + 1] + jF[2] * this.nearestDir[pF + 2] >= aF
      }
      advance(FF) {
        if (FF >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= FF; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function EF(FF) {
      return {
        heading: FF.heading,
        pitch: FF.pitch
      }
    }

    function dF(FF, jF) {
      Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) || (0, oF.k)(jF, FF)
    }

    function nF(FF, jF, pF, HF, vF) {
      if (jF) return void(0, oF.l)(jF, vF);
      const WF = HF.aimPoint(pF);
      WF && (0, oF.u)(FF, WF, vF)
    }
    class BF {
      constructor(FF, jF, pF, HF) {
        this.settings = FF, this.fq = jF, this.targets = pF, this.base = void 0, this.base = EF(HF)
      }
      update(FF, jF, pF) {
        var HF;
        const oF = this.settings;
        (0, KF.g)(oF.position, pF.position), nF(oF.position, oF.lookDirection, null !== (HF = oF.lookAt) && void 0 !== HF ? HF : this.fq.localPlayerId, this.targets, this.base), jF.apply(this.base, pF), pF.fov = iF(oF, this.fq)
      }
      continueFrom(FF) {
        FF instanceof BF && (0, oF.k)(FF.base, this.base)
      }
      reset(FF) {
        dF(this.base, FF)
      }
    }
    class AF {
      constructor(FF, jF, pF, HF) {
        this.settings = FF, this.fq = jF, this.targets = pF, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.aZ = [0, 0, 0], this.started = !1, this.pull = new VF, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = EF(HF), this.goal = [...HF.position]
      }
      update(FF, jF, pF) {
        var HF, vF;
        const WF = this.settings,
          tF = null !== (HF = WF.target) && void 0 !== HF ? HF : this.fq.localPlayerId,
          zF = this.targets.feetPosition(tF),
          CF = "eye" === WF.anchor;
        let qF = !1;
        var gF;
        zF && (qF = this.foundFeet && hF(this.lastFeet, zF) > 32 + .1 * FF, (0, KF.g)(zF, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (gF = CF ? this.targets.aimPoint(tF) : null) && void 0 !== gF ? gF : zF, tF));
        const sF = null !== (vF = WF.smoothMs) && void 0 !== vF ? vF : 0;
        !this.started || sF < 1 || qF ? ((0, KF.g)(this.goal, this.smoothed), this.aZ.fill(0), this.started = !0) : lF(this.smoothed, this.aZ, this.goal, sF, FF), qF && this.pull.reset(), (0, KF.g)(this.smoothed, pF.position);
        const ZF = !0 === WF.avoidTerrain ? this.pullIn(tF, FF, pF) : 1;
        let yF = this.goal;
        if ("target" === WF.offsetSpace) yF = pF.position;
        else if (ZF < 1) {
          yF = this.aimOrigin;
          for (let FF = 0; FF < 3; FF++) yF[FF] = pF.position[FF] + (this.goal[FF] - this.smoothed[FF]) * ZF
        }
        if (CF && !WF.lookDirection && void 0 === WF.lookAt) {
          const jF = this.targets.lookHeading(tF),
            pF = this.targets.pitch(tF),
            HF = 1 - Math.exp(-FF / 50),
            vF = (0, oF.w)(this.eyeHeading + (0, oF.y)(this.eyeHeading, jF) * HF),
            WF = this.eyePitch + (pF - this.eyePitch) * HF,
            KF = tF !== this.fq.localPlayerId && Number.isFinite(vF) && Number.isFinite(WF) && !qF;
          this.eyeHeading = KF ? vF : (0, oF.w)(jF), this.eyePitch = KF ? WF : pF, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var JF;
          this.eyeHeading = NaN, this.eyePitch = NaN, nF(yF, WF.lookDirection, null !== (JF = WF.lookAt) && void 0 !== JF ? JF : tF, this.targets, this.base)
        }
        jF.apply(this.base, pF), pF.fov = iF(WF, this.fq)
      }
      continueFrom(FF) {
        FF instanceof AF && (0, HF.o)(FF.settings.target, this.settings.target) && ((0, oF.k)(FF.base, this.base), (0, KF.g)(FF.goal, this.goal), (0, KF.g)(FF.lastFeet, this.lastFeet), this.foundFeet = FF.foundFeet, (0, KF.g)(FF.smoothed, this.smoothed), (0, KF.g)(FF.aZ, this.aZ), this.started = FF.started, this.eyeHeading = FF.eyeHeading, this.eyePitch = FF.eyePitch, !0 === FF.settings.avoidTerrain && this.pull.wT(FF.pull))
      }
      reset(FF) {
        dF(this.base, FF), this.aZ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(FF, jF, pF) {
        const HF = this.targets.aimPoint(FF),
          oF = pF.position,
          vF = HF ? hF(HF, oF) : NaN;
        if (!HF || !(vF > 0)) return this.pull.reset(), 1;
        const WF = this.toCamera;
        for (let KF = 0; KF < 3; KF++) WF[KF] = (oF[KF] - HF[KF]) / vF;
        const tF = this.pull.update(function(FF, jF, pF, HF) {
          const oF = FF.raycastTerrain(jF, pF, HF);
          return null !== oF && Number.isFinite(oF) ? Math.min(HF, Math.max(0, oF - .2)) : HF
        }(this.fq, HF, WF, vF), vF, WF, jF);
        if (tF >= vF) return 1;
        for (let KF = 0; KF < 3; KF++) oF[KF] = HF[KF] + WF[KF] * tF;
        return tF / vF
      }
      placeGoal(FF, jF) {
        const pF = this.settings.offset;
        let HF = pF[0],
          oF = pF[2];
        if ("target" === this.settings.offsetSpace) {
          const FF = this.targets.heading(jF),
            vF = Math.cos(FF),
            WF = Math.sin(FF);
          HF = pF[0] * vF + pF[2] * WF, oF = -pF[0] * WF + pF[2] * vF
        }
        this.goal[0] = FF[0] + HF, this.goal[1] = FF[1] + pF[1], this.goal[2] = FF[2] + oF
      }
    }
    class UF {
      constructor(FF, jF, pF, HF) {
        var oF, vF;
        this.settings = FF, this.fq = jF, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = FF.keyframes.length > 0 ? new TF(FF.keyframes, null === (oF = FF.smooth) || void 0 === oF || oF, null !== (vF = FF.loop) && void 0 !== vF && vF) : null, this.base = (0, KF.d)(HF, (0, KF.h)()), this.resolveTarget = FF => pF.aimPoint(FF)
      }
      update(FF, jF, pF) {
        this.elapsedMs += FF;
        const HF = iF(this.settings, this.fq);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, HF, this.base) : this.base.fov = HF, (0, KF.g)(this.base.position, pF.position), pF.fov = this.base.fov, jF.apply(this.base, pF)
      }
      continueFrom(FF) {
        FF instanceof UF && (0, HF.o)(FF.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = FF.elapsedMs, (0, KF.d)(FF.base, this.base))
      }
      reset(FF) {
        dF(this.base, FF), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function eF(FF, jF) {
      return (0, HF.s)(FF, jF)
    }
    class GF {
      constructor(FF, jF, pF) {
        var HF;
        this.settings = FF, this.fq = jF, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const oF = null !== pF && pF.settings.mode === FF.mode,
          vF = oF ? pF.pose : jF.getDefaultPose();
        this.pose = (0, KF.d)(vF, (0, KF.h)()), this.lastGoodPose = (0, KF.d)(oF ? pF.lastGoodPose : vF, (0, KF.h)()), this.look = new ZF(FF.playerLook), this.targets = null !== (HF = null === pF || void 0 === pF ? void 0 : pF.targets) && void 0 !== HF ? HF : new xF(jF);
        const WF = (0, KF.d)(vF, (0, KF.h)());
        oF && pF.look.unapply(WF, WF), this.mode = function(FF, jF, pF, HF) {
          switch (FF.mode) {
            case "fixed":
              return new BF(FF, jF, pF, HF);
            case "follow":
              return new AF(FF, jF, pF, HF);
            case "path":
              return new UF(FF, jF, pF, HF);
            case "frame":
              return new sF(FF, jF, pF, HF)
          }
        }(FF, jF, this.targets, WF), oF && (this.look.continueFrom(pF.look), this.mode.continueFrom(pF.mode))
      }
      update(FF, jF) {
        return this.look.update(FF, jF), this.mode.update(FF, this.look, this.pose), (0, KF.j)(this.pose) ? (0, KF.d)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, KF.d)(this.lastGoodPose, this.pose), this.mode.reset((0, KF.j)(this.lastGoodPose) ? this.lastGoodPose : this.fq.getDefaultPose())), this.pose
      }
    }

    function SF(FF) {
      return [0, 0, FF[2], FF[3]]
    }
    class wF {
      constructor(FF) {
        this.fq = FF, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new tF, this.shot = null, this.blend = null, this.mixed = (0, KF.h)(), this.output = (0, KF.h)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(FF) {
        const jF = (0, zF.b)(FF);
        if ((0, HF.o)(jF, this.pending ? this.pending.settings : this.settings)) return;
        const pF = eF(this.settings, jF);
        if (void 0 !== jF.transition && !pF) return this.pending = {
          settings: jF,
          shot: "default" === jF.mode ? null : new GF(jF, this.fq, null)
        }, void this.fade.fadeOut(jF.transition);
        const oF = null !== this.pending;
        this.pending = null, !oF && pF || this.fade.fadeIn(HF.l.minTransitionFadeMs), this.show(jF, !1)
      }
      show(FF, jF) {
        var pF, oF;
        if ((0, HF.o)(FF, this.settings)) return;
        const WF = !jF && eF(this.settings, FF);
        this.settings = FF;
        const tF = null !== this.blend && this.blend.elapsedMs > 0,
          zF = (0, KF.d)(this.hasOutput ? this.output : this.fq.getDefaultPose(), (0, KF.h)());
        if (this.shot = "default" === FF.mode ? null : new GF(FF, this.fq, jF ? null : this.shot), WF) return;
        const CF = jF || !this.shot && !this.hasOutput ? 0 : null !== (pF = FF.blendInMs) && void 0 !== pF ? pF : 0;
        if (CF <= 0) return void(this.blend = null);
        const qF = (0, vF.o)(null !== (oF = FF.blendEasing) && void 0 !== oF ? oF : "easeInOut");
        this.blend = {
          from: zF,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: CF,
          easing: tF ? SF(qF) : qF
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
      update(FF, jF) {
        const pF = Number.isFinite(FF) && FF > 0 ? FF : 0;
        if (this.fade.advance(pF) && null !== this.pending) {
          const {
            settings: FF
          } = this.pending;
          this.pending = null, this.show(FF, !0)
        }
        this.loadingPositions.length = 0;
        const HF = this.pending;
        if (null !== HF && void 0 !== HF && HF.shot) {
          const FF = "path" === HF.settings.mode ? 0 : pF;
          this.noteLoadingPosition(HF.shot.update(FF, KF.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const WF = this.shot ? this.shot.update(pF, jF) : this.fq.getDefaultPose();
        this.shot && this.noteLoadingPosition(WF.position);
        const tF = this.blend;
        if (!tF) return this.writeOutput(WF);
        tF.elapsedMs += pF;
        const zF = Math.min(1, tF.elapsedMs / tF.durationMs);
        if (tF.headingDelta = Number.isFinite(tF.headingDelta) ? (0, oF.z)(tF.headingDelta, WF.heading - tF.from.heading) : (0, oF.y)(tF.from.heading, WF.heading), (0, KF.r)(tF.from, WF, tF.headingDelta, (0, vF.n)(zF, tF.easing), this.mixed), zF >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else tF.fromScripted && this.noteLoadingPosition(tF.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(FF) {
        if (FF.every(Number.isFinite)) {
          const jF = this.loadingPositions;
          jF.push((0, KF.g)(FF, this.loadingSlots[jF.length]))
        }
      }
      writeOutput(FF) {
        const jF = this.output;
        (0, KF.j)(FF) ? (0, KF.d)(FF, jF) : this.hasOutput || (0, KF.d)(this.fq.getDefaultPose(), jF), jF.pitch = (0, oF.h)(jF.pitch);
        const pF = this.fq.getDefaultFov(),
          vF = Number.isFinite(pF) && pF > 0 && pF < 180,
          WF = vF ? Math.min(HF.l.minFov, pF) : HF.l.minFov,
          tF = vF ? Math.max(HF.l.maxFov, pF) : HF.l.maxFov;
        return jF.fov = Number.isFinite(jF.fov) ? Math.min(tF, Math.max(WF, jF.fov)) : tF, this.hasOutput = !0, jF
      }
    }
  },
  41599: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      d: () => tF,
      g: () => WF,
      h: () => vF,
      j: () => zF,
      n: () => KF,
      r: () => CF
    });
    var HF = pF(39044);
    const oF = {
      lV: 0,
      sV: 0
    };

    function vF() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function WF(FF, jF) {
      return jF[0] = FF[0], jF[1] = FF[1], jF[2] = FF[2], jF
    }

    function tF(FF, jF) {
      return WF(FF.position, jF.position), jF.heading = FF.heading, jF.pitch = FF.pitch, jF.fov = FF.fov, jF
    }

    function KF(FF, jF) {
      return Array.isArray(FF) && FF.length === jF && FF.every(Number.isFinite)
    }

    function zF(FF) {
      return KF(FF.position, 3) && Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) && Number.isFinite(FF.fov)
    }

    function CF(FF, jF, pF, oF, vF) {
      for (let HF = 0; HF < 3; HF++) vF.position[HF] = FF.position[HF] + (jF.position[HF] - FF.position[HF]) * oF;
      return vF.heading = (0, HF.w)(FF.heading + pF * oF), vF.pitch = FF.pitch + (jF.pitch - FF.pitch) * oF, vF.fov = FF.fov + (jF.fov - FF.fov) * oF, vF
    }
  },
  41610: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => YF,
      c: () => iF
    });
    var HF = pF(41608),
      oF = pF(41599);
    const vF = HF.h,
      WF = HF.m,
      tF = HF.i;

    function KF(FF, jF, pF, HF) {
      return Number.isFinite(FF) ? Math.min(pF, Math.max(jF, FF)) : HF
    }

    function zF(FF, jF, pF) {
      return void 0 !== FF && Number.isFinite(FF) ? Math.min(pF, Math.max(jF, FF)) : void 0
    }

    function CF(FF) {
      const jF = HF.l.maxCoordinate;
      return [Math.min(jF, Math.max(-jF, FF[0])), Math.min(jF, Math.max(-jF, FF[1])), Math.min(jF, Math.max(-jF, FF[2]))]
    }

    function qF(FF) {
      return "string" === typeof FF ? FF : (0, oF.n)(FF, 3) ? CF(FF) : void 0
    }
    const gF = new RegExp(HF.n);

    function iF(FF) {
      return "string" === typeof FF && gF.test(FF)
    }

    function lF(FF) {
      const jF = [];
      if (!Array.isArray(FF)) return jF;
      for (const pF of FF.slice(0, HF.l.maxFrameTargets)) {
        const FF = qF(pF);
        void 0 === FF || "string" === typeof FF && !iF(FF) || jF.push(FF)
      }
      return jF
    }

    function sF(FF) {
      if (!(0, oF.n)(FF, 3)) return;
      const jF = Math.max(Math.abs(FF[0]), Math.abs(FF[1]), Math.abs(FF[2])),
        pF = Math.hypot(FF[0] / jF, FF[1] / jF, FF[2] / jF);
      return 0 === jF || jF * pF < HF.l.minDirectionLength ? void 0 : [FF[0] / jF / pF, FF[1] / jF / pF, FF[2] / jF / pF]
    }

    function ZF(FF) {
      if (void 0 !== FF) return "string" === typeof FF ? vF.includes(FF) ? FF : void 0 : (0, oF.n)(FF, 4) ? [KF(FF[0], 0, 1, 0), KF(FF[1], HF.l.minEasingY, HF.l.maxEasingY, 0), KF(FF[2], 0, 1, 1), KF(FF[3], HF.l.minEasingY, HF.l.maxEasingY, 1)] : "linear"
    }

    function yF(FF) {
      if (FF) return {
        maxYaw: KF(FF.maxYaw, 0, HF.l.maxPlayerLook, 0),
        maxPitch: KF(FF.maxPitch, 0, HF.l.maxPlayerLook, 0),
        returnMs: zF(FF.returnMs, 0, HF.l.maxReturnMs)
      }
    }
    const JF = new RegExp(HF.b);

    function RF(FF) {
      var jF;
      if ("object" !== typeof FF || null === FF) return;
      const pF = HF.l.maxTransitionMs,
        oF = HF.l.minTransitionFadeMs;
      return {
        colour: "string" === typeof FF.colour && JF.test(FF.colour) ? FF.colour : HF.f,
        outMs: KF(FF.outMs, oF, pF, oF),
        holdMs: KF(null !== (jF = FF.holdMs) && void 0 !== jF ? jF : 0, 0, pF, 0),
        inMs: KF(FF.inMs, oF, pF, oF)
      }
    }

    function DF(FF) {
      return !0 === FF || void 0
    }

    function hF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const jF = FF.lookAt;
      return Number.isFinite(FF.timeMs) && (0, oF.n)(FF.position, 3) && (void 0 === jF || "string" === typeof jF || (0, oF.n)(jF, 3))
    }

    function bF(FF) {
      return {
        ...FF,
        timeMs: KF(FF.timeMs, 0, HF.l.maxPathMs, 0),
        position: CF(FF.position),
        lookAt: qF(FF.lookAt),
        lookDirection: sF(FF.lookDirection),
        fov: zF(FF.fov, HF.l.minFov, HF.l.maxFov),
        easing: ZF(FF.easing)
      }
    }

    function OF(FF) {
      const jF = [];
      if (!Array.isArray(FF)) return jF;
      for (const pF of FF.slice(0, HF.l.maxKeyframes)) {
        if (!hF(pF)) continue;
        const FF = bF(pF);
        (0 === jF.length || FF.timeMs > jF[jF.length - 1].timeMs) && jF.push(FF)
      }
      return jF
    }

    function YF(FF) {
      if ("object" !== typeof FF || null === FF) return {
        mode: "default"
      };
      const jF = {
          blendInMs: zF(FF.blendInMs, 0, HF.l.maxBlendInMs),
          blendEasing: ZF(FF.blendEasing),
          transition: RF(FF.transition),
          letterbox: DF(FF.letterbox),
          hideHud: DF(FF.hideHud)
        },
        pF = {
          mode: "default",
          ...jF
        };
      if ("default" === FF.mode || "fixed" === FF.mode && !(0, oF.n)(FF.position, 3)) return pF;
      const vF = {
        ...jF,
        fov: zF(FF.fov, HF.l.minFov, HF.l.maxFov),
        playerFacing: (gF = FF.playerFacing, WF.includes(gF) ? gF : void 0),
        playerLook: yF(FF.playerLook)
      };
      var gF, iF, JF;
      switch (FF.mode) {
        case "fixed":
          return {
            ...FF, ...vF, position: CF(FF.position), lookAt: qF(FF.lookAt), lookDirection: sF(FF.lookDirection)
          };
        case "follow":
          return {
            ...FF, ...vF, target: "string" === typeof FF.target ? FF.target : void 0, anchor: (JF = FF.anchor, tF.includes(JF) ? JF : void 0), lookAt: qF(FF.lookAt), offset: (iF = FF.offset, Array.isArray(iF) ? [KF(iF[0], -HF.l.maxOffset, HF.l.maxOffset, 0), KF(iF[1], -HF.l.maxOffset, HF.l.maxOffset, 0), KF(iF[2], -HF.l.maxOffset, HF.l.maxOffset, 0)] : [0, 0, 0]), lookDirection: sF(FF.lookDirection), smoothMs: zF(FF.smoothMs, 0, HF.l.maxSmoothMs)
          };
        case "path":
          return {
            ...FF, ...vF, keyframes: OF(FF.keyframes)
          };
        case "frame":
          return {
            ...FF, ...vF, targets: lF(FF.targets), viewHeading: zF(FF.viewHeading, -HF.l.maxFrameHeading, HF.l.maxFrameHeading), viewElevation: zF(FF.viewElevation, 0, HF.l.maxFrameElevation), padding: zF(FF.padding, 0, HF.l.maxFrameDistance), closestDistance: zF(FF.closestDistance, 0, HF.l.maxFrameDistance), furthestDistance: zF(FF.furthestDistance, 0, HF.l.maxFrameDistance), smoothMs: zF(FF.smoothMs, 0, HF.l.maxSmoothMs)
          };
        default:
          return pF
      }
    }
  },
  41630: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    const HF = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41533: (FF, jF, pF) => {
    function HF(FF, jF) {
      return jF.set(FF), jF
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41525: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(3615),
      oF = pF.n(HF);
    const vF = [1, 1, 1];

    function WF(FF) {
      if (!FF) return [...vF];
      try {
        const [jF, pF, HF] = oF()(FF).rgb().array();
        return [jF / 255, pF / 255, HF / 255]
      } catch (jF) {
        return console.warn(`Invalid groundArrowPath colour "${FF}":`, jF), [...vF]
      }
    }
  },
  41624: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => zF,
      j: () => KF
    });
    var HF = pF(284),
      oF = pF(4223);
    const vF = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      WF = 512;

    function tF(FF) {
      var jF;
      const pF = Math.min(screen.width, screen.height) * (null !== (jF = (0, HF.c)()) && void 0 !== jF ? jF : (0, oF.o)());
      return Math.max(window.innerHeight * (0, oF.o)(), pF) / (0, oF.s)(FF)
    }

    function KF(FF, jF, pF) {
      return jF / (2 * Math.tan(pF / 2)) > WF ? FF : zF(FF)
    }

    function zF(FF) {
      return FF.map((FF => FF.replace(vF, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41367: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      d: () => tF,
      f: () => KF
    });
    const HF = "waterEnter",
      oF = "waterDive",
      vF = "waterSwim",
      WF = "waterUnder",
      tF = [HF, oF, vF, WF];
    class KF {
      constructor(FF) {
        this.host = FF, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      Mq(FF) {
        const jF = FF.eligible && FF.bodyInWater,
          pF = FF.eligible && FF.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = jF, this.outSinceMs = jF ? 1 / 0 : -1 / 0), jF !== this.bodyIn && (this.bodyIn = jF, jF ? this.enter(FF) : this.outSinceMs = FF.nowMs), jF && !FF.onGround && FF.hspeed >= 1 && FF.gt > 0 && (this.swum += FF.gt, this.swum >= 3 && (this.swum = 0, this.host.play(vF, .1, .9 + .2 * this.host.random()))), this.eye(pF, jF, FF.nowMs), this.prevHspeed = Number.isFinite(FF.hspeed) ? FF.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(FF) {
        const jF = FF.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, jF >= 1e3 && (this.swum = 0), FF.jumped || jF < 1e3 || FF.nowMs - this.lastSplashMs < 1e3) return;
        const pF = Math.min(.5 * Math.max(FF.hspeed, this.prevHspeed), 14),
          vF = Math.max(-Math.min(FF.vy, FF.prevVy), pF);
        if (!(vF >= 2)) return;
        this.lastSplashMs = FF.nowMs;
        const WF = this.host.random();
        vF >= 15 ? this.host.play(oF, .35 + .25 * Math.min(1, (vF - 15) / 9), .92 + .08 * WF) : this.host.play(HF, .1 + (vF - 2) / 13 * .3, .95 + .15 * WF)
      }
      eye(FF, jF, pF) {
        if (FF) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = pF), !(pF - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(WF), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = pF), void(pF - this.eyeOutSinceMs >= (jF ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = pF));
          this.looping && pF - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41522: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(182);

    function oF(FF, jF, pF, oF, vF, WF, tF, KF, zF, CF, qF) {
      const gF = HF.i.Jq,
        iF = vF - pF;
      let lF = iF * (WF - oF);
      CF.fill(0, 0, lF);
      for (let HF = Math.floor((KF - 1) / gF);
        (HF + 1) * gF > tF; HF--) {
        const sF = HF * gF;
        for (let ZF = Math.floor(pF / gF); ZF * gF < vF; ZF++) {
          const yF = ZF * gF,
            JF = Math.max(pF - yF, 0),
            RF = Math.min(vF - yF, gF);
          for (let vF = Math.floor(oF / gF); vF * gF < WF; vF++) {
            const DF = FF(ZF, HF, vF);
            if (!DF) continue;
            const hF = vF * gF,
              bF = Math.max(oF - hF, 0),
              OF = Math.min(WF - hF, gF),
              YF = DF.Hl,
              XF = DF.Fi,
              QF = XF.data;
            for (let FF = Math.min(KF - 1 - sF, gF - 1); FF >= Math.max(tF - sF, 0); FF--) {
              const HF = YF[FF],
                vF = HF === jF;
              if (vF || 0 !== zF[HF]) {
                for (let jF = JF; jF < RF; jF++)
                  for (let WF = bF; WF < OF; WF++) {
                    const tF = (hF + WF - oF) * iF + yF + jF - pF;
                    if (0 !== CF[tF]) continue;
                    const KF = vF ? QF[XF.index(jF, FF, WF)] : HF;
                    0 !== zF[KF] && (CF[tF] = KF, qF[tF] = sF + FF, lF--)
                  }
                if (0 === lF) return
              }
            }
          }
        }
      }
    }
  },
  35786: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      h: () => tF,
      l: () => WF,
      n: () => oF,
      p: () => HF
    });
    const HF = {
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
      oF = "/textures/dayNight/sun.png",
      vF = "/textures/dayNight/moon.png",
      WF = "/textures/dayNight/stars",
      tF = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41608: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      f: () => gF,
      h: () => HF,
      i: () => oF,
      l: () => zF,
      m: () => vF,
      n: () => CF,
      o: () => KF,
      s: () => tF
    });
    const HF = ["linear", "easeIn", "easeOut", "easeInOut"],
      oF = ["feet", "eye"],
      vF = ["movement", "camera", "cursor"],
      WF = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function tF(FF, jF) {
      return KF(FF, jF, WF)
    }

    function KF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (FF === jF || Number.isNaN(FF) && Number.isNaN(jF)) return !0;
      if ("object" !== typeof FF || "object" !== typeof jF || null === FF || null === jF || Array.isArray(FF) !== Array.isArray(jF)) return !1;
      const HF = FF,
        oF = jF;
      for (const vF of new Set([...Object.keys(HF), ...Object.keys(oF)]))
        if (!pF.includes(vF) && !KF(HF[vF], oF[vF])) return !1;
      return !0
    }
    const zF = {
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
      CF = "^-[1-9][0-9]*$",
      qF = "^#[0-9a-fA-F]{6}$",
      gF = "#000000"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);