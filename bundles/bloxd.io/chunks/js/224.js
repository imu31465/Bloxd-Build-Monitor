export const id = 224;
export const ids = [224];
export const modules = {
  41008: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      g: () => sr
    });
    const pr = new Map;

    function sr(rr, Lr) {
      pr.set(rr, Lr)
    }

    function Kr(rr) {
      return rr ? pr.get(rr) : void 0
    }
  },
  42194: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(40453);

    function sr(rr, Lr, tr) {
      var sr, Kr, Cr, br, kr, Sr, Rr;
      const Nr = (0, pr.e)(rr, Lr, tr[0], tr[1], tr[2]),
        yr = Nr ? null !== (sr = Nr.textCell) && void 0 !== sr ? sr : Nr.rect.anchor : tr,
        qr = Lr(yr[0], yr[1], yr[2]);
      return {
        pos: [tr[0], tr[1], tr[2]],
        noticeboardSpan: Nr && {
          width: Nr.rect.width,
          height: Nr.rect.height
        },
        text: null !== (Kr = null === qr || void 0 === qr || null === (Cr = qr.persisted) || void 0 === Cr || null === (br = Cr.shared) || void 0 === br ? void 0 : br.text) && void 0 !== Kr ? Kr : "",
        textSize: null !== (kr = null === qr || void 0 === qr || null === (Sr = qr.persisted) || void 0 === Sr || null === (Rr = Sr.shared) || void 0 === Rr ? void 0 : Rr.textSize) && void 0 !== kr ? kr : null
      }
    }
  },
  40787: (rr, Lr, tr) => {
    function pr(rr) {
      switch (rr.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    tr.d(Lr, {
      d: () => sr,
      f: () => Kr,
      j: () => pr
    });
    const sr = 4,
      Kr = 3
  },
  41538: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr
    });
    var pr = tr(388);
    const sr = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Kr {
      constructor(rr) {
        this.importGame = rr, this.loads = new Map, this.loaded = new Map
      }
      load(rr) {
        const Lr = (0, pr.ic)(rr);
        if (!sr.has(Lr)) return Promise.resolve(void 0);
        let tr = this.loads.get(Lr);
        return tr || (tr = this.importGame(Lr).then((rr => {
          const tr = rr.default;
          if ("function" !== typeof tr) throw new Error(`${Lr}'s client code has no default-exported factory`);
          return this.loaded.set(Lr, tr), tr
        })).catch((rr => {
          throw this.loads.delete(Lr), rr
        })), this.loads.set(Lr, tr)), tr
      }
      loadedFactory(rr) {
        const Lr = (0, pr.ic)(rr);
        if (!sr.has(Lr)) return;
        const tr = this.loaded.get(Lr);
        if (!tr) throw new Error(`${Lr}'s client code started before it loaded`);
        return tr
      }
    }
  },
  41533: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Object.values({
        ...rr,
        ...Lr
      }).filter((rr => null !== rr))
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  42197: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(10747),
      sr = tr(35955),
      Kr = tr(4846);

    function Cr(rr) {
      if (rr === pr.e) return 0;
      const Lr = (0, Kr.c)(rr);
      if (void 0 !== Lr && Lr <= sr.MAX_BLOCK_ID) return Lr;
      const tr = (0, Kr.c)(rr.split("|")[0]);
      if (void 0 !== tr && tr <= sr.MAX_BLOCK_ID && (0, sr.rootMetaDescOf)(tr) === rr) return tr;
      throw new Error(`Invalid block name. You sent ${rr}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41584: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(26);
    class sr {
      constructor(rr) {
        this.screen = rr, this.hidesHud = !1
      }
      show(rr, Lr) {
        this.screen.setFade(rr.colour, rr.alpha), this.screen.setLetterbox(!0 === Lr.letterbox, rr.alpha < 1), this.setHudHidden(!0 === Lr.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(rr) {
        this.hidesHud !== rr && (this.hidesHud = rr, pr.d.set({
          isUiHiddenByCamera: rr
        }))
      }
    }
  },
  41580: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      c: () => sr
    });
    var pr = tr(38897);

    function sr(rr) {
      var Lr;
      const tr = "default" === rr.mode ? "movement" : null !== (Lr = rr.playerFacing) && void 0 !== Lr ? Lr : "movement";
      return "cursor" === tr ? {
        facing: tr,
        mouseTurns: null
      } : {
        facing: tr,
        mouseTurns: "default" !== rr.mode && void 0 !== rr.playerLook ? "look" : "view"
      }
    }

    function Kr(rr, Lr, tr, sr, Kr, Cr) {
      return Cr.oW = 0, Cr.OW = 0, Cr.pointedAt = void 0, void 0 !== sr ? Kr ? (Cr.pointedAt = sr, rr) : (0, pr.E)(sr.heading) : Kr ? (Cr.oW = Lr, Cr.OW = tr, rr) : (0, pr.E)(rr + Lr)
    }
  },
  41556: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => hr
    });
    var pr = tr(41562),
      sr = tr(38897),
      Kr = tr(39168);

    function Cr(rr, Lr, tr, pr) {
      if (!(pr > 0)) return Lr;
      const sr = Lr > rr ? Math.min(Lr, rr + tr / pr) : Math.max(Lr, rr - tr / pr);
      return Math.abs(Lr - sr) < 1e-9 ? Lr : sr
    }
    class br {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.dW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: pr.g,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(rr) {
        !this.isGoingOut() && this.sinceTurnMs < pr.o.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: rr
        } : (this.waiting = null, this.startOut(rr))
      }
      fadeIn(rr) {
        this.isGoingOut() ? this.sinceTurnMs < pr.o.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: rr
        } : (this.waiting = null, this.startIn(rr)) : this.waiting = null
      }
      advance(rr) {
        const Lr = this.waiting;
        if (null === Lr) return this.step(rr);
        const tr = pr.o.minFadeTurnMs - this.sinceTurnMs;
        if (tr > rr) return this.step(rr);
        const sr = this.step(tr);
        return this.waiting = null, "out" === Lr.turn ? this.startOut(Lr.transition) : this.startIn(Lr.minMs), this.step(rr - tr) || sr
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(rr) {
        ("in" === this.phase || null === this.phase && this.clearMs < pr.o.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = rr.colour), this.outMs = rr.outMs, this.holdMs = rr.holdMs, this.inMs = rr.inMs
      }
      startIn(rr) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(rr, this.inMs)
      }
      step(rr) {
        const Lr = this.screen;
        this.sinceTurnMs += rr, null === this.phase && (this.clearMs += rr);
        let tr = !1,
          sr = rr;
        if ("out" === this.phase) {
          const pr = (1 - Lr.alpha) * this.outMs;
          if (Lr.alpha = Cr(Lr.alpha, 1, rr, this.outMs), Lr.alpha < 1) return !1;
          this.phase = "hold", this.dW = 0, sr = Math.max(0, rr - pr), tr = !0
        }
        let Kr = rr;
        if ("hold" === this.phase) {
          this.dW += sr;
          const rr = Math.min(this.dW - this.holdMs, this.sinceTurnMs - pr.o.minFadeTurnMs);
          if (rr < 0 || tr) return tr;
          this.phase = "in", this.sinceTurnMs = rr, Kr = rr
        }
        return "in" === this.phase && (Lr.alpha = Cr(Lr.alpha, 0, Kr, this.inMs), Lr.alpha <= 0 && (this.phase = null, this.clearMs = 0)), tr
      }
    }
    var kr = tr(41545),
      Sr = tr(41571),
      Rr = tr(2203),
      Nr = tr(38810);

    function yr(rr, Lr) {
      for (let tr = 0; tr < Lr.length; tr++) Lr[tr] = rr[tr]
    }

    function qr(rr, Lr) {
      var tr;
      return null !== (tr = rr.fov) && void 0 !== tr ? tr : Lr.getDefaultFov()
    }

    function Br(rr, Lr, tr, pr, sr) {
      const Kr = 2 / pr,
        Cr = Math.exp(-Kr * sr);
      for (let br = 0; br < rr.length; br++) {
        const pr = rr[br] - tr[br],
          kr = (Lr[br] + Kr * pr) * sr;
        rr[br] = tr[br] + (pr + kr) * Cr, Lr[br] = (Lr[br] - Kr * kr) * Cr
      }
    }
    class ar {
      constructor(rr, Lr, tr, pr) {
        var Kr, Cr, br, kr, Sr;
        this.settings = rr, this.hN = Lr, this.targets = tr, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.De = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, sr.E)((0, Rr.n)(null !== (Kr = rr.viewHeading) && void 0 !== Kr ? Kr : 0)),
          pitch: (0, sr.l)((0, Rr.n)(null !== (Cr = rr.viewElevation) && void 0 !== Cr ? Cr : 45))
        }, this.closestDistance = null !== (br = rr.closestDistance) && void 0 !== br ? br : Math.min(6, null !== (kr = rr.furthestDistance) && void 0 !== kr ? kr : 1 / 0), this.furthestDistance = null !== (Sr = rr.furthestDistance) && void 0 !== Sr ? Sr : Math.max(64, this.closestDistance);
        const Nr = (0, sr.i)(this.base.heading, this.base.pitch, this.forward),
          yr = pr.position,
          qr = this.closestDistance;
        this.goal = [yr[0] + Nr[0] * qr, yr[1] + Nr[1] * qr, yr[2] + Nr[2] * qr, qr, this.base.heading, this.base.pitch]
      }
      update(rr, Lr, tr) {
        var pr, Kr;
        this.placeGoal(null !== (pr = this.settings.fov) && void 0 !== pr ? pr : this.hN.getBaseFov()), this.goal[4] = (0, sr.M)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Cr = null !== (Kr = this.settings.smoothMs) && void 0 !== Kr ? Kr : 400;
        !this.started || Cr < 1 ? (yr(this.goal, this.smoothed), this.De.fill(0), this.started = !0) : Br(this.smoothed, this.De, this.goal, Cr, rr), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, sr.l)(this.smoothed[5]), Lr.apply(this.angles, tr);
        const br = (0, sr.i)(tr.heading, tr.pitch, this.forward);
        for (let sr = 0; sr < 3; sr++) tr.position[sr] = this.smoothed[sr] - br[sr] * this.smoothed[3];
        tr.fov = qr(this.settings, this.hN)
      }
      continueFrom(rr) {
        rr instanceof ar && (yr(rr.goal, this.goal), yr(rr.smoothed, this.smoothed), yr(rr.De, this.De), this.framedTargets = rr.framedTargets, this.started = rr.started)
      }
      reset() {
        this.De.fill(0), this.started = !1
      }
      placeGoal(rr) {
        var Lr;
        let tr = 0;
        for (const Rr of this.settings.targets) {
          const rr = this.targets.currentAimPoint(Rr);
          rr && (0, kr.j)(rr, this.pointAt(tr++))
        }
        if (tr > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const rr = this.targets.aimPoint(this.hN.localPlayerId);
          rr && (0, kr.j)(rr, this.pointAt(tr++))
        }
        const pr = this.goal;
        if (0 === tr) return void(pr[3] = this.withinDistances(pr[3]));
        for (let kr = 0; kr < 3; kr++) {
          let rr = 1 / 0,
            Lr = -1 / 0;
          for (let pr = 0; pr < tr; pr++) rr = Math.min(rr, this.points[pr][kr]), Lr = Math.max(Lr, this.points[pr][kr]);
          pr[kr] = (rr + Lr) / 2
        }
        let sr = 0;
        for (let kr = 0; kr < tr; kr++) {
          const rr = this.points[kr];
          sr = Math.max(sr, Math.hypot(rr[0] - pr[0], rr[1] - pr[1], rr[2] - pr[2]))
        }
        const Kr = Math.tan((0, Rr.n)(rr) / 2),
          Cr = Math.atan(Kr * (!0 === this.settings.letterbox ? Nr.f : 1)),
          br = Math.atan(Kr * this.hN.getAspectRatio()),
          Sr = (sr + (null !== (Lr = this.settings.padding) && void 0 !== Lr ? Lr : 2)) / Math.sin(Math.min(Cr, br));
        pr[3] = this.withinDistances(Sr)
      }
      withinDistances(rr) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, rr))
      }
      pointAt(rr) {
        return rr === this.points.length && this.points.push([0, 0, 0]), this.points[rr]
      }
    }
    class er {
      constructor(rr) {
        this.limits = rr, this.yawOffset = 0, this.pitchOffset = 0, this.ce = 0, this.pointedAt = null
      }
      continueFrom(rr) {
        this.limits && (this.yawOffset = rr.yawOffset, this.pitchOffset = rr.pitchOffset, this.ce = rr.ce)
      }
      update(rr, Lr) {
        const tr = this.limits;
        if (!tr) return;
        const pr = Number.isFinite(Lr.oW) ? Lr.oW : 0,
          sr = Number.isFinite(Lr.OW) ? Lr.OW : 0;
        if (Lr.pointedAt) this.ce = 0, this.pointedAt = {
          heading: Lr.pointedAt.heading,
          pitch: Lr.pointedAt.pitch
        };
        else if (0 !== pr || 0 !== sr) this.ce = 0, this.yawOffset += pr, this.pitchOffset += sr;
        else {
          const Lr = Math.max(0, this.ce + rr - 200) - Math.max(0, this.ce - 200);
          if (this.ce += rr, void 0 !== tr.returnMs && Lr > 0) {
            const rr = tr.returnMs > 0 ? Math.exp(-3 * Lr / tr.returnMs) : 0;
            this.yawOffset *= rr, this.pitchOffset *= rr
          }
        }
        this.clampOffsets(tr)
      }
      clampOffsets(rr) {
        if (rr.maxYaw >= 180) this.yawOffset = (0, sr.I)(0, this.yawOffset);
        else {
          const Lr = (0, Rr.n)(rr.maxYaw);
          this.yawOffset = Math.max(-Lr, Math.min(Lr, this.yawOffset))
        }
        const Lr = (0, Rr.n)(rr.maxPitch);
        this.pitchOffset = Math.max(-Lr, Math.min(Lr, this.pitchOffset))
      }
      apply(rr, Lr) {
        this.pointedAt && this.limits && (this.yawOffset = (0, sr.I)(rr.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - rr.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const tr = (0, sr.l)(rr.pitch + this.pitchOffset);
        this.pitchOffset = tr - rr.pitch, Lr.heading = (0, sr.E)(rr.heading + this.yawOffset), Lr.pitch = tr
      }
      unapply(rr, Lr) {
        Lr.heading = (0, sr.E)(rr.heading - this.yawOffset), Lr.pitch = (0, sr.l)(rr.pitch - this.pitchOffset)
      }
    }
    const Zr = 1e-6;

    function vr(rr) {
      return Math.sqrt(rr[0] * rr[0] + rr[1] * rr[1] + rr[2] * rr[2])
    }

    function wr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr,
        Cr = Kr * sr;
      return (2 * Cr - 3 * Kr + 1) * rr + (Cr - 2 * Kr + sr) * Lr + (-2 * Cr + 3 * Kr) * tr + (Cr - Kr) * pr
    }

    function xr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr;
      return (6 * Kr - 6 * sr) * rr + (3 * Kr - 4 * sr + 1) * Lr + (-6 * Kr + 6 * sr) * tr + (3 * Kr - 2 * sr) * pr
    }

    function jr(rr, Lr) {
      const tr = Lr[0] - rr[0],
        pr = Lr[1] - rr[1],
        sr = Lr[2] - rr[2];
      return Math.sqrt(tr * tr + pr * pr + sr * sr)
    }

    function gr(rr, Lr, tr, pr, sr, Kr) {
      for (let Cr = 0; Cr < 3; Cr++) Kr[Cr] = sr ? rr[Cr] * pr : tr[Cr] - Lr[Cr];
      return sr && function(rr, Lr) {
        const tr = vr(rr);
        if (tr > Lr) {
          const pr = Lr / tr;
          rr[0] *= pr, rr[1] *= pr, rr[2] *= pr
        }
      }(Kr, 3 * jr(Lr, tr)), Kr
    }

    function cr(rr, Lr, tr, pr) {
      for (let sr = 0; sr < 3; sr++) pr[sr] = 6 * (Lr[sr] - rr[sr]) - 2 * tr[sr];
      if (vr(pr) < Zr)
        for (let sr = 0; sr < 3; sr++) pr[sr] = Lr[sr] - rr[sr];
      return pr
    }

    function lr(rr, Lr) {
      return [2 * Lr[0] - rr[0], 2 * Lr[1] - rr[1], 2 * Lr[2] - rr[2]]
    }

    function fr(rr, Lr, tr, pr, sr, Kr, Cr) {
      if (!Kr && !Cr) return 0;
      const br = Kr ? rr : 2 * Lr - tr,
        kr = Cr ? tr : 2 * Lr - rr,
        Sr = Kr ? pr : sr,
        Rr = Cr ? sr : pr,
        Nr = (Lr - br) / Sr,
        yr = (kr - Lr) / Rr;
      if (Nr * yr <= 0) return 0;
      const qr = (kr - br) / (Sr + Rr),
        Br = 3 * Math.min(Math.abs(Nr), Math.abs(yr));
      return Math.max(-Br, Math.min(Br, qr))
    }

    function ur(rr, Lr, tr, pr, sr, Kr, Cr) {
      const {
        u: br,
        segmentMs: kr
      } = rr;
      if (!rr.curved) return tr + (pr - tr) * br;
      return wr(tr, fr(Lr, tr, pr, rr.beforeMs, kr, Kr, !0) * kr, pr, fr(tr, pr, sr, kr, rr.afterMs, !0, Cr) * kr, br)
    }

    function Hr(rr) {
      return Math.abs(rr.pitch) >= sr.e
    }
    class Er {
      constructor(rr, Lr, tr, pr, sr) {
        this.nodes = rr, this.prevNodes = tr, this.nextNodes = pr, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = rr.map(((rr, tr) => this.nodeTangent(Lr, sr, tr)))
      }
      sample(rr, Lr, tr) {
        const {
          index: pr,
          toIndex: Kr,
          segmentMs: Cr,
          curved: br
        } = rr, kr = this.fromAngles, Sr = this.toAngles, Rr = this.nodeAngles(pr, tr.position, Lr, kr), Nr = this.nodeAngles(Kr, tr.position, Lr, Sr);
        if (Cr > 0 && "aim" !== Rr && "aim" !== Nr && this.liveTangent(rr, kr)) return tr.heading = (0, sr.E)(kr.heading), void(tr.pitch = kr.pitch);
        if ("none" === Rr && "none" === Nr) return;
        !br && Cr > 0 && ("tangent" === Rr && this.liveTangent(rr, kr), "tangent" === Nr && this.liveTangent(rr, Sr)), "none" === Rr ? (0, sr.p)(Sr, kr) : "none" === Nr && (0, sr.p)(kr, Sr);
        const yr = br && rr.beforeIndex >= 0 && "none" !== this.nodeAngles(rr.beforeIndex, tr.position, Lr, this.beforeAngles),
          qr = br && rr.afterIndex >= 0 && "none" !== this.nodeAngles(rr.afterIndex, tr.position, Lr, this.afterAngles),
          Br = (0, sr.M)(kr.heading, Sr.heading),
          ar = ur(rr, yr ? (0, sr.M)(kr.heading, this.beforeAngles.heading) : 0, kr.heading, Br, qr ? (0, sr.M)(Br, this.afterAngles.heading) : 0, yr, qr);
        tr.heading = (0, sr.E)(ar), tr.pitch = (0, sr.l)(ur(rr, this.beforeAngles.pitch, kr.pitch, Sr.pitch, this.afterAngles.pitch, yr, qr))
      }
      nodeAngles(rr, Lr, tr, pr) {
        const sr = this.rawNodeAngles(rr, Lr, tr, pr);
        return "none" !== sr && Hr(pr) && !this.borrowHeading(this.prevNodes[rr], Lr, tr, pr) && this.borrowHeading(this.nextNodes[rr], Lr, tr, pr), sr
      }
      borrowHeading(rr, Lr, tr, pr) {
        const sr = this.borrowedAngles;
        return !(rr < 0 || "none" === this.rawNodeAngles(rr, Lr, tr, sr) || Hr(sr)) && (pr.heading = sr.heading, !0)
      }
      rawNodeAngles(rr, Lr, tr, pr) {
        const Kr = this.nodes[rr].keyframe;
        if (Kr.lookDirection) return (0, sr.r)(Kr.lookDirection, pr), "aim";
        if (void 0 !== Kr.lookAt) {
          const rr = tr(Kr.lookAt);
          if (rr) return (0, sr.B)(Lr, rr, pr), "aim"
        }
        const Cr = this.tangents[rr];
        return Cr ? ((0, sr.p)(Cr, pr), "tangent") : "none"
      }
      liveTangent(rr, Lr) {
        const tr = this.nodes[rr.index].position,
          pr = this.nodes[rr.toIndex].position,
          Kr = this.derivative;
        for (let sr = 0; sr < 3; sr++) Kr[sr] = xr(tr[sr], rr.fromTangent[sr], pr[sr], rr.toTangent[sr], rr.u);
        return vr(Kr) > 1e-9 ? ((0, sr.r)(Kr, Lr), !0) : !(jr(tr, pr) < Zr) && ((0, sr.r)(cr(tr, pr, rr.u < .5 ? rr.toTangent : rr.fromTangent, Kr), Lr), !0)
      }
      nodeTangent(rr, Lr, tr) {
        var pr;
        const Kr = rr[tr];
        if (vr(Kr) > 1e-9) return (0, sr.r)(Kr, {
          heading: 0,
          pitch: 0
        });
        const Cr = null !== (pr = this.restDirectionTo(tr, tr + 1, rr, Lr)) && void 0 !== pr ? pr : this.restDirectionTo(tr, tr - 1, rr, Lr);
        return Cr ? (0, sr.r)(Cr, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(rr, Lr, tr, pr) {
        const sr = this.nodes[rr],
          Kr = this.nodes[Lr];
        if (!Kr || jr(sr.position, Kr.position) < Zr) return null;
        const [Cr, br] = Lr > rr ? [sr, Kr] : [Kr, sr], kr = gr(tr[Lr], Cr.position, br.position, br.timeMs - Cr.timeMs, pr, [0, 0, 0]);
        return cr(Cr.position, br.position, kr, [0, 0, 0])
      }
    }

    function Yr(rr, Lr) {
      const tr = rr.lookDirection || Lr.lookDirection ? function(rr, Lr) {
        if (!rr || !Lr) return rr === Lr;
        const tr = vr(rr),
          pr = vr(Lr);
        return Math.hypot(rr[0] / tr - Lr[0] / pr, rr[1] / tr - Lr[1] / pr, rr[2] / tr - Lr[2] / pr) < Zr
      }(rr.lookDirection, Lr.lookDirection) : (pr = rr.lookAt, sr = Lr.lookAt, "object" !== typeof pr || "object" !== typeof sr ? pr === sr : jr(pr, sr) < Zr);
      var pr, sr;
      return jr(rr.position, Lr.position) < Zr && rr.fov === Lr.fov && tr
    }
    class Fr {
      constructor(rr, Lr, tr) {
        if (this.smooth = Lr, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === rr.length) throw new Error("A camera path needs at least one keyframe");
        for (let Kr = 1; Kr < rr.length; Kr++)
          if (!(rr[Kr].timeMs > rr[Kr - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = rr.map((rr => {
          var Lr;
          return {
            timeMs: rr.timeMs,
            position: [...rr.position],
            keyframe: rr,
            easing: (0, Kr.s)(null !== (Lr = rr.easing) && void 0 !== Lr ? Lr : "linear")
          }
        }));
        const pr = this.nodes[0],
          sr = this.nodes[this.nodes.length - 1],
          Cr = tr && this.nodes.length > 1;
        Cr && !Yr(pr.keyframe, sr.keyframe) && this.nodes.push({
          ...pr,
          timeMs: sr.timeMs + (sr.timeMs - pr.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Cr ? this.nodes[this.nodes.length - 1].timeMs - pr.timeMs : 0, this.prevNodes = this.nodes.map(((rr, Lr) => this.neighbour(Lr, -1))), this.nextNodes = this.nodes.map(((rr, Lr) => this.neighbour(Lr, 1))), this.prevGaps = this.prevNodes.map(((rr, Lr) => rr >= 0 ? this.gapMs(Lr, -1) : 0)), this.nextGaps = this.nextNodes.map(((rr, Lr) => rr >= 0 ? this.gapMs(Lr, 1) : 0)), this.velocities = this.nodes.map(((rr, Lr) => {
          const tr = this.prevNodes[Lr],
            pr = this.nextNodes[Lr];
          return function(rr, Lr, tr, pr, sr, Kr) {
            if (Kr[0] = 0, Kr[1] = 0, Kr[2] = 0, !rr && !tr) return Kr;
            const Cr = null !== rr && void 0 !== rr ? rr : lr(null !== tr && void 0 !== tr ? tr : Lr, Lr),
              br = null !== tr && void 0 !== tr ? tr : lr(null !== rr && void 0 !== rr ? rr : Lr, Lr),
              kr = rr ? pr : sr,
              Sr = tr ? sr : pr,
              Rr = jr(Cr, Lr),
              Nr = jr(Lr, br);
            if (Rr < Zr || Nr < Zr) return Kr;
            const yr = Math.sqrt(Rr),
              qr = Math.sqrt(Nr),
              Br = (yr + qr) / (kr + Sr);
            for (let ar = 0; ar < 3; ar++) {
              const rr = (Lr[ar] - Cr[ar]) / yr - (br[ar] - Cr[ar]) / (yr + qr) + (br[ar] - Lr[ar]) / qr;
              Kr[ar] = rr * Br
            }
            return Kr
          }(tr >= 0 ? this.nodes[tr].position : null, rr.position, pr >= 0 ? this.nodes[pr].position : null, this.prevGaps[Lr], this.nextGaps[Lr], [0, 0, 0])
        })), this.aim = new Er(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Lr)
      }
      sample(rr, Lr, tr, pr) {
        const sr = this.findSegment(this.pathTime(rr));
        this.samplePosition(sr, pr.position), this.aim.sample(sr, Lr, pr);
        const {
          beforeIndex: Kr,
          afterIndex: Cr
        } = sr;
        pr.fov = ur(sr, Kr >= 0 ? this.fovAt(Kr, tr) : 0, this.fovAt(sr.index, tr), this.fovAt(sr.toIndex, tr), Cr >= 0 ? this.fovAt(Cr, tr) : 0, Kr >= 0, Cr >= 0)
      }
      pathTime(rr) {
        const Lr = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || rr <= Lr) return rr;
        const tr = rr - Lr;
        return Lr + tr - this.loopMs * Math.floor(tr / this.loopMs)
      }
      findSegment(rr) {
        const Lr = this.nodes,
          tr = this.segment;
        let pr = tr.index;
        for (rr < Lr[pr].timeMs && (pr = 0); pr < Lr.length - 2 && Lr[pr + 1].timeMs <= rr;) pr++;
        const sr = Math.min(pr + 1, Lr.length - 1),
          Cr = Lr[sr].timeMs - Lr[pr].timeMs;
        return tr.index = pr, tr.toIndex = sr, tr.segmentMs = Cr, tr.u = Cr > 0 ? (0, Kr.r)((rr - Lr[pr].timeMs) / Cr, Lr[pr].easing) : 1, tr.curved = this.smooth && Cr > 0, tr.beforeIndex = this.prevNodes[pr], tr.afterIndex = this.nextNodes[sr], tr.beforeMs = this.prevGaps[pr], tr.afterMs = this.nextGaps[sr], tr
      }
      samplePosition(rr, Lr) {
        const {
          fromTangent: tr,
          toTangent: pr,
          curved: sr
        } = rr, Kr = this.nodes[rr.index].position, Cr = this.nodes[rr.toIndex].position;
        gr(this.velocities[rr.index], Kr, Cr, rr.segmentMs, sr, tr), gr(this.velocities[rr.toIndex], Kr, Cr, rr.segmentMs, sr, pr);
        const br = rr.u;
        for (let kr = 0; kr < 3; kr++) Lr[kr] = sr ? wr(Kr[kr], tr[kr], Cr[kr], pr[kr], br) : Kr[kr] + (Cr[kr] - Kr[kr]) * br
      }
      fovAt(rr, Lr) {
        var tr;
        return null !== (tr = this.nodes[rr].keyframe.fov) && void 0 !== tr ? tr : Lr
      }
      neighbour(rr, Lr) {
        const tr = this.nodes.length - 1,
          pr = rr + Lr;
        return pr >= 0 && pr <= tr ? pr : this.loopMs <= 0 || tr < 2 ? -1 : pr < 0 ? tr - 1 : 1
      }
      gapMs(rr, Lr) {
        const tr = this.nodes.length - 1;
        if (1 === Lr) {
          const Lr = rr === tr ? 0 : rr;
          return this.nodes[Lr + 1].timeMs - this.nodes[Lr].timeMs
        }
        const pr = 0 === rr ? tr : rr;
        return this.nodes[pr].timeMs - this.nodes[pr - 1].timeMs
      }
    }

    function ir(rr, Lr, tr) {
      return null !== tr && Number.isFinite(tr) ? (rr.set(Lr, tr), tr) : rr.get(Lr)
    }
    class nr {
      constructor(rr) {
        this.hN = rr, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Lr => rr.getEntityPosition(Lr), this.readAimPoint = Lr => rr.getEntityAimPoint(Lr)
      }
      aimPoint(rr) {
        return "string" !== typeof rr ? (0, kr.n)(rr, 3) ? rr : null : this.resolve(rr, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(rr) {
        const Lr = "string" === typeof rr ? this.hN.getEntityAimPoint(rr) : rr;
        return Lr && (0, kr.n)(Lr, 3) ? Lr : null
      }
      feetPosition(rr) {
        return this.resolve(rr, this.readFeet, this.lastFeet)
      }
      heading(rr) {
        const Lr = ir(this.lastHeadings, rr, this.hN.getEntityHeading(rr));
        return void 0 !== Lr ? Lr : rr === this.hN.localPlayerId ? 0 : this.heading(this.hN.localPlayerId)
      }
      pitch(rr) {
        var Lr;
        return null !== (Lr = ir(this.lastPitches, rr, this.hN.getEntityPitch(rr))) && void 0 !== Lr ? Lr : 0
      }
      lookHeading(rr) {
        var Lr;
        return null !== (Lr = ir(this.lastLookHeadings, rr, this.hN.getEntityLookHeading(rr))) && void 0 !== Lr ? Lr : this.heading(rr)
      }
      resolve(rr, Lr, tr) {
        const pr = Lr(rr);
        let sr = tr.get(rr);
        return pr && (0, kr.n)(pr, 3) ? (sr || (sr = [0, 0, 0], tr.set(rr, sr)), sr[0] = pr[0], sr[1] = pr[1], sr[2] = pr[2], sr) : sr || (rr === this.hN.localPlayerId ? null : this.resolve(this.hN.localPlayerId, Lr, tr))
      }
    }
    const Dr = 20 * Math.PI / 180,
      Tr = Math.cos(Dr);
    class Jr {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(rr, Lr, tr, pr) {
        this.advance(pr);
        const sr = this.slice;
        rr < Lr && (rr < this.nearest[sr] || !this.holdsAlong(sr, tr)) && (this.nearest[sr] = rr, this.nearestDir.set(tr, 3 * sr));
        let Kr = Math.min(rr, Lr);
        for (let kr = 0; kr < 8; kr++) this.nearest[kr] < Kr && this.holdsAlong(kr, tr) && (Kr = this.nearest[kr]);
        const Cr = this.distance,
          br = Cr < 0 || Kr <= Cr ? Kr : Kr + (Cr - Kr) * Math.exp(-pr / 150);
        return Lr - br < .001 ? (this.reset(), Lr) : (this.distance = br, br)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      gJ(rr) {
        this.distance = rr.distance, this.nearest.set(rr.nearest), this.nearestDir.set(rr.nearestDir), this.slice = rr.slice, this.sliceLeftMs = rr.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(rr, Lr) {
        const tr = 3 * rr;
        return Lr[0] * this.nearestDir[tr] + Lr[1] * this.nearestDir[tr + 1] + Lr[2] * this.nearestDir[tr + 2] >= Tr
      }
      advance(rr) {
        if (rr >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= rr; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Wr(rr) {
      return {
        heading: rr.heading,
        pitch: rr.pitch
      }
    }

    function Pr(rr, Lr) {
      Number.isFinite(rr.heading) && Number.isFinite(rr.pitch) || (0, sr.p)(Lr, rr)
    }

    function or(rr, Lr, tr, pr, Kr) {
      if (Lr) return void(0, sr.r)(Lr, Kr);
      const Cr = pr.aimPoint(tr);
      Cr && (0, sr.B)(rr, Cr, Kr)
    }
    class Or {
      constructor(rr, Lr, tr, pr) {
        this.settings = rr, this.hN = Lr, this.targets = tr, this.base = void 0, this.base = Wr(pr)
      }
      update(rr, Lr, tr) {
        var pr;
        const sr = this.settings;
        (0, kr.j)(sr.position, tr.position), or(sr.position, sr.lookDirection, null !== (pr = sr.lookAt) && void 0 !== pr ? pr : this.hN.localPlayerId, this.targets, this.base), Lr.apply(this.base, tr), tr.fov = qr(sr, this.hN)
      }
      continueFrom(rr) {
        rr instanceof Or && (0, sr.p)(rr.base, this.base)
      }
      reset(rr) {
        Pr(this.base, rr)
      }
    }
    class Ar {
      constructor(rr, Lr, tr, pr) {
        this.settings = rr, this.hN = Lr, this.targets = tr, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.De = [0, 0, 0], this.started = !1, this.pull = new Jr, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = Wr(pr), this.goal = [...pr.position]
      }
      update(rr, Lr, tr) {
        var pr, Kr;
        const Cr = this.settings,
          br = null !== (pr = Cr.target) && void 0 !== pr ? pr : this.hN.localPlayerId,
          Sr = this.targets.feetPosition(br),
          Rr = "eye" === Cr.anchor;
        let Nr = !1;
        var yr;
        Sr && (Nr = this.foundFeet && jr(this.lastFeet, Sr) > 32 + .1 * rr, (0, kr.j)(Sr, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (yr = Rr ? this.targets.aimPoint(br) : null) && void 0 !== yr ? yr : Sr, br));
        const ar = null !== (Kr = Cr.smoothMs) && void 0 !== Kr ? Kr : 0;
        !this.started || ar < 1 || Nr ? ((0, kr.j)(this.goal, this.smoothed), this.De.fill(0), this.started = !0) : Br(this.smoothed, this.De, this.goal, ar, rr), Nr && this.pull.reset(), (0, kr.j)(this.smoothed, tr.position);
        const er = !0 === Cr.avoidTerrain ? this.pullIn(br, rr, tr) : 1;
        let Zr = this.goal;
        if ("target" === Cr.offsetSpace) Zr = tr.position;
        else if (er < 1) {
          Zr = this.aimOrigin;
          for (let rr = 0; rr < 3; rr++) Zr[rr] = tr.position[rr] + (this.goal[rr] - this.smoothed[rr]) * er
        }
        if (Rr && !Cr.lookDirection && void 0 === Cr.lookAt) {
          const Lr = this.targets.lookHeading(br),
            tr = this.targets.pitch(br),
            pr = 1 - Math.exp(-rr / 50),
            Kr = (0, sr.E)(this.eyeHeading + (0, sr.I)(this.eyeHeading, Lr) * pr),
            Cr = this.eyePitch + (tr - this.eyePitch) * pr,
            kr = br !== this.hN.localPlayerId && Number.isFinite(Kr) && Number.isFinite(Cr) && !Nr;
          this.eyeHeading = kr ? Kr : (0, sr.E)(Lr), this.eyePitch = kr ? Cr : tr, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var vr;
          this.eyeHeading = NaN, this.eyePitch = NaN, or(Zr, Cr.lookDirection, null !== (vr = Cr.lookAt) && void 0 !== vr ? vr : br, this.targets, this.base)
        }
        Lr.apply(this.base, tr), tr.fov = qr(Cr, this.hN)
      }
      continueFrom(rr) {
        rr instanceof Ar && (0, pr.v)(rr.settings.target, this.settings.target) && ((0, sr.p)(rr.base, this.base), (0, kr.j)(rr.goal, this.goal), (0, kr.j)(rr.lastFeet, this.lastFeet), this.foundFeet = rr.foundFeet, (0, kr.j)(rr.smoothed, this.smoothed), (0, kr.j)(rr.De, this.De), this.started = rr.started, this.eyeHeading = rr.eyeHeading, this.eyePitch = rr.eyePitch, !0 === rr.settings.avoidTerrain && this.pull.gJ(rr.pull))
      }
      reset(rr) {
        Pr(this.base, rr), this.De.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(rr, Lr, tr) {
        const pr = this.targets.aimPoint(rr),
          sr = tr.position,
          Kr = pr ? jr(pr, sr) : NaN;
        if (!pr || !(Kr > 0)) return this.pull.reset(), 1;
        const Cr = this.toCamera;
        for (let kr = 0; kr < 3; kr++) Cr[kr] = (sr[kr] - pr[kr]) / Kr;
        const br = this.pull.update(function(rr, Lr, tr, pr) {
          const sr = rr.raycastTerrain(Lr, tr, pr);
          return null !== sr && Number.isFinite(sr) ? Math.min(pr, Math.max(0, sr - .2)) : pr
        }(this.hN, pr, Cr, Kr), Kr, Cr, Lr);
        if (br >= Kr) return 1;
        for (let kr = 0; kr < 3; kr++) sr[kr] = pr[kr] + Cr[kr] * br;
        return br / Kr
      }
      placeGoal(rr, Lr) {
        const tr = this.settings.offset;
        let pr = tr[0],
          sr = tr[2];
        if ("target" === this.settings.offsetSpace) {
          const rr = this.targets.heading(Lr),
            Kr = Math.cos(rr),
            Cr = Math.sin(rr);
          pr = tr[0] * Kr + tr[2] * Cr, sr = -tr[0] * Cr + tr[2] * Kr
        }
        this.goal[0] = rr[0] + pr, this.goal[1] = rr[1] + tr[1], this.goal[2] = rr[2] + sr
      }
    }
    class dr {
      constructor(rr, Lr, tr, pr) {
        var sr, Kr;
        this.settings = rr, this.hN = Lr, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = rr.keyframes.length > 0 ? new Fr(rr.keyframes, null === (sr = rr.smooth) || void 0 === sr || sr, null !== (Kr = rr.loop) && void 0 !== Kr && Kr) : null, this.base = (0, kr.h)(pr, (0, kr.l)()), this.resolveTarget = rr => tr.aimPoint(rr)
      }
      update(rr, Lr, tr) {
        this.elapsedMs += rr;
        const pr = qr(this.settings, this.hN);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, pr, this.base) : this.base.fov = pr, (0, kr.j)(this.base.position, tr.position), tr.fov = this.base.fov, Lr.apply(this.base, tr)
      }
      continueFrom(rr) {
        rr instanceof dr && (0, pr.v)(rr.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = rr.elapsedMs, (0, kr.h)(rr.base, this.base))
      }
      reset(rr) {
        Pr(this.base, rr), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Ir(rr, Lr) {
      return (0, pr.y)(rr, Lr)
    }
    class Xr {
      constructor(rr, Lr, tr) {
        var pr;
        this.settings = rr, this.hN = Lr, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const sr = null !== tr && tr.settings.mode === rr.mode,
          Kr = sr ? tr.pose : Lr.getDefaultPose();
        this.pose = (0, kr.h)(Kr, (0, kr.l)()), this.lastGoodPose = (0, kr.h)(sr ? tr.lastGoodPose : Kr, (0, kr.l)()), this.look = new er(rr.playerLook), this.targets = null !== (pr = null === tr || void 0 === tr ? void 0 : tr.targets) && void 0 !== pr ? pr : new nr(Lr);
        const Cr = (0, kr.h)(Kr, (0, kr.l)());
        sr && tr.look.unapply(Cr, Cr), this.mode = function(rr, Lr, tr, pr) {
          switch (rr.mode) {
            case "fixed":
              return new Or(rr, Lr, tr, pr);
            case "follow":
              return new Ar(rr, Lr, tr, pr);
            case "path":
              return new dr(rr, Lr, tr, pr);
            case "frame":
              return new ar(rr, Lr, tr, pr)
          }
        }(rr, Lr, this.targets, Cr), sr && (this.look.continueFrom(tr.look), this.mode.continueFrom(tr.mode))
      }
      update(rr, Lr) {
        return this.look.update(rr, Lr), this.mode.update(rr, this.look, this.pose), (0, kr.m)(this.pose) ? (0, kr.h)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, kr.h)(this.lastGoodPose, this.pose), this.mode.reset((0, kr.m)(this.lastGoodPose) ? this.lastGoodPose : this.hN.getDefaultPose())), this.pose
      }
    }

    function Mr(rr) {
      return [0, 0, rr[2], rr[3]]
    }
    class hr {
      constructor(rr) {
        this.hN = rr, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new br, this.shot = null, this.blend = null, this.mixed = (0, kr.l)(), this.output = (0, kr.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(rr) {
        const Lr = (0, Sr.b)(rr);
        if ((0, pr.v)(Lr, this.pending ? this.pending.settings : this.settings)) return;
        const tr = Ir(this.settings, Lr);
        if (void 0 !== Lr.transition && !tr) return this.pending = {
          settings: Lr,
          shot: "default" === Lr.mode ? null : new Xr(Lr, this.hN, null)
        }, void this.fade.fadeOut(Lr.transition);
        const sr = null !== this.pending;
        this.pending = null, !sr && tr || this.fade.fadeIn(pr.o.minTransitionFadeMs), this.show(Lr, !1)
      }
      show(rr, Lr) {
        var tr, sr;
        if ((0, pr.v)(rr, this.settings)) return;
        const Cr = !Lr && Ir(this.settings, rr);
        this.settings = rr;
        const br = null !== this.blend && this.blend.elapsedMs > 0,
          Sr = (0, kr.h)(this.hasOutput ? this.output : this.hN.getDefaultPose(), (0, kr.l)());
        if (this.shot = "default" === rr.mode ? null : new Xr(rr, this.hN, Lr ? null : this.shot), Cr) return;
        const Rr = Lr || !this.shot && !this.hasOutput ? 0 : null !== (tr = rr.blendInMs) && void 0 !== tr ? tr : 0;
        if (Rr <= 0) return void(this.blend = null);
        const Nr = (0, Kr.s)(null !== (sr = rr.blendEasing) && void 0 !== sr ? sr : "easeInOut");
        this.blend = {
          from: Sr,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Rr,
          easing: br ? Mr(Nr) : Nr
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
      update(rr, Lr) {
        const tr = Number.isFinite(rr) && rr > 0 ? rr : 0;
        if (this.fade.advance(tr) && null !== this.pending) {
          const {
            settings: rr
          } = this.pending;
          this.pending = null, this.show(rr, !0)
        }
        this.loadingPositions.length = 0;
        const pr = this.pending;
        if (null !== pr && void 0 !== pr && pr.shot) {
          const rr = "path" === pr.settings.mode ? 0 : tr;
          this.noteLoadingPosition(pr.shot.update(rr, kr.d).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Cr = this.shot ? this.shot.update(tr, Lr) : this.hN.getDefaultPose();
        this.shot && this.noteLoadingPosition(Cr.position);
        const br = this.blend;
        if (!br) return this.writeOutput(Cr);
        br.elapsedMs += tr;
        const Sr = Math.min(1, br.elapsedMs / br.durationMs);
        if (br.headingDelta = Number.isFinite(br.headingDelta) ? (0, sr.M)(br.headingDelta, Cr.heading - br.from.heading) : (0, sr.I)(br.from.heading, Cr.heading), (0, kr.o)(br.from, Cr, br.headingDelta, (0, Kr.r)(Sr, br.easing), this.mixed), Sr >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else br.fromScripted && this.noteLoadingPosition(br.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(rr) {
        if (rr.every(Number.isFinite)) {
          const Lr = this.loadingPositions;
          Lr.push((0, kr.j)(rr, this.loadingSlots[Lr.length]))
        }
      }
      writeOutput(rr) {
        const Lr = this.output;
        (0, kr.m)(rr) ? (0, kr.h)(rr, Lr) : this.hasOutput || (0, kr.h)(this.hN.getDefaultPose(), Lr), Lr.pitch = (0, sr.l)(Lr.pitch);
        const tr = this.hN.getDefaultFov(),
          Kr = Number.isFinite(tr) && tr > 0 && tr < 180,
          Cr = Kr ? Math.min(pr.o.minFov, tr) : pr.o.minFov,
          br = Kr ? Math.max(pr.o.maxFov, tr) : pr.o.maxFov;
        return Lr.fov = Number.isFinite(Lr.fov) ? Math.min(br, Math.max(Cr, Lr.fov)) : br, this.hasOutput = !0, Lr
      }
    }
  },
  41545: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      h: () => br,
      j: () => Cr,
      l: () => Kr,
      m: () => Sr,
      n: () => kr,
      o: () => Rr
    });
    var pr = tr(38897);
    const sr = {
      oW: 0,
      OW: 0
    };

    function Kr() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Cr(rr, Lr) {
      return Lr[0] = rr[0], Lr[1] = rr[1], Lr[2] = rr[2], Lr
    }

    function br(rr, Lr) {
      return Cr(rr.position, Lr.position), Lr.heading = rr.heading, Lr.pitch = rr.pitch, Lr.fov = rr.fov, Lr
    }

    function kr(rr, Lr) {
      return Array.isArray(rr) && rr.length === Lr && rr.every(Number.isFinite)
    }

    function Sr(rr) {
      return kr(rr.position, 3) && Number.isFinite(rr.heading) && Number.isFinite(rr.pitch) && Number.isFinite(rr.fov)
    }

    function Rr(rr, Lr, tr, sr, Kr) {
      for (let pr = 0; pr < 3; pr++) Kr.position[pr] = rr.position[pr] + (Lr.position[pr] - rr.position[pr]) * sr;
      return Kr.heading = (0, pr.E)(rr.heading + tr * sr), Kr.pitch = rr.pitch + (Lr.pitch - rr.pitch) * sr, Kr.fov = rr.fov + (Lr.fov - rr.fov) * sr, Kr
    }
  },
  41571: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => lr,
      d: () => qr
    });
    var pr = tr(41562),
      sr = tr(41545);
    const Kr = pr.j,
      Cr = pr.s,
      br = pr.m;

    function kr(rr, Lr, tr, pr) {
      return Number.isFinite(rr) ? Math.min(tr, Math.max(Lr, rr)) : pr
    }

    function Sr(rr, Lr, tr) {
      return void 0 !== rr && Number.isFinite(rr) ? Math.min(tr, Math.max(Lr, rr)) : void 0
    }

    function Rr(rr) {
      const Lr = pr.o.maxCoordinate;
      return [Math.min(Lr, Math.max(-Lr, rr[0])), Math.min(Lr, Math.max(-Lr, rr[1])), Math.min(Lr, Math.max(-Lr, rr[2]))]
    }

    function Nr(rr) {
      return "string" === typeof rr ? rr : (0, sr.n)(rr, 3) ? Rr(rr) : void 0
    }
    const yr = new RegExp(pr.t);

    function qr(rr) {
      return "string" === typeof rr && yr.test(rr)
    }

    function Br(rr) {
      const Lr = [];
      if (!Array.isArray(rr)) return Lr;
      for (const tr of rr.slice(0, pr.o.maxFrameTargets)) {
        const rr = Nr(tr);
        void 0 === rr || "string" === typeof rr && !qr(rr) || Lr.push(rr)
      }
      return Lr
    }

    function ar(rr) {
      if (!(0, sr.n)(rr, 3)) return;
      const Lr = Math.max(Math.abs(rr[0]), Math.abs(rr[1]), Math.abs(rr[2])),
        tr = Math.hypot(rr[0] / Lr, rr[1] / Lr, rr[2] / Lr);
      return 0 === Lr || Lr * tr < pr.o.minDirectionLength ? void 0 : [rr[0] / Lr / tr, rr[1] / Lr / tr, rr[2] / Lr / tr]
    }

    function er(rr) {
      if (void 0 !== rr) return "string" === typeof rr ? Kr.includes(rr) ? rr : void 0 : (0, sr.n)(rr, 4) ? [kr(rr[0], 0, 1, 0), kr(rr[1], pr.o.minEasingY, pr.o.maxEasingY, 0), kr(rr[2], 0, 1, 1), kr(rr[3], pr.o.minEasingY, pr.o.maxEasingY, 1)] : "linear"
    }

    function Zr(rr) {
      if (rr) return {
        maxYaw: kr(rr.maxYaw, 0, pr.o.maxPlayerLook, 0),
        maxPitch: kr(rr.maxPitch, 0, pr.o.maxPlayerLook, 0),
        returnMs: Sr(rr.returnMs, 0, pr.o.maxReturnMs)
      }
    }
    const vr = new RegExp(pr.d);

    function wr(rr) {
      var Lr;
      if ("object" !== typeof rr || null === rr) return;
      const tr = pr.o.maxTransitionMs,
        sr = pr.o.minTransitionFadeMs;
      return {
        colour: "string" === typeof rr.colour && vr.test(rr.colour) ? rr.colour : pr.g,
        outMs: kr(rr.outMs, sr, tr, sr),
        holdMs: kr(null !== (Lr = rr.holdMs) && void 0 !== Lr ? Lr : 0, 0, tr, 0),
        inMs: kr(rr.inMs, sr, tr, sr)
      }
    }

    function xr(rr) {
      return !0 === rr || void 0
    }

    function jr(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const Lr = rr.lookAt;
      return Number.isFinite(rr.timeMs) && (0, sr.n)(rr.position, 3) && (void 0 === Lr || "string" === typeof Lr || (0, sr.n)(Lr, 3))
    }

    function gr(rr) {
      return {
        ...rr,
        timeMs: kr(rr.timeMs, 0, pr.o.maxPathMs, 0),
        position: Rr(rr.position),
        lookAt: Nr(rr.lookAt),
        lookDirection: ar(rr.lookDirection),
        fov: Sr(rr.fov, pr.o.minFov, pr.o.maxFov),
        easing: er(rr.easing)
      }
    }

    function cr(rr) {
      const Lr = [];
      if (!Array.isArray(rr)) return Lr;
      for (const tr of rr.slice(0, pr.o.maxKeyframes)) {
        if (!jr(tr)) continue;
        const rr = gr(tr);
        (0 === Lr.length || rr.timeMs > Lr[Lr.length - 1].timeMs) && Lr.push(rr)
      }
      return Lr
    }

    function lr(rr) {
      if ("object" !== typeof rr || null === rr) return {
        mode: "default"
      };
      const Lr = {
          blendInMs: Sr(rr.blendInMs, 0, pr.o.maxBlendInMs),
          blendEasing: er(rr.blendEasing),
          transition: wr(rr.transition),
          letterbox: xr(rr.letterbox),
          hideHud: xr(rr.hideHud)
        },
        tr = {
          mode: "default",
          ...Lr
        };
      if ("default" === rr.mode || "fixed" === rr.mode && !(0, sr.n)(rr.position, 3)) return tr;
      const Kr = {
        ...Lr,
        fov: Sr(rr.fov, pr.o.minFov, pr.o.maxFov),
        playerFacing: (yr = rr.playerFacing, Cr.includes(yr) ? yr : void 0),
        playerLook: Zr(rr.playerLook)
      };
      var yr, qr, vr;
      switch (rr.mode) {
        case "fixed":
          return {
            ...rr, ...Kr, position: Rr(rr.position), lookAt: Nr(rr.lookAt), lookDirection: ar(rr.lookDirection)
          };
        case "follow":
          return {
            ...rr, ...Kr, target: "string" === typeof rr.target ? rr.target : void 0, anchor: (vr = rr.anchor, br.includes(vr) ? vr : void 0), lookAt: Nr(rr.lookAt), offset: (qr = rr.offset, Array.isArray(qr) ? [kr(qr[0], -pr.o.maxOffset, pr.o.maxOffset, 0), kr(qr[1], -pr.o.maxOffset, pr.o.maxOffset, 0), kr(qr[2], -pr.o.maxOffset, pr.o.maxOffset, 0)] : [0, 0, 0]), lookDirection: ar(rr.lookDirection), smoothMs: Sr(rr.smoothMs, 0, pr.o.maxSmoothMs)
          };
        case "path":
          return {
            ...rr, ...Kr, keyframes: cr(rr.keyframes)
          };
        case "frame":
          return {
            ...rr, ...Kr, targets: Br(rr.targets), viewHeading: Sr(rr.viewHeading, -pr.o.maxFrameHeading, pr.o.maxFrameHeading), viewElevation: Sr(rr.viewElevation, 0, pr.o.maxFrameElevation), padding: Sr(rr.padding, 0, pr.o.maxFrameDistance), closestDistance: Sr(rr.closestDistance, 0, pr.o.maxFrameDistance), furthestDistance: Sr(rr.furthestDistance, 0, pr.o.maxFrameDistance), smoothMs: Sr(rr.smoothMs, 0, pr.o.maxSmoothMs)
          };
        default:
          return tr
      }
    }
  },
  41601: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    const pr = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41472: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Lr.set(rr), Lr
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  41469: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(3696),
      sr = tr.n(pr);
    const Kr = [1, 1, 1];

    function Cr(rr) {
      if (!rr) return [...Kr];
      try {
        const [Lr, tr, pr] = sr()(rr).rgb().array();
        return [Lr / 255, tr / 255, pr / 255]
      } catch (Lr) {
        return console.warn(`Invalid groundArrowPath colour "${rr}":`, Lr), [...Kr]
      }
    }
  },
  41592: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      e: () => Sr,
      g: () => kr
    });
    var pr = tr(314),
      sr = tr(4295);
    const Kr = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Cr = 512;

    function br(rr) {
      var Lr;
      const tr = Math.min(screen.width, screen.height) * (null !== (Lr = (0, pr.b)()) && void 0 !== Lr ? Lr : (0, sr.k)());
      return Math.max(window.innerHeight * (0, sr.k)(), tr) / (0, sr.o)(rr)
    }

    function kr(rr, Lr, tr) {
      return Lr / (2 * Math.tan(tr / 2)) > Cr ? rr : Sr(rr)
    }

    function Sr(rr) {
      return rr.map((rr => rr.replace(Kr, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41312: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => br,
      l: () => kr
    });
    const pr = "waterEnter",
      sr = "waterDive",
      Kr = "waterSwim",
      Cr = "waterUnder",
      br = [pr, sr, Kr, Cr];
    class kr {
      constructor(rr) {
        this.host = rr, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      ON(rr) {
        const Lr = rr.eligible && rr.bodyInWater,
          tr = rr.eligible && rr.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Lr, this.outSinceMs = Lr ? 1 / 0 : -1 / 0), Lr !== this.bodyIn && (this.bodyIn = Lr, Lr ? this.enter(rr) : this.outSinceMs = rr.nowMs), Lr && !rr.onGround && rr.hspeed >= 1 && rr.gb > 0 && (this.swum += rr.gb, this.swum >= 3 && (this.swum = 0, this.host.play(Kr, .1, .9 + .2 * this.host.random()))), this.eye(tr, Lr, rr.nowMs), this.prevHspeed = Number.isFinite(rr.hspeed) ? rr.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(rr) {
        const Lr = rr.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, Lr >= 1e3 && (this.swum = 0), rr.jumped || Lr < 1e3 || rr.nowMs - this.lastSplashMs < 1e3) return;
        const tr = Math.min(.5 * Math.max(rr.hspeed, this.prevHspeed), 14),
          Kr = Math.max(-Math.min(rr.vy, rr.prevVy), tr);
        if (!(Kr >= 2)) return;
        this.lastSplashMs = rr.nowMs;
        const Cr = this.host.random();
        Kr >= 15 ? this.host.play(sr, .35 + .25 * Math.min(1, (Kr - 15) / 9), .92 + .08 * Cr) : this.host.play(pr, .1 + (Kr - 2) / 13 * .3, .95 + .15 * Cr)
      }
      eye(rr, Lr, tr) {
        if (rr) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = tr), !(tr - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(Cr), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = tr), void(tr - this.eyeOutSinceMs >= (Lr ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = tr));
          this.looping && tr - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41461: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    var pr = tr(192);

    function sr(rr, Lr, tr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
      const yr = pr.i.EN,
        qr = Kr - tr;
      let Br = qr * (Cr - sr);
      Rr.fill(0, 0, Br);
      for (let pr = Math.floor((kr - 1) / yr);
        (pr + 1) * yr > br; pr--) {
        const ar = pr * yr;
        for (let er = Math.floor(tr / yr); er * yr < Kr; er++) {
          const Zr = er * yr,
            vr = Math.max(tr - Zr, 0),
            wr = Math.min(Kr - Zr, yr);
          for (let Kr = Math.floor(sr / yr); Kr * yr < Cr; Kr++) {
            const xr = rr(er, pr, Kr);
            if (!xr) continue;
            const jr = Kr * yr,
              gr = Math.max(sr - jr, 0),
              cr = Math.min(Cr - jr, yr),
              lr = xr.SB,
              fr = xr.qq,
              ur = fr.data;
            for (let rr = Math.min(kr - 1 - ar, yr - 1); rr >= Math.max(br - ar, 0); rr--) {
              const pr = lr[rr],
                Kr = pr === Lr;
              if (Kr || 0 !== Sr[pr]) {
                for (let Lr = vr; Lr < wr; Lr++)
                  for (let Cr = gr; Cr < cr; Cr++) {
                    const br = (jr + Cr - sr) * qr + Zr + Lr - tr;
                    if (0 !== Rr[br]) continue;
                    const kr = Kr ? ur[fr.index(Lr, rr, Cr)] : pr;
                    0 !== Sr[kr] && (Rr[br] = kr, Nr[br] = ar + rr, Br--)
                  }
                if (0 === Br) return
              }
            }
          }
        }
      }
    }
  },
  35713: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => br,
      j: () => Cr,
      l: () => sr,
      m: () => pr
    });
    const pr = {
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
      sr = "/textures/dayNight/sun.png",
      Kr = "/textures/dayNight/moon.png",
      Cr = "/textures/dayNight/stars",
      br = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41562: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      g: () => yr,
      j: () => pr,
      m: () => sr,
      o: () => Sr,
      s: () => Kr,
      t: () => Rr,
      v: () => kr,
      y: () => br
    });
    const pr = ["linear", "easeIn", "easeOut", "easeInOut"],
      sr = ["feet", "eye"],
      Kr = ["movement", "camera", "cursor"],
      Cr = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function br(rr, Lr) {
      return kr(rr, Lr, Cr)
    }

    function kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (rr === Lr || Number.isNaN(rr) && Number.isNaN(Lr)) return !0;
      if ("object" !== typeof rr || "object" !== typeof Lr || null === rr || null === Lr || Array.isArray(rr) !== Array.isArray(Lr)) return !1;
      const pr = rr,
        sr = Lr;
      for (const Kr of new Set([...Object.keys(pr), ...Object.keys(sr)]))
        if (!tr.includes(Kr) && !kr(pr[Kr], sr[Kr])) return !1;
      return !0
    }
    const Sr = {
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
      Rr = "^-[1-9][0-9]*$",
      Nr = "^#[0-9a-fA-F]{6}$",
      yr = "#000000"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);